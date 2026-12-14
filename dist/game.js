(()=>{var Bf=0,F0=1,Ff=2;var ed=1,Oh=2,yi=3,Vi=0,gn=1,$e=2,tn=0,Hi=1,xn=2,H0=3,k0=4,Bh=5,kn=100,Hf=101,kf=102,Vf=103,Gf=104,hr=200,Wf=201,Xf=202,qf=203,fc=204,pc=205,Ka=206,Yf=207,ja=208,Zf=209,Kf=210,jf=211,Jf=212,Qf=213,$f=214,mc=0,gc=1,xc=2,tr=3,vc=4,yc=5,Mc=6,_c=7,nd=0,tp=1,ep=2,ki=0,Fh=1,Hh=2,kh=3,so=4,np=5,Vh=6,Gh=7;var id=300,er=301,nr=302,bc=303,Sc=304,Ja=306,Sn=1e3,ps=1001,Ec=1002,en=1003,ip=1004;var Io=1005;var Vn=1006,Pl=1007;var ms=1008;var Qn=1009,sd=1010,rd=1011,Gr=1012,Wh=1013,gs=1014,oi=1015,Ze=1016,Xh=1017,qh=1018,Gi=1020,od=35902,ad=1021,ld=1022,zn=1023,cd=1024,hd=1025,Js=1026,Wi=1027,Yh=1028,Zh=1029,ud=1030,Kh=1031;var jh=1033,ha=33776,ua=33777,da=33778,fa=33779,wc=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Dc=37808,Lc=37809,Uc=37810,Nc=37811,zc=37812,Oc=37813,Bc=37814,Fc=37815,Hc=37816,kc=37817,Vc=37818,Gc=37819,Wc=37820,Xc=37821,pa=36492,qc=36494,Yc=36495,dd=36283,Zc=36284,Kc=36285,jc=36286;var ma=2300,Jc=2301,Il=2302,V0=2400,G0=2401,W0=2402;var sp=3200,rp=3201;var Jh=0,op=1,Bi="",xe="srgb",En="srgb-linear",Qa="linear",Me="srgb";var Ps=7680;var X0=519,ap=512,lp=513,cp=514,fd=515,hp=516,up=517,dp=518,fp=519,Qc=35044;var q0="300 es",_i=2e3,ga=2001,Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,$c=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function pp(i,t){return(i%t+t)%t}function Ll(i,t,e){return(1-e)*i+e*t}function ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var q=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],b=s[4],y=s[7],C=s[2],T=s[5],S=s[8];return r[0]=o*x+a*M+l*C,r[3]=o*m+a*b+l*T,r[6]=o*p+a*y+l*S,r[1]=c*x+h*M+d*C,r[4]=c*m+h*b+d*T,r[7]=c*p+h*y+d*S,r[2]=u*x+f*M+g*C,r[5]=u*m+f*b+g*T,r[8]=u*p+f*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new re;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=xa("canvas");return i.style.display="block",i}var Y0={};function Or(i){i in Y0||(Y0[i]=!0,console.warn(i))}function gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:En,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bi?Qa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Z0=[.64,.33,.3,.6,.15,.06],K0=[.2126,.7152,.0722],j0=[.3127,.329],J0=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q0=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[En]:{primaries:Z0,whitePoint:j0,transfer:Qa,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:K0,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:Z0,whitePoint:j0,transfer:Me,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:K0,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});var Is,th=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=xa("canvas")),Is.width=t.width,Is.height=t.height;let n=Is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,va=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mp=0,dn=class i extends Xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ps,s=ps,r=Vn,o=ms,a=zn,l=Qn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=bi(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=id;dn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,C=(p+1)/2,T=(h+u)/4,S=(d+x)/4,E=(g+m)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=S/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=S/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends Xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new va(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ya=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*x,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let C=Math.sqrt(b),T=Math.atan2(C,p*M);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let y=a*M;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new A,$0=new Ae,Ei=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),Lo.subVectors(this.max,Tr),Ds.subVectors(t.a,Tr),Ls.subVectors(t.b,Tr),Us.subVectors(t.c,Tr),Di.subVectors(Ls,Ds),Li.subVectors(Us,Ls),os.subVectors(Ds,Us);let e=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-os.z,os.y,Di.z,0,-Di.x,Li.z,0,-Li.x,os.z,0,-os.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-os.y,os.x,0];return!Ol(e,Ds,Ls,Us,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,Ds,Ls,Us,Lo))?!1:(Uo.crossVectors(Di,Li),e=[Uo.x,Uo.y,Uo.z],Ol(e,Ds,Ls,Us,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pi=[new A,new A,new A,new A,new A,new A,new A,new A],Kn=new A,Do=new Ei,Ds=new A,Ls=new A,Us=new A,Di=new A,Li=new A,os=new A,Tr=new A,Lo=new A,Uo=new A,as=new A;function Ol(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _p=new Ei,Ar=new A,Bl=new A,wi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Bl)),this.expandByPoint(Ar.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new A,Fl=new A,No=new A,Ui=new A,Hl=new A,zo=new A,kl=new A,Wr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Ui.dot(this.direction),l=-Ui.dot(No),c=Ui.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fl).addScaledVector(No,u),f}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){Hl.subVectors(e,t),zo.subVectors(n,t),kl.crossVectors(Hl,zo);let o=this.direction.dot(kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let l=a*this.direction.dot(zo.crossVectors(Ui,zo));if(l<0)return null;let c=a*this.direction.dot(Hl.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Sp)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ni.crossVectors(n,Un),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ni.crossVectors(n,Un)),Ni.normalize(),Oo.crossVectors(Un,Ni),s[0]=Ni.x,s[4]=Oo.x,s[8]=Un.x,s[1]=Ni.y,s[5]=Oo.y,s[9]=Un.y,s[2]=Ni.z,s[6]=Oo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],b=n[7],y=n[11],C=n[15],T=s[0],S=s[4],E=s[8],v=s[12],_=s[1],w=s[5],L=s[9],I=s[13],U=s[2],z=s[6],O=s[10],K=s[14],k=s[3],j=s[7],nt=s[11],ht=s[15];return r[0]=o*T+a*_+l*U+c*k,r[4]=o*S+a*w+l*z+c*j,r[8]=o*E+a*L+l*O+c*nt,r[12]=o*v+a*I+l*K+c*ht,r[1]=h*T+d*_+u*U+f*k,r[5]=h*S+d*w+u*z+f*j,r[9]=h*E+d*L+u*O+f*nt,r[13]=h*v+d*I+u*K+f*ht,r[2]=g*T+x*_+m*U+p*k,r[6]=g*S+x*w+m*z+p*j,r[10]=g*E+x*L+m*O+p*nt,r[14]=g*v+x*I+m*K+p*ht,r[3]=M*T+b*_+y*U+C*k,r[7]=M*S+b*w+y*z+C*j,r[11]=M*E+b*L+y*O+C*nt,r[15]=M*v+b*I+y*K+C*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=d*m*c-x*u*c+x*l*f-a*m*f-d*l*p+a*u*p,b=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,y=h*x*c-g*d*c+g*a*f-o*x*f-h*a*p+o*d*p,C=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,T=e*M+n*b+s*y+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return t[0]=M*S,t[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*S,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*S,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*S,t[4]=b*S,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*S,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*S,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*S,t[8]=y*S,t[9]=(g*d*r-h*x*r-g*n*f+e*x*f+h*n*p-e*d*p)*S,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*S,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*S,t[12]=C*S,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*S,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*S,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,M=l*c,b=l*h,y=l*d,C=n.x,T=n.y,S=n.z;return s[0]=(1-(x+p))*C,s[1]=(f+y)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+b)*S,s[9]=(m-M)*S,s[10]=(1-(u+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let c=1/r,h=1/o,d=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_i){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(a===_i)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ga)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,g,x;if(a===_i)g=(o+r)*d,x=-2*d;else if(a===ga)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new A,jn=new Gt,bp=new A(0,0,0),Sp=new A(1,1,1),Ni=new A,Oo=new A,Un=new A,tu=new Gt,eu=new Ae,Ve=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ep=0,nu=new A,zs=new Ae,gi=new Gt,Bo=new A,Rr=new A,wp=new A,Tp=new Ae,iu=new A(1,0,0),su=new A(0,1,0),ru=new A(0,0,1),ou={type:"added"},Ap={type:"removed"},Os={type:"childadded",child:null},Vl={type:"childremoved",child:null},cn=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new Ve,n=new Ae,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new re}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bo.copy(t):Bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Rr,Bo,this.up):gi.lookAt(Bo,Rr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(gi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),Os.child=t,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new A(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new A,xi=new A,Gl=new A,vi=new A,Bs=new A,Fs=new A,au=new A,Wl=new A,Xl=new A,ql=new A,Yl=new Te,Zl=new Te,Kl=new Te,Fi=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),xi.subVectors(n,e),Gl.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(xi),l=Jn.dot(Gl),c=xi.dot(xi),h=xi.dot(Gl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yl.setScalar(0),Zl.setScalar(0),Kl.setScalar(0),Yl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector(Kl,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),xi.subVectors(t,e),Jn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Jn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),Fs.subVectors(r,n),Wl.subVectors(t,n);let l=Bs.dot(Wl),c=Fs.dot(Wl);if(l<=0&&c<=0)return e.copy(n);Xl.subVectors(t,s);let h=Bs.dot(Xl),d=Fs.dot(Xl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bs,o);ql.subVectors(t,r);let f=Bs.dot(ql),g=Fs.dot(ql);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Fs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return au.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(au,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(Bs,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=pp(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jl(o,r,t+1/3),this.g=jl(o,r,t),this.b=jl(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return ue.fromWorkingColorSpace(mn.copy(this),t),Math.round(an(mn.r*255,0,255))*65536+Math.round(an(mn.g*255,0,255))*256+Math.round(an(mn.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=xe){ue.fromWorkingColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Fo);let n=Ll(zi.h,Fo.h,e),s=Ll(zi.s,Fo.s,e),r=Ll(zi.l,Fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Rt;Rt.NAMES=md;var Rp=0,$n=class extends Xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=bi(),this.name="",this.blending=Hi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==X0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vn=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new A,Ho=new q,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qc&&(t.usage=this.usage),t}};var _a=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ba=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cp=0,Hn=new Gt,Jl=new cn,Hs=new A,Nn=new Ei,Cr=new Ei,on=new A,_e=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?ba:_a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Nn.min,Cr.min),Nn.expandByPoint(on),on.addVectors(Nn.max,Cr.max),Nn.expandByPoint(on)):(Nn.expandByPoint(Cr.min),Nn.expandByPoint(Cr.max))}Nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(t,c),on.add(Hs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new A,l[E]=new A;let c=new A,h=new A,d=new A,u=new q,f=new q,g=new q,x=new A,m=new A;function p(E,v,_){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,E),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(w),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),a[E].add(x),a[v].add(x),a[_].add(x),l[E].add(m),l[v].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,v=M.length;E<v;++E){let _=M[E],w=_.start,L=_.count;for(let I=w,U=w+L;I<U;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new A,y=new A,C=new A,T=new A;function S(E){C.fromBufferAttribute(s,E),T.copy(C);let v=a[E];b.copy(v),b.sub(C.multiplyScalar(C.dot(v))).normalize(),y.crossVectors(T,v);let w=y.dot(l[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,w)}for(let E=0,v=M.length;E<v;++E){let _=M[E],w=_.start,L=_.count;for(let I=w,U=w+L;I<U;I+=3)S(t.getX(I+0)),S(t.getX(I+1)),S(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,d=new A;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Ie(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lu=new Gt,ls=new Wr,ko=new wi,cu=new A,Vo=new A,Go=new A,Wo=new A,Ql=new A,Xo=new A,hu=new A,qo=new A,Zt=class extends cn{constructor(t=new _e,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ql.fromBufferAttribute(d,t),o?Xo.addScaledVector(Ql,h):Xo.addScaledVector(Ql.sub(e),h))}e.add(Xo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(ko.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ko,cu)===null||ls.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=b;y<C;y+=3){let T=a.getX(y),S=a.getX(y+1),E=a.getX(y+2);s=Yo(this,p,t,n,c,h,d,T,S,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Yo(this,o,t,n,c,h,d,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=b;y<C;y+=3){let T=y,S=y+1,E=y+2;s=Yo(this,p,t,n,c,h,d,T,S,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,b=m+1,y=m+2;s=Yo(this,o,t,n,c,h,d,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pp(i,t,e,n,s,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Vo),i.getVertexPosition(l,Go),i.getVertexPosition(c,Wo);let h=Pp(i,t,e,n,Vo,Go,Wo,hu);if(h){let d=new A;Fi.getBarycoord(hu,Vo,Go,Wo,d),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,d,new q)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,d,new q)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,d,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new A,materialIndex:0};Fi.getNormal(Vo,Go,Wo,u.normal),h.face=u,h.barycoord=d}return h}var Se=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function g(x,m,p,M,b,y,C,T,S,E,v){let _=y/S,w=C/E,L=y/2,I=C/2,U=T/2,z=S+1,O=E+1,K=0,k=0,j=new A;for(let nt=0;nt<O;nt++){let ht=nt*w-I;for(let At=0;At<z;At++){let Wt=At*_-L;j[x]=Wt*M,j[m]=ht*b,j[p]=U,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=T>0?1:-1,h.push(j.x,j.y,j.z),d.push(At/S),d.push(1-nt/E),K+=1}}for(let nt=0;nt<E;nt++)for(let ht=0;ht<S;ht++){let At=u+ht+z*nt,Wt=u+ht+z*(nt+1),Z=u+(ht+1)+z*(nt+1),st=u+(ht+1)+z*nt;l.push(At,Wt,st),l.push(Wt,Z,st),k+=6}a.addGroup(f,k,v),f+=k,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function Ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var hn={clone:ir,merge:bn},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends $n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Sa=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new A,uu=new q,du=new q,ln=class extends Sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $c*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,uu,du),e.subVectors(du,uu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,Vs=1,ih=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(ks,Vs,t,e);s.layers=this.layers,this.add(s);let r=new ln(ks,Vs,t,e);r.layers=this.layers,this.add(r);let o=new ln(ks,Vs,t,e);o.layers=this.layers,this.add(o);let a=new ln(ks,Vs,t,e);a.layers=this.layers,this.add(a);let l=new ln(ks,Vs,t,e);l.layers=this.layers,this.add(l);let c=new ln(ks,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ea=class extends dn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sh=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:tn});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=Vn),new ih(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$l=new A,Up=new A,Np=new re,Mi=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Np.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new wi,Zo=new A,Xr=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],b=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-f,y-p).normalize(),n[1].setComponents(l+r,u+c,m+f,y+p).normalize(),n[2].setComponents(l+o,u+h,m+g,y+M).normalize(),n[3].setComponents(l-o,u-h,m-g,y-M).normalize(),n[4].setComponents(l-a,u-d,m-x,y-b).normalize(),e===_i)n[5].setComponents(l+a,u+d,m+x,y+b).normalize();else if(e===ga)n[5].setComponents(a,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Be=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let b=0;b<c;b++){let y=b*d-r;g.push(y,-M,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,y=M+c*(p+1),C=M+1+c*(p+1),T=M+1+c*p;f.push(b,y,T),f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,ex=`#define MATCAP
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
}`,nx=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,cx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:Fp,alphamap_pars_fragment:Hp,alphatest_fragment:kp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:Kp,iridescence_fragment:jp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:om,cube_uv_reflection_fragment:am,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:dm,colorspace_fragment:fm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Cm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:_m,fog_fragment:bm,fog_pars_fragment:Sm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Am,lights_pars_begin:Rm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:Dm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Um,lights_physical_pars_fragment:Nm,lights_fragment_begin:zm,lights_fragment_maps:Om,lights_fragment_end:Bm,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Vm,map_fragment:Gm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Km,morphcolor_vertex:jm,morphnormal_vertex:Jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:$m,normal_fragment_begin:tg,normal_fragment_maps:eg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:dg,project_vertex:fg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:_g,skinbase_vertex:bg,skinning_pars_vertex:Sg,skinning_vertex:Eg,skinnormal_vertex:wg,specularmap_fragment:Tg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Ig,uv_pars_fragment:Dg,uv_pars_vertex:Lg,uv_vertex:Ug,worldpos_vertex:Ng,background_vert:zg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:Fg,cube_vert:Hg,cube_frag:kg,depth_vert:Vg,depth_frag:Gg,distanceRGBA_vert:Wg,distanceRGBA_frag:Xg,equirect_vert:qg,equirect_frag:Yg,linedashed_vert:Zg,linedashed_frag:Kg,meshbasic_vert:jg,meshbasic_frag:Jg,meshlambert_vert:Qg,meshlambert_frag:$g,meshmatcap_vert:tx,meshmatcap_frag:ex,meshnormal_vert:nx,meshnormal_frag:ix,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ox,meshphysical_frag:ax,meshtoon_vert:lx,meshtoon_frag:cx,points_vert:hx,points_frag:ux,shadow_vert:dx,shadow_frag:fx,sprite_vert:px,sprite_frag:mx},xt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},si={basic:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:bn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:bn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:bn([xt.points,xt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:bn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:bn([xt.common,xt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:bn([xt.sprite,xt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:bn([xt.common,xt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:bn([xt.lights,xt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};si.physical={uniforms:bn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ko={r:0,b:0,g:0},hs=new Ve,gx=new Gt;function xx(i,t,e,n,s,r,o){let a=new Rt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function x(M){let b=!1,y=g(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===Ja)?(h===void 0&&(h=new Zt(new Se(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:ir(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(b.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(hs)),h.material.toneMapped=ue.getTransfer(y.colorSpace)!==Me,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Zt(new Be(2,2),new de({name:"BackgroundMaterial",uniforms:ir(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ue.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(Ko,gd(i)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m}}function vx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,w,L,I,U){let z=!1,O=d(I,L,w);r!==O&&(r=O,c(r.object)),z=f(_,I,L,U),z&&g(_,I,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(_,w,L,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,w,L){let I=L.wireframe===!0,U=n[_.id];U===void 0&&(U={},n[_.id]=U);let z=U[w.id];z===void 0&&(z={},U[w.id]=z);let O=z[I];return O===void 0&&(O=u(l()),z[I]=O),O}function u(_){let w=[],L=[],I=[];for(let U=0;U<e;U++)w[U]=0,L[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,w,L,I){let U=r.attributes,z=w.attributes,O=0,K=L.getAttributes();for(let k in K)if(K[k].location>=0){let nt=U[k],ht=z[k];if(ht===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor)),nt===void 0||nt.attribute!==ht||ht&&nt.data!==ht.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(_,w,L,I){let U={},z=w.attributes,O=0,K=L.getAttributes();for(let k in K)if(K[k].location>=0){let nt=z[k];nt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor));let ht={};ht.attribute=nt,nt&&nt.data&&(ht.data=nt.data),U[k]=ht,O++}r.attributes=U,r.attributesNum=O,r.index=I}function x(){let _=r.newAttributes;for(let w=0,L=_.length;w<L;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){let L=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;L[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),U[_]!==w&&(i.vertexAttribDivisor(_,w),U[_]=w)}function M(){let _=r.newAttributes,w=r.enabledAttributes;for(let L=0,I=w.length;L<I;L++)w[L]!==_[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function b(_,w,L,I,U,z,O){O===!0?i.vertexAttribIPointer(_,w,L,U,z):i.vertexAttribPointer(_,w,L,I,U,z)}function y(_,w,L,I){x();let U=I.attributes,z=L.getAttributes(),O=w.defaultAttributeValues;for(let K in z){let k=z[K];if(k.location>=0){let j=U[K];if(j===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let nt=j.normalized,ht=j.itemSize,At=t.get(j);if(At===void 0)continue;let Wt=At.buffer,Z=At.type,st=At.bytesPerElement,ut=Z===i.INT||Z===i.UNSIGNED_INT||j.gpuType===Wh;if(j.isInterleavedBufferAttribute){let it=j.data,gt=it.stride,Ct=j.offset;if(it.isInstancedInterleavedBuffer){for(let Pt=0;Pt<k.locationSize;Pt++)p(k.location+Pt,it.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)m(k.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Pt=0;Pt<k.locationSize;Pt++)b(k.location+Pt,ht/k.locationSize,Z,nt,gt*st,(Ct+ht/k.locationSize*Pt)*st,ut)}else{if(j.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)p(k.location+it,j.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<k.locationSize;it++)m(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let it=0;it<k.locationSize;it++)b(k.location+it,ht/k.locationSize,Z,nt,ht*st,ht/k.locationSize*it*st,ut)}}else if(O!==void 0){let nt=O[K];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(k.location,nt);break;case 3:i.vertexAttrib3fv(k.location,nt);break;case 4:i.vertexAttrib4fv(k.location,nt);break;default:i.vertexAttrib1fv(k.location,nt)}}}}M()}function C(){E();for(let _ in n){let w=n[_];for(let L in w){let I=w[L];for(let U in I)h(I[U].object),delete I[U];delete w[L]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let L in w){let I=w[L];for(let U in I)h(I[U].object),delete I[U];delete w[L]}delete n[_.id]}function S(_){for(let w in n){let L=n[w];if(L[_.id]===void 0)continue;let I=L[_.id];for(let U in I)h(I[U].object),delete I[U];delete L[_.id]}}function E(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function yx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==zn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Qn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==oi&&!E)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function _x(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mi,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,y=p.clippingState||null;l.value=y,y=h(g,u,b,f);for(let C=0;C!==b;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==x;++b,y+=4)o.copy(d[b]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function bx(i){let t=new WeakMap;function e(o,a){return a===bc?o.mapping=er:a===Sc&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bc||a===Sc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var sr=class extends Sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,fu=[.125,.215,.35,.446,.526,.582],fs=20,tc=new sr,pu=new Rt,ec=null,nc=0,ic=0,sc=!1,ds=(1+Math.sqrt(5))/2,Gs=1/ds,mu=[new A(-ds,Gs,0),new A(ds,Gs,0),new A(-Gs,0,ds),new A(Gs,0,ds),new A(0,ds,-Gs),new A(0,ds,Gs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Ze,format:zn,colorSpace:En,depthBuffer:!1},s=gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(r)),this._blurMaterial=Ex(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,n,s){let a=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(pu),h.toneMapping=ki,h.autoClear=!1;let f=new vn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Zt(new Se,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(pu),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;jo(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mu[(s-r-1)%mu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Zt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):fs;m>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let p=[],M=0;for(let S=0;S<fs;++S){let E=S/x,v=Math.exp(-E*E/2);p.push(v),S===0?M+=v:S<m&&(M+=2*v)}for(let S=0;S<p.length;S++)p[S]=p[S]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-Ks?s-b+Ks:0),T=4*(this._cubeSize-y);jo(e,C,T,3*y,2*y),l.setRenderTarget(e),l.render(d,tc)}};function Sx(i){let t=[],e=[],n=[],s=i,r=i-Ks+1+fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ks?l=fu[o-i+Ks-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,E=T>2?0:-1,v=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];M.set(v,x*g*T),b.set(u,m*g*T);let _=[T,T,T,T,T,T];y.set(_,p*g*T)}let C=new _e;C.setAttribute("position",new Ie(M,x)),C.setAttribute("uv",new Ie(b,m)),C.setAttribute("faceIndex",new Ie(y,p)),t.push(C),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gu(i,t,e){let n=new De(i,t,e);return n.texture.mapping=Ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ex(i,t,e){let n=new Float32Array(fs),s=new A(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function xu(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function vu(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function wx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===bc||l===Sc,h=l===er||l===nr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new rr(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new rr(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ax(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,y=M.length;b<y;b+=3){let C=M[b+0],T=M[b+1],S=M[b+2];u.push(C,T,T,S,S,C)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let C=b+0,T=b+1,S=b+2;u.push(C,T,T,S,S,C)}}else return;let m=new(pd(u)?ba:_a)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Rx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Cx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Px(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*C*4*d),S=new ya(T,y,C,d);S.type=oi,S.needsUpdate=!0;let E=b*4;for(let _=0;_<d;_++){let w=m[_],L=p[_],I=M[_],U=y*C*4*_;for(let z=0;z<w.count;z++){let O=z*E;f===!0&&(s.fromBufferAttribute(w,z),T[U+O+0]=s.x,T[U+O+1]=s.y,T[U+O+2]=s.z,T[U+O+3]=0),g===!0&&(s.fromBufferAttribute(L,z),T[U+O+4]=s.x,T[U+O+5]=s.y,T[U+O+6]=s.z,T[U+O+7]=0),x===!0&&(s.fromBufferAttribute(I,z),T[U+O+8]=s.x,T[U+O+9]=s.y,T[U+O+10]=s.z,T[U+O+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new q(y,C)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ix(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var or=class extends dn{constructor(t,e,n,s,r,o,a,l,c,h=Js){if(h!==Js&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Js&&(n=gs),n===void 0&&h===Wi&&(n=Gi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vd=new dn,yu=new or(1,1),yd=new ya,Md=new nh,_d=new Ea,Mu=[],_u=[],bu=new Float32Array(16),Su=new Float32Array(9),Eu=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $a(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),sn(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),sn(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;bu.set(n),i.uniformMatrix4fv(this.addr,!1,bu),sn(e,n)}}function Fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yu.compareFunction=fd,r=yu):r=vd,e.setTexture2D(t||r,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_d,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function Jx(i){switch(i){case 5126:return Dx;case 35664:return Lx;case 35665:return Ux;case 35666:return Nx;case 35674:return zx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return Fx;case 35667:case 35671:return Hx;case 35668:case 35672:return kx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return jx}}function Qx(i,t){i.uniform1fv(this.addr,t)}function $x(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function t1(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function e1(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function n1(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i1(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s1(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function r1(i,t){i.uniform1iv(this.addr,t)}function o1(i,t){i.uniform2iv(this.addr,t)}function a1(i,t){i.uniform3iv(this.addr,t)}function l1(i,t){i.uniform4iv(this.addr,t)}function c1(i,t){i.uniform1uiv(this.addr,t)}function h1(i,t){i.uniform2uiv(this.addr,t)}function u1(i,t){i.uniform3uiv(this.addr,t)}function d1(i,t){i.uniform4uiv(this.addr,t)}function f1(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vd,r[o])}function p1(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Md,r[o])}function m1(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_d,r[o])}function g1(i,t,e){let n=this.cache,s=t.length,r=$a(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yd,r[o])}function x1(i){switch(i){case 5126:return Qx;case 35664:return $x;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}var rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x1(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function v1(i,t,e){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),o=rc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wu(e,c===void 0?new rh(a,i,t):new oh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ah(a),wu(e,d)),e=d}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);v1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y1=37297,M1=0;function _1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Au=new re;function b1(i){ue._getMatrix(Au,ue.workingColorSpace,i);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Qa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_1(i.getShaderSource(t),o)}else return s}function S1(i,t){let e=b1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E1(i,t){let e;switch(t){case Fh:e="Linear";break;case Hh:e="Reinhard";break;case kh:e="Cineon";break;case so:e="ACESFilmic";break;case Vh:e="AgX";break;case Gh:e="Neutral";break;case np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new A;function w1(){ue.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function A1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(C1,I1)}var P1=new Map;function I1(i,t){let e=Qt[t];if(e===void 0){let n=P1.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lh(e)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(D1,L1)}function L1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Du(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function U1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function N1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(t="ENVMAP_MODE_REFRACTION"),t}function O1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case tp:t="ENVMAP_BLENDING_MIX";break;case ep:t="ENVMAP_BLENDING_ADD";break}return t}function B1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=U1(e),c=N1(e),h=z1(e),d=O1(e),u=B1(e),f=T1(e),g=A1(r),x=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(m=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ki?E1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,S1("linearToOutputTexel",e.outputColorSpace),w1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=lh(o),o=Cu(o,e),o=Pu(o,e),a=lh(a),a=Cu(a,e),a=Pu(a,e),o=Iu(o),a=Iu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,y=M+p+a,C=Tu(s,s.VERTEX_SHADER,b),T=Tu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),I=s.getShaderInfoLog(C).trim(),U=s.getShaderInfoLog(T).trim(),z=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,T);else{let K=Ru(s,C,"vertex"),k=Ru(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+K+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||U==="")&&(O=!1);O&&(w.diagnostics={runnable:z,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(C),s.deleteShader(T),E=new $s(s,x),v=R1(s,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,y1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var H1=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hh(t),e.set(t,n)),n}},hh=class{constructor(t){this.id=H1++,this.code=t,this.usedTimes=0}};function k1(i,t,e,n,s,r,o){let a=new Ma,l=new ch,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,_,w,L,I){let U=L.fog,z=I.geometry,O=v.isMeshStandardMaterial?L.environment:null,K=(v.isMeshStandardMaterial?e:t).get(v.envMap||O),k=K&&K.mapping===Ja?K.image.height:null,j=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let nt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ht=nt!==void 0?nt.length:0,At=0;z.morphAttributes.position!==void 0&&(At=1),z.morphAttributes.normal!==void 0&&(At=2),z.morphAttributes.color!==void 0&&(At=3);let Wt,Z,st,ut;if(j){let be=si[j];Wt=be.vertexShader,Z=be.fragmentShader}else Wt=v.vertexShader,Z=v.fragmentShader,l.update(v),st=l.getVertexShaderID(v),ut=l.getFragmentShaderID(v);let it=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ct=I.isInstancedMesh===!0,Pt=I.isBatchedMesh===!0,ne=!!v.map,$=!!v.matcap,ct=!!K,N=!!v.aoMap,Lt=!!v.lightMap,rt=!!v.bumpMap,_t=!!v.normalMap,dt=!!v.displacementMap,Ht=!!v.emissiveMap,bt=!!v.metalnessMap,D=!!v.roughnessMap,R=v.anisotropy>0,V=v.clearcoat>0,J=v.dispersion>0,et=v.iridescence>0,Q=v.sheen>0,Ut=v.transmission>0,pt=R&&!!v.anisotropyMap,yt=V&&!!v.clearcoatMap,ee=V&&!!v.clearcoatNormalMap,ot=V&&!!v.clearcoatRoughnessMap,It=et&&!!v.iridescenceMap,kt=et&&!!v.iridescenceThicknessMap,Xt=Q&&!!v.sheenColorMap,Dt=Q&&!!v.sheenRoughnessMap,he=!!v.specularMap,Yt=!!v.specularColorMap,pe=!!v.specularIntensityMap,B=Ut&&!!v.transmissionMap,mt=Ut&&!!v.thicknessMap,Y=!!v.gradientMap,tt=!!v.alphaMap,wt=v.alphaTest>0,St=!!v.alphaHash,ie=!!v.extensions,Xe=ki;v.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let fn={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Wt,fragmentShader:Z,defines:v.defines,customVertexShaderID:st,customFragmentShaderID:ut,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&I._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&I.instanceColor!==null,instancingMorph:Ct&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:En,alphaToCoverage:!!v.alphaToCoverage,map:ne,matcap:$,envMap:ct,envMapMode:ct&&K.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:Lt,bumpMap:rt,normalMap:_t,displacementMap:u&&dt,emissiveMap:Ht,normalMapObjectSpace:_t&&v.normalMapType===op,normalMapTangentSpace:_t&&v.normalMapType===Jh,metalnessMap:bt,roughnessMap:D,anisotropy:R,anisotropyMap:pt,clearcoat:V,clearcoatMap:yt,clearcoatNormalMap:ee,clearcoatRoughnessMap:ot,dispersion:J,iridescence:et,iridescenceMap:It,iridescenceThicknessMap:kt,sheen:Q,sheenColorMap:Xt,sheenRoughnessMap:Dt,specularMap:he,specularColorMap:Yt,specularIntensityMap:pe,transmission:Ut,transmissionMap:B,thicknessMap:mt,gradientMap:Y,opaque:v.transparent===!1&&v.blending===Hi&&v.alphaToCoverage===!1,alphaMap:tt,alphaTest:wt,alphaHash:St,combine:v.combine,mapUv:ne&&x(v.map.channel),aoMapUv:N&&x(v.aoMap.channel),lightMapUv:Lt&&x(v.lightMap.channel),bumpMapUv:rt&&x(v.bumpMap.channel),normalMapUv:_t&&x(v.normalMap.channel),displacementMapUv:dt&&x(v.displacementMap.channel),emissiveMapUv:Ht&&x(v.emissiveMap.channel),metalnessMapUv:bt&&x(v.metalnessMap.channel),roughnessMapUv:D&&x(v.roughnessMap.channel),anisotropyMapUv:pt&&x(v.anisotropyMap.channel),clearcoatMapUv:yt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(v.sheenRoughnessMap.channel),specularMapUv:he&&x(v.specularMap.channel),specularColorMapUv:Yt&&x(v.specularColorMap.channel),specularIntensityMapUv:pe&&x(v.specularIntensityMap.channel),transmissionMapUv:B&&x(v.transmissionMap.channel),thicknessMapUv:mt&&x(v.thicknessMap.channel),alphaMapUv:tt&&x(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(_t||R),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(ne||tt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:At,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ne&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:Ht&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$e,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return fn.vertexUv1s=c.has(1),fn.vertexUv2s=c.has(2),fn.vertexUv3s=c.has(3),c.clear(),fn}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)_.push(w),_.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(M(_,v),b(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function M(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function b(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let _=g[v.type],w;if(_){let L=si[_];w=hn.clone(L.uniforms)}else w=v.uniforms;return w}function C(v,_){let w;for(let L=0,I=h.length;L<I;L++){let U=h[L];if(U.cacheKey===_){w=U,++w.usedTimes;break}}return w===void 0&&(w=new F1(i,_,v,r),h.push(w)),w}function T(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function S(v){l.remove(v)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:E}}function V1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||G1),n.length>1&&n.sort(u||Lu),s.length>1&&s.sort(u||Lu)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function W1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Uu,i.set(n,[o])):s>=r.length?(o=new Uu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Rt};break;case"SpotLight":e={position:new A,direction:new A,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y1=0;function Z1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K1(i){let t=new X1,e=q1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new Gt,o=new Gt;function a(c){let h=0,d=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,b=0,y=0,C=0,T=0,S=0;c.sort(Z1);for(let v=0,_=c.length;v<_;v++){let w=c[v],L=w.color,I=w.intensity,U=w.distance,z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*I,d+=L.g*I,u+=L.b*I;else if(w.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(w.sh.coefficients[O],I);S++}else if(w.isDirectionalLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let K=w.shadow,k=e.get(w);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=O,f++}else if(w.isSpotLight){let O=t.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(L).multiplyScalar(I),O.distance=U,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,n.spot[x]=O;let K=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,K.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[x]=K.matrix,w.castShadow){let k=e.get(w);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=z,y++}x++}else if(w.isRectAreaLight){let O=t.get(w);O.color.copy(L).multiplyScalar(I),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=O,m++}else if(w.isPointLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){let K=w.shadow,k=e.get(w);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=O,g++}else if(w.isHemisphereLight){let O=t.get(w);O.skyColor.copy(w.color).multiplyScalar(I),O.groundColor.copy(w.groundColor).multiplyScalar(I),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==C||E.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=C,E.numLightProbes=S,n.version=Y1++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Nu(i){let t=new K1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function j1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nu(i),t.set(s,[a])):r>=o.length?(a=new Nu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uh=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dh=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`;function $1(i,t,e){let n=new Xr,s=new q,r=new q,o=new Te,a=new uh({depthPacking:rp}),l=new dh,c={},h=e.maxTextureSize,d={[Vi]:gn,[gn]:Vi,[$e]:$e},u=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:J1,fragmentShader:Q1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let p=this.type;this.render=function(T,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(tn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=p!==yi&&this.type===yi,U=p===yi&&this.type!==yi;for(let z=0,O=T.length;z<O;z++){let K=T[z],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||I===!0||U===!0){let ht=this.type!==yi?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new De(s.x,s.y,ht),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let nt=k.getViewportCount();for(let ht=0;ht<nt;ht++){let At=k.getViewport(ht);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),L.viewport(o),k.updateMatrices(K,ht),n=k.getFrustum(),y(S,E,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===yi&&M(k,E),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,_,w)};function M(T,S){let E=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new De(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,E,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,E,f,x,null)}function b(T,S,E,v){let _=null,w=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)_=w;else if(_=E.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=_.uuid,I=S.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let z=U[I];z===void 0&&(z=_.clone(),U[I]=z,S.addEventListener("dispose",C)),_=z}if(_.visible=S.visible,_.wireframe=S.wireframe,v===yi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:d[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=E}return _}function y(T,S,E,v,_){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===yi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let I=t.update(T),U=T.material;if(Array.isArray(U)){let z=I.groups;for(let O=0,K=z.length;O<K;O++){let k=z[O],j=U[k.materialIndex];if(j&&j.visible){let nt=b(T,j,v,_);T.onBeforeShadow(i,T,S,E,I,nt,k),i.renderBufferDirect(E,null,I,nt,T,k),T.onAfterShadow(i,T,S,E,I,nt,k)}}}else if(U.visible){let z=b(T,U,v,_);T.onBeforeShadow(i,T,S,E,I,z,null),i.renderBufferDirect(E,null,I,z,T,null),T.onAfterShadow(i,T,S,E,I,z,null)}}let L=T.children;for(let I=0,U=L.length;I<U;I++)y(L[I],S,E,v,_)}function C(T){T.target.removeEventListener("dispose",C);for(let E in c){let v=c[E],_=T.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var tv={[mc]:gc,[xc]:Mc,[vc]:_c,[tr]:yc,[gc]:mc,[Mc]:xc,[_c]:vc,[yc]:tr};function ev(i,t){function e(){let B=!1,mt=new Te,Y=null,tt=new Te(0,0,0,0);return{setMask:function(wt){Y!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),Y=wt)},setLocked:function(wt){B=wt},setClear:function(wt,St,ie,Xe,fn){fn===!0&&(wt*=Xe,St*=Xe,ie*=Xe),mt.set(wt,St,ie,Xe),tt.equals(mt)===!1&&(i.clearColor(wt,St,ie,Xe),tt.copy(mt))},reset:function(){B=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let B=!1,mt=!1,Y=null,tt=null,wt=null;return{setReversed:function(St){if(mt!==St){let ie=t.get("EXT_clip_control");mt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let Xe=wt;wt=null,this.setClear(Xe)}mt=St},getReversed:function(){return mt},setTest:function(St){St?it(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(St){Y!==St&&!B&&(i.depthMask(St),Y=St)},setFunc:function(St){if(mt&&(St=tv[St]),tt!==St){switch(St){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case Mc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=St}},setLocked:function(St){B=St},setClear:function(St){wt!==St&&(mt&&(St=1-St),i.clearDepth(St),wt=St)},reset:function(){B=!1,Y=null,tt=null,wt=null,mt=!1}}}function s(){let B=!1,mt=null,Y=null,tt=null,wt=null,St=null,ie=null,Xe=null,fn=null;return{setTest:function(be){B||(be?it(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(be){mt!==be&&!B&&(i.stencilMask(be),mt=be)},setFunc:function(be,Yn,di){(Y!==be||tt!==Yn||wt!==di)&&(i.stencilFunc(be,Yn,di),Y=be,tt=Yn,wt=di)},setOp:function(be,Yn,di){(St!==be||ie!==Yn||Xe!==di)&&(i.stencilOp(be,Yn,di),St=be,ie=Yn,Xe=di)},setLocked:function(be){B=be},setClear:function(be){fn!==be&&(i.clearStencil(be),fn=be)},reset:function(){B=!1,mt=null,Y=null,tt=null,wt=null,St=null,ie=null,Xe=null,fn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,b=null,y=null,C=null,T=null,S=new Rt(0,0,0),E=0,v=!1,_=null,w=null,L=null,I=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=K>=2);let j=null,nt={},ht=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Wt=new Te().fromArray(ht),Z=new Te().fromArray(At);function st(B,mt,Y,tt){let wt=new Uint8Array(4),St=i.createTexture();i.bindTexture(B,St),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<Y;ie++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(mt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return St}let ut={};ut[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(tr),rt(!1),_t(F0),it(i.CULL_FACE),N(tn);function it(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function gt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ct(B,mt){return d[B]!==mt?(i.bindFramebuffer(B,mt),d[B]=mt,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Pt(B,mt){let Y=f,tt=!1;if(B){Y=u.get(mt),Y===void 0&&(Y=[],u.set(mt,Y));let wt=B.textures;if(Y.length!==wt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let St=0,ie=wt.length;St<ie;St++)Y[St]=i.COLOR_ATTACHMENT0+St;Y.length=wt.length,tt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Y)}function ne(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let $={[kn]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};$[Vf]=i.MIN,$[Gf]=i.MAX;let ct={[hr]:i.ZERO,[Wf]:i.ONE,[Xf]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[Kf]:i.SRC_ALPHA_SATURATE,[ja]:i.DST_COLOR,[Ka]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[Yf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function N(B,mt,Y,tt,wt,St,ie,Xe,fn,be){if(B===tn){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),B!==Bh){if(B!==m||be!==v){if((p!==kn||y!==kn)&&(i.blendEquation(i.FUNC_ADD),p=kn,y=kn),be)switch(B){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case H0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case k0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case H0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case k0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,b=null,C=null,T=null,S.set(0,0,0),E=0,m=B,v=be}return}wt=wt||mt,St=St||Y,ie=ie||tt,(mt!==p||wt!==y)&&(i.blendEquationSeparate($[mt],$[wt]),p=mt,y=wt),(Y!==M||tt!==b||St!==C||ie!==T)&&(i.blendFuncSeparate(ct[Y],ct[tt],ct[St],ct[ie]),M=Y,b=tt,C=St,T=ie),(Xe.equals(S)===!1||fn!==E)&&(i.blendColor(Xe.r,Xe.g,Xe.b,fn),S.copy(Xe),E=fn),m=B,v=!1}function Lt(B,mt){B.side===$e?gt(i.CULL_FACE):it(i.CULL_FACE);let Y=B.side===gn;mt&&(Y=!Y),rt(Y),B.blending===Hi&&B.transparent===!1?N(tn):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let tt=B.stencilWrite;a.setTest(tt),tt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function _t(B){B!==Bf?(it(i.CULL_FACE),B!==w&&(B===F0?i.cullFace(i.BACK):B===Ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),w=B}function dt(B){B!==L&&(O&&i.lineWidth(B),L=B)}function Ht(B,mt,Y){B?(it(i.POLYGON_OFFSET_FILL),(I!==mt||U!==Y)&&(i.polygonOffset(mt,Y),I=mt,U=Y)):gt(i.POLYGON_OFFSET_FILL)}function bt(B){B?it(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function D(B){B===void 0&&(B=i.TEXTURE0+z-1),j!==B&&(i.activeTexture(B),j=B)}function R(B,mt,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+z-1:Y=j);let tt=nt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},nt[Y]=tt),(tt.type!==B||tt.texture!==mt)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(B,mt||ut[B]),tt.type=B,tt.texture=mt)}function V(){let B=nt[j];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xt(B){Wt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Wt.copy(B))}function Dt(B){Z.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Z.copy(B))}function he(B,mt){let Y=c.get(mt);Y===void 0&&(Y=new WeakMap,c.set(mt,Y));let tt=Y.get(B);tt===void 0&&(tt=i.getUniformBlockIndex(mt,B.name),Y.set(B,tt))}function Yt(B,mt){let tt=c.get(mt).get(B);l.get(mt)!==tt&&(i.uniformBlockBinding(mt,tt,B.__bindingPointIndex),l.set(mt,tt))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,nt={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,b=null,y=null,C=null,T=null,S=new Rt(0,0,0),E=0,v=!1,_=null,w=null,L=null,I=null,U=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:gt,bindFramebuffer:Ct,drawBuffers:Pt,useProgram:ne,setBlending:N,setMaterial:Lt,setFlipSided:rt,setCullFace:_t,setLineWidth:dt,setPolygonOffset:Ht,setScissorTest:bt,activeTexture:D,bindTexture:R,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:It,texImage3D:kt,updateUBOMapping:he,uniformBlockBinding:Yt,texStorage2D:ee,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:Ut,compressedTexSubImage2D:pt,compressedTexSubImage3D:yt,scissor:Xt,viewport:Dt,reset:pe}}function zu(i,t,e,n){let s=nv(n);switch(e){case ad:return i*t;case cd:return i*t;case hd:return i*t*2;case Yh:return i*t/s.components*s.byteLength;case Zh:return i*t/s.components*s.byteLength;case ud:return i*t*2/s.components*s.byteLength;case Kh:return i*t*2/s.components*s.byteLength;case ld:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case jh:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pa:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dd:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nv(i){switch(i){case Qn:case sd:return{byteLength:1,components:1};case Gr:case rd:case Ze:return{byteLength:2,components:1};case Xh:case qh:return{byteLength:2,components:4};case gs:case Wh:case oi:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function iv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new q,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return f?new OffscreenCanvas(D,R):xa("canvas")}function x(D,R,V){let J=1,et=bt(D);if((et.width>V||et.height>V)&&(J=V/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(J*et.width),Ut=Math.floor(J*et.height);d===void 0&&(d=g(Q,Ut));let pt=R?g(Q,Ut):d;return pt.width=Q,pt.height=Ut,pt.getContext("2d").drawImage(D,0,0,Q,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Q+"x"+Ut+")."),pt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,R,V,J,et=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=R;if(R===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),R===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),R===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),R===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),R===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),R===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),R===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),R===i.RGBA){let Ut=et?Qa:ue.getTransfer(J);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Ut===Me?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(D,R){let V;return D?R===null||R===gs||R===Gi?V=i.DEPTH24_STENCIL8:R===oi?V=i.DEPTH32F_STENCIL8:R===Gr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===gs||R===Gi?V=i.DEPTH_COMPONENT24:R===oi?V=i.DEPTH_COMPONENT32F:R===Gr&&(V=i.DEPTH_COMPONENT16),V}function C(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==Vn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function T(D){let R=D.target;R.removeEventListener("dispose",T),E(R),R.isVideoTexture&&h.delete(R)}function S(D){let R=D.target;R.removeEventListener("dispose",S),_(R)}function E(D){let R=n.get(D);if(R.__webglInit===void 0)return;let V=D.source,J=u.get(V);if(J){let et=J[R.__cacheKey];et.usedTimes--,et.usedTimes===0&&v(D),Object.keys(J).length===0&&u.delete(V)}n.remove(D)}function v(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let V=D.source,J=u.get(V);delete J[R.__cacheKey],o.memory.textures--}function _(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let et=0;et<R.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(R.__webglFramebuffer[J][et]);else i.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)i.deleteFramebuffer(R.__webglFramebuffer[J]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=D.textures;for(let J=0,et=V.length;J<et;J++){let Q=n.get(V[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(D)}let w=0;function L(){w=0}function I(){let D=w;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),w+=1,D}function U(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function z(D,R){let V=n.get(D);if(D.isVideoTexture&&dt(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){let J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,D,R);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+R)}function O(D,R){let V=n.get(D);if(D.version>0&&V.__version!==D.version){Z(V,D,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+R)}function K(D,R){let V=n.get(D);if(D.version>0&&V.__version!==D.version){Z(V,D,R);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+R)}function k(D,R){let V=n.get(D);if(D.version>0&&V.__version!==D.version){st(V,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+R)}let j={[Sn]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},nt={[en]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},ht={[ap]:i.NEVER,[fp]:i.ALWAYS,[lp]:i.LESS,[fd]:i.LEQUAL,[cp]:i.EQUAL,[dp]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function At(D,R){if(R.type===oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Vn||R.magFilter===Pl||R.magFilter===Io||R.magFilter===ms||R.minFilter===Vn||R.minFilter===Pl||R.minFilter===Io||R.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,j[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,j[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,j[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,nt[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,nt[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ht[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==Io&&R.minFilter!==ms||R.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Wt(D,R){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",T));let J=R.source,et=u.get(J);et===void 0&&(et={},u.set(J,et));let Q=U(R);if(Q!==D.__cacheKey){et[Q]===void 0&&(et[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[Q].usedTimes++;let Ut=et[D.__cacheKey];Ut!==void 0&&(et[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&v(R)),D.__cacheKey=Q,D.__webglTexture=et[Q].texture}return V}function Z(D,R,V){let J=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=i.TEXTURE_3D);let et=Wt(D,R),Q=R.source;e.bindTexture(J,D.__webglTexture,i.TEXTURE0+V);let Ut=n.get(Q);if(Q.version!==Ut.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let pt=ue.getPrimaries(ue.workingColorSpace),yt=R.colorSpace===Bi?null:ue.getPrimaries(R.colorSpace),ee=R.colorSpace===Bi||pt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ot=x(R.image,!1,s.maxTextureSize);ot=Ht(R,ot);let It=r.convert(R.format,R.colorSpace),kt=r.convert(R.type),Xt=b(R.internalFormat,It,kt,R.colorSpace,R.isVideoTexture);At(J,R);let Dt,he=R.mipmaps,Yt=R.isVideoTexture!==!0,pe=Ut.__version===void 0||et===!0,B=Q.dataReady,mt=C(R,ot);if(R.isDepthTexture)Xt=y(R.format===Wi,R.type),pe&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Xt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ot.width,ot.height,0,It,kt,null));else if(R.isDataTexture)if(he.length>0){Yt&&pe&&e.texStorage2D(i.TEXTURE_2D,mt,Xt,he[0].width,he[0].height);for(let Y=0,tt=he.length;Y<tt;Y++)Dt=he[Y],Yt?B&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,It,kt,Dt.data):e.texImage2D(i.TEXTURE_2D,Y,Xt,Dt.width,Dt.height,0,It,kt,Dt.data);R.generateMipmaps=!1}else Yt?(pe&&e.texStorage2D(i.TEXTURE_2D,mt,Xt,ot.width,ot.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,It,kt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ot.width,ot.height,0,It,kt,ot.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Yt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Xt,he[0].width,he[0].height,ot.depth);for(let Y=0,tt=he.length;Y<tt;Y++)if(Dt=he[Y],R.format!==zn)if(It!==null)if(Yt){if(B)if(R.layerUpdates.size>0){let wt=zu(Dt.width,Dt.height,R.format,R.type);for(let St of R.layerUpdates){let ie=Dt.data.subarray(St*wt/Dt.data.BYTES_PER_ELEMENT,(St+1)*wt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,St,Dt.width,Dt.height,1,It,ie)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Dt.width,Dt.height,ot.depth,It,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Xt,Dt.width,Dt.height,ot.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Dt.width,Dt.height,ot.depth,It,kt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Xt,Dt.width,Dt.height,ot.depth,0,It,kt,Dt.data)}else{Yt&&pe&&e.texStorage2D(i.TEXTURE_2D,mt,Xt,he[0].width,he[0].height);for(let Y=0,tt=he.length;Y<tt;Y++)Dt=he[Y],R.format!==zn?It!==null?Yt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,It,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Xt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?B&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,It,kt,Dt.data):e.texImage2D(i.TEXTURE_2D,Y,Xt,Dt.width,Dt.height,0,It,kt,Dt.data)}else if(R.isDataArrayTexture)if(Yt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Xt,ot.width,ot.height,ot.depth),B)if(R.layerUpdates.size>0){let Y=zu(ot.width,ot.height,R.format,R.type);for(let tt of R.layerUpdates){let wt=ot.data.subarray(tt*Y/ot.data.BYTES_PER_ELEMENT,(tt+1)*Y/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,It,kt,wt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,It,kt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ot.width,ot.height,ot.depth,0,It,kt,ot.data);else if(R.isData3DTexture)Yt?(pe&&e.texStorage3D(i.TEXTURE_3D,mt,Xt,ot.width,ot.height,ot.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,It,kt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ot.width,ot.height,ot.depth,0,It,kt,ot.data);else if(R.isFramebufferTexture){if(pe)if(Yt)e.texStorage2D(i.TEXTURE_2D,mt,Xt,ot.width,ot.height);else{let Y=ot.width,tt=ot.height;for(let wt=0;wt<mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Xt,Y,tt,0,It,kt,null),Y>>=1,tt>>=1}}else if(he.length>0){if(Yt&&pe){let Y=bt(he[0]);e.texStorage2D(i.TEXTURE_2D,mt,Xt,Y.width,Y.height)}for(let Y=0,tt=he.length;Y<tt;Y++)Dt=he[Y],Yt?B&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,It,kt,Dt):e.texImage2D(i.TEXTURE_2D,Y,Xt,It,kt,Dt);R.generateMipmaps=!1}else if(Yt){if(pe){let Y=bt(ot);e.texStorage2D(i.TEXTURE_2D,mt,Xt,Y.width,Y.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,kt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Xt,It,kt,ot);m(R)&&p(J),Ut.__version=Q.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function st(D,R,V){if(R.image.length!==6)return;let J=Wt(D,R),et=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let Q=n.get(et);if(et.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Ut=ue.getPrimaries(ue.workingColorSpace),pt=R.colorSpace===Bi?null:ue.getPrimaries(R.colorSpace),yt=R.colorSpace===Bi||Ut===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ee=R.isCompressedTexture||R.image[0].isCompressedTexture,ot=R.image[0]&&R.image[0].isDataTexture,It=[];for(let tt=0;tt<6;tt++)!ee&&!ot?It[tt]=x(R.image[tt],!0,s.maxCubemapSize):It[tt]=ot?R.image[tt].image:R.image[tt],It[tt]=Ht(R,It[tt]);let kt=It[0],Xt=r.convert(R.format,R.colorSpace),Dt=r.convert(R.type),he=b(R.internalFormat,Xt,Dt,R.colorSpace),Yt=R.isVideoTexture!==!0,pe=Q.__version===void 0||J===!0,B=et.dataReady,mt=C(R,kt);At(i.TEXTURE_CUBE_MAP,R);let Y;if(ee){Yt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,he,kt.width,kt.height);for(let tt=0;tt<6;tt++){Y=It[tt].mipmaps;for(let wt=0;wt<Y.length;wt++){let St=Y[wt];R.format!==zn?Xt!==null?Yt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,St.width,St.height,Xt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,he,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,St.width,St.height,Xt,Dt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,he,St.width,St.height,0,Xt,Dt,St.data)}}}else{if(Y=R.mipmaps,Yt&&pe){Y.length>0&&mt++;let tt=bt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,he,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,It[tt].width,It[tt].height,Xt,Dt,It[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,he,It[tt].width,It[tt].height,0,Xt,Dt,It[tt].data);for(let wt=0;wt<Y.length;wt++){let ie=Y[wt].image[tt].image;Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,ie.width,ie.height,Xt,Dt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,he,ie.width,ie.height,0,Xt,Dt,ie.data)}}else{Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Xt,Dt,It[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,he,Xt,Dt,It[tt]);for(let wt=0;wt<Y.length;wt++){let St=Y[wt];Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,Xt,Dt,St.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,he,Xt,Dt,St.image[tt])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),Q.__version=et.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ut(D,R,V,J,et,Q){let Ut=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),yt=b(V.internalFormat,Ut,pt,V.colorSpace),ee=n.get(R),ot=n.get(V);if(ot.__renderTarget=R,!ee.__hasExternalTextures){let It=Math.max(1,R.width>>Q),kt=Math.max(1,R.height>>Q);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,yt,It,kt,R.depth,0,Ut,pt,null):e.texImage2D(et,Q,yt,It,kt,0,Ut,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),_t(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,ot.__webglTexture,0,rt(R)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,ot.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(D,R,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let J=R.depthTexture,et=J&&J.isDepthTexture?J.type:null,Q=y(R.stencilBuffer,et),Ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=rt(R);_t(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Q,R.width,R.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,D)}else{let J=R.textures;for(let et=0;et<J.length;et++){let Q=J[et],Ut=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),yt=b(Q.internalFormat,Ut,pt,Q.colorSpace),ee=rt(R);V&&_t(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,yt,R.width,R.height):_t(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,yt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,yt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);let et=J.__webglTexture,Q=rt(R);if(R.depthTexture.format===Js)_t(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(R.depthTexture.format===Wi)_t(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ct(D){let R=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){let et=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),R.__depthDisposeCallback=et}R.__boundDepthTexture=J}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");gt(R.__webglFramebuffer,D)}else if(V){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=i.createRenderbuffer(),it(R.__webglDepthbuffer[J],D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),it(R.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(D,R,V){let J=n.get(D);R!==void 0&&ut(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ct(D)}function ne(D){let R=D.texture,V=n.get(D),J=n.get(R);D.addEventListener("dispose",S);let et=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Ut=et.length>1;if(Ut||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=R.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let yt=0;yt<R.mipmaps.length;yt++)V.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else V.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<R.mipmaps.length;pt++)V.__webglFramebuffer[pt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let pt=0,yt=et.length;pt<yt;pt++){let ee=n.get(et[pt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&_t(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<et.length;pt++){let yt=et[pt];V.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);let ee=r.convert(yt.format,yt.colorSpace),ot=r.convert(yt.type),It=b(yt.internalFormat,ee,ot,yt.colorSpace,D.isXRRenderTarget===!0),kt=rt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,It,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),it(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),At(i.TEXTURE_CUBE_MAP,R);for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)ut(V.__webglFramebuffer[pt][yt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else ut(V.__webglFramebuffer[pt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let pt=0,yt=et.length;pt<yt;pt++){let ee=et[pt],ot=n.get(ee);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),At(i.TEXTURE_2D,ee),ut(V.__webglFramebuffer,D,ee,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(ee)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),At(pt,R),R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)ut(V.__webglFramebuffer[yt],D,R,i.COLOR_ATTACHMENT0,pt,yt);else ut(V.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,pt,0);m(R)&&p(pt),e.unbindTexture()}D.depthBuffer&&Ct(D)}function $(D){let R=D.textures;for(let V=0,J=R.length;V<J;V++){let et=R[V];if(m(et)){let Q=M(D),Ut=n.get(et).__webglTexture;e.bindTexture(Q,Ut),p(Q),e.unbindTexture()}}}let ct=[],N=[];function Lt(D){if(D.samples>0){if(_t(D)===!1){let R=D.textures,V=D.width,J=D.height,et=i.COLOR_BUFFER_BIT,Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(D),pt=R.length>1;if(pt)for(let yt=0;yt<R.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let yt=0;yt<R.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[yt]);let ee=n.get(R[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,et,i.NEAREST),l===!0&&(ct.length=0,N.length=0,ct.push(i.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ct.push(Q),N.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<R.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[yt]);let ee=n.get(R[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function rt(D){return Math.min(s.maxSamples,D.samples)}function _t(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function dt(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Ht(D,R){let V=D.colorSpace,J=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==En&&V!==Bi&&(ue.getTransfer(V)===Me?(J!==zn||et!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=Pt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=_t}function sv(i,t){function e(n,s=Bi){let r,o=ue.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Wh)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Ze)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===ld)return i.RGB;if(n===zn)return i.RGBA;if(n===cd)return i.LUMINANCE;if(n===hd)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===Yh)return i.RED;if(n===Zh)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===Kh)return i.RG_INTEGER;if(n===jh)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Lc||n===Uc||n===Nc||n===zc||n===Oc||n===Bc||n===Fc||n===Hc||n===kc||n===Vc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===qc||n===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dd||n===Zc||n===Kc||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ce=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=new ph,m=e.getContextAttributes(),p=null,M=null,b=[],y=[],C=new q,T=null,S=new ln;S.viewport=new Te;let E=new ln;E.viewport=new Te;let v=[S,E],_=new fh,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=b[Z];return st===void 0&&(st=new Fr,b[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=b[Z];return st===void 0&&(st=new Fr,b[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=b[Z];return st===void 0&&(st=new Fr,b[Z]=st),st.getHandSpace()};function I(Z){let st=y.indexOf(Z.inputSource);if(st===-1)return;let ut=b[st];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,c||o),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<b.length;Z++){let st=y[Z];st!==null&&(y[Z]=null,b[Z].disconnect(st))}w=null,L=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new De(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,ut=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Wi:Js,ut=m.stencil?Gi:gs);let gt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new De(u.textureWidth,u.textureHeight,{format:zn,type:Qn,depthTexture:new or(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(Z){for(let st=0;st<Z.removed.length;st++){let ut=Z.removed[st],it=y.indexOf(ut);it>=0&&(y[it]=null,b[it].disconnect(ut))}for(let st=0;st<Z.added.length;st++){let ut=Z.added[st],it=y.indexOf(ut);if(it===-1){for(let Ct=0;Ct<b.length;Ct++)if(Ct>=y.length){y.push(ut),it=Ct;break}else if(y[Ct]===null){y[Ct]=ut,it=Ct;break}if(it===-1)break}let gt=b[it];gt&&gt.connect(ut)}}let O=new A,K=new A;function k(Z,st,ut){O.setFromMatrixPosition(st.matrixWorld),K.setFromMatrixPosition(ut.matrixWorld);let it=O.distanceTo(K),gt=st.projectionMatrix.elements,Ct=ut.projectionMatrix.elements,Pt=gt[14]/(gt[10]-1),ne=gt[14]/(gt[10]+1),$=(gt[9]+1)/gt[5],ct=(gt[9]-1)/gt[5],N=(gt[8]-1)/gt[0],Lt=(Ct[8]+1)/Ct[0],rt=Pt*N,_t=Pt*Lt,dt=it/(-N+Lt),Ht=dt*-N;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ht),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),gt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let bt=Pt+dt,D=ne+dt,R=rt-Ht,V=_t+(it-Ht),J=$*ne/D*bt,et=ct*ne/D*bt;Z.projectionMatrix.makePerspective(R,V,J,et,bt,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,ut=Z.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(ut=x.depthFar)),_.near=E.near=S.near=st,_.far=E.far=S.far=ut,(w!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,L=_.far),S.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,_.layers.mask=S.layers.mask|E.layers.mask;let it=Z.parent,gt=_.cameras;j(_,it);for(let Ct=0;Ct<gt.length;Ct++)j(gt[Ct],it);gt.length===2?k(_,S,E):_.projectionMatrix.copy(S.projectionMatrix),nt(Z,_,it)};function nt(Z,st,ut){ut===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=$c*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ht=null;function At(Z,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;ut.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let Ct=0;Ct<ut.length;Ct++){let Pt=ut[Ct],ne=null;if(f!==null)ne=f.getViewport(Pt);else{let ct=d.getViewSubImage(u,Pt);ne=ct.viewport,Ct===0&&(t.setRenderTargetTextures(M,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(M))}let $=v[Ct];$===void 0&&($=new ln,$.layers.enable(Ct),$.viewport=new Te,v[Ct]=$),$.matrix.fromArray(Pt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Pt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ne.x,ne.y,ne.width,ne.height),Ct===0&&(_.matrix.copy($.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push($)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let Ct=d.getDepthInformation(ut[0]);Ct&&Ct.isValid&&Ct.texture&&x.init(t,Ct,s.renderState)}}for(let ut=0;ut<b.length;ut++){let it=y[ut],gt=b[ut];it!==null&&gt!==void 0&&gt.update(it,st,c||o)}ht&&ht(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Wt=new xd;Wt.setAnimationLoop(At),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}},us=new Ve,lv=new Gt;function cv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,us.copy(y),us.x*=-1,us.y*=-1,us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),m.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(us)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function c(M,b){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(M,C);let T=t.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function h(M){let b=d();M.__bindingPointIndex=b;let y=i.createBuffer(),C=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let b=s[M.id],y=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,S=y.length;T<S;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,_=E.length;v<_;v++){let w=E[v];if(f(w,T,v,C)===!0){let L=w.__offset,I=Array.isArray(w.value)?w.value:[w.value],U=0;for(let z=0;z<I.length;z++){let O=I[z],K=x(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+U,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,y,C){let T=M.value,S=b+"_"+y;if(C[S]===void 0)return typeof T=="number"||typeof T=="boolean"?C[S]=T:C[S]=T.clone(),!0;{let E=C[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return C[S]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(M){let b=M.uniforms,y=0,C=16;for(let S=0,E=b.length;S<E;S++){let v=Array.isArray(b[S])?b[S]:[b[S]];for(let _=0,w=v.length;_<w;_++){let L=v[_],I=Array.isArray(L.value)?L.value:[L.value];for(let U=0,z=I.length;U<z;U++){let O=I[U],K=x(O),k=y%C,j=k%K.boundary,nt=k+j;y+=j,nt!==0&&C-nt<K.storage&&(y+=C-nt),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=K.storage}}}let T=y%C;return T>0&&(y+=C-T),M.__size=y,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var wa=class{constructor(t={}){let{canvas:e=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=ki,this.toneMappingExposure=1;let y=this,C=!1,T=0,S=0,E=null,v=-1,_=null,w=new Te,L=new Te,I=null,U=new Rt(0),z=0,O=e.width,K=e.height,k=1,j=null,nt=null,ht=new Te(0,0,O,K),At=new Te(0,0,O,K),Wt=!1,Z=new Xr,st=!1,ut=!1,it=new Gt,gt=new Gt,Ct=new A,Pt=new Te,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function ct(){return E===null?k:1}let N=n;function Lt(P,F){return e.getContext(P,F)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let F="webgl2";if(N=Lt(F,P),N===null)throw Lt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let rt,_t,dt,Ht,bt,D,R,V,J,et,Q,Ut,pt,yt,ee,ot,It,kt,Xt,Dt,he,Yt,pe,B;function mt(){rt=new Tx(N),rt.init(),Yt=new sv(N,rt),_t=new Mx(N,rt,t,Yt),dt=new ev(N,rt),_t.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),Ht=new Cx(N),bt=new V1,D=new iv(N,rt,dt,bt,_t,Yt,Ht),R=new bx(y),V=new wx(y),J=new zp(N),pe=new vx(N,J),et=new Ax(N,J,Ht,pe),Q=new Ix(N,et,J,Ht),Xt=new Px(N,_t,D),ot=new _x(bt),Ut=new k1(y,R,V,rt,_t,pe,ot),pt=new cv(y,bt),yt=new W1,ee=new j1(rt),kt=new xx(y,R,V,dt,Q,f,l),It=new $1(y,Q,_t),B=new hv(N,Ht,_t,dt),Dt=new yx(N,rt,Ht),he=new Rx(N,rt,Ht),Ht.programs=Ut.programs,y.capabilities=_t,y.extensions=rt,y.properties=bt,y.renderLists=yt,y.shadowMap=It,y.state=dt,y.info=Ht}mt();let Y=new mh(y,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=rt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=rt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(O,K,!1))},this.getSize=function(P){return P.set(O,K)},this.setSize=function(P,F,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,K=F,e.width=Math.floor(P*k),e.height=Math.floor(F*k),W===!0&&(e.style.width=P+"px",e.style.height=F+"px"),this.setViewport(0,0,P,F)},this.getDrawingBufferSize=function(P){return P.set(O*k,K*k).floor()},this.setDrawingBufferSize=function(P,F,W){O=P,K=F,k=W,e.width=Math.floor(P*W),e.height=Math.floor(F*W),this.setViewport(0,0,P,F)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(ht)},this.setViewport=function(P,F,W,X){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,F,W,X),dt.viewport(w.copy(ht).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(At)},this.setScissor=function(P,F,W,X){P.isVector4?At.set(P.x,P.y,P.z,P.w):At.set(P,F,W,X),dt.scissor(L.copy(At).multiplyScalar(k).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(P){dt.setScissorTest(Wt=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(P=!0,F=!0,W=!0){let X=0;if(P){let H=!1;if(E!==null){let ft=E.texture.format;H=ft===jh||ft===Kh||ft===Zh}if(H){let ft=E.texture.type,Et=ft===Qn||ft===gs||ft===Gr||ft===Gi||ft===Xh||ft===qh,Nt=kt.getClearColor(),zt=kt.getClearAlpha(),jt=Nt.r,se=Nt.g,Ot=Nt.b;Et?(g[0]=jt,g[1]=se,g[2]=Ot,g[3]=zt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=jt,x[1]=se,x[2]=Ot,x[3]=zt,N.clearBufferiv(N.COLOR,0,x))}else X|=N.COLOR_BUFFER_BIT}F&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),yt.dispose(),ee.dispose(),bt.dispose(),R.dispose(),V.dispose(),Q.dispose(),pe.dispose(),B.dispose(),Ut.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",I0),Y.removeEventListener("sessionend",D0),rs.stop()};function tt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let P=Ht.autoReset,F=It.enabled,W=It.autoUpdate,X=It.needsUpdate,H=It.type;mt(),Ht.autoReset=P,It.enabled=F,It.autoUpdate=W,It.needsUpdate=X,It.type=H}function St(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ie(P){let F=P.target;F.removeEventListener("dispose",ie),Xe(F)}function Xe(P){fn(P),bt.remove(P)}function fn(P){let F=bt.get(P).programs;F!==void 0&&(F.forEach(function(W){Ut.releaseProgram(W)}),P.isShaderMaterial&&Ut.releaseShaderCache(P))}this.renderBufferDirect=function(P,F,W,X,H,ft){F===null&&(F=ne);let Et=H.isMesh&&H.matrixWorld.determinant()<0,Nt=Nf(P,F,W,X,H);dt.setMaterial(X,Et);let zt=W.index,jt=1;if(X.wireframe===!0){if(zt=et.getWireframeAttribute(W),zt===void 0)return;jt=2}let se=W.drawRange,Ot=W.attributes.position,me=se.start*jt,Pe=(se.start+se.count)*jt;ft!==null&&(me=Math.max(me,ft.start*jt),Pe=Math.min(Pe,(ft.start+ft.count)*jt)),zt!==null?(me=Math.max(me,0),Pe=Math.min(Pe,zt.count)):Ot!=null&&(me=Math.max(me,0),Pe=Math.min(Pe,Ot.count));let ze=Pe-me;if(ze<0||ze===1/0)return;pe.setup(H,X,Nt,W,zt);let Tn,ve=Dt;if(zt!==null&&(Tn=J.get(zt),ve=he,ve.setIndex(Tn)),H.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*ct()),ve.setMode(N.LINES)):ve.setMode(N.TRIANGLES);else if(H.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),dt.setLineWidth(Ft*ct()),H.isLineSegments?ve.setMode(N.LINES):H.isLineLoop?ve.setMode(N.LINE_LOOP):ve.setMode(N.LINE_STRIP)}else H.isPoints?ve.setMode(N.POINTS):H.isSprite&&ve.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ve.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ft=H._multiDrawStarts,fi=H._multiDrawCounts,ye=H._multiDrawCount,Zn=zt?J.get(zt).bytesPerElement:1,Cs=bt.get(X).currentProgram.getUniforms();for(let Ln=0;Ln<ye;Ln++)Cs.setValue(N,"_gl_DrawID",Ln),ve.render(Ft[Ln]/Zn,fi[Ln])}else if(H.isInstancedMesh)ve.renderInstances(me,ze,H.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fi=Math.min(W.instanceCount,Ft);ve.renderInstances(me,ze,fi)}else ve.render(me,ze)};function be(P,F,W){P.transparent===!0&&P.side===$e&&P.forceSinglePass===!1?(P.side=gn,P.needsUpdate=!0,Po(P,F,W),P.side=Vi,P.needsUpdate=!0,Po(P,F,W),P.side=$e):Po(P,F,W)}this.compile=function(P,F,W=null){W===null&&(W=P),p=ee.get(W),p.init(F),b.push(p),W.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),P!==W&&P.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let X=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ft=H.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){let Nt=ft[Et];be(Nt,W,H),X.add(Nt)}else be(ft,W,H),X.add(ft)}),b.pop(),p=null,X},this.compileAsync=function(P,F,W=null){let X=this.compile(P,F,W);return new Promise(H=>{function ft(){if(X.forEach(function(Et){bt.get(Et).currentProgram.isReady()&&X.delete(Et)}),X.size===0){H(P);return}setTimeout(ft,10)}rt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Yn=null;function di(P){Yn&&Yn(P)}function I0(){rs.stop()}function D0(){rs.start()}let rs=new xd;rs.setAnimationLoop(di),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(P){Yn=P,Y.setAnimationLoop(P),P===null?rs.stop():rs.start()},Y.addEventListener("sessionstart",I0),Y.addEventListener("sessionend",D0),this.render=function(P,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,F,E),p=ee.get(P,b.length),p.init(F),b.push(p),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(gt),ut=this.localClippingEnabled,st=ot.init(this.clippingPlanes,ut),m=yt.get(P,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ft=y.xr.getDepthSensingMesh();ft!==null&&Cl(ft,F,-1/0,y.sortObjects)}Cl(P,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,nt),$=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$&&kt.addToRenderList(m,P),this.info.render.frame++,st===!0&&ot.beginShadows();let W=p.state.shadowsArray;It.render(W,P,F),st===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,H=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ft=F.cameras;if(H.length>0)for(let Et=0,Nt=ft.length;Et<Nt;Et++){let zt=ft[Et];U0(X,H,P,zt)}$&&kt.render(P);for(let Et=0,Nt=ft.length;Et<Nt;Et++){let zt=ft[Et];L0(m,P,zt,zt.viewport)}}else H.length>0&&U0(X,H,P,F),$&&kt.render(P),L0(m,P,F);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(y,P,F),pe.resetDefaultState(),v=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Cl(P,F,W,X){if(P.visible===!1)return;if(P.layers.test(F.layers)){if(P.isGroup)W=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(F);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){X&&Pt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(gt);let Et=Q.update(P),Nt=P.material;Nt.visible&&m.push(P,Et,Nt,W,Pt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let Et=Q.update(P),Nt=P.material;if(X&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Pt.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Pt.copy(Et.boundingSphere.center)),Pt.applyMatrix4(P.matrixWorld).applyMatrix4(gt)),Array.isArray(Nt)){let zt=Et.groups;for(let jt=0,se=zt.length;jt<se;jt++){let Ot=zt[jt],me=Nt[Ot.materialIndex];me&&me.visible&&m.push(P,Et,me,W,Pt.z,Ot)}}else Nt.visible&&m.push(P,Et,Nt,W,Pt.z,null)}}let ft=P.children;for(let Et=0,Nt=ft.length;Et<Nt;Et++)Cl(ft[Et],F,W,X)}function L0(P,F,W,X){let H=P.opaque,ft=P.transmissive,Et=P.transparent;p.setupLightsView(W),st===!0&&ot.setGlobalState(y.clippingPlanes,W),X&&dt.viewport(w.copy(X)),H.length>0&&Co(H,F,W),ft.length>0&&Co(ft,F,W),Et.length>0&&Co(Et,F,W),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function U0(P,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new De(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ze:Qn,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ft=p.state.transmissionRenderTarget[X.id],Et=X.viewport||w;ft.setSize(Et.z,Et.w);let Nt=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(U),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),$&&kt.render(W);let zt=y.toneMapping;y.toneMapping=ki;let jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),st===!0&&ot.setGlobalState(y.clippingPlanes,X),Co(P,W,X),D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft),rt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ot=0,me=F.length;Ot<me;Ot++){let Pe=F[Ot],ze=Pe.object,Tn=Pe.geometry,ve=Pe.material,Ft=Pe.group;if(ve.side===$e&&ze.layers.test(X.layers)){let fi=ve.side;ve.side=gn,ve.needsUpdate=!0,N0(ze,W,X,Tn,ve,Ft),ve.side=fi,ve.needsUpdate=!0,se=!0}}se===!0&&(D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft))}y.setRenderTarget(Nt),y.setClearColor(U,z),jt!==void 0&&(X.viewport=jt),y.toneMapping=zt}function Co(P,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let H=0,ft=P.length;H<ft;H++){let Et=P[H],Nt=Et.object,zt=Et.geometry,jt=X===null?Et.material:X,se=Et.group;Nt.layers.test(W.layers)&&N0(Nt,F,W,zt,jt,se)}}function N0(P,F,W,X,H,ft){P.onBeforeRender(y,F,W,X,H,ft),P.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(y,F,W,X,P,ft),H.transparent===!0&&H.side===$e&&H.forceSinglePass===!1?(H.side=gn,H.needsUpdate=!0,y.renderBufferDirect(W,F,X,H,P,ft),H.side=Vi,H.needsUpdate=!0,y.renderBufferDirect(W,F,X,H,P,ft),H.side=$e):y.renderBufferDirect(W,F,X,H,P,ft),P.onAfterRender(y,F,W,X,H,ft)}function Po(P,F,W){F.isScene!==!0&&(F=ne);let X=bt.get(P),H=p.state.lights,ft=p.state.shadowsArray,Et=H.state.version,Nt=Ut.getParameters(P,H.state,ft,F,W),zt=Ut.getProgramCacheKey(Nt),jt=X.programs;X.environment=P.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(P.isMeshStandardMaterial?V:R).get(P.envMap||X.environment),X.envMapRotation=X.environment!==null&&P.envMap===null?F.environmentRotation:P.envMapRotation,jt===void 0&&(P.addEventListener("dispose",ie),jt=new Map,X.programs=jt);let se=jt.get(zt);if(se!==void 0){if(X.currentProgram===se&&X.lightsStateVersion===Et)return O0(P,Nt),se}else Nt.uniforms=Ut.getUniforms(P),P.onBeforeCompile(Nt,y),se=Ut.acquireProgram(Nt,zt),jt.set(zt,se),X.uniforms=Nt.uniforms;let Ot=X.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=ot.uniform),O0(P,Nt),X.needsLights=Of(P),X.lightsStateVersion=Et,X.needsLights&&(Ot.ambientLightColor.value=H.state.ambient,Ot.lightProbe.value=H.state.probe,Ot.directionalLights.value=H.state.directional,Ot.directionalLightShadows.value=H.state.directionalShadow,Ot.spotLights.value=H.state.spot,Ot.spotLightShadows.value=H.state.spotShadow,Ot.rectAreaLights.value=H.state.rectArea,Ot.ltc_1.value=H.state.rectAreaLTC1,Ot.ltc_2.value=H.state.rectAreaLTC2,Ot.pointLights.value=H.state.point,Ot.pointLightShadows.value=H.state.pointShadow,Ot.hemisphereLights.value=H.state.hemi,Ot.directionalShadowMap.value=H.state.directionalShadowMap,Ot.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ot.spotShadowMap.value=H.state.spotShadowMap,Ot.spotLightMatrix.value=H.state.spotLightMatrix,Ot.spotLightMap.value=H.state.spotLightMap,Ot.pointShadowMap.value=H.state.pointShadowMap,Ot.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=se,X.uniformsList=null,se}function z0(P){if(P.uniformsList===null){let F=P.currentProgram.getUniforms();P.uniformsList=$s.seqWithValue(F.seq,P.uniforms)}return P.uniformsList}function O0(P,F){let W=bt.get(P);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Nf(P,F,W,X,H){F.isScene!==!0&&(F=ne),D.resetTextureUnits();let ft=F.fog,Et=X.isMeshStandardMaterial?F.environment:null,Nt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:En,zt=(X.isMeshStandardMaterial?V:R).get(X.envMap||Et),jt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,se=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!W.morphAttributes.position,me=!!W.morphAttributes.normal,Pe=!!W.morphAttributes.color,ze=ki;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ze=y.toneMapping);let Tn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ve=Tn!==void 0?Tn.length:0,Ft=bt.get(X),fi=p.state.lights;if(st===!0&&(ut===!0||P!==_)){let Fn=P===_&&X.id===v;ot.setState(X,P,Fn)}let ye=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==fi.state.version||Ft.outputColorSpace!==Nt||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==zt||X.fog===!0&&Ft.fog!==ft||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ot.numPlanes||Ft.numIntersection!==ot.numIntersection)||Ft.vertexAlphas!==jt||Ft.vertexTangents!==se||Ft.morphTargets!==Ot||Ft.morphNormals!==me||Ft.morphColors!==Pe||Ft.toneMapping!==ze||Ft.morphTargetsCount!==ve)&&(ye=!0):(ye=!0,Ft.__version=X.version);let Zn=Ft.currentProgram;ye===!0&&(Zn=Po(X,F,H));let Cs=!1,Ln=!1,Er=!1,Oe=Zn.getUniforms(),ii=Ft.uniforms;if(dt.useProgram(Zn.program)&&(Cs=!0,Ln=!0,Er=!0),X.id!==v&&(v=X.id,Ln=!0),Cs||_!==P){dt.buffers.depth.getReversed()?(it.copy(P.projectionMatrix),xp(it),vp(it),Oe.setValue(N,"projectionMatrix",it)):Oe.setValue(N,"projectionMatrix",P.projectionMatrix),Oe.setValue(N,"viewMatrix",P.matrixWorldInverse);let Pi=Oe.map.cameraPosition;Pi!==void 0&&Pi.setValue(N,Ct.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&Oe.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Oe.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,Ln=!0,Er=!0)}if(H.isSkinnedMesh){Oe.setOptional(N,H,"bindMatrix"),Oe.setOptional(N,H,"bindMatrixInverse");let Fn=H.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Oe.setValue(N,"boneTexture",Fn.boneTexture,D))}H.isBatchedMesh&&(Oe.setOptional(N,H,"batchingTexture"),Oe.setValue(N,"batchingTexture",H._matricesTexture,D),Oe.setOptional(N,H,"batchingIdTexture"),Oe.setValue(N,"batchingIdTexture",H._indirectTexture,D),Oe.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Oe.setValue(N,"batchingColorTexture",H._colorsTexture,D));let wr=W.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&Xt.update(H,W,Zn),(Ln||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,Oe.setValue(N,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ii.envMap.value=zt,ii.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(ii.envMapIntensity.value=F.environmentIntensity),Ln&&(Oe.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&zf(ii,Er),ft&&X.fog===!0&&pt.refreshFogUniforms(ii,ft),pt.refreshMaterialUniforms(ii,X,k,K,p.state.transmissionRenderTarget[P.id]),$s.upload(N,z0(Ft),ii,D)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($s.upload(N,z0(Ft),ii,D),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Oe.setValue(N,"center",H.center),Oe.setValue(N,"modelViewMatrix",H.modelViewMatrix),Oe.setValue(N,"normalMatrix",H.normalMatrix),Oe.setValue(N,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Fn=X.uniformsGroups;for(let Pi=0,Ii=Fn.length;Pi<Ii;Pi++){let B0=Fn[Pi];B.update(B0,Zn),B.bind(B0,Zn)}}return Zn}function zf(P,F){P.ambientLightColor.needsUpdate=F,P.lightProbe.needsUpdate=F,P.directionalLights.needsUpdate=F,P.directionalLightShadows.needsUpdate=F,P.pointLights.needsUpdate=F,P.pointLightShadows.needsUpdate=F,P.spotLights.needsUpdate=F,P.spotLightShadows.needsUpdate=F,P.rectAreaLights.needsUpdate=F,P.hemisphereLights.needsUpdate=F}function Of(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,F,W){bt.get(P.texture).__webglTexture=F,bt.get(P.depthTexture).__webglTexture=W;let X=bt.get(P);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,F){let W=bt.get(P);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(P,F=0,W=0){E=P,T=F,S=W;let X=!0,H=null,ft=!1,Et=!1;if(P){let zt=bt.get(P);if(zt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(zt.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(zt.__hasExternalTextures)D.rebindTextures(P,bt.get(P.texture).__webglTexture,bt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ot=P.depthTexture;if(zt.__boundDepthTexture!==Ot){if(Ot!==null&&bt.has(Ot)&&(P.width!==Ot.image.width||P.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let jt=P.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Et=!0);let se=bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(se[F])?H=se[F][W]:H=se[F],ft=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?H=bt.get(P).__webglMultisampledFramebuffer:Array.isArray(se)?H=se[W]:H=se,w.copy(P.viewport),L.copy(P.scissor),I=P.scissorTest}else w.copy(ht).multiplyScalar(k).floor(),L.copy(At).multiplyScalar(k).floor(),I=Wt;if(dt.bindFramebuffer(N.FRAMEBUFFER,H)&&X&&dt.drawBuffers(P,H),dt.viewport(w),dt.scissor(L),dt.setScissorTest(I),ft){let zt=bt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,zt.__webglTexture,W)}else if(Et){let zt=bt.get(P.texture),jt=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,W||0,jt)}v=-1},this.readRenderTargetPixels=function(P,F,W,X,H,ft,Et){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Nt=Nt[Et]),Nt){dt.bindFramebuffer(N.FRAMEBUFFER,Nt);try{let zt=P.texture,jt=zt.format,se=zt.type;if(!_t.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=P.width-X&&W>=0&&W<=P.height-H&&N.readPixels(F,W,X,H,Yt.convert(jt),Yt.convert(se),ft)}finally{let zt=E!==null?bt.get(E).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(P,F,W,X,H,ft,Et){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Nt=Nt[Et]),Nt){let zt=P.texture,jt=zt.format,se=zt.type;if(!_t.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=P.width-X&&W>=0&&W<=P.height-H){dt.bindFramebuffer(N.FRAMEBUFFER,Nt);let Ot=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ot),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(F,W,X,H,Yt.convert(jt),Yt.convert(se),0);let me=E!==null?bt.get(E).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,me);let Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gp(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ot),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.deleteBuffer(Ot),N.deleteSync(Pe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,F=null,W=0){P.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,P=arguments[1]);let X=Math.pow(2,-W),H=Math.floor(P.image.width*X),ft=Math.floor(P.image.height*X),Et=F!==null?F.x:0,Nt=F!==null?F.y:0;D.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Et,Nt,H,ft),dt.unbindTexture()},this.copyTextureToTexture=function(P,F,W=null,X=null,H=0){P.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1],F=arguments[2],H=arguments[3]||0,W=null);let ft,Et,Nt,zt,jt,se,Ot,me,Pe,ze=P.isCompressedTexture?P.mipmaps[H]:P.image;W!==null?(ft=W.max.x-W.min.x,Et=W.max.y-W.min.y,Nt=W.isBox3?W.max.z-W.min.z:1,zt=W.min.x,jt=W.min.y,se=W.isBox3?W.min.z:0):(ft=ze.width,Et=ze.height,Nt=ze.depth||1,zt=0,jt=0,se=0),X!==null?(Ot=X.x,me=X.y,Pe=X.z):(Ot=0,me=0,Pe=0);let Tn=Yt.convert(F.format),ve=Yt.convert(F.type),Ft;F.isData3DTexture?(D.setTexture3D(F,0),Ft=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),Ft=N.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),Ft=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let fi=N.getParameter(N.UNPACK_ROW_LENGTH),ye=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Zn=N.getParameter(N.UNPACK_SKIP_PIXELS),Cs=N.getParameter(N.UNPACK_SKIP_ROWS),Ln=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ze.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ze.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),N.pixelStorei(N.UNPACK_SKIP_ROWS,jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,se);let Er=P.isDataArrayTexture||P.isData3DTexture,Oe=F.isDataArrayTexture||F.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let ii=bt.get(P),wr=bt.get(F),Fn=bt.get(ii.__renderTarget),Pi=bt.get(wr.__renderTarget);dt.bindFramebuffer(N.READ_FRAMEBUFFER,Fn.__webglFramebuffer),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Ii=0;Ii<Nt;Ii++)Er&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(P).__webglTexture,H,se+Ii),P.isDepthTexture?(Oe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,H,Pe+Ii),N.blitFramebuffer(zt,jt,ft,Et,Ot,me,ft,Et,N.DEPTH_BUFFER_BIT,N.NEAREST)):Oe?N.copyTexSubImage3D(Ft,H,Ot,me,Pe+Ii,zt,jt,ft,Et):N.copyTexSubImage2D(Ft,H,Ot,me,Pe+Ii,zt,jt,ft,Et);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Oe?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ft,H,Ot,me,Pe,ft,Et,Nt,Tn,ve,ze.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ft,H,Ot,me,Pe,ft,Et,Nt,Tn,ze.data):N.texSubImage3D(Ft,H,Ot,me,Pe,ft,Et,Nt,Tn,ve,ze):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Ot,me,ft,Et,Tn,ve,ze.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Ot,me,ze.width,ze.height,Tn,ze.data):N.texSubImage2D(N.TEXTURE_2D,H,Ot,me,ft,Et,Tn,ve,ze);N.pixelStorei(N.UNPACK_ROW_LENGTH,fi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Cs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ln),H===0&&F.generateMipmaps&&N.generateMipmap(Ft),dt.unbindTexture()},this.copyTextureToTexture3D=function(P,F,W=null,X=null,H=0){return P.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,P=arguments[2],F=arguments[3],H=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,F,W,X,H)},this.initRenderTarget=function(P){bt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),dt.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,dt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}},Ta=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qi=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Aa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new A,qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ai=class extends $n{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,Pr=new A,Xs=new A,qs=new A,Ys=new q,Ir=new q,bd=new Gt,Qo=new A,Dr=new A,$o=new A,Ou=new q,oc=new q,Bu=new q,Ti=class extends cn{constructor(t=new ai){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Aa(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new qr(n,3,0,!1)),Ws.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new q(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ta(Qo.set(-.5,-.5,0),qs,o,Xs,s,r),ta(Dr.set(.5,-.5,0),qs,o,Xs,s,r),ta($o.set(.5,.5,0),qs,o,Xs,s,r),Ou.set(0,0),oc.set(1,0),Bu.set(1,1);let a=t.ray.intersectTriangle(Qo,Dr,$o,!1,Pr);if(a===null&&(ta(Dr.set(-.5,.5,0),qs,o,Xs,s,r),oc.set(0,1),a=t.ray.intersectTriangle(Qo,$o,Dr,!1,Pr),a===null))return;let l=t.ray.origin.distanceTo(Pr);l<t.near||l>t.far||e.push({distance:l,point:Pr.clone(),uv:Fi.getInterpolation(Pr,Qo,Dr,$o,Ou,oc,Bu,new q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ta(i,t,e,n,s,r){Ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Ys.x-s*Ys.y,Ir.y=s*Ys.x+r*Ys.y):Ir.copy(Ys),i.copy(t),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(bd)}var xs=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Gt,Fu=new Gt,ea=[],Hu=new Ei,uv=new Gt,Lr=new Zt,Ur=new wi,Zr=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Hu.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Ur.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Fu.multiplyMatrices(n,Zs),Lr.matrixWorld=Fu,Lr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(s*this.count),s,this.count,Yh,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Kr=class extends $n{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new A,Ca=new A,ku=new Gt,Nr=new Wr,na=new wi,ac=new A,Vu=new A,gh=class extends cn{constructor(t=new _e,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Ca.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Ca);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;ku.copy(s).invert(),Nr.copy(t.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),b=ia(this,t,Nr,l,p,M);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=ia(this,t,Nr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=ia(this,t,Nr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ia(this,t,Nr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ia(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Ca.fromBufferAttribute(o,r),e.distanceSqToSegment(Ra,Ca,ac,Vu)>n)return;ac.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ac);if(!(l<t.near||l>t.far))return{distance:l,point:Vu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Gu=new A,Wu=new A,Pa=class extends gh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Gu.fromBufferAttribute(e,s),Wu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gu.distanceTo(Wu);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jr=class extends $n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xu=new Gt,xh=new Wr,sa=new wi,ra=new A,Ia=class extends cn{constructor(t=new _e,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Xu.copy(s).invert(),xh.copy(t.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);ra.fromBufferAttribute(d,m),qu(ra,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)ra.fromBufferAttribute(d,g),qu(ra,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qu(i,t,e,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<e){let l=new A;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Re=class extends dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new q:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,s=[],r=[],o=[],a=new A,l=new Gt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(an(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new q){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vh=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var oa=new A,lc=new $h,cc=new $h,hc=new $h,yh=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(oa.subVectors(s[0],s[1]).add(s[0]),c=oa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),lc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),cc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),hc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),cc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),hc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(lc.calc(l),cc.calc(l),hc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function dv(i,t){let e=1-i;return e*e*t}function fv(i,t){return 2*(1-i)*i*t}function pv(i,t){return i*i*t}function Hr(i,t,e,n){return dv(i,t)+fv(i,e)+pv(i,n)}function mv(i,t){let e=1-i;return e*e*e*t}function gv(i,t){let e=1-i;return 3*e*e*i*t}function xv(i,t){return 3*(1-i)*i*i*t}function vv(i,t){return i*i*i*t}function kr(i,t,e,n,s){return mv(i,t)+gv(i,e)+xv(i,n)+vv(i,s)}var Da=class extends Gn{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends Gn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends Gn{constructor(t=new q,e=new q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_h=class extends Gn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Gn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vs=class extends Gn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y),Hr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new q){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Yu(a,l.x,c.x,h.x,d.x),Yu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this}},za=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:yh,CubicBezierCurve:Da,CubicBezierCurve3:Mh,EllipseCurve:Jr,LineCurve:La,LineCurve3:_h,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:vs,SplineCurve:Na}),bh=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new za[s.type]().fromJSON(s))}return this}},ar=class extends bh{constructor(t){super(),this.type="Path",this.currentPoint=new q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ua(this.currentPoint.clone(),new q(t,e),new q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Da(this.currentPoint.clone(),new q(t,e),new q(n,s),new q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},li=class i extends _e{constructor(t=[new q(0,-.5),new q(.5,0),new q(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new A,u=new q,f=new A,g=new A,x=new A,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){let b=n+M*h*s,y=Math.sin(b),C=Math.cos(b);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*C,o.push(d.x,d.y,d.z),u.x=M/e,u.y=T/(t.length-1),a.push(u.x,u.y);let S=l[3*T+0]*y,E=l[3*T+1],v=l[3*T+0]*C;c.push(S,E,v)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let y=b+M*t.length,C=y,T=y+t.length,S=y+t.length+1,E=y+1;r.push(C,T,E),r.push(S,E,T)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Yi=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fe=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function M(){let y=new A,C=new A,T=0,S=(e-t)/n;for(let E=0;E<=r;E++){let v=[],_=E/r,w=_*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,U=I*l+a,z=Math.sin(U),O=Math.cos(U);C.x=w*z,C.y=-_*n+m,C.z=w*O,d.push(C.x,C.y,C.z),y.set(z,S,O).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-_),v.push(g++)}x.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let _=x[v][E],w=x[v+1][E],L=x[v+1][E+1],I=x[v][E+1];(t>0||v!==0)&&(h.push(_,w,I),T+=3),(e>0||v!==r-1)&&(h.push(w,L,I),T+=3)}c.addGroup(p,T,0),p+=T}function b(y){let C=g,T=new q,S=new A,E=0,v=y===!0?t:e,_=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*_,0),u.push(0,_,0),f.push(.5,.5),g++;let w=g;for(let L=0;L<=s;L++){let U=L/s*l+a,z=Math.cos(U),O=Math.sin(U);S.x=v*O,S.y=m*_,S.z=v*z,d.push(S.x,S.y,S.z),u.push(0,_,0),T.x=z*.5+.5,T.y=O*.5*_+.5,f.push(T.x,T.y),g++}for(let L=0;L<s;L++){let I=C+L,U=w+L;y===!0?h.push(U,U+1,I):h.push(U+1,U,I),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new A,y=new A,C=new A;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],y),f(e[T+2],C),l(b,y,C,M)}function l(M,b,y,C){let T=C+1,S=[];for(let E=0;E<=T;E++){S[E]=[];let v=M.clone().lerp(y,E/T),_=b.clone().lerp(y,E/T),w=T-E;for(let L=0;L<=w;L++)L===0&&E===T?S[E][L]=v:S[E][L]=v.clone().lerp(_,L/w)}for(let E=0;E<T;E++)for(let v=0;v<2*(T-E)-1;v++){let _=Math.floor(v/2);v%2===0?(u(S[E][_+1]),u(S[E+1][_]),u(S[E][_])):(u(S[E][_+1]),u(S[E+1][_+1]),u(S[E+1][_]))}}function c(M){let b=new A;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new A;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(y,1-C)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],C=o[M+4],T=Math.max(b,y,C),S=Math.min(b,y,C);T>.9&&S<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){let M=new A,b=new A,y=new A,C=new A,T=new q,S=new q,E=new q;for(let v=0,_=0;v<r.length;v+=9,_+=6){M.set(r[v+0],r[v+1],r[v+2]),b.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),T.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),C.copy(M).add(b).add(y).divideScalar(3);let w=m(C);x(T,_+0,M,w),x(S,_+2,b,w),x(E,_+4,y,w)}}function x(M,b,y,C){C<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ba=class i extends Oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $r=class extends ar{constructor(t){super(t),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ar().fromJSON(s))}return this}},yv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=Ev(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return to(r,o,e,a,l,f,0),o}};function Sd(i,t,e,n,s){let r,o;if(s===Nv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Zu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Zu(r,i[r],i[r+1],o);return o&&tl(o,o.next)&&(no(o),o=o.next),o}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tl(e,e.next)||Ge(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function to(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Cv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?_v(i,n,s,r):Mv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),no(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bv(ys(i),t,e),to(i,t,e,n,s,r,2)):o===2&&Sv(i,t,e,n,s,r):to(ys(i),t,e,n,s,r,1);break}}}function Mv(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&js(s,a,r,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _v(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Sh(f,g,t,e,n),M=Sh(x,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&js(a,h,l,d,c,u,b.x,b.y)&&Ge(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&js(a,h,l,d,c,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&js(a,h,l,d,c,u,b.x,b.y)&&Ge(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&js(a,h,l,d,c,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!tl(s,r)&&Ed(s,n,n.next,r)&&eo(s,r)&&eo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),no(n),no(n.next),n=i=r),n=n.next}while(n!==i);return ys(n)}function Sv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dv(o,a)){let l=wd(o,a);o=ys(o,o.next),l=ys(l,l.next),to(o,t,e,n,s,r,0),to(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ev(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Sd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Iv(c));for(s.sort(wv),r=0;r<s.length;r++)e=Tv(s[r],e);return e}function wv(i,t){return i.x-t.x}function Tv(i,t){let e=Av(i,t);if(!e)return t;let n=wd(e,i);return ys(n,n.next),ys(e,e.next)}function Av(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&js(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),eo(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Rv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Rv(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Cv(i,t,e,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pv(s)}function Pv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Iv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function js(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Dv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lv(i,t)&&(eo(i,t)&&eo(t,i)&&Uv(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||tl(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tl(i,t){return i.x===t.x&&i.y===t.y}function Ed(i,t,e,n){let s=la(Ge(i,t,e)),r=la(Ge(i,t,n)),o=la(Ge(e,n,i)),a=la(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&aa(i,e,t)||r===0&&aa(i,n,t)||o===0&&aa(e,i,n)||a===0&&aa(e,t,n))}function aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function Lv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function eo(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Uv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wd(i,t){let e=new Eh(i.i,i.x,i.y),n=new Eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zu(i,t,e,n){let s=new Eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Nv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),ju(n,t);let o=t.length;e.forEach(Ku);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ju(n,e[l]);let a=yv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fa=class i extends _e{constructor(t=new $r([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:zv,b,y=!1,C,T,S,E;p&&(b=p.getSpacedPoints(h),y=!0,u=!1,C=p.computeFrenetFrames(h,!1),T=new A,S=new A,E=new A),u||(m=0,f=0,g=0,x=0);let v=a.extractPoints(c),_=v.shape,w=v.holes;if(!Vr.isClockWise(_)){_=_.reverse();for(let $=0,ct=w.length;$<ct;$++){let N=w[$];Vr.isClockWise(N)&&(w[$]=N.reverse())}}let I=Vr.triangulateShape(_,w),U=_;for(let $=0,ct=w.length;$<ct;$++){let N=w[$];_=_.concat(N)}function z($,ct,N){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ct,N)}let O=_.length,K=I.length;function k($,ct,N){let Lt,rt,_t,dt=$.x-ct.x,Ht=$.y-ct.y,bt=N.x-$.x,D=N.y-$.y,R=dt*dt+Ht*Ht,V=dt*D-Ht*bt;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(R),et=Math.sqrt(bt*bt+D*D),Q=ct.x-Ht/J,Ut=ct.y+dt/J,pt=N.x-D/et,yt=N.y+bt/et,ee=((pt-Q)*D-(yt-Ut)*bt)/(dt*D-Ht*bt);Lt=Q+dt*ee-$.x,rt=Ut+Ht*ee-$.y;let ot=Lt*Lt+rt*rt;if(ot<=2)return new q(Lt,rt);_t=Math.sqrt(ot/2)}else{let J=!1;dt>Number.EPSILON?bt>Number.EPSILON&&(J=!0):dt<-Number.EPSILON?bt<-Number.EPSILON&&(J=!0):Math.sign(Ht)===Math.sign(D)&&(J=!0),J?(Lt=-Ht,rt=dt,_t=Math.sqrt(R)):(Lt=dt,rt=Ht,_t=Math.sqrt(R/2))}return new q(Lt/_t,rt/_t)}let j=[];for(let $=0,ct=U.length,N=ct-1,Lt=$+1;$<ct;$++,N++,Lt++)N===ct&&(N=0),Lt===ct&&(Lt=0),j[$]=k(U[$],U[N],U[Lt]);let nt=[],ht,At=j.concat();for(let $=0,ct=w.length;$<ct;$++){let N=w[$];ht=[];for(let Lt=0,rt=N.length,_t=rt-1,dt=Lt+1;Lt<rt;Lt++,_t++,dt++)_t===rt&&(_t=0),dt===rt&&(dt=0),ht[Lt]=k(N[Lt],N[_t],N[dt]);nt.push(ht),At=At.concat(ht)}for(let $=0;$<m;$++){let ct=$/m,N=f*Math.cos(ct*Math.PI/2),Lt=g*Math.sin(ct*Math.PI/2)+x;for(let rt=0,_t=U.length;rt<_t;rt++){let dt=z(U[rt],j[rt],Lt);it(dt.x,dt.y,-N)}for(let rt=0,_t=w.length;rt<_t;rt++){let dt=w[rt];ht=nt[rt];for(let Ht=0,bt=dt.length;Ht<bt;Ht++){let D=z(dt[Ht],ht[Ht],Lt);it(D.x,D.y,-N)}}}let Wt=g+x;for(let $=0;$<O;$++){let ct=u?z(_[$],At[$],Wt):_[$];y?(S.copy(C.normals[0]).multiplyScalar(ct.x),T.copy(C.binormals[0]).multiplyScalar(ct.y),E.copy(b[0]).add(S).add(T),it(E.x,E.y,E.z)):it(ct.x,ct.y,0)}for(let $=1;$<=h;$++)for(let ct=0;ct<O;ct++){let N=u?z(_[ct],At[ct],Wt):_[ct];y?(S.copy(C.normals[$]).multiplyScalar(N.x),T.copy(C.binormals[$]).multiplyScalar(N.y),E.copy(b[$]).add(S).add(T),it(E.x,E.y,E.z)):it(N.x,N.y,d/h*$)}for(let $=m-1;$>=0;$--){let ct=$/m,N=f*Math.cos(ct*Math.PI/2),Lt=g*Math.sin(ct*Math.PI/2)+x;for(let rt=0,_t=U.length;rt<_t;rt++){let dt=z(U[rt],j[rt],Lt);it(dt.x,dt.y,d+N)}for(let rt=0,_t=w.length;rt<_t;rt++){let dt=w[rt];ht=nt[rt];for(let Ht=0,bt=dt.length;Ht<bt;Ht++){let D=z(dt[Ht],ht[Ht],Lt);y?it(D.x,D.y+b[h-1].y,b[h-1].x+N):it(D.x,D.y,d+N)}}}Z(),st();function Z(){let $=s.length/3;if(u){let ct=0,N=O*ct;for(let Lt=0;Lt<K;Lt++){let rt=I[Lt];gt(rt[2]+N,rt[1]+N,rt[0]+N)}ct=h+m*2,N=O*ct;for(let Lt=0;Lt<K;Lt++){let rt=I[Lt];gt(rt[0]+N,rt[1]+N,rt[2]+N)}}else{for(let ct=0;ct<K;ct++){let N=I[ct];gt(N[2],N[1],N[0])}for(let ct=0;ct<K;ct++){let N=I[ct];gt(N[0]+O*h,N[1]+O*h,N[2]+O*h)}}n.addGroup($,s.length/3-$,0)}function st(){let $=s.length/3,ct=0;ut(U,ct),ct+=U.length;for(let N=0,Lt=w.length;N<Lt;N++){let rt=w[N];ut(rt,ct),ct+=rt.length}n.addGroup($,s.length/3-$,1)}function ut($,ct){let N=$.length;for(;--N>=0;){let Lt=N,rt=N-1;rt<0&&(rt=$.length-1);for(let _t=0,dt=h+m*2;_t<dt;_t++){let Ht=O*_t,bt=O*(_t+1),D=ct+Lt+Ht,R=ct+rt+Ht,V=ct+rt+bt,J=ct+Lt+bt;Ct(D,R,V,J)}}}function it($,ct,N){l.push($),l.push(ct),l.push(N)}function gt($,ct,N){Pt($),Pt(ct),Pt(N);let Lt=s.length/3,rt=M.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);ne(rt[0]),ne(rt[1]),ne(rt[2])}function Ct($,ct,N,Lt){Pt($),Pt(ct),Pt(Lt),Pt(ct),Pt(N),Pt(Lt);let rt=s.length/3,_t=M.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);ne(_t[0]),ne(_t[1]),ne(_t[3]),ne(_t[1]),ne(_t[2]),ne(_t[3])}function Pt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function ne($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ov(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new za[s.type]().fromJSON(s)),new i(n,t.options)}},zv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new q(r,o),new q(a,l),new q(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new q(o,1-l),new q(c,1-d),new q(u,1-g),new q(x,1-p)]:[new q(a,1-l),new q(h,1-d),new q(f,1-g),new q(m,1-p)]}};function Ov(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ha=class i extends Oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ka=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new A,g=new q;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,b=M,y=M+n+1,C=M+n+2,T=M+1;a.push(b,y,T),a.push(y,C,T)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fe=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new A,u=new A,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let T=C/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(T+y,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=h[p][M+1],y=h[p][M],C=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(b,y,T),(p!==n-1||l<Math.PI)&&f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yn=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new A,d=new A,u=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Va=class i extends _e{constructor(t=new vs(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new q,h=new A,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),p()}function m(b){h=t.getPointAt(b/e,h);let y=o.normals[b],C=o.binormals[b];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,E=Math.sin(S),v=-Math.cos(S);l.x=v*y.x+E*C.x,l.y=v*y.y+E*C.y,l.z=v*y.z+E*C.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let C=(s+1)*(b-1)+(y-1),T=(s+1)*b+(y-1),S=(s+1)*b+y,E=(s+1)*(b-1)+y;g.push(C,T,E),g.push(T,S,E)}}function M(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ga=class extends de{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},le=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends le{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xa=class extends $n{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function ca(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:V0,endingEnd:V0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case G0:r=t,a=2*e-n;break;case W0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case G0:o=t,l=2*n-e;break;case W0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+M*o[c+C]+b*o[l+C]+y*o[d+C];return r}},Th=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ah=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Jc;var Ms=class extends ti{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ma;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends ti{};Rh.prototype.ValueTypeName="color";var Ch=class extends ti{};Ch.prototype.ValueTypeName="number";var Ph=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},qa=class extends ti{InterpolantFactoryMethodLinear(t){return new Ph(this.times,this.values,this.getValueSize(),t)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ti{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ma;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends ti{};Ih.prototype.ValueTypeName="vector";var Dh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Fv=new Dh,Lh=class{constructor(t){this.manager=t!==void 0?t:Fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cr=class extends io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uc=new Gt,Ju=new A,Qu=new A,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $u=new Gt,zr=new A,dc=new A,Uh=class extends Ya{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new q(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zr.setFromMatrixPosition(t.matrixWorld),n.position.copy(zr),dc.copy(n.position),dc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dc),n.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),$u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u)}},ci=class extends io{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Nh=class extends Ya{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Za=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=td();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function td(){return performance.now()}var t0="\\[\\]\\.:\\/",Hv=new RegExp("["+t0+"]","g"),e0="[^"+t0+"]",kv="[^"+t0.replace("\\.","")+"]",Vv=/((?:WC+[\/:])*)/.source.replace("WC",e0),Gv=/(WCOD+)?/.source.replace("WCOD",kv),Wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",e0),Xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",e0),qv=new RegExp("^"+Vv+Gv+Wv+Xv+"$"),Yv=["material","materials","bones","map"],zh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hv,"")}static parseTrackName(t){let e=qv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=zh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Le={freeze:10,time:115,buy:25,bomb:35,end:5,plant:3.2,defuse:10,defuseKit:5,maxRounds:30,winRounds:16,halftime:15},Wn={start:800,max:16e3,kill:300,teamkill:-3300,win:3250,winBomb:3500,lossBase:1400,lossStep:500,lossMax:3400,plantBonus:800},Td=["Adler","Falke","Wolf","Luchs","Fuchs","Dachs","Otter","Marder","Kobra","Viper","Bison","Hy\xE4ne","Kondor","Puma","Rabe","Skorpion","Wiesel","Habicht","Iltis","Gecko"],ro={leicht:{key:"leicht",label:"Einfach",short:"E",reaction:.8,turn:3.6,error:.12,head:.04,comp:.15,fov:.85,nade:.2,hear:.35,strafe:!1,burst:1.8,buy:.4},normal:{key:"normal",label:"Mittel",short:"M",reaction:.42,turn:7.5,error:.055,head:.28,comp:.6,fov:1.05,nade:.6,hear:.8,strafe:!0,burst:1,buy:.8},schwer:{key:"schwer",label:"Schwer",short:"S",reaction:.2,turn:14,error:.024,head:.6,comp:.9,fov:1.25,nade:1,hear:1,strafe:!0,burst:.75,buy:1}};var ae=60,He=64,ao=new Array(ae*He).fill("#"),Id=new Float32Array(ae*He),el=new Uint8Array(ae*He),An=3.4,Zv={"#":6,D:6,c:.9,C:2.3,p:.5,".":0,g:0,w:2.6,b:1.15,S:1},Bn={},ji={},Dd={},nl={},n0={},fr={},il={};function Jt(i,t,e,n,s="."){for(let r=t;r<t+n;r++)for(let o=i;o<i+e;o++)o>0&&r>0&&o<ae-1&&r<He-1&&(ao[r*ae+o]=s)}function Kv(i,t,e){ao[t*ae+i]=e}function oe(i,t){for(let[e,n]of i)Kv(e,n,t)}function Ss(i,t,e,n){for(let s=t;s<t+n;s++)for(let r=i;r<i+e;r++)el[s*ae+r]=1}var On=(i,t,e,n,s,r)=>i>=e&&i<=s&&t>=n&&t<=r,Ld={id:"oase",name:"Oase",theme:"wueste",build(){Jt(22,54,16,8),Jt(38,56,10,4),Jt(48,20,6,40),Jt(36,6,18,14),Jt(27,32,5,22),Jt(24,24,12,8),Jt(27,14,5,10),Jt(22,4,13,10),Jt(35,8,1,4),Jt(12,6,10,4),Jt(4,4,14,14),Jt(10,54,12,5),Jt(6,30,5,29),Jt(4,22,11,8),Jt(8,18,4,4),Jt(11,36,16,3),Jt(18,14,9,3),Jt(36,22,6,4,"p"),Jt(38,18,4,4,"p"),oe([[48,40],[49,40],[50,40],[53,40],[48,41],[49,41],[50,41],[53,41]],"D"),oe([[27,19],[28,19],[31,19]],"D"),oe([[29,16],[30,16]],"C"),oe([[44,11],[45,11],[46,11],[40,14],[41,14],[51,8],[52,17],[53,17]],"c"),oe([[45,10],[46,10],[52,8]],"C"),oe([[7,7],[8,7],[7,8],[13,10],[15,15],[16,15]],"c"),oe([[12,10],[12,11],[5,5],[6,5]],"C"),oe([[52,27],[53,27],[53,28]],"c"),oe([[50,23]],"C"),oe([[25,29],[26,29],[29,27],[31,46]],"c"),oe([[34,30]],"C"),oe([[24,56],[25,56],[30,60]],"c"),oe([[35,59],[43,58]],"C"),oe([[23,6],[24,6]],"c"),oe([[33,11]],"C"),oe([[5,23],[12,28],[6,44]],"c"),oe([[13,28],[10,34]],"C"),Jt(33,40,12,9,"g"),oe([[32,41],[32,42],[32,43],[32,44],[32,45],[32,46],[32,47]],"w"),Jt(13,41,13,11,"g"),oe([[26,43],[26,44],[26,45],[26,46],[26,47],[26,48],[26,49]],"w"),oe([[47,59],[53,59],[4,29],[17,4],[53,6],[36,6],[34,4],[21,58]],"b"),oe([[47,18],[48,18],[10,15],[11,15],[24,12],[25,12]],"S"),Ss(6,32,5,9),Ss(6,43,5,10),Ss(12,36,14,3)},sites:{A:[40,8,50,16,[43,13]],B:[5,5,14,14,[9,10]]},buy:{T:[22,53,38,62],CT:[21,3,35,14]},spawns:{T:[23,55,36,60],CT:[23,5,33,12]},routes:{A:[[[42,57],[51,50],[51,38],[51,26]],[[29,45],[29,34],[31,27],[38,23],[39,19]]],B:[[[18,56],[8,50],[8,36],[9,26],[9,20]],[[29,45],[29,38],[18,37],[8,33],[9,26],[9,20]]]},ctHolds:{A:[[[42,9],[51,21]],[[38,16],[39,22]],[[49,13],[51,24]],[[44,17],[39,23]]],B:[[[8,11],[9,19]],[[14,8],[9,19]],[[5,15],[9,20]],[[16,12],[22,15]]],MID:[[[29,14],[29,25]],[[25,15],[29,24]]]},tHolds:{A:[[[42,8],[35,10]],[[47,15],[40,20]],[[50,11],[51,25]],[[38,12],[35,9]]],B:[[[6,7],[13,7]],[[14,14],[19,15]],[[9,13],[12,7]],[[16,9],[21,8]]]},paved:(i,t)=>On(i,t,36,6,53,19)||On(i,t,4,4,17,17)||On(i,t,22,4,34,13)||On(i,t,24,24,35,31)||On(i,t,27,14,31,23)||On(i,t,22,54,37,61),concrete:(i,t)=>On(i,t,11,36,26,38),beamAlongX:(i,t)=>i>=12&&t>=36&&t<=38,lamps:[[8.5,36.5],[8.5,49.5],[18.5,37.5],[8.5,45.5]],lintels:[[104,82,4.4,0],[60,39,4.4,0]],gardens:[[33,40,12,9],[13,41,13,11]],signs:[["A \u2192","#c23020",66,2.2,48.02,0],["\u2190 B","#c23020",49,2.2,108.02,0],["A \u2192","#c23020",71,2.2,108.02,0],["A","#c23020",71.98,2.6,19,-Math.PI/2,1.6,1.6],["B","#c23020",36.02,2.6,12,Math.PI/2,1.6,1.6],["OASE","#2a6a9a",21.98,2,66,-Math.PI/2,3,1.5],["ZONE 7","#3a7a3a",95.98,2,90,-Math.PI/2,2.6,1.3],["SANDSTURM","#d08a20",53.98,2.4,60,-Math.PI/2,3.6,1.6]],loc(i,t){return t>=53&&i>=22&&i<38?"T-Spawn":t<=13&&i>=21&&i<35?"CT-Spawn":i>=48&&t>=20?"Langer Weg":i>=38&&t>=55?"Weg zum langen Gang":i>=36&&t>=18&&t<26?"Steg":i>=27&&i<32&&t>=32?"Mitte":i>=24&&i<36&&t>=24&&t<32?"Mittelplatz":i>=27&&i<32&&t>=14&&t<24?"CT-Mitte":i>=18&&i<27&&t>=14&&t<17?"B-Tore":t>=36&&t<39&&i>=11&&i<27?"Unterer Tunnel":i<15&&t>=22&&t<30?"Tunnelhalle":i<12&&t>=30?"Oberer Tunnel":t>=54&&i<22?"Tunneleingang":i>=36&&t<20?"A-Zugang":i<22&&t<22?"B-Bereich":""}},jv={id:"altstadt",name:"Altstadt",theme:"mediterran",build(){Jt(24,54,14,8),Jt(38,56,12,4),Jt(47,30,4,30),Jt(42,26,9,4),Jt(42,21,4,5),Jt(40,8,15,13),Jt(28,38,4,16),Jt(22,28,16,10),Jt(34,22,8,6),Jt(28,11,4,17),Jt(24,3,12,8),Jt(36,6,4,4),Jt(19,7,5,3),Jt(5,6,14,12),Jt(12,55,12,4),Jt(8,36,5,23),Jt(5,26,12,10),Jt(8,18,5,8),Jt(16,30,6,3),Jt(50,9,4,4,"p"),Jt(12,26,3,2,"p"),oe([[47,42],[48,42],[50,42]],"D"),oe([[28,18],[31,18]],"D"),oe([[44,12],[45,12],[44,13],[51,16],[52,16],[47,19]],"c"),oe([[45,13],[41,10]],"C"),oe([[9,9],[10,9],[9,10],[15,14],[16,14],[13,7]],"c"),oe([[10,10],[6,15]],"C"),oe([[24,30],[25,30],[36,31]],"c"),oe([[35,33],[23,36]],"C"),oe([[48,48],[44,28]],"c"),oe([[50,35]],"C"),oe([[7,28],[6,33]],"c"),oe([[15,34]],"C"),oe([[26,57],[27,57],[33,60]],"c"),oe([[36,59]],"C"),oe([[25,5]],"c"),oe([[33,8]],"C"),Jt(33,39,12,10,"g"),oe([[32,40],[32,41],[32,42],[32,43],[32,44],[32,45],[32,46],[32,47]],"w"),Jt(14,40,13,11,"g"),oe([[27,41],[27,42],[27,43],[27,44],[27,45],[27,46],[27,47],[27,48]],"w"),oe([[49,57],[37,26],[6,7],[18,16],[24,4],[13,57],[53,20]],"b"),oe([[43,24],[44,24],[11,22],[12,22],[24,9],[35,9]],"S"),Ss(8,38,5,8),Ss(8,48,5,9),Ss(16,30,6,3),Ss(47,44,4,5)},sites:{A:[41,9,53,19,[46,15]],B:[6,7,17,16,[11,12]]},buy:{T:[23,53,38,62],CT:[23,2,36,11]},spawns:{T:[25,55,36,60],CT:[25,4,34,9]},routes:{A:[[[42,57],[48,50],[49,32],[44,27],[43,22]],[[30,48],[30,40],[30,31],[37,24],[43,23]]],B:[[[18,57],[10,50],[10,38],[10,30],[10,20]],[[30,48],[30,40],[26,31],[18,31],[10,29],[10,20]]]},ctHolds:{A:[[[46,10],[43,22]],[[53,12],[43,22]],[[41,17],[36,24]],[[49,18],[43,23]]],B:[[[10,8],[10,19]],[[16,9],[10,19]],[[6,12],[10,20]],[[17,11],[10,19]]],MID:[[[29,13],[30,27]],[[26,9],[29,20]]]},tHolds:{A:[[[42,10],[37,8]],[[47,17],[43,22]],[[53,10],[43,22]],[[40,14],[37,7]]],B:[[[7,8],[20,8]],[[15,10],[20,8]],[[10,14],[10,20]],[[17,13],[21,8]]]},paved:(i,t)=>!On(i,t,8,36,12,58)&&!On(i,t,5,26,16,35),concrete:(i,t)=>On(i,t,5,26,16,35),flag:(i,t)=>On(i,t,40,8,54,20)||On(i,t,22,28,37,37)||On(i,t,24,3,35,10),beamAlongX:(i,t)=>t>=30&&t<=32&&i>=16&&i<=21,lamps:[[10.5,41.5],[10.5,52.5],[18.5,31.5],[49,46.5],[10.5,30.5]],lintels:[[98,85,8.4,0],[60,37,8.4,0]],gardens:[[33,39,12,10],[14,40,13,11]],signs:[["A \u2192","#1d5fa8",93.98,2.2,112,-Math.PI/2],["\u2190 B","#1d5fa8",47.98,2.2,112,-Math.PI/2],["A","#1d5fa8",83.98,2.6,48,-Math.PI/2,1.6,1.6],["B","#1d5fa8",26.02,2.6,40,Math.PI/2,1.6,1.6],["MERCATO","#b8502c",44.02,2.6,66,Math.PI/2,3.4,1.5],["PORTO","#2a6a9a",101.98,2.4,80,-Math.PI/2,3,1.4],["ALTSTADT","#7a4a20",75.98,2.4,64,-Math.PI/2,3.6,1.5]],loc(i,t){return t>=53&&i>=23&&i<38?"T-Spawn (Hafenplatz)":t<=11&&i>=23&&i<36?"CT-Spawn (Rathaus)":i>=46&&t>=30?"Hafengasse":i>=38&&t>=55?"Weg zur Hafengasse":i>=42&&t>=21&&t<30?"Bogen":i>=34&&t>=22&&t<28?"Arkaden":i>=28&&i<32&&t>=38?"Mittelgasse":i>=22&&i<38&&t>=28&&t<38?"Marktplatz":i>=28&&i<32&&t>=11&&t<28?"Rathausgasse":i>=16&&i<22&&t>=30&&t<33?"Durchgang":i<17&&t>=26&&t<36?"Weinkeller":i<13&&t>=36?"Kellergang":t>=54&&i<24?"Kellereingang":i<13&&t>=18&&t<26?"Kirchgasse":i>=36&&t<21?"A-Zugang":i<24&&t<18?"B-Bereich":""}},Jv={oase:Ld,altstadt:jv};function Qv(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var dr=(i,t)=>({x:(i+.5)*2,z:(t+.5)*2}),Ad=(i,t,e,n,s)=>({x0:i*2,z0:t*2,x1:(e+1)*2,z1:(n+1)*2,center:{x:(i+e+1)/2*2,z:(t+n+1)/2*2},plant:dr(s[0],s[1])}),bs=(i,t)=>{for(let e of Object.keys(i))delete i[e];Object.assign(i,t)},Rd=i=>i.map(([t,e])=>dr(t,e));function i0(i){let t=Jv[i]||Ld;ao.fill("#"),el.fill(0),t.build();for(let s=0;s<He;s++)for(let r=0;r<ae;r++){let o=ao[s*ae+r],a=Zv[o];o==="#"&&(a=6+[0,1.5,3,1.5,4.5,0][Math.floor(Qv(Math.floor((r+1)/4),Math.floor((s+2)/5))*6)]),o==="D"&&(a=6),Id[s*ae+r]=a}bs(Bn,t),bs(ji,{A:Ad(...t.sites.A),B:Ad(...t.sites.B)});let e=s=>({x0:s[0]*2,z0:s[1]*2,x1:s[2]*2,z1:s[3]*2});bs(Dd,{T:e(t.buy.T),CT:e(t.buy.CT)}),bs(nl,{T:Cd(...t.spawns.T).filter((s,r)=>r%3===0),CT:Cd(...t.spawns.CT).filter((s,r)=>r%3===0)}),bs(n0,{A:t.routes.A.map(Rd),B:t.routes.B.map(Rd)});let n=s=>Object.fromEntries(Object.entries(s).map(([r,o])=>[r,o.map(([a,l])=>[dr(...a),dr(...l)])]));bs(fr,n(t.ctHolds)),bs(il,n(t.tHolds))}function Ji(i,t){return i>=0&&t>=0&&i<ae&&t<He&&el[t*ae+i]===1}function Ke(i,t){return i<0||t<0||i>=ae||t>=He?"#":ao[t*ae+i]}function Rn(i,t){return i<0||t<0||i>=ae||t>=He?100:Id[t*ae+i]}function lo(i,t){for(let e of["A","B"]){let n=ji[e];if(i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)return e}return null}function s0(i,t,e){let n=Dd[i];return t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1}function Cd(i,t,e,n){let s=[];for(let r=t;r<=n;r++)for(let o=i;o<=e;o++)Ke(o,r)==="."&&s.push(dr(o,r));return s}i0("oase");function $v(i){return i==="c"||i==="C"||i==="D"}function Qi(i,t,e,n,s,r,o){let a=Math.floor(i/2),l=Math.floor(e/2),c=n>0?1:-1,h=r>0?1:-1,d=Math.abs(n),u=Math.abs(r),f=d>1e-9?2/d:1/0,g=u>1e-9?2/u:1/0,x=d>1e-9?(n>0?(a+1)*2-i:i-a*2)/d:1/0,m=u>1e-9?(r>0?(l+1)*2-e:e-l*2)/u:1/0,p=0,M=-1;for(let b=0;b<400;b++){let y=Math.min(x,m,o),C=Rn(a,l),T=t+s*p,S=t+s*y;if(C>0){if(T<C){let E=M===0?[-c,0,0]:M===1?[0,0,-h]:[0,1,0];return oo(i,t,e,n,s,r,p,E,a,l)}if(S<C&&s<0){let E=(C-t)/s;return oo(i,t,e,n,s,r,E,[0,1,0],a,l)}}if(el[l*ae+a]===1&&a>=0&&l>=0&&a<ae&&l<He){let E=An;if(s>0&&T<E&&S>=E)return oo(i,t,e,n,s,r,(E-t)/s,[0,-1,0],a,l,!1,"roof");if(s<0&&T>E+.4&&S<=E+.4)return oo(i,t,e,n,s,r,(E+.4-t)/s,[0,1,0],a,l,!1,"roof")}if(s<0&&S<0){let E=-t/s;if(E>=p-1e-6)return oo(i,t,e,n,s,r,E,[0,1,0],a,l,!0)}if(y>=o)return null;x<m?(p=x,x+=f,a+=c,M=0):(p=m,m+=g,l+=h,M=1)}return null}function oo(i,t,e,n,s,r,o,a,l,c,h=!1,d=null){let u=d==="roof"?"r":h?".":Ke(l,c),f=l<=0||c<=0||l>=ae-1||c>=He-1;return{dist:o,x:i+n*o,y:t+s*o,z:e+r*o,nx:a[0],ny:a[1],nz:a[2],cell:u,pen:!h&&$v(u),sky:f&&t+s*o>6}}function co(i,t){let e=t.x-i.x,n=t.y-i.y,s=t.z-i.z,r=Math.hypot(e,n,s);return r<1e-4?!0:!Qi(i.x,i.y,i.z,e/r,n/r,s/r,r)}function $i(i,t,e){if(t<0)return!0;let n=Math.floor(i/2),s=Math.floor(e/2);return Ji(n,s)&&t>=An&&t<=An+.4?!0:Rn(n,s)>t}function Ki(i,t){return Rn(i,t)<=.55&&Ke(i,t)!=="g"}function Ud(i,t,e,n){let s=Math.floor(i/2),r=Math.floor(t/2),o=Math.floor(e/2),a=Math.floor(n/2);Ki(s,r)||([s,r]=Pd(s,r)),Ki(o,a)||([o,a]=Pd(o,a));let l=ae*He,c=new Float32Array(l).fill(1/0),h=new Int32Array(l).fill(-1),d=new Uint8Array(l),u=[],f=(T,S)=>{u.push([S,T]);let E=u.length-1;for(;E>0;){let v=E-1>>1;if(u[v][0]<=u[E][0])break;[u[v],u[E]]=[u[E],u[v]],E=v}},g=()=>{let T=u[0],S=u.pop();if(u.length){u[0]=S;let E=0;for(;;){let v=2*E+1,_=v+1,w=E;if(v<u.length&&u[v][0]<u[w][0]&&(w=v),_<u.length&&u[_][0]<u[w][0]&&(w=_),w===E)break;[u[w],u[E]]=[u[E],u[w]],E=w}}return T[1]},x=(T,S)=>{let E=Math.abs(T-o),v=Math.abs(S-a);return Math.max(E,v)+.414*Math.min(E,v)},m=r*ae+s,p=a*ae+o;c[m]=0,f(m,x(s,r));let M=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],b=!1;for(;u.length;){let T=g();if(d[T])continue;if(d[T]=1,T===p){b=!0;break}let S=T%ae,E=T/ae|0;for(let[v,_,w]of M){let L=S+v,I=E+_;if(!Ki(L,I)||v&&_&&(!Ki(S+v,E)||!Ki(S,E+_)))continue;let U=I*ae+L,z=c[T]+w+ty(L,I);z<c[U]&&(c[U]=z,h[U]=T,f(U,z+x(L,I)))}}if(!b)return null;let y=[];for(let T=p;T!==-1;T=h[T])y.push(T);y.reverse();let C=y.map(T=>dr(T%ae,T/ae|0));return C.length&&(C[C.length-1]={x:e,z:n}),ny({x:i,z:t},C)}function ty(i,t){let e=0;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++)Ki(i+s,t+n)||(e+=.15);return e}function Pd(i,t){for(let e=1;e<6;e++)for(let n=-e;n<=e;n++)for(let s=-e;s<=e;s++)if(Ki(i+s,t+n))return[i+s,t+n];return[i,t]}function ey(i,t,e=.4+.05){let n=t.x-i.x,s=t.z-i.z,r=Math.hypot(n,s);if(r<.01)return!0;let o=-s/r,a=n/r,l=Math.ceil(r/.4);for(let c=0;c<=l;c++){let h=c/l,d=i.x+n*h,u=i.z+s*h;for(let f of[-e,0,e])if(!Ki(Math.floor((d+o*f)/2),Math.floor((u+a*f)/2)))return!1}return!0}function ny(i,t){let e=[],n=i,s=0;for(;s<t.length;){let r=t.length-1;for(;r>s&&!ey(n,t[r]);)r--;e.push(t[r]),n=t[r],s=r+1}return e}var iy={auto:!1,pellets:1,airInacc:.25,sprayInacc:.003,sprayCap:10,penetrate:0,range:.85,draw:.75,zoom:null,silencer:!1,burst:!1,team:null,reward:300},Ee=i=>({...iy,...i}),je={knife:Ee({id:"knife",name:"Messer",type:"knife",slot:"knife",price:0,speed:250,draw:.6}),glock:Ee({id:"glock",name:"Glock-18",type:"pistol",slot:"secondary",price:400,dmg:25,pen:.47,cycle:.15,mag:20,reserve:120,reload:2.2,speed:250,spread:.011,moveInacc:.03,sprayInacc:.007,sprayCap:6,recoil:[1.4,.2,5,.3,1.5],range:.75,burst:!0,snd:{f:2600,d:.12,t:150,v:.65},model:"pistol"}),usp:Ee({id:"usp",name:"USP .45",type:"pistol",slot:"secondary",price:500,dmg:34,pen:.5,cycle:.15,mag:12,reserve:100,reload:2.7,speed:250,spread:.009,moveInacc:.03,sprayInacc:.008,sprayCap:6,recoil:[1.8,.2,6,.3,1.5],range:.79,silencer:!0,snd:{f:2200,d:.14,t:120,v:.75},model:"pistol"}),p228:Ee({id:"p228",name:"P228",type:"pistol",slot:"secondary",price:600,dmg:32,pen:.62,cycle:.15,mag:13,reserve:52,reload:2.7,speed:250,spread:.01,moveInacc:.03,sprayInacc:.008,sprayCap:6,recoil:[1.7,.2,6,.3,1.5],range:.8,snd:{f:2500,d:.13,t:130,v:.7},model:"pistol"}),deagle:Ee({id:"deagle",name:"Desert Eagle",type:"pistol",slot:"secondary",price:650,dmg:54,pen:.93,cycle:.225,mag:7,reserve:35,reload:2.2,speed:250,spread:.008,moveInacc:.05,sprayInacc:.015,sprayCap:4,recoil:[3.8,.4,9,.6,2],range:.81,penetrate:1,snd:{f:1500,d:.3,t:80,v:1},model:"deagle"}),elite:Ee({id:"elite",name:"Dual Berettas",type:"pistol",slot:"secondary",team:"T",price:800,dmg:36,pen:.57,cycle:.12,mag:30,reserve:120,reload:4.5,speed:250,spread:.012,moveInacc:.035,sprayInacc:.007,sprayCap:6,recoil:[1.5,.2,6,.4,2],range:.75,snd:{f:2400,d:.13,t:140,v:.7},model:"elite"}),fiveseven:Ee({id:"fiveseven",name:"Five-SeveN",type:"pistol",slot:"secondary",team:"CT",price:750,dmg:25,pen:.75,cycle:.15,mag:20,reserve:100,reload:2.7,speed:250,spread:.009,moveInacc:.03,sprayInacc:.006,sprayCap:6,recoil:[1.3,.2,5,.3,1.5],range:.885,snd:{f:3e3,d:.12,t:160,v:.65},model:"pistol"}),m3:Ee({id:"m3",name:"M3 Super 90",type:"shotgun",slot:"primary",price:1700,dmg:20,pellets:9,pen:.5,cycle:.88,mag:8,reserve:32,reload:.5,shellReload:!0,speed:220,spread:.065,moveInacc:.01,sprayInacc:0,recoil:[5,0,9,.5,1],range:.7,reward:900,snd:{f:1200,d:.4,t:60,v:1},model:"shotgun"}),xm1014:Ee({id:"xm1014",name:"XM1014",type:"shotgun",slot:"primary",price:3e3,dmg:20,pellets:6,pen:.5,cycle:.25,auto:!0,mag:7,reserve:32,reload:.45,shellReload:!0,speed:240,spread:.07,moveInacc:.01,sprayInacc:0,recoil:[3.5,.3,9,.5,1.5],range:.7,reward:900,snd:{f:1300,d:.35,t:65,v:1},model:"autoshotgun"}),mac10:Ee({id:"mac10",name:"MAC-10",type:"smg",slot:"primary",team:"T",price:1400,dmg:29,pen:.47,cycle:.07,auto:!0,mag:30,reserve:100,reload:3.2,speed:250,spread:.012,moveInacc:.03,sprayInacc:.0035,sprayCap:12,recoil:[.9,.12,6,.6,3],range:.82,reward:600,snd:{f:2800,d:.1,t:140,v:.6},model:"mac10"}),tmp:Ee({id:"tmp",name:"TMP",type:"smg",slot:"primary",team:"CT",price:1250,dmg:20,pen:.6,cycle:.07,auto:!0,mag:30,reserve:120,reload:2.1,speed:250,spread:.01,moveInacc:.025,sprayInacc:.003,sprayCap:12,recoil:[.7,.1,5,.4,2.5],range:.85,reward:600,alwaysSilenced:!0,snd:{f:3e3,d:.08,t:0,v:.35},model:"tmp"}),mp5:Ee({id:"mp5",name:"MP5 Navy",type:"smg",slot:"primary",price:1500,dmg:26,pen:.5,cycle:.08,auto:!0,mag:30,reserve:120,reload:2.6,speed:250,spread:.008,moveInacc:.025,sprayInacc:.0028,sprayCap:12,recoil:[.7,.1,5,.4,2.5],range:.84,reward:600,snd:{f:2900,d:.1,t:140,v:.6},model:"mp5"}),ump45:Ee({id:"ump45",name:"UMP45",type:"smg",slot:"primary",price:1700,dmg:30,pen:.55,cycle:.105,auto:!0,mag:25,reserve:100,reload:3.5,speed:250,spread:.009,moveInacc:.025,sprayInacc:.003,sprayCap:12,recoil:[.9,.12,6,.4,2.5],range:.82,reward:600,snd:{f:2400,d:.12,t:120,v:.65},model:"ump"}),p90:Ee({id:"p90",name:"P90",type:"smg",slot:"primary",price:2350,dmg:26,pen:.65,cycle:.066,auto:!0,mag:50,reserve:100,reload:3.4,speed:245,spread:.01,moveInacc:.025,sprayInacc:.0025,sprayCap:14,recoil:[.7,.09,5.5,.5,3],range:.885,reward:300,snd:{f:3100,d:.1,t:150,v:.6},model:"p90"}),galil:Ee({id:"galil",name:"Galil",type:"rifle",slot:"primary",team:"T",price:2e3,dmg:30,pen:.77,cycle:.0875,auto:!0,mag:35,reserve:90,reload:2.45,speed:240,spread:.005,moveInacc:.07,sprayInacc:.0032,sprayCap:12,recoil:[1,.13,7,.6,3],range:.98,penetrate:1,snd:{f:2e3,d:.18,t:100,v:.85},model:"galil"}),famas:Ee({id:"famas",name:"FAMAS",type:"rifle",slot:"primary",team:"CT",price:2250,dmg:30,pen:.7,cycle:.0825,auto:!0,mag:25,reserve:90,reload:3.3,speed:240,spread:.005,moveInacc:.07,sprayInacc:.0032,sprayCap:12,recoil:[1,.13,7,.5,3],range:.96,burst:!0,penetrate:1,snd:{f:2200,d:.16,t:110,v:.8},model:"famas"}),ak47:Ee({id:"ak47",name:"AK-47",type:"rifle",slot:"primary",team:"T",price:2500,dmg:36,pen:.775,cycle:.0955,auto:!0,mag:30,reserve:90,reload:2.45,speed:221,spread:.0035,moveInacc:.09,sprayInacc:.004,sprayCap:12,recoil:[1.3,.17,9,.8,4],range:.98,penetrate:1,snd:{f:1800,d:.22,t:90,v:.95},model:"ak"}),m4a1:Ee({id:"m4a1",name:"M4A1",type:"rifle",slot:"primary",team:"CT",price:3100,dmg:33,pen:.7,cycle:.09,auto:!0,mag:30,reserve:90,reload:3.05,speed:230,spread:.003,moveInacc:.08,sprayInacc:.0034,sprayCap:12,recoil:[1.05,.14,7.5,.6,3],range:.97,silencer:!0,penetrate:1,snd:{f:2300,d:.18,t:110,v:.85},model:"m4"}),sg552:Ee({id:"sg552",name:"SG 552",type:"rifle",slot:"primary",team:"T",price:3500,dmg:33,pen:.7,cycle:.0825,auto:!0,mag:30,reserve:90,reload:3,speed:235,spread:.003,moveInacc:.08,sprayInacc:.0035,sprayCap:12,recoil:[1,.14,8,.6,3],range:.955,zoom:[55],zoomSpeed:200,penetrate:1,snd:{f:2100,d:.18,t:100,v:.85},model:"sg552"}),aug:Ee({id:"aug",name:"AUG",type:"rifle",slot:"primary",team:"CT",price:3500,dmg:32,pen:.7,cycle:.09,auto:!0,mag:30,reserve:90,reload:3.3,speed:221,spread:.003,moveInacc:.08,sprayInacc:.0033,sprayCap:12,recoil:[.95,.13,7.5,.5,3],range:.96,zoom:[55],zoomSpeed:200,penetrate:1,snd:{f:2200,d:.18,t:100,v:.85},model:"aug"}),scout:Ee({id:"scout",name:"Scout",type:"sniper",slot:"primary",price:2750,dmg:75,pen:.85,cycle:1.25,bolt:!0,mag:10,reserve:90,reload:2,speed:260,zoomSpeed:220,spread:.0015,noScope:.035,moveInacc:.06,sprayInacc:0,recoil:[3,0,6,.3,1],range:.98,zoom:[40,15],penetrate:1,snd:{f:1900,d:.3,t:85,v:.95},model:"scout"}),awp:Ee({id:"awp",name:"AWP",type:"sniper",slot:"primary",price:4750,dmg:115,pen:.97,cycle:1.45,bolt:!0,mag:10,reserve:30,reload:2.9,speed:210,zoomSpeed:150,spread:.001,noScope:.08,moveInacc:.2,sprayInacc:0,recoil:[5,0,8,.3,1],range:.99,zoom:[40,10],penetrate:2,reward:100,draw:1.1,snd:{f:1100,d:.55,t:55,v:1.2},model:"awp"}),g3sg1:Ee({id:"g3sg1",name:"G3SG1",type:"sniper",slot:"primary",team:"T",price:5e3,dmg:80,pen:.82,cycle:.25,mag:20,reserve:90,reload:3.5,speed:210,zoomSpeed:150,spread:.002,noScope:.06,moveInacc:.12,sprayInacc:.01,sprayCap:4,recoil:[2.5,.3,8,.4,1.5],range:.98,zoom:[40,15],penetrate:1,snd:{f:1600,d:.3,t:75,v:1},model:"g3"}),sg550:Ee({id:"sg550",name:"SG 550",type:"sniper",slot:"primary",team:"CT",price:4200,dmg:70,pen:.72,cycle:.25,mag:30,reserve:90,reload:3.35,speed:210,zoomSpeed:150,spread:.002,noScope:.06,moveInacc:.12,sprayInacc:.01,sprayCap:4,recoil:[2.2,.3,8,.4,1.5],range:.98,zoom:[40,15],penetrate:1,snd:{f:1700,d:.3,t:80,v:1},model:"sg550"}),m249:Ee({id:"m249",name:"M249",type:"mg",slot:"primary",price:5750,dmg:32,pen:.8,cycle:.08,auto:!0,mag:100,reserve:200,reload:4.7,speed:220,spread:.006,moveInacc:.1,sprayInacc:.0035,sprayCap:14,draw:1,recoil:[1,.13,8,.8,4],range:.97,penetrate:1,snd:{f:1900,d:.2,t:90,v:.95},model:"m249"}),he:Ee({id:"he",name:"HE-Granate",type:"grenade",slot:"he",price:300,speed:250,max:1}),flash:Ee({id:"flash",name:"Blendgranate",type:"grenade",slot:"flash",price:200,speed:250,max:2}),smoke:Ee({id:"smoke",name:"Rauchgranate",type:"grenade",slot:"smoke",price:300,speed:250,max:1}),c4:Ee({id:"c4",name:"C4-Sprengsatz",type:"c4",slot:"c4",price:0,speed:250})},pr={vest:{id:"vest",name:"Kevlar-Weste",price:650},vesthelm:{id:"vesthelm",name:"Kevlar + Helm",price:1e3},kit:{id:"kit",name:"Entsch\xE4rfungsset",price:200,team:"CT"}},mr=[{name:"Pistolen",items:["glock","usp","p228","deagle","elite","fiveseven"]},{name:"Schrotflinten",items:["m3","xm1014"]},{name:"Maschinenpistolen",items:["mac10","tmp","mp5","ump45","p90"]},{name:"Gewehre",items:["galil","famas","ak47","m4a1","sg552","aug","scout","awp","g3sg1","sg550"]},{name:"Maschinengewehr",items:["m249"]},{name:"Prim\xE4rmunition",action:"ammo1"},{name:"Sekund\xE4rmunition",action:"ammo2"},{name:"Ausr\xFCstung",items:["vest","vesthelm","flash","he","smoke","kit"]}];function Nd(i){return je[i]||pr[i]}function sl(i){let t=je[i];return{id:i,def:t,mag:t.mag,reserve:t.reserve,silenced:!1,burstMode:!1}}var vt=null,ts=null,r0=null,Ai={x:0,y:0,z:0,yaw:0},zd=.6;function sy(){if(vt)return!0;try{vt=new(window.AudioContext||window.webkitAudioContext)}catch{return!1}ts=vt.createGain(),ts.gain.value=zd;let i=vt.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,ts.connect(i),i.connect(vt.destination),r0=vt.createBuffer(1,vt.sampleRate*2,vt.sampleRate);let t=r0.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return!0}function ry(i,t=8){if(!i)return{gain:1,pan:0};let e=i.x-Ai.x,n=(i.y||0)-Ai.y,s=i.z-Ai.z,r=Math.hypot(e,n,s),o=1/(1+Math.pow(r/t,1.4));if(r<.5)return{gain:o,pan:0};let a=Math.cos(Ai.yaw),l=-Math.sin(Ai.yaw),c=Math.max(-1,Math.min(1,(e*a+s*l)/Math.hypot(e,s||1e-6)*.8));return{gain:o,pan:c,d:r}}function Ue(i,t,e){let n=ry(i,t),s=vt.createGain();if(s.gain.value=n.gain*e,vt.createStereoPanner){let r=vt.createStereoPanner();r.pan.value=n.pan||0,s.connect(r),r.connect(ts)}else s.connect(ts);return{node:s,gain:n.gain}}function qe(i,t,e,n,s,r=.7,o=.002,a=1,l=null){let c=vt.createBufferSource();c.buffer=r0,c.playbackRate.value=.8+Math.random()*.4;let h=vt.createBiquadFilter();h.type=n,h.frequency.value=s,h.Q.value=r,l&&h.frequency.exponentialRampToValueAtTime(l,t+e);let d=vt.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(a,t+o),d.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(h),h.connect(d),d.connect(i),c.start(t,Math.random()*1.5),c.stop(t+e+.05)}function Ye(i,t,e,n,s="sine",r=.5,o=null,a=.003){let l=vt.createOscillator();l.type=s,l.frequency.setValueAtTime(n,t),o&&l.frequency.exponentialRampToValueAtTime(o,t+e);let c=vt.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+a),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(i),l.start(t),l.stop(t+e+.05)}var $t={init(){sy(),vt&&vt.state==="suspended"&&vt.resume()},setVolume(i){zd=i,ts&&(ts.gain.value=i)},setListener(i,t,e,n){Ai.x=i,Ai.y=t,Ai.z=e,Ai.yaw=n},shot(i,t,e=!1){if(!vt)return;let n=vt.currentTime;if(e){let o=Ue(t,5,.5);if(o.gain<.01)return;qe(o.node,n,.09,"bandpass",2500,1.2,.002,.8),qe(o.node,n,.05,"highpass",5e3,.7,.001,.3);return}let s=Ue(t,9,i.v);if(s.gain<.005)return;let r=Math.max(.25,s.gain);qe(s.node,n,i.d,"lowpass",i.f*(.5+r*.5),.8,.001,1),qe(s.node,n,i.d*.4,"highpass",3e3,.5,.001,.35*r),i.t&&Ye(s.node,n,.12,i.t*1.8,"sine",.9,i.t*.5,.001)},click(i){if(!vt)return;let t=Ue(i,3,.5);Ye(t.node,vt.currentTime,.03,1800,"square",.3)},reload(i,t){if(!vt)return;let e=Ue(i,4,.5),n=vt.currentTime;Ye(e.node,n+.15,.04,900,"square",.25),qe(e.node,n+.2,.06,"bandpass",1500,2,.002,.5),Ye(e.node,n+Math.max(.4,t-.35),.05,1200,"square",.3),qe(e.node,n+Math.max(.45,t-.3),.07,"bandpass",2200,2,.002,.6)},shell(i){if(!vt)return;let t=Ue(i,3,.4),e=vt.currentTime;Ye(t.node,e,.04,700,"square",.2),qe(t.node,e+.05,.05,"bandpass",1800,2,.002,.4)},draw(i){if(!vt)return;let t=Ue(i,3,.35);qe(t.node,vt.currentTime,.12,"bandpass",1200,1.5,.01,.6,3e3)},zoom(){if(!vt)return;let i=Ue(null,1,.3);Ye(i.node,vt.currentTime,.03,2400,"square",.2)},step(i,t){if(!vt)return;let e=Ue(i,t?2:4,t?.25:.55);e.gain<.02||(qe(e.node,vt.currentTime,.07,"lowpass",500+Math.random()*300,1,.004,.9),qe(e.node,vt.currentTime,.04,"highpass",4e3,.7,.002,.15))},land(i){if(!vt)return;let t=Ue(i,3,.5);qe(t.node,vt.currentTime,.12,"lowpass",350,1,.003,1)},hit(i,t,e){if(!vt)return;let n=Ue(i,6,.8),s=vt.currentTime;qe(n.node,s,.08,"lowpass",900,1,.002,.9),t&&(e&&Ye(n.node,s,.25,3200,"triangle",.5,2600),qe(n.node,s,.1,"bandpass",1800,3,.002,.8))},ricochet(i){if(!vt||Math.random()>.35)return;let t=Ue(i,4,.25);t.gain<.05||Ye(t.node,vt.currentTime,.18,2e3+Math.random()*2500,"sine",.25,900+Math.random()*500)},impact(i){if(!vt)return;let t=Ue(i,3,.35);t.gain<.05||qe(t.node,vt.currentTime,.05,"bandpass",1200+Math.random()*1500,1.5,.001,.8)},knife(i,t){if(!vt)return;let e=Ue(i,4,.5),n=vt.currentTime;qe(e.node,n,.18,"bandpass",900,2,.03,.6,4e3),t&&Ye(e.node,n+.05,.15,2600,"triangle",.35,1800)},bounce(i){if(!vt)return;let t=Ue(i,4,.5);Ye(t.node,vt.currentTime,.06,800+Math.random()*300,"triangle",.4)},pin(i){if(!vt)return;let t=Ue(i,3,.4);Ye(t.node,vt.currentTime,.05,2200,"square",.15),qe(t.node,vt.currentTime+.05,.08,"highpass",3e3,1,.002,.3)},explosion(i,t=!1){if(!vt)return;let e=Ue(i,t?40:18,t?1.6:1.2),n=vt.currentTime;qe(e.node,n,t?3:1.6,"lowpass",t?500:800,.7,.005,1,80),qe(e.node,n,.3,"highpass",1500,.5,.002,.5),Ye(e.node,n,t?1.5:.8,70,"sine",1,25,.005)},flashbang(i){if(!vt)return;let t=Ue(i,15,1.2),e=vt.currentTime;qe(t.node,e,.5,"highpass",800,.6,.001,1),Ye(t.node,e,.3,120,"sine",.8,40)},ringing(i){if(!vt)return;let t=vt.createGain();t.gain.value=.25*i,t.connect(ts),Ye(t,vt.currentTime,1+3*i,3400,"sine",.5,3300,.05)},smoke(i){if(!vt)return;let t=Ue(i,8,.6);qe(t.node,vt.currentTime,2.5,"highpass",2500,.6,.05,.5)},beep(i,t=!1){if(!vt)return;let e=Ue(i,10,.6);Ye(e.node,vt.currentTime,.09,t?2600:2e3,"square",.25)},keypad(i,t){if(!vt)return;let e=Ue(i,4,.5);Ye(e.node,vt.currentTime,.08,900+t%5*180,"square",.2)},defuseTick(i){if(!vt)return;let t=Ue(i,4,.5);qe(t.node,vt.currentTime,.04,"bandpass",3e3,3,.002,.5)},pickup(i){if(!vt)return;let t=Ue(i,3,.4);Ye(t.node,vt.currentTime,.05,1400,"square",.15),Ye(t.node,vt.currentTime+.06,.05,1e3,"square",.15)},buy(){if(!vt)return;let i=Ue(null,1,.3);Ye(i.node,vt.currentTime,.06,1500,"square",.2)},denied(){if(!vt)return;let i=Ue(null,1,.3);Ye(i.node,vt.currentTime,.15,220,"square",.25)},jingle(i){if(!vt)return;let t=Ue(null,1,.3),e=vt.currentTime;(i?[523,659,784,1046]:[392,349,311,262]).forEach((s,r)=>Ye(t.node,e+r*.12,.35,s,"triangle",.35))},radio(){if(!vt)return;let i=Ue(null,1,.25),t=vt.currentTime;qe(i.node,t,.15,"bandpass",2e3,4,.005,.5),Ye(i.node,t+.15,.1,1300,"square",.15)}};var ho=Math.PI/180,gy=1,uo=class{constructor(t,e,n,s){this.id=gy++,this.game=t,this.name=e,this.team=n,this.isBot=s,this.pos=new A,this.vel=new A,this.yaw=0,this.pitch=0,this.punchP=0,this.punchY=0,this.sideDir=1,this.crouchAmt=0,this.onGround=!0,this.input={f:0,s:0,jump:!1,crouch:!1,walk:!1,fire:!1,alt:!1,use:!1,reload:!1},this.hp=100,this.armor=0,this.helmet=!1,this.money=800,this.kills=0,this.deaths=0,this.alive=!0,this.primary=null,this.secondary=null,this.nades={he:0,flash:0,smoke:0},this.hasBomb=!1,this.hasKit=!1,this.cur="knife",this.last="knife",this.nextFire=0,this.reloadEnd=0,this.switchEnd=0,this.spray=0,this.lastShot=-10,this.zoom=0,this.rezoomAt=0,this.rezoomLevel=0,this.burstLeft=0,this.burstNext=0,this.fireLatch=!1,this.altLatch=!1,this.jumpLatch=!1,this.blindUntil=0,this.blindStrength=0,this.stepAcc=0,this.deathTime=0,this.deathDir=1,this.planting=0,this.defusing=0,this.throwAt=0,this.pendingThrow=null,this.frozen=!1,this.lastHurt=-10,this.hurtFrom=null,this.model=null}height(){return 1.83-(1.83-1.17)*this.crouchAmt}eyeH(){return 1.64-(1.64-.98)*this.crouchAmt}eye(t=new A){return t.set(this.pos.x,this.pos.y+this.eyeH(),this.pos.z)}viewDir(t=new A,e=!0){let n=this.yaw+(e?this.punchY:0),s=this.pitch+(e?this.punchP:0);return t.set(-Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s))}curGun(){return this.cur==="primary"?this.primary:this.cur==="secondary"?this.secondary:null}curDef(){let t=this.curGun();return t?t.def:je[this.cur]||je.knife}curId(){let t=this.curGun();return t?t.id:je[this.cur]?this.cur:"knife"}hasSlot(t){return t==="primary"?!!this.primary:t==="secondary"?!!this.secondary:t==="knife"?!0:t==="c4"?this.hasBomb:this.nades[t]>0}speedMax(){let t=this.curDef();return(this.zoom&&t.zoomSpeed?t.zoomSpeed:t.speed||250)*.0254}resetLoadout(){this.primary=null,this.secondary=sl(this.team==="T"?"glock":"usp"),this.nades={he:0,flash:0,smoke:0},this.armor=0,this.helmet=!1,this.hasKit=!1,this.hasBomb=!1,this.cur="secondary",this.last="knife"}giveGun(t){let e=sl(t);return e.def.slot==="primary"?this.primary=e:this.secondary=e,this.select(e.def.slot,!0),e}select(t,e=!1){if(!this.alive||!this.hasSlot(t)||this.cur===t&&!e||this.planting||this.defusing)return;this.cur!==t&&(this.last=this.cur),this.cur=t;let n=this.curDef();this.switchEnd=this.game.now+(n.draw||.6),this.reloadEnd=0,this.zoom=0,this.rezoomAt=0,this.burstLeft=0,this.spray=0,this.pendingThrow=null,(!this.isBot||this.game.isNear(this.pos,10))&&$t.draw(this.isBot?this.pos:null),this.isBot||this.game.onPlayerWeaponChanged()}bestSlot(){return this.primary?"primary":this.secondary?"secondary":"knife"}cycleNade(){let t=["he","flash","smoke"],e=t.indexOf(this.cur);for(let n=1;n<=3;n++){let s=t[(e+n+3)%3];if(this.nades[s]>0){this.select(s);return}}}update(t){let e=this.game.now;if(!this.alive){this.vel.set(0,0,0);return}this.hasSlot(this.cur)||this.select(this.bestSlot(),!0),this.updateMovement(t),this.updateWeapon(e,t)}updateMovement(t){let e=this.input,n=this.frozen||this.planting>0||this.defusing>0,s=e.crouch?1:0;this.crouchAmt+=Math.sign(s-this.crouchAmt)*Math.min(Math.abs(s-this.crouchAmt),t/.18);let r=-Math.sin(this.yaw),o=-Math.cos(this.yaw),a=Math.cos(this.yaw),l=-Math.sin(this.yaw),c=r*e.f+a*e.s,h=o*e.f+l*e.s,d=Math.hypot(c,h),u=0;if(d>.001&&!n&&(c/=d,h/=d,u=this.speedMax(),this.crouchAmt>.5?u*=.34:e.walk&&(u*=.52)),this.onGround){let m=Math.hypot(this.vel.x,this.vel.z);if(m>1e-4){let p=Math.max(m,2.54),M=Math.max(0,m-p*4*t)/m;this.vel.x*=M,this.vel.z*=M}if(this.accelerate(c,h,u,5,t),e.jump&&!this.jumpLatch&&!n&&this.crouchAmt<.9){this.vel.y=6.8072,this.onGround=!1,this.jumpLatch=!0;let p=Math.hypot(this.vel.x,this.vel.z),M=this.speedMax()*1.1;p>M&&(this.vel.x*=M/p,this.vel.z*=M/p)}}else if(u>0){let m=this.vel.x*c+this.vel.z*h,p=Math.min(u,.762)-m;if(p>0){let M=Math.min(10*t*u,p);this.vel.x+=M*c,this.vel.z+=M*h}}e.jump||(this.jumpLatch=!1);let f=Math.max(1,Math.ceil(Math.hypot(this.vel.x,this.vel.z)*t/.15)),g=t/f;for(let m=0;m<f;m++)this.moveAxis(this.vel.x*g,0),this.moveAxis(0,this.vel.z*g);this.moveVertical(t);let x=Math.hypot(this.vel.x,this.vel.z);this.onGround&&x>150*.0254&&!e.walk&&this.crouchAmt<.5&&(this.stepAcc+=x*t,this.stepAcc>1.9&&(this.stepAcc=0,this.isBot?(this.game.isNear(this.pos,30)&&$t.step(this.pos,!1),this.game.emitNoise(this,12)):($t.step(null,!0),this.game.emitNoise(this,12))))}accelerate(t,e,n,s,r){if(n<=0)return;let o=this.vel.x*t+this.vel.z*e,a=n-o;if(a<=0)return;let l=Math.min(s*r*n,a);this.vel.x+=l*t,this.vel.z+=l*e}blocked(t,e,n){let s=.4,r=this.onGround?.55:.05,o=Math.floor((t-s)/2),a=Math.floor((t+s)/2),l=Math.floor((e-s)/2),c=Math.floor((e+s)/2);for(let h=l;h<=c;h++)for(let d=o;d<=a;d++)if(Rn(d,h)>n+r)return!0;return!1}groundH(t,e,n){let s=.4-.02,r=Math.floor((t-s)/2),o=Math.floor((t+s)/2),a=Math.floor((e-s)/2),l=Math.floor((e+s)/2),c=0;for(let h=a;h<=l;h++)for(let d=r;d<=o;d++){let u=Rn(d,h);u<=n+.55+.01&&u>c&&(c=u)}return c}moveAxis(t,e){if(!t&&!e)return;let n=.4,s=this.pos.x+t,r=this.pos.z+e;if(!this.blocked(s,r,this.pos.y)){this.pos.x=s,this.pos.z=r;return}if(t){let o=t>0?Math.floor((s+n)/2)*2-n-1e-4:Math.ceil((s-n)/2)*2+n+1e-4,a=t>0?Math.max(this.pos.x,Math.min(s,o)):Math.min(this.pos.x,Math.max(s,o));this.blocked(a,this.pos.z,this.pos.y)||(this.pos.x=a),this.vel.x=0}else{let o=e>0?Math.floor((r+n)/2)*2-n-1e-4:Math.ceil((r-n)/2)*2+n+1e-4,a=e>0?Math.max(this.pos.z,Math.min(r,o)):Math.min(this.pos.z,Math.max(r,o));this.blocked(this.pos.x,a,this.pos.y)||(this.pos.z=a),this.vel.z=0}}moveVertical(t){let e=this.groundH(this.pos.x,this.pos.z,this.pos.y);if(this.onGround&&(e>this.pos.y?this.pos.y=e:e<this.pos.y-.02?(this.onGround=!1,this.vel.y=0):this.pos.y=e),!this.onGround){this.vel.y-=20.32*t,this.pos.y+=this.vel.y*t;let n=this.groundH(this.pos.x,this.pos.z,Math.max(this.pos.y,e-.55));this.pos.y<=n&&this.vel.y<=0&&(this.vel.y<-4&&(this.isBot?this.game.isNear(this.pos,15)&&$t.land(this.pos):$t.land(null)),this.pos.y=n,this.vel.y=0,this.onGround=!0)}}spreadNow(){let t=this.curDef(),e=Math.hypot(this.vel.x,this.vel.z),n=Math.min(1,e/(t.speed*.0254||6)),s=t.spread||0;return t.type==="sniper"?(this.zoom||(s+=t.noScope),s+=t.moveInacc*Math.min(1,n*1.5)):s+=t.moveInacc*(n>.35?n:n*.3),this.onGround||(s+=t.airInacc),this.crouchAmt>.5&&this.onGround&&(s*=.75),s+=Math.min(this.spray,t.sprayCap)*t.sprayInacc,this.cur==="secondary"&&this.secondary&&this.secondary.silenced&&(s*=.85),this.cur==="primary"&&this.primary&&this.primary.silenced&&(s*=.9),s}updateWeapon(t,e){let n=this.input,s=this.curDef(),r=this.curGun();if(t-this.lastShot>(s.cycle||.1)*1.2){let a=Math.min(1,e*9);this.punchP-=this.punchP*a,this.punchY-=this.punchY*a,this.spray=Math.max(0,this.spray-e*(s.type==="pistol"?14:22))}if(this.reloadEnd&&t>=this.reloadEnd&&r)if(s.shellReload)r.reserve>0&&r.mag<s.mag&&(r.mag++,r.reserve--,(!this.isBot||this.game.isNear(this.pos,10))&&$t.shell(this.isBot?this.pos:null)),r.reserve>0&&r.mag<s.mag&&!n.fire?this.reloadEnd=t+s.reload:this.reloadEnd=0;else{let a=Math.min(s.mag-r.mag,r.reserve);r.mag+=a,r.reserve-=a,this.reloadEnd=0}if(this.rezoomAt&&t>=this.rezoomAt&&(this.zoom=this.rezoomLevel,this.rezoomAt=0),this.pendingThrow&&t>=this.pendingThrow.at){let a=this.pendingThrow;if(this.pendingThrow=null,this.game.throwGrenade(this,a.type,a.strong),this.nades[a.type]--,this.nades[a.type]<=0){let l=["he","flash","smoke"].find(c=>this.nades[c]>0);l?this.select(l,!0):this.select(this.hasSlot(this.last)&&!["he","flash","smoke"].includes(this.last)?this.last:this.bestSlot(),!0)}}if(this.burstLeft>0&&t>=this.burstNext&&r&&r.mag>0&&(this.burstLeft--,this.burstNext=t+.055,this.shootGun(t,r,s,!0)),n.reload&&(this.startReload(),n.reload=!1),t<this.switchEnd){this.fireLatch=n.fire,this.altLatch=n.alt;return}if(n.alt&&!this.altLatch&&this.secondaryAction(t,s,r),this.altLatch=n.alt,s.type==="c4"){this.fireLatch=n.fire;return}if(n.fire){if(s.type==="knife")t>=this.nextFire&&this.knifeAttack(t,!1);else if(s.type==="grenade")!this.fireLatch&&!this.pendingThrow&&this.startThrow(t,!0);else if(r){let a=!this.fireLatch;s.shellReload&&this.reloadEnd&&r.mag>0&&(this.reloadEnd=0),t>=this.nextFire&&!this.reloadEnd&&(s.auto||a)&&(r.mag<=0?(a&&($t.click(this.isBot?this.pos:null),this.nextFire=t+.25),r.reserve>0&&this.startReload()):r.burstMode&&s.burst?(this.burstLeft=2,this.burstNext=t+.055,this.shootGun(t,r,s,!1),this.nextFire=t+(s.id==="glock"?.5:.45)):this.shootGun(t,r,s,!1))}}this.fireLatch=n.fire,r&&r.mag===0&&r.reserve>0&&!this.reloadEnd&&t>=this.nextFire&&this.startReload()}secondaryAction(t,e,n){if(e.type==="knife"){t>=this.nextFire&&this.knifeAttack(t,!0);return}if(e.type==="grenade"){this.pendingThrow||this.startThrow(t,!1);return}n&&(e.zoom?(this.zoom=(this.zoom+1)%(e.zoom.length+1),this.rezoomAt=0,this.isBot||$t.zoom(),this.nextFire=Math.max(this.nextFire,t+.15)):e.silencer?(n.silenced=!n.silenced,this.switchEnd=t+2,this.reloadEnd=0,this.isBot||this.game.onPlayerWeaponChanged(n.silenced?"Schalld\xE4mpfer aufgesetzt":"Schalld\xE4mpfer abgenommen")):e.burst&&(n.burstMode=!n.burstMode,this.isBot||this.game.hud.notice(n.burstMode?"Feuersto\xDF-Modus":e.id==="glock"?"Halbautomatik":"Vollautomatik")))}startReload(){let t=this.curGun();!t||this.reloadEnd||t.mag>=t.def.mag||t.reserve<=0||this.game.now<this.switchEnd||(this.reloadEnd=this.game.now+t.def.reload,this.zoom&&(this.zoom=0,this.rezoomAt=0),this.burstLeft=0,(!this.isBot||this.game.isNear(this.pos,12))&&$t.reload(this.isBot?this.pos:null,t.def.reload))}shootGun(t,e,n,s){e.mag--,s||(this.nextFire=t+n.cycle),this.lastShot=t;let r=this.spreadNow(),o=this.eye(),a=this.viewDir(),l=new A(Math.cos(this.yaw+this.punchY),0,-Math.sin(this.yaw+this.punchY)),c=new A().crossVectors(l,a).normalize(),h=e.silenced||n.alwaysSilenced,d=n.dmg;h&&n.id==="usp"&&(d=30),h&&n.id==="m4a1"&&(d=32);for(let g=0;g<n.pellets;g++){let x=Math.random()*Math.PI*2,m=r*Math.sqrt(Math.random())*(n.pellets>1||Math.random()<.5?1:.6),p=a.clone().addScaledVector(l,Math.cos(x)*m).addScaledVector(c,Math.sin(x)*m).normalize();this.game.fireBullet(this,o,p,n,d,g===0)}let u=n.recoil,f=u[0]+u[1]*Math.min(this.spray,12);this.punchP=Math.min(u[2]*ho,this.punchP+f*ho*(this.crouchAmt>.5?.8:1)),(this.spray>2||n.type==="pistol")&&(this.punchY+=this.sideDir*u[3]*(.5+Math.random()*.8)*ho,this.punchY=Math.max(-u[4]*ho,Math.min(u[4]*ho,this.punchY)),Math.random()<.18&&(this.sideDir*=-1)),this.spray++,n.bolt&&this.zoom&&(this.rezoomLevel=this.zoom,this.zoom=0,this.rezoomAt=t+n.cycle*.85),this.game.onShot(this,n,h)}knifeAttack(t,e){this.nextFire=t+(e?1.1:.4);let n=this.eye(),s=this.viewDir(),r=this.game.meleeTrace(this,n,s,e?1.3:1.6,e?65:this.spray===0?20:15);this.spray=e?0:1,this.lastShot=t,(!this.isBot||this.game.isNear(this.pos,10))&&$t.knife(this.isBot?this.pos:null,r),this.isBot||this.game.viewmodel.knife()}startThrow(t,e){this.pendingThrow={type:this.cur,at:t+.25,strong:e},this.throwAt=t+.25,(!this.isBot||this.game.isNear(this.pos,8))&&$t.pin(this.isBot?this.pos:null)}};var Fd=new A,a0=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},Cn=(i,t)=>i+Math.random()*(t-i),ol=class{constructor(t,e,n){this.e=t,this.g=e,this.setSkill(n),this.reset()}setSkill(t){this.sk=ro[t]||ro.normal}reset(){this.path=null,this.pathIdx=0,this.pathGoal=null,this.repathAt=0,this.waypoints=[],this.hold=null,this.holdReached=!1,this.target=null,this.reactAt=0,this.spotTime=0,this.lastSeen=null,this.lastSeenTime=-10,this.aimErr=new A,this.aimHead=!1,this.strafeDir=1,this.strafeUntil=0,this.crouchUntil=0,this.pauseUntil=0,this.burstLen=3,this.semiToggle=!1,this.thinkAt=0,this.lookAt=null,this.lookUntil=0,this.heard=null,this.stuckCheck=0,this.stuckPos=new A,this.unstickUntil=0,this.throwPlan=null,this.startDelay=0,this.role=null,this.site=null,this.glanceAt=0,this.glanceYaw=0,this.moveDir=null}plan(t){this.reset(),Object.assign(this,t)}onDamaged(t){!t||this.target||(this.lookAt=t.eye(new A),this.lookUntil=this.g.now+1.5,this.lastSeen=t.pos.clone(),this.lastSeenTime=this.g.now-1)}hear(t){this.target||(this.heard={pos:t.clone(),t:this.g.now},Math.random()<this.sk.hear&&(this.lookAt=new A(t.x,t.y+1.4,t.z),this.lookUntil=this.g.now+Cn(1,2.2)))}update(t){let e=this.e,n=this.g,s=n.now,r=e.input;if(!e.alive)return;r.fire=!1,r.alt=!1,r.use=!1,r.jump=!1,r.walk=!1,s>=this.thinkAt&&(this.think(),this.thinkAt=s+Cn(.08,.16));let o=s<e.blindUntil&&e.blindStrength>.4,a=null,l=!0;if(this.target&&this.target.alive&&this.targetVisible&&!o){let c=this.target,h=e.pos.distanceTo(c.pos),d=c.height();a=new A(c.pos.x,c.pos.y+(this.aimHead?d-.14:d*.62),c.pos.z);let u=Math.exp(-(s-this.spotTime)/.7);a.addScaledVector(this.aimErr,h*(.25+u)),a.addScaledVector(c.vel,.05);let f=e.curDef();e.cur!=="primary"&&e.cur!=="secondary"&&e.cur!=="knife"&&e.select(e.bestSlot());let g=e.curGun();e.cur==="primary"&&g&&g.mag===0&&g.reserve===0&&e.secondary||e.cur==="primary"&&g&&g.mag===0&&h<12&&e.secondary&&e.secondary.mag>0&&Math.random()<.5?e.select("secondary"):e.cur==="knife"&&e.bestSlot()!=="knife"&&e.select(e.bestSlot()),f.zoom&&f.type==="sniper"&&e.zoom===0&&!e.rezoomAt&&h>6&&s>=e.switchEnd&&(r.alt=!0);let x=this.angleTo(a),m=Math.max(.012,Math.atan2(.28,h))*(f.type==="shotgun"?2.5:1.3);if(s>=this.reactAt&&s>=e.switchEnd&&x<m)if(f.type==="knife")h<1.8&&(r.fire=!0);else if(f.auto)s>=this.pauseUntil&&(e.spray<this.burstLen?r.fire=!0:(this.pauseUntil=s+(h>22?Cn(.3,.5):h>10?Cn(.18,.3):.05)/this.sk.burst,this.burstLen=Math.round((h>22?Cn(2,4):h>10?Cn(4,8):30)*this.sk.burst)));else{this.semiToggle=!this.semiToggle;let M=f.type==="sniper"?Math.hypot(e.vel.x,e.vel.z)<1.2:!0;r.fire=this.semiToggle&&M&&(f.type!=="pistol"||h<12||e.spray<2||s-e.lastShot>.3)}r.f=0,r.s=0,l=!1,f.type==="knife"||f.type==="shotgun"&&h>7?(this.moveToward(c.pos),l=!0):f.type==="sniper"||(f.type==="rifle"||f.type==="mg")&&h>18&&this.sk!==ro.leicht?h>25&&s<this.crouchUntil?r.crouch=!0:h>25&&Math.random()<.01&&(this.crouchUntil=s+Cn(1,3)):(s>this.strafeUntil&&(this.strafeDir=Math.random()<.5?-1:1,this.strafeUntil=s+Cn(.3,.8)),r.s=this.sk.strafe?this.strafeDir:0,this.sk===ro.leicht&&(r.f=.5),r.crouch=!1)}else{r.crouch=!1,this.throwPlan?a=this.updateThrow():s<this.lookUntil&&this.lookAt&&(a=this.lookAt);let c=e.curGun();c&&c.mag<c.def.mag*.4&&c.reserve>0&&!e.reloadEnd&&s-this.lastSeenTime>2&&(r.reload=!0),e.cur==="knife"&&e.bestSlot()!=="knife"&&!this.throwPlan&&e.select(e.bestSlot()),this.objective(t),a||(a=this.idleLook())}o&&(r.f=Math.sin(s*3)>0?-.5:.3,r.s=Math.sin(s*2)>0?1:-1,r.fire=this.target&&Math.random()<.1),a&&this.turnTo(a,t),l&&this.avoidTeammates()}angleTo(t){let e=this.e,n=e.eye(Fd),s=t.x-n.x,r=t.y-n.y,o=t.z-n.z,a=Math.atan2(-s,-o),l=Math.atan2(r,Math.hypot(s,o)),c=a0(a-(e.yaw+e.punchY)),h=l-(e.pitch+e.punchP);return Math.hypot(c,h)}turnTo(t,e){let n=this.e,s=n.eye(Fd),r=t.x-s.x,o=t.y-s.y,a=t.z-s.z,l=Math.atan2(-r,-a),c=Math.atan2(o,Math.hypot(r,a));l-=n.punchY*this.sk.comp,c-=n.punchP*this.sk.comp;let h=a0(l-n.yaw),d=c-n.pitch,u=Math.min(1,e*this.sk.turn),f=e*14;n.yaw=a0(n.yaw+Math.max(-f,Math.min(f,h*u))),n.pitch=Math.max(-1.45,Math.min(1.45,n.pitch+Math.max(-f,Math.min(f,d*u))))}idleLook(){let t=this.e,e=this.g.now;if(this.hold&&this.holdReached){let n=this.hold.look;e>this.glanceAt&&(this.glanceYaw=Cn(-.5,.5),this.glanceAt=e+Cn(1.5,4));let s=new A(n.x,1.5,n.z),r=t.eye(new A),o=s.sub(r);return o.y=0,o.applyAxisAngle(new A(0,1,0),this.glanceYaw*.6),r.add(o).setY(1.5+t.pos.y*.5)}if(this.path&&this.pathIdx<this.path.length){let n=this.path[Math.min(this.pathIdx+1,this.path.length-1)],s=this.path[this.pathIdx],r=Math.hypot(s.x-t.pos.x,s.z-t.pos.z)<3?n:s;return new A(r.x,t.pos.y+1.55,r.z)}return null}think(){let t=this.e,e=this.g,n=e.now,s=null,r=1/0;for(let o of e.entities){if(!o.alive||o.team===t.team||!e.canSee(t,o,this.sk.fov))continue;let a=t.pos.distanceTo(o.pos);a<r&&(s=o,r=a)}if(s){if(e.spotted.set(s.id,n),(s!==this.target||!this.targetVisible)&&(s!==this.target||n-this.lastSeenTime>1.2)){this.reactAt=n+this.sk.reaction*Cn(.75,1.35)+Math.min(.3,r/150),this.spotTime=n,this.aimHead=Math.random()<this.sk.head;let o=this.sk.error;this.aimErr.set(Cn(-o,o),Cn(-o*.6,o*.6),Cn(-o,o)),this.burstLen=r>22?3:r>10?6:30}this.target=s,this.targetVisible=!0,this.lastSeen=s.pos.clone(),this.lastSeenTime=n,this.throwPlan=null}else if(this.targetVisible=!1,this.target&&(!this.target.alive||n-this.lastSeenTime>2.5)&&(this.target=null),this.target&&this.lastSeen&&n-this.lastSeenTime<.6&&(this.lookAt=this.lastSeen.clone().setY(this.lastSeen.y+1.5),this.lookUntil=n+1.5),!this.throwPlan&&this.lastSeen&&n-this.lastSeenTime>.8&&n-this.lastSeenTime<4&&Math.random()<.13*this.sk.nade){let o=t.pos.distanceTo(this.lastSeen),a=t.nades.he>0?"he":t.nades.flash>0&&o>8?"flash":null;a&&o>6&&o<28&&(this.throwPlan={type:a,target:this.lastSeen.clone(),until:n+2.5})}if(n>this.stuckCheck){let o=Math.hypot(t.pos.x-this.stuckPos.x,t.pos.z-this.stuckPos.z);this.wantsMove&&o<.35&&!t.frozen&&(this.unstickUntil=n+.6,this.strafeDir=Math.random()<.5?-1:1,this.path=null,Math.random()<.5&&(t.input.jump=!0)),this.stuckPos.copy(t.pos),this.stuckCheck=n+1}}updateThrow(){let t=this.e,e=this.g.now,n=this.throwPlan;if(e>n.until||t.nades[n.type]<=0)return this.throwPlan=null,null;if(t.cur!==n.type)return t.select(n.type),n.target;let s=t.eye(new A),r=n.target.x-s.x,o=n.target.z-s.z,a=Math.hypot(r,o),l=18,h=.5*Math.asin(Math.min(1,a*11/(l*l)))+.05,d=new A(n.target.x,s.y+Math.tan(h)*a,n.target.z);return e>=t.switchEnd&&this.angleTo(d)<.05&&!t.pendingThrow&&(t.input.fire=!0,this.throwPlan=null),d}objective(){let t=this.e,e=this.g,n=e.now,s=t.input;if(this.wantsMove=!1,t.frozen||n<this.startDelay){s.f=0,s.s=0;return}let r=e.bomb,o=null,a=.5;if(t.team==="T")if(r.state==="planted")(!this.hold||this.hold.site!==r.site)&&this.pickHold(il[r.site],r.site),o=this.hold.pos;else if(t.hasBomb){let c=ji[this.site||"A"];if(this.waypoints.length)o=this.waypoints[0];else if(o=c.plant,Math.hypot(t.pos.x-c.plant.x,t.pos.z-c.plant.z)<1.2&&lo(t.pos.x,t.pos.z)){s.f=0,s.s=0,s.use=!0,s.crouch=!0;return}}else r.state==="dropped"&&e.bombFetcher===t?(o=r.pos,a=.2):this.waypoints.length?o=this.waypoints[0]:(this.hold||this.pickHold(il[this.site||"A"],this.site),o=this.hold.pos);else if(r.state==="planted"){let c=Math.hypot(t.pos.x-r.pos.x,t.pos.z-r.pos.z);if(e.defuserBot===t||!e.defuserBot){if(e.defuserBot=t,o=r.pos,a=.4,c<1.1){s.f=0,s.s=0,s.use=!0,s.crouch=!0;return}}else(!this.hold||this.hold.site!==r.site)&&this.pickHold(fr[r.site],r.site),o=this.hold.pos}else r.state==="dropped"&&this.heardBombSite?o=r.pos:(this.hold||this.pickHold(fr[this.site||"A"],this.site),o=this.hold.pos);if(t.team==="T"&&r.state!=="planted"&&e.roundTimeLeft()<35&&this.waypoints.length>1&&(this.waypoints=this.waypoints.slice(-1)),!o){s.f=0,s.s=0;return}let l=Math.hypot(t.pos.x-o.x,t.pos.z-o.z);if(this.waypoints.length&&o===this.waypoints[0]&&l<2.2){this.waypoints.shift(),this.path=null;return}if(this.hold&&o===this.hold.pos&&(l<.6&&(this.holdReached=!0),this.holdReached&&l<1.5)){s.f=0,s.s=0,s.walk=!0;return}if(l<a){s.f=0,s.s=0;return}this.wantsMove=!0,this.navigate(o)}pickHold(t,e){let n=this.g.entities.filter(a=>a!==this.e&&a.isBot&&a.alive&&a.team===this.e.team&&a.brain.hold),s=new Set(n.map(a=>a.brain.hold.pos)),r=t.filter(a=>!s.has(a[0]));r.length||(r=t);let o=r[Math.floor(Math.random()*r.length)];this.hold={pos:o[0],look:o[1],site:e},this.holdReached=!1,this.path=null}navigate(t){let e=this.e,n=this.g.now;(!this.path||!this.pathGoal||Math.hypot(this.pathGoal.x-t.x,this.pathGoal.z-t.z)>.5||n>this.repathAt)&&(this.path=Ud(e.pos.x,e.pos.z,t.x,t.z)||[t],this.pathIdx=0,this.pathGoal={x:t.x,z:t.z},this.repathAt=n+4);let s=this.path[this.pathIdx];for(;s&&Math.hypot(s.x-e.pos.x,s.z-e.pos.z)<.7&&this.pathIdx<this.path.length-1;)s=this.path[++this.pathIdx];s&&this.moveToward(s)}moveToward(t){let e=this.e,n=e.input,s=t.x-e.pos.x,r=t.z-e.pos.z,o=Math.hypot(s,r)||1;if(s/=o,r/=o,this.g.now<this.unstickUntil){let d=s;s=s*.3-r*this.strafeDir,r=r*.3+d*this.strafeDir}this.moveDir={x:s,z:r};let a=-Math.sin(e.yaw),l=-Math.cos(e.yaw),c=Math.cos(e.yaw),h=-Math.sin(e.yaw);n.f=s*a+r*l,n.s=s*c+r*h}avoidTeammates(){let t=this.e,e=t.input;for(let n of this.g.entities){if(n===t||!n.alive)continue;let s=t.pos.x-n.pos.x,r=t.pos.z-n.pos.z,o=Math.hypot(s,r);if(o<1.1&&o>.001){let a=-Math.sin(t.yaw),l=-Math.cos(t.yaw),c=Math.cos(t.yaw),h=-Math.sin(t.yaw),d=(1.1-o)*1.5;e.f+=(s/o*a+r/o*l)*d,e.s+=(s/o*c+r/o*h)*d}}}};function es(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _e,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Hd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let g=Hd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Hd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ie(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){let x=h.getComponent(u,g);a.setComponent(u+d,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function l0(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let M=0,b=a.length;M<b;M++){let y=a[M],C=i.attributes[y];l[y]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let T=i.morphAttributes[y];T&&(c[y]||(c[y]=[]),T.forEach((S,E)=>{let v=new S.array.constructor(S.count*S.itemSize);c[y][E]=new S.constructor(v,S.itemSize,S.normalized)}))}let f=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=f*x;for(let M=0;M<r;M++){let b=n?n.getX(M):M,y="";for(let C=0,T=a.length;C<T;C++){let S=a[C],E=i.getAttribute(S),v=E.itemSize;for(let _=0;_<v;_++)y+=`${~~(E[d[_]](b)*x+m)},`}if(y in e)h.push(e[y]);else{for(let C=0,T=a.length;C<T;C++){let S=a[C],E=i.getAttribute(S),v=i.morphAttributes[S],_=E.itemSize,w=l[S],L=c[S];for(let I=0;I<_;I++){let U=d[I],z=u[I];if(w[z](o,E[U](b)),v)for(let O=0,K=v.length;O<K;O++)L[O][z](o,v[O][U](b))}}e[y]=o,h.push(o),o++}}let p=i.clone();for(let M in i.attributes){let b=l[M];if(p.setAttribute(M,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),M in c)for(let y=0;y<c[M].length;y++){let C=c[M][y];p.morphAttributes[M][y]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(h),p}var fo=new A;function Xn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let c=.5*o/(o+a),h=1-fo.angleTo(i)/l;return Math.sign(fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var un=class extends Se{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new A,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=Xn(g,l,"z","y",r,n),u[p+1]=1-Xn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Xn(g,l,"z","y",r,n),u[p+1]=1-Xn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Xn(g,l,"x","z",r,t),u[p+1]=Xn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Xn(g,l,"x","z",r,t),u[p+1]=1-Xn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Xn(g,l,"x","y",r,t),u[p+1]=1-Xn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Xn(g,l,"x","y",r,t),u[p+1]=1-Xn(g,l,"y","x",r,e);break}}};function Ce(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function xy(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=(s%e+e)%e,c=(r%e+e)%e,h=(l+1)%e,d=(c+1)%e,u=o*o*(3-2*o),f=a*a*(3-2*a),g=Ce(l,c,n),x=Ce(h,c,n),m=Ce(l,d,n),p=Ce(h,d,n);return g+(x-g)*u+(m-g)*f+(g-x-m+p)*u*f}function Bt(i,t,e,n,s,r=.5){let o=0,a=1,l=0,c=e;for(let h=0;h<n;h++)o+=a*xy(i*c,t*c,c,s+h*31),l+=a,a*=r,c*=2;return o/l}function h0(i,t,e,n,s){let r=i*e,o=t*e,a=Math.floor(r),l=Math.floor(o),c=9,h=9,d=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let g=a+f,x=l+u,m=(g%e+e)%e,p=(x%e+e)%e,M=g+.15+.7*Ce(m,p,n),b=x+.15+.7*Ce(m,p,n+7),y=Math.hypot(M-r,b-o);y<c?(h=c,c=y,d=p*e+m):y<h&&(h=y)}return s.f1=c,s.f2=h,s.id=d,s}var ns=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Mn=(i,t,e)=>i+(t-i)*e,Ri=i=>i<0?0:i>1?1:i,We=class{constructor(t,e=t){this.w=t,this.h=e,this.col=new Float32Array(t*e*3),this.hgt=new Float32Array(t*e)}each(t){let{w:e,h:n}=this;for(let s=0;s<n;s++)for(let r=0;r<e;r++)t(r,s,r/e,s/n,s*e+r)}set(t,e,n,s,r){this.col[t*3]=e,this.col[t*3+1]=n,this.col[t*3+2]=s,r!==void 0&&(this.hgt[t]=r)}scratch(t,e,n,s,r,o){let a=t,l=e,c=Ce(t|0,e|0,o)*Math.PI*2;for(let h=0;h<n;h++){c+=(Ce(h,o,3)-.5)*.9,a+=Math.cos(c),l+=Math.sin(c);let d=(Math.round(a)%this.w+this.w)%this.w,f=(Math.round(l)%this.h+this.h)%this.h*this.w+d;this.hgt[f]-=s;for(let g=0;g<3;g++)this.col[f*3+g]*=r}}colorCanvas(){let t=document.createElement("canvas");t.width=this.w,t.height=this.h;let e=t.getContext("2d"),n=e.createImageData(this.w,this.h),s=n.data;for(let r=0,o=this.w*this.h;r<o;r++)s[r*4]=Ri(this.col[r*3])*255,s[r*4+1]=Ri(this.col[r*3+1])*255,s[r*4+2]=Ri(this.col[r*3+2])*255,s[r*4+3]=255;return e.putImageData(n,0,0),t}normalCanvas(t){let{w:e,h:n}=this,s=this.hgt,r=document.createElement("canvas");r.width=e,r.height=n;let o=r.getContext("2d"),a=o.createImageData(e,n),l=a.data;for(let c=0;c<n;c++)for(let h=0;h<e;h++){let d=(h-1+e)%e,u=(h+1)%e,f=(c-1+n)%n,g=(c+1)%n,x=(s[c*e+u]-s[c*e+d])*t,m=(s[g*e+h]-s[f*e+h])*t,p=-x,M=m,b=1,y=Math.hypot(p,M,b),C=(c*e+h)*4;l[C]=(p/y*.5+.5)*255,l[C+1]=(M/y*.5+.5)*255,l[C+2]=(b/y*.5+.5)*255,l[C+3]=255}return o.putImageData(a,0,0),r}textures(t,e){let n=this.colorCanvas();e&&e(n.getContext("2d"),this.w,this.h);let s=new Re(n);s.colorSpace=xe;let r=new Re(this.normalCanvas(t)),o=new Re(this.heightCanvas());for(let a of[s,r,o])a.wrapS=a.wrapT=Sn,a.anisotropy=go,a.generateMipmaps=!0;return{map:s,normalMap:r,heightMap:o}}heightCanvas(){let{w:t,h:e}=this,n=this.hgt,s=1/0,r=-1/0;for(let h=0;h<t*e;h++)n[h]<s&&(s=n[h]),n[h]>r&&(r=n[h]);let o=r>s?255/(r-s):0,a=document.createElement("canvas");a.width=t,a.height=e;let l=a.getContext("2d"),c=l.createImageData(t,e);for(let h=0;h<t*e;h++){let d=(n[h]-s)*o;c.data[h*4]=c.data[h*4+1]=c.data[h*4+2]=d,c.data[h*4+3]=255}return l.putImageData(c,0,0),a}},go=8;function kd(i){go=i}var c0=new Map;function ge(i,t){return c0.has(i)||c0.set(i,t()),c0.get(i)}var xr=(i=0)=>ge("plaster"+i,()=>{let e=new We(1024),n=[[.86,.73,.55],[.84,.76,.62],[.8,.66,.5],[.88,.8,.68],[.92,.9,.85],[.91,.84,.7],[.86,.66,.52],[.93,.83,.71]],s=n[i%n.length],r=10+i*100;e.each((o,a,l,c,h)=>{let d=Bt(l,c,4,5,r),u=Bt(l,c,48,3,r+1),f=Bt(l,c,6,4,r+2),g=Bt(l,c,3,5,r+3,.55),x=(.84+.26*d)*(.94+.12*u);f>.6&&(x*=1-(f-.6)*.9);let m=s[0]*x,p=s[1]*x,M=s[2]*x,b=.62+.1*u+.08*d,y=.7;if(g>y-.015){let C=l*8,T=Math.floor(c*20),S=c*20,E=T%2?.5:0,v=C+E,_=v-Math.floor(v),w=S-T,L=_<.05||_>.95||w<.09||w>.91,I=Ce(Math.floor(v)%8,T%20,r+4),U=ns(y-.015,y+.01,g),z,O,K,k;if(L)z=.7,O=.65,K=.56,k=.2;else{let nt=.85+.25*I+.1*u;z=.7*nt,O=.5*nt,K=.36*nt,k=.33+.05*u}let j=g<y+.004?.75:1;m=Mn(m,z*j,U),p=Mn(p,O*j,U),M=Mn(M,K*j,U),b=Mn(b,k,U)}e.set(h,m,p,M,b)});for(let o=0;o<9;o++)e.scratch(Ce(o,1,r)*1024,Ce(o,2,r)*1024,60+Ce(o,3,r)*200,.12,.72,r+o);return e.textures(2.2)}),u0=()=>ge("stone",()=>{let t=new We(512);return t.each((e,n,s,r,o)=>{let a=Math.floor(r*2),l=a%2?.125:0,c=(s+l)*4,h=Math.floor(c)%4,d=c-Math.floor(c),u=r*2-a,f=Math.min(d,1-d,u*.5,(1-u)*.5),g=Ce(h,a,41),x=Bt(s,r,16,4,42),m=Bt(s,r,64,2,43),p=.82+.2*g+.12*x,M=.78*p,b=.69*p,y=.56*p,C=.5+.35*ns(0,.035,f)+.08*x+.04*m;f<.012&&(M*=.55,b*=.52,y*=.5,C=.1),t.set(o,M,b,y,C)}),t.textures(3)}),d0=()=>ge("sand",()=>{let t=new We(1024),e={};return t.each((n,s,r,o,a)=>{let l=Bt(r,o,4,5,60),c=Bt(r,o,64,3,61),h=Bt(r,o,12,3,62),d=Math.sin((o*22+r*4+l*3)*Math.PI*2)*.5+.5,u=.86+.2*l+.1*c,f=.86*u,g=.72*u,x=.52*u;if(h>.6){let M=(h-.6)*1.5;f*=1-M*.35,g*=1-M*.38,x*=1-M*.4}let m=.4+.06*d*(1-h)+.08*c;h0(r,o,40,63,e);let p=.12+.12*Ce(e.id,1,64);if(e.f1<p&&Ce(e.id,2,64)>.55){let M=1-e.f1/p,b=.55+.35*Ce(e.id,3,64);f=Mn(f,b*.95,.85),g=Mn(g,b*.9,.85),x=Mn(x,b*.82,.85),m+=.35*Math.sqrt(M)}t.set(a,f,g,x,m)}),t.textures(3.5)}),f0=()=>ge("cobbles",()=>{let t=new We(1024),e={};return t.each((n,s,r,o,a)=>{h0(r,o,12,70,e);let l=e.f2-e.f1,c=Ce(e.id,5,71),h=Bt(r,o,24,4,72),d=Bt(r,o,96,2,73),u,f,g,x;if(l<.07){let m=Bt(r,o,40,2,74);u=.62+.1*m,f=.52+.1*m,g=.38+.08*m,x=.15+.1*ns(0,.07,l)}else{let m=.78+.28*c+.12*h,p=Ce(e.id,6,71);u=(.7+p*.1)*m,f=(.64+p*.05)*m,g=(.56-p*.06)*m,x=.35+.5*ns(.07,.3,l)+.08*h+.04*d;let M=ns(.25,.5,l);u*=.94+.1*M,f*=.94+.1*M,g*=.94+.1*M}t.set(a,u,f,g,x)}),t.textures(4)}),p0=()=>ge("flag",()=>{let t=new We(512);t.each((e,n,s,r,o)=>{let a=s*3,l=r*3,c=Math.floor(a),h=Math.floor(l),d=a-c,u=l-h,f=Math.min(d,1-d,u,1-u),g=Ce(c,h,80),x=Bt(s,r,12,4,81),m=Bt(s,r,64,2,82),p=.8+.22*g+.12*x,M=.8*p,b=.74*p,y=.64*p,C=.5+.3*ns(0,.04,f)+.06*x+.04*m;f<.012&&(M*=.5,b*=.48,y*=.45,C=.1),t.set(o,M,b,y,C)});for(let e=0;e<6;e++)t.scratch(Ce(e,9,83)*512,Ce(e,8,83)*512,80,.15,.75,84+e);return t.textures(3)}),m0=()=>ge("concrete",()=>{let t=new We(512),e={};return t.each((n,s,r,o,a)=>{let l=Bt(r,o,6,5,90),c=Bt(r,o,64,2,91),h=Bt(r*.5+.1,o,4,4,92),d=.78+.18*l+.08*c;h>.6&&(d*=1-(h-.6)*.8);let u=.5+.08*c;h0(r,o,60,93,e),e.f1<.08&&Ce(e.id,1,94)>.6&&(u-=.25,d*=.8),t.set(a,.62*d,.6*d,.56*d,u)}),t.textures(2)}),po=(i=0)=>ge("crate"+i,()=>{let e=new We(512),n=[[.66,.48,.29],[.58,.47,.33],[.7,.56,.36]][i%3];return e.each((s,r,o,a,l)=>{let h=o<.1||o>.9||a<.1||a>.9,d=Math.abs(o-a)<.07&&!h,u,f,g,x;h?(u=o<.1||o>1-.1?Math.floor(o*10)+20:Math.floor(a*10)+40,f=o<.1||o>1-.1?o:a,g=o<.1||o>1-.1?a:o,x=1):d?(u=99,f=o-a,g=o+a,x=2):(u=Math.floor(a*6),f=a,g=o,x=3);let m=Ce(u,1,100+i),p=Bt(g*.5,f*6+m*3,6,4,101+x)*.6+.4*Math.sin((f*60+Bt(g,f,8,3,102)*6)*Math.PI)*.5,M=.8+.25*m+.25*p,b=n[0]*M,y=n[1]*M,C=n[2]*M,T=.55+.1*p;(h||d)&&(T+=.25);let S=a*6-Math.floor(a*6);!h&&!d&&(S<.03||S>.97)&&(b*=.4,y*=.38,C*=.35,T=.2),Math.min(Math.abs(o-.1),Math.abs(o-1+.1),Math.abs(a-.1),Math.abs(a-1+.1))<.006&&(b*=.5,y*=.48,C*=.45,T-=.2);let v=Math.min(o,1-o),_=Math.min(a,1-a);if(v+_<.13){let w=.33+.12*Bt(o,a,32,2,103);b=w,y=w*.97,C=w*.95,T=.95,Math.hypot(v-.035,_-.035)<.012&&(b=y=C=.55,T=1.1)}h&&Ce(Math.floor(o*40),Math.floor(a*40),104)>.985&&(b=y=C=.25,T=.95),e.set(l,b,y,C,T)}),e.textures(3,(s,r,o)=>{s.save(),s.globalAlpha=.55,s.fillStyle="#2a1c10",s.font=`bold ${r*.09}px Impact, Arial Black, sans-serif`,s.textAlign="center",s.fillText(["HANDLE WITH CARE","NR. 47-2B","\u25B2 OBEN \u25B2"][i%3],r/2,o*.38),s.restore()})}),g0=()=>ge("doorwood",()=>{let t=new We(512);return t.each((e,n,s,r,o)=>{let a=Math.floor(s*7),l=s*7-a,c=Ce(a,3,110),h=Bt(s*7,r*.6,4,4,111),d=.75+.3*c+.25*h,u=.55*d,f=.38*d,g=.22*d,x=Bt(s,r,5,5,112),m=.5+.08*h;if(x+.12*(Bt(s,r,24,2,114)-.5)<.66){let M=.9+.15*Bt(s,r,30,2,113);u=.2*M,f=.38*M,g=.42*M,m+=.08}else u=u*.6+.12,f=f*.6+.1,g=g*.6+.09;(l<.04||l>.96)&&(u*=.35,f*=.35,g*=.35,m=.15),(r>.12&&r<.2||r>.8&&r<.88)&&(m+=.2,u*=.9,f*=.9,g*=.9),t.set(o,u,f,g,m)}),t.textures(3)}),vr=i=>ge("metal"+i,()=>{let e=new We(256),n=new Rt().setHex(i,En);e.each((s,r,o,a,l)=>{let c=Bt(o,a,8,4,120),h=Bt(o,a,6,5,121),d=Bt(o*.2,a*3,8,3,122),u=n.r*(.9+.15*c),f=n.g*(.9+.15*c),g=n.b*(.9+.15*c),x=.5+.03*c;if(h>.62){let m=ns(.62,.72,h);u=Mn(u,.45+.1*c,m),f=Mn(f,.25,m),g=Mn(g,.12,m),x-=.08*m}d>.7&&(u=Mn(u,.5,.5),f=Mn(f,.5,.5),g=Mn(g,.5,.5)),e.set(l,u,f,g,x)});for(let s=0;s<20;s++)e.scratch(Ce(s,4,123)*256,Ce(s,5,123)*256,30,.1,1.3,124+s);return e.textures(2)}),al=(i,t)=>ge("awn"+i+t,()=>{let n=new We(256),s=new Rt().setStyle(i,En),r=new Rt().setStyle(t,En);return n.each((o,a,l,c,h)=>{let d=Math.floor(l*8)%2?s:r,u=.92+.08*((o+a)%2)+.08*Bt(l,c,32,2,130),f=.85+.15*Bt(l,c,4,4,131);n.set(h,d.r*u*f,d.g*u*f,d.b*u*f,.5+.05*((o+a)%2))}),n.textures(1.5)}),x0=()=>ge("burlap",()=>{let t=new We(256);return t.each((e,n,s,r,o)=>{let a=Math.sin(s*Math.PI*128)*Math.sin(r*Math.PI*128),l=Bt(s,r,8,4,140),c=.8+.12*a+.2*l;t.set(o,.66*c,.58*c,.42*c,.5+.15*a)}),t.textures(2.5)}),v0=()=>ge("bark",()=>{let t=new We(256);return t.each((e,n,s,r,o)=>{let a=Math.abs(Math.sin(r*Math.PI*16+Bt(s,r,8,2,150)*2)),l=Bt(s,r,16,3,151),c=.6+.3*a+.2*l;t.set(o,.45*c,.36*c,.25*c,a*.6+l*.2)}),t.textures(4)}),Vd=()=>ge("palm",()=>{let i=document.createElement("canvas");i.width=512,i.height=128;let t=i.getContext("2d");t.clearRect(0,0,512,128),t.strokeStyle="#5d6a2e",t.lineWidth=5,t.beginPath(),t.moveTo(0,64),t.quadraticCurveTo(256,58,512,64),t.stroke();for(let n=4;n<500;n+=7){let s=58*Math.sin(n/512*Math.PI)+6;for(let r of[-1,1]){let o=70+Math.random()*25,a=26+Math.random()*14;t.strokeStyle=`hsl(${o},45%,${a}%)`,t.lineWidth=3.2,t.beginPath(),t.moveTo(n,64),t.quadraticCurveTo(n+8,64+r*s*.5,n+18,64+r*s),t.stroke()}}let e=new Re(i);return e.colorSpace=xe,e.anisotropy=go,e}),y0=()=>ge("grass",()=>{let t=new We(512);return t.each((e,n,s,r,o)=>{let a=Bt(s,r,6,5,160),l=Bt(s,r,64,2,161),c=Bt(s,r,160,2,162),h=ns(.35,.7,a),d=.86+.18*l+.12*(c-.5),u=Mn(.58,.5,h),f=Mn(.5,.52,h),g=Mn(.32,.28,h);t.set(o,u*d,f*d,g*d,.45+.25*l+.15*c)}),t.textures(2)});function ll(i,t,e,n,s){return .93+.07*(i+t&1)+.06*(Bt(e,n,48,2,s)-.5)}var mo=i=>ge("camo"+i,()=>{let e=new We(512),n={desert:[[.78,.7,.54],[.64,.55,.4],[.5,.42,.31],[.36,.3,.24]],wood:[[.43,.44,.31],[.32,.31,.21],[.22,.22,.16],[.1,.1,.09]],urban:[[.55,.56,.55],[.4,.41,.41],[.26,.27,.28],[.12,.12,.13]]}[i];return e.each((s,r,o,a,l)=>{let c=n[0];Bt(o,a,4,4,170)>.52&&(c=n[1]),Bt(o,a,5,4,171)>.58&&(c=n[2]),Bt(o,a,9,3,172)>.66&&(c=n[3]);let h=ll(s,r,o,a,173);e.set(l,c[0]*h,c[1]*h,c[2]*h,.5+.05*(s+r&1))}),e.textures(1.2)}),xo=(i,t=1)=>ge("fab"+i,()=>{let n=new We(256),s=new Rt().setHex(i,En);return n.each((r,o,a,l,c)=>{let h=ll(r,o,a,l,180)*(.92+.12*Bt(a,l,6,3,181)),d=Math.abs(a-.5)<.006?.75:1;n.set(c,s.r*h*d,s.g*h*d,s.b*h*d,.5+.06*(r+o&1)*t)}),n.textures(1.5)}),Gd=i=>ge("knit"+i,()=>{let e=new We(256),n=new Rt().setHex(i,En);return e.each((s,r,o,a,l)=>{let c=Math.abs(Math.sin(o*Math.PI*48)),h=Math.abs(Math.sin((a*64+Math.floor(o*48)%2*.5)*Math.PI)),d=.75+.25*c*(.7+.3*h);e.set(l,n.r*d+.02,n.g*d+.02,n.b*d+.02,c*.5+h*.2)}),e.textures(3)}),Wd=()=>ge("shemagh",()=>{let t=new We(256);return t.each((e,n,s,r,o)=>{let a=Math.floor(s*32),l=Math.floor(r*32),c=s*32-a,h=r*32-l,u=(c<.25||h<.25)&&((a+l)%2===0||c<.25&&h<.25),f=ll(e,n,s,r,190),g=.85+.15*Bt(s,r,4,3,191);u?t.set(o,.5*f*g,.15*f*g,.13*f*g,.55):t.set(o,.8*f*g,.76*f*g,.67*f*g,.5)}),t.textures(1.5)}),Xd=i=>ge("web"+i,()=>{let e=new We(256),n=new Rt().setHex(i,En);return e.each((s,r,o,a,l)=>{let c=a*8-Math.floor(a*8),h=c>.15&&c<.6,d=h&&Math.floor(o*6+.5)!==Math.floor(o*6+.45),u=ll(s,r,o,a,200)*(h?1.08:.92);d&&(u*=.5),e.set(l,n.r*u,n.g*u,n.b*u,h?.7:.4)}),e.textures(2.5)}),cl=i=>ge("lea"+i,()=>{let e=new We(256),n=new Rt().setHex(i,En);return e.each((s,r,o,a,l)=>{let c=Bt(o,a,24,4,210),h=Bt(o,a,4,3,211),d=.8+.25*c+.15*h;e.set(l,n.r*d,n.g*d,n.b*d,c)}),e.textures(2)}),qd=i=>ge("skin"+i,()=>{let e=new We(128),n=new Rt().setHex(i,En);return e.each((s,r,o,a,l)=>{let c=Bt(o,a,16,3,220),h=.93+.12*c;e.set(l,n.r*h,n.g*h*.98,n.b*h*.97,c*.3)}),e.textures(.8)});function Yd(i,t="#141820",e="#e8e8e0"){return ge("patch"+i+t,()=>{let n=document.createElement("canvas");n.width=512,n.height=128;let s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,512,128);for(let o=0;o<1500;o++)s.fillStyle=`rgba(255,255,255,${Math.random()*.04})`,s.fillRect(Math.random()*512,Math.random()*128,2,2);s.fillStyle=e,s.font='bold 92px "Arial Black", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,256,68),s.strokeStyle="rgba(255,255,255,0.15)",s.lineWidth=6,s.strokeRect(5,5,502,118);let r=new Re(n);return r.colorSpace=xe,r.anisotropy=go,r})}function Zd(i){return ge("site"+i,()=>{let e=document.createElement("canvas");e.width=512,e.height=512;let n=e.getContext("2d");n.font=`bold ${512*.8}px Impact, "Arial Black", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(160,32,22,0.85)",n.fillText(i,512/2,512/2+20),n.globalCompositeOperation="destination-out";for(let r=0;r<2500;r++){n.fillStyle=`rgba(0,0,0,${Math.random()*.6})`;let o=Math.random()*6;n.fillRect(Math.random()*512,Math.random()*512,o,o)}n.globalCompositeOperation="source-over";for(let r=0;r<600;r++)n.fillStyle="rgba(160,32,22,0.3)",n.fillRect(512/2+(Math.random()-.5)*512*.9,512/2+(Math.random()-.5)*512*.9,2,2);let s=new Re(e);return s.colorSpace=xe,s.anisotropy=go,s})}function Kd(i,t){return ge("graf"+i,()=>{let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d");n.font='bold 120px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.lineWidth=10,n.strokeStyle="rgba(20,20,20,0.7)",n.strokeText(i,256,128),n.fillStyle=t,n.fillText(i,256,128),n.globalCompositeOperation="destination-out";for(let r=0;r<1500;r++)n.fillStyle=`rgba(0,0,0,${Math.random()*.5})`,n.fillRect(Math.random()*512,Math.random()*256,3,3);let s=new Re(e);return s.colorSpace=xe,s})}function jd(){return ge("soft",()=>{let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new Re(t);return s.colorSpace=xe,s})}function M0(){return ge("smoke",()=>{let t=new We(256),e=document.createElement("canvas");e.width=256,e.height=256;let n=e.getContext("2d"),s=n.createImageData(256,256);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=a/256,c=o/256,h=Math.hypot(l-.5,c-.5)*2,d=Bt(l,c,4,5,230),u=Ri((1-h)*1.6-.2)*Ri(d*1.8-.35),f=200+55*Bt(l,c,8,3,231),g=(o*256+a)*4;s.data[g]=f,s.data[g+1]=f,s.data[g+2]=f,s.data[g+3]=u*255}n.putImageData(s,0,0);let r=new Re(e);return r.colorSpace=xe,r})}function _0(){return ge("flame",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=o/128,l=r/128,c=Math.hypot(a-.5,l-.5)*2,h=Bt(a,l,5,4,240),d=Ri((1-c)*1.4)*Ri(h*2-.3),u=(r*128+o)*4;n.data[u]=255,n.data[u+1]=150+105*(1-c),n.data[u+2]=60+120*Ri(1-c*1.5),n.data[u+3]=d*255}e.putImageData(n,0,0);let s=new Re(t);return s.colorSpace=xe,s})}function hl(){return ge("muzzle",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.translate(128/2,128/2);let n=e.createRadialGradient(0,0,0,0,0,128/2);n.addColorStop(0,"rgba(255,250,220,1)"),n.addColorStop(.25,"rgba(255,200,90,0.9)"),n.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=n;for(let r=0;r<7;r++)e.rotate(Math.PI*2/7),e.beginPath(),e.moveTo(0,-6),e.lineTo(128*(.3+Math.random()*.2),0),e.lineTo(0,6),e.fill();e.beginPath(),e.arc(0,0,128*.2,0,Math.PI*2),e.fill();let s=new Re(t);return s.colorSpace=xe,s})}function Jd(){return ge("muzzleSide",()=>{let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(20,64/2,0,20,64/2,256*.9);s.addColorStop(0,"rgba(255,250,220,1)"),s.addColorStop(.3,"rgba(255,190,80,0.8)"),s.addColorStop(1,"rgba(255,120,20,0)"),n.fillStyle=s,n.beginPath(),n.moveTo(0,64/2-10),n.quadraticCurveTo(256*.5,64/2-26,256,64/2),n.quadraticCurveTo(256*.5,64/2+26,0,64/2+10),n.fill();let r=new Re(e);return r.colorSpace=xe,r})}function Qd(){return ge("hole",()=>{let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(5,4,3,1)"),n.addColorStop(.18,"rgba(15,12,9,0.95)"),n.addColorStop(.3,"rgba(60,48,35,0.6)"),n.addColorStop(1,"rgba(60,48,35,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.strokeStyle="rgba(20,15,10,0.6)",e.lineWidth=1;for(let r=0;r<6;r++){let o=Math.random()*6.28;e.beginPath(),e.moveTo(64/2,64/2),e.lineTo(64/2+Math.cos(o)*64*.35,64/2+Math.sin(o)*64*.35),e.stroke()}let s=new Re(t);return s.colorSpace=xe,s})}function $d(){return ge("blood",()=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");for(let s=0;s<26;s++){let r=Math.random()*18+3,o=Math.random()*40,a=Math.random()*6.28;e.fillStyle=`rgba(${90+Math.random()*40},8,8,${.6+Math.random()*.4})`,e.beginPath(),e.arc(128/2+Math.cos(a)*o,128/2+Math.sin(a)*o,r*(1-o/60),0,6.28),e.fill()}let n=new Re(t);return n.colorSpace=xe,n})}function b0(){return ge("scorch",()=>{let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256,l=r/256,c=Math.hypot(a-.5,l-.5)*2,h=Bt(a,l,6,4,250),d=Ri((1-c)*1.5-.1)*(.6+.4*h),u=(r*256+o)*4;n.data[u]=15,n.data[u+1]=12,n.data[u+2]=8,n.data[u+3]=d*235}e.putImageData(n,0,0);let s=new Re(t);return s.colorSpace=xe,s})}async function tf(i){let t=[()=>xr(0),()=>xr(1),()=>xr(2),()=>xr(3),u0,d0,f0,p0,m0,()=>po(0),()=>po(1),()=>po(2),g0,()=>vr(3104138),()=>vr(9056037),()=>vr(4086322),()=>vr(7040882),x0,v0,y0,()=>mo("desert"),()=>mo("wood"),()=>mo("urban"),M0,_0,b0];for(let e=0;e<t.length;e++)t[e](),i&&i((e+1)/t.length),await new Promise(n=>setTimeout(n,0))}var dl=null;function vy(){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d"),s=n.createImageData(512,128);for(let o=0;o<128;o++)for(let a=0;a<512;a++){let l=a/512,c=o/128,h=Bt(l,c,3,4,401),u=.55+.3*(Math.sin((c*22+h*6+Bt(l,c,8,2,402)*1.5)*Math.PI)*.5+.5)+.15*Bt(l,c,32,2,403),f=(o*512+a)*4;s.data[f]=96*u+22,s.data[f+1]=58*u+14,s.data[f+2]=34*u+9,s.data[f+3]=255}n.putImageData(s,0,0);let r=new Re(e);return r.colorSpace=xe,r.wrapS=r.wrapT=Sn,r.repeat.set(3,9),r.anisotropy=8,r}function yy(){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<16384;r++){let o=150+Math.random()*90;n.data[r*4]=o,n.data[r*4+1]=o,n.data[r*4+2]=o,n.data[r*4+3]=255}e.putImageData(n,0,0);let s=new Re(t);return s.wrapS=s.wrapT=Sn,s.repeat.set(30,30),s}function My(){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d"),n=e.createImageData(512,512),s=document.createElement("canvas");s.width=512,s.height=512;let r=s.getContext("2d"),o=r.createImageData(512,512);for(let c=0;c<512;c++)for(let h=0;h<512;h++){let d=h/512,u=c/512,f=Bt(d,u,6,4,501),g=Bt(d,u,3,3,502),x=200+(f-.5)*30,m=160+(f-.5)*60,p=Bt(d,u,4,3,503);p>.62&&(x+=(p-.62)*140,m-=(p-.62)*260),g>.6&&(x-=(g-.6)*160,m+=(g-.6)*200);let M=(c*512+h)*4;n.data[M]=n.data[M+1]=n.data[M+2]=Math.max(0,Math.min(255,x)),n.data[M+3]=255,o.data[M]=o.data[M+1]=o.data[M+2]=Math.max(20,Math.min(255,m)),o.data[M+3]=255}e.putImageData(n,0,0),r.putImageData(o,0,0);for(let[c,h]of[[e,"rgba(255,255,255,0.55)"],[r,"rgba(40,40,40,0.6)"]]){c.strokeStyle=h,c.lineWidth=.7;let d=7,u=()=>(d=d*16807%2147483647,d/2147483647);for(let f=0;f<260;f++){let g=u()*512,x=u()*512,m=u()*6.28,p=4+u()*30;c.beginPath(),c.moveTo(g,x),c.lineTo(g+Math.cos(m)*p,x+Math.sin(m)*p),c.stroke()}}let a=new Re(t),l=new Re(s);a.colorSpace=xe;for(let c of[a,l])c.wrapS=c.wrapT=Sn,c.repeat.set(7,7),c.anisotropy=8;return{map:a,rmap:l}}function lf(){if(dl)return dl;let i=yy(),t=My(),e=n=>(n.roughnessMap===i&&(n.map=t.map,n.roughnessMap=t.rmap,n.color=new Rt(n.color).multiplyScalar(1.3),n.roughness=Math.min(1,n.roughness/.63)),new le(n));return dl={steel:e({color:3948356,metalness:.8,roughness:.38,roughnessMap:i}),parker:e({color:4539967,metalness:.6,roughness:.55,roughnessMap:i}),blued:e({color:2764342,metalness:.85,roughness:.32,roughnessMap:i}),poly:e({color:2302757,metalness:0,roughness:.6,roughnessMap:i}),polyLight:e({color:2895151,metalness:.05,roughness:.55,roughnessMap:i}),olive:e({color:5002808,metalness:0,roughness:.6,roughnessMap:i}),green:e({color:3820084,metalness:.05,roughness:.5,roughnessMap:i}),tan:e({color:9140824,metalness:0,roughness:.62,roughnessMap:i}),wood:e({map:vy(),metalness:0,roughness:.48}),chrome:e({color:10330278,metalness:1,roughness:.32,envMapIntensity:.45}),alloy:e({color:9343382,metalness:.9,roughness:.35}),blade:e({color:11580600,metalness:1,roughness:.24}),brass:e({color:12619840,metalness:1,roughness:.28}),copper:e({color:11561530,metalness:1,roughness:.35}),rubber:e({color:1118482,metalness:0,roughness:.92}),lens:e({color:661536,metalness:.9,roughness:.04,emissive:332314}),redDot:e({color:16719904,emissive:16719904,emissiveIntensity:2}),nadeOlive:e({color:4871472,metalness:.2,roughness:.55}),nadeGrey:e({color:9344150,metalness:.6,roughness:.38}),nadeSmoke:e({color:5002592,metalness:.3,roughness:.5}),nadeBand:e({color:14206026,roughness:.6}),nadeBandW:e({color:14606046,roughness:.6}),c4:e({color:13616804,roughness:.85}),c4tape:e({color:3093560,roughness:.55}),pcb:e({color:2052400,roughness:.5}),lcd:e({color:8454e3,emissive:5308224,emissiveIntensity:1.2}),wireR:e({color:11542560,roughness:.5}),wireB:e({color:2113712,roughness:.5}),wireY:e({color:12628e3,roughness:.5})},dl}var vo=class{constructor(){this.root=new ce,this.cur=this.root,this.M=lf()}into(t){return this.cur=t||this.root,this}sub(t){let e=new ce;return e.name=t,this.root.add(e),e}add(t,e,n=0,s=0,r=0,o=0,a=0,l=0){let c=new Zt(t,typeof e=="string"?this.M[e]:e);return c.position.set(n,s,r),c.rotation.set(o,a,l),c.userData.part=!0,this.cur.add(c),c}ext(t,e,n,s=0,r=.0018,o=null){let a=new $r;a.moveTo(t[0][0],t[0][1]);for(let h=1;h<t.length;h++)a.lineTo(t[h][0],t[h][1]);if(a.closePath(),o)for(let h of o){let d=new ar;d.moveTo(h[0][0],h[0][1]);for(let u=1;u<h.length;u++)d.lineTo(h[u][0],h[u][1]);d.closePath(),a.holes.push(d)}let l=Math.max(5e-4,e-r*2),c=new Fa(a,{depth:l,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:4});return c.translate(0,0,-l/2),c.rotateY(Math.PI/2),this.add(c,n,s)}tube(t,e,n,s,r,o=0,a=16,l=t){let c=new fe(l,t,Math.abs(n-e),a);return c.rotateX(-Math.PI/2),this.add(c,r,o,s,-(e+n)/2)}lathe(t,e,n,s=0,r=20){let o=t.map(([l,c])=>new q(c,l)),a=new li(o,r);return a.rotateX(-Math.PI/2),this.add(a,n,s,e,0)}box(t,e,n,s,r,o,a=0,l=.003,c=0){let h=new un(n,e,t,2,Math.min(l,n/2-1e-4,e/2-1e-4,t/2-1e-4));return this.add(h,o,a,r,-s,c)}rail(t,e,n,s="parker",r=.021){this.box(e-t,.006,r,(t+e)/2,n+.003,s,0,.001);let o=Math.floor((e-t)/.01),a=[];for(let l=0;l<o;l++){let c=new Se(r+.003,.004,.005);c.translate(0,n+.008,-(t+.005+l*.01)),a.push(c)}this.add(es(a),s)}curvedMag(t,e,n,s,r,o,a,l=0,c=!0){let d=[],u=[],f=t,g=l,x=e/10;for(let M=0;M<=10;M++){let b=M/10,y=r*b,C=n+(s-n)*b,T=Math.cos(y),S=Math.sin(y);d.push([f+T*C/2,g+S*C/2]),u.push([f-T*C/2,g-S*C/2]),f+=Math.sin(y)*x,g-=Math.cos(y)*x}let m=d.concat(u.reverse()),p=this.ext(m,o,a,0,.002);if(c){let M=t,b=l;for(let y=0;y<10;y++){let C=r*(y/10);M+=Math.sin(C)*x,b-=Math.cos(C)*x,y%3===1&&this.box(.008,.008,o+.003,M-Math.cos(C)*n*.15,b,a,0,.002,C)}}return p}scope(t,e,n,s=.0145,r=.024,o=.02,a="blued"){let l=e-t;this.lathe([[t,0],[t,o*.82],[t+.005,o],[t+l*.16,o],[t+l*.24,s],[t+l*.68,s],[t+l*.8,r],[e,r],[e,r*.85],[e-.004,0]],n,a,0,24),this.box(.03,.02,.022,t+l*.46,n+s+.006,a,0,.004),this.tube(.009,t+l*.42,t+l*.5,n,a,s+.006,12);let c=this.add(new Yi(r*.82,24),"lens",0,n,-(e+5e-4));c.rotation.y=Math.PI,this.add(new Yi(o*.75,24),"lens",0,n,-(t-5e-4))}ring(t,e,n,s="parker",r=.03){this.tube(n+.004,t-.006,t+.006,e,s,0,16),this.box(.012,r,.012,t,e-n-r/2+.004,s,0,.002)}sights(t,e,n,s="parker"){this.box(.012,.012,.016,t,n+.006,s,0,.002),this.box(.004,.014,.003,e,n+.007,s,0,.001)}done(t){return Object.assign(this.root.userData,t),this.root}},at=(i,t,e=0)=>new A(e,t,-i);function ws(i,t){let{L:e=.19,H:n=.033,sl:s="blued",fr:r="poly",w:o=.026,sil:a=!1,chunky:l=!1,gripMat:c=r}=t,h=-.045,d=h+e,u=.014;i.ext([[h,u],[d-.004,u],[d,u+.008],[d,u+n-.006],[d-.01,u+n],[h+.004,u+n],[h,u+n-.006]],o,s,0,.002);for(let m=0;m<7;m++)i.box(.0025,n*.7,o+.0012,h+.008+m*.006,u+n*.5,s,0,8e-4);i.box(.028,.008,.002,h+e*.5,u+n-.008,"steel",o/2+5e-4,.001),i.sights(h+.01,d-.012,u+n),i.tube(.0068,d-.01,d+.002,u+n*.6,"steel",0,12);let f=u-.002;i.ext([[h+.01,f+.004],[d-.006,f+.004],[d-.006,f-.01],[h+.075,f-.012],[h+.07,f-.03],[h+.04,f-.033],[h+.036,f-.012],[h+.01,f-.01]],o*.92,r,0,.0015,[[[h+.043,f-.011],[h+.068,f-.011],[h+.065,f-.028],[h+.045,f-.029]]]),i.box(.004,.016,.006,h+.055,f-.017,"steel",0,.001,-.3);let g=l?.11:.1;i.ext([[h+.038,f-.005],[h+.03,f-g*.95],[h+.026,f-g],[h-.012,f-g],[h-.014,f-g*.9],[h+0,f-.004],[h-.004,f+.002]],o*1.08,c,0,.003);for(let m=0;m<6;m++)i.box(.03,.0025,o*1.08+.002,h+.014-m*.0028,f-.025-m*.012,c,0,.001,-.2);i.box(.04,.006,o*1.1,h+.007,f-g-.002,"steel",0,.002,-.2),i.box(.012,.006,.004,h+.06,u-.001,"steel",-o/2-.001,.001),t.hammer&&i.box(.008,.014,.008,h-.002,u+n*.4,"steel",0,.002,.5);let x=d+.002;return a&&(i.lathe([[x,0],[x,.014],[x+.004,.016],[x+.13,.016],[x+.134,.012],[x+.134,0]],u+n*.6,"poly"),x+=.134),i.done({grip:at(h+.012,f-.045),fore:at(h+.008,f-.06,-.012),muzzle:at(x+.01,u+n*.6),eject:at(h+e*.5,u+n,.01),gripAngle:.3,foreKind:"pistol",type:"pistol",slide:null})}function _y(i){let o=i.sub("slide");i.into(o),i.ext([[-.05,.016],[-.05+.25,.016],[-.05+.25,.016+.04-.004],[-.05+.25-.012,.016+.04],[-.05+.01,.016+.04],[-.05,.016+.04-.01]],.032,"blued",0,.002),i.box(.25*.8,.006,.012,-.05+.25*.55,.016+.04+.002,"blued",0,.001);for(let l=0;l<6;l++)i.box(.003,.04*.6,.032+.0012,-.05+.008+l*.007,.016+.04*.5,"blued",0,.001);i.box(.04,.003,.032+.002,-.05+.25*.62,.016+.012,"alloy",0,.001),i.into(),i.tube(.0085,-.05+.25,-.05+.25+.003,.016+.04*.62,"steel",0,12),i.sights(-.05+.012,-.05+.25-.01,.016+.04+.004);let a=.016-.002;i.ext([[-.05+.012,a+.004],[-.05+.25-.02,a+.004],[-.05+.25-.02,a-.012],[-.05+.09,a-.013],[-.05+.084,a-.036],[-.05+.05,a-.04],[-.05+.045,a-.012],[-.05+.01,a-.01]],.032*.9,"parker",0,.0015,[[[-.05+.053,a-.012],[-.05+.082,a-.012],[-.05+.078,a-.033],[-.05+.055,a-.035]]]),i.box(.005,.018,.006,-.05+.066,a-.02,"steel",0,.001,-.3),i.ext([[-.05+.047,a-.005],[-.05+.038,a-.11],[-.05-.012,a-.112],[-.05-.015,a-.1],[-.05+0,a-.004]],.032*1.12,"rubber",0,.004);for(let l=0;l<7;l++)i.box(.036,.003,.032*1.12+.002,-.05+.016-l*.0027,a-.022-l*.012,"rubber",0,.001,-.18);return i.box(.008,.016,.01,-.05-.002,.016+.04*.4,"steel",0,.002,.5),i.done({grip:at(-.05+.016,a-.047),fore:at(-.05+.01,a-.065,-.014),muzzle:at(-.05+.25+.012,.016+.04*.62),eject:at(-.05+.25*.5,.016+.04,.012),gripAngle:.25,foreKind:"pistol",type:"pistol"})}function by(i,t,e=!1){i.ext([[-.12,0],[.2,0],[.2,.05],[.17,.062],[-.08,.064],[-.12,.05]],.034,"parker",0,.002),i.ext([[-.11,.052],[.165,.058],[.165,.07],[-.06,.074],[-.11,.066]],.03,"parker",0,.003),i.box(.12,.012,.002,.04,.048,"steel",.0175,.001),i.box(.09,.012,.004,0,.034,"steel",.0185,.002);for(let s=0;s<4;s++)i.box(.004,.003,.0362,-.09+s*.006,.006,"steel",0,.001);if(i.ext([[0,.002],[.075,.002],[.075,-.004],[.065,-.03],[0,-.03],[0,-.025],[.06,-.025],[.068,-.004],[0,-.004]],.008,"steel",0,.001),i.box(.006,.02,.006,.04,-.012,"steel",0,.001,-.25),i.ext([[-.04,0],[0,0],[-.025,-.1],[-.04,-.105],[-.065,-.1]],.03,t?"wood":"polyLight",0,.004),i.box(.05,.012,.026,.2,.07,"parker",0,.002),i.box(.012,.012,.016,.2,.082,"parker",0,.002),e){i.ext([[.19,-.002],[.42,.004],[.42,.05],[.19,.055]],.042,"polyLight",0,.006);for(let s=0;s<7;s++)i.box(.012,.008,.002,.23+s*.026,.03,"poly",.0215,.001)}else{i.ext([[.19,-.005],[.4,.002],[.41,.012],[.41,.042],[.19,.05]],.046,t?"wood":"polyLight",0,.006),i.ext([[.22,.056],[.38,.058],[.385,.072],[.22,.078]],.03,t?"wood":"polyLight",0,.006);for(let s=0;s<3;s++)i.box(.016,.01,.002,.25+s*.05,.065,"parker",.0155,.002)}i.tube(.0085,.38,.47,.068,"steel",0,12),i.box(.035,.035,.022,.46,.058,"parker",0,.004),i.tube(.0105,.19,.6,.045,"steel",0,16),i.box(.015,.03,.016,.57,.062,"parker",0,.003),i.box(.004,.022,.003,.57,.082,"parker",0,.001),i.lathe([[.6,0],[.6,.012],[.65,.012],[.655,.009],[.655,0]],.045,"steel",0,14),i.box(.015,.004,.026,.63,.05,"steel",0,.001);let n=i.sub("bolt");i.into(n),i.box(.012,.012,.022,.13,.052,"steel",.025,.004),i.box(.08,.006,.004,.09,.052,"steel",.017,.001),i.into()}function ef(i,t=!1){by(i,!t,t);let e=i.sub("mag");return i.into(e),i.curvedMag(.125,.2,.058,.05,.62,.026,t?"poly":"copper"),i.into(),t?(i.ext([[-.12,.05],[-.36,.045],[-.38,.032],[-.38,-.012],[-.36,-.02],[-.34,.02],[-.14,.012],[-.12,0]],.012,"steel",0,.003),i.box(.02,.07,.034,-.37,.016,"rubber",0,.006),i.box(.03,.04,.012,.2,.09,"parker",0,.003)):(i.ext([[-.12,.054],[-.42,.03],[-.425,.03],[-.425,-.085],[-.41,-.09],[-.12,-0],[-.12,.04]],.036,"wood",0,.005),i.box(.006,.12,.04,-.43,-.028,"steel",0,.002)),i.done({grip:at(-.03,-.045),fore:at(.31,0),muzzle:at(.66,.045),eject:at(.04,.055,.02),magPos:at(.17,-.12),gripAngle:.35,foreKind:"under",type:"rifle"})}function Sy(i,t="parker"){i.ext([[-.1,0],[.11,0],[.12,-.01],[.17,-.01],[.17,.034],[-.1,.034]],.026,t,0,.002),i.ext([[.1,0],[.17,0],[.17,-.03],[.1,-.03]],.03,t,0,.002),i.ext([[-.1,.034],[.2,.034],[.2,.068],[-.1,.068]],.028,t,0,.002),i.rail(-.08,.19,.068,t),i.box(.07,.016,.002,.04,.05,"steel",.0145,.001),i.box(.018,.014,.012,-.03,.05,"steel",.017,.003),i.box(.012,.01,.004,0,.026,"steel",-.015,.002),i.ext([[0,0],[.08,0],[.08,-.006],[.072,-.03],[0,-.03],[0,-.025],[.066,-.025],[.074,-.006],[0,-.006]],.008,t,0,.001),i.box(.006,.02,.006,.04,-.012,"steel",0,.001,-.25),i.ext([[-.035,0],[0,0],[-.022,-.095],[-.035,-.1],[-.06,-.095]],.03,"poly",0,.004);for(let n=0;n<4;n++)i.box(.006,.004,.031,-.004-n*.006,-.02-n*.02,"poly",0,.001,-.25);let e=i.sub("bolt");i.into(e),i.box(.02,.008,.03,-.1,.064,t,0,.002),i.into()}function Ey(i,t){Sy(i),i.ext([[.2,.012],[.44,.014],[.44,.066],[.2,.068]],.04,"poly",0,.008),i.rail(.2,.44,.068);for(let s=0;s<6;s++)i.box(.022,.012,.002,.23+s*.035,.04,"polyLight",.0205,.003);i.tube(.0095,.44,.54,.045,"steel",0,16),i.box(.022,.05,.018,.5,.062,"parker",0,.003),i.box(.012,.04,.004,.5,.09,"parker",0,.001),i.box(.03,.02,.016,-.065,.08,"parker",0,.003);let e;if(t)i.lathe([[.54,0],[.54,.016],[.545,.0175],[.7,.0175],[.705,.014],[.705,0]],.045,"poly",0,20),e=.71;else{i.lathe([[.54,0],[.54,.011],[.585,.011],[.59,.008],[.59,0]],.045,"steel",0,12);for(let s=0;s<3;s++)i.box(.012,.003,.024,.565,.045+(s-1)*.006,"steel",0,.001);e=.6}let n=i.sub("mag");return i.into(n),i.curvedMag(.135,.17,.062,.058,.25,.022,"alloy",-.02),i.into(),i.tube(.014,-.1,-.27,.042,"poly",0,14),i.ext([[-.2,.062],[-.34,.058],[-.35,.05],[-.35,-.03],[-.33,-.035],[-.2,.012]],.036,"poly",0,.006),i.box(.012,.1,.038,-.35,.012,"rubber",0,.004),i.done({grip:at(-.03,-.045),fore:at(.32,.01),muzzle:at(e,.045),eject:at(.04,.05,.018),magPos:at(.18,-.14),gripAngle:.35,foreKind:"under",type:"rifle"})}function wy(i){i.ext([[-.12,-.002],[.2,-.002],[.2,.07],[-.12,.07]],.034,"poly",0,.004),i.ext([[0,-.002],[.08,-.002],[.075,-.03],[0,-.03]],.008,"poly",0,.001,[[[.006,-.008],[.068,-.008],[.064,-.024],[.006,-.024]]]),i.ext([[-.035,0],[0,0],[-.022,-.1],[-.06,-.1]],.032,"poly",0,.004),i.ext([[.2,.004],[.36,.01],[.36,.06],[.2,.066]],.044,"polyLight",0,.008);for(let n=0;n<5;n++)i.box(.016,.03,.002,.22+n*.028,.035,"poly",.0225,.003);i.tube(.0095,.36,.48,.045,"steel",0,14),i.lathe([[.48,0],[.48,.012],[.52,.012],[.525,0]],.045,"steel",0,12),i.rail(-.08,.16,.07),i.ring(-.04,.105,.016),i.ring(.08,.105,.016),i.scope(-.09,.14,.105,.016,.022,.02);let t=i.sub("mag");i.into(t),i.curvedMag(.13,.17,.06,.055,.3,.024,"tan"),i.into(),i.ext([[-.12,.06],[-.35,.05],[-.36,.035],[-.36,-.04],[-.345,-.045],[-.3,0],[-.14,.01],[-.12,0]],.032,"poly",0,.005,[[[-.17,.04],[-.3,.035],[-.29,.012],[-.17,.02]]]);let e=i.sub("bolt");return i.into(e),i.box(.014,.012,.028,.12,.05,"steel",.028,.004),i.into(),i.done({grip:at(-.03,-.045),fore:at(.28,.005),muzzle:at(.53,.045),eject:at(.04,.05,.02),magPos:at(.17,-.12),gripAngle:.35,foreKind:"under",type:"rifle",scopeY:.105})}function nf(i,t){let e=t?"olive":"parker";i.ext([[-.14,0],[.24,0],[.24,.066],[-.14,.066]],.034,e,0,.003);for(let r=0;r<2;r++)i.box(.34,.004,.002,.05,.02+r*.03,"steel",.0172,.001);i.ext([[0,0],[.08,0],[.075,-.03],[0,-.03]],.008,e,0,.001,[[[.006,-.006],[.068,-.006],[.064,-.024],[.006,-.024]]]),i.ext([[-.035,0],[0,0],[-.022,-.1],[-.06,-.1]],.032,t?"olive":"poly",0,.004),i.ext([[.24,.004],[.48,.012],[.48,.058],[.24,.066]],.048,t?"olive":"poly",0,.01);for(let r=0;r<8;r++)i.box(.01,.022,.002,.26+r*.026,.035,"poly",.0245,.003);i.tube(.011,.48,.72,.045,"steel",0,16),i.lathe([[.72,0],[.72,.014],[.78,.014],[.785,0]],.045,"steel",0,14);for(let r=0;r<4;r++)i.box(.03,.003,.03,.75,.035+r*.006,"steel",0,.001);i.box(.18,.008,.006,.6,.025,"steel",.012,.002),i.box(.18,.008,.006,.6,.025,"steel",-.012,.002),i.rail(-.1,.18,.066),i.ring(-.06,.108,.017),i.ring(.1,.108,.017),i.scope(-.11,.18,.108,.0165,.027,.021);let n=i.sub("mag");i.into(n),t?i.curvedMag(.15,.13,.06,.056,.2,.024,"tan"):i.curvedMag(.15,.1,.06,.058,.05,.026,"parker",0,!1),i.into(),i.ext([[-.14,.066],[-.24,.09],[-.4,.088],[-.43,.07],[-.43,-.06],[-.41,-.07],[-.36,-.03],[-.25,-.03],[-.2,0],[-.14,0]],.038,t?"olive":"poly",0,.006,[[[-.25,-.018],[-.34,-.018],[-.36,-.002],[-.3,.02],[-.25,.02]]]),i.box(.012,.14,.04,-.435,.01,"rubber",0,.004);let s=i.sub("bolt");return i.into(s),i.box(.016,.014,.03,.2,.055,"steel",-.03,.005),i.into(),i.done({grip:at(-.03,-.045),fore:at(.35,.005),muzzle:at(.79,.045),eject:at(.05,.05,.02),magPos:at(.19,-.11),gripAngle:.35,foreKind:"under",type:"sniper",scopeY:.108})}function sf(i,t){let e=t?"green":"poly";t?(i.ext([[.36,0],[.36,.04],[-.12,.045],[-.2,.08],[-.44,.08],[-.47,.06],[-.47,-.08],[-.44,-.09],[-.36,-.03],[-.16,-.03],[-.1,-.11],[-.05,-.11],[-.06,-.03],[-0,-.01],[.08,-.015],[.08,-.002]],.05,e,0,.008,[[[-.2,-.015],[-.34,-.015],[-.38,.02],[-.36,.05],[-.2,.05]],[[-.04,-.015],[-.085,-.02],[-.07,-.085],[-.055,-.085]]]),i.box(.014,.17,.05,-.475,-.005,"rubber",0,.004)):(i.ext([[.4,.004],[.4,.035],[-.1,.042],[-.18,.05],[-.42,.045],[-.43,.035],[-.43,-.07],[-.41,-.075],[-.12,-.02],[-.07,-.08],[-.04,-.085],[-.04,-.02],[.08,-.01],[.08,.004]],.04,e,0,.007),i.box(.012,.12,.04,-.435,-.015,"rubber",0,.004)),i.ext([[0,-.005],[.07,-.005],[.065,-.032],[.005,-.032]],.008,"steel",0,.001,[[[.008,-.009],[.06,-.009],[.057,-.027],[.009,-.027]]]),i.box(.005,.02,.006,.035,-.015,"steel",0,.001,-.25),i.tube(.016,-.1,.18,.05,"blued",0,18);let n=t?.74:.68;if(i.lathe([[.18,0],[.18,.013],[.3,.011],[n,.0085],[n,0]],.05,"blued",0,16),t){i.lathe([[n,0],[n,.014],[n+.06,.014],[n+.065,0]],.05,"blued",0,16);for(let o=0;o<3;o++)i.box(.008,.003,.03,n+.015+o*.016,.05,"steel",0,.001)}i.ring(-.05,.1,.019,"blued",.035),i.ring(.11,.1,.019,"blued",.035),i.scope(-.12,t?.24:.2,.1,.017,t?.03:.025,.022);let s=i.sub("mag");i.into(s),i.box(.07,.03,.03,.12,-.01,"steel",0,.003),i.into();let r=i.sub("bolt");return i.into(r),r.position.set(.016,.05,.05),i.add(new fe(.004,.004,.06,8),"steel",.03,-.02,0,0,0,Math.PI/2+.5),i.add(new Fe(.009,10,8),"steel",.056,-.034,0),i.into(),i.done({grip:at(-.07,-.05),fore:at(.24,-.005),muzzle:at(n+(t?.07:.01),.05),eject:at(.06,.06,.02),magPos:at(.12,-.1),gripAngle:.45,foreKind:"under",type:"sniper",scopeY:.1,boltAction:!0})}function Ty(i){i.ext([[-.32,-.02],[-.32,.06],[.24,.066],[.3,.05],[.3,0],[.1,-.015],[.08,-.02]],.044,"polyLight",0,.008),i.ext([[-.24,.062],[-.22,.12],[.18,.12],[.22,.066],[.17,.066],[.15,.1],[-.19,.1],[-.2,.064]],.018,"poly",0,.004),i.ext([[0,-.012],[.08,-.018],[.075,-.045],[0,-.045]],.008,"poly",0,.001,[[[.008,-.018],[.068,-.022],[.065,-.04],[.008,-.04]]]),i.ext([[-.035,-.01],[0,-.01],[-.022,-.11],[-.06,-.11]],.032,"poly",0,.004),i.tube(.01,.3,.46,.035,"steel",0,14),i.lathe([[.46,0],[.46,.012],[.5,.012],[.505,0]],.035,"steel",0,12),i.box(.12,.006,.006,.32,.03,"steel",.012,.002),i.box(.12,.006,.006,.32,.03,"steel",-.012,.002),i.box(.06,.012,.06,-.3,-.04,"rubber",0,.004);let t=i.sub("mag");i.into(t),i.curvedMag(-.16,.12,.06,.058,.1,.022,"alloy",-.015),i.into();let e=i.sub("bolt");return i.into(e),i.box(.03,.012,.012,.13,.11,"steel",0,.003),i.into(),i.done({grip:at(-.03,-.055),fore:at(.2,-.01),muzzle:at(.51,.035),eject:at(-.15,.04,.025),magPos:at(-.12,-.12),gripAngle:.35,foreKind:"under",type:"rifle",sightY:.125})}function Ay(i){i.ext([[-.36,-.035],[-.36,.05],[-.1,.06],[.14,.06],[.16,.045],[.16,-.005],[.1,-.012],[.03,-.012],[.02,-.09],[-.03,-.11],[-.09,-.11],[-.07,-.02],[-.1,-.035]],.05,"olive",0,.01,[[[0,-.012],[-.06,-.012],[-.075,-.095],[-.035,-.095],[.005,-.075]]]),i.box(.012,.09,.05,-.365,.005,"rubber",0,.004),i.tube(.011,.16,.42,.03,"steel",0,14),i.lathe([[.42,0],[.42,.013],[.47,.013],[.475,0]],.03,"steel",0,12),i.ext([[.2,.02],[.24,.02],[.235,-.07],[.205,-.07]],.028,"olive",0,.006),i.box(.05,.02,.04,.22,.02,"olive",0,.006),i.ext([[-.14,.06],[-.12,.085],[.06,.085],[.09,.06]],.028,"olive",0,.004),i.scope(-.16,.1,.1,.016,.022,.02,"olive");let t=i.sub("mag");i.into(t),i.curvedMag(-.2,.13,.058,.055,.2,.024,i.M.lens,-.02),i.into();let e=i.sub("bolt");return i.into(e),i.box(.012,.012,.01,0,.04,"steel",-.03,.003),i.into(),i.done({grip:at(-.035,-.05),fore:at(.22,-.035),muzzle:at(.48,.03),eject:at(-.25,.03,.03),magPos:at(-.18,-.13),gripAngle:.3,foreKind:"vertical",type:"rifle",scopeY:.1})}function Ry(i){i.ext([[-.12,-.02],[.24,-.02],[.24,.07],[-.12,.07]],.05,"parker",0,.004),i.ext([[-.11,.07],[.16,.07],[.15,.09],[-.1,.092]],.048,"parker",0,.004),i.rail(-.08,.14,.092),i.ext([[0,-.02],[.08,-.02],[.075,-.05],[0,-.05]],.01,"parker",0,.001,[[[.008,-.026],[.068,-.026],[.064,-.044],[.008,-.044]]]),i.ext([[-.035,-.02],[0,-.02],[-.022,-.12],[-.06,-.12]],.034,"poly",0,.004),i.ext([[.24,-.005],[.46,0],[.46,.05],[.24,.055]],.06,"poly",0,.01);for(let s=0;s<6;s++)i.box(.016,.03,.003,.27+s*.032,.025,"polyLight",.03,.004);i.tube(.012,.46,.78,.04,"steel",0,16),i.tube(.008,.46,.62,.018,"steel",0,10),i.lathe([[.78,0],[.78,.014],[.83,.014],[.835,0]],.04,"steel",0,14),i.box(.04,.05,.03,.66,.07,"parker",0,.004),i.box(.02,.012,.012,.25,.1,"steel",0,.003),i.box(.2,.01,.008,.66,0,"steel",.014,.002),i.box(.2,.01,.008,.66,0,"steel",-.014,.002),i.ext([[.36,.06],[.37,.13],[.44,.13],[.45,.06]],.014,"poly",0,.003,[[[.38,.07],[.385,.115],[.425,.115],[.43,.07]]]);let t=i.sub("mag");i.into(t),i.box(.11,.11,.09,.1,-.08,"olive",-.01,.01),i.box(.05,.012,.01,.1,-.06,"tan",-.056,.002);let e=[];for(let s=0;s<6;s++){let r=new fe(.0035,.0035,.03,6);r.rotateZ(Math.PI/2),r.translate(-.035+s*.002,-.02+s*.008,-(.08+s*.008)),e.push(r)}i.add(es(e),"brass"),i.into(),i.ext([[-.12,.06],[-.4,.04],[-.41,.03],[-.41,-.06],[-.39,-.07],[-.12,-.02]],.044,"poly",0,.006);let n=i.sub("bolt");return i.into(n),i.box(.02,.014,.03,.16,.04,"steel",.036,.004),i.into(),i.done({grip:at(-.03,-.065),fore:at(.34,-.005),muzzle:at(.84,.04),eject:at(.05,0,.03),magPos:at(.1,-.15),gripAngle:.35,foreKind:"under",type:"mg"})}function Cy(i){i.ext([[-.12,0],[.18,0],[.2,.018],[.2,.05],[-.12,.058]],.034,"parker",0,.004),i.box(.3,.008,.002,.03,.04,"steel",.0172,.001),i.box(.12,.01,.024,0,.065,"parker",0,.003),i.tube(.012,-.08,-.06,.07,"parker",0,14),i.ext([[0,0],[.07,0],[.065,-.025],[0,-.025]],.008,"poly",0,.001,[[[.006,-.005],[.06,-.005],[.057,-.02],[.006,-.02]]]),i.ext([[-.04,0],[0,0],[-.025,-.095],[-.065,-.095]],.032,"poly",0,.005),i.ext([[.2,.002],[.36,.01],[.37,.022],[.37,.046],[.2,.05]],.044,"poly",0,.012),i.tube(.008,.37,.41,.035,"steel",0,12),i.lathe([[.41,0],[.41,.011],[.43,.011],[.43,0]],.035,"steel",0,12),i.ring(.39,.06,.012,"parker",.02);let t=i.sub("mag");i.into(t),i.curvedMag(.11,.17,.034,.032,.5,.022,"alloy",0),i.into(),i.ext([[-.12,.05],[-.33,.045],[-.34,.03],[-.34,-.05],[-.32,-.055],[-.28,0],[-.14,.01],[-.12,0]],.034,"poly",0,.006,[[[-.16,.035],[-.28,.032],[-.26,.018],[-.16,.022]]]);let e=i.sub("bolt");return i.into(e),i.box(.014,.016,.03,.27,.06,"steel",-.012,.004),i.into(),i.done({grip:at(-.035,-.045),fore:at(.28,0),muzzle:at(.44,.035),eject:at(.06,.045,.02),magPos:at(.14,-.12),gripAngle:.35,foreKind:"under",type:"smg"})}function Py(i){i.ext([[-.12,-.01],[.22,-.01],[.26,.01],[.26,.06],[-.12,.066]],.042,"poly",0,.006),i.rail(-.06,.2,.066),i.ext([[0,-.01],[.075,-.01],[.07,-.035],[0,-.035]],.008,"poly",0,.001,[[[.006,-.014],[.064,-.014],[.061,-.03],[.006,-.03]]]),i.ext([[-.04,-.01],[0,-.01],[-.025,-.1],[-.065,-.1]],.034,"poly",0,.005);for(let n=0;n<4;n++)i.box(.03,.01,.002,.18-n*.04,.03,"polyLight",.0212,.003);i.tube(.009,.26,.31,.035,"steel",0,12),i.lathe([[.31,0],[.31,.012],[.33,.012],[.33,0]],.035,"steel",0,12);let t=i.sub("mag");i.into(t),i.ext([[.1,-.01],[.15,-.01],[.15,-.17],[.105,-.17]],.024,"poly",0,.003),i.into(),i.ext([[-.12,.05],[-.32,.045],[-.33,.035],[-.33,-.04],[-.31,-.045],[-.15,0],[-.12,0]],.03,"poly",0,.005,[[[-.16,.034],[-.29,.03],[-.28,.008],[-.17,.012]]]);let e=i.sub("bolt");return i.into(e),i.box(.016,.014,.03,.22,.05,"poly",-.014,.004),i.into(),i.done({grip:at(-.035,-.05),fore:at(.2,-.01),muzzle:at(.34,.035),eject:at(.05,.05,.02),magPos:at(.13,-.13),gripAngle:.35,foreKind:"under",type:"smg"})}function Iy(i){i.ext([[-.3,-.06],[-.3,.05],[-.25,.065],[.12,.065],[.18,.04],[.2,0],[.18,-.02],[.14,-.03],[.08,-.1],[.04,-.105],[.02,-.04],[-.06,-.04],[-.1,-.11],[-.14,-.11],[-.16,-.06]],.056,"poly",0,.012,[[[.12,-.03],[.075,-.088],[.05,-.088],[.04,-.035]],[[-.07,-.045],[-.1,-.095],[-.13,-.095],[-.12,-.05]]]),i.tube(.009,.2,.25,.02,"steel",0,12),i.box(.07,.014,.02,.05,.075,"poly",0,.004),i.box(.02,.012,.018,.05,.09,i.M.lens,0,.003);let t=i.sub("mag");i.into(t),i.box(.3,.018,.05,-.05,.072,new le({color:10133668,transparent:!0,opacity:.55,roughness:.1,metalness:.2}),0,.006),i.into();let e=i.sub("bolt");return i.into(e),i.box(.012,.01,.01,0,.03,"steel",.03,.003),i.into(),i.done({grip:at(-.11,-.07),fore:at(.07,-.06),muzzle:at(.26,.02),eject:at(-.2,-.06,0),magPos:at(-.05,.12),gripAngle:.25,foreKind:"pistol2",type:"smg"})}function Dy(i){i.ext([[-.08,-.01],[.17,-.01],[.17,.06],[-.08,.06]],.046,"parker",0,.003),i.box(.2,.003,.002,.045,.03,"steel",.0232,.001),i.box(.05,.016,.016,.04,.066,"steel",0,.003),i.tube(.008,.17,.22,.035,"steel",0,12),i.ext([[.07,-.01],[.12,-.01],[.12,-.03],[.07,-.035]],.006,"steel",0,.001,[[[.075,-.014],[.115,-.014],[.115,-.026],[.077,-.029]]]),i.ext([[-0,-.01],[.05,-.01],[.04,-.11],[-.01,-.11]],.034,"poly",0,.004);let t=i.sub("mag");i.into(t),i.ext([[.003,-.11],[.04,-.11],[.036,-.18],[0,-.18]],.024,"steel",0,.002),i.into(),i.ext([[.15,0],[.19,-.04],[.18,-.048],[.14,-.01]],.01,"steel",0,.001),i.box(.01,.02,.01,-.07,.07,"steel",0,.002);let e=i.sub("bolt");return i.into(e),i.box(.012,.012,.012,.08,.07,"steel",0,.003),i.into(),i.done({grip:at(.02,-.06),fore:at(.15,-.045),muzzle:at(.23,.035),eject:at(.05,.05,.025),magPos:at(.02,-.2),gripAngle:.1,foreKind:"strap",type:"smg"})}function Ly(i){i.ext([[-.06,-.01],[.16,-.01],[.18,.01],[.18,.055],[-.06,.058]],.042,"poly",0,.006),i.box(.18,.01,.02,.05,.064,"polyLight",0,.003),i.ext([[0,-.01],[.06,-.01],[.055,-.03],[0,-.03]],.008,"poly",0,.001,[[[.005,-.014],[.05,-.014],[.048,-.026],[.005,-.026]]]),i.ext([[-0,-.01],[.045,-.01],[.035,-.105],[-.012,-.105]],.032,"poly",0,.004);let t=i.sub("mag");i.into(t),i.ext([[.002,-.105],[.035,-.105],[.03,-.17],[-.002,-.17]],.024,"poly",0,.002),i.into(),i.ext([[.12,-.01],[.155,-.01],[.15,-.08],[.125,-.08]],.028,"poly",0,.006),i.lathe([[.18,0],[.18,.016],[.185,.018],[.33,.018],[.335,.012],[.335,0]],.032,"poly",0,20);let e=i.sub("bolt");return i.into(e),i.box(.01,.01,.01,0,.065,"steel",0,.003),i.into(),i.done({grip:at(.015,-.055),fore:at(.137,-.05),muzzle:at(.34,.032),eject:at(.06,.05,.02),magPos:at(.02,-.19),gripAngle:.15,foreKind:"vertical",type:"smg"})}function Uy(i){i.ext([[-.12,-.005],[.12,-.005],[.12,.064],[-.1,.066],[-.12,.05]],.034,"blued",0,.004),i.box(.08,.02,.002,.03,.045,"steel",.0172,.001),i.ext([[0,-.005],[.075,-.005],[.07,-.03],[0,-.03]],.008,"blued",0,.001,[[[.006,-.009],[.064,-.009],[.061,-.025],[.006,-.025]]]),i.box(.006,.02,.006,.035,-.014,"steel",0,.001,-.25),i.tube(.012,.12,.66,.045,"blued",0,16),i.tube(.011,.12,.58,.016,"blued",0,14),i.box(.012,.012,.03,.58,.03,"blued",0,.003),i.box(.5,.006,.008,.38,.06,"steel",0,.002),i.box(.005,.008,.005,.655,.064,i.M.redDot,0,.001);let t=i.sub("pump");i.into(t),i.ext([[.2,-.004],[.4,-.004],[.41,.004],[.41,.032],[.2,.036]],.05,"poly",0,.01);for(let e=0;e<9;e++)i.box(.006,.026,.052,.225+e*.019,.015,"poly",0,.002);return i.into(),i.ext([[-.12,.05],[-.42,.032],[-.43,.025],[-.43,-.09],[-.41,-.095],[-.2,-.03],[-.13,-.11],[-.075,-.11],[-.06,-.06],[-.04,-.005],[-.12,-.005]],.036,"poly",0,.005,[[[-.075,-.02],[-.13,-.025],[-.155,-.075],[-.11,-.085]]]),i.box(.012,.13,.04,-.435,-.03,"rubber",0,.004),i.done({grip:at(-.1,-.055),fore:at(.3,-.006),muzzle:at(.67,.045),eject:at(.03,.05,.02),magPos:at(.05,-.04),gripAngle:.55,foreKind:"pump",type:"shotgun",pump:!0})}function Ny(i){i.ext([[-.12,-.005],[.14,-.005],[.14,.066],[-.12,.066]],.036,"parker",0,.004),i.rail(-.1,.12,.066),i.ext([[0,-.005],[.075,-.005],[.07,-.03],[0,-.03]],.008,"parker",0,.001,[[[.006,-.009],[.064,-.009],[.061,-.025],[.006,-.025]]]),i.ext([[-.035,-.005],[0,-.005],[-.022,-.1],[-.06,-.1]],.032,"poly",0,.004),i.tube(.012,.14,.64,.048,"parker",0,16),i.tube(.012,.14,.56,.018,"parker",0,14),i.ext([[.16,-.008],[.44,-.008],[.44,.064],[.16,.064]],.05,"poly",0,.01);for(let e=0;e<5;e++)i.box(.03,.016,.003,.19+e*.05,.03,"polyLight",.0255,.004);i.box(.03,.02,.02,.62,.07,"parker",0,.003),i.tube(.014,-.12,-.3,.035,"poly",0,14),i.ext([[-.2,.06],[-.4,.05],[-.41,.04],[-.41,-.07],[-.39,-.075],[-.2,0]],.036,"poly",0,.006,[[[-.23,.04],[-.36,.035],[-.35,0],[-.23,.014]]]),i.box(.012,.13,.04,-.415,-.01,"rubber",0,.004);let t=i.sub("bolt");return i.into(t),i.box(.02,.012,.03,.08,.04,"steel",.022,.004),i.into(),i.done({grip:at(-.03,-.05),fore:at(.3,-.008),muzzle:at(.65,.048),eject:at(.04,.05,.02),magPos:at(.05,-.04),gripAngle:.35,foreKind:"under",type:"shotgun"})}function zy(i){i.ext([[0,-.012],[.16,-.01],[.2,.004],[.17,.014],[.12,.018],[0,.016]],.005,"blade",0,.0012),i.box(.12,.003,.0055,.07,.016,"steel",0,.001);for(let t=0;t<6;t++)i.box(.004,.006,.0058,.05+t*.008,.019,"steel",0,.001);i.box(.012,.05,.022,-.006,0,"steel",0,.003),i.lathe([[-.012,0],[-.012,.014],[-.03,.013],[-.06,.0145],[-.1,.014],[-.115,.016],[-.125,.012],[-.125,0]],0,"rubber",0,14);for(let t=0;t<6;t++)i.tube(.0152,-.025-t*.013,-.029-t*.013,0,"rubber",0,14);return i.tube(.016,-.125,-.135,0,"steel",0,14),i.done({grip:at(-.06,0),fore:at(-.06,0),muzzle:at(.2,0),eject:at(0,0),gripAngle:0,foreKind:"none",type:"knife",knifeGrip:!0})}function Oy(i,t){if(t==="he"){i.add(new Fe(.034,20,16),"nadeOlive",0,0,0).scale.set(1,1.22,1);for(let r=0;r<3;r++)i.add(new yn(.034-Math.abs(r-1)*.008,.0015,6,24),"nadeOlive",0,(r-1)*.022,0,Math.PI/2);i.add(new fe(.012,.014,.02,12),"steel",0,.045,0)}else{let r=t==="flash"?"nadeGrey":"nadeSmoke";if(i.add(new fe(.025,.025,.11,18),r,0,0,0),t==="flash")for(let o=0;o<4;o++)for(let a=0;a<6;a++)i.add(new fe(.004,.004,.003,8),"poly",Math.cos(a)*.0245,-.03+o*.02,Math.sin(a)*.0245,0,-a,Math.PI/2);i.add(new fe(.0255,.0255,.012,18),t==="flash"?"nadeBandW":"nadeBand",0,.03,0),i.add(new fe(.012,.016,.02,12),"steel",0,.064,0)}let e=t==="he"?.05:.068,n=i.add(new un(.012,.075,.004,1,.0015),"steel",0,e-.032,-.03);n.rotation.x=-.12;let s=i.sub("pin");return i.into(s),i.add(new yn(.011,.0015,6,18),"steel",.022,e,0,0,Math.PI/2,0),i.into(),i.done({grip:at(0,-.01),fore:at(0,e,.03),muzzle:at(0,0),eject:at(0,0),gripAngle:0,foreKind:"pin",type:"grenade",nade:!0})}function By(i){for(let t=0;t<3;t++)i.box(.2,.034,.05,0,0+t*0,i.M.c4,(t-1)*.052,.004);for(let t of[-.06,.06])i.box(.025,.037,.16,t,0,"c4tape",0,.002);i.box(.09,.012,.07,0,.024,"pcb",0,.002),i.box(.04,.004,.035,.022,.031,"lcd",0,.001);for(let t=0;t<4;t++)for(let e=0;e<3;e++)i.box(.008,.005,.009,-.014-t*.01,.031,"poly",-.012+e*.012,.0015);return i.tube(.002,-.08,.05,.026,"wireR",.03,6),i.tube(.002,-.08,.04,.028,"wireB",.034,6),i.tube(.002,-.05,.06,.03,"wireY",-.032,6),i.done({grip:at(-.05,-.02,.05),fore:at(-.05,-.02,-.05),muzzle:at(0,0),eject:at(0,0),gripAngle:0,foreKind:"c4",type:"c4"})}function cf(i){let t=new Map,e=[];for(let n of i.children){if(!n.isMesh||!n.userData.part||n.material.transparent)continue;n.updateMatrix();let s=n.geometry.clone().applyMatrix4(n.matrix);for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);s.attributes.uv||s.setAttribute("uv",new Ie(new Float32Array(s.attributes.position.count*2),2));let r=s.index?s.toNonIndexed():s;t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(r),e.push(n)}for(let n of e)i.remove(n),n.geometry.dispose();for(let[n,s]of t)i.add(new Zt(es(s,!1),n));for(let n of i.children)n.isMesh||cf(n)}var S0=new Map;function rf(i,t){let e=je[i],n=new vo;switch(e.model||e.type){case"knife":return zy(n);case"grenade":return Oy(n,i);case"c4":return By(n);case"pistol":return i==="glock"?ws(n,{L:.186,H:.03,sl:"blued",fr:"poly",w:.025}):i==="usp"?ws(n,{L:.2,H:.034,sl:"blued",fr:"poly",w:.027,sil:t,hammer:!0}):i==="p228"?ws(n,{L:.18,H:.032,sl:"blued",fr:"parker",gripMat:"poly",w:.026,hammer:!0}):ws(n,{L:.2,H:.03,sl:"alloy",fr:"poly",w:.026});case"deagle":return _y(n);case"elite":{let s=new ce,r=ws(new vo,{L:.21,H:.03,sl:"alloy",fr:"parker",gripMat:"wood",w:.025,hammer:!0}),o=ws(new vo,{L:.21,H:.03,sl:"alloy",fr:"parker",gripMat:"wood",w:.025,hammer:!0});return r.position.x=.09,o.position.x=-.09,s.add(r,o),s.userData={...r.userData,grip:r.userData.grip.clone().add(r.position),fore:o.userData.grip.clone().add(o.position),muzzle:r.userData.muzzle.clone().add(r.position),muzzle2:o.userData.muzzle.clone().add(o.position),eject:r.userData.eject.clone().add(r.position),foreKind:"dual",dual:o},s}case"shotgun":return Uy(n);case"autoshotgun":return Ny(n);case"mac10":return Dy(n);case"tmp":return Ly(n);case"mp5":return Cy(n);case"ump":return Py(n);case"p90":return Iy(n);case"galil":return ef(n,!0);case"ak":return ef(n,!1);case"famas":return Ty(n);case"m4":return Ey(n,t);case"sg552":return wy(n);case"aug":return Ay(n);case"scout":return sf(n,!1);case"awp":return sf(n,!0);case"g3":return nf(n,!1);case"sg550":return nf(n,!0);case"m249":return Ry(n);default:return ws(n,{})}}function Ts(i,t={}){typeof t=="boolean"&&(t={silenced:t});let e=!!t.silenced;if(t.world){let n=i+(e?"s":"");if(!S0.has(n)){let o=rf(i,e);cf(o),S0.set(n,o)}let s=S0.get(n),r=s.clone(!0);return r.userData={...s.userData},r}return rf(i,e)}var Fy={T:{sleeve:()=>xo(4868915),glove:3814960,cuff:2763300},CT:{sleeve:()=>xo(2042426),glove:2763824,cuff:1053720}};function Hy(i){let t=cl(i);return new le({map:t.map,normalMap:t.normalMap,normalScale:new q(.35,.35),roughness:.7,color:11579568})}function E0(i,t=1,e=.017){let n=new ce,s=(o,a,l,c)=>new un(o,a,l,2,c),r=(o,a,l,c,h=0,d=0,u=0)=>{let f=new Zt(o,i);return f.position.set(a*t,l,c),f.rotation.set(h,d*t,u*t),n.add(f),f};r(s(.03,.086,.07,.012),e+.012,0,.012,0,.35,0);for(let o=0;o<4;o++){let a=.03-o*.021;r(s(.024,.019,.03,.008),e*.55,a,-e-.006,0,-.5,0),r(s(.026,.018,.022,.008),-e*.45,a-.002,-e*.9,0,.6,0),r(s(.02,.017,.016,.007),-e-.004,a-.003,-.002,0,1.3,0)}return r(s(.02,.022,.05,.009),-e*.3,.05,.012,-.4,-.6,0),r(s(.018,.02,.03,.008),-e-.004,.04,-.012,-.2,-.2,0),n.scale.setScalar(.9),n.userData.wrist=new A((e+.022)*t,.07,.06),n}function of(i,t,e,n){let s=new ce,r=new ce;s.add(r);let o=new ce;o.position.y=-e,r.add(o);let a=new Zt(new fe(.046,.036,n,14),i);a.position.y=-n/2,o.add(a);let l=new Zt(new Fe(.047,14,10),i);o.add(l);for(let h=0;h<3;h++){let d=new Zt(new yn(.043-h*.002,.005,6,16),i);d.rotation.x=Math.PI/2,d.position.y=-n*(.25+h*.12),o.add(d)}let c=new Zt(new fe(.037,.035,.035,14),t);return c.position.y=-n+.02,o.add(c),{sh:s,upper:r,lower:o,upperLen:e,lowerLen:n}}function af(i,t,e){let n=i.sh.position,s=i.upperLen,r=i.lowerLen,o=new A().copy(t).sub(n),a=o.length();a=Math.max(.05,Math.min(s+r-.001,a)),o.normalize();let l=(s*s+a*a-r*r)/(2*s*a),c=Math.sqrt(Math.max(0,1-l*l)),h=e.clone().addScaledVector(o,-e.dot(o)).normalize(),d=n.clone().addScaledVector(o,s*l).addScaledVector(h,s*c),u=d.clone().sub(n).normalize(),g=n.clone().addScaledVector(o,a).sub(d).normalize(),x=new A(0,-1,0),m=new Ae().setFromUnitVectors(x,u);i.upper.quaternion.copy(m);let p=new Ae().setFromUnitVectors(x,g);i.lower.quaternion.copy(m.clone().invert().multiply(p))}var fl=class{constructor(){this.scene=new qi,this.camera=new ln(54,1,.01,10),this.scene.add(this.camera),this.hemi=new cr(16773852,6969928,1.1),this.scene.add(this.hemi),this.sun=new Zi(16773336,2.2),this.sun.position.set(.6,1.4,.4),this.scene.add(this.sun),this.fill=new Zi(12110079,.5),this.fill.position.set(-1,.3,-.5),this.scene.add(this.fill),this.flashLight=new ci(16756832,0,1.2,2),this.scene.add(this.flashLight),this.rig=new ce,this.scene.add(this.rig),this.key=null,this.gun=null,this.bob=0,this.kick=0,this.swayX=0,this.swayY=0,this.knifeAnim=0,this.knifeSide=1,this.cycleAnim=0,this.cycleDur=.5,this.landDip=0,this.prevGround=!0,this.prevVy=0,this.tilt=0,this.flashUntil=0;let t=new ai({map:hl(),color:16769184,transparent:!0,blending:xn,depthWrite:!1});this.flash=new Ti(t),this.flash.scale.set(.13,.13,1);let e=new vn({map:Jd(),color:16765072,transparent:!0,blending:xn,depthWrite:!1,side:$e});this.flashSide=new ce;for(let s=0;s<2;s++){let r=new Zt(new Be(.22,.055),e);r.rotation.set(0,Math.PI/2,s*Math.PI/2),r.position.z=-.1,r.rotation.order="ZYX",this.flashSide.add(r)}this.flashGroup=new ce,this.flashGroup.add(this.flash,this.flashSide),this.flashGroup.visible=!1,this.brass=[];let n=new fe(.0045,.0045,.022,8);this.brassGeo=n,this.shellGeo=new fe(.009,.009,.06,10),this.brassMat=lf().brass,this.shellMat=new le({color:10491928,roughness:.5})}setEnvironment(t){this.scene.environment=t,this.scene.environmentIntensity=.7}setFlashTexture(){}setWeapon(t){let e=t.curId(),n=t.curGun(),s=!!(n&&n.silenced),r=e+":"+t.team+":"+(s?1:0);if(r===this.key)return;this.key=r,this.rig.clear(),this.vmCache=this.vmCache||new Map;let o=this.vmCache.get(r);if(o){Object.assign(this,o),this.mag&&this.magHome&&this.mag.position.copy(this.magHome),this.boltObj&&(this.boltObj.position.copy(this.boltHome),this.boltObj.rotation.copy(this.boltRot)),this.leftHand&&this.leftHome&&this.leftHand.position.copy(this.leftHome),this.flashGroup.position.copy(this.ud.muzzle),this.model.add(this.flashGroup),this.flashGroup.scale.setScalar(o.flashScale),this.rig.add(this.gun),this.cycleAnim=0,this.kick=0,this.drawStart=performance.now();return}let a=je[e],l=Ts(e,{silenced:s}),c=l.userData;this.ud=c,this.def=a,this.model=l;let h=Fy[t.team],d=h.sleeve(),u=new le({map:d.map,normalMap:d.normalMap,roughness:.95}),f=Hy(h.glove),g=new le({color:h.cuff,roughness:.9}),x=new ce;x.add(l),this.mag=l.getObjectByName("mag"),this.magHome=this.mag?this.mag.position.clone():null,this.boltObj=l.getObjectByName("bolt"),this.boltHome=this.boltObj?this.boltObj.position.clone():null,this.boltRot=this.boltObj?this.boltObj.rotation.clone():null,this.pump=l.getObjectByName("pump"),this.pin=l.getObjectByName("pin");let m=E0(f,1,a.type==="knife"?.015:.017);m.position.copy(c.grip),c.knifeGrip?m.rotation.set(-Math.PI/2,0,-.2):c.nade?m.rotation.set(0,0,0):c.type==="c4"?m.rotation.set(0,0,Math.PI/2):m.rotation.set(c.gripAngle||.3,0,0),l.add(m);let p=null,M=c.foreKind;M&&M!=="none"&&M!=="pin"&&(p=E0(f,-1,.02),p.position.copy(c.fore),M==="under"||M==="pump"?p.rotation.set(-Math.PI/2,0,-Math.PI/2-.25):M==="vertical"?p.rotation.set(.1,0,0):M==="pistol"?p.rotation.set(.35,0,0):M==="dual"?p.rotation.set(c.gripAngle||.3,0,0):M==="pistol2"?p.rotation.set(.2,0,0):M==="strap"?p.rotation.set(-Math.PI/2,0,-Math.PI/2-.25):M==="c4"&&p.rotation.set(0,0,-Math.PI/2),(M==="pump"&&this.pump?this.pump:l).add(p),this.leftHome=p.position.clone(),this.leftParent=p.parent),M==="pin"&&(p=E0(f,-1,.006),p.position.copy(c.fore).add(new A(-.03,0,0)),p.rotation.set(0,0,.6),l.add(p),this.leftHome=p.position.clone(),this.leftParent=l),this.rightHand=m,this.leftHand=p,this.armR=of(u,g,.36,.34),this.armL=p?of(u,g,.36,.34):null,x.add(this.armR.sh),this.armL&&x.add(this.armL.sh),x.traverse(C=>{C.isMesh&&(C.castShadow=!1,C.receiveShadow=!1,C.frustumCulled=!1)}),this.flashGroup.position.copy(c.muzzle),l.add(this.flashGroup);let b=a.type==="rifle"||a.type==="mg"||a.type==="sniper"||a.type==="shotgun";this.flashGroup.scale.setScalar(s?.35:b?1.25:.8);let y=a.type;this.base=y==="pistol"?new A(.105,-.125,-.38):y==="knife"?new A(.15,-.15,-.33):y==="grenade"?new A(.14,-.14,-.34):y==="c4"?new A(0,-.2,-.4):e==="p90"?new A(.14,-.1,-.36):e==="mac10"||e==="tmp"?new A(.13,-.12,-.34):y==="sniper"?new A(.15,-.165,-.3):new A(.15,-.155,-.3),e==="elite"&&this.base.set(0,-.125,-.38),this.baseRot=y==="knife"?new Ve(.15,.25,.1):y==="grenade"?new Ve(.2,.2,0):new Ve(0,.035,0),this.shR=y==="grenade"||y==="knife"?new A(.3,-.85,-.2):new A(.26,-.55,.05),this.shL=new A(-.12,-.58,-.1),y==="pistol"&&e!=="elite"&&this.shL.set(-.05,-.58,0),e==="elite"&&(this.shR.set(.22,-.56,0),this.shL.set(-.22,-.56,0)),this.armR.sh.position.copy(this.shR),this.armL&&this.armL.sh.position.copy(this.shL),this.gun=x,this.rig.add(x),this.cycleAnim=0,this.kick=0,this.drawStart=performance.now(),this.vmCache.set(r,{ud:c,def:a,model:l,gun:x,mag:this.mag,magHome:this.magHome,boltObj:this.boltObj,boltHome:this.boltHome,boltRot:this.boltRot,pump:this.pump,pin:this.pin,rightHand:m,leftHand:p,leftHome:this.leftHome,leftParent:this.leftParent,armR:this.armR,armL:this.armL,base:this.base,baseRot:this.baseRot,shR:this.shR,shL:this.shL,flashScale:this.flashGroup.scale.x})}fire(){this.kick=1,this.flashUntil=performance.now()+42,this.flash.material.rotation=Math.random()*6,this.flashSide.rotation.z=Math.random()*3;let t=this.def;t&&(t.bolt||this.ud&&this.ud.pump)&&(this.cycleAnim=1,this.cycleDur=Math.max(.4,(t.cycle||1)*.8)),t&&t.type!=="knife"&&t.type!=="grenade"&&!(this.ud&&(this.ud.pump||this.ud.boltAction))&&this.ejectBrass(!1)}ejectBrass(t){if(!this.model||this.brass.length>24)return;let e=new Zt(t?this.shellGeo:this.brassGeo,t?this.shellMat:this.brassMat);e.frustumCulled=!1,this.model.updateMatrixWorld(!0),e.position.copy(this.model.localToWorld(this.ud.eject.clone())),this.scene.add(e),this.brass.push({m:e,v:new A(.9+Math.random()*.5,.9+Math.random()*.4,.2+Math.random()*.3),w:new A(Math.random()*20,Math.random()*20,Math.random()*20),t:0})}knife(t=1){this.knifeAnim=1,this.knifeSide=t}update(t,e,n,s,r){if(!this.gun)return;let o=e.curDef(),a=Math.hypot(e.vel.x,e.vel.z),l=e.onGround?1:0;l&&!this.prevGround&&(this.landDip=Math.min(1,Math.abs(this.prevVy)/8)),this.prevGround=!!l,this.prevVy=e.vel.y,this.landDip=Math.max(0,this.landDip-t*4),this.bob+=t*a*1.55*l;let c=Math.min(1,a/6)*l,h=Math.min(1,t*9);this.swayX+=(Math.max(-.05,Math.min(.05,-s*5e-4))-this.swayX)*h,this.swayY+=(Math.max(-.05,Math.min(.05,r*5e-4))-this.swayY)*h;let d=Math.cos(e.yaw),u=Math.sin(e.yaw),f=e.vel.x*d-e.vel.z*u;this.tilt+=(-f/6*.06-this.tilt)*h,this.kick=Math.max(0,this.kick-t*11),this.knifeAnim=Math.max(0,this.knifeAnim-t*3.2),this.cycleAnim=Math.max(0,this.cycleAnim-t/this.cycleDur);let g=0,x=0,m=0,p=0,M=0;if(n<e.switchEnd){let I=Math.min(1,(e.switchEnd-n)/(o.draw||.6)),U=I*I;g+=U*.22,x-=U*.9,p+=U*.3}let b=0,y=0;if(n<e.reloadEnd&&!o.shellReload){let I=1-(e.reloadEnd-n)/o.reload,U=Math.sin(Math.min(1,I*1.15)*Math.PI);p+=U*.45,x+=U*.12,g+=U*.035,I<.15?(y=I/.15,b=0):I<.4?(y=1,b=(I-.15)/.25*.25):I<.6?(y=1,b=.25):I<.82?(y=1,b=.25*(1-(I-.6)/.22)):(y=1-(I-.82)/.18,b=0,this.boltObj&&I>.86&&I<.97&&(this.boltObj.position.z=this.boltHome.z+Math.sin((I-.86)/.11*Math.PI)*.05)),this.ud.type==="pistol"&&!this.ud.dual&&(y=Math.min(1,y*1.4))}else this.boltObj&&!this.ud.boltAction&&this.boltObj.position.copy(this.boltHome);if(n<e.reloadEnd&&o.shellReload){let I=n*2.2%1;p+=.25,x+=.1,g+=.02,y=-1,b=I,I<.05&&!this._shellPhase&&(this._shellPhase=!0),I>.5&&(this._shellPhase=!1)}if(this.mag&&this.magHome&&(this.mag.position.copy(this.magHome),y>=0&&(this.mag.position.y-=b,this.mag.position.z+=b*.25,this.mag.visible=!(b>.24&&b<=.25&&y===1))),this.leftHand&&this.leftHome){let I=this.leftHand;if(I.position.copy(this.leftHome),y>0&&this.ud.magPos){let U=this.ud.magPos.clone();this.leftParent!==this.model&&this.leftParent.worldToLocal(this.model.localToWorld(U)),U.y-=b,U.z+=b*.25,U.x-=.01,I.position.lerp(U,y)}else if(y<0){let U=new A(0,-.06,-.06),z=Math.sin(b*Math.PI);I.position.lerp(U.add(new A(0,-.04*(1-z),.05*(1-z))),.85)}}if(this.cycleAnim>0){let I=1-this.cycleAnim,U=Math.sin(Math.min(1,I/.9)*Math.PI);if(this.pump&&(this.pump.position.z=U*.08,I>.45&&!this._ejected&&(this._ejected=!0,this.ejectBrass(!0))),this.boltObj&&this.ud.boltAction){let z=Math.min(1,I/.25),O=I<.25?0:Math.sin(Math.min(1,(I-.25)/.6)*Math.PI);this.boltObj.rotation.z=this.boltRot.z-(I<.85?z:Math.max(0,1-(I-.85)/.15))*1.2,this.boltObj.position.z=this.boltHome.z+O*.08,I>.5&&!this._ejected&&(this._ejected=!0,this.ejectBrass(!1)),p+=U*.15,x+=U*.06}x+=U*.05}else this._ejected=!1,this.pump&&(this.pump.position.z=0),this.boltObj&&this.ud.boltAction&&(this.boltObj.rotation.copy(this.boltRot),this.boltObj.position.copy(this.boltHome));if(this.ud.nade)if(e.throwAt&&n<e.throwAt+.35){let I=Math.max(0,Math.min(1,(n-e.throwAt+.3)/.55));x+=I<.5?-I*1:-.5+(I-.5)*4,M+=I<.5?I*.18:.09-(I-.5)*.6,g+=I>.6?(I-.6)*.4:0,this.pin&&(this.pin.visible=!1)}else this.pin&&(this.pin.visible=!0);let C=this.kick*this.kick,T=o.type==="sniper"||o.type==="shotgun"||e.curId()==="deagle"?1.8:o.type==="pistol"?1.2:1;M+=C*.03*T,x+=C*.06*T;let S=this.base,E=Math.sin(this.bob*2)*.006*c,v=Math.sin(this.bob)*.01*c,_=this.gun;if(_.position.set(S.x+v+this.swayX,S.y-g+E+this.swayY-e.crouchAmt*.008-this.landDip*.03,S.z+M),_.rotation.set(this.baseRot.x+x+this.swayY*1.5,this.baseRot.y+m+this.swayX*1.5,this.baseRot.z+p+this.tilt+v*2),this.knifeAnim>0){let I=1-this.knifeAnim,U=Math.sin(Math.min(1,I*1.6)*Math.PI),z=this.knifeSide;_.rotation.x+=-U*.5,_.rotation.y+=U*1.1*z,_.rotation.z+=-U*.8*z,_.position.x-=U*.14*z,_.position.z-=U*.08}_.updateMatrixWorld(!0);let w=this.rightHand.localToWorld(this.rightHand.userData.wrist.clone());if(_.worldToLocal(w),this.armR.sh.position.copy(_.worldToLocal(this.rig.localToWorld(this.shR.clone()))),af(this.armR,w,new A(1,-.6,.3)),this.armL){let I=this.leftHand.localToWorld(this.leftHand.userData.wrist.clone());_.worldToLocal(I),this.armL.sh.position.copy(_.worldToLocal(this.rig.localToWorld(this.shL.clone()))),af(this.armL,I,new A(-1,-.8,.2))}let L=performance.now()<this.flashUntil;this.flashGroup.visible=L,this.flashLight.intensity=L?6:0,L&&this.model.localToWorld(this.flashLight.position.copy(this.ud.muzzle));for(let I=this.brass.length-1;I>=0;I--){let U=this.brass[I];U.t+=t,U.v.y-=6*t,U.m.position.addScaledVector(U.v,t),U.m.rotation.x+=U.w.x*t,U.m.rotation.y+=U.w.y*t,U.m.rotation.z+=U.w.z*t,U.t>.7&&(this.scene.remove(U.m),this.brass.splice(I,1))}}};var Ci=new Map;function As(i,t,e={},n=!1){if(Ci.has(i))return Ci.get(i);let s=t(),r={map:s.map,normalMap:s.normalMap,roughness:.9,...e},o=n?new Wa({...r,sheen:.5,sheenRoughness:.75,sheenColor:new Rt(9077880)}):new le(r);return Ci.set(i,o),o}function ei(i,t){return Ci.has(i)||Ci.set(i,new le(t)),Ci.get(i)}var Mt={camo:i=>As("camo"+i,()=>mo(i),{},!0),fab:i=>As("fab"+i,()=>xo(i),{},!0),knit:i=>As("knit"+i,()=>Gd(i),{},!0),web:i=>As("web"+i,()=>Xd(i),{roughness:.85}),lea:i=>As("lea"+i,()=>cl(i),{roughness:.62}),skin:i=>As("skin"+i,()=>qd(i),{roughness:.55}),shemagh:()=>As("shem",()=>Wd(),{},!0),rubber:()=>ei("rubber",{color:1710618,roughness:.85}),plastic:i=>ei("pl"+i,{color:i,roughness:.55,metalness:.05}),helmet:i=>ei("helm"+i,{color:i,roughness:.68,metalness:.08}),hair:i=>ei("hair"+i,{color:i,roughness:.75}),lens:(i,t)=>ei("lens"+i+t,{color:i,roughness:.05,metalness:.6,transparent:!0,opacity:t}),eye:()=>ei("eye",{color:14209222,roughness:.2}),iris:()=>ei("iris",{color:2760472,roughness:.15}),lip:i=>ei("lip"+i,{color:i,roughness:.45}),metal:()=>ei("cmetal",{color:3815996,roughness:.4,metalness:.8}),patch:i=>{let t="patch"+i;return Ci.has(t)||Ci.set(t,new le({map:Yd(i),roughness:.9})),Ci.get(t)},c4:()=>ei("c4",{color:14209724,roughness:.8}),tape:()=>ei("tape",{color:3159612,roughness:.6})},ky={T:[{top:()=>Mt.fab(5657914),pants:()=>Mt.camo("desert"),rig:9075288,head:"balaclava",headCol:1842204,boots:9071173,gloves:1907997,skin:12094056},{top:()=>Mt.fab(8220758),pants:()=>Mt.camo("wood"),rig:4935734,head:"shemagh",boots:4863528,gloves:3813926,skin:10843990,sleeves:"rolled"},{top:()=>Mt.lea(5192234),pants:()=>Mt.fab(3425886),rig:2039583,head:"face",hat:"beanie",hatCol:2763306,beard:1971986,boots:1907224,gloves:1907997,skin:13145978},{top:()=>Mt.camo("desert"),pants:()=>Mt.camo("desert"),rig:7036741,head:"shemagh",boots:9072720,gloves:5917237,skin:10119754},{top:()=>Mt.fab(5592666),pants:()=>Mt.fab(4934966),rig:8022608,head:"face",hat:"cap",hatCol:4868662,beard:2759956,boots:6967864,gloves:2762272,skin:11041368},{top:()=>Mt.fab(10127976),pants:()=>Mt.camo("wood"),rig:3948592,head:"balaclava",headCol:3948592,shades:!0,boots:4864554,gloves:1907997,skin:11567200,sleeves:"rolled"}],CT:[{top:()=>Mt.fab(3030357),pants:()=>Mt.fab(3030357),vest:1975340,helmet:2304822,eyes:"goggles",boots:1315860,gloves:1579032,skin:13672576},{top:()=>Mt.fab(2764083),pants:()=>Mt.fab(2764083),vest:1711394,helmet:1909030,eyes:"visor",boots:1315860,gloves:1579032,skin:12882546},{top:()=>Mt.camo("urban"),pants:()=>Mt.camo("urban"),vest:1909547,helmet:2765114,eyes:"glasses",boots:1315860,gloves:1842204,skin:14200976},{top:()=>Mt.fab(4870208),pants:()=>Mt.fab(4870208),vest:4015158,helmet:4870208,eyes:"goggles",boots:2762272,gloves:2763300,skin:13146744}]};function lt(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=1,h=1,d=1){let u=new Zt(t,e);return u.position.set(n,s,r),u.rotation.set(o,a,l),u.scale.set(c,h,d),u.castShadow=!0,u.receiveShadow=!0,u.userData.part=!0,i.add(u),u}var Kt=(i,t,e,n=.02,s=2)=>new un(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),yo=(i,t,e,n=12)=>new fe(i,t,e,n),ui=(i,t=14,e=10)=>new Fe(i,t,e);function Pn(i,t=1,e=18){let n=new li(i.map(([s,r])=>new q(Math.max(5e-4,r),s)),e);return n.scale(1,1,t),n}function pl(i,t,e,n=0,s=1,r=.4){let o=[];for(let a=0;a<=4;a++){let l=-Math.PI/2+a/4*(Math.PI/2);o.push([-i+e*Math.sin(l),e*Math.cos(l)])}for(let a=1;a<8;a++){let l=a/8,c=Math.sin(Math.PI*Math.min(1,Math.max(0,(l-(1-r)*.5)/.8)));o.push([-i+l*i,e+(t-e)*l+n*c])}for(let a=0;a<=4;a++){let l=a/4*(Math.PI/2);o.push([t*Math.sin(l),t*Math.cos(l)])}return Pn(o,s,14)}function df(i){let t=new Map,e=[];for(let n of i.children){if(!n.isMesh||!n.userData.part||n.material.transparent)continue;n.updateMatrix();let s=n.geometry.clone().applyMatrix4(n.matrix);for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);let r=s.index?s.toNonIndexed():s;t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(r),e.push(n)}for(let n of e)i.remove(n);for(let[n,s]of t){let r=es(s,!1),o=new Zt(r,n);o.castShadow=!0,o.receiveShadow=!0,i.add(o)}for(let n of i.children)n.isMesh||df(n)}var XM=new A(0,1,0),hf=new A(0,-1,0),Vy=new A,Gy=new A,qM=new Ae,YM=new Ae,ZM=new Gt;function uf(i,t,e,n,s,r,o,a){let l=Vy.copy(s).sub(n),c=l.length();c=Math.max(.05,Math.min(r+o-.002,c)),l.normalize();let h=(r*r+c*c-o*o)/(2*r*c),d=Math.sqrt(Math.max(0,1-h*h)),u=Gy.copy(a).addScaledVector(l,-a.dot(l)).normalize(),f=new A().copy(n).addScaledVector(l,r*h).addScaledVector(u,r*d),g=f.clone().sub(n).normalize(),m=new A().copy(n).addScaledVector(l,c).sub(f).normalize(),p=new Ae().setFromUnitVectors(hf,g);i.quaternion.copy(p);let M=new Ae().setFromUnitVectors(hf,m);return t.quaternion.copy(p.clone().invert().multiply(M)),e&&e.quaternion.identity(),M}function ml(i,t,e,n,s=1){for(let[r,o]of e)lt(i,new yn(n*o,.006,5,14),t,0,r,0,Math.PI/2,0,0,1,s,1)}function Wy(i,t,e){lt(i,ui(.1,24,18),e,0,.105,.008,0,0,0,.92,1.12,1.04),lt(i,ui(.075,18,12),e,0,.05,-.03,0,0,0,1.05,.95,1.05),lt(i,yo(.052,.06,.1,12),e,0,-.01,.01),lt(i,Pn([[-.022,.012],[-.012,.016],[0,.012],[.02,.007],[.028,5e-4]],.9,10),e,0,.09,-.098,-.35,0,0);for(let s of[-1,1])lt(i,ui(.012,10,8),Mt.eye(),s*.033,.118,-.083,0,0,0,1,.75,.6),lt(i,ui(.0065,8,6),Mt.iris(),s*.033,.118,-.09),lt(i,Kt(.034,.008,.012,.003),Mt.hair(t.beard||2760728),s*.034,.136,-.088,0,0,-s*.12),lt(i,ui(.022,10,8),e,s*.093,.105,.012,0,0,0,.45,1,.8);if(lt(i,Kt(.035,.008,.01,.004),Mt.lip(8014394),0,.045,-.096),t.beard){let s=Mt.hair(t.beard);lt(i,new Fe(.082,20,12,Math.PI*.15,Math.PI*.7,Math.PI*.42,Math.PI*.45),s,0,.07,-.012,0,Math.PI,0,1.08,1.05,1.08),lt(i,Kt(.05,.012,.012,.005),s,0,.058,-.098)}let n=Mt.knit(t.hatCol||2763306);if(t.hat==="beanie")lt(i,new Fe(.106,22,12,0,Math.PI*2,0,Math.PI*.5),n,0,.125,.008,0,0,0,.95,1.15,1.07),lt(i,new yn(.1,.014,8,24),n,0,.13,.008,Math.PI/2,0,0,.95,1.07,1);else if(t.hat==="cap"){let s=Mt.fab(t.hatCol||4868662);lt(i,new Fe(.105,22,12,0,Math.PI*2,0,Math.PI*.48),s,0,.135,.008,0,0,0,.96,1,1.07),lt(i,new fe(.07,.075,.008,18,1,!1,-Math.PI*.5,Math.PI),s,0,.14,-.08,-.15,0,0,1,1,1.1)}else lt(i,new Fe(.103,22,12,0,Math.PI*2,0,Math.PI*.42),Mt.hair(1971986),0,.11,.01,0,0,0,.95,1.15,1.07)}function ff(i,t=0){let e=ky[i],n=e[t%e.length],s=n.top(),r=n.pants(),o=Mt.lea(n.gloves),a=Mt.lea(n.boots),l=Mt.skin(n.skin),c=v=>v,h=new ce,d=new ce;h.add(d);let u=new ce;u.position.y=.98,d.add(u),lt(u,Pn([[-.13,.05],[-.11,.13],[-.06,.168],[.02,.17],[.1,.158],[.115,.05]],.7,20),r),lt(u,Pn([[.07,.168],[.075,.172],[.115,.172],[.12,.165]],.74,22),Mt.web(i==="T"?2762272:1053204)),lt(u,Kt(.05,.04,.02,.005),Mt.metal(),0,.095,-.128);for(let v of[-1,1])lt(u,Kt(.012,.05,.012,.004),Mt.web(i==="T"?2762272:1053204),v*.08,.095,-.118);let f={};for(let v of[-1,1]){let _=new ce;_.position.set(v*.095,-.04,0),u.add(_),lt(_,pl(.45,.092,.064,.012,1),r),lt(_,Kt(.045,.15,.13,.02),r,v*.078,-.25,0),lt(_,Kt(.048,.02,.135,.008),r,v*.08,-.17,0),ml(_,r,[[-.36,.82],[-.39,.8]],.075);let w=new ce;w.position.y=-.45,_.add(w),lt(w,pl(.42,.064,.048,.01,1,.7),r),ml(w,r,[[-.3,1.02],[-.33,1.05]],.05),i==="CT"&&(lt(w,Kt(.11,.14,.055,.025),Mt.rubber(),0,-.03,-.055),lt(w,Pn([[-.02,.07],[.02,.07]],1,14),Mt.web(1315860),0,-.03,0));let L=new ce;L.position.y=-.42,w.add(L),lt(L,Pn([[-.07,.058],[0,.056],[.06,.052]],1,14),a,0,-0,0),lt(L,Kt(.105,.085,.28,.04,3),a,0,-.045,-.055),lt(L,Kt(.112,.028,.29,.012),Mt.rubber(),0,-.085,-.055);for(let I=0;I<3;I++)lt(L,Kt(.06,.004,.006,.002),Mt.rubber(),0,0+I*.022-.04,-.06-I*.012);f[v]={thigh:_,shin:w,foot:L}}if(i==="CT"){lt(f[1].thigh,Kt(.06,.17,.12,.02),Mt.web(n.vest),.1,-.2,0),lt(f[1].thigh,Kt(.03,.07,.04,.01),Mt.plastic(1710618),.11,-.08,.02);for(let v of[-.12,-.27])lt(f[1].thigh,Pn([[-.012,.096],[.012,.096]],1,14),Mt.web(n.vest),0,v,0)}let g=new ce;g.position.y=.09,u.add(g),lt(g,Pn([[-.04,.155],[.05,.15],[.14,.158],[.22,.17]],.66,20),s);let x=new ce;x.position.y=.2,g.add(x),lt(x,Pn([[-.03,.168],[.06,.182],[.16,.19],[.24,.18],[.3,.14],[.33,.08],[.345,5e-4]],.64,22),s);for(let v of[-1,1])lt(x,ui(.075,14,10),s,v*.175,.225,0,0,0,0,1,.85,1);if(lt(x,Pn([[.25,.07],[.31,.062],[.36,.055]],.95,14),n.head==="face"?s:l),i==="T"&&n.head!=="shemagh"&&lt(x,new yn(.068,.014,6,18),s,0,.31,0,Math.PI/2,0,0,1,.95,1),i==="CT"){let v=Mt.web(n.vest);lt(x,Pn([[-.08,.2],[.05,.205],[.2,.2],[.25,.185]],.72,22),v,0,0,0),lt(x,Kt(.3,.33,.04,.02),v,0,.09,-.142),lt(x,Kt(.3,.35,.04,.02),v,0,.1,.142);for(let L of[-1,1])lt(x,Kt(.075,.03,.3,.01),v,L*.11,.27,0);for(let L=0;L<3;L++)lt(x,Kt(.075,.12,.05,.014),v,-.09+L*.09,-.01,-.18),lt(x,Kt(.077,.03,.052,.008),v,-.09+L*.09,.045,-.181);lt(x,Kt(.065,.1,.045,.012),v,.12,.14,-.175),lt(x,Kt(.035,.09,.03,.008),Mt.plastic(1052688),.13,.21,-.178),lt(x,yo(.004,.004,.16,4),Mt.plastic(657930),.13,.31,-.178),lt(x,Kt(.2,.14,.06,.02),v,0,.1,.19);let _=lt(x,new Be(.28,.07),Mt.patch("POLIZEI"),0,.21,.1625);_.userData.part=!1;let w=lt(x,new Be(.17,.042),Mt.patch("POLIZEI"),-.06,.18,-.1625,0,Math.PI,0);w.userData.part=!1}else{let v=Mt.web(n.rig);for(let _ of[-1,1])lt(x,Kt(.055,.02,.3,.008),v,_*.1,.25,0,0,0,_*.15);lt(x,Kt(.33,.17,.07,.02),v,0,0,-.14);for(let _=0;_<3;_++)lt(x,Kt(.075,.16,.05,.015),v,-.09+_*.09,0,-.185),lt(x,Kt(.045,.06,.02,.006),Mt.plastic(2763306),-.09+_*.09,.095,-.186);lt(x,Pn([[-.1,.2],[-.06,.2]],.7,20),v),lt(x,Kt(.06,.08,.04,.01),v,.17,-.06,-.06)}let m=new ce;if(m.position.y=.33,x.add(m),n.head==="face")Wy(m,n,l);else{let v=n.head==="shemagh"?Mt.shemagh():Mt.knit(n.headCol||1710618);lt(m,ui(.105,24,18),v,0,.1,.005,0,0,0,.95,1.17,1.08),lt(m,ui(.078,18,12),v,0,.045,-.025,0,0,0,1.05,.95,1.05),lt(m,yo(.058,.068,.1,12),v,0,-0,.01);let _=new Fe(.1065,20,4,Math.PI*.5+.55,Math.PI-1.1,Math.PI*.43,Math.PI*.1);lt(m,_,l,0,.1,.005,0,0,0,.95,1.17,1.08);for(let w of[-1,1])lt(m,ui(.012,10,8),Mt.eye(),w*.036,.115,-.104,0,0,0,1,.75,.7),lt(m,ui(.0068,8,6),Mt.iris(),w*.036,.115,-.113);lt(m,Pn([[-.02,.013],[0,.012],[.024,5e-4]],.9,10),v,0,.083,-.11,-.35,0,0),n.head==="shemagh"&&(lt(m,Kt(.17,.22,.05,.02),v,0,-.05,.1,.3,0,0),lt(m,new yn(.105,.025,8,22),v,0,.19,0,Math.PI/2,0,0,.95,1.1,1),lt(x,new yn(.085,.022,8,20),v,0,.31,0,Math.PI/2,0,0,1.1,1,1))}if(n.shades){for(let v of[-1,1])lt(m,Kt(.045,.028,.01,.006),Mt.lens(1052688,.95),v*.037,.118,-.126);lt(m,Kt(.11,.008,.008,.003),Mt.metal(),0,.128,-.127)}if(i==="CT"){let v=Mt.helmet(n.helmet);lt(m,new Fe(.138,28,14,0,Math.PI*2,0,Math.PI*.52),v,0,.135,.01,0,0,0,1,.92,1.1),lt(m,new yn(.137,.008,6,30),v,0,.13,.01,Math.PI/2,0,0,1,1.1,1);for(let _ of[-1,1])lt(m,Kt(.015,.03,.12,.005),Mt.plastic(2236962),_*.138,.15,0),lt(m,yo(.05,.05,.035,16),Mt.plastic(2105376),_*.122,.085,.01,0,0,Math.PI/2),lt(m,Kt(.008,.11,.012,.003),Mt.plastic(1579032),_*.115,.14,.01);if(lt(m,Kt(.06,.04,.025,.008),Mt.plastic(2105376),0,.22,-.135),lt(m,Kt(.03,.02,.012,.004),Mt.plastic(2105376),0,.27,.12),n.eyes==="goggles"){lt(m,new yn(.128,.012,6,28,Math.PI*1.1),Mt.rubber(),0,.12,0,Math.PI/2,0,Math.PI*.95+Math.PI/2-.15);let _=lt(m,Kt(.13,.045,.02,.012),Mt.lens(13148224,.55),0,.118,-.128);_.userData.part=!1}else if(n.eyes==="visor"){let _=lt(m,new Fe(.15,22,10,Math.PI*.5+.35,Math.PI-.7,Math.PI*.32,Math.PI*.3),Mt.lens(2240570,.45),0,.12,0,0,0,0,1,1,1.07);_.userData.part=!1}else for(let _ of[-1,1]){let w=lt(m,Kt(.048,.03,.01,.007),Mt.lens(3357248,.85),_*.038,.118,-.127);w.userData.part=!1}}let p={},M=n.sleeves==="rolled";for(let v of[-1,1]){let _=new ce;_.position.set(v*.2,.2,0),x.add(_);let w=new ce;_.add(w),lt(w,pl(.3,.064,.05,.008,.95),s),ml(w,s,[[-.25,1.02],[-.27,1]],.052),i==="T"&&lt(w,Kt(.03,.08,.06,.01),Mt.web(n.rig),v*.06,-.08,0),i==="CT"&&(lt(w,new Be(.06,.06),Mt.patch("POLIZEI"),v*.066,-.06,0,0,v*Math.PI/2,0).userData.part=!1);let L=new ce;L.position.y=-.3,w.add(L),lt(L,pl(.27,.05,.038,.008,.95,.8),M?l:s),M?lt(L,Pn([[-.06,.054],[-.03,.06],[0,.058]],1,14),s,0,-.02,0):ml(L,s,[[-.2,1.05],[-.23,1.08]],.042),i==="CT"&&lt(L,Kt(.09,.09,.05,.02),Mt.rubber(),0,-.01,.045),lt(L,yo(.043,.04,.06,12),o,0,-.25,0);let I=new ce;I.position.y=-.28,L.add(I),lt(I,Kt(.04,.095,.085,.018),o,0,-.045,0);for(let U=0;U<4;U++)lt(I,Kt(.04,.05,.019,.008),o,-v*.012,-.1,-.034+U*.021,.7,0,0);lt(I,Kt(.03,.055,.03,.012),o,-v*.025,-.04,-.045,.4,0,-v*.4),p[v]={sh:_,upper:w,lower:L,hand:I}}let b=new ce;b.position.set(0,.2,0),x.add(b);let y=new ce;b.add(y);let C=new ce;x.add(C),C.position.set(0,.06,.2);for(let v=0;v<3;v++)lt(C,Kt(.07,.2,.06,.01),Mt.c4(),-.075+v*.075,0,0);lt(C,Kt(.24,.035,.07,.005),Mt.tape(),0,.05,0),lt(C,Kt(.24,.035,.07,.005),Mt.tape(),0,-.06,0),lt(C,Kt(.1,.06,.03,.008),Mt.plastic(2236962),0,0,.04),C.visible=!1;let T=new ce;u.add(T),T.position.set(-.17,.02,.06),lt(T,Kt(.07,.12,.12,.015),Mt.web(1713720),0,0,0),T.visible=!1,df(h);let S=new Ti(new ai({map:hl(),color:16765072,blending:xn,depthWrite:!1,transparent:!0}));return S.scale.set(.35,.35,1),S.visible=!1,h.add(S),{root:h,body:d,pelvis:u,spine:g,chest:x,head:m,aim:b,gunHolder:y,legs:f,arms:p,backpack:C,kit:T,flash:S,gun:null,gunKey:null,gunType:null,phase:0,deathT:0,flashUntil:0,flinch:0,kick:0,setWeapon(v,_){let w=v?v+(_?"s":""):null;if(w===this.gunKey)return;if(this.gunKey=w,y.clear(),this.gun=null,!v){this.gunType=null;return}let L=Ts(v,{silenced:_,world:!0});L.traverse(z=>{z.isMesh&&(z.castShadow=!0)}),y.add(L),this.gun=L,this.gunType=je[v].type;let I=this.gunType,U=I==="pistol"?[0,-.02,-.4]:I==="knife"?[.17,-.2,-.26]:I==="grenade"?[.17,-.12,-.28]:I==="c4"?[0,-.22,-.3]:[.065,-.035,-.17];y.position.set(...U),y.rotation.set(I==="knife"?-.9:0,0,0)},fire(){this.flashUntil=performance.now()+50,this.kick=1},hit(){this.flinch=1},muzzleWorld(v){return this.gun?this.gun.localToWorld(v.copy(this.gun.userData.muzzle)):h.getWorldPosition(v)},update(v,_,w){if(h.position.copy(v.pos),h.rotation.y=v.yaw,!v.alive){this.updateDeath(v,_);return}this.deathT=0,d.rotation.set(0,0,0),d.position.set(0,0,0),y.visible=!0;let L=v.crouchAmt,I=Math.hypot(v.vel.x,v.vel.z),U=Math.min(1,I/5.5),z=Math.cos(v.yaw),O=Math.sin(v.yaw),K=v.vel.x*z-v.vel.z*O,k=v.vel.x*O+v.vel.z*z,j=Math.hypot(K,k)||1,nt=K/j,ht=k/j,At=.7+.25*U;v.onGround&&(this.phase+=I*_*Math.PI/At);let Wt=Math.abs(Math.sin(this.phase))*.035*U;u.position.y=.98-L*.4-Wt+(v.onGround?0:.02);for(let gt of[-1,1]){let Ct=f[gt],Pt=this.phase+(gt>0?Math.PI:0),ne=Math.sin(Pt)*.32*U,$=Math.max(0,Math.cos(Pt))*.14*U,ct=gt*(.11+L*.04)+nt*ne,N=ht*ne+(L>.5&&gt>0?.18*L:-.02*L),Lt=.085+$;v.onGround||(Lt=.3+(gt>0?.08:0),N=gt>0?.08:-.12);let rt=new A(Ct.thigh.position.x,Ct.thigh.position.y,0),_t=new A(ct,Lt-u.position.y,N),dt=new A(gt*.12,0,-1),Ht=uf(Ct.thigh,Ct.shin,null,rt,_t,.45,.42,dt);Ct.foot.quaternion.copy(Ht).invert()}let Z=this.gunType&&["rifle","sniper","mg","smg","shotgun"].includes(this.gunType)?-.35:0,st=v.pitch;this.flinch=Math.max(0,this.flinch-_*5),this.kick=Math.max(0,this.kick-_*12),g.rotation.set(L*.22+st*.22+this.flinch*.15,Z*.4,0),x.rotation.set(st*.1,Z*.6,0),m.rotation.set(-L*.12+st*.35,-Z,0),b.rotation.order="YXZ",b.rotation.set(st*.68-L*.22-this.flinch*.15+this.kick*.06,-Z,0),b.position.z=this.kick*.03;let ut=0;if(v.reloadEnd>w){let gt=v.curDef(),Ct=1-(v.reloadEnd-w)/gt.reload;ut=Math.sin(Math.min(1,Math.max(0,Ct))*Math.PI),b.rotation.x-=ut*.5,b.rotation.z=ut*.4}else b.rotation.z=0;v.throwAt&&w<v.throwAt+.3&&(b.rotation.x+=Math.sin(Math.min(1,(w-v.throwAt+.25)*2)*Math.PI)*1.2),h.updateMatrixWorld(!0);let it=this.gun;for(let gt of[-1,1]){let Ct=p[gt],Pt;if(it){let N=gt>0?it.userData.grip:it.userData.fore;Pt=it.localToWorld(N.clone()),gt<0&&ut>.2&&(Pt=x.localToWorld(new A(-.05,-.05-ut*.1,-.2)))}else Pt=x.localToWorld(new A(gt*.22,-.35,-.05));x.worldToLocal(Pt),Pt.y+=.04;let ne=Ct.sh.position.clone(),$=new A(gt*.7,-1,.35),ct=uf(Ct.upper,Ct.lower,Ct.hand,ne,Pt,.3,.28,$)}C.visible=!!v.hasBomb,T.visible=!!v.hasKit,performance.now()<this.flashUntil&&it?(S.visible=!0,h.worldToLocal(this.muzzleWorld(S.position)),S.material.rotation=Math.random()*6):S.visible=!1},updateDeath(v,_){this.deathT=Math.min(1,this.deathT+_*1.25);let w=this.deathT,L=Math.min(1,w*2.2),I=w*w*(3-2*w),U=v.deathDir||1;y.visible=!1,S.visible=!1,u.position.y=.98-L*.55+I*0,d.rotation.set(U*I*(Math.PI/2-.05),0,(U>0?.2:-.2)*I),d.position.y=I*.12;for(let z of[-1,1]){let O=f[z];O.thigh.quaternion.setFromEuler(new Ve(-L*(U>0?.9:.3)*(z>0?1:.6),0,z*.15*I)),O.shin.quaternion.setFromEuler(new Ve(L*(U>0?1.4:.5)*(z>0?1:.7),0,0)),O.foot.quaternion.identity();let K=p[z];K.upper.quaternion.setFromEuler(new Ve(-.3-I*1.2*U,0,z*(.4+I*.9))),K.lower.quaternion.setFromEuler(new Ve(-.3-I*.5,0,0))}g.rotation.set(-I*.2*U,0,0),x.rotation.set(0,0,0),m.rotation.set(-I*.5*U,Math.sin(v.id)*.6*I,0)},dispose(){h.parent&&h.parent.remove(h)}}}var is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xy=new sr(-1,1,1,-1,0,1),w0=class extends _e{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},qy=new w0,wn=class{constructor(t){this._mesh=new Zt(qy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yr=class extends rn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hn.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new wn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mo=class extends rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},gl=class extends rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new q);this._width=n.width,this._height=n.height,e=new De(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yr(is),this.copyPass.material.blending=tn,this.clock=new Za}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(o instanceof Mo?n=!0:o instanceof gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _o=class extends rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Rt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var pf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mr=class i extends rn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new q(t.x,t.y):new q(256,256),this.clearColor=new Rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new De(r,o,{type:Ze}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new De(r,o,{type:Ze});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new De(r,o,{type:Ze});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=pf;this.highPassUniforms=hn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new q(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=is;this.copyUniforms=hn.clone(h.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Rt,this.oldClearAlpha=1,this.basic=new vn,this.fsQuad=new wn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new q(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new de({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Mr.BlurDirectionX=new q(1,0);Mr.BlurDirectionY=new q(0,1);var mf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var vl=class extends rn{constructor(){super();let t=mf;this.uniforms=hn.clone(t.uniforms),this.material=new Ga({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new wn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===so?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var bo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new q},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Gt},cameraProjectionMatrixInverse:{value:new Gt},cameraWorldMatrix:{value:new Gt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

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
		}`},So={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},yl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function gf(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Yy(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new A(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new xs(s,t,t);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}function Yy(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Eo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:T0(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new q},cameraProjectionMatrixInverse:{value:new Gt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function T0(i,t,e){let n=Zy(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Zy(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new A(Math.cos(r),Math.sin(r),o))}return n}var Ml=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,g=t-u,x=e-f,m,p;g>x?(m=1,p=0):(m=0,p=1);let M=g-m+h,b=x-p+h,y=g-1+2*h,C=x-1+2*h,T=l&255,S=c&255,E=this.perm[T+this.perm[S]]%12,v=this.perm[T+m+this.perm[S+p]]%12,_=this.perm[T+1+this.perm[S+1]]%12,w=.5-g*g-x*x;w<0?n=0:(w*=w,n=w*w*this.dot(this.grad3[E],g,x));let L=.5-M*M-b*b;L<0?s=0:(L*=L,s=L*L*this.dot(this.grad3[v],M,b));let I=.5-y*y-C*C;return I<0?r=0:(I*=I,r=I*I*this.dot(this.grad3[_],y,C)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(n+c),f=1/6,g=(h+d+u)*f,x=h-g,m=d-g,p=u-g,M=t-x,b=e-m,y=n-p,C,T,S,E,v,_;M>=b?b>=y?(C=1,T=0,S=0,E=1,v=1,_=0):M>=y?(C=1,T=0,S=0,E=1,v=0,_=1):(C=0,T=0,S=1,E=1,v=0,_=1):b<y?(C=0,T=0,S=1,E=0,v=1,_=1):M<y?(C=0,T=1,S=0,E=0,v=1,_=1):(C=0,T=1,S=0,E=1,v=1,_=0);let w=M-C+f,L=b-T+f,I=y-S+f,U=M-E+2*f,z=b-v+2*f,O=y-_+2*f,K=M-1+3*f,k=b-1+3*f,j=y-1+3*f,nt=h&255,ht=d&255,At=u&255,Wt=this.perm[nt+this.perm[ht+this.perm[At]]]%12,Z=this.perm[nt+C+this.perm[ht+T+this.perm[At+S]]]%12,st=this.perm[nt+E+this.perm[ht+v+this.perm[At+_]]]%12,ut=this.perm[nt+1+this.perm[ht+1+this.perm[At+1]]]%12,it=.6-M*M-b*b-y*y;it<0?s=0:(it*=it,s=it*it*this.dot3(this.grad3[Wt],M,b,y));let gt=.6-w*w-L*L-I*I;gt<0?r=0:(gt*=gt,r=gt*gt*this.dot3(this.grad3[Z],w,L,I));let Ct=.6-U*U-z*z-O*O;Ct<0?o=0:(Ct*=Ct,o=Ct*Ct*this.dot3(this.grad3[st],U,z,O));let Pt=.6-K*K-k*k-j*j;return Pt<0?a=0:(Pt*=Pt,a=Pt*Pt*this.dot3(this.grad3[ut],K,k,j)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,u,f,g,x=(t+e+n+s)*l,m=Math.floor(t+x),p=Math.floor(e+x),M=Math.floor(n+x),b=Math.floor(s+x),y=(m+p+M+b)*c,C=m-y,T=p-y,S=M-y,E=b-y,v=t-C,_=e-T,w=n-S,L=s-E,I=v>_?32:0,U=v>w?16:0,z=_>w?8:0,O=v>L?4:0,K=_>L?2:0,k=w>L?1:0,j=I+U+z+O+K+k,nt=o[j][0]>=3?1:0,ht=o[j][1]>=3?1:0,At=o[j][2]>=3?1:0,Wt=o[j][3]>=3?1:0,Z=o[j][0]>=2?1:0,st=o[j][1]>=2?1:0,ut=o[j][2]>=2?1:0,it=o[j][3]>=2?1:0,gt=o[j][0]>=1?1:0,Ct=o[j][1]>=1?1:0,Pt=o[j][2]>=1?1:0,ne=o[j][3]>=1?1:0,$=v-nt+c,ct=_-ht+c,N=w-At+c,Lt=L-Wt+c,rt=v-Z+2*c,_t=_-st+2*c,dt=w-ut+2*c,Ht=L-it+2*c,bt=v-gt+3*c,D=_-Ct+3*c,R=w-Pt+3*c,V=L-ne+3*c,J=v-1+4*c,et=_-1+4*c,Q=w-1+4*c,Ut=L-1+4*c,pt=m&255,yt=p&255,ee=M&255,ot=b&255,It=a[pt+a[yt+a[ee+a[ot]]]]%32,kt=a[pt+nt+a[yt+ht+a[ee+At+a[ot+Wt]]]]%32,Xt=a[pt+Z+a[yt+st+a[ee+ut+a[ot+it]]]]%32,Dt=a[pt+gt+a[yt+Ct+a[ee+Pt+a[ot+ne]]]]%32,he=a[pt+1+a[yt+1+a[ee+1+a[ot+1]]]]%32,Yt=.6-v*v-_*_-w*w-L*L;Yt<0?h=0:(Yt*=Yt,h=Yt*Yt*this.dot4(r[It],v,_,w,L));let pe=.6-$*$-ct*ct-N*N-Lt*Lt;pe<0?d=0:(pe*=pe,d=pe*pe*this.dot4(r[kt],$,ct,N,Lt));let B=.6-rt*rt-_t*_t-dt*dt-Ht*Ht;B<0?u=0:(B*=B,u=B*B*this.dot4(r[Xt],rt,_t,dt,Ht));let mt=.6-bt*bt-D*D-R*R-V*V;mt<0?f=0:(mt*=mt,f=mt*mt*this.dot4(r[Dt],bt,D,R,V));let Y=.6-J*J-et*et-Q*Q-Ut*Ut;return Y<0?g=0:(Y*=Y,g=Y*Y*this.dot4(r[he],J,et,Q,Ut)),27*(h+d+u+f+g)}};var _r=class i extends rn{constructor(t,e,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=gf(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new De(this.width,this.height,{type:Ze}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new de({defines:Object.assign({},bo.defines),uniforms:hn.clone(bo.uniforms),vertexShader:bo.vertexShader,fragmentShader:bo.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Xa,this.normalMaterial.blending=tn,this.pdMaterial=new de({defines:Object.assign({},Eo.defines),uniforms:hn.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new de({defines:Object.assign({},So.defines),uniforms:hn.clone(So.uniforms),vertexShader:So.vertexShader,fragmentShader:So.fragmentShader,blending:tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new de({uniforms:hn.clone(is.uniforms),vertexShader:is.vertexShader,fragmentShader:is.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ja,blendDst:hr,blendEquation:kn,blendSrcAlpha:Ka,blendDstAlpha:hr,blendEquationAlpha:kn}),this.blendMaterial=new de({uniforms:hn.clone(yl.uniforms),vertexShader:yl.vertexShader,fragmentShader:yl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bh,blendSrc:ja,blendDst:hr,blendEquation:kn,blendSrcAlpha:Ka,blendDstAlpha:hr,blendEquationAlpha:kn}),this.fsQuad=new wn(null),this.originalClearColor=new Rt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new or,this.depthTexture.format=Wi,this.depthTexture.type=Gi,this.normalRenderTarget=new De(this.width,this.height,{minFilter:en,magFilter:en,type:Ze,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=T0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=tn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=tn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=tn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new Ml,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new xs(s,t,t,zn,Qn);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}};_r.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var wo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new q(1/1024,1/512)}},vertexShader:`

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

		}`},To={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new q(1/1024,1/512)}},vertexShader:`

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

		}`},_l={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new q(1/1024,1/512)}},vertexShader:`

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

		}`};var bl=class extends rn{constructor(t,e){super(),this.edgesRT=new De(t,e,{depthBuffer:!1,type:Ze}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new De(t,e,{depthBuffer:!1,type:Ze}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new dn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=Vn,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new dn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=en,this.searchTexture.minFilter=en,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=hn.clone(wo.uniforms),this.uniformsEdges.resolution.value.set(1/t,1/e),this.materialEdges=new de({defines:Object.assign({},wo.defines),uniforms:this.uniformsEdges,vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader}),this.uniformsWeights=hn.clone(To.uniforms),this.uniformsWeights.resolution.value.set(1/t,1/e),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new de({defines:Object.assign({},To.defines),uniforms:this.uniformsWeights,vertexShader:To.vertexShader,fragmentShader:To.fragmentShader}),this.uniformsBlend=hn.clone(_l.uniforms),this.uniformsBlend.resolution.value.set(1/t,1/e),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new de({uniforms:this.uniformsBlend,vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader}),this.fsQuad=new wn(null)}render(t,e,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,t.setRenderTarget(this.edgesRT),this.clear&&t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.materialWeights,t.setRenderTarget(this.weightsRT),this.clear&&t.clear(),this.fsQuad.render(t),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.fsQuad.render(t))}setSize(t,e){this.edgesRT.setSize(t,e),this.weightsRT.setSize(t,e),this.materialEdges.uniforms.resolution.value.set(1/t,1/e),this.materialWeights.uniforms.resolution.value.set(1/t,1/e),this.materialBlend.uniforms.resolution.value.set(1/t,1/e)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var Ky=`
varying vec3 vWPos;
float rh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float rn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(rh(i), rh(i + vec2(1.0, 0.0)), u.x), mix(rh(i + vec2(0.0, 1.0)), rh(i + vec2(1.0, 1.0)), u.x), u.y); }
float rf(vec2 p){ return rn(p) * 0.5 + rn(p * 2.03 + 7.1) * 0.25 + rn(p * 4.07 + 3.3) * 0.125 + rn(p * 8.13 + 1.7) * 0.0625; }
`,jy=`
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
`,Jy=`
  {
    float macro = rf(vWPos.xz * 0.055);
    float pch = smoothstep(0.45, 0.7, rf(vWPos.xz * 0.16 + 13.0));
    diffuseColor.rgb *= mix(0.82, 1.1, macro);
    // dunklere, verdichtete Stellen (Trampelpfade, \xD6l, Feuchtigkeit)
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.78, 0.74, 0.7), pch * 0.55);
    float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    diffuseColor.rgb = mix(vec3(lum), diffuseColor.rgb, 0.85 + 0.25 * macro);
  }
`,Qy=`
  {
    float macro = rf(vec2(vWPos.x + vWPos.y * 0.7, vWPos.z - vWPos.y * 0.5) * 0.35);
    diffuseColor.rgb *= mix(0.86, 1.08, macro);
  }
`,$y=`
  {
    float wet = smoothstep(0.55, 0.75, rf(vWPos.xz * 0.16 + 13.0));
    roughnessFactor = clamp(roughnessFactor - wet * 0.18, 0.05, 1.0);
  }
`,tM=`
  vec2 pomUv = vMapUv;
  {
    vec3 Vw = cameraPosition - vWPos;
    float dist = length(Vw);
    float fade = 1.0 - smoothstep(12.0, 28.0, dist);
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
        float L = mix(20.0, 8.0, vn);
        float dl = 1.0 / L;
        vec2 dOff = offMax * dl;
        vec2 uv = vMapUv;
        float cd = 0.0;
        float hd = 1.0 - textureGrad(pomHeight, uv, duv1, duv2).r;
        for (int i = 0; i < 20; i++) {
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
`,vf=!0;function yf(i){vf=i!=="low"}function Qe(i,t="generic",e=null){let n=i.onBeforeCompile,s=!!(e&&e.tex&&vf&&i.map);return s&&(i.userData.pomUniforms={pomHeight:{value:e.tex},pomDepth:{value:e.depth}}),i.onBeforeCompile=(r,o)=>{n&&n(r,o),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <project_vertex>",`#include <project_vertex>
  {
    vec4 wp = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      wp = instanceMatrix * wp;
    #endif
    vWPos = (modelMatrix * wp).xyz;
  }`);let a=t==="wall"?jy:t==="ground"?Jy:Qy,l=r.fragmentShader.replace("#include <common>",`#include <common>
`+Ky+(s?`
uniform sampler2D pomHeight; uniform float pomDepth;`:""));if(s){Object.assign(r.uniforms,i.userData.pomUniforms);let c=Qt.map_fragment.replaceAll("vMapUv","pomUv"),h=Qt.normal_fragment_maps.replaceAll("vNormalMapUv","(pomUv + vNormalMapUv - vMapUv)");l=l.replace("#include <map_fragment>",`float pomAO = 1.0;
`+tM+c+`
diffuseColor.rgb *= pomAO;
`+a).replace("#include <normal_fragment_maps>",h)}else l=l.replace("#include <map_fragment>",`#include <map_fragment>
`+a);t==="ground"&&(l=l.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+$y)),r.fragmentShader=l},i.customProgramCacheKey=()=>"weather-"+t+(s?"-pom":""),i.needsUpdate=!0,i}function Mf(){return new yr({uniforms:{tDiffuse:{value:null},time:{value:0},res:{value:new q(1280,720)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float time; uniform vec2 res; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        // leicht ents\xE4ttigt, warme Lichter, k\xFChle Schatten
        c = mix(vec3(l), c, 0.92);
        c += vec3(0.025, 0.012, -0.02) * smoothstep(0.45, 1.0, l);
        c += vec3(-0.012, 0.0, 0.018) * (1.0 - smoothstep(0.0, 0.35, l));
        // sanfte S-Kurve
        c = clamp(c, 0.0, 1.0);
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
        // Vignette
        vec2 d = vUv - 0.5; d.x *= res.x / res.y;
        c *= 1.0 - smoothstep(0.35, 1.15, length(d)) * 0.42;
        // Filmkorn
        c += (h(vUv * res + fract(time) * 91.7) - 0.5) * 0.022;
        gl_FragColor = vec4(c, 1.0);
      }`})}var xf="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Sl=class extends rn{constructor(t,e,n,s){super(),this.scene=t,this.camera=e,this.sky=n,this.sunDir=s,this.needsSwap=!0,this.occRT=new De(320,180),this.rayRT=new De(320,180,{type:Ze}),this.black=new vn({color:0,fog:!1}),this.sunUv=new q(.5,.5),this.rayMat=new de({uniforms:{tOcc:{value:null},sunPos:{value:this.sunUv},aspect:{value:16/9}},vertexShader:xf,fragmentShader:`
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
        }`,depthTest:!1,depthWrite:!1}),this.compMat=new de({uniforms:{tDiffuse:{value:null},tRays:{value:null},tOcc:{value:null},sunPos:{value:this.sunUv},aspect:{value:16/9},strength:{value:0}},vertexShader:xf,fragmentShader:`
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
            c += rays * strength * 0.9;
            // Sonnenhof und anamorpher Streifen
            vec2 d = (vUv - sunPos) * vec2(aspect, 1.0);
            float ds = length(d);
            c += vec3(1.0, 0.9, 0.72) * (exp(-ds * ds * 22.0) * 0.4 + exp(-ds * 7.0) * 0.1) * vis * strength;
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
        }`,depthTest:!1,depthWrite:!1}),this.rayQuad=new wn(this.rayMat),this.compQuad=new wn(this.compMat),this._v=new A,this._f=new A,this._c=new Rt}setSize(t,e){this.occRT.setSize(Math.max(64,t>>2),Math.max(36,e>>2)),this.rayRT.setSize(Math.max(64,t>>2),Math.max(36,e>>2)),this.rayMat.uniforms.aspect.value=this.compMat.uniforms.aspect.value=t/e}render(t,e,n){let s=this.camera,r=this._v.copy(this.sunDir).multiplyScalar(500).add(s.position);s.getWorldDirection(this._f);let o=this._f.dot(this.sunDir);r.project(s);let a=0;if(o>.05&&this.sky){this.sunUv.set(r.x*.5+.5,r.y*.5+.5),a=Math.min(1,(o-.05)/.5);let c=this.scene,h=c.overrideMaterial,d=c.fog,u=c.background,f=this.sky?this.sky.visible:!1;t.getClearColor(this._c);let g=t.getClearAlpha();c.overrideMaterial=this.black,c.fog=null,c.background=null,this.sky&&(this.sky.visible=!1),t.setRenderTarget(this.occRT),t.setClearColor(16777215,1),t.clear(),t.render(c,s),c.overrideMaterial=h,c.fog=d,c.background=u,this.sky&&(this.sky.visible=f),t.setClearColor(this._c,g),this.rayMat.uniforms.tOcc.value=this.occRT.texture,t.setRenderTarget(this.rayRT),t.clear(),this.rayQuad.render(t)}let l=this.compMat.uniforms;l.tDiffuse.value=n.texture,l.tRays.value=this.rayRT.texture,l.tOcc.value=this.occRT.texture,l.strength.value=a,t.setRenderTarget(this.renderToScreen?null:e),this.compQuad.render(t)}};var ni=new A(.62,.57,.38).normalize(),eM=`varying vec3 vDir;
void main(){ vDir = normalize((modelMatrix*vec4(position,0.0)).xyz); vec4 p = projectionMatrix*viewMatrix*vec4((modelMatrix*vec4(position,1.0)).xyz,1.0); gl_Position = p.xyww; }`,nM=`varying vec3 vDir; uniform vec3 sunDir; uniform float time;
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
}`;function A0(){let i=new de({vertexShader:eM,fragmentShader:nM,side:gn,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:ni.clone()},time:{value:0}}}),t=new Zt(new Fe(900,48,24),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function _f(i){let t=new rr(i),e=new qi;e.add(A0());let n=new Zt(new Be(4e3,4e3),new vn({color:12163696}));n.rotation.x=-Math.PI/2,n.position.y=-2,e.add(n);let s=t.fromScene(e,.02,1,2e3);return t.dispose(),s.texture}function bf(i,t){let e=new cr(12375807,11044448,.75);i.add(e);let n=new Zi(16773596,3.4);n.castShadow=t!=="low";let s=t==="ultra"?4096:2048;n.shadow.mapSize.set(s,s);let r=n.shadow.camera,o=t==="ultra"?55:48;r.left=-o,r.right=o,r.top=o,r.bottom=-o,r.near=1,r.far=260,n.shadow.bias=-4e-4,n.shadow.normalBias=.04,n.shadow.radius=2,i.add(n,n.target);let a=new Zi(16767144,.55);return a.position.copy(ni).multiplyScalar(-1).setY(.3),i.add(a),{hemi:e,sun:n,bounce:a,follow(l){let c=o*2/s,h=Math.round(l.x/c)*c,d=Math.round(l.z/c)*c;n.target.position.set(h,0,d),n.position.set(h+ni.x*120,ni.y*120,d+ni.z*120),n.target.updateMatrixWorld()}}}function Sf(i,t,e,n,s,r,o){let a=i.getDrawingBufferSize(new q),l=new De(a.x,a.y,{type:Ze,samples:r==="ultra"?4:0}),c=new xl(i,l),h=new _o(t,e);c.addPass(h);let d=null,u=1;r==="ultra"&&(d=new _r(t,e,a.x*u,a.y*u),d.output=_r.OUTPUT.Default,d.blendIntensity=1,d.updateGtaoMaterial({radius:.9,distanceExponent:1.6,thickness:2,scale:1.15,samples:12}),d.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),c.addPass(d));let f=new _o(n,s);f.clear=!1,f.clearDepth=!0,c.addPass(f);let g=new Sl(t,e,o,ni);g.setSize(a.x,a.y),c.addPass(g);let x=new Mr(new q(a.x,a.y),.28,.5,.92);c.addPass(x),c.addPass(new vl),r!=="ultra"&&c.addPass(new bl(a.x,a.y));let m=Mf();return m.uniforms.res.value.set(a.x,a.y),c.addPass(m),{composer:c,vm:f,gtao:d,grade:m,setSize(p,M){c.setSize(p,M);let b=i.getPixelRatio();d&&d.setSize(p*b*u,M*b*u),g&&g.setSize(p*b,M*b),m.uniforms.res.value.set(p*i.getPixelRatio(),M*i.getPixelRatio())}}}function Ef(i){let e=new Float32Array(1800);for(let c=0;c<600;c++)e[c*3]=(Math.random()-.5)*40,e[c*3+1]=Math.random()*7,e[c*3+2]=(Math.random()-.5)*40;let n=new _e;n.setAttribute("position",new Ie(e,3));let s=document.createElement("canvas");s.width=s.height=32;let r=s.getContext("2d"),o=r.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.5,"rgba(255,255,255,0.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32);let a=new jr({color:16773328,size:.035,map:new Re(s),transparent:!0,opacity:.5,depthWrite:!1,blending:xn});a.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  gl_PointSize = min(gl_PointSize, 3.5);`)};let l=new Ia(n,a);return l.frustumCulled=!1,i.add(l),{update(c,h,d){let u=n.attributes.position.array;for(let f=0;f<600;f++){let g=u[f*3]+Math.sin(d*.3+f)*c*.15+c*.25,x=u[f*3+1]+Math.cos(d*.2+f*1.3)*c*.06,m=u[f*3+2]+c*.1;g-h.x>20&&(g-=40),g-h.x<-20&&(g+=40),m-h.z>20&&(m-=40),m-h.z<-20&&(m+=40),x>7&&(x=0),x<0&&(x=7),u[f*3]=g,u[f*3+1]=x,u[f*3+2]=m}n.attributes.position.needsUpdate=!0}}}function te(i,t,e=0){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2246822519)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var qn=i=>i==="#"||i==="D";var R0=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s){let r=this.p.length/3;for(let o=0;o<4;o++)this.p.push(t[o][0],t[o][1],t[o][2]),this.n.push(e[0],e[1],e[2]),this.uv.push(n[o][0],n[o][1]),this.c.push(s[o],s[o],s[o]);this.i.push(r,r+1,r+2,r,r+2,r+3)}build(){if(!this.p.length)return null;let t=new _e;return t.setAttribute("position",new qt(this.p,3)),t.setAttribute("normal",new qt(this.n,3)),t.setAttribute("uv",new qt(this.uv,2)),t.setAttribute("color",new qt(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}},Ao=class{constructor(){this.parts=new Map}add(t,e,n){let s=(e.index,e.clone());s.applyMatrix4(n);for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.attributes.uv||s.setAttribute("uv",new qt(new Float32Array(s.attributes.position.count*2),2)),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(s)}build(t,e,n=!0){let s=[];for(let[r,o]of this.parts){let a=o.some(h=>!h.index),l=es(a?o.map(h=>h.index?h.toNonIndexed():h):o,!1);if(!l){console.warn("merge failed",r);continue}let c=new Zt(l,e[r]);c.castShadow=n&&!r.startsWith("glass")&&!r.startsWith("lamp")&&r!=="cable",c.receiveShadow=!0,t.add(c),s.push(c)}return s}},iM=()=>new Gt,Vt=(i,t,e,n=0,s=0,r=0,o=1,a=1,l=1)=>iM().compose(new A(i,t,e),new Ae().setFromEuler(new Ve(s,n,r,"YXZ")),new A(o,a,l));function El(i,t,e){let n=i*2,s=n+2,r=t*2,o=r+2;switch(e){case 0:return{o:[s,o],t:[0,-1],n:[1,0],nb:[i+1,t]};case 1:return{o:[n,r],t:[0,1],n:[-1,0],nb:[i-1,t]};case 2:return{o:[n,o],t:[1,0],n:[0,1],nb:[i,t+1]};default:return{o:[s,r],t:[-1,0],n:[0,-1],nb:[i,t-1]}}}function Tf(i,t){let e={plaster:[0,1,2,3].map(S=>xr(S+(Bn.theme==="mediterran"?4:0))),stone:u0(),sand:d0(),cobbles:f0(),flag:p0(),concrete:m0(),crate:[0,1,2].map(S=>po(S)),door:g0(),burlap:x0(),bark:v0(),grass:y0()},n=(S,E={})=>new le({map:S.map,normalMap:S.normalMap,roughness:.92,...E}),s={plaster0:n(e.plaster[0],{vertexColors:!0}),plaster1:n(e.plaster[1],{vertexColors:!0}),plaster2:n(e.plaster[2],{vertexColors:!0}),plaster3:n(e.plaster[3],{vertexColors:!0}),stoneV:n(e.stone,{vertexColors:!0}),doorV:n(e.door,{vertexColors:!0,roughness:.8}),flagV:n(e.flag,{vertexColors:!0,color:13482908}),sandF:n(e.sand,{vertexColors:!0,roughness:1}),cobF:n(e.cobbles,{vertexColors:!0,roughness:.88,color:14077112}),conF:n(e.concrete,{vertexColors:!0,color:15128248,roughness:1,envMapIntensity:.5}),flagF:n(e.flag,{vertexColors:!0,roughness:.82,color:13483942}),grassF:n(e.grass,{vertexColors:!0,roughness:1}),stone:n(e.stone),concrete:n(e.concrete),door:n(e.door,{roughness:.8}),wood:n(e.crate[1],{roughness:.85}),bark:n(e.bark),glass:new le({color:1581610,roughness:.08,metalness:.9}),glassDark:new le({color:855825,roughness:.6}),iron:new le({color:4867908,roughness:.55,metalness:.55}),pipe:new le({color:10131600,roughness:.6,metalness:.35}),metalLight:new le({color:12567234,roughness:.4,metalness:.7}),cable:new le({color:1381653,roughness:.7}),lamp:new le({color:16767392,emissive:16760944,emissiveIntensity:2.5}),leaf:new le({map:Vd(),alphaTest:.45,side:$e,roughness:.75}),bush:new le({color:4871724,roughness:.85}),pot:new le({color:9067074,roughness:.95}),water:new le({color:2376766,roughness:.05,metalness:.2}),awnR:n(al("#b8382c","#e9dfca"),{side:$e,roughness:.95}),awnB:n(al("#2c5e8a","#e9dfca"),{side:$e,roughness:.95}),awnG:n(al("#4c6a34","#e0d6b6"),{side:$e,roughness:.95}),burlap:n(e.burlap,{roughness:1}),roofTop:n(e.concrete,{vertexColors:!0,color:14272936})};[0,1,2,3].forEach(S=>{s["plasterS"+S]=n(e.plaster[S])});for(let S of["plaster0","plaster1","plaster2","plaster3"])s[S].normalScale.set(1.2,1.2);s.cobF.normalScale.set(1.4,1.4);let r=(S,E)=>({tex:S.heightMap,depth:E});[0,1,2,3].forEach(S=>{Qe(s["plaster"+S],"wall",r(e.plaster[S],.014)),Qe(s["plasterS"+S],"wall")}),Qe(s.stoneV,"wall",r(e.stone,.03)),Qe(s.stone,"wall",r(e.stone,.03)),Qe(s.doorV,"wall",r(e.door,.01)),Qe(s.door,"wall",r(e.door,.01)),Qe(s.roofTop,"wall",r(e.concrete,.008)),Qe(s.concrete,"wall",r(e.concrete,.008)),Qe(s.sandF,"ground",r(e.sand,.018)),Qe(s.cobF,"ground",r(e.cobbles,.04)),Qe(s.conF,"ground",r(e.concrete,.008)),Qe(s.grassF,"ground",r(e.grass,.012)),Qe(s.flagV,"ground",r(e.flag,.025)),Qe(s.flagF,"ground",r(e.flag,.025)),Qe(s.wood,"generic",r(e.crate[1],.012));for(let S of["burlap","bark","pot"])Qe(s[S],"generic");let o={},a=S=>o[S]||(o[S]=new R0),l=new Ao,c=(S,E)=>S<0||E<0||S>=ae||E>=He?12:Rn(S,E),h=(S,E,v)=>{for(let _=-v;_<=v;_++)for(let w=-v;w<=v;w++){let L=Ke(S+w,E+_);if(!qn(L))return!0}return!1},d=(S,E)=>"plaster"+Math.floor(te(Math.floor((S+1)/4),Math.floor((E+2)/5),9)*4),u=(S,E,v,_,w,L,I,U,z,O)=>{let[K,k]=E.o,[j,nt]=E.t,[ht,At]=E.n,Wt=(ut,it)=>[K+j*ut+ht*I,it,k+nt*ut+At*I],Z=ut=>j!==0?K+j*ut:k+nt*ut,st;if(O==="door")st=[[v/2,w/3.4],[_/2,w/3.4],[_/2,L/3.4],[v/2,L/3.4]];else{let ut=O==="stone"?.5:.3333333333333333;st=[[Z(v)*ut,w*ut],[Z(_)*ut,w*ut],[Z(_)*ut,L*ut],[Z(v)*ut,L*ut]]}a(S).quad([Wt(v,w),Wt(_,w),Wt(_,L),Wt(v,L)],[ht,0,At],st,[U,U,z,z])},f=(S,E,v,_,w,L,I)=>{let[U,z]=E.o,[O,K]=E.t,[k,j]=E.n,nt=(ut,it)=>[U+O*ut+k*it,v,z+K*ut+j*it],ht=L?[nt(0,w),nt(2,w),nt(2,_),nt(0,_)]:[nt(0,_),nt(2,_),nt(2,w),nt(0,w)],At=ht[0],Wt=ht[1],Z=ht[2];(Wt[2]-At[2])*(Z[0]-At[0])-(Wt[0]-At[0])*(Z[2]-At[2])>0!==L&&ht.reverse(),a(S).quad(ht,[0,L?1:-1,0],ht.map(ut=>[ut[0]/2,ut[2]/2]),[I,I,I,I])},g=[];for(let S=0;S<He;S++)for(let E=0;E<ae;E++){let v=Ke(E,S),_=E*2,w=S*2;if(v==="p"){for(let U=0;U<4;U++){let z=El(E,S,U);Ke(...z.nb)==="p"||qn(Ke(...z.nb))||u("stoneV",z,0,2,0,.5,0,.6,.95,"stone")}a("flagV").quad([[_,.5,w+2],[_+2,.5,w+2],[_+2,.5,w],[_,.5,w]],[0,1,0],[[_/3,w/3+.666],[_/3+.666,w/3+.666],[_/3+.666,w/3],[_/3,w/3]],[1,1,1,1]);continue}if(v==="w"){for(let U=0;U<4;U++){let z=El(E,S,U),O=Ke(...z.nb);O==="w"||qn(O)||(u("stoneV",z,0,2,0,.45,.04,.55,.85,"stone"),f("stoneV",z,.45,0,.04,!0,.85),u("plaster3",z,0,2,.45,2.45,0,.75,1,"w"),u("stoneV",z,0,2,2.45,2.6,.07,1,1,"stone"),f("stoneV",z,2.45,0,.07,!1,.7),f("stoneV",z,2.6,0,.07,!0,1))}a("stoneV").quad([[_,2.6,w+2],[_+2,2.6,w+2],[_+2,2.6,w],[_,2.6,w]],[0,1,0],[[0,1],[1,1],[1,0],[0,0]],[1,1,1,1]);continue}if(!qn(v)||!h(E,S,3))continue;let L=Rn(E,S),I=d(E,S);for(let U=0;U<4;U++){let z=El(E,S,U),O=Ke(...z.nb),K=qn(O)?c(...z.nb):0;if(K>=L-.01)continue;let k=Ji(...z.nb),j=k?.55:1,nt=!qn(O),ht=K;nt&&(v==="D"?(u("doorV",z,0,2,0,3.4,0,.55*j,.9*j,"door"),u("stoneV",z,0,2,3.4,3.7,.05,j,j,"stone"),f("stoneV",z,3.4,0,.05,!1,.6*j),f("stoneV",z,3.7,0,.05,!0,j),ht=3.7):(u("stoneV",z,0,2,0,.7,.05,.5*j,.82*j,"stone"),f("stoneV",z,.7,0,.05,!0,.85*j),ht=.7,u(I,z,0,2,.7,1.9,0,.72*j,k?.62:1,"w"),ht=1.9));let At=L-.35,Wt=k&&ht<An?.62:1;k&&ht<An?(u(I,z,0,2,ht,An,0,Wt,.5,"w"),u(I,z,0,2,An,At,0,1,1,"w")):At>ht&&u(I,z,0,2,ht,At,0,nt?1:.85,1,"w"),u("stoneV",z,0,2,At,L,.12,.9,1,"stone"),f("stoneV",z,At,0,.12,!1,.55),f("stoneV",z,L,0,.12,!0,.95),nt&&sM(l,z,E,S,L,v,k,g)}a("roofTop").quad([[_,L,w+2],[_+2,L,w+2],[_+2,L,w],[_,L,w]],[0,1,0],[[_/3,(w+2)/3],[(_+2)/3,(w+2)/3],[(_+2)/3,w/3],[_/3,w/3]],[.9,.9,.9,.9]),h(E,S,1)&&te(E,S,5)<.06&&rM(l,_+1,L,w+1,te(E,S,6))}let x=Bn.paved,m=Bn.flag||(()=>!1),p=(S,E)=>{let v=Ke(S,E);return qn(v)||v==="w"};for(let S=0;S<He;S++)for(let E=0;E<ae;E++){let v=Ke(E,S);if(qn(v)||v==="w"||v==="p")continue;let _=v==="g"?"grassF":Ji(E,S)||Bn.concrete(E,S)?"conF":m(E,S)?"flagF":x(E,S)?"cobF":"sandF",w=E*2,L=S*2,I=(z,O)=>{let K=0;for(let[j,nt]of[[z-1,O-1],[z,O-1],[z-1,O],[z,O]])p(j,nt)&&K++;let k=1-K*.17;return Ji(E,S)&&(k*=.6),k},U=_==="cobF"?1/3:_==="sandF"?1/5:_==="flagF"?1/2.5:1/3;if(a(_).quad([[w,0,L+2],[w+2,0,L+2],[w+2,0,L],[w,0,L]],[0,1,0],[[w*U,(L+2)*U],[(w+2)*U,(L+2)*U],[(w+2)*U,L*U],[w*U,L*U]],[I(E,S+1),I(E+1,S+1),I(E+1,S),I(E,S)]),_==="cobF"||_==="flagF")for(let z=0;z<4;z++){let O=El(E,S,z),[K,k]=O.nb,j=Ke(K,k);if(qn(j)||j==="w"||x(K,k)||m(K,k)||j==="p")continue;let nt=w+1+O.n[0]*.95,ht=L+1+O.n[1]*.95,At=new Se(O.n[0]?.18:2,.07,O.n[0]?2:.18);l.add("stone",At,Vt(nt,.035,ht))}}let M=new Zt(new Be(2e3,2e3),new le({map:e.sand.map,normalMap:e.sand.normalMap,roughness:1,color:14733488}));M.material.map=e.sand.map.clone(),M.material.map.repeat.set(400,400),M.material.map.needsUpdate=!0,M.material.normalMap=e.sand.normalMap.clone(),M.material.normalMap.repeat.set(400,400),M.material.normalMap.needsUpdate=!0,M.rotation.x=-Math.PI/2,M.position.set(60,-.02,64),M.receiveShadow=!0,i.add(M);for(let S=0;S<He;S++)for(let E=0;E<ae;E++){if(!Ji(E,S))continue;let v=E*2,_=S*2;l.add("concrete",new Se(2,.4,2),Vt(v+1,An+.2,_+1));let w=Bn.beamAlongX(E,S);(w?E:S)%2===0&&l.add("wood",new Se(w?.2:2,.25,w?2:.2),Vt(v+1,An-.12,_+1))}let b=Bn.lamps;for(let[S,E]of b){let v=S*2,_=E*2;l.add("cable",new fe(.01,.01,.5,4),Vt(v,An-.25,_)),l.add("iron",new Qr(.22,.15,12,1,!0),Vt(v,An-.5,_)),l.add("lamp",new Fe(.07,10,8),Vt(v,An-.57,_)),g.push({pos:new A(v,An-.7,_),color:16759664,intensity:9,dist:11})}for(let[S,E,v,_]of Bn.lintels)l.add("stone",new un(v,.75,.7,2,.04),Vt(S,4.05,E,_));aM(i,e,s,t),oM(i,e,x,t),lM(i,l,s),cM(l);let y=[];for(let S of["A","B"]){let E=ji[S],v=new Zt(new Be(5,5),new le({map:Zd(S),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));v.rotation.x=-Math.PI/2,v.rotation.z=.2,v.position.set(E.plant.x+2.5,.015,E.plant.z+1.5),v.receiveShadow=!0,i.add(v),y.push(v)}let C=(S,E,v,_,w,L=2.4,I=1.2)=>{let U=new Zt(new Be(L,I),new le({map:S,transparent:!0,depthWrite:!1,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2}));U.position.set(E,v,_),U.rotation.y=w,U.receiveShadow=!0,i.add(U)};for(let[S,E,v,_,w,L,I,U]of Bn.signs)C(Kd(S,E),v,_,w,L,I,U);hM(i,s);for(let[S,E]of Object.entries(o)){let v=E.build();if(!v)continue;let _=new Zt(v,s[S]);_.castShadow=!S.endsWith("F"),_.receiveShadow=!0,i.add(_)}l.build(i,s);let T=[];if(t!=="low")for(let S of g.slice(0,t==="ultra"?5:3)){let E=new ci(S.color,S.intensity,S.dist,1.6);E.position.copy(S.pos),E.userData.base=S.intensity,i.add(E),T.push(E)}return{lights:T}}function sM(i,t,e,n,s,r,o,a){if(r==="D"){for(let f of[.6,2.8]){let g=ss(t,1,f,.03);i.add("iron",new Se(1.7,.1,.03),Vt(g.x,f,g.z,g.ry))}let u=ss(t,1.75,1.3,.06);i.add("iron",new yn(.08,.015,6,12),Vt(u.x,1.3,u.z,u.ry));return}let l=te(e,n,t.n[0]*3+t.n[1]*7+11),c=te(n,e,3),h=(u,f,g)=>ss(t,u,f,g),d=o?5:3.4;if(l<.42&&s>=d+2)wf(i,t,1,d,c),s>=d+4.2&&c<.6&&wf(i,t,1,d+3,te(e,n,77));else if(!o&&l<.5){let u=h(1,1.15,.02);i.add("door",new Se(1.15,2.3,.06),Vt(u.x,1.15,u.z,u.ry));let f=h(1,1.2,.04);i.add("stone",new Se(1.45,.18,.12),Vt(f.x,2.4,f.z,f.ry));for(let x of[.34,1.66]){let m=h(x,1.2,.04);i.add("stone",new Se(.15,2.4,.1),Vt(m.x,1.2,m.z,m.ry))}let g=h(1.4,1.1,.07);if(i.add("iron",new Fe(.035,8,6),Vt(g.x,1.1,g.z)),c<.5){let x=h(1,3,.65),m=["awnR","awnB","awnG"][Math.floor(c*6)%3];i.add(m,new Be(1.8,1.4,1,1),Vt(x.x,2.85,x.z,x.ry,-1.05));for(let p of[.15,1.85]){let M=h(p,2.6,.6);i.add("iron",new fe(.015,.015,1.25,5),Vt(M.x,2.6,M.z,M.ry,-1.05))}}}else if(l<.56){let u=h(.25,s/2,.08);i.add("pipe",new fe(.045,.045,s-.1,10),Vt(u.x,s/2,u.z));for(let f=1;f<s-1;f+=2){let g=h(.25,f,.05);i.add("pipe",new Se(.14,.04,.08),Vt(g.x,f,g.z,g.ry))}}else if(l<.64&&s>=5){let u=h(1,3,.2);i.add("metalLight",new un(.85,.55,.36,2,.03),Vt(u.x,3,u.z,u.ry));let f=h(1.15,3,.385);i.add("glassDark",new Yi(.18,16),Vt(f.x,3,f.z,f.ry));let g=h(.7,2.2,.06);i.add("iron",new fe(.012,.012,1.5,4),Vt(g.x,2,g.z))}else if(l<.7){let u=h(1,2.9,.15);i.add("iron",new Se(.05,.05,.3),Vt(h(1,2.95,.1).x,2.95,h(1,2.95,.1).z,u.ry)),i.add("iron",new fe(.1,.07,.06,8),Vt(u.x,3,u.z)),i.add("lamp",new fe(.07,.06,.18,8),Vt(u.x,2.88,u.z)),o&&a.push({pos:new A(u.x,2.7,u.z),color:16756832,intensity:5,dist:8})}else if(l<.78&&s>=6)for(let u of[.4,1,1.6]){let f=h(u,s-.6,.2);i.add("wood",new Se(.14,.14,.4),Vt(f.x,s-.6,f.z,f.ry))}}function ss(i,t,e,n){let[s,r]=i.o,[o,a]=i.t,[l,c]=i.n;return{x:s+o*t+l*n,y:e,z:r+a*t+c*n,ry:Math.atan2(l,c)}}function wf(i,t,e,n,s){let o=ss(t,e,n,0).ry,a=(d,u=n)=>{let f=ss(t,e,u,d);return[f.x,u,f.z]},l=.95,c=1.35,h=a(.13);i.add("stone",new un(l+.34,.12,.26,2,.015),Vt(h[0],n-c/2-.06,h[2],o)),h=a(.1),i.add("stone",new un(l+.28,.16,.2,2,.015),Vt(h[0],n+c/2+.08,h[2],o)),h=a(.11),i.add("stone",new un(l+.4,.05,.22,1,.01),Vt(h[0],n+c/2+.18,h[2],o));for(let d of[-1,1]){let u=ss(t,e+d*(l/2+.07),n,.1);i.add("stone",new un(.14,c+.02,.2,2,.015),Vt(u.x,n,u.z,o))}if(h=a(.012),i.add(s<.35?"glassDark":"glass",new Be(l,c),Vt(h[0],n,h[2],o)),h=a(.025),i.add("wood",new Se(.04,c,.03),Vt(h[0],n,h[2],o)),i.add("wood",new Se(l,.04,.03),Vt(h[0],n+.15,h[2],o)),s<.6)for(let d of[-1,1]){let u=ss(t,e+d*(l/2+.4),n,.2);i.add("door",new Se(.5,c+.05,.035),Vt(u.x,n,u.z,o+d*.25))}else if(s<.8)for(let d=-2;d<=2;d++){let u=ss(t,e+d*.19,n,.17);i.add("iron",new fe(.012,.012,c,4),Vt(u.x,n,u.z))}}function rM(i,t,e,n,s){s<.5?(i.add("metalLight",new fe(.55,.55,1.1,14),Vt(t,e+.75,n)),i.add("iron",new Se(1.1,.2,1.1),Vt(t,e+.1,n))):(i.add("iron",new fe(.025,.025,2.2,5),Vt(t,e+1.1,n)),i.add("metalLight",new Fe(.4,12,6,0,Math.PI*2,0,.9),Vt(t+.3,e+.8,n,0,1.2)))}function oM(i,t,e,n){let s=Qe(new le({map:t.sand.map,normalMap:t.sand.normalMap,roughness:1,color:12890770}),"ground",{tex:t.sand.heightMap,depth:.015}),r=Qe(new le({map:t.stone.map,normalMap:t.stone.normalMap,roughness:.95,color:13154458}),"generic"),o=new Fe(1,20,8,0,Math.PI*2,0,Math.PI/2);{let M=o.attributes.position;for(let b=0;b<M.count;b++){let y=M.getY(b);M.setY(b,Math.pow(y,1.6))}o.computeVertexNormals()}let a=[0,1,2].map(M=>{let b=l0(new Ba(1,1).deleteAttribute("normal").deleteAttribute("uv")),y=b.attributes.position;for(let T=0;T<y.count;T++){let S=.75+.45*te(T,M,77);y.setXYZ(T,y.getX(T)*S,y.getY(T)*S*.7,y.getZ(T)*S)}b.computeVertexNormals();let C=new Float32Array(y.count*2);for(let T=0;T<y.count;T++)C[T*2]=y.getX(T)*.5+y.getZ(T)*.3,C[T*2+1]=y.getY(T)*.5;return b.setAttribute("uv",new Ie(C,2)),b}),l=[],c=[[],[],[]],h=[[1,0],[-1,0],[0,1],[0,-1]],d=new Gt,u=new Ae,f=new Ve,g=new A,x=new A,m=n==="low"?.4:1;for(let M=1;M<He-1;M++)for(let b=1;b<ae-1;b++){if(Ke(b,M)!=="."||Ji(b,M))continue;let C=!e(b,M);for(let S=0;S<4;S++){let E=Ke(b+h[S][0],M+h[S][1]);if(!qn(E))continue;let v=h[S][0],_=h[S][1],w=b*2+2/2+v*2/2,L=M*2+2/2+_*2/2,I=-_,U=v;if(C&&E==="#"&&te(b,M,40+S)<.7){let O=(te(b,M,50+S)-.5)*1;g.set(w+I*O-v*.05,-.02,L+U*O-_*.05),u.setFromEuler(f.set(0,Math.atan2(I,U),0)),x.set(.35+te(b,M,60+S)*.3,.12+te(b,M,70+S)*.2,.9+te(b,M,80+S)*.9),l.push(d.compose(g,u,x).clone())}let z=Math.floor(te(b,M,90+S)*4*m);for(let O=0;O<z;O++){let K=(te(b+O,M,100+S)-.5)*1.8,k=.06+te(b,M+O,110+S)*.3,j=.03+Math.pow(te(O,b,M+S),2)*.12;g.set(w+I*K-v*k,j*.25,L+U*K-_*k),u.setFromEuler(f.set(te(O,M,1)*6,te(O,b,2)*6,0)),x.setScalar(j),c[O%3].push(d.compose(g,u,x).clone())}}let T=Math.floor(te(b,M,120)*(C?5:2)*m);for(let S=0;S<T;S++){let E=.015+Math.pow(te(b,S,M),3)*.07;g.set(b*2+te(b,M,130+S)*2,E*.2,M*2+te(b,M,140+S)*2),u.setFromEuler(f.set(te(S,M,3)*6,te(S,b,4)*6,0)),x.setScalar(E),c[(S+b)%3].push(d.compose(g,u,x).clone())}}let p=(M,b,y,C)=>{if(!y.length)return;let T=new Zr(M,b,y.length);y.forEach((S,E)=>T.setMatrixAt(E,S)),T.receiveShadow=!0,T.castShadow=C,T.computeBoundingSphere(),i.add(T)};p(o,s,l,!1),a.forEach((M,b)=>p(M,r,c[b],n==="ultra"))}function aM(i,t,e,n){let s=t.crate.map(E=>Qe(new le({map:E.map,normalMap:E.normalMap,roughness:.85}),"generic",{tex:E.heightMap,depth:.012})),r=new un(.97,.9,.97,2,.015),o=new un(.97,1.15,.97,2,.015),a=new Map,l=(E,v,_)=>{let w=E.uuid+v;a.has(w)||a.set(w,{geo:E,mat:s[v],list:[]}),a.get(w).list.push(_)},c=[3104138,9056037,4086322,7040882],h=c.map(E=>{let v=vr(E);return new le({map:v.map,normalMap:v.normalMap,roughness:.55,metalness:.45})}),d=[],u=.92,f=.3;for(let[E,v]of[[0,.27],[.01,f],[.02,f],[.18,f],[.19,f+.012],[.21,f+.012],[.22,f],[.7,f],[.71,f+.012],[.73,f+.012],[.74,f],[u-.02,f],[u-.01,f-.01],[u,.28],[u,0]])d.push(new q(v,E));let g=new li(d,20),x=c.map(()=>[]),m=new un(.58,.17,.34,3,.07),p=[],M=[],b=new Ae,y=new Ve,C=new A,T=new A(1,1,1);for(let E=0;E<He;E++)for(let v=0;v<ae;v++){let _=Ke(v,E),w=v*2,L=E*2;if(_==="c"||_==="C")for(let I=0;I<4;I++){let U=I%2*1+.5,z=Math.floor(I/2)+.5,O=te(v,E,I);if(_==="c")y.set(0,(O-.5)*.06,0),b.setFromEuler(y),C.set(w+U,.45,L+z),l(r,Math.floor(O*3),new Gt().compose(C,b,T));else{y.set(0,(O-.5)*.04,0),b.setFromEuler(y),C.set(w+U,.575,L+z),l(o,Math.floor(O*3),new Gt().compose(C,b,T));let K=te(E,v,I+4);y.set(0,(K-.5)*.12,0),b.setFromEuler(y),C.set(w+U+(K-.5)*.03,1.15+.575,L+z),l(o,Math.floor(K*3),new Gt().compose(C,b,T))}}else if(_==="b"){M.push(new Gt().compose(new A(w+1,.06,L+1),new Ae,new A(1,1,1)));for(let I=0;I<4;I++){let U=te(v,E,I+9),z=w+.55+I%2*.9+(U-.5)*.1,O=L+.55+Math.floor(I/2)*.9+(te(E,v,I)-.5)*.1;y.set(0,U*6,0),b.setFromEuler(y),x[Math.floor(U*4)%4].push(new Gt().compose(new A(z,.12,O),b,new A(1,1.1,1)))}}else if(_==="S")for(let I=0;I<6;I++)for(let U=0;U<5;U++)for(let z=0;z<4;z++){let O=te(v*7+z,E*5+U,I),K=I%2?.27:0,k=.3+z*.5+K;if(k>1.75)continue;let j=.2+U*.4;y.set((O-.5)*.08,(O-.5)*.25,(te(z,U,I)-.5)*.06),b.setFromEuler(y),p.push(new Gt().compose(new A(w+k,.085+I*.155,L+j),b,new A(.95+O*.1,1,1)))}}let S=(E,v,_)=>{if(!_.length)return;let w=new Zr(E,v,_.length);_.forEach((L,I)=>w.setMatrixAt(I,L)),w.castShadow=!0,w.receiveShadow=!0,i.add(w)};for(let{geo:E,mat:v,list:_}of a.values())S(E,v,_);x.forEach((E,v)=>S(g,h[v],E)),S(m,e.burlap,p),S(new Se(1.9,.12,1.9),e.wood,M)}function Af(i,t,e,n,s){let r=(te(s,1)-.5)*1.6,o=(te(s,2)-.5)*1.6,a=new vs(new A(t,0,e),new A(t+r*.2,n*.55,e+o*.2),new A(t+r,n,e+o)),l=16;for(let d=0;d<l;d++){let u=d/l,f=(d+1)/l,g=a.getPoint(u),x=a.getPoint(f),m=g.distanceTo(x),p=.2-u*.08,M=.2-f*.08,b=new fe(M*.92,p*1.04,m*1.02,9),y=x.clone().sub(g).normalize(),C=new Ae().setFromUnitVectors(new A(0,1,0),y),T=new Gt().compose(g.clone().add(x).multiplyScalar(.5),C,new A(1,1,1));i.add("bark",b,T)}let c=a.getPoint(1),h=13;for(let d=0;d<h;d++){let u=2.6+te(s,d)*1.2,f=new Be(u,.75,10,2),g=f.attributes.position;for(let M=0;M<g.count;M++){let b=g.getX(M)+u/2,y=g.getY(M),C=b/u;g.setXYZ(M,b,-C*C*1.6+Math.abs(y)*.35,y)}f.computeVertexNormals();let x=d/h*Math.PI*2+te(s,d+30),m=.35+te(s,d+60)*.5,p=new Gt().compose(c,new Ae().setFromEuler(new Ve(0,x,m,"YZX")),new A(1,1,1));i.add("leaf",f,p)}for(let d=0;d<5;d++)i.add("wood",new Fe(.09,8,6),Vt(c.x+Math.cos(d)*.2,c.y-.2,c.z+Math.sin(d)*.2))}function lM(i,t,e){Bn.gardens.forEach(([s,r,o,a],l)=>{let c=(s+o/2)*2,h=(r+a/2)*2,d=new li([new q(1,0),new q(1.05,.05),new q(1.05,.7),new q(.85,.75),new q(.8,.7),new q(.8,.2)],24);t.add("stone",d,Vt(c,0,h)),t.add("water",new Yi(.82,24),Vt(c,.5,h,0,-Math.PI/2));for(let u=0;u<4;u++){let f=u/4*Math.PI*2+l,g=c+Math.cos(f)*o*.75,x=h+Math.sin(f)*a*.65;Af(t,g,x,7.5+te(l,u)*3.5,l*10+u)}for(let u=0;u<14;u++){let f=s*2+1+te(l,u,1)*(o*2-2),g=r*2+1+te(l,u,2)*(a*2-2);if(Math.hypot(f-c,g-h)<2)continue;let x=.45+te(l,u,3)*.45;for(let m=0;m<3;m++){let p=l0(new Ha(x*(.75-m*.12),2).deleteAttribute("normal").deleteAttribute("uv")),M=p.attributes.position;for(let C=0;C<M.count;C++){let T=M.getX(C),S=M.getY(C),E=M.getZ(C),v=.82+.35*Bt(T*.7+u,E*.7+S*.5+m,3,2,900);M.setXYZ(C,T*v,Math.max(-.15,S*v*.85),E*v)}p.computeVertexNormals(),p=p.toNonIndexed();let b=m*2.1+u,y=m===0?0:x*.55;t.add("bush",p,Vt(f+Math.cos(b)*y,.3+(m===0?.12:0),g+Math.sin(b)*y))}}for(let u=0;u<4;u++){let f=c+(u-1.5)*2.6,g=h+a*.8,x=new li([new q(.18,0),new q(.3,.3),new q(.26,.55),new q(.3,.6),new q(.26,.6)],14);t.add("pot",x,Vt(f,0,g))}})}function cM(i){let t=0;for(let e=2;e<He-2&&t<40;e++)for(let n=2;n<ae-2&&t<40;n++)if(!(Ke(n,e)!=="."||Ji(n,e))&&!(te(n,e,91)>.09))for(let[s,r]of[[1,0],[0,1]]){let o=0,a=0;for(;o<8&&!qn(Ke(n-s*(o+1),e-r*(o+1)));)o++;for(;a<8&&!qn(Ke(n+s*(a+1),e+r*(a+1)));)a++;if(o>=8||a>=8||o+a<1)continue;let l=[(n-s*o)*2+(s?0:1),(e-r*o)*2+(r?0:1)],c=[(n+s*(a+1))*2+(s?0:1),(e+r*(a+1))*2+(r?0:1)],h=Rn(n-s*(o+1),e-r*(o+1)),d=Rn(n+s*(a+1),e+r*(a+1)),u=Math.min(h,d)-.7-te(n,e,92)*1.2;if(u<4)continue;let f=new A(l[0],u,l[1]),g=new A(c[0],u,c[1]),x=f.clone().add(g).multiplyScalar(.5);x.y-=f.distanceTo(g)*.08;let m=new vs(f,x,g);if(i.add("cable",new Va(m,12,.014,4),new Gt),te(n,e,93)<.4)for(let p=1;p<5;p++){let M=m.getPoint(p/5);i.add(["awnR","awnB","awnG"][p%3],new Be(.5,.7),Vt(M.x,M.y-.36,M.z,s?0:Math.PI/2))}t++;break}}function hM(i,t){let e=new Ao,n=ae*2/2,s=He*2/2,r=l=>te(l,777);for(let l=0;l<140;l++){let c=r(l)*Math.PI*2,h=85+r(l+500)*110,d=n+Math.cos(c)*h*1.05,u=s+Math.sin(c)*h;if(d>-8&&d<ae*2+8&&u>-8&&u<He*2+8)continue;let f=6+r(l+1e3)*12,g=6+r(l+2e3)*12,x=6+r(l+3e3)*14;e.add("plasterS"+l%4,new Se(f,x,g),Vt(d,x/2,u,r(l+4e3)*.3)),e.add("stone",new Se(f+.3,.4,g+.3),Vt(d,x,u,r(l+4e3)*.3));let m=r(l+5e3);m<.12?e.add("stone",new Fe(Math.min(f,g)*.38,16,8,0,Math.PI*2,0,Math.PI/2),Vt(d,x,u)):m<.18?(e.add("plasterS3",new fe(1.2,1.5,x+12,12),Vt(d+f/2,(x+12)/2,u)),e.add("stone",new fe(1.8,1.8,.5,12),Vt(d+f/2,x+9,u)),e.add("stone",new Qr(1.3,2.5,12),Vt(d+f/2,x+13.2,u))):m<.4&&e.add("metalLight",new fe(.7,.7,1.2,10),Vt(d,x+.6,u))}let o=new Ao;for(let l=0;l<26;l++){let c=r(l+9e3)*Math.PI*2,h=70+r(l+9100)*60,d=n+Math.cos(c)*h,u=s+Math.sin(c)*h;d>-4&&d<ae*2+4&&u>-4&&u<He*2+4||Af(o,d,u,9+r(l)*5,500+l)}let a=new le({color:13807740,roughness:1});for(let l=0;l<30;l++){let c=l/30*Math.PI*2,h=260+r(l+7e3)*120,d=new Fe(60+r(l+7100)*50,16,8),u=new Zt(d,a);u.scale.y=.18+r(l+7200)*.12,u.position.set(n+Math.cos(c)*h,-4,s+Math.sin(c)*h),i.add(u)}e.build(i,t,!1),o.build(i,t,!1)}var Ro=new A,c_=new Ae,uM=new A(0,0,1),wl=class{constructor(t,e="high"){this.scene=t,this.quality=e,this.soft=jd(),this.smokeTex=M0(),this.flameTex=_0();let n=new Be(.07,1);n.rotateX(Math.PI/2),n.translate(0,0,-.5);let s=n.clone();s.rotateZ(Math.PI/2);let r=new _e;{let u=n.toNonIndexed(),f=s.toNonIndexed(),g=new Float32Array(u.attributes.position.count*3*2);g.set(u.attributes.position.array,0),g.set(f.attributes.position.array,u.attributes.position.array.length);let x=new Float32Array(u.attributes.uv.count*2*2);x.set(u.attributes.uv.array,0),x.set(f.attributes.uv.array,u.attributes.uv.array.length),r.setAttribute("position",new Ie(g,3)),r.setAttribute("uv",new Ie(x,2))}let o=new vn({map:this.tracerTexture(),color:new Rt(16767120).multiplyScalar(3.2),transparent:!0,blending:xn,depthWrite:!1,side:$e});this.tracers=[];for(let u=0;u<64;u++){let f=new Zt(r,o.clone());f.visible=!1,f.frustumCulled=!1,t.add(f),this.tracers.push({m:f,from:new A,dir:new A,dist:0,travelled:0,life:0})}this.ti=0;let a=new le({map:Qd(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:1}),l=new le({map:$d(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,roughness:.4}),c=new Be(1,1);this.decals=[];for(let u=0;u<200;u++){let f=new Zt(c,a);f.visible=!1,f.renderOrder=1,t.add(f),this.decals.push(f)}this.di=0,this.bloods=[];for(let u=0;u<40;u++){let f=new Zt(c,l);f.visible=!1,f.renderOrder=1,t.add(f),this.bloods.push(f)}this.bi=0,this.scorchMat=new vn({map:b0(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),this.scorches=[],this.parts=[];let h=e==="low"?220:420;for(let u=0;u<h;u++){let f=new Ti(new ai({map:this.soft,transparent:!0,depthWrite:!1}));f.visible=!1,t.add(f),this.parts.push({s:f,life:0,max:1,vel:new A,grow:0,grav:0,a0:1,drag:2,spin:0,floor:-99})}this.pi=0,this.sparks=[];let d=new _e;this.sparkPos=new Float32Array(720),d.setAttribute("position",new Ie(this.sparkPos,3)),this.sparkLines=new Pa(d,new Kr({color:16760928,transparent:!0,blending:xn,depthWrite:!1})),this.sparkLines.frustumCulled=!1,t.add(this.sparkLines);for(let u=0;u<120;u++)this.sparks.push({p:new A,v:new A,life:0});this.si=0,this.debris=[],this.debrisGeo=new Se(.04,.04,.04),this.debrisMat=new le({color:9075298,roughness:.9}),this.smokes=[],this.lights=[];for(let u=0;u<2;u++){let f=new ci(16756832,0,8,2);t.add(f),this.lights.push({l:f,life:0,max:1,peak:0})}this.li=0,this.rings=[],this.ringMat=new vn({map:this.soft,color:16769216,transparent:!0,blending:xn,depthWrite:!1,side:$e})}tracerTexture(){let t=document.createElement("canvas");t.width=16,t.height=128;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.75,"rgba(255,240,200,0.7)"),n.addColorStop(1,"rgba(255,255,255,1)"),e.fillStyle=n,e.fillRect(0,0,16,128);let s=e.createLinearGradient(0,0,16,0);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=s,e.fillRect(0,0,16,128);let r=new Re(t);return r.colorSpace=xe,r}tracer(t,e){let n=this.tracers[this.ti++%this.tracers.length];n.dir.subVectors(e,t),n.dist=n.dir.length(),!(n.dist<2)&&(n.dir.divideScalar(n.dist),n.from.copy(t).addScaledVector(n.dir,.6),n.travelled=0,n.life=1,n.m.visible=!0,n.m.quaternion.setFromUnitVectors(uM,Ro.copy(n.dir).negate()),n.m.material.opacity=1)}impact(t,e,n,s,r,o,a=13350284,l="stone"){let c=this.decals[this.di++%this.decals.length];c.position.set(t+s*.008,e+r*.008,n+o*.008),c.lookAt(t+s,e+r,n+o),c.rotateZ(Math.random()*6);let h=l==="wood"?.07:l==="metal"?.05:.09+Math.random()*.03;c.scale.set(h,h,1),c.visible=!0;let d=l==="wood"?8019002:l==="metal"?7829367:a;for(let f=0;f<3;f++)this.particle(t+s*.05,e+r*.05,n+o*.05,s*(.6+Math.random())+(Math.random()-.5)*.5,r*.8+Math.random()*.6,o*(.6+Math.random())+(Math.random()-.5)*.5,d,.15,.7+Math.random()*.4,.9,.4,.55,this.smokeTex,3);let u=l==="metal"?0:5;for(let f=0;f<u;f++)this.particle(t,e,n,s*2.5+(Math.random()-.5)*3,r*2.5+Math.random()*2.5,o*2.5+(Math.random()-.5)*3,l==="wood"?5914146:10127978,.025,.6,0,9.8,1,this.soft,.5);if(l==="metal"||Math.random()<.35){let f=l==="metal"?8:3;for(let g=0;g<f;g++)this.spark(t,e,n,s*4+(Math.random()-.5)*5,r*4+Math.random()*4,o*4+(Math.random()-.5)*5)}}spark(t,e,n,s,r,o){let a=this.sparks[this.si++%this.sparks.length];a.p.set(t,e,n),a.v.set(s,r,o),a.life=.18+Math.random()*.25}blood(t,e,n,s,r){let o=r?12:7;for(let l=0;l<o;l++)this.particle(t,e,n,s.x*2.5+(Math.random()-.5)*1.6,s.y*2+Math.random()*1.2,s.z*2.5+(Math.random()-.5)*1.6,6948358,.05+Math.random()*.04,.45,.05,9.8,1,this.soft,.6);for(let l=0;l<2;l++)this.particle(t,e,n,s.x,s.y*.5,s.z,7997962,.18,.35,.8,0,.6,this.smokeTex,4);Ro.copy(s).normalize();let a=Qi(t,e,n,Ro.x,Ro.y,Ro.z,2.8);a?this.placeBlood(a.x,a.y,a.z,a.nx,a.ny,a.nz,r?.9:.6):(e<1.2||Math.random()<.5)&&this.placeBlood(t+s.x*.6,0,n+s.z*.6,0,1,0,.5)}placeBlood(t,e,n,s,r,o,a){let l=this.bloods[this.bi++%this.bloods.length];l.position.set(t+s*.01,e+r*.01+(r>.9?.012:0),n+o*.01),l.lookAt(t+s,e+r,n+o),l.rotateZ(Math.random()*6);let c=a*(.7+Math.random()*.6);l.scale.set(c,c,1),l.visible=!0}particle(t,e,n,s,r,o,a,l,c,h=0,d=0,u=1,f=this.soft,g=2,x=!1){let m=this.parts[this.pi++%this.parts.length];m.s.position.set(t,e,n),m.vel.set(s,r,o);let p=m.s.material;p.map!==f&&(p.map=f,p.needsUpdate=!0),p.color.setHex(a),p.opacity=u,m.a0=u,p.rotation=Math.random()*6,m.spin=(Math.random()-.5)*.8,m.s.scale.set(l,l,1);let b=x||a===16765562||a===16752704?xn:Hi;return p.blending!==b&&(p.blending=b,p.needsUpdate=!0),m.s.visible=!0,m.life=c,m.max=c,m.grow=h,m.grav=d,m.drag=g,m}flashLight(t,e,n,s,r=16756832){let o=this.lights[this.li++%this.lights.length];o.l.position.copy(t),o.l.color.setHex(r),o.l.distance=n,o.peak=e,o.life=s,o.max=s,o.l.intensity=e}muzzle(t){this.flashLight(t,8,7,.05,16760944),this.particle(t.x,t.y,t.z,0,.3,0,10130570,.12,.6,.6,-.2,.25,this.smokeTex,2)}ring(t,e,n){let s=new Zt(new ka(.6,1,48),this.ringMat.clone());s.rotation.x=-Math.PI/2,s.position.copy(t),s.position.y+=.2,this.scene.add(s),this.rings.push({m:s,t:0,dur:n,maxR:e})}throwDebris(t,e,n){for(let s=0;s<e;s++){let r=new Zt(this.debrisGeo,this.debrisMat);r.position.copy(t),r.position.y+=.3;let o=.5+Math.random();r.scale.set(o,o*.6,o),r.castShadow=!1,this.scene.add(r);let a=Math.random()*Math.PI*2;this.debris.push({m:r,v:new A(Math.cos(a)*n*Math.random(),3+Math.random()*n,Math.sin(a)*n*Math.random()),w:new A(Math.random()*10,Math.random()*10,0),t:0})}}explosion(t){this.flashLight(t,90,26,.5);for(let n=0;n<20;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*5;this.particle(t.x,t.y+.4,t.z,Math.cos(s)*r,1+Math.random()*5,Math.sin(s)*r,16756832,1.4+Math.random(),.45+Math.random()*.2,3.5,-.5,1,this.flameTex,4,!0)}for(let n=0;n<22;n++){let s=Math.random()*Math.PI*2,r=1+Math.random()*3.5;this.particle(t.x,t.y+.6,t.z,Math.cos(s)*r,.8+Math.random()*2.5,Math.sin(s)*r,4077618,1.6,2.8+Math.random(),1.8,-.25,.75,this.smokeTex,1.6)}for(let n=0;n<30;n++)this.spark(t.x,t.y+.3,t.z,(Math.random()-.5)*22,Math.random()*14,(Math.random()-.5)*22);this.throwDebris(t,10,6),this.ring(t,7,.4);let e=new Zt(new Be(3.8,3.8),this.scorchMat);e.rotation.x=-Math.PI/2,e.rotation.z=Math.random()*6,e.position.set(t.x,Math.max(.03,t.y-.05)+.01,t.z),this.scene.add(e),this.scorches.push(e)}bigExplosion(t){this.flashLight(t,300,70,1.2);for(let n=0;n<50;n++){let s=Math.random()*Math.PI*2,r=4+Math.random()*12;this.particle(t.x,t.y+.8,t.z,Math.cos(s)*r,Math.random()*12,Math.sin(s)*r,16754768,3+Math.random()*2,.9+Math.random()*.4,6,-2,1,this.flameTex,3,!0)}for(let n=0;n<45;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*6;this.particle(t.x,t.y+1.5,t.z,Math.cos(s)*r,2+Math.random()*7,Math.sin(s)*r,3025446,4,5+Math.random()*2,3.5,-.4,.85,this.smokeTex,1.2)}for(let n=0;n<80;n++)this.spark(t.x,t.y+.5,t.z,(Math.random()-.5)*40,Math.random()*28,(Math.random()-.5)*40);this.throwDebris(t,30,12),this.ring(t,22,.7);let e=new Zt(new Be(9,9),this.scorchMat);e.rotation.x=-Math.PI/2,e.position.set(t.x,Math.max(.03,t.y-.05)+.012,t.z),this.scene.add(e),this.scorches.push(e)}flashbang(t){this.flashLight(t,160,32,.3,16777215),this.particle(t.x,t.y,t.z,0,0,0,16777215,2.5,.15,10,0,1,this.soft,0,!0);for(let e=0;e<16;e++)this.spark(t.x,t.y,t.z,(Math.random()-.5)*16,Math.random()*10,(Math.random()-.5)*16);for(let e=0;e<6;e++)this.particle(t.x,t.y,t.z,Math.random()-.5,Math.random()*.5,Math.random()-.5,14605010,.8,2.5,.7,-.05,.5,this.smokeTex,1.5)}smoke(t,e){let n=new ce,s=[],r=this.quality==="low"?28:46;for(let o=0;o<r;o++){let a=.66+Math.random()*.12,l=new ai({map:this.smokeTex,color:new Rt(a,a*.98,a*.95),transparent:!0,depthWrite:!1,opacity:0}),c=new Ti(l),h=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*3.8;c.userData.target=new A(Math.cos(h)*d,.5+Math.random()*2.8,Math.sin(h)*d),c.userData.spin=(Math.random()-.5)*.12,c.userData.base=3.2+Math.random()*2.6,c.position.set(0,.3,0),c.scale.set(.5,.5,1),l.rotation=Math.random()*6,n.add(c),s.push(c)}n.position.copy(t),this.scene.add(n),this.smokes.push({group:n,sprites:s,t:0,dur:e})}clear(){for(let t of this.decals)t.visible=!1;for(let t of this.bloods)t.visible=!1;for(let t of this.scorches)this.scene.remove(t);this.scorches=[];for(let t of this.smokes)this.scene.remove(t.group);this.smokes=[];for(let t of this.debris)this.scene.remove(t.m);this.debris=[];for(let t of this.parts)t.s.visible=!1,t.life=0;for(let t of this.sparks)t.life=0}update(t){for(let n of this.tracers){if(n.life<=0)continue;n.travelled+=t*300;let s=Math.min(6,n.travelled),r=Math.min(n.dist,n.travelled);if(n.travelled-s>n.dist){n.life=0,n.m.visible=!1;continue}n.m.position.copy(n.from).addScaledVector(n.dir,r);let o=this.camPos?Math.max(.7,Math.min(4,n.m.position.distanceTo(this.camPos)/22)):1;n.m.scale.set(o,o,Math.max(.05,Math.min(s,r)))}let e=this.sparkPos;for(let n=0;n<this.sparks.length;n++){let s=this.sparks[n],r=n*6;s.life>0?(s.life-=t,s.v.y-=9.8*t,s.p.addScaledVector(s.v,t),s.p.y<.02&&(s.p.y=.02,s.v.y*=-.35,s.v.x*=.6,s.v.z*=.6),e[r]=s.p.x,e[r+1]=s.p.y,e[r+2]=s.p.z,e[r+3]=s.p.x-s.v.x*.02,e[r+4]=s.p.y-s.v.y*.02,e[r+5]=s.p.z-s.v.z*.02):(e[r]=e[r+3]=0,e[r+1]=e[r+4]=-100,e[r+2]=e[r+5]=0)}this.sparkLines.geometry.attributes.position.needsUpdate=!0;for(let n of this.parts){if(n.life<=0)continue;if(n.life-=t,n.life<=0){n.s.visible=!1;continue}n.vel.y-=n.grav*t,n.s.position.addScaledVector(n.vel,t),n.s.position.y<.02&&n.grav>0&&(n.s.position.y=.02,n.vel.set(0,0,0)),n.vel.multiplyScalar(Math.max(0,1-t*n.drag));let s=n.s.scale.x+n.grow*t;n.s.scale.set(s,s,1),n.s.material.rotation+=n.spin*t;let r=n.life/n.max;n.s.material.opacity=n.a0*Math.min(1,r*1.6)}for(let n=this.debris.length-1;n>=0;n--){let s=this.debris[n];s.t+=t,s.m.position.y>.03?(s.v.y-=9.8*t,s.m.position.addScaledVector(s.v,t),s.m.rotation.x+=s.w.x*t,s.m.rotation.y+=s.w.y*t):s.m.position.y=.03,s.t>6&&(this.scene.remove(s.m),this.debris.splice(n,1))}for(let n=this.rings.length-1;n>=0;n--){let s=this.rings[n];s.t+=t;let r=s.t/s.dur,o=.5+r*s.maxR;s.m.scale.set(o,o,o),s.m.material.opacity=Math.max(0,.6*(1-r)),r>=1&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.rings.splice(n,1))}for(let n of this.lights)if(n.life>0){n.life-=t;let s=Math.max(0,n.life/n.max);n.l.intensity=n.peak*s*s}for(let n=this.smokes.length-1;n>=0;n--){let s=this.smokes[n];s.t+=t;let r=Math.min(1,s.t/1.2),o=Math.min(1,Math.max(0,(s.dur-s.t)/3)),a=Math.min(1,s.t/2.5);for(let l of s.sprites){l.position.lerp(l.userData.target,Math.min(1,t*1.1)),l.position.y+=Math.sin(s.t*.4+l.userData.base)*t*.03;let c=l.userData.base*(.25+.75*a)*(1+(1-o)*.3);l.scale.set(c,c,1),l.material.opacity=.9*r*o,l.material.rotation+=t*l.userData.spin}s.t>s.dur&&(this.scene.remove(s.group),this.smokes.splice(n,1))}}};var dM=i=>document.getElementById(i),Tl=class{constructor(t){this.g=t,this.el={};for(let e of["hud","hpv","armv","armicon","timer","money","mdelta","wname","mag","res","scoreT","scoreCT","aliveT","aliveCT","round","killfeed","center","notice","targetname","progress","progresslabel","bombicon","buyicon","scope","blind","hurt","hitdir","spec","buy","board","radar","radarlabel","cross","c1","c2","c3","c4"])this.el[e]=dM(e);this.centerUntil=0,this.noticeUntil=0,this.moneyDeltaUntil=0,this.buyOpen=!1,this.buyCat=-1,this.hurtAlpha=0,this.hitAlpha=0,this.hitAngle=0,this.radarCtx=this.el.radar.getContext("2d"),this.buildRadarMap(),this.feed=[]}show(t){this.el.hud.classList.toggle("hidden",!t)}buildRadarMap(){let e=document.createElement("canvas");e.width=ae*4,e.height=He*4;let n=e.getContext("2d");for(let s=0;s<He;s++)for(let r=0;r<ae;r++){let o=Ke(r,s);n.fillStyle=o==="#"||o==="D"?"rgba(0,0,0,0)":o==="C"?"rgba(120,100,70,0.9)":o==="c"?"rgba(170,145,105,0.9)":o==="p"?"rgba(190,175,150,0.95)":o==="g"?"rgba(120,135,80,0.9)":o==="w"?"rgba(110,95,70,0.9)":o==="b"?"rgba(90,100,110,0.9)":o==="S"?"rgba(150,135,100,0.9)":"rgba(205,185,145,0.85)",n.fillRect(r*4,s*4,4,4)}n.font="bold 22px sans-serif",n.fillStyle="rgba(200,40,30,0.9)",n.textAlign="center",n.textBaseline="middle";for(let s of["A","B"]){let r=ji[s];n.fillText(s,r.center.x/2*4,r.center.z/2*4)}this.radarMap=e,this.radarScale=4}notice(t,e=2.5){this.txt(this.el.notice,t),this.noticeUntil=this.g.now+e}center(t,e="#f0e6d0",n=3){this.txt(this.el.center,t),this.el.center.style.color=e,this.centerUntil=this.g.now+n}moneyDelta(t){this.txt(this.el.mdelta,(t>=0?"+$":"-$")+Math.abs(t)),this.el.mdelta.style.color=t>=0?"#8fdc6e":"#ff6a4a",this.moneyDeltaUntil=this.g.now+2.5}hurt(t,e){this.hurtAlpha=Math.min(.9,this.hurtAlpha+t/60),e!==null&&(this.hitAlpha=1,this.hitAngle=e)}kill(t,e,n,s){let r=document.createElement("div"),o=this.g.player;(t===o||e===o)&&(r.className="me");let a=l=>l.team==="T"?"tc":"ctc";for(r.innerHTML=(t&&t!==e?`<span class="${a(t)}">${t.name}</span> `:"")+`<span style="opacity:.85">[${n}${s?" \u271BKopf":""}]</span> <span class="${a(e)}">${e.name}</span>`,this.el.killfeed.prepend(r),this.feed.push({d:r,t:this.g.now+6});this.el.killfeed.children.length>6;)this.el.killfeed.lastChild.remove()}txt(t,e){e=String(e),t._t!==e&&(t._t=e,t.textContent=e)}sty(t,e,n){let s="_s"+e;t[s]!==n&&(t[s]=n,t.style[e]=n)}update(t){let e=this.g,n=e.player,s=e.now,o=e.viewEntity()||n;this.txt(this.el.hpv,Math.max(0,Math.ceil(o.hp))),this.el.hpv.style.color=o.hp<=25?"#ff5a3c":"",this.txt(this.el.armv,Math.ceil(o.armor)),this.txt(this.el.armicon,o.helmet?"\u26D1":"\u26C9"),this.el.money.firstChild.textContent="$"+n.money,s>this.moneyDeltaUntil&&this.txt(this.el.mdelta,"");let a=o.curGun(),l=o.curDef();this.txt(this.el.wname,l.name+(a&&a.silenced?" (Schalld\xE4mpfer)":"")+(a&&a.burstMode?" (Feuersto\xDF)":"")),a?(this.txt(this.el.mag,a.mag),this.txt(this.el.res,"/ "+a.reserve)):l.type==="grenade"?(this.txt(this.el.mag,o.nades[o.cur]),this.txt(this.el.res,"")):(this.txt(this.el.mag,"\u2013"),this.txt(this.el.res,""));let c,h=!1;e.phase==="freeze"?c=e.phaseEnd-s:e.bomb.state==="planted"?(c=e.bomb.explodeAt-s,h=!0):e.phase==="live"?c=e.phaseEnd-s:c=0,c=Math.max(0,c),this.txt(this.el.timer,h?"\u{1F4A3} "+Math.ceil(c):Math.floor(c/60)+":"+String(Math.floor(c%60)).padStart(2,"0")),this.el.timer.classList.toggle("bomb",h),this.txt(this.el.scoreT,e.score.T),this.txt(this.el.scoreCT,e.score.CT),this.txt(this.el.aliveT,e.entities.filter(M=>M.team==="T"&&M.alive).length+" \u265F"),this.txt(this.el.aliveCT,"\u265F "+e.entities.filter(M=>M.team==="CT"&&M.alive).length),this.txt(this.el.round,"Runde "+e.roundNum),s>this.centerUntil&&this.txt(this.el.center,""),s>this.noticeUntil&&this.txt(this.el.notice,"");for(let M of this.feed)s>M.t&&M.d.remove();this.feed=this.feed.filter(M=>s<=M.t),this.el.bombicon.classList.toggle("hidden",!(n.alive&&n.hasBomb)),this.el.buyicon.classList.toggle("hidden",!e.canBuy(n)),this.buyOpen&&!e.canBuy(n)&&this.closeBuy();let d=o.zoom>0&&l.type==="sniper";this.el.scope.classList.toggle("hidden",!d);let u=!d&&l.type!=="sniper"&&o.alive;if(this.el.cross.style.display=u||l.type==="sniper"&&!d&&o.alive?"":"none",!this.crossSet){this.crossSet=!0;let M=4,b=7,y=2,C=(T,S,E,v,_)=>{T.style.left=S+"px",T.style.top=E+"px",T.style.width=v+"px",T.style.height=_+"px"};C(this.el.c1,-y/2,-M-b,y,b),C(this.el.c2,-y/2,M,y,b),C(this.el.c3,-M-b,-y/2,b,y),C(this.el.c4,M,-y/2,b,y)}let f=Math.max(0,Math.min(1,(o.blindUntil-s)/1.5))*o.blindStrength;this.sty(this.el.blind,"opacity",f.toFixed(3)),this.hurtAlpha=Math.max(0,this.hurtAlpha-t*1.5),this.sty(this.el.hurt,"opacity",this.hurtAlpha.toFixed(3)),this.hitAlpha=Math.max(0,this.hitAlpha-t*1.2);let g=this.el.hitdir.firstChild;g.style.opacity=this.hitAlpha.toFixed(3),g.style.transform=`rotate(${this.hitAngle}rad)`;let x=null,m="";if(n.planting&&(x=(s-n.planting)/Le.plant,m="Bombe wird gelegt \u2026"),n.defusing&&(x=(s-n.defusing)/(n.hasKit?Le.defuseKit:Le.defuse),m="Bombe wird entsch\xE4rft \u2026"),this.el.progress.classList.toggle("hidden",x===null),this.txt(this.el.progresslabel,m),x!==null&&(this.el.progress.firstChild.style.width=Math.min(100,x*100)+"%"),n.alive)this.txt(this.el.spec,"");else{let M=e.specTarget;this.txt(this.el.spec,M?`Zuschauer: ${M.name} (${Math.ceil(M.hp)} HP) \u2013 Klick: n\xE4chster Spieler`:"Du bist tot \u2013 warte auf die n\xE4chste Runde")}let p=e.aimedEntity;if(p){let M=p.team===n.team?`<span class="${p.team==="T"?"tc":"ctc"}">Teamkamerad: ${p.name} \xB7 ${Math.ceil(p.hp)} HP</span>`:`<span style="color:#ff6a4a">Gegner: ${p.name}${p.skill?" ("+p.skill.label+")":""}</span>`;this.el.targetname._t!==M&&(this.el.targetname._t=M,this.el.targetname.innerHTML=M)}else this.txt(this.el.targetname,"");this.radarT=(this.radarT||0)+t,this.radarT>=1/30&&(this.radarT=0,this.drawRadar(o)),this.txt(this.el.radarlabel,e.locationName(o.pos))}drawRadar(t){let e=this.g,n=this.radarCtx,s=180,r=this.radarScale,o=1.35;n.clearRect(0,0,s,s),n.save(),n.beginPath(),n.arc(s/2,s/2,s/2-2,0,Math.PI*2),n.clip(),n.translate(s/2,s/2),n.rotate(t.yaw),n.scale(o,o);let a=t.pos.x/2*r,l=t.pos.z/2*r;n.drawImage(this.radarMap,-a,-l);let c=(d,u,f=3.2)=>{n.fillStyle=u,n.beginPath(),n.arc(d.x/2*r-a,d.z/2*r-l,f,0,Math.PI*2),n.fill()},h=e.now;for(let d of e.entities)!d.alive||d===t||(d.team===e.player.team?c(d.pos,d.team==="T"?"#f0c060":"#7fb8ff"):e.spotted.get(d.id)>h-1.2&&c(d.pos,"#ff3b2b"));(e.bomb.state==="dropped"||e.bomb.state==="planted")&&(e.player.team==="T"||e.bomb.state==="planted")&&c(e.bomb.pos,h%1<.5?"#ff6a00":"#ffd000",4),n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(s/2,s/2-7),n.lineTo(s/2-5,s/2+5),n.lineTo(s/2+5,s/2+5),n.fill()}toggleBuy(){this.buyOpen?this.closeBuy():this.openBuy()}openBuy(){if(!this.g.canBuy(this.g.player)){this.notice(this.g.buyReason());return}this.buyOpen=!0,this.buyCat=-1,this.el.buy.classList.remove("hidden"),this.renderBuy(),document.exitPointerLock&&document.exitPointerLock()}closeBuy(t=!0){this.buyOpen&&(this.buyOpen=!1,this.el.buy.classList.add("hidden"),t&&this.g.lockPointer())}buyKey(t){if(this.buyCat<0){let e=mr[t-1];if(!e)return;if(e.action){this.g.buy(this.g.player,e.action),this.renderBuy();return}this.buyCat=t-1,this.renderBuy()}else{let e=mr[this.buyCat].items[t-1];e&&(this.g.buy(this.g.player,e)?this.closeBuy():this.renderBuy())}}hasTenth(){let t=mr[this.buyCat];return!!(t&&t.items&&t.items.length>=10)}renderBuy(){let t=this.g.player,e=this.el.buy,n=mr.map((r,o)=>`<div class="row ${o===this.buyCat?"sel":""}" data-cat="${o}"><span><span class="key">${o+1}</span>${r.name}</span></div>`).join(""),s='<h2>W\xE4hle eine Kategorie</h2><div class="stats">Kaufe mit Mausklick oder Zifferntasten. Kaufen ist nur in der Kaufzone und in den ersten Sekunden der Runde m\xF6glich.</div>';if(this.buyCat>=0){let r=mr[this.buyCat];s=`<h2>${r.name}</h2>`+r.items.map((a,l)=>{let c=Nd(a),h=this.g.canBuyItem(t,a),d=c.team?` <span style="opacity:.6;font-size:12px">(${c.team==="T"?"nur T":"nur CT"})</span>`:"";return`<div class="row ${h===!0?"":"off"}" data-item="${a}" title="${h===!0?"":h}"><span><span class="key">${(l+1)%10}</span>${c.name}${d}</span><span class="price">$${c.price}</span></div>`}).join("");let o=je[r.items[0]];o&&o.dmg&&(s+='<div class="stats">Schaden \xB7 Magazin \xB7 Preis siehe Liste. Rechtsklick: Zoom / Schalld\xE4mpfer / Feuersto\xDF je nach Waffe.</div>')}e.innerHTML=`<div class="cats"><h2>Kaufmen\xFC \xB7 $${t.money}</h2>${n}<div class="foot">[B] oder [Esc] schlie\xDFen \xB7 [R\xFCcktaste] zur\xFCck</div></div><div class="items">${s}</div>`,e.querySelectorAll("[data-cat]").forEach(r=>r.addEventListener("click",()=>{this.buyKey(+r.dataset.cat+1)})),e.querySelectorAll("[data-item]").forEach(r=>r.addEventListener("click",()=>{this.g.buy(t,r.dataset.item)?this.closeBuy():this.renderBuy()}))}showBoard(t){if(this.el.board.classList.toggle("hidden",!t),!t)return;let e=this.g,n=s=>{let o=e.entities.filter(a=>a.team===s).sort((a,l)=>l.kills-a.kills||a.deaths-l.deaths).map(a=>`<tr class="${a.alive?"":"dead"} ${a===e.player?"me":""}"><td>${a.name}${a.skill?` <span class="lvl lvl-${a.skill.key}">${a.skill.label}</span>`:""}${a.hasBomb&&e.player.team==="T"?" \u{1F4A3}":""}</td><td>${a.alive?"":"TOT"}</td><td>${a.kills}</td><td>${a.deaths}</td><td>${s===e.player.team?"$"+a.money:""}</td></tr>`).join("");return`<h3 class="${s==="T"?"tc":"ctc"}">${s==="T"?"Terroristen":"Antiterroreinheit"} \u2013 ${e.score[s]}</h3><table><tr><th>Name</th><th></th><th>Kills</th><th>Tode</th><th>Geld</th></tr>${o}</table>`};this.el.board.innerHTML=n("T")+n("CT")+`<div style="opacity:.6;font-size:12px">Runde ${e.roundNum} \xB7 Gewonnen hat, wer zuerst ${Le.winRounds} Runden holt \xB7 Seitenwechsel nach ${Le.halftime} Runden</div>`}};var Rf=new A,fM=new A,pM=new Ae,mM={head:4,chest:1,stomach:1.25,legs:.75},Al=class{constructor(t,e){this.opts=e,i0(e.map||"oase"),e.freeze!=null&&(Le.freeze=Math.max(1,Math.min(30,+e.freeze||10))),this.canvas=t,this.now=0;let n=this.quality=e.gfx==="low"||e.gfx==="ultra"?e.gfx:"high";this.renderer=new wa({canvas:t,antialias:n==="low",powerPreference:"high-performance",stencil:!1}),this.basePR=Math.min(devicePixelRatio,n==="ultra"?2:n==="high"?1.25:1),this.renderer.setPixelRatio(this.basePR),this.renderer.toneMapping=so,this.renderer.toneMappingExposure=.95,this.renderer.shadowMap.enabled=n!=="low",this.renderer.shadowMap.type=Oh,this.renderer.shadowMap.autoUpdate=n!=="high",this.renderer.autoClear=!1,kd(n==="low"?2:Math.min(16,this.renderer.capabilities.getMaxAnisotropy())),yf(n),this.scene=new qi,this.scene.fog=new Ta(14076596,.0046),this.camera=new ln(74,1,.05,1500),this.baseFov=74,this.sky=A0(),this.scene.add(this.sky),this.scene.environment=_f(this.renderer),this.scene.environmentIntensity=.55,this.lights=bf(this.scene,n),this.lights.follow(new A(60,0,64)),this.world=Tf(this.scene,n)||{},this.dust=n==="low"?null:Ef(this.scene),this.effects=new wl(this.scene,n),this.effects.camPos=this.camera.position,this.viewmodel=new fl,this.viewmodel.setEnvironment(this.scene.environment),this.post=n==="low"?null:Sf(this.renderer,this.scene,this.camera,this.viewmodel.scene,this.viewmodel.camera,n,this.sky),this.hud=new Tl(this),this.entities=[],this.drops=[],this.grenades=[],this.smokes=[],this.spotted=new Map,this.score={T:0,CT:0},this.lossStreak={T:0,CT:0},this.roundNum=1,this.phase="freeze",this.phaseEnd=0,this.bomb={state:"none",pos:new A,mesh:null,site:null},this.bombMesh=Ts("c4",{world:!0}),this.bombMesh.scale.setScalar(1.25),this.bombMesh.visible=!1,this.bombLight=new ci(16719872,0,4),this.scene.add(this.bombLight),this.scene.add(this.bombMesh),this.specIdx=0,this.specTarget=null,this.mouseDX=0,this.mouseDY=0,this.aimedEntity=null,this.paused=!1,this.over=!1,this.setupTeams(),this.resize(),this.prewarm(),addEventListener("resize",()=>this.resize())}adaptResolution(t){let e=this.adapt||(this.adapt={acc:0,n:0,t:0,scale:1});if(t<=0||t>=.2||(e.acc+=t,e.n++,e.t+=t,e.t<1.5))return;let n=e.acc/e.n;e.acc=0,e.n=0,e.t=0;let s=e.scale;n>1/50?s=Math.max(.5,s-(n>1/35?.15:.08)):n<1/75&&(s=Math.min(1,s+.05)),Math.abs(s-e.scale)>.01&&(e.scale=s,this.renderer.setPixelRatio(this.basePR*s),this.resize())}prewarm(){let t=[];this.scene.traverse(e=>{e.visible||(t.push(e),e.visible=!0)});try{this.renderer.compile(this.scene,this.camera),this.post?this.post.composer.render(.016):this.renderer.render(this.scene,this.camera)}catch(e){console.warn(e)}for(let e of t)e.visible=!1;this.renderer.compile(this.viewmodel.scene,this.viewmodel.camera)}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e,!1),this.post&&this.post.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.viewmodel.camera.aspect=t/e,this.viewmodel.camera.updateProjectionMatrix()}setupTeams(){let t=this.opts,e=t.team;e==="auto"&&(e=Math.random()<.5?"T":"CT");let n=[...Td].sort(()=>Math.random()-.5);this.player=new uo(this,"Du",e,!1),this.entities.push(this.player);for(let s of["T","CT"]){let r=t.size-(s===e?1:0);for(let o=0;o<r;o++){let a=new uo(this,"BOT "+n.pop(),s,!0),l=t.difficulty==="gemischt"?["leicht","normal","schwer"][o%3]:t.difficulty;a.brain=new ol(a,this,l),a.skill=a.brain.sk,this.entities.push(a)}}for(let s of this.entities)s.money=Wn.start,s.resetLoadout(),this.makeModel(s)}makeModel(t){t.model&&t.model.dispose(),t.model=ff(t.team,this.entities.indexOf(t)+(t.team==="T"?0:1)),this.scene.add(t.model.root)}start(){this.newRound()}isNear(t,e){return(this.viewEntity()||this.player).pos.distanceToSquared(t)<e*e}roundTimeLeft(){return this.phase==="live"?this.phaseEnd-this.now:Le.time}newRound(){this.effects.clear();for(let n of this.drops)this.scene.remove(n.mesh);this.drops=[];for(let n of this.grenades)this.scene.remove(n.mesh);this.grenades=[],this.smokes=[],this.spotted.clear(),this.bomb.state="none",this.bombMesh.visible=!1,this.bombLight.intensity=0,this.bombFetcher=null,this.defuserBot=null,this.bomb.defuser=null;let t={T:[...nl.T].sort(()=>Math.random()-.5),CT:[...nl.CT].sort(()=>Math.random()-.5)};for(let n of this.entities){n.alive||n.resetLoadout(),n.alive=!0,n.hp=100,n.hasBomb=!1,n.planting=0,n.defusing=0,n.blindUntil=0,n.pendingThrow=null,n.reloadEnd=0,n.zoom=0,n.rezoomAt=0;let s=t[n.team].pop();n.pos.set(s.x+(Math.random()-.5)*.4,0,s.z+(Math.random()-.5)*.4),n.vel.set(0,0,0),n.onGround=!0,n.crouchAmt=0,n.yaw=n.team==="T"?0:Math.PI,n.pitch=0,n.punchP=n.punchY=0,n.cur=n.bestSlot(),n.switchEnd=0,n.frozen=!0,n.model.root.visible=!0,n.model.deathT=0,n.input.fire=n.input.alt=n.input.use=!1}let e=this.entities.filter(n=>n.team==="T");if(e.length){let n=e[Math.floor(Math.random()*e.length)];n.hasBomb=!0,this.bomb.state="carried"}this.phase="freeze",this.phaseEnd=this.now+Le.freeze,this.roundStart=this.now,this.planBots();for(let n of this.entities)n.isBot&&setTimeout(()=>{},0);this.botsBought=!1,this.hud.center(`Runde ${this.roundNum}`,"#e8b04a",2.5),this.player.hasBomb&&this.hud.notice("Du tr\xE4gst die Bombe! Lege sie auf Platz A oder B (E halten).",5),this.player.select(this.player.bestSlot(),!0),this.hud.closeBuy(!1)}planBots(){let t=Math.random()<.5?"A":"B",e=n0[t],n=Math.random()<.35;this.entities.filter(l=>l.isBot&&l.team==="T").forEach((l,c)=>{let h=n&&c%2?e[1]:e[n||Math.random()<.65?0:1];l.brain.plan({site:t,waypoints:h.map(d=>({...d})),startDelay:this.now+Le.freeze+Math.random()*2.5})});let r=this.entities.filter(l=>l.isBot&&l.team==="CT"),o=["A","B","A","B","MID","A","B"],a=Math.floor(Math.random()*2);r.forEach((l,c)=>{let h=o[(c+a)%o.length],d=fr[h],u=d[(c+Math.floor(Math.random()*d.length))%d.length];l.brain.plan({site:h==="MID"?"A":h,hold:{pos:u[0],look:u[1],site:h},startDelay:this.now+Le.freeze+Math.random()*1.5})})}endRound(t,e){if(this.phase==="end"||this.phase==="over")return;this.phase="end",this.phaseEnd=this.now+Le.end,this.score[t]++;let n=t==="T"?"CT":"T",s=e==="bomb"||e==="defuse";for(let o of this.entities)if(o.team===t)this.addMoney(o,s?Wn.winBomb:Wn.win);else{let a=Math.min(Wn.lossMax,Wn.lossBase+Wn.lossStep*this.lossStreak[n]);this.addMoney(o,a+(n==="T"&&this.bombWasPlanted?Wn.plantBonus:0))}this.lossStreak[t]=0,this.lossStreak[n]++;let r={elim:t==="T"?"Die Terroristen gewinnen!":"Die Antiterroreinheit gewinnt!",bomb:"Ziel zerst\xF6rt \u2013 die Terroristen gewinnen!",defuse:"Bombe entsch\xE4rft \u2013 die Antiterroreinheit gewinnt!",time:"Zeit abgelaufen \u2013 die Antiterroreinheit gewinnt!"}[e];this.hud.center(r,t==="T"?"#e8b04a":"#6fa8e8",Le.end),$t.jingle(t===this.player.team),this.lastWinner=t}afterRoundEnd(){let t=Le.halftime;if(this.score.T>=Le.winRounds||this.score.CT>=Le.winRounds||this.roundNum>=Le.maxRounds){this.gameOver();return}if(this.roundNum++,this.bombWasPlanted=!1,this.roundNum===t+1){for(let e of this.entities)e.team=e.team==="T"?"CT":"T",e.money=Wn.start,e.alive=!1,this.makeModel(e);this.score={T:this.score.CT,CT:this.score.T},this.lossStreak={T:0,CT:0},this.newRound(),this.hud.center("Seitenwechsel!","#e8b04a",3);return}this.newRound()}gameOver(){this.phase="over",this.over=!0;let t=this.player.team,e=this.score[t]>this.score[t==="T"?"CT":"T"],n=this.score.T===this.score.CT;this.onGameOver&&this.onGameOver(n?"Unentschieden":e?"Sieg!":"Niederlage",`Endstand ${this.score.T} : ${this.score.CT} (T : CT) \xB7 Deine Bilanz: ${this.player.kills} Kills, ${this.player.deaths} Tode`)}addMoney(t,e){let n=t.money;t.money=Math.max(0,Math.min(Wn.max,t.money+e)),t===this.player&&t.money!==n&&this.hud.moneyDelta(t.money-n)}checkElimination(){if(this.phase!=="live"&&this.phase!=="freeze")return;let t=this.entities.some(n=>n.team==="T"&&n.alive);this.entities.some(n=>n.team==="CT"&&n.alive)?!t&&this.bomb.state!=="planted"&&this.endRound("CT","elim"):this.endRound("T","elim")}canBuy(t){return t.alive&&(this.phase==="freeze"||this.phase==="live"&&this.now-this.phaseEnd+Le.time<Le.buy)&&s0(t.team,t.pos.x,t.pos.z)}buyReason(){return this.player.alive?s0(this.player.team,this.player.pos.x,this.player.pos.z)?"Die Kaufzeit ist abgelaufen.":"Du bist nicht in der Kaufzone.":"Du bist tot."}canBuyItem(t,e){let n=je[e]||pr[e];return n?n.team&&n.team!==t.team?"Nicht f\xFCr dein Team":t.money<n.price?"Nicht genug Geld":e==="vest"&&t.armor>=100?"Bereits volle Weste":e==="vesthelm"&&t.armor>=100&&t.helmet||e==="kit"&&t.hasKit?"Bereits vorhanden":n.type==="grenade"&&t.nades[e]>=n.max?"Maximum erreicht":je[e]&&n.slot==="primary"&&t.primary&&t.primary.id===e||je[e]&&n.slot==="secondary"&&t.secondary&&t.secondary.id===e?"Bereits vorhanden":!0:"Unbekannt"}buy(t,e){if(!this.canBuy(t))return t===this.player&&(this.hud.notice(this.buyReason()),$t.denied()),!1;if(e==="ammo1"||e==="ammo2"){let r=e==="ammo1"?t.primary:t.secondary;if(!r||r.reserve>=r.def.reserve)return t===this.player&&$t.denied(),!1;let o=e==="ammo1"?60:40,a=Math.ceil((r.def.reserve-r.reserve)/r.def.mag),l=Math.min(t.money-t.money%o,a*o);return l<o?(t===this.player&&(this.hud.notice("Nicht genug Geld."),$t.denied()),!1):(r.reserve=Math.min(r.def.reserve,r.reserve+l/o*r.def.mag),this.addMoney(t,-l),t===this.player&&$t.buy(),!0)}let n=this.canBuyItem(t,e);if(n!==!0)return t===this.player&&(this.hud.notice(n+"."),$t.denied()),!1;let s=je[e]||pr[e];if(this.addMoney(t,-s.price),e==="vest")t.armor=100;else if(e==="vesthelm")t.armor=100,t.helmet=!0;else if(e==="kit")t.hasKit=!0;else if(s.type==="grenade")t.nades[e]++,t===this.player&&!this.hud.buyOpen&&t.select(e);else{let r=s.slot==="primary"?t.primary:t.secondary;r&&this.dropGun(t,r,!0),t.giveGun(e)}return t===this.player&&($t.buy(),this.onPlayerWeaponChanged()),!0}botBuy(t){let e=t.team==="T",n=e?"ak47":"m4a1",s=Math.random(),r=t.skill?t.skill.buy:.8;if(Math.random()>r&&t.money>=1500&&!t.primary){let l=["m3","xm1014","mp5","p90","ump45","scout",e?"mac10":"tmp",e?"galil":"famas","m249",e?"g3sg1":"sg550"];for(let c=0;c<4&&!t.primary;c++){let h=l[Math.floor(Math.random()*l.length)];t.money>=je[h].price&&this.buy(t,h)}t.select(t.bestSlot(),!0);return}let o=l=>(je[l]||pr[l]).price,a=this.roundNum===1||this.roundNum===Le.halftime+1;t.primary||(t.money>=5750&&s<.18?this.buy(t,"awp"):t.money>=o(n)+1e3?this.buy(t,s<.1?e?"sg552":"aug":n):t.money>=o(n)+650?this.buy(t,n):t.money>=(e?2e3:2250)+650&&!a?this.buy(t,e?"galil":"famas"):t.money>=2400&&!a&&s<.7&&this.buy(t,["mp5","ump45",e?"mac10":"tmp","m3","p90"][Math.floor(Math.random()*5)])),(t.armor<60||!t.helmet)&&(t.money>=1e3&&!a?this.buy(t,"vesthelm"):t.money>=650&&t.armor<60&&this.buy(t,"vest")),!t.primary&&t.money>=650&&Math.random()<.35&&t.secondary&&t.secondary.id!=="deagle"&&this.buy(t,"deagle"),t.money>=300&&Math.random()<.6&&this.buy(t,"he"),t.money>=200&&Math.random()<.4&&this.buy(t,"flash"),t.money>=300&&Math.random()<.25&&this.buy(t,"smoke"),!e&&t.money>=200&&Math.random()<.6&&this.buy(t,"kit"),t.select(t.bestSlot(),!0)}rayEntity(t,e,n,s){let r=t.height(),o=t.pos.y+r,a=null,l=t.pos.x-Math.sin(t.yaw)*.03,c=o-.15,h=t.pos.z-Math.cos(t.yaw)*.03,d=.16,u=e.x-l,f=e.y-c,g=e.z-h,x=u*n.x+f*n.y+g*n.z,m=u*u+f*f+g*g-d*d,p=x*x-m;if(p>=0){let w=-x-Math.sqrt(p);w>0&&w<s&&(a={t:w,group:"head"})}let M=o-.29,b=.24,y=[t.pos.x-b,t.pos.y,t.pos.z-b],C=[t.pos.x+b,M,t.pos.z+b],T=[e.x,e.y,e.z],S=[n.x,n.y,n.z],E=0,v=a?a.t:s,_=!0;for(let w=0;w<3;w++){if(Math.abs(S[w])<1e-9){if(T[w]<y[w]||T[w]>C[w]){_=!1;break}continue}let L=(y[w]-T[w])/S[w],I=(C[w]-T[w])/S[w];if(L>I&&([L,I]=[I,L]),E=Math.max(E,L),v=Math.min(v,I),E>v){_=!1;break}}if(_&&E>0){let w=(e.y+n.y*E-t.pos.y)/(M-t.pos.y);a={t:E,group:w<.47?"legs":w<.68?"stomach":"chest"}}return a}fireBullet(t,e,n,s,r,o){let a=e.clone(),l=8192*.0254,c=r,h=s.penetrate||0,d=0,u=t.eye(new A).addScaledVector(n,.6).add(new A(Math.cos(t.yaw)*.12,-.12,-Math.sin(t.yaw)*.12));for(let f=0;f<4;f++){let g=Qi(a.x,a.y,a.z,n.x,n.y,n.z,l),x=g?g.dist:l,m=null,p=null,M=x;for(let C of this.entities){if(C===t||!C.alive||Math.abs(C.pos.x-a.x)>M+2&&Math.abs(C.pos.z-a.z)>M+2)continue;let T=this.rayEntity(C,a,n,M);T&&T.t<M&&(m=C,p=T,M=T.t)}let b=t.isBot?Math.random()<.85:o&&Math.random()<.75;if(m){let C=a.clone().addScaledVector(n,M);b&&this.effects.tracer(u,C);let T=d+M,S=c*Math.pow(s.range,T/(500*.0254));if(this.damage(m,S*mM[p.group],t,s,p.group,n,C),h>0&&(s.type==="sniper"||s.penetrate>1)){a=C.addScaledVector(n,.6),l-=M+.6,d+=M+.6,c*=.5,h--;continue}return}if(!g){b&&this.effects.tracer(u,a.clone().addScaledVector(n,80));return}let y=new A(g.x,g.y,g.z);if(b&&this.effects.tracer(u,y),!g.sky){let C=g.cell==="c"||g.cell==="C"||g.cell==="D";this.effects.impact(g.x,g.y,g.z,g.nx,g.ny,g.nz,C?9071168:14206106,C?"wood":g.cell==="b"?"metal":"stone"),this.isNear(y,25)&&($t.impact(y),$t.ricochet(y))}if(h>0&&g.pen){let C=y.clone(),T=0;for(;T<2.6&&$i(C.x,C.y,C.z);)C.addScaledVector(n,.05),T+=.05;if(T<2.6){this.effects.impact(C.x,C.y,C.z,n.x,n.y,n.z,9071168,"wood"),a=C,l-=g.dist+T,d+=g.dist+T,c*=T>1?.35:.6,h--;continue}}return}}meleeTrace(t,e,n,s,r){let o=null,a=null,l=s;for(let h of this.entities){if(h===t||!h.alive)continue;let d=this.rayEntity(h,e,n,l);d&&(o=h,a=d,l=d.t)}if(o){let h=-Math.sin(o.yaw),d=-Math.cos(o.yaw),u=h*n.x+d*n.z>.5,f=e.clone().addScaledVector(n,l);return this.damage(o,r*(u?3:1)*(a.group==="head"?1.5:1),t,je.knife,a.group==="head"?"head":"chest",n,f),!0}let c=Qi(e.x,e.y,e.z,n.x,n.y,n.z,s);return c?(this.effects.impact(c.x,c.y,c.z,c.nx,c.ny,c.nz),!0):!1}damage(t,e,n,s,r,o,a){if(!t.alive||n&&n!==t&&n.team===t.team)return;let l=e;if(t.armor>0&&r!=="legs"&&(r!=="head"||t.helmet)&&r!=="none"&&s.pen!==void 0){let h=l*s.pen,d=(l-h)*.5;d>t.armor&&(h=l-t.armor*2,d=t.armor),t.armor=Math.max(0,t.armor-d),l=h}if(l=Math.max(1,Math.round(l)),t.hp-=l,t.lastHurt=this.now,r!=="none"&&(t.vel.x*=.5,t.vel.z*=.5),a&&r!=="none"&&(this.effects.blood(a.x,a.y,a.z,o,r==="head"),t.model&&t.model.hit(),(this.isNear(a,30)||n===this.player)&&$t.hit(n===this.player?null:a,r==="head",t.helmet)),t===this.player){let h=null;if(n&&n!==t){let d=n.pos.x-t.pos.x,u=n.pos.z-t.pos.z;h=-(Math.atan2(-d,-u)-t.yaw)}this.hud.hurt(l,h),t.punchP+=.03}t.isBot&&t.brain&&t.brain.onDamaged(n),t.hp<=0&&this.kill(t,n,s,r==="head")}kill(t,e,n,s){t.alive=!1,t.hp=0,t.deaths++,t.planting=0,t.defusing=0,t.zoom=0,t.deathTime=this.now,t.deathDir=Math.random()<.5?1:-1,e&&e!==t&&(e.team===t.team?(e.kills--,this.addMoney(e,Wn.teamkill)):(e.kills++,this.addMoney(e,n.reward??Wn.kill))),this.hud.kill(e,t,n?n.name:"Welt",s);let r=t.primary||t.secondary;r&&this.dropGun(t,r,!1);for(let o of["he","flash","smoke"])t.nades[o]>0&&t.cur;t.hasBomb&&this.dropBomb(t),t===this.player&&(this.specTarget=null,this.deathCamUntil=this.now+2.2,this.killer=e,this.hud.closeBuy(!1),this.hud.center(e&&e!==t?`Get\xF6tet von ${e.name} (${n.name}${s?", Kopfschuss":""})`:"Du bist gestorben","#ff6a4a",3)),this.defuserBot===t&&(this.defuserBot=null),this.bomb.defuser===t&&(this.bomb.defuser=null),this.checkElimination()}dropGun(t,e,n){e===t.primary?t.primary=null:e===t.secondary&&(t.secondary=null);let s=Ts(e.id,{silenced:e.silenced,world:!0});s.traverse(l=>{l.isMesh&&(l.castShadow=!0)});let r=t.eye(new A),o=t.viewDir(new A,!1),a={kind:"gun",gun:e,mesh:s,pos:r.clone().addScaledVector(o,.5),vel:o.clone().multiplyScalar(t.alive?5:1.5).add(t.vel),owner:t,ownerUntil:this.now+1.2,rest:!1};a.pos.y-=.3,s.position.copy(a.pos),s.rotation.y=Math.random()*6,this.scene.add(s),this.drops.push(a),t.alive&&(t.cur==="primary"||t.cur==="secondary")&&!t.curGun()&&t.select(t.bestSlot(),!0),t===this.player&&!n&&this.onPlayerWeaponChanged()}dropBomb(t){t.hasBomb=!1,t.cur==="c4"&&t.select(t.bestSlot(),!0);let e=t.pos.clone();e.y+=1;let n={kind:"bomb",mesh:this.bombMesh,pos:e,vel:t.viewDir(new A,!1).multiplyScalar(t.alive?4:.5),owner:t,ownerUntil:this.now+1.2,rest:!1};this.bombMesh.visible=!0,this.drops.push(n),this.bomb.state="dropped",this.bomb.pos.copy(e),this.bomb.drop=n,t.team==="T"&&this.assignBombFetcher(),this.player.team==="T"&&this.hud.notice("Die Bombe wurde fallen gelassen!")}assignBombFetcher(){let t=null,e=1/0;for(let n of this.entities){if(!n.alive||n.team!=="T"||!n.isBot)continue;let s=n.pos.distanceTo(this.bomb.pos);s<e&&(e=s,t=n)}this.bombFetcher=t}playerDrop(){let t=this.player;if(!t.alive)return;if(t.cur==="c4"&&t.hasBomb){this.dropBomb(t);return}let e=t.curGun();e&&this.dropGun(t,e,!1)}playerUse(){let t=this.player,e=null,n=1.8;for(let s of this.drops){if(s.kind!=="gun")continue;let r=Math.hypot(s.pos.x-t.pos.x,s.pos.z-t.pos.z);r<n&&(n=r,e=s)}if(e){let r=e.gun.def.slot==="primary"?t.primary:t.secondary;r&&this.dropGun(t,r,!0),this.pickup(t,e)}}pickup(t,e){this.scene.remove(e.mesh),this.drops.splice(this.drops.indexOf(e),1);let n=e.gun;n.def.slot==="primary"?t.primary=n:t.secondary=n,t===this.player&&($t.pickup(null),this.hud.notice("Aufgehoben: "+n.def.name,1.5)),(t.cur==="knife"||t.cur===n.def.slot||n.def.slot==="primary"&&t.cur==="secondary")&&t.select(n.def.slot,!0),t===this.player&&this.onPlayerWeaponChanged()}updateDrops(t){for(let e of[...this.drops]){if(!e.rest){e.vel.y-=20.32*t;let n=e.pos.clone().addScaledVector(e.vel,t);$i(n.x,e.pos.y,e.pos.z)&&(e.vel.x*=-.3,n.x=e.pos.x),$i(n.x,e.pos.y,n.z)&&(e.vel.z*=-.3,n.z=e.pos.z);let s=Math.max(0,Rn(Math.floor(n.x/2),Math.floor(n.z/2))),r=s<=e.pos.y+.05?s:0;n.y<=r+.05&&(n.y=r+.05,e.vel.set(0,0,0),e.rest=!0),e.pos.copy(n),e.mesh.position.copy(e.pos),e.kind==="bomb"&&this.bomb.pos.copy(e.pos)}e.kind==="gun"&&(e.mesh.rotation.z=Math.PI/2);for(let n of this.entities){if(!n.alive||n===e.owner&&this.now<e.ownerUntil)continue;let s=n.pos.x-e.pos.x,r=n.pos.z-e.pos.z;if(!(s*s+r*r>1||Math.abs(n.pos.y-e.pos.y)>1.6))if(e.kind==="bomb"){if(n.team!=="T"){n.isBot&&(n.brain.heardBombSite=!0);continue}this.drops.splice(this.drops.indexOf(e),1),this.bombMesh.visible=!1,n.hasBomb=!0,this.bomb.state="carried",this.bombFetcher=null,n===this.player&&($t.pickup(null),this.hud.notice("Du hast die Bombe aufgehoben!"));break}else{let o=e.gun.def.slot,a=o==="primary"?n.primary:n.secondary;if(!a){this.pickup(n,e);break}if(n.isBot&&o==="primary"&&e.gun.def.price>a.def.price&&e.gun.mag+e.gun.reserve>10){this.dropGun(n,a,!0),this.pickup(n,e);break}}}}}throwGrenade(t,e,n){let s=t.eye(new A),r=t.yaw,o=t.pitch+.1,a=new A(-Math.sin(r)*Math.cos(o),Math.sin(o),-Math.cos(r)*Math.cos(o)),l=n?18:8,c=Ts(e,{world:!0});c.scale.setScalar(1.15);let h={type:e,pos:s.clone().addScaledVector(a,.4),vel:a.multiplyScalar(l).add(t.vel.clone().multiplyScalar(.8)),mesh:c,thrower:t,t:0,fuse:e==="smoke"?1.8:1.6,done:!1,still:0};$i(h.pos.x,h.pos.y,h.pos.z)&&h.pos.copy(s),c.position.copy(h.pos),this.scene.add(c),this.grenades.push(h),this.emitNoise(t,8)}updateGrenades(t){let e=20.32*.55;for(let n of[...this.grenades]){n.t+=t;let s=4,r=t/s;for(let a=0;a<s;a++){n.vel.y-=e*r;let l=n.pos.clone().addScaledVector(n.vel,r),c=!1;$i(l.x,n.pos.y,n.pos.z)&&n.pos.y>.02&&(n.vel.x*=-.45,l.x=n.pos.x,c=!0),$i(l.x,n.pos.y,l.z)&&n.pos.y>.02&&(n.vel.z*=-.45,l.z=n.pos.z,c=!0);let h=Math.max(0,Rn(Math.floor(l.x/2),Math.floor(l.z/2)));l.y<h+.05&&h<=n.pos.y+.01?(l.y=h+.05,n.vel.y<-1.5&&(c=!0),n.vel.y=Math.abs(n.vel.y)*.35,n.vel.x*=.65,n.vel.z*=.65,Math.abs(n.vel.y)<.6&&(n.vel.y=0)):l.y<.05&&(l.y=.05,n.vel.y=0),c&&this.isNear(l,25)&&$t.bounce(l),n.pos.copy(l)}n.mesh.position.copy(n.pos),n.mesh.rotation.x+=t*8*Math.min(1,n.vel.length()/5);let o=n.vel.length()<.4;(n.type!=="smoke"&&n.t>=n.fuse||n.type==="smoke"&&n.t>=n.fuse&&o||n.t>6)&&this.detonate(n)}}detonate(t){this.scene.remove(t.mesh),this.grenades.splice(this.grenades.indexOf(t),1);let e=t.pos;if(t.type==="he"){this.effects.explosion(e),$t.explosion(e,!1);for(let n of this.entities){if(!n.alive)continue;let s=new A(n.pos.x,n.pos.y+1,n.pos.z),r=s.distanceTo(e);if(r>9||!co(new A(e.x,e.y+.3,e.z),s))continue;let o=98*(1-r/9);if(n.armor>0){let a=Math.min(n.armor,o*.25);n.armor-=a,o*=.5}n.team===t.thrower.team&&n!==t.thrower||this.damage(n,o,t.thrower,{name:"HE-Granate",reward:300},"none",new A(0,1,0),null)}this.emitNoise(t.thrower,40,e)}else if(t.type==="flash"){this.effects.flashbang(e),$t.flashbang(e);for(let n of this.entities){if(!n.alive)continue;let s=n.eye(new A),r=s.distanceTo(e);if(r>35||!co(e.clone().setY(e.y+.1),s))continue;let o=e.clone().sub(s).normalize(),a=n.viewDir(new A).dot(o),l=a>.5?1:a>0?.6:a>-.5?.3:.15;l*=Math.max(.2,1-r/35);let c=.4+4.5*l;this.now+c>n.blindUntil&&(n.blindUntil=this.now+c,n.blindStrength=Math.min(1,l*1.4+.2)),n===this.player&&$t.ringing(l)}}else t.type==="smoke"&&($t.smoke(e),this.effects.smoke(e.clone(),18),this.smokes.push({pos:e.clone().setY(e.y+1.2),start:this.now,end:this.now+18,r:3.8}))}smokeBlocks(t,e){for(let n of this.smokes){if(this.now<n.start+1||this.now>n.end-2.5)continue;let s=Rf.subVectors(e,t),r=fM.subVectors(n.pos,t),o=s.lengthSq(),a=Math.max(0,Math.min(1,r.dot(s)/o)),l=t.x+s.x*a-n.pos.x,c=t.y+s.y*a-n.pos.y,h=t.z+s.z*a-n.pos.z;if(l*l+c*c*.5+h*h<n.r*n.r)return!0}return!1}canSee(t,e,n){let s=t.eye(new A),r=e.pos.x-s.x,o=e.pos.z-s.z,a=Math.hypot(r,o);if(a>110||this.now<t.blindUntil&&t.blindStrength>.4)return!1;let l=-Math.sin(t.yaw),c=-Math.cos(t.yaw),h=(r*l+o*c)/(a||1);if(a>2.5&&h<Math.cos(n))return!1;let d=e.height(),u=[new A(e.pos.x,e.pos.y+d-.15,e.pos.z),new A(e.pos.x,e.pos.y+d*.6,e.pos.z)];for(let f of u)if(co(s,f)&&!this.smokeBlocks(s,f))return!0;return!1}emitNoise(t,e,n=null){let s=n||t.pos;for(let r of this.entities)!r.isBot||!r.alive||r.team===t.team||r.pos.distanceToSquared(s)<e*e&&r.brain.hear(s)}onShot(t,e,n){t===this.player?this.viewmodel.fire():this.isNear(t.pos,60)&&(n||(t.model.fire(),this.effects.muzzle(t.model.muzzleWorld(new A)))),t===this.player||this.viewEntity()===t?($t.shot(e.snd,null,n),t!==this.player&&this.viewmodel.fire()):$t.shot(e.snd,t.eye(new A),n),n?this.emitNoise(t,8):this.emitNoise(t,45)}onPlayerWeaponChanged(t){t&&this.hud.notice(t,1.5)}updateBomb(t){let e=this.bomb;for(let r of this.entities){if(!r.alive||!r.hasBomb){r.planting=0;continue}let o=r.input.use||r.cur==="c4"&&r.input.fire,a=lo(r.pos.x,r.pos.z);if(o&&a&&r.onGround&&this.phase==="live"){r.planting||(r.planting=this.now,r.plantBeeps=0,r.cur!=="c4"&&(r.last=r.cur,r.cur="c4",r.switchEnd=this.now+.3),r===this.player&&this.onPlayerWeaponChanged());let l=Math.floor((this.now-r.planting)/.45);l>r.plantBeeps&&(r.plantBeeps=l,this.isNear(r.pos,15)&&$t.keypad(r.pos,l)),this.now-r.planting>=Le.plant&&this.plantBomb(r,a)}else o&&r===this.player&&!a&&!this.plantHintAt&&(this.hud.notice("Die Bombe kann nur auf Bombenplatz A oder B gelegt werden."),this.plantHintAt=this.now+2),this.plantHintAt&&this.now>this.plantHintAt&&(this.plantHintAt=0),r.planting=0}if(e.state!=="planted")return;let n=e.explodeAt-this.now,s=n>20?1:n>10?.6:n>5?.35:n>2?.18:.1;if(this.now>=e.nextBeep&&(e.nextBeep=this.now+s,$t.beep(e.pos,n<5),this.bombLight.intensity=3),this.bombLight.intensity=Math.max(0,this.bombLight.intensity-t*20),e.defuser){let r=e.defuser,o=Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<2.9&&Math.abs(r.pos.y-e.pos.y)<2;if(!r.alive||!r.input.use||!o)r.defusing=0,e.defuser=null;else{let a=r.hasKit?Le.defuseKit:Le.defuse;if(Math.floor((this.now-r.defusing)/.5)!==Math.floor((this.now-t-r.defusing)/.5)&&$t.defuseTick(e.pos),this.now-r.defusing>=a){e.state="defused",r.defusing=0,e.defuser=null,this.bombLight.intensity=0,this.addMoney(r,300),this.endRound("CT","defuse");return}}}else if(this.phase==="live"){for(let r of this.entities)if(!(!r.alive||r.team!=="CT"||!r.input.use)&&Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<2.6&&Math.abs(r.pos.y-e.pos.y)<2){e.defuser=r,r.defusing=this.now,r===this.player&&this.hud.notice(r.hasKit?"Entsch\xE4rfe mit Set (5 Sek.) \u2026":"Entsch\xE4rfe ohne Set (10 Sek.) \u2026",2);break}}this.now>=e.explodeAt&&e.state==="planted"&&this.explodeBomb()}plantBomb(t,e){let n=this.bomb;t.hasBomb=!1,t.planting=0,t.select(t.bestSlot(),!0),n.state="planted",n.site=e,n.pos.set(t.pos.x-Math.sin(t.yaw)*.4,t.pos.y+.05,t.pos.z-Math.cos(t.yaw)*.4),$i(n.pos.x,n.pos.y+.1,n.pos.z)&&n.pos.set(t.pos.x,t.pos.y+.05,t.pos.z),n.explodeAt=this.now+Le.bomb,n.nextBeep=this.now,this.bombMesh.position.copy(n.pos),this.bombMesh.rotation.set(0,t.yaw,0),this.bombMesh.visible=!0,this.bombWasPlanted=!0,this.addMoney(t,300),this.hud.center("Die Bombe wurde gelegt!","#ff6a4a",3),$t.radio();for(let s of this.entities)s.isBot&&(s.brain.hold=null,s.brain.path=null);this.defuserBot=null}explodeBomb(){let t=this.bomb;t.state="exploded",this.bombMesh.visible=!1,this.bombLight.intensity=0,this.effects.bigExplosion(t.pos),$t.explosion(t.pos,!0),this.endRound("T","bomb");for(let e of this.entities){if(!e.alive)continue;let n=e.pos.distanceTo(t.pos);n<22&&this.damage(e,500*Math.pow(1-n/22,1.4)+(n<10?100:0),null,{name:"Bombe",pen:1},"none",new A(0,1,0),null)}this.camShake=1.2}viewEntity(){return this.player.alive?this.player:this.now<(this.deathCamUntil||0)?null:((!this.specTarget||!this.specTarget.alive)&&this.nextSpec(),this.specTarget)}nextSpec(){let t=this.entities.filter(n=>n.alive&&n!==this.player&&n.team===this.player.team),e=t.length?t:this.entities.filter(n=>n.alive&&n!==this.player);if(!e.length){this.specTarget=null;return}this.specIdx=(this.specIdx+1)%e.length,this.specTarget=e[this.specIdx]}locationName(t){let e=t.x/2,n=t.z/2,s=lo(t.x,t.z);return s?"Bombenplatz "+s:Bn.loc(Math.floor(e),Math.floor(n))}update(t){if(this.over)return;this.now+=t;let e=this.now;if(this.phase==="freeze"&&!this.botsBought&&e>this.roundStart+.5){this.botsBought=!0;for(let s of this.entities)s.isBot&&this.botBuy(s)}if(this.phase==="freeze"&&e>=this.phaseEnd){this.phase="live",this.phaseEnd=e+Le.time;for(let s of this.entities)s.frozen=!1;$t.radio(),this.hud.center("Los, los, los!","#8fdc6e",1.5)}else if(this.phase==="live"&&this.bomb.state!=="planted"&&e>=this.phaseEnd)this.endRound("CT","time");else if(this.phase==="end"&&e>=this.phaseEnd){this.afterRoundEnd();return}for(let s of this.entities)s.isBot&&s.alive&&s.brain.update(t);for(let s of this.entities)s.update(t);this.resolveCollisions(),this.updateBomb(t),this.updateGrenades(t),this.updateDrops(t),this.effects.update(t),this.aimedEntity=null;let n=this.player;if(n.alive){let s=n.eye(new A),r=n.viewDir(new A),o=Qi(s.x,s.y,s.z,r.x,r.y,r.z,60),a=o?o.dist:60;for(let l of this.entities){if(l===n||!l.alive)continue;let c=this.rayEntity(l,s,r,a);c&&(a=c.t,this.aimedEntity=l)}this.aimedEntity&&this.aimedEntity.team!==n.team&&this.smokeBlocks(s,this.aimedEntity.eye(new A))&&(this.aimedEntity=null)}this.hudDt=(this.hudDt||0)+t}resolveCollisions(){let t=this.entities.filter(e=>e.alive);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n];if(Math.abs(s.pos.y-r.pos.y)>1.6)continue;let o=r.pos.x-s.pos.x,a=r.pos.z-s.pos.z,l=Math.hypot(o,a),c=.4*1.6;if(l<c&&l>1e-4){let h=(c-l)/2,d=o/l,u=a/l,f=s.pos.x-d*h,g=s.pos.z-u*h,x=r.pos.x+d*h,m=r.pos.z+u*h;s.blocked(f,g,s.pos.y)||(s.pos.x=f,s.pos.z=g),r.blocked(x,m,r.pos.y)||(r.pos.x=x,r.pos.z=m)}}}render(t){let e=this.viewEntity(),n=this.camera,s=this.baseFov;if(e){let o=e.eye(new A);n.position.copy(o),n.rotation.order="YXZ",n.rotation.set(e.pitch+e.punchP,e.yaw+e.punchY,0);let a=e.curDef();e.zoom&&a.zoom&&(s=a.zoom[e.zoom-1]*(this.baseFov/90))}else{let o=this.player,a=Math.min(1,(this.now-o.deathTime)/1.5);n.position.set(o.pos.x,o.pos.y+1.6+a*2.5,o.pos.z);let l=this.killer&&this.killer!==o?this.killer.pos:new A(o.pos.x+1,0,o.pos.z);n.lookAt(l.x,l.y+1.2,l.z)}this.camShake>0&&(this.camShake=Math.max(0,this.camShake-t),n.rotation.x+=(Math.random()-.5)*.03*this.camShake,n.rotation.y+=(Math.random()-.5)*.03*this.camShake),Math.abs(n.fov-s)>.01&&(n.fov=s,n.updateProjectionMatrix());for(let o of this.entities){let a=o.alive?o.curId():null,l=o.curGun();o.model.setWeapon(a,l&&l.silenced);let c=o.pos.distanceToSquared(n.position)>3600;(!c||(this.frameNo+o.id)%2===0)&&o.model.update(o,c?t*2:t,this.now),o.model.root.visible=o!==e}if(this.frameNo=(this.frameNo||0)+1,this.lights.follow(n.position),this.dust&&this.dust.update(t,n.position,this.now),this.sky.position.copy(n.position),this.sky.material.uniforms.time.value=this.now,this.world.lights)for(let o of this.world.lights){let a=o.position.distanceToSquared(n.position);o.intensity=a>1600?0:o.userData.base*Math.min(1,(1600-a)/500)}this.bomb.state==="planted"&&(this.bombLight.position.copy(this.bombMesh.position).y+=.3),this.hud.update(this.hudDt||t),this.hudDt=0,$t.setListener(n.position.x,n.position.y,n.position.z,e?e.yaw:0);let r=!!(e&&!(e.zoom&&e.curDef().type==="sniper"));if(r){let o=e.eye(Rf),a=Qi(o.x,o.y,o.z,ni.x,ni.y,ni.z,80),l=a&&!a.sky?0:1;this.vmLit=(this.vmLit??l)+(l-(this.vmLit??l))*Math.min(1,t*5);let c=this.viewmodel;c.sun.position.copy(ni).applyQuaternion(pM.copy(n.quaternion).invert()),c.sun.intensity=.25+2.4*this.vmLit,c.hemi.intensity=.75+.35*this.vmLit,this.viewmodel.setWeapon(e),this.viewmodel.update(t,e,this.now,this.mouseDX,this.mouseDY)}this.quality==="high"&&(this.renderer.shadowMap.needsUpdate=this.frameNo%2===0),this.adaptResolution(t),this.post?(this.post.vm.enabled=r,this.post.grade.uniforms.time.value=this.now,this.post.composer.render(t)):(this.renderer.clear(),this.renderer.render(this.scene,n),r&&(this.renderer.clearDepth(),this.renderer.render(this.viewmodel.scene,this.viewmodel.camera))),this.mouseDX=0,this.mouseDY=0}lockPointer(){this.onRequestLock&&this.onRequestLock()}dispose(){this.over=!0,this.renderer.dispose()}};var Ne=i=>document.getElementById(i),Rs=Ne("view"),Dn={team:"auto",size:5,difficulty:"normal",sens:1.4,volume:.6,gfx:"high",freeze:10,map:"oase"};try{Object.assign(Dn,JSON.parse(localStorage.getItem("sandsturm-opts")||"{}"))}catch{}function br(i,t,e=!1){let n=Ne(i);n.querySelectorAll("button").forEach(s=>{s.classList.toggle("on",String(Dn[t])===s.dataset.v),s.addEventListener("click",()=>{n.querySelectorAll("button").forEach(r=>r.classList.remove("on")),s.classList.add("on"),Dn[t]=e?+s.dataset.v:s.dataset.v})})}br("optTeam","team");br("optSize","size",!0);br("optDiff","difficulty");br("optGfx","gfx");br("optFreeze","freeze",!0);br("optMap","map");Ne("optSens").value=Dn.sens;Ne("sensv").textContent=(+Dn.sens).toFixed(2);Ne("optSens").addEventListener("input",i=>{Dn.sens=+i.target.value,Ne("sensv").textContent=Dn.sens.toFixed(2)});Ne("optVol").value=Dn.volume;Ne("optVol").addEventListener("input",i=>{Dn.volume=+i.target.value,$t.setVolume(Dn.volume)});var Tt=null,Cf=0,If=!1,In=new Set;function Sr(){return document.pointerLockElement===Rs}function Rl(){try{let i=Rs.requestPointerLock({unadjustedMovement:!0});i&&i.catch&&i.catch(()=>{try{Rs.requestPointerLock()}catch{}})}catch{try{Rs.requestPointerLock()}catch{}}}var Pf=!1,C0=!1;async function Df(){if(C0)return;C0=!0,localStorage.setItem("sandsturm-opts",JSON.stringify(Dn)),$t.init(),$t.setVolume(Dn.volume),Tt&&(Tt.dispose(),Tt.hud.show(!1),Tt=null);let i=Ne("loading");Pf||(i.classList.remove("hidden"),await tf(t=>{Ne("loadbar").style.width=Math.round(t*100)+"%",Ne("loadtxt").textContent="Texturen werden erzeugt \u2026 "+Math.round(t*100)+" %"}),Pf=!0),Ne("loadtxt").textContent="Karte wird gebaut \u2026",i.classList.remove("hidden"),await new Promise(t=>setTimeout(t,30));try{Tt=new Al(Rs,Dn)}finally{i.classList.add("hidden"),C0=!1}window.__game=Tt,Tt.onRequestLock=Rl,Tt.onGameOver=(t,e)=>{document.exitPointerLock&&document.exitPointerLock(),Ne("goTitle").textContent=t,Ne("goText").textContent=e,Ne("gameover").classList.remove("hidden")},Tt.start(),Ne("menu").classList.add("hidden"),Ne("gameover").classList.add("hidden"),Tt.hud.show(!0),Rl()}Ne("startBtn").addEventListener("click",Df);Ne("againBtn").addEventListener("click",Df);Ne("resumeBtn").addEventListener("click",()=>{Rl()});Ne("quitBtn").addEventListener("click",()=>{Tt&&(Tt.dispose(),Tt.hud.show(!1),Tt=null),Ne("pause").classList.add("hidden"),Ne("menu").classList.remove("hidden")});document.addEventListener("pointerlockchange",()=>{!Tt||Tt.over||(Sr()?(Ne("pause").classList.add("hidden"),Tt.paused=!1):Tt.hud.buyOpen||(Tt.paused=!0,Ne("pause").classList.remove("hidden"),P0()))});Rs.addEventListener("click",()=>{Tt&&!Sr()&&!Tt.hud.buyOpen&&Rl()});function P0(){if(In.clear(),!Tt)return;let i=Tt.player.input;i.f=i.s=0,i.fire=i.alt=i.jump=i.crouch=i.walk=i.use=!1}function Lf(){if(!Tt)return;let i=Tt.player.input;i.f=(In.has("KeyW")?1:0)-(In.has("KeyS")?1:0),i.s=(In.has("KeyD")?1:0)-(In.has("KeyA")?1:0),i.jump=In.has("Space"),i.crouch=In.has("KeyC")||In.has("ControlLeft")||In.has("ControlRight"),i.walk=In.has("ShiftLeft")||In.has("ShiftRight"),i.use=In.has("KeyE")}addEventListener("keydown",i=>{if(!Tt||Tt.over)return;let t=Tt.hud.buyOpen;if(i.code==="Tab"){i.preventDefault(),If=!0,Tt.hud.showBoard(!0);return}if(t){if(i.preventDefault(),i.code==="KeyB"||i.code==="Escape"){Tt.hud.closeBuy(i.code==="KeyB"),i.code==="Escape"&&(Tt.paused=!0,Ne("pause").classList.remove("hidden"));return}let n=i.code.match(/^(Digit|Numpad)(\d)$/);if(i.code==="Backspace"){Tt.hud.buyCat=-1,Tt.hud.renderBuy();return}if(n){let s=+n[2];s===0?Tt.hud.buyCat>=0&&Tt.hud.hasTenth()?Tt.hud.buyKey(10):(Tt.hud.buyCat=-1,Tt.hud.renderBuy()):Tt.hud.buyKey(s)}return}if(!Sr())return;i.ctrlKey&&i.code!=="ControlLeft"&&i.code!=="ControlRight"&&i.preventDefault(),["Space","KeyW","KeyA","KeyS","KeyD"].includes(i.code)&&i.preventDefault(),In.add(i.code),Lf();let e=Tt.player;if(!i.repeat)switch(i.code){case"Digit1":e.select("primary");break;case"Digit2":e.select("secondary");break;case"Digit3":e.select("knife");break;case"Digit4":if(["he","flash","smoke"].includes(e.cur))e.cycleNade();else{let n=["he","flash","smoke"].find(s=>e.nades[s]>0);n&&e.select(n)}break;case"Digit5":e.select("c4");break;case"KeyQ":e.hasSlot(e.last)&&e.select(e.last);break;case"KeyR":e.input.reload=!0;break;case"KeyG":Tt.playerDrop();break;case"KeyE":(Tt.bomb.state!=="planted"||e.team!=="CT")&&Tt.playerUse();break;case"KeyB":Tt.hud.openBuy(),P0();break}});addEventListener("keyup",i=>{i.code==="Tab"&&(If=!1,Tt&&Tt.hud.showBoard(!1)),In.delete(i.code),Lf()});addEventListener("blur",P0);Rs.addEventListener("mousedown",i=>{if(!(!Tt||!Sr())){if(!Tt.player.alive){i.button===0&&Tt.nextSpec();return}i.button===0&&(Tt.player.input.fire=!0),i.button===2&&(Tt.player.input.alt=!0)}});addEventListener("mouseup",i=>{Tt&&(i.button===0&&(Tt.player.input.fire=!1),i.button===2&&(Tt.player.input.alt=!1))});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("wheel",i=>{if(!Tt||!Sr()||!Tt.player.alive)return;let t=["primary","secondary","knife","he","flash","smoke","c4"],e=Tt.player,n=t.filter(r=>e.hasSlot(r)),s=n.indexOf(e.cur);s=(s+(i.deltaY>0?1:-1)+n.length)%n.length,e.select(n[s])},{passive:!0});addEventListener("mousemove",i=>{if(!Tt||!Sr())return;let t=Tt.player;if(Tt.mouseDX+=i.movementX,Tt.mouseDY+=i.movementY,!t.alive||Tt.paused)return;let e=.0022*Dn.sens,n=t.curDef();t.zoom&&n.zoom&&(e*=n.zoom[t.zoom-1]/90),t.yaw-=i.movementX*e,t.pitch=Math.max(-1.5,Math.min(1.5,t.pitch-i.movementY*e))});function Uf(i){requestAnimationFrame(Uf);let t=Math.min(.05,(i-Cf)/1e3||.016);if(Cf=i,!!Tt){if(!Tt.paused&&!Tt.over){let e=t;for(;e>1e-4;){let n=Math.min(e,.016666666666666666);if(Tt.update(n),e-=n,Tt.over)break}}Tt&&Tt.render(t)}}requestAnimationFrame(Uf);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
