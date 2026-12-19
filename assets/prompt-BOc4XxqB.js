import{$t as e,Bn as t,Ct as n,D as r,Dt as i,E as a,F as o,Fn as s,Ft as c,H as l,Ht as u,I as d,In as f,It as p,Jt as m,Kt as h,L as g,Ln as _,Lt as v,Mn as y,Nn as b,Nt as x,O as S,Ot as C,P as w,Pn as T,Pt as E,Qt as D,Rn as O,Rt as k,St as A,T as ee,Tn as te,Tt as ne,U as re,V as ie,Vt as ae,W as oe,X as j,Xt as M,Yt as se,Z as N,Zt as P,_n as F,_t as I,a as ce,at as L,b as R,bt as le,c as z,cn as ue,ct as de,dn as fe,dt as pe,en as B,et as me,fn as he,ft as ge,gn as V,gt as _e,h as ve,ht as ye,i as H,in as be,j as xe,jt as Se,k as Ce,kt as we,l as Te,lt as Ee,m as De,mn as Oe,mt as ke,n as U,nn as Ae,nt as je,o as Me,on as Ne,pn as Pe,pt as Fe,r as Ie,rn as Le,rt as Re,s as ze,sn as Be,st as Ve,t as W,tn as He,tt as Ue,un as We,ut as Ge,vt as Ke,w as qe,wn as Je,wt as Ye,x as Xe,xn as Ze,xt as Qe,yn as $e,yt as et,zn as tt}from"./config-BOHMTuGN.js";import{t as nt}from"./events-vSmIbfKZ.js";var rt=(e,t)=>Math.sqrt(e*e+t*t),it={time:0,frame:0,seed:1,quality:`high`,traveller:{x:0,y:0,z:0,dirX:0,dirZ:-1,speed:0},listener:{x:0,z:0,rightX:1,rightZ:0}};function G(e,t){let n=it.listener,r=(e-n.x)*n.rightX+(t-n.z)*n.rightZ,i=W.REVEAL_RADIUS*W.TILE_SIZE;return Math.max(-1,Math.min(1,r/i))}function at(e,t){let n=it.listener;return rt(e-n.x,t-n.z)}function ot(){return new Promise(e=>{let t=[],n;function r(i){if(n!==void 0&&i>n&&t.push(i-n),n=i,t.length<24){requestAnimationFrame(r);return}t.sort((e,t)=>e-t);let a=t[3],o=t.filter(e=>Math.abs(e-a)<.55),s=o.reduce((e,t)=>e+t,0)/o.length,c=Math.round(1e3/s),l=Math.floor((c+1)/60);e(l>=2?l*1e3/c:0)}requestAnimationFrame(r)})}function st({update:e,render:t,maxDt:n=1/20,onFrame:r=null}){let i=0,a=!1,o=0,s=0,c=0,l=[],u=0,d=0,f=null;function p(a){if(i=requestAnimationFrame(p),d&&o&&a-o<d-1)return;let m=o?a-o:1e3/60;o=a,l.length<3600?l.push(m):(l[u]=m,u=(u+1)%3600);let h=Math.min(m/1e3,n);s+=h,c++;let g=r?performance.now():0;e(h),t(h),r?.(m,performance.now()-g),f&&f(a)}return{setPresentationPeriod(e){d=e},get period(){return d},observeRenderedFrames(e){f=e},start(){a||(a=!0,o=0,i=requestAnimationFrame(p))},stop(){a=!1,cancelAnimationFrame(i)},step(r,i=!0){let a=Math.min(n,Math.max(0,r));s+=a,c++,e(a),i&&t(a)},resetPerformance(){l.length=0,u=0,o=0},reset(){s=0,c=0,l.length=0,u=0,o=0},performance(){if(!l.length)return{frames:0};let e=l.slice().sort((e,t)=>e-t),t=l.reduce((e,t)=>e+t,0);return{frames:l.length,seconds:t/1e3,meanFPS:1e3*l.length/t,medianFrameMs:e[Math.floor(e.length*.5)],p95FrameMs:e[Math.floor(e.length*.95)],p99FrameMs:e[Math.floor(e.length*.99)],over20ms:l.filter(e=>e>20).length}},get time(){return s},get frame(){return c}}}function ct(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ce;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=lt(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=lt(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function lt(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new S(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function ut(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,K(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>K(e,c,l));return h.setIndex(u),h}function dt(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function K(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function ft(e){let t=new Map,n=new Map,r=e.clone();return pt(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function pt(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)pt(e.children[r],t.children[r],n)}var mt=class extends A{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bt(e)}),this.register(function(e){return new xt(e)}),this.register(function(e){return new St(e)}),this.register(function(e){return new jt(e)}),this.register(function(e){return new Mt(e)}),this.register(function(e){return new Nt(e)}),this.register(function(e){return new wt(e)}),this.register(function(e){return new Tt(e)}),this.register(function(e){return new Et(e)}),this.register(function(e){return new Dt(e)}),this.register(function(e){return new yt(e)}),this.register(function(e){return new Ot(e)}),this.register(function(e){return new Ct(e)}),this.register(function(e){return new At(e)}),this.register(function(e){return new kt(e)}),this.register(function(e){return new _t(e)}),this.register(function(e){return new Pt(e,q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Pt(e,q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ft(e)})}load(e,t,r,i){let a=this,o;if(this.resourcePath!==``)o=this.resourcePath;else if(this.path!==``){let t=n.extractUrlBase(e);o=n.resolveURL(t,this.path)}else o=n.extractUrlBase(e);this.manager.itemStart(e);let s=function(t){i?i(t):console.error(t),a.manager.itemError(e),a.manager.itemEnd(e)},c=new j(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType(`arraybuffer`),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(n){try{a.parse(n,o,function(n){t(n),a.manager.itemEnd(e)},s)}catch(e){s(e)}},r,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===It){try{a[q.KHR_BINARY_GLTF]=new zt(e)}catch(e){r&&r(e);return}i=JSON.parse(a[q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new fn(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case q.KHR_MATERIALS_UNLIT:a[t]=new vt;break;case q.KHR_DRACO_MESH_COMPRESSION:a[t]=new Bt(i,this.dracoLoader);break;case q.KHR_TEXTURE_TRANSFORM:a[t]=new Vt;break;case q.KHR_MESH_QUANTIZATION:a[t]=new Ht;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function ht(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function gt(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},_t=class{constructor(e){this.parser=e,this.name=q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new d(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Qe);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new oe(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new P(s),o.distance=c;break;case`spot`:o=new Ze(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),rn(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},vt=class{constructor(){this.name=q.KHR_MATERIALS_UNLIT}getMaterialType(){return we}extendParams(e,t,n){let r=[];e.color=new d(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Qe),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,We))}return Promise.all(r)}},yt=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bt=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new s(e,e)}return Promise.all(r)}},xt=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},St=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Ct=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},wt=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SHEEN}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new d(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Qe)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,We)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Tt=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Et=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_VOLUME}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new d().setRGB(i[0],i[1],i[2],Qe),Promise.all(r)}},Dt=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IOR}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ot=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new d().setRGB(i[0],i[1],i[2],Qe),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,We)),Promise.all(r)}},kt=class{constructor(e){this.parser=e,this.name=q.EXT_MATERIALS_BUMP}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},At=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gt(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},jt=class{constructor(e){this.parser=e,this.name=q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Mt=class{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Nt=class{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Pt=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ft=class{constructor(e){this.name=q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Kt.TRIANGLES&&e.mode!==Kt.TRIANGLE_STRIP&&e.mode!==Kt.TRIANGLE_FAN&&e.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],s={};for(let e in a)o.push(this.parser.getDependency(`accessor`,a[e]).then(t=>(s[e]=t,s[e])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,a=[];for(let e of n){let t=new i,n=new f,o=new He,c=new f(1,1,1),l=new de(e.geometry,e.material,r);for(let e=0;e<r;e++)s.TRANSLATION&&n.fromBufferAttribute(s.TRANSLATION,e),s.ROTATION&&o.fromBufferAttribute(s.ROTATION,e),s.SCALE&&c.fromBufferAttribute(s.SCALE,e),l.setMatrixAt(e,t.compose(n,o,c));let d=null;for(let e in s)if(e===`_COLOR_0`){let t=s[e];l.instanceColor=new Ve(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(d===null){let e=l.geometry;d=new Ce,d.name=e.name;for(let t in e.attributes)d.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)d.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&d.setIndex(e.index),d.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)d.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(d.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(d.boundingSphere=e.boundingSphere.clone()),d.drawRange.start=e.drawRange.start,d.drawRange.count=e.drawRange.count,d.userData=Object.assign({},e.userData),l.geometry=d}let t=s[e];d.setAttribute(e,new Ve(t.array,t.itemSize,t.normalized))}u.prototype.copy.call(l,e),this.parser.assignFinalMaterial(l),a.push(l)}return t.isGroup?(t.clear(),t.add(...a),t):a[0]}))}},It=`glTF`,Lt=12,Rt={JSON:1313821514,BIN:5130562},zt=class{constructor(e){this.name=q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lt),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==It)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Lt,i=new DataView(e,Lt),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Rt.JSON){let r=new Uint8Array(e,Lt+a,t);this.content=n.decode(r)}else if(r===Rt.BIN){let n=Lt+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Bt=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Zt[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Zt[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=qt[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Qe,n)})})}},Vt=class{constructor(){this.name=q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ht=class{constructor(){this.name=q.KHR_MESH_QUANTIZATION}},Ut=class extends pe{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Wt=new He,Gt=class extends Ut{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Wt.fromArray(i).normalize().toArray(i),i}},Kt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qt={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jt={9728:p,9729:Ke,9984:k,9985:le,9986:v,9987:et},Yt={33071:o,33648:c,10497:ue},Xt={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zt={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Qt={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},$t={CUBICSPLINE:void 0,LINEAR:Fe,STEP:ge},en={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function tn(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new E({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function nn(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function rn(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function an(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function on(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function sn(e){let t,n=e.extensions&&e.extensions[q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+cn(n.attributes):e.indices+`:`+cn(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+cn(e.targets[n]);return t}function cn(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function ln(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function un(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var dn=new i,fn=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ht,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new te(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new L(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new j(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return nn(i,a,r),rn(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],r=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[q.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(e,a){r.load(n.resolveURL(t.uri,i.path),e,void 0,function(){a(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Xt[r.type],t=qt[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new S(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Xt[r.type],o=qt[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ee(f,u/s),t.cache.add(n,c)),p=new Ge(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new S(f,a,d);if(r.sparse!==void 0){let t=Xt.SCALAR,n=qt[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new S(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Jt[n.magFilter]||1006,t.minFilter=Jt[n.minFilter]||1008,t.wrapS=Yt[n.wrapS]||1e3,t.wrapT=Yt[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let r=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let o=i.images[e],s=self.URL||self.webkitURL,c=o.uri||``,l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=r.getDependency(`bufferView`,o.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(o.bufferView!==void 0)c=r.getDependency(`bufferView`,o.bufferView).then(function(e){l=!0;let t=new Blob([e],{type:o.mimeType});return c=s.createObjectURL(t),c});else if(o.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);u=Promise.resolve(c).then(function(e){return new Promise(function(r,i){let o=r;t.isImageBitmapLoader===!0&&(o=function(e){let t=new Je(e);t.needsUpdate=!0,r(t)}),t.load(n.resolveURL(e,a.path),o,void 0,i)})})}let d=u.then(function(e){return l===!0&&s.revokeObjectURL(c),rn(e,o),e.userData.mimeType=o.mimeType||un(o.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,c),e});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(t){let n=t.geometry,r=t.material,i=n.attributes.tangent===void 0,a=n.attributes.color!==void 0,o=n.attributes.normal===void 0;if(t.isPoints){let t=`PointsMaterial:`+r.uuid,n=this.cache.get(t);n||(n=new e,Ye.prototype.copy.call(n,r),n.color.copy(r.color),n.map=r.map,n.sizeAttenuation=!1,this.cache.add(t,n)),r=n}else if(t.isLine){let e=`LineBasicMaterial:`+r.uuid,t=this.cache.get(e);t||(t=new ye,Ye.prototype.copy.call(t,r),t.color.copy(r.color),t.map=r.map,this.cache.add(e,t)),r=t}if(i||a||o){let e=`ClonedMaterial:`+r.uuid+`:`;i&&(e+=`derivative-tangents:`),a&&(e+=`vertex-colors:`),o&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=r.clone(),a&&(t.vertexColors=!0),o&&(t.flatShading=!0),i&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(r))),r=t}t.material=r}getMaterialType(){return E}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},c=i.extensions||{},l=[];if(c[q.KHR_MATERIALS_UNLIT]){let e=r[q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),l.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new d(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Qe),o.opacity=e[3]}n.baseColorTexture!==void 0&&l.push(t.assignTexture(o,`map`,n.baseColorTexture,We)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),l.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let u=i.alphaMode||en.OPAQUE;if(u===en.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===en.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==we&&(l.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new s(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==we&&(l.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==we){let e=i.emissiveFactor;o.emissive=new d().setRGB(e[0],e[1],e[2],Qe)}return i.emissiveTexture!==void 0&&a!==we&&l.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,We)),Promise.all(l).then(function(){let n=new a(o);return i.name&&(n.name=i.name),rn(n,i),t.associations.set(n,{materials:e}),i.extensions&&nn(r,n,i),n})}createUniqueName(e){let t=B.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return mn(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=sn(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[q.KHR_DRACO_MESH_COMPRESSION]?i(o):mn(new Ce,o,t),o.mode===Kt.TRIANGLE_STRIP?e=e.then(e=>dt(e,1)):o.mode===Kt.TRIANGLE_FAN&&(e=e.then(e=>dt(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?tn(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Kt.TRIANGLES||u.mode===Kt.TRIANGLE_STRIP||u.mode===Kt.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new F(l,f):new C(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Kt.LINES)d=new I(l,f);else if(u.mode===Kt.LINE_STRIP)d=new ke(l,f);else if(u.mode===Kt.LINE_LOOP)d=new _e(l,f);else if(u.mode===Kt.POINTS)d=new D(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&on(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),rn(d,i),u.extensions&&nn(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&nn(r,c[0],i),c[0];let l=new Ue;i.extensions&&nn(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new m(ne.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new h(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,a=[],o=[];for(let e=0,s=r.length;e<s;e++){let s=r[e];if(s){a.push(s);let t=new i;n!==null&&t.fromArray(n.array,e*16),o.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new V(a,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Xe(i,void 0,l);return rn(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,dn)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new f().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],o=a.name?r.createUniqueName(a.name):``,s=[],c=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return c&&s.push(c),a.camera!==void 0&&s.push(r.getDependency(`camera`,a.camera).then(function(e){return r._getNodeRef(r.cameraCache,a.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){s.push(e)}),this.nodeCache[e]=Promise.all(s).then(function(t){let s;if(s=a.isBone===!0?new ee:t.length>1?new Ue:t.length===1?t[0]:new u,s!==t[0])for(let e=0,n=t.length;e<n;e++)s.add(t[e]);if(a.name&&(s.userData.name=a.name,s.name=o),rn(s,a),a.extensions&&nn(n,s,a),a.matrix!==void 0){let e=new i;e.fromArray(a.matrix),s.applyMatrix4(e)}else a.translation!==void 0&&s.position.fromArray(a.translation),a.rotation!==void 0&&s.quaternion.fromArray(a.rotation),a.scale!==void 0&&s.scale.fromArray(a.scale);if(!r.associations.has(s))r.associations.set(s,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let e=r.associations.get(s);r.associations.set(s,{...e})}return r.associations.get(s).nodes=e,s}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Ue;n.name&&(i.name=r.createUniqueName(n.name)),rn(i,n),n.extensions&&nn(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ft(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Ye||e instanceof Je)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Qt[i.path]===Qt.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Qt[i.path]){case Qt.weights:l=ae;break;case Qt.rotation:l=Ae;break;case Qt.translation:case Qt.scale:l=O;break;default:switch(n.itemSize){case 1:l=ae;break;default:l=O}}let u=r.interpolation===void 0?Fe:$t[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Qt[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=ln(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ae?Gt:Ut)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pn(e,t,n){let r=t.attributes,i=new a;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new f(t[0],t[1],t[2]),new f(a[0],a[1],a[2])),e.normalized){let t=ln(qt[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let o=t.targets;if(o!==void 0){let e=new f,t=new f;for(let r=0,i=o.length;r<i;r++){let i=o[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=ln(qt[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let s=new $e;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=s}function mn(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Zt[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return g.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${g.workingColorSpace}" not supported.`),rn(e,t),pn(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:an(e,t.targets,n)})}var hn=[`n`,`e`,`s`,`w`],J=`grass`,Y=`path`,gn=`river`,X=(e,t,n,r)=>({n:e,e:t,s:n,w:r}),_n=(e,t,n,r,i)=>({heartland:e,desert:t,snow:n,blossom:r,pinewood:i}),vn={meadow:{sockets:X(J,J,J,J),tags:[`open`],biomes:_n(1,.75,.7,.8,.45)},meadow_flowers:{sockets:X(J,J,J,J),tags:[`open`],biomes:_n(1,0,.1,2.4,.5)},hills:{sockets:X(J,J,J,J),tags:[`hills`,`blocker`],biomes:_n(1,0,.12,.6,.3)},forest:{sockets:X(J,J,J,J),tags:[`forest`,`blocker`],biomes:_n(1,0,0,.6,.7)},grove:{sockets:X(J,J,J,J),tags:[`forest`,`blocker`],biomes:_n(1,0,0,1.7,.3)},rocks:{sockets:X(J,J,J,J),tags:[`blocker`],biomes:_n(1,1.5,1.1,.4,.9)},pond:{sockets:X(J,J,J,J),tags:[`water`,`blocker`],biomes:_n(1,0,0,1.4,1.3)},windmill:{sockets:X(J,J,J,J),tags:[`landmark`,`blocker`],biomes:_n(1,0,0,1,.1)},path_straight:{sockets:X(Y,J,Y,J),tags:[`path`]},path_corner:{sockets:X(Y,Y,J,J),tags:[`path`]},path_t:{sockets:X(J,Y,Y,Y),tags:[`path`]},path_cross:{sockets:X(Y,Y,Y,Y),tags:[`path`]},path_end:{sockets:X(J,J,Y,J),tags:[`path`]},lantern_post:{sockets:X(Y,J,Y,J),tags:[`path`,`lantern`],biomes:_n(1,1.6,2.6,1.8,2.2)},house:{sockets:X(J,J,Y,J),tags:[`path`,`house`,`blocker`],biomes:_n(1,0,0,1.1,.45)},village:{sockets:X(Y,J,Y,J),tags:[`path`,`house`,`village`,`blocker`],biomes:_n(1,0,0,1,.08)},village_b:{sockets:X(Y,J,Y,J),tags:[`path`,`house`,`village`,`blocker`],biomes:{heartland:1,blossom:1}},village_green:{sockets:X(Y,J,Y,J),tags:[`path`,`village`],biomes:{heartland:1,blossom:1}},river_reeds:{sockets:X(gn,J,gn,J),tags:[`water`],biomes:{heartland:1,blossom:1,pinewood:.8}},river_straight:{sockets:X(gn,J,gn,J),tags:[`water`]},river_corner:{sockets:X(gn,gn,J,J),tags:[`water`]},river_source:{sockets:X(J,J,gn,J),tags:[`water`,`blocker`]},bridge:{sockets:X(Y,gn,Y,gn),tags:[`path`,`water`,`bridge`]},desert_dunes:{sockets:X(J,J,J,J),tags:[`hills`,`blocker`],biomes:{desert:.8}},desert_dunes_b:{sockets:X(J,J,J,J),tags:[`hills`,`blocker`],biomes:{desert:.7}},desert_dunes_c:{sockets:X(J,J,J,J),tags:[`hills`,`blocker`],biomes:{desert:.7}},desert_cacti:{sockets:X(J,J,J,J),tags:[`forest`,`blocker`],biomes:{desert:1.8}},desert_camp:{sockets:X(J,J,Y,J),tags:[`path`,`house`,`blocker`],biomes:{desert:2.2}},desert_oasis:{sockets:X(J,J,J,J),tags:[`water`,`blocker`],biomes:{desert:.3}},desert_market:{sockets:X(Y,J,Y,J),tags:[`path`,`blocker`],biomes:{desert:1.6}},desert_ruin:{sockets:X(J,J,J,J),tags:[`landmark`,`blocker`],biomes:{desert:.5}},snow_pines:{sockets:X(J,J,J,J),tags:[`forest`,`blocker`],biomes:{snow:2.2}},snow_drifts:{sockets:X(J,J,J,J),tags:[`open`],biomes:{snow:2}},snow_cabin:{sockets:X(J,J,Y,J),tags:[`path`,`house`,`blocker`],biomes:{snow:3}},snow_hamlet:{sockets:X(Y,J,Y,J),tags:[`path`,`house`,`blocker`],biomes:{snow:1.5}},frozen_pond:{sockets:X(J,J,J,J),tags:[`water`,`blocker`],biomes:{snow:.3}},blossom_orchard:{sockets:X(J,J,J,J),tags:[`forest`,`blocker`],biomes:{blossom:3}},blossom_garden:{sockets:X(J,J,J,J),tags:[`open`],biomes:{blossom:2}},blossom_gazebo:{sockets:X(J,J,Y,J),tags:[`path`,`landmark`,`blocker`],biomes:{blossom:3}},blossom_lane:{sockets:X(Y,J,Y,J),tags:[`path`,`forest`],biomes:{blossom:1.6}},deep_pines:{sockets:X(J,J,J,J),tags:[`forest`,`blocker`],biomes:{pinewood:6}},mushroom_glade:{sockets:X(J,J,J,J),tags:[`open`,`landmark`],biomes:{pinewood:1.5}},fallen_log:{sockets:X(J,J,J,J),tags:[`blocker`],biomes:{pinewood:1.8}},watchtower:{sockets:X(J,J,Y,J),tags:[`path`,`landmark`,`blocker`],biomes:{pinewood:2.5}},church:{sockets:X(J,J,Y,J),tags:[`path`,`landmark`,`blocker`],biomes:{heartland:.6,blossom:.5}},barn_farm:{sockets:X(J,J,J,J),tags:[`landmark`,`blocker`],biomes:{heartland:.16,blossom:.12}},market_square:{sockets:X(Y,Y,Y,Y),tags:[`path`,`landmark`],biomes:{heartland:1,blossom:.6}},manor:{sockets:X(J,J,Y,J),tags:[`path`,`house`,`landmark`,`blocker`],biomes:{heartland:.7,blossom:.5}},lift_tower_test:{sockets:X(J,J,J,J),tags:[`landmark`,`blocker`],biomes:{}}},yn=Object.keys(vn),bn=`meadow`;function xn(e,t=0){let n=e;for(let e=0;e<(t%4+4)%4;e++)n={n:n.w,e:n.n,s:n.e,w:n.s};return n}function Sn(e){return-e*Math.PI*.5}var Z=W.palette;function Cn(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=Z.sage,n.fillRect(0,0,128,128);let r=vn[e].sockets,i=128/z,a=(e,t,r)=>{let a=t*i;n.fillStyle=r,e===`n`&&n.fillRect(64-a/2,0,a,64+a/2),e===`s`&&n.fillRect(64-a/2,64-a/2,a,64+a/2),e===`e`&&n.fillRect(64-a/2,64-a/2,64+a/2,a),e===`w`&&n.fillRect(0,64-a/2,64+a/2,a)};for(let e of[`n`,`e`,`s`,`w`])r[e]===`river`&&a(e,ze,Z.teal);for(let e of[`n`,`e`,`s`,`w`])r[e]===`path`&&a(e,ce,Z.kraft);e===`pond`&&(n.fillStyle=Z.teal,n.beginPath(),n.arc(64,64,.6*i,0,Math.PI*2),n.fill()),n.strokeStyle=`rgba(74,52,38,0.18)`,n.lineWidth=1,n.strokeRect(.5,.5,127,127);let o=new xe(t);return o.colorSpace=We,o.anisotropy=4,o}function wn(e,t,n){let r=new Pe,i=t/2;if(e===`tri`)r.moveTo(-i,0),r.lineTo(i,0),r.lineTo(0,n),r.closePath();else if(e===`tree`){let e=t*.12,a=n*.22;r.moveTo(-e,0),r.lineTo(e,0),r.lineTo(e,a),r.lineTo(i,a),r.lineTo(0,n),r.lineTo(-i,a),r.lineTo(-e,a),r.closePath()}else e===`arch`?(r.moveTo(-i,0),r.lineTo(i,0),r.absellipse(0,0,i,n,0,Math.PI,!1),r.closePath()):e===`house`?(r.moveTo(-i,0),r.lineTo(i,0),r.lineTo(i,n*.6),r.lineTo(0,n),r.lineTo(-i,n*.6),r.closePath()):(r.moveTo(-i,0),r.lineTo(i,0),r.lineTo(i,n),r.lineTo(-i,n),r.closePath());return r}var Tn=new Map;function En(e,t,n){let r=e+`|`+t+`|`+n,i=Tn.get(r);return i||(i=new Oe(wn(e,t,n),10),Tn.set(r,i)),i}var Dn=(e,t)=>[`tri`,.28,.2,e,t,0,Z.olive,1],On=(e,t,n=1,r=Z.moss)=>[`tree`,n*.62,n,e,t,0,r,1],kn={meadow:[Dn(-.5,-.3),Dn(.45,.4)],meadow_flowers:[Dn(-.55,.2),[`tri`,.16,.26,.1,-.4,0,Z.mustard,1],[`tri`,.16,.22,.5,.35,0,Z.terracotta,1]],hills:[[`arch`,1.7,.75,0,-.45,0,Z.olive,1],[`arch`,1.25,.5,-.2,0,0,Z.sage,1],[`arch`,.8,.32,.35,.45,0,Z.moss,1]],forest:[On(-.55,-.6,1.15),On(.45,-.5,1,Z.olive),On(-.1,-.1,.95),On(-.6,.35,.8,Z.olive),On(.55,.3,.9)],grove:[On(-.4,-.3,1),On(.45,.2,.8,Z.olive)],rocks:[[`arch`,.7,.4,-.2,-.1,0,Z.paperShade,1],[`arch`,.45,.26,.35,.3,0,Z.kraft,1]],pond:[Dn(-.75,-.6),[`rect`,.06,.4,.7,-.5,0,Z.olive,1],[`rect`,.06,.32,.8,-.42,0,Z.moss,1]],windmill:[[`rect`,.42,1.2,0,-.2,0,Z.paper,1],[`tri`,1,.5,0,-.18,0,Z.terracotta,1],Dn(.6,.5)],path_straight:[Dn(.65,-.5),Dn(-.6,.45)],path_corner:[Dn(-.6,.55),On(-.6,-.55,.7,Z.olive)],path_t:[Dn(-.6,-.6),Dn(.6,-.6)],path_cross:[Dn(-.7,-.7),Dn(.7,.7)],path_end:[[`rect`,.07,.55,0,-.1,0,Z.ink,1],[`rect`,.42,.16,0,-.08,0,Z.kraft,1],Dn(.6,-.5)],lantern_post:[[`rect`,.06,.95,.5,0,0,Z.ink,1],[`rect`,.2,.24,.5,.02,0,Z.lantern,1],Dn(-.65,.4)],house:[[`house`,.9,.95,0,-.45,0,Z.paper,1],[`tri`,1.1,.5,0,-.42,0,Z.terracotta,1],On(.7,-.1,.7,Z.olive)],village:[[`house`,.6,.8,-.62,-.3,0,Z.paper,1],[`house`,.6,.9,.62,.1,0,Z.paperShade,1],[`tri`,.72,.4,-.62,-.28,0,Z.terracotta,1],[`tri`,.72,.42,.62,.12,0,Z.rust,1]],river_straight:[[`rect`,.06,.36,.6,-.4,0,Z.olive,1],Dn(-.65,.5)],river_corner:[Dn(-.6,.6),[`rect`,.06,.36,-.55,-.2,0,Z.olive,1]],river_source:[[`arch`,.9,.5,0,-.25,0,Z.paperShade,1],[`arch`,.5,.3,.3,-.1,0,Z.kraft,1]],bridge:[[`arch`,1.3,.34,-.3,0,90,Z.kraft,1],[`arch`,1.3,.34,.3,0,90,Z.kraft,-1]]};function An(e,t){let n=new Ue;n.name=e,n.userData.model=e;let r=new C(new M(z,z).rotateX(-Math.PI/2),t.paper({color:`#ffffff`,map:Cn(e),side:0}));r.name=`base`,r.receiveShadow=!0,n.add(r);let i=kn[e]||kn.meadow;return i.forEach(([e,r,a,o,s,c,l,u],d)=>{let f=new Ue;f.name=`flap_`+d,f.position.set(o,Ie*(d+1),s),f.rotation.y=ne.degToRad(c),f.userData={hinge:!0,foldAngle:u*Math.PI/2,delay:i.length>1?d/(i.length-1):0,layer:d,size:Math.min(1,a/z)};let p=new C(En(e,r,a),t.paper({color:l,side:2}));p.name=`flap_`+d+`_mesh`,p.castShadow=!0,p.receiveShadow=!0,f.add(p),n.add(f)}),n}function jn(e){let t=W.TRAVELLER_HEIGHT,n=new Ue;n.name=`traveller`;let i=new Pe;i.moveTo(-.15,0),i.lineTo(.15,0),i.lineTo(.08,t*.68),i.lineTo(-.08,t*.68),i.closePath();let a=e.paper({color:Z.terracotta,side:2}),o=new C(new Oe(i),a);o.name=`body`;let s=o.clone();s.name=`body_side`,s.rotation.y=Math.PI/2,s.scale.x=.7;let c=new C(new w(t*.17,20),e.paper({color:Z.paper,side:2}));c.name=`head`,c.position.y=t*.8;let l=new C(En(`tri`,.3,.16),e.paper({color:Z.ink,side:2}));l.name=`hat`,l.position.set(0,t*.9,.002);let u=new C(new r(.07,.09,.07),new E({color:Z.lantern,emissive:Z.lantern,emissiveIntensity:2,roughness:1}));u.name=`lantern`,u.position.set(.2,t*.42,.06);for(let e of[o,s,c,l,u])e.castShadow=!0,n.add(e);return u.castShadow=!1,n.animations=[],n}var Mn=[];function Nn(...e){Mn.push(e.join(` `)),console.warn(`[assets]`,...e)}async function Pn(e){try{return await new mt().loadAsync(e)}catch(t){return Nn(`could not load`,e,`-`,t&&t.message?t.message:String(t)),null}}function Fn(e,t){let n=String(e||``);return n.startsWith(t)&&(n=n.slice(t.length)),n}function In(e,t){return(e||[]).map(e=>{let n=e.clone();for(let e of n.tracks){let n=e.name.indexOf(t);n>=0&&(e.name=e.name.slice(0,n)+e.name.slice(n+t.length))}return n})}function Ln(e,t,n,r={}){let i={hinges:0,triangles:0,meshes:0,bad:0};return e.traverse(e=>{e.name=Fn(e.name,t);let a=e.userData||={};if(a.hinge&&(a.hinge=!0,a.foldAngle=Number(a.foldAngle),a.delay=Math.min(1,Math.max(0,Number(a.delay)||0)),a.layer=Math.max(0,Math.round(Number(a.layer)||0)),Number.isFinite(a.foldAngle)||(a.foldAngle=Math.PI/2,i.bad++),i.hinges++),e.isMesh){let t=e.material,a=t&&/glow/i.test(t.name||``);e.material=r.materialFor?.(t,a)||(a?n.glow:n.paper),t&&t.dispose&&t.dispose();let o=!a&&(e.name===`base`||e.parent&&e.parent.name===`base`);e.castShadow=!a&&!o&&r.castShadow!==!1,e.receiveShadow=!a,a&&(e.userData.glow=!0);let s=e.geometry;s&&(s.boundingSphere||s.computeBoundingSphere(),s.boundingBox||s.computeBoundingBox(),i.triangles+=(s.index?s.index.count:s.attributes.position.count)/3),i.meshes++}}),i}async function Rn(e,{srgb:t=!1,repeat:n=!0,flipY:r=!0,anisotropy:i=4}={}){try{let a=await new te().loadAsync(e);return a.colorSpace=t?We:``,a.wrapS=a.wrapT=n?ue:o,a.flipY=r,a.anisotropy=i,a}catch{return null}}async function zn(e){try{if(typeof fetch!=`function`)return null;let t=await fetch(e);return t.ok?await t.json():null}catch{return null}}async function Bn(e,t){let n={paper:null,paperNormal:null,paperRough:null,manifest:null},r=[],i=await zn(e.manifestUrl);if(i&&typeof i==`object`){n.manifest=i;for(let a of Object.keys(i)){let s=i[a];if(!s||typeof s!=`object`||!s.file)continue;let c=String(s.wrap||`repeat`);r.push(Rn(e.texturesBase+s.file,{srgb:s.colorSpace===`srgb`,repeat:c.indexOf(`repeat`)>=0,flipY:s.flipY!==!1,anisotropy:t}).then(e=>{e?(c===`repeat,clamp`&&(e.wrapS=ue,e.wrapT=o),e.userData={key:a,repeat:s.repeat||1,type:s.type||``,manifest:s},s.type===`art-atlas`&&(e.flipY=!1,e.wrapS=e.wrapT=o,e.needsUpdate=!0),n[a]=e):Nn(`texture missing:`,s.file)}))}}return await Promise.all(r),n.paper&&!n.card&&(n.card=n.paper),n.paperNormal&&!n.cardNormal&&(n.cardNormal=n.paperNormal),n}async function Vn({materials:e,renderer:t,quality:n}={}){let r=W.assets,i=t&&t.capabilities,a=Math.min(8,i&&i.getMaxAnisotropy&&i.getMaxAnisotropy()||4),o={paper:e.paper({color:`#ffffff`,side:2}),glow:e.paper({color:`#ffffff`,side:2,emissive:r.glowColor,emissiveIntensity:r.glowIntensity,fibre:`none`,vary:!1})},s={paper:e.paper({color:`#ffffff`,side:2,variant:`traveller`}),glow:e.paper({color:`#ffffff`,side:2,emissive:r.glowColor,emissiveIntensity:r.glowIntensity,fibre:`none`,vary:!1,variant:`traveller`})},[c,l,u,d]=await Promise.all([Pn(r.tilesUrl),Pn(r.travellerUrl),Bn(r,a).catch(()=>({paper:null,paperNormal:null,paperRough:null,manifest:null})),zn(r.metaUrl)]),f=new Map,p={tiles:{},traveller:null},m=0;if(c&&c.scene){let e=new Map;for(let t of[...c.scene.children])e.set(t.name,t);for(let t of yn){let n=e.get(t);if(n)try{n.removeFromParent(),n.position.set(0,0,0),n.quaternion.identity(),n.scale.set(1,1,1);let e=Ln(n,t+`__`,o);if(!n.getObjectByName(`base`)||e.hinges===0){Nn(`tile`,t,`has no base / flaps in tiles.glb - using placeholder`);continue}n.name=t,n.userData.model=t,n.updateMatrixWorld(!0),f.set(t,n),p.tiles[t]=e,m++}catch(e){Nn(`tile`,t,`failed:`,e&&e.message)}}}for(let t of yn)f.has(t)||(c&&Nn(`tile`,t,`missing in tiles.glb - placeholder`),f.set(t,An(t,e)));let h=null;if(l&&l.scene)try{let t=l.scene.getObjectByName(`traveller`)||l.scene.children[0];t.removeFromParent(),t.position.set(0,0,0),t.quaternion.identity(),t.scale.set(1,1,1);let n=new Map;p.traveller=Ln(t,`traveller__`,s,{materialFor(t,r){return r||!t?.map?null:(n.has(t.uuid)||n.set(t.uuid,e.paper({color:t.color,map:t.map,alphaTest:t.alphaTest||.4,side:2,variant:`traveller`,vary:!1})),n.get(t.uuid))}}),t.name=`traveller`,t.animations=In(l.animations,`traveller__`);let i=W.TRAVELLER_HEIGHT/(t.userData.height||W.TRAVELLER_HEIGHT);Math.abs(i-1)>.001&&t.scale.setScalar(i);let a=t.getObjectByName(`base_tab`);a&&r.travellerBaseTab===!1&&(a.visible=!1),h=t}catch(e){Nn(`traveller failed:`,e&&e.message),h=null}let g=!!h;h||=jn(e);let _=yn.length,v=m===_&&g?`gltf`:m===0&&!g?`placeholder`:`mixed`,y=new Set;return{getTilePrototype(e){return f.get(e)||(y.has(e)||(y.add(e),console.warn(`[assets] unknown tile model`,e)),f.get(bn))},traveller:h,textures:u,modelIds:[...yn],source:v,meta:d,materials:o,warnings:Mn,stats:p}}function Hn({canvas:e,quality:t=`high`}){let n=Te(t),r=new ve({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`});return r.outputColorSpace=We,r.toneMapping=0,r.toneMappingExposure=1,r.shadowMap.enabled=n.shadows,r.shadowMap.type=0,{renderer:r,setSize(e,t){r.setPixelRatio(Math.min(window.devicePixelRatio||1,n.maxDpr)),r.setSize(e,t,!1)},setQuality(e){n=Te(e),r.shadowMap.enabled=n.shadows,r.setPixelRatio(Math.min(window.devicePixelRatio||1,n.maxDpr))},dispose(){r.dispose()}}}var Un=new WeakMap;function Wn(e,t){return Un.get(e)!==t&&(e.set(t),Un.set(e,t),!0)}var Gn=2.399963229728653;function Kn(e){return Array.from({length:e},(t,n)=>{let r=Math.sqrt((n+.5)/e),i=n*Gn;return[Math.cos(i)*r,Math.sin(i)*r]})}function qn(e,t){return`const vec2 ${e}[${t}]=vec2[${t}](${Kn(t).map(e=>`vec2(${e[0].toFixed(10)},${e[1].toFixed(10)})`).join(`,`)});`}function Jn(e,t,n){return[...new Set(n)].map((n,r)=>`${r?`#elif`:`#if`} ${t} == ${n}\n${qn(e,n)}`).join(`
`)+`
#endif`}function Yn(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Xn(e,t,n=0){let r=(n|0)^2654435769;return r=Math.imul(r^(e|0),2246822507),r=r<<13|r>>>19,r=Math.imul(r^(t|0),3266489909),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,r>>>0}function Zn(e,t,n=0){return Xn(e,t,n)/4294967296}var Qn={uRimeTint:{value:new d(`#eef3ff`)},uRimeBounds:{value:[new _,new _]},uRimeFront:{value:[new _,new _]},uRimeGlow:{value:0},uPaperFibreTex:{value:null},uPaperFibre:{value:new _(1/2.6,.2,.1,.6)},uPaperFibre2:{value:new _(.55,3.73,0,0)},uPaperLight:{value:new _(.16,.3,.55,.05)},uPaperTransTint:{value:new d(`#ffb070`)},uPaperShadowLeak:{value:new d(`#2a1206`)},uPaperArtTex:{value:null},uPaperArt:{value:new _(1,0,1,.4)},uPaperHero:{value:new _(0,0,0,.45)},uPaperHero2:{value:new _(0,0,.25,.25)},uPaperPool:{value:[0,1,2,3,4,5].map(()=>new _(0,0,0,0))},uPaperPoolCol:{value:new _(1,.78,.47,0)},uPistePool:{value:Array.from({length:8},()=>new _)},uPistePoolCol:{value:new _(1,.7,.4,0)},uLightGate:{value:new _(0,0,1,0)},uLightGateBox:{value:new _(0,0,1,1)},uLightGateMap:{value:null},uPaperLightB:{value:new _(1.2,0,0,0)},uPaperRim:{value:new _(.016,1.5,3.4,.9)},uPaperRimCol:{value:new _(1,.93,.78,.3)},uPaperRim2:{value:new _(.5,0,0,0)}};function $n(e){return e*e*(3-2*e)}function er(e,t,n,r,i){let a=new Float32Array(n*n);for(let e=0;e<a.length;e++)a[e]=i()-.5;for(let i=0;i<t;i++){let o=i/t*n,s=Math.floor(o),c=$n(o-s),l=s%n*n,u=(s+1)%n*n;for(let o=0;o<t;o++){let s=o/t*n,d=Math.floor(s),f=$n(s-d),p=d%n,m=(d+1)%n,h=a[l+p]+(a[l+m]-a[l+p])*f,g=a[u+p]+(a[u+m]-a[u+p])*f;e[i*t+o]+=r*(h+(g-h)*c)}}}function tr(e,t,n,r,i){let a=new Float32Array(n*n),o=new Float32Array(n*n),s=new Float32Array(n*n);for(let e=0;e<a.length;e++)a[e]=i(),o[e]=i(),s[e]=.6+i()*.4;for(let i=0;i<t;i++){let c=i/t*n,l=Math.floor(c);for(let u=0;u<t;u++){let d=u/t*n,f=Math.floor(d),p=9,m=1;for(let e=-1;e<=1;e++){let t=(l+e+n)%n;for(let r=-1;r<=1;r++){let i=(f+r+n)%n,u=t*n+i,h=f+r+a[u]-d,g=l+e+o[u]-c,_=h*h+g*g;_<p&&(p=_,m=s[u])}}let h=Math.min(1,Math.sqrt(p)/.75);e[i*t+u]+=r*((1-h*h)*m-.45)}}}function nr(e,t,n,r,i){for(let a=0;a<n;a++){let n=i()*t,a=i()*t,o=i()*Math.PI*2,s=10+i()*46,c=(i()-.5)*.12,l=(i()<.72?1:-.8)*r*(.5+i()*.7);for(let r=0;r<s;r++){let i=r/s,u=l*Math.sin(Math.PI*i),d=Math.floor(n),f=Math.floor(a),p=n-d,m=a-f,h=(d%t+t)%t,g=(f%t+t)%t,_=(h+1)%t,v=(g+1)%t;e[g*t+h]+=u*(1-p)*(1-m),e[g*t+_]+=u*p*(1-m),e[v*t+h]+=u*(1-p)*m,e[v*t+_]+=u*p*m,n+=Math.cos(o),a+=Math.sin(o),o+=c}}}function rr(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n];t/=e.length;let n=0;for(let r=0;r<e.length;r++)e[r]-=t,n+=e[r]*e[r];let r=1/Math.sqrt(n/e.length+1e-12);for(let t=0;t<e.length;t++)e[t]*=r;return e}function ir(e,t){let n=new Float32Array(e*e);return er(n,e,9,1,t),er(n,e,17,.7,t),er(n,e,36,.35,t),rr(n)}function ar(e,t,n,r,i,a){let o=new Uint8Array(e*e*4);for(let a=0;a<e;a++){let s=(a+e-1)%e*e,c=(a+1)%e*e;for(let l=0;l<e;l++){let u=a*e+l,d=(t[a*e+(l+1)%e]-t[a*e+(l+e-1)%e])*i,f=(t[c+l]-t[s+l])*i,p=1/Math.sqrt(d*d+f*f+1);o[u*4]=Math.max(0,Math.min(255,Math.round((-d*p*.5+.5)*255))),o[u*4+1]=Math.max(0,Math.min(255,Math.round((-f*p*.5+.5)*255))),o[u*4+2]=Math.max(0,Math.min(255,Math.round((.5+n[u]*.16)*255))),o[u*4+3]=Math.max(0,Math.min(255,Math.round((.5+r[u]*.16)*255)))}}return or(new ie(o,e,e,Le,y),a)}function or(e,t){return e.wrapS=e.wrapT=ue,e.magFilter=Ke,e.minFilter=et,e.generateMipmaps=!0,e.anisotropy=t,e.colorSpace=``,e.flipY=!1,e.name=`paper-fibre-packed`,e.needsUpdate=!0,e}function sr(e,t){let n=Yn(85924654),r=new Float32Array(e*e);return tr(r,e,96,.8,n),tr(r,e,190,.5,n),er(r,e,170,.5,n),er(r,e,256,.4,n),nr(r,e,2600,.7,n),rr(r),ar(e,r,r,ir(e,n),.24,t)}function cr(e,t,n){try{let r=e&&e.image,i=t&&t.image;if(!r||!i||!r.width||!i.width)return null;let a=Math.min(1024,r.width),o=e=>{let t=document.createElement(`canvas`);t.width=t.height=a;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.drawImage(e,0,0,a,a),n.getImageData(0,0,a,a).data},s=o(r),c=o(i),l=ir(a,Yn(7999939)),u=new Uint8Array(a*a*4),d=0;for(let e=0;e<a*a;e++)d+=s[e*4];d/=a*a;let f=t.flipY!==!1;for(let e=0;e<a*a;e++)u[e*4]=c[e*4],u[e*4+1]=f?255-c[e*4+1]:c[e*4+1],u[e*4+2]=Math.max(0,Math.min(255,Math.round(s[e*4]-d+127.5))),u[e*4+3]=Math.max(0,Math.min(255,Math.round((.5+l[e]*.16)*255)));return or(new ie(u,a,a,Le,y),n)}catch{return null}}var lr=`
attribute float rimeMask;
varying float vRimeMask;
#ifdef PAPER_RIME_PRINT
attribute vec2 rimeUv;
varying vec2 vRimeUv;
#endif
varying vec3 vPaperPos;
varying vec3 vPaperNrm;
varying float vPaperTone;
// art atlas UVs: three only declares uv1 when one of its own maps uses channel 1. A geometry WITHOUT the attribute
// reads the constant (0,0) and a non-art face carries (-1,-1): both fail the x > 0 gate in the fragment shader.
#ifndef USE_UV1
attribute vec2 uv1;
#endif
varying vec2 vPaperArtUv;
varying vec3 vPaperW;
float paperHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float paperVNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(paperHash(i), paperHash(i + vec2(1.0, 0.0)), f.x), mix(paperHash(i + vec2(0.0, 1.0)), paperHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// A mesh without a colour attribute reads the constant (0,0,0): treat that as "no vertex colour" (white).
vec3 paperVC(vec3 c) { return dot(c, vec3(1.0)) <= 0.0 ? vec3(1.0) : c; }
vec4 paperVC(vec4 c) { return dot(c.rgb, vec3(1.0)) <= 0.0 ? vec4(1.0) : c; }
`,ur=`
{
  mat4 paperM = modelMatrix;
  float paperId = 0.0;
  #ifdef USE_BATCHING
    paperM = paperM * batchingMatrix;
    paperId = getIndirectIndex( gl_DrawID );
  #endif
  #ifdef USE_INSTANCING
    paperM = paperM * instanceMatrix;
    paperId = float( gl_InstanceID );
  #endif
  #ifdef PAPER_FIBRE_WORLD
    vPaperPos = ( paperM * vec4( transformed, 1.0 ) ).xyz;
    vPaperNrm = normalize( mat3( paperM ) * objectNormal );
  #else
    vPaperPos = transformed * length( paperM[0].xyz );
    vPaperNrm = objectNormal;
  #endif
  // per-sheet tone: smooth in the sheet's origin (so a moving sheet never flickers) + a hash of the instance id
  vec3 paperO = paperM[3].xyz;
  float paperTn = paperVNoise( paperO.xz * 1.13 + paperO.y * 2.71 );
  paperTn = fract( paperTn + paperHash( vec2( paperId, 3.7 ) ) * step( 0.5, paperId ) );
  vPaperTone = paperTn * 2.0 - 1.0;
  vPaperArtUv = uv1;
  vPaperW = ( paperM * vec4( transformed, 1.0 ) ).xyz;
  vRimeMask = rimeMask;
  #ifdef PAPER_RIME_PRINT
  vRimeUv = rimeUv;
  #endif
}
`,dr=`
uniform vec3 uRimeTint;
uniform vec4 uRimeBounds[2];
uniform vec4 uRimeFront[2];
uniform float uRimeGlow;
float gRimeFrost = 0.0;
varying float vRimeMask;
#ifdef PAPER_RIME_PRINT
varying vec2 vRimeUv;
#endif
uniform sampler2D uPaperFibreTex;
uniform vec4 uPaperFibre;
uniform vec4 uPaperFibre2;
uniform vec4 uPaperLight;
uniform vec3 uPaperTransTint;
uniform vec3 uPaperShadowLeak;
varying vec3 vPaperPos;
varying vec3 vPaperNrm;
varying float vPaperTone;
varying vec2 vPaperArtUv;
uniform sampler2D uPaperArtTex;
uniform vec4 uPaperArt;
uniform vec4 uPaperHero;
uniform vec4 uPaperHero2;
uniform vec4 uPaperPool[6];
uniform vec4 uPaperPoolCol;
uniform vec4 uPistePool[8];
uniform vec4 uPistePoolCol;
uniform vec4 uLightGate;
uniform vec4 uLightGateBox;
uniform sampler2D uLightGateMap;
uniform float uLightGateMe;
uniform vec3 uLightGatePane;
uniform float uLightGatePaneOn;
uniform vec4 uPaperRim;
uniform vec4 uPaperLightB;
uniform vec4 uPaperRimCol;
uniform vec4 uPaperRim2;
varying vec3 vPaperW;
float gPaperCov = 1.0;
float paperHashF( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float paperVNoiseF( vec2 p ) {
  vec2 i = floor( p ), f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( paperHashF( i ), paperHashF( i + vec2( 1.0, 0.0 ) ), f.x ), mix( paperHashF( i + vec2( 0.0, 1.0 ) ), paperHashF( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
float gPaperShadow = 1.0;
float gPaperTrans = 1.0;
float gPaperPoint = 0.0;
`,fr=`
varying vec3 vViewPosition;

struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};

void RE_Direct_Paper( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float nl = dot( geometryNormal, directLight.direction );
	float wrap = mix( uPaperLight.x, uPaperLight.z, gPaperPoint );
	float front = saturate( ( nl + wrap ) / ( 1.0 + wrap ) );
	// key shadow with a warm leak (light bounced off the surrounding cream paper)
	vec3 irradiance = front * directLight.color * mix( uPaperShadowLeak, vec3( 1.0 ), gPaperShadow );
	// thin card lit from behind glows warm
	float back = saturate( ( - nl + 0.1 ) / 1.1 );
	irradiance += back * gPaperTrans * uPaperLight.y * uPaperTransTint * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	gPaperShadow = 1.0;
	gPaperTrans = 1.0;
}

void RE_IndirectDiffuse_Paper( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}

#define RE_Direct				RE_Direct_Paper
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Paper
`,pr=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && defined( SHADOWMAP_TYPE_BASIC ) && defined( PAPER_PCSS )
// Paper keeps the lit fraction in globals (so the shadow can leak warm light and thin card can glow
// through) and returns 1 so the stock multiply is a no-op.
float paperShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
	vec2 r = paperPCSS( shadowMap, shadowMapSize, shadowRadius, shadowBias, shadowCoord );
	gPaperShadow = mix( 1.0, r.x, shadowIntensity );
	gPaperTrans = r.y;
	return 1.0;
}
#else
#define paperShadow getShadow
#endif
`,mr=null,hr={pcss:!0};function gr(e){let t=W.lights.shadow,n=e.shadowTaps||[8,12],r=e=>Number(e).toFixed(6),i=t.far-t.near,a=`	#else // SHADOWMAP_TYPE_BASIC (paper PCSS)

		#define PAPER_PCSS 1
		#ifndef PAPER_BLOCKER_TAPS
			#define PAPER_BLOCKER_TAPS ${n[0]}
		#endif
		#ifndef PAPER_PCF_TAPS
			#define PAPER_PCF_TAPS ${n[1]}
		#endif

		float paperIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
		// Identical Vogel points, with the fixed disc precomputed. Rotate once
		// per search/filter instead of evaluating trig for every pixel/tap.
		${Jn(`paperSearchKernel`,`PAPER_BLOCKER_TAPS`,[`low`,`med`,`high`].map(e=>Te(e).shadowTaps[0]).concat(n[0]))}
		${Jn(`paperFilterKernel`,`PAPER_PCF_TAPS`,[`low`,`med`,`high`].map(e=>Te(e).shadowTaps[1]).concat(n[1]))}
		${qn(`paperContactKernel`,4)}
		vec2 paperRotate( vec2 point, vec2 turn ) {
			return vec2( point.x * turn.x - point.y * turn.y, point.x * turn.y + point.y * turn.x );
		}

		// PCSS on the raw depth map: blocker search, receiver-plane depth bias, Vogel-disc PCF.
		// Returns ( lit fraction, lit fraction when blockers within one sheet thickness are ignored ).
		vec2 paperPCSS( sampler2D shadowMap, vec2 shadowMapSize, float worldPerUv, float lightSize, vec4 shadowCoord ) {
			vec3 sc = shadowCoord.xyz / shadowCoord.w;
			vec3 dx = dFdx( sc );
			vec3 dy = dFdy( sc );
			if ( sc.x <= 0.0 || sc.x >= 1.0 || sc.y <= 0.0 || sc.y >= 1.0 || sc.z >= 1.0 ) return vec2( 1.0 );
			const float range = ${r(i)};
			float det = dx.x * dy.y - dx.y * dy.x;
			vec2 grad = vec2( 0.0 );
			if ( abs( det ) > 1e-14 ) grad = vec2( dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z ) / det;
			float slope = length( grad ) * range / worldPerUv;
			grad *= min( 1.0, 4.0 / max( slope, 1e-4 ) );
			float bias = ${r(t.bias)} / range;
			float thick = ${r(t.sheetThickness)} / range;
			float phi = paperIGN( gl_FragCoord.xy ) * 6.2831853;
			vec2 searchTurn = vec2( cos( phi ), sin( phi ) );
			float rs = ${r(t.searchRadius)} / worldPerUv;
			float sumD = 0.0;
			float nB = 0.0;
			for ( int i = 0; i < PAPER_BLOCKER_TAPS; i ++ ) {
				vec2 o = paperRotate( paperSearchKernel[i], searchTurn ) * rs;
				float d = sc.z + dot( grad, o ) - textureLod( shadowMap, sc.xy + o, 0.0 ).r;
				if ( d > bias ) { sumD += d; nB += 1.0; }
			}
			float penMin = ${r(t.minPenumbraTexels)} * worldPerUv / shadowMapSize.x;
			if ( nB < 0.5 ) {
				// The sparse search can miss a thin contact sliver, which would turn it into dots:
				// catch it with 4 tight taps (the tight filter is what such a sliver would get anyway).
				float rq = 0.5 * penMin / worldPerUv;
				vec2 l4 = vec2( 0.0 );
				vec2 contactTurn = vec2( cos( phi + 0.9 ), sin( phi + 0.9 ) );
				for ( int i = 0; i < 4; i ++ ) {
					vec2 o = paperRotate( paperContactKernel[i], contactTurn ) * rq;
					float d = sc.z + dot( grad, o ) - textureLod( shadowMap, sc.xy + o, 0.0 ).r;
					l4 += vec2( step( d, bias ), step( d, thick ) );
				}
				return l4 * 0.25;
			}
			float dAvg = sumD / nB * range;
			float pen = clamp( lightSize * dAvg, penMin, ${r(t.maxPenumbra)} );
			float rp = 0.5 * pen / worldPerUv;
			float lit = 0.0;
			float litT = 0.0;
			vec2 filterTurn = vec2( cos( phi + 1.7 ), sin( phi + 1.7 ) );
			for ( int i = 0; i < PAPER_PCF_TAPS; i ++ ) {
				vec2 o = paperRotate( paperFilterKernel[i], filterTurn ) * rp;
				float d = sc.z + dot( grad, o ) - textureLod( shadowMap, sc.xy + o, 0.0 ).r;
				lit += step( d, bias );
				litT += step( d, thick );
			}
			return vec2( lit, litT ) / float( PAPER_PCF_TAPS );
		}

		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float lit = paperPCSS( shadowMap, shadowMapSize, shadowRadius, shadowBias, shadowCoord ).x;
			return mix( 1.0, mix( ${r(t.stockLeak??.07)}, 1.0, lit ), shadowIntensity );
		}
`;mr||=De.shadowmap_pars_fragment;let o=mr,s=o.indexOf(`#elif defined( SHADOWMAP_TYPE_VSM )`),c=s>=0?o.indexOf(`
	#else`,s)+1:-1,l=c>0?o.indexOf(`
	#endif`,c):-1;return c<=0||l<0?(console.warn(`[materials] three.js shadow chunk layout changed; falling back to stock hard shadows`),!1):(De.shadowmap_pars_fragment=o.slice(0,c)+a+o.slice(l),!0)}var _r=`
#ifndef PAPER_NO_CUTOUT
if ( uPaperHero2.y > 0.0 && vPaperW.y > uPaperHero2.x + 0.07 ) {
  // hero cut-out: screen-door (no blending, depth stays correct for DOF / AO; the shadow pass is untouched)
  vec3 hD = uPaperHero.xyz - cameraPosition;
  float hL = length( hD );
  hD /= hL;
  vec3 hR = vPaperW - cameraPosition;
  float hT = dot( hR, hD );
  float hK = ( 1.0 - smoothstep( uPaperHero.w * 0.8, uPaperHero.w, length( hR - hD * hT ) ) ) * smoothstep( uPaperHero2.w, uPaperHero2.w + 0.16, hL - hT ) * uPaperHero2.y;
  if ( hK > 0.0 ) {
    vec2 hP = floor( gl_FragCoord.xy );
    float hN = fract( 52.9829189 * fract( dot( hP, vec2( 0.06711056, 0.00583715 ) ) ) );
    if ( hN < hK * ( 1.0 - uPaperHero2.z ) ) discard;
  }
}
#endif
#ifndef PAPER_MAP_ONLY
{
  // printed art BEFORE fibre and lighting: albedo = mix( vertexColour, vertexColour * art, coverage ). Art faces are
  // authored white (times baked contact AO), so the art shows unmodified but keeps the AO, fibre, shadows, glow.
  vec4 paperArt = texture2D( uPaperArtTex, vPaperArtUv );
  float paperArtK = step( 0.0001, vPaperArtUv.x ) * uPaperArt.y * uPaperArt.z * max( paperArt.a, uPaperArt.x );
  // O10 build: die-cut holes inside art outlines (fence gaps, bridge arch, sails): w = alpha threshold on art faces.
  // Gold pass: the cut is anti-aliased (coverage from the alpha gradient -> alpha-to-coverage on the MSAA target).
  float paperIsArt = step( 0.0001, vPaperArtUv.x ) * uPaperArt.y;
  float paperAw = max( fwidth( paperArt.a ), 1e-4 );
  vec2 paperADx = dFdx( vPaperArtUv ), paperADy = dFdy( vPaperArtUv );
  float paperWpp = max( length( fwidth( vPaperW ) ) * 0.7071, 1e-5 );
  float paperRimK = 0.0;
  if ( paperIsArt > 0.5 ) {
    gPaperCov = clamp( ( paperArt.a - uPaperArt.w ) / paperAw + 0.5, 0.0, 1.0 );
    if ( gPaperCov < uPaperRim2.x ) discard;
    if ( uPaperRim.w > 0.0 ) {
      // pale cut-edge rim: the blurred alpha is probed on a ring of screen radius = rim width (even on screen at any
      // tilt; constant world width between the px clamps); a slow wobble keeps it hand-cut
      float rpx = clamp( uPaperRim.x / paperWpp, uPaperRim.y, uPaperRim.z );
      rpx *= 1.0 + uPaperRimCol.w * ( paperVNoiseF( vPaperW.xy * 9.0 + vPaperW.z * 5.0 ) - 0.5 ) * 2.0;
      vec2 ts = vec2( textureSize( uPaperArtTex, 0 ) );
      float lod = max( 0.0, log2( min( max( length( paperADx * ts ), length( paperADy * ts ) ), min( length( paperADx * ts ), length( paperADy * ts ) ) * 2.2 ) * max( rpx * 0.45, 1.0 ) ) ); // integrator: lod from the capped footprint too (edge-on cards sampled a mip so blurred that the whole card counted as rim)
      float amin = 1.0;
      float paperRimCap = min( length( paperADx ), length( paperADy ) ) * rpx * 2.2;
      for ( int i = 0; i < 6; i ++ ) {
        float an = float( i ) * 1.0471976 + 0.3;
        vec2 o = ( paperADx * cos( an ) + paperADy * sin( an ) ) * rpx;
        // integrator (gold pass): on a card seen nearly edge-on one screen pixel spans a large part of the sprite, so
        // the ring swallowed the whole card and it rendered as a white sliver; cap the probe in texture space
        float oL = length( o ); o *= min( 1.0, paperRimCap / max( oL, 1e-7 ) );
        amin = min( amin, textureLod( uPaperArtTex, vPaperArtUv + o, lod ).a );
      }
      paperRimK = ( 1.0 - smoothstep( 0.3, 0.7, amin ) ) * uPaperRim.w;
    }
  }
  diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * paperArt.rgb, paperArtK );
  // the rim keeps the baked contact AO of the vertex colour (vColor) but not the print
  diffuseColor.rgb = mix( diffuseColor.rgb, uPaperRimCol.rgb * min( vec3( 1.0 ), vColor.rgb * 1.15 ), paperRimK );
}
#endif
vec3 paperAN = abs( vPaperNrm );
vec2 paperUv = ( paperAN.y >= max( paperAN.x, paperAN.z ) ) ? vPaperPos.xz : ( ( paperAN.x > paperAN.z ) ? vPaperPos.zy : vPaperPos.xy );
paperUv *= uPaperFibre.x;
vec4 paperF1 = texture2D( uPaperFibreTex, paperUv, -0.6 );
vec4 paperF2 = texture2D( uPaperFibreTex, paperUv * uPaperFibre2.y + vec2( 0.37, 0.61 ), -0.4 );
float paperTooth = ( paperF1.b - 0.5 ) + ( paperF2.b - 0.5 ) * uPaperFibre2.x;
float paperCloud = paperF1.a - 0.5;
#ifndef PAPER_NO_FIBRE
// crumple: the same sheet sampled coarse and blurred = broad low-relief creases (lighting only, see FRAG_NORMAL)
vec4 paperF3 = texture2D( uPaperFibreTex, paperUv.yx * uPaperFibre2.w + vec2( 0.13, 0.71 ), 1.6 );
// gold pass: + a broad soft mottle (the coarse sample) so large sheets never read as a flat fill at gameplay distance
diffuseColor.rgb *= max( 0.0, 1.0 + paperTooth * uPaperFibre.y * 6.25 + ( paperCloud + ( paperF3.a - 0.5 ) * uPaperLightB.x ) * uPaperFibre.z * 6.25 );
#endif
#ifndef PAPER_NO_VARY
diffuseColor.rgb *= ( 1.0 + vPaperTone * uPaperLight.w ) * vec3( 1.0 + vPaperTone * uPaperLight.w * 0.35, 1.0, 1.0 - vPaperTone * uPaperLight.w * 0.5 );
// Ball rime trees keep their own look: a glow on the plateau only while a summit song plays (front.z = swell).
if (vRimeMask > 1.5) {
  for (int ri = 0; ri < 2; ri++) {
    vec4 b = uRimeBounds[ri];
    float plateau = step(b.x,vPaperW.x)*step(vPaperW.x,b.y)*step(b.z,vPaperW.z)*step(vPaperW.z,uRimeFront[ri].x);
    float glow = plateau * uRimeFront[ri].z;
    diffuseColor.rgb += uRimeTint * glow * (.20 + .55 * dot(diffuseColor.rgb,vec3(.25,.5,.25)));
  }
}
#endif
`,vr=`
if ( uLightGate.x > 0.5 && uLightGateMe > 0.5 ) {
  float gateAt = texture2D( uLightGateMap, ( vPaperW.xz - uLightGateBox.xy ) * uLightGateBox.zw ).r;
  float gateK = gateAt > 9000.0 ? uLightGate.w : clamp( ( uLightGate.y - gateAt ) / uLightGate.z, 0.0, 1.0 );
  totalEmissiveRadiance *= gateK;
  // a glow-only pane wears the warm orange as its paper while lit (daynight); unlit it is back on its own paper
  if ( uLightGatePaneOn > 0.5 ) diffuseColor.rgb *= mix( uLightGatePane / max( diffuse, vec3( 1e-3 ) ), vec3( 1.0 ), gateK );
}
`,yr=`
if (uPistePoolCol.w > 0.0) {
  float warmPool = 0.0;
  for (int i = 0; i < 8; i++) {
    vec4 p = uPistePool[i];
    float falloff = max(0.0, 1.0 - distance(vPaperW, p.xyz) / uPistePoolCol.w);
    warmPool += p.w * falloff * falloff;
  }
  totalEmissiveRadiance += diffuseColor.rgb * uPistePoolCol.rgb * warmPool;
}
if ( uPaperPoolCol.w > 0.0 ) {
  // lamp-post pools: warm light on the page and the paper around each lamp (cheap: no real lights, max 6)
  float pL = 0.0;
  for ( int i = 0; i < 6; i ++ ) {
    vec4 pp = uPaperPool[ i ];
    float pf = max( 0.0, 1.0 - distance( vPaperW, pp.xyz ) / uPaperPoolCol.w );
    pL += pp.w * pf * pf;
  }
  totalEmissiveRadiance += diffuseColor.rgb * uPaperPoolCol.rgb * pL;
}
`,br=`
#ifndef PAPER_NO_FIBRE
{
	vec2 pn = ( paperF1.rg - 0.5 ) * 2.0 + ( paperF2.rg - 0.5 ) * 2.0 * uPaperFibre2.x;
	pn += ( paperF3.gr - 0.5 ) * 2.0 * uPaperFibre2.z / max( uPaperFibre.w, 1e-3 );
	vec3 q0 = dFdx( vViewPosition );
	vec3 q1 = dFdy( vViewPosition );
	vec2 st0 = dFdx( paperUv );
	vec2 st1 = dFdy( paperUv );
	vec3 q1perp = cross( q1, normal );
	vec3 q0perp = cross( normal, q0 );
	vec3 pT = q1perp * st0.x + q0perp * st1.x;
	vec3 pB = q1perp * st0.y + q0perp * st1.y;
	float pdet = max( dot( pT, pT ), dot( pB, pB ) );
	float pscale = ( pdet == 0.0 ) ? 0.0 : inversesqrt( pdet );
	normal = normalize( normal + ( pT * pn.x + pB * pn.y ) * pscale * uPaperFibre.w );
}
#endif
`;function xr(){let e=De.lights_fragment_begin;return e=e.replace(`getShadow( directionalShadowMap[ i ]`,`paperShadow( directionalShadowMap[ i ]`),e=e.replace(`getPointLightInfo( pointLight, geometryPosition, directLight );`,`getPointLightInfo( pointLight, geometryPosition, directLight );
		gPaperPoint = 1.0;`),e=e.replace(`getSpotLightInfo( spotLight, geometryPosition, directLight );`,`getSpotLightInfo( spotLight, geometryPosition, directLight );
		gPaperPoint = 0.0;`),e=e.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
		gPaperPoint = 0.0;`),e}function Sr(){return De.color_vertex.replace(`vColor *= color;`,`vColor *= paperVC( color );`).replace(`vColor.rgb *= color;`,`vColor.rgb *= paperVC( color );`)}var Cr=`
#ifdef PAPER_RIME_PRINT
if (vRimeMask > 0.5 && (uRimeFront[0].w > 0.0 || uRimeFront[1].w > 0.0)) {
  float amount = 0.0;
  for (int ri = 0; ri < 2; ri++) {
    vec4 rb = uRimeBounds[ri], rf = uRimeFront[ri];
    float inside = smoothstep(rb.x - 1.0, rb.x + 0.4, vPaperW.x) * (1.0 - smoothstep(rb.y - 0.4, rb.y + 1.0, vPaperW.x))
      * smoothstep(rb.z - 1.0, rb.z + 0.4, vPaperW.z) * (1.0 - smoothstep(rb.w - 0.4, rb.w + 1.0, vPaperW.z));
    float low = 1.0 - 0.3 * clamp((vPaperW.z - rf.y) / max(0.01, rb.w - rf.y), 0.0, 1.0);
    amount = max(amount, inside * low * rf.w);
  }
  amount = 1.0 - (1.0 - amount) * (1.0 - amount); // rest 0.5 already reads as frost; the swell takes it to full
  vec4 rime = texture2D(map, vRimeUv);
  float frost = dot(rime.rgb, vec3(0.3, 0.55, 0.15)), white = smoothstep(0.5, 0.85, frost);
  rime.rgb = mix(rime.rgb, uRimeTint * frost * 1.04, white * 0.6);
  sampledDiffuseColor = mix(sampledDiffuseColor, rime, amount);
  gRimeFrost = white * amount * rime.a;
}
#endif
`,wr=`
#ifdef PAPER_RIME_PRINT
totalEmissiveRadiance += uRimeTint * gRimeFrost * uRimeGlow;
#endif
`,Tr=new d(1,1,1);function Er(e,t){e.onBeforeCompile=t=>{Object.assign(t.uniforms,Qn),t.uniforms.uLightGateMe={get value(){return+!!e.userData.warmGlow}},t.uniforms.uLightGatePane={get value(){return e.userData.paneBase||Tr}},t.uniforms.uLightGatePaneOn={get value(){return+!!e.userData.paneBase}},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+lr).replace(`#include <color_vertex>`,Sr()).replace(`#include <project_vertex>`,`#include <project_vertex>
`+ur),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+dr).replace(`#include <lights_lambert_pars_fragment>`,fr).replace(`#include <shadowmap_pars_fragment>`,`#include <shadowmap_pars_fragment>
`+pr).replace(`#include <map_fragment>`,De.map_fragment.replace(`diffuseColor *= sampledDiffuseColor;`,Cr+`
diffuseColor *= sampledDiffuseColor;`)).replace(`#include <alphatest_fragment>`,`#include <alphatest_fragment>
`+_r).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+vr+yr+wr).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+br).replace(`#include <lights_fragment_begin>`,xr()).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
gl_FragColor.a = gPaperCov * opacity;`)},e.customProgramCacheKey=()=>`paper6-rime-prints|`+JSON.stringify(t)}function Dr({quality:e=`high`}={}){let t=new Map,n=Te(e),r={},i=null,a=`none`,s=0,c=new d,l=()=>(n.msaa||0)>0&&W.lights.paper.alphaToCoverage!==!1,u=gr(n);hr.pcss=u;function f(){let e=W.lights.paper,t=Qn,n=a===`assets`,r=n&&(s||e.assetFibreScale)||e.fibreScale;t.uPaperFibre.value.set(1/r,n?e.assetFibreTooth??e.fibreTooth:e.fibreTooth,e.fibreCloud,n?e.assetFibreNormal??e.fibreNormal:e.fibreNormal),t.uPaperFibre2.value.set(n?e.assetFibreFine??e.fibreFine:e.fibreFine,3.73,e.crumple??0,e.crumpleScale??.27),t.uPaperLight.value.set(e.wrap,e.translucency,W.lights.lantern.wrap??.5,e.toneVary),Wn(t.uPaperTransTint.value,e.translucencyTint),Wn(t.uPaperShadowLeak.value,W.lights.shadow.leak);let i=W.lights.cutout||{};t.uPaperHero.value.w=i.radius??.45,t.uPaperHero2.value.z=i.keep??.25,t.uPaperHero2.value.w=i.margin??.25;let o=e.rim||{};t.uPaperRim.value.set(o.width??.016,o.minPx??1.5,o.maxPx??3.4,o.strength??.9),Wn(c,o.color||`#fff0cf`),t.uPaperRimCol.value.set(c.r,c.g,c.b,o.wobble??.3),t.uPaperRim2.value.x=l()?.04:.5,t.uPaperLightB.value.x=e.fibreBroad??1.2}function p(e,t){i&&i!==e&&i.dispose(),i=e,a=t,Qn.uPaperFibreTex.value=e,f()}p(sr(512,n.anisotropy||4),`procedural`);let m=!1;function h(e,t){let r=cr(e,t,n.anisotropy||4);if(!r)return!1;let i=e.userData&&(e.userData.repeat||e.userData.worldSize);return s=typeof i==`number`&&i>0?i:0,p(r,`assets`),!0}async function g(){try{if(typeof fetch!=`function`||typeof Image>`u`||W.lights.paper.useAssetTextures===!1)return;let e=await fetch(`./textures/manifest.json`);if(!e.ok)return;let t=await e.json(),n=t.paper,r=t.paperNormal;if(!n||!r||!n.file||!r.file)return;let i=e=>new Promise(t=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>t(null),n.src=`./textures/`+e}),[a,o]=await Promise.all([i(n.file),i(r.file)]);if(!a||!o||m)return;h({image:a,flipY:n.flipY!==!1,userData:{repeat:n.repeat}},{image:o,flipY:r.flipY!==!1})}catch{}}function _(){let e=n.shadowTaps||[8,12];return{PAPER_BLOCKER_TAPS:e[0],PAPER_PCF_TAPS:e[1]}}let v={palette:W.palette,uniforms:Qn,pcss:u,paper(e={}){let{color:n=`#ffffff`,map:r=null,side:i=2,emissive:a=null,emissiveIntensity:o=1,alphaTest:s=0,transparent:c=!1,fibre:u=`local`,vary:f=!0,variant:p=``}=e,m=n&&n.isColor?`#`+n.getHexString():String(n).toLowerCase(),h=a?a.isColor?`#`+a.getHexString():String(a).toLowerCase():`-`,g=[m,r?r.uuid:`-`,i,h,a?o:1,s,+!!c,u,+!!f].join(`|`)+(p?`|`+p:``),v=t.get(g);return v||(v=new Se({color:n,map:r,side:i,alphaTest:s,transparent:c,vertexColors:!0}),a&&(v.emissive=new d(a),v.emissiveIntensity=o),v.shadowSide=2,v.alphaToCoverage=l()&&!c,v.name=`paper:`+g,v.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0],rimeMask:[0]},v.defines={..._()},u===`world`&&(v.defines.PAPER_FIBRE_WORLD=1),u===`none`&&(v.defines.PAPER_NO_FIBRE=1),f||(v.defines.PAPER_NO_VARY=1),p===`traveller`&&(v.defines.PAPER_NO_CUTOUT=1),Er(v,{fibre:u,vary:!!f,cut:p!==`traveller`}),t.set(g,v)),v},setTextures(e){r=e||{};let t=r.art||null;t&&t.isTexture&&(t.colorSpace=We,t.wrapS=t.wrapT=o,t.generateMipmaps=!0,t.minFilter=et,t.magFilter=Ke,t.anisotropy=Math.max(n.anisotropy||4,8),t.needsUpdate=!0),Qn.uPaperArtTex.value=t&&t.isTexture?t:null,Qn.uPaperArt.value.y=t&&t.isTexture?1:0,W.lights.paper.useAssetTextures!==!1&&h(r.card||r.cardAlbedo||r.paper||null,r.cardNormal||r.paperNormal||null)&&(m=!0)},ready:null,get textures(){return r},get fibreSource(){return a},update(e){f()},setQuality(e){n=Te(e);let r=_();for(let e of t.values()){let t=l()&&!e.transparent;e.alphaToCoverage!==t&&(e.alphaToCoverage=t,e.needsUpdate=!0),(e.defines.PAPER_BLOCKER_TAPS!==r.PAPER_BLOCKER_TAPS||e.defines.PAPER_PCF_TAPS!==r.PAPER_PCF_TAPS)&&(Object.assign(e.defines,r),e.needsUpdate=!0)}i&&(i.anisotropy=n.anisotropy||4,i.needsUpdate=!0)},dispose(){for(let e of t.values())e.dispose();t.clear(),i&&i.dispose()}};return v.ready=g(),v}function Or({scene:e,quality:t=`high`,surface:n=null}){let r=W.lights,i=Te(t);e.background=new d(r.background);let a=new Re(r.hemi.sky,r.hemi.ground,r.hemi.intensity);a.name=`hemi`;let o=new oe(r.key.color,r.key.intensity);o.name=`key`,o.castShadow=i.shadows,o.shadow.mapSize.set(i.shadowMapSize,i.shadowMapSize),o.shadow.bias=r.shadow.lightSize,o.shadow.normalBias=r.shadow.normalBias,o.shadow.radius=2*r.shadow.extent;let s=new oe(r.fill.color,r.fill.intensity);s.name=`fill`;let c=new P(r.lantern.color,r.lantern.intensity,r.lantern.distance,r.lantern.decay);c.name=`lantern-light`,e.add(a,o,o.target,s,s.target,c);let l=new f(-.6,.7,.3).normalize(),u=new f(.9,.3,-.2).normalize(),p=new f,m=new f,h=new f,g=new f,_=new f,v=new f,y=new f,b=new f,x=new f(0,1,0),S=-1,C=1/0,w=1;function T(){let e=Math.min(i.shadowMapSize,Math.max(1024,Math.ceil(C*1.2/256)*256));o.shadow.mapSize.x!==e&&(o.shadow.mapSize.set(e,e),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null),o.shadow.needsUpdate=!0,S=-1)}function E(e,t,n){let r=ne.degToRad(t),i=ne.degToRad(n);return e.copy(g).multiplyScalar(Math.cos(r)*Math.cos(i)).addScaledVector(h,Math.sin(r)*Math.cos(i)),e.y=Math.sin(i),e.normalize()}function D(){Wn(o.color,r.key.color),o.intensity=r.key.intensity,Wn(s.color,r.fill.color),s.intensity=r.fill.intensity,Wn(a.color,r.hemi.sky),Wn(a.groundColor,r.hemi.ground),a.intensity=r.hemi.intensity,Wn(c.color,r.lantern.color),c.intensity=r.lantern.intensity,c.distance=r.lantern.distance,c.decay=r.lantern.decay,o.shadow.normalBias=r.shadow.normalBias,o.shadow.intensity=r.shadow.intensity}return{key:o,fill:s,hemi:a,lantern:c,update(e,t,i){D();let a=r.shadow,d=t.position,f=18,C=.8,T=.27,O=16/9,k=n?n.heightAt(d.x,d.z):0;if(_.set(d.x,k,d.z),h.set(1,0,0),g.set(0,0,1),i){i.updateMatrixWorld();let e=i.matrixWorld.elements;if(h.set(e[0],0,e[2]),m.set(e[4],0,e[6]),p.set(-e[8],-e[9],-e[10]),C=Math.min(1,Math.max(.2,-p.y)),g.set(-(p.x+m.x),0,-(p.z+m.z)),r.cameraRelative||(h.set(1,0,0),g.set(0,0,1)),g.lengthSq()<1e-8&&g.set(0,0,1),g.normalize(),h.lengthSq()<1e-8&&h.set(1,0,0),h.normalize(),b.setFromMatrixPosition(i.matrixWorld),p.y<-.05){let e=Math.min(200,(b.y-k)/-p.y);_.copy(b).addScaledVector(p,e),_.y=k,f=e}else f=b.distanceTo(_);i.isPerspectiveCamera&&(T=Math.tan(ne.degToRad(i.fov)/2),O=i.aspect)}E(l,r.key.azimuthDeg,r.key.elevationDeg),E(u,r.fill.azimuthDeg,r.fill.elevationDeg);let A=f*T*O,ee=f*T/C,te=Math.max(A,ee)*a.fit+a.pad;te=Math.min(a.maxExtent,Math.max(a.minExtent,Math.ceil(te*2)/2));let re=o.shadow.mapSize.x,ie=o.shadow.camera;(te!==S||ie.far!==a.far||ie.near!==a.near)&&(S=te,ie.left=-S,ie.right=S,ie.top=S,ie.bottom=-S,ie.near=a.near,ie.far=a.far,ie.updateProjectionMatrix());let ae=2*S/re;v.crossVectors(x,l).normalize(),y.crossVectors(l,v).normalize();let oe=Math.round(_.dot(v)/ae)*ae,j=Math.round(_.dot(y)/ae)*ae;o.target.position.set(0,0,0).addScaledVector(v,oe).addScaledVector(y,j).addScaledVector(l,_.dot(l)),o.position.copy(o.target.position).addScaledVector(l,a.distance),o.target.updateMatrixWorld(),o.updateMatrixWorld(),s.target.position.copy(_),s.position.copy(_).addScaledVector(u,30),s.target.updateMatrixWorld(),o.shadow.radius=hr.pcss?2*S:1,o.shadow.bias=hr.pcss?a.lightSize:-4e-4;{let e=r.cutout||{},t=e.enabled===!1||!i?0:1;if(t){b.setFromMatrixPosition(i.matrixWorld);let e=b.distanceTo(d);t=Math.min(1,Math.max(0,(e-2.5)/1.5))*Math.min(1,Math.max(0,(.985-C)/.03))}Qn.uPaperHero.value.set(d.x,d.y+(e.chest??.3),d.z,e.radius??.45),Qn.uPaperHero2.value.x=d.y,Qn.uPaperHero2.value.y=t*(e.strength??1)*w}let M=t.group&&t.group.getObjectByName(`lantern`);M?(M.getWorldPosition(b),c.position.set(b.x,b.y+r.lantern.lift,b.z)):c.position.set(d.x,d.y+r.lantern.height+r.lantern.lift,d.z)},setCutout(e=1){w=Math.min(1,Math.max(0,e))},setViewport(e,t){n&&(C=Math.max(e,t),T())},setQuality(e){i=Te(e),o.castShadow=i.shadows,T(),S=-1},dispose(){e.remove(a,o,o.target,s,s.target,c),o.shadow.map&&o.shadow.map.dispose()}}}var kr=[`heartland`,`desert`,`snow`,`blossom`,`pinewood`],Ar={heartland:0,desert:1,snow:2,blossom:3,pinewood:4};function jr(e,t,n,r){let i=(Math.imul(t|0,2654435761)^Math.imul(n|0,2246822507)^Math.imul((e|0)+r*1663821227,3266489909))>>>0;return i^=i>>>15,i=Math.imul(i,739982445)>>>0,i^=i>>>12,i=Math.imul(i,695872825)>>>0,i^=i>>>15,(i>>>0)/4294967296}function Mr(e,t,n){if(t===0&&n===0)return 0;if(n===0&&t===1)return 1;if(n===0&&t===-1)return 2;if(t===0&&n===1)return 3;if(t===0&&n===-1)return 4;let r=jr(e,t,n,3);return r<.3?0:1+Math.min(3,Math.floor((r-.3)/.7*4))}function Nr(e,t,n,r){let i=Math.floor(t),a=Math.floor(n),o=t-i,s=n-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=jr(e,i,a,r),d=jr(e,i+1,a,r),f=jr(e,i,a+1,r),p=jr(e,i+1,a+1,r);return u+(d-u)*c+(f-u)*l+(u-d-f+p)*c*l}var Pr=new Float64Array(kr.length);function Fr(e,t,n){let r=t+(Nr(e,t/5.5,n/5.5,11)-.5)*3.2,i=n+(Nr(e,t/5.5,n/5.5,12)-.5)*3.2,a=Math.round(r/11),o=Math.round(i/11);for(let e=0;e<Pr.length;e++)Pr[e]=1e9;for(let t=o-2;t<=o+2;t++)for(let n=a-2;n<=a+2;n++){let a=n===0&&t===0,o=(n+(a?0:(jr(e,n,t,1)-.5)*.7))*11,s=(t+(a?0:(jr(e,n,t,2)-.5)*.7))*11,c=Math.sqrt((r-o)*(r-o)+(i-s)*(i-s)),l=Mr(e,n,t);c<Pr[l]&&(Pr[l]=c)}}function Ir(e,t,n){Fr(e,t,n);let r=0;for(let e=1;e<Pr.length;e++)Pr[e]<Pr[r]&&(r=e);return r}function Lr(e,t,n){return kr[Ir(e,t,n)]}function Rr(e,t,n,r,i=1.6){Fr(e,t,n);let a=1e9;for(let e=0;e<Pr.length;e++)Pr[e]<a&&(a=Pr[e]);let o=0;for(let e=0;e<Pr.length;e++){let t=Math.exp(-(Pr[e]-a)/i);r[e]=t,o+=t}for(let e=0;e<Pr.length;e++)r[e]/=o;return r}var zr=kr.length,Br={enabled:!0,shoreBlur:.1,ripple:.95,reflection:.9,caustic:.07,floaters:1,flow:.17,streak:.55,mirror:{enabled:!0,scale:.5,maxWidth:1024,strength:.95,gain:.88,tint:.6,distort:.017,ice:.34,band:.22,clip:.03,night:.62,include:[`world`,`traveller-root`,`life`,`life_animals`],exclude:[`life_soft`],traveller:`traveller-root`,travellerReach:1,travellerMeshes:5,travellerInstead:[`life`],minQuality:`med`},palette:{heartland:[`#6fc4b0`,`#1f8f8a`,`#f6e6bc`,`#dc9440`],desert:[`#74c4ac`,`#1f8a80`,`#f7e3b6`,`#c9c06a`],snow:[`#b7c8de`,`#8fa6c6`,`#f8f9fc`,`#f6f8fc`],blossom:[`#72c2ae`,`#218a82`,`#f6e4cc`,`#f4a3b3`],pinewood:[`#58988a`,`#1f5f5c`,`#cfc49c`,`#c7933d`]}},Vr={enabled:!0,soften:2.3,wobble:.011,mottle:.085,clumps:.7,seam:.45,path:1,wobbleSlow:.016,flatten:.94,groundColor:`#b4aa77`,pathColor:`#eed3a8`,contact:.13,pathWorn:.17};function Hr(){return{...Br,...W.book&&W.book.water||{}}}function Ur(){return{...Vr,...W.book&&W.book.groundPrint||{}}}function Wr(e){let t=vn[e];if(!t||!t.tags||!t.tags.includes(`water`))return{kind:0,disc:null};let n=W.world||{},r=n.ponds&&n.ponds[e];if(e===`frozen_pond`)return{kind:6,disc:r||[0,0,n.pondRadius||.62]};if(r)return{kind:1,disc:r};if(e===`pond`)return{kind:1,disc:[0,0,n.pondRadius||.62]};let i=t.sockets||{},a=e=>i[e]===`river`;return[`n`,`e`,`s`,`w`].filter(a).length===1?{kind:5,disc:null}:a(`n`)&&a(`s`)?{kind:2,disc:null}:a(`e`)&&a(`w`)?{kind:4,disc:null}:a(`n`)&&a(`e`)?{kind:3,disc:null}:{kind:2,disc:null}}function Gr(){let e=Hr(),t=Ur(),n=[],r=new d;for(let t=0;t<zr;t++){let i=e.palette&&e.palette[kr[t]]||Br.palette[kr[t]]||Br.palette.heartland;for(let e=0;e<4;e++)r.set(i[e]),n.push(new f(r.r,r.g,r.b))}let i=e.enabled===!1?0:1,a=t.enabled===!1?0:1;return{uWat:{value:new _(0,e.ripple*i,e.reflection,e.floaters)},uWat2:{value:new _(e.flow,e.caustic,e.streak,i)},uGnd:{value:new _(t.mottle*a,t.clumps*a,a?t.seam:1,t.path*a)},uWatPal:{value:n}}}var Kr=`
uniform sampler2D t;
uniform vec4 uWk;   // x: 1 = water tile base print (2 = ice: disc only), yz: pond disc centre (uv), w: pond disc radius (uv, 0 = none)
uniform float uR;   // blur radius (uv)
varying vec2 vUv;
float wmask(vec2 uv) {
  uv = clamp(uv, 0.0, 1.0);
  vec3 c = texture2D(t, uv).rgb;
  float m = smoothstep(0.035, 0.085, min(c.g, c.b) - c.r);
  if (uWk.x > 1.5) return 1.0 - smoothstep(uWk.w * 0.93, uWk.w, distance(uv, uWk.yz));   // ice: the pale print fails the teal test
  if (uWk.w > 0.0) m = max(m, 1.0 - smoothstep(uWk.w * 0.78, uWk.w * 0.9, distance(uv, uWk.yz)));
  return m;
}
void main() {
  vec4 c = texture2D(t, vUv);
  float a = 0.0;
  if (uWk.x > 0.5) {
    float s = 0.0; float ws = 0.0;
    for (int j = -6; j <= 6; j++) {
      for (int i = -6; i <= 6; i++) {
        vec2 o = vec2(float(i), float(j)) / 6.0;
        float w = max(0.0, 1.0 - dot(o, o));
        s += w * wmask(vUv + o * uR); ws += w;
      }
    }
    a = s / ws;
  }
  gl_FragColor = vec4(c.rgb, a);
}`;function qr(){return`
uniform vec4 uWat;    // x: time (s), y: ripple opacity, z: reflection, w: floaters
uniform vec4 uWat2;   // x: flow speed, y: caustic, z: night streak, w: enabled
uniform vec4 uGnd;    // x: mottle, y: clumps, z: seam factor, w: path treatment
uniform vec3 uWatPal[${zr*4}];
float gWatGlow;
float gPathM;              // round 3: road mask of the ground print (book.js biome path tones use it)
uniform sampler2D uReflTex;   // planar mirror pass (rgb = lit colour, a = coverage)
uniform vec4 uRefl;           // x: strength (0 = pass off), y: distort (uv at w = 1), z: tint, w: gain
uniform vec4 uRefl2;          // x: ice strength, y: band factor, z: night gain, w: blur step (uv)
varying vec4 vReflP;
vec4 gWatRefl;                // xy: ripple displacement (unit waves), z: mirror weight, w: ice
vec3 gWatCol;
float gWatNight = 0.0;
#define WKF(n) (0.02454369 * float(n))   /* multiples of 2 pi / 256: the world position wraps every 256 units */
float wHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
// value noise, f = lattice cells per world unit (256 f must be an integer)
float wNoise(vec2 x, float f) {
  vec2 q = x * f; vec2 i = floor(q); vec2 u = q - i; u = u * u * (3.0 - 2.0 * u); float P = 256.0 * f;
  return mix(mix(wHash(mod(i, P)), wHash(mod(i + vec2(1.0, 0.0), P)), u.x), mix(wHash(mod(i + vec2(0.0, 1.0), P)), wHash(mod(i + vec2(1.0, 1.0), P)), u.x), u.y);
}
// lens-shaped cut dash: c = centred position, L = half length, th = half thickness at the middle
float wLens(vec2 c, float L, float th, float aa) {
  float d = c.x / L; float k = max(1.0 - d * d, 0.0);
  return (1.0 - smoothstep(th * k - aa, th * k + aa, abs(c.y))) * smoothstep(0.0, 0.3, k);
}
// river dashes in the flow frame (s along, c across): a brick pattern, periodic per tile, mirror-symmetric
float wRiverDash(vec2 sc, int ph, float aa, float sg) {
  const float PER = 0.5; const float RH = 0.105;
  float r; float cy;
  if (ph == 0) { r = floor(sc.y / RH + 0.5); cy = sc.y - r * RH; r = abs(r); }
  else { r = floor(abs(sc.y) / RH); cy = abs(sc.y) - (r + 0.5) * RH; }
  float sx = sc.x + 0.5 * PER * mod(r, 2.0);
  float cx = (fract(sx / PER) - 0.5) * PER;
  // round 3: some dashes drop out and their length varies (4 cells = one tile, so the pattern still tiles)
  float dh = wHash(vec2(mod(floor(sx / PER), 4.0) + 0.5, r + 7.0 * float(ph)));
  float L = 0.11 + 0.1 * fract(dh * 7.1);
  return step(0.4, dh) * wLens(vec2(cx, cy), L, 0.0115 * (1.0 + 0.62 * sg * cx / L), aa);   // round 3: thicker head downstream, thin tail
}
// lily pad: disc with a notch, pale cut rim and radial veins. returns (coverage, ink 0..1 for rim / veins)
vec2 wPad(vec2 c, float r, float turn, float aa) {
  float len = length(c);
  float ang = atan(c.y, c.x) + turn;
  float notch = smoothstep(0.26, 0.34, abs(mod(ang, 6.2832) - 3.1416));
  float cov = (1.0 - smoothstep(r - aa, r + aa, len)) * max(notch, 1.0 - smoothstep(r * 0.12, r * 0.3, len));
  float rim = smoothstep(r - 0.009 - aa, r - 0.009 + aa, len);
  float vein = (1.0 - smoothstep(0.1, 0.22, abs(sin(ang * 3.5)))) * smoothstep(r * 0.2, r * 0.45, len) * 0.45;
  return vec2(cov, max(rim, vein));
}
`}function Jr(e){let t=Ur(),n=t.enabled!==!1,r=(2**t.soften/512).toFixed(6),i=e=>{let t=new d(e);return[t.r,t.g,t.b]},a=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,o=i(t.groundColor||Vr.groundColor),s=i(t.pathColor||Vr.pathColor),c=(e,t=4)=>(+e).toFixed(t);return`
  vec2 wq = p + uWorld0;
  float wpx = max(fwidth(p.x), fwidth(p.y));
  float waW = fwidth(base4.a);
  float isProp = smoothstep(0.03, 0.12, distance(base4.rgb, flat_));
  vec3 base = base4.rgb;
  gPathM = pathMask(base4.rgb) * float((gb >> 5) & 1);
  ${n?`{
    const vec3 GC = ${a(o)}; const vec3 PC = ${a(s)};
    const vec2 CG0 = vec2(1.02, 0.535); const vec2 CKD = vec2(0.212, 0.11); const float CKD2 = 0.05704;   // chroma (r/g, b/g) of the baked ground, and the step to the baked road
    // soft, wobbling read of the print: a fine hand-cut wobble + a slow one (gentle width variation of roads / beds)
    vec2 hd0 = 0.5 - abs(f - 0.5);
    float ew = smoothstep(0.0, 0.14, min(hd0.x, hd0.y));
    vec2 wv = ((vec2(wNoise(wq, 4.0), wNoise(wq + 31.7, 4.0)) - 0.5) * ${c(t.wobble*2)} + (vec2(wNoise(wq + 7.7, 1.0), wNoise(wq + 61.3, 1.0)) - 0.5) * ${c(t.wobbleSlow*2)}) * ew;
    float gfp = max(max(length(dx), length(dy)), 1e-6);
    vec3 gcol = textureGrad(uAtlas, vec3(uv + wv, layer), dx * max(1.0, ${r} / gfp), dy * max(1.0, ${r} / gfp)).rgb;
    vec2 dS = gcol.rb / max(gcol.g, 1e-3) - CG0;
    float tS = dot(dS, CKD) / CKD2;                              // 0 = ground, about 0.55 = printed margin, 1 = road
    float perpS = length(dS - CKD * clamp(tS, -0.15, 1.15));
    float lumOk = smoothstep(0.14, 0.22, gcol.g);
    float isG = (1.0 - smoothstep(0.12, 0.17, perpS)) * (1.0 - smoothstep(0.22, 0.4, tS)) * lumOk;   // open ground and its printed tone patches
    // ---- road: one continuous hand-cut ribbon ----
    float pbit = float((gb >> 5) & 1) * step(0.001, uGnd.w);
    // round 3 (resumed): tiles without a road print kraft "bare earth" patches in the road tone (yards, under benches,
    // round clearings): they read as pale stain blobs, so they join the ground field too (a faint lighter trace stays)
    float bare = (1.0 - smoothstep(0.07, 0.12, perpS)) * smoothstep(0.22, 0.4, tS) * lumOk * (1.0 - pbit) * step(0.001, uGnd.w);
    isG = max(isG, bare * 0.9);
    // desert / snow models are printed in their own ground tone (and carry the same per-tile value gradient): there the
    // reference chroma is the tile's own mean (top mip of its print). Shared models in those biomes keep the test above.
    int cBio = (gb >> 2) & 7;
    if (cBio == 1 || cBio == 2) {
      vec3 tm = textureGrad(uAtlas, vec3(0.5, 0.5, layer), vec2(1.0, 0.0), vec2(0.0, 1.0)).rgb;
      vec2 tc = tm.rb / max(tm.g, 1e-3);
      float own = smoothstep(0.06, 0.12, length(tc - CG0));
      float isO = (1.0 - smoothstep(0.035, 0.07, length(gcol.rb / max(gcol.g, 1e-3) - tc))) * lumOk * (cBio == 2 ? 0.75 : 1.0);
      isG = mix(isG, isO, own);
    }
    float pmS = 0.0; float fringe = 0.0; float worn = 0.0; float halo = 0.0; float onLine = 0.0;
    if (pbit > 0.5) {
      onLine = (1.0 - smoothstep(0.045, 0.085, perpS)) * lumOk * pbit;
      float kS = clamp(tS, 0.0, 1.0) * onLine;
      // a very soft read (1/16 tile): how deep inside the ribbon this point is
      float gw = max(1.0, 0.0625 / gfp);
      vec3 cW = textureGrad(uAtlas, vec3(uv + wv, layer), dx * gw, dy * gw).rgb;
      float kW = clamp(dot(cW.rb / max(cW.g, 1e-3) - CG0, CKD) / CKD2, 0.0, 1.0);
      float n1 = wNoise(wq + 3.3, 1.5); float n2 = wNoise(wq + 9.1, 6.0); float n3 = wNoise(wq + 2.2, 24.0);
      float ef = mix(kS, kW, 0.45) + (n1 - 0.5) * 0.2 + (n2 - 0.5) * 0.15;
      pmS = smoothstep(0.47, 0.69, ef + (n3 - 0.5) * 0.26) * onLine;   // grainy feathered cut
      halo = smoothstep(0.4, 0.62, ef) * (1.0 - pmS);
      fringe = smoothstep(0.24, 0.5, ef) * (1.0 - smoothstep(0.6, 0.82, ef));
      worn = smoothstep(0.6, 0.92, kW) * pmS;
      gPathM = pmS;
    }
    float open = 1.0 - pmS;
    // ---- one continuous field: tone patches, per-tile tone steps and the road print outside the cut go back to the ground colour ----
    // (the darkest cores of the baked value gradient sit under the props of a tile: a little of them stays as a contact patch)
    float contact = (1.0 - smoothstep(0.29, 0.42, gcol.g)) * isG;
    gcol = mix(gcol, GC, mix(isG * ${c(t.flatten)}, 1.0, onLine) * open);
    gcol *= 1.0 - ${c(t.contact)} * contact * open * vec3(0.9, 1.0, 1.15);
    // large-scale paper mottling (three sizes, 0.5 to 4 traveller heights), a little warmer / greener by patch
    float m1 = wNoise(wq, 1.0) - 0.5; float m2 = wNoise(wq + 17.3, 2.5) - 0.5; float m3 = wNoise(wq + 4.4, 0.5) - 0.5;
    float mot = (m3 * 0.5 + m1 * 0.5 + m2 * 0.3) * 2.0;
    gcol *= 1.0 + uGnd.x * mot * (0.45 + 0.55 * open);
    gcol *= vec3(1.0) + uGnd.x * 0.6 * (m2 + m3) * vec3(0.9, 0.05, -1.1) * open;
    if (pbit > 0.5) {
      // warm cream-beige, fine grit, soft tonal patches, a slightly darker worn centre line
      vec3 pcol = PC * (1.0 + 0.09 * (wHash(floor(mod(wq, 256.0) * 96.0)) - 0.5)) * (1.0 + 0.5 * uGnd.x * mot);
      pcol *= 1.0 - ${c(t.pathWorn)} * worn * (0.5 + wNoise(wq + 12.0, 3.0)) * vec3(0.9, 1.0, 1.15);
      gcol = mix(gcol, mix(gcol, PC, 0.12), halo * uGnd.w);
      gcol = mix(gcol, pcol, pmS * uGnd.w);
      gcol *= 1.0 - 0.07 * fringe * open * uGnd.w * vec3(1.0, 0.8, 1.1);        // darker, greener fringe outside the cut
      // small pebbles biting into the margin
      vec2 pg = wq * 11.0; vec2 pid = mod(floor(pg), 2816.0); float phh = wHash(pid + 13.7);
      vec2 pc = (fract(pg) - 0.5) / 11.0 - (vec2(wHash(pid + 4.1), wHash(pid + 19.3)) - 0.5) * 0.045;
      float pr_ = 0.015 + 0.016 * fract(phh * 9.7);
      float pl = length(pc * vec2(1.0, 1.45));
      float peb = (1.0 - smoothstep(pr_ - wpx, pr_ + wpx, pl)) * step(phh, 0.5 * fringe + 0.02 * pmS) * uGnd.w;
      vec3 pebC = mix(vec3(0.5, 0.4, 0.29), vec3(0.93, 0.8, 0.62), smoothstep(pr_ * 0.5, -pr_ * 0.4, pc.y + pc.x * 0.4));
      gcol = mix(gcol, pebC * mix(1.0, 0.8, smoothstep(pr_ * 0.75, pr_, pl)), peb);
    }
    // printed grass ticks and flower dots, in drifts, on open ground and biting into the road margin
    float grassy = max(isG * open, fringe * 0.85) * (1.0 - smoothstep(0.02, 0.2, base4.a));
    if (grassy * uGnd.y > 0.01) {
      vec2 cg = wq * 5.0; vec2 cid = mod(floor(cg), 1280.0);
      float ch = wHash(cid + 3.1); float ch2 = wHash(cid + 57.7);
      float clus = smoothstep(0.52, 0.7, wNoise(wq + 5.1, 0.75));
      float fdr = smoothstep(0.56, 0.72, wNoise(wq + 88.8, 0.75));
      // fixer (round 3): ~70 % fewer ticks, free position / size / lean / ink per tick, so they stop reading as a grid
      float tks = 0.72 + 0.56 * fract(ch * 17.3);
      vec2 cc = ((fract(cg) - 0.5) * 0.2 - (vec2(ch2, fract(ch2 * 13.7)) - 0.5) * 0.11) / tks;
      cc.x += (fract(ch2 * 29.1) - 0.5) * 0.7 * (0.04 - cc.y);
      float hh = 0.04 - cc.y;                       // height above the tuft foot (north = up the page)
      float wd = 0.009 * (1.0 - hh / 0.095) + 0.0015;
      float inh = step(0.0, hh) * step(hh, 0.095);
      float bl = max(max(1.0 - smoothstep(wd, wd + wpx, abs(cc.x + 0.5 * hh)), 1.0 - smoothstep(wd, wd + wpx, abs(cc.x - 0.06 * hh))), 1.0 - smoothstep(wd, wd + wpx, abs(cc.x - 0.55 * hh))) * inh;
      float present = step(ch, 0.01 + 0.19 * clus + 0.24 * fringe) * grassy * uGnd.y;
      gcol = mix(gcol, gcol * vec3(0.5, 0.7, 0.4), bl * present * (0.45 + 0.55 * fract(ch * 41.3)));
      // one small five-petal flower in some cells of a flower drift (free position in the cell: no dot grid)
      vec2 fq = (fract(cg) - 0.5) * 0.2 - (vec2(fract(ch * 91.7), fract(ch2 * 47.3)) - 0.5) * 0.13;
      float fr0 = 0.014 + 0.006 * fract(ch * 53.0);
      float fl5 = length(fq) / (0.78 + 0.22 * cos(atan(fq.y, fq.x) * 5.0 + ch * 6.0));
      float dot_ = (1.0 - smoothstep(fr0, fr0 + wpx, fl5)) * step(fract(ch * 31.0), 0.012 + 0.36 * fdr) * isG * open * grassy * uGnd.y;
      float fkind = step(0.5, wNoise(wq + 55.5, 0.5) + 0.3 * (fract(ch * 77.0) - 0.5));   // one colour leads per drift
      vec3 fcol = mix(mix(vec3(0.95, 0.88, 0.7), vec3(0.9, 0.42, 0.16), fkind), mix(vec3(0.9, 0.5, 0.14), vec3(0.45, 0.2, 0.08), fkind), 1.0 - smoothstep(fr0 * 0.3, fr0 * 0.3 + wpx, length(fq)));
      gcol = mix(gcol, fcol, dot_ * 0.85);
    }
    base = gcol;
  }`:``}
`}var Yr=`
if (gWatGlow > 0.0 && uPaperPoolCol.w > 0.0) {
  float nk = clamp(uPaperPoolCol.r * 1.2, 0.0, 1.0);   // lamp pools fade in with the night
  gWatNight = nk;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.52, 0.7), gWatGlow * nk);   // deep blue night water
  float wg = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 pp = uPaperPool[i];
    vec2 dl = vPaperW.xz - pp.xz;
    float sx = dl.x + 0.035 * sin(dl.y * 38.0 - uWat.x * 2.0);
    wg += pp.w * exp(-sx * sx / 0.007) * smoothstep(0.05, 0.3, dl.y) * (1.0 - smoothstep(0.6, 2.1, dl.y)) * (0.55 + 0.45 * sin(dl.y * 64.0 + uWat.x * 1.7));
  }
  totalEmissiveRadiance += gWatGlow * wg * uWat2.z * uPaperPoolCol.rgb;
}`,Xr=`
if (uRefl.x > 0.0 && gWatRefl.z > 0.003) {
  float rwi = 1.0 / max(vReflP.w, 1e-3);
  vec2 ruv = vReflP.xy * rwi + gWatRefl.xy * uRefl.y * rwi;
  vec4 rc = texture2D(uReflTex, ruv);
  if (gWatRefl.w > 0.5) {
    // ice: a faint, blurry image (9 taps)
    vec2 bs = vec2(uRefl2.w, uRefl2.w * 1.7);
    rc = rc * 0.2 + 0.1 * (texture2D(uReflTex, ruv + bs * vec2(1.0, 0.4)) + texture2D(uReflTex, ruv + bs * vec2(-1.0, -0.4)) + texture2D(uReflTex, ruv + bs * vec2(-0.4, 1.0)) + texture2D(uReflTex, ruv + bs * vec2(0.4, -1.0))
       + texture2D(uReflTex, ruv + bs * vec2(2.0, -0.6)) + texture2D(uReflTex, ruv + bs * vec2(-2.0, 0.6)) + texture2D(uReflTex, ruv + bs * vec2(0.6, 2.0)) + texture2D(uReflTex, ruv + bs * vec2(-0.6, -2.0)));
  }
  vec2 re = smoothstep(vec2(0.0), vec2(0.03), ruv) * (1.0 - smoothstep(vec2(0.97), vec2(1.0), ruv));
  float rcov = clamp(rc.a, 0.0, 1.0) * gWatRefl.z * re.x * re.y;
  float rk = rcov * mix(uRefl.x, uRefl2.x, gWatRefl.w);
  vec3 rcol = rc.rgb / max(rc.a, 0.05);
  float rmx = max(gWatCol.r, max(gWatCol.g, gWatCol.b));
  vec3 rtint = mix(vec3(1.0), gWatCol / max(rmx, 0.05), uRefl.z);
  // bright pixels (lit panes, lantern points) stay bright: they are light sources, not paper
  float rhot = smoothstep(0.9, 2.2, max(rcol.r, max(rcol.g, rcol.b)));
  rcol *= mix(rtint * uRefl.w * mix(vec3(1.0), vec3(0.55, 0.66, 0.82), gWatNight), vec3(uRefl2.z), rhot);   // night: paper sinks into the blue, lights do not
  rk = max(rk, rhot * rcov * mix(1.0, min(1.0, uRefl2.x * 1.5), gWatRefl.w));
  diffuseColor.rgb *= 1.0 - rk;
  totalEmissiveRadiance += rk * rcol;
  if (gWatNight > 0.05 && gWatRefl.w < 0.5) {
    // round 3 (page): at night lit panes and lamps in the mirror pull out into warm broken streaks toward the viewer
    // (4 taps up the mirror image, water pixels only, night only)
    float sk = 0.0;
    for (int i = 1; i <= 4; i++) {
      vec2 su = ruv + vec2(0.0025 * sin(gl_FragCoord.y * 0.21 + uWat.x * 2.0 + float(i)), 0.011 * float(i));
      vec4 s4 = texture2D(uReflTex, su);
      vec3 sc4 = s4.rgb / max(s4.a, 0.05);
      sk += smoothstep(0.95, 2.2, max(sc4.r, max(sc4.g, sc4.b))) * clamp(s4.a, 0.0, 1.0) * (1.0 - 0.2 * float(i));
    }
    float brk = 0.45 + 0.55 * smoothstep(-0.3, 0.6, sin(gl_FragCoord.y * 0.75 + uWat.x * 1.7 + 3.0 * sin(gl_FragCoord.x * 0.05)));
    totalEmissiveRadiance += gWatRefl.z * gWatNight * sk * brk * 0.42 * vec3(1.0, 0.72, 0.38);
  }
}`,Zr=new ie(new Uint8Array([0,0,0,0]),1,1);Zr.needsUpdate=!0;var Qr={uniforms:{uReflTex:{value:Zr},uReflMat:{value:new i},uRefl:{value:new _(0,0,0,1)},uRefl2:{value:new _(.3,1,1,.004)}},cells:new Float32Array(512),count:0,active:!1,calls:0,target:null},Q={cam:null,frustum:new me,pv:new i,sphere:new $e(new f,1.5),camPos:new f,rot:new i,look:new f,up:new f,plane:new se,clip:new _,q:new _,clear:new d,hidden:[],frames:0,travList:[],travN:-1,bias:new i().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)},$r={low:0,med:1,high:2};function ei(e,n,r,i,a,o=`high`){let s=Hr(),c={...Br.mirror,...s.mirror||{}},l=Qr.uniforms;if(Qr.active=!1,Qr.calls=0,l.uRefl.value.x=0,Q.frames++,s.enabled===!1||c.enabled===!1||Qr.count===0||Q.frames<3||($r[o]??2)<($r[c.minQuality]??1)||!r.isPerspectiveCamera||(r.updateMatrixWorld(),Q.camPos.setFromMatrixPosition(r.matrixWorld),Q.camPos.y<=c.clip+.05))return;Q.pv.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Q.frustum.setFromProjectionMatrix(Q.pv);let u=!1;for(let e=0;e<Qr.count&&!u;e++)Q.sphere.center.set(Qr.cells[e*2],0,Qr.cells[e*2+1]),u=Q.frustum.intersectsSphere(Q.sphere);if(!u)return;let d=Math.max(2,Math.min(c.maxWidth,Math.round(i*c.scale))),f=Math.max(2,Math.round(d*a/Math.max(1,i))),p=Qr.target;if(p)(p.width!==d||p.height!==f)&&p.setSize(d,f);else{let n=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`);p=Qr.target=new t(d,f,{type:n?je:y,depthBuffer:!0,samples:0}),p.texture.minFilter=p.texture.magFilter=Ke,p.texture.generateMipmaps=!1,p.texture.name=`water-mirror`}let h=Q.cam||=new m;Q.rot.extractRotation(r.matrixWorld),Q.look.set(0,0,-1).applyMatrix4(Q.rot).add(Q.camPos),Q.look.y=-Q.look.y,h.position.set(Q.camPos.x,-Q.camPos.y,Q.camPos.z),Q.up.set(0,1,0).applyMatrix4(Q.rot),Q.up.y=-Q.up.y,h.up.copy(Q.up),h.lookAt(Q.look),h.near=r.near,h.far=r.far,h.updateMatrixWorld(),h.matrixWorldInverse.copy(h.matrixWorld).invert(),h.projectionMatrix.copy(r.projectionMatrix),h.projectionMatrix.elements[8]*=-1,h.projectionMatrix.elements[12]*=-1,l.uReflMat.value.copy(Q.bias).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse),Q.plane.set(Q.up.set(0,1,0),-c.clip).applyMatrix4(h.matrixWorldInverse);let g=Q.clip.set(Q.plane.normal.x,Q.plane.normal.y,Q.plane.normal.z,Q.plane.constant),_=h.projectionMatrix.elements,v=Q.q;v.x=(Math.sign(g.x)+_[8])/_[0],v.y=(Math.sign(g.y)+_[9])/_[5],v.z=-1,v.w=(1+_[10])/_[14],g.multiplyScalar(2/g.dot(v)),_[2]=g.x,_[6]=g.y,_[10]=g.z+1,_[14]=g.w,h.projectionMatrixInverse.copy(h.projectionMatrix).invert();let b=Q.hidden;b.length=0;let x=!1,S=null;for(let e of n.children)e.name===c.traveller&&(S=e);if(S){let e=z/2+c.travellerReach;for(let t=0;t<Qr.count&&!x;t++)x=Math.max(Math.abs(Qr.cells[t*2]-S.position.x),Math.abs(Qr.cells[t*2+1]-S.position.z))<e}for(let e of n.children)if(!e.isLight&&e.visible){if(!c.include.includes(e.name)||e===S&&!x||x&&c.travellerInstead.includes(e.name))(e.isMesh||e.isGroup||e.isPoints||e.isLine||e.children.length)&&(e.visible=!1,b.push(e));else for(let t of e.children)t.visible&&c.exclude.includes(t.name)&&(t.visible=!1,b.push(t))}if(S&&x){let e=Q.travList,t=0;S.traverse(e=>{e.isMesh&&t++}),Q.travN!==t&&(Q.travN=t,e.length=0,S.traverse(t=>{t.isMesh&&t.geometry&&(t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),e.push({mesh:t,r:t.geometry.boundingSphere.radius*t.getWorldScale(Q.look).length()}))}),e.sort((e,t)=>t.r-e.r));for(let t=c.travellerMeshes;t<e.length;t++){let n=e[t].mesh;n.visible&&(n.visible=!1,b.push(n))}}let C=e.getRenderTarget(),w=n.background,T=e.shadowMap.autoUpdate,E=e.shadowMap.needsUpdate,D=e.autoClear;e.getClearColor(Q.clear);let O=e.getClearAlpha(),k=e.info.render.calls;n.background=null,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1,e.autoClear=!0,e.setClearColor(0,0),e.setRenderTarget(p);try{e.render(n,h)}finally{e.setRenderTarget(C),e.setClearColor(Q.clear,O),e.autoClear=D,e.shadowMap.autoUpdate=T,e.shadowMap.needsUpdate=E,n.background=w;for(let e of b)e.visible=!0;b.length=0}Qr.active=!0,Qr.calls=e.info.render.calls-k,l.uReflTex.value=p.texture,l.uRefl.value.set(c.strength,c.distort*.5*r.projectionMatrix.elements[0],c.tint,c.gain),l.uRefl2.value.set(c.ice,c.band,c.night,3/d)}function ti(e){let t=(z/2).toFixed(3);return`
  gWatGlow = 0.0; gWatRefl = vec4(0.0); gWatCol = vec3(0.0);
  {
    int mi = int(layer * 0.5 + 0.25);
    int wk = 0; vec3 wd = vec3(0.0, 0.0, 1.0);
    ${e.map(e=>`if (mi == ${e.index}) { wk = ${e.kind}; wd = vec3(${e.disc?[e.disc[0]/(z/2),e.disc[1]/(z/2),e.disc[2]/(z/2)].map(e=>e.toFixed(4)).join(`, `):`0.0, 0.0, 1.0`}); }`).join(` else `)}
    if (wk > 0 && uWat2.w > 0.5) {
      float T = uWat.x;
      // round 3: the bank line wanders (noise-warped mask): uneven width, small inlets and spits
      float wa0 = base4.a;
      float wwin = smoothstep(0.03, 0.3, wa0) * (1.0 - smoothstep(0.75, 0.98, wa0)) * (wk == 6 ? 0.45 : 1.0);
      float wa = clamp(wa0 + wwin * ((wNoise(wq + 1.9, 2.0) - 0.5) * 0.22 + (wNoise(wq + 6.3, 7.0) - 0.5) * 0.09
        + 0.17 * smoothstep(0.68, 0.9, wNoise(wq + 40.0, 1.25)) - 0.12 * smoothstep(0.7, 0.9, wNoise(wq + 70.0, 1.25))), 0.0, 1.0);
      float aw = clamp(waW * 0.75, 0.008, 0.12);
      float wm = smoothstep(0.5 - aw, 0.5 + aw, wa);
      #define WPAL(o) (w0 * uWatPal[b0 * 4 + o] + w1 * uWatPal[b1 * 4 + o] + w2 * uWatPal[b2 * 4 + o] + w3 * uWatPal[b3 * 4 + o])
      vec3 cSh = WPAL(0); vec3 cDp = WPAL(1); vec3 cRim = WPAL(2); vec3 cFl = WPAL(3);
      float snowW = (b0 == 2 ? w0 : 0.0) + (b1 == 2 ? w1 : 0.0) + (b2 == 2 ? w2 : 0.0) + (b3 == 2 ? w3 : 0.0);
      float blosW = (b0 == 3 ? w0 : 0.0) + (b1 == 3 ? w1 : 0.0) + (b2 == 3 ? w2 : 0.0) + (b3 == 3 ? w3 : 0.0);
      bool pondK = wk == 1 || wk == 6;
      float ice = wk == 6 ? 1.0 : 0.0;
      // flow frame
      vec2 sc = wq; vec2 tl = vec2(0.0); float ctr; float sScale = 1.0;
      if (pondK) { ctr = 1.0 - smoothstep(0.1, 0.95, distance(l, wd.xy) / wd.z); }
      else {
        if (wk == 3) { vec2 r = l - vec2(1.0, -1.0); float rl = max(length(r), 1e-3); sc = vec2(atan(r.y, -r.x) * 1.2732395 - 1.0, rl - 1.0); tl = vec2(r.y, -r.x) / rl; sScale = 1.2732395; }
        else if (wk == 4) { sc = l; tl = vec2(1.0, 0.0); }
        else { sc = l.yx; tl = vec2(0.0, 1.0); }
        sc *= ${t};
        ctr = 1.0 - smoothstep(0.0, 0.3, abs(sc.y));
        for (int i = 0; i < 3; i++) { if (i < rot) tl = vec2(-tl.y, tl.x); }
      }
      float spd = dot(tl, vec2(0.8, 0.6)) * uWat2.x;
      // printed water: lighter at the bank, darker toward the middle, mottled like the rest of the paper
      // shortfall fixer: two STEPPED depth tones (printed bands, wobbling edge) over the soft gradient
      float dpt = clamp(smoothstep(0.55, 1.0, wa) * 0.45 + 0.7 * ctr * ctr, 0.0, 1.0);
      float dpn = dpt + 0.16 * (wNoise(wq, 3.0) - 0.5) + 0.12 * (wNoise(wq + 8.0, 1.0) - 0.5);
      float dst = 0.3 * smoothstep(0.13, 0.2, dpn) + 0.3 * smoothstep(0.38, 0.46, dpn) + 0.36 * smoothstep(0.66, 0.76, dpn);   // round 3: three soft steps
      // round 3: where the marks gather: along the bank and around whatever folds flat onto / stands in the water
      float bankB = smoothstep(0.52, 0.6, wa) * (1.0 - smoothstep(0.66, 0.88, wa));
      float gwd = max(1.0, 0.03125 / max(max(length(dx), length(dy)), 1e-6));
      float propN = smoothstep(0.02, 0.1, distance(textureGrad(uAtlas, vec3(uv, twinLayer), dx * gwd, dy * gwd).rgb, textureGrad(uAtlas, vec3(uv, layer), dx * gwd, dy * gwd).rgb));
      float clW = clamp(max(bankB * 0.75, propN), 0.0, 1.0);
      vec3 W = mix(cSh, cDp, mix(dpt, dst, 0.62 * (1.0 - ice)));
      W *= 0.94 + 0.12 * wNoise(wq, 2.5);
      // mirrored far bank: a darker, greyer band below whatever stands north of the water, its edge wobbling
      float rcol = wNoise(vec2(wq.x, 3.0), 11.0);   // column noise: the mirror reads as reed / trunk streaks of uneven length
      vec2 ro = vec2(0.03 * sin(wq.y * WKF(2200) + T * 1.3) * (1.0 - ice), -(0.11 + 0.2 * rcol)) / ${t};
      for (int i = 0; i < 3; i++) { if (i < rot) ro = vec2(ro.y, -ro.x); }
      float aN = textureGrad(uAtlas, vec3(uv + vec2(ro.x, -ro.y) * 0.5, layer), dx, dy).a;
      float refl = clamp((wa - aN) * 3.0, 0.0, 1.0) * (0.55 + 0.45 * smoothstep(0.25, 0.6, rcol)) * uWat.z * mix(1.0, 0.4, ice) * (uRefl.x > 0.0 ? uRefl2.y : 1.0);
      refl *= mix(0.7 + 0.3 * sin(wq.y * WKF(3400) + 1.5 * sin(wq.x * WKF(500) + T * 0.9)), 1.0, ice);
      W = mix(W, W * vec3(0.36, 0.5, 0.44) + vec3(0.03, 0.034, 0.004), refl);
      // mirrored props: whatever folds flat onto the water (reeds, bridge deck, rocks) stays on it as a dark broken mirror
      float prf = isProp * uWat.z * (0.72 + 0.28 * sin(wq.y * WKF(3000) + 1.5 * sin(wq.x * WKF(700) - T * 1.1))) * mix(1.0, 0.45, ice);
      W = mix(W, mix(W, flat_, 0.3) * vec3(0.62, 0.76, 0.72), prf * 0.5);   // shortfall fixer: was a dark smudge (0.5 / 0.8)
      float lilyF = 0.0; float lilyC = 0.0; float foam = 0.0;
      float rip = 0.0; float flo = 0.0; float floInk = 0.0; float floSh = 0.0; vec3 floCol = cFl;
      if (ice < 0.5) {
        // slow light net
        float ca = sin(wq.x * WKF(1250) + 1.4 * sin(wq.y * WKF(900) + T * 0.55)) * sin(wq.y * WKF(1500) + 1.2 * sin(wq.x * WKF(1050) - T * 0.4));
        W *= 1.0 + uWat2.y * (smoothstep(0.3, 0.95, ca) - 0.5 * smoothstep(0.3, 0.95, -ca));
        if (pondK) {
          // drifting, slowly twinkling cream dashes (screen-horizontal) + now and then a spreading ring
          vec2 q = vec2(wq.x - 0.03 * T, wq.y) / vec2(0.5, 0.125);
          vec2 id = mod(floor(q), vec2(512.0, 2048.0));
          float h = wHash(id + 1.7);
          vec2 c = (fract(q) - 0.5) * vec2(0.5, 0.125); c.x += (wHash(id + 9.2) - 0.5) * 0.1;
          rip = step(h, 0.06 + 0.5 * clW) * wLens(c + vec2(0.0, 0.012 * (1.0 - c.x * c.x / 0.0256)), 0.12 + 0.07 * fract(h * 7.3), 0.011, wpx) * (0.4 + 0.6 * (0.5 + 0.5 * sin(T * 0.8 + h * 40.0)));
          vec2 rg = wq / 0.64; vec2 rid = mod(floor(rg), 400.0); float rh = wHash(rid + 11.3);
          vec2 rc = (fract(rg) - 0.5) * 0.64 - (vec2(wHash(rid + 5.1), wHash(rid + 23.9)) - 0.5) * 0.3;
          float rt = fract(T * 0.17 + rh * 9.0);
          float rd = length(rc * vec2(1.0, 1.45));
          float ring = max(max(1.0 - smoothstep(0.004, 0.004 + wpx, abs(rd - (0.02 + 0.15 * rt))), (1.0 - smoothstep(0.004, 0.004 + wpx, abs(rd - (0.012 + 0.1 * rt)))) * 0.75), (1.0 - smoothstep(0.0035, 0.0035 + wpx, abs(rd - (0.006 + 0.05 * rt)))) * 0.55);
          rip = max(rip, step(rh, 0.16 + 0.5 * smoothstep(0.0, 0.6, clW)) * ring * (1.0 - rt) * smoothstep(0.0, 0.12, rt) * 0.85);
          // lily pads (none on snow): they turn and bob a little, each with its own shadow on the water
          vec2 pg = wq / 0.32; vec2 pid = mod(floor(pg), 800.0); float ph = wHash(pid + 41.3);
          vec2 pc = (fract(pg) - 0.5) * 0.32 - (vec2(wHash(pid + 2.9), wHash(pid + 77.1)) - 0.5) * 0.13 - 0.006 * vec2(sin(T * 0.5 + ph * 30.0), cos(T * 0.41 + ph * 17.0));
          vec2 pl = -pc / ${t};
          for (int i = 0; i < 3; i++) { if (i < rot) pl = vec2(pl.y, -pl.x); }
          float pdc = distance(l + pl, wd.xy) / wd.z;   // pad centre, 0 = middle of the pond, 1 = bank
          float pin = step(ph, 0.22 + 0.3 * smoothstep(0.3, 0.6, pdc) + 0.6 * smoothstep(0.36, 0.6, wNoise(wq + 33.0, 1.5))) * step(pdc, 0.74) * (1.0 - snowW) * uWat.w;
          float pr_ = 0.056 + 0.024 * fract(ph * 5.7);
          vec2 pd2 = wPad(pc, pr_, ph * 6.2832 + 0.25 * sin(T * 0.3 + ph * 9.0), wpx);
          flo = pd2.x * pin; floInk = pd2.y;
          floSh = (1.0 - smoothstep(pr_ - wpx, pr_ + wpx * 3.0, length(pc - vec2(0.014, 0.02)))) * pin;
          floCol = mix(vec3(0.5, 0.56, 0.17), vec3(0.42, 0.52, 0.16), fract(ph * 3.3));
          vec2 lfc = pc - vec2(0.014, -0.01); float lfa = atan(lfc.y, lfc.x); float lfr = length(lfc);
          lilyF = (1.0 - smoothstep(0.03 - wpx, 0.03 + wpx, lfr / (0.7 + 0.3 * cos(lfa * 5.0 + ph * 6.0)))) * pin * step(fract(ph * 11.3), 0.45);
          lilyC = 1.0 - smoothstep(0.009, 0.009 + wpx, lfr);
        } else {
          // rows of dashes carried by the flow: two phases cross-fade so the pattern never shears
          float present = smoothstep(0.64, 0.76, wNoise(wq + vec2(0.03, 0.0) * T, 2.0) + 0.24 * clW);   // round 3: glints gather at banks, stones, reeds   // shortfall fixer: a few long glints, not a brick pattern
          float sgn = spd < 0.0 ? -1.0 : 1.0; float fade = smoothstep(0.01, 0.04, abs(spd));
          float streak = 0.0;
          for (int i = 0; i < 2; i++) {
            float fph = fract(T / 7.0 + 0.5 * float(i)); float tau = (fph - 0.5) * 7.0; float wgt = 1.0 - abs(2.0 * fph - 1.0);
            rip += wgt * wRiverDash(vec2(sc.x - spd * sScale * tau, sc.y), i, wpx, sgn);
            // round 3 (resumed): faint long current lines sliding with the flow (periodic per tile along the stream)
            float sx2 = sc.x - spd * sScale * tau;
            float rowS = floor(sc.y * 8.0 + 0.5 + 0.5 * float(i));
            float lnS = abs(fract(sc.y * 8.0 + 0.5 * float(i) + 0.12 * sin(sx2 * 3.14159 + rowS)) - 0.5) / 8.0;
            streak += wgt * (1.0 - smoothstep(0.0025, 0.0025 + wpx, lnS)) * smoothstep(0.35, 0.95, sin(sx2 * 6.28318 + rowS * 2.3));
            // floaters ride the same flow in the canonical (downstream) frame: leaves, petals, ice plates
            float fx = (sgn * sc.x - abs(spd) * sScale * tau) * 2.0 + 0.5 * float(i);
            float cls = mod(floor(fx), 4.0);
            vec2 fc = vec2((fract(fx) - 0.5) * 0.5, sgn * sc.y - (mod(cls, 2.0) - 0.5) * 0.22 - (cls - 1.5) * 0.03);
            float fr_ = cls * 1.9 + 0.5 * sin(T * 0.5 + cls * 2.0) + float(i);
            vec2 fq = vec2(fc.x * cos(fr_) - fc.y * sin(fr_), fc.x * sin(fr_) + fc.y * cos(fr_));
            float keep = wgt * fade * step(0.5, wNoise(wq, 1.5) + 0.25 * blosW + 0.12 * snowW - 0.18 * mod(cls + float(i), 2.0)) * uWat.w;
            float shp = mix(wLens(fq, mix(0.05, 0.032, blosW), mix(0.021, 0.016, blosW), wpx), 1.0 - smoothstep(0.062 - wpx, 0.062 + wpx, length(fq) + 0.014 * sin(atan(fq.y, fq.x) * 3.0 + cls)), snowW);
            flo = max(flo, shp * keep);
            floSh = max(floSh, mix(wLens(fq - vec2(0.012, 0.016), 0.055, 0.024, wpx * 2.0), 1.0 - smoothstep(0.066, 0.075, length(fq - vec2(0.012, 0.016))), snowW) * keep);
            floInk = max(floInk, (1.0 - smoothstep(0.0, 0.004 + wpx, abs(fq.y))) * 0.5 * (1.0 - snowW));
          }
          rip *= present;
          W = mix(W, W * 1.1 + vec3(0.02, 0.03, 0.03), streak * fade * 0.5 * smoothstep(0.62, 0.85, wa) * smoothstep(0.35, 0.65, wNoise(wq + 50.0, 1.5)));
          // round 3: foam flecks on the outer bank of a bend and at the bridge piers, twinkling
          float fz = 0.0;
          if (wk == 3) fz = bankB * smoothstep(0.02, 0.14, sc.y);
          else if (wk == 4) fz = (1.0 - smoothstep(0.03, 0.17, abs(abs(sc.x) - 0.38))) * smoothstep(0.58, 0.72, wa);
          if (fz > 0.01) {
            float fn = wNoise(wq + vec2(0.012 * sin(T * 0.7 + wq.y * 9.0), 0.012 * cos(T * 0.6 + wq.x * 9.0)), 24.0);
            foam = smoothstep(0.6, 0.7, fn * (0.55 + 0.6 * wNoise(wq + 2.0, 6.0))) * fz * (0.6 + 0.4 * sin(T * 1.6 + wNoise(wq, 3.0) * 25.0));
          }
        }
      } else {
        // ice: static pale sheen bands and white looping skate lines
        float sh = smoothstep(0.55, 0.95, sin((wq.x * 0.8 + wq.y) * WKF(260) + 2.0 * wNoise(wq, 2.0)));
        W = mix(W, cRim, sh * 0.3);
        vec2 kg = wq / 0.5; vec2 kid = mod(floor(kg), 512.0); float kh = wHash(kid + 3.3);
        vec2 kc = (fract(kg) - 0.5) * 0.5 - (vec2(kh, wHash(kid + 8.8)) - 0.5) * 0.2;
        float kr = 0.11 + 0.1 * fract(kh * 9.1);
        rip = (1.0 - smoothstep(0.0035, 0.0035 + wpx, abs(length(kc * vec2(1.0, 1.25 + 0.5 * kh)) - kr))) * step(0.25, kh) * 0.75;
      }
      float inner = smoothstep(0.62, 0.9, wa);
      // real mirror (main(), WATER_MIRROR_GLSL): under the ripples / floaters / rim, not on flat-folded props; the
      // image shifts sideways row by row (two wave trains) and breaks into bands
      gWatCol = W;
      float rw1 = sin(wq.y * WKF(1700) + T * 1.5 + 1.8 * sin(wq.x * WKF(260) + T * 0.45));
      float rw2 = sin(wq.y * WKF(4100) - T * 2.2 + 1.2 * sin(wq.x * WKF(610) - T * 0.7));
      gWatRefl.xy = vec2(rw1 + 0.45 * rw2, 0.35 * rw2) * (1.0 - ice);
      gWatRefl.z = wm * smoothstep(0.5, 0.66, wa) * (1.0 - clamp(rip * inner * (ice > 0.5 ? 0.8 : uWat.y), 0.0, 1.0)) * (1.0 - flo * inner)
        * (1.0 - 0.75 * prf) * mix(0.82 + 0.18 * smoothstep(-0.75, -0.35, rw2), 1.0, ice) * mix(1.0, 0.8, ctr * ctr);
      gWatRefl.w = ice;
      W = mix(W, W * 0.72, floSh * inner * 0.55);
      rip = max(rip, foam);
      W = mix(W, mix(cRim, vec3(1.0), 0.6), rip * inner * (ice > 0.5 ? 0.8 : uWat.y));
      W = mix(W, mix(floCol, mix(floCol * 0.62, mix(cRim, vec3(1.0), 0.3), pondK ? step(0.5, floInk) : 0.0), floInk * (pondK ? 1.0 : 0.6)), flo * inner);
      W = mix(W, mix(vec3(0.99, 0.87, 0.85), vec3(0.95, 0.62, 0.14), lilyC), lilyF * inner);
      // darker waterline just inside the shore, then the pale hand-cut rim outside it
      W *= 1.0 - 0.42 * wm * (1.0 - smoothstep(0.52, 0.62, wa));
      // shortfall fixer: the shore is a thin crisp cream line at the water and, outside it, a sandy band of uneven
      // width that fades into the ground (was one hard band of constant width with a contact shadow)
      float shN = wNoise(wq, 1.5); float shF = 0.06 * (wNoise(wq, 5.0) - 0.5);
      float shLo = 0.03 + 0.2 * shN;
      float rimSoft = smoothstep(shLo, shLo + 0.26, wa + shF);
      // round 3 (resumed): the cream cut line swells, thins and now and then breaks where grass reaches the water
      float rwN = wNoise(wq + 23.0, 1.8);
      float rLo = 0.25 + 0.17 * wNoise(wq + 11.0, 1.1);
      float rimLine = smoothstep(rLo, rLo + 0.07, wa + shF * 0.5) * (1.0 - 0.75 * smoothstep(0.68, 0.8, rwN));
      float rimM = max(rimLine * 0.94, rimSoft * 0.58) * (1.0 - wm);
      vec3 sandC = mix(base * vec3(1.16, 1.08, 0.9) + vec3(0.03, 0.02, 0.0), cRim, 0.55);
      base = mix(base, mix(sandC, cRim, rimLine) * (0.95 + 0.1 * wNoise(wq, 10.0)), rimM);
      base = mix(base, W, wm);
      gWatGlow = wm;   // water coverage: night tint + lamp streaks are added in main() (WATER_GLOW_GLSL)
    }
    flat_ = mix(base, flat_, isProp);
  }
`}var ni=(e,t)=>Math.sqrt(e*e+t*t),ri=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,ii=`
precision highp float;
varying vec2 vUv;
uniform vec4 uProj;  // near, far, tan(fov/2), aspect
uniform vec4 uDofA;  // focus view depth, focus uv.y, depth scale kD, depth weight
uniform vec4 uDofB;  // half band, ramp, max blur (px, drawing buffer), near gain
uniform vec4 uDofC;  // far gain, enabled, sage grade amount (composite), -
float viewZ( float d ) { return ( uProj.x * uProj.y ) / ( uProj.y - d * ( uProj.y - uProj.x ) ); }
float cocAt( vec2 uv, float z ) {
  float sY = uv.y - uDofA.y;
  float sD = ( z - uDofA.x ) / uDofA.x * uDofA.z;
  float c = mix( sY, sD, uDofA.w );
  float a = min( max( abs( c ) - uDofB.x, 0.0 ) / uDofB.y, 1.0 );
  a = a * a * ( 3.0 - 2.0 * a ) * 0.35 + a * 0.65;
  float g = c < 0.0 ? uDofB.w : uDofC.x;
  return sign( c ) * min( a * g, 1.0 ) * uDofB.z * uDofC.y;
}
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
float luma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
// World-space light falloff applied to the lit image (works for every material in the scene):
// the key side (screen-left) is brighter and warmer, the fill side dimmer and cooler, and everything
// fades to the dark surround with distance from the focus point (fog-to-dark at the far page).
uniform mat4 uCamWorld;
uniform vec4 uGobo;   // screen-right axis on the ground (x, z), 1 / radius, key falloff
uniform vec4 uGobo2;  // tint, fade start, fade end, fade amount
uniform vec3 uFocusW;
uniform vec3 uFadeA;
uniform vec3 uFadeB;
uniform float uSunsetBand;
uniform float uLowSky;
uniform vec3 uSkyBg;
vec3 gradeWorld( vec3 col, vec2 uv, float z, float rawDepth ) {
  vec3 pv = vec3( ( uv * 2.0 - 1.0 ) * vec2( uProj.z * uProj.w, uProj.z ) * z, - z );
  vec2 rel = ( uCamWorld * vec4( pv, 1.0 ) ).xz - uFocusW.xz;
  float t = clamp( dot( rel, uGobo.xy ) * uGobo.z, -1.0, 1.0 );
  // R23 entrance (lens near the ground, the sky in view): far away the left / right side follows the direction, not the
  // far plane's position, so the mist no longer flips colour along one screen column. 0 in play.
  if ( uLowSky > 0.0 ) {
    float rl = length( rel ); t = mix( t, rl > 1e-4 ? dot( rel / rl, uGobo.xy ) * min( 1.0, rl * uGobo.z ) : 0.0, uLowSky );
    // and the far scenery goes over to the sky's own colour, so a mountain on the horizon fades into the sky instead
    // of standing in it as a pale ghost (the play view looks down and never sees the horizon)
    if ( rawDepth < 0.99999 ) col = mix( col, uSkyBg, uLowSky * 0.92 * smoothstep( 28.0, 52.0, rl ) );
  }
  col *= ( 1.0 - uGobo.w * t ) * vec3( 1.0 - uGobo2.x * 0.5 * t, 1.0, 1.0 + uGobo2.x * t );
  float f = rawDepth >= 0.99999 ? 1.0 : smoothstep( uGobo2.y, uGobo2.z, length( rel ) );
  vec3 mist = mix(uFadeA, uFadeB, smoothstep(-0.5, 0.9, t));
  if (uSunsetBand > 0.0) {
    float band = 1.0 - smoothstep(0.0, 0.19, abs(uv.y - 0.72));
    mist = mix(mist, uFadeA * vec3(1.35, 0.94, 0.82), band * uSunsetBand);
  }
  return mix(col, mist, f * uGobo2.w);
}
`,ai=ii+`
uniform sampler2D tDepth;
uniform vec4 uSceneUv;
vec2 sUv( vec2 uv ) { return min( uv * uSceneUv.xy, uSceneUv.zw ); } // R24: into the drawn part of the scene target
uniform vec2 uTexel;   // full-res texel
uniform vec2 uAoTaps[ AO_TAPS ];
uniform vec4 uAo;      // radius (world), intensity, bias (world), -
vec3 vpos( vec2 uv ) {
  float z = viewZ( textureLod( tDepth, sUv( uv ), 0.0 ).r );
  return vec3( ( uv * 2.0 - 1.0 ) * vec2( uProj.z * uProj.w, uProj.z ) * z, - z );
}
void main() {
  float d0 = textureLod( tDepth, sUv( vUv ), 0.0 ).r;
  if ( d0 >= 0.99999 ) { gl_FragColor = vec4( 1.0 ); return; }
  float centerZ = viewZ( d0 );
  vec3 P = vec3( ( vUv * 2.0 - 1.0 ) * vec2( uProj.z * uProj.w, uProj.z ) * centerZ, -centerZ );
  vec2 t = uTexel * 2.0;
  vec3 pr = vpos( vUv + vec2( t.x, 0.0 ) ), pl = vpos( vUv - vec2( t.x, 0.0 ) );
  vec3 pu = vpos( vUv + vec2( 0.0, t.y ) ), pd = vpos( vUv - vec2( 0.0, t.y ) );
  vec3 dxv = abs( pr.z - P.z ) < abs( P.z - pl.z ) ? pr - P : P - pl;
  vec3 dyv = abs( pu.z - P.z ) < abs( P.z - pd.z ) ? pu - P : P - pd;
  vec3 N = normalize( cross( dxv, dyv ) );
  float z = - P.z;
  float rUv = uAo.x / ( 2.0 * z * uProj.z );
  float phi = ign( gl_FragCoord.xy ) * 6.2831853;
  float cs = cos( phi ), sn = sin( phi );
  mat2 rot = mat2( cs, sn, -sn, cs );
  float occ = 0.0;
  for ( int i = 0; i < AO_TAPS; i ++ ) {
    vec2 o = ( rot * uAoTaps[ i ] ) * rUv;
    vec3 v = vpos( vUv + vec2( o.x / uProj.w, o.y ) ) - P;
    float dv = dot( v, v );
    float fall = clamp( 1.0 - dv / ( uAo.x * uAo.x ), 0.0, 1.0 );
    occ += min( max( dot( v, N ) - uAo.z, 0.0 ) / ( dv + 1e-4 ) * uAo.x, 1.6 ) * fall;
  }
  float ao = clamp( 1.0 - uAo.y * occ / float( AO_TAPS ), 0.0, 1.0 );
  gl_FragColor = vec4( ao, ao, ao, 1.0 );
}
`,oi=ii+`
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform vec4 uSceneUv;
vec2 sUv( vec2 uv ) { return min( uv * uSceneUv.xy, uSceneUv.zw ); } // R24: into the drawn part of the scene target
uniform sampler2D tAo;
uniform vec2 uTexel;    // full-res texel
uniform vec3 uAoTint;
uniform float uAoOn;
void main() {
  vec3 acc = vec3( 0.0 );
  float wsum = 0.0;
  float coc = 0.0;
  for ( int i = 0; i < 4; i ++ ) {
    vec2 o = ( vec2( float( i & 1 ), float( i >> 1 ) ) - 0.5 ) * uTexel;
    vec2 uv = vUv + o;
    float dr = textureLod( tDepth, sUv( uv ), 0.0 ).r;
    float zz = viewZ( dr );
    float c = cocAt( uv, zz );
    // favour the blurrier samples so a sharp foreground edge never leaks its colour into the blur buffer
    float w = 0.02 + abs( c );
    acc += gradeWorld( min( textureLod( tScene, sUv( uv ), 0.0 ).rgb, vec3( 24.0 ) ), uv, zz, dr ) * w;
    wsum += w;
    if ( abs( c ) > abs( coc ) ) coc = c;
  }
  vec3 col = acc / wsum;
  if ( uAoOn > 0.5 ) {
    vec2 t = uTexel * 2.0;
    float ao = 0.25 * ( texture2D( tAo, vUv + t * vec2( 0.5, 0.5 ) ).r + texture2D( tAo, vUv + t * vec2( -0.5, 0.5 ) ).r
      + texture2D( tAo, vUv + t * vec2( 0.5, -0.5 ) ).r + texture2D( tAo, vUv + t * vec2( -0.5, -0.5 ) ).r );
    col *= mix( uAoTint, vec3( 1.0 ), ao );
  }
  gl_FragColor = vec4( col, coc );
}
`,si=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tPre;
uniform vec2 uHalfTexel;
void main() {
  float m = 0.0;
  for ( int y = 0; y < 4; y ++ ) {
    for ( int x = 0; x < 4; x ++ ) {
      vec2 o = ( vec2( float( x ), float( y ) ) - 1.5 ) * uHalfTexel;
      m = max( m, - textureLod( tPre, vUv + o, 0.0 ).a );
    }
  }
  gl_FragColor = vec4( m, 0.0, 0.0, 1.0 );
}
`,ci=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tPre;
uniform sampler2D tTile;
uniform vec2 uTexel;       // full-res texel
uniform vec2 uTileTexel;
uniform vec4 uTaps[ DOF_TAPS ]; // disc xy, radius, area weight
uniform float uTotalTapWeight;
uniform float uBoost;
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
float luma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
void main() {
  vec4 c0 = textureLod( tPre, vUv, 0.0 );
  float cc = c0.a;
  float nearMax = texture2D( tTile, vUv ).r;
  nearMax = max( nearMax, texture2D( tTile, vUv + uTileTexel * vec2( 1.3, 1.3 ) ).r );
  nearMax = max( nearMax, texture2D( tTile, vUv + uTileTexel * vec2( -1.3, 1.3 ) ).r );
  nearMax = max( nearMax, texture2D( tTile, vUv + uTileTexel * vec2( 1.3, -1.3 ) ).r );
  nearMax = max( nearMax, texture2D( tTile, vUv + uTileTexel * vec2( -1.3, -1.3 ) ).r );
  // dilate only for a real foreground silhouette; inside a smooth ramp the pixel keeps its own radius
  // (otherwise most taps fall outside its own disc and the result turns blocky)
  float R = mix( abs( cc ), max( abs( cc ), nearMax ), smoothstep( 2.0, 6.0, nearMax - abs( cc ) ) );
  if ( R < 0.6 ) { gl_FragColor = vec4( c0.rgb, 0.0 ); return; }
  float phi = ign( gl_FragCoord.xy ) * 6.2831853;
  float cs = cos( phi ), sn = sin( phi );
  mat2 rot = mat2( cs, sn, - sn, cs );
  vec3 acc = c0.rgb * 0.15;
  float wsum = 0.15;
  float nearW = 0.0;

  for ( int i = 0; i < DOF_TAPS; i ++ ) {
    vec2 o = rot * uTaps[ i ].xy;
    float tr = uTaps[ i ].z;
    float d = tr * R;
    vec4 s = textureLod( tPre, vUv + o * R * uTexel, 0.0 );
    float sAbs = abs( s.a );
    // a tap behind the centre may not spread further than the centre is blurred itself
    if ( s.a > cc ) sAbs = min( sAbs, abs( cc ) * 2.0 );
    // taps are denser toward the centre (r = u^0.75); tr^(2/3) restores the area weighting
    float w = smoothstep( d - 1.0, d + 1.0, sAbs ) * uTaps[ i ].w;
    // near weight ramps in like the far-side blend (a hard step at -0.5 px drew a visible line where the
    // full-res sharp layer switched to the half-res layer on a smooth near-field ramp)
    float isNear = w * smoothstep( 1.0, 3.4, - s.a );
    w *= 1.0 + uBoost * min( luma( s.rgb ), 6.0 );
    acc += s.rgb * w;
    wsum += w;
    nearW += isNear;
  }
  gl_FragColor = vec4( acc / wsum, clamp( 2.0 * nearW / uTotalTapWeight, 0.0, 1.0 ) );
}
`,li=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tGather;
uniform sampler2D tPre;
uniform vec2 uTexel;     // full-res texel
uniform vec2 uFill;      // spacing factor, max blur px
void main() {
  vec4 c = texture2D( tGather, vUv );
  float R = max( abs( textureLod( tPre, vUv, 0.0 ).a ), c.a * uFill.y * 0.6 );
  float f = clamp( R * uFill.x, 0.0, 5.0 );
  vec2 o = uTexel * f;
  vec4 s = c * 0.3;
  s += texture2D( tGather, vUv + vec2( o.x, o.y * 0.4 ) ) * 0.175;
  s += texture2D( tGather, vUv + vec2( - o.x, - o.y * 0.4 ) ) * 0.175;
  s += texture2D( tGather, vUv + vec2( - o.x * 0.4, o.y ) ) * 0.175;
  s += texture2D( tGather, vUv + vec2( o.x * 0.4, - o.y ) ) * 0.175;
  gl_FragColor = s;
}
`,ui=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec4 uPart;
void main() { gl_FragColor = texture2D( tSrc, min( vUv * uPart.xy, uPart.zw ) ); }
`,di=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tPre;
uniform vec2 uHalfTexel;
uniform float uThreshold;
vec3 bright( vec2 uv ) {
  vec3 c = texture2D( tPre, uv ).rgb;
  float l = max( c.r, max( c.g, c.b ) );
  return c * clamp( ( l - uThreshold ) / max( l, 1e-4 ), 0.0, 1.0 );
}
void main() {
  vec3 c = bright( vUv + uHalfTexel * vec2( 1.0, 1.0 ) ) + bright( vUv + uHalfTexel * vec2( -1.0, 1.0 ) )
    + bright( vUv + uHalfTexel * vec2( 1.0, -1.0 ) ) + bright( vUv + uHalfTexel * vec2( -1.0, -1.0 ) );
  gl_FragColor = vec4( min( c * 0.25, vec3( 8.0 ) ), 1.0 );
}
`,fi=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uDir;   // texel * direction
void main() {
  vec3 c = texture2D( tSrc, vUv ).rgb * 0.227027;
  c += ( texture2D( tSrc, vUv + uDir * 1.384615 ).rgb + texture2D( tSrc, vUv - uDir * 1.384615 ).rgb ) * 0.316216;
  c += ( texture2D( tSrc, vUv + uDir * 3.230769 ).rgb + texture2D( tSrc, vUv - uDir * 3.230769 ).rgb ) * 0.070270;
  gl_FragColor = vec4( c, 1.0 );
}
`,pi=ii+`
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform vec4 uSceneUv;
vec2 sUv( vec2 uv ) { return min( uv * uSceneUv.xy, uSceneUv.zw ); } // R24: into the drawn part of the scene target
uniform sampler2D tBlur;
uniform sampler2D tBloom;
uniform sampler2D tSpill;
uniform float uSpill;
uniform float uLyricSunset;
uniform sampler2D tAo;
uniform vec2 uTexel;       // full-res texel
uniform vec4 uTone;        // exposure, contrast, saturation, shadow lift
uniform vec3 uShadowTint;
uniform vec4 uLens;        // vignette, grain, grain size, chroma (px)
uniform vec4 uFx;          // bloom, ao on, rim strength, split
uniform vec3 uAoTint;
uniform vec3 uRimColor;
uniform vec3 uSeed;        // frame seed, rim width px, view mode
uniform float uSharpen;
uniform vec3 uTint;
vec3 aces( vec3 x ) { return clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); }
vec3 toSRGB( vec3 c ) { return mix( c * 12.92, 1.055 * pow( max( c, vec3( 0.0 ) ), vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); }
float hash12( vec2 p ) {
  vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
  p3 += dot( p3, p3.yzx + 33.33 );
  return fract( ( p3.x + p3.y ) * p3.z );
}
void main() {
  float rawD = textureLod( tDepth, sUv( vUv ), 0.0 ).r;
  float z = viewZ( rawD );
  float coc = cocAt( vUv, z );
  float rw = uSeed.y;
  vec2 ox = vec2( uTexel.x * rw, 0.0 ), oy = vec2( 0.0, uTexel.y * rw );
  float zl = viewZ( textureLod( tDepth, sUv( vUv - ox ), 0.0 ).r ), zr = viewZ( textureLod( tDepth, sUv( vUv + ox ), 0.0 ).r );
  float zd = viewZ( textureLod( tDepth, sUv( vUv - oy ), 0.0 ).r ), zu = viewZ( textureLod( tDepth, sUv( vUv + oy ), 0.0 ).r );

  // --- blur layer; the lookup is pushed away from sharp silhouettes so they do not halo -------------
  vec2 g = vec2( abs( cocAt( vUv + ox, zr ) ) - abs( cocAt( vUv - ox, zl ) ), abs( cocAt( vUv + oy, zu ) ) - abs( cocAt( vUv - oy, zd ) ) );
  float gl = length( g );
  vec2 shift = gl > 1e-4 ? g / gl * min( gl * 0.35, 1.0 ) * 2.2 : vec2( 0.0 );
  vec4 blur = texture2D( tBlur, vUv + shift * uTexel );
  #ifdef POST_SHARPEN
    float blend = max( smoothstep( 1.2, 3.6, abs( coc ) ), blur.a );
  #else
    float blend = max( smoothstep( 0.5, 2.2, abs( coc ) ), blur.a );
  #endif
  float blurMix = blend * uDofC.y;
  vec3 col = blur.rgb;
  // At full bokeh the sharp colour (and its rim, AO and chroma) has zero weight.
  if ( blurMix < 1.0 ) {
    // --- sharp layer (very slight chromatic softness toward the frame edge) -----------------------------
    vec3 sharp = textureLod( tScene, sUv( vUv ), 0.0 ).rgb;
    #ifdef POST_CHROMA
      vec2 cd = ( vUv - 0.5 );
      vec2 co = cd * dot( cd, cd ) * 4.0 * uLens.w * uTexel;
      sharp.r = textureLod( tScene, sUv( vUv + co ), 0.0 ).r;
      sharp.b = textureLod( tScene, sUv( vUv - co ), 0.0 ).b;
    #endif
    #ifdef POST_SHARPEN
      // 4 taps around the pixel: an unsharp mask inside the focus band (bite of a real macro lens; the
      // MSAA resolve is soft), turning into a small full-res blur for CoC 0.5-3 px so detail fades out
      // gradually before the half-res bokeh layer takes over.
      float ac = abs( coc );
      vec2 mo = uTexel * max( 0.75, ac * 0.8 );
      vec3 sb = 0.25 * ( textureLod( tScene, sUv( vUv + mo * vec2( 1.0, 0.4 ) ), 0.0 ).rgb + textureLod( tScene, sUv( vUv + mo * vec2( -1.0, -0.4 ) ), 0.0 ).rgb
        + textureLod( tScene, sUv( vUv + mo * vec2( -0.4, 1.0 ) ), 0.0 ).rgb + textureLod( tScene, sUv( vUv + mo * vec2( 0.4, -1.0 ) ), 0.0 ).rgb );
      vec3 crisp = max( sharp + clamp( sharp - sb, vec3( -0.25 ), vec3( 0.25 ) ) * uSharpen, vec3( 0.0 ) );
      sharp = mix( crisp, mix( sharp, sb, 0.8 ), smoothstep( 0.4, 1.6, ac ) );
    #endif
    sharp = gradeWorld( sharp, vUv, z, rawD );
    #ifdef POST_AO
      if ( uFx.y > 0.5 ) {
        vec2 t = uTexel * 2.0;
        float ao = 0.25 * ( textureLod( tAo, vUv + t * vec2( 0.6, 0.6 ), 0.0 ).r + textureLod( tAo, vUv + t * vec2( -0.6, 0.6 ), 0.0 ).r
          + textureLod( tAo, vUv + t * vec2( 0.6, -0.6 ), 0.0 ).r + textureLod( tAo, vUv + t * vec2( -0.6, -0.6 ), 0.0 ).r );
        sharp *= mix( uAoTint, vec3( 1.0 ), ao );
      }
    #endif

    // --- pale paper-core line where this pixel is the front side of a depth silhouette ---------------
    // gold pass: two rings (inner axis taps + outer diagonal taps) give a smooth 2-3 px cream band instead of a 1 px
    // dotted line; the depth step is relative to the view distance so far cards keep their rim; no block jitter.
    float zfar = max( max( zl, zr ), max( zd, zu ) );
    vec2 od = uTexel * rw * 1.55;
    float zfar2 = max( max( viewZ( textureLod( tDepth, sUv( vUv + od ), 0.0 ).r ), viewZ( textureLod( tDepth, sUv( vUv - od ), 0.0 ).r ) ),
      max( viewZ( textureLod( tDepth, sUv( vUv + vec2( od.x, - od.y ) ), 0.0 ).r ), viewZ( textureLod( tDepth, sUv( vUv + vec2( - od.x, od.y ) ), 0.0 ).r ) ) );
    float zs = 0.0035 * z;
    // fixer (round 3): uFx.z < 0 = DARK card edge - the cream band read as a white sticker halo round every piece
    // (gold: a thin darker card edge); then uRimColor is a multiplier on the piece's own colour
    float rim = max( smoothstep( zs, zs * 2.6, zfar - z ), 0.55 * smoothstep( zs * 1.4, zs * 3.4, zfar2 - z ) ) * abs( uFx.z );
    if ( rim > 0.0 ) {
      rim *= 1.0 - smoothstep( 1.5, 4.0, abs( coc ) );
      float mc = max( sharp.r, max( sharp.g, sharp.b ) );
      vec3 target = uFx.z < 0.0 ? sharp * uRimColor : max( uRimColor * clamp( mc * 1.7 + 0.012, 0.0, 0.95 ), sharp );
      sharp = mix( sharp, target, clamp( rim, 0.0, 1.0 ) );
    }
    col = mix( sharp, blur.rgb, blurMix );
  }

  #ifdef POST_BLOOM
    col += texture2D( tBloom, vUv ).rgb * uFx.x;
    // screen-space light spill: the very wide blur of the glowing panes / lantern lights the paper around them
    if ( uSpill > 0.0 ) {
      vec3 sp = texture2D( tSpill, vUv ).rgb;
      float cl = max( col.r, max( col.g, col.b ) );
      col += sp * uSpill * ( col * 5.0 + 0.035 ) * ( 1.0 - smoothstep( 0.5, 1.4, cl ) );
    }
  #endif

  if(uLyricSunset > 0.001){
    vec2 lens=(vUv-vec2(.16,.79))*vec2(uProj.w,1.);
    vec3 sky=mix(vec3(.34,.16,.53),vec3(1.25,.34,.12),smoothstep(.42,.86,vUv.y));
    sky=mix(sky,vec3(1.12,.30,.47),smoothstep(.82,1.,vUv.y));
    float air=smoothstep(uGobo2.y*.7,uGobo2.z,z-uDofA.x)*smoothstep(.30,.87,vUv.y);
    col=mix(col,sky,uLyricSunset*air*.63);
    float sun=exp(-dot(lens,lens)*48.)*.58+exp(-dot(lens,lens)*2200.)*.90;
    vec2 axis=vec2(.34*uProj.w,-.29);
    float ghosts=.12*exp(-95.*length(lens-axis*1.30))+.19*exp(-56.*length(lens-axis*1.64))+.11*exp(-42.*length(lens-axis*2.08));
    col+=uLyricSunset*(sun+ghosts)*vec3(1.35,.65,.24);
    // Anchor the flecks to the reconstructed surface, so they stay on the paper while walking.
    vec3 wp=(uCamWorld*vec4((vUv*2.-1.)*vec2(uProj.z*uProj.w,uProj.z)*z,-z,1.)).xyz;
    vec2 grain=wp.xz*12.+wp.y*.71;
    float seed=hash12(floor(grain)),bright=smoothstep(.23,.75,min(col.b,col.g));
    vec2 tip=abs(fract(grain)-.5);
    float cut=exp(-45.*min(tip.x,tip.y)-7.*max(tip.x,tip.y));
    col+=vec3(2.,1.07,.27)*uLyricSunset*bright*step(.955,seed)*cut*(1.-step(.99999,rawD));
  }
  // --- lens + film ------------------------------------------------------------------------------------
  vec2 vc = ( vUv - 0.5 ) * vec2( uProj.w / 1.7778, 1.0 ) * vec2( 1.0, 1.12 );
  float vr = dot( vc, vc ) * 2.4;
  col *= 1.0 - uLens.x * smoothstep( 0.12, 1.25, vr ) * 1.25;
  col = aces( col * uTone.x * uTint );
  float l = luma( col );
  col = mix( vec3( l ), col, uTone.z );
  col = toSRGB( max( col, 0.0 ) );
  col = ( col - 0.42 ) * uTone.y + 0.42;
  // yellow-green field under the warm key reads as video-game grass: pull only those hues toward sage
  // (cream, ochre, terracotta and the teal river are outside the mask)
  float gm = smoothstep( 0.1, 0.3, col.g - col.b ) * smoothstep( -0.2, -0.05, col.g - col.r ) * uDofC.z;
  col = mix( col, mix( vec3( luma( col ) ), col, 0.45 ) * vec3( 0.97, 1.0, 1.03 ), clamp( gm, 0.0, 1.0 ) );
  col += uShadowTint * uTone.w * ( 1.0 - smoothstep( 0.0, 0.45, l ) );
  float sx = vUv.x * 2.0 - 1.0;
  col *= vec3( 1.0 - uFx.w * sx, 1.0 - uFx.w * 0.25 * sx, 1.0 + uFx.w * 1.3 * sx );
  #ifdef POST_GRAIN
    vec2 gp = gl_FragCoord.xy / uLens.z;
    vec2 gi = floor( gp ), gf = fract( gp );
    vec2 so = vec2( uSeed.x * 0.618, uSeed.x * 0.377 );
    float n00 = hash12( gi + so ), n10 = hash12( gi + vec2( 1.0, 0.0 ) + so ), n01 = hash12( gi + vec2( 0.0, 1.0 ) + so ), n11 = hash12( gi + vec2( 1.0, 1.0 ) + so );
    float n = mix( mix( n00, n10, gf.x ), mix( n01, n11, gf.x ), gf.y ) + hash12( gl_FragCoord.xy + so * 1.7 ) * 0.5 - 0.75;
    float gl2 = luma( col );
    col += n * uLens.y * 2.2 * ( 0.35 + 1.3 * sqrt( clamp( gl2, 0.0, 1.0 ) ) * ( 1.0 - 0.6 * gl2 ) );
  #endif
  if ( uSeed.z > 0.5 ) {
    if ( uSeed.z < 1.5 ) col = vec3( max( coc, 0.0 ), max( - coc, 0.0 ), blur.a * uDofB.z ) / uDofB.z;
    else if ( uSeed.z < 2.5 ) col = vec3( texture2D( tAo, vUv ).r );
    else if ( uSeed.z < 3.5 ) col = toSRGB( aces( blur.rgb ) );
    else col = toSRGB( aces( textureLod( tScene, sUv( vUv ), 0.0 ).rgb ) );
  }
  gl_FragColor = vec4( clamp( col, 0.0, 1.0 ), 1.0 );
}
`;function mi(e){return Math.min(1,Math.max(0,e*(2.51*e+.03)/(e*(2.43*e+.59)+.14)))}function hi(e){return e<.0031308?e*12.92:1.055*e**(1/2.4)-.055}function gi(e,t){let n=t.tint||[1,1,1],r=e.map((e,r)=>mi(e*t.exposure*n[r])),i=.2126*r[0]+.7152*r[1]+.0722*r[2];return r.map(e=>(hi(Math.max(0,i+(e-i)*t.saturation))-.42)*t.contrast+.42+0)}function _i(e,t,n){let r=new d(e),i=[0,0,0];r.getRGB(vi,We),i[0]=vi.r,i[1]=vi.g,i[2]=vi.b;let a=[.02,.02,.02];for(let e=0;e<60;e++){let e=gi(a,t);for(let t=0;t<3;t++){let n=(i[t]+.02)/(Math.max(e[t],-.015)+.02);a[t]=Math.min(8,Math.max(1e-5,a[t]*n**.8))}}return n.setRGB(a[0],a[1],a[2],Qe)}var vi={r:0,g:0,b:0};function yi(e,t=!1){let n=[];for(let r=0;r<e;r++){let i=((r+.5)/e)**(t?.5:.75),a=r*2.399963229728653,o=Math.cos(a)*i,c=Math.sin(a)*i;n.push(t?new s(o,c):new _(o,c,i,i**.6667))}return n}function bi({renderer:e,scene:n,camera:r,quality:a=`high`,surface:o=null}){let c=Te(a),u=a,m=null,g=null,v=0,x=2,w=2,E=e.capabilities.isWebGL2!==!1&&(e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`)),D=E?je:y,O=e.getContext(),k=e.extensions.has(`EXT_color_buffer_float`)?Array.from(O.getInternalformatParameter(O.RENDERBUFFER,O.R11F_G11F_B10F,O.SAMPLES)||[]):[];function A(e=0){return!k.length||e&&!k.includes(e)?{}:{type:b,format:be}}let ee=new fe,te=new h(-1,1,1,-1,0,1),ie=new Ce;ie.setAttribute(`position`,new S(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let ae=[],oe=0,j={uProj:{value:new _(1,120,.27,1.78)},uDofA:{value:new _(17,.45,2.7,.6)},uDofB:{value:new _(.1,.3,18,1.3)},uDofC:{value:new _(1,1,0,0)},uTexel:{value:new s(1,1)},uSceneUv:{value:new _(1,1,1,1)},uAoTint:{value:new d}},M={uProj:{value:new _(1,120,.27,1.78)},uDofA:{value:new _(17,.45,2.7,.6)},uDofB:{value:new _(.1,.3,18,1.3)},uDofC:{value:new _(1,1,0,0)},uCamWorld:{value:new i},uGobo:{value:new _(1,0,1/9,.3)},uGobo2:{value:new _(.1,6,12,.9)},uFocusW:{value:new f},uSunsetBand:{value:0},uLowSky:{value:0},uSkyBg:{value:new d},uFadeA:{value:new d},uFadeB:{value:new d}};j.uProj=M.uProj,j.uDofA=M.uDofA,j.uDofB=M.uDofB,j.uDofC=M.uDofC;function se(e,t,n={}){return new he({vertexShader:ri,fragmentShader:e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,toneMapped:!1})}let N={};function P(){for(let e in N)N[e].dispose();let e=yi(Math.max(1,c.aoTaps||1),!0),t=yi(c.dofTaps);N.ao=se(ai,{...M,uAoTaps:{value:e},tDepth:{value:null},uTexel:j.uTexel,uSceneUv:j.uSceneUv,uAo:{value:new _(.22,.85,.012,0)}},{AO_TAPS:Math.max(1,c.aoTaps||1)}),N.pre=se(oi,{...M,tScene:{value:null},tDepth:{value:null},tAo:{value:null},uTexel:j.uTexel,uSceneUv:j.uSceneUv,uAoTint:j.uAoTint,uAoOn:{value:0}}),N.tile=se(si,{tPre:{value:null},uHalfTexel:{value:new s}}),N.gather=se(ci,{tPre:{value:null},tTile:{value:null},uTexel:j.uTexel,uTileTexel:{value:new s},uTaps:{value:t},uTotalTapWeight:{value:t.reduce((e,t)=>e+t.w,0)},uBoost:{value:.3}},{DOF_TAPS:c.dofTaps}),N.fill=se(li,{tGather:{value:null},tPre:{value:null},uTexel:j.uTexel,uFill:{value:new s(.2,18)}}),N.upscale=se(ui,{tSrc:{value:null},uPart:j.uSceneUv}),N.bloomDown=se(di,{tPre:{value:null},uHalfTexel:{value:new s},uThreshold:{value:1}}),N.bloomBlur=se(fi,{tSrc:{value:null},uDir:{value:new s}});let n={};c.chroma&&(n.POST_CHROMA=1),c.aoTaps>0&&(n.POST_AO=1),c.bloom&&(n.POST_BLOOM=1),c.grain&&(n.POST_GRAIN=1),c.sharpen&&(n.POST_SHARPEN=1),N.composite=se(pi,{...M,tScene:{value:null},tDepth:{value:null},tBlur:{value:null},tBloom:{value:null},tSpill:{value:null},uSpill:{value:0},tAo:{value:null},uTexel:j.uTexel,uSceneUv:j.uSceneUv,uTone:{value:new _(1,1,1,0)},uShadowTint:{value:new d},uLyricSunset:{value:0},uLens:{value:new _(.2,.02,1.3,.5)},uFx:{value:new _(.5,1,.3,.04)},uAoTint:j.uAoTint,uRimColor:{value:new d},uSeed:{value:new f(0,1,0)},uSharpen:{value:.3},uTint:{value:new f(1,1,1)}},n)}P();let F={};function I(e,n,r={}){let i=new t(Math.max(1,e),Math.max(1,n),{type:r.type??D,format:r.format??1023,minFilter:Ke,magFilter:Ke,depthBuffer:!!r.depth,stencilBuffer:!1,samples:r.samples||0,generateMipmaps:!1});return i.texture.colorSpace=``,i}let ce=1,L=0,R=0,le=e=>{for(let t of e)t.depthTexture&&t.depthTexture.dispose(),t.dispose()},z=[`ao`,`pre`,`gather`,`fill`,`tile`,`bloomA`,`bloomB`,`spillA`,`spillB`],ue=new Map,de=(e,t)=>Math.max(2,Math.floor(t*e));function pe(){F.scene&&le([F.scene,F.out]),F.out=I(L,R,{type:y});let e=E&&c.msaa||0;F.scene=I(L,R,{...A(e),depth:!0,samples:e});let t=new re(L,R,T);t.format=l,t.minFilter=t.magFilter=p,F.scene.depthTexture=t}function B(e,t){let n=e+`x`+t,r=ue.get(n);if(r)return r;let i=Math.max(1,Math.round(e*(c.postScale||.5))),a=Math.max(1,Math.round(t*(c.postScale||.5)));return r={ao:I(i,a,{type:y,format:Be}),pre:I(i,a),gather:I(i,a),fill:I(i,a),tile:I(Math.max(1,Math.ceil(i/4)),Math.max(1,Math.ceil(a/4)),{format:Be}),bloomA:I(Math.max(1,i>>1),Math.max(1,a>>1),A()),bloomB:I(Math.max(1,i>>1),Math.max(1,a>>1),A()),spillA:I(Math.max(1,i>>3),Math.max(1,a>>3),A()),spillB:I(Math.max(1,i>>3),Math.max(1,a>>3),A())},ue.set(n,r),r}function me(){for(let e of ue.values())le(z.map(t=>e[t]));ue.clear()}function ge(){let e=B(x,w);for(let t of z)F[t]=e[t];j.uTexel.value.set(1/x,1/w)}function V(){pe(),me(),ge(),e.initRenderTarget(F.out)}function _e(){F.scene.viewport.set(0,0,x,w),F.scene.scissor.set(0,0,x,w),F.scene.scissorTest=x<L||w<R,F.out.viewport.set(0,0,x,w),j.uSceneUv.value.set(x/L,w/R,(x-.5)/L,(w-.5)/R)}function ve(){e.getDrawingBufferSize(ye);let t=Math.max(2,Math.floor(ye.x)),n=Math.max(2,Math.floor(ye.y)),r=de(ce,t),i=de(ce,n);t!==L||n!==R||!F.scene?(L=t,R=n,x=r,w=i,V(),_e()):(r!==x||i!==w)&&(x=r,w=i,ge(),_e())}let ye=new s,H=new f,xe=new i,Se=new d,we=``;ve();function Ee(t,n){let r=ae[oe];if(!r){let t=new C(ie,null);t.frustumCulled=!1,t.matrixAutoUpdate=!1,t.renderOrder=oe,r={mesh:t,target:null,source:null,direction:new s},t.onBeforeRender=()=>{if(e.setRenderTarget(r.target),t.material===N.bloomBlur){let e=t.material.uniforms;e.tSrc.value=r.source,e.uDir.value.copy(r.direction)}t.material.uniformsNeedUpdate=!0},ee.add(t),ae.push(r)}r.mesh.material=t,r.mesh.visible=!0,r.target=n,t===N.bloomBlur&&(r.source=t.uniforms.tSrc.value,r.direction.copy(t.uniforms.uDir.value)),oe++}let De=1;function Oe(){let e=W.dof,t=W.post;r.updateMatrixWorld();let i=r.isPerspectiveCamera?Math.tan(ne.degToRad(r.fov)/2):.27;j.uProj.value.set(r.near,r.far,i,r.aspect||x/w),xe.copy(r.matrixWorld).invert();let a=17,s=.5;m&&(H.copy(m).applyMatrix4(xe),H.z<-.01&&(a=-H.z,s=.5+.5*H.y/(a*i)));let l=r.matrixWorld.elements,u=Math.min(.9999,Math.max(.05,l[9])),d=Math.asin(u);if(o&&m){let e=Math.hypot(l[8],l[10])||1,t=l[8]/e,n=l[10]/e,r=(o.heightAt(m.x-t,m.z-n)-o.heightAt(m.x+t,m.z+n))/2;d=Math.max(.1,Math.min(1.47,d+Math.atan(r)))}let f=Math.max(.1,1/Math.tan(d)),p=Math.min(9,1/(2*Math.atan(i)*f));j.uDofA.value.set(a,Math.min(.9,Math.max(.1,s)),p,e.depthWeight);let h=Math.min(e.closeBandScale??1.8,Math.max(1,12/a)),_=e.focusBand*h/2;if(g&&v>0){let t=Math.min(.9,Math.max(.1,s)),n=0;for(let r of g){if(H.copy(r).applyMatrix4(xe),H.z>=-.01)continue;let o=-H.z,s=.5+.5*H.y/(o*i);n=Math.max(n,Math.abs((s-t)*(1-e.depthWeight)+(o-a)/a*p*e.depthWeight))}_+=Math.max(0,Math.min(.42,n+.04)-_)*v}j.uDofB.value.set(_,Math.max(.02,e.ramp),e.maxBlurPx*w/1080,e.nearGain),j.uDofC.value.set(e.farGain,+!!U.enabled,t.greenDesat??0,0),Wn(j.uAoTint.value,t.aoTint);let y=W.lights.gobo,b=W.lights.fade,S=Math.min(3,Math.max(.82,a/17))*De,C=l[0],T=l[2],E=ni(C,T)||1;C/=E,T/=E,M.uCamWorld.value.copy(r.matrixWorld),M.uGobo.value.set(C,T,1/Math.max(.5,y.radius*Math.min(3,a/17)),U.enabled?y.key*(1-(y.closeRelief??0)*Math.min(1,Math.max(0,(8-a)/4))):0),M.uGobo2.value.set(U.enabled?y.tint:0,b.start*S,b.end*S,U.enabled?b.amount:0),m&&M.uFocusW.value.copy(m),N.ao.uniforms.uAo.value.set(t.aoRadius,t.ao,.012,0),N.gather.uniforms.uBoost.value=e.highlightBoost,N.fill.uniforms.uFill.value.set(1.9/Math.sqrt(c.dofTaps),e.maxBlurPx*w/1080),N.bloomDown.uniforms.uThreshold.value=t.bloomThreshold;let D=N.composite.uniforms,O=Math.min(1,Math.max(0,(8-a)/4));D.uTone.value.set(t.exposure*(1+((t.closeExposure??1)-1)*O),t.contrast,t.saturation,t.shadowLift),Wn(D.uShadowTint.value,t.shadowTint)&&D.uShadowTint.value.convertLinearToSRGB(),D.uLens.value.set(t.vignette,c.grain?t.grain:0,Math.max(1,t.grainSize*w/900),t.chroma*w/1080),D.uLyricSunset.value=t.lyricSunset||0,D.uFx.value.set(t.bloom,c.aoTaps>0&&t.ao>0&&U.enabled?1:0,U.enabled?t.edgeRim*(t.edgeRimDark?-1:1):0,t.split),Wn(D.uRimColor.value,(t.edgeRimDark?t.edgeRimDarkColor:t.edgeRimColor)||W.palette.cutEdge),D.uSharpen.value=U.enabled?t.sharpen??0:0;let k=t.tint||[1,1,1];D.uTint.value.set(k[0],k[1],k[2]),D.uSeed.value.set(Math.floor(it.time*60)%1024,(t.edgeRimPx??1.25)*Math.max(1,w/900)*(a<9?1.5:1),U.view||0);let A=[t.exposure,t.contrast,t.saturation,(t.tint||[]).join(),W.lights.background,W.lights.fade.color,W.lights.fade.colorRight].join(`|`);M.uSunsetBand.value=W.lights.fade.sunsetBand||0,A!==we&&(we=A,_i(W.lights.background,t,Se),M.uSkyBg.value.copy(Se),_i(W.lights.fade.color,t,M.uFadeA.value),_i(W.lights.fade.colorRight||W.lights.fade.color,t,M.uFadeB.value)),n.background&&n.background.isColor&&n.background.copy(Se)}let ke=1/0,U={enabled:!0,view:0,render(t){ve(),Oe();let i=U.enabled,a=e.autoClear;e.autoClear=!0,ei(e,n,r,x,w,u),e.autoClear=!0;let s=e.properties.get(F.scene).__webglFramebuffer!==void 0;F.scene.width=s?x:L,F.scene.height=s?w:R,e.setRenderTarget(F.scene);let l=e.shadowMap.autoUpdate;if(o&&l){ke+=t;let n=t<=0||ke>=1/42;e.shadowMap.autoUpdate=n,n&&(ke=0)}e.render(n,r),e.shadowMap.autoUpdate=l,e.autoClear=!1,oe=0;let d=F.scene.depthTexture,f=i&&c.aoTaps>0&&W.post.ao>0;if(f&&(N.ao.uniforms.tDepth.value=d,Ee(N.ao,F.ao)),i){let e=N.pre.uniforms;e.tScene.value=F.scene.texture,e.tDepth.value=d,e.tAo.value=F.ao.texture,e.uAoOn.value=+!!f,Ee(N.pre,F.pre),N.tile.uniforms.tPre.value=F.pre.texture,N.tile.uniforms.uHalfTexel.value.set(1/F.pre.width,1/F.pre.height),Ee(N.tile,F.tile);let t=N.gather.uniforms;if(t.tPre.value=F.pre.texture,t.tTile.value=F.tile.texture,t.uTileTexel.value.set(1/F.tile.width,1/F.tile.height),Ee(N.gather,F.gather),N.fill.uniforms.tGather.value=F.gather.texture,N.fill.uniforms.tPre.value=F.pre.texture,Ee(N.fill,F.fill),c.bloom&&W.post.bloom>0&&(N.bloomDown.uniforms.tPre.value=F.pre.texture,N.bloomDown.uniforms.uHalfTexel.value.set(1/F.pre.width,1/F.pre.height),Ee(N.bloomDown,F.bloomA),N.bloomBlur.uniforms.tSrc.value=F.bloomA.texture,N.bloomBlur.uniforms.uDir.value.set(1/F.bloomA.width,0),Ee(N.bloomBlur,F.bloomB),N.bloomBlur.uniforms.tSrc.value=F.bloomB.texture,N.bloomBlur.uniforms.uDir.value.set(0,1/F.bloomA.height),Ee(N.bloomBlur,F.bloomA),(W.post.spill??0)>0)){let e=F.bloomA;for(let t=0;t<3;t++){let n=1.7+t*1.5;N.bloomBlur.uniforms.tSrc.value=e.texture,N.bloomBlur.uniforms.uDir.value.set(n/F.spillA.width,0),Ee(N.bloomBlur,F.spillB),N.bloomBlur.uniforms.tSrc.value=F.spillB.texture,N.bloomBlur.uniforms.uDir.value.set(0,n/F.spillA.height),Ee(N.bloomBlur,F.spillA),e=F.spillA}}}let p=N.composite.uniforms;p.tScene.value=F.scene.texture,p.tDepth.value=d,p.tBlur.value=F.fill.texture,p.tBloom.value=F.bloomA.texture,p.tAo.value=F.ao.texture,p.tSpill.value=F.spillA.texture,p.uSpill.value=i&&c.bloom&&W.post.bloom>0?W.post.spill??0:0,(!i||!c.bloom||W.post.bloom<=0)&&(p.uFx.value.x=0),x<L||w<R?(Ee(N.composite,F.out),N.upscale.uniforms.tSrc.value=F.out.texture,Ee(N.upscale,null)):Ee(N.composite,null);for(let e=oe;e<ae.length;e++)ae[e].mesh.visible=!1;e.setRenderTarget(ae[0].target),e.render(ee,te),e.autoClear=a},setSize(e,t){ve()},setRenderScale(e){ce=e,ve()},get renderScale(){return ce},get sceneUv(){return j.uSceneUv.value},setFocus(e){m=e},setFadeReach(e=1){De=Math.max(1,e)},setLowSky(e=0){M.uLowSky.value=Math.min(1,Math.max(0,e))},setFocusKeep(e,t=1){g=e,v=t},async prepareScene(){let t=e.getRenderTarget();e.setRenderTarget(F.scene);try{await e.compileAsync(n,r)}finally{e.setRenderTarget(t)}let i=new C(ie,N.composite),a=new fe,o=new fe;i.frustumCulled=!1,a.add(i);let s=e.getViewport(new _),c=e.autoClear;try{e.setRenderTarget(F.out),await e.compileAsync(a,te),i.material=N.upscale,e.setRenderTarget(null),await e.compileAsync(a,te),e.autoClear=!1,i.material=N.composite,F.out.viewport.set(0,0,1,1),e.setRenderTarget(F.out),e.render(a,te),i.material=N.upscale,e.setRenderTarget(null),e.setViewport(0,0,1,1),e.render(a,te),F.scene.width=Math.max(1,L-1),F.scene.viewport.set(0,0,1,1),e.setRenderTarget(F.scene),e.render(o,te)}finally{F.scene.width=L,e.autoClear=c,e.setRenderTarget(null),e.setViewport(s),_e(),e.setRenderTarget(t)}},setQuality(e){c=Te(e),u=e,P(),V(),_e()},dispose(){le([F.scene,F.out]),me();for(let e in N)N[e].dispose();ie.dispose()}};return U}var xi={sunrise:{lights:{key:{color:`#ffca87`,intensity:3.05,elevationDeg:14,azimuthDeg:76},fill:{color:`#bed7ed`,intensity:1.15},hemi:{sky:`#ede7f2`,ground:`#a7bfd9`,intensity:.6},fade:{color:`#b3bad8`,colorRight:`#ffc7a4`},shadow:{leak:`#9889a7`},background:`#becbdf`},post:{exposure:.79,tint:[1.015,1,1.02],shadowTint:`#263858`,aoTint:`#536887`}},sunset:{lights:{key:{color:`#ffb378`,intensity:3,elevationDeg:12,azimuthDeg:-82},fill:{color:`#b9bfe2`,intensity:.95},hemi:{sky:`#f0d9d3`,ground:`#b5aac2`,intensity:.56},fade:{color:`#ed9b87`,colorRight:`#a896bb`},shadow:{leak:`#a081a3`},background:`#c7adbe`},post:{exposure:.76,tint:[1.025,1,.985],shadowTint:`#3c2548`,aoTint:`#735c7d`}}},Si=new d,Ci=new d;function wi(e,t,n){for(let[r,i]of Object.entries(t))Array.isArray(i)?e[r]=e[r].map((e,t)=>e+(i[t]-e)*n):i&&typeof i==`object`?wi(e[r],i,n):typeof i==`number`?e[r]+=(i-e[r])*n:e[r]=`#`+Si.set(e[r]).lerp(Ci.set(i),n).getHexString()}function Ti(e,t){let n=1-t,r=Math.max(0,e.sunrise||0)*n,i=Math.max(0,e.sunset||0)*n;W.lights.fade.sunsetBand=i;let a=Math.min(1,r+i);r>0&&wi(W,xi.sunrise,r/Math.max(1e-6,1-i)),i>0&&wi(W,xi.sunset,Math.min(a,i))}var Ei={frost:{lights:{fill:{color:`#bcd2f0`,intensity:1.35},hemi:{sky:`#eef3fb`,ground:`#a9bfe0`},fade:{color:`#c6d0e4`,colorRight:`#d6cbd9`},shadow:{leak:`#7d93bf`},background:`#c6d0e2`},post:{saturation:.93,tint:[.99,1,1.03],shadowTint:`#13284a`}},afternoon:{lights:{key:{color:`#ffdcae`,intensity:2.95,elevationDeg:34,azimuthDeg:-68},fill:{color:`#aab0e0`,intensity:1.15},hemi:{sky:`#ece6ee`,ground:`#a8a8d0`},fade:{color:`#c0b8c9`,colorRight:`#b4a9c2`},shadow:{leak:`#857aa8`},background:`#bab1c6`},post:{tint:[1.02,1,.985],shadowTint:`#2a2148`,aoTint:`#5a5080`}}},Di=new d,Oi=new d;function ki(e,t,n){for(let[r,i]of Object.entries(t))Array.isArray(i)?e[r]=e[r].map((e,t)=>e+(i[t]-e)*n):i&&typeof i==`object`?ki(e[r],i,n):typeof i==`number`?e[r]+=(i-e[r])*n:e[r]=`#`+Di.set(e[r]).lerp(Oi.set(i),n).getHexString()}function Ai(e,t){let n=1-t,r=Math.max(0,e.frost||0)*n,i=Math.max(0,e.afternoon||0)*n;r>0&&ki(W,Ei.frost,r),i>0&&ki(W,Ei.afternoon,i)}var ji={lights:{key:{color:`#8fb0f0`,intensity:1.05,elevationDeg:50,azimuthDeg:-62},fill:{color:`#3a58ac`,intensity:.38,elevationDeg:20},hemi:{sky:`#4666c8`,ground:`#16285c`,intensity:.5},lantern:{intensity:2.3,distance:5.6},paper:{wrap:.42,translucency:.12,translucencyTint:`#7fa0d8`,fibreCloud:.05},gobo:{key:.2,tint:.05},fade:{color:`#070c2a`,colorRight:`#060922`,start:5,end:11.5,amount:.92},shadow:{leak:`#16286a`,lightSize:.22},background:`#070a24`},post:{exposure:.92,bloom:.3,spill:7.5,bloomThreshold:1.25,tint:[.82,.97,1.2],shadowTint:`#091638`,shadowLift:.042,saturation:.74,contrast:1.1,vignette:.34,aoTint:`#081030`,greenDesat:.45,split:.02,edgeRim:.6,edgeRimColor:`#fbf6ea`,aoRadius:.22,grain:.02,ao:1},dof:{ramp:.42,maxBlurPx:16,nearGain:.4},assets:{glowIntensity:9}},Mi={desert:{day:{lights:{key:{color:`#fff0d2`,intensity:3.5,elevationDeg:54,azimuthDeg:-58},fill:{color:`#d8b0b4`,intensity:.95},hemi:{sky:`#ffe9c8`,ground:`#c08c94`,intensity:.5},gobo:{key:.16,tint:.08},shadow:{lightSize:.28,leak:`#8c6470`},fade:{color:`#c0905c`,colorRight:`#b08668`,start:7,end:14,amount:.7},background:`#b4885a`},post:{exposure:.73,contrast:1.1,saturation:1.04,tint:[1.02,.975,.94],shadowTint:`#2c1434`,aoTint:`#5a3038`,vignette:.1},dof:{farGain:.68,focusBand:.32}},night:{lights:{fade:{color:`#0c0c2c`,colorRight:`#0a0a24`},background:`#0a0a28`}}},snow:{day:{lights:{key:{color:`#fbf0e0`,intensity:2.8,elevationDeg:52},fill:{color:`#a4bbe0`,intensity:1.3},hemi:{sky:`#dce8ff`,ground:`#96aedc`,intensity:.55},gobo:{key:.14,tint:.03},shadow:{lightSize:.32,leak:`#6c84b0`},fade:{color:`#aab4c8`,colorRight:`#9aa6be`,start:6.5,end:13.5,amount:.72},background:`#a2aec4`},post:{exposure:.75,contrast:1.08,saturation:1,tint:[.98,1,1.03],shadowTint:`#0a1c3a`,aoTint:`#3a5078`,vignette:.1,split:.02},assets:{glowIntensity:4.2}},night:{lights:{hemi:{sky:`#5f6cc8`,ground:`#4a4888`,intensity:.62},fill:{color:`#7078c4`,intensity:.78},key:{intensity:.9},paper:{wrap:.56,translucency:.2,translucencyTint:`#9c9ad8`},fade:{color:`#0a1434`,colorRight:`#08102a`},background:`#09112e`},post:{exposure:.92,saturation:.8,shadowTint:`#17163f`,shadowLift:.055}}},blossom:{day:{lights:{key:{color:`#ffe6cc`,intensity:2.9,elevationDeg:62},fill:{color:`#c9b9da`,intensity:1.15},hemi:{sky:`#fff1ec`,ground:`#c4a6b8`,intensity:.5},gobo:{key:.18,tint:.09},shadow:{lightSize:.32,leak:`#8c6c88`},fade:{color:`#bc9ea4`,colorRight:`#ac94a2`,start:6.5,end:13.5,amount:.7},background:`#b0969e`},post:{exposure:.8,contrast:1.05,saturation:1.05,tint:[1.03,.98,.97],shadowTint:`#2a1832`,aoTint:`#5a3848`,greenDesat:.3,vignette:.1}},night:{lights:{fade:{color:`#0b0d2e`,colorRight:`#090a26`},background:`#0a0b28`},post:{saturation:.68}}},pinewood:{day:{lights:{key:{color:`#f8e2b6`,intensity:2.8,elevationDeg:60},fill:{color:`#62857f`,intensity:1.05},hemi:{sky:`#c0d6cc`,ground:`#55786e`,intensity:.6},gobo:{key:.14,tint:.03},shadow:{lightSize:.4,leak:`#44685c`},fade:{color:`#788e84`,colorRight:`#6c8480`,start:4.8,end:11.5,amount:.82},background:`#748a82`},post:{exposure:.86,contrast:1.08,saturation:.98,tint:[.99,1,.97],shadowTint:`#0a2420`,aoTint:`#2c4c44`,greenDesat:.4,vignette:.13,split:.02},assets:{glowIntensity:4.2},dof:{farGain:.75,focusBand:.3}},night:{lights:{key:{color:`#86a8e8`,intensity:.95},fill:{color:`#3a64a8`,intensity:.5},hemi:{sky:`#4a74c0`,ground:`#1a3c60`,intensity:.85},fade:{color:`#0b2238`,colorRight:`#0a1c30`,start:4.6,end:10.5,amount:.86},background:`#06162a`},post:{tint:[.84,.99,1.16]}}}},Ni={lights:{key:{color:`#a8bcf2`,intensity:.56,elevationDeg:46},fill:{color:`#b0b6e2`,intensity:1.45,elevationDeg:4},hemi:{sky:`#4656b0`,ground:`#56528e`,intensity:.5},lantern:{intensity:1.8}},post:{exposure:.64,tint:[.96,.98,1.05],saturation:1.12,shadowTint:`#0e1a4a`,shadowLift:.08,aoTint:`#0a1236`,spill:4.5}},Pi=e=>{let t=Math.min(1,Math.max(0,(e-.6)/.4));return t*t*(3-2*t)},Fi=e=>typeof e==`string`&&e[0]===`#`,Ii=new d,Li=new d;function Ri(e,t,n){for(let[r,i]of Object.entries(t))Array.isArray(i)?e[r]=e[r].map((e,t)=>e+(i[t]-e)*n):i&&typeof i==`object`?Ri(e[r],i,n):typeof i==`number`?e[r]+=(i-e[r])*n:e[r]=`#`+Ii.set(e[r]).lerp(Li.set(i),n).getHexString()}function zi(e,t,n){for(let r of Object.keys(e)){let i=e[r];i&&typeof i==`object`&&!Array.isArray(i)?zi(i,t.concat(r),n):n.set(t.concat(r).join(`.`),i)}return n}function Bi(e){return Fi(e)?(Ii.set(e),[Ii.r,Ii.g,Ii.b]):Array.isArray(e)?e.slice():e}function Vi({soft:e=2}={}){let t=kr.length,n=kr.indexOf(`snow`),r=zi(ji,[],new Map),i=kr.map(e=>zi(Mi[e]&&Mi[e].day||{},[],new Map)),a=kr.map(e=>zi(Mi[e]&&Mi[e].night||{},[],new Map)),o=new Set(r.keys());for(let e of i)for(let t of e.keys())o.add(t);for(let e of a)for(let t of e.keys())o.add(t);for(let e of zi(Ni,[],new Map).keys())o.add(e);let s=[];for(let e of o){let n=e.split(`.`),o=W;for(let e=0;e<n.length-1&&o;e++)o=o[n[e]];let c=n[n.length-1];if(!o||o[c]===void 0)continue;let l=o[c],u=Fi(l)?2:+!!Array.isArray(l),d=[],f=[];for(let n=0;n<t;n++){let t=i[n].has(e)?i[n].get(e):l,o=a[n].has(e)?a[n].get(e):r.has(e)?r.get(e):t;d.push(Bi(t)),f.push(Bi(o))}s.push({obj:o,k:c,kind:u,base:l,day:d,night:f,acc:u?[0,0,0]:0,hasNight:r.has(e)||a.some(t=>t.has(e))})}let c=new Float32Array(t),l=new Float32Array(t),u=new Float32Array(t);u[0]=1;let d=new Float32Array(t).fill(-1),f=-1,p={sunrise:0,sunset:0,frost:0,afternoon:0,natural:0},m=0,h=-1,g=!0,_=-1;l[0]=1;function v(e){let n=e===0&&l[0]===1;for(let r of s)if(n)r.obj[r.k]=r.kind===1?r.base.slice():r.base;else if(r.kind===0){let n=0,i=0;for(let e=0;e<t;e++)n+=l[e]*r.day[e],i+=l[e]*r.night[e];r.obj[r.k]=n+(i-n)*e}else{let n=r.acc,i=r.kind===2?3:r.base.length;for(let a=0;a<i;a++){let i=0,o=0;for(let e=0;e<t;e++)i+=l[e]*r.day[e][a],o+=l[e]*r.night[e][a];n[a]=i+(o-i)*e}r.kind===2?r.obj[r.k]=`#`+Ii.setRGB(n[0],n[1],n[2]).getHexString():r.obj[r.k]=n.slice(0,i)}}return{weights:l,setSummit(e){let t=e.sunrise||0,n=e.sunset||0,r=e.frost||0,i=e.afternoon||0,a=e.natural||0;(t!==p.sunrise||n!==p.sunset||r!==p.frost||i!==p.afternoon||a!==p.natural)&&(p={sunrise:t,sunset:n,frost:r,afternoon:i,natural:a},m++)},force(e){_=e==null?-1:kr.indexOf(e),g=!0},update(r,i,a,o,s){_>=0?(c.fill(0),c[_]=1):Rr(i,a,o,c,e);let y=0;for(let e=0;e<t;e++)c[e]=Math.max(0,c[e]-.03),y+=c[e];let b=g||r<=0?1:1-Math.exp(-r*2.2);g=!1;let x=s!==f||m!==h,S=0;for(let e=0;e<t;e++)u[e]+=(c[e]/y-u[e])*b,l[e]=Math.round(u[e]*512)/512,S+=l[e];for(let e=0;e<t;e++)l[e]=S>0?l[e]/S:+(e===0),Math.abs(l[e]-d[e])>1e-4&&(x=!0);if(!x)return!1;d.set(l),f=s,v(s);let C=Pi(s)*p.natural*l[n];return C>0&&Ri(W,Ni,C),Ai(p,s),Ti(p,s),h=m,!0}}}var Hi=6.6,Ui=9,Wi=22;function Gi(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Ki({scene:e,night:t=!1}){let n=Vi(),r=t?Wi:Ui,i=null,a=null,o=null,s=!1,c=!1,l={night:Number(t),sunrise:0,sunset:0,lit:Number(t),frost:0,afternoon:0};function u(e,t){a=t?null:{...l,elapsed:0},r=e,o=null,s=c=!1}let f=null,p=-1,m=null,h=new d(`#ffb45a`),g=1,_=null,v=e=>Array.isArray(e.material)?e.material:e.material?[e.material]:[];function y(){if(!_){_=[];let t=new Set;e.traverse(e=>{for(let n of v(e)){let e=n.emissive;if(e&&!t.has(n)&&(t.add(n),e.r>.9&&e.g<.9*e.r&&e.b<.8*e.g)){let t=!n.map&&n.color?n.color.clone():null;_.push({m:n,base:e.clone(),paper:t}),n.userData.warmGlow=!0,t&&(n.userData.paneBase=t)}}})}let t=g*l.lit;for(let{m:e,base:n,paper:r}of _){let i=Math.max(e.emissiveIntensity,.001);e.emissive.setRGB(n.r+(Math.min(n.r,1.6/i)-n.r)*t,n.g+(Math.min(n.g,.36/i)-n.g)*t,n.b+(Math.min(n.b,.025/i)-n.b)*t),r&&e.color.copy(r).lerp(h,t)}}function b(){f||(f=new Set,e.traverse(e=>{for(let t of Array.isArray(e.material)?e.material:e.material?[e.material]:[])!t.userData?.independentGlow&&t.emissive&&t.emissiveIntensity>0&&t.emissive.getHex()!==0&&f.add(t)}));let t=l.night,n=l.lit,r=ji.assets.glowIntensity,i=n>t&&t<1?m+(r-m)*(n-t)/(1-t):m;if(W.assets.glowIntensity=i,i!==p){p=i;for(let e of f)e.emissiveIntensity=i}}return{get hour(){return i??r},get night(){return l.night>=.5},get nightAmount(){return l.night},get litAmount(){return l.lit},grade:n,get natural(){return i===null},toggle(){nt.emit(`clock.manual`);let e=r>=6&&r<18.5;return u(e?Wi:Ui,!1),e},set(e,t=!1){u(e?Wi:Ui,t)},setSongHour(e){i=e,a=null,g=0},showHour(e){o=e,s=!0,c=!1,a=null},releaseLook(e=3){o!==null&&(o=null,c=!0,a={...l,elapsed:0,duration:e})},get held(){return s},setNaturalHour(e){i=null,a=null,r=e,g=1},get warmth(){return g},finishSongAt(e){r=i!==null&&Math.abs(i-e)<.03?i:e,i=null,a=null},update(e){if(i===null&&!s){let t=r;r=(r+e/60)%24;for(let[e,n]of[[5.8,`dawn`],[19.3,`dusk`]])t<e&&r>=e&&nt.emit(`clock.natural`,n)}let t=i??o??r,u=1-Gi(4.5,7.1,t)+Gi(17.6,21,t),d=Gi(4.9,Hi,t)*(1-Gi(Hi,9,t)),f=Gi(15.4,18,t)*(1-Gi(18,20.2,t)),p=i===null,h=p?Math.min(1,Math.max(u,Gi(16.4,18.4,t)+1-Gi(6.2,7.6,t))):u,_=p?Gi(6.4,7.4,t)*(1-Gi(7.9,8.8,t)):0,v=p?Gi(12.2,14.6,t)*(1-Gi(15.2,16.8,t)):0;if(a){a.elapsed+=e;let t=Gi(0,a.duration??1.6,a.elapsed);u=a.night+(u-a.night)*t,d=a.sunrise+(d-a.sunrise)*t,f=a.sunset+(f-a.sunset)*t,h=a.lit+(h-a.lit)*t,_=a.frost+(_-a.frost)*t,v=a.afternoon+(v-a.afternoon)*t,t===1&&(a=null,c&&(s=c=!1))}l.night=Math.round(u*512)/512,l.sunrise=Math.round(d*512)/512,l.sunset=Math.round(f*512)/512,l.lit=Math.round(h*512)/512,l.frost=Math.round(_*512)/512,l.afternoon=Math.round(v*512)/512,l.natural=g,n.setSummit(l);let x=it.traveller,S=W.TILE_SIZE||2;(n.update(e,it.seed,x.x/S,x.z/S,l.night)||m===null)&&(m=W.assets.glowIntensity),b(),g=p?Math.min(1,g+e/2.5):0,y()}}}var qi=(e,t)=>Math.sqrt(e*e+t*t),Ji=Math.PI/180,Yi=Math.PI*2,Xi={body:[`body`,`torso`,`cloak`],head:[`head`],leg_l:[`leg_l`,`legl`,`leg_left`,`leftleg`,`left_leg`],leg_r:[`leg_r`,`legr`,`leg_right`,`rightleg`,`right_leg`],arm_l:[`arm_l`,`arml`,`arm_left`,`leftarm`,`left_arm`],arm_r:[`arm_r`,`armr`,`arm_right`,`rightarm`,`right_arm`],lantern:[`lantern`]};function Zi(e,t){let n=Xi[t],r=null,i=null;return e.traverse(e=>{if(r)return;let t=String(e.name||``).toLowerCase().replace(/^.*__/,``).replace(/[^a-z0-9]+/g,`_`).replace(/^traveller_/,``);t===n[0]?r=e:!i&&n.includes(t)&&(i=e)}),r||i}function Qi(e,t){let n=W.TRAVELLER_HEIGHT,r=W.palette||{},i=r.ink||r.brown||`#5A3A28`,a=r.paper||r.page||`#EFE0C2`,o=(n,r,i,a,o,s,c)=>{let l=new M(r,i);l.translate(0,-i/2,0),l.rotateY(Math.PI/2);let u=new C(l,t.paper({color:c,side:2}));return u.name=n,u.position.set(a,o,s),u.castShadow=!0,e.add(u),u};o(`leg_l`,.085,n*.36,.055,n*.36,0,i),o(`leg_r`,.085,n*.36,-.055,n*.36,0,i),o(`arm_l`,.06,n*.3,.1,n*.63,0,a),o(`arm_r`,.06,n*.3,-.1,n*.63,0,a)}function $i({scene:e,assets:t,world:n,materials:r}){let i=W.player,o=new Ue;o.name=`traveller-root`;let s=new Ue;s.name=`traveller-rig`;let c=t.traveller;if(c.traverse(e=>{/base_tab/.test(e.name)&&(e.visible=!1)}),c.getObjectByName(`body_side`)&&!Zi(c,`leg_l`)&&r&&r.paper)try{Qi(c,r)}catch{}c.updateMatrixWorld(!0);let l=new a,u=new He,d=new He,p={};function m(e,t,n){let r=Zi(c,e);if(!r||r===c||!r.parent||(l.setFromObject(r),l.isEmpty()))return null;let i=Math.max(1e-4,l.max.y-l.min.y),a=r.getWorldPosition(new f),o=new f((l.min.x+l.max.x)/2,0,(l.min.z+l.max.z)/2),s=a.x>=l.min.x-.03&&a.x<=l.max.x+.03&&a.z>=l.min.z-.03&&a.z<=l.max.z+.03;t===`top`?s&&a.y<=l.max.y+.001&&a.y>=l.max.y-i*.4?o.copy(a):o.y=l.max.y-i*.08:s&&a.y>=l.min.y-.001&&a.y<=l.min.y+i*.4?o.copy(a):o.y=l.min.y+i*.05,n!==void 0&&(o.set(0,n,0),o.x=(l.min.x+l.max.x)/2);let d=r.parent,m=new Ue;m.name=e+`_pivot`,m.position.copy(d.worldToLocal(o.clone())),d.add(m),m.updateMatrixWorld(!0),m.attach(r),d.getWorldQuaternion(u).invert();let h={key:e,part:r,pivot:m,axisX:new f(1,0,0).applyQuaternion(u).normalize(),axisZ:new f(0,0,1).applyQuaternion(u).normalize(),at:o,box:l.clone()};return p[e]=h,h}let h=m(`leg_l`,`top`),g=m(`leg_r`,`top`);if(h&&g){let e=(h.at.x+g.at.x)/2,t=new f;for(let n of[h,g])n.pivot.getWorldPosition(t),t.x+=(e-n.at.x)*.08,n.pivot.position.copy(n.pivot.parent.worldToLocal(t)),n.at.x+=(e-n.at.x)*.08;c.updateMatrixWorld(!0)}let _=m(`arm_l`,`top`),v=m(`arm_r`,`top`),y=m(`head`,`bottom`);c.updateMatrixWorld(!0);let b=m(`lantern`,`top`),x=h&&g?m(`body`,`bottom`,(h.at.y+g.at.y)/2):null;c.updateMatrixWorld(!0);let S=e=>e&&e.box.min.y<W.TRAVELLER_HEIGHT*.12?i.staffArmFactor??.4:1,C=S(_),w=S(v);if(b){let e=e=>{if(!e)return!1;for(let t=b.pivot;t;t=t.parent)if(t===e.part)return!0;return e.box.clone().expandByScalar(.09).containsPoint(b.at)};e(_)?C=i.holdArmFactor:e(v)&&(w=i.holdArmFactor)}s.add(c),o.add(s),e.add(o);let T=new f,E=new f(0,0,-1),D=Math.PI,O=0,k=0,A=0,ee=0,te=0,ne=0,re=0,ie=0,ae=0,oe=0,j=0,M=0,se=0,N=0,P=0,F=0,I=0,ce=1,L=!1,R=!1,le=!1,z=.7,ue=0,de=n.collisionRadius??i.radius,fe=typeof n.clearance==`function`?(e,t)=>n.clearance(e,t):(e,t)=>n.isWalkable(e,t)?de:-.05,pe=(e,t)=>{let n=fe(e,t);return n>de?de:n},B=NaN,me=!1,he=0,ge=0,V=1,_e=0,ve=0,ye=1,H={on:!1,done:!1,ix:0,iz:0,t:0,slow:0,flips:0,left:0,ux:0,uz:1,prog:0,hand:1,tx:1,tz:0},be=0,xe=0,Se=0,Ce=de+.22,we=de+.035,Te=(e,t)=>{let n=fe(e,t);return n>Ce?Ce:n};function Ee(e,t){let n=0,r=0,i=0;for(let a=.04;a<.2&&i<1e-4;a+=.06)n=Te(e+a,t)-Te(e-a,t),r=Te(e,t+a)-Te(e,t-a),i=qi(n,r);i<1e-4?Se=0:(be=n/i,xe=r/i,Se=1)}function De(e,t){let n=e*-ye+t*ve,r=me&&n*V<-.2*qi(e,t);return r&&ge<_e||!Oe(e,t)?!1:(r&&(V=-V,_e=Math.min(_e*2,480)),ge=0,!0)}function Oe(e,t){let r=o.position,i=r.x+e,a=r.z+t,s=fe(i,a);return s>=de||(n.strictCollisions?s>B+1e-7:s>=B)||!n.strictCollisions&&s>=.05&&B>=de&&B-s>qi(e,t)+.06?(r.x=i,r.z=a,B=s,!0):!1}function ke(e,t){let n=o.position;if(B!==B&&(B=fe(n.x,n.z)),Oe(e,t))return ge=0,++he>8&&(me=!1,_e=i.stallFlipSteps??24),!0;he=0;let r=qi(e,t);if(r<1e-9)return!1;let a=e/r,s=t/r;ve=a,ye=s,_e===0&&(_e=i.stallFlipSteps??24);let c=.06,l=n.x+a*.04,u=n.z+s*.04,d=pe(l+c,u)-pe(l-c,u),f=pe(l,u+c)-pe(l,u-c),p=qi(d,f);p<1e-4&&(d=pe(n.x+c,n.z)-pe(n.x-c,n.z),f=pe(n.x,n.z+c)-pe(n.x,n.z-c),p=qi(d,f)),p<1e-4&&(d=-a,f=-s,p=1);let m=d/p,h=f/p,g=a*m+s*h,_=a-g*m,v=s-g*h,y=qi(_,v);if(g<0&&y>=.3)me||(V=_*-s+v*a>=0?1:-1);else{if(!me){let e=pe(n.x-s*.3,n.z+a*.3)+pe(n.x-s*.15,n.z+a*.15),t=pe(n.x+s*.3,n.z-a*.3)+pe(n.x+s*.15,n.z-a*.15);e>t+1e-4?V=1:t>e+1e-4&&(V=-1)}_=-h,v=m,(_*-s+v*a)*V<0&&(_=-_,v=-v),y=1}let b=me;me=!0,_/=y,v/=y;let x=r*Math.max(i.slideMin??.6,Math.min(1,y));if(_*a+v*s>-.05&&(De((_+m*.12)*x,(v+h*.12)*x)||De(_*x,v*x)||De((_+m*.35)*x,(v+h*.35)*x)))return!1;for(let e=0;e<2;e++){let t=e===0?V:-V;if(e===1&&b&&ge<_e)break;for(let e=0;e<3;e++){let n=t*(e===0?.6:e===1?1.05:1.45),o=Math.cos(n),c=Math.sin(n),l=r*Math.max(i.slideMin??.6,o);if(De((a*o-s*c)*l,(a*c+s*o)*l))return!1}}return ge++,!1}function U(e,t){e&&e.pivot.quaternion.setFromAxisAngle(e.axisX,t)}function Ae(){let e=Math.sin(k),t=Math.cos(k),n=1-A,r=Math.sin(ee*Yi*i.idleHz),a=Math.sin(ee*Yi*i.idleHz*.63+1.3),c=i.idleSwayDeg*Ji*n;s.position.y=i.hopHeight*A*Math.abs(e),s.rotation.set(te+c*.5*a,i.twistDeg*Ji*A*e,re+i.waddleDeg*Ji*A*e+c*r);let l=i.legSwingDeg*Ji*A*t*ce;U(h,-l),U(g,l);let f=i.armSwingDeg*Ji*A*t,p=c*1.5*a;U(_,f*C+p),U(v,-f*w-p);let m=i.secondaryLag??1.2;U(x,(i.torsoLagDeg??0)*Ji*A*Math.sin(k*2-m)),U(y,i.headNodDeg*Ji*(A*Math.sin(k*2-m-(i.hatLag??.7))+n*.5*r)),b&&(u.setFromAxisAngle(b.axisX,ae),d.setFromAxisAngle(b.axisZ,j),b.pivot.quaternion.multiplyQuaternions(u,d)),o.rotation.y=D,L&&!le&&(s.position.y=R?-ue:0,s.rotation.set(0,0,0),U(h,R?-z:0),U(g,R?-z:0),U(_,R?-.22:0),U(v,R?-.22:0),U(x,0),U(y,0))}function je(){k=0,A=0,te=0,ne=0,re=0,ie=0,ae=0,oe=0,j=0,M=0,se=0,O=0,P=0,B=NaN,me=!1,he=0,ge=0,_e=0,H.on=!1,H.done=!1,H.t=0}let Me={phase:0,blend:0,lean:0,roll:0,hop:0,lanternX:0,lanternZ:0,yawRate:0},Ne={group:o,model:c,rig:s,parts:p,position:o.position,velocity:T,moveDir:E,get heading(){return D},get speed(){return P},get gait(){return Me.phase=k,Me.blend=A,Me.lean=te,Me.roll=re,Me.hop=s.position.y,Me.lanternX=ae,Me.lanternZ=j,Me.yawRate=O,Me.uphill=F,Me.downhill=I,Me.strideScale=ce,Me.riding=L,Me},get collide(){return{c:B,blocked:me,side:V,stall:ge,rounding:H.on,gaveUp:H.done}},canStand(e,t){return n.isWalkable(e,t)},canPass(e,t){return fe(e,t)>=de},groundAt(e,t){return n.heightAt(e,t)||0},intersectSurface(e,t){return n.intersectRay?n.intersectRay(e,t):null},get hasSurface(){return!!n.surface},normalAt(e,t){return n.normalAt?n.normalAt(e,t):{x:0,y:1,z:0}},get riding(){return L},setRidePosition(e,t=null,{seated:n=!1,climbPhase:r=null,seatAngle:i=.7,seatDrop:a=0}={}){if(L=!0,R=n,le=Number.isFinite(r),o.position.copy(e),N=e.y,z=i,ue=a,T.set(0,0,0),P=0,A=le?.75:0,te=le?.1:0,re=0,le&&(k=r,ce=.7),t&&(t.x||t.z)){let e=Math.hypot(t.x,t.z);E.set(t.x/e,0,t.z/e),D=Math.atan2(t.x,t.z)}Ae()},endRide(){L=!1,R=!1,le=!1,ce=1,N=o.position.y,je(),Ae()},update(e,t){if(!(e>0))return;if(ee+=e,L){Ae();return}let r=t&&t.x||0,a=t&&t.z||0,s=n.iceSlope?.(o.position.x,o.position.z)||0;!r&&!a&&s>0&&(r=Math.min(.8,s*1.4));let c=qi(r,a);c>1&&(r/=c,a/=c);let l=i.speed*(r<0&&s*-r>Math.tan(Math.PI/12)?.35:1)*(it.speedMul||1)*(n.speedFactor?n.speedFactor(o.position.x,o.position.z,r,a):1),u=r,d=a,f=l;if(i.round!==!1){let t=o.position,n=c>1?1:c;if((n<.5||(H.on||H.done)&&r*H.ux+a*H.uz<.92*n)&&(H.on=!1,H.done=!1,H.t=0),H.done&&t.x*H.ux+t.z*H.uz>H.prog+.15&&(H.done=!1),!H.on&&!H.done&&n>=.5){let o=r*H.ix+a*H.iz>.92*n;H.ix=r/n,H.iz=a/n,o&&me&&P<.15*i.speed&&pe(t.x+H.ix*.1,t.z+H.iz*.1)<de?H.t+=e:H.t=0,H.t>=(i.roundAfter??.3)&&(H.on=!0,H.t=0,H.slow=0,H.flips=0,H.left=i.roundMax??4,H.ux=r/n,H.uz=a/n,H.prog=t.x*H.ux+t.z*H.uz,Ee(t.x+H.ux*.04,t.z+H.uz*.04),Se===0&&(be=-H.ux,xe=-H.uz),H.hand=(-xe*-H.uz+be*H.ux)*V>=0?1:-1,H.tx=-xe*H.hand,H.tz=be*H.hand)}if(H.on){let o=Te(t.x,t.z);Ee(t.x,t.z);let s,c;if(Se>0&&o<Ce){H.tx=-xe*H.hand,H.tz=be*H.hand;let e=(we-o)/de*2.5;e<-.8?e=-.8:e>1.2&&(e=1.2),s=H.tx+be*e,c=H.tz+xe*e}else s=H.tx*.75+H.ux*.65,c=H.tz*.75+H.uz*.65;let p=qi(s,c)||1;u=s/p*n,d=c/p*n,f=l*(i.roundSpeed??.8),t.x*H.ux+t.z*H.uz>H.prog+.15&&pe(t.x+H.ux*.14,t.z+H.uz*.14)>=de-.001&&pe(t.x+H.ux*.28,t.z+H.uz*.28)>=de-.001?(H.on=!1,u=r,d=a,f=l):(P<.12*i.speed?(H.slow+=e,H.slow>.45&&(H.flips++===0?(H.hand=-H.hand,H.tx=-H.tx,H.tz=-H.tz,H.slow=0):(H.on=!1,H.done=!0))):H.slow=0,H.left-=P*e,H.left<=0&&(H.on=!1,H.done=!0))}}let p=T.x,m=T.z,h=u*f-T.x,g=d*f-T.z,_=qi(h,g),v=i.accel*e;_<=v?(T.x=u*f,T.z=d*f):(T.x+=h/_*v,T.z+=g/_*v);let y=0,b=qi(T.x,T.z);if(c>.05||b>.5){let t=(c>.05?Math.atan2(u,d):Math.atan2(T.x,T.z))-D;t=Math.atan2(Math.sin(t),Math.cos(t)),y=t*(1-Math.exp(-i.turnRate*e)),D+=y,D>Math.PI?D-=Yi:D<-Math.PI&&(D+=Yi)}O+=(y/e-O)*(1-Math.exp(-20*e));let x=o.position,S=x.x,C=x.z,w=0,R=(p+T.x)*.5,le=(m+T.z)*.5,z=qi(R,le);if(z>1e-4||b>1e-4){let t=z*e,n=Math.max(1,Math.ceil(t/.03)),r=R*e/n,i=le*e/n,a=!0;B=NaN;for(let e=0;e<n;e++)ke(r,i)||(a=!1);let o=x.x-S,s=x.z-C;w=qi(o,s),a||(T.x=o/e,T.z=s/e)}else T.x=0,T.z=0;let ue=w;n.continuousSurface&&w>0&&(w=Math.hypot(w,n.heightAt(x.x,x.z)-n.heightAt(S,C))),P=w/e,P>.2&&E.set((x.x-S)/ue,0,(x.z-C)/ue);let fe=n.heightAt(x.x,x.z)||0;n.continuousSurface?N=fe:N+=(fe-N)*(1-Math.exp(-i.heightRate*e)),Math.abs(fe-N)<1e-4&&(N=fe),x.y=N;let he=n.layout&&n.terrainAt?n.terrainAt(x.x,x.z):null,ge=ue>1e-8?-(x.z-C)/ue:0,_e=he&&Math.abs(he.grade)>.01?1:0;F=_e*Math.max(0,ge),I=_e*Math.max(0,-ge),ce=1-.28*F;let ve=Math.min(1,P/i.speed),ye=Math.min(1,ve/.55);if(A+=(ye-A)*(1-Math.exp(-i.gaitRate*e)),A<1e-4&&ye===0&&(A=0),w>1e-6){let e=k;k+=w/(i.stepLength*(1-.2*F))*Math.PI;let t=-1;e<Math.PI&&k>=Math.PI&&(t=1),k>=Yi&&(k-=Yi,t=0),t>=0&&P>.3&&nt.emit(`step`,{x:x.x,y:x.y,z:x.z,dirX:E.x,dirZ:E.z,foot:t,speed:P,surface:n.surfaceAt?n.surfaceAt(x.x,x.z):`grass`})}else if(k!==0){let t=Math.round(k/Math.PI)*Math.PI;k+=(t-k)*(1-Math.exp(-14*e)),Math.abs(t-k)<.001&&(k=t>=Yi?0:t)}let De=Math.sin(D),Oe=Math.cos(D),U=T.x*De+T.z*Oe,je=Math.max(-i.accel,Math.min(i.accel,(U-se)/e));se=U;let Me=Math.max(-i.accel,Math.min(i.accel,P*O)),Ne=F||I?Ji*(8*F-4*I)*Math.min(1,P/.35):i.leanDeg*Ji*Math.max(-.4,Math.min(1,U/i.speed)),Pe=i.turnLeanDeg*Ji,Fe=Math.max(-Pe,Math.min(Pe,-O*i.turnLeanGain))*ve,Ie=Yi*i.leanHz,Le=Yi*i.lanternHz,Re=i.lanternDrive*je+i.lanternGaitDeg*Ji*A*Math.sin(k),ze=-i.lanternDrive*Me+i.lanternGaitDeg*.6*Ji*A*Math.cos(k),Be=Math.max(1,Math.ceil(e*120)),Ve=e/Be;for(let e=0;e<Be;e++)ne+=(Ie*Ie*(Ne-te)-2*i.leanDamping*Ie*ne)*Ve,te+=ne*Ve,ie+=(Ie*Ie*(Fe-re)-1.2*Ie*ie)*Ve,re+=ie*Ve,oe+=(Le*Le*(Re-ae)-2*i.lanternDamping*Le*oe)*Ve,ae+=oe*Ve,M+=(Le*Le*(ze-j)-2*i.lanternDamping*Le*M)*Ve,j+=M*Ve;let W=i.lanternMaxDeg*Ji;ae>W?(ae=W,oe=0):ae<-W&&(ae=-W,oe=0),j>W?(j=W,M=0):j<-W&&(j=-W,M=0),Ae()},teleport(e,t,r,i){if(L=!1,R=!1,le=!1,F=0,I=0,ce=1,N=n.heightAt(e,t)||0,o.position.set(e,N,t),T.set(0,0,0),je(),r!==void 0&&(r||i)){let e=qi(r,i);E.set(r/e,0,i/e),D=Math.atan2(E.x,E.z)}Ae()},dispose(){e.remove(o)}};return Ae(),Ne}var ea=(e,t)=>Math.sqrt(e*e+t*t),ta={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},na=[.6,1.2,1.75];function ra(e){let t=Yn(108517),n=[],r=(e,t,r,i,a,o)=>{let s=r-e,c=i-t,l=ea(s,c)||1,u=-c/l,d=s/l;n.push(e+u*a,0,t+d*a,r+u*o,0,i+d*o,r-u*o,0,i-d*o,e+u*a,0,t+d*a,r-u*o,0,i-d*o,e-u*a,0,t-d*a)},i=e*.085;for(let n=0;n<9;n++){let a=n/9*Math.PI*2+(t()-.5)*.12,o=Math.PI*2/9*(.5+t()*.16),s=e*(.96+t()*.08);for(let e=0;e<3;e++){let n=a+o*e/3,c=a+o*(e+1)/3,l=s*(1+(t()-.5)*.03),u=s*(1+(t()-.5)*.03);r(Math.cos(n)*l,Math.sin(n)*l,Math.cos(c)*u,Math.sin(c)*u,i*(.75+t()*.5),i*(.75+t()*.5))}}let a=e*.2;r(-a,-a*.9,a,a*1.05,i*.9,i*.7),r(-a*.95,a,a*1.05,-a*.9,i*.8,i*.95);let o=new Ce;o.setAttribute(`position`,new N(n,3));let s=new Float32Array(n.length);for(let e=1;e<s.length;e+=3)s[e]=1;return o.setAttribute(`normal`,new S(s,3)),o}function ia({domElement:e,camera:t,traveller:n,surface:r=null}){let i=W.player,a=new Set,o={x:0,z:0},c=new Ne,l=new s,u=new se(new f(0,1,0),0),d=new f,p=typeof n.canStand==`function`?n.canStand:()=>!0,m=typeof n.canPass==`function`?n.canPass:p,h=i.routeCell??.15,g=Math.max(16,Math.round((i.routeSpan??12)/h)|1),_=g*g,v=new Int8Array(_),y=new Float32Array(_),b=new Int32Array(_),x=new Uint8Array(_),S=new Int32Array(_*4),w=new Float32Array(_*4),T=0,E=0,D=0,O=[],k=0,A=null,ee=0,te=[1,-1,0,0,1,1,-1,-1],ne=[0,0,1,-1,1,-1,1,-1];function re(e,t){let n=T++;for(;n>0;){let e=n-1>>1;if(w[e]<=t)break;S[n]=S[e],w[n]=w[e],n=e}S[n]=e,w[n]=t}function ie(){let e=S[0],t=S[--T],n=w[T],r=0;for(;;){let e=r*2+1;if(e>=T||(e+1<T&&w[e+1]<w[e]&&e++,w[e]>=n))break;S[r]=S[e],w[r]=w[e],r=e}return S[r]=t,w[r]=n,e}function ae(e){let t=v[e];return t<0&&(t=+!!m(E+e%g*h,D+(e/g|0)*h),v[e]=t),t===1}function oe(e,t,n,r){let i=ea(n-e,r-t),a=Math.max(1,Math.ceil(i/.06));for(let i=1;i<=a;i++){let o=i/a;if(!m(e+(n-e)*o,t+(r-t)*o))return!1}return!0}function j(e,t,n,r){O.length=0,k=0,E=(e+n)/2-(g-1)/2*h,D=(t+r)/2-(g-1)/2*h;let i=Math.round((e-E)/h),a=Math.round((t-D)/h),o=Math.round((n-E)/h),s=Math.round((r-D)/h);if(i<0||a<0||i>=g||a>=g||o<0||s<0||o>=g||s>=g)return!1;v.fill(-1),x.fill(0),T=0;let c=a*g+i,l=s*g+o;if(v[c]=1,!ae(l)){let e=-1,t=1e9;for(let n=-3;n<=3;n++)for(let r=-3;r<=3;r++){let i=o+r,a=s+n;if(i<0||a<0||i>=g||a>=g)continue;let c=r*r+n*n;c<t&&ae(a*g+i)&&(t=c,e=a*g+i)}if(e<0)return!1;l=e}let u=l%g,d=l/g|0;y[c]=0,b[c]=-1,x[c]=1,re(c,ea(i-u,a-d));let f=!1,m=c,_=ea(i-u,a-d),S=_;for(;T>0;){let e=ie();if(x[e]===2)continue;if(x[e]=2,e===l){f=!0;break}let t=e%g,n=e/g|0,r=ea(t-u,n-d);r<_&&(_=r,m=e);for(let r=0;r<8;r++){let i=t+te[r],a=n+ne[r];if(i<0||a<0||i>=g||a>=g)continue;let o=a*g+i;if(x[o]===2||!ae(o)||r>=4&&(!ae(n*g+i)||!ae(a*g+t)))continue;let s=y[e]+(r>=4?1.4142:1);x[o]===1&&s>=y[o]||(y[o]=s,b[o]=e,x[o]=1,re(o,s+ea(i-u,a-d)))}}if(!f){if(S-_<3)return!1;l=m}let C=[];for(let e=l;e>=0;e=b[e])C.push(e);C.reverse();let w=e=>E+e%g*h,A=e=>D+(e/g|0)*h,ee=e,j=t,M=0;for(;M<C.length-1;){let e=C.length-1;for(;e>M+1&&!oe(ee,j,w(C[e]),A(C[e]));)e--;ee=w(C[e]),j=A(C[e]),O.push(ee,j),M=e}return l===s*g+o&&p(n,r)&&oe(ee,j,n,r)&&O.push(n,r),O.length>0}let M=null,N=null,P=null,F=!1,I=0,ce=0,L=1/0,R=0,le=0,z=0,ue=0,de=-1,fe=W.palette||{},pe=new we({color:fe.ink||fe.brown||`#5A3A28`,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2}),B=new C(ra(i.markerSize),pe);B.name=`target-mark`,B.visible=!1,B.renderOrder=5,B.matrixAutoUpdate=!0;let me=-1,he=-1;B.onBeforeRender=()=>{let e=it.time,t=Math.min(1,Math.max(0,(e-me)/.1));he>=0&&(t*=Math.max(0,1-(e-he)/Math.max(.01,i.markerFade))),de>=0&&e-de>.5&&(t=0),pe.opacity=t*i.markerOpacity,t<=0&&(he>=0||e-de>.5)&&e>me+.1&&(B.visible=!1)};let ge=n.group&&n.group.parent;ge&&ge.add(B);function V(e,t){let r=typeof n.groundAt==`function`?n.groundAt(e,t):0;if(B.position.set(e,r+.012,t),B.rotation.y=(e*12.9898+t*78.233)%1*Math.PI,n.hasSurface){let r=n.normalAt(e,t);B.quaternion.setFromUnitVectors(new f(0,1,0),new f(r.x,r.y,r.z))}}function _e(e,t){V(e,t),(!B.visible||he>=0)&&(me=it.time),he=-1,pe.opacity=0,B.visible=!0}function ve(){B.visible&&he<0&&(he=it.time)}function ye(){F||(F=!0,nt.emit(`input:first`,{}))}function H(){M=null,N=null,R=0,O.length=0,A=null,ve()}function be(e,t,i){if(!p(e,t)){let r=n.position.x,i=n.position.z,a=ea(r-e,i-t),o=Math.min(60,Math.floor(a/.08));for(let n=1;n<=o;n++){let o=n*.08/a,s=e+(r-e)*o,c=t+(i-t)*o;if(p(s,c)){e=s,t=c;break}}}M?(M.x=e,M.z=t):M={x:e,z:t},N=r?r.pageAt(e,t):null,I=0,ce=0,L=1/0,i||(R=0,le=0),(!i||A&&ea(e-A.x,t-A.z)>.3)&&(O.length=0,A=null,ee=0),_e(e,t),(!i||ea(e-z,t-ue)>.25)&&(z=e,ue=t,nt.emit(`input:target`,{x:e,z:t}))}function xe(){if(!r||!N||!M)return;let e=r.sample(N.u,N.v).position;Math.abs(M.x-e.x)+Math.abs(M.z-e.z)>1e-8&&(M.x=e.x,M.z=e.z,O.length=0,A=null,k=0,ee=0,L=1/0,ce=0),V(e.x,e.z)}function Se(r,i){let a=e.getBoundingClientRect();a.width<=0||a.height<=0||(l.set((r.clientX-a.left)/a.width*2-1,-((r.clientY-a.top)/a.height)*2+1),c.setFromCamera(l,t),(n.hasSurface?n.intersectSurface(c.ray,d):c.ray.intersectPlane(u,d))&&be(d.x,d.z,i))}let Ce=!1,Te=!1,Ee=!1,De=()=>{it.speedMul=Ce?W.player.runMul??1.8:Te?W.player.slowMul??.6:1};window.addEventListener(`keydown`,e=>{e.key===`Shift`&&(Ce=!0,De()),e.key===`Control`?e.repeat||(Ee=!0):Ee=!1}),window.addEventListener(`keyup`,e=>{e.key===`Shift`&&(Ce=!1,De()),e.key===`Control`&&Ee&&(Ee=!1,Te=!Te,De())});let Oe=e=>{!ta[e.code]||e.metaKey||e.ctrlKey||e.altKey||(e.preventDefault(),ye(),a.add(e.code),M&&H())},ke=e=>{a.delete(e.code)},U=()=>{a.clear(),P=null,Ce=!1,Ee=!1,De()},Ae=()=>{document.hidden&&U()},je=t=>{if((t.pointerType!==`mouse`||t.button===0)&&(P===null||t.pointerId===P)){ye(),P=t.pointerId;try{e.setPointerCapture(t.pointerId)}catch{}Se(t,!1)}},Me=e=>{P!==null&&e.pointerId===P&&Se(e,!0)},Pe=t=>{if(P!==null&&t.pointerId===P){P=null;try{e.releasePointerCapture(t.pointerId)}catch{}}},Fe=e=>{e.preventDefault()},Ie=e.style;Ie.touchAction=`none`,Ie.userSelect=`none`,Ie.webkitUserSelect=`none`,Ie.webkitTouchCallout=`none`,Ie.webkitTapHighlightColor=`transparent`,Ie.outline=`none`,window.addEventListener(`keydown`,Oe),window.addEventListener(`keyup`,ke),window.addEventListener(`blur`,U),document.addEventListener(`visibilitychange`,Ae),e.addEventListener(`pointerdown`,je),window.addEventListener(`pointermove`,Me),window.addEventListener(`pointerup`,Pe),window.addEventListener(`pointercancel`,Pe),e.addEventListener(`contextmenu`,Fe),e.addEventListener(`selectstart`,Fe),e.addEventListener(`dragstart`,Fe);function Le(e,t,n,r,i){return p(e+n*i,t+r*i)&&p(e+n*i*.5,t+r*i*.5)}return{get target(){return M},get pageAnchor(){return N?{...N}:null},held(e){return a.has(e)},clearTarget(){M&&H()},walkTo(e,t){be(e,t,!1),B.visible=!1},mark:B,getInput(e){xe(),de=it.time;let r=0,s=0;for(let e of a)r+=ta[e][0],s+=ta[e][1];if(r||s){let e=ea(r,s),n=t.matrixWorld.elements,i=n[0],a=n[2],c=ea(i,a);return c>.5?(i/=c,a/=c):(i=1,a=0),o.x=(r*i-s*a)/e,o.z=(r*a+s*i)/e,o}if(o.x=0,o.z=0,!M)return o;let c=n.position.x,l=n.position.z,u=M.x-c,d=M.z-l,f=ea(u,d);if(f<i.arriveRadius||e>0&&(n.speed<i.speed*.15?I+=e:I=0,I>.35&&O.length>0&&(O.length=0),f<L-.02?(L=f,ce=0):ce+=e,I>=i.targetStuckTime||ce>=i.targetNoProgressTime))return H(),o;let p=u/f,m=d/f,h=!1;if(O.length>0){for(;k<O.length-2&&ea(O[k]-c,O[k+1]-l)<.12;)k+=2;for(;k<O.length-2&&oe(c,l,O[k+2],O[k+3]);)k+=2;let e=O[k]-c,t=O[k+1]-l,n=ea(e,t);if(k>=O.length-2&&n<i.arriveRadius){if(ea(O[k]-M.x,O[k+1]-M.z)>.001)return H(),o;O.length=0}else n>1e-4&&(p=e/n,m=t/n,h=!0)}let g=Math.min(i.targetProbe,f);if(!h){if(Le(c,l,p,m,g)&&(f>1.2||oe(c,l,M.x,M.z)))R!==0&&e>0&&(le-=e,le<=0&&(R=0));else if(it.time>=ee&&j(c,l,M.x,M.z)){A={x:M.x,z:M.z},I=0,ce=0,L=1/0;let e=O[0]-c,t=O[1]-l,n=ea(e,t);n>1e-4&&(p=e/n,m=t/n),h=!0}else{it.time>=ee&&(ee=it.time+.5);let e=Math.atan2(p,m),t=!1;for(let n=0;n<2&&!t;n++){let r=n===0?R||1:-(R||1);for(let n=0;n<na.length;n++){let a=e+r*na[n],o=Math.sin(a),s=Math.cos(a);if(Le(c,l,o,s,i.targetProbe)){p=o,m=s,R=r,le=.3,t=!0;break}}}}}h&&(ce=0);let _=Math.max(.14,Math.min(1,Math.sqrt(2*i.accel*.5*Math.max(0,f-i.arriveRadius*.5))/i.speed));return o.x=p*_,o.z=m*_,o},dispose(){window.removeEventListener(`keydown`,Oe),window.removeEventListener(`keyup`,ke),window.removeEventListener(`blur`,U),document.removeEventListener(`visibilitychange`,Ae),e.removeEventListener(`pointerdown`,je),window.removeEventListener(`pointermove`,Me),window.removeEventListener(`pointerup`,Pe),window.removeEventListener(`pointercancel`,Pe),e.removeEventListener(`contextmenu`,Fe),e.removeEventListener(`selectstart`,Fe),e.removeEventListener(`dragstart`,Fe),B.parent&&B.parent.remove(B),B.geometry.dispose(),pe.dispose()}}}var aa=new He,oa=new a,sa=W.spring.wind||{enabled:!1},ca=Math.PI/180,la=(sa.directionDeg??30)*ca,ua=Math.cos(la),da=Math.sin(la),fa=Math.cos(la+.9),pa=Math.sin(la+.9),ma=2*Math.PI/(sa.gustLength??14),ha=2*Math.PI/(sa.gustPeriod??9),ga=2*Math.PI/(sa.gust2Length??8),_a=2*Math.PI/(sa.gust2Period??5.3),va=.32,ya=.18,ba=sa.gustWarp??1.7,xa=2*Math.PI/(sa.flutterLength??5),Sa=e=>e?new RegExp(e,`i`):null,Ca=Sa(sa.loose),wa=Sa(sa.rigid),Ta=Sa(sa.stiff);function Ea(e,t){let n=(Math.imul(e+1,2654435761)^Math.imul(t|0,2246822507))>>>0;return n^=n>>>15,n=Math.imul(n,739982445)>>>0,n^=n>>>12,n=Math.imul(n,695872825)>>>0,n^=n>>>15,(n>>>0)/4294967296}function Da(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t|0}function Oa(e){let t=e.userData,n=t.restQuaternion;if(n&&n.isQuaternion)return n;let r=new He;return Array.isArray(n)&&n.length===4?r.fromArray(n):n&&typeof n==`object`&&n._x!==void 0?r.set(n._x,n._y,n._z,n._w):n&&typeof n==`object`&&n.x!==void 0?r.set(n.x,n.y,n.z,n.w):r.copy(e.quaternion),t.restQuaternion=r,r}function ka(e,t={}){let n=W.spring,r=n.maxStep,i=Da(String(t.tileId??e.userData.tileId??``)),a=[],o=new Map;e.traverse(t=>{let r=t.userData;if(!r||!r.hinge)return;let s=Oa(t),c=r.size;if(c===void 0){let e=aa.copy(t.quaternion);t.quaternion.copy(s),oa.setFromObject(t),t.quaternion.copy(e),c=Math.min(1,Math.max(.05,(oa.max.y-oa.min.y)/z)),Number.isFinite(c)||(c=.3),r.size=c}let l=null;for(let n=t.parent;n;n=n.parent){if(o.has(n)){l=o.get(n);break}if(n===e)break}let u=a.length,d=Math.min(1,Math.max(0,(c-n.sizeSmall)/(n.sizeLarge-n.sizeSmall))),f=Math.max(.25,r.stiffness??1),p=(n.freqSmall+(n.freqLarge-n.freqSmall)*d)*Math.sqrt(f)*(1+(Ea(u,i)*2-1)*n.jitter),m=Math.min(2.5,Math.max(.2,(r.wobble??1)*(n.wobble/.06)*(1+(n.wobbleLarge-1)*d))),h=Ea(u,i+13),g=2*Math.PI*n.flutterHz*p**+n.flutterSizePower*(1+(Ea(u,i+7)*2-1)*n.jitter),_=Math.min(1,Math.max(0,r.delay??0)),v={node:t,rest:s,foldAngle:r.foldAngle??Math.PI/2,delay:_,layer:r.layer??0,stiffness:f,wobble:r.wobble??1,size:c,parent:l,freqScale:p,kUp:n.stiffness*p*p,cUp:n.damping*p*(1+(n.dampingLarge-1)*d),kDn:n.downStiffness*p*p,cDn:n.downDamping*p,gDn:n.downPull*p*p,wLsq:g*g,cL:2*(n.flutterDamping/Math.sqrt(m))*g,dragL:n.flutterDrag/Math.sqrt(m),fricL:n.flutterFriction*p*(1+(n.flutterFrictionLarge-1)*d),twist:n.twist*(h<.5?-1:1)*(.55+.45*Math.abs(h*2-1))*(.6+.4*d),kN:n.nestedStiffness,aN:n.nestedMaxAccel+.5-.5,cN:2*n.nestedDamping*Math.sqrt(n.nestedStiffness),tUp:0,tDown:0,p:0,v:0,m:0,mPrev:0,locked:!1,sw:0,swAmp:0,swHz:0,swPh:0,swTwist:0,swRock:0,lx:0,lz:0,nx:0,nz:1,spin:null,spinPh:0,tgt:0,started:!0,atRest:!0};o.set(t,v),a.push(v)});let s=0;for(let e of a)e.tUp=e.delay*n.staggerSpan,e.parent&&e.tUp<e.parent.tUp+n.nestedLag&&(e.tUp=e.parent.tUp+n.nestedLag),e.tUp>s&&(s=e.tUp);for(let e of a)e.tDown=s-e.tUp;let c=[];if(sa.enabled){let e=(sa.minDeg??.5)*ca,t=(sa.maxDeg??1.9)*ca;for(let n=0;n<a.length;n++){let r=a[n];if(r.parent!==null)continue;let o=r.node;for(let e=0;e<o.children.length;e++)o.children[e].userData&&o.children[e].userData.spin&&(r.spin=o.children[e]);let s=aa.copy(o.quaternion);o.quaternion.copy(r.rest),oa.setFromObject(o),o.quaternion.copy(s);let l=oa.max.y-oa.min.y,u=Math.max(oa.max.x-oa.min.x,oa.max.z-oa.min.z,.001),d=Math.min(1,Math.max(0,(l-sa.tallLo)/(sa.tallHi-sa.tallLo))),f=Math.min(1,Math.max(0,(l/u-sa.thinLo)/(sa.thinHi-sa.thinLo))),p=String(o.name||``).replace(/^.*__/,``),m=Ca&&Ca.test(p)?sa.looseMul:wa&&wa.test(p)?sa.rigidMul:Ta&&Ta.test(p)?sa.stiffMul:1,h=Number.isFinite(l)?(e+(t-e)*(d*.55+f*.45))*m*(o.userData.sway??1):0;h<(sa.cutoffDeg??.08)*ca&&(h=0),r.swAmp=h,r.swHz=2*Math.PI*(sa.hzSmall+(sa.hzLarge-sa.hzSmall)*d)*(.85+.3*Ea(n,i+31)),r.swPh=Ea(n,i+37)*Math.PI*2,r.swTwist=(Ea(n,i+41)<.5?-1:1)*(sa.twist??.5)*(.6+.4*Ea(n,i+43)),r.swRock=h>0?(o.userData.rock??0)*(Ea(n,i+53)<.5?-1:1):0,r.swRock!==0&&(r.swHz*=.45),r.lx=o.position.x,r.lz=o.position.z;let g=r.rest;r.nx=2*(g._x*g._z+g._w*g._y),r.nz=1-2*(g._x*g._x+g._y*g._y),r.spinPh=Ea(n,i+47)*Math.PI*2,(h>0||r.spin!==null)&&c.push(r)}}let l=c.length,u=Math.max(.001,sa.fadeIn??1.2),d=(sa.limitDeg??2.5)*ca,f=!1,p=0,m=0,h=new Float64Array(4),g=0,_=!0,v=a.length,y=n.settleEps,b=n.settleEps*12,x=new Float64Array(2*v);for(let e=0;e<v;e++)x[e]=a[e].tUp-1e-9,x[v+e]=a[e].tDown-1e-9;function S(e,t,n){let r=e.rest,i=(e.foldAngle*(1-t)+e.sw)*.5,a=Math.sin(i),o=Math.cos(i),s=r._x*o+r._w*a,c=r._y*o+r._z*a,l=r._z*o-r._y*a,u=r._w*o-r._x*a,d=(e.locked&&t!==1?e.twist*(t-1):0)+e.sw*e.swTwist;if(d!==0){let e=d*.5,t=Math.sin(e),n=Math.cos(e),r=s*n-l*t,i=c*n+u*t,a=l*n+s*t;u=u*n-c*t,s=r,c=i,l=a}if(e.swRock!==0&&e.sw!==0){let t=e.sw*e.swRock*.5,n=Math.sin(t),r=Math.cos(t),i=s*r+c*n,a=c*r-s*n,o=l*r+u*n;u=u*r-l*n,s=i,c=a,l=o}let f=e.node.quaternion;n?f.set(s,c,l,u):(f._x=s,f._y=c,f._z=l,f._w=u)}function C(e){for(let t=0;t<v;t++){let n=a[t];n.p=n.m=n.mPrev=e,n.v=0,n.locked=e>=1,n.started=!0,n.atRest=!0,n.tgt=+(e>=.5),n.sw=0,S(n,e,!0)}p=+(e>=.5),h[1]=e,h[0]=0,h[2]=0,f=!1,_=!0}C(0);function w(n){let r=typeof t.position==`function`?t.position():e.position,i=r.x,a=r.z;nt.emit(`fold`,{x:i,z:a,dir:n.tgt?`up`:`down`,tileId:t.tileId??e.userData.tileId??`unknown`,size:n.size,pan:G(i,a),layer:n.layer})}function T(e){let t,i=e.parent;e.tgt===1?(!e.locked&&e.m>=1&&(e.locked=!0),t=e.locked?-e.wLsq*(e.m-1)-(e.cL+e.dragL*Math.abs(e.v)+e.fricL/(Math.abs(e.v)+.05))*e.v:i!==null&&i.tgt===1&&i.started&&!i.atRest?Math.max(-e.aN,Math.min(e.aN,e.kN*(i.m-e.m)+e.cN*(i.v-e.v))):e.kUp*(1-e.m)-e.cUp*e.v):i!==null&&i.tgt===0&&i.started&&!i.atRest&&e.m<=1&&i.m<=1?t=Math.max(-e.aN,Math.min(e.aN,e.kN*(i.m-e.m)+e.cN*(i.v-e.v))):(t=-e.kDn*e.m-e.cDn*e.v-e.gDn,e.v>0&&(t-=e.cUp*e.v*(e.m<1?e.m:1)),e.m>1&&(t-=e.wLsq*(e.m-1)+e.cL*e.v)),e.mPrev=e.m,e.v+=t*r,e.m+=e.v*r,e.m<=0&&e.tgt===0?(e.m=0,e.v=e.v<-n.minBounceSpeed*e.freqScale?-e.v*n.restitution:0,e.v===0&&(e.atRest=!0)):e.m<0&&(e.m=0,e.v<0&&(e.v=0)),e.tgt===1&&Math.abs(e.m-1)<y&&Math.abs(e.v)<b&&(e.m=1,e.v=0,e.atRest=!0)}return{flaps:a,info:t,get target(){return p},get progress(){return h[1]},get settled(){return _},setTarget(e,t=0){if(e=+!!e,e===p)return;p=e,m=0,g=t>0?t:0;let n=!1;for(let t=0;t<v;t++){let r=a[t];r.tgt===e?(r.started=!0,r.atRest||(n=!0)):(r.started=!1,n=!0)}_=!n,v===0&&(h[1]=e)},snap:C,sway:c,applyWind(t,n,r,i,a){if(l===0)return;let o=n>=0&&_&&p===1,s=0;o&&((!f||t<h[3])&&(f=!0,h[3]=t-h[2]*u),s=(t-h[3])/u,s>1&&(s=1),h[2]=s);let m=e.position.x,g=e.position.z;for(let e=0;e<l;e++){let l=c[e],u=m+i*l.lx+a*l.lz,f=g-a*l.lx+i*l.lz,p=u*ua+f*da,h=p*ma-t*ha+ba*Math.sin((f*ua-u*da)*ma*.6),_=(u*fa+f*pa)*ga-t*_a;if(l.spin!==null&&r>0){let e=(l.spinPh+r*sa.spinSpeed*(t+sa.spinGust*(2*va/ha*Math.cos(h)+2*ya/_a*Math.cos(_))))*.5,n=l.spin.quaternion;n._x=0,n._y=0,n._z=Math.sin(e),n._w=Math.cos(e)}if(o&&l.swAmp>0){let e=.5+va*Math.sin(h)+ya*Math.sin(_),r=.35+.65*e,o=l.swHz*t+l.swPh-p*xa,c=(i*l.nx+a*l.nz)*ua+(i*l.nz-a*l.nx)*da,u=l.swAmp*n;u>d&&(u=d),l.sw=u*s*(.5*(e-.3)*c+r*(.55*Math.sin(o)+.1*Math.sin(2.31*o+1.7))),S(l,l.p,!1)}}},update(e){if(_||!(e>0))return;f=!1;let t=h[2]>0?Math.exp(-e/(sa.release??.22)):1;h[2]>0&&(h[2]*=t,h[2]<1e-4&&(h[2]=0));let i=h[0]+e,o=Math.floor(i/r+1e-7)|0;o>n.maxSubSteps&&(o=n.maxSubSteps,i=o*r),i-=o*r,i<0&&(i=0),h[0]=i;let s=i/r,c=p===1,l=m*r-g,u=!0,d=0;for(let e=1;e<=o;e++){let t=l+e*r;for(let e=0;e<v;e++){let r=a[e];r.atRest&&r.started||(!r.started&&t>=x[c?e:v+e]&&(r.started=!0,r.tgt=p,p===0&&r.atRest&&r.m>=1&&(r.v=n.downAnticipation*r.freqScale),r.atRest=!1,r.locked=!1,w(r)),r.atRest||T(r))}}for(let e=0;e<v;e++){let n=a[e],r=n.sw!==0;r&&(n.sw=h[2]>0?n.sw*t:0),n.atRest?(n.started||(u=!1),n.p!==n.m||n.mPrev!==n.m?(n.p=n.mPrev=n.m,S(n,n.p,!0)):r&&S(n,n.p,!1)):(u=!1,n.p=n.mPrev+(n.m-n.mPrev)*s,S(n,n.p,!1)),d+=n.p}m=m+o|0,v>0&&(h[1]=d/v),u&&(_=!0,h[1]=p,h[0]=0)}}}var Aa=/^(bush|tuft|flowers|fern|desert_flowers|thorn|snowbush|mushrooms)/;function ja(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function Ma(e,t){let n=W.world.cards;if(!n||n.enabled===!1||!(n.thin>0)||!Aa.test(t))return!1;let r=vn[e]&&vn[e].tags,i=((r&&r.includes(`house`)?n.thinHouse:n.thin)||0)*100;return(Math.imul(ja(e+`/`+t)^2654435769,2654435761)>>>0>>>8)%100<i}var Na=32,Pa=5,Fa=31,Ia=2147483647,La=kr.length,Ra=`
vec3 biomeTint(vec3 c, vec4 r0, vec4 r1, vec4 r2, float k) {
  vec3 t = max(vec3(dot(r0.xyz, c) + r0.w, dot(r1.xyz, c) + r1.w, dot(r2.xyz, c) + r2.w), 0.0);
  // look pass: very dark printed / cut pieces (wood posts, trunks, ink lines) keep their own colour, so a pale
  // biome tint cannot wash them into ghosts (snow lantern post). Only active for non-identity transforms (k > 0).
  float dk = (1.0 - smoothstep(0.05, 0.2, dot(c, vec3(0.2126, 0.7152, 0.0722)))) * step(0.001, k);
  return mix(t, c, max(smoothstep(0.03, 0.14, min(c.g, c.b) - c.r) * k, dk * 0.85));
}
// the printed ground: no dark-keep (the inked grass ticks of the shared tiles must sink into snow / sand)
vec3 biomeTintGround(vec3 c, vec4 r0, vec4 r1, vec4 r2, float k) {
  vec3 t = max(vec3(dot(r0.xyz, c) + r0.w, dot(r1.xyz, c) + r1.w, dot(r2.xyz, c) + r2.w), 0.0);
  return mix(t, c, smoothstep(0.03, 0.14, min(c.g, c.b) - c.r) * k);
}
`,za={};function Ba(e){if(za[e])return za[e];let t=W.world.biomeTintEnabled!==!1&&W.world.biomeTint||{},n=[],r=[],i=[.2126,.7152,.0722],a=new d;for(let o=0;o<La;o++){let s=kr[o]!==`heartland`&&t[kr[o]]&&t[kr[o]][e]||{},c=+s.amount||0,l=s.sat===void 0?1:+s.sat,u=s.mul===void 0?1:+s.mul,d=s.gain===void 0?1:+s.gain,f=+s.lift||0,p=(+s.hue||0)*Math.PI/180;a.set(s.tint||`#ffffff`);let m=[a.r,a.g,a.b],h=Math.cos(p),g=Math.sin(p),v=[[.213+h*.787-g*.213,.715-h*.715-g*.715,.072-h*.072+g*.928],[.213-h*.213+g*.143,.715+h*.285+g*.14,.072-h*.072-g*.283],[.213-h*.213-g*.787,.715-h*.715+g*.715,.072+h*.928+g*.072]],y=!c&&l===1&&u===1&&!p;for(let e=0;e<3;e++){let t=new _(+(e===0),+(e===1),+(e===2),0);if(!y){for(let n=0;n<3;n++){let r=0;for(let t=0;t<3;t++)r+=((e===t?l:0)+(1-l)*i[t])*v[t][n];t.setComponent(n,u*((1-c)*r+c*m[e]*d*i[n]))}t.w=u*c*m[e]*f}n.push(t)}r.push(y?0:Math.min(1,Math.max(0,+s.keepWater||0)))}return za[e]={rows:n,keep:r,count:La}}function Va(){if(za.__path)return za.__path;let e=W.world.biomeTintEnabled!==!1&&W.world.biomeTint||{},t=[],n=[],r=new d;for(let i=0;i<La;i++){let a=kr[i]!==`heartland`&&e[kr[i]]&&e[kr[i]].path||null;a?(r.set(a.color||`#ffffff`),t.push(new _(r.r,r.g,r.b,a.amount===void 0?1:+a.amount)),r.set(a.edge||a.color||`#000000`),n.push(new _(r.r,r.g,r.b,+a.edgeAmount||0))):(t.push(new _(1,1,1,0)),n.push(new _(0,0,0,0)))}return za.__path={tone:t,edge:n}}var Ha=e=>e&&Ar[e.biome]||0,Ua=`
uniform vec4 uGut;  // x: gutter x (book-local), y: half width, z: depth on the print area, w: depth at head/tail
uniform vec4 uGut2; // x: fade (0 near a fore-edge), y: shade, z: page curve, w: page curve width
uniform vec4 uBk;   // x: half width, y: half depth, z: margin, w: faded ink
float gutterEdge(float z) { return smoothstep(uBk.y - uBk.z * 1.6, uBk.y - uBk.z * 0.2, abs(z)); }
float gutterDx(float x) { const float GP = ${(W.book.gutterPeriod*z).toFixed(1)}; return mod(x - uGut.x + GP * 0.5, GP) - GP * 0.5; }
float gutterH(vec2 p, float y) {
  float e = gutterEdge(p.y);
  float hw = uGut.y * (1.0 + 0.7 * e);
  float a = clamp(1.0 - abs(gutterDx(p.x)) / hw, 0.0, 1.0);
  float k = clamp(1.0 + y / ${W.book.blockThickness.toFixed(4)}, 0.0, 1.0);
  return -mix(uGut.z, uGut.w, e) * a * a * uGut2.x * k;
}
`;function Wa(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Ga(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function Ka(){let e=Ga(512,512),t=e.getContext(`2d`),n=Wa(1234),r=t.createImageData(512,512),i=[8,37],a=i.map(e=>{let t=new Float32Array(e*e);for(let e=0;e<t.length;e++)t[e]=n();return t}),o=(e,t,n)=>{let r=i[e],o=a[e],s=t*r,c=n*r,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=(e,t)=>o[(t%r+r)%r*r+(e%r+r)%r];return(h(l,u)*(1-p)+h(l+1,u)*p)*(1-m)+(h(l,u+1)*(1-p)+h(l+1,u+1)*p)*m};for(let e=0;e<512;e++)for(let t=0;t<512;t++){let i=t/512,a=e/512,s=.8+(o(0,i,a)-.5)*.07+(o(1,i,a)-.5)*.06+(n()-.5)*.085,c=Math.max(0,Math.min(255,Math.round(s*255))),l=(e*512+t)*4;r.data[l]=r.data[l+1]=r.data[l+2]=c,r.data[l+3]=255}t.putImageData(r,0,0);for(let e=0;e<1500;e++){let e=n()*512,r=n()*512,i=n()*Math.PI*2,a=5+n()*20,o=(n()-.5)*9;t.strokeStyle=n()<.62?`rgba(255,252,240,${.07+n()*.16})`:`rgba(96,70,44,${.05+n()*.12})`,t.lineWidth=.6+n()*.8;for(let n=-512;n<=512;n+=512)for(let s=-512;s<=512;s+=512)e+n<-30||e+n>542||r+s<-30||r+s>542||(t.beginPath(),t.moveTo(e+n,r+s),t.quadraticCurveTo(e+n+Math.cos(i)*a*.5-Math.sin(i)*o,r+s+Math.sin(i)*a*.5+Math.cos(i)*o,e+n+Math.cos(i)*a,r+s+Math.sin(i)*a),t.stroke())}return e}function qa(){let e=1024,t=Ga(e,256),n=t.getContext(`2d`),r=Wa(77);n.fillStyle=`#e9dcc0`,n.fillRect(0,0,e,256);let i=0;for(;i<256;){let t=3+r()*7,a=205+Math.floor(r()*40),o=1+Math.floor(r()*3),s=3+Math.floor(r()*5),c=r()*6.28,l=r()*6.28,u=.4+r()*1.6,d=r()<.3?1.6+r()*1.4:.8+r()*.6,f=.25+r()*.45;for(let r=0;r<e;r+=4){let p=Math.sin(r/e*6.2832*o+c)*u+Math.sin(r/e*6.2832*s+l)*u*.4;n.fillStyle=`rgb(${a+8},${a},${a-26})`,n.fillRect(r,i+p,4,t+1),n.fillStyle=`rgba(92,62,40,${f})`,n.fillRect(r,i+p+t-d,4,d),n.fillStyle=`rgba(255,250,236,0.35)`,n.fillRect(r,i+p,4,.8)}i+=t}let a=n.getImageData(0,0,e,256);for(let e=0;e<a.data.length;e+=4){let t=(r()-.5)*16;a.data[e]+=t,a.data[e+1]+=t,a.data[e+2]+=t}return n.putImageData(a,0,0),t}function Ja(){let e=Ga(512,512),t=e.getContext(`2d`),n=Wa(4242);t.fillStyle=`#6a4630`,t.fillRect(0,0,512,512);for(let e=0;e<900;e++){let e=n()*512,r=n()*512,i=60+n()*300;t.strokeStyle=n()<.5?`rgba(30,16,8,${.05+n()*.12})`:`rgba(150,100,62,${.03+n()*.07})`,t.lineWidth=.6+n()*2.2;for(let a=-512;a<=512;a+=512)t.beginPath(),t.moveTo(r+a,e),t.bezierCurveTo(r+a+i*.3,e+(n()-.5)*5,r+a+i*.7,e+(n()-.5)*5,r+a+i,e+(n()-.5)*3),t.stroke()}return e}function Ya(e,t,n=8){let r=new xe(e);return r.wrapS=r.wrapT=ue,r.colorSpace=t?We:``,r.anisotropy=n,r}function Xa(e){try{let t=e.image;if(!t||!(t.width>0))return .8;let n=Ga(32,32).getContext(`2d`,{willReadFrequently:!0});n.drawImage(t,0,0,32,32);let r=n.getImageData(0,0,32,32).data,i=0;for(let e=0;e<r.length;e+=4)i+=r[e]*.3+r[e+1]*.59+r[e+2]*.11;return Math.max(.05,i/(r.length/4)/255)}catch{return .8}}function Za({scene:e,assets:n,wfc:i,materials:a,quality:c}){let l=W.book,u=W.palette||{},f=l.pageHalfExtent,m=l.halfDepth,g=l.blockThickness,v=l.gutterPeriod*z,b=new d(u.paper||`#efe0c2`),x=new Ue;x.name=`book`,e.add(x);let S=(n&&n.modelIds&&n.modelIds.length?n.modelIds:yn).slice(0,120);S.includes(`meadow`)||S.push(bn);let w=/^(tree|flowers|haystack|scarecrow|hedge|beehive|bush)/,T=e=>{let t=vn[e],n=t&&t.biomes;return!!t&&(!n||n.desert>0||n.snow>0)&&!(n&&Object.keys(n).length===1&&!n.heartland)},D=/^(tree|flowers|haystack|scarecrow|hedge|beehive|bush|fence)/,O=new Set(S.filter(e=>{let t=vn[e],r=t&&t.biomes;if(!T(e)||r&&!(r.desert>0)||W.world.biomeCull===!1)return!1;try{let t=n.getTilePrototype(e),r=!1;return t.traverse(e=>{/^fence/.test(String(e.name||``).replace(/^.*__/,``))&&(r=!0)}),r}catch{return!1}}));S.sort((e,t)=>(O.has(t)?2:+!!T(t))-(O.has(e)?2:+!!T(e)));let k=O.size,A=W.world.biomeCull===!1?0:S.filter(T).length,ee=(e,t)=>(Math.imul(e*73856093^t*19349663^1540483477,2654435761)>>>9)%100<(W.world.hayDrop??60),te=new Map;S.forEach((e,t)=>te.set(e,t));let ne=te.get(`meadow`)||0,re=new Int32Array(1024).fill(Ia),ae=new Int32Array(1024).fill(Ia),oe=new Float32Array(1024),j=new Float32Array(1024),se=new Uint8Array(1024),P=new Uint8Array(1024),F=new Uint8Array(4096),I=new ie(F,Na,Na,Le,y);I.minFilter=I.magFilter=p,I.wrapS=I.wrapT=ue,I.generateMipmaps=!1,I.needsUpdate=!0;function ce(e,t){let n=(t&Fa)<<Pa|e&Fa;if(re[n]!==e||ae[n]!==t){re[n]=e,ae[n]=t;let r=i.get(e,t),a=te.get(r.model);F[n*4]=a===void 0?ne:a,F[n*4+1]=(r.rot%4+4)%4|Ha(r)<<2|(r.tags&&r.tags.includes(`path`)?32:0)|(a!==void 0&&a<k&&r.biome===`desert`?192:a!==void 0&&a<A&&(r.biome===`desert`||r.biome===`snow`)?64:A&&(r.model===`meadow`||r.model===`meadow_flowers`)&&ee(e,t)?128:0),oe[n]=0,j[n]=1,se[n]=0,P[n]=0,F[n*4+2]=255,F[n*4+3]=0,I.needsUpdate=!0}return n}let L=n&&n.textures||{},le=L.manifest&&typeof L.manifest==`object`&&!L.manifest.isTexture?L.manifest:{},de=e=>L[e]&&L[e].isTexture?L[e]:null,pe=de(`pagePaper`),B=pe?de(`pagePaperNormal`):null,me=null;pe||(pe=me=Ya(Ka(),!1),B=null);let ge=Xa(pe),V=!me&&le.pagePaper&&le.pagePaper.repeat||l.fibreScale,_e=!me&&le.pagePaper&&le.pagePaper.repeat2||V*2.9,ve=de(`edgeStrip`),ye=null,H=[.99,.325],be=le.edgeStrip&&le.edgeStrip.repeat||2;ve||(ve=ye=Ya(qa(),!0),H=[.98,.3],be=3.2);let xe=de(`table`),Se=null,we=xe&&le.table&&le.table.repeat||l.tableScale;xe||=Se=Ya(Ja(),!0);let Te=l.bakeSize&&l.bakeSize[c]||512,Ee=S.length*2+(A?A+2+k:0),De=new tt(Te,Te,Ee,{depthBuffer:!1});De.texture.colorSpace=We,De.texture.generateMipmaps=!0,De.texture.minFilter=et,De.texture.magFilter=Ke,De.texture.wrapS=De.texture.wrapT=o,De.texture.anisotropy=8;let Oe=!1;function ke(e){Oe=!0;let r=new t(Te,Te,{samples:4,depthBuffer:!0});r.texture.colorSpace=We,r.texture.minFilter=r.texture.magFilter=Ke,r.texture.generateMipmaps=!1;let i=new fe;i.add(new R(16777215,Math.PI));let a=new h(-z/2,z/2,z/2,-z/2,.1,20);a.position.set(0,10,0),a.up.set(0,0,-1),a.lookAt(0,0,0);let o=new fe,s=new h(-1,1,1,-1,0,1),c=new he({uniforms:{t:{value:r.texture},uWk:{value:new _(0,.5,.5,0)},uR:{value:Hr().shoreBlur}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:Kr,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=new C(new M(2,2),c);l.frustumCulled=!1,o.add(l);let u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.autoClear,g=e.shadowMap.autoUpdate,v=e.xr.enabled,y=e.toneMapping,x=e.getClearColor(new d),T=e.getClearAlpha();e.autoClear=!0,e.shadowMap.autoUpdate=!1,e.xr.enabled=!1,e.toneMapping=0,e.setClearColor(b,0);try{for(let t=0;t<S.length;t++){let l=null,u=[],d=[];try{l=n.getTilePrototype(S[t]).clone(!0),l.position.set(0,0,0),l.rotation.set(0,0,0),ka(l,{tileId:S[t]}).snap(0),l.traverse(e=>{e.userData&&e.userData.hinge&&u.push(e)});for(let e of l.children)Ma(S[t],String(e.name||``).replace(/^.*__/,``))&&d.push(e)}catch(e){console.warn(`[book] could not bake tile`,S[t],e)}l&&i.add(l);for(let n=0;n<2;n++){for(let e of u)e.visible=n===1;for(let e of d)e.visible=!1;let l=n===0?Wr(S[t]):null;l&&l.kind?c.uniforms.uWk.value.set(l.kind===6?2:1,.5+(l.disc?l.disc[0]:0)/z,.5-(l.disc?l.disc[1]:0)/z,l.disc?l.disc[2]/z:0):c.uniforms.uWk.value.set(0,.5,.5,0),e.setRenderTarget(r),e.render(i,a),e.setRenderTarget(De,t*2+n),e.render(o,s)}if(l&&t<A){let n=e=>String(e.name||``).replace(/^.*__/,``).replace(/_x[bf]$/,``);c.uniforms.uWk.value.set(0,.5,.5,0);for(let c=0;c<3;c++){if(c===1&&S[t]!==`meadow`&&S[t]!==`meadow_flowers`||c===2&&t>=k)continue;let f=c===0?w:c===1?/^(haystack|beehive)/:D,p=[];for(let e of u)e.visible=!0;for(let e of d)e.visible=!1;l.traverse(e=>{e.visible&&f.test(n(e))&&(e.visible=!1,p.push(e))}),e.setRenderTarget(r),e.render(i,a),e.setRenderTarget(De,S.length*2+(c===0?t:c===2?A+2+t:A+(S[t]===`meadow`?0:1))),e.render(o,s);for(let e of p)e.visible=!0}}l&&i.remove(l)}}finally{e.setRenderTarget(u,f,p),e.autoClear=m,e.shadowMap.autoUpdate=g,e.xr.enabled=v,e.toneMapping=y,e.setClearColor(x,T),r.dispose(),c.dispose(),l.geometry.dispose()}}let U={uAtlas:{value:De.texture},uCells:{value:I},uFibre:{value:pe},uFibreN:{value:B||pe},uOff:{value:new _},uAnchorMod:{value:new s},uBk:{value:new _(f,m,l.margin,l.fadedInk)},uGut:{value:new _(0,l.gutterHalfWidth,l.gutterDepth,l.gutterEdgeDepth)},uGut2:{value:new _(1,l.gutterShade,l.pageCurve,l.pageCurveWidth)},uCrease:{value:new _(l.creaseWidth,l.creaseDark,l.creaseEmboss,l.twinGhost)},uFib:{value:new _(1/V,l.fibreNormal,l.fibreAlbedo,+!!B)},uFib2:{value:1/_e},uFibMean:{value:ge},uCream:{value:b.clone()},uBiomeG:{value:Ba(`ground`).rows},uBiomeGK:{value:Ba(`ground`).keep},uBiomeP:{value:Ba(`prop`).rows},uBiomePK:{value:Ba(`prop`).keep},uBiomePath:{value:Va().tone},uBiomePathE:{value:Va().edge},uWorld0:{value:new s},uTrav:{value:new _(0,0,l.fadeNear??8,l.fadeFar??13.5)},...Gr(),...Qr.uniforms},Ae=new Uint8Array(256);S.forEach((e,t)=>{Wr(e).kind>0&&(Ae[t]=1)});let je=S.map((e,t)=>({index:t,...Wr(e)})).filter(e=>e.kind>0),Me=(e,t)=>{for(let n of t)e.uniforms[n]=U[n]},Ne=l.usePaperMaterial!==!1&&a&&typeof a.paper==`function`,Pe=[],Fe=()=>{let e=new ie(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,e};function Ie(e){let t=null;if(Ne)try{t=a.paper(e)}catch{t=null}return t&&t.isMaterial||(t=new E({color:e.color,roughness:1,metalness:0,side:e.side,map:e.map||null,vertexColors:!!e.vertexColors}),Pe.push(t)),t}function Re(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey;e.onBeforeCompile=(n,i)=>{r&&r.call(e,n,i),t(n)},e.customProgramCacheKey=()=>(i?i.call(e):``)+`|`+n,e.needsUpdate=!0}let ze=Ie({color:`#ffffff`,side:0,map:Fe(),fibre:`none`,vary:!1});Re(ze,e=>{Me(e,`uAtlas.uCells.uFibre.uFibreN.uOff.uAnchorMod.uBk.uGut.uGut2.uCrease.uFib.uFib2.uFibMean.uCream.uBiomeG.uBiomeGK.uBiomeP.uBiomePK.uBiomePath.uBiomePathE.uWorld0.uTrav.uWat.uWat2.uGnd.uWatPal.uReflTex.uReflMat.uRefl.uRefl2`.split(`.`));let t=e.fragmentShader.includes(`uPaperPoolCol`)&&e.fragmentShader.includes(`varying vec3 vPaperW`);e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vPg;
varying vec4 vReflP;
uniform mat4 uReflMat;
`+Ua).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPg = position.xz;
vReflP = uReflMat * (modelMatrix * vec4(position.x, 0.0, position.z, 1.0));
transformed.y += gutterH(position.xz, 0.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vPg;
uniform highp sampler2DArray uAtlas;
uniform sampler2D uCells;
uniform sampler2D uFibre;
uniform sampler2D uFibreN;
uniform vec4 uOff;
uniform vec2 uAnchorMod;
uniform vec4 uCrease;
uniform vec4 uFib;
uniform float uFib2;
uniform float uFibMean;
uniform vec3 uCream;
uniform vec4 uBiomeG[${La*3}];
uniform float uBiomeGK[${La}];
uniform vec4 uBiomeP[${La*3}];
uniform float uBiomePK[${La}];
uniform vec4 uBiomePath[${La}];
uniform vec4 uBiomePathE[${La}];
uniform vec2 uWorld0;
uniform vec4 uTrav;   // xy: traveller in the frame of p, z / w: radius where the colour starts to fade / is gone
// printed path (the warm pale kraft strip of the base print; sage / teal / ink fail the warmth test): 1 on the path
float pathMask(vec3 c) { return smoothstep(0.03, 0.085, c.r - c.g) * smoothstep(0.3, 0.44, dot(c, vec3(0.3, 0.59, 0.11))) * smoothstep(0.2, 0.3, c.b); }
${Ra}
${Ua}
${qr()}
vec2 gPageTilt;
vec3 pageColor() {
  const float TILE = ${z.toFixed(1)};
  vec2 p = vPg + uOff.xy;                 // world position relative to the anchor cell centre
  vec2 cf = p / TILE + 0.5;
  vec2 ci = floor(cf);
  vec2 f = cf - ci;                       // 0..1 inside the cell (x east, y south)
  vec4 d = texelFetch(uCells, ivec2(mod(ci + uAnchorMod, ${Na}.0)), 0);
  float layer = floor(d.r * 255.0 + 0.5) * 2.0;
  int gb = int(d.g * 255.0 + 0.5);
  int rot = gb & 3;
  vec2 l = f * 2.0 - 1.0;
  vec2 gx = dFdx(p) / TILE;
  vec2 gy = dFdy(p) / TILE;
  for (int i = 0; i < 3; i++) {
    if (i < rot) { l = vec2(l.y, -l.x); gx = vec2(gx.y, -gx.x); gy = vec2(gy.y, -gy.x); }
  }
  vec2 uv = vec2(l.x * 0.5 + 0.5, 0.5 - l.y * 0.5);
  vec2 dx = vec2(gx.x, -gx.y);
  vec2 dy = vec2(gy.x, -gy.y);
  vec4 base4 = textureGrad(uAtlas, vec3(uv, layer), dx, dy);
  float twinLayer = (gb & 192) == 192 ? ${(S.length*2+A+2).toFixed(1)} + layer * 0.5 : (gb & 64) != 0 ? ${(S.length*2).toFixed(1)} + layer * 0.5 : (gb & 128) != 0 ? ${(S.length*2).toFixed(1)} + ${A.toFixed(1)} + (layer == ${((te.get(`meadow`)??0)*2).toFixed(1)} ? 0.0 : 1.0) : layer + 1.0;
  vec3 flat_ = textureGrad(uAtlas, vec3(uv, twinLayer), dx, dy).rgb;
  ${Jr(Te)}
  // neighbour cells of this quadrant (ink halo + biome blend)
  vec2 hq = sign(f - 0.5);
  vec2 hd = 0.5 - abs(f - 0.5);
  vec4 n1 = texelFetch(uCells, ivec2(mod(ci + uAnchorMod + vec2(hq.x, 0.0), ${Na}.0)), 0);
  vec4 n2 = texelFetch(uCells, ivec2(mod(ci + uAnchorMod + vec2(0.0, hq.y), ${Na}.0)), 0);
  vec4 n3 = texelFetch(uCells, ivec2(mod(ci + uAnchorMod + hq, ${Na}.0)), 0);
  // biome tint (look pass): the colour transforms of the 4 nearest cells around a NOISE-WARPED position, so a biome
  // border is a wobbly hand-torn edge with a soft band instead of a ruler line along the tile seams.
  // (all warp frequencies are multiples of 2 pi / 256, the wrap of uWorld0)
  vec2 wp = p + uWorld0;
  vec2 warp = 0.32 * vec2(sin(wp.y * 1.2517 + 1.7 * sin(wp.x * 0.7854)), sin(wp.x * 1.2517 + 1.7 * sin(wp.y * 0.7854) + 2.1))
            + 0.11 * vec2(sin(wp.y * 3.1907 + wp.x * 2.0371), sin(wp.x * 3.1907 - wp.y * 2.0371));
  vec2 cb = cf + warp - 0.5;
  vec2 ib = floor(cb);
  vec2 bt = smoothstep(0.12, 0.88, cb - ib);
  int b0 = min((int(texelFetch(uCells, ivec2(mod(ib + uAnchorMod, ${Na}.0)), 0).g * 255.0 + 0.5) >> 2) & 7, ${La-1});
  int b1 = min((int(texelFetch(uCells, ivec2(mod(ib + uAnchorMod + vec2(1.0, 0.0), ${Na}.0)), 0).g * 255.0 + 0.5) >> 2) & 7, ${La-1});
  int b2 = min((int(texelFetch(uCells, ivec2(mod(ib + uAnchorMod + vec2(0.0, 1.0), ${Na}.0)), 0).g * 255.0 + 0.5) >> 2) & 7, ${La-1});
  int b3 = min((int(texelFetch(uCells, ivec2(mod(ib + uAnchorMod + vec2(1.0, 1.0), ${Na}.0)), 0).g * 255.0 + 0.5) >> 2) & 7, ${La-1});
  float w1 = bt.x * (1.0 - bt.y); float w2 = (1.0 - bt.x) * bt.y; float w3 = bt.x * bt.y; float w0 = 1.0 - w1 - w2 - w3;
  if (b0 + b1 + b2 + b3 > 0) {
    #define BMIX(A, o) (w0 * A[b0 * 3 + o] + w1 * A[b1 * 3 + o] + w2 * A[b2 * 3 + o] + w3 * A[b3 * 3 + o])
    vec4 g0 = BMIX(uBiomeG, 0); vec4 g1 = BMIX(uBiomeG, 1); vec4 g2 = BMIX(uBiomeG, 2);
    vec4 p0 = BMIX(uBiomeP, 0); vec4 p1 = BMIX(uBiomeP, 1); vec4 p2 = BMIX(uBiomeP, 2);
    float gk = w0 * uBiomeGK[b0] + w1 * uBiomeGK[b1] + w2 * uBiomeGK[b2] + w3 * uBiomeGK[b3];
    float pk = w0 * uBiomePK[b0] + w1 * uBiomePK[b1] + w2 * uBiomePK[b2] + w3 * uBiomePK[b3];
    // the folded-flat print differs from the bare ground where a paper piece lies on it: those pixels get the prop transform
    vec3 ground = biomeTintGround(base, g0, g1, g2, gk);
    // the road keeps its own tone per biome (trodden blue-grey track on snow, packed pale sand in the desert):
    // the ground tint alone would whiten / yellow it into the page and the main line of the composition is lost
    vec4 pt = w0 * uBiomePath[b0] + w1 * uBiomePath[b1] + w2 * uBiomePath[b2] + w3 * uBiomePath[b3];
    if (pt.w > 0.002 && ((gb >> 5) & 1) == 1) {
      vec4 pe = w0 * uBiomePathE[b0] + w1 * uBiomePathE[b1] + w2 * uBiomePathE[b2] + w3 * uBiomePathE[b3];
      float pm0 = gPathM;   // round 3: the ground print's own road mask (the road is repainted there, so a colour test no longer finds it)
      // fixer pass: the tinted track is narrower than the printed road and its edge wanders (trodden paper, not a
      // road): the mask is eroded by a radius that follows a slow world-space wobble
      float wob = 0.5 + 0.25 * sin(p.x * 2.3 + 1.7 * sin(p.y * 1.1)) + 0.25 * sin(p.y * 2.9 + 1.3 * sin(p.x * 1.7) + 2.0);
      float er = 0.02 + 0.034 * wob;       // uv units (1 = one tile)
      float m1 = pathMask(textureGrad(uAtlas, vec3(uv + er * vec2(0.92, 0.38), layer), dx, dy).rgb);
      float m2 = pathMask(textureGrad(uAtlas, vec3(uv + er * vec2(-0.38, 0.92), layer), dx, dy).rgb);
      float m3 = pathMask(textureGrad(uAtlas, vec3(uv + er * vec2(-0.92, -0.38), layer), dx, dy).rgb);
      float m4 = pathMask(textureGrad(uAtlas, vec3(uv + er * vec2(0.38, -0.92), layer), dx, dy).rgb);
      // (ratio of the neighbourhood mean to the centre, so a faint or hatched print is thinned, not erased)
      float pm = pm0 * smoothstep(0.45, 0.85, 0.25 * (m1 + m2 + m3 + m4) / max(pm0, 0.08));
      // amount > 0.9 = mask gain for a faint / stippled road print (snow): the neighbourhood mean is boosted instead
      // (before this the snow track was painted by the EDGE colour alone, as a hard dark slab)
      float pgain = 1.0 + 5.0 * clamp(pt.w - 0.9, 0.0, 1.0);
      pm = mix(pm, smoothstep(0.3, 0.8, 0.2 * (pm0 + m1 + m2 + m3 + m4) * pgain), clamp(pgain - 1.0, 0.0, 1.0));
      // soft shoulder between the track and the page (was a hard printed line)
      float ed = clamp(pm0 - pm, 0.0, 1.0) * 0.8;
      float lumB = dot(base, vec3(0.3, 0.59, 0.11));
      vec3 tone = pt.rgb * (0.93 + 0.1 * lumB / 0.66);      // keeps a little of the print's own tone variation
      ground = mix(ground, tone, pm * min(pt.w, 0.9));
      ground = mix(ground, pe.rgb, ed * pe.w);
    }
    flat_ = mix(ground, biomeTint(flat_, p0, p1, p2, pk), isProp);
    base = ground;
  }
  ${ti(je)}
  float tw = max(d.b, uCrease.w);
  vec3 pr = mix(base, flat_, tw);
  float lum = dot(pr, vec3(0.3, 0.59, 0.11));
  // shortfall fixer: the printed twins of pieces that have not risen sit back (paler, greyer) behind the standing ones
  float fpk = tw * isProp;
  // round 3 (page): land far from the traveller is the unpainted part of the book: a pale wash with pencil outlines
  // and a little hatching in the dark areas. Outlines = luma gradient of the print itself (no extra fetch).
  float lgr = length(vec2(dFdx(lum), dFdy(lum))) / max(wpx, 1e-5);
  float skLine = smoothstep(0.5, 2.6, lgr);
  float skHatch = smoothstep(0.35, 0.9, sin((wq.x - wq.y) * WKF(5120) + 2.0 * wNoise(wq, 2.0))) * (1.0 - smoothstep(0.3, 0.52, lum)) * (1.0 - smoothstep(0.012, 0.03, wpx));
  vec3 skWash = mix(uCream, mix(pr, vec3(lum) * vec3(1.04, 1.0, 0.93), 0.5 + 0.25 * fpk), uBk.w * (0.72 - 0.2 * fpk));
  vec3 faded = mix(skWash, vec3(0.34, 0.29, 0.25), clamp(0.5 * skLine + 0.2 * skHatch, 0.0, 0.6) * uBk.w);
  // ink: full on cells about to rise / risen, with a soft halo into the neighbours (no hard tile steps)
  float i1 = n1.a; float i2 = n2.a; float i3 = n3.a;
  float inkv = max(max(d.a, i1 * (1.0 - smoothstep(0.0, 0.5, hd.x))), max(i2 * (1.0 - smoothstep(0.0, 0.5, hd.y)), i3 * (1.0 - smoothstep(0.0, 0.5, length(hd)))));
  // soft radial fade around the traveller (noise-warped rim, no tile-shaped steps); the per-cell ink stays as the
  // floor under tiles that stand outside it
  float rdT = distance(p, uTrav.xy) + 2.4 * (wNoise(wq + 14.2, 0.5) - 0.5) + 0.8 * (wNoise(wq + 3.7, 2.0) - 0.5);
  float inkC = inkv;
  inkv = max(inkv, 1.0 - smoothstep(uTrav.z, uTrav.w, rdT));
  // the land takes the radial colour; the flat print of a piece stays a pencil plan until its own cell inks in
  // (and even then it comes up with the distance: full colour where tiles rise, a pencil plan one tile further out)
  float inkM = mix(inkv, inkC * (1.0 - ${(l.printFade??.75).toFixed(2)} * smoothstep(${(l.printNear??6.8).toFixed(2)}, ${(l.printFar??9.6).toFixed(2)}, distance(p, uTrav.xy))), fpk);
  vec3 col = mix(faded, pr, inkM * inkM * (3.0 - 2.0 * inkM));
  gWatRefl.z *= inkv * (1.0 - tw * isProp);   // mirror image: only on inked water, never over a flat-folded piece
  // unprinted margin along the page edges
  float e = min(uBk.x - abs(vPg.x), uBk.y - abs(vPg.y));
  col = mix(uCream, col, smoothstep(uBk.z * 0.62, uBk.z, e));

  vec2 tilt = vec2(0.0);
  float aa = max(fwidth(p.x), fwidth(p.y));
  // tile seams: a scored crease (thin dark line + tiny V groove)
  vec2 sd = (f - floor(f + 0.5)) * TILE;  // signed distance to the nearest seam on each axis
  vec2 ad = abs(sd);
  float w = uCrease.x;
  vec2 line = 1.0 - smoothstep(vec2(w * 0.5), vec2(w * 0.5 + aa), ad);
  float inPrint = smoothstep(uBk.z * 0.5, uBk.z, e);
  col *= 1.0 - uCrease.y * uGnd.z * max(line.x, line.y) * inPrint;
  vec2 groove = (1.0 - smoothstep(vec2(0.0), vec2(w * 3.0 + aa), ad)) * sign(sd);
  tilt -= groove * uCrease.z * uGnd.z * inPrint;
  // gutter valley + broad page curvature toward the spine
  float ge = gutterEdge(vPg.y);
  float hw = uGut.y * (1.0 + 0.7 * ge);
  float gd = gutterDx(vPg.x);
  float ga = clamp(1.0 - abs(gd) / hw, 0.0, 1.0);
  float gs = sign(gd);
  // round 3 (page): both tilts ease to zero at the fold, so the normal is continuous there: a lamp beside the gutter
  // used to light one leaf and not the other with a ruler-straight step between them (night)
  tilt.x -= gs * (2.0 * mix(uGut.z, uGut.w, ge) * ga / hw * uGut2.y * smoothstep(0.0, 0.1, abs(gd)) + uGut2.z * exp(-abs(gd) / uGut2.w) * smoothstep(0.0, 1.1, abs(gd))) * uGut2.x;
  const float GK = ${(W.book.gutterDark??1).toFixed(3)};   // shortfall fixer: strength of the gutter darkening
  col *= 1.0 - GK * (0.30 * ga * ga * ga + 0.38 * (1.0 - smoothstep(0.004, 0.022 + aa, abs(gd)))) * uGut2.x;
  // spine valley: the page rolling down into the gutter turns away from the (left) key on the west leaf
  // (broad soft shadow) and toward it on the east leaf (tight shadow in the fold, then a faint lit shoulder)
  float gw = abs(gd);
  col *= 1.0 - GK * uGut2.x * (gd < 0.0 ? 0.34 * exp(-gw / 1.0) : 0.26 * exp(-gw / 0.28) - 0.07 * exp(-gw / 1.5) * (1.0 - exp(-gw / 0.28)));
  // fibre: fine tooth + coarse clouding (albedo) and a tooth normal
  vec2 fuv = (p + uOff.zw) * uFib.x;
  float fa = texture2D(uFibre, fuv).g / uFibMean - 1.0;
  float fc = texture2D(uFibre, (p.yx + uOff.wz) * vec2(uFib2, -uFib2) + vec2(0.31, 0.67)).g / uFibMean - 1.0;
  col *= 1.0 + (fa * 0.75 + fc * 0.6) * uFib.z;
  if (uFib.w > 0.5) {
    vec3 n = texture2D(uFibreN, fuv).xyz * 2.0 - 1.0;
    tilt += n.xy * uFib.y;
  } else {
    float e1 = 1.0 / 512.0;
    float hx = texture2D(uFibre, fuv + vec2(e1, 0.0)).g - texture2D(uFibre, fuv - vec2(e1, 0.0)).g;
    float hy = texture2D(uFibre, fuv + vec2(0.0, e1)).g - texture2D(uFibre, fuv - vec2(0.0, e1)).g;
    tilt -= vec2(hx, hy) * 2.2 * uFib.y;
  }
  gPageTilt = tilt;
  return col;
}`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb = pageColor();`+(t?Yr:``)+Xr).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize(normal + mat3(viewMatrix) * vec3(gPageTilt.x, 0.0, gPageTilt.y));`),e.fragmentShader.includes(`diffuseColor.rgb = pageColor();`)||console.warn(`[book] page shader hook not applied (unexpected material)`)},`book-page-v12-page`);let Be=new M(f*2,m*2,Math.round(f*2/.1),8).rotateX(-Math.PI/2),Ve=new C(Be,ze);Ve.name=`page`,Ve.position.y=-.002,Ve.receiveShadow=!0,Ve.frustumCulled=!1,Ve.onBeforeRender=e=>{Oe||ke(e),U.uWat.value.x=it.time||0},x.add(Ve);let He=Wa(9001),Ge=Math.max(3,l.pageStackLayers|0),qe=[{ox:0,oz:0,y:0,v:0,tread:!1}];{let e=0,t=0;for(let n=0;n<Ge;n++){let r=-g*(n+1)/Ge;e+=g/Ge*(.5+He()*.2),t+=l.pageStackStep*.08,qe.push({ox:e,oz:t,y:r,v:(n+1)/Ge,tread:!1}),n<Ge-1&&(e+=l.pageStackStep*(.12+He()*.5),t+=l.pageStackStep*(.1+He()*.3),qe.push({ox:e,oz:t,y:r,v:(n+1)/Ge,tread:!0}))}}let Je=qe[qe.length-1].ox,Ye=qe[qe.length-1].oz,Xe=[];{let e=Math.round(f*2/.125),t=Math.round(m*2/.5);for(let t=0;t<e;t++)Xe.push({x:-f+t/e*f*2,z:-m,sx:t===0?-1:0,sz:-1});for(let e=0;e<t;e++)Xe.push({x:f,z:-m+e/t*m*2,sx:1,sz:e===0?-1:0});for(let t=0;t<e;t++)Xe.push({x:f-t/e*f*2,z:m,sx:+(t===0),sz:1});for(let e=0;e<t;e++)Xe.push({x:-f,z:m-e/t*m*2,sx:-1,sz:+(e===0)});let n=0;for(let e=0;e<Xe.length;e++){Xe[e].s=n;let t=Xe[(e+1)%Xe.length];n+=Math.hypot(t.x-Xe[e].x,t.z-Xe[e].z)}Xe.total=n}let Ze=(()=>{let e=[],t=[],n=[],r=qe.length,i=Xe.length,a=new Float32Array(r*i);for(let e=0;e<r;e++){let t=0;for(let n=0;n<i;n++)t=t*.9+(He()-.5)*.004,a[e*i+n]=e===0?0:t}let o=new Float32Array(r);for(let e=0;e<r;e++)o[e]=.86+He()*.14;let s=(e,t)=>{let n=Xe[t%i],r=qe[e],o=a[e*i+t%i];return[n.x+n.sx*(r.ox+o),r.y,n.z+n.sz*(r.oz+o)]},c=1/be;for(let a=0;a<r-1;a++){let r=qe[a+1].tread,l=r?1:o[a];for(let o=0;o<i;o++){let u=s(a,o),d=s(a,o+1),f=s(a+1,o+1),p=s(a+1,o),m=Xe[o].s*c,h=(o+1<i?Xe[o+1].s:Xe.total)*c,g=H[0]+(H[1]-H[0])*qe[a].v,_=r?g:H[0]+(H[1]-H[0])*qe[a+1].v;e.push(...u,...p,...d,...d,...p,...f),n.push(m,g,m,_,h,g,h,g,m,_,h,_);for(let e=0;e<6;e++)t.push(l,l,l)}}let l=new Ce;return l.setAttribute(`position`,new N(e,3)),l.setAttribute(`uv`,new N(n,2)),l.setAttribute(`color`,new N(t,3)),l.computeVertexNormals(),l})(),Qe=Ie({color:u.cutEdge||`#fbf6ea`,side:2,map:Fe(),fibre:`local`,vary:!1,vertexColors:!0}),$e={value:ve};Re(Qe,e=>{Me(e,[`uGut`,`uGut2`,`uBk`]),e.uniforms.uSheet=$e,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vSheetUv;
`+Ua).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSheetUv = uv;
transformed.y += gutterH(position.xz, position.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vSheetUv;
uniform sampler2D uSheet;`).replace(`#include <map_fragment>`,`#include <map_fragment>
  { // stacked sheets: cream paper with thin warm-brown gaps (the strip is a luminance map)
    float sl = texture2D(uSheet, vSheetUv).g;
    diffuseColor.rgb *= mix(vec3(0.46, 0.33, 0.23), vec3(1.0), smoothstep(0.02, 0.42, sl));
  }`)},`book-block-v2`);let nt=new C(Ze,Qe);nt.name=`page-block`,nt.position.y=-.002,nt.castShadow=!0,nt.receiveShadow=!0,nt.frustumCulled=!1,x.add(nt);let rt=f+Je+l.coverOverhang,G=m+Ye+l.coverOverhang,at=Ie({color:l.coverColor,side:0,fibre:`local`,vary:!1}),ot=new C(new r(rt*2,l.coverThickness,G*2),at);ot.name=`cover`,ot.position.y=-.002-g-l.coverThickness/2,ot.castShadow=!0,ot.receiveShadow=!0,ot.frustumCulled=!1,x.add(ot);let st=-.002-g-l.coverThickness-.001,ct={value:new _(0,0,rt,G)},lt=new E({color:16777215,roughness:.86,metalness:0});lt.name=`book:table`;let ut={value:new _(1/we,0,0,l.tableGain??1)};lt.onBeforeCompile=e=>{e.uniforms.uBookRect=ct,e.uniforms.uTable=ut,e.uniforms.uTableTex={value:xe},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vTb;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTb = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vTb;
uniform vec4 uBookRect;
uniform vec4 uTable;
uniform sampler2D uTableTex;`).replace(`#include <map_fragment>`,`#include <map_fragment>
  {
    vec2 q = (vTb + uTable.yz) * uTable.x;
    diffuseColor.rgb = texture2D(uTableTex, q).rgb * uTable.w;
    vec2 bd = abs(vTb - uBookRect.xy) - uBookRect.zw;
    float dist = length(max(bd, 0.0)) + min(max(bd.x, bd.y), 0.0);
    diffuseColor.rgb *= mix(0.3, 1.0, smoothstep(0.0, 1.5, dist));   // contact occlusion around the book
  }`)},lt.customProgramCacheKey=()=>`book-table-v1`;let dt=new C(new M(260,260).rotateX(-Math.PI/2),lt);dt.name=`table`,dt.receiveShadow=!0,dt.frustumCulled=!1,e.add(dt);let K={x:0,z:0},ft=!0,pt=0,mt=1,ht=l.gutterX0,gt=(e,t)=>e-Math.floor(e/t)*t;function q(e,t){ft&&=(K.x=e,K.z=t,!1),K.x=Math.min(e+l.slackX,Math.max(e-l.slackX,K.x)),K.z=Math.min(t+l.slackZ,Math.max(t-l.slackZ,K.z)),x.position.set(K.x,0,K.z);let n=Math.round(K.x/z),r=Math.round(K.z/z);U.uOff.value.set(K.x-n*z,K.z-r*z,gt(n*z,V*_e*4),gt(r*z,V*_e*4)),U.uAnchorMod.value.set(n&Fa,r&Fa),U.uWorld0.value.set(gt(n*z,256),gt(r*z,256)),U.uTrav.value.x=e-n*z,U.uTrav.value.y=t-r*z,ht=l.gutterX0+v*Math.round((K.x-l.gutterX0)/v),pt=ht-K.x,mt=1,U.uGut.value.x=pt,U.uGut2.value.x=mt;let i=Math.round(K.x),a=Math.round(K.z);dt.position.set(i,st,a),ut.value.y=gt(i,we),ut.value.z=gt(a,we),ct.value.x=K.x-i,ct.value.y=K.z-a}function _t(e,t){let n=Math.floor((K.x-f)/z+.5),r=Math.floor((K.x+f)/z+.5),i=Math.floor((K.z-m)/z+.5),a=Math.floor((K.z+m)/z+.5),o=e/l.inkInTime,s=e/l.inkOutTime,c=!1,u=0;for(let e=i;e<=a;e++)for(let i=n;i<=r;i++){let n=ce(i,e),r=se[n]|P[n];se[n]=0;let a=oe[n];a=t?r:r?Math.min(1,a+o):Math.max(0,a-s),oe[n]=a;let l=a>=1?255:Math.min(254,Math.round(a*a*(3-2*a)*255)),d=Math.round(j[n]*255),f=n*4;(F[f+3]!==l||F[f+2]!==d)&&(F[f+3]=l,F[f+2]=d,c=!0),l>0&&Ae[F[f]]&&u<256&&(Qr.cells[u*2]=i*z,Qr.cells[u*2+1]=e*z,u++)}Qr.count=u,c&&(I.needsUpdate=!0)}return q(0,0),ft=!0,{group:x,page:Ve,table:dt,debugBake:{layers:Ee,VAR_N:A,FEN_N:k,fence:[...O]},centre:K,halfWidth:f,halfDepth:m,update(e,t){q(t.x,t.z),_t(e,!1)},follow(e){q(e.x,e.z)},settle(){_t(0,!0)},markInk(e,t){se[ce(e,t)]=1},setHold(e,t,n){let r=(t&Fa)<<Pa|e&Fa;re[r]===e&&ae[r]===t&&(P[r]=+!!n)},setTwin(e,t,n){let r=(t&Fa)<<Pa|e&Fa;re[r]===e&&ae[r]===t&&(j[r]=n<0?0:n>1?1:n)},inkReady(e,t){let n=(t&Fa)<<Pa|e&Fa;return re[n]===e&&ae[n]===t&&oe[n]>=1},cellOnPage(e,t,n=0){let r=z/2;return Math.abs(e*z-K.x)+r<=f-l.margin+n+1e-6&&Math.abs(t*z-K.z)+r<=m-l.margin+n+1e-6},cellTouchesPage(e,t){let n=z/2;return Math.abs(e*z-K.x)-n<f&&Math.abs(t*z-K.z)-n<m},gutterDip(e,t){let n=e-l.gutterX0,r=1-Math.abs(n-v*Math.round(n/v))/l.gutterHalfWidth;return r<=0?0:-l.gutterDepth*r*r*mt},get gutterX(){return ht},get baked(){return Oe},atlas:De,modelIndex:te,dispose(){e.remove(x),e.remove(dt),De.dispose(),I.dispose(),Be.dispose(),Ze.dispose(),ot.geometry.dispose(),dt.geometry.dispose();for(let e of Pe)e.dispose();lt.dispose(),me&&me.dispose(),ye&&ye.dispose(),Se&&Se.dispose()}}}var Qa=(e,t)=>Math.sqrt(e*e+t*t),$a=z/2,eo=31,to=63,$=41,no=z/40,ro=new i,io=new f,ao=new f,oo=new f,so=new f,co=new d;function lo(e){if(!/^base/i.test(e.name||``))return!1;for(let t=e.parent;t;t=t.parent)if(t.userData&&t.userData.hinge)return!1;return!0}function uo(e,t){let n=new Ce,r=e.getAttribute(`position`).count,i=e;t.normal&&!e.getAttribute(`normal`)&&(i=e.clone(),i.computeVertexNormals());for(let e in t){let a=t[e],o=i.getAttribute(e),s=new Float32Array(r*a);if(o){let t=Math.min(a,o.itemSize);for(let n=0;n<r;n++){for(let e=0;e<t;e++)s[n*a+e]=o.getComponent(n,e);for(let r=t;r<a;r++)s[n*a+r]=+(e===`color`)}}else e===`color`?s.fill(1):e===`uv1`&&s.fill(-1);n.setAttribute(e,new S(s,a))}let a=e.getIndex(),o=new Uint32Array(a?a.count:r);if(a)for(let e=0;e<o.length;e++)o[e]=a.getX(e);else for(let e=0;e<o.length;e++)o[e]=e;return n.setIndex(new S(o,1)),e.boundingBox?n.boundingBox=e.boundingBox.clone():n.computeBoundingBox(),e.boundingSphere?n.boundingSphere=e.boundingSphere.clone():n.computeBoundingSphere(),n}var fo={world:null};function po({scene:e,assets:t,wfc:n,materials:r,quality:o}){let s=W.world,c=new Ue;c.name=`world`,e.add(c);let l=Za({scene:e,assets:t,wfc:n,materials:r,quality:o}),u=new f,d=new Ue;d.name=`tile-batches`,c.add(d);let p=new Map,m=[];function h(e){return e.isMesh&&e.geometry&&e.geometry.getAttribute(`position`)&&e.material&&!e.isSkinnedMesh&&(s.renderBases||!lo(e))}let g=e=>Array.isArray(e.material)?e.material[0]:e.material,_=s.biomeTintEnabled!==!1&&!!s.biomeTint,v=new Set(Object.keys(vn).filter(e=>{let t=vn[e].biomes;return t&&Object.keys(t).length===1&&!t.heartland})),y=_?Ba(`prop`):null,b=_?{uBiomeP:{value:y.rows},uBiomePK:{value:y.keep}}:null,x=W.spring.wind||{enabled:!1},w=!!x.enabled,T=new Float32Array(kr.length);for(let e=0;e<kr.length;e++)T[e]=(x.strength&&x.strength[kr[e]])??1;let E=new Float32Array(kr.length),D=w&&x.spinMatch?new RegExp(x.spinMatch,`i`):null,O=new Map;function k(e,t,n,r,i){let a=e.getIndex(),o=e.getAttribute(`position`),s=new Int32Array(o.count).fill(-1),c=[],l=[];for(let e=0;e<t.length;e++)if(t[e]===n)for(let t=0;t<3;t++){let n=a?a.getX(e*3+t):e*3+t;s[n]<0&&(s[n]=c.length,c.push(n)),l.push(s[n])}let u=new Ce;for(let t in e.attributes){let n=e.attributes[t],a=new Float32Array(c.length*n.itemSize);for(let e=0;e<c.length;e++)for(let t=0;t<n.itemSize;t++)a[e*n.itemSize+t]=n.getComponent(c[e],t);if(t===`position`)for(let e=0;e<c.length;e++)a[e*3]-=r,a[e*3+1]-=i;u.setAttribute(t,new S(a,n.itemSize))}return u.setIndex(l),u.computeBoundingBox(),u.computeBoundingSphere(),u}function A(e){if(D===null||!D.test(e.name||``))return null;let t=e.geometry;if(O.has(t.uuid))return O.get(t.uuid);let n=null,r=t.getAttribute(`position`),i=t.getIndex(),a=(i?i.count:r.count)/3|0,o=new Uint8Array(a),s=0,c=1e9,l=-1e9,u=1e9,d=-1e9;for(let e=0;e<a;e++){let t=!0;for(let n=0;n<3;n++)r.getZ(i?i.getX(e*3+n):e*3+n)<x.spinZMin&&(t=!1);if(t){o[e]=1,s++;for(let t=0;t<3;t++){let n=i?i.getX(e*3+t):e*3+t,a=r.getX(n),o=r.getY(n);a<c&&(c=a),a>l&&(l=a),o<u&&(u=o),o>d&&(d=o)}}}if(s>0&&s<a){let e=new f((c+l)/2,(u+d)/2,0);n={body:k(t,o,0,0,0),part:k(t,o,1,e.x,e.y),hub:e}}return O.set(t.uuid,n),n}{let e=new Map,n=t.modelIds&&t.modelIds.length?t.modelIds:Object.keys(vn);for(let r of n){let n=null;try{n=t.getTilePrototype(r)}catch{n=null}n&&n.traverse(t=>{if(!h(t))return;let n=g(t),r=e.get(n.uuid);r||e.set(n.uuid,r={material:n,geos:new Map,spec:{}});let i=A(t);i?(r.geos.set(i.body.uuid,i.body),r.geos.set(i.part.uuid,i.part)):r.geos.set(t.geometry.uuid,t.geometry)})}for(let t of e.values())ie(t.material,[...t.geos.values()])}function ee(e){let t=e.emissive;return!!(t&&t.isColor&&t.r+t.g+t.b>0&&(e.emissiveIntensity===void 0||e.emissiveIntensity>0))}function te(e){if(e.userData.biomeTint)return;e.userData.biomeTint=!0;let t=y.count,n=e.onBeforeCompile,r=e.customProgramCacheKey;e.onBeforeCompile=(r,i)=>{n&&n.call(e,r,i),Object.assign(r.uniforms,b);let a=`
varying vec4 vBt0;
varying vec4 vBt1;
varying vec4 vBt2;
varying float vBtK;
`,o=`vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );`,s=`{ int bi = clamp( int( getBatchingColor( getIndirectIndex( gl_DrawID ) ).r - 0.5 ), 0, ${t-1} );
        vBt0 = uBiomeP[ bi * 3 ]; vBt1 = uBiomeP[ bi * 3 + 1 ]; vBt2 = uBiomeP[ bi * 3 + 2 ]; vBtK = uBiomePK[ bi ]; }`,c=r.vertexShader;if(c.includes(o)||(c=c.replace(`#include <color_vertex>`,De.color_vertex)),!c.includes(o)){console.warn(`[world] biome tint hook not applied (unexpected shader)`);return}r.vertexShader=c.replace(o,s).replace(`void main() {`,`void main() {
	vBt0 = vec4( 1.0, 0.0, 0.0, 0.0 ); vBt1 = vec4( 0.0, 1.0, 0.0, 0.0 ); vBt2 = vec4( 0.0, 0.0, 1.0, 0.0 ); vBtK = 0.0;`).replace(`#include <common>`,`#include <common>${a}#ifdef USE_BATCHING_COLOR\nuniform vec4 uBiomeP[${t*3}];\nuniform float uBiomePK[${t}];\n#endif\n`);let l=`
diffuseColor.rgb = biomeTint( diffuseColor.rgb, vBt0, vBt1, vBt2, vBtK );
`,u=r.fragmentShader.replace(`#include <common>`,`#include <common>`+a+Ra),d=`vec3 paperAN = abs( vPaperNrm );`;u=u.includes(d)?u.replace(d,l+d):u.replace(`#include <color_fragment>`,`#include <color_fragment>`+l),r.fragmentShader=u},e.customProgramCacheKey=()=>(r?r.call(e):``)+`|biome-tint-v2`,e.needsUpdate=!0}function re(e,t){let n={position:3,normal:3};for(let e of t)for(let t in e.attributes){if(t===`position`||t===`normal`)continue;let r=e.attributes[t];n[t]=Math.max(n[t]||0,r.itemSize)}return e.vertexColors&&!n.color&&(n.color=3),n}function ie(e,t){let n=re(e,t),r=0,i=0;for(let e of t)r+=e.getAttribute(`position`).count,i+=e.getIndex()?e.getIndex().count:e.getAttribute(`position`).count;let a=new qe(1024,Math.max(r,64)+256,Math.max(i,64)+512,e);a.name=`tiles:`+(e.name||e.uuid.slice(0,8)),a.castShadow=!0,a.receiveShadow=!0,a.sortObjects=!1,a.perObjectFrustumCulled=!0,a.frustumCulled=!1;let o={mesh:a,material:e,geoIds:new Map,spec:n,verts:Math.max(r,64)+256,indices:Math.max(i,64)+512,usedV:0,usedI:0,instances:0,tinted:_&&!ee(e)};o.tinted&&te(e),p.set(e.uuid,o),m.push(o),d.add(a);for(let e of t)ae(o,e);return o}function ae(e,t){let n=e.geoIds.get(t.uuid);if(n!==void 0)return n;let r=uo(t,e.spec),i=r.getAttribute(`position`).count,a=r.getIndex().count;return(e.usedV+i>e.verts||e.usedI+a>e.indices)&&(e.verts=Math.max(e.verts*2,e.usedV+i),e.indices=Math.max(e.indices*2,e.usedI+a),e.mesh.setGeometrySize(e.verts,e.indices)),n=e.mesh.addGeometry(r),e.usedV+=i,e.usedI+=a,e.geoIds.set(t.uuid,n),n}function oe(e){let t=g(e),n=p.get(t.uuid);n||=ie(t,[e.geometry]);for(let t in e.geometry.attributes)t in n.spec||n.warned||(n.warned=!0,console.warn(`[world] geometry attribute not in batch layout, ignored:`,t));let r=ae(n,e.geometry);n.instances+1>n.mesh.maxInstanceCount&&n.mesh.setInstanceCount(n.mesh.maxInstanceCount*2);let i=n.mesh.addInstance(r);return n.instances++,n.mesh.setVisibleAt(i,!1),(n.tinted||ee(n.material))&&n.mesh.setColorAt(i,co.setRGB(1,1,1)),{b:n,id:i}}let j=new Map,M=e=>/^(tree|flowers|haystack|scarecrow|hedge|beehive)/.test(e)?1:/^fence/.test(e)?2:/^(bush|tuft)/.test(e)?3:0,se=/(^|_)(log|boulder|rock|stone|crag|hedge|fence|hive|woodpile|crate|barrel|cart|well|fountain|bench|stall|sled|bed|stump|side_[ew]|ridge|dune|drift|ice|column|steps|pots|snowman|trough|bale|back_\d|front_\d|hay|tent|fire|pear|lamp|lantern|milestone|spring)/,N=/^(bush|tuft|flowers?|reeds?|fern|mushroom|shroom|sheep|cow|chicken|hen|pig|dog|cat|pet|goat|horse|duck|bird|grass)/,P=new Float32Array(1681),F=new Float32Array(1681),I=new Float32Array(1681),L=new Uint8Array(1681),R=new Uint8Array(1681),le=new Int32Array(1681);function ue(e,t,n,r){let i=1e3,a=no,o=no*Math.SQRT2,s=r===!0?0:i;for(let r=0;r<n.length;r++)n[r]=e[r]&t?0:i;let c=(e,t)=>e<0||t<0||e>=$||t>=$?s:n[t*$+e];for(let e=0;e<$;e++)for(let t=0;t<$;t++){let r=e*$+t;n[r]=Math.min(n[r],c(t-1,e)+a,c(t,e-1)+a,c(t-1,e-1)+o,c(t+1,e-1)+o)}for(let e=40;e>=0;e--)for(let t=40;t>=0;t--){let r=e*$+t;n[r]=Math.min(n[r],c(t+1,e)+a,c(t,e+1)+a,c(t+1,e+1)+o,c(t-1,e+1)+o)}}function de(e,t,n,r,i){let a=0,o=0,c=s.blockerPadding-s.pathPadding;for(let e=0;e<R.length;e++){let t=i[e];R[e]=t===3?0:t===2?1:t===1?+(Math.min(P[e]-s.blockerPadding,F[e]-r)+c>0):+(P[e]>n&&F[e]>r&&L[e]===0)}let l=e=>{R[e]===1&&(R[e]=2,le[a++]=e)};for(let e=0;e<$;e++)l(e),l(1640+e),l(e*$),l(e*$+$-1);for(;a>0;){let e=le[--a],t=e%$,n=e/$|0;t>0&&l(e-1),t<40&&l(e+1),n>0&&l(e-$),n<40&&l(e+$)}for(let n=0;n<R.length;n++)R[n]===1&&(e[n]|=t,o++);return o}function fe(e,t,n,r){let i=s.blockerPadding,a=s.lowBlockerPadding;L.fill(0);let o=s.closeRadius||0;if(o>0){ue(e,t|n,I);for(let e=0;e<R.length;e++)R[e]=I[e]<=o?0:1;ue(R,1,P,!0);for(let i=0;i<L.length;i++)L[i]=+(P[i]>o+1e-4&&r[i]===0&&!(e[i]&(t|n)))}ue(L,1,I),ue(e,t,P),ue(e,n,F),s.fillEnclosed!==!1&&(de(e,t,Math.max(i,s.fillPadding),a,r)>0&&ue(e,t,P),de(e,t,i,a,r)>0&&ue(e,t,P));let c=new Float32Array(1681);for(let e=0;e<c.length;e++)c[e]=Math.min(P[e]-i,F[e]-a,I[e]-s.closePadding);return c}function pe(e,n=0){let r={sdf:null,sdfDry:null,sdfDryNF:null,deck:null,pond:e===`pond`,viewDep:!1,odd:null,pivots:null,houseS:1};n===0&&j.set(e,r);let o=null;try{o=t.getTilePrototype(e).clone(!0)}catch{return r}o.position.set(0,0,0),o.rotation.set(0,0,0),o.scale.set(1,1,1),o.updateMatrixWorld(!0);let c=(vn[e]||vn.meadow).sockets,l=c.n===`path`&&c.s===`path`&&(c.e===`river`||c.w===`river`),u=new Uint8Array(1681),d=!1,f=!v.has(e),p=new Map,m=l?new Float32Array($).fill(-1):null,h=s.blockBandLo,g=s.blockBandHi,_=new a,y=[];o.traverse(e=>{e.isMesh&&e.geometry&&!lo(e)&&y.push(e)});let b=s.cards&&s.cards.enabled!==!1&&s.cards.collide!==!1?Se(e,o,y):null;b!==null&&(r.houseS=b.houseS||1,r.pivots=[...b.pivots.values()].filter(Boolean));let x=new i;if(o.traverse(e=>{if(!e.isMesh||!e.geometry||lo(e))return;let t=e.geometry.getAttribute(`position`);if(!t)return;let i=y.indexOf(e);x.copy(e.matrixWorld);let a=b!==null&&Re(b,i,n);a&&x.premultiply(Pe),_.setFromBufferAttribute(t).applyMatrix4(x);let c=0,l=!1,v=!1,S=!0,C=null;for(let t=e;t&&t!==o;t=t.parent){let e=String(t.name||``).replace(/^.*__/,``),n=e.replace(/_x[bf]$/,``);n&&(c||=M(n),S&&(v=N.test(n),S=!1,C=p.get(n),C||p.set(n,C={cells:new Set,bits:0,cross:!1}),e!==n&&(C.cross=!0)),se.test(n)&&(l=!0))}let w=_.max.y,T=w>=s.blockMinHeight&&c!==3&&!(v&&w<s.blockMinHeight+.25),E=!T&&!v&&c!==3&&l&&w>=s.lowBlockMinHeight,D=(T||E)&&(b===null||b.thin[i]!==1);D&&a&&b.cardJ[i]<50&&(r.viewDep=!0);let O=0;if(D&&(O=1,f&&c!==1&&(O|=2,c!==2&&(O|=4)),f||(O=7),E&&(O<<=3)),s.debugPieces!==!1&&(r.pieces||=[]).push([e.name,+w.toFixed(2),T?`T`:E?`L`:`-`]),!D&&!m)return;let k=e.geometry.getIndex(),A=(k?k.count:t.count)/3;for(let e=0;e<A;e++){let n=k?k.getX(e*3):e*3,r=k?k.getX(e*3+1):e*3+1,i=k?k.getX(e*3+2):e*3+2;ao.fromBufferAttribute(t,n).applyMatrix4(x),oo.fromBufferAttribute(t,r).applyMatrix4(x),so.fromBufferAttribute(t,i).applyMatrix4(x);let a=Math.min(ao.y,oo.y,so.y),o=Math.max(ao.y,oo.y,so.y),c=D&&o>=h&&a<=g,l=!1;if(m&&o>.03){io.subVectors(oo,ao).cross(so.clone().sub(ao));let e=io.length();l=e>1e-9&&Math.abs(io.y)/e>.6}if(!c&&!l)continue;let f=Math.max(ao.distanceTo(oo),oo.distanceTo(so),so.distanceTo(ao)),p=Math.min(160,Math.max(1,Math.ceil(f/.02)));for(let e=0;e<=p;e++)for(let t=0;t<=p-e;t++){let n=e/p,r=t/p,i=ao.x+(oo.x-ao.x)*n+(so.x-ao.x)*r,a=ao.y+(oo.y-ao.y)*n+(so.y-ao.y)*r,o=ao.z+(oo.z-ao.z)*n+(so.z-ao.z)*r;if(c&&a>=h&&a<=g&&Math.abs(i)<=$a&&Math.abs(o)<=$a&&!(m&&Math.abs(i)<=s.deckClearHalf)){let e=Math.round((o+$a)/no)*$+Math.round((i+$a)/no);u[e]|=O,C!==null&&(C.cells.add(e),C.bits|=O),d=!0}if(l&&Math.abs(i)<=.16&&Math.abs(o)<=$a&&a<.7){let e=Math.round((o+$a)/no);a>m[e]&&(m[e]=a)}}}}),d){let t=new Uint8Array(1681),n=s.ponds&&s.ponds[e];for(let r=0;r<$;r++)for(let i=0;i<$;i++){let a=i*no-$a,o=r*no-$a,l=xt(c,`path`,a,o,_t),u=xt(c,`river`,a,o,q),d=l&&u?2:u?3:+!!l;if(d===0&&e===`pond`&&a*a+o*o<(s.pondRadius+s.waterPadding)*(s.pondRadius+s.waterPadding)&&(d=3),d===0&&n){let e=a-n[0],t=o-n[1],r=n[2]+s.waterPadding;e*e+t*t<r*r&&(d=3)}t[r*$+i]=d}if(s.hullFill!==!1)for(let e of p.values()){if(!e.cross||e.cells.size<3)continue;let n=[...e.cells].map(e=>[e%$,e/$|0]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]),r=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),i=[],a=[];for(let e of n){for(;i.length>=2&&r(i[i.length-2],i[i.length-1],e)<=0;)i.pop();i.push(e)}for(let e=n.length-1;e>=0;e--){let t=n[e];for(;a.length>=2&&r(a[a.length-2],a[a.length-1],t)<=0;)a.pop();a.push(t)}let o=i.slice(0,-1).concat(a.slice(0,-1));if(o.length<3)continue;let c=$,l=0,d=$,f=0;for(let e of o)e[0]<c&&(c=e[0]),e[0]>l&&(l=e[0]),e[1]<d&&(d=e[1]),e[1]>f&&(f=e[1]);if(!((l-c)*no>s.hullMaxSize||(f-d)*no>s.hullMaxSize))for(let n=d;n<=f;n++)for(let i=c;i<=l;i++){if(t[n*$+i]!==0)continue;let a=!0;for(let e=0;e<o.length&&a;e++)r(o[e],o[(e+1)%o.length],[i,n])<0&&(a=!1);a&&(u[n*$+i]|=e.bits)}}r.sdf=fe(u,1,8,t);let i=!1,a=!1;for(let e=0;e<u.length;e++){let t=u[e];(!!(t&1)!=!!(t&2)||!!(t&8)!=!!(t&16))&&(i=!0),(!!(t&2)!=!!(t&4)||!!(t&16)!=!!(t&32))&&(a=!0)}r.sdfDry=i?fe(u,2,16,t):r.sdf,r.sdfDryNF=a?fe(u,4,32,t):r.sdfDry}if(m){let e=!1;for(let t=0;t<$;t++)m[t]>.03&&(e=!0);let t=new Float32Array($);if(e){let e=-1,n=0;for(let r=0;r<=$;r++){let i=r===$?0:m[r];if(r===$||i>=0){for(let a=e+1;a<r;a++)t[a]=n+(i-n)*((a-e)/(r-e));r<$&&(t[r]=i),e=r,n=i}}}else if(s.deckFallbackHeight>0)for(let e=0;e<$;e++){let n=e/40*2-1;t[e]=s.deckFallbackHeight*Math.max(0,Math.cos(n*Math.PI*.62))}let n=new Float32Array($);for(let e=0;e<$;e++){let n=Math.abs(e/40*2-1);t[e]*=1-ne.smoothstep(n,.72,.97)}for(let e=0;e<3;e++){for(let e=0;e<$;e++)n[e]=(t[Math.max(0,e-1)]+t[e]*2+t[Math.min(40,e+1)])/4;t.set(n)}t[0]=t[40]=0;let i=s.deckMaxSlope*no;for(let e=1;e<$;e++)t[e]>t[e-1]+i&&(t[e]=t[e-1]+i);for(let e=39;e>=0;e--)t[e]>t[e+1]+i&&(t[e]=t[e+1]+i);let a=0;for(let e=0;e<$;e++)a=Math.max(a,t[e]);r.deck=a>.01?t:null}return r}let B=e=>j.get(e)||pe(e),me=Array(4096).fill(null);function he(e,t){let r=(t&to)<<6|e&to,i=me[r];if(i!==null&&i.x===e&&i.z===t)return i;let a=n.get(e,t);return me[r]=a,a}let ge=Array(1024).fill(null),V=[],_e=new Map,ve=0,ye=0;function be(e,t){let n=ge[(t&eo)<<5|e&eo];return n!==null&&n.cx===e&&n.cz===t?n:null}function xe(e){let n=t.getTilePrototype(e).clone(!0);n.matrixAutoUpdate=!0;let r={tileId:e};if(D!==null){let e=[];n.traverse(t=>{h(t)&&A(t)&&e.push(t)});for(let t of e){let e=A(t);t.geometry=e.body;let n=new C(e.part,t.material);n.name=t.name+`_spin`,n.userData.spin=!0,n.position.copy(e.hub),n.castShadow=t.castShadow,n.receiveShadow=t.receiveShadow,t.add(n),n.updateMatrixWorld(!0)}}let i=null;Ae!==null&&(i=new Map,n.updateMatrixWorld(!0),n.traverse(e=>{if(!h(e))return;let t=e;for(;t.parent&&t.parent!==n;)t=t.parent;if(t.parent!==n)return;e.geometry.boundingBox||e.geometry.computeBoundingBox();let r=e.geometry.boundingBox,a=t.matrixWorld.elements,o=i.get(t);o||i.set(t,o=[0,0]);for(let t=0;t<8;t++){io.set(t&1?r.max.x:r.min.x,t&2?r.max.y:r.min.y,t&4?r.max.z:r.min.z).applyMatrix4(e.matrixWorld),io.y-a[13]>o[0]&&(o[0]=io.y-a[13]);let n=Qa(io.x-a[12],io.z-a[14]);n>o[1]&&(o[1]=n)}}));let a=ka(n,r),o=[],s=[];n.traverse(e=>{h(e)&&e.visible!==!1&&(o.push(e),s.push(oe(e)))});let c=[],l=a.sway||[];for(let e=0;e<o.length;e++)for(let t=o[e];t&&t!==n;t=t.parent){let n=!1;for(let e=0;e<l.length;e++)l[e].node===t&&(n=!0);if(n){c.push(e);break}}let u=!1;for(let e=0;e<l.length;e++)l[e].spin!==null&&(u=!0);ye++;let d=null,f=null,p=null;if(!v.has(e)){d=new Uint8Array(o.length),f=new Uint8Array(o.length),p=new Uint8Array(o.length);let t=[];for(let r=0;r<o.length;r++){let i=0,a=``;for(let e=o[r];e&&e!==n&&!i;e=e.parent)a=String(e.name||``).replace(/^.*__/,``).replace(/_x[bf]$/,``),i=M(a);if((Xe.test(a)||Xe.test(String(o[r].name||``).replace(/^.*__/,``)))&&(p[r]=1),!i)continue;i===3&&/^bush/.test(a)&&(f[r]=1),(e===`meadow`&&/^haystack/.test(a)||e===`meadow_flowers`&&/^beehive/.test(a))&&(f[r]=2);let s=t.indexOf(a);s<0&&(s=t.length,t.push(a)),d[r]=i|(s&31)<<2}}let m=Se(e,n,o),g=null,_=null,y=null;if(i!==null&&m.card!==null){g=new Float32Array(o.length),_=new Float32Array(o.length),y=new Float32Array(o.length);for(let e=0;e<o.length;e++){let t=m.card[e]===null?void 0:i.get(m.card[e]);t&&(_[e]=t[0],y[e]=t[1])}}return{card:m.card,cardS:m.cardS,cardJ:m.cardJ,cardP:m.cardP,thin:m.thin,thinAny:m.thinAny,room:g,roomH:_,roomW:y,roomOn:!1,cls:d,bushy:f,keep:p,hide:null,key:``,cx:0,cz:0,cell:null,group:n,fold:a,info:r,model:e,meshes:o,inst:s,shown:!1,pending:!1,guard:!1,held:0,timer:0,dirty:!1,index:-1,flipAt:-1e9,biome:0,swayIdx:Int16Array.from(c),spins:u,wind:1,cy:1,sy:0}}function Se(e,t,n){let r=Array(n.length).fill(null),i=new Float32Array(n.length),a=new Float32Array(n.length),o=new Uint8Array(n.length),c=!1,l=!1,u=null,d=new Map,p=s.cards&&(/^(village|village_b|snow_hamlet)$/.test(e)?s.cards.houseRow:s.cards.house)||0;if(s.cards&&s.cards.enabled!==!1)for(let m=0;m<n.length;m++){let h=n[m];for(;h.parent&&h.parent!==t;)h=h.parent;if(h.parent!==t)continue;let g=String(h.name||``).replace(/^.*__/,``),_=0,v=!1,y=!1;if(Ma(e,g)&&(o[m]=1,c=!0),ke.test(g)&&h.children.some(e=>/_x[bf]$/.test(e.name||``))?(y=!0,_=Te.test(g)?s.cards.tree:1):we.test(g)?(v=!0,_=/^reeds/.test(g)?s.cards.reeds:/^(bush|snowbush|thorn)/.test(g)?s.cards.bush:/^(flowers|desert_flowers|tuft|fern|mushrooms)/.test(g)?s.cards.small:s.cards.prop):Te.test(g)&&(_=s.cards.tree),!_&&p>0&&p!==1){let e=Ee.exec(g);if(e){let o=d.get(e[1]);if(o===void 0){let n=null,r=null;for(let i of t.children){let t=String(i.name||``).replace(/^.*__/,``);t===e[1]+`_front`?n=i:t===e[1]+`_back`&&(r=i)}o=n&&r?new f().addVectors(n.position,r.position).multiplyScalar(.5).setY(0):null,d.set(e[1],o)}o&&(r[m]=h,i[m]=p,a[m]=200,(u||=Array(n.length).fill(null))[m]=o,l=!0)}continue}if(!_||!v&&!y&&_===1)continue;r[m]=h,i[m]=_,l=!0;let b=(ja(g)%1e3/1e3-.5)*2*(s.cards.jitterDeg||0)*Math.PI/180;a[m]=v?b:y?100+b*.6:99}return{card:l?r:null,cardS:i,cardJ:a,cardP:u,thin:o,thinAny:c,pivots:d,houseS:p}}let we=/^(bush|flowers|tuft|rock|fern|mushrooms|desert_flowers|thorn|snowbush|reeds|stump|pebble|stone_[a-d](_|$)|ice_rock|mossy_boulder|barrel|pots|crates|hay|hives|beehive|woodpile|sled|snowman|cart|bench|sign(_|$)|guidepost|scarecrow|picnic|shroom_c|well|fence$|fence(?:_(?:l|r|ne|yard_[ab]))?_0$)/,Te=/^(tree|birch|pear)/,Ee=/^((?:house|cottage|cabin|manor)(?:_[a-z])?)_(?:front|back|roof_[bf]|wall_[lr]|chim|chim_lid|chim_x)$/,Oe=new f,ke=/^(tree|birch|pear|pine|cactus|palm|dead_tree|shroom|column)/,Ae=s.makeRoom&&s.makeRoom.enabled!==!1&&s.cards&&s.cards.enabled!==!1?s.makeRoom:null,je=Ae===null?0:(Ae.leanDeg??50)*Math.PI/180,Ne={rx:1,rz:0},Pe=new i;function Fe(e,t,n){let r=Math.cos(t)*n,i=Math.sin(t)*n,a=e[12],o=e[13],s=e[14];Pe.set(r,0,i,a-r*a-i*s,0,n,0,o-n*o,-i,0,r,s+i*a-r*s,0,0,0,1)}function Ie(e,t,n){if(t<50){let r=Math.atan2(e[2],e[0])-n+t;return r-Math.PI*Math.round(r/Math.PI)}if(t>=99.5){let r=Math.atan2(e[2],e[0])-n+(s.cards.crossDeg??45)*Math.PI/180+(t-100);return r-Math.PI/2*Math.round(r/(Math.PI/2))}return 0}let Le=new i;function Re(e,t,n){if(e.card===null||e.card[t]===null)return!1;let r=e.card[t],i=e.cardJ[t],a=e.cardS[t];if(i>150){let n=e.cardP[t];return Pe.set(a,0,0,n.x-a*n.x,0,a,0,0,0,0,a,n.z-a*n.z,0,0,0,1),!0}let o=Le.compose(r.position,r.quaternion,r.scale).elements;return Fe(o,Ie(o,i,Sn(n)),a),!0}let Be=new f,Ve=new f,He=new f,We=new i;function Ge(e,t){let n=e.card[t],r=e.cardJ[t];if(r>150){let n=(e.fold.progress-.2)/.7;if(!(n>0))return;n>1&&(n=1),n=n*n*(3-2*n),Oe.copy(e.cardP[t]).applyMatrix4(e.group.matrixWorld);let r=1+(e.cardS[t]-1)*n;Pe.set(r,0,0,Oe.x-r*Oe.x,0,r,0,Oe.y-r*Oe.y,0,0,r,Oe.z-r*Oe.z,0,0,0,1),ro.premultiply(Pe);return}let i=n.matrixWorld.elements,a=(i[5]/(Math.hypot(i[4],i[5],i[6])||1)-.3)/.65;if(!(a<=0)&&(a>1&&(a=1),a=a*a*(3-2*a),Fe(i,Ie(i,r,Math.atan2(Ne.rz,Ne.rx))*a,1+(e.cardS[t]-1)*a),ro.premultiply(Pe),e.room!==null&&e.room[t]!==0)){let n=Math.abs(e.room[t]);Pe.makeRotationAxis(Be.set(-Ne.rz,0,Ne.rx),(e.room[t]>0?-1:1)*je*a*n*n*(3-2*n));let r=Pe.elements,o=i[12],s=i[13],c=i[14];r[12]=o-(r[0]*o+r[4]*s+r[8]*c),r[13]=s-(r[1]*o+r[5]*s+r[9]*c),r[14]=c-(r[2]*o+r[6]*s+r[10]*c),ro.premultiply(Pe)}}function Ke(e){let t=e.fold.sway;for(let e=0;e<t.length;e++)t[e].node.updateMatrixWorld(!0);let n=e.meshes,r=e.swayIdx;for(let t=0;t<r.length;t++){let i=r[t];ro.copy(n[i].matrixWorld),e.card!==null&&e.card[i]!==null&&Ge(e,i);let a=ro.elements;a[12]-=u.x,a[13]-=u.y,a[14]-=u.z,e.inst[i].b.mesh.setMatrixAt(e.inst[i].id,ro)}}function Je(e){e.group.updateMatrixWorld(!0);let t=e.meshes;for(let n=0;n<t.length;n++){ro.copy(t[n].matrixWorld),e.card!==null&&e.card[n]!==null&&Ge(e,n);let r=ro.elements;r[12]-=u.x,r[13]-=u.y,r[14]-=u.z,e.inst[n].b.mesh.setMatrixAt(e.inst[n].id,ro)}e.dirty=!1}function Ye(e,t){if(e.shown===t)return;e.shown=t,t&&Je(e);let n=e.hide;for(let r=0;r<e.inst.length;r++)e.inst[r].b.mesh.setVisibleAt(e.inst[r].id,t&&!(n&&n[r]));l.setHold(e.cx,e.cz,t),t||l.setTwin(e.cx,e.cz,1)}let Xe=/^(reeds?|rock|boulder|stone|crag|haystack|fence|roof|log|well|bridge|ramp|side_|post|lantern|sign)/,Ze=(e,t)=>(Math.imul(e*73856093^t*19349663^1540483477,2654435761)>>>9)%100<(s.hayDrop??60);function Qe(e,t,n,r){if($e(e,t,n,r),!e.thinAny)return;let i=e.thin,a=e.hide;a===null&&(a=e.hideBuf||=new Uint8Array(i.length),a.fill(0));for(let e=0;e<i.length;e++)i[e]===1&&(a[e]=1);e.hide=a}function $e(e,t,n,r){let i=e.cls,a=i&&s.biomeCull!==!1?Ha(t):0,o=i&&(e.model===`meadow`||e.model===`meadow_flowers`)&&s.biomeCull!==!1&&Ze(n,r);if(!a){if(!o){e.hide=null;return}let t=e.hideBuf||=new Uint8Array(i.length);for(let n=0;n<i.length;n++)t[n]=+(e.bushy[n]===2);e.hide=t;return}let c=kr[a],l=c===`desert`||c===`snow`,u=!1,d=e.hideBuf||=new Uint8Array(i.length);for(let t=0;t<i.length;t++){let n=i[t]&3,r=0;n===1?r=+!!l:n===2?r=+(c===`desert`):n===3&&(r=l&&e.bushy[t]===1?1:0),o&&e.bushy[t]===2&&(r=1),d[t]=r,r&&(u=!0)}e.hide=u?d:null}function et(e,t){let r=(t&eo)<<5|e&eo;ge[r]!==null&&tt(ge[r],!0);let i=he(e,t),a=_e.get(i.model),o;if(a&&a.length?(o=a.pop(),ve--):o=xe(i.model),o.cx=e,o.cz=t,o.cell=i,o.key=e+`,`+t,o.info.tileId=i.tileId,o.group.userData.tileId=i.tileId,o.group.position.set(e*z,0,t*z),o.group.rotation.y=Sn(i.rot),o.cy=Math.cos(o.group.rotation.y),o.sy=Math.sin(o.group.rotation.y),w){Rr(n.seed,e,t,E);let r=0;for(let e=0;e<E.length;e++)r+=E[e]*T[e];o.wind=r}let c=v.has(o.model)&&s.biomeTintOwnArt!==!0?0:Ha(i);if(c!==o.biome){o.biome=c,co.setRGB(1+c,1,1);let e=o.keep!==null&&s.biomeTintKeep&&s.biomeTintKeep[kr[c]]===!0;for(let t=0;t<o.inst.length;t++)o.inst[t].b.tinted&&(e&&o.keep[t]===1?(co.setRGB(1,1,1),o.inst[t].b.mesh.setColorAt(o.inst[t].id,co),co.setRGB(1+c,1,1)):o.inst[t].b.mesh.setColorAt(o.inst[t].id,co))}return Qe(o,i,e,t),o.room!==null&&(o.room.fill(0),o.roomOn=!1),o.fold.snap(0),o.shown=!1,o.pending=!1,o.timer=0,o.dirty=!0,o.flipAt=-1e9,o.index=V.length,V.push(o),ge[r]=o,nt.emit(`tile:spawn`,{x:e,z:t,tileId:i.tileId,rot:i.rot}),o}function tt(e,t){t&&!e.fold.settled&&e.fold.snap(0),Ye(e,!1),e.pending=!1;let n=(e.cz&eo)<<5|e.cx&eo;ge[n]===e&&(ge[n]=null);let r=V.pop();r!==e&&(V[e.index]=r,r.index=e.index),e.index=-1;let i=_e.get(e.model);i||_e.set(e.model,i=[]),i.push(e),ve++,nt.emit(`tile:despawn`,{x:e.cx,z:e.cz,tileId:e.cell.tileId})}function rt(e){e.pending=!1,Ye(e,!0),e.flipAt=K,e.fold.setTarget(1,0),nt.emit(`tile:rise`,{x:e.cx,z:e.cz,tileId:e.cell.tileId})}let G={x:0,z:0,px:0,pz:0,dx:0,dz:-1,sx:0,sz:-1,valid:!1,fresh:!1},at=NaN,ot=NaN,st=Me*s.nearRadiusMul,ct=s.foldBehind,lt=s.foldBehind-s.foldBehindHysteresis,ut=0,dt=0,K=0;function ft(e){let t=Math.min(1,Math.max(0,(e-.04)/.5));return 1-t*t*(3-2*t)}function pt(){let e=it.listener;if(e&&Math.abs(e.rightX)+Math.abs(e.rightZ)>.5&&!(Math.abs(e.rightX-Ne.rx)+Math.abs(e.rightZ-Ne.rz)<.015)){Ne.rx=e.rightX,Ne.rz=e.rightZ;for(let e=0;e<V.length;e++)V[e].card!==null&&(V[e].dirty=!0)}}function mt(e,t){if(Ae===null||!G.valid)return;let n=-Ne.rz,r=Ne.rx,i=Math.max(18,Math.min(60,it.camPitch||(Ae.pitchDeg??42))),a=Math.tan(i*Math.PI/180),o=t?1:1-Math.exp(-e/(Ae.ease||.22)),s=Math.min(3.4,Math.max(Ae.reach??1.6,1.15/a))+$a;for(let e=0;e<V.length;e++){let t=V[e];if(t.room===null||!t.shown)continue;let i=Ae.enabled!==!1&&t.fold.target===1&&Math.abs(t.cx*z-G.px)<s&&Math.abs(t.cz*z-G.pz)<s;if(!i&&!t.roomOn)continue;let c=!1,l=t.room;for(let e=0;e<l.length;e++){let s=t.card[e];if(s===null||t.cardJ[e]>150)continue;let u=0,d=l[e];if(i&&!(t.hide!==null&&t.hide[e])){let i=s.matrixWorld.elements,o=i[12]-G.px,c=i[14]-G.pz,l=o*n+c*r,f=o*Ne.rx+c*Ne.rz,p=t.cardS[e];l>(Ae.minAhead??.05)&&Math.abs(f)<t.roomW[e]*p*(Ae.width??.75)+(Ae.side??.1)&&t.roomH[e]*p-l*a>(Ae.cover??.3)&&(u=d===0?f>=0?1:-1:d>0?1:-1)}if(d===u){u!==0&&(c=!0);continue}let f=d+(u-d)*o;Math.abs(u-f)<.004&&(f=u),l[e]=f,t.dirty=!0,f!==0&&(c=!0)}t.roomOn=c}}function ht(e,t,r){{let t=Math.max(0,Math.min(s.viewReachMax??1.5,it.viewReach||0));if(r||G.fresh)dt=t;else if(dt!==t){let n=e*(s.viewReachRate??.85);dt+=Math.max(-n,Math.min(n,t-dt))}}let i=Me+dt,a=st+dt;pt(),mt(e,r||G.fresh);let o=G.x/z,c=G.z/z,u=o+G.dx*s.forwardBias,d=c+G.dz*s.forwardBias,f=Math.round(o),p=Math.round(c),m=s.inkLead,h=Math.ceil(i+s.forwardBias+m)+1;(f!==at||p!==ot)&&(at=f,ot=p,n.ensureRegion&&n.ensureRegion(f,p,h+1)),K+=e;for(let e=p-h;e<=p+h;e++)for(let n=f-h;n<=f+h;n++){let f=Qa(n-o,e-c),p=Qa(n-u,e-d);if(p>=i+m&&f>=a+m||!l.cellTouchesPage(n,e))continue;l.markInk(n,e);let h=-((n-o)*G.dx+(e-c)*G.dz);if((p<i||f<a)&&(r||h<lt)){let a=be(n,e);if(a===null){if(t<=0)continue;t--,a=et(n,e)}a.shown?a.fold.target!==1&&l.cellOnPage(n,e,0)&&(f<s.reflipRadius||K-a.flipAt>=s.minFlipInterval)&&(a.flipAt=K,a.fold.setTarget(1,0),nt.emit(`tile:rise`,{x:n,z:e,tileId:a.cell.tileId})):a.pending||(a.pending=!0,a.guard=!G.fresh&&!r,a.held=0,a.timer=r||f<i-.75&&!G.fresh?0:f*s.rippleDelay+(Zn(n,e,911)-.5)*2*s.rippleJitter,a.timer<0&&(a.timer=0))}}let g=0;ut=0;for(let t=V.length-1;t>=0;t--){let n=V[t],f=Qa(n.cx-o,n.cz-c),p=Qa(n.cx-u,n.cz-d),m=-((n.cx-o)*G.dx+(n.cz-c)*G.dz),h=(p<i||f<a)&&m<ct;n.pending&&(h?l.cellOnPage(n.cx,n.cz,0)?r?rt(n):l.inkReady(n.cx,n.cz)&&(n.timer-=e,n.timer<=0&&g<s.maxRisePerFrame&&(n.guard&&n.held<(s.riseHoldMax??0)&&Math.abs(G.px-n.cx*z)<$a+.15&&Math.abs(G.pz-n.cz*z)<$a+.15?n.held+=e:(g++,rt(n)))):!r&&l.inkReady(n.cx,n.cz)&&(n.timer-=e):n.pending=!1);let _=l.cellOnPage(n.cx,n.cz,s.pageHysteresis);if(n.shown){let t=n.fold,a=m>=ct&&!r;if(t.target===1&&(!_||!h&&(a||f>H+dt&&p>=i+s.foldHysteresis)&&(r||K-n.flipAt>=s.minFlipInterval))){n.flipAt=K;let e=0;a&&_&&(e=Math.abs((n.cx-o)*G.dz-(n.cz-c)*G.dx)*s.foldBehindStagger+Zn(n.cx,n.cz,517)*s.rippleJitter),t.setTarget(0,e),nt.emit(`tile:flat`,{x:n.cx,z:n.cz,tileId:n.cell.tileId})}let u=!t.settled;u&&(t.update(e),ut++),w&&n.spins&&(u||n.dirty)&&t.applyWind(it.time,-1,.6+.4*n.wind,n.cy,n.sy),u||n.dirty?(Je(n),l.setTwin(n.cx,n.cz,ft(t.progress))):w&&t.target===1&&n.swayIdx.length>0&&f<x.radius&&(t.applyWind(it.time,n.wind,.6+.4*n.wind,n.cy,n.sy),Ke(n)),t.settled&&t.target===0&&Ye(n,!1)}!n.shown&&!n.pending?tt(n,!1):f>U+4&&tt(n,!0)}}function gt(){let e=s.rebaseDistance;if(!(Math.abs(G.x-u.x)<=e&&Math.abs(G.z-u.z)<=e)){u.set(Math.round(G.x/64)*64,0,Math.round(G.z/64)*64),d.position.copy(u),d.updateMatrixWorld(!0);for(let e=0;e<V.length;e++)V[e].shown&&Je(V[e])}}let q=ze/2+s.waterPadding,_t=ce/2+.05,vt=0,yt=0;function bt(e,t,n,r){return n===0?e>=-r&&e<=r&&t<=r&&t>=-$a:n===1?t>=-r&&t<=r&&e>=-r&&e<=$a:n===2?e>=-r&&e<=r&&t>=-r&&t<=$a:t>=-r&&t<=r&&e<=r&&e>=-$a}function xt(e,t,n,r,i){let a=e.n===t,o=e.e===t,s=e.s===t,c=e.w===t,l=+!!a+ +!!o+ +!!s+ +!!c;if(l===0)return!1;if(l===2&&!(a&&s)&&!(o&&c)){let e=o?$a:-$a,t=a?-$a:$a,s=Qa(n-e,r-t)-$a;return s>=-i&&s<=i}return a&&bt(n,r,0,i)||o&&bt(n,r,1,i)||s&&bt(n,r,2,i)||c&&bt(n,r,3,i)}let St=null;function Ct(e,t){let n=Math.round(e/z),r=Math.round(t/z),i=he(n,r);St=i;let a=e-n*z,o=t-r*z,c=a,l=o,u=(i.rot%4+4)%4;for(let e=0;e<u;e++){let e=c;c=l,l=-e}vt=c,yt=l;let d=i.sockets,f=xt(d,`path`,a,o,_t),p=xt(d,`river`,a,o,q);if(f&&p)return 2;if(p)return 3;if(f)return 1;if(i.model===`pond`&&a*a+o*o<(s.pondRadius+s.waterPadding)*(s.pondRadius+s.waterPadding))return 3;let m=s.ponds&&s.ponds[i.model];if(m){let e=c-m[0],t=l-m[1],n=m[2]+s.waterPadding;if(e*e+t*t<n*n)return 3}return 0}function wt(e,t,n){let r=(t+$a)/no,i=(n+$a)/no,a=Math.floor(r),o=Math.floor(i);a<0?a=0:a>39&&(a=39),o<0?o=0:o>39&&(o=39);let s=Math.min(1,Math.max(0,r-a)),c=Math.min(1,Math.max(0,i-o)),l=o*$+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+$]*(1-s)+e[l+$+1]*s)*c}function Tt(e){let t=B(e.model);return t.viewDep&&e.rot&1&&(t=t.odd||(t.odd=pe(e.model,1))),t.sdf===null||s.biomeCull===!1?t.sdf:e.biome===`snow`?t.sdfDry:e.biome===`desert`?t.sdfDryNF:(e.model===`meadow`||e.model===`meadow_flowers`)&&Ze(e.x,e.z)?t.sdfDry:t.sdf}let Et=W.player.radius+.01;function Dt(e,t){let n=Ct(e,t);if(n===3)return-.05;if(n===2)return 4;let r=Tt(St);if(r===null)return 4;let i=wt(r,vt,yt);if(n===1){let e=i+(s.blockerPadding-s.pathPadding);return e>0?e+Et:e}return i}let Ot=[`grass`,`path`,`bridge`,`water`],kt={group:c,book:l,wfc:n,tileRecord:be,update(e,t,n){let r=!G.valid||Qa(t.x-G.px,t.z-G.pz)>1.5;G.px=t.x,G.pz=t.z,G.valid=!0;let i=s.graceRadius||0,a=t.x-G.x,o=t.z-G.z,c=Qa(a,o);if(r)G.x=t.x,G.z=t.z,n&&Qa(n.x,n.z)>1e-4&&(G.sx=n.x,G.sz=n.z,G.dx=n.x,G.dz=n.z);else if(c>i){if(i>0){let n=s.dirSmooth<=0?1:1-Math.exp(-e/s.dirSmooth);G.sx+=(a/c-G.sx)*n,G.sz+=(o/c-G.sz)*n;let r=Qa(G.sx,G.sz);r>1e-4&&(G.dx=G.sx/r,G.dz=G.sz/r),G.x=t.x-a/c*i,G.z=t.z-o/c*i}else if(G.x=t.x,G.z=t.z,n){let t=s.dirSmooth<=0?1:1-Math.exp(-e/s.dirSmooth);G.sx+=(n.x-G.sx)*t,G.sz+=(n.z-G.sz)*t;let r=Qa(G.sx,G.sz);r>1e-4&&(G.dx=G.sx/r,G.dz=G.sz/r)}}G.fresh=r,gt(),l.follow(t),ht(e,r?1/0:s.spawnBudget,!1),r?l.settle():l.update(e,t)},debugView(){return{rx:Ne.rx,rz:Ne.rz,lx:it.listener.rightX,lz:it.listener.rightZ,cards:V.filter(e=>e.card!==null).length,n:V.length}},debugResetFields(){j.clear()},get debugBake(){return l.debugBake},drawnMatrix(e,t,n){return ro.copy(e.meshes[t].matrixWorld),e.card!==null&&e.card[t]!==null&&Ge(e,t),n.copy(ro)},standPoint(e,t){let n=B(e);if(n.pivots===null||n.pivots.length===0||n.houseS===1)return t;let r=n.pivots[0],i=1e9;for(let e=0;e<n.pivots.length;e++){let a=Qa(n.pivots[e].x-t[0],n.pivots[e].z-t[2]);a<i&&(i=a,r=n.pivots[e])}return t[0]=r.x+(t[0]-r.x)*n.houseS,t[1]*=n.houseS,t[2]=r.z+(t[2]-r.z)*n.houseS,t},standSpecs(e,t,n){return s.cards&&s.cards.enabled!==!1?Se(e,t,n):null},standFix(e,t,n,r){return Re(e,t,n)?(r.premultiply(Pe),!0):!1},sightBlocked(e,t,n,r,i,a,o){let s=i>1e-4?Math.min(o,(3.2-t)/i):o;if(!(s>0))return!1;let c=e+r*s,l=n+a*s,u=Qa(c-e,l-n)||1e-6;for(let o=0;o<V.length;o++){let d=V[o];if(!d.shown||d.fold.target!==1||d.fold.progress<.55)continue;let f=d.cx*z-e,p=d.cz*z-n,m=(f*(c-e)+p*(l-n))/(u*u);if(m<0?m=0:m>1&&(m=1),Qa(f-(c-e)*m,p-(l-n)*m)>$a*1.5+.35)continue;let h=d.meshes,g=d.hide;for(let o=0;o<h.length;o++){if(g!==null&&g[o]||d.card!==null&&d.card[o]!==null&&d.cardJ[o]<=150)continue;let c=h[o].geometry;if(!c)continue;c.boundingBox===null&&c.computeBoundingBox();let l=c.boundingBox;ro.copy(h[o].matrixWorld),d.card!==null&&d.card[o]!==null&&Ge(d,o);let u=ro.elements;Ve.set(e,t,n).applyMatrix4(We.copy(ro).invert()),He.set(r,i,a).transformDirection(We);let f=Math.hypot(u[0],u[1],u[2])||1,p=.08/f,m=s/f,_=!0;for(let e=0;e<3&&_;e++){let t=e===0?Ve.x:e===1?Ve.y:Ve.z,n=e===0?He.x:e===1?He.y:He.z,r=(e===0?l.min.x:e===1?l.min.y:l.min.z)-.004,i=(e===0?l.max.x:e===1?l.max.y:l.max.z)+.004;if(Math.abs(n)<1e-7){(t<r||t>i)&&(_=!1);continue}let a=(r-t)/n,o=(i-t)/n;if(a>o){let e=a;a=o,o=e}a>p&&(p=a),o<m&&(m=o),p>m&&(_=!1)}if(_&&!(t+i*p*f<.12&&t+i*m*f<.12))return fo.last=h[o].name||h[o].parent&&h[o].parent.name||d.model,fo.lastModel=d.model,!0}}return!1},get viewReach(){return dt},faceCamera(){pt(),mt(0,!0);for(let e=0;e<V.length;e++){let t=V[e];t.shown&&t.dirty&&Je(t)}},settle(){if(G.valid){G.fresh=!0,l.follow(G),ht(0,1/0,!0);for(let e=V.length-1;e>=0;e--){let t=V[e];t.fold.snap(t.fold.target),t.shown&&(t.fold.target===0?Ye(t,!1):(w&&t.spins&&t.fold.applyWind(it.time,-1,.6+.4*t.wind,t.cy,t.sy),Je(t),l.setTwin(t.cx,t.cz,ft(1))))}l.settle()}},isWalkable(e,t){return Dt(e,t)>0},clearance:Dt,debugPieces(e){return B(e).pieces||[]},heightAt(e,t){let n=Math.round(e/z),r=Math.round(t/z),i=he(n,r),a=l.gutterDip(e,t),o=B(i.model);if(o.deck!==null){let c=e-n*z,l=t-r*z,u=(i.rot%4+4)%4;for(let e=0;e<u;e++){let e=c;c=l,l=-e}let d=Math.abs(c);if(d<s.deckHalfWidth+.12){let e=(l+$a)/no,t=Math.floor(e);t<0?t=0:t>39&&(t=39);let n=Math.min(1,Math.max(0,e-t)),r=1-(d-s.deckHalfWidth)/.12;r>1&&(r=1),a+=(o.deck[t]*(1-n)+o.deck[t+1]*n)*r*r*(3-2*r)}}return a},surfaceAt(e,t){return Ot[Ct(e,t)]},tileAt(e,t){return he(e,t)},biomeAt(e,t){return Lr(n.seed,Math.round(e/z),Math.round(t/z))},activeTiles(){return V.slice()},stats(){let e=0,t=0;for(let t=0;t<V.length;t++)V[t].shown&&e++;for(let e=0;e<m.length;e++)t+=m[e].instances;return{active:V.length,pooled:ve,moving:ut,collapsed:n.size??0,shown:e,created:ye,batches:m.length,instances:t}},dispose(){e.remove(c);for(let e of m)e.mesh.dispose();l.dispose()}};return fo.world=kt,kt}var mo=Math.PI/180,ho=Math.PI*2;function go({aspect:e=16/9}={}){let t=W.camera,n=new m(t.fov,e,t.near,t.far);n.name=`follow-camera`;let r={...t},i=new f,a=new f,o=new f,c=new f,l=new f,u=new f,d=new f,p=0,h=t.assist||{enabled:!1},g=[.35,.65,.95],_=0,v=0,y=0,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=null,O=t.yawMax??30,k=(e=_)=>Math.max(-O,Math.min(O,r.yawDeg+e))*mo,A=new f;function ee(e,t,a){let o=fo.world;if(!o||!o.sightBlocked)return 0;let s=k(t),c=Math.min(80,r.pitchDeg+a)*mo,l=Math.cos(c)*r.distance;A.set(i.x+Math.sin(s)*l,i.y+Math.sin(c)*r.distance,i.z+Math.cos(s)*l);let u=W.TRAVELLER_HEIGHT*.2,d=Math.cos(s)*u,f=-Math.sin(s)*u,p=0;for(let t=0;t<g.length;t++){let r=e.position.y+W.TRAVELLER_HEIGHT*g[t];for(let t=0;t<3;t++){let i=t===0?0:t===1?-1:1,a=e.position.x+d*i,s=e.position.z+f*i,c=A.x-a,l=A.y-r,u=A.z-s,m=Math.sqrt(c*c+l*l+u*u)||1;if(c/=m,l/=m,u/=m,o.sightBlocked(a,r,s,c,l,u,m-n.near)){p++;break}}}return p}let te=!1;function re(){return te||h.enabled===!1||r.pitchDeg>60?!1:D===null||!D()}function ie(e,t){let n=h.pitchMax??10,i=h.yawMax??14,a=[[0,n*.5],[i*.5,0],[-i*.5,0],[0,n],[i,0],[-i,0],[i*.5,n*.5],[-i*.5,n*.5],[i,n],[-i,n]],o=-1,s=t;for(let t=0;t<a.length;t++){if(r.pitchDeg+a[t][1]>62)continue;let n=ee(e,a[t][0],a[t][1]);if(n<s&&(s=n,o=t,n===0))break}if(s>=1&&(h.far??1)>1){let t=h.far,c=[[0,n*t],[i*t,n],[-i*t,n],[i*t,n*t],[-i*t,n*t]];for(let t=0;t<c.length;t++){if(r.pitchDeg+c[t][1]>62)continue;let n=ee(e,c[t][0],c[t][1]);if(n<s&&(s=n,o=a.length,a.push(c[t]),n===0))break}}o>=0&&(x=a[o][0],S=a[o][1],E=0)}function ae(e,t,n){if(t.riding||!re())x=0,S=0,C=0,w=0;else if(T-=e,E+=e,T<=0||n){let e=n?0:h.interval??.1;T=h.interval??.1;let r=ee(t,0,0),i=r>=2;if(i?(C+=e,w=0):(w+=e,C=0),x===0&&S===0)i&&(n||C>=(h.delay??.4))&&ie(t,r);else if(!i)w>=(h.release??.6)&&(x=0,S=0);else if(E>(h.rethink??1.2)&&ee(t,x,S)>=2){let e=x,n=S;x=0,S=0,ie(t,r),x===0&&S===0&&(x=e,S=n,E=0)}}if(n){_=x,v=S,y=0,b=0;return}if(e<=0)return;let r=2/Math.max(.05,h.ease??.7),i=Math.exp(-r*e),a=_-x,o=(y+r*a)*e;y=(y-r*o)*i,_=x+(a+o)*i,a=v-S,o=(b+r*a)*e,b=(b-r*o)*i,v=S+(a+o)*i,x===0&&Math.abs(_)<.001&&Math.abs(y)<.001&&(_=0,y=0),S===0&&Math.abs(v)<.001&&Math.abs(b)<.001&&(v=0,b=0)}function oe(e,t){let n=k(),i=-Math.sin(n),a=-Math.cos(n),o=Math.cos(n),s=-Math.sin(n),l=e.velocity,u=r.lookAhead/W.player.speed+(t?0:r.smoothTime),d=Math.max(0,-(l.x*i+l.z*a)),f=(Math.max(r.lookAheadSouth??r.lookAhead,r.lookAhead)-r.lookAhead)*d/W.player.speed,p=r.screenUp||0,m=r.screenRight||0;return c.set(e.position.x+l.x*u-i*f+i*p+o*m,e.position.y+(r.targetHeight||0)+(e.riding&&!t?(l.y||0)*r.smoothTime:0),e.position.z+l.z*u-a*f+a*p+s*m),c}let j=t.zone||{enabled:!1},M=new f,se=new f,N=new s,P=0,F=!1;function I(){return j.enabled!==!1&&r.zone!==!1&&r.pitchDeg+v<=60}function ce(e,n){let i=e.position;F||=(M.copy(i),se.copy(i),N.set(0,0),P=0,!0);let a=k(),o=-Math.sin(a),s=-Math.cos(a),l=Math.cos(a),u=-Math.sin(a),d=r.distance/t.distance,f=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},p=(i.x-M.x)*l+(i.z-M.z)*u,m=(i.x-M.x)*o+(i.z-M.z)*s,h=(i.x-se.x)*l+(i.z-se.z)*u,g=(i.x-se.x)*o+(i.z-se.z)*s;se.copy(i);let _=j.stillR*d,v=j.hardR*d,y=(m>=0?j.stillUp:j.stillDown)*d,b=(m>=0?j.hardUp:j.hardDown)*d,x=e.velocity.x,S=e.velocity.z,C=Math.hypot(x,S);if(C>.25&&n>0){let e=x/C,t=S/C,r=1-Math.exp(-n/.35);N.lengthSq()<.01?N.set(e,t):(N.x+=(e-N.x)*r,N.y+=(t-N.y)*r);let i=N.length()||1;P=(e*N.x+t*N.y)/i>.7?P+n:Math.max(0,P-3*n)}else P=0;let w=f(j.leadAfter[0],j.leadAfter[1],P-n*.5),T=h*p>0?f(_,v,Math.abs(p-h*.5)):0,E=g*m>0?f(y,b,Math.abs(m-g*.5)):0,D=h*Math.max(T,w),O=g*Math.max(E,w);if(p-=D,m-=O,w>0&&n>0){let e=x/C,t=S/C,i=Math.max(0,-(e*o+t*s)),a=(r.lookAhead+(Math.max(r.lookAheadSouth??r.lookAhead,r.lookAhead)-r.lookAhead)*i)*d+C*j.smoothTime,c=-(e*l+t*u)*a,f=-(e*o+t*s)*a;c=Math.max(-(v-.1*d),Math.min(v-.1*d,c)),f=Math.max(-(j.hardDown-.1)*d,Math.min((j.hardUp-.1)*d,f));let h=p-c,g=m-f,_=Math.hypot(h,g);if(_>1e-5){let e=Math.min(_*(1-Math.exp(-n/j.leadTau)),(j.leadRate??1.2)*C*n)*w;D+=h/_*e,O+=g/_*e,p-=h/_*e,m-=g/_*e}}let A=(m>=0?j.hardUp:j.hardDown)*d;if(Math.abs(p)>v){let e=p-Math.sign(p)*v;D+=e}if(Math.abs(m)>A){let e=m-Math.sign(m)*A;O+=e}M.x+=D*l+O*o,M.z+=D*u+O*s,M.y=i.y;let ee=r.screenUp||0,te=r.screenRight||0;return c.set(M.x+o*ee+l*te,i.y+(r.targetHeight||0),M.z+s*ee+u*te),c}function L(e){o.copy(e.position),o.y+=W.TRAVELLER_HEIGHT*(r.focusHeight??.6)}let R=0,le=0;function z(){let e=r.distance*(1-.25*R),t=(r.pitchDeg+v-8*R)*mo,a=k(),o=Math.cos(t)*e;n.position.set(i.x+Math.sin(a)*o,i.y+Math.sin(t)*e,i.z+Math.cos(a)*o),n.position.x+=le*Math.sin(p*39),n.position.y+=le*.5*Math.sin(p*47),n.up.set(0,1,0),r.pitchDeg+v>=88.5&&n.up.set(-Math.sin(a),0,-Math.cos(a));let s=te?0:r.driftAmp||0;if(s>0&&r.pitchDeg<88.5){let e=ho*(r.driftHz||.07),i=s*Math.sin(p*e),o=s*.6*Math.sin(p*e*1.37+1.7);u.set(Math.cos(a),0,-Math.sin(a)),d.set(-Math.sin(a)*Math.sin(t),Math.cos(t),-Math.cos(a)*Math.sin(t)),n.position.addScaledVector(u,i).addScaledVector(d,o)}let c=i.y+n.near+.35;n.position.y<c&&(n.position.y=c),it.camPitch=r.pitchDeg+v,n.lookAt(i),n.fov!==r.fov&&(n.fov=r.fov,n.updateProjectionMatrix()),n.updateMatrixWorld()}let ue=t.keepOnScreen||null,de=new f,fe=new f,pe=0;function B(){if(!ue||r.pitchDeg+v>=60)return;let e=2*ue.x,t=2*ue.y;for(let r=0;r<2;r++){if(de.copy(o).project(n),de.z>1||de.z<-1)return;let a=Math.abs(de.x)>e?de.x-Math.sign(de.x)*e:0,s=Math.abs(de.y)>t?de.y-Math.sign(de.y)*t:0;if(!a&&!s)return;n.getWorldDirection(fe);let c=Math.max(.5,A.copy(o).sub(n.position).dot(fe))*Math.tan(n.fov*mo/2),l=c*n.aspect,u=Math.max(.2,-fe.y),d=k(),f=a*l,p=s*c/u;i.x+=Math.cos(d)*f-Math.sin(d)*p,i.z+=-Math.sin(d)*f-Math.cos(d)*p,r===0&&pe++,z()}}function me(e,t,n,r,o){let s=i[e]-t,c=(a[e]+n*s)*o;a[e]=(a[e]-n*c)*r,i[e]=t+(s+c)*r}return{camera:n,target:i,focusPoint:o,get focusDistance(){return n.position.distanceTo(o)},get pose(){return r},get keptOnScreen(){return pe},setLevelSummit(e){te=e},setAssistGate(e){D=e||null},update(e,t,n=!1){if(e>0){p+=e;let i=n?.iceRun===!0;R=ne.clamp(R+(i?1:-1)*e/.6,0,1),le=R*Math.min(.014,Math.max(0,(n?.speed||0)-1.5)*.004);let a=!t.riding&&I();a||(F=!1);let o=a?ce(t,e):oe(t,n?.snowmobile),s=2/Math.max(.01,n?.1:a?j.smoothTime:r.smoothTime),c=Math.exp(-s*e);me(`x`,(o.x+l.x)*.5,s,c,e),me(`y`,(o.y+l.y)*.5,s,c,e),me(`z`,(o.z+l.z)*.5,s,c,e),l.copy(o),ae(e,t,!1)}L(t),z(),B()},snap(e){if(_=0,v=0,x=0,S=0,y=0,b=0,C=0,w=0,T=0,i.copy(oe(e,!0)),ae(0,e,!0),_!==0&&i.copy(oe(e,!0)),l.copy(oe(e)),F=!1,!e.riding&&I()){let t=e.position;ce(e,0);let n=Math.hypot(e.velocity.x,e.velocity.z);if(n>.25){let a=r.screenUp||0,o=k();M.set(i.x+Math.sin(o)*a,t.y,i.z+Math.cos(o)*a),N.set(e.velocity.x/n,e.velocity.z/n),P=j.leadAfter[1]}i.copy(ce(e,0)),l.copy(i)}a.set(e.velocity.x,0,e.velocity.z),p=0,L(e),z(),B()},setPose(e){r={...t,...e||{}}},setAspect(e){n.aspect=e,n.updateProjectionMatrix()}}}var _o=[{name:`wide`,label:`大`,cam:{distance:13.3,pitchDeg:46,fov:27,screenUp:1,yawDeg:0,reach:.9,slopeReveal:1,slopePitch:0}},{name:`mid`,label:`中`,cam:{distance:10,pitchDeg:36,fov:27,yawDeg:12,slopeReveal:0,slopePitch:1}},{name:`close`,label:`小`,cam:{distance:7,pitchDeg:24,fov:30,screenUp:.5,yawDeg:-24,reach:.4,slopeReveal:0,slopePitch:1}}],vo=Math.PI/180,yo=8,bo=[`distance`,`pitchDeg`,`yawDeg`,`fov`,`screenUp`,`reach`,`lookAhead`,`lookAheadSouth`,`driftAmp`,`slopeReveal`,`slopePitch`];function xo({follow:e,world:t=null,traveller:n=null}){let r=W.camera,i={};for(let e of bo)i[e]=r[e]??0;let a={};for(let e of bo)a[e]=_o[1].cam[e]??i[e];let o={...a},s={...a},c={...a},l=1,u=1,d=.9,f=r.yawMax??30,p=e=>Math.max(-f,Math.min(f,e)),m=0,h=0,g=0,_=1,v=0,y=null,b=null,x=1,S={...a},C=null,w={yaw:0,pitch:0,distance:1},T={yaw:0,pitch:0,distance:1},E=e=>e*e*(3-2*e);function D(e){l=(e%_o.length+_o.length)%_o.length;for(let e of bo)s[e]=o[e],c[e]=_o[l].cam[e]??i[e];u=0}return{get index(){return l},get name(){return _o[l].name},get pose(){return{...S}},get label(){return _o[l].label},get slopeState(){let e=o.slopeReveal||0;return{blend:m,yawOffset:12*m*e,pitchOffset:-7*m*e+v*(o.slopePitch||0),distanceFactor:1+.1*m*e,sightPitchFix:v,duration:d}},get riding(){return!!y||x<1},setDebugPose(e){C=e?{...e}:null},setIdleOffset(e){w.yaw=e?.yaw||0,w.pitch=e?.pitch||0,w.distance=e?.distance||1},setRidePose(e){let t=e?{...e}:null;!t&&!y||t&&y&&bo.every(e=>t[e]===y[e])||(b={...S},y=t,x=0)},next(){return D(l+1),_o[l].name},set(e,t=!1){D(e),t&&(u=.9999)},update(r){let a=t?.layout&&n?t.terrainAt(n.position.x,n.position.z):null,f=a?.panel===`plateau`&&!n.riding;e.setLevelSummit(f);let D=!f&&!y&&!n?.riding&&a&&Math.abs(a.grade)>.01?1:0;if(D!==g&&(h=m,g=D,_=0),u<1){u=Math.min(1,u+r/d);let e=E(u);for(let t of bo)o[t]=s[t]+(c[t]-s[t])*e}_=Math.min(1,_+r/d),m=h+(g-h)*E(_);let O=0;if(D&&a.normal){let e=o.yawDeg*vo,t=a.normal;O=-Math.max(-8,Math.min(yo,Math.atan2(t.x*Math.sin(e)+t.z*Math.cos(e),t.y)/vo))}v+=(O-v)*(1-Math.exp(-r/.3));let k=1-Math.exp(-r*.9);for(let e in T)T[e]+=(w[e]-T[e])*k;let A=o.slopeReveal||0,ee=o.slopePitch||0,te={...o,distance:o.distance*(1+.1*m*A)*T.distance,pitchDeg:o.pitchDeg-7*m*A+v*ee+T.pitch,yawDeg:p(o.yawDeg+12*m*A+T.yaw)},ne=y?{...te,...y}:te;if(x<1){x=Math.min(1,x+r/d);let e=E(x);for(let t of bo)S[t]=(b[t]??i[t])+((ne[t]??i[t])-(b[t]??i[t]))*e}else S={...ne};it.viewReach=y&&l===0?0:o.reach||0,e.setPose(C||S)}}}var So=`
[data-stories-prompt]{position:fixed;left:50%;bottom:8.5vh;transform:translate(-50%,8px);pointer-events:none;user-select:none;
  text-align:center;opacity:0;transition:opacity .28s ease,transform .32s cubic-bezier(.2,.8,.25,1.05);z-index:40;
  font-family:Georgia,"Times New Roman",serif;color:#fffaf0;text-shadow:0 0 2px rgba(18,14,10,.75),0 1px 3px rgba(18,14,10,.6),0 0 16px rgba(24,20,16,.5),0 0 32px rgba(24,20,16,.25)}
[data-stories-prompt].on{opacity:1;transform:translate(-50%,0)}
[data-stories-prompt] .k{font-size:clamp(16px,1.35vw,24px);font-weight:700;letter-spacing:.42em;padding-left:.42em;animation:sp-breathe 2.4s steps(6,end) infinite}
[data-stories-prompt] .a{margin-top:.2em;font-size:clamp(12px,.95vw,16px);font-style:italic;letter-spacing:.06em;opacity:.92}
[data-stories-prompt] .a:empty{display:none}
[data-stories-prompt][data-gpu-prompt]{opacity:0!important;transition:none;transform:translate(-50%,0)}
[data-stories-prompt][data-gpu-prompt] .k{animation:none}
@keyframes sp-breathe{0%,100%{opacity:.86}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){[data-stories-prompt] .k{animation:none}}`,Co=!1;function wo({parent:e=document.body,prewarm:t=!1,presenter:n=null}={}){if(!Co){let e=document.createElement(`style`);e.textContent=So,document.head.appendChild(e),Co=!0}let r=document.createElement(`div`);r.setAttribute(`data-stories-prompt`,``),r.setAttribute(`aria-live`,`polite`),r.innerHTML=`<div class="k"></div><div class="a"></div>`,e.appendChild(r);let i=r.querySelector(`.k`),a=r.querySelector(`.a`),o=!1,s=``,c=null,l=!1;return{ready:n?n.prepare({el:r,k:i,a,state:()=>({on:o,key:s,action:c})}):t?(async()=>{await document.fonts.ready;let e=()=>new Promise(e=>requestAnimationFrame(e));r.setAttribute(`aria-hidden`,`true`),r.style.transition=`none`,r.style.opacity=`0.01`,r.style.transform=`translate(-50%,0)`,i.textContent=`SPACE`;for(let t of[`ride`,`play`,`listen`,`stop`,`shake`,`open`,`slide`,`view`]){if(l)return;a.textContent=t,await e(),await e()}l||(i.textContent=s,a.textContent=c||``,r.style.opacity=`0`,await e(),l||(r.style.removeProperty(`opacity`),r.style.removeProperty(`transform`),r.style.removeProperty(`transition`),r.removeAttribute(`aria-hidden`)))})():Promise.resolve(),show(e=``,t=`Space`){let l=String(t).toUpperCase();l!==s&&(i.textContent=l,s=l),e!==c&&(a.textContent=e||``,c=e),o||(o=!0,r.classList.add(`on`)),n?.show(l,e||``)},hide(){o&&(o=!1,r.classList.remove(`on`),n?.hide())},get visible(){return o},dispose(){l=!0,n?.dispose(),r.remove()}}}export{mt as A,Yn as C,bn as D,hn as E,at as F,it as I,ut as M,st as N,vn as O,ot as P,Zn as S,Vn as T,Rr as _,po as a,Qn as b,ia as c,Ki as d,bi as f,Ir as g,Lr as h,go as i,ct as j,xn as k,$i as l,Ar as m,_o as n,fo as o,kr as p,xo as r,ka as s,wo as t,Hi as u,Or as v,Hn as w,Xn as x,Dr as y};