(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cr=1e3,xi=1001,hl=1002,gl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,re=33777,A=33778,ie=33779,ae=35840,oe=35841,j=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,M=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,N=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3;function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in wt||(wt[t]=!0,P(...e))}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new L,gn=new mn,R=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new R,vn=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:N,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[N]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=Ct(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new L,rr=class e extends nn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xi,i=xi,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=sn(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x-=Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y-=Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=cn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gl,this.minFilter=gl,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gl,this.minFilter=gl,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new L,dr=new lr,fr=new L(0,0,0),pr=new L(1,1,1),mr=new L,hr=new L,gr=new L,_r=new lr,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new L,Cr=new mn,wr=new lr,Tr=new L,Er=new L,ei=new L,ti=new mn,ni=new L(1,0,0),ri=new L(0,1,0),ii=new L(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new yr,r=new mn,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new R}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?F(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new L(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var yi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=hi[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return bn.workingToColorSpace(bi.copy(this),e),Math.round(cn(bi.r*255,0,255))*65536+Math.round(cn(bi.g*255,0,255))*256+Math.round(cn(bi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=gt){bn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=ln(gi.h,_i.h,t),r=ln(gi.s,_i.s,t),i=ln(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new yi;yi.NAMES=hi;var t=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new L,Ci=new L,wi=new L,Ti=new L,Ei=new L,ea=new L,ta=new L,na=new L,ra=new L,ia=new L,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new L,new L,new L,new L,new L,new L,new L,new L],da=new L,fa=new la,pa=new L,ma=new L,ha=new L,ga=new L,_a=new L,va=new L,ya=new L,ba=new L,xa=new L,Sa=new L,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new L,Ea=new I,eo=0,to=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new la,oo=new L,so=new L,co=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new lr,fo=new di,po=new L,mo=new la,ho=new la,go=new L,_o=new L,vo=new L,yo=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new io(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var So=new L,Co=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new to(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},wo=new L,To=new L,Eo=new R,es=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wo.subVectors(n,t).cross(To.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eo.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ts=0,ns=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends ns{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new yi(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},is,as=new L,os=new L,ss=new L,cs=new I,ls=new I,us=new lr,ds=new L,fs=new L,ps=new L,ms=new I,hs=new I,gs=new I,_s=class extends di{constructor(e=new rs){if(super(),this.isSprite=!0,this.type=`Sprite`,is===void 0){is=new yo;let e=new bo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);is.setIndex([0,1,2,0,2,3]),is.setAttribute(`position`,new Co(e,3,0,!1)),is.setAttribute(`uv`,new Co(e,2,3,!1))}this.geometry=is,this.material=e,this.center=new I(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&F(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),os.setFromMatrixScale(this.matrixWorld),us.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ss.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;vs(ds.set(-.5,-.5,0),ss,a,os,r,i),vs(fs.set(.5,-.5,0),ss,a,os,r,i),vs(ps.set(.5,.5,0),ss,a,os,r,i),ms.set(0,0),hs.set(1,0),gs.set(1,1);let o=e.ray.intersectTriangle(ds,fs,ps,!1,as);if(o===null&&(vs(fs.set(-.5,.5,0),ss,a,os,r,i),hs.set(0,1),(o=e.ray.intersectTriangle(ds,ps,fs,!1,as))===null))return;let s=e.ray.origin.distanceTo(as);s<e.near||s>e.far||t.push({distance:s,point:as.clone(),uv:ca.getInterpolation(as,ds,fs,ps,ms,hs,gs,new I),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function vs(e,t,n,r,i,a){cs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ls.copy(cs):(ls.x=a*cs.x-i*cs.y,ls.y=i*cs.x+a*cs.y),e.copy(t),e.x+=ls.x,e.y+=ls.y,e.applyMatrix4(us)}var ys=new L,bs=new L,xs=new L,Ss=new L,Cs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bs.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(bs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xs),o=Ss.dot(this.direction),s=-Ss.dot(xs),c=Ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bs).addScaledVector(xs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),r=ys.dot(ys)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ts=new lr,Es=new Cs,ec=new co,tc=new L,nc=new L,rc=new L,ic=new L,ac=new L,oc=new L,sc=new L,cc=new I,lc=new I,uc=new I,dc=new ir,fc=new ir,pc=new L,mc=new L,hc=class extends di{constructor(e=new yo,t=new ws){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){fc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(dc.fromBufferAttribute(a[e],t),o?fc.addScaledVector(dc,r):fc.addScaledVector(dc.sub(n),r))}n.add(fc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(i),Es.copy(e.ray).recast(e.near),ec.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ec,tc)===null||Es.origin.distanceToSquared(tc)>(e.far-e.near)**2)||(Ts.copy(i).invert(),Es.copy(e.ray).applyMatrix4(Ts),(n.boundingBox===null||Es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,nc),e.getVertexAttribute(`position`,c,rc),e.getVertexAttribute(`position`,l,ic);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mc.copy(s),mc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mc);return c<n.near||c>n.far?null:{distance:c,point:mc.clone(),object:e}}(e,t,n,r,nc,rc,ic,pc);if(u){let t=new L;ca.getBarycoord(pc,nc,rc,ic,t),i&&(e.getVertexAttribute(`uv`,s,cc),e.getVertexAttribute(`uv`,c,lc),e.getVertexAttribute(`uv`,l,uc),u.uv=new I().addScaledVector(cc,t.x).addScaledVector(lc,t.y).addScaledVector(uc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,cc),e.getVertexAttribute(`uv1`,c,lc),e.getVertexAttribute(`uv1`,l,uc),u.uv1=new I().addScaledVector(cc,t.x).addScaledVector(lc,t.y).addScaledVector(uc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ac),e.getVertexAttribute(`normal`,c,oc),e.getVertexAttribute(`normal`,l,sc),u.normal=new L().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};ca.getNormal(nc,rc,ic,n.normal),u.face=n,u.barycoord=t}return u}var _c=class extends rr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=gl,l=gl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new co,bc=new I(.5,.5),xc=new L,Sc=class{constructor(e=new es,t=new es,n=new es,r=new es,i=new es,a=new es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yc)}intersectsSprite(e){return yc.center.set(0,0,0),yc.radius=.7071067811865476+bc.distanceTo(e.center),yc.applyMatrix4(e.matrixWorld),this.intersectsSphere(yc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xc.x=r.normal.x>0?e.max.x:e.min.x,xc.y=r.normal.y>0?e.max.y:e.min.y,xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new lr,wc=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Sc),n[e].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Tc=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new yi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ec=new lr,el=new Cs,tl=new co,nl=new L,rl=class extends di{constructor(e=new yo,t=new Tc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=i,e.ray.intersectsSphere(tl)===!1)return;Ec.copy(r).invert(),el.copy(e.ray).applyMatrix4(Ec);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nl.fromBufferAttribute(l,n),il(nl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nl.fromBufferAttribute(l,a),il(nl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function il(e,t,n,r,i,a,o){let s=el.distanceSqToPoint(e);if(s<n){let n=new L;el.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var al=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ol=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sl=class extends rr{constructor(e,t,n=m,r,i,a,o=gl,s=gl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cl=class extends sl{constructor(e,t=m,n=301,r,i,a=gl,o=gl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ll=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ul=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dl=class e extends yo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new io(o,3)),this.setAttribute(`normal`,new io(s,3)),this.setAttribute(`uv`,new io(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fl=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function _(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){P(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new I:new L);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(cn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(cn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ml=class extends pl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends ml{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _l=new L,vl=new L,yl=new r,bl=new r,xl=new r,Sl=class extends pl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vl.subVectors(n[0],n[1]).add(n[0]),s=vl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_l.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_l),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yl.calc(o),bl.calc(o),xl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Tl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var El=class extends pl{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tl(e,n.x,r.x,i.x,a.x),Tl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eu=class extends pl{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tl(e,n.x,r.x,i.x,a.x),Tl(e,n.y,r.y,i.y,a.y),Tl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tu=class extends pl{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends pl{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends pl{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(wl(e,n.x,r.x,i.x),wl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends pl{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2;return t.set(wl(e,n.x,r.x,i.x),wl(e,n.y,r.y,i.y),wl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends pl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cl(a,o.x,s.x,c.x,l.x),Cl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},ou=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:Sl,CubicBezierCurve:El,CubicBezierCurve3:eu,EllipseCurve:ml,LineCurve:tu,LineCurve3:nu,QuadraticBezierCurve:ru,QuadraticBezierCurve3:iu,SplineCurve:au}),su=class extends pl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ou[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ou[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cu=class extends su{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tu(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ru(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new El(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new au([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ml(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lu=class extends cu{constructor(e){super(e),this.uuid=sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cu().fromJSON(n))}return this}};function uu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=du(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=du(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Su(o))}i.sort(vu);for(let e=0;e<i.length;e++)n=yu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pu(a,o,n,s,c,l,0),o}function du(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=od(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=od(i/r|0,e[i],e[i+1],a);return a&&ed(a,a.next)&&(sd(a),a=a.next),a}function fu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ed(n,n.next)||Eu(n.prev,n,n.next)===0)){if(sd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=xu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hu(e,r,i,a):mu(e))t.push(c.i,e.i,l.i),sd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gu(fu(e),t),pu(e,t,n,r,i,a,2)):o===2&&_u(e,t,n,r,i,a):pu(fu(e),t,n,r,i,a,1);break}}}function mu(e){let t=e.prev,n=e.next;if(Eu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&wu(r,o,i,s,a,c,p.x,p.y)&&Eu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hu(e,t,n,r){let i=e.prev,a=e.next;if(Eu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=xu(f,p,t,n,r),_=xu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wu(o,l,s,u,c,d,v.x,v.y)&&Eu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wu(o,l,s,u,c,d,y.x,y.y)&&Eu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wu(o,l,s,u,c,d,v.x,v.y)&&Eu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wu(o,l,s,u,c,d,y.x,y.y)&&Eu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ed(r,i)&&td(r,n,n.next,i)&&id(r,i)&&id(i,r)&&(t.push(r.i,n.i,i.i),sd(n),sd(n.next),n=e=i),n=n.next}while(n!==e);return fu(n)}function _u(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Tu(o,e)){let s=ad(o,e);o=fu(o,o.next),s=fu(s,s.next),pu(o,t,n,r,i,a,0),pu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ed(e,n))return n;do{if(ed(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Cu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);id(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ad(n,e);return fu(r,r.next),fu(n,n.next)}function bu(e,t){return Eu(e.prev,e,t.prev)<0&&Eu(t.next,e,e.next)<0}function xu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Su(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Cu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Cu(e,t,n,r,i,a,o,s)}function Tu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&td(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(id(e,t)&&id(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Eu(e.prev,e,t.prev)||Eu(e,t.prev,t))||ed(e,t)&&Eu(e.prev,e,e.next)>0&&Eu(t.prev,t,t.next)>0)}function Eu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ed(e,t){return e.x===t.x&&e.y===t.y}function td(e,t,n,r){let i=rd(Eu(e,t,n)),a=rd(Eu(e,t,r)),o=rd(Eu(n,r,e)),s=rd(Eu(n,r,t));return!!(i!==a&&o!==s||i===0&&nd(e,n,t)||a===0&&nd(e,r,t)||o===0&&nd(n,e,r)||s===0&&nd(n,t,r))}function nd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rd(e){return e>0?1:e<0?-1:0}function id(e,t){return Eu(e.prev,e,e.next)<0?Eu(e,t,e.next)>=0&&Eu(e,e.prev,t)>=0:Eu(e,t,e.prev)<0||Eu(e,e.next,t)<0}function ad(e,t){let n=cd(e.i,e.x,e.y),r=cd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function od(e,t,n,r){let i=cd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function sd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ld=class{static triangulate(e,t,n=2){return uu(e,t,n)}},ud=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];dd(e),fd(n,e);let a=e.length;t.forEach(dd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fd(n,t[e]);let o=ld.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function dd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var pd=class e extends yo{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=cn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new io(a,3)),this.setAttribute(`uv`,new io(o,2)),this.setAttribute(`normal`,new io(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},md=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hd=class e extends yo{constructor(e=new lu([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new io(r,3)),this.setAttribute(`normal`,new io(i,3)),this.setAttribute(`uv`,new io(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ud.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ud.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ud.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},gd=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_d=class e extends yo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bd(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yd(e){let t={};for(let n=0;n<e.length;n++){let r=vd(e[n]);for(let e in r)t[e]=r[e]}return t}function bd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var Sd={clone:vd,merge:yd},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Td=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new yi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ed=class extends Td{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ef=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tf=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var af=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},of=class extends af{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M,endingEnd:M}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lf=class extends af{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ff(n,t,g,y,r);i[p]=uf(x,o,_,b,m)}return i}};function uf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function df(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ff(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=uf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=df(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nf(t,this.TimeBufferType),this.values=nf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nf(e.times,Array),values:nf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rf(e.settings)&&(n.settings={inTangents:nf(e.settings.inTangents,Array),outTangents:nf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rf(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rf(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pf.prototype.ValueTypeName=``,pf.prototype.TimeBufferType=Float32Array,pf.prototype.ValueBufferType=Float32Array,pf.prototype.DefaultInterpolation=ut;var gf=class extends pf{constructor(e,t,n){super(e,t,n)}};gf.prototype.ValueTypeName=`bool`,gf.prototype.ValueBufferType=Array,gf.prototype.DefaultInterpolation=lt,gf.prototype.InterpolantFactoryMethodLinear=void 0,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}};_f.prototype.ValueTypeName=`color`;var vf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`number`;var yf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},bf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yf(this.times,this.values,this.getValueSize(),e)}};bf.prototype.ValueTypeName=`quaternion`,bf.prototype.InterpolantFactoryMethodSmooth=void 0;var xf=class extends pf{constructor(e,t,n){super(e,t,n)}};xf.prototype.ValueTypeName=`string`,xf.prototype.ValueBufferType=Array,xf.prototype.DefaultInterpolation=lt,xf.prototype.InterpolantFactoryMethodLinear=void 0,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}};Sf.prototype.ValueTypeName=`vector`;var Cf=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new yi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wf=new lr,Tf=new L,Ef=new L,ep=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),Ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tp=new L,np=new mn,rp=new L,ip=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tp,np,rp),rp.x===1&&rp.y===1&&rp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tp,np,rp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tp,np,rp),rp.x===1&&rp.y===1&&rp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tp,np,rp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ap=new L,op=new I,sp=new I,cp=class extends ip{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ap.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ap.x,ap.y).multiplyScalar(-e/ap.z),ap.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ap.x,ap.y).multiplyScalar(-e/ap.z)}getViewSize(e,t){return this.getViewBounds(e,op,sp),t.subVectors(sp,op)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lp=class extends ip{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},up=class extends ep{constructor(){super(new lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dp=class extends Cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new up}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fp=class extends yo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pp=-90,mp=1,hp=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cp(pp,mp,e,t);r.layers=this.layers,this.add(r);let i=new cp(pp,mp,e,t);i.layers=this.layers,this.add(i);let a=new cp(pp,mp,e,t);a.layers=this.layers,this.add(a);let o=new cp(pp,mp,e,t);o.layers=this.layers,this.add(o);let s=new cp(pp,mp,e,t);s.layers=this.layers,this.add(s);let c=new cp(pp,mp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gp=class extends cp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_p=RegExp(`[\\[\\]\\.:\\/]`,`g`),vp=`[^\\[\\]\\.:\\/]`,yp=`((?:WC+[\\/:])*)`.replace(`WC`,vp),bp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vp),xp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vp),Sp=RegExp(`^`+yp+`([^\\[\\]:\\/]+)?`+bp+xp+`$`),Cp=[`material`,`materials`,`bones`,`map`],wp=[`__proto__`,`constructor`,`prototype`],Tp=class{constructor(e,t,n){let r=n||Ep.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ep=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_p,``)}static parseTrackName(e){let t=Sp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wp.includes(r)||wp.includes(n.objectIndex)||wp.includes(i)||wp.includes(a)){F(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){F(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ep.Composite=Tp,Ep.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ep.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ep.prototype.GetterByBindingType=[Ep.prototype._getValue_direct,Ep.prototype._getValue_array,Ep.prototype._getValue_arrayElement,Ep.prototype._getValue_toArray],Ep.prototype.SetterByBindingTypeAndVersioning=[[Ep.prototype._setValue_direct,Ep.prototype._setValue_direct_setNeedsUpdate,Ep.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_array,Ep.prototype._setValue_array_setNeedsUpdate,Ep.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_arrayElement,Ep.prototype._setValue_arrayElement_setNeedsUpdate,Ep.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_fromArray,Ep.prototype._setValue_fromArray_setNeedsUpdate,Ep.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var em=new lr,tm=class{constructor(e,t,n=0,r=1/0){this.ray=new Cs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):F(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(em),this}intersectObject(e,t=!0,n=[]){return rm(e,this,n,t),n.sort(nm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)rm(e[r],this,n,t);return n.sort(nm),n}};function nm(e,t){return e.distance-t.distance}function rm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)rm(r[e],t,n,!0)}}function im(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case j:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function am(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function om(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var sm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},cm=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ul(5,5,5),i=new Td({name:`CubemapFromEquirect`,uniforms:vd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new hp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hp(1,10,null),this._boxMesh=new hc(new ul(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function um(e,t,n){return new cm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:N,depthBuffer:n})}function dm(e,t,n){return new Td({name:e,uniforms:t,vertexShader:sm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fm(e){return dm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pm(e){return dm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mm=256,hm=256,gm=512,_m=class{constructor(e){this._cubeMapGenerator=new lm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),mm),s=Math.min(2*a,hm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=um(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),hm),gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=um(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},z={common:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},vm={basic:{uniforms:yd([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:sm.meshbasic_vert,fragmentShader:sm.meshbasic_frag},lambert:{uniforms:yd([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:sm.meshlambert_vert,fragmentShader:sm.meshlambert_frag},phong:{uniforms:yd([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sm.meshphong_vert,fragmentShader:sm.meshphong_frag},standard:{uniforms:yd([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag},toon:{uniforms:yd([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new yi(0)}}]),vertexShader:sm.meshtoon_vert,fragmentShader:sm.meshtoon_frag},matcap:{uniforms:yd([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:sm.meshmatcap_vert,fragmentShader:sm.meshmatcap_frag},points:{uniforms:yd([z.points,z.fog]),vertexShader:sm.points_vert,fragmentShader:sm.points_frag},dashed:{uniforms:yd([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sm.linedashed_vert,fragmentShader:sm.linedashed_frag},depth:{uniforms:yd([z.common,z.displacementmap]),vertexShader:sm.depth_vert,fragmentShader:sm.depth_frag},normal:{uniforms:yd([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:sm.meshnormal_vert,fragmentShader:sm.meshnormal_frag},sprite:{uniforms:yd([z.sprite,z.fog]),vertexShader:sm.sprite_vert,fragmentShader:sm.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sm.background_vert,fragmentShader:sm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:sm.backgroundCube_vert,fragmentShader:sm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sm.cube_vert,fragmentShader:sm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sm.equirect_vert,fragmentShader:sm.equirect_frag},distance:{uniforms:yd([z.common,z.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sm.distance_vert,fragmentShader:sm.distance_frag},shadow:{uniforms:yd([z.lights,z.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:sm.shadow_vert,fragmentShader:sm.shadow_frag}};vm.physical={uniforms:yd([vm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag};var ym={r:0,b:0,g:0},bm=new lr,xm=new R;xm.set(-1,0,0,0,1,0,0,0,1);function Sm(e,t,n,r,i,a){let o=new yi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _m(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ym,xd(e)),n.buffers.color.setClear(ym.r,ym.g,ym.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new hc(new ul(1,1,1),new Td({name:`BackgroundCubeMaterial`,uniforms:vd(vm.backgroundCube.uniforms),vertexShader:vm.backgroundCube.vertexShader,fragmentShader:vm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xm),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hc(new md(2,2),new Td({name:`BackgroundMaterial`,uniforms:vd(vm.background.uniforms),vertexShader:vm.background.vertexShader,fragmentShader:vm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Em(e){let t=this,n=null,r=0,i=!1,a=!1,o=new es,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eh=256,th=3,nh=20,rh=256,ih=16,ah=3,oh=new L,sh=new yi,ch=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sh));let h=new hp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eh,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?eh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=um(e,!1,!1),n=Math.log2(e)-th;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=um(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=dm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ih}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ih);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ah)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ch(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ch(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new cm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ph(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function mh(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new I(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _h(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new io([0,2,0,0,2,0],2));let d=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new hc(u,d),p=new lp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vh=new rr,yh=new sl(1,1),bh=new cl(1),xh=new sr,Sh=new e,Ch=new al,wh=[],Th=[],Eh=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);function ng(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wh[i];if(a===void 0&&(a=new Float32Array(i),wh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ig(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ag(e,t){let n=Th[t];n===void 0&&(n=new Int32Array(t),Th[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function og(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2fv(this.addr,t),ig(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rg(n,t))return;e.uniform3fv(this.addr,t),ig(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4fv(this.addr,t),ig(n,t)}}function ug(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;tg.set(r),e.uniformMatrix2fv(this.addr,!1,tg),ig(n,r)}}function dg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;eg.set(r),e.uniformMatrix3fv(this.addr,!1,eg),ig(n,r)}}function fg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;Eh.set(r),e.uniformMatrix4fv(this.addr,!1,Eh),ig(n,r)}}function pg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2iv(this.addr,t),ig(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rg(n,t))return;e.uniform3iv(this.addr,t),ig(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4iv(this.addr,t),ig(n,t)}}function _g(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2uiv(this.addr,t),ig(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rg(n,t))return;e.uniform3uiv(this.addr,t),ig(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4uiv(this.addr,t),ig(n,t)}}function xg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xg(yh):vh,n.setTexture2D(t||a,i)}function Cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sh,i)}function wg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xg(bh):Ch,n.setTextureCube(t||a,i)}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xh,i)}function Eg(e,t){e.uniform1fv(this.addr,t)}function e_(e,t){let n=ng(t,this.size,2);e.uniform2fv(this.addr,n)}function t_(e,t){let n=ng(t,this.size,3);e.uniform3fv(this.addr,n)}function n_(e,t){let n=ng(t,this.size,4);e.uniform4fv(this.addr,n)}function r_(e,t){let n=ng(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i_(e,t){let n=ng(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a_(e,t){let n=ng(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o_(e,t){e.uniform1iv(this.addr,t)}function s_(e,t){e.uniform2iv(this.addr,t)}function c_(e,t){e.uniform3iv(this.addr,t)}function l_(e,t){e.uniform4iv(this.addr,t)}function u_(e,t){e.uniform1uiv(this.addr,t)}function d_(e,t){e.uniform2uiv(this.addr,t)}function f_(e,t){e.uniform3uiv(this.addr,t)}function p_(e,t){e.uniform4uiv(this.addr,t)}function m_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i),o;rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xg(yh):vh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i);rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sh,a[e])}function g_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i),o;rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xg(bh):Ch;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function __(e,t,n){let r=this.cache,i=t.length,a=ag(n,i);rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xh,a[e])}var v_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return og;case 35664:return sg;case 35665:return cg;case 35666:return lg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return hg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}(t.type)}},y_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Eg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return r_;case 35675:return i_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return s_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}(t.type)}},b_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x_=/(\w+)(\])?(\[|\.)?/g;function S_(e,t){e.seq.push(t),e.map[t.id]=t}function C_(e,t,n){let r=e.name,i=r.length;for(x_.lastIndex=0;;){let a=x_.exec(r),o=x_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S_(n,l===void 0?new v_(s,e,t):new y_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b_(s),S_(n,e)),n=e}}}var w_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E_=37297,e1=0,t1=new R;function n1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i1=new L;function a1(e){return e!==``}function o1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function l1(e){return e.replace(c1,u1)}function u1(e,t){let n=sm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l1(n)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f1(e){return e.replace(d1,p1)}function p1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g1={302:`ENVMAP_MODE_REFRACTION`},_1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a1).join(`
`)).length>0&&(g+=`
`)):(h=[m1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a1).join(`
`),g=[m1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r1[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sm.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(t1,bn.workingColorSpace,e);let t=`mat3( ${t1.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(i1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i1.x.toFixed(4)}, ${i1.y.toFixed(4)}, ${i1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a1).join(`
`)),o=l1(o),o=o1(o,n),o=s1(o,n),s=l1(s),s=o1(s,n),s=s1(s,n),o=f1(o),s=f1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T_(i,i.VERTEX_SHADER,v),x=T_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n1(i,b,`vertex`),n=n1(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y1=0,b1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x1(e),t.set(e,n)),n}},x1=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function S1(e,t,n,r,i,a){let o=new br,s=new b1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,M=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?ht.length-1:null,envMapSize:j?ht[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:M,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vm[t];n=Sd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w1),r.length>1&&r.sort(t||T1),i.length>1&&i.sort(t||T1)}}}function e0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E1,e.set(t,[i])):n>=r.length?(i=new E1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new yi};break;case`SpotLight`:n={position:new L,direction:new L,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new yi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new yi,groundColor:new yi};break;case`RectAreaLight`:n={color:new yi,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}var n0=0;function r0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i0(e){let t=new t0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a0(e){let t=new i0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a0(e),t.set(n,[a])):r>=i.length?(a=new a0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l0=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],u0=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],d0=new lr,f0=new L,p0=new L;function m0(e,t,n){let r=new Sc,i=new I,a=new I,s=new ir,c=new ef,l=new tf,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Td({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:s0,fragmentShader:c0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new yo;v.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new hc(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){P(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new or(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new sl(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gl,f.map.depthTexture.magFilter=gl}else u.isPointLight?(f.map=new cm(i.x),f.map.depthTexture=new cl(i.x,m)):(f.map=new or(i.x,i.y),f.map.depthTexture=new sl(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gl,f.map.depthTexture.magFilter=gl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f0.setFromMatrixPosition(u.matrixWorld),e.position.copy(f0),p0.copy(e.position),p0.add(l0[t]),e.up.copy(u0[t]),e.lookAt(p0),e.updateMatrixWorld(),n.makeTranslation(-f0.x,-f0.y,-f0.z),d0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(d0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h0(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ir().fromArray(ie),j=new ir().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new I,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):Ct(`canvas`)}function C(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function re(e){ie(e.target)}function A(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ae(t){t.removeEventListener(`dispose`,A),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let j=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[cr]:e.REPEAT,[xi]:e.CLAMP_TO_EDGE,[hl]:e.MIRRORED_REPEAT},ue={[gl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&en(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=gl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:gl),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Ce(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=im(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=im(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(l.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=j;return e>=l.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}y.clear(),g.clear()}}function _0(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`,b0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Td({vertexShader:v0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hc(new md(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x0=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new b0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new I,ee=null,k=null,te=new cp;te.viewport=new ir;let ne=new cp;ne.viewport=new ir;let re=[te,ne],A=new gp,ie=null,ae=null;function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new sl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new am;ue.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new cp,o.layers.enable(n),o.viewport=new ir,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ll,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},S0=new lr,C0=new R;C0.set(-1,0,0,0,1,0,0,0,1);function w0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function T0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ev=null,tv=class{constructor(e={}){let{canvas:t=function(){let e=Ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},re=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=gt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new ir,ve=new ir,ye=null,be=new yi(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new ir(0,0,Se,Ce),tt=new ir(0,0,Se,Ce),nt=!1,rt=new Sc,it=new wc,at=!1,ot=!1,st=new lr,ct=new L,lt=new ir,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let M=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,N,_t,vt,yt,bt,xt,wt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,R,!1),M===null){let t=`webgl2`;if((M=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}I()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),F(`WebGLRenderer: `+e.message),e}function I(){mt=new uh(M),mt.init(),dn=new _0(M,mt),ht=new Tm(M,mt,e,dn),N=new h0(M,mt),ht.reversedDepthBuffer&&b&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),_t=new ph(M),vt=new C1,yt=new g0(M,mt,N,vt,ht,dn,_t),bt=new lh(j),xt=new om(M),fn=new Cm(M,xt),wt=new dh(M,xt,_t,fn),Et=new hh(M,wt,xt,fn,_t),cn=new mh(M,ht,yt),an=new Em(vt),en=new S1(j,bt,mt,ht,fn,an),tn=new w0(j,vt),nn=new e0,rn=new o0(mt),sn=new Sm(j,bt,N,Et,S,u),on=new m0(j,Et,ht),pn=new T0(M,_t,ht,N),ln=new wm(M,mt,_t),un=new fh(M,mt,_t),_t.programs=en.programs,j.capabilities=ht,j.extensions=mt,j.properties=vt,j.renderLists=nn,j.shadowMap=on,j.state=N,j.info=_t}C!==1009&&(oe=new _h(C,t.width,t.height,s,r,i));let mn=new x0(j,M);function hn(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),se=!0}function gn(){Tt(`WebGLRenderer: Context Restored.`),se=!1;let e=_t.autoReset,t=on.enabled,n=on.autoUpdate,r=on.needsUpdate,i=on.type;I(),_t.autoReset=e,on.enabled=t,on.autoUpdate=n,on.needsUpdate=r,on.type=i}function R(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){en.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&en.releaseShaderCache(e)})(e),vt.remove(e)}(t)}function vn(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),at===!0&&an.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=mn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){mn.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(sn.getClearColor())},this.setClearColor=function(){sn.setClearColor(...arguments)},this.getClearAlpha=function(){return sn.getClearAlpha()},this.setClearAlpha=function(){sn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=sn.getClearColor(),r=sn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferuiv(M.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,M.clearBufferiv(M.COLOR,0,D))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),oe!==null&&oe.dispose(),sn.dispose(),nn.dispose(),rn.dispose(),yt.dispose(),vt.dispose(),bt.dispose(),Et.dispose(),wt.dispose(),fn.dispose(),pn.dispose(),en.dispose(),mn.dispose(),mn.removeEventListener(`sessionstart`,xn),mn.removeEventListener(`sessionend`,Sn),Cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=bt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=vt.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;an.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==an.numPlanes||b.numIntersection!==an.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===nr(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):rr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(N.useProgram(w.program)&&(D=E=T=!0),r.id!==he&&(he=r.id,E=!0),T||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,x.state.sunShadowMap,yt),x.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,yt),x.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,x.state.spotShadowMap,yt),x.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,x.state.pointShadowMap,yt)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,yt),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,yt),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,yt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&cn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(ev===null&&(ev=new _c(E0,16,16,ee,g),ev.name=`DFG_LUT`,ev.minFilter=o,ev.magFilter=o,ev.wrapS=xi,ev.wrapT=xi,ev.generateMipmaps=!1,ev.needsUpdate=!0),ev)),E){if(O.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&tn.refreshFogUniforms(k,a),tn.refreshMaterialUniforms(k,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}w_.upload(M,ar(b),k,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w_.upload(M,ar(b),k,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,w),pn.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=wt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;fn.setup(i,r,c,n,l);let _,v=ln;if(l!==null&&(_=xt.get(l),(v=un).setIndex(_)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(M.LINES)):v.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ft()),i.isLineSegments?v.setMode(M.LINES):i.isLineLoop?v.setMode(M.LINE_LOOP):v.setMode(M.LINE_STRIP)}else i.isPoints?v.setMode(M.POINTS):i.isSprite&&v.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=rn.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=an.init(this.clippingPlanes,ot))===!0&&an.setGlobalState(this.clippingPlanes,t),ce!==null&&on.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function xn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new am;function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Et.update(e),a=e.material;a.visible&&re.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,lt.z,s,t)}}else a.visible&&re.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&an.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function En(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),u=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&sn.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&an.setGlobalState(j.clippingPlanes,r),er(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,u,d),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}function er(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function nr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=ut);let r=vt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=en.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=en.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return sr(e,s),d}else s.uniforms=en.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=en.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=an.uniform),sr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sr(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}Cn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){yn=e,mn.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},mn.addEventListener(`sessionstart`,xn),mn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=mn.enabled===!0&&mn.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mn.enabled===!0&&mn.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(mn.cameraAutoUpdate===!0&&mn.updateCamera(t),t=mn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=rn.get(e,ae.length),A.init(t),A.state.textureUnits=yt.getTextureUnits(),ae.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,St,t.reversedDepth),ot=this.localClippingEnabled,at=an.init(this.clippingPlanes,ot),re=nn.get(e,ie.length),re.init(),ie.push(re),this.info.render.frame++,mn.enabled===!0&&mn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,j.sortObjects)}wn(e,t,0,j.sortObjects),re.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&re.sort(Te,Ee),(dt=mn.enabled===!1||mn.isPresenting===!1||mn.hasDepthSensing()===!1)&&sn.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&an.beginShadows();let i=A.state.shadowsArray;if(on.render(i,e,t),at===!0&&an.endShadows(),(r&&oe.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)En(n,r,e,i[t]);dt&&sn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(re,e,n,n.viewport)}}else r.length>0&&En(n,r,e,t),dt&&sn.render(e),Tn(re,e,t)}me!==null&&pe===0&&(yt.updateMultisampleRenderTarget(me),yt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),fn.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],yt.setTextureUnits(A.state.textureUnits),at===!0&&an.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),re=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=vt.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,dn.convert(c),dn.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=cr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,dn.convert(u),dn.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dn.convert(t.format),_=dn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},nv=e=>8.8+14*(1-Math.exp(-e/1900)),{sin:rv,cos:iv,PI:av,min:ov,max:sv,abs:cv,floor:lv,ceil:uv,round:dv,hypot:fv}=Math,pv=av*2,mv=(e,t=0,n=1)=>sv(t,ov(e,n)),B={ink:`#271732`,paper:`#fff6d9`,red:`#ff3545`,yellow:`#ffcf32`,orange:`#ff8518`,teal:`#06bfab`,plum:`#644995`,rust:`#df4b21`,deep:`#096375`,pink:`#ff86a4`,wine:`#a62b31`,mint:`#c2ebe1`,jeans:`#244886`,pumpkin:`#ff8b16`,leaf:`#97c82c`,stem:`#648534`,brick:`#753348`},hv=null,gv=0;function _v(e,t){let n=typeof OffscreenCanvas>`u`?Object.assign(document.createElement(`canvas`),{width:e,height:t}):new OffscreenCanvas(e,t);return n.getContext(`2d`,{willReadFrequently:!0}),n}function vv(e,t,n=0){let r=[hv,gv];hv=e,gv=n%3,hv.save(),hv.lineJoin=hv.lineCap=`round`,t(hv),hv.restore(),[hv,gv]=r}var yv=e=>()=>((e=Math.imul(1664525,e)+0x3c6ef35f|0)>>>0)/4294967296,bv=e=>{let t=0;for(let n=0;n<e.length;n++)t=31*t+e.charCodeAt(n)|0;return t};function xv(e=0,t=0,n=1,r=n,i=0){hv.save(),hv.translate(e,t),i&&hv.rotate(i),(n!==1||r!==1)&&hv.scale(n,r)}var Sv=()=>hv.restore();function V(e,t,n,r,i,a){xv(e,t,n,r,i),a(),Sv()}var Cv=new Map;function wv(e){if(typeof e!=`string`)return e;let t=Cv.get(e);return t||(t=new Path2D(e),Cv.size<2e3&&Cv.set(e,t)),t}var Tv=new Map;function Ev(e,t,n=t){let r=`${t}|${n}|${e}`,i=Tv.get(r);if(i)return i;let a=``,o=0;return i=e.replace(/[a-zA-Z]|-?(?:\d*\.)?\d+/g,e=>/[a-z]/i.test(e)?(a=e.toUpperCase(),o=0,e):`${+(e*(a===`V`||a!==`H`&&o++%2?n:t)).toFixed(2)} `),Tv.set(r,i),i}var ey=new Map;function ty(e){let t=ey.get(e);if(t)return t;let n=e.match(/[a-z]|-?(?:\d*\.)?\d+(?:e-?\d+)?/gi),r=[],[i,a,o,s,c]=[0,0,0,``,null];for(;o<n.length;){/[a-z]/i.test(n[o])&&(s=n[o++]);let t=s===s.toLowerCase(),l=()=>Number(n[o++])+(t?i:0),u=()=>Number(n[o++])+(t?a:0),d=s.toUpperCase();if(d===`M`){i=l(),a=u(),c=[[i,a]],r.push(c),s=t?`l`:`L`;continue}let[f,p,m,h,g,_]=[i,a];d===`Z`?([f,p]=c[0],c.closed=!0):d===`H`?f=l():(d===`V`||((d===`Q`||d===`C`)&&(m=l(),h=u()),d===`C`&&(g=l(),_=u()),f=l()),p=u());let v=m===void 0?fv(i-f,a-p):fv(m-i,h-a)+fv(m-f,h-p)+(g===void 0?0:fv(m-g,h-_));if(!Number.isFinite(v))throw Error(`Bad path: ${e}`);let y=(e,t,n,r,i)=>{let a=1-e;return n===void 0?a*t+e*i:r===void 0?a*a*t+2*a*e*n+e*e*i:a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i};for(let e=1,t=uv(v/2.7);e<=t;e++)c.push([y(e/t,i,m,g,f),y(e/t,a,h,_,p)]);i=f,a=p}return ey.size<3e3&&ey.set(e,r),r}function ny(e,t,n=1){let r=yv(t),[i,a]=[r()*7,r()*7],o=gv*2.1+r(),s=e.length-1,c=ov(1,s/16)*n,l=e.closed?pv/sv(s,1):0,u=l?sv(1,dv(s/21))*l:.29,d=l?sv(2,dv(s/11))*l:.55;return e.map(([e,t],n)=>[e+c*(.82*rv(n*u+i+o)+.42*rv(n*d+a-o)),t+c*(.82*iv(n*u+a+o)+.42*rv(n*d+i+2*o))])}function ry(e,t,n,r=3){let i=[];for(let e=0;e<t.length;e+=r)i.push(t[e]);!n&&i.at(-1)!==t.at(-1)&&i.push(t.at(-1));let a=i.length;if(a<3){i.forEach((t,n)=>e[n?`lineTo`:`moveTo`](...t));return}let o=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2];e.moveTo(...o(i[a-1],i[0]));for(let t=0;t<a;t++)e.quadraticCurveTo(...i[t],...o(i[t],i[(t+1)%a]));e.closePath()}var iy=new Map;function ay(e,t){let n=iy.get(e);return n||(n=[],iy.size<1500&&iy.set(e,n)),n[gv]??=t()}var oy=e=>ay(`p${e}`,()=>{let t=new Path2D,n=bv(e);for(let r of ty(e)){let e=r.length;e<2||(e<9?(r.forEach((e,n)=>t[n?`lineTo`:`moveTo`](...e)),t.closePath()):ry(t,ny(r,n,.8),!0,e>40?3:2))}return t}),sy=(e,t)=>ay(`${t}:${e}`,()=>{let n=bv(e),r=yv(n),[i,a]=[new Path2D,new Path2D],o=0;for(let s of ty(e)){let e=s.length-1;if(e<1)continue;let{closed:c}=s;o=sv(o,e);let l=ny(s,n),u=ov(1,e/34),[d,f,p]=[(r()*1.7+.75)*u*(r()>.3?1:-1),(r()*1.6-.4)*u,1+.012*u],[m,h]=[0,0];for(let[e,t]of s)m+=e,h+=t;m/=e+1,h/=e+1,ry(i,ny(s,n+7,1.35).map(([e,t])=>[m+(e-m)*p+d,h+(t-h)*p+f]),c,e>44?4:e>18?3:1);let g=0;for(let t=0;t<e;t++)g+=l[t][0]*l[t+1][1]-l[t+1][0]*l[t][1];let _=g>0?1:-1,v=l.map((t,n)=>{let[r,i]=[l[sv(0,n-1)],l[ov(e,n+1)]],[a,o]=[i[0]-r[0],i[1]-r[1]],s=fv(a,o)||1;return[o/s*_,-a/s*_]}),y=[];if(c&&e>26)for(let t=0;t<(e>95?3:e>50?2:1);t++){let[t,n]=[0,9];for(let i=0;i<7;i++){let i=lv(r()*e),a=v[i][0]*.5+v[i][1]*.86+r()*.35;a<n&&(n=a,t=i)}y.push([t,2.2+r()*(e>70?4.6:2.4)])}let[b,x]=[r()*7,.13+r()*.09],S=t=>{let n=v[mv(t,0,e)],r=.74+(c?.46*(n[0]*.42+n[1]*.9):0)+.3*rv(t*x+b)+.12*rv(t*.47+b+gv);c?r*=ov(1,.35+t*.22):r=(.8+.34*rv(t*x+b))*ov(1,.42+t*.2,.2+(e-t)*.26);for(let[e,n]of y){let i=cv(t-e)/n;i<1.8&&(r*=mv((i-.75)*1.1))}return mv(r,0,1.62)},[C,w]=[[],[]],T=()=>{C.length>1&&(C.forEach((e,t)=>a[t?`lineTo`:`moveTo`](...e)),w.reverse().forEach(e=>a.lineTo(...e)),a.closePath()),C=[],w=[]};for(let n=0;n<=e;n++){let[[e,r],i,a]=[l[n],v[n],t*.62*S(n)];a<.07?T():(C.push([e+i[0]*a,r+i[1]*a]),w.push([e-i[0]*a*.8,r-i[1]*a*.8]))}if(T(),c&&e>20){let[n,i,o]=[l[e-1],l[e],v[e]],[s,c]=[i[0]-n[0],i[1]-n[1]],u=fv(s,c)||1;s/=u,c/=u;let[d,f,p]=[ov(6.5,1.4+e*.05),t*.4*sv(.45,S(e)),(r()-.5)*2.4];a.moveTo(i[0]+o[0]*f,i[1]+o[1]*f),a.quadraticCurveTo(i[0]+s*d*.6,i[1]+c*d*.6,i[0]+s*d+o[0]*p,i[1]+c*d+o[1]*p),a.lineTo(i[0]-o[0]*f,i[1]-o[1]*f),a.closePath()}}return[i,a,o]}),cy=new Map;function H(e,t=B.paper,n=2.7,r=B.ink,i=null){if(!n)return U(e,t);let[a,o,s]=sy(e,n);t&&(hv.fillStyle=t,hv.fill(a),i&&s>24&&(hv.fillStyle=function(e){if(cy.has(e))return cy.get(e);let t=_v(160,160),n=t.getContext(`2d`),r=yv(77);n.lineCap=`round`;for(let t=0;t<(e===`cloth`?410:177);t++){let[t,i,a]=[r()*160,r()*160,6+r()*24];n.strokeStyle=r()<.5?`rgba(60,16,54,${.045+r()*.115})`:`rgba(255,240,190,${.05+r()*.1})`,n.lineWidth=.6+r()*1.6,n.beginPath(),n.moveTo(t,i),e===`cloth`&&n.lineTo(t+1+r()*2,i+r()*.7),e===`comb`&&n.quadraticCurveTo(t+1,i-a*.35,t+a*.52,i-a*.46),e===`plaster`&&(n.lineTo(t+a*.69,i-1),n.moveTo(t+4,i+2),n.lineTo(t+a*.31,i+1)),e===`rind`&&n.quadraticCurveTo(t+a*.56,i-a*.42+r()*2,t+a,i-a*.59),e===`bark`&&n.quadraticCurveTo(t-4,i-a*.36,t+1,i-a),n.stroke()}let i=hv.createPattern(t,`repeat`);return cy.set(e,i),i}(i),hv.fill(a))),hv.fillStyle=r,hv.fill(o)}function U(e,t=B.ink){hv.fillStyle=t,hv.fill(typeof e==`string`?oy(e):e)}var W=(e,t=1.6,n=B.ink)=>H(e,null,t,n);function ly(e,t,n=B.ink){hv.lineWidth=t,hv.strokeStyle=n,hv.stroke(wv(e))}function G(e,t,n,r=n,i=B.ink,a=0,o=0,s=B.ink){if(a&&n>4)return V(e,t,1,1,o,()=>H(Ev(`M-10 1C-11 -14 10 -14 10 -1C11 13 -10 14 -10 1Z`,+(n/10).toFixed(2),+(r/10).toFixed(2)),i,a,s));hv.beginPath(),hv.ellipse(e,t,n,r,o,0,pv),i&&(hv.fillStyle=i,hv.fill()),a&&(hv.lineWidth=a,hv.strokeStyle=s,hv.stroke())}function uy(e,t){hv.save(),hv.clip(wv(e)),t(),hv.restore()}var dy=(e,t,n,r,i)=>{hv.fillStyle=i,hv.fillRect(e,t,n,r)};function fy(e,t,n){let[r,i]=[e,t].map(e=>parseInt(e.slice(1),16));return`#${[16,8,0].map(e=>dv((r>>e&255)*(1-n)+(i>>e&255)*n).toString(16).padStart(2,`0`)).join(``)}`}var py=(e,t=.42)=>fy(e,`#5b2358`,t),my={A:`M0 10L2.9 .2L4 .1L6 10M1.4 6.7L5 6`,B:`M.4 9.6L.2 .3Q6 -.6 5.2 2.6Q5 4.7 .6 5Q6 4.5 5.7 7.4Q5.6 10 .4 9.6`,C:`M5.8 2.3C5 -1 .2 -1 .3 5.4Q.6 12 5.8 8.5`,D:`M.3 10L.2 .3Q5.7 -.3 5.7 4.7Q5.7 9.5 .3 10`,E:`M5.9 0L.3 .3L.5 9.7L6 9.3M.8 5L4.7 4.7`,F:`M5.8 .1L.5 .4L.4 10M1 5L5 4.7`,G:`M5.5 2Q4 -.9 1.6 1Q-.1 2.7 .5 7Q1.4 11 5.4 9L5.7 5.3L3.8 5.4`,H:`M.2 .1L.5 10M5.6 0L5.7 10M1 5.3L5 4.9`,I:`M3 .2L2.9 9.9`,J:`M5.3 .2L5.5 6.7Q5 12 .1 8`,K:`M.4 .1L.1 10M5.7 .2L.4 5.1L6 10`,L:`M.3 0L.5 9.9L5.9 9.6`,M:`M0 10L.6 0L3 5.8L5.7 0L6.4 10`,N:`M.3 10L.1 0L5.8 9.8L5.7 .1`,O:`M3 .2C-1 0 -.8 10.7 3.1 9.8C7.2 9.6 6.5 -.6 3 .2Z`,P:`M.1 10L.3 .3Q6.3 -.7 5.6 3Q5.5 5.6 .8 5.5`,Q:`M3 .2C-1 0 -.8 10.7 3.1 9.8C7.2 9.6 6.5 -.6 3 .2ZM4 7l2.5 4`,R:`M.3 10L.1 .3Q5.4 -.7 5.6 2.4Q5.7 5.2 .7 5.5M2.3 5.7L6 9.9`,S:`M5.4 1.2C2 -1.6 -2 2.3 2 4.5L4.5 5.6C8 7.8 4.3 12 .3 8.6`,T:`M-.2 .5L6.2 .1M3 .7L3.1 10`,U:`M.2 .4L.3 6.5Q.5 10.1 3 9.8Q6 9.9 5.7 5.9L5.6 0`,V:`M.1 0L2.8 10L3.4 10L5.9 0`,W:`M0 0L1 10L3 4L5 10L6 0`,X:`M0 .1L6 10M.1 10L6 .1`,Y:`M0 0L3 5L6 .1M3 5L2.8 10`,Z:`M0 .4L6 0L.2 9.9L6 9.7`},hy={"́":`M2.6 -2.2L4.4 -4.2`,"̀":`M3.6 -2.2L1.6 -4`,"̂":`M.9 -2L3 -4L5.1 -2.2`,"̃":`M.6 -2.3Q1.8 -4.2 3 -3T5.5 -3.7`,"̧":`M3.4 10.4Q5 12.4 2 12.8`};function gy(e,t,n,r,i,a=B.paper,o=1.8,{edge:s=0,line:c=B.ink,lean:l=0,drop:u=0,pitch:d=9.3}={}){let f=[...e],p=e=>e===` `?d*.59:e===`I`?d*.62:d,m=f.reduce((e,t)=>e+p(t),0),h=(e,t,n=0)=>{let r=-m/2;f.forEach((i,a)=>{let o=my[i.normalize(`NFD`)[0]];if(o){xv(r+p(i)/2,n+l*rv(2.2*a+.1),1,1+.08*l*iv(5*a),l*.1*rv(4*a+.6)),hv.transform(1,0,-.07*l,1,-3,-5),ly(o,t,e);for(let n of i.normalize(`NFD`).slice(1))hy[n]&&ly(hy[n],t*.86,e);Sv()}r+=p(i)})};xv(t,n,r/m,i/10),u&&h(c,o+s,u),s&&h(c,o+s),h(a,o),Sv()}var{sin:_y,abs:vy}=Math,yy=[`M-22 -14Q-26 13 -13 24Q1 31 13 23Q26 12 22 -14Q19 -35 -1 -34Q-21 -34 -22 -14Z`,`M-25 -16Q-27 6 -22 19Q-14 30 2 28Q19 29 24 17Q28 2 24 -17Q17 -34 -2 -33Q-22 -33 -25 -16Z`,`M-18 -17Q-28 3 -26 13Q-20 29 0 28Q22 28 27 12Q26 0 18 -18Q12 -34 -2 -33Q-15 -33 -18 -17Z`,`M-20 -16Q-23 8 -13 21Q-7 34 3 33Q12 31 16 19Q25 4 21 -16Q17 -34 0 -34Q-18 -34 -20 -16Z`],by=[`M-14 -30Q-22 -20 -21 -10L-34 -2Q-38 4 -23 6L-24 11L-20 14Q-22 25 -8 27Q12 28 20 12Q28 -10 16 -26Q2 -38 -14 -30Z`,`M-14 -31Q-24 -22 -22 -9Q-38 -9 -35 1Q-31 7 -22 5L-25 12Q-24 27 -6 28Q14 29 22 11Q28 -12 15 -27Q0 -38 -14 -31Z`,`M-12 -31Q-21 -21 -19 -11L-29 -8Q-31 -2 -21 1Q-28 9 -24 17Q-18 29 -2 28Q18 27 23 9Q26 -14 14 -27Q1 -38 -12 -31Z`,`M-13 -31Q-21 -22 -20 -12L-38 5Q-36 10 -21 7L-19 15Q-20 31 -8 32Q8 30 18 13Q27 -10 15 -27Q1 -38 -13 -31Z`],xy=(e,t)=>e[(t%e.length+e.length)%e.length];function Sy(e,t,n){V(e,1,t,1,0,()=>{H(`M-2 -5Q5 -12 9 -4Q9 5 0 8Z`,n,2.4),W(`M3 -4l2 5`,1.5)})}var Cy=e=>{for(let[t,n]of[[-22,-20],[-3,-25],[16,-21],[-31,-5],[-12,-8],[7,-9],[24,-5],[-20,7],[0,5],[17,7]])W(`M${t-4} ${n+3}q0 -8 7 -7q6 3 2 8q-5 3 -6 -2`,1.8,e)},wy=(e,t,n=1.9)=>W(t,n,fy(e,e===B.ink?B.plum:B.paper,.62)),Ty={none:{},short:{over(e,t){t<2&&(H(t?`M-24 -10Q-30 -28 -14 -36Q-8 -44 2 -38Q18 -44 24 -28Q29 -18 24 -4L20 -14Q12 -22 0 -19Q-10 -16 -18 -20Z`:`M-25 -6Q-31 -28 -15 -36Q-7 -44 3 -38Q19 -42 25 -26Q28 -16 24 -5L20 -16Q9 -24 -3 -18Q-13 -15 -20 -18Z`,e,2.8),wy(e,`M-14 -30Q-6 -36 2 -31M10 -33Q18 -30 19 -23`)),t===2&&(H(`M-19 -23Q-25 -35 -10 -38Q6 -45 18 -33Q30 -20 24 2Q20 14 13 12L12 -2Q8 -12 2 -12L-2 -19Q-10 -17 -19 -23Z`,e,2.8),wy(e,`M-8 -31Q4 -38 14 -28M18 -16q3 8 0 14`)),t>2&&(H(`M-24 -4Q-30 -27 -14 -36Q0 -46 16 -36Q30 -25 24 -3Q22 12 13 18L8 14L2 20L-5 14L-11 18Q-22 10 -24 -4Z`,e,2.8),wy(e,`M-12 -30Q-18 -20 -15 -8M2 -36Q-2 -22 1 -8M13 -30Q18 -18 14 -6M-2 6l1 6`))}},curly:{back(e,t){H(t===2?`M-20 -20Q-30 -34 -18 -44Q-12 -60 6 -55Q24 -62 32 -46Q48 -42 44 -24Q54 -8 40 4Q38 20 22 18Q4 20 2 4Z`:`M-26 12Q-44 10 -40 -8Q-52 -22 -38 -34Q-38 -52 -20 -50Q-6 -64 10 -52Q30 -58 36 -40Q52 -32 42 -14Q48 6 30 12Q20 20 0 16Q-16 22 -26 12Z`,e,3.2)},over(e,t){t<2&&H(`M-25 -8Q-33 -22 -24 -30Q-22 -42 -8 -38Q4 -46 14 -37Q28 -38 28 -24Q33 -14 24 -6Q24 -18 14 -17Q6 -24 -4 -18Q-14 -21 -18 -14Q-24 -14 -25 -8Z`,e,2.6),t===2&&H(`M-20 -20Q-26 -34 -12 -38Q2 -48 16 -36Q30 -28 24 -6Q22 6 14 4Q14 -8 4 -10Q2 -20 -8 -18Z`,e,2.4),t>2&&H(`M-26 10Q-42 6 -38 -10Q-48 -24 -34 -34Q-32 -50 -16 -46Q-2 -58 12 -47Q30 -50 34 -34Q48 -26 38 -10Q42 8 26 12Q14 22 0 16Q-14 22 -26 10Z`,e,3),wy(e,t<2?`M-34 -28q4 -12 14 -10M-4 -52q10 -5 16 2M34 -30q7 8 2 16M-40 -4q0 6 5 8`:`M-22 -34q6 -9 14 -4M10 -38q10 -3 13 6M-28 -10q-2 9 6 12M4 -10q8 -6 12 2M22 -8q7 6 2 13M-10 -16q-8 4 -4 12`,2.4)}},long:{back(e,t){H(t===2?`M-4 -34Q24 -44 32 -18Q38 14 34 46Q22 56 6 50Q-2 24 2 0Z`:`M-24 -24Q-38 -4 -36 26Q-38 42 -30 50L-12 44L14 46L30 50Q40 38 35 20Q38 -6 24 -26Z`,e,3)},over(e,t){t<2&&(H(`M-26 10Q-34 -26 -12 -37Q4 -44 17 -35Q34 -24 27 10L22 6Q24 -14 8 -26Q-2 -16 -20 -14Q-22 0 -26 10Z`,e,2.8),wy(e,`M8 -26Q-6 -32 -16 -24M12 -32Q24 -24 25 -10`)),t===2&&(H(`M-19 -22Q-24 -36 -8 -39Q12 -44 24 -28Q36 -10 34 24L30 46L16 48Q20 22 12 8Q10 -10 -2 -16Z`,e,2.8),wy(e,`M0 -32Q22 -32 26 0M22 14q4 14 1 26`)),t>2&&(H(`M-27 0Q-32 -30 -12 -38Q2 -45 16 -37Q33 -27 29 2Q34 30 29 52L18 47L6 54L-6 48L-18 54L-29 48Q-32 24 -27 0Z`,e,3),wy(e,`M-14 -28Q-20 0 -16 38M2 -36Q-4 4 0 42M16 -28Q22 4 16 40`,2.2))}},bun:{back(e,t){t<2&&H(`M-13 -34Q-18 -54 2 -55Q20 -53 14 -34Z`,e,3),t===2&&H(`M12 -34Q14 -54 32 -48Q46 -36 34 -22Q22 -18 14 -24Z`,e,3)},over(e,t){Ty.short.over(e,t),t>2&&(H(`M-14 -30Q-20 -50 0 -52Q20 -50 15 -30Q0 -20 -14 -30Z`,e,3),wy(e,`M-8 -36Q0 -48 9 -38M-4 -30q5 -8 9 -1`),W(`M-12 -27Q0 -20 13 -27`,4,B.red))}},pigtails:{back(e,t){let n=(t,n)=>V(t,-8,n,1,0,()=>{H(`M0 0Q10 -18 24 -8Q34 6 24 22L18 12L10 18Q4 10 0 0Z`,e,3),G(3,-2,4,5,B.yellow,2)});t!==2&&n(-22,-1),t!==2&&n(22,1)},over(e,t){Ty.short.over(e,t),t===2&&V(16,-6,1,1,.3,()=>{H(`M0 0Q12 -14 26 -4Q34 10 22 26L17 14L8 18Z`,e,3),G(3,1,4,5,B.yellow,2)}),t>2&&W(`M1 -38Q-3 -10 0 14`,2.2,fy(e,B.paper,.5))}},pony:{back(e,t){t<2&&V(18,-28,1,1,0,()=>H(`M-6 2Q-2 -20 20 -18Q38 -10 30 30Q24 16 16 14Q18 2 -4 4Z`,e,3))},over(e,t){t===2&&V(20,-22,1,1,0,()=>{H(`M-6 2Q-2 -22 22 -18Q46 -6 30 44Q26 26 18 22Q22 2 -4 4Z`,e,3),wy(e,`M8 -8Q24 -12 28 14`)}),Ty.short.over(e,t),t===2&&H(`M14 -28Q22 -30 22 -22L18 -14L13 -18Z`,B.yellow,2),t>2&&(H(`M-7 -24Q0 -30 8 -24Q16 0 9 34Q2 26 -4 30Q-12 4 -7 -24Z`,e,3),wy(e,`M0 -18Q5 4 2 22`),H(`M-8 -26L9 -27L8 -19L-8 -18Z`,B.yellow,2))}},bowl:{over(e,t){t<2&&(H(`M-29 0Q-36 -40 1 -43Q36 -40 29 -1L22 -2L20 -12L-19 -10L-22 0Z`,e,3.2),wy(e,`M-18 -32Q-24 -24 -23 -14M-4 -38Q-8 -26 -7 -14M10 -37Q14 -26 11 -14`)),t===2&&(H(`M-23 -10Q-26 -38 0 -42Q32 -38 28 2L6 2L5 -9Z`,e,3.2),wy(e,`M-10 -30Q-14 -20 -12 -13M4 -36Q4 -24 6 -13M18 -28q6 12 4 22`)),t>2&&(H(`M-28 2Q-34 -40 0 -43Q34 -40 28 2Q14 10 0 7Q-14 10 -28 2Z`,e,3.2),wy(e,`M-16 -32Q-22 -16 -18 0M0 -38Q-4 -18 0 2M15 -33Q22 -16 17 0`))}},curls:{back(e,t){H(t===2?`M4 -28Q26 -44 34 -24Q46 -10 34 6Q34 20 18 16Z`:`M-27 -8Q-42 -26 -26 -40Q-22 -60 2 -54Q24 -60 27 -40Q42 -26 26 -6Z`,t===2?e:B.mint,3)},over(e,t){t<2&&(H(`M-30 6Q-46 -10 -32 -20Q-28 -36 -10 -33Q6 -42 20 -32Q40 -30 34 -14Q42 -2 30 6L22 -14Q10 -8 -4 -16Q-16 -8 -22 -14Z`,e,3),W(`M-24 -36Q-10 -44 20 -38`,5,B.red),W(`M-30 -14q4 -8 11 -7M24 -22q8 2 6 10`,2,B.plum)),t===2&&(H(`M-22 -18Q-28 -34 -10 -38Q4 -50 18 -38Q36 -34 34 -16Q44 -2 32 8Q26 20 14 12Q18 -4 8 -10Q0 -16 -8 -14Z`,e,3),H(`M-6 -44Q6 -58 22 -44Q34 -34 32 -22Q14 -40 -8 -36Z`,B.mint,2.8),W(`M-8 -36Q14 -40 33 -21`,4.4,B.red),W(`M-14 -28q6 -7 12 -4M24 -6q8 3 5 10`,2,B.plum)),t>2&&(H(`M-28 8Q-44 -6 -32 -20Q-34 -36 -16 -38Q0 -46 16 -38Q36 -34 33 -18Q44 -4 28 8Q16 20 2 13Q-14 20 -28 8Z`,e,3),H(`M-28 -26Q-22 -58 2 -55Q26 -56 28 -26Q2 -42 -28 -26Z`,B.mint,3),W(`M-29 -25Q2 -42 29 -25`,5,B.red),Cy(fy(e,B.plum,.55)))}},tufts:{over(e,t,{tone:n}={}){let r=t=>V(t*23,-3,t,1,0,()=>H(`M-3 6Q-5 -8 1 -10Q9 -9 7 -3L10 2L5 3L6 8Z`,e,2.2));t<2&&(H(`M-23 6Q-42 -4 -34 -20Q-28 -31 -19 -25L-24 -17L-19 -12L-22 6Z`,e,2.6),H(`M23 4Q40 -4 34 -19Q29 -28 20 -24L24 -16L20 -10Z`,e,2.6),W(`M-8 -33l-6 -7M1 -35l1 -8`,1.7)),t===2&&(H(`M-2 -20Q12 -30 24 -20Q36 -8 26 10L14 13Q16 0 6 -8Z`,e,2.8),W(`M-6 -34l2 -8M4 -35l6 -6M10 -16l12 4M14 -4l10 2`,1.7)),t>2&&(H(`M-26 -13Q-20 -14 -18 -6Q-12 5 0 5Q13 5 19 -6Q21 -14 27 -13Q30 4 21 15Q17 21 11 18Q6 23 0 19Q-6 23 -11 18Q-17 21 -21 15Q-29 4 -26 -13Z`,e,2.4),W(`M-20 0q0 6 3 11M-12 7l1 8M-4 9l0 7M5 9l0 7M13 7l-1 8M21 0q0 6 -3 11M-4 -33l-4 -7M3 -34l3 -8`,1.6,e===B.ink?`#6b5a78`:B.ink),U(`M-13 -14Q-12 -26 1 -28Q-6 -22 -8 -13Q-11 -11 -13 -14Z`,`#fff6d9b0`),t===4?(r(-1),Sy(-24,-1,n)):Sy(3,1,n),t===4&&(r(1),Sy(24,1,n)))}},mop:{over(e,t){t<2&&(H(`M-24 0Q-42 -8 -32 -22Q-38 -40 -16 -40Q-8 -56 10 -46Q34 -50 32 -28Q44 -16 28 -6Q24 -20 10 -14Q2 -24 -6 -14Q-18 -18 -24 0Z`,e,3.2),W(`M-24 -22Q-22 -34 -10 -34M-2 -38Q4 -28 0 -20M14 -40Q22 -32 18 -20`,2.2,B.rust)),t===2&&(H(`M-22 -10Q-36 -22 -20 -36Q-14 -52 6 -46Q28 -50 32 -28Q42 -10 26 6Q18 14 12 6Q14 -8 2 -12Q-10 -22 -22 -10Z`,e,3.2),W(`M-12 -28Q0 -38 10 -30M18 -26Q26 -14 20 0`,2.2,B.rust)),t>2&&(H(`M-26 4Q-42 -8 -32 -24Q-36 -42 -14 -42Q0 -56 14 -44Q36 -44 33 -24Q44 -8 28 6Q18 18 8 12Q-4 22 -12 12Q-20 14 -26 4Z`,e,3.2),Cy(fy(e,B.rust,.5)))}}};function Ey(e,t,n){let r=e.tone,i=()=>{H(`M-8 -31Q-10 -46 2 -46Q14 -44 10 -35Q5 -30 2 -36Q8 -38 4 -41Q-3 -41 -1 -30Z`,e.hairColor,2.4),H(`M-16 -28Q-8 -36 0 -33Q12 -37 18 -27Q8 -31 1 -28Q-8 -31 -16 -28Z`,e.hairColor,2)};if(t>2){H(`M-9 16L-9 32L10 32L9 16Z`,r,2.6),t===4?(Sy(-26,-1,r),Sy(26,1,r)):Sy(8,1,r),H(`M-28 -4Q-28 -33 0 -33Q29 -33 28 -3Q28 26 0 27Q-28 26 -28 -4Z`,r,3.1),H(`M-22 -14Q-20 -34 0 -34Q21 -34 23 -14Q12 -4 2 -9Q-10 -3 -22 -14Z`,e.hairColor,2.6),e.toddler||i();return}let a=[0,-8,-15][t];t<2&&Sy(28+a*.3,1,r),t||Sy(-28,-1,r),H(t===2?`M-25 -10Q-22 -33 2 -33Q29 -32 29 -4Q28 25 2 27Q-16 28 -22 17Q-33 12 -28 3Q-31 -2 -25 -10Z`:`M-28 -6Q-28 -33 0 -33Q29 -33 28 -5Q33 12 20 21Q0 31 -20 21Q-33 12 -28 -6Z`,r,3.1),t===2&&Sy(10,1,r);for(let r of t===2?[-.1]:[-1,1]){let i=r*11*(t?.88:1)+a;n===`laugh`?W(`M${i-4} -1q4 -7 8 0`,2.8):(G(i,-3,4.6,6,B.ink),G(i-1.4,-5.4,1.7,2,B.paper)),W(`M${i-5} -15Q${i} -19 ${i+5} -15`,2,e.hairColor),G(i+r*7+(t===2?5:0),8,5,3.8,`#ff7a5c`)}G(a*1.25,4,3.4,2.6,fy(r,`#ff4a2e`,.4)),V(a*1.05,12,t===2?.7:1,1,0,()=>{H(`M-9 -2Q0 2 9 -2Q8 9 0 9Q-8 9 -9 -2Z`,`#7a2140`,2),e.toddler?U(`M-5 5Q0 1 5 5Q0 10 -5 5Z`,B.red):U(`M-4 -1L0 0L4 -1L3.500 3L-3.500 3Z`,B.paper)}),e.toddler||i()}function e2(e,t,n=null){var r;if(e.infant){Ey(e,t);return}let i=(r=e.id??0,{skull:xy([0,2,1,3],r),nose:xy([0,1,2,3,4],r*3+1),eyes:xy([`wide`,`dots`,`half`,`wide`,`uneven`],r),mouth:xy([`grin`,`gap`,`smirk`,`open`,`flat`,`tongue`],r*5+2),brow:xy([-.2,.15,0,.3],r),...e}),a=Ty[i.hair??`short`]??Ty.short,o=i.hairColor??B.ink,s=i.helmet||i.cap;i.helmet&&i.hair===`curly`||a.back?.(o,t),i.toddler?Ey(i,t,n):t<2?function(e,t,n,r){let i=-8*_y(n*Math.PI/4),a=yy[e.skull];if((n===0||n===1)&&Sy(23+i*.4,1,t),n===0&&Sy(-23,-1,t),H(a,t,3.1),U(`M14 -20Q28 6 9 25Q24 20 24 2Q24 -12 14 -20Z`,py(t,.24)),e.beard&&H(`M-23 2Q-20 14 -10 11Q0 6 12 11Q21 12 23 0Q28 24 10 31Q-6 35 -18 25Q-26 16 -23 2Z`,e.beard,2.6),function(e,t,n){let r=1-vy(t)*.035,i=t*.16,a=n===`scared`;for(let o of[-1,1]){let s=o*9.5*(o*t<0?r:1)+t,c=o*t>0?r:1;if(a)G(s,-5,7.4*c,9,B.paper,2.3),G(s+i,-4,1.9,2.4);else if(n===`laugh`)W(`M${s-6} -3Q${s} -11 ${s+6} -3`,3);else if(e.eyes===`dots`)G(s+i,-5,2.7*c,3.8);else if(e.eyes===`half`)V(s,-4,c,1,0,()=>{H(`M-7 -3Q0 -5 8 -3Q7 6 0 6Q-7 5 -7 -3Z`,B.paper,2),G(1+i,0,2.6,3.4),W(`M-8 -4Q0 -6 9 -4`,3)});else{let n=e.eyes===`uneven`&&o>0?1.28:1;G(s,-5,6.4*c*n,7.6*n,B.paper,2.2),G(s+1.6*Math.sign(t||1)+i,-4.5,2.4,3.4)}}for(let n of[-1,1])V(9.8*n+t,a?-20:-16.5,n,1,a?-.3:e.brow*n,()=>U(`M-7 2Q-2 -5 8 -2L9 1Q0 -1 -7 2`,e.browColor??B.ink))}(e,i,r),function(e,t,n){let r=n===`scared`?`scream`:n===`laugh`?`open`:e.mouth;xv(t*1.15,14,1-vy(t)*.02,1),r===`grin`&&(H(`M-13 -3Q0 3 13 -4Q12 9 1 9Q-11 9 -13 -3Z`,`#8a2440`,2),U(`M-10 -1Q0 4 11 -2L10 3Q0 6 -9 3Z`,B.paper)),r===`gap`&&(W(`M-13 -2Q-2 8 13 -3`,2.8),H(`M-4 2L2 3L2 9L-4 8Z`,B.paper,1.7)),r===`smirk`&&W(`M-7 3Q3 6 11 -3L13 -5`,2.8),r===`flat`&&(W(`M-8 2Q0 -1 9 2`,2.8),W(`M-3 7l6 0`,1.6)),r===`tongue`&&(W(`M-12 -1Q0 7 12 -2`,2.6),H(`M1 2Q11 -1 11 6Q9 13 3 9Z`,B.red,2)),r===`lips`&&U(`M-9 0Q-5 -6 -1 -3Q4 -7 10 0Q2 10 -9 0Z`,B.red),r===`open`&&(H(`M-13 -4Q0 1 14 -5Q15 13 1 13Q-12 12 -13 -4Z`,`#6b1a38`,2),U(`M-10 -2Q0 3 12 -3L11 1Q0 5 -9 2Z`,B.paper),U(`M-6 9Q1 3 8 8Q1 14 -6 9Z`,B.red)),r===`scream`&&(G(0,3,8,9,B.ink,2),G(0,8,5,3,B.red)),r===`whistle`&&G(2,2,3.4,4,B.ink),Sv()}(e,i,r),e.moustache&&V(i,8,1,1,0,()=>H(`M0 -2C-9 -10 -17 8 -26 0Q-22 13 -9 8L0 4Q13 14 25 1Q15 6 9 -4Q3 -7 0 -2Z`,e.moustache,2)),V(i*1.35,4,1,1,0,()=>function(e,t,n){let r=n??fy(t,`#ff4a2e`,.34);H(xy([`M-6 2Q-4 -9 5 -7Q13 -3 7 4Q0 9 -6 2Z`,`M-1 -10Q-9 2 -7 6Q0 9 5 5L1 2`,`M-3 0Q0 -5 4 -1Q5 4 0 4Q-4 4 -3 0Z`,`M-8 1Q-5 -4 -2 -3Q1 -8 5 -3Q11 -2 8 4Q0 8 -8 1Z`,`M-2 -8Q3 -9 4 -1Q8 7 0 7Q-7 6 -2 -8Z`],e),r,2.2)}(e.nose,t,e.noseColor)),function(e,t){if(e.shades)xv(t,-5),H(`M-24 -7Q-12 -11 -2 -5L2 -5Q12 -11 24 -7Q25 9 11 8Q4 7 0 -1Q-5 9 -13 8Q-25 6 -24 -7Z`,B.ink,1.6),W(`M-17 -3l5 -2M9 -3l5 -2`,1.8,B.plum),Sv();else if(e.glasses){W(`M-24 -4L24 -5`,2);for(let e of[-1,1])G(e*9.8+t,-4,9.4,9.6,null,2.6)}}(e,i),e.freckles)for(let[e,t]of[[-16,7],[-12,10],[-18,11],[14,7],[18,10]])G(e+i*.5,t,1.3,1.3,B.rust);e.earring&&(G(24+i*.4,11,3.4,4.4,e.earring,1.6),n||G(-24,11,3.4,4.4,e.earring,1.6))}(i,i.tone,t,n):t===2?function(e,t,n){H(by[e.skull],t,3.1),U(`M10 -24Q24 -6 14 14Q6 26 -10 27Q12 30 21 11Q28 -12 10 -24Z`,py(t,.24)),e.beard&&H(`M-22 9Q-14 4 -2 6Q6 2 9 -4Q18 10 8 24Q-6 34 -20 27Q-28 20 -22 9Z`,e.beard,2.6),n===`laugh`?W(`M-19 -7Q-14 -13 -8 -7`,3):e.eyes===`dots`?G(-14,-8,2.5,3.6):(G(-13,-8,5.4,7,B.paper,2.1),G(-15.5,-7.5,2.2,3.2)),W(`M-20 -18Q-13 -22 -6 -17`,3),[`open`,`grin`].includes(e.mouth)||n?(H(`M-24 11Q-14 14 -7 9Q-7 20 -17 20Q-23 18 -24 11Z`,`#6b1a38`,1.8),U(`M-22 12Q-14 15 -9 11L-10 14Q-16 17 -21 15Z`,B.paper)):e.mouth===`lips`?U(`M-27 10Q-20 7 -14 12Q-21 18 -26 15Z`,B.red):W(`M-24 13Q-16 17 -9 11`,2.6),e.moustache&&H(`M-25 6Q-15 2 -4 9Q-12 15 -27 12Z`,e.moustache,2),e.shades?(H(`M-27 -13L-5 -13Q-3 2 -14 2Q-24 1 -27 -13Z`,B.ink,1.6),W(`M-6 -11L10 -6`,3)):e.glasses&&(G(-14,-8,8.4,9.4,null,2.6),W(`M-6 -8L10 -6`,2.2)),V(8,0,1,1,.1,()=>{H(`M-5 -6Q3 -13 7 -4Q7 7 -1 8Q-7 4 -5 -6Z`,t,2.4),W(`M0 -5q4 3 0 7`,1.6)}),e.earring&&G(8,13,3.4,4.6,e.earring,1.6)}(i,i.tone,n):function(e,t,n){H(`M-9 14L-10 34L11 34L10 14Z`,t,2.6),n===4?(Sy(-23,-1,t),Sy(23,1,t)):Sy(4,1,t),H(yy[e.skull],t,3.1),n===3&&(H(`M-20 -8L-28 0Q-29 5 -21 5Z`,t,2.4),(e.shades||e.glasses)&&W(`M-21 -9L2 -5`,3),Sy(2,1,t))}(i,i.tone,t),i.cap&&t>2&&i.hair===`mop`?function(e){H(`M-27 -12Q-33 2 -28 12L-23 8L-20 17L-14 11L-9 20L-3 13L3 21L8 12L14 18L18 9L24 13Q32 2 27 -12Z`,e,2.8),W(`M-20 -4L-21 6M-11 -4L-10 9M0 -4L-1 9M10 -4L10 8M19 -4L20 5`,1.9,fy(e,B.rust,.5))}(o):s&&t>2&&i.hair===`none`||a.over?.(o,t,i),function(e,t){if(e.helmet){let[n,r]=[e.helmet,py(e.helmet)];xv(0,-4),t===2?(H(`M-30 -10Q-34 -48 2 -51Q36 -48 34 -6Q10 -14 -30 -10Z`,n,3.6),U(`M8 -49Q34 -44 32 -8Q26 -14 18 -12Q24 -34 8 -49Z`,r),W(`M-18 -34Q0 -46 20 -34M-20 -24Q2 -36 26 -22`,4,e.helmetStripe??B.yellow),W(`M7 12Q5 25 -9 32`,2.8)):(H(`M-32 -4Q-38 -48 0 -52Q38 -48 32 -5Q16 -12 0 -12Q-18 -12 -32 -4Z`,n,3.6),U(`M12 -48Q34 -40 30 -8Q24 -12 18 -12Q24 -32 12 -48Z`,r),U(`M-7 -51Q0 -54 8 -51L13 -13Q0 -15 -12 -13Z`,e.helmetStripe??B.yellow),t<2?W(`M-14 27Q0 35 14 26`,2.8):H(`M-10 -20Q0 -24 10 -20L8 -13L-8 -13Z`,B.ink,1)),Sv();return}if(!e.cap)return;let[n,r]=[e.cap,py(e.cap)];if(e.paper){H(t===2?`M-22 -20L-26 -46L14 -50L22 -22Z`:`M-24 -20L-20 -48L20 -49L25 -19Z`,B.paper,2.8);for(let e of[-41,-29])W(`M-20 ${e}L18 ${e-1}`,5,B.red)}else t<2&&(H(`M-26 -14Q-30 -44 0 -45Q30 -44 26 -14Z`,n,3.2),U(`M10 -43Q28 -38 24 -16L16 -16Q20 -32 10 -43Z`,r),H(t?`M-34 -11Q-14 -24 22 -15Q10 -7 -10 -6Q-28 -4 -34 -11Z`:`M-28 -10Q-14 -23 14 -21Q28 -18 28 -10Q0 -16 -28 -10Z`,n,3),G(0,-45,3,2.4,r,1.6)),t===2&&(H(`M-20 -17Q-24 -44 4 -46Q32 -42 27 -10Q8 -18 -20 -17Z`,n,3.2),H(`M-14 -24Q-32 -24 -45 -13Q-30 -8 -12 -15Z`,n,3),U(`M12 -44Q30 -36 25 -12L16 -14Q24 -30 12 -44Z`,r)),t>2&&(H(`M-27 -4Q-32 -44 0 -47Q32 -44 27 -4Q14 -10 0 -10Q-14 -10 -27 -4Z`,n,3.2),U(`M10 -45Q32 -38 26 -6L16 -9Q22 -30 10 -45Z`,r),H(`M-8 -10Q0 -18 8 -10Z`,e.tone,2),W(`M-9 -10Q0 -8 9 -10`,3.4,r),W(`M0 -46L0 -22`,1.6),G(0,-46,3,2.4,r,1.6))}(i,t),i.phones&&function(e){if(e<2){H(`M-7 -50Q-33 -44 -29 -4L-22 -4Q-26 -36 1 -46Q28 -38 24 -4L30 -4Q34 -46 -7 -50Z`,B.red,2.2);for(let e of[-26,26])G(e,2,8,13,B.red,2.8),G(e,2,4,8,B.pink,1.6)}if(e===2&&(H(`M-2 -50Q14 -52 14 -8L6 -8Q6 -44 -6 -46Z`,B.red,2.2),G(9,1,11,14,B.red,2.8),G(9,1,6,9,B.pink,1.8)),e>2){H(`M-31 -4Q-36 -50 0 -52Q36 -50 31 -4L24 -4Q27 -42 0 -45Q-27 -42 -24 -4Z`,B.red,2.4);for(let e of[-28,28])G(e,2,7,13,B.red,2.8)}}(t),i.gum&&t<3&&G(t===2?-36:t?-12:2,15,12+i.gum*3,13+i.gum*3,B.pink,2.6)}var K=[`#ad5036`,`#e09a63`,`#ffaf68`,`#7f3d36`,`#ffc890`],{sin:t2,cos:n2,PI:r2,min:i2,max:a2,abs:o2,hypot:s2,atan2:c2}=Math,l2=r2*2,q=e=>Math.round(e*10)/10,u2=(e,t)=>t2(e*l2+t*r2);function d2(e,t){let n=(t%1+1)%1,r=e.length-1;for(;e[r][0]>n;)r--;let[i,a]=[e[r],e[r+1]??[1+e[0][0],...e[0].slice(1)]],o=(n-i[0])/(a[0]-i[0]);return i.slice(1).map((e,t)=>e+(a[t+1]-e)*o)}var f2=[[0,.36,0,-.3],[.1,.24,0,0],[.42,-.144,0,.12],[.6,-.36,.05,.75],[.7,-.27,.15,.95],[.8,.06,.12,.4],[.9,.31,.08,-.12]],p2=[[0,.4,0,-.2],[.2,0,0,0],[.38,-.4,.07,.75],[.5,-.66,.36,1.35],[.62,-.46,.58,1.65],[.75,.04,.46,1.1],[.87,.42,.3,.25],[.95,.47,.1,-.2]],m2=[[0,.93],[.2,.86],[.5,.92],[.76,.98],[.9,1.03]],h2=(e,t,n,r=.12)=>{let i=t/.45;return{pitch:!0,tall:.965-.022*n2(e*l2*2)*i,twist:n2(e*l2)*.2*i,drop:t2(e*l2)*1.6,feet:[0,1].map(t=>{let[n,r,a]=d2(f2,e+t/2);return[n*i,r*i,a*i2(1,i)]}),arms:[0,1].map(i=>[n2(e*l2+i*r2)*t*.95-n*.15,r,-n-a2(0,-n2(e*l2+i*r2))*.3])}},g2=(e,t=1)=>({pitch:!0,tall:d2(m2,e*2)[0],twist:n2(e*l2)*.34,drop:t2(e*l2)*2.4,narrow:.35,feet:[0,1].map(n=>{let[r,i,a]=d2(p2,e+n/2);return[r*t,i*t,a]}),arms:[0,1].map(t=>[n2(e*l2+t*r2)*.8-.1,.24,-1.55+n2(e*l2+t*r2)*.25])}),_2={anchor:`hip`,legs:[[-1.42,.14,1.35],[-1.42,.14,1.35]]},v2={walk:{n:12,pose:(e,t)=>{let n=t.gait??{};return{...h2(e,(n.reach??.52)*.9,n.bend??.5),lean:n.lean??.03,roll:t2(e*l2)*.035,nod:n2(e*l2*2-.9)*.035}}},hug:{n:12,wide:1.2,pose:(e,t)=>{let n=v2.walk.pose(e,t);return n.arms[t.hug]=[-.35,1.05,-.5],n}},push:{n:12,pose:e=>({...h2(e,.34,.3),lean:.1,arms:[[-.95,.14,-.35],[-.95,.14,-.35]]})},run:{n:12,wide:1.2,pose:e=>({...g2(e,.92),lean:.2,mood:`laugh`})},toddle:{n:10,wide:1.3,pose:e=>({...h2(e,.46,.5),arms:[0,1].map(t=>[u2(e,t)*.3,1.4+.25*u2(e,t),-.4]),roll:t2(e*l2)*.13,mood:`laugh`})},dither:{n:8,wide:1.3,pose:e=>({...h2(e,.2,.6),arms:[0,1].map(t=>[-.3,1.2+.35*u2(e,t),-.6]),roll:t2(e*l2)*.09})},firstSteps:{n:10,wide:1.4,pose:e=>({...h2(e,.32,.2),arms:[[-.5,1.9,-.4],[-.5,1.9,-.4]],roll:t2(e*l2)*.17})},plop:{n:2,wide:1.4,pose:e=>({hip:9,legs:[[-1.5,.42,.3],[-1.5,.42,.3]],arms:[[-.5,.9+e*.5,-.4],[-.5,1.1-e*.3,-.4]],mood:`laugh`})},openArms:{n:2,wide:1.2,pose:e=>({sink:.5,lean:.3,legs:[[-.45,0,1.75],[-1.65,0,1.6]],arms:[[-1.25,.45+e*.2,-.15],[-1.3,.55-e*.2,-.15]],mood:`laugh`})},stand:{n:1,pose:(e,t)=>{let n=t.id??0;return{roll:.05*t2(n*2.3),legs:[[.05,.04,.06],[-.1,.08,.1]],arms:[0,1].map(e=>[-.15-(n+e)%3*.24,.16,-((n*2+e)%3)*.75]),nod:.06*n2(n*3)}}},cook:{n:6,wide:1.5,pose:e=>({legs:[[0,.06,0],[0,.06,0]],arms:[0,1].map(t=>[-.85-t2(e*l2+t*2.4)*.3,.3,-.85]),roll:.05*t2(e*l2)})},crank:{n:6,wide:1.2,pose:e=>({legs:[[.06,.1,.1],[-.1,.1,.1]],arms:[0,1].map(t=>{let n=e*l2+t*r2;return[-1.35+t2(n)*.38,.04+n2(n)*.2,-.45-n2(n)*.3]})})},airWalk:{n:6,pose:e=>{let t=t2(e*l2)*.46;return{legs:[[t,0,.05],[-t,0,.05]],arms:[[-.75,.1,-.5],[-.75,.1,-.5]]}}},wave:{n:4,wide:1.2,pose:e=>({legs:[[.04,.05,.05],[-.06,.06,.05]],arms:[[-.2,.3,-.9],[0,2.55+t2(e*l2)*.35,-.3]],mood:`laugh`})},climb:{n:4,pose:e=>({legs:[0,1].map(t=>[-.75-u2(e,t)*.55,.05,1+u2(e,t)*.4]),arms:[0,1].map(t=>[-1.75+u2(e,t)*.45,.25,-.3])})},hang:{n:4,anchor:`hands`,pose:e=>({legs:[0,1].map(t=>[-.3+t2(e*l2+t)*.4,.06,.6]),arms:[[-3.08,.1,-.1],[-3.08,.1,-.1]],mood:`laugh`})},slide:{n:1,wide:1.4,pose:()=>({..._2,legs:[[-1.4,.2,.25],[-1.4,.2,.25]],arms:[[-.4,2.3,-.2],[-.4,2.2,-.2]],mood:`laugh`})},swing:{n:4,wide:1.2,pose:e=>({..._2,lean:-.2*n2(e*l2),legs:[0,1].map(()=>[-1.45,.08,.75+n2(e*l2)*.7]),arms:[[-.4,.55,-1.7],[-.4,.55,-1.7]],mood:`laugh`})},ride:{n:1,wide:1.2,pose:()=>({..._2,legs:[[-1.1,.5,1.1],[-1.1,.5,1.1]],arms:[[-1.05,.1,-.3],[-1.05,.1,-.3]],mood:`laugh`})},spin:{n:1,wide:1.3,pose:()=>({..._2,legs:[[-1.5,.3,.9],[-1.5,.3,.9]],arms:[[-.5,.95,-.4],[-.5,.95,-.4]],mood:`laugh`})},phone:{n:1,wide:1.2,pose:()=>({..._2,lean:.16,legs:[[-1.42,.1,1.35],[-1.66,-.24,1.3]],arms:[[-.75,0,-1.3],[-.75,0,-1.3]],nod:.2})},chat:{n:1,wide:1.2,pose:()=>({..._2,legs:[[-1.42,.12,1.35],[-1.7,-.24,1.2]],arms:[[-.4,.18,-.8],[-.7,.8,-1.5]],mood:`laugh`})},rest:{n:1,wide:1.2,pose:()=>({..._2,lean:-.06,arms:[[-.4,.16,-.75],[-.4,.16,-.75]]})},cuddle:{n:1,wide:1.2,pose:()=>({..._2,lean:-.05,arms:[[-.5,.12,-.6],[-.3,1.25,-.4]],mood:`laugh`})},picnic:{n:4,wide:1.4,pose:e=>({hip:9,legs:[[-1.45,.5,.7],[-1.45,.5,.7]],arms:[0,1].map(t=>[-.7-a2(0,t2(e*l2+t))*.8,.25,-1]),mood:e>.4?`laugh`:null})}},y2=([e,t,n],r)=>[e,t*n2(r)-n*t2(r),t*t2(r)+n*n2(r)],b2=([e,t,n],r)=>[e*n2(r)-t*t2(r),e*t2(r)+t*n2(r),n],x2=(e,t)=>e.map((e,n)=>e+t[n]);function S2({h:e=1.7,wide:t=1}){let n=e*110*.94,r=n*(.31+.13*i2(1,a2(0,(1.62-e)/.7))),i=n-r*.93;return{tall:n,crown:r,leg:i*.53,torso:i*.47,half:(9+n*.062)*t,arm:i*.47*.52,limb:5.4+n*.017,scale:r/60}}var C2=[.14,.14,.1,.24,.28];function w2(e,t,n,r=0){let i=([e,t,i])=>{let a=e*t2(n)+i*n2(n);return{x:e*n2(n)-i*t2(n),y:-t+a*r,near:a}},a=t.anchor===`hip`?0:t.tall?e.leg*t.tall:t.hip??e.leg*(1-(t.sink??0)),o=e=>x2((e=>y2(b2(e,-(t.roll??0)),t.lean??0))(e),[0,a,0]),s=([e,t,n],r)=>[e*n2(r)+n*t2(r),t,n*n2(r)-e*t2(r)],c=t.twist??0;return{legs:t.feet?t.feet.map(([n,r,o],l)=>{let u=l?1:-1,d=x2(s([u*e.half*.5,0,0],c),[0,a+u*(t.drop??0),0]),[f,p]=[e.leg*.5,e.leg*.48],m=[u*e.half*(t.narrow??.42)+(t.slide??0),e.leg*(.03+r),n*e.leg],h=Math.hypot(...m.map((e,t)=>e-d[t]));h>(f+p)*.995&&(m=m.map((e,t)=>d[t]+(e-d[t])*(f+p)*.995/h));let g=i2(h,(f+p)*.995),_=(f*f-p*p+g*g)/(2*g),v=Math.sqrt(a2(0,f*f-_*_)),[y,b]=[(m[1]-d[1])/g,(m[2]-d[2])/g],x=[d[0]+(m[0]-d[0])*_/g+u*v*.1,d[1]+y*_+b*v,d[2]+b*_-y*v];return{top:i(d),bend:i(x),end:i(m),ahead:i([0,-t2(o),n2(o)]),folded:o,foot:m}}):t.legs.map(([t,n,r],o)=>{let s=o?1:-1,c=[s*e.half*.5,a,0],l=x2(c,y2(b2([0,-e.leg*.5,0],s*n),t)),u=x2(l,y2(b2([0,-e.leg*.46,0],s*n*.4),t+r));return{top:i(c),bend:i(l),end:i(u),ahead:i(y2([0,0,1],t+r)),folded:t+r,foot:u}}),arms:t.arms.map(([t,n,r],a)=>{let l=a?1:-1,u=o(s([l*e.half*.92,e.torso*.86,0],-c*1.4)),d=x2(u,y2(b2([0,-e.arm,0],l*n),t)),f=x2(d,y2(b2([0,-e.arm,0],l*n),t+r));return{top:i(u),bend:i(d),end:i(f)}}),hip:i([0,a,0]),neck:i(o([0,e.torso,0]))}}function T2(e,t){let[n,r]=[[],[]];return e.forEach((i,a)=>{let[o,s]=[e[a2(0,a-1)],e[i2(e.length-1,a+1)]],c=s2(s.x-o.x,s.y-o.y)||1,[l,u]=[-(s.y-o.y)/c*t[a],(s.x-o.x)/c*t[a]];n.push(`${q(i.x+l)} ${q(i.y+u)}`),r.unshift(`${q(i.x-l)} ${q(i.y-u)}`)}),`M${[...n,...r].join(`L`)}Z`}function E2({top:e,bend:t,end:n},r,i){let a=`M${q(e.x)} ${q(e.y)}Q${q(t.x)} ${q(t.y)} ${q((t.x+n.x)/2)} ${q((t.y+n.y)/2)}L${q(n.x)} ${q(n.y)}`;ly(a,r+5),W(a,r+6.6),ly(a,r,i)}function e4(e,t,n,r,i,a){V(e,t,n,n,i,()=>{a?H(`M-6 -5L2 -10Q6 -19 10 -13L8 -7Q21 -13 21 -8L12 -2Q25 -3 23 2L12 4Q20 9 14 11L4 8Q-5 9 -7 4Z`,r,2.5):(H(`M-8 -5Q-10 -13 -3 -12Q3 -16 9 -10Q14 -5 10 4Q6 12 -3 10Q-12 7 -8 -5Z`,r,2.6),W(`M-2 9l1 -5M4 8l0 -5`,1.6))})}function t4(e,t,n){let{end:r,ahead:i}=e,a=n.shoes??B.jeans,o=o2(i.x)>.42,s=i.near<0,c=a2(0,t2(i2(1.57,e.folded)));if(xv(r.x,r.y,t,t,o?a2(-.9,i2(1.5,e.folded))*Math.sign(i.x):0),n.sock!==null&&H(`M-6 -9L6 -9L6 0L-6 0Z`,n.sock??B.paper,2),o)xv(0,0,Math.sign(i.x),1),H(`M-9 -5L2 -4L8 -9L13 -4Q26 -3 24 6L22 9L-9 9Z`,a,2.6),H(`M-10 5L23 5L23 10L-10 10Z`,B.paper,1.8),W(`M6 -5L11 -1`,1.6,B.paper),Sv();else if(s){let e=q(8+c*13);if(H(`M-9 -8Q0 -12 9 -8L10 6L-10 6Z`,a,2.6),c<.3)H(`M-10 4L10 4L10 ${q(9+c*8)}Q0 ${q(11+c*9)} -10 ${q(9+c*8)}Z`,B.paper,2),W(`M-5 -3L5 -3`,1.6,B.paper);else{let t=q(3-c*7);H(`M-9 ${t}Q0 ${q(t-4)} 9 ${t}Q12 ${q(e*.6)} 9 ${e}Q0 ${e+5} -9 ${e}Q-12 ${q(e*.6)} -9 ${t}Z`,B.paper,2.5);let n=n=>q(t+(e-t)*n);for(let e of c>.7?[.16,.42,.68,.92]:[.3,.75])W(`M-6 ${n(e)}Q0 ${n(e)-1.6} 6 ${n(e)}`,2.3,B.yellow)}}else H(`M-9 -6Q0 -10 9 -6Q13 4 10 10L-10 10Q-13 4 -9 -6Z`,a,2.6),W(`M-10 7L10 7`,3,B.paper),W(`M-4 -3L4 0M4 -3L-4 0`,1.5,B.paper);Sv()}function n4(e,t,n,r,i){xv(e.x,e.y,1,1,t),H(`M${q(-n*.95)} ${q(-r*.25)}L${q(n*.95)} ${q(-r*.25)}L${q(n)} 5Q0 10 ${q(-n)} 5Z`,i.bottom,2.6);let a=`M${q(-n*.55)} ${q(-r*1.03)}Q${q(-n*1.1)} ${q(-r)} ${q(-n*1.02)} ${q(-r*.7)}L${q(-n*1.08)} ${q(-r*.06)}Q0 4 ${q(n*1.08)} ${q(-r*.08)}L${q(n*1.02)} ${q(-r*.7)}Q${q(n*1.1)} ${q(-r)} ${q(n*.55)} ${q(-r*1.03)}Z`;H(a,i.top,3,B.ink,`cloth`),uy(a,()=>{W(`M${q(-n*1.4)} ${q(-r*.5)}Q0 ${q(-r*.4)} ${q(n*1.4)} ${q(-r*.52)}`,6,i.print),U(`M${q(n*.45)} ${q(-r*1.1)}Q${q(n*.8)} ${q(-r*.5)} ${q(n*.3)} 6L${q(n*1.5)} 6L${q(n*1.5)} ${q(-r*1.1)}Z`,`#5b235844`)}),Sv()}var r4=`M0 -9L3 -3L9 -2L4 3L6 9L0 6L-6 9L-4 3L-9 -2L-3 -3Z`;function i4(e,t,n,r,i){t&&uy(e,()=>{if(t===`dots`)for(let e=-i-6,t=0;e<60;e+=13,t++)for(let i=-r*2+t%2*7;i<r*2;i+=14)G(i,e,3.4,4.6,n,0,-.4);if(t===`stripes`)for(let e=-i+9;e<10;e+=12)W(`M${-r*1.6} ${q(e)}Q0 ${q(e+6)} ${r*1.6} ${q(e-1)}`,4.2,n);if(t===`band`&&W(`M${-r*1.6} ${q(-i*.5)}Q0 ${q(-i*.5+5)} ${r*1.6} ${q(-i*.5-1)}`,8,n),t===`zig`)for(let e of[-.8,-.42])U(`M${-r*1.5} ${q(i*e-5)}L${q(-r*.5)} ${q(i*e+6)}L${q(r*.45)} ${q(i*e-7)}L${r*1.5} ${q(i*e+5)}L${r*1.5} ${q(i*e+13)}L${q(r*.45)} ${q(i*e+1)}L${q(-r*.5)} ${q(i*e+15)}L${-r*1.5} ${q(i*e+4)}Z`,n);if(t===`flowers`)for(let e=0;e<11;e++)G(e*17%50-25,-i+e*23%(i+40),3.6,3.6,n);t===`star`&&V(0,-i*.55,1,1,-.1,()=>U(r4,n))})}var{sin:a4,cos:o4,PI:s4,max:c4,min:l4,hypot:u4,atan2:d4}=Math,f4=s4*2,J=e=>Math.round(e*10)/10,[p4,m4]=[29,41],h4=[0,82,-17],g4=[0,122,-3],_4=[21,101,24],v4=[0,32,-3],y4=[.12,.12,.05,.24,.28],b4=[{tone:K[1],frame:B.red,top:B.paper,print:B.red,bottom:B.jeans,shoes:B.teal,bag:B.plum,helmet:B.teal,helmetStripe:B.yellow,hair:`curly`,hairColor:`#6d2f2c`,eyes:`dots`,mouth:`grin`,skull:1,nose:0,freckles:!0,hen:!0,scroll:!0,ribbons:!0},{tone:K[3],frame:B.yellow,top:B.pink,print:B.paper,bottom:B.plum,shoes:B.yellow,bag:B.red,helmet:B.orange,helmetStripe:B.paper,hair:`long`,hairColor:B.ink,eyes:`wide`,mouth:`gap`,skull:0,nose:2,ribbons:!0},{tone:K[4],frame:B.teal,top:B.red,print:B.yellow,bottom:`#244366`,shoes:B.ink,bag:B.leaf,helmet:B.plum,helmetStripe:B.pink,hair:`long`,hairColor:`#b8431f`,eyes:`wide`,mouth:`grin`,skull:0,nose:4,freckles:!0},{tone:K[0],frame:B.orange,top:B.leaf,print:B.paper,bottom:B.ink,shoes:B.red,bag:B.deep,helmet:B.yellow,helmetStripe:B.red,hair:`pigtails`,hairColor:B.ink,eyes:`wide`,mouth:`grin`,skull:2,nose:1,ribbons:!0},{tone:K[2],frame:B.plum,top:B.yellow,print:B.deep,bottom:B.deep,shoes:B.paper,bag:B.pink,helmet:B.red,helmetStripe:B.paper,hair:`mop`,hairColor:`#8a3a22`,eyes:`dots`,mouth:`open`,skull:1,nose:3,scroll:!0}],x4=.87,S4={clips:{ride:8},side:e=>e,reach:(e,t,n)=>[[42,178,42,14],[62,178,62,16],[80,174,80,12],[66,178,62,20],[42,178,42,22]][n],draw:(e,t,n,r)=>{xv(0,0,x4),function(e,t,n){let r=t*s4/4,[i,a]=[a4(r),o4(r)],o=.07*a4(n*f4),s=([e,n,r])=>{let s=e*o4(o)+n*a4(o),c=n*o4(o)-e*a4(o),l=s*i+r*a;return{x:s*a-r*i,y:-c+l*y4[t],near:l}},c=[],l=(e,t)=>c.push([e,t]),u=e=>`M${e.map(e=>{let t=s(e);return`${J(t.x)} ${J(t.y)}`}).join(`L`)}`,d=(t,n=6)=>{let r=u(t);ly(r,n+4.4),ly(r,n,e.frame)};for(let t of[-m4,m4]){let r=s([0,p4+1,t]);l(t*a*1.1-2*i,()=>V(r.x,r.y,1,1,o*a,()=>{let t=Math.abs(i),[r,o]=[p4*t+5.4*(1-t*.55),p4+1.4];if(G(0,0,r+1.4,o+1.4),t<.2){ly(`M0 ${-o+5}L0 ${o-5}`,10.5),H(`M-2.200 ${-o+7}Q-3.200 0 -2.200 ${o-7}M2.600 ${-o+9}Q3.400 0 2.600 ${o-9}`,null,1.5,B.plum);return}let[s,c]=[r-7.4+1.8*(1-t),p4-6.6];G(0,0,s,c,`#d8c7c9`),uy(`M${J(-s)} 0Q${J(-s)} ${-c} 0 ${-c}Q${J(s)} ${-c} ${J(s)} 0Q${J(s)} ${c} 0 ${c}Q${J(-s)} ${c} ${J(-s)} 0Z`,()=>{U(`M${J(-s)} ${J(-c)}L${J(s)} ${J(-c)}L${J(s)} ${J(-c*.2)}Q0 ${J(-c*.7)} ${J(-s)} ${J(c*.3)}Z`,B.paper);for(let e=0;e<3;e++){let t=e*s4/3+n*s4*(10/3);ly(`M${J(o4(t)*s)} ${J(a4(t)*c)}L${J(-o4(t)*s)} ${J(-a4(t)*c)}`,1.5,B.brick)}}),G(0,0,5*t+1,5,e.frame,0),a&&G(0,0,1.6,1.8)}))}l(0,()=>{d([[0,p4,-m4],[0,70,-19],v4,[0,p4,-m4]],4),d([[0,66,-17],[0,80,26]]),d([v4,[0,78,27]]),ly(u([[0,70,-19],[0,78,-21]]),9);let e=s([0,80,-20]);H(`M${J(e.x-11)} ${J(e.y)}Q${J(e.x)} ${J(e.y-6)} ${J(e.x+11)} ${J(e.y)}L${J(e.x+6)} ${J(e.y+5)}L${J(e.x-7)} ${J(e.y+5)}Z`,B.ink,2)});let f=(e,t)=>()=>{for(let n of i**2>.9?[1]:[-1,1])d([[5*n,p4,e],[5*n,t,e*.7],[0,t+8,e*.64]],3.4)};if(l(m4*a+3*(a>0?1:-1)+i,f(m4,64)),a<0&&l(-m4*a+3,f(-m4,62)),l(_4[2]*a+.5,()=>{d([[0,78,27],[0,98,22]]);let e=u([[-_4[0],_4[1],_4[2]-5],[-14,99,24],[14,99,24],[_4[0],_4[1],_4[2]-5]]);ly(e,8),ly(e,3.8,B.mint)}),e.ribbons)for(let e of[-1,1])l(_4[2]*a+e*_4[0]*i+1,()=>{let t=s([e*(_4[0]+4),_4[1]-2,_4[2]-6]);for(let r=0;r<3;r++){let i=a4(n*f4*2-.6-r*.8),a=s([e*(_4[0]+7+r*4),_4[1]-13-r*3+i*3,_4[2]-24-r*4]);W(`M${J(t.x)} ${J(t.y)}Q${J((t.x+a.x)/2)} ${J((t.y+a.y)/2-4)} ${J(a.x)} ${J(a.y)}`,3.2,[B.red,B.yellow,B.pink][r])}});e.hen&&l((m4+4)*a+1,()=>{let e=s([0,82,m4-2]);V(e.x,e.y,.62,.62,0,()=>{V(3,-30-4*a4(2*n*f4-1.3),.95,.95,.3*a4(n*f4-1.1),()=>{H(`M-22 4Q-32 -14 -22 -20Q-14 -12 -6 -14Q-8 -36 5 -36Q18 -35 15 -20Q24 -6 17 4Z`,B.paper,3.4),H(`M-1 -34Q-8 -46 1 -44Q4 -54 8 -44Q16 -48 13 -34Z`,B.red,2.6),H(`M15 -29L27 -24L15 -20Z`,B.orange,2.4),G(8,-28,2.4)}),H(`M-29 -32L30 -33L22 6L-21 7Z`,`#d99a4e`,3.8),W(`M-25 -20L26 -21M-23 -8L23 -8M-10 -31l3 36M10 -31l-3 36`,2.4,B.wine)})});let p=1.8*o4(n*f4*2),m=[3*a4(n*f4),h4[1]+p*.6,h4[2]],h=[4.5*a4(n*f4),g4[1]+p,g4[2]],g=[-1,1].map(e=>{let t=n*f4+(e>0?s4:0),r=[m[0]+e*7,m[1],m[2]],i=[e*9,v4[1]+13*o4(t)+4,v4[2]+13*a4(t)],[a,o]=[i[1]-r[1],i[2]-r[2]],c=u4(a,o),l=Math.sqrt(c4(0,33.5**2-(c/2)**2)),u=[e*11,r[1]+a/2+o/c*l,r[2]+o/2-a/c*l];return{i:e,a:t,top:s(r),bend:s(u),end:s(i),pedal:s([e*9,v4[1]+13*o4(t),v4[2]+13*a4(t)])}});for(let n of g){let r=(n.bend.near+n.end.near)/2+(a>.3?4:0)+n.i*i*3,o=n.i*i<-.3;l(r,()=>{let r=s(v4);ly(`M${J(r.x)} ${J(r.y)}L${J(n.pedal.x)} ${J(n.pedal.y)}`,5);let i=o?py(e.tone,.25):e.tone;E2(n,8,i);let{x:a,y:c}=n.end;t===2||t%2?(xv(a,c,t===2?1:.9,1),H(`M9 -9Q4 -6 -2 -8Q-19 -6 -14 5L8 5Z`,e.shoes,2.5),W(`M-13 5L9 5`,2.4,B.paper),Sv()):V(a,c,1,1,0,()=>{H(`M-8 -8Q0 -12 8 -8Q11 1 9 6L-9 6Q-11 1 -8 -8Z`,e.shoes,2.5),W(`M-8 5L8 5`,2.4,B.paper)});let l={x:n.top.x+(n.bend.x-n.top.x)*.86,y:n.top.y+(n.bend.y-n.top.y)*.86};H(T2([{x:n.top.x,y:n.top.y-3},l],[9.5,10.5]),o?py(e.bottom,.34):e.bottom,2.7)})}let[_,v]=[s(m),s(h)],y=d4(v.x-_.x,_.y-v.y),b=c4(34,u4(v.x-_.x,v.y-_.y)),x=u4(16.5*a,13*i),S=-6*a+7*Math.abs(i)+.2;l(S,()=>{n4(_,y,x,b,e)});let C=s([h[0]*.8,106+p,-20]);l(-22*a+1,()=>V(C.x,C.y,1,1,y-.08*a4(n*f4-.8),()=>{let t=u4(17*a,9*i);e.scroll&&V(4*a,-14,.62,.62,.3*(a||1),()=>{H(`M-8 4L-7 -52L9 -53L9 4Z`,B.paper,3.4),U(`M2 0L3 -50L9 -51L8 1Z`,B.pink),W(`M-6 -44Q1 -40 8 -45`,2)}),H(`M${J(-t)} 15Q${J(-t*1.25)} -16 ${J(-t*.6)} -20Q0 -24 ${J(t*.65)} -19Q${J(t*1.25)} -14 ${J(t)} 16Q0 21 ${J(-t)} 15Z`,e.bag,3,B.ink,`cloth`),a<-.3&&(H(`M${J(-t*.6)} 2Q0 -1 ${J(t*.6)} 2L${J(t*.55)} 13Q0 16 ${J(-t*.6)} 13Z`,fy(e.bag,B.paper,.24),2.2),W(`M${J(-t*.7)} -9Q0 -13 ${J(t*.7)} -9`,2),G(t*.5,-10,3,3,B.yellow,0))})),a>.3&&l(S+.1,()=>{for(let t of[-1,1]){let[n,r]=[s([h[0]+t*9,120,6]),s([h[0]+t*11,98,6])];W(`M${J(n.x)} ${J(n.y)}L${J(r.x)} ${J(r.y)}`,4,e.bag)}});for(let t of[-1,1]){let n=s([h[0]+t*14,h[1]-6,h[2]]),r=s([t*(_4[0]-1),_4[1]+1,_4[2]-4]),o=s([t*25,98,2]),c=t*i<-.3;l(a>-.3?c4(_4[2]*a,S)+1+t*i*24:-9+t*i*24,()=>{let t=c?py(e.tone,.25):e.tone;E2({top:n,bend:o,end:r},7.4,t),H(T2([n,{x:n.x+(o.x-n.x)*.75,y:n.y+(o.y-n.y)*.75}],[7.4,9]),c?py(e.top,.3):e.top,2.5),e4(r.x,r.y,.62,t,0)})}let w=s([h[0]*1.15,h[1]+20,h[2]+6]);l(c4(S,...a>0?[S]:[])+.6,()=>V(w.x,w.y,.86,.86,y*.4-.05*a4(n*f4-.9),()=>e2(e,t))),c.sort((e,t)=>e[0]-t[0]).forEach(([,e])=>e())}(e,n,r),Sv()},treads:()=>[[0,m4*x4/110,.9,.12,.2],[0,-m4*x4/110,.9,.12,.2],[0,0,.4,.2,.52]]},{sin:C4,cos:w4,PI:T4,min:E4,max:e3,abs:t3,atan2:n3,hypot:r3}=Math,i3=T4*2,Y=e=>Math.round(e*10)/10,a3=`#ffd2b0`,o3={leg:50,torso:49,half:17.5,arm:19.5,limb:10.6},s3={shoes:B.jeans,sock:B.paper},c3=`M-12 -26Q-23 -30 -31 -22Q-41 -12 -39 3Q-37 18 -28 24Q-20 29 -12 25Q-4 30 5 26Q14 30 22 25Q36 20 39 3Q41 -13 31 -22Q23 -30 13 -26Q0 -31 -12 -26Z`,l3=`#e9671c`,u3=`#ffb43a`,d3=`#d4541a`;function f3(e,t,n,r=0,i=1){let a=e*9;H(c3,B.pumpkin,3.3),uy(c3,()=>{U(`M-42 6Q-32 22 -14 20Q4 26 20 19Q34 14 42 -4L44 34L-44 34Z`,l3),U(`M-37 -4Q-34 -20 -21 -23Q-26 -14 -27 -2Q-33 -6 -37 -4ZM-14 -24Q-4 -29 7 -25Q-2 -21 -5 -12Q-10 -19 -14 -24Z`,u3),U(`M16 -24Q24 -26 30 -18Q23 -18 19 -12Q19 -19 16 -24Z`,u3);for(let t=0;t<9;t++){let n=((t-4)*40+a)*(T4/180);if(t3(n)>1.45)continue;let r=Y(C4(n)*33),[i,o]=[`M${Y(r*.34)} -29Q${Y(r*.8)} -24 `,`${Y(r*.62)} 28`];e<3&&t3(r+[0,11,27][e])<27?W(`${i}${Y(r*.92)} -17M${Y(r*.94)} 21Q${Y(r*.84)} 25 ${o}`,2,d3):W(`M${Y(r*.34)} -29Q${Y(r*1.42)} -2 ${o}`,2.3,d3)}}),e<3&&function(e,t){let n=[0,-11,-26][e],r=[1,.9,.62][e],i=e===2?[[-.4,.72]]:e===1?[[-1,.84],[1,1]]:[[-1,1],[1,1]],a=e=>e*13.6*r+n;e===2&&H(`M-37 -1Q-44 0 -43 5Q-41 8 -36 7Z`,B.pumpkin,2.4);for(let[t,a]of e===2?[[.75,1]]:i)G(t*22.5*r+n,7.5,6.2*a,4.4,`#ff5f4a`);for(let[e,n]of i){let r=a(e);t===`laugh`?W(`M${Y(r-6*n)} -2Q${Y(r)} -12 ${Y(r+6*n)} -2`,3.6):t===`dizzy`?V(r,-4,n,1,0,()=>{G(0,0,8,8.6,B.paper,2.2),W(`M0 0q2.4 -2.8 3.6 0q0 4.2 -4.4 3.6q-5.6 -2 -3.6 -7.4q4.4 -5 9.4 -.6`,1.8)}):t===`scared`?(G(r,-5,7.6*n,9.4,B.paper,2.3),G(r,-4,3,3.8),G(r-1,-5.4,1,1.2,B.paper)):V(r,-4,n,1,0,()=>{G(0,0,5.9,8,B.ink),G(.6,3.4,3.7,3.2,`#8c3b1f`),G(-1.7,-3.3,2.3,2.7,B.paper),G(2.3,2.6,1.1,1.3,B.paper)});let i=(t===`scared`?-21:-17)-(e>0&&!t?2.5:0);W(`M${Y(r-5.5*n)} ${i+(e<0?2:0)}Q${Y(r)} ${i-3.5} ${Y(r+5.5*n)} ${i+(e<0?0:2)}`,2.7,`#8c2f16`)}if(e<2&&G(n*1.15,3.2,3.4,2.7,`#f26a1f`,0),xv(n*(e===2?1.05:1.12),0,r,1),t===`scared`)H(`M-7 14Q-7 7 0 7Q8 7 8 14Q8 21 0 21Q-7 21 -7 14Z`,`#5c1430`,2.2),U(`M-4 18Q0 14 5 18Q1 21 -4 18Z`,B.red);else if(t===`dizzy`)H(`M-11 10Q-5 7 0 10T11 9Q10 19 0 19Q-10 19 -11 10Z`,`#5c1430`,2.2),U(`M-5 16Q1 11 7 15Q2 20 -5 16Z`,B.red);else{let e=t===`laugh`?24:21.5;H(`M-13 8.500Q0 12.500 13 8Q12.500 ${e} 0.500 ${e}Q-12 ${e} -13 8.500Z`,`#5c1430`,2.3),U(`M-10.500 10Q0 13.500 10.800 9.600L9.800 13Q0 16.500 -9.600 13.300Z`,B.paper),U(`M2.500 11L6 10.600L5.600 14.600L2.800 14.900Z`,`#5c1430`),U(`M-6 ${e-3.2}Q1 ${e-8} 7.500 ${e-3.6}Q1 ${e+.4} -6 ${e-3.2}Z`,`#ff5a63`),W(`M-15 7l2.600 2.200M15 6.600l-2.600 2`,1.8,`#a5381a`)}Sv()}(e,n),V(-1,-26,1,1,.12*i*C4(t*i3*2-1.5)-r*.3,()=>{H(`M-6 2L-3 -6Q-4 -12 -11 -13L-9 -20Q3 -20 4 -7L8 2Q0 5 -6 2Z`,B.stem,2.6),W(`M-7 -16Q-1 -15 0 -8`,1.5,B.leaf),V(3,-3,1,1,.16*i*C4(t*i3*2-2.3)-r*(r>0?.75:.35),()=>{H(`M0 0Q6 -15 22 -13Q34 -11 37 -3Q30 -3 28 2Q12 6 0 0Z`,B.leaf,2.5),W(`M5 -2Q15 -8 28 -6`,1.6,B.stem)}),W(`M-6 -2C-15 -8 -22 -4 -20 1C-18 5 -13 1 -17 -4C-20 -8 -27 -8 -29 -4`,1.9,B.stem)})}var p3=(e=()=>({}))=>t=>{let n=g2(t,1.06),r=C4(t*i3);return{...n,lean:.27,roll:r*.1,twist:n.twist*1.35,drop:r*3.4,tip:r*-.05,fist:!0,drag:0,arms:[0,1].map(e=>{let n=w4(t*i3+e*T4);return[n*.92+.12,.66+.2*e3(0,n),-1.4+n*.42]}),...e(t,n)}},m3=(e,t)=>p3(n=>{let r=C4(n*i3),i=[];return i[e>0?0:1]=[-.55*t+.12*r,.55+.85*t,-.75+.4*t],i[+(e>0)]=[.35+.15*r,.6+.42*t+.08*r,-.95+.35*t],{arms:i,roll:-e*.34*t+r*.05,slide:e*15*t,tip:e*.13*t-r*.03,drag:e*t,twist:-e*.3*t+w4(n*i3)*.3}}),h3=e=>C4(e*i3),g3={run:{n:12,pose:p3()},left1:{n:12,pose:m3(-1,.45)},left2:{n:12,pose:m3(-1,1)},right1:{n:12,pose:m3(1,.45)},right2:{n:12,pose:m3(1,1)},stand:{n:1,pose:()=>({legs:[[.03,.05,.03],[-.05,.07,.05]],arms:[[-.12,.22,-.3],[0,2.4,-.45]]})},flung:{n:2,mood:`scared`,pose:e=>({hip:47,lean:-.22,legs:[[-.9,.3,.5+e*.3],[-.35,.45,.9]],arms:[[-.4,2.1+e*.4,-.3],[-.2,2.35-e*.4,-.3]]})},dazed:{n:8,mood:`dizzy`,sits:!0,pose:e=>({hip:9,lean:.03*h3(e),legs:[[-1.42,.42,.12],[-1.42,.42,.12]],arms:[[.12,.62,-.1],[.12,.62,-.1]]})},cheer:{n:8,mood:`laugh`,sits:!0,pose:e=>({hip:9+1.6*t3(h3(e)),legs:[[-1.42,.5,.5],[-1.42,.5,.5]],arms:[[-.15,2.35+.3*h3(e),-.3],[-.15,2.35-.3*h3(e),-.3]]})}},_3=[.12,.14,.1,.28,.32],v3=(e,t,n,r)=>V(e,t,n,n,r,()=>H(`M0 -11L3 -3L11 -2L5 3L6 11L-1 6L-9 10L-6 1L-12 -4L-4 -4Z`,B.yellow,1.8)),y3={clips:Object.fromEntries(Object.entries(g3).map(([e,{n:t}])=>[e,t])),side:e=>e,reach:(e,t)=>g3[t].sits?[66,124,66,22]:t===`run`?[58,190,58,26]:[84,192,84,28],draw:(e,t,n,r)=>{xv(0,g3[t].pose(r).feet?-5:0),function(e,t,n){let r=g3[e],i=r.pose(n),a=o3,o=t*T4/4,s=w2(a,i,o,r.sits?.24:i.feet?_3[t]:.1),c=n3(s.neck.x-s.hip.x,s.hip.y-s.neck.y),l=e3(38,r3(s.neck.x-s.hip.x,s.neck.y-s.hip.y)),u=r3(a.half*w4(o),a.half*.76*C4(o))*1.02,d=[...s.legs].sort((e,t)=>e.bend.near+e.end.near-t.bend.near-t.end.near),f=(e,n)=>{let i=d[1-n],o=E4(1,e3(0,(i.bend.near+i.end.near-e.bend.near-e.end.near)/34));E2(e,a.limb,fy(a3,`#d98f7d`,.55*o)),r.sits&&t<2?V(e.end.x,e.end.y-3,1,1,Math.sign(e.end.x)*.25,()=>{H(`M-10 4Q-13 -13 0 -15Q13 -13 10 4Q8 12 0 12Q-8 12 -10 4Z`,B.paper,2.6);for(let e of[-7,-1,5])W(`M-6 ${e}Q0 ${e-2} 6 ${e}`,2.3,B.yellow)}):t4(e,.86,s3);let s={x:e.top.x+(e.bend.x-e.top.x)*.82,y:e.top.y+(e.bend.y-e.top.y)*.82};H(T2([{x:e.top.x,y:e.top.y-5},s],[9.5,11.5]),fy(B.red,B.wine,.8*o),2.8)},p=(e,t)=>{let n=e.end.near+e.bend.near+e.top.near>=-2,r=n?a3:fy(a3,`#d98f7d`,.2);E2(e,a.limb*.84,r);let o={x:e.top.x+(e.bend.x-e.top.x)*.78,y:e.top.y+(e.bend.y-e.top.y)*.78};H(T2([e.top,o],[8.4,10.4]),n?B.teal:B.deep,2.7),e4(e.end.x,e.end.y,i.fist?.76:.84,r,n3(e.end.y-e.bend.y,e.end.x-e.bend.x)-(t3(i.arms[t][1])>1.2?0:T4/2),t3(i.arms[t][1])>1.2)},m=s.arms.map((e,t)=>({...e,i:t,near:e.end.near+e.bend.near+e.top.near}));r.sits||d.forEach(f),m.filter(e=>e.near<-2).forEach(e=>p(e,e.i)),xv(s.hip.x,s.hip.y,1,1,c),H(`M${Y(-u*.94)} ${Y(-l*.3)}L${Y(u*.94)} ${Y(-l*.3)}L${Y(u*1.02)} 6Q0 11 ${Y(-u*1.02)} 6Z`,B.red,2.7);let h=`M${Y(-u*.55)} ${Y(-l*1.03)}Q${Y(-u*1.1)} ${Y(-l)} ${Y(-u*1.02)} ${Y(-l*.7)}L${Y(-u*1.12)} ${Y(-l*.06)}Q0 4 ${Y(u*1.12)} ${Y(-l*.08)}L${Y(u*1.02)} ${Y(-l*.7)}Q${Y(u*1.1)} ${Y(-l)} ${Y(u*.55)} ${Y(-l*1.03)}Z`;H(h,B.teal,3,B.ink,`cloth`),uy(h,()=>{U(`M${Y(u*.4)} ${Y(-l*1.1)}Q${Y(u*.72)} ${Y(-l*.5)} ${Y(u*.3)} 6L${Y(u*1.5)} 6L${Y(u*1.5)} ${Y(-l*1.1)}Z`,B.deep),W(`M${Y(-u*1.3)} ${Y(-l*.2)}Q0 ${Y(-l*.1)} ${Y(u*1.3)} ${Y(-l*.22)}`,4,B.paper)}),Sv(),r.sits&&d.forEach(f);let g=C4(n*i3*2-1),_=i.drag??0,v=()=>V(s.neck.x,s.neck.y+4,1,1,c,()=>{t>2?(H(`M-15 -5Q0 -9 15 -5Q9 8 1 16Q-9 8 -15 -5Z`,B.red,2.6),W(`M-9 -1Q0 2 9 -1`,1.8,B.yellow),i.feet&&V(-11-9*E4(0,_)*2.4,-2,1,1,E4(0,_)*T4*.96,()=>{for(let[e,t]of[[1,.8],[0,1]]){let r=t=>C4(n*i3*2-1-e*1.1-t),[i,a]=[5*e-1,t3(_)],o=[-5-(15+a*5)*t,i-6+5*r(.5)],s=[-5-(31+a*9)*t,i-4+10*r(1.5)+5*e],c=(e,t)=>`${Y(e)} ${Y(t)}`;H(`M3 ${Y(i-5)}Q${c(o[0]+3,o[1]-4)} ${c(s[0],s[1]-5)}L${c(s[0]+5,s[1]+1)}L${c(s[0]-1,s[1]+7)}Q${c(o[0],o[1]+8)} 4 ${Y(i+5)}Z`,e?B.wine:B.red,2.3),e||W(`M-2 ${Y(i-1)}Q${c(o[0],o[1]+1)} ${c(s[0]+8,s[1])}`,1.6,B.yellow)}})):(H([`M-14 -5Q0 1 14 -5Q11 5 0 7Q-11 5 -14 -5Z`,`M-14 -5Q-2 1 12 -5Q8 5 -4 7Q-13 4 -14 -5Z`,`M-12 -4Q0 -1 12 -5Q8 5 -5 6Q-12 3 -12 -4Z`][t],B.red,2.4),V([0,-5,-9][t],4,1,1,.12*g,()=>{H(`M-1 -1Q-9 6 -7 13L-1 9L4 14Q8 6 2 -1Z`,B.red,2.2),G(0,0,3.2,3,B.wine)}))}),y=()=>V(s.neck.x+C4(c)*26+(i.tip??0)*30,s.neck.y-25+(i.feet?1.8*C4(n*i3*2-2.2):0),.91,.97,c*.5+(i.tip??0)+(i.feet?.045*C4(n*i3-.7):r.sits?.08*C4(n*i3):0),()=>f3(t,n,r.mood??null,i.drag??0,i.feet?1.9:1)),b=m.filter(e=>e.near>=-2);if(t>2?(b.forEach(e=>p(e,e.i)),v(),y()):(v(),y(),b.forEach(e=>p(e,e.i))),r.mood===`dizzy`)for(let e=0;e<3;e++){let t=n*i3+e*2.1;v3(s.neck.x+w4(t)*46,s.neck.y-62+C4(t)*8,.75,n*i3+e)}}(t,n,r),Sv()},treads(e,t,n){let r=g3[t].pose(n);return r.feet?[...w2(o3,r,0).legs.map(({foot:[e,t,n]})=>[e/110,n/110,e3(0,1-e3(0,t-3)/9),.1,.16]),[0,0,.3,.2,.22]]:t===`flung`?[]:[[0,.1,.8,.28,.3]]}},{sin:b3,cos:x3,PI:S3,max:C3,hypot:w3,atan2:T3}=Math,E3=S3*2,e6=e=>Math.round(e*10)/10,t6=[.14,.13,.08,.24,.28],n6=[{tone:K[0],top:B.yellow,print:B.orange,bottom:B.plum,shoes:B.ink,board:B.teal,hair:`curly`,hairColor:B.ink,phones:!0,gum:!0,eyes:`half`,mouth:`flat`,skull:1,nose:0},{tone:K[2],top:B.red,print:B.paper,bottom:`#244366`,shoes:B.paper,board:B.yellow,hair:`mop`,hairColor:`#f2b53c`,cap:B.deep,eyes:`half`,mouth:`grin`,id:1},{tone:K[4],top:B.paper,print:B.pink,bottom:B.deep,shoes:B.red,board:B.red,hair:`long`,hairColor:`#b8431f`,helmet:B.plum,helmetStripe:B.pink,mouth:`smirk`,id:2},{tone:K[3],top:B.orange,print:B.wine,bottom:B.jeans,shoes:B.yellow,board:B.leaf,hair:`short`,cap:B.red,mouth:`gap`,eyes:`uneven`,id:3},{tone:K[1],top:B.leaf,print:B.paper,bottom:B.jeans,shoes:B.ink,board:B.pink,hair:`pony`,phones:!0,mouth:`flat`,eyes:`half`,id:4}],r6={clips:{ride:16},side:e=>e,reach:()=>[66,178,66,20],draw:(e,t,n,r)=>{xv(0,0,.92),function(e,t,n){let r=t*S3/4,[i,a]=[b3(r),x3(r)],o=([e,n,r])=>{let o=e*i+r*a;return{x:e*a-r*i,y:-n+o*t6[t],near:o}},s=e=>{let t=o(e);return`${e6(t.x)} ${e6(t.y)}`},c=[],l=(e,t)=>c.push([e,t]),u=b3(n*E3),d=7+7*x3(n*E3*2-.5);l(-60,()=>{for(let e of[-26,26])for(let t of[-8,8]){let n=o([t+u*1.5,5,e]);G(n.x,n.y,3.4+2*Math.abs(i),5,B.yellow,2.2)}let t=u*3;H(`M${s([-10,11-t,-30])}L${s([-10,11-t,30])}Q${s([-9,15-t,43])} ${s([0,17,44])}Q${s([9,15+t,43])} ${s([10,11+t,30])}L${s([10,11+t,-30])}Q${s([9,15+t,-43])} ${s([0,17,-44])}Q${s([-9,15-t,-43])} ${s([-10,11-t,-30])}Z`,e.board,3.2),W(`M${s([-10,9-t,-30])}L${s([-10,9-t,30])}M${s([10,9+t,-30])}L${s([10,9+t,30])}`,2.2)});let f=[-5+u*5,68-d,-3],p=[1+u*13,111-d*1.35,4];for(let t of[-1,1]){let n=[f[0],f[1],f[2]+t*7],r=[-1,17,t*23],[i,s,c]=r.map((e,t)=>e-n[t]),u=w3(i,s,c),d=Math.sqrt(C3(0,841-(u/2)**2)),p=[n[0]+i/2+d*.75,n[1]+s/2+d*.15,n[2]+c/2+t*d*.6],m={top:o(n),bend:o(p),end:o(r)},h=t*a<-.3;l((m.bend.near+m.end.near)/2,()=>{let{x:t,y:n}=m.end,r=Math.abs(a)>.4?Math.sign(a):0;r?(xv(t,n,r,1),H(`M-10 -8Q-2 -11 4 -7Q19 -6 16 5L-10 5Z`,e.shoes,2.6),W(`M-10 5L15 5`,2.6,B.paper),Sv()):V(t,n,1,1,0,()=>{H(`M-9 -8Q0 -12 9 -8Q12 1 10 6L-10 6Q-12 1 -9 -8Z`,e.shoes,2.6),W(`M-9 5L9 5`,2.6,B.paper)});let i={x:t*.94+m.bend.x*.06,y:n-6};H(T2([{x:m.top.x,y:m.top.y-4},m.bend,i],[11,11.5,10.5]),h?py(e.bottom,.32):e.bottom,2.9,B.ink,`cloth`)})}let[m,h]=[o(f),o(p)],g=T3(h.x-m.x,m.y-h.y),_=C3(34,w3(h.x-m.x,h.y-m.y)),v=w3(13*a,17.5*i);l(13,()=>n4(m,g,v,_,e));for(let t of[-1,1]){let n=[p[0],p[1]-6,p[2]+t*14],r=u*t*5,i=t>0?[14-u*6,p[1]-29+r,p[2]+24]:[-15-u*5,p[1]-26+r,p[2]-24],s=[(n[0]+i[0])/2+4,(n[1]+i[1])/2-7,(n[2]+i[2])/2],c={top:o(n),bend:o(s),end:o(i)},d=t*a>-.3;l(d?14:-10,()=>{let t=d?e.tone:py(e.tone,.2);E2(c,8,t),H(T2([c.top,{x:c.top.x+(c.bend.x-c.top.x)*.85,y:c.top.y+(c.bend.y-c.top.y)*.85}],[8.5,11]),d?e.top:py(e.top,.3),2.6),e4(c.end.x,c.end.y,.72,t,T3(c.end.y-c.bend.y,c.end.x-c.bend.x),!0)})}let y=o([p[0]*1.1,p[1]+20,p[2]+5]);l(13.5,()=>V(y.x,y.y,.88,.88,g*.45,()=>e2(e.gum?{...e,gum:.4+.9*b3(n*E3)}:e,t))),c.sort((e,t)=>e[0]-t[0]).forEach(([,e])=>e())}(e,n,r),Sv()},treads:()=>[[0,0,.58,.245,.52]]},i6={watermelon(){H(`M-36 -10Q-34 26 2 28Q36 26 37 -14Z`,`#2f8f4e`,3.6),U(`M-31 -10Q-28 20 2 22Q30 20 32 -13Z`,B.mint),U(`M-28 -10Q-24 16 2 18Q26 16 28 -12Z`,B.red),U(`M-28 -10Q-24 2 0 3Q20 2 28 -12Z`,`#ff6a5e`);for(let[e,t,n]of[[-15,-2,.4],[-4,5,0],[9,-1,-.3],[17,5,-.6],[2,-4,.2]])V(e,t,1,1,n,()=>U(`M0 -4Q4 1 0 4Q-4 1 0 -4Z`));W(`M-36 -10Q0 -15 37 -14M-24 21l4 -4M6 27l0 -5`,2.4)},apple(){H(`M-2 -18Q-22 -30 -30 -8Q-34 18 -12 28Q-2 24 6 28Q30 20 30 -6Q24 -30 -2 -18Z`,B.red,3.5),U(`M-26 6Q-20 24 -8 22Q6 20 20 -6Q32 8 14 24L4 27L-12 28Q-28 18 -26 6Z`,B.wine),U(`M-22 -6Q-22 -18 -12 -18Q-16 -10 -20 0Z`,B.paper),W(`M-2 -16Q0 -28 7 -34`,4.6),W(`M-2 -16Q0 -28 7 -34`,2,B.rust),H(`M3 -26Q12 -42 32 -34Q24 -20 3 -26Z`,B.leaf,2.8),W(`M8 -27Q18 -32 26 -33`,1.7)},cheesebread(){for(let[e,t,n]of[[-15,11,1],[16,12,.96],[0,-11,1.05]])V(e,t,n,n,e*.01,()=>{H(`M-19 6Q-22 -15 -2 -17Q20 -17 20 4Q18 17 -1 17Q-17 16 -19 6Z`,`#ffd98a`,3.2),U(`M-15 -2Q-12 -14 2 -14Q16 -12 16 0Q6 -6 -2 -2Q-8 -6 -15 -2Z`,`#e98f35`),U(`M-16 8Q0 14 18 5Q14 15 0 15Q-12 15 -16 8Z`,`#e8a95a`),W(`M-6 -8l5 2M5 -9l5 3`,2,B.rust)})},juice(){W(`M4 -14L16 -42L28 -45`,6.4),W(`M4 -14L16 -42L28 -45`,3.2,B.pink),H(`M-22 -22L20 -24L13 30Q-2 35 -15 31Z`,B.mint,3.5),U(`M-19 -8L16 -10L11 27Q-2 31 -13 28Z`,B.orange),U(`M-17 -8L-6 -9L-6 28L-13 27Z`,B.yellow),H(`M18 -34Q34 -34 34 -18Q32 -4 18 -6Q4 -8 5 -20Q6 -33 18 -34Z`,B.orange,2.8),G(19,-20,9,9,B.yellow),W(`M19 -28v16M11 -21l16 2M13 -27l12 13`,1.8,B.paper)},cake(){H(`M-34 -2L26 -20L36 -4L35 22L-30 27Z`,B.orange,3.5),U(`M-31 12L34 6L34 20L-29 25Z`,B.rust),H(`M-36 -2L4 -27Q22 -30 28 -21L37 -5Q32 0 30 6Q26 6 24 0Q14 0 12 10Q6 12 5 2Q-6 2 -8 9Q-14 10 -15 3Q-24 4 -36 -2Z`,`#5a2436`,3),U(`M-22 -6L4 -22Q14 -25 20 -21Q4 -14 -22 -6Z`,`#8a4152`);for(let[e,t,n]of[[-8,-9,B.yellow],[4,-13,B.pink],[14,-8,B.mint],[22,-13,B.yellow],[2,-5,B.paper]])V(e,t,1,1,e,()=>U(`M-3 -1L3 -2L3 1L-3 2Z`,n))},banana(){for(let[e,t]of[[.5,B.orange],[.12,`#ffbf2e`],[-.3,B.yellow]])V(0,-20,1,1,e,()=>{H(`M-7 -2Q-18 24 2 46Q8 52 13 47Q4 22 7 0Z`,t,3.2),U(`M4 47Q8 52 13 47L11 41Z`),W(`M-3 4Q-10 24 4 42`,1.8,B.rust)});H(`M-9 -16L-4 -34L6 -34L8 -16Q0 -10 -9 -16Z`,B.stem,3)}},a6=Object.keys(i6),o6={watermelon:.87,apple:.65,cheesebread:.76,juice:.8,cake:.55,banana:.83},s6={clips:{show:3,track:3},side:()=>0,reach:(e,t)=>[42,50,42,40].map(n=>t===`track`?n*o6[e]:n),draw:(e,t)=>{t===`track`?xv(0,0,o6[e]):xv(),i6[e](),Sv()}},{sin:c6,cos:l6,PI:u6,floor:d6,max:f6}=Math,p6=u6*2,m6=e=>+e.toFixed(2);function h6(e,t){let n=(t%1+1)%1*e.length,r=d6(n);return e[r].map((t,i)=>m6(t+(e[(r+1)%e.length][i]-t)*(n-r)))}var g6=[[32,-.05,-52,-9,-42,-12,0,-22,54,0,36,24,-8,19],[26,.16,-29,-5,-30,4,0,-17,36,0,40,15,-3,27],[32,.07,-7,0,-11,-8,-9,-15,13,0,31,46,-13,44],[37,-.17,-22,0,-19,-39,-8,-31,11,-6,28,62,-4,52],[39,-.15,-39,0,-27,-58,-12,-44,36,-10,41,55,0,42],[34,-.08,-66,-6,-47,-37,0,-31,62,-4,46,36,0,31]],_6=[33,-.5,-20,0,-50,-6,0,-44,26,0,31,36,0,40],v6=[{coat:B.orange,muzzle:B.yellow,shade:B.rust,ear:B.ink},{coat:B.paper,muzzle:`#f6ddb0`,shade:`#c79aa0`,ear:B.brick,spots:!0}],[y6,b6]=[.79,1.12],x6={clips:{trot:8,scratch:4,sit:4},side:()=>2,reach:()=>[80,128,80,13],draw(e,t,n,r){xv(0,0,-y6,b6),function(e,t,n){let r=c6(n*p6),i=t===`trot`,a=t===`scratch`,[o,s,...c]=i?h6(g6,n):_6;V(0,-o,1,1,s,()=>V(-43,-19,1,1,(i?0:-.5)+.52*c6(n*p6*(i?1:2)-.67),()=>H(`M-2 8Q-41 0 -30 -25Q-25 -31 -23 -21Q-20 -9 2 -5Z`,e.coat,3)));for(let t of[1,3,0,2]){let[n,i,l]=[t<2?-1:1,t%2,t*3],u=a&&t===0,d=n*34,f=u?22+r*5:c[l],p=u?-46-r*8:c[l+1],m=u?14:c[l+2],h=-o+d*c6(s),g=`M${m6(d*.94)} ${m6(h-8)}L${m6(m)} ${m6(u?-14:(h-8+p)*.5)}L${m6(f)} ${m6(p-6)}`;W(g,15),W(g,9,i?e.shade:e.coat),V(f,p,1,1,u?-.9:0,()=>{H(`M-6 -9Q-11 1 -1 0L12 0Q18 -9 3 -8`,i?e.shade:e.muzzle,2.6),W(`M5 -1l-1 -4M10 -1l-2 -4`,1.5)})}V(0,-o,1,1,s,()=>{H(`M-46 7L-50 10Q-62 -30 -27 -26Q-6 -20 25 -33L42 -17L41 9Q32 14 23 4Q-6 12 -26 1L-29 10`,e.coat,3.5,B.ink,`comb`),U(`M-24 -3Q6 4 28 -11L30 5Q-3 12 -26 1L-16 -2`,B.paper),U(`M-43 -19Q-28 -31 -12 -22Q-18 -6 -35 -11Z`,e.shade),e.spots&&U(`M2 -22Q14 -30 22 -22Q22 -12 10 -12Z`,e.ear)}),xv(31*l6(s)+(i?0:6),-o-25+31*c6(s)+(i?0:4),1,1,(i?-.18+.11*r:.05+.06*r)+(a?.3:0)),H(`M-10 4Q-13 -30 19 -21L26 -4Q51 -13 47 4Q45 22 22 18Q-4 32 -13 14`,e.muzzle,3.4),H(`M-13 12Q2 22 20 15L19 23Q0 30 -13 19Z`,B.red,2.4),G(17,26,4,5,B.yellow,2),V(0,0,1,1,i?.18*c6(n*p6-1):0,()=>H(`M3 3Q2 -20 -18 -20C-39 -25 -49 -4 -34 -6C-42 10 -29 8 -13 0Z`,e.ear)),a?W(`M4 -11q6 -8 13 0`,3):(G(9,-11,6.4,8,B.paper,2.2),G(11,-10.5,2.8,4.4)),W(`M1 -23l8 -3`,2.6),U(`M42 11Q29 21 6 4Q12 24 32 19`),V(18,13,1,1,.33*r,()=>{H(`M0 0Q-1 20 9 18Q18 18 12 4Z`,B.red,2.1),W(`M6 5l2 7`,1.25)}),H(`M36 -5Q41 -14 53 -9Q56 -1 44 5Z`,B.ink),G(28,2,1.4),G(33,1,1),G(32,5,1.3),Sv()}(e,t,r),Sv()},treads(e,t,n){let[,,...r]=t===`trot`?h6(g6,n):_6;return[0,1,2,3].filter(e=>t!==`scratch`||e!==0).map(e=>[e%2?-.08:.08,r[e*3]*y6/110,f6(0,1+r[e*3+1]/9),.07,.1]).concat([[0,0,.35,.14,.42]])}},S6=[[B.red,B.yellow],[B.teal,B.paper],[B.plum,B.pink]],C6={clips:{roll:6},side:()=>0,reach:()=>[24,24,24,24],treads:()=>[[0,0,1,.13,.13]],draw([e,t],n,r,i){V(0,0,1,1,i*p6,()=>{G(0,0,18,18,t,3),uy(`M-17 0A17 17 0 0 1 17 0A17 17 0 0 1 -17 0Z`,()=>{U(`M-20 -7Q0 5 20 -7L20 6Q0 17 -20 6Z`,e)}),W(`M-17 -6Q0 4 17 -6M-17 6Q0 15 16 7M0 -17Q6 -10 3 -1`,1.9)})}},w6={clips:Object.fromEntries(Object.entries(v2).map(([e,{n:t}])=>[e,t])),side:e=>e,reach:function(e,t){let{tall:n,crown:r}=S2(e),i=v2[t],a=n*.3*(i.wide??1)+24;return i.anchor===`hands`?[a,24,a,n*1.36]:i.pose(0,e).anchor===`hip`?[a+14,n*.68+r*.4,a+14,n*.4+12]:[a,n+r*.42+8,a,16]},draw:(e,t,n,r)=>function(e,t,n,r){let i=v2[t],a=i.pose(r,e),o=S2(e),s=n*r2/4,c=w2(o,a,s,a.pitch?C2[n]:0),l=e.tone,u=o.scale,d=i2(1,o.tall/170);i.anchor===`hands`?xv(0,-c.arms[0].end.y):xv();let f=o.limb,[p,m]=[e.wear===`skirt`,e.wear===`dress`],h=e.trousers!==!1&&!p&&!m,g=e.bottom??B.jeans,_=[...c.legs].sort((e,t)=>e.bend.near+e.end.near-t.bend.near-t.end.near),v=s2(o.half*n2(s),o.half*.74*(e.belly??1)*t2(s)),y=c2(c.neck.x-c.hip.x,c.hip.y-c.neck.y),b=a2(o.torso*.72,s2(c.neck.x-c.hip.x,c.neck.y-c.hip.y)),x=c.arms.map((e,t)=>({...e,i:t,near:e.end.near+e.bend.near+e.top.near})),S=(n,r)=>{if(E2(n,f*.86,r?l:py(l,.2)),e.sleeve!==!1){let t={x:n.top.x+(n.bend.x-n.top.x)*.72,y:n.top.y+(n.bend.y-n.top.y)*.72};if(e.toddler){let i=r?e.top:py(e.top,.24),a=`M${n.top.x} ${n.top.y}L${t.x} ${t.y}`;ly(a,f*1.84+4.2),ly(a,f*1.84,i)}else H(T2([n.top,t],[f*.95,f*1.25]),r?e.top:py(e.top,.34),2.7)}let i=c2(n.end.y-n.bend.y,n.end.x-n.bend.x);e4(n.end.x,n.end.y,d*.92,r?l:py(l,.2),i-(a.mood||t===`wave`?0:r2/2),o2(a.arms[n.i][1])>.9&&t!==`hug`)},C=x.filter(t=>t.near<-1||e.toddler),w=x.filter(t=>t.near>=-1&&!e.toddler);C.forEach(e=>S(e,e.near>=-1)),_.forEach((t,n)=>{let r=_[1-n],i=i2(1,a2(0,(r.bend.near+r.end.near-t.bend.near-t.end.near)/(o.half*1.6))),a=py(g,.34*i);h||E2(t,f,py(l,.2*i)),t4(t,d*.86,e),h?H(T2([{x:t.top.x,y:t.top.y-4},t.bend,{x:t.end.x,y:t.end.y-5}],[f*1.3,f*1.12,f*1.02]),a,2.9):!p&&!m&&H(T2([{x:t.top.x,y:t.top.y-4},{x:t.top.x+(t.bend.x-t.top.x)*.86,y:t.top.y+(t.bend.y-t.top.y)*.86}],[f*1.3,f*1.6]),a,2.9)}),xv(c.hip.x,c.hip.y,1,1,y);let[T,E]=[v,b],D=e.belly>1&&n>0&&n<4?(e.belly-1)*26*t2(s):0;if(!m&&!p&&H(`M${q(-T*.96)} ${q(-E*.3)}L${q(T*.96)} ${q(-E*.3)}L${q(T*.98)} 5Q0 10 ${q(-T*.98)} 5Z`,g,2.8),e.toddler){let t=T*1.48,n=`M0 ${-E}Q${-T} ${-E-3} ${-T} ${-E*.66}Q${-T} -4 ${-t} 16Q0 24 ${t} 15Q${T} -4 ${T} ${-E*.66}Q${T} ${-E-3} 0 ${-E}Z`;H(n,e.top,2.9,B.ink,`cloth`),i4(n,e.print,B.paper,T,E),uy(n,()=>U(`M${T*.65} ${-E}Q${T*.4} 3 ${T} 20H${t}V${-E}Z`,`#9c204538`))}else if(p||m){let t=_.map(e=>e.bend.x-c.hip.x),[n,r,i]=[i2(-T*1.25,...t.map(e=>e-8)),a2(T*1.25,...t.map(e=>e+8)),a2(12,(_[0].bend.y+_[1].bend.y)/2-c.hip.y+5)],a=`M${q(-T*.8)} ${q(-E*.4)}L${q(T*.8)} ${q(-E*.4)}L${q(r)} ${q(i-3)}Q${q((n+r)/2)} ${q(i+7)} ${q(n)} ${q(i)}Z`;H(a,m?e.top:g,3),i4(a,m&&e.print,e.printColor??B.paper,T*1.6,E)}if(!e.toddler){let t=`M${q(-T*.55)} ${q(-E*1.03)}Q${q(-T*1.12)} ${q(-E)} ${q(-T*1.02)} ${q(-E*.72)}Q${q(-T*.95-D)} ${q(-E*.4)} ${q(-T*1.06-D*.8)} ${q(-E*.08)}Q0 ${q(3)} ${q(T*1.08)} ${q(-E*.1)}Q${q(T*.93)} ${q(-E*.45)} ${q(T*1.02)} ${q(-E*.72)}Q${q(T*1.1)} ${q(-E)} ${q(T*.55)} ${q(-E*1.03)}Z`;H(t,e.top,3.1,B.ink,`cloth`),i4(t,e.print,e.printColor??B.paper,T,E),uy(t,()=>U(`M${q(T*.45)} ${q(-E*1.1)}Q${q(T*.8)} ${q(-E*.5)} ${q(T*.3)} 6L${q(T*1.5)} 6L${q(T*1.5)} ${q(-E*1.1)}Z`,`#5b235844`))}e.apron&&n<2&&H(`M${q(-T*.62)} ${q(-E*.78)}L${q(T*.62)} ${q(-E*.78)}L${q(T*.8)} 12L${q(-T*.8)} 12Z`,e.apron,2.6),e.apron&&n>2&&(W(`M${q(-T)} ${q(-E*.34)}L${q(T)} ${q(-E*.34)}`,5.4,e.apron),H(`M0 ${q(-E*.34)}q-14 -10 -14 0q4 8 14 0q12 -9 15 0q-4 8 -15 0l-9 17M0 ${q(-E*.34)}l8 16`,null,3.6,e.apron)),e.scarf&&n<3&&H(`M${q(-T*.55)} ${q(-E*1.02)}Q0 ${q(-E*.9)} ${q(T*.55)} ${q(-E*1.02)}L2 ${q(-E*.66)}Z`,e.scarf,2.2),Sv();let O=()=>V(c.neck.x+t2(y)*24*u,c.neck.y-23*u,u,u,y*.6+(a.nod??0)+(e.tilt??0),()=>e2(e,n,a.mood));if(n>2&&!a.mood?(w.forEach(e=>S(e,!0)),O()):(O(),w.forEach(e=>S(e,!0))),t===`phone`&&n<3){let e=c.arms[1].end;V(e.x,e.y-8,d,d,-.3*t2(s),()=>{H(`M-8 -13L8 -14L9 11L-7 12Z`,B.ink,2),n&&U(`M-5 -10L5 -11L6 8L-4 9Z`,B.mint)})}if(e.spatula&&n<4){let e=c.arms[1].end;V(e.x,e.y,1,1,.5+.25*t2(r*l2),()=>{W(`M0 6L0 -20`,6.4),W(`M0 6L0 -20`,3,B.brick),H(`M-3 -18L3 -18L9 -26L8 -44L-8 -44L-9 -26Z`,`#dfe6ec`,2.6),W(`M-3 -28L-3 -40M3 -28L3 -40`,1.8)})}if(e.held&&n<4){let e=c.arms[1].end;V(e.x,e.y-6,d,d,0,()=>{H(`M-19 -4Q-18 -12 -8 -11L12 -11Q20 -9 18 0Q10 7 -14 5Z`,B.yellow,2.4),W(`M-20 -4L19 -4`,6),W(`M-20 -4L19 -4`,3.4,B.rust)})}Sv()}(e,t,n,r),treads:function(e,t,n){let r=v2[t],i=r.pose(n,e);if(r.anchor||i.anchor===`hip`||i.hip)return[];let a=S2(e),o=.35+.65*i2(1,a.tall/170);return[...w2(a,i,0).legs.map(({foot:[e,t,n]})=>[e/110,n/110,a2(0,1-a2(0,t-a.leg*.05)/(a.leg*.16)),.1*o,.16*o]),[0,0,.32,.2*o,.24*o]]}},[T6,E6,eb,tb,nb]=[B.ink,`#6d2f2c`,`#b8431f`,`#f2b53c`,`#d9cfe0`],rb={grandpa:{h:1.66,tone:K[2],hair:`tufts`,hairColor:B.paper,glasses:!0,moustache:B.paper,skull:0,nose:0,mouth:`flat`,top:B.yellow,print:`zig`,printColor:B.red,bottom:`#244366`,shoes:B.ink,belly:1.3,gait:{reach:.34,lean:.1}},grandma:{h:1.56,tone:K[0],hair:`curls`,hairColor:B.paper,shades:!0,skull:2,nose:2,mouth:`lips`,earring:B.yellow,wear:`dress`,print:`dots`,top:B.teal,shoes:B.red,belly:1.2,sleeve:!1,gait:{reach:.34,lean:.08}},trainer:{h:1.6,tone:K[3],hair:`pony`,phones:!0,top:B.red,print:`band`,printColor:B.yellow,bottom:B.ink,shoes:B.leaf,mouth:`flat`,eyes:`half`,sleeve:!1,gait:{reach:.6,bend:1.35,lean:.12}},gossip:{h:1.58,tone:K[0],hair:`curly`,earring:B.yellow,skull:1,mouth:`open`,top:B.yellow,print:`flowers`,printColor:B.red,bottom:B.plum,shoes:B.teal,gait:{reach:.44}},listener:{h:1.64,tone:K[4],hair:`long`,hairColor:eb,skull:3,nose:3,mouth:`open`,top:B.plum,wear:`skirt`,bottom:B.red,shoes:B.yellow,gait:{reach:.44}},uncle:{h:1.74,tone:K[2],hair:`short`,cap:B.orange,moustache:E6,skull:2,top:B.deep,print:`band`,printColor:B.paper,bottom:B.yellow,trousers:!1,shoes:B.paper,belly:1.25,gait:{reach:.52,bend:1.2}},sweetheart:{h:1.64,tone:K[1],hair:`long`,hairColor:T6,skull:0,top:B.red,wear:`dress`,print:`flowers`,printColor:B.paper,shoes:B.ink,gait:{reach:.34}},lover:{h:1.78,tone:K[0],hair:`short`,skull:3,top:B.paper,print:`stripes`,printColor:B.teal,bottom:B.jeans,shoes:B.rust,gait:{reach:.34},hug:0},ball0:{h:1.12,tone:K[1],hair:`pigtails`,hairColor:E6,top:B.plum,print:`star`,printColor:B.yellow,bottom:B.yellow,trousers:!1,shoes:B.red,freckles:!0},ball1:{h:1.12,tone:K[3],hair:`curly`,top:B.leaf,bottom:B.ink,trousers:!1,shoes:B.orange},ball2:{h:1.12,tone:K[4],hair:`bowl`,hairColor:eb,top:B.orange,print:`stripes`,printColor:B.yellow,bottom:B.jeans,trousers:!1,shoes:B.teal},tot0:{h:.92,tone:K[4],hair:`pigtails`,hairColor:eb,top:B.orange,wear:`dress`,print:`dots`,shoes:B.teal,toddler:!0},tot1:{h:.92,tone:K[0],hair:`curly`,top:B.teal,print:`star`,printColor:B.yellow,bottom:B.red,trousers:!1,shoes:B.yellow,eyes:`uneven`,mouth:`grin`},tot2:{h:.92,tone:K[2],hair:`mop`,hairColor:tb,top:B.yellow,bottom:B.plum,trousers:!1,shoes:B.red,eyes:`dots`,mouth:`grin`},baby:{h:.74,tone:K[2],infant:!0,hairColor:E6,top:B.yellow,print:`dots`,printColor:B.orange,bottom:B.paper,trousers:!1,shoes:B.pink,belly:1.25},mother:{h:1.68,tone:K[2],hair:`bun`,hairColor:E6,skull:0,top:B.teal,bottom:B.plum,shoes:B.red,earring:B.yellow},her0:{h:1.66,tone:K[0],hair:`curly`,top:B.red,print:`stripes`,printColor:B.yellow,bottom:B.jeans,shoes:B.teal,earring:B.yellow,mouth:`open`},her1:{h:1.62,tone:K[1],hair:`long`,hairColor:E6,top:B.pink,wear:`skirt`,bottom:B.plum,shoes:B.ink},her2:{h:1.6,tone:K[4],hair:`bun`,hairColor:eb,glasses:!0,top:B.teal,print:`dots`,bottom:B.ink,shoes:B.yellow},her3:{h:1.68,tone:K[3],hair:`curly`,hairColor:`#5c2b3f`,top:B.paper,print:`flowers`,printColor:B.teal,wear:`dress`,shoes:B.orange},her4:{h:1.66,tone:K[2],hair:`pony`,top:B.plum,print:`star`,printColor:B.yellow,bottom:B.teal,trousers:!1,shoes:B.paper},him0:{h:1.76,tone:K[2],hair:`mop`,hairColor:tb,phones:!0,top:B.paper,print:`stripes`,printColor:B.red,bottom:B.jeans,shoes:B.red,eyes:`half`},him1:{h:1.78,tone:K[0],hair:`short`,beard:T6,top:B.orange,bottom:B.ink,shoes:B.yellow},him2:{h:1.7,tone:K[2],hair:`tufts`,hairColor:nb,glasses:!0,moustache:nb,top:B.leaf,print:`zig`,printColor:B.stem,bottom:B.brick,shoes:B.ink,belly:1.25},him3:{h:1.75,tone:K[3],hair:`short`,cap:B.deep,top:B.yellow,print:`band`,printColor:B.deep,bottom:B.plum,trousers:!1,shoes:B.paper},play0:{h:1.14,tone:K[1],hair:`pigtails`,hairColor:E6,top:B.yellow,bottom:B.red,trousers:!1,shoes:B.teal},play1:{h:1.14,tone:K[3],hair:`curly`,top:B.teal,bottom:B.jeans,trousers:!1,shoes:B.yellow},play2:{h:1.1,tone:K[0],hair:`short`,top:B.leaf,print:`star`,printColor:B.paper,bottom:B.ink,trousers:!1,shoes:B.red},play3:{h:1.24,tone:K[2],hair:`long`,hairColor:E6,top:B.plum,bottom:B.pink,trousers:!1,shoes:B.yellow},play4:{h:.96,tone:K[4],hair:`bowl`,hairColor:eb,top:B.red,bottom:B.jeans,trousers:!1,shoes:B.paper},play5:{h:1.1,tone:K[1],hair:`mop`,hairColor:T6,top:B.teal,print:`stripes`,bottom:B.orange,trousers:!1,shoes:B.ink},gym0:{h:1.68,tone:K[2],hair:`tufts`,hairColor:nb,moustache:nb,top:B.paper,bottom:B.jeans,shoes:B.teal,belly:1.3},gym1:{h:1.62,tone:K[0],hair:`bun`,hairColor:nb,glasses:!0,top:B.plum,print:`dots`,bottom:B.ink,shoes:B.red},gym2:{h:1.62,tone:K[1],hair:`curls`,hairColor:B.paper,top:B.orange,bottom:B.deep,shoes:B.yellow,belly:1.2},gym3:{h:1.68,tone:K[3],hair:`curly`,top:B.pink,print:`band`,printColor:B.red,bottom:B.ink,shoes:B.leaf},gym4:{h:1.62,tone:K[1],hair:`short`,cap:B.paper,moustache:T6,top:B.deep,bottom:B.plum,shoes:B.orange,belly:1.2},gym5:{h:1.62,tone:K[4],hair:`long`,hairColor:eb,top:B.teal,bottom:B.ink,shoes:B.pink},gym6:{h:1.62,tone:K[3],hair:`pony`,top:B.red,print:`star`,printColor:B.yellow,bottom:B.jeans,shoes:B.paper},toninho:{h:1.72,tone:`#e8824c`,hair:`tufts`,hairColor:T6,moustache:T6,skull:1,nose:0,noseColor:`#f0392f`,eyes:`uneven`,mouth:`open`,brow:.3,spatula:!0,top:B.paper,apron:B.red,bottom:B.brick,belly:1.35},helper:{h:1.68,tone:K[0],hair:`short`,cap:B.paper,top:B.paper,apron:B.red,bottom:B.ink},line0:{h:1.74,tone:K[1],hair:`short`,top:B.paper,print:`band`,printColor:B.red,bottom:B.jeans,shoes:B.ink,held:!0},line1:{h:1.62,tone:K[0],hair:`pony`,skull:3,top:B.plum,wear:`dress`,print:`flowers`,printColor:B.pink,shoes:B.yellow,earring:B.yellow},line2:{h:1.12,tone:K[2],hair:`curly`,hairColor:eb,freckles:!0,eyes:`dots`,mouth:`grin`,top:B.yellow,bottom:B.deep,trousers:!1,shoes:B.teal},line3:{h:1.78,tone:K[3],hair:`short`,cap:B.red,beard:T6,top:B.red,bottom:B.ink,shoes:B.paper},line4:{h:1.66,tone:K[4],hair:`bun`,hairColor:E6,glasses:!0,top:B.teal,bottom:B.plum,shoes:B.red},line5:{h:1.7,tone:K[0],hair:`curly`,top:B.orange,print:`stripes`,printColor:B.ink,bottom:B.jeans,shoes:B.yellow},line6:{h:1.76,tone:K[2],hair:`tufts`,hairColor:nb,skull:3,nose:3,moustache:nb,top:B.leaf,bottom:B.brick,shoes:B.ink,belly:1.3},line7:{h:1.6,tone:K[1],hair:`long`,top:B.pink,wear:`skirt`,bottom:B.ink,shoes:B.pink},line8:{h:1.2,tone:K[3],hair:`pigtails`,top:B.paper,print:`dots`,printColor:B.red,wear:`dress`,shoes:B.red},line9:{h:1.8,tone:K[0],hair:`none`,skull:3,beard:T6,top:B.teal,print:`zig`,bottom:B.yellow,trousers:!1,shoes:B.ink},line10:{h:1.68,tone:K[4],hair:`mop`,hairColor:tb,top:B.plum,bottom:B.deep,shoes:B.orange},line11:{h:1.64,tone:K[1],hair:`curls`,hairColor:B.paper,shades:!0,top:B.red,print:`dots`,wear:`dress`,shoes:B.teal,belly:1.2},seller:{h:1.66,tone:K[0],hair:`short`,cap:B.paper,paper:!0,moustache:T6,top:B.paper,print:`stripes`,printColor:B.red,bottom:B.jeans,shoes:B.ink,belly:1.2,apron:B.red},mate0:{h:1.3,tone:K[3],hair:`curly`,top:B.paper,print:`band`,printColor:B.jeans,bottom:B.jeans,trousers:!1,mouth:`open`},mate1:{h:1.34,tone:K[2],hair:`pigtails`,hairColor:E6,top:B.paper,print:`band`,printColor:B.jeans,bottom:B.jeans,trousers:!1,freckles:!0},mate2:{h:1.28,tone:K[0],hair:`short`,top:B.paper,print:`band`,printColor:B.jeans,bottom:B.jeans,trousers:!1,glasses:!0},mate3:{h:1.36,tone:K[4],hair:`long`,hairColor:eb,top:B.paper,print:`band`,printColor:B.jeans,bottom:B.jeans,trousers:!1},teacher:{h:1.7,tone:K[1],hair:`bun`,hairColor:E6,cap:B.yellow,glasses:!0,top:B.teal,bottom:B.plum,shoes:B.red}},ib=(e,t,n)=>n.map((n,r)=>[`${e}${r}`,{kind:t,look:n}]),ab=Object.fromEntries([[`kid`,{kind:y3,look:{}}],...ib(`skater`,r6,n6),...ib(`cyclist`,S4,b4),...ib(`dog`,x6,v6),...ib(`ball-`,C6,S6),...a6.map(e=>[`food-${e}`,{kind:s6,look:e}]),...Object.entries(rb).map(([e,t],n)=>[e,{kind:w6,look:{id:n,...t}}])]),ob=(e,t,n)=>ab[e].kind.reach(ab[e].look,t,n).map(e=>e/110),sb=(e,t)=>ab[e].kind.clips[t],cb=(e,t)=>ab[e].kind.side(t);function lb(e,t,n,r){let{kind:i,look:a}=ab[e];i.draw(a,t,n,r/i.clips[t],r)}var ub=new Map;function db(e,t,n){let r=`${e}|${t}|${n}`;if(!ub.has(r)){let{kind:i,look:a}=ab[e];ub.set(r,i.treads?.(a,t,n/i.clips[t])??[])}return ub.get(r)}var fb={uLight:{value:new yi},uShade:{value:new yi},uHaze:{value:new yi},uSun:{value:new L(0,1,0)},uDark:{value:0},uPixel:{value:.002},uLamps:{value:[new ir,new ir]},uReach:{value:[12,17]},uInk:{value:new yi(B.ink)},uPaper:{value:new yi(B.paper)},uBrush:{value:function(){let e=new Uint8Array(262144),t=yv(77),n=(e,n)=>{let r=Float32Array.from({length:e*n},t);return(t,i)=>{let[a,o]=[t/256*e,i/256*n],[s,c]=[Math.floor(a),Math.floor(o)],l=e=>e*e*(3-2*e),[u,d]=[l(a-s),l(o-c)],f=(t,i)=>r[t%e+i%n*e];return(f(s,c)*(1-u)+f(s+1,c)*u)*(1-d)+(f(s,c+1)*(1-u)+f(s+1,c+1)*u)*d}},[r,i,a,s]=[n(8,8),n(32,32),n(10,128),n(16,24)];for(let n=0;n<256;n++)for(let o=0;o<256;o++){let c=(n*256+o)*4;e[c]=255*r(o,n),e[c+1]=255*i(o,n),e[c+2]=255*(a(o,n)*.65+s(o,n)*.35),e[c+3]=t()>.985?255:0}let l=new _c(e,256,256);return l.wrapS=l.wrapT=cr,l.minFilter=c,l.magFilter=o,l.generateMipmaps=!0,l.needsUpdate=!0,l}()}},pb=`
uniform vec3 uLight, uShade, uHaze, uSun, uInk, uPaper;
uniform float uDark, uPixel;
uniform vec4 uLamps[2];
uniform float uReach[2];
uniform sampler2D uBrush;
varying vec3 vWorld;
varying float vDeep;
/** Paint under the hour: violet in the shade, warm under a lamp. Lamplight comes in three washes. */
vec3 under(vec3 paint, float sun, float rough) {
  vec3 c = paint * mix(uShade, uLight, sun);
  if (uDark > .01) for (int i = 0; i < 2; i++) {
    float g = 1. - distance(vWorld, uLamps[i].xyz) / uReach[i] + (rough - .5) * .12;
    g = (smoothstep(.0, .05, g) + smoothstep(.28, .34, g) + smoothstep(.54, .6, g)) / 3.;
    c += paint * vec3(1., .66, .27) * g * uLamps[i].w;
  }
  return c;
}
vec3 haze(vec3 c) { return mix(c, uHaze, smoothstep(70., 340., vDeep) * .82); }
`,mb=`#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
`,hb=e=>`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  vDirectionalShadowCoord[0] = directionalShadowMatrix[0] * vec4(${e}, 1.);
#endif
`,gb=`
#include <colorspace_fragment>
`;function _b({vertex:e,fragment:t,uniforms:n={},shadow:r=!0,...i}){let a=r?Sd.clone(z.lights):{};return new Td({uniforms:Object.assign(a,fb,n),vertexShader:e,fragmentShader:t,lights:r,...i})}var vb=_b({vertex:`
attribute vec3 tone;
attribute vec4 cell;
attribute vec3 form;
varying vec3 vTone, vFacing, vWorld;
varying vec4 vCell;
varying vec3 vForm;
varying float vDeep;
#include <shadowmap_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.);
  vWorld = world.xyz;
  vFacing = normalize(mat3(modelMatrix) * normal);
  vTone = tone; vCell = cell; vForm = form;
  vec4 seen = viewMatrix * world;
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  ${hb(`vWorld + vFacing * .14`)}
}`,fragment:`
${mb}
varying vec3 vTone, vFacing;
varying vec4 vCell;
varying vec3 vForm;
${pb}
void main() {
  vec3 n = normalize(vFacing);
  vec3 toEye = normalize(cameraPosition - vWorld);
  float seed = vForm.z * 17.;
  vec2 spot = vCell.xz + seed;
  vec4 mark = texture2D(uBrush, vForm.x > 0. ? vWorld.xy * vec2(.31, .37) + vWorld.zx * .23 : spot * vec2(.21, .43));
  float metre = vDeep * uPixel;

  // Lines along the edges. Each wanders, swells and now and then lifts off the wall.
  vec2 px = max(fwidth(vCell.xz), vec2(1e-5));
  vec4 along = vec4(texture2D(uBrush, vec2(vCell.z * .16 + seed, .13)).rg, texture2D(uBrush, vec2(vCell.x * .16 - seed, .61)).rg);
  vec4 swell = vec4(along.x, 1. - along.x, along.z, 1. - along.z);
  vec4 thick = max(vec4(.021), px.xxyy * 1.15) * (.3 + 1.35 * swell);
  vec4 away = vCell - (swell.wzyx - .3) * .03 * step(vec4(.4), vCell.yxwz);
  vec4 cover = (1. - smoothstep(thick - px.xxyy * .6, thick + px.xxyy * .6, away)) * smoothstep(.1, .2, swell);
  vec2 room = (vCell.xz + vCell.yw) / px;
  float line = max(max(cover.x, cover.y), max(cover.z, cover.w)) * smoothstep(3., 12., min(room.x, room.y));
  // Round things have no edges: the line sits where they turn away.
  if (vForm.x > 0.) {
    float g = abs(dot(n, toEye));
    float inward = vForm.x * (1. - sqrt(max(0., 1. - g * g)));
    float w = clamp(max(.017, metre * 1.1), 0., vForm.x * .34) * (.45 + 1.1 * mark.r);
    line = max(line, (1. - smoothstep(w * .7, w * 1.3 + metre * .4, inward)) * smoothstep(2., 6., vForm.x * 2. / metre));
  }

  // Three flat tones, and the brush shows where one meets the next.
  float mask = getShadowMask();
  float facing = dot(n, uSun);
  float sun = smoothstep(.0, .1, facing + (mark.b - .5) * .2) * .72 + smoothstep(.45, .52, facing + (mark.b - .5) * .24) * .28;
  sun *= smoothstep(.36, .6, mask + (mark.b - .5) * .4);
  vec3 paint = vTone * (1. + (mark.b - .5) * .2 + (mark.r - .5) * .12);
  // The colour was laid in a hurry: thicker at the foot of a wall, and it misses the line here and there.
  float foot = smoothstep(.55, .0, vCell.z / max(.01, vCell.z + vCell.w) + (mark.b - .5) * .5) * step(.6, vCell.z + vCell.w) * step(vCell.z, 8.5);
  paint = mix(paint, paint * vec3(.86, .72, .86), foot * .55);
  float miss = (1. - smoothstep(.0, .012, abs(vCell.x - thick.x - .012) - .006)) * smoothstep(.5, .62, along.y) * step(vCell.x, 3.) * smoothstep(9., 3., vDeep);
  paint = mix(paint, uPaper, miss * .75);

  // Bark: short strokes that follow the limb.
  if (vForm.y < -.5) {
    vec2 skin = vec2(atan(n.x, n.z) * 2.4, vCell.z * 1.5 + vWorld.y * .2);
    skin.x += (texture2D(uBrush, vec2(vCell.z * .11, seed)).r - .5) * .5;
    vec2 at = floor(vec2(skin.x * 1.9, skin.y + floor(skin.x * 1.9) * .37));
    vec2 spotted = fract(vec2(skin.x * 1.9, skin.y + at.x * .37));
    float luck = fract(sin(dot(at, vec2(12.99, 78.23))) * 43758.5);
    float w = .1 * sin(clamp((spotted.y - .12) / .7, 0., 1.) * 3.1416);
    float mark2 = (1. - smoothstep(w, w + .05, abs(spotted.x - .3 - luck * .4))) * step(.5, luck) * smoothstep(26., 10., vDeep);
    paint = mix(paint, paint * vec3(.45, .34, .5), mark2 * step(.05, w));
    paint = mix(paint, paint * vec3(1.28, 1.16, 1.02), smoothstep(.55, .62, mark.r) * .6);
  }

  vec3 c = under(paint, sun, mark.b);
  vec3 glowing = mix(paint, vec3(1., .66, .2) * (.8 + .5 * mark.r) * (vTone + .25), .94);
  c = mix(c, glowing, max(0., vForm.y) * uDark);
  vec3 stroke = mix(uInk * (.6 + .4 * uLight), c * vec3(.42, .3, .5), smoothstep(16., 75., vDeep));
  c = mix(c, stroke, line * mix(1., .75, smoothstep(30., 110., vDeep)));
  gl_FragColor = vec4(haze(c), 1.);
  ${gb}
}`});function yb(e,{lit:t=0,blend:n=!1,side:r=2,shaded:i=!1,bias:a=0,cut:o=.5,clear:s=!1,extra:c=``,declare:l=``,uniforms:u={}}={}){return _b({uniforms:{map:{value:e},uFlow:{value:0},...u},shadow:i,transparent:n,depthWrite:!n,side:r,alphaToCoverage:!n,polygonOffset:a!==0,polygonOffsetFactor:-a,polygonOffsetUnits:-a,vertex:`
      varying vec2 vUv; varying vec3 vWorld; varying float vDeep; uniform float uFlow;
      ${i?`#include <shadowmap_pars_vertex>`:``}
      void main() {
        vUv = uv + vec2(0., uFlow);
        vec4 world = modelMatrix * vec4(position, 1.);
        vWorld = world.xyz;
        vec4 seen = viewMatrix * world;
        vDeep = -seen.z;
        gl_Position = projectionMatrix * seen;
        ${i?hb(`vWorld + vec3(0., .14, 0.)`):``}
      }`,fragment:`
      ${i?mb:``}
      uniform sampler2D map; varying vec2 vUv; ${l}
      ${pb}
      void main() {
        vec4 p = texture2D(map, vUv);
        ${n?`if (p.a < .02) discard;`:`p.a = (p.a - ${o.toFixed(2)}) / max(fwidth(p.a), 1e-3) + .5; if (p.a <= 0.) discard;`}
        vec4 mark = texture2D(uBrush, vWorld.xz * .3 + vWorld.y * .21);
        float sun = ${i?`smoothstep(.36, .6, getShadowMask() + (mark.b - .5) * .4)`:`.9`};
        vec3 c = mix(under(p.rgb, sun, mark.b), p.rgb * 1.1, ${t.toFixed(2)} * uDark);
        ${c}
        gl_FragColor = vec4(${s?`c`:`haze(c)`}, min(1., p.a));
        ${gb}
      }`})}var bb=e=>`
attribute vec3 spot;
attribute vec2 size;
attribute vec4 frame;
attribute vec4 trait;
varying vec2 vUv; varying vec4 vTrait;
varying vec3 vWorld; varying float vDeep;
${e?`#include <shadowmap_pars_vertex>`:``}
void main() {
  // position.xy goes from -1 to 1; position.z is how far the middle swells, for the depth only.
  float upright = trait.x;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = normalize(mix(vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), vec3(0., 1., 0.), upright));
  float tall = position.y + upright;
  vWorld = spot + right * position.x * size.x + up * tall * size.y;
  vUv = frame.xy + frame.zw * (vec2(position.x * trait.y, position.y) * .5 + .5);
  vTrait = trait;
  vec4 seen = viewMatrix * vec4(vWorld, 1.);
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  vec4 front = projectionMatrix * (seen + vec4(0., 0., position.z * min(size.x, size.y) * trait.z, 0.));
  if (front.w > .1) gl_Position.z = front.z / front.w * gl_Position.w;
  ${e?hb(`spot + uSunAt * size.x * 1.15 + vec3(0., size.y * .4, 0.)`):``}
}`,xb=e=>`
uniform vec4 uReachOut; // the card: left, up, right, down in metres
uniform vec4 uBox; // the same for the cell of the drawing on it
uniform vec4 uTurn; // mirror, rim light, bias, tilt
uniform vec3 uSunAt;
varying vec2 vCell; varying vec3 vWorld; varying float vDeep;
${e?`#include <shadowmap_pars_vertex>`:``}
void main() {
  vec3 spot = modelMatrix[3].xyz;
  vec3 up = modelMatrix[1].xyz;
  vec3 toEye = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 right = normalize(cross(up, toEye)) * length(up);
  vec2 at = vec2(mix(-uReachOut.x, uReachOut.z, uv.x), mix(-uReachOut.w, uReachOut.y, uv.y));
  vCell = vec2((at.x * uTurn.x + uBox.x) / (uBox.x + uBox.z), (uBox.y - at.y) / (uBox.y + uBox.w));
  float s = sin(uTurn.w), k = cos(uTurn.w);
  vWorld = spot + right * (at.x * k - at.y * s) + up * (at.x * s + at.y * k);
  vec4 seen = viewMatrix * vec4(vWorld, 1.);
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  vec4 front = projectionMatrix * (seen + vec4(0., 0., uTurn.z, 0.));
  if (front.w > .1) gl_Position.z = front.z / front.w * gl_Position.w;
  ${e?hb(`spot + uSunAt * .7 + vec3(0., .55, 0.)`):``}
}`,Sb=`
varying vec2 vCell;
uniform vec4 uFrame; // u, v, du, dv
vec4 pick(sampler2D page) {
  vec4 p = texture2D(page, uFrame.xy + uFrame.zw * clamp(vCell, .004, .996));
  vec2 within = step(vec2(0.), vCell) * step(vCell, vec2(1.));
  return p * within.x * within.y;
}`,Cb=`
${mb}
uniform vec4 uTurn;
uniform sampler2D map;
${Sb}
${pb}
void main() {
  vec4 p = pick(map);
  p.a = clamp((p.a - .5) / max(fwidth(p.a), 1e-3) + .5, 0., 1.);
  // A sliver of lamplight on the silhouette of low obstacles, before the runner reaches them.
  float light = uTurn.y * uDark * smoothstep(6., 12., vDeep) * (1. - smoothstep(28., 46., vDeep));
  float rim = 0.;
  if (light > .01) {
    vec2 at = uFrame.xy + uFrame.zw * clamp(vCell, .01, .99);
    vec2 dx = dFdx(at) * 1.55, dy = dFdy(at) * 1.55;
    float edge = max(texture2D(map, at - dx).a, texture2D(map, at + dx).a);
    rim = smoothstep(.25, .72, max(edge, texture2D(map, at - dy).a)) * light;
  }
  if (max(p.a, rim) <= .01) discard;
  float sun = mix(.5, 1., getShadowMask());
  // People stay readable after dark: the pen kept their colours a little brighter than the square's.
  vec3 c = under(p.rgb, sun, .5);
  c = mix(c, p.rgb * (.3 + .7 * uLight), .3 * uDark);
  c += p.rgb * light * .34;
  c = mix(c, vec3(.98, .68, .26), rim * (1. - p.a) * .82);
  gl_FragColor = vec4(haze(c), max(p.a, rim * .87));
  ${gb}
}`,wb=_b({shadow:!1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertex:`
    attribute vec4 spot; attribute vec4 tread;
    varying vec2 vAt; varying float vWeight; varying vec3 vWorld; varying float vDeep;
    void main() {
      vAt = position.xz; vWeight = spot.w;
      vWorld = spot.xyz + vec3(tread.x, 0., tread.y) * position.z * tread.w + vec3(tread.y, 0., -tread.x) * position.x * tread.z;
      vec4 seen = viewMatrix * vec4(vWorld, 1.);
      vDeep = -seen.z;
      gl_Position = projectionMatrix * seen;
    }`,fragment:`
    varying vec2 vAt; varying float vWeight;
    ${pb}
    void main() {
      vec4 mark = texture2D(uBrush, vWorld.xz * .9);
      float edge = length(vAt);
      float a = vWeight < 0. ? (1. - smoothstep(.71, .98, edge)) * -vWeight
                            : (1. - smoothstep(.62, 1., length(vAt) + (mark.b - .5) * .22)) * vWeight;
      if (a < .01) discard;
      gl_FragColor = vec4(vWeight < 0. ? vec3(.095, .015, .052) : uInk * (.35 + .4 * uLight), a);
      ${gb}
    }`}),Tb=`
uniform vec3 uSunAt;
varying vec2 vUv; varying vec3 vWorld, vFacing; varying float vDeep;
#include <shadowmap_pars_vertex>
void main() {
  vUv = uv; vWorld = position; vFacing = normal;
  vec4 seen = viewMatrix * vec4(position, 1.);
  vDeep = -seen.z;
  gl_Position = projectionMatrix * seen;
  // Nothing of the ground casts, so its shadows can start right at the foot of things: this undoes the light's bias.
  ${hb(`vWorld - uSunAt * .13`)}
}`;function Eb(e,{repeat:t=!1,anisotropy:n=8}={}){let r=new ol(e);return r.colorSpace=gt,r.anisotropy=n,t&&(r.wrapS=r.wrapT=cr),r}var e8=_b,t8={COMMON:pb,END:gb};function n8(e,t,n,r,i=null){let a=ob(e,t,Math.max(0,n));if(n===-1)for(let n=1;n<5;n++)ob(e,t,n).forEach((e,t)=>{a[t]=Math.max(a[t],e)});let o=i===null?sb(e,t):1,s=n===-1?5:1,c=s===5?o>=8?10:5:Math.ceil(Math.sqrt(o)),l=Math.ceil(o*s/c),[u,d]=[Math.ceil((a[0]+a[2])*r),Math.ceil((a[1]+a[3])*r)];return{reach:a,n:o,cols:c,rows:l,w:u,h:d,views:s}}function r8(e,t,n,r,i=null){let{reach:a,n:o,cols:s,rows:c,w:l,h:u,views:d}=n8(e,t,n,r,i),f=_v(l*s,u*c),p=f.getContext(`2d`);for(let r=0;r<o*d;r++)i8(p,e,t,d===5?Math.floor(r/o):n,i??r%o,r%s*l,Math.floor(r/s)*u,a,l,u);return f}function i8(e,t,n,r,i,a,o,[s,c,l,u],d,f){vv(e,e=>{e.beginPath(),e.rect(a,o,d,f),e.clip(),e.translate(a+d*s/(s+l),o+f*c/(c+u)),e.scale(d/(s+l)/110,f/(c+u)/110),lb(t,n,cb(t,r),i)},i)}function a8(e,t,n,r,i){let[a,o,s,c]=ob(e,t,n),l=Object.assign(document.createElement(`canvas`),{width:i,height:i}),u=i/Math.max(a+s,o+c);return vv(l.getContext(`2d`),l=>{l.translate(i/2+(a-s)/2*u,i/2+(o-c)/2*u),l.scale(u/110,u/110),lb(e,t,n,r)},r),l}var o8=matchMedia(`(pointer: coarse)`).matches?.82:1,s8=new yo;s8.setAttribute(`position`,new to(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),s8.setAttribute(`uv`,new to(new Float32Array([0,0,1,0,1,1,0,1]),2)),s8.setIndex([0,1,2,0,2,3]),s8.boundingSphere=new co(new L(0,.7,0),1.9);var c8=new Map,l8=new Set,u8=[],d8=0,f8=0,p8=null;try{typeof OffscreenCanvas<`u`&&(p8=new Worker(new URL(new URL(`studio.worker-CblJQPg6.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),p8.onmessage=({data:e})=>u8.push(e),p8.onerror=()=>{p8=null,l8.clear()})}catch{p8=null}var m8=[];function h8(e,t,n){let r=new rr(t);r.colorSpace=gt,r.flipY=!1,r.anisotropy=4,r.needsUpdate=!0;let i=t.width*t.height*5.3,a={key:e,map:r,bytes:i,used:f8,...n};return c8.set(e,a),d8+=i,a}var g8=new Set,_8=new Set,v8=(e,t,n,r)=>sb(e,t)===1||t===`flung`||t===`ride`&&r<100?-1:cb(e,n),y8=(e,t,n,r)=>`${e}|${t}|${n}|${r}`;function b8(e,t,n,r=170){n=v8(e,t,n,r);let i=Math.round(r*o8),a=y8(e,t,n,i);if(c8.has(a)||l8.has(a))return;(t===`track`||t===`ride`&&r<100)&&_8.add(a),e===`kid`&&(n===4||t===`flung`||t===`dazed`)&&(g8.add(a),_8.add(a)),l8.add(a);let o={key:a,name:e,clip:t,side:n,scale:i};p8?p8.postMessage(o):m8.push(o)}var x8=new WeakSet,S8=0;function C8(e,t){return x8.has(t)?!0:S8?(S8--,e.initTexture(t),x8.add(t),!0):!1}var[w8,T8,E8,ex,tx]=Array.from({length:5},()=>new L),nx=Math.PI/4,[rx,ix]=[15,23],ax=260,ox=[.13,.13,.08,.24,.28],sx=(()=>{let e=new fp;e.setAttribute(`position`,new to(new Float32Array([-1,0,-1,-1,0,1,1,0,1,1,0,-1]),3)),e.setIndex([0,1,2,0,2,3]);for(let t of[`spot`,`tread`])e.setAttribute(t,new vc(new Float32Array(ax*4),4).setUsage(xt));e.instanceCount=0;let t=new hc(e,wb);return t.frustumCulled=!1,t.renderOrder=-1,t})(),cx=class extends hc{isActor=!0;clip=`stand`;k=0;lean=0;flip=!1;side=null;hand=1;close=null;air=0;constructor(e,t=`stand`,{scale:n=170,seat:r=!1,bias:i=.4}={}){let{own:a,face:o,shadow:s}=function(){let e={map:{value:null},uReachOut:{value:new ir},uBox:{value:new ir(1,1,1,1)},uFrame:{value:new ir(0,0,1,1)},uTurn:{value:new ir(1,1,.12,0)},uSunAt:fb.uSun};return{own:e,face:_b({uniforms:e,vertex:xb(!0),fragment:Cb,transparent:!0,depthWrite:!0,side:2}),shadow:new Td({uniforms:e,vertexShader:xb(!1),side:2,fragmentShader:`uniform sampler2D map; ${Sb} void main() { if (pick(map).a < .5) discard; gl_FragColor = vec4(1.); }`})}}();super(s8,o),this.customDepthMaterial=s,Object.assign(this,{name:e,clip:t,own:a,scaleOf:n,seat:r,bias:i}),this.castShadow=this.receiveShadow=!0,this.wheels=e.startsWith(`skater`)||e.startsWith(`cyclist`),a.uTurn.value.y=+!!/^(dog|baby|tot|ball|skater)/.test(e),this.count=sb(e,t),this.treads=!r,this.sides=[0,1,2,3,4].filter(t=>cb(e,t)===t)}show(e,t=0){e!==this.clip&&(this.clip=e,this.count=sb(this.name,e)),this.k=(Math.floor(t*this.count+1e-6)%this.count+this.count)%this.count}pose(e,t,n){let r=this.matrixWorld.elements;tx.set(r[12],r[13],r[14]),T8.set(r[4],r[5],r[6]).normalize(),ex.set(r[8],r[9],r[10]).normalize(),w8.copy(t).sub(tx);let i=w8.length(),a=w8.dot(T8);w8.addScaledVector(T8,-a);let o=a/Math.max(.1,w8.length());w8.normalize(),E8.crossVectors(T8,w8);let s=Math.atan2(-ex.dot(E8),ex.dot(w8)),c=Math.abs(s),l=e=>Math.abs(c-e*nx),u=this.close!==null&&i<ix?[this.close]:this.sides,d=u[0];for(let e of u)l(e)<l(d)&&(d=e);let f=this.side!==null&&u.includes(this.side)&&l(this.side)-l(d)<(i<rx?.6:.28),p=this.side!==null&&this.count>1&&this.held===this.k&&this.heldClip===this.clip&&u.includes(this.side);f||p?d=this.side:this.side=d,this.held=this.k,this.heldClip=this.clip;let m=this.sides.length===1&&d!==2?-Math.cos(s):d%4?Math.sin(s):1;(Math.abs(m)>.25||!f)&&(this.hand=m<0?-1:1);let h=this.hand<0,{name:g,clip:_,scaleOf:v}=this,y=Math.round(v*o8),b=v8(g,_,d,v),x=y8(g,_,b,y),S=c8.get(x);if(S||(n?S=h8(x,r8(g,_,b,y),n8(g,_,b,y)):b8(g,_,d,v)),!S||!C8(e,S.map)){let t=c8.get(this.last),n=this.lastClip===_&&Math.abs(this.lastSide-d)<2;if(t&&(n||!S8||i>14)&&x8.has(t.map))S=t,this.wheels&&S.views===1&&(d=this.lastSide);else if(S8&&i<16){let t=`${x}|${d}|${this.k}`;S=c8.get(t)??h8(t,r8(g,_,d,y,this.k),n8(g,_,d,y,this.k)),C8(e,S.map)}else S=null}if(this.material.visible=!!S,!S){this.own.map.value=null;return}S.used=f8,this.last=S.key,this.lastClip=_,this.lastSide=d;let C=this.k%S.n+(S.views===5?d*S.n:0),{own:w}=this,T=h===this.flip?1:-1;w.map.value=S.map,w.uBox.value.fromArray(S.reach);let E=Math.max(S.reach[0],S.reach[2]);w.uReachOut.value.set(E,S.reach[1],E,S.reach[3]),w.uFrame.value.set(C%S.cols/S.cols,Math.floor(C/S.cols)/S.rows,1/S.cols,1/S.rows);let D=Math.cos(s);w.uTurn.value.x=T,w.uTurn.value.z=this.seat?.12+.34*Math.max(0,D):this.bias,w.uTurn.value.w=this.lean*(D>0?1:-1),this.treads&&i<48&&this.tread(d,T,i,Math.min(1,ox[d]/Math.max(.01,o)))}tread(e,t,n,r){let i=e*nx,[a,o]=[sx.geometry.getAttribute(`spot`).array,sx.geometry.getAttribute(`tread`).array],[s,c]=[Math.sin(i),Math.cos(i)],l=Math.min(1,(48-n)/14)*Math.max(0,1-this.air*1.3);for(let[e,n,i,u=.1,d=.15]of db(this.name,this.clip,this.k)){if(i*l<.03||sx.count>=ax)continue;let[f,p]=[(e*c-n*s)*t,(e*s+n*c)*r],m=sx.count++*4;a[m]=tx.x+E8.x*f+w8.x*p,a[m+1]=tx.y-this.air+.018,a[m+2]=tx.z+E8.z*f+w8.z*p,a[m+3]=(this.wheels?-i:i)*l,o[m]=-E8.x*s*t+w8.x*c,o[m+1]=-E8.z*s*t+w8.z*c,o[m+2]=u,o[m+3]=d}}};function lx(e,{material:t}){if(t&&!x8.has(t)){x8.add(t),t.map&&e.initTexture(t.map);for(let{value:n}of Object.values(t.uniforms??{}))n?.isTexture&&n.image&&e.initTexture(n)}}var ux=new Sc,dx=new lr,fx=[],px=.0702,mx=[1900,1900],X=([e,t])=>[(e-mx[0])*px,(t-mx[1])*px],hx=e=>e*px,gx=[[1353,1305],[1380,1410],[1450,1495],[1560,1560],[1720,1610],[1900,1650],[2080,1690],[2220,1740],[2305,1820],[2342,1940],[2350,2100],[2350,2300],[2352,2500],[2352,2640],[2370,2760],[2410,2880],[2490,2970],[2590,3010],[2690,2985],[2742,2920],[2735,2840],[2690,2740],[2620,2530],[2550,2330],[2485,2130],[2430,1970],[2395,1870],[2335,1750],[2230,1645],[2090,1560],[1940,1480],[1835,1410],[1790,1310],[1765,1210],[1690,1125],[1570,1090],[1450,1125],[1375,1205]],_x=[[614,824],[952,1232],[1112,1380],[1408,1760],[1504,1952],[2544,3288],[2672,3376],[3376,3040],[3384,2864],[2940,1700],[2704,1112],[1571,456]],vx={center:[1570,1305],radius:215},yx=[[930,960],[1130,850],[1200,855],[1420,870],[1500,960],[1462,1052],[1378,1110],[1316,1200],[1200,1219],[1130,1230],[1076,1193],[1e3,1140],[960,1110]],bx=[[1100,943],[1151,946],[1187,985],[1190,1041],[1140,1086],[1077,1127],[1038,1133],[1e3,1106],[976,1070],[989,1030],[1033,1014],[1074,1030],[1096,1018],[1073,982]],xx={radius:1.48,near:[1190,1.54],far:[985,1.63]},Sx=[29,54],Cx=[1350,1010,44],wx=[[1720,2320],[1985,1975],[2060,1850],[2190,1815],[2330,1830],[2560,1880],[2600,1990],[2420,2010],[2325,2120],[2325,2330],[2160,2260],[1960,2520]],Tx=[[2385,2580],[2650,2500],[2740,2790],[2720,2900],[2600,2960],[2480,2920],[2400,2800]],Ex=[{kind:`fish`,at:[2558,2632],radius:50,color:4019571},{kind:`springs`,at:[2440,2632],radius:27,color:9257528},{kind:`orbit`,at:[2595,2722],radius:30,color:5521790},{kind:`swings`,at:[2480,2765],radius:48,color:0xb9ad52},{kind:`slide`,at:[2600,2850],radius:38,color:5521790}],e5=[[[2604,2090],[2761,2544],[3104,2425],[2946,1972]],[[2800,2604],[2950,3014],[3301,2886],[3150,2475]]],t5=[[[1762,670],[1960,755],[1910,871],[1712,786]],[[2001,777],[2215,869],[2170,973],[1957,880]]],n5=[[2560,2075],[2600,2075],[2960,3e3],[2900,3025]],r5=[[2560,1870],[2700,1790],[2760,2030],[2600,2085],[2552,1990]],i5={at:[2011,1117],yard:135},a5=[[2032,1401],[2053,1369],[2095,1362],[2106,1390],[2103,1428],[2132,1441],[2167,1423],[2210,1454],[2213,1495],[2162,1519],[2105,1524],[2047,1506],[2023,1466]].map(([e,t])=>[e+15,t-26]),o5=[2125,1424],s5=[[2330,1420],[2560,1300],[2630,1430],[2735,1660],[2700,1790],[2560,1870],[2450,1690],[2380,1560]],c5={north:-3,south:-4,between:[1400,1960]},l5=[[2790,3600,6],[2800,3100,6],[2792,2965,5],[2785,2868,5],[2764,2862,5.2],[2698,2695,5.2],[2650,2549,5.2],[2634,2536,1.5],[2562,2328,1.5],[2568,2309,5.2],[2513,2142,5.2],[2529,2127,5],[2481,1987,5.5],[2417,1830,2],[2397,1795,1.7],[2381,1760,2],[2384,1747,4],[2287,1636,5.5],[2162,1551,5],[2135,1541,1.9],[2034,1487,1.9],[2010,1470,4.5],[1901,1409,4.5],[1847,1344,4.5],[1821,1251,4.5],[1808,1244,4.6],[1788,1172,4.6],[1754,1122,1.3],[1698,1080,1.3],[1635,1056,1.3],[1568,1047,1.3],[1526,1052,1.3],[1497,1012,3],[1525,930,5],[1480,800,10],[1415,690,28],[1570,510,28],[1700,360,28],[1700,100,10],[3950,100,6],[3950,3600,6]],u5=[[-300,960,5],[640,915,5],[1540,560,5],[1575,485,1.3],[2650,1107,1.3],[2753,1363,1.3],[2660,1415,7],[2752,1615,7],[2790,1698,7],[2885,1722,1.3],[3333,2884,1.3],[3325,2905,5],[2607,3274,5],[2540,3420,5],[2400,3700,5],[-300,3700,5]],d5=[{from:[1575,485],to:[1790,609],height:3.9},{from:[1790,609],to:[2650,1107],height:2.3},{from:[2650,1107],to:[2753,1363],height:2.3},{from:[2885,1722],to:[3333,2884],height:.5,railing:!0}],f5={height:1.2,outline:[[1720,2320,5],[1940,2074,1.3],[2085,2044,1.3],[2144,2271,1.3],[1960,2520,5]],from:[1937,2060],to:[2096,2028]},p5={east:{top:[2363,1818],foot:[2475,1756],landing:3.2,width:4.2,from:0,to:-3.7},courts:{top:[2613,2348],foot:[2650,2454],width:1.6,from:0,to:-4},bandstand:{top:[1806,1199],foot:[1872,1170],width:2.6,from:0,to:-3},plaza:{top:[2017,2044],foot:[2008,1999],width:7,from:1.2,to:0},street:{top:[2772,1619],foot:[2866,1576],width:3,from:-3.32,to:-7.45},skate:{top:[980,1226],foot:[1038,1180],width:2.6,from:2.2,to:.89}},m5=[{from:189.5,to:243,inner:1.9,outer:2.9},{from:227,to:229,inner:2.9,outer:4.6},{from:265.8,to:270.2,inner:1.9,outer:2.9},{from:329,to:332,inner:1.9,outer:2.9},{from:332,to:350.6,inner:1.9,outer:4.7}],h5={stretches:[[189.5,214.5],[229,243]],inner:2.9,tread:.66,rise:.5,tiers:7},g5={top:[1455,640],foot:[1785,920],width:5.5,from:-.4,to:-3},_5={top:[2058,1480],towards:[2140,1449]},v5=[[[1979,1243],[2022,1275],[2171,1289],[2307,1322],[2404,1374],[2486,1449],[2558,1535],[2593,1701]],[[2475,1756],[2593,1701],[2772,1619]],[[1804,877],[1893,1066],[1880,1170]]],y5=[2138,1930],b5=[1850,2275],x5=[[1500,1030,0],[1669,1062,.3],[1300,1240,1.4],[2296,2262,1.57],[2296,2316,1.57],[2412,2440,-1.57],[2560,2520,1.2],[2510,2400,1.2],[2250,2010,2.4],[2052,1752,3],[1880,1500,2.6],[1440,1560,2.4],[2e3,1580,.3]],S5=[1285,1395],C5=[1290,1674],w5={front:[[1005,2076],[1727,3044]],back:[[542,2422],[1265,3389]],link:[1155,2822],entrance:[1381,2579]},T5=[[1290,1960],[1700,2440],[2110,2930],[1770,3060],[1e3,2070]],E5=[{name:`Rua Domingos Diniz Moreira`,width:9,heights:[2.2,2.2,2.2,2.2,2.2,2.2,2.2,2.2],points:[[100,295],[508,816],[950,1377],[1338,1876],[1691,2322],[2123,2854],[2395,3253],[2554,3400]]},{name:`Rua Tenente Romualdo`,width:7,heights:[2.2,.4,-.4,-4,-7],points:[[508,816],[1e3,625],[1424,455],[1930,255],[2389,74]]},{name:`Rua Antônio José Costinha`,width:7,heights:[-7,-7.3,-7.5,-7.5,-7],points:[[2389,74],[2700,893],[3018,1729],[3240,2370],[3470,3016]]},{name:`Rua Dona Herculina`,width:9,heights:[2.2,2.2,1.6,-7,-8,-8.5],points:[[1645,3872],[2348,3564],[2682,3420],[3458,3016],[4366,2604],[5e3,2330]]},{name:`Rua Geraldo Magela Belém`,width:7,heights:[-7.5,-8,-8.5],points:[[3071,1866],[3975,1532],[4865,1111]]}],e7=[[950,1377],[2123,2854]],t7=[...[[1500,1660],[1610,1745],[1700,1500],[1760,1720],[1850,1560],[1880,1770],[1960,1590],[2040,1790],[2330,1150],[2150,1600],[2180,1810],[1980,1850],[1864,1336],[2372,1545],[1720,1840]].map((e,t)=>[`fig`,e,1+t*37%10/34]),...[[2290,1080],[2400,1040],[2500,1130],[2585,1125],[2662,1240],[2580,1240],[2733,1536],[2808,1720],[2700,1720],[2917,1906],[2850,1790],[2998,2077],[3063,2245],[3121,2393],[3177,2510],[3223,2630],[3251,2714],[3285,2811],[3304,2939],[3180,3040],[2700,1400]].map((e,t)=>[`round`,e,.9+t*53%10/22]),[`round`,[3150,1590],1.35],[`round`,[3215,1700],1.1],[`round`,[3440,2360],.8],[`palm`,[3290,2130],.8],...[[2420,2660],[2330,2860],[2300,2960],[2440,3060],[2560,3090],[2690,3080],[2800,2990],[2550,2880],[2360,3060],[2500,3180],[2640,3200],[2820,3130]].map((e,t)=>[`round`,e,.85+t*29%10/25]),...[[2420,2400],[2440,2520],[2230,2420],[2715,1950],[1935,1010],[1600,880],[2497,1922],[1080,1250],[2640,1900]].map(e=>[`flower`,e,.9]),[`flower`,[2676,2404],.66],...[[1240,924],[1330,1130],[1060,800],[1160,740],[1290,700],[1350,650],[880,850],[1500,830],[1590,885],[1900,970],[1885,1262]].map((e,t)=>[`round`,e,.75+t*41%10/28]),...[[1745,2145],[1800,2100],[1860,2060],[1904,2039],[1972,1909],[1960,2345],[2030,2290],[2110,2250],[2240,2100],[2280,1990],[2130,1310],[2200,1300],[2090,1270],[1960,1290],[1980,2650]].map((e,t)=>[`palm`,e,.85+t*31%10/24]),...[[900,1650],[1e3,1760],[1100,1870],[1180,1970],[860,1500],[780,1400],[620,1200],[700,1130],[560,1040],[470,960],[640,1480],[800,1880],[980,1950],[700,1720],[500,1300],[470,1650]].map((e,t)=>[`round`,e,1.15+t*23%10/20]),...[[1650,2830],[1880,2900],[1980,2980],[2090,3050],[1240,2010]].map((e,t)=>[`round`,e,.8+t*17%10/24])],n7,r7,i7={},a7={},o7=()=>n7.currentTime;function s7(e,{type:t=`sine`,at:n=0,length:r=.2,volume:i=.2,slide:a=0}={}){let o=n7.createOscillator(),s=n7.createGain(),c=o7()+n;o.type=t,o.frequency.setValueAtTime(e,c),a&&o.frequency.exponentialRampToValueAtTime(a,c+r),s.gain.setValueAtTime(1e-4,c),s.gain.exponentialRampToValueAtTime(i,c+.008),s.gain.exponentialRampToValueAtTime(1e-4,c+r),o.connect(s).connect(r7),o.start(c),o.stop(c+r+.02)}function c7(e,t,n,r=0){let i=n7.createBuffer(1,Math.ceil(n7.sampleRate*e),n7.sampleRate),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=(Math.random()*2-1)*(1-e/a.length)**2;let o=n7.createBufferSource();o.buffer=i;let s=n7.createBiquadFilter();s.type=`bandpass`,s.frequency.value=n;let c=n7.createGain();c.gain.value=t,o.connect(s).connect(c).connect(r7),o.start(o7()+r)}var l7=e=>X([0,1].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length)),u7=[[`kids`,l7(Tx),72,1.5,.7],[`skate`,l7(yx),74,1.5,1.2],[`court`,l7(e5.flat()),58,1.2,1.2],[`water`,X(o5),26,1,1],[`water`,X(y5),30,.7,.7],[`crowd`,l7(wx),60,.55,.55],[`crowd`,X(vx.center),50,.45,.45],[`crowd`,X(C5),40,0,1],[`music`,X([i5.at[0]-60,i5.at[1]-420]),105,0,1.5]],d7={crowd:[.42,.34],birds:[.4,0],night:[0,.7]};async function f7(e){let t=await fetch(`audio/${e}.mp3`);return n7.decodeAudioData(await t.arrayBuffer())}async function p7(e){let t=n7.createGain(),n=n7.createStereoPanner();t.gain.value=0,t.connect(n).connect(r7),i7[e]={gain:t.gain,pan:n.pan};let r=n7.createBufferSource();r.buffer=await f7(e),r.loop=!0,e!==`birds`&&(r.loopStart=.1,r.loopEnd=r.buffer.duration-.3),r.connect(t),r.start(0,Math.random()*r.buffer.duration*.8)}function m7(e,t=1,n=0,r=1){if(!a7[e])return;let i=n7.createBufferSource(),a=n7.createGain(),o=n7.createStereoPanner();i.buffer=a7[e],i.playbackRate.value=r,a.gain.value=t,o.pan.value=n,i.connect(a).connect(o).connect(r7),i.start()}var h7=(e,t)=>Math.random()<.5?e:t,g7={step:()=>{c7(.07,.1,260+Math.random()*90),c7(.03,.03,1900)},pick:()=>{s7(740,{type:`triangle`,length:.12,volume:.12}),s7(1110,{type:`triangle`,at:.07,length:.18,volume:.12})},bell:()=>{m7(`bell`,.5),setTimeout(()=>n7&&m7(`bell`,.4),170)},bark:e=>m7(h7(`bark1`,`bark2`),.9,e,.95+Math.random()*.15),far:()=>m7(h7(`bark1`,`bark2`),.09,Math.random()*1.6-.8,.8+Math.random()*.3),laugh:e=>m7(h7(`laugh1`,`laugh2`),.55,e,.96+Math.random()*.1),trick:e=>m7(`trick`,.8,e),bump:()=>{s7(150,{length:.2,volume:.35,slide:60}),c7(.2,.25,480)},lap:()=>[659,880].forEach((e,t)=>s7(e,{type:`triangle`,at:t*.1,length:.2,volume:.12})),lane:()=>c7(.1,.05,900),finish:()=>[523,659,784,1047].forEach((e,t)=>s7(e,{type:`triangle`,at:t*.12,length:t===3?.7:.2,volume:.15}))},_7=6,v7={muted:localStorage.getItem(`muted`)===`1`,async unlock(){if(n7)return n7.resume();n7=new AudioContext;let e=n7.createDynamicsCompressor();r7=n7.createGain(),r7.gain.value=+!this.muted,r7.connect(e).connect(n7.destination);let t=[`crowd`,`birds`,`skate`,`kids`,`water`,`roll`,`bike`,`court`,`music`,`night`].map(p7),n=[`bell`,`bark1`,`bark2`,`laugh1`,`laugh2`,`trick`].map(async e=>{a7[e]=await f7(e)});for(let{status:e,reason:r}of await Promise.allSettled([...t,...n]))e===`rejected`&&console.warn(`sound unavailable`,r)},hear({x:e,z:t,tx:n,tz:r,dark:i,wheels:a,t:o}){if(!n7||n7.state!==`running`)return;let s={},c={};for(let[e,[t,n]]of Object.entries(d7))s[e]=t+(n-t)*i,c[e]=0;for(let[a,[o,l],u,d,f]of u7){let[p,m]=[o-e,l-t],h=Math.hypot(p,m),g=Math.max(0,1-h/u)**1.6*(d+(f-d)*i);s[a]=(s[a]??0)+g,c[a]=(c[a]??0)+g*((m*n-p*r)/Math.max(h,8))}for(let e of[`roll`,`bike`])s[e]=a[e][0]**1.5*.9,c[e]=s[e]*a[e][1];for(let[e,{gain:t,pan:n}]of Object.entries(i7))t.setTargetAtTime(s[e]??0,n7.currentTime,.12),n.setTargetAtTime(Math.max(-.8,Math.min(.8,(c[e]??0)/Math.max(s[e]??0,.01))),n7.currentTime,.12);o>_7&&(_7=o+9+Math.random()*14,this.play(`far`))},play(e,t=0){n7&&!this.muted&&g7[e](t)},toggle(){return this.muted=!this.muted,localStorage.setItem(`muted`,this.muted?`1`:`0`),r7&&(r7.gain.value=+!this.muted),this.muted},levels:()=>Object.fromEntries(Object.entries(i7).map(([e,{gain:t}])=>[e,t.value])),suspend(){n7?.suspend()},resume(){n7?.resume()}};function y7(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new yo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=b7(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=b7(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function b7(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new to(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var{sin:x7,cos:S7,PI:C7,hypot:w7,min:T7}=Math,E7=9,e9=new yr,t9=new mn,n9=new yi,r9=(e,t,n)=>{let r=x7(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)-.5},i9=class{position=[];normal=[];cell=[];corner(e,t,n){this.position.push(...e),this.normal.push(...t),this.cell.push(...n)}quad(e,t,n,r,i=0,a=0){let o=[[i,n+i,a,r+a],[n+i,i,a,r+a],[n+i,i,r+a,a],[i,n+i,r+a,a]];for(let n of[0,1,2,0,2,3])this.corner(e[n],t,o[n])}build(){let e=new yo;return e.setAttribute(`position`,new to(new Float32Array(this.position),3)),e.setAttribute(`normal`,new to(new Float32Array(this.normal),3)),e.setAttribute(`cell`,new to(new Float32Array(this.cell),4)),e}},a9=class{parts=[];base=new lr;lit=0;count=0;from(e=0,t=0,n=0,r=0){return this.base=new lr().makeRotationY(r).setPosition(e,t,n),this}add(e,t,[n,r,i]=[0,0,0],[a,o,s]=[0,0,0],[c,l,u]=[1,1,1],d=0){let f=e.index?e.toNonIndexed():e;for(let e of Object.keys(f.attributes))[`position`,`normal`,`cell`].includes(e)||f.deleteAttribute(e);let{count:p}=f.getAttribute(`position`);f.getAttribute(`cell`)||f.setAttribute(`cell`,new to(new Float32Array(p*4).fill(E7),4)),f.applyMatrix4(new lr().compose(new L(n,r,i),t9.setFromEuler(e9.set(a,o,s)),new L(c,l,u)).premultiply(this.base)),n9.set(t);let m=new Float32Array(p*3),h=new Float32Array(p*3),g=this.count++*.618%1;for(let e=0;e<p;e++)n9.toArray(m,e*3),h[e*3]=d*(c+l+u)/3,h[e*3+1]=this.lit,h[e*3+2]=g;return f.setAttribute(`tone`,new to(m,3)),f.setAttribute(`form`,new to(h,3)),this.parts.push(f),this}box(e,t,n,r,i,a,o=T7(.035,T7(e,t,n)*.12),s=!1){let c=s?E7:0,l=new i9,u=(r,i,a)=>{let s=[r*e/2,i*t/2,a*n/2],c=this.count*1.7;return[s[0]+r9(r+c,i,a)*o,s[1]+r9(i,a+c,r)*o,s[2]+r9(a,r,i+c)*o]};return l.quad([u(-1,-1,1),u(1,-1,1),u(1,1,1),u(-1,1,1)],[0,0,1],e,t),l.quad([u(1,-1,-1),u(-1,-1,-1),u(-1,1,-1),u(1,1,-1)],[0,0,-1],e,t),l.quad([u(1,-1,1),u(1,-1,-1),u(1,1,-1),u(1,1,1)],[1,0,0],n,t,c),l.quad([u(-1,-1,-1),u(-1,-1,1),u(-1,1,1),u(-1,1,-1)],[-1,0,0],n,t,c),l.quad([u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1)],[0,1,0],e,n,0,c),l.quad([u(-1,-1,-1),u(1,-1,-1),u(1,-1,1),u(-1,-1,1)],[0,-1,0],e,n,0,c),this.add(l.build(),r,i,a)}tube(e,t,n,r,i,a,o=10,[s,c]=[0,0]){let l=new i9,u=o>6,d=(t-e)/n,f=w7(1,d),p=(e,t,n)=>[x7(e/o*C7*2)*t,n,S7(e/o*C7*2)*t],m=e=>[x7(e/o*C7*2)/f,d/f,S7(e/o*C7*2)/f],h=2*x7(C7/o);for(let r=0;r<o;r++){let i=[p(r,t,-n/2),p(r+1,t,-n/2),p(r+1,e,n/2),p(r,e,n/2)];if(u){let e=[m(r),m(r+1),m(r+1),m(r)],t=n*f,a=[[E7,E7,s,c+t],[E7,E7,s,c+t],[E7,E7,s+t,c],[E7,E7,s+t,c]];for(let t of[0,1,2,0,2,3])l.corner(i[t],e[t],a[t])}else{let a=m(r+.5),[o,s]=[t*h,e*h],c=[[0,o,0,n],[o,0,0,n],[s,0,n,0],[0,s,n,0]];for(let e of[0,1,2,0,2,3])l.corner(i[e],a,c[e])}let a=S7(C7/o);if(e>.06)for(let[t,i]of[[[0,n/2,0],e*a],[p(r,e,n/2),0],[p(r+1,e,n/2),0]])l.corner(t,[0,1,0],[i,E7,E7,E7]);if(t>.3)for(let[e,i]of[[[0,-n/2,0],t*a],[p(r+1,t,-n/2),0],[p(r,t,-n/2),0]])l.corner(e,[0,-1,0],[i,E7,E7,E7])}return this.add(l.build(),r,i,a,void 0,u?(e+t)/2:0)}cone(e,t,n,r,i,a=10){return this.tube(0,e,t,n,r,i,a)}ball(e,t,n,r,i=12){return this.add(new gd(e,i,Math.ceil(i*.7)),t,n,[0,0,0],r,e)}pill(e,t,n,r,i,a){return this.add(new dl(e,t,4,10),n,r,i,a,e)}ring(e,t,n,r,i,a=C7*2,o){return this.add(new _d(e,t,6,20,a),n,r,i,o,t)}spun(e,t,n,r,i){return this.add(new pd(e.map(([e,t])=>new I(e,t)),16),t,n,r,i,Math.max(...e.map(([e])=>e)))}panel(e,t,n,r){let[i,a,o]=[e,t,n].map(e=>new L(...e)),s=a.clone().sub(i).cross(o.clone().sub(i)),c=s.length();s.normalize();let l=new i9;return l.corner(e,s.toArray(),[c/a.distanceTo(o),0,0,E7]),l.corner(t,s.toArray(),[0,c/o.distanceTo(i),0,E7]),l.corner(n,s.toArray(),[0,0,c/i.distanceTo(a),E7]),this.add(l.build(),r)}bar(e,t,n,r,i=8,a=n,o){let s=new L(...e),c=new L(...t).sub(s),l=c.length(),u=this.base;return this.base=u.clone().multiply(new lr().compose(s.addScaledVector(c,.5),new mn().setFromUnitVectors(new L(0,1,0),c.normalize()),new L(1,1,1))),this.tube(a,n,l,r,void 0,void 0,o9(i),o),this.base=u,this}pipe(e,t,n,r=t){let i=e.length-1,a=e.slice(1).map((t,n)=>w7(...t.map((t,r)=>t-e[n][r]))),o=a.reduce((e,t)=>e+t),s=0;return e.slice(1).forEach((c,l)=>{this.bar(e[l],c,t+(r-t)*l/i,n,8,t+(r-t)*(l+1)/i,[s,o-s-a[l]+(this.lit<0?E7:0)]),s+=a[l]}),e.slice(1,-1).forEach((e,a)=>this.add(new gd(t+(r-t)*(a+1)/i,8,6),n,e,void 0,void 0,t)),this}quads(e,t){let n=new i9;for(let t of e){let[e,r,i]=t.map(e=>new L(...e)),a=r.sub(e).cross(i.sub(e)).normalize().toArray();for(let e of[0,1,2,0,2,3])n.corner(t[e],a,[E7,E7,E7,E7])}return this.add(n.build(),t)}course(e,t,n){let[r,i]=[new i9,new i9],a=(e,t)=>w7(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=[0];e.slice(1).forEach((t,n)=>o.push(o[n]+a(t[0],e[n][0])));let s=o.at(-1),c=(e,t,n)=>{let[r,i,a]=t.map(e=>new L(...e)),o=i.sub(r).cross(a.sub(r)).normalize().toArray();for(let r of[0,1,2,0,2,3])e.corner(t[r],o,n[r])};e.slice(1).forEach((t,n)=>{let l=e[n],[u,d]=[o[n],o[n+1]],f=a(l[0],l[1]),p=(e,t,n)=>[e,s-e,t,n-t];c(r,[l[0],l[1],t[1],t[0]],[p(u,0,f),p(u,f,f),p(d,f,f),p(d,0,f)]);let[m,h]=[a(l[1],l[2]),a(t[1],t[2])];c(i,[l[1],l[2],t[2],t[1]],[p(u,m,m),p(u,0,m),p(d,0,h),p(d,h,h)]),c(i,[l[0],t[0],t[3],l[3]],[p(u,m,m),p(d,h,h),p(d,0,h),p(u,0,m)])});for(let[t,n]of[[e[0].toReversed(),0],[e.at(-1),1]]){let[r,o]=[a(e.at(-n)[0],e.at(-n)[1]),a(e.at(-n)[1],e.at(-n)[2])];c(i,t,n?[[0,r,o,0],[r,0,o,0],[r,0,0,o],[0,r,0,o]]:[[0,r,0,o],[r,0,0,o],[r,0,o,0],[0,r,o,0]])}return this.add(r.build(),t).add(i.build(),n)}rock(e,t,n,r,i){let a=new gd(e,11,8),o=a.getAttribute(`position`),s=this.count*2.4;for(let t=0;t<o.count;t++){let[n,r,i]=[o.getX(t)/e,o.getY(t)/e,o.getZ(t)/e],a=1+.13*x7(n*2.6+s)+.12*x7(r*3.1+i*2.2+s)+.07*x7(i*5+n*4-s);o.setXYZ(t,n*e*a,r*e*a,i*e*a)}return this.add(a,t,n,i,r,e)}geometry(){let e=y7(this.parts);return this.parts=[],e}mesh({cast:e=!0,receive:t=!0,material:n=vb}={}){let r=new hc(this.geometry(),n);return r.castShadow=e,r.receiveShadow=t,r}},o9=e=>Math.max(7,e),s9=`https://jogo-contagem-placar.samara1380.workers.dev`;function c9(){let e=localStorage.getItem(`player`);if(e)return e;let t=crypto.randomUUID();return localStorage.setItem(`player`,t),t}async function l9(e,t){try{return await(await fetch(s9+e,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t),signal:AbortSignal.timeout(7e3)})).json()}catch{return{error:`offline`}}}var u9=null,d9={get name(){return localStorage.getItem(`nickname`)??``},set name(e){localStorage.setItem(`nickname`,e)},begin(){u9=l9(`/start`,{})},top:()=>l9(`/top`,{player:c9()}),async send(e,t,n){let r=await u9;return r?.run?l9(`/score`,{run:r.run,player:c9(),name:e,metres:t,seconds:n}):{error:`offline`}}},f9=/^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Araguaina|Belem|Santarem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Noronha)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone),p9=(localStorage.getItem(`language`)??(f9?`pt`:navigator.languages.find(e=>/^(pt|en)\b/i.test(e)))??`pt`).toLowerCase().startsWith(`en`),Z=(e,t)=>p9?t:e,m9=`Contagito`,h9=e=>e.toLocaleString(Z(`pt-BR`,`en-US`));if(p9){document.documentElement.lang=`en`;for(let e of document.querySelectorAll(`[data-en]`))e.textContent=e.dataset.en;for(let e of document.querySelectorAll(`[data-en-label]`))e.setAttribute(`aria-label`,e.dataset.enLabel)}var g9=Z({watermelon:`melancia`,apple:`maçã`,cheesebread:`pão de queijo`,juice:`suco`,cake:`bolo`,banana:`banana`},{watermelon:`watermelon`,apple:`apple`,cheesebread:`cheese bread`,juice:`juice`,cake:`cake`,banana:`banana`}),_9=e=>new cx(`food-${e}`,`track`,{scale:260}),{sin:v9,cos:y9,PI:b9}=Math,x9=b9*2,S9={fig:[`#0b4f50`,`#127257`,`#3c9a4a`,`#9ccb3f`],round:[`#136a55`,`#2c9a52`,`#7cc443`,`#cfe64f`],flower:[`#5b2368`,`#a53d9d`,`#e272bd`,`#ffbcd8`],bush:[`#0f6554`,`#218a56`,`#6fbf4a`,`#d3e34c`],gold:[`#7a5a1c`,`#c08a24`,`#f0b832`,`#ffe36a`]},C9=[`M-67 11Q-77 7 -74 -6L-69 -3Q-77 -20 -55 -25L-57 -29Q-46 -42 -28 -40L-30 -44Q-16 -53 -2 -44Q15 -57 39 -40L36 -38Q60 -37 65 -22L59 -21Q81 -15 72 3L66 1Q72 16 51 20Q50 31 31 28Q15 42 -6 31Q-25 40 -33 29Q-50 35 -57 17Q-69 24 -79 12Z`,`M-72 6Q-84 -8 -66 -18Q-70 -36 -46 -34Q-40 -54 -18 -45Q-4 -60 16 -46Q36 -56 48 -37Q70 -36 66 -17Q84 -6 70 10Q72 26 50 26Q40 41 20 32Q2 45 -14 33Q-36 43 -46 27Q-70 28 -72 6Z`,`M-76 -2L-66 -6Q-72 -26 -50 -28L-54 -36Q-34 -50 -20 -42L-16 -52Q8 -58 20 -44L30 -50Q52 -44 52 -30L64 -32Q78 -18 68 -4L78 6Q66 22 52 18Q48 34 28 29L20 38Q2 40 -6 31L-18 38Q-38 36 -40 24L-56 26Q-74 16 -76 -2Z`,`M-78 4L-68 -2Q-76 -16 -58 -22Q-52 -38 -34 -34L-28 -42Q-12 -46 -8 -32L0 -26L6 -36Q22 -50 38 -38Q58 -40 62 -22L74 -20Q82 -6 70 4L74 14Q60 28 44 20Q34 34 16 27L6 36Q-12 38 -18 27Q-36 38 -46 26L-62 26Q-80 18 -78 4Z`,`M-74 12Q-84 0 -68 -8L-72 -14Q-58 -26 -44 -20L-42 -28Q-26 -36 -14 -28Q-10 -50 12 -50L18 -56Q42 -56 46 -40Q66 -40 66 -22L76 -16Q82 0 68 8Q66 26 48 24L42 34Q22 38 14 28Q0 42 -16 32L-26 36Q-46 36 -48 24Q-66 28 -74 12Z`],w9=`M-5 3Q-4 -7 7 -5Q6 2 -5 3M-4 3Q-13 1 -11 -7Q-7 -6 -4 3`,T9=`M0 -5C-7 -21 -19 -7 -8 0C-27 8 -7 19 -4 9C0 27 11 11 7 6C26 8 19 -8 7 -4C14 -23 0 -23 0 -5Z`;function E9([e,t,n,r],i,a,o){let s=yv(a),c=C9.length;for(let n=0;n<9;n++){let r=x9*s();V(y9(r)*(61+s()*8),v9(r)*(33+s()*5)-3,.62+s()*.4,.62+s()*.4,r,()=>H(o?T9:w9,n%2?t:e,2.6))}H(C9[i],e,3.4),xv(1,-5,.93,.83),U(C9[(i+1)%c],t),Sv(),xv(-4+5*s(),-13,.74,.56),U(C9[(i+2)%c],n),Sv(),xv(-14+12*s(),-21,.4,.28),U(C9[(i+3)%c],r),Sv();for(let i=0;i<(o?44:70);i++){let i=x9*s(),a=.35+s()*(o?.62:.74),[c,l]=[y9(i)*64*a,v9(i)*38*a-6],u=-l/38+(s()-.5)*.5,d=u>.62?r:u>.18?n:u>-.3?t:e,f=.4+s()*.7;o?V(c,l,f*.62,f*.62,s()*6,()=>U(T9,d)):V(c,l,f+.25,f,-.75+y9(i)*1.15+s(),()=>U(w9,d))}for(let e=0;e<8;e++){let t=e*.785+s()*.5;V(y9(t)*42,v9(t)*23-2,1,1,t*.5+s()-.5,()=>W(e%2?`M-6 4Q-3 -2 1 -4M-1 6Q2 1 6 -1`:`M-7 2Q-4 -4 0 -5M-3 5Q1 0 4 -2M3 7L8 3`,1.8))}}function eS([e,t,n,r],i){let a=yv(i);H(`M-70 34Q-86 14 -66 2Q-70 -22 -44 -22Q-36 -44 -12 -34Q6 -52 26 -34Q50 -42 56 -18Q80 -16 72 8Q84 24 68 35Q30 42 0 38Q-40 42 -70 34Z`,e,3.6),U(`M-66 16Q-62 -8 -44 -16Q-30 -36 -10 -28Q8 -44 26 -27Q46 -34 52 -12Q70 -8 66 10Q40 2 20 14Q-6 4 -26 18Q-46 8 -66 16Z`,t),U(`M-52 -2Q-44 -16 -28 -18Q-10 -30 4 -26Q22 -36 34 -20Q46 -18 48 -8Q26 -14 12 -4Q-8 -12 -24 0Q-40 -6 -52 -2Z`,n);for(let i=0;i<30;i++){let[i,o]=[a()*120-60,a()*56-30];V(i,o,.5+a()*.7,.5+a()*.5,a()*3-1.5,()=>U(w9,o<-14?r:o<4?n:o<16?t:e))}W(`M-40 24q8 -6 16 0M2 22q9 -6 17 1M34 18q8 -4 14 1`,2)}function tS(e){let[t,n,r]=[[`#14614a`,`#4c9c3c`,`#b9d843`],[`#1a6b45`,`#63a83e`,`#d2e24d`]][e%2];[`M-6 40Q-20 10 -52 -14Q-30 -12 -10 14L-4 40Z`,`M-2 40Q-14 -8 -26 -36Q-6 -14 6 16L8 40Z`,`M2 40Q4 -14 14 -46Q22 -14 16 40Z`,`M8 40Q20 6 46 -26Q36 6 22 40Z`,`M14 40Q30 16 62 4Q42 24 26 40Z`].slice(+(e%3==2)).forEach((e,i)=>H(e,[t,n,r,n,t][i],2.6))}var nS=[[B.paper,B.yellow],[B.pink,B.yellow],[B.yellow,B.orange]];function rS([e,t]){W(`M0 42Q-6 14 2 -10`,5),W(`M0 42Q-6 14 2 -10`,2.4,B.leaf),H(`M-2 26Q-22 24 -28 8Q-8 8 -2 26Z`,B.leaf,2.4),V(2,-20,1.5,1.35,.2,()=>H(T9,e,2.2)),V(2,-20,1,1,0,()=>H(`M-6 0Q-5 -7 1 -6Q8 -5 6 2Q3 8 -3 6Q-7 5 -6 0Z`,t,2))}var iS=[[`M-76 40Q-90 8 -66 -14Q-52 -44 -16 -46Q22 -56 46 -32Q80 -18 78 12Q88 34 70 42Q10 50 -76 40Z`,`M-66 6Q-50 -34 -14 -38Q20 -46 42 -26Q20 -26 6 -14Q-22 -16 -34 2Q-52 -2 -66 6Z`,`M-8 -8L4 8L-4 24M4 8L22 14M44 -18l8 14`],[`M-80 40Q-84 4 -52 -14Q-30 -50 10 -44Q58 -46 70 -8Q90 20 76 40Q0 50 -80 40Z`,`M-60 -2Q-34 -42 8 -36Q44 -38 58 -12Q32 -20 16 -6Q-14 -18 -28 2Q-46 -6 -60 -2Z`,`M20 -2L10 14L18 28M-40 8l12 10M56 0l4 16`],[`M-72 41Q-92 20 -72 -6Q-60 -30 -24 -30Q-4 -52 34 -42Q72 -34 74 0Q92 26 72 41Q10 48 -72 41Z`,`M-64 -4Q-48 -24 -20 -23Q0 -44 32 -35Q54 -30 62 -14Q34 -22 16 -8Q-10 -14 -30 0Q-50 -8 -64 -4Z`,`M-18 2L-6 16M34 -2L28 18L38 30M-50 14l10 8`]],aS=[[`#b0704f`,`#e0a472`],[`#a4644f`,`#d79468`],[`#96605c`,`#cc8f74`]];function oS(e){let[t,n,r]=iS[e],[i,a]=aS[e];H(t,i,3.8,B.ink,`plaster`),U(n,a),U(`M-74 30Q-30 22 0 32Q40 20 78 28L72 41Q0 48 -76 40Z`,py(i,.55)),W(r,2.4),e!==1&&U(`M-44 -20Q-30 -36 -10 -36Q2 -42 10 -36Q-2 -28 -14 -28Q-26 -20 -44 -20Z`,`#86ad3d`)}function sS(e){let[t,n,r]=[[`#176b4a`,`#6db53f`,`#cbe04a`],[`#125c4c`,`#4d9f45`,`#a5cf44`]][e],i=[`M-90 -2`],a=[];for(let e=0;e<13;e++){let t=(e+.5)/13,n=13+28*v9(b9*(.14+t*.8)),r=-86+t*172;i.push(`L${(r+n*.62).toFixed(1)} ${(-n).toFixed(1)}L${(r+11).toFixed(1)} -3`),a.unshift(`L${(r+11).toFixed(1)} 3L${(r+n*.62).toFixed(1)} ${(n*.96).toFixed(1)}L${r.toFixed(1)} 3`)}H(`${i.join(``)}L92 0${a.join(``)}Z`,t,2.4);for(let e=0;e<13;e++){let t=-84+(e+.5)/13*172,i=11+25*v9(b9*(.14+(e+.5)/13*.8));U(`M${t.toFixed(1)} -3L${(t+i*.6).toFixed(1)} ${(-i*.94).toFixed(1)}L${(t+9).toFixed(1)} -3Z`,e%3?n:r),e%2&&U(`M${t.toFixed(1)} 3L${(t+i*.56).toFixed(1)} ${(i*.7).toFixed(1)}L${(t+6).toFixed(1)} 3Z`,n)}W(`M-94 0Q0 -3 90 0`,5.4),W(`M-94 0Q0 -3 90 0`,2.4,r)}var cS=320,lS=6,uS={},dS=C9.length,fS=(()=>{let e=[],t=(t,n,r=176,i=116)=>{uS[t]=e.length,e.push([n,r,i])};for(let e of[`fig`,`round`,`flower`])for(let n=0;n<dS;n++)t(`${e}${n}`,()=>E9(S9[e],n,40+n*7+e.length,e===`flower`));for(let e=0;e<2;e++)t(`bush${e}`,()=>eS(S9.bush,9+e));t(`bush2`,()=>eS(S9.gold,31));for(let e=0;e<3;e++)t(`stone${e}`,()=>oS(e));for(let e=0;e<3;e++)t(`tuft${e}`,()=>tS(e),136,96);nS.forEach((e,n)=>t(`flower-${n}`,()=>rS(e),100,100));let n=Math.ceil(e.length/lS),r=_v(lS*cS,n*cS),i=r.getContext(`2d`);return e.forEach(([e,t,n],r)=>vv(i,i=>{i.translate((r%lS+.5)*cS,(Math.floor(r/lS)+.5)*cS),i.scale(308/t,308/n),e()})),{map:Eb(r,{anisotropy:4}),rows:n}})(),pS=e=>{let t=uS[e];return[t%lS/lS,1-(Math.floor(t/lS)+1)/fS.rows,1/lS,1/fS.rows]},mS=function(){let e=new yo,t=[0,0,.8],n=[];for(let[e,n]of[[.55,.62],[1,0]])for(let r=0;r<8;r++){let i=r/8*x9,[a,o]=[y9(i),v9(i)],s=e===1?1/Math.max(Math.abs(a),Math.abs(o)):e;t.push(a*s,o*s,n)}for(let e=0;e<8;e++){let t=(e+1)%8;n.push(0,1+e,1+t,1+e,9+e,9+t,1+e,9+t,1+t)}return e.setAttribute(`position`,new to(new Float32Array(t),3)),e.setIndex(n),e}(),hS=(()=>{let e=new yo;return e.setAttribute(`position`,new to(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e})(),gS=class{list=[];put(e,t,n,r,{upright:i=0,flip:a=!1,swell:o=1,tone:s=1}={}){return this.list.push([t,n,r,pS(e),i,a?-1:1,o,s]),this}mesh({cast:e=!0,round:t=!0}={}){let n=t?mS:hS,r=new fp;r.setAttribute(`position`,n.getAttribute(`position`)),r.setIndex(n.getIndex()),r.instanceCount=this.list.length;let i=(e,t,n)=>{let i=new Float32Array(this.list.length*t);this.list.forEach((e,r)=>i.set(n(e),r*t)),r.setAttribute(e,new vc(i,t))};i(`spot`,3,e=>e[0]),i(`size`,2,e=>[e[1],e[2]]),i(`frame`,4,e=>e[3]),i(`trait`,4,e=>e.slice(4)),r.boundingSphere=new co().setFromPoints(this.list.map(e=>new L(...e[0]))),r.boundingSphere.radius+=Math.max(...this.list.map(e=>e[1]+e[2]));let a=new hc(r,_S);return a.customDepthMaterial=vS,a.castShadow=e,a.receiveShadow=!0,a}},_S=(e=>_b({uniforms:{map:{value:e},uSunAt:fb.uSun},alphaToCoverage:!0,side:2,vertex:bb(!0).replace(`attribute vec3 spot;`,`uniform vec3 uSunAt;
attribute vec3 spot;`),fragment:`
    ${mb}
    uniform sampler2D map; varying vec2 vUv; varying vec4 vTrait;
    ${pb}
    void main() {
      vec4 p = texture2D(map, vUv);
      p.a = (p.a - .5) / max(fwidth(p.a), 1e-3) + .5;
      if (p.a <= 0.) discard;
      float sun = mix(.45, 1., getShadowMask());
      gl_FragColor = vec4(haze(under(p.rgb * vTrait.w, sun, .5)), min(1., p.a));
      ${gb}
    }`}))(fS.map),vS=(e=>new Td({uniforms:{map:{value:e}},side:2,vertexShader:bb(!1),fragmentShader:`uniform sampler2D map; varying vec2 vUv; varying vec4 vTrait; void main() { if (texture2D(map, vUv).a < .5) discard; gl_FragColor = vec4(1.); }`}))(fS.map),yS=yb((()=>{let e=_v(1024,512);for(let t=0;t<2;t++)vv(e.getContext(`2d`),e=>{e.translate(512,128+t*256),e.scale(5.2,2.75),sS(t)});return Eb(e)})(),{shaded:!1}),bS={fig:[[[0,8.6,0,3.1],[2.6,7.8,.5,2.3],[-2.4,7.9,1,2.4],[.4,7.7,2.7,2.3],[-.4,7.8,-2.6,2.4],[1.6,9.6,-1,2],[-1.5,9.5,.6,1.9]],[[0,8.3,0,2.6],[3.3,7.5,.4,2.1],[-3.2,7.7,.8,2.2],[.9,7.6,3,2.1],[-.6,7.7,-3,2.2],[1.9,9,-.9,1.8],[-1.9,9.1,.5,1.8]],[[.5,9,0,2.7],[2.8,7.6,.5,2.2],[-2.1,7.3,1,2],[.4,7.4,2.7,2.1],[-.4,7.6,-2.7,2.2],[1.3,10.4,-.5,1.7],[-2.8,8.7,-.4,1.5]]],round:[[[0,6.2,0,2.2],[1.5,5.4,.4,1.5],[-1.4,5.5,-.5,1.6],[.1,5.3,1.5,1.4],[.2,5.4,-1.5,1.4]],[[0,6.7,0,1.8],[1,5.5,.5,1.6],[-1.1,5.3,-.4,1.5],[.2,5,1.3,1.3],[.2,5.2,-1.3,1.3],[-.4,7.8,.1,1.2]],[[1.2,6,.3,1.7],[-1.4,5.8,-.4,1.5],[-.1,5.1,1.3,1.2],[.1,5.2,-1.4,1.3],[.2,6.9,0,1.4],[2.3,5,.3,1]]],flower:[[[0,4.6,0,.95],[1,4.1,.3,.8],[-1,4.2,-.2,.85],[.1,3.7,1.1,.75],[-.1,3.8,-1,.75],[1.6,3.3,.2,.6],[-1.7,3.4,.1,.65]],[[.5,4.8,0,.85],[1.4,4,.2,.85],[-.6,4.1,.1,.8],[-1.6,3.8,-.3,.7],[.3,3.5,1.1,.7],[.4,3.6,-1,.7],[-.9,3.1,.7,.5]],[[-.4,4.4,0,.9],[.7,4.5,-.2,.75],[1.5,3.6,.3,.75],[-1.5,3.7,.2,.8],[0,3.6,1,.75],[-.2,3.7,-1.1,.7],[.8,3.1,.8,.5]]]},[xS,SS]=[`#8b4f45`,`#7a4450`],CS={fig(e){e.pipe([[0,-.2,0],[.12,1.1,.05],[-.06,2.6,0]],.72,SS,.44);for(let t=0;t<5;t++)e.pipe([[0,2.3,0],[v9(t*1.26)*1.1,4.2+t%2*.3,y9(t*1.26)*1.1],[v9(t*1.26)*2.3,6.8,y9(t*1.26)*2.3]],.3,SS,.12);for(let t=0;t<5;t++)e.bar([v9(t*1.3)*.4,.45,y9(t*1.3)*.4],[v9(t*1.3)*1.1,-.08,y9(t*1.3)*1.1],.2,SS,7,.06)},round(e,t){e.pipe([[0,-.1,0],[.07,1.2,0],[-.05,2.5,0],[0,3.6,0],[.04,5,0]],.27*t,xS,.1*t),e.pipe([[-.04,2.5,0],[.7,3.4,.2],[1.2,4.7,.3]],.12,xS,.05).pipe([[-.04,2.7,0],[-.5,3.6,-.3],[-1,4.8,-.5]],.12,xS,.05)},flower(e){e.pipe([[0,-.1,0],[.18,1.3,.1],[.5,2.8,.2]],.15,xS,.08).pipe([[0,-.1,0],[-.4,1.4,-.05],[-.6,2.8,-.2]],.14,xS,.07).pipe([[0,-.1,0],[.05,1.5,.4],[0,2.8,.6]],.11,xS,.05);for(let[t,n,r]of[[1.5,3.7,.2],[.2,4.3,0],[.2,3.6,-.9]])e.bar([.5,2.75,.2],[t,n,r],.06,xS,7,.03);e.bar([-.6,2.75,-.2],[-1.5,3.6,0],.06,xS,7,.03).bar([-.6,2.75,-.2],[-.5,4.1,0],.055,xS,7,.03).bar([0,2.75,.6],[.1,3.6,1.1],.05,xS,7,.03)},palm(e){e.pipe(Array.from({length:7},(e,t)=>[v9(t*.35)*.1,t,0]),.21,`#a06a4c`,.15);for(let t=1;t<12;t++)e.ring(.19-t*.004,.022,`#70413f`,[v9(t*.19)*.1,t*.52,0],[b9/2+.1,0,0])}},wS=[-1.17,0,1.17],TS=1600,ES=new Sl(gx.map(e=>{let[t,n]=X(e);return new L(t,0,n)}),!0,`centripetal`);ES.arcLengthDivisions=4e3;var eC=ES.getLength(),tC=ES.getSpacedPoints(TS),nC=tC.filter((e,t)=>t%16==0).map(e=>[e.x,e.z]);function rC(e){let t=(e%eC+eC)%eC/eC*TS,n=Math.floor(t)%TS,r=t-Math.floor(t),i=tC[n],a=tC[n+1],o=tC[(n-6+TS)%TS],s=tC[(n+7)%TS],c=s.x-o.x,l=s.z-o.z,u=Math.hypot(c,l);return{x:i.x+(a.x-i.x)*r,z:i.z+(a.z-i.z)*r,tx:c/u,tz:l/u}}function iC(e,t,n,r=0){let i=rC(t);e.position.x=i.x-i.tz*n,e.position.z=i.z+i.tx*n,e.rotation.y=Math.atan2(i.tx,i.tz)+r}function aC(e,t){let n=1/0;for(let r=0;r<TS;r+=4){let i=(tC[r].x-e)**2+(tC[r].z-t)**2;i<n&&(n=i)}return Math.sqrt(n)}var oC=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},[sC,cC]=e7.map(X),lC=Math.hypot(cC[0]-sC[0],cC[1]-sC[1]),uC=[(cC[1]-sC[1])/lC,-(cC[0]-sC[0])/lC],dC=(e,t)=>(e-sC[0])*uC[0]+(t-sC[1])*uC[1],[fC,pC]=X(w5.entrance),mC=(e,t)=>{let n=Math.abs((e-fC)*.598+(t-pC)*.802),r=(e-fC)*.802-(t-pC)*.598;return+(n<7.6&&r>3)};function hC(e){let t=e.map(([e,t,n=1])=>[...X([e,t]),n]);return(e,n)=>{let r=1/0,i=1,a=!1;return t.forEach(([o,s,c],l)=>{let[u,d,f]=t[(l+1)%t.length];s>n!=d>n&&e<(u-o)*(n-s)/(d-s)+o&&(a=!a);let p=Math.min(1,Math.max(0,((e-o)*(u-o)+(n-s)*(d-s))/((u-o)**2+(d-s)**2))),m=Math.hypot(o+(u-o)*p-e,s+(d-s)*p-n);m<r&&(r=m,i=c+(f-c)*p)}),(a?r:-r)/i}}var gC=e=>.6*Math.min(1,Math.max(0,e))+.4*oC(0,1,e),_C=hC(l5),vC=hC(u5),yC=hC(f5.outline),bC=hC(a5),xC=t5.map(e=>hC(e.map(([e,t])=>[e,t,2.5]))),[SC,CC]=c5.between.map(e=>X([0,e])[1]),wC=e=>c5.north+(c5.south-c5.north)*oC(SC,CC,e),TC=E5.map(({points:e,heights:t})=>e.map((e,n)=>[...X(e),t[n]])),[EC,ew]=[X(g5.top),X(g5.foot)],tw=Math.hypot(ew[0]-EC[0],ew[1]-EC[1]);function nw(e,t,n=0){let[r,i]=[(ew[0]-EC[0])/tw,(ew[1]-EC[1])/tw],a=(e-EC[0])*r+(t-EC[1])*i;return a<-n||a>tw+n||Math.abs((e-EC[0])*i-(t-EC[1])*r)>g5.width/2+n?null:g5.from+(g5.to-g5.from)*Math.min(1,Math.max(0,a/tw))}var rw=hC(yx),[iw,aw]=X([1200,1140]),ow=(e,t)=>Math.max(0,(iw-e)*.186-Math.max(0,t-aw)*.435);function sw(e,t){let n=dC(e,t),r=2.2*(1-oC(7.7,13,n))+2.2*oC(-7,-21,n)*(1-mC(e,t)),i=Math.max(r,f5.height*gC(yC(e,t)))*oC(3.75,7.25,aC(e,t)),a=i+(wC(t)-i)*gC(_C(e,t)),o=a+(function(e,t){let n=0,r=0;for(let i of TC){let a=1/0,o=0;for(let n=0;n+1<i.length;n++){let[r,s,c]=i[n],[l,u,d]=i[n+1],f=Math.min(1,Math.max(0,((e-r)*(l-r)+(t-s)*(u-s))/((l-r)**2+(u-s)**2))),p=(r+(l-r)*f-e)**2+(s+(u-s)*f-t)**2;p<a&&(a=p,o=c+(d-c)*f)}let s=1/(Math.max(0,a-25)+4)**2;n+=o*s,r+=s}return n/r}(e,t)-a)*gC(-vC(e,t))-.7*oC(0,1.4,bC(e,t)),s=Math.max(...xC.map(n=>oC(-1,0,n(e,t)))),c=o+(c5.north-o)*s;if(e<iw&&t<aw+9){let n=rw(e,t),r=ow(e,t);if(n>-1.2)return r-.05;if(n>-6)return c+(r-c)*oC(-6,-1.2,n)}let l=nw(e,t,.9);return l===null?c:Math.min(c,l-.1)}var cw=new Sl(bx.map(e=>new L(X(e)[0],0,X(e)[1])),!0).getSpacedPoints(56).slice(0,-1).map(e=>[e.x,e.z]),lw=hC(cw.map(([e,t])=>[e/hx(1)+1900,t/hx(1)+1900]));function uw(e,t,n){let r=Math.sqrt(1-Math.max(0,1-n/xx.radius)**2),[[i,a],[o,s]]=[xx.near,xx.far],c=a+(s-a)*(e/hx(1)+1900-i)/(o-i);return ow(e,t)-c*r}function dw(e,t){let n=rC(e);return[n.x-n.tz*t,n.z+n.tx*t]}var fw=Array.from({length:330},(e,t)=>{let n=187+t*.5;return{s:n,...rC(n)}});function pw({top:e,foot:t,width:n,from:r,to:i,landing:a=0}){let[o,s]=[X(e),X(t)],c=Math.hypot(s[0]-o[0],s[1]-o[1]),l=Math.round((r-i)/.175),[u,d]=[(s[0]-o[0])/c,(s[1]-o[1])/c];return{a:[o[0]+u*a,o[1]+d*a],long:c-a,ux:u,uz:d,width:n,from:r,to:i,count:l,tread:(c-a)/(l-1),rise:(r-i)/l}}var mw=Object.values(p5).map(pw);function hw(e,t){for(let{a:n,long:r,ux:i,uz:a,width:o,from:s,count:c,tread:l,rise:u}of mw){let d=(e-n[0])*i+(t-n[1])*a;if(!(d<0||d>=r||Math.abs((e-n[0])*a-(t-n[1])*i)>o/2))return s-u*(Math.min(c-2,Math.floor(d/l))+1)}let n=lw(e,t);if(n>0)return uw(e,t,n);let r=nw(e,t);if(r!==null)return r;if(aC(e,t)>9)return null;let{s:i,lateral:a}=function(e,t){let n=1/0,r;for(let i of fw){let a=(i.x-e)**2+(i.z-t)**2;a<n&&(n=a,r=i)}return{s:r.s+(e-r.x)*r.tx+(t-r.z)*r.tz,lateral:(t-r.z)*r.tx-(e-r.x)*r.tz}}(e,t);if(a<0)return null;if(m5.some(e=>i>=e.from&&i<=e.to&&a>=e.inner&&a<e.outer))return 0;let o=Math.floor((a-h5.inner)/h5.tread);return o>=0&&o<h5.tiers&&h5.stretches.some(([e,t])=>i>=e&&i<=t)?-h5.rise*(o+1):null}var gw=(e,t)=>hw(e,t)??sw(e,t),_w=[400,250],vw=[3600,3450],yw=`#e6cba6`,bw={4019571:`#2f6fa8`,9257528:`#d6533f`,5521790:`#8054a4`,0xb9ad52:`#c9c23c`},xw=function(){let e=document.createElement(`canvas`);e.width=e.height=2048;let t=e.getContext(`2d`),n=2048/(vw[0]-_w[0]);t.setTransform(n,0,0,n,-_w[0]*n,-_w[1]*n);let r=(e,n,r,i)=>{t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),n&&(t.fillStyle=n,t.fill()),r&&(t.strokeStyle=r,t.lineWidth=i,t.stroke())},i=(e,n,r)=>{t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.strokeStyle=n,t.lineWidth=r,t.stroke()},a=(e,n,r,i)=>{t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fillStyle=i,t.fill()},o=7,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;t.lineJoin=t.lineCap=`round`,t.fillStyle=`#d9b48c`,t.fillRect(_w[0],_w[1],3200,3200),r(_x,`#8cbd3f`),t.save(),t.clip();for(let e=0;e<900;e++)a(500+s()*2900,400+s()*3e3,8+s()*34,[`#78ad3b`,`#9bc944`,`#aad24a`,`#6fa53d`][e%4]);t.restore(),r(_x,null,`#ecd0a2`,44),r(T5,`#8cbd3f`),r([[2880,1960],[2960,1930],[3330,2900],[3200,3010],[2920,3040],[2590,2090]],`#e6bd8d`),r(wx,`#e09468`),t.save(),r(wx),t.clip();for(let e=-8;e<14;e++)i([[1700+e*90,2560],[1700+e*90-520,1900]],`rgba(117,49,66,.42)`,4);for(let e of[0,62,124])i([[1880+e,2200-e*.85],[2110+e,2470-e*.85]],`#ffd36b`,9);t.restore();let c=(e,t,n,i,a)=>{let o=n=>Array.from({length:24},(r,i)=>dw(e+(t-e)*i/23,n).map(e=>e/hx(1)+1900));r([...o(n),...o(i).reverse()],a)};c(243,329,1.9,8.6,`#6fa53d`),r(s5,`#e2a273`),t.save(),r(s5),t.clip();for(let e=0;e<34;e++)i([[2300+e*17,1240],[2130+e*17,1900]],e%5?`rgba(150,66,60,.3)`:`rgba(255,232,190,.75)`,e%5?2.5:5);for(let e=0;e<40;e++)i([[2200,1290+e*16],[2800,1445+e*16]],`rgba(150,66,60,.26)`,2.5);t.restore(),r(r5,`#cf7a63`),r(n5,`#efd3a4`),r([[2250,2330],[2325,2330],[2330,2660],[2250,2660]],`#f1d5a8`),r([[2130,2380],[2185,2370],[2190,2700],[2120,2720]],`#f3dbb2`),r(Tx,`#f4cb7f`),Ex.forEach(({at:[e,t],radius:n,color:r})=>a(e,t,n,bw[r]??`#7a4d92`)),r(yx,`#eac7a2`);let{center:l,radius:u}=vx;a(l[0],l[1],u+62,`#f0d2a0`);for(let e=-5;e<6;e++)i([[l[0]+e*40-130,l[1]-150],[l[0]+e*40+130,l[1]+150]],`rgba(166,43,49,.28)`,3);r([[1530,1185],[1580,1160],[1610,1240],[1720,1390],[1650,1450],[1490,1260]],`#dda377`),a(...i5.at,i5.yard,`#efcf9f`),r([[1680,800],[2190,1010],[2170,1060],[1650,850]],`#d9705a`),t5.forEach(e=>{r(e,`#2fa38f`,`#fff6d9`,5),i([[(e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2],[(e[2][0]+e[3][0])/2,(e[2][1]+e[3][1])/2]],`#fff6d9`,4)}),r([[1400,530],[1545,470],[1520,610],[1490,660],[1420,640]],`#efcf9f`),i([[1650,830],[1330,800],[1130,850]],`#efcf9f`,28),r(a5.map(([e,t])=>[e+(e-o5[0])*.3,t+(t-o5[1])*.3]),`#a8784f`),i([[C5[0]-200,C5[1]-254],[C5[0]+60,C5[1]+74]],`#e8c79c`,46),i([g5.foot,[1880,1e3],i5.at],`#efcf9f`,70),v5.forEach((e,t)=>i(e,t===1?`#fff1be`:`#e2a273`,36)),m5.forEach(({from:e,to:t,inner:n,outer:r})=>c(e,t,n,r+.3,yw)),h5.stretches.forEach(([e,t])=>c(e,t,h5.inner,h5.inner+h5.tread*h5.tiers+.2,yw)),t.lineCap=`butt`,i([g5.top,g5.foot],`#427e41`,154),i([g5.top,g5.foot],yw,(g5.width+.5)/hx(1)),Object.values(p5).forEach(({top:e,foot:t,width:n})=>i([e,t],yw,(n+.8)/hx(1))),t.lineCap=`round`,e5.forEach(e=>{let n=(t,n)=>[0,1].map(r=>(e[0][r]*(1-t)+e[1][r]*t)*(1-n)+(e[3][r]*(1-t)+e[2][r]*t)*n);r(e,`#23a08c`),r([n(.05,.06),n(.95,.06),n(.95,.94),n(.05,.94)],null,`#fff6d9`,6),r([n(.2,.27),n(.8,.27),n(.8,.73),n(.2,.73)],`#e2714f`,`#fff6d9`,5),i([n(.5,.06),n(.5,.94)],`#fff6d9`,5);let[a,o]=n(.5,.5);t.beginPath(),t.arc(a,o,38,0,Math.PI*2),t.stroke();for(let e of[.05,.95]){let t=Array.from({length:13},(t,r)=>n(e+(e<.5?1:-1)*Math.sin(r/12*Math.PI)*.17,.2+r/12*.6));i(t,`#fff6d9`,5)}}),E5.forEach(({points:e,width:t})=>i(e,`#e6c39a`,(t+4)/hx(1)));for(let[e,[t,n],r]of t7)if(e===`flower`)for(let e=0;e<46;e++){let[i,o]=[s()*6.3,8+s()*34*r];a(t+Math.cos(i)*o,n+Math.sin(i)*o,.7+s()*1.3,e%3?`#e272bd`:`#ffbcd8`)}E5.forEach(({points:e,width:t})=>i(e,`#6a5578`,t/hx(1))),t.setLineDash([40,50]),E5.filter(({width:e})=>e>8).forEach(({points:e})=>i(e,`#ffcf32`,3)),t.setLineDash([]);for(let e=0;e<6;e++){let[t,n]=[1476+e*13,2080+e*-10];i([[t,n],[t+42,n+54]],`#fff6d9`,7)}return r([[1450,2500],[1640,2350],[1700,2425],[1510,2580]],`#dcb68e`),e}(),Sw;function Cw(e,t){Sw??=xw.getContext(`2d`).getImageData(0,0,xw.width,xw.height).data;let[n,r]=[[e,_w[0]],[t,_w[1]]].map(([e,t])=>Math.min(xw.width-1,Math.max(0,Math.round((e/hx(1)+1900-t)/(vw[0]-_w[0])*xw.width)))),i=(r*xw.width+n)*4;return Sw.subarray(i,i+3)}var ww=(e,t)=>{let[n,r,i]=Cw(e,t);return r>n*1.12&&r>i*1.5},[Tw,Ew]=X(_w),[eT,tT]=X(vw),nT=new Float32Array(181**2);for(let e=0;e<nT.length;e++){let t=Tw+e%181/180*(eT-Tw),n=Ew+Math.floor(e/181)/180*(tT-Ew),r=t<Tw+1||t>eT-1||n<Ew+1||n>tT-1;nT[e]=r?-9.6:lw(t,n)>-1?-2.8:sw(t,n)-.03*(1-oC(1.5,3.5,aC(t,n)))}function rT(e,t){let[n,r]=[(e-Tw)/(eT-Tw)*180,(t-Ew)/(tT-Ew)*180],[i,a]=[n,r].map(e=>Math.min(179,Math.max(0,Math.floor(e)))),[o,s]=[n-i,r-a],c=(e,t)=>nT[(a+t)*181+i+e];return o+s<1?c(0,0)+(c(1,0)-c(0,0))*o+(c(0,1)-c(0,0))*s:c(1,1)+(c(0,1)-c(1,1))*(1-o)+(c(1,0)-c(1,1))*(1-s)}var iT=(e,t)=>e.map(([n,r],i)=>{let[a,o]=[e[Math.max(0,i-1)],e[Math.min(e.length-1,i+1)]],s=Math.hypot(o[0]-a[0],o[1]-a[1]);return[n-(o[1]-a[1])/s*t,r+(o[0]-a[0])/s*t]}),aT=(e,t)=>iT([e.at(-1),...e,e[0]],t).slice(1,-1),oT=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),sT=Math.PI*2,cT=`#a9b4c4`;function lT(e){let t=new cx(`cyclist${e%5}`,`ride`);return{root:t,ride:(e,n,r,i,a=1)=>{t.lean=oT(t.lean,i*.16,8,n),t.show(`ride`,r*8*a/sT)}}}function uT(e){let t=new cx(`skater${e%5}`,`ride`,{scale:150});return{root:t,ride:e=>t.show(`ride`,e/sT)}}function dT(e){let t=e.strollers?.find(t=>Math.abs(t.s-e.s)<6);return t?-Math.sign(t.x)||1:0}var fT={bike({lane:e=1,to:t=e,look:n=0}){let{root:r,ride:i}=lT(n);return r.close=0,{root:r,box:[.3,.6],says:Z([`Foi maaal!`,`Sem freio!`,`Opa, opa, opa!`],[`My baaad!`,`No brakes!`,`Whoa, whoa, whoa!`]),update(n,a,o,s,c){n.s-=3.6*a;let l=s/(c+3.6);l<2.4&&!n.rang&&(n.rang=!0,n.play(`bell`));let u=n.x,d=dT(n);d&&(n.fixed=wS[d+1]),n.x=oT(n.x,n.fixed??wS[l<1.9?t:e],3.4,a),i(n,a,o,(n.x-u)/a),iC(r,n.s,n.x,Math.PI)},start:t=>{t.x=wS[e]}}},passer({look:e=0}){let{root:t,ride:n}=lT(e);return t.close=4,t.visible=!1,{root:t,box:[.3,.6],says:Z([`Tô passando!`,`Sai da frente!`,`Perdeu, ${m9}!`],[`Coming through!`,`Out of the way!`,`Too slow, ${m9}!`]),update(e,r,i,a,o,s){let c=e.s-a;if(!e.out){if(e.at-c>o*2.6+10)return;e.out=!0,t.visible=!0,e.s=c-6.5,e.lane=s>.3?0:s<-.3?2:e.at%2?0:2,e.x=wS[e.lane],e.play(`bell`)}e.s-c>9&&(e.cut=!0),e.pace=oT(e.pace??o+9,e.cut?o*.42:o+9,2.4,r),e.s+=e.pace*r;let l=e.x;e.x=oT(e.x,e.cut?0:wS[e.lane],3.6,r),n(e,r,i,(l-e.x)/r,e.cut?.7:1.7),iC(t,e.s,e.x)}}},crosser({from:e=1,look:t=0}){let{root:n,ride:r}=lT(t);return n.close=2,{root:n,box:[.62,.32],says:Z([`Atalho!`,`Nem vi a pista!`,`Uai, tinha gente?`],[`Shortcut!`,`This is a track?`,`Oh, was someone there?`]),start:t=>{t.x=e*7},update(t,i,a,o,s){!t.going&&o/Math.max(s,4)<2.15&&(t.going=!0,t.play(`bell`)),t.going&&Math.abs(t.x)<9&&(t.x-=e*3.4*i),r(t,i,a,0,+!!t.going),iC(n,t.s,t.x,e*Math.PI/2)}}},skate({phase:e=0,look:t=0}){let{root:n,ride:r}=uT(t);return{root:n,box:[.4,.4],says:Z([`Licencinha!`,`Quase!`,`Olha a manobra!`],[`Excuse me!`,`Almost!`,`Watch this trick!`]),update(t,i,a){t.s+=3*i;let o=(a-t.born)*1.15+e,s=dT(t);t.side=s||t.side,t.aside=oT(t.aside??0,+!!s,3,i),t.x=Math.sin(o)*1.2*(1-t.aside)+(t.side??0)*1.2*t.aside,r(o),iC(n,t.s,t.x,-Math.cos(o)*.55)}}},ollie({lane:e=1,look:t=0}){let{root:n,ride:r}=uT(t);return{root:n,box:[.36,.45],says:Z([`Quebrou minha manobra!`,`Ô, ${m9}!`,`Quase acertei!`],[`You ruined my trick!`,`Hey, ${m9}!`,`I nearly had it!`]),start:t=>{t.x=wS[e]},update(e,t,i){e.s-=2.6*t;let a=dT(e);a&&(e.x=oT(e.x,wS[a+1],3.4,t));let o=(i-e.born)*.9%1;r(1.57+Math.sin(i*2)*.3),iC(n,e.s,e.x,Math.PI),n.position.y=n.air=o<.45?Math.sin(o/.45*Math.PI)*.55:0,n.rotation.x=o<.45?-Math.sin(o/.45*Math.PI*2)*.3:0}}},dog({from:e=-1,stop:t=0,look:n=0}){let r=new cx(`dog${n%2}`,`sit`);return{root:r,box:[.42,.3],says:Z([`Au!`,`Au, au!`,`Rrrf?`],[`Woof!`,`Woof, woof!`,`Rrrf?`]),start:t=>{t.x=e*3.4},update(n,i,a,o,s){let c=o/Math.max(s,4);!n.going&&c<3.1&&(n.going=!0,n.play(`bark`));let l=n.pause>1.5&&o<-1?-e*3.6:wS[t+1],u=n.going&&Math.abs(l-n.x)>.06;u?n.x+=Math.sign(l-n.x)*Math.min(2.7*i,Math.abs(l-n.x)):n.going&&(n.pause=(n.pause??0)+i),iC(r,n.s,n.x,(u?Math.sign(l-n.x):-e)*-Math.PI/2),r.show(u?`trot`:n.going?`scratch`:`sit`,u?a*13/sT:a*1.6)}}},ball({from:e=1,look:t=0}){let n=new cx(`ball${t%3}`,`stand`),r=new cx(`ball-${t%3}`,`roll`);return n.close=2,{root:n,extra:r,box:[.36,.34],says:Z([`Minha bola!`,`Pega, pega!`,`Desculpa, tia!`],[`My ball!`,`Get it, get it!`,`Sorry!`]),start:t=>{t.x=e*4.2},update(t,i,a,o,s){!t.going&&o/Math.max(s,4)<2.5&&(t.going=!0),t.going&&Math.abs(t.x)<5&&(t.x-=e*2.35*i),iC(n,t.s,t.x,e*Math.PI/2),iC(r,t.s+.15,t.x-e*(.95+Math.sin(a*5)*.12)),r.position.y=r.air=.17+Math.abs(Math.sin(a*7))*.1,r.show(`roll`,a*9/sT),n.show(t.going?`run`:`stand`,a*13/sT)}}},toddler({path:e=[0,1,2,1],look:t=0}){let n=new cx(`tot${t%3}`,`dither`);return{root:n,box:[.3,.3],says:Z([`Hihihi!`,`Não me pega!`,`De novo!`],[`Hee hee hee!`,`Can't catch me!`,`Again!`]),start:t=>{t.x=wS[e[0]]},update(t,r,i,a,o){a/Math.max(o,4)>1.05&&(t.goal=wS[e[Math.floor((i-t.born)/1.15)%e.length]]);let s=t.goal??t.x,c=Math.abs(s-t.x)>.05;c&&(t.x+=Math.sign(s-t.x)*Math.min(2*r,Math.abs(s-t.x))),t.turn=oT(t.turn??Math.PI,c?Math.sign(s-t.x)*-Math.PI/2:Math.PI,9,r),iC(n,t.s,t.x,t.turn),n.show(c?`toddle`:`dither`,i*14/sT)}}},baby({from:e=-1}){let t=new cx(`baby`,`firstSteps`),n=new cx(`mother`,`openArms`);return t.close=n.close=2,{root:t,extra:n,box:[.34,.32],gentle:!0,says:Z([`Opa! Bebê na pista!`,`Devagar, neném!`],[`Whoa! Baby on the track!`,`Slow down, little one!`]),start:t=>{t.x=e*.75},update(r,i,a){let o=(a-r.born)%4.2>3;!o&&Math.abs(r.x)<1.5&&(r.x-=e*.28*i),iC(t,r.s,r.x,e*Math.PI/2),t.show(o?`plop`:`firstSteps`,o?a*1.6:a*8/sT),iC(n,r.s,-e*2.75,-e*Math.PI/2),n.show(`openArms`,a*5/sT)}}},popcorn({side:e=1}){let t=new fi,n=new a9;n.box(.82,.62,1.4,B.red,[0,.74,0]).box(.86,.06,1.46,B.paper,[0,1.06,0]).box(.7,.02,1.2,B.yellow,[0,1.12,0]);for(let e of[-.45,0,.45])n.box(.84,.44,.2,B.paper,[0,.74,e]);for(let[e,t]of[[-.38,-.66],[.38,-.66],[-.38,.66],[.38,.66]])n.bar([e,1.05,t],[e,1.69,t],.025,B.yellow);n.box(.9,.1,1.48,B.red,[0,1.72,0]);for(let e=0;e<46;e++)n.ball(.08,e%5?B.paper:B.yellow,[Math.sin(e*2.4)*.3,1.14+e%4*.05+(1-Math.abs(Math.cos(e*1.7)))*.14,Math.cos(e*1.7)*.54],void 0,7);for(let e of[-.46,.46]){n.ring(.31,.035,B.ink,[e,.33,.25],[0,Math.PI/2,0]).tube(.07,.07,.08,B.yellow,[e,.33,.25],[0,0,Math.PI/2]);for(let t=0;t<3;t++)n.bar([e,.33+Math.sin(t*1.05)*.3,.25+Math.cos(t*1.05)*.3],[e,.33-Math.sin(t*1.05)*.3,.25-Math.cos(t*1.05)*.3],.013,cT)}n.bar([0,.1,-.6],[0,.5,-.6],.03,cT).bar([-.32,.98,-.7],[-.32,1.02,-1.05],.024,cT).bar([.32,.98,-.7],[.32,1.02,-1.05],.024,cT).bar([-.36,1.02,-1.05],[.36,1.02,-1.05],.03,B.ink),n.bar([0,1.75,.1],[0,2.75,.1],.028,B.paper);let r=function(){let e=new a9,t=e=>[Math.sin(e/12*sT)*1.15,e%2?-.3:-.26,Math.cos(e/12*sT)*1.15];for(let n=0;n<12;n++){let r=n%2?B.orange:B.yellow;e.panel([0,.28,0],t(n),t(n+1),r).panel([0,.26,0],t(n+1),t(n),r)}return e.ball(.05,B.red,[0,.31,0],void 0,8).mesh()}();r.position.set(0,2.78,.1);let i=new cx(`seller`,`push`);return i.position.z=-1.35,t.add(n.mesh(),r,i),{root:t,box:[.62,1.15],says:Z([`Olha a pipoca!`,`Pipoca doce e salgada!`,`Ê, minha pipoca!`],[`Popcorn here!`,`Sweet and salty popcorn!`,`Hey, my popcorn!`]),pops:!0,start:t=>{t.x=e*.95},update(n,a,o,s){r.scale.setScalar(Math.max(.01,Math.min(1,(s+1.6)/1.8))),n.s+=.55*a,n.x=oT(n.x,(n.side??e)*.95,.5,a),iC(t,n.s,n.x),i.show(`push`,o*5/sT)}}},walkers({side:e=1,look:t=0}){let n=new fi,{people:r,pace:i,box:a,says:o}=pT[t],s=r.map(e=>new cx(e,`walk`));for(let e of s)e.close=4;let c=s.length===1,l=pT[t].close?.3:.5;s.forEach((e,t)=>{e.position.x=c?0:(t?1:-1)*l,n.add(e)});let u=c?1.05:.62;return{root:n,box:[a,.3],says:o,pace:i,start:t=>{t.x=e*u},update(r,a,o){r.s+=i*a,r.x=oT(r.x,(r.side??e)*u,.5,a),iC(n,r.s,r.x),s.forEach((e,n)=>e.show(pT[t].close&&n?`hug`:`walk`,(o*i*4.6+(pT[t].close?0:n))/sT))}}}},pT=[{people:[`grandma`,`grandpa`],from:0,until:4,pace:1.15,box:.86,says:Z([`Ô, menino! Olha a gente aqui!`,`Uai, desculpa!`,`Cuidado, meu filho!`],[`Hey, kid! We're walking here!`,`Oh my, sorry!`,`Careful, dear!`]),hello:Z([`Oi, ${m9}!`,`Uai, já deu a volta?`,`Esse menino não cansa!`,`De novo? Que fôlego!`],[`Hi, ${m9}!`,`My, a whole lap already?`,`That kid never gets tired!`,`Again? What lungs!`]),bye:Z(`Agora a gente vai no Toninho!`,`Now we're off to Toninho's!`)},{people:[`trainer`],from:0,until:3,pace:1.6,box:.34,says:Z([`Ei! Tô treinando!`,`Opa, cuidado!`],[`Hey! I'm training here!`,`Whoa, careful!`]),hello:Z([``,`Bora, bora!`,`Você de novo!`],[``,`Let's go, let's go!`,`You again!`]),bye:Z(`Minha última volta!`,`My last lap!`)},{people:[`gossip`,`listener`],from:3,until:7,pace:1.35,box:.84,says:Z([`Menina, nem te conto…`,`Ei, olha por onde anda!`,`A gente nem viu!`],[`Girl, you won't believe it…`,`Hey, watch where you're going!`,`We didn't even see you!`]),hello:Z([`Aí eu falei pra ela…`,`Menina, e ele correndo!`,`Olha ele aí outra vez!`,`Gente, que pique!`],[`So I said to her…`,`Girl, he's still running!`,`There he is again!`,`Wow, what energy!`]),bye:Z(`Boa noite, ${m9}!`,`Good night, ${m9}!`)},{people:[`uncle`],from:4,until:8,pace:1.7,box:.34,says:Z([`Ô, atenção aí!`,`Opa!`],[`Hey, look out!`,`Whoa!`]),hello:Z([``,`Boa, garoto!`,`Voando baixo!`],[``,`Nice one, kid!`,`You're flying!`]),bye:Z(`Fui, até amanhã!`,`I'm off, see you tomorrow!`)},{people:[`sweetheart`,`lover`],from:6,until:10,pace:1.05,close:!0,box:.66,says:Z([`Ei, a gente tá namorando!`,`Que susto!`],[`Hey, we're on a date!`,`You scared us!`]),hello:Z([`Que noite boa, né?`,`Ele ainda tá correndo?`,`Vai, ${m9}!`,`Falta pouco!`],[`Lovely night, isn't it?`,`Is he still running?`,`Go, ${m9}!`,`Almost there!`]),bye:Z(`Falta pouco!`,`Almost there!`)}],mT={bike:-3.6,skate:3,ollie:-2.6,popcorn:.55},hT={bike:[[`ride`,0],[`ride`,1]],passer:[[`ride`,4]],crosser:[[`ride`,2]],skate:[[`ride`,4],[`ride`,3]],ollie:[[`ride`,0],[`ride`,1]],dog:[[`sit`,2],[`trot`,2],[`scratch`,2]],ball:[[`stand`,2],[`run`,2]],toddler:[[`dither`,0],[`toddle`,2],[`toddle`,1],[`toddle`,0]],baby:[[`firstSteps`,2],[`plop`,2]],popcorn:[],walkers:[]};function gT(e,t,n,r,i=[]){let a=fT[e.kind](e);for(let[t,n]of hT[e.kind])b8(a.root.name,t,n,a.root.scaleOf);a.root.children?.forEach(e=>{e.isActor&&b8(e.name,e.clip,4)});let o={...a,kind:e.kind,at:e.at,s:e.at-(mT[e.kind]??0)*n,x:0,born:t,pause:0,play:r,strollers:i};return a.start?.(o),o}var _T=e=>e[Math.floor(Math.random()*e.length)],vT=()=>_T([-1,1]),yT=()=>_T([0,1,2]),bT={bike:()=>({lane:yT(),to:yT()}),passer:()=>({}),crosser:()=>({from:vT()}),skate:()=>({phase:Math.random()*6}),ollie:()=>({lane:yT()}),dog:()=>({from:vT(),stop:_T([-1,0,1])}),ball:()=>({from:vT()}),toddler:()=>({path:_T([[0,1,2,1],[2,1,0,1],[1,0,1,2]])}),baby:()=>({from:vT()})},xT=[{kind:`bike`,first:36},{kind:`bike`,first:205},{kind:`skate`,first:92},{kind:`crosser`,home:.045},{kind:`dog`,home:.13,stays:!0},{kind:`toddler`,home:.27},{kind:`ball`,home:.34},{kind:`baby`,home:.41,byDay:!0},{kind:`skate`,home:.5},{kind:`dog`,home:.62,stays:!0},{kind:`passer`,home:.74},{kind:`ollie`,home:.86},{kind:`ollie`,home:.94},{kind:`bike`,first:130,from:1},{kind:`ollie`,home:.2,from:1},{kind:`skate`,first:290,from:2},{kind:`ball`,home:.56,from:3},{kind:`bike`,first:320,from:3},{kind:`ollie`,home:.8,from:4},{kind:`bike`,first:170,from:5},{kind:`crosser`,home:.44,from:5},{kind:`skate`,first:60,from:6},{kind:`ollie`,home:.68,from:7}],ST=[3,6],CT=e=>ST.filter(t=>e/eC>=t).length;function wT(e,t=0){let n=t+34,r=Math.floor(t/eC),i=xT.map(({home:e,first:n})=>e===void 0?t+n:(r+e)*eC),a=(t,n)=>{let{kind:r,home:a}=xT[t];if(a!==void 0)return i[t]+eC;let o=e(n+eC/2);return n+eC*o/(o-mT[r])};return(t=[])=>{let r=e(n),o=Math.max(.84,1.95-n*55e-5),s=(e,i)=>{for(let a=!0;a;){a=!1;for(let o of t)n>o-r*e&&n<o+r*i&&(n=o+r*i+.01,a=!0)}},c=Math.max(1,o*.75);s(c,c);let l=CT(n),u=-1;xT.forEach((e,t)=>{for(;i[t]<n-40;)i[t]=a(t,i[t]);i[t]<n+16&&!(e.byDay&&l>1)&&n>=(e.from??0)*eC&&(u<0||i[t]<i[u])&&(u=t)});let d=`passer`,f=l*2;u>=0&&({kind:d}=xT[u],f=xT[u].stays?u:l*2+xT.slice(0,u).filter(e=>e.kind===d).length,i[u]=a(u,xT[u].home===void 0?n:i[u])),d===`passer`&&(n+=r*1.1,s(c+1.1,c+1.3));let p={at:n,kind:d,look:f,...bT[d]()};return n+=r*(d===`passer`?o+.45:o+Math.random()*.25),{...p,next:n}}}var TT=`#8fa3c0`,ET=`#ff6a2b`,eE=B.red,tE=B.jeans,nE=`#a5d82f`,rE=Math.PI*2,iE={swings:.5,fish:1.2,slide:.9,orbit:.9,springs:.9},aE=Object.fromEntries(Ex.map(({kind:e,at:t})=>{let[n,r]=X(t);return[e,[n,gw(n,r),r,iE[e]]]})),oE=(e,t=Math.PI/2,n=2284)=>{let[r,i]=X([n,e]);return[r,gw(r,i),i,t]},sE=.86,cE=[1,3],lE={wheels:oE(2372),walker:oE(2462),press:oE(2560,0),bench:oE(2622)},uE=(e,t,n,r)=>e.pipe(t,n,r),dE=e=>[1.72-1.42*(e*e*(3-2*e)),-.22+e*2.25];function fE([e,t,n,r],...i){let a=new fi;return a.position.set(e,t,n),a.rotation.y=r,i.length&&a.add(...i),a}function pE(e,t,n){let r=new fi;r.position.set(e,2.5,0);let i=new a9;for(let e of[-.21,.21])i.bar([e,0,0],[e,-1.92,0],.013,B.ink,5);if(i.box(.48,.05,.24,t?ET:eE,[0,-1.94,0]),r.add(i.mesh()),t){let e=new cx(t,`swing`,{scale:120});e.position.set(0,-1.86,0),r.add(e),r.userData.update=t=>{r.rotation.x=Math.sin(t*1.85+n)*.55,e.show(`swing`,(t*1.85+n)/rE)}}return r}var mE={swingLeft:e=>{let t=pE(-.95,e,0),n=fE(aE.swings,t);return n.userData.update=t.userData.update,n},swingRight:e=>{let t=pE(.85,e,1.9),n=fE(aE.swings,t);return n.userData.update=t.userData.update,n},slider(e){let t=new cx(e,`climb`,{scale:120}),n=fE(aE.slide,t),r=(e,n,r,i)=>{t.position.set(e,n,r),t.rotation.y=i};return n.userData.update=e=>{let n=e%9;if(n<2.8){let i=n/2.8;r(0,i*1.72,-1.75+i*.75,0),t.show(`climb`,e*6/rE)}else if(n<4.6){let[e,i]=dE(Math.min(1,Math.max(0,(n-3.3)/1.2))**1.6);r(0,e+.1,i-.1,0),t.show(`slide`)}else{let i=(n-4.6)/4.4*Math.PI;r(Math.sin(i)*1.5,0,.15+Math.cos(i)*2,Math.atan2(Math.cos(i)*1.5,-Math.sin(i)*2)),t.show(`run`,e*10/rE)}},n},hanger(e){let t=new cx(e,`hang`,{scale:120});t.position.set(0,2.06,.2);let n=fE(aE.fish,t);return n.userData.update=e=>{t.rotation.x=Math.sin(e*2.3)*.26,t.show(`hang`,e*2.3/rE)},n},rider(e){let t=new fi;t.position.set(-.85,.42,0),t.add(new a9().box(.18,.2,.72,B.yellow,[0,.08,0]).box(.13,.42,.2,ET,[0,.33,.36],[.35,0,0]).ball(.13,ET,[0,.55,.48],[.7,.85,1.25],12).ball(.022,B.ink,[.085,.58,.52]).ball(.022,B.ink,[-.085,.58,.52]).bar([-.2,.4,.28],[.2,.4,.28],.02,TT,8).mesh());let n=new cx(e??`play4`,`ride`,{scale:120});n.position.set(0,.24,-.1),t.add(n);let r=fE(aE.springs,t);return r.userData.update=e=>{t.rotation.x=Math.sin(e*4.2)*.2},r},spinner(e){let t=new fi,n=new a9;for(let e of[0,Math.PI/2])n.ring(1.12,.04,B.plum,[0,1.35,0],[0,e,0]);n.tube(.85,.8,.09,ET,[0,.56,0],void 0,28).ring(.84,.03,eE,[0,.6,0],[Math.PI/2,0,0]),t.add(n.mesh());for(let[n,r]of(e?[e,e===`play1`?`play5`:`play1`]:[]).entries()){let e=new cx(r,`spin`,{scale:120});e.position.set(n?.42:-.42,.68,0),e.rotation.y=n?Math.PI/2:-Math.PI/2,t.add(e)}let r=fE(aE.orbit,t);return r.userData.update=e=>{t.rotation.y=e*1.7},r},arms(e){let t=fE(lE.wheels),n=[-1,1].map(e=>{let n=new fi,r=new a9;r.ring(.44,.026,nE).tube(.05,.05,.09,tE,[0,0,0],[Math.PI/2,0,0],12);for(let e=0;e<3;e++)r.ring(.215,.02,nE,[Math.sin(e*2.09)*.215,Math.cos(e*2.09)*.215,0]).pill(.024,.1,B.ink,[Math.sin(e*2.09)*.3,Math.cos(e*2.09)*.3,.09],[Math.PI/2,0,0]);return n.add(r.mesh()),n.position.set(e*.62,1.32,.07),t.add(n),n}),r=e&&new cx(e,`crank`,{scale:130});return r&&(r.position.set(.62,0,.62),r.rotation.y=Math.PI,t.add(r)),t.userData.update=e=>{r&&(n[1].rotation.z=-e*2.4,r.show(`crank`,e*2.4/rE))},t},walkLeft:e=>hE(e,cE[0],0),walkRight:e=>hE(e,cE[1],1.3)};function hE(e,t,n){let r=fE(lE.walker),i=new fi;i.position.x=(t-2)*sE,r.add(i);let a=[-1,1].map(e=>{let t=new fi;return t.position.set(e*.18,1.38,0),t.add(new a9().bar([0,0,0],[0,-1.08,0],.028,nE,8).box(.16,.04,.34,nE,[-e*.05,-1.1,.04]).mesh()),i.add(t),t}),o=e&&new cx(e,`airWalk`,{scale:130});return o&&(o.position.set(0,.3,-.12),i.add(o)),r.userData.update=e=>{if(!o)return;let t=Math.sin(e*2.6+n)*.4;a[0].rotation.x=t,a[1].rotation.x=-t,o.show(`airWalk`,(e*2.6+n)/rE)},r}var gE=[{swingLeft:`play0`,swingRight:`play1`,slider:`play2`,hanger:`play3`,rider:`play4`,spinner:`play5`,arms:`gym0`,walkLeft:`gym1`,walkRight:`gym2`},{swingLeft:`play2`,swingRight:`play3`,slider:`play0`,hanger:`play1`,rider:`play4`,spinner:null,arms:`gym3`,walkLeft:`gym4`,walkRight:null},{swingLeft:`play3`,swingRight:null,slider:null,hanger:`play5`,rider:null,spinner:`play2`,arms:null,walkLeft:`gym5`,walkRight:`gym6`}],_E=E5.find(({name:e})=>e.includes(`Costinha`)).points,vE=5.8,yE=`#4a3d5a`,bE=`#a5482d`,xE=`#8fa3c0`,SE=`#5a3550`,CE=`#1f6f86`,wE=(e,t,n)=>{let r=_E.findIndex(([,t],n)=>n&&t>=e),[[i,a],[o,s]]=[_E[r-1],_E[r]],c=Math.hypot(o-i,s-a),[l,u]=[(o-i)/c,(s-a)/c],[d,f]=X([i+(o-i)*(e-a)/(s-a),e]),p={x:d+u*vE,z:f-l*vE,ux:l,uz:u,wide:t,deep:n,turn:Math.atan2(-u,l)};return p.y=gw(d+u*4.6,f-l*4.6),p},TE=wE(2763,21.6,12),EE=wE(2522,14,11),eD=wE(2313,16.6,13),tD=wE(2060,18.4,13),nD=wE(1625,27,12),rD=wE(1331,13,9),iD=[TE,EE,eD,tD,nD,rD],aD=(e,t,n)=>iD.some(r=>{let[i,a]=[e-r.x,t-r.z],[o,s]=[i*r.ux+a*r.uz,i*r.uz-a*r.ux];return Math.abs(o)<r.wide/2+n&&s>-5.8&&s<r.deep+n}),oD={fruto:[0,0,560,208],hot:[560,0,304,208],espeto:[0,208,560,160],celt:[560,208,400,160],wall:[0,368,1024,192]},sD=[1024,560];function cD(e,{x:t,y:n,z:r,turn:i},[a,o,s],c){let[l,u,d,f]=oD[e],p=c*f/d,[m,h]=[Math.cos(i),Math.sin(i)],g=[[-1,-1],[1,-1],[1,1],[-1,1]];return{position:g.flatMap(([e,i])=>{let l=a+e*c/2;return[t+l*m+s*h,n+o+i*p/2,r-l*h+s*m]}),uv:g.flatMap(([e,t])=>[(l+(e+1)/2*d)/sD[0],1-(u+(1-t)/2*f)/sD[1]])}}function lD(e,t,n){let r=new yo;return r.setAttribute(`position`,new to(new Float32Array(e.flatMap(e=>e.position)),3)),r.setAttribute(`uv`,new to(new Float32Array(e.flatMap(e=>e.uv)),2)),r.setIndex(e.flatMap((e,t)=>[0,1,2,0,2,3].map(e=>e+t*4))),new hc(r,yb(t,n))}function uD(e,t,n,r,[i,a,o],s,c=`#a8483a`){let l=n/2+.5,u=Math.atan2(r,l);for(let n of[-1,1])if(e.box(t+.9,.18,Math.hypot(l,r)+.1,c,[i,a+r/2+.05,o+n*l/2],[n*u,0,0]),n>0)for(let n=0;n<=t/1.7;n++)e.box(.1,.07,Math.hypot(l,r),fy(c,B.wine,.45),[i-t/2+.1+n*1.7,a+r/2+.17,o+l/2],[u,0,0]);e.box(t+.9,.2,.3,fy(c,B.paper,.2),[i,a+r+.12,o]);for(let c of[-1,1]){let[l,u,d]=[[i+c*t/2,a,o+c*n/2],[i+c*t/2,a,o-c*n/2],[i+c*t/2,a+r-.1,o]];e.panel(l,u,d,s)}}var dD=(e,t,n,r,i=.12)=>{e.lit=.92,e.box(t,n,.1,SE,[r,n/2,i]),e.lit=0},fD=(e,t,n,r)=>{e.box(.9,.06,.8,r,[t,.74,n]).box(.1,.72,.1,r,[t,.36,n]);for(let i of[-.78,.78])e.box(.42,.06,.42,r,[t+i,.45,n]).box(.05,.5,.42,r,[t+i*1.24,.7,n]).box(.34,.44,.34,fy(r,B.ink,.3),[t+i,.22,n])};function pD(e){let{x:t,y:n,z:r,turn:i,wide:a}=TE;e.from(t,n,r,i),e.box(a+.6,.6,3.2,`#cdb3a4`,[0,-.29,1.3]),e.lit=.2,e.box(a,6.5,12,`#f3e9da`,[0,.25,-6]),e.lit=0,e.box(12.4,.8,.1,yE,[4.5,.4,.05]),e.box(2.2,2.7,.12,`#b4bfd0`,[-9.5,1.35,.06]);for(let t=1;t<5;t++)e.box(2.1,.05,.05,xE,[-9.5,t*.54,.14]);e.lit=.3,e.box(6.6,3.45,.24,`#e0926a`,[-5,1.72,.08]),dD(e,2.5,2.5,-6.5,.24),dD(e,2.5,2.5,-3.5,.24),e.box(2,.95,.3,B.paper,[-3.5,.48,.34]);for(let t=0;t<4;t++)e.box(.4,.16,.2,[B.pink,B.mint,B.yellow,B.brick][t],[-4.25+t*.5,1.02,.36]);dD(e,2.9,2.8,4.4),dD(e,2.9,2.8,8.4),e.box(12,2.8,.1,SE,[a/2+.05,1.4,-6],[0,Math.PI/2,0]);for(let t of[3.6,7.4])fD(e,t,1.7,`#d99a52`);e.box(a+1.6,.34,14,`#e8dccb`,[0,3.62,-5.4]),e.box(a+1.4,.14,.22,yE,[0,4.78,1.35]).box(.22,.14,13.4,yE,[a/2+.6,4.78,-5.4]);for(let t=0;t<34;t++)e.box(.17,.95,.15,yE,[-11+t*.667,4.26,1.35],void 0,0);for(let t=0;t<14;t++)e.box(.15,.95,.17,yE,[a/2+.6,4.26,.7-t*.9],void 0,0);e.lit=.15,e.box(a-.6,3.1,10.2,yE,[0,5.3,-6.9]),e.lit=.8;for(let t of[-8,-4.6,.4,4.4])e.box(1.4,1.9,.1,`#8a5a3c`,[t,5,-1.76]);e.lit=0;for(let t of[-10.9,-5.4,0,5.4,10.9])e.box(.2,2.3,.2,`#7a4a35`,[t,5.7,1.3]);uD(e,a+.8,13.6,2.1,[0,6.85,-5.4],yE),e.box(8.6,2.6,6.4,yE,[5.4,8.5,-6.4]).box(7.4,1.2,.1,CE,[5.4,8.75,-3.16]),uD(e,9.2,7.6,1.4,[5.4,9.8,-6.4],yE)}function mD(e){let{x:t,y:n,z:r,turn:i,wide:a}=EE;e.from(t,n,r,i),e.box(a+.4,.6,3.4,`#cdb3a4`,[0,-.29,1.4]),e.box(a,13.2,11,`#f6f3ec`,[0,3.6,-5.5]).box(a+.3,.25,11.3,xE,[0,10.25,-5.5]),e.lit=.4,e.box(3.6,9,.12,`#3f8f96`,[4.9,4.7,.06]),e.lit=0;for(let t of[1.8,3.6,5.4,7.2])e.box(3.6,.09,.1,B.paper,[4.9,t,.13]);e.box(.09,9,.1,B.paper,[4.9,4.7,.13]),e.lit=.5,e.box(7.6,1.6,.1,CE,[-2.3,5.9,.06]).box(7.6,1.3,.1,CE,[-2.3,8.6,.06]),e.lit=.35,e.box(9.4,3.7,.3,bE,[-2.2,1.85,.12]),e.lit=0,e.box(9.8,.3,1.9,B.paper,[-2.2,3.85,.85]),dD(e,3.6,2.3,-4.4,.3),dD(e,3.6,2.3,0,.3);for(let t of[-6.6,2.6])e.box(.8,.7,.8,bE,[t,.35,.9]).ball(.62,B.stem,[t,1.25,.9],[1,1.2,1],8).ball(.42,B.leaf,[t+.2,1.75,1],void 0,8);for(let t of[-4.4,-.2])fD(e,t,1.8,`#9a5233`);e.tube(.05,.05,2.5,xE,[-2.3,1.25,1.8],void 0,7).cone(2,.6,`#f1dfb8`,[-2.3,2.6,1.8],void 0,8)}function hD(e){let{x:t,y:n,z:r,turn:i,wide:a}=eD;e.from(t,n,r,i),e.box(8.4,5.8,7,`#ecd3a8`,[-3.4,.1,-7.4]),uD(e,8.4,7,1.6,[-3.4,3,-7.4],`#ecd3a8`,`#d9563f`),e.box(1.6,1.1,.1,CE,[-5,1.6,-3.85]).box(1,2,.1,B.jeans,[-2.4,1,-3.85]),e.box(a,2.6,.24,`#a596ab`,[0,-.6,0]);for(let t of[.85,1.9])e.box(a,.07,.07,B.brick,[0,t,0]);for(let t=0;t<=33;t++)e.box(.06,1.4,.06,B.brick,[-a/2+.05+t*.5,1.35,0],void 0,0)}function gD(e){let{x:t,y:n,z:r,turn:i,wide:a}=tD;e.from(t,n,r,i),e.box(a,5.2,.3,`#9c95ae`,[0,.1,0]).box(a+.1,.14,.44,`#6f6680`,[0,2.75,0]),e.box(12,6.8,8,`#f3dcb6`,[2,.4,-7]),uD(e,12,8,1.8,[2,3.8,-7],`#f3dcb6`,`#d9563f`)}function _D(e){let{x:t,y:n,z:r,turn:i,wide:a}=nD;e.from(t,n,r,i),e.box(a,4.6,.3,`#c3bccd`,[0,-.1,0]).box(a+.1,.14,.44,`#8d84a0`,[0,2.25,0])}function vD(e){let{x:t,y:n,z:r,turn:i,wide:a}=rD;e.from(t,n,r,i),e.box(a+.4,.5,2.4,`#cdb3a4`,[0,-.24,1]),e.lit=.35,e.box(a,6.2,8.6,`#f4bb35`,[0,.1,-4.3]),e.lit=0,e.box(a+.04,1.1,.1,`#5e1f38`,[0,.55,.05]),dD(e,1.9,2.3,-4.2),e.lit=.8;for(let t of[-.6,2.6])e.box(1.9,1.2,.1,SE,[t,1.8,.08]);e.lit=0,uD(e,a,10,1.7,[0,3.15,-4.1],`#f4bb35`,`#8e3b35`)}function yD(e){for(let t of[pD,mD,hD,gD,_D,vD])t(e);e.from();let t=function(){let e=_v(...sD),t={fruto(){H(`M-136 -48L135 -50L137 47L-135 49Z`,bE,3);for(let e of[-30,-11,8,27])W(`M-130 ${e}L130 ${e-1}`,1.3,`#7c2c25`);gy(`FRUTO`,-20,-17,190,46,B.paper,2.3,{edge:1.1,lean:.05}),xv(104,-18,1.02),H(`M-20 2C-21 -22 20 -24 21 0C22 24 -19 24 -20 2Z`,`#6b2f8f`,2.8),G(0,0,8.5,9,B.paper),U(`M-14 -5Q-11 -15 -2 -15L-4 -11Q-10 -10 -11 -4Z`,`#b98ae0`),H(`M1 -18Q5 -33 21 -31Q17 -17 1 -18Z`,B.leaf,2.2),Sv(),gy(`AÇAÍ`,0,30,150,25,B.yellow,2.2)},hot(){H(`M-73 -48L73 -49L72 48L-72 49Z`,B.paper,3.2),gy(`HOT`,0,-16,118,42,B.red,2.9,{lean:.25,pitch:8.6}),W(`M58 -38Q70 -44 62 -34M-58 8Q-64 18 -54 18`,3,B.red),gy(`SUNDAY`,0,26,112,20,B.red,2.4),W(`M-50 42L50 41`,1.6,`#8a6f9c`)},espeto(){H(`M-136 -36L136 -37L135 36L-135 37Z`,`#143f3a`,3),gy(`ESPETO`,18,-13,190,30,B.yellow,2.4,{lean:.05}),gy(`CARIOCA`,18,20,160,20,B.paper,2.3),xv(-108,0,1,1,.5),ly(`M0 -34V34`,3.4,B.ink),ly(`M0 -34V34`,1.8,`#e8c48a`);for(let[e,t]of[[-17,`#b5482f`],[-1,`#e0823a`],[15,`#b5482f`]])H(`M-9 ${e-6}Q0 ${e-10} 9 ${e-6}L9 ${e+6}Q0 ${e+9} -9 ${e+6}Z`,t,2.4);Sv()},celt(){H(`M-97 -36L97 -37L96 36L-96 37Z`,`#3a1d33`,3),gy(`CELTBEER`,-16,0,142,40,B.yellow,2.3,{lean:.08,pitch:8.8}),xv(76,4),H(`M9 -8Q21 -9 20 4Q19 14 9 13`,null,3.4,B.paper),H(`M-12 -14L11 -14L9 21L-10 21Z`,B.yellow,2.6),H(`M-15 -12Q-17 -22 -7 -21Q0 -28 7 -21Q17 -21 14 -12Q8 -7 0 -11Q-8 -6 -15 -12Z`,B.paper,2.4),Sv()},wall(){let e=[B.red,B.orange,B.yellow,B.teal,B.jeans,B.plum,B.pink];for(let t=0;t<9;t++)xv(-150+t*27,2+t%2*5,1,1,t*5%7*.06-.18),H([`M-15 -26L12 -30L16 -4L6 26L-18 20L-8 0Z`,`M-14 -20Q6 -40 16 -14Q20 14 0 26Q-20 18 -14 -20Z`,`M-18 -22L-2 -10L10 -30L17 24L2 10L-12 26Z`][t%3],e[t*3%7],3),W(`M-8 -12L6 -16M-7 2L8 -2`,2.6,B.paper),Sv();xv(112,4),H(`M-20 -14C-20 -36 20 -36 20 -12C20 16 -18 18 -20 -14Z`,`#b06a4a`,3),H(`M-23 -10Q-26 -40 2 -38Q28 -36 23 -8Q14 -24 -2 -22Q-16 -22 -23 -10Z`,B.ink,2),W(`M-11 -5Q-7 -9 -3 -5M5 -5Q9 -9 13 -5M-5 6Q2 13 9 5`,2.4),Sv(),xv(158,0),H(`M-15 16L-18 -14L-7 -2L0 -20L7 -2L18 -14L15 16Z`,B.yellow,3),Sv()}};for(let[n,[r,i,a,o]]of Object.entries(oD))vv(e.getContext(`2d`),e=>{e.beginPath(),e.rect(r,i,a,o),e.clip(),e.translate(r+a/2,i+o/2),e.scale(n===`wall`?2.85:2,n===`wall`?2.4:2),t[n]()});return Eb(e)}();return new fi().add(lD([cD(`fruto`,EE,[-2.2,5.7,1.9],9.2),cD(`hot`,TE,[-5,5.7,1.75],5),cD(`espeto`,TE,[5.9,5.75,1.75],9.8),cD(`celt`,rD,[.6,4.3,1.5],7)],t,{lit:.98}),lD([cD(`wall`,tD,[0,1.3,.19],14.4)],t,{}))}function bD(e,t,n,r=0){let i=new cx(e,t,{scale:120,seat:!0});return i.position.set(n,.56,0),i.rotation.y=r,i}var xD={couple:(e,t)=>[bD(e,`cuddle`,-.27,.12),bD(t,`rest`,.27,-.12)],friends:(e,t)=>[bD(e,`chat`,-.42,.75),bD(t,`chat`,.42,-.75)],alone:e=>[bD(e,`phone`,.3)]},SD=[`her0`,`her1`,`her2`,`her3`,`her4`],CD=[`him0`,`him1`,`him2`,`him3`],wD=[[`couple`,`friends`,`alone`,null],[`friends`,`alone`,null,`couple`],[`alone`,`couple`,`friends`,`couple`]],TD=[[196,1,`friends`],[203.5,3,`alone`],[209,0,`couple`],[234,1,`couple`],[239,3,`friends`]],ED=[[[2740,2230],.9],[[2810,2330],-1.8],[[2900,2260],-2.4],[[2860,2160],2.6],[[2960,2720],.6],[[3060,2660],-1.2],[[3040,2790],-2.2],[[2540,1660],1.2],[[2556,1668],1.2],[[1905,1120],-1.6],[[1915,1098],-1.9],[[2240,1306],1.5],[[1880,850],.4],[[2090,880],2.4]],eO={bands:[`#28aeda`,`#3dbfe2`,`#59cfe5`,`#91e8e5`,`#d0f3dc`],light:[1.08,1.03,.93],shade:[.6,.5,.78],haze:`#a5e2dc`,cloud:[1,1,1],dark:0,from:[34,52,-30],height:30},tO=[[0,eO],[1.3,eO],[2.8,{bands:[`#b3529c`,`#ec6286`,`#ff8a5c`,`#ffb45a`,`#ffe08c`],light:[1.2,.88,.62],shade:[.62,.38,.62],haze:`#ffbf7a`,cloud:[1.05,.72,.6],dark:.08,from:[50,27,-30],height:15}],[4,{bands:[`#2d2b70`,`#4a398d`,`#84489b`,`#d4608f`,`#ff9a6b`],light:[.68,.52,.82],shade:[.38,.31,.64],haze:`#9a5f9c`,cloud:[.6,.4,.7],dark:.7,from:[46,30,-10],height:-6}],[5.2,{bands:[`#161846`,`#1f2158`,`#2a2c6c`,`#393886`,`#5a4fa0`],light:[.27,.33,.74],shade:[.14,.17,.46],haze:`#34357c`,cloud:[.32,.3,.62],dark:1,from:[26,50,24],height:-20}]].map(([e,t])=>[e,{...t,bands:t.bands.map(e=>new yi(e)),haze:new yi(t.haze),light:new yi(...t.light),shade:new yi(...t.shade),cloud:new yi(...t.cloud)}]),{sin:nO,cos:rO,PI:iO}=Math;function aO(){let e=_v(256,256);return vv(e.getContext(`2d`),e=>{let t=yv(5);for(let[n,r]of[[120,.24],[84,.3],[46,.5]]){e.beginPath();for(let r=0;r<=44;r++){let i=r/44*iO*2,a=n*(.93+t()*.1);e[r?`lineTo`:`moveTo`](128+rO(i)*a,128+nO(i)*a)}e.fillStyle=`rgba(255,255,255,${r})`,e.fill()}}),Eb(e)}function oO(e){let t=_v(256,256);return vv(t.getContext(`2d`),t=>{t.translate(128,128),t.scale(1.32,1.32),t.rotate(-.17);let[n,r]=e?[`#ffdb86`,`#bf8580`]:[`#ffb726`,`#ea6638`];if(!e){let e=yv(8);for(let t=0;t<15;t++){let n=t*iO*2/15+.12*e(),[r,i]=[58+5*e(),11+15*e()];W(`M${(rO(n)*r).toFixed(1)} ${(nO(n)*r).toFixed(1)}L${(rO(n+.05)*(r+i)).toFixed(1)} ${(nO(n+.05)*(r+i)).toFixed(1)}`,6,`#ffdd45`)}}H(`M-46 7C-54 -13 -35 -40 -17 -43Q6 -51 24 -39C54 -23 55 9 35 31Q13 55 -17 43C-35 39 -42 22 -46 7Z`,e?`#fff5c2`:`#ffdd45`,3.5,e?B.yellow:B.paper),U(`M-46 -5Q-35 34 -2 27Q21 34 38 11L34 21L44 11Q30 43 7 44L13 42Q-30 52 -46 6Z`,n),e?(U(`M-27 -18Q-34 -25 -25 -29Q-17 -32 -16 -22Q-18 -15 -27 -18`,`#f3b268`),W(`M-24 -6q6 6 13 0M8 -9q6 6 13 0`,3.4,r),W(`M-12 12Q0 20 14 9`,3.4,r),G(-26,5,5,3,`#f3a07a`),G(26,1,5,3,`#f3a07a`)):(G(-16,-8,8,9,B.paper,2.4,0,r),G(13,-11,9,10,B.paper,2.4,0,r),G(-13,-7,3,4,r),G(15,-9,3,4,r),H(`M-20 10Q0 16 20 6Q18 26 1 26Q-14 26 -20 10Z`,r,2.2,r),U(`M-8 20Q2 14 12 18Q8 26 1 26Q-5 26 -8 20Z`,B.red))}),new _s(new rs({map:Eb(t),fog:!1,transparent:!0,depthWrite:!1}))}var sO=[[`M-150 34Q-156 14 -128 12C-126 -14 -86 -24 -74 -2C-60 -40 -4 -46 12 -14C28 -30 66 -26 70 0Q92 -14 108 6Q144 0 148 22Q160 36 134 40Q60 50 0 42Q-70 52 -150 34Z`,`M-146 32Q-110 24 -96 34Q-70 18 -44 30Q-10 16 14 30Q44 14 76 30Q110 18 142 26Q156 38 134 40Q60 50 0 42Q-70 52 -146 32Z`,`M-118 10Q-108 -6 -92 0M-60 -8Q-40 -32 -14 -22M24 -10Q38 -20 52 -10M88 6q10 -6 18 -1`],[`M-130 30Q-140 8 -108 8Q-98 -20 -66 -10Q-44 -44 -4 -26Q30 -48 58 -18Q92 -26 98 4Q134 2 132 26Q120 44 60 38Q-10 48 -70 38Q-120 44 -130 30Z`,`M-126 28Q-96 18 -74 30Q-50 14 -20 28Q10 14 40 28Q76 16 128 24Q124 42 60 38Q-10 48 -70 38Q-116 44 -126 28Z`,`M-90 4Q-80 -10 -66 -4M-28 -14Q-8 -30 14 -18M48 -4Q62 -14 78 -4`]];function cO(e=`#8fe0dc`){let t=_v(256,256);return vv(t.getContext(`2d`),()=>{let t=yv(6);dy(0,0,256,256,e);for(let e=0;e<30;e++){let[n,r,i]=[10+t()*236,t()*256,24+t()*60];for(let a of[0,-256])ly(`M${n} ${r+a}q${t()*6-3} ${i/2} 0 ${i}`,4+t()*7,e%4?B.paper:`#2fa9b5`)}for(let e of[3,253])W(`M${e} 0V256`,6)}),Eb(t,{repeat:!0})}var lO=[[-.95,1,0,1.75,-.85,.75],[-.95,.6,1.75,3.45,-.75,.75],[.95,1.4,0,1.25,-.6,.2]],uO=[[-1.55,1.3,3.48,3.92,-1.3,1.3],[.35,2.45,3.02,3.4,-.15,1.25],[-2.65,-.5,2.22,2.66,-.1,1.3],[-1.75,-.6,2.68,3.08,-1.25,-.1],[-.95,1.45,1.74,2.12,-1.1,1.4],[.85,2.65,1.25,1.7,-1.35,.35],[-2.75,-.9,.78,1.14,-.75,.75],[-2.55,.2,0,.55,.3,2.5]],dO=[[[-1.2,1.32],.55,3.86,2.62,`front`],[[.75,1.32],.7,3.86,3.4,`front`],[[2.47,.5],.9,3.34,1.66,`right`],[[-2.67,.35],.6,2.6,1.1,`left`],[[-1.7,1.32],.8,2.6,.5,`front`],[[.3,1.42],.9,2.06,.04,`front`],[[2.67,-.5],.8,1.64,.04,`right`],[[-2.77,0],.7,1.08,.04,`left`],[[1.75,-1.37],.8,1.64,.04,`back`]],fO={front:[0,1,0],back:[0,-1,Math.PI],right:[1,0,Math.PI/2],left:[-1,0,-Math.PI/2]};function pO([e,t,n,r,i,a]){let[o,s,c]=[t-e,r-n,a-i],l=new ul(o,s,c),u=l.getAttribute(`uv`),d=[[c,s],[c,s],[o,c],[o,c],[o,s],[o,s]];for(let e=0;e<u.count;e++){let[t,n]=d[Math.floor(e/4)];u.setXY(e,u.getX(e)*t/2,u.getY(e)*n/2)}return l.translate((e+t)/2,(n+r)/2,(i+a)/2)}var mO=([e,t,,n,r,i],a,o)=>new md(t-e-o,i-r-o).rotateX(-Math.PI/2).translate((e+t)/2,a??n+.012,(r+i)/2);B.paper;var hO=`#d9b79c`,gO=[`#fee0aa`,`#8fd3c0`,`#f6a98c`,`#fff0cf`,`#c9b4e0`,`#ffcf7a`,`#a9d6e2`,`#f0957a`,`#cfe0a0`,`#f7c4c4`],_O=[`#f3d3a4`,`#e9b7a0`,`#d8c6e0`,`#fbeccb`,`#b9d8c8`,`#e8a27c`],vO=[`#d9563f`,`#c4443f`,`#e8743f`,`#b13a4a`],[yO,bO,xO]=[4.2,4.7,1.7],SO=(e,t)=>_x.reduce((n,[r,i],a)=>{let[o,s]=_x[(a+1)%_x.length];return i>t!=s>t&&e<(o-r)*(t-i)/(s-i)+r?!n:n},!1),CO=E5.map(({points:e,width:t})=>({points:e.map(X),width:t})),wO=[[1570,1305],[2e3,1540],[2350,2300],[2550,2900]].map(X),TO=[B.rust,B.jeans,B.teal,B.brick,B.red,B.plum,B.stem,B.jeans,B.wine],EO=`#8fa3c0`,ek=B.paper,tk=`#fbeccb`,nk=`#d9c3d2`,rk=`#f3dcb8`,ik=`#c9a59a`,ak=`#d9b79c`,ok=e=>{let[t,n]=X(e);return[t,gw(t,n),n]};function sk(e,{from:t,to:n,inner:r,outer:i},a,o,s=rk,c=ik){let[l,u]=[Math.min(t,n),Math.max(t,n)],d=Math.ceil((u-l)/1.5);e.from().course(Array.from({length:d+1},(e,t)=>{let n=l+(u-l)*t/d,s=typeof a==`number`?a:a(n),[[c,f],[p,m]]=[dw(n,r),dw(n,i)];return[[c,s,f],[p,s,m],[p,o,m],[c,o,f]]}),s,c)}function ck(e,t,{hex:n=`#7c3f33`,height:r=1,slim:i=!1,gap:a=i?2.6:1.8}={}){e.from(),t.slice(1).forEach((o,s)=>{let c=t[s],l=([e,t,n],r)=>[e,t+r,n],u=e=>c.map((t,n)=>t+(o[n]-t)*e),d=Math.hypot(o[0]-c[0],o[2]-c[2]);e.bar(l(c,r),l(o,r),i?.034:.042,n),i||e.bar(l(c,r/2),l(o,r/2),.026,n);let f=Math.max(1,Math.round(d/a));for(let t=+!!s;t<=f;t++)e.bar(l(u(t/f),-.1),l(u(t/f),r),i?.026:.036,n)})}function lk(e,t,n,r){let i=Math.ceil(Math.abs(t-e)/2);return Array.from({length:i+1},(a,o)=>{let s=e+(t-e)*o/i,[c,l]=dw(s,n);return[c,typeof r==`number`?r:r(s),l]})}function uk(e,[t,n],[r,i],a,o,{thick:s=.24,hex:c=rk}={}){let l=Math.hypot(r-t,i-n);e.from((t+r)/2,0,(n+i)/2,Math.atan2(r-t,i-n)).box(s,a-o,l,c,[0,(a+o)/2,0]).box(s+.12,.12,l+.06,ak,[0,a+.04,0])}function dk(e,t,n=[-1,1],r=!1){let{a:i,long:a,ux:o,uz:s,width:c,from:l,to:u,count:d,tread:f,rise:p}=pw(t);e.from(i[0],0,i[1],Math.atan2(o,s));let m=t===p5.east||t===p5.plaza||t===p5.street;for(let n=1;n<d;n++){let r=l-p*n;m?(e.box(c,r-u+.6,f,`#764356`,[0,(r+u-.6)/2,f*(n-.5)],void 0,0),t===p5.east?e.box(c+.08,.105,f,`#fff1c7`,[0,r-.03,f*(n-.5)],void 0,0):e.box(c,.04,f,`#dba987`,[0,r,f*(n-.5)],void 0,0),e.box(c+.03,.073,.12,`#fffbe0`,[0,r+.016,f*n-.03],void 0,.006)):(e.box(c,r-u+.6,f,`#96647c`,[0,(r+u-.6)/2,f*(n-.5)],void 0,.012),e.box(c-.02,.07,f+.04,n%2?`#fff3d6`:`#fbe3bb`,[0,r+.005,f*(n-.5)+.02],void 0,.012))}let h=Math.atan2(l-u,a);for(let d of n){e.from(i[0],0,i[1],Math.atan2(o,s)).box(.2,1.5,Math.hypot(a,l-u)+.2,ik,[d*(c/2+.09),(l+u)/2-.53,a/2],[h,0,0]);let n=(e,t)=>[i[0]+o*e-s*d*-(c/2+.1),t,i[1]+s*e+o*d*-(c/2+.1)];t===p5.bandstand?ck(e,[n(0,l),n(a,u+.1)],{slim:!0,gap:4}):ck(e,[n(-.5,l),n(0,l),n(a,u+.1),n(a+.5,u)],{slim:r})}}var[fk,pk]=X(_5.top),mk=(()=>{let[e,t]=X(_5.towards);return[fk,0,pk,Math.atan2(e-fk,t-pk)]})(),hk=[[-.7,.2,.75],[.1,.2,1],[.55,.15,1.25],[.76,-.05,1.32],[.86,-.5,1.4],[.92,-.92,1.46],[1.3,-.95,1.7],[1.85,-.98,1.85],[2.06,-1.15,1.92],[2.17,-1.6,2],[2.23,-2.02,2.06],[2.6,-2.05,2.3],[3.15,-2.08,2.45],[3.36,-2.25,2.5],[3.46,-2.7,2.58],[3.5,-3.0900000000000003,2.62],[3.9,-3.0900000000000003,2.9]],gk=[[1420,1180],[1727,1100],[1602,1693],[2e3,1560],[2300,1910],[2300,2200],[2246,2450],[2410,2250],[2470,2430],[2560,2600],[2440,2050],[2380,2950],[2100,2100],[1950,2350],[2659,2288],[2814,2729],[2560,1800],[2470,1560],[2300,1360],[2140,1200],[1905,1040],[1850,740],[2230,1010],[2840,2580],[2640,1740],[2790,1700]].filter(e=>aC(...X(e))>2.4).map((e,t)=>[...ok(e),t*.9]);{let e=t7.map(([,e])=>X(e)),t=x5.map(X),[n,r]=[[2250,2340],[2330,2660]].map(X);for(let i=12,a=1;i<eC-8;i+=24,a=-a)for(let o of[a*2.9,a*-2.9]){let a=rC(i),[s,c]=[a.x-a.tz*o,a.z+a.tx*o],l=(e,t)=>e.some(([e,n])=>Math.hypot(e-s,n-c)<t);if(!(aC(s,c)<2.7||gw(s,c)<-.05||Math.abs(i-297)<5||l(e,1.5)||l(t,1.8))&&!(s>n[0]&&s<r[0]&&c>n[1]&&c<r[1])){l(gk.map(([e,,t])=>[e,t]),9)||gk.push([s,gw(s,c),c,Math.atan2(a.tx,a.tz)]);break}}}var _k=(e,t)=>[[1240,924],[1330,1130]].map(X).some(([n,r])=>Math.hypot(e-n,t-r)<1),vk=10,yk=eC*vk,bk=4,xk=e=>Math.min(92,Math.max(56,e*4.4)),Q=e=>document.getElementById(e),Sk=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),Ck=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,wk=matchMedia(`(pointer: coarse)`).matches,Tk=new tv({canvas:Q(`view`),antialias:!0,powerPreference:`high-performance`});Tk.shadowMap.enabled=!0,Tk.shadowMap.type=1;var Ek=Math.min(devicePixelRatio,2),eA=new t;eA.matrixWorldAutoUpdate=!1;var tA=new dp;tA.castShadow=!0,tA.shadow.mapSize.setScalar(wk?1536:2048),Object.assign(tA.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:1,far:130}),tA.shadow.bias=-.0012,tA.shadow.normalBias=.14,eA.add(tA,tA.target);var nA=new cp(60,1,.1,700),rA=function(){let e=new fi,t=new a9,n=new gS;(function(e){let[t,n,r]=ok(i5.at);e.from(t,n,r,.35);let i=`#b8323c`;e.tube(3.4,4,2,`#a8693f`,[0,1,0],void 0,6);let a=[`#f3c46c`,`#e6a951`,`#fad78f`,`#d8964a`,`#efb85f`];for(let t=0;t<6;t++)for(let n=0;n<5;n++){let r=.2+n*.39,i=4-r*.3,o=(t+.5)/6*Math.PI*2,s=n%2?[0,.17,.4,.62,.86,1]:[0,.24,.5,.74,1];s.slice(1).forEach((c,l)=>{let[u,d]=[s[l],t*7+n*3+l*2],[f,p]=[((u+c)/2-.5)*i,i*Math.cos(Math.PI/6)-.02];e.box((c-u)*i-.07,.33,.2,a[d%5],[Math.sin(o)*p+Math.cos(o)*f,r,Math.cos(o)*p-Math.sin(o)*f],[0,o,0],.07)})}e.tube(4.1,4.1,.28,ek,[0,2.1,0],void 0,6),e.cone(5.7,1.9,`#8fc7bd`,[0,6.05,0],void 0,6),e.tube(5.75,5.75,.18,i,[0,5.1,0],void 0,6),e.tube(.55,.6,.5,i,[0,7.1,0],void 0,6).cone(.85,.5,`#8fc7bd`,[0,7.55,0],void 0,6);let o=(e,t)=>[Math.sin(e/6*Math.PI*2)*t,Math.cos(e/6*Math.PI*2)*t];for(let t=0;t<6;t++){let[n,r]=o(t,3.75),[a,s]=o(t+1,3.75);if(e.tube(.09,.09,3,i,[n,3.65,r]),t!==1){e.bar([n,3.2,r],[a,3.2,s],.05,i).bar([n,2.4,r],[a,2.4,s],.035,i);for(let t=1;t<9;t++)e.bar([n+(a-n)*t/9,2.4,r+(s-r)*t/9],[n+(a-n)*t/9,3.2,r+(s-r)*t/9],.025,i,4)}}let s=.25*Math.PI*2;for(let t=0;t<8;t++)e.box(1.7,.27,.36,`#ffe9bd`,[Math.sin(s)*(3.6+t*.34),2.1-t*.27,Math.cos(s)*(3.6+t*.34)],[0,s,0])})(t),function(e){(function(e){e.from(...aE.fish);for(let t=0;t<6;t++){let n=1.45+Math.sin(t/5*Math.PI)*.6,r=t*.78-2;for(let t of[-1,1])uE(e,[[t*1.15,0,r-.1],[t*.95,n*.62,r+.15],[t*.3,n,r+.32],[0,n,r+.34]],.042,TT);t&&e.bar([0,1.45+Math.sin((t-1)/5*Math.PI)*.6,r-.44],[0,n,r+.34],.048,TT,10)}e.bar([0,1.45,-1.66],[0,1.95,-2.35],.045,TT,10).tube(.62,.62,.09,ET,[0,2.1,-2.5],[0,0,Math.PI/2],28);for(let t of[-1,1]){e.tube(.2,.2,.03,B.paper,[t*.055,2.3,-2.62],[0,0,Math.PI/2],18).tube(.1,.1,.035,B.ink,[t*.062,2.3,-2.65],[0,0,Math.PI/2],14);for(let n=0;n<6;n++)e.bar([t*.06,1.97-n%2*.1,-3.02+n*.12],[t*.06,1.87+n%2*.1,-2.9+n*.12],.022,B.ink,5);e.ring(.2,.02,eE,[t*.05,2.02,-2.2],[0,Math.PI/2,0],2)}e.bar([0,1.45,2.2],[0,2.45,2.85],.045,TT,10).box(.08,.95,.36,ET,[0,2.86,2.86],[.35,0,0]).box(.08,.95,.36,ET,[0,2.66,3.22],[1.05,0,0]),e.from(...aE.swings);for(let t of[-2.05,2.05]){uE(e,[[t,0,1.15],[t,2.45,.16],[t,2.52,0],[t,2.45,-.16],[t,0,-1.15]],.055,TT),e.bar([t,1,.75],[t,1,-.75],.035,TT,8);for(let n=0;n<6;n++)e.tube(.19,.19,.07,n%2?ET:B.yellow,[t+Math.sin(n*1.047)*.27,2.98+Math.cos(n*1.047)*.27,0],[Math.PI/2,0,0],16);e.tube(.15,.15,.1,B.yellow,[t,2.98,0],[Math.PI/2,0,0],16)}e.bar([-2.05,2.52,0],[2.05,2.52,0],.055,TT,10),e.from(...aE.slide);for(let t of[-.36,.36])uE(e,[[t,0,-1.55],[t,2.05,-.85],[t,2.6,-.62],[t,2.6,-.3],[t,1.7,-.1],[t,0,.35]],.042,TT),e.ring(.24,.1,ET,[t*1.12,2.62,-.46],[0,Math.PI/2,0],rE,[1,1,.55]);for(let t=1;t<6;t++)e.bar([-.36,t*.31,-1.55+t*.106],[.36,t*.31,-1.55+t*.106],.032,TT,8);e.box(.72,.07,.62,eE,[0,1.72,-.5]);for(let t=0;t<12;t++){let[n,r]=[dE(t/12),dE((t+1)/12)],i=Math.atan2(n[0]-r[0],r[1]-n[1]),a=Math.hypot(r[0]-n[0],r[1]-n[1])+.04;e.box(.6,.05,a,ET,[0,(n[0]+r[0])/2,(n[1]+r[1])/2],[i,0,0],0,!0);for(let t of[-.32,.32])e.box(.07,.24,a,eE,[t,(n[0]+r[0])/2+.08,(n[1]+r[1])/2],[i,0,0],0,!0)}e.from(...aE.orbit),e.tube(.14,.24,.5,B.plum,[0,.25,0],void 0,16),e.from(...aE.springs);for(let t of[-.85,.85])for(let n=0;n<5;n++)e.ring(.11,.022,ET,[t,.06+n*.075,0],[Math.PI/2+.12,0,0])})(e),function(e){let t=(t,n,r=.5)=>e.box(.12,.05,r,B.ink,[t,.025,n]);e.from(...lE.wheels),e.tube(.065,.075,1.75,tE,[0,.87,0],void 0,14).ball(.07,nE,[0,1.76,0],void 0,12).tube(.16,.18,.05,tE,[0,.03,0],void 0,16).bar([-.62,1.32,0],[.62,1.32,0],.045,tE,10),e.from(...lE.walker);for(let t=0;t<6;t++){let n=(t-2.5)*sE;uE(e,[[n,.12,-.62],[n,.3,-.7],[n,1.28,-.2],[n,1.38,-.06],[n,1.38,.06],[n,1.28,.2],[n,.3,.7],[n,.12,.62],[n,.12,-.62]],.045,tE);for(let t of[-.45,.45])e.tube(.07,.08,.12,tE,[n,.06,t],void 0,10);if(t<5)for(let r of[-.18,.18])cE.includes(t)||e.bar([n+sE/2+r,1.38,0],[n+sE/2+r,.3,0],.028,nE,8).box(.16,.04,.34,nE,[n+sE/2+r*.8,.28,.04])}e.bar([-2.5*sE,1.38,0],[2.5*sE,1.38,0],.045,tE,10),e.from(...oE(2420,.6)),t(0,-.45,.14),t(0,.45,.14),e.bar([0,.06,-.5],[0,.06,.5],.045,tE,10).bar([0,.06,-.3],[0,.42,-.36],.045,tE,10).bar([0,.42,-.36],[0,.95,.42],.035,nE,10).bar([0,.62,-.05],[0,.2,.62],.035,nE,10).bar([-.25,.95,.42],[.25,.95,.42],.03,B.ink,8).bar([-.2,.2,.62],[.2,.2,.62],.03,B.ink,8).box(.38,.06,.36,nE,[0,.47,-.46]).box(.36,.42,.06,nE,[0,.74,-.66],[-.2,0,0]),e.from(...lE.press),t(0,0,.7),e.tube(.07,.08,1.5,tE,[0,.75,0],void 0,14).ball(.075,nE,[0,1.5,0],void 0,12);for(let t of[-1,1]){uE(e,[[0,1.25,0],[t*.55,1.18,0],[t*.95,.5,0],[t*.62,.42,0]],.036,nE),e.box(.36,.06,.4,tE,[t*.86,.5,0]).box(.06,.48,.38,tE,[t*1.1,.8,0],[0,0,t*-.18]).bar([0,.42,0],[t*.26,.42,0],.03,nE,8);for(let n of[-.13,.13])e.box(.04,.24,.13,B.ink,[t*.28,.44,n],[0,0,t*.3])}e.from(...lE.bench);for(let t of[-.26,.26])uE(e,[[t,0,-.75],[t,.34,-.7],[t,.62,.55],[t,.92,.68],[t,.92,.86]],.032,nE),e.bar([t,0,.45],[t,.58,.4],.032,tE,10);for(let t=0;t<6;t++)e.box(.46,.035,.17,tE,[0,.36+t*.044,-.58+t*.2],[-.215,0,0]);for(let t of[.72,.92])e.pill(.045,.42,B.ink,[0,t,.72],[0,0,Math.PI/2]);e.from(...oE(2345,Math.PI/2,2268));for(let t of[-.42,.42])e.tube(.04,.045,1.9,tE,[t,.95,0],void 0,12);e.box(1.05,.8,.06,B.paper,[0,1.5,0]).box(.95,.16,.07,nE,[0,1.78,0]);for(let t=0;t<6;t++)e.box(.2,.17,.07,[tE,B.teal][t%2],[-.3+t%3*.3,1.52-Math.floor(t/3)*.24,0])}(e)}(t),function(e,t){let n=[`#b0704f`,`#c98a5e`,`#96605c`],[r,,i]=ok(o5),a=[fk+Math.sin(mk[3])*4.4,pk+Math.cos(mk[3])*4.4];a5.forEach((e,n)=>{let[o,s]=X(e),[c,l]=[r+(o-r)*1.1,i+(s-i)*1.1];if(aC(c,l)<6||Math.hypot(c-a[0],l-a[1])<3.6)return;let u=.8+n*17%5*.12;t.put(`stone${n%3}`,[c,wC(l)+.15,l],u*1.2,u*.78,{flip:n%2,swell:.7})}),e.from(...mk);for(let[t,r,i]of[[-.2,.12,3],[1.1,-1.03,4.1],[2.4,-2.13,5.3]])e.box(i,3.4+r,1.85,n[0],[0,(r-3.4)/2,t],void 0,.16);[[-.9,.18,-1.15,.62],[.15,.32,-1.4,.72],[1.15,.36,-1.1,.78],[2,.1,-.5,.75],[1.75,.02,.35,.72],[2.35,-.5,1.1,.85],[2.5,-.9,1.9,.8],[3,-1.5,2.6,.9],[3.2,-2.3,3.4,.85],[3.5,-2.9,4.3,.7],[-1.65,-.15,.1,.5],[-1.9,-.75,.9,.55],[-2.2,-1.4,1.6,.6],[-2.5,-1.95,2.3,.6],[-2.9,-2.5,3.1,.62],[-3.2,-3,4,.55],[-2,-2.3,.2,1],[2.2,-2.2,.4,1.1],[-1.4,-2.4,-1,1],[1.2,-2.2,-1.3,1.1]].forEach(([t,r,i,a],o)=>e.rock(a,n[o%3],[t,r,i],[1.15,.82,1],[0,o,0]));for(let[t,r,i,a]of[[-.55,-.98,1.6,.26],[.95,-2.06,2.9,.3],[-1.3,-2.08,3,.24]])e.rock(a,n[1],[t,r,i],[1.2,.8,1])}(t,n),function(e){let t=`#f4d9b0`,n=`#e2b995`,r=([e,t])=>new I(e,-t),i=yx.map(e=>r(X(e))),a=r(X([1200,1140])),o=new lu([...i.slice(0,3),a,...i.slice(11)]),s=new lu([...i.slice(2,11),a]),c=new lu([a,i[10],i[11]]),l=cw.map(([e,t],n)=>{let[[i,a],[o,s]]=[cw.at(n-1),cw[(n+1)%cw.length]],c=(.245+.025*Math.sin(n*1.7))/Math.hypot(o-i,s-a);return r([e+(s-a)*c,t-(o-i)*c])}),u=new lu(l);u.holes.push(new cu(cw.map(r))),o.holes.push(new cu(l));for(let[n,r]of[[u,`#311e39`],[o,t],[s,t],[c,t]]){let t=new hd(n).rotateX(-Math.PI/2),i=t.getAttribute(`position`);for(let e=0;e<i.count;e++)i.setY(e,ow(i.getX(e),i.getZ(e)));t.computeVertexNormals(),e.from().add(t,r,[0,.045,0])}let d=(e,t,n=3.7)=>[[n,t,e],[-n,t,e],[-n,-.09,e],[n,-.09,e]];e.from(...ok([1263,1164]),.52),e.course([d(-2.3,.059,3.92),d(2.23,.059,3.92)],`#aa7370`,`#aa7370`),e.course([d(-2.2,1.49),d(-1.25,1.49),d(2.08,.06)],`#ffebc5`,`#cc9677`),e.from(...ok([1300,950]),.4).box(5,.42,.9,n,[0,.23,0]).box(5.1,.09,1,B.brick,[0,.45,0]),e.from(...ok([1395,1020]),.2).box(1,.42,3.6,n,[0,.23,0]).box(1.1,.09,3.7,B.brick,[0,.45,0]),e.from(...ok([1300,1090]),.4).bar([-2.6,.5,0],[2.6,.5,0],.05,B.red);for(let t of[-2.4,0,2.4])e.bar([t,0,0],[t,.5,0],.045,B.red)}(t),function(e){let{stretches:t,inner:n,tread:r,rise:i,tiers:a}=h5,o=c5.south-.6;m5.forEach(t=>sk(e,t,.02,o));let s=m5[1];for(let t=0;t<8;t++)sk(e,{...s,from:s.from-.03,to:s.to+.03,outer:s.outer+.03},t?-.52*t:.05,t?-.52*t-.05:-.08,t?ik:ek,t?`#7d5670`:ek);for(let[s,c]of t){sk(e,{from:s,to:c,inner:n-.14,outer:n+.03},.045,-.12,ek,ek);for(let t=0;t<a;t++){let[l,u]=[n+r*t,-i*(t+1)];sk(e,{from:s,to:c,inner:l,outer:l+r},u,o,fy(`#efd0a8`,`#a97f86`,t/(a-1)),fy(`#c59d8e`,`#80566e`,t/(a-1))),sk(e,{from:s,to:c,inner:l+r-.1,outer:l+r+.012},u+.012,u-.06,ek,ek)}}}(t),function(e){dk(e,p5.east,[1],!0),dk(e,p5.courts,[1],!0),dk(e,p5.bandstand,[1],!0),dk(e,p5.plaza,[-1],!0),dk(e,p5.street),dk(e,p5.skate),ck(e,lk(214.7,227,2.8,.03),{slim:!0})}(t),function(e,t){sk(e,{from:332,to:350.6,inner:4.5,outer:4.76},.24,c5.north-.5,ak),ck(e,lk(332.2,350.4,4.63,.24),{height:.85,slim:!0});let n=(t,n,r,i)=>e.course(Array.from({length:19},(e,i)=>{let a=332.6+17.6*i/18,[o,s]=[dw(a,t),dw(a,n)],c=c5.north+r;return[[o[0],c,o[1]],[s[0],c,s[1]],[s[0],c-1.4,s[1]],[o[0],c-1.4,o[1]]]}),i,i);n(4.7,6.1,.46,`#8a5a3c`),n(5.96,6.16,.54,ak);for(let e=0;e<22;e++){let[n,r]=dw(333.2+e*.77,5.3+e%3*.13);t.put(e%4==2?`flower1`:`bush${e%5==4?2:e%2}`,[n,c5.north+.78+e%3*.05,r],.62,.42,{flip:e%3==0})}let{top:r,foot:i,width:a,from:o,to:s}=g5,[c,l]=[X(r),X(i)],u=Math.hypot(l[0]-c[0],l[1]-c[1]),[d,f]=[(l[0]-c[0])/u,(l[1]-c[1])/u],p=(e,t,n=0)=>[c[0]+d*e-f*t,o+(s-o)*e/u+n,c[1]+f*e+d*t],m=([e,,t])=>[e,s-.5,t],h=(t,n,r,i,a,o,s)=>e.from().course([t,n].map(e=>{let[t,n]=[p(e,r,a),p(e,i,a)];return[t,n,m(n),m(t)]}),o,s),g=a/2;h(0,u,-g,g,.02,`#fffcdc`,`#ad7b73`);for(let t of[-1,1]){let n=t*(g+.1);h(0,u,n-.1,n+.1,.16,ak,ak),t<0&&ck(e,[p(0,n,.16),p(u,n,.16)],{height:.85,slim:!0,gap:4.5})}}(t,n),function(e){for(let{from:t,to:n,height:r,railing:i}of d5){let[a,o]=[X(t),X(n)],s=wC((a[1]+o[1])/2)+r;uk(e,a,o,s,-8.2,{thick:.3,hex:`#f0cfa0`}),i&&ck(e,[[a[0],s,a[1]],[o[0],s,o[1]]],{hex:B.ink,height:.9});let c=Math.hypot(o[0]-a[0],o[1]-a[1]);e.from(a[0],0,a[1],Math.atan2(o[0]-a[0],o[1]-a[1]));for(let t=0;t<=c;t+=5)e.box(.42,s+8.3,.4,ak,[0,(s-8.1)/2,t])}let t=[[2182,1568],[2240,1608],[2287,1641],[2374,1746]].map(X);for(let n=1;n<t.length;n++)uk(e,t[n-1],t[n],.2,-3.7,{thick:.48,hex:`#885367`});ck(e,[[2300,1657],[2332,1695],[2374,1746]].map(e=>{let[t,n]=X(e);return[t,.29,n]}),{slim:!0,height:.7});let[n,r,i]=[X(f5.from),X(f5.to),X(p5.plaza.top)],a=Math.hypot(r[0]-n[0],r[1]-n[1]),[o,s]=[(r[0]-n[0])/a,(r[1]-n[1])/a],c=(i[0]-n[0])*o+(i[1]-n[1])*s,l=p5.plaza.width/2+.2,u=e=>[n[0]+o*e,n[1]+s*e];uk(e,r,X([2158,2262]),f5.height+.05,-.4),uk(e,u(-.6),u(c-l),f5.height+.05,-.4),uk(e,u(c+l),u(a+.4),f5.height+.05,-.4),e.from((n[0]+r[0])/2,0,(n[1]+r[1])/2,Math.atan2(o,s)).box(2.3,.5,a+.8,`#e09468`,[-1.15,f5.height-.23,0])}(t);let r=function(e){let t=new fi,n=_v(256,256);vv(n.getContext(`2d`),()=>{let e=yv(29),t=Array.from({length:25},()=>[e()*8-4,e()*8-4]),n=(e,n)=>{let[r,i]=t[e%4+n%4*5];return`${(e*64+r).toFixed(1)} ${(n*64+i).toFixed(1)}`};for(let t=0;t<4;t++)for(let r=0;r<4;r++){let[i,a]=[e()*6-3,e()*6-3],o=`${(t*64+32+i).toFixed(1)} ${(r*64+32+a).toFixed(1)}`;for(let[e,i]of[[0,0],[1,0],[0,1],[1,1]])ly(`M${o}L${n(t+e,r+i)}`,5.5,`#2f6b4e`)}});let r=yb(Eb(n,{repeat:!0,anisotropy:4}),{blend:!0});for(let n of e5){let i=n.map(ok);i.forEach((n,a)=>{let o=i[(a+1)%4],s=Math.hypot(o[0]-n[0],o[2]-n[2]),c=new md(s,4),l=c.getAttribute(`uv`);for(let e=0;e<l.count;e++)l.setXY(e,l.getX(e)*s/1.3,l.getY(e)*4/1.3);let u=new hc(c,r);u.position.set((n[0]+o[0])/2,c5.south+2,(n[2]+o[2])/2),u.rotation.y=-Math.atan2(o[2]-n[2],o[0]-n[0]),t.add(u),e.from();let d=Math.round(s/3);for(let t=0;t<d;t++)e.tube(.05,.05,4,`#2a6547`,[n[0]+(o[0]-n[0])*t/d,c5.south+2,n[2]+(o[2]-n[2])*t/d],void 0,6);for(let t of[2,4])e.bar([n[0],c5.south+t,n[2]],[o[0],c5.south+t,o[2]],.04,`#2a6547`)});let a=(e,t)=>[(i[e][0]+i[t][0])/2,(i[e][2]+i[t][2])/2],o=[a(0,3),a(1,2)];o.forEach(([t,n],r)=>{let[i,a]=o[1-r];e.from(t+(i-t)*.05,c5.south,n+(a-n)*.05,Math.atan2(i-t,a-n)),e.bar([-1.5,0,0],[-1.5,2,0],.05,ek).bar([1.5,0,0],[1.5,2,0],.05,ek).bar([-1.5,2,0],[1.5,2,0],.05,ek),e.bar([0,0,-.6],[0,3,-.4],.07,EO).box(1.4,.95,.06,ek,[0,3.2,-.1]).ring(.22,.025,`#ff6a2b`,[0,2.95,.18],[Math.PI/2,0,0])})}return t}(t);(function(e,t){x5.forEach(([t,n,r])=>{e.from(...ok([t,n]),r),e.box(.35,.4,.5,`#f0c9a0`,[-.7,.2,0]).box(.35,.4,.5,`#f0c9a0`,[.7,.2,0]);for(let t of[-.16,0,.16])e.box(1.9,.06,.13,B.rust,[0,.45,t]);e.box(1.9,.28,.06,B.rust,[0,.78,-.28],[-.15,0,0])});for(let t of[[2620,1480],[2690,1600],[2560,1620],[2330,1200]]){e.from(...ok(t)),e.tube(.5,.5,.09,B.paper,[0,.75,0],void 0,14).tube(.13,.2,.75,`#d9a98a`,[0,.37,0]);for(let t=0;t<4;t++)e.tube(.2,.16,.45,B.yellow,[Math.sin(t*1.57)*.95,.22,Math.cos(t*1.57)*.95])}e.from(...ok(b5),1.9),e.box(.95,1.7,.8,`#b9a2c4`,[0,.85,0]).box(.6,.4,.03,B.yellow,[0,1.1,.41]).box(1.8,.15,1.6,`#e9c9a4`,[0,.07,0]).pill(.27,.12,`#8a5a3c`,[0,1.95,0],void 0,[1.3,1,.8]).ball(.24,`#8a5a3c`,[0,2.4,.02],[.9,1.15,1]);for(let e=0;e<26;e++){let n=1890+e*9,[r,i,a]=ok([2372+e*1.9,n]);t.put(`bush${e%3}`,[r,i+.17,a],.42,.29,{flip:e%2})}for(let n=0;n<40;n++){let r=n*.71;e.from(...ok([o5[0]+Math.sin(r)*(138+n%4*14),o5[1]+Math.cos(r)*(128+n%3*14)]));let[i,a,o]=[e.base.elements[12],e.base.elements[13],e.base.elements[14]];aC(i,o)>11&&t.put(`bush${n%7?n%2:2}`,[i,a+.3,o],.78,.52,{flip:n%3==0})}})(t,n),function(e){gk.forEach(([t,n,r,i],a)=>{e.from(t,n,r,i).pipe([[0,0,0],[.03-a%3*.03,3,0],[0,6.3,0]],.1,`#67415c`,.06).tube(.13,.17,.3,`#67415c`,[0,.15,0]);for(let t of[-1,1])e.pipe([[0,6.15,0],[t*.5,6.42,0],[t,6.4,0]],.045,`#67415c`);e.lit=1;for(let t of[-1,1])e.box(.55,.13,.26,`#fff0b8`,[t,6.3,0]);e.lit=0})}(t),function(e){let[t,n]=e7.map(X),r=Math.hypot(n[0]-t[0],n[1]-t[1]),[i,a]=[(n[0]-t[0])/r,(n[1]-t[1])/r],o=Math.atan2(i,a),s=[B.paper,B.mint,B.plum,B.red,B.jeans,B.yellow,B.teal],c=(n,r,s,c)=>{let l=t[0]+i*n+a*r,u=t[1]+a*n-i*r;e.from(l,2.2,u,o+s),e.box(1.7,.58,4,c,[0,.66,0],void 0,.12),e.box(1.36,.54,2.1,`#7fd0d6`,[0,1.2,-.2],void 0,.16).box(1.34,.1,1.8,c,[0,1.5,-.2]);for(let t of[-1,1])e.box(.34,.13,.05,B.yellow,[t*.55,.74,1.99]).box(.34,.13,.05,B.red,[t*.55,.76,-1.99]).bar([t*.62,.95,.62],[t*.6,1.46,.5],.035,c,5).bar([t*.66,.95,-.2],[t*.61,1.46,-.2],.04,c,5);e.box(1.5,.12,.06,B.ink,[0,.45,2]).box(1.5,.12,.06,B.ink,[0,.45,-2]);for(let[t,n]of[[-.76,1.22],[.76,1.22],[-.76,-1.22],[.76,-1.22]])e.tube(.33,.33,.22,B.ink,[t,.36,n],[0,0,Math.PI/2],14).tube(.17,.17,.24,B.paper,[t,.36,n],[0,0,Math.PI/2],10)};for(let e=0;e<15;e++)Math.abs(8+e*7.6-84)>10&&c(8+e*7.6,-3.4,0,s[e*3%7]);for(let e=0;e<18;e++)Math.abs(52+e*3.6-84)>9&&c(52+e*3.6,6.2,.95,s[(e*5+2)%7]);[[62,9.5,B.red],[71,9.8,B.yellow],[101,9.8,B.teal]].forEach(([n,r,s])=>{let c=t[0]+i*n+a*r,l=t[1]+a*n-i*r;e.from(c,gw(c,l),l,o+Math.PI/2),e.box(3.2,1.1,2,ek,[0,.75,0]).box(3.2,1.1,.1,B.brick,[0,1.8,-.9]).box(3.5,.15,2.6,s,[0,2.45,.2]);for(let t of[-1.5,1.5])e.box(.08,1.2,.08,EO,[t,1.85,.9])});for(let n=12;n<128;n+=2.2){if(n>55&&n<92)continue;let r=t[0]+i*n+a*7.4,s=t[1]+a*n-i*7.4,c=gw(r,s);e.from(r,c,s,o),e.box(.05,.06,2.2,B.ink,[0,.95,0]);for(let t=0;t<5;t++)e.box(.04,.95,.04,B.ink,[0,.47,t*.44-.88])}}(t);let i=function(e){let[t,n]=w5.front.map(X),r=Math.hypot(n[0]-t[0],n[1]-t[1]),[i,a]=X(w5.entrance),o=Math.atan2(.802,-.598),s=new fi;s.position.set(i,0,a),s.rotation.y=o;let c=(t[0]-i)*-.598+(t[1]-a)*-.802,l=c-r,u=(l+c)/2,d=(e,t,n)=>[i+e*Math.cos(o)+n*Math.sin(o),t,a-e*Math.sin(o)+n*Math.cos(o)],f=new a9,p=new a9;p.lit=.9,f.box(r,8.2,11.5,tk,[u,8.5,-6.1]),f.box(r,3,11.5,nk,[u,2.9000000000000004,-6.1]),f.box(r+.6,.5,12.9,ek,[u,12.6,-5.65]),f.box(r,.7,.9,ek,[u,8.45,0]),f.box(r,.7,.9,ek,[u,4.75,0]);let m=[-7.2,7.2];for(let[e,t]of[[l,m[0]],[m[1],c]])for(let n of[5.15,8.850000000000001]){p.box(t-e,2.9,.1,`#6ec5bb`,[(e+t)/2,n+1.45,-.3]);for(let r=e+.3;r<t;r+=.92)f.box(.17,3.2,.75,r%2>1?`#fffdf0`:ek,[r,n+1.5,.05],[0,.18,0])}for(let e of[-4.8,0,4.8]){f.box(4.1,3.1,.12,B.deep,[e,10.5,.02]);for(let t of[-1,0,1])f.box(.09,3.1,.18,ek,[e+t*1.02,10.5,.05]);f.box(4.1,.09,.18,ek,[e,10,.05])}f.box(14.4,3.2,.1,B.deep,[0,6.7,-.2]);for(let e=-6.4;e<=6.4;e+=1.6)f.box(.12,3.2,.2,ek,[e,6.7,-.1]);f.box(13,1.25,16,ek,[0,8.9,8]),f.box(12,.06,15,`#e9c9a4`,[0,8.3-.04,8]);for(let e of[-1,1])for(let t of[4.2,9.7,15.4])f.box(.75,8.3-.6,.75,ek,[e*6.4,4.75,t]);for(let e=0;e<14;e++){let t=4.4-e*2.1500000000000004/14;f.box(10.4,.5,1,e%2?`#c9b3c4`:`#e3cfcf`,[0,t-.25,4+e*.82])}f.box(10.4,.6,4.6,`#e3cfcf`,[0,4.1000000000000005,1.9]);for(let t of[-1,1])for(let n=0;n<3;n++){f.box(2.2,1.5,3.6,ek,[t*7.1,3.5000000000000004-n*.75,5.6+n*3.7]);for(let r=0;r<4;r++)e.put(r%3?`bush${(n+r)%3}`:`flower0`,d(t*(6.6+r%2),4.4-n*.75,4.4+n*3.7+r*.75),.72,.5,{flip:r%2});for(let e=0;e<5;e++)f.ring(.38,.035,ek,[t*6.05,4.25-n*.75,4.2+n*3.7+e*.72],[0,Math.PI/2,0],Math.PI)}for(let e=l+2;e<c-2;e+=1.05)Math.abs(e)>9.5&&f.ring(.5,.04,ek,[e,3.5000000000000004,4],void 0,Math.PI);for(let[e,t]of[`#1f9a55`,B.paper,B.teal].entries()){let n=-11-e*1.5;f.tube(.05,.07,9,EO,[n,6.9,12.5]),f.box(1.25,.8,.04,t,[n+.65,10.8-(e===0?0:.5),12.5],[0,.35,.06]),e===0&&f.box(.62,.42,.05,B.yellow,[n+.65,10.8,12.51],[0,.35,.72]).ball(.17,B.jeans,[n+.66,10.8,12.52],[1,1,.25],10)}f.box(r,7.4,11.5,nk,[u,8.100000000000001,-34]),f.box(r+.6,.4,12.5,ek,[u,11.9,-34]),f.box(11,6.6,18,tk,[0,7.7,-20]),f.box(13.6,.5,.3,nk,[0,8.15,.1]),s.add(f.mesh(),p.mesh({cast:!1}));let h=_v(1664,176);vv(h.getContext(`2d`),e=>{e.translate(832,88),e.scale(5.5,5.5),U(`M-148 -12.500L148 -12.500L148 12.500L-148 12.500Z`,ek),U(`M-147 10L6 9L-57 11L145 8L147 12L15 12.500L-147 12.500Z`,`#cdb9d8`),H(`M-143 -10Q-133 -8 -122 -11Q-121 5 -132 11Q-144 4 -143 -10Z`,B.teal,2.2),U(`M-132 -8L-124 -9Q-124 3 -132 8Z`,B.deep),gy(`PREFEITURA DE CONTAGEM`,14,0,254,14.5,B.ink,2.5)});let g=new hc(new md(13.1,1.38),yb(Eb(h),{lit:.35}));return g.position.set(0,8.9,16.06),s.add(g),s}(n),a=function(e,t){let n=[];for(let e of[`fig`,`round`,`flower`,`palm`])t7.filter(([t,n])=>t===e&&aC(...X(n))>2.6).forEach(([,t,r],i)=>{let[a,o,s]=ok(t);n.push([e,a,o-.1,s,r,.94+i*7%4*.05,i*2.4,_k(a,s)?.5:1])});return function(e,t,n){let r=[];return e.forEach(([e,i,a,o,s,c,l,u=1],d)=>{let f=t.base;t.from(i,a,o,l),t.base.scale(new L(s,s*c,s)),t.lit=-1,CS[e](t,u),t.lit=0,t.base=f,e===`palm`?r.push([i,a,o,s,l]):bS[e][d%3].forEach(([t,r,u,f],p)=>{let[m,h]=[y9(l),v9(l)],g=[i+(t*m+u*h)*s,a+r*s*c,o+(u*m-t*h)*s];n.put(`${e}${(d*2+p)%dS}`,g,f*s*1.3,f*s*1.06,{flip:(d*3+p)%2==0,swell:.48,tone:.92+(d*5+p*3)%5*.04})})}),function(e){let t=[],n=[],r=[];for(let[i,a,o,s,c]of e)for(let e=0;e<12;e++){let l=e*2.4+c,u=.95-e/12*1.05,d=t.length/3;for(let c=0;c<=7;c++){let f=c/7,[p,m,h]=[v9(l)*f*3,6.05+f*(1.3*u+.55)-f*f*(1.7+(1-u)*.5),y9(l)*f*3];for(let r of[-1,0,1]){let c=.74*r;t.push(i+(p+y9(l)*c)*s,a+(m-Math.abs(r)*.3)*s,o+(h-v9(l)*c)*s),n.push(.02+f*.96,.75-e%2*.5+r*.235)}if(c<7)for(let e of[0,1]){let t=d+c*3+e;r.push(t,t+1,t+3,t+1,t+4,t+3)}}}let i=new yo;i.setAttribute(`position`,new to(new Float32Array(t),3)),i.setAttribute(`uv`,new to(new Float32Array(n),2)),i.setIndex(r);let a=new hc(i,yS);return a.castShadow=!0,a}(r)}(n,e,t)}(t,n),o=new a9,s=function(e){let t=[],n=function(){let e=[];return CO.forEach(({points:t,width:n},r)=>{for(let i=0;i+1<t.length;i++){let[[a,o],[s,c]]=[t[i],t[i+1]],l=Math.hypot(s-a,c-o);for(let t=6;t<l;t+=11.5)for(let i of[-1,1])for(let u of[0,1]){let d=i*(n/2+8+u*13),f=a+(s-a)*t/l+(c-o)/l*d,p=o+(c-o)*t/l-(s-a)/l*d,m=[f/hx(1)+1900,p/hx(1)+1900];m[0]>380&&m[0]<2350&&m[1]>1300&&m[1]<3560&&r===0||SO(...m)||aC(f,p)<26||aD(f,p,5.5)||e.some(e=>Math.hypot(e.x-f,e.z-p)<10)||e.push({x:f,z:p,row:u,turn:Math.atan2(s-a,c-o),face:-i})}}}),e}(),r=(e,t,n,r)=>{let i=Array(t).fill(0);for(let[n,a]of r)n[e]!==void 0&&(i[n[e]%t]+=1/a);return i.map((e,r)=>[e,(r*7+n*3)%t,r]).sort((e,t)=>e[0]-t[0]||e[1]-t[1])[0][2]};n.forEach((i,a)=>{let{x:o,z:s,row:c,turn:l,face:u}=i,d=n.slice(0,a).map(e=>[e,Math.hypot(e.x-o,e.z-s)]).filter(([,e])=>e<45);i.colour=r(`colour`,gO.length,a,d),i.roof=r(`roof`,4,a,d),i.tall=a%5==1||a%5==3?0:1,i.front=r(`front`,i.tall?5:4,a+i.tall,d.filter(([e])=>e.tall===i.tall));let f=i.tall?5+a%3*.55:3.1+a%2*.35,p=gO[i.colour],m=gw(o,s);e.from(o,m,s,l),e.box(yO*2,f+3,bO*2,p,[0,f/2-1.5,0]),function(e,t,n,r,i,a){if(t===0||t===2)e.cone(7.2,1.9,r,[0,n+.95,0],[0,Math.PI/4,0],4),t===2?e.box(.7,1.5,.7,i,[1.9,n+1.2,-1.6]).box(.95,.14,.95,hO,[1.9,n+1.98,-1.6]):e.bar([-1.2,n+1,1.4],[-1.2,n+3.4,1.4],.045,B.ink).bar([-1.9,n+3.1,1.4],[-.5,n+3.1,1.4],.03,B.ink).bar([-1.7,n+2.7,1.4],[-.7,n+2.7,1.4],.03,B.ink);else if(t===1){let[t,a]=[yO+.55,1.7],o=Math.atan2(a,t);for(let i of[-1,1]){e.box(Math.hypot(t,a)+.1,.17,bO*2+.9,r,[i*t/2,n+a/2+.05,0],[0,0,-i*o]);for(let s=0;s<7;s++)e.box(Math.hypot(t,a),.07,.1,fy(r,B.wine,.45),[i*t/2,n+a/2+.16,-bO+.2+s*1.5],[0,0,-i*o])}e.bar([0,n+a+.12,-bO-.45],[0,n+a+.12,bO+.45],.15,fy(r,B.paper,.2)),e.panel([-yO,n-.02,bO],[yO,n-.02,bO],[0,n+a-.1,bO],i).panel([yO,n-.02,-bO],[-yO,n-.02,-bO],[0,n+a-.1,-bO],i)}else{e.box(yO*2+.5,.2,bO*2+.5,hO,[0,n+.06,0]);for(let t of[-1,1])e.box(yO*2,.75,.2,i,[0,n+.5,t*(bO-.1)]).box(.2,.75,bO*2,i,[t*(yO-.1),n+.5,0]);let[t,r]=[a%2?1.6:-1.5,a%3?-2:1.8];e.box(1.9,.9,1.9,hO,[t,n+.6,r]).tube(.72,.85,.95,`#2f7fd0`,[t,n+1.52,r],void 0,14).tube(.5,.8,.2,`#4b9be6`,[t,n+2.08,r],void 0,14)}}(e,i.roof,f,vO[a*3%4],p,a);let h=[[u,0],[-u,0],[0,1],[0,-1]],g=([e,t])=>[e*Math.cos(l)+t*Math.sin(l),t*Math.cos(l)-e*Math.sin(l)];h.forEach((u,p)=>{let[h,_]=g(u),v=wO.some(([e,t])=>{let n=Math.hypot(e-o,t-s);return n<130&&((e-o)*h+(t-s)*_)/n>.22});if(p&&!v)return;p?(i.side=r(`side`,6,a+p*2,d),t.push([e.base.clone(),u,f,9+i.side])):t.push([e.base.clone(),u,f,i.tall?4+i.front:i.front]);let y=p<2?yO:bO,b=p<2?5.7:yO+1.4,[x,S]=[o+h*(y+xO),s+_*(y+xO)],C=n.some(e=>e!==i&&Math.hypot(e.x-x-h*3,e.z-S-_*3)<6.4)||SO(x/hx(1)+1900,S/hx(1)+1900)||((e,t)=>Math.min(...CO.flatMap(({points:n,width:r})=>n.slice(1).map(([i,a],o)=>{let[s,c]=n[o],l=Math.min(1,Math.max(0,((e-s)*(i-s)+(t-c)*(a-c))/((i-s)**2+(a-c)**2)));return Math.hypot(s+(i-s)*l-e,c+(a-c)*l-t)-r/2}))))(x,S)<.6;if(c&&!v||C)return;e.from(x,m,S,Math.atan2(h,_));let w=_O[(a*5+p)%_O.length],T=[2.6,1.3,3][(a+p)%3],E=[-b+1.4+T/2,b-1.2-T/2,.6][(a*2+p)%3],D=1.5+(a+p)%3*.18;for(let[t,n]of[[-b,E-T/2],[E+T/2,b]])n-t>.4&&e.box(n-t,2+D,.2,w,[(t+n)/2,(D-2)/2,0]).box(n-t+.08,.12,.34,hO,[(t+n)/2,D+.05,0]);let O=[B.jeans,B.rust,B.paper,B.stem,B.plum][(a+p*2)%5];if((a+p)%2){e.box(T,.09,.07,O,[E,D-.1,0]).box(T,.09,.07,O,[E,.18,0]);for(let t=0;t<=T/.24;t++)e.box(.06,D,.06,O,[E-T/2+.03+t*.24,D/2,0])}else e.box(T,D+.6,.1,O,[E,D/2-.35,0]).box(.09,D-.2,.14,fy(O,B.ink,.35),[E,D/2,0]);e.from(o,m,s,l)})});let[i,a]=X([3080,3420]);e.from(i,gw(i,a),a,.45),e.box(13,18,11,B.paper,[0,4.5,0]);for(let t=0;t<4;t++)e.box(13.2,1.9,11.2,B.teal,[0,3+t*3,0]);return e.from().tube(345,345,.1,`#8dbf44`,[0,-9.6,0],void 0,40),function(e){let[t,n]=[512,256],r=_v(t*3,n*10),i=(e,t,n=2.7,r)=>H(e,t,n*.62,r),a=(e,t=1.6,n=B.ink)=>W(e,t*.72,n),o=(e,t,n,r,o,s=0)=>{let c=`M${e} ${t+1}L${e+n} ${t-1}L${e+n-1} ${t+r}L${e+1} ${t+r+1}Z`;o?(i(c,`#ffb93f`,2),U(`M${e+2} ${t+2}h${n*.4}v${r*.5}h${-n*.4}Z`,`#ffe58a`)):(i(c,`#1f6f86`,2.6),U(`M${e+3} ${t+3}L${e+n*.6} ${t+2}L${e+3} ${t+r*.7}Z`,`#7fd0d6`)),a(`M${e+n/2} ${t}v${r}M${e} ${t+r*.45}h${n}`,1.8);for(let i=1;i<s;i++)a(`M${(e+n*i/s).toFixed(1)} ${t}v${r}`,1.1)},s=(e,t,n,r,o)=>{for(let s of[e-9,e+n]){i(`M${s} ${t-1}h9v${r+2}h-9Z`,o,2);for(let e=1;e<5;e++)a(`M${s+2} ${t+r*e/5}h5`,1.3)}},c=(e,t,n,r)=>i(`M${e-3} ${t}L${e+n+3} ${t-1}L${e+n+2} ${t+4}L${e-2} ${t+4}Z`,r,1.8),l=(e,t,n,r,a)=>{i(`M${e} ${t+1}L${e+n} ${t}L${e+n+1} ${t+r}L${e-1} ${t+r}Z`,a,2.6),U(`M${e+3} ${t+4}h${n/2-5}v${r*.36}h${5-n/2}ZM${e+n/2+2} ${t+4}h${n/2-5}v${r*.36}h${5-n/2}Z`,fy(a,B.ink,.42)),G(e+n-4,t+r*.55,1.7,1.7,B.yellow)},u=(e,t,n,r,o)=>{i(`M${e} ${t}L${e+n} ${t-1}L${e+n} ${t+r}L${e} ${t+r}Z`,o,2.6);for(let i=1;i<6;i++)a(`M${e+2} ${(t+r*i/6).toFixed(1)}l${n-4} -1`,1.4,fy(o,B.ink,.5))},d=(e,t,n,r,a)=>{for(let o=0;o<n;o++)for(let n=0;n<r;n++)i(`M${e+o*7} ${t+n*7}h6.4v6.4h-6.4Z`,a,1.4),G(e+o*7+3.2,t+n*7+3.2,1.5,1.8,B.brick)},f=(e,t,n)=>{xv(e,t,n),i(`M-6 -12L6 -12L4 0L-4 0Z`,B.rust,2),i(`M0 -11Q-14 -16 -13 -27Q-6 -25 -2 -18Q-4 -32 3 -36Q8 -28 4 -18Q10 -27 16 -24Q14 -14 0 -11Z`,B.leaf,2.2),Sv()},p=(e,t,n,r)=>{ly(`M${e} ${t}h${n}M${e} ${t+11}h${n}`,2.4,r);for(let i=0;i<=n/5;i++)ly(`M${e+i*5} ${t}v11`,1.3,r)},m=(e,t,n)=>{W(`M${e} ${t+1}h${n}v7h${-n}Z`,1.8,B.ink);for(let r=4;r<n;r+=5)W(`M${e+r} ${t+1}v7`,1.1,B.ink)},h=(e,t=`#c9685c`)=>{i(e,t,1.6,fy(t,B.wine,.5))},g=(e,t,n,r)=>{for(let i=0;i<r/5;i++)for(let r=0;r<n/10;r++)ly(`M${e+r*10+i%2*5} ${t+i*5}h7`,3,i%3?`#e08a6c`:`#b9574f`)},_=(e,t,n)=>{ly(`M${e} ${t}V${n}`,3.6,B.ink),ly(`M${e} ${t}V${n}`,2,`#c9d3dd`)},v=(e,t,n,r)=>{let i=yv(Math.round(e*7+t));for(let a=0;a<46;a++){let[o,s]=[i(),i()];G(e+o*n*(1-s*.4),t+s*r,4+i()*3,3.4+i()*2,a%3?B.stem:B.leaf)}},y=(e,t,n)=>{a(`M${e} ${t}Q${e+n/2} ${t+5} ${e+n} ${t}`,1.6),[B.red,B.paper,B.teal,B.yellow,B.pink].slice(0,Math.floor(n/13)).forEach((n,r)=>i(`M${e+4+r*13} ${t+2}h9l${r%2?0:2} 13h${r%2?-9:-13}Z`,n,1.8))},b=[(e,t)=>{e||(s(26,34,30,28,t),c(26,63,30,B.paper),l(86,36,22,56,t),m(80,27,34),d(134,26,7,3,B.paper),f(124,92,.8)),o(26,34,30,28,e,5),e||(o(140,54,34,18,!1,6),c(140,73,34,B.paper))},(e,t)=>{e||(u(18,38,62,54,B.paper),l(98,38,20,54,t),c(136,62,38,B.paper),m(134,24,42),f(184,92,.9)),o(136,34,38,27,e,6)},(e,t)=>{if(!e){i(`M16 24L112 23L112 92L16 92Z`,`#a27a94`,2),l(30,40,20,52,t);for(let e of[14,62,110])i(`M${e} 23h6V92h-6Z`,B.paper,2);p(68,78,40,B.ink),c(138,62,34,t),s(138,34,34,27,t)}o(70,40,28,24,e,4),e||o(138,34,34,27,!1,5)},(e,t)=>{e||(h(`M0 62L200 61V94H0Z`),g(4,67,190,24),l(118,36,22,56,B.paper),c(30,60,26,B.paper),c(66,60,26,B.paper),v(158,22,38,40),f(156,92,1)),o(30,32,26,27,e,4),o(66,32,26,27,e,4)},(e,t)=>{e||(u(20,60,60,33,t),l(102,60,17,33,B.brick),i(`M98 43L188 42L190 47L97 48Z`,B.paper,2),p(102,31,82,B.ink),c(24,39,36,B.paper),f(132,93,.7)),o(24,18,36,20,e,6),o(126,14,34,27,e,2),e||o(146,62,34,18,!1,5)},(e,t)=>{if(!e){for(let e of[26,86,146])s(e,18,24,20,t),c(e,39,24,B.paper);l(88,62,20,31,t),m(80,52,38),d(22,64,6,3,B.paper),c(138,82,36,B.paper)}for(let[t,n]of[26,86,146].entries())o(n,18,24,20,e&&t!==1,0);e||o(138,62,36,19,!1,6)},(e,t)=>{e||(h(`M108 9L190 8L190 93L108 93Z`,`#d98a68`),g(112,14,74,76),u(18,60,54,33,B.jeans),c(22,40,62,B.paper),l(134,60,22,33,t),m(16,49,60)),o(22,18,62,21,e,8),o(126,22,40,22,e,5)},(e,t)=>{if(!e){i(`M14 46L128 45L130 51L13 52Z`,B.paper,2),p(18,33,108,t),l(46,17,18,28,t);for(let e of[24,74])i(`M${e} 93V70Q${e+18} 56 ${e+36} 70V93Z`,`#8a6f9c`,2);l(146,60,22,33,t),c(146,40,30,B.paper),v(168,8,28,30)}o(84,18,32,22,e,3),e||o(146,18,30,21,!1,4)},(e,t)=>{e||(s(34,18,30,22,B.paper),c(34,41,30,B.paper),s(128,18,30,22,B.paper),c(128,41,30,B.paper),l(30,60,20,33,B.jeans),f(62,93,.8),u(104,62,74,31,`#e8d3b8`),m(98,53,86)),o(34,18,30,22,e,0),e||o(128,18,30,22,!1,0)},e=>{e||(l(120,34,20,59,B.teal),m(114,25,32),y(18,66,66),c(34,50,30,B.paper),_(190,10,92)),o(34,26,30,23,e,5),e||o(162,26,16,12,!1,3)},e=>{e||(h(`M0 58Q22 50 40 62Q62 60 72 76L70 94H0Z`),g(4,66,54,24),c(98,46,40,B.paper),s(98,22,40,23,B.jeans),l(158,48,20,45,B.rust)),o(98,22,40,23,e,0),e||o(30,22,24,18,!1,4)},e=>{e||(v(6,8,52,84),c(80,48,28,B.paper),c(142,48,28,B.paper),m(76,16,36),m(138,16,36),l(112,54,20,39,B.brick),f(150,93,.9),f(170,93,.7)),o(80,26,28,21,e,4),o(142,26,28,21,e,4)},e=>{if(!e){let e=`M30 94`;for(let t=0;t<9;t++)e+=`V${94-(t+1)*5}H${30+(t+1)*9}`;i(`${e}V94Z`,`#e2c3a4`,2),i(`M111 48H158V54H111Z`,B.paper,2),ly(`M32 80L112 36M112 36H156M156 36V48M112 36V48M72 58V70`,2,B.ink),l(126,16,20,32,B.jeans),l(132,60,20,33,B.rust)}o(40,18,34,22,e,6),e||o(168,60,20,16,!1,4)},e=>{e||(u(22,33,66,60,B.paper),m(16,24,78),_(104,8,92),c(126,40,44,B.paper),d(122,66,8,2,B.paper),f(184,93,.9)),o(126,18,44,21,e,7)},e=>{if(!e){i(`M20 8H98V93H20Z`,`#b98aa0`,2);for(let e of[18,94])i(`M${e} 8h6V93h-6Z`,B.paper,2);p(26,80,66,B.ink),l(34,44,20,49,B.stem),y(118,58,66),c(134,40,32,B.paper)}o(62,44,26,22,e,4),o(134,18,32,21,e,5)}],x=r.getContext(`2d`);b.forEach((e,r)=>{for(let i of[!1,!0])vv(x,a=>{if(a.translate(r%3*t,Math.floor(r/3)*n+(i?n*5:0)),a.beginPath(),a.rect(0,0,t,n),a.clip(),a.scale(t/200,n/100),!i){U(`M-4 -4H204V6Q150 9 100 7T-4 8Z`,`#9a6f8c`),U(`M-4 104V93L70 92L140 94L204 92V104Z`,`#94596a`);let e=yv(50+r);for(let t=0;t<5;t++)ly(`M${e()*180} ${14+e()*70}q9 -2 ${14+e()*16} ${e()*3}`,2,`#a9788a`)}e(i,TO[r]??B.rust)})});let S=[],C=[],w=[],T=new L;e.forEach(([e,[t,n],r,i],a)=>{let o=S.length/3,[s,c]=t?[yO+.05,bO-.04]:[bO+.05,yO-.04],l=i>8&&a%2?-1:1;for(let[a,o]of[[-1,0],[1,0],[1,1],[-1,1]])T.set(t*s+n*a*c,-.25+o*(r+.2),n*s-t*a*c).applyMatrix4(e),S.push(T.x,T.y,T.z),C.push((i%3+.004+(a*l*.5+.5)*.992)/3,1-(Math.floor(i/3)+1-o*.99)/10);w.push(o,o+1,o+2,o,o+2,o+3)});let E=new yo;return E.setAttribute(`position`,new to(new Float32Array(S),3)),E.setAttribute(`uv`,new to(new Float32Array(C),2)),E.setIndex(w),new hc(E,yb(Eb(r),{extra:`vec4 lamp = texture2D(map, vUv - vec2(0., .5)); c = mix(c, lamp.rgb, lamp.a * uDark);`}))}(t)}(o),c=yD(o);e.add(t.mesh(),o.mesh({cast:!1}),s,n.mesh(),a);let l=function(){let e=new hd(new lu(a5.map(e=>new I(X(e)[0],-X(e)[1])))).rotateX(-Math.PI/2),t=e.getAttribute(`uv`);for(let e=0;e<t.count;e++)t.setXY(e,t.getX(e)/5,t.getY(e)/5);let n=_v(512,512);vv(n.getContext(`2d`),()=>{let e=yv(3);dy(0,0,512,512,`#35bdb7`);for(let t=0;t<26;t++){let[n,r,i]=[e()*420+30,e()*480+16,24+e()*50];W(`M${n} ${r}q${i*.25} -9 ${i*.5} 0t${i*.5} 0`,5,t%3?`#8fe3d6`:`#0f8a94`)}});let r=new hc(e,yb(Eb(n,{repeat:!0}),{shaded:!0}));r.receiveShadow=!0,r.position.y=-3.12;let i=yb(function(){let e=_v(512,512);return vv(e.getContext(`2d`),()=>{let e=yv(6);dy(0,0,512,512,`#57cfd6`);let t=(t,n,r,i)=>{let a=e()*512,o=e()*10-5;for(let e of[0,-512])ly(`M${t} ${a+e}q${o} ${n/2} 0 ${n}`,r,i)};for(let n=0;n<16;n++)t(20+e()*472,60+e()*120,10+e()*14,`#239db0`);for(let n=0;n<46;n++)t(26+e()*460,50+e()*150,8+e()*15,n%5?B.paper:`#c9f6ee`);for(let e of[14,498]){ly(`M${e} -20V540`,26,B.paper);for(let t=0;t<8;t++)G(e+(e<99?13:-13),t*64+20,15,22,B.paper)}for(let e of[3,509])ly(`M${e} -20V540`,7,B.ink)}),Eb(e,{repeat:!0})}(),{}),[a,o,s]=[[],[],[]],c=0;hk.forEach(([e,t,n],r)=>{r&&(c+=Math.hypot(e-hk[r-1][0],t-hk[r-1][1]));for(let i=0;i<=6;i++){let l=i/6*2-1;if(a.push(l*n,t+.02,e+.34*(1-l*l)*Math.min(1,Math.max(0,e))),o.push(i/6,-c/2.6),r&&i){let e=r*7+i;s.push(e-6-2,e-1,e-6-1,e-6-1,e-1,e)}}});let l=new yo;l.setAttribute(`position`,new to(new Float32Array(a),3)),l.setAttribute(`uv`,new to(new Float32Array(o),2)),l.setIndex(s);let u=new a9;for(let[e,t]of[[6,.17],[11,.2],[15,.3]]){let[n,r,i]=hk[e],a=Math.round(i*7);for(let e=0;e<=a;e++){let o=e/a*2-1,s=t*(.75+e*7%5*.12);u.add(new gd(s,9,7),e%4==2?`#c4f1ea`:`#fbfff6`,[o*i,r+s*.25,n+.34*(1-o*o)+e*3%4*.07-.05],void 0,[1.35,.85,1])}}let d=new hc(new md(6.4,3.5).rotateX(-Math.PI/2).translate(0,-3.0900000000000003,5.25),yb(function(){let e=_v(512,384);return vv(e.getContext(`2d`),()=>{let e=yv(12);for(let[t,n,r]of[[330,15,30],[235,14,34]])for(let i=0;i<n;i++){let a=.12+i/(n-1)*2.9;if(t>300&&i%3==1)continue;let[o,s,c]=[256+Math.cos(a)*t*.7,26+Math.sin(a)*t*.95,r*(.7+e()*.6)];G(o,s,c*1.25,c*.62,B.paper,0,e()-.5),G(o+3,s+c*.22,c*.7,c*.2,`#a5ebe2`,0,e()-.5)}H(`M40 6Q24 60 66 74Q70 118 118 108Q140 156 190 134Q222 176 266 142Q312 172 340 130Q392 146 402 98Q452 92 448 54Q486 34 470 6Z`,B.paper,5,`#2d8f9f`);for(let e=0;e<9;e++)W(`M${80+e*44} ${40+e%3*18}q10 -16 24 0`,5,`#8fe0dc`)}),Eb(e)}())),f=new fi;f.position.set(...mk.slice(0,3)),f.rotation.y=mk[3],f.add(new hc(l,i),d,u.mesh({cast:!1}));let p=new fi;return p.add(r,f),p.userData.flow=i.uniforms.uFlow,p}(),u=function(){let[e,t]=X(y5),n=new fi;n.position.set(e,gw(e,t),t),n.rotation.y=-.25;let r=function(){let e=_v(512,512);return vv(e.getContext(`2d`),()=>{let e=yv(14);dy(0,0,512,512,`#275a72`);let t=[`#6fb3b8`,`#5a9fae`,`#83c4bd`,`#4c8ca3`,`#75a9c4`];for(let n=0;n<8;n++)for(let r=0;r<8;r++){let[i,a]=[n*64,r*64],o=()=>e()*5-2.5;U(`M${i+4+o()} ${a+4+o()}L${i+60+o()} ${a+4+o()}L${i+60+o()} ${a+60+o()}L${i+4+o()} ${a+60+o()}Z`,t[(n*5+r*3+n*r%4)%5]),e()<.4&&ly(`M${i+14} ${a+16+e()*26}l${18+e()*16} -4`,5,`#c2ebe166`)}}),Eb(e,{repeat:!0})}(),i=new hc(y7(uO.map(pO)),yb(r,{shaded:!0})),a=new hc(y7(lO.map(pO)),yb(r,{shaded:!0,extra:`c = mix(c, p.rgb * vec3(.35, .85, 1.6), uDark * .8);`}));i.castShadow=a.castShadow=i.receiveShadow=a.receiveShadow=!0;let o=new a9;o.box(6.6,.05,6.6,`#4b5f86`,[0,.03,0]);for(let e=0;e<26;e++)o.box(6.4,.012,.05,`#7f93b8`,[0,.06,-3.15+e*.252]);let s=o.mesh({cast:!1,receive:!0}),c=new a9;for(let[e,t,,n,r,i]of[...uO,...lO]){let[a,o]=[t-e,i-r];for(let[s,l,u,d]of[[(e+t)/2,i,a,0],[(e+t)/2,r,a,0],[e,(r+i)/2,o,1],[t,(r+i)/2,o,1]])c.box(d?.07:u+.07,.07,d?u+.07:.07,B.mint,[s,n,l])}let l=(e,t)=>({extra:`c = mix(p.rgb * ${e} * uLight, vec3(${t}), uDark);`}),u=_v(8,8);vv(u.getContext(`2d`),()=>dy(0,0,8,8,`#fff`));let d=Eb(u),f=new hc(y7([...uO.map(e=>mO(e,void 0,.24)),...[[-2.95,-1,0,0,-2.9,-1.2],[1.1,2.95,0,0,.9,2.9],[1.2,2.95,0,0,-2.9,-1.6]].map(e=>mO(e,.075,0))]),yb(d,l(`vec3(.3, .78, .8)`,`.05, .42, .95`))),p=new hc(y7(uO.slice(0,7).map(e=>mO(e,e[2]-.012,.06).rotateX(0))),yb(d,l(`vec3(.12, .3, .42)`,`.02, .3, .95`))),m=yb(cO(),{lit:.5}),h=new hc(y7(dO.map(([[e,t],n,r,i,a])=>{let[o,s,c]=fO[a];return new md(n,r-i,1,4).rotateY(c).translate(e+o*.03,(r+i)/2,t+s*.03)})),m),g=new a9;g.lit=.35;for(let[e,t,n]of[[.2,3.98,0],[.17,4.14,.05],[.13,4.3,-.03],[.085,4.43,.02],[.1,4,.2],[.1,4,-.2]])g.ball(e,B.paper,[-.12+n,t,n*.6],[1,1.2,1],10);for(let[[e,t],n,,r,i]of dO)for(let a=0;a<5;a++){let[o,s]=fO[i];g.ball(.09,B.paper,[e+o*.08+(a/4-.5)*n*Math.abs(s),r+.03,t+s*.08+(a/4-.5)*n*Math.abs(o)],[1.2,.55,1.2],7)}let _=g.mesh({cast:!1}),v=new hc(new md(15,15).rotateX(-Math.PI/2),new ws({color:1409279,map:aO(),transparent:!0,depthWrite:!1,blending:2,opacity:0}));return v.position.y=.09,n.add(i,a,c.mesh(),s,f,p,h,_,v),n.userData.update=(e,t)=>{m.uniforms.uFlow.value=e*.9,v.material.opacity=t*.5},n}();return e.add(i,c,l,u,r,function(){let[e,t]=[2048,512],n=_v(e,t);vv(n.getContext(`2d`),()=>{let n=yv(31),r=t=>{let n=`M-20 ${t}`;for(let r=0;r<=e;r+=128)n+=`Q${r+32} ${t+(r%256?15:-15)} ${r+128} ${t}`;return n};dy(0,0,e,t,`#b9715d`),[`#f6be85`,`#ffe3a8`,`#fff3cd`].forEach((e,n)=>U(`${r(62+n*160)}V${t+20}H-20Z`,e));for(let t=0;t<110;t++){let[t,r,i]=[n()*e,10+n()*400,30+n()*80];ly(`M${t} ${r}q${n()*16-8} ${i/2} ${n()*10-5} ${i}`,4+n()*9,n()<.5?`#fff2cf38`:`#6b355030`)}for(let t=0;t<15;t++){let r=(t+n()*.7)*(e/15);W(`M${r} 14Q${r+(t%2?14:-14)} 230 ${r+n()*24-12} ${t%4?190+n()*120:500}`,t%4?5:7,t%4?`#7d4a5c`:`#4a2b4c`)}for(let t=0;t<12;t++)W(`M${n()*e} ${140+n()*120}q70 ${-90-n()*40} 160 ${10+n()*20}`,4.5,`#5a3350`);dy(0,0,e,39,`#40283e`),ly(r(6),5,`#a99384`)});let r=Eb(n,{repeat:!0}),i=cw.length,a=cw.reduce((e,[t,n],r)=>{let[a,o]=cw[(r+1)%i];return e+t*o-a*n},0),o=[],s=[],c=[],l=[0,.02,.09,.2,.36,.56,.78,1].map(e=>e*xx.radius),u=[0];for(let e=0;e<i;e++){let[t,n]=[cw[e],cw[(e+1)%i]];u.push(u[e]+Math.hypot(n[0]-t[0],n[1]-t[1]))}let d=Math.round(u[i]/14);for(let e=0;e<=i;e++){let[[t,n],[r,f],[p,m]]=[cw[(e+i-1)%i],cw[(e+1)%i],cw[e%i]],h=Math.hypot(r-t,f-n)*Math.sign(a);l.forEach((a,g)=>{let _=a/xx.radius,v=Math.sqrt(1-(1-_)**2),[y,b]=[p-(f-n)/h*a,m+(r-t)/h*a];if(o.push(y,.045+uw(y,b,a),b),s.push(u[e]/u[i]*d,.997-.974*(v*.8+_*.2)),e<i&&g+1<l.length){let t=e*l.length+g;c.push(t,t+1,t+l.length,t+1,t+l.length+1,t+l.length)}})}let f=new yo;f.setAttribute(`position`,new to(new Float32Array(o),3)),f.setAttribute(`uv`,new to(new Float32Array(s),2)),f.setIndex(c);let p=`
    float reach = vWorld.x + vWorld.z * .77 + (mark.b - .5) * .14;
    float lipShade = smoothstep(-104.3, -103.8, reach + .026 * pow(abs(vWorld.z + 60.25), 2.));
    c *= mix(vec3(1.), vec3(.44, .3, .38), lipShade);`,m=new hc(f,yb(r,{lit:.23,extra:`
    vec3 face = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    float turn = smoothstep(-.32, .26, -face.x + .24 * face.z + (mark.b - .5) * .22);
    c *= mix(vec3(1.), vec3(.34, .23, .35), turn);
    ${p}`})),h=new hd(new lu(Array.from({length:i},(e,t)=>new I(o[(t*l.length+l.length-1)*3],-o[(t*l.length+l.length-1)*3+2])))).rotateX(-Math.PI/2),g=h.getAttribute(`position`);for(let e=0;e<g.count;e++)g.setY(e,o[(e*l.length+l.length-1)*3+1]);let _=h.getAttribute(`uv`);for(let e=0;e<_.count;e++)_.setXY(e,_.getX(e)/9,_.getY(e)/9);let v=_v(512,512);return vv(v.getContext(`2d`),()=>{let e=yv(8);dy(0,0,512,512,`#ffedc4`);for(let t=0;t<40;t++)ly(`M${e()*460} ${e()*512}q${30+e()*40} ${e()*20-10} ${60+e()*90} ${e()*16-8}`,6+e()*14,e()<.5?`#fff8e2`:`#f3d3a266`);for(let t=0;t<7;t++)W(`M${e()*300} ${40+e()*430}q90 ${e()*90-45} 200 ${e()*30-15}`,4,`#c08d84`);for(let e of[6,262])W(`M${e} 0V512M0 ${e}H512`,4,`#b98679`)}),new fi().add(m,new hc(h,yb(Eb(v,{repeat:!0}),{lit:.12,extra:p})))}()),e.userData.fountain=u.userData.update,e.userData.flow=l.userData.flow,e.userData.lamps=gk,e}();eA.add(function(){let e=new md(eT-Tw,tT-Ew,180,180).rotateX(-Math.PI/2).translate((Tw+eT)/2,0,(Ew+tT)/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)t.setY(e,nT[e]);e.computeVertexNormals();let n=new hc(e,((e,t)=>_b({uniforms:{map:{value:e},strokes:{value:t},uSunAt:fb.uSun},vertex:Tb,fragment:`
    ${mb}
    uniform sampler2D map, strokes; varying vec2 vUv; varying vec3 vFacing;
    ${pb}
    void main() {
      vec4 mark = texture2D(uBrush, vWorld.xz * .11);
      // The edge between two colours is dragged about by the bristles, so it never reads as a blur.
      vec2 drag = (texture2D(uBrush, vWorld.xz * .37).rg - .5) * .0011;
      vec3 base = texture2D(map, vUv + drag).rgb;
      float grass = smoothstep(1.06, 1.2, base.g / max(base.r, .001)) * smoothstep(1.5, 2., base.g / max(base.b, .001));
      vec2 q = vWorld.xz;
      vec4 near = texture2D(strokes, q * .19);
      vec4 wide = texture2D(strokes, mat2(.8, .6, -.6, .8) * q * .063);
      vec3 blades = base;
      blades = mix(blades, base * vec3(.42, .72, .75), max(near.r * .75, wide.r * .5));
      blades = mix(blades, base * vec3(1.65, 1.3, .7) + vec3(.03, .03, 0.), max(near.g * .8, wide.g * .55));
      vec3 plaster = base * (1. + (near.b - .5) * .3 + (wide.b - .5) * .3);
      plaster = mix(plaster, base * vec3(.62, .48, .62), near.a * .55 * smoothstep(40., 10., vDeep));
      vec3 paint = mix(plaster, blades, grass) * (1. + (mark.r - .5) * .16);
      float mask = getShadowMask();
      float sun = smoothstep(.3, .66, mask + (mix(near.b, near.r, grass) - .4) * .45);
      sun *= .86 + .14 * smoothstep(.62, .8, dot(normalize(vFacing), uSun) + (mark.b - .5) * .2);
      gl_FragColor = vec4(haze(under(paint, sun, mark.b)), 1.);
      ${gb}
    }`}))(Eb(xw),function(){let e=e=>{let t=_v(512,512).getContext(`2d`,{willReadFrequently:!0});return vv(t,()=>{dy(0,0,512,512,`#000`),e((e,t,n)=>{for(let r of[-512,0,512])for(let i of[-512,0,512])e+r>-90&&e+r<602&&t+i>-90&&t+i<602&&V(e+r,t+i,1,1,0,n)})}),t.getImageData(0,0,512,512).data},t=(e,t)=>n=>{let r=yv(e);for(let e=0;e<t;e++){let[e,t,i,a]=[r()*512,r()*512,(r()-.5)*1.5+(r()<.3?1.6:0),.5+r()*.9],o=`rgba(255,255,255,${(.45+r()*.55).toFixed(2)})`;n(e,t,()=>V(0,0,a,a,i,()=>U(`M-24 3Q-6 -7 20 -5L26 -1L8 1L22 5Q-4 7 -24 3Z`,o)))}},[n,r]=[e(t(5,330)),e(t(23,250))],i=e(e=>{let t=yv(41);dy(0,0,512,512,`#808080`);for(let n=0;n<260;n++){let[n,r,i,a]=[t()*512,t()*512,t()*.9-.45,t()<.5?`#ffffff30`:`#00000026`],[o,s]=[30+t()*70,5+t()*16];e(n,r,()=>V(0,0,1,1,i,()=>ly(`M${-o} 0Q0 ${(-s*.8).toFixed(1)} ${o.toFixed(1)} 3`,s,a)))}}),a=e(e=>{let t=yv(67);for(let n=0;n<34;n++){let[n,r,i]=[t()*512,t()*512,t()*6];e(n,r,()=>V(0,0,1,1,i,()=>W(`M-14 0Q0 -4 16 1M8 5L17 6`,2.2,`#fff`)))}}),s=new Uint8Array(1048576);for(let e=0;e<s.length;e+=4)s[e]=n[e],s[e+1]=r[e],s[e+2]=i[e],s[e+3]=a[e];let l=new _c(s,512,512);return l.wrapS=l.wrapT=cr,l.magFilter=o,l.minFilter=c,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l}()));return n.receiveShadow=!0,n.add(function(){let e=_v(1024,64);vv(e.getContext(`2d`),()=>{let e=yv(19);dy(0,13,1024,38,`#ffe9bd`);for(let t=0;t<26;t++)ly(`M${e()*1024} ${20+e()*26}l${20+e()*60} ${e()*4-2}`,3+e()*5,e()<.5?`#e9b98a`:`#fff6d9`);dy(0,40,1024,9,`#c98a78`);for(let e of[12,51])W(`M0 ${e}Q120 ${e-4} 256 ${e}T512 ${e}T768 ${e}T1024 ${e}`,e>30?7:4.6);for(let t=0;t<6;t++)ly(`M${60+t*168+e()*40} 14l${e()*6-3} 34`,3,B.ink)});let t=Eb(e,{repeat:!0}),n=[],r=[],i=[],a=(e,t,a=0,o=!1)=>{let s=e.map(X);t&&s.push(s[0]);let c=0,l=[],u=()=>{l.length>9&&l.forEach(([e,t,o,s,c],l)=>{let u=n.length/3;for(let i of[-1,1]){let[l,u]=[e+o*i*.17,t+s*i*.17];n.push(l,rT(l,u)+.012+a,u),r.push(c/5,i*.5+.5)}l&&i.push(u-2,u,u-1,u-1,u,u+1)}),l=[]};for(let e=0;e+1<s.length;e++){let[[t,n],[r,i]]=[s[e],s[e+1]],a=Math.hypot(r-t,i-n),d=Math.max(1,Math.round(a/.6)),[f,p]=[-(i-n)/a,(r-t)/a];for(let s=e&&l.length?1:0;s<=d;s++){let[e,m]=[t+(r-t)*s/d,n+(i-n)*s/d],[h,g]=[Cw(e+f*.55,m+p*.55),Cw(e-f*.55,m-p*.55)];Math.abs(h[0]-g[0])+Math.abs(h[1]-g[1])+Math.abs(h[2]-g[2])>60&&aC(e,m)>2.35&&hw(e,m)===null&&(!o||ww(e+f*.7,m+p*.7)||ww(e-f*.7,m-p*.7))?l.push([e,m,f,p,c]):u(),c+=a/d}}u()},o=([e,t],n)=>Array.from({length:40},(r,i)=>[e+Math.cos(i/40*Math.PI*2)*n,t+Math.sin(i/40*Math.PI*2)*n]);for(let e of[T5,s5,r5,n5,wx,Tx,...e5,...t5])a(e,!0);a(yx,!0,.05);for(let e of v5)for(let t of[-18,18])a(iT(e,t),!1,0,!0);for(let e of[-22,22])a(aT(_x,e),!0);Ex.forEach(({at:e,radius:t})=>a(o(e,t),!0)),a(o(vx.center,vx.radius+62),!0),a(o(i5.at,i5.yard),!0),E5.forEach(({points:e,width:t})=>{for(let n of[-1,1])a(iT(e,n*t/2/hx(1)),!1)});let s=new yo;s.setAttribute(`position`,new to(new Float32Array(n),3)),s.setAttribute(`uv`,new to(new Float32Array(r),2)),s.setIndex(i);let c=new hc(s,yb(t,{shaded:!0,bias:2}));return c.receiveShadow=!0,c}()),n}(),function(){let e=Math.round(eC/3.7),t=new Float32Array(4206),n=new Float32Array(2804),r=[];for(let i=0;i<=700;i++){let a=rC(i/700*eC);for(let r of[0,1]){let o=(r-.5)*(3.7+.2);t.set([a.x-a.tz*o,.03,a.z+a.tx*o],(i*2+r)*3),n.set([r,i/700*e],(i*2+r)*2)}i<700&&r.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}let i=new yo;i.setAttribute(`position`,new to(t,3)),i.setAttribute(`uv`,new to(n,2)),i.setIndex(r),i.computeVertexNormals();let a=new hc(i,(e=>_b({uniforms:{map:{value:e},uSunAt:fb.uSun},vertex:Tb,fragment:`
    ${mb}
    uniform sampler2D map; varying vec2 vUv; varying vec3 vFacing;
    ${pb}
    void main() {
      vec4 mark = texture2D(uBrush, vWorld.xz * vec2(.13, .17));
      vec4 wide = texture2D(uBrush, vWorld.zx * .031);
      // Further off the bricks run together, as they do to the eye.
      float brick = smoothstep(.06, .09, vUv.x) * smoothstep(.06, .09, 1. - vUv.x) * smoothstep(.06, .1, abs(vUv.x - .5));
      float soften = mix(.62 * smoothstep(11., 30., vDeep), .75 * smoothstep(8., 21., vDeep), uDark * brick);
      vec3 paint = mix(texture2D(map, vUv).rgb, texture2D(map, vUv, 3.2).rgb, soften);
      // Worn by feet: paler patches and damp ones, bigger than any brick, so the pattern never repeats.
      paint = mix(paint, paint * vec3(1.18, 1.08, .92), smoothstep(.52, .7, wide.r + (mark.b - .5) * .3) * .7);
      paint = mix(paint, paint * vec3(.8, .68, .82), smoothstep(.58, .74, 1. - wide.g + (mark.b - .5) * .4) * .6);
      float sun = smoothstep(.34, .62, getShadowMask() + (mark.b - .5) * .4);
      gl_FragColor = vec4(haze(under(paint, sun, mark.b)), 1.);
      ${gb}
    }`}))(function(){let e=1024,t=_v(e,e);return vv(t.getContext(`2d`),()=>{let t=yv(88);dy(0,0,e,e,`#7c2f43`);let n=e/20,r=[`#dc6a50`,`#cf5b49`,`#e47d59`,`#c4504a`,`#e98f66`],i=(e,r,i)=>{let a=()=>t()*5-2.5,[o,s,c,l]=[e+3,r+3,e+n-3,r+125];U(`M${o+a()} ${s+a()}L${c+a()} ${s+a()}L${c+a()} ${(s+l)/2}L${c+a()} ${l+a()}L${o+a()} ${l+a()}L${o+a()} ${(s+l)/2}Z`,i),t()<.55&&ly(`M${e+12+t()*8} ${r+14+t()*30}q${t()*6-3} 20 ${t()*8-4} ${30+t()*40}`,3+t()*7,t()<.5?`#f4a57560`:`#a62b3148`)};for(let t=0;t<20;t++)for(let a=0;a<8;a++){let o=a*128+t%2*64,s=r[(t*7+a*3+21)%5];i(t*n,o,s),o+128>e&&(dy(t*n,0,n,64,`#7c2f43`),U(`M${t*n+3} -4L${(t+1)*n-3} -4L${(t+1)*n-4} 61L${t*n+4} 60Z`,s),U(`M${t*n+3} ${o+3}L${(t+1)*n-3} ${o+4}L${(t+1)*n-3} 1028L${t*n+3} 1028Z`,s))}dy(456,0,112,e,`#d98a1f`);for(let e=0;e<8;e++)for(let n=0;n<4;n++){let[r,i]=[468+n*24,e*128+6];U(`M${r+t()*2} ${i+t()*3}L${r+15+t()*2} ${i+t()*3}L${r+14+t()*2} ${i+114+t()*3}L${r+t()*2} ${i+114+t()*3}Z`,t()<.3?`#ffe071`:`#ffcf32`)}for(let t of[455,569])ly(`M${t} 0C${t+3} 170 ${t-3} 340 ${t} 512S${t+3} 850 ${t} ${e}`,5,B.ink);for(let[n,r]of[[0,25],[999,999]]){dy(n,0,25,e,`#ffeabf`);for(let r=0;r<9;r++)ly(`M${n+6+t()*14} ${t()*e}l0 ${20+t()*60}`,4,`#e7b88b`);ly(`M${r} 0C${r+3} 170 ${r-3} 340 ${r} 512S${r+3} 850 ${r} ${e}`,6.5,B.ink),ly(`M${n?1022:2} 0V${e}`,7,B.ink)}}),Eb(t,{repeat:!0,anisotropy:16})}()));return a.receiveShadow=!0,a}(),function(){let e=X(S5),t=new gS,n=x5.map(X),r=(e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff)(11),[i,a,o]=[0,0,0];for(let s=0;s<9e3&&t.list.length<1250;s++){o--<=0&&(i=r()*eC,a=(r()<.5?-1:1)*(2.55+r()**1.5*6),o=2+Math.floor(r()**2*9));let c=rC((i+(r()-.5)*1.5+eC)%eC),l=a+(r()-.5)*1.1,[u,d]=[c.x-c.tz*l,c.z+c.tx*l];if(Math.hypot(u-e[0],d-e[1])<2.4||n.some(e=>Math.hypot(u-e[0],d-e[1])<1.45)||aC(u,d)<=2.25||!ww(u,d))continue;let f=.7+r()*.7;s%9?t.put(`tuft${Math.floor(r()*3)}`,[u,rT(u,d)-.03,d],.25*f,.17*f,{upright:1,flip:s%2}):t.put(`flower-${s%3}`,[u,rT(u,d)-.02,d],.14*f,.16*f,{upright:1,flip:s%2})}let s=t.mesh({cast:!1,round:!1});return s.frustumCulled=!1,s}(),rA);var iA=function(e,t){let n=new hc(new gd(1,32,24),e8({shadow:!1,side:1,depthTest:!1,depthWrite:!1,uniforms:{uBands:{value:eO.bands.map(e=>new yi(e))}},vertex:`varying vec3 vWorld; varying float vDeep; void main() { vWorld = position; vDeep = 0.; gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position * 400., 1.); }`,fragment:`
      uniform vec3 uBands[5];
      ${t8.COMMON}
      void main() {
        vec3 d = normalize(vWorld);
        float turn = atan(d.z, d.x) / 6.2832;
        // Five coats laid with a wide brush: each has its own ragged lower edge.
        float up = asin(clamp(d.y, -1., 1.));
        vec3 c = uBands[4];
        for (int i = 0; i < 4; i++) {
          float f = float(i);
          float wave = texture2D(uBrush, vec2(turn * (3. + f), f * .23 + up * .25)).r * .7 + texture2D(uBrush, vec2(turn * 9., f * .41 + up * 1.6)).b * .3;
          float edge = .05 + f * .085 + f * f * .022 + (wave - .5) * .11;
          c = mix(c, i == 0 ? uBands[3] : i == 1 ? uBands[2] : i == 2 ? uBands[1] : uBands[0], smoothstep(edge - .004, edge + .004, up));
        }
        c *= 1. + (texture2D(uBrush, vec2(turn * 5., up * 1.3)).b - .5) * .06;
        gl_FragColor = vec4(c, 1.);
        ${t8.END}
      }`}));n.frustumCulled=!1,n.renderOrder=-10;let r=oO(!1);r.scale.setScalar(74),r.renderOrder=-8;let i=function(){let e=_v(1024,512);sO.forEach(([t,n,r],i)=>vv(e.getContext(`2d`),e=>{e.translate(512,128+i*256),e.scale(3.1,2.4),H(t,B.paper,3.4,`#6fb3bd`),U(n,`#a9e0dc`),W(r,2.6,`#8fcfd0`)}));let t=yb(Eb(e),{clear:!0,uniforms:{uCloud:{value:new yi(1,1,1)}},extra:`c = p.rgb * uCloud;`,declare:`uniform vec3 uCloud;`}),n=[],r=[],i=[];for(let e=0;e<13;e++){let t=e*.483*2.1,a=74+e*13%5*13,[o,s]=[34+e*7%4*4,13+e*5%3*2],c=n.length/3;for(let[i,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(nO(t)*260+rO(t)*i*o,a+c*s,rO(t)*260-nO(t)*i*o),r.push(i*(e%4>1?-.5:.5)+.5,.75-e%2*.5+c*.25);i.push(c,c+1,c+2,c,c+2,c+3)}let a=new yo;return a.setAttribute(`position`,new to(new Float32Array(n),3)),a.setAttribute(`uv`,new to(new Float32Array(r),2)),a.setIndex(i),new hc(a,t)}();e.add(n,r,i,function(){let[e,t]=[2048,256],n=_v(e,t);vv(n.getContext(`2d`),()=>{let n=yv(112),r=(n,r,i)=>{let a=yv(i),o=Array.from({length:14},()=>n-r*(.3+a()*.7)),s=`M-20 ${t+20}L0 ${o[0].toFixed(1)}`;for(let t=0;t<14;t++){let[n,r]=[o[t],o[(t+1)%14]],i=t/14*e;s+=`C${(i+60).toFixed(1)} ${(n-8).toFixed(1)} ${(i+90).toFixed(1)} ${(r+4).toFixed(1)} ${((t+1)/14*e).toFixed(1)} ${r.toFixed(1)}`}return`${s}L${e+20} ${t+20}Z`};H(r(118,74,3),`#4fa6a6`,2.6,`#2b6c7c`),U(r(150,60,3),`#66bcae`),H(r(168,60,9),`#3f938c`,2.8,`#245f6e`),U(r(196,52,9),`#58ad8c`);let i=[`#fee0aa`,`#e89475`,`#ffbf62`,`#fff0cf`,`#8fcdbf`];for(let t=0;t<74;t++){let[r,a,o,s]=[30+n()*(e-90),150+n()*62,13+n()*17,12+n()*26],[c,l]=[r.toFixed(1),a.toFixed(1)];H(`M${c} ${l}v${-s.toFixed(1)}h${o.toFixed(1)}v${s.toFixed(1)}Z`,i[t%5],1.8,`#326677`),s<24&&H(`M${(r-3).toFixed(1)} ${(a-s).toFixed(1)}L${(r+o*.5).toFixed(1)} ${(a-s-8).toFixed(1)}L${(r+o+3).toFixed(1)} ${(a-s).toFixed(1)}Z`,`#d9563f`,1.7,`#326677`);for(let e=0;e<3;e++)U(`M${(r+3+e*5).toFixed(1)} ${(a-s+5).toFixed(1)}h2.6v4h-2.6Z`,`#326677`)}for(let t=0;t<90;t++){let[t,r,i]=[40+n()*(e-80),176+n()*58,.5+n()*.7];V(t,r,i,i,0,()=>{H(`M-26 12Q-36 -2 -20 -8Q-16 -22 0 -18Q16 -24 21 -8Q36 -2 26 12Q0 17 -26 12Z`,`#23765f`,2,`#1d4d55`),U(`M-22 -2Q-14 -17 0 -14Q14 -18 19 -4Q4 -8 -4 0Q-14 -4 -22 -2Z`,`#7cbd49`)})}xv(0,226),U(`M-10 0Q512 -9 1024 0T${e+10} 0V40H-10Z`,`#8dbf44`),Sv()});let r=Eb(n,{repeat:!0});r.wrapT=xi;let i=new fl(336,336,62,64,1,!0),a=i.getAttribute(`uv`);for(let e=0;e<a.count;e++)a.setX(e,a.getX(e)*-4);let o=new hc(i,yb(r,{side:1,clear:!0,extra:`c = mix(c, uHaze, .34);`}));return o.position.y=16,o}());let a=new fi;a.visible=!1;let o=aO(),s=(e,t)=>{let n=new yo;n.setAttribute(`position`,new to(new Float32Array(e.flat()),3));let r=new rl(n,new Tc({transparent:!0,depthWrite:!1,fog:!1,...t}));return r.frustumCulled=!1,a.add(r),r.material},c=_v(64,64);vv(c.getContext(`2d`),e=>{e.translate(32,32),e.scale(3.4,3.4),U(`M0 -8L1.4 -1.6L7 0L1.4 1.6L0 8L-1.6 1.4L-7 0L-1.4 -1.5Z`,`#fff`)});let l=s(Array.from({length:260},(e,t)=>{let n=t*2.39996,r=.12+Math.abs(nO(t*12.9898)*43758.5453)%1*.85;return[nO(n)*420*Math.sqrt(1-r*r),r*420,rO(n)*420*Math.sqrt(1-r*r)]}),{color:0xfff6d9,size:7,sizeAttenuation:!1,map:Eb(c)}),u=s(t.flatMap(([e,t,n,r])=>[-1,1].map(i=>[e+rO(r)*i,t+6.2,n-nO(r)*i])),{color:0xffdc6e,map:o,size:1.9}),d=oO(!0);d.position.set(150,175,330),d.scale.setScalar(58);let f=new ws({color:0xffa63d,map:o,transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),p=new hc(y7(t.map(([e,,t],n)=>{let r=new md(12,12,12,12).rotateX(-iO/2).rotateY(n*1.7).translate(e,0,t),i=r.getAttribute(`position`);for(let e=0;e<i.count;e++)i.setY(e,gw(i.getX(e),i.getZ(e))+.09);return r})),f);p.frustumCulled=!1,a.add(d,p),e.add(a);let m={dark:0,from:[...eO.from]};return{get dark(){return m.dark},get from(){return m.from},set(e){let t=tO.findIndex(([t])=>t>e),[o,s]=tO.at(t<0?-1:t-1),[c,p]=tO.at(t),h=t<0?1:(e-o)/(c-o),g=e=>s[e]+(p[e]-s[e])*h;n.material.uniforms.uBands.value.forEach((e,t)=>e.lerpColors(s.bands[t],p.bands[t],h)),fb.uLight.value.lerpColors(s.light,p.light,h),fb.uShade.value.lerpColors(s.shade,p.shade,h),fb.uHaze.value.lerpColors(s.haze,p.haze,h),i.material.uniforms.uCloud.value.lerpColors(s.cloud,p.cloud,h),m.dark=fb.uDark.value=g(`dark`),m.from=s.from.map((e,t)=>e+(p.from[t]-e)*h),fb.uSun.value.set(...m.from).normalize();let _=g(`height`)*iO/180,v=Math.hypot(m.from[0],m.from[2]);r.position.set(m.from[0]/v*rO(_)*325,nO(_)*325+6,m.from[2]/v*rO(_)*325),r.visible=_>-.25,a.visible=m.dark>.02,l.opacity=d.material.opacity=Math.max(0,m.dark*1.6-.6),u.opacity=m.dark,f.opacity=m.dark*.5}}}(eA,rA.userData.lamps),aA=0,oA=function(){let[e,t]=X(C5),[n,r]=e7.map(X),i=new fi;i.position.set(e,gw(e,t)+.02,t),i.rotation.y=Math.atan2(r[1]-n[1],-(r[0]-n[0]));let a=new a9;a.box(1.9,.72,.85,`#c9d2dc`,[0,.68,0]).box(2.05,.06,1,B.paper,[0,1.06,0]);for(let e of[-.46,.46])a.box(.8,.56,.02,B.red,[e,.68,.44]).box(.04,.2,.03,B.yellow,[e+.3,.7,.46]);a.box(.7,.16,.5,B.mint,[.52,1.16,0]).box(.75,.05,.6,B.ink,[-.4,1.11,.05]);for(let e=0;e<4;e++)a.pill(.035,.26,B.red,[-.64+e*.15,1.16,.08],[Math.PI/2,0,0]);for(let e of[-1,1])a.bar([e,0,-1.42],[e,2.3,-1.42],.03,B.brick);for(let[e,t]of[B.red,B.yellow,B.red,B.leaf].entries())a.tube(.045,.055,.24,t,[.42+e*.13,1.34,.2]).cone(.03,.08,t,[.42+e*.13,1.49,.2]);for(let e of[-.75,.75])a.ring(.2,.045,B.ink,[e,.22,.4]);for(let e of[-.92,.92])for(let t of[-.4,.4])a.bar([e,1.05,t],[e,2.3,t],.025,B.paper);a.box(.7,.32,.45,B.brick,[-1.6,.5,-.3]).tube(.17,.14,.34,B.paper,[-1.75,.17,-.3]).tube(.17,.14,.34,B.paper,[-1.4,.17,-.3]).tube(.16,.14,.3,B.red,[-1.45,.15,.25]).tube(.26,.22,.7,B.plum,[-2.1,.35,.4],void 0,12),i.add(a.mesh({receive:!0}));let o=new a9;o.lit=.8;let s=[[.86,2.28],[.83,2.45],[.72,2.64],[.5,2.8],[.24,2.89],[.01,2.92]].map(([e,t])=>new I(e,t));for(let[e,t]of[-.72,0,.72].entries())for(let n=0;n<12;n++)o.add(new pd(s,2,n/12*Math.PI*2,Math.PI/6),(n+e)%2?B.yellow:B.paper,[t,0,0],void 0,[1,1,1.12],.8);o.box(2,1.12,.05,`#ffb84a`,[0,1.72,-1.42]),o.box(2.9,.05,1.7,`#ffe2a0`,[0,2.27,0]);for(let e=0;e<17;e++)for(let t of[-1,1])o.ball(.1,e%2?B.paper:B.yellow,[-1.44+e*.18,2.22,t*.88],[1,1.2,.3],8);for(let e=0;e<9;e++)for(let t of[-1,1])o.ball(.1,e%2?B.paper:B.yellow,[t*1.48,2.22,-.72+e*.18],[.3,1.2,1],8);i.add(o.mesh());let c=new a9,l=new a9;l.lit=1;for(let e of[9.2,17.6])c.bar([e,0,1.45],[e+.06,3.5,1.45],.05,B.plum,8,.035);for(let[e,t]of[[1.4,9.2],[9.2,17.6]]){let n=n=>[e+(t-e)*n,3.45-Math.sin(n*Math.PI)*.55,1.45-(e<2?(1-n)*.9:0)];for(let e=0;e<12;e++)c.bar(n(e/12),n((e+1)/12),.012,B.ink,4);for(let e=1;e<14;e++){let[t,r,i]=n(e/14);l.ball(.085,B.paper,[t,r-.09,i],void 0,8)}}l.ball(.1,B.paper,[0,2.05,.1]),i.add(c.mesh({cast:!1}),l.mesh({cast:!1}));let u=function(){let e=_v(1440,440);return vv(e.getContext(`2d`),e=>{e.translate(720,220),e.scale(3.9,3.9),H(`M-178 -46L-60 -51L70 -47L178 -52L181 44L60 50L-80 46L-180 51Z`,B.red,5),U(`M-172 34L-40 38L90 36L176 32L176 42L60 46L-80 42L-174 46Z`,B.wine),W(`M-170 -38L-60 -43L70 -39L170 -44L173 36M-170 -38L-172 42`,2.6,B.yellow),gy(`O LENDÁRIO`,0,-33,112,11,B.paper,1.9),gy(`HOT DOG`,0,-5,214,31,B.yellow,2.5,{edge:1.5,lean:.2,drop:.9}),gy(`DO TONINHO`,0,30,236,18,B.paper,2.1,{lean:.1});for(let e of[-1,1])V(143*e,-12,.62*e,.62,-.2,()=>{H(`M-34 2Q-34 -14 -18 -13L22 -13Q36 -12 34 4Q32 16 18 15L-20 16Q-34 15 -34 2Z`,B.yellow,4),H(`M-42 -3Q-42 -10 -32 -9L32 -10Q42 -10 42 -2Q40 6 30 5L-32 6Q-42 5 -42 -3Z`,B.rust,3.4),W(`M-28 -3Q-20 -9 -12 -3T4 -3T20 -3T32 -4`,3,B.paper)})}),new hc(new md(3.6,1.1),yb(Eb(e),{lit:.92}))}();u.position.set(0,3.42,.3),i.add(u);let d=(e,t,n,r=0)=>(e.position.set(t,0,n),e.rotation.y=r,i.add(e),e),f=d(new cx(`toninho`,`cook`),-.36,-.75),p=d(new cx(`helper`,`stand`,{scale:130}),.56,-.95);f.position.y=.26,p.position.y=.16,f.treads=p.treads=!1;for(let e=0;e<24;e++)d(new cx(`line${e%12}`,`stand`,{scale:130}),1.2+e*.7,e?.95+Math.sin(e*1.9)*.18:.8,e?-Math.PI/2+Math.sin(e*2.7)*.5:-2.2);let m=new fi;for(let[e,t]of[`grandma`,`grandpa`].entries())m.add(d(new cx(t,`stand`,{scale:130}),17.849999999999998+e*.1,.75+e*.62,-Math.PI/2+(e?.45:-.45)));return m.visible=!1,i.add(m),i.userData.couple=m,i.userData.update=e=>f.show(`cook`,e*5/(Math.PI*2)),i}(),sA=function(){let e=new fi,t=gE.map(t=>{let n=new fi;for(let[e,r]of Object.entries(t))(r||![`slider`,`hanger`].includes(e))&&n.add(mE[e](r));return e.add(n),n}),[n,,r]=aE.swings;return e.userData.update=(i,a,{x:o,z:s})=>{if(e.visible=Math.hypot(o-n,s-r)<95,e.visible){t.forEach((e,t)=>{e.visible=t===a});for(let e of t[a].children)e.userData.update?.(i)}},e}(),cA=function(){let e=new fi,t=x5.map(([t,n,r],i)=>{let[a,o]=X([t,n]),s=new fi;return s.position.set(a,gw(a,o),o),s.rotation.y=r,e.add(s),{x:a,z:o,parties:wD.map((e,t)=>{let n=e[(i*3+(i>>2))%4];if(!n)return null;let r=SD[(i+t*2)%SD.length],a=CD[(i*3+t)%CD.length],o=new fi().add(...xD[n](...n===`couple`?[a,r]:n===`friends`?[r,SD[(i+t*2+2)%SD.length]]:[i%2?r:a]));return s.add(o),o}),shown:-1}});return e.userData.update=(e,n)=>{for(let r of t){let t=Math.hypot(r.x-n.x,r.z-n.z)>45;r.shown===e||r.shown>=0&&!t||(r.shown=e,r.parties.forEach((t,n)=>{t&&(t.visible=n===e)}))}},e}();eA.add(oA,sA,cA,function(){let e=new fi,t=(t,n,r,i,a)=>{let o=new fi().add(...t);o.position.set(n,r,i),o.rotation.y=a,e.add(o)};return TD.forEach(([e,n,r],i)=>{let[a,o]=dw(e,h5.inner+h5.tread*(n+1)-.24),[s,c]=dw(e,20),[l,u]=[SD[i%SD.length],CD[(i*3+1)%CD.length]],d=xD[r](...r===`friends`?[l,SD[(i+2)%SD.length]]:[u,l]);t(d,a,-h5.rise*(n+1)-.44,o,Math.atan2(s-a,c-o))}),ED.forEach(([e,n],r)=>{let[i,a]=X(e);t([new cx(r%2?SD[r*2%SD.length]:CD[r%CD.length],`stand`,{scale:90})],i,gw(i,a),a,n)}),t([[-5.18,1.57],[-3.62,-1.57],[.58,-1.57]].map(([e,t],n)=>{let r=bD(n%2?CD[1]:SD[n],`chat`,0,t);return r.position.set(e,.02,1.8),r}),EE.x,EE.y,EE.z,EE.turn),e}());var[lA,uA]=fb.uLamps.value,dA=Math.PI*2,fA=new cx(`kid`,`run`,{scale:215});eA.add(fA);for(let[e,t]of[[`run`,0],[`run`,4],[`left1`,4],[`left2`,4],[`right1`,4],[`right2`,4],[`flung`,0],[`dazed`,0]])b8(`kid`,e,t,215);function pA(e,t,n,r){let i=_v(e*64,t*64);return vv(i.getContext(`2d`),()=>{let i=yv(r);dy(0,0,e*64,t*64,B.paper);let a=()=>(i()*9-4.5).toFixed(1);for(let r=0;r<e;r++)for(let e=0;e<t;e++)if((r+e)%2){let[t,o]=[r*64,e*64];H(`M${t} ${o}l${a()} ${a()}L${t+64} ${o}l${a()} ${a()}L${t+64} ${o+64}l${a()} ${a()}L${t} ${o+64}l${a()} ${a()}Z`,n,2.4),ly(`M${t+12} ${o+18+i()*20}l${26+i()*14} -5`,5,`#ffffff30`)}W(`M3 3H${e*64-3}V${t*64-3}H3Z`,7)}),Eb(i)}eA.add(function(){let e=new hc(new md(3.7,.6).rotateX(-Math.PI/2).translate(0,.045,.15),yb(pA(10,2,B.ink,4),{shaded:!0,bias:1}));e.receiveShadow=!0;let t=new fi().add(e);return iC(t,0,0),t}());var mA=new fi,hA=[];{let[e,t]=X(S5);mA.position.set(e,gw(e,t),t);let n=new a9,r=new hc(new md(2.3,2.3).rotateX(-Math.PI/2).translate(0,.06,.1),yb(pA(6,6,B.red,8),{shaded:!0,bias:1}));r.receiveShadow=!0,mA.add(r),n.box(.62,.34,.42,`#d98a3a`,[0,.24,0]).box(.66,.06,.46,B.rust,[0,.42,0]).ring(.27,.028,B.rust,[0,.42,0],void 0,Math.PI);for(let e of[.16,.24,.32])n.box(.64,.02,.44,B.yellow,[0,e,0]);for(let[e,t,n]of[[-1.7,.2,`mate0`],[1.2,.5,`mate1`],[-1.05,1.5,`mate2`],[.95,1.75,`mate3`]]){let r=new cx(n,`picnic`);r.position.set(e,0,t),r.rotation.y=Math.atan2(-e,-t),mA.add(r),hA.push(r)}let i=new cx(`teacher`,`wave`);i.position.set(-2.5,0,1.9),i.rotation.y=2.2,mA.add(i),mA.userData.teacher=i,n.tube(.09,.11,.05,B.plum,[-.75,.13,-.75]).cone(.11,.09,B.plum,[-.75,.4,-.75]).ring(.07,.012,B.ink,[-.75,.48,-.75]),n.lit=1,n.tube(.08,.08,.2,`#ffe6a0`,[-.75,.25,-.75]),mA.add(n.mesh()),a6.forEach((e,t)=>{let n=_9(e);n.position.set(Math.cos(t*1.05)*.8,.2,Math.sin(t*1.05)*.8),n.userData.kind=e,mA.add(n)}),eA.add(mA)}var gA=[[lT,[0],vx.center,7.4,3.4,0],[lT,[1],vx.center,5.6,3,2.6],[lT,[2],y5,5.6,3.2,1],[uT,[1],y5,7.4,-3,4],[uT,[3],Cx,hx(Cx[2]),3.4,2]].map(([e,t,n,r,i,a])=>{let{root:o,ride:s}=e(...t);o.scaleOf=94,eA.add(o);let[c,l]=X(n);return(t,n)=>{let u=a+n*i/r;o.position.set(c+Math.sin(u)*r,0,l+Math.cos(u)*r),o.position.y=gw(o.position.x,o.position.z)+.04,o.rotation.y=u+(i>0?Math.PI/2:-Math.PI/2),e===lT?s({},t,n,i*.3,.9):s(n*1.4+a)}});{let e=new Sl(cw.slice(Sx[0],Sx[1]).map(([e,t])=>new L(e,0,t))),[t,n]=[new L,new L];for(let[r,i]of[[3,0],[2,1]]){let{root:a,ride:o}=uT(r);a.scaleOf=65,eA.add(a),gA.push((r,s)=>{let c=(s/8.4+i/2)*dA,l=.5-.5*Math.cos(c);e.getPointAt(l,t),e.getTangentAt(l,n);let u=.5-.5*Math.cos(l*dA*3),d=i?.85+.44*u:.09+.58*u,f=t.x-n.z*d,p=t.z+n.x*d;a.position.set(f,gw(f,p)+.06,p);let m=c%dA,h=e=>{let t=Math.min(1,Math.max(0,m-e+.5));return t*t*(3-2*t)};a.rotation.y=Math.atan2(n.x,n.z)+Math.PI*(h(Math.PI)+h(dA)+h(0)-1),o(c*2)})}}var _A=(()=>{let e=_v(64,64);return vv(e.getContext(`2d`),e=>{e.translate(32,33),e.scale(1.5,1.5),H(`M-12 8Q-20 2 -14 -6Q-13 -15 -4 -13Q3 -20 10 -12Q19 -10 15 0Q18 10 8 12Q0 18 -5 11Q-10 13 -12 8Z`,B.paper,2.6),W(`M-5 -2q5 4 10 -2`,2,B.yellow)}),new rl(new yo().setAttribute(`position`,new to(new Float32Array(120),3)),new Tc({map:Eb(e),size:.17,transparent:!0,alphaTest:.4}))})(),vA=[],$={state:`loading`,t:0,s:0,x:0,lane:1,v:0,time:0,basket:[],phase:0,live:[],strollers:[],food:[],lap:0,finish:0,fall:0};function yA(e){$.state=e,document.body.dataset.state=e}var bA={popcorn:.55};function xA(e,t){let n=gT({...e,at:t},$.t,0,e=>v7.play(e));return Object.assign(n,{stroller:!0,stroll:pT[e.look],met:0,pace:bA[e.kind]??n.pace,side:e.side}),e.kind===`popcorn`&&(n.stroll={until:11,hello:Z([`Olha a pipoca!`,``,`Pipoca quentinha!`,``,``],[`Popcorn here!`,``,`Nice warm popcorn!`,``,``])}),eA.add(n.root),$.live.push(n),$.strollers.push(n),n}function SA(e){let t=$.s/eC;pT.forEach((n,r)=>{if(n.gone||t<n.from||t>=n.until-.6||$.strollers.some(e=>e.stroll===n))return;let i=(n.until-t)*eC/nv($.s+eC);for(let t=e??$.s+135;t<$.s+eC-15;t+=9)if($.strollers.every(e=>{let r=((t-e.s)%eC+eC)%eC,a=r+(n.pace-e.pace)*i;return Math.min(r,a)>30&&Math.max(r,a)<eC-30}))return xA({kind:`walkers`,look:r,side:Math.random()<.5?-1:1},t)})}var CA=()=>$.strollers.map(e=>{let t=e.s-$.s,n=nv($.s+t/2);return $.s+t*n/(n-e.pace)});function wA(e){e.greeted=!0;let{hello:t,bye:n,until:r}=e.stroll,i=n&&(e.s+5)/eC>=r-.05?n:t[e.met%t.length];i&&rj(i,e.root.position,e.root)}var TA;function EA(e){Q(`place`).textContent=e,Q(`place`).classList.add(`show`),clearTimeout(TA),TA=setTimeout(()=>Q(`place`).classList.remove(`show`),2100)}var ej,tj=new L,nj=null;function rj(e,t,n=null){nj=n,tj.copy(t).setY(2.1),Q(`bubble`).textContent=e,Q(`bubble`).classList.add(`show`),clearTimeout(ej),ej=setTimeout(()=>Q(`bubble`).classList.remove(`show`),1300)}var ij;function aj(){v7.unlock(),function(){for(let e of $.live)eA.remove(e.root),e.extra&&eA.remove(e.extra);for(let e of $.food)eA.remove(e.mesh);let e=Math.min(xM??0,9.75)*eC;Object.assign($,{s:e,x:0,lane:1,v:0,time:0,basket:[],live:[],strollers:[],food:[],fed:e-60,lap:Math.floor(e/eC),finish:0,fall:0,deal:wT(nv,e)}),pT.forEach(e=>{e.gone=!1}),oA.userData.couple.visible=e>=bk*eC,xM===vk?($.basket=[...a6],$.next={at:1/0}):(xA({kind:`popcorn`,look:0,side:1},e+296),SA(e+62),$.next=$.deal(CA())),yj(),wj=0,fA.lean=0,fA.visible=!0}(),aA=0,xM===null&&d9.begin(),yA(`running`),function(e,t){Q(`hint`).textContent=e,Q(`hint`).classList.add(`show`),clearTimeout(ij),ij=setTimeout(()=>Q(`hint`).classList.remove(`show`),t)}(wk?Z(`Deslize o dedo para desviar`,`Swipe to dodge`):Z(`Use ← e → para desviar`,`Use ← and → to dodge`),3600)}function oj(e){if($.state!==`running`||$.finish)return;let t=Math.min(2,Math.max(0,$.lane+e));t!==$.lane&&v7.play(`lane`),$.lane=t}function sj(e){e.hit=!0,e.root.position.y=0,e.root.rotation.x=0,$.fall=1e-4,$.shove=Math.sign($.x-e.x)||1,v7.play(`bump`),e.kind===`dog`&&v7.play(`bark`),navigator.vibrate&&navigator.vibrate([70,40,120]),rj(e.says[Math.floor($.t*7)%e.says.length],e.root.position),e.pops&&function(e){vA.length=0;for(let t=0;t<40;t++)vA.push({p:e.clone().setY(1.2),v:new L((Math.random()-.5)*4,2.5+Math.random()*3,(Math.random()-.5)*4)})}(e.root.position),Q(`place`).classList.remove(`show`),Q(`hint`).classList.remove(`show`),yA(`fallen`)}var cj=[[.35,Z(`Já?!`,`Already?!`)],[1,Z(`Nem uma volta!`,`Not even a lap!`)],[2,Z(`Pegando o jeito`,`Getting the hang of it`)],[4,Z(`Tá com fôlego!`,`Good lungs!`)],[7,Z(`Que pique!`,`What a pace!`)],[vk,Z(`Quase lá!`,`So close!`)]];function lj(){let e=$.s>=yk,t=Math.floor(Math.min($.s,yk)),n=Math.min(vk,Math.floor($.s/eC));if(Q(`verdict`).textContent=e?Z(`Dez voltas!`,`Ten laps!`):cj.find(([e])=>$.s/eC<e)[1],Q(`r-laps`).textContent=`${n}/${vk}`,Q(`r-far`).textContent=`${h9(t)} m`,Q(`r-food`).textContent=`${$.basket.length}/${a6.length}`,yA(`result`),Q(`ranking`).replaceChildren(),xM!==null){Q(`join`).hidden=Q(`rename`).hidden=!0,Q(`record`).textContent=e?Z(`É assim que termina para quem completa as 10 voltas.`,`This is how it ends if you finish all 10 laps.`):``,Q(`note`).textContent=Z(`Você começou do meio, então esta não vale para o placar.`,`You started partway, so this one doesn't count for the leaderboard.`),xM=null,history.replaceState(null,``,location.pathname);return}let r=a6.filter(e=>!$.basket.includes(e)).map(e=>g9[e]),i=Number(localStorage.getItem(`best-metres`))||0,a=r.join(`, `).replace(/, ([^,]*)$/,Z(` e $1`,` and $1`)),o=Z(`Chegou pro piquenique em ${Ck($.time)}${a?`. Faltou ${a}.`:` com a cesta completa!`}`,`You made it to the picnic in ${Ck($.time)}${a?`. Missing: ${a}.`:` with a full basket!`}`),s=i?Z(`Novo recorde! O anterior era ${h9(i)} m.`,`New record! The last one was ${h9(i)} m.`):Z(`Primeiro recorde registrado.`,`Your first record is set.`);Q(`record`).textContent=e?o:t>i?s:Z(`Seu recorde é ${h9(i)} m.`,`Your record is ${h9(i)} m.`),t>i&&localStorage.setItem(`best-metres`,t),$.score=[t,Math.max($.time,function(e){let t=0;for(let n=0;n<e;n+=10)t+=Math.min(10,e-n)/nv(n+5);return t}(t))],Q(`nickname`).value=d9.name,d9.name?gj(d9.name):(dj(Z(`Coloque um apelido para entrar no placar`,`Pick a nickname to join the leaderboard`)),hj())}var uj={name:Z(`Esse apelido não dá. Tente outro.`,`That nickname won't do. Try another one.`),taken:Z(`Esse apelido já tem dono. Tente outro.`,`That nickname is taken. Try another one.`),slow:Z(`Calma! Tente de novo daqui a um minuto.`,`Easy! Try again in a minute.`),run:Z(`Não deu para conferir essa corrida.`,`This run couldn't be checked.`),offline:Z(`O placar não respondeu. Seu recorde ficou guardado aqui.`,`The leaderboard didn't answer. Your record is saved here.`)};function dj(e){Q(`join`).hidden=!1,Q(`rename`).hidden=!0,Q(`note`).textContent=e}var fj=({metres:e,seconds:t})=>e>=Math.floor(yk)?Z(`10 voltas em ${Ck(t)}`,`10 laps in ${Ck(t)}`):`${h9(e)} m`;function pj(e,t,n){let r=document.createElement(`li`);r.classList.toggle(`you`,!!n);for(let n of[Z(`${e}º`,`${e}.`),t.name,fj(t)])r.appendChild(document.createElement(`span`)).textContent=n;return r}function mj(e,{top:t,you:n},r){let i=t.slice(0,r).map((e,t)=>pj(t+1,e,e.you));n&&n.rank>r&&i.push(pj(n.rank,n,!0)),e.replaceChildren(...i)}async function hj(){let e=$.score,t=await d9.top();$.score!==e||$.state!==`result`||t.error||Q(`ranking`).children.length||mj(Q(`ranking`),t,3)}async function gj(e){let t=$.score;Q(`join`).hidden=!0,Q(`note`).textContent=Z(`Conferindo o placar…`,`Checking the leaderboard…`);let n=await d9.send(e,...t);if($.score!==t||$.state!==`result`)return;if(n.error){[`name`,`taken`].includes(n.error)?dj(uj[n.error]):Q(`note`).textContent=uj[n.error]??uj.offline,hj();return}d9.name=e,Q(`rename`).hidden=!1;let{you:{rank:r},total:i}=n,a=i>1?Z(`Você está em primeiro!`,`You're in first place!`):Z(`Você abriu o placar!`,`You're the first on the leaderboard!`);Q(`note`).textContent=r===1?a:Z(`Você está em ${r}º de ${i}.`,`You're number ${r} of ${i}.`),mj(Q(`ranking`),n,3)}Q(`join`).onsubmit=e=>{e.preventDefault();let t=Q(`nickname`).value.trim();Q(`nickname`).blur(),t&&gj(t)},Q(`rename`).onclick=()=>{dj(Z(`Qual vai ser o apelido?`,`What will your nickname be?`)),Q(`nickname`).focus()},Q(`open-board`).onclick=async()=>{yA(`board`),Q(`all`).replaceChildren(),Q(`all-note`).textContent=Z(`Buscando o placar…`,`Loading the leaderboard…`);let e=await d9.top(),t=e.total>1?Z(`pessoas já correram`,`people have run so far`):Z(`pessoa já correu`,`person has run so far`);Q(`all-note`).textContent=e.error?Z(`O placar não respondeu. Tente de novo daqui a pouco.`,`The leaderboard didn't answer. Try again in a bit.`):e.total?`${e.total} ${t}`:Z(`Ninguém correu ainda. Abra o placar!`,`Nobody has run yet. Be the first!`),e.error||mj(Q(`all`),e,10)},Q(`close-board`).onclick=()=>yA(`title`);var _j=Q(`list`),vj={};function yj(e){for(let t of a6)vj[t].classList.toggle(`got`,$.basket.includes(t)),vj[t].classList.toggle(`up`,t===e)}var bj=new L,xj=new L,Sj=new L,Cj=new L,wj=0,[Tj,Ej]=X(w5.entrance),eM=[.802,-.598],tM=Q(`map`),nM=nC.map(([e])=>e),rM=nC.map(([,e])=>e);tM.setAttribute(`viewBox`,`${Math.min(...nM)-9} ${Math.min(...rM)-9} ${Math.max(...nM)-Math.min(...nM)+18} ${Math.max(...rM)-Math.min(...rM)+18}`);var iM=`M${nC.map(e=>e.map(e=>e.toFixed(1)).join(` `)).join(`L`)}Z`;tM.innerHTML=`<path class="edge" d="${iM}"/><path class="path" d="${iM}"/><path class="done" pathLength="1" d="${iM}"/><circle class="dot" r="9"/>`;var aM=tM.querySelector(`.done`),oM=tM.querySelector(`.dot`),sM={skate:`roll`,ollie:`roll`,bike:`bike`,passer:`bike`,crosser:`bike`},cM=[`ball`,`toddler`,`baby`];function lM(e){$.t+=e,($.state===`title`||$.state===`board`)&&function(e){let t=nA.aspect>1,n=Tj+eM[0]*35,r=Ej+eM[1]*35,i=gw(n,r);fA.position.set(n,i+.02,r),fA.rotation.y=Math.atan2(eM[0],eM[1]),fA.visible=!0,fA.flip=!1,fA.close=null,fA.air=0,fA.lean=0,fA.show(`run`,$.t*9/dA);let a=Math.sin($.t*.25)*.6,o=t?5.6:7.6,s=t?1.9:.15;Sj.set(n+eM[0]*o-eM[1]*(a*.5)-.598*s,i+1.25,r+eM[1]*o+eM[0]*(a*.5)-.802*s),Cj.set(n-eM[0]*6-.598*s,i+(t?2.4:.62),r-eM[1]*6-.802*s),bj.copy(Sj),xj.copy(Cj)}(e),aA=Sk(aA,[`title`,`board`].includes($.state)?0:Math.min(vk,$.s/eC),4,e),iA.set(aA),function(){let e=rC($.s),t={roll:[0,0],bike:[0,0]};for(let e of $.live){let n=Math.abs(e.s-$.s),r=Math.max(-.8,Math.min(.8,(e.x-$.x)/3)),i=sM[e.kind];i&&e.root.visible&&1-n/22>t[i][0]&&(t[i]=[1-n/22,r]),!e.heard&&n<13&&$.state===`running`&&(e.heard=!0,cM.includes(e.kind)&&v7.play(`laugh`,r),e.kind===`ollie`&&v7.play(`trick`,r))}let[n,r]=$.finish?[mA.position.x,mA.position.z]:[e.x,e.z];v7.hear({x:n,z:r,tx:e.tx,tz:e.tz,dark:iA.dark,wheels:t,t:$.t})}();let t=$.state===`title`||$.state===`board`?fA.position:rC($.s),n=CT($.s);sA.userData.update($.t,n,t),cA.userData.update(n,t),rA.userData.fountain($.t,iA.dark),oA.visible=aA>3.5,oA.visible&&oA.userData.update($.t),$.state===`running`&&(function(e){$.time+=e;let t=nv($.s);$.v=Sk($.v,t,2.4,e);let n=Math.floor($.phase/Math.PI);for($.s+=$.v*e,$.phase+=e*(3.5+$.v*.95),Math.floor($.phase/Math.PI)!==n&&v7.play(`step`),$.x=Sk($.x,wS[$.lane],9+$.v*.35,e);$.next.at-$.s<xk($.v)&&$.next.at<yk-14;){let e=$.next,n=gT(e,$.t,(e.at-$.s)/t,e=>v7.play(e),$.strollers);$.next=$.deal(CA()),eA.add(n.root),n.extra&&eA.add(n.extra),$.live.push(n);let r=a6.filter(e=>!$.basket.includes(e));if(r.length&&!$.food.length&&e.next<yk-14&&e.at-$.fed>120){let t=r[Math.floor(Math.random()*r.length)],n={s:(e.at+e.next)/2+1,lane:Math.floor(Math.random()*3),kind:t,mesh:_9(t)};$.fed=n.s,n.mesh.scale.setScalar(1.9),iC(n.mesh,n.s,wS[n.lane]),eA.add(n.mesh),$.food.push(n)}}SA();for(let e of $.live){let t=e.s-$.s;if(Math.abs(t)<e.box[1]+.12&&Math.abs(e.x-$.x)<e.box[0]+.12)return sj(e);e.stroller&&!e.greeted&&t>0&&t<Math.max(12,$.v*1.15)&&wA(e)}$.live=$.live.filter(e=>e.s-$.s>-9||e.stroller&&function(e){return e.met++,$.s/eC>=e.stroll.until-.05?(e.stroll.gone=!0,$.strollers=$.strollers.filter(t=>t!==e),e.stroll===pT[0]&&(oA.userData.couple.visible=!0),!1):(e.s+=eC,e.greeted=e.heard=!1,Math.random()<.5&&(e.side=-e.side),!0)}(e)?!0:(eA.remove(e.root),e.extra&&eA.remove(e.extra),!1)),$.food=$.food.filter(e=>{let t=e.s-$.s;return Math.abs(t)<.7&&Math.abs(wS[e.lane]-$.x)<.62?($.basket.push(e.kind),v7.play(`pick`),yj(e.kind),a6.every(e=>$.basket.includes(e))&&(EA(Z(`Cesta completa!`,`Basket full!`)),v7.play(`lap`)),eA.remove(e.mesh),!1):t<-6?(eA.remove(e.mesh),!1):!0});let r=Math.floor($.s/eC);r>$.lap&&r<vk&&($.lap=r,EA(r===9?Z(`Última volta!`,`Last lap!`):r===bk?Z(`Abriu o lendário Hot Dog do Toninho!`,`Toninho's legendary hot dogs are open!`):Z(`Volta ${r+1}: mais rápido!`,`Lap ${r+1}: faster!`)),v7.play(`lap`)),$.s>=yk&&function(){$.finish=1e-4,$.from=fA.position.clone(),v7.play(`finish`),Q(`place`).classList.remove(`show`),Q(`hint`).classList.remove(`show`),mA.children.forEach(e=>{e.userData.kind&&(e.visible=$.basket.includes(e.userData.kind))});for(let e of $.live)eA.remove(e.root),e.extra&&eA.remove(e.extra);$.live=$.strollers=[],yA(`arriving`)}()}(e),$.state===`running`&&(function(e){iC(fA,$.s,$.x),fA.position.y=.05;let t=wS[$.lane]-$.x,n=Math.abs(t)>.3?Math.sign(t):0;wj=Sk(wj,n,n?26:10,e);let r=Math.abs(wj)>.62?2:+(Math.abs(wj)>.2);fA.flip=!1,fA.close=4,fA.show(r?`${wj>0?`right`:`left`}${r}`:`run`,$.phase/dA),fA.lean=wj*.08}(e),function(e){let t=nA.aspect>1,n=rC($.s),r=rC($.s+7),i=Math.hypot(r.x-n.x,r.z-n.z),[a,o]=[(r.x-n.x)/i,(r.z-n.z)/i],s=t?5.2:5.3,c=$.x*.62;Sj.set(n.x-a*s-o*c,t?2.9:3.05,n.z-o*s+a*c),Cj.set(n.x+a*9-o*c*.7,t?1.05:1.5,n.z+o*9+a*c*.7),$.time<.05&&(bj.copy(Sj),xj.copy(Cj)),bj.lerp(Sj,1-Math.exp(-16*e)),xj.lerp(Cj,1-Math.exp(-13*e))}(e),function(){Q(`time`).textContent=`${Z(`Volta`,`Lap`)} ${Math.min(vk,Math.floor($.s/eC)+1)}/${vk}`,Q(`far`).textContent=`${h9(Math.floor($.s))} m`;let e=$.s%eC/eC,[t,n]=[rC($.s).x,rC($.s).z];oM.setAttribute(`cx`,t),oM.setAttribute(`cy`,n),aM.setAttribute(`stroke-dasharray`,`${e} 1`),tM.classList.toggle(`last`,$.s>=yk-eC)}())),$.fall?function(e){$.fall+=e;let t=Math.min(1,$.fall/.55);iC(fA,$.s-t*1.7,$.x+$.shove*t*.35),fA.position.y=.05+Math.sin(t*Math.PI)*.75,fA.rotation.y+=Math.PI*t*.86,fA.flip=t<1&&$.shove<0,fA.close=t<1?null:0,fA.air=fA.position.y-.05,fA.show(t<1?`flung`:`dazed`,t<1?0:$.fall*1.1),fA.lean=t<1?-$.shove*Math.sin(t*Math.PI)*.5:Math.sin($.fall*9)*.1*Math.exp(-($.fall-.55)*2);let n=rC($.s),r=$.x+$.shove*.35;Sj.set(n.x-n.tx*6.6-n.tz*r,2.5,n.z-n.tz*6.6+n.tx*r),Cj.set(n.x-n.tz*r,nA.aspect>1?.3:-.5,n.z+n.tx*r),bj.lerp(Sj,1-Math.exp(-5*e)),xj.lerp(Cj,1-Math.exp(-6*e)),$.state===`fallen`&&$.fall>1.15&&lj()}(e):$.finish&&function(e){$.finish+=e;let t=Math.min(1,$.finish/1.5),n=mA.position,r=new L(n.x+.08,n.y,n.z+1.72);if(fA.visible=!0,fA.flip=!1,fA.close=null,fA.air=0,fA.lean=0,t<1){let i=new L(n.x+3,n.y,n.z+1.2),a=fA.position.clone();fA.position.set(...[`x`,`y`,`z`].map(e=>$.from[e]*(1-t)**2+2*i[e]*t*(1-t)+r[e]*t*t)),fA.rotation.y=Math.atan2(fA.position.x-a.x,fA.position.z-a.z),$.phase+=e*11,fA.show(`run`,$.phase/dA)}else fA.position.copy(r),fA.rotation.y=Math.PI,fA.show(`cheer`,$.t*($.finish<3.4?1.4:.7));let i=Math.sin($.t*.2)*.5,a=nA.aspect>1;Sj.set(n.x-.7+i,n.y+(a?2.6:3.5),n.z-(a?6.4:8.2)),Cj.set(n.x+(a?-2:.15),n.y+(a?.9:-1.75),n.z+2),bj.lerp(Sj,1-Math.exp(-2.6*e)),xj.lerp(Cj,1-Math.exp(-3*e)),$.state===`arriving`&&$.finish>2.9&&lj()}(e);for(let t of $.live)t.hit||(t.update(t,e,$.t,t.s-$.s,$.v,$.x),Math.abs(t.x)>2.6&&(t.root.position.y=gw(t.root.position.x,t.root.position.z)));for(let e of $.food)e.mesh.position.y=.72+Math.sin($.t*4+e.s)*.09,e.mesh.show(`track`,$.t*1.4+e.s);hA.forEach((e,t)=>e.show(`picnic`,$.t*.32+t*.27)),mA.userData.teacher.show(`wave`,$.t*7/dA);for(let t of gA)t(e,$.t);rA.userData.flow.value+=e*.9,function(e){_A.visible=vA.length>0;let t=_A.geometry.getAttribute(`position`);vA.forEach((n,r)=>{n.v.y-=11*e,n.p.addScaledVector(n.v,e),n.p.y<.08&&(n.p.y=.08,n.v.set(n.v.x*.5,Math.abs(n.v.y)*.3,n.v.z*.5)),t.setXYZ(r,n.p.x,n.p.y,n.p.z)}),t.needsUpdate=!0}(e)}var uM=new L;function dM(){nA.position.copy(bj),nA.lookAt(xj);let e=$.state===`title`||$.state===`board`?fA.position:$.finish?mA.position:(({x:e,z:t})=>new L(e,0,t))(rC($.s+14));tA.target.position.copy(e),tA.position.copy(e).add(new L(...iA.from));let t=rC($.s+1);if(lA.set(t.x,4.6,t.z,iA.dark*.2),$.finish?uM.copy(mA.position).add({x:-.6,y:2.3,z:-1.6}):oA.localToWorld(uM.set(4,3,3)),uA.set(uM.x,uM.y,uM.z,$.finish||oA.visible?iA.dark*($.finish?.55:.9):0),eA.updateMatrixWorld(),function(e,t,n,r){if(sx.parent||(t.add(sx),t.traverse(t=>{t.isActor||lx(e,t)})),sx.count=0,f8++,S8=r?1/0:2,f8===2&&t.traverse(e=>{e.isActor&&(e.clip===`track`||e.clip===`ride`&&e.scaleOf<100)&&b8(e.name,e.clip,0,e.scaleOf)}),!p8&&m8.length){let{key:e,name:t,clip:n,side:r,scale:i}=m8.shift();c8.has(e)?l8.delete(e):u8.push({key:e,sheet:r8(t,n,r,i)})}for(let{key:e,sheet:t}of u8){let[n,r,i,a]=e.split(`|`);l8.delete(e),c8.has(e)?t.close?.():h8(e,t,n8(n,r,Number(i),Number(a)))}u8.length=0,n.updateMatrixWorld(),ux.setFromProjectionMatrix(dx.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let e of ux.planes)e.constant+=8;fx.length=0,t.traverseVisible(t=>{t.isActor?(tx.setFromMatrixPosition(t.matrixWorld),t.range=tx.distanceToSquared(n.position),ux.containsPoint(tx)?fx.push(t):(t.material.visible=!1,t.own.map.value=null)):lx(e,t)}),fx.sort((e,t)=>e.range-t.range);for(let t of fx)t.pose(e,n.position,r);for(let t of _8){if(!S8)break;let n=c8.get(t);n&&C8(e,n.map)&&_8.delete(t)}(function(){if(d8<=1e8)return;let e=[...c8.values()].filter(e=>e.used<f8&&!g8.has(e.key));e.sort((e,t)=>e.used-t.used);for(let t of e){if(d8<94e6)break;t.map.dispose(),t.map.image.close?.(),c8.delete(t.key),_8.delete(t.key),d8-=t.bytes}})(),sx.geometry.instanceCount=sx.count;for(let e of[`spot`,`tread`])sx.geometry.getAttribute(e).needsUpdate=!0}(Tk,eA,nA,!!$.manual),Tk.render(eA,nA),Q(`bubble`).classList.contains(`show`)){let e=(nj?tj.copy(nj.position).setY(2.1):tj).clone().project(nA),t=Q(`bubble`).offsetWidth/2,n=Math.min(innerWidth-t-12,Math.max(t+12,(e.x*.5+.5)*innerWidth)),r=Math.min(innerHeight*.62,Math.max(190,(.5-e.y*.5)*innerHeight));Q(`bubble`).style.transform=`translate(${n-t}px, ${e.z<1?r-50:innerHeight*.55}px)`}}var fM=0,pM=0;function mM(e){requestAnimationFrame(mM);let t=Math.min(.05,(e-fM)/1e3);$.state===`running`&&e-fM>24&&e-fM<200?++pM>50&&Ek>1&&(Ek=Math.max(1,Ek-.4),pM=0,hM()):pM=Math.max(0,pM-1),fM=e,$.state===`paused`||$.manual||(lM(t),dM())}function hM(){Tk.setPixelRatio(Ek),Tk.setSize(innerWidth,innerHeight,!1),nA.aspect=innerWidth/innerHeight,nA.fov=nA.aspect>1?52:63,nA.updateProjectionMatrix(),fb.uPixel.value=2*Math.tan(nA.fov*Math.PI/360)/Tk.domElement.height,$.state===`paused`&&dM()}addEventListener(`resize`,hM);function gM(){$.state===`running`&&(yA(`paused`),v7.suspend())}function _M(){yA(`running`),v7.resume()}var vM=null;Q(`view`).addEventListener(`pointerdown`,e=>{vM={id:e.pointerId,x:e.clientX,moved:!1}}),addEventListener(`pointermove`,e=>{if(!vM||e.pointerId!==vM.id)return;let t=e.clientX-vM.x;Math.abs(t)>(vM.moved?64:26)&&(oj(Math.sign(t)),vM.x=e.clientX,vM.moved=!0)}),addEventListener(`pointerup`,e=>{vM&&!vM.moved&&e.pointerId===vM.id&&oj(e.clientX<innerWidth/2?-1:1),vM=null}),addEventListener(`pointercancel`,()=>{vM=null}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{e.repeat||e.target.tagName===`INPUT`||([`ArrowLeft`,`a`,`A`].includes(e.key)&&oj(-1),[`ArrowRight`,`d`,`D`].includes(e.key)&&oj(1),[`Escape`,`p`,`P`].includes(e.key)&&($.state===`paused`?_M:gM)(),[` `,`Enter`].includes(e.key)&&e.target.tagName!==`BUTTON`&&($.state===`title`||$.state===`result`?aj():$.state===`paused`&&_M()))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&gM()});var yM=e=>`<svg viewBox="0 0 24 24"><path d="M2.4 9.3l.4 5.9 4.4-.3L12.600 19.600 12 4.200 6.800 8.800z"/>${e?`<path d="M15.300 9.200L21.400 15.300M21 8.700L15 15.600" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`:`<path d="M15.200 8.600Q17.600 12 15 15.600M18 5.600Q22.600 11.500 17.700 18.600" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`}</svg>`;function bM(){Q(`sound`).innerHTML=yM(v7.muted),Q(`sound`).setAttribute(`aria-label`,v7.muted?Z(`Ligar o som`,`Turn sound on`):Z(`Desligar o som`,`Turn sound off`))}bM(),Q(`sound`).onclick=()=>{v7.toggle(),bM()},Q(`pause`).onclick=gM,Q(`resume`).onclick=_M,Q(`start`).onclick=aj,Q(`language`).onclick=function(){localStorage.setItem(`language`,Z(`en`,`pt`)),location.reload()},p9&&(Q(`language`).textContent=`Português`,Q(`language`).lang=`pt-BR`,Q(`nickname`).placeholder=`Your nickname`,Q(`privacy`).href+=`#english`),Q(`again`).onclick=aj;var xM=null;function SM(){let e=location.hash.match(/^#volta(\d+)$/);xM=location.hash===`#fim`?vk:e?Math.min(vk,Math.max(1,Number(e[1])))-1:null,Q(`start`).textContent=xM===vk?Z(`Ver o final`,`See the ending`):xM===null?Z(`Correr`,`Run`):Z(`Correr da volta ${xM+1}`,`Run from lap ${xM+1}`)}addEventListener(`hashchange`,()=>{location.hash!==`#playtest`&&(SM(),yA(`title`))}),SM(),function(){for(let e of a6)vj[e]=a8(`food-${e}`,`show`,0,0,96),_j.append(vj[e])}(),function(e){let t=Math.min(e.width/390,e.height/214);return vv(e.getContext(`2d`),n=>{n.translate(e.width/2,e.height/2),n.scale(t,t),xv(0,-8,1,1,-.085);for(let[e,t]of[9,4,0].entries()){let[n,r,i]=[[B.ink,B.ink,1.72],[B.red,B.red,1.72],[B.paper,B.ink,1.5]][e];gy(`VOLTA`,-14,-32+t,316,62,n,2.85,{edge:i,line:r,lean:.44,pitch:11.3}),gy(`CELT`,46,48+t,260,68,e===2?B.yellow:n,3.12,{edge:i,line:r,lean:.44,pitch:11.4})}xv(-122,50,1.1,1.1,-.2),U(`M-48 -6Q-32 -32 8 -22L32 -30L29 -18Q50 -4 30 17L36 23L17 22Q-25 38 -48 15Z`),gy(`NA`,-3,1,51,23,B.paper,2.1,{lean:.31}),Sv(),U(`M-86 101Q24 84 139 97L117 100L152 105Q36 97 -86 111L-55 103Z`,B.red),Sv()}),e}(Q(`sign`)),hM(),yA(`title`),requestAnimationFrame(mM),location.hash===`#playtest`&&(window.playtest={GOAL:yk,game:$,step:lM,render:dM,start:aj,move:oj,camera:nA,renderer:Tk,LANES:wS,scene:eA,eye:bj,look:xj,sky:iA,stand:oA,LENGTH:eC,world:rA,audio:v7,trackAt:rC,meetings:CA,food:_9,FOODS:a6,picnic:mA,raycaster:()=>new tm,spawn:gT});