(()=>{var yp=0,ou=1,Mp=2;var Cd=1,Jh=2,Ri=3,Ki=0,Sn=1,rn=2,on=0,Yi=1,En=2,au=3,lu=4,Qh=5,qn=100,_p=101,bp=102,Sp=103,Ep=104,xr=200,wp=201,Tp=202,Ap=203,Tc=204,Ac=205,il=206,Rp=207,sl=208,Cp=209,Pp=210,Ip=211,Dp=212,Lp=213,Up=214,Rc=0,Cc=1,Pc=2,ir=3,Ic=4,Dc=5,Lc=6,Uc=7,Pd=0,Np=1,Bp=2,Zi=0,$h=1,t0=2,e0=3,ho=4,Op=5,n0=6,i0=7,cu="attached",zp="detached",Id=300,sr=301,rr=302,Nc=303,Bc=304,rl=306,wn=1e3,vs=1001,Oc=1002,an=1003,Fp=1004;var Fo=1005;var Yn=1006,kl=1007;var ys=1008;var ii=1009,Dd=1010,Ld=1011,jr=1012,s0=1013,Ms=1014,ni=1015,$e=1016,r0=1017,o0=1018,ji=1020,Ud=35902,Nd=1021,Bd=1022,Bn=1023,Od=1024,zd=1025,tr=1026,Ji=1027,a0=1028,l0=1029,Fd=1030,c0=1031;var h0=1033,ya=33776,Ma=33777,_a=33778,ba=33779,zc=35840,Fc=35841,Hc=35842,kc=35843,Vc=36196,Gc=37492,Wc=37496,Xc=37808,qc=37809,Yc=37810,Zc=37811,Kc=37812,jc=37813,Jc=37814,Qc=37815,$c=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,Sa=36492,rh=36494,oh=36495,Hd=36283,ah=36284,lh=36285,ch=36286;var Ea=2300,hh=2301,Vl=2302,hu=2400,uu=2401,du=2402;var Hp=3200,kp=3201;var u0=0,Vp=1,Xi="",Me="srgb",Rn="srgb-linear",ol="linear",Ee="srgb";var Ls=7680;var fu=519,Gp=512,Wp=513,Xp=514,kd=515,qp=516,Yp=517,Zp=518,Kp=519,uh=35044;var pu="300 es",Pi=2e3,wa=2001,Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,dh=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function fn(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function Wl(i,t,e){return(1-e)*i+e*t}function fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Z=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],_=s[4],M=s[7],R=s[2],w=s[5],P=s[8];return r[0]=o*x+a*b+l*R,r[3]=o*g+a*_+l*w,r[6]=o*m+a*M+l*P,r[1]=c*x+h*b+d*R,r[4]=c*g+h*_+d*w,r[7]=c*m+h*M+d*P,r[2]=u*x+f*b+p*R,r[5]=u*g+f*_+p*w,r[8]=u*m+f*M+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new ce;function Vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=Ta("canvas");return i.style.display="block",i}var mu={};function Wr(i){i in mu||(mu[i]=!0,console.warn(i))}function Qp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $p(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=er(i.r),i.g=er(i.g),i.b=er(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?ol:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gu=[.64,.33,.3,.6,.15,.06],xu=[.2126,.7152,.0722],vu=[.3127,.329],yu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[Rn]:{primaries:gu,whitePoint:vu,transfer:ol,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:xu,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:gu,whitePoint:vu,transfer:Ee,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:xu,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var Us,fh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=Ta("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nm=0,vn=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vs,s=vs,r=Yn,o=ys,a=Bn,l=ii,c=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=pi(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case vs:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case vs:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Id;vn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(f+1)/2,R=(m+1)/2,w=(h+u)/4,P=(d+x)/4,S=(p+g)/4;return _>M&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=P/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends Qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends ph{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ra=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==p){let g=1-a,m=l*u+c*f+h*p+d*x,b=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let R=Math.sqrt(_),w=Math.atan2(R,m*b);g=Math.sin(g*w)/R,a=Math.sin(a*w)/R}let M=a*b;if(l=l*g+u*M,c=c*g+f*M,h=h*g+p*M,d=d*g+x*M,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new T,_u=new Ue,mi=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),ko.subVectors(this.max,Lr),Ns.subVectors(t.a,Lr),Bs.subVectors(t.b,Lr),Os.subVectors(t.c,Lr),Fi.subVectors(Bs,Ns),Hi.subVectors(Os,Bs),hs.subVectors(Ns,Os);let e=[0,-Fi.z,Fi.y,0,-Hi.z,Hi.y,0,-hs.z,hs.y,Fi.z,0,-Fi.x,Hi.z,0,-Hi.x,hs.z,0,-hs.x,-Fi.y,Fi.x,0,-Hi.y,Hi.x,0,-hs.y,hs.x,0];return!Zl(e,Ns,Bs,Os,ko)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,Ns,Bs,Os,ko))?!1:(Vo.crossVectors(Fi,Hi),e=[Vo.x,Vo.y,Vo.z],Zl(e,Ns,Bs,Os,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Si=[new T,new T,new T,new T,new T,new T,new T,new T],$n=new T,Ho=new mi,Ns=new T,Bs=new T,Os=new T,Fi=new T,Hi=new T,hs=new T,Lr=new T,ko=new T,Vo=new T,us=new T;function Zl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var im=new mi,Ur=new T,Kl=new T,Vn=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):im.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Kl)),this.expandByPoint(Ur.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new T,jl=new T,Go=new T,ki=new T,Jl=new T,Wo=new T,Ql=new T,or=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jl.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Go),a=ki.dot(this.direction),l=-ki.dot(Go),c=ki.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jl).addScaledVector(Go,u),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){Jl.subVectors(e,t),Wo.subVectors(n,t),Ql.crossVectors(Jl,Wo);let o=this.direction.dot(Ql),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);let l=a*this.direction.dot(Wo.crossVectors(ki,Wo));if(l<0)return null;let c=a*this.direction.dot(Jl.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(Ql);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Vi.crossVectors(n,Hn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Vi.crossVectors(n,Hn)),Vi.normalize(),Xo.crossVectors(Hn,Vi),s[0]=Vi.x,s[4]=Xo.x,s[8]=Hn.x,s[1]=Vi.y,s[5]=Xo.y,s[9]=Hn.y,s[2]=Vi.z,s[6]=Xo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],_=n[7],M=n[11],R=n[15],w=s[0],P=s[4],S=s[8],v=s[12],y=s[1],E=s[5],I=s[9],C=s[13],U=s[2],O=s[6],B=s[10],k=s[14],F=s[3],X=s[7],tt=s[11],ot=s[15];return r[0]=o*w+a*y+l*U+c*F,r[4]=o*P+a*E+l*O+c*X,r[8]=o*S+a*I+l*B+c*tt,r[12]=o*v+a*C+l*k+c*ot,r[1]=h*w+d*y+u*U+f*F,r[5]=h*P+d*E+u*O+f*X,r[9]=h*S+d*I+u*B+f*tt,r[13]=h*v+d*C+u*k+f*ot,r[2]=p*w+x*y+g*U+m*F,r[6]=p*P+x*E+g*O+m*X,r[10]=p*S+x*I+g*B+m*tt,r[14]=p*v+x*C+g*k+m*ot,r[3]=b*w+_*y+M*U+R*F,r[7]=b*P+_*E+M*O+R*X,r[11]=b*S+_*I+M*B+R*tt,r[15]=b*v+_*C+M*k+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],b=d*g*c-x*u*c+x*l*f-a*g*f-d*l*m+a*u*m,_=p*u*c-h*g*c-p*l*f+o*g*f+h*l*m-o*u*m,M=h*x*c-p*d*c+p*a*f-o*x*f-h*a*m+o*d*m,R=p*d*l-h*x*l-p*a*u+o*x*u+h*a*g-o*d*g,w=e*b+n*_+s*M+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=b*P,t[1]=(x*u*r-d*g*r-x*s*f+n*g*f+d*s*m-n*u*m)*P,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*P,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*P,t[4]=_*P,t[5]=(h*g*r-p*u*r+p*s*f-e*g*f-h*s*m+e*u*m)*P,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*P,t[8]=M*P,t[9]=(p*d*r-h*x*r-p*n*f+e*x*f+h*n*m-e*d*m)*P,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*P,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*P,t[12]=R*P,t[13]=(h*x*s-p*d*s+p*n*u-e*x*u-h*n*g+e*d*g)*P,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*g-e*a*g)*P,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,b=l*c,_=l*h,M=l*d,R=n.x,w=n.y,P=n.z;return s[0]=(1-(x+m))*R,s[1]=(f+M)*R,s[2]=(p-_)*R,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+m))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(p+_)*P,s[9]=(g-b)*P,s[10]=(1-(u+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,h=1/o,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,p;if(a===Pi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===wa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,p,x;if(a===Pi)p=(o+r)*d,x=-2*d;else if(a===wa)p=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new T,ti=new zt,sm=new T(0,0,0),rm=new T(1,1,1),Vi=new T,Xo=new T,Hn=new T,bu=new zt,Su=new Ue,Ye=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,Eu=new T,Fs=new Ue,wi=new zt,qo=new T,Nr=new T,am=new T,lm=new Ue,wu=new T(1,0,0),Tu=new T(0,1,0),Au=new T(0,0,1),Ru={type:"added"},cm={type:"removed"},Hs={type:"childadded",child:null},$l={type:"childremoved",child:null},ln=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new T,e=new Ye,n=new Ue,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new ce}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Nr,qo,this.up):wi.lookAt(qo,Nr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(wi),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new T(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new T,Ti=new T,tc=new T,Ai=new T,ks=new T,Vs=new T,Cu=new T,ec=new T,nc=new T,ic=new T,sc=new _e,rc=new _e,oc=new _e,qi=class i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ti.subVectors(n,e),tc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ti),l=ei.dot(tc),c=Ti.dot(Ti),h=Ti.dot(tc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),oc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ti.subVectors(t,e),ei.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Vs.subVectors(r,n),ec.subVectors(t,n);let l=ks.dot(ec),c=Vs.dot(ec);if(l<=0&&c<=0)return e.copy(n);nc.subVectors(t,s);let h=ks.dot(nc),d=Vs.dot(nc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);ic.subVectors(t,r);let f=ks.dot(ic),p=Vs.dot(ic);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Vs,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Cu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Cu,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=jp(t,1),e=fn(e,0,1),n=fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ac(o,r,t+1/3),this.g=ac(o,r,t),this.b=ac(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return pe.fromWorkingColorSpace(bn.copy(this),t),Math.round(fn(bn.r*255,0,255))*65536+Math.round(fn(bn.g*255,0,255))*256+Math.round(fn(bn.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Me){pe.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Yo);let n=Wl(Gi.h,Yo.h,e),s=Wl(Gi.s,Yo.s,e),r=Wl(Gi.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new It;It.NAMES=Gd;var hm=0,si=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=pi(),this.name="",this.blending=Yi,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tn=class extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new T,Zo=new Z,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uh&&(t.usage=this.usage),t}};var ar=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},um=0,Xn=new zt,lc=new ln,Gs=new T,kn=new mi,Br=new mi,dn=new T,we=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?Pa:ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(kn.min,Br.min),kn.expandByPoint(dn),dn.addVectors(kn.max,Br.max),kn.expandByPoint(dn)):(kn.expandByPoint(Br.min),kn.expandByPoint(Br.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),dn.add(Gs)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new T,l[S]=new T;let c=new T,h=new T,d=new T,u=new Z,f=new Z,p=new Z,x=new T,g=new T;function m(S,v,y){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,S),f.fromBufferAttribute(r,v),p.fromBufferAttribute(r,y),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(E),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),a[S].add(x),a[v].add(x),a[y].add(x),l[S].add(g),l[v].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let S=0,v=b.length;S<v;++S){let y=b[S],E=y.start,I=y.count;for(let C=E,U=E+I;C<U;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new T,M=new T,R=new T,w=new T;function P(S){R.fromBufferAttribute(s,S),w.copy(R);let v=a[S];_.copy(v),_.sub(R.multiplyScalar(R.dot(v))).normalize(),M.crossVectors(w,v);let E=M.dot(l[S])<0?-1:1;o.setXYZW(S,_.x,_.y,_.z,E)}for(let S=0,v=b.length;S<v;++S){let y=b[S],E=y.start,I=y.count;for(let C=E,U=E+I;C<U;C+=3)P(t.getX(C+0)),P(t.getX(C+1)),P(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,d=new T;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Le(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new zt,ds=new or,Ko=new Vn,Iu=new T,jo=new T,Jo=new T,Qo=new T,cc=new T,$o=new T,Du=new T,ta=new T,jt=class extends ln{constructor(t=new we,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(cc.fromBufferAttribute(d,t),o?$o.addScaledVector(cc,h):$o.addScaledVector(cc.sub(e),h))}e.add($o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Ko.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ko,Iu)===null||ds.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=b,R=_;M<R;M+=3){let w=a.getX(M),P=a.getX(M+1),S=a.getX(M+2);s=ea(this,m,t,n,c,h,d,w,P,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);s=ea(this,o,t,n,c,h,d,b,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=b,R=_;M<R;M+=3){let w=M,P=M+1,S=M+2;s=ea(this,m,t,n,c,h,d,w,P,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,_=g+1,M=g+2;s=ea(this,o,t,n,c,h,d,b,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function dm(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;ta.copy(a),ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,jo),i.getVertexPosition(l,Jo),i.getVertexPosition(c,Qo);let h=dm(i,t,e,n,jo,Jo,Qo,Du);if(h){let d=new T;qi.getBarycoord(Du,jo,Jo,Qo,d),s&&(h.uv=qi.getInterpolatedAttribute(s,a,l,c,d,new Z)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,l,c,d,new Z)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,l,c,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new T,materialIndex:0};qi.getNormal(jo,Jo,Qo,u.normal),h.face=u,h.barycoord=d}return h}var ne=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function p(x,g,m,b,_,M,R,w,P,S,v){let y=M/P,E=R/S,I=M/2,C=R/2,U=w/2,O=P+1,B=S+1,k=0,F=0,X=new T;for(let tt=0;tt<B;tt++){let ot=tt*E-C;for(let gt=0;gt<O;gt++){let Ft=gt*y-I;X[x]=Ft*b,X[g]=ot*_,X[m]=U,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(gt/P),d.push(1-tt/S),k+=1}}for(let tt=0;tt<S;tt++)for(let ot=0;ot<P;ot++){let gt=u+ot+O*tt,Ft=u+ot+O*(tt+1),K=u+(ot+1)+O*(tt+1),st=u+(ot+1)+O*tt;l.push(gt,Ft,st),l.push(Ft,K,st),F+=6}a.addGroup(f,F,v),f+=F,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function fm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var mn={clone:lr,merge:Pn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ia=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new T,Lu=new Z,Uu=new Z,pn=class extends Ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dh*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Uu),e.subVectors(Uu,Lu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,gh=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new pn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new pn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new pn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let l=new pn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new pn(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Da=class extends vn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xh=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ne(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:on});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=Yn),new gh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hc=new T,gm=new T,xm=new ce,Ci=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hc.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xm.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Vn,na=new T,Jr=class{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],b=s[13],_=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,g-f,M-m).normalize(),n[1].setComponents(l+r,u+c,g+f,M+m).normalize(),n[2].setComponents(l+o,u+h,g+p,M+b).normalize(),n[3].setComponents(l-o,u-h,g-p,M-b).normalize(),n[4].setComponents(l-a,u-d,g-x,M-_).normalize(),e===Pi)n[5].setComponents(l+a,u+d,g+x,M+_).normalize();else if(e===wa)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var We=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let _=0;_<c;_++){let M=_*d-r;p.push(M,-b,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let _=b+c*m,M=b+c*(m+1),R=b+1+c*(m+1),w=b+1+c*m;f.push(_,M,w),f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,xg=`struct PhysicalMaterial {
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
}`,vg=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rg=`#if defined( USE_POINTS_UV )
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
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,w1=`#if DEPTH_PACKING == 3200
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
}`,T1=`#define DISTANCE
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
}`,A1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,L1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,B1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,F1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,V1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,X1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:ym,alphahash_pars_fragment:Mm,alphamap_fragment:_m,alphamap_pars_fragment:bm,alphatest_fragment:Sm,alphatest_pars_fragment:Em,aomap_fragment:wm,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Pm,bsdfs:Im,iridescence_fragment:Dm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:Om,color_fragment:zm,color_pars_fragment:Fm,color_pars_vertex:Hm,color_vertex:km,common:Vm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:Ym,emissivemap_pars_fragment:Zm,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:$m,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:og,lightmap_pars_fragment:ag,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:dg,lights_toon_pars_fragment:fg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:xg,lights_fragment_begin:vg,lights_fragment_maps:yg,lights_fragment_end:Mg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Eg,map_fragment:wg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:Rg,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Ig,morphcolor_vertex:Dg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Ug,morphtarget_vertex:Ng,normal_fragment_begin:Bg,normal_fragment_maps:Og,normal_pars_fragment:zg,normal_pars_vertex:Fg,normal_vertex:Hg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:Zg,project_vertex:Kg,dithering_fragment:jg,dithering_pars_fragment:Jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:e1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:o1,skinnormal_vertex:a1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:d1,transmission_pars_fragment:f1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:x1,background_vert:v1,background_frag:y1,backgroundCube_vert:M1,backgroundCube_frag:_1,cube_vert:b1,cube_frag:S1,depth_vert:E1,depth_frag:w1,distanceRGBA_vert:T1,distanceRGBA_frag:A1,equirect_vert:R1,equirect_frag:C1,linedashed_vert:P1,linedashed_frag:I1,meshbasic_vert:D1,meshbasic_frag:L1,meshlambert_vert:U1,meshlambert_frag:N1,meshmatcap_vert:B1,meshmatcap_frag:O1,meshnormal_vert:z1,meshnormal_frag:F1,meshphong_vert:H1,meshphong_frag:k1,meshphysical_vert:V1,meshphysical_frag:G1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:q1,points_frag:Y1,shadow_vert:Z1,shadow_frag:K1,sprite_vert:j1,sprite_frag:J1},Mt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},di={basic:{uniforms:Pn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Pn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Pn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Pn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Pn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Pn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Pn([Mt.points,Mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Pn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Pn([Mt.common,Mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Pn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Pn([Mt.sprite,Mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Pn([Mt.common,Mt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Pn([Mt.lights,Mt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};di.physical={uniforms:Pn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var ia={r:0,b:0,g:0},ps=new Ye,Q1=new zt;function $1(i,t,e,n,s,r,o){let a=new It(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,M=p(b);M===null?m(a,l):M&&M.isColor&&(m(M,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===rl)?(h===void 0&&(h=new jt(new ne(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:lr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(_.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(ps)),h.material.toneMapped=pe.getTransfer(M.colorSpace)!==Ee,(d!==M||u!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new jt(new We(2,2),new me({name:"BackgroundMaterial",uniforms:lr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(ia,Wd(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:g}}function tx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,E,I,C,U){let O=!1,B=d(C,I,E);r!==B&&(r=B,c(r.object)),O=f(y,C,I,U),O&&p(y,C,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(y,E,I,C),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,E,I){let C=I.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let O=U[E.id];O===void 0&&(O={},U[E.id]=O);let B=O[C];return B===void 0&&(B=u(l()),O[C]=B),B}function u(y){let E=[],I=[],C=[];for(let U=0;U<e;U++)E[U]=0,I[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:C,object:y,attributes:{},index:null}}function f(y,E,I,C){let U=r.attributes,O=E.attributes,B=0,k=I.getAttributes();for(let F in k)if(k[F].location>=0){let tt=U[F],ot=O[F];if(ot===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function p(y,E,I,C){let U={},O=E.attributes,B=0,k=I.getAttributes();for(let F in k)if(k[F].location>=0){let tt=O[F];tt===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),U[F]=ot,B++}r.attributes=U,r.attributesNum=B,r.index=C}function x(){let y=r.newAttributes;for(let E=0,I=y.length;E<I;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let I=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;I[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),U[y]!==E&&(i.vertexAttribDivisor(y,E),U[y]=E)}function b(){let y=r.newAttributes,E=r.enabledAttributes;for(let I=0,C=E.length;I<C;I++)E[I]!==y[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function _(y,E,I,C,U,O,B){B===!0?i.vertexAttribIPointer(y,E,I,U,O):i.vertexAttribPointer(y,E,I,C,U,O)}function M(y,E,I,C){x();let U=C.attributes,O=I.getAttributes(),B=E.defaultAttributeValues;for(let k in O){let F=O[k];if(F.location>=0){let X=U[k];if(X===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){let tt=X.normalized,ot=X.itemSize,gt=t.get(X);if(gt===void 0)continue;let Ft=gt.buffer,K=gt.type,st=gt.bytesPerElement,xt=K===i.INT||K===i.UNSIGNED_INT||X.gpuType===s0;if(X.isInterleavedBufferAttribute){let et=X.data,Tt=et.stride,Gt=X.offset;if(et.isInstancedInterleavedBuffer){for(let Lt=0;Lt<F.locationSize;Lt++)m(F.location+Lt,et.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Lt=0;Lt<F.locationSize;Lt++)g(F.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Lt=0;Lt<F.locationSize;Lt++)_(F.location+Lt,ot/F.locationSize,K,tt,Tt*st,(Gt+ot/F.locationSize*Lt)*st,xt)}else{if(X.isInstancedBufferAttribute){for(let et=0;et<F.locationSize;et++)m(F.location+et,X.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let et=0;et<F.locationSize;et++)g(F.location+et);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let et=0;et<F.locationSize;et++)_(F.location+et,ot/F.locationSize,K,tt,ot*st,ot/F.locationSize*et*st,xt)}}else if(B!==void 0){let tt=B[k];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(F.location,tt);break;case 3:i.vertexAttrib3fv(F.location,tt);break;case 4:i.vertexAttrib4fv(F.location,tt);break;default:i.vertexAttrib1fv(F.location,tt)}}}}b()}function R(){S();for(let y in n){let E=n[y];for(let I in E){let C=E[I];for(let U in C)h(C[U].object),delete C[U];delete E[I]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let I in E){let C=E[I];for(let U in C)h(C[U].object),delete C[U];delete E[I]}delete n[y.id]}function P(y){for(let E in n){let I=n[E];if(I[y.id]===void 0)continue;let C=I[y.id];for(let U in C)h(C[U].object),delete C[U];delete I[y.id]}}function S(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function ex(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Bn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let S=P===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ii&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ni&&!S)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:R,maxSamples:w}}function ix(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ci,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,_=b*4,M=m.clippingState||null;l.value=M,M=h(p,u,_,f);for(let R=0;R!==_;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=f;_!==x;++_,M+=4)o.copy(d[_]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function sx(i){let t=new WeakMap;function e(o,a){return a===Nc?o.mapping=sr:a===Bc&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cr=class extends Ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qs=4,Nu=[.125,.215,.35,.446,.526,.582],xs=20,uc=new cr,Bu=new It,dc=null,fc=0,pc=0,mc=!1,gs=(1+Math.sqrt(5))/2,qs=1/gs,Ou=[new T(-gs,qs,0),new T(gs,qs,0),new T(-qs,0,gs),new T(qs,0,gs),new T(0,gs,-qs),new T(0,gs,qs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:$e,format:Bn,colorSpace:Rn,depthBuffer:!1},s=zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ox(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,uc)}_sceneToCubeUV(t,e,n,s){let a=new pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Bu),h.toneMapping=Zi,h.autoClear=!1;let f=new Tn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),p=new jt(new ne,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Bu),x=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;sa(s,b*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,uc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ou[(s-r-1)%Ou.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new jt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let m=[],b=0;for(let P=0;P<xs;++P){let S=P/x,v=Math.exp(-S*S/2);m.push(v),P===0?b+=v:P<g&&(b+=2*v)}for(let P=0;P<m.length;P++)m[P]=m[P]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let M=this._sizeLods[s],R=3*M*(s>_-Qs?s-_+Qs:0),w=4*(this._cubeSize-M);sa(e,R,w,3*M,2*M),l.setRenderTarget(e),l.render(d,uc)}};function rx(i){let t=[],e=[],n=[],s=i,r=i-Qs+1+Nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Qs?l=Nu[o-i+Qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,b=new Float32Array(x*p*f),_=new Float32Array(g*p*f),M=new Float32Array(m*p*f);for(let w=0;w<f;w++){let P=w%3*2/3-1,S=w>2?0:-1,v=[P,S,0,P+2/3,S,0,P+2/3,S+1,0,P,S,0,P+2/3,S+1,0,P,S+1,0];b.set(v,x*p*w),_.set(u,g*p*w);let y=[w,w,w,w,w,w];M.set(y,m*p*w)}let R=new we;R.setAttribute("position",new Le(b,x)),R.setAttribute("uv",new Le(_,g)),R.setAttribute("faceIndex",new Le(M,m)),t.push(R),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zu(i,t,e){let n=new Oe(i,t,e);return n.texture.mapping=rl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ox(i,t,e){let n=new Float32Array(xs),s=new T(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:d0(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Fu(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:d0(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Hu(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:d0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function d0(){return`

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
	`}function ax(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nc||l===Bc,h=l===sr||l===rr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new hr(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new hr(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,M=b.length;_<M;_+=3){let R=b[_+0],w=b[_+1],P=b[_+2];u.push(R,w,w,P,P,R)}}else if(p!==void 0){let b=p.array;x=p.version;for(let _=0,M=b.length/3-1;_<M;_+=3){let R=_+0,w=_+1,P=_+2;u.push(R,w,w,P,P,R)}}else return;let g=new(Vd(u)?Pa:ar)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function hx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*x[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ux(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dx(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*R*4*d),P=new Ra(w,M,R,d);P.type=ni,P.needsUpdate=!0;let S=_*4;for(let y=0;y<d;y++){let E=g[y],I=m[y],C=b[y],U=M*R*4*y;for(let O=0;O<E.count;O++){let B=O*S;f===!0&&(s.fromBufferAttribute(E,O),w[U+B+0]=s.x,w[U+B+1]=s.y,w[U+B+2]=s.z,w[U+B+3]=0),p===!0&&(s.fromBufferAttribute(I,O),w[U+B+4]=s.x,w[U+B+5]=s.y,w[U+B+6]=s.z,w[U+B+7]=0),x===!0&&(s.fromBufferAttribute(C,O),w[U+B+8]=s.x,w[U+B+9]=s.y,w[U+B+10]=s.z,w[U+B+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new Z(M,R)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ur=class extends vn{constructor(t,e,n,s,r,o,a,l,c,h=tr){if(h!==tr&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===tr&&(n=Ms),n===void 0&&h===Ji&&(n=ji),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qd=new vn,ku=new ur(1,1),Yd=new Ra,Zd=new mh,Kd=new Da,Vu=[],Gu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function al(i,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),hn(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),hn(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),hn(e,n)}}function _x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ku.compareFunction=kd,r=ku):r=qd,e.setTexture2D(t||r,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kd,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yd,s)}function Lx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return _x;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Ex;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(i,t){i.uniform1fv(this.addr,t)}function Nx(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Bx(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ox(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function zx(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fx(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hx(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Gx(i,t){i.uniform3iv(this.addr,t)}function Wx(i,t){i.uniform4iv(this.addr,t)}function Xx(i,t){i.uniform1uiv(this.addr,t)}function qx(i,t){i.uniform2uiv(this.addr,t)}function Yx(i,t){i.uniform3uiv(this.addr,t)}function Zx(i,t){i.uniform4uiv(this.addr,t)}function Kx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qd,r[o])}function jx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kd,r[o])}function Qx(i,t,e){let n=this.cache,s=t.length,r=al(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yd,r[o])}function $x(i){switch(i){case 5126:return Ux;case 35664:return Nx;case 35665:return Bx;case 35666:return Ox;case 35674:return zx;case 35675:return Fx;case 35676:return Hx;case 5124:case 35670:return kx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Yu(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),o=gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yu(e,c===void 0?new vh(a,i,t):new yh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Mh(a),Yu(e,d)),e=d}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);tv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ev=37297,nv=0;function iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ku=new ce;function sv(i){pe._getMatrix(Ku,pe.workingColorSpace,i);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case ol:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ju(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+iv(i.getShaderSource(t),o)}else return s}function rv(i,t){let e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ov(i,t){let e;switch(t){case $h:e="Linear";break;case t0:e="Reinhard";break;case e0:e="Cineon";break;case ho:e="ACESFilmic";break;case n0:e="AgX";break;case i0:e="Neutral";break;case Op:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ra=new T;function av(){pe.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function Ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(uv,fv)}var dv=new Map;function fv(i,t){let e=$t[t];if(e===void 0){let n=dv.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _h(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(pv,mv)}function mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function xv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case rl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function yv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pd:t="ENVMAP_BLENDING_MULTIPLY";break;case Np:t="ENVMAP_BLENDING_MIX";break;case Bp:t="ENVMAP_BLENDING_ADD";break}return t}function Mv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _v(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gv(e),c=xv(e),h=vv(e),d=yv(e),u=Mv(e),f=lv(e),p=cv(r),x=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(g=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Zi?ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=_h(o),o=Ju(o,e),o=Qu(o,e),a=_h(a),a=Ju(a,e),a=Qu(a,e),o=$u(o),a=$u(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=b+g+o,M=b+m+a,R=Zu(s,s.VERTEX_SHADER,_),w=Zu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,R),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(R).trim(),U=s.getShaderInfoLog(w).trim(),O=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,w);else{let k=ju(s,R,"vertex"),F=ju(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+k+`
`+F)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(C===""||U==="")&&(B=!1);B&&(E.diagnostics={runnable:O,programLog:I,vertexShader:{log:C,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(R),s.deleteShader(w),S=new nr(s,x),v=hv(s,x)}let S;this.getUniforms=function(){return S===void 0&&P(this),S};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ev)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=w,this}var bv=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};function Sv(i,t,e,n,s,r,o){let a=new Ca,l=new bh,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,y,E,I,C){let U=I.fog,O=C.geometry,B=v.isMeshStandardMaterial?I.environment:null,k=(v.isMeshStandardMaterial?e:t).get(v.envMap||B),F=k&&k.mapping===rl?k.image.height:null,X=p[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ot=tt!==void 0?tt.length:0,gt=0;O.morphAttributes.position!==void 0&&(gt=1),O.morphAttributes.normal!==void 0&&(gt=2),O.morphAttributes.color!==void 0&&(gt=3);let Ft,K,st,xt;if(X){let Te=di[X];Ft=Te.vertexShader,K=Te.fragmentShader}else Ft=v.vertexShader,K=v.fragmentShader,l.update(v),st=l.getVertexShaderID(v),xt=l.getFragmentShaderID(v);let et=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Gt=C.isInstancedMesh===!0,Lt=C.isBatchedMesh===!0,Jt=!!v.map,nt=!!v.matcap,ut=!!k,N=!!v.aoMap,Ot=!!v.lightMap,at=!!v.bumpMap,At=!!v.normalMap,dt=!!v.displacementMap,qt=!!v.emissiveMap,St=!!v.metalnessMap,L=!!v.roughnessMap,A=v.anisotropy>0,H=v.clearcoat>0,j=v.dispersion>0,it=v.iridescence>0,$=v.sheen>0,Ut=v.transmission>0,pt=A&&!!v.anisotropyMap,yt=H&&!!v.clearcoatMap,ee=H&&!!v.clearcoatNormalMap,lt=H&&!!v.clearcoatRoughnessMap,Nt=it&&!!v.iridescenceMap,Zt=it&&!!v.iridescenceThicknessMap,Kt=$&&!!v.sheenColorMap,Bt=$&&!!v.sheenRoughnessMap,fe=!!v.specularMap,Qt=!!v.specularColorMap,ve=!!v.specularIntensityMap,z=Ut&&!!v.transmissionMap,vt=Ut&&!!v.thicknessMap,J=!!v.gradientMap,rt=!!v.alphaMap,Dt=v.alphaTest>0,Ct=!!v.alphaHash,ae=!!v.extensions,je=Zi;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(je=i.toneMapping);let Mn={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:K,defines:v.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&C._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&C.instanceColor!==null,instancingMorph:Gt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Rn,alphaToCoverage:!!v.alphaToCoverage,map:Jt,matcap:nt,envMap:ut,envMapMode:ut&&k.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:Ot,bumpMap:at,normalMap:At,displacementMap:u&&dt,emissiveMap:qt,normalMapObjectSpace:At&&v.normalMapType===Vp,normalMapTangentSpace:At&&v.normalMapType===u0,metalnessMap:St,roughnessMap:L,anisotropy:A,anisotropyMap:pt,clearcoat:H,clearcoatMap:yt,clearcoatNormalMap:ee,clearcoatRoughnessMap:lt,dispersion:j,iridescence:it,iridescenceMap:Nt,iridescenceThicknessMap:Zt,sheen:$,sheenColorMap:Kt,sheenRoughnessMap:Bt,specularMap:fe,specularColorMap:Qt,specularIntensityMap:ve,transmission:Ut,transmissionMap:z,thicknessMap:vt,gradientMap:J,opaque:v.transparent===!1&&v.blending===Yi&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:Dt,alphaHash:Ct,combine:v.combine,mapUv:Jt&&x(v.map.channel),aoMapUv:N&&x(v.aoMap.channel),lightMapUv:Ot&&x(v.lightMap.channel),bumpMapUv:at&&x(v.bumpMap.channel),normalMapUv:At&&x(v.normalMap.channel),displacementMapUv:dt&&x(v.displacementMap.channel),emissiveMapUv:qt&&x(v.emissiveMap.channel),metalnessMapUv:St&&x(v.metalnessMap.channel),roughnessMapUv:L&&x(v.roughnessMap.channel),anisotropyMapUv:pt&&x(v.anisotropyMap.channel),clearcoatMapUv:yt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(v.sheenRoughnessMap.channel),specularMapUv:fe&&x(v.specularMap.channel),specularColorMapUv:Qt&&x(v.specularColorMap.channel),specularIntensityMapUv:ve&&x(v.specularIntensityMap.channel),transmissionMapUv:z&&x(v.transmissionMap.channel),thicknessMapUv:vt&&x(v.thicknessMap.channel),alphaMapUv:rt&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(At||A),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(Jt||rt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:C.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:gt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:Jt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Ee,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===rn,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Mn.vertexUv1s=c.has(1),Mn.vertexUv2s=c.has(2),Mn.vertexUv3s=c.has(3),c.clear(),Mn}function m(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)y.push(E),y.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(b(y,v),_(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function _(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let y=p[v.type],E;if(y){let I=di[y];E=mn.clone(I.uniforms)}else E=v.uniforms;return E}function R(v,y){let E;for(let I=0,C=h.length;I<C;I++){let U=h[I];if(U.cacheKey===y){E=U,++E.usedTimes;break}}return E===void 0&&(E=new _v(i,y,v,r),h.push(E)),E}function w(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function P(v){l.remove(v)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:R,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:S}}function Ev(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,p,x,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||wv),n.length>1&&n.sort(u||ed),s.length>1&&s.sort(u||ed)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new nd,i.set(n,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new It};break;case"SpotLight":e={position:new T,direction:new T,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function Rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cv=0;function Pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iv(i){let t=new Av,e=Rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let s=new T,r=new zt,o=new zt;function a(c){let h=0,d=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,_=0,M=0,R=0,w=0,P=0;c.sort(Pv);for(let v=0,y=c.length;v<y;v++){let E=c[v],I=E.color,C=E.intensity,U=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*C,d+=I.g*C,u+=I.b*C;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],C);P++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,F=e.get(E);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=E.shadow.matrix,b++}n.directional[f]=B,f++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(I).multiplyScalar(C),B.distance=U,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;let k=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,k.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[x]=k.matrix,E.castShadow){let F=e.get(E);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=O,M++}x++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(I).multiplyScalar(C),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=B,g++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let k=E.shadow,F=e.get(E);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=E.shadow.matrix,_++}n.point[p]=B,p++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(C),B.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==f||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==b||S.numPointShadows!==_||S.numSpotShadows!==M||S.numSpotMaps!==R||S.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,S.directionalLength=f,S.pointLength=p,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=b,S.numPointShadows=_,S.numSpotShadows=M,S.numSpotMaps=R,S.numLightProbes=P,n.version=Cv++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let _=c[m];if(_.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(_.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function id(i){let t=new Iv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Dv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new id(i),t.set(s,[a])):r>=o.length?(a=new id(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Eh=class extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wh=class extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`;function Nv(i,t,e){let n=new Jr,s=new Z,r=new Z,o=new _e,a=new Eh({depthPacking:kp}),l=new wh,c={},h=e.maxTextureSize,d={[Ki]:Sn,[Sn]:Ki,[rn]:rn},u=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:Lv,fragmentShader:Uv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let m=this.type;this.render=function(w,P,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(on),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=m!==Ri&&this.type===Ri,U=m===Ri&&this.type!==Ri;for(let O=0,B=w.length;O<B;O++){let k=w[O],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();if(s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||C===!0||U===!0){let ot=this.type!==Ri?{minFilter:an,magFilter:an}:{};F.map!==null&&F.map.dispose(),F.map=new Oe(s.x,s.y,ot),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let tt=F.getViewportCount();for(let ot=0;ot<tt;ot++){let gt=F.getViewport(ot);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),I.viewport(o),F.updateMatrices(k,ot),n=F.getFrustum(),M(P,S,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===Ri&&b(F,S),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,y,E)};function b(w,P){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Oe(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,S,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,S,f,x,null)}function _(w,P,S,v){let y=null,E=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)y=E;else if(y=S.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let I=y.uuid,C=P.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let O=U[C];O===void 0&&(O=y.clone(),U[C]=O,P.addEventListener("dispose",R)),y=O}if(y.visible=P.visible,y.wireframe=P.wireframe,v===Ri?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:d[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=i.properties.get(y);I.light=S}return y}function M(w,P,S,v,y){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=t.update(w),U=w.material;if(Array.isArray(U)){let O=C.groups;for(let B=0,k=O.length;B<k;B++){let F=O[B],X=U[F.materialIndex];if(X&&X.visible){let tt=_(w,X,v,y);w.onBeforeShadow(i,w,P,S,C,tt,F),i.renderBufferDirect(S,null,C,tt,w,F),w.onAfterShadow(i,w,P,S,C,tt,F)}}}else if(U.visible){let O=_(w,U,v,y);w.onBeforeShadow(i,w,P,S,C,O,null),i.renderBufferDirect(S,null,C,O,w,null),w.onAfterShadow(i,w,P,S,C,O,null)}}let I=w.children;for(let C=0,U=I.length;C<U;C++)M(I[C],P,S,v,y)}function R(w){w.target.removeEventListener("dispose",R);for(let S in c){let v=c[S],y=w.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var Bv={[Rc]:Cc,[Pc]:Lc,[Ic]:Uc,[ir]:Dc,[Cc]:Rc,[Lc]:Pc,[Uc]:Ic,[Dc]:ir};function Ov(i,t){function e(){let z=!1,vt=new _e,J=null,rt=new _e(0,0,0,0);return{setMask:function(Dt){J!==Dt&&!z&&(i.colorMask(Dt,Dt,Dt,Dt),J=Dt)},setLocked:function(Dt){z=Dt},setClear:function(Dt,Ct,ae,je,Mn){Mn===!0&&(Dt*=je,Ct*=je,ae*=je),vt.set(Dt,Ct,ae,je),rt.equals(vt)===!1&&(i.clearColor(Dt,Ct,ae,je),rt.copy(vt))},reset:function(){z=!1,J=null,rt.set(-1,0,0,0)}}}function n(){let z=!1,vt=!1,J=null,rt=null,Dt=null;return{setReversed:function(Ct){if(vt!==Ct){let ae=t.get("EXT_clip_control");vt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let je=Dt;Dt=null,this.setClear(je)}vt=Ct},getReversed:function(){return vt},setTest:function(Ct){Ct?et(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Ct){J!==Ct&&!z&&(i.depthMask(Ct),J=Ct)},setFunc:function(Ct){if(vt&&(Ct=Bv[Ct]),rt!==Ct){switch(Ct){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Ct}},setLocked:function(Ct){z=Ct},setClear:function(Ct){Dt!==Ct&&(vt&&(Ct=1-Ct),i.clearDepth(Ct),Dt=Ct)},reset:function(){z=!1,J=null,rt=null,Dt=null,vt=!1}}}function s(){let z=!1,vt=null,J=null,rt=null,Dt=null,Ct=null,ae=null,je=null,Mn=null;return{setTest:function(Te){z||(Te?et(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Te){vt!==Te&&!z&&(i.stencilMask(Te),vt=Te)},setFunc:function(Te,Jn,_i){(J!==Te||rt!==Jn||Dt!==_i)&&(i.stencilFunc(Te,Jn,_i),J=Te,rt=Jn,Dt=_i)},setOp:function(Te,Jn,_i){(Ct!==Te||ae!==Jn||je!==_i)&&(i.stencilOp(Te,Jn,_i),Ct=Te,ae=Jn,je=_i)},setLocked:function(Te){z=Te},setClear:function(Te){Mn!==Te&&(i.clearStencil(Te),Mn=Te)},reset:function(){z=!1,vt=null,J=null,rt=null,Dt=null,Ct=null,ae=null,je=null,Mn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,b=null,_=null,M=null,R=null,w=null,P=new It(0,0,0),S=0,v=!1,y=null,E=null,I=null,C=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,k=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=k>=2);let X=null,tt={},ot=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Ft=new _e().fromArray(ot),K=new _e().fromArray(gt);function st(z,vt,J,rt){let Dt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(z,Ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<J;ae++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(vt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ct}let xt={};xt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(ir),at(!1),At(ou),et(i.CULL_FACE),N(on);function et(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Tt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Gt(z,vt){return d[z]!==vt?(i.bindFramebuffer(z,vt),d[z]=vt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=vt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Lt(z,vt){let J=f,rt=!1;if(z){J=u.get(vt),J===void 0&&(J=[],u.set(vt,J));let Dt=z.textures;if(J.length!==Dt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,ae=Dt.length;Ct<ae;Ct++)J[Ct]=i.COLOR_ATTACHMENT0+Ct;J.length=Dt.length,rt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,rt=!0);rt&&i.drawBuffers(J)}function Jt(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let nt={[qn]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};nt[Sp]=i.MIN,nt[Ep]=i.MAX;let ut={[xr]:i.ZERO,[wp]:i.ONE,[Tp]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Pp]:i.SRC_ALPHA_SATURATE,[sl]:i.DST_COLOR,[il]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Cp]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Lp]:i.CONSTANT_ALPHA,[Up]:i.ONE_MINUS_CONSTANT_ALPHA};function N(z,vt,J,rt,Dt,Ct,ae,je,Mn,Te){if(z===on){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&(et(i.BLEND),x=!0),z!==Qh){if(z!==g||Te!==v){if((m!==qn||M!==qn)&&(i.blendEquation(i.FUNC_ADD),m=qn,M=qn),Te)switch(z){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,_=null,R=null,w=null,P.set(0,0,0),S=0,g=z,v=Te}return}Dt=Dt||vt,Ct=Ct||J,ae=ae||rt,(vt!==m||Dt!==M)&&(i.blendEquationSeparate(nt[vt],nt[Dt]),m=vt,M=Dt),(J!==b||rt!==_||Ct!==R||ae!==w)&&(i.blendFuncSeparate(ut[J],ut[rt],ut[Ct],ut[ae]),b=J,_=rt,R=Ct,w=ae),(je.equals(P)===!1||Mn!==S)&&(i.blendColor(je.r,je.g,je.b,Mn),P.copy(je),S=Mn),g=z,v=!1}function Ot(z,vt){z.side===rn?Tt(i.CULL_FACE):et(i.CULL_FACE);let J=z.side===Sn;vt&&(J=!J),at(J),z.blending===Yi&&z.transparent===!1?N(on):N(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let rt=z.stencilWrite;a.setTest(rt),rt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),qt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function At(z){z!==yp?(et(i.CULL_FACE),z!==E&&(z===ou?i.cullFace(i.BACK):z===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),E=z}function dt(z){z!==I&&(B&&i.lineWidth(z),I=z)}function qt(z,vt,J){z?(et(i.POLYGON_OFFSET_FILL),(C!==vt||U!==J)&&(i.polygonOffset(vt,J),C=vt,U=J)):Tt(i.POLYGON_OFFSET_FILL)}function St(z){z?et(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function L(z){z===void 0&&(z=i.TEXTURE0+O-1),X!==z&&(i.activeTexture(z),X=z)}function A(z,vt,J){J===void 0&&(X===null?J=i.TEXTURE0+O-1:J=X);let rt=tt[J];rt===void 0&&(rt={type:void 0,texture:void 0},tt[J]=rt),(rt.type!==z||rt.texture!==vt)&&(X!==J&&(i.activeTexture(J),X=J),i.bindTexture(z,vt||xt[z]),rt.type=z,rt.texture=vt)}function H(){let z=tt[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(z){Ft.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ft.copy(z))}function Bt(z){K.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function fe(z,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let rt=J.get(z);rt===void 0&&(rt=i.getUniformBlockIndex(vt,z.name),J.set(z,rt))}function Qt(z,vt){let rt=c.get(vt).get(z);l.get(vt)!==rt&&(i.uniformBlockBinding(vt,rt,z.__bindingPointIndex),l.set(vt,rt))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,tt={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,b=null,_=null,M=null,R=null,w=null,P=new It(0,0,0),S=0,v=!1,y=null,E=null,I=null,C=null,U=null,Ft.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:Tt,bindFramebuffer:Gt,drawBuffers:Lt,useProgram:Jt,setBlending:N,setMaterial:Ot,setFlipSided:at,setCullFace:At,setLineWidth:dt,setPolygonOffset:qt,setScissorTest:St,activeTexture:L,bindTexture:A,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:Nt,texImage3D:Zt,updateUBOMapping:fe,uniformBlockBinding:Qt,texStorage2D:ee,texStorage3D:lt,texSubImage2D:$,texSubImage3D:Ut,compressedTexSubImage2D:pt,compressedTexSubImage3D:yt,scissor:Kt,viewport:Bt,reset:ve}}function sd(i,t,e,n){let s=zv(n);switch(e){case Nd:return i*t;case Od:return i*t;case zd:return i*t*2;case a0:return i*t/s.components*s.byteLength;case l0:return i*t/s.components*s.byteLength;case Fd:return i*t*2/s.components*s.byteLength;case c0:return i*t*2/s.components*s.byteLength;case Bd:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case h0:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case kc:return Math.max(i,16)*Math.max(t,8)/4;case zc:case Hc:return Math.max(i,8)*Math.max(t,8)/2;case Vc:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sa:case rh:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hd:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zv(i){switch(i){case ii:case Dd:return{byteLength:1,components:1};case jr:case Ld:case $e:return{byteLength:2,components:1};case r0:case o0:return{byteLength:2,components:4};case Ms:case s0:case ni:return{byteLength:4,components:1};case Ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Z,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return f?new OffscreenCanvas(L,A):Ta("canvas")}function x(L,A,H){let j=1,it=St(L);if((it.width>H||it.height>H)&&(j=H/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(j*it.width),Ut=Math.floor(j*it.height);d===void 0&&(d=p($,Ut));let pt=A?p($,Ut):d;return pt.width=$,pt.height=Ut,pt.getContext("2d").drawImage(L,0,0,$,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+$+"x"+Ut+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,A,H,j,it=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=A;if(A===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),A===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),A===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),A===i.RGBA){let Ut=it?ol:pe.getTransfer(j);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=Ut===Ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(L,A){let H;return L?A===null||A===Ms||A===ji?H=i.DEPTH24_STENCIL8:A===ni?H=i.DEPTH32F_STENCIL8:A===jr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ms||A===ji?H=i.DEPTH_COMPONENT24:A===ni?H=i.DEPTH_COMPONENT32F:A===jr&&(H=i.DEPTH_COMPONENT16),H}function R(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==an&&L.minFilter!==Yn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),S(A),A.isVideoTexture&&h.delete(A)}function P(L){let A=L.target;A.removeEventListener("dispose",P),y(A)}function S(L){let A=n.get(L);if(A.__webglInit===void 0)return;let H=L.source,j=u.get(H);if(j){let it=j[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&v(L),Object.keys(j).length===0&&u.delete(H)}n.remove(L)}function v(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let H=L.source,j=u.get(H);delete j[A.__cacheKey],o.memory.textures--}function y(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let it=0;it<A.__webglFramebuffer[j].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[j][it]);else i.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)i.deleteFramebuffer(A.__webglFramebuffer[j]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=L.textures;for(let j=0,it=H.length;j<it;j++){let $=n.get(H[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(H[j])}n.remove(L)}let E=0;function I(){E=0}function C(){let L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function O(L,A){let H=n.get(L);if(L.isVideoTexture&&dt(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){let j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,L,A);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function B(L,A){let H=n.get(L);if(L.version>0&&H.__version!==L.version){K(H,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function k(L,A){let H=n.get(L);if(L.version>0&&H.__version!==L.version){K(H,L,A);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function F(L,A){let H=n.get(L);if(L.version>0&&H.__version!==L.version){st(H,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let X={[wn]:i.REPEAT,[vs]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},tt={[an]:i.NEAREST,[Fp]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[kl]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},ot={[Gp]:i.NEVER,[Kp]:i.ALWAYS,[Wp]:i.LESS,[kd]:i.LEQUAL,[Xp]:i.EQUAL,[Zp]:i.GEQUAL,[qp]:i.GREATER,[Yp]:i.NOTEQUAL};function gt(L,A){if(A.type===ni&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Yn||A.magFilter===kl||A.magFilter===Fo||A.magFilter===ys||A.minFilter===Yn||A.minFilter===kl||A.minFilter===Fo||A.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,X[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,X[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,X[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,tt[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,tt[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==Fo&&A.minFilter!==ys||A.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ft(L,A){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let j=A.source,it=u.get(j);it===void 0&&(it={},u.set(j,it));let $=U(A);if($!==L.__cacheKey){it[$]===void 0&&(it[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),it[$].usedTimes++;let Ut=it[L.__cacheKey];Ut!==void 0&&(it[L.__cacheKey].usedTimes--,Ut.usedTimes===0&&v(A)),L.__cacheKey=$,L.__webglTexture=it[$].texture}return H}function K(L,A,H){let j=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=i.TEXTURE_3D);let it=Ft(L,A),$=A.source;e.bindTexture(j,L.__webglTexture,i.TEXTURE0+H);let Ut=n.get($);if($.version!==Ut.__version||it===!0){e.activeTexture(i.TEXTURE0+H);let pt=pe.getPrimaries(pe.workingColorSpace),yt=A.colorSpace===Xi?null:pe.getPrimaries(A.colorSpace),ee=A.colorSpace===Xi||pt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let lt=x(A.image,!1,s.maxTextureSize);lt=qt(A,lt);let Nt=r.convert(A.format,A.colorSpace),Zt=r.convert(A.type),Kt=_(A.internalFormat,Nt,Zt,A.colorSpace,A.isVideoTexture);gt(j,A);let Bt,fe=A.mipmaps,Qt=A.isVideoTexture!==!0,ve=Ut.__version===void 0||it===!0,z=$.dataReady,vt=R(A,lt);if(A.isDepthTexture)Kt=M(A.format===Ji,A.type),ve&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Kt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,lt.width,lt.height,0,Nt,Zt,null));else if(A.isDataTexture)if(fe.length>0){Qt&&ve&&e.texStorage2D(i.TEXTURE_2D,vt,Kt,fe[0].width,fe[0].height);for(let J=0,rt=fe.length;J<rt;J++)Bt=fe[J],Qt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Bt.width,Bt.height,Nt,Zt,Bt.data):e.texImage2D(i.TEXTURE_2D,J,Kt,Bt.width,Bt.height,0,Nt,Zt,Bt.data);A.generateMipmaps=!1}else Qt?(ve&&e.texStorage2D(i.TEXTURE_2D,vt,Kt,lt.width,lt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Nt,Zt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,lt.width,lt.height,0,Nt,Zt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Qt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Kt,fe[0].width,fe[0].height,lt.depth);for(let J=0,rt=fe.length;J<rt;J++)if(Bt=fe[J],A.format!==Bn)if(Nt!==null)if(Qt){if(z)if(A.layerUpdates.size>0){let Dt=sd(Bt.width,Bt.height,A.format,A.type);for(let Ct of A.layerUpdates){let ae=Bt.data.subarray(Ct*Dt/Bt.data.BYTES_PER_ELEMENT,(Ct+1)*Dt/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Ct,Bt.width,Bt.height,1,Nt,ae)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Bt.width,Bt.height,lt.depth,Nt,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Kt,Bt.width,Bt.height,lt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Bt.width,Bt.height,lt.depth,Nt,Zt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Kt,Bt.width,Bt.height,lt.depth,0,Nt,Zt,Bt.data)}else{Qt&&ve&&e.texStorage2D(i.TEXTURE_2D,vt,Kt,fe[0].width,fe[0].height);for(let J=0,rt=fe.length;J<rt;J++)Bt=fe[J],A.format!==Bn?Nt!==null?Qt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Bt.width,Bt.height,Nt,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Kt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Bt.width,Bt.height,Nt,Zt,Bt.data):e.texImage2D(i.TEXTURE_2D,J,Kt,Bt.width,Bt.height,0,Nt,Zt,Bt.data)}else if(A.isDataArrayTexture)if(Qt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Kt,lt.width,lt.height,lt.depth),z)if(A.layerUpdates.size>0){let J=sd(lt.width,lt.height,A.format,A.type);for(let rt of A.layerUpdates){let Dt=lt.data.subarray(rt*J/lt.data.BYTES_PER_ELEMENT,(rt+1)*J/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,Nt,Zt,Dt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Nt,Zt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,lt.width,lt.height,lt.depth,0,Nt,Zt,lt.data);else if(A.isData3DTexture)Qt?(ve&&e.texStorage3D(i.TEXTURE_3D,vt,Kt,lt.width,lt.height,lt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Nt,Zt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,lt.width,lt.height,lt.depth,0,Nt,Zt,lt.data);else if(A.isFramebufferTexture){if(ve)if(Qt)e.texStorage2D(i.TEXTURE_2D,vt,Kt,lt.width,lt.height);else{let J=lt.width,rt=lt.height;for(let Dt=0;Dt<vt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Kt,J,rt,0,Nt,Zt,null),J>>=1,rt>>=1}}else if(fe.length>0){if(Qt&&ve){let J=St(fe[0]);e.texStorage2D(i.TEXTURE_2D,vt,Kt,J.width,J.height)}for(let J=0,rt=fe.length;J<rt;J++)Bt=fe[J],Qt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Nt,Zt,Bt):e.texImage2D(i.TEXTURE_2D,J,Kt,Nt,Zt,Bt);A.generateMipmaps=!1}else if(Qt){if(ve){let J=St(lt);e.texStorage2D(i.TEXTURE_2D,vt,Kt,J.width,J.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Zt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Nt,Zt,lt);g(A)&&m(j),Ut.__version=$.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function st(L,A,H){if(A.image.length!==6)return;let j=Ft(L,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let $=n.get(it);if(it.version!==$.__version||j===!0){e.activeTexture(i.TEXTURE0+H);let Ut=pe.getPrimaries(pe.workingColorSpace),pt=A.colorSpace===Xi?null:pe.getPrimaries(A.colorSpace),yt=A.colorSpace===Xi||Ut===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ee=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,Nt=[];for(let rt=0;rt<6;rt++)!ee&&!lt?Nt[rt]=x(A.image[rt],!0,s.maxCubemapSize):Nt[rt]=lt?A.image[rt].image:A.image[rt],Nt[rt]=qt(A,Nt[rt]);let Zt=Nt[0],Kt=r.convert(A.format,A.colorSpace),Bt=r.convert(A.type),fe=_(A.internalFormat,Kt,Bt,A.colorSpace),Qt=A.isVideoTexture!==!0,ve=$.__version===void 0||j===!0,z=it.dataReady,vt=R(A,Zt);gt(i.TEXTURE_CUBE_MAP,A);let J;if(ee){Qt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,fe,Zt.width,Zt.height);for(let rt=0;rt<6;rt++){J=Nt[rt].mipmaps;for(let Dt=0;Dt<J.length;Dt++){let Ct=J[Dt];A.format!==Bn?Kt!==null?Qt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,0,0,Ct.width,Ct.height,Kt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,fe,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,0,0,Ct.width,Ct.height,Kt,Bt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,fe,Ct.width,Ct.height,0,Kt,Bt,Ct.data)}}}else{if(J=A.mipmaps,Qt&&ve){J.length>0&&vt++;let rt=St(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,fe,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Nt[rt].width,Nt[rt].height,Kt,Bt,Nt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,fe,Nt[rt].width,Nt[rt].height,0,Kt,Bt,Nt[rt].data);for(let Dt=0;Dt<J.length;Dt++){let ae=J[Dt].image[rt].image;Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,0,0,ae.width,ae.height,Kt,Bt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,fe,ae.width,ae.height,0,Kt,Bt,ae.data)}}else{Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Kt,Bt,Nt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,fe,Kt,Bt,Nt[rt]);for(let Dt=0;Dt<J.length;Dt++){let Ct=J[Dt];Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,0,0,Kt,Bt,Ct.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,fe,Kt,Bt,Ct.image[rt])}}}g(A)&&m(i.TEXTURE_CUBE_MAP),$.__version=it.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function xt(L,A,H,j,it,$){let Ut=r.convert(H.format,H.colorSpace),pt=r.convert(H.type),yt=_(H.internalFormat,Ut,pt,H.colorSpace),ee=n.get(A),lt=n.get(H);if(lt.__renderTarget=A,!ee.__hasExternalTextures){let Nt=Math.max(1,A.width>>$),Zt=Math.max(1,A.height>>$);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,$,yt,Nt,Zt,A.depth,0,Ut,pt,null):e.texImage2D(it,$,yt,Nt,Zt,0,Ut,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,it,lt.__webglTexture,0,at(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,it,lt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(L,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let j=A.depthTexture,it=j&&j.isDepthTexture?j.type:null,$=M(A.stencilBuffer,it),Ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=at(A);At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,$,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,$,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,L)}else{let j=A.textures;for(let it=0;it<j.length;it++){let $=j[it],Ut=r.convert($.format,$.colorSpace),pt=r.convert($.type),yt=_($.internalFormat,Ut,pt,$.colorSpace),ee=at(A);H&&At(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,yt,A.width,A.height):At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,yt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,yt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);let it=j.__webglTexture,$=at(A);if(A.depthTexture.format===tr)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===Ji)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Gt(L){let A=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=j}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Tt(A.__webglFramebuffer,L)}else if(H){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=i.createRenderbuffer(),et(A.__webglDepthbuffer[j],L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),et(A.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(L,A,H){let j=n.get(L);A!==void 0&&xt(j.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Gt(L)}function Jt(L){let A=L.texture,H=n.get(L),j=n.get(A);L.addEventListener("dispose",P);let it=L.textures,$=L.isWebGLCubeRenderTarget===!0,Ut=it.length>1;if(Ut||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=A.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[pt]=[];for(let yt=0;yt<A.mipmaps.length;yt++)H.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else H.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)H.__webglFramebuffer[pt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let pt=0,yt=it.length;pt<yt;pt++){let ee=n.get(it[pt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&At(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){let yt=it[pt];H.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[pt]);let ee=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),Nt=_(yt.internalFormat,ee,lt,yt.colorSpace,L.isXRRenderTarget===!0),Zt=at(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Nt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,H.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),et(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),gt(i.TEXTURE_CUBE_MAP,A);for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)xt(H.__webglFramebuffer[pt][yt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else xt(H.__webglFramebuffer[pt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let pt=0,yt=it.length;pt<yt;pt++){let ee=it[pt],lt=n.get(ee);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),gt(i.TEXTURE_2D,ee),xt(H.__webglFramebuffer,L,ee,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),g(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),gt(pt,A),A.mipmaps&&A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)xt(H.__webglFramebuffer[yt],L,A,i.COLOR_ATTACHMENT0,pt,yt);else xt(H.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,pt,0);g(A)&&m(pt),e.unbindTexture()}L.depthBuffer&&Gt(L)}function nt(L){let A=L.textures;for(let H=0,j=A.length;H<j;H++){let it=A[H];if(g(it)){let $=b(L),Ut=n.get(it).__webglTexture;e.bindTexture($,Ut),m($),e.unbindTexture()}}}let ut=[],N=[];function Ot(L){if(L.samples>0){if(At(L)===!1){let A=L.textures,H=L.width,j=L.height,it=i.COLOR_BUFFER_BIT,$=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(L),pt=A.length>1;if(pt)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[yt]);let ee=n.get(A[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,it,i.NEAREST),l===!0&&(ut.length=0,N.length=0,ut.push(i.COLOR_ATTACHMENT0+yt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ut.push($),N.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[yt]);let ee=n.get(A[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function at(L){return Math.min(s.maxSamples,L.samples)}function At(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function dt(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function qt(L,A){let H=L.colorSpace,j=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Rn&&H!==Xi&&(pe.getTransfer(H)===Ee?(j!==Bn||it!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function St(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=Lt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=At}function Hv(i,t){function e(n,s=Xi){let r,o=pe.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===r0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===o0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dd)return i.BYTE;if(n===Ld)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===s0)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===$e)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Bd)return i.RGB;if(n===Bn)return i.RGBA;if(n===Od)return i.LUMINANCE;if(n===zd)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===a0)return i.RED;if(n===l0)return i.RED_INTEGER;if(n===Fd)return i.RG;if(n===c0)return i.RG_INTEGER;if(n===h0)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===_a||n===ba)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===Fc||n===Hc||n===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Gc||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Gc)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===jc||n===Jc||n===Qc||n===$c||n===th||n===eh||n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===rh||n===oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hd||n===ah||n===lh||n===ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Th=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=new Ah,g=e.getContextAttributes(),m=null,b=null,_=[],M=[],R=new Z,w=null,P=new pn;P.viewport=new _e;let S=new pn;S.viewport=new _e;let v=[P,S],y=new Th,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=_[K];return st===void 0&&(st=new qr,_[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=_[K];return st===void 0&&(st=new qr,_[K]=st),st.getGripSpace()},this.getHand=function(K){let st=_[K];return st===void 0&&(st=new qr,_[K]=st),st.getHandSpace()};function C(K){let st=M.indexOf(K.inputSource);if(st===-1)return;let xt=_[st];xt!==void 0&&(xt.update(K.inputSource,K.frame,c||o),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let K=0;K<_.length;K++){let st=M[K];st!==null&&(M[K]=null,_[K].disconnect(st))}E=null,I=null,x.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,b=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Oe(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,xt=null,et=null;g.depth&&(et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Ji:tr,xt=g.stencil?ji:Ms);let Tt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Oe(u.textureWidth,u.textureHeight,{format:Bn,type:ii,depthTexture:new ur(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(K){for(let st=0;st<K.removed.length;st++){let xt=K.removed[st],et=M.indexOf(xt);et>=0&&(M[et]=null,_[et].disconnect(xt))}for(let st=0;st<K.added.length;st++){let xt=K.added[st],et=M.indexOf(xt);if(et===-1){for(let Gt=0;Gt<_.length;Gt++)if(Gt>=M.length){M.push(xt),et=Gt;break}else if(M[Gt]===null){M[Gt]=xt,et=Gt;break}if(et===-1)break}let Tt=_[et];Tt&&Tt.connect(xt)}}let B=new T,k=new T;function F(K,st,xt){B.setFromMatrixPosition(st.matrixWorld),k.setFromMatrixPosition(xt.matrixWorld);let et=B.distanceTo(k),Tt=st.projectionMatrix.elements,Gt=xt.projectionMatrix.elements,Lt=Tt[14]/(Tt[10]-1),Jt=Tt[14]/(Tt[10]+1),nt=(Tt[9]+1)/Tt[5],ut=(Tt[9]-1)/Tt[5],N=(Tt[8]-1)/Tt[0],Ot=(Gt[8]+1)/Gt[0],at=Lt*N,At=Lt*Ot,dt=et/(-N+Ot),qt=dt*-N;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qt),K.translateZ(dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Tt[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let St=Lt+dt,L=Jt+dt,A=at-qt,H=At+(et-qt),j=nt*Jt/L*St,it=ut*Jt/L*St;K.projectionMatrix.makePerspective(A,H,j,it,St,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function X(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let st=K.near,xt=K.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),y.near=S.near=P.near=st,y.far=S.far=P.far=xt,(E!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,I=y.far),P.layers.mask=K.layers.mask|2,S.layers.mask=K.layers.mask|4,y.layers.mask=P.layers.mask|S.layers.mask;let et=K.parent,Tt=y.cameras;X(y,et);for(let Gt=0;Gt<Tt.length;Gt++)X(Tt[Gt],et);Tt.length===2?F(y,P,S):y.projectionMatrix.copy(P.projectionMatrix),tt(K,y,et)};function tt(K,st,xt){xt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=dh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ot=null;function gt(K,st){if(h=st.getViewerPose(c||o),p=st,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let et=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,et=!0);for(let Gt=0;Gt<xt.length;Gt++){let Lt=xt[Gt],Jt=null;if(f!==null)Jt=f.getViewport(Lt);else{let ut=d.getViewSubImage(u,Lt);Jt=ut.viewport,Gt===0&&(t.setRenderTargetTextures(b,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(b))}let nt=v[Gt];nt===void 0&&(nt=new pn,nt.layers.enable(Gt),nt.viewport=new _e,v[Gt]=nt),nt.matrix.fromArray(Lt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Lt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Gt===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),et===!0&&y.cameras.push(nt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Gt=d.getDepthInformation(xt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,s.renderState)}}for(let xt=0;xt<_.length;xt++){let et=M[xt],Tt=_[xt];et!==null&&Tt!==void 0&&Tt.update(et,st,c||o)}ot&&ot(K,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let Ft=new Xd;Ft.setAnimationLoop(gt),this.setAnimationLoop=function(K){ot=K},this.dispose=function(){}}},ms=new Ye,Wv=new zt;function Xv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Wd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,_,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),_=b.envMap,M=b.envMapRotation;_&&(g.envMap.value=_,ms.copy(M),ms.x*=-1,ms.y*=-1,ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(ms)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let M=_.program;n.uniformBlockBinding(b,M)}function c(b,_){let M=s[b.id];M===void 0&&(p(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",g));let R=_.program;n.updateUBOMapping(b,R);let w=t.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function h(b){let _=d();b.__bindingPointIndex=_;let M=i.createBuffer(),R=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let _=s[b.id],M=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,P=M.length;w<P;w++){let S=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,y=S.length;v<y;v++){let E=S[v];if(f(E,w,v,R)===!0){let I=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],U=0;for(let O=0;O<C.length;O++){let B=C[O],k=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+U,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,U),U+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,_,M,R){let w=b.value,P=_+"_"+M;if(R[P]===void 0)return typeof w=="number"||typeof w=="boolean"?R[P]=w:R[P]=w.clone(),!0;{let S=R[P];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return R[P]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function p(b){let _=b.uniforms,M=0,R=16;for(let P=0,S=_.length;P<S;P++){let v=Array.isArray(_[P])?_[P]:[_[P]];for(let y=0,E=v.length;y<E;y++){let I=v[y],C=Array.isArray(I.value)?I.value:[I.value];for(let U=0,O=C.length;U<O;U++){let B=C[U],k=x(B),F=M%R,X=F%k.boundary,tt=F+X;M+=X,tt!==0&&R-tt<k.storage&&(M+=R-tt),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=k.storage}}}let w=M%R;return w>0&&(M+=R-w),b.__size=M,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var La=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=Zi,this.toneMappingExposure=1;let M=this,R=!1,w=0,P=0,S=null,v=-1,y=null,E=new _e,I=new _e,C=null,U=new It(0),O=0,B=e.width,k=e.height,F=1,X=null,tt=null,ot=new _e(0,0,B,k),gt=new _e(0,0,B,k),Ft=!1,K=new Jr,st=!1,xt=!1,et=new zt,Tt=new zt,Gt=new T,Lt=new _e,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ut(){return S===null?F:1}let N=n;function Ot(D,V){return e.getContext(D,V)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),N===null){let V="webgl2";if(N=Ot(V,D),N===null)throw Ot(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let at,At,dt,qt,St,L,A,H,j,it,$,Ut,pt,yt,ee,lt,Nt,Zt,Kt,Bt,fe,Qt,ve,z;function vt(){at=new lx(N),at.init(),Qt=new Hv(N,at),At=new nx(N,at,t,Qt),dt=new Ov(N,at),At.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),qt=new ux(N),St=new Ev,L=new Fv(N,at,dt,St,At,Qt,qt),A=new sx(M),H=new ax(M),j=new vm(N),ve=new tx(N,j),it=new cx(N,j,qt,ve),$=new fx(N,it,j,qt),Kt=new dx(N,At,L),lt=new ix(St),Ut=new Sv(M,A,H,at,At,ve,lt),pt=new Xv(M,St),yt=new Tv,ee=new Dv(at),Zt=new $1(M,A,H,dt,$,f,l),Nt=new Nv(M,$,At),z=new qv(N,qt,At,dt),Bt=new ex(N,at,qt),fe=new hx(N,at,qt),qt.programs=Ut.programs,M.capabilities=At,M.extensions=at,M.properties=St,M.renderLists=yt,M.shadowMap=Nt,M.state=dt,M.info=qt}vt();let J=new Rh(M,N);this.xr=J,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=at.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=at.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(B,k,!1))},this.getSize=function(D){return D.set(B,k)},this.setSize=function(D,V,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=D,k=V,e.width=Math.floor(D*F),e.height=Math.floor(V*F),q===!0&&(e.style.width=D+"px",e.style.height=V+"px"),this.setViewport(0,0,D,V)},this.getDrawingBufferSize=function(D){return D.set(B*F,k*F).floor()},this.setDrawingBufferSize=function(D,V,q){B=D,k=V,F=q,e.width=Math.floor(D*q),e.height=Math.floor(V*q),this.setViewport(0,0,D,V)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(ot)},this.setViewport=function(D,V,q,Y){D.isVector4?ot.set(D.x,D.y,D.z,D.w):ot.set(D,V,q,Y),dt.viewport(E.copy(ot).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(gt)},this.setScissor=function(D,V,q,Y){D.isVector4?gt.set(D.x,D.y,D.z,D.w):gt.set(D,V,q,Y),dt.scissor(I.copy(gt).multiplyScalar(F).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(D){dt.setScissorTest(Ft=D)},this.setOpaqueSort=function(D){X=D},this.setTransparentSort=function(D){tt=D},this.getClearColor=function(D){return D.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(D=!0,V=!0,q=!0){let Y=0;if(D){let G=!1;if(S!==null){let ft=S.texture.format;G=ft===h0||ft===c0||ft===l0}if(G){let ft=S.texture.type,Pt=ft===ii||ft===Ms||ft===jr||ft===ji||ft===r0||ft===o0,Ht=Zt.getClearColor(),kt=Zt.getClearAlpha(),ie=Ht.r,le=Ht.g,Vt=Ht.b;Pt?(p[0]=ie,p[1]=le,p[2]=Vt,p[3]=kt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=ie,x[1]=le,x[2]=Vt,x[3]=kt,N.clearBufferiv(N.COLOR,0,x))}else Y|=N.COLOR_BUFFER_BIT}V&&(Y|=N.DEPTH_BUFFER_BIT),q&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),yt.dispose(),ee.dispose(),St.dispose(),A.dispose(),H.dispose(),$.dispose(),ve.dispose(),z.dispose(),Ut.dispose(),J.dispose(),J.removeEventListener("sessionstart",Q0),J.removeEventListener("sessionend",$0),cs.stop()};function rt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let D=qt.autoReset,V=Nt.enabled,q=Nt.autoUpdate,Y=Nt.needsUpdate,G=Nt.type;vt(),qt.autoReset=D,Nt.enabled=V,Nt.autoUpdate=q,Nt.needsUpdate=Y,Nt.type=G}function Ct(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ae(D){let V=D.target;V.removeEventListener("dispose",ae),je(V)}function je(D){Mn(D),St.remove(D)}function Mn(D){let V=St.get(D).programs;V!==void 0&&(V.forEach(function(q){Ut.releaseProgram(q)}),D.isShaderMaterial&&Ut.releaseShaderCache(D))}this.renderBufferDirect=function(D,V,q,Y,G,ft){V===null&&(V=Jt);let Pt=G.isMesh&&G.matrixWorld.determinant()<0,Ht=gp(D,V,q,Y,G);dt.setMaterial(Y,Pt);let kt=q.index,ie=1;if(Y.wireframe===!0){if(kt=it.getWireframeAttribute(q),kt===void 0)return;ie=2}let le=q.drawRange,Vt=q.attributes.position,ye=le.start*ie,Be=(le.start+le.count)*ie;ft!==null&&(ye=Math.max(ye,ft.start*ie),Be=Math.min(Be,(ft.start+ft.count)*ie)),kt!==null?(ye=Math.max(ye,0),Be=Math.min(Be,kt.count)):Vt!=null&&(ye=Math.max(ye,0),Be=Math.min(Be,Vt.count));let Ve=Be-ye;if(Ve<0||Ve===1/0)return;ve.setup(G,Y,Ht,q,kt);let Nn,be=Bt;if(kt!==null&&(Nn=j.get(kt),be=fe,be.setIndex(Nn)),G.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*ut()),be.setMode(N.LINES)):be.setMode(N.TRIANGLES);else if(G.isLine){let Xt=Y.linewidth;Xt===void 0&&(Xt=1),dt.setLineWidth(Xt*ut()),G.isLineSegments?be.setMode(N.LINES):G.isLineLoop?be.setMode(N.LINE_LOOP):be.setMode(N.LINE_STRIP)}else G.isPoints?be.setMode(N.POINTS):G.isSprite&&be.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)be.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Xt=G._multiDrawStarts,bi=G._multiDrawCounts,Se=G._multiDrawCount,Qn=kt?j.get(kt).bytesPerElement:1,Ds=St.get(Y).currentProgram.getUniforms();for(let Fn=0;Fn<Se;Fn++)Ds.setValue(N,"_gl_DrawID",Fn),be.render(Xt[Fn]/Qn,bi[Fn])}else if(G.isInstancedMesh)be.renderInstances(ye,Ve,G.count);else if(q.isInstancedBufferGeometry){let Xt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,bi=Math.min(q.instanceCount,Xt);be.renderInstances(ye,Ve,bi)}else be.render(ye,Ve)};function Te(D,V,q){D.transparent===!0&&D.side===rn&&D.forceSinglePass===!1?(D.side=Sn,D.needsUpdate=!0,zo(D,V,q),D.side=Ki,D.needsUpdate=!0,zo(D,V,q),D.side=rn):zo(D,V,q)}this.compile=function(D,V,q=null){q===null&&(q=D),m=ee.get(q),m.init(V),_.push(m),q.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),D!==q&&D.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let Y=new Set;return D.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let Pt=0;Pt<ft.length;Pt++){let Ht=ft[Pt];Te(Ht,q,G),Y.add(Ht)}else Te(ft,q,G),Y.add(ft)}),_.pop(),m=null,Y},this.compileAsync=function(D,V,q=null){let Y=this.compile(D,V,q);return new Promise(G=>{function ft(){if(Y.forEach(function(Pt){St.get(Pt).currentProgram.isReady()&&Y.delete(Pt)}),Y.size===0){G(D);return}setTimeout(ft,10)}at.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Jn=null;function _i(D){Jn&&Jn(D)}function Q0(){cs.stop()}function $0(){cs.start()}let cs=new Xd;cs.setAnimationLoop(_i),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(D){Jn=D,J.setAnimationLoop(D),D===null?cs.stop():cs.start()},J.addEventListener("sessionstart",Q0),J.addEventListener("sessionend",$0),this.render=function(D,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(V),V=J.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,V,S),m=ee.get(D,_.length),m.init(V),_.push(m),Tt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(Tt),xt=this.localClippingEnabled,st=lt.init(this.clippingPlanes,xt),g=yt.get(D,b.length),g.init(),b.push(g),J.enabled===!0&&J.isPresenting===!0){let ft=M.xr.getDepthSensingMesh();ft!==null&&Hl(ft,V,-1/0,M.sortObjects)}Hl(D,V,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(X,tt),nt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,nt&&Zt.addToRenderList(g,D),this.info.render.frame++,st===!0&&lt.beginShadows();let q=m.state.shadowsArray;Nt.render(q,D,V),st===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,G=g.transmissive;if(m.setupLights(),V.isArrayCamera){let ft=V.cameras;if(G.length>0)for(let Pt=0,Ht=ft.length;Pt<Ht;Pt++){let kt=ft[Pt];eu(Y,G,D,kt)}nt&&Zt.render(D);for(let Pt=0,Ht=ft.length;Pt<Ht;Pt++){let kt=ft[Pt];tu(g,D,kt,kt.viewport)}}else G.length>0&&eu(Y,G,D,V),nt&&Zt.render(D),tu(g,D,V);S!==null&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(M,D,V),ve.resetDefaultState(),v=-1,y=null,_.pop(),_.length>0?(m=_[_.length-1],st===!0&&lt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Hl(D,V,q,Y){if(D.visible===!1)return;if(D.layers.test(V.layers)){if(D.isGroup)q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(V);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||K.intersectsSprite(D)){Y&&Lt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);let Pt=$.update(D),Ht=D.material;Ht.visible&&g.push(D,Pt,Ht,q,Lt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||K.intersectsObject(D))){let Pt=$.update(D),Ht=D.material;if(Y&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Lt.copy(D.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Lt.copy(Pt.boundingSphere.center)),Lt.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ht)){let kt=Pt.groups;for(let ie=0,le=kt.length;ie<le;ie++){let Vt=kt[ie],ye=Ht[Vt.materialIndex];ye&&ye.visible&&g.push(D,Pt,ye,q,Lt.z,Vt)}}else Ht.visible&&g.push(D,Pt,Ht,q,Lt.z,null)}}let ft=D.children;for(let Pt=0,Ht=ft.length;Pt<Ht;Pt++)Hl(ft[Pt],V,q,Y)}function tu(D,V,q,Y){let G=D.opaque,ft=D.transmissive,Pt=D.transparent;m.setupLightsView(q),st===!0&&lt.setGlobalState(M.clippingPlanes,q),Y&&dt.viewport(E.copy(Y)),G.length>0&&Oo(G,V,q),ft.length>0&&Oo(ft,V,q),Pt.length>0&&Oo(Pt,V,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function eu(D,V,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Oe(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?$e:ii,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ft=m.state.transmissionRenderTarget[Y.id],Pt=Y.viewport||E;ft.setSize(Pt.z,Pt.w);let Ht=M.getRenderTarget();M.setRenderTarget(ft),M.getClearColor(U),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),nt&&Zt.render(q);let kt=M.toneMapping;M.toneMapping=Zi;let ie=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),st===!0&&lt.setGlobalState(M.clippingPlanes,Y),Oo(D,q,Y),L.updateMultisampleRenderTarget(ft),L.updateRenderTargetMipmap(ft),at.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Vt=0,ye=V.length;Vt<ye;Vt++){let Be=V[Vt],Ve=Be.object,Nn=Be.geometry,be=Be.material,Xt=Be.group;if(be.side===rn&&Ve.layers.test(Y.layers)){let bi=be.side;be.side=Sn,be.needsUpdate=!0,nu(Ve,q,Y,Nn,be,Xt),be.side=bi,be.needsUpdate=!0,le=!0}}le===!0&&(L.updateMultisampleRenderTarget(ft),L.updateRenderTargetMipmap(ft))}M.setRenderTarget(Ht),M.setClearColor(U,O),ie!==void 0&&(Y.viewport=ie),M.toneMapping=kt}function Oo(D,V,q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ft=D.length;G<ft;G++){let Pt=D[G],Ht=Pt.object,kt=Pt.geometry,ie=Y===null?Pt.material:Y,le=Pt.group;Ht.layers.test(q.layers)&&nu(Ht,V,q,kt,ie,le)}}function nu(D,V,q,Y,G,ft){D.onBeforeRender(M,V,q,Y,G,ft),D.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),G.onBeforeRender(M,V,q,Y,D,ft),G.transparent===!0&&G.side===rn&&G.forceSinglePass===!1?(G.side=Sn,G.needsUpdate=!0,M.renderBufferDirect(q,V,Y,G,D,ft),G.side=Ki,G.needsUpdate=!0,M.renderBufferDirect(q,V,Y,G,D,ft),G.side=rn):M.renderBufferDirect(q,V,Y,G,D,ft),D.onAfterRender(M,V,q,Y,G,ft)}function zo(D,V,q){V.isScene!==!0&&(V=Jt);let Y=St.get(D),G=m.state.lights,ft=m.state.shadowsArray,Pt=G.state.version,Ht=Ut.getParameters(D,G.state,ft,V,q),kt=Ut.getProgramCacheKey(Ht),ie=Y.programs;Y.environment=D.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(D.isMeshStandardMaterial?H:A).get(D.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&D.envMap===null?V.environmentRotation:D.envMapRotation,ie===void 0&&(D.addEventListener("dispose",ae),ie=new Map,Y.programs=ie);let le=ie.get(kt);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===Pt)return su(D,Ht),le}else Ht.uniforms=Ut.getUniforms(D),D.onBeforeCompile(Ht,M),le=Ut.acquireProgram(Ht,kt),ie.set(kt,le),Y.uniforms=Ht.uniforms;let Vt=Y.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Vt.clippingPlanes=lt.uniform),su(D,Ht),Y.needsLights=vp(D),Y.lightsStateVersion=Pt,Y.needsLights&&(Vt.ambientLightColor.value=G.state.ambient,Vt.lightProbe.value=G.state.probe,Vt.directionalLights.value=G.state.directional,Vt.directionalLightShadows.value=G.state.directionalShadow,Vt.spotLights.value=G.state.spot,Vt.spotLightShadows.value=G.state.spotShadow,Vt.rectAreaLights.value=G.state.rectArea,Vt.ltc_1.value=G.state.rectAreaLTC1,Vt.ltc_2.value=G.state.rectAreaLTC2,Vt.pointLights.value=G.state.point,Vt.pointLightShadows.value=G.state.pointShadow,Vt.hemisphereLights.value=G.state.hemi,Vt.directionalShadowMap.value=G.state.directionalShadowMap,Vt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Vt.spotShadowMap.value=G.state.spotShadowMap,Vt.spotLightMatrix.value=G.state.spotLightMatrix,Vt.spotLightMap.value=G.state.spotLightMap,Vt.pointShadowMap.value=G.state.pointShadowMap,Vt.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=le,Y.uniformsList=null,le}function iu(D){if(D.uniformsList===null){let V=D.currentProgram.getUniforms();D.uniformsList=nr.seqWithValue(V.seq,D.uniforms)}return D.uniformsList}function su(D,V){let q=St.get(D);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function gp(D,V,q,Y,G){V.isScene!==!0&&(V=Jt),L.resetTextureUnits();let ft=V.fog,Pt=Y.isMeshStandardMaterial?V.environment:null,Ht=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Rn,kt=(Y.isMeshStandardMaterial?H:A).get(Y.envMap||Pt),ie=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Vt=!!q.morphAttributes.position,ye=!!q.morphAttributes.normal,Be=!!q.morphAttributes.color,Ve=Zi;Y.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ve=M.toneMapping);let Nn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,be=Nn!==void 0?Nn.length:0,Xt=St.get(Y),bi=m.state.lights;if(st===!0&&(xt===!0||D!==y)){let Wn=D===y&&Y.id===v;lt.setState(Y,D,Wn)}let Se=!1;Y.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==bi.state.version||Xt.outputColorSpace!==Ht||G.isBatchedMesh&&Xt.batching===!1||!G.isBatchedMesh&&Xt.batching===!0||G.isBatchedMesh&&Xt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Xt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Xt.instancing===!1||!G.isInstancedMesh&&Xt.instancing===!0||G.isSkinnedMesh&&Xt.skinning===!1||!G.isSkinnedMesh&&Xt.skinning===!0||G.isInstancedMesh&&Xt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Xt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Xt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Xt.instancingMorph===!1&&G.morphTexture!==null||Xt.envMap!==kt||Y.fog===!0&&Xt.fog!==ft||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==lt.numPlanes||Xt.numIntersection!==lt.numIntersection)||Xt.vertexAlphas!==ie||Xt.vertexTangents!==le||Xt.morphTargets!==Vt||Xt.morphNormals!==ye||Xt.morphColors!==Be||Xt.toneMapping!==Ve||Xt.morphTargetsCount!==be)&&(Se=!0):(Se=!0,Xt.__version=Y.version);let Qn=Xt.currentProgram;Se===!0&&(Qn=zo(Y,V,G));let Ds=!1,Fn=!1,Ir=!1,Ge=Qn.getUniforms(),ui=Xt.uniforms;if(dt.useProgram(Qn.program)&&(Ds=!0,Fn=!0,Ir=!0),Y.id!==v&&(v=Y.id,Fn=!0),Ds||y!==D){dt.buffers.depth.getReversed()?(et.copy(D.projectionMatrix),$p(et),tm(et),Ge.setValue(N,"projectionMatrix",et)):Ge.setValue(N,"projectionMatrix",D.projectionMatrix),Ge.setValue(N,"viewMatrix",D.matrixWorldInverse);let Oi=Ge.map.cameraPosition;Oi!==void 0&&Oi.setValue(N,Gt.setFromMatrixPosition(D.matrixWorld)),At.logarithmicDepthBuffer&&Ge.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ge.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,Fn=!0,Ir=!0)}if(G.isSkinnedMesh){Ge.setOptional(N,G,"bindMatrix"),Ge.setOptional(N,G,"bindMatrixInverse");let Wn=G.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Ge.setValue(N,"boneTexture",Wn.boneTexture,L))}G.isBatchedMesh&&(Ge.setOptional(N,G,"batchingTexture"),Ge.setValue(N,"batchingTexture",G._matricesTexture,L),Ge.setOptional(N,G,"batchingIdTexture"),Ge.setValue(N,"batchingIdTexture",G._indirectTexture,L),Ge.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Ge.setValue(N,"batchingColorTexture",G._colorsTexture,L));let Dr=q.morphAttributes;if((Dr.position!==void 0||Dr.normal!==void 0||Dr.color!==void 0)&&Kt.update(G,q,Qn),(Fn||Xt.receiveShadow!==G.receiveShadow)&&(Xt.receiveShadow=G.receiveShadow,Ge.setValue(N,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ui.envMap.value=kt,ui.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(ui.envMapIntensity.value=V.environmentIntensity),Fn&&(Ge.setValue(N,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&xp(ui,Ir),ft&&Y.fog===!0&&pt.refreshFogUniforms(ui,ft),pt.refreshMaterialUniforms(ui,Y,F,k,m.state.transmissionRenderTarget[D.id]),nr.upload(N,iu(Xt),ui,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(nr.upload(N,iu(Xt),ui,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ge.setValue(N,"center",G.center),Ge.setValue(N,"modelViewMatrix",G.modelViewMatrix),Ge.setValue(N,"normalMatrix",G.normalMatrix),Ge.setValue(N,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Wn=Y.uniformsGroups;for(let Oi=0,zi=Wn.length;Oi<zi;Oi++){let ru=Wn[Oi];z.update(ru,Qn),z.bind(ru,Qn)}}return Qn}function xp(D,V){D.ambientLightColor.needsUpdate=V,D.lightProbe.needsUpdate=V,D.directionalLights.needsUpdate=V,D.directionalLightShadows.needsUpdate=V,D.pointLights.needsUpdate=V,D.pointLightShadows.needsUpdate=V,D.spotLights.needsUpdate=V,D.spotLightShadows.needsUpdate=V,D.rectAreaLights.needsUpdate=V,D.hemisphereLights.needsUpdate=V}function vp(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,V,q){St.get(D.texture).__webglTexture=V,St.get(D.depthTexture).__webglTexture=q;let Y=St.get(D);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,V){let q=St.get(D);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(D,V=0,q=0){S=D,w=V,P=q;let Y=!0,G=null,ft=!1,Pt=!1;if(D){let kt=St.get(D);if(kt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(kt.__webglFramebuffer===void 0)L.setupRenderTarget(D);else if(kt.__hasExternalTextures)L.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Vt=D.depthTexture;if(kt.__boundDepthTexture!==Vt){if(Vt!==null&&St.has(Vt)&&(D.width!==Vt.image.width||D.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(D)}}let ie=D.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Pt=!0);let le=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(le[V])?G=le[V][q]:G=le[V],ft=!0):D.samples>0&&L.useMultisampledRTT(D)===!1?G=St.get(D).__webglMultisampledFramebuffer:Array.isArray(le)?G=le[q]:G=le,E.copy(D.viewport),I.copy(D.scissor),C=D.scissorTest}else E.copy(ot).multiplyScalar(F).floor(),I.copy(gt).multiplyScalar(F).floor(),C=Ft;if(dt.bindFramebuffer(N.FRAMEBUFFER,G)&&Y&&dt.drawBuffers(D,G),dt.viewport(E),dt.scissor(I),dt.setScissorTest(C),ft){let kt=St.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,kt.__webglTexture,q)}else if(Pt){let kt=St.get(D.texture),ie=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,q||0,ie)}v=-1},this.readRenderTargetPixels=function(D,V,q,Y,G,ft,Pt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ht=Ht[Pt]),Ht){dt.bindFramebuffer(N.FRAMEBUFFER,Ht);try{let kt=D.texture,ie=kt.format,le=kt.type;if(!At.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=D.width-Y&&q>=0&&q<=D.height-G&&N.readPixels(V,q,Y,G,Qt.convert(ie),Qt.convert(le),ft)}finally{let kt=S!==null?St.get(S).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(D,V,q,Y,G,ft,Pt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ht=Ht[Pt]),Ht){let kt=D.texture,ie=kt.format,le=kt.type;if(!At.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=D.width-Y&&q>=0&&q<=D.height-G){dt.bindFramebuffer(N.FRAMEBUFFER,Ht);let Vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Vt),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(V,q,Y,G,Qt.convert(ie),Qt.convert(le),0);let ye=S!==null?St.get(S).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,ye);let Be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Qp(N,Be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.deleteBuffer(Vt),N.deleteSync(Be),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,V=null,q=0){D.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,D=arguments[1]);let Y=Math.pow(2,-q),G=Math.floor(D.image.width*Y),ft=Math.floor(D.image.height*Y),Pt=V!==null?V.x:0,Ht=V!==null?V.y:0;L.setTexture2D(D,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Pt,Ht,G,ft),dt.unbindTexture()},this.copyTextureToTexture=function(D,V,q=null,Y=null,G=0){D.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,D=arguments[1],V=arguments[2],G=arguments[3]||0,q=null);let ft,Pt,Ht,kt,ie,le,Vt,ye,Be,Ve=D.isCompressedTexture?D.mipmaps[G]:D.image;q!==null?(ft=q.max.x-q.min.x,Pt=q.max.y-q.min.y,Ht=q.isBox3?q.max.z-q.min.z:1,kt=q.min.x,ie=q.min.y,le=q.isBox3?q.min.z:0):(ft=Ve.width,Pt=Ve.height,Ht=Ve.depth||1,kt=0,ie=0,le=0),Y!==null?(Vt=Y.x,ye=Y.y,Be=Y.z):(Vt=0,ye=0,Be=0);let Nn=Qt.convert(V.format),be=Qt.convert(V.type),Xt;V.isData3DTexture?(L.setTexture3D(V,0),Xt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),Xt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),Xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let bi=N.getParameter(N.UNPACK_ROW_LENGTH),Se=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ds=N.getParameter(N.UNPACK_SKIP_ROWS),Fn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ie),N.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let Ir=D.isDataArrayTexture||D.isData3DTexture,Ge=V.isDataArrayTexture||V.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let ui=St.get(D),Dr=St.get(V),Wn=St.get(ui.__renderTarget),Oi=St.get(Dr.__renderTarget);dt.bindFramebuffer(N.READ_FRAMEBUFFER,Wn.__webglFramebuffer),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let zi=0;zi<Ht;zi++)Ir&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(D).__webglTexture,G,le+zi),D.isDepthTexture?(Ge&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(V).__webglTexture,G,Be+zi),N.blitFramebuffer(kt,ie,ft,Pt,Vt,ye,ft,Pt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ge?N.copyTexSubImage3D(Xt,G,Vt,ye,Be+zi,kt,ie,ft,Pt):N.copyTexSubImage2D(Xt,G,Vt,ye,Be+zi,kt,ie,ft,Pt);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ge?D.isDataTexture||D.isData3DTexture?N.texSubImage3D(Xt,G,Vt,ye,Be,ft,Pt,Ht,Nn,be,Ve.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,G,Vt,ye,Be,ft,Pt,Ht,Nn,Ve.data):N.texSubImage3D(Xt,G,Vt,ye,Be,ft,Pt,Ht,Nn,be,Ve):D.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,G,Vt,ye,ft,Pt,Nn,be,Ve.data):D.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,G,Vt,ye,Ve.width,Ve.height,Nn,Ve.data):N.texSubImage2D(N.TEXTURE_2D,G,Vt,ye,ft,Pt,Nn,be,Ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,bi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ds),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fn),G===0&&V.generateMipmaps&&N.generateMipmap(Xt),dt.unbindTexture()},this.copyTextureToTexture3D=function(D,V,q=null,Y=null,G=0){return D.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,D=arguments[2],V=arguments[3],G=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,V,q,Y,G)},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&L.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?L.setTextureCube(D,0):D.isData3DTexture?L.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?L.setTexture2DArray(D,0):L.setTexture2D(D,0),dt.unbindTexture()},this.resetState=function(){w=0,P=0,S=null,dt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}},Ua=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new T,Qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gi=class extends si{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ys,Or=new T,Zs=new T,Ks=new T,js=new Z,zr=new Z,jd=new zt,oa=new T,Fr=new T,aa=new T,rd=new Z,xc=new Z,od=new Z,Di=class extends ln{constructor(t=new gi){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Na(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Qr(n,3,0,!1)),Ys.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new Z(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),jd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;la(oa.set(-.5,-.5,0),Ks,o,Zs,s,r),la(Fr.set(.5,-.5,0),Ks,o,Zs,s,r),la(aa.set(.5,.5,0),Ks,o,Zs,s,r),rd.set(0,0),xc.set(1,0),od.set(1,1);let a=t.ray.intersectTriangle(oa,Fr,aa,!1,Or);if(a===null&&(la(Fr.set(-.5,.5,0),Ks,o,Zs,s,r),xc.set(0,1),a=t.ray.intersectTriangle(oa,aa,Fr,!1,Or),a===null))return;let l=t.ray.origin.distanceTo(Or);l<t.near||l>t.far||e.push({distance:l,point:Or.clone(),uv:qi.getInterpolation(Or,oa,Fr,aa,rd,xc,od,new Z),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function la(i,t,e,n,s,r){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*js.x-s*js.y,zr.y=s*js.x+r*js.y):zr.copy(js),i.copy(t),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(jd)}var ad=new T,ld=new _e,cd=new _e,Yv=new T,hd=new zt,ca=new T,vc=new Vn,ud=new zt,yc=new or,Ba=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ca),this.boundingSphere.expandByPoint(ca)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(s),t.ray.intersectsSphere(vc)!==!1&&(ud.copy(s).invert(),yc.copy(t.ray).applyMatrix4(ud),!(this.boundingBox!==null&&yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ld.fromBufferAttribute(s.attributes.skinIndex,t),cd.fromBufferAttribute(s.attributes.skinWeight,t),ad.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=cd.getComponent(r);if(o!==0){let a=ld.getComponent(r);hd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Yv.copy(ad).applyMatrix4(hd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ch=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},ts=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=an,h=an,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dd=new zt,Zv=new zt,Oa=class i{constructor(t=[],e=[]){this.uuid=pi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Zv;dd.multiplyMatrices(a,e[r]),dd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ts(e,t,t,Bn,ni);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ch),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},$r=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new zt,fd=new zt,ha=[],pd=new mi,Kv=new zt,Hr=new jt,kr=new Vn,to=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),pd.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),kr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),fd.multiplyMatrices(n,Js),Hr.matrixWorld=fd,Hr.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(s*this.count),s,this.count,a0,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var eo=class extends si{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},za=new T,Fa=new T,md=new zt,Vr=new or,ua=new Vn,Mc=new T,gd=new T,Ph=class extends ln{constructor(t=new we,e=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)za.fromBufferAttribute(e,s-1),Fa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=za.distanceTo(Fa);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;md.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),b=h.getX(x+1),_=da(this,t,Vr,l,m,b);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=da(this,t,Vr,l,x,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=da(this,t,Vr,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=da(this,t,Vr,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function da(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Fa.fromBufferAttribute(o,r),e.distanceSqToSegment(za,Fa,Mc,gd)>n)return;Mc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mc);if(!(l<t.near||l>t.far))return{distance:l,point:gd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var xd=new T,vd=new T,Ha=class extends Ph{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xd.fromBufferAttribute(e,s),vd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xd.distanceTo(vd);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var no=class extends si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yd=new zt,Ih=new or,fa=new Vn,pa=new T,ka=class extends ln{constructor(t=new we,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;yd.copy(s).invert(),Ih.copy(t.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let g=c.getX(p);pa.fromBufferAttribute(d,g),Md(pa,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)pa.fromBufferAttribute(d,p),Md(pa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Md(i,t,e,n,s,r,o){let a=Ih.distanceSqToPoint(i);if(a<e){let l=new T;Ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ne=class extends vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Z:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,s=[],r=[],o=[],a=new T,l=new zt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Z){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dh=class extends io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function f0(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ma=new T,_c=new f0,bc=new f0,Sc=new f0,Lh=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ma.subVectors(s[0],s[1]).add(s[0]),c=ma);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),_c.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),bc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Sc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),bc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Sc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(_c.calc(l),bc.calc(l),Sc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _d(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function jv(i,t){let e=1-i;return e*e*t}function Jv(i,t){return 2*(1-i)*i*t}function Qv(i,t){return i*i*t}function Yr(i,t,e,n){return jv(i,t)+Jv(i,e)+Qv(i,n)}function $v(i,t){let e=1-i;return e*e*e*t}function ty(i,t){let e=1-i;return 3*e*e*i*t}function ey(i,t){return 3*(1-i)*i*i*t}function ny(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return $v(i,t)+ty(i,e)+ey(i,n)+ny(i,s)}var Va=class extends Zn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uh=class extends Zn{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y),Zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Zn{constructor(t=new Z,e=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nh=class extends Zn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Zn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_s=class extends Zn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Z){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(_d(a,l.x,c.x,h.x,d.x),_d(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:Dh,CatmullRomCurve3:Lh,CubicBezierCurve:Va,CubicBezierCurve3:Uh,EllipseCurve:io,LineCurve:Ga,LineCurve3:Nh,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:_s,SplineCurve:Xa}),Bh=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new qa[s.type]().fromJSON(s))}return this}},dr=class extends Bh{constructor(t){super(),this.type="Path",this.currentPoint=new Z,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ga(this.currentPoint.clone(),new Z(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wa(this.currentPoint.clone(),new Z(t,e),new Z(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Va(this.currentPoint.clone(),new Z(t,e),new Z(n,s),new Z(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new io(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xi=class i extends we{constructor(t=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new T,u=new Z,f=new T,p=new T,x=new T,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=e;b++){let _=n+b*h*s,M=Math.sin(_),R=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*R,o.push(d.x,d.y,d.z),u.x=b/e,u.y=w/(t.length-1),a.push(u.x,u.y);let P=l[3*w+0]*M,S=l[3*w+1],v=l[3*w+0]*R;c.push(P,S,v)}}for(let b=0;b<e;b++)for(let _=0;_<t.length-1;_++){let M=_+b*t.length,R=M,w=M+t.length,P=M+t.length+1,S=M+1;r.push(R,w,S),r.push(P,S,w)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var es=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new T,h=new Z;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(f,2));function b(){let M=new T,R=new T,w=0,P=(e-t)/n;for(let S=0;S<=r;S++){let v=[],y=S/r,E=y*(e-t)+t;for(let I=0;I<=s;I++){let C=I/s,U=C*l+a,O=Math.sin(U),B=Math.cos(U);R.x=E*O,R.y=-y*n+g,R.z=E*B,d.push(R.x,R.y,R.z),M.set(O,P,B).normalize(),u.push(M.x,M.y,M.z),f.push(C,1-y),v.push(p++)}x.push(v)}for(let S=0;S<s;S++)for(let v=0;v<r;v++){let y=x[v][S],E=x[v+1][S],I=x[v+1][S+1],C=x[v][S+1];(t>0||v!==0)&&(h.push(y,E,C),w+=3),(e>0||v!==r-1)&&(h.push(E,I,C),w+=3)}c.addGroup(m,w,0),m+=w}function _(M){let R=p,w=new Z,P=new T,S=0,v=M===!0?t:e,y=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*y,0),u.push(0,y,0),f.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let U=I/s*l+a,O=Math.cos(U),B=Math.sin(U);P.x=v*B,P.y=g*y,P.z=v*O,d.push(P.x,P.y,P.z),u.push(0,y,0),w.x=O*.5+.5,w.y=B*.5*y+.5,f.push(w.x,w.y),p++}for(let I=0;I<s;I++){let C=R+I,U=E+I;M===!0?h.push(U,U+1,C):h.push(U+1,U,C),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},so=class i extends ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ya=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new T,M=new T,R=new T;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],M),f(e[w+2],R),l(_,M,R,b)}function l(b,_,M,R){let w=R+1,P=[];for(let S=0;S<=w;S++){P[S]=[];let v=b.clone().lerp(M,S/w),y=_.clone().lerp(M,S/w),E=w-S;for(let I=0;I<=E;I++)I===0&&S===w?P[S][I]=v:P[S][I]=v.clone().lerp(y,I/E)}for(let S=0;S<w;S++)for(let v=0;v<2*(w-S)-1;v++){let y=Math.floor(v/2);v%2===0?(u(P[S][y+1]),u(P[S+1][y]),u(P[S][y])):(u(P[S][y+1]),u(P[S+1][y+1]),u(P[S+1][y]))}}function c(b){let _=new T;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(b),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let b=new T;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let M=g(b)/2/Math.PI+.5,R=m(b)/Math.PI+.5;o.push(M,1-R)}p(),d()}function d(){for(let b=0;b<o.length;b+=6){let _=o[b+0],M=o[b+2],R=o[b+4],w=Math.max(_,M,R),P=Math.min(_,M,R);w>.9&&P<.1&&(_<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,_){let M=b*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let b=new T,_=new T,M=new T,R=new T,w=new Z,P=new Z,S=new Z;for(let v=0,y=0;v<r.length;v+=9,y+=6){b.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),S.set(o[y+4],o[y+5]),R.copy(b).add(_).add(M).divideScalar(3);let E=g(R);x(w,y+0,b,E),x(P,y+2,_,E),x(S,y+4,M,E)}}function x(b,_,M,R){R<0&&b.x===1&&(o[_]=b.x-1),M.x===0&&M.z===0&&(o[_]=R/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Za=class i extends Ya{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ro=class extends dr{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new dr().fromJSON(s))}return this}},iy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=ly(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)d=i[p],u=i[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return oo(r,o,e,a,l,f,0),o}};function Jd(i,t,e,n,s){let r,o;if(s===yy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=bd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=bd(r,i[r],i[r+1],o);return o&&ll(o,o.next)&&(lo(o),o=o.next),o}function bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ll(e,e.next)||Ke(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ry(i,n,s,r):sy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=oy(bs(i),t,e),oo(i,t,e,n,s,r,2)):o===2&&ay(i,t,e,n,s,r):oo(bs(i),t,e,n,s,r,1);break}}}function sy(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&$s(s,a,r,l,o,c,p.x,p.y)&&Ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ry(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=Oh(f,p,t,e,n),b=Oh(x,g,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=m&&M&&M.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&$s(a,h,l,d,c,u,_.x,_.y)&&Ke(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&$s(a,h,l,d,c,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&$s(a,h,l,d,c,u,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&$s(a,h,l,d,c,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function oy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ll(s,r)&&Qd(s,n,n.next,r)&&ao(s,r)&&ao(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),lo(n),lo(n.next),n=i=r),n=n.next}while(n!==i);return bs(n)}function ay(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gy(o,a)){let l=$d(o,a);o=bs(o,o.next),l=bs(l,l.next),oo(o,t,e,n,s,r,0),oo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ly(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Jd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(my(c));for(s.sort(cy),r=0;r<s.length;r++)e=hy(s[r],e);return e}function cy(i,t){return i.x-t.x}function hy(i,t){let e=uy(i,t);if(!e)return t;let n=$d(e,i);return bs(n,n.next),bs(e,e.next)}function uy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&$s(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),ao(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&dy(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function dy(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function fy(i,t,e,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,py(s)}function py(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function my(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $s(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function gy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xy(i,t)&&(ao(i,t)&&ao(t,i)&&vy(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||ll(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ll(i,t){return i.x===t.x&&i.y===t.y}function Qd(i,t,e,n){let s=xa(Ke(i,t,e)),r=xa(Ke(i,t,n)),o=xa(Ke(e,n,i)),a=xa(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&ga(i,e,t)||r===0&&ga(i,n,t)||o===0&&ga(e,i,n)||a===0&&ga(e,t,n))}function ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xa(i){return i>0?1:i<0?-1:0}function xy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ao(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function vy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $d(i,t){let e=new zh(i.i,i.x,i.y),n=new zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bd(i,t,e,n){let s=new zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sd(t),Ed(n,t);let o=t.length;e.forEach(Sd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ed(n,e[l]);let a=iy.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ka=class i extends we{constructor(t=new ro([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:My,_,M=!1,R,w,P,S;m&&(_=m.getSpacedPoints(h),M=!0,u=!1,R=m.computeFrenetFrames(h,!1),w=new T,P=new T,S=new T),u||(g=0,f=0,p=0,x=0);let v=a.extractPoints(c),y=v.shape,E=v.holes;if(!Kr.isClockWise(y)){y=y.reverse();for(let nt=0,ut=E.length;nt<ut;nt++){let N=E[nt];Kr.isClockWise(N)&&(E[nt]=N.reverse())}}let C=Kr.triangulateShape(y,E),U=y;for(let nt=0,ut=E.length;nt<ut;nt++){let N=E[nt];y=y.concat(N)}function O(nt,ut,N){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ut,N)}let B=y.length,k=C.length;function F(nt,ut,N){let Ot,at,At,dt=nt.x-ut.x,qt=nt.y-ut.y,St=N.x-nt.x,L=N.y-nt.y,A=dt*dt+qt*qt,H=dt*L-qt*St;if(Math.abs(H)>Number.EPSILON){let j=Math.sqrt(A),it=Math.sqrt(St*St+L*L),$=ut.x-qt/j,Ut=ut.y+dt/j,pt=N.x-L/it,yt=N.y+St/it,ee=((pt-$)*L-(yt-Ut)*St)/(dt*L-qt*St);Ot=$+dt*ee-nt.x,at=Ut+qt*ee-nt.y;let lt=Ot*Ot+at*at;if(lt<=2)return new Z(Ot,at);At=Math.sqrt(lt/2)}else{let j=!1;dt>Number.EPSILON?St>Number.EPSILON&&(j=!0):dt<-Number.EPSILON?St<-Number.EPSILON&&(j=!0):Math.sign(qt)===Math.sign(L)&&(j=!0),j?(Ot=-qt,at=dt,At=Math.sqrt(A)):(Ot=dt,at=qt,At=Math.sqrt(A/2))}return new Z(Ot/At,at/At)}let X=[];for(let nt=0,ut=U.length,N=ut-1,Ot=nt+1;nt<ut;nt++,N++,Ot++)N===ut&&(N=0),Ot===ut&&(Ot=0),X[nt]=F(U[nt],U[N],U[Ot]);let tt=[],ot,gt=X.concat();for(let nt=0,ut=E.length;nt<ut;nt++){let N=E[nt];ot=[];for(let Ot=0,at=N.length,At=at-1,dt=Ot+1;Ot<at;Ot++,At++,dt++)At===at&&(At=0),dt===at&&(dt=0),ot[Ot]=F(N[Ot],N[At],N[dt]);tt.push(ot),gt=gt.concat(ot)}for(let nt=0;nt<g;nt++){let ut=nt/g,N=f*Math.cos(ut*Math.PI/2),Ot=p*Math.sin(ut*Math.PI/2)+x;for(let at=0,At=U.length;at<At;at++){let dt=O(U[at],X[at],Ot);et(dt.x,dt.y,-N)}for(let at=0,At=E.length;at<At;at++){let dt=E[at];ot=tt[at];for(let qt=0,St=dt.length;qt<St;qt++){let L=O(dt[qt],ot[qt],Ot);et(L.x,L.y,-N)}}}let Ft=p+x;for(let nt=0;nt<B;nt++){let ut=u?O(y[nt],gt[nt],Ft):y[nt];M?(P.copy(R.normals[0]).multiplyScalar(ut.x),w.copy(R.binormals[0]).multiplyScalar(ut.y),S.copy(_[0]).add(P).add(w),et(S.x,S.y,S.z)):et(ut.x,ut.y,0)}for(let nt=1;nt<=h;nt++)for(let ut=0;ut<B;ut++){let N=u?O(y[ut],gt[ut],Ft):y[ut];M?(P.copy(R.normals[nt]).multiplyScalar(N.x),w.copy(R.binormals[nt]).multiplyScalar(N.y),S.copy(_[nt]).add(P).add(w),et(S.x,S.y,S.z)):et(N.x,N.y,d/h*nt)}for(let nt=g-1;nt>=0;nt--){let ut=nt/g,N=f*Math.cos(ut*Math.PI/2),Ot=p*Math.sin(ut*Math.PI/2)+x;for(let at=0,At=U.length;at<At;at++){let dt=O(U[at],X[at],Ot);et(dt.x,dt.y,d+N)}for(let at=0,At=E.length;at<At;at++){let dt=E[at];ot=tt[at];for(let qt=0,St=dt.length;qt<St;qt++){let L=O(dt[qt],ot[qt],Ot);M?et(L.x,L.y+_[h-1].y,_[h-1].x+N):et(L.x,L.y,d+N)}}}K(),st();function K(){let nt=s.length/3;if(u){let ut=0,N=B*ut;for(let Ot=0;Ot<k;Ot++){let at=C[Ot];Tt(at[2]+N,at[1]+N,at[0]+N)}ut=h+g*2,N=B*ut;for(let Ot=0;Ot<k;Ot++){let at=C[Ot];Tt(at[0]+N,at[1]+N,at[2]+N)}}else{for(let ut=0;ut<k;ut++){let N=C[ut];Tt(N[2],N[1],N[0])}for(let ut=0;ut<k;ut++){let N=C[ut];Tt(N[0]+B*h,N[1]+B*h,N[2]+B*h)}}n.addGroup(nt,s.length/3-nt,0)}function st(){let nt=s.length/3,ut=0;xt(U,ut),ut+=U.length;for(let N=0,Ot=E.length;N<Ot;N++){let at=E[N];xt(at,ut),ut+=at.length}n.addGroup(nt,s.length/3-nt,1)}function xt(nt,ut){let N=nt.length;for(;--N>=0;){let Ot=N,at=N-1;at<0&&(at=nt.length-1);for(let At=0,dt=h+g*2;At<dt;At++){let qt=B*At,St=B*(At+1),L=ut+Ot+qt,A=ut+at+qt,H=ut+at+St,j=ut+Ot+St;Gt(L,A,H,j)}}}function et(nt,ut,N){l.push(nt),l.push(ut),l.push(N)}function Tt(nt,ut,N){Lt(nt),Lt(ut),Lt(N);let Ot=s.length/3,at=b.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);Jt(at[0]),Jt(at[1]),Jt(at[2])}function Gt(nt,ut,N,Ot){Lt(nt),Lt(ut),Lt(Ot),Lt(ut),Lt(N),Lt(Ot);let at=s.length/3,At=b.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Jt(At[0]),Jt(At[1]),Jt(At[3]),Jt(At[1]),Jt(At[2]),Jt(At[3])}function Lt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Jt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _y(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qa[s.type]().fromJSON(s)),new i(n,t.options)}},My={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Z(r,o),new Z(a,l),new Z(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Z(o,1-l),new Z(c,1-d),new Z(u,1-p),new Z(x,1-m)]:[new Z(a,1-l),new Z(h,1-d),new Z(f,1-p),new Z(g,1-m)]}};function _y(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fr=class i extends Ya{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ja=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new T,p=new Z;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let b=m+g,_=b,M=b+n+1,R=b+n+2,w=b+1;a.push(_,M,w),a.push(M,R,w)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ae=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new T,u=new T,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],_=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){let w=R/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(w+M,1-_),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let _=h[m][b+1],M=h[m][b],R=h[m+1][b],w=h[m+1][b+1];(m!==0||o>0)&&f.push(_,M,w),(m!==n-1||l<Math.PI)&&f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var An=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new T,d=new T,u=new T;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,b=(s+1)*f+p;o.push(x,g,b),o.push(g,m,b)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ja=class i extends we{constructor(t=new _s(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,l=new T,c=new Z,h=new T,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),b(),m()}function g(_){h=t.getPointAt(_/e,h);let M=o.normals[_],R=o.binormals[_];for(let w=0;w<=s;w++){let P=w/s*Math.PI*2,S=Math.sin(P),v=-Math.cos(P);l.x=v*M.x+S*R.x,l.y=v*M.y+S*R.y,l.z=v*M.z+S*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let R=(s+1)*(_-1)+(M-1),w=(s+1)*_+(M-1),P=(s+1)*_+M,S=(s+1)*(_-1)+M;p.push(R,w,S),p.push(w,P,S)}}function b(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Qa=class extends me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},te=class extends si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=u0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pr=class extends te{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $a=class extends si{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=u0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function va(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function by(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fh=class extends mr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=t,a=2*e-n;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=t,l=2*n-e;break;case du:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,b=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,M=f*g-f*x;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+b*o[c+R]+_*o[l+R]+M*o[d+R];return r}},Hh=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},kh=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case hh:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return hh;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&by(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=hh;var Ss=class extends ri{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ea;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends ri{};Vh.prototype.ValueTypeName="color";var Gh=class extends ri{};Gh.prototype.ValueTypeName="number";var Wh=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},tl=class extends ri{InterpolantFactoryMethodLinear(t){return new Wh(this.times,this.values,this.getValueSize(),t)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends ri{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ea;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends ri{};Xh.prototype.ValueTypeName="vector";var qh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},Sy=new qh,Yh=class{constructor(t){this.manager=t!==void 0?t:Sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},gr=class extends co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new zt,wd=new T,Td=new T,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(wd),Td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Td),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ad=new zt,Gr=new T,wc=new T,Zh=class extends el{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),wc.copy(n.position),wc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(wc),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad)}},vi=class extends co{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Kh=class extends el{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Kh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Rd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Rd(){return performance.now()}var p0="\\[\\]\\.:\\/",Ey=new RegExp("["+p0+"]","g"),m0="[^"+p0+"]",wy="[^"+p0.replace("\\.","")+"]",Ty=/((?:WC+[\/:])*)/.source.replace("WC",m0),Ay=/(WCOD+)?/.source.replace("WCOD",wy),Ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",m0),Cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",m0),Py=new RegExp("^"+Ty+Ay+Ry+Cy+"$"),Iy=["material","materials","bones","map"],jh=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ey,"")}static parseTrackName(t){let e=Py.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Iy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=jh;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ze={freeze:10,time:115,buy:25,bomb:35,end:5,plant:3.2,defuse:10,defuseKit:5,maxRounds:30,winRounds:16,halftime:15},Kn={start:800,max:16e3,kill:300,teamkill:-3300,win:3250,winBomb:3500,lossBase:1400,lossStep:500,lossMax:3400,plantBonus:800},tf=["Adler","Falke","Wolf","Luchs","Fuchs","Dachs","Otter","Marder","Kobra","Viper","Bison","Hy\xE4ne","Kondor","Puma","Rabe","Skorpion","Wiesel","Habicht","Iltis","Gecko"],yr={leicht:{key:"leicht",label:"Einfach",short:"E",reaction:.8,turn:3.6,error:.12,head:.04,comp:.15,fov:.85,nade:.2,hear:.35,strafe:!1,burst:1.8,buy:.4},normal:{key:"normal",label:"Mittel",short:"M",reaction:.42,turn:7.5,error:.055,head:.28,comp:.6,fov:1.05,nade:.6,hear:.8,strafe:!0,burst:1,buy:.8},schwer:{key:"schwer",label:"Schwer",short:"S",reaction:.2,turn:14,error:.024,head:.6,comp:.9,fov:1.25,nade:1,hear:1,strafe:!0,burst:.75,buy:1}};var oe=60,Fe=64,fo=new Array(oe*Fe).fill("#"),of=new Float32Array(oe*Fe),hl=new Uint8Array(oe*Fe),gn=3.4,Dy={"#":6,D:6,c:.9,C:2.3,p:.5,".":0,g:0,w:2.6,b:1.15,S:1,r:1.3,q:1,k:1.5,K:2,u:2.5,U:3,Y:3.35},Li=new Set(["p","q","k","K","u","U","Y"]),Ly=new Set([".",...Li]),g0=.56,Uy=3.45;function cl(i,t,e,n){let s=Ze(e,n)-Ze(i,t);return s<=g0&&s>=-Uy}var sn={},ss={},af={},ul={},x0={},_r={},dl={};function Q(i,t,e,n,s="."){for(let r=t;r<t+n;r++)for(let o=i;o<i+e;o++)o>0&&r>0&&o<oe-1&&r<Fe-1&&(fo[r*oe+o]=s)}function Ny(i,t,e){fo[t*oe+i]=e}function mt(i,t){for(let[e,n]of i)Ny(e,n,t)}function In(i,t,e,n){for(let s=t;s<t+n;s++)for(let r=i;r<i+e;r++)hl[s*oe+r]=1}var xe=(i,t,e,n,s,r)=>i>=e&&i<=s&&t>=n&&t<=r,lf={id:"oase",name:"Oase",theme:"wueste",build(){Q(22,54,16,8),Q(38,56,10,4),Q(48,20,6,40),Q(36,6,18,14),Q(27,32,5,22),Q(24,24,12,8),Q(27,14,5,10),Q(22,4,13,10),Q(35,8,1,4),Q(12,6,10,4),Q(4,4,14,14),Q(10,54,12,5),Q(6,30,5,29),Q(4,22,11,8),Q(8,18,4,4),Q(11,36,16,3),Q(18,14,9,3),Q(36,22,6,4,"p"),Q(38,18,4,4,"p"),mt([[38,21],[39,21]],"q"),mt([[38,20],[39,20]],"k"),mt([[38,19],[39,19]],"K"),mt([[38,18],[39,18]],"u"),mt([[48,40],[49,40],[50,40],[53,40],[48,41],[49,41],[50,41],[53,41]],"D"),mt([[27,19],[28,19],[31,19]],"D"),mt([[29,16],[30,16]],"C"),mt([[44,11],[45,11],[46,11],[40,14],[41,14],[51,8],[52,17],[53,17]],"c"),mt([[45,10],[46,10],[52,8]],"C"),mt([[7,7],[8,7],[7,8],[13,10],[15,15],[16,15]],"c"),mt([[12,10],[12,11],[5,5],[6,5]],"C"),mt([[52,27],[53,27],[53,28]],"c"),mt([[50,23]],"C"),mt([[25,29],[26,29],[29,27],[31,46]],"c"),mt([[34,30]],"C"),mt([[24,56],[25,56],[30,60]],"c"),mt([[35,59],[43,58]],"C"),mt([[23,6],[24,6]],"c"),mt([[33,11]],"C"),mt([[5,23],[12,28],[6,44]],"c"),mt([[13,28],[10,34]],"C"),Q(33,40,12,9,"g"),mt([[32,41],[32,42],[32,43],[32,44],[32,45],[32,46],[32,47]],"w"),Q(13,41,13,11,"g"),mt([[26,43],[26,44],[26,45],[26,46],[26,47],[26,48],[26,49]],"w"),mt([[47,59],[53,59],[4,29],[17,4],[53,6],[36,6],[34,4],[21,58]],"b"),mt([[47,18],[48,18],[10,15],[11,15],[24,12],[25,12]],"S"),In(6,32,5,9),In(6,43,5,10),In(12,36,14,3)},sites:{A:[40,8,50,16,[43,13]],B:[5,5,14,14,[9,10]]},buy:{T:[22,53,38,62],CT:[21,3,35,14]},spawns:{T:[23,55,36,60],CT:[23,5,33,12]},routes:{A:[[[42,57],[51,50],[51,38],[51,26]],[[29,45],[29,34],[31,27],[38,23],[39,19]]],B:[[[18,56],[8,50],[8,36],[9,26],[9,20]],[[29,45],[29,38],[18,37],[8,33],[9,26],[9,20]]]},ctHolds:{A:[[[42,9],[51,21]],[[38,16],[39,22]],[[49,13],[51,24]],[[44,17],[39,23]]],B:[[[8,11],[9,19]],[[14,8],[9,19]],[[5,15],[9,20]],[[16,12],[22,15]]],MID:[[[29,14],[29,25]],[[25,15],[29,24]]]},tHolds:{A:[[[42,8],[35,10]],[[47,15],[40,20]],[[50,11],[51,25]],[[38,12],[35,9]]],B:[[[6,7],[13,7]],[[14,14],[19,15]],[[9,13],[12,7]],[[16,9],[21,8]]]},paved:(i,t)=>xe(i,t,36,6,53,19)||xe(i,t,4,4,17,17)||xe(i,t,22,4,34,13)||xe(i,t,24,24,35,31)||xe(i,t,27,14,31,23)||xe(i,t,22,54,37,61),concrete:(i,t)=>xe(i,t,11,36,26,38),beamAlongX:(i,t)=>i>=12&&t>=36&&t<=38,lamps:[[8.5,36.5],[8.5,49.5],[18.5,37.5],[8.5,45.5]],lintels:[[104,82,4.4,0],[60,39,4.4,0]],gardens:[[33,40,12,9],[13,41,13,11]],signs:[["A \u2192","#c23020",66,2.2,48.02,0],["\u2190 B","#c23020",49,2.2,108.02,0],["A \u2192","#c23020",71,2.2,108.02,0],["A","#c23020",71.98,2.6,19,-Math.PI/2,1.6,1.6],["B","#c23020",36.02,2.6,12,Math.PI/2,1.6,1.6],["OASE","#2a6a9a",21.98,2,66,-Math.PI/2,3,1.5],["ZONE 7","#3a7a3a",95.98,2,90,-Math.PI/2,2.6,1.3],["SANDSTURM","#d08a20",53.98,2.4,60,-Math.PI/2,3.6,1.6]],loc(i,t){return t>=53&&i>=22&&i<38?"T-Spawn":t<=13&&i>=21&&i<35?"CT-Spawn":i>=48&&t>=20?"Langer Weg":i>=38&&t>=55?"Weg zum langen Gang":i>=36&&t>=18&&t<26?"Steg":i>=27&&i<32&&t>=32?"Mitte":i>=24&&i<36&&t>=24&&t<32?"Mittelplatz":i>=27&&i<32&&t>=14&&t<24?"CT-Mitte":i>=18&&i<27&&t>=14&&t<17?"B-Tore":t>=36&&t<39&&i>=11&&i<27?"Unterer Tunnel":i<15&&t>=22&&t<30?"Tunnelhalle":i<12&&t>=30?"Oberer Tunnel":t>=54&&i<22?"Tunneleingang":i>=36&&t<20?"A-Zugang":i<22&&t<22?"B-Bereich":""}},By={id:"altstadt",name:"Altstadt",theme:"mediterran",build(){Q(24,54,14,8),Q(38,56,12,4),Q(47,30,4,30),Q(42,26,9,4),Q(42,21,4,5),Q(40,8,15,13),Q(28,38,4,16),Q(22,28,16,10),Q(34,22,8,6),Q(28,11,4,17),Q(24,3,12,8),Q(36,6,4,4),Q(19,7,5,3),Q(5,6,14,12),Q(12,55,12,4),Q(8,36,5,23),Q(5,26,12,10),Q(8,18,5,8),Q(16,30,6,3),Q(50,9,4,4,"p"),Q(12,26,3,2,"p"),mt([[47,42],[48,42],[50,42]],"D"),mt([[28,18],[31,18]],"D"),mt([[44,12],[45,12],[44,13],[51,16],[52,16],[47,19]],"c"),mt([[45,13],[41,10]],"C"),mt([[9,9],[10,9],[9,10],[15,14],[16,14],[13,7]],"c"),mt([[10,10],[6,15]],"C"),mt([[24,30],[25,30],[36,31]],"c"),mt([[35,33],[23,36]],"C"),mt([[48,48],[44,28]],"c"),mt([[50,35]],"C"),mt([[7,28],[6,33]],"c"),mt([[15,34]],"C"),mt([[26,57],[27,57],[33,60]],"c"),mt([[36,59]],"C"),mt([[25,5]],"c"),mt([[33,8]],"C"),Q(33,39,12,10,"g"),mt([[32,40],[32,41],[32,42],[32,43],[32,44],[32,45],[32,46],[32,47]],"w"),Q(14,40,13,11,"g"),mt([[27,41],[27,42],[27,43],[27,44],[27,45],[27,46],[27,47],[27,48]],"w"),mt([[49,57],[37,26],[6,7],[18,16],[24,4],[13,57],[53,20]],"b"),mt([[43,24],[44,24],[11,22],[12,22],[24,9],[35,9]],"S"),In(8,38,5,8),In(8,48,5,9),In(16,30,6,3),In(47,44,4,5)},sites:{A:[41,9,53,19,[46,15]],B:[6,7,17,16,[11,12]]},buy:{T:[23,53,38,62],CT:[23,2,36,11]},spawns:{T:[25,55,36,60],CT:[25,4,34,9]},routes:{A:[[[42,57],[48,50],[49,32],[44,27],[43,22]],[[30,48],[30,40],[30,31],[37,24],[43,23]]],B:[[[18,57],[10,50],[10,38],[10,30],[10,20]],[[30,48],[30,40],[26,31],[18,31],[10,29],[10,20]]]},ctHolds:{A:[[[46,10],[43,22]],[[53,12],[43,22]],[[41,17],[36,24]],[[49,18],[43,23]]],B:[[[10,8],[10,19]],[[16,9],[10,19]],[[6,12],[10,20]],[[17,11],[10,19]]],MID:[[[29,13],[30,27]],[[26,9],[29,20]]]},tHolds:{A:[[[42,10],[37,8]],[[47,17],[43,22]],[[53,10],[43,22]],[[40,14],[37,7]]],B:[[[7,8],[20,8]],[[15,10],[20,8]],[[10,14],[10,20]],[[17,13],[21,8]]]},paved:(i,t)=>!xe(i,t,8,36,12,58)&&!xe(i,t,5,26,16,35),concrete:(i,t)=>xe(i,t,5,26,16,35),flag:(i,t)=>xe(i,t,40,8,54,20)||xe(i,t,22,28,37,37)||xe(i,t,24,3,35,10),beamAlongX:(i,t)=>t>=30&&t<=32&&i>=16&&i<=21,lamps:[[10.5,41.5],[10.5,52.5],[18.5,31.5],[49,46.5],[10.5,30.5]],lintels:[[98,85,8.4,0],[60,37,8.4,0]],gardens:[[33,39,12,10],[14,40,13,11]],signs:[["A \u2192","#1d5fa8",93.98,2.2,112,-Math.PI/2],["\u2190 B","#1d5fa8",47.98,2.2,112,-Math.PI/2],["A","#1d5fa8",83.98,2.6,48,-Math.PI/2,1.6,1.6],["B","#1d5fa8",26.02,2.6,40,Math.PI/2,1.6,1.6],["MERCATO","#b8502c",44.02,2.6,66,Math.PI/2,3.4,1.5],["PORTO","#2a6a9a",101.98,2.4,80,-Math.PI/2,3,1.4],["ALTSTADT","#7a4a20",75.98,2.4,64,-Math.PI/2,3.6,1.5]],loc(i,t){return t>=53&&i>=23&&i<38?"T-Spawn (Hafenplatz)":t<=11&&i>=23&&i<36?"CT-Spawn (Rathaus)":i>=46&&t>=30?"Hafengasse":i>=38&&t>=55?"Weg zur Hafengasse":i>=42&&t>=21&&t<30?"Bogen":i>=34&&t>=22&&t<28?"Arkaden":i>=28&&i<32&&t>=38?"Mittelgasse":i>=22&&i<38&&t>=28&&t<38?"Marktplatz":i>=28&&i<32&&t>=11&&t<28?"Rathausgasse":i>=16&&i<22&&t>=30&&t<33?"Durchgang":i<17&&t>=26&&t<36?"Weinkeller":i<13&&t>=36?"Kellergang":t>=54&&i<24?"Kellereingang":i<13&&t>=18&&t<26?"Kirchgasse":i>=36&&t<21?"A-Zugang":i<24&&t<18?"B-Bereich":""}},Oy={id:"borgo",name:"Borgo",theme:"toskana",build(){Q(3,50,14,11),Q(43,3,14,10),Q(4,4,15,13),Q(41,46,15,13),Q(22,24,16,14),Q(6,17,4,33),Q(16,44,4,7),Q(16,38,8,6),Q(17,54,25,4),Q(8,21,15,4),Q(14,17,4,4),Q(38,34,4,12),Q(19,6,24,4),Q(30,10,4,14),Q(50,13,4,33),Q(38,28,12,3),Q(33,25,4,3,"p"),Q(52,55,3,3,"p"),mt([[34,54],[34,55],[34,57]],"D"),mt([[50,36],[52,36],[53,36]],"D"),mt([[8,8],[9,8],[8,9],[14,12],[15,12],[12,5]],"c"),mt([[9,9],[17,14]],"C"),mt([[45,50],[46,50],[45,51],[52,49],[43,56]],"c"),mt([[46,51],[49,55]],"C"),mt([[25,27],[26,27],[29,32],[35,35]],"c"),mt([[24,35],[31,27]],"C"),mt([[40,40],[22,55],[38,57],[7,30],[52,20],[5,52],[6,52],[45,5]],"c"),mt([[39,43],[28,54],[8,40],[51,40],[14,58],[55,10]],"C"),Q(11,26,8,10,"g"),mt([[10,27],[10,28],[10,29],[10,30],[10,31],[10,32],[10,33],[10,34]],"w"),Q(40,14,9,10,"g"),mt([[49,15],[49,16],[49,17],[49,18],[49,19],[49,20],[49,21],[49,22]],"w"),mt([[4,59],[16,5],[37,24],[55,47],[43,4],[21,40],[39,29]],"b"),mt([[14,18],[15,18],[38,9],[39,9],[50,44],[51,44]],"S"),In(38,28,12,3),In(24,54,8,4),In(26,6,6,4)},sites:{A:[5,5,17,15,[10,11]],B:[42,47,54,57,[48,52]]},buy:{T:[3,49,17,61],CT:[42,2,57,13]},spawns:{T:[4,51,15,59],CT:[44,4,55,11]},routes:{A:[[[8,45],[8,30],[8,22],[8,15]],[[17,47],[20,40],[25,31],[18,23],[16,18],[12,12]]],B:[[[20,56],[30,56],[38,56],[45,53]],[[17,47],[20,40],[30,34],[39,38],[40,44],[47,48]]]},ctHolds:{A:[[[12,7],[20,8]],[[16,10],[8,20]],[[6,14],[8,20]],[[11,15],[16,19]]],B:[[[48,49],[51,40]],[[53,53],[40,55]],[[44,48],[39,44]],[[50,57],[40,56]]],MID:[[[31,15],[30,25]],[[35,8],[25,8]]]},tHolds:{A:[[[7,6],[25,8]],[[13,9],[16,19]],[[17,7],[25,8]],[[5,11],[8,20]]],B:[[[44,55],[30,56]],[[54,50],[51,40]],[[49,47],[51,40]],[[42,49],[39,42]]]},paved:(i,t)=>!xe(i,t,3,50,16,60),concrete:(i,t)=>xe(i,t,38,28,49,30),flag:(i,t)=>xe(i,t,22,24,37,37)||xe(i,t,4,4,18,16)||xe(i,t,43,3,56,12),beamAlongX:()=>!0,lamps:[[43.5,29.5],[28,55.5],[29,7.5],[47,29.5]],lintels:[[69,112,8.4,Math.PI/2],[104,73,8.4,0]],gardens:[[11,26,8,10],[40,14,9,10]],signs:[["\u2190 A","#8a2a1a",26,2.2,100.02,0],["A","#8a2a1a",20,2.6,8.02,0,1.6,1.6],["B","#8a2a1a",96,2.6,117.98,Math.PI,1.6,1.6],["PIAZZA","#7a3a1a",52,2.6,48.02,0,3.4,1.5],["BORGO","#2a5a8a",6.02,2.4,110,Math.PI/2,3,1.4],["CANTINA","#6a2a4a",88,2.4,56.02,0,3,1.4]],loc(i,t){return i<=17&&t>=49?"T-Spawn (Weinberg)":i>=42&&t<=13?"CT-Spawn (Kirchplatz)":t>=54&&i>17?"Untere Gasse":i>=6&&i<=9&&t>=17?"Weinberggasse":i>=16&&i<=23&&t>=38?"Brunnengasse":i>=22&&i<=37&&t>=24&&t<=37?"Piazza":i>=38&&t>=28&&t<=30&&i<=49?"Cantina":i>=38&&i<=41&&t>=34?"Marktgasse":i>=50&&t>=13?"Ostweg":i>=30&&i<=33&&t>=10?"Kirchgasse":t>=6&&t<=9&&i>=19?"Obere Stra\xDFe":t>=17&&t<=24?"Klostertor":""}},zy={id:"tempel",name:"Tempel",theme:"dschungel",fog:[11451040,.0045],build(){Q(22,52,16,9),Q(23,3,14,8),Q(40,6,15,14),Q(5,6,15,13),Q(4,26,52,12),Q(4,30,52,3,"r"),Q(14,30,4,3,"p"),Q(42,30,4,3,"p"),Q(12,50,10,4),Q(12,38,5,15),Q(38,50,7,4),Q(44,38,5,15),Q(28,38,4,14),Q(10,19,5,7),Q(46,20,5,6),Q(28,11,4,15),Q(20,7,3,4),Q(37,8,3,4),Q(45,10,4,4,"p"),mt([[20,27],[36,27],[24,35],[40,35],[8,36],[52,27]],"#"),mt([[28,45],[31,45]],"D"),mt([[8,9],[9,9],[8,10],[15,14],[16,14],[43,9],[44,9],[50,16],[51,16]],"c"),mt([[9,10],[13,7],[44,10],[52,8]],"C"),mt([[10,28],[11,28],[25,28],[33,36],[48,36],[38,27],[14,45],[25,55],[26,55],[25,5]],"c"),mt([[22,36],[49,28],[46,42],[35,58],[34,8]],"C"),Q(33,40,10,9,"g"),mt([[32,41],[32,42],[32,43],[32,44],[32,45],[32,46],[32,47]],"w"),Q(18,40,9,9,"g"),mt([[27,41],[27,42],[27,43],[27,44],[27,46],[27,47]],"w"),mt([[23,59],[6,7],[53,18],[30,12]],"b"),mt([[29,24],[12,24],[13,24],[47,24],[48,24]],"S"),In(28,14,4,8),In(12,40,5,6)},sites:{A:[41,7,53,18,[47,15]],B:[6,7,18,17,[11,12]]},buy:{T:[21,51,38,61],CT:[22,2,37,11]},spawns:{T:[23,53,36,59],CT:[24,4,35,9]},routes:{A:[[[40,52],[46,46],[46,39],[44,34],[44,31],[49,23],[48,20]],[[30,48],[30,40],[34,35],[43,34],[44,31],[49,23]]],B:[[[18,52],[14,46],[14,39],[15,35],[15,31],[12,25],[12,20]],[[30,48],[30,40],[26,36],[16,34],[15,31],[11,24]]]},ctHolds:{A:[[[45,8],[39,9]],[[52,15],[48,22]],[[42,17],[48,22]],[[50,10],[38,9]]],B:[[[8,8],[21,8]],[[16,16],[12,22]],[[6,14],[12,22]],[[17,10],[21,8]]],MID:[[[30,14],[30,28]],[[26,8],[30,13]]]},tHolds:{A:[[[42,8],[38,9]],[[48,17],[48,22]],[[53,12],[48,22]],[[44,15],[38,9]]],B:[[[7,8],[21,8]],[[14,10],[21,8]],[[11,16],[12,22]],[[18,15],[12,21]]]},paved:(i,t)=>xe(i,t,4,26,55,37)&&(t===29||t===33),concrete:()=>!1,flag:(i,t)=>xe(i,t,40,6,54,19)||xe(i,t,5,6,19,18)||xe(i,t,23,3,36,10)||xe(i,t,28,11,31,25),beamAlongX:()=>!1,lamps:[[30,16.5],[14.5,42.5],[30,20.5]],lintels:[[60,91,8.4,0]],gardens:[[33,40,10,9],[18,40,9,9]],signs:[["A \u2192","#c8a040",67,2.2,104.02,0],["\u2190 B","#c8a040",49,2.2,104.02,0],["A","#c8a040",95,2.6,12.02,0,1.6,1.6],["B","#c8a040",25,2.6,12.02,0,1.6,1.6],["EXPEDITION 7","#d8d0b0",44.02,2.2,112,Math.PI/2,3.4,1.3]],loc(i,t){return t>=51&&i>=21&&i<=38?"T-Spawn (Lager)":t<=10&&i>=22&&i<=37?"CT-Spawn":t>=30&&t<=32&&i>=14&&i<=17?"Westbr\xFCcke":t>=30&&t<=32&&i>=42&&i<=45?"Ostbr\xFCcke":t>=26&&t<=37?t<30?"Nordufer":"S\xFCdufer":i>=28&&i<=31&&t>=11&&t<26?"Tempeltunnel":i>=28&&i<=31&&t>=38?"Mittelpfad":i<=22&&t>=38?"Westpfad":i>=38&&t>=38?"Ostpfad":i<20&&t>=19?"Aufgang B":i>40&&t>=20?"Aufgang A":""}},Fy={id:"werft",name:"Werft",theme:"werft",fog:[12896460,.0035],build(){Q(4,52,16,9),Q(42,4,14,9),Q(36,40,20,16),Q(5,5,17,15),Q(23,14,23,22),Q(27,19,14,12,"r"),Q(27,24,14,2,"p"),Q(20,56,20,4),Q(12,36,4,16),Q(12,32,11,4),Q(24,36,4,20),Q(42,36,4,4),Q(22,16,1,2),Q(8,20,4,16),Q(22,6,20,4),Q(42,13,4,1),Q(50,13,4,27),Q(46,22,4,3),mt([[31,6],[31,7],[31,9]],"D"),mt([[50,30],[51,30],[53,30]],"D"),mt([[39,43],[40,43],[41,43],[45,46],[45,47],[45,48],[50,43],[51,43],[40,51],[41,51],[42,51],[48,52],[49,52]],"C"),mt([[38,48],[53,50],[44,53]],"c"),mt([[24,15],[25,15],[43,32],[44,32],[24,33],[9,9],[17,7],[12,16],[30,58],[51,25],[36,7],[17,59],[54,11]],"C"),mt([[30,16],[36,33],[44,20],[8,8],[9,8],[14,12],[15,12],[18,17],[22,57],[52,32],[30,8],[6,54],[7,54],[45,6]],"c"),mt([[5,60],[20,6],[35,58],[55,54],[44,14],[23,35]],"b"),mt([[12,34],[13,34],[51,38],[52,38],[25,39],[26,39]],"S"),In(5,5,9,15)},sites:{A:[37,41,54,54,[46,50]],B:[6,6,20,18,[12,12]]},buy:{T:[3,51,20,61],CT:[41,3,56,13]},spawns:{T:[5,53,18,59],CT:[43,5,54,11]},routes:{A:[[[18,57],[30,57],[38,57],[46,54]],[[25,50],[25,38],[30,33],[42,34],[43,38],[47,44]]],B:[[[13,50],[13,40],[10,33],[10,25],[10,20],[12,15]],[[25,50],[25,38],[24,30],[24,18],[22,16],[18,15]]]},ctHolds:{A:[[[52,42],[44,37]],[[38,45],[30,57]],[[47,41],[43,37]],[[53,53],[37,57]]],B:[[[19,10],[23,16]],[[8,15],[10,22]],[[14,7],[25,8]],[[20,16],[24,17]]],MID:[[[44,16],[30,20]],[[40,8],[30,8]]]},tHolds:{A:[[[39,41],[43,37]],[[53,45],[52,35]],[[42,54],[33,57]],[[48,48],[52,38]]],B:[[[6,6],[25,8]],[[19,8],[25,8]],[[13,18],[10,22]],[[20,13],[23,16]]]},paved:(i,t)=>xe(i,t,36,40,55,55)||xe(i,t,23,14,45,35)||xe(i,t,42,4,55,12)||xe(i,t,5,5,21,19),concrete:(i,t)=>xe(i,t,5,5,21,19),flag:()=>!1,beamAlongX:()=>!1,lamps:[[9,8.5],[9,15.5],[12,12]],lintels:[[63,16,8.4,Math.PI/2],[104,61,8.4,0]],gardens:[],signs:[["B \u2191","#e8c020",17,2.2,104.02,0],["A \u2192","#e8c020",35,2.2,104.02,0],["TERMINAL A","#e8c020",97,2.6,111.98,Math.PI,3.6,1.4],["HALLE B","#e8c020",25,2.6,10.02,0,3.2,1.4],["DOCK 4","#f0f0f0",46.02,2.4,50,Math.PI/2,3,1.4]],loc(i,t){return i<=20&&t>=51?"T-Spawn (Lkw-Hof)":i>=41&&t<=13&&t>=3&&i<=56&&i>=42?"CT-Spawn":t>=56?"S\xFCdstra\xDFe":i>=27&&i<=40&&t>=24&&t<=25?"Mittelsteg":i>=23&&i<=45&&t>=14&&t<=35?"Kai":i>=50&&t>=13?"Oststra\xDFe":t>=6&&t<=9&&i>=22?"Nordstra\xDFe":i>=24&&i<=27&&t>=36?"Mittelgasse":i>=12&&i<=15&&t>=36?"Westgasse":i>=8&&i<=11&&t>=20?"Rampe":i>=12&&t>=32&&t<=35?"Zufahrt":""}},Hy={id:"zitadelle",name:"Zitadelle",theme:"wueste",build(){Q(22,53,16,8),Q(24,3,12,7),Q(42,6,16,14),Q(3,7,15,12),Q(38,54,15,4),Q(50,20,5,34),Q(28,20,4,33),Q(28,10,4,10),Q(36,3,6,3),Q(42,3,3,3),Q(18,5,6,3),Q(32,19,18,4),Q(55,20,3,3),Q(10,54,12,4),Q(10,30,4,24),Q(6,19,10,11),Q(16,24,12,3),["p","q","k","K","u","U","Y"].forEach((t,e)=>Q(32+e,23,1,3,t)),Q(39,23,11,3,"Y"),Q(50,23,5,3),Q(55,23,3,5,"Y"),["p","q","k","K"].forEach((t,e)=>Q(10-e,12,1,3,t)),Q(3,12,4,3,"u"),mt([[50,44],[51,44]],"D"),mt([[28,32],[29,32]],"D"),mt([[46,12],[47,12],[52,9],[12,8],[13,8],[31,45],[52,36],[20,57],[57,15]],"C"),mt([[44,16],[45,16],[54,15],[48,8],[8,16],[15,11],[16,11],[30,38],[53,30],[40,56],[24,58],[33,20],[26,4],[11,26],[39,4]],"c"),mt([[4,8],[57,7],[37,55],[12,50],[35,9]],"b"),mt([[51,27],[52,27],[29,22],[8,22],[9,22]],"S"),Q(32,57,4,3,"g"),In(10,36,4,10),In(50,23,5,3)},sites:{A:[43,7,57,19,[50,14]],B:[4,7,17,18,[13,15]]},buy:{T:[21,52,38,61],CT:[23,2,36,10]},spawns:{T:[23,54,31,59],CT:[25,4,34,8]},routes:{A:[[[40,55],[51,55],[52,46],[53,33],[52,21],[50,15]],[[30,50],[30,27],[32,24],[38,24],[46,24],[47,21],[48,15]]],B:[[[24,55],[12,55],[12,46],[12,32],[10,24],[12,16]],[[30,48],[30,27],[22,25],[14,25],[12,20],[13,16]]]},ctHolds:{A:[[[46,9],[51,21]],[[56,17],[52,22]],[[44,18],[36,21]],[[55,9],[46,21]]],B:[[[5,13],[11,25]],[[16,8],[21,6]],[[16,17],[14,25]],[[9,8],[10,24]]],MID:[[[30,14],[30,30]],[[27,8],[30,20]]]},tHolds:{A:[[[46,10],[39,6]],[[54,18],[52,26]],[[56,10],[40,7]],[[45,17],[36,21]]],B:[[[6,8],[21,6]],[[14,9],[21,6]],[[12,17],[12,25]],[[5,13],[21,6]]]},paved:(i,t)=>xe(i,t,28,10,31,52)||xe(i,t,32,19,49,22),concrete:()=>!1,flag:(i,t)=>xe(i,t,42,6,57,19)||xe(i,t,3,7,17,18),beamAlongX:(i,t)=>xe(i,t,50,23,54,25),lamps:[[11.5,38.5],[11.5,43.5],[52,24.5]],lintels:[[59,64.5,8.4,0]],gardens:[[32,57,4,3]],signs:[["A \u2192","#c8a040",76,2.2,106.02,0],["\u2190 B","#c8a040",46,2.2,106.02,0],["A","#c8a040",101,2.6,12.02,0,1.6,1.6],["B","#c8a040",31,2.6,14.02,0,1.6,1.6]],loc(i,t){return t>=53&&i>=22&&i<=37?"T-Spawn":t<=9&&i>=24&&i<=35?"CT-Spawn":i>=39&&i<=57&&t>=23&&t<=27?i>=50&&i<=54?"Br\xFCcke":"Galerie":i>=32&&i<=38&&t>=23&&t<=25?"Treppe":i>=50&&i<=54&&t>=20?"Ostgasse":i>=32&&i<=49&&t>=19&&t<=22?"Unterhof":i>=28&&i<=31&&t>=10?"Mittelgang":i>=10&&i<=13&&t>=30?"Westtunnel":i<=15&&t>=19&&t<=29?"B-Vorhof":i>=16&&i<=27&&t>=24&&t<=26?"Mitte zu B":i>=38&&t>=54?"Ostausgang":""}},ky={oase:lf,altstadt:By,borgo:Oy,tempel:zy,werft:Fy,zitadelle:Hy};function Vy(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var Mr=(i,t)=>({x:(i+.5)*2,z:(t+.5)*2}),ef=(i,t,e,n,s)=>({x0:i*2,z0:t*2,x1:(e+1)*2,z1:(n+1)*2,center:{x:(i+e+1)/2*2,z:(t+n+1)/2*2},plant:Mr(s[0],s[1])}),ws=(i,t)=>{for(let e of Object.keys(i))delete i[e];Object.assign(i,t)},nf=i=>i.map(([t,e])=>Mr(t,e));function v0(i){let t=ky[i]||lf;fo.fill("#"),hl.fill(0),t.build();for(let s=0;s<Fe;s++)for(let r=0;r<oe;r++){let o=fo[s*oe+r],a=Dy[o];o==="#"&&(a=6+[0,1.5,3,1.5,4.5,0][Math.floor(Vy(Math.floor((r+1)/4),Math.floor((s+2)/5))*6)]),o==="D"&&(a=6),of[s*oe+r]=a}ws(sn,t),ws(ss,{A:ef(...t.sites.A),B:ef(...t.sites.B)});let e=s=>({x0:s[0]*2,z0:s[1]*2,x1:s[2]*2,z1:s[3]*2});ws(af,{T:e(t.buy.T),CT:e(t.buy.CT)}),ws(ul,{T:sf(...t.spawns.T).filter((s,r)=>r%3===0),CT:sf(...t.spawns.CT).filter((s,r)=>r%3===0)}),ws(x0,{A:t.routes.A.map(nf),B:t.routes.B.map(nf)});let n=s=>Object.fromEntries(Object.entries(s).map(([r,o])=>[r,o.map(([a,l])=>[Mr(...a),Mr(...l)])]));ws(_r,n(t.ctHolds)),ws(dl,n(t.tHolds))}function oi(i,t){return i>=0&&t>=0&&i<oe&&t<Fe&&hl[t*oe+i]===1}function Xe(i,t){return i<0||t<0||i>=oe||t>=Fe?"#":fo[t*oe+i]}function Ze(i,t){return i<0||t<0||i>=oe||t>=Fe?100:of[t*oe+i]}function po(i,t){for(let e of["A","B"]){let n=ss[e];if(i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)return e}return null}function y0(i,t,e){let n=af[i];return t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1}function sf(i,t,e,n){let s=[];for(let r=t;r<=n;r++)for(let o=i;o<=e;o++)Xe(o,r)==="."&&s.push(Mr(o,r));return s}v0("oase");function Gy(i){return i==="c"||i==="C"||i==="D"}function rs(i,t,e,n,s,r,o){let a=Math.floor(i/2),l=Math.floor(e/2),c=n>0?1:-1,h=r>0?1:-1,d=Math.abs(n),u=Math.abs(r),f=d>1e-9?2/d:1/0,p=u>1e-9?2/u:1/0,x=d>1e-9?(n>0?(a+1)*2-i:i-a*2)/d:1/0,g=u>1e-9?(r>0?(l+1)*2-e:e-l*2)/u:1/0,m=0,b=-1;for(let _=0;_<400;_++){let M=Math.min(x,g,o),R=Ze(a,l),w=t+s*m,P=t+s*M;if(R>0){if(w<R){let S=b===0?[-c,0,0]:b===1?[0,0,-h]:[0,1,0];return uo(i,t,e,n,s,r,m,S,a,l)}if(P<R&&s<0){let S=(R-t)/s;return uo(i,t,e,n,s,r,S,[0,1,0],a,l)}}if(hl[l*oe+a]===1&&a>=0&&l>=0&&a<oe&&l<Fe){let S=gn;if(s>0&&w<S&&P>=S)return uo(i,t,e,n,s,r,(S-t)/s,[0,-1,0],a,l,!1,"roof");if(s<0&&w>S+.4&&P<=S+.4)return uo(i,t,e,n,s,r,(S+.4-t)/s,[0,1,0],a,l,!1,"roof")}if(s<0&&P<0){let S=-t/s;if(S>=m-1e-6)return uo(i,t,e,n,s,r,S,[0,1,0],a,l,!0)}if(M>=o)return null;x<g?(m=x,x+=f,a+=c,b=0):(m=g,g+=p,l+=h,b=1)}return null}function uo(i,t,e,n,s,r,o,a,l,c,h=!1,d=null){let u=d==="roof"?"r":h?".":Xe(l,c),f=l<=0||c<=0||l>=oe-1||c>=Fe-1;return{dist:o,x:i+n*o,y:t+s*o,z:e+r*o,nx:a[0],ny:a[1],nz:a[2],cell:u,pen:!h&&Gy(u),sky:f&&t+s*o>6}}function mo(i,t){let e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,r=Math.hypot(e,n,s);return r<1e-4?!0:!rs(i.x,i.y,i.z,e/r,n/r,s/r,r)}function os(i,t,e){if(t<0)return!0;let n=Math.floor(i/2),s=Math.floor(e/2);return oi(n,s)&&t>=gn&&t<=gn+.4?!0:Ze(n,s)>t}function is(i,t){return Ly.has(Xe(i,t))}function cf(i,t,e,n){let s=Math.floor(i/2),r=Math.floor(t/2),o=Math.floor(e/2),a=Math.floor(n/2);is(s,r)||([s,r]=rf(s,r)),is(o,a)||([o,a]=rf(o,a));let l=oe*Fe,c=new Float32Array(l).fill(1/0),h=new Int32Array(l).fill(-1),d=new Uint8Array(l),u=[],f=(w,P)=>{u.push([P,w]);let S=u.length-1;for(;S>0;){let v=S-1>>1;if(u[v][0]<=u[S][0])break;[u[v],u[S]]=[u[S],u[v]],S=v}},p=()=>{let w=u[0],P=u.pop();if(u.length){u[0]=P;let S=0;for(;;){let v=2*S+1,y=v+1,E=S;if(v<u.length&&u[v][0]<u[E][0]&&(E=v),y<u.length&&u[y][0]<u[E][0]&&(E=y),E===S)break;[u[E],u[S]]=[u[S],u[E]],S=E}}return w[1]},x=(w,P)=>{let S=Math.abs(w-o),v=Math.abs(P-a);return Math.max(S,v)+.414*Math.min(S,v)},g=r*oe+s,m=a*oe+o;c[g]=0,f(g,x(s,r));let b=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],_=!1;for(;u.length;){let w=p();if(d[w])continue;if(d[w]=1,w===m){_=!0;break}let P=w%oe,S=w/oe|0;for(let[v,y,E]of b){let I=P+v,C=S+y;if(!is(I,C)||!cl(P,S,I,C)||v&&y&&(!is(P+v,S)||!is(P,S+y)||!cl(P,S,P+v,S)||!cl(P,S,P,S+y)||Math.abs(Ze(P+v,S)-Ze(P,S+y))>g0))continue;let U=C*oe+I,O=c[w]+E+Wy(I,C);O<c[U]&&(c[U]=O,h[U]=w,f(U,O+x(I,C)))}}if(!_)return null;let M=[];for(let w=m;w!==-1;w=h[w])M.push(w);M.reverse();let R=M.map(w=>Mr(w%oe,w/oe|0));return R.length&&(R[R.length-1]={x:e,z:n}),Xy({x:i,z:t},R)}function Wy(i,t){let e=0;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++)is(i+s,t+n)||(e+=.15);return e}function rf(i,t){for(let e=1;e<6;e++)for(let n=-e;n<=e;n++)for(let s=-e;s<=e;s++)if(is(i+s,t+n))return[i+s,t+n];return[i,t]}function M0(i,t,e=.4+.05){let n=t.x-i.x,s=t.z-i.z,r=Math.hypot(n,s);if(r<.01)return!0;let o=-s/r,a=n/r,l=Math.ceil(r/.4),c=Math.floor(i.x/2),h=Math.floor(i.z/2);for(let d=0;d<=l;d++){let u=d/l,f=i.x+n*u,p=i.z+s*u,x=Math.floor(f/2),g=Math.floor(p/2);if((x!==c||g!==h)&&!cl(c,h,x,g))return!1;c=x,h=g;let m=Ze(x,g);for(let b of[-e,0,e]){let _=Math.floor((f+o*b)/2),M=Math.floor((p+a*b)/2);if(!is(_,M)||Ze(_,M)-m>g0)return!1}}return!0}function Xy(i,t){let e=[],n=i,s=0;for(;s<t.length;){let r=s;for(;r+1<t.length&&M0(n,t[r+1]);)r++;e.push(t[r]),n=t[r],s=r+1}return e}var qy={auto:!1,pellets:1,airInacc:.25,sprayInacc:.003,sprayCap:10,penetrate:0,range:.85,draw:.75,zoom:null,silencer:!1,burst:!1,team:null,reward:300},Re=i=>({...qy,...i}),tn={knife:Re({id:"knife",name:"Messer",type:"knife",slot:"knife",price:0,speed:250,draw:.6}),glock:Re({id:"glock",name:"Glock-18",type:"pistol",slot:"secondary",price:400,dmg:25,pen:.47,cycle:.15,mag:20,reserve:120,reload:2.2,speed:250,spread:.011,moveInacc:.03,sprayInacc:.007,sprayCap:6,recoil:[1.4,.2,5,.3,1.5],range:.75,burst:!0,snd:{f:2600,d:.12,t:150,v:.65},model:"pistol"}),usp:Re({id:"usp",name:"USP .45",type:"pistol",slot:"secondary",price:500,dmg:34,pen:.5,cycle:.15,mag:12,reserve:100,reload:2.7,speed:250,spread:.009,moveInacc:.03,sprayInacc:.008,sprayCap:6,recoil:[1.8,.2,6,.3,1.5],range:.79,silencer:!0,snd:{f:2200,d:.14,t:120,v:.75},model:"pistol"}),p228:Re({id:"p228",name:"P228",type:"pistol",slot:"secondary",price:600,dmg:32,pen:.62,cycle:.15,mag:13,reserve:52,reload:2.7,speed:250,spread:.01,moveInacc:.03,sprayInacc:.008,sprayCap:6,recoil:[1.7,.2,6,.3,1.5],range:.8,snd:{f:2500,d:.13,t:130,v:.7},model:"pistol"}),deagle:Re({id:"deagle",name:"Desert Eagle",type:"pistol",slot:"secondary",price:650,dmg:54,pen:.93,cycle:.225,mag:7,reserve:35,reload:2.2,speed:250,spread:.008,moveInacc:.05,sprayInacc:.015,sprayCap:4,recoil:[3.8,.4,9,.6,2],range:.81,penetrate:1,snd:{f:1500,d:.3,t:80,v:1},model:"deagle"}),elite:Re({id:"elite",name:"Dual Berettas",type:"pistol",slot:"secondary",team:"T",price:800,dmg:36,pen:.57,cycle:.12,mag:30,reserve:120,reload:4.5,speed:250,spread:.012,moveInacc:.035,sprayInacc:.007,sprayCap:6,recoil:[1.5,.2,6,.4,2],range:.75,snd:{f:2400,d:.13,t:140,v:.7},model:"elite"}),fiveseven:Re({id:"fiveseven",name:"Five-SeveN",type:"pistol",slot:"secondary",team:"CT",price:750,dmg:25,pen:.75,cycle:.15,mag:20,reserve:100,reload:2.7,speed:250,spread:.009,moveInacc:.03,sprayInacc:.006,sprayCap:6,recoil:[1.3,.2,5,.3,1.5],range:.885,snd:{f:3e3,d:.12,t:160,v:.65},model:"pistol"}),m3:Re({id:"m3",name:"M3 Super 90",type:"shotgun",slot:"primary",price:1700,dmg:20,pellets:9,pen:.5,cycle:.88,mag:8,reserve:32,reload:.5,shellReload:!0,speed:220,spread:.065,moveInacc:.01,sprayInacc:0,recoil:[5,0,9,.5,1],range:.7,reward:900,snd:{f:1200,d:.4,t:60,v:1},model:"shotgun"}),xm1014:Re({id:"xm1014",name:"XM1014",type:"shotgun",slot:"primary",price:3e3,dmg:20,pellets:6,pen:.5,cycle:.25,auto:!0,mag:7,reserve:32,reload:.45,shellReload:!0,speed:240,spread:.07,moveInacc:.01,sprayInacc:0,recoil:[3.5,.3,9,.5,1.5],range:.7,reward:900,snd:{f:1300,d:.35,t:65,v:1},model:"autoshotgun"}),mac10:Re({id:"mac10",name:"MAC-10",type:"smg",slot:"primary",team:"T",price:1400,dmg:29,pen:.47,cycle:.07,auto:!0,mag:30,reserve:100,reload:3.2,speed:250,spread:.012,moveInacc:.03,sprayInacc:.0035,sprayCap:12,recoil:[.9,.12,6,.6,3],range:.82,reward:600,snd:{f:2800,d:.1,t:140,v:.6},model:"mac10"}),tmp:Re({id:"tmp",name:"TMP",type:"smg",slot:"primary",team:"CT",price:1250,dmg:20,pen:.6,cycle:.07,auto:!0,mag:30,reserve:120,reload:2.1,speed:250,spread:.01,moveInacc:.025,sprayInacc:.003,sprayCap:12,recoil:[.7,.1,5,.4,2.5],range:.85,reward:600,alwaysSilenced:!0,snd:{f:3e3,d:.08,t:0,v:.35},model:"tmp"}),mp5:Re({id:"mp5",name:"MP5 Navy",type:"smg",slot:"primary",price:1500,dmg:26,pen:.5,cycle:.08,auto:!0,mag:30,reserve:120,reload:2.6,speed:250,spread:.008,moveInacc:.025,sprayInacc:.0028,sprayCap:12,recoil:[.7,.1,5,.4,2.5],range:.84,reward:600,snd:{f:2900,d:.1,t:140,v:.6},model:"mp5"}),ump45:Re({id:"ump45",name:"UMP45",type:"smg",slot:"primary",price:1700,dmg:30,pen:.55,cycle:.105,auto:!0,mag:25,reserve:100,reload:3.5,speed:250,spread:.009,moveInacc:.025,sprayInacc:.003,sprayCap:12,recoil:[.9,.12,6,.4,2.5],range:.82,reward:600,snd:{f:2400,d:.12,t:120,v:.65},model:"ump"}),p90:Re({id:"p90",name:"P90",type:"smg",slot:"primary",price:2350,dmg:26,pen:.65,cycle:.066,auto:!0,mag:50,reserve:100,reload:3.4,speed:245,spread:.01,moveInacc:.025,sprayInacc:.0025,sprayCap:14,recoil:[.7,.09,5.5,.5,3],range:.885,reward:300,snd:{f:3100,d:.1,t:150,v:.6},model:"p90"}),galil:Re({id:"galil",name:"Galil",type:"rifle",slot:"primary",team:"T",price:2e3,dmg:30,pen:.77,cycle:.0875,auto:!0,mag:35,reserve:90,reload:2.45,speed:240,spread:.005,moveInacc:.07,sprayInacc:.0032,sprayCap:12,recoil:[1,.13,7,.6,3],range:.98,penetrate:1,snd:{f:2e3,d:.18,t:100,v:.85},model:"galil"}),famas:Re({id:"famas",name:"FAMAS",type:"rifle",slot:"primary",team:"CT",price:2250,dmg:30,pen:.7,cycle:.0825,auto:!0,mag:25,reserve:90,reload:3.3,speed:240,spread:.005,moveInacc:.07,sprayInacc:.0032,sprayCap:12,recoil:[1,.13,7,.5,3],range:.96,burst:!0,penetrate:1,snd:{f:2200,d:.16,t:110,v:.8},model:"famas"}),ak47:Re({id:"ak47",name:"AK-47",type:"rifle",slot:"primary",team:"T",price:2500,dmg:36,pen:.775,cycle:.0955,auto:!0,mag:30,reserve:90,reload:2.45,speed:221,spread:.0035,moveInacc:.09,sprayInacc:.004,sprayCap:12,recoil:[1.3,.17,9,.8,4],range:.98,penetrate:1,snd:{f:1800,d:.22,t:90,v:.95},model:"ak"}),m4a1:Re({id:"m4a1",name:"M4A1",type:"rifle",slot:"primary",team:"CT",price:3100,dmg:33,pen:.7,cycle:.09,auto:!0,mag:30,reserve:90,reload:3.05,speed:230,spread:.003,moveInacc:.08,sprayInacc:.0034,sprayCap:12,recoil:[1.05,.14,7.5,.6,3],range:.97,silencer:!0,penetrate:1,snd:{f:2300,d:.18,t:110,v:.85},model:"m4"}),sg552:Re({id:"sg552",name:"SG 552",type:"rifle",slot:"primary",team:"T",price:3500,dmg:33,pen:.7,cycle:.0825,auto:!0,mag:30,reserve:90,reload:3,speed:235,spread:.003,moveInacc:.08,sprayInacc:.0035,sprayCap:12,recoil:[1,.14,8,.6,3],range:.955,zoom:[55],zoomSpeed:200,penetrate:1,snd:{f:2100,d:.18,t:100,v:.85},model:"sg552"}),aug:Re({id:"aug",name:"AUG",type:"rifle",slot:"primary",team:"CT",price:3500,dmg:32,pen:.7,cycle:.09,auto:!0,mag:30,reserve:90,reload:3.3,speed:221,spread:.003,moveInacc:.08,sprayInacc:.0033,sprayCap:12,recoil:[.95,.13,7.5,.5,3],range:.96,zoom:[55],zoomSpeed:200,penetrate:1,snd:{f:2200,d:.18,t:100,v:.85},model:"aug"}),scout:Re({id:"scout",name:"Scout",type:"sniper",slot:"primary",price:2750,dmg:75,pen:.85,cycle:1.25,bolt:!0,mag:10,reserve:90,reload:2,speed:260,zoomSpeed:220,spread:.0015,noScope:.035,moveInacc:.06,sprayInacc:0,recoil:[3,0,6,.3,1],range:.98,zoom:[40,15],penetrate:1,snd:{f:1900,d:.3,t:85,v:.95},model:"scout"}),awp:Re({id:"awp",name:"AWP",type:"sniper",slot:"primary",price:4750,dmg:115,pen:.97,cycle:1.45,bolt:!0,mag:10,reserve:30,reload:2.9,speed:210,zoomSpeed:150,spread:.001,noScope:.08,moveInacc:.2,sprayInacc:0,recoil:[5,0,8,.3,1],range:.99,zoom:[40,10],penetrate:2,reward:100,draw:1.1,snd:{f:1100,d:.55,t:55,v:1.2},model:"awp"}),g3sg1:Re({id:"g3sg1",name:"G3SG1",type:"sniper",slot:"primary",team:"T",price:5e3,dmg:80,pen:.82,cycle:.25,mag:20,reserve:90,reload:3.5,speed:210,zoomSpeed:150,spread:.002,noScope:.06,moveInacc:.12,sprayInacc:.01,sprayCap:4,recoil:[2.5,.3,8,.4,1.5],range:.98,zoom:[40,15],penetrate:1,snd:{f:1600,d:.3,t:75,v:1},model:"g3"}),sg550:Re({id:"sg550",name:"SG 550",type:"sniper",slot:"primary",team:"CT",price:4200,dmg:70,pen:.72,cycle:.25,mag:30,reserve:90,reload:3.35,speed:210,zoomSpeed:150,spread:.002,noScope:.06,moveInacc:.12,sprayInacc:.01,sprayCap:4,recoil:[2.2,.3,8,.4,1.5],range:.98,zoom:[40,15],penetrate:1,snd:{f:1700,d:.3,t:80,v:1},model:"sg550"}),m249:Re({id:"m249",name:"M249",type:"mg",slot:"primary",price:5750,dmg:32,pen:.8,cycle:.08,auto:!0,mag:100,reserve:200,reload:4.7,speed:220,spread:.006,moveInacc:.1,sprayInacc:.0035,sprayCap:14,draw:1,recoil:[1,.13,8,.8,4],range:.97,penetrate:1,snd:{f:1900,d:.2,t:90,v:.95},model:"m249"}),he:Re({id:"he",name:"HE-Granate",type:"grenade",slot:"he",price:300,speed:250,max:1}),flash:Re({id:"flash",name:"Blendgranate",type:"grenade",slot:"flash",price:200,speed:250,max:2}),smoke:Re({id:"smoke",name:"Rauchgranate",type:"grenade",slot:"smoke",price:300,speed:250,max:1}),c4:Re({id:"c4",name:"C4-Sprengsatz",type:"c4",slot:"c4",price:0,speed:250})},br={vest:{id:"vest",name:"Kevlar-Weste",price:650},vesthelm:{id:"vesthelm",name:"Kevlar + Helm",price:1e3},kit:{id:"kit",name:"Entsch\xE4rfungsset",price:200,team:"CT"}},Sr=[{name:"Pistolen",items:["glock","usp","p228","deagle","elite","fiveseven"]},{name:"Schrotflinten",items:["m3","xm1014"]},{name:"Maschinenpistolen",items:["mac10","tmp","mp5","ump45","p90"]},{name:"Gewehre",items:["galil","famas","ak47","m4a1","sg552","aug","scout","awp","g3sg1","sg550"]},{name:"Maschinengewehr",items:["m249"]},{name:"Prim\xE4rmunition",action:"ammo1"},{name:"Sekund\xE4rmunition",action:"ammo2"},{name:"Ausr\xFCstung",items:["vest","vesthelm","flash","he","smoke","kit"]}];function hf(i){return tn[i]||br[i]}function fl(i){let t=tn[i];return{id:i,def:t,mag:t.mag,reserve:t.reserve,silenced:!1,burstMode:!1}}var _t=null,as=null,_0=null,Ui={x:0,y:0,z:0,yaw:0},uf=.6;function Yy(){if(_t)return!0;try{_t=new(window.AudioContext||window.webkitAudioContext)}catch{return!1}as=_t.createGain(),as.gain.value=uf;let i=_t.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,as.connect(i),i.connect(_t.destination),_0=_t.createBuffer(1,_t.sampleRate*2,_t.sampleRate);let t=_0.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return!0}function Zy(i,t=8){if(!i)return{gain:1,pan:0};let e=i.x-Ui.x,n=(i.y||0)-Ui.y,s=i.z-Ui.z,r=Math.hypot(e,n,s),o=1/(1+Math.pow(r/t,1.4));if(r<.5)return{gain:o,pan:0};let a=Math.cos(Ui.yaw),l=-Math.sin(Ui.yaw),c=Math.max(-1,Math.min(1,(e*a+s*l)/Math.hypot(e,s||1e-6)*.8));return{gain:o,pan:c,d:r}}var b0=0,Ky=56;function df(i){b0++,i.onended=()=>{b0--}}function He(i,t,e){let n=Zy(i,t);if(n.gain*e<.004||i&&b0>Ky)return{node:null,gain:n.gain*e<.004?0:n.gain};let s=_t.createGain();if(s.gain.value=n.gain*e,_t.createStereoPanner){let r=_t.createStereoPanner();r.pan.value=n.pan||0,s.connect(r),r.connect(as)}else s.connect(as);return{node:s,gain:n.gain}}function Je(i,t,e,n,s,r=.7,o=.002,a=1,l=null){if(!i)return;let c=_t.createBufferSource();c.buffer=_0,c.playbackRate.value=.8+Math.random()*.4;let h=_t.createBiquadFilter();h.type=n,h.frequency.value=s,h.Q.value=r,l&&h.frequency.exponentialRampToValueAtTime(l,t+e);let d=_t.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(a,t+o),d.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(h),h.connect(d),d.connect(i),c.start(t,Math.random()*1.5),c.stop(t+e+.05),df(c)}function Qe(i,t,e,n,s="sine",r=.5,o=null,a=.003){if(!i)return;let l=_t.createOscillator();l.type=s,l.frequency.setValueAtTime(n,t),o&&l.frequency.exponentialRampToValueAtTime(o,t+e);let c=_t.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.05),df(l)}var re={init(){Yy(),_t&&_t.state==="suspended"&&_t.resume()},setVolume(i){uf=i,as&&(as.gain.value=i)},setListener(i,t,e,n){Ui.x=i,Ui.y=t,Ui.z=e,Ui.yaw=n},shot(i,t,e=!1){if(!_t)return;let n=_t.currentTime;if(e){let o=He(t,5,.5);if(o.gain<.01)return;Je(o.node,n,.09,"bandpass",2500,1.2,.002,.8),Je(o.node,n,.05,"highpass",5e3,.7,.001,.3);return}let s=He(t,9,i.v);if(s.gain<.005)return;let r=Math.max(.25,s.gain);Je(s.node,n,i.d,"lowpass",i.f*(.5+r*.5),.8,.001,1),Je(s.node,n,i.d*.4,"highpass",3e3,.5,.001,.35*r),i.t&&Qe(s.node,n,.12,i.t*1.8,"sine",.9,i.t*.5,.001)},click(i){if(!_t)return;let t=He(i,3,.5);Qe(t.node,_t.currentTime,.03,1800,"square",.3)},reload(i,t){if(!_t)return;let e=He(i,4,.5),n=_t.currentTime;Qe(e.node,n+.15,.04,900,"square",.25),Je(e.node,n+.2,.06,"bandpass",1500,2,.002,.5),Qe(e.node,n+Math.max(.4,t-.35),.05,1200,"square",.3),Je(e.node,n+Math.max(.45,t-.3),.07,"bandpass",2200,2,.002,.6)},shell(i){if(!_t)return;let t=He(i,3,.4),e=_t.currentTime;Qe(t.node,e,.04,700,"square",.2),Je(t.node,e+.05,.05,"bandpass",1800,2,.002,.4)},draw(i){if(!_t)return;let t=He(i,3,.35);Je(t.node,_t.currentTime,.12,"bandpass",1200,1.5,.01,.6,3e3)},zoom(){if(!_t)return;let i=He(null,1,.3);Qe(i.node,_t.currentTime,.03,2400,"square",.2)},step(i,t){if(!_t)return;let e=He(i,t?2:4,t?.25:.55);e.gain<.02||(Je(e.node,_t.currentTime,.07,"lowpass",500+Math.random()*300,1,.004,.9),Je(e.node,_t.currentTime,.04,"highpass",4e3,.7,.002,.15))},land(i){if(!_t)return;let t=He(i,3,.5);Je(t.node,_t.currentTime,.12,"lowpass",350,1,.003,1)},hit(i,t,e){if(!_t)return;let n=He(i,6,.8),s=_t.currentTime;Je(n.node,s,.08,"lowpass",900,1,.002,.9),t&&(e&&Qe(n.node,s,.25,3200,"triangle",.5,2600),Je(n.node,s,.1,"bandpass",1800,3,.002,.8))},ricochet(i){if(!_t||Math.random()>.35)return;let t=He(i,4,.25);t.gain<.05||Qe(t.node,_t.currentTime,.18,2e3+Math.random()*2500,"sine",.25,900+Math.random()*500)},impact(i){if(!_t)return;let t=He(i,3,.35);t.gain<.05||Je(t.node,_t.currentTime,.05,"bandpass",1200+Math.random()*1500,1.5,.001,.8)},knife(i,t){if(!_t)return;let e=He(i,4,.5),n=_t.currentTime;Je(e.node,n,.18,"bandpass",900,2,.03,.6,4e3),t&&Qe(e.node,n+.05,.15,2600,"triangle",.35,1800)},bounce(i){if(!_t)return;let t=He(i,4,.5);Qe(t.node,_t.currentTime,.06,800+Math.random()*300,"triangle",.4)},pin(i){if(!_t)return;let t=He(i,3,.4);Qe(t.node,_t.currentTime,.05,2200,"square",.15),Je(t.node,_t.currentTime+.05,.08,"highpass",3e3,1,.002,.3)},explosion(i,t=!1){if(!_t)return;let e=He(i,t?40:18,t?1.6:1.2),n=_t.currentTime;Je(e.node,n,t?3:1.6,"lowpass",t?500:800,.7,.005,1,80),Je(e.node,n,.3,"highpass",1500,.5,.002,.5),Qe(e.node,n,t?1.5:.8,70,"sine",1,25,.005)},flashbang(i){if(!_t)return;let t=He(i,15,1.2),e=_t.currentTime;Je(t.node,e,.5,"highpass",800,.6,.001,1),Qe(t.node,e,.3,120,"sine",.8,40)},ringing(i){if(!_t)return;let t=_t.createGain();t.gain.value=.25*i,t.connect(as),Qe(t,_t.currentTime,1+3*i,3400,"sine",.5,3300,.05)},smoke(i){if(!_t)return;let t=He(i,8,.6);Je(t.node,_t.currentTime,2.5,"highpass",2500,.6,.05,.5)},beep(i,t=!1){if(!_t)return;let e=He(i,10,.6);Qe(e.node,_t.currentTime,.09,t?2600:2e3,"square",.25)},keypad(i,t){if(!_t)return;let e=He(i,4,.5);Qe(e.node,_t.currentTime,.08,900+t%5*180,"square",.2)},defuseTick(i){if(!_t)return;let t=He(i,4,.5);Je(t.node,_t.currentTime,.04,"bandpass",3e3,3,.002,.5)},pickup(i){if(!_t)return;let t=He(i,3,.4);Qe(t.node,_t.currentTime,.05,1400,"square",.15),Qe(t.node,_t.currentTime+.06,.05,1e3,"square",.15)},buy(){if(!_t)return;let i=He(null,1,.3);Qe(i.node,_t.currentTime,.06,1500,"square",.2)},denied(){if(!_t)return;let i=He(null,1,.3);Qe(i.node,_t.currentTime,.15,220,"square",.25)},jingle(i){if(!_t)return;let t=He(null,1,.3),e=_t.currentTime;(i?[523,659,784,1046]:[392,349,311,262]).forEach((s,r)=>Qe(t.node,e+r*.12,.35,s,"triangle",.35))},radio(){if(!_t)return;let i=He(null,1,.25),t=_t.currentTime;Je(i.node,t,.15,"bandpass",2e3,4,.005,.5),Qe(i.node,t+.15,.1,1300,"square",.15)}};var ml=gn+.4,go=Math.PI/180,o2=1,xo=class{constructor(t,e,n,s){this.id=o2++,this.game=t,this.name=e,this.team=n,this.isBot=s,this.pos=new T,this.vel=new T,this.yaw=0,this.pitch=0,this.punchP=0,this.punchY=0,this.sideDir=1,this.crouchAmt=0,this.onGround=!0,this.input={f:0,s:0,jump:!1,crouch:!1,walk:!1,fire:!1,alt:!1,use:!1,reload:!1},this.hp=100,this.armor=0,this.helmet=!1,this.money=800,this.kills=0,this.deaths=0,this.alive=!0,this.primary=null,this.secondary=null,this.nades={he:0,flash:0,smoke:0},this.hasBomb=!1,this.hasKit=!1,this.cur="knife",this.last="knife",this.nextFire=0,this.reloadEnd=0,this.switchEnd=0,this.spray=0,this.lastShot=-10,this.zoom=0,this.rezoomAt=0,this.rezoomLevel=0,this.burstLeft=0,this.burstNext=0,this.fireLatch=!1,this.altLatch=!1,this.jumpLatch=!1,this.blindUntil=0,this.blindStrength=0,this.stepAcc=0,this.deathTime=0,this.deathDir=1,this.planting=0,this.defusing=0,this.throwAt=0,this.pendingThrow=null,this.frozen=!1,this.lastHurt=-10,this.hurtFrom=null,this.model=null}height(){return 1.83-(1.83-1.17)*this.crouchAmt}eyeH(){return 1.64-(1.64-.98)*this.crouchAmt}eye(t=new T){return t.set(this.pos.x,this.pos.y+this.eyeH(),this.pos.z)}viewDir(t=new T,e=!0){let n=this.yaw+(e?this.punchY:0),s=this.pitch+(e?this.punchP:0);return t.set(-Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s))}curGun(){return this.cur==="primary"?this.primary:this.cur==="secondary"?this.secondary:null}curDef(){let t=this.curGun();return t?t.def:tn[this.cur]||tn.knife}curId(){let t=this.curGun();return t?t.id:tn[this.cur]?this.cur:"knife"}hasSlot(t){return t==="primary"?!!this.primary:t==="secondary"?!!this.secondary:t==="knife"?!0:t==="c4"?this.hasBomb:this.nades[t]>0}speedMax(){let t=this.curDef();return(this.zoom&&t.zoomSpeed?t.zoomSpeed:t.speed||250)*.0254}resetLoadout(){this.primary=null,this.secondary=fl(this.team==="T"?"glock":"usp"),this.nades={he:0,flash:0,smoke:0},this.armor=0,this.helmet=!1,this.hasKit=!1,this.hasBomb=!1,this.cur="secondary",this.last="knife"}giveGun(t){let e=fl(t);return e.def.slot==="primary"?this.primary=e:this.secondary=e,this.select(e.def.slot,!0),e}select(t,e=!1){if(!this.alive||!this.hasSlot(t)||this.cur===t&&!e||this.planting||this.defusing)return;this.cur!==t&&(this.last=this.cur),this.cur=t;let n=this.curDef();this.switchEnd=this.game.now+(n.draw||.6),this.reloadEnd=0,this.zoom=0,this.rezoomAt=0,this.burstLeft=0,this.spray=0,this.pendingThrow=null,(!this.isBot||this.game.isNear(this.pos,10))&&re.draw(this.isBot?this.pos:null),this.isBot||this.game.onPlayerWeaponChanged()}bestSlot(){return this.primary?"primary":this.secondary?"secondary":"knife"}cycleNade(){let t=["he","flash","smoke"],e=t.indexOf(this.cur);for(let n=1;n<=3;n++){let s=t[(e+n+3)%3];if(this.nades[s]>0){this.select(s);return}}}update(t){let e=this.game.now;if(!this.alive){this.vel.set(0,0,0);return}this.hasSlot(this.cur)||this.select(this.bestSlot(),!0),this.updateMovement(t),this.updateWeapon(e,t)}updateMovement(t){let e=this.input,n=this.frozen||this.planting>0||this.defusing>0,s=e.crouch?1:0;this.crouchAmt+=Math.sign(s-this.crouchAmt)*Math.min(Math.abs(s-this.crouchAmt),t/.18);let r=-Math.sin(this.yaw),o=-Math.cos(this.yaw),a=Math.cos(this.yaw),l=-Math.sin(this.yaw),c=r*e.f+a*e.s,h=o*e.f+l*e.s,d=Math.hypot(c,h),u=0;if(d>.001&&!n&&(u=this.speedMax()*Math.min(1,d),c/=d,h/=d,this.crouchAmt>.5?u*=.34:e.walk&&(u*=.52)),this.onGround){let g=Math.hypot(this.vel.x,this.vel.z);if(g>1e-4){let m=Math.max(g,2.54),b=Math.max(0,g-m*4*t)/g;this.vel.x*=b,this.vel.z*=b}if(this.accelerate(c,h,u,5,t),e.jump&&!this.jumpLatch&&!n&&this.crouchAmt<.9){this.vel.y=6.8072,this.onGround=!1,this.jumpLatch=!0;let m=Math.hypot(this.vel.x,this.vel.z),b=this.speedMax()*1.1;m>b&&(this.vel.x*=b/m,this.vel.z*=b/m)}}else if(u>0){let g=this.vel.x*c+this.vel.z*h,m=Math.min(u,.762)-g;if(m>0){let b=Math.min(10*t*u,m);this.vel.x+=b*c,this.vel.z+=b*h}}e.jump||(this.jumpLatch=!1);let f=Math.max(1,Math.ceil(Math.hypot(this.vel.x,this.vel.z)*t/.15)),p=t/f;for(let g=0;g<f;g++)this.moveAxis(this.vel.x*p,0),this.moveAxis(0,this.vel.z*p);this.moveVertical(t);let x=Math.hypot(this.vel.x,this.vel.z);this.onGround&&x>150*.0254&&!e.walk&&this.crouchAmt<.5&&(this.stepAcc+=x*t,this.stepAcc>1.9&&(this.stepAcc=0,this.isBot?(this.game.isNear(this.pos,30)&&re.step(this.pos,!1),this.game.emitNoise(this,12)):(re.step(null,!0),this.game.emitNoise(this,12))))}accelerate(t,e,n,s,r){if(n<=0)return;let o=this.vel.x*t+this.vel.z*e,a=n-o;if(a<=0)return;let l=Math.min(s*r*n,a);this.vel.x+=l*t,this.vel.z+=l*e}blocked(t,e,n){let s=.4,r=this.onGround?.55:.05,o=Math.floor((t-s)/2),a=Math.floor((t+s)/2),l=Math.floor((e-s)/2),c=Math.floor((e+s)/2),h=n+this.height();for(let d=l;d<=c;d++)for(let u=o;u<=a;u++)if(Ze(u,d)>n+r||oi(u,d)&&n+r<ml&&h>gn)return!0;return!1}groundH(t,e,n){let s=.4-.02,r=Math.floor((t-s)/2),o=Math.floor((t+s)/2),a=Math.floor((e-s)/2),l=Math.floor((e+s)/2),c=0;for(let h=a;h<=l;h++)for(let d=r;d<=o;d++){let u=Ze(d,h);u<=n+.55+.01&&u>c&&(c=u),oi(d,h)&&ml<=n+.55+.01&&n>gn-.12&&ml>c&&(c=ml)}return c}moveAxis(t,e){if(!t&&!e)return;let n=.4,s=this.pos.x+t,r=this.pos.z+e;if(!this.blocked(s,r,this.pos.y)){this.pos.x=s,this.pos.z=r;return}if(t){let o=t>0?Math.floor((s+n)/2)*2-n-1e-4:Math.ceil((s-n)/2)*2+n+1e-4,a=t>0?Math.max(this.pos.x,Math.min(s,o)):Math.min(this.pos.x,Math.max(s,o));this.blocked(a,this.pos.z,this.pos.y)||(this.pos.x=a),this.vel.x=0}else{let o=e>0?Math.floor((r+n)/2)*2-n-1e-4:Math.ceil((r-n)/2)*2+n+1e-4,a=e>0?Math.max(this.pos.z,Math.min(r,o)):Math.min(this.pos.z,Math.max(r,o));this.blocked(this.pos.x,a,this.pos.y)||(this.pos.z=a),this.vel.z=0}}moveVertical(t){let e=this.groundH(this.pos.x,this.pos.z,this.pos.y);if(this.onGround&&(e>this.pos.y?this.pos.y=e:e<this.pos.y-.02?(this.onGround=!1,this.vel.y=0):this.pos.y=e),!this.onGround){this.vel.y-=20.32*t,this.pos.y+=this.vel.y*t;let n=this.groundH(this.pos.x,this.pos.z,Math.max(this.pos.y,e-.55));this.pos.y<=n&&this.vel.y<=0&&(this.vel.y<-4&&(this.isBot?this.game.isNear(this.pos,15)&&re.land(this.pos):re.land(null)),this.pos.y=n,this.vel.y=0,this.onGround=!0)}}spreadNow(){let t=this.curDef(),e=Math.hypot(this.vel.x,this.vel.z),n=Math.min(1,e/(t.speed*.0254||6)),s=t.spread||0;return t.type==="sniper"?(this.zoom||(s+=t.noScope),s+=t.moveInacc*Math.min(1,n*1.5)):s+=t.moveInacc*(n>.35?n:n*.3),this.onGround||(s+=t.airInacc),this.crouchAmt>.5&&this.onGround&&(s*=.75),s+=Math.min(this.spray,t.sprayCap)*t.sprayInacc,this.cur==="secondary"&&this.secondary&&this.secondary.silenced&&(s*=.85),this.cur==="primary"&&this.primary&&this.primary.silenced&&(s*=.9),s}updateWeapon(t,e){let n=this.input,s=this.curDef(),r=this.curGun();if(t-this.lastShot>(s.cycle||.1)*1.2){let a=Math.min(1,e*9);this.punchP-=this.punchP*a,this.punchY-=this.punchY*a,this.spray=Math.max(0,this.spray-e*(s.type==="pistol"?14:22))}if(this.reloadEnd&&t>=this.reloadEnd&&r)if(s.shellReload)r.reserve>0&&r.mag<s.mag&&(r.mag++,r.reserve--,(!this.isBot||this.game.isNear(this.pos,10))&&re.shell(this.isBot?this.pos:null)),r.reserve>0&&r.mag<s.mag&&!n.fire?this.reloadEnd=t+s.reload:this.reloadEnd=0;else{let a=Math.min(s.mag-r.mag,r.reserve);r.mag+=a,r.reserve-=a,this.reloadEnd=0}if(this.rezoomAt&&t>=this.rezoomAt&&(this.zoom=this.rezoomLevel,this.rezoomAt=0),this.pendingThrow&&t>=this.pendingThrow.at){let a=this.pendingThrow;if(this.pendingThrow=null,this.game.throwGrenade(this,a.type,a.strong),this.nades[a.type]--,this.nades[a.type]<=0){let l=["he","flash","smoke"].find(c=>this.nades[c]>0);l?this.select(l,!0):this.select(this.hasSlot(this.last)&&!["he","flash","smoke"].includes(this.last)?this.last:this.bestSlot(),!0)}}if(this.burstLeft>0&&t>=this.burstNext&&r&&r.mag>0&&(this.burstLeft--,this.burstNext=t+.055,this.shootGun(t,r,s,!0)),n.reload&&(this.startReload(),n.reload=!1),t<this.switchEnd){this.fireLatch=n.fire,this.altLatch=n.alt;return}if(this.game.phase==="freeze"){n.alt&&!this.altLatch&&s.type!=="knife"&&s.type!=="grenade"&&this.secondaryAction(t,s,r),this.fireLatch=n.fire,this.altLatch=n.alt;return}if(n.alt&&!this.altLatch&&this.secondaryAction(t,s,r),this.altLatch=n.alt,s.type==="c4"){this.fireLatch=n.fire;return}if(n.fire){if(s.type==="knife")t>=this.nextFire&&this.knifeAttack(t,!1);else if(s.type==="grenade")!this.fireLatch&&!this.pendingThrow&&this.startThrow(t,!0);else if(r){let a=!this.fireLatch;s.shellReload&&this.reloadEnd&&r.mag>0&&(this.reloadEnd=0),t>=this.nextFire&&!this.reloadEnd&&(s.auto||a)&&(r.mag<=0?(a&&(re.click(this.isBot?this.pos:null),this.nextFire=t+.25),r.reserve>0&&this.startReload()):r.burstMode&&s.burst?(this.burstLeft=2,this.burstNext=t+.055,this.shootGun(t,r,s,!1),this.nextFire=t+(s.id==="glock"?.5:.45)):this.shootGun(t,r,s,!1))}}this.fireLatch=n.fire,r&&r.mag===0&&r.reserve>0&&!this.reloadEnd&&t>=this.nextFire&&this.startReload()}secondaryAction(t,e,n){if(e.type==="knife"){t>=this.nextFire&&this.knifeAttack(t,!0);return}if(e.type==="grenade"){this.pendingThrow||this.startThrow(t,!1);return}n&&(e.zoom?(this.zoom=(this.zoom+1)%(e.zoom.length+1),this.rezoomAt=0,this.isBot||re.zoom(),this.nextFire=Math.max(this.nextFire,t+.15)):e.silencer?(n.silenced=!n.silenced,this.switchEnd=t+2,this.reloadEnd=0,this.isBot||this.game.onPlayerWeaponChanged(n.silenced?"Schalld\xE4mpfer aufgesetzt":"Schalld\xE4mpfer abgenommen")):e.burst&&(n.burstMode=!n.burstMode,this.isBot||this.game.hud.notice(n.burstMode?"Feuersto\xDF-Modus":e.id==="glock"?"Halbautomatik":"Vollautomatik")))}startReload(){let t=this.curGun();!t||this.reloadEnd||t.mag>=t.def.mag||t.reserve<=0||this.game.now<this.switchEnd||(this.reloadEnd=this.game.now+t.def.reload,this.zoom&&(this.zoom=0,this.rezoomAt=0),this.burstLeft=0,(!this.isBot||this.game.isNear(this.pos,12))&&re.reload(this.isBot?this.pos:null,t.def.reload))}shootGun(t,e,n,s){e.mag--,s||(this.nextFire=t+n.cycle),this.lastShot=t;let r=this.spreadNow(),o=this.eye(),a=this.viewDir(),l=new T(Math.cos(this.yaw+this.punchY),0,-Math.sin(this.yaw+this.punchY)),c=new T().crossVectors(l,a).normalize(),h=e.silenced||n.alwaysSilenced,d=n.dmg;h&&n.id==="usp"&&(d=30),h&&n.id==="m4a1"&&(d=32);for(let p=0;p<n.pellets;p++){let x=Math.random()*Math.PI*2,g=r*Math.sqrt(Math.random())*(n.pellets>1||Math.random()<.5?1:.6),m=a.clone().addScaledVector(l,Math.cos(x)*g).addScaledVector(c,Math.sin(x)*g).normalize();this.game.fireBullet(this,o,m,n,d,p===0)}let u=n.recoil,f=u[0]+u[1]*Math.min(this.spray,12);this.punchP=Math.min(u[2]*go,this.punchP+f*go*(this.crouchAmt>.5?.8:1)),(this.spray>2||n.type==="pistol")&&(this.punchY+=this.sideDir*u[3]*(.5+Math.random()*.8)*go,this.punchY=Math.max(-u[4]*go,Math.min(u[4]*go,this.punchY)),Math.random()<.18&&(this.sideDir*=-1)),this.spray++,n.bolt&&this.zoom&&(this.rezoomLevel=this.zoom,this.zoom=0,this.rezoomAt=t+n.cycle*.85),this.game.onShot(this,n,h)}knifeAttack(t,e){this.nextFire=t+(e?1.1:.4);let n=this.eye(),s=this.viewDir(),r=this.game.meleeTrace(this,n,s,e?1.3:1.6,e?65:this.spray===0?20:15);this.spray=e?0:1,this.lastShot=t,(!this.isBot||this.game.isNear(this.pos,10))&&re.knife(this.isBot?this.pos:null,r),this.isBot||this.game.viewmodel.knife()}startThrow(t,e){this.pendingThrow={type:this.cur,at:t+.25,strong:e},this.throwAt=t+.25,(!this.isBot||this.game.isNear(this.pos,8))&&re.pin(this.isBot?this.pos:null)}};var mf=new T,S0=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},yn=(i,t)=>i+Math.random()*(t-i),xl=class{constructor(t,e,n){this.e=t,this.g=e,this.setSkill(n),this.reset()}setSkill(t){this.sk=yr[t]||yr.normal}reset(){this.path=null,this.pathIdx=0,this.pathGoal=null,this.repathAt=0,this.waypoints=[],this.hold=null,this.holdReached=!1,this.target=null,this.reactAt=0,this.spotTime=0,this.lastSeen=null,this.lastSeenTime=-10,this.aimErr=new T,this.aimHead=!1,this.strafeDir=1,this.strafeUntil=0,this.crouchUntil=0,this.pauseUntil=0,this.burstLen=3,this.semiToggle=!1,this.thinkAt=0,this.lookAt=null,this.lookUntil=0,this.heard=null,this.stuckCheck=0,this.stuckPos=new T,this.unstickUntil=0,this.throwPlan=null,this.startDelay=0,this.role=null,this.site=null,this.glanceAt=0,this.glanceYaw=0,this.moveDir=null,this.mv=null,this.sv=0,this.speedK=1,this.dt=1/60,this.walkGlanceAt=0,this.walkGlance=0,this.walkGlanceUntil=0}plan(t){this.reset(),Object.assign(this,t)}onDamaged(t){!t||this.target||(this.lookAt=t.eye(new T),this.lookUntil=this.g.now+1.5,this.lastSeen=t.pos.clone(),this.lastSeenTime=this.g.now-1)}hear(t){this.target||(this.heard={pos:t.clone(),t:this.g.now},Math.random()<this.sk.hear&&(this.lookAt=new T(t.x,t.y+1.4,t.z),this.lookUntil=this.g.now+yn(1,2.2)))}update(t){let e=this.e,n=this.g,s=n.now,r=e.input;if(!e.alive)return;this.dt=t,r.fire=!1,r.alt=!1,r.use=!1,r.jump=!1,r.walk=!1,s>=this.thinkAt&&(this.think(),this.thinkAt=s+yn(.08,.16));let o=s<e.blindUntil&&e.blindStrength>.4,a=null,l=!0;if(this.target&&this.target.alive&&this.targetVisible&&!o){let c=this.target,h=e.pos.distanceTo(c.pos),d=c.height();a=new T(c.pos.x,c.pos.y+(this.aimHead?d-.14:d*.62),c.pos.z);let u=Math.exp(-(s-this.spotTime)/.7);a.addScaledVector(this.aimErr,h*(.25+u)),a.addScaledVector(c.vel,.05);let f=e.curDef();e.cur!=="primary"&&e.cur!=="secondary"&&e.cur!=="knife"&&e.select(e.bestSlot());let p=e.curGun();e.cur==="primary"&&p&&p.mag===0&&p.reserve===0&&e.secondary||e.cur==="primary"&&p&&p.mag===0&&h<12&&e.secondary&&e.secondary.mag>0&&Math.random()<.5?e.select("secondary"):e.cur==="knife"&&e.bestSlot()!=="knife"&&e.select(e.bestSlot()),f.zoom&&f.type==="sniper"&&e.zoom===0&&!e.rezoomAt&&h>6&&s>=e.switchEnd&&(r.alt=!0);let x=this.angleTo(a),g=Math.max(.012,Math.atan2(.28,h))*(f.type==="shotgun"?2.5:1.3);if(s>=this.reactAt&&s>=e.switchEnd&&x<g)if(f.type==="knife")h<1.8&&(r.fire=!0);else if(f.auto)s>=this.pauseUntil&&(e.spray<this.burstLen?r.fire=!0:(this.pauseUntil=s+(h>22?yn(.3,.5):h>10?yn(.18,.3):.05)/this.sk.burst,this.burstLen=Math.round((h>22?yn(2,4):h>10?yn(4,8):30)*this.sk.burst)));else{this.semiToggle=!this.semiToggle;let b=f.type==="sniper"?Math.hypot(e.vel.x,e.vel.z)<1.2:!0;r.fire=this.semiToggle&&b&&(f.type!=="pistol"||h<12||e.spray<2||s-e.lastShot>.3)}if(r.f=0,r.s=0,l=!1,f.type==="knife"||f.type==="shotgun"&&h>7)this.moveToward(c.pos),l=!0;else if(f.type==="sniper"||(f.type==="rifle"||f.type==="mg")&&h>18&&this.sk!==yr.leicht)h>25&&s<this.crouchUntil?r.crouch=!0:h>25&&Math.random()<.01&&(this.crouchUntil=s+yn(1,3));else{if(s>this.strafeUntil){let _=Math.random();this.strafeDir=_<.2?0:Math.random()<.5?-1:1,this.strafeUntil=s+yn(.45,1.2)}let b=this.sk.strafe?this.strafeDir:0;this.sv+=(b-this.sv)*Math.min(1,t*5),r.s=this.sv,r.fire&&h>8&&this.sk!==yr.leicht&&f.type!=="shotgun"&&(r.s*=.15),this.sk===yr.leicht&&(r.f=.5),r.crouch=!1}}else{r.crouch=!1,this.throwPlan?a=this.updateThrow():s<this.lookUntil&&this.lookAt&&(a=this.lookAt);let c=e.curGun();c&&c.mag<c.def.mag*.4&&c.reserve>0&&!e.reloadEnd&&s-this.lastSeenTime>2&&(r.reload=!0),e.cur==="knife"&&e.bestSlot()!=="knife"&&!this.throwPlan&&e.select(e.bestSlot()),this.objective(t),a||(a=this.idleLook())}o&&(r.f=Math.sin(s*3)>0?-.5:.3,r.s=Math.sin(s*2)>0?1:-1,r.fire=this.target&&Math.random()<.1),a&&this.turnTo(a,t,!!(this.target&&this.targetVisible)),l&&this.avoidTeammates()}angleTo(t){let e=this.e,n=e.eye(mf),s=t.x-n.x,r=t.y-n.y,o=t.z-n.z,a=Math.atan2(-s,-o),l=Math.atan2(r,Math.hypot(s,o)),c=S0(a-(e.yaw+e.punchY)),h=l-(e.pitch+e.punchP);return Math.hypot(c,h)}turnTo(t,e,n=!0){let s=this.e,r=s.eye(mf),o=t.x-r.x,a=t.y-r.y,l=t.z-r.z,c=Math.atan2(-o,-l),h=Math.atan2(a,Math.hypot(o,l));c-=s.punchY*this.sk.comp,h-=s.punchP*this.sk.comp;let d=S0(c-s.yaw),u=h-s.pitch,f=Math.min(1,e*(n?this.sk.turn:4.5)),p=e*(n?14:4.2);s.yaw=S0(s.yaw+Math.max(-p,Math.min(p,d*f))),s.pitch=Math.max(-1.45,Math.min(1.45,s.pitch+Math.max(-p,Math.min(p,u*f))))}idleLook(){let t=this.e,e=this.g.now;if(this.hold&&this.holdReached){let n=this.hold.look;e>this.glanceAt&&(this.glanceYaw=yn(-.5,.5),this.glanceAt=e+yn(1.5,4));let s=new T(n.x,1.5,n.z),r=t.eye(new T),o=s.sub(r);return o.y=0,o.applyAxisAngle(new T(0,1,0),this.glanceYaw*.6),r.add(o).setY(1.5+t.pos.y*.5)}if(this.mv&&this.wantsMove){e>this.walkGlanceAt&&(this.walkGlance=yn(-.9,.9),this.walkGlanceUntil=e+yn(.5,1.1),this.walkGlanceAt=e+yn(2.5,5));let n=e<this.walkGlanceUntil?this.walkGlance:0,s=Math.cos(n),r=Math.sin(n),o=this.mv.x*s-this.mv.z*r,a=this.mv.x*r+this.mv.z*s;return new T(t.pos.x+o*8,t.pos.y+1.5,t.pos.z+a*8)}return null}think(){let t=this.e,e=this.g,n=e.now,s=null,r=1/0;for(let o of e.entities){if(!o.alive||o.team===t.team||!e.canSee(t,o,this.sk.fov))continue;let a=t.pos.distanceTo(o.pos);a<r&&(s=o,r=a)}if(s){if(e.spotted.set(s.id,n),(s!==this.target||!this.targetVisible)&&(s!==this.target||n-this.lastSeenTime>1.2)){this.reactAt=n+this.sk.reaction*yn(.75,1.35)+Math.min(.3,r/150),this.spotTime=n,this.aimHead=Math.random()<this.sk.head;let o=this.sk.error;this.aimErr.set(yn(-o,o),yn(-o*.6,o*.6),yn(-o,o)),this.burstLen=r>22?3:r>10?6:30}this.target=s,this.targetVisible=!0,this.lastSeen=s.pos.clone(),this.lastSeenTime=n,this.throwPlan=null}else if(this.targetVisible=!1,this.target&&(!this.target.alive||n-this.lastSeenTime>2.5)&&(this.target=null),this.target&&this.lastSeen&&n-this.lastSeenTime<.6&&(this.lookAt=this.lastSeen.clone().setY(this.lastSeen.y+1.5),this.lookUntil=n+1.5),!this.throwPlan&&this.lastSeen&&n-this.lastSeenTime>.8&&n-this.lastSeenTime<4&&Math.random()<.13*this.sk.nade){let o=t.pos.distanceTo(this.lastSeen),a=t.nades.he>0?"he":t.nades.flash>0&&o>8?"flash":null;a&&o>6&&o<28&&(this.throwPlan={type:a,target:this.lastSeen.clone(),until:n+2.5})}if(n>this.stuckCheck){let o=Math.hypot(t.pos.x-this.stuckPos.x,t.pos.z-this.stuckPos.z);this.wantsMove&&o<.35&&!t.frozen&&(this.unstickUntil=n+.6,this.strafeDir=Math.random()<.5?-1:1,this.path=null,Math.random()<.5&&(t.input.jump=!0)),this.stuckPos.copy(t.pos),this.stuckCheck=n+1}}updateThrow(){let t=this.e,e=this.g.now,n=this.throwPlan;if(e>n.until||t.nades[n.type]<=0)return this.throwPlan=null,null;if(t.cur!==n.type)return t.select(n.type),n.target;let s=t.eye(new T),r=n.target.x-s.x,o=n.target.z-s.z,a=Math.hypot(r,o),l=18,h=.5*Math.asin(Math.min(1,a*11/(l*l)))+.05,d=new T(n.target.x,s.y+Math.tan(h)*a,n.target.z);return e>=t.switchEnd&&this.angleTo(d)<.05&&!t.pendingThrow&&(t.input.fire=!0,this.throwPlan=null),d}objective(){let t=this.e,e=this.g,n=e.now,s=t.input;if(this.wantsMove=!1,t.frozen||n<this.startDelay){s.f=0,s.s=0;return}let r=e.bomb,o=null,a=.5;if(t.team==="T")if(r.state==="planted")(!this.hold||this.hold.site!==r.site)&&this.pickHold(dl[r.site],r.site),o=this.hold.pos;else if(t.hasBomb){let c=ss[this.site||"A"];if(this.waypoints.length)o=this.waypoints[0];else if(o=c.plant,Math.hypot(t.pos.x-c.plant.x,t.pos.z-c.plant.z)<1.2&&po(t.pos.x,t.pos.z)){s.f=0,s.s=0,s.use=!0,s.crouch=!0;return}}else r.state==="dropped"&&e.bombFetcher===t?(o=r.pos,a=.2):this.waypoints.length?o=this.waypoints[0]:(this.hold||this.pickHold(dl[this.site||"A"],this.site),o=this.hold.pos);else if(r.state==="planted"){let c=Math.hypot(t.pos.x-r.pos.x,t.pos.z-r.pos.z);if(e.defuserBot===t||!e.defuserBot){if(e.defuserBot=t,o=r.pos,a=.4,c<1.1){s.f=0,s.s=0,s.use=!0,s.crouch=!0;return}}else(!this.hold||this.hold.site!==r.site)&&this.pickHold(_r[r.site],r.site),o=this.hold.pos}else r.state==="dropped"&&this.heardBombSite?o=r.pos:(this.hold||this.pickHold(_r[this.site||"A"],this.site),o=this.hold.pos);if(t.team==="T"&&r.state!=="planted"&&e.roundTimeLeft()<35&&this.waypoints.length>1&&(this.waypoints=this.waypoints.slice(-1)),!o){s.f=0,s.s=0;return}let l=Math.hypot(t.pos.x-o.x,t.pos.z-o.z);if(this.waypoints.length&&o===this.waypoints[0]&&l<2.2){this.waypoints.shift(),this.path=null;return}if(this.hold&&o===this.hold.pos&&(l<.6&&(this.holdReached=!0),this.holdReached&&l<1.5)){s.f=0,s.s=0,s.walk=!0;return}if(l<a){s.f=0,s.s=0;return}this.wantsMove=!0,this.navigate(o),this.hold&&o===this.hold.pos&&l<5&&(s.walk=!0)}pickHold(t,e){let n=this.g.entities.filter(a=>a!==this.e&&a.isBot&&a.alive&&a.team===this.e.team&&a.brain.hold),s=new Set(n.map(a=>a.brain.hold.pos)),r=t.filter(a=>!s.has(a[0]));r.length||(r=t);let o=r[Math.floor(Math.random()*r.length)];this.hold={pos:o[0],look:o[1],site:e},this.holdReached=!1,this.path=null}navigate(t){let e=this.e,n=this.g.now;(!this.path||!this.pathGoal||Math.hypot(this.pathGoal.x-t.x,this.pathGoal.z-t.z)>.5||n>this.repathAt)&&(this.path=cf(e.pos.x,e.pos.z,t.x,t.z)||[t],this.pathIdx=0,this.pathGoal={x:t.x,z:t.z},this.repathAt=n+4);let s=this.path[this.pathIdx];for(;s&&Math.hypot(s.x-e.pos.x,s.z-e.pos.z)<.7&&this.pathIdx<this.path.length-1;)s=this.path[++this.pathIdx];if(!s)return;let r=s,o=Math.hypot(s.x-e.pos.x,s.z-e.pos.z),a=this.path[this.pathIdx+1];if(this.speedK=1,a&&o<2.5){let l=s.x-e.pos.x,c=s.z-e.pos.z,h=a.x-s.x,d=a.z-s.z,u=Math.hypot(h,d)||1,f=2.5-o,p={x:s.x+h/u*Math.min(f,u),z:s.z+d/u*Math.min(f,u)};M0(e.pos,p)&&(r=p),(l*h+c*d)/((Math.hypot(l,c)||1)*u)<.3&&(this.speedK=.7)}this.moveToward(r)}moveToward(t){let e=this.e,n=e.input,s=t.x-e.pos.x,r=t.z-e.pos.z,o=Math.hypot(s,r)||1;if(s/=o,r/=o,this.g.now<this.unstickUntil){let p=s;s=s*.3-r*this.strafeDir,r=r*.3+p*this.strafeDir}this.mv||(this.mv={x:s,z:r});let a=Math.min(1,this.dt*7);this.mv.x+=(s-this.mv.x)*a,this.mv.z+=(r-this.mv.z)*a;let l=Math.hypot(this.mv.x,this.mv.z)||1;s=this.mv.x/l,r=this.mv.z/l,this.moveDir={x:s,z:r};let c=this.speedK;this.speedK=1;let h=-Math.sin(e.yaw),d=-Math.cos(e.yaw),u=Math.cos(e.yaw),f=-Math.sin(e.yaw);n.f=(s*h+r*d)*c,n.s=(s*u+r*f)*c}avoidTeammates(){let t=this.e,e=t.input;for(let n of this.g.entities){if(n===t||!n.alive)continue;let s=t.pos.x-n.pos.x,r=t.pos.z-n.pos.z,o=Math.hypot(s,r);if(o<1.1&&o>.001){let a=-Math.sin(t.yaw),l=-Math.cos(t.yaw),c=Math.cos(t.yaw),h=-Math.sin(t.yaw),d=(1.1-o)*1.5;e.f+=(s/o*a+r/o*l)*d,e.s+=(s/o*c+r/o*h)*d}}}};function ai(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new we,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=gf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=gf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function gf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function vo(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,_=a.length;b<_;b++){let M=a[b],R=i.attributes[M];l[M]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let w=i.morphAttributes[M];w&&(c[M]||(c[M]=[]),w.forEach((P,S)=>{let v=new P.array.constructor(P.count*P.itemSize);c[M][S]=new P.constructor(v,P.itemSize,P.normalized)}))}let f=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),g=f*x;for(let b=0;b<r;b++){let _=n?n.getX(b):b,M="";for(let R=0,w=a.length;R<w;R++){let P=a[R],S=i.getAttribute(P),v=S.itemSize;for(let y=0;y<v;y++)M+=`${~~(S[d[y]](_)*x+g)},`}if(M in e)h.push(e[M]);else{for(let R=0,w=a.length;R<w;R++){let P=a[R],S=i.getAttribute(P),v=i.morphAttributes[P],y=S.itemSize,E=l[P],I=c[P];for(let C=0;C<y;C++){let U=d[C],O=u[C];if(E[O](o,S[U](_)),v)for(let B=0,k=v.length;B<k;B++)I[B][O](o,v[B][U](_))}}e[M]=o,h.push(o),o++}}let m=i.clone();for(let b in i.attributes){let _=l[b];if(m.setAttribute(b,new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),b in c)for(let M=0;M<c[b].length;M++){let R=c[b][M];m.morphAttributes[b][M]=new R.constructor(R.array.slice(0,o*R.itemSize),R.itemSize,R.normalized)}}return m.setIndex(h),m}var yo=new T;function jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let c=.5*o/(o+a),h=1-yo.angleTo(i)/l;return Math.sign(yo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var xn=class extends ne{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new T,l=new T,c=new T(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,p=new T,x=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),u[m+0]=jn(p,l,"z","y",r,n),u[m+1]=1-jn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),u[m+0]=1-jn(p,l,"z","y",r,n),u[m+1]=1-jn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),u[m+0]=1-jn(p,l,"x","z",r,t),u[m+1]=jn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),u[m+0]=1-jn(p,l,"x","z",r,t),u[m+1]=1-jn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),u[m+0]=1-jn(p,l,"x","y",r,t),u[m+1]=1-jn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),u[m+0]=jn(p,l,"x","y",r,t),u[m+1]=1-jn(p,l,"y","x",r,e);break}}};function Pe(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function a2(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=(s%e+e)%e,c=(r%e+e)%e,h=(l+1)%e,d=(c+1)%e,u=o*o*(3-2*o),f=a*a*(3-2*a),p=Pe(l,c,n),x=Pe(h,c,n),g=Pe(l,d,n),m=Pe(h,d,n);return p+(x-p)*u+(g-p)*f+(p-x-g+m)*u*f}function Et(i,t,e,n,s,r=.5){let o=0,a=1,l=0,c=e;for(let h=0;h<n;h++)o+=a*a2(i*c,t*c,c,s+h*31),l+=a,a*=r,c*=2;return o/l}function vl(i,t,e,n,s){let r=i*e,o=t*e,a=Math.floor(r),l=Math.floor(o),c=9,h=9,d=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let p=a+f,x=l+u,g=(p%e+e)%e,m=(x%e+e)%e,b=p+.15+.7*Pe(g,m,n),_=x+.15+.7*Pe(g,m,n+7),M=Math.hypot(b-r,_-o);M<c?(h=c,c=M,d=m*e+g):M<h&&(h=M)}return s.f1=c,s.f2=h,s.id=d,s}var Dn=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ce=(i,t,e)=>i+(t-i)*e,Ni=i=>i<0?0:i>1?1:i,De=class{constructor(t,e=t){this.w=t,this.h=e,this.col=new Float32Array(t*e*3),this.hgt=new Float32Array(t*e)}each(t){let{w:e,h:n}=this;for(let s=0;s<n;s++)for(let r=0;r<e;r++)t(r,s,r/e,s/n,s*e+r)}set(t,e,n,s,r){this.col[t*3]=e,this.col[t*3+1]=n,this.col[t*3+2]=s,r!==void 0&&(this.hgt[t]=r)}scratch(t,e,n,s,r,o){let a=t,l=e,c=Pe(t|0,e|0,o)*Math.PI*2;for(let h=0;h<n;h++){c+=(Pe(h,o,3)-.5)*.9,a+=Math.cos(c),l+=Math.sin(c);let d=(Math.round(a)%this.w+this.w)%this.w,f=(Math.round(l)%this.h+this.h)%this.h*this.w+d;this.hgt[f]-=s;for(let p=0;p<3;p++)this.col[f*3+p]*=r}}colorCanvas(){let t=document.createElement("canvas");t.width=this.w,t.height=this.h;let e=t.getContext("2d"),n=e.createImageData(this.w,this.h),s=n.data;for(let r=0,o=this.w*this.h;r<o;r++)s[r*4]=Ni(this.col[r*3])*255,s[r*4+1]=Ni(this.col[r*3+1])*255,s[r*4+2]=Ni(this.col[r*3+2])*255,s[r*4+3]=255;return e.putImageData(n,0,0),t}normalCanvas(t){let{w:e,h:n}=this,s=this.hgt,r=document.createElement("canvas");r.width=e,r.height=n;let o=r.getContext("2d"),a=o.createImageData(e,n),l=a.data;for(let c=0;c<n;c++)for(let h=0;h<e;h++){let d=(h-1+e)%e,u=(h+1)%e,f=(c-1+n)%n,p=(c+1)%n,x=(s[c*e+u]-s[c*e+d])*t,g=(s[p*e+h]-s[f*e+h])*t,m=-x,b=g,_=1,M=Math.hypot(m,b,_),R=(c*e+h)*4;l[R]=(m/M*.5+.5)*255,l[R+1]=(b/M*.5+.5)*255,l[R+2]=(_/M*.5+.5)*255,l[R+3]=255}return o.putImageData(a,0,0),r}textures(t,e){let n=this.colorCanvas();e&&e(n.getContext("2d"),this.w,this.h);let s=new Ne(n);s.colorSpace=Me;let r=new Ne(this.normalCanvas(t)),o=new Ne(this.heightCanvas());for(let a of[s,r,o])a.wrapS=a.wrapT=wn,a.anisotropy=bo,a.generateMipmaps=!0;return{map:s,normalMap:r,heightMap:o}}heightCanvas(){let{w:t,h:e}=this,n=this.hgt,s=1/0,r=-1/0;for(let h=0;h<t*e;h++)n[h]<s&&(s=n[h]),n[h]>r&&(r=n[h]);let o=r>s?255/(r-s):0,a=document.createElement("canvas");a.width=t,a.height=e;let l=a.getContext("2d"),c=l.createImageData(t,e);for(let h=0;h<t*e;h++){let d=(n[h]-s)*o;c.data[h*4]=c.data[h*4+1]=c.data[h*4+2]=d,c.data[h*4+3]=255}return l.putImageData(c,0,0),a}},bo=8;function xf(i){bo=i}var E0=new Map;function de(i,t){return E0.has(i)||E0.set(i,t()),E0.get(i)}var wr=(i=0)=>de("plaster"+i,()=>{let e=new De(1024),n=[[.86,.73,.55],[.84,.76,.62],[.8,.66,.5],[.88,.8,.68],[.92,.9,.85],[.91,.84,.7],[.86,.66,.52],[.93,.83,.71],[.9,.74,.46],[.86,.58,.38],[.92,.84,.64],[.83,.6,.48],[.62,.63,.62],[.55,.6,.64],[.7,.66,.58],[.8,.8,.77]],s=n[i%n.length],r=10+i*100;e.each((o,a,l,c,h)=>{let d=Et(l,c,4,5,r),u=Et(l,c,48,3,r+1),f=Et(l,c,6,4,r+2),p=Et(l,c,3,5,r+3,.55),x=(.84+.26*d)*(.94+.12*u);f>.6&&(x*=1-(f-.6)*.9);let g=s[0]*x,m=s[1]*x,b=s[2]*x,_=.62+.1*u+.08*d,M=i>=12?.8:.7;if(p>M-.015){let R=l*8,w=Math.floor(c*20),P=c*20,S=w%2?.5:0,v=R+S,y=v-Math.floor(v),E=P-w,I=y<.05||y>.95||E<.09||E>.91,C=Pe(Math.floor(v)%8,w%20,r+4),U=Dn(M-.015,M+.01,p),O,B,k,F;if(I)O=.7,B=.65,k=.56,F=.2;else{let tt=.85+.25*C+.1*u;O=.7*tt,B=.5*tt,k=.36*tt,F=.33+.05*u}let X=p<M+.004?.75:1;g=Ce(g,O*X,U),m=Ce(m,B*X,U),b=Ce(b,k*X,U),_=Ce(_,F,U)}e.set(h,g,m,b,_)});for(let o=0;o<9;o++)e.scratch(Pe(o,1,r)*1024,Pe(o,2,r)*1024,60+Pe(o,3,r)*200,.12,.72,r+o);return e.textures(2.2)}),w0=(i=0)=>de("temple"+i,()=>{let e=new De(1024),s=[[.62,.6,.52],[.58,.57,.5],[.66,.62,.52],[.55,.56,.5]][i%4],r=300+i*17;return e.each((o,a,l,c,h)=>{let u=Math.floor(c*6),f=3+u%2,p=u%3*.17,x=(l+p)*f,g=Math.floor(x),m=x-g,b=c*6-u,_=Pe(g%f,u,r),M=Math.min(m*1.6,(1-m)*1.6,b,1-b),R=Et(l,c,10,5,r+1),w=Et(l,c,64,3,r+2),P=Et(l,c,5,4,r+3),S=.82+.22*_+.18*(R-.5)*2*.5,v=s[0]*S,y=s[1]*S,E=s[2]*S,I=.35+.45*Dn(0,.06,M)+.12*R+.05*w;M<.02&&(v*=.45,y*=.47,E*=.42,I=.05);let C=Dn(.5,.85,P+(1-Dn(0,.1,M))*.3+(b>.8?.1:0))*.6;v=Ce(v,.34+.06*w,C),y=Ce(y,.38+.08*w,C),E=Ce(E,.24,C),I=Ce(I,I+.08*w,C),_>.86&&M>.08&&(Math.abs(Math.sin((m*9+b*3)*3.1))<.08||Math.abs(Math.sin(b*14))<.06)&&(v*=.7,y*=.7,E*=.68,I-=.08),e.set(h,v,y,E,I)}),e.textures(2.6)}),T0=i=>de("corr"+i,()=>{let e=new De(512),n=new It().setHex(i,Rn);return e.each((s,r,o,a,l)=>{let c=Math.sin(o*Math.PI*2*24),h=.5+.35*c,d=Et(o,a,8,4,401),u=Et(o,a,14,4,402),f=Et(o*.3,a*6,4,3,403),p=.85+.15*c*.5+.1*(d-.5),x=n.r*p,g=n.g*p,m=n.b*p,b=Dn(.7,.9,u+a*.12)*.7;x=Ce(x,.4,b),g=Ce(g,.24,b),m=Ce(m,.14,b);let _=Dn(.6,.8,f)*.25;x*=1-_,g*=1-_,m*=1-_,e.set(l,x,g,m,h)}),e.textures(2.2)}),A0=()=>de("waterN",()=>{let t=new De(512);t.each((n,s,r,o,a)=>{t.set(a,.5,.5,.5,.5+.35*Et(r,o,8,4,700)+.15*Et(r,o,24,2,701))});let e=t.textures(1.2);return e.normalMap.wrapS=e.normalMap.wrapT=wn,e.normalMap}),vf=()=>de("asphalt",()=>{let t=new De(1024),e={};return t.each((n,s,r,o,a)=>{let l=Et(r,o,96,3,500),c=Et(r,o,6,4,501),h=Pe(n,s,502),d=.34+.07*l+.06*c+(h>.985?.12:0),u=.5+.2*l+(h>.985?.15:0);vl(r,o,5,503,e),e.f2-e.f1<.018&&Et(r,o,9,3,504)>.55&&(d*=.72,u=.3),c>.66&&(d*=.78),t.set(a,d*1.02,d,d*.97,u)}),t.textures(1.6)}),yf=()=>de("jungle",()=>{let t=new De(1024);return t.each((e,n,s,r,o)=>{let a=Et(s,r,6,5,600),l=Et(s,r,48,3,601),c=Et(s,r,90,2,602),h=Dn(.4,.75,a)*.7,d=Ce(.54,.42,h),u=Ce(.46,.48,h),f=Ce(.33,.27,h),p=.88+.2*l,x=Dn(.7,.78,c)*.6;d=Ce(d,.5,x),u=Ce(u,.38,x),f=Ce(f,.2,x),t.set(o,d*p,u*p,f*p,.4+.3*l+x*.2)}),t.textures(2)}),R0=()=>de("stone",()=>{let t=new De(512);return t.each((e,n,s,r,o)=>{let a=Math.floor(r*2),l=a%2?.125:0,c=(s+l)*4,h=Math.floor(c)%4,d=c-Math.floor(c),u=r*2-a,f=Math.min(d,1-d,u*.5,(1-u)*.5),p=Pe(h,a,41),x=Et(s,r,16,4,42),g=Et(s,r,64,2,43),m=.82+.2*p+.12*x,b=.78*m,_=.69*m,M=.56*m,R=.5+.35*Dn(0,.035,f)+.08*x+.04*g;f<.012&&(b*=.55,_*=.52,M*=.5,R=.1),t.set(o,b,_,M,R)}),t.textures(3)}),C0=()=>de("sand",()=>{let t=new De(1024),e={};return t.each((n,s,r,o,a)=>{let l=Et(r,o,4,5,60),c=Et(r,o,64,3,61),h=Et(r,o,12,3,62),d=Math.sin((o*22+r*4+l*3)*Math.PI*2)*.5+.5,u=.86+.2*l+.1*c,f=.86*u,p=.72*u,x=.52*u;if(h>.6){let b=(h-.6)*1.5;f*=1-b*.35,p*=1-b*.38,x*=1-b*.4}let g=.4+.06*d*(1-h)+.08*c;vl(r,o,40,63,e);let m=.12+.12*Pe(e.id,1,64);if(e.f1<m&&Pe(e.id,2,64)>.55){let b=1-e.f1/m,_=.55+.35*Pe(e.id,3,64);f=Ce(f,_*.95,.85),p=Ce(p,_*.9,.85),x=Ce(x,_*.82,.85),g+=.35*Math.sqrt(b)}t.set(a,f,p,x,g)}),t.textures(3.5)}),P0=()=>de("cobbles",()=>{let t=new De(1024),e={};return t.each((n,s,r,o,a)=>{vl(r,o,12,70,e);let l=e.f2-e.f1,c=Pe(e.id,5,71),h=Et(r,o,24,4,72),d=Et(r,o,96,2,73),u,f,p,x;if(l<.07){let g=Et(r,o,40,2,74);u=.62+.1*g,f=.52+.1*g,p=.38+.08*g,x=.15+.1*Dn(0,.07,l)}else{let g=.78+.28*c+.12*h,m=Pe(e.id,6,71);u=(.7+m*.1)*g,f=(.64+m*.05)*g,p=(.56-m*.06)*g,x=.35+.5*Dn(.07,.3,l)+.08*h+.04*d;let b=Dn(.25,.5,l);u*=.94+.1*b,f*=.94+.1*b,p*=.94+.1*b}t.set(a,u,f,p,x)}),t.textures(4)}),I0=()=>de("flag",()=>{let t=new De(512);t.each((e,n,s,r,o)=>{let a=s*3,l=r*3,c=Math.floor(a),h=Math.floor(l),d=a-c,u=l-h,f=Math.min(d,1-d,u,1-u),p=Pe(c,h,80),x=Et(s,r,12,4,81),g=Et(s,r,64,2,82),m=.8+.22*p+.12*x,b=.8*m,_=.74*m,M=.64*m,R=.5+.3*Dn(0,.04,f)+.06*x+.04*g;f<.012&&(b*=.5,_*=.48,M*=.45,R=.1),t.set(o,b,_,M,R)});for(let e=0;e<6;e++)t.scratch(Pe(e,9,83)*512,Pe(e,8,83)*512,80,.15,.75,84+e);return t.textures(3)}),So=()=>de("concrete",()=>{let t=new De(512),e={};return t.each((n,s,r,o,a)=>{let l=Et(r,o,6,5,90),c=Et(r,o,64,2,91),h=Et(r*.5+.1,o,4,4,92),d=.78+.18*l+.08*c;h>.6&&(d*=1-(h-.6)*.8);let u=.5+.08*c;vl(r,o,60,93,e),e.f1<.08&&Pe(e.id,1,94)>.6&&(u-=.25,d*=.8),t.set(a,.62*d,.6*d,.56*d,u)}),t.textures(2)}),Mo=(i=0)=>de("crate"+i,()=>{let e=new De(512),n=[[.66,.48,.29],[.58,.47,.33],[.7,.56,.36]][i%3];return e.each((s,r,o,a,l)=>{let h=o<.1||o>.9||a<.1||a>.9,d=Math.abs(o-a)<.07&&!h,u,f,p,x;h?(u=o<.1||o>1-.1?Math.floor(o*10)+20:Math.floor(a*10)+40,f=o<.1||o>1-.1?o:a,p=o<.1||o>1-.1?a:o,x=1):d?(u=99,f=o-a,p=o+a,x=2):(u=Math.floor(a*6),f=a,p=o,x=3);let g=Pe(u,1,100+i),m=Et(p*.5,f*6+g*3,6,4,101+x)*.6+.4*Math.sin((f*60+Et(p,f,8,3,102)*6)*Math.PI)*.5,b=.8+.25*g+.25*m,_=n[0]*b,M=n[1]*b,R=n[2]*b,w=.55+.1*m;(h||d)&&(w+=.25);let P=a*6-Math.floor(a*6);!h&&!d&&(P<.03||P>.97)&&(_*=.4,M*=.38,R*=.35,w=.2),Math.min(Math.abs(o-.1),Math.abs(o-1+.1),Math.abs(a-.1),Math.abs(a-1+.1))<.006&&(_*=.5,M*=.48,R*=.45,w-=.2);let v=Math.min(o,1-o),y=Math.min(a,1-a);if(v+y<.13){let E=.33+.12*Et(o,a,32,2,103);_=E,M=E*.97,R=E*.95,w=.95,Math.hypot(v-.035,y-.035)<.012&&(_=M=R=.55,w=1.1)}h&&Pe(Math.floor(o*40),Math.floor(a*40),104)>.985&&(_=M=R=.25,w=.95),e.set(l,_,M,R,w)}),e.textures(3,(s,r,o)=>{s.save(),s.globalAlpha=.55,s.fillStyle="#2a1c10",s.font=`bold ${r*.09}px Impact, Arial Black, sans-serif`,s.textAlign="center",s.fillText(["HANDLE WITH CARE","NR. 47-2B","\u25B2 OBEN \u25B2"][i%3],r/2,o*.38),s.restore()})}),D0=()=>de("doorwood",()=>{let t=new De(512);return t.each((e,n,s,r,o)=>{let a=Math.floor(s*7),l=s*7-a,c=Pe(a,3,110),h=Et(s*7,r*.6,4,4,111),d=.75+.3*c+.25*h,u=.55*d,f=.38*d,p=.22*d,x=Et(s,r,5,5,112),g=.5+.08*h;if(x+.12*(Et(s,r,24,2,114)-.5)<.66){let b=.9+.15*Et(s,r,30,2,113);u=.2*b,f=.38*b,p=.42*b,g+=.08}else u=u*.6+.12,f=f*.6+.1,p=p*.6+.09;(l<.04||l>.96)&&(u*=.35,f*=.35,p*=.35,g=.15),(r>.12&&r<.2||r>.8&&r<.88)&&(g+=.2,u*=.9,f*=.9,p*=.9),t.set(o,u,f,p,g)}),t.textures(3)}),Tr=i=>de("metal"+i,()=>{let e=new De(256),n=new It().setHex(i,Rn);e.each((s,r,o,a,l)=>{let c=Et(o,a,8,4,120),h=Et(o,a,6,5,121),d=Et(o*.2,a*3,8,3,122),u=n.r*(.9+.15*c),f=n.g*(.9+.15*c),p=n.b*(.9+.15*c),x=.5+.03*c;if(h>.62){let g=Dn(.62,.72,h);u=Ce(u,.45+.1*c,g),f=Ce(f,.25,g),p=Ce(p,.12,g),x-=.08*g}d>.7&&(u=Ce(u,.5,.5),f=Ce(f,.5,.5),p=Ce(p,.5,.5)),e.set(l,u,f,p,x)});for(let s=0;s<20;s++)e.scratch(Pe(s,4,123)*256,Pe(s,5,123)*256,30,.1,1.3,124+s);return e.textures(2)}),yl=(i,t)=>de("awn"+i+t,()=>{let n=new De(256),s=new It().setStyle(i,Rn),r=new It().setStyle(t,Rn);return n.each((o,a,l,c,h)=>{let d=Math.floor(l*8)%2?s:r,u=.92+.08*((o+a)%2)+.08*Et(l,c,32,2,130),f=.85+.15*Et(l,c,4,4,131);n.set(h,d.r*u*f,d.g*u*f,d.b*u*f,.5+.05*((o+a)%2))}),n.textures(1.5)}),L0=()=>de("burlap",()=>{let t=new De(256);return t.each((e,n,s,r,o)=>{let a=Math.sin(s*Math.PI*128)*Math.sin(r*Math.PI*128),l=Et(s,r,8,4,140),c=.8+.12*a+.2*l;t.set(o,.66*c,.58*c,.42*c,.5+.15*a)}),t.textures(2.5)}),U0=()=>de("bark",()=>{let t=new De(256);return t.each((e,n,s,r,o)=>{let a=Math.abs(Math.sin(r*Math.PI*16+Et(s,r,8,2,150)*2)),l=Et(s,r,16,3,151),c=.6+.3*a+.2*l;t.set(o,.45*c,.36*c,.25*c,a*.6+l*.2)}),t.textures(4)}),Mf=()=>de("palm",()=>{let i=document.createElement("canvas");i.width=512,i.height=128;let t=i.getContext("2d");t.clearRect(0,0,512,128),t.strokeStyle="#5d6a2e",t.lineWidth=5,t.beginPath(),t.moveTo(0,64),t.quadraticCurveTo(256,58,512,64),t.stroke();for(let n=4;n<500;n+=7){let s=58*Math.sin(n/512*Math.PI)+6;for(let r of[-1,1]){let o=70+Math.random()*25,a=26+Math.random()*14;t.strokeStyle=`hsl(${o},45%,${a}%)`,t.lineWidth=3.2,t.beginPath(),t.moveTo(n,64),t.quadraticCurveTo(n+8,64+r*s*.5,n+18,64+r*s),t.stroke()}}let e=new Ne(i);return e.colorSpace=Me,e.anisotropy=bo,e}),N0=()=>de("grass",()=>{let t=new De(512);return t.each((e,n,s,r,o)=>{let a=Et(s,r,6,5,160),l=Et(s,r,64,2,161),c=Et(s,r,160,2,162),h=Dn(.35,.7,a),d=.86+.18*l+.12*(c-.5),u=Ce(.58,.5,h),f=Ce(.5,.52,h),p=Ce(.32,.28,h);t.set(o,u*d,f*d,p*d,.45+.25*l+.15*c)}),t.textures(2)});function Ml(i,t,e,n,s){return .93+.07*(i+t&1)+.06*(Et(e,n,48,2,s)-.5)}var _o=i=>de("camo"+i,()=>{let e=new De(512),n={desert:[[.78,.7,.54],[.64,.55,.4],[.5,.42,.31],[.36,.3,.24]],wood:[[.43,.44,.31],[.32,.31,.21],[.22,.22,.16],[.1,.1,.09]],urban:[[.55,.56,.55],[.4,.41,.41],[.26,.27,.28],[.12,.12,.13]]}[i];return e.each((s,r,o,a,l)=>{let c=n[0];Et(o,a,4,4,170)>.52&&(c=n[1]),Et(o,a,5,4,171)>.58&&(c=n[2]),Et(o,a,9,3,172)>.66&&(c=n[3]);let h=Ml(s,r,o,a,173);e.set(l,c[0]*h,c[1]*h,c[2]*h,.5+.05*(s+r&1))}),e.textures(1.2)}),Eo=(i,t=1)=>de("fab"+i,()=>{let n=new De(256),s=new It().setHex(i,Rn);return n.each((r,o,a,l,c)=>{let h=Ml(r,o,a,l,180)*(.92+.12*Et(a,l,6,3,181)),d=Math.abs(a-.5)<.006?.75:1;n.set(c,s.r*h*d,s.g*h*d,s.b*h*d,.5+.06*(r+o&1)*t)}),n.textures(1.5)}),_f=i=>de("knit"+i,()=>{let e=new De(256),n=new It().setHex(i,Rn);return e.each((s,r,o,a,l)=>{let c=Math.abs(Math.sin(o*Math.PI*48)),h=Math.abs(Math.sin((a*64+Math.floor(o*48)%2*.5)*Math.PI)),d=.75+.25*c*(.7+.3*h);e.set(l,n.r*d+.02,n.g*d+.02,n.b*d+.02,c*.5+h*.2)}),e.textures(3)}),bf=()=>de("shemagh",()=>{let t=new De(256);return t.each((e,n,s,r,o)=>{let a=Math.floor(s*32),l=Math.floor(r*32),c=s*32-a,h=r*32-l,u=(c<.25||h<.25)&&((a+l)%2===0||c<.25&&h<.25),f=Ml(e,n,s,r,190),p=.85+.15*Et(s,r,4,3,191);u?t.set(o,.5*f*p,.15*f*p,.13*f*p,.55):t.set(o,.8*f*p,.76*f*p,.67*f*p,.5)}),t.textures(1.5)}),Sf=i=>de("web"+i,()=>{let e=new De(256),n=new It().setHex(i,Rn);return e.each((s,r,o,a,l)=>{let c=a*8-Math.floor(a*8),h=c>.15&&c<.6,d=h&&Math.floor(o*6+.5)!==Math.floor(o*6+.45),u=Ml(s,r,o,a,200)*(h?1.08:.92);d&&(u*=.5),e.set(l,n.r*u,n.g*u,n.b*u,h?.7:.4)}),e.textures(2.5)}),_l=i=>de("lea"+i,()=>{let e=new De(256),n=new It().setHex(i,Rn);return e.each((s,r,o,a,l)=>{let c=Et(o,a,24,4,210),h=Et(o,a,4,3,211),d=.8+.25*c+.15*h;e.set(l,n.r*d,n.g*d,n.b*d,c)}),e.textures(2)}),Ef=i=>de("skin"+i,()=>{let e=new De(128),n=new It().setHex(i,Rn);return e.each((s,r,o,a,l)=>{let c=Et(o,a,16,3,220),h=.93+.12*c;e.set(l,n.r*h,n.g*h*.98,n.b*h*.97,c*.3)}),e.textures(.8)});function wf(i,t="#141820",e="#e8e8e0"){return de("patch"+i+t,()=>{let n=document.createElement("canvas");n.width=512,n.height=128;let s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,512,128);for(let o=0;o<1500;o++)s.fillStyle=`rgba(255,255,255,${Math.random()*.04})`,s.fillRect(Math.random()*512,Math.random()*128,2,2);s.fillStyle=e,s.font='bold 92px "Arial Black", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,68),s.strokeStyle="rgba(255,255,255,0.15)",s.lineWidth=6,s.strokeRect(5,5,502,118);let r=new Ne(n);return r.colorSpace=Me,r.anisotropy=bo,r})}function Tf(i){return de("site"+i,()=>{let e=document.createElement("canvas");e.width=512,e.height=512;let n=e.getContext("2d");n.font=`bold ${512*.8}px Impact, "Arial Black", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(160,32,22,0.85)",n.fillText(i,512/2,512/2+20),n.globalCompositeOperation="destination-out";for(let r=0;r<2500;r++){n.fillStyle=`rgba(0,0,0,${Math.random()*.6})`;let o=Math.random()*6;n.fillRect(Math.random()*512,Math.random()*512,o,o)}n.globalCompositeOperation="source-over";for(let r=0;r<600;r++)n.fillStyle="rgba(160,32,22,0.3)",n.fillRect(512/2+(Math.random()-.5)*512*.9,512/2+(Math.random()-.5)*512*.9,2,2);let s=new Ne(e);return s.colorSpace=Me,s.anisotropy=bo,s})}function Af(i,t){return de("graf"+i,()=>{let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d");n.font='bold 120px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=10,n.strokeStyle="rgba(20,20,20,0.7)",n.strokeText(i,256,128),n.fillStyle=t,n.fillText(i,256,128),n.globalCompositeOperation="destination-out";for(let r=0;r<1500;r++)n.fillStyle=`rgba(0,0,0,${Math.random()*.5})`,n.fillRect(Math.random()*512,Math.random()*256,3,3);let s=new Ne(e);return s.colorSpace=Me,s})}function Rf(){return de("soft",()=>{let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new Ne(t);return s.colorSpace=Me,s})}function B0(){return de("smoke",()=>{let t=new De(256),e=document.createElement("canvas");e.width=256,e.height=256;let n=e.getContext("2d"),s=n.createImageData(256,256);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=a/256,c=o/256,h=Math.hypot(l-.5,c-.5)*2,d=Et(l,c,4,5,230),u=Ni((1-h)*1.6-.2)*Ni(d*1.8-.35),f=200+55*Et(l,c,8,3,231),p=(o*256+a)*4;s.data[p]=f,s.data[p+1]=f,s.data[p+2]=f,s.data[p+3]=u*255}n.putImageData(s,0,0);let r=new Ne(e);return r.colorSpace=Me,r})}function O0(){return de("flame",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=o/128,l=r/128,c=Math.hypot(a-.5,l-.5)*2,h=Et(a,l,5,4,240),d=Ni((1-c)*1.4)*Ni(h*2-.3),u=(r*128+o)*4;n.data[u]=255,n.data[u+1]=150+105*(1-c),n.data[u+2]=60+120*Ni(1-c*1.5),n.data[u+3]=d*255}e.putImageData(n,0,0);let s=new Ne(t);return s.colorSpace=Me,s})}function bl(){return de("muzzle",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.translate(128/2,128/2);let n=e.createRadialGradient(0,0,0,0,0,128/2);n.addColorStop(0,"rgba(255,250,220,1)"),n.addColorStop(.25,"rgba(255,200,90,0.9)"),n.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=n;for(let r=0;r<7;r++)e.rotate(Math.PI*2/7),e.beginPath(),e.moveTo(0,-6),e.lineTo(128*(.3+Math.random()*.2),0),e.lineTo(0,6),e.fill();e.beginPath(),e.arc(0,0,128*.2,0,Math.PI*2),e.fill();let s=new Ne(t);return s.colorSpace=Me,s})}function Cf(){return de("muzzleSide",()=>{let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(20,64/2,0,20,64/2,256*.9);s.addColorStop(0,"rgba(255,250,220,1)"),s.addColorStop(.3,"rgba(255,190,80,0.8)"),s.addColorStop(1,"rgba(255,120,20,0)"),n.fillStyle=s,n.beginPath(),n.moveTo(0,64/2-10),n.quadraticCurveTo(256*.5,64/2-26,256,64/2),n.quadraticCurveTo(256*.5,64/2+26,0,64/2+10),n.fill();let r=new Ne(e);return r.colorSpace=Me,r})}function Pf(){return de("hole",()=>{let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(5,4,3,1)"),n.addColorStop(.18,"rgba(15,12,9,0.95)"),n.addColorStop(.3,"rgba(60,48,35,0.6)"),n.addColorStop(1,"rgba(60,48,35,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.strokeStyle="rgba(20,15,10,0.6)",e.lineWidth=1;for(let r=0;r<6;r++){let o=Math.random()*6.28;e.beginPath(),e.moveTo(64/2,64/2),e.lineTo(64/2+Math.cos(o)*64*.35,64/2+Math.sin(o)*64*.35),e.stroke()}let s=new Ne(t);return s.colorSpace=Me,s})}function If(){return de("blood",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");for(let s=0;s<26;s++){let r=Math.random()*18+3,o=Math.random()*40,a=Math.random()*6.28;e.fillStyle=`rgba(${90+Math.random()*40},8,8,${.6+Math.random()*.4})`,e.beginPath(),e.arc(128/2+Math.cos(a)*o,128/2+Math.sin(a)*o,r*(1-o/60),0,6.28),e.fill()}let n=new Ne(t);return n.colorSpace=Me,n})}function z0(){return de("scorch",()=>{let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256,l=r/256,c=Math.hypot(a-.5,l-.5)*2,h=Et(a,l,6,4,250),d=Ni((1-c)*1.5-.1)*(.6+.4*h),u=(r*256+o)*4;n.data[u]=15,n.data[u+1]=12,n.data[u+2]=8,n.data[u+3]=d*235}e.putImageData(n,0,0);let s=new Ne(t);return s.colorSpace=Me,s})}async function Df(i){let t=[()=>wr(0),()=>wr(1),()=>wr(2),()=>wr(3),R0,C0,P0,I0,So,()=>Mo(0),()=>Mo(1),()=>Mo(2),D0,()=>Tr(3104138),()=>Tr(9056037),()=>Tr(4086322),()=>Tr(7040882),L0,U0,N0,()=>_o("desert"),()=>_o("wood"),()=>_o("urban"),B0,O0,z0];for(let e=0;e<t.length;e++)t[e](),i&&i((e+1)/t.length),await new Promise(n=>setTimeout(n,0))}var El=null;function l2(){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d"),s=n.createImageData(512,128);for(let o=0;o<128;o++)for(let a=0;a<512;a++){let l=a/512,c=o/128,h=Et(l,c,3,4,401),u=.55+.3*(Math.sin((c*22+h*6+Et(l,c,8,2,402)*1.5)*Math.PI)*.5+.5)+.15*Et(l,c,32,2,403),f=(o*512+a)*4;s.data[f]=96*u+22,s.data[f+1]=58*u+14,s.data[f+2]=34*u+9,s.data[f+3]=255}n.putImageData(s,0,0);let r=new Ne(e);return r.colorSpace=Me,r.wrapS=r.wrapT=wn,r.repeat.set(3,9),r.anisotropy=8,r}function c2(){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<16384;r++){let o=150+Math.random()*90;n.data[r*4]=o,n.data[r*4+1]=o,n.data[r*4+2]=o,n.data[r*4+3]=255}e.putImageData(n,0,0);let s=new Ne(t);return s.wrapS=s.wrapT=wn,s.repeat.set(30,30),s}function h2(){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d"),n=e.createImageData(512,512),s=document.createElement("canvas");s.width=512,s.height=512;let r=s.getContext("2d"),o=r.createImageData(512,512);for(let c=0;c<512;c++)for(let h=0;h<512;h++){let d=h/512,u=c/512,f=Et(d,u,6,4,501),p=Et(d,u,3,3,502),x=200+(f-.5)*30,g=160+(f-.5)*60,m=Et(d,u,4,3,503);m>.62&&(x+=(m-.62)*140,g-=(m-.62)*260),p>.6&&(x-=(p-.6)*160,g+=(p-.6)*200);let b=(c*512+h)*4;n.data[b]=n.data[b+1]=n.data[b+2]=Math.max(0,Math.min(255,x)),n.data[b+3]=255,o.data[b]=o.data[b+1]=o.data[b+2]=Math.max(20,Math.min(255,g)),o.data[b+3]=255}e.putImageData(n,0,0),r.putImageData(o,0,0);for(let[c,h]of[[e,"rgba(255,255,255,0.55)"],[r,"rgba(40,40,40,0.6)"]]){c.strokeStyle=h,c.lineWidth=.7;let d=7,u=()=>(d=d*16807%2147483647,d/2147483647);for(let f=0;f<260;f++){let p=u()*512,x=u()*512,g=u()*6.28,m=4+u()*30;c.beginPath(),c.moveTo(p,x),c.lineTo(p+Math.cos(g)*m,x+Math.sin(g)*m),c.stroke()}}let a=new Ne(t),l=new Ne(s);a.colorSpace=Me;for(let c of[a,l])c.wrapS=c.wrapT=wn,c.repeat.set(7,7),c.anisotropy=8;return{map:a,rmap:l}}function Ff(){if(El)return El;let i=c2(),t=h2(),e=n=>(n.roughnessMap===i&&(n.map=t.map,n.roughnessMap=t.rmap,n.color=new It(n.color).multiplyScalar(1.3),n.roughness=Math.min(1,n.roughness/.63)),new te(n));return El={steel:e({color:3948356,metalness:.8,roughness:.38,roughnessMap:i}),parker:e({color:4539967,metalness:.6,roughness:.55,roughnessMap:i}),blued:e({color:2764342,metalness:.85,roughness:.32,roughnessMap:i}),poly:e({color:2302757,metalness:0,roughness:.6,roughnessMap:i}),polyLight:e({color:2895151,metalness:.05,roughness:.55,roughnessMap:i}),olive:e({color:5002808,metalness:0,roughness:.6,roughnessMap:i}),green:e({color:3820084,metalness:.05,roughness:.5,roughnessMap:i}),tan:e({color:9140824,metalness:0,roughness:.62,roughnessMap:i}),wood:e({map:l2(),metalness:0,roughness:.48}),chrome:e({color:10330278,metalness:1,roughness:.32,envMapIntensity:.45}),alloy:e({color:9343382,metalness:.9,roughness:.35}),blade:e({color:11580600,metalness:1,roughness:.24}),brass:e({color:12619840,metalness:1,roughness:.28}),copper:e({color:11561530,metalness:1,roughness:.35}),rubber:e({color:1118482,metalness:0,roughness:.92}),lens:e({color:661536,metalness:.9,roughness:.04,emissive:332314}),redDot:e({color:16719904,emissive:16719904,emissiveIntensity:2}),nadeOlive:e({color:4871472,metalness:.2,roughness:.55}),nadeGrey:e({color:9344150,metalness:.6,roughness:.38}),nadeSmoke:e({color:5002592,metalness:.3,roughness:.5}),nadeBand:e({color:14206026,roughness:.6}),nadeBandW:e({color:14606046,roughness:.6}),c4:e({color:13616804,roughness:.85}),c4tape:e({color:3093560,roughness:.55}),pcb:e({color:2052400,roughness:.5}),lcd:e({color:8454e3,emissive:5308224,emissiveIntensity:1.2}),wireR:e({color:11542560,roughness:.5}),wireB:e({color:2113712,roughness:.5}),wireY:e({color:12628e3,roughness:.5})},El}var wo=class{constructor(){this.root=new he,this.cur=this.root,this.M=Ff()}into(t){return this.cur=t||this.root,this}sub(t){let e=new he;return e.name=t,this.root.add(e),e}add(t,e,n=0,s=0,r=0,o=0,a=0,l=0){let c=new jt(t,typeof e=="string"?this.M[e]:e);return c.position.set(n,s,r),c.rotation.set(o,a,l),c.userData.part=!0,this.cur.add(c),c}ext(t,e,n,s=0,r=.0018,o=null){let a=new ro;a.moveTo(t[0][0],t[0][1]);for(let h=1;h<t.length;h++)a.lineTo(t[h][0],t[h][1]);if(a.closePath(),o)for(let h of o){let d=new dr;d.moveTo(h[0][0],h[0][1]);for(let u=1;u<h.length;u++)d.lineTo(h[u][0],h[u][1]);d.closePath(),a.holes.push(d)}let l=Math.max(5e-4,e-r*2),c=new Ka(a,{depth:l,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:4});return c.translate(0,0,-l/2),c.rotateY(Math.PI/2),this.add(c,n,s)}tube(t,e,n,s,r,o=0,a=16,l=t){let c=new ue(l,t,Math.abs(n-e),a);return c.rotateX(-Math.PI/2),this.add(c,r,o,s,-(e+n)/2)}lathe(t,e,n,s=0,r=20){let o=t.map(([l,c])=>new Z(c,l)),a=new xi(o,r);return a.rotateX(-Math.PI/2),this.add(a,n,s,e,0)}box(t,e,n,s,r,o,a=0,l=.003,c=0){let h=new xn(n,e,t,2,Math.min(l,n/2-1e-4,e/2-1e-4,t/2-1e-4));return this.add(h,o,a,r,-s,c)}rail(t,e,n,s="parker",r=.021){this.box(e-t,.006,r,(t+e)/2,n+.003,s,0,.001);let o=Math.floor((e-t)/.01),a=[];for(let l=0;l<o;l++){let c=new ne(r+.003,.004,.005);c.translate(0,n+.008,-(t+.005+l*.01)),a.push(c)}this.add(ai(a),s)}curvedMag(t,e,n,s,r,o,a,l=0,c=!0){let d=[],u=[],f=t,p=l,x=e/10;for(let b=0;b<=10;b++){let _=b/10,M=r*_,R=n+(s-n)*_,w=Math.cos(M),P=Math.sin(M);d.push([f+w*R/2,p+P*R/2]),u.push([f-w*R/2,p-P*R/2]),f+=Math.sin(M)*x,p-=Math.cos(M)*x}let g=d.concat(u.reverse()),m=this.ext(g,o,a,0,.002);if(c){let b=t,_=l;for(let M=0;M<10;M++){let R=r*(M/10);b+=Math.sin(R)*x,_-=Math.cos(R)*x,M%3===1&&this.box(.008,.008,o+.003,b-Math.cos(R)*n*.15,_,a,0,.002,R)}}return m}scope(t,e,n,s=.0145,r=.024,o=.02,a="blued"){let l=e-t;this.lathe([[t,0],[t,o*.82],[t+.005,o],[t+l*.16,o],[t+l*.24,s],[t+l*.68,s],[t+l*.8,r],[e,r],[e,r*.85],[e-.004,0]],n,a,0,24),this.box(.03,.02,.022,t+l*.46,n+s+.006,a,0,.004),this.tube(.009,t+l*.42,t+l*.5,n,a,s+.006,12);let c=this.add(new es(r*.82,24),"lens",0,n,-(e+5e-4));c.rotation.y=Math.PI,this.add(new es(o*.75,24),"lens",0,n,-(t-5e-4))}ring(t,e,n,s="parker",r=.03){this.tube(n+.004,t-.006,t+.006,e,s,0,16),this.box(.012,r,.012,t,e-n-r/2+.004,s,0,.002)}sights(t,e,n,s="parker"){this.box(.012,.012,.016,t,n+.006,s,0,.002),this.box(.004,.014,.003,e,n+.007,s,0,.001)}done(t){return Object.assign(this.root.userData,t),this.root}},ht=(i,t,e=0)=>new T(e,t,-i);function As(i,t){let{L:e=.19,H:n=.033,sl:s="blued",fr:r="poly",w:o=.026,sil:a=!1,chunky:l=!1,gripMat:c=r}=t,h=-.045,d=h+e,u=.014;i.ext([[h,u],[d-.004,u],[d,u+.008],[d,u+n-.006],[d-.01,u+n],[h+.004,u+n],[h,u+n-.006]],o,s,0,.002);for(let g=0;g<7;g++)i.box(.0025,n*.7,o+.0012,h+.008+g*.006,u+n*.5,s,0,8e-4);i.box(.028,.008,.002,h+e*.5,u+n-.008,"steel",o/2+5e-4,.001),i.sights(h+.01,d-.012,u+n),i.tube(.0068,d-.01,d+.002,u+n*.6,"steel",0,12);let f=u-.002;i.ext([[h+.01,f+.004],[d-.006,f+.004],[d-.006,f-.01],[h+.075,f-.012],[h+.07,f-.03],[h+.04,f-.033],[h+.036,f-.012],[h+.01,f-.01]],o*.92,r,0,.0015,[[[h+.043,f-.011],[h+.068,f-.011],[h+.065,f-.028],[h+.045,f-.029]]]),i.box(.004,.016,.006,h+.055,f-.017,"steel",0,.001,-.3);let p=l?.11:.1;i.ext([[h+.038,f-.005],[h+.03,f-p*.95],[h+.026,f-p],[h-.012,f-p],[h-.014,f-p*.9],[h+0,f-.004],[h-.004,f+.002]],o*1.08,c,0,.003);for(let g=0;g<6;g++)i.box(.03,.0025,o*1.08+.002,h+.014-g*.0028,f-.025-g*.012,c,0,.001,-.2);i.box(.04,.006,o*1.1,h+.007,f-p-.002,"steel",0,.002,-.2),i.box(.012,.006,.004,h+.06,u-.001,"steel",-o/2-.001,.001),t.hammer&&i.box(.008,.014,.008,h-.002,u+n*.4,"steel",0,.002,.5);let x=d+.002;return a&&(i.lathe([[x,0],[x,.014],[x+.004,.016],[x+.13,.016],[x+.134,.012],[x+.134,0]],u+n*.6,"poly"),x+=.134),i.done({grip:ht(h+.012,f-.045),fore:ht(h+.008,f-.06,-.012),muzzle:ht(x+.01,u+n*.6),eject:ht(h+e*.5,u+n,.01),gripAngle:.3,foreKind:"pistol",type:"pistol",slide:null})}function u2(i){let o=i.sub("slide");i.into(o),i.ext([[-.05,.016],[-.05+.25,.016],[-.05+.25,.016+.04-.004],[-.05+.25-.012,.016+.04],[-.05+.01,.016+.04],[-.05,.016+.04-.01]],.032,"blued",0,.002),i.box(.25*.8,.006,.012,-.05+.25*.55,.016+.04+.002,"blued",0,.001);for(let l=0;l<6;l++)i.box(.003,.04*.6,.032+.0012,-.05+.008+l*.007,.016+.04*.5,"blued",0,.001);i.box(.04,.003,.032+.002,-.05+.25*.62,.016+.012,"alloy",0,.001),i.into(),i.tube(.0085,-.05+.25,-.05+.25+.003,.016+.04*.62,"steel",0,12),i.sights(-.05+.012,-.05+.25-.01,.016+.04+.004);let a=.016-.002;i.ext([[-.05+.012,a+.004],[-.05+.25-.02,a+.004],[-.05+.25-.02,a-.012],[-.05+.09,a-.013],[-.05+.084,a-.036],[-.05+.05,a-.04],[-.05+.045,a-.012],[-.05+.01,a-.01]],.032*.9,"parker",0,.0015,[[[-.05+.053,a-.012],[-.05+.082,a-.012],[-.05+.078,a-.033],[-.05+.055,a-.035]]]),i.box(.005,.018,.006,-.05+.066,a-.02,"steel",0,.001,-.3),i.ext([[-.05+.047,a-.005],[-.05+.038,a-.11],[-.05-.012,a-.112],[-.05-.015,a-.1],[-.05+0,a-.004]],.032*1.12,"rubber",0,.004);for(let l=0;l<7;l++)i.box(.036,.003,.032*1.12+.002,-.05+.016-l*.0027,a-.022-l*.012,"rubber",0,.001,-.18);return i.box(.008,.016,.01,-.05-.002,.016+.04*.4,"steel",0,.002,.5),i.done({grip:ht(-.05+.016,a-.047),fore:ht(-.05+.01,a-.065,-.014),muzzle:ht(-.05+.25+.012,.016+.04*.62),eject:ht(-.05+.25*.5,.016+.04,.012),gripAngle:.25,foreKind:"pistol",type:"pistol"})}function d2(i,t,e=!1){i.ext([[-.12,0],[.2,0],[.2,.05],[.17,.062],[-.08,.064],[-.12,.05]],.034,"parker",0,.002),i.ext([[-.11,.052],[.165,.058],[.165,.07],[-.06,.074],[-.11,.066]],.03,"parker",0,.003),i.box(.12,.012,.002,.04,.048,"steel",.0175,.001),i.box(.09,.012,.004,0,.034,"steel",.0185,.002);for(let s=0;s<4;s++)i.box(.004,.003,.0362,-.09+s*.006,.006,"steel",0,.001);if(i.ext([[0,.002],[.075,.002],[.075,-.004],[.065,-.03],[0,-.03],[0,-.025],[.06,-.025],[.068,-.004],[0,-.004]],.008,"steel",0,.001),i.box(.006,.02,.006,.04,-.012,"steel",0,.001,-.25),i.ext([[-.04,0],[0,0],[-.025,-.1],[-.04,-.105],[-.065,-.1]],.03,t?"wood":"polyLight",0,.004),i.box(.05,.012,.026,.2,.07,"parker",0,.002),i.box(.012,.012,.016,.2,.082,"parker",0,.002),e){i.ext([[.19,-.002],[.42,.004],[.42,.05],[.19,.055]],.042,"polyLight",0,.006);for(let s=0;s<7;s++)i.box(.012,.008,.002,.23+s*.026,.03,"poly",.0215,.001)}else{i.ext([[.19,-.005],[.4,.002],[.41,.012],[.41,.042],[.19,.05]],.046,t?"wood":"polyLight",0,.006),i.ext([[.22,.056],[.38,.058],[.385,.072],[.22,.078]],.03,t?"wood":"polyLight",0,.006);for(let s=0;s<3;s++)i.box(.016,.01,.002,.25+s*.05,.065,"parker",.0155,.002)}i.tube(.0085,.38,.47,.068,"steel",0,12),i.box(.035,.035,.022,.46,.058,"parker",0,.004),i.tube(.0105,.19,.6,.045,"steel",0,16),i.box(.015,.03,.016,.57,.062,"parker",0,.003),i.box(.004,.022,.003,.57,.082,"parker",0,.001),i.lathe([[.6,0],[.6,.012],[.65,.012],[.655,.009],[.655,0]],.045,"steel",0,14),i.box(.015,.004,.026,.63,.05,"steel",0,.001);let n=i.sub("bolt");i.into(n),i.box(.012,.012,.022,.13,.052,"steel",.025,.004),i.box(.08,.006,.004,.09,.052,"steel",.017,.001),i.into()}function Lf(i,t=!1){d2(i,!t,t);let e=i.sub("mag");return i.into(e),i.curvedMag(.125,.2,.058,.05,.62,.026,t?"poly":"copper"),i.into(),t?(i.ext([[-.12,.05],[-.36,.045],[-.38,.032],[-.38,-.012],[-.36,-.02],[-.34,.02],[-.14,.012],[-.12,0]],.012,"steel",0,.003),i.box(.02,.07,.034,-.37,.016,"rubber",0,.006),i.box(.03,.04,.012,.2,.09,"parker",0,.003)):(i.ext([[-.12,.054],[-.42,.03],[-.425,.03],[-.425,-.085],[-.41,-.09],[-.12,-0],[-.12,.04]],.036,"wood",0,.005),i.box(.006,.12,.04,-.43,-.028,"steel",0,.002)),i.done({grip:ht(-.03,-.045),fore:ht(.31,0),muzzle:ht(.66,.045),eject:ht(.04,.055,.02),magPos:ht(.17,-.12),gripAngle:.35,foreKind:"under",type:"rifle"})}function f2(i,t="parker"){i.ext([[-.1,0],[.11,0],[.12,-.01],[.17,-.01],[.17,.034],[-.1,.034]],.026,t,0,.002),i.ext([[.1,0],[.17,0],[.17,-.03],[.1,-.03]],.03,t,0,.002),i.ext([[-.1,.034],[.2,.034],[.2,.068],[-.1,.068]],.028,t,0,.002),i.rail(-.08,.19,.068,t),i.box(.07,.016,.002,.04,.05,"steel",.0145,.001),i.box(.018,.014,.012,-.03,.05,"steel",.017,.003),i.box(.012,.01,.004,0,.026,"steel",-.015,.002),i.ext([[0,0],[.08,0],[.08,-.006],[.072,-.03],[0,-.03],[0,-.025],[.066,-.025],[.074,-.006],[0,-.006]],.008,t,0,.001),i.box(.006,.02,.006,.04,-.012,"steel",0,.001,-.25),i.ext([[-.035,0],[0,0],[-.022,-.095],[-.035,-.1],[-.06,-.095]],.03,"poly",0,.004);for(let n=0;n<4;n++)i.box(.006,.004,.031,-.004-n*.006,-.02-n*.02,"poly",0,.001,-.25);let e=i.sub("bolt");i.into(e),i.box(.02,.008,.03,-.1,.064,t,0,.002),i.into()}function p2(i,t){f2(i),i.ext([[.2,.012],[.44,.014],[.44,.066],[.2,.068]],.04,"poly",0,.008),i.rail(.2,.44,.068);for(let s=0;s<6;s++)i.box(.022,.012,.002,.23+s*.035,.04,"polyLight",.0205,.003);i.tube(.0095,.44,.54,.045,"steel",0,16),i.box(.022,.05,.018,.5,.062,"parker",0,.003),i.box(.012,.04,.004,.5,.09,"parker",0,.001),i.box(.03,.02,.016,-.065,.08,"parker",0,.003);let e;if(t)i.lathe([[.54,0],[.54,.016],[.545,.0175],[.7,.0175],[.705,.014],[.705,0]],.045,"poly",0,20),e=.71;else{i.lathe([[.54,0],[.54,.011],[.585,.011],[.59,.008],[.59,0]],.045,"steel",0,12);for(let s=0;s<3;s++)i.box(.012,.003,.024,.565,.045+(s-1)*.006,"steel",0,.001);e=.6}let n=i.sub("mag");return i.into(n),i.curvedMag(.135,.17,.062,.058,.25,.022,"alloy",-.02),i.into(),i.tube(.014,-.1,-.27,.042,"poly",0,14),i.ext([[-.2,.062],[-.34,.058],[-.35,.05],[-.35,-.03],[-.33,-.035],[-.2,.012]],.036,"poly",0,.006),i.box(.012,.1,.038,-.35,.012,"rubber",0,.004),i.done({grip:ht(-.03,-.045),fore:ht(.32,.01),muzzle:ht(e,.045),eject:ht(.04,.05,.018),magPos:ht(.18,-.14),gripAngle:.35,foreKind:"under",type:"rifle"})}function m2(i){i.ext([[-.12,-.002],[.2,-.002],[.2,.07],[-.12,.07]],.034,"poly",0,.004),i.ext([[0,-.002],[.08,-.002],[.075,-.03],[0,-.03]],.008,"poly",0,.001,[[[.006,-.008],[.068,-.008],[.064,-.024],[.006,-.024]]]),i.ext([[-.035,0],[0,0],[-.022,-.1],[-.06,-.1]],.032,"poly",0,.004),i.ext([[.2,.004],[.36,.01],[.36,.06],[.2,.066]],.044,"polyLight",0,.008);for(let n=0;n<5;n++)i.box(.016,.03,.002,.22+n*.028,.035,"poly",.0225,.003);i.tube(.0095,.36,.48,.045,"steel",0,14),i.lathe([[.48,0],[.48,.012],[.52,.012],[.525,0]],.045,"steel",0,12),i.rail(-.08,.16,.07),i.ring(-.04,.105,.016),i.ring(.08,.105,.016),i.scope(-.09,.14,.105,.016,.022,.02);let t=i.sub("mag");i.into(t),i.curvedMag(.13,.17,.06,.055,.3,.024,"tan"),i.into(),i.ext([[-.12,.06],[-.35,.05],[-.36,.035],[-.36,-.04],[-.345,-.045],[-.3,0],[-.14,.01],[-.12,0]],.032,"poly",0,.005,[[[-.17,.04],[-.3,.035],[-.29,.012],[-.17,.02]]]);let e=i.sub("bolt");return i.into(e),i.box(.014,.012,.028,.12,.05,"steel",.028,.004),i.into(),i.done({grip:ht(-.03,-.045),fore:ht(.28,.005),muzzle:ht(.53,.045),eject:ht(.04,.05,.02),magPos:ht(.17,-.12),gripAngle:.35,foreKind:"under",type:"rifle",scopeY:.105})}function Uf(i,t){let e=t?"olive":"parker";i.ext([[-.14,0],[.24,0],[.24,.066],[-.14,.066]],.034,e,0,.003);for(let r=0;r<2;r++)i.box(.34,.004,.002,.05,.02+r*.03,"steel",.0172,.001);i.ext([[0,0],[.08,0],[.075,-.03],[0,-.03]],.008,e,0,.001,[[[.006,-.006],[.068,-.006],[.064,-.024],[.006,-.024]]]),i.ext([[-.035,0],[0,0],[-.022,-.1],[-.06,-.1]],.032,t?"olive":"poly",0,.004),i.ext([[.24,.004],[.48,.012],[.48,.058],[.24,.066]],.048,t?"olive":"poly",0,.01);for(let r=0;r<8;r++)i.box(.01,.022,.002,.26+r*.026,.035,"poly",.0245,.003);i.tube(.011,.48,.72,.045,"steel",0,16),i.lathe([[.72,0],[.72,.014],[.78,.014],[.785,0]],.045,"steel",0,14);for(let r=0;r<4;r++)i.box(.03,.003,.03,.75,.035+r*.006,"steel",0,.001);i.box(.18,.008,.006,.6,.025,"steel",.012,.002),i.box(.18,.008,.006,.6,.025,"steel",-.012,.002),i.rail(-.1,.18,.066),i.ring(-.06,.108,.017),i.ring(.1,.108,.017),i.scope(-.11,.18,.108,.0165,.027,.021);let n=i.sub("mag");i.into(n),t?i.curvedMag(.15,.13,.06,.056,.2,.024,"tan"):i.curvedMag(.15,.1,.06,.058,.05,.026,"parker",0,!1),i.into(),i.ext([[-.14,.066],[-.24,.09],[-.4,.088],[-.43,.07],[-.43,-.06],[-.41,-.07],[-.36,-.03],[-.25,-.03],[-.2,0],[-.14,0]],.038,t?"olive":"poly",0,.006,[[[-.25,-.018],[-.34,-.018],[-.36,-.002],[-.3,.02],[-.25,.02]]]),i.box(.012,.14,.04,-.435,.01,"rubber",0,.004);let s=i.sub("bolt");return i.into(s),i.box(.016,.014,.03,.2,.055,"steel",-.03,.005),i.into(),i.done({grip:ht(-.03,-.045),fore:ht(.35,.005),muzzle:ht(.79,.045),eject:ht(.05,.05,.02),magPos:ht(.19,-.11),gripAngle:.35,foreKind:"under",type:"sniper",scopeY:.108})}function Nf(i,t){let e=t?"green":"poly";t?(i.ext([[.36,0],[.36,.04],[-.12,.045],[-.2,.08],[-.44,.08],[-.47,.06],[-.47,-.08],[-.44,-.09],[-.36,-.03],[-.16,-.03],[-.1,-.11],[-.05,-.11],[-.06,-.03],[-0,-.01],[.08,-.015],[.08,-.002]],.05,e,0,.008,[[[-.2,-.015],[-.34,-.015],[-.38,.02],[-.36,.05],[-.2,.05]],[[-.04,-.015],[-.085,-.02],[-.07,-.085],[-.055,-.085]]]),i.box(.014,.17,.05,-.475,-.005,"rubber",0,.004)):(i.ext([[.4,.004],[.4,.035],[-.1,.042],[-.18,.05],[-.42,.045],[-.43,.035],[-.43,-.07],[-.41,-.075],[-.12,-.02],[-.07,-.08],[-.04,-.085],[-.04,-.02],[.08,-.01],[.08,.004]],.04,e,0,.007),i.box(.012,.12,.04,-.435,-.015,"rubber",0,.004)),i.ext([[0,-.005],[.07,-.005],[.065,-.032],[.005,-.032]],.008,"steel",0,.001,[[[.008,-.009],[.06,-.009],[.057,-.027],[.009,-.027]]]),i.box(.005,.02,.006,.035,-.015,"steel",0,.001,-.25),i.tube(.016,-.1,.18,.05,"blued",0,18);let n=t?.74:.68;if(i.lathe([[.18,0],[.18,.013],[.3,.011],[n,.0085],[n,0]],.05,"blued",0,16),t){i.lathe([[n,0],[n,.014],[n+.06,.014],[n+.065,0]],.05,"blued",0,16);for(let o=0;o<3;o++)i.box(.008,.003,.03,n+.015+o*.016,.05,"steel",0,.001)}i.ring(-.05,.1,.019,"blued",.035),i.ring(.11,.1,.019,"blued",.035),i.scope(-.12,t?.24:.2,.1,.017,t?.03:.025,.022);let s=i.sub("mag");i.into(s),i.box(.07,.03,.03,.12,-.01,"steel",0,.003),i.into();let r=i.sub("bolt");return i.into(r),r.position.set(.016,.05,.05),i.add(new ue(.004,.004,.06,8),"steel",.03,-.02,0,0,0,Math.PI/2+.5),i.add(new Ae(.009,10,8),"steel",.056,-.034,0),i.into(),i.done({grip:ht(-.07,-.05),fore:ht(.24,-.005),muzzle:ht(n+(t?.07:.01),.05),eject:ht(.06,.06,.02),magPos:ht(.12,-.1),gripAngle:.45,foreKind:"under",type:"sniper",scopeY:.1,boltAction:!0})}function g2(i){i.ext([[-.32,-.02],[-.32,.06],[.24,.066],[.3,.05],[.3,0],[.1,-.015],[.08,-.02]],.044,"polyLight",0,.008),i.ext([[-.24,.062],[-.22,.12],[.18,.12],[.22,.066],[.17,.066],[.15,.1],[-.19,.1],[-.2,.064]],.018,"poly",0,.004),i.ext([[0,-.012],[.08,-.018],[.075,-.045],[0,-.045]],.008,"poly",0,.001,[[[.008,-.018],[.068,-.022],[.065,-.04],[.008,-.04]]]),i.ext([[-.035,-.01],[0,-.01],[-.022,-.11],[-.06,-.11]],.032,"poly",0,.004),i.tube(.01,.3,.46,.035,"steel",0,14),i.lathe([[.46,0],[.46,.012],[.5,.012],[.505,0]],.035,"steel",0,12),i.box(.12,.006,.006,.32,.03,"steel",.012,.002),i.box(.12,.006,.006,.32,.03,"steel",-.012,.002),i.box(.06,.012,.06,-.3,-.04,"rubber",0,.004);let t=i.sub("mag");i.into(t),i.curvedMag(-.16,.12,.06,.058,.1,.022,"alloy",-.015),i.into();let e=i.sub("bolt");return i.into(e),i.box(.03,.012,.012,.13,.11,"steel",0,.003),i.into(),i.done({grip:ht(-.03,-.055),fore:ht(.2,-.01),muzzle:ht(.51,.035),eject:ht(-.15,.04,.025),magPos:ht(-.12,-.12),gripAngle:.35,foreKind:"under",type:"rifle",sightY:.125})}function x2(i){i.ext([[-.36,-.035],[-.36,.05],[-.1,.06],[.14,.06],[.16,.045],[.16,-.005],[.1,-.012],[.03,-.012],[.02,-.09],[-.03,-.11],[-.09,-.11],[-.07,-.02],[-.1,-.035]],.05,"olive",0,.01,[[[0,-.012],[-.06,-.012],[-.075,-.095],[-.035,-.095],[.005,-.075]]]),i.box(.012,.09,.05,-.365,.005,"rubber",0,.004),i.tube(.011,.16,.42,.03,"steel",0,14),i.lathe([[.42,0],[.42,.013],[.47,.013],[.475,0]],.03,"steel",0,12),i.ext([[.2,.02],[.24,.02],[.235,-.07],[.205,-.07]],.028,"olive",0,.006),i.box(.05,.02,.04,.22,.02,"olive",0,.006),i.ext([[-.14,.06],[-.12,.085],[.06,.085],[.09,.06]],.028,"olive",0,.004),i.scope(-.16,.1,.1,.016,.022,.02,"olive");let t=i.sub("mag");i.into(t),i.curvedMag(-.2,.13,.058,.055,.2,.024,i.M.lens,-.02),i.into();let e=i.sub("bolt");return i.into(e),i.box(.012,.012,.01,0,.04,"steel",-.03,.003),i.into(),i.done({grip:ht(-.035,-.05),fore:ht(.22,-.035),muzzle:ht(.48,.03),eject:ht(-.25,.03,.03),magPos:ht(-.18,-.13),gripAngle:.3,foreKind:"vertical",type:"rifle",scopeY:.1})}function v2(i){i.ext([[-.12,-.02],[.24,-.02],[.24,.07],[-.12,.07]],.05,"parker",0,.004),i.ext([[-.11,.07],[.16,.07],[.15,.09],[-.1,.092]],.048,"parker",0,.004),i.rail(-.08,.14,.092),i.ext([[0,-.02],[.08,-.02],[.075,-.05],[0,-.05]],.01,"parker",0,.001,[[[.008,-.026],[.068,-.026],[.064,-.044],[.008,-.044]]]),i.ext([[-.035,-.02],[0,-.02],[-.022,-.12],[-.06,-.12]],.034,"poly",0,.004),i.ext([[.24,-.005],[.46,0],[.46,.05],[.24,.055]],.06,"poly",0,.01);for(let s=0;s<6;s++)i.box(.016,.03,.003,.27+s*.032,.025,"polyLight",.03,.004);i.tube(.012,.46,.78,.04,"steel",0,16),i.tube(.008,.46,.62,.018,"steel",0,10),i.lathe([[.78,0],[.78,.014],[.83,.014],[.835,0]],.04,"steel",0,14),i.box(.04,.05,.03,.66,.07,"parker",0,.004),i.box(.02,.012,.012,.25,.1,"steel",0,.003),i.box(.2,.01,.008,.66,0,"steel",.014,.002),i.box(.2,.01,.008,.66,0,"steel",-.014,.002),i.ext([[.36,.06],[.37,.13],[.44,.13],[.45,.06]],.014,"poly",0,.003,[[[.38,.07],[.385,.115],[.425,.115],[.43,.07]]]);let t=i.sub("mag");i.into(t),i.box(.11,.11,.09,.1,-.08,"olive",-.01,.01),i.box(.05,.012,.01,.1,-.06,"tan",-.056,.002);let e=[];for(let s=0;s<6;s++){let r=new ue(.0035,.0035,.03,6);r.rotateZ(Math.PI/2),r.translate(-.035+s*.002,-.02+s*.008,-(.08+s*.008)),e.push(r)}i.add(ai(e),"brass"),i.into(),i.ext([[-.12,.06],[-.4,.04],[-.41,.03],[-.41,-.06],[-.39,-.07],[-.12,-.02]],.044,"poly",0,.006);let n=i.sub("bolt");return i.into(n),i.box(.02,.014,.03,.16,.04,"steel",.036,.004),i.into(),i.done({grip:ht(-.03,-.065),fore:ht(.34,-.005),muzzle:ht(.84,.04),eject:ht(.05,0,.03),magPos:ht(.1,-.15),gripAngle:.35,foreKind:"under",type:"mg"})}function y2(i){i.ext([[-.12,0],[.18,0],[.2,.018],[.2,.05],[-.12,.058]],.034,"parker",0,.004),i.box(.3,.008,.002,.03,.04,"steel",.0172,.001),i.box(.12,.01,.024,0,.065,"parker",0,.003),i.tube(.012,-.08,-.06,.07,"parker",0,14),i.ext([[0,0],[.07,0],[.065,-.025],[0,-.025]],.008,"poly",0,.001,[[[.006,-.005],[.06,-.005],[.057,-.02],[.006,-.02]]]),i.ext([[-.04,0],[0,0],[-.025,-.095],[-.065,-.095]],.032,"poly",0,.005),i.ext([[.2,.002],[.36,.01],[.37,.022],[.37,.046],[.2,.05]],.044,"poly",0,.012),i.tube(.008,.37,.41,.035,"steel",0,12),i.lathe([[.41,0],[.41,.011],[.43,.011],[.43,0]],.035,"steel",0,12),i.ring(.39,.06,.012,"parker",.02);let t=i.sub("mag");i.into(t),i.curvedMag(.11,.17,.034,.032,.5,.022,"alloy",0),i.into(),i.ext([[-.12,.05],[-.33,.045],[-.34,.03],[-.34,-.05],[-.32,-.055],[-.28,0],[-.14,.01],[-.12,0]],.034,"poly",0,.006,[[[-.16,.035],[-.28,.032],[-.26,.018],[-.16,.022]]]);let e=i.sub("bolt");return i.into(e),i.box(.014,.016,.03,.27,.06,"steel",-.012,.004),i.into(),i.done({grip:ht(-.035,-.045),fore:ht(.28,0),muzzle:ht(.44,.035),eject:ht(.06,.045,.02),magPos:ht(.14,-.12),gripAngle:.35,foreKind:"under",type:"smg"})}function M2(i){i.ext([[-.12,-.01],[.22,-.01],[.26,.01],[.26,.06],[-.12,.066]],.042,"poly",0,.006),i.rail(-.06,.2,.066),i.ext([[0,-.01],[.075,-.01],[.07,-.035],[0,-.035]],.008,"poly",0,.001,[[[.006,-.014],[.064,-.014],[.061,-.03],[.006,-.03]]]),i.ext([[-.04,-.01],[0,-.01],[-.025,-.1],[-.065,-.1]],.034,"poly",0,.005);for(let n=0;n<4;n++)i.box(.03,.01,.002,.18-n*.04,.03,"polyLight",.0212,.003);i.tube(.009,.26,.31,.035,"steel",0,12),i.lathe([[.31,0],[.31,.012],[.33,.012],[.33,0]],.035,"steel",0,12);let t=i.sub("mag");i.into(t),i.ext([[.1,-.01],[.15,-.01],[.15,-.17],[.105,-.17]],.024,"poly",0,.003),i.into(),i.ext([[-.12,.05],[-.32,.045],[-.33,.035],[-.33,-.04],[-.31,-.045],[-.15,0],[-.12,0]],.03,"poly",0,.005,[[[-.16,.034],[-.29,.03],[-.28,.008],[-.17,.012]]]);let e=i.sub("bolt");return i.into(e),i.box(.016,.014,.03,.22,.05,"poly",-.014,.004),i.into(),i.done({grip:ht(-.035,-.05),fore:ht(.2,-.01),muzzle:ht(.34,.035),eject:ht(.05,.05,.02),magPos:ht(.13,-.13),gripAngle:.35,foreKind:"under",type:"smg"})}function _2(i){i.ext([[-.3,-.06],[-.3,.05],[-.25,.065],[.12,.065],[.18,.04],[.2,0],[.18,-.02],[.14,-.03],[.08,-.1],[.04,-.105],[.02,-.04],[-.06,-.04],[-.1,-.11],[-.14,-.11],[-.16,-.06]],.056,"poly",0,.012,[[[.12,-.03],[.075,-.088],[.05,-.088],[.04,-.035]],[[-.07,-.045],[-.1,-.095],[-.13,-.095],[-.12,-.05]]]),i.tube(.009,.2,.25,.02,"steel",0,12),i.box(.07,.014,.02,.05,.075,"poly",0,.004),i.box(.02,.012,.018,.05,.09,i.M.lens,0,.003);let t=i.sub("mag");i.into(t),i.box(.3,.018,.05,-.05,.072,new te({color:10133668,transparent:!0,opacity:.55,roughness:.1,metalness:.2}),0,.006),i.into();let e=i.sub("bolt");return i.into(e),i.box(.012,.01,.01,0,.03,"steel",.03,.003),i.into(),i.done({grip:ht(-.11,-.07),fore:ht(.07,-.06),muzzle:ht(.26,.02),eject:ht(-.2,-.06,0),magPos:ht(-.05,.12),gripAngle:.25,foreKind:"pistol2",type:"smg"})}function b2(i){i.ext([[-.08,-.01],[.17,-.01],[.17,.06],[-.08,.06]],.046,"parker",0,.003),i.box(.2,.003,.002,.045,.03,"steel",.0232,.001),i.box(.05,.016,.016,.04,.066,"steel",0,.003),i.tube(.008,.17,.22,.035,"steel",0,12),i.ext([[.07,-.01],[.12,-.01],[.12,-.03],[.07,-.035]],.006,"steel",0,.001,[[[.075,-.014],[.115,-.014],[.115,-.026],[.077,-.029]]]),i.ext([[-0,-.01],[.05,-.01],[.04,-.11],[-.01,-.11]],.034,"poly",0,.004);let t=i.sub("mag");i.into(t),i.ext([[.003,-.11],[.04,-.11],[.036,-.18],[0,-.18]],.024,"steel",0,.002),i.into(),i.ext([[.15,0],[.19,-.04],[.18,-.048],[.14,-.01]],.01,"steel",0,.001),i.box(.01,.02,.01,-.07,.07,"steel",0,.002);let e=i.sub("bolt");return i.into(e),i.box(.012,.012,.012,.08,.07,"steel",0,.003),i.into(),i.done({grip:ht(.02,-.06),fore:ht(.15,-.045),muzzle:ht(.23,.035),eject:ht(.05,.05,.025),magPos:ht(.02,-.2),gripAngle:.1,foreKind:"strap",type:"smg"})}function S2(i){i.ext([[-.06,-.01],[.16,-.01],[.18,.01],[.18,.055],[-.06,.058]],.042,"poly",0,.006),i.box(.18,.01,.02,.05,.064,"polyLight",0,.003),i.ext([[0,-.01],[.06,-.01],[.055,-.03],[0,-.03]],.008,"poly",0,.001,[[[.005,-.014],[.05,-.014],[.048,-.026],[.005,-.026]]]),i.ext([[-0,-.01],[.045,-.01],[.035,-.105],[-.012,-.105]],.032,"poly",0,.004);let t=i.sub("mag");i.into(t),i.ext([[.002,-.105],[.035,-.105],[.03,-.17],[-.002,-.17]],.024,"poly",0,.002),i.into(),i.ext([[.12,-.01],[.155,-.01],[.15,-.08],[.125,-.08]],.028,"poly",0,.006),i.lathe([[.18,0],[.18,.016],[.185,.018],[.33,.018],[.335,.012],[.335,0]],.032,"poly",0,20);let e=i.sub("bolt");return i.into(e),i.box(.01,.01,.01,0,.065,"steel",0,.003),i.into(),i.done({grip:ht(.015,-.055),fore:ht(.137,-.05),muzzle:ht(.34,.032),eject:ht(.06,.05,.02),magPos:ht(.02,-.19),gripAngle:.15,foreKind:"vertical",type:"smg"})}function E2(i){i.ext([[-.12,-.005],[.12,-.005],[.12,.064],[-.1,.066],[-.12,.05]],.034,"blued",0,.004),i.box(.08,.02,.002,.03,.045,"steel",.0172,.001),i.ext([[0,-.005],[.075,-.005],[.07,-.03],[0,-.03]],.008,"blued",0,.001,[[[.006,-.009],[.064,-.009],[.061,-.025],[.006,-.025]]]),i.box(.006,.02,.006,.035,-.014,"steel",0,.001,-.25),i.tube(.012,.12,.66,.045,"blued",0,16),i.tube(.011,.12,.58,.016,"blued",0,14),i.box(.012,.012,.03,.58,.03,"blued",0,.003),i.box(.5,.006,.008,.38,.06,"steel",0,.002),i.box(.005,.008,.005,.655,.064,i.M.redDot,0,.001);let t=i.sub("pump");i.into(t),i.ext([[.2,-.004],[.4,-.004],[.41,.004],[.41,.032],[.2,.036]],.05,"poly",0,.01);for(let e=0;e<9;e++)i.box(.006,.026,.052,.225+e*.019,.015,"poly",0,.002);return i.into(),i.ext([[-.12,.05],[-.42,.032],[-.43,.025],[-.43,-.09],[-.41,-.095],[-.2,-.03],[-.13,-.11],[-.075,-.11],[-.06,-.06],[-.04,-.005],[-.12,-.005]],.036,"poly",0,.005,[[[-.075,-.02],[-.13,-.025],[-.155,-.075],[-.11,-.085]]]),i.box(.012,.13,.04,-.435,-.03,"rubber",0,.004),i.done({grip:ht(-.1,-.055),fore:ht(.3,-.006),muzzle:ht(.67,.045),eject:ht(.03,.05,.02),magPos:ht(.05,-.04),gripAngle:.55,foreKind:"pump",type:"shotgun",pump:!0})}function w2(i){i.ext([[-.12,-.005],[.14,-.005],[.14,.066],[-.12,.066]],.036,"parker",0,.004),i.rail(-.1,.12,.066),i.ext([[0,-.005],[.075,-.005],[.07,-.03],[0,-.03]],.008,"parker",0,.001,[[[.006,-.009],[.064,-.009],[.061,-.025],[.006,-.025]]]),i.ext([[-.035,-.005],[0,-.005],[-.022,-.1],[-.06,-.1]],.032,"poly",0,.004),i.tube(.012,.14,.64,.048,"parker",0,16),i.tube(.012,.14,.56,.018,"parker",0,14),i.ext([[.16,-.008],[.44,-.008],[.44,.064],[.16,.064]],.05,"poly",0,.01);for(let e=0;e<5;e++)i.box(.03,.016,.003,.19+e*.05,.03,"polyLight",.0255,.004);i.box(.03,.02,.02,.62,.07,"parker",0,.003),i.tube(.014,-.12,-.3,.035,"poly",0,14),i.ext([[-.2,.06],[-.4,.05],[-.41,.04],[-.41,-.07],[-.39,-.075],[-.2,0]],.036,"poly",0,.006,[[[-.23,.04],[-.36,.035],[-.35,0],[-.23,.014]]]),i.box(.012,.13,.04,-.415,-.01,"rubber",0,.004);let t=i.sub("bolt");return i.into(t),i.box(.02,.012,.03,.08,.04,"steel",.022,.004),i.into(),i.done({grip:ht(-.03,-.05),fore:ht(.3,-.008),muzzle:ht(.65,.048),eject:ht(.04,.05,.02),magPos:ht(.05,-.04),gripAngle:.35,foreKind:"under",type:"shotgun"})}function T2(i){i.ext([[0,-.012],[.16,-.01],[.2,.004],[.17,.014],[.12,.018],[0,.016]],.005,"blade",0,.0012),i.box(.12,.003,.0055,.07,.016,"steel",0,.001);for(let t=0;t<6;t++)i.box(.004,.006,.0058,.05+t*.008,.019,"steel",0,.001);i.box(.012,.05,.022,-.006,0,"steel",0,.003),i.lathe([[-.012,0],[-.012,.014],[-.03,.013],[-.06,.0145],[-.1,.014],[-.115,.016],[-.125,.012],[-.125,0]],0,"rubber",0,14);for(let t=0;t<6;t++)i.tube(.0152,-.025-t*.013,-.029-t*.013,0,"rubber",0,14);return i.tube(.016,-.125,-.135,0,"steel",0,14),i.done({grip:ht(-.06,0),fore:ht(-.06,0),muzzle:ht(.2,0),eject:ht(0,0),gripAngle:0,foreKind:"none",type:"knife",knifeGrip:!0})}function A2(i,t){if(t==="he"){i.add(new Ae(.034,20,16),"nadeOlive",0,0,0).scale.set(1,1.22,1);for(let r=0;r<3;r++)i.add(new An(.034-Math.abs(r-1)*.008,.0015,6,24),"nadeOlive",0,(r-1)*.022,0,Math.PI/2);i.add(new ue(.012,.014,.02,12),"steel",0,.045,0)}else{let r=t==="flash"?"nadeGrey":"nadeSmoke";if(i.add(new ue(.025,.025,.11,18),r,0,0,0),t==="flash")for(let o=0;o<4;o++)for(let a=0;a<6;a++)i.add(new ue(.004,.004,.003,8),"poly",Math.cos(a)*.0245,-.03+o*.02,Math.sin(a)*.0245,0,-a,Math.PI/2);i.add(new ue(.0255,.0255,.012,18),t==="flash"?"nadeBandW":"nadeBand",0,.03,0),i.add(new ue(.012,.016,.02,12),"steel",0,.064,0)}let e=t==="he"?.05:.068,n=i.add(new xn(.012,.075,.004,1,.0015),"steel",0,e-.032,-.03);n.rotation.x=-.12;let s=i.sub("pin");return i.into(s),i.add(new An(.011,.0015,6,18),"steel",.022,e,0,0,Math.PI/2,0),i.into(),i.done({grip:ht(0,-.01),fore:ht(0,e,.03),muzzle:ht(0,0),eject:ht(0,0),gripAngle:0,foreKind:"pin",type:"grenade",nade:!0})}function R2(i){for(let t=0;t<3;t++)i.box(.2,.034,.05,0,0+t*0,i.M.c4,(t-1)*.052,.004);for(let t of[-.06,.06])i.box(.025,.037,.16,t,0,"c4tape",0,.002);i.box(.09,.012,.07,0,.024,"pcb",0,.002),i.box(.04,.004,.035,.022,.031,"lcd",0,.001);for(let t=0;t<4;t++)for(let e=0;e<3;e++)i.box(.008,.005,.009,-.014-t*.01,.031,"poly",-.012+e*.012,.0015);return i.tube(.002,-.08,.05,.026,"wireR",.03,6),i.tube(.002,-.08,.04,.028,"wireB",.034,6),i.tube(.002,-.05,.06,.03,"wireY",-.032,6),i.done({grip:ht(-.05,-.02,.05),fore:ht(-.05,-.02,-.05),muzzle:ht(0,0),eject:ht(0,0),gripAngle:0,foreKind:"c4",type:"c4"})}function Hf(i){let t=new Map,e=[];for(let n of i.children){if(!n.isMesh||!n.userData.part||n.material.transparent)continue;n.updateMatrix();let s=n.geometry.clone().applyMatrix4(n.matrix);for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);s.attributes.uv||s.setAttribute("uv",new Le(new Float32Array(s.attributes.position.count*2),2));let r=s.index?s.toNonIndexed():s;t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(r),e.push(n)}for(let n of e)i.remove(n),n.geometry.dispose();for(let[n,s]of t)i.add(new jt(ai(s,!1),n));for(let n of i.children)n.isMesh||Hf(n)}var F0=new Map;function Bf(i,t){let e=tn[i],n=new wo;switch(e.model||e.type){case"knife":return T2(n);case"grenade":return A2(n,i);case"c4":return R2(n);case"pistol":return i==="glock"?As(n,{L:.186,H:.03,sl:"blued",fr:"poly",w:.025}):i==="usp"?As(n,{L:.2,H:.034,sl:"blued",fr:"poly",w:.027,sil:t,hammer:!0}):i==="p228"?As(n,{L:.18,H:.032,sl:"blued",fr:"parker",gripMat:"poly",w:.026,hammer:!0}):As(n,{L:.2,H:.03,sl:"alloy",fr:"poly",w:.026});case"deagle":return u2(n);case"elite":{let s=new he,r=As(new wo,{L:.21,H:.03,sl:"alloy",fr:"parker",gripMat:"wood",w:.025,hammer:!0}),o=As(new wo,{L:.21,H:.03,sl:"alloy",fr:"parker",gripMat:"wood",w:.025,hammer:!0});return r.position.x=.09,o.position.x=-.09,s.add(r,o),s.userData={...r.userData,grip:r.userData.grip.clone().add(r.position),fore:o.userData.grip.clone().add(o.position),muzzle:r.userData.muzzle.clone().add(r.position),muzzle2:o.userData.muzzle.clone().add(o.position),eject:r.userData.eject.clone().add(r.position),foreKind:"dual",dual:o},s}case"shotgun":return E2(n);case"autoshotgun":return w2(n);case"mac10":return b2(n);case"tmp":return S2(n);case"mp5":return y2(n);case"ump":return M2(n);case"p90":return _2(n);case"galil":return Lf(n,!0);case"ak":return Lf(n,!1);case"famas":return g2(n);case"m4":return p2(n,t);case"sg552":return m2(n);case"aug":return x2(n);case"scout":return Nf(n,!1);case"awp":return Nf(n,!0);case"g3":return Uf(n,!1);case"sg550":return Uf(n,!0);case"m249":return v2(n);default:return As(n,{})}}function Rs(i,t={}){typeof t=="boolean"&&(t={silenced:t});let e=!!t.silenced;if(t.world){let n=i+(e?"s":"");if(!F0.has(n)){let o=Bf(i,e);Hf(o),F0.set(n,o)}let s=F0.get(n),r=s.clone(!0);return r.userData={...s.userData},r}return Bf(i,e)}var C2={T:{sleeve:()=>Eo(4868915),glove:3814960,cuff:2763300},CT:{sleeve:()=>Eo(2042426),glove:2763824,cuff:1053720}};function P2(i){let t=_l(i);return new te({map:t.map,normalMap:t.normalMap,normalScale:new Z(.35,.35),roughness:.7,color:11579568})}function H0(i,t=1,e=.017){let n=new he,s=(o,a,l,c)=>new xn(o,a,l,2,c),r=(o,a,l,c,h=0,d=0,u=0)=>{let f=new jt(o,i);return f.position.set(a*t,l,c),f.rotation.set(h,d*t,u*t),n.add(f),f};r(s(.03,.086,.07,.012),e+.012,0,.012,0,.35,0);for(let o=0;o<4;o++){let a=.03-o*.021;r(s(.024,.019,.03,.008),e*.55,a,-e-.006,0,-.5,0),r(s(.026,.018,.022,.008),-e*.45,a-.002,-e*.9,0,.6,0),r(s(.02,.017,.016,.007),-e-.004,a-.003,-.002,0,1.3,0)}return r(s(.02,.022,.05,.009),-e*.3,.05,.012,-.4,-.6,0),r(s(.018,.02,.03,.008),-e-.004,.04,-.012,-.2,-.2,0),n.scale.setScalar(.9),n.userData.wrist=new T((e+.022)*t,.07,.06),n}function Of(i,t,e,n){let s=new he,r=new he;s.add(r);let o=new he;o.position.y=-e,r.add(o);let a=new jt(new ue(.046,.036,n,14),i);a.position.y=-n/2,o.add(a);let l=new jt(new Ae(.047,14,10),i);o.add(l);for(let h=0;h<3;h++){let d=new jt(new An(.043-h*.002,.005,6,16),i);d.rotation.x=Math.PI/2,d.position.y=-n*(.25+h*.12),o.add(d)}let c=new jt(new ue(.037,.035,.035,14),t);return c.position.y=-n+.02,o.add(c),{sh:s,upper:r,lower:o,upperLen:e,lowerLen:n}}function zf(i,t,e){let n=i.sh.position,s=i.upperLen,r=i.lowerLen,o=new T().copy(t).sub(n),a=o.length();a=Math.max(.05,Math.min(s+r-.001,a)),o.normalize();let l=(s*s+a*a-r*r)/(2*s*a),c=Math.sqrt(Math.max(0,1-l*l)),h=e.clone().addScaledVector(o,-e.dot(o)).normalize(),d=n.clone().addScaledVector(o,s*l).addScaledVector(h,s*c),u=d.clone().sub(n).normalize(),p=n.clone().addScaledVector(o,a).sub(d).normalize(),x=new T(0,-1,0),g=new Ue().setFromUnitVectors(x,u);i.upper.quaternion.copy(g);let m=new Ue().setFromUnitVectors(x,p);i.lower.quaternion.copy(g.clone().invert().multiply(m))}var wl=class{constructor(){this.scene=new $i,this.camera=new pn(54,1,.01,10),this.scene.add(this.camera),this.hemi=new gr(16773852,6969928,1.1),this.scene.add(this.hemi),this.sun=new ns(16773336,2.2),this.sun.position.set(.6,1.4,.4),this.scene.add(this.sun),this.fill=new ns(12110079,.5),this.fill.position.set(-1,.3,-.5),this.scene.add(this.fill),this.flashLight=new vi(16756832,0,1.2,2),this.scene.add(this.flashLight),this.rig=new he,this.scene.add(this.rig),this.key=null,this.gun=null,this.bob=0,this.kick=0,this.swayX=0,this.swayY=0,this.knifeAnim=0,this.knifeSide=1,this.cycleAnim=0,this.cycleDur=.5,this.landDip=0,this.prevGround=!0,this.prevVy=0,this.tilt=0,this.flashUntil=0;let t=new gi({map:bl(),color:16769184,transparent:!0,blending:En,depthWrite:!1});this.flash=new Di(t),this.flash.scale.set(.13,.13,1);let e=new Tn({map:Cf(),color:16765072,transparent:!0,blending:En,depthWrite:!1,side:rn});this.flashSide=new he;for(let s=0;s<2;s++){let r=new jt(new We(.22,.055),e);r.rotation.set(0,Math.PI/2,s*Math.PI/2),r.position.z=-.1,r.rotation.order="ZYX",this.flashSide.add(r)}this.flashGroup=new he,this.flashGroup.add(this.flash,this.flashSide),this.flashGroup.visible=!1,this.brass=[];let n=new ue(.0045,.0045,.022,8);this.brassGeo=n,this.shellGeo=new ue(.009,.009,.06,10),this.brassMat=Ff().brass,this.shellMat=new te({color:10491928,roughness:.5})}setEnvironment(t){this.scene.environment=t,this.scene.environmentIntensity=.7}setFlashTexture(){}setWeapon(t){let e=t.curId(),n=t.curGun(),s=!!(n&&n.silenced),r=e+":"+t.team+":"+(s?1:0);if(r===this.key)return;this.key=r,this.rig.clear(),this.vmCache=this.vmCache||new Map;let o=this.vmCache.get(r);if(o){Object.assign(this,o),this.mag&&this.magHome&&this.mag.position.copy(this.magHome),this.boltObj&&(this.boltObj.position.copy(this.boltHome),this.boltObj.rotation.copy(this.boltRot)),this.leftHand&&this.leftHome&&this.leftHand.position.copy(this.leftHome),this.flashGroup.position.copy(this.ud.muzzle),this.model.add(this.flashGroup),this.flashGroup.scale.setScalar(o.flashScale),this.rig.add(this.gun),this.cycleAnim=0,this.kick=0,this.drawStart=performance.now();return}let a=tn[e],l=Rs(e,{silenced:s}),c=l.userData;this.ud=c,this.def=a,this.model=l;let h=C2[t.team],d=h.sleeve(),u=new te({map:d.map,normalMap:d.normalMap,roughness:.95}),f=P2(h.glove),p=new te({color:h.cuff,roughness:.9}),x=new he;x.add(l),this.mag=l.getObjectByName("mag"),this.magHome=this.mag?this.mag.position.clone():null,this.boltObj=l.getObjectByName("bolt"),this.boltHome=this.boltObj?this.boltObj.position.clone():null,this.boltRot=this.boltObj?this.boltObj.rotation.clone():null,this.pump=l.getObjectByName("pump"),this.pin=l.getObjectByName("pin");let g=H0(f,1,a.type==="knife"?.015:.017);g.position.copy(c.grip),c.knifeGrip?g.rotation.set(-Math.PI/2,0,-.2):c.nade?g.rotation.set(0,0,0):c.type==="c4"?g.rotation.set(0,0,Math.PI/2):g.rotation.set(c.gripAngle||.3,0,0),l.add(g);let m=null,b=c.foreKind;b&&b!=="none"&&b!=="pin"&&(m=H0(f,-1,.02),m.position.copy(c.fore),b==="under"||b==="pump"?m.rotation.set(-Math.PI/2,0,-Math.PI/2-.25):b==="vertical"?m.rotation.set(.1,0,0):b==="pistol"?m.rotation.set(.35,0,0):b==="dual"?m.rotation.set(c.gripAngle||.3,0,0):b==="pistol2"?m.rotation.set(.2,0,0):b==="strap"?m.rotation.set(-Math.PI/2,0,-Math.PI/2-.25):b==="c4"&&m.rotation.set(0,0,-Math.PI/2),(b==="pump"&&this.pump?this.pump:l).add(m),this.leftHome=m.position.clone(),this.leftParent=m.parent),b==="pin"&&(m=H0(f,-1,.006),m.position.copy(c.fore).add(new T(-.03,0,0)),m.rotation.set(0,0,.6),l.add(m),this.leftHome=m.position.clone(),this.leftParent=l),this.rightHand=g,this.leftHand=m,this.armR=Of(u,p,.36,.34),this.armL=m?Of(u,p,.36,.34):null,x.add(this.armR.sh),this.armL&&x.add(this.armL.sh),x.traverse(R=>{R.isMesh&&(R.castShadow=!1,R.receiveShadow=!1,R.frustumCulled=!1)}),this.flashGroup.position.copy(c.muzzle),l.add(this.flashGroup);let _=a.type==="rifle"||a.type==="mg"||a.type==="sniper"||a.type==="shotgun";this.flashGroup.scale.setScalar(s?.35:_?1.25:.8);let M=a.type;this.base=M==="pistol"?new T(.105,-.125,-.38):M==="knife"?new T(.15,-.15,-.33):M==="grenade"?new T(.14,-.14,-.34):M==="c4"?new T(0,-.2,-.4):e==="p90"?new T(.14,-.1,-.36):e==="mac10"||e==="tmp"?new T(.13,-.12,-.34):M==="sniper"?new T(.15,-.165,-.3):new T(.15,-.155,-.3),e==="elite"&&this.base.set(0,-.125,-.38),this.baseRot=M==="knife"?new Ye(.15,.25,.1):M==="grenade"?new Ye(.2,.2,0):new Ye(0,.035,0),this.shR=M==="grenade"||M==="knife"?new T(.3,-.85,-.2):new T(.26,-.55,.05),this.shL=new T(-.12,-.58,-.1),M==="pistol"&&e!=="elite"&&this.shL.set(-.05,-.58,0),e==="elite"&&(this.shR.set(.22,-.56,0),this.shL.set(-.22,-.56,0)),this.armR.sh.position.copy(this.shR),this.armL&&this.armL.sh.position.copy(this.shL),this.gun=x,this.rig.add(x),this.cycleAnim=0,this.kick=0,this.drawStart=performance.now(),this.vmCache.set(r,{ud:c,def:a,model:l,gun:x,mag:this.mag,magHome:this.magHome,boltObj:this.boltObj,boltHome:this.boltHome,boltRot:this.boltRot,pump:this.pump,pin:this.pin,rightHand:g,leftHand:m,leftHome:this.leftHome,leftParent:this.leftParent,armR:this.armR,armL:this.armL,base:this.base,baseRot:this.baseRot,shR:this.shR,shL:this.shL,flashScale:this.flashGroup.scale.x})}fire(){this.kick=1,this.flashUntil=performance.now()+42,this.flash.material.rotation=Math.random()*6,this.flashSide.rotation.z=Math.random()*3;let t=this.def;t&&(t.bolt||this.ud&&this.ud.pump)&&(this.cycleAnim=1,this.cycleDur=Math.max(.4,(t.cycle||1)*.8)),t&&t.type!=="knife"&&t.type!=="grenade"&&!(this.ud&&(this.ud.pump||this.ud.boltAction))&&this.ejectBrass(!1)}ejectBrass(t){if(!this.model||this.brass.length>24)return;let e=new jt(t?this.shellGeo:this.brassGeo,t?this.shellMat:this.brassMat);e.frustumCulled=!1,this.model.updateMatrixWorld(!0),e.position.copy(this.model.localToWorld(this.ud.eject.clone())),this.scene.add(e),this.brass.push({m:e,v:new T(.9+Math.random()*.5,.9+Math.random()*.4,.2+Math.random()*.3),w:new T(Math.random()*20,Math.random()*20,Math.random()*20),t:0})}knife(t=1){this.knifeAnim=1,this.knifeSide=t}update(t,e,n,s,r){if(!this.gun)return;let o=e.curDef(),a=Math.hypot(e.vel.x,e.vel.z),l=e.onGround?1:0;l&&!this.prevGround&&(this.landDip=Math.min(1,Math.abs(this.prevVy)/8)),this.prevGround=!!l,this.prevVy=e.vel.y,this.landDip=Math.max(0,this.landDip-t*4),this.bob+=t*a*1.55*l;let c=Math.min(1,a/6)*l,h=Math.min(1,t*9);this.swayX+=(Math.max(-.05,Math.min(.05,-s*5e-4))-this.swayX)*h,this.swayY+=(Math.max(-.05,Math.min(.05,r*5e-4))-this.swayY)*h;let d=Math.cos(e.yaw),u=Math.sin(e.yaw),f=e.vel.x*d-e.vel.z*u;this.tilt+=(-f/6*.06-this.tilt)*h,this.kick=Math.max(0,this.kick-t*11),this.knifeAnim=Math.max(0,this.knifeAnim-t*3.2),this.cycleAnim=Math.max(0,this.cycleAnim-t/this.cycleDur);let p=0,x=0,g=0,m=0,b=0;if(n<e.switchEnd){let C=Math.min(1,(e.switchEnd-n)/(o.draw||.6)),U=C*C;p+=U*.22,x-=U*.9,m+=U*.3}let _=0,M=0;if(n<e.reloadEnd&&!o.shellReload){let C=1-(e.reloadEnd-n)/o.reload,U=Math.sin(Math.min(1,C*1.15)*Math.PI);m+=U*.45,x+=U*.12,p+=U*.035,C<.15?(M=C/.15,_=0):C<.4?(M=1,_=(C-.15)/.25*.25):C<.6?(M=1,_=.25):C<.82?(M=1,_=.25*(1-(C-.6)/.22)):(M=1-(C-.82)/.18,_=0,this.boltObj&&C>.86&&C<.97&&(this.boltObj.position.z=this.boltHome.z+Math.sin((C-.86)/.11*Math.PI)*.05)),this.ud.type==="pistol"&&!this.ud.dual&&(M=Math.min(1,M*1.4))}else this.boltObj&&!this.ud.boltAction&&this.boltObj.position.copy(this.boltHome);if(n<e.reloadEnd&&o.shellReload){let C=n*2.2%1;m+=.25,x+=.1,p+=.02,M=-1,_=C,C<.05&&!this._shellPhase&&(this._shellPhase=!0),C>.5&&(this._shellPhase=!1)}if(this.mag&&this.magHome&&(this.mag.position.copy(this.magHome),M>=0&&(this.mag.position.y-=_,this.mag.position.z+=_*.25,this.mag.visible=!(_>.24&&_<=.25&&M===1))),this.leftHand&&this.leftHome){let C=this.leftHand;if(C.position.copy(this.leftHome),M>0&&this.ud.magPos){let U=this.ud.magPos.clone();this.leftParent!==this.model&&this.leftParent.worldToLocal(this.model.localToWorld(U)),U.y-=_,U.z+=_*.25,U.x-=.01,C.position.lerp(U,M)}else if(M<0){let U=new T(0,-.06,-.06),O=Math.sin(_*Math.PI);C.position.lerp(U.add(new T(0,-.04*(1-O),.05*(1-O))),.85)}}if(this.cycleAnim>0){let C=1-this.cycleAnim,U=Math.sin(Math.min(1,C/.9)*Math.PI);if(this.pump&&(this.pump.position.z=U*.08,C>.45&&!this._ejected&&(this._ejected=!0,this.ejectBrass(!0))),this.boltObj&&this.ud.boltAction){let O=Math.min(1,C/.25),B=C<.25?0:Math.sin(Math.min(1,(C-.25)/.6)*Math.PI);this.boltObj.rotation.z=this.boltRot.z-(C<.85?O:Math.max(0,1-(C-.85)/.15))*1.2,this.boltObj.position.z=this.boltHome.z+B*.08,C>.5&&!this._ejected&&(this._ejected=!0,this.ejectBrass(!1)),m+=U*.15,x+=U*.06}x+=U*.05}else this._ejected=!1,this.pump&&(this.pump.position.z=0),this.boltObj&&this.ud.boltAction&&(this.boltObj.rotation.copy(this.boltRot),this.boltObj.position.copy(this.boltHome));if(this.ud.nade)if(e.throwAt&&n<e.throwAt+.35){let C=Math.max(0,Math.min(1,(n-e.throwAt+.3)/.55));x+=C<.5?-C*1:-.5+(C-.5)*4,b+=C<.5?C*.18:.09-(C-.5)*.6,p+=C>.6?(C-.6)*.4:0,this.pin&&(this.pin.visible=!1)}else this.pin&&(this.pin.visible=!0);let R=this.kick*this.kick,w=o.type==="sniper"||o.type==="shotgun"||e.curId()==="deagle"?1.8:o.type==="pistol"?1.2:1;b+=R*.03*w,x+=R*.06*w;let P=this.base,S=Math.sin(this.bob*2)*.006*c,v=Math.sin(this.bob)*.01*c,y=this.gun;if(y.position.set(P.x+v+this.swayX,P.y-p+S+this.swayY-e.crouchAmt*.008-this.landDip*.03,P.z+b),y.rotation.set(this.baseRot.x+x+this.swayY*1.5,this.baseRot.y+g+this.swayX*1.5,this.baseRot.z+m+this.tilt+v*2),this.knifeAnim>0){let C=1-this.knifeAnim,U=Math.sin(Math.min(1,C*1.6)*Math.PI),O=this.knifeSide;y.rotation.x+=-U*.5,y.rotation.y+=U*1.1*O,y.rotation.z+=-U*.8*O,y.position.x-=U*.14*O,y.position.z-=U*.08}y.updateMatrixWorld(!0);let E=this.rightHand.localToWorld(this.rightHand.userData.wrist.clone());if(y.worldToLocal(E),this.armR.sh.position.copy(y.worldToLocal(this.rig.localToWorld(this.shR.clone()))),zf(this.armR,E,new T(1,-.6,.3)),this.armL){let C=this.leftHand.localToWorld(this.leftHand.userData.wrist.clone());y.worldToLocal(C),this.armL.sh.position.copy(y.worldToLocal(this.rig.localToWorld(this.shL.clone()))),zf(this.armL,C,new T(-1,-.8,.2))}let I=performance.now()<this.flashUntil;this.flashGroup.visible=I,this.flashLight.intensity=I?6:0,I&&this.model.localToWorld(this.flashLight.position.copy(this.ud.muzzle));for(let C=this.brass.length-1;C>=0;C--){let U=this.brass[C];U.t+=t,U.v.y-=6*t,U.m.position.addScaledVector(U.v,t),U.m.rotation.x+=U.w.x*t,U.m.rotation.y+=U.w.y*t,U.m.rotation.z+=U.w.z*t,U.t>.7&&(this.scene.remove(U.m),this.brass.splice(C,1))}}};var Bi=new Map;function Cs(i,t,e={},n=!1){if(Bi.has(i))return Bi.get(i);let s=t(),r={map:s.map,normalMap:s.normalMap,roughness:.9,...e},o=n?new pr({...r,sheen:.5,sheenRoughness:.75,sheenColor:new It(9077880)}):new te(r);return Bi.set(i,o),o}function li(i,t){return Bi.has(i)||Bi.set(i,new te(t)),Bi.get(i)}var wt={camo:i=>Cs("camo"+i,()=>_o(i),{},!0),fab:i=>Cs("fab"+i,()=>Eo(i),{},!0),knit:i=>Cs("knit"+i,()=>_f(i),{},!0),web:i=>Cs("web"+i,()=>Sf(i),{roughness:.85}),lea:i=>Cs("lea"+i,()=>_l(i),{roughness:.62}),skin:i=>Cs("skin"+i,()=>Ef(i),{roughness:.6,color:new It().setRGB(.9,.93,1)}),shemagh:()=>Cs("shem",()=>bf(),{},!0),rubber:()=>li("rubber",{color:1710618,roughness:.85}),plastic:i=>li("pl"+i,{color:i,roughness:.55,metalness:.05}),helmet:i=>li("helm"+i,{color:i,roughness:.68,metalness:.08}),hair:i=>li("hair"+i,{color:i,roughness:.75}),lens:(i,t)=>li("lens"+i+t,{color:i,roughness:.05,metalness:.6,transparent:!0,opacity:t}),eye:()=>li("eye",{color:14209222,roughness:.2}),iris:()=>li("iris",{color:2760472,roughness:.15}),lip:i=>li("lip"+i,{color:i,roughness:.45}),metal:()=>li("cmetal",{color:3815996,roughness:.4,metalness:.8}),patch:i=>{let t="patch"+i;return Bi.has(t)||Bi.set(t,new te({map:wf(i),roughness:.9})),Bi.get(t)},c4:()=>li("c4",{color:14209724,roughness:.8}),tape:()=>li("tape",{color:3159612,roughness:.6})},I2={T:[{top:()=>wt.fab(5657914),pants:()=>wt.camo("desert"),rig:9075288,head:"balaclava",headCol:1842204,boots:9071173,gloves:1907997,skin:12094056},{top:()=>wt.fab(8220758),pants:()=>wt.camo("wood"),rig:4935734,head:"shemagh",boots:4863528,gloves:3813926,skin:10843990,sleeves:"rolled"},{top:()=>wt.lea(5192234),pants:()=>wt.fab(3425886),rig:2039583,head:"face",hat:"beanie",hatCol:2763306,beard:1971986,boots:1907224,gloves:1907997,skin:13145978},{top:()=>wt.camo("desert"),pants:()=>wt.camo("desert"),rig:7036741,head:"shemagh",boots:9072720,gloves:5917237,skin:10119754},{top:()=>wt.fab(5592666),pants:()=>wt.fab(4934966),rig:8022608,head:"face",hat:"cap",hatCol:4868662,beard:2759956,boots:6967864,gloves:2762272,skin:11041368},{top:()=>wt.fab(10127976),pants:()=>wt.camo("wood"),rig:3948592,head:"balaclava",headCol:3948592,shades:!0,boots:4864554,gloves:1907997,skin:11567200,sleeves:"rolled"}],CT:[{top:()=>wt.fab(3030357),pants:()=>wt.fab(3030357),vest:1975340,helmet:2304822,eyes:"goggles",boots:1315860,gloves:1579032,skin:13672576},{top:()=>wt.fab(2764083),pants:()=>wt.fab(2764083),vest:1711394,helmet:1909030,eyes:"visor",boots:1315860,gloves:1579032,skin:12882546},{top:()=>wt.camo("urban"),pants:()=>wt.camo("urban"),vest:1909547,helmet:2765114,eyes:"glasses",boots:1315860,gloves:1842204,skin:14200976},{top:()=>wt.fab(4870208),pants:()=>wt.fab(4870208),vest:4015158,helmet:4870208,eyes:"goggles",boots:2762272,gloves:2763300,skin:13146744}]},kf=new Map;function k0(i){return i.type!=="MeshStandardMaterial"||i.transparent||i.emissiveMap||i.emissive.getHex()!==0||i.vertexColors||i.envMapIntensity!==1?null:[i.map,i.normalMap,i.roughnessMap,i.metalnessMap,i.aoMap].map(t=>t?t.uuid:"-").join("|")+"|"+i.normalScale.x.toFixed(2)+"|"+i.side}function D2(i,t){let e=kf.get(i);return e||(e=new te({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,metalnessMap:t.metalnessMap,normalScale:t.normalScale.clone(),side:t.side,vertexColors:!0,roughness:1,metalness:1}),e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm;
varying vec2 vRM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRM = rm;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRM;`).replace("#include <roughnessmap_fragment>",$t.roughnessmap_fragment.replace("float roughnessFactor = roughness;","float roughnessFactor = vRM.x;")).replace("#include <metalnessmap_fragment>",$t.metalnessmap_fragment.replace("float metalnessFactor = metalness;","float metalnessFactor = vRM.y;"))},e.customProgramCacheKey=()=>"vc-rm",kf.set(i,e)),e}function Xf(i){let t=new Map;for(let[n,s]of i){let r=k0(n);r!==null&&(t.has(r)||t.set(r,[]),t.get(r).push(n))}let e=new Map;for(let[n,s]of i)(k0(n)===null||t.get(k0(n)).length<2)&&e.set(n,s);for(let[n,s]of t){if(s.length<2)continue;let r=D2(n,s[0]),o=[];for(let a of s){let l=a.color,c=a.roughness,h=a.metalness;for(let d of i.get(a)){let u=d.attributes.position.count,f=new Float32Array(u*3),p=new Float32Array(u*2);for(let x=0;x<u;x++)f[x*3]=l.r,f[x*3+1]=l.g,f[x*3+2]=l.b,p[x*2]=c,p[x*2+1]=h;d.setAttribute("color",new Yt(f,3)),d.setAttribute("rm",new Yt(p,2)),o.push(d)}}e.set(r,o)}return e}var Vf=new Map;function L2(i,t,e){let n=Vf.get(i);if(!n){let r=Rs(t,{silenced:e,world:!0});r.updateMatrixWorld(!0);let o=new zt().copy(r.matrixWorld).invert(),a=new Map;r.traverse(l=>{if(!l.isMesh)return;let c=l.geometry.clone().applyMatrix4(new zt().multiplyMatrices(o,l.matrixWorld));for(let d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);c.attributes.uv||c.setAttribute("uv",new Yt(new Float32Array(c.attributes.position.count*2),2));let h=c.index?c.toNonIndexed():c;a.has(l.material)||a.set(l.material,[]),a.get(l.material).push(h)}),n={parts:[...Xf(a)].map(([l,c])=>({mat:l,geo:ai(c,!1)})).filter(l=>l.geo),userData:r.userData},Vf.set(i,n)}let s=new he;for(let{mat:r,geo:o}of n.parts){let a=new jt(o,r);a.castShadow=!0,a.receiveShadow=!0,s.add(a)}return s.userData=n.userData,s}function ct(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=1,h=1,d=1){let u=new jt(t,e);return u.position.set(n,s,r),u.rotation.set(o,a,l),u.scale.set(c,h,d),u.castShadow=!0,u.receiveShadow=!0,u.userData.part=!0,i.add(u),u}var se=(i,t,e,n=.02,s=2)=>new xn(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),To=(i,t,e,n=12)=>new ue(i,t,e,n),Mi=(i,t=14,e=10)=>new Ae(i,t,e);function On(i,t=1,e=18){let n=new xi(i.map(([s,r])=>new Z(Math.max(5e-4,r),s)),e);return n.scale(1,1,t),n}function Tl(i,t,e,n=0,s=1,r=.4){let o=[];for(let a=0;a<=4;a++){let l=-Math.PI/2+a/4*(Math.PI/2);o.push([-i+e*Math.sin(l),e*Math.cos(l)])}for(let a=1;a<8;a++){let l=a/8,c=Math.sin(Math.PI*Math.min(1,Math.max(0,(l-(1-r)*.5)/.8)));o.push([-i+l*i,e+(t-e)*l+n*c])}for(let a=0;a<=4;a++){let l=a/4*(Math.PI/2);o.push([t*Math.sin(l),t*Math.cos(l)])}return On(o,s,14)}function V0(i){let t=new Map,e=[];for(let n of i.children){if(!n.isMesh||!n.userData.part||n.material.transparent)continue;n.updateMatrix();let s=n.geometry.clone().applyMatrix4(n.matrix);for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);let r=s.index?s.toNonIndexed():s;t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(r),e.push(n)}for(let n of e)i.remove(n);for(let[n,s]of t){let r=ai(s,!1),o=new jt(r,n);o.castShadow=!0,o.receiveShadow=!0,i.add(o)}for(let n of i.children)n.isMesh||V0(n)}var U2=new zt;function N2(i,t){i.updateMatrixWorld(!0);let e=[],n=new Map,s=new Map,r=[],o=d=>{if(!t.has(d)){d.isMesh||(n.set(d,e.length),e.push(d));for(let u of[...d.children])o(u);if(d.isMesh&&!d.isSprite){let u=d.parent;for(;u.isMesh;)u=u.parent;let f=d.geometry.clone().applyMatrix4(d.matrixWorld);for(let _ of Object.keys(f.attributes))["position","normal","uv"].includes(_)||f.deleteAttribute(_);f.attributes.uv||f.setAttribute("uv",new Yt(new Float32Array(f.attributes.position.count*2),2));let p=f.index?f.toNonIndexed():f,x=p.attributes.position.count,g=n.get(u),m=new Uint16Array(x*4),b=new Float32Array(x*4);for(let _=0;_<x;_++)m[_*4]=g,b[_*4]=1;p.setAttribute("skinIndex",new ar(m,4)),p.setAttribute("skinWeight",new Yt(b,4)),s.has(d.material)||s.set(d.material,[]),s.get(d.material).push(p),r.push(d)}}};o(i);let a=Xf(s);for(let d of r)d.parent.remove(d);let l=new Oa(e),c=new Vn(new T(0,.9,0),1.7),h=[];for(let[d,u]of a){let f=new Ba(ai(u,!1),d);f.castShadow=!0,f.receiveShadow=!d.transparent,f.boundingSphere=c,d.transparent&&(f.renderOrder=1),i.add(f),f.bind(l,U2),h.push(f)}return h}var kM=new T(0,1,0),Gf=new T(0,-1,0),B2=new T,O2=new T,VM=new Ue,GM=new Ue,WM=new zt;function Wf(i,t,e,n,s,r,o,a){let l=B2.copy(s).sub(n),c=l.length();c=Math.max(.05,Math.min(r+o-.002,c)),l.normalize();let h=(r*r+c*c-o*o)/(2*r*c),d=Math.sqrt(Math.max(0,1-h*h)),u=O2.copy(a).addScaledVector(l,-a.dot(l)).normalize(),f=new T().copy(n).addScaledVector(l,r*h).addScaledVector(u,r*d),p=f.clone().sub(n).normalize(),g=new T().copy(n).addScaledVector(l,c).sub(f).normalize(),m=new Ue().setFromUnitVectors(Gf,p);i.quaternion.copy(m);let b=new Ue().setFromUnitVectors(Gf,g);return t.quaternion.copy(m.clone().invert().multiply(b)),e&&e.quaternion.identity(),b}function Al(i,t,e,n,s=1){for(let[r,o]of e)ct(i,new An(n*o,.006,5,14),t,0,r,0,Math.PI/2,0,0,1,s,1)}function z2(i,t,e){ct(i,Mi(.1,24,18),e,0,.105,.008,0,0,0,.92,1.12,1.04),ct(i,Mi(.075,18,12),e,0,.05,-.03,0,0,0,1.05,.95,1.05),ct(i,To(.052,.06,.1,12),e,0,-.01,.01),ct(i,On([[-.022,.012],[-.012,.016],[0,.012],[.02,.007],[.028,5e-4]],.9,10),e,0,.09,-.098,-.35,0,0);for(let r of[-1,1])ct(i,Mi(.012,10,8),wt.eye(),r*.033,.118,-.083,0,0,0,1,.75,.6),ct(i,Mi(.0065,8,6),wt.iris(),r*.033,.118,-.09),ct(i,se(.034,.008,.012,.003),wt.hair(t.beard||2760728),r*.034,.136,-.088,0,0,-r*.12),ct(i,Mi(.022,10,8),e,r*.093,.105,.012,0,0,0,.45,1,.8);if(ct(i,se(.035,.008,.01,.004),wt.lip(8014394),0,.045,-.096),t.beard){let r=wt.hair(t.beard);ct(i,new Ae(.082,20,12,Math.PI*.15,Math.PI*.7,Math.PI*.42,Math.PI*.45),r,0,.07,-.012,0,Math.PI,0,1.08,1.05,1.08),ct(i,se(.05,.012,.012,.005),r,0,.058,-.098)}let n=wt.hair(t.beard||1971986);ct(i,new Ae(.104,22,10,Math.PI*.5-1.25,2.5,Math.PI*.2,Math.PI*.42),n,0,.105,.012,0,0,0,.94,1.13,1.06);let s=wt.knit(t.hatCol||2763306);if(t.hat==="beanie")ct(i,new Ae(.106,22,12,0,Math.PI*2,0,Math.PI*.5),s,0,.125,.008,0,0,0,.95,1.15,1.07),ct(i,new An(.1,.014,8,24),s,0,.13,.008,Math.PI/2,0,0,.95,1.07,1);else if(t.hat==="cap"){let r=wt.fab(t.hatCol||4868662);ct(i,new Ae(.105,22,12,0,Math.PI*2,0,Math.PI*.48),r,0,.135,.008,0,0,0,.96,1,1.07),ct(i,new ue(.07,.075,.008,18,1,!1,-Math.PI*.5,Math.PI),r,0,.14,-.08,-.15,0,0,1,1,1.1)}else ct(i,new Ae(.103,22,12,0,Math.PI*2,0,Math.PI*.42),wt.hair(1971986),0,.11,.01,0,0,0,.95,1.15,1.07)}function qf(i,t=0){let e=I2[i],n=e[t%e.length],s=n.top(),r=n.pants(),o=wt.lea(n.gloves),a=wt.lea(n.boots),l=wt.skin(n.skin),c=v=>v,h=new he,d=new he;h.add(d);let u=new he;u.position.y=.98,d.add(u),ct(u,On([[-.13,.05],[-.11,.13],[-.06,.168],[.02,.17],[.1,.158],[.115,.05]],.7,20),r),ct(u,On([[.07,.168],[.075,.172],[.115,.172],[.12,.165]],.74,22),wt.web(i==="T"?2762272:1053204)),ct(u,se(.05,.04,.02,.005),wt.metal(),0,.095,-.128);for(let v of[-1,1])ct(u,se(.012,.05,.012,.004),wt.web(i==="T"?2762272:1053204),v*.08,.095,-.118);let f={};for(let v of[-1,1]){let y=new he;y.position.set(v*.095,-.04,0),u.add(y),ct(y,Tl(.45,.092,.064,.012,1),r),ct(y,se(.045,.15,.13,.02),r,v*.078,-.25,0),ct(y,se(.048,.02,.135,.008),r,v*.08,-.17,0),Al(y,r,[[-.36,.82],[-.39,.8]],.075);let E=new he;E.position.y=-.45,y.add(E),ct(E,Tl(.42,.064,.048,.01,1,.7),r),Al(E,r,[[-.3,1.02],[-.33,1.05]],.05),i==="CT"&&(ct(E,se(.11,.14,.055,.025),wt.rubber(),0,-.03,-.055),ct(E,On([[-.02,.07],[.02,.07]],1,14),wt.web(1315860),0,-.03,0));let I=new he;I.position.y=-.42,E.add(I),ct(I,On([[-.07,.058],[0,.056],[.06,.052]],1,14),a,0,-0,0),ct(I,se(.105,.085,.28,.04,3),a,0,-.045,-.055),ct(I,se(.112,.028,.29,.012),wt.rubber(),0,-.085,-.055);for(let C=0;C<3;C++)ct(I,se(.06,.004,.006,.002),wt.rubber(),0,0+C*.022-.04,-.06-C*.012);f[v]={thigh:y,shin:E,foot:I}}if(i==="CT"){ct(f[1].thigh,se(.06,.17,.12,.02),wt.web(n.vest),.1,-.2,0),ct(f[1].thigh,se(.03,.07,.04,.01),wt.plastic(1710618),.11,-.08,.02);for(let v of[-.12,-.27])ct(f[1].thigh,On([[-.012,.096],[.012,.096]],1,14),wt.web(n.vest),0,v,0)}let p=new he;p.position.y=.09,u.add(p),ct(p,On([[-.04,.155],[.05,.15],[.14,.158],[.22,.17]],.66,20),s);let x=new he;x.position.y=.2,p.add(x),ct(x,On([[-.03,.168],[.06,.182],[.16,.19],[.24,.18],[.3,.14],[.33,.08],[.345,5e-4]],.64,22),s);for(let v of[-1,1])ct(x,Mi(.075,14,10),s,v*.175,.225,0,0,0,0,1,.85,1);if(ct(x,On([[.25,.07],[.31,.062],[.36,.055]],.95,14),n.head==="face"?s:l),i==="T"&&n.head!=="shemagh"&&ct(x,new An(.068,.014,6,18),s,0,.31,0,Math.PI/2,0,0,1,.95,1),i==="CT"){let v=wt.web(n.vest);ct(x,On([[-.08,.2],[.05,.205],[.2,.2],[.25,.185]],.72,22),v,0,0,0),ct(x,se(.3,.33,.04,.02),v,0,.09,-.142),ct(x,se(.3,.35,.04,.02),v,0,.1,.142);for(let I of[-1,1])ct(x,se(.075,.03,.3,.01),v,I*.11,.27,0);for(let I=0;I<3;I++)ct(x,se(.075,.12,.05,.014),v,-.09+I*.09,-.01,-.18),ct(x,se(.077,.03,.052,.008),v,-.09+I*.09,.045,-.181);ct(x,se(.065,.1,.045,.012),v,.12,.14,-.175),ct(x,se(.035,.09,.03,.008),wt.plastic(1052688),.13,.21,-.178),ct(x,To(.004,.004,.16,4),wt.plastic(657930),.13,.31,-.178),ct(x,se(.2,.14,.06,.02),v,0,.1,.19);let y=ct(x,new We(.28,.07),wt.patch("POLIZEI"),0,.21,.1625);y.userData.part=!1;let E=ct(x,new We(.17,.042),wt.patch("POLIZEI"),-.06,.18,-.1625,0,Math.PI,0);E.userData.part=!1}else{let v=wt.web(n.rig);for(let y of[-1,1])ct(x,se(.055,.02,.3,.008),v,y*.1,.25,0,0,0,y*.15);ct(x,se(.33,.17,.07,.02),v,0,0,-.14);for(let y=0;y<3;y++)ct(x,se(.075,.16,.05,.015),v,-.09+y*.09,0,-.185),ct(x,se(.045,.06,.02,.006),wt.plastic(2763306),-.09+y*.09,.095,-.186);ct(x,On([[-.1,.2],[-.06,.2]],.7,20),v),ct(x,se(.06,.08,.04,.01),v,.17,-.06,-.06)}let g=new he;if(g.position.y=.33,x.add(g),n.head==="face")z2(g,n,l);else{let v=n.head==="shemagh"?wt.shemagh():wt.knit(n.headCol||1710618);ct(g,Mi(.105,24,18),v,0,.1,.005,0,0,0,.95,1.17,1.08),ct(g,Mi(.078,18,12),v,0,.045,-.025,0,0,0,1.05,.95,1.05),ct(g,To(.058,.068,.1,12),v,0,-0,.01);let y=new Ae(.1065,20,4,Math.PI+.55,Math.PI-1.1,Math.PI*.43,Math.PI*.1);ct(g,y,l,0,.1,.005,0,0,0,.95,1.17,1.08);for(let E of[-1,1])ct(g,Mi(.012,10,8),wt.eye(),E*.036,.115,-.104,0,0,0,1,.75,.7),ct(g,Mi(.0068,8,6),wt.iris(),E*.036,.115,-.113);ct(g,On([[-.02,.013],[0,.012],[.024,5e-4]],.9,10),v,0,.083,-.11,-.35,0,0),n.head==="shemagh"&&(ct(g,new Ae(.1,18,8,Math.PI*.5-1,2,Math.PI*.5,Math.PI*.42),v,0,.07,.022,-.12,0,0,1.02,1.7,1.12),ct(g,new An(.105,.025,8,22),v,0,.19,0,Math.PI/2,0,0,.95,1.1,1),ct(x,new An(.085,.022,8,20),v,0,.31,0,Math.PI/2,0,0,1.1,1,1))}if(n.shades){for(let v of[-1,1])ct(g,se(.045,.028,.01,.006),wt.lens(1052688,.95),v*.037,.118,-.126);ct(g,se(.11,.008,.008,.003),wt.metal(),0,.128,-.127)}if(i==="CT"){let v=wt.helmet(n.helmet);ct(g,new Ae(.138,28,14,0,Math.PI*2,0,Math.PI*.52),v,0,.135,.01,0,0,0,1,.92,1.1),ct(g,new An(.137,.008,6,30),v,0,.13,.01,Math.PI/2,0,0,1,1.1,1);for(let y of[-1,1])ct(g,se(.015,.03,.12,.005),wt.plastic(2236962),y*.138,.15,0),ct(g,To(.05,.05,.035,16),wt.plastic(2105376),y*.122,.085,.01,0,0,Math.PI/2),ct(g,se(.008,.11,.012,.003),wt.plastic(1579032),y*.115,.14,.01);if(ct(g,se(.06,.04,.025,.008),wt.plastic(2105376),0,.22,-.135),ct(g,se(.03,.02,.012,.004),wt.plastic(2105376),0,.27,.12),n.eyes==="goggles"){ct(g,new An(.128,.012,6,28,Math.PI*1.1),wt.rubber(),0,.12,0,Math.PI/2,0,Math.PI*.95+Math.PI/2-.15);let y=ct(g,se(.13,.045,.02,.012),wt.lens(13148224,.55),0,.118,-.128);y.userData.part=!1}else if(n.eyes==="visor"){let y=ct(g,new Ae(.15,22,10,Math.PI*.5+.35,Math.PI-.7,Math.PI*.32,Math.PI*.3),wt.lens(2240570,.45),0,.12,0,0,0,0,1,1,1.07);y.userData.part=!1}else for(let y of[-1,1]){let E=ct(g,se(.048,.03,.01,.007),wt.lens(3357248,.85),y*.038,.118,-.127);E.userData.part=!1}}let m={},b=n.sleeves==="rolled";for(let v of[-1,1]){let y=new he;y.position.set(v*.2,.2,0),x.add(y);let E=new he;y.add(E),ct(E,Tl(.3,.064,.05,.008,.95),s),Al(E,s,[[-.25,1.02],[-.27,1]],.052),i==="T"&&ct(E,se(.03,.08,.06,.01),wt.web(n.rig),v*.06,-.08,0),i==="CT"&&(ct(E,new We(.06,.06),wt.patch("POLIZEI"),v*.066,-.06,0,0,v*Math.PI/2,0).userData.part=!1);let I=new he;I.position.y=-.3,E.add(I),ct(I,Tl(.27,.05,.038,.008,.95,.8),b?l:s),b?ct(I,On([[-.06,.054],[-.03,.06],[0,.058]],1,14),s,0,-.02,0):Al(I,s,[[-.2,1.05],[-.23,1.08]],.042),i==="CT"&&ct(I,se(.09,.09,.05,.02),wt.rubber(),0,-.01,.045),ct(I,To(.043,.04,.06,12),o,0,-.25,0);let C=new he;C.position.y=-.28,I.add(C),ct(C,se(.04,.095,.085,.018),o,0,-.045,0);for(let U=0;U<4;U++)ct(C,se(.04,.05,.019,.008),o,-v*.012,-.1,-.034+U*.021,.7,0,0);ct(C,se(.03,.055,.03,.012),o,-v*.025,-.04,-.045,.4,0,-v*.4),m[v]={sh:y,upper:E,lower:I,hand:C}}let _=new he;_.position.set(0,.2,0),x.add(_);let M=new he;_.add(M);let R=new he;x.add(R),R.position.set(0,.06,.2);for(let v=0;v<3;v++)ct(R,se(.07,.2,.06,.01),wt.c4(),-.075+v*.075,0,0);ct(R,se(.24,.035,.07,.005),wt.tape(),0,.05,0),ct(R,se(.24,.035,.07,.005),wt.tape(),0,-.06,0),ct(R,se(.1,.06,.03,.008),wt.plastic(2236962),0,0,.04),R.visible=!1;let w=new he;u.add(w),w.position.set(-.17,.02,.06),ct(w,se(.07,.12,.12,.015),wt.web(1713720),0,0,0),w.visible=!1,V0(R),V0(w),N2(h,new Set([R,w,M]));let P=new Di(new gi({map:bl(),color:16765072,blending:En,depthWrite:!1,transparent:!0}));return P.scale.set(.35,.35,1),P.visible=!1,h.add(P),{root:h,body:d,pelvis:u,spine:p,chest:x,head:g,aim:_,gunHolder:M,legs:f,arms:m,backpack:R,kit:w,flash:P,gun:null,gunKey:null,gunType:null,phase:0,deathT:0,flashUntil:0,flinch:0,kick:0,setWeapon(v,y){let E=v?v+(y?"s":""):null;if(E===this.gunKey)return;if(this.gunKey=E,M.clear(),this.gun=null,!v){this.gunType=null;return}let I=L2(E,v,y);M.add(I),this.gun=I,this.gunType=tn[v].type;let C=this.gunType,U=C==="pistol"?[0,-.02,-.4]:C==="knife"?[.17,-.2,-.26]:C==="grenade"?[.17,-.12,-.28]:C==="c4"?[0,-.22,-.3]:[.065,-.035,-.17];M.position.set(...U),M.rotation.set(C==="knife"?-.9:0,0,0)},fire(){this.flashUntil=performance.now()+50,this.kick=1},hit(){this.flinch=1},muzzleWorld(v){return this.gun?this.gun.localToWorld(v.copy(this.gun.userData.muzzle)):h.getWorldPosition(v)},update(v,y,E){if(h.position.copy(v.pos),!v.alive){h.rotation.y=this.bodyYaw??v.yaw,this.updateDeath(v,y);return}this.bodyYaw===void 0&&(this.bodyYaw=v.yaw);let I=Math.hypot(v.vel.x,v.vel.z),C=H=>Math.atan2(Math.sin(H),Math.cos(H)),U=C(v.yaw-this.bodyYaw);if(I>.6?this.turning=!0:Math.abs(U)>.75?this.turning=!0:Math.abs(U)<.08&&(this.turning=!1),this.turning){let H=I>.6?9:5.5;this.bodyYaw=C(this.bodyYaw+U*Math.min(1,y*H)),I<=.6&&v.onGround&&(this.phase+=y*Math.min(9,Math.abs(U)*14))}U=C(v.yaw-this.bodyYaw),h.rotation.y=this.bodyYaw,this.pv||(this.pv={x:v.vel.x,z:v.vel.z,ax:0,az:0});let O=y>0?1/y:0,B=(v.vel.x-this.pv.x)*O,k=(v.vel.z-this.pv.z)*O;this.pv.x=v.vel.x,this.pv.z=v.vel.z;let F=Math.min(1,y*6);this.pv.ax+=(B-this.pv.ax)*F,this.pv.az+=(k-this.pv.az)*F,this.deathT=0,d.rotation.set(0,0,0),d.position.set(0,0,0),M.visible=!0;let X=v.crouchAmt,tt=Math.hypot(v.vel.x,v.vel.z),ot=Math.min(1,tt/5.5),gt=Math.cos(this.bodyYaw),Ft=Math.sin(this.bodyYaw),K=v.vel.x*gt-v.vel.z*Ft,st=v.vel.x*Ft+v.vel.z*gt,xt=Math.hypot(K,st)||1,et=K/xt,Tt=st/xt,Gt=.7+.25*ot;v.onGround&&(this.phase+=tt*y*Math.PI/Gt);let Lt=Math.abs(Math.sin(this.phase))*.035*ot;u.position.y=.98-X*.4-Lt+(v.onGround?0:.02);for(let H of[-1,1]){let j=f[H],it=this.phase+(H>0?Math.PI:0),$=Math.sin(it)*.32*ot,Ut=Math.max(0,Math.cos(it))*.14*ot,pt=H*(.11+X*.04)+et*$,yt=Tt*$+(X>.5&&H>0?.18*X:-.02*X),ee=.085+Ut;v.onGround||(ee=.3+(H>0?.08:0),yt=H>0?.08:-.12);let lt=new T(j.thigh.position.x,j.thigh.position.y,0),Nt=new T(pt,ee-u.position.y,yt),Zt=new T(H*.12,0,-1),Kt=Wf(j.thigh,j.shin,null,lt,Nt,.45,.42,Zt);j.foot.quaternion.copy(Kt).invert()}let Jt=this.gunType&&["rifle","sniper","mg","smg","shotgun"].includes(this.gunType)?-.35:0,nt=v.pitch;this.flinch=Math.max(0,this.flinch-y*5),this.kick=Math.max(0,this.kick-y*12);let ut=Math.max(0,-Tt)*ot,N=et*ot,Ot=this.pv.ax*gt-this.pv.az*Ft,at=this.pv.ax*Ft+this.pv.az*gt,At=Math.max(-.07,Math.min(.07,-at*.006)),dt=Math.max(-.06,Math.min(.06,Ot*.005));d.rotation.set(ut*.05+At,0,-N*.07-dt);let qt=Math.sin(E*1.7)*.012*(1-ot),St=Math.sin(this.phase)*.045*ot;p.rotation.set(X*.22+nt*.22+this.flinch*.15+ut*.08+qt,Jt*.4+U*.5,St*.5),x.rotation.set(nt*.1+qt*.6,Jt*.6+U*.5,-St),g.rotation.set(-X*.12+nt*.35,-Jt,0),_.rotation.order="YXZ",_.rotation.set(nt*.68-X*.22-this.flinch*.15+this.kick*.06,-Jt,0),_.position.z=this.kick*.03;let L=0;if(v.reloadEnd>E){let H=v.curDef(),j=1-(v.reloadEnd-E)/H.reload;L=Math.sin(Math.min(1,Math.max(0,j))*Math.PI),_.rotation.x-=L*.5,_.rotation.z=L*.4}else _.rotation.z=0;v.throwAt&&E<v.throwAt+.3&&(_.rotation.x+=Math.sin(Math.min(1,(E-v.throwAt+.25)*2)*Math.PI)*1.2),h.updateMatrixWorld(!0);let A=this.gun;for(let H of[-1,1]){let j=m[H],it;if(A){let yt=H>0?A.userData.grip:A.userData.fore;it=A.localToWorld(yt.clone()),H<0&&L>.2&&(it=x.localToWorld(new T(-.05,-.05-L*.1,-.2)))}else it=x.localToWorld(new T(H*.22,-.35,-.05));x.worldToLocal(it),it.y+=.04;let $=j.sh.position.clone(),Ut=new T(H*.7,-1,.35),pt=Wf(j.upper,j.lower,j.hand,$,it,.3,.28,Ut)}R.visible=!!v.hasBomb,w.visible=!!v.hasKit,performance.now()<this.flashUntil&&A?(P.visible=!0,h.worldToLocal(this.muzzleWorld(P.position)),P.material.rotation=Math.random()*6):P.visible=!1},updateDeath(v,y){this.deathT=Math.min(1,this.deathT+y*1.25);let E=this.deathT,I=Math.min(1,E*2.2),C=E*E*(3-2*E),U=v.deathDir||1;M.visible=!1,P.visible=!1,u.position.y=.98-I*.55+C*0,d.rotation.set(U*C*(Math.PI/2-.05),0,(U>0?.2:-.2)*C),d.position.y=C*.12;for(let O of[-1,1]){let B=f[O];B.thigh.quaternion.setFromEuler(new Ye(-I*(U>0?.9:.3)*(O>0?1:.6),0,O*.15*C)),B.shin.quaternion.setFromEuler(new Ye(I*(U>0?1.4:.5)*(O>0?1:.7),0,0)),B.foot.quaternion.identity();let k=m[O];k.upper.quaternion.setFromEuler(new Ye(-.3-C*1.2*U,0,O*(.4+C*.9))),k.lower.quaternion.setFromEuler(new Ye(-.3-C*.5,0,0))}p.rotation.set(-C*.2*U,0,0),x.rotation.set(0,0,0),g.rotation.set(-C*.5*U,Math.sin(v.id)*.6*C,0)},dispose(){h.parent&&h.parent.remove(h),M.clear();let v=new Set;h.traverse(y=>{y.isMesh&&(y.geometry.dispose(),y.skeleton&&v.add(y.skeleton))});for(let y of v)y.dispose();P.material.dispose()}}}var ls={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},F2=new cr(-1,1,1,-1,0,1),G0=class extends we{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},H2=new G0,Ln=class{constructor(t){this._mesh=new jt(H2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,F2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ar=class extends un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mn.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ln(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ao=class extends un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rl=class extends un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Cl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Z);this._width=n.width,this._height=n.height,e=new Oe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$e}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ar(ls),this.copyPass.material.blending=on,this.clock=new nl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ao!==void 0&&(o instanceof Ao?n=!0:o instanceof Rl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ro=class extends un{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Yf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Rr=class i extends un{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Z(t.x,t.y):new Z(256,256),this.clearColor=new It(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Oe(r,o,{type:$e}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Oe(r,o,{type:$e});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Oe(r,o,{type:$e});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Yf;this.highPassUniforms=mn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Z(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ls;this.copyUniforms=mn.clone(h.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:En,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new It,this.oldClearAlpha=1,this.basic=new Tn,this.fsQuad=new Ln(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Z(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Rr.BlurDirectionX=new Z(1,0);Rr.BlurDirectionY=new Z(0,1);var Zf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Pl=class extends un{constructor(){super();let t=Zf;this.uniforms=mn.clone(t.uniforms),this.material=new Qa({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ln(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===t0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===e0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===n0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===i0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Co={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Z},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new zt},cameraProjectionMatrixInverse:{value:new zt},cameraWorldMatrix:{value:new zt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new T(-1,-1,-1)},sceneBoxMax:{value:new T(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Po={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Il={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Kf(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=k2(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new T(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ts(s,t,t);return r.wrapS=wn,r.wrapT=wn,r.needsUpdate=!0,r}function k2(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Io={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:W0(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Z},cameraProjectionMatrixInverse:{value:new zt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function W0(i,t,e){let n=V2(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function V2(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new T(Math.cos(r),Math.sin(r),o))}return n}var Dl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,p=t-u,x=e-f,g,m;p>x?(g=1,m=0):(g=0,m=1);let b=p-g+h,_=x-m+h,M=p-1+2*h,R=x-1+2*h,w=l&255,P=c&255,S=this.perm[w+this.perm[P]]%12,v=this.perm[w+g+this.perm[P+m]]%12,y=this.perm[w+1+this.perm[P+1]]%12,E=.5-p*p-x*x;E<0?n=0:(E*=E,n=E*E*this.dot(this.grad3[S],p,x));let I=.5-b*b-_*_;I<0?s=0:(I*=I,s=I*I*this.dot(this.grad3[v],b,_));let C=.5-M*M-R*R;return C<0?r=0:(C*=C,r=C*C*this.dot(this.grad3[y],M,R)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(n+c),f=1/6,p=(h+d+u)*f,x=h-p,g=d-p,m=u-p,b=t-x,_=e-g,M=n-m,R,w,P,S,v,y;b>=_?_>=M?(R=1,w=0,P=0,S=1,v=1,y=0):b>=M?(R=1,w=0,P=0,S=1,v=0,y=1):(R=0,w=0,P=1,S=1,v=0,y=1):_<M?(R=0,w=0,P=1,S=0,v=1,y=1):b<M?(R=0,w=1,P=0,S=0,v=1,y=1):(R=0,w=1,P=0,S=1,v=1,y=0);let E=b-R+f,I=_-w+f,C=M-P+f,U=b-S+2*f,O=_-v+2*f,B=M-y+2*f,k=b-1+3*f,F=_-1+3*f,X=M-1+3*f,tt=h&255,ot=d&255,gt=u&255,Ft=this.perm[tt+this.perm[ot+this.perm[gt]]]%12,K=this.perm[tt+R+this.perm[ot+w+this.perm[gt+P]]]%12,st=this.perm[tt+S+this.perm[ot+v+this.perm[gt+y]]]%12,xt=this.perm[tt+1+this.perm[ot+1+this.perm[gt+1]]]%12,et=.6-b*b-_*_-M*M;et<0?s=0:(et*=et,s=et*et*this.dot3(this.grad3[Ft],b,_,M));let Tt=.6-E*E-I*I-C*C;Tt<0?r=0:(Tt*=Tt,r=Tt*Tt*this.dot3(this.grad3[K],E,I,C));let Gt=.6-U*U-O*O-B*B;Gt<0?o=0:(Gt*=Gt,o=Gt*Gt*this.dot3(this.grad3[st],U,O,B));let Lt=.6-k*k-F*F-X*X;return Lt<0?a=0:(Lt*=Lt,a=Lt*Lt*this.dot3(this.grad3[xt],k,F,X)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,u,f,p,x=(t+e+n+s)*l,g=Math.floor(t+x),m=Math.floor(e+x),b=Math.floor(n+x),_=Math.floor(s+x),M=(g+m+b+_)*c,R=g-M,w=m-M,P=b-M,S=_-M,v=t-R,y=e-w,E=n-P,I=s-S,C=v>y?32:0,U=v>E?16:0,O=y>E?8:0,B=v>I?4:0,k=y>I?2:0,F=E>I?1:0,X=C+U+O+B+k+F,tt=o[X][0]>=3?1:0,ot=o[X][1]>=3?1:0,gt=o[X][2]>=3?1:0,Ft=o[X][3]>=3?1:0,K=o[X][0]>=2?1:0,st=o[X][1]>=2?1:0,xt=o[X][2]>=2?1:0,et=o[X][3]>=2?1:0,Tt=o[X][0]>=1?1:0,Gt=o[X][1]>=1?1:0,Lt=o[X][2]>=1?1:0,Jt=o[X][3]>=1?1:0,nt=v-tt+c,ut=y-ot+c,N=E-gt+c,Ot=I-Ft+c,at=v-K+2*c,At=y-st+2*c,dt=E-xt+2*c,qt=I-et+2*c,St=v-Tt+3*c,L=y-Gt+3*c,A=E-Lt+3*c,H=I-Jt+3*c,j=v-1+4*c,it=y-1+4*c,$=E-1+4*c,Ut=I-1+4*c,pt=g&255,yt=m&255,ee=b&255,lt=_&255,Nt=a[pt+a[yt+a[ee+a[lt]]]]%32,Zt=a[pt+tt+a[yt+ot+a[ee+gt+a[lt+Ft]]]]%32,Kt=a[pt+K+a[yt+st+a[ee+xt+a[lt+et]]]]%32,Bt=a[pt+Tt+a[yt+Gt+a[ee+Lt+a[lt+Jt]]]]%32,fe=a[pt+1+a[yt+1+a[ee+1+a[lt+1]]]]%32,Qt=.6-v*v-y*y-E*E-I*I;Qt<0?h=0:(Qt*=Qt,h=Qt*Qt*this.dot4(r[Nt],v,y,E,I));let ve=.6-nt*nt-ut*ut-N*N-Ot*Ot;ve<0?d=0:(ve*=ve,d=ve*ve*this.dot4(r[Zt],nt,ut,N,Ot));let z=.6-at*at-At*At-dt*dt-qt*qt;z<0?u=0:(z*=z,u=z*z*this.dot4(r[Kt],at,At,dt,qt));let vt=.6-St*St-L*L-A*A-H*H;vt<0?f=0:(vt*=vt,f=vt*vt*this.dot4(r[Bt],St,L,A,H));let J=.6-j*j-it*it-$*$-Ut*Ut;return J<0?p=0:(J*=J,p=J*J*this.dot4(r[fe],j,it,$,Ut)),27*(h+d+u+f+p)}};var Cr=class i extends un{constructor(t,e,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Kf(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Oe(this.width,this.height,{type:$e}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new me({defines:Object.assign({},Co.defines),uniforms:mn.clone(Co.uniforms),vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new $a,this.normalMaterial.blending=on,this.pdMaterial=new me({defines:Object.assign({},Io.defines),uniforms:mn.clone(Io.uniforms),vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new me({defines:Object.assign({},Po.defines),uniforms:mn.clone(Po.uniforms),vertexShader:Po.vertexShader,fragmentShader:Po.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new me({uniforms:mn.clone(ls.uniforms),vertexShader:ls.vertexShader,fragmentShader:ls.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:sl,blendDst:xr,blendEquation:qn,blendSrcAlpha:il,blendDstAlpha:xr,blendEquationAlpha:qn}),this.blendMaterial=new me({uniforms:mn.clone(Il.uniforms),vertexShader:Il.vertexShader,fragmentShader:Il.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Qh,blendSrc:sl,blendDst:xr,blendEquation:qn,blendSrcAlpha:il,blendDstAlpha:xr,blendEquationAlpha:qn}),this.fsQuad=new Ln(null),this.originalClearColor=new It,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new ur,this.depthTexture.format=Ji,this.depthTexture.type=ji,this.normalRenderTarget=new Oe(this.width,this.height,{minFilter:an,magFilter:an,type:$e,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=W0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=on,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new Dl,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new ts(s,t,t,Bn,ii);return r.wrapS=wn,r.wrapT=wn,r.needsUpdate=!0,r}};Cr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Do={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Z(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Lo={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Z(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Ll={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Z(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Ul=class extends un{constructor(t,e){super(),this.edgesRT=new Oe(t,e,{depthBuffer:!1,type:$e}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Oe(t,e,{depthBuffer:!1,type:$e}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new vn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=Yn,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new vn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=an,this.searchTexture.minFilter=an,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=mn.clone(Do.uniforms),this.uniformsEdges.resolution.value.set(1/t,1/e),this.materialEdges=new me({defines:Object.assign({},Do.defines),uniforms:this.uniformsEdges,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader}),this.uniformsWeights=mn.clone(Lo.uniforms),this.uniformsWeights.resolution.value.set(1/t,1/e),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new me({defines:Object.assign({},Lo.defines),uniforms:this.uniformsWeights,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader}),this.uniformsBlend=mn.clone(Ll.uniforms),this.uniformsBlend.resolution.value.set(1/t,1/e),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new me({uniforms:this.uniformsBlend,vertexShader:Ll.vertexShader,fragmentShader:Ll.fragmentShader}),this.fsQuad=new Ln(null)}render(t,e,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,t.setRenderTarget(this.edgesRT),this.clear&&t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.materialWeights,t.setRenderTarget(this.weightsRT),this.clear&&t.clear(),this.fsQuad.render(t),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.fsQuad.render(t))}setSize(t,e){this.edgesRT.setSize(t,e),this.weightsRT.setSize(t,e),this.materialEdges.uniforms.resolution.value.set(1/t,1/e),this.materialWeights.uniforms.resolution.value.set(1/t,1/e),this.materialBlend.uniforms.resolution.value.set(1/t,1/e)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var G2=`
varying vec3 vWPos;
float rh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float rn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(rh(i), rh(i + vec2(1.0, 0.0)), u.x), mix(rh(i + vec2(0.0, 1.0)), rh(i + vec2(1.0, 1.0)), u.x), u.y); }
float rf(vec2 p){ return rn(p) * 0.5 + rn(p * 2.03 + 7.1) * 0.25 + rn(p * 4.07 + 3.3) * 0.125 + rn(p * 8.13 + 1.7) * 0.0625; }
`,W2=`
  {
    vec2 hp = vec2(vWPos.x + vWPos.z, vWPos.y);
    float macro = rf(vec2(vWPos.x * 0.9 + vWPos.z * 1.1, vWPos.y * 0.7) * 0.09);
    diffuseColor.rgb *= mix(0.8, 1.1, macro);
    // aufgespritzter Schmutz am Fu\xDF der Wand
    float edge = 0.7 + 0.9 * rn(hp * vec2(0.9, 0.5));
    float grime = 1.0 - smoothstep(0.0, edge, vWPos.y);
    diffuseColor.rgb *= mix(1.0, 0.66, grime * 0.85);
    diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0, 0.92, 0.82), grime * 0.6);
    // Laufspuren von Regen und Rost
    float st = rn(vec2(hp.x * 3.1, hp.y * 0.07 + rn(vec2(hp.x * 3.1, 0.0)) * 3.0));
    st = pow(st, 5.0) * smoothstep(0.8, 3.0, vWPos.y);
    diffuseColor.rgb *= 1.0 - st * 0.35;
    // feine Flecken
    float sp = rn(hp * 6.0);
    diffuseColor.rgb *= 0.96 + 0.08 * sp;
  }
`,X2=`
  {
    float macro = rf(vWPos.xz * 0.055);
    float pch = smoothstep(0.45, 0.7, rf(vWPos.xz * 0.16 + 13.0));
    diffuseColor.rgb *= mix(0.82, 1.1, macro);
    // dunklere, verdichtete Stellen (Trampelpfade, \xD6l, Feuchtigkeit)
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.78, 0.74, 0.7), pch * 0.55);
    float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.85 + 0.25 * macro);
  }
`,q2=`
  {
    float macro = rf(vec2(vWPos.x + vWPos.y * 0.7, vWPos.z - vWPos.y * 0.5) * 0.35);
    diffuseColor.rgb *= mix(0.86, 1.08, macro);
  }
`,Y2=`
  {
    float wet = smoothstep(0.55, 0.75, rf(vWPos.xz * 0.16 + 13.0));
    roughnessFactor = clamp(roughnessFactor - wet * 0.18, 0.05, 1.0);
  }
`,Z2=`
  vec2 pomUv = vMapUv;
  {
    vec3 Vw = cameraPosition - vWPos;
    float dist = length(Vw);
    float fade = 1.0 - smoothstep(9.0, 22.0, dist);
    vec3 dp1 = dFdx(vWPos), dp2 = dFdy(vWPos);
    vec2 duv1 = dFdx(vMapUv), duv2 = dFdy(vMapUv);
    vec3 nc = cross(dp1, dp2);
    if (fade > 0.0 && dot(nc, nc) > 1e-16) {
      vec3 V = Vw / dist;
      vec3 N = normalize(nc);
      if (dot(N, V) < 0.0) N = -N;
      vec3 dp2perp = cross(dp2, N), dp1perp = cross(N, dp1);
      float det = dot(dp1, dp2perp);
      if (abs(det) > 1e-14) {
        vec3 gu = (dp2perp * duv1.x + dp1perp * duv2.x) / det;
        vec3 gv = (dp2perp * duv1.y + dp1perp * duv2.y) / det;
        float vn = max(dot(V, N), 0.18);
        vec2 offMax = vec2(dot(gu, -V), dot(gv, -V)) * (pomDepth * fade / vn);
        float L = mix(12.0, 6.0, vn);
        float dl = 1.0 / L;
        vec2 dOff = offMax * dl;
        vec2 uv = vMapUv;
        float cd = 0.0;
        float hd = 1.0 - textureGrad(pomHeight, uv, duv1, duv2).r;
        for (int i = 0; i < 12; i++) {
          if (cd >= hd || float(i) >= L) break;
          uv += dOff; cd += dl;
          hd = 1.0 - textureGrad(pomHeight, uv, duv1, duv2).r;
        }
        vec2 prevUv = uv - dOff;
        float after = hd - cd;
        float before = (1.0 - textureGrad(pomHeight, prevUv, duv1, duv2).r) - (cd - dl);
        float w = after / (after - before + 1e-5);
        pomUv = mix(uv, prevUv, clamp(w, 0.0, 1.0));
        // Selbstverschattung der Vertiefungen: tiefere Stellen etwas dunkler
        pomAO = 1.0 - (1.0 - textureGrad(pomHeight, pomUv, duv1, duv2).r) * 0.35 * fade;
      }
    }
  }
`,jf=`
  normal = normalize(mix(normal, nonPerturbedNormal, smoothstep(14.0, 55.0, length(cameraPosition - vWPos)) * 0.75));
`,Qf=!0;function $f(i){Qf=i!=="low"}function en(i,t="generic",e=null){let n=i.onBeforeCompile,s=!!(e&&e.tex&&Qf&&i.map);return s&&(i.userData.pomUniforms={pomHeight:{value:e.tex},pomDepth:{value:e.depth}}),i.onBeforeCompile=(r,o)=>{n&&n(r,o),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <project_vertex>",`#include <project_vertex>
  {
    vec4 wp = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      wp = instanceMatrix * wp;
    #endif
    vWPos = (modelMatrix * wp).xyz;
  }`);let a=t==="wall"?W2:t==="ground"?X2:q2,l=r.fragmentShader.replace("#include <common>",`#include <common>
`+G2+(s?`
uniform sampler2D pomHeight; uniform float pomDepth;`:""));if(s){Object.assign(r.uniforms,i.userData.pomUniforms);let c=$t.map_fragment.replaceAll("vMapUv","pomUv"),h=$t.normal_fragment_maps.replaceAll("vNormalMapUv","(pomUv + vNormalMapUv - vMapUv)");l=l.replace("#include <map_fragment>",`float pomAO = 1.0;
`+Z2+c+`
diffuseColor.rgb *= pomAO;
`+a).replace("#include <normal_fragment_maps>",h+jf)}else l=l.replace("#include <map_fragment>",`#include <map_fragment>
`+a),i.normalMap&&(l=l.replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>"+jf));t==="ground"&&(l=l.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+Y2)),r.fragmentShader=l},i.customProgramCacheKey=()=>"weather-"+t+(s?"-pom":""),i.needsUpdate=!0,i}function tp(i=.45){return new Ar({uniforms:{tDiffuse:{value:null},time:{value:0},res:{value:new Z(1280,720)},sharp:{value:i}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float time, sharp; uniform vec2 res; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        // Kontrastadaptives Nachsch\xE4rfen (gegen weiches, verwaschenes Bild)
        vec2 px = 1.0 / res;
        vec3 a = texture2D(tDiffuse, vUv + vec2(0.0, -px.y)).rgb, b = texture2D(tDiffuse, vUv + vec2(-px.x, 0.0)).rgb;
        vec3 d2 = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb, e = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb;
        vec3 mn = min(min(min(a, b), min(d2, e)), c), mx = max(max(max(a, b), max(d2, e)), c);
        vec3 amp = clamp(min(mn, 1.0 - mx) / max(mx, 1e-4), 0.0, 1.0);
        vec3 w = -sqrt(amp) * sharp * 0.2;
        c = clamp((c + (a + b + d2 + e) * w) / (1.0 + 4.0 * w), 0.0, 1.0);
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        // Dunstschleier entfernen: Schwarzpunkt leicht absenken, S\xE4ttigung leicht anheben
        c = max(c - 0.018, 0.0) * 1.03;
        c = mix(vec3(l), c, 1.06);
        c += vec3(0.025, 0.012, -0.02) * smoothstep(0.45, 1.0, l);
        c += vec3(-0.012, 0.0, 0.018) * (1.0 - smoothstep(0.0, 0.35, l));
        // sanfte S-Kurve
        c = clamp(c, 0.0, 1.0);
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.34);
        // Vignette
        vec2 d = vUv - 0.5; d.x *= res.x / res.y;
        c *= 1.0 - smoothstep(0.35, 1.15, length(d)) * 0.42;
        // feines, ruhendes Dithering gegen Farbstufen (nicht animiert -> kein Flimmern)
        c += (h(vUv * res) - 0.5) * 0.004;
        gl_FragColor = vec4(c, 1.0);
      }`})}var Jf="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Nl=class extends un{constructor(t,e,n,s){super(),this.scene=t,this.camera=e,this.sky=n,this.sunDir=s,this.needsSwap=!0,this.occRT=new Oe(320,180),this.rayRT=new Oe(320,180,{type:$e}),this.black=new Tn({color:0,fog:!1}),this.sunUv=new Z(.5,.5),this.rayMat=new me({uniforms:{tOcc:{value:null},sunPos:{value:this.sunUv},aspect:{value:16/9}},vertexShader:Jf,fragmentShader:`
        uniform sampler2D tOcc; uniform vec2 sunPos; uniform float aspect; varying vec2 vUv;
        void main(){
          vec2 stepv = (vUv - sunPos) / 56.0;
          vec2 uv = vUv;
          float decay = 1.0, sum = 0.0;
          for (int i = 0; i < 56; i++) {
            uv -= stepv;
            vec2 d = (uv - sunPos) * vec2(aspect, 1.0);
            float sunMask = exp(-dot(d, d) * 7.0);
            sum += texture2D(tOcc, uv).r * sunMask * decay;
            decay *= 0.962;
          }
          gl_FragColor = vec4(vec3(sum / 22.0), 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.compMat=new me({uniforms:{tDiffuse:{value:null},tRays:{value:null},tOcc:{value:null},sunPos:{value:this.sunUv},aspect:{value:16/9},strength:{value:0}},vertexShader:Jf,fragmentShader:`
        uniform sampler2D tDiffuse, tRays, tOcc; uniform vec2 sunPos; uniform float aspect, strength; varying vec2 vUv;
        float ring(vec2 uv, vec2 c, float r, float soft){ float d = length((uv - c) * vec2(aspect, 1.0)); return 1.0 - smoothstep(r * soft, r, d); }
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          // ung\xFCltige Werte entfernen (sonst schwarze Bl\xF6cke durch das Bloom)
          if (!(c.r >= 0.0) || !(c.g >= 0.0) || !(c.b >= 0.0) || c.r > 6e4 || c.g > 6e4 || c.b > 6e4) c = vec3(0.5, 0.45, 0.4);
          c = min(c, vec3(64.0));
          if (strength > 0.001) {
            // Sichtbarkeit der Sonne (nicht von W\xE4nden verdeckt)
            float vis = 0.0;
            for (int i = 0; i < 9; i++) {
              vec2 o = vec2(float(i % 3) - 1.0, float(i / 3) - 1.0) * 0.012;
              vis += texture2D(tOcc, sunPos + o).r;
            }
            vis /= 9.0;
            float onScreen = smoothstep(-0.15, 0.1, min(min(sunPos.x, sunPos.y), min(1.0 - sunPos.x, 1.0 - sunPos.y)));
            vis *= onScreen;
            vec3 rays = vec3(1.0, 0.84, 0.6) * texture2D(tRays, vUv).r;
            c += rays * strength * 0.45;
            // Sonnenhof und anamorpher Streifen
            vec2 d = (vUv - sunPos) * vec2(aspect, 1.0);
            float ds = length(d);
            c += vec3(1.0, 0.9, 0.72) * (exp(-ds * ds * 22.0) * 0.25 + exp(-ds * 7.0) * 0.06) * vis * strength;
            c += vec3(0.85, 0.9, 1.0) * exp(-abs(d.y) * 220.0) * exp(-abs(d.x) * 2.2) * 0.25 * vis * strength;
            // Blendenflecke entlang der Linie Sonne -> Bildmitte
            vec2 axis = vec2(0.5) - sunPos;
            vec3 g = vec3(0.0);
            g += vec3(0.9, 0.6, 0.3) * ring(vUv, sunPos + axis * 0.55, 0.035, 0.4) * 0.5;
            g += vec3(0.4, 0.7, 1.0) * ring(vUv, sunPos + axis * 0.95, 0.06, 0.8) * 0.25;
            g += vec3(0.5, 1.0, 0.6) * ring(vUv, sunPos + axis * 1.25, 0.02, 0.3) * 0.45;
            g += vec3(1.0, 0.5, 0.8) * ring(vUv, sunPos + axis * 1.6, 0.11, 0.9) * 0.18;
            g += vec3(0.7, 0.8, 1.0) * ring(vUv, sunPos + axis * 2.0, 0.045, 0.6) * 0.3;
            float hoop = 1.0 - smoothstep(0.0, 0.012, abs(length((vUv - (sunPos + axis * 1.0)) * vec2(aspect, 1.0)) - 0.32));
            g += vec3(0.6, 0.75, 1.0) * hoop * 0.06;
            c += g * vis * strength * 0.5;
          }
          gl_FragColor = vec4(c, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.rayQuad=new Ln(this.rayMat),this.compQuad=new Ln(this.compMat),this._v=new T,this._f=new T,this._c=new It}setSize(t,e){this.occRT.setSize(Math.max(64,t>>2),Math.max(36,e>>2)),this.rayRT.setSize(Math.max(64,t>>2),Math.max(36,e>>2)),this.rayMat.uniforms.aspect.value=this.compMat.uniforms.aspect.value=t/e}render(t,e,n){let s=this.camera,r=this._v.copy(this.sunDir).multiplyScalar(500).add(s.position);s.getWorldDirection(this._f);let o=this._f.dot(this.sunDir);r.project(s);let a=0;if(o>.05&&this.sky){this.sunUv.set(r.x*.5+.5,r.y*.5+.5),a=Math.min(1,(o-.05)/.5);let c=this.scene,h=c.overrideMaterial,d=c.fog,u=c.background,f=this.sky?this.sky.visible:!1;t.getClearColor(this._c);let p=t.getClearAlpha();c.overrideMaterial=this.black,c.fog=null,c.background=null,this.sky&&(this.sky.visible=!1),t.setRenderTarget(this.occRT),t.setClearColor(16777215,1),t.clear(),t.render(c,s),c.overrideMaterial=h,c.fog=d,c.background=u,this.sky&&(this.sky.visible=f),t.setClearColor(this._c,p),this.rayMat.uniforms.tOcc.value=this.occRT.texture,t.setRenderTarget(this.rayRT),t.clear(),this.rayQuad.render(t)}let l=this.compMat.uniforms;l.tDiffuse.value=n.texture,l.tRays.value=this.rayRT.texture,l.tOcc.value=this.occRT.texture,l.strength.value=a,t.setRenderTarget(this.renderToScreen?null:e),this.compQuad.render(t)}};var ci=new T(.62,.57,.38).normalize(),K2=`varying vec3 vDir;
void main(){ vDir = normalize((modelMatrix*vec4(position,0.0)).xyz); vec4 p = projectionMatrix*viewMatrix*vec4((modelMatrix*vec4(position,1.0)).xyz,1.0); gl_Position = p.xyww; }`,j2=`varying vec3 vDir; uniform vec3 sunDir; uniform float time;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<6;i++){ s+=a*n(p); p*=2.03; a*=0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float y = max(d.y, 0.0);
  vec3 zen = vec3(0.16,0.38,0.74), mid = vec3(0.42,0.62,0.86), hor = vec3(0.92,0.86,0.76);
  vec3 col = mix(hor, mid, smoothstep(0.0, 0.25, y));
  col = mix(col, zen, smoothstep(0.25, 1.0, y));
  float sd = max(dot(d, sunDir), 0.0);
  col += vec3(1.0,0.85,0.6) * pow(sd, 12.0) * 0.35 + vec3(1.0,0.95,0.85) * pow(sd, 1200.0) * 30.0;
  // Wolken
  if (d.y > 0.0) {
    vec2 uv = d.xz / (d.y + 0.12) * 1.6 + vec2(time*0.004, time*0.002);
    float c = fbm(uv*1.2);
    c = smoothstep(0.52, 0.82, c) * smoothstep(0.0, 0.18, d.y);
    vec3 cc = mix(vec3(0.86,0.84,0.82), vec3(1.0,0.97,0.92), pow(sd, 3.0));
    col = mix(col, cc, c * 0.85);
  }
  // Dunst am Horizont
  col = mix(col, vec3(0.88,0.82,0.72), (1.0 - smoothstep(0.0, 0.08, abs(d.y))) * 0.6);
  if (d.y < 0.0) col = mix(vec3(0.82,0.74,0.62), vec3(0.6,0.52,0.42), smoothstep(0.0,-0.3,d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;function X0(){let i=new me({vertexShader:K2,fragmentShader:j2,side:Sn,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:ci.clone()},time:{value:0}}}),t=new jt(new Ae(900,48,24),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function ep(i){let t=new hr(i),e=new $i;e.add(X0());let n=new jt(new We(4e3,4e3),new Tn({color:12163696}));n.rotation.x=-Math.PI/2,n.position.y=-2,e.add(n);let s=t.fromScene(e,.02,1,2e3);return t.dispose(),s.texture}function np(i,t){let e=new gr(12375807,11044448,.75);i.add(e);let n=new ns(16773596,3.4);n.castShadow=t!=="low";let s=t==="ultra"?4096:2048;n.shadow.mapSize.set(s,s);let r=n.shadow.camera,o=t==="ultra"?55:48;r.left=-o,r.right=o,r.top=o,r.bottom=-o,r.near=1,r.far=260,n.shadow.bias=-4e-4,n.shadow.normalBias=.04,n.shadow.radius=2,i.add(n,n.target);let a=new ns(16767144,.55);return a.position.copy(ci).multiplyScalar(-1).setY(.3),i.add(a),{hemi:e,sun:n,bounce:a,follow(l){let c=o*2/s,h=Math.round(l.x/c)*c,d=Math.round(l.z/c)*c;n.target.position.set(h,0,d),n.position.set(h+ci.x*120,ci.y*120,d+ci.z*120),n.target.updateMatrixWorld()}}}function ip(i,t,e,n,s,r,o){let a=i.getDrawingBufferSize(new Z),l=new Oe(a.x,a.y,{type:$e,samples:r==="ultra"?4:0}),c=new Cl(i,l),h=new Ro(t,e);c.addPass(h);let d=null,u=1;r==="ultra"&&(d=new Cr(t,e,a.x*u,a.y*u),d.output=Cr.OUTPUT.Default,d.blendIntensity=1,d.updateGtaoMaterial({radius:.9,distanceExponent:1.6,thickness:2,scale:1.15,samples:12}),d.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),c.addPass(d));let f=new Ro(n,s);f.clear=!1,f.clearDepth=!0,c.addPass(f);let p=new Nl(t,e,o,ci);p.setSize(a.x,a.y),c.addPass(p);let x=new Rr(new Z(a.x,a.y),.28,.5,.92);c.addPass(x),c.addPass(new Pl),r!=="ultra"&&c.addPass(new Ul(a.x,a.y));let g=tp(r==="ultra"?.2:.28);return g.uniforms.res.value.set(a.x,a.y),c.addPass(g),{composer:c,vm:f,gtao:d,grade:g,setSize(m,b){c.setSize(m,b);let _=i.getPixelRatio();d&&d.setSize(m*_*u,b*_*u),p&&p.setSize(m*_,b*_),g.uniforms.res.value.set(m*i.getPixelRatio(),b*i.getPixelRatio())}}}function sp(i){let e=new Float32Array(1800);for(let c=0;c<600;c++)e[c*3]=(Math.random()-.5)*40,e[c*3+1]=Math.random()*7,e[c*3+2]=(Math.random()-.5)*40;let n=new we;n.setAttribute("position",new Le(e,3));let s=document.createElement("canvas");s.width=s.height=32;let r=s.getContext("2d"),o=r.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.5,"rgba(255,255,255,0.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32);let a=new no({color:16773328,size:.035,map:new Ne(s),transparent:!0,opacity:.5,depthWrite:!1,blending:En});a.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  gl_PointSize = min(gl_PointSize, 3.5);`)};let l=new ka(n,a);return l.frustumCulled=!1,i.add(l),{update(c,h,d){let u=n.attributes.position.array;for(let f=0;f<600;f++){let p=u[f*3]+Math.sin(d*.3+f)*c*.15+c*.25,x=u[f*3+1]+Math.cos(d*.2+f*1.3)*c*.06,g=u[f*3+2]+c*.1;p-h.x>20&&(p-=40),p-h.x<-20&&(p+=40),g-h.z>20&&(g-=40),g-h.z<-20&&(g+=40),x>7&&(x=0),x<0&&(x=7),u[f*3]=p,u[f*3+1]=x,u[f*3+2]=g}n.attributes.position.needsUpdate=!0}}}function Wt(i,t,e=0){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var Gn=i=>i==="#"||i==="D";var Y0=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s){let r=this.p.length/3;for(let o=0;o<4;o++)this.p.push(t[o][0],t[o][1],t[o][2]),this.n.push(e[0],e[1],e[2]),this.uv.push(n[o][0],n[o][1]),this.c.push(s[o],s[o],s[o]);this.i.push(r,r+1,r+2,r,r+2,r+3)}build(){if(!this.p.length)return null;let t=new we;return t.setAttribute("position",new Yt(this.p,3)),t.setAttribute("normal",new Yt(this.n,3)),t.setAttribute("uv",new Yt(this.uv,2)),t.setAttribute("color",new Yt(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}},No=class{constructor(){this.parts=new Map}add(t,e,n){let s=(e.index,e.clone());s.applyMatrix4(n);for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.attributes.uv||s.setAttribute("uv",new Yt(new Float32Array(s.attributes.position.count*2),2)),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}build(t,e,n=!0){let s=[];for(let[r,o]of this.parts){let a=ai(o.map(c=>{if(!c.index){let h=c.attributes.position.count,d=new(h>65535?Uint32Array:Uint16Array)(h);for(let u=0;u<h;u++)d[u]=u;c.setIndex(new Le(d,1))}return c}),!1);if(!a){console.warn("merge failed",r);continue}let l=new jt(a,e[r]);l.name=r,l.castShadow=n&&!r.startsWith("glass")&&!r.startsWith("lamp")&&r!=="cable",l.receiveShadow=!0,t.add(l),s.push(l)}return s}},J2=()=>new zt,bt=(i,t,e,n=0,s=0,r=0,o=1,a=1,l=1)=>J2().compose(new T(i,t,e),new Ue().setFromEuler(new Ye(s,n,r,"YXZ")),new T(o,a,l));function Uo(i,t,e){let n=i*2,s=n+2,r=t*2,o=r+2;switch(e){case 0:return{o:[s,o],t:[0,-1],n:[1,0],nb:[i+1,t]};case 1:return{o:[n,r],t:[0,1],n:[-1,0],nb:[i-1,t]};case 2:return{o:[n,o],t:[1,0],n:[0,1],nb:[i,t+1]};default:return{o:[s,r],t:[-1,0],n:[0,-1],nb:[i,t-1]}}}var Z0={wueste:{pv:0},mediterran:{pv:4},toskana:{pv:8},dschungel:{temple:!0,ground:"jungle",noDrift:!0,ruins:!0,outer:6187580,water:3824186,quay:"stoneV"},werft:{pv:12,ground:"asphalt",noDrift:!0,noAwning:!0,outer:9342086,water:2772056,quay:"quayV",containers:!0}},ge=Z0.wueste;function op(i,t){ge=Z0[sn.theme]||Z0.wueste;let e=ge.ground==="jungle"?yf():ge.ground==="asphalt"?vf():C0(),n={plaster:[0,1,2,3].map(S=>ge.temple?w0(S):ge.containers&&S<3?T0([10132632,6978696,10116164][S]):wr(S+(ge.pv||0))),stone:R0(),sand:e,cobbles:ge.containers?So():P0(),flag:I0(),concrete:So(),crate:[0,1,2].map(S=>Mo(S)),door:D0(),burlap:L0(),bark:U0(),grass:ge.temple?e:N0()},s=(S,v={})=>new te({map:S.map,normalMap:S.normalMap,roughness:.92,...v}),r={plaster0:s(n.plaster[0],{vertexColors:!0}),plaster1:s(n.plaster[1],{vertexColors:!0}),plaster2:s(n.plaster[2],{vertexColors:!0}),plaster3:s(n.plaster[3],{vertexColors:!0}),stoneV:s(n.stone,{vertexColors:!0,color:ge.containers?10526360:16777215}),doorV:s(n.door,{vertexColors:!0,roughness:.8}),flagV:s(n.flag,{vertexColors:!0,color:13482908}),sandF:s(n.sand,{vertexColors:!0,roughness:1}),cobF:s(n.cobbles,{vertexColors:!0,roughness:.88,color:ge.containers?13157562:14077112}),conF:s(n.concrete,{vertexColors:!0,color:15128248,roughness:1,envMapIntensity:.5}),flagF:s(n.flag,{vertexColors:!0,roughness:.82,color:13483942}),grassF:s(n.grass,{vertexColors:!0,roughness:1,color:ge.temple?11583624:16777215}),quayV:s(So(),{vertexColors:!0,color:11842218}),stone:s(n.stone,{color:ge.containers?10526360:16777215}),concrete:s(n.concrete),door:s(n.door,{roughness:.8}),wood:s(n.crate[1],{roughness:.85}),bark:s(n.bark),glass:new te({color:1581610,roughness:.08,metalness:.9}),glassDark:new te({color:855825,roughness:.6}),iron:new te({color:4867908,roughness:.55,metalness:.55}),pipe:new te({color:10131600,roughness:.6,metalness:.35}),metalLight:new te({color:12567234,roughness:.4,metalness:.7}),craneP:new te({color:13148208,roughness:.6,metalness:.3}),cable:new te({color:1381653,roughness:.7}),lamp:new te({color:16767392,emissive:16760944,emissiveIntensity:2.5}),leaf:new te({map:Mf(),alphaTest:.45,side:rn,roughness:.75}),bush:new te({color:4871724,roughness:.85}),pot:new te({color:9067074,roughness:.95}),water:new te({color:2376766,roughness:.05,metalness:.2}),river:new pr({color:ge.water||2376766,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,normalMap:A0(),normalScale:new Z(.25,.25),clearcoatNormalMap:A0(),clearcoatNormalScale:new Z(.15,.15),envMapIntensity:1.6}),awnR:s(yl("#b8382c","#e9dfca"),{side:rn,roughness:.95}),awnB:s(yl("#2c5e8a","#e9dfca"),{side:rn,roughness:.95}),awnG:s(yl("#4c6a34","#e0d6b6"),{side:rn,roughness:.95}),burlap:s(n.burlap,{roughness:1}),roofTop:s(n.concrete,{vertexColors:!0,color:sn.theme==="toskana"?12087630:14272936}),tile:new te({color:11097658,roughness:.78}),cypress:new te({color:2898978,roughness:.95}),vine:new te({color:5597230,roughness:.9})};[0,1,2,3].forEach(S=>{r["plasterS"+S]=s(n.plaster[S])});for(let S of["plaster0","plaster1","plaster2","plaster3"])r[S].normalScale.set(1.2,1.2);r.cobF.normalScale.set(1.4,1.4);let o=(S,v)=>({tex:S.heightMap,depth:v});[0,1,2,3].forEach(S=>{en(r["plaster"+S],"wall",o(n.plaster[S],.014)),en(r["plasterS"+S],"wall")}),en(r.stoneV,"wall",o(n.stone,.03)),en(r.stone,"wall",o(n.stone,.03)),en(r.doorV,"wall",o(n.door,.01)),en(r.door,"wall",o(n.door,.01)),en(r.roofTop,"wall",o(n.concrete,.008)),en(r.concrete,"wall",o(n.concrete,.008)),en(r.sandF,"ground",o(n.sand,ge.temple?.006:.018)),en(r.cobF,"ground",o(n.cobbles,.04)),en(r.conF,"ground",o(n.concrete,.008)),en(r.grassF,"ground",o(n.grass,.012)),ge.temple&&(r.sandF.color.setScalar(1.3),r.grassF.color.multiplyScalar(1.25),r.sandF.normalScale.set(.45,.45),r.grassF.normalScale.set(.45,.45)),en(r.flagV,"ground",o(n.flag,.025)),en(r.flagF,"ground",o(n.flag,.025)),en(r.wood,"generic",o(n.crate[1],.012));for(let S of["burlap","bark","pot","tile"])en(r[S],"generic");let a={},l=S=>a[S]||(a[S]=new Y0),c=new No,h=(S,v)=>S<0||v<0||S>=oe||v>=Fe?12:Ze(S,v),d=(S,v,y)=>{for(let E=-y;E<=y;E++)for(let I=-y;I<=y;I++){let C=Xe(S+I,v+E);if(!Gn(C))return!0}return!1},u=(S,v)=>"plaster"+Math.floor(Wt(Math.floor((S+1)/4),Math.floor((v+2)/5),9)*4),f=(S,v,y,E,I,C,U,O,B,k)=>{let[F,X]=v.o,[tt,ot]=v.t,[gt,Ft]=v.n,K=(et,Tt)=>[F+tt*et+gt*U,Tt,X+ot*et+Ft*U],st=et=>tt!==0?F+tt*et:X+ot*et,xt;if(k==="door")xt=[[y/2,I/3.4],[E/2,I/3.4],[E/2,C/3.4],[y/2,C/3.4]];else{let et=k==="stone"?.5:.3333333333333333;xt=[[st(y)*et,I*et],[st(E)*et,I*et],[st(E)*et,C*et],[st(y)*et,C*et]]}l(S).quad([K(y,I),K(E,I),K(E,C),K(y,C)],[gt,0,Ft],xt,[O,O,B,B])},p=(S,v,y,E,I,C,U)=>{let[O,B]=v.o,[k,F]=v.t,[X,tt]=v.n,ot=(et,Tt)=>[O+k*et+X*Tt,y,B+F*et+tt*Tt],gt=C?[ot(0,I),ot(2,I),ot(2,E),ot(0,E)]:[ot(0,E),ot(2,E),ot(2,I),ot(0,I)],Ft=gt[0],K=gt[1],st=gt[2];(K[2]-Ft[2])*(st[0]-Ft[0])-(K[0]-Ft[0])*(st[2]-Ft[2])>0!==C&&gt.reverse(),l(S).quad(gt,[0,C?1:-1,0],gt.map(et=>[et[0]/2,et[2]/2]),[U,U,U,U])},x=[];for(let S=0;S<Fe;S++)for(let v=0;v<oe;v++){let y=Xe(v,S),E=v*2,I=S*2;if(Li.has(y)){let O=Ze(v,S),B=O>.6&&ge.containers?"quayV":"stoneV";for(let k=0;k<4;k++){let F=Uo(v,S,k),X=Xe(...F.nb);if(Gn(X))continue;let tt=Li.has(X)?Ze(...F.nb):X==="w"?2.6:0;tt>=O-.01||(f(B,F,0,2,tt,O,0,tt>0?.75:.55,.95,"stone"),O>.6&&(f("stoneV",F,0,2,O-.12,O+.02,.04,.8,1,"stone"),p("stoneV",F,O-.12,0,.04,!1,.6),p("stoneV",F,O+.02,0,.04,!0,1)))}l("flagV").quad([[E,O,I+2],[E+2,O,I+2],[E+2,O,I],[E,O,I]],[0,1,0],[[E/3,I/3+.666],[E/3+.666,I/3+.666],[E/3+.666,I/3],[E/3,I/3]],[1,1,1,1]);continue}if(y==="r"){l("river").quad([[E,.05,I+2],[E+2,.05,I+2],[E+2,.05,I],[E,.05,I]],[0,1,0],[[E/4,(I+2)/4],[(E+2)/4,(I+2)/4],[(E+2)/4,I/4],[E/4,I/4]],[1,1,1,1]);let O=ge.quay||"stoneV";for(let B=0;B<4;B++){let k=Uo(v,S,B),F=Xe(...k.nb);if(F==="r")continue;let X=Gn(F),tt=X?0:.3,ot={o:[k.o[0]+k.t[0]*2-k.n[0]*tt,k.o[1]+k.t[1]*2-k.n[1]*tt],t:[-k.t[0],-k.t[1]],n:[-k.n[0],-k.n[1]]};if(f(O,ot,0,2,0,X?.6:1.3,0,.35,.9,"stone"),!X&&!(Li.has(F)&&Ze(...k.nb)>=1.3)&&(f(O,k,0,2,Li.has(F)?Ze(...k.nb):0,1.3,0,.6,.95,"stone"),p(O,k,1.3,-.3,0,!0,1),ge.containers&&Wt(v,S,B+40)<.25)){let gt=hi(k,1,1.3,-.15);c.add("iron",new ue(.1,.13,.35,10),bt(gt.x,1.47,gt.z))}}continue}if(y==="w"){for(let O=0;O<4;O++){let B=Uo(v,S,O),k=Xe(...B.nb);k==="w"||Gn(k)||(f("stoneV",B,0,2,0,.45,.04,.55,.85,"stone"),p("stoneV",B,.45,0,.04,!0,.85),f("plaster3",B,0,2,.45,2.45,0,.75,1,"w"),f("stoneV",B,0,2,2.45,2.6,.07,1,1,"stone"),p("stoneV",B,2.45,0,.07,!1,.7),p("stoneV",B,2.6,0,.07,!0,1))}l("stoneV").quad([[E,2.6,I+2],[E+2,2.6,I+2],[E+2,2.6,I],[E,2.6,I]],[0,1,0],[[0,1],[1,1],[1,0],[0,0]],[1,1,1,1]);continue}if(!Gn(y)||!d(v,S,3))continue;let C=Ze(v,S),U=u(v,S);for(let O=0;O<4;O++){let B=Uo(v,S,O),k=Xe(...B.nb),F=Gn(k)?h(...B.nb):0;if(F>=C-.01)continue;let X=oi(...B.nb),tt=X?.55:1,ot=!Gn(k),gt=F;ot&&(y==="D"?(f("doorV",B,0,2,0,3.4,0,.55*tt,.9*tt,"door"),f("stoneV",B,0,2,3.4,3.7,.05,tt,tt,"stone"),p("stoneV",B,3.4,0,.05,!1,.6*tt),p("stoneV",B,3.7,0,.05,!0,tt),gt=3.7):(f("stoneV",B,0,2,0,.7,.05,.5*tt,.82*tt,"stone"),p("stoneV",B,.7,0,.05,!0,.85*tt),gt=.7,f(U,B,0,2,.7,1.9,0,.72*tt,X?.62:1,"w"),gt=1.9));let Ft=C-.35,K=X&&gt<gn?.62:1;if(X&&gt<gn?(f(U,B,0,2,gt,gn,0,K,.5,"w"),f(U,B,0,2,gn,Ft,0,1,1,"w")):Ft>gt&&f(U,B,0,2,gt,Ft,0,ot?1:.85,1,"w"),f("stoneV",B,0,2,Ft,C,.12,.9,1,"stone"),p("stoneV",B,Ft,0,.12,!1,.55),p("stoneV",B,C,0,.12,!0,.95),sn.theme==="toskana"&&ot&&!X){let st=hi(B,1,C,.28);c.add("tile",new ne(2,.04,.62),bt(st.x,C+.02,st.z,st.ry,.28));for(let xt=0;xt<5;xt++){let et=hi(B,.2+xt*.4,C,.28);c.add("tile",nM,bt(et.x,C+.05,et.z,et.ry,.28))}}ot&&!(Li.has(k)&&Ze(...B.nb)>.6)&&Q2(c,B,v,S,C,y,X,x)}l("roofTop").quad([[E,C,I+2],[E+2,C,I+2],[E+2,C,I],[E,C,I]],[0,1,0],[[E/3,(I+2)/3],[(E+2)/3,(I+2)/3],[(E+2)/3,I/3],[E/3,I/3]],[.9,.9,.9,.9]),!ge.ruins&&d(v,S,1)&&Wt(v,S,5)<.06&&$2(c,E+1,C,I+1,Wt(v,S,6))}let g=sn.paved,m=sn.flag||(()=>!1),b=(S,v)=>{let y=Xe(S,v);return Gn(y)||y==="w"};for(let S=0;S<Fe;S++)for(let v=0;v<oe;v++){let y=Xe(v,S);if(Gn(y)||y==="w"||Li.has(y)||y==="r")continue;let E=y==="g"?"grassF":oi(v,S)||sn.concrete(v,S)?"conF":m(v,S)?"flagF":g(v,S)?"cobF":"sandF",I=v*2,C=S*2,U=(B,k)=>{let F=0;for(let[tt,ot]of[[B-1,k-1],[B,k-1],[B-1,k],[B,k]])b(tt,ot)&&F++;let X=1-F*.17;return oi(v,S)&&(X*=.6),X},O=E==="cobF"?1/3:E==="sandF"?1/5:E==="flagF"?1/2.5:1/3;if(l(E).quad([[I,0,C+2],[I+2,0,C+2],[I+2,0,C],[I,0,C]],[0,1,0],[[I*O,(C+2)*O],[(I+2)*O,(C+2)*O],[(I+2)*O,C*O],[I*O,C*O]],[U(v,S+1),U(v+1,S+1),U(v+1,S),U(v,S)]),E==="cobF"||E==="flagF")for(let B=0;B<4;B++){let k=Uo(v,S,B),[F,X]=k.nb,tt=Xe(F,X);if(Gn(tt)||tt==="w"||g(F,X)||m(F,X)||Li.has(tt))continue;let ot=I+1+k.n[0]*.95,gt=C+1+k.n[1]*.95,Ft=new ne(k.n[0]?.18:2,.07,k.n[0]?2:.18);c.add("stone",Ft,bt(ot,.035,gt))}}let _=new jt(new We(2e3,2e3),new te({map:n.sand.map,normalMap:n.sand.normalMap,roughness:1,color:ge.outer||14733488}));_.material.map=n.sand.map.clone(),_.material.map.repeat.set(400,400),_.material.map.needsUpdate=!0,_.material.normalMap=n.sand.normalMap.clone(),_.material.normalMap.repeat.set(400,400),_.material.normalMap.needsUpdate=!0,_.rotation.x=-Math.PI/2,_.position.set(60,-.25,64),_.receiveShadow=!0,i.add(_);for(let S=0;S<Fe;S++)for(let v=0;v<oe;v++){if(!oi(v,S))continue;let y=v*2,E=S*2;c.add("concrete",new ne(2,.4,2),bt(y+1,gn+.2,E+1));let I=sn.beamAlongX(v,S);(I?v:S)%2===0&&c.add("wood",new ne(I?.2:2,.25,I?2:.2),bt(y+1,gn-.12,E+1))}let M=sn.lamps;for(let[S,v]of M){let y=S*2,E=v*2;c.add("cable",new ue(.01,.01,.5,4),bt(y,gn-.25,E)),c.add("iron",new so(.22,.15,12,1,!0),bt(y,gn-.5,E)),c.add("lamp",new Ae(.07,10,8),bt(y,gn-.57,E)),x.push({pos:new T(y,gn-.7,E),color:16759664,intensity:9,dist:11})}for(let[S,v,y,E]of sn.lintels)c.add("stone",new xn(y,.75,.7,1,.04),bt(S,4.05,v,E));eM(i,n,r,t),tM(i,n,(S,v)=>ge.noDrift||g(S,v),t),sM(i,c,r),!ge.ruins&&!ge.containers&&rM(c);let R=[];for(let S of["A","B"]){let v=ss[S],y=new jt(new We(5,5),new te({map:Tf(S),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));y.rotation.x=-Math.PI/2,y.rotation.z=.2,y.position.set(v.plant.x+2.5,.015,v.plant.z+1.5),y.receiveShadow=!0,i.add(y),R.push(y)}let w=(S,v,y,E,I,C=2.4,U=1.2)=>{let O=new jt(new We(C,U),new te({map:S,transparent:!0,depthWrite:!1,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2}));O.position.set(v,y,E),O.rotation.y=I,O.receiveShadow=!0,i.add(O)};for(let[S,v,y,E,I,C,U,O]of sn.signs)w(Af(S,v),y,E,I,C,U,O);oM(i,r);for(let[S,v]of Object.entries(a)){let y=v.build();if(!y)continue;let E=new jt(y,r[S]);if(S==="river"){E.castShadow=!1,E.receiveShadow=!0;let I=r.river.normalMap;E.onBeforeRender=()=>{let C=performance.now()*2e-5;I.offset.set(C*.7,C)},i.add(E);continue}E.castShadow=!S.endsWith("F"),E.receiveShadow=!0,i.add(E)}c.build(i,r);let P=[];if(t!=="low")for(let S of x.slice(0,t==="ultra"?5:3)){let v=new vi(S.color,S.intensity,S.dist,1.6);v.position.copy(S.pos),v.userData.base=S.intensity,i.add(v),P.push(v)}return{lights:P}}function Q2(i,t,e,n,s,r,o,a){if(r==="D"){for(let f of[.6,2.8]){let p=hi(t,1,f,.03);i.add("iron",new ne(1.7,.1,.03),bt(p.x,f,p.z,p.ry))}let u=hi(t,1.75,1.3,.06);i.add("iron",new An(.08,.015,6,12),bt(u.x,1.3,u.z,u.ry));return}let l=Wt(e,n,t.n[0]*3+t.n[1]*7+11),c=Wt(n,e,3),h=(u,f,p)=>hi(t,u,f,p);if(ge.ruins){if(l<.1){let u=h(1,2.6,.12);i.add("wood",new ue(.035,.03,.5,6),bt(u.x,2.5,u.z,0,.35)),i.add("lamp",new Ae(.06,8,6),bt(u.x,2.8,u.z)),o&&a.push({pos:new T(u.x,2.7,u.z),color:16751168,intensity:5,dist:8})}else if(l<.5)for(let u=0;u<3;u++){let f=.3+Wt(e,n,u+60)*1.4,p=1.2+Wt(n,e,u+61)*Math.min(3.5,s-1.5),x=h(f,s-p/2,.06);i.add("vine",new ne(.16+Wt(e,u,62)*.2,p,.05),bt(x.x,s-p/2,x.z,x.ry))}return}let d=o?5:3.4;if(ge.containers){if(l<.16&&s>=6){let u=s-1.6,f=h(1,u,.03);i.add("glassDark",new ne(1.5,.8,.04),bt(f.x,u,f.z,f.ry));for(let p of[-.42,0,.42]){let x=h(1,u+p,.06);i.add("iron",new ne(1.6,.05,.05),bt(x.x,u+p,x.z,x.ry))}for(let p of[.22,.6,1,1.4,1.78]){let x=h(p,u,.06);i.add("iron",new ne(.05,.88,.05),bt(x.x,u,x.z,x.ry))}}else if(!o&&l<.32){let u=h(1,1.4,.09);i.add("metalLight",new ne(1.8,2.8,.06),bt(u.x,1.4,u.z,u.ry));for(let p=.15;p<2.8;p+=.14){let x=h(1,p,.125);i.add("pipe",new ne(1.8,.03,.02),bt(x.x,p,x.z,x.ry))}let f=h(1,2.95,.18);i.add("iron",new ne(2,.3,.3),bt(f.x,2.95,f.z,f.ry));for(let p of[.05,1.95]){let x=h(p,1.4,.1);i.add("iron",new ne(.1,2.8,.12),bt(x.x,1.4,x.z,x.ry))}}if(l<.5||l>=.7)return}if(l<.42&&s>=d+2)rp(i,t,1,d,c),s>=d+4.2&&c<.6&&rp(i,t,1,d+3,Wt(e,n,77));else if(!o&&l<.5){let u=h(1,1.15,.09);i.add("door",new ne(1.15,2.3,.06),bt(u.x,1.15,u.z,u.ry));let f=h(1,1.2,.1);i.add("stone",new ne(1.45,.18,.12),bt(f.x,2.4,f.z,f.ry));for(let g of[.34,1.66]){let m=h(g,1.2,.1);i.add("stone",new ne(.15,2.4,.12),bt(m.x,1.2,m.z,m.ry))}let p=h(1,.03,.12);i.add("stone",new ne(1.3,.06,.16),bt(p.x,.03,p.z,p.ry));let x=h(1.4,1.1,.14);if(i.add("iron",new Ae(.035,8,6),bt(x.x,1.1,x.z)),c<.5&&!ge.noAwning){let g=h(1,3,.65),m=["awnR","awnB","awnG"][Math.floor(c*6)%3];i.add(m,new We(1.8,1.4,1,1),bt(g.x,2.85,g.z,g.ry,-1.05));for(let b of[.15,1.85]){let _=h(b,2.6,.6);i.add("iron",new ue(.015,.015,1.25,5),bt(_.x,2.6,_.z,_.ry,-1.05))}}}else if(l<.56){let u=h(.25,s/2,.08);i.add("pipe",new ue(.045,.045,s-.1,10),bt(u.x,s/2,u.z));for(let f=1;f<s-1;f+=2){let p=h(.25,f,.05);i.add("pipe",new ne(.14,.04,.08),bt(p.x,f,p.z,p.ry))}}else if(l<.64&&s>=5){let u=h(1,3,.2);i.add("metalLight",new xn(.85,.55,.36,1,.03),bt(u.x,3,u.z,u.ry));let f=h(1.15,3,.385);i.add("glassDark",new es(.18,16),bt(f.x,3,f.z,f.ry));let p=h(.7,2.2,.06);i.add("iron",new ue(.012,.012,1.5,4),bt(p.x,2,p.z))}else if(l<.7){let u=h(1,2.9,.15);i.add("iron",new ne(.05,.05,.3),bt(h(1,2.95,.1).x,2.95,h(1,2.95,.1).z,u.ry)),i.add("iron",new ue(.1,.07,.06,8),bt(u.x,3,u.z)),i.add("lamp",new ue(.07,.06,.18,8),bt(u.x,2.88,u.z)),o&&a.push({pos:new T(u.x,2.7,u.z),color:16756832,intensity:5,dist:8})}else if(l<.78&&s>=6)for(let u of[.4,1,1.6]){let f=h(u,s-.6,.2);i.add("wood",new ne(.14,.14,.4),bt(f.x,s-.6,f.z,f.ry))}}function hi(i,t,e,n){let[s,r]=i.o,[o,a]=i.t,[l,c]=i.n;return{x:s+o*t+l*n,y:e,z:r+a*t+c*n,ry:Math.atan2(l,c)}}function rp(i,t,e,n,s){let o=hi(t,e,n,0).ry,a=(d,u=n)=>{let f=hi(t,e,u,d);return[f.x,u,f.z]},l=.95,c=1.35,h=a(.13);i.add("stone",new xn(l+.34,.12,.26,1,.015),bt(h[0],n-c/2-.06,h[2],o)),h=a(.1),i.add("stone",new xn(l+.28,.16,.2,1,.015),bt(h[0],n+c/2+.08,h[2],o)),h=a(.11),i.add("stone",new ne(l+.4,.05,.22),bt(h[0],n+c/2+.18,h[2],o));for(let d of[-1,1]){let u=hi(t,e+d*(l/2+.07),n,.1);i.add("stone",new xn(.14,c+.02,.2,1,.015),bt(u.x,n,u.z,o))}if(h=a(.012),i.add(s<.35?"glassDark":"glass",new We(l,c),bt(h[0],n,h[2],o)),h=a(.025),i.add("wood",new ne(.04,c,.03),bt(h[0],n,h[2],o)),i.add("wood",new ne(l,.04,.03),bt(h[0],n+.15,h[2],o)),s<.6)for(let d of[-1,1]){let u=hi(t,e+d*(l/2+.4),n,.2);i.add("door",new ne(.5,c+.05,.035),bt(u.x,n,u.z,o+d*.25))}else if(s<.8)for(let d=-2;d<=2;d++){let u=hi(t,e+d*.19,n,.17);i.add("iron",new ue(.012,.012,c,4),bt(u.x,n,u.z))}}function $2(i,t,e,n,s){s<.5?(i.add("metalLight",new ue(.55,.55,1.1,14),bt(t,e+.75,n)),i.add("iron",new ne(1.1,.2,1.1),bt(t,e+.1,n))):(i.add("iron",new ue(.025,.025,2.2,5),bt(t,e+1.1,n)),i.add("metalLight",new Ae(.4,12,6,0,Math.PI*2,0,.9),bt(t+.3,e+.8,n,0,1.2)))}function tM(i,t,e,n){let s=en(new te({map:t.sand.map,normalMap:t.sand.normalMap,roughness:1,color:12890770}),"ground",{tex:t.sand.heightMap,depth:.015}),r=en(new te({map:t.stone.map,normalMap:t.stone.normalMap,roughness:.95,color:13154458}),"generic"),o=new Ae(1,14,5,0,Math.PI*2,0,Math.PI/2);{let b=o.attributes.position;for(let _=0;_<b.count;_++){let M=b.getY(_);b.setY(_,Math.pow(M,1.6))}o.computeVertexNormals()}let a=[0,1,2].map(b=>{let _=vo(new Za(1,0).deleteAttribute("normal").deleteAttribute("uv")),M=_.attributes.position;for(let w=0;w<M.count;w++){let P=.75+.45*Wt(w,b,77);M.setXYZ(w,M.getX(w)*P,M.getY(w)*P*.7,M.getZ(w)*P)}_.computeVertexNormals();let R=new Float32Array(M.count*2);for(let w=0;w<M.count;w++)R[w*2]=M.getX(w)*.5+M.getZ(w)*.3,R[w*2+1]=M.getY(w)*.5;return _.setAttribute("uv",new Le(R,2)),_}),l=[],c=[[],[],[]],h=[[1,0],[-1,0],[0,1],[0,-1]],d=new zt,u=new Ue,f=new Ye,p=new T,x=new T,g=n==="low"?.4:1;for(let b=1;b<Fe-1;b++)for(let _=1;_<oe-1;_++){if(Xe(_,b)!=="."||oi(_,b))continue;let R=!e(_,b),w=!1;for(let S=-1;S<=1;S++)for(let v=-1;v<=1;v++)Xe(_+v,b+S)==="D"&&(w=!0);for(let S=0;S<4;S++){let v=Xe(_+h[S][0],b+h[S][1]);if(!Gn(v))continue;let y=h[S][0],E=h[S][1],I=_*2+2/2+y*2/2,C=b*2+2/2+E*2/2,U=-E,O=y;if(R&&v==="#"&&!w&&Wt(_,b,40+S)<.7){let k=(Wt(_,b,50+S)-.5)*.5;p.set(I+U*k-y*.05,-.02,C+O*k-E*.05),u.setFromEuler(f.set(0,Math.atan2(U,O),0)),x.set(.35+Wt(_,b,60+S)*.3,.12+Wt(_,b,70+S)*.2,Math.min(.9+Wt(_,b,80+S)*.9,.95-Math.abs(k))),l.push(d.compose(p,u,x).clone())}let B=Math.floor(Wt(_,b,90+S)*4*g);for(let k=0;k<B;k++){let F=(Wt(_+k,b,100+S)-.5)*1.8,X=.06+Wt(_,b+k,110+S)*.3,tt=.03+Math.pow(Wt(k,_,b+S),2)*.12;p.set(I+U*F-y*X,tt*.25,C+O*F-E*X),u.setFromEuler(f.set(Wt(k,b,1)*6,Wt(k,_,2)*6,0)),x.setScalar(tt),c[k%3].push(d.compose(p,u,x).clone())}}let P=Math.floor(Wt(_,b,120)*(R?5:2)*g);for(let S=0;S<P;S++){let v=.015+Math.pow(Wt(_,S,b),3)*.07;p.set(_*2+Wt(_,b,130+S)*2,v*.2,b*2+Wt(_,b,140+S)*2),u.setFromEuler(f.set(Wt(S,b,3)*6,Wt(S,_,4)*6,0)),x.setScalar(v),c[(S+_)%3].push(d.compose(p,u,x).clone())}}let m=(b,_,M,R)=>{if(!M.length)return;let w=new to(b,_,M.length);M.forEach((P,S)=>w.setMatrixAt(S,P)),w.receiveShadow=!0,w.castShadow=R,w.computeBoundingSphere(),i.add(w)};m(o,s,l,!1),a.forEach((b,_)=>m(b,r,c[_],n==="ultra"))}function eM(i,t,e,n){let s=t.crate.map(v=>en(new te({map:v.map,normalMap:v.normalMap,roughness:.85}),"generic",{tex:v.heightMap,depth:.012})),r=new xn(.97,.9,.97,1,.015),o=new xn(.97,1.15,.97,1,.015),a=new Map,l=(v,y,E)=>{let I=v.uuid+y;a.has(I)||a.set(I,{geo:v,mat:s[y],list:[]}),a.get(I).list.push(E)},c=[3104138,9056037,4086322,7040882],h=c.map(v=>{let y=Tr(v);return new te({map:y.map,normalMap:y.normalMap,roughness:.55,metalness:.45})}),d=[],u=.92,f=.3;for(let[v,y]of[[0,.27],[.01,f],[.02,f],[.18,f],[.19,f+.012],[.21,f+.012],[.22,f],[.7,f],[.71,f+.012],[.73,f+.012],[.74,f],[u-.02,f],[u-.01,f-.01],[u,.28],[u,0]])d.push(new Z(y,v));let p=new xi(d,20),x=c.map(()=>[]),g=new xn(.58,.17,.34,1,.06),m=[],b=[],_=new Ue,M=new Ye,R=new T,w=new T(1,1,1),P=[];for(let v=0;v<Fe;v++)for(let y=0;y<oe;y++){let E=Xe(y,v),I=y*2,C=v*2;if(E==="C"&&(ge.containers||ge.ruins)){if(ge.containers){let U=(Lt,Jt)=>{let nt=0;for(;Xe(y+Lt*(nt+1),v+Jt*(nt+1))==="C";)nt++;return nt},O=Xe(y-1,v)==="C",B=Xe(y,v-1)==="C",k=U(1,0),F=U(0,1);if(k>=F?O:B)continue;let X=k>=F,tt=(X?k:F)+1,ot=tt*2-.06,gt=X?I+tt:I+1,Ft=X?C+1:C+tt;M.set(0,(Wt(y,v,78)-.5)*.02,0),_.setFromEuler(M);let K=X?ot:1.94,st=X?1.94:ot,xt=new ne(K,2.4,st),et=xt.attributes.uv,Tt=[st,st,K,K,K,K],Gt=[2.4,2.4,st,st,2.4,2.4];for(let Lt=0;Lt<et.count;Lt++){let Jt=Math.floor(Lt/4);et.setXY(Lt,et.getX(Lt)*Tt[Jt]/2.4,et.getY(Lt)*Gt[Jt]/2.4)}xt.applyMatrix4(new zt().compose(R.set(gt,1.2,Ft),_,w)),P.push({k:Math.floor(Wt(y,v,tt===1?79:77)*5),g:xt})}else M.set(0,(Wt(y,v,78)-.5)*.03,0),_.setFromEuler(M),P.push({k:Math.floor(Wt(Math.floor(y/3),v,77)*2),m:new zt().compose(R.set(I+1,1.15,C+1),_,w)});continue}if(E==="c"||E==="C")for(let U=0;U<4;U++){let O=U%2*1+.5,B=Math.floor(U/2)+.5,k=Wt(y,v,U);if(E==="c")M.set(0,(k-.5)*.06,0),_.setFromEuler(M),R.set(I+O,.45,C+B),l(r,Math.floor(k*3),new zt().compose(R,_,w));else{M.set(0,(k-.5)*.04,0),_.setFromEuler(M),R.set(I+O,.575,C+B),l(o,Math.floor(k*3),new zt().compose(R,_,w));let F=Wt(v,y,U+4);M.set(0,(F-.5)*.12,0),_.setFromEuler(M),R.set(I+O+(F-.5)*.03,1.15+.575,C+B),l(o,Math.floor(F*3),new zt().compose(R,_,w))}}else if(E==="b"){b.push(new zt().compose(new T(I+1,.06,C+1),new Ue,new T(1,1,1)));for(let U=0;U<4;U++){let O=Wt(y,v,U+9),B=I+.55+U%2*.9+(O-.5)*.1,k=C+.55+Math.floor(U/2)*.9+(Wt(v,y,U)-.5)*.1;M.set(0,O*6,0),_.setFromEuler(M),x[Math.floor(O*4)%4].push(new zt().compose(new T(B,.12,k),_,new T(1,1.1,1)))}}else if(E==="S")for(let U=0;U<6;U++)for(let O=0;O<5;O++)for(let B=0;B<4;B++){let k=Wt(y*7+B,v*5+O,U),F=U%2?.27:0,X=.3+B*.5+F;if(X>1.75)continue;let tt=.2+O*.4;M.set((k-.5)*.08,(k-.5)*.25,(Wt(B,O,U)-.5)*.06),_.setFromEuler(M),m.push(new zt().compose(new T(I+X,.085+U*.155,C+tt),_,new T(.95+k*.1,1,1)))}}let S=(v,y,E)=>{if(!E.length)return;let I=new to(v,y,E.length);E.forEach((C,U)=>I.setMatrixAt(U,C)),I.castShadow=!0,I.receiveShadow=!0,i.add(I)};for(let{geo:v,mat:y,list:E}of a.values())S(v,y,E);if(P.length){let v,y;ge.containers?(y=[9056037,3104138,4090426,11565600,7040882].map(E=>{let I=T0(E);return new te({map:I.map,normalMap:I.normalMap,roughness:.5,metalness:.4})}),y.forEach((E,I)=>{let C=P.filter(O=>O.k===I).map(O=>O.g);if(!C.length)return;let U=new jt(ai(C),E);U.castShadow=!0,U.receiveShadow=!0,i.add(U)})):(v=new xn(1.98,2.3,1.98,2,.08),y=[0,2].map(E=>{let I=w0(E);return en(new te({map:I.map,normalMap:I.normalMap,roughness:.95}),"generic",{tex:I.heightMap,depth:.03})}),y.forEach((E,I)=>S(v,E,P.filter(C=>C.k===I).map(C=>C.m))))}x.forEach((v,y)=>S(p,h[y],v)),S(g,e.burlap,m),S(new ne(1.9,.12,1.9),e.wood,b)}function ap(i,t,e,n,s){let r=(Wt(s,1)-.5)*1.6,o=(Wt(s,2)-.5)*1.6,a=new _s(new T(t,0,e),new T(t+r*.2,n*.55,e+o*.2),new T(t+r,n,e+o)),l=16;for(let d=0;d<l;d++){let u=d/l,f=(d+1)/l,p=a.getPoint(u),x=a.getPoint(f),g=p.distanceTo(x),m=.2-u*.08,b=.2-f*.08,_=new ue(b*.92,m*1.04,g*1.02,9),M=x.clone().sub(p).normalize(),R=new Ue().setFromUnitVectors(new T(0,1,0),M),w=new zt().compose(p.clone().add(x).multiplyScalar(.5),R,new T(1,1,1));i.add("bark",_,w)}let c=a.getPoint(1),h=13;for(let d=0;d<h;d++){let u=2.6+Wt(s,d)*1.2,f=new We(u,.75,10,2),p=f.attributes.position;for(let b=0;b<p.count;b++){let _=p.getX(b)+u/2,M=p.getY(b),R=_/u;p.setXYZ(b,_,-R*R*1.6+Math.abs(M)*.35,M)}f.computeVertexNormals();let x=d/h*Math.PI*2+Wt(s,d+30),g=.35+Wt(s,d+60)*.5,m=new zt().compose(c,new Ue().setFromEuler(new Ye(0,x,g,"YZX")),new T(1,1,1));i.add("leaf",f,m)}for(let d=0;d<5;d++)i.add("wood",new Ae(.09,8,6),bt(c.x+Math.cos(d)*.2,c.y-.2,c.z+Math.sin(d)*.2))}var nM=new ue(.085,.085,.68,8,1,!0,-Math.PI/2,Math.PI).rotateX(-Math.PI/2),q0=[];function iM(i){let t=Math.abs(Math.floor(i))%6;if(!q0[t]){let e=vo(new fr(.32,1).deleteAttribute("normal").deleteAttribute("uv")),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=.65+.6*Et(r*3+t,o*3+a*2,3,2,960+t);n.setXYZ(s,r*l*1.25,o*l*.9,a*l*.85)}e.computeVertexNormals(),q0[t]=e.toNonIndexed()}return q0[t].clone()}function lp(i,t,e,n){i.add("bark",new ue(.08,.12,1.2,6),bt(t,.6,e));let s=vo(new Ae(1,14,16).deleteAttribute("normal").deleteAttribute("uv")),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getY(o),c=r.getZ(o),h=l>0?1-l*.55:1-l*l*.15,d=.8+.4*Et(a*2+t,l*5+c*2,3,2,970);r.setXYZ(o,a*h*d*(.5+n*.03),l*n*.5,c*h*d*(.5+n*.03))}s.computeVertexNormals(),i.add("cypress",s.toNonIndexed(),bt(t,.8+n*.5,e))}function sM(i,t,e){sn.gardens.forEach(([s,r,o,a],l)=>{let c=(s+o/2)*2,h=(r+a/2)*2,d=new xi([new Z(1,0),new Z(1.05,.05),new Z(1.05,.7),new Z(.85,.75),new Z(.8,.7),new Z(.8,.2)],24);t.add("stone",d,bt(c,0,h)),t.add("water",new es(.82,24),bt(c,.5,h,0,-Math.PI/2));for(let u=0;u<4;u++){let f=u/4*Math.PI*2+l,p=c+Math.cos(f)*o*.75,x=h+Math.sin(f)*a*.65;sn.theme==="toskana"?lp(t,p,x,6+Wt(l,u)*3):ap(t,p,x,7.5+Wt(l,u)*3.5,l*10+u)}if(sn.theme==="toskana"){for(let u=0;u<Math.floor(a*2/2.2)-1;u++){let f=r*2+2+u*2.2;if(Math.abs(f-h)<1.6)continue;let p=s*2+1.2,x=(s+o)*2-1.2,g=x-p;t.add("iron",new ue(.006,.006,g,3).rotateZ(Math.PI/2),bt((p+x)/2,1.15,f));for(let m=p;m<=x+.01;m+=2.4)t.add("wood",new ne(.07,1.3,.07),bt(m,.65,f));for(let m=p+.3;m<x-.2;m+=.55+Wt(u,m,3)*.35)Wt(u,m,4)<.12||t.add("vine",iM(u*31+m),bt(m,.85+Wt(u,m,5)*.25,f+(Wt(u,m,6)-.5)*.12,Wt(u,m,7)*6))}return}for(let u=0;u<14;u++){let f=s*2+1+Wt(l,u,1)*(o*2-2),p=r*2+1+Wt(l,u,2)*(a*2-2);if(Math.hypot(f-c,p-h)<2)continue;let x=.45+Wt(l,u,3)*.45;for(let g=0;g<3;g++){let m=vo(new fr(x*(.75-g*.12),2).deleteAttribute("normal").deleteAttribute("uv")),b=m.attributes.position;for(let R=0;R<b.count;R++){let w=b.getX(R),P=b.getY(R),S=b.getZ(R),v=.82+.35*Et(w*.7+u,S*.7+P*.5+g,3,2,900);b.setXYZ(R,w*v,Math.max(-.15,P*v*.85),S*v)}m.computeVertexNormals(),m=m.toNonIndexed();let _=g*2.1+u,M=g===0?0:x*.55;t.add("bush",m,bt(f+Math.cos(_)*M,.3+(g===0?.12:0),p+Math.sin(_)*M))}}for(let u=0;u<4;u++){let f=c+(u-1.5)*2.6,p=h+a*.8,x=new xi([new Z(.18,0),new Z(.3,.3),new Z(.26,.55),new Z(.3,.6),new Z(.26,.6)],14);t.add("pot",x,bt(f,0,p))}})}function rM(i){let t=0;for(let e=2;e<Fe-2&&t<40;e++)for(let n=2;n<oe-2&&t<40;n++)if(!(Xe(n,e)!=="."||oi(n,e))&&!(Wt(n,e,91)>.09))for(let[s,r]of[[1,0],[0,1]]){let o=0,a=0;for(;o<8&&!Gn(Xe(n-s*(o+1),e-r*(o+1)));)o++;for(;a<8&&!Gn(Xe(n+s*(a+1),e+r*(a+1)));)a++;if(o>=8||a>=8||o+a<1)continue;let l=[(n-s*o)*2+(s?0:1),(e-r*o)*2+(r?0:1)],c=[(n+s*(a+1))*2+(s?0:1),(e+r*(a+1))*2+(r?0:1)],h=Ze(n-s*(o+1),e-r*(o+1)),d=Ze(n+s*(a+1),e+r*(a+1)),u=Math.min(h,d)-.7-Wt(n,e,92)*1.2;if(u<4)continue;let f=new T(l[0],u,l[1]),p=new T(c[0],u,c[1]),x=f.clone().add(p).multiplyScalar(.5);x.y-=f.distanceTo(p)*.08;let g=new _s(f,x,p);if(i.add("cable",new Ja(g,12,.014,4),new zt),Wt(n,e,93)<.4)for(let m=1;m<5;m++){let b=g.getPoint(m/5);i.add(["awnR","awnB","awnG"][m%3],new We(.5,.7),bt(b.x,b.y-.36,b.z,s?0:Math.PI/2))}t++;break}}function oM(i,t){let e=new No,n=oe*2/2,s=Fe*2/2,r=l=>Wt(l,777);for(let l=0;l<(ge.ruins?0:140);l++){let c=r(l)*Math.PI*2,h=85+r(l+500)*110,d=n+Math.cos(c)*h*1.05,u=s+Math.sin(c)*h;if(d>-8&&d<oe*2+8&&u>-8&&u<Fe*2+8)continue;let f=6+r(l+1e3)*12,p=6+r(l+2e3)*12,x=6+r(l+3e3)*14;e.add("plasterS"+l%4,new ne(f,x,p),bt(d,x/2,u,r(l+4e3)*.3)),e.add("stone",new ne(f+.3,.4,p+.3),bt(d,x,u,r(l+4e3)*.3));let g=r(l+5e3);g<.12?e.add("stone",new Ae(Math.min(f,p)*.38,16,8,0,Math.PI*2,0,Math.PI/2),bt(d,x,u)):g<.18?(e.add("plasterS3",new ue(1.2,1.5,x+12,12),bt(d+f/2,(x+12)/2,u)),e.add("stone",new ue(1.8,1.8,.5,12),bt(d+f/2,x+9,u)),e.add("stone",new so(1.3,2.5,12),bt(d+f/2,x+13.2,u))):g<.4&&e.add("metalLight",new ue(.7,.7,1.2,10),bt(d,x+.6,u))}let o=new No;for(let l=0;l<26;l++){let c=r(l+9e3)*Math.PI*2,h=70+r(l+9100)*60,d=n+Math.cos(c)*h,u=s+Math.sin(c)*h;d>-4&&d<oe*2+4&&u>-4&&u<Fe*2+4||ge.containers||(sn.theme==="toskana"?lp(o,d,u,8+r(l)*5):ap(o,d,u,9+r(l)*5,500+l))}if(ge.ruins)for(let l=0;l<140;l++){let c=r(l+3e3)*Math.PI*2,h=70+r(l+3100)*90,d=n+Math.cos(c)*h*1.05,u=s+Math.sin(c)*h;if(d>-6&&d<oe*2+6&&u>-6&&u<Fe*2+6)continue;let f=10+r(l+3200)*14;o.add("bark",new ue(.4,.7,f,7),bt(d,f/2,u));for(let p=0;p<3;p++)o.add("bush",new fr(4+r(l*3+p+3300)*3,1),bt(d+(r(l*3+p+3400)-.5)*5,f+(r(l*3+p+3500)-.3)*3,u+(r(l*3+p+3600)-.5)*5))}if(ge.containers)for(let l=0;l<6;l++){let c=l/6*Math.PI*2+.3,h=110+r(l+8e3)*40,d=n+Math.cos(c)*h,u=s+Math.sin(c)*h,f=c;for(let p of[-5,5])for(let x of[-4,4]){let g=new T(p,0,x).applyAxisAngle(new T(0,1,0),f);e.add("craneP",new ne(1,34,1),bt(d+g.x,17,u+g.z,f))}e.add("craneP",new ne(1.4,2,46),bt(d,34,u,f)),e.add("metalLight",new ne(4,3,4),bt(d,31,u,f))}let a=new te({color:{toskana:8224840,dschungel:4086316,werft:8027258}[sn.theme]||13807740,roughness:1});for(let l=0;l<30;l++){let c=l/30*Math.PI*2,h=260+r(l+7e3)*120,d=new Ae(60+r(l+7100)*50,16,8),u=new jt(d,a);u.scale.y=.18+r(l+7200)*.12,u.position.set(n+Math.cos(c)*h,-4,s+Math.sin(c)*h),i.add(u)}e.build(i,t,!1),o.build(i,t,!1)}var Bo=new T,rb=new Ue,aM=new T(0,0,1),Bl=class{constructor(t,e="high"){this.scene=t,this.quality=e,this.soft=Rf(),this.smokeTex=B0(),this.flameTex=O0();let n=new We(.07,1);n.rotateX(Math.PI/2),n.translate(0,0,-.5);let s=n.clone();s.rotateZ(Math.PI/2);let r=new we;{let u=n.toNonIndexed(),f=s.toNonIndexed(),p=new Float32Array(u.attributes.position.count*3*2);p.set(u.attributes.position.array,0),p.set(f.attributes.position.array,u.attributes.position.array.length);let x=new Float32Array(u.attributes.uv.count*2*2);x.set(u.attributes.uv.array,0),x.set(f.attributes.uv.array,u.attributes.uv.array.length),r.setAttribute("position",new Le(p,3)),r.setAttribute("uv",new Le(x,2))}let o=new Tn({map:this.tracerTexture(),color:new It(16767120).multiplyScalar(3.2),transparent:!0,blending:En,depthWrite:!1,side:rn});this.tracers=[];for(let u=0;u<64;u++){let f=new jt(r,o.clone());f.visible=!1,f.frustumCulled=!1,t.add(f),this.tracers.push({m:f,from:new T,dir:new T,dist:0,travelled:0,life:0})}this.ti=0;let a=new te({map:Pf(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:1}),l=new te({map:If(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,roughness:.4}),c=new We(1,1);this.decals=[];for(let u=0;u<200;u++){let f=new jt(c,a);f.visible=!1,f.renderOrder=1,t.add(f),this.decals.push(f)}this.di=0,this.bloods=[];for(let u=0;u<40;u++){let f=new jt(c,l);f.visible=!1,f.renderOrder=1,t.add(f),this.bloods.push(f)}this.bi=0,this.scorchMat=new Tn({map:z0(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),this.scorches=[],this.parts=[];let h=e==="low"?220:420;for(let u=0;u<h;u++){let f=new Di(new gi({map:this.soft,transparent:!0,depthWrite:!1}));f.visible=!1,t.add(f),this.parts.push({s:f,life:0,max:1,vel:new T,grow:0,grav:0,a0:1,drag:2,spin:0,floor:-99})}this.pi=0,this.sparks=[];let d=new we;this.sparkPos=new Float32Array(720),d.setAttribute("position",new Le(this.sparkPos,3)),this.sparkLines=new Ha(d,new eo({color:16760928,transparent:!0,blending:En,depthWrite:!1})),this.sparkLines.frustumCulled=!1,t.add(this.sparkLines);for(let u=0;u<120;u++)this.sparks.push({p:new T,v:new T,life:0});this.si=0,this.debris=[],this.debrisGeo=new ne(.04,.04,.04),this.debrisMat=new te({color:9075298,roughness:.9}),this.smokes=[],this.lights=[];for(let u=0;u<2;u++){let f=new vi(16756832,0,8,2);t.add(f),this.lights.push({l:f,life:0,max:1,peak:0})}this.li=0,this.rings=[],this.ringMat=new Tn({map:this.soft,color:16769216,transparent:!0,blending:En,depthWrite:!1,side:rn})}tracerTexture(){let t=document.createElement("canvas");t.width=16,t.height=128;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.75,"rgba(255,240,200,0.7)"),n.addColorStop(1,"rgba(255,255,255,1)"),e.fillStyle=n,e.fillRect(0,0,16,128);let s=e.createLinearGradient(0,0,16,0);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=s,e.fillRect(0,0,16,128);let r=new Ne(t);return r.colorSpace=Me,r}tracer(t,e){let n=this.tracers[this.ti++%this.tracers.length];n.dir.subVectors(e,t),n.dist=n.dir.length(),!(n.dist<2)&&(n.dir.divideScalar(n.dist),n.from.copy(t).addScaledVector(n.dir,.6),n.travelled=0,n.life=1,n.m.visible=!0,n.m.quaternion.setFromUnitVectors(aM,Bo.copy(n.dir).negate()),n.m.material.opacity=1)}impact(t,e,n,s,r,o,a=13350284,l="stone"){let c=this.decals[this.di++%this.decals.length];c.position.set(t+s*.008,e+r*.008,n+o*.008),c.lookAt(t+s,e+r,n+o),c.rotateZ(Math.random()*6);let h=l==="wood"?.07:l==="metal"?.05:.09+Math.random()*.03;c.scale.set(h,h,1),c.visible=!0;let d=l==="wood"?8019002:l==="metal"?7829367:a;for(let f=0;f<3;f++)this.particle(t+s*.05,e+r*.05,n+o*.05,s*(.6+Math.random())+(Math.random()-.5)*.5,r*.8+Math.random()*.6,o*(.6+Math.random())+(Math.random()-.5)*.5,d,.15,.7+Math.random()*.4,.9,.4,.55,this.smokeTex,3);let u=l==="metal"?0:5;for(let f=0;f<u;f++)this.particle(t,e,n,s*2.5+(Math.random()-.5)*3,r*2.5+Math.random()*2.5,o*2.5+(Math.random()-.5)*3,l==="wood"?5914146:10127978,.025,.6,0,9.8,1,this.soft,.5);if(l==="metal"||Math.random()<.35){let f=l==="metal"?8:3;for(let p=0;p<f;p++)this.spark(t,e,n,s*4+(Math.random()-.5)*5,r*4+Math.random()*4,o*4+(Math.random()-.5)*5)}}spark(t,e,n,s,r,o){let a=this.sparks[this.si++%this.sparks.length];a.p.set(t,e,n),a.v.set(s,r,o),a.life=.18+Math.random()*.25}blood(t,e,n,s,r){let o=r?12:7;for(let l=0;l<o;l++)this.particle(t,e,n,s.x*2.5+(Math.random()-.5)*1.6,s.y*2+Math.random()*1.2,s.z*2.5+(Math.random()-.5)*1.6,6948358,.05+Math.random()*.04,.45,.05,9.8,1,this.soft,.6);for(let l=0;l<2;l++)this.particle(t,e,n,s.x,s.y*.5,s.z,7997962,.18,.35,.8,0,.6,this.smokeTex,4);Bo.copy(s).normalize();let a=rs(t,e,n,Bo.x,Bo.y,Bo.z,2.8);a?this.placeBlood(a.x,a.y,a.z,a.nx,a.ny,a.nz,r?.9:.6):(e<1.2||Math.random()<.5)&&this.placeBlood(t+s.x*.6,0,n+s.z*.6,0,1,0,.5)}placeBlood(t,e,n,s,r,o,a){let l=this.bloods[this.bi++%this.bloods.length];l.position.set(t+s*.01,e+r*.01+(r>.9?.012:0),n+o*.01),l.lookAt(t+s,e+r,n+o),l.rotateZ(Math.random()*6);let c=a*(.7+Math.random()*.6);l.scale.set(c,c,1),l.visible=!0}particle(t,e,n,s,r,o,a,l,c,h=0,d=0,u=1,f=this.soft,p=2,x=!1){let g=this.parts[this.pi++%this.parts.length];g.s.position.set(t,e,n),g.vel.set(s,r,o);let m=g.s.material;m.map!==f&&(m.map=f,m.needsUpdate=!0),m.color.setHex(a),m.opacity=u,g.a0=u,m.rotation=Math.random()*6,g.spin=(Math.random()-.5)*.8,g.s.scale.set(l,l,1);let _=x||a===16765562||a===16752704?En:Yi;return m.blending!==_&&(m.blending=_,m.needsUpdate=!0),g.s.visible=!0,g.life=c,g.max=c,g.grow=h,g.grav=d,g.drag=p,g}flashLight(t,e,n,s,r=16756832){let o=this.lights[this.li++%this.lights.length];o.l.position.copy(t),o.l.color.setHex(r),o.l.distance=n,o.peak=e,o.life=s,o.max=s,o.l.intensity=e}muzzle(t){this.flashLight(t,8,7,.05,16760944),this.particle(t.x,t.y,t.z,0,.3,0,10130570,.12,.6,.6,-.2,.25,this.smokeTex,2)}ring(t,e,n){let s=new jt(new ja(.6,1,48),this.ringMat.clone());s.rotation.x=-Math.PI/2,s.position.copy(t),s.position.y+=.2,this.scene.add(s),this.rings.push({m:s,t:0,dur:n,maxR:e})}throwDebris(t,e,n){for(let s=0;s<e;s++){let r=new jt(this.debrisGeo,this.debrisMat);r.position.copy(t),r.position.y+=.3;let o=.5+Math.random();r.scale.set(o,o*.6,o),r.castShadow=!1,this.scene.add(r);let a=Math.random()*Math.PI*2;this.debris.push({m:r,v:new T(Math.cos(a)*n*Math.random(),3+Math.random()*n,Math.sin(a)*n*Math.random()),w:new T(Math.random()*10,Math.random()*10,0),t:0})}}explosion(t){this.flashLight(t,90,26,.5);for(let n=0;n<20;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*5;this.particle(t.x,t.y+.4,t.z,Math.cos(s)*r,1+Math.random()*5,Math.sin(s)*r,16756832,1.4+Math.random(),.45+Math.random()*.2,3.5,-.5,1,this.flameTex,4,!0)}for(let n=0;n<22;n++){let s=Math.random()*Math.PI*2,r=1+Math.random()*3.5;this.particle(t.x,t.y+.6,t.z,Math.cos(s)*r,.8+Math.random()*2.5,Math.sin(s)*r,4077618,1.6,2.8+Math.random(),1.8,-.25,.75,this.smokeTex,1.6)}for(let n=0;n<30;n++)this.spark(t.x,t.y+.3,t.z,(Math.random()-.5)*22,Math.random()*14,(Math.random()-.5)*22);this.throwDebris(t,10,6),this.ring(t,7,.4);let e=new jt(new We(3.8,3.8),this.scorchMat);e.rotation.x=-Math.PI/2,e.rotation.z=Math.random()*6,e.position.set(t.x,Math.max(.03,t.y-.05)+.01,t.z),this.scene.add(e),this.scorches.push(e)}bigExplosion(t){this.flashLight(t,300,70,1.2);for(let n=0;n<50;n++){let s=Math.random()*Math.PI*2,r=4+Math.random()*12;this.particle(t.x,t.y+.8,t.z,Math.cos(s)*r,Math.random()*12,Math.sin(s)*r,16754768,3+Math.random()*2,.9+Math.random()*.4,6,-2,1,this.flameTex,3,!0)}for(let n=0;n<45;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*6;this.particle(t.x,t.y+1.5,t.z,Math.cos(s)*r,2+Math.random()*7,Math.sin(s)*r,3025446,4,5+Math.random()*2,3.5,-.4,.85,this.smokeTex,1.2)}for(let n=0;n<80;n++)this.spark(t.x,t.y+.5,t.z,(Math.random()-.5)*40,Math.random()*28,(Math.random()-.5)*40);this.throwDebris(t,30,12),this.ring(t,22,.7);let e=new jt(new We(9,9),this.scorchMat);e.rotation.x=-Math.PI/2,e.position.set(t.x,Math.max(.03,t.y-.05)+.012,t.z),this.scene.add(e),this.scorches.push(e)}flashbang(t){this.flashLight(t,160,32,.3,16777215),this.particle(t.x,t.y,t.z,0,0,0,16777215,2.5,.15,10,0,1,this.soft,0,!0);for(let e=0;e<16;e++)this.spark(t.x,t.y,t.z,(Math.random()-.5)*16,Math.random()*10,(Math.random()-.5)*16);for(let e=0;e<6;e++)this.particle(t.x,t.y,t.z,Math.random()-.5,Math.random()*.5,Math.random()-.5,14605010,.8,2.5,.7,-.05,.5,this.smokeTex,1.5)}smoke(t,e){let n=new he,s=[],r=this.quality==="low"?28:46;for(let o=0;o<r;o++){let a=.66+Math.random()*.12,l=new gi({map:this.smokeTex,color:new It(a,a*.98,a*.95),transparent:!0,depthWrite:!1,opacity:0}),c=new Di(l),h=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*3.8;c.userData.target=new T(Math.cos(h)*d,.5+Math.random()*2.8,Math.sin(h)*d),c.userData.spin=(Math.random()-.5)*.12,c.userData.base=3.2+Math.random()*2.6,c.position.set(0,.3,0),c.scale.set(.5,.5,1),l.rotation=Math.random()*6,n.add(c),s.push(c)}n.position.copy(t),this.scene.add(n),this.smokes.push({group:n,sprites:s,t:0,dur:e})}clear(){for(let t of this.decals)t.visible=!1;for(let t of this.bloods)t.visible=!1;for(let t of this.scorches)this.scene.remove(t);this.scorches=[];for(let t of this.smokes)this.scene.remove(t.group);this.smokes=[];for(let t of this.debris)this.scene.remove(t.m);this.debris=[];for(let t of this.parts)t.s.visible=!1,t.life=0;for(let t of this.sparks)t.life=0}update(t){for(let n of this.tracers){if(n.life<=0)continue;n.travelled+=t*300;let s=Math.min(6,n.travelled),r=Math.min(n.dist,n.travelled);if(n.travelled-s>n.dist){n.life=0,n.m.visible=!1;continue}n.m.position.copy(n.from).addScaledVector(n.dir,r);let o=this.camPos?Math.max(.7,Math.min(4,n.m.position.distanceTo(this.camPos)/22)):1;n.m.scale.set(o,o,Math.max(.05,Math.min(s,r)))}let e=this.sparkPos;for(let n=0;n<this.sparks.length;n++){let s=this.sparks[n],r=n*6;s.life>0?(s.life-=t,s.v.y-=9.8*t,s.p.addScaledVector(s.v,t),s.p.y<.02&&(s.p.y=.02,s.v.y*=-.35,s.v.x*=.6,s.v.z*=.6),e[r]=s.p.x,e[r+1]=s.p.y,e[r+2]=s.p.z,e[r+3]=s.p.x-s.v.x*.02,e[r+4]=s.p.y-s.v.y*.02,e[r+5]=s.p.z-s.v.z*.02):(e[r]=e[r+3]=0,e[r+1]=e[r+4]=-100,e[r+2]=e[r+5]=0)}this.sparkLines.geometry.attributes.position.needsUpdate=!0;for(let n of this.parts){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.s.visible=!1;continue}n.vel.y-=n.grav*t,n.s.position.addScaledVector(n.vel,t),n.s.position.y<.02&&n.grav>0&&(n.s.position.y=.02,n.vel.set(0,0,0)),n.vel.multiplyScalar(Math.max(0,1-t*n.drag));let s=n.s.scale.x+n.grow*t;n.s.scale.set(s,s,1),n.s.material.rotation+=n.spin*t;let r=n.life/n.max;n.s.material.opacity=n.a0*Math.min(1,r*1.6)}for(let n=this.debris.length-1;n>=0;n--){let s=this.debris[n];s.t+=t,s.m.position.y>.03?(s.v.y-=9.8*t,s.m.position.addScaledVector(s.v,t),s.m.rotation.x+=s.w.x*t,s.m.rotation.y+=s.w.y*t):s.m.position.y=.03,s.t>6&&(this.scene.remove(s.m),this.debris.splice(n,1))}for(let n=this.rings.length-1;n>=0;n--){let s=this.rings[n];s.t+=t;let r=s.t/s.dur,o=.5+r*s.maxR;s.m.scale.set(o,o,o),s.m.material.opacity=Math.max(0,.6*(1-r)),r>=1&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.rings.splice(n,1))}for(let n of this.lights)if(n.life>0){n.life-=t;let s=Math.max(0,n.life/n.max);n.l.intensity=n.peak*s*s}for(let n=this.smokes.length-1;n>=0;n--){let s=this.smokes[n];s.t+=t;let r=Math.min(1,s.t/1.2),o=Math.min(1,Math.max(0,(s.dur-s.t)/3)),a=Math.min(1,s.t/2.5);for(let l of s.sprites){l.position.lerp(l.userData.target,Math.min(1,t*1.1)),l.position.y+=Math.sin(s.t*.4+l.userData.base)*t*.03;let c=l.userData.base*(.25+.75*a)*(1+(1-o)*.3);l.scale.set(c,c,1),l.material.opacity=.9*r*o,l.material.rotation+=t*l.userData.spin}s.t>s.dur&&(this.scene.remove(s.group),this.smokes.splice(n,1))}}};var lM=i=>document.getElementById(i),Ol=class{constructor(t){this.g=t,this.el={};for(let e of["hud","hpv","armv","armicon","timer","money","mdelta","wname","mag","res","scoreT","scoreCT","aliveT","aliveCT","round","killfeed","center","notice","targetname","progress","progresslabel","bombicon","buyicon","scope","blind","hurt","hitdir","spec","buy","board","radar","radarlabel","cross","c1","c2","c3","c4"])this.el[e]=lM(e);this.centerUntil=0,this.noticeUntil=0,this.moneyDeltaUntil=0,this.buyOpen=!1,this.buyCat=-1,this.hurtAlpha=0,this.hitAlpha=0,this.hitAngle=0,this.radarCtx=this.el.radar.getContext("2d"),this.buildRadarMap(),this.feed=[]}show(t){this.el.hud.classList.toggle("hidden",!t)}buildRadarMap(){let e=document.createElement("canvas");e.width=oe*4,e.height=Fe*4;let n=e.getContext("2d");for(let s=0;s<Fe;s++)for(let r=0;r<oe;r++){let o=Xe(r,s);n.fillStyle=o==="#"||o==="D"?"rgba(0,0,0,0)":o==="C"?"rgba(120,100,70,0.9)":o==="c"?"rgba(170,145,105,0.9)":o==="p"?"rgba(190,175,150,0.95)":"qkKuUY".includes(o)?`rgba(${235-"qkKuUY".indexOf(o)*6},${215-"qkKuUY".indexOf(o)*6},${170-"qkKuUY".indexOf(o)*4},0.95)`:o==="g"?"rgba(120,135,80,0.9)":o==="w"?"rgba(110,95,70,0.9)":o==="b"?"rgba(90,100,110,0.9)":o==="S"?"rgba(150,135,100,0.9)":o==="r"?"rgba(60,110,150,0.9)":"rgba(205,185,145,0.85)",n.fillRect(r*4,s*4,4,4)}n.font="bold 22px sans-serif",n.fillStyle="rgba(200,40,30,0.9)",n.textAlign="center",n.textBaseline="middle";for(let s of["A","B"]){let r=ss[s];n.fillText(s,r.center.x/2*4,r.center.z/2*4)}this.radarMap=e,this.radarScale=4}notice(t,e=2.5){this.txt(this.el.notice,t),this.noticeUntil=this.g.now+e}center(t,e="#f0e6d0",n=3){this.txt(this.el.center,t),this.el.center.style.color=e,this.centerUntil=this.g.now+n}moneyDelta(t){this.txt(this.el.mdelta,(t>=0?"+$":"-$")+Math.abs(t)),this.el.mdelta.style.color=t>=0?"#8fdc6e":"#ff6a4a",this.moneyDeltaUntil=this.g.now+2.5}hurt(t,e){this.hurtAlpha=Math.min(.9,this.hurtAlpha+t/60),e!==null&&(this.hitAlpha=1,this.hitAngle=e)}kill(t,e,n,s){let r=document.createElement("div"),o=this.g.player;(t===o||e===o)&&(r.className="me");let a=l=>l.team==="T"?"tc":"ctc";for(r.innerHTML=(t&&t!==e?`<span class="${a(t)}">${t.name}</span> `:"")+`<span style="opacity:.85">[${n}${s?" \u271BKopf":""}]</span> <span class="${a(e)}">${e.name}</span>`,this.el.killfeed.prepend(r),this.feed.push({d:r,t:this.g.now+6});this.el.killfeed.children.length>6;)this.el.killfeed.lastChild.remove()}txt(t,e){e=String(e),t._t!==e&&(t._t=e,t.textContent=e)}sty(t,e,n){let s="_s"+e;t[s]!==n&&(t[s]=n,t.style[e]=n)}update(t){let e=this.g,n=e.player,s=e.now,o=e.viewEntity()||n;this.txt(this.el.hpv,Math.max(0,Math.ceil(o.hp))),this.el.hpv.style.color=o.hp<=25?"#ff5a3c":"",this.txt(this.el.armv,Math.ceil(o.armor)),this.txt(this.el.armicon,o.helmet?"\u26D1":"\u26C9"),this.el.money.firstChild.textContent="$"+n.money,s>this.moneyDeltaUntil&&this.txt(this.el.mdelta,"");let a=o.curGun(),l=o.curDef();this.txt(this.el.wname,l.name+(a&&a.silenced?" (Schalld\xE4mpfer)":"")+(a&&a.burstMode?" (Feuersto\xDF)":"")),a?(this.txt(this.el.mag,a.mag),this.txt(this.el.res,"/ "+a.reserve)):l.type==="grenade"?(this.txt(this.el.mag,o.nades[o.cur]),this.txt(this.el.res,"")):(this.txt(this.el.mag,"\u2013"),this.txt(this.el.res,""));let c,h=!1;e.phase==="freeze"?c=e.phaseEnd-s:e.bomb.state==="planted"?(c=e.bomb.explodeAt-s,h=!0):e.phase==="live"?c=e.phaseEnd-s:c=0,c=Math.max(0,c),this.txt(this.el.timer,h?"\u{1F4A3} "+Math.ceil(c):Math.floor(c/60)+":"+String(Math.floor(c%60)).padStart(2,"0")),this.el.timer.classList.toggle("bomb",h),this.txt(this.el.scoreT,e.score.T),this.txt(this.el.scoreCT,e.score.CT),this.txt(this.el.aliveT,e.entities.filter(b=>b.team==="T"&&b.alive).length+" \u265F"),this.txt(this.el.aliveCT,"\u265F "+e.entities.filter(b=>b.team==="CT"&&b.alive).length),this.txt(this.el.round,"Runde "+e.roundNum),s>this.centerUntil&&this.txt(this.el.center,""),s>this.noticeUntil&&this.txt(this.el.notice,"");for(let b of this.feed)s>b.t&&b.d.remove();this.feed=this.feed.filter(b=>s<=b.t),this.el.bombicon.classList.toggle("hidden",!(n.alive&&n.hasBomb)),this.el.buyicon.classList.toggle("hidden",!e.canBuy(n)),this.buyOpen&&!e.canBuy(n)&&this.closeBuy();let d=o.zoom>0&&l.type==="sniper";this.el.scope.classList.toggle("hidden",!d);let u=!d&&l.type!=="sniper"&&o.alive;if(this.el.cross.style.display=u||l.type==="sniper"&&!d&&o.alive?"":"none",!this.crossSet){this.crossSet=!0;let b=4,_=7,M=2,R=(w,P,S,v,y)=>{w.style.left=P+"px",w.style.top=S+"px",w.style.width=v+"px",w.style.height=y+"px"};R(this.el.c1,-M/2,-b-_,M,_),R(this.el.c2,-M/2,b,M,_),R(this.el.c3,-b-_,-M/2,_,M),R(this.el.c4,b,-M/2,_,M)}let f=Math.max(0,Math.min(1,(o.blindUntil-s)/1.5))*o.blindStrength;this.sty(this.el.blind,"opacity",f.toFixed(3)),this.hurtAlpha=Math.max(0,this.hurtAlpha-t*1.5),this.sty(this.el.hurt,"opacity",this.hurtAlpha.toFixed(3)),this.hitAlpha=Math.max(0,this.hitAlpha-t*1.2);let p=this.el.hitdir.firstChild;p.style.opacity=this.hitAlpha.toFixed(3),p.style.transform=`rotate(${this.hitAngle}rad)`;let x=null,g="";if(n.planting&&(x=(s-n.planting)/ze.plant,g="Bombe wird gelegt \u2026"),n.defusing&&(x=(s-n.defusing)/(n.hasKit?ze.defuseKit:ze.defuse),g="Bombe wird entsch\xE4rft \u2026"),this.el.progress.classList.toggle("hidden",x===null),this.txt(this.el.progresslabel,g),x!==null&&(this.el.progress.firstChild.style.width=Math.min(100,x*100)+"%"),n.alive)this.txt(this.el.spec,"");else{let b=e.specTarget;this.txt(this.el.spec,b?`Zuschauer: ${b.name} (${Math.ceil(b.hp)} HP) \u2013 Klick: n\xE4chster Spieler`:"Du bist tot \u2013 warte auf die n\xE4chste Runde")}let m=e.aimedEntity;if(m){let b=m.team===n.team?`<span class="${m.team==="T"?"tc":"ctc"}">Teamkamerad: ${m.name} \xB7 ${Math.ceil(m.hp)} HP</span>`:`<span style="color:#ff6a4a">Gegner: ${m.name}${m.skill?" ("+m.skill.label+")":""}</span>`;this.el.targetname._t!==b&&(this.el.targetname._t=b,this.el.targetname.innerHTML=b)}else this.txt(this.el.targetname,"");this.radarT=(this.radarT||0)+t,this.radarT>=1/30&&(this.radarT=0,this.drawRadar(o)),this.txt(this.el.radarlabel,e.locationName(o.pos))}drawRadar(t){let e=this.g,n=this.radarCtx,s=180,r=this.radarScale,o=1.35;n.clearRect(0,0,s,s),n.save(),n.beginPath(),n.arc(s/2,s/2,s/2-2,0,Math.PI*2),n.clip(),n.translate(s/2,s/2),n.rotate(t.yaw),n.scale(o,o);let a=t.pos.x/2*r,l=t.pos.z/2*r;n.drawImage(this.radarMap,-a,-l);let c=(d,u,f=3.2)=>{n.fillStyle=u,n.beginPath(),n.arc(d.x/2*r-a,d.z/2*r-l,f,0,Math.PI*2),n.fill()},h=e.now;for(let d of e.entities)!d.alive||d===t||(d.team===e.player.team?c(d.pos,d.team==="T"?"#f0c060":"#7fb8ff"):e.spotted.get(d.id)>h-1.2&&c(d.pos,"#ff3b2b"));(e.bomb.state==="dropped"||e.bomb.state==="planted")&&(e.player.team==="T"||e.bomb.state==="planted")&&c(e.bomb.pos,h%1<.5?"#ff6a00":"#ffd000",4),n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(s/2,s/2-7),n.lineTo(s/2-5,s/2+5),n.lineTo(s/2+5,s/2+5),n.fill()}toggleBuy(){this.buyOpen?this.closeBuy():this.openBuy()}openBuy(){if(!this.g.canBuy(this.g.player)){this.notice(this.g.buyReason());return}this.buyOpen=!0,this.buyCat=-1,this.el.buy.classList.remove("hidden"),this.renderBuy(),document.exitPointerLock&&document.exitPointerLock()}closeBuy(t=!0){this.buyOpen&&(this.buyOpen=!1,this.el.buy.classList.add("hidden"),t&&this.g.lockPointer())}buyKey(t){if(this.buyCat<0){let e=Sr[t-1];if(!e)return;if(e.action){this.g.buy(this.g.player,e.action),this.renderBuy();return}this.buyCat=t-1,this.renderBuy()}else{let e=Sr[this.buyCat].items[t-1];e&&(this.g.buy(this.g.player,e)?this.closeBuy():this.renderBuy())}}hasTenth(){let t=Sr[this.buyCat];return!!(t&&t.items&&t.items.length>=10)}renderBuy(){let t=this.g.player,e=this.el.buy,n=Sr.map((r,o)=>`<div class="row ${o===this.buyCat?"sel":""}" data-cat="${o}"><span><span class="key">${o+1}</span>${r.name}</span></div>`).join(""),s='<h2>W\xE4hle eine Kategorie</h2><div class="stats">Kaufe mit Mausklick oder Zifferntasten. Kaufen ist nur in der Kaufzone und in den ersten Sekunden der Runde m\xF6glich.</div>';if(this.buyCat>=0){let r=Sr[this.buyCat];s=`<h2>${r.name}</h2>`+r.items.map((a,l)=>{let c=hf(a),h=this.g.canBuyItem(t,a),d=c.team?` <span style="opacity:.6;font-size:12px">(${c.team==="T"?"nur T":"nur CT"})</span>`:"";return`<div class="row ${h===!0?"":"off"}" data-item="${a}" title="${h===!0?"":h}"><span><span class="key">${(l+1)%10}</span>${c.name}${d}</span><span class="price">$${c.price}</span></div>`}).join("");let o=tn[r.items[0]];o&&o.dmg&&(s+='<div class="stats">Schaden \xB7 Magazin \xB7 Preis siehe Liste. Rechtsklick: Zoom / Schalld\xE4mpfer / Feuersto\xDF je nach Waffe.</div>')}e.innerHTML=`<div class="cats"><h2>Kaufmen\xFC \xB7 $${t.money}</h2>${n}<div class="foot">[B] oder [Esc] schlie\xDFen \xB7 [R\xFCcktaste] zur\xFCck</div></div><div class="items">${s}</div>`,e.querySelectorAll("[data-cat]").forEach(r=>r.addEventListener("click",()=>{this.buyKey(+r.dataset.cat+1)})),e.querySelectorAll("[data-item]").forEach(r=>r.addEventListener("click",()=>{this.g.buy(t,r.dataset.item)?this.closeBuy():this.renderBuy()}))}showBoard(t){if(this.el.board.classList.toggle("hidden",!t),!t)return;let e=this.g,n=s=>{let o=e.entities.filter(a=>a.team===s).sort((a,l)=>l.kills-a.kills||a.deaths-l.deaths).map(a=>`<tr class="${a.alive?"":"dead"} ${a===e.player?"me":""}"><td>${a.name}${a.skill?` <span class="lvl lvl-${a.skill.key}">${a.skill.label}</span>`:""}${a.hasBomb&&e.player.team==="T"?" \u{1F4A3}":""}</td><td>${a.alive?"":"TOT"}</td><td>${a.kills}</td><td>${a.deaths}</td><td>${s===e.player.team?"$"+a.money:""}</td></tr>`).join("");return`<h3 class="${s==="T"?"tc":"ctc"}">${s==="T"?"Terroristen":"Antiterroreinheit"} \u2013 ${e.score[s]}</h3><table><tr><th>Name</th><th></th><th>Kills</th><th>Tode</th><th>Geld</th></tr>${o}</table>`};this.el.board.innerHTML=n("T")+n("CT")+`<div style="opacity:.6;font-size:12px">Runde ${e.roundNum} \xB7 Gewonnen hat, wer zuerst ${ze.winRounds} Runden holt \xB7 Seitenwechsel nach ${ze.halftime} Runden</div>`}};var cp=new T,cM=new T,hM=new Ue,uM={head:4,chest:1,stomach:1.25,legs:.75},zl=class{constructor(t,e){this.opts=e,v0(e.map||"oase"),e.freeze!=null&&(ze.freeze=Math.max(1,Math.min(30,+e.freeze||10))),this.canvas=t,this.now=0;let n=this.quality=e.gfx==="low"||e.gfx==="ultra"?e.gfx:"high";this.renderer=new La({canvas:t,antialias:n==="low",powerPreference:"high-performance",stencil:!1}),this.basePR=Math.min(devicePixelRatio,n==="ultra"?2:n==="high"?1.25:1),this.renderer.setPixelRatio(this.basePR),this.renderer.toneMapping=ho,this.renderer.toneMappingExposure=.95,this.renderer.shadowMap.enabled=n!=="low",this.renderer.shadowMap.type=Jh,this.renderer.shadowMap.autoUpdate=n!=="high",this.renderer.autoClear=!1,xf(n==="low"?2:Math.min(16,this.renderer.capabilities.getMaxAnisotropy())),$f(n),this.scene=new $i,this.scene.fog=new Ua(...sn.fog||[14076596,.0026]),this.camera=new pn(74,1,.05,1500),this.baseFov=74,this.sky=X0(),this.scene.add(this.sky),this.scene.environment=ep(this.renderer),this.scene.environmentIntensity=.55,this.lights=np(this.scene,n),this.lights.follow(new T(60,0,64)),this.world=op(this.scene,n)||{},this.dust=n==="low"?null:sp(this.scene),this.effects=new Bl(this.scene,n),this.effects.camPos=this.camera.position,this.viewmodel=new wl,this.viewmodel.setEnvironment(this.scene.environment),this.post=n==="low"?null:ip(this.renderer,this.scene,this.camera,this.viewmodel.scene,this.viewmodel.camera,n,this.sky),this.hud=new Ol(this),this.entities=[],this.drops=[],this.grenades=[],this.smokes=[],this.spotted=new Map,this.score={T:0,CT:0},this.lossStreak={T:0,CT:0},this.roundNum=1,this.phase="freeze",this.phaseEnd=0,this.bomb={state:"none",pos:new T,mesh:null,site:null},this.bombMesh=Rs("c4",{world:!0}),this.bombMesh.scale.setScalar(1.25),this.bombMesh.visible=!1,this.bombLight=new vi(16719872,0,4),this.scene.add(this.bombLight),this.scene.add(this.bombMesh),this.specIdx=0,this.specTarget=null,this.mouseDX=0,this.mouseDY=0,this.aimedEntity=null,this.paused=!1,this.over=!1,this.setupTeams(),this.resize(),this.prewarm(),addEventListener("resize",()=>this.resize())}adaptResolution(t){let e=this.adapt||(this.adapt={acc:0,n:0,t:0,scale:1});if(this.quality==="ultra"||t<=0||t>=.2||(e.acc+=t,e.n++,e.t+=t,e.t<3))return;let n=e.acc/e.n;e.acc=0,e.n=0,e.t=0,e.bad=n>1/45?(e.bad||0)+1:0,e.good=n<1/80?(e.good||0)+1:0;let s=e.scale;e.bad>=2?(s=Math.max(.75,s-.125),e.bad=0):e.good>=4&&(s=Math.min(1,s+.125),e.good=0),Math.abs(s-e.scale)>.01&&(e.scale=s,this.renderer.setPixelRatio(this.basePR*s),this.resize())}prewarm(){let t=[];this.scene.traverse(e=>{e.visible||(t.push(e),e.visible=!0)});try{this.renderer.compile(this.scene,this.camera),this.post?this.post.composer.render(.016):this.renderer.render(this.scene,this.camera)}catch(e){console.warn(e)}for(let e of t)e.visible=!1;this.renderer.compile(this.viewmodel.scene,this.viewmodel.camera)}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e,!1),this.post&&this.post.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.viewmodel.camera.aspect=t/e,this.viewmodel.camera.updateProjectionMatrix()}setupTeams(){let t=this.opts,e=t.team;e==="auto"&&(e=Math.random()<.5?"T":"CT");let n=[...tf].sort(()=>Math.random()-.5);this.player=new xo(this,"Du",e,!1),this.entities.push(this.player);for(let s of["T","CT"]){let r=t.size-(s===e?1:0);for(let o=0;o<r;o++){let a=new xo(this,"BOT "+n.pop(),s,!0),l=t.difficulty==="gemischt"?["leicht","normal","schwer"][o%3]:t.difficulty;a.brain=new xl(a,this,l),a.skill=a.brain.sk,this.entities.push(a)}}for(let s of this.entities)s.money=Kn.start,s.resetLoadout(),this.makeModel(s)}makeModel(t){t.model&&t.model.dispose(),t.model=qf(t.team,this.entities.indexOf(t)+(t.team==="T"?0:1)),this.scene.add(t.model.root)}start(){this.newRound()}isNear(t,e){return(this.viewEntity()||this.player).pos.distanceToSquared(t)<e*e}roundTimeLeft(){return this.phase==="live"?this.phaseEnd-this.now:ze.time}newRound(){this.effects.clear();for(let n of this.drops)this.scene.remove(n.mesh);this.drops=[];for(let n of this.grenades)this.scene.remove(n.mesh);this.grenades=[],this.smokes=[],this.spotted.clear(),this.bomb.state="none",this.bombMesh.visible=!1,this.bombLight.intensity=0,this.bombFetcher=null,this.defuserBot=null,this.bomb.defuser=null;let t={T:[...ul.T].sort(()=>Math.random()-.5),CT:[...ul.CT].sort(()=>Math.random()-.5)};for(let n of this.entities){n.alive||n.resetLoadout(),n.alive=!0,n.hp=100,n.hasBomb=!1,n.planting=0,n.defusing=0,n.blindUntil=0,n.pendingThrow=null,n.reloadEnd=0,n.zoom=0,n.rezoomAt=0;let s=t[n.team].pop();n.pos.set(s.x+(Math.random()-.5)*.4,0,s.z+(Math.random()-.5)*.4),n.vel.set(0,0,0),n.onGround=!0,n.crouchAmt=0,n.yaw=n.team==="T"?0:Math.PI,n.pitch=0,n.punchP=n.punchY=0,n.cur=n.bestSlot(),n.switchEnd=0,n.frozen=!0,n.model.root.visible=!0,n.model.deathT=0,n.input.fire=n.input.alt=n.input.use=!1}let e=this.entities.filter(n=>n.team==="T");if(e.length){let n=e[Math.floor(Math.random()*e.length)];n.hasBomb=!0,this.bomb.state="carried"}this.phase="freeze",this.phaseEnd=this.now+ze.freeze,this.roundStart=this.now,this.planBots();for(let n of this.entities)n.isBot&&setTimeout(()=>{},0);this.botsBought=!1,this.hud.center(`Runde ${this.roundNum}`,"#e8b04a",2.5),this.player.hasBomb&&this.hud.notice("Du tr\xE4gst die Bombe! Lege sie auf Platz A oder B (E halten).",5),this.player.select(this.player.bestSlot(),!0),this.hud.closeBuy(!1)}planBots(){let t=Math.random()<.5?"A":"B",e=x0[t],n=Math.random()<.35;this.entities.filter(l=>l.isBot&&l.team==="T").forEach((l,c)=>{let h=n&&c%2?e[1]:e[n||Math.random()<.65?0:1];l.brain.plan({site:t,waypoints:h.map(d=>({...d})),startDelay:this.now+ze.freeze+Math.random()*2.5})});let r=this.entities.filter(l=>l.isBot&&l.team==="CT"),o=["A","B","A","B","MID","A","B"],a=Math.floor(Math.random()*2);r.forEach((l,c)=>{let h=o[(c+a)%o.length],d=_r[h],u=d[(c+Math.floor(Math.random()*d.length))%d.length];l.brain.plan({site:h==="MID"?"A":h,hold:{pos:u[0],look:u[1],site:h},startDelay:this.now+ze.freeze+Math.random()*1.5})})}endRound(t,e){if(this.phase==="end"||this.phase==="over")return;this.phase="end",this.phaseEnd=this.now+ze.end,this.score[t]++;let n=t==="T"?"CT":"T",s=e==="bomb"||e==="defuse";for(let o of this.entities)if(o.team===t)this.addMoney(o,s?Kn.winBomb:Kn.win);else{let a=Math.min(Kn.lossMax,Kn.lossBase+Kn.lossStep*this.lossStreak[n]);this.addMoney(o,a+(n==="T"&&this.bombWasPlanted?Kn.plantBonus:0))}this.lossStreak[t]=0,this.lossStreak[n]++;let r={elim:t==="T"?"Die Terroristen gewinnen!":"Die Antiterroreinheit gewinnt!",bomb:"Ziel zerst\xF6rt \u2013 die Terroristen gewinnen!",defuse:"Bombe entsch\xE4rft \u2013 die Antiterroreinheit gewinnt!",time:"Zeit abgelaufen \u2013 die Antiterroreinheit gewinnt!"}[e];this.hud.center(r,t==="T"?"#e8b04a":"#6fa8e8",ze.end),re.jingle(t===this.player.team),this.lastWinner=t}afterRoundEnd(){let t=ze.halftime;if(this.score.T>=ze.winRounds||this.score.CT>=ze.winRounds||this.roundNum>=ze.maxRounds){this.gameOver();return}if(this.roundNum++,this.bombWasPlanted=!1,this.roundNum===t+1){for(let e of this.entities)e.team=e.team==="T"?"CT":"T",e.money=Kn.start,e.alive=!1,this.makeModel(e);this.score={T:this.score.CT,CT:this.score.T},this.lossStreak={T:0,CT:0},this.newRound(),this.hud.center("Seitenwechsel!","#e8b04a",3);return}this.newRound()}gameOver(){this.phase="over",this.over=!0;let t=this.player.team,e=this.score[t]>this.score[t==="T"?"CT":"T"],n=this.score.T===this.score.CT;this.onGameOver&&this.onGameOver(n?"Unentschieden":e?"Sieg!":"Niederlage",`Endstand ${this.score.T} : ${this.score.CT} (T : CT) \xB7 Deine Bilanz: ${this.player.kills} Kills, ${this.player.deaths} Tode`)}addMoney(t,e){let n=t.money;t.money=Math.max(0,Math.min(Kn.max,t.money+e)),t===this.player&&t.money!==n&&this.hud.moneyDelta(t.money-n)}checkElimination(){if(this.phase!=="live"&&this.phase!=="freeze")return;let t=this.entities.some(n=>n.team==="T"&&n.alive);this.entities.some(n=>n.team==="CT"&&n.alive)?!t&&this.bomb.state!=="planted"&&this.endRound("CT","elim"):this.endRound("T","elim")}canBuy(t){return t.alive&&(this.phase==="freeze"||this.phase==="live"&&this.now-this.phaseEnd+ze.time<ze.buy)&&y0(t.team,t.pos.x,t.pos.z)}buyReason(){return this.player.alive?y0(this.player.team,this.player.pos.x,this.player.pos.z)?"Die Kaufzeit ist abgelaufen.":"Du bist nicht in der Kaufzone.":"Du bist tot."}canBuyItem(t,e){let n=tn[e]||br[e];return n?n.team&&n.team!==t.team?"Nicht f\xFCr dein Team":t.money<n.price?"Nicht genug Geld":e==="vest"&&t.armor>=100?"Bereits volle Weste":e==="vesthelm"&&t.armor>=100&&t.helmet||e==="kit"&&t.hasKit?"Bereits vorhanden":n.type==="grenade"&&t.nades[e]>=n.max?"Maximum erreicht":tn[e]&&n.slot==="primary"&&t.primary&&t.primary.id===e||tn[e]&&n.slot==="secondary"&&t.secondary&&t.secondary.id===e?"Bereits vorhanden":!0:"Unbekannt"}buy(t,e){if(!this.canBuy(t))return t===this.player&&(this.hud.notice(this.buyReason()),re.denied()),!1;if(e==="ammo1"||e==="ammo2"){let r=e==="ammo1"?t.primary:t.secondary;if(!r||r.reserve>=r.def.reserve)return t===this.player&&re.denied(),!1;let o=e==="ammo1"?60:40,a=Math.ceil((r.def.reserve-r.reserve)/r.def.mag),l=Math.min(t.money-t.money%o,a*o);return l<o?(t===this.player&&(this.hud.notice("Nicht genug Geld."),re.denied()),!1):(r.reserve=Math.min(r.def.reserve,r.reserve+l/o*r.def.mag),this.addMoney(t,-l),t===this.player&&re.buy(),!0)}let n=this.canBuyItem(t,e);if(n!==!0)return t===this.player&&(this.hud.notice(n+"."),re.denied()),!1;let s=tn[e]||br[e];if(this.addMoney(t,-s.price),e==="vest")t.armor=100;else if(e==="vesthelm")t.armor=100,t.helmet=!0;else if(e==="kit")t.hasKit=!0;else if(s.type==="grenade")t.nades[e]++,t===this.player&&!this.hud.buyOpen&&t.select(e);else{let r=s.slot==="primary"?t.primary:t.secondary;r&&this.dropGun(t,r,!0),t.giveGun(e)}return t===this.player&&(re.buy(),this.onPlayerWeaponChanged()),!0}botBuy(t){let e=t.team==="T",n=e?"ak47":"m4a1",s=Math.random(),r=t.skill?t.skill.buy:.8;if(Math.random()>r&&t.money>=1500&&!t.primary){let l=["m3","xm1014","mp5","p90","ump45","scout",e?"mac10":"tmp",e?"galil":"famas","m249",e?"g3sg1":"sg550"];for(let c=0;c<4&&!t.primary;c++){let h=l[Math.floor(Math.random()*l.length)];t.money>=tn[h].price&&this.buy(t,h)}t.select(t.bestSlot(),!0);return}let o=l=>(tn[l]||br[l]).price,a=this.roundNum===1||this.roundNum===ze.halftime+1;t.primary||(t.money>=5750&&s<.18?this.buy(t,"awp"):t.money>=o(n)+1e3?this.buy(t,s<.1?e?"sg552":"aug":n):t.money>=o(n)+650?this.buy(t,n):t.money>=(e?2e3:2250)+650&&!a?this.buy(t,e?"galil":"famas"):t.money>=2400&&!a&&s<.7&&this.buy(t,["mp5","ump45",e?"mac10":"tmp","m3","p90"][Math.floor(Math.random()*5)])),(t.armor<60||!t.helmet)&&(t.money>=1e3&&!a?this.buy(t,"vesthelm"):t.money>=650&&t.armor<60&&this.buy(t,"vest")),!t.primary&&t.money>=650&&Math.random()<.35&&t.secondary&&t.secondary.id!=="deagle"&&this.buy(t,"deagle"),t.money>=300&&Math.random()<.6&&this.buy(t,"he"),t.money>=200&&Math.random()<.4&&this.buy(t,"flash"),t.money>=300&&Math.random()<.25&&this.buy(t,"smoke"),!e&&t.money>=200&&Math.random()<.6&&this.buy(t,"kit"),t.select(t.bestSlot(),!0)}rayEntity(t,e,n,s){let r=t.height(),o=t.pos.y+r,a=null,l=t.pos.x-Math.sin(t.yaw)*.03,c=o-.15,h=t.pos.z-Math.cos(t.yaw)*.03,d=.16,u=e.x-l,f=e.y-c,p=e.z-h,x=u*n.x+f*n.y+p*n.z,g=u*u+f*f+p*p-d*d,m=x*x-g;if(m>=0){let E=-x-Math.sqrt(m);E>0&&E<s&&(a={t:E,group:"head"})}let b=o-.29,_=.24,M=[t.pos.x-_,t.pos.y,t.pos.z-_],R=[t.pos.x+_,b,t.pos.z+_],w=[e.x,e.y,e.z],P=[n.x,n.y,n.z],S=0,v=a?a.t:s,y=!0;for(let E=0;E<3;E++){if(Math.abs(P[E])<1e-9){if(w[E]<M[E]||w[E]>R[E]){y=!1;break}continue}let I=(M[E]-w[E])/P[E],C=(R[E]-w[E])/P[E];if(I>C&&([I,C]=[C,I]),S=Math.max(S,I),v=Math.min(v,C),S>v){y=!1;break}}if(y&&S>0){let E=(e.y+n.y*S-t.pos.y)/(b-t.pos.y);a={t:S,group:E<.47?"legs":E<.68?"stomach":"chest"}}return a}fireBullet(t,e,n,s,r,o){let a=e.clone(),l=8192*.0254,c=r,h=s.penetrate||0,d=0,u=t.eye(new T).addScaledVector(n,.6).add(new T(Math.cos(t.yaw)*.12,-.12,-Math.sin(t.yaw)*.12));for(let f=0;f<4;f++){let p=rs(a.x,a.y,a.z,n.x,n.y,n.z,l),x=p?p.dist:l,g=null,m=null,b=x;for(let R of this.entities){if(R===t||!R.alive||Math.abs(R.pos.x-a.x)>b+2&&Math.abs(R.pos.z-a.z)>b+2)continue;let w=this.rayEntity(R,a,n,b);w&&w.t<b&&(g=R,m=w,b=w.t)}let _=t.isBot?Math.random()<.85:o&&Math.random()<.75;if(g){let R=a.clone().addScaledVector(n,b);_&&this.effects.tracer(u,R);let w=d+b,P=c*Math.pow(s.range,w/(500*.0254));if(this.damage(g,P*uM[m.group],t,s,m.group,n,R),h>0&&(s.type==="sniper"||s.penetrate>1)){a=R.addScaledVector(n,.6),l-=b+.6,d+=b+.6,c*=.5,h--;continue}return}if(!p){_&&this.effects.tracer(u,a.clone().addScaledVector(n,80));return}let M=new T(p.x,p.y,p.z);if(_&&this.effects.tracer(u,M),!p.sky){let R=p.cell==="c"||p.cell==="C"||p.cell==="D";this.effects.impact(p.x,p.y,p.z,p.nx,p.ny,p.nz,R?9071168:14206106,R?"wood":p.cell==="b"?"metal":"stone"),this.isNear(M,25)&&(re.impact(M),re.ricochet(M))}if(h>0&&p.pen){let R=M.clone(),w=0;for(;w<2.6&&os(R.x,R.y,R.z);)R.addScaledVector(n,.05),w+=.05;if(w<2.6){this.effects.impact(R.x,R.y,R.z,n.x,n.y,n.z,9071168,"wood"),a=R,l-=p.dist+w,d+=p.dist+w,c*=w>1?.35:.6,h--;continue}}return}}meleeTrace(t,e,n,s,r){let o=null,a=null,l=s;for(let h of this.entities){if(h===t||!h.alive)continue;let d=this.rayEntity(h,e,n,l);d&&(o=h,a=d,l=d.t)}if(o){let h=-Math.sin(o.yaw),d=-Math.cos(o.yaw),u=h*n.x+d*n.z>.5,f=e.clone().addScaledVector(n,l);return this.damage(o,r*(u?3:1)*(a.group==="head"?1.5:1),t,tn.knife,a.group==="head"?"head":"chest",n,f),!0}let c=rs(e.x,e.y,e.z,n.x,n.y,n.z,s);return c?(this.effects.impact(c.x,c.y,c.z,c.nx,c.ny,c.nz),!0):!1}damage(t,e,n,s,r,o,a){if(!t.alive||n&&n!==t&&n.team===t.team)return;let l=e;if(t.armor>0&&r!=="legs"&&(r!=="head"||t.helmet)&&r!=="none"&&s.pen!==void 0){let h=l*s.pen,d=(l-h)*.5;d>t.armor&&(h=l-t.armor*2,d=t.armor),t.armor=Math.max(0,t.armor-d),l=h}if(l=Math.max(1,Math.round(l)),t.hp-=l,t.lastHurt=this.now,r!=="none"&&(t.vel.x*=.5,t.vel.z*=.5),a&&r!=="none"&&(this.effects.blood(a.x,a.y,a.z,o,r==="head"),t.model&&t.model.hit(),(this.isNear(a,30)||n===this.player)&&re.hit(n===this.player?null:a,r==="head",t.helmet)),t===this.player){let h=null;if(n&&n!==t){let d=n.pos.x-t.pos.x,u=n.pos.z-t.pos.z;h=-(Math.atan2(-d,-u)-t.yaw)}this.hud.hurt(l,h),t.punchP+=.03}t.isBot&&t.brain&&t.brain.onDamaged(n),t.hp<=0&&this.kill(t,n,s,r==="head")}kill(t,e,n,s){t.alive=!1,t.hp=0,t.deaths++,t.planting=0,t.defusing=0,t.zoom=0,t.deathTime=this.now,t.deathDir=Math.random()<.5?1:-1,e&&e!==t&&(e.team===t.team?(e.kills--,this.addMoney(e,Kn.teamkill)):(e.kills++,this.addMoney(e,n.reward??Kn.kill))),this.hud.kill(e,t,n?n.name:"Welt",s);let r=t.primary||t.secondary;r&&this.dropGun(t,r,!1);for(let o of["he","flash","smoke"])t.nades[o]>0&&t.cur;t.hasBomb&&this.dropBomb(t),t===this.player&&(this.specTarget=null,this.deathCamUntil=this.now+2.2,this.killer=e,this.hud.closeBuy(!1),this.hud.center(e&&e!==t?`Get\xF6tet von ${e.name} (${n.name}${s?", Kopfschuss":""})`:"Du bist gestorben","#ff6a4a",3)),this.defuserBot===t&&(this.defuserBot=null),this.bomb.defuser===t&&(this.bomb.defuser=null),this.checkElimination()}dropGun(t,e,n){e===t.primary?t.primary=null:e===t.secondary&&(t.secondary=null);let s=Rs(e.id,{silenced:e.silenced,world:!0});s.traverse(l=>{l.isMesh&&(l.castShadow=!0)});let r=t.eye(new T),o=t.viewDir(new T,!1),a={kind:"gun",gun:e,mesh:s,pos:r.clone().addScaledVector(o,.5),vel:o.clone().multiplyScalar(t.alive?5:1.5).add(t.vel),owner:t,ownerUntil:this.now+1.2,rest:!1};a.pos.y-=.3,s.position.copy(a.pos),s.rotation.y=Math.random()*6,this.scene.add(s),this.drops.push(a),t.alive&&(t.cur==="primary"||t.cur==="secondary")&&!t.curGun()&&t.select(t.bestSlot(),!0),t===this.player&&!n&&this.onPlayerWeaponChanged()}dropBomb(t){t.hasBomb=!1,t.cur==="c4"&&t.select(t.bestSlot(),!0);let e=t.pos.clone();e.y+=1;let n={kind:"bomb",mesh:this.bombMesh,pos:e,vel:t.viewDir(new T,!1).multiplyScalar(t.alive?4:.5),owner:t,ownerUntil:this.now+1.2,rest:!1};this.bombMesh.visible=!0,this.drops.push(n),this.bomb.state="dropped",this.bomb.pos.copy(e),this.bomb.drop=n,t.team==="T"&&this.assignBombFetcher(),this.player.team==="T"&&this.hud.notice("Die Bombe wurde fallen gelassen!")}assignBombFetcher(){let t=null,e=1/0;for(let n of this.entities){if(!n.alive||n.team!=="T"||!n.isBot)continue;let s=n.pos.distanceTo(this.bomb.pos);s<e&&(e=s,t=n)}this.bombFetcher=t}playerDrop(){let t=this.player;if(!t.alive)return;if(t.cur==="c4"&&t.hasBomb){this.dropBomb(t);return}let e=t.curGun();e&&this.dropGun(t,e,!1)}playerUse(){let t=this.player,e=null,n=1.8;for(let s of this.drops){if(s.kind!=="gun")continue;let r=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z);r<n&&(n=r,e=s)}if(e){let r=e.gun.def.slot==="primary"?t.primary:t.secondary;r&&this.dropGun(t,r,!0),this.pickup(t,e)}}pickup(t,e){this.scene.remove(e.mesh),this.drops.splice(this.drops.indexOf(e),1);let n=e.gun;n.def.slot==="primary"?t.primary=n:t.secondary=n,t===this.player&&(re.pickup(null),this.hud.notice("Aufgehoben: "+n.def.name,1.5)),(t.cur==="knife"||t.cur===n.def.slot||n.def.slot==="primary"&&t.cur==="secondary")&&t.select(n.def.slot,!0),t===this.player&&this.onPlayerWeaponChanged()}updateDrops(t){for(let e of[...this.drops]){if(!e.rest){e.vel.y-=20.32*t;let n=e.pos.clone().addScaledVector(e.vel,t);os(n.x,e.pos.y,e.pos.z)&&(e.vel.x*=-.3,n.x=e.pos.x),os(n.x,e.pos.y,n.z)&&(e.vel.z*=-.3,n.z=e.pos.z);let s=Math.max(0,Ze(Math.floor(n.x/2),Math.floor(n.z/2))),r=s<=e.pos.y+.05?s:0;n.y<=r+.05&&(n.y=r+.05,e.vel.set(0,0,0),e.rest=!0),e.pos.copy(n),e.mesh.position.copy(e.pos),e.kind==="bomb"&&this.bomb.pos.copy(e.pos)}e.kind==="gun"&&(e.mesh.rotation.z=Math.PI/2);for(let n of this.entities){if(!n.alive||n===e.owner&&this.now<e.ownerUntil)continue;let s=n.pos.x-e.pos.x,r=n.pos.z-e.pos.z;if(!(s*s+r*r>1||Math.abs(n.pos.y-e.pos.y)>1.6))if(e.kind==="bomb"){if(n.team!=="T"){n.isBot&&(n.brain.heardBombSite=!0);continue}this.drops.splice(this.drops.indexOf(e),1),this.bombMesh.visible=!1,n.hasBomb=!0,this.bomb.state="carried",this.bombFetcher=null,n===this.player&&(re.pickup(null),this.hud.notice("Du hast die Bombe aufgehoben!"));break}else{let o=e.gun.def.slot,a=o==="primary"?n.primary:n.secondary;if(!a){this.pickup(n,e);break}if(n.isBot&&o==="primary"&&e.gun.def.price>a.def.price&&e.gun.mag+e.gun.reserve>10){this.dropGun(n,a,!0),this.pickup(n,e);break}}}}}throwGrenade(t,e,n){let s=t.eye(new T),r=t.yaw,o=t.pitch+.1,a=new T(-Math.sin(r)*Math.cos(o),Math.sin(o),-Math.cos(r)*Math.cos(o)),l=n?18:8,c=Rs(e,{world:!0});c.scale.setScalar(1.15);let h={type:e,pos:s.clone().addScaledVector(a,.4),vel:a.multiplyScalar(l).add(t.vel.clone().multiplyScalar(.8)),mesh:c,thrower:t,t:0,fuse:e==="smoke"?1.8:1.6,done:!1,still:0};os(h.pos.x,h.pos.y,h.pos.z)&&h.pos.copy(s),c.position.copy(h.pos),this.scene.add(c),this.grenades.push(h),this.emitNoise(t,8)}updateGrenades(t){let e=20.32*.55;for(let n of[...this.grenades]){n.t+=t;let s=4,r=t/s;for(let a=0;a<s;a++){n.vel.y-=e*r;let l=n.pos.clone().addScaledVector(n.vel,r),c=!1;os(l.x,n.pos.y,n.pos.z)&&n.pos.y>.02&&(n.vel.x*=-.45,l.x=n.pos.x,c=!0),os(l.x,n.pos.y,l.z)&&n.pos.y>.02&&(n.vel.z*=-.45,l.z=n.pos.z,c=!0);let h=Math.max(0,Ze(Math.floor(l.x/2),Math.floor(l.z/2)));l.y<h+.05&&h<=n.pos.y+.01?(l.y=h+.05,n.vel.y<-1.5&&(c=!0),n.vel.y=Math.abs(n.vel.y)*.35,n.vel.x*=.65,n.vel.z*=.65,Math.abs(n.vel.y)<.6&&(n.vel.y=0)):l.y<.05&&(l.y=.05,n.vel.y=0),c&&this.isNear(l,25)&&re.bounce(l),n.pos.copy(l)}n.mesh.position.copy(n.pos),n.mesh.rotation.x+=t*8*Math.min(1,n.vel.length()/5);let o=n.vel.length()<.4;(n.type!=="smoke"&&n.t>=n.fuse||n.type==="smoke"&&n.t>=n.fuse&&o||n.t>6)&&this.detonate(n)}}detonate(t){this.scene.remove(t.mesh),this.grenades.splice(this.grenades.indexOf(t),1);let e=t.pos;if(t.type==="he"){this.effects.explosion(e),re.explosion(e,!1);for(let n of this.entities){if(!n.alive)continue;let s=new T(n.pos.x,n.pos.y+1,n.pos.z),r=s.distanceTo(e);if(r>9||!mo(new T(e.x,e.y+.3,e.z),s))continue;let o=98*(1-r/9);if(n.armor>0){let a=Math.min(n.armor,o*.25);n.armor-=a,o*=.5}n.team===t.thrower.team&&n!==t.thrower||this.damage(n,o,t.thrower,{name:"HE-Granate",reward:300},"none",new T(0,1,0),null)}this.emitNoise(t.thrower,40,e)}else if(t.type==="flash"){this.effects.flashbang(e),re.flashbang(e);for(let n of this.entities){if(!n.alive)continue;let s=n.eye(new T),r=s.distanceTo(e);if(r>35||!mo(e.clone().setY(e.y+.1),s))continue;let o=e.clone().sub(s).normalize(),a=n.viewDir(new T).dot(o),l=a>.5?1:a>0?.6:a>-.5?.3:.15;l*=Math.max(.2,1-r/35);let c=.4+4.5*l;this.now+c>n.blindUntil&&(n.blindUntil=this.now+c,n.blindStrength=Math.min(1,l*1.4+.2)),n===this.player&&re.ringing(l)}}else t.type==="smoke"&&(re.smoke(e),this.effects.smoke(e.clone(),18),this.smokes.push({pos:e.clone().setY(e.y+1.2),start:this.now,end:this.now+18,r:3.8}))}smokeBlocks(t,e){for(let n of this.smokes){if(this.now<n.start+1||this.now>n.end-2.5)continue;let s=cp.subVectors(e,t),r=cM.subVectors(n.pos,t),o=s.lengthSq(),a=Math.max(0,Math.min(1,r.dot(s)/o)),l=t.x+s.x*a-n.pos.x,c=t.y+s.y*a-n.pos.y,h=t.z+s.z*a-n.pos.z;if(l*l+c*c*.5+h*h<n.r*n.r)return!0}return!1}canSee(t,e,n){let s=t.eye(new T),r=e.pos.x-s.x,o=e.pos.z-s.z,a=Math.hypot(r,o);if(a>110||this.now<t.blindUntil&&t.blindStrength>.4)return!1;let l=-Math.sin(t.yaw),c=-Math.cos(t.yaw),h=(r*l+o*c)/(a||1);if(a>2.5&&h<Math.cos(n))return!1;let d=e.height(),u=[new T(e.pos.x,e.pos.y+d-.15,e.pos.z),new T(e.pos.x,e.pos.y+d*.6,e.pos.z)];for(let f of u)if(mo(s,f)&&!this.smokeBlocks(s,f))return!0;return!1}emitNoise(t,e,n=null){let s=n||t.pos;for(let r of this.entities)!r.isBot||!r.alive||r.team===t.team||r.pos.distanceToSquared(s)<e*e&&r.brain.hear(s)}onShot(t,e,n){t===this.player?this.viewmodel.fire():this.isNear(t.pos,60)&&(n||(t.model.fire(),this.effects.muzzle(t.model.muzzleWorld(new T)))),t===this.player||this.viewEntity()===t?(re.shot(e.snd,null,n),t!==this.player&&this.viewmodel.fire()):re.shot(e.snd,t.eye(new T),n),n?this.emitNoise(t,8):this.emitNoise(t,45)}onPlayerWeaponChanged(t){t&&this.hud.notice(t,1.5)}updateBomb(t){let e=this.bomb;for(let r of this.entities){if(!r.alive||!r.hasBomb){r.planting=0;continue}let o=r.input.use||r.cur==="c4"&&r.input.fire,a=po(r.pos.x,r.pos.z);if(o&&a&&r.onGround&&this.phase==="live"){r.planting||(r.planting=this.now,r.plantBeeps=0,r.cur!=="c4"&&(r.last=r.cur,r.cur="c4",r.switchEnd=this.now+.3),r===this.player&&this.onPlayerWeaponChanged());let l=Math.floor((this.now-r.planting)/.45);l>r.plantBeeps&&(r.plantBeeps=l,this.isNear(r.pos,15)&&re.keypad(r.pos,l)),this.now-r.planting>=ze.plant&&this.plantBomb(r,a)}else o&&r===this.player&&!a&&!this.plantHintAt&&(this.hud.notice("Die Bombe kann nur auf Bombenplatz A oder B gelegt werden."),this.plantHintAt=this.now+2),this.plantHintAt&&this.now>this.plantHintAt&&(this.plantHintAt=0),r.planting=0}if(e.state!=="planted")return;let n=e.explodeAt-this.now,s=n>20?1:n>10?.6:n>5?.35:n>2?.18:.1;if(this.now>=e.nextBeep&&(e.nextBeep=this.now+s,re.beep(e.pos,n<5),this.bombLight.intensity=3),this.bombLight.intensity=Math.max(0,this.bombLight.intensity-t*20),e.defuser){let r=e.defuser,o=Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<2.9&&Math.abs(r.pos.y-e.pos.y)<2;if(!r.alive||!r.input.use||!o)r.defusing=0,e.defuser=null;else{let a=r.hasKit?ze.defuseKit:ze.defuse;if(Math.floor((this.now-r.defusing)/.5)!==Math.floor((this.now-t-r.defusing)/.5)&&re.defuseTick(e.pos),this.now-r.defusing>=a){e.state="defused",r.defusing=0,e.defuser=null,this.bombLight.intensity=0,this.addMoney(r,300),this.endRound("CT","defuse");return}}}else if(this.phase==="live"){for(let r of this.entities)if(!(!r.alive||r.team!=="CT"||!r.input.use)&&Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<2.6&&Math.abs(r.pos.y-e.pos.y)<2){e.defuser=r,r.defusing=this.now,r===this.player&&this.hud.notice(r.hasKit?"Entsch\xE4rfe mit Set (5 Sek.) \u2026":"Entsch\xE4rfe ohne Set (10 Sek.) \u2026",2);break}}this.now>=e.explodeAt&&e.state==="planted"&&this.explodeBomb()}plantBomb(t,e){let n=this.bomb;t.hasBomb=!1,t.planting=0,t.select(t.bestSlot(),!0),n.state="planted",n.site=e,n.pos.set(t.pos.x-Math.sin(t.yaw)*.4,t.pos.y+.05,t.pos.z-Math.cos(t.yaw)*.4),os(n.pos.x,n.pos.y+.1,n.pos.z)&&n.pos.set(t.pos.x,t.pos.y+.05,t.pos.z),n.explodeAt=this.now+ze.bomb,n.nextBeep=this.now,this.bombMesh.position.copy(n.pos),this.bombMesh.rotation.set(0,t.yaw,0),this.bombMesh.visible=!0,this.bombWasPlanted=!0,this.addMoney(t,300),this.hud.center("Die Bombe wurde gelegt!","#ff6a4a",3),re.radio();for(let s of this.entities)s.isBot&&(s.brain.hold=null,s.brain.path=null);this.defuserBot=null}explodeBomb(){let t=this.bomb;t.state="exploded",this.bombMesh.visible=!1,this.bombLight.intensity=0,this.effects.bigExplosion(t.pos),re.explosion(t.pos,!0),this.endRound("T","bomb");for(let e of this.entities){if(!e.alive)continue;let n=e.pos.distanceTo(t.pos);n<22&&this.damage(e,500*Math.pow(1-n/22,1.4)+(n<10?100:0),null,{name:"Bombe",pen:1},"none",new T(0,1,0),null)}this.camShake=1.2}viewEntity(){return this.player.alive?this.player:this.now<(this.deathCamUntil||0)?null:((!this.specTarget||!this.specTarget.alive)&&this.nextSpec(),this.specTarget)}nextSpec(){let t=this.entities.filter(n=>n.alive&&n!==this.player&&n.team===this.player.team),e=t.length?t:this.entities.filter(n=>n.alive&&n!==this.player);if(!e.length){this.specTarget=null;return}this.specIdx=(this.specIdx+1)%e.length,this.specTarget=e[this.specIdx]}locationName(t){let e=t.x/2,n=t.z/2,s=po(t.x,t.z);return s?"Bombenplatz "+s:sn.loc(Math.floor(e),Math.floor(n))}update(t){if(this.over)return;this.now+=t;let e=this.now;if(this.phase==="freeze"&&!this.botsBought&&e>this.roundStart+.5){this.botsBought=!0;for(let s of this.entities)s.isBot&&this.botBuy(s)}if(this.phase==="freeze"&&e>=this.phaseEnd){this.phase="live",this.phaseEnd=e+ze.time;for(let s of this.entities)s.frozen=!1;re.radio(),this.hud.center("Los, los, los!","#8fdc6e",1.5)}else if(this.phase==="live"&&this.bomb.state!=="planted"&&e>=this.phaseEnd)this.endRound("CT","time");else if(this.phase==="end"&&e>=this.phaseEnd){this.afterRoundEnd();return}for(let s of this.entities)s.isBot&&s.alive&&s.brain.update(t);for(let s of this.entities)s.update(t);this.resolveCollisions(),this.updateBomb(t),this.updateGrenades(t),this.updateDrops(t),this.effects.update(t),this.aimedEntity=null;let n=this.player;if(n.alive){let s=n.eye(new T),r=n.viewDir(new T),o=rs(s.x,s.y,s.z,r.x,r.y,r.z,60),a=o?o.dist:60;for(let l of this.entities){if(l===n||!l.alive)continue;let c=this.rayEntity(l,s,r,a);c&&(a=c.t,this.aimedEntity=l)}this.aimedEntity&&this.aimedEntity.team!==n.team&&this.smokeBlocks(s,this.aimedEntity.eye(new T))&&(this.aimedEntity=null)}this.hudDt=(this.hudDt||0)+t}resolveCollisions(){let t=this.entities.filter(e=>e.alive);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(Math.abs(s.pos.y-r.pos.y)>1.6)continue;let o=r.pos.x-s.pos.x,a=r.pos.z-s.pos.z,l=Math.hypot(o,a),c=.4*1.6;if(l<c&&l>1e-4){let h=(c-l)/2,d=o/l,u=a/l,f=s.pos.x-d*h,p=s.pos.z-u*h,x=r.pos.x+d*h,g=r.pos.z+u*h;s.blocked(f,p,s.pos.y)||(s.pos.x=f,s.pos.z=p),r.blocked(x,g,r.pos.y)||(r.pos.x=x,r.pos.z=g)}}}render(t){let e=this.viewEntity(),n=this.camera,s=this.baseFov;if(e){let o=e.eye(new T);n.position.copy(o),n.rotation.order="YXZ",n.rotation.set(e.pitch+e.punchP,e.yaw+e.punchY,0);let a=e.curDef();e.zoom&&a.zoom&&(s=a.zoom[e.zoom-1]*(this.baseFov/90))}else{let o=this.player,a=Math.min(1,(this.now-o.deathTime)/1.5);n.position.set(o.pos.x,o.pos.y+1.6+a*2.5,o.pos.z);let l=this.killer&&this.killer!==o?this.killer.pos:new T(o.pos.x+1,0,o.pos.z);n.lookAt(l.x,l.y+1.2,l.z)}this.camShake>0&&(this.camShake=Math.max(0,this.camShake-t),n.rotation.x+=(Math.random()-.5)*.03*this.camShake,n.rotation.y+=(Math.random()-.5)*.03*this.camShake),Math.abs(n.fov-s)>.01&&(n.fov=s,n.updateProjectionMatrix());for(let o of this.entities){let a=o.alive?o.curId():null,l=o.curGun();o.model.setWeapon(a,l&&l.silenced);let c=o.pos.distanceToSquared(n.position),h=c>3600,d=c<484;o.model.shadowOn!==d&&(o.model.shadowOn=d,o.model.root.traverse(u=>{u.isMesh&&(u.castShadow=d)})),(!h||(this.frameNo+o.id)%2===0)&&o.model.update(o,h?t*2:t,this.now),o.model.root.visible=o!==e}if(this.frameNo=(this.frameNo||0)+1,this.lights.follow(n.position),this.dust&&this.dust.update(t,n.position,this.now),this.sky.position.copy(n.position),this.sky.material.uniforms.time.value=this.now,this.world.lights)for(let o of this.world.lights){let a=o.position.distanceToSquared(n.position);o.intensity=a>1600?0:o.userData.base*Math.min(1,(1600-a)/500)}this.bomb.state==="planted"&&(this.bombLight.position.copy(this.bombMesh.position).y+=.3),this.hud.update(this.hudDt||t),this.hudDt=0,re.setListener(n.position.x,n.position.y,n.position.z,e?e.yaw:0);let r=!!(e&&!(e.zoom&&e.curDef().type==="sniper"));if(r){let o=e.eye(cp),a=rs(o.x,o.y,o.z,ci.x,ci.y,ci.z,80),l=a&&!a.sky?0:1;this.vmLit=(this.vmLit??l)+(l-(this.vmLit??l))*Math.min(1,t*5);let c=this.viewmodel;c.sun.position.copy(ci).applyQuaternion(hM.copy(n.quaternion).invert()),c.sun.intensity=.25+2.4*this.vmLit,c.hemi.intensity=.75+.35*this.vmLit,this.viewmodel.setWeapon(e),this.viewmodel.update(t,e,this.now,this.mouseDX,this.mouseDY)}this.quality==="high"&&(this.renderer.shadowMap.needsUpdate=this.frameNo%2===0),this.adaptResolution(t),this.post?(this.post.vm.enabled=r,this.post.grade.uniforms.time.value=this.now,this.post.composer.render(t)):(this.renderer.clear(),this.renderer.render(this.scene,n),r&&(this.renderer.clearDepth(),this.renderer.render(this.viewmodel.scene,this.viewmodel.camera))),this.mouseDX=0,this.mouseDY=0}lockPointer(){this.onRequestLock&&this.onRequestLock()}dispose(){this.over=!0,this.renderer.dispose()}};var ke=i=>document.getElementById(i),Ps=ke("view"),Un={team:"auto",size:5,difficulty:"normal",sens:1.4,volume:.6,gfx:"high",freeze:10,map:"oase",full:0};try{Object.assign(Un,JSON.parse(localStorage.getItem("sandsturm-opts")||"{}"))}catch{}function Is(i,t,e=!1){let n=ke(i);n.querySelectorAll("button").forEach(s=>{s.classList.toggle("on",String(Un[t])===s.dataset.v),s.addEventListener("click",()=>{n.querySelectorAll("button").forEach(r=>r.classList.remove("on")),s.classList.add("on"),Un[t]=e?+s.dataset.v:s.dataset.v})})}Is("optTeam","team");Is("optSize","size",!0);Is("optDiff","difficulty");Is("optGfx","gfx");Is("optFreeze","freeze",!0);Is("optMap","map");Is("optFull","full",!0);ke("optSens").value=Un.sens;ke("sensv").textContent=(+Un.sens).toFixed(2);ke("optSens").addEventListener("input",i=>{Un.sens=+i.target.value,ke("sensv").textContent=Un.sens.toFixed(2)});ke("optVol").value=Un.volume;ke("optVol").addEventListener("input",i=>{Un.volume=+i.target.value,re.setVolume(Un.volume)});var Rt=null,hp=0,dp=!1,zn=new Set;function Pr(){return document.pointerLockElement===Ps}function Fl(){try{let i=Ps.requestPointerLock({unadjustedMovement:!0});i&&i.catch&&i.catch(()=>{try{Ps.requestPointerLock()}catch{}})}catch{try{Ps.requestPointerLock()}catch{}}}var up=!1,K0=!1;async function fp(){if(K0)return;K0=!0,localStorage.setItem("sandsturm-opts",JSON.stringify(Un)),re.init(),re.setVolume(Un.volume),Rt&&(Rt.dispose(),Rt.hud.show(!1),Rt=null);let i=ke("loading");up||(i.classList.remove("hidden"),await Df(t=>{ke("loadbar").style.width=Math.round(t*100)+"%",ke("loadtxt").textContent="Texturen werden erzeugt \u2026 "+Math.round(t*100)+" %"}),up=!0),ke("loadtxt").textContent="Karte wird gebaut \u2026",i.classList.remove("hidden"),await new Promise(t=>setTimeout(t,30));try{Rt=new zl(Ps,Un)}finally{i.classList.add("hidden"),K0=!1}window.__game=Rt,Rt.onRequestLock=Fl,Rt.onGameOver=(t,e)=>{document.exitPointerLock&&document.exitPointerLock(),ke("goTitle").textContent=t,ke("goText").textContent=e,ke("gameover").classList.remove("hidden")},Rt.start(),ke("menu").classList.add("hidden"),ke("gameover").classList.add("hidden"),Rt.hud.show(!0),Fl()}function j0(){if(!Un.full||document.fullscreenElement)return;let i=document.documentElement,t=i.requestFullscreen||i.webkitRequestFullscreen;if(t)try{let e=t.call(i,{navigationUI:"hide"});e&&e.catch&&e.catch(()=>{})}catch{}}ke("startBtn").addEventListener("click",()=>{j0(),fp()});document.addEventListener("fullscreenchange",()=>{Rt&&Rt.resize()});ke("againBtn").addEventListener("click",()=>{j0(),fp()});ke("resumeBtn").addEventListener("click",()=>{j0(),Fl()});ke("quitBtn").addEventListener("click",()=>{Rt&&(Rt.dispose(),Rt.hud.show(!1),Rt=null),ke("pause").classList.add("hidden"),ke("menu").classList.remove("hidden")});document.addEventListener("pointerlockchange",()=>{!Rt||Rt.over||(Pr()?(ke("pause").classList.add("hidden"),Rt.paused=!1):Rt.hud.buyOpen||(Rt.paused=!0,ke("pause").classList.remove("hidden"),J0()))});Ps.addEventListener("click",()=>{Rt&&!Pr()&&!Rt.hud.buyOpen&&Fl()});function J0(){if(zn.clear(),!Rt)return;let i=Rt.player.input;i.f=i.s=0,i.fire=i.alt=i.jump=i.crouch=i.walk=i.use=!1}function pp(){if(!Rt)return;let i=Rt.player.input;i.f=(zn.has("KeyW")?1:0)-(zn.has("KeyS")?1:0),i.s=(zn.has("KeyD")?1:0)-(zn.has("KeyA")?1:0),i.jump=zn.has("Space"),i.crouch=zn.has("KeyC")||zn.has("ControlLeft")||zn.has("ControlRight"),i.walk=zn.has("ShiftLeft")||zn.has("ShiftRight"),i.use=zn.has("KeyE")}addEventListener("keydown",i=>{if(!Rt||Rt.over)return;let t=Rt.hud.buyOpen;if(i.code==="Tab"){i.preventDefault(),dp=!0,Rt.hud.showBoard(!0);return}if(t){if(i.preventDefault(),i.code==="KeyB"||i.code==="Escape"){Rt.hud.closeBuy(i.code==="KeyB"),i.code==="Escape"&&(Rt.paused=!0,ke("pause").classList.remove("hidden"));return}let n=i.code.match(/^(Digit|Numpad)(\d)$/);if(i.code==="Backspace"){Rt.hud.buyCat=-1,Rt.hud.renderBuy();return}if(n){let s=+n[2];s===0?Rt.hud.buyCat>=0&&Rt.hud.hasTenth()?Rt.hud.buyKey(10):(Rt.hud.buyCat=-1,Rt.hud.renderBuy()):Rt.hud.buyKey(s)}return}if(!Pr())return;i.ctrlKey&&i.code!=="ControlLeft"&&i.code!=="ControlRight"&&i.preventDefault(),["Space","KeyW","KeyA","KeyS","KeyD"].includes(i.code)&&i.preventDefault(),zn.add(i.code),pp();let e=Rt.player;if(!i.repeat)switch(i.code){case"Digit1":e.select("primary");break;case"Digit2":e.select("secondary");break;case"Digit3":e.select("knife");break;case"Digit4":if(["he","flash","smoke"].includes(e.cur))e.cycleNade();else{let n=["he","flash","smoke"].find(s=>e.nades[s]>0);n&&e.select(n)}break;case"Digit5":e.select("c4");break;case"KeyQ":e.hasSlot(e.last)&&e.select(e.last);break;case"KeyR":e.input.reload=!0;break;case"KeyG":Rt.playerDrop();break;case"KeyE":(Rt.bomb.state!=="planted"||e.team!=="CT")&&Rt.playerUse();break;case"KeyB":Rt.hud.openBuy(),J0();break}});addEventListener("keyup",i=>{i.code==="Tab"&&(dp=!1,Rt&&Rt.hud.showBoard(!1)),zn.delete(i.code),pp()});addEventListener("blur",J0);Ps.addEventListener("mousedown",i=>{if(!(!Rt||!Pr())){if(!Rt.player.alive){i.button===0&&Rt.nextSpec();return}i.button===0&&(Rt.player.input.fire=!0),i.button===2&&(Rt.player.input.alt=!0)}});addEventListener("mouseup",i=>{Rt&&(i.button===0&&(Rt.player.input.fire=!1),i.button===2&&(Rt.player.input.alt=!1))});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("wheel",i=>{if(!Rt||!Pr()||!Rt.player.alive)return;let t=["primary","secondary","knife","he","flash","smoke","c4"],e=Rt.player,n=t.filter(r=>e.hasSlot(r)),s=n.indexOf(e.cur);s=(s+(i.deltaY>0?1:-1)+n.length)%n.length,e.select(n[s])},{passive:!0});addEventListener("mousemove",i=>{if(!Rt||!Pr())return;let t=Rt.player;if(Rt.mouseDX+=i.movementX,Rt.mouseDY+=i.movementY,!t.alive||Rt.paused)return;let e=.0022*Un.sens,n=t.curDef();t.zoom&&n.zoom&&(e*=n.zoom[t.zoom-1]/90),t.yaw-=i.movementX*e,t.pitch=Math.max(-1.5,Math.min(1.5,t.pitch-i.movementY*e))});function mp(i){requestAnimationFrame(mp);let t=Math.min(.05,(i-hp)/1e3||.016);if(hp=i,!!Rt){if(!Rt.paused&&!Rt.over){let e=t;for(;e>1e-4;){let n=Math.min(e,.016666666666666666);if(Rt.update(n),e-=n,Rt.over)break}}Rt&&Rt.render(t)}}requestAnimationFrame(mp);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
