import{Dt as e,Fn as t,I as n,In as r,Ln as i,Tt as a,V as o,Xt as s,cn as c,ct as l,d as u,dn as d,fn as f,q as p,rn as m,st as h,t as g,tn as _,tt as v,vt as y}from"./config-BOHMTuGN.js";import{I as b,N as ee,P as x,T as S,c as te,d as C,f as ne,i as w,l as T,n as re,o as ie,r as ae,t as oe,v as se,w as ce,y as le}from"./prompt-BOc4XxqB.js";import{t as ue}from"./events-vSmIbfKZ.js";import{t as de}from"./bird-focus-DOLTo6iK.js";import{a as fe,n as E,r as pe,t as D}from"./daylight-sylvPa3B.js";import{l as me,n as O,s as k}from"./plan-Zog9kWBc.js";import{n as he}from"./source-zones-BTvOrMkF.js";import{i as ge,n as A,r as _e,t as ve}from"./layout-Cr4COHEs.js";import{a as j,i as ye,o as M}from"./geom-C6fJO1mb.js";import{n as N,r as P,t as F}from"./boundary-BZ5r8eaK.js";import{n as be,r as xe}from"./hk-LhW604Y-.js";import{t as Se}from"./cover-BR4lVDIB.js";import{t as Ce,u as I}from"./popup-station-CsvsRjoH.js";import{n as we}from"./save-keys-C1QE0IWA.js";var L=a.smoothstep,R=4096;function z(){let e=new Uint8Array(R*4);for(let t=0;t<R;t++){let n=2*Math.PI*t/R;e[4*t]=91+24*Math.sin(6*n)+12*Math.sin(15*n+2)+7*Math.sin(27*n)+3*Math.sin(61*n),e[4*t+1]=63+24*Math.sin(8*n+2)+10*Math.sin(19*n-2)+6*Math.sin(29*n+1)+2*Math.sin(54*n),e[4*t+2]=29+15*Math.sin(5*n-1)+6*Math.sin(17*n+2)+4*Math.sin(34*n+2)+2*Math.sin(74*n)}for(let[t,n,r]of[[.1,.06,.25],[.137,.041,.68],[.179,.032,.43],[.197,.055,.23],[.391,.047,.26],[.439,.04,.41],[.474,.029,.76],[.496,.032,.5],[.508,.065,.31],[.735,.057,.14],[.776,.064,.28],[.834,.037,.55],[.862,.056,.25],[.913,.041,.14]])for(let i=Math.ceil((t-n)*R);i<=(t+n)*R;i++){let a=(i/R-t)/n,o=r*Math.sqrt(Math.max(0,1-a*a));e[4*i+3]=Math.max(e[4*i+3],255*o)}return e}var B=2048,Te=64,V=4;function H(){let e=new Uint8Array(B*Te*V),t=904,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=(t,n,r,i)=>{let a=V*(n*B+(t+B)%B)+r;e[a]=Math.min(255,e[a]+i)};for(let e=0;e<237;e++){let e=n()*B,t=9+40*n()**2,i=4+21*n(),a=.38+.61*n(),o=6+18*n();for(let s=0;s<o;s++){let o=e+(n()-.5)*i,s=1+t*n()**1.8,c=.47+1.35*n()**2,l=+(n()>a),u=44+206*n()**2;for(let e=Math.ceil(o-3*c);e<=o+3*c;e++){let t=(e-o)/c;r(e,63,l,u*.22*Math.exp(-.4*t*t));for(let n=Math.max(0,Math.ceil(s-6*c));n<=Math.min(61,s+6*c);n++){let i=(n-s)/(c*2),a=Math.max(0,1-(t*t+i*i)/9),o=a*a*a;r(e,n,l,u*o*(.16+.84*o*o*o))}}}}return e}function Ee(e,t,n=new i,r=0){if(n.set(1,0,0,0),!t||!e.isPerspectiveCamera)return n;let o=e.matrixWorld.elements,s=o[13]-O.y;if(s<.5||o[5]<.55||o[9]<0)return n;let c=Math.tan(e.fov*Math.PI/360),l=L(o[9],.28,.78),u=Math.min(a.lerp(.878+.034*l,.72,r),.5+(o[9]-.067)/(2*c*o[5])),d=(2*u-1)*c,f=s/(o[9]-d*o[5]);if(f<=0||u<=0)return n;let p=o[12]+f*(d*o[4]-o[8]),m=o[14]+f*(d*o[6]-o[10]),h=f*c*e.aspect,g=t.signed(p,m);if(g<=.15)return n;for(let e=1;e<=4;e++){let r=e*h*o[0]/4,i=e*h*o[2]/4;if(g=Math.min(g,t.signed(p-r,m-i),t.signed(p+r,m+i)),g<=.15)return n}if(!(m>=23.8&&m<=40&&p>=-14&&p<=49.4)&&!(m>=-8.9&&m<=5.4&&p>49.5&&p<136)&&r<1){let i=g,l=Math.min(32,s/Math.max(.001,o[9]-c*o[5])),u=l*c*e.aspect;for(let e=-2;e<=2;e++){let n=o[12]+l*(c*o[4]-o[8])+e*.5*u*o[0],r=o[14]+l*(c*o[6]-o[10])+e*.5*u*o[2];if(i=Math.min(i,t.signed(n,r)),i<=.15)break}if(g=a.lerp(Math.max(.15,i),g,r),g<=.15)return n}let _=L(p,-24,-10)*(1-L(p,35,62))*L(m,17,25)*(1-L(m,40,65)),v=(1-L(u,.96,1))*L(g,.15,1.35)*(1-L(o[9],.72,.82));return n.set(u,v,_,f)}var De=`
  uniform vec4 hkLine;
  uniform vec4 hkView;
  uniform sampler2D hkLamps;
  float hkBearing(float x) {
    return atan((2.*x-1.)*hkView.x) * .318309886 + hkView.y;
  }
`,Oe=`
  if (hkView.z > 0.) {
    vec2 waterUV = hkWaterClip.xy / hkWaterClip.z * .5 + .5;
    float y = hkLine.x - waterUV.y;
    if (y < .47) {
      float bearing = hkBearing(waterUV.x);
      float reach = clamp(y/.47,0.,1.);
      float phase = y*187. + hkView.w*1.52;
      float wash = sin(phase + bearing*248.) + .64*sin(phase*2.34 - bearing*511.);
      float drift = (.00021 + reach*.00155) * wash;
      vec2 bars = textureLod(hkLamps,vec2(bearing+drift,1.),0.).rg;
      float ripple = .78 + .27*sin(phase*3.1 + 5.*wash + 830.*bearing);
      float glints = smoothstep(.54,.97,bars.x + bars.y);
      vec3 colour = bars.x * vec3(1.,.415,.074) + bars.y * vec3(.387,.634,1.);
      float power = ripple * (.345 + .68*glints) * (.56 + diffuseColor.g);
      totalEmissiveRadiance += colour * hkView.z * power * (1.-smoothstep(.0,1.,reach));
    }
  }
`,U=`
  vec3 air = mix(vec3(.74, .91, 1.08), vec3(1.11, .76, .58), hkLight.y);
  air = mix(air, vec3(.065, .104, .18), hkLight.x);
  if (hkSun.x > 0.) {
    // A shallow bank of mist. Let the taller paper and the foreground show
    // through. Do this before the lens so the blurred and sharp planes agree.
    float height = (uCamWorld * vec4(pv,1.)).y;
    float low = (1. - smoothstep(.06, 1.85, height)) * smoothstep(.6, 10., length(rel));
    col = mix(col,vec3(.86,.68,.76),.20 * hkSun.x * low);
  }
  return mix(col, mix(air, mist, .12), f * min(uGobo2.w, mix(.16, .24, hkLight.x)));
`,W=`
  // Reuse the composite's existing left/up depth taps for a hairline
  // of copper on the sun-facing cut edge. No extra depth lookups.
  if (hkSun.z > 0. && !bird) {
    float edge = smoothstep(.005*z,.025*z,max(zl,zu)-z) * (1.-smoothstep(1.4,4.,abs(coc)));
    col = mix(col,max(col,vec3(1.,.73,.40)),edge * .39 * hkSun.z);
  }
  if (!bird && hkLine.y > 0.0 && vUv.y > hkLine.x - .065) {
    vec3 ray = mat3(uCamWorld) * vec3((vUv * 2.0 - 1.0) * vec2(uProj.z * uProj.w, uProj.z), -1.0);
    float altitude = uCamWorld[3].y + z * ray.y;
    // Test elevated scenery at its foot. A pier stays in front of the sky,
    // with a small antialiased margin for filaments on the edges of distant hulls.
    float foot = z + max(altitude, 0.) * uCamWorld[2].y;
    float nearEdge = hkLine.w + smoothstep(.375, .493, uCamWorld[2].y);
    float cover = rawD >= .99999 || altitude < .08 ? 1. : smoothstep(nearEdge-.07, nearEdge+.39, foot);
    if (cover > 0.) {
      float px = uTexel.y;
      float y = vUv.y - hkLine.x;
      float h = max(1.0 - hkLine.x, .04);
      float night = hkLight.x, dusk = hkLight.y;
      vec3 pale = mix(vec3(.891,.917,.921),vec3(.981,.861,.768),dusk);
      vec3 blue = mix(vec3(.646,.795,.897),vec3(.724,.731,.836),dusk);
      pale = mix(pale,vec3(.257,.326,.492),night);
      blue = mix(blue,vec3(.044,.090,.208),night);
      vec3 sky = mix(pale,blue,smoothstep(0.,h*1.12,y));
      float dawn = hkSun.x, clear = hkSun.y, evening = hkSun.z;
      float band = clamp(y / h,0.,1.);
      if (clear > 0. && y >= -px) {
        vec3 winter = mix(vec3(.872,.928,.963),vec3(.500,.736,.916),smoothstep(-.23,.93,band));
        float x = fract(vUv.x * 1.02 + uCamWorld[3].x*.00012 - hkSun.w);
        float printHeight = textureLod(hkCoast,vec2(x,.5),0.).a;
        float bottom = h * (.66 - .22 * step(.30,x) + .31 * step(.65,x));
        float edge = printHeight * min(.115,h*.32);
        float top = bottom + edge;
        float coverCloud = smoothstep(bottom-px,bottom+px,y) * (1.-smoothstep(top-px,top+px,y));
        vec3 fold = mix(vec3(.817,.872,.923),vec3(.993,.983,.938),smoothstep(.20,.28,(y-bottom)/max(edge,px)));
        winter = mix(winter,fold,.88 * coverCloud * smoothstep(0.,px,edge));
        sky = mix(sky,winter,clear);
      }
      if (dawn + evening > 0.) {
        // The disc sinks behind the ridges.
        // Aspect correction keeps it round in all three walking lenses.
        vec3 rose = mix(vec3(1.,.742,.442),vec3(.966,.569,.556),smoothstep(0.,.55,band));
        rose = mix(rose,vec3(.698,.649,.824),smoothstep(.35,1.,band));
        vec3 blush = mix(vec3(1.,.792,.651),vec3(.798,.792,.917),smoothstep(0.,1.,band));
        float r = min(.051,h*.217);
        vec2 disc = vec2((vUv.x-(dawn > 0. ? ${D.dawn} : ${D.dusk}))*uProj.w,
                         y-min(.104,h*(dawn > 0. ? .44 : .27)));
        float d = length(disc);
        vec3 glow = dawn > 0. ? blush : rose;
        glow = mix(glow,vec3(1.,.897,.679),.58 * (1.-smoothstep(.8*r,3.9*r,d)));
        glow = mix(glow,vec3(1.,.967,.814),1.-smoothstep(r-px,r+px,d));
        sky = mix(sky,glow,dawn + evening);
      }
      // Give the sky and every point along its reflection the same bearing.
      // Project through the horizon, not through each bobbing water pixel.
      float bearing = hkBearing(vUv.x);
      float dark = night * (1. - .88*(dawn + evening));
      float city = mix(.72,1.,hkLine.z);
      if (y > -px) {
        vec3 tops = textureLod(hkCoast, vec2(bearing,.5), 0.).rgb;
        // Edge softness and progressively lighter, warmer paper in the mist.
        vec3 haze = vec3(.054,.039,.028) + px/h;
        vec3 mass = 1. - smoothstep(tops - haze, tops + haze, vec3(y/h));
        vec3 ridge = mix(vec3(.311,.462,.615),vec3(.427,.359,.599),.82*evening + .54*dawn);
        float veil = dot(mass,vec3(.156,.186,.198)) * (1. - .35*(1.-smoothstep(0.,.22,band)));
        sky = mix(sky,ridge,veil*(1.-night));

        if (dark > 0.) {
          vec2 orb = vec2((vUv.x-.706)*uProj.w, y-min(.353,h*.679));
          float r = min(.047,h*.135), d = length(orb);
          // Sparse pinpricks on the same fixed angular grid as the lights.
          vec2 grid = vec2(bearing*198.,y*37.);
          vec2 cell = floor(grid);
          float seed = hash12(cell);
          vec2 star = (fract(grid)-vec2(.22+.56*hash12(cell+11.),.22+.56*hash12(cell-9.))) / 37.;
          float grain = (1.-smoothstep(.0,px*2.2,length(star))) * smoothstep(.69,.96,seed);
          sky += vec3(.65,.78,.97)*grain*dark*smoothstep(.22,.46,band);
          sky += vec3(.19,.19,.16)*dark*(1.-smoothstep(.5*r,4.2*r,d));
          sky = mix(sky,vec3(.995,.953,.793),dark*(1.-smoothstep(r-px,r+px,d)));

          // A low amber glow through mist. No sharp edges at the top of the city.
          float row = max(0., y / min(.134,.63*h));
          if (row < 1.) {
            vec2 dots = textureLod(hkLamps,vec2(bearing,row*.95),0.).rg;
            vec3 glow = dots.x * vec3(1.08,.634,.235) + dots.y * vec3(.707,.882,1.);
            glow += vec3(.235,.112,.035)*(1.-smoothstep(0.,.76,row));
            sky += dark * city * glow * (1.-smoothstep(.76,1.,row));
          }
        }
      }
      vec3 water = mix(vec3(.458,.640,.703),vec3(.732,.589,.575),dusk);
      water = mix(water,vec3(.118,.211,.300),night);
      water = mix(water,vec3(.912,.714,.731),.56*dawn);
      float glimmer = 1. - smoothstep(0.,.115,abs(vUv.x - ${D.dusk}) * uProj.w);
      water = mix(water,vec3(1.,.784,.355),glimmer*evening);
      vec3 coast = mix(col,water,.60*smoothstep(-.065,0.,y));
      coast = mix(coast,sky,smoothstep(-px,px,y));
      col = mix(col,coast,hkLine.y * cover);
    }
  }
`;function ke(){let e=new o(z(),R,1),n=new o(H(),B,Te,m);for(let t of[e,n])t.minFilter=t.magFilter=y,t.wrapS=c,t.needsUpdate=!0;let r=new i(1,0,0,0),a=new t,s=new i,l=new i;return{update(e){e.entrance?.stage===`sea`?r.set(.304,1,1,19):Ee(e.camera.object,e.sea?.plan,r,e.lighting?.boatBlend);let t=e.clock.get();a.set(e.daynight.nightAmount,me(t));let i=e.loop?.time??0;s.set(E(t),pe(t),fe(t),i/420%1);let o=e.camera.object,c=o.matrixWorld?.elements;if(c&&r.y>0){let e=Math.tan(o.fov*Math.PI/360),t=e*o.aspect/(c[5]+c[9]*(2*r.x-1)*e),n=Math.atan2(-c[8],c[10])/Math.PI,u=a.x*(1-.88*(s.x+s.z));l.set(t,.5+n+c[12]*9e-5,u*(.72+.28*r.z)*r.y,i)}else l.z=0;let u=e.lighting?.waterline;u&&(u.hkView.value=l,u.hkLine.value=r,u.hkLamps.value=n)},patch(t){t.uniforms.hkLight={value:a},t.uniforms.hkSun={value:s},t.fragmentShader=t.fragmentShader.replace(`uniform float uSunsetBand;`,`uniform float uSunsetBand;
uniform vec2 hkLight;
uniform vec4 hkSun;`).replace(`return mix(col, mist, f * uGobo2.w);`,U),t.uniforms.tBlur&&(t.uniforms.hkCoast={value:e},t.uniforms.hkView={value:l},t.uniforms.hkLamps={value:n},t.uniforms.hkLine={value:r},t.fragmentShader=t.fragmentShader.replace(`uniform float uSharpen;`,`uniform float uSharpen;
uniform sampler2D hkCoast;
`+De).replace(`#ifdef POST_GRAIN`,W+`
  #ifdef POST_GRAIN`))},dispose(){e.dispose(),n.dispose()}}}var G={key:16762015,fill:13813743,sky:16179695,ground:12890585,power:2.94,bounce:1.32,hemi:.79,angle:19,side:56,penumbra:.178},Ae={key:16774369,fill:14872575,sky:15661311,ground:14933202,power:2.92,bounce:1.1,hemi:.59,angle:45,side:-58,penumbra:.156},je={key:16753516,fill:13813223,sky:15913944,ground:12888511,power:3.19,bounce:1.07,hemi:.67,angle:16,side:-122,penumbra:.151},K=a.lerp;function Me(e,t){let r={value:0},o=new n(`#ffdbac`),s=new n,c={value:0},l={value:0},u={hkLine:{value:new i(1,0,0,0)},hkView:{value:new i},hkLamps:{value:null}},d=new WeakSet,f=q(e),p={key:{},fill:{},hemi:{},shadow:{}},m=new n,h=(e,t,n)=>n===0?e:n>=1?t:s.set(e).lerp(m.set(t),n).getHex(),g=0;function _(n,i,u){let d=e.ride?.state?.carrier,f=d===`voyage`||d===`ferry`;g=a.clamp(g+(f?1:-1)*n/.85,0,1);let m=1-e.daynight.nightAmount,_=r.value=m*g*g*(3-2*g),{key:v,fill:y,hemi:b,shadow:ee}=t,x=Object.assign(p.key,v),S=Object.assign(p.shadow,ee);x.elevationDeg-=6*m,S.lightSize-=.06*m;let te=e.clock?.get()??0,C=E(te),ne=pe(te),w=fe(te),T=C+ne+w;c.value=C,l.value=w;try{if(T>0){let e=C?G:Ae,n=w?je:Ae,r=C?ne:w/T,i=(t,i)=>h(t,h(e[i],n[i],r),T),a=(t,i)=>K(t,K(e[i],n[i],r),T);x.color=i(v.color,`key`),x.intensity=a(v.intensity,`power`),x.elevationDeg=a(x.elevationDeg,`angle`),x.azimuthDeg=a(x.azimuthDeg,`side`),S.lightSize=a(S.lightSize,`penumbra`),t.fill=Object.assign(p.fill,y),p.fill.color=i(y.color,`fill`),p.fill.intensity=a(y.intensity,`bounce`),t.hemi=Object.assign(p.hemi,b),p.hemi.sky=i(b.sky,`sky`),p.hemi.ground=i(b.ground,`ground`),p.hemi.intensity=a(b.intensity,`hemi`)}if(_){let e=_*(1-C-w);x.elevationDeg=K(x.elevationDeg,29,e),x.azimuthDeg=K(x.azimuthDeg,-84,e),x.color=`#`+s.set(x.color).lerp(o,e).getHexString()}t.key=x,t.shadow=S,e.lights.update(n,i,u)}finally{t.key=v,t.shadow=ee,T>0&&(t.fill=y,t.hemi=b)}}function v(e,t){if(d.has(e))return;d.add(e);let n=e.onBeforeCompile,i=e.customProgramCacheKey;e.onBeforeCompile=function(e,i){n.call(this,e,i),e.uniforms.uHkWaterLight=r;let a=`uniform float uHkWaterLight;
`+e.fragmentShader;if(t===`sail`)a=a.replace(`back * gPaperTrans * uPaperLight.y`,`back * gPaperTrans * (uPaperLight.y + .13 * uHkWaterLight)`);else if(t===`dusk`||t===`sheet`){let n=t===`sheet`;e.uniforms.uHkPath=n?c:l;let r=`varying vec3 hkWaterClip;
`;e.vertexShader=r+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
hkWaterClip = gl_Position.xyw;`),a=r+`uniform float uHkPath;
`+a.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          if (uHkPath > .001) {
            vec2 uv = hkWaterClip.xy / hkWaterClip.z * .5 + .5;
            float path = 1. - smoothstep(0.,.045 + .075 * (1.-uv.y),abs(uv.x - ${n?D.dawn:D.dusk}));
            float ink = .68 + diffuseColor.g;
            totalEmissiveRadiance += uHkPath * ${n?`(vec3(.178,.042,.042) + vec3(.37,.129,.052) * path * ink)`:`vec3(.52,.254,.034) * path * ink`};
          }`),n&&(Object.assign(e.uniforms,u),a=De+a.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+Oe))}else t===`crest`&&(e.uniforms.hkLine=u.hkLine,e.vertexShader=`uniform vec4 hkLine;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
            vec4 base = vec4(position.x,0.,position.z,1.);
            #ifdef USE_BATCHING
              base = batchingMatrix * base;
            #endif
            base = projectionMatrix * modelViewMatrix * base;
            float row = .5 + .5 * base.y / max(.01,base.w);
            transformed.y *= 1. - hkLine.y * smoothstep(hkLine.x-.118,hkLine.x-.028,row);`)),a=a.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          if (uHkWaterLight > .001) {
            vec2 stepUV = vec2(0.0, ${t===`band`?`2.3`:`4.0`} / float(textureSize(map,0).y));
            float rim = 1.0 - smoothstep(.16, .84, texture2D(map, vMapUv + stepUV).a);
            totalEmissiveRadiance += vec3(.54,.52,.47) * rim * uHkWaterLight;
          }`);e.fragmentShader=a},e.customProgramCacheKey=()=>i.call(e)+`|hk-water-`+t}return{update:_,patch:v,waterline:u,bind:f.bind,draw:f.draw,dispose:f.dispose,stats:f.stats,get boatBlend(){return g*g*(3-2*g)},get boatLight(){return r.value}}}function q(e){let t=new Set,n={contacts:0,pools:0},r=new s(2,2).rotateX(-Math.PI/2),i=e=>{let t=new h(new Float32Array(4096),4);return t.setUsage(p),r.setAttribute(e,t),t},a=i(`centre`),o=i(`axes`),c=new f({transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
      attribute vec4 centre;
      attribute vec4 axes;
      varying vec2 at;
      varying float power;
      void main() {
        at = position.xz;
        power = centre.w;
        vec3 p = centre.xyz;
        p.xz += axes.xy * at.x + axes.zw * at.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 at;
      varying float power;
      void main() {
        float r = max(0., 1. - dot(at,at));
        vec3 ink = power > 0. ? vec3(.98,.48,.14) : vec3(.027,.021,.018);
        gl_FragColor = vec4(ink, abs(power) * r * r);
      }`}),u=new l(r,c,a.count);u.name=`hk:paper-light`,u.frustumCulled=!1,u.renderOrder=9,u.visible=!1,e.scene.add(u);let d=!1;e.warm(()=>(d=u.visible=!0,()=>{d=!1}));function m(n,r,i){let{obj:a,foot:o}=n,s=(a,o,s,c,l=null,u=null,d=0)=>{let f=a.matrixWorld.elements,p=f[12]+f[0]*d,m=f[13],h=f[14]+f[2]*d;if(u&&m>.05&&Math.abs(e.field.heightAt(p,h)-m)>.04)return;let g=Math.atan2(f[8],f[10]),_={it:n,owner:r,x:p,y:m,z:h,a:o,b:s,strength:c,lamp:l,bird:u,c:Math.cos(g),s:Math.sin(g)};t.add(_),i.push(()=>t.delete(_))},c=a.name;if(c===`hk:prop:bench`||c===`hk:sticker:props_bench`)s(a,(a.userData.foot?.[0]??.8)*.68,.17,-.26);else if(c===`hk:rock`||c===`hk:stone`){let e=(o[2]-o[0])*.66,t=(o[3]-o[1])*.66;e>0&&t>0&&s(a,e,t,-.27)}else if(c.startsWith(`hk:life:`)){let e=a.children[0],t=e?.userData?.tab;if(t){let n=t.geometry.parameters.width*2.35;s(a,n,n*.63,-.28,null,e)}}else if(a.userData.hkLamp?.group===`street`)s(a,.88,.88,.3,a.userData.hkLamp);else for(let e of a.children)e.userData.hkLamp?.group===`street`&&s(e,.29,.29,.28,e.userData.hkLamp,null,.26)}function g(){let r=0;n.contacts=n.pools=0;let i=e.player.pos;for(let s of t){let{it:t,owner:c,lamp:l,bird:u,c:d,s:f}=s;if(c!==e.scene&&!c.parent||!c.visible||t.state===`off`||t.p<=0||l&&!l.v||u&&!u.userData.tab.visible)continue;let{x:p,z:m}=s;u&&(p+=d*u.position.x+f*u.position.z,m+=d*u.position.z-f*u.position.x);let h=(p-i.x)**2+(m-i.z)**2;if(h>=324||r===a.count)continue;let g=Math.min(1,t.p,(324-h)/128);a.setXYZW(r,p,s.y+.007,m,s.strength*g*(l?l.v:1)),o.setXYZW(r,d*s.a,-f*s.a,f*s.b,d*s.b),l?n.pools++:n.contacts++,r++}if(d&&!r&&(a.setXYZW(0,0,-1e4,0,0),o.setXYZW(0,1,0,0,1),r++),u.visible=r>0,u.count=r,r)for(let e of[a,o])e.clearUpdateRanges(),e.addUpdateRange(0,r*4),e.needsUpdate=!0}function _(){t.clear(),u.removeFromParent(),u.dispose(),r.dispose(),c.dispose()}return{bind:m,draw:g,dispose:_,stats:n}}function Ne(e,t,n,r,i){let a=[[0,0],[0,5],[7,0],[-7,0],[0,10],[14,0],[-14,0],[7,5],[-7,5],[14,10],[-14,10],[0,30],[42,0],[-42,0],[42,30],[-42,30]],o=t.index,s=0,c=0,l=0,u=0,d=0;e.setAssistGate(()=>!0);function f(e){d=e;let[n,r]=a[e];t.setIdleOffset({yaw:n,pitch:r}),s=l=u=0}function p(t,s){let{distance:c,pitchDeg:l,yawDeg:u}=n[o].cam,[d,f]=a[s],p=Math.PI/180;if(l+f>62)return 4;let m=Math.max(-56,Math.min(56,u+d))*p,h=(l+f)*p,g=c*Math.cos(h),_=Math.sin(m),v=Math.cos(m),y=e.target.x+_*g,b=e.target.y+Math.sin(h)*c,ee=e.target.z+v*g,x=0;for(let n of[.35,.65,.95])for(let a of[0,-.2,.2]){let o=t.x+v*a*i,s=t.y+i*n,c=t.z-_*a*i,l=y-o,u=b-s,d=ee-c,f=Math.hypot(l,u,d)||1;if(r.sightBlocked(o,s,c,l/f,u/f,d/f,f-e.camera.near)){x++;break}}return x}return function(e,n,r){if(!r||t.index!==o){o=t.index,d&&f(0),s=c=l=u=0;return}if(s+=e,(c+=e)<.1)return;let i=c;c=0;let m=p(n,0);if(m<2){u+=i,l=0,d&&u>=.6&&s>=10&&f(0);return}if(l+=i,u=0,s<10||l<.4)return;let h=d,g=d?p(n,d):m;if(!(g<2)){for(let e=1;e<a.length&&g;e++){let t=p(n,e);t<g&&(h=e,g=t)}h!==d&&f(h)}}}function Pe(e,t){let n=[],r=null,i=0;function a(){for(let t of n)e.deleteSync(t.sync);n.length=0,r!==null&&t.setPresentationPeriod(r),r=null}function o(o,s){if(!o){r!==null&&a();return}if(!e.fenceSync||e.isContextLost()){a();return}for(r===null&&(r=t.period);n.length;){let t=e.clientWaitSync(n[0].sync,0,0);if(t===e.TIMEOUT_EXPIRED)break;if(e.deleteSync(n.shift().sync),t===e.WAIT_FAILED){a();return}}n.length>=12&&e.deleteSync(n.shift().sync);let c=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!c){a();return}n.push({sync:c,now:s});let l=s-n[0].now;n.length>=6&&l>76&&(l>140||s-i>42)?(t.setPresentationPeriod(Math.max(20,r+4)),i=s):t.setPresentationPeriod(r)}return{frame:o,discard:a}}function Fe(e=.12){let t=k(ve),n=[],r=[],i=[],a=new Map,o=e=>Math.floor(e/2),s=(e,t)=>e*65536+t;function c(e,t,r=`object`,i=null){let c=l(n,e,t,{kind:r,source:i}),f=[];for(let e=o(c.x0-d);e<=o(c.x1+d);e++)for(let t=o(c.z0-d);t<=o(c.z1+d);t++){let n=s(e,t);a.has(n)||a.set(n,[]);let r=a.get(n);r.push(c),f.push(r)}return()=>{u(n,c);for(let e of f)u(e,c)}}let l=(e,t,n,r)=>{if(!_e.includes(t))throw Error(`hk: unknown islandId "${t}"`);let i=j(n),a={islandId:t,poly:n,x0:i[0],z0:i[1],x1:i[0]+i[2],z1:i[1]+i[3],...r};return e.push(a),a},u=(e,t)=>{let n=e.indexOf(t);n>=0&&e.splice(n,1)},d=1.5;function f(n,a){let o=-1/0;for(let e of i)n>=e.x0-d&&n<=e.x1+d&&a>=e.z0-d&&a<=e.z1+d&&(o=Math.max(o,-M(e.poly,n,a)));let s=N(n,a)+e;s>0&&(s=Math.min(s,F+e-t.signed(n,a)));for(let e of r)n>=e.x0-d&&n<=e.x1+d&&a>=e.z0-d&&a<=e.z1+d&&(s=Math.min(s,M(e.poly,n,a)));return Math.max(s,o)}function p(e,t){let n=f(e,t),r=a.get(s(o(e),o(t)));if(!r||n<=0)return n;for(let i of r)e>=i.x0-d&&e<=i.x1+d&&t>=i.z0-d&&t<=i.z1+d&&(n=Math.min(n,M(i.poly,e,t)));return n}function m(e,t){let n=0;for(let r of i)e>=r.x0&&e<=r.x1&&t>=r.z0&&t<=r.z1&&ye(r.poly,e,t)&&(n=Math.max(n,typeof r.height==`function`?r.height(e,t):r.height));return n}return{blocks:n,waters:r,decks:i,clearance:p,terrainClearance:f,heightAt:m,speedFactor(e,t,n,r){let i=P(e,t,n,r);return i<1&&m(e,t)>0?1:i},setCoast(e){t=e},isWalkable:(e,t)=>p(e,t)>0,block:c,water(e,t,n={}){return l(r,e,t,{kind:n.kind===`river`?`river`:`sea`,flow:n.flow||null})},removeWater(e){u(r,e)},ground(e,t,n=0){let r=l(i,e,t,{height:n});return()=>u(i,r)}}}var Ie=[56.5,20.12];function Le({field:e,built:t,layout:n},r){return Number.isFinite(r?.x)&&Number.isFinite(r?.z)&&e.isWalkable(r.x,r.z)?[r.x,r.z]:t.has(`beach`)?Ie:n.islands.seaside.spawn}var Re=new r,ze=new r,Be=new r,Ve=new _,He=new e,Ue=new r(0,1,0);function We(e,t){if(!t)return;let{phase:n,from:r,to:i,t:a}=t,o=r,s=1,c=1,l=0;switch(n){case`descending`:{let e=t.len/Ce.walk-a;s=I((1.95-e)/.9),c=I((1.09-e)/1.09);break}case`chiming`:case`closingDoors`:break;case`departing`:c=1-I(a/.92);break;case`tunnel`:o=i,l=1;break;case`arriving`:o=i,l=1-I((a-.22)/(Ce.arrive+Ce.lead-.22));break;case`openingDoors`:o=i;break;case`ascending`:o=i,c=1-I(a/1.1),s=1-I((a-1.06)/.91);break;default:return}if(!s)return;let u=o.plan,d=e.camera,f=u.carX,p=u.seat[1],[m,h]=u.toWorld(f+.38*l,p+3.22-2.04*c+.15*l),[g,_]=u.toWorld(f-.79*l,p+.09);Re.set(m,-u.depth+4.24-3.45*c-.12*l+.17*Math.sin(Math.PI*c),h),ze.set(g,-u.depth+.5,_),Be.copy(ze),He.lookAt(Re,Be,Ue),Ve.setFromRotationMatrix(He),d.position.lerp(Re,s),d.quaternion.slerp(Ve,s);let v=32+26*c*c+10*l;d.fov+=(v-d.fov)*s,e.focusPoint.lerp(ze,s),d.updateProjectionMatrix(),d.updateMatrixWorld(!0)}function Ge(e,t,n){let r=null,i=1/0;for(let a of e){if((a.during?!t.has(a.during):t.size>0)||a.enabled&&!a.enabled())continue;let e=Math.hypot(a.pos.x-n.x,a.pos.z-n.z);if(a.pickup&&e<=a.radius)return a;e<=a.radius&&e<i&&(r=a,i=e)}return r}function Ke(e,t){return!t&&!e.has(`ride`)&&!e.has(`sit`)}function qe(e,t){return!t&&e.has(`ride`)&&!e.has(`sit`)}var J={wide:{distance:11.2,pitchDeg:46},mid:{distance:8,pitchDeg:30,yawDeg:0},close:{distance:6.5,pitchDeg:20}},Je=typeof location<`u`&&/[?&]palette=bright\b/.test(location.search)?{lights:{key:{color:`#fff0dc`,intensity:2.75,elevationDeg:58},fill:{color:`#f4ecdf`,intensity:1.05},hemi:{sky:`#fffaf0`,ground:`#dccfb8`,intensity:.52},gobo:{key:.08,tint:.03},shadow:{leak:`#a88c72`},fade:{color:`#d8ccb6`,colorRight:`#d2c7b4`,start:7.5,end:15,amount:.5},background:`#d6cab4`,paper:{fibreCloud:.05,fibreBroad:.45,toneVary:.05}},camera:{yawMax:56},post:{exposure:.9,tint:[1,.985,.985],contrast:1.06,greenDesat:.45,shadowTint:`#4a3420`,shadowLift:.035,vignette:.06,aoTint:`#6a4a30`}}:{lights:{key:{color:`#f7efe6`,intensity:2.6,elevationDeg:51},fill:{color:`#e9eaea`,intensity:1.08},hemi:{sky:`#eef3f6`,ground:`#cfcabf`,intensity:.55},gobo:{key:.08,tint:.03},shadow:{leak:`#928a84`},fade:{color:`#cac8c1`,colorRight:`#c6c5c0`,start:7.5,end:15,amount:.5},background:`#c9c7c0`,paper:{fibreCloud:.05,fibreBroad:.45,toneVary:.05}},camera:{yawMax:56},post:{exposure:.9,tint:[.975,.985,1],contrast:1.05,greenDesat:.6,shadowTint:`#36353a`,shadowLift:.04,vignette:.06,aoTint:`#524a46`}};function Ye(e,t,n){for(let[r,i]of Object.entries(t)){if(e[r]===void 0)throw Error(`hk look: CONFIG.${n}.${r} does not exist`);i&&typeof i==`object`&&!Array.isArray(i)?Ye(e[r],i,n+`.`+r):e[r]=Array.isArray(i)?i.slice():i}}var Xe=!1;function Ze(e=Je){if(!Xe){Xe=!0,g.player.runMul*=.8,g.camera.assist.far=3;for(let e of re)Object.assign(e.cam,J[e.name]);Ye(g,e,`CONFIG`)}}var Qe=e=>e?.get?.(`mute`)===`1`;function $e({muted:e=!1,emit:t=null}={}){let n=!!e,r=new Set,i={get muted(){return n},setMuted(e){if(e=!!e,e!==n){n=e;for(let e of r)e(n);t?.(n)}},toggle(){return i.setMuted(!n),n},onChange(e){return r.add(e),()=>r.delete(e)}};return i}var et=.1,tt=15.5;async function nt({canvas:e,site:t=`dev`,params:n=new URLSearchParams(globalThis.location?.search||``)}={}){if(!e)throw Error(`createHk needs a canvas`);performance.mark(`hk:start`);let i=be(t),a=u[n.get(`quality`)]?n.get(`quality`):g.DEFAULT_QUALITY,o=n.get(`persist`)!==`0`;b.seed=g.DEFAULT_SEED,b.quality=a;let s=x();Ze();let c=new d;c.name=`hk`;let{renderer:l,setSize:f}=ce({canvas:e,quality:a}),p=le({quality:a}),m=g.assets.tilesUrl;g.assets.tilesUrl=`data:model/gltf-binary;base64,`;let h=console.warn;console.warn=(...e)=>{/could not load|placeholder/.test(String(e.join(` `)))||h(...e)};let _;try{_=await S({materials:p,renderer:l,quality:a})}finally{g.assets.tilesUrl=m,console.warn=h}p.setTextures(_.textures),performance.mark(`hk:assets`);let y=Fe(g.player.radius),fe={surface:null,layout:null,strictCollisions:!0,speedFactor:y.speedFactor,isWalkable:y.isWalkable,clearance:y.clearance,heightAt:y.heightAt,normalAt:()=>rt,surfaceAt:()=>`paper`},E={};for(let e of _e){let t=new v;t.name=`hk:`+e,c.add(t),E[e]=t}let pe=[],D=new Set,me=se({scene:c,quality:a}),O=T({scene:c,assets:_,world:fe,materials:p}),k=w({aspect:window.innerWidth/Math.max(1,window.innerHeight)}),A=te({domElement:e,camera:k.camera,traveller:O}),j=ae({follow:k,world:fe,traveller:O}),ye=ke(),M=de(l,ye),N=ne({renderer:M,scene:c,camera:k.camera,quality:a}),P=C({scene:c});P.grade.force(`heartland`),performance.mark(`hk:systems`);let F=o?i.get(`state`,null):null;P.setNaturalHour(Number.isFinite(F?.hour)?F.hour:tt);let Ce={get:()=>P.hour,set:e=>{P.setNaturalHour((e%24+24)%24)}},I=new Set,L={pos:O.position,traveller:O,lock(e=`lock`){I.add(e),A.clearTarget(),O.velocity.set(0,0,0)},unlock(e=`lock`){I.delete(e)},get locked(){return I.size>0},show(e){O.group.visible=!!e},teleport(e,t){O.teleport(e,t),A.clearTarget(),z=!1,k.snap(O)}},R={position:new r,velocity:new r,get riding(){return O.riding}},z=!1,B=()=>z?R:O,Te={object:k.camera,follow:k,views:j,hold(e){z=!!e,e&&(R.position.set(e[0],e[1],e[2]),k.snap(R))},get holding(){return z},snap(){k.snap(B())},tier:()=>j.index,setOverride(e){j.setRidePose(e||null)},cut(e){j.setRidePose(e||null),j.update(2),k.snap(O)}},V=new Set;ie.world={sightBlocked(e,t,n,r,i,a,o){for(let s of V){let c=s();if(!c)continue;let l=.08,u=o;if(Math.abs(r)<1e-9){if(e<c[0]||e>c[2])continue}else{let t=(c[0]-e)/r,n=(c[2]-e)/r;l=Math.max(l,Math.min(t,n)),u=Math.min(u,Math.max(t,n))}if(Math.abs(a)<1e-9){if(n<c[1]||n>c[3])continue}else{let e=(c[1]-n)/a,t=(c[3]-n)/a;l=Math.max(l,Math.min(e,t)),u=Math.min(u,Math.max(e,t))}if(Math.abs(i)<1e-9){if(t>c[4])continue}else{let e=(0-t)/i,n=(c[4]-t)/i;l=Math.max(l,Math.min(e,n)),u=Math.min(u,Math.max(e,n))}if(l<u)return!0}return!1}};let H=[],Ee=Ne(k,j,re,ie.world,g.TRAVELLER_HEIGHT),De={blockers:V,blocked:ie.world.sightBlocked,add(e){return V.add(e),()=>V.delete(e)}},Oe=he();Oe.add(E);let U=oe(),W=[],G=null,Ae=()=>!1,je=!1,K=new Set,q=()=>{if(Ae())return!0;for(let e of K)if(e())return!0;return!1},Ie=()=>Ge(W,I,O.position);function Re({pos:e,radius:t=1,onPress:n,enabled:r=null,label:i=``,during:a=null,pickup:o=!1}){if(!e||typeof n!=`function`)throw Error(`hk.interact needs pos and onPress`);let s={pos:Array.isArray(e)?{x:e[0],z:e[1]}:e,radius:t,onPress:n,enabled:r,label:i,during:a,pickup:o};return W.push(s),()=>{let e=W.indexOf(s);e>=0&&W.splice(e,1),G===s&&(G=null)}}function ze(){if(q())return!1;if($.album?.catchAmber())return!0;let e=Ie();return e?(e.onPress(),!0):!1}let Be=new Set,Ve=-1e9,He=!1;function Ue({reload:e=!0}={}){for(let e of Be)try{e()}catch(e){console.error(`[hk] before clear`,e)}He=!0,i.clear();try{we()}catch{}e&&globalThis.location?.reload()}let J=null,Je=0;function Ye(e,t=3.5){J||(J=document.createElement(`div`),J.className=`hk-toast`,J.style.cssText=`position:fixed;left:50%;bottom:9vh;transform:translateX(-50%);padding:.5em 1.1em;font:15px/1.4 "Kaiti SC","STKaiti","KaiTi",serif;letter-spacing:.08em;color:#3b322b;background:rgb(247 242 230 / .94);border-radius:3px;box-shadow:0 2px 10px rgb(60 40 20 / .22);pointer-events:none;transition:opacity .25s;opacity:0;z-index:20`,document.body.append(J)),J.textContent=e,J.style.opacity=`1`,clearTimeout(Je),Je=setTimeout(()=>{J.style.opacity=`0`},t*1e3)}let Xe=$e({muted:Qe(n),emit:e=>ue.emit(`audio:mute`,{muted:e})}),nt=e=>{if(!(e.repeat||e.ctrlKey||e.metaKey||e.altKey)&&!e.target?.closest?.(`input,textarea,select,[contenteditable="true"]`)){if(e.code===`Space`)e.preventDefault(),ze();else if(e.code===`KeyV`)Ke(I,q())?j.next():qe(I,q())&&$.ride?.nextView?.();else if(e.code===`KeyM`)Xe.toggle();else if(e.code===`KeyO`){let e=performance.now();e-Ve>4e3?(Ve=e,Ye(`再按一次 O，清空全部进度`)):Ue()}}};window.addEventListener(`keydown`,nt);let it=new Map,at=[],ot={define(e,{make:t,update:n=null}){it.set(e,{make:t,update:n})},spawn(e,t,n={}){let r=it.get(e);if(!r)return ot.missing.has(e)||(ot.missing.add(e),console.info(`[hk] life kind not defined yet:`,e)),null;let i=r.make(n),a=Array.isArray(t)?{x:t[0],z:t[1]}:t;i.position.set(a.x,a.y??y.heightAt(a.x,a.z),a.z);let o={kind:e,obj:i,home:{x:a.x,z:a.z},opts:n,t:0,state:`idle`};return(E[ge(a.x,a.z)]||c).add(i),at.push(o),o},critters:at,missing:new Set},st=[],ct={add(e,t=`street`){let n={obj:e,group:t,lit:0};return st.push(n),n},items:st},lt={foci:new Map,seamAreas:[],addFocus(e,t,n){return lt.foci.set(e,{getPos:t,radius:n}),()=>lt.foci.delete(e)},seams(e,t,n){lt.seamAreas.push({islandId:e,polygon:t,visible:!!n})}},ut=new Set,dt={x:0,z:0},ft=new r,Y=null,pt=0;function mt(e){b.time=Z.time,b.frame=Z.frame;for(let t of ut)t(Z.time,e);I.size&&A.clearTarget();let t=A.getInput(e)||dt;I.size?I.size===1&&I.has(`ride`)&&$.ride?.walkDeck?.(e,q()?dt:Y||t):O.update(e,q()?dt:Y||t);let n=O.position,r=b.traveller;r.x=n.x,r.y=n.y,r.z=n.z,r.dirX=O.moveDir.x,r.dirZ=O.moveDir.z,r.speed=O.speed,ft.setFromMatrixColumn(k.camera.matrixWorld,0);let i=Math.hypot(ft.x,ft.z)||1;b.listener.x=n.x,b.listener.z=n.z,b.listener.rightX=ft.x/i,b.listener.rightZ=ft.z/i,Ee(e,n,!I.size&&!z&&!q()),j.update(e),k.update(e,B()),$.ride?.trainFrame(k.camera,e),$.entrance?.frame(k.camera,k.focusPoint),We(k,$.metro?.journey),P.update(e);for(let t of at)t.t+=e,(t.update||it.get(t.kind)?.update)?.(t,e,$);G=q()?null:Ie(),G&&G.label!==null&&!je?U.show(G.label||``):U.hide(),$.lighting.update(e,O,k.camera),p.update(e),o&&(pt+=e)>5&&(pt=0,Q())}function X(e){let t=$.metro?.journey,n=$.metro?.tunnel,r=t?.phase===`tunnel`&&!t.waiting&&t.needsDraw&&!t.foldLead;if(!n?.opaque||r){N.setFocus(k.focusPoint),ye.update($),$.lighting.draw();let n=k.camera,r=n.far,i=t&&n.position.y<.72;i&&(n.far=3.15+Math.max(0,n.position.y)*2.5,n.updateProjectionMatrix());try{$.ride?.state?.carrier===`train`&&!(n.layers.mask&512)?Oe.render(N,e):N.render(e)}finally{i&&(n.far=r,n.updateProjectionMatrix())}Se(t)}n?.render?.(r)}let ht=0,Z=ee({update:mt,render:X,maxDt:et,onFrame(){$.entrance?.active&&(ht=Z.time+1.6),gt.frame(Z.time<ht||$.ride?.state?.carrier===`train`,performance.now())}}),gt=Pe(l.getContext(),Z),_t=new Set;function Q(){if(!o||He||$.entrance?.active)return;let e=O.position,t={v:1,x:+e.x.toFixed(3),z:+e.z.toFixed(3),hour:+P.hour.toFixed(4)};for(let e of _t)Object.assign(t,e()||{});i.set(`state`,t)}let vt=()=>{document.hidden&&Q()};window.addEventListener(`pagehide`,Q),document.addEventListener(`visibilitychange`,vt);function yt(){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);f(e,t),me.setViewport(l.domElement.width,l.domElement.height),k.setAspect(e/t),N.setSize(e,t),ue.emit(`resize`,{width:e,height:t,dpr:l.getPixelRatio()})}window.addEventListener(`resize`,yt);let $={site:t,save:i,layout:ve,scene:c,renderer:l,drawSources:Oe,materials:p,assets:_,world:fe,field:y,zones:E,items:pe,built:D,add(e,t,{rise:n=!0}={}){if(!_e.includes(e))throw Error(`hk.add: unknown islandId "${e}"`);E[e].add(t);let r={obj:t,islandId:e,rise:n};return pe.push(r),ue.emit(`hk:add`,r),r},block:y.block,water:y.water,ground:y.ground,interact:Re,press:ze,life:ot,lamps:ct,clock:Ce,sound:Xe,player:L,warm(e){return H.push(e),()=>{let t=H.indexOf(e);t>=0&&H.splice(t,1)}},get actions(){return W.slice()},camera:Te,reveal:lt,daynight:P,lights:me,post:N,loop:Z,sight:De,prepareBatches:e=>M.prepareBatches(e,c,k.camera),onStep(e){return ut.add(e),()=>ut.delete(e)},setModal(e){Ae=e||(()=>!1)},addModal(e){return K.add(e),()=>K.delete(e)},beforeClear(e){return Be.add(e),()=>Be.delete(e)},startOver:Ue,toast:Ye,quiet(e){je=!!e,document.body.classList.toggle(`hk-quiet`,je),je&&U.hide()},saveState:Q,addSavedState(e){return _t.add(e),()=>_t.delete(e)},savedState:F,resize:yt,startAt:()=>Le($,$.alwaysArrive?null:F),async start(){yt();let e=$.startAt();O.teleport(e[0],e[1]),A.clearTarget(),mt(0),k.snap(O),$.lighting.update(0,O,k.camera);let t=H.map(e=>e());try{await N.prepareScene();for(let e of t)e?.warm?.(l);X(0)}finally{for(let e of t)(e?.undo||e)?.()}return X(0),Z.setPresentationPeriod(await Promise.race([s,new Promise(e=>setTimeout(()=>e(0),1500))])),await xe(l.getContext()),performance.mark(`hk:ready`),$.ready=!0,Z.start(),$},ready:!1,stop:()=>Z.stop(),resume:()=>{Y=null,Z.start()},step(e,t=null){Z.stop(),Y=t;let n=Math.max(1,Math.ceil(e*60));for(let t=0;t<n;t++)Z.step(e/n);Y=null},advance(e,t=null,n=!0){Z.stop(),Y=t;let r=Math.max(1,Math.ceil(e*60));for(let t=0;t<r;t++)Z.step(e/r,!1);Y=null,n&&X(0)},drive(e,t,n=!1){Y={x:e,z:t},b.speedMul=n?g.player.runMul:1},release(){Y=null,b.speedMul=1},teleport(e,t){O.teleport(e,t),A.clearTarget(),mt(0),k.snap(O),$.lighting.update(0,O,k.camera),X(0)},draw:()=>X(0),dispose(){Z.stop(),gt.discard(),Q(),$.album?.dispose(),$.islands?.dispose(),$.lighting.dispose(),window.removeEventListener(`keydown`,nt),window.removeEventListener(`resize`,yt),window.removeEventListener(`pagehide`,Q),document.removeEventListener(`visibilitychange`,vt),$.metro?.tunnel?.dispose?.(),A.dispose?.(),U.dispose?.(),N.dispose?.(),ye.dispose(),me.dispose?.(),p.dispose?.()}};return $.lighting=Me($,g.lights),$}var rt={x:0,y:1,z:0};export{A as ISLAND_IDS,_e as ZONE_IDS,nt as createHk};