(()=>{var Mf=0,Ru=1,_f=2;var W0=1,wh=2,di=3,Oi=0,mn=1,Je=2,Qe=0,zi=1,gn=2,Cu=3,Pu=4,Th=5,Nn=100,Sf=101,bf=102,Ef=103,wf=104,rr=200,Tf=201,Af=202,Rf=203,tc=204,ec=205,Oa=206,Cf=207,Fa=208,Pf=209,If=210,Df=211,Lf=212,Uf=213,Nf=214,nc=0,ic=1,sc=2,Ks=3,rc=4,oc=5,ac=6,lc=7,X0=0,zf=1,Bf=2,Bi=0,Ah=1,Rh=2,Ch=3,Kr=4,Of=5,Ph=6,Ih=7;var q0=300,js=301,Js=302,cc=303,hc=304,Ha=306,Mn=1e3,as=1001,uc=1002,$e=1003,Ff=1004;var So=1005;var zn=1006,xl=1007;var ls=1008;var Yn=1009,Y0=1010,Z0=1011,Nr=1012,Dh=1013,cs=1014,ti=1015,nn=1016,Lh=1017,Uh=1018,Fi=1020,K0=35902,j0=1021,J0=1022,In=1023,Q0=1024,$0=1025,qs=1026,Hi=1027,Nh=1028,zh=1029,td=1030,Bh=1031;var Oh=1033,ea=33776,na=33777,ia=33778,sa=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,yc=37808,Mc=37809,_c=37810,Sc=37811,bc=37812,Ec=37813,wc=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Dc=37821,ra=36492,Lc=36494,Uc=36495,ed=36283,Nc=36284,zc=36285,Bc=36286;var oa=2300,Oc=2301,vl=2302,Iu=2400,Du=2401,Lu=2402;var Hf=3200,kf=3201;var Fh=0,Vf=1,Ui="",ye="srgb",or="srgb-linear",ka="linear",ve="srgb";var ws=7680;var Uu=519,Gf=512,Wf=513,Xf=514,nd=515,qf=516,Yf=517,Zf=518,Kf=519,Fc=35044;var Nu="300 es",pi=2e3,aa=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,Hc=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function cn(i,t,e){return Math.max(t,Math.min(e,i))}function jf(i,t){return(i%t+t)%t}function Ml(i,t,e){return(1-e)*i+e*t}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var K=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],S=s[1],_=s[4],y=s[7],E=s[2],b=s[5],w=s[8];return r[0]=o*x+a*S+l*E,r[3]=o*g+a*_+l*b,r[6]=o*m+a*y+l*w,r[1]=c*x+h*S+d*E,r[4]=c*g+h*_+d*b,r[7]=c*m+h*y+d*w,r[2]=u*x+f*S+p*E,r[5]=u*g+f*_+p*b,r[8]=u*m+f*y+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_l=new ne;function id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=la("canvas");return i.style.display="block",i}var zu={};function Cr(i){i in zu||(zu[i]=!0,console.warn(i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $f(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:or,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bu=[.64,.33,.3,.6,.15,.06],Ou=[.2126,.7152,.0722],Fu=[.3127,.329],Hu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[or]:{primaries:Bu,whitePoint:Fu,transfer:ka,toXYZ:Hu,fromXYZ:ku,luminanceCoefficients:Ou,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:Bu,whitePoint:Fu,transfer:ve,toXYZ:Hu,fromXYZ:ku,luminanceCoefficients:Ou,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}});var Ts,kc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=la("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sl(s[o].image)):r.push(Sl(s[o]))}else r=Sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,hn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=zn,o=ls,a=In,l=Yn,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=mi(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==q0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=q0;hn.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,E=(m+1)/2,b=(h+u)/4,w=(d+x)/4,T=(p+g)/4;return _>y&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=w/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends Vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==p){let g=1-a,m=l*u+c*f+h*p+d*x,S=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let E=Math.sqrt(_),b=Math.atan2(E,m*S);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}let y=a*S;if(l=l*g+u*y,c=c*g+f*y,h=h*g+p*y,d=d*g+x*y,g===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new A,Vu=new Ne,xi=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),Eo.subVectors(this.max,vr),As.subVectors(t.a,vr),Rs.subVectors(t.b,vr),Cs.subVectors(t.c,vr),Ri.subVectors(Rs,As),Ci.subVectors(Cs,Rs),$i.subVectors(As,Cs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!El(e,As,Rs,Cs,Eo)||(e=[1,0,0,0,1,0,0,0,1],!El(e,As,Rs,Cs,Eo))?!1:(wo.crossVectors(Ri,Ci),e=[wo.x,wo.y,wo.z],El(e,As,Rs,Cs,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new A,new A,new A,new A,new A,new A,new A,new A],Wn=new A,bo=new xi,As=new A,Rs=new A,Cs=new A,Ri=new A,Ci=new A,$i=new A,vr=new A,Eo=new A,wo=new A,ts=new A;function El(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ip=new xi,yr=new A,wl=new A,vi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(wl)),this.expandByPoint(yr.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new A,Tl=new A,To=new A,Pi=new A,Al=new A,Ao=new A,Rl=new A,zr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tl.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=Pi.dot(this.direction),l=-Pi.dot(To),c=Pi.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tl).addScaledVector(To,u),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Al.subVectors(e,t),Ao.subVectors(n,t),Rl.crossVectors(Al,Ao);let o=this.direction.dot(Rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let l=a*this.direction.dot(Ao.crossVectors(Pi,Ao));if(l<0)return null;let c=a*this.direction.dot(Al.cross(Pi));if(c<0||l+c>o)return null;let h=-a*Pi.dot(Rl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ii.crossVectors(n,Cn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ii.crossVectors(n,Cn)),Ii.normalize(),Ro.crossVectors(Cn,Ii),s[0]=Ii.x,s[4]=Ro.x,s[8]=Cn.x,s[1]=Ii.y,s[5]=Ro.y,s[9]=Cn.y,s[2]=Ii.z,s[6]=Ro.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],S=n[3],_=n[7],y=n[11],E=n[15],b=s[0],w=s[4],T=s[8],v=s[12],M=s[1],C=s[5],L=s[9],P=s[13],N=s[2],H=s[6],B=s[10],Y=s[14],k=s[3],j=s[7],it=s[11],ut=s[15];return r[0]=o*b+a*M+l*N+c*k,r[4]=o*w+a*C+l*H+c*j,r[8]=o*T+a*L+l*B+c*it,r[12]=o*v+a*P+l*Y+c*ut,r[1]=h*b+d*M+u*N+f*k,r[5]=h*w+d*C+u*H+f*j,r[9]=h*T+d*L+u*B+f*it,r[13]=h*v+d*P+u*Y+f*ut,r[2]=p*b+x*M+g*N+m*k,r[6]=p*w+x*C+g*H+m*j,r[10]=p*T+x*L+g*B+m*it,r[14]=p*v+x*P+g*Y+m*ut,r[3]=S*b+_*M+y*N+E*k,r[7]=S*w+_*C+y*H+E*j,r[11]=S*T+_*L+y*B+E*it,r[15]=S*v+_*P+y*Y+E*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],S=d*g*c-x*u*c+x*l*f-a*g*f-d*l*m+a*u*m,_=p*u*c-h*g*c-p*l*f+o*g*f+h*l*m-o*u*m,y=h*x*c-p*d*c+p*a*f-o*x*f-h*a*m+o*d*m,E=p*d*l-h*x*l-p*a*u+o*x*u+h*a*g-o*d*g,b=e*S+n*_+s*y+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=S*w,t[1]=(x*u*r-d*g*r-x*s*f+n*g*f+d*s*m-n*u*m)*w,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*w,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*w,t[4]=_*w,t[5]=(h*g*r-p*u*r+p*s*f-e*g*f-h*s*m+e*u*m)*w,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*w,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*w,t[8]=y*w,t[9]=(p*d*r-h*x*r-p*n*f+e*x*f+h*n*m-e*d*m)*w,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*w,t[12]=E*w,t[13]=(h*x*s-p*d*s+p*n*u-e*x*u-h*n*g+e*d*g)*w,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*g-e*a*g)*w,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,S=l*c,_=l*h,y=l*d,E=n.x,b=n.y,w=n.z;return s[0]=(1-(x+m))*E,s[1]=(f+y)*E,s[2]=(p-_)*E,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(u+m))*b,s[6]=(g+S)*b,s[7]=0,s[8]=(p+_)*w,s[9]=(g-S)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let c=1/r,h=1/o,d=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,p;if(a===pi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===aa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,p,x;if(a===pi)p=(o+r)*d,x=-2*d;else if(a===aa)p=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new A,Xn=new Wt,sp=new A(0,0,0),rp=new A(1,1,1),Ii=new A,Ro=new A,Cn=new A,Gu=new Wt,Wu=new Ne,He=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,Xu=new A,Is=new Ne,ci=new Wt,Co=new A,Mr=new A,ap=new A,lp=new Ne,qu=new A(1,0,0),Yu=new A(0,1,0),Zu=new A(0,0,1),Ku={type:"added"},cp={type:"removed"},Ds={type:"childadded",child:null},Cl={type:"childremoved",child:null},an=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new He,n=new Ne,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ne}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Mr,Co,this.up):ci.lookAt(Co,Mr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(ci),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new A(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new A,hi=new A,Pl=new A,ui=new A,Ls=new A,Us=new A,ju=new A,Il=new A,Dl=new A,Ll=new A,Ul=new Ee,Nl=new Ee,zl=new Ee,Ni=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),hi.subVectors(n,e),Pl.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(hi),l=qn.dot(Pl),c=hi.dot(hi),h=hi.dot(Pl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ul.setScalar(0),Nl.setScalar(0),zl.setScalar(0),Ul.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),hi.subVectors(t,e),qn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),qn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Us.subVectors(r,n),Il.subVectors(t,n);let l=Ls.dot(Il),c=Us.dot(Il);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,s);let h=Ls.dot(Dl),d=Us.dot(Dl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ls,o);Ll.subVectors(t,r);let f=Ls.dot(Ll),p=Us.dot(Ll);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Us,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return ju.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(ju,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(Ls,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=jf(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bl(o,r,t+1/3),this.g=Bl(o,r,t),this.b=Bl(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return le.fromWorkingColorSpace(pn.copy(this),t),Math.round(cn(pn.r*255,0,255))*65536+Math.round(cn(pn.g*255,0,255))*256+Math.round(cn(pn.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=ye){le.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Po);let n=Ml(Di.h,Po.h,e),s=Ml(Di.s,Po.s,e),r=Ml(Di.l,Po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new zt;zt.NAMES=sd;var hp=0,Zn=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=mi(),this.name="",this.blending=zi,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==Nn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_n=class extends Zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=X0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new A,Io=new K,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fc&&(t.usage=this.usage),t}};var da=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=0,Un=new Wt,Ol=new an,Ns=new A,Pn=new xi,_r=new xi,rn=new A,Me=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?fa:da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Pn.min,_r.min),Pn.expandByPoint(rn),rn.addVectors(Pn.max,_r.max),Pn.expandByPoint(rn)):(Pn.expandByPoint(_r.min),Pn.expandByPoint(_r.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),rn.add(Ns)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new A,l[T]=new A;let c=new A,h=new A,d=new A,u=new K,f=new K,p=new K,x=new A,g=new A;function m(T,v,M){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,v),p.fromBufferAttribute(r,M),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(C),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[T].add(x),a[v].add(x),a[M].add(x),l[T].add(g),l[v].add(g),l[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,v=S.length;T<v;++T){let M=S[T],C=M.start,L=M.count;for(let P=C,N=C+L;P<N;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new A,y=new A,E=new A,b=new A;function w(T){E.fromBufferAttribute(s,T),b.copy(E);let v=a[T];_.copy(v),_.sub(E.multiplyScalar(E.dot(v))).normalize(),y.crossVectors(b,v);let C=y.dot(l[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,v=S.length;T<v;++T){let M=S[T],C=M.start,L=M.count;for(let P=C,N=C+L;P<N;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,d=new A;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ue(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new Wt,es=new zr,Do=new vi,Qu=new A,Lo=new A,Uo=new A,No=new A,Fl=new A,zo=new A,$u=new A,Bo=new A,Zt=class extends an{constructor(t=new Me,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Fl.fromBufferAttribute(d,t),o?zo.addScaledVector(Fl,h):zo.addScaledVector(Fl.sub(e),h))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Do.containsPoint(es.origin)===!1&&(es.intersectSphere(Do,Qu)===null||es.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(Ju.copy(r).invert(),es.copy(t.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],S=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,E=_;y<E;y+=3){let b=a.getX(y),w=a.getX(y+1),T=a.getX(y+2);s=Oo(this,m,t,n,c,h,d,b,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Oo(this,o,t,n,c,h,d,S,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],S=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,E=_;y<E;y+=3){let b=y,w=y+1,T=y+2;s=Oo(this,m,t,n,c,h,d,b,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,_=g+1,y=g+2;s=Oo(this,o,t,n,c,h,d,S,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function dp(i,t,e,n,s,r,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:i}}function Oo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Lo),i.getVertexPosition(l,Uo),i.getVertexPosition(c,No);let h=dp(i,t,e,n,Lo,Uo,No,$u);if(h){let d=new A;Ni.getBarycoord($u,Lo,Uo,No,d),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,l,c,d,new K)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,l,c,d,new K)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,l,c,d,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new A,materialIndex:0};Ni.getNormal(Lo,Uo,No,u.normal),h.face=u,h.barycoord=d}return h}var de=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function p(x,g,m,S,_,y,E,b,w,T,v){let M=y/w,C=E/T,L=y/2,P=E/2,N=b/2,H=w+1,B=T+1,Y=0,k=0,j=new A;for(let it=0;it<B;it++){let ut=it*C-P;for(let Dt=0;Dt<H;Dt++){let Jt=Dt*M-L;j[x]=Jt*S,j[g]=ut*_,j[m]=N,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[m]=b>0?1:-1,h.push(j.x,j.y,j.z),d.push(Dt/w),d.push(1-it/T),Y+=1}}for(let it=0;it<T;it++)for(let ut=0;ut<w;ut++){let Dt=u+ut+H*it,Jt=u+ut+H*(it+1),G=u+(ut+1)+H*(it+1),nt=u+(ut+1)+H*it;l.push(Dt,Jt,nt),l.push(Jt,G,nt),k+=6}a.addGroup(f,k,v),f+=k,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var ln={clone:Qs,merge:vn},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new A,t0=new K,e0=new K,on=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hc*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,t0,e0),e.subVectors(e0,t0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Bs=1,Wc=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(zs,Bs,t,e);s.layers=this.layers,this.add(s);let r=new on(zs,Bs,t,e);r.layers=this.layers,this.add(r);let o=new on(zs,Bs,t,e);o.layers=this.layers,this.add(o);let a=new on(zs,Bs,t,e);a.layers=this.layers,this.add(a);let l=new on(zs,Bs,t,e);l.layers=this.layers,this.add(l);let c=new on(zs,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ma=class extends hn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xc=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Qe});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=zn),new Wc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=new A,gp=new A,xp=new ne,fi=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hl.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xp.getNormalMatrix(t),s=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new vi,Fo=new A,Br=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],S=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-f,y-m).normalize(),n[1].setComponents(l+r,u+c,g+f,y+m).normalize(),n[2].setComponents(l+o,u+h,g+p,y+S).normalize(),n[3].setComponents(l-o,u-h,g-p,y-S).normalize(),n[4].setComponents(l-a,u-d,g-x,y-_).normalize(),e===pi)n[5].setComponents(l+a,u+d,g+x,y+_).normalize();else if(e===aa)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function od(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ze=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*u-o;for(let _=0;_<c;_++){let y=_*d-r;p.push(y,-S,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let _=S+c*m,y=S+c*(m+1),E=S+1+c*(m+1),b=S+1+c*m;f.push(_,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:yp,alphahash_pars_fragment:Mp,alphamap_fragment:_p,alphamap_pars_fragment:Sp,alphatest_fragment:bp,alphatest_pars_fragment:Ep,aomap_fragment:wp,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Dp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Bp,color_fragment:Op,color_pars_fragment:Fp,color_pars_vertex:Hp,color_vertex:kp,common:Vp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:Kp,colorspace_pars_fragment:jp,envmap_fragment:Jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:$p,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:dm,lights_toon_pars_fragment:fm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:Mm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Em,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Im,morphcolor_vertex:Dm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Um,morphtarget_vertex:Nm,normal_fragment_begin:zm,normal_fragment_maps:Bm,normal_pars_fragment:Om,normal_pars_vertex:Fm,normal_vertex:Hm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:Km,dithering_fragment:jm,dithering_pars_fragment:Jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:og,skinnormal_vertex:ag,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:dg,transmission_pars_fragment:fg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:xg,background_vert:vg,background_frag:yg,backgroundCube_vert:Mg,backgroundCube_frag:_g,cube_vert:Sg,cube_frag:bg,depth_vert:Eg,depth_frag:wg,distanceRGBA_vert:Tg,distanceRGBA_frag:Ag,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Pg,linedashed_frag:Ig,meshbasic_vert:Dg,meshbasic_frag:Lg,meshlambert_vert:Ug,meshlambert_frag:Ng,meshmatcap_vert:zg,meshmatcap_frag:Bg,meshnormal_vert:Og,meshnormal_frag:Fg,meshphong_vert:Hg,meshphong_frag:kg,meshphysical_vert:Vg,meshphysical_frag:Gg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Kg,sprite_vert:jg,sprite_frag:Jg},mt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Qn={basic:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:vn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:vn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:vn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:vn([mt.points,mt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:vn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:vn([mt.common,mt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:vn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:vn([mt.sprite,mt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:vn([mt.common,mt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:vn([mt.lights,mt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Qn.physical={uniforms:vn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Ho={r:0,b:0,g:0},is=new He,Qg=new Wt;function $g(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,y=p(S);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,_){let y=p(_);y&&(y.isCubeTexture||y.mapping===Ha)?(h===void 0&&(h=new Zt(new de(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:Qs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(_.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(is)),h.material.toneMapped=le.getTransfer(y.colorSpace)!==ve,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Zt(new ze(2,2),new me({name:"BackgroundMaterial",uniforms:Qs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,_){S.getRGB(Ho,rd(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:x,addToRenderList:g}}function tx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,C,L,P,N){let H=!1,B=d(P,L,C);r!==B&&(r=B,c(r.object)),H=f(M,P,L,N),H&&p(M,P,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(M,C,L,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,C,L){let P=L.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let H=N[C.id];H===void 0&&(H={},N[C.id]=H);let B=H[P];return B===void 0&&(B=u(l()),H[P]=B),B}function u(M){let C=[],L=[],P=[];for(let N=0;N<e;N++)C[N]=0,L[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:P,object:M,attributes:{},index:null}}function f(M,C,L,P){let N=r.attributes,H=C.attributes,B=0,Y=L.getAttributes();for(let k in Y)if(Y[k].location>=0){let it=N[k],ut=H[k];if(ut===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),it===void 0||it.attribute!==ut||ut&&it.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function p(M,C,L,P){let N={},H=C.attributes,B=0,Y=L.getAttributes();for(let k in Y)if(Y[k].location>=0){let it=H[k];it===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));let ut={};ut.attribute=it,it&&it.data&&(ut.data=it.data),N[k]=ut,B++}r.attributes=N,r.attributesNum=B,r.index=P}function x(){let M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function g(M){m(M,0)}function m(M,C){let L=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),N[M]!==C&&(i.vertexAttribDivisor(M,C),N[M]=C)}function S(){let M=r.newAttributes,C=r.enabledAttributes;for(let L=0,P=C.length;L<P;L++)C[L]!==M[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function _(M,C,L,P,N,H,B){B===!0?i.vertexAttribIPointer(M,C,L,N,H):i.vertexAttribPointer(M,C,L,P,N,H)}function y(M,C,L,P){x();let N=P.attributes,H=L.getAttributes(),B=C.defaultAttributeValues;for(let Y in H){let k=H[Y];if(k.location>=0){let j=N[Y];if(j===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let it=j.normalized,ut=j.itemSize,Dt=t.get(j);if(Dt===void 0)continue;let Jt=Dt.buffer,G=Dt.type,nt=Dt.bytesPerElement,vt=G===i.INT||G===i.UNSIGNED_INT||j.gpuType===Dh;if(j.isInterleavedBufferAttribute){let rt=j.data,pt=rt.stride,Tt=j.offset;if(rt.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)m(k.location+At,rt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let At=0;At<k.locationSize;At++)g(k.location+At);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let At=0;At<k.locationSize;At++)_(k.location+At,ut/k.locationSize,G,it,pt*nt,(Tt+ut/k.locationSize*At)*nt,vt)}else{if(j.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt,j.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let rt=0;rt<k.locationSize;rt++)_(k.location+rt,ut/k.locationSize,G,it,ut*nt,ut/k.locationSize*rt*nt,vt)}}else if(B!==void 0){let it=B[Y];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(k.location,it);break;case 3:i.vertexAttrib3fv(k.location,it);break;case 4:i.vertexAttrib4fv(k.location,it);break;default:i.vertexAttrib1fv(k.location,it)}}}}S()}function E(){T();for(let M in n){let C=n[M];for(let L in C){let P=C[L];for(let N in P)h(P[N].object),delete P[N];delete C[L]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let L in C){let P=C[L];for(let N in P)h(P[N].object),delete P[N];delete C[L]}delete n[M.id]}function w(M){for(let C in n){let L=n[C];if(L[M.id]===void 0)continue;let P=L[M.id];for(let N in P)h(P[N].object),delete P[N];delete L[M.id]}}function T(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function ex(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==In&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ti&&!T)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function ix(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,_=S*4,y=m.clippingState||null;l.value=y,y=h(p,u,_,f);for(let E=0;E!==_;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(d[_]).applyMatrix4(S,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function sx(i){let t=new WeakMap;function e(o,a){return a===cc?o.mapping=js:a===hc&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===hc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $s=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,n0=[.125,.215,.35,.446,.526,.582],os=20,kl=new $s,i0=new zt,Vl=null,Gl=0,Wl=0,Xl=!1,rs=(1+Math.sqrt(5))/2,Os=1/rs,s0=[new A(-rs,Os,0),new A(rs,Os,0),new A(-Os,0,rs),new A(Os,0,rs),new A(0,rs,-Os),new A(0,rs,Os),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],tr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vl,Gl,Wl),this._renderer.xr.enabled=Xl,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:nn,format:In,colorSpace:or,depthBuffer:!1},s=r0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=r0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ox(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,n,s){let a=new on(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(i0),h.toneMapping=Bi,h.autoClear=!1;let f=new _n({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),p=new Zt(new de,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(i0),x=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;ko(s,S*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===js||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ko(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,kl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=s0[(s-r-1)%s0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Zt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*os-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let m=[],S=0;for(let w=0;w<os;++w){let T=w/x,v=Math.exp(-T*T/2);m.push(v),w===0?S+=v:w<g&&(S+=2*v)}for(let w=0;w<m.length;w++)m[w]=m[w]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let y=this._sizeLods[s],E=3*y*(s>_-Ws?s-_+Ws:0),b=4*(this._cubeSize-y);ko(e,E,b,3*y,2*y),l.setRenderTarget(e),l.render(d,kl)}};function rx(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+n0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ws?l=n0[o-i+Ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,S=new Float32Array(x*p*f),_=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,T=b>2?0:-1,v=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];S.set(v,x*p*b),_.set(u,g*p*b);let M=[b,b,b,b,b,b];y.set(M,m*p*b)}let E=new Me;E.setAttribute("position",new Ue(S,x)),E.setAttribute("uv",new Ue(_,g)),E.setAttribute("faceIndex",new Ue(y,m)),t.push(E),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function r0(i,t,e){let n=new Fe(i,t,e);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ox(i,t,e){let n=new Float32Array(os),s=new A(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function o0(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function a0(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function ax(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===hc,h=l===js||l===Js;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new tr(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new tr(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let _=0,y=S.length;_<y;_+=3){let E=S[_+0],b=S[_+1],w=S[_+2];u.push(E,b,b,w,w,E)}}else if(p!==void 0){let S=p.array;x=p.version;for(let _=0,y=S.length/3-1;_<y;_+=3){let E=_+0,b=_+1,w=_+2;u.push(E,b,b,w,w,E)}}else return;let g=new(id(u)?fa:da)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function hx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,p);let m=0;for(let S=0;S<p;S++)m+=f[S]*x[S];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ux(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dx(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let v=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*E*4*d),w=new ha(b,y,E,d);w.type=ti,w.needsUpdate=!0;let T=_*4;for(let M=0;M<d;M++){let C=g[M],L=m[M],P=S[M],N=y*E*4*M;for(let H=0;H<C.count;H++){let B=H*T;f===!0&&(s.fromBufferAttribute(C,H),b[N+B+0]=s.x,b[N+B+1]=s.y,b[N+B+2]=s.z,b[N+B+3]=0),p===!0&&(s.fromBufferAttribute(L,H),b[N+B+4]=s.x,b[N+B+5]=s.y,b[N+B+6]=s.z,b[N+B+7]=0),x===!0&&(s.fromBufferAttribute(P,H),b[N+B+8]=s.x,b[N+B+9]=s.y,b[N+B+10]=s.z,b[N+B+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new K(y,E)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var er=class extends hn{constructor(t,e,n,s,r,o,a,l,c,h=qs){if(h!==qs&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qs&&(n=cs),n===void 0&&h===Hi&&(n=Fi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ad=new hn,l0=new er(1,1),ld=new ha,cd=new Gc,hd=new ma,c0=[],h0=[],u0=new Float32Array(16),d0=new Float32Array(9),f0=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=c0[s];if(r===void 0&&(r=new Float32Array(s),c0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=h0[t];e===void 0&&(e=new Int32Array(t),h0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;f0.set(n),i.uniformMatrix2fv(this.addr,!1,f0),en(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;d0.set(n),i.uniformMatrix3fv(this.addr,!1,d0),en(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;u0.set(n),i.uniformMatrix4fv(this.addr,!1,u0),en(e,n)}}function _x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(l0.compareFunction=nd,r=l0):r=ad,e.setTexture2D(t||r,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hd,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function Lx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return _x;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return Ex;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(i,t){i.uniform1fv(this.addr,t)}function Nx(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function zx(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Bx(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Ox(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fx(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hx(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Gx(i,t){i.uniform3iv(this.addr,t)}function Wx(i,t){i.uniform4iv(this.addr,t)}function Xx(i,t){i.uniform1uiv(this.addr,t)}function qx(i,t){i.uniform2uiv(this.addr,t)}function Yx(i,t){i.uniform3uiv(this.addr,t)}function Zx(i,t){i.uniform4uiv(this.addr,t)}function Kx(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ad,r[o])}function jx(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cd,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hd,r[o])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ld,r[o])}function $x(i){switch(i){case 5126:return Ux;case 35664:return Nx;case 35665:return zx;case 35666:return Bx;case 35674:return Ox;case 35675:return Fx;case 35676:return Hx;case 5124:case 35670:return kx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},Zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function p0(i,t){i.seq.push(t),i.map[t.id]=t}function t1(i,t,e){let n=i.name,s=n.length;for(ql.lastIndex=0;;){let r=ql.exec(n),o=ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){p0(e,c===void 0?new qc(a,i,t):new Yc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Zc(a),p0(e,d)),e=d}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function m0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var e1=37297,n1=0;function i1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var g0=new ne;function s1(i){le._getMatrix(g0,le.workingColorSpace,i);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function x0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+i1(i.getShaderSource(t),o)}else return s}function r1(i,t){let e=s1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(i,t){let e;switch(t){case Ah:e="Linear";break;case Rh:e="Reinhard";break;case Ch:e="Cineon";break;case Kr:e="ACESFilmic";break;case Ph:e="AgX";break;case Ih:e="Neutral";break;case Of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vo=new A;function a1(){le.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function c1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pr(i){return i!==""}function v0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(u1,f1)}var d1=new Map;function f1(i,t){let e=ie[t];if(e===void 0){let n=d1.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(i){return i.replace(p1,m1)}function m1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function g1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===W0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function x1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Js:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Js&&(t="ENVMAP_MODE_REFRACTION"),t}function y1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case X0:t="ENVMAP_BLENDING_MULTIPLY";break;case zf:t="ENVMAP_BLENDING_MIX";break;case Bf:t="ENVMAP_BLENDING_ADD";break}return t}function M1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g1(e),c=x1(e),h=v1(e),d=y1(e),u=M1(e),f=l1(e),p=c1(r),x=s.createProgram(),g,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(g=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Bi?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=Kc(o),o=v0(o,e),o=y0(o,e),a=Kc(a),a=v0(a,e),a=y0(a,e),o=M0(o),a=M0(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=S+g+o,y=S+m+a,E=m0(s,s.VERTEX_SHADER,_),b=m0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(b).trim(),H=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,b);else{let Y=x0(s,E,"vertex"),k=x0(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+Y+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||N==="")&&(B=!1);B&&(C.diagnostics={runnable:H,programLog:L,vertexShader:{log:P,prefix:g},fragmentShader:{log:N,prefix:m}})}s.deleteShader(E),s.deleteShader(b),T=new Zs(s,x),v=h1(s,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,e1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}var S1=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jc(t),e.set(t,n)),n}},Jc=class{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}};function b1(i,t,e,n,s,r,o){let a=new ua,l=new jc,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,M,C,L,P){let N=L.fog,H=P.geometry,B=v.isMeshStandardMaterial?L.environment:null,Y=(v.isMeshStandardMaterial?e:t).get(v.envMap||B),k=Y&&Y.mapping===Ha?Y.image.height:null,j=p[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ut=it!==void 0?it.length:0,Dt=0;H.morphAttributes.position!==void 0&&(Dt=1),H.morphAttributes.normal!==void 0&&(Dt=2),H.morphAttributes.color!==void 0&&(Dt=3);let Jt,G,nt,vt;if(j){let _e=Qn[j];Jt=_e.vertexShader,G=_e.fragmentShader}else Jt=v.vertexShader,G=v.fragmentShader,l.update(v),nt=l.getVertexShaderID(v),vt=l.getFragmentShaderID(v);let rt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Tt=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,$t=!!v.map,$=!!v.matcap,lt=!!Y,U=!!v.aoMap,Pt=!!v.lightMap,st=!!v.bumpMap,yt=!!v.normalMap,ct=!!v.displacementMap,Ft=!!v.emissiveMap,Mt=!!v.metalnessMap,D=!!v.roughnessMap,R=v.anisotropy>0,V=v.clearcoat>0,J=v.dispersion>0,et=v.iridescence>0,Q=v.sheen>0,It=v.transmission>0,dt=R&&!!v.anisotropyMap,xt=V&&!!v.clearcoatMap,Qt=V&&!!v.clearcoatNormalMap,ot=V&&!!v.clearcoatRoughnessMap,Rt=et&&!!v.iridescenceMap,Vt=et&&!!v.iridescenceThicknessMap,Xt=Q&&!!v.sheenColorMap,Ct=Q&&!!v.sheenRoughnessMap,ae=!!v.specularMap,Yt=!!v.specularColorMap,he=!!v.specularIntensityMap,z=It&&!!v.transmissionMap,ft=It&&!!v.thicknessMap,Z=!!v.gradientMap,tt=!!v.alphaMap,bt=v.alphaTest>0,_t=!!v.alphaHash,te=!!v.extensions,Ve=Bi;v.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let dn={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Jt,fragmentShader:G,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&P.instanceColor!==null,instancingMorph:Tt&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:or,alphaToCoverage:!!v.alphaToCoverage,map:$t,matcap:$,envMap:lt,envMapMode:lt&&Y.mapping,envMapCubeUVHeight:k,aoMap:U,lightMap:Pt,bumpMap:st,normalMap:yt,displacementMap:u&&ct,emissiveMap:Ft,normalMapObjectSpace:yt&&v.normalMapType===Vf,normalMapTangentSpace:yt&&v.normalMapType===Fh,metalnessMap:Mt,roughnessMap:D,anisotropy:R,anisotropyMap:dt,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ot,dispersion:J,iridescence:et,iridescenceMap:Rt,iridescenceThicknessMap:Vt,sheen:Q,sheenColorMap:Xt,sheenRoughnessMap:Ct,specularMap:ae,specularColorMap:Yt,specularIntensityMap:he,transmission:It,transmissionMap:z,thicknessMap:ft,gradientMap:Z,opaque:v.transparent===!1&&v.blending===zi&&v.alphaToCoverage===!1,alphaMap:tt,alphaTest:bt,alphaHash:_t,combine:v.combine,mapUv:$t&&x(v.map.channel),aoMapUv:U&&x(v.aoMap.channel),lightMapUv:Pt&&x(v.lightMap.channel),bumpMapUv:st&&x(v.bumpMap.channel),normalMapUv:yt&&x(v.normalMap.channel),displacementMapUv:ct&&x(v.displacementMap.channel),emissiveMapUv:Ft&&x(v.emissiveMap.channel),metalnessMapUv:Mt&&x(v.metalnessMap.channel),roughnessMapUv:D&&x(v.roughnessMap.channel),anisotropyMapUv:dt&&x(v.anisotropyMap.channel),clearcoatMapUv:xt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(v.sheenRoughnessMap.channel),specularMapUv:ae&&x(v.specularMap.channel),specularColorMapUv:Yt&&x(v.specularColorMap.channel),specularIntensityMapUv:he&&x(v.specularIntensityMap.channel),transmissionMapUv:z&&x(v.transmissionMap.channel),thicknessMapUv:ft&&x(v.thicknessMap.channel),alphaMapUv:tt&&x(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(yt||R),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&($t||tt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:pt,skinning:P.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:$t&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Je,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dn.vertexUv1s=c.has(1),dn.vertexUv2s=c.has(2),dn.vertexUv3s=c.has(3),c.clear(),dn}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(S(M,v),_(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function S(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let M=p[v.type],C;if(M){let L=Qn[M];C=ln.clone(L.uniforms)}else C=v.uniforms;return C}function E(v,M){let C;for(let L=0,P=h.length;L<P;L++){let N=h[L];if(N.cacheKey===M){C=N,++C.usedTimes;break}}return C===void 0&&(C=new _1(i,M,v,r),h.push(C)),C}function b(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function w(v){l.remove(v)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:T}}function E1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function S0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function b0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,p,x,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||w1),n.length>1&&n.sort(u||S0),s.length>1&&s.sort(u||S0)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function T1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new b0,i.set(n,[o])):s>=r.length?(o=new b0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new zt};break;case"SpotLight":e={position:new A,direction:new A,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C1=0;function P1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I1(i){let t=new A1,e=R1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new Wt,o=new Wt;function a(c){let h=0,d=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,S=0,_=0,y=0,E=0,b=0,w=0;c.sort(P1);for(let v=0,M=c.length;v<M;v++){let C=c[v],L=C.color,P=C.intensity,N=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*P,d+=L.g*P,u+=L.b*P;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],P);w++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,k=e.get(C);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=C.shadow.matrix,S++}n.directional[f]=B,f++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(L).multiplyScalar(P),B.distance=N,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[x]=B;let Y=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,Y.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=Y.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=H,y++}x++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(L).multiplyScalar(P),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=B,g++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let Y=C.shadow,k=e.get(C);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=B,p++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(P),B.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==f||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==S||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==E||T.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,T.directionalLength=f,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=S,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=E,T.numLightProbes=w,n.version=C1++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function E0(i){let t=new I1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function D1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new E0(i),t.set(s,[a])):r>=o.length?(a=new E0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qc=class extends Zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$c=class extends Zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`;function N1(i,t,e){let n=new Br,s=new K,r=new K,o=new Ee,a=new Qc({depthPacking:kf}),l=new $c,c={},h=e.maxTextureSize,d={[Oi]:mn,[mn]:Oi,[Je]:Je},u=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:L1,fragmentShader:U1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=W0;let m=this.type;this.render=function(b,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Qe),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=m!==di&&this.type===di,N=m===di&&this.type!==di;for(let H=0,B=b.length;H<B;H++){let Y=b[H],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||P===!0||N===!0){let ut=this.type!==di?{minFilter:$e,magFilter:$e}:{};k.map!==null&&k.map.dispose(),k.map=new Fe(s.x,s.y,ut),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let it=k.getViewportCount();for(let ut=0;ut<it;ut++){let Dt=k.getViewport(ut);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),L.viewport(o),k.updateMatrices(Y,ut),n=k.getFrustum(),y(w,T,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===di&&S(k,T),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,M,C)};function S(b,w){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Fe(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,T,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,T,f,x,null)}function _(b,w,T,v){let M=null,C=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let L=M.uuid,P=w.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let H=N[P];H===void 0&&(H=M.clone(),N[P]=H,w.addEventListener("dispose",E)),M=H}if(M.visible=w.visible,M.wireframe=w.wireframe,v===di?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:d[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=T}return M}function y(b,w,T,v,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===di)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let P=t.update(b),N=b.material;if(Array.isArray(N)){let H=P.groups;for(let B=0,Y=H.length;B<Y;B++){let k=H[B],j=N[k.materialIndex];if(j&&j.visible){let it=_(b,j,v,M);b.onBeforeShadow(i,b,w,T,P,it,k),i.renderBufferDirect(T,null,P,it,b,k),b.onAfterShadow(i,b,w,T,P,it,k)}}}else if(N.visible){let H=_(b,N,v,M);b.onBeforeShadow(i,b,w,T,P,H,null),i.renderBufferDirect(T,null,P,H,b,null),b.onAfterShadow(i,b,w,T,P,H,null)}}let L=b.children;for(let P=0,N=L.length;P<N;P++)y(L[P],w,T,v,M)}function E(b){b.target.removeEventListener("dispose",E);for(let T in c){let v=c[T],M=b.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var z1={[nc]:ic,[sc]:ac,[rc]:lc,[Ks]:oc,[ic]:nc,[ac]:sc,[lc]:rc,[oc]:Ks};function B1(i,t){function e(){let z=!1,ft=new Ee,Z=null,tt=new Ee(0,0,0,0);return{setMask:function(bt){Z!==bt&&!z&&(i.colorMask(bt,bt,bt,bt),Z=bt)},setLocked:function(bt){z=bt},setClear:function(bt,_t,te,Ve,dn){dn===!0&&(bt*=Ve,_t*=Ve,te*=Ve),ft.set(bt,_t,te,Ve),tt.equals(ft)===!1&&(i.clearColor(bt,_t,te,Ve),tt.copy(ft))},reset:function(){z=!1,Z=null,tt.set(-1,0,0,0)}}}function n(){let z=!1,ft=!1,Z=null,tt=null,bt=null;return{setReversed:function(_t){if(ft!==_t){let te=t.get("EXT_clip_control");ft?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let Ve=bt;bt=null,this.setClear(Ve)}ft=_t},getReversed:function(){return ft},setTest:function(_t){_t?rt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!z&&(i.depthMask(_t),Z=_t)},setFunc:function(_t){if(ft&&(_t=z1[_t]),tt!==_t){switch(_t){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=_t}},setLocked:function(_t){z=_t},setClear:function(_t){bt!==_t&&(ft&&(_t=1-_t),i.clearDepth(_t),bt=_t)},reset:function(){z=!1,Z=null,tt=null,bt=null,ft=!1}}}function s(){let z=!1,ft=null,Z=null,tt=null,bt=null,_t=null,te=null,Ve=null,dn=null;return{setTest:function(_e){z||(_e?rt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(_e){ft!==_e&&!z&&(i.stencilMask(_e),ft=_e)},setFunc:function(_e,Vn,ri){(Z!==_e||tt!==Vn||bt!==ri)&&(i.stencilFunc(_e,Vn,ri),Z=_e,tt=Vn,bt=ri)},setOp:function(_e,Vn,ri){(_t!==_e||te!==Vn||Ve!==ri)&&(i.stencilOp(_e,Vn,ri),_t=_e,te=Vn,Ve=ri)},setLocked:function(_e){z=_e},setClear:function(_e){dn!==_e&&(i.clearStencil(_e),dn=_e)},reset:function(){z=!1,ft=null,Z=null,tt=null,bt=null,_t=null,te=null,Ve=null,dn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,S=null,_=null,y=null,E=null,b=null,w=new zt(0,0,0),T=0,v=!1,M=null,C=null,L=null,P=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=Y>=2);let j=null,it={},ut=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Jt=new Ee().fromArray(ut),G=new Ee().fromArray(Dt);function nt(z,ft,Z,tt){let bt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(z,_t),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Z;te++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(ft+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return _t}let vt={};vt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ks),st(!1),yt(Ru),rt(i.CULL_FACE),U(Qe);function rt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function pt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Tt(z,ft){return d[z]!==ft?(i.bindFramebuffer(z,ft),d[z]=ft,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function At(z,ft){let Z=f,tt=!1;if(z){Z=u.get(ft),Z===void 0&&(Z=[],u.set(ft,Z));let bt=z.textures;if(Z.length!==bt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,te=bt.length;_t<te;_t++)Z[_t]=i.COLOR_ATTACHMENT0+_t;Z.length=bt.length,tt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Z)}function $t(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let $={[Nn]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};$[Ef]=i.MIN,$[wf]=i.MAX;let lt={[rr]:i.ZERO,[Tf]:i.ONE,[Af]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Fa]:i.DST_COLOR,[Oa]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Uf]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,ft,Z,tt,bt,_t,te,Ve,dn,_e){if(z===Qe){x===!0&&(pt(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),z!==Th){if(z!==g||_e!==v){if((m!==Nn||y!==Nn)&&(i.blendEquation(i.FUNC_ADD),m=Nn,y=Nn),_e)switch(z){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,_=null,E=null,b=null,w.set(0,0,0),T=0,g=z,v=_e}return}bt=bt||ft,_t=_t||Z,te=te||tt,(ft!==m||bt!==y)&&(i.blendEquationSeparate($[ft],$[bt]),m=ft,y=bt),(Z!==S||tt!==_||_t!==E||te!==b)&&(i.blendFuncSeparate(lt[Z],lt[tt],lt[_t],lt[te]),S=Z,_=tt,E=_t,b=te),(Ve.equals(w)===!1||dn!==T)&&(i.blendColor(Ve.r,Ve.g,Ve.b,dn),w.copy(Ve),T=dn),g=z,v=!1}function Pt(z,ft){z.side===Je?pt(i.CULL_FACE):rt(i.CULL_FACE);let Z=z.side===mn;ft&&(Z=!Z),st(Z),z.blending===zi&&z.transparent===!1?U(Qe):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let tt=z.stencilWrite;a.setTest(tt),tt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ft(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function yt(z){z!==Mf?(rt(i.CULL_FACE),z!==C&&(z===Ru?i.cullFace(i.BACK):z===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),C=z}function ct(z){z!==L&&(B&&i.lineWidth(z),L=z)}function Ft(z,ft,Z){z?(rt(i.POLYGON_OFFSET_FILL),(P!==ft||N!==Z)&&(i.polygonOffset(ft,Z),P=ft,N=Z)):pt(i.POLYGON_OFFSET_FILL)}function Mt(z){z?rt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function D(z){z===void 0&&(z=i.TEXTURE0+H-1),j!==z&&(i.activeTexture(z),j=z)}function R(z,ft,Z){Z===void 0&&(j===null?Z=i.TEXTURE0+H-1:Z=j);let tt=it[Z];tt===void 0&&(tt={type:void 0,texture:void 0},it[Z]=tt),(tt.type!==z||tt.texture!==ft)&&(j!==Z&&(i.activeTexture(Z),j=Z),i.bindTexture(z,ft||vt[z]),tt.type=z,tt.texture=ft)}function V(){let z=it[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(z){Jt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Jt.copy(z))}function Ct(z){G.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),G.copy(z))}function ae(z,ft){let Z=c.get(ft);Z===void 0&&(Z=new WeakMap,c.set(ft,Z));let tt=Z.get(z);tt===void 0&&(tt=i.getUniformBlockIndex(ft,z.name),Z.set(z,tt))}function Yt(z,ft){let tt=c.get(ft).get(z);l.get(ft)!==tt&&(i.uniformBlockBinding(ft,tt,z.__bindingPointIndex),l.set(ft,tt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,it={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,S=null,_=null,y=null,E=null,b=null,w=new zt(0,0,0),T=0,v=!1,M=null,C=null,L=null,P=null,N=null,Jt.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:pt,bindFramebuffer:Tt,drawBuffers:At,useProgram:$t,setBlending:U,setMaterial:Pt,setFlipSided:st,setCullFace:yt,setLineWidth:ct,setPolygonOffset:Ft,setScissorTest:Mt,activeTexture:D,bindTexture:R,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:Rt,texImage3D:Vt,updateUBOMapping:ae,uniformBlockBinding:Yt,texStorage2D:Qt,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:It,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Xt,viewport:Ct,reset:he}}function w0(i,t,e,n){let s=O1(n);switch(e){case j0:return i*t;case Q0:return i*t;case $0:return i*t*2;case Nh:return i*t/s.components*s.byteLength;case zh:return i*t/s.components*s.byteLength;case td:return i*t*2/s.components*s.byteLength;case Bh:return i*t*2/s.components*s.byteLength;case J0:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Oh:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case dc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ra:case Lc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ed:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O1(i){switch(i){case Yn:case Y0:return{byteLength:1,components:1};case Nr:case Z0:case nn:return{byteLength:2,components:1};case Lh:case Uh:return{byteLength:2,components:4};case cs:case Dh:case ti:return{byteLength:4,components:1};case K0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function F1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new K,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,R){return f?new OffscreenCanvas(D,R):la("canvas")}function x(D,R,V){let J=1,et=Mt(D);if((et.width>V||et.height>V)&&(J=V/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(J*et.width),It=Math.floor(J*et.height);d===void 0&&(d=p(Q,It));let dt=R?p(Q,It):d;return dt.width=Q,dt.height=It,dt.getContext("2d").drawImage(D,0,0,Q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Q+"x"+It+")."),dt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,R,V,J,et=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=R;if(R===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),R===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),R===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),R===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),R===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),R===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),R===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),R===i.RGBA){let It=et?ka:le.getTransfer(J);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=It===ve?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(D,R){let V;return D?R===null||R===cs||R===Fi?V=i.DEPTH24_STENCIL8:R===ti?V=i.DEPTH32F_STENCIL8:R===Nr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===cs||R===Fi?V=i.DEPTH_COMPONENT24:R===ti?V=i.DEPTH_COMPONENT32F:R===Nr&&(V=i.DEPTH_COMPONENT16),V}function E(D,R){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==$e&&D.minFilter!==zn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function b(D){let R=D.target;R.removeEventListener("dispose",b),T(R),R.isVideoTexture&&h.delete(R)}function w(D){let R=D.target;R.removeEventListener("dispose",w),M(R)}function T(D){let R=n.get(D);if(R.__webglInit===void 0)return;let V=D.source,J=u.get(V);if(J){let et=J[R.__cacheKey];et.usedTimes--,et.usedTimes===0&&v(D),Object.keys(J).length===0&&u.delete(V)}n.remove(D)}function v(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let V=D.source,J=u.get(V);delete J[R.__cacheKey],o.memory.textures--}function M(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let et=0;et<R.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(R.__webglFramebuffer[J][et]);else i.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)i.deleteFramebuffer(R.__webglFramebuffer[J]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=D.textures;for(let J=0,et=V.length;J<et;J++){let Q=n.get(V[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(D)}let C=0;function L(){C=0}function P(){let D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function N(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function H(D,R){let V=n.get(D);if(D.isVideoTexture&&ct(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){let J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(V,D,R);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+R)}function B(D,R){let V=n.get(D);if(D.version>0&&V.__version!==D.version){G(V,D,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+R)}function Y(D,R){let V=n.get(D);if(D.version>0&&V.__version!==D.version){G(V,D,R);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+R)}function k(D,R){let V=n.get(D);if(D.version>0&&V.__version!==D.version){nt(V,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+R)}let j={[Mn]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[uc]:i.MIRRORED_REPEAT},it={[$e]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},ut={[Gf]:i.NEVER,[Kf]:i.ALWAYS,[Wf]:i.LESS,[nd]:i.LEQUAL,[Xf]:i.EQUAL,[Zf]:i.GEQUAL,[qf]:i.GREATER,[Yf]:i.NOTEQUAL};function Dt(D,R){if(R.type===ti&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===zn||R.magFilter===xl||R.magFilter===So||R.magFilter===ls||R.minFilter===zn||R.minFilter===xl||R.minFilter===So||R.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,j[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,j[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,j[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,it[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,it[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ut[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===$e||R.minFilter!==So&&R.minFilter!==ls||R.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Jt(D,R){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",b));let J=R.source,et=u.get(J);et===void 0&&(et={},u.set(J,et));let Q=N(R);if(Q!==D.__cacheKey){et[Q]===void 0&&(et[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[Q].usedTimes++;let It=et[D.__cacheKey];It!==void 0&&(et[D.__cacheKey].usedTimes--,It.usedTimes===0&&v(R)),D.__cacheKey=Q,D.__webglTexture=et[Q].texture}return V}function G(D,R,V){let J=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=i.TEXTURE_3D);let et=Jt(D,R),Q=R.source;e.bindTexture(J,D.__webglTexture,i.TEXTURE0+V);let It=n.get(Q);if(Q.version!==It.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let dt=le.getPrimaries(le.workingColorSpace),xt=R.colorSpace===Ui?null:le.getPrimaries(R.colorSpace),Qt=R.colorSpace===Ui||dt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ot=x(R.image,!1,s.maxTextureSize);ot=Ft(R,ot);let Rt=r.convert(R.format,R.colorSpace),Vt=r.convert(R.type),Xt=_(R.internalFormat,Rt,Vt,R.colorSpace,R.isVideoTexture);Dt(J,R);let Ct,ae=R.mipmaps,Yt=R.isVideoTexture!==!0,he=It.__version===void 0||et===!0,z=Q.dataReady,ft=E(R,ot);if(R.isDepthTexture)Xt=y(R.format===Hi,R.type),he&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Xt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ot.width,ot.height,0,Rt,Vt,null));else if(R.isDataTexture)if(ae.length>0){Yt&&he&&e.texStorage2D(i.TEXTURE_2D,ft,Xt,ae[0].width,ae[0].height);for(let Z=0,tt=ae.length;Z<tt;Z++)Ct=ae[Z],Yt?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Rt,Vt,Ct.data):e.texImage2D(i.TEXTURE_2D,Z,Xt,Ct.width,Ct.height,0,Rt,Vt,Ct.data);R.generateMipmaps=!1}else Yt?(he&&e.texStorage2D(i.TEXTURE_2D,ft,Xt,ot.width,ot.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Rt,Vt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ot.width,ot.height,0,Rt,Vt,ot.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Yt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Xt,ae[0].width,ae[0].height,ot.depth);for(let Z=0,tt=ae.length;Z<tt;Z++)if(Ct=ae[Z],R.format!==In)if(Rt!==null)if(Yt){if(z)if(R.layerUpdates.size>0){let bt=w0(Ct.width,Ct.height,R.format,R.type);for(let _t of R.layerUpdates){let te=Ct.data.subarray(_t*bt/Ct.data.BYTES_PER_ELEMENT,(_t+1)*bt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,_t,Ct.width,Ct.height,1,Rt,te)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,ot.depth,Rt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Xt,Ct.width,Ct.height,ot.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,ot.depth,Rt,Vt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Xt,Ct.width,Ct.height,ot.depth,0,Rt,Vt,Ct.data)}else{Yt&&he&&e.texStorage2D(i.TEXTURE_2D,ft,Xt,ae[0].width,ae[0].height);for(let Z=0,tt=ae.length;Z<tt;Z++)Ct=ae[Z],R.format!==In?Rt!==null?Yt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Rt,Vt,Ct.data):e.texImage2D(i.TEXTURE_2D,Z,Xt,Ct.width,Ct.height,0,Rt,Vt,Ct.data)}else if(R.isDataArrayTexture)if(Yt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Xt,ot.width,ot.height,ot.depth),z)if(R.layerUpdates.size>0){let Z=w0(ot.width,ot.height,R.format,R.type);for(let tt of R.layerUpdates){let bt=ot.data.subarray(tt*Z/ot.data.BYTES_PER_ELEMENT,(tt+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,Rt,Vt,bt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Rt,Vt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ot.width,ot.height,ot.depth,0,Rt,Vt,ot.data);else if(R.isData3DTexture)Yt?(he&&e.texStorage3D(i.TEXTURE_3D,ft,Xt,ot.width,ot.height,ot.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Rt,Vt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ot.width,ot.height,ot.depth,0,Rt,Vt,ot.data);else if(R.isFramebufferTexture){if(he)if(Yt)e.texStorage2D(i.TEXTURE_2D,ft,Xt,ot.width,ot.height);else{let Z=ot.width,tt=ot.height;for(let bt=0;bt<ft;bt++)e.texImage2D(i.TEXTURE_2D,bt,Xt,Z,tt,0,Rt,Vt,null),Z>>=1,tt>>=1}}else if(ae.length>0){if(Yt&&he){let Z=Mt(ae[0]);e.texStorage2D(i.TEXTURE_2D,ft,Xt,Z.width,Z.height)}for(let Z=0,tt=ae.length;Z<tt;Z++)Ct=ae[Z],Yt?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt,Vt,Ct):e.texImage2D(i.TEXTURE_2D,Z,Xt,Rt,Vt,Ct);R.generateMipmaps=!1}else if(Yt){if(he){let Z=Mt(ot);e.texStorage2D(i.TEXTURE_2D,ft,Xt,Z.width,Z.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Vt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Rt,Vt,ot);g(R)&&m(J),It.__version=Q.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function nt(D,R,V){if(R.image.length!==6)return;let J=Jt(D,R),et=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let Q=n.get(et);if(et.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let It=le.getPrimaries(le.workingColorSpace),dt=R.colorSpace===Ui?null:le.getPrimaries(R.colorSpace),xt=R.colorSpace===Ui||It===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Qt=R.isCompressedTexture||R.image[0].isCompressedTexture,ot=R.image[0]&&R.image[0].isDataTexture,Rt=[];for(let tt=0;tt<6;tt++)!Qt&&!ot?Rt[tt]=x(R.image[tt],!0,s.maxCubemapSize):Rt[tt]=ot?R.image[tt].image:R.image[tt],Rt[tt]=Ft(R,Rt[tt]);let Vt=Rt[0],Xt=r.convert(R.format,R.colorSpace),Ct=r.convert(R.type),ae=_(R.internalFormat,Xt,Ct,R.colorSpace),Yt=R.isVideoTexture!==!0,he=Q.__version===void 0||J===!0,z=et.dataReady,ft=E(R,Vt);Dt(i.TEXTURE_CUBE_MAP,R);let Z;if(Qt){Yt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ae,Vt.width,Vt.height);for(let tt=0;tt<6;tt++){Z=Rt[tt].mipmaps;for(let bt=0;bt<Z.length;bt++){let _t=Z[bt];R.format!==In?Xt!==null?Yt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,_t.width,_t.height,Xt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,ae,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,_t.width,_t.height,Xt,Ct,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,ae,_t.width,_t.height,0,Xt,Ct,_t.data)}}}else{if(Z=R.mipmaps,Yt&&he){Z.length>0&&ft++;let tt=Mt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ae,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){Yt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Rt[tt].width,Rt[tt].height,Xt,Ct,Rt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ae,Rt[tt].width,Rt[tt].height,0,Xt,Ct,Rt[tt].data);for(let bt=0;bt<Z.length;bt++){let te=Z[bt].image[tt].image;Yt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,te.width,te.height,Xt,Ct,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,ae,te.width,te.height,0,Xt,Ct,te.data)}}else{Yt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Xt,Ct,Rt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ae,Xt,Ct,Rt[tt]);for(let bt=0;bt<Z.length;bt++){let _t=Z[bt];Yt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,Xt,Ct,_t.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,ae,Xt,Ct,_t.image[tt])}}}g(R)&&m(i.TEXTURE_CUBE_MAP),Q.__version=et.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function vt(D,R,V,J,et,Q){let It=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),xt=_(V.internalFormat,It,dt,V.colorSpace),Qt=n.get(R),ot=n.get(V);if(ot.__renderTarget=R,!Qt.__hasExternalTextures){let Rt=Math.max(1,R.width>>Q),Vt=Math.max(1,R.height>>Q);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,xt,Rt,Vt,R.depth,0,It,dt,null):e.texImage2D(et,Q,xt,Rt,Vt,0,It,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,ot.__webglTexture,0,st(R)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,ot.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(D,R,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let J=R.depthTexture,et=J&&J.isDepthTexture?J.type:null,Q=y(R.stencilBuffer,et),It=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=st(R);yt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Q,R.width,R.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,D)}else{let J=R.textures;for(let et=0;et<J.length;et++){let Q=J[et],It=r.convert(Q.format,Q.colorSpace),dt=r.convert(Q.type),xt=_(Q.internalFormat,It,dt,Q.colorSpace),Qt=st(R);V&&yt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,xt,R.width,R.height):yt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,xt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,xt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);let et=J.__webglTexture,Q=st(R);if(R.depthTexture.format===qs)yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(R.depthTexture.format===Hi)yt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Tt(D){let R=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){let et=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),R.__depthDisposeCallback=et}R.__boundDepthTexture=J}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");pt(R.__webglFramebuffer,D)}else if(V){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=i.createRenderbuffer(),rt(R.__webglDepthbuffer[J],D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),rt(R.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(D,R,V){let J=n.get(D);R!==void 0&&vt(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Tt(D)}function $t(D){let R=D.texture,V=n.get(D),J=n.get(R);D.addEventListener("dispose",w);let et=D.textures,Q=D.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=R.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let xt=0;xt<R.mipmaps.length;xt++)V.__webglFramebuffer[dt][xt]=i.createFramebuffer()}else V.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)V.__webglFramebuffer[dt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(It)for(let dt=0,xt=et.length;dt<xt;dt++){let Qt=n.get(et[dt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&yt(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let xt=et[dt];V.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let Qt=r.convert(xt.format,xt.colorSpace),ot=r.convert(xt.type),Rt=_(xt.internalFormat,Qt,ot,xt.colorSpace,D.isXRRenderTarget===!0),Vt=st(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Rt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)vt(V.__webglFramebuffer[dt][xt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else vt(V.__webglFramebuffer[dt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(R)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let dt=0,xt=et.length;dt<xt;dt++){let Qt=et[dt],ot=n.get(Qt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Dt(i.TEXTURE_2D,Qt),vt(V.__webglFramebuffer,D,Qt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),g(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(dt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),Dt(dt,R),R.mipmaps&&R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)vt(V.__webglFramebuffer[xt],D,R,i.COLOR_ATTACHMENT0,dt,xt);else vt(V.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,dt,0);g(R)&&m(dt),e.unbindTexture()}D.depthBuffer&&Tt(D)}function $(D){let R=D.textures;for(let V=0,J=R.length;V<J;V++){let et=R[V];if(g(et)){let Q=S(D),It=n.get(et).__webglTexture;e.bindTexture(Q,It),m(Q),e.unbindTexture()}}}let lt=[],U=[];function Pt(D){if(D.samples>0){if(yt(D)===!1){let R=D.textures,V=D.width,J=D.height,et=i.COLOR_BUFFER_BIT,Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(D),dt=R.length>1;if(dt)for(let xt=0;xt<R.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let xt=0;xt<R.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[xt]);let Qt=n.get(R[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,et,i.NEAREST),l===!0&&(lt.length=0,U.length=0,lt.push(i.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(lt.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<R.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,It.__webglColorRenderbuffer[xt]);let Qt=n.get(R[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function yt(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ct(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Ft(D,R){let V=D.colorSpace,J=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==or&&V!==Ui&&(le.getTransfer(V)===ve?(J!==In||et!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function Mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=At,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=yt}function H1(i,t){function e(n,s=Ui){let r,o=le.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===K0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Y0)return i.BYTE;if(n===Z0)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Dh)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===j0)return i.ALPHA;if(n===J0)return i.RGB;if(n===In)return i.RGBA;if(n===Q0)return i.LUMINANCE;if(n===$0)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Nh)return i.RED;if(n===zh)return i.RED_INTEGER;if(n===td)return i.RG;if(n===Bh)return i.RG_INTEGER;if(n===Oh)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===Mc||n===_c||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===Lc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ed||n===Nc||n===zc||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var th=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oe=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},k1={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:V1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=new eh,g=e.getContextAttributes(),m=null,S=null,_=[],y=[],E=new K,b=null,w=new on;w.viewport=new Ee;let T=new on;T.viewport=new Ee;let v=[w,T],M=new th,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let nt=_[G];return nt===void 0&&(nt=new Ir,_[G]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(G){let nt=_[G];return nt===void 0&&(nt=new Ir,_[G]=nt),nt.getGripSpace()},this.getHand=function(G){let nt=_[G];return nt===void 0&&(nt=new Ir,_[G]=nt),nt.getHandSpace()};function P(G){let nt=y.indexOf(G.inputSource);if(nt===-1)return;let vt=_[nt];vt!==void 0&&(vt.update(G.inputSource,G.frame,c||o),vt.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let G=0;G<_.length;G++){let nt=y[G];nt!==null&&(y[G]=null,_[G].disconnect(nt))}C=null,L=null,x.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,S=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Fe(f.framebufferWidth,f.framebufferHeight,{format:In,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,vt=null,rt=null;g.depth&&(rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Hi:qs,vt=g.stencil?Fi:cs);let pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Fe(u.textureWidth,u.textureHeight,{format:In,type:Yn,depthTexture:new er(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(G){for(let nt=0;nt<G.removed.length;nt++){let vt=G.removed[nt],rt=y.indexOf(vt);rt>=0&&(y[rt]=null,_[rt].disconnect(vt))}for(let nt=0;nt<G.added.length;nt++){let vt=G.added[nt],rt=y.indexOf(vt);if(rt===-1){for(let Tt=0;Tt<_.length;Tt++)if(Tt>=y.length){y.push(vt),rt=Tt;break}else if(y[Tt]===null){y[Tt]=vt,rt=Tt;break}if(rt===-1)break}let pt=_[rt];pt&&pt.connect(vt)}}let B=new A,Y=new A;function k(G,nt,vt){B.setFromMatrixPosition(nt.matrixWorld),Y.setFromMatrixPosition(vt.matrixWorld);let rt=B.distanceTo(Y),pt=nt.projectionMatrix.elements,Tt=vt.projectionMatrix.elements,At=pt[14]/(pt[10]-1),$t=pt[14]/(pt[10]+1),$=(pt[9]+1)/pt[5],lt=(pt[9]-1)/pt[5],U=(pt[8]-1)/pt[0],Pt=(Tt[8]+1)/Tt[0],st=At*U,yt=At*Pt,ct=rt/(-U+Pt),Ft=ct*-U;if(nt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ft),G.translateZ(ct),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),pt[10]===-1)G.projectionMatrix.copy(nt.projectionMatrix),G.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Mt=At+ct,D=$t+ct,R=st-Ft,V=yt+(rt-Ft),J=$*$t/D*Mt,et=lt*$t/D*Mt;G.projectionMatrix.makePerspective(R,V,J,et,Mt,D),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function j(G,nt){nt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(nt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let nt=G.near,vt=G.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),M.near=T.near=w.near=nt,M.far=T.far=w.far=vt,(C!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,L=M.far),w.layers.mask=G.layers.mask|2,T.layers.mask=G.layers.mask|4,M.layers.mask=w.layers.mask|T.layers.mask;let rt=G.parent,pt=M.cameras;j(M,rt);for(let Tt=0;Tt<pt.length;Tt++)j(pt[Tt],rt);pt.length===2?k(M,w,T):M.projectionMatrix.copy(w.projectionMatrix),it(G,M,rt)};function it(G,nt,vt){vt===null?G.matrix.copy(nt.matrixWorld):(G.matrix.copy(vt.matrixWorld),G.matrix.invert(),G.matrix.multiply(nt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(nt.projectionMatrix),G.projectionMatrixInverse.copy(nt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Hc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ut=null;function Dt(G,nt){if(h=nt.getViewerPose(c||o),p=nt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let rt=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Tt=0;Tt<vt.length;Tt++){let At=vt[Tt],$t=null;if(f!==null)$t=f.getViewport(At);else{let lt=d.getViewSubImage(u,At);$t=lt.viewport,Tt===0&&(t.setRenderTargetTextures(S,lt.colorTexture,u.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(S))}let $=v[Tt];$===void 0&&($=new on,$.layers.enable(Tt),$.viewport=new Ee,v[Tt]=$),$.matrix.fromArray(At.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(At.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set($t.x,$t.y,$t.width,$t.height),Tt===0&&(M.matrix.copy($.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push($)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let Tt=d.getDepthInformation(vt[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(t,Tt,s.renderState)}}for(let vt=0;vt<_.length;vt++){let rt=y[vt],pt=_[vt];rt!==null&&pt!==void 0&&pt.update(rt,nt,c||o)}ut&&ut(G,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let Jt=new od;Jt.setAnimationLoop(Dt),this.setAnimationLoop=function(G){ut=G},this.dispose=function(){}}},ss=new He,W1=new Wt;function X1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,rd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,S,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),_=S.envMap,y=S.envMapRotation;_&&(g.envMap.value=_,ss.copy(y),ss.x*=-1,ss.y*=-1,ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(ss)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){let y=_.program;n.uniformBlockBinding(S,y)}function c(S,_){let y=s[S.id];y===void 0&&(p(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let E=_.program;n.updateUBOMapping(S,E);let b=t.render.frame;r[S.id]!==b&&(u(S),r[S.id]=b)}function h(S){let _=d();S.__bindingPointIndex=_;let y=i.createBuffer(),E=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let _=s[S.id],y=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,w=y.length;b<w;b++){let T=Array.isArray(y[b])?y[b]:[y[b]];for(let v=0,M=T.length;v<M;v++){let C=T[v];if(f(C,b,v,E)===!0){let L=C.__offset,P=Array.isArray(C.value)?C.value:[C.value],N=0;for(let H=0;H<P.length;H++){let B=P[H],Y=x(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+N,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,_,y,E){let b=S.value,w=_+"_"+y;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let T=E[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function p(S){let _=S.uniforms,y=0,E=16;for(let w=0,T=_.length;w<T;w++){let v=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,C=v.length;M<C;M++){let L=v[M],P=Array.isArray(L.value)?L.value:[L.value];for(let N=0,H=P.length;N<H;N++){let B=P[N],Y=x(B),k=y%E,j=k%Y.boundary,it=k+j;y+=j,it!==0&&E-it<Y.storage&&(y+=E-it),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=Y.storage}}}let b=y%E;return b>0&&(y+=E-b),S.__size=y,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function g(S){let _=S.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ga=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Bi,this.toneMappingExposure=1;let y=this,E=!1,b=0,w=0,T=null,v=-1,M=null,C=new Ee,L=new Ee,P=null,N=new zt(0),H=0,B=e.width,Y=e.height,k=1,j=null,it=null,ut=new Ee(0,0,B,Y),Dt=new Ee(0,0,B,Y),Jt=!1,G=new Br,nt=!1,vt=!1,rt=new Wt,pt=new Wt,Tt=new A,At=new Ee,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function lt(){return T===null?k:1}let U=n;function Pt(I,O){return e.getContext(I,O)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let O="webgl2";if(U=Pt(O,I),U===null)throw Pt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let st,yt,ct,Ft,Mt,D,R,V,J,et,Q,It,dt,xt,Qt,ot,Rt,Vt,Xt,Ct,ae,Yt,he,z;function ft(){st=new lx(U),st.init(),Yt=new H1(U,st),yt=new nx(U,st,t,Yt),ct=new B1(U,st),yt.reverseDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),Ft=new ux(U),Mt=new E1,D=new F1(U,st,ct,Mt,yt,Yt,Ft),R=new sx(y),V=new ax(y),J=new vp(U),he=new tx(U,J),et=new cx(U,J,Ft,he),Q=new fx(U,et,J,Ft),Xt=new dx(U,yt,D),ot=new ix(Mt),It=new b1(y,R,V,st,yt,he,ot),dt=new X1(y,Mt),xt=new T1,Qt=new D1(st),Vt=new $g(y,R,V,ct,Q,f,l),Rt=new N1(y,Q,yt),z=new q1(U,Ft,yt,ct),Ct=new ex(U,st,Ft),ae=new hx(U,st,Ft),Ft.programs=It.programs,y.capabilities=yt,y.extensions=st,y.properties=Mt,y.renderLists=xt,y.shadowMap=Rt,y.state=ct,y.info=Ft}ft();let Z=new nh(y,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=st.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=st.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(B,Y,!1))},this.getSize=function(I){return I.set(B,Y)},this.setSize=function(I,O,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,Y=O,e.width=Math.floor(I*k),e.height=Math.floor(O*k),X===!0&&(e.style.width=I+"px",e.style.height=O+"px"),this.setViewport(0,0,I,O)},this.getDrawingBufferSize=function(I){return I.set(B*k,Y*k).floor()},this.setDrawingBufferSize=function(I,O,X){B=I,Y=O,k=X,e.width=Math.floor(I*X),e.height=Math.floor(O*X),this.setViewport(0,0,I,O)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(ut)},this.setViewport=function(I,O,X,q){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,O,X,q),ct.viewport(C.copy(ut).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(Dt)},this.setScissor=function(I,O,X,q){I.isVector4?Dt.set(I.x,I.y,I.z,I.w):Dt.set(I,O,X,q),ct.scissor(L.copy(Dt).multiplyScalar(k).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(I){ct.setScissorTest(Jt=I)},this.setOpaqueSort=function(I){j=I},this.setTransparentSort=function(I){it=I},this.getClearColor=function(I){return I.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(I=!0,O=!0,X=!0){let q=0;if(I){let F=!1;if(T!==null){let ht=T.texture.format;F=ht===Oh||ht===Bh||ht===zh}if(F){let ht=T.texture.type,St=ht===Yn||ht===cs||ht===Nr||ht===Fi||ht===Lh||ht===Uh,Lt=Vt.getClearColor(),Ut=Vt.getClearAlpha(),Kt=Lt.r,ee=Lt.g,Nt=Lt.b;St?(p[0]=Kt,p[1]=ee,p[2]=Nt,p[3]=Ut,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Kt,x[1]=ee,x[2]=Nt,x[3]=Ut,U.clearBufferiv(U.COLOR,0,x))}else q|=U.COLOR_BUFFER_BIT}O&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),xt.dispose(),Qt.dispose(),Mt.dispose(),R.dispose(),V.dispose(),Q.dispose(),he.dispose(),z.dispose(),It.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Mu),Z.removeEventListener("sessionend",_u),Qi.stop()};function tt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=Ft.autoReset,O=Rt.enabled,X=Rt.autoUpdate,q=Rt.needsUpdate,F=Rt.type;ft(),Ft.autoReset=I,Rt.enabled=O,Rt.autoUpdate=X,Rt.needsUpdate=q,Rt.type=F}function _t(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function te(I){let O=I.target;O.removeEventListener("dispose",te),Ve(O)}function Ve(I){dn(I),Mt.remove(I)}function dn(I){let O=Mt.get(I).programs;O!==void 0&&(O.forEach(function(X){It.releaseProgram(X)}),I.isShaderMaterial&&It.releaseShaderCache(I))}this.renderBufferDirect=function(I,O,X,q,F,ht){O===null&&(O=$t);let St=F.isMesh&&F.matrixWorld.determinant()<0,Lt=xf(I,O,X,q,F);ct.setMaterial(q,St);let Ut=X.index,Kt=1;if(q.wireframe===!0){if(Ut=et.getWireframeAttribute(X),Ut===void 0)return;Kt=2}let ee=X.drawRange,Nt=X.attributes.position,ue=ee.start*Kt,Te=(ee.start+ee.count)*Kt;ht!==null&&(ue=Math.max(ue,ht.start*Kt),Te=Math.min(Te,(ht.start+ht.count)*Kt)),Ut!==null?(ue=Math.max(ue,0),Te=Math.min(Te,Ut.count)):Nt!=null&&(ue=Math.max(ue,0),Te=Math.min(Te,Nt.count));let Ce=Te-ue;if(Ce<0||Ce===1/0)return;he.setup(F,q,Lt,X,Ut);let yn,ge=Ct;if(Ut!==null&&(yn=J.get(Ut),ge=ae,ge.setIndex(yn)),F.isMesh)q.wireframe===!0?(ct.setLineWidth(q.wireframeLinewidth*lt()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(F.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),ct.setLineWidth(Bt*lt()),F.isLineSegments?ge.setMode(U.LINES):F.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else F.isPoints?ge.setMode(U.POINTS):F.isSprite&&ge.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ge.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ge.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Bt=F._multiDrawStarts,oi=F._multiDrawCounts,xe=F._multiDrawCount,Gn=Ut?J.get(Ut).bytesPerElement:1,Es=Mt.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<xe;Rn++)Es.setValue(U,"_gl_DrawID",Rn),ge.render(Bt[Rn]/Gn,oi[Rn])}else if(F.isInstancedMesh)ge.renderInstances(ue,Ce,F.count);else if(X.isInstancedBufferGeometry){let Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,oi=Math.min(X.instanceCount,Bt);ge.renderInstances(ue,Ce,oi)}else ge.render(ue,Ce)};function _e(I,O,X){I.transparent===!0&&I.side===Je&&I.forceSinglePass===!1?(I.side=mn,I.needsUpdate=!0,_o(I,O,X),I.side=Oi,I.needsUpdate=!0,_o(I,O,X),I.side=Je):_o(I,O,X)}this.compile=function(I,O,X=null){X===null&&(X=I),m=Qt.get(X),m.init(O),_.push(m),X.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),I!==X&&I.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let q=new Set;return I.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ht=F.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){let Lt=ht[St];_e(Lt,X,F),q.add(Lt)}else _e(ht,X,F),q.add(ht)}),_.pop(),m=null,q},this.compileAsync=function(I,O,X=null){let q=this.compile(I,O,X);return new Promise(F=>{function ht(){if(q.forEach(function(St){Mt.get(St).currentProgram.isReady()&&q.delete(St)}),q.size===0){F(I);return}setTimeout(ht,10)}st.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Vn=null;function ri(I){Vn&&Vn(I)}function Mu(){Qi.stop()}function _u(){Qi.start()}let Qi=new od;Qi.setAnimationLoop(ri),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(I){Vn=I,Z.setAnimationLoop(I),I===null?Qi.stop():Qi.start()},Z.addEventListener("sessionstart",Mu),Z.addEventListener("sessionend",_u),this.render=function(I,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,O,T),m=Qt.get(I,_.length),m.init(O),_.push(m),pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),G.setFromProjectionMatrix(pt),vt=this.localClippingEnabled,nt=ot.init(this.clippingPlanes,vt),g=xt.get(I,S.length),g.init(),S.push(g),Z.enabled===!0&&Z.isPresenting===!0){let ht=y.xr.getDepthSensingMesh();ht!==null&&gl(ht,O,-1/0,y.sortObjects)}gl(I,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(j,it),$=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,$&&Vt.addToRenderList(g,I),this.info.render.frame++,nt===!0&&ot.beginShadows();let X=m.state.shadowsArray;Rt.render(X,I,O),nt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,F=g.transmissive;if(m.setupLights(),O.isArrayCamera){let ht=O.cameras;if(F.length>0)for(let St=0,Lt=ht.length;St<Lt;St++){let Ut=ht[St];bu(q,F,I,Ut)}$&&Vt.render(I);for(let St=0,Lt=ht.length;St<Lt;St++){let Ut=ht[St];Su(g,I,Ut,Ut.viewport)}}else F.length>0&&bu(q,F,I,O),$&&Vt.render(I),Su(g,I,O);T!==null&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(y,I,O),he.resetDefaultState(),v=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],nt===!0&&ot.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function gl(I,O,X,q){if(I.visible===!1)return;if(I.layers.test(O.layers)){if(I.isGroup)X=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(O);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||G.intersectsSprite(I)){q&&At.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);let St=Q.update(I),Lt=I.material;Lt.visible&&g.push(I,St,Lt,X,At.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||G.intersectsObject(I))){let St=Q.update(I),Lt=I.material;if(q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),At.copy(I.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),At.copy(St.boundingSphere.center)),At.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(Lt)){let Ut=St.groups;for(let Kt=0,ee=Ut.length;Kt<ee;Kt++){let Nt=Ut[Kt],ue=Lt[Nt.materialIndex];ue&&ue.visible&&g.push(I,St,ue,X,At.z,Nt)}}else Lt.visible&&g.push(I,St,Lt,X,At.z,null)}}let ht=I.children;for(let St=0,Lt=ht.length;St<Lt;St++)gl(ht[St],O,X,q)}function Su(I,O,X,q){let F=I.opaque,ht=I.transmissive,St=I.transparent;m.setupLightsView(X),nt===!0&&ot.setGlobalState(y.clippingPlanes,X),q&&ct.viewport(C.copy(q)),F.length>0&&Mo(F,O,X),ht.length>0&&Mo(ht,O,X),St.length>0&&Mo(St,O,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function bu(I,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Fe(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?nn:Yn,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ht=m.state.transmissionRenderTarget[q.id],St=q.viewport||C;ht.setSize(St.z,St.w);let Lt=y.getRenderTarget();y.setRenderTarget(ht),y.getClearColor(N),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),$&&Vt.render(X);let Ut=y.toneMapping;y.toneMapping=Bi;let Kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),nt===!0&&ot.setGlobalState(y.clippingPlanes,q),Mo(I,X,q),D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht),st.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Nt=0,ue=O.length;Nt<ue;Nt++){let Te=O[Nt],Ce=Te.object,yn=Te.geometry,ge=Te.material,Bt=Te.group;if(ge.side===Je&&Ce.layers.test(q.layers)){let oi=ge.side;ge.side=mn,ge.needsUpdate=!0,Eu(Ce,X,q,yn,ge,Bt),ge.side=oi,ge.needsUpdate=!0,ee=!0}}ee===!0&&(D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht))}y.setRenderTarget(Lt),y.setClearColor(N,H),Kt!==void 0&&(q.viewport=Kt),y.toneMapping=Ut}function Mo(I,O,X){let q=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ht=I.length;F<ht;F++){let St=I[F],Lt=St.object,Ut=St.geometry,Kt=q===null?St.material:q,ee=St.group;Lt.layers.test(X.layers)&&Eu(Lt,O,X,Ut,Kt,ee)}}function Eu(I,O,X,q,F,ht){I.onBeforeRender(y,O,X,q,F,ht),I.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),F.onBeforeRender(y,O,X,q,I,ht),F.transparent===!0&&F.side===Je&&F.forceSinglePass===!1?(F.side=mn,F.needsUpdate=!0,y.renderBufferDirect(X,O,q,F,I,ht),F.side=Oi,F.needsUpdate=!0,y.renderBufferDirect(X,O,q,F,I,ht),F.side=Je):y.renderBufferDirect(X,O,q,F,I,ht),I.onAfterRender(y,O,X,q,F,ht)}function _o(I,O,X){O.isScene!==!0&&(O=$t);let q=Mt.get(I),F=m.state.lights,ht=m.state.shadowsArray,St=F.state.version,Lt=It.getParameters(I,F.state,ht,O,X),Ut=It.getProgramCacheKey(Lt),Kt=q.programs;q.environment=I.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(I.isMeshStandardMaterial?V:R).get(I.envMap||q.environment),q.envMapRotation=q.environment!==null&&I.envMap===null?O.environmentRotation:I.envMapRotation,Kt===void 0&&(I.addEventListener("dispose",te),Kt=new Map,q.programs=Kt);let ee=Kt.get(Ut);if(ee!==void 0){if(q.currentProgram===ee&&q.lightsStateVersion===St)return Tu(I,Lt),ee}else Lt.uniforms=It.getUniforms(I),I.onBeforeCompile(Lt,y),ee=It.acquireProgram(Lt,Ut),Kt.set(Ut,ee),q.uniforms=Lt.uniforms;let Nt=q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Nt.clippingPlanes=ot.uniform),Tu(I,Lt),q.needsLights=yf(I),q.lightsStateVersion=St,q.needsLights&&(Nt.ambientLightColor.value=F.state.ambient,Nt.lightProbe.value=F.state.probe,Nt.directionalLights.value=F.state.directional,Nt.directionalLightShadows.value=F.state.directionalShadow,Nt.spotLights.value=F.state.spot,Nt.spotLightShadows.value=F.state.spotShadow,Nt.rectAreaLights.value=F.state.rectArea,Nt.ltc_1.value=F.state.rectAreaLTC1,Nt.ltc_2.value=F.state.rectAreaLTC2,Nt.pointLights.value=F.state.point,Nt.pointLightShadows.value=F.state.pointShadow,Nt.hemisphereLights.value=F.state.hemi,Nt.directionalShadowMap.value=F.state.directionalShadowMap,Nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Nt.spotShadowMap.value=F.state.spotShadowMap,Nt.spotLightMatrix.value=F.state.spotLightMatrix,Nt.spotLightMap.value=F.state.spotLightMap,Nt.pointShadowMap.value=F.state.pointShadowMap,Nt.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=ee,q.uniformsList=null,ee}function wu(I){if(I.uniformsList===null){let O=I.currentProgram.getUniforms();I.uniformsList=Zs.seqWithValue(O.seq,I.uniforms)}return I.uniformsList}function Tu(I,O){let X=Mt.get(I);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function xf(I,O,X,q,F){O.isScene!==!0&&(O=$t),D.resetTextureUnits();let ht=O.fog,St=q.isMeshStandardMaterial?O.environment:null,Lt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:or,Ut=(q.isMeshStandardMaterial?V:R).get(q.envMap||St),Kt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,Ce=Bi;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ce=y.toneMapping);let yn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ge=yn!==void 0?yn.length:0,Bt=Mt.get(q),oi=m.state.lights;if(nt===!0&&(vt===!0||I!==M)){let Ln=I===M&&q.id===v;ot.setState(q,I,Ln)}let xe=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==oi.state.version||Bt.outputColorSpace!==Lt||F.isBatchedMesh&&Bt.batching===!1||!F.isBatchedMesh&&Bt.batching===!0||F.isBatchedMesh&&Bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Bt.instancing===!1||!F.isInstancedMesh&&Bt.instancing===!0||F.isSkinnedMesh&&Bt.skinning===!1||!F.isSkinnedMesh&&Bt.skinning===!0||F.isInstancedMesh&&Bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Bt.instancingMorph===!1&&F.morphTexture!==null||Bt.envMap!==Ut||q.fog===!0&&Bt.fog!==ht||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ot.numPlanes||Bt.numIntersection!==ot.numIntersection)||Bt.vertexAlphas!==Kt||Bt.vertexTangents!==ee||Bt.morphTargets!==Nt||Bt.morphNormals!==ue||Bt.morphColors!==Te||Bt.toneMapping!==Ce||Bt.morphTargetsCount!==ge)&&(xe=!0):(xe=!0,Bt.__version=q.version);let Gn=Bt.currentProgram;xe===!0&&(Gn=_o(q,O,F));let Es=!1,Rn=!1,gr=!1,Pe=Gn.getUniforms(),Jn=Bt.uniforms;if(ct.useProgram(Gn.program)&&(Es=!0,Rn=!0,gr=!0),q.id!==v&&(v=q.id,Rn=!0),Es||M!==I){ct.buffers.depth.getReversed()?(rt.copy(I.projectionMatrix),$f(rt),tp(rt),Pe.setValue(U,"projectionMatrix",rt)):Pe.setValue(U,"projectionMatrix",I.projectionMatrix),Pe.setValue(U,"viewMatrix",I.matrixWorldInverse);let Ti=Pe.map.cameraPosition;Ti!==void 0&&Ti.setValue(U,Tt.setFromMatrixPosition(I.matrixWorld)),yt.logarithmicDepthBuffer&&Pe.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pe.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Rn=!0,gr=!0)}if(F.isSkinnedMesh){Pe.setOptional(U,F,"bindMatrix"),Pe.setOptional(U,F,"bindMatrixInverse");let Ln=F.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Pe.setValue(U,"boneTexture",Ln.boneTexture,D))}F.isBatchedMesh&&(Pe.setOptional(U,F,"batchingTexture"),Pe.setValue(U,"batchingTexture",F._matricesTexture,D),Pe.setOptional(U,F,"batchingIdTexture"),Pe.setValue(U,"batchingIdTexture",F._indirectTexture,D),Pe.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&Pe.setValue(U,"batchingColorTexture",F._colorsTexture,D));let xr=X.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0)&&Xt.update(F,X,Gn),(Rn||Bt.receiveShadow!==F.receiveShadow)&&(Bt.receiveShadow=F.receiveShadow,Pe.setValue(U,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Jn.envMap.value=Ut,Jn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Jn.envMapIntensity.value=O.environmentIntensity),Rn&&(Pe.setValue(U,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&vf(Jn,gr),ht&&q.fog===!0&&dt.refreshFogUniforms(Jn,ht),dt.refreshMaterialUniforms(Jn,q,k,Y,m.state.transmissionRenderTarget[I.id]),Zs.upload(U,wu(Bt),Jn,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Zs.upload(U,wu(Bt),Jn,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pe.setValue(U,"center",F.center),Pe.setValue(U,"modelViewMatrix",F.modelViewMatrix),Pe.setValue(U,"normalMatrix",F.normalMatrix),Pe.setValue(U,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ln=q.uniformsGroups;for(let Ti=0,Ai=Ln.length;Ti<Ai;Ti++){let Au=Ln[Ti];z.update(Au,Gn),z.bind(Au,Gn)}}return Gn}function vf(I,O){I.ambientLightColor.needsUpdate=O,I.lightProbe.needsUpdate=O,I.directionalLights.needsUpdate=O,I.directionalLightShadows.needsUpdate=O,I.pointLights.needsUpdate=O,I.pointLightShadows.needsUpdate=O,I.spotLights.needsUpdate=O,I.spotLightShadows.needsUpdate=O,I.rectAreaLights.needsUpdate=O,I.hemisphereLights.needsUpdate=O}function yf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,O,X){Mt.get(I.texture).__webglTexture=O,Mt.get(I.depthTexture).__webglTexture=X;let q=Mt.get(I);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,O){let X=Mt.get(I);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(I,O=0,X=0){T=I,b=O,w=X;let q=!0,F=null,ht=!1,St=!1;if(I){let Ut=Mt.get(I);if(Ut.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Ut.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(Ut.__hasExternalTextures)D.rebindTextures(I,Mt.get(I.texture).__webglTexture,Mt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Nt=I.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&Mt.has(Nt)&&(I.width!==Nt.image.width||I.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}let Kt=I.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(St=!0);let ee=Mt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ee[O])?F=ee[O][X]:F=ee[O],ht=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?F=Mt.get(I).__webglMultisampledFramebuffer:Array.isArray(ee)?F=ee[X]:F=ee,C.copy(I.viewport),L.copy(I.scissor),P=I.scissorTest}else C.copy(ut).multiplyScalar(k).floor(),L.copy(Dt).multiplyScalar(k).floor(),P=Jt;if(ct.bindFramebuffer(U.FRAMEBUFFER,F)&&q&&ct.drawBuffers(I,F),ct.viewport(C),ct.scissor(L),ct.setScissorTest(P),ht){let Ut=Mt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,X)}else if(St){let Ut=Mt.get(I.texture),Kt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,X||0,Kt)}v=-1},this.readRenderTargetPixels=function(I,O,X,q,F,ht,St){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){ct.bindFramebuffer(U.FRAMEBUFFER,Lt);try{let Ut=I.texture,Kt=Ut.format,ee=Ut.type;if(!yt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=I.width-q&&X>=0&&X<=I.height-F&&U.readPixels(O,X,q,F,Yt.convert(Kt),Yt.convert(ee),ht)}finally{let Ut=T!==null?Mt.get(T).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(I,O,X,q,F,ht,St){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){let Ut=I.texture,Kt=Ut.format,ee=Ut.type;if(!yt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=I.width-q&&X>=0&&X<=I.height-F){ct.bindFramebuffer(U.FRAMEBUFFER,Lt);let Nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(O,X,q,F,Yt.convert(Kt),Yt.convert(ee),0);let ue=T!==null?Mt.get(T).__webglFramebuffer:null;ct.bindFramebuffer(U.FRAMEBUFFER,ue);let Te=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qf(U,Te,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(Nt),U.deleteSync(Te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,O=null,X=0){I.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,I=arguments[1]);let q=Math.pow(2,-X),F=Math.floor(I.image.width*q),ht=Math.floor(I.image.height*q),St=O!==null?O.x:0,Lt=O!==null?O.y:0;D.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,St,Lt,F,ht),ct.unbindTexture()},this.copyTextureToTexture=function(I,O,X=null,q=null,F=0){I.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,I=arguments[1],O=arguments[2],F=arguments[3]||0,X=null);let ht,St,Lt,Ut,Kt,ee,Nt,ue,Te,Ce=I.isCompressedTexture?I.mipmaps[F]:I.image;X!==null?(ht=X.max.x-X.min.x,St=X.max.y-X.min.y,Lt=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Kt=X.min.y,ee=X.isBox3?X.min.z:0):(ht=Ce.width,St=Ce.height,Lt=Ce.depth||1,Ut=0,Kt=0,ee=0),q!==null?(Nt=q.x,ue=q.y,Te=q.z):(Nt=0,ue=0,Te=0);let yn=Yt.convert(O.format),ge=Yt.convert(O.type),Bt;O.isData3DTexture?(D.setTexture3D(O,0),Bt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),Bt=U.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),Bt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let oi=U.getParameter(U.UNPACK_ROW_LENGTH),xe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Gn=U.getParameter(U.UNPACK_SKIP_PIXELS),Es=U.getParameter(U.UNPACK_SKIP_ROWS),Rn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ee);let gr=I.isDataArrayTexture||I.isData3DTexture,Pe=O.isDataArrayTexture||O.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Jn=Mt.get(I),xr=Mt.get(O),Ln=Mt.get(Jn.__renderTarget),Ti=Mt.get(xr.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let Ai=0;Ai<Lt;Ai++)gr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,F,ee+Ai),I.isDepthTexture?(Pe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(O).__webglTexture,F,Te+Ai),U.blitFramebuffer(Ut,Kt,ht,St,Nt,ue,ht,St,U.DEPTH_BUFFER_BIT,U.NEAREST)):Pe?U.copyTexSubImage3D(Bt,F,Nt,ue,Te+Ai,Ut,Kt,ht,St):U.copyTexSubImage2D(Bt,F,Nt,ue,Te+Ai,Ut,Kt,ht,St);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pe?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Bt,F,Nt,ue,Te,ht,St,Lt,yn,ge,Ce.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,F,Nt,ue,Te,ht,St,Lt,yn,Ce.data):U.texSubImage3D(Bt,F,Nt,ue,Te,ht,St,Lt,yn,ge,Ce):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,Nt,ue,ht,St,yn,ge,Ce.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,Nt,ue,Ce.width,Ce.height,yn,Ce.data):U.texSubImage2D(U.TEXTURE_2D,F,Nt,ue,ht,St,yn,ge,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,oi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Es),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rn),F===0&&O.generateMipmaps&&U.generateMipmap(Bt),ct.unbindTexture()},this.copyTextureToTexture3D=function(I,O,X=null,q=null,F=0){return I.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,I=arguments[2],O=arguments[3],F=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,O,X,q,F)},this.initRenderTarget=function(I){Mt.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),ct.unbindTexture()},this.resetState=function(){b=0,w=0,T=null,ct.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var xa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new A,Or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ei=class extends Zn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Sr=new A,Hs=new A,ks=new A,Vs=new K,br=new K,ud=new Wt,Go=new A,Er=new A,Wo=new A,T0=new K,Yl=new K,A0=new K,yi=class extends an{constructor(t=new ei){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new va(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Or(n,3,0,!1)),Fs.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new K(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xo(Go.set(-.5,-.5,0),ks,o,Hs,s,r),Xo(Er.set(.5,-.5,0),ks,o,Hs,s,r),Xo(Wo.set(.5,.5,0),ks,o,Hs,s,r),T0.set(0,0),Yl.set(1,0),A0.set(1,1);let a=t.ray.intersectTriangle(Go,Er,Wo,!1,Sr);if(a===null&&(Xo(Er.set(-.5,.5,0),ks,o,Hs,s,r),Yl.set(0,1),a=t.ray.intersectTriangle(Go,Wo,Er,!1,Sr),a===null))return;let l=t.ray.origin.distanceTo(Sr);l<t.near||l>t.far||e.push({distance:l,point:Sr.clone(),uv:Ni.getInterpolation(Sr,Go,Er,Wo,T0,Yl,A0,new K),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xo(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(br.x=r*Vs.x-s*Vs.y,br.y=s*Vs.x+r*Vs.y):br.copy(Vs),i.copy(t),i.x+=br.x,i.y+=br.y,i.applyMatrix4(ud)}var hs=class extends hn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,h=$e,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new Wt,R0=new Wt,qo=[],C0=new xi,Y1=new Wt,wr=new Zt,Tr=new vi,ya=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),C0.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(C0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Tr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),R0.multiplyMatrices(n,Gs),wr.matrixWorld=R0,wr.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){let l=qo[o];l.instanceId=r,l.object=this,e.push(l)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Nh,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Hr=class extends Zn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ma=new A,_a=new A,P0=new Wt,Ar=new zr,Yo=new vi,Zl=new A,I0=new A,ih=class extends an{constructor(t=new Me,e=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ma.fromBufferAttribute(e,s-1),_a.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(_a);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;P0.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(P0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),S=h.getX(x+1),_=Zo(this,t,Ar,l,m,S);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Zo(this,t,Ar,l,x,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=Zo(this,t,Ar,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Zo(this,t,Ar,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ma.fromBufferAttribute(o,s),_a.fromBufferAttribute(o,r),e.distanceSqToSegment(Ma,_a,Zl,I0)>n)return;Zl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Zl);if(!(l<t.near||l>t.far))return{distance:l,point:I0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var D0=new A,L0=new A,Sa=class extends ih{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)D0.fromBufferAttribute(e,s),L0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+D0.distanceTo(L0);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kr=class extends Zn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},U0=new Wt,sh=new zr,Ko=new vi,jo=new A,ba=class extends an{constructor(t=new Me,e=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,t.ray.intersectsSphere(Ko)===!1)return;U0.copy(s).invert(),sh.copy(t.ray).applyMatrix4(U0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let g=c.getX(p);jo.fromBufferAttribute(d,g),N0(jo,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)jo.fromBufferAttribute(d,p),N0(jo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function N0(i,t,e,n,s,r,o){let a=sh.distanceSqToPoint(i);if(a<e){let l=new A;sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ge=class extends hn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new K:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,s=[],r=[],o=[],a=new A,l=new Wt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(cn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(cn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new K){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rh=class extends Vr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Jo=new A,Kl=new kh,jl=new kh,Jl=new kh,oh=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jo.subVectors(s[0],s[1]).add(s[0]),c=Jo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Kl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),jl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Jl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),jl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Jl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Kl.calc(l),jl.calc(l),Jl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function z0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Z1(i,t){let e=1-i;return e*e*t}function K1(i,t){return 2*(1-i)*i*t}function j1(i,t){return i*i*t}function Dr(i,t,e,n){return Z1(i,t)+K1(i,e)+j1(i,n)}function J1(i,t){let e=1-i;return e*e*e*t}function Q1(i,t){let e=1-i;return 3*e*e*i*t}function $1(i,t){return 3*(1-i)*i*i*t}function tv(i,t){return i*i*i*t}function Lr(i,t,e,n,s){return J1(i,t)+Q1(i,e)+$1(i,n)+tv(i,s)}var Ea=class extends Bn{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ah=class extends Bn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y),Lr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends Bn{constructor(t=new K,e=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lh=class extends Bn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Bn{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},us=class extends Bn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new K){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(z0(a,l.x,c.x,h.x,d.x),z0(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:oh,CubicBezierCurve:Ea,CubicBezierCurve3:ah,EllipseCurve:Vr,LineCurve:wa,LineCurve3:lh,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:us,SplineCurve:Aa}),ch=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ra[s.type]().fromJSON(s))}return this}},nr=class extends ch{constructor(t){super(),this.type="Path",this.currentPoint=new K,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wa(this.currentPoint.clone(),new K(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ta(this.currentPoint.clone(),new K(t,e),new K(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ea(this.currentPoint.clone(),new K(t,e),new K(n,s),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Vr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gi=class i extends Me{constructor(t=[new K(0,-.5),new K(.5,0),new K(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=cn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new A,u=new K,f=new A,p=new A,x=new A,g=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let S=0;S<=e;S++){let _=n+S*h*s,y=Math.sin(_),E=Math.cos(_);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*y,d.y=t[b].y,d.z=t[b].x*E,o.push(d.x,d.y,d.z),u.x=S/e,u.y=b/(t.length-1),a.push(u.x,u.y);let w=l[3*b+0]*y,T=l[3*b+1],v=l[3*b+0]*E;c.push(w,T,v)}}for(let S=0;S<e;S++)for(let _=0;_<t.length-1;_++){let y=_+S*t.length,E=y,b=y+t.length,w=y+t.length+1,T=y+1;r.push(E,b,T),r.push(w,T,b)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Wi=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new K;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fe=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function S(){let y=new A,E=new A,b=0,w=(e-t)/n;for(let T=0;T<=r;T++){let v=[],M=T/r,C=M*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,N=P*l+a,H=Math.sin(N),B=Math.cos(N);E.x=C*H,E.y=-M*n+g,E.z=C*B,d.push(E.x,E.y,E.z),y.set(H,w,B).normalize(),u.push(y.x,y.y,y.z),f.push(P,1-M),v.push(p++)}x.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let M=x[v][T],C=x[v+1][T],L=x[v+1][T+1],P=x[v][T+1];(t>0||v!==0)&&(h.push(M,C,P),b+=3),(e>0||v!==r-1)&&(h.push(C,L,P),b+=3)}c.addGroup(m,b,0),m+=b}function _(y){let E=p,b=new K,w=new A,T=0,v=y===!0?t:e,M=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let N=L/s*l+a,H=Math.cos(N),B=Math.sin(N);w.x=v*B,w.y=g*M,w.z=v*H,d.push(w.x,w.y,w.z),u.push(0,M,0),b.x=H*.5+.5,b.y=B*.5*M+.5,f.push(b.x,b.y),p++}for(let L=0;L<s;L++){let P=E+L,N=C+L;y===!0?h.push(N,N+1,P):h.push(N+1,N,P),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gr=class i extends fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hh=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let _=new A,y=new A,E=new A;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],y),f(e[b+2],E),l(_,y,E,S)}function l(S,_,y,E){let b=E+1,w=[];for(let T=0;T<=b;T++){w[T]=[];let v=S.clone().lerp(y,T/b),M=_.clone().lerp(y,T/b),C=b-T;for(let L=0;L<=C;L++)L===0&&T===b?w[T][L]=v:w[T][L]=v.clone().lerp(M,L/C)}for(let T=0;T<b;T++)for(let v=0;v<2*(b-T)-1;v++){let M=Math.floor(v/2);v%2===0?(u(w[T][M+1]),u(w[T+1][M]),u(w[T][M])):(u(w[T][M+1]),u(w[T+1][M+1]),u(w[T+1][M]))}}function c(S){let _=new A;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(S),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let S=new A;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let y=g(S)/2/Math.PI+.5,E=m(S)/Math.PI+.5;o.push(y,1-E)}p(),d()}function d(){for(let S=0;S<o.length;S+=6){let _=o[S+0],y=o[S+2],E=o[S+4],b=Math.max(_,y,E),w=Math.min(_,y,E);b>.9&&w<.1&&(_<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,_){let y=S*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let S=new A,_=new A,y=new A,E=new A,b=new K,w=new K,T=new K;for(let v=0,M=0;v<r.length;v+=9,M+=6){S.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),E.copy(S).add(_).add(y).divideScalar(3);let C=g(E);x(b,M+0,S,C),x(w,M+2,_,C),x(T,M+4,y,C)}}function x(S,_,y,E){E<0&&S.x===1&&(o[_]=S.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Wr=class extends nr{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new nr().fromJSON(s))}return this}},ev={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=ov(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)d=i[p],u=i[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Xr(r,o,e,a,l,f,0),o}};function dd(i,t,e,n,s){let r,o;if(s===xv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=B0(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=B0(r,i[r],i[r+1],o);return o&&Ga(o,o.next)&&(Yr(o),o=o.next),o}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ga(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&uv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?iv(i,n,s,r):nv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Yr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sv(ds(i),t,e),Xr(i,t,e,n,s,r,2)):o===2&&rv(i,t,e,n,s,r):Xr(ds(i),t,e,n,s,r,1);break}}}function nv(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Xs(s,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function iv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=uh(f,p,t,e,n),S=uh(x,g,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Xs(a,h,l,d,c,u,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Xs(a,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Xs(a,h,l,d,c,u,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Xs(a,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ga(s,r)&&fd(s,n,n.next,r)&&qr(s,r)&&qr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Yr(n),Yr(n.next),n=i=r),n=n.next}while(n!==i);return ds(n)}function rv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pv(o,a)){let l=pd(o,a);o=ds(o,o.next),l=ds(l,l.next),Xr(o,t,e,n,s,r,0),Xr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ov(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=dd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(fv(c));for(s.sort(av),r=0;r<s.length;r++)e=lv(s[r],e);return e}function av(i,t){return i.x-t.x}function lv(i,t){let e=cv(i,t);if(!e)return t;let n=pd(e,i);return ds(n,n.next),ds(e,e.next)}function cv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),qr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&hv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function hv(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function uv(i,t,e,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dv(s)}function dv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function pv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mv(i,t)&&(qr(i,t)&&qr(t,i)&&gv(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Ga(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ga(i,t){return i.x===t.x&&i.y===t.y}function fd(i,t,e,n){let s=$o(Oe(i,t,e)),r=$o(Oe(i,t,n)),o=$o(Oe(e,n,i)),a=$o(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&Qo(i,e,t)||r===0&&Qo(i,n,t)||o===0&&Qo(e,i,n)||a===0&&Qo(e,t,n))}function Qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $o(i){return i>0?1:i<0?-1:0}function mv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function gv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pd(i,t){let e=new dh(i.i,i.x,i.y),n=new dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function B0(i,t,e,n){let s=new dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ur=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];O0(t),F0(n,t);let o=t.length;e.forEach(O0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,F0(n,e[l]);let a=ev.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function O0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function F0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ca=class i extends Me{constructor(t=new Wr([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:vv,_,y=!1,E,b,w,T;m&&(_=m.getSpacedPoints(h),y=!0,u=!1,E=m.computeFrenetFrames(h,!1),b=new A,w=new A,T=new A),u||(g=0,f=0,p=0,x=0);let v=a.extractPoints(c),M=v.shape,C=v.holes;if(!Ur.isClockWise(M)){M=M.reverse();for(let $=0,lt=C.length;$<lt;$++){let U=C[$];Ur.isClockWise(U)&&(C[$]=U.reverse())}}let P=Ur.triangulateShape(M,C),N=M;for(let $=0,lt=C.length;$<lt;$++){let U=C[$];M=M.concat(U)}function H($,lt,U){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(lt,U)}let B=M.length,Y=P.length;function k($,lt,U){let Pt,st,yt,ct=$.x-lt.x,Ft=$.y-lt.y,Mt=U.x-$.x,D=U.y-$.y,R=ct*ct+Ft*Ft,V=ct*D-Ft*Mt;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(R),et=Math.sqrt(Mt*Mt+D*D),Q=lt.x-Ft/J,It=lt.y+ct/J,dt=U.x-D/et,xt=U.y+Mt/et,Qt=((dt-Q)*D-(xt-It)*Mt)/(ct*D-Ft*Mt);Pt=Q+ct*Qt-$.x,st=It+Ft*Qt-$.y;let ot=Pt*Pt+st*st;if(ot<=2)return new K(Pt,st);yt=Math.sqrt(ot/2)}else{let J=!1;ct>Number.EPSILON?Mt>Number.EPSILON&&(J=!0):ct<-Number.EPSILON?Mt<-Number.EPSILON&&(J=!0):Math.sign(Ft)===Math.sign(D)&&(J=!0),J?(Pt=-Ft,st=ct,yt=Math.sqrt(R)):(Pt=ct,st=Ft,yt=Math.sqrt(R/2))}return new K(Pt/yt,st/yt)}let j=[];for(let $=0,lt=N.length,U=lt-1,Pt=$+1;$<lt;$++,U++,Pt++)U===lt&&(U=0),Pt===lt&&(Pt=0),j[$]=k(N[$],N[U],N[Pt]);let it=[],ut,Dt=j.concat();for(let $=0,lt=C.length;$<lt;$++){let U=C[$];ut=[];for(let Pt=0,st=U.length,yt=st-1,ct=Pt+1;Pt<st;Pt++,yt++,ct++)yt===st&&(yt=0),ct===st&&(ct=0),ut[Pt]=k(U[Pt],U[yt],U[ct]);it.push(ut),Dt=Dt.concat(ut)}for(let $=0;$<g;$++){let lt=$/g,U=f*Math.cos(lt*Math.PI/2),Pt=p*Math.sin(lt*Math.PI/2)+x;for(let st=0,yt=N.length;st<yt;st++){let ct=H(N[st],j[st],Pt);rt(ct.x,ct.y,-U)}for(let st=0,yt=C.length;st<yt;st++){let ct=C[st];ut=it[st];for(let Ft=0,Mt=ct.length;Ft<Mt;Ft++){let D=H(ct[Ft],ut[Ft],Pt);rt(D.x,D.y,-U)}}}let Jt=p+x;for(let $=0;$<B;$++){let lt=u?H(M[$],Dt[$],Jt):M[$];y?(w.copy(E.normals[0]).multiplyScalar(lt.x),b.copy(E.binormals[0]).multiplyScalar(lt.y),T.copy(_[0]).add(w).add(b),rt(T.x,T.y,T.z)):rt(lt.x,lt.y,0)}for(let $=1;$<=h;$++)for(let lt=0;lt<B;lt++){let U=u?H(M[lt],Dt[lt],Jt):M[lt];y?(w.copy(E.normals[$]).multiplyScalar(U.x),b.copy(E.binormals[$]).multiplyScalar(U.y),T.copy(_[$]).add(w).add(b),rt(T.x,T.y,T.z)):rt(U.x,U.y,d/h*$)}for(let $=g-1;$>=0;$--){let lt=$/g,U=f*Math.cos(lt*Math.PI/2),Pt=p*Math.sin(lt*Math.PI/2)+x;for(let st=0,yt=N.length;st<yt;st++){let ct=H(N[st],j[st],Pt);rt(ct.x,ct.y,d+U)}for(let st=0,yt=C.length;st<yt;st++){let ct=C[st];ut=it[st];for(let Ft=0,Mt=ct.length;Ft<Mt;Ft++){let D=H(ct[Ft],ut[Ft],Pt);y?rt(D.x,D.y+_[h-1].y,_[h-1].x+U):rt(D.x,D.y,d+U)}}}G(),nt();function G(){let $=s.length/3;if(u){let lt=0,U=B*lt;for(let Pt=0;Pt<Y;Pt++){let st=P[Pt];pt(st[2]+U,st[1]+U,st[0]+U)}lt=h+g*2,U=B*lt;for(let Pt=0;Pt<Y;Pt++){let st=P[Pt];pt(st[0]+U,st[1]+U,st[2]+U)}}else{for(let lt=0;lt<Y;lt++){let U=P[lt];pt(U[2],U[1],U[0])}for(let lt=0;lt<Y;lt++){let U=P[lt];pt(U[0]+B*h,U[1]+B*h,U[2]+B*h)}}n.addGroup($,s.length/3-$,0)}function nt(){let $=s.length/3,lt=0;vt(N,lt),lt+=N.length;for(let U=0,Pt=C.length;U<Pt;U++){let st=C[U];vt(st,lt),lt+=st.length}n.addGroup($,s.length/3-$,1)}function vt($,lt){let U=$.length;for(;--U>=0;){let Pt=U,st=U-1;st<0&&(st=$.length-1);for(let yt=0,ct=h+g*2;yt<ct;yt++){let Ft=B*yt,Mt=B*(yt+1),D=lt+Pt+Ft,R=lt+st+Ft,V=lt+st+Mt,J=lt+Pt+Mt;Tt(D,R,V,J)}}}function rt($,lt,U){l.push($),l.push(lt),l.push(U)}function pt($,lt,U){At($),At(lt),At(U);let Pt=s.length/3,st=S.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);$t(st[0]),$t(st[1]),$t(st[2])}function Tt($,lt,U,Pt){At($),At(lt),At(Pt),At(lt),At(U),At(Pt);let st=s.length/3,yt=S.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);$t(yt[0]),$t(yt[1]),$t(yt[3]),$t(yt[1]),$t(yt[2]),$t(yt[3])}function At($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function $t($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ra[s.type]().fromJSON(s)),new i(n,t.options)}},vv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new K(r,o),new K(a,l),new K(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new K(o,1-l),new K(c,1-d),new K(u,1-p),new K(x,1-m)]:[new K(a,1-l),new K(h,1-d),new K(f,1-p),new K(g,1-m)]}};function yv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pa=class i extends hh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ia=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new A,p=new K;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let S=m+g,_=S,y=S+n+1,E=S+n+2,b=S+1;a.push(_,y,b),a.push(y,E,b)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ke=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new A,u=new A,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let S=[],_=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let b=E/e;d.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(b+y,1-_),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let _=h[m][S+1],y=h[m][S],E=h[m+1][S],b=h[m+1][S+1];(m!==0||o>0)&&f.push(_,y,b),(m!==n-1||l<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new A,d=new A,u=new A;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,S=(s+1)*f+p;o.push(x,g,S),o.push(g,m,S)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Da=class i extends Me{constructor(t=new us(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new K,h=new A,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),S(),m()}function g(_){h=t.getPointAt(_/e,h);let y=o.normals[_],E=o.binormals[_];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,T=Math.sin(w),v=-Math.cos(w);l.x=v*y.x+T*E.x,l.y=v*y.y+T*E.y,l.z=v*y.z+T*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let E=(s+1)*(_-1)+(y-1),b=(s+1)*_+(y-1),w=(s+1)*_+y,T=(s+1)*(_-1)+y;p.push(E,b,T),p.push(b,w,T)}}function S(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var La=class extends me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ce=class extends Zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ua=class extends Zn{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function ta(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fh=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Du:r=t,a=2*e-n;break;case Lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:o=t,l=2*n-e;break;case Lu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+S*o[c+E]+_*o[l+E]+y*o[d+E];return r}},ph=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},mh=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case Oc:e=this.InterpolantFactoryMethodLinear;break;case vl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Mv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Oc;var fs=class extends Kn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=oa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends Kn{};gh.prototype.ValueTypeName="color";var xh=class extends Kn{};xh.prototype.ValueTypeName="number";var vh=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},Na=class extends Kn{InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Kn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=oa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends Kn{};yh.prototype.ValueTypeName="vector";var Mh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},_v=new Mh,_h=class{constructor(t){this.manager=t!==void 0?t:_v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_h.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},sr=class extends Zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ql=new Wt,H0=new A,k0=new A,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;H0.setFromMatrixPosition(t.matrixWorld),e.position.copy(H0),k0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(k0),e.updateMatrixWorld(),Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var V0=new Wt,Rr=new A,$l=new A,Sh=class extends za{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rr),$l.copy(n.position),$l.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($l),n.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),V0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(V0)}},ni=class extends Zr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bh=class extends za{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ba=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=G0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=G0();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function G0(){return performance.now()}var Vh="\\[\\]\\.:\\/",Sv=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",bv="[^"+Vh.replace("\\.","")+"]",Ev=/((?:WC+[\/:])*)/.source.replace("WC",Gh),wv=/(WCOD+)?/.source.replace("WCOD",bv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Rv=new RegExp("^"+Ev+wv+Tv+Av+"$"),Cv=["material","materials","bones","map"],Eh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sv,"")}static parseTrackName(t){let e=Rv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Eh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ie={freeze:5,time:115,buy:25,bomb:35,end:5,plant:3.2,defuse:10,defuseKit:5,maxRounds:30,winRounds:16,halftime:15},Fn={start:800,max:16e3,kill:300,teamkill:-3300,win:3250,winBomb:3500,lossBase:1400,lossStep:500,lossMax:3400,plantBonus:800},md=["Adler","Falke","Wolf","Luchs","Fuchs","Dachs","Otter","Marder","Kobra","Viper","Bison","Hy\xE4ne","Kondor","Puma","Rabe","Skorpion","Wiesel","Habicht","Iltis","Gecko"],jr={leicht:{reaction:.65,turn:4.5,error:.09,head:.1,comp:.3,fov:.9},normal:{reaction:.38,turn:8,error:.055,head:.3,comp:.6,fov:1.05},schwer:{reaction:.22,turn:13,error:.03,head:.55,comp:.85,fov:1.2}};var se=60,Be=64,Wa=new Array(se*Be).fill("#");function qe(i,t,e,n,s="."){for(let r=t;r<t+n;r++)for(let o=i;o<i+e;o++)o>0&&r>0&&o<se-1&&r<Be-1&&(Wa[r*se+o]=s)}function Pv(i,t,e){Wa[t*se+i]=e}function Ye(i,t){for(let[e,n]of i)Pv(e,n,t)}qe(22,54,16,8);qe(38,56,10,4);qe(48,20,6,40);qe(36,6,18,14);qe(27,32,5,22);qe(24,24,12,8);qe(27,14,5,10);qe(22,4,13,10);qe(35,8,1,4);qe(12,6,10,4);qe(4,4,14,14);qe(10,54,12,5);qe(6,30,5,29);qe(4,22,11,8);qe(8,18,4,4);qe(11,36,16,3);qe(18,14,9,3);qe(36,22,6,4,"p");qe(38,18,4,4,"p");Ye([[48,40],[49,40],[50,40],[53,40],[48,41],[49,41],[50,41],[53,41]],"D");Ye([[27,19],[28,19],[31,19]],"D");Ye([[29,16],[30,16]],"C");Ye([[44,11],[45,11],[46,11],[40,14],[41,14],[51,8],[52,17],[53,17]],"c");Ye([[45,10],[46,10],[52,8]],"C");Ye([[7,7],[8,7],[7,8],[13,10],[15,15],[16,15]],"c");Ye([[12,10],[12,11],[5,5],[6,5]],"C");Ye([[52,27],[53,27],[53,28]],"c");Ye([[50,23]],"C");Ye([[25,29],[26,29],[29,27],[31,46]],"c");Ye([[34,30]],"C");Ye([[24,56],[25,56],[30,60]],"c");Ye([[35,59],[43,58]],"C");Ye([[23,6],[24,6]],"c");Ye([[33,11]],"C");Ye([[5,23],[12,28],[6,44]],"c");Ye([[13,28],[10,34]],"C");qe(33,40,12,9,"g");Ye([[32,41],[32,42],[32,43],[32,44],[32,45],[32,46],[32,47]],"w");qe(13,41,13,11,"g");Ye([[26,43],[26,44],[26,45],[26,46],[26,47],[26,48],[26,49]],"w");Ye([[47,59],[53,59],[4,29],[17,4],[53,6],[36,6],[34,4],[21,58]],"b");Ye([[47,18],[48,18],[10,15],[11,15],[24,12],[25,12]],"S");var Iv={"#":6,D:6,c:.9,C:2.3,p:.5,".":0,g:0,w:2.6,b:1.15,S:1};function Dv(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var yd=new Float32Array(se*Be);for(let i=0;i<Be;i++)for(let t=0;t<se;t++){let e=Wa[i*se+t],n=Iv[e];e==="#"&&(n=6+[0,1.5,3,1.5,4.5,0][Math.floor(Dv(Math.floor((t+1)/4),Math.floor((i+2)/5))*6)]),e==="D"&&(n=6),yd[i*se+t]=n}var Sn=3.4,Wh=new Uint8Array(se*Be);function Xh(i,t,e,n){for(let s=t;s<t+n;s++)for(let r=i;r<i+e;r++)Wh[s*se+r]=1}Xh(6,32,5,9);Xh(6,43,5,10);Xh(12,36,14,3);function gs(i,t){return i>=0&&t>=0&&i<se&&t<Be&&Wh[t*se+i]===1}function sn(i,t){return i<0||t<0||i>=se||t>=Be?"#":Wa[t*se+i]}function bn(i,t){return i<0||t<0||i>=se||t>=Be?100:yd[t*se+i]}var Xa=(i,t)=>({x:(i+.5)*2,z:(t+.5)*2}),gd=(i,t,e,n,s)=>({x0:i*2,z0:t*2,x1:(e+1)*2,z1:(n+1)*2,center:{x:(i+e+1)/2*2,z:(t+n+1)/2*2},plant:Xa(s[0],s[1])}),xs={A:gd(40,8,50,16,[43,13]),B:gd(5,5,14,14,[9,10])};function Qr(i,t){for(let e of["A","B"]){let n=xs[e];if(i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)return e}return null}var Lv={T:{x0:44,z0:106,x1:76,z1:124},CT:{x0:42,z0:6,x1:70,z1:28}};function qh(i,t,e){let n=Lv[i];return t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1}function xd(i,t,e,n){let s=[];for(let r=t;r<=n;r++)for(let o=i;o<=e;o++)sn(o,r)==="."&&s.push(Xa(o,r));return s}var Yh={T:xd(23,55,36,60).filter((i,t)=>t%3===0),CT:xd(23,5,33,12).filter((i,t)=>t%3===0)},Ot=(i,t)=>Xa(i,t),Md={A:[[Ot(42,57),Ot(51,50),Ot(51,38),Ot(51,26)],[Ot(29,45),Ot(29,34),Ot(31,27),Ot(38,23),Ot(39,19)]],B:[[Ot(18,56),Ot(8,50),Ot(8,36),Ot(9,26),Ot(9,20)],[Ot(29,45),Ot(29,38),Ot(18,37),Ot(8,33),Ot(9,26),Ot(9,20)]]},$r={A:[[Ot(42,9),Ot(51,21)],[Ot(38,16),Ot(39,22)],[Ot(49,13),Ot(51,24)],[Ot(44,17),Ot(39,23)]],B:[[Ot(8,11),Ot(9,19)],[Ot(14,8),Ot(9,19)],[Ot(5,15),Ot(9,20)],[Ot(16,12),Ot(22,15)]],MID:[[Ot(29,14),Ot(29,25)],[Ot(25,15),Ot(29,24)]]},Zh={A:[[Ot(42,8),Ot(35,10)],[Ot(47,15),Ot(40,20)],[Ot(50,11),Ot(51,25)],[Ot(38,12),Ot(35,9)]],B:[[Ot(6,7),Ot(13,7)],[Ot(14,14),Ot(19,15)],[Ot(9,13),Ot(12,7)],[Ot(16,9),Ot(21,8)]]};function Uv(i){return i==="c"||i==="C"||i==="D"}function vs(i,t,e,n,s,r,o){let a=Math.floor(i/2),l=Math.floor(e/2),c=n>0?1:-1,h=r>0?1:-1,d=Math.abs(n),u=Math.abs(r),f=d>1e-9?2/d:1/0,p=u>1e-9?2/u:1/0,x=d>1e-9?(n>0?(a+1)*2-i:i-a*2)/d:1/0,g=u>1e-9?(r>0?(l+1)*2-e:e-l*2)/u:1/0,m=0,S=-1;for(let _=0;_<400;_++){let y=Math.min(x,g,o),E=bn(a,l),b=t+s*m,w=t+s*y;if(E>0){if(b<E){let T=S===0?[-c,0,0]:S===1?[0,0,-h]:[0,1,0];return Jr(i,t,e,n,s,r,m,T,a,l)}if(w<E&&s<0){let T=(E-t)/s;return Jr(i,t,e,n,s,r,T,[0,1,0],a,l)}}if(Wh[l*se+a]===1&&a>=0&&l>=0&&a<se&&l<Be){let T=Sn;if(s>0&&b<T&&w>=T)return Jr(i,t,e,n,s,r,(T-t)/s,[0,-1,0],a,l,!1,"roof");if(s<0&&b>T+.4&&w<=T+.4)return Jr(i,t,e,n,s,r,(T+.4-t)/s,[0,1,0],a,l,!1,"roof")}if(s<0&&w<0){let T=-t/s;if(T>=m-1e-6)return Jr(i,t,e,n,s,r,T,[0,1,0],a,l,!0)}if(y>=o)return null;x<g?(m=x,x+=f,a+=c,S=0):(m=g,g+=p,l+=h,S=1)}return null}function Jr(i,t,e,n,s,r,o,a,l,c,h=!1,d=null){let u=d==="roof"?"r":h?".":sn(l,c),f=l<=0||c<=0||l>=se-1||c>=Be-1;return{dist:o,x:i+n*o,y:t+s*o,z:e+r*o,nx:a[0],ny:a[1],nz:a[2],cell:u,pen:!h&&Uv(u),sky:f&&t+s*o>6}}function to(i,t){let e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,r=Math.hypot(e,n,s);return r<1e-4?!0:!vs(i.x,i.y,i.z,e/r,n/r,s/r,r)}function Yi(i,t,e){if(t<0)return!0;let n=Math.floor(i/2),s=Math.floor(e/2);return gs(n,s)&&t>=Sn&&t<=Sn+.4?!0:bn(n,s)>t}function qi(i,t){return bn(i,t)<=.55&&sn(i,t)!=="g"}function _d(i,t,e,n){let s=Math.floor(i/2),r=Math.floor(t/2),o=Math.floor(e/2),a=Math.floor(n/2);qi(s,r)||([s,r]=vd(s,r)),qi(o,a)||([o,a]=vd(o,a));let l=se*Be,c=new Float32Array(l).fill(1/0),h=new Int32Array(l).fill(-1),d=new Uint8Array(l),u=[],f=(b,w)=>{u.push([w,b]);let T=u.length-1;for(;T>0;){let v=T-1>>1;if(u[v][0]<=u[T][0])break;[u[v],u[T]]=[u[T],u[v]],T=v}},p=()=>{let b=u[0],w=u.pop();if(u.length){u[0]=w;let T=0;for(;;){let v=2*T+1,M=v+1,C=T;if(v<u.length&&u[v][0]<u[C][0]&&(C=v),M<u.length&&u[M][0]<u[C][0]&&(C=M),C===T)break;[u[C],u[T]]=[u[T],u[C]],T=C}}return b[1]},x=(b,w)=>{let T=Math.abs(b-o),v=Math.abs(w-a);return Math.max(T,v)+.414*Math.min(T,v)},g=r*se+s,m=a*se+o;c[g]=0,f(g,x(s,r));let S=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],_=!1;for(;u.length;){let b=p();if(d[b])continue;if(d[b]=1,b===m){_=!0;break}let w=b%se,T=b/se|0;for(let[v,M,C]of S){let L=w+v,P=T+M;if(!qi(L,P)||v&&M&&(!qi(w+v,T)||!qi(w,T+M)))continue;let N=P*se+L,H=c[b]+C+Nv(L,P);H<c[N]&&(c[N]=H,h[N]=b,f(N,H+x(L,P)))}}if(!_)return null;let y=[];for(let b=m;b!==-1;b=h[b])y.push(b);y.reverse();let E=y.map(b=>Xa(b%se,b/se|0));return E.length&&(E[E.length-1]={x:e,z:n}),Bv({x:i,z:t},E)}function Nv(i,t){let e=0;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++)qi(i+s,t+n)||(e+=.15);return e}function vd(i,t){for(let e=1;e<6;e++)for(let n=-e;n<=e;n++)for(let s=-e;s<=e;s++)if(qi(i+s,t+n))return[i+s,t+n];return[i,t]}function zv(i,t,e=.4+.05){let n=t.x-i.x,s=t.z-i.z,r=Math.hypot(n,s);if(r<.01)return!0;let o=-s/r,a=n/r,l=Math.ceil(r/.4);for(let c=0;c<=l;c++){let h=c/l,d=i.x+n*h,u=i.z+s*h;for(let f of[-e,0,e])if(!qi(Math.floor((d+o*f)/2),Math.floor((u+a*f)/2)))return!1}return!0}function Bv(i,t){let e=[],n=i,s=0;for(;s<t.length;){let r=t.length-1;for(;r>s&&!zv(n,t[r]);)r--;e.push(t[r]),n=t[r],s=r+1}return e}var Ov={auto:!1,pellets:1,airInacc:.25,sprayInacc:.003,sprayCap:10,penetrate:0,range:.85,draw:.75,zoom:null,silencer:!1,burst:!1,team:null,reward:300},Se=i=>({...Ov,...i}),je={knife:Se({id:"knife",name:"Messer",type:"knife",slot:"knife",price:0,speed:250,draw:.6}),glock:Se({id:"glock",name:"Glock-18",type:"pistol",slot:"secondary",price:400,dmg:25,pen:.47,cycle:.15,mag:20,reserve:120,reload:2.2,speed:250,spread:.011,moveInacc:.03,sprayInacc:.007,sprayCap:6,recoil:[1.4,.2,5,.3,1.5],range:.75,burst:!0,snd:{f:2600,d:.12,t:150,v:.65},model:"pistol"}),usp:Se({id:"usp",name:"USP .45",type:"pistol",slot:"secondary",price:500,dmg:34,pen:.5,cycle:.15,mag:12,reserve:100,reload:2.7,speed:250,spread:.009,moveInacc:.03,sprayInacc:.008,sprayCap:6,recoil:[1.8,.2,6,.3,1.5],range:.79,silencer:!0,snd:{f:2200,d:.14,t:120,v:.75},model:"pistol"}),p228:Se({id:"p228",name:"P228",type:"pistol",slot:"secondary",price:600,dmg:32,pen:.62,cycle:.15,mag:13,reserve:52,reload:2.7,speed:250,spread:.01,moveInacc:.03,sprayInacc:.008,sprayCap:6,recoil:[1.7,.2,6,.3,1.5],range:.8,snd:{f:2500,d:.13,t:130,v:.7},model:"pistol"}),deagle:Se({id:"deagle",name:"Desert Eagle",type:"pistol",slot:"secondary",price:650,dmg:54,pen:.93,cycle:.225,mag:7,reserve:35,reload:2.2,speed:250,spread:.008,moveInacc:.05,sprayInacc:.015,sprayCap:4,recoil:[3.8,.4,9,.6,2],range:.81,penetrate:1,snd:{f:1500,d:.3,t:80,v:1},model:"deagle"}),elite:Se({id:"elite",name:"Dual Berettas",type:"pistol",slot:"secondary",team:"T",price:800,dmg:36,pen:.57,cycle:.12,mag:30,reserve:120,reload:4.5,speed:250,spread:.012,moveInacc:.035,sprayInacc:.007,sprayCap:6,recoil:[1.5,.2,6,.4,2],range:.75,snd:{f:2400,d:.13,t:140,v:.7},model:"elite"}),fiveseven:Se({id:"fiveseven",name:"Five-SeveN",type:"pistol",slot:"secondary",team:"CT",price:750,dmg:25,pen:.75,cycle:.15,mag:20,reserve:100,reload:2.7,speed:250,spread:.009,moveInacc:.03,sprayInacc:.006,sprayCap:6,recoil:[1.3,.2,5,.3,1.5],range:.885,snd:{f:3e3,d:.12,t:160,v:.65},model:"pistol"}),m3:Se({id:"m3",name:"M3 Super 90",type:"shotgun",slot:"primary",price:1700,dmg:20,pellets:9,pen:.5,cycle:.88,mag:8,reserve:32,reload:.5,shellReload:!0,speed:220,spread:.065,moveInacc:.01,sprayInacc:0,recoil:[5,0,9,.5,1],range:.7,reward:900,snd:{f:1200,d:.4,t:60,v:1},model:"shotgun"}),xm1014:Se({id:"xm1014",name:"XM1014",type:"shotgun",slot:"primary",price:3e3,dmg:20,pellets:6,pen:.5,cycle:.25,auto:!0,mag:7,reserve:32,reload:.45,shellReload:!0,speed:240,spread:.07,moveInacc:.01,sprayInacc:0,recoil:[3.5,.3,9,.5,1.5],range:.7,reward:900,snd:{f:1300,d:.35,t:65,v:1},model:"autoshotgun"}),mac10:Se({id:"mac10",name:"MAC-10",type:"smg",slot:"primary",team:"T",price:1400,dmg:29,pen:.47,cycle:.07,auto:!0,mag:30,reserve:100,reload:3.2,speed:250,spread:.012,moveInacc:.03,sprayInacc:.0035,sprayCap:12,recoil:[.9,.12,6,.6,3],range:.82,reward:600,snd:{f:2800,d:.1,t:140,v:.6},model:"mac10"}),tmp:Se({id:"tmp",name:"TMP",type:"smg",slot:"primary",team:"CT",price:1250,dmg:20,pen:.6,cycle:.07,auto:!0,mag:30,reserve:120,reload:2.1,speed:250,spread:.01,moveInacc:.025,sprayInacc:.003,sprayCap:12,recoil:[.7,.1,5,.4,2.5],range:.85,reward:600,alwaysSilenced:!0,snd:{f:3e3,d:.08,t:0,v:.35},model:"tmp"}),mp5:Se({id:"mp5",name:"MP5 Navy",type:"smg",slot:"primary",price:1500,dmg:26,pen:.5,cycle:.08,auto:!0,mag:30,reserve:120,reload:2.6,speed:250,spread:.008,moveInacc:.025,sprayInacc:.0028,sprayCap:12,recoil:[.7,.1,5,.4,2.5],range:.84,reward:600,snd:{f:2900,d:.1,t:140,v:.6},model:"mp5"}),ump45:Se({id:"ump45",name:"UMP45",type:"smg",slot:"primary",price:1700,dmg:30,pen:.55,cycle:.105,auto:!0,mag:25,reserve:100,reload:3.5,speed:250,spread:.009,moveInacc:.025,sprayInacc:.003,sprayCap:12,recoil:[.9,.12,6,.4,2.5],range:.82,reward:600,snd:{f:2400,d:.12,t:120,v:.65},model:"ump"}),p90:Se({id:"p90",name:"P90",type:"smg",slot:"primary",price:2350,dmg:26,pen:.65,cycle:.066,auto:!0,mag:50,reserve:100,reload:3.4,speed:245,spread:.01,moveInacc:.025,sprayInacc:.0025,sprayCap:14,recoil:[.7,.09,5.5,.5,3],range:.885,reward:300,snd:{f:3100,d:.1,t:150,v:.6},model:"p90"}),galil:Se({id:"galil",name:"Galil",type:"rifle",slot:"primary",team:"T",price:2e3,dmg:30,pen:.77,cycle:.0875,auto:!0,mag:35,reserve:90,reload:2.45,speed:240,spread:.005,moveInacc:.07,sprayInacc:.0032,sprayCap:12,recoil:[1,.13,7,.6,3],range:.98,penetrate:1,snd:{f:2e3,d:.18,t:100,v:.85},model:"galil"}),famas:Se({id:"famas",name:"FAMAS",type:"rifle",slot:"primary",team:"CT",price:2250,dmg:30,pen:.7,cycle:.0825,auto:!0,mag:25,reserve:90,reload:3.3,speed:240,spread:.005,moveInacc:.07,sprayInacc:.0032,sprayCap:12,recoil:[1,.13,7,.5,3],range:.96,burst:!0,penetrate:1,snd:{f:2200,d:.16,t:110,v:.8},model:"famas"}),ak47:Se({id:"ak47",name:"AK-47",type:"rifle",slot:"primary",team:"T",price:2500,dmg:36,pen:.775,cycle:.0955,auto:!0,mag:30,reserve:90,reload:2.45,speed:221,spread:.0035,moveInacc:.09,sprayInacc:.004,sprayCap:12,recoil:[1.3,.17,9,.8,4],range:.98,penetrate:1,snd:{f:1800,d:.22,t:90,v:.95},model:"ak"}),m4a1:Se({id:"m4a1",name:"M4A1",type:"rifle",slot:"primary",team:"CT",price:3100,dmg:33,pen:.7,cycle:.09,auto:!0,mag:30,reserve:90,reload:3.05,speed:230,spread:.003,moveInacc:.08,sprayInacc:.0034,sprayCap:12,recoil:[1.05,.14,7.5,.6,3],range:.97,silencer:!0,penetrate:1,snd:{f:2300,d:.18,t:110,v:.85},model:"m4"}),sg552:Se({id:"sg552",name:"SG 552",type:"rifle",slot:"primary",team:"T",price:3500,dmg:33,pen:.7,cycle:.0825,auto:!0,mag:30,reserve:90,reload:3,speed:235,spread:.003,moveInacc:.08,sprayInacc:.0035,sprayCap:12,recoil:[1,.14,8,.6,3],range:.955,zoom:[55],zoomSpeed:200,penetrate:1,snd:{f:2100,d:.18,t:100,v:.85},model:"sg552"}),aug:Se({id:"aug",name:"AUG",type:"rifle",slot:"primary",team:"CT",price:3500,dmg:32,pen:.7,cycle:.09,auto:!0,mag:30,reserve:90,reload:3.3,speed:221,spread:.003,moveInacc:.08,sprayInacc:.0033,sprayCap:12,recoil:[.95,.13,7.5,.5,3],range:.96,zoom:[55],zoomSpeed:200,penetrate:1,snd:{f:2200,d:.18,t:100,v:.85},model:"aug"}),scout:Se({id:"scout",name:"Scout",type:"sniper",slot:"primary",price:2750,dmg:75,pen:.85,cycle:1.25,bolt:!0,mag:10,reserve:90,reload:2,speed:260,zoomSpeed:220,spread:.0015,noScope:.035,moveInacc:.06,sprayInacc:0,recoil:[3,0,6,.3,1],range:.98,zoom:[40,15],penetrate:1,snd:{f:1900,d:.3,t:85,v:.95},model:"scout"}),awp:Se({id:"awp",name:"AWP",type:"sniper",slot:"primary",price:4750,dmg:115,pen:.97,cycle:1.45,bolt:!0,mag:10,reserve:30,reload:2.9,speed:210,zoomSpeed:150,spread:.001,noScope:.08,moveInacc:.2,sprayInacc:0,recoil:[5,0,8,.3,1],range:.99,zoom:[40,10],penetrate:2,reward:100,draw:1.1,snd:{f:1100,d:.55,t:55,v:1.2},model:"awp"}),g3sg1:Se({id:"g3sg1",name:"G3SG1",type:"sniper",slot:"primary",team:"T",price:5e3,dmg:80,pen:.82,cycle:.25,mag:20,reserve:90,reload:3.5,speed:210,zoomSpeed:150,spread:.002,noScope:.06,moveInacc:.12,sprayInacc:.01,sprayCap:4,recoil:[2.5,.3,8,.4,1.5],range:.98,zoom:[40,15],penetrate:1,snd:{f:1600,d:.3,t:75,v:1},model:"g3"}),sg550:Se({id:"sg550",name:"SG 550",type:"sniper",slot:"primary",team:"CT",price:4200,dmg:70,pen:.72,cycle:.25,mag:30,reserve:90,reload:3.35,speed:210,zoomSpeed:150,spread:.002,noScope:.06,moveInacc:.12,sprayInacc:.01,sprayCap:4,recoil:[2.2,.3,8,.4,1.5],range:.98,zoom:[40,15],penetrate:1,snd:{f:1700,d:.3,t:80,v:1},model:"sg550"}),m249:Se({id:"m249",name:"M249",type:"mg",slot:"primary",price:5750,dmg:32,pen:.8,cycle:.08,auto:!0,mag:100,reserve:200,reload:4.7,speed:220,spread:.006,moveInacc:.1,sprayInacc:.0035,sprayCap:14,draw:1,recoil:[1,.13,8,.8,4],range:.97,penetrate:1,snd:{f:1900,d:.2,t:90,v:.95},model:"m249"}),he:Se({id:"he",name:"HE-Granate",type:"grenade",slot:"he",price:300,speed:250,max:1}),flash:Se({id:"flash",name:"Blendgranate",type:"grenade",slot:"flash",price:200,speed:250,max:2}),smoke:Se({id:"smoke",name:"Rauchgranate",type:"grenade",slot:"smoke",price:300,speed:250,max:1}),c4:Se({id:"c4",name:"C4-Sprengsatz",type:"c4",slot:"c4",price:0,speed:250})},lr={vest:{id:"vest",name:"Kevlar-Weste",price:650},vesthelm:{id:"vesthelm",name:"Kevlar + Helm",price:1e3},kit:{id:"kit",name:"Entsch\xE4rfungsset",price:200,team:"CT"}},cr=[{name:"Pistolen",items:["glock","usp","p228","deagle","elite","fiveseven"]},{name:"Schrotflinten",items:["m3","xm1014"]},{name:"Maschinenpistolen",items:["mac10","tmp","mp5","ump45","p90"]},{name:"Gewehre",items:["galil","famas","ak47","m4a1","sg552","aug","scout","awp","g3sg1","sg550"]},{name:"Maschinengewehr",items:["m249"]},{name:"Prim\xE4rmunition",action:"ammo1"},{name:"Sekund\xE4rmunition",action:"ammo2"},{name:"Ausr\xFCstung",items:["vest","vesthelm","flash","he","smoke","kit"]}];function Sd(i){return je[i]||lr[i]}function qa(i){let t=je[i];return{id:i,def:t,mag:t.mag,reserve:t.reserve,silenced:!1,burstMode:!1}}var gt=null,Zi=null,Kh=null,_i={x:0,y:0,z:0,yaw:0},bd=.6;function Fv(){if(gt)return!0;try{gt=new(window.AudioContext||window.webkitAudioContext)}catch{return!1}Zi=gt.createGain(),Zi.gain.value=bd;let i=gt.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,Zi.connect(i),i.connect(gt.destination),Kh=gt.createBuffer(1,gt.sampleRate*2,gt.sampleRate);let t=Kh.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return!0}function Hv(i,t=8){if(!i)return{gain:1,pan:0};let e=i.x-_i.x,n=(i.y||0)-_i.y,s=i.z-_i.z,r=Math.hypot(e,n,s),o=1/(1+Math.pow(r/t,1.4));if(r<.5)return{gain:o,pan:0};let a=Math.cos(_i.yaw),l=-Math.sin(_i.yaw),c=Math.max(-1,Math.min(1,(e*a+s*l)/Math.hypot(e,s||1e-6)*.8));return{gain:o,pan:c,d:r}}function Ae(i,t,e){let n=Hv(i,t),s=gt.createGain();if(s.gain.value=n.gain*e,gt.createStereoPanner){let r=gt.createStereoPanner();r.pan.value=n.pan||0,s.connect(r),r.connect(Zi)}else s.connect(Zi);return{node:s,gain:n.gain}}function We(i,t,e,n,s,r=.7,o=.002,a=1,l=null){let c=gt.createBufferSource();c.buffer=Kh,c.playbackRate.value=.8+Math.random()*.4;let h=gt.createBiquadFilter();h.type=n,h.frequency.value=s,h.Q.value=r,l&&h.frequency.exponentialRampToValueAtTime(l,t+e);let d=gt.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(a,t+o),d.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(h),h.connect(d),d.connect(i),c.start(t,Math.random()*1.5),c.stop(t+e+.05)}function Xe(i,t,e,n,s="sine",r=.5,o=null,a=.003){let l=gt.createOscillator();l.type=s,l.frequency.setValueAtTime(n,t),o&&l.frequency.exponentialRampToValueAtTime(o,t+e);let c=gt.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.05)}var jt={init(){Fv(),gt&&gt.state==="suspended"&&gt.resume()},setVolume(i){bd=i,Zi&&(Zi.gain.value=i)},setListener(i,t,e,n){_i.x=i,_i.y=t,_i.z=e,_i.yaw=n},shot(i,t,e=!1){if(!gt)return;let n=gt.currentTime;if(e){let o=Ae(t,5,.5);if(o.gain<.01)return;We(o.node,n,.09,"bandpass",2500,1.2,.002,.8),We(o.node,n,.05,"highpass",5e3,.7,.001,.3);return}let s=Ae(t,9,i.v);if(s.gain<.005)return;let r=Math.max(.25,s.gain);We(s.node,n,i.d,"lowpass",i.f*(.5+r*.5),.8,.001,1),We(s.node,n,i.d*.4,"highpass",3e3,.5,.001,.35*r),i.t&&Xe(s.node,n,.12,i.t*1.8,"sine",.9,i.t*.5,.001)},click(i){if(!gt)return;let t=Ae(i,3,.5);Xe(t.node,gt.currentTime,.03,1800,"square",.3)},reload(i,t){if(!gt)return;let e=Ae(i,4,.5),n=gt.currentTime;Xe(e.node,n+.15,.04,900,"square",.25),We(e.node,n+.2,.06,"bandpass",1500,2,.002,.5),Xe(e.node,n+Math.max(.4,t-.35),.05,1200,"square",.3),We(e.node,n+Math.max(.45,t-.3),.07,"bandpass",2200,2,.002,.6)},shell(i){if(!gt)return;let t=Ae(i,3,.4),e=gt.currentTime;Xe(t.node,e,.04,700,"square",.2),We(t.node,e+.05,.05,"bandpass",1800,2,.002,.4)},draw(i){if(!gt)return;let t=Ae(i,3,.35);We(t.node,gt.currentTime,.12,"bandpass",1200,1.5,.01,.6,3e3)},zoom(){if(!gt)return;let i=Ae(null,1,.3);Xe(i.node,gt.currentTime,.03,2400,"square",.2)},step(i,t){if(!gt)return;let e=Ae(i,t?2:4,t?.25:.55);e.gain<.02||(We(e.node,gt.currentTime,.07,"lowpass",500+Math.random()*300,1,.004,.9),We(e.node,gt.currentTime,.04,"highpass",4e3,.7,.002,.15))},land(i){if(!gt)return;let t=Ae(i,3,.5);We(t.node,gt.currentTime,.12,"lowpass",350,1,.003,1)},hit(i,t,e){if(!gt)return;let n=Ae(i,6,.8),s=gt.currentTime;We(n.node,s,.08,"lowpass",900,1,.002,.9),t&&(e&&Xe(n.node,s,.25,3200,"triangle",.5,2600),We(n.node,s,.1,"bandpass",1800,3,.002,.8))},ricochet(i){if(!gt||Math.random()>.35)return;let t=Ae(i,4,.25);t.gain<.05||Xe(t.node,gt.currentTime,.18,2e3+Math.random()*2500,"sine",.25,900+Math.random()*500)},impact(i){if(!gt)return;let t=Ae(i,3,.35);t.gain<.05||We(t.node,gt.currentTime,.05,"bandpass",1200+Math.random()*1500,1.5,.001,.8)},knife(i,t){if(!gt)return;let e=Ae(i,4,.5),n=gt.currentTime;We(e.node,n,.18,"bandpass",900,2,.03,.6,4e3),t&&Xe(e.node,n+.05,.15,2600,"triangle",.35,1800)},bounce(i){if(!gt)return;let t=Ae(i,4,.5);Xe(t.node,gt.currentTime,.06,800+Math.random()*300,"triangle",.4)},pin(i){if(!gt)return;let t=Ae(i,3,.4);Xe(t.node,gt.currentTime,.05,2200,"square",.15),We(t.node,gt.currentTime+.05,.08,"highpass",3e3,1,.002,.3)},explosion(i,t=!1){if(!gt)return;let e=Ae(i,t?40:18,t?1.6:1.2),n=gt.currentTime;We(e.node,n,t?3:1.6,"lowpass",t?500:800,.7,.005,1,80),We(e.node,n,.3,"highpass",1500,.5,.002,.5),Xe(e.node,n,t?1.5:.8,70,"sine",1,25,.005)},flashbang(i){if(!gt)return;let t=Ae(i,15,1.2),e=gt.currentTime;We(t.node,e,.5,"highpass",800,.6,.001,1),Xe(t.node,e,.3,120,"sine",.8,40)},ringing(i){if(!gt)return;let t=gt.createGain();t.gain.value=.25*i,t.connect(Zi),Xe(t,gt.currentTime,1+3*i,3400,"sine",.5,3300,.05)},smoke(i){if(!gt)return;let t=Ae(i,8,.6);We(t.node,gt.currentTime,2.5,"highpass",2500,.6,.05,.5)},beep(i,t=!1){if(!gt)return;let e=Ae(i,10,.6);Xe(e.node,gt.currentTime,.09,t?2600:2e3,"square",.25)},keypad(i,t){if(!gt)return;let e=Ae(i,4,.5);Xe(e.node,gt.currentTime,.08,900+t%5*180,"square",.2)},defuseTick(i){if(!gt)return;let t=Ae(i,4,.5);We(t.node,gt.currentTime,.04,"bandpass",3e3,3,.002,.5)},pickup(i){if(!gt)return;let t=Ae(i,3,.4);Xe(t.node,gt.currentTime,.05,1400,"square",.15),Xe(t.node,gt.currentTime+.06,.05,1e3,"square",.15)},buy(){if(!gt)return;let i=Ae(null,1,.3);Xe(i.node,gt.currentTime,.06,1500,"square",.2)},denied(){if(!gt)return;let i=Ae(null,1,.3);Xe(i.node,gt.currentTime,.15,220,"square",.25)},jingle(i){if(!gt)return;let t=Ae(null,1,.3),e=gt.currentTime;(i?[523,659,784,1046]:[392,349,311,262]).forEach((s,r)=>Xe(t.node,e+r*.12,.35,s,"triangle",.35))},radio(){if(!gt)return;let i=Ae(null,1,.25),t=gt.currentTime;We(i.node,t,.15,"bandpass",2e3,4,.005,.5),Xe(i.node,t+.15,.1,1300,"square",.15)}};var eo=Math.PI/180,Jv=1,no=class{constructor(t,e,n,s){this.id=Jv++,this.game=t,this.name=e,this.team=n,this.isBot=s,this.pos=new A,this.vel=new A,this.yaw=0,this.pitch=0,this.punchP=0,this.punchY=0,this.sideDir=1,this.crouchAmt=0,this.onGround=!0,this.input={f:0,s:0,jump:!1,crouch:!1,walk:!1,fire:!1,alt:!1,use:!1,reload:!1},this.hp=100,this.armor=0,this.helmet=!1,this.money=800,this.kills=0,this.deaths=0,this.alive=!0,this.primary=null,this.secondary=null,this.nades={he:0,flash:0,smoke:0},this.hasBomb=!1,this.hasKit=!1,this.cur="knife",this.last="knife",this.nextFire=0,this.reloadEnd=0,this.switchEnd=0,this.spray=0,this.lastShot=-10,this.zoom=0,this.rezoomAt=0,this.rezoomLevel=0,this.burstLeft=0,this.burstNext=0,this.fireLatch=!1,this.altLatch=!1,this.jumpLatch=!1,this.blindUntil=0,this.blindStrength=0,this.stepAcc=0,this.deathTime=0,this.deathDir=1,this.planting=0,this.defusing=0,this.throwAt=0,this.pendingThrow=null,this.frozen=!1,this.lastHurt=-10,this.hurtFrom=null,this.model=null}height(){return 1.83-(1.83-1.17)*this.crouchAmt}eyeH(){return 1.64-(1.64-.98)*this.crouchAmt}eye(t=new A){return t.set(this.pos.x,this.pos.y+this.eyeH(),this.pos.z)}viewDir(t=new A,e=!0){let n=this.yaw+(e?this.punchY:0),s=this.pitch+(e?this.punchP:0);return t.set(-Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s))}curGun(){return this.cur==="primary"?this.primary:this.cur==="secondary"?this.secondary:null}curDef(){let t=this.curGun();return t?t.def:je[this.cur]||je.knife}curId(){let t=this.curGun();return t?t.id:je[this.cur]?this.cur:"knife"}hasSlot(t){return t==="primary"?!!this.primary:t==="secondary"?!!this.secondary:t==="knife"?!0:t==="c4"?this.hasBomb:this.nades[t]>0}speedMax(){let t=this.curDef();return(this.zoom&&t.zoomSpeed?t.zoomSpeed:t.speed||250)*.0254}resetLoadout(){this.primary=null,this.secondary=qa(this.team==="T"?"glock":"usp"),this.nades={he:0,flash:0,smoke:0},this.armor=0,this.helmet=!1,this.hasKit=!1,this.hasBomb=!1,this.cur="secondary",this.last="knife"}giveGun(t){let e=qa(t);return e.def.slot==="primary"?this.primary=e:this.secondary=e,this.select(e.def.slot,!0),e}select(t,e=!1){if(!this.alive||!this.hasSlot(t)||this.cur===t&&!e||this.planting||this.defusing)return;this.cur!==t&&(this.last=this.cur),this.cur=t;let n=this.curDef();this.switchEnd=this.game.now+(n.draw||.6),this.reloadEnd=0,this.zoom=0,this.rezoomAt=0,this.burstLeft=0,this.spray=0,this.pendingThrow=null,(!this.isBot||this.game.isNear(this.pos,10))&&jt.draw(this.isBot?this.pos:null),this.isBot||this.game.onPlayerWeaponChanged()}bestSlot(){return this.primary?"primary":this.secondary?"secondary":"knife"}cycleNade(){let t=["he","flash","smoke"],e=t.indexOf(this.cur);for(let n=1;n<=3;n++){let s=t[(e+n+3)%3];if(this.nades[s]>0){this.select(s);return}}}update(t){let e=this.game.now;if(!this.alive){this.vel.set(0,0,0);return}this.hasSlot(this.cur)||this.select(this.bestSlot(),!0),this.updateMovement(t),this.updateWeapon(e,t)}updateMovement(t){let e=this.input,n=this.frozen||this.planting>0||this.defusing>0,s=e.crouch?1:0;this.crouchAmt+=Math.sign(s-this.crouchAmt)*Math.min(Math.abs(s-this.crouchAmt),t/.18);let r=-Math.sin(this.yaw),o=-Math.cos(this.yaw),a=Math.cos(this.yaw),l=-Math.sin(this.yaw),c=r*e.f+a*e.s,h=o*e.f+l*e.s,d=Math.hypot(c,h),u=0;if(d>.001&&!n&&(c/=d,h/=d,u=this.speedMax(),this.crouchAmt>.5?u*=.34:e.walk&&(u*=.52)),this.onGround){let g=Math.hypot(this.vel.x,this.vel.z);if(g>1e-4){let m=Math.max(g,2.54),S=Math.max(0,g-m*4*t)/g;this.vel.x*=S,this.vel.z*=S}if(this.accelerate(c,h,u,5,t),e.jump&&!this.jumpLatch&&!n&&this.crouchAmt<.9){this.vel.y=6.8072,this.onGround=!1,this.jumpLatch=!0;let m=Math.hypot(this.vel.x,this.vel.z),S=this.speedMax()*1.1;m>S&&(this.vel.x*=S/m,this.vel.z*=S/m)}}else if(u>0){let g=this.vel.x*c+this.vel.z*h,m=Math.min(u,.762)-g;if(m>0){let S=Math.min(10*t*u,m);this.vel.x+=S*c,this.vel.z+=S*h}}e.jump||(this.jumpLatch=!1);let f=Math.max(1,Math.ceil(Math.hypot(this.vel.x,this.vel.z)*t/.15)),p=t/f;for(let g=0;g<f;g++)this.moveAxis(this.vel.x*p,0),this.moveAxis(0,this.vel.z*p);this.moveVertical(t);let x=Math.hypot(this.vel.x,this.vel.z);this.onGround&&x>150*.0254&&!e.walk&&this.crouchAmt<.5&&(this.stepAcc+=x*t,this.stepAcc>1.9&&(this.stepAcc=0,this.isBot?(this.game.isNear(this.pos,30)&&jt.step(this.pos,!1),this.game.emitNoise(this,12)):(jt.step(null,!0),this.game.emitNoise(this,12))))}accelerate(t,e,n,s,r){if(n<=0)return;let o=this.vel.x*t+this.vel.z*e,a=n-o;if(a<=0)return;let l=Math.min(s*r*n,a);this.vel.x+=l*t,this.vel.z+=l*e}blocked(t,e,n){let s=.4,r=this.onGround?.55:.05,o=Math.floor((t-s)/2),a=Math.floor((t+s)/2),l=Math.floor((e-s)/2),c=Math.floor((e+s)/2);for(let h=l;h<=c;h++)for(let d=o;d<=a;d++)if(bn(d,h)>n+r)return!0;return!1}groundH(t,e,n){let s=.4-.02,r=Math.floor((t-s)/2),o=Math.floor((t+s)/2),a=Math.floor((e-s)/2),l=Math.floor((e+s)/2),c=0;for(let h=a;h<=l;h++)for(let d=r;d<=o;d++){let u=bn(d,h);u<=n+.55+.01&&u>c&&(c=u)}return c}moveAxis(t,e){if(!t&&!e)return;let n=.4,s=this.pos.x+t,r=this.pos.z+e;if(!this.blocked(s,r,this.pos.y)){this.pos.x=s,this.pos.z=r;return}if(t){let o=t>0?Math.floor((s+n)/2)*2-n-1e-4:Math.ceil((s-n)/2)*2+n+1e-4,a=t>0?Math.max(this.pos.x,Math.min(s,o)):Math.min(this.pos.x,Math.max(s,o));this.blocked(a,this.pos.z,this.pos.y)||(this.pos.x=a),this.vel.x=0}else{let o=e>0?Math.floor((r+n)/2)*2-n-1e-4:Math.ceil((r-n)/2)*2+n+1e-4,a=e>0?Math.max(this.pos.z,Math.min(r,o)):Math.min(this.pos.z,Math.max(r,o));this.blocked(this.pos.x,a,this.pos.y)||(this.pos.z=a),this.vel.z=0}}moveVertical(t){let e=this.groundH(this.pos.x,this.pos.z,this.pos.y);if(this.onGround&&(e>this.pos.y?this.pos.y=e:e<this.pos.y-.02?(this.onGround=!1,this.vel.y=0):this.pos.y=e),!this.onGround){this.vel.y-=20.32*t,this.pos.y+=this.vel.y*t;let n=this.groundH(this.pos.x,this.pos.z,Math.max(this.pos.y,e-.55));this.pos.y<=n&&this.vel.y<=0&&(this.vel.y<-4&&(this.isBot?this.game.isNear(this.pos,15)&&jt.land(this.pos):jt.land(null)),this.pos.y=n,this.vel.y=0,this.onGround=!0)}}spreadNow(){let t=this.curDef(),e=Math.hypot(this.vel.x,this.vel.z),n=Math.min(1,e/(t.speed*.0254||6)),s=t.spread||0;return t.type==="sniper"?(this.zoom||(s+=t.noScope),s+=t.moveInacc*Math.min(1,n*1.5)):s+=t.moveInacc*(n>.35?n:n*.3),this.onGround||(s+=t.airInacc),this.crouchAmt>.5&&this.onGround&&(s*=.75),s+=Math.min(this.spray,t.sprayCap)*t.sprayInacc,this.cur==="secondary"&&this.secondary&&this.secondary.silenced&&(s*=.85),this.cur==="primary"&&this.primary&&this.primary.silenced&&(s*=.9),s}updateWeapon(t,e){let n=this.input,s=this.curDef(),r=this.curGun();if(t-this.lastShot>(s.cycle||.1)*1.2){let a=Math.min(1,e*9);this.punchP-=this.punchP*a,this.punchY-=this.punchY*a,this.spray=Math.max(0,this.spray-e*(s.type==="pistol"?14:22))}if(this.reloadEnd&&t>=this.reloadEnd&&r)if(s.shellReload)r.reserve>0&&r.mag<s.mag&&(r.mag++,r.reserve--,(!this.isBot||this.game.isNear(this.pos,10))&&jt.shell(this.isBot?this.pos:null)),r.reserve>0&&r.mag<s.mag&&!n.fire?this.reloadEnd=t+s.reload:this.reloadEnd=0;else{let a=Math.min(s.mag-r.mag,r.reserve);r.mag+=a,r.reserve-=a,this.reloadEnd=0}if(this.rezoomAt&&t>=this.rezoomAt&&(this.zoom=this.rezoomLevel,this.rezoomAt=0),this.pendingThrow&&t>=this.pendingThrow.at){let a=this.pendingThrow;if(this.pendingThrow=null,this.game.throwGrenade(this,a.type,a.strong),this.nades[a.type]--,this.nades[a.type]<=0){let l=["he","flash","smoke"].find(c=>this.nades[c]>0);l?this.select(l,!0):this.select(this.hasSlot(this.last)&&!["he","flash","smoke"].includes(this.last)?this.last:this.bestSlot(),!0)}}if(this.burstLeft>0&&t>=this.burstNext&&r&&r.mag>0&&(this.burstLeft--,this.burstNext=t+.055,this.shootGun(t,r,s,!0)),n.reload&&(this.startReload(),n.reload=!1),t<this.switchEnd){this.fireLatch=n.fire,this.altLatch=n.alt;return}if(n.alt&&!this.altLatch&&this.secondaryAction(t,s,r),this.altLatch=n.alt,s.type==="c4"){this.fireLatch=n.fire;return}if(n.fire){if(s.type==="knife")t>=this.nextFire&&this.knifeAttack(t,!1);else if(s.type==="grenade")!this.fireLatch&&!this.pendingThrow&&this.startThrow(t,!0);else if(r){let a=!this.fireLatch;s.shellReload&&this.reloadEnd&&r.mag>0&&(this.reloadEnd=0),t>=this.nextFire&&!this.reloadEnd&&(s.auto||a)&&(r.mag<=0?(a&&(jt.click(this.isBot?this.pos:null),this.nextFire=t+.25),r.reserve>0&&this.startReload()):r.burstMode&&s.burst?(this.burstLeft=2,this.burstNext=t+.055,this.shootGun(t,r,s,!1),this.nextFire=t+(s.id==="glock"?.5:.45)):this.shootGun(t,r,s,!1))}}this.fireLatch=n.fire,r&&r.mag===0&&r.reserve>0&&!this.reloadEnd&&t>=this.nextFire&&this.startReload()}secondaryAction(t,e,n){if(e.type==="knife"){t>=this.nextFire&&this.knifeAttack(t,!0);return}if(e.type==="grenade"){this.pendingThrow||this.startThrow(t,!1);return}n&&(e.zoom?(this.zoom=(this.zoom+1)%(e.zoom.length+1),this.rezoomAt=0,this.isBot||jt.zoom(),this.nextFire=Math.max(this.nextFire,t+.15)):e.silencer?(n.silenced=!n.silenced,this.switchEnd=t+2,this.reloadEnd=0,this.isBot||this.game.onPlayerWeaponChanged(n.silenced?"Schalld\xE4mpfer aufgesetzt":"Schalld\xE4mpfer abgenommen")):e.burst&&(n.burstMode=!n.burstMode,this.isBot||this.game.hud.notice(n.burstMode?"Feuersto\xDF-Modus":e.id==="glock"?"Halbautomatik":"Vollautomatik")))}startReload(){let t=this.curGun();!t||this.reloadEnd||t.mag>=t.def.mag||t.reserve<=0||this.game.now<this.switchEnd||(this.reloadEnd=this.game.now+t.def.reload,this.zoom&&(this.zoom=0,this.rezoomAt=0),this.burstLeft=0,(!this.isBot||this.game.isNear(this.pos,12))&&jt.reload(this.isBot?this.pos:null,t.def.reload))}shootGun(t,e,n,s){e.mag--,s||(this.nextFire=t+n.cycle),this.lastShot=t;let r=this.spreadNow(),o=this.eye(),a=this.viewDir(),l=new A(Math.cos(this.yaw+this.punchY),0,-Math.sin(this.yaw+this.punchY)),c=new A().crossVectors(l,a).normalize(),h=e.silenced||n.alwaysSilenced,d=n.dmg;h&&n.id==="usp"&&(d=30),h&&n.id==="m4a1"&&(d=32);for(let p=0;p<n.pellets;p++){let x=Math.random()*Math.PI*2,g=r*Math.sqrt(Math.random())*(n.pellets>1||Math.random()<.5?1:.6),m=a.clone().addScaledVector(l,Math.cos(x)*g).addScaledVector(c,Math.sin(x)*g).normalize();this.game.fireBullet(this,o,m,n,d,p===0)}let u=n.recoil,f=u[0]+u[1]*Math.min(this.spray,12);this.punchP=Math.min(u[2]*eo,this.punchP+f*eo*(this.crouchAmt>.5?.8:1)),(this.spray>2||n.type==="pistol")&&(this.punchY+=this.sideDir*u[3]*(.5+Math.random()*.8)*eo,this.punchY=Math.max(-u[4]*eo,Math.min(u[4]*eo,this.punchY)),Math.random()<.18&&(this.sideDir*=-1)),this.spray++,n.bolt&&this.zoom&&(this.rezoomLevel=this.zoom,this.zoom=0,this.rezoomAt=t+n.cycle*.85),this.game.onShot(this,n,h)}knifeAttack(t,e){this.nextFire=t+(e?1.1:.4);let n=this.eye(),s=this.viewDir(),r=this.game.meleeTrace(this,n,s,e?1.3:1.6,e?65:this.spray===0?20:15);this.spray=e?0:1,this.lastShot=t,(!this.isBot||this.game.isNear(this.pos,10))&&jt.knife(this.isBot?this.pos:null,r),this.isBot||this.game.viewmodel.knife()}startThrow(t,e){this.pendingThrow={type:this.cur,at:t+.25,strong:e},this.throwAt=t+.25,(!this.isBot||this.game.isNear(this.pos,8))&&jt.pin(this.isBot?this.pos:null)}};var Td=new A,Jh=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},En=(i,t)=>i+Math.random()*(t-i),Za=class{constructor(t,e,n){this.e=t,this.g=e,this.setSkill(n),this.reset()}setSkill(t){this.sk=jr[t]||jr.normal}reset(){this.path=null,this.pathIdx=0,this.pathGoal=null,this.repathAt=0,this.waypoints=[],this.hold=null,this.holdReached=!1,this.target=null,this.reactAt=0,this.spotTime=0,this.lastSeen=null,this.lastSeenTime=-10,this.aimErr=new A,this.aimHead=!1,this.strafeDir=1,this.strafeUntil=0,this.crouchUntil=0,this.pauseUntil=0,this.burstLen=3,this.semiToggle=!1,this.thinkAt=0,this.lookAt=null,this.lookUntil=0,this.heard=null,this.stuckCheck=0,this.stuckPos=new A,this.unstickUntil=0,this.throwPlan=null,this.startDelay=0,this.role=null,this.site=null,this.glanceAt=0,this.glanceYaw=0,this.moveDir=null}plan(t){this.reset(),Object.assign(this,t)}onDamaged(t){!t||this.target||(this.lookAt=t.eye(new A),this.lookUntil=this.g.now+1.5,this.lastSeen=t.pos.clone(),this.lastSeenTime=this.g.now-1)}hear(t){this.target||(this.heard={pos:t.clone(),t:this.g.now},Math.random()<.8&&(this.lookAt=new A(t.x,t.y+1.4,t.z),this.lookUntil=this.g.now+En(1,2.2)))}update(t){let e=this.e,n=this.g,s=n.now,r=e.input;if(!e.alive)return;r.fire=!1,r.alt=!1,r.use=!1,r.jump=!1,r.walk=!1,s>=this.thinkAt&&(this.think(),this.thinkAt=s+En(.08,.16));let o=s<e.blindUntil&&e.blindStrength>.4,a=null,l=!0;if(this.target&&this.target.alive&&this.targetVisible&&!o){let c=this.target,h=e.pos.distanceTo(c.pos),d=c.height();a=new A(c.pos.x,c.pos.y+(this.aimHead?d-.14:d*.62),c.pos.z);let u=Math.exp(-(s-this.spotTime)/.7);a.addScaledVector(this.aimErr,h*(.25+u)),a.addScaledVector(c.vel,.05);let f=e.curDef();e.cur!=="primary"&&e.cur!=="secondary"&&e.cur!=="knife"&&e.select(e.bestSlot());let p=e.curGun();e.cur==="primary"&&p&&p.mag===0&&p.reserve===0&&e.secondary||e.cur==="primary"&&p&&p.mag===0&&h<12&&e.secondary&&e.secondary.mag>0&&Math.random()<.5?e.select("secondary"):e.cur==="knife"&&e.bestSlot()!=="knife"&&e.select(e.bestSlot()),f.zoom&&f.type==="sniper"&&e.zoom===0&&!e.rezoomAt&&h>6&&s>=e.switchEnd&&(r.alt=!0);let x=this.angleTo(a),g=Math.max(.012,Math.atan2(.28,h))*(f.type==="shotgun"?2.5:1.3);if(s>=this.reactAt&&s>=e.switchEnd&&x<g)if(f.type==="knife")h<1.8&&(r.fire=!0);else if(f.auto)s>=this.pauseUntil&&(e.spray<this.burstLen?r.fire=!0:(this.pauseUntil=s+(h>22?En(.3,.5):h>10?En(.18,.3):.05),this.burstLen=h>22?Math.round(En(2,4)):h>10?Math.round(En(4,8)):30));else{this.semiToggle=!this.semiToggle;let S=f.type==="sniper"?Math.hypot(e.vel.x,e.vel.z)<1.2:!0;r.fire=this.semiToggle&&S&&(f.type!=="pistol"||h<12||e.spray<2||s-e.lastShot>.3)}r.f=0,r.s=0,l=!1,f.type==="knife"||f.type==="shotgun"&&h>7?(this.moveToward(c.pos),l=!0):f.type==="sniper"||(f.type==="rifle"||f.type==="mg")&&h>18&&this.sk!==jr.leicht?h>25&&s<this.crouchUntil?r.crouch=!0:h>25&&Math.random()<.01&&(this.crouchUntil=s+En(1,3)):(s>this.strafeUntil&&(this.strafeDir=Math.random()<.5?-1:1,this.strafeUntil=s+En(.3,.8)),r.s=this.strafeDir,this.sk===jr.leicht&&(r.f=.5),r.crouch=!1)}else{r.crouch=!1,this.throwPlan?a=this.updateThrow():s<this.lookUntil&&this.lookAt&&(a=this.lookAt);let c=e.curGun();c&&c.mag<c.def.mag*.4&&c.reserve>0&&!e.reloadEnd&&s-this.lastSeenTime>2&&(r.reload=!0),e.cur==="knife"&&e.bestSlot()!=="knife"&&!this.throwPlan&&e.select(e.bestSlot()),this.objective(t),a||(a=this.idleLook())}o&&(r.f=Math.sin(s*3)>0?-.5:.3,r.s=Math.sin(s*2)>0?1:-1,r.fire=this.target&&Math.random()<.1),a&&this.turnTo(a,t),l&&this.avoidTeammates()}angleTo(t){let e=this.e,n=e.eye(Td),s=t.x-n.x,r=t.y-n.y,o=t.z-n.z,a=Math.atan2(-s,-o),l=Math.atan2(r,Math.hypot(s,o)),c=Jh(a-(e.yaw+e.punchY)),h=l-(e.pitch+e.punchP);return Math.hypot(c,h)}turnTo(t,e){let n=this.e,s=n.eye(Td),r=t.x-s.x,o=t.y-s.y,a=t.z-s.z,l=Math.atan2(-r,-a),c=Math.atan2(o,Math.hypot(r,a));l-=n.punchY*this.sk.comp,c-=n.punchP*this.sk.comp;let h=Jh(l-n.yaw),d=c-n.pitch,u=Math.min(1,e*this.sk.turn),f=e*14;n.yaw=Jh(n.yaw+Math.max(-f,Math.min(f,h*u))),n.pitch=Math.max(-1.45,Math.min(1.45,n.pitch+Math.max(-f,Math.min(f,d*u))))}idleLook(){let t=this.e,e=this.g.now;if(this.hold&&this.holdReached){let n=this.hold.look;e>this.glanceAt&&(this.glanceYaw=En(-.5,.5),this.glanceAt=e+En(1.5,4));let s=new A(n.x,1.5,n.z),r=t.eye(new A),o=s.sub(r);return o.y=0,o.applyAxisAngle(new A(0,1,0),this.glanceYaw*.6),r.add(o).setY(1.5+t.pos.y*.5)}if(this.path&&this.pathIdx<this.path.length){let n=this.path[Math.min(this.pathIdx+1,this.path.length-1)],s=this.path[this.pathIdx],r=Math.hypot(s.x-t.pos.x,s.z-t.pos.z)<3?n:s;return new A(r.x,t.pos.y+1.55,r.z)}return null}think(){let t=this.e,e=this.g,n=e.now,s=null,r=1/0;for(let o of e.entities){if(!o.alive||o.team===t.team||!e.canSee(t,o,this.sk.fov))continue;let a=t.pos.distanceTo(o.pos);a<r&&(s=o,r=a)}if(s){if(e.spotted.set(s.id,n),(s!==this.target||!this.targetVisible)&&(s!==this.target||n-this.lastSeenTime>1.2)){this.reactAt=n+this.sk.reaction*En(.75,1.35)+Math.min(.3,r/150),this.spotTime=n,this.aimHead=Math.random()<this.sk.head;let o=this.sk.error;this.aimErr.set(En(-o,o),En(-o*.6,o*.6),En(-o,o)),this.burstLen=r>22?3:r>10?6:30}this.target=s,this.targetVisible=!0,this.lastSeen=s.pos.clone(),this.lastSeenTime=n,this.throwPlan=null}else if(this.targetVisible=!1,this.target&&(!this.target.alive||n-this.lastSeenTime>2.5)&&(this.target=null),this.target&&this.lastSeen&&n-this.lastSeenTime<.6&&(this.lookAt=this.lastSeen.clone().setY(this.lastSeen.y+1.5),this.lookUntil=n+1.5),!this.throwPlan&&this.lastSeen&&n-this.lastSeenTime>.8&&n-this.lastSeenTime<4&&Math.random()<.08){let o=t.pos.distanceTo(this.lastSeen),a=t.nades.he>0?"he":t.nades.flash>0&&o>8?"flash":null;a&&o>6&&o<28&&(this.throwPlan={type:a,target:this.lastSeen.clone(),until:n+2.5})}if(n>this.stuckCheck){let o=Math.hypot(t.pos.x-this.stuckPos.x,t.pos.z-this.stuckPos.z);this.wantsMove&&o<.35&&!t.frozen&&(this.unstickUntil=n+.6,this.strafeDir=Math.random()<.5?-1:1,this.path=null,Math.random()<.5&&(t.input.jump=!0)),this.stuckPos.copy(t.pos),this.stuckCheck=n+1}}updateThrow(){let t=this.e,e=this.g.now,n=this.throwPlan;if(e>n.until||t.nades[n.type]<=0)return this.throwPlan=null,null;if(t.cur!==n.type)return t.select(n.type),n.target;let s=t.eye(new A),r=n.target.x-s.x,o=n.target.z-s.z,a=Math.hypot(r,o),l=18,h=.5*Math.asin(Math.min(1,a*11/(l*l)))+.05,d=new A(n.target.x,s.y+Math.tan(h)*a,n.target.z);return e>=t.switchEnd&&this.angleTo(d)<.05&&!t.pendingThrow&&(t.input.fire=!0,this.throwPlan=null),d}objective(){let t=this.e,e=this.g,n=e.now,s=t.input;if(this.wantsMove=!1,t.frozen||n<this.startDelay){s.f=0,s.s=0;return}let r=e.bomb,o=null,a=.5;if(t.team==="T")if(r.state==="planted")(!this.hold||this.hold.site!==r.site)&&this.pickHold(Zh[r.site],r.site),o=this.hold.pos;else if(t.hasBomb){let c=xs[this.site||"A"];if(this.waypoints.length)o=this.waypoints[0];else if(o=c.plant,Math.hypot(t.pos.x-c.plant.x,t.pos.z-c.plant.z)<1.2&&Qr(t.pos.x,t.pos.z)){s.f=0,s.s=0,s.use=!0,s.crouch=!0;return}}else r.state==="dropped"&&e.bombFetcher===t?(o=r.pos,a=.2):this.waypoints.length?o=this.waypoints[0]:(this.hold||this.pickHold(Zh[this.site||"A"],this.site),o=this.hold.pos);else if(r.state==="planted"){let c=Math.hypot(t.pos.x-r.pos.x,t.pos.z-r.pos.z);if(e.defuserBot===t||!e.defuserBot){if(e.defuserBot=t,o=r.pos,a=.4,c<1.1){s.f=0,s.s=0,s.use=!0,s.crouch=!0;return}}else(!this.hold||this.hold.site!==r.site)&&this.pickHold($r[r.site],r.site),o=this.hold.pos}else r.state==="dropped"&&this.heardBombSite?o=r.pos:(this.hold||this.pickHold($r[this.site||"A"],this.site),o=this.hold.pos);if(t.team==="T"&&r.state!=="planted"&&e.roundTimeLeft()<35&&this.waypoints.length>1&&(this.waypoints=this.waypoints.slice(-1)),!o){s.f=0,s.s=0;return}let l=Math.hypot(t.pos.x-o.x,t.pos.z-o.z);if(this.waypoints.length&&o===this.waypoints[0]&&l<2.2){this.waypoints.shift(),this.path=null;return}if(this.hold&&o===this.hold.pos&&(l<.6&&(this.holdReached=!0),this.holdReached&&l<1.5)){s.f=0,s.s=0,s.walk=!0;return}if(l<a){s.f=0,s.s=0;return}this.wantsMove=!0,this.navigate(o)}pickHold(t,e){let n=this.g.entities.filter(a=>a!==this.e&&a.isBot&&a.alive&&a.team===this.e.team&&a.brain.hold),s=new Set(n.map(a=>a.brain.hold.pos)),r=t.filter(a=>!s.has(a[0]));r.length||(r=t);let o=r[Math.floor(Math.random()*r.length)];this.hold={pos:o[0],look:o[1],site:e},this.holdReached=!1,this.path=null}navigate(t){let e=this.e,n=this.g.now;(!this.path||!this.pathGoal||Math.hypot(this.pathGoal.x-t.x,this.pathGoal.z-t.z)>.5||n>this.repathAt)&&(this.path=_d(e.pos.x,e.pos.z,t.x,t.z)||[t],this.pathIdx=0,this.pathGoal={x:t.x,z:t.z},this.repathAt=n+4);let s=this.path[this.pathIdx];for(;s&&Math.hypot(s.x-e.pos.x,s.z-e.pos.z)<.7&&this.pathIdx<this.path.length-1;)s=this.path[++this.pathIdx];s&&this.moveToward(s)}moveToward(t){let e=this.e,n=e.input,s=t.x-e.pos.x,r=t.z-e.pos.z,o=Math.hypot(s,r)||1;if(s/=o,r/=o,this.g.now<this.unstickUntil){let d=s;s=s*.3-r*this.strafeDir,r=r*.3+d*this.strafeDir}this.moveDir={x:s,z:r};let a=-Math.sin(e.yaw),l=-Math.cos(e.yaw),c=Math.cos(e.yaw),h=-Math.sin(e.yaw);n.f=s*a+r*l,n.s=s*c+r*h}avoidTeammates(){let t=this.e,e=t.input;for(let n of this.g.entities){if(n===t||!n.alive)continue;let s=t.pos.x-n.pos.x,r=t.pos.z-n.pos.z,o=Math.hypot(s,r);if(o<1.1&&o>.001){let a=-Math.sin(t.yaw),l=-Math.cos(t.yaw),c=Math.cos(t.yaw),h=-Math.sin(t.yaw),d=(1.1-o)*1.5;e.f+=(s/o*a+r/o*l)*d,e.s+=(s/o*c+r/o*h)*d}}}};function Ki(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Me,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ad(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=Ad(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Ad(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ue(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Rd(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let S=0,_=a.length;S<_;S++){let y=a[S],E=i.attributes[y];l[y]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let b=i.morphAttributes[y];b&&(c[y]||(c[y]=[]),b.forEach((w,T)=>{let v=new w.array.constructor(w.count*w.itemSize);c[y][T]=new w.constructor(v,w.itemSize,w.normalized)}))}let f=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),g=f*x;for(let S=0;S<r;S++){let _=n?n.getX(S):S,y="";for(let E=0,b=a.length;E<b;E++){let w=a[E],T=i.getAttribute(w),v=T.itemSize;for(let M=0;M<v;M++)y+=`${~~(T[d[M]](_)*x+g)},`}if(y in e)h.push(e[y]);else{for(let E=0,b=a.length;E<b;E++){let w=a[E],T=i.getAttribute(w),v=i.morphAttributes[w],M=T.itemSize,C=l[w],L=c[w];for(let P=0;P<M;P++){let N=d[P],H=u[P];if(C[H](o,T[N](_)),v)for(let B=0,Y=v.length;B<Y;B++)L[B][H](o,v[B][N](_))}}e[y]=o,h.push(o),o++}}let m=i.clone();for(let S in i.attributes){let _=l[S];if(m.setAttribute(S,new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),S in c)for(let y=0;y<c[S].length;y++){let E=c[S][y];m.morphAttributes[S][y]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return m.setIndex(h),m}var io=new A;function Hn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;io.copy(t),io[n]=0,io.normalize();let c=.5*o/(o+a),h=1-io.angleTo(i)/l;return Math.sign(io[e])===1?h*c:a/(o+a)+c+c*(1-h)}var wn=class extends de{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,p=new A,x=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),u[m+0]=Hn(p,l,"z","y",r,n),u[m+1]=1-Hn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),u[m+0]=1-Hn(p,l,"z","y",r,n),u[m+1]=1-Hn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),u[m+0]=1-Hn(p,l,"x","z",r,t),u[m+1]=Hn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),u[m+0]=1-Hn(p,l,"x","z",r,t),u[m+1]=1-Hn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),u[m+0]=1-Hn(p,l,"x","y",r,t),u[m+1]=1-Hn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),u[m+0]=Hn(p,l,"x","y",r,t),u[m+1]=1-Hn(p,l,"y","x",r,e);break}}};function we(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Qv(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=(s%e+e)%e,c=(r%e+e)%e,h=(l+1)%e,d=(c+1)%e,u=o*o*(3-2*o),f=a*a*(3-2*a),p=we(l,c,n),x=we(h,c,n),g=we(l,d,n),m=we(h,d,n);return p+(x-p)*u+(g-p)*f+(p-x-g+m)*u*f}function Ht(i,t,e,n,s,r=.5){let o=0,a=1,l=0,c=e;for(let h=0;h<n;h++)o+=a*Qv(i*c,t*c,c,s+h*31),l+=a,a*=r,c*=2;return o/l}function $h(i,t,e,n,s){let r=i*e,o=t*e,a=Math.floor(r),l=Math.floor(o),c=9,h=9,d=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let p=a+f,x=l+u,g=(p%e+e)%e,m=(x%e+e)%e,S=p+.15+.7*we(g,m,n),_=x+.15+.7*we(g,m,n+7),y=Math.hypot(S-r,_-o);y<c?(h=c,c=y,d=m*e+g):y<h&&(h=y)}return s.f1=c,s.f2=h,s.id=d,s}var ys=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Dn=(i,t,e)=>i+(t-i)*e,Si=i=>i<0?0:i>1?1:i,ke=class{constructor(t,e=t){this.w=t,this.h=e,this.col=new Float32Array(t*e*3),this.hgt=new Float32Array(t*e)}each(t){let{w:e,h:n}=this;for(let s=0;s<n;s++)for(let r=0;r<e;r++)t(r,s,r/e,s/n,s*e+r)}set(t,e,n,s,r){this.col[t*3]=e,this.col[t*3+1]=n,this.col[t*3+2]=s,r!==void 0&&(this.hgt[t]=r)}scratch(t,e,n,s,r,o){let a=t,l=e,c=we(t|0,e|0,o)*Math.PI*2;for(let h=0;h<n;h++){c+=(we(h,o,3)-.5)*.9,a+=Math.cos(c),l+=Math.sin(c);let d=(Math.round(a)%this.w+this.w)%this.w,f=(Math.round(l)%this.h+this.h)%this.h*this.w+d;this.hgt[f]-=s;for(let p=0;p<3;p++)this.col[f*3+p]*=r}}colorCanvas(){let t=document.createElement("canvas");t.width=this.w,t.height=this.h;let e=t.getContext("2d"),n=e.createImageData(this.w,this.h),s=n.data;for(let r=0,o=this.w*this.h;r<o;r++)s[r*4]=Si(this.col[r*3])*255,s[r*4+1]=Si(this.col[r*3+1])*255,s[r*4+2]=Si(this.col[r*3+2])*255,s[r*4+3]=255;return e.putImageData(n,0,0),t}normalCanvas(t){let{w:e,h:n}=this,s=this.hgt,r=document.createElement("canvas");r.width=e,r.height=n;let o=r.getContext("2d"),a=o.createImageData(e,n),l=a.data;for(let c=0;c<n;c++)for(let h=0;h<e;h++){let d=(h-1+e)%e,u=(h+1)%e,f=(c-1+n)%n,p=(c+1)%n,x=(s[c*e+u]-s[c*e+d])*t,g=(s[p*e+h]-s[f*e+h])*t,m=-x,S=g,_=1,y=Math.hypot(m,S,_),E=(c*e+h)*4;l[E]=(m/y*.5+.5)*255,l[E+1]=(S/y*.5+.5)*255,l[E+2]=(_/y*.5+.5)*255,l[E+3]=255}return o.putImageData(a,0,0),r}textures(t,e){let n=this.colorCanvas();e&&e(n.getContext("2d"),this.w,this.h);let s=new Ge(n);s.colorSpace=ye;let r=new Ge(this.normalCanvas(t));for(let o of[s,r])o.wrapS=o.wrapT=Mn,o.anisotropy=oo,o.generateMipmaps=!0;return{map:s,normalMap:r}}},oo=8;function Cd(i){oo=i}var Qh=new Map;function pe(i,t){return Qh.has(i)||Qh.set(i,t()),Qh.get(i)}var ur=(i=0)=>pe("plaster"+i,()=>{let e=new ke(1024),n=[[.86,.73,.55],[.84,.76,.62],[.8,.66,.5],[.88,.8,.68]],s=n[i%n.length],r=10+i*100;e.each((o,a,l,c,h)=>{let d=Ht(l,c,4,5,r),u=Ht(l,c,48,3,r+1),f=Ht(l,c,6,4,r+2),p=Ht(l,c,3,5,r+3,.55),x=(.84+.26*d)*(.94+.12*u);f>.6&&(x*=1-(f-.6)*.9);let g=s[0]*x,m=s[1]*x,S=s[2]*x,_=.62+.1*u+.08*d,y=.66;if(p>y-.015){let E=l*8,b=Math.floor(c*20),w=c*20,T=b%2?.5:0,v=E+T,M=v-Math.floor(v),C=w-b,L=M<.05||M>.95||C<.09||C>.91,P=we(Math.floor(v)%8,b%20,r+4),N=ys(y-.015,y+.01,p),H,B,Y,k;if(L)H=.7,B=.65,Y=.56,k=.2;else{let it=.85+.25*P+.1*u;H=.7*it,B=.5*it,Y=.36*it,k=.33+.05*u}let j=p<y+.004?.75:1;g=Dn(g,H*j,N),m=Dn(m,B*j,N),S=Dn(S,Y*j,N),_=Dn(_,k,N)}e.set(h,g,m,S,_)});for(let o=0;o<9;o++)e.scratch(we(o,1,r)*1024,we(o,2,r)*1024,60+we(o,3,r)*200,.12,.72,r+o);return e.textures(2.2)}),tu=()=>pe("stone",()=>{let t=new ke(512);return t.each((e,n,s,r,o)=>{let a=Math.floor(r*2),l=a%2?.125:0,c=(s+l)*4,h=Math.floor(c)%4,d=c-Math.floor(c),u=r*2-a,f=Math.min(d,1-d,u*.5,(1-u)*.5),p=we(h,a,41),x=Ht(s,r,16,4,42),g=Ht(s,r,64,2,43),m=.82+.2*p+.12*x,S=.78*m,_=.69*m,y=.56*m,E=.5+.35*ys(0,.035,f)+.08*x+.04*g;f<.012&&(S*=.55,_*=.52,y*=.5,E=.1),t.set(o,S,_,y,E)}),t.textures(3)}),eu=()=>pe("sand",()=>{let t=new ke(1024),e={};return t.each((n,s,r,o,a)=>{let l=Ht(r,o,4,5,60),c=Ht(r,o,64,3,61),h=Ht(r,o,12,3,62),d=Math.sin((o*22+r*4+l*3)*Math.PI*2)*.5+.5,u=.86+.2*l+.1*c,f=.86*u,p=.72*u,x=.52*u;if(h>.6){let S=(h-.6)*1.5;f*=1-S*.35,p*=1-S*.38,x*=1-S*.4}let g=.4+.06*d*(1-h)+.08*c;$h(r,o,40,63,e);let m=.12+.12*we(e.id,1,64);if(e.f1<m&&we(e.id,2,64)>.55){let S=1-e.f1/m,_=.55+.35*we(e.id,3,64);f=Dn(f,_*.95,.85),p=Dn(p,_*.9,.85),x=Dn(x,_*.82,.85),g+=.35*Math.sqrt(S)}t.set(a,f,p,x,g)}),t.textures(3.5)}),nu=()=>pe("cobbles",()=>{let t=new ke(1024),e={};return t.each((n,s,r,o,a)=>{$h(r,o,12,70,e);let l=e.f2-e.f1,c=we(e.id,5,71),h=Ht(r,o,24,4,72),d=Ht(r,o,96,2,73),u,f,p,x;if(l<.07){let g=Ht(r,o,40,2,74);u=.62+.1*g,f=.52+.1*g,p=.38+.08*g,x=.15+.1*ys(0,.07,l)}else{let g=.78+.28*c+.12*h,m=we(e.id,6,71);u=(.7+m*.1)*g,f=(.64+m*.05)*g,p=(.56-m*.06)*g,x=.35+.5*ys(.07,.3,l)+.08*h+.04*d;let S=ys(.25,.5,l);u*=.94+.1*S,f*=.94+.1*S,p*=.94+.1*S}t.set(a,u,f,p,x)}),t.textures(4)}),iu=()=>pe("flag",()=>{let t=new ke(512);t.each((e,n,s,r,o)=>{let a=s*3,l=r*3,c=Math.floor(a),h=Math.floor(l),d=a-c,u=l-h,f=Math.min(d,1-d,u,1-u),p=we(c,h,80),x=Ht(s,r,12,4,81),g=Ht(s,r,64,2,82),m=.8+.22*p+.12*x,S=.8*m,_=.74*m,y=.64*m,E=.5+.3*ys(0,.04,f)+.06*x+.04*g;f<.012&&(S*=.5,_*=.48,y*=.45,E=.1),t.set(o,S,_,y,E)});for(let e=0;e<6;e++)t.scratch(we(e,9,83)*512,we(e,8,83)*512,80,.15,.75,84+e);return t.textures(3)}),su=()=>pe("concrete",()=>{let t=new ke(512),e={};return t.each((n,s,r,o,a)=>{let l=Ht(r,o,6,5,90),c=Ht(r,o,64,2,91),h=Ht(r*.5+.1,o,4,4,92),d=.78+.18*l+.08*c;h>.6&&(d*=1-(h-.6)*.8);let u=.5+.08*c;$h(r,o,60,93,e),e.f1<.08&&we(e.id,1,94)>.6&&(u-=.25,d*=.8),t.set(a,.62*d,.6*d,.56*d,u)}),t.textures(2)}),so=(i=0)=>pe("crate"+i,()=>{let e=new ke(512),n=[[.66,.48,.29],[.58,.47,.33],[.7,.56,.36]][i%3];return e.each((s,r,o,a,l)=>{let h=o<.1||o>.9||a<.1||a>.9,d=Math.abs(o-a)<.07&&!h,u,f,p,x;h?(u=o<.1||o>1-.1?Math.floor(o*10)+20:Math.floor(a*10)+40,f=o<.1||o>1-.1?o:a,p=o<.1||o>1-.1?a:o,x=1):d?(u=99,f=o-a,p=o+a,x=2):(u=Math.floor(a*6),f=a,p=o,x=3);let g=we(u,1,100+i),m=Ht(p*.5,f*6+g*3,6,4,101+x)*.6+.4*Math.sin((f*60+Ht(p,f,8,3,102)*6)*Math.PI)*.5,S=.8+.25*g+.25*m,_=n[0]*S,y=n[1]*S,E=n[2]*S,b=.55+.1*m;(h||d)&&(b+=.25);let w=a*6-Math.floor(a*6);!h&&!d&&(w<.03||w>.97)&&(_*=.4,y*=.38,E*=.35,b=.2),Math.min(Math.abs(o-.1),Math.abs(o-1+.1),Math.abs(a-.1),Math.abs(a-1+.1))<.006&&(_*=.5,y*=.48,E*=.45,b-=.2);let v=Math.min(o,1-o),M=Math.min(a,1-a);if(v+M<.13){let C=.33+.12*Ht(o,a,32,2,103);_=C,y=C*.97,E=C*.95,b=.95,Math.hypot(v-.035,M-.035)<.012&&(_=y=E=.55,b=1.1)}h&&we(Math.floor(o*40),Math.floor(a*40),104)>.985&&(_=y=E=.25,b=.95),e.set(l,_,y,E,b)}),e.textures(3,(s,r,o)=>{s.save(),s.globalAlpha=.55,s.fillStyle="#2a1c10",s.font=`bold ${r*.09}px Impact, Arial Black, sans-serif`,s.textAlign="center",s.fillText(["HANDLE WITH CARE","NR. 47-2B","\u25B2 OBEN \u25B2"][i%3],r/2,o*.38),s.restore()})}),ru=()=>pe("doorwood",()=>{let t=new ke(512);return t.each((e,n,s,r,o)=>{let a=Math.floor(s*7),l=s*7-a,c=we(a,3,110),h=Ht(s*7,r*.6,4,4,111),d=.75+.3*c+.25*h,u=.55*d,f=.38*d,p=.22*d,x=Ht(s,r,5,5,112),g=.5+.08*h;if(x+.12*(Ht(s,r,24,2,114)-.5)<.66){let S=.9+.15*Ht(s,r,30,2,113);u=.2*S,f=.38*S,p=.42*S,g+=.08}else u=u*.6+.12,f=f*.6+.1,p=p*.6+.09;(l<.04||l>.96)&&(u*=.35,f*=.35,p*=.35,g=.15),(r>.12&&r<.2||r>.8&&r<.88)&&(g+=.2,u*=.9,f*=.9,p*=.9),t.set(o,u,f,p,g)}),t.textures(3)}),dr=i=>pe("metal"+i,()=>{let e=new ke(256),n=new zt(i);e.each((s,r,o,a,l)=>{let c=Ht(o,a,8,4,120),h=Ht(o,a,6,5,121),d=Ht(o*.2,a*3,8,3,122),u=n.r*(.9+.15*c),f=n.g*(.9+.15*c),p=n.b*(.9+.15*c),x=.5+.03*c;if(h>.62){let g=ys(.62,.72,h);u=Dn(u,.45+.1*c,g),f=Dn(f,.25,g),p=Dn(p,.12,g),x-=.08*g}d>.7&&(u=Dn(u,.5,.5),f=Dn(f,.5,.5),p=Dn(p,.5,.5)),e.set(l,u,f,p,x)});for(let s=0;s<20;s++)e.scratch(we(s,4,123)*256,we(s,5,123)*256,30,.1,1.3,124+s);return e.textures(2)}),Ka=(i,t)=>pe("awn"+i+t,()=>{let n=new ke(256),s=new zt(i),r=new zt(t);return n.each((o,a,l,c,h)=>{let d=Math.floor(l*8)%2?s:r,u=.92+.08*((o+a)%2)+.08*Ht(l,c,32,2,130),f=.85+.15*Ht(l,c,4,4,131);n.set(h,d.r*u*f,d.g*u*f,d.b*u*f,.5+.05*((o+a)%2))}),n.textures(1.5)}),ou=()=>pe("burlap",()=>{let t=new ke(256);return t.each((e,n,s,r,o)=>{let a=Math.sin(s*Math.PI*128)*Math.sin(r*Math.PI*128),l=Ht(s,r,8,4,140),c=.8+.12*a+.2*l;t.set(o,.66*c,.58*c,.42*c,.5+.15*a)}),t.textures(2.5)}),au=()=>pe("bark",()=>{let t=new ke(256);return t.each((e,n,s,r,o)=>{let a=Math.abs(Math.sin(r*Math.PI*16+Ht(s,r,8,2,150)*2)),l=Ht(s,r,16,3,151),c=.6+.3*a+.2*l;t.set(o,.45*c,.36*c,.25*c,a*.6+l*.2)}),t.textures(4)}),Pd=()=>pe("palm",()=>{let i=document.createElement("canvas");i.width=512,i.height=128;let t=i.getContext("2d");t.clearRect(0,0,512,128),t.strokeStyle="#5d6a2e",t.lineWidth=5,t.beginPath(),t.moveTo(0,64),t.quadraticCurveTo(256,58,512,64),t.stroke();for(let n=4;n<500;n+=7){let s=58*Math.sin(n/512*Math.PI)+6;for(let r of[-1,1]){let o=70+Math.random()*25,a=26+Math.random()*14;t.strokeStyle=`hsl(${o},45%,${a}%)`,t.lineWidth=3.2,t.beginPath(),t.moveTo(n,64),t.quadraticCurveTo(n+8,64+r*s*.5,n+18,64+r*s),t.stroke()}}let e=new Ge(i);return e.colorSpace=ye,e.anisotropy=oo,e}),lu=()=>pe("grass",()=>{let t=new ke(512);return t.each((e,n,s,r,o)=>{let a=Ht(s,r,8,5,160),l=Ht(s,r,64,2,161),c=a>.5,h=.8+.3*l;c?t.set(o,.6*h,.55*h,.3*h,.6+.2*l):t.set(o,.6*h,.48*h,.32*h,.4+.1*l)}),t.textures(2)});function ja(i,t,e,n,s){return .93+.07*(i+t&1)+.06*(Ht(e,n,48,2,s)-.5)}var ro=i=>pe("camo"+i,()=>{let e=new ke(512),n={desert:[[.78,.7,.54],[.64,.55,.4],[.5,.42,.31],[.36,.3,.24]],wood:[[.43,.44,.31],[.32,.31,.21],[.22,.22,.16],[.1,.1,.09]],urban:[[.55,.56,.55],[.4,.41,.41],[.26,.27,.28],[.12,.12,.13]]}[i];return e.each((s,r,o,a,l)=>{let c=n[0];Ht(o,a,4,4,170)>.52&&(c=n[1]),Ht(o,a,5,4,171)>.58&&(c=n[2]),Ht(o,a,9,3,172)>.66&&(c=n[3]);let h=ja(s,r,o,a,173);e.set(l,c[0]*h,c[1]*h,c[2]*h,.5+.05*(s+r&1))}),e.textures(1.2)}),ao=(i,t=1)=>pe("fab"+i,()=>{let n=new ke(256),s=new zt(i);return n.each((r,o,a,l,c)=>{let h=ja(r,o,a,l,180)*(.92+.12*Ht(a,l,6,3,181)),d=Math.abs(a-.5)<.006?.75:1;n.set(c,s.r*h*d,s.g*h*d,s.b*h*d,.5+.06*(r+o&1)*t)}),n.textures(1.5)}),Id=i=>pe("knit"+i,()=>{let e=new ke(256),n=new zt(i);return e.each((s,r,o,a,l)=>{let c=Math.abs(Math.sin(o*Math.PI*48)),h=Math.abs(Math.sin((a*64+Math.floor(o*48)%2*.5)*Math.PI)),d=.75+.25*c*(.7+.3*h);e.set(l,n.r*d+.02,n.g*d+.02,n.b*d+.02,c*.5+h*.2)}),e.textures(3)}),Dd=()=>pe("shemagh",()=>{let t=new ke(256);return t.each((e,n,s,r,o)=>{let a=Math.floor(s*16),l=Math.floor(r*16),c=s*16-a,h=r*16-l,u=(c<.25||h<.25)&&((a+l)%2===0||c<.25&&h<.25),f=ja(e,n,s,r,190);u?t.set(o,.55*f,.12*f,.12*f,.55):t.set(o,.86*f,.83*f,.76*f,.5)}),t.textures(1.5)}),Ld=i=>pe("web"+i,()=>{let e=new ke(256),n=new zt(i);return e.each((s,r,o,a,l)=>{let c=a*8-Math.floor(a*8),h=c>.15&&c<.6,d=h&&Math.floor(o*6+.5)!==Math.floor(o*6+.45),u=ja(s,r,o,a,200)*(h?1.08:.92);d&&(u*=.5),e.set(l,n.r*u,n.g*u,n.b*u,h?.7:.4)}),e.textures(2.5)}),Ja=i=>pe("lea"+i,()=>{let e=new ke(256),n=new zt(i);return e.each((s,r,o,a,l)=>{let c=Ht(o,a,24,4,210),h=Ht(o,a,4,3,211),d=.8+.25*c+.15*h;e.set(l,n.r*d,n.g*d,n.b*d,c)}),e.textures(2)}),Ud=i=>pe("skin"+i,()=>{let e=new ke(128),n=new zt(i);return e.each((s,r,o,a,l)=>{let c=Ht(o,a,16,3,220),h=.93+.12*c;e.set(l,n.r*h,n.g*h*.98,n.b*h*.97,c*.3)}),e.textures(.8)});function Nd(i,t="#141820",e="#e8e8e0"){return pe("patch"+i+t,()=>{let n=document.createElement("canvas");n.width=512,n.height=128;let s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,512,128);for(let o=0;o<1500;o++)s.fillStyle=`rgba(255,255,255,${Math.random()*.04})`,s.fillRect(Math.random()*512,Math.random()*128,2,2);s.fillStyle=e,s.font='bold 92px "Arial Black", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,68),s.strokeStyle="rgba(255,255,255,0.15)",s.lineWidth=6,s.strokeRect(5,5,502,118);let r=new Ge(n);return r.colorSpace=ye,r.anisotropy=oo,r})}function zd(i){return pe("site"+i,()=>{let e=document.createElement("canvas");e.width=512,e.height=512;let n=e.getContext("2d");n.font=`bold ${512*.8}px Impact, "Arial Black", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(160,32,22,0.85)",n.fillText(i,512/2,512/2+20),n.globalCompositeOperation="destination-out";for(let r=0;r<2500;r++){n.fillStyle=`rgba(0,0,0,${Math.random()*.6})`;let o=Math.random()*6;n.fillRect(Math.random()*512,Math.random()*512,o,o)}n.globalCompositeOperation="source-over";for(let r=0;r<600;r++)n.fillStyle="rgba(160,32,22,0.3)",n.fillRect(512/2+(Math.random()-.5)*512*.9,512/2+(Math.random()-.5)*512*.9,2,2);let s=new Ge(e);return s.colorSpace=ye,s.anisotropy=oo,s})}function bi(i,t){return pe("graf"+i,()=>{let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d");n.font='bold 120px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=10,n.strokeStyle="rgba(20,20,20,0.7)",n.strokeText(i,256,128),n.fillStyle=t,n.fillText(i,256,128),n.globalCompositeOperation="destination-out";for(let r=0;r<1500;r++)n.fillStyle=`rgba(0,0,0,${Math.random()*.5})`,n.fillRect(Math.random()*512,Math.random()*256,3,3);let s=new Ge(e);return s.colorSpace=ye,s})}function Bd(){return pe("soft",()=>{let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new Ge(t);return s.colorSpace=ye,s})}function cu(){return pe("smoke",()=>{let t=new ke(256),e=document.createElement("canvas");e.width=256,e.height=256;let n=e.getContext("2d"),s=n.createImageData(256,256);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=a/256,c=o/256,h=Math.hypot(l-.5,c-.5)*2,d=Ht(l,c,4,5,230),u=Si((1-h)*1.6-.2)*Si(d*1.8-.35),f=200+55*Ht(l,c,8,3,231),p=(o*256+a)*4;s.data[p]=f,s.data[p+1]=f,s.data[p+2]=f,s.data[p+3]=u*255}n.putImageData(s,0,0);let r=new Ge(e);return r.colorSpace=ye,r})}function hu(){return pe("flame",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=o/128,l=r/128,c=Math.hypot(a-.5,l-.5)*2,h=Ht(a,l,5,4,240),d=Si((1-c)*1.4)*Si(h*2-.3),u=(r*128+o)*4;n.data[u]=255,n.data[u+1]=150+105*(1-c),n.data[u+2]=60+120*Si(1-c*1.5),n.data[u+3]=d*255}e.putImageData(n,0,0);let s=new Ge(t);return s.colorSpace=ye,s})}function Qa(){return pe("muzzle",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.translate(128/2,128/2);let n=e.createRadialGradient(0,0,0,0,0,128/2);n.addColorStop(0,"rgba(255,250,220,1)"),n.addColorStop(.25,"rgba(255,200,90,0.9)"),n.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=n;for(let r=0;r<7;r++)e.rotate(Math.PI*2/7),e.beginPath(),e.moveTo(0,-6),e.lineTo(128*(.3+Math.random()*.2),0),e.lineTo(0,6),e.fill();e.beginPath(),e.arc(0,0,128*.2,0,Math.PI*2),e.fill();let s=new Ge(t);return s.colorSpace=ye,s})}function Od(){return pe("muzzleSide",()=>{let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(20,64/2,0,20,64/2,256*.9);s.addColorStop(0,"rgba(255,250,220,1)"),s.addColorStop(.3,"rgba(255,190,80,0.8)"),s.addColorStop(1,"rgba(255,120,20,0)"),n.fillStyle=s,n.beginPath(),n.moveTo(0,64/2-10),n.quadraticCurveTo(256*.5,64/2-26,256,64/2),n.quadraticCurveTo(256*.5,64/2+26,0,64/2+10),n.fill();let r=new Ge(e);return r.colorSpace=ye,r})}function Fd(){return pe("hole",()=>{let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(5,4,3,1)"),n.addColorStop(.18,"rgba(15,12,9,0.95)"),n.addColorStop(.3,"rgba(60,48,35,0.6)"),n.addColorStop(1,"rgba(60,48,35,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.strokeStyle="rgba(20,15,10,0.6)",e.lineWidth=1;for(let r=0;r<6;r++){let o=Math.random()*6.28;e.beginPath(),e.moveTo(64/2,64/2),e.lineTo(64/2+Math.cos(o)*64*.35,64/2+Math.sin(o)*64*.35),e.stroke()}let s=new Ge(t);return s.colorSpace=ye,s})}function Hd(){return pe("blood",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");for(let s=0;s<26;s++){let r=Math.random()*18+3,o=Math.random()*40,a=Math.random()*6.28;e.fillStyle=`rgba(${90+Math.random()*40},8,8,${.6+Math.random()*.4})`,e.beginPath(),e.arc(128/2+Math.cos(a)*o,128/2+Math.sin(a)*o,r*(1-o/60),0,6.28),e.fill()}let n=new Ge(t);return n.colorSpace=ye,n})}function uu(){return pe("scorch",()=>{let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256,l=r/256,c=Math.hypot(a-.5,l-.5)*2,h=Ht(a,l,6,4,250),d=Si((1-c)*1.5-.1)*(.6+.4*h),u=(r*256+o)*4;n.data[u]=15,n.data[u+1]=12,n.data[u+2]=8,n.data[u+3]=d*235}e.putImageData(n,0,0);let s=new Ge(t);return s.colorSpace=ye,s})}async function kd(i){let t=[()=>ur(0),()=>ur(1),()=>ur(2),()=>ur(3),tu,eu,nu,iu,su,()=>so(0),()=>so(1),()=>so(2),ru,()=>dr(3104138),()=>dr(9056037),()=>dr(4086322),()=>dr(7040882),ou,au,lu,()=>ro("desert"),()=>ro("wood"),()=>ro("urban"),cu,hu,uu];for(let e=0;e<t.length;e++)t[e](),i&&i((e+1)/t.length),await new Promise(n=>setTimeout(n,0))}var tl=null;function $v(){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d"),s=n.createImageData(512,128);for(let o=0;o<128;o++)for(let a=0;a<512;a++){let l=a/512,c=o/128,h=Ht(l,c,3,4,401),u=.55+.3*(Math.sin((c*22+h*6+Ht(l,c,8,2,402)*1.5)*Math.PI)*.5+.5)+.15*Ht(l,c,32,2,403),f=(o*512+a)*4;s.data[f]=120*u+18,s.data[f+1]=62*u+10,s.data[f+2]=30*u+6,s.data[f+3]=255}n.putImageData(s,0,0);let r=new Ge(e);return r.colorSpace=ye,r.wrapS=r.wrapT=Mn,r.repeat.set(3,9),r.anisotropy=8,r}function ty(){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<16384;r++){let o=150+Math.random()*90;n.data[r*4]=o,n.data[r*4+1]=o,n.data[r*4+2]=o,n.data[r*4+3]=255}e.putImageData(n,0,0);let s=new Ge(t);return s.wrapS=s.wrapT=Mn,s.repeat.set(30,30),s}function Zd(){if(tl)return tl;let i=ty(),t=e=>new ce(e);return tl={steel:t({color:3948356,metalness:.8,roughness:.38,roughnessMap:i}),parker:t({color:4539967,metalness:.6,roughness:.55,roughnessMap:i}),blued:t({color:2764342,metalness:.85,roughness:.32}),poly:t({color:2302757,metalness:0,roughness:.6,roughnessMap:i}),polyLight:t({color:2895151,metalness:.05,roughness:.55,roughnessMap:i}),olive:t({color:5002808,metalness:0,roughness:.6,roughnessMap:i}),green:t({color:3820084,metalness:.05,roughness:.5,roughnessMap:i}),tan:t({color:9140824,metalness:0,roughness:.62,roughnessMap:i}),wood:t({map:$v(),metalness:0,roughness:.48}),chrome:t({color:10330278,metalness:1,roughness:.32,envMapIntensity:.45}),alloy:t({color:9343382,metalness:.9,roughness:.35}),blade:t({color:11580600,metalness:1,roughness:.24}),brass:t({color:12619840,metalness:1,roughness:.28}),copper:t({color:11561530,metalness:1,roughness:.35}),rubber:t({color:1118482,metalness:0,roughness:.92}),lens:t({color:661536,metalness:.9,roughness:.04,emissive:332314}),redDot:t({color:16719904,emissive:16719904,emissiveIntensity:2}),nadeOlive:t({color:4871472,metalness:.2,roughness:.55}),nadeGrey:t({color:9344150,metalness:.6,roughness:.38}),nadeSmoke:t({color:5002592,metalness:.3,roughness:.5}),nadeBand:t({color:14206026,roughness:.6}),nadeBandW:t({color:14606046,roughness:.6}),c4:t({color:13616804,roughness:.85}),c4tape:t({color:3093560,roughness:.55}),pcb:t({color:2052400,roughness:.5}),lcd:t({color:8454e3,emissive:5308224,emissiveIntensity:1.2}),wireR:t({color:11542560,roughness:.5}),wireB:t({color:2113712,roughness:.5}),wireY:t({color:12628e3,roughness:.5})},tl}var lo=class{constructor(){this.root=new oe,this.cur=this.root,this.M=Zd()}into(t){return this.cur=t||this.root,this}sub(t){let e=new oe;return e.name=t,this.root.add(e),e}add(t,e,n=0,s=0,r=0,o=0,a=0,l=0){let c=new Zt(t,typeof e=="string"?this.M[e]:e);return c.position.set(n,s,r),c.rotation.set(o,a,l),c.userData.part=!0,this.cur.add(c),c}ext(t,e,n,s=0,r=.0018,o=null){let a=new Wr;a.moveTo(t[0][0],t[0][1]);for(let h=1;h<t.length;h++)a.lineTo(t[h][0],t[h][1]);if(a.closePath(),o)for(let h of o){let d=new nr;d.moveTo(h[0][0],h[0][1]);for(let u=1;u<h.length;u++)d.lineTo(h[u][0],h[u][1]);d.closePath(),a.holes.push(d)}let l=Math.max(5e-4,e-r*2),c=new Ca(a,{depth:l,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:4});return c.translate(0,0,-l/2),c.rotateY(Math.PI/2),this.add(c,n,s)}tube(t,e,n,s,r,o=0,a=16,l=t){let c=new fe(l,t,Math.abs(n-e),a);return c.rotateX(-Math.PI/2),this.add(c,r,o,s,-(e+n)/2)}lathe(t,e,n,s=0,r=20){let o=t.map(([l,c])=>new K(c,l)),a=new Gi(o,r);return a.rotateX(-Math.PI/2),this.add(a,n,s,e,0)}box(t,e,n,s,r,o,a=0,l=.003,c=0){let h=new wn(n,e,t,2,Math.min(l,n/2-1e-4,e/2-1e-4,t/2-1e-4));return this.add(h,o,a,r,-s,c)}rail(t,e,n,s="parker",r=.021){this.box(e-t,.006,r,(t+e)/2,n+.003,s,0,.001);let o=Math.floor((e-t)/.01),a=[];for(let l=0;l<o;l++){let c=new de(r+.003,.004,.005);c.translate(0,n+.008,-(t+.005+l*.01)),a.push(c)}this.add(Ki(a),s)}curvedMag(t,e,n,s,r,o,a,l=0,c=!0){let d=[],u=[],f=t,p=l,x=e/10;for(let S=0;S<=10;S++){let _=S/10,y=r*_,E=n+(s-n)*_,b=Math.cos(y),w=Math.sin(y);d.push([f+b*E/2,p+w*E/2]),u.push([f-b*E/2,p-w*E/2]),f+=Math.sin(y)*x,p-=Math.cos(y)*x}let g=d.concat(u.reverse()),m=this.ext(g,o,a,0,.002);if(c){let S=t,_=l;for(let y=0;y<10;y++){let E=r*(y/10);S+=Math.sin(E)*x,_-=Math.cos(E)*x,y%3===1&&this.box(.008,.008,o+.003,S-Math.cos(E)*n*.15,_,a,0,.002,E)}}return m}scope(t,e,n,s=.0145,r=.024,o=.02,a="blued"){let l=e-t;this.lathe([[t,0],[t,o*.82],[t+.005,o],[t+l*.16,o],[t+l*.24,s],[t+l*.68,s],[t+l*.8,r],[e,r],[e,r*.85],[e-.004,0]],n,a,0,24),this.box(.03,.02,.022,t+l*.46,n+s+.006,a,0,.004),this.tube(.009,t+l*.42,t+l*.5,n,a,s+.006,12);let c=this.add(new Wi(r*.82,24),"lens",0,n,-(e+5e-4));c.rotation.y=Math.PI,this.add(new Wi(o*.75,24),"lens",0,n,-(t-5e-4))}ring(t,e,n,s="parker",r=.03){this.tube(n+.004,t-.006,t+.006,e,s,0,16),this.box(.012,r,.012,t,e-n-r/2+.004,s,0,.002)}sights(t,e,n,s="parker"){this.box(.012,.012,.016,t,n+.006,s,0,.002),this.box(.004,.014,.003,e,n+.007,s,0,.001)}done(t){return Object.assign(this.root.userData,t),this.root}},at=(i,t,e=0)=>new A(e,t,-i);function Ms(i,t){let{L:e=.19,H:n=.033,sl:s="blued",fr:r="poly",w:o=.026,sil:a=!1,chunky:l=!1,gripMat:c=r}=t,h=-.045,d=h+e,u=.014;i.ext([[h,u],[d-.004,u],[d,u+.008],[d,u+n-.006],[d-.01,u+n],[h+.004,u+n],[h,u+n-.006]],o,s,0,.002);for(let g=0;g<7;g++)i.box(.0025,n*.7,o+.0012,h+.008+g*.006,u+n*.5,s,0,8e-4);i.box(.028,.008,.002,h+e*.5,u+n-.008,"steel",o/2+5e-4,.001),i.sights(h+.01,d-.012,u+n),i.tube(.0068,d-.01,d+.002,u+n*.6,"steel",0,12);let f=u-.002;i.ext([[h+.01,f+.004],[d-.006,f+.004],[d-.006,f-.01],[h+.075,f-.012],[h+.07,f-.03],[h+.04,f-.033],[h+.036,f-.012],[h+.01,f-.01]],o*.92,r,0,.0015,[[[h+.043,f-.011],[h+.068,f-.011],[h+.065,f-.028],[h+.045,f-.029]]]),i.box(.004,.016,.006,h+.055,f-.017,"steel",0,.001,-.3);let p=l?.11:.1;i.ext([[h+.038,f-.005],[h+.03,f-p*.95],[h+.026,f-p],[h-.012,f-p],[h-.014,f-p*.9],[h+0,f-.004],[h-.004,f+.002]],o*1.08,c,0,.003);for(let g=0;g<6;g++)i.box(.03,.0025,o*1.08+.002,h+.014-g*.0028,f-.025-g*.012,c,0,.001,-.2);i.box(.04,.006,o*1.1,h+.007,f-p-.002,"steel",0,.002,-.2),i.box(.012,.006,.004,h+.06,u-.001,"steel",-o/2-.001,.001),t.hammer&&i.box(.008,.014,.008,h-.002,u+n*.4,"steel",0,.002,.5);let x=d+.002;return a&&(i.lathe([[x,0],[x,.014],[x+.004,.016],[x+.13,.016],[x+.134,.012],[x+.134,0]],u+n*.6,"poly"),x+=.134),i.done({grip:at(h+.012,f-.045),fore:at(h+.008,f-.06,-.012),muzzle:at(x+.01,u+n*.6),eject:at(h+e*.5,u+n,.01),gripAngle:.3,foreKind:"pistol",type:"pistol",slide:null})}function ey(i){let o=i.sub("slide");i.into(o),i.ext([[-.05,.016],[-.05+.25,.016],[-.05+.25,.016+.04-.004],[-.05+.25-.012,.016+.04],[-.05+.01,.016+.04],[-.05,.016+.04-.01]],.032,"blued",0,.002),i.box(.25*.8,.006,.012,-.05+.25*.55,.016+.04+.002,"blued",0,.001);for(let l=0;l<6;l++)i.box(.003,.04*.6,.032+.0012,-.05+.008+l*.007,.016+.04*.5,"blued",0,.001);i.box(.04,.003,.032+.002,-.05+.25*.62,.016+.012,"alloy",0,.001),i.into(),i.tube(.0085,-.05+.25,-.05+.25+.003,.016+.04*.62,"steel",0,12),i.sights(-.05+.012,-.05+.25-.01,.016+.04+.004);let a=.016-.002;i.ext([[-.05+.012,a+.004],[-.05+.25-.02,a+.004],[-.05+.25-.02,a-.012],[-.05+.09,a-.013],[-.05+.084,a-.036],[-.05+.05,a-.04],[-.05+.045,a-.012],[-.05+.01,a-.01]],.032*.9,"parker",0,.0015,[[[-.05+.053,a-.012],[-.05+.082,a-.012],[-.05+.078,a-.033],[-.05+.055,a-.035]]]),i.box(.005,.018,.006,-.05+.066,a-.02,"steel",0,.001,-.3),i.ext([[-.05+.047,a-.005],[-.05+.038,a-.11],[-.05-.012,a-.112],[-.05-.015,a-.1],[-.05+0,a-.004]],.032*1.12,"rubber",0,.004);for(let l=0;l<7;l++)i.box(.036,.003,.032*1.12+.002,-.05+.016-l*.0027,a-.022-l*.012,"rubber",0,.001,-.18);return i.box(.008,.016,.01,-.05-.002,.016+.04*.4,"steel",0,.002,.5),i.done({grip:at(-.05+.016,a-.047),fore:at(-.05+.01,a-.065,-.014),muzzle:at(-.05+.25+.012,.016+.04*.62),eject:at(-.05+.25*.5,.016+.04,.012),gripAngle:.25,foreKind:"pistol",type:"pistol"})}function ny(i,t,e=!1){i.ext([[-.12,0],[.2,0],[.2,.05],[.17,.062],[-.08,.064],[-.12,.05]],.034,"parker",0,.002),i.ext([[-.11,.052],[.165,.058],[.165,.07],[-.06,.074],[-.11,.066]],.03,"parker",0,.003),i.box(.12,.012,.002,.04,.048,"steel",.0175,.001),i.box(.09,.012,.004,0,.034,"steel",.0185,.002);for(let s=0;s<4;s++)i.box(.004,.003,.0362,-.09+s*.006,.006,"steel",0,.001);if(i.ext([[0,.002],[.075,.002],[.075,-.004],[.065,-.03],[0,-.03],[0,-.025],[.06,-.025],[.068,-.004],[0,-.004]],.008,"steel",0,.001),i.box(.006,.02,.006,.04,-.012,"steel",0,.001,-.25),i.ext([[-.04,0],[0,0],[-.025,-.1],[-.04,-.105],[-.065,-.1]],.03,t?"wood":"polyLight",0,.004),i.box(.05,.012,.026,.2,.07,"parker",0,.002),i.box(.012,.012,.016,.2,.082,"parker",0,.002),e){i.ext([[.19,-.002],[.42,.004],[.42,.05],[.19,.055]],.042,"polyLight",0,.006);for(let s=0;s<7;s++)i.box(.012,.008,.002,.23+s*.026,.03,"poly",.0215,.001)}else{i.ext([[.19,-.005],[.4,.002],[.41,.012],[.41,.042],[.19,.05]],.046,t?"wood":"polyLight",0,.006),i.ext([[.22,.056],[.38,.058],[.385,.072],[.22,.078]],.03,t?"wood":"polyLight",0,.006);for(let s=0;s<3;s++)i.box(.016,.01,.002,.25+s*.05,.065,"parker",.0155,.002)}i.tube(.0085,.38,.47,.068,"steel",0,12),i.box(.035,.035,.022,.46,.058,"parker",0,.004),i.tube(.0105,.19,.6,.045,"steel",0,16),i.box(.015,.03,.016,.57,.062,"parker",0,.003),i.box(.004,.022,.003,.57,.082,"parker",0,.001),i.lathe([[.6,0],[.6,.012],[.65,.012],[.655,.009],[.655,0]],.045,"steel",0,14),i.box(.015,.004,.026,.63,.05,"steel",0,.001);let n=i.sub("bolt");i.into(n),i.box(.012,.012,.022,.13,.052,"steel",.025,.004),i.box(.08,.006,.004,.09,.052,"steel",.017,.001),i.into()}function Vd(i,t=!1){ny(i,!t,t);let e=i.sub("mag");return i.into(e),i.curvedMag(.125,.2,.058,.05,.62,.026,t?"poly":"copper"),i.into(),t?(i.ext([[-.12,.05],[-.36,.045],[-.38,.032],[-.38,-.012],[-.36,-.02],[-.34,.02],[-.14,.012],[-.12,0]],.012,"steel",0,.003),i.box(.02,.07,.034,-.37,.016,"rubber",0,.006),i.box(.03,.04,.012,.2,.09,"parker",0,.003)):(i.ext([[-.12,.054],[-.42,.03],[-.425,.03],[-.425,-.085],[-.41,-.09],[-.12,-0],[-.12,.04]],.036,"wood",0,.005),i.box(.006,.12,.04,-.43,-.028,"steel",0,.002)),i.done({grip:at(-.03,-.045),fore:at(.31,0),muzzle:at(.66,.045),eject:at(.04,.055,.02),magPos:at(.17,-.12),gripAngle:.35,foreKind:"under",type:"rifle"})}function iy(i,t="parker"){i.ext([[-.1,0],[.11,0],[.12,-.01],[.17,-.01],[.17,.034],[-.1,.034]],.026,t,0,.002),i.ext([[.1,0],[.17,0],[.17,-.03],[.1,-.03]],.03,t,0,.002),i.ext([[-.1,.034],[.2,.034],[.2,.068],[-.1,.068]],.028,t,0,.002),i.rail(-.08,.19,.068,t),i.box(.07,.016,.002,.04,.05,"steel",.0145,.001),i.box(.018,.014,.012,-.03,.05,"steel",.017,.003),i.box(.012,.01,.004,0,.026,"steel",-.015,.002),i.ext([[0,0],[.08,0],[.08,-.006],[.072,-.03],[0,-.03],[0,-.025],[.066,-.025],[.074,-.006],[0,-.006]],.008,t,0,.001),i.box(.006,.02,.006,.04,-.012,"steel",0,.001,-.25),i.ext([[-.035,0],[0,0],[-.022,-.095],[-.035,-.1],[-.06,-.095]],.03,"poly",0,.004);for(let n=0;n<4;n++)i.box(.006,.004,.031,-.004-n*.006,-.02-n*.02,"poly",0,.001,-.25);let e=i.sub("bolt");i.into(e),i.box(.02,.008,.03,-.1,.064,t,0,.002),i.into()}function sy(i,t){iy(i),i.ext([[.2,.012],[.44,.014],[.44,.066],[.2,.068]],.04,"poly",0,.008),i.rail(.2,.44,.068);for(let s=0;s<6;s++)i.box(.022,.012,.002,.23+s*.035,.04,"polyLight",.0205,.003);i.tube(.0095,.44,.54,.045,"steel",0,16),i.box(.022,.05,.018,.5,.062,"parker",0,.003),i.box(.012,.04,.004,.5,.09,"parker",0,.001),i.box(.03,.02,.016,-.065,.08,"parker",0,.003);let e;if(t)i.lathe([[.54,0],[.54,.016],[.545,.0175],[.7,.0175],[.705,.014],[.705,0]],.045,"poly",0,20),e=.71;else{i.lathe([[.54,0],[.54,.011],[.585,.011],[.59,.008],[.59,0]],.045,"steel",0,12);for(let s=0;s<3;s++)i.box(.012,.003,.024,.565,.045+(s-1)*.006,"steel",0,.001);e=.6}let n=i.sub("mag");return i.into(n),i.curvedMag(.135,.17,.062,.058,.25,.022,"alloy",-.02),i.into(),i.tube(.014,-.1,-.27,.042,"poly",0,14),i.ext([[-.2,.062],[-.34,.058],[-.35,.05],[-.35,-.03],[-.33,-.035],[-.2,.012]],.036,"poly",0,.006),i.box(.012,.1,.038,-.35,.012,"rubber",0,.004),i.done({grip:at(-.03,-.045),fore:at(.32,.01),muzzle:at(e,.045),eject:at(.04,.05,.018),magPos:at(.18,-.14),gripAngle:.35,foreKind:"under",type:"rifle"})}function ry(i){i.ext([[-.12,-.002],[.2,-.002],[.2,.07],[-.12,.07]],.034,"poly",0,.004),i.ext([[0,-.002],[.08,-.002],[.075,-.03],[0,-.03]],.008,"poly",0,.001,[[[.006,-.008],[.068,-.008],[.064,-.024],[.006,-.024]]]),i.ext([[-.035,0],[0,0],[-.022,-.1],[-.06,-.1]],.032,"poly",0,.004),i.ext([[.2,.004],[.36,.01],[.36,.06],[.2,.066]],.044,"polyLight",0,.008);for(let n=0;n<5;n++)i.box(.016,.03,.002,.22+n*.028,.035,"poly",.0225,.003);i.tube(.0095,.36,.48,.045,"steel",0,14),i.lathe([[.48,0],[.48,.012],[.52,.012],[.525,0]],.045,"steel",0,12),i.rail(-.08,.16,.07),i.ring(-.04,.105,.016),i.ring(.08,.105,.016),i.scope(-.09,.14,.105,.016,.022,.02);let t=i.sub("mag");i.into(t),i.curvedMag(.13,.17,.06,.055,.3,.024,"tan"),i.into(),i.ext([[-.12,.06],[-.35,.05],[-.36,.035],[-.36,-.04],[-.345,-.045],[-.3,0],[-.14,.01],[-.12,0]],.032,"poly",0,.005,[[[-.17,.04],[-.3,.035],[-.29,.012],[-.17,.02]]]);let e=i.sub("bolt");return i.into(e),i.box(.014,.012,.028,.12,.05,"steel",.028,.004),i.into(),i.done({grip:at(-.03,-.045),fore:at(.28,.005),muzzle:at(.53,.045),eject:at(.04,.05,.02),magPos:at(.17,-.12),gripAngle:.35,foreKind:"under",type:"rifle",scopeY:.105})}function Gd(i,t){let e=t?"olive":"parker";i.ext([[-.14,0],[.24,0],[.24,.066],[-.14,.066]],.034,e,0,.003);for(let r=0;r<2;r++)i.box(.34,.004,.002,.05,.02+r*.03,"steel",.0172,.001);i.ext([[0,0],[.08,0],[.075,-.03],[0,-.03]],.008,e,0,.001,[[[.006,-.006],[.068,-.006],[.064,-.024],[.006,-.024]]]),i.ext([[-.035,0],[0,0],[-.022,-.1],[-.06,-.1]],.032,t?"olive":"poly",0,.004),i.ext([[.24,.004],[.48,.012],[.48,.058],[.24,.066]],.048,t?"olive":"poly",0,.01);for(let r=0;r<8;r++)i.box(.01,.022,.002,.26+r*.026,.035,"poly",.0245,.003);i.tube(.011,.48,.72,.045,"steel",0,16),i.lathe([[.72,0],[.72,.014],[.78,.014],[.785,0]],.045,"steel",0,14);for(let r=0;r<4;r++)i.box(.03,.003,.03,.75,.035+r*.006,"steel",0,.001);i.box(.18,.008,.006,.6,.025,"steel",.012,.002),i.box(.18,.008,.006,.6,.025,"steel",-.012,.002),i.rail(-.1,.18,.066),i.ring(-.06,.108,.017),i.ring(.1,.108,.017),i.scope(-.11,.18,.108,.0165,.027,.021);let n=i.sub("mag");i.into(n),t?i.curvedMag(.15,.13,.06,.056,.2,.024,"tan"):i.curvedMag(.15,.1,.06,.058,.05,.026,"parker",0,!1),i.into(),i.ext([[-.14,.066],[-.24,.09],[-.4,.088],[-.43,.07],[-.43,-.06],[-.41,-.07],[-.36,-.03],[-.25,-.03],[-.2,0],[-.14,0]],.038,t?"olive":"poly",0,.006,[[[-.25,-.018],[-.34,-.018],[-.36,-.002],[-.3,.02],[-.25,.02]]]),i.box(.012,.14,.04,-.435,.01,"rubber",0,.004);let s=i.sub("bolt");return i.into(s),i.box(.016,.014,.03,.2,.055,"steel",-.03,.005),i.into(),i.done({grip:at(-.03,-.045),fore:at(.35,.005),muzzle:at(.79,.045),eject:at(.05,.05,.02),magPos:at(.19,-.11),gripAngle:.35,foreKind:"under",type:"sniper",scopeY:.108})}function Wd(i,t){let e=t?"green":"poly";t?(i.ext([[.36,0],[.36,.04],[-.12,.045],[-.2,.08],[-.44,.08],[-.47,.06],[-.47,-.08],[-.44,-.09],[-.36,-.03],[-.16,-.03],[-.1,-.11],[-.05,-.11],[-.06,-.03],[-0,-.01],[.08,-.015],[.08,-.002]],.05,e,0,.008,[[[-.2,-.015],[-.34,-.015],[-.38,.02],[-.36,.05],[-.2,.05]],[[-.04,-.015],[-.085,-.02],[-.07,-.085],[-.055,-.085]]]),i.box(.014,.17,.05,-.475,-.005,"rubber",0,.004)):(i.ext([[.4,.004],[.4,.035],[-.1,.042],[-.18,.05],[-.42,.045],[-.43,.035],[-.43,-.07],[-.41,-.075],[-.12,-.02],[-.07,-.08],[-.04,-.085],[-.04,-.02],[.08,-.01],[.08,.004]],.04,e,0,.007),i.box(.012,.12,.04,-.435,-.015,"rubber",0,.004)),i.ext([[0,-.005],[.07,-.005],[.065,-.032],[.005,-.032]],.008,"steel",0,.001,[[[.008,-.009],[.06,-.009],[.057,-.027],[.009,-.027]]]),i.box(.005,.02,.006,.035,-.015,"steel",0,.001,-.25),i.tube(.016,-.1,.18,.05,"blued",0,18);let n=t?.74:.68;if(i.lathe([[.18,0],[.18,.013],[.3,.011],[n,.0085],[n,0]],.05,"blued",0,16),t){i.lathe([[n,0],[n,.014],[n+.06,.014],[n+.065,0]],.05,"blued",0,16);for(let o=0;o<3;o++)i.box(.008,.003,.03,n+.015+o*.016,.05,"steel",0,.001)}i.ring(-.05,.1,.019,"blued",.035),i.ring(.11,.1,.019,"blued",.035),i.scope(-.12,t?.24:.2,.1,.017,t?.03:.025,.022);let s=i.sub("mag");i.into(s),i.box(.07,.03,.03,.12,-.01,"steel",0,.003),i.into();let r=i.sub("bolt");return i.into(r),r.position.set(.016,.05,.05),i.add(new fe(.004,.004,.06,8),"steel",.03,-.02,0,0,0,Math.PI/2+.5),i.add(new Ke(.009,10,8),"steel",.056,-.034,0),i.into(),i.done({grip:at(-.07,-.05),fore:at(.24,-.005),muzzle:at(n+(t?.07:.01),.05),eject:at(.06,.06,.02),magPos:at(.12,-.1),gripAngle:.45,foreKind:"under",type:"sniper",scopeY:.1,boltAction:!0})}function oy(i){i.ext([[-.32,-.02],[-.32,.06],[.24,.066],[.3,.05],[.3,0],[.1,-.015],[.08,-.02]],.044,"polyLight",0,.008),i.ext([[-.24,.062],[-.22,.12],[.18,.12],[.22,.066],[.17,.066],[.15,.1],[-.19,.1],[-.2,.064]],.018,"poly",0,.004),i.ext([[0,-.012],[.08,-.018],[.075,-.045],[0,-.045]],.008,"poly",0,.001,[[[.008,-.018],[.068,-.022],[.065,-.04],[.008,-.04]]]),i.ext([[-.035,-.01],[0,-.01],[-.022,-.11],[-.06,-.11]],.032,"poly",0,.004),i.tube(.01,.3,.46,.035,"steel",0,14),i.lathe([[.46,0],[.46,.012],[.5,.012],[.505,0]],.035,"steel",0,12),i.box(.12,.006,.006,.32,.03,"steel",.012,.002),i.box(.12,.006,.006,.32,.03,"steel",-.012,.002),i.box(.06,.012,.06,-.3,-.04,"rubber",0,.004);let t=i.sub("mag");i.into(t),i.curvedMag(-.16,.12,.06,.058,.1,.022,"alloy",-.015),i.into();let e=i.sub("bolt");return i.into(e),i.box(.03,.012,.012,.13,.11,"steel",0,.003),i.into(),i.done({grip:at(-.03,-.055),fore:at(.2,-.01),muzzle:at(.51,.035),eject:at(-.15,.04,.025),magPos:at(-.12,-.12),gripAngle:.35,foreKind:"under",type:"rifle",sightY:.125})}function ay(i){i.ext([[-.36,-.035],[-.36,.05],[-.1,.06],[.14,.06],[.16,.045],[.16,-.005],[.1,-.012],[.03,-.012],[.02,-.09],[-.03,-.11],[-.09,-.11],[-.07,-.02],[-.1,-.035]],.05,"olive",0,.01,[[[0,-.012],[-.06,-.012],[-.075,-.095],[-.035,-.095],[.005,-.075]]]),i.box(.012,.09,.05,-.365,.005,"rubber",0,.004),i.tube(.011,.16,.42,.03,"steel",0,14),i.lathe([[.42,0],[.42,.013],[.47,.013],[.475,0]],.03,"steel",0,12),i.ext([[.2,.02],[.24,.02],[.235,-.07],[.205,-.07]],.028,"olive",0,.006),i.box(.05,.02,.04,.22,.02,"olive",0,.006),i.ext([[-.14,.06],[-.12,.085],[.06,.085],[.09,.06]],.028,"olive",0,.004),i.scope(-.16,.1,.1,.016,.022,.02,"olive");let t=i.sub("mag");i.into(t),i.curvedMag(-.2,.13,.058,.055,.2,.024,i.M.lens,-.02),i.into();let e=i.sub("bolt");return i.into(e),i.box(.012,.012,.01,0,.04,"steel",-.03,.003),i.into(),i.done({grip:at(-.035,-.05),fore:at(.22,-.035),muzzle:at(.48,.03),eject:at(-.25,.03,.03),magPos:at(-.18,-.13),gripAngle:.3,foreKind:"vertical",type:"rifle",scopeY:.1})}function ly(i){i.ext([[-.12,-.02],[.24,-.02],[.24,.07],[-.12,.07]],.05,"parker",0,.004),i.ext([[-.11,.07],[.16,.07],[.15,.09],[-.1,.092]],.048,"parker",0,.004),i.rail(-.08,.14,.092),i.ext([[0,-.02],[.08,-.02],[.075,-.05],[0,-.05]],.01,"parker",0,.001,[[[.008,-.026],[.068,-.026],[.064,-.044],[.008,-.044]]]),i.ext([[-.035,-.02],[0,-.02],[-.022,-.12],[-.06,-.12]],.034,"poly",0,.004),i.ext([[.24,-.005],[.46,0],[.46,.05],[.24,.055]],.06,"poly",0,.01);for(let s=0;s<6;s++)i.box(.016,.03,.003,.27+s*.032,.025,"polyLight",.03,.004);i.tube(.012,.46,.78,.04,"steel",0,16),i.tube(.008,.46,.62,.018,"steel",0,10),i.lathe([[.78,0],[.78,.014],[.83,.014],[.835,0]],.04,"steel",0,14),i.box(.04,.05,.03,.66,.07,"parker",0,.004),i.box(.02,.012,.012,.25,.1,"steel",0,.003),i.box(.2,.01,.008,.66,0,"steel",.014,.002),i.box(.2,.01,.008,.66,0,"steel",-.014,.002),i.ext([[.36,.06],[.37,.13],[.44,.13],[.45,.06]],.014,"poly",0,.003,[[[.38,.07],[.385,.115],[.425,.115],[.43,.07]]]);let t=i.sub("mag");i.into(t),i.box(.11,.11,.09,.1,-.08,"olive",-.01,.01),i.box(.05,.012,.01,.1,-.06,"tan",-.056,.002);let e=[];for(let s=0;s<6;s++){let r=new fe(.0035,.0035,.03,6);r.rotateZ(Math.PI/2),r.translate(-.035+s*.002,-.02+s*.008,-(.08+s*.008)),e.push(r)}i.add(Ki(e),"brass"),i.into(),i.ext([[-.12,.06],[-.4,.04],[-.41,.03],[-.41,-.06],[-.39,-.07],[-.12,-.02]],.044,"poly",0,.006);let n=i.sub("bolt");return i.into(n),i.box(.02,.014,.03,.16,.04,"steel",.036,.004),i.into(),i.done({grip:at(-.03,-.065),fore:at(.34,-.005),muzzle:at(.84,.04),eject:at(.05,0,.03),magPos:at(.1,-.15),gripAngle:.35,foreKind:"under",type:"mg"})}function cy(i){i.ext([[-.12,0],[.18,0],[.2,.018],[.2,.05],[-.12,.058]],.034,"parker",0,.004),i.box(.3,.008,.002,.03,.04,"steel",.0172,.001),i.box(.12,.01,.024,0,.065,"parker",0,.003),i.tube(.012,-.08,-.06,.07,"parker",0,14),i.ext([[0,0],[.07,0],[.065,-.025],[0,-.025]],.008,"poly",0,.001,[[[.006,-.005],[.06,-.005],[.057,-.02],[.006,-.02]]]),i.ext([[-.04,0],[0,0],[-.025,-.095],[-.065,-.095]],.032,"poly",0,.005),i.ext([[.2,.002],[.36,.01],[.37,.022],[.37,.046],[.2,.05]],.044,"poly",0,.012),i.tube(.008,.37,.41,.035,"steel",0,12),i.lathe([[.41,0],[.41,.011],[.43,.011],[.43,0]],.035,"steel",0,12),i.ring(.39,.06,.012,"parker",.02);let t=i.sub("mag");i.into(t),i.curvedMag(.11,.17,.034,.032,.5,.022,"alloy",0),i.into(),i.ext([[-.12,.05],[-.33,.045],[-.34,.03],[-.34,-.05],[-.32,-.055],[-.28,0],[-.14,.01],[-.12,0]],.034,"poly",0,.006,[[[-.16,.035],[-.28,.032],[-.26,.018],[-.16,.022]]]);let e=i.sub("bolt");return i.into(e),i.box(.014,.016,.03,.27,.06,"steel",-.012,.004),i.into(),i.done({grip:at(-.035,-.045),fore:at(.28,0),muzzle:at(.44,.035),eject:at(.06,.045,.02),magPos:at(.14,-.12),gripAngle:.35,foreKind:"under",type:"smg"})}function hy(i){i.ext([[-.12,-.01],[.22,-.01],[.26,.01],[.26,.06],[-.12,.066]],.042,"poly",0,.006),i.rail(-.06,.2,.066),i.ext([[0,-.01],[.075,-.01],[.07,-.035],[0,-.035]],.008,"poly",0,.001,[[[.006,-.014],[.064,-.014],[.061,-.03],[.006,-.03]]]),i.ext([[-.04,-.01],[0,-.01],[-.025,-.1],[-.065,-.1]],.034,"poly",0,.005);for(let n=0;n<4;n++)i.box(.03,.01,.002,.18-n*.04,.03,"polyLight",.0212,.003);i.tube(.009,.26,.31,.035,"steel",0,12),i.lathe([[.31,0],[.31,.012],[.33,.012],[.33,0]],.035,"steel",0,12);let t=i.sub("mag");i.into(t),i.ext([[.1,-.01],[.15,-.01],[.15,-.17],[.105,-.17]],.024,"poly",0,.003),i.into(),i.ext([[-.12,.05],[-.32,.045],[-.33,.035],[-.33,-.04],[-.31,-.045],[-.15,0],[-.12,0]],.03,"poly",0,.005,[[[-.16,.034],[-.29,.03],[-.28,.008],[-.17,.012]]]);let e=i.sub("bolt");return i.into(e),i.box(.016,.014,.03,.22,.05,"poly",-.014,.004),i.into(),i.done({grip:at(-.035,-.05),fore:at(.2,-.01),muzzle:at(.34,.035),eject:at(.05,.05,.02),magPos:at(.13,-.13),gripAngle:.35,foreKind:"under",type:"smg"})}function uy(i){i.ext([[-.3,-.06],[-.3,.05],[-.25,.065],[.12,.065],[.18,.04],[.2,0],[.18,-.02],[.14,-.03],[.08,-.1],[.04,-.105],[.02,-.04],[-.06,-.04],[-.1,-.11],[-.14,-.11],[-.16,-.06]],.056,"poly",0,.012,[[[.12,-.03],[.075,-.088],[.05,-.088],[.04,-.035]],[[-.07,-.045],[-.1,-.095],[-.13,-.095],[-.12,-.05]]]),i.tube(.009,.2,.25,.02,"steel",0,12),i.box(.07,.014,.02,.05,.075,"poly",0,.004),i.box(.02,.012,.018,.05,.09,i.M.lens,0,.003);let t=i.sub("mag");i.into(t),i.box(.3,.018,.05,-.05,.072,new ce({color:10133668,transparent:!0,opacity:.55,roughness:.1,metalness:.2}),0,.006),i.into();let e=i.sub("bolt");return i.into(e),i.box(.012,.01,.01,0,.03,"steel",.03,.003),i.into(),i.done({grip:at(-.11,-.07),fore:at(.07,-.06),muzzle:at(.26,.02),eject:at(-.2,-.06,0),magPos:at(-.05,.12),gripAngle:.25,foreKind:"pistol2",type:"smg"})}function dy(i){i.ext([[-.08,-.01],[.17,-.01],[.17,.06],[-.08,.06]],.046,"parker",0,.003),i.box(.2,.003,.002,.045,.03,"steel",.0232,.001),i.box(.05,.016,.016,.04,.066,"steel",0,.003),i.tube(.008,.17,.22,.035,"steel",0,12),i.ext([[.07,-.01],[.12,-.01],[.12,-.03],[.07,-.035]],.006,"steel",0,.001,[[[.075,-.014],[.115,-.014],[.115,-.026],[.077,-.029]]]),i.ext([[-0,-.01],[.05,-.01],[.04,-.11],[-.01,-.11]],.034,"poly",0,.004);let t=i.sub("mag");i.into(t),i.ext([[.003,-.11],[.04,-.11],[.036,-.18],[0,-.18]],.024,"steel",0,.002),i.into(),i.ext([[.15,0],[.19,-.04],[.18,-.048],[.14,-.01]],.01,"steel",0,.001),i.box(.01,.02,.01,-.07,.07,"steel",0,.002);let e=i.sub("bolt");return i.into(e),i.box(.012,.012,.012,.08,.07,"steel",0,.003),i.into(),i.done({grip:at(.02,-.06),fore:at(.15,-.045),muzzle:at(.23,.035),eject:at(.05,.05,.025),magPos:at(.02,-.2),gripAngle:.1,foreKind:"strap",type:"smg"})}function fy(i){i.ext([[-.06,-.01],[.16,-.01],[.18,.01],[.18,.055],[-.06,.058]],.042,"poly",0,.006),i.box(.18,.01,.02,.05,.064,"polyLight",0,.003),i.ext([[0,-.01],[.06,-.01],[.055,-.03],[0,-.03]],.008,"poly",0,.001,[[[.005,-.014],[.05,-.014],[.048,-.026],[.005,-.026]]]),i.ext([[-0,-.01],[.045,-.01],[.035,-.105],[-.012,-.105]],.032,"poly",0,.004);let t=i.sub("mag");i.into(t),i.ext([[.002,-.105],[.035,-.105],[.03,-.17],[-.002,-.17]],.024,"poly",0,.002),i.into(),i.ext([[.12,-.01],[.155,-.01],[.15,-.08],[.125,-.08]],.028,"poly",0,.006),i.lathe([[.18,0],[.18,.016],[.185,.018],[.33,.018],[.335,.012],[.335,0]],.032,"poly",0,20);let e=i.sub("bolt");return i.into(e),i.box(.01,.01,.01,0,.065,"steel",0,.003),i.into(),i.done({grip:at(.015,-.055),fore:at(.137,-.05),muzzle:at(.34,.032),eject:at(.06,.05,.02),magPos:at(.02,-.19),gripAngle:.15,foreKind:"vertical",type:"smg"})}function py(i){i.ext([[-.12,-.005],[.12,-.005],[.12,.064],[-.1,.066],[-.12,.05]],.034,"blued",0,.004),i.box(.08,.02,.002,.03,.045,"steel",.0172,.001),i.ext([[0,-.005],[.075,-.005],[.07,-.03],[0,-.03]],.008,"blued",0,.001,[[[.006,-.009],[.064,-.009],[.061,-.025],[.006,-.025]]]),i.box(.006,.02,.006,.035,-.014,"steel",0,.001,-.25),i.tube(.012,.12,.66,.045,"blued",0,16),i.tube(.011,.12,.58,.016,"blued",0,14),i.box(.012,.012,.03,.58,.03,"blued",0,.003),i.box(.5,.006,.008,.38,.06,"steel",0,.002),i.box(.005,.008,.005,.655,.064,i.M.redDot,0,.001);let t=i.sub("pump");i.into(t),i.ext([[.2,-.004],[.4,-.004],[.41,.004],[.41,.032],[.2,.036]],.05,"poly",0,.01);for(let e=0;e<9;e++)i.box(.006,.026,.052,.225+e*.019,.015,"poly",0,.002);return i.into(),i.ext([[-.12,.05],[-.42,.032],[-.43,.025],[-.43,-.09],[-.41,-.095],[-.2,-.03],[-.13,-.11],[-.075,-.11],[-.06,-.06],[-.04,-.005],[-.12,-.005]],.036,"poly",0,.005,[[[-.075,-.02],[-.13,-.025],[-.155,-.075],[-.11,-.085]]]),i.box(.012,.13,.04,-.435,-.03,"rubber",0,.004),i.done({grip:at(-.1,-.055),fore:at(.3,-.006),muzzle:at(.67,.045),eject:at(.03,.05,.02),magPos:at(.05,-.04),gripAngle:.55,foreKind:"pump",type:"shotgun",pump:!0})}function my(i){i.ext([[-.12,-.005],[.14,-.005],[.14,.066],[-.12,.066]],.036,"parker",0,.004),i.rail(-.1,.12,.066),i.ext([[0,-.005],[.075,-.005],[.07,-.03],[0,-.03]],.008,"parker",0,.001,[[[.006,-.009],[.064,-.009],[.061,-.025],[.006,-.025]]]),i.ext([[-.035,-.005],[0,-.005],[-.022,-.1],[-.06,-.1]],.032,"poly",0,.004),i.tube(.012,.14,.64,.048,"parker",0,16),i.tube(.012,.14,.56,.018,"parker",0,14),i.ext([[.16,-.008],[.44,-.008],[.44,.064],[.16,.064]],.05,"poly",0,.01);for(let e=0;e<5;e++)i.box(.03,.016,.003,.19+e*.05,.03,"polyLight",.0255,.004);i.box(.03,.02,.02,.62,.07,"parker",0,.003),i.tube(.014,-.12,-.3,.035,"poly",0,14),i.ext([[-.2,.06],[-.4,.05],[-.41,.04],[-.41,-.07],[-.39,-.075],[-.2,0]],.036,"poly",0,.006,[[[-.23,.04],[-.36,.035],[-.35,0],[-.23,.014]]]),i.box(.012,.13,.04,-.415,-.01,"rubber",0,.004);let t=i.sub("bolt");return i.into(t),i.box(.02,.012,.03,.08,.04,"steel",.022,.004),i.into(),i.done({grip:at(-.03,-.05),fore:at(.3,-.008),muzzle:at(.65,.048),eject:at(.04,.05,.02),magPos:at(.05,-.04),gripAngle:.35,foreKind:"under",type:"shotgun"})}function gy(i){i.ext([[0,-.012],[.16,-.01],[.2,.004],[.17,.014],[.12,.018],[0,.016]],.005,"blade",0,.0012),i.box(.12,.003,.0055,.07,.016,"steel",0,.001);for(let t=0;t<6;t++)i.box(.004,.006,.0058,.05+t*.008,.019,"steel",0,.001);i.box(.012,.05,.022,-.006,0,"steel",0,.003),i.lathe([[-.012,0],[-.012,.014],[-.03,.013],[-.06,.0145],[-.1,.014],[-.115,.016],[-.125,.012],[-.125,0]],0,"rubber",0,14);for(let t=0;t<6;t++)i.tube(.0152,-.025-t*.013,-.029-t*.013,0,"rubber",0,14);return i.tube(.016,-.125,-.135,0,"steel",0,14),i.done({grip:at(-.06,0),fore:at(-.06,0),muzzle:at(.2,0),eject:at(0,0),gripAngle:0,foreKind:"none",type:"knife",knifeGrip:!0})}function xy(i,t){if(t==="he"){i.add(new Ke(.034,20,16),"nadeOlive",0,0,0).scale.set(1,1.22,1);for(let r=0;r<3;r++)i.add(new On(.034-Math.abs(r-1)*.008,.0015,6,24),"nadeOlive",0,(r-1)*.022,0,Math.PI/2);i.add(new fe(.012,.014,.02,12),"steel",0,.045,0)}else{let r=t==="flash"?"nadeGrey":"nadeSmoke";if(i.add(new fe(.025,.025,.11,18),r,0,0,0),t==="flash")for(let o=0;o<4;o++)for(let a=0;a<6;a++)i.add(new fe(.004,.004,.003,8),"poly",Math.cos(a)*.0245,-.03+o*.02,Math.sin(a)*.0245,0,-a,Math.PI/2);i.add(new fe(.0255,.0255,.012,18),t==="flash"?"nadeBandW":"nadeBand",0,.03,0),i.add(new fe(.012,.016,.02,12),"steel",0,.064,0)}let e=t==="he"?.05:.068,n=i.add(new wn(.012,.075,.004,1,.0015),"steel",0,e-.032,-.03);n.rotation.x=-.12;let s=i.sub("pin");return i.into(s),i.add(new On(.011,.0015,6,18),"steel",.022,e,0,0,Math.PI/2,0),i.into(),i.done({grip:at(0,-.01),fore:at(0,e,.03),muzzle:at(0,0),eject:at(0,0),gripAngle:0,foreKind:"pin",type:"grenade",nade:!0})}function vy(i){for(let t=0;t<3;t++)i.box(.2,.034,.05,0,0+t*0,i.M.c4,(t-1)*.052,.004);for(let t of[-.06,.06])i.box(.025,.037,.16,t,0,"c4tape",0,.002);i.box(.09,.012,.07,0,.024,"pcb",0,.002),i.box(.04,.004,.035,.022,.031,"lcd",0,.001);for(let t=0;t<4;t++)for(let e=0;e<3;e++)i.box(.008,.005,.009,-.014-t*.01,.031,"poly",-.012+e*.012,.0015);return i.tube(.002,-.08,.05,.026,"wireR",.03,6),i.tube(.002,-.08,.04,.028,"wireB",.034,6),i.tube(.002,-.05,.06,.03,"wireY",-.032,6),i.done({grip:at(-.05,-.02,.05),fore:at(-.05,-.02,-.05),muzzle:at(0,0),eject:at(0,0),gripAngle:0,foreKind:"c4",type:"c4"})}function Kd(i){let t=new Map,e=[];for(let n of i.children){if(!n.isMesh||!n.userData.part||n.material.transparent)continue;n.updateMatrix();let s=n.geometry.clone().applyMatrix4(n.matrix);for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);s.attributes.uv||s.setAttribute("uv",new Ue(new Float32Array(s.attributes.position.count*2),2));let r=s.index?s.toNonIndexed():s;t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(r),e.push(n)}for(let n of e)i.remove(n),n.geometry.dispose();for(let[n,s]of t)i.add(new Zt(Ki(s,!1),n));for(let n of i.children)n.isMesh||Kd(n)}var du=new Map;function Xd(i,t){let e=je[i],n=new lo;switch(e.model||e.type){case"knife":return gy(n);case"grenade":return xy(n,i);case"c4":return vy(n);case"pistol":return i==="glock"?Ms(n,{L:.186,H:.03,sl:"blued",fr:"poly",w:.025}):i==="usp"?Ms(n,{L:.2,H:.034,sl:"blued",fr:"poly",w:.027,sil:t,hammer:!0}):i==="p228"?Ms(n,{L:.18,H:.032,sl:"blued",fr:"parker",gripMat:"poly",w:.026,hammer:!0}):Ms(n,{L:.2,H:.03,sl:"alloy",fr:"poly",w:.026});case"deagle":return ey(n);case"elite":{let s=new oe,r=Ms(new lo,{L:.21,H:.03,sl:"alloy",fr:"parker",gripMat:"wood",w:.025,hammer:!0}),o=Ms(new lo,{L:.21,H:.03,sl:"alloy",fr:"parker",gripMat:"wood",w:.025,hammer:!0});return r.position.x=.09,o.position.x=-.09,s.add(r,o),s.userData={...r.userData,grip:r.userData.grip.clone().add(r.position),fore:o.userData.grip.clone().add(o.position),muzzle:r.userData.muzzle.clone().add(r.position),muzzle2:o.userData.muzzle.clone().add(o.position),eject:r.userData.eject.clone().add(r.position),foreKind:"dual",dual:o},s}case"shotgun":return py(n);case"autoshotgun":return my(n);case"mac10":return dy(n);case"tmp":return fy(n);case"mp5":return cy(n);case"ump":return hy(n);case"p90":return uy(n);case"galil":return Vd(n,!0);case"ak":return Vd(n,!1);case"famas":return oy(n);case"m4":return sy(n,t);case"sg552":return ry(n);case"aug":return ay(n);case"scout":return Wd(n,!1);case"awp":return Wd(n,!0);case"g3":return Gd(n,!1);case"sg550":return Gd(n,!0);case"m249":return ly(n);default:return Ms(n,{})}}function _s(i,t={}){typeof t=="boolean"&&(t={silenced:t});let e=!!t.silenced;if(t.world){let n=i+(e?"s":"");if(!du.has(n)){let o=Xd(i,e);Kd(o),du.set(n,o)}let s=du.get(n),r=s.clone(!0);return r.userData={...s.userData},r}return Xd(i,e)}var yy={T:{sleeve:()=>ao(4868915),glove:3814960,cuff:2763300},CT:{sleeve:()=>ao(2042426),glove:2763824,cuff:1053720}};function My(i){let t=Ja(i);return new ce({map:t.map,normalMap:t.normalMap,normalScale:new K(.35,.35),roughness:.7,color:11579568})}function fu(i,t=1,e=.017){let n=new oe,s=(o,a,l,c)=>new wn(o,a,l,2,c),r=(o,a,l,c,h=0,d=0,u=0)=>{let f=new Zt(o,i);return f.position.set(a*t,l,c),f.rotation.set(h,d*t,u*t),n.add(f),f};r(s(.03,.086,.07,.012),e+.012,0,.012,0,.35,0);for(let o=0;o<4;o++){let a=.03-o*.021;r(s(.024,.019,.03,.008),e*.55,a,-e-.006,0,-.5,0),r(s(.026,.018,.022,.008),-e*.45,a-.002,-e*.9,0,.6,0),r(s(.02,.017,.016,.007),-e-.004,a-.003,-.002,0,1.3,0)}return r(s(.02,.022,.05,.009),-e*.3,.05,.012,-.4,-.6,0),r(s(.018,.02,.03,.008),-e-.004,.04,-.012,-.2,-.2,0),n.scale.setScalar(.9),n.userData.wrist=new A((e+.022)*t,.07,.06),n}function qd(i,t,e,n){let s=new oe,r=new oe;s.add(r);let o=new oe;o.position.y=-e,r.add(o);let a=new Zt(new fe(.046,.036,n,14),i);a.position.y=-n/2,o.add(a);let l=new Zt(new Ke(.047,14,10),i);o.add(l);for(let h=0;h<3;h++){let d=new Zt(new On(.043-h*.002,.005,6,16),i);d.rotation.x=Math.PI/2,d.position.y=-n*(.25+h*.12),o.add(d)}let c=new Zt(new fe(.037,.035,.035,14),t);return c.position.y=-n+.02,o.add(c),{sh:s,upper:r,lower:o,upperLen:e,lowerLen:n}}function Yd(i,t,e){let n=i.sh.position,s=i.upperLen,r=i.lowerLen,o=new A().copy(t).sub(n),a=o.length();a=Math.max(.05,Math.min(s+r-.001,a)),o.normalize();let l=(s*s+a*a-r*r)/(2*s*a),c=Math.sqrt(Math.max(0,1-l*l)),h=e.clone().addScaledVector(o,-e.dot(o)).normalize(),d=n.clone().addScaledVector(o,s*l).addScaledVector(h,s*c),u=d.clone().sub(n).normalize(),p=n.clone().addScaledVector(o,a).sub(d).normalize(),x=new A(0,-1,0),g=new Ne().setFromUnitVectors(x,u);i.upper.quaternion.copy(g);let m=new Ne().setFromUnitVectors(x,p);i.lower.quaternion.copy(g.clone().invert().multiply(m))}var el=class{constructor(){this.scene=new Vi,this.camera=new on(54,1,.01,10),this.scene.add(this.camera),this.hemi=new sr(16773852,6969928,1.1),this.scene.add(this.hemi),this.sun=new Xi(16773336,2.2),this.sun.position.set(.6,1.4,.4),this.scene.add(this.sun),this.fill=new Xi(12110079,.5),this.fill.position.set(-1,.3,-.5),this.scene.add(this.fill),this.flashLight=new ni(16756832,0,1.2,2),this.scene.add(this.flashLight),this.rig=new oe,this.scene.add(this.rig),this.key=null,this.gun=null,this.bob=0,this.kick=0,this.swayX=0,this.swayY=0,this.knifeAnim=0,this.knifeSide=1,this.cycleAnim=0,this.cycleDur=.5,this.landDip=0,this.prevGround=!0,this.prevVy=0,this.tilt=0,this.flashUntil=0;let t=new ei({map:Qa(),color:16769184,transparent:!0,blending:gn,depthWrite:!1});this.flash=new yi(t),this.flash.scale.set(.13,.13,1);let e=new _n({map:Od(),color:16765072,transparent:!0,blending:gn,depthWrite:!1,side:Je});this.flashSide=new oe;for(let s=0;s<2;s++){let r=new Zt(new ze(.22,.055),e);r.rotation.set(0,Math.PI/2,s*Math.PI/2),r.position.z=-.1,r.rotation.order="ZYX",this.flashSide.add(r)}this.flashGroup=new oe,this.flashGroup.add(this.flash,this.flashSide),this.flashGroup.visible=!1,this.brass=[];let n=new fe(.0045,.0045,.022,8);this.brassGeo=n,this.shellGeo=new fe(.009,.009,.06,10),this.brassMat=Zd().brass,this.shellMat=new ce({color:10491928,roughness:.5})}setEnvironment(t){this.scene.environment=t,this.scene.environmentIntensity=.7}setFlashTexture(){}setWeapon(t){let e=t.curId(),n=t.curGun(),s=!!(n&&n.silenced),r=e+":"+t.team+":"+(s?1:0);if(r===this.key)return;this.key=r,this.rig.clear();let o=je[e],a=_s(e,{silenced:s}),l=a.userData;this.ud=l,this.def=o,this.model=a;let c=yy[t.team],h=c.sleeve(),d=new ce({map:h.map,normalMap:h.normalMap,roughness:.95}),u=My(c.glove),f=new ce({color:c.cuff,roughness:.9}),p=new oe;p.add(a),this.mag=a.getObjectByName("mag"),this.magHome=this.mag?this.mag.position.clone():null,this.boltObj=a.getObjectByName("bolt"),this.boltHome=this.boltObj?this.boltObj.position.clone():null,this.boltRot=this.boltObj?this.boltObj.rotation.clone():null,this.pump=a.getObjectByName("pump"),this.pin=a.getObjectByName("pin");let x=fu(u,1,o.type==="knife"?.015:.017);x.position.copy(l.grip),l.knifeGrip?x.rotation.set(-Math.PI/2,0,-.2):l.nade?x.rotation.set(0,0,0):l.type==="c4"?x.rotation.set(0,0,Math.PI/2):x.rotation.set(l.gripAngle||.3,0,0),a.add(x);let g=null,m=l.foreKind;m&&m!=="none"&&m!=="pin"&&(g=fu(u,-1,.02),g.position.copy(l.fore),m==="under"||m==="pump"?g.rotation.set(-Math.PI/2,0,-Math.PI/2-.25):m==="vertical"?g.rotation.set(.1,0,0):m==="pistol"?g.rotation.set(.35,0,0):m==="dual"?g.rotation.set(l.gripAngle||.3,0,0):m==="pistol2"?g.rotation.set(.2,0,0):m==="strap"?g.rotation.set(-Math.PI/2,0,-Math.PI/2-.25):m==="c4"&&g.rotation.set(0,0,-Math.PI/2),(m==="pump"&&this.pump?this.pump:a).add(g),this.leftHome=g.position.clone(),this.leftParent=g.parent),m==="pin"&&(g=fu(u,-1,.006),g.position.copy(l.fore).add(new A(-.03,0,0)),g.rotation.set(0,0,.6),a.add(g),this.leftHome=g.position.clone(),this.leftParent=a),this.rightHand=x,this.leftHand=g,this.armR=qd(d,f,.36,.34),this.armL=g?qd(d,f,.36,.34):null,p.add(this.armR.sh),this.armL&&p.add(this.armL.sh),p.traverse(y=>{y.isMesh&&(y.castShadow=!1,y.receiveShadow=!1,y.frustumCulled=!1)}),this.flashGroup.position.copy(l.muzzle),a.add(this.flashGroup);let S=o.type==="rifle"||o.type==="mg"||o.type==="sniper"||o.type==="shotgun";this.flashGroup.scale.setScalar(s?.35:S?1.25:.8);let _=o.type;this.base=_==="pistol"?new A(.105,-.125,-.38):_==="knife"?new A(.15,-.15,-.33):_==="grenade"?new A(.14,-.14,-.34):_==="c4"?new A(0,-.2,-.4):e==="p90"?new A(.14,-.1,-.36):e==="mac10"||e==="tmp"?new A(.13,-.12,-.34):_==="sniper"?new A(.15,-.165,-.3):new A(.15,-.155,-.3),e==="elite"&&this.base.set(0,-.125,-.38),this.baseRot=_==="knife"?new He(.15,.25,.1):_==="grenade"?new He(.2,.2,0):new He(0,.035,0),this.shR=new A(.26,-.55,.05),this.shL=new A(-.12,-.58,-.1),_==="pistol"&&e!=="elite"&&this.shL.set(-.05,-.58,0),e==="elite"&&(this.shR.set(.22,-.56,0),this.shL.set(-.22,-.56,0)),this.armR.sh.position.copy(this.shR),this.armL&&this.armL.sh.position.copy(this.shL),this.gun=p,this.rig.add(p),this.cycleAnim=0,this.kick=0,this.drawStart=performance.now()}fire(){this.kick=1,this.flashUntil=performance.now()+42,this.flash.material.rotation=Math.random()*6,this.flashSide.rotation.z=Math.random()*3;let t=this.def;t&&(t.bolt||this.ud&&this.ud.pump)&&(this.cycleAnim=1,this.cycleDur=Math.max(.4,(t.cycle||1)*.8)),t&&t.type!=="knife"&&t.type!=="grenade"&&!(this.ud&&(this.ud.pump||this.ud.boltAction))&&this.ejectBrass(!1)}ejectBrass(t){if(!this.model||this.brass.length>24)return;let e=new Zt(t?this.shellGeo:this.brassGeo,t?this.shellMat:this.brassMat);e.frustumCulled=!1,this.model.updateMatrixWorld(!0),e.position.copy(this.model.localToWorld(this.ud.eject.clone())),this.scene.add(e),this.brass.push({m:e,v:new A(.9+Math.random()*.5,.9+Math.random()*.4,.2+Math.random()*.3),w:new A(Math.random()*20,Math.random()*20,Math.random()*20),t:0})}knife(t=1){this.knifeAnim=1,this.knifeSide=t}update(t,e,n,s,r){if(!this.gun)return;let o=e.curDef(),a=Math.hypot(e.vel.x,e.vel.z),l=e.onGround?1:0;l&&!this.prevGround&&(this.landDip=Math.min(1,Math.abs(this.prevVy)/8)),this.prevGround=!!l,this.prevVy=e.vel.y,this.landDip=Math.max(0,this.landDip-t*4),this.bob+=t*a*1.55*l;let c=Math.min(1,a/6)*l,h=Math.min(1,t*9);this.swayX+=(Math.max(-.05,Math.min(.05,-s*5e-4))-this.swayX)*h,this.swayY+=(Math.max(-.05,Math.min(.05,r*5e-4))-this.swayY)*h;let d=Math.cos(e.yaw),u=Math.sin(e.yaw),f=e.vel.x*d-e.vel.z*u;this.tilt+=(-f/6*.06-this.tilt)*h,this.kick=Math.max(0,this.kick-t*11),this.knifeAnim=Math.max(0,this.knifeAnim-t*3.2),this.cycleAnim=Math.max(0,this.cycleAnim-t/this.cycleDur);let p=0,x=0,g=0,m=0,S=0;if(n<e.switchEnd){let P=Math.min(1,(e.switchEnd-n)/(o.draw||.6)),N=P*P;p+=N*.22,x-=N*.9,m+=N*.3}let _=0,y=0;if(n<e.reloadEnd&&!o.shellReload){let P=1-(e.reloadEnd-n)/o.reload,N=Math.sin(Math.min(1,P*1.15)*Math.PI);m+=N*.45,x+=N*.12,p+=N*.035,P<.15?(y=P/.15,_=0):P<.4?(y=1,_=(P-.15)/.25*.25):P<.6?(y=1,_=.25):P<.82?(y=1,_=.25*(1-(P-.6)/.22)):(y=1-(P-.82)/.18,_=0,this.boltObj&&P>.86&&P<.97&&(this.boltObj.position.z=this.boltHome.z+Math.sin((P-.86)/.11*Math.PI)*.05)),this.ud.type==="pistol"&&!this.ud.dual&&(y=Math.min(1,y*1.4))}else this.boltObj&&!this.ud.boltAction&&this.boltObj.position.copy(this.boltHome);if(n<e.reloadEnd&&o.shellReload){let P=n*2.2%1;m+=.25,x+=.1,p+=.02,y=-1,_=P,P<.05&&!this._shellPhase&&(this._shellPhase=!0),P>.5&&(this._shellPhase=!1)}if(this.mag&&this.magHome&&(this.mag.position.copy(this.magHome),y>=0&&(this.mag.position.y-=_,this.mag.position.z+=_*.25,this.mag.visible=!(_>.24&&_<=.25&&y===1))),this.leftHand&&this.leftHome){let P=this.leftHand;if(P.position.copy(this.leftHome),y>0&&this.ud.magPos){let N=this.ud.magPos.clone();this.leftParent!==this.model&&this.leftParent.worldToLocal(this.model.localToWorld(N)),N.y-=_,N.z+=_*.25,N.x-=.01,P.position.lerp(N,y)}else if(y<0){let N=new A(0,-.06,-.06),H=Math.sin(_*Math.PI);P.position.lerp(N.add(new A(0,-.04*(1-H),.05*(1-H))),.85)}}if(this.cycleAnim>0){let P=1-this.cycleAnim,N=Math.sin(Math.min(1,P/.9)*Math.PI);if(this.pump&&(this.pump.position.z=N*.08,P>.45&&!this._ejected&&(this._ejected=!0,this.ejectBrass(!0))),this.boltObj&&this.ud.boltAction){let H=Math.min(1,P/.25),B=P<.25?0:Math.sin(Math.min(1,(P-.25)/.6)*Math.PI);this.boltObj.rotation.z=this.boltRot.z-(P<.85?H:Math.max(0,1-(P-.85)/.15))*1.2,this.boltObj.position.z=this.boltHome.z+B*.08,P>.5&&!this._ejected&&(this._ejected=!0,this.ejectBrass(!1)),m+=N*.15,x+=N*.06}x+=N*.05}else this._ejected=!1,this.pump&&(this.pump.position.z=0),this.boltObj&&this.ud.boltAction&&(this.boltObj.rotation.copy(this.boltRot),this.boltObj.position.copy(this.boltHome));if(this.ud.nade)if(e.throwAt&&n<e.throwAt+.35){let P=Math.max(0,Math.min(1,(n-e.throwAt+.3)/.55));x+=P<.5?-P*1:-.5+(P-.5)*4,S+=P<.5?P*.18:.09-(P-.5)*.6,p+=P>.6?(P-.6)*.4:0,this.pin&&(this.pin.visible=!1)}else this.pin&&(this.pin.visible=!0);let E=this.kick*this.kick,b=o.type==="sniper"||o.type==="shotgun"||e.curId()==="deagle"?1.8:o.type==="pistol"?1.2:1;S+=E*.03*b,x+=E*.06*b;let w=this.base,T=Math.sin(this.bob*2)*.006*c,v=Math.sin(this.bob)*.01*c,M=this.gun;if(M.position.set(w.x+v+this.swayX,w.y-p+T+this.swayY-e.crouchAmt*.008-this.landDip*.03,w.z+S),M.rotation.set(this.baseRot.x+x+this.swayY*1.5,this.baseRot.y+g+this.swayX*1.5,this.baseRot.z+m+this.tilt+v*2),this.knifeAnim>0){let P=1-this.knifeAnim,N=Math.sin(Math.min(1,P*1.6)*Math.PI),H=this.knifeSide;M.rotation.x+=-N*.5,M.rotation.y+=N*1.1*H,M.rotation.z+=-N*.8*H,M.position.x-=N*.14*H,M.position.z-=N*.08}M.updateMatrixWorld(!0);let C=this.rightHand.localToWorld(this.rightHand.userData.wrist.clone());if(M.worldToLocal(C),this.armR.sh.position.copy(M.worldToLocal(this.rig.localToWorld(this.shR.clone()))),Yd(this.armR,C,new A(1,-.6,.3)),this.armL){let P=this.leftHand.localToWorld(this.leftHand.userData.wrist.clone());M.worldToLocal(P),this.armL.sh.position.copy(M.worldToLocal(this.rig.localToWorld(this.shL.clone()))),Yd(this.armL,P,new A(-1,-.8,.2))}let L=performance.now()<this.flashUntil;this.flashGroup.visible=L,this.flashLight.intensity=L?6:0,L&&this.model.localToWorld(this.flashLight.position.copy(this.ud.muzzle));for(let P=this.brass.length-1;P>=0;P--){let N=this.brass[P];N.t+=t,N.v.y-=6*t,N.m.position.addScaledVector(N.v,t),N.m.rotation.x+=N.w.x*t,N.m.rotation.y+=N.w.y*t,N.m.rotation.z+=N.w.z*t,N.t>.7&&(this.scene.remove(N.m),this.brass.splice(P,1))}}};var wi=new Map;function Ss(i,t,e={}){if(wi.has(i))return wi.get(i);let n=t(),s=new ce({map:n.map,normalMap:n.normalMap,roughness:.9,...e});return wi.set(i,s),s}function Ei(i,t){return wi.has(i)||wi.set(i,new ce(t)),wi.get(i)}var kt={camo:i=>Ss("camo"+i,()=>ro(i)),fab:i=>Ss("fab"+i,()=>ao(i)),knit:i=>Ss("knit"+i,()=>Id(i)),web:i=>Ss("web"+i,()=>Ld(i),{roughness:.85}),lea:i=>Ss("lea"+i,()=>Ja(i),{roughness:.7}),skin:i=>Ss("skin"+i,()=>Ud(i),{roughness:.65}),shemagh:()=>Ss("shem",()=>Dd()),rubber:()=>Ei("rubber",{color:1447446,roughness:.85}),plastic:i=>Ei("pl"+i,{color:i,roughness:.55,metalness:.05}),helmet:i=>Ei("helm"+i,{color:i,roughness:.72,metalness:.08}),lens:(i,t)=>Ei("lens"+i+t,{color:i,roughness:.05,metalness:.6,transparent:!0,opacity:t}),eye:()=>Ei("eye",{color:14472396,roughness:.25}),iris:()=>Ei("iris",{color:2760472,roughness:.2}),metal:()=>Ei("cmetal",{color:3815996,roughness:.4,metalness:.8}),patch:i=>{let t="patch"+i;return wi.has(t)||wi.set(t,new ce({map:Nd(i),roughness:.9})),wi.get(t)},c4:()=>Ei("c4",{color:14209724,roughness:.8}),tape:()=>Ei("tape",{color:3159612,roughness:.6})},_y={T:[{top:()=>kt.fab(4868915),pants:()=>kt.camo("desert"),rig:9075288,head:"balaclava",headCol:1710618,boots:8020032,gloves:1907997,skin:12094056},{top:()=>kt.fab(2302755),pants:()=>kt.camo("wood"),rig:4935734,head:"shemagh",boots:4863528,gloves:3813926,skin:10843990},{top:()=>kt.lea(5192234),pants:()=>kt.fab(2896962),rig:2039583,head:"balaclava",headCol:2763304,shades:!0,boots:1907224,gloves:1907997,skin:13145978},{top:()=>kt.camo("desert"),pants:()=>kt.camo("desert"),rig:7036741,head:"shemagh",boots:9072720,gloves:5917237,skin:10119754}],CT:[{top:()=>kt.fab(2832978),pants:()=>kt.fab(2832978),vest:1975340,helmet:2239028,eyes:"goggles",boots:1315860,gloves:1381653,skin:13672576},{top:()=>kt.fab(2500910),pants:()=>kt.fab(2500910),vest:1711394,helmet:1909030,eyes:"visor",boots:1315860,gloves:1381653,skin:12882546},{top:()=>kt.camo("urban"),pants:()=>kt.camo("urban"),vest:1909547,helmet:2304563,eyes:"glasses",boots:1315860,gloves:1579032,skin:14200976}]};function wt(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=1,h=1,d=1){let u=new Zt(t,e);return u.position.set(n,s,r),u.rotation.set(o,a,l),u.scale.set(c,h,d),u.castShadow=!0,u.receiveShadow=!0,u.userData.part=!0,i.add(u),u}var re=(i,t,e,n=.02,s=2)=>new wn(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),ii=(i,t,e,n=12)=>new fe(i,t,e,n),si=(i,t=14,e=10)=>new Ke(i,t,e);function Qd(i){let t=new Map,e=[];for(let n of i.children){if(!n.isMesh||!n.userData.part||n.material.transparent)continue;n.updateMatrix();let s=n.geometry.clone().applyMatrix4(n.matrix);for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);let r=s.index?s.toNonIndexed():s;t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(r),e.push(n)}for(let n of e)i.remove(n);for(let[n,s]of t){let r=Ki(s,!1),o=new Zt(r,n);o.castShadow=!0,o.receiveShadow=!0,i.add(o)}for(let n of i.children)n.isMesh||Qd(n)}var xM=new A(0,1,0),jd=new A(0,-1,0),Sy=new A,by=new A,vM=new Ne,yM=new Ne,MM=new Wt;function Jd(i,t,e,n,s,r,o,a){let l=Sy.copy(s).sub(n),c=l.length();c=Math.max(.05,Math.min(r+o-.002,c)),l.normalize();let h=(r*r+c*c-o*o)/(2*r*c),d=Math.sqrt(Math.max(0,1-h*h)),u=by.copy(a).addScaledVector(l,-a.dot(l)).normalize(),f=new A().copy(n).addScaledVector(l,r*h).addScaledVector(u,r*d),p=f.clone().sub(n).normalize(),g=new A().copy(n).addScaledVector(l,c).sub(f).normalize(),m=new Ne().setFromUnitVectors(jd,p);i.quaternion.copy(m);let S=new Ne().setFromUnitVectors(jd,g);return t.quaternion.copy(m.clone().invert().multiply(S)),e&&e.quaternion.identity(),S}function $d(i,t=0){let e=_y[i],n=e[t%e.length],s=n.top(),r=n.pants(),o=kt.lea(n.gloves),a=kt.lea(n.boots),l=kt.skin(n.skin),c=new oe,h=new oe;c.add(h);let d=new oe;d.position.y=.98,h.add(d),wt(d,re(.33,.2,.21,.07,3),r,0,0,0),wt(d,re(.35,.05,.23,.02),kt.web(i==="T"?2762272:1053204),0,.09,0),wt(d,re(.05,.04,.02,.005),kt.metal(),0,.09,-.118);let u={};for(let v of[-1,1]){let M=new oe;M.position.set(v*.095,-.04,0),d.add(M),wt(M,ii(.088,.066,.45,12),r,0,-.225,0),wt(M,si(.09,12,8),r,0,0,0),wt(M,re(.04,.13,.11,.015),r,v*.075,-.24,0);let C=new oe;C.position.y=-.45,M.add(C),wt(C,ii(.064,.05,.42,12),r,0,-.21,0),wt(C,si(.066,12,8),r,0,0,0),i==="CT"&&wt(C,re(.11,.13,.05,.02),kt.rubber(),0,-.04,-.055);let L=new oe;L.position.y=-.42,C.add(L),wt(L,ii(.058,.062,.12,12),a,0,-.02,0),wt(L,re(.11,.08,.27,.035,3),a,0,-.05,-.055),wt(L,re(.115,.025,.28,.01),kt.rubber(),0,-.085,-.055),u[v]={thigh:M,shin:C,foot:L}}i==="CT"&&(wt(u[1].thigh,re(.06,.17,.12,.02),kt.web(n.vest),.09,-.2,0),wt(u[1].thigh,re(.03,.07,.04,.01),kt.plastic(1710618),.1,-.08,.02));let f=new oe;f.position.y=.09,d.add(f),wt(f,re(.31,.24,.19,.08,3),s,0,.1,0);let p=new oe;if(p.position.y=.2,f.add(p),wt(p,re(.37,.3,.22,.09,3),s,0,.1,0),wt(p,si(.075,12,8),s,-.18,.2,0),wt(p,si(.075,12,8),s,.18,.2,0),wt(p,ii(.05,.055,.1,10),l,0,.29,0),i==="CT"){let v=kt.web(n.vest);wt(p,re(.34,.34,.06,.02),v,0,.08,-.125),wt(p,re(.34,.36,.06,.02),v,0,.09,.125),wt(p,re(.4,.15,.25,.03),v,0,-.03,0);for(let L of[-1,1])wt(p,re(.07,.03,.26,.01),v,L*.11,.255,0);for(let L=0;L<3;L++)wt(p,re(.07,.11,.05,.012),v,-.09+L*.09,-.02,-.17);wt(p,re(.06,.1,.045,.012),v,.12,.13,-.165),wt(p,re(.035,.09,.03,.008),kt.plastic(1052688),.13,.2,-.17),wt(p,ii(.004,.004,.16,4),kt.plastic(657930),.13,.3,-.17);let M=wt(p,new ze(.28,.07),kt.patch("POLIZEI"),0,.17,.157);M.userData.part=!1;let C=wt(p,new ze(.17,.042),kt.patch("POLIZEI"),-.06,.15,-.157,0,Math.PI,0);C.userData.part=!1}else{let v=kt.web(n.rig);for(let M of[-1,1])wt(p,re(.06,.02,.28,.008),v,M*.1,.24,0,0,0,M*.15);wt(p,re(.33,.17,.07,.02),v,0,0,-.13);for(let M=0;M<3;M++)wt(p,re(.075,.16,.05,.015),v,-.09+M*.09,0,-.175);for(let M=0;M<3;M++)wt(p,re(.045,.06,.02,.006),kt.plastic(2763306),-.09+M*.09,.095,-.175);wt(p,re(.36,.05,.24,.015),v,0,-.08,0)}let x=new oe;x.position.y=.33,p.add(x);let g=n.head==="shemagh"?kt.shemagh():kt.knit(n.headCol||1710618);wt(x,si(.105,22,16),g,0,.1,.005,0,0,0,1,1.17,1.08),wt(x,ii(.055,.065,.1,12),g,0,-0,.01);let m=new Ke(.1065,20,4,Math.PI*.5+.55,Math.PI-1.1,Math.PI*.43,Math.PI*.1);wt(x,m,l,0,.1,.005,0,0,0,1,1.17,1.08);for(let v of[-1,1])wt(x,si(.013,8,6),kt.eye(),v*.037,.115,-.106),wt(x,si(.0075,8,6),kt.iris(),v*.037,.115,-.118);if(wt(x,si(.022,8,6),g,0,.085,-.112,0,0,0,.8,1.1,.9),n.head==="shemagh"&&(wt(x,re(.16,.2,.05,.02),g,0,-.04,.1,.3,0,0),wt(x,new On(.105,.025,8,20),g,0,.19,0,Math.PI/2,0,0,1,1.1,1)),n.shades){for(let v of[-1,1])wt(x,re(.045,.028,.01,.006),kt.lens(1052688,.95),v*.037,.118,-.126);wt(x,re(.11,.008,.008,.003),kt.metal(),0,.128,-.127)}if(i==="CT"){let v=kt.helmet(n.helmet);wt(x,new Ke(.138,26,14,0,Math.PI*2,0,Math.PI*.52),v,0,.135,.01,0,0,0,1,.92,1.1),wt(x,new On(.137,.008,6,30),v,0,.13,.01,Math.PI/2,0,0,1,1.1,1);for(let M of[-1,1])wt(x,re(.015,.03,.12,.005),kt.plastic(2236962),M*.138,.15,0),wt(x,ii(.05,.05,.035,14),kt.plastic(2105376),M*.122,.085,.01,0,0,Math.PI/2);if(wt(x,re(.06,.04,.025,.008),kt.plastic(2105376),0,.22,-.135),n.eyes==="goggles"){wt(x,new On(.128,.012,6,28,Math.PI*1.1),kt.rubber(),0,.12,0,Math.PI/2,0,Math.PI*.95+Math.PI/2-.15);let M=wt(x,re(.13,.045,.02,.012),kt.lens(13148224,.55),0,.118,-.128);M.userData.part=!1}else if(n.eyes==="visor"){let M=wt(x,new Ke(.15,22,10,Math.PI*.5+.35,Math.PI-.7,Math.PI*.32,Math.PI*.3),kt.lens(2240570,.45),0,.12,0,0,0,0,1,1,1.07);M.userData.part=!1}else for(let M of[-1,1]){let C=wt(x,re(.048,.03,.01,.007),kt.lens(3357248,.85),M*.038,.118,-.127);C.userData.part=!1}}let S={};for(let v of[-1,1]){let M=new oe;M.position.set(v*.2,.2,0),p.add(M);let C=new oe;M.add(C),wt(C,ii(.06,.05,.3,12),s,0,-.15,0),wt(C,si(.062,12,8),s,0,0,0),i==="T"&&wt(C,re(.03,.08,.06,.01),kt.web(n.rig),v*.055,-.08,0);let L=new oe;L.position.y=-.3,C.add(L),wt(L,ii(.05,.04,.27,12),s,0,-.135,0),wt(L,si(.052,12,8),s,0,0,0),i==="CT"&&wt(L,re(.09,.09,.05,.02),kt.rubber(),0,-.01,.045),wt(L,ii(.042,.04,.06,10),o,0,-.25,0);let P=new oe;P.position.y=-.28,L.add(P),wt(P,re(.04,.095,.085,.018),o,0,-.045,0),wt(P,re(.045,.06,.075,.018),o,-v*.01,-.1,-.012,.6,0,0),wt(P,re(.03,.055,.03,.012),o,-v*.025,-.04,-.045,.4,0,-v*.4),S[v]={sh:M,upper:C,lower:L,hand:P}}let _=new oe;_.position.set(0,.2,0),p.add(_);let y=new oe;_.add(y);let E=new oe;p.add(E),E.position.set(0,.06,.2);for(let v=0;v<3;v++)wt(E,re(.07,.2,.06,.01),kt.c4(),-.075+v*.075,0,0);wt(E,re(.24,.035,.07,.005),kt.tape(),0,.05,0),wt(E,re(.24,.035,.07,.005),kt.tape(),0,-.06,0),wt(E,re(.1,.06,.03,.008),kt.plastic(2236962),0,0,.04),E.visible=!1;let b=new oe;d.add(b),b.position.set(-.17,.02,.06),wt(b,re(.07,.12,.12,.015),kt.web(1713720),0,0,0),b.visible=!1,Qd(c);let w=new yi(new ei({map:Qa(),color:16765072,blending:gn,depthWrite:!1,transparent:!0}));return w.scale.set(.35,.35,1),w.visible=!1,c.add(w),{root:c,body:h,pelvis:d,spine:f,chest:p,head:x,aim:_,gunHolder:y,legs:u,arms:S,backpack:E,kit:b,flash:w,gun:null,gunKey:null,gunType:null,phase:0,deathT:0,flashUntil:0,flinch:0,kick:0,setWeapon(v,M){let C=v?v+(M?"s":""):null;if(C===this.gunKey)return;if(this.gunKey=C,y.clear(),this.gun=null,!v){this.gunType=null;return}let L=_s(v,{silenced:M,world:!0});L.traverse(H=>{H.isMesh&&(H.castShadow=!0)}),y.add(L),this.gun=L,this.gunType=je[v].type;let P=this.gunType,N=P==="pistol"?[0,-.02,-.4]:P==="knife"?[.17,-.2,-.26]:P==="grenade"?[.17,-.12,-.28]:P==="c4"?[0,-.22,-.3]:[.065,-.035,-.17];y.position.set(...N),y.rotation.set(P==="knife"?-.9:0,0,0)},fire(){this.flashUntil=performance.now()+50,this.kick=1},hit(){this.flinch=1},muzzleWorld(v){return this.gun?this.gun.localToWorld(v.copy(this.gun.userData.muzzle)):c.getWorldPosition(v)},update(v,M,C){if(c.position.copy(v.pos),c.rotation.y=v.yaw,!v.alive){this.updateDeath(v,M);return}this.deathT=0,h.rotation.set(0,0,0),h.position.set(0,0,0),y.visible=!0;let L=v.crouchAmt,P=Math.hypot(v.vel.x,v.vel.z),N=Math.min(1,P/5.5),H=Math.cos(v.yaw),B=Math.sin(v.yaw),Y=v.vel.x*H-v.vel.z*B,k=v.vel.x*B+v.vel.z*H,j=Math.hypot(Y,k)||1,it=Y/j,ut=k/j,Dt=.7+.25*N;v.onGround&&(this.phase+=P*M*Math.PI/Dt);let Jt=Math.abs(Math.sin(this.phase))*.035*N;d.position.y=.98-L*.4-Jt+(v.onGround?0:.02);for(let pt of[-1,1]){let Tt=u[pt],At=this.phase+(pt>0?Math.PI:0),$t=Math.sin(At)*.32*N,$=Math.max(0,Math.cos(At))*.14*N,lt=pt*(.11+L*.04)+it*$t,U=ut*$t+(L>.5&&pt>0?.18*L:-.02*L),Pt=.085+$;v.onGround||(Pt=.3+(pt>0?.08:0),U=pt>0?.08:-.12);let st=new A(Tt.thigh.position.x,Tt.thigh.position.y,0),yt=new A(lt,Pt-d.position.y,U),ct=new A(pt*.12,0,-1),Ft=Jd(Tt.thigh,Tt.shin,null,st,yt,.45,.42,ct);Tt.foot.quaternion.copy(Ft).invert()}let G=this.gunType&&["rifle","sniper","mg","smg","shotgun"].includes(this.gunType)?-.35:0,nt=v.pitch;this.flinch=Math.max(0,this.flinch-M*5),this.kick=Math.max(0,this.kick-M*12),f.rotation.set(L*.22+nt*.22+this.flinch*.15,G*.4,0),p.rotation.set(nt*.1,G*.6,0),x.rotation.set(-L*.12+nt*.35,-G,0),_.rotation.order="YXZ",_.rotation.set(nt*.68-L*.22-this.flinch*.15+this.kick*.06,-G,0),_.position.z=this.kick*.03;let vt=0;if(v.reloadEnd>C){let pt=v.curDef(),Tt=1-(v.reloadEnd-C)/pt.reload;vt=Math.sin(Math.min(1,Math.max(0,Tt))*Math.PI),_.rotation.x-=vt*.5,_.rotation.z=vt*.4}else _.rotation.z=0;v.throwAt&&C<v.throwAt+.3&&(_.rotation.x+=Math.sin(Math.min(1,(C-v.throwAt+.25)*2)*Math.PI)*1.2),c.updateMatrixWorld(!0);let rt=this.gun;for(let pt of[-1,1]){let Tt=S[pt],At;if(rt){let U=pt>0?rt.userData.grip:rt.userData.fore;At=rt.localToWorld(U.clone()),pt<0&&vt>.2&&(At=p.localToWorld(new A(-.05,-.05-vt*.1,-.2)))}else At=p.localToWorld(new A(pt*.22,-.35,-.05));p.worldToLocal(At),At.y+=.04;let $t=Tt.sh.position.clone(),$=new A(pt*.7,-1,.35),lt=Jd(Tt.upper,Tt.lower,Tt.hand,$t,At,.3,.28,$)}E.visible=!!v.hasBomb,b.visible=!!v.hasKit,performance.now()<this.flashUntil&&rt?(w.visible=!0,c.worldToLocal(this.muzzleWorld(w.position)),w.material.rotation=Math.random()*6):w.visible=!1},updateDeath(v,M){this.deathT=Math.min(1,this.deathT+M*1.25);let C=this.deathT,L=Math.min(1,C*2.2),P=C*C*(3-2*C),N=v.deathDir||1;y.visible=!1,w.visible=!1,d.position.y=.98-L*.55+P*0,h.rotation.set(N*P*(Math.PI/2-.05),0,(N>0?.2:-.2)*P),h.position.y=P*.12;for(let H of[-1,1]){let B=u[H];B.thigh.quaternion.setFromEuler(new He(-L*(N>0?.9:.3)*(H>0?1:.6),0,H*.15*P)),B.shin.quaternion.setFromEuler(new He(L*(N>0?1.4:.5)*(H>0?1:.7),0,0)),B.foot.quaternion.identity();let Y=S[H];Y.upper.quaternion.setFromEuler(new He(-.3-P*1.2*N,0,H*(.4+P*.9))),Y.lower.quaternion.setFromEuler(new He(-.3-P*.5,0,0))}f.rotation.set(-P*.2*N,0,0),p.rotation.set(0,0,0),x.rotation.set(-P*.5*N,Math.sin(v.id)*.6*P,0)},dispose(){c.parent&&c.parent.remove(c)}}}var ji={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ey=new $s(-1,1,1,-1,0,1),pu=class extends Me{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},wy=new pu,kn=class{constructor(t){this._mesh=new Zt(wy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ey)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nl=class extends un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ln.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new kn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var co=class extends un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},il=class extends un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new K);this._width=n.width,this._height=n.height,e=new Fe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nl(ji),this.copyPass.material.blending=Qe,this.clock=new Ba}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}co!==void 0&&(o instanceof co?n=!0:o instanceof il&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new K);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ho=class extends un{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var tf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fr=class i extends un{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new K(t.x,t.y):new K(256,256),this.clearColor=new zt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fe(r,o,{type:nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Fe(r,o,{type:nn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Fe(r,o,{type:nn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=tf;this.highPassUniforms=ln.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new K(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ji;this.copyUniforms=ln.clone(h.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new zt,this.oldClearAlpha=1,this.basic=new _n,this.fsQuad=new kn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new K(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new K(.5,.5)},direction:{value:new K(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};fr.BlurDirectionX=new K(1,0);fr.BlurDirectionY=new K(0,1);var ef={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var rl=class extends un{constructor(){super();let t=ef;this.uniforms=ln.clone(t.uniforms),this.material=new La({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new kn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ah?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ch?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ih&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var uo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new K},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Wt},cameraProjectionMatrixInverse:{value:new Wt},cameraWorldMatrix:{value:new Wt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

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
		}`},fo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ol={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function nf(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Ty(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new A(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new hs(s,t,t);return r.wrapS=Mn,r.wrapT=Mn,r.needsUpdate=!0,r}function Ty(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var po={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:mu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new K},cameraProjectionMatrixInverse:{value:new Wt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function mu(i,t,e){let n=Ay(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Ay(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new A(Math.cos(r),Math.sin(r),o))}return n}var al=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,p=t-u,x=e-f,g,m;p>x?(g=1,m=0):(g=0,m=1);let S=p-g+h,_=x-m+h,y=p-1+2*h,E=x-1+2*h,b=l&255,w=c&255,T=this.perm[b+this.perm[w]]%12,v=this.perm[b+g+this.perm[w+m]]%12,M=this.perm[b+1+this.perm[w+1]]%12,C=.5-p*p-x*x;C<0?n=0:(C*=C,n=C*C*this.dot(this.grad3[T],p,x));let L=.5-S*S-_*_;L<0?s=0:(L*=L,s=L*L*this.dot(this.grad3[v],S,_));let P=.5-y*y-E*E;return P<0?r=0:(P*=P,r=P*P*this.dot(this.grad3[M],y,E)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(n+c),f=1/6,p=(h+d+u)*f,x=h-p,g=d-p,m=u-p,S=t-x,_=e-g,y=n-m,E,b,w,T,v,M;S>=_?_>=y?(E=1,b=0,w=0,T=1,v=1,M=0):S>=y?(E=1,b=0,w=0,T=1,v=0,M=1):(E=0,b=0,w=1,T=1,v=0,M=1):_<y?(E=0,b=0,w=1,T=0,v=1,M=1):S<y?(E=0,b=1,w=0,T=0,v=1,M=1):(E=0,b=1,w=0,T=1,v=1,M=0);let C=S-E+f,L=_-b+f,P=y-w+f,N=S-T+2*f,H=_-v+2*f,B=y-M+2*f,Y=S-1+3*f,k=_-1+3*f,j=y-1+3*f,it=h&255,ut=d&255,Dt=u&255,Jt=this.perm[it+this.perm[ut+this.perm[Dt]]]%12,G=this.perm[it+E+this.perm[ut+b+this.perm[Dt+w]]]%12,nt=this.perm[it+T+this.perm[ut+v+this.perm[Dt+M]]]%12,vt=this.perm[it+1+this.perm[ut+1+this.perm[Dt+1]]]%12,rt=.6-S*S-_*_-y*y;rt<0?s=0:(rt*=rt,s=rt*rt*this.dot3(this.grad3[Jt],S,_,y));let pt=.6-C*C-L*L-P*P;pt<0?r=0:(pt*=pt,r=pt*pt*this.dot3(this.grad3[G],C,L,P));let Tt=.6-N*N-H*H-B*B;Tt<0?o=0:(Tt*=Tt,o=Tt*Tt*this.dot3(this.grad3[nt],N,H,B));let At=.6-Y*Y-k*k-j*j;return At<0?a=0:(At*=At,a=At*At*this.dot3(this.grad3[vt],Y,k,j)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,u,f,p,x=(t+e+n+s)*l,g=Math.floor(t+x),m=Math.floor(e+x),S=Math.floor(n+x),_=Math.floor(s+x),y=(g+m+S+_)*c,E=g-y,b=m-y,w=S-y,T=_-y,v=t-E,M=e-b,C=n-w,L=s-T,P=v>M?32:0,N=v>C?16:0,H=M>C?8:0,B=v>L?4:0,Y=M>L?2:0,k=C>L?1:0,j=P+N+H+B+Y+k,it=o[j][0]>=3?1:0,ut=o[j][1]>=3?1:0,Dt=o[j][2]>=3?1:0,Jt=o[j][3]>=3?1:0,G=o[j][0]>=2?1:0,nt=o[j][1]>=2?1:0,vt=o[j][2]>=2?1:0,rt=o[j][3]>=2?1:0,pt=o[j][0]>=1?1:0,Tt=o[j][1]>=1?1:0,At=o[j][2]>=1?1:0,$t=o[j][3]>=1?1:0,$=v-it+c,lt=M-ut+c,U=C-Dt+c,Pt=L-Jt+c,st=v-G+2*c,yt=M-nt+2*c,ct=C-vt+2*c,Ft=L-rt+2*c,Mt=v-pt+3*c,D=M-Tt+3*c,R=C-At+3*c,V=L-$t+3*c,J=v-1+4*c,et=M-1+4*c,Q=C-1+4*c,It=L-1+4*c,dt=g&255,xt=m&255,Qt=S&255,ot=_&255,Rt=a[dt+a[xt+a[Qt+a[ot]]]]%32,Vt=a[dt+it+a[xt+ut+a[Qt+Dt+a[ot+Jt]]]]%32,Xt=a[dt+G+a[xt+nt+a[Qt+vt+a[ot+rt]]]]%32,Ct=a[dt+pt+a[xt+Tt+a[Qt+At+a[ot+$t]]]]%32,ae=a[dt+1+a[xt+1+a[Qt+1+a[ot+1]]]]%32,Yt=.6-v*v-M*M-C*C-L*L;Yt<0?h=0:(Yt*=Yt,h=Yt*Yt*this.dot4(r[Rt],v,M,C,L));let he=.6-$*$-lt*lt-U*U-Pt*Pt;he<0?d=0:(he*=he,d=he*he*this.dot4(r[Vt],$,lt,U,Pt));let z=.6-st*st-yt*yt-ct*ct-Ft*Ft;z<0?u=0:(z*=z,u=z*z*this.dot4(r[Xt],st,yt,ct,Ft));let ft=.6-Mt*Mt-D*D-R*R-V*V;ft<0?f=0:(ft*=ft,f=ft*ft*this.dot4(r[Ct],Mt,D,R,V));let Z=.6-J*J-et*et-Q*Q-It*It;return Z<0?p=0:(Z*=Z,p=Z*Z*this.dot4(r[ae],J,et,Q,It)),27*(h+d+u+f+p)}};var pr=class i extends un{constructor(t,e,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nf(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Fe(this.width,this.height,{type:nn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new me({defines:Object.assign({},uo.defines),uniforms:ln.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,blending:Qe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ua,this.normalMaterial.blending=Qe,this.pdMaterial=new me({defines:Object.assign({},po.defines),uniforms:ln.clone(po.uniforms),vertexShader:po.vertexShader,fragmentShader:po.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new me({defines:Object.assign({},fo.defines),uniforms:ln.clone(fo.uniforms),vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader,blending:Qe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new me({uniforms:ln.clone(ji.uniforms),vertexShader:ji.vertexShader,fragmentShader:ji.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Fa,blendDst:rr,blendEquation:Nn,blendSrcAlpha:Oa,blendDstAlpha:rr,blendEquationAlpha:Nn}),this.blendMaterial=new me({uniforms:ln.clone(ol.uniforms),vertexShader:ol.vertexShader,fragmentShader:ol.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Th,blendSrc:Fa,blendDst:rr,blendEquation:Nn,blendSrcAlpha:Oa,blendDstAlpha:rr,blendEquationAlpha:Nn}),this.fsQuad=new kn(null),this.originalClearColor=new zt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new er,this.depthTexture.format=Hi,this.depthTexture.type=Fi,this.normalRenderTarget=new Fe(this.width,this.height,{minFilter:$e,magFilter:$e,type:nn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=mu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Qe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Qe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Qe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Qe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Qe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new al,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new hs(s,t,t,In,Yn);return r.wrapS=Mn,r.wrapT=Mn,r.needsUpdate=!0,r}};pr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var mo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new K(1/1024,1/512)}},vertexShader:`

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

		}`},go={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new K(1/1024,1/512)}},vertexShader:`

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

		}`},ll={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new K(1/1024,1/512)}},vertexShader:`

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

		}`};var cl=class extends un{constructor(t,e){super(),this.edgesRT=new Fe(t,e,{depthBuffer:!1,type:nn}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Fe(t,e,{depthBuffer:!1,type:nn}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new hn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=zn,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new hn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=$e,this.searchTexture.minFilter=$e,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=ln.clone(mo.uniforms),this.uniformsEdges.resolution.value.set(1/t,1/e),this.materialEdges=new me({defines:Object.assign({},mo.defines),uniforms:this.uniformsEdges,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this.uniformsWeights=ln.clone(go.uniforms),this.uniformsWeights.resolution.value.set(1/t,1/e),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new me({defines:Object.assign({},go.defines),uniforms:this.uniformsWeights,vertexShader:go.vertexShader,fragmentShader:go.fragmentShader}),this.uniformsBlend=ln.clone(ll.uniforms),this.uniformsBlend.resolution.value.set(1/t,1/e),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new me({uniforms:this.uniformsBlend,vertexShader:ll.vertexShader,fragmentShader:ll.fragmentShader}),this.fsQuad=new kn(null)}render(t,e,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,t.setRenderTarget(this.edgesRT),this.clear&&t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.materialWeights,t.setRenderTarget(this.weightsRT),this.clear&&t.clear(),this.fsQuad.render(t),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.fsQuad.render(t))}setSize(t,e){this.edgesRT.setSize(t,e),this.weightsRT.setSize(t,e),this.materialEdges.uniforms.resolution.value.set(1/t,1/e),this.materialWeights.uniforms.resolution.value.set(1/t,1/e),this.materialBlend.uniforms.resolution.value.set(1/t,1/e)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var xo=new A(.55,.72,.42).normalize(),Ry=`varying vec3 vDir;
void main(){ vDir = normalize((modelMatrix*vec4(position,0.0)).xyz); vec4 p = projectionMatrix*viewMatrix*vec4((modelMatrix*vec4(position,1.0)).xyz,1.0); gl_Position = p.xyww; }`,Cy=`varying vec3 vDir; uniform vec3 sunDir; uniform float time;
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
}`;function gu(){let i=new me({vertexShader:Ry,fragmentShader:Cy,side:mn,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:xo.clone()},time:{value:0}}}),t=new Zt(new Ke(900,48,24),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function sf(i){let t=new tr(i),e=new Vi;e.add(gu());let n=new Zt(new ze(4e3,4e3),new _n({color:12163696}));n.rotation.x=-Math.PI/2,n.position.y=-2,e.add(n);let s=t.fromScene(e,.02,1,2e3);return t.dispose(),s.texture}function rf(i,t){let e=new sr(12375807,11044448,.75);i.add(e);let n=new Xi(16773596,3.4);n.castShadow=t!=="low";let s=t==="ultra"?4096:2048;n.shadow.mapSize.set(s,s);let r=n.shadow.camera,o=t==="ultra"?55:48;r.left=-o,r.right=o,r.top=o,r.bottom=-o,r.near=1,r.far=260,n.shadow.bias=-4e-4,n.shadow.normalBias=.04,n.shadow.radius=2,i.add(n,n.target);let a=new Xi(16767144,.55);return a.position.copy(xo).multiplyScalar(-1).setY(.3),i.add(a),{hemi:e,sun:n,bounce:a,follow(l){let c=o*2/s,h=Math.round(l.x/c)*c,d=Math.round(l.z/c)*c;n.target.position.set(h,0,d),n.position.set(h+xo.x*120,xo.y*120,d+xo.z*120),n.target.updateMatrixWorld()}}}function of(i,t,e,n,s,r){let o=i.getDrawingBufferSize(new K),a=new Fe(o.x,o.y,{type:nn,samples:r==="ultra"?4:0}),l=new sl(i,a),c=new ho(t,e);l.addPass(c);let h=null;r==="ultra"&&(h=new pr(t,e,o.x,o.y),h.output=pr.OUTPUT.Default,h.blendIntensity=.85,h.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1.5,scale:1,samples:12}),h.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),l.addPass(h));let d=new ho(n,s);d.clear=!1,d.clearDepth=!0,l.addPass(d);let u=new fr(new K(o.x,o.y),.28,.5,.92);return l.addPass(u),l.addPass(new rl),r!=="ultra"&&l.addPass(new cl(o.x,o.y)),{composer:l,vm:d,gtao:h,setSize(f,p){l.setSize(f,p),h&&h.setSize(f*i.getPixelRatio(),p*i.getPixelRatio())}}}function af(i){let e=new Float32Array(1800);for(let o=0;o<600;o++)e[o*3]=(Math.random()-.5)*40,e[o*3+1]=Math.random()*7,e[o*3+2]=(Math.random()-.5)*40;let n=new Me;n.setAttribute("position",new Ue(e,3));let s=new kr({color:16773328,size:.035,transparent:!0,opacity:.55,depthWrite:!1,blending:gn}),r=new ba(n,s);return r.frustumCulled=!1,i.add(r),{update(o,a,l){let c=n.attributes.position.array;for(let h=0;h<600;h++){let d=c[h*3]+Math.sin(l*.3+h)*o*.15+o*.25,u=c[h*3+1]+Math.cos(l*.2+h*1.3)*o*.06,f=c[h*3+2]+o*.1;d-a.x>20&&(d-=40),d-a.x<-20&&(d+=40),f-a.z>20&&(f-=40),f-a.z<-20&&(f+=40),u>7&&(u=0),u<0&&(u=7),c[h*3]=d,c[h*3+1]=u,c[h*3+2]=f}n.attributes.position.needsUpdate=!0}}}function De(i,t,e=0){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var jn=i=>i==="#"||i==="D";var xu=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s){let r=this.p.length/3;for(let o=0;o<4;o++)this.p.push(t[o][0],t[o][1],t[o][2]),this.n.push(e[0],e[1],e[2]),this.uv.push(n[o][0],n[o][1]),this.c.push(s[o],s[o],s[o]);this.i.push(r,r+1,r+2,r,r+2,r+3)}build(){if(!this.p.length)return null;let t=new Me;return t.setAttribute("position",new qt(this.p,3)),t.setAttribute("normal",new qt(this.n,3)),t.setAttribute("uv",new qt(this.uv,2)),t.setAttribute("color",new qt(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}},vo=class{constructor(){this.parts=new Map}add(t,e,n){let s=(e.index,e.clone());s.applyMatrix4(n);for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.attributes.uv||s.setAttribute("uv",new qt(new Float32Array(s.attributes.position.count*2),2)),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}build(t,e,n=!0){let s=[];for(let[r,o]of this.parts){let a=o.some(h=>!h.index),l=Ki(a?o.map(h=>h.index?h.toNonIndexed():h):o,!1);if(!l){console.warn("merge failed",r);continue}let c=new Zt(l,e[r]);c.castShadow=n&&!r.startsWith("glass")&&!r.startsWith("lamp")&&r!=="cable",c.receiveShadow=!0,t.add(c),s.push(c)}return s}},Py=()=>new Wt,Gt=(i,t,e,n=0,s=0,r=0,o=1,a=1,l=1)=>Py().compose(new A(i,t,e),new Ne().setFromEuler(new He(s,n,r,"YXZ")),new A(o,a,l));function hl(i,t,e){let n=i*2,s=n+2,r=t*2,o=r+2;switch(e){case 0:return{o:[s,o],t:[0,-1],n:[1,0],nb:[i+1,t]};case 1:return{o:[n,r],t:[0,1],n:[-1,0],nb:[i-1,t]};case 2:return{o:[n,o],t:[1,0],n:[0,1],nb:[i,t+1]};default:return{o:[s,r],t:[-1,0],n:[0,-1],nb:[i,t-1]}}}function cf(i,t){let e={plaster:[0,1,2,3].map(E=>ur(E)),stone:tu(),sand:eu(),cobbles:nu(),flag:iu(),concrete:su(),crate:[0,1,2].map(E=>so(E)),door:ru(),burlap:ou(),bark:au(),grass:lu()},n=(E,b={})=>new ce({map:E.map,normalMap:E.normalMap,roughness:.92,...b}),s={plaster0:n(e.plaster[0],{vertexColors:!0}),plaster1:n(e.plaster[1],{vertexColors:!0}),plaster2:n(e.plaster[2],{vertexColors:!0}),plaster3:n(e.plaster[3],{vertexColors:!0}),stoneV:n(e.stone,{vertexColors:!0}),doorV:n(e.door,{vertexColors:!0,roughness:.8}),flagV:n(e.flag,{vertexColors:!0}),sandF:n(e.sand,{vertexColors:!0,roughness:1}),cobF:n(e.cobbles,{vertexColors:!0,roughness:.88}),conF:n(e.concrete,{vertexColors:!0}),grassF:n(e.grass,{vertexColors:!0,roughness:1}),stone:n(e.stone),concrete:n(e.concrete),door:n(e.door,{roughness:.8}),wood:n(e.crate[1],{roughness:.85}),bark:n(e.bark),glass:new ce({color:1581610,roughness:.08,metalness:.9}),glassDark:new ce({color:855825,roughness:.6}),iron:new ce({color:2828840,roughness:.45,metalness:.85}),metalLight:new ce({color:12567234,roughness:.4,metalness:.7}),cable:new ce({color:1381653,roughness:.7}),lamp:new ce({color:16767392,emissive:16760944,emissiveIntensity:2.5}),leaf:new ce({map:Pd(),alphaTest:.45,side:Je,roughness:.75}),bush:new ce({color:4871724,roughness:.85}),pot:new ce({color:10115644,roughness:.9}),water:new ce({color:2376766,roughness:.05,metalness:.2}),awnR:n(Ka("#b8382c","#e9dfca"),{side:Je,roughness:.95}),awnB:n(Ka("#2c5e8a","#e9dfca"),{side:Je,roughness:.95}),awnG:n(Ka("#4c6a34","#e0d6b6"),{side:Je,roughness:.95}),burlap:n(e.burlap,{roughness:1}),roofTop:n(e.concrete,{vertexColors:!0,color:14272936})};[0,1,2,3].forEach(E=>{s["plasterS"+E]=n(e.plaster[E])});for(let E of["plaster0","plaster1","plaster2","plaster3"])s[E].normalScale.set(1.2,1.2);s.cobF.normalScale.set(1.4,1.4);let r={},o=E=>r[E]||(r[E]=new xu),a=new vo,l=(E,b)=>E<0||b<0||E>=se||b>=Be?12:bn(E,b),c=(E,b,w)=>{for(let T=-w;T<=w;T++)for(let v=-w;v<=w;v++){let M=sn(E+v,b+T);if(!jn(M))return!0}return!1},h=(E,b)=>"plaster"+Math.floor(De(Math.floor((E+1)/4),Math.floor((b+2)/5),9)*4),d=(E,b,w,T,v,M,C,L,P,N)=>{let[H,B]=b.o,[Y,k]=b.t,[j,it]=b.n,ut=(G,nt)=>[H+Y*G+j*C,nt,B+k*G+it*C],Dt=G=>Y!==0?H+Y*G:B+k*G,Jt;if(N==="door")Jt=[[w/2,v/3.4],[T/2,v/3.4],[T/2,M/3.4],[w/2,M/3.4]];else{let G=N==="stone"?.5:.3333333333333333;Jt=[[Dt(w)*G,v*G],[Dt(T)*G,v*G],[Dt(T)*G,M*G],[Dt(w)*G,M*G]]}o(E).quad([ut(w,v),ut(T,v),ut(T,M),ut(w,M)],[j,0,it],Jt,[L,L,P,P])},u=(E,b,w,T,v,M,C)=>{let[L,P]=b.o,[N,H]=b.t,[B,Y]=b.n,k=(G,nt)=>[L+N*G+B*nt,w,P+H*G+Y*nt],j=M?[k(0,v),k(2,v),k(2,T),k(0,T)]:[k(0,T),k(2,T),k(2,v),k(0,v)],it=j[0],ut=j[1],Dt=j[2];(ut[2]-it[2])*(Dt[0]-it[0])-(ut[0]-it[0])*(Dt[2]-it[2])>0!==M&&j.reverse(),o(E).quad(j,[0,M?1:-1,0],j.map(G=>[G[0]/2,G[2]/2]),[C,C,C,C])},f=[];for(let E=0;E<Be;E++)for(let b=0;b<se;b++){let w=sn(b,E),T=b*2,v=E*2;if(w==="p"){for(let L=0;L<4;L++){let P=hl(b,E,L);sn(...P.nb)==="p"||jn(sn(...P.nb))||d("stoneV",P,0,2,0,.5,0,.6,.95,"stone")}o("flagV").quad([[T,.5,v+2],[T+2,.5,v+2],[T+2,.5,v],[T,.5,v]],[0,1,0],[[T/3,v/3+.666],[T/3+.666,v/3+.666],[T/3+.666,v/3],[T/3,v/3]],[1,1,1,1]);continue}if(w==="w"){for(let L=0;L<4;L++){let P=hl(b,E,L),N=sn(...P.nb);N==="w"||jn(N)||(d("stoneV",P,0,2,0,.45,.04,.55,.85,"stone"),u("stoneV",P,.45,0,.04,!0,.85),d("plaster3",P,0,2,.45,2.45,0,.75,1,"w"),d("stoneV",P,0,2,2.45,2.6,.07,1,1,"stone"),u("stoneV",P,2.45,0,.07,!1,.7),u("stoneV",P,2.6,0,.07,!0,1))}o("stoneV").quad([[T,2.6,v+2],[T+2,2.6,v+2],[T+2,2.6,v],[T,2.6,v]],[0,1,0],[[0,1],[1,1],[1,0],[0,0]],[1,1,1,1]);continue}if(!jn(w)||!c(b,E,3))continue;let M=bn(b,E),C=h(b,E);for(let L=0;L<4;L++){let P=hl(b,E,L),N=sn(...P.nb),H=jn(N)?l(...P.nb):0;if(H>=M-.01)continue;let B=gs(...P.nb),Y=B?.55:1,k=!jn(N),j=H;k&&(w==="D"?(d("doorV",P,0,2,0,3.4,0,.55*Y,.9*Y,"door"),d("stoneV",P,0,2,3.4,3.7,.05,Y,Y,"stone"),u("stoneV",P,3.4,0,.05,!1,.6*Y),u("stoneV",P,3.7,0,.05,!0,Y),j=3.7):(d("stoneV",P,0,2,0,.7,.05,.5*Y,.82*Y,"stone"),u("stoneV",P,.7,0,.05,!0,.85*Y),j=.7,d(C,P,0,2,.7,1.9,0,.72*Y,B?.62:1,"w"),j=1.9));let it=M-.35,ut=B&&j<Sn?.62:1;B&&j<Sn?(d(C,P,0,2,j,Sn,0,ut,.5,"w"),d(C,P,0,2,Sn,it,0,1,1,"w")):it>j&&d(C,P,0,2,j,it,0,k?1:.85,1,"w"),d("stoneV",P,0,2,it,M,.12,.9,1,"stone"),u("stoneV",P,it,0,.12,!1,.55),u("stoneV",P,M,0,.12,!0,.95),k&&Iy(a,P,b,E,M,w,B,f)}o("roofTop").quad([[T,M,v+2],[T+2,M,v+2],[T+2,M,v],[T,M,v]],[0,1,0],[[T/3,(v+2)/3],[(T+2)/3,(v+2)/3],[(T+2)/3,v/3],[T/3,v/3]],[.9,.9,.9,.9]),c(b,E,1)&&De(b,E,5)<.06&&Dy(a,T+1,M,v+1,De(b,E,6))}let p=(E,b)=>E>=36&&E<=53&&b>=6&&b<=19||E>=4&&E<=17&&b>=4&&b<=17||E>=22&&E<=34&&b>=4&&b<=13||E>=24&&E<=35&&b>=24&&b<=31||E>=27&&E<=31&&b>=14&&b<=23||E>=22&&E<=37&&b>=54&&b<=61,x=(E,b)=>{let w=sn(E,b);return jn(w)||w==="w"};for(let E=0;E<Be;E++)for(let b=0;b<se;b++){let w=sn(b,E);if(jn(w)||w==="w"||w==="p")continue;let T=w==="g"?"grassF":gs(b,E)||b>=11&&b<=26&&E>=36&&E<=38?"conF":p(b,E)?"cobF":"sandF",v=b*2,M=E*2,C=(P,N)=>{let H=0;for(let[Y,k]of[[P-1,N-1],[P,N-1],[P-1,N],[P,N]])x(Y,k)&&H++;let B=1-H*.17;return gs(b,E)&&(B*=.6),B},L=T==="cobF"?1/3:T==="sandF"?1/5:1/3;if(o(T).quad([[v,0,M+2],[v+2,0,M+2],[v+2,0,M],[v,0,M]],[0,1,0],[[v*L,(M+2)*L],[(v+2)*L,(M+2)*L],[(v+2)*L,M*L],[v*L,M*L]],[C(b,E+1),C(b+1,E+1),C(b+1,E),C(b,E)]),T==="cobF")for(let P=0;P<4;P++){let N=hl(b,E,P),[H,B]=N.nb,Y=sn(H,B);if(jn(Y)||Y==="w"||p(H,B)||Y==="p")continue;let k=v+1+N.n[0]*.95,j=M+1+N.n[1]*.95,it=new de(N.n[0]?.18:2,.07,N.n[0]?2:.18);a.add("stone",it,Gt(k,.035,j))}}let g=new Zt(new ze(2e3,2e3),new ce({map:e.sand.map,normalMap:e.sand.normalMap,roughness:1,color:14733488}));g.material.map=e.sand.map.clone(),g.material.map.repeat.set(400,400),g.material.map.needsUpdate=!0,g.material.normalMap=e.sand.normalMap.clone(),g.material.normalMap.repeat.set(400,400),g.material.normalMap.needsUpdate=!0,g.rotation.x=-Math.PI/2,g.position.set(60,-.02,64),g.receiveShadow=!0,i.add(g);for(let E=0;E<Be;E++)for(let b=0;b<se;b++){if(!gs(b,E))continue;let w=b*2,T=E*2;a.add("concrete",new de(2,.4,2),Gt(w+1,Sn+.2,T+1));let v=b>=12&&E>=36&&E<=38;(v?b:E)%2===0&&a.add("wood",new de(v?.2:2,.25,v?2:.2),Gt(w+1,Sn-.12,T+1))}let m=[[8.5,36.5],[8.5,49.5],[18.5,37.5],[8.5,45.5]];for(let[E,b]of m){let w=E*2,T=b*2;a.add("cable",new fe(.01,.01,.5,4),Gt(w,Sn-.25,T)),a.add("iron",new Gr(.22,.15,12,1,!0),Gt(w,Sn-.5,T)),a.add("lamp",new Ke(.07,10,8),Gt(w,Sn-.57,T)),f.push({pos:new A(w,Sn-.7,T),color:16759664,intensity:9,dist:11})}for(let[E,b]of[[104,82],[60,39]])a.add("stone",new wn(4.4,.75,.7,2,.04),Gt(E,4.05,b));Ly(i,e,s,t),Uy(i,a,s),Ny(a);let S=[];for(let E of["A","B"]){let b=xs[E],w=new Zt(new ze(5,5),new ce({map:zd(E),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));w.rotation.x=-Math.PI/2,w.rotation.z=.2,w.position.set(b.plant.x+2.5,.015,b.plant.z+1.5),w.receiveShadow=!0,i.add(w),S.push(w)}let _=(E,b,w,T,v,M=2.4,C=1.2)=>{let L=new Zt(new ze(M,C),new ce({map:E,transparent:!0,depthWrite:!1,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2}));L.position.set(b,w,T),L.rotation.y=v,L.receiveShadow=!0,i.add(L)};_(bi("A \u2192","#c23020"),66,2.2,48.02,0),_(bi("\u2190 B","#c23020"),49,2.2,108.02,0),_(bi("A \u2192","#c23020"),71,2.2,108.02,0),_(bi("A","#c23020"),71.98,2.6,19,-Math.PI/2,1.6,1.6),_(bi("B","#c23020"),36.02,2.6,12,Math.PI/2,1.6,1.6),_(bi("OASE","#2a6a9a"),21.98,2,66,-Math.PI/2,3,1.5),_(bi("ZONE 7","#3a7a3a"),95.98,2,90,-Math.PI/2,2.6,1.3),_(bi("SANDSTURM","#d08a20"),53.98,2.4,60,-Math.PI/2,3.6,1.6),zy(i,s);for(let[E,b]of Object.entries(r)){let w=b.build();if(!w)continue;let T=new Zt(w,s[E]);T.castShadow=!E.endsWith("F"),T.receiveShadow=!0,i.add(T)}a.build(i,s);let y=[];if(t!=="low")for(let E of f.slice(0,5)){let b=new ni(E.color,E.intensity,E.dist,1.6);b.position.copy(E.pos),i.add(b),y.push(b)}return{lights:y}}function Iy(i,t,e,n,s,r,o,a){if(r==="D"){for(let f of[.6,2.8]){let p=Ji(t,1,f,.03);i.add("iron",new de(1.7,.1,.03),Gt(p.x,f,p.z,p.ry))}let u=Ji(t,1.75,1.3,.06);i.add("iron",new On(.08,.015,6,12),Gt(u.x,1.3,u.z,u.ry));return}let l=De(e,n,t.n[0]*3+t.n[1]*7+11),c=De(n,e,3),h=(u,f,p)=>Ji(t,u,f,p),d=o?5:3.4;if(l<.42&&s>=d+2)lf(i,t,1,d,c),s>=d+4.2&&c<.6&&lf(i,t,1,d+3,De(e,n,77));else if(!o&&l<.5){let u=h(1,1.15,.02);i.add("door",new de(1.15,2.3,.06),Gt(u.x,1.15,u.z,u.ry));let f=h(1,1.2,.04);i.add("stone",new de(1.45,.18,.12),Gt(f.x,2.4,f.z,f.ry));for(let x of[.34,1.66]){let g=h(x,1.2,.04);i.add("stone",new de(.15,2.4,.1),Gt(g.x,1.2,g.z,g.ry))}let p=h(1.4,1.1,.07);if(i.add("iron",new Ke(.035,8,6),Gt(p.x,1.1,p.z)),c<.5){let x=h(1,3,.65),g=["awnR","awnB","awnG"][Math.floor(c*6)%3];i.add(g,new ze(1.8,1.4,1,1),Gt(x.x,2.85,x.z,x.ry,-1.05));for(let m of[.15,1.85]){let S=h(m,2.6,.6);i.add("iron",new fe(.015,.015,1.25,5),Gt(S.x,2.6,S.z,S.ry,-1.05))}}}else if(l<.56){let u=h(.25,s/2,.08);i.add("iron",new fe(.05,.05,s-.1,8),Gt(u.x,s/2,u.z));for(let f=1;f<s-1;f+=2){let p=h(.25,f,.05);i.add("iron",new de(.14,.04,.08),Gt(p.x,f,p.z,p.ry))}}else if(l<.64&&s>=5){let u=h(1,3,.2);i.add("metalLight",new wn(.85,.55,.36,2,.03),Gt(u.x,3,u.z,u.ry));let f=h(1.15,3,.385);i.add("glassDark",new Wi(.18,16),Gt(f.x,3,f.z,f.ry));let p=h(.7,2.2,.06);i.add("iron",new fe(.012,.012,1.5,4),Gt(p.x,2,p.z))}else if(l<.7){let u=h(1,2.9,.15);i.add("iron",new de(.05,.05,.3),Gt(h(1,2.95,.1).x,2.95,h(1,2.95,.1).z,u.ry)),i.add("iron",new fe(.1,.07,.06,8),Gt(u.x,3,u.z)),i.add("lamp",new fe(.07,.06,.18,8),Gt(u.x,2.88,u.z)),o&&a.push({pos:new A(u.x,2.7,u.z),color:16756832,intensity:5,dist:8})}else if(l<.78&&s>=6)for(let u of[.4,1,1.6]){let f=h(u,s-.6,.2);i.add("wood",new de(.14,.14,.4),Gt(f.x,s-.6,f.z,f.ry))}}function Ji(i,t,e,n){let[s,r]=i.o,[o,a]=i.t,[l,c]=i.n;return{x:s+o*t+l*n,y:e,z:r+a*t+c*n,ry:Math.atan2(l,c)}}function lf(i,t,e,n,s){let o=Ji(t,e,n,0).ry,a=(d,u=n)=>{let f=Ji(t,e,u,d);return[f.x,u,f.z]},l=.95,c=1.35,h=a(.06);i.add("stone",new de(l+.3,.12,.14),Gt(h[0],n-c/2-.06,h[2],o)),h=a(.04),i.add("stone",new de(l+.2,.1,.1),Gt(h[0],n+c/2+.05,h[2],o));for(let d of[-1,1]){let u=Ji(t,e+d*(l/2+.05),n,.04);i.add("stone",new de(.1,c,.1),Gt(u.x,n,u.z,o))}if(h=a(.012),i.add(s<.35?"glassDark":"glass",new ze(l,c),Gt(h[0],n,h[2],o)),h=a(.025),i.add("wood",new de(.04,c,.03),Gt(h[0],n,h[2],o)),i.add("wood",new de(l,.04,.03),Gt(h[0],n+.15,h[2],o)),s<.6)for(let d of[-1,1]){let u=Ji(t,e+d*(l/2+.36),n,.08);i.add("door",new de(.5,c+.05,.035),Gt(u.x,n,u.z,o+d*.25))}else if(s<.8)for(let d=-2;d<=2;d++){let u=Ji(t,e+d*.19,n,.09);i.add("iron",new fe(.012,.012,c,4),Gt(u.x,n,u.z))}}function Dy(i,t,e,n,s){s<.5?(i.add("metalLight",new fe(.55,.55,1.1,14),Gt(t,e+.75,n)),i.add("iron",new de(1.1,.2,1.1),Gt(t,e+.1,n))):(i.add("iron",new fe(.025,.025,2.2,5),Gt(t,e+1.1,n)),i.add("metalLight",new Ke(.4,12,6,0,Math.PI*2,0,.9),Gt(t+.3,e+.8,n,0,1.2)))}function Ly(i,t,e,n){let s=t.crate.map(T=>new ce({map:T.map,normalMap:T.normalMap,roughness:.85})),r=new wn(.97,.9,.97,2,.015),o=new wn(.97,1.15,.97,2,.015),a=new Map,l=(T,v,M)=>{let C=T.uuid+v;a.has(C)||a.set(C,{geo:T,mat:s[v],list:[]}),a.get(C).list.push(M)},c=[3104138,9056037,4086322,7040882],h=c.map(T=>{let v=dr(T);return new ce({map:v.map,normalMap:v.normalMap,roughness:.55,metalness:.45})}),d=[],u=.92,f=.3;for(let[T,v]of[[0,.27],[.01,f],[.02,f],[.18,f],[.19,f+.012],[.21,f+.012],[.22,f],[.7,f],[.71,f+.012],[.73,f+.012],[.74,f],[u-.02,f],[u-.01,f-.01],[u,.28],[u,0]])d.push(new K(v,T));let p=new Gi(d,20),x=c.map(()=>[]),g=new wn(.58,.17,.34,3,.07),m=[],S=[],_=new Ne,y=new He,E=new A,b=new A(1,1,1);for(let T=0;T<Be;T++)for(let v=0;v<se;v++){let M=sn(v,T),C=v*2,L=T*2;if(M==="c"||M==="C")for(let P=0;P<4;P++){let N=P%2*1+.5,H=Math.floor(P/2)+.5,B=De(v,T,P);if(M==="c")y.set(0,(B-.5)*.06,0),_.setFromEuler(y),E.set(C+N,.45,L+H),l(r,Math.floor(B*3),new Wt().compose(E,_,b));else{y.set(0,(B-.5)*.04,0),_.setFromEuler(y),E.set(C+N,.575,L+H),l(o,Math.floor(B*3),new Wt().compose(E,_,b));let Y=De(T,v,P+4);y.set(0,(Y-.5)*.12,0),_.setFromEuler(y),E.set(C+N+(Y-.5)*.03,1.15+.575,L+H),l(o,Math.floor(Y*3),new Wt().compose(E,_,b))}}else if(M==="b"){S.push(new Wt().compose(new A(C+1,.06,L+1),new Ne,new A(1,1,1)));for(let P=0;P<4;P++){let N=De(v,T,P+9),H=C+.55+P%2*.9+(N-.5)*.1,B=L+.55+Math.floor(P/2)*.9+(De(T,v,P)-.5)*.1;y.set(0,N*6,0),_.setFromEuler(y),x[Math.floor(N*4)%4].push(new Wt().compose(new A(H,.12,B),_,new A(1,1.1,1)))}}else if(M==="S")for(let P=0;P<6;P++)for(let N=0;N<5;N++)for(let H=0;H<4;H++){let B=De(v*7+H,T*5+N,P),Y=P%2?.27:0,k=.3+H*.5+Y;if(k>1.75)continue;let j=.2+N*.4;y.set((B-.5)*.08,(B-.5)*.25,(De(H,N,P)-.5)*.06),_.setFromEuler(y),m.push(new Wt().compose(new A(C+k,.085+P*.155,L+j),_,new A(.95+B*.1,1,1)))}}let w=(T,v,M)=>{if(!M.length)return;let C=new ya(T,v,M.length);M.forEach((L,P)=>C.setMatrixAt(P,L)),C.castShadow=!0,C.receiveShadow=!0,i.add(C)};for(let{geo:T,mat:v,list:M}of a.values())w(T,v,M);x.forEach((T,v)=>w(p,h[v],T)),w(g,e.burlap,m),w(new de(1.9,.12,1.9),e.wood,S)}function hf(i,t,e,n,s){let r=(De(s,1)-.5)*1.6,o=(De(s,2)-.5)*1.6,a=new us(new A(t,0,e),new A(t+r*.2,n*.55,e+o*.2),new A(t+r,n,e+o)),l=16;for(let d=0;d<l;d++){let u=d/l,f=(d+1)/l,p=a.getPoint(u),x=a.getPoint(f),g=p.distanceTo(x),m=.2-u*.08,S=.2-f*.08,_=new fe(S*.92,m*1.04,g*1.02,9),y=x.clone().sub(p).normalize(),E=new Ne().setFromUnitVectors(new A(0,1,0),y),b=new Wt().compose(p.clone().add(x).multiplyScalar(.5),E,new A(1,1,1));i.add("bark",_,b)}let c=a.getPoint(1),h=13;for(let d=0;d<h;d++){let u=2.6+De(s,d)*1.2,f=new ze(u,.75,10,2),p=f.attributes.position;for(let S=0;S<p.count;S++){let _=p.getX(S)+u/2,y=p.getY(S),E=_/u;p.setXYZ(S,_,-E*E*1.6+Math.abs(y)*.35,y)}f.computeVertexNormals();let x=d/h*Math.PI*2+De(s,d+30),g=.35+De(s,d+60)*.5,m=new Wt().compose(c,new Ne().setFromEuler(new He(0,x,g,"YZX")),new A(1,1,1));i.add("leaf",f,m)}for(let d=0;d<5;d++)i.add("wood",new Ke(.09,8,6),Gt(c.x+Math.cos(d)*.2,c.y-.2,c.z+Math.sin(d)*.2))}function Uy(i,t,e){[[33,40,12,9],[13,41,13,11]].forEach(([s,r,o,a],l)=>{let c=(s+o/2)*2,h=(r+a/2)*2,d=new Gi([new K(1,0),new K(1.05,.05),new K(1.05,.7),new K(.85,.75),new K(.8,.7),new K(.8,.2)],24);t.add("stone",d,Gt(c,0,h)),t.add("water",new Wi(.82,24),Gt(c,.5,h,0,-Math.PI/2));for(let u=0;u<4;u++){let f=u/4*Math.PI*2+l,p=c+Math.cos(f)*o*.75,x=h+Math.sin(f)*a*.65;hf(t,p,x,7.5+De(l,u)*3.5,l*10+u)}for(let u=0;u<14;u++){let f=s*2+1+De(l,u,1)*(o*2-2),p=r*2+1+De(l,u,2)*(a*2-2);if(Math.hypot(f-c,p-h)<2)continue;let x=.45+De(l,u,3)*.45;for(let g=0;g<3;g++){let m=Rd(new Pa(x*(.75-g*.12),2).deleteAttribute("normal").deleteAttribute("uv")),S=m.attributes.position;for(let E=0;E<S.count;E++){let b=S.getX(E),w=S.getY(E),T=S.getZ(E),v=.82+.35*Ht(b*.7+u,T*.7+w*.5+g,3,2,900);S.setXYZ(E,b*v,Math.max(-.15,w*v*.85),T*v)}m.computeVertexNormals(),m=m.toNonIndexed();let _=g*2.1+u,y=g===0?0:x*.55;t.add("bush",m,Gt(f+Math.cos(_)*y,.3+(g===0?.12:0),p+Math.sin(_)*y))}}for(let u=0;u<4;u++){let f=c+(u-1.5)*2.6,p=h+a*.8,x=new Gi([new K(.18,0),new K(.3,.3),new K(.26,.55),new K(.3,.6),new K(.26,.6)],14);t.add("pot",x,Gt(f,0,p))}})}function Ny(i){let t=0;for(let e=2;e<Be-2&&t<40;e++)for(let n=2;n<se-2&&t<40;n++)if(!(sn(n,e)!=="."||gs(n,e))&&!(De(n,e,91)>.09))for(let[s,r]of[[1,0],[0,1]]){let o=0,a=0;for(;o<8&&!jn(sn(n-s*(o+1),e-r*(o+1)));)o++;for(;a<8&&!jn(sn(n+s*(a+1),e+r*(a+1)));)a++;if(o>=8||a>=8||o+a<1)continue;let l=[(n-s*o)*2+(s?0:1),(e-r*o)*2+(r?0:1)],c=[(n+s*(a+1))*2+(s?0:1),(e+r*(a+1))*2+(r?0:1)],h=bn(n-s*(o+1),e-r*(o+1)),d=bn(n+s*(a+1),e+r*(a+1)),u=Math.min(h,d)-.7-De(n,e,92)*1.2;if(u<4)continue;let f=new A(l[0],u,l[1]),p=new A(c[0],u,c[1]),x=f.clone().add(p).multiplyScalar(.5);x.y-=f.distanceTo(p)*.08;let g=new us(f,x,p);if(i.add("cable",new Da(g,12,.014,4),new Wt),De(n,e,93)<.4)for(let m=1;m<5;m++){let S=g.getPoint(m/5);i.add(["awnR","awnB","awnG"][m%3],new ze(.5,.7),Gt(S.x,S.y-.36,S.z,s?0:Math.PI/2))}t++;break}}function zy(i,t){let e=new vo,n=se*2/2,s=Be*2/2,r=l=>De(l,777);for(let l=0;l<140;l++){let c=r(l)*Math.PI*2,h=85+r(l+500)*110,d=n+Math.cos(c)*h*1.05,u=s+Math.sin(c)*h;if(d>-8&&d<se*2+8&&u>-8&&u<Be*2+8)continue;let f=6+r(l+1e3)*12,p=6+r(l+2e3)*12,x=6+r(l+3e3)*14;e.add("plasterS"+l%4,new de(f,x,p),Gt(d,x/2,u,r(l+4e3)*.3)),e.add("stone",new de(f+.3,.4,p+.3),Gt(d,x,u,r(l+4e3)*.3));let g=r(l+5e3);g<.12?e.add("stone",new Ke(Math.min(f,p)*.38,16,8,0,Math.PI*2,0,Math.PI/2),Gt(d,x,u)):g<.18?(e.add("plasterS3",new fe(1.2,1.5,x+12,12),Gt(d+f/2,(x+12)/2,u)),e.add("stone",new fe(1.8,1.8,.5,12),Gt(d+f/2,x+9,u)),e.add("stone",new Gr(1.3,2.5,12),Gt(d+f/2,x+13.2,u))):g<.4&&e.add("metalLight",new fe(.7,.7,1.2,10),Gt(d,x+.6,u))}let o=new vo;for(let l=0;l<26;l++){let c=r(l+9e3)*Math.PI*2,h=70+r(l+9100)*60,d=n+Math.cos(c)*h,u=s+Math.sin(c)*h;d>-4&&d<se*2+4&&u>-4&&u<Be*2+4||hf(o,d,u,9+r(l)*5,500+l)}let a=new ce({color:13807740,roughness:1});for(let l=0;l<30;l++){let c=l/30*Math.PI*2,h=260+r(l+7e3)*120,d=new Ke(60+r(l+7100)*50,16,8),u=new Zt(d,a);u.scale.y=.18+r(l+7200)*.12,u.position.set(n+Math.cos(c)*h,-4,s+Math.sin(c)*h),i.add(u)}e.build(i,t,!1),o.build(i,t,!1)}var yo=new A,P_=new Ne,By=new A(0,0,1),ul=class{constructor(t,e="high"){this.scene=t,this.quality=e,this.soft=Bd(),this.smokeTex=cu(),this.flameTex=hu();let n=new ze(.035,1);n.rotateX(Math.PI/2),n.translate(0,0,-.5);let s=n.clone();s.rotateZ(Math.PI/2);let r=new Me;{let u=n.toNonIndexed(),f=s.toNonIndexed(),p=new Float32Array(u.attributes.position.count*3*2);p.set(u.attributes.position.array,0),p.set(f.attributes.position.array,u.attributes.position.array.length);let x=new Float32Array(u.attributes.uv.count*2*2);x.set(u.attributes.uv.array,0),x.set(f.attributes.uv.array,u.attributes.uv.array.length),r.setAttribute("position",new Ue(p,3)),r.setAttribute("uv",new Ue(x,2))}let o=new _n({map:this.tracerTexture(),color:16769696,transparent:!0,blending:gn,depthWrite:!1,side:Je});this.tracers=[];for(let u=0;u<48;u++){let f=new Zt(r,o.clone());f.visible=!1,f.frustumCulled=!1,t.add(f),this.tracers.push({m:f,from:new A,dir:new A,dist:0,travelled:0,life:0})}this.ti=0;let a=new ce({map:Fd(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:1}),l=new ce({map:Hd(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,roughness:.4}),c=new ze(1,1);this.decals=[];for(let u=0;u<200;u++){let f=new Zt(c,a);f.visible=!1,f.renderOrder=1,t.add(f),this.decals.push(f)}this.di=0,this.bloods=[];for(let u=0;u<40;u++){let f=new Zt(c,l);f.visible=!1,f.renderOrder=1,t.add(f),this.bloods.push(f)}this.bi=0,this.scorchMat=new _n({map:uu(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),this.scorches=[],this.parts=[];let h=e==="low"?220:420;for(let u=0;u<h;u++){let f=new yi(new ei({map:this.soft,transparent:!0,depthWrite:!1}));f.visible=!1,t.add(f),this.parts.push({s:f,life:0,max:1,vel:new A,grow:0,grav:0,a0:1,drag:2,spin:0,floor:-99})}this.pi=0,this.sparks=[];let d=new Me;this.sparkPos=new Float32Array(720),d.setAttribute("position",new Ue(this.sparkPos,3)),this.sparkLines=new Sa(d,new Hr({color:16760928,transparent:!0,blending:gn,depthWrite:!1})),this.sparkLines.frustumCulled=!1,t.add(this.sparkLines);for(let u=0;u<120;u++)this.sparks.push({p:new A,v:new A,life:0});this.si=0,this.debris=[],this.debrisGeo=new de(.04,.04,.04),this.debrisMat=new ce({color:9075298,roughness:.9}),this.smokes=[],this.lights=[];for(let u=0;u<4;u++){let f=new ni(16756832,0,8,2);t.add(f),this.lights.push({l:f,life:0,max:1,peak:0})}this.li=0,this.rings=[],this.ringMat=new _n({map:this.soft,color:16769216,transparent:!0,blending:gn,depthWrite:!1,side:Je})}tracerTexture(){let t=document.createElement("canvas");t.width=16,t.height=128;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.75,"rgba(255,240,200,0.7)"),n.addColorStop(1,"rgba(255,255,255,1)"),e.fillStyle=n,e.fillRect(0,0,16,128);let s=e.createLinearGradient(0,0,16,0);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=s,e.fillRect(0,0,16,128);let r=new Ge(t);return r.colorSpace=ye,r}tracer(t,e){let n=this.tracers[this.ti++%this.tracers.length];n.dir.subVectors(e,t),n.dist=n.dir.length(),!(n.dist<2)&&(n.dir.divideScalar(n.dist),n.from.copy(t).addScaledVector(n.dir,.6),n.travelled=0,n.life=1,n.m.visible=!0,n.m.quaternion.setFromUnitVectors(By,yo.copy(n.dir).negate()),n.m.material.opacity=.9)}impact(t,e,n,s,r,o,a=13350284,l="stone"){let c=this.decals[this.di++%this.decals.length];c.position.set(t+s*.008,e+r*.008,n+o*.008),c.lookAt(t+s,e+r,n+o),c.rotateZ(Math.random()*6);let h=l==="wood"?.07:l==="metal"?.05:.09+Math.random()*.03;c.scale.set(h,h,1),c.visible=!0;let d=l==="wood"?8019002:l==="metal"?7829367:a;for(let f=0;f<3;f++)this.particle(t+s*.05,e+r*.05,n+o*.05,s*(.6+Math.random())+(Math.random()-.5)*.5,r*.8+Math.random()*.6,o*(.6+Math.random())+(Math.random()-.5)*.5,d,.15,.7+Math.random()*.4,.9,.4,.55,this.smokeTex,3);let u=l==="metal"?0:5;for(let f=0;f<u;f++)this.particle(t,e,n,s*2.5+(Math.random()-.5)*3,r*2.5+Math.random()*2.5,o*2.5+(Math.random()-.5)*3,l==="wood"?5914146:10127978,.025,.6,0,9.8,1,this.soft,.5);if(l==="metal"||Math.random()<.35){let f=l==="metal"?8:3;for(let p=0;p<f;p++)this.spark(t,e,n,s*4+(Math.random()-.5)*5,r*4+Math.random()*4,o*4+(Math.random()-.5)*5)}}spark(t,e,n,s,r,o){let a=this.sparks[this.si++%this.sparks.length];a.p.set(t,e,n),a.v.set(s,r,o),a.life=.18+Math.random()*.25}blood(t,e,n,s,r){let o=r?12:7;for(let l=0;l<o;l++)this.particle(t,e,n,s.x*2.5+(Math.random()-.5)*1.6,s.y*2+Math.random()*1.2,s.z*2.5+(Math.random()-.5)*1.6,6948358,.05+Math.random()*.04,.45,.05,9.8,1,this.soft,.6);for(let l=0;l<2;l++)this.particle(t,e,n,s.x,s.y*.5,s.z,7997962,.18,.35,.8,0,.6,this.smokeTex,4);yo.copy(s).normalize();let a=vs(t,e,n,yo.x,yo.y,yo.z,2.8);a?this.placeBlood(a.x,a.y,a.z,a.nx,a.ny,a.nz,r?.9:.6):(e<1.2||Math.random()<.5)&&this.placeBlood(t+s.x*.6,0,n+s.z*.6,0,1,0,.5)}placeBlood(t,e,n,s,r,o,a){let l=this.bloods[this.bi++%this.bloods.length];l.position.set(t+s*.01,e+r*.01+(r>.9?.012:0),n+o*.01),l.lookAt(t+s,e+r,n+o),l.rotateZ(Math.random()*6);let c=a*(.7+Math.random()*.6);l.scale.set(c,c,1),l.visible=!0}particle(t,e,n,s,r,o,a,l,c,h=0,d=0,u=1,f=this.soft,p=2,x=!1){let g=this.parts[this.pi++%this.parts.length];g.s.position.set(t,e,n),g.vel.set(s,r,o);let m=g.s.material;m.map!==f&&(m.map=f,m.needsUpdate=!0),m.color.setHex(a),m.opacity=u,g.a0=u,m.rotation=Math.random()*6,g.spin=(Math.random()-.5)*.8,g.s.scale.set(l,l,1);let _=x||a===16765562||a===16752704?gn:zi;return m.blending!==_&&(m.blending=_,m.needsUpdate=!0),g.s.visible=!0,g.life=c,g.max=c,g.grow=h,g.grav=d,g.drag=p,g}flashLight(t,e,n,s,r=16756832){let o=this.lights[this.li++%this.lights.length];o.l.position.copy(t),o.l.color.setHex(r),o.l.distance=n,o.peak=e,o.life=s,o.max=s,o.l.intensity=e}muzzle(t){this.flashLight(t,8,7,.05,16760944),this.particle(t.x,t.y,t.z,0,.3,0,10130570,.12,.6,.6,-.2,.25,this.smokeTex,2)}ring(t,e,n){let s=new Zt(new Ia(.6,1,48),this.ringMat.clone());s.rotation.x=-Math.PI/2,s.position.copy(t),s.position.y+=.2,this.scene.add(s),this.rings.push({m:s,t:0,dur:n,maxR:e})}throwDebris(t,e,n){for(let s=0;s<e;s++){let r=new Zt(this.debrisGeo,this.debrisMat);r.position.copy(t),r.position.y+=.3;let o=.5+Math.random();r.scale.set(o,o*.6,o),r.castShadow=!1,this.scene.add(r);let a=Math.random()*Math.PI*2;this.debris.push({m:r,v:new A(Math.cos(a)*n*Math.random(),3+Math.random()*n,Math.sin(a)*n*Math.random()),w:new A(Math.random()*10,Math.random()*10,0),t:0})}}explosion(t){this.flashLight(t,90,26,.5);for(let n=0;n<20;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*5;this.particle(t.x,t.y+.4,t.z,Math.cos(s)*r,1+Math.random()*5,Math.sin(s)*r,16756832,1.4+Math.random(),.45+Math.random()*.2,3.5,-.5,1,this.flameTex,4,!0)}for(let n=0;n<22;n++){let s=Math.random()*Math.PI*2,r=1+Math.random()*3.5;this.particle(t.x,t.y+.6,t.z,Math.cos(s)*r,.8+Math.random()*2.5,Math.sin(s)*r,4077618,1.6,2.8+Math.random(),1.8,-.25,.75,this.smokeTex,1.6)}for(let n=0;n<30;n++)this.spark(t.x,t.y+.3,t.z,(Math.random()-.5)*22,Math.random()*14,(Math.random()-.5)*22);this.throwDebris(t,10,6),this.ring(t,7,.4);let e=new Zt(new ze(3.8,3.8),this.scorchMat);e.rotation.x=-Math.PI/2,e.rotation.z=Math.random()*6,e.position.set(t.x,Math.max(.03,t.y-.05)+.01,t.z),this.scene.add(e),this.scorches.push(e)}bigExplosion(t){this.flashLight(t,300,70,1.2);for(let n=0;n<50;n++){let s=Math.random()*Math.PI*2,r=4+Math.random()*12;this.particle(t.x,t.y+.8,t.z,Math.cos(s)*r,Math.random()*12,Math.sin(s)*r,16754768,3+Math.random()*2,.9+Math.random()*.4,6,-2,1,this.flameTex,3,!0)}for(let n=0;n<45;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*6;this.particle(t.x,t.y+1.5,t.z,Math.cos(s)*r,2+Math.random()*7,Math.sin(s)*r,3025446,4,5+Math.random()*2,3.5,-.4,.85,this.smokeTex,1.2)}for(let n=0;n<80;n++)this.spark(t.x,t.y+.5,t.z,(Math.random()-.5)*40,Math.random()*28,(Math.random()-.5)*40);this.throwDebris(t,30,12),this.ring(t,22,.7);let e=new Zt(new ze(9,9),this.scorchMat);e.rotation.x=-Math.PI/2,e.position.set(t.x,Math.max(.03,t.y-.05)+.012,t.z),this.scene.add(e),this.scorches.push(e)}flashbang(t){this.flashLight(t,160,32,.3,16777215),this.particle(t.x,t.y,t.z,0,0,0,16777215,2.5,.15,10,0,1,this.soft,0,!0);for(let e=0;e<16;e++)this.spark(t.x,t.y,t.z,(Math.random()-.5)*16,Math.random()*10,(Math.random()-.5)*16);for(let e=0;e<6;e++)this.particle(t.x,t.y,t.z,Math.random()-.5,Math.random()*.5,Math.random()-.5,14605010,.8,2.5,.7,-.05,.5,this.smokeTex,1.5)}smoke(t,e){let n=new oe,s=[],r=this.quality==="low"?28:46;for(let o=0;o<r;o++){let a=.66+Math.random()*.12,l=new ei({map:this.smokeTex,color:new zt(a,a*.98,a*.95),transparent:!0,depthWrite:!1,opacity:0}),c=new yi(l),h=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*3.8;c.userData.target=new A(Math.cos(h)*d,.5+Math.random()*2.8,Math.sin(h)*d),c.userData.spin=(Math.random()-.5)*.12,c.userData.base=3.2+Math.random()*2.6,c.position.set(0,.3,0),c.scale.set(.5,.5,1),l.rotation=Math.random()*6,n.add(c),s.push(c)}n.position.copy(t),this.scene.add(n),this.smokes.push({group:n,sprites:s,t:0,dur:e})}clear(){for(let t of this.decals)t.visible=!1;for(let t of this.bloods)t.visible=!1;for(let t of this.scorches)this.scene.remove(t);this.scorches=[];for(let t of this.smokes)this.scene.remove(t.group);this.smokes=[];for(let t of this.debris)this.scene.remove(t.m);this.debris=[];for(let t of this.parts)t.s.visible=!1,t.life=0;for(let t of this.sparks)t.life=0}update(t){for(let n of this.tracers){if(n.life<=0)continue;n.travelled+=t*420;let s=Math.min(3.5,n.travelled),r=Math.min(n.dist,n.travelled);if(n.travelled-s>n.dist){n.life=0,n.m.visible=!1;continue}n.m.position.copy(n.from).addScaledVector(n.dir,r),n.m.scale.set(1,1,Math.max(.05,Math.min(s,r)))}let e=this.sparkPos;for(let n=0;n<this.sparks.length;n++){let s=this.sparks[n],r=n*6;s.life>0?(s.life-=t,s.v.y-=9.8*t,s.p.addScaledVector(s.v,t),s.p.y<.02&&(s.p.y=.02,s.v.y*=-.35,s.v.x*=.6,s.v.z*=.6),e[r]=s.p.x,e[r+1]=s.p.y,e[r+2]=s.p.z,e[r+3]=s.p.x-s.v.x*.02,e[r+4]=s.p.y-s.v.y*.02,e[r+5]=s.p.z-s.v.z*.02):(e[r]=e[r+3]=0,e[r+1]=e[r+4]=-100,e[r+2]=e[r+5]=0)}this.sparkLines.geometry.attributes.position.needsUpdate=!0;for(let n of this.parts){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.s.visible=!1;continue}n.vel.y-=n.grav*t,n.s.position.addScaledVector(n.vel,t),n.s.position.y<.02&&n.grav>0&&(n.s.position.y=.02,n.vel.set(0,0,0)),n.vel.multiplyScalar(Math.max(0,1-t*n.drag));let s=n.s.scale.x+n.grow*t;n.s.scale.set(s,s,1),n.s.material.rotation+=n.spin*t;let r=n.life/n.max;n.s.material.opacity=n.a0*Math.min(1,r*1.6)}for(let n=this.debris.length-1;n>=0;n--){let s=this.debris[n];s.t+=t,s.m.position.y>.03?(s.v.y-=9.8*t,s.m.position.addScaledVector(s.v,t),s.m.rotation.x+=s.w.x*t,s.m.rotation.y+=s.w.y*t):s.m.position.y=.03,s.t>6&&(this.scene.remove(s.m),this.debris.splice(n,1))}for(let n=this.rings.length-1;n>=0;n--){let s=this.rings[n];s.t+=t;let r=s.t/s.dur,o=.5+r*s.maxR;s.m.scale.set(o,o,o),s.m.material.opacity=Math.max(0,.6*(1-r)),r>=1&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.rings.splice(n,1))}for(let n of this.lights)if(n.life>0){n.life-=t;let s=Math.max(0,n.life/n.max);n.l.intensity=n.peak*s*s}for(let n=this.smokes.length-1;n>=0;n--){let s=this.smokes[n];s.t+=t;let r=Math.min(1,s.t/1.2),o=Math.min(1,Math.max(0,(s.dur-s.t)/3)),a=Math.min(1,s.t/2.5);for(let l of s.sprites){l.position.lerp(l.userData.target,Math.min(1,t*1.1)),l.position.y+=Math.sin(s.t*.4+l.userData.base)*t*.03;let c=l.userData.base*(.25+.75*a)*(1+(1-o)*.3);l.scale.set(c,c,1),l.material.opacity=.9*r*o,l.material.rotation+=t*l.userData.spin}s.t>s.dur&&(this.scene.remove(s.group),this.smokes.splice(n,1))}}};var Oy=i=>document.getElementById(i),dl=class{constructor(t){this.g=t,this.el={};for(let e of["hud","hpv","armv","armicon","timer","money","mdelta","wname","mag","res","scoreT","scoreCT","aliveT","aliveCT","round","killfeed","center","notice","targetname","progress","progresslabel","bombicon","buyicon","scope","blind","hurt","hitdir","spec","buy","board","radar","radarlabel","cross","c1","c2","c3","c4"])this.el[e]=Oy(e);this.centerUntil=0,this.noticeUntil=0,this.moneyDeltaUntil=0,this.buyOpen=!1,this.buyCat=-1,this.hurtAlpha=0,this.hitAlpha=0,this.hitAngle=0,this.radarCtx=this.el.radar.getContext("2d"),this.buildRadarMap(),this.feed=[]}show(t){this.el.hud.classList.toggle("hidden",!t)}buildRadarMap(){let e=document.createElement("canvas");e.width=se*4,e.height=Be*4;let n=e.getContext("2d");for(let s=0;s<Be;s++)for(let r=0;r<se;r++){let o=sn(r,s);n.fillStyle=o==="#"||o==="D"?"rgba(0,0,0,0)":o==="C"?"rgba(120,100,70,0.9)":o==="c"?"rgba(170,145,105,0.9)":o==="p"?"rgba(190,175,150,0.95)":o==="g"?"rgba(120,135,80,0.9)":o==="w"?"rgba(110,95,70,0.9)":o==="b"?"rgba(90,100,110,0.9)":o==="S"?"rgba(150,135,100,0.9)":"rgba(205,185,145,0.85)",n.fillRect(r*4,s*4,4,4)}n.font="bold 22px sans-serif",n.fillStyle="rgba(200,40,30,0.9)",n.textAlign="center",n.textBaseline="middle";for(let s of["A","B"]){let r=xs[s];n.fillText(s,r.center.x/2*4,r.center.z/2*4)}this.radarMap=e,this.radarScale=4}notice(t,e=2.5){this.el.notice.textContent=t,this.noticeUntil=this.g.now+e}center(t,e="#f0e6d0",n=3){this.el.center.textContent=t,this.el.center.style.color=e,this.centerUntil=this.g.now+n}moneyDelta(t){this.el.mdelta.textContent=(t>=0?"+$":"-$")+Math.abs(t),this.el.mdelta.style.color=t>=0?"#8fdc6e":"#ff6a4a",this.moneyDeltaUntil=this.g.now+2.5}hurt(t,e){this.hurtAlpha=Math.min(.9,this.hurtAlpha+t/60),e!==null&&(this.hitAlpha=1,this.hitAngle=e)}kill(t,e,n,s){let r=document.createElement("div"),o=this.g.player;(t===o||e===o)&&(r.className="me");let a=l=>l.team==="T"?"tc":"ctc";for(r.innerHTML=(t&&t!==e?`<span class="${a(t)}">${t.name}</span> `:"")+`<span style="opacity:.85">[${n}${s?" \u271BKopf":""}]</span> <span class="${a(e)}">${e.name}</span>`,this.el.killfeed.prepend(r),this.feed.push({d:r,t:this.g.now+6});this.el.killfeed.children.length>6;)this.el.killfeed.lastChild.remove()}update(t){let e=this.g,n=e.player,s=e.now,o=e.viewEntity()||n;this.el.hpv.textContent=Math.max(0,Math.ceil(o.hp)),this.el.hpv.style.color=o.hp<=25?"#ff5a3c":"",this.el.armv.textContent=Math.ceil(o.armor),this.el.armicon.textContent=o.helmet?"\u26D1":"\u26C9",this.el.money.firstChild.textContent="$"+n.money,s>this.moneyDeltaUntil&&(this.el.mdelta.textContent="");let a=o.curGun(),l=o.curDef();this.el.wname.textContent=l.name+(a&&a.silenced?" (Schalld\xE4mpfer)":"")+(a&&a.burstMode?" (Feuersto\xDF)":""),a?(this.el.mag.textContent=a.mag,this.el.res.textContent="/ "+a.reserve):l.type==="grenade"?(this.el.mag.textContent=o.nades[o.cur],this.el.res.textContent=""):(this.el.mag.textContent="\u2013",this.el.res.textContent="");let c,h=!1;e.phase==="freeze"?c=e.phaseEnd-s:e.bomb.state==="planted"?(c=e.bomb.explodeAt-s,h=!0):e.phase==="live"?c=e.phaseEnd-s:c=0,c=Math.max(0,c),this.el.timer.textContent=h?"\u{1F4A3} "+Math.ceil(c):Math.floor(c/60)+":"+String(Math.floor(c%60)).padStart(2,"0"),this.el.timer.classList.toggle("bomb",h),this.el.scoreT.textContent=e.score.T,this.el.scoreCT.textContent=e.score.CT,this.el.aliveT.textContent=e.entities.filter(w=>w.team==="T"&&w.alive).length+" \u265F",this.el.aliveCT.textContent="\u265F "+e.entities.filter(w=>w.team==="CT"&&w.alive).length,this.el.round.textContent="Runde "+e.roundNum,s>this.centerUntil&&(this.el.center.textContent=""),s>this.noticeUntil&&(this.el.notice.textContent="");for(let w of this.feed)s>w.t&&w.d.remove();this.feed=this.feed.filter(w=>s<=w.t),this.el.bombicon.classList.toggle("hidden",!(n.alive&&n.hasBomb)),this.el.buyicon.classList.toggle("hidden",!e.canBuy(n)),this.buyOpen&&!e.canBuy(n)&&this.closeBuy();let d=o.zoom>0&&l.type==="sniper";this.el.scope.classList.toggle("hidden",!d);let u=!d&&l.type!=="sniper"&&o.alive;this.el.cross.style.display=u||l.type==="sniper"&&!d&&o.alive?"":"none";let f=o.spreadNow?o.spreadNow():.01,p=Math.max(3,Math.min(60,f*(innerHeight/(2*Math.tan(e.camera.fov*Math.PI/360)))*.9)),x=8,g=2,m=(w,T,v,M,C)=>{w.style.left=T+"px",w.style.top=v+"px",w.style.width=M+"px",w.style.height=C+"px"};m(this.el.c1,-g/2,-p-x,g,x),m(this.el.c2,-g/2,p,g,x),m(this.el.c3,-p-x,-g/2,x,g),m(this.el.c4,p,-g/2,x,g);let S=Math.max(0,Math.min(1,(o.blindUntil-s)/1.5))*o.blindStrength;this.el.blind.style.opacity=S.toFixed(3),this.hurtAlpha=Math.max(0,this.hurtAlpha-t*1.5),this.el.hurt.style.opacity=this.hurtAlpha.toFixed(3),this.hitAlpha=Math.max(0,this.hitAlpha-t*1.2);let _=this.el.hitdir.firstChild;_.style.opacity=this.hitAlpha.toFixed(3),_.style.transform=`rotate(${this.hitAngle}rad)`;let y=null,E="";if(n.planting&&(y=(s-n.planting)/Ie.plant,E="Bombe wird gelegt \u2026"),n.defusing&&(y=(s-n.defusing)/(n.hasKit?Ie.defuseKit:Ie.defuse),E="Bombe wird entsch\xE4rft \u2026"),this.el.progress.classList.toggle("hidden",y===null),this.el.progresslabel.textContent=E,y!==null&&(this.el.progress.firstChild.style.width=Math.min(100,y*100)+"%"),n.alive)this.el.spec.textContent="";else{let w=e.specTarget;this.el.spec.textContent=w?`Zuschauer: ${w.name} (${Math.ceil(w.hp)} HP) \u2013 Klick: n\xE4chster Spieler`:"Du bist tot \u2013 warte auf die n\xE4chste Runde"}let b=e.aimedEntity;b?this.el.targetname.innerHTML=b.team===n.team?`<span class="${b.team==="T"?"tc":"ctc"}">Teamkamerad: ${b.name} \xB7 ${Math.ceil(b.hp)} HP</span>`:`<span style="color:#ff6a4a">Gegner: ${b.name}</span>`:this.el.targetname.textContent="",this.drawRadar(o),this.el.radarlabel.textContent=e.locationName(o.pos)}drawRadar(t){let e=this.g,n=this.radarCtx,s=180,r=this.radarScale,o=1.35;n.clearRect(0,0,s,s),n.save(),n.beginPath(),n.arc(s/2,s/2,s/2-2,0,Math.PI*2),n.clip(),n.translate(s/2,s/2),n.rotate(t.yaw),n.scale(o,o);let a=t.pos.x/2*r,l=t.pos.z/2*r;n.drawImage(this.radarMap,-a,-l);let c=(d,u,f=3.2)=>{n.fillStyle=u,n.beginPath(),n.arc(d.x/2*r-a,d.z/2*r-l,f,0,Math.PI*2),n.fill()},h=e.now;for(let d of e.entities)!d.alive||d===t||(d.team===e.player.team?c(d.pos,d.team==="T"?"#f0c060":"#7fb8ff"):e.spotted.get(d.id)>h-1.2&&c(d.pos,"#ff3b2b"));(e.bomb.state==="dropped"||e.bomb.state==="planted")&&(e.player.team==="T"||e.bomb.state==="planted")&&c(e.bomb.pos,h%1<.5?"#ff6a00":"#ffd000",4),n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(s/2,s/2-7),n.lineTo(s/2-5,s/2+5),n.lineTo(s/2+5,s/2+5),n.fill()}toggleBuy(){this.buyOpen?this.closeBuy():this.openBuy()}openBuy(){if(!this.g.canBuy(this.g.player)){this.notice(this.g.buyReason());return}this.buyOpen=!0,this.buyCat=-1,this.el.buy.classList.remove("hidden"),this.renderBuy(),document.exitPointerLock&&document.exitPointerLock()}closeBuy(t=!0){this.buyOpen&&(this.buyOpen=!1,this.el.buy.classList.add("hidden"),t&&this.g.lockPointer())}buyKey(t){if(this.buyCat<0){let e=cr[t-1];if(!e)return;if(e.action){this.g.buy(this.g.player,e.action),this.renderBuy();return}this.buyCat=t-1,this.renderBuy()}else{let e=cr[this.buyCat].items[t-1];e&&(this.g.buy(this.g.player,e)?this.closeBuy():this.renderBuy())}}hasTenth(){let t=cr[this.buyCat];return!!(t&&t.items&&t.items.length>=10)}renderBuy(){let t=this.g.player,e=this.el.buy,n=cr.map((r,o)=>`<div class="row ${o===this.buyCat?"sel":""}" data-cat="${o}"><span><span class="key">${o+1}</span>${r.name}</span></div>`).join(""),s='<h2>W\xE4hle eine Kategorie</h2><div class="stats">Kaufe mit Mausklick oder Zifferntasten. Kaufen ist nur in der Kaufzone und in den ersten Sekunden der Runde m\xF6glich.</div>';if(this.buyCat>=0){let r=cr[this.buyCat];s=`<h2>${r.name}</h2>`+r.items.map((a,l)=>{let c=Sd(a),h=this.g.canBuyItem(t,a),d=c.team?` <span style="opacity:.6;font-size:12px">(${c.team==="T"?"nur T":"nur CT"})</span>`:"";return`<div class="row ${h===!0?"":"off"}" data-item="${a}" title="${h===!0?"":h}"><span><span class="key">${(l+1)%10}</span>${c.name}${d}</span><span class="price">$${c.price}</span></div>`}).join("");let o=je[r.items[0]];o&&o.dmg&&(s+='<div class="stats">Schaden \xB7 Magazin \xB7 Preis siehe Liste. Rechtsklick: Zoom / Schalld\xE4mpfer / Feuersto\xDF je nach Waffe.</div>')}e.innerHTML=`<div class="cats"><h2>Kaufmen\xFC \xB7 $${t.money}</h2>${n}<div class="foot">[B] oder [Esc] schlie\xDFen \xB7 [R\xFCcktaste] zur\xFCck</div></div><div class="items">${s}</div>`,e.querySelectorAll("[data-cat]").forEach(r=>r.addEventListener("click",()=>{this.buyKey(+r.dataset.cat+1)})),e.querySelectorAll("[data-item]").forEach(r=>r.addEventListener("click",()=>{this.g.buy(t,r.dataset.item)?this.closeBuy():this.renderBuy()}))}showBoard(t){if(this.el.board.classList.toggle("hidden",!t),!t)return;let e=this.g,n=s=>{let o=e.entities.filter(a=>a.team===s).sort((a,l)=>l.kills-a.kills||a.deaths-l.deaths).map(a=>`<tr class="${a.alive?"":"dead"} ${a===e.player?"me":""}"><td>${a.name}${a.hasBomb&&e.player.team==="T"?" \u{1F4A3}":""}</td><td>${a.alive?"":"TOT"}</td><td>${a.kills}</td><td>${a.deaths}</td><td>${s===e.player.team?"$"+a.money:""}</td></tr>`).join("");return`<h3 class="${s==="T"?"tc":"ctc"}">${s==="T"?"Terroristen":"Antiterroreinheit"} \u2013 ${e.score[s]}</h3><table><tr><th>Name</th><th></th><th>Kills</th><th>Tode</th><th>Geld</th></tr>${o}</table>`};this.el.board.innerHTML=n("T")+n("CT")+`<div style="opacity:.6;font-size:12px">Runde ${e.roundNum} \xB7 Gewonnen hat, wer zuerst ${Ie.winRounds} Runden holt \xB7 Seitenwechsel nach ${Ie.halftime} Runden</div>`}};var Fy=new A,Hy=new A,ky={head:4,chest:1,stomach:1.25,legs:.75},fl=class{constructor(t,e){this.opts=e,this.canvas=t,this.now=0;let n=this.quality=e.gfx==="low"||e.gfx==="ultra"?e.gfx:"high";this.renderer=new ga({canvas:t,antialias:n==="low",powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,n==="ultra"?2:n==="high"?1.25:1)),this.renderer.toneMapping=Kr,this.renderer.toneMappingExposure=.95,this.renderer.shadowMap.enabled=n!=="low",this.renderer.shadowMap.type=wh,this.renderer.autoClear=!1,Cd(n==="low"?2:Math.min(16,this.renderer.capabilities.getMaxAnisotropy())),this.scene=new Vi,this.scene.fog=new xa(14207922,70,330),this.camera=new on(74,1,.05,1500),this.baseFov=74,this.sky=gu(),this.scene.add(this.sky),this.scene.environment=sf(this.renderer),this.scene.environmentIntensity=.55,this.lights=rf(this.scene,n),this.lights.follow(new A(60,0,64)),this.world=cf(this.scene,n)||{},this.dust=n==="low"?null:af(this.scene),this.effects=new ul(this.scene,n),this.viewmodel=new el,this.viewmodel.setEnvironment(this.scene.environment),this.post=n==="low"?null:of(this.renderer,this.scene,this.camera,this.viewmodel.scene,this.viewmodel.camera,n),this.hud=new dl(this),this.entities=[],this.drops=[],this.grenades=[],this.smokes=[],this.spotted=new Map,this.score={T:0,CT:0},this.lossStreak={T:0,CT:0},this.roundNum=1,this.phase="freeze",this.phaseEnd=0,this.bomb={state:"none",pos:new A,mesh:null,site:null},this.bombMesh=_s("c4",{world:!0}),this.bombMesh.scale.setScalar(1.25),this.bombMesh.visible=!1,this.bombLight=new ni(16719872,0,4),this.bombMesh.add(this.bombLight),this.scene.add(this.bombMesh),this.specIdx=0,this.specTarget=null,this.mouseDX=0,this.mouseDY=0,this.aimedEntity=null,this.paused=!1,this.over=!1,this.setupTeams(),this.resize(),addEventListener("resize",()=>this.resize())}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e,!1),this.post&&this.post.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.viewmodel.camera.aspect=t/e,this.viewmodel.camera.updateProjectionMatrix()}setupTeams(){let t=this.opts,e=t.team;e==="auto"&&(e=Math.random()<.5?"T":"CT");let n=[...md].sort(()=>Math.random()-.5);this.player=new no(this,"Du",e,!1),this.entities.push(this.player);for(let s of["T","CT"]){let r=t.size-(s===e?1:0);for(let o=0;o<r;o++){let a=new no(this,"BOT "+n.pop(),s,!0);a.brain=new Za(a,this,t.difficulty),this.entities.push(a)}}for(let s of this.entities)s.money=Fn.start,s.resetLoadout(),this.makeModel(s)}makeModel(t){t.model&&t.model.dispose(),t.model=$d(t.team,this.entities.indexOf(t)+(t.team==="T"?0:1)),this.scene.add(t.model.root)}start(){this.newRound()}isNear(t,e){return(this.viewEntity()||this.player).pos.distanceToSquared(t)<e*e}roundTimeLeft(){return this.phase==="live"?this.phaseEnd-this.now:Ie.time}newRound(){this.effects.clear();for(let n of this.drops)this.scene.remove(n.mesh);this.drops=[];for(let n of this.grenades)this.scene.remove(n.mesh);this.grenades=[],this.smokes=[],this.spotted.clear(),this.bomb.state="none",this.bombMesh.visible=!1,this.bombLight.intensity=0,this.bombFetcher=null,this.defuserBot=null,this.bomb.defuser=null;let t={T:[...Yh.T].sort(()=>Math.random()-.5),CT:[...Yh.CT].sort(()=>Math.random()-.5)};for(let n of this.entities){n.alive||n.resetLoadout(),n.alive=!0,n.hp=100,n.hasBomb=!1,n.planting=0,n.defusing=0,n.blindUntil=0,n.pendingThrow=null,n.reloadEnd=0,n.zoom=0,n.rezoomAt=0;let s=t[n.team].pop();n.pos.set(s.x+(Math.random()-.5)*.4,0,s.z+(Math.random()-.5)*.4),n.vel.set(0,0,0),n.onGround=!0,n.crouchAmt=0,n.yaw=n.team==="T"?0:Math.PI,n.pitch=0,n.punchP=n.punchY=0,n.cur=n.bestSlot(),n.switchEnd=0,n.frozen=!0,n.model.root.visible=!0,n.model.deathT=0,n.input.fire=n.input.alt=n.input.use=!1}let e=this.entities.filter(n=>n.team==="T");if(e.length){let n=e[Math.floor(Math.random()*e.length)];n.hasBomb=!0,this.bomb.state="carried"}this.phase="freeze",this.phaseEnd=this.now+Ie.freeze,this.roundStart=this.now,this.planBots();for(let n of this.entities)n.isBot&&setTimeout(()=>{},0);this.botsBought=!1,this.hud.center(`Runde ${this.roundNum}`,"#e8b04a",2.5),this.player.hasBomb&&this.hud.notice("Du tr\xE4gst die Bombe! Lege sie auf Platz A oder B (E halten).",5),this.player.select(this.player.bestSlot(),!0),this.hud.closeBuy(!1)}planBots(){let t=Math.random()<.5?"A":"B",e=Md[t],n=Math.random()<.35;this.entities.filter(l=>l.isBot&&l.team==="T").forEach((l,c)=>{let h=n&&c%2?e[1]:e[n||Math.random()<.65?0:1];l.brain.plan({site:t,waypoints:h.map(d=>({...d})),startDelay:this.now+Ie.freeze+Math.random()*2.5})});let r=this.entities.filter(l=>l.isBot&&l.team==="CT"),o=["A","B","A","B","MID","A","B"],a=Math.floor(Math.random()*2);r.forEach((l,c)=>{let h=o[(c+a)%o.length],d=$r[h],u=d[(c+Math.floor(Math.random()*d.length))%d.length];l.brain.plan({site:h==="MID"?"A":h,hold:{pos:u[0],look:u[1],site:h},startDelay:this.now+Ie.freeze+Math.random()*1.5})})}endRound(t,e){if(this.phase==="end"||this.phase==="over")return;this.phase="end",this.phaseEnd=this.now+Ie.end,this.score[t]++;let n=t==="T"?"CT":"T",s=e==="bomb"||e==="defuse";for(let o of this.entities)if(o.team===t)this.addMoney(o,s?Fn.winBomb:Fn.win);else{let a=Math.min(Fn.lossMax,Fn.lossBase+Fn.lossStep*this.lossStreak[n]);this.addMoney(o,a+(n==="T"&&this.bombWasPlanted?Fn.plantBonus:0))}this.lossStreak[t]=0,this.lossStreak[n]++;let r={elim:t==="T"?"Die Terroristen gewinnen!":"Die Antiterroreinheit gewinnt!",bomb:"Ziel zerst\xF6rt \u2013 die Terroristen gewinnen!",defuse:"Bombe entsch\xE4rft \u2013 die Antiterroreinheit gewinnt!",time:"Zeit abgelaufen \u2013 die Antiterroreinheit gewinnt!"}[e];this.hud.center(r,t==="T"?"#e8b04a":"#6fa8e8",Ie.end),jt.jingle(t===this.player.team),this.lastWinner=t}afterRoundEnd(){let t=Ie.halftime;if(this.score.T>=Ie.winRounds||this.score.CT>=Ie.winRounds||this.roundNum>=Ie.maxRounds){this.gameOver();return}if(this.roundNum++,this.bombWasPlanted=!1,this.roundNum===t+1){for(let e of this.entities)e.team=e.team==="T"?"CT":"T",e.money=Fn.start,e.alive=!1,this.makeModel(e);this.score={T:this.score.CT,CT:this.score.T},this.lossStreak={T:0,CT:0},this.newRound(),this.hud.center("Seitenwechsel!","#e8b04a",3);return}this.newRound()}gameOver(){this.phase="over",this.over=!0;let t=this.player.team,e=this.score[t]>this.score[t==="T"?"CT":"T"],n=this.score.T===this.score.CT;this.onGameOver&&this.onGameOver(n?"Unentschieden":e?"Sieg!":"Niederlage",`Endstand ${this.score.T} : ${this.score.CT} (T : CT) \xB7 Deine Bilanz: ${this.player.kills} Kills, ${this.player.deaths} Tode`)}addMoney(t,e){let n=t.money;t.money=Math.max(0,Math.min(Fn.max,t.money+e)),t===this.player&&t.money!==n&&this.hud.moneyDelta(t.money-n)}checkElimination(){if(this.phase!=="live"&&this.phase!=="freeze")return;let t=this.entities.some(n=>n.team==="T"&&n.alive);this.entities.some(n=>n.team==="CT"&&n.alive)?!t&&this.bomb.state!=="planted"&&this.endRound("CT","elim"):this.endRound("T","elim")}canBuy(t){return t.alive&&(this.phase==="freeze"||this.phase==="live"&&this.now-this.phaseEnd+Ie.time<Ie.buy)&&qh(t.team,t.pos.x,t.pos.z)}buyReason(){return this.player.alive?qh(this.player.team,this.player.pos.x,this.player.pos.z)?"Die Kaufzeit ist abgelaufen.":"Du bist nicht in der Kaufzone.":"Du bist tot."}canBuyItem(t,e){let n=je[e]||lr[e];return n?n.team&&n.team!==t.team?"Nicht f\xFCr dein Team":t.money<n.price?"Nicht genug Geld":e==="vest"&&t.armor>=100?"Bereits volle Weste":e==="vesthelm"&&t.armor>=100&&t.helmet||e==="kit"&&t.hasKit?"Bereits vorhanden":n.type==="grenade"&&t.nades[e]>=n.max?"Maximum erreicht":je[e]&&n.slot==="primary"&&t.primary&&t.primary.id===e||je[e]&&n.slot==="secondary"&&t.secondary&&t.secondary.id===e?"Bereits vorhanden":!0:"Unbekannt"}buy(t,e){if(!this.canBuy(t))return t===this.player&&(this.hud.notice(this.buyReason()),jt.denied()),!1;if(e==="ammo1"||e==="ammo2"){let r=e==="ammo1"?t.primary:t.secondary;if(!r||r.reserve>=r.def.reserve)return t===this.player&&jt.denied(),!1;let o=e==="ammo1"?60:40,a=Math.ceil((r.def.reserve-r.reserve)/r.def.mag),l=Math.min(t.money-t.money%o,a*o);return l<o?(t===this.player&&(this.hud.notice("Nicht genug Geld."),jt.denied()),!1):(r.reserve=Math.min(r.def.reserve,r.reserve+l/o*r.def.mag),this.addMoney(t,-l),t===this.player&&jt.buy(),!0)}let n=this.canBuyItem(t,e);if(n!==!0)return t===this.player&&(this.hud.notice(n+"."),jt.denied()),!1;let s=je[e]||lr[e];if(this.addMoney(t,-s.price),e==="vest")t.armor=100;else if(e==="vesthelm")t.armor=100,t.helmet=!0;else if(e==="kit")t.hasKit=!0;else if(s.type==="grenade")t.nades[e]++,t===this.player&&!this.hud.buyOpen&&t.select(e);else{let r=s.slot==="primary"?t.primary:t.secondary;r&&this.dropGun(t,r,!0),t.giveGun(e)}return t===this.player&&(jt.buy(),this.onPlayerWeaponChanged()),!0}botBuy(t){let e=t.team==="T",n=e?"ak47":"m4a1",s=Math.random(),r=a=>(je[a]||lr[a]).price,o=this.roundNum===1||this.roundNum===Ie.halftime+1;t.primary||(t.money>=5750&&s<.18?this.buy(t,"awp"):t.money>=r(n)+1e3?this.buy(t,s<.1?e?"sg552":"aug":n):t.money>=r(n)+650?this.buy(t,n):t.money>=(e?2e3:2250)+650&&!o?this.buy(t,e?"galil":"famas"):t.money>=2400&&!o&&s<.7&&this.buy(t,["mp5","ump45",e?"mac10":"tmp","m3","p90"][Math.floor(Math.random()*5)])),(t.armor<60||!t.helmet)&&(t.money>=1e3&&!o?this.buy(t,"vesthelm"):t.money>=650&&t.armor<60&&this.buy(t,"vest")),!t.primary&&t.money>=650&&Math.random()<.35&&t.secondary&&t.secondary.id!=="deagle"&&this.buy(t,"deagle"),t.money>=300&&Math.random()<.6&&this.buy(t,"he"),t.money>=200&&Math.random()<.4&&this.buy(t,"flash"),t.money>=300&&Math.random()<.25&&this.buy(t,"smoke"),!e&&t.money>=200&&Math.random()<.6&&this.buy(t,"kit"),t.select(t.bestSlot(),!0)}rayEntity(t,e,n,s){let r=t.height(),o=t.pos.y+r,a=null,l=t.pos.x-Math.sin(t.yaw)*.03,c=o-.15,h=t.pos.z-Math.cos(t.yaw)*.03,d=.16,u=e.x-l,f=e.y-c,p=e.z-h,x=u*n.x+f*n.y+p*n.z,g=u*u+f*f+p*p-d*d,m=x*x-g;if(m>=0){let C=-x-Math.sqrt(m);C>0&&C<s&&(a={t:C,group:"head"})}let S=o-.29,_=.24,y=[t.pos.x-_,t.pos.y,t.pos.z-_],E=[t.pos.x+_,S,t.pos.z+_],b=[e.x,e.y,e.z],w=[n.x,n.y,n.z],T=0,v=a?a.t:s,M=!0;for(let C=0;C<3;C++){if(Math.abs(w[C])<1e-9){if(b[C]<y[C]||b[C]>E[C]){M=!1;break}continue}let L=(y[C]-b[C])/w[C],P=(E[C]-b[C])/w[C];if(L>P&&([L,P]=[P,L]),T=Math.max(T,L),v=Math.min(v,P),T>v){M=!1;break}}if(M&&T>0){let C=(e.y+n.y*T-t.pos.y)/(S-t.pos.y);a={t:T,group:C<.47?"legs":C<.68?"stomach":"chest"}}return a}fireBullet(t,e,n,s,r,o){let a=e.clone(),l=8192*.0254,c=r,h=s.penetrate||0,d=0,u=t.eye(new A).addScaledVector(n,.6).add(new A(Math.cos(t.yaw)*.12,-.12,-Math.sin(t.yaw)*.12));for(let f=0;f<4;f++){let p=vs(a.x,a.y,a.z,n.x,n.y,n.z,l),x=p?p.dist:l,g=null,m=null,S=x;for(let E of this.entities){if(E===t||!E.alive||Math.abs(E.pos.x-a.x)>S+2&&Math.abs(E.pos.z-a.z)>S+2)continue;let b=this.rayEntity(E,a,n,S);b&&b.t<S&&(g=E,m=b,S=b.t)}let _=t.isBot?Math.random()<.4:o&&Math.random()<.3;if(g){let E=a.clone().addScaledVector(n,S);_&&this.effects.tracer(u,E);let b=d+S,w=c*Math.pow(s.range,b/(500*.0254));if(this.damage(g,w*ky[m.group],t,s,m.group,n,E),h>0&&(s.type==="sniper"||s.penetrate>1)){a=E.addScaledVector(n,.6),l-=S+.6,d+=S+.6,c*=.5,h--;continue}return}if(!p){_&&this.effects.tracer(u,a.clone().addScaledVector(n,80));return}let y=new A(p.x,p.y,p.z);if(_&&this.effects.tracer(u,y),!p.sky){let E=p.cell==="c"||p.cell==="C"||p.cell==="D";this.effects.impact(p.x,p.y,p.z,p.nx,p.ny,p.nz,E?9071168:14206106,E?"wood":p.cell==="b"?"metal":"stone"),this.isNear(y,25)&&(jt.impact(y),jt.ricochet(y))}if(h>0&&p.pen){let E=y.clone(),b=0;for(;b<2.6&&Yi(E.x,E.y,E.z);)E.addScaledVector(n,.05),b+=.05;if(b<2.6){this.effects.impact(E.x,E.y,E.z,n.x,n.y,n.z,9071168,"wood"),a=E,l-=p.dist+b,d+=p.dist+b,c*=b>1?.35:.6,h--;continue}}return}}meleeTrace(t,e,n,s,r){let o=null,a=null,l=s;for(let h of this.entities){if(h===t||!h.alive)continue;let d=this.rayEntity(h,e,n,l);d&&(o=h,a=d,l=d.t)}if(o){let h=-Math.sin(o.yaw),d=-Math.cos(o.yaw),u=h*n.x+d*n.z>.5,f=e.clone().addScaledVector(n,l);return this.damage(o,r*(u?3:1)*(a.group==="head"?1.5:1),t,je.knife,a.group==="head"?"head":"chest",n,f),!0}let c=vs(e.x,e.y,e.z,n.x,n.y,n.z,s);return c?(this.effects.impact(c.x,c.y,c.z,c.nx,c.ny,c.nz),!0):!1}damage(t,e,n,s,r,o,a){if(!t.alive||n&&n!==t&&n.team===t.team)return;let l=e;if(t.armor>0&&r!=="legs"&&(r!=="head"||t.helmet)&&r!=="none"&&s.pen!==void 0){let h=l*s.pen,d=(l-h)*.5;d>t.armor&&(h=l-t.armor*2,d=t.armor),t.armor=Math.max(0,t.armor-d),l=h}if(l=Math.max(1,Math.round(l)),t.hp-=l,t.lastHurt=this.now,r!=="none"&&(t.vel.x*=.5,t.vel.z*=.5),a&&r!=="none"&&(this.effects.blood(a.x,a.y,a.z,o,r==="head"),t.model&&t.model.hit(),(this.isNear(a,30)||n===this.player)&&jt.hit(n===this.player?null:a,r==="head",t.helmet)),t===this.player){let h=null;if(n&&n!==t){let d=n.pos.x-t.pos.x,u=n.pos.z-t.pos.z;h=-(Math.atan2(-d,-u)-t.yaw)}this.hud.hurt(l,h),t.punchP+=.03}t.isBot&&t.brain&&t.brain.onDamaged(n),t.hp<=0&&this.kill(t,n,s,r==="head")}kill(t,e,n,s){t.alive=!1,t.hp=0,t.deaths++,t.planting=0,t.defusing=0,t.zoom=0,t.deathTime=this.now,t.deathDir=Math.random()<.5?1:-1,e&&e!==t&&(e.team===t.team?(e.kills--,this.addMoney(e,Fn.teamkill)):(e.kills++,this.addMoney(e,n.reward??Fn.kill))),this.hud.kill(e,t,n?n.name:"Welt",s);let r=t.primary||t.secondary;r&&this.dropGun(t,r,!1);for(let o of["he","flash","smoke"])t.nades[o]>0&&t.cur;t.hasBomb&&this.dropBomb(t),t===this.player&&(this.specTarget=null,this.deathCamUntil=this.now+2.2,this.killer=e,this.hud.closeBuy(!1),this.hud.center(e&&e!==t?`Get\xF6tet von ${e.name} (${n.name}${s?", Kopfschuss":""})`:"Du bist gestorben","#ff6a4a",3)),this.defuserBot===t&&(this.defuserBot=null),this.bomb.defuser===t&&(this.bomb.defuser=null),this.checkElimination()}dropGun(t,e,n){e===t.primary?t.primary=null:e===t.secondary&&(t.secondary=null);let s=_s(e.id,{silenced:e.silenced,world:!0});s.traverse(l=>{l.isMesh&&(l.castShadow=!0)});let r=t.eye(new A),o=t.viewDir(new A,!1),a={kind:"gun",gun:e,mesh:s,pos:r.clone().addScaledVector(o,.5),vel:o.clone().multiplyScalar(t.alive?5:1.5).add(t.vel),owner:t,ownerUntil:this.now+1.2,rest:!1};a.pos.y-=.3,s.position.copy(a.pos),s.rotation.y=Math.random()*6,this.scene.add(s),this.drops.push(a),t.alive&&(t.cur==="primary"||t.cur==="secondary")&&!t.curGun()&&t.select(t.bestSlot(),!0),t===this.player&&!n&&this.onPlayerWeaponChanged()}dropBomb(t){t.hasBomb=!1,t.cur==="c4"&&t.select(t.bestSlot(),!0);let e=t.pos.clone();e.y+=1;let n={kind:"bomb",mesh:this.bombMesh,pos:e,vel:t.viewDir(new A,!1).multiplyScalar(t.alive?4:.5),owner:t,ownerUntil:this.now+1.2,rest:!1};this.bombMesh.visible=!0,this.drops.push(n),this.bomb.state="dropped",this.bomb.pos.copy(e),this.bomb.drop=n,t.team==="T"&&this.assignBombFetcher(),this.player.team==="T"&&this.hud.notice("Die Bombe wurde fallen gelassen!")}assignBombFetcher(){let t=null,e=1/0;for(let n of this.entities){if(!n.alive||n.team!=="T"||!n.isBot)continue;let s=n.pos.distanceTo(this.bomb.pos);s<e&&(e=s,t=n)}this.bombFetcher=t}playerDrop(){let t=this.player;if(!t.alive)return;if(t.cur==="c4"&&t.hasBomb){this.dropBomb(t);return}let e=t.curGun();e&&this.dropGun(t,e,!1)}playerUse(){let t=this.player,e=null,n=1.8;for(let s of this.drops){if(s.kind!=="gun")continue;let r=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z);r<n&&(n=r,e=s)}if(e){let r=e.gun.def.slot==="primary"?t.primary:t.secondary;r&&this.dropGun(t,r,!0),this.pickup(t,e)}}pickup(t,e){this.scene.remove(e.mesh),this.drops.splice(this.drops.indexOf(e),1);let n=e.gun;n.def.slot==="primary"?t.primary=n:t.secondary=n,t===this.player&&(jt.pickup(null),this.hud.notice("Aufgehoben: "+n.def.name,1.5)),(t.cur==="knife"||t.cur===n.def.slot||n.def.slot==="primary"&&t.cur==="secondary")&&t.select(n.def.slot,!0),t===this.player&&this.onPlayerWeaponChanged()}updateDrops(t){for(let e of[...this.drops]){if(!e.rest){e.vel.y-=20.32*t;let n=e.pos.clone().addScaledVector(e.vel,t);Yi(n.x,e.pos.y,e.pos.z)&&(e.vel.x*=-.3,n.x=e.pos.x),Yi(n.x,e.pos.y,n.z)&&(e.vel.z*=-.3,n.z=e.pos.z);let s=Math.max(0,bn(Math.floor(n.x/2),Math.floor(n.z/2))),r=s<=e.pos.y+.05?s:0;n.y<=r+.05&&(n.y=r+.05,e.vel.set(0,0,0),e.rest=!0),e.pos.copy(n),e.mesh.position.copy(e.pos),e.kind==="bomb"&&this.bomb.pos.copy(e.pos)}e.kind==="gun"&&(e.mesh.rotation.z=Math.PI/2);for(let n of this.entities){if(!n.alive||n===e.owner&&this.now<e.ownerUntil)continue;let s=n.pos.x-e.pos.x,r=n.pos.z-e.pos.z;if(!(s*s+r*r>1||Math.abs(n.pos.y-e.pos.y)>1.6))if(e.kind==="bomb"){if(n.team!=="T"){n.isBot&&(n.brain.heardBombSite=!0);continue}this.drops.splice(this.drops.indexOf(e),1),this.bombMesh.visible=!1,n.hasBomb=!0,this.bomb.state="carried",this.bombFetcher=null,n===this.player&&(jt.pickup(null),this.hud.notice("Du hast die Bombe aufgehoben!"));break}else{let o=e.gun.def.slot,a=o==="primary"?n.primary:n.secondary;if(!a){this.pickup(n,e);break}if(n.isBot&&o==="primary"&&e.gun.def.price>a.def.price&&e.gun.mag+e.gun.reserve>10){this.dropGun(n,a,!0),this.pickup(n,e);break}}}}}throwGrenade(t,e,n){let s=t.eye(new A),r=t.yaw,o=t.pitch+.1,a=new A(-Math.sin(r)*Math.cos(o),Math.sin(o),-Math.cos(r)*Math.cos(o)),l=n?18:8,c=_s(e,{world:!0});c.scale.setScalar(1.15);let h={type:e,pos:s.clone().addScaledVector(a,.4),vel:a.multiplyScalar(l).add(t.vel.clone().multiplyScalar(.8)),mesh:c,thrower:t,t:0,fuse:e==="smoke"?1.8:1.6,done:!1,still:0};Yi(h.pos.x,h.pos.y,h.pos.z)&&h.pos.copy(s),c.position.copy(h.pos),this.scene.add(c),this.grenades.push(h),this.emitNoise(t,8)}updateGrenades(t){let e=20.32*.55;for(let n of[...this.grenades]){n.t+=t;let s=4,r=t/s;for(let a=0;a<s;a++){n.vel.y-=e*r;let l=n.pos.clone().addScaledVector(n.vel,r),c=!1;Yi(l.x,n.pos.y,n.pos.z)&&n.pos.y>.02&&(n.vel.x*=-.45,l.x=n.pos.x,c=!0),Yi(l.x,n.pos.y,l.z)&&n.pos.y>.02&&(n.vel.z*=-.45,l.z=n.pos.z,c=!0);let h=Math.max(0,bn(Math.floor(l.x/2),Math.floor(l.z/2)));l.y<h+.05&&h<=n.pos.y+.01?(l.y=h+.05,n.vel.y<-1.5&&(c=!0),n.vel.y=Math.abs(n.vel.y)*.35,n.vel.x*=.65,n.vel.z*=.65,Math.abs(n.vel.y)<.6&&(n.vel.y=0)):l.y<.05&&(l.y=.05,n.vel.y=0),c&&this.isNear(l,25)&&jt.bounce(l),n.pos.copy(l)}n.mesh.position.copy(n.pos),n.mesh.rotation.x+=t*8*Math.min(1,n.vel.length()/5);let o=n.vel.length()<.4;(n.type!=="smoke"&&n.t>=n.fuse||n.type==="smoke"&&n.t>=n.fuse&&o||n.t>6)&&this.detonate(n)}}detonate(t){this.scene.remove(t.mesh),this.grenades.splice(this.grenades.indexOf(t),1);let e=t.pos;if(t.type==="he"){this.effects.explosion(e),jt.explosion(e,!1);for(let n of this.entities){if(!n.alive)continue;let s=new A(n.pos.x,n.pos.y+1,n.pos.z),r=s.distanceTo(e);if(r>9||!to(new A(e.x,e.y+.3,e.z),s))continue;let o=98*(1-r/9);if(n.armor>0){let a=Math.min(n.armor,o*.25);n.armor-=a,o*=.5}n.team===t.thrower.team&&n!==t.thrower||this.damage(n,o,t.thrower,{name:"HE-Granate",reward:300},"none",new A(0,1,0),null)}this.emitNoise(t.thrower,40,e)}else if(t.type==="flash"){this.effects.flashbang(e),jt.flashbang(e);for(let n of this.entities){if(!n.alive)continue;let s=n.eye(new A),r=s.distanceTo(e);if(r>35||!to(e.clone().setY(e.y+.1),s))continue;let o=e.clone().sub(s).normalize(),a=n.viewDir(new A).dot(o),l=a>.5?1:a>0?.6:a>-.5?.3:.15;l*=Math.max(.2,1-r/35);let c=.4+4.5*l;this.now+c>n.blindUntil&&(n.blindUntil=this.now+c,n.blindStrength=Math.min(1,l*1.4+.2)),n===this.player&&jt.ringing(l)}}else t.type==="smoke"&&(jt.smoke(e),this.effects.smoke(e.clone(),18),this.smokes.push({pos:e.clone().setY(e.y+1.2),start:this.now,end:this.now+18,r:3.8}))}smokeBlocks(t,e){for(let n of this.smokes){if(this.now<n.start+1||this.now>n.end-2.5)continue;let s=Fy.subVectors(e,t),r=Hy.subVectors(n.pos,t),o=s.lengthSq(),a=Math.max(0,Math.min(1,r.dot(s)/o)),l=t.x+s.x*a-n.pos.x,c=t.y+s.y*a-n.pos.y,h=t.z+s.z*a-n.pos.z;if(l*l+c*c*.5+h*h<n.r*n.r)return!0}return!1}canSee(t,e,n){let s=t.eye(new A),r=e.pos.x-s.x,o=e.pos.z-s.z,a=Math.hypot(r,o);if(a>110||this.now<t.blindUntil&&t.blindStrength>.4)return!1;let l=-Math.sin(t.yaw),c=-Math.cos(t.yaw),h=(r*l+o*c)/(a||1);if(a>2.5&&h<Math.cos(n))return!1;let d=e.height(),u=[new A(e.pos.x,e.pos.y+d-.15,e.pos.z),new A(e.pos.x,e.pos.y+d*.6,e.pos.z)];for(let f of u)if(to(s,f)&&!this.smokeBlocks(s,f))return!0;return!1}emitNoise(t,e,n=null){let s=n||t.pos;for(let r of this.entities)!r.isBot||!r.alive||r.team===t.team||r.pos.distanceToSquared(s)<e*e&&r.brain.hear(s)}onShot(t,e,n){t===this.player?this.viewmodel.fire():this.isNear(t.pos,60)&&(n||(t.model.fire(),this.effects.muzzle(t.model.muzzleWorld(new A)))),t===this.player||this.viewEntity()===t?(jt.shot(e.snd,null,n),t!==this.player&&this.viewmodel.fire()):jt.shot(e.snd,t.eye(new A),n),n?this.emitNoise(t,8):this.emitNoise(t,45)}onPlayerWeaponChanged(t){t&&this.hud.notice(t,1.5)}updateBomb(t){let e=this.bomb;for(let r of this.entities){if(!r.alive||!r.hasBomb){r.planting=0;continue}let o=r.input.use||r.cur==="c4"&&r.input.fire,a=Qr(r.pos.x,r.pos.z);if(o&&a&&r.onGround&&this.phase==="live"){r.planting||(r.planting=this.now,r.plantBeeps=0,r.cur!=="c4"&&(r.last=r.cur,r.cur="c4",r.switchEnd=this.now+.3),r===this.player&&this.onPlayerWeaponChanged());let l=Math.floor((this.now-r.planting)/.45);l>r.plantBeeps&&(r.plantBeeps=l,this.isNear(r.pos,15)&&jt.keypad(r.pos,l)),this.now-r.planting>=Ie.plant&&this.plantBomb(r,a)}else o&&r===this.player&&!a&&!this.plantHintAt&&(this.hud.notice("Die Bombe kann nur auf Bombenplatz A oder B gelegt werden."),this.plantHintAt=this.now+2),this.plantHintAt&&this.now>this.plantHintAt&&(this.plantHintAt=0),r.planting=0}if(e.state!=="planted")return;let n=e.explodeAt-this.now,s=n>20?1:n>10?.6:n>5?.35:n>2?.18:.1;if(this.now>=e.nextBeep&&(e.nextBeep=this.now+s,jt.beep(e.pos,n<5),this.bombLight.intensity=3),this.bombLight.intensity=Math.max(0,this.bombLight.intensity-t*20),e.defuser){let r=e.defuser,o=Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<1.6;if(!r.alive||!r.input.use||!o)r.defusing=0,e.defuser=null;else{let a=r.hasKit?Ie.defuseKit:Ie.defuse;if(Math.floor((this.now-r.defusing)/.5)!==Math.floor((this.now-t-r.defusing)/.5)&&jt.defuseTick(e.pos),this.now-r.defusing>=a){e.state="defused",r.defusing=0,e.defuser=null,this.bombLight.intensity=0,this.addMoney(r,300),this.endRound("CT","defuse");return}}}else if(this.phase==="live"){for(let r of this.entities)if(!(!r.alive||r.team!=="CT"||!r.input.use)&&Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<1.6&&Math.abs(r.pos.y-e.pos.y)<1.5){e.defuser=r,r.defusing=this.now,r===this.player&&this.hud.notice(r.hasKit?"Entsch\xE4rfe mit Set (5 Sek.) \u2026":"Entsch\xE4rfe ohne Set (10 Sek.) \u2026",2);break}}this.now>=e.explodeAt&&e.state==="planted"&&this.explodeBomb()}plantBomb(t,e){let n=this.bomb;t.hasBomb=!1,t.planting=0,t.select(t.bestSlot(),!0),n.state="planted",n.site=e,n.pos.set(t.pos.x-Math.sin(t.yaw)*.4,t.pos.y+.05,t.pos.z-Math.cos(t.yaw)*.4),Yi(n.pos.x,n.pos.y+.1,n.pos.z)&&n.pos.set(t.pos.x,t.pos.y+.05,t.pos.z),n.explodeAt=this.now+Ie.bomb,n.nextBeep=this.now,this.bombMesh.position.copy(n.pos),this.bombMesh.rotation.set(0,t.yaw,0),this.bombMesh.visible=!0,this.bombWasPlanted=!0,this.addMoney(t,300),this.hud.center("Die Bombe wurde gelegt!","#ff6a4a",3),jt.radio();for(let s of this.entities)s.isBot&&(s.brain.hold=null,s.brain.path=null);this.defuserBot=null}explodeBomb(){let t=this.bomb;t.state="exploded",this.bombMesh.visible=!1,this.bombLight.intensity=0,this.effects.bigExplosion(t.pos),jt.explosion(t.pos,!0),this.endRound("T","bomb");for(let e of this.entities){if(!e.alive)continue;let n=e.pos.distanceTo(t.pos);n<22&&this.damage(e,500*Math.pow(1-n/22,1.4)+(n<10?100:0),null,{name:"Bombe",pen:1},"none",new A(0,1,0),null)}this.camShake=1.2}viewEntity(){return this.player.alive?this.player:this.now<(this.deathCamUntil||0)?null:((!this.specTarget||!this.specTarget.alive)&&this.nextSpec(),this.specTarget)}nextSpec(){let t=this.entities.filter(n=>n.alive&&n!==this.player&&n.team===this.player.team),e=t.length?t:this.entities.filter(n=>n.alive&&n!==this.player);if(!e.length){this.specTarget=null;return}this.specIdx=(this.specIdx+1)%e.length,this.specTarget=e[this.specIdx]}locationName(t){let e=t.x/2,n=t.z/2,s=Qr(t.x,t.z);return s?"Bombenplatz "+s:n>=53&&e>=22&&e<38?"T-Spawn":n<=13&&e>=21&&e<35?"CT-Spawn":e>=48&&n>=20?"Langer Weg":e>=38&&n>=55?"Weg zum langen Gang":e>=36&&n>=18&&n<26?"Steg":e>=27&&e<32&&n>=32?"Mitte":e>=24&&e<36&&n>=24&&n<32?"Mittelplatz":e>=27&&e<32&&n>=14&&n<24?"CT-Mitte":e>=18&&e<27&&n>=14&&n<17?"B-Tore":n>=36&&n<39&&e>=11&&e<27?"Unterer Tunnel":e<15&&n>=22&&n<30?"Tunnelhalle":e<12&&n>=30?"Oberer Tunnel":n>=54&&e<22?"Tunneleingang":e>=36&&n<20?"A-Zugang":e<22&&n<22?"B-Bereich":""}update(t){if(this.over)return;this.now+=t;let e=this.now;if(this.phase==="freeze"&&!this.botsBought&&e>this.roundStart+.5){this.botsBought=!0;for(let s of this.entities)s.isBot&&this.botBuy(s)}if(this.phase==="freeze"&&e>=this.phaseEnd){this.phase="live",this.phaseEnd=e+Ie.time;for(let s of this.entities)s.frozen=!1;jt.radio(),this.hud.center("Los, los, los!","#8fdc6e",1.5)}else if(this.phase==="live"&&this.bomb.state!=="planted"&&e>=this.phaseEnd)this.endRound("CT","time");else if(this.phase==="end"&&e>=this.phaseEnd){this.afterRoundEnd();return}for(let s of this.entities)s.isBot&&s.alive&&s.brain.update(t);for(let s of this.entities)s.update(t);this.resolveCollisions(),this.updateBomb(t),this.updateGrenades(t),this.updateDrops(t),this.effects.update(t),this.aimedEntity=null;let n=this.player;if(n.alive){let s=n.eye(new A),r=n.viewDir(new A),o=vs(s.x,s.y,s.z,r.x,r.y,r.z,60),a=o?o.dist:60;for(let l of this.entities){if(l===n||!l.alive)continue;let c=this.rayEntity(l,s,r,a);c&&(a=c.t,this.aimedEntity=l)}this.aimedEntity&&this.aimedEntity.team!==n.team&&this.smokeBlocks(s,this.aimedEntity.eye(new A))&&(this.aimedEntity=null)}this.hud.update(t)}resolveCollisions(){let t=this.entities.filter(e=>e.alive);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(Math.abs(s.pos.y-r.pos.y)>1.6)continue;let o=r.pos.x-s.pos.x,a=r.pos.z-s.pos.z,l=Math.hypot(o,a),c=.4*1.6;if(l<c&&l>1e-4){let h=(c-l)/2,d=o/l,u=a/l,f=s.pos.x-d*h,p=s.pos.z-u*h,x=r.pos.x+d*h,g=r.pos.z+u*h;s.blocked(f,p,s.pos.y)||(s.pos.x=f,s.pos.z=p),r.blocked(x,g,r.pos.y)||(r.pos.x=x,r.pos.z=g)}}}render(t){let e=this.viewEntity(),n=this.camera,s=this.baseFov;if(e){let o=e.eye(new A);n.position.copy(o),n.rotation.order="YXZ",n.rotation.set(e.pitch+e.punchP,e.yaw+e.punchY,0);let a=e.curDef();e.zoom&&a.zoom&&(s=a.zoom[e.zoom-1]*(this.baseFov/90))}else{let o=this.player,a=Math.min(1,(this.now-o.deathTime)/1.5);n.position.set(o.pos.x,o.pos.y+1.6+a*2.5,o.pos.z);let l=this.killer&&this.killer!==o?this.killer.pos:new A(o.pos.x+1,0,o.pos.z);n.lookAt(l.x,l.y+1.2,l.z)}this.camShake>0&&(this.camShake=Math.max(0,this.camShake-t),n.rotation.x+=(Math.random()-.5)*.03*this.camShake,n.rotation.y+=(Math.random()-.5)*.03*this.camShake),Math.abs(n.fov-s)>.01&&(n.fov=s,n.updateProjectionMatrix());for(let o of this.entities){let a=o.alive?o.curId():null,l=o.curGun();o.model.setWeapon(a,l&&l.silenced);let c=o.pos.distanceToSquared(n.position)>3600;(!c||(this.frameNo+o.id)%2===0)&&o.model.update(o,c?t*2:t,this.now),o.model.root.visible=o!==e}if(this.frameNo=(this.frameNo||0)+1,this.lights.follow(n.position),this.dust&&this.dust.update(t,n.position,this.now),this.sky.position.copy(n.position),this.sky.material.uniforms.time.value=this.now,this.world.lights)for(let o of this.world.lights)o.visible=o.position.distanceToSquared(n.position)<900;jt.setListener(n.position.x,n.position.y,n.position.z,e?e.yaw:0);let r=!!(e&&!(e.zoom&&e.curDef().type==="sniper"));r&&(this.viewmodel.setWeapon(e),this.viewmodel.update(t,e,this.now,this.mouseDX,this.mouseDY)),this.post?(this.post.vm.enabled=r,this.post.composer.render(t)):(this.renderer.clear(),this.renderer.render(this.scene,n),r&&(this.renderer.clearDepth(),this.renderer.render(this.viewmodel.scene,this.viewmodel.camera))),this.mouseDX=0,this.mouseDY=0}lockPointer(){this.onRequestLock&&this.onRequestLock()}dispose(){this.over=!0,this.renderer.dispose()}};var Re=i=>document.getElementById(i),bs=Re("view"),An={team:"auto",size:5,difficulty:"normal",sens:1.4,volume:.6,gfx:"high"};try{Object.assign(An,JSON.parse(localStorage.getItem("sandsturm-opts")||"{}"))}catch{}function ml(i,t,e=!1){let n=Re(i);n.querySelectorAll("button").forEach(s=>{s.classList.toggle("on",String(An[t])===s.dataset.v),s.addEventListener("click",()=>{n.querySelectorAll("button").forEach(r=>r.classList.remove("on")),s.classList.add("on"),An[t]=e?+s.dataset.v:s.dataset.v})})}ml("optTeam","team");ml("optSize","size",!0);ml("optDiff","difficulty");ml("optGfx","gfx");Re("optSens").value=An.sens;Re("sensv").textContent=(+An.sens).toFixed(2);Re("optSens").addEventListener("input",i=>{An.sens=+i.target.value,Re("sensv").textContent=An.sens.toFixed(2)});Re("optVol").value=An.volume;Re("optVol").addEventListener("input",i=>{An.volume=+i.target.value,jt.setVolume(An.volume)});var Et=null,uf=0,ff=!1,Tn=new Set;function mr(){return document.pointerLockElement===bs}function pl(){try{let i=bs.requestPointerLock({unadjustedMovement:!0});i&&i.catch&&i.catch(()=>{try{bs.requestPointerLock()}catch{}})}catch{try{bs.requestPointerLock()}catch{}}}var df=!1,vu=!1;async function pf(){if(vu)return;vu=!0,localStorage.setItem("sandsturm-opts",JSON.stringify(An)),jt.init(),jt.setVolume(An.volume),Et&&(Et.dispose(),Et.hud.show(!1),Et=null);let i=Re("loading");df||(i.classList.remove("hidden"),await kd(t=>{Re("loadbar").style.width=Math.round(t*100)+"%",Re("loadtxt").textContent="Texturen werden erzeugt \u2026 "+Math.round(t*100)+" %"}),df=!0),Re("loadtxt").textContent="Karte wird gebaut \u2026",i.classList.remove("hidden"),await new Promise(t=>setTimeout(t,30));try{Et=new fl(bs,An)}finally{i.classList.add("hidden"),vu=!1}window.__game=Et,Et.onRequestLock=pl,Et.onGameOver=(t,e)=>{document.exitPointerLock&&document.exitPointerLock(),Re("goTitle").textContent=t,Re("goText").textContent=e,Re("gameover").classList.remove("hidden")},Et.start(),Re("menu").classList.add("hidden"),Re("gameover").classList.add("hidden"),Et.hud.show(!0),pl()}Re("startBtn").addEventListener("click",pf);Re("againBtn").addEventListener("click",pf);Re("resumeBtn").addEventListener("click",()=>{pl()});Re("quitBtn").addEventListener("click",()=>{Et&&(Et.dispose(),Et.hud.show(!1),Et=null),Re("pause").classList.add("hidden"),Re("menu").classList.remove("hidden")});document.addEventListener("pointerlockchange",()=>{!Et||Et.over||(mr()?(Re("pause").classList.add("hidden"),Et.paused=!1):Et.hud.buyOpen||(Et.paused=!0,Re("pause").classList.remove("hidden"),yu()))});bs.addEventListener("click",()=>{Et&&!mr()&&!Et.hud.buyOpen&&pl()});function yu(){if(Tn.clear(),!Et)return;let i=Et.player.input;i.f=i.s=0,i.fire=i.alt=i.jump=i.crouch=i.walk=i.use=!1}function mf(){if(!Et)return;let i=Et.player.input;i.f=(Tn.has("KeyW")?1:0)-(Tn.has("KeyS")?1:0),i.s=(Tn.has("KeyD")?1:0)-(Tn.has("KeyA")?1:0),i.jump=Tn.has("Space"),i.crouch=Tn.has("KeyC")||Tn.has("ControlLeft")||Tn.has("ControlRight"),i.walk=Tn.has("ShiftLeft")||Tn.has("ShiftRight"),i.use=Tn.has("KeyE")}addEventListener("keydown",i=>{if(!Et||Et.over)return;let t=Et.hud.buyOpen;if(i.code==="Tab"){i.preventDefault(),ff=!0,Et.hud.showBoard(!0);return}if(t){if(i.preventDefault(),i.code==="KeyB"||i.code==="Escape"){Et.hud.closeBuy(i.code==="KeyB"),i.code==="Escape"&&(Et.paused=!0,Re("pause").classList.remove("hidden"));return}let n=i.code.match(/^(Digit|Numpad)(\d)$/);if(i.code==="Backspace"){Et.hud.buyCat=-1,Et.hud.renderBuy();return}if(n){let s=+n[2];s===0?Et.hud.buyCat>=0&&Et.hud.hasTenth()?Et.hud.buyKey(10):(Et.hud.buyCat=-1,Et.hud.renderBuy()):Et.hud.buyKey(s)}return}if(!mr())return;i.ctrlKey&&i.code!=="ControlLeft"&&i.code!=="ControlRight"&&i.preventDefault(),["Space","KeyW","KeyA","KeyS","KeyD"].includes(i.code)&&i.preventDefault(),Tn.add(i.code),mf();let e=Et.player;if(!i.repeat)switch(i.code){case"Digit1":e.select("primary");break;case"Digit2":e.select("secondary");break;case"Digit3":e.select("knife");break;case"Digit4":if(["he","flash","smoke"].includes(e.cur))e.cycleNade();else{let n=["he","flash","smoke"].find(s=>e.nades[s]>0);n&&e.select(n)}break;case"Digit5":e.select("c4");break;case"KeyQ":e.hasSlot(e.last)&&e.select(e.last);break;case"KeyR":e.input.reload=!0;break;case"KeyG":Et.playerDrop();break;case"KeyE":(Et.bomb.state!=="planted"||e.team!=="CT")&&Et.playerUse();break;case"KeyB":Et.hud.openBuy(),yu();break}});addEventListener("keyup",i=>{i.code==="Tab"&&(ff=!1,Et&&Et.hud.showBoard(!1)),Tn.delete(i.code),mf()});addEventListener("blur",yu);bs.addEventListener("mousedown",i=>{if(!(!Et||!mr())){if(!Et.player.alive){i.button===0&&Et.nextSpec();return}i.button===0&&(Et.player.input.fire=!0),i.button===2&&(Et.player.input.alt=!0)}});addEventListener("mouseup",i=>{Et&&(i.button===0&&(Et.player.input.fire=!1),i.button===2&&(Et.player.input.alt=!1))});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("wheel",i=>{if(!Et||!mr()||!Et.player.alive)return;let t=["primary","secondary","knife","he","flash","smoke","c4"],e=Et.player,n=t.filter(r=>e.hasSlot(r)),s=n.indexOf(e.cur);s=(s+(i.deltaY>0?1:-1)+n.length)%n.length,e.select(n[s])},{passive:!0});addEventListener("mousemove",i=>{if(!Et||!mr())return;let t=Et.player;if(Et.mouseDX+=i.movementX,Et.mouseDY+=i.movementY,!t.alive||Et.paused)return;let e=.0022*An.sens,n=t.curDef();t.zoom&&n.zoom&&(e*=n.zoom[t.zoom-1]/90),t.yaw-=i.movementX*e,t.pitch=Math.max(-1.5,Math.min(1.5,t.pitch-i.movementY*e))});function gf(i){requestAnimationFrame(gf);let t=Math.min(.05,(i-uf)/1e3||.016);if(uf=i,!!Et){if(!Et.paused&&!Et.over){let e=t;for(;e>1e-4;){let n=Math.min(e,.011111111111111112);if(Et.update(n),e-=n,Et.over)break}}Et&&Et.render(t)}}requestAnimationFrame(gf);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
