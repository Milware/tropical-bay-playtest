import{$n as e,At as t,C as n,Ct as r,G as i,Ht as a,In as o,It as s,J as c,Kn as l,Kt as u,Lt as d,P as f,Rn as p,Tt as m,Un as h,Vt as g,Z as _,Zn as v,_ as y,ar as b,c as x,ct as ee,d as S,dt as C,ft as w,g as T,h as E,i as D,l as O,nr as te,p as k,st as A,tr as ne,u as re,ut as j,vt as ie,wt as M,y as N,yr as ae,yt as oe,z as P}from"./three-core-DpUEXYrV.js";import{Dr as F,Ei as I,Ni as se,Si as ce,Ti as L,xi as R,xr as z}from"./core-base-DGY4O7NU.js";import{A as B,j as le}from"./core-catalog-DRK0KgM-.js";import{Ao as ue,As as de,Ms as V,js as fe}from"./core-sim-CJG5ELRy.js";import{m as H}from"./core-world-meta-D7F2GnL9.js";import{n as U}from"./three-runtime-Ci1zDKGA.js";import{An as W,Nn as pe,Pn as G,jn as K}from"./core-gameplay-BCVEzCnS.js";import"./core-sea-progress-DrOr8gih.js";var q=86,me=72,he=14,ge=1.25,_e=.88,ve=5.6324000000000005,ye=13.5,J=.3,Y=2.85,be=.24,xe=new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href,Se={amber:z.amber.beaconRockTintHex,reef:z.reef.beaconRockTintHex,ocean:z.ocean.beaconRockTintHex,fog:z.fog.beaconRockTintHex,strange:z.strange.beaconRockTintHex,rift:z.rift.beaconRockTintHex},Ce={amber:{tintHex:0xffe5b4,glintHex:0xffdf6e},reef:{tintHex:0xb4f2e8,glintHex:7272424},ocean:{tintHex:0xa2cce8,glintHex:8378623},fog:{tintHex:9365704,glintHex:6487998},strange:{tintHex:0xa4d6ff,glintHex:7663359},rift:{tintHex:0xd984a2,glintHex:0xff6ea8}};function we(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=128,e.height=32;let t=e.getContext(`2d`);if(!t)return null;let n=t.createImageData(128,32),r=n.data;for(let e=0;e<32;e++){let t=(e+.5)/32;for(let n=0;n<128;n++){let i=(n+.5)/128,a=Math.sin(i*Math.PI)**1.35,o=.22+.24*Math.sin(i*Math.PI),s=Math.abs(t-.5)/Math.max(.05,o),c=s>=1?0:Math.cos(s*Math.PI*.5)**1.8,l=Math.max(0,Math.min(1,a*c)),u=(e*128+n)*4;r[u]=255,r[u+1]=255,r[u+2]=255,r[u+3]=Math.round(l*255)}}t.putImageData(n,0,0);let i=new k(e);return i.needsUpdate=!0,i}function Te(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=96,e.height=96;let t=e.getContext(`2d`);if(!t)return null;t.clearRect(0,0,96,96);let n=t.createRadialGradient(48,48,4,48,48,44);n.addColorStop(0,`rgba(255,255,255,0.68)`),n.addColorStop(.42,`rgba(220,250,255,0.28)`),n.addColorStop(.78,`rgba(180,235,255,0.06)`),n.addColorStop(1,`rgba(180,235,255,0)`),t.fillStyle=n,t.fillRect(0,0,96,96);let r=new k(e);return r.colorSpace=h,r}var Ee={reef_manta:{url:new URL(new URL(`pet_reef_turtle-DmfJepKI.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_reef_turtle`,targetLength:4.2,submergeFrac:.3,tintHex:0xffffff,emissiveHex:0,emissiveIntensity:0,motionKind:`turtle`},ocean_whale:{url:new URL(new URL(`pet_mini_dolphin-r_vLuX8F.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_ocean_dolphin`,targetLength:4.4,submergeFrac:.28,tintHex:0xf4fbff,emissiveHex:0,emissiveIntensity:0,motionKind:`dolphin`},fog_serpent:{url:new URL(new URL(`pet_baby_shark-Cq2Yu5wM.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_fog_shark`,targetLength:4.6,submergeFrac:.36,tintHex:0xc2f2e4,emissiveHex:4119472,emissiveIntensity:.16,motionKind:`shark`},strange_manta:{url:new URL(new URL(`pet_glow_jelly-DmN8Hi3Q.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_strange_jelly`,targetLength:3.8,submergeFrac:.35,tintHex:0xd8e8ff,emissiveHex:7106303,emissiveIntensity:.26,motionKind:`jelly`},rift_leviathan:{url:new URL(new URL(`pet_abyssal_octo-DdWlUbxn.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_rift_octo`,targetLength:4.4,submergeFrac:.36,tintHex:0xebb0d8,emissiveHex:0xd93cff,emissiveIntensity:.28,motionKind:`octo`}};function De(e){return{node:e,baseRotX:e.rotation.x,baseRotY:e.rotation.y,baseRotZ:e.rotation.z,basePosY:e.position.y}}function Oe(e,n){let r=Ee[e],a=new i;a.name=`world-creature-glb-${e}`;let o=n.clone(!0);o.rotation.y=Math.PI*.5,o.updateMatrixWorld(!0);let s=new x().setFromObject(o),c=new ae,l=new ae;s.getSize(c),s.getCenter(l);let u=Math.max(c.x,c.y,c.z,.001),d=r.targetLength/u;o.scale.setScalar(d),o.position.set(-l.x*d,-s.min.y*d-c.y*d*r.submergeFrac,-l.z*d);let f=new y(r.tintHex),p=new y(r.emissiveHex),m=e=>{if(!(e instanceof t)||/eye|pupil|sclera|iris|mouth|tongue|smile/i.test(e.name||``)||r.tintHex===0xffffff&&r.emissiveIntensity<=0)return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(f),r.emissiveIntensity>0&&(n.emissive.copy(p),n.emissiveIntensity=Math.max(n.emissiveIntensity,r.emissiveIntensity)),n.needsUpdate=!0,n},h=[],g=[],_=[],v=[],b=[],ee=[];return o.traverse(e=>{e.matrixAutoUpdate=!0,e.castShadow=!1,e.receiveShadow=!1,e instanceof M&&(Array.isArray(e.material)?e.material=e.material.map(m):e.material&&=m(e.material));let t=e.name||``;/^Body\b/i.test(t)?h.push(De(e)):/^Head\b/i.test(t)?g.push(De(e)):/^Flipper_L/i.test(t)?_.push(De(e)):/^Flipper_R/i.test(t)?v.push(De(e)):/^Tail/i.test(t)?b.push(De(e)):/^Tentacle/i.test(t)&&ee.push(De(e))}),a.matrixAutoUpdate=!0,a.add(o),F(a),a.updateMatrixWorld(!0),{kind:e,config:r,pivot:a,body:h,head:g,flipperL:_,flipperR:v,tail:b,tentacles:ee}}function ke(e,t,n){if(n)return{heaveY:0,pitchZ:0,rollX:0};let r=t;switch(e.config.motionKind){case`turtle`:{let t=Math.sin(r*2.15),n=Math.cos(r*2.15);for(let r of e.flipperL)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY+t*.24,r.baseRotZ+t*.34);for(let r of e.flipperR)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY-t*.24,r.baseRotZ-t*.34);for(let t of e.head)t.node.rotation.set(t.baseRotX+Math.sin(r*1.4)*.08,t.baseRotY+Math.sin(r*.9)*.1,t.baseRotZ);for(let t of e.tail)t.node.rotation.set(t.baseRotX,t.baseRotY+Math.sin(r*2.15)*.16,t.baseRotZ);return{heaveY:Math.sin(r*1.8)*.16,pitchZ:Math.sin(r*1.8-.6)*.05,rollX:Math.sin(r*1.2)*.06}}case`dolphin`:{let t=r*1.85,n=Math.sin(t),i=Math.sin(r*5.2);for(let t of e.tail)t.node.rotation.set(t.baseRotX+i*.32,t.baseRotY,t.baseRotZ);for(let n of e.flipperL)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ+Math.sin(t)*.16);for(let n of e.flipperR)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ-Math.sin(t)*.16);return{heaveY:.18+Math.max(-.32,n*.62),pitchZ:Math.cos(t)*.22,rollX:Math.sin(r*1.4)*.08}}case`shark`:{let t=Math.sin(r*3.4);for(let n of e.tail)n.node.rotation.set(n.baseRotX,n.baseRotY+t*.38,n.baseRotZ);for(let n of e.body)n.node.rotation.set(n.baseRotX,n.baseRotY-t*.09,n.baseRotZ);return{heaveY:Math.sin(r*1.9)*.14,pitchZ:Math.sin(r*1.5)*.04,rollX:t*.08}}case`jelly`:{let t=Math.sin(r*2.4);for(let n of e.body)n.node.position.y=n.basePosY+t*.03;for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*2.8+t*.95;n.node.rotation.set(n.baseRotX+Math.sin(i)*.26,n.baseRotY,n.baseRotZ+Math.cos(i)*.22)}return{heaveY:.16+t*.24,pitchZ:Math.sin(r*1.2)*.07,rollX:Math.cos(r*1.1)*.08}}case`octo`:{let t=Math.sin(r*2);for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*3.1+t*.78;n.node.rotation.set(n.baseRotX+Math.sin(i)*.32,n.baseRotY,n.baseRotZ+Math.cos(i)*.28)}return{heaveY:.12+t*.22,pitchZ:Math.sin(r*1.3)*.06,rollX:Math.cos(r*1.2)*.07}}}}function Ae(e,n){let r=new y(n),i=e=>{if(!(e instanceof t))return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(r),n.metalness>.34&&(n.metalness=.34,n.roughness=Math.max(n.roughness,.36)),n.needsUpdate=!0,n};e.traverse(e=>{e instanceof M&&(e.castShadow=!1,e.receiveShadow=!0,Array.isArray(e.material)?e.material=e.material.map(i):e.material&&=i(e.material))})}function je(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uColor:{value:e.clone()},uOpacity:{value:.64}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        float along = clamp(1.0 - vUv.y, 0.0, 1.0);
        float invAlong = 1.0 - along;
        float nearFade = smoothstep(0.0, 0.06, along);
        float farFade = invAlong * (0.35 + 0.65 * invAlong);
        float ndv = clamp(abs(dot(normalize(vNormalV), normalize(vViewPos))), 0.0, 1.0);
        float edgeSoft = smoothstep(0.06, 0.68, ndv);
        float coreMix = clamp(invAlong * invAlong * 0.62 + ndv * 0.18, 0.0, 0.82);
        vec3 col = mix(uColor, vec3(1.0, 0.99, 0.90), coreMix);
        float alpha = nearFade * farFade * edgeSoft * uOpacity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.78));
      }
    `})}function Me(a={}){let o=new i;o.name=`sea-interactions-3d-root`,o.visible=!1;let s=[],c=[],l=[],p=new Set,v=!1,b=null,x=new n(.14,.42,11.5,8,1,!0),ee=new n(J,Y,ye,24,1,!0);ee.translate(0,-6.75,0),ee.rotateZ(Math.PI*.5);let S=new e(.26,8,6),C=new g(4.8,.58);C.rotateX(-Math.PI*.5);let w=we(),T=new m({color:0xffffff,map:w??void 0,transparent:!0,opacity:.28,side:2,depthWrite:!1}),E=[-2.2,0,2.2],D=new _(C,T,V.length*E.length);D.name=`sea-slipstream-flow-streaks-instanced`,D.instanceMatrix.setUsage(f),D.frustumCulled=!1,D.castShadow=!1,D.receiveShadow=!1,D.count=0,o.add(D);let O=null;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.28,`rgba(255,255,255,0.55)`),n.addColorStop(.62,`rgba(255,255,255,0.16)`),n.addColorStop(1,`rgba(255,255,255,0.0)`),t.fillStyle=n,t.fillRect(0,0,64,64),O=new k(e),O.colorSpace=h,O.userData.sharedResource=!0}}for(let e of de){let t=new i;t.name=`sea-beacon-${e.region}`,t.position.set(e.x,0,e.z),t.visible=!1;let n=new i;n.name=`sea-beacon-pedestal-${e.region}`;let r=new i;r.name=`sea-beacon-tower-${e.region}`,r.position.y=ge;let a=new i;a.name=`AN_BeaconHead`,r.add(a);let c=new y(e.accentHex),l=new i;l.name=`sea-beacon-beam-pivot-${e.region}`,l.position.set(0,ve,0),l.visible=!1;let u=je(c),d=new M(ee,u);d.name=`sea-beacon-cone-a-${e.region}`,d.position.set(be,0,0),d.rotation.set(0,0,-.16),d.renderOrder=6;let f=new M(ee,u);f.name=`sea-beacon-cone-b-${e.region}`,f.position.set(-.24,0,0),f.rotation.order=`YXZ`,f.rotation.set(0,Math.PI,-.16),f.renderOrder=6,l.add(d,f);let p=new m({color:7796991,transparent:!0,opacity:.5,blending:2,side:2,depthWrite:!1}),h=new M(x,p);h.position.y=7.25,h.visible=!1;let g=new te({...O?{map:O}:{},color:c,transparent:!0,opacity:.62,blending:2,depthWrite:!1,fog:!1}),_=new ne(g);_.position.y=ve,_.scale.set(3.8,3.8,1),_.renderOrder=7,t.add(n,r,l,h,_),F(t),o.add(t),s.push({spec:e,root:t,pedestalSlot:n,modelSlot:r,headPivot:a,coreMesh:null,beamPivot:l,echoBeam:h,glowSprite:_,glowMat:g,pedestalMounted:!1,usingGlb:!1})}for(let e=0;e<fe.length;e++){let t=fe[e],n=Ce[t.region],r=new i;r.name=`sea-hotspot-${t.id}`,r.position.set(t.x,0,t.z),r.visible=!1;let a=new i;a.name=`sea-hotspot-crate-${t.id}`;let s=new m({color:n.glintHex,transparent:!0,opacity:.68,blending:2,depthWrite:!1}),l=new M(S,s);l.name=`sea-hotspot-glint-${t.id}`,l.scale.set(1.65,.36,.95),l.position.set(0,.84,0),a.add(l);let u=new m({color:new y(t.accentHex),transparent:!0,opacity:.46,blending:2,side:2,depthWrite:!1}),d=new M(x,u);d.position.y=5.4,d.scale.set(.55,.78,.55),d.visible=!1,r.add(a,d),F(r),o.add(r),c.push({spec:t,root:r,modelSlot:a,glintMesh:l,glintMat:s,echoBeam:d,bobOffset:e*1.13,usingGlb:!1})}for(let e of V){let t=new i;t.name=`sea-slipstream-${e.id}`,t.position.set(e.x,0,e.z),t.rotation.y=e.rotY,t.visible=!1,o.add(t);let n=new y(e.accentHex).lerp(new y(0xffffff),.62);l.push({spec:e,root:t,streakBaseColor:n})}let A=new i;A.name=`sea-world-creature`,A.matrixAutoUpdate=!0,A.visible=!1;let re=null,j=null,ie=null,N=!1,oe=new Map,P=R(e=>{if(N||typeof window>`u`||typeof fetch!=`function`)return Promise.resolve(null);let t=Ee[e];return t?(ie||=ce({priority:`normal`}),ie.loadAsync(t.url).then(e=>N||!e?.scene?null:(L(e.scene),p.add(t.glbKey),e.scene)).catch(()=>null)):Promise.resolve(null)});o.add(A);function I(e,t){if(N||re!==e)return;se(A,!1),A.clear();let n=Oe(e,t);j=n,A.add(n.pivot),A.updateMatrixWorld(!0),o.updateMatrixWorld(!0)}function z(e){if(!(j&&j.kind===e)&&typeof window<`u`&&typeof fetch==`function`){if(!P.has(e)){let t=oe.get(e)??0;if(Date.now()<t)return}P.load(e).then(t=>{N||(t?(oe.delete(e),re!==e||j&&j.kind===e||I(e,t)):oe.set(e,Date.now()+5e3))})}}let ue=new g(3.8,3.8);ue.rotateX(-Math.PI*.5);let H=Te(),U=new m({...H?{map:H}:{},color:7534847,transparent:!0,opacity:.42,blending:2,side:2,depthWrite:!1}),W=new _(ue,U,he);W.name=`sea-creature-wake-trail`,W.instanceMatrix.setUsage(f),W.frustumCulled=!1,W.visible=!1,o.add(W);let pe=new m({...H?{map:H}:{},color:6486271,transparent:!0,opacity:0,blending:2,side:2,depthWrite:!1}),G=new M(new g(2,2),pe);G.name=`sea-sonar-fallback-ring`,G.rotation.x=-Math.PI*.5,G.position.y=.24,G.visible=!1,o.add(G);let K=0,De=0,Me=32,Ne=new d(.24,0),Pe=new m({color:0xffffff,transparent:!0,opacity:.92,blending:2,depthWrite:!1}),Fe=new _(Ne,Pe,me);Fe.name=`sea-interactions-burst-particles`,Fe.instanceMatrix.setUsage(f),Fe.frustumCulled=!1,Fe.count=0,o.add(Fe);let Ie=Array.from({length:me},()=>({active:!1,age:0,maxAge:.8,x:0,y:0,z:0,vx:0,vy:0,vz:0,scale:1,color:new y(0xffffff)})),Le=0,X=new r,Re=new ae,ze=new u,Be=new u,Ve=new ae,He=new y,Ue=new ae(0,1,0);function We(e,t,n,r,i,a=5.5){He.set(r);for(let r=0;r<i;r++){let o=Ie[Le];Le=(Le+1)%me;let s=r/Math.max(1,i)*Math.PI*2+Math.random()*.5,c=a*(.45+Math.random()*.75);o.active=!0,o.age=0,o.maxAge=.55+Math.random()*.45,o.x=e,o.y=t,o.z=n,o.vx=Math.cos(s)*c,o.vy=2.8+Math.random()*4.2,o.vz=Math.sin(s)*c,o.scale=.7+Math.random()*.75,o.color.copy(He)}}function Ge(){let e=a.getSeaDynamicGroup?.()??null;e&&e!==b&&(b&&b.remove(o),e.add(o),b=e,e.updateMatrixWorld(!0))}function Ke(){v||(v=!0,Promise.all([le(`rock_coastal_stepped`),le(`rock_coastal_twin`),le(`rock_coastal_boulder`)]).then(([e,t,n])=>{if(e||t||n){e&&p.add(`rock_coastal_stepped`);for(let r=0;r<s.length;r++){let a=s[r],o=new i;o.name=`beacon-rock-cluster-${a.spec.region}`;let c=Se[a.spec.region],l=r*1.05;if(e){let t=B(e,{scale:3.15,scaleY:2.35,tintHex:c,disableCastShadow:!0});t.position.set(0,-.25,0),t.rotation.y=l,o.add(t)}if(t){let e=B(t,{scale:2.05,scaleY:1.75,tintHex:c,disableCastShadow:!0});e.position.set(1.75,-.35,1.15),e.rotation.y=l+1.9,o.add(e)}if(n){let e=B(n,{scale:1.95,scaleY:1.55,tintHex:c,disableCastShadow:!0});e.position.set(-1.85,-.35,.95),e.rotation.y=l+3.4;let t=B(n,{scale:1.8,scaleY:1.45,tintHex:c,disableCastShadow:!0});t.position.set(.35,-.38,-1.85),t.rotation.y=l+5,o.add(e,t)}se(a.pedestalSlot,!1),a.pedestalSlot.clear(),a.pedestalSlot.add(o),a.pedestalMounted=!0,a.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),a.loadRegionGlb&&a.loadRegionGlb(`interact_sea_beacon`).then(e=>{if(e&&!N){L(e),p.add(`interact_sea_beacon`);for(let n of s){let r=e.clone(!0);r.scale.setScalar(_e),r.traverse(e=>{e.matrixAutoUpdate=!0}),F(r),se(n.modelSlot,!1),n.modelSlot.clear(),n.modelSlot.add(r),n.headPivot=r.getObjectByName(`AN_BeaconHead`)??r.getObjectByName(`BeaconPrism`)??r;let i=r.getObjectByName(`EM_BeaconCore`)??r.getObjectByName(`BeaconPrism`);if(i){n.root.updateMatrixWorld(!0),i.getWorldPosition(Re);let e=Re.y-n.root.position.y;Number.isFinite(e)&&e>2.25&&(n.beamPivot.position.y=e,n.glowSprite.position.y=e)}let a=null;if(i instanceof M?a=i:i&&i.traverse(e=>{!a&&e instanceof M&&(a=e)}),a){let e=new y(n.spec.accentHex),r=n=>{let r=n.clone();return r.userData={...n.userData,sharedResource:!1},r instanceof t&&r.emissive.copy(e),r};Array.isArray(a.material)?a.material=a.material.map(r):a.material&&(a.material=r(a.material))}n.coreMesh=a,n.usingGlb=!0,n.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),typeof window<`u`&&typeof fetch==`function`&&ce({priority:`low`}).loadAsync(xe).then(e=>{if(e?.scene&&!N){L(e.scene),p.add(`flotsam_crate`);for(let t of c){let n=Ce[t.spec.region],r=e.scene.clone(!0);r.name=`hotspot-flotsam-crate-${t.spec.id}`,r.scale.setScalar(1.38),r.position.set(0,.08,0),r.traverse(e=>{e.matrixAutoUpdate=!0}),Ae(r,n.tintHex),t.modelSlot.remove(t.glintMesh),se(t.modelSlot,!1),t.modelSlot.clear(),t.modelSlot.add(r,t.glintMesh),t.usingGlb=!0,t.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}))}function qe(e,t){for(let n of e)switch(n.type){case`sonar_ping`:a.triggerSonarVisualPulse&&a.triggerSonarVisualPulse(n.x,n.z,n.radius)!==!1||(G.position.set(n.x,.24,n.z),G.visible=!0,K=0,De=1.85,Me=n.radius),We(n.x,1.1,n.z,`#62f8ff`,10,4.2),n.trackedCreature&&We(n.trackedCreature.x,1.5,n.trackedCreature.z,`#ffe066`,10,5),n.trackedShadowSwirl&&We(n.trackedShadowSwirl.x,1.2,n.trackedShadowSwirl.z,`#a678ff`,10,5);break;case`beacon_lit`:We(n.beacon.x,6.05,n.beacon.z,n.beacon.accentHex,n.firstTime?22:12,n.firstTime?7.5:5);break;case`hotspot_collected`:We(n.hotspot.x,1.1,n.hotspot.z,n.sonarCharged?`#ffe066`:n.hotspot.accentHex,n.sonarCharged?18:11,5.8),n.fogClearSec&&n.fogClearSec>0&&a.setFogClearBoost?.(n.fogClearSec);break;case`slipstream_passed`:{let e=n.combo===3?`#ffe066`:n.combo===2?`#72f8ff`:n.accentHex;We(n.x,1,n.z,e,8+n.combo*5,5.5+n.combo*1.4);break}case`crest_surge_activated`:We(n.x,1.4,n.z,`#ffe066`,16,6.2);break;case`titan_wake_activated`:We(t.creature.active?t.creature.x:n.creature.centerX,1.5,t.creature.active?t.creature.z:n.creature.centerZ,n.creature.accentHex,14,6.2)}}function Je(e,n,r,i,u,d,f,p){if(Ge(),o.visible=u,!u)return;Ke(),e.fogClearRemainingSec>0&&a.setFogClearBoost?.(e.fogClearRemainingSec);let m=n.seaWorld?.litBeacons,h=Math.max(0,Math.min(d,.1));for(let n of s){let i=n.spec.x-r,a=n.pedestalMounted&&n.usingGlb&&i>-64&&i<q;if(n.root.visible=a,!a)continue;let o=e.beacons[n.spec.id],s=!!(m&&m.includes(n.spec.region)),c=(o?.sonarRevealedSec??0)>0;if(p||(n.headPivot.rotation.y+=h*(s?1.85:.45),s&&(n.beamPivot.rotation.y=f*.72+n.spec.x*.17)),n.beamPivot.visible=s,n.echoBeam.visible=c&&!s,n.echoBeam.visible){let e=.75+.25*Math.sin(f*7);n.echoBeam.scale.set(e,1,e)}n.coreMesh&&n.coreMesh.material instanceof t&&(n.coreMesh.material.emissiveIntensity=s?2.1:c?1.35:.95);let l=p?1:.9+.12*Math.sin(f*(s?3.2:1.8)+n.spec.x*.05);n.glowMat.opacity=(s?.86:c?.68:.5)*l;let u=(s?4.6:3.6)*l;n.glowSprite.scale.set(u,u,1)}for(let t of c){let n=e.hotspots[t.spec.id],i=!!(n&&n.respawnRemainingSec<=0),a=t.spec.x-r,o=t.usingGlb&&i&&a>-64&&a<q;if(t.root.visible=o,!o||!n)continue;let s=n.sonarChargedSec>0,c=n.sonarRevealedSec>0;p||(t.modelSlot.position.y=Math.sin(f*2+t.bobOffset)*.12,t.modelSlot.rotation.y+=h*(s?.75:.28),t.modelSlot.rotation.z=Math.sin(f*1.55+t.bobOffset)*.06);let l=p?.85:.72+.28*Math.sin(f*(s?6:2.6)+t.bobOffset);t.glintMat.opacity=s?.94:.56*l;let u=s?1.25*l:.95+.15*l;t.glintMesh.scale.set(1.65*u,.36*u,.95*u),t.echoBeam.visible=c||s}let g=0;for(let e of l){let t=e.spec.x-r,n=t>-64&&t<q;if(e.root.visible=n,!n)continue;let i=Math.cos(e.spec.rotY),a=Math.sin(e.spec.rotY);Be.setFromAxisAngle(Ue,e.spec.rotY);for(let t=0;t<E.length;t++){let n=E[t],r=0,o=.85;if(!p){let n=(f*.42+t*.34+e.spec.x*.03)%1;r=(n-.5)*3.4,o=.55+.55*Math.sin(n*Math.PI)}let s=e.spec.x+r*i+n*a,c=e.spec.z-r*a+n*i;Re.set(s,.09,c),Ve.set(o,1,.9+.15*o),X.compose(Re,Be,Ve),D.setMatrixAt(g,X),D.setColorAt(g,e.streakBaseColor),g++}}D.count=g,D.visible=g>0,g>0&&(D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0));let _=e.creature,v=!!(_.active&&_.spec&&Math.abs(_.x-r)<106);if(A.visible=v,W.visible=v&&_.wakeTrail.length>0,v&&_.spec){re!==_.spec.modelKind&&(re=_.spec.modelKind,se(A,!1),A.clear(),j=null,U.color.set(_.spec.accentHex)),z(_.spec.modelKind);let e=0;if(j&&j.kind===_.spec.modelKind){let t=ke(j,f,p);e=t.heaveY,j.pivot.rotation.set(t.rollX,0,t.pitchZ)}A.position.set(_.x,e,_.z),A.rotation.y=_.heading,A.updateMatrixWorld(!0);let t=Math.min(he,_.wakeTrail.length);W.count=t;for(let e=0;e<t;e++){let n=_.wakeTrail[e],r=.65+(e+1)/t*1;Re.set(n.x,.09,n.z),Ve.set(r,1,r),X.compose(Re,ze,Ve),W.setMatrixAt(e,X)}W.instanceMatrix.needsUpdate=!0}if(G.visible&&De>0){if(K+=h,K>=De)G.visible=!1,pe.opacity=0;else{let e=K/De,t=Math.max(1.2,e*Me);G.scale.set(t,t,1),pe.opacity=(1-e)*.72}}let y=0;for(let e=0;e<me;e++){let t=Ie[e];if(!t.active)continue;if(t.age+=h,t.age>=t.maxAge){t.active=!1;continue}t.vy-=9.5*h,t.x+=t.vx*h,t.y=Math.max(.1,t.y+t.vy*h),t.z+=t.vz*h;let n=1-t.age/t.maxAge,r=Math.max(.05,t.scale*n);Re.set(t.x,t.y,t.z),Ve.set(r,r,r),X.compose(Re,ze,Ve),Fe.setMatrixAt(y,X),Fe.setColorAt(y,t.color),y++}Fe.count=y,y>0&&(Fe.instanceMatrix.needsUpdate=!0,Fe.instanceColor&&(Fe.instanceColor.needsUpdate=!0))}function Ye(){return{mounted:b!==null,visibleBeacons:s.filter(e=>e.root.visible).length,visibleHotspots:c.filter(e=>e.root.visible).length,visibleGates:l.filter(e=>e.root.visible).length,creatureVisible:A.visible,loadedGlbKeys:Array.from(p)}}function Xe(){N=!0,se(o,!0);for(let e of P.values())e.then(e=>{e&&se(e,!1,{forceShared:!0})});P.clear(),oe.clear(),j=null,b=null,x.dispose(),ee.dispose(),S.dispose(),C.dispose(),T.dispose(),w?.dispose(),O?.dispose(),ue.dispose(),U.dispose(),H?.dispose(),G.geometry.dispose(),pe.dispose(),Ne.dispose(),Pe.dispose()}return{root:o,update:Je,handleEvents:qe,getStats:Ye,dispose:Xe}}var Ne=96,Pe=4,Fe=2,Ie=8,Le=2,X={coral_reef_razor:new URL(new URL(`coral_reef_razor-nv7Ijh3A.glb`,import.meta.url).href,``+import.meta.url).href,wreck_powder_keg:new URL(new URL(`wreck_powder_keg-BGtoKErg.glb`,import.meta.url).href,``+import.meta.url).href,shock_jelly_cluster:new URL(new URL(`shock_jelly_cluster-ChR9uQQk.glb`,import.meta.url).href,``+import.meta.url).href,flotsam_crate:new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href},Re=R(e=>{let t=X[e];if(!t)return Promise.resolve(null);let n=ce({priority:`low`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;F(n),L(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function ze(e,n={}){let r=n.skinned?U(e):e.clone(!0);F(r);let i=[];return r.traverse(e=>{if(e instanceof v&&(e.frustumCulled=!1),!(e instanceof M))return;let r=Array.isArray(e.material)?e.material:[e.material],a=!1,o=r.map(e=>{if(n.cloneMaterialName&&e instanceof t&&(e.name===n.cloneMaterialName||e.name.startsWith(n.cloneMaterialName))){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},i.push(t),a=!0,t}if(typeof n.clampMetallic==`number`&&e instanceof t&&e.metalness>n.clampMetallic){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.metalness=n.clampMetallic,t.roughness=Math.max(.55,t.roughness),a=!0,t}return e});a&&(e.material=Array.isArray(e.material)?o:o[0])}),{group:r,emissiveMaterials:i}}function Be(e){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSeed:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = atan(p.y, p.x) + uSeed;

        // Strong multi-lobe organic distortion so the surf follows jagged reef ledges (never a circle)
        float lobeA = sin(ang * 3.0 + uSeed * 1.7 + uTime * 0.65) * 0.14;
        float lobeB = cos(ang * 5.0 - uSeed * 2.3 - uTime * 1.15) * 0.085;
        float lobeC = sin(ang * 8.0 + uTime * 1.75 + r * 4.5) * 0.045;
        float rr = r + lobeA + lobeB + lobeC;

        // Soft broken foam tufts directly around the rock waterline (0 hard geometric ring)
        float baseBand = smoothstep(0.30, 0.56, rr) * (1.0 - smoothstep(0.66, 0.94, rr));
        float lapWave = 0.5 + 0.5 * sin(rr * 15.0 - uTime * 2.1 + sin(ang * 4.0 + uSeed) * 1.8);
        float breakup = smoothstep(0.22, 0.86, 0.5 + 0.5 * sin(ang * 7.0 + sin(ang * 3.0) * 2.1 - uTime * 0.9));
        float wisps = smoothstep(0.52, 0.72, rr) * (1.0 - smoothstep(0.76, 0.98, rr)) * smoothstep(0.45, 0.92, lapWave) * breakup;

        float radialEdge = 1.0 - smoothstep(0.78, 1.0, r);
        float foamAmt = clamp(baseBand * (0.48 + 0.52 * lapWave) * (0.55 + 0.45 * breakup) + wisps * 0.45, 0.0, 1.0) * radialEdge;

        vec3 surfCol = mix(vec3(0.82, 0.96, 0.98), vec3(0.99, 1.0, 1.0), clamp(foamAmt * 1.25, 0.0, 1.0));
        float alpha = clamp(foamAmt * 0.34, 0.0, 0.36);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(surfCol, alpha);
      }
    `})}function Ve(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSpin:{value:1},uTint:{value:new y(0xffffff)},uEyeRatio:{value:ue/18},uSlingshotArmed:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSpin;
      uniform vec3 uTint;
      uniform float uEyeRatio;
      uniform float uSlingshotArmed;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = atan(p.y, p.x);

        // Organic inward-spiraling pull wisps across outer 18m belt (NO harsh outer boundary circle!)
        float wobble = sin(ang * 3.0 - uTime * 1.1) * 0.035;
        float spiralA = ang * 5.0 * uSpin + (r + wobble) * 13.0 - uTime * 2.3;
        float armsA = smoothstep(0.42, 0.94, 0.5 + 0.5 * sin(spiralA));
        float spiralB = ang * 9.0 * uSpin + r * 18.0 - uTime * 3.1;
        float armsB = smoothstep(0.55, 0.96, 0.5 + 0.5 * sin(spiralB));

        // Start cleanly outside the recessed 3D funnel eye and feather organically to 0 before r = 1.0
        float pullBand = smoothstep(uEyeRatio + 0.06, uEyeRatio + 0.22, r) * (1.0 - smoothstep(0.62, 0.98, r));
        float pullAlpha = clamp((armsA * 0.22 + armsB * 0.14) * pullBand * (1.0 + uSlingshotArmed * 0.28), 0.0, 0.34);

        // Clean, crisp danger-eye warning ring at exactly 5.5m (uEyeRatio)
        float eyeDist = abs(r - uEyeRatio);
        float eyeRing = smoothstep(0.042, 0.010, eyeDist) * (0.72 + 0.28 * sin(uTime * 5.4 + ang * 5.0));
        float eyeAlpha = eyeRing * 0.68;

        vec3 pullCol = mix(vec3(0.32, 0.84, 0.96), vec3(0.84, 0.97, 1.0), armsB);
        vec3 slingshotCol = vec3(0.36, 0.98, 0.84);
        pullCol = mix(pullCol, slingshotCol, uSlingshotArmed * 0.48);

        vec3 eyeWarnCol = vec3(1.0, 0.42, 0.48);

        vec3 col = mix(pullCol * uTint, eyeWarnCol * mix(vec3(1.0), uTint, 0.40), clamp(eyeRing * 1.35, 0.0, 1.0));
        float alpha = clamp(max(pullAlpha, eyeAlpha), 0.0, 0.72);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function He(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPhaseMode:{value:1},uProgress:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPhaseMode;
      uniform float uProgress;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = atan(p.y, p.x);

        float wobble = sin(ang * 5.0 + uTime * 3.8) * 0.04 + cos(ang * 8.0 - uTime * 4.5) * 0.025;
        float rr = r + wobble;
        float edgeFade = 1.0 - smoothstep(0.82, 1.0, r);

        if (uPhaseMode < 1.5) {
          // TELEGRAPH: tight subtle cyan charge rim hugging the jellies (alpha <= 0.45)
          float pulse = 0.62 + 0.38 * sin(uTime * 11.0);
          float chargeRim = smoothstep(0.56, 0.74, rr) * (1.0 - smoothstep(0.80, 0.96, rr));
          float innerCharge = smoothstep(0.34, 0.72, rr) * (0.22 + 0.35 * uProgress) * (1.0 - smoothstep(0.74, 0.94, rr));
          vec3 col = mix(vec3(0.20, 0.86, 0.98), vec3(0.70, 0.97, 1.0), pulse * 0.65);
          float alpha = clamp((chargeRim * (0.34 + 0.16 * pulse) + innerCharge * 0.24) * edgeFade, 0.0, 0.45);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // SHOCK: crisp compact electric cyan-violet discharge halo (alpha <= 0.68, ZERO neon-pink bullseye!)
        float outerArc = smoothstep(0.60, 0.76, rr) * (1.0 - smoothstep(0.82, 0.97, rr));
        float crackleA = smoothstep(0.52, 0.96, abs(sin(ang * 10.0 + uTime * 16.0 + sin(r * 12.0) * 2.0)));
        float crackleB = smoothstep(0.55, 0.96, abs(sin(r * 22.0 - uTime * 14.0 + ang * 4.0)));
        float innerGlow = smoothstep(0.86, 0.28, rr) * 0.24;

        vec3 cyan = vec3(0.24, 0.95, 1.0);
        vec3 violet = vec3(0.56, 0.38, 1.0);
        vec3 col = mix(cyan, violet, clamp(crackleA * 0.68 + 0.22 * sin(uTime * 10.0 + ang * 3.0), 0.0, 1.0));
        float alpha = clamp((outerArc * 0.56 + (crackleA * crackleB) * 0.46 + innerGlow) * edgeFade, 0.0, 0.68);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Ue(e,t){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uColorA:{value:new y(e)},uColorB:{value:new y(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = atan(p.y, p.x);

        float ring = smoothstep(0.70, 0.82, r) * (1.0 - smoothstep(0.87, 0.99, r));
        float sweep = 0.58 + 0.42 * sin(ang * 4.0 - uTime * 5.0);
        vec3 col = mix(uColorA, uColorB, sweep);
        float alpha = ring * (0.72 + 0.28 * sweep) * uIntensity;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.78));
      }
    `})}function We(e={}){let r=new i;r.name=`sea-hazards-3d-root`,r.visible=!1;let a=!1,o=!1,s=!1,c=new Set,u=new g(2,2),f=new p(.55,1,28),h=new E(1,24),_=new d(.22,0),v=W.map((e,t)=>{let n=new i;n.name=`coral-reef-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`coral-reef-glb-${e.id}`,a.rotation.y=e.rotY,a.scale.setScalar(1.22),n.add(a);let o=Be(t*1.73+.4),s=new M(u,o);s.name=`coral-reef-foam-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.052,s.scale.setScalar(e.radius*1.15),s.renderOrder=3,s.castShadow=!1,s.receiveShadow=!1,n.add(s);let c=Ue(2682840,0xffd858),l=new M(u,c);return l.name=`coral-reef-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.warnFoamRadius*1.02),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,foamMat:o,sonarMesh:l,sonarMat:c,glbMounted:!1}}),b=new Map(v.map(e=>[e.id,e])),x=new i;x.name=`maelstrom-two-zone-overlay`,x.visible=!1;let C=Ve(),w=new M(u,C);w.name=`maelstrom-pull-eye-ring`,w.rotation.x=-Math.PI/2,w.position.y=.062,w.scale.setScalar(18),w.renderOrder=3,w.castShadow=!1,w.receiveShadow=!1,x.add(w),r.add(x);let T=new m({color:5832662,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),O=new M(f,T);O.name=`maelstrom-slingshot-flash`,O.rotation.x=-Math.PI/2,O.position.y=.14,O.visible=!1,O.renderOrder=5,r.add(O);let te=-1,k=.72,ne=K.map((e,t)=>{let n=new i;n.name=`fog-keg-${e.id}`,n.position.set(e.baseX,0,e.baseZ);let a=new i;a.name=`fog-keg-glb-${e.id}`,a.scale.setScalar(1.28),n.add(a);let o=Ue(0xff8e46,0xffe27a),s=new M(u,o);return s.name=`fog-keg-sonar-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.06,s.scale.setScalar(e.radius*1.32),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,group:n,glbSlot:a,sonarMesh:s,sonarMat:o,fuseMaterials:[],bobPhase:t*1.13,glbMounted:!1}}),j=new Map(ne.map(e=>[e.id,e])),ie=new n(.58,.54,1.18,12),N=new n(.62,.62,.12,12),ae=new d(.2,0),P=new t({color:0xc92c28,roughness:.56,metalness:.14}),I=new t({color:3879984,roughness:.62,metalness:.24}),ce=Array.from({length:3},(e,n)=>{let a=new i;a.name=`boss-arena-keg-${n}`,a.visible=!1;let o=new i;o.name=`boss-arena-keg-glb-${n}`,o.scale.setScalar(1.45),a.add(o);let s=new i;s.name=`boss-arena-keg-fallback-${n}`;let c=new M(ie,P);c.position.y=.42;let l=new M(N,I);l.position.y=.72;let d=new M(N,I);d.position.y=.16;let f=new t({color:0xffd268,emissive:new y(0xff6b2c),emissiveIntensity:1.4,roughness:.35,metalness:.05}),p=new M(ae,f);p.position.y=1.12,s.add(c,l,d,p),F(s),o.add(s);let m=Ue(0xff5240,0xffd268),h=new M(u,m);return h.name=`boss-arena-keg-ring-${n}`,h.rotation.x=-Math.PI/2,h.position.y=.075,h.scale.setScalar(2.45),h.renderOrder=4,h.castShadow=!1,h.receiveShadow=!1,a.add(h),r.add(a),{group:a,glbSlot:o,fallbackGroup:s,fuseMat:f,fuseMaterials:[],ringMesh:h,ringMat:m,bobPhase:n*1.47,glbMounted:!1}}),L=new g(2.2,2.2),R=Array.from({length:Pe},(e,t)=>{let n=new i;n.name=`keg-explosion-${t}`,n.visible=!1;let a=new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.01) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;
          float core = exp(-r * r * 4.5);
          float glow = (1.0 - smoothstep(0.15, 1.0, r)) * 0.45;
          vec3 col = mix(vec3(1.0, 0.44, 0.12), vec3(1.0, 0.88, 0.46), core);
          float alpha = clamp((core * 0.78 + glow) * uOpacity, 0.0, 0.82);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),o=new M(L,a);o.rotation.x=-Math.PI/2,o.position.y=.18,o.renderOrder=6;let s=new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uProgress;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.01) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;
          float ang = atan(p.y, p.x);
          float lobes = sin(ang * 7.0 + uProgress * 4.5) * 0.11 + cos(ang * 13.0 - uProgress * 6.0) * 0.06;
          float rw = r + lobes;
          float spray = (1.0 - smoothstep(0.28, 0.96, rw)) * smoothstep(0.08, 0.42, rw);
          float droplets = smoothstep(0.35, 0.90, sin(ang * 19.0 + r * 14.0) * 0.5 + 0.5) * (1.0 - smoothstep(0.65, 0.98, rw));
          vec3 col = mix(vec3(0.76, 0.96, 1.0), vec3(1.0, 0.92, 0.72), clamp((1.0 - r) * (1.0 - uProgress), 0.0, 1.0));
          float alpha = clamp((spray * 0.62 + droplets * 0.36) * uOpacity, 0.0, 0.78);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),c=new M(L,s);return c.rotation.x=-Math.PI/2,c.position.y=.12,c.renderOrder=5,n.add(o,c),r.add(n),{active:!1,age:0,scaleMult:1,duration:.78,group:n,flashMat:a,splashMat:s,flashMesh:o,splashMesh:c}}),z=Array.from({length:Fe},(e,t)=>{let n=new Float32Array(27),i=new S;i.setAttribute(`position`,new re(n,3));let a=new ee({color:6224127,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new A(i,a);o.name=`shock-jelly-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6;let s=new m({color:8841471,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),c=new M(f,s);return c.name=`shock-jelly-chain-ring-${t}`,c.rotation.x=-Math.PI/2,c.position.y=.16,c.visible=!1,c.renderOrder=6,r.add(o,c),{active:!1,age:0,duration:.45,fromX:0,fromZ:0,targetX:0,targetZ:0,positions:n,geom:i,lineMat:a,line:o,impactMat:s,impactRing:c}}),B=Array.from({length:Le},(e,t)=>{let n=new m({color:0xe6fbff,transparent:!0,opacity:0,side:2,depthWrite:!1}),i=new M(f,n);return i.name=`coral-reef-block-splash-${t}`,i.rotation.x=-Math.PI/2,i.position.y=.22,i.visible=!1,i.renderOrder=5,r.add(i),{active:!1,age:0,duration:.48,mat:n,mesh:i}}),le=pe.map((e,t)=>{let n=new i;n.name=`fog-salvage-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`fog-salvage-crate-${e.id}`,n.add(a);let o=new m({color:0xffdf7a,transparent:!0,opacity:.42,blending:2,depthWrite:!1}),s=new M(_,o);s.name=`fog-salvage-lid-glint-${e.id}`,s.scale.set(1.15,.22,.58),s.position.set(0,.8,0),s.renderOrder=4,a.add(s);let c=Ue(5436104,0xffe478),l=new M(u,c);return l.name=`fog-salvage-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.collectRadius*.52),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,glintMesh:s,glintMat:o,sonarMesh:l,sonarMat:c,bobPhase:t*2.17+.5,glbMounted:!1}}),de=new Map(le.map(e=>[e.id,e])),V=G.map((e,t)=>{let n=new i;n.name=`shock-jelly-${e.id}`,n.position.set(e.centerX,0,e.centerZ);let a=new i;a.name=`shock-jelly-glb-${e.id}`,a.scale.setScalar(1.18),n.add(a);let o=He(),s=new M(u,o);return s.name=`shock-jelly-ring-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.062,s.scale.setScalar(e.radius*.86),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,index:t,radius:e.radius,group:n,glbSlot:a,ringMesh:s,ringMat:o,pulseMaterials:[],bobPhase:t*1.47,glbMounted:!1,mixerRoot:null,mixer:null,idleAction:null,shockAction:null,activeClip:null,mixerTime:0}}),fe=new Map(V.map(e=>[e.id,e])),H=new y,U=new y(4411360),q=new y(4650751),me=new y(4388607),he=new y(9329919),ge=new y(0xff9a34),_e=new y(0xffe46b);function ve(){if(a)return!0;let t=e.getSeaDynamicGroup?.();return t?(t.add(r),a=!0,!0):!1}function ye(){s||o||(s=!0,Re.load(`coral_reef_razor`).then(e=>{if(e&&!o){c.add(`coral_reef_razor`);for(let t of v){if(t.glbMounted)continue;let n=ze(e.scene);t.glbSlot.add(n.group),t.glbMounted=!0}}}),Re.load(`wreck_powder_keg`).then(e=>{if(e&&!o){c.add(`wreck_powder_keg`);for(let t of ne){if(t.glbMounted)continue;let n=ze(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`});t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}for(let t of ce){if(t.glbMounted)continue;let n=ze(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`,clampMetallic:.26});t.fallbackGroup.visible=!1,t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}}}),Re.load(`flotsam_crate`).then(e=>{if(e&&!o){c.add(`flotsam_crate`);for(let t of le){if(t.glbMounted)continue;let n=ze(e.scene,{clampMetallic:.3});n.group.name=`fog-salvage-flotsam-crate-${t.id}`,n.group.scale.setScalar(1.38),n.group.position.set(0,.08,0),t.glbSlot.add(n.group),t.glbMounted=!0}}}),Re.load(`shock_jelly_cluster`).then(e=>{if(!e||o)return;c.add(`shock_jelly_cluster`);let t=e.animations.find(e=>e.name===`Idle_Pulse`)??e.animations.find(e=>/idle/i.test(e.name))??e.animations[0]??null,n=e.animations.find(e=>e.name===`Shock_Burst`)??e.animations.find(e=>/shock/i.test(e.name))??e.animations[1]??null;for(let r of V){if(r.glbMounted)continue;let i=ze(e.scene,{cloneMaterialName:`Mat_JellyPulseEmissive`,skinned:!0});if(r.glbSlot.add(i.group),r.pulseMaterials.push(...i.emissiveMaterials),r.glbMounted=!0,t){let e=new D(i.group),a=e.clipAction(t);a.setLoop(oe,1/0),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.time=t.duration>0?r.index*.47%t.duration:0,a.play();let o=null;n&&n!==t&&(o=e.clipAction(n),o.setLoop(oe,1/0),o.enabled=!0,o.setEffectiveTimeScale(1),o.setEffectiveWeight(0)),e.update(0),r.mixerRoot=i.group,r.mixer=e,r.idleAction=a,r.shockAction=o,r.activeClip=`Idle_Pulse`,r.mixerTime=0}}}))}let J=0,Y=0,be=0,xe=0,Se=0,Ce=0,we=0,Te=0,Ee=0;function De(e,t,n){let r=R.find(e=>!e.active)??R[0];r.active=!0,r.age=0,r.scaleMult=typeof n==`number`&&Number.isFinite(n)&&n>0?Math.max(.6,Math.min(2.2,n/5.5)):1,r.group.position.set(e,0,t),r.group.visible=!0}function Oe(e,t){te=0,O.position.set(e,.14,t),O.visible=!0}function ke(e,t){let n=e.targetX-e.fromX,r=e.targetZ-e.fromZ,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=Ie;i++){let c=i/Ie,l=Math.sin(c*Math.PI),u=i===0||i===Ie?0:Math.sin(i*7.3+t*38)*.85*l,d=.42+l*.95+Math.cos(i*5.1+t*29)*.22*l,f=i*3;s[f]=e.fromX+n*c+a*u,s[f+1]=d,s[f+2]=e.fromZ+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function Ae(e,t,n,r){let i=z.find(e=>!e.active)??z[0];i.active=!0,i.age=0,i.fromX=e,i.fromZ=t,i.targetX=n,i.targetZ=r,ke(i,0),i.line.visible=!0,i.lineMat.opacity=.96,i.impactRing.position.set(n,.16,r),i.impactRing.scale.setScalar(.9),i.impactRing.visible=!0,i.impactMat.opacity=.88}function je(e,t){let n=B.find(e=>!e.active)??B[0];n.active=!0,n.age=0,n.mesh.position.set(e,.22,t),n.mesh.scale.setScalar(.8),n.mesh.visible=!0,n.mat.opacity=.82}function Me(e){if(o)return;if(!e.aboard){r.visible=!1;return}if(!ve())return;ye(),r.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),i=e.boatX,a=e.boatZ,s=e.snapshot;J=0,Y=0;let c=e.suppressReefsWithin;for(let e=0;e<s.coralReefs.length;e++){let n=s.coralReefs[e],r=b.get(n.id);if(!r)continue;let a=!(c&&Math.hypot(n.x-c.x,n.z-c.z)<=c.radius)&&Math.abs(n.x-i)<=Ne;if(r.group.visible=a,a){J++,r.foamMat.uniforms.uTime.value=t;let e=n.sonarRevealedSec>0;if(r.sonarMesh.visible=e,e){Y++;let e=Math.min(1,n.sonarRevealedSec/2.2);r.sonarMat.uniforms.uTime.value=t,r.sonarMat.uniforms.uIntensity.value=e*.76}}}let l=e.maelstrom,u=!!(l&&l.active&&!l.consumed&&Math.abs(l.x-i)<=120);if(x.visible=u,u&&l){x.position.set(l.x,0,l.z);let n=l.pullRadius&&l.pullRadius>0?l.pullRadius:18,r=l.radius>0?l.radius:ue;w.scale.setScalar(n),C.uniforms.uTime.value=t,C.uniforms.uSpin.value=l.spinDirection===-1?-1:1,C.uniforms.uEyeRatio.value=Math.max(.12,Math.min(.65,r/n)),C.uniforms.uSlingshotArmed.value=+!!s.maelstrom.slingshotArmed;let o=Math.hypot(i-l.x,a-l.z),c=e.tempestCompassEquipped&&o<=28&&l.plannedOutcome?l.plannedOutcome===`pirate_ambush`?0xff5263:0xffe066:0xffffff;C.uniforms.uTint.value.setHex(c)}if(te>=0){if(te+=n,te>=k)te=-1,O.visible=!1;else{let e=te/k,t=2.6+e*8.4;O.scale.set(t,t,1),T.opacity=(1-e)*(1-e)*.85}}be=0,Se=0;for(let n=0;n<s.powderKegs.length;n++){let r=s.powderKegs[n],o=j.get(r.id);if(!o)continue;let c=r.active&&Math.abs(r.x-i)<=Ne;if(o.group.visible=c,c){be++,o.group.position.set(r.x,0,r.z);let n=Math.hypot(i-r.x,a-r.z),s=r.sonarRevealedSec>0,c=s?Math.min(1,r.sonarRevealedSec/2.2):0,l=Math.max(0,Math.min(1,1-(n-10)/14));e.reducedMotion||(o.glbSlot.position.y=Math.sin(t*2.4+o.bobPhase)*.08,o.glbSlot.rotation.x=Math.sin(t*1.7+o.bobPhase)*.09,o.glbSlot.rotation.z=Math.cos(t*1.5+o.bobPhase)*.11,o.glbSlot.rotation.y=t*.28+o.bobPhase);let u=.5+.5*(.5+.5*Math.sin(t*(s?10:5.2)+o.bobPhase)),d=(.45+l*.65+c*1.35)*u;for(let e=0;e<o.fuseMaterials.length;e++){let t=o.fuseMaterials[e];t.emissive.copy(s?_e:ge),t.emissiveIntensity=d}o.sonarMesh.visible=s,s&&(Se++,o.sonarMat.uniforms.uTime.value=t,o.sonarMat.uniforms.uIntensity.value=c*.62)}}xe=0;let d=e.bossArenaKegs;for(let n=0;n<ce.length;n++){let r=ce[n],i=null;if(d){let e=0;for(let t=0;t<d.length;t++)if(d[t].active){if(e===n){i=d[t];break}e++}}if(!i){r.group.visible=!1;continue}xe++,r.group.visible=!0,r.group.position.set(i.x,0,i.z),e.reducedMotion||(r.glbSlot.position.y=Math.sin(t*2.8+r.bobPhase)*.09,r.glbSlot.rotation.x=Math.sin(t*1.9+r.bobPhase)*.11,r.glbSlot.rotation.z=Math.cos(t*1.7+r.bobPhase)*.12,r.glbSlot.rotation.y=t*.38+r.bobPhase);let a=.65+.35*Math.sin(t*8.5+r.bobPhase);r.fuseMat.emissiveIntensity=1.2+a*1.1;for(let e=0;e<r.fuseMaterials.length;e++)r.fuseMaterials[e].emissive.copy(ge),r.fuseMaterials[e].emissiveIntensity=1.1+a*1.1;r.ringMesh.visible=!0,r.ringMat.uniforms.uTime.value=t,r.ringMat.uniforms.uIntensity.value=.42+a*.24}for(let e=0;e<R.length;e++){let t=R[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}let r=t.age/t.duration,i=1-(1-r)*(1-r);t.flashMesh.scale.setScalar((1.2+i*4.8)*t.scaleMult),t.flashMat.uniforms.uOpacity.value=Math.max(0,(1-r*1.35)*.86),t.splashMesh.scale.setScalar((1.4+i*6.5)*t.scaleMult),t.splashMat.uniforms.uProgress.value=r,t.splashMat.uniforms.uOpacity.value=Math.sin(r*Math.PI)*.8}for(let r=0;r<z.length;r++){let i=z[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1,i.impactRing.visible=!1;continue}let a=i.age/i.duration;e.reducedMotion||ke(i,t+r*.37);let o=Math.max(0,1-a*a);i.lineMat.opacity=o*.95,i.impactRing.scale.setScalar(.9+a*3.8),i.impactMat.opacity=o*.82}for(let e=0;e<B.length;e++){let t=B[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.mesh.visible=!1;continue}let r=t.age/t.duration;t.mesh.scale.setScalar(.8+r*3.2),t.mat.opacity=(1-r)*.8}Ce=0,we=0;for(let n=0;n<s.salvageNodes.length;n++){let r=s.salvageNodes[n],a=de.get(r.id);if(!a)continue;let o=r.active&&Math.abs(r.x-i)<=Ne;if(a.group.visible=o,o){Ce++,e.reducedMotion||(a.glbSlot.position.y=Math.sin(t*2+a.bobPhase)*.08,a.glbSlot.rotation.x=Math.sin(t*1.35+a.bobPhase)*.07,a.glbSlot.rotation.z=Math.cos(t*1.2+a.bobPhase)*.08,a.glbSlot.rotation.y=Math.sin(t*.35+a.bobPhase)*.32+a.bobPhase);let n=.5+.5*Math.sin(t*3.1+a.bobPhase);a.glintMat.opacity=.3+n*.18,a.glintMesh.scale.set(1.08+n*.14,.2+n*.05,.54+n*.08);let i=r.sonarRevealedSec>0;if(a.sonarMesh.visible=i,i){we++;let e=Math.min(1,r.sonarRevealedSec/2.2);a.sonarMat.uniforms.uTime.value=t,a.sonarMat.uniforms.uIntensity.value=e*.68}}}Te=0,Ee=0;for(let r=0;r<s.shockJellies.length;r++){let a=s.shockJellies[r],o=fe.get(a.id);if(!o)continue;let c=Math.abs(a.x-i)<=Ne;if(o.group.visible=c,o.mixer&&o.idleAction){let e=a.phase===`shock`&&o.shockAction?`Shock_Burst`:`Idle_Pulse`;if(o.activeClip!==e){let t=o.activeClip===`Shock_Burst`?o.shockAction:o.idleAction,n=e===`Shock_Burst`?o.shockAction:o.idleAction;n&&(n.reset(),n.enabled=!0,n.setEffectiveTimeScale(1),n.setEffectiveWeight(1),n.play(),t&&t!==n&&t.crossFadeTo(n,.22,!1)),o.activeClip=e}c&&n>0&&(o.mixer.update(n),o.mixerTime+=n)}if(c){if(Te++,o.group.position.set(a.x,0,a.z),a.phase===`idle`)o.ringMesh.visible=!1;else{o.ringMesh.visible=!0,Ee++;let e=a.phase===`shock`?o.radius*.96:o.radius*.86;o.ringMesh.scale.setScalar(e),o.ringMat.uniforms.uTime.value=t,o.ringMat.uniforms.uPhaseMode.value=Ge(a.phase),o.ringMat.uniforms.uProgress.value=a.phaseProgress}if(!e.reducedMotion){let e=a.phase===`shock`?4.8:a.phase===`telegraph`?3.2:1.7;o.glbSlot.position.y=Math.sin(t*e+o.bobPhase)*.08,o.glbSlot.rotation.y=t*.35+o.bobPhase}let n=.48;if(a.phase===`idle`)H.copy(U),n=.48+.14*Math.sin(t*2.2+o.bobPhase);else if(a.phase===`telegraph`)H.copy(q),n=1.55+1.25*(.5+.5*Math.sin(t*14));else{let e=.5+.5*Math.sin(t*18+o.bobPhase);H.copy(me).lerp(he,e),n=2.75+.65*Math.sin(t*22)}for(let e=0;e<o.pulseMaterials.length;e++){let t=o.pulseMaterials[e];t.emissive.copy(H),t.emissiveIntensity=n}}}}function X(){let e=V.map(e=>e.activeClip??`unloaded`),t=0;for(let e=0;e<le.length;e++)le[e].glbMounted&&t++;return{mounted:a,visibleReefs:J,visibleReefSonarRings:Y,visibleKegs:be,visibleBossKegs:xe,visibleKegSonarRings:Se,visibleSalvage:Ce,salvageUsingCrateGlbCount:t,visibleSalvageSonarRings:we,visibleJellies:Te,visibleJellyRings:Ee,maelstromOverlayVisible:x.visible,loadedGlbKeys:Array.from(c),shockJellyActiveClips:e,shockJellyClips:e,shockJellyMixerTimes:V.map(e=>Number(e.mixerTime.toFixed(4)))}}function We(){o=!0;for(let e of V)e.mixer&&=(e.mixer.stopAllAction(),e.mixerRoot&&e.mixer.uncacheRoot(e.mixerRoot),null);r.parent?.remove(r),se(r),u.dispose(),f.dispose(),L.dispose(),h.dispose(),_.dispose(),ie.dispose(),N.dispose(),ae.dispose(),P.dispose(),I.dispose(),a=!1}return{root:r,update:Me,triggerKegExplosion:De,triggerMaelstromSlingshotFlash:Oe,triggerShockJellyChain:Ae,triggerCoralReefBlockSplash:je,getStats:X,dispose:We}}function Ge(e){return e===`shock`?2:1}var Ke=new URL(new URL(`giant_kraken_rig-jTT1r3fO.glb`,import.meta.url).href,``+import.meta.url).href,qe=new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,Je=new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href,Ye=new URL(new URL(`abyssal_rammer-Bs9vOHyA.glb`,import.meta.url).href,``+import.meta.url).href,Xe=4,Ze=2,Qe=12,$e=16,et=64,tt=13.8,nt=.61,rt=.75,it={giant_kraken_rig:Ke,giant_kraken_whip:qe,giant_kraken_grab:Je,abyssal_rammer:Ye},at=R(e=>{let t=it[e];if(!t)return Promise.resolve(null);let n=ce({priority:`normal`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;F(n),L(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function ot(e){let n=U(e.scene);F(n);let r=[],i=new Map;n.traverse(e=>{if(e instanceof v&&(e.frustumCulled=!1),!(e instanceof M))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity},r.push(t);let n=i.get(t.name);return n?n.push(t):i.set(t.name,[t]),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let a=new D(n),o=new Map,s=new Map;for(let t=0;t<e.animations.length;t++){let n=e.animations[t],r=a.clipAction(n);o.set(n.name,r),s.set(n.name,Math.max(.05,n.duration))}return{root:n,mixer:a,actions:o,clipDurations:s,materials:r,materialsByName:i,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function Z(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(ie,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(oe,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function st(e,t=.06){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function ct(e,t){e&&(t<=0||(e.mixer.update(t),e.clipElapsed+=t,e.mixerTime+=t))}function lt(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*Math.max(0,Math.min(1,n))}function ut(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = atan(p.y, p.x);

        // Soft organic ink tendrils with smooth alpha erosion at the 22m rim
        float swirl = sin(ang * 5.0 + r * 7.0 - uTime * 0.85) * 0.055
                    + cos(ang * 9.0 - r * 10.0 + uTime * 0.65) * 0.032;
        float rr = r + swirl;
        float inkMask = 1.0 - smoothstep(0.58, 0.96, rr);
        float rimVeil = smoothstep(0.56, 0.82, rr) * (1.0 - smoothstep(0.84, 0.99, rr));
        float biolum = smoothstep(0.45, 0.95, 0.5 + 0.5 * sin(ang * 7.0 - uTime * 1.9 + r * 9.0));

        vec3 coreInk = vec3(0.025, 0.02, 0.065);
        vec3 outerInk = vec3(0.08, 0.04, 0.16);
        vec3 rimGlow = vec3(0.76, 0.18, 0.54);

        vec3 col = mix(coreInk, outerInk, smoothstep(0.15, 0.78, rr));
        col = mix(col, rimGlow, rimVeil * biolum * 0.42);
        float alpha = clamp((inkMask * 0.72 + rimVeil * 0.24) * uOpacity, 0.0, 0.78);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function dt(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uImpact:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uImpact;
      varying vec2 vUv;

      void main() {
        float across = abs(vUv.x * 2.0 - 1.0);
        float along = vUv.y;

        float widthEnvelope = (1.0 - smoothstep(0.72, 1.0, across)) * smoothstep(0.0, 0.08, along) * (1.0 - smoothstep(0.92, 1.0, along));
        float rail = smoothstep(0.58, 0.80, across) * (1.0 - smoothstep(0.84, 0.99, across));
        float fillFront = smoothstep(uProgress + 0.06, max(0.0, uProgress - 0.08), along);
        float pulse = 0.72 + 0.28 * sin(uTime * 15.0 - along * 14.0);

        vec3 coral = vec3(1.0, 0.28, 0.48);
        vec3 magenta = vec3(1.0, 0.16, 0.68);
        vec3 spray = vec3(0.96, 0.99, 1.0);

        vec3 col = mix(coral, magenta, clamp(fillFront * 0.8 + rail * 0.4, 0.0, 1.0));
        col = mix(col, spray, uImpact * 0.85);

        float baseAlpha = widthEnvelope * (0.24 + fillFront * 0.56 * pulse + rail * 0.55);
        float alpha = clamp(mix(baseAlpha, widthEnvelope * 0.95, uImpact), 0.0, 0.94);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function ft(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uCharging:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uCharging;
      varying vec2 vUv;

      void main() {
        float across = abs(vUv.x * 2.0 - 1.0);
        float along = vUv.y;

        float soft = (1.0 - smoothstep(0.76, 1.0, across)) * smoothstep(0.0, 0.06, along) * (1.0 - smoothstep(0.92, 1.0, along));
        float rail = smoothstep(0.66, 0.82, across) * (1.0 - smoothstep(0.86, 0.99, across));
        float chevronPattern = sin((along * 6.5 - across * 0.85) * 6.283185 - uTime * 11.5);
        float chevrons = smoothstep(0.22, 0.88, chevronPattern) * (1.0 - smoothstep(0.68, 0.92, across));
        float fill = smoothstep(uProgress + 0.08, max(0.0, uProgress - 0.12), along);

        vec3 warnOrange = vec3(1.0, 0.42, 0.18);
        vec3 dangerRed = vec3(1.0, 0.14, 0.34);
        vec3 whiteHot = vec3(1.0, 0.94, 0.72);

        vec3 col = mix(warnOrange, dangerRed, clamp(fill * 0.7 + uCharging * 0.5, 0.0, 1.0));
        col = mix(col, whiteHot, chevrons * (0.45 + 0.35 * uCharging));

        float alpha = clamp(soft * (0.26 + fill * 0.40 + chevrons * 0.48 + rail * 0.55), 0.0, 0.92);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function pt(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = atan(p.y, p.x);

        float outerRing = smoothstep(0.75, 0.84, r) * (1.0 - smoothstep(0.89, 0.99, r));
        float innerRing = smoothstep(0.50, 0.57, r) * (1.0 - smoothstep(0.61, 0.69, r)) * 0.45;
        float spin = 0.5 + 0.5 * sin(ang * 6.0 - uTime * 7.5);
        vec3 gold = vec3(1.0, 0.86, 0.24);
        vec3 turq = vec3(0.18, 0.98, 0.88);
        vec3 col = mix(turq, gold, spin);
        float alpha = clamp((outerRing + innerRing) * (0.72 + 0.28 * spin) * uIntensity, 0.0, 0.92);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function mt(r={}){let a=new i;a.name=`sea-monsters-3d-root`,a.visible=!1;let o=!1,l=!1,u=!1,d=!1,f=!1,h=!1,v=!1,b=!1,x=!1,ee=!1,S=new g(2,2),C=new g(1,1),w=new e(.42,12,10),T=new p(.48,1,24),D=new n(.42,.58,1.1,14),O=new e(.46,14,10),te=new E(1,24),k=new c(.32,1),A=new t({color:0xffffff,roughness:.42,metalness:0,emissive:5022910,emissiveIntensity:.34,transparent:!0,opacity:.88}),ne=new _(k,A,et);ne.name=`monster-3d-splash-pool`,ne.castShadow=!1,ne.receiveShadow=!1,ne.frustumCulled=!1,ne.renderOrder=5,a.add(ne);let re=Array.from({length:et},()=>({active:!1,age:0,duration:.65,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13.5,baseScale:1,rotY:0,rotX:0,rotSpeed:2})),j=new s,N=new y,ae=0,oe=0,P=0,F=1337;function I(){return F=F*1664525+0x3c6ef35f>>>0,F/0xffffffff}function ce(e){j.position.set(0,-100,0),j.rotation.set(0,0,0),j.scale.set(0,0,0),j.updateMatrix(),ne.setMatrixAt(e,j.matrix)}N.setHex(0xedfaff);for(let e=0;e<et;e++)ce(e),ne.setColorAt(e,N);ne.instanceMatrix.needsUpdate=!0,ne.instanceColor&&(ne.instanceColor.needsUpdate=!0);function L(e,t,n,r,i,a,o,s,c,l){let u=-1;for(let e=0;e<et;e++){let t=(ae+e)%et;if(!re[t].active){u=t;break}}u<0&&(u=ae),ae=(u+1)%et;let d=re[u];d.active=!0,d.age=0,d.duration=s,d.x=e,d.y=t,d.z=n,d.vx=r,d.vy=i,d.vz=a,d.gravity=c,d.baseScale=o,d.rotY=I()*Math.PI*2,d.rotX=I()*Math.PI,d.rotSpeed=(I()-.5)*6.5,N.setHex(l),ne.setColorAt(u,N),ne.instanceColor&&(ne.instanceColor.needsUpdate=!0),j.position.set(e,Math.max(.06,t),n),j.rotation.set(d.rotX,d.rotY,0);let f=o*.72;j.scale.set(f,f*1.12,f),j.updateMatrix(),ne.setMatrixAt(u,j.matrix),ne.instanceMatrix.needsUpdate=!0,P++}function R(e,t){return e===`ink`?t<.45?3873382:t<.75?0xb83696:0xdcf7ff:e===`whip`?t<.65?0xf0fcff:t<.88?0x9cf5ff:0xff7ae0:e===`hit`?t<.55?0xffe06b:0xeefbff:e===`bubble`?t<.6?9369599:0xeafcff:t<.65?0xf2fcff:9039103}function z(e,t,n,r,i=3.2,a=5.4,o=1,s=.6){for(let c=0;c<n;c++){let l=c/Math.max(1,n)*Math.PI*2+I()*.65,u=I()*s,d=i*(.45+I()*.85),f=a*(.65+I()*.55),p=r===`bubble`?7.5:13.5,m=(r===`bubble`?.85:.62)+I()*.34,h=o*(.65+I()*.65);L(e+Math.cos(l)*u,.15+I()*.25,t+Math.sin(l)*u,Math.cos(l)*d,f,Math.sin(l)*d,h,m,p,R(r,I()))}}function B(e,t,n,r){let i=n-e,a=r-t,o=Math.max(1,Math.hypot(i,a)),s=-a/o,c=i/o;for(let n=0;n<6;n++){let r=.16+n/5*.8,o=e+i*r,l=t+a*r;for(let e=-1;e<=1;e+=2){let t=e*(1.6+I()*1.9);L(o+s*e*.35,.18,l+c*e*.35,s*t+(I()-.5)*.9,5.2+I()*2.8,c*t+(I()-.5)*.9,1.05+I()*.55,.72+I()*.26,13.8,R(`whip`,I()))}}}function le(e){let t=0,n=!1;for(let r=0;r<et;r++){let i=re[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,ce(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.65*e;let t=i.age/i.duration,a=t<.16?.5+t/.16*.5:Math.max(0,1-(t-.16)/.84),o=i.baseScale*a,s=o*(.92+Math.max(-.22,Math.min(.65,i.vy*.085))),c=o*(1+t*.28);j.position.set(i.x,Math.max(.05,i.y),i.z),j.rotation.set(i.rotX,i.rotY,0),j.scale.set(c,Math.max(.01,s),c*.88),j.updateMatrix(),ne.setMatrixAt(r,j.matrix),n=!0}t++}}oe=t,n&&(ne.instanceMatrix.needsUpdate=!0)}let ue=new i;ue.name=`giant-kraken-encounter-3d`,ue.visible=!1,a.add(ue);let de=ut(),V=new M(S,de);V.name=`kraken-ink-circle`,V.rotation.x=-Math.PI/2,V.position.y=.042,V.scale.setScalar(22),V.renderOrder=2,V.castShadow=!1,V.receiveShadow=!1,ue.add(V);let fe=new i;fe.name=`kraken-glb-holder`,fe.scale.setScalar(1.18),ue.add(fe);let H=new i;H.name=`kraken-grab-tentacle-world`,H.visible=!1,a.add(H);let U=new i;U.name=`kraken-grab-glb-holder`,U.scale.setScalar(1.36),H.add(U);let W=pt(),pe=new M(S,W);pe.name=`kraken-grab-warn-ring`,pe.rotation.x=-Math.PI/2,pe.position.y=.08,pe.scale.setScalar(3.2),pe.renderOrder=4,H.add(pe);let G=null,K=null,q=Array.from({length:Ze},(e,t)=>{let n=new i;return n.name=`kraken-whip-arm-${t}`,n.visible=!1,a.add(n),{holder:n,rig:null,action:null,clipDuration:1.5,assignedLineId:null,wasResolved:!1,slamNorm:0,playingPostSlam:!1,lastStartX:0,lastStartZ:0,lastEndX:0,lastEndZ:14}}),me=Array.from({length:Xe},(e,t)=>{let n=dt(),r=new M(C,n);return r.name=`kraken-whip-strip-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.075,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,a.add(r),{mesh:r,mat:n}}),he=new i;he.name=`abyssal-rammer-encounter-3d`,he.visible=!1,a.add(he);let ge=new i;ge.name=`rammer-glb-holder`,ge.scale.setScalar(1.22),he.add(ge);let _e=pt(),ve=new M(S,_e);ve.name=`rammer-stun-crit-ring`,ve.rotation.x=-Math.PI/2,ve.position.y=.082,ve.scale.setScalar(5.8),ve.visible=!1,ve.renderOrder=4,he.add(ve);let ye=ft(),J=new M(C,ye);J.name=`rammer-charge-lane`,J.rotation.x=-Math.PI/2,J.position.y=.075,J.visible=!1,J.renderOrder=4,J.castShadow=!1,J.receiveShadow=!1,a.add(J);let Y=null,be=Array.from({length:Qe},(e,n)=>{let r=new t({color:2500912,emissive:0xffa638,emissiveIntensity:.9,roughness:.45,metalness:.22}),i=new M(w,r);return i.name=`monster-cannonball-${n}`,i.visible=!1,i.castShadow=!1,i.receiveShadow=!1,a.add(i),{mesh:i,mat:r}}),xe=Array.from({length:$e},(e,t)=>{let n=new m({color:0xdff8ff,transparent:!0,opacity:0,side:2,depthWrite:!1}),r=new M(T,n);return r.name=`monster-impact-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.12,r.visible=!1,r.renderOrder=5,a.add(r),{mesh:r,mat:n}}),Se=new i;Se.name=`monster-trophy-buoy-3d`,Se.visible=!1;let Ce=new t({color:0xffc842,emissive:3600588,emissiveIntensity:.55,roughness:.36,metalness:.24}),we=new t({color:2286796,emissive:4784110,emissiveIntensity:1.25,roughness:.25,metalness:.12}),Te=new M(D,Ce);Te.position.y=.45;let Ee=new M(O,we);Ee.position.y=1.12;let De=new m({color:5701600,transparent:!0,opacity:.55,side:2,depthWrite:!1,blending:2}),Oe=new M(te,De);Oe.rotation.x=-Math.PI/2,Oe.position.y=.08,Oe.scale.setScalar(2.6),Oe.renderOrder=4,Se.add(Te,Ee,Oe),a.add(Se);let ke=new y(0xfff2c2),Ae=new y,je=!1,Me=0,Ne=!1,Pe=0,Fe=0,Ie=!1,Le=!1,X=0,Re=0,ze=0,Be=!1,Ve=0,He=!1,Ue=null,We=0,Ge=!1,Ke=0,qe=0,Je=new Set,Ye=new Set;function it(){if(o)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(a),o=!0,!0):!1}function mt(){!u&&!l&&(u=!0,at.load(`giant_kraken_rig`).then(e=>{if(!e||l)return;let t=ot(e);G=t,fe.add(t.root),Z(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),v=!0})),!d&&!l&&(d=!0,at.load(`giant_kraken_whip`).then(e=>{if(e&&!l){for(let t=0;t<q.length;t++){let n=q[t],r=ot(e),i=r.actions.get(`Whip_Attack`)??Array.from(r.actions.values())[0]??null;i&&(i.setLoop(ie,1),i.clampWhenFinished=!0,i.enabled=!0,i.setEffectiveWeight(1),i.setEffectiveTimeScale(1),i.play(),r.currentClip=i.getClip().name,r.currentAction=i,n.clipDuration=Math.max(.2,i.getClip().duration),r.mixer.setTime(0)),n.rig=r,n.action=i,n.holder.add(r.root)}b=!0}})),!f&&!l&&(f=!0,at.load(`giant_kraken_grab`).then(e=>{if(!e||l)return;let t=ot(e);K=t,U.add(t.root),Z(t,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0}),t.mixer.update(0),x=!0}))}function ht(){h||l||(h=!0,at.load(`abyssal_rammer`).then(e=>{if(!e||l)return;let t=ot(e);Y=t,ge.add(t.root),Z(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),ee=!0}))}function gt(e,t){if(!e)return;let n=Math.max(0,Math.min(1,t));for(let t=0;t<e.materials.length;t++){let r=e.materials[t],i=typeof r.userData.__baseEmissiveHex==`number`?r.userData.__baseEmissiveHex:0,a=typeof r.userData.__baseEmissiveIntensity==`number`?r.userData.__baseEmissiveIntensity:0;n>.02?(Ae.setHex(i).lerp(ke,n*.82),r.emissive.copy(Ae),r.emissiveIntensity=a+n*1.8):(r.emissive.setHex(i),r.emissiveIntensity=a)}}function _t(e,t,n,r,i,a){let o=r-t,s=i-n,c=Math.max(.5,Math.hypot(o,s));e.position.set((t+r)*.5,.075,(n+i)*.5),e.rotation.set(-Math.PI/2,0,0),e.rotation.order=`YXZ`,e.rotation.y=Math.atan2(-o,-s),e.scale.set(a,c,1)}function vt(e,t,n,r,i){let a=r-t,o=i-n,s=Math.max(.65,Math.min(1.85,Math.max(4,Math.hypot(a,o))/tt)),c=Math.max(.88,Math.min(1.38,.5+s*.5));e.position.set(t,0,n),e.rotation.set(0,Math.atan2(a,o),0),e.scale.set(c,c,s)}function yt(){for(let e=0;e<q.length;e++){let t=q[e];t.holder.visible=!1,t.assignedLineId=null,t.wasResolved=!1,t.slamNorm=0,t.playingPostSlam=!1}Ye.clear()}let bt=0,xt=0,St=!1,Ct=!1,wt=!1,Tt=0,Et=0,Dt=null,Ot=!1;function Q(e){if(l)return;if(!e.aboard){a.visible=!1,Ot=!1,je=!1,Be=!1,Ne=!1,He=!1,X=0,Le=!1,Ie=!1,yt();return}if(!it())return;let t=e.snapshot;(t.active||e.playerX>=110)&&(mt(),ht());let n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.reducedMotion?0:e.elapsedSec;le(n);let i=q.some(e=>e.playingPostSlam),o=t.active||t.trophyBuoy.active||t.projectiles.length>0||t.impacts.length>0||X>0||i||oe>0;if(a.visible=o,Ot=t.active,Dt=t.active?t.kind:null,!o){ue.visible=!1,he.visible=!1,H.visible=!1,J.visible=!1,ve.visible=!1,Se.visible=!1,yt(),bt=0,xt=0,St=!1,Ct=!1,wt=!1,Tt=0,Et=0,je=!1,Be=!1,Ne=!1,He=!1,Ue=null,Le=!1,Ie=!1,Je.clear();return}let s=t.active&&t.kind===`giant_kraken`&&!!t.kraken;if(ue.visible=s,bt=0,xt=0,s&&t.kraken){let i=t.kraken;ue.position.set(i.anchorX,0,i.anchorZ),V.scale.setScalar(i.inkRadius),de.uniforms.uTime.value=r,de.uniforms.uOpacity.value=t.phase===`sinking`?Math.max(0,1-t.sinkProgress):1,fe.position.set(0,0,0);let a=Math.atan2(e.playerX-t.monsterX,e.playerZ-t.monsterZ);Ne?n>0&&(Me=lt(Me,a,1-Math.exp(-5.5*n))):(Me=a,Ne=!0),fe.rotation.y=Me,je||(je=!0,Pe=0,Fe=0,Z(G,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(i.anchorX,i.anchorZ,12,`ink`,4.2,6.2,1.3,1.8));let o=i.whipLines.some(e=>e.resolved),s=i.whipLines.some(e=>!e.resolved&&e.progress>.02),c=t.hitFlash>Pe+.15;Pe=t.hitFlash,t.phase===`sinking`?(Z(G,`Defeat_Submerge`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(Fe+=n,Fe>=.14&&(Fe=0,z(i.anchorX,i.anchorZ,4,`bubble`,2.6,3.6,1,2.2)))):c?(Z(G,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,6,`hit`,3.4,5,.95,1.2)):G?.currentClip===`Emerge`&&!st(G,.08)?o?Z(G,`Whip_Slam`,.14,{loop:`once`,clampWhenFinished:!1}):s&&Z(G,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):G?.currentClip===`Hit_Recoil`&&!st(G,.06)||(o?G?.currentClip!==`Whip_Slam`&&Z(G,`Whip_Slam`,.12,{loop:`once`,clampWhenFinished:!1}):s?Z(G,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):G?.currentClip===`Whip_Slam`&&!st(G,.08)||Z(G,`Idle_Loom`,.28,{loop:`repeat`})),ct(G,n),gt(G,t.hitFlash);for(let e=0;e<me.length;e++){let t=me[e],n=i.whipLines[e];n?(t.mesh.visible=!0,bt++,_t(t.mesh,n.startX,n.startZ,n.endX,n.endZ,n.width),t.mat.uniforms.uTime.value=r,t.mat.uniforms.uProgress.value=n.progress,t.mat.uniforms.uImpact.value=+!!n.resolved):t.mesh.visible=!1}let l=new Set,u=i.whipLines.slice(0,Ze);for(let e=0;e<u.length;e++){let r=u[e];l.add(r.id);let i=q.find(e=>e.assignedLineId===r.id);if(i||(i=q.find(e=>e.assignedLineId===null&&!e.playingPostSlam)??q.find(e=>e.assignedLineId===null)??q[e%Ze],i.assignedLineId=r.id,i.wasResolved=!1,i.slamNorm=0,i.playingPostSlam=!1),i.lastStartX=r.startX,i.lastStartZ=r.startZ,i.lastEndX=r.endX,i.lastEndZ=r.endZ,vt(i.holder,r.startX,r.startZ,r.endX,r.endZ),i.holder.visible=!0,gt(i.rig,t.hitFlash),r.resolved)i.wasResolved||(i.wasResolved=!0,i.playingPostSlam=!0,i.slamNorm=Math.max(i.slamNorm,nt),Ye.has(r.id)||(Ye.add(r.id),B(r.startX,r.startZ,r.endX,r.endZ))),n>0&&(i.slamNorm=Math.min(1,i.slamNorm+n/Math.max(.25,i.clipDuration)));else{let e=Math.max(0,Math.min(nt,r.progress*nt));i.slamNorm=e}i.rig&&i.action&&(i.action.time=i.slamNorm*i.clipDuration,i.rig.mixer.update(0),n>0&&(i.rig.mixerTime+=n)),xt++}for(let e=0;e<q.length;e++){let t=q[e];t.assignedLineId!==null&&!l.has(t.assignedLineId)&&(t.assignedLineId=null,t.wasResolved||(t.holder.visible=!1,t.playingPostSlam=!1)),t.assignedLineId===null&&t.playingPostSlam&&(vt(t.holder,t.lastStartX,t.lastStartZ,t.lastEndX,t.lastEndZ),n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),xt++))}let d=i.grab,f=d.phase===`telegraph`&&!d.grabbed,p=d.grabbed;f&&!Ie&&(X=0,Z(K,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(d.targetX,d.targetZ,10,`foam`,3.4,5.2,1.05,1.4)),p&&!Le&&(X=0,Z(K,`Grab_Constrict`,.2,{loop:`repeat`}),z(e.playerX,e.playerZ,8,`foam`,3,4.4,.95,1.2)),!p&&Le&&(X=rt,Z(K,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(Re,ze,14,`foam`,4.8,6.4,1.25,1.4)),Ie=f,Le=p,p?(Re=e.playerX,ze=e.playerZ):f&&(Re=d.targetX,ze=d.targetZ),X>0&&!p&&!f&&(X=Math.max(0,X-n));let m=p||f||X>0;if(H.visible=m,St=m,m){let i=p?e.playerX:f?d.targetX:Re,a=p?e.playerZ:f?d.targetZ:ze;H.position.set(i,0,a),U.position.set(0,0,0),!e.reducedMotion&&p&&(U.rotation.y+=n*.45),ct(K,n),gt(K,t.hitFlash),pe.visible=p||f,W.uniforms.uTime.value=r,W.uniforms.uIntensity.value=p?.92:.45+d.windupProgress*.5}}else{je=!1,Ne=!1;for(let e=0;e<me.length;e++)me[e].mesh.visible=!1;Le&&(Le=!1,X=rt,Z(K,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(Re,ze,12,`foam`,4.5,6,1.2,1.3)),Ie=!1,X>0?(X=Math.max(0,X-n),H.visible=X>0,St=X>0,pe.visible=!1,ct(K,n)):(H.visible=!1,St=!1);for(let e=0;e<q.length;e++){let t=q[e];t.assignedLineId=null,t.playingPostSlam?(n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),xt++)):t.holder.visible=!1}}let c=t.active&&t.kind===`abyssal_rammer`&&!!t.rammer;if(he.visible=c,Ct=!1,wt=!1,c&&t.rammer){let i=t.rammer;he.position.set(t.monsterX,0,t.monsterZ);let a=t.monsterHeading+Math.PI/2;He?n>0&&(Ve=lt(Ve,a,1-Math.exp(-8*n))):(Ve=a,He=!0),ge.rotation.set(0,Ve,0);let o=i.stunned&&t.hitFlash>.05&&!e.reducedMotion?t.hitFlash*.22:0;ge.position.set(o>0?Math.sin(r*48)*o:0,0,o>0?Math.cos(r*43)*o:0),Be||(Be=!0,Ue=null,We=0,Ge=!1,Ke=0,qe=0,Z(Y,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,14,`foam`,4.4,6.6,1.35,1.8));let s=t.hitFlash>We+.15;if(We=t.hitFlash,i.subPhase===`stunned`&&Ue!==`stunned`?(Ge=!1,Z(Y,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(t.monsterX,t.monsterZ,14,`foam`,4.6,6.8,1.3,1.6)):Ue===`stunned`&&i.subPhase!==`stunned`&&t.phase!==`sinking`&&(Ge=!0,Z(Y,`Stun_Recover`,.18,{loop:`once`,clampWhenFinished:!1,forceRestart:!0})),t.phase===`sinking`)Ge=!1,Z(Y,`Defeat_Dive`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(qe+=n,qe>=.13&&(qe=0,z(t.monsterX,t.monsterZ,4,`bubble`,2.8,3.8,1.05,2)));else if(i.subPhase===`stunned`)Y?.currentClip===`Stun_Roll_Enter`?st(Y,.06)&&Z(Y,`Stun_Flail`,.18,{loop:`repeat`}):Y?.currentClip!==`Stun_Flail`&&Z(Y,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0}),s&&z(t.monsterX,t.monsterZ,7,`hit`,3.6,5.2,1,1.2);else if(s)Ge=!1,Z(Y,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,6,`hit`,3.4,4.8,.95,1.1);else if(Y?.currentClip!==`Hit_Recoil`||st(Y,.06)){if(i.subPhase===`telegraph`)Ge=!1,Z(Y,`Charge_Telegraph`,.2,{loop:`once`,clampWhenFinished:!0});else if(i.subPhase===`charging`){if(Ge=!1,Z(Y,`Charge_Torpedo`,.14,{loop:`repeat`}),n>0&&(Ke+=n,Ke>=.075)){Ke=0;let e=Math.cos(t.monsterHeading),n=-Math.sin(t.monsterHeading),r=-n,i=e,a=t.monsterX+e*2.8,o=t.monsterZ+n*2.8;for(let t=-1;t<=1;t+=2)L(a+r*t*.9,.2,o+i*t*.9,r*t*(2.6+I()*1.4)-e*1.2,3.6+I()*1.8,i*t*(2.6+I()*1.4)-n*1.2,.95+I()*.4,.52+I()*.18,13.5,R(`foam`,I()))}}else Ge&&Y?.currentClip===`Stun_Recover`&&!st(Y,.06)||Y?.currentClip===`Emerge`&&!st(Y,.08)||(Ge=!1,Z(Y,`Swim_Stalk`,.26,{loop:`repeat`}))}if(Ue=i.subPhase,ct(Y,n),gt(Y,t.hitFlash),Y&&t.hitFlash<=.05){let e=Y.materialsByName.get(`Mat_RammerBellyEmissive`);if(e){let t=i.stunned?2.6+.9*Math.sin(r*10):.45;for(let n=0;n<e.length;n++)e[n].emissiveIntensity=t}let t=Y.materialsByName.get(`Mat_RammerGlowEmissive`);if(t){let e=i.armored?2.2+.7*Math.sin(r*14):.85;for(let n=0;n<t.length;n++)t[n].emissiveIntensity=e}}let c=i.chargeLane,l=c.active&&(i.subPhase===`telegraph`||i.subPhase===`charging`);J.visible=l,Ct=l,l&&(_t(J,c.startX,c.startZ,c.endX,c.endZ,c.width),ye.uniforms.uTime.value=r,ye.uniforms.uProgress.value=i.subPhase===`charging`?1:c.progress,ye.uniforms.uCharging.value=+(i.subPhase===`charging`)),ve.visible=i.stunned,wt=i.stunned,i.stunned&&(_e.uniforms.uTime.value=r,_e.uniforms.uIntensity.value=.95)}else Be=!1,He=!1,Ue=null,Ge=!1,J.visible=!1,ve.visible=!1;Tt=0;for(let e=0;e<be.length;e++){let n=be[e],r=t.projectiles[e];if(r&&!r.resolved){n.mesh.visible=!0,Tt++,n.mesh.position.set(r.x,Math.max(.25,r.y),r.z);let e=r.isStunWindow||r.isCrit?1.35:r.isHeated?1.22:1;n.mesh.scale.setScalar(e),r.isStunWindow?(n.mat.emissive.setHex(3604452),n.mat.emissiveIntensity=1.85):r.isCrit||r.isHeated?(n.mat.emissive.setHex(0xffd242),n.mat.emissiveIntensity=1.65):r.isArmored?(n.mat.emissive.setHex(8952251),n.mat.emissiveIntensity=.45):(n.mat.emissive.setHex(0xff8e34),n.mat.emissiveIntensity=.95)}else n.mesh.visible=!1}Et=0;for(let e=0;e<xe.length;e++){let n=xe[e],r=t.impacts[e];if(r){if(n.mesh.visible=!0,Et++,!Je.has(r.id)){if(Je.add(r.id),Je.size>64){let e=Je.values().next().value;typeof e==`number`&&Je.delete(e)}let e=r.kind===`hit_monster`||r.kind===`grab_break`?`hit`:r.kind===`whip_slam`?`whip`:`foam`;z(r.x,r.z,r.kind===`ram_impact`?9:5,e,3.2,4.8,.95,.8)}let e=Math.max(0,Math.min(1,r.elapsed/Math.max(.01,r.duration))),t=r.kind===`whip_slam`||r.kind===`ram_impact`?1.8+e*5.2:1+e*3.4;n.mesh.position.set(r.x,.12,r.z),n.mesh.scale.setScalar(t),r.kind===`hit_monster`||r.kind===`grab_break`?n.mat.color.setHex(0xffdc5c):r.kind===`hit_player`||r.kind===`ram_impact`?n.mat.color.setHex(0xff5a6e):r.kind===`whip_slam`?n.mat.color.setHex(0xff66cc):n.mat.color.setHex(0xdff8ff),n.mat.opacity=Math.sin(e*Math.PI)*.84}else n.mesh.visible=!1}let u=t.trophyBuoy;if(Se.visible=u.active,u.active){Se.position.set(u.x,e.reducedMotion?0:Math.sin(r*2.8)*.14,u.z),Se.rotation.y=e.reducedMotion?0:r*.85;let t=.72+.28*Math.sin(r*4.5);Oe.scale.setScalar(2.4+t*.75),De.opacity=.45+t*.35}}function kt(){let e=[];for(let t=0;t<q.length;t++){let n=q[t];n.holder.visible&&n.rig?.currentClip&&e.push(n.rig.currentClip)}return{mounted:o,active:Ot,kind:Dt,krakenGlbLoaded:v,krakenWhipGlbLoaded:b,krakenGrabGlbLoaded:x,rammerGlbLoaded:ee,visibleWhipLines:bt,whipArmActiveCount:xt,whipArmClips:e,grabTentacleVisible:St,chargeLaneVisible:Ct,stunRingVisible:wt,trophyBuoyVisible:Se.visible,projectilesCount:Tt,impactsCount:Et,krakenClip:G?.currentClip??null,krakenMixerTime:Number((G?.mixerTime??0).toFixed(4)),grabClip:K?.currentClip??null,grabMixerTime:Number((K?.mixerTime??0).toFixed(4)),rammerClip:Y?.currentClip??null,rammerMixerTime:Number((Y?.mixerTime??0).toFixed(4)),splashParticleCount:oe,splashTotalEmitted:P}}function At(){l=!0;let e=[G,K,Y,...q.map(e=>e.rig)];for(let t of e)t&&(t.mixer.stopAllAction(),t.mixer.uncacheRoot(t.root));a.parent?.remove(a),se(a),S.dispose(),C.dispose(),w.dispose(),T.dispose(),D.dispose(),O.dispose(),te.dispose(),k.dispose(),A.dispose(),o=!1}return{root:a,update:Q,getStats:kt,dispose:At}}var ht=240,gt=28,_t=6,vt=6,yt=18,bt=14,xt=56,St=5,Ct=5,wt=6,Tt=14,Et=4,Dt=5,Ot=65*Math.PI/360;function Q(e){let t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function kt(e,t){if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?(r.clearRect(0,0,e,t),{canvas:n,ctx:r}):null}function At(e,t=!1,n=!1,r=!0){let i=new k(e);return i.colorSpace=h,i.wrapS=t?o:T,i.wrapT=n?o:T,i.minFilter=r?w:C,i.magFilter=C,i.generateMipmaps=r,i.needsUpdate=!0,i}function jt(){let e=typeof document<`u`?document.createElement(`canvas`):{width:2,height:2};typeof document<`u`&&(e.width=2,e.height=2);let t=new k(e);return t.needsUpdate=!0,t}function Mt(e,t,n,r,i,a,o,s,c,l){if(a<=0){l.push([n,r]);return}let u=n-e,d=r-t,f=Math.hypot(u,d)||1,p=-d/f,m=u/f;o.v+=1.37;let h=(Q(o.v*19.7+a*7.3)-.5)*2,g=Math.max(s,Math.min(c,(e+n)*.5+p*h*i)),_=(t+r)*.5+m*h*i*.36;Mt(e,t,g,_,i*.53,a-1,o,s,c,l),Mt(g,_,n,r,i*.53,a-1,o,s,c,l)}function Nt(e,t,n,r,i,a,o){e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.shadowColor=a,e.shadowBlur=o;for(let a=0;a<t.length;a++){let o=t[a];e.beginPath(),e.moveTo(o.x0,o.y0),e.lineTo(o.x1,o.y1),e.lineWidth=Math.max(r,o.width*n),e.strokeStyle=i,e.globalAlpha=o.alpha,e.stroke()}e.restore()}function Pt(){let e=1024,t=kt(2048,e);if(!t)return jt();let{canvas:n,ctx:r}=t;for(let t=0;t<4;t++){let n=t*512,i=n+256,a=n+28,o=n+512-28,s={v:11.3+t*73.9};r.save(),r.beginPath(),r.rect(n,0,512,e),r.clip();let c=i+(Q(t*13.1+1.7)-.5)*76,l=i;for(let e=0;e<4;e++){let n=c+(Q(t*31.7+e*9.1)-.5)*150,i=48+Q(t*41.3+e*7.3)*56,a=95+e*32,o=r.createRadialGradient(n,i,4,n,i,a);o.addColorStop(0,e===0?`rgba(232, 218, 255, 0.52)`:`rgba(176, 138, 255, 0.30)`),o.addColorStop(.38,`rgba(126, 86, 232, 0.16)`),o.addColorStop(.76,`rgba(66, 42, 148, 0.05)`),o.addColorStop(1,`rgba(40, 24, 96, 0.0)`),r.fillStyle=o,r.beginPath(),r.arc(n,i,a,0,Math.PI*2),r.fill()}let u=[[c,26]];Mt(c,26,l,1002,82,6,s,a+46,o-46,u);let d=[];for(let e=0;e<u.length-1;e++){let t=e/(u.length-1),n=5.4-t*2.1+Math.sin(t*Math.PI)*.65;d.push({x0:u[e][0],y0:u[e][1],x1:u[e+1][0],y1:u[e+1][1],width:n,alpha:1,isMain:!0})}for(let e=0;e<9;e++){let n=.11+e/8*.68+(Q(t*17.1+e*5.3)-.5)*.05,[r,i]=u[Math.max(2,Math.min(u.length-4,Math.round(n*(u.length-1))))],c=(e+t)%2==0?1:-1,l=c*(95+Q(t*23.7+e*11.9)*118),f=125+Q(t*29.3+e*13.7)*215,p=Math.max(a+6,Math.min(o-6,r+l)),m=Math.min(966,i+f),h=[[r,i]];Mt(r,i,p,m,34,4,s,a,o,h);let g=2.55*(1-n*.34);for(let e=0;e<h.length-1;e++){let t=e/(h.length-1),n=Math.max(.08,1-t*.92);d.push({x0:h[e][0],y0:h[e][1],x1:h[e+1][0],y1:h[e+1][1],width:g*n,alpha:.94*(.28+.72*n),isMain:!1})}let _=e%2==0?2:1;for(let n=0;n<_;n++){let[r,i]=h[Math.max(2,Math.min(h.length-3,Math.round((.32+n*.28)*(h.length-1))))],l=n===0?c:-c,u=Math.max(a,Math.min(o,r+l*(42+Q(t*53.1+e*19.3+n*7.1)*64))),f=Math.min(982,i+52+Q(t*61.7+e*23.1+n*11.3)*86),p=[[r,i]];Mt(r,i,u,f,16,3,s,a,o,p);for(let e=0;e<p.length-1;e++){let t=e/(p.length-1),n=Math.max(.06,1-t*.94);d.push({x0:p[e][0],y0:p[e][1],x1:p[e+1][0],y1:p[e+1][1],width:1.35*n,alpha:.8*(.22+.78*n),isMain:!1})}if(n===0&&p.length>4){let[n,r]=p[3],i=Math.max(a,Math.min(o,n+c*(22+Q(t*89.1+e*31.3)*28))),l=Math.min(988,r+26+Q(t*97.3+e*37.1)*42),u=[[n,r]];Mt(n,r,i,l,8,2,s,a,o,u);for(let e=0;e<u.length-1;e++){let t=e/(u.length-1);d.push({x0:u[e][0],y0:u[e][1],x1:u[e+1][0],y1:u[e+1][1],width:Math.max(.45,.75*(1-t*.85)),alpha:.62*(1-t*.7),isMain:!1})}}}}Nt(r,d,6.2,4,`rgba(116, 74, 255, 0.16)`,`rgba(124, 84, 255, 0.50)`,26),Nt(r,d,3.4,2.2,`rgba(170, 128, 255, 0.34)`,`rgba(184, 146, 255, 0.76)`,14),Nt(r,d,1.85,1.2,`rgba(222, 198, 255, 0.68)`,`rgba(238, 224, 255, 0.90)`,6),Nt(r,d,.96,.7,`rgba(248, 244, 255, 0.94)`,`rgba(255, 255, 255, 0.85)`,2),Nt(r,d,.48,.45,`rgba(255, 255, 255, 1.0)`,`rgba(255, 255, 255, 0.0)`,0);let f=r.createRadialGradient(l,996,2,l,996,72);f.addColorStop(0,`rgba(255, 255, 255, 0.96)`),f.addColorStop(.24,`rgba(164, 252, 255, 0.72)`),f.addColorStop(.54,`rgba(156, 128, 255, 0.28)`),f.addColorStop(1,`rgba(120, 92, 255, 0.0)`),r.fillStyle=f,r.beginPath(),r.arc(l,996,72,0,Math.PI*2),r.fill(),r.restore()}return At(n,!1,!1,!0)}function Ft(){let e=kt(512,128);if(!e)return jt();let{canvas:t,ctx:n}=e;for(let e=0;e<2;e++){let t=e*64+32,r={v:41.7+e*59.3};n.save(),n.beginPath(),n.rect(0,e*64,512,64),n.clip();let i=[[14,t]],a=(t,n,i,o,s,c,l)=>{if(c<=0){l.push([i,o]);return}r.v+=1.91;let u=(Q(r.v*23.1+c*11.7)-.5)*2,d=(t+i)*.5,f=Math.max(e*64+8,Math.min(e*64+56,(n+o)*.5+u*s));a(t,n,d,f,s*.54,c-1,l),a(d,f,i,o,s*.54,c-1,l)};a(14,t,498,t,17,5,i);let o=[];for(let e=0;e<i.length-1;e++){let t=e/(i.length-1),n=Math.sin(t*Math.PI);o.push({x0:i[e][0],y0:i[e][1],x1:i[e+1][0],y1:i[e+1][1],width:1.5+n*2.2,alpha:.35+.65*Math.max(0,n)**.35,isMain:!0})}for(let t=0;t<5;t++){let[n,r]=i[Math.round((.18+t*.16)*(i.length-1))],s=(t+e)%2==0?-1:1,c=Math.min(496,n+36+Q(e*19+t*13)*32),l=Math.max(e*64+6,Math.min(e*64+58,r+s*(14+Q(e*29+t*7)*12))),u=[[n,r]];a(n,r,c,l,7,3,u);for(let e=0;e<u.length-1;e++){let t=e/(u.length-1);o.push({x0:u[e][0],y0:u[e][1],x1:u[e+1][0],y1:u[e+1][1],width:Math.max(.45,1.3*(1-t)),alpha:.84*(1-t*.85),isMain:!1})}}Nt(n,o,5.2,3,`rgba(130, 88, 255, 0.18)`,`rgba(134, 92, 255, 0.52)`,12),Nt(n,o,2.7,1.6,`rgba(196, 166, 255, 0.44)`,`rgba(216, 194, 255, 0.78)`,7),Nt(n,o,1.25,.8,`rgba(244, 238, 255, 0.90)`,`rgba(255, 255, 255, 0.65)`,3),Nt(n,o,.55,.45,`rgba(255, 255, 255, 1.0)`,`rgba(255, 255, 255, 0.0)`,0),n.restore()}return At(t,!1,!1,!0)}function It(){let e=kt(256,256);if(!e)return jt();let{canvas:t,ctx:n}=e;for(let e=0;e<4;e++){let t=e%2*128+64,r=Math.floor(e/2)*128+64;n.save(),n.beginPath(),n.rect(e%2*128,Math.floor(e/2)*128,128,128),n.clip();for(let i=0;i<32;i++){let a=Q(e*71.3+i*13.7)*Math.PI*2,o=Math.sqrt(Q(e*97.1+i*19.3))*24,s=t+Math.cos(a)*o,c=r+Math.sin(a)*o*.88,l=16+Q(e*43.9+i*29.1)*20,u=i>20,d=n.createRadialGradient(s,c,1,s,c,l);u?(d.addColorStop(0,`rgba(246, 254, 255, 0.24)`),d.addColorStop(.45,`rgba(182, 240, 248, 0.14)`),d.addColorStop(1,`rgba(130, 210, 232, 0.0)`)):(d.addColorStop(0,`rgba(218, 244, 252, 0.18)`),d.addColorStop(.5,`rgba(142, 212, 230, 0.10)`),d.addColorStop(1,`rgba(92, 174, 208, 0.0)`)),n.fillStyle=d,n.beginPath(),n.arc(s,c,l,0,Math.PI*2),n.fill()}for(let i=0;i<18;i++){let a=Q(e*113.7+i*31.1)*Math.PI*2,o=Q(e*127.3+i*17.9)*34,s=t+Math.cos(a)*o,c=r+Math.sin(a)*o,l=1.2+Q(e*149.1+i*7.3)*2.4,u=n.createRadialGradient(s,c,.2,s,c,l*2.2);u.addColorStop(0,`rgba(255, 255, 255, 0.42)`),u.addColorStop(1,`rgba(200, 248, 255, 0.0)`),n.fillStyle=u,n.beginPath(),n.arc(s,c,l*2.2,0,Math.PI*2),n.fill()}n.globalCompositeOperation=`destination-in`;let i=n.createRadialGradient(t,r,20.48,t,r,60.16);i.addColorStop(0,`rgba(255,255,255,1.0)`),i.addColorStop(.65,`rgba(255,255,255,0.78)`),i.addColorStop(1,`rgba(255,255,255,0.0)`),n.fillStyle=i,n.fillRect(e%2*128,Math.floor(e/2)*128,128,128),n.restore()}return At(t,!1,!1,!0)}function Lt(){let e=kt(512,256);if(!e)return jt();let{canvas:t,ctx:n}=e;for(let e=0;e<24;e++){let t=e/23*2-1,r=256+t*(82+Q(e*19.7)*78),i=196-(1-Math.abs(t)*.45)*68-Q(e*29.3)*44,a=34+Q(e*41.1)*34,o=n.createRadialGradient(r,i,3,r,i,a);o.addColorStop(0,e%3==0?`rgba(220, 232, 255, 0.22)`:`rgba(156, 240, 248, 0.20)`),o.addColorStop(.55,`rgba(98, 206, 228, 0.09)`),o.addColorStop(1,`rgba(54, 150, 194, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a,0,Math.PI*2),n.fill()}let r=[[-64,-152,108,38],[-46,-118,138,42],[-26,-78,158,46],[-8,-30,148,44],[8,30,152,44],[26,80,160,46],[46,120,136,42],[64,154,106,38]];for(let e=0;e<r.length;e++){let[t,i,a,o]=r[e],s=256+t,c=256+i;for(let e=0;e<=16;e++){let t=e/16,r=s+(c-s)*t**1.28,i=234-Math.sin(t*Math.PI*.54)*a,l=o*(1.08-t*.58)*(.8+.24*Math.sin(t*Math.PI)),u=n.createRadialGradient(r,i,2,r,i,l);t>.66?(u.addColorStop(0,`rgba(244, 255, 255, 0.34)`),u.addColorStop(.5,`rgba(128, 248, 250, 0.22)`),u.addColorStop(1,`rgba(42, 186, 214, 0.0)`)):(u.addColorStop(0,`rgba(156, 252, 252, 0.28)`),u.addColorStop(.52,`rgba(46, 218, 232, 0.20)`),u.addColorStop(.84,`rgba(18, 146, 188, 0.10)`),u.addColorStop(1,`rgba(12, 102, 152, 0.0)`)),n.fillStyle=u,n.beginPath(),n.arc(r,i,l,0,Math.PI*2),n.fill()}}let i=n.createRadialGradient(256,218,6,256,218,128);i.addColorStop(0,`rgba(255, 255, 255, 0.96)`),i.addColorStop(.24,`rgba(158, 255, 255, 0.78)`),i.addColorStop(.56,`rgba(46, 212, 230, 0.38)`),i.addColorStop(1,`rgba(20, 126, 174, 0.0)`),n.fillStyle=i,n.beginPath(),n.ellipse(256,220,134,48,0,0,Math.PI*2),n.fill();for(let e=0;e<34;e++){let t=(Q(e*13.7+1.1)-.5)*2,r=256+t*(46+Q(e*23.1)*96),i=208-(1-Math.abs(t)*.42)*(54+Q(e*37.9)*86),a=10+Q(e*47.3)*18,o=n.createRadialGradient(r,i,1,r,i,a);o.addColorStop(0,`rgba(248, 255, 255, 0.52)`),o.addColorStop(.45,`rgba(136, 250, 252, 0.30)`),o.addColorStop(1,`rgba(42, 186, 214, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a,0,Math.PI*2),n.fill()}for(let e=0;e<64;e++){let t=(Q(e*17.3+2.1)-.5)*2,r=256+t*(42+Q(e*29.7+4.3)*165),i=200-Q(e*43.1+7.9)*(172-Math.abs(t)*52),a=1.1+Q(e*61.3)*2.5,o=n.createRadialGradient(r,i,.2,r,i,a*2.3);o.addColorStop(0,`rgba(255, 255, 255, 0.94)`),o.addColorStop(.45,e%4==0?`rgba(196, 178, 255, 0.56)`:`rgba(108, 248, 252, 0.62)`),o.addColorStop(1,`rgba(84, 212, 236, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a*2.3,0,Math.PI*2),n.fill()}n.globalCompositeOperation=`destination-in`;let a=n.createLinearGradient(0,0,512,0);a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.08,`rgba(255,255,255,1)`),a.addColorStop(.92,`rgba(255,255,255,1)`),a.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=a,n.fillRect(0,0,512,256);let o=n.createLinearGradient(0,0,0,256);return o.addColorStop(0,`rgba(255,255,255,0)`),o.addColorStop(.12,`rgba(255,255,255,1)`),o.addColorStop(.9,`rgba(255,255,255,1)`),o.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=o,n.fillRect(0,0,512,256),At(t,!1,!1,!0)}function Rt(){let e=kt(256,256);if(!e)return jt();let{canvas:t,ctx:n}=e,r=n.createRadialGradient(128,128,4,128,128,120.32);r.addColorStop(0,`rgba(255, 255, 255, 1.00)`),r.addColorStop(.18,`rgba(248, 248, 248, 0.92)`),r.addColorStop(.36,`rgba(210, 210, 210, 0.56)`),r.addColorStop(.6,`rgba(150, 150, 150, 0.22)`),r.addColorStop(.82,`rgba(110, 110, 110, 0.06)`),r.addColorStop(1,`rgba(80, 80, 80, 0.00)`),n.fillStyle=r,n.fillRect(0,0,256,256);for(let e=0;e<16;e++){let t=e/16*Math.PI*2+Q(e*17.1)*.3,r=24+Q(e*29.3)*32,i=128+Math.cos(t)*r,a=128+Math.sin(t)*r,o=20+Q(e*41.7)*18,s=n.createRadialGradient(i,a,1,i,a,o);s.addColorStop(0,`rgba(225, 225, 225, 0.20)`),s.addColorStop(.55,`rgba(165, 165, 165, 0.08)`),s.addColorStop(1,`rgba(120, 120, 120, 0.00)`),n.fillStyle=s,n.beginPath(),n.arc(i,a,o,0,Math.PI*2),n.fill()}return At(t,!1,!1,!0)}function zt(){let e=kt(512,256);if(!e)return jt();let{canvas:t,ctx:n}=e,r=kt(512,256),i=kt(512,256),a=kt(512,256);if(!r||!i||!a)return jt();{let e=r.ctx;for(let t=0;t<68;t++){let n=t/67,r=66+n*392,i=76*Math.sin(Math.min(1,(n+.04)*4.4)*Math.PI*.5)*Math.max(.02,1-n*.94)**.72+8,a=Math.sin(n*9.2+t*.45)*(4+n*18),o=(.34-n*.22)*(.75+.25*Math.sin(n*Math.PI)),s=e.createRadialGradient(r,128+a,2,r,128+a,i);s.addColorStop(0,`rgba(255, 255, 255, ${Math.max(.04,o).toFixed(3)})`),s.addColorStop(.5,`rgba(255, 255, 255, ${(Math.max(.02,o)*.62).toFixed(3)})`),s.addColorStop(.84,`rgba(255, 255, 255, ${(Math.max(.01,o)*.2).toFixed(3)})`),s.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.fillStyle=s,e.beginPath(),e.arc(r,128+a,i,0,Math.PI*2),e.fill()}e.save(),e.lineCap=`round`;for(let t=-1;t<=1;t+=2){let n=e.createLinearGradient(34,128,468,128);n.addColorStop(0,`rgba(255, 255, 255, 0.82)`),n.addColorStop(.45,`rgba(255, 255, 255, 0.64)`),n.addColorStop(.82,`rgba(255, 255, 255, 0.26)`),n.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.strokeStyle=n,e.lineWidth=11,e.shadowColor=`rgba(255, 255, 255, 0.72)`,e.shadowBlur=14,e.beginPath();for(let n=0;n<=32;n++){let r=n/32,i=38+r*432,a=Math.sin(Math.min(1,r*3.8)*Math.PI*.5)*Math.max(0,1-r)**.74,o=128+t*(58*a+Math.sin(r*12+t)*11*r);n===0?e.moveTo(i,o):e.lineTo(i,o)}e.stroke()}e.restore(),e.lineCap=`round`;for(let t=0;t<12;t++){let n=t/11*2-1,r=98+Math.abs(n)*58,i=360+Q(t*31.7)*138,a=14+Math.abs(n)*24,o=2.2+Q(t*17.3)*1.6,s=Q(t*43.1)*Math.PI*2,c=e.createLinearGradient(r,128,i,128);c.addColorStop(0,`rgba(255, 255, 255, 0.74)`),c.addColorStop(.45,`rgba(255, 255, 255, 0.56)`),c.addColorStop(.84,`rgba(255, 255, 255, 0.24)`),c.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.save(),e.strokeStyle=c,e.lineWidth=7.5+(1-Math.abs(n))*11,e.shadowColor=`rgba(255, 255, 255, 0.55)`,e.shadowBlur=10,e.beginPath();for(let t=0;t<=26;t++){let c=t/26,l=r+(i-r)*c,u=128+(1-c*.42)*n*46+Math.sin(c*o*Math.PI+s)*a*(.2+.8*c);t===0?e.moveTo(l,u):e.lineTo(l,u)}e.stroke(),e.restore()}}{let e=i.ctx;e.lineCap=`round`,e.lineJoin=`round`;for(let t=0;t<2;t++){let n=t*Math.PI,r=[[15,.34,16],[7.5,.66,8],[3.4,.96,3]];for(let t=0;t<r.length;t++){let[i,a,o]=r[t];e.save(),e.shadowColor=`rgba(255, 255, 255, 0.88)`,e.shadowBlur=o;for(let t=0;t<46;t++){let r=t/46,o=(t+1)/46,s=72+r*296,c=72+o*296,l=Math.sin(Math.min(1,r*5.2)*Math.PI*.5)*Math.max(0,1-r)**.64,u=Math.sin(Math.min(1,o*5.2)*Math.PI*.5)*Math.max(0,1-o)**.64,d=128+Math.sin(r*2.55*Math.PI*2+n)*44*l,f=128+Math.sin(o*2.55*Math.PI*2+n)*44*u,p=.64+.36*Math.cos(r*2.55*Math.PI*2+n),m=Math.min(1,r*6.5+.25)*(1-r**2.2*.92);e.beginPath(),e.moveTo(s,d),e.lineTo(c,f),e.lineWidth=Math.max(1.2,i*(.42+.58*(1-r*.65))),e.strokeStyle=`rgba(255, 255, 255, 1.0)`,e.globalAlpha=a*p*m,e.stroke()}e.restore()}}}{let e=a.ctx,t=e.createRadialGradient(74,128,3,74,128,48);t.addColorStop(0,`rgba(255, 255, 255, 1.00)`),t.addColorStop(.32,`rgba(255, 255, 255, 0.92)`),t.addColorStop(.66,`rgba(255, 255, 255, 0.36)`),t.addColorStop(1,`rgba(255, 255, 255, 0.00)`),e.fillStyle=t,e.beginPath(),e.arc(74,128,48,0,Math.PI*2),e.fill();for(let t=0;t<42;t++){let n=128+Q(t*23.7+1.3)*364,r=(n-128)/364,i=128+(Q(t*37.9+5.1)-.5)*(104-r*44),a=1.4+Q(t*53.3)*2.8*(1-r*.42),o=e.createRadialGradient(n,i,.2,n,i,a*2.5);o.addColorStop(0,`rgba(255, 255, 255, 1.0)`),o.addColorStop(.45,`rgba(255, 255, 255, 0.54)`),o.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.fillStyle=o,e.beginPath(),e.arc(n,i,a*2.5,0,Math.PI*2),e.fill()}}let o=r.ctx.getImageData(0,0,512,256).data,s=i.ctx.getImageData(0,0,512,256).data,c=a.ctx.getImageData(0,0,512,256).data,l=n.createImageData(512,256),u=l.data;for(let e=0;e<256;e++){let t=e/255,n=Math.min(1,t/.1)*Math.min(1,(1-t)/.1);for(let t=0;t<512;t++){let r=t/511,i=Math.min(1,r/.05)*Math.min(1,(1-r)/.07)*n,a=(e*512+t)*4,l=Math.round(o[a+3]*i),d=Math.round(s[a+3]*i),f=Math.round(c[a+3]*i),p=Math.min(255,Math.max(l,Math.max(d,f)));u[a+0]=l,u[a+1]=d,u[a+2]=f,u[a+3]=p}}n.putImageData(l,0,0);let d=new k(t);return d.wrapS=T,d.wrapT=T,d.minFilter=w,d.magFilter=C,d.generateMipmaps=!0,d.needsUpdate=!0,d}function Bt(){let e=kt(512,512);if(!e)return jt();let{canvas:t,ctx:n}=e;n.fillStyle=`rgb(76, 76, 76)`,n.fillRect(0,0,512,512);for(let e=0;e<64;e++){let t=Q(e*19.3+2.1)*512,r=Q(e*37.7+5.3)*512,i=56+Q(e*53.1)*96,a=18+Q(e*71.9)*34,o=e%3==0?245:e%3==1?185:32,s=e%3==2?.24:.28;for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=t+e*512,u=r+c*512;n.save(),n.translate(l,u),n.scale(1,a/i);let d=n.createRadialGradient(0,0,2,0,0,i);d.addColorStop(0,`rgba(${o}, ${o}, ${o}, ${s})`),d.addColorStop(.55,`rgba(${o}, ${o}, ${o}, ${(s*.42).toFixed(3)})`),d.addColorStop(1,`rgba(${o}, ${o}, ${o}, 0.0)`),n.fillStyle=d,n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.fill(),n.restore()}}return At(t,!0,!0,!0)}function Vt(){let e=kt(64,64);if(!e)return jt();let{canvas:t,ctx:n}=e,r=n.createRadialGradient(32,32,1,32,32,29.44);return r.addColorStop(0,`rgba(255, 255, 255, 1.0)`),r.addColorStop(.32,`rgba(220, 252, 255, 0.85)`),r.addColorStop(.68,`rgba(130, 232, 255, 0.30)`),r.addColorStop(1,`rgba(110, 190, 255, 0.0)`),n.fillStyle=r,n.fillRect(0,0,64,64),At(t,!1,!1,!1)}function Ht(e){let t=Math.max(0,Math.min(1,e)),n=1-t**.62;return .42*(1-Math.max(0,1-t)**2.4)-1.85*n*n+Math.exp(-((t-.82)*(t-.82))/.018)*.16}function Ut(e=72,t=36){let n=e+1,r=n*(t+1),i=new Float32Array(r*3),a=new Float32Array(r*2),o=[],s=0,c=0;for(let n=0;n<=t;n++){let r=(n/t)**1.18,o=Ht(r);for(let t=0;t<=e;t++){let n=t/e,l=n*Math.PI*2;i[s++]=Math.cos(l)*r,i[s++]=o,i[s++]=-Math.sin(l)*r,a[c++]=n,a[c++]=r}}for(let r=0;r<t;r++)for(let t=0;t<e;t++){let e=r*n+t,i=e+1,a=(r+1)*n+t,s=a+1;o.push(e,a,i,i,a,s)}let l=new S;return l.setAttribute(`position`,new P(i,3)),l.setAttribute(`uv`,new P(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function Wt(e=7,t=1.48,n=18){let r=n+1,i=new Float32Array(r*2*3),a=new Float32Array(r*2*2),o=[],s=0,c=0;for(let o=0;o<r;o++){let r=o/n,l=1.35-r*e;i[s++]=l,i[s++]=-t,i[s++]=0,a[c++]=r,a[c++]=0,i[s++]=l,i[s++]=t,i[s++]=0,a[c++]=r,a[c++]=1}for(let e=0;e<n;e++){let t=e*2;o.push(t,t+2,t+1,t+1,t+2,t+3)}let l=new S;return l.setAttribute(`position`,new P(i,3)),l.setAttribute(`uv`,new P(a,2)),l.setIndex(o),l}function Gt(e,t,n,r,i,a,o,s,c=16){let l=c+1,u=new Float32Array(l*2*3),d=new Float32Array(l*2*2),f=[],p=0,m=0;for(let f=0;f<l;f++){let l=f/c,h=Math.sin(l*Math.PI),g=e+(r-e)*l,_=t+(i-t)*l+h*o,v=n+(a-n)*l,y=s*(.55+.55*h);u[p++]=g,u[p++]=_-y,u[p++]=v,d[m++]=l,d[m++]=0,u[p++]=g,u[p++]=_+y,u[p++]=v,d[m++]=l,d[m++]=1}for(let e=0;e<c;e++){let t=e*2;f.push(t,t+2,t+1,t+1,t+2,t+3)}let h=new S;return h.setAttribute(`position`,new P(u,3)),h.setAttribute(`uv`,new P(d,2)),h.setIndex(f),h}function Kt(e,t,n,r=16){let i=r+1,a=new Float32Array(i*2*3),o=new Float32Array(i*2*2),s=[],c=0,l=0;for(let s=0;s<i;s++){let i=s/r,u=1+i*e,d=.6+Math.sin(i*Math.PI*.92)*t+(1-i)*1.15,f=n*(.55+.65*Math.sin(i*Math.PI));a[c++]=u,a[c++]=Math.max(.36,d-f),a[c++]=0,o[l++]=i,o[l++]=0,a[c++]=u,a[c++]=d+f,a[c++]=0,o[l++]=i,o[l++]=1}for(let e=0;e<r;e++){let t=e*2;s.push(t,t+2,t+1,t+1,t+2,t+3)}let u=new S;return u.setAttribute(`position`,new P(a,3)),u.setAttribute(`uv`,new P(o,2)),u.setIndex(s),u}function qt(e,t,n,r){let i=[[.52,0],[.48,.24],[.36,.54],[.16,.8],[-.12,.96],[-.36,1],[-.5,.88],[-.32,.72],[-.26,.46],[-.38,.2],[-.5,0]],a=i.length,o=e+1,s=o*a,c=new Float32Array(s*3),l=new Float32Array(s*2),u=new Float32Array(s*3),d=t,f=Math.PI*2-t-d,p=0,m=0,h=0;for(let t=0;t<o;t++){let o=t/e,s=d+o*f,g=Math.cos(s),_=Math.sin(s),v=.28+.72*Math.min(1,Math.min(o,1-o)*14);for(let e=0;e<a;e++){let[t,a]=i[e],s=t*r,d=.34+a*n*v;c[p++]=g*(18+s),c[p++]=d,c[p++]=-_*(18+s),l[m++]=o,l[m++]=a,u[h++]=g,u[h++]=_,u[h++]=s}}let g=[];for(let t=0;t<e;t++)for(let e=0;e<a-1;e++){let n=t*a+e,r=n+1,i=(t+1)*a+e,o=i+1;g.push(n,i,r,r,i,o)}let _=new S;return _.setAttribute(`position`,new P(c,3)),_.setAttribute(`uv`,new P(l,2)),_.setAttribute(`aPolar`,new P(u,3)),_.setIndex(g),_.computeVertexNormals(),_}function Jt(e,t,n,r,i,a){let o=e+1,s=new Float32Array(o*2*3),c=new Float32Array(o*2*2),l=new Float32Array(o*2*3),u=t+.03,d=Math.PI*2-t-.03-u,f=0,p=0,m=0;for(let t=0;t<o;t++){let o=t/e,h=u+o*d,g=Math.cos(h),_=Math.sin(h),v=Math.sin(t*2.7+a)*.24+Math.cos(t*5.9+a*1.7)*.14,y=i+Math.sin(t*3.8+a*.9)*.2;for(let e=0;e<2;e++){let t=(e===0?-r:r)+v;s[f++]=g*(18+y),s[f++]=n+t,s[f++]=-_*(18+y),c[p++]=o,c[p++]=e,l[m++]=g,l[m++]=_,l[m++]=y}}let h=[];for(let t=0;t<e;t++){let e=t*2,n=e+1,r=e+2,i=e+3;h.push(e,r,n,n,r,i)}let g=new S;return g.setAttribute(`position`,new P(s,3)),g.setAttribute(`uv`,new P(c,2)),g.setAttribute(`aPolar`,new P(l,3)),g.setIndex(h),g}function Yt(e,t,n){let r=[[-.52,0],[-.44,.26],[-.26,.56],[-.02,.84],[.26,.98],[.52,1],[.62,.86],[.36,.68],[.28,.42],[.38,.18],[.5,0]],i=r.length,a=e+1,o=a*i,s=new Float32Array(o*3),c=new Float32Array(o*2),l=0,u=0;for(let o=0;o<a;o++){let a=o/e,d=a-.5,f=.42+.58*Math.min(1,Math.min(a,1-a)*10);for(let e=0;e<i;e++){let[i,o]=r[e];s[l++]=i*n,s[l++]=.34+o*t*f,s[l++]=d,c[u++]=a,c[u++]=o}}let d=[];for(let t=0;t<e;t++)for(let e=0;e<i-1;e++){let n=t*i+e,r=n+1,a=(t+1)*i+e,o=a+1;d.push(n,a,r,r,a,o)}let f=new S;return f.setAttribute(`position`,new P(s,3)),f.setAttribute(`uv`,new P(c,2)),f.setIndex(d),f.computeVertexNormals(),f}function Xt(e=14,t=10,n=1.28,r=2.45){let i=e+1,a=t+1,o=new Float32Array(i*a*3),s=new Float32Array(i*a*2),c=0,l=0;for(let u=0;u<a;u++){let a=u/t,d=Math.sin(a*Math.PI*.88),f=(1-a*.78)*(.72+.34*d)+(1-a)*(1-a)*.34,p=Math.sin(a*Math.PI*.95)*.42+a*a*.32,m=Math.cos(a*Math.PI*.75)*.16*a,h=.34+Math.sin(a*Math.PI*.56)*r;for(let t=0;t<i;t++){let r=t/e,i=r*Math.PI*2,u=1+.16*Math.sin(i*3+a*2.8)+.09*Math.cos(i*5-a*3.4),d=Math.max(.05,n*f*u);o[c++]=Math.cos(i)*d+p,o[c++]=h+Math.sin(i*2+a*3)*.09*a,o[c++]=Math.sin(i)*d*.86+m,s[l++]=r,s[l++]=a}}let u=[];for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*i+t,r=e+1,a=(n+1)*i+t,o=a+1;u.push(e,a,r,r,a,o)}let d=new S;return d.setAttribute(`position`,new P(o,3)),d.setAttribute(`uv`,new P(s,2)),d.setIndex(u),d.computeVertexNormals(),d}function Zt(e=1.85,t=.44,n=1){let r=new Float32Array(66),i=new Float32Array(44),a=0,o=0;for(let s=0;s<11;s++){let c=s/10,l=c*e*.82+Math.sin(c*3.14+n)*.18,u=.34+Math.sin(c*Math.PI*.78)*(e*.92)+c*.45,d=Math.cos(c*2.7+n*1.4)*.24*c,f=t*(1-c*.84)*(.65+.35*Math.sin(c*Math.PI));r[a++]=l,r[a++]=u-f*.45,r[a++]=d-f,r[a++]=l,r[a++]=u+f*.45,r[a++]=d+f,i[o++]=c,i[o++]=0,i[o++]=c,i[o++]=1}let s=[];for(let e=0;e<10;e++){let t=e*2;s.push(t,t+2,t+1,t+1,t+2,t+3)}let c=new S;return c.setAttribute(`position`,new P(r,3)),c.setAttribute(`uv`,new P(i,2)),c.setIndex(s),c}function Qt(e,t,n){let r=[[-.5,0],[-.38,.34],[-.16,.72],[.08,.96],[.28,1],[.44,.8],[.34,.48],[.42,.22],[.54,0]],i=r.length,a=e+1,o=a*i,s=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o*3),u=new Float32Array(o),d=0,f=0,p=0,m=0;for(let o=0;o<a;o++){let a=o/e,h=a*Math.PI*2,g=Math.cos(h),_=Math.sin(h);for(let e=0;e<i;e++){let[i,o]=r[e],v=i*n;s[d++]=g*(12+v),s[d++]=.34+o*t,s[d++]=-_*(12+v),c[f++]=a,c[f++]=o,l[p++]=g,l[p++]=_,l[p++]=v,u[m++]=h}}let h=[];for(let t=0;t<e;t++)for(let e=0;e<i-1;e++){let n=t*i+e,r=n+1,a=(t+1)*i+e,o=a+1;h.push(n,a,r,r,a,o)}let g=new S;return g.setAttribute(`position`,new P(s,3)),g.setAttribute(`uv`,new P(c,2)),g.setAttribute(`aPolar`,new P(l,3)),g.setAttribute(`aAngle`,new P(u,1)),g.setIndex(h),g.computeVertexNormals(),g}var $t=`
  float vHash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }
  vec2 vHash2(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }
  float vNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = vHash(i);
    float b = vHash(i + vec2(1.0, 0.0));
    float c = vHash(i + vec2(0.0, 1.0));
    float d = vHash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float vFbm(vec2 p) {
    float s = 0.0;
    s += 0.55 * vNoise(p);
    s += 0.30 * vNoise(p * 2.13 + vec2(3.7, -2.1));
    s += 0.15 * vNoise(p * 4.31 + vec2(-1.9, 5.4));
    return s;
  }
  /** Fast 3x3 Voronoi cellular seafoam web (returns 1.0 on lacy foam edges, 0.0 inside dark cells). */
  float vCellularFoam(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float f1 = 8.0;
    float f2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = vHash2(n + g);
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < f1) {
          f2 = f1;
          f1 = d;
        } else if (d < f2) {
          f2 = d;
        }
      }
    }
    float edge = sqrt(max(0.0, f2)) - sqrt(max(0.0, f1));
    return 1.0 - smoothstep(0.02, 0.24, edge);
  }
`;function en(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uStorm:{value:0},uFlash:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying float vWorldY;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldY = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uStorm;
      uniform float uFlash;
      varying vec2 vUv;
      varying float vWorldY;
      void main() {
        float dx = abs(vUv.x - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 1.0, dx);
        core = core * core;
        float vFade = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.68, 1.0, vUv.y));
        float hFade = smoothstep(0.35, 2.2, vWorldY) * (1.0 - smoothstep(16.5, 22.0, vWorldY));
        vec3 col = mix(vec3(0.68, 0.92, 1.00), vec3(0.96, 0.99, 1.00), clamp(core * 0.65 + uFlash * 0.50, 0.0, 1.0));
        float stormVis = smoothstep(0.18, 0.92, uStorm);
        float alpha = clamp(core * vFade * hFade * stormVis * (0.48 + uFlash * 0.24), 0.0, 0.72);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function tn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uStorm:{value:0},uFlash:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uStorm;
      uniform float uFlash;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float d = abs(r - 0.72);
        float ring = 1.0 - smoothstep(0.0, 0.22, d);
        float stormVis = smoothstep(0.22, 0.92, uStorm);
        float alpha = clamp(ring * stormVis * (0.20 + uFlash * 0.14), 0.0, 0.34);
        if (alpha < 0.02) discard;
        vec3 col = mix(vec3(0.55, 0.88, 1.00), vec3(0.94, 0.99, 1.00), uFlash * 0.6);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function nn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAtlas:{value:e},uFrame:{value:0},uAlpha:{value:0},uTime:{value:0},uFlipX:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 originW = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 toCamXZ = vec3(cameraPosition.x - originW.x, 0.0, cameraPosition.z - originW.z);
        float lenXZ = length(toCamXZ);
        vec3 fwd = lenXZ > 0.0001 ? toCamXZ / lenXZ : vec3(0.0, 0.0, 1.0);
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
        vec3 worldPos = originW + right * position.x + vec3(0.0, position.y, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform float uFrame;
      uniform float uAlpha;
      uniform float uTime;
      uniform float uFlipX;
      varying vec2 vUv;
      void main() {
        if (uAlpha < 0.01) discard;
        float localU = mix(vUv.x, 1.0 - vUv.x, step(0.5, uFlipX));
        // Subtle electric horizontal micro-shimmer along height (pinned strictly to 0 at impact!)
        float shimmer = sin(vUv.y * 46.0 - uTime * 72.0) * 0.0038 * smoothstep(0.0, 0.12, vUv.y);
        float clampedU = clamp(localU + shimmer, 0.002, 0.998);
        float atlasU = (floor(uFrame) + clampedU) * 0.25;
        vec4 tex = texture2D(uAtlas, vec2(atlasU, vUv.y));

        // Soft top-cloud fade & smooth impact base blend
        float edgeV = smoothstep(0.0, 0.025, vUv.y) * (1.0 - smoothstep(0.95, 1.0, vUv.y));
        float pulse = 0.92 + 0.08 * sin(uTime * 68.0 + vUv.y * 22.0);
        float alpha = clamp(tex.a * edgeV * uAlpha * pulse, 0.0, 0.99);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(tex.rgb, alpha);
      }
    `})}function rn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
      uniform float uProgress;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 originW = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 toCamXZ = vec3(cameraPosition.x - originW.x, 0.0, cameraPosition.z - originW.z);
        float lenXZ = length(toCamXZ);
        vec3 fwd = lenXZ > 0.0001 ? toCamXZ / lenXZ : vec3(0.0, 0.0, 1.0);
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));

        // Organic fluid burst expansion & upward splash arch
        float rise = sin(min(1.0, 0.22 + uProgress * 0.92) * 3.14159265);
        float sx = 0.62 + uProgress * 0.68;
        float sy = 0.48 + rise * 0.78;
        vec3 worldPos = originW + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uProgress;
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        if (uAlpha < 0.01) discard;
        vec4 tex = texture2D(uMap, vUv);
        // Smooth misty dissolve from upper tips downward as splash settles
        float dissolve = 1.0 - smoothstep(0.45, 1.0, uProgress) * smoothstep(0.25, 0.95, vUv.y);
        float alpha = clamp(tex.a * dissolve * uAlpha * 0.95, 0.0, 0.94);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(tex.rgb, alpha);
      }
    `})}function an(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uAlpha;
      varying vec2 vUv;
      ${$t}
      void main() {
        if (uAlpha < 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.96) discard;

        float n1 = vFbm(p * 4.2 + vec2(uTime * 0.85, -uTime * 0.72));
        float cell = vCellularFoam(p * 7.8 + vec2(n1 * 1.4 - uTime * 0.7, uTime * 0.6));
        float rWarp = r + (n1 - 0.5) * 0.07;

        // 2 concentric broken cellular seafoam splash rings (inner bright turquoise, outer lavender-violet!)
        float rInner = 0.20 + uProgress * 0.34;
        float rOuter = 0.42 + uProgress * 0.42;
        float dIn = (rWarp - rInner) / 0.075;
        float dOut = (rWarp - rOuter) / 0.068;
        float ringInner = exp(-(dIn * dIn)) * (0.48 + 0.68 * cell) * smoothstep(0.22, 0.78, n1 + 0.14);
        float ringOuter = exp(-(dOut * dOut)) * (0.44 + 0.62 * cell) * smoothstep(0.24, 0.80, n1 + 0.10);

        // Luminous water reflection beneath the strike & soft radial falloff
        float centerFlash = exp(-(rWarp * rWarp) / 0.048) * (1.0 - smoothstep(0.0, 0.72, uProgress));
        float waterReflect = (1.0 - smoothstep(0.08, 0.84, rWarp)) * smoothstep(0.26, 0.82, n1) * 0.38;
        float outerKill = 1.0 - smoothstep(0.76, 0.95, r);

        vec3 iceWhite  = vec3(0.96, 1.00, 1.00);
        vec3 glowTurq  = vec3(0.26, 0.95, 0.96);
        vec3 paleViol  = vec3(0.68, 0.52, 1.00);

        vec3 col = mix(glowTurq, paleViol, smoothstep(0.28, 0.68, r));
        col = mix(col, iceWhite, clamp(centerFlash * 0.96 + ringInner * cell * 0.72, 0.0, 0.98));

        float density = (centerFlash * 0.94 + ringInner * 0.96 + ringOuter * 0.84 + waterReflect) * outerKill;
        float alpha = clamp(density * uAlpha, 0.0, 0.94);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function on(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAtlas:{value:e},uTint:{value:new y(0xcaf6ff)},uAlpha:{value:.5},uCell:{value:0},uSpin:{value:0},uScale:{value:1}},vertexShader:`
      uniform float uSpin;
      uniform float uScale;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 centerW = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camUp    = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float cs = cos(uSpin);
        float sn = sin(uSpin);
        vec2 rot = vec2(position.x * cs - position.y * sn, position.x * sn + position.y * cs) * uScale;
        vec3 worldPos = centerW + camRight * rot.x + camUp * rot.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uTint;
      uniform float uAlpha;
      uniform float uCell;
      varying vec2 vUv;
      void main() {
        if (uAlpha < 0.01) discard;
        float cx = mod(floor(uCell), 2.0);
        float cy = floor(floor(uCell) * 0.5);
        vec2 atlasUv = (vec2(cx, cy) + vUv) * 0.5;
        vec4 tex = texture2D(uAtlas, atlasUv);
        float alpha = clamp(tex.a * uAlpha, 0.0, 0.85);
        if (alpha < 0.012) discard;
        gl_FragColor = vec4(tex.rgb * uTint, alpha);
      }
    `})}function sn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 centerW = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(vec3(instanceMatrix[0][0], instanceMatrix[0][1], instanceMatrix[0][2]));
        float sy = length(vec3(instanceMatrix[1][0], instanceMatrix[1][1], instanceMatrix[1][2]));
        vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camUp    = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 worldPos = centerW + camRight * (position.x * sx) + camUp * (position.y * sy);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        if (uAlpha < 0.01) discard;
        vec4 tex = texture2D(uMap, vUv);
        float alpha = clamp(tex.a * uAlpha, 0.0, 0.96);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(tex.rgb, alpha);
      }
    `})}function cn(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uTime:{value:0},uAlpha:{value:.9},uSeed:{value:0},uTint:{value:new y(t)}},vertexShader:`
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float mid = sin(uv.x * 3.14159265);
        pos.y += sin(uv.x * 24.0 + uTime * 34.0 + uSeed * 3.7) * 0.14 * mid;
        pos.z += cos(uv.x * 20.0 - uTime * 29.0 + uSeed * 2.9) * 0.14 * mid;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uTime;
      uniform float uAlpha;
      uniform float uSeed;
      uniform vec3 uTint;
      varying vec2 vUv;
      void main() {
        if (uAlpha < 0.01) discard;
        float row = step(0.5, fract(floor(uTime * 16.0 + uSeed) * 0.5));
        float flip = step(0.5, fract(floor(uTime * 11.0 + uSeed * 1.7) * 0.5));
        float u = mix(vUv.x, 1.0 - vUv.x, flip);
        float v = row * 0.5 + vUv.y * 0.5;
        vec4 tex = texture2D(uMap, vec2(u, v));
        float endFade = smoothstep(0.0, 0.05, vUv.x) * (1.0 - smoothstep(0.95, 1.0, vUv.x));
        float lum = max(tex.r, max(tex.g, tex.b));
        vec3 col = mix(uTint, vec3(0.99, 0.99, 1.00), smoothstep(0.42, 0.92, lum));
        float alpha = clamp(tex.a * endFade * uAlpha, 0.0, 0.98);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function ln(e,t,n,r){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uTime:{value:0},uOuterColor:{value:new y(t)},uMidColor:{value:new y(n)},uHotColor:{value:new y(r)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 centerW = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(vec3(modelMatrix[0][0], modelMatrix[0][1], modelMatrix[0][2]));
        vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camUp    = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 toCam    = normalize(cameraPosition - centerW);
        // Subtle 0.14m camera nudge prevents Z-clipping with the axial ribbon behind it
        vec3 worldPos = centerW + toCam * 0.14 + camRight * (position.x * sx) + camUp * (position.y * sx);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uTime;
      uniform vec3 uOuterColor;
      uniform vec3 uMidColor;
      uniform vec3 uHotColor;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        float lum = tex.r;
        float pulse = 0.92 + 0.08 * sin(uTime * 16.0);
        vec3 col = mix(uOuterColor, uMidColor, smoothstep(0.18, 0.68, lum));
        col = mix(col, uHotColor, smoothstep(0.68, 0.96, lum));
        float alpha = clamp(tex.a * pulse * 0.95, 0.0, 0.96);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function un(e,t,n,r,i,a,o=!1){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uBodyMap:{value:e},uNoiseMap:{value:t},uTime:{value:0},uDeepColor:{value:new y(n)},uMidColor:{value:new y(r)},uBrightColor:{value:new y(i)},uHotColor:{value:new y(a)},uVeilMode:{value:+!!o}},vertexShader:`
      uniform float uTime;
      uniform float uVeilMode;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        // Scale aware local-to-world along the comet's flight velocity axis (+X)
        vec3 originW = (modelMatrix * vec4(position.x, 0.0, 0.0, 1.0)).xyz;
        vec3 axisVec = (modelMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
        float scaleS = max(0.05, length(axisVec));
        vec3 worldAxis = axisVec / scaleS;

        vec3 toCam = cameraPosition - originW;
        vec3 sideVec = cross(worldAxis, toCam);
        float sideLen = length(sideVec);
        sideVec = sideLen > 0.0001 ? sideVec / sideLen : vec3(0.0, 0.0, 1.0);

        // Gentle living flame/plasma flutter pinned to 0 at front head (uv.x=0) and rippling down tail!
        float flutterPhase = uv.x * 8.5 - uTime * (11.0 + uVeilMode * 3.5);
        float flutter = sin(flutterPhase) * 0.22 * uv.x * scaleS;
        float veilRoll = uVeilMode * 0.16 * scaleS;
        float widthScale = mix(1.0, 1.18, uVeilMode);
        vec3 worldPos = originW + sideVec * (position.y * scaleS * widthScale + flutter) + vec3(0.0, cos(flutterPhase * 0.85) * 0.10 * uv.x * scaleS - veilRoll, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uBodyMap;
      uniform sampler2D uNoiseMap;
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uMidColor;
      uniform vec3 uBrightColor;
      uniform vec3 uHotColor;
      uniform float uVeilMode;
      varying vec2 vUv;
      ${$t}
      void main() {
        // Scrolling seamless painterly plasma-wisp noise to animate flowing fire/energy tongues
        float scrollSpeed = mix(1.35, 1.85, uVeilMode);
        vec2 nUvA = vec2(vUv.x * 1.45 - uTime * scrollSpeed, vUv.y * 1.35 + sin(vUv.x * 5.0 - uTime * 4.0) * 0.08);
        vec2 nUvB = vec2(vUv.x * 2.60 - uTime * (scrollSpeed * 1.55), vUv.y * 2.10 + 0.37);
        float nA = texture2D(uNoiseMap, nUvA).r;
        float nB = texture2D(uNoiseMap, nUvB).r;

        // Subtle fluid tail flutter ONLY past the helix head (keeps silky double-helix crisp and legible!)
        float warpAmt = smoothstep(0.32, 0.94, vUv.x) * 0.075;
        vec2 bodyUv = vec2(
          clamp(vUv.x + (nA - 0.5) * warpAmt * 0.45, 0.002, 0.998),
          clamp(vUv.y + (nB - 0.5) * warpAmt, 0.002, 0.998)
        );
        // Semantic channels: r = flame envelope & licking tail, g = silky double-helix, b = nose pearl & embers
        vec4 ch = texture2D(uBodyMap, bodyUv);
        float flameBody = ch.r;
        float helixGlow = ch.g;
        float coreSparks = ch.b;

        // Organic flickering alpha erosion along outer wispy tail tongues (preserves crisp flame body!)
        float tailErode = mix(1.0, smoothstep(0.12, 0.78, nA * 0.58 + nB * 0.52 + (1.0 - vUv.x) * 0.55), smoothstep(0.28, 0.92, vUv.x));
        float bodyMask = flameBody * tailErode;

        // Travelling luminous energy current flowing down the silky intertwined 2A helix filaments!
        float helixWave = 0.80 + 0.20 * sin(vUv.x * 22.0 - uTime * 15.0);
        float helixAmt = clamp(helixGlow * (0.94 + 0.22 * nB) * helixWave, 0.0, 1.0);

        // Extra animated micro-spark flecks dancing off the tail
        float spField = vNoise(vec2(vUv.x * 26.0 - uTime * 11.5, vUv.y * 16.0 + nA * 3.2));
        float across = abs(vUv.y - 0.5) * 2.0;
        float dynSparks = smoothstep(0.84, 0.95, spField) * smoothstep(0.18, 0.52, vUv.x) * (1.0 - smoothstep(0.68, 1.0, vUv.x)) * (1.0 - smoothstep(0.15, 0.88, across));
        float hotMask = clamp(coreSparks + dynSparks * 0.92, 0.0, 1.0);

        // Rich saturated elemental color layering (2A concept-art contrast: translucent body + blazing silky helix!)
        vec3 col = mix(uDeepColor, uMidColor, smoothstep(0.10, 0.68, bodyMask + nB * 0.24));
        col = mix(col, uBrightColor, clamp(smoothstep(0.55, 0.96, bodyMask) * 0.62 + helixAmt * 0.95, 0.0, 1.0));
        col = mix(col, uHotColor, clamp(smoothstep(0.45, 0.94, helixAmt) * 0.85 + hotMask * 0.98, 0.0, 1.0));

        float veilGain = mix(1.0, 0.42, uVeilMode);
        float alpha = clamp((bodyMask * 0.82 + helixAmt * 0.96 + hotMask * 0.96) * veilGain, 0.0, 0.97);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function dn(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColor:{value:new y(e)},uHighlight:{value:new y(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uHighlight;
      varying vec2 vUv;
      ${$t}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.95) discard;
        float n1 = vFbm(vec2(p.x * 4.8 + uTime * 2.2, p.y * 6.8 - uTime * 1.4));
        float n2 = vFbm(vec2(p.x * 9.0 - uTime * 2.8, p.y * 11.0 + uTime * 1.8));
        float waveChop = smoothstep(0.26, 0.84, n1 * 0.65 + n2 * 0.35);
        float soft = 1.0 - smoothstep(0.06, 0.86, r + (n1 - 0.5) * 0.22);
        float outerKill = 1.0 - smoothstep(0.70, 0.94, r);
        vec3 col = mix(uColor, uHighlight, clamp(waveChop * 0.72 + soft * 0.36, 0.0, 1.0));
        float alpha = clamp(soft * soft * (0.42 + 0.58 * waveChop) * outerKill * 0.74, 0.0, 0.72);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function fn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uOrbitDir:{value:1},uAlpha:{value:0},uGateHalf:{value:Ot}},vertexShader:`
      uniform float uTime;
      uniform float uOrbitDir;
      uniform float uGateHalf;
      varying vec3 vLocalPos;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying float vRadial;
      varying float vGateClear;

      float wrapAng(float a) {
        return atan(sin(a), cos(a));
      }

      void main() {
        vec3 pos = position;
        float r = uv.y;
        float theta = uv.x * 6.2831853;
        vRadial = r;

        // Smoothly flatten & dissolve outer vortex walls across the 65 deg Escape Gate (centered at theta=0)
        float dGate = abs(wrapAng(theta));
        float inGate = 1.0 - smoothstep(uGateHalf - 0.16, uGateHalf + 0.12, dGate);
        float outerZone = smoothstep(0.46, 0.78, r);
        float gateClear = inGate * outerZone;
        vGateClear = gateClear;

        // Gentle natural rotating ocean-swell vertex displacement on funnel walls (zero uniform pipes!)
        float logSpiral = theta + uOrbitDir * 3.6 * log(r + 0.14) - uOrbitDir * uTime * 2.2;
        float wallEnv = smoothstep(0.16, 0.44, r) * (1.0 - smoothstep(0.84, 1.0, r));
        float swell = (sin(logSpiral * 3.0) * 0.10 + cos(logSpiral * 5.0 + r * 6.0) * 0.06) * wallEnv;
        pos.y = mix(pos.y + swell, 0.36, gateClear * 0.96);

        vLocalPos = pos;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOrbitDir;
      uniform float uAlpha;
      varying vec3 vLocalPos;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying float vRadial;
      varying float vGateClear;
      ${$t}
      void main() {
        if (vGateClear > 0.88) discard;
        float r = clamp(vRadial, 0.001, 1.0);
        float theta = atan(-vLocalPos.z, vLocalPos.x);

        // Seamless logarithmic spiral polar coordinates!
        float logR = log(r + 0.14);
        float spiralAngle = theta + uOrbitDir * 3.6 * logR - uOrbitDir * uTime * 2.4;

        // Seamless Cartesian swirl coordinates (zero theta seam at +/- PI!)
        float cSw = cos(spiralAngle);
        float sSw = sin(spiralAngle);
        vec2 swirlP = vec2(cSw, sSw) * (1.4 + r * 3.2);

        // Multi-octave domain-warped FBM & Voronoi cellular seafoam
        float warpA = vFbm(swirlP * 1.15 + vec2(uTime * 0.35, -uTime * 0.28));
        float warpB = vFbm(swirlP * 2.45 + vec2(warpA * 2.1 - uTime * 0.55, -warpA * 1.8));
        float cellCoarse = vCellularFoam(swirlP * 2.35 + vec2(warpA * 1.5, warpB * 1.3));
        float cellFine   = vCellularFoam(swirlP * 4.85 + vec2(-warpB * 1.8, warpA * 1.6));

        // Irregular broken organic spiral seafoam ribbons (varying wildly in width & frothiness!)
        float spiralBandA = 0.5 + 0.5 * sin(spiralAngle * 3.0 + (warpA - 0.5) * 3.1);
        float spiralBandB = 0.5 + 0.5 * sin(spiralAngle * 5.0 - uOrbitDir * r * 5.5 + (warpB - 0.5) * 2.8);
        float frothyStreakA = smoothstep(0.56, 0.94, spiralBandA) * smoothstep(0.24, 0.82, warpB + cellCoarse * 0.42);
        float frothyStreakB = smoothstep(0.64, 0.96, spiralBandB) * smoothstep(0.32, 0.86, warpA * 0.55 + cellFine * 0.62);
        float bubbleWeb = (cellCoarse * 0.58 + cellFine * 0.42) * smoothstep(0.36, 0.82, warpA) * smoothstep(0.22, 0.78, r);

        // Subtle directional ocean shading + Fresnel specular glint on plunging walls
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(vec3(0.32, 0.88, 0.34));
        float ndotl = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
        float fresnel = 1.0 - clamp(abs(dot(N, V)), 0.0, 1.0);
        float f2 = fresnel * fresnel;

        // Sea of Thieves / Wind Waker Abyssal Storm Ocean Palette
        vec3 inkAbyss   = vec3(0.008, 0.018, 0.048); // Glossy ink-black vortex center
        vec3 deepSapph  = vec3(0.024, 0.094, 0.173); // #06182c
        vec3 stormTeal  = vec3(0.043, 0.224, 0.329); // #0b3954
        vec3 brightTeal = vec3(0.094, 0.435, 0.549); // #186f8c
        vec3 abyssCaust = vec3(0.14, 0.86, 0.94);    // Deep turquoise vortex caustics
        vec3 seafoamCol = vec3(0.84, 0.97, 1.00);    // Frothy painterly cyan-white seafoam

        // Smooth depth gradient from dark ink abyssal eye -> deep sapphire -> storm teal
        float wallGrad = smoothstep(0.14, 0.76, r + (warpA - 0.5) * 0.14);
        vec3 waterCol = mix(inkAbyss, deepSapph, smoothstep(0.08, 0.30, r));
        waterCol = mix(waterCol, stormTeal, clamp(wallGrad * (0.62 + 0.38 * ndotl), 0.0, 1.0));
        waterCol = mix(waterCol, brightTeal, clamp((spiralBandA * 0.46 + warpB * 0.42 + f2 * 0.32) * smoothstep(0.24, 0.82, r), 0.0, 0.92));

        // Subtle glowing turquoise deep-water caustics spiraling down into the dark abyssal throat!
        float causticRing = smoothstep(0.08, 0.22, r) * (1.0 - smoothstep(0.28, 0.50, r));
        float causticWeb = cellFine * smoothstep(0.38, 0.88, spiralBandA) * causticRing;
        waterCol = mix(waterCol, abyssCaust, clamp(causticWeb * 0.72, 0.0, 0.74));

        // Layer irregular broken cellular seafoam webs & frothy streaks across mid/upper funnel walls
        float midWallMask = smoothstep(0.17, 0.34, r) * (1.0 - smoothstep(0.82, 0.98, r));
        float laceHole = 0.52 + 0.48 * smoothstep(0.22, 0.78, cellCoarse * 0.65 + warpB * 0.45);
        float foamDensity = clamp(((frothyStreakA * 0.78 + frothyStreakB * 0.68) * laceHole + bubbleWeb * 0.72) * midWallMask, 0.0, 1.0);
        // Keep the very throat ink-black & ominous!
        float eyeDarken = mix(0.28, 1.0, smoothstep(0.06, 0.26, r));
        vec3 col = mix(waterCol, seafoamCol, clamp(foamDensity * 0.88, 0.0, 0.92)) * eyeDarken;
        // Restore delicate deep turquoise glow glint inside the rim of the abyssal eye
        col += abyssCaust * causticWeb * 0.30;

        // Soft organic feathered outer rim blending seamlessly into surrounding midnight storm ocean!
        float outerFeather = 1.0 - smoothstep(0.76, 0.99, r + (warpA - 0.5) * 0.14);
        float gateFade = 1.0 - smoothstep(0.22, 0.84, vGateClear);
        float baseOpacity = mix(0.96, 0.86, smoothstep(0.25, 0.82, r));
        float alpha = clamp((baseOpacity + foamDensity * 0.12) * outerFeather * gateFade * uAlpha, 0.0, 0.96);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function pn(){return new l({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:23.5},uHeightScale:{value:1},uAlpha:{value:0},uTighten:{value:0}},vertexShader:`
      attribute vec3 aPolar;
      uniform float uTime;
      uniform float uRadius;
      uniform float uHeightScale;
      varying vec2 vUv;
      varying float vArcMeters;
      varying float vCrest;
      void main() {
        vUv = uv;
        float arcM = uv.x * uRadius * 5.148;
        vArcMeters = arcM;
        float waveUndulate = sin(arcM * 0.72 - uTime * 5.4) * 0.34
          + cos(arcM * 1.55 + uTime * 4.3) * 0.20
          + sin(arcM * 3.10 - uTime * 7.8) * 0.10;
        float crestLift = smoothstep(0.28, 1.0, uv.y) * waveUndulate;
        vCrest = uv.y;
        float r = max(4.0, uRadius + aPolar.z + (sin(arcM * 0.62 - uTime * 4.2) * 0.22 + cos(arcM * 1.8 + uTime * 5.1) * 0.10) * uv.y);
        float y = 0.34 + (position.y - 0.34) * uHeightScale + crestLift * uHeightScale;
        vec3 wp = vec3(aPolar.x * r, y, -aPolar.y * r);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform float uTighten;
      varying vec2 vUv;
      varying float vArcMeters;
      varying float vCrest;
      ${$t}
      void main() {
        vec2 flowUv = vec2(vArcMeters * 0.26 - uTime * 1.45, vUv.y * 3.2 - uTime * 1.15);
        float n = vFbm(flowUv);
        float n2 = vFbm(vec2(vArcMeters * 0.78 + uTime * 2.4, vUv.y * 5.6 - uTime * 1.9));
        float cell = vCellularFoam(vec2(vArcMeters * 0.65 - uTime * 1.2, vUv.y * 4.2 + n * 1.1));
        float ridge = 1.0 - abs(vNoise(vec2(vArcMeters * 1.15 - uTime * 4.2, vUv.y * 4.4 + n * 2.4)) * 2.0 - 1.0);
        float bolt = ridge * ridge * ridge * ridge;

        // Stormy Sea of Thieves midnight-indigo -> translucent storm-teal palette harmonized with 3A funnel!
        vec3 baseWater = vec3(0.018, 0.068, 0.165);
        vec3 midTeal   = vec3(0.052, 0.34, 0.52);
        vec3 subAqua   = vec3(0.11, 0.64, 0.78);
        vec3 hotArc    = mix(vec3(0.72, 0.58, 1.00), vec3(1.00, 0.46, 0.36), uTighten * 0.45);
        vec3 foamWhite = vec3(0.88, 0.98, 1.00);
        vec3 iceSpark  = vec3(0.96, 0.98, 1.00);

        float waterShade = smoothstep(0.08, 0.78, vCrest + (n - 0.5) * 0.38);
        vec3 col = mix(baseWater, midTeal, waterShade);
        col = mix(col, subAqua, clamp(smoothstep(0.38, 0.86, vCrest) * (0.45 + 0.55 * n2), 0.0, 0.78));
        float boltMask = smoothstep(0.34, 0.88, bolt) * smoothstep(0.14, 0.90, vCrest);
        col = mix(col, hotArc, clamp(boltMask * 0.82, 0.0, 0.90));
        col = mix(col, iceSpark, clamp(smoothstep(0.66, 0.95, bolt) * 0.88, 0.0, 0.94));

        // Lacy cellular seafoam crest & frothy wave foot
        float foamErode = vCrest + (n - 0.48) * 0.34 + (n2 - 0.5) * 0.18;
        float topFoam = smoothstep(0.72, 0.94, foamErode) * (0.58 + 0.42 * cell);
        float sprayFlecks = cell * smoothstep(0.42, 0.88, vCrest) * 0.48;
        float baseFoam = (1.0 - smoothstep(0.0, 0.24, vCrest + (n - 0.5) * 0.14)) * smoothstep(0.28, 0.76, n + cell * 0.35);
        col = mix(col, foamWhite, clamp(topFoam * 0.92 + sprayFlecks + baseFoam * 0.58, 0.0, 0.96));

        float endFade = smoothstep(0.0, 0.025, vUv.x) * (1.0 - smoothstep(0.975, 1.0, vUv.x));
        float alpha = clamp((0.88 + topFoam * 0.10) * endFade * uAlpha, 0.0, 0.96);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function mn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:23.5},uAlpha:{value:0},uHeightScale:{value:1}},vertexShader:`
      attribute vec3 aPolar;
      uniform float uTime;
      uniform float uRadius;
      uniform float uHeightScale;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        float jitter = sin(uv.x * 84.0 - uTime * 24.0) * 0.18 + cos(uv.x * 131.0 + uTime * 19.0) * 0.10;
        float r = max(4.0, uRadius + aPolar.z + jitter * 0.22);
        float y = 0.34 + (position.y - 0.34) * uHeightScale + jitter * 0.36;
        vec3 wp = vec3(aPolar.x * r, y, -aPolar.y * r);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        float dy = abs(vUv.y - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 0.26, dy);
        float glowRaw = 1.0 - smoothstep(0.12, 0.96, dy);
        float glow = glowRaw * glowRaw;
        float pulse = 0.58 + 0.42 * sin(vUv.x * 38.0 - uTime * 18.0);
        float endFade = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
        vec3 col = mix(vec3(0.64, 0.48, 1.00), vec3(0.98, 0.99, 1.00), clamp(core * 0.95 + pulse * 0.15, 0.0, 1.0));
        float alpha = clamp((glow * 0.66 + core * 0.68) * (0.65 + 0.35 * pulse) * endFade * uAlpha, 0.0, 0.94);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function hn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${$t}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;

        vec2 flowA = vec2(vUv.x * 2.6 - uTime * 1.10, vUv.y * 3.4);
        float n1 = vFbm(flowA);
        float n2 = vFbm(vec2(vUv.x * 5.2 - uTime * 1.85 + (n1 - 0.5) * 0.95, vUv.y * 5.8 + (n1 - 0.5) * 0.85));

        vec2 ep = vec2(p.x * 1.04, p.y * 1.06);
        float rDist = length(ep) + (n1 - 0.5) * 0.22 + (n2 - 0.5) * 0.10;
        float softEllipse = 1.0 - smoothstep(0.36, 0.84, rDist);
        float uvSafety = smoothstep(0.03, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 0.97, vUv.x))
                       * smoothstep(0.03, 0.16, vUv.y) * (1.0 - smoothstep(0.84, 0.97, vUv.y));
        float mask = softEllipse * uvSafety;
        if (mask < 0.015) discard;

        float sway = sin(vUv.x * 6.4 - uTime * 2.4 + n1 * 2.5) * 0.14;
        float streamBands = 0.5 + 0.5 * sin((vUv.y + sway) * 15.0 + n1 * 3.0);
        float streamWisp = smoothstep(0.46, 0.90, streamBands) * smoothstep(0.22, 0.78, n2);
        float wakeFlow = 0.5 + 0.5 * sin(vUv.x * 8.5 - uTime * 3.2 + n1 * 4.0);
        float foamRibbons = streamWisp * (0.55 + 0.45 * smoothstep(0.28, 0.86, wakeFlow));
        float sparkle = smoothstep(0.68, 0.92, n2) * smoothstep(0.38, 0.88, wakeFlow);

        vec3 lagoonTeal = vec3(0.05, 0.58, 0.66);
        vec3 aquaCalm   = vec3(0.18, 0.92, 0.84);
        vec3 foamMint   = vec3(0.88, 1.00, 0.96);

        vec3 col = mix(lagoonTeal, aquaCalm, clamp(0.45 + n1 * 0.42 + foamRibbons * 0.36, 0.0, 1.0));
        col = mix(col, foamMint, clamp(foamRibbons * 0.78 + sparkle * 0.90, 0.0, 0.98));

        float alpha = clamp((0.36 + foamRibbons * 0.56 + sparkle * 0.34) * mask * uAlpha, 0.0, 0.80);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function gn(e,t){return new l({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.94},uTintDeep:{value:new y(e)},uTintAqua:{value:new y(t)}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 5.2 + uv.x * 6.283 + uv.y * 3.4) * 0.10 * uv.y;
        pos.x += sway;
        pos.y += cos(uTime * 4.4 + uv.x * 6.283) * 0.08 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform vec3 uTintDeep;
      uniform vec3 uTintAqua;
      varying vec2 vUv;
      ${$t}
      void main() {
        float n1 = vFbm(vec2(vUv.x * 4.2 - uTime * 0.85, vUv.y * 3.6 - uTime * 1.35));
        float n2 = vFbm(vec2(vUv.x * 8.4 + uTime * 1.4, vUv.y * 6.8 - uTime * 2.1));
        vec3 foamWhite = vec3(0.92, 0.99, 1.00);
        vec3 col = mix(uTintDeep, uTintAqua, smoothstep(0.08, 0.72, vUv.y + (n1 - 0.5) * 0.36));
        float lacyFoam = smoothstep(0.46, 0.86, vUv.y + (n1 - 0.45) * 0.38 + (n2 - 0.5) * 0.22);
        float baseChurn = (1.0 - smoothstep(0.0, 0.26, vUv.y)) * smoothstep(0.32, 0.78, n2);
        col = mix(col, foamWhite, clamp(lacyFoam * 0.92 + baseChurn * 0.55, 0.0, 0.96));
        float tipFeather = 1.0 - smoothstep(0.86, 1.0, vUv.y + (n2 - 0.5) * 0.16);
        float alpha = clamp((0.84 + lacyFoam * 0.12) * tipFeather * uAlpha, 0.0, 0.94);
        if (alpha < 0.025) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function _n(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.82}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        pos.y += sin(uTime * 6.0 - uv.x * 5.0) * 0.12 * uv.x;
        pos.z += cos(uTime * 5.2 - uv.x * 4.2) * 0.10 * uv.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${$t}
      void main() {
        float across = abs(vUv.y - 0.5) * 2.0;
        float n = vFbm(vec2(vUv.x * 5.5 - uTime * 2.8, vUv.y * 3.0));
        float core = (1.0 - smoothstep(0.0, 0.92, across + (n - 0.5) * 0.35));
        float along = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.45, 1.0, vUv.x));
        float droplets = smoothstep(0.42, 0.88, n);
        vec3 col = mix(vec3(0.46, 0.94, 0.92), vec3(0.95, 1.00, 1.00), clamp(droplets * 0.78 + core * 0.32, 0.0, 1.0));
        float alpha = clamp(core * along * (0.45 + 0.55 * droplets) * uAlpha, 0.0, 0.82);
        if (alpha < 0.025) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function vn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.75}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${$t}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.94) discard;
        float ang = atan(-p.y, p.x);
        float n1 = vFbm(p * 3.4 + vec2(uTime * 0.8, -uTime * 0.7));
        float n2 = vFbm(vec2(cos(ang) * 2.2 - uTime * 1.1, sin(ang) * 2.2 + uTime * 0.9) + p * 4.5);
        float rWarp = r + (n1 - 0.5) * 0.28 + (n2 - 0.5) * 0.14;
        float poolMask = 1.0 - smoothstep(0.24, 0.80, rWarp);
        float lacyFoam = smoothstep(0.36, 0.84, n2) * (1.0 - smoothstep(0.18, 0.84, rWarp));
        float outerKill = 1.0 - smoothstep(0.72, 0.92, r);
        vec3 col = mix(vec3(0.22, 0.84, 0.86), vec3(0.92, 0.99, 1.00), clamp(lacyFoam * 0.85 + poolMask * 0.35, 0.0, 1.0));
        float alpha = clamp((poolMask * 0.42 + lacyFoam * 0.55) * outerKill * uAlpha, 0.0, 0.72);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function yn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uSpin:{value:0},uArms:{value:2},uAlpha:{value:0},uMode:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSpin;
      uniform float uArms;
      uniform float uAlpha;
      uniform float uMode;
      varying vec2 vUv;
      ${$t}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.96 || r < 0.10) discard;
        float ang = atan(-p.y, p.x);

        vec2 rotP = vec2(
          p.x * cos(uSpin * 0.45) - p.y * sin(uSpin * 0.45),
          p.x * sin(uSpin * 0.45) + p.y * cos(uSpin * 0.45)
        );
        float n1 = vFbm(rotP * 3.4 + vec2(uTime * 0.65, -uTime * 0.55));
        float n2 = vFbm(rotP * 6.8 - vec2(uTime * 1.4, uTime * 1.1));

        float armPhaseA = (ang - uSpin) * uArms - r * 5.2 + (n1 - 0.5) * 1.75;
        float armPhaseB = (ang + uSpin * 0.85) * uArms + r * 4.4 + (n2 - 0.5) * 1.50;
        float armA = smoothstep(0.42, 0.94, 0.5 + 0.5 * cos(armPhaseA)) * smoothstep(0.28, 0.82, n1);
        float armB = smoothstep(0.48, 0.95, 0.5 + 0.5 * cos(armPhaseB)) * smoothstep(0.32, 0.84, n2);
        float foamArms = max(armA, armB * 0.82);

        float ridge = 1.0 - abs(vNoise(vec2(armPhaseA * 1.25, r * 8.5 - uTime * 4.6)) * 2.0 - 1.0);
        float arcVein = ridge * ridge * ridge * ridge;

        float rWarp = r + (n1 - 0.5) * 0.18 + (n2 - 0.5) * 0.08;
        float innerFade = smoothstep(0.14, 0.34, rWarp);
        float outerFade = 1.0 - smoothstep(0.46, 0.86, rWarp);
        float outerKill = 1.0 - smoothstep(0.78, 0.95, r);
        float mask = innerFade * outerFade * outerKill;
        if (mask < 0.015) discard;

        vec3 deepIndigo = mix(vec3(0.02, 0.07, 0.22), vec3(0.10, 0.04, 0.26), uMode);
        vec3 spiralFoam = mix(vec3(0.10, 0.82, 0.98), vec3(0.96, 0.44, 0.48), smoothstep(0.38, 0.84, armB) * 0.55);
        vec3 ringFoam   = mix(vec3(0.58, 0.26, 0.98), vec3(1.00, 0.80, 0.34), smoothstep(0.32, 0.84, armA) * 0.65);
        vec3 foamTint   = mix(spiralFoam, ringFoam, uMode);
        vec3 sparkWhite = vec3(0.92, 0.99, 1.00);

        vec3 col = mix(deepIndigo, foamTint, clamp(foamArms * 0.92 + n1 * 0.25, 0.0, 1.0));
        col = mix(col, sparkWhite, clamp(arcVein * 0.90 + smoothstep(0.68, 0.94, foamArms) * 0.45, 0.0, 0.96));

        float alpha = clamp((0.34 * n1 + foamArms * 0.64 + arcVein * 0.52) * mask * uAlpha, 0.0, 0.82);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function bn(){return new l({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uSegLength:{value:10},uAlpha:{value:0},uPreview:{value:0}},vertexShader:`
      uniform float uTime;
      uniform float uSegLength;
      uniform float uPreview;
      varying vec2 vUv;
      varying float vWorldU;
      void main() {
        vUv = uv;
        float wu = uv.x * uSegLength;
        vWorldU = wu;
        float surge = sin(wu * 0.95 - uTime * 6.5) * 0.38
          + cos(wu * 2.05 + uTime * 5.2) * 0.22
          + sin(wu * 3.80 - uTime * 8.4) * 0.12;
        vec3 pos = position;
        pos.y += smoothstep(0.28, 1.0, uv.y) * surge * (1.0 - uPreview * 0.65);
        pos.x += sin(wu * 1.15 + uTime * 5.0) * 0.22 * uv.y * (1.0 - uPreview * 0.65);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform float uPreview;
      varying vec2 vUv;
      varying float vWorldU;
      ${$t}
      void main() {
        float n = vFbm(vec2(vWorldU * 0.32 - uTime * 1.25, vUv.y * 3.0 - uTime * 1.65));
        float n2 = vFbm(vec2(vWorldU * 0.88 + uTime * 2.6, vUv.y * 5.2 - uTime * 2.4));
        float ridgeA = 1.0 - abs(vNoise(vec2(vWorldU * 0.92 + n * 1.8, vUv.y * 3.2 - uTime * 4.5)) * 2.0 - 1.0);
        float ridgeB = 1.0 - abs(vNoise(vec2(vWorldU * 1.65 - uTime * 3.2, vUv.y * 5.8 + n2 * 1.6)) * 2.0 - 1.0);
        float bolt = max(ridgeA * ridgeA * ridgeA * ridgeA, ridgeB * ridgeB * ridgeB * ridgeB * 0.85);

        vec3 deepWave  = vec3(0.025, 0.11, 0.29);
        vec3 cyanWave  = vec3(0.06, 0.68, 0.98);
        vec3 electricC = vec3(0.32, 0.96, 1.00);
        vec3 coralHot  = vec3(1.00, 0.42, 0.46);
        vec3 goldSpark = vec3(1.00, 0.93, 0.44);
        vec3 foamWhite = vec3(0.93, 0.99, 1.00);

        vec3 col = mix(deepWave, cyanWave, smoothstep(0.06, 0.76, vUv.y + (n - 0.5) * 0.38));
        col *= 0.78 + 0.38 * smoothstep(0.20, 0.82, n2);

        float boltMask = smoothstep(0.24, 0.84, bolt) * smoothstep(0.10, 0.92, vUv.y);
        col = mix(col, mix(electricC, coralHot, smoothstep(0.42, 0.78, n) * 0.65 + uPreview * 0.45), clamp(boltMask * 0.92, 0.0, 0.96));
        col = mix(col, goldSpark, clamp(smoothstep(0.56, 0.94, bolt) * 0.92, 0.0, 0.95));

        float foamField = vUv.y + (n - 0.48) * 0.36 + (n2 - 0.5) * 0.20;
        float topFoam = smoothstep(0.75, 0.95, foamField);
        float spray = smoothstep(0.66, 0.90, n2) * smoothstep(0.42, 0.86, vUv.y) * 0.62;
        float footFoam = (1.0 - smoothstep(0.0, 0.22, vUv.y + (n - 0.5) * 0.15)) * smoothstep(0.28, 0.76, n);
        col = mix(col, foamWhite, clamp(topFoam * 0.92 + spray + footFoam * 0.64, 0.0, 0.97));

        float endFade = smoothstep(0.0, 0.03, vUv.x) * (1.0 - smoothstep(0.97, 1.0, vUv.x));
        float alpha = clamp((0.88 + topFoam * 0.10) * endFade * uAlpha, 0.0, 0.97);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function xn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${$t}
      void main() {
        float n = vFbm(vec2(vUv.x * 3.2 - uTime * 2.2, vUv.y * 8.5 + uTime * 1.4));
        float dx = abs(vUv.x - 0.5) * 2.0 + (n - 0.5) * 0.34;
        float core = 1.0 - smoothstep(0.08, 0.84, dx);
        float endFade = smoothstep(0.02, 0.14, vUv.y) * (1.0 - smoothstep(0.86, 0.98, vUv.y));
        float ridge = 1.0 - abs(vNoise(vec2(vUv.x * 4.0 + n * 1.6, vUv.y * 14.0 - uTime * 6.0)) * 2.0 - 1.0);
        float arc = ridge * ridge * ridge * ridge;
        vec3 col = mix(vec3(0.98, 0.36, 0.42), vec3(0.88, 0.98, 1.00), clamp(core * 0.52 + arc * 0.82, 0.0, 1.0));
        float alpha = clamp((core * (0.48 + 0.48 * n) + arc * core * 0.42) * endFade * uAlpha, 0.0, 0.86);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Sn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:10},uGap0:{value:0},uGap1:{value:Math.PI},uGapHalf:{value:.506},uAlpha:{value:0}},vertexShader:`
      attribute vec3 aPolar;
      attribute float aAngle;
      uniform float uTime;
      uniform float uRadius;
      uniform float uGap0;
      uniform float uGap1;
      uniform float uGapHalf;
      varying vec2 vUv;
      varying float vAngle;
      varying float vGapMask;
      varying float vArcM;

      float wrapAng(float a) {
        return atan(sin(a), cos(a));
      }

      void main() {
        vUv = uv;
        vAngle = aAngle;
        vArcM = aAngle * uRadius;
        float d0 = abs(wrapAng(aAngle - uGap0));
        float d1 = abs(wrapAng(aAngle - uGap1));
        float minGapDist = min(d0, d1);
        float gapMask = smoothstep(uGapHalf - 0.04, uGapHalf + 0.09, minGapDist);
        vGapMask = gapMask;

        float crestWave = sin(vArcM * 0.88 - uTime * 7.2) * 0.32
          + cos(vArcM * 1.95 + uTime * 5.6) * 0.18
          + sin(vArcM * 3.60 - uTime * 9.0) * 0.10;
        float r = max(2.5, uRadius + aPolar.z + sin(vArcM * 0.95 + uTime * 6.0) * 0.16 * uv.y);
        float y = 0.34 + ((position.y - 0.34) + smoothstep(0.28, 1.0, uv.y) * crestWave) * (0.05 + 0.95 * gapMask);
        vec3 wp = vec3(aPolar.x * r, y, -aPolar.y * r);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      varying float vGapMask;
      varying float vArcM;
      ${$t}
      void main() {
        if (vGapMask < 0.04) discard;
        float n = vFbm(vec2(vArcM * 0.28 - uTime * 1.6, vUv.y * 3.4 - uTime * 1.8));
        float n2 = vFbm(vec2(vArcM * 0.85 + uTime * 3.2, vUv.y * 5.4));
        float ridge = 1.0 - abs(vNoise(vec2(vArcM * 1.15 - uTime * 4.8, vUv.y * 4.2 + n * 2.2)) * 2.0 - 1.0);
        float bolt = ridge * ridge * ridge * ridge;

        vec3 violetBase = vec3(0.18, 0.06, 0.42);
        vec3 cyanSurge  = vec3(0.16, 0.92, 1.00);
        vec3 coralPeak  = vec3(1.00, 0.30, 0.56);
        vec3 whiteCrest = vec3(0.96, 0.99, 1.00);

        vec3 col = mix(violetBase, coralPeak, smoothstep(0.10, 0.72, vUv.y + (n - 0.5) * 0.36));
        col *= 0.80 + 0.34 * smoothstep(0.20, 0.84, n2);
        float boltMask = smoothstep(0.24, 0.84, bolt) * smoothstep(0.14, 0.92, vUv.y);
        col = mix(col, cyanSurge, clamp(boltMask * 0.94, 0.0, 0.96));
        float topFoam = smoothstep(0.75, 0.95, vUv.y + (n - 0.48) * 0.34 + (n2 - 0.5) * 0.16);
        col = mix(col, whiteCrest, clamp(topFoam * 0.94 + smoothstep(0.58, 0.94, bolt) * 0.70, 0.0, 0.97));

        float alpha = clamp((0.88 + topFoam * 0.10) * vGapMask * uAlpha, 0.0, 0.96);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Cn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0},uProgress:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform float uProgress;
      varying vec2 vUv;
      ${$t}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.95) discard;
        float ang = atan(-p.y, p.x);

        float n1 = vFbm(p * 3.6 + vec2(uTime * 1.4, -uTime * 1.1));
        float n2 = vFbm(vec2(cos(ang) * 2.8 + uTime * 1.8, sin(ang) * 2.8 - uTime * 1.5) + p * 4.8);
        float ridge = 1.0 - abs(vNoise(vec2(ang * 5.0 + n1 * 3.2, r * 11.0 - uTime * 6.5)) * 2.0 - 1.0);
        float bolt = ridge * ridge * ridge * ridge;

        float rWarp = r + (n1 - 0.5) * 0.24 + (n2 - 0.5) * 0.14;
        float crestTarget = 0.52 + uProgress * 0.22;
        float splashCrest = (1.0 - smoothstep(0.0, 0.15, abs(rWarp - crestTarget))) * smoothstep(0.26, 0.84, n2);
        float frothWake = (1.0 - smoothstep(0.0, 0.24, abs(rWarp - (crestTarget - 0.12)))) * smoothstep(0.42, 0.88, n1) * 0.58;
        float sprayArcs = smoothstep(0.56, 0.92, n2) * (1.0 - smoothstep(0.0, 0.22, abs(rWarp - (crestTarget + 0.08)))) * 0.72;
        float arcFlash = bolt * (1.0 - smoothstep(0.0, 0.26, abs(rWarp - crestTarget)));

        float outerKill = 1.0 - smoothstep(0.74, 0.93, r);
        float innerKill = smoothstep(0.12, 0.28, r);

        vec3 stormCyan = vec3(0.14, 0.86, 1.00);
        vec3 foamWhite = vec3(0.95, 0.99, 1.00);
        vec3 goldArc   = vec3(1.00, 0.90, 0.38);

        vec3 col = mix(stormCyan, foamWhite, clamp(splashCrest * 0.78 + sprayArcs * 0.65, 0.0, 1.0));
        col = mix(col, goldArc, clamp(arcFlash * 0.96 + frothWake * 0.42, 0.0, 0.96));

        float density = (splashCrest * 0.92 + frothWake + sprayArcs + arcFlash * 0.88) * outerKill * innerKill;
        float alpha = clamp(density * uAlpha, 0.0, 0.90);
        if (alpha < 0.025) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function wn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uCharged:{value:1},uTint:{value:new y(3601663)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uCharged;
      uniform vec3 uTint;
      varying vec2 vUv;
      ${$t}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;

        float bowStretch = mix(0.84, 1.12, smoothstep(-0.65, 0.55, p.x));
        vec2 q = vec2(p.x * 1.02, p.y / max(0.45, bowStretch));
        float r = length(q);
        if (r > 0.96) discard;

        float n1 = vFbm(vec2(p.x * 3.1 + uTime * 1.55, p.y * 3.8 + sin(p.x * 2.4 - uTime * 1.2) * 0.35));
        float n2 = vFbm(vec2(p.x * 6.4 + uTime * 2.65 + (n1 - 0.5) * 0.8, p.y * 7.2 - uTime * 1.15));
        float rWarp = r + (n1 - 0.5) * 0.24 + (n2 - 0.5) * 0.12;

        float outerKill = (1.0 - smoothstep(0.62, 0.90, r)) * (1.0 - smoothstep(0.56, 0.86, rWarp));
        if (outerKill < 0.015) discard;

        float bioGlow = (1.0 - smoothstep(0.08, 0.78, rWarp)) * (0.58 + 0.42 * n1);

        float foamDist = abs(rWarp - 0.38);
        float waterlineFoam = (1.0 - smoothstep(0.0, 0.24, foamDist)) * smoothstep(0.28, 0.78, n2);
        float bowCrest = smoothstep(0.05, 0.58, p.x) * (1.0 - smoothstep(0.18, 0.68, abs(p.y) + (n1 - 0.5) * 0.22)) * smoothstep(0.32, 0.82, n2);
        float tailStream = smoothstep(-0.82, -0.05, p.x) * (1.0 - smoothstep(0.0, 0.52, abs(p.y) + (n2 - 0.5) * 0.24)) * smoothstep(0.42, 0.86, n1);

        float ridge = 1.0 - abs(vNoise(vec2(p.x * 7.5 + uTime * 3.8 + n1 * 2.2, p.y * 8.2 - uTime * 2.4)) * 2.0 - 1.0);
        float spark = ridge * ridge * ridge * ridge * uCharged * (1.0 - smoothstep(0.16, 0.74, rWarp));

        vec3 deepBio   = vec3(0.04, 0.52, 0.78);
        vec3 aquaGlow  = mix(vec3(0.12, 0.88, 0.98), uTint, 0.38);
        vec3 foamWhite = vec3(0.92, 0.99, 1.00);
        vec3 sparkGold = vec3(0.98, 0.96, 0.68);

        float foamMask = clamp(waterlineFoam * 0.92 + bowCrest * 0.72 + tailStream * 0.48, 0.0, 1.0);
        vec3 col = mix(deepBio, aquaGlow, clamp(bioGlow * 0.85 + n1 * 0.30, 0.0, 1.0));
        col = mix(col, foamWhite, clamp(foamMask * 0.88, 0.0, 0.96));
        col = mix(col, sparkGold, clamp(spark * 0.86, 0.0, 0.92));

        float chargeBoost = 0.68 + 0.32 * uCharged;
        float alpha = clamp((bioGlow * 0.52 + foamMask * 0.62 + spark * 0.44) * outerKill * chargeBoost, 0.0, 0.82);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Tn(e,t,n,r,a,o,s,c,l,u=1){let d=new i,f=new M(e,o);f.scale.set(u,u,u),f.renderOrder=14,d.add(f);let p=new M(t,s);p.position.set(.15*u,.65*u,.25*u),p.scale.setScalar(u),p.renderOrder=15,d.add(p);let m=new M(n,s);m.position.set(-.2*u,.55*u,-.25*u),m.rotation.y=Math.PI*.72,m.scale.setScalar(u*.88),m.renderOrder=15,d.add(m);let h=new M(r,c);h.position.set(.32*u,.34+2.38*u,0),h.scale.set(.28*u,.52*u,.28*u),h.renderOrder=16,d.add(h);let g=new M(a,l);return g.position.y=.36,g.scale.setScalar(u),g.renderOrder=8,d.add(g),{group:d,foamCap:f,wispA:p,wispB:m,finial:h,splashPuddle:g}}function En(){let e=new i;e.name=`voltaic-leviathan-vfx-root`,e.visible=!1;let t=[],n=[],a=[],o=e=>(t.push(e),e),s=e=>(n.push(e),e),l=e=>(a.push(e),e),d=l(Pt()),f=l(Ft()),p=l(It()),h=l(Lt()),v=l(Rt()),b=l(zt()),x=l(Bt()),ee=l(Vt()),S=new r,C=new ae,w=new ae,T=new ae,E=new u,D=new ae,O=new ae(0,1,0),te=new ae(1,0,0),k=new u().setFromAxisAngle(new ae(0,0,1),.28),A=new i;A.name=`voltaic-storm-weather`,e.add(A);let ne=o(new g(.13,3.4)),re=s(en()),j=new _(ne,re,ht);j.name=`voltaic-storm-rain-curtain`,j.frustumCulled=!1,j.renderOrder=22,A.add(j);let ie=new Float32Array(1200);for(let e=0;e<ht;e++){let t=(e+.5)/ht,n=Math.sqrt(t)*32,r=e*2.399963229728653;ie[e*5+0]=Math.cos(r)*n,ie[e*5+1]=Math.sin(r)*n,ie[e*5+2]=e*.6180339887%1*21.5,ie[e*5+3]=24+e*7%11*.85,ie[e*5+4]=e%6*(Math.PI/6)}let N=o(new g(.86,.86));N.rotateX(-Math.PI*.5);let oe=s(tn()),P=new _(N,oe,gt);P.name=`voltaic-storm-rain-ripples`,P.frustumCulled=!1,P.renderOrder=6,A.add(P);let F=new Float32Array(112);for(let e=0;e<gt;e++){let t=(e+.5)/gt,n=2.5+Math.sqrt(t)*24,r=e*2.399963229728653+.7;F[e*4+0]=Math.cos(r)*n,F[e*4+1]=Math.sin(r)*n,F[e*4+2]=e*.37%1,F[e*4+3]=1.45+e%5*.22}let I=o(new g(15.2,27.5));I.translate(0,13.75,0);let se=o(new g(7.8,4.3));se.translate(0,2.03,0);let ce=o(new g(14.8,14.8));ce.rotateX(-Math.PI*.5);let L=o(new g(1,1)),R=[];for(let e=0;e<_t;e++){let t=new i;t.name=`voltaic-ozone-strike-${e}`,t.visible=!1;let n=s(nn(d)),r=new M(I,n);r.name=`voltaic-perimeter-skybolt-${e}`,r.position.y=.36,r.frustumCulled=!1,r.renderOrder=21,t.add(r);let a=s(rn(h)),o=new M(se,a);o.position.y=.36,o.frustumCulled=!1,o.renderOrder=20,t.add(o);let c=s(an()),l=new M(ce,c);l.position.y=.36,l.renderOrder=10,t.add(l);let u=[];for(let n=0;n<vt;n++){let r=s(on(p));r.uniforms.uCell.value=n%4,r.uniforms.uTint.value.setHex(n%2==0?0xd2fbff:0xe2dcff);let i=new M(L,r);i.frustumCulled=!1,i.renderOrder=22,t.add(i),u.push({mesh:i,mat:r,angle:n/vt*Math.PI*2+e*.65,radius:1.15+n%3*.68,riseSpeed:2.1+n%3*.65,baseScale:2.4+n%3*.72,spinDir:n%2==0?1:-1,cellIdx:n%4,delayFrac:n%3*.04})}let f=s(sn(ee)),m=new _(L,f,yt);m.frustumCulled=!1,m.renderOrder=23,t.add(m);let g=new Float32Array(72);for(let t=0;t<yt;t++)g[t*4+0]=t/yt*Math.PI*2+Q(e*19+t*7.3)*.45,g[t*4+1]=2.8+Q(e*31+t*11.1)*4.4,g[t*4+2]=5.4+Q(e*43+t*13.7)*4.6,g[t*4+3]=.22+Q(e*59+t*17.9)*.24;A.add(t),R.push({group:t,boltMesh:r,boltMat:n,splashPlumeMesh:o,splashPlumeMat:a,ringsMesh:l,ringsMat:c,mistPuffs:u,dropletsMesh:m,dropletsMat:f,dropletSeeds:g,angleOffset:[2.25,.85,3.65,5.15,1.55,4.4][e]??e/_t*Math.PI*2,radius:[17.5,21.5,24.5,22,26.5,20][e]??22,boltDurationSec:[.245,.215,.23,.2,.25,.22][e]??.225,strikeActive:!1,strikeAgeSec:9,impactX:0,impactZ:0,baseFrame:e%4,flipX:e%2})}let z=.35,B=0,le=!1,ue=0;function de(e,t,n){let r=R[e%_t];r.strikeActive=!0,r.strikeAgeSec=0,r.impactX=t,r.impactZ=n,r.baseFrame=(r.baseFrame+1)%4,r.flipX=(r.flipX+1)%2}let V=o(Xt(14,10,1.34,2.55)),fe=o(Zt(1.95,.44,1.1)),H=o(Zt(1.65,.38,3.7)),U=o(new c(1,0)),W=o(new g(5.2,5.2));W.rotateX(-Math.PI*.5);let pe=s(gn(470096,1943736)),G=s(gn(3807336,4907734)),K=s(_n()),q=s(vn()),me=s(new m({color:0xa6fff0,transparent:!0,opacity:.9,blending:1,depthWrite:!0})),he=o(new g(13.8,9.6));he.rotateX(-Math.PI*.5);let ge=s(wn()),_e=new M(he,ge);_e.name=`voltaic-boss-bioluminescent-wake`,_e.position.y=.36,_e.visible=!1,_e.renderOrder=7,e.add(_e);let ve=new i;ve.name=`voltaic-boss-body-lightning-arcs`,ve.visible=!1,e.add(ve);let ye=[[4.1,3.2,.25,.6,3.5,-.2,1.15,.72],[1.7,2.8,-.25,-2.9,2.3,.25,1.25,.72],[2.8,1.9,1.25,-2.1,1.7,1.35,.95,.65],[2.5,1.9,-1.25,-2.4,1.7,-1.35,.95,.65],[-1.1,2.1,.15,-5.2,1.6,-.25,.88,.62]],J=[];for(let e=0;e<Dt;e++){let[t,n,r,i,a,c,l,u]=ye[e],d=o(Gt(t,n,r,i,a,c,l,u,14)),p=s(cn(f,0x9a78ff));p.uniforms.uSeed.value=e*2.3+.7;let m=new M(d,p);m.name=`voltaic-body-lightning-arc-${e}`,m.renderOrder=19,ve.add(m),J.push({mesh:m,mat:p,phaseOffset:e*1.37,pulseRate:5.2+e%3*1.75})}let Y=new y(0x9a78ff),be=new i;be.name=`voltaic-coil-cage`,be.visible=!1,e.add(be);let xe=o(qt(96,Ot,4.2,2.45)),Se=s(pn()),Ce=new M(xe,Se);Ce.name=`voltaic-coil-cage-wall`,Ce.frustumCulled=!1,Ce.renderOrder=11,be.add(Ce);let we=o(Jt(88,Ot,2.75,.22,-.58,1.2)),Te=o(Jt(88,Ot,4.25,.24,-.18,4.7)),Ee=s(mn()),De=new M(we,Ee);De.frustumCulled=!1,De.renderOrder=15,be.add(De);let Oe=new M(Te,Ee);Oe.frustumCulled=!1,Oe.renderOrder=16,be.add(Oe);let ke=Tn(V,fe,H,U,W,pe,K,me,q,1.08),Ae=Tn(V,fe,H,U,W,pe,K,me,q,1.08);be.add(ke.group,Ae.group);let je=o(new g(15,12.6));je.rotateX(-Math.PI*.5);let Me=s(hn()),Ne=new M(je,Me);Ne.name=`voltaic-coil-gate-current`,Ne.position.y=.39,Ne.renderOrder=9,be.add(Ne);let Pe=new i;Pe.name=`voltaic-coil-3d-abyssal-whirlpool`,be.add(Pe);let Fe=o(Ut(72,36)),Ie=s(fn()),Le=new M(Fe,Ie);Le.name=`voltaic-whirlpool-funnel-bowl`,Le.frustumCulled=!1,Le.renderOrder=7,Pe.add(Le);let X=new i;X.name=`voltaic-whirlpool-mist-wisps`,be.add(X);let Re=[];for(let e=0;e<bt;e++){let t=s(on(p));t.uniforms.uCell.value=e%4,t.uniforms.uTint.value.setHex(e%2==0?0xaeeeff:0xd8f8ff);let n=new M(L,t);n.frustumCulled=!1,n.renderOrder=10,X.add(n),Re.push({mesh:n,mat:t,baseAngle:e/bt*Math.PI*2+Q(e*17.3)*.35,radialFrac:.46+e%4*.11,orbitSpeed:.42+e%3*.14,scaleM:4.8+e%3*1.4,yOffset:.48+e%3*.24,spinSign:e%2==0?1:-1})}let ze=new i;ze.visible=!1,e.add(ze);let Be=o(new g(2,2));Be.rotateX(-Math.PI*.5);let Ve=s(Cn()),He=new M(Be,Ve);He.position.y=.44,He.renderOrder=17,ze.add(He);let Ue=[];for(let e=0;e<Et;e++){let t=o(Kt(6.8,7.2,1.05,16)),n=s(cn(f,0x9c7aff));n.uniforms.uSeed.value=e*3.1;let r=new M(t,n);r.renderOrder=18,ze.add(r),Ue.push({mesh:r,mat:n,baseYaw:e/Et*Math.PI*2+.4})}let We=o(new g(17.6,17.6));We.rotateX(-Math.PI*.5);let Ge=s(yn()),Ke=new M(We,Ge);Ke.name=`voltaic-boss-pattern-aura`,Ke.position.y=.38,Ke.visible=!1,Ke.renderOrder=8,e.add(Ke);let qe=o(new g(1.42,1.42)),Je=o(Wt(7.6,1.56,18)),Ye=o(new g(7.2,4.2));Ye.rotateX(-Math.PI*.5);let Xe=s(ln(v,0xf78d6,4387071,0xffffff)),Ze=s(un(b,x,743592,2545919,0xb8fbff,0xffffff,!1)),Qe=s(un(b,x,540548,1883893,9368319,0xf2feff,!0)),$e=s(dn(1477332,6485247)),et=s(ln(v,0xc42818,0xff7040,0xfff8e2)),tt=s(un(b,x,0x9c1e14,0xff5a2c,0xffc66e,0xfff8e4,!1)),nt=s(un(b,x,8000528,0xe84220,0xff9a54,0xfff0cc,!0)),rt=s(dn(0xd83220,0xff844c)),it=s(ln(v,7743176,0xe492ff,0xfffbe4)),at=s(un(b,x,6036648,0xc062ff,0xffda6a,0xfffbe8,!1)),ot=s(un(b,x,4330112,0x9a44e6,0xeb9cff,0xfff2c2,!0)),Z=s(dn(9190368,0xffd262)),st=[];for(let t=0;t<xt;t++){let t=new i;t.visible=!1;let n=new i;n.position.y=1.68,t.add(n);let r=new M(Je,Qe);r.frustumCulled=!1,r.renderOrder=15,n.add(r);let a=new M(Je,Ze);a.frustumCulled=!1,a.renderOrder=16,n.add(a);let o=new M(qe,Xe);o.position.set(.42,0,0),o.frustumCulled=!1,o.renderOrder=17,n.add(o);let s=new M(Ye,$e);s.position.set(-1.15,.35,0),s.renderOrder=7,t.add(s),e.add(t),st.push({group:t,bodyGroup:n,radiantCore:o,plasmaRibbon:a,flameVeil:r,waterShimmer:s})}let ct=o(Yt(28,3.8,2.35)),lt=o(new g(2.8,1));lt.rotateX(-Math.PI*.5);let ut=o(new g(12.2,10.6));ut.rotateX(-Math.PI*.5);let dt=[];for(let t=0;t<St;t++){let n=new i;n.name=`voltaic-wave-curtain-${t}`,n.visible=!1;let r=s(xn()),a=s(hn()),o=[s(bn()),s(bn()),s(bn())],c=[new M(ct,o[0]),new M(ct,o[1]),new M(ct,o[2])],l=[new M(lt,r),new M(lt,r),new M(lt,r)];for(let e=0;e<3;e++)c[e].renderOrder=12,c[e].frustumCulled=!1,l[e].position.y=.4,l[e].renderOrder=9,n.add(c[e],l[e]);let u=[Tn(V,fe,H,U,W,pe,K,me,q,.92),Tn(V,fe,H,U,W,pe,K,me,q,.92),Tn(V,fe,H,U,W,pe,K,me,q,.92),Tn(V,fe,H,U,W,pe,K,me,q,.92)];for(let e=0;e<4;e++)n.add(u[e].group);let d=[new M(ut,a),new M(ut,a)];for(let e=0;e<2;e++)d[e].position.y=.37,d[e].renderOrder=8,n.add(d[e]);e.add(n),dt.push({group:n,segMeshes:c,segMats:o,previewBars:l,previewMat:r,gapEndcaps:u,gapChannels:d,gapChannelMat:a})}let ft=o(Qt(112,2.65,2.25)),pt=[];for(let t=0;t<Ct;t++){let n=new i;n.name=`voltaic-shock-ring-${t}`,n.visible=!1;let r=s(Sn()),a=new M(ft,r);a.frustumCulled=!1,a.renderOrder=13,n.add(a);let o=[Tn(V,fe,H,U,W,G,K,me,q,.78),Tn(V,fe,H,U,W,G,K,me,q,.78),Tn(V,fe,H,U,W,G,K,me,q,.78),Tn(V,fe,H,U,W,G,K,me,q,.78)];for(let e=0;e<4;e++)n.add(o[e].group);e.add(n),pt.push({group:n,ringMesh:a,ringMat:r,gapEndcaps:o})}let mt=new i;mt.name=`voltaic-shock-overload`,mt.visible=!1,e.add(mt);let kt=o(Gt(0,0,0,1,0,0,.08,.92,16)),At=s(cn(f,0xffe46b)),jt=new M(kt,At);jt.renderOrder=20,mt.add(jt);let Mt=s(Cn()),Nt=new M(Be,Mt);Nt.position.y=.43,Nt.renderOrder=18,mt.add(Nt);let $t=[];for(let e=0;e<wt;e++){let t=o(Kt(5.8+e%2*1.8,5.2+e%3*1.4,.95,16)),n=s(cn(f,e%2==0?0xa682ff:0xffe46b));n.uniforms.uSeed.value=e*2.7;let r=new M(t,n);r.renderOrder=19,mt.add(r),$t.push({mesh:r,mat:n,baseYaw:e/wt*Math.PI*2+.25,heightScale:.85+e%3*.16})}let En=o(new c(.24,0)),Dn=s(new m({color:0xffe868,transparent:!0,opacity:.96,blending:1,depthWrite:!1})),On=s(new m({color:5699327,transparent:!0,opacity:.94,blending:1,depthWrite:!1})),kn=[];for(let e=0;e<Tt;e++){let t=new M(En,e%2==0?Dn:On);t.renderOrder=21,mt.add(t),kn.push({mesh:t,angle:e*2.399963229728653,radialVel:5.5+e%5*1.85,upVel:7.2+e%4*1.9,startY:1.5+e%3*.75,spinRate:(e%2==0?1:-1)*(5.5+e%4*1.4)})}let An=null,jn=!1,Mn=0,Nn=!1,Pn=0,Fn=0,In=0,Ln=0,Rn=0,zn=!1,Bn=0,Vn=0,Hn=0,Un=0,Wn=new ae,Gn=!1,Kn=0,qn=new ae;function Jn(t,n,r,i,a,o,s){let c=Number.isFinite(r)?Math.max(0,Math.min(.1,r)):.016,l=a?.5:i;if(!t||!t.active){e.visible=!1,_e.visible=!1,ve.visible=!1,be.visible=!1,ze.visible=!1,Ke.visible=!1,mt.visible=!1;for(let e=0;e<xt;e++)st[e].group.visible=!1;for(let e=0;e<St;e++)dt[e].group.visible=!1;for(let e=0;e<Ct;e++)pt[e].group.visible=!1;for(let e=0;e<_t;e++)R[e].group.visible=!1,R[e].strikeActive=!1,R[e].strikeAgeSec=9;An=null,jn=!1,Mn=0,Nn=!1,Pn=0,Fn=0,In=0,Ln=0,Rn=0,zn=!1,Bn=0,Vn=0,Un=0,Kn=0,Gn=!1,le=!1,ue=0;return}e.visible=!0,An=t.activeAttack,Bn=t.stormIntensity,Vn=t.stormLightningFlash,pe.uniforms.uTime.value=l,G.uniforms.uTime.value=l,K.uniforms.uTime.value=l,q.uniforms.uTime.value=l;let u=Number.isFinite(o)?o*.55+t.bossX*.45:t.bossX,d=Number.isFinite(s)?s*.55+t.bossZ*.45:t.bossZ;if(zn=Bn>.2,j.visible=zn,P.visible=zn,re.uniforms.uStorm.value=Bn,re.uniforms.uFlash.value=Vn,oe.uniforms.uStorm.value=Bn,oe.uniforms.uFlash.value=Vn,zn){let e=-l*5.2,t=l*2.4;for(let n=0;n<ht;n++){let r=ie[n*5+0],i=ie[n*5+1],a=ie[n*5+2],o=ie[n*5+3],s=ie[n*5+4],c=((a-l*o)%21.5+21.5)%21.5+.5,f=u+((r+e+32)%64+64)%64-32,p=d+((i+t+32)%64+64)%64-32;C.set(f,c,p),E.setFromAxisAngle(O,s).multiply(k),D.set(1,.85+Bn*.45,1),S.compose(C,E,D),j.setMatrixAt(n,S)}j.instanceMatrix.needsUpdate=!0;for(let e=0;e<gt;e++){let t=F[e*4+0],n=F[e*4+1],r=F[e*4+2],i=.25+(l*F[e*4+3]+r)%1*1.45;C.set(u+t,.35,d+n),E.identity(),D.set(i,1,i),S.compose(C,E,D),P.setMatrixAt(e,S)}P.instanceMatrix.needsUpdate=!0}let f=Vn>.14;if(f&&!le||Vn>.84&&ue<=.82){let e=R[0];de(0,u+Math.cos(e.angleOffset)*e.radius,d-Math.sin(e.angleOffset)*e.radius);let t=R[1];de(1,u+Math.cos(t.angleOffset)*t.radius,d-Math.sin(t.angleOffset)*t.radius),z=.65}if(le=f,ue=Vn,Bn>=.68&&(z-=c,z<=0)){let e=B%_t;B+=1;let t=R[e],n=t.angleOffset+Math.sin(B*2.3)*.28,r=t.radius+Math.cos(B*1.7)*2.2;de(e,u+Math.cos(n)*r,d-Math.sin(n)*r),z=Bn>=.94?.58:.82}for(let e=0;e<_t;e++){let t=R[e];if(!t.strikeActive){t.group.visible=!1;continue}if(t.strikeAgeSec+=c,t.strikeAgeSec>.78){t.strikeActive=!1,t.group.visible=!1;continue}t.group.visible=!0,t.group.position.set(t.impactX,0,t.impactZ);let n=t.strikeAgeSec/t.boltDurationSec,r=0,i=0;n<1&&(n<.34?(r=1,i=0):n<.5?(r=.28,i=1):n<.78?(r=.94,i=2):(r=Math.max(0,1-(n-.78)/.22)*.94,i=3)),t.boltMesh.visible=r>.03,t.boltMat.uniforms.uAlpha.value=r,t.boltMat.uniforms.uTime.value=l,t.boltMat.uniforms.uFrame.value=(t.baseFrame+i)%4,t.boltMat.uniforms.uFlipX.value=t.flipX;let a=Math.min(1,(t.strikeAgeSec+.04)/.54),o=t.strikeAgeSec<.5?Math.min(1,(t.strikeAgeSec+.025)*28)*(1-a*a):0;t.splashPlumeMesh.visible=o>.02,t.splashPlumeMat.uniforms.uProgress.value=a,t.splashPlumeMat.uniforms.uAlpha.value=o;let s=Math.min(1,(t.strikeAgeSec+.05)/.71),u=t.strikeAgeSec<.66?Math.min(1,(t.strikeAgeSec+.03)*24)*(1-s):0;t.ringsMesh.visible=u>.02,t.ringsMat.uniforms.uTime.value=l,t.ringsMat.uniforms.uProgress.value=s,t.ringsMat.uniforms.uAlpha.value=u;let d=Math.min(1,t.strikeAgeSec/.76);for(let e=0;e<vt;e++){let n=t.mistPuffs[e],r=Math.max(0,Math.min(1,(d-n.delayFrac)/Math.max(.1,1-n.delayFrac))),i=r>0&&r<1?Math.sin(Math.min(1,.35+r*3.2)*Math.PI*.5)*(1-r)*.56:0;if(n.mesh.visible=i>.015,n.mesh.visible){let e=n.radius*(.55+r*1.15);n.mesh.position.set(Math.cos(n.angle)*e,.85+r*n.riseSpeed,-Math.sin(n.angle)*e),n.mat.uniforms.uAlpha.value=i,n.mat.uniforms.uScale.value=n.baseScale*(.65+r*.95),n.mat.uniforms.uSpin.value=r*1.35*n.spinDir+n.angle}}let f=Math.min(1,t.strikeAgeSec/.58),p=f<1?Math.min(1,t.strikeAgeSec*28)*(1-f*f)*.95:0;if(t.dropletsMesh.visible=p>.02,t.dropletsMat.uniforms.uAlpha.value=p,t.dropletsMesh.visible){let e=t.strikeAgeSec;for(let n=0;n<yt;n++){let r=t.dropletSeeds[n*4+0],i=t.dropletSeeds[n*4+1],a=t.dropletSeeds[n*4+2],o=t.dropletSeeds[n*4+3]*(1-f*.45),s=.45+i*e,c=Math.max(.36,.52+a*e-11.2*e*e);C.set(Math.cos(r)*s,c,-Math.sin(r)*s),E.identity(),D.set(o,o*1.35,o),S.compose(C,E,D),t.dropletsMesh.setMatrixAt(n,S)}t.dropletsMesh.instanceMatrix.needsUpdate=!0}}t.emissiveTint===`amber_channel`?Y.setHex(0xffd24c):t.emissiveTint===`violet_coils`?Y.setHex(0xb892ff):t.emissiveTint===`coral_attack`?Y.setHex(0xff6a5e):Y.setHex(9335551),_e.visible=!0,_e.position.set(t.bossX,.36,t.bossZ),_e.rotation.y=t.bossHeading,ge.uniforms.uTime.value=l,ge.uniforms.uCharged.value=t.isBroken?.38:1,ge.uniforms.uTint.value.copy(Y),ve.visible=!0,ve.position.set(t.bossX,0,t.bossZ),ve.rotation.y=t.bossHeading;let p=t.isBroken?.18:.94;for(let e=0;e<Dt;e++){let n=J[e],r=.5+.5*Math.sin(l*n.pulseRate+n.phaseOffset),i=t.isBroken?.45+.55*r:.55+.45*r;n.mat.uniforms.uTime.value=l,n.mat.uniforms.uAlpha.value=p*i,n.mat.uniforms.uTint.value.copy(Y)}let m=t.coilCage;if(jn=m.active,Mn=m.active?m.currentRadius:0,Nn=m.active,be.visible=m.active,m.active){be.position.set(m.centerX,0,m.centerZ),be.rotation.y=m.gateAngleRad;let e=m.stage===`windup`?.22+.78*Math.min(1,m.progress):1,t=m.stage===`windup`?.58+.4*Math.min(1,m.progress):.98;Se.uniforms.uTime.value=l,Se.uniforms.uRadius.value=m.currentRadius,Se.uniforms.uHeightScale.value=e,Se.uniforms.uAlpha.value=t,Se.uniforms.uTighten.value=m.tightenProgress,Ee.uniforms.uTime.value=l,Ee.uniforms.uRadius.value=m.currentRadius,Ee.uniforms.uHeightScale.value=e,Ee.uniforms.uAlpha.value=t;let n=m.gateSpanRad*.5,r=Math.cos(n)*m.currentRadius,i=Math.sin(n)*m.currentRadius,a=Math.sin(l*4.4)*.14;ke.group.position.set(r,0,-i),ke.group.rotation.y=n+Math.PI*.5,ke.group.scale.set(1,e,1),ke.finial.position.y=.34+2.55+a,ke.finial.rotation.y=l*1.8,Ae.group.position.set(r,0,i),Ae.group.rotation.y=-n-Math.PI*.5,Ae.group.scale.set(1,e,1),Ae.finial.position.y=.34+2.55-a,Ae.finial.rotation.y=-l*1.8;let o=Math.max(8.5,m.currentRadius*Math.sin(n)*1.95);Ne.position.set(m.currentRadius+.4,.39,0),Ne.scale.set(1,1,o/12.6),Me.uniforms.uTime.value=l,Me.uniforms.uAlpha.value=t*.94;let s=Math.max(4.8,m.currentRadius-.55),c=m.stage===`windup`?.38+.62*Math.min(1,m.progress):1,u=m.stage===`windup`?.52+.44*Math.min(1,m.progress):.96;Pe.scale.set(s,c,s),Ie.uniforms.uTime.value=l,Ie.uniforms.uOrbitDir.value=m.orbitDir,Ie.uniforms.uAlpha.value=u,Ie.uniforms.uGateHalf.value=n;for(let e=0;e<bt;e++){let t=Re[e],r=t.baseAngle+m.orbitDir*l*t.orbitSpeed,i=Math.abs(Math.atan2(Math.sin(r),Math.cos(r))),a=i<n+.24?Math.max(0,(i-(n-.08))/.32):1,o=.72+.28*Math.sin(l*2.2+e*1.3),d=u*a*o*.28;if(t.mesh.visible=d>.015,t.mesh.visible){let n=s*t.radialFrac,i=Ht(t.radialFrac)*c;t.mesh.position.set(Math.cos(r)*n,i+t.yOffset,-Math.sin(r)*n),t.mat.uniforms.uAlpha.value=d,t.mat.uniforms.uScale.value=t.scaleM*(.72+s/22*.28),t.mat.uniforms.uSpin.value=l*.45*t.spinSign+e*.9}}}if(m.active&&m.collapseSnapTriggered&&!Gn?(Gn=!0,Kn=.72,qn.set(m.centerX,0,m.centerZ)):m.active||(Gn=!1),Kn>0){Kn=Math.max(0,Kn-c);let e=1-Kn/.72,t=Math.max(0,1-e);ze.visible=!0,ze.position.copy(qn);let n=4.2+e*13.5;He.scale.set(n,1,n),Ve.uniforms.uTime.value=l,Ve.uniforms.uProgress.value=e,Ve.uniforms.uAlpha.value=t*.94;for(let n=0;n<Et;n++){let r=Ue[n];r.mesh.rotation.y=r.baseYaw+e*.8;let i=.75+e*.85;r.mesh.scale.set(i,1+e*.35,i),r.mat.uniforms.uTime.value=l,r.mat.uniforms.uAlpha.value=t*.95}}else ze.visible=!1;let h=t.spiralBarrage,g=t.ringPulse,_=h.active&&(h.stage===`windup`||h.stage===`active`),v=g.active&&(g.stage===`windup`||g.stage===`active`);Ke.visible=_||v,Ke.visible&&(Ke.position.set(t.bossX,.38,t.bossZ),Ge.uniforms.uTime.value=l,Ge.uniforms.uSpin.value=_?h.baseAngleRad+h.spinAngleRad:l*2.1,Ge.uniforms.uArms.value=_?h.armCount:5,Ge.uniforms.uMode.value=+!!v,Ge.uniforms.uAlpha.value=.92),Xe.uniforms.uTime.value=l,et.uniforms.uTime.value=l,it.uniforms.uTime.value=l,Ze.uniforms.uTime.value=l,tt.uniforms.uTime.value=l,at.uniforms.uTime.value=l,Qe.uniforms.uTime.value=l,nt.uniforms.uTime.value=l,ot.uniforms.uTime.value=l,$e.uniforms.uTime.value=l,rt.uniforms.uTime.value=l,Z.uniforms.uTime.value=l;let y=Math.min(xt,t.orbs.length);Pn=y,Fn=0,In=0;for(let e=0;e<xt;e++){let n=st[e];if(e>=y){n.group.visible=!1;continue}let r=t.orbs[e];n.group.visible=!0,n.group.position.set(r.x,0,r.z);let i=r.vx*r.vx+r.vz*r.vz>.001?Math.atan2(-r.vz,r.vx):r.heading;n.group.rotation.y=i;let a=Math.min(1,.38+r.ageSec*5.2),o=r.lifeProgress>.9?Math.max(.25,1-(r.lifeProgress-.9)*7.5):1,s=r.radius/1.35*a*o;if(n.bodyGroup.scale.setScalar(s),n.bodyGroup.position.y=1.66+Math.sin(l*7.2+r.id*1.3)*.14,n.waterShimmer.scale.setScalar(s),r.source===`ring_pulse`)In+=1,n.radiantCore.material=it,n.plasmaRibbon.material=at,n.flameVeil.material=ot,n.waterShimmer.material=Z;else{Fn+=1;let e=r.spinDir<0;n.radiantCore.material=e?et:Xe,n.plasmaRibbon.material=e?tt:Ze,n.flameVeil.material=e?nt:Qe,n.waterShimmer.material=e?rt:$e}}let b=Math.min(St,t.waveCurtains.length);Ln=b;for(let e=0;e<St;e++){let n=dt[e];if(e>=b){n.group.visible=!1;continue}let r=t.waveCurtains[e];n.group.visible=!0,n.group.position.set(r.x,0,r.z),n.group.rotation.y=r.axisAngleRad;let i=r.width*.5,a=r.gapWidth*.5,o=Math.min(r.gapCenters[0],r.gapCenters[1]),s=Math.max(r.gapCenters[0],r.gapCenters[1]),c=[[-i,o-a],[o+a,s-a],[s+a,i]],u=r.stage===`preview`,d=!u&&r.sweepProgress>.88?Math.max(0,1-(r.sweepProgress-.88)/.12):1,f=u?.18+.34*r.previewProgress:1,p=(u?.58+.25*r.previewProgress:.97)*d;n.previewMat.uniforms.uTime.value=l,n.previewMat.uniforms.uAlpha.value=u?.9:0,n.gapChannelMat.uniforms.uTime.value=l,n.gapChannelMat.uniforms.uAlpha.value=(u?.82:.84)*d;for(let e=0;e<3;e++){let[t,r]=c[e],i=r-t,a=n.segMeshes[e],o=n.previewBars[e];if(i<=.6){a.visible=!1,o.visible=!1;continue}let s=(t+r)*.5;a.visible=!0,a.position.set(0,0,s),a.scale.set(1,f,i),n.segMats[e].uniforms.uTime.value=l,n.segMats[e].uniforms.uSegLength.value=i,n.segMats[e].uniforms.uAlpha.value=p,n.segMats[e].uniforms.uPreview.value=+!!u,o.visible=u,u&&(o.position.set(0,.4,s),o.scale.set(1,1,i))}let m=[o-a,o+a,s-a,s+a],h=[Math.PI*.15,-Math.PI*.15,Math.PI*.15,-Math.PI*.15];for(let e=0;e<4;e++){let t=m[e],a=n.gapEndcaps[e];a.group.visible=Math.abs(t)<=i+.5&&d>.08,a.group.position.set(.2,0,t),a.group.rotation.y=h[e];let o=u?.58+.34*r.previewProgress:d;a.group.scale.set(o,o*f,o),a.finial.position.y=2.52+Math.sin(l*4.8+e*1.4)*.12,a.finial.rotation.y=l*(e%2==0?1.9:-1.9)}let g=[o,s];for(let e=0;e<2;e++){let t=n.gapChannels[e];t.visible=d>.08,t.position.set(0,.37,g[e]),t.scale.set(1,1,r.gapWidth*1.08/10.6)}}let x=Math.min(Ct,t.shockRings.length);Rn=x;for(let e=0;e<Ct;e++){let n=pt[e];if(e>=x){n.group.visible=!1;continue}let r=t.shockRings[e];n.group.visible=!0,n.group.position.set(r.originX,0,r.originZ);let i=Math.min(1,(r.currentRadius-r.startRadius+1.5)/3.5),a=r.expandProgress>.84?Math.max(0,1-(r.expandProgress-.84)/.16):1,o=i*a*.96;n.ringMat.uniforms.uTime.value=l,n.ringMat.uniforms.uRadius.value=r.currentRadius,n.ringMat.uniforms.uGap0.value=r.gapAnglesRad[0],n.ringMat.uniforms.uGap1.value=r.gapAnglesRad[1],n.ringMat.uniforms.uGapHalf.value=r.gapSpanRad*.5,n.ringMat.uniforms.uAlpha.value=o;let s=r.gapSpanRad*.5,c=[r.gapAnglesRad[0]-s,r.gapAnglesRad[0]+s,r.gapAnglesRad[1]-s,r.gapAnglesRad[1]+s];for(let e=0;e<4;e++){let t=c[e],i=n.gapEndcaps[e];i.group.visible=o>.1,i.group.position.set(Math.cos(t)*r.currentRadius,0,-Math.sin(t)*r.currentRadius),i.group.rotation.y=t+(e%2==0?-Math.PI*.35:Math.PI*.35),i.group.scale.setScalar(.86*Math.min(1,a+.15)),i.finial.position.y=.34+1.88+Math.sin(l*5.2+e)*.1,i.finial.rotation.y=l*2.1}}if(t.shockOverloadPulseSeq>Hn?(Hn=t.shockOverloadPulseSeq,Un=1.05,t.shockOverloadPos?Wn.set(t.shockOverloadPos.x,1.35,t.shockOverloadPos.z):Wn.set(t.bossX-4.5,1.35,t.bossZ+2)):Un>0&&(Un=Math.max(0,Un-c)),mt.visible=Un>0,Un>0){let e=1-Un/1.05,r=Math.max(0,1-e),i=n?.dorsalCrest??n?.head??null;w.set(i?i.x:t.bossX,i?Math.max(2,i.y):3.2,i?i.z:t.bossZ),T.subVectors(w,Wn);let a=Math.max(.8,T.length());T.divideScalar(a),E.setFromUnitVectors(te,T),jt.position.copy(Wn),jt.quaternion.copy(E),jt.scale.set(a,1+r*.35,1+r*.35),At.uniforms.uTime.value=l,At.uniforms.uAlpha.value=Math.min(1,r*1.65);let o=5.2+e*14.5;Nt.position.set(t.bossX,.43,t.bossZ),Nt.scale.set(o,1,o),Mt.uniforms.uTime.value=l,Mt.uniforms.uProgress.value=e,Mt.uniforms.uAlpha.value=Math.min(1,r*1.35);let s=Math.min(1,r*1.45);for(let n=0;n<wt;n++){let i=$t[n];i.mesh.position.set(t.bossX,.1,t.bossZ),i.mesh.rotation.y=i.baseYaw+e*.55+Math.sin(l*14+n)*.08;let a=.68+e*.65;i.mesh.scale.set(a,i.heightScale*(.85+r*.35),a),i.mat.uniforms.uTime.value=l,i.mat.uniforms.uAlpha.value=s}Dn.opacity=r*.96,On.opacity=r*.94;for(let n=0;n<Tt;n++){let r=kn[n],i=1.4+r.radialVel*e,a=Math.max(.45,r.startY+r.upVel*e-6.8*e*e);r.mesh.position.set(t.bossX+Math.cos(r.angle)*i,a,t.bossZ-Math.sin(r.angle)*i),r.mesh.rotation.set(l*r.spinRate,l*r.spinRate*.7,r.angle);let o=Math.max(.05,1.15-e*.92);r.mesh.scale.set(o*.68,o*1.65,o*.68)}}}function Yn(){return{activeAttack:An,coilCageVisible:jn,coilCageRadius:Number(Mn.toFixed(2)),coilCageGateVisible:Nn,activeOrbCount:Pn,spiralOrbCount:Fn,ringOrbCount:In,activeWaveCurtainCount:Ln,activeShockRingCount:Rn,rainVisible:zn,stormIntensity:Number(Bn.toFixed(3)),stormLightningFlash:Number(Vn.toFixed(3)),shockOverloadActive:Un>0}}function Xn(){e.visible=!1,j.dispose(),P.dispose();for(let e=0;e<_t;e++)R[e].dropletsMesh.dispose();for(let e=0;e<t.length;e++)t[e].dispose();for(let e=0;e<n.length;e++)n[e].dispose();for(let e=0;e<a.length;e++)a[e].dispose();t.length=0,n.length=0,a.length=0}return{root:e,update:Jn,getStats:Yn,dispose:Xn}}var Dn={explosive_keg:new URL(new URL(`arena_explosive_keg-CSO6X_9H.glb`,import.meta.url).href,``+import.meta.url).href,repair_crate:new URL(new URL(`arena_repair_crate-CmdnSepe.glb`,import.meta.url).href,``+import.meta.url).href,shock_node:new URL(new URL(`arena_shock_node-BN9NxB4g.glb`,import.meta.url).href,``+import.meta.url).href,current_buoys:new URL(new URL(`arena_current_buoys-CC35USUt.glb`,import.meta.url).href,``+import.meta.url).href,cover_coral_pillar:new URL(new URL(`arena_cover_coral_pillar-CFYHcNVx.glb`,import.meta.url).href,``+import.meta.url).href,cover_sunken_reef:new URL(new URL(`arena_cover_sunken_reef-D1y0Hk49.glb`,import.meta.url).href,``+import.meta.url).href,cover_shipwreck:new URL(new URL(`arena_cover_shipwreck-CVlSQNL0.glb`,import.meta.url).href,``+import.meta.url).href,cover_basalt_pillar:new URL(new URL(`arena_cover_basalt_pillar-HnUh62MI.glb`,import.meta.url).href,``+import.meta.url).href},On={reef:`cover_coral_pillar`,ocean:`cover_sunken_reef`,fog:`cover_shipwreck`,strange:`cover_coral_pillar`,rift:`cover_basalt_pillar`},kn={explosive_keg:1.08,repair_crate:1.32,shock_node:1.28,current_buoys:2.65,cover_coral_pillar:3.45,cover_sunken_reef:3.85,cover_shipwreck:4.25,cover_basalt_pillar:3.9},An={reef:0xff8c2b,ocean:0xff8c2b,fog:4784056,strange:6484735,rift:0xffb636},jn={cover_rock:0xdff8ff,explosive_keg:0xff6b4a,repair_buoy:5439416,current_boost:5436138,shock_node:7792895};function Mn(e,t){switch(e){case`explosive_keg`:return`explosive_keg`;case`repair_buoy`:return`repair_crate`;case`shock_node`:return`shock_node`;case`current_boost`:return`current_buoys`;case`cover_rock`:return On[t]}}function Nn(e,n){let r=[],i=new Set;return e.traverse(e=>{if(!(e instanceof M))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let a=n[e];if(a&&!i.has(a)&&(i.add(a),a instanceof t)){a.metalness>.28&&(a.metalness=.28);let e=a.emissive.r+a.emissive.g+a.emissive.b;(a.name.includes(`Emissive`)||a.name.includes(`Glow`)||e>.05)&&r.push(a)}}}),F(e),L(e),e.name=`boss-arena-proto-${n}`,{scene:e,emissiveMats:r}}function Pn(n,r,a,o,s=10){let c=new e(.65,10,8),u=new t({color:6130585,roughness:.72,metalness:.08,transparent:!0,opacity:.45});function d(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColor:{value:new y(5439416)},uOpacity:{value:.36}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 1.0) discard;
          float ang = atan(p.y, p.x);
          float ripple = sin(ang * 8.0 + uTime * 2.2) * 0.022;
          float dOuter = (r - (0.80 + ripple)) / 0.11;
          float ring = exp(-(dOuter * dOuter) * 3.8);
          float dInner = (r - (0.58 - ripple * 0.7)) / 0.14;
          float innerSoft = exp(-(dInner * dInner) * 3.2) * 0.32;
          float alpha = clamp((ring + innerSoft) * uOpacity, 0.0, 0.55);
          if (alpha < 0.01) discard;
          vec3 col = mix(uColor, vec3(0.95, 0.99, 1.0), ring * 0.35);
          gl_FragColor = vec4(col, alpha);
        }
      `})}let f=new Map,p=new Map,m=new Set,h=[],g=new y,_=!1,v=[];for(let e=0;e<s;e++){let t=new i;t.name=`region-arena-prop-${e}`,t.visible=!1;let r=new i;r.name=`region-arena-model-pivot-${e}`;let s=d(),l=new M(o,s);l.rotation.x=-Math.PI/2,l.position.y=.34,l.renderOrder=5;let f=new M(o,a);f.rotation.x=-Math.PI/2,f.position.y=.36,f.scale.set(12,6.2,1),f.renderOrder=6,f.visible=!1;let p=new M(c,u);p.position.y=.55,p.visible=!1,t.add(r,l,f,p),F(t),n.add(t),v.push({root:t,modelPivot:r,ringMesh:l,ringMat:s,currentMesh:f,fallbackMesh:p,mountedKey:null,mountedNode:null})}function b(e){if(_||m.has(e))return;m.add(e);let t=Dn[e];r.load(t).then(t=>{if(_||!t)return;let n=Nn(t,e);f.set(e,n.scene),p.set(e,n.emissiveMats),h.includes(e)||h.push(e)})}function x(e,t){if(e.mountedKey===t&&e.mountedNode)return!0;let n=f.get(t);if(!n)return e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null),!1;e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null);let r=new i;r.name=`arena-glb-holder-${t}`;let a=n.clone(!0);return F(a),r.add(a),e.modelPivot.add(r),I(r,!0),e.mountedKey=t,e.mountedNode=r,!0}function ee(e,t,n){let r=n?1:.88+.16*Math.sin(t*3.8),i=p.get(`explosive_keg`);if(i&&i.length>0){g.setHex(An[e]);let r=n?1:.84+.28*Math.sin(t*7.5);for(let e=0;e<i.length;e++)i[e].name.includes(`Fuse`)&&(i[e].emissive.copy(g),i[e].emissiveIntensity=1.15*r)}let a=p.get(`repair_crate`);if(a)for(let e=0;e<a.length;e++)a[e].emissiveIntensity=.95*r;let o=p.get(`shock_node`);if(o){let e=n?1:.82+.3*Math.sin(t*5.6);for(let t=0;t<o.length;t++)o[t].emissiveIntensity=1.05*e}let s=p.get(`cover_basalt_pillar`);if(s){let e=n?1:.88+.18*Math.sin(t*2.2);for(let t=0;t<s.length;t++)s[t].emissiveIntensity=1.15*e}}function S(e,t,n,r){ee(e,n,r);let i=0;for(let a=0;a<v.length;a++){let o=v[a],s=a<t.length?t[a]:null;if(!s||!s.active){o.root.visible=!1;continue}i+=1;let c=s.spec,l=Mn(c.kind,e);b(l),o.root.visible=!0,o.root.position.set(c.x,0,c.z);let u=x(o,l);o.modelPivot.visible=u,o.fallbackMesh.visible=!u&&c.kind!==`current_boost`;let d=c.kind===`current_boost`,f=c.kind===`cover_rock`;o.currentMesh.visible=d,o.ringMesh.visible=!d&&!f,o.ringMat.uniforms.uTime.value=r?0:n;let p=r?0:Math.sin(n*2.1+a*1.37)*.12;if(c.kind===`cover_rock`){let e=kn[l],t=Math.max(.88,c.radius/e);o.modelPivot.position.set(0,0,0);let n=l===`cover_sunken_reef`?-.46+a%2*.24:l===`cover_shipwreck`?-.32+a%2*.56:-.35+a*1.08;o.modelPivot.rotation.set(0,n,0),o.modelPivot.scale.setScalar(t)}else if(c.kind===`explosive_keg`){o.modelPivot.position.set(0,p,0);let t=r?0:Math.sin(n*1.6+a)*.045,i=r?0:Math.cos(n*1.9+a*.7)*.045;o.modelPivot.rotation.set(t,r?-.45:n*.38+a*1.2,i),o.modelPivot.scale.setScalar(1.55),o.ringMat.uniforms.uColor.value.setHex(e===`fog`?5046206:jn.explosive_keg),o.ringMat.uniforms.uOpacity.value=.42;let s=c.radius*2.35;o.ringMesh.scale.set(s,s,1)}else if(c.kind===`repair_buoy`){o.modelPivot.position.set(0,p*1.05,0);let e=r?0:Math.sin(n*1.5+a*1.1)*.038,t=r?0:Math.cos(n*1.7+a*.9)*.038;o.modelPivot.rotation.set(e,r?-.52:n*.3+a*1.4,t),o.modelPivot.scale.setScalar(1.38),o.ringMat.uniforms.uColor.value.setHex(jn.repair_buoy),o.ringMat.uniforms.uOpacity.value=.42;let i=c.radius*1.95;o.ringMesh.scale.set(i,i,1)}else if(c.kind===`shock_node`){o.modelPivot.position.set(0,p*1.1,0);let e=1.52*(r?1:1+Math.sin(n*3.8+a)*.035);o.modelPivot.rotation.set(0,r?-.4:n*.22+a*.9,0),o.modelPivot.scale.setScalar(e),o.ringMat.uniforms.uColor.value.setHex(jn.shock_node),o.ringMat.uniforms.uOpacity.value=.42;let t=c.radius*2.15;o.ringMesh.scale.set(t,t,1)}else if(c.kind===`current_boost`){let e=c.heading??0;o.currentMesh.rotation.z=e,o.modelPivot.position.set(0,p*.65,0),o.modelPivot.rotation.set(0,e,0),o.modelPivot.scale.setScalar(1.38)}}return i}function C(){for(let e=0;e<v.length;e++)v[e].root.visible=!1}function w(){return h}function T(){_=!0,c.dispose(),u.dispose();for(let e=0;e<v.length;e++)v[e].ringMat.dispose();f.clear(),p.clear()}return{sync:S,hideAll:C,getLoadedAssetKeys:w,dispose:T}}var Fn=.05,In=.075,Ln={captain_barnacle:[`Attach_CoralRam`],coral_matriarch:[`Attach_MatriarchCrown`],admiral_vane:[`Attach_PhantomLantern`],voltaic_leviathan:[],dread_empress_morgana:[`Attach_TurretPort`,`Attach_TurretStarboard`],charybdis_prime:[`Attach_AbyssCore`]},Rn=new URL(new URL(`bounty_boss_attachments-BhW4mrzQ.glb`,import.meta.url).href,``+import.meta.url).href,zn=new URL(new URL(`bounty_arena_buoy-DiUBbrmw.glb`,import.meta.url).href,``+import.meta.url).href,Bn=new URL(new URL(`bounty_arena_wrecks-BlkZjyWw.glb`,import.meta.url).href,``+import.meta.url).href;function Vn(e){return e||Rn}var Hn=.28,Un=R(e=>{if(!e)return Promise.resolve(null);let n=ce({priority:`high`});return new Promise(r=>{n.load(e,e=>{let n=e.scene;F(n),n.traverse(e=>{if(!(e instanceof M))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>Hn&&(r.metalness=Hn,r.roughness=Math.max(.45,r.roughness))}}),L(n),r(n)},void 0,()=>r(null))})});function Wn(e,t){let n=e.getObjectByName(t);if(n)return n;let r=t.toLowerCase(),i=null;return e.traverse(e=>{!i&&e.name&&e.name.toLowerCase()===r&&(i=e)}),i}function Gn(e){return e.trim().toLowerCase().replace(/[^a-z0-9]/g,``)}function Kn(e,t){if(!t||t.length===0)return!1;let n=Gn(e),r=Gn(e.replace(/^Attach_/,``));for(let e=0;e<t.length;e++){let i=Gn(t[e]);if(i&&(i===n||i===r||n.includes(i)||i.includes(r)))return!0}return!1}function qn(e,n={}){return new t({color:e,roughness:n.roughness??.62,metalness:Math.min(Hn,n.metalness??.18),emissive:n.emissiveHex??0,emissiveIntensity:n.emissiveIntensity??0})}function Jn(e){switch(e){case`Attach_CoralRam`:return{x:3.15,y:.72,z:0,scale:1.25};case`Attach_MatriarchCrown`:return{x:0,y:2.75,z:0,scale:1.35};case`Attach_PhantomLantern`:return{x:-2.55,y:2.65,z:0,scale:1.25};case`Attach_VoltaicFins`:return{x:-.35,y:1.95,z:0,scale:1.3};case`Attach_TurretPort`:return{x:.4,y:1.65,z:-1.55,scale:1.15};case`Attach_TurretStarboard`:return{x:.4,y:1.65,z:1.55,scale:1.15};case`Attach_AbyssCore`:return{x:1.35,y:1.65,z:0,scale:1.3}}}function Yn(e){let t=new i;t.name=e;let r=qn(0xe86b5e,{roughness:.64,metalness:.06}),a=qn(0xefc048,{roughness:.38,metalness:.26,emissiveHex:7030536,emissiveIntensity:.35}),o=qn(4977919,{roughness:.25,metalness:.1,emissiveHex:2549247,emissiveIntensity:1.45}),s=qn(4410715,{roughness:.5,metalness:.28});if(e===`Attach_CoralRam`){let e=new M(new N(.85,1.75,6),r);e.rotation.z=-Math.PI/2,e.position.set(.45,0,0);let n=new M(new O(.45,.55,1.45),s);n.position.set(-.25,.08,0),t.add(e,n)}else if(e===`Attach_MatriarchCrown`){let e=new M(new b(1.15,.16,8,16),a);e.rotation.x=Math.PI/2;for(let e=0;e<4;e++){let n=e*Math.PI/2,i=new M(new N(.22,.85,5),r);i.position.set(Math.cos(n)*1.12,.42,Math.sin(n)*1.12),t.add(i)}t.add(e)}else if(e===`Attach_PhantomLantern`){let e=new M(new n(.11,.14,1.8,8),s);e.position.set(0,-.4,0);let r=new M(new d(.48,0),o);r.position.set(0,.65,0);let i=new M(new b(.54,.06,8,14),a);i.position.set(0,.65,0),t.add(e,r,i)}else if(e===`Attach_VoltaicFins`)for(let e=0;e<3;e++){let n=new M(new N(.32,1.35-e*.18,4),o);n.rotation.z=.35,n.position.set(.85-e*.95,.25-e*.08,0),t.add(n)}else if(e===`Attach_TurretPort`||e===`Attach_TurretStarboard`){let r=e===`Attach_TurretStarboard`?1:-1,i=new M(new n(.46,.56,.52,10),s),o=new M(new n(.14,.18,1.15,8),a);o.rotation.x=Math.PI/2*r,o.position.set(0,.14,r*.52),t.add(i,o)}else{let e=new M(new c(.82,1),o),n=new M(new b(1.18,.18,8,14),s);n.rotation.y=Math.PI/2,t.add(e,n)}return F(t),t}var Xn=[`Attach_CoralRam`,`Attach_MatriarchCrown`,`Attach_PhantomLantern`,`Attach_VoltaicFins`,`Attach_TurretPort`,`Attach_TurretStarboard`,`Attach_AbyssCore`];function Zn(e,t={}){let n=new i;n.name=`bounty-boss-attachments-root`,typeof t.scale==`number`&&Number.isFinite(t.scale)&&t.scale>0&&n.scale.setScalar(t.scale),e.add(n);let r=new Map,a=new Map;for(let e=0;e<Xn.length;e++){let t=Xn[e],o=new i;o.name=`boss-slot-${t}`,o.visible=!1;let s=Jn(t);o.position.set(s.x,s.y,s.z),o.scale.setScalar(s.scale);let c=Yn(t);c.userData.__proceduralFallback=!0,o.add(c),n.add(o),r.set(t,o),a.set(t,!1)}let o=!1,s=!1,c=!1,l=null,u=[];function d(){if(o||c)return;let e=Vn(t.glbUrl);e&&(o=!0,Un.load(e).then(e=>{if(!e||c)return;let t=!1;for(let n=0;n<Xn.length;n++){let i=Xn[n],a=r.get(i);if(!a)continue;let o=Wn(e,i);if(!o)continue;for(let e=a.children.length-1;e>=0;e--){let t=a.children[e];t.userData?.__proceduralFallback&&se(t,!0)}let s=o.clone(!0);s.position.set(0,0,0),F(s),a.add(s),t=!0}t&&(s=!0,I(n,!0))}))}function f(e,t){u.length=0;let n=l!==e;l=e;let i=Ln[e]??[];for(let e=0;e<Xn.length;e++){let o=Xn[e],s=r.get(o);if(!s)continue;let c=i.includes(o),l=c&&Kn(o,t),d=c&&!l,f=a.get(o)??!1;!n&&f&&!d&&l&&u.push(o),s.visible=d,a.set(o,d)}return u}return{root:n,ensureLoaded:d,sync:f,isGlbLoaded:()=>s,dispose(){c=!0,se(n,!0)}}}function Qn(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uColorKind:{value:0},uShape:{value:0},uStyleKind:{value:0},uProgress:{value:0},uConeHalfAngle:{value:Math.PI/6},uWorldRadius:{value:24},uWorldLength:{value:28},uWorldWidth:{value:4.2},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uColorKind;
      uniform float uShape;
      uniform float uStyleKind;
      uniform float uProgress;
      uniform float uConeHalfAngle;
      uniform float uWorldRadius;
      uniform float uWorldLength;
      uniform float uWorldWidth;
      uniform float uIntensity;
      varying vec2 vUv;

      // Ultra-fast O(1) organic wave noise (ZERO heavy loops -> locked 60 FPS on Mobile & SwiftShader!)
      float fbm2(vec2 p) {
        float n1 = sin(p.x * 1.9 + cos(p.y * 1.7)) * cos(p.y * 1.8 - sin(p.x * 1.4));
        float n2 = sin(p.x * 3.7 - p.y * 2.9 + 1.3) * cos(p.y * 3.5 + p.x * 2.4);
        return clamp(0.5 + 0.34 * n1 + 0.16 * n2, 0.0, 1.0);
      }

      // Fast hash-free value noise + 3-octave rotated organic fbm3 & lacy seafoam cells (O(1) on Mobile GPU!)
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }
      float fbm3(vec2 p) {
        float v = 0.0;
        float amp = 0.54;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        v += amp * vnoise(p); p = rot * p * 2.07 + vec2(17.1, 31.7); amp *= 0.50;
        v += amp * vnoise(p); p = rot * p * 2.09 + vec2(11.3, 19.4); amp *= 0.50;
        v += amp * vnoise(p);
        return clamp(v / 0.945, 0.0, 1.0);
      }
      float seafoamLace(vec2 p) {
        float w = fbm3(p * 0.65);
        float c = fbm3(p * 1.85 + vec2(w * 2.2, -w * 1.9));
        float ridge = 1.0 - abs(c * 2.0 - 1.0);
        return pow(clamp(ridge, 0.0, 1.0), 2.4);
      }

      // Ultra-fast O(1) analytical dual-grid cellular Voronoi caustic ridges (25x faster than 3x3 loop!)
      float voronoiEdge(vec2 p) {
        vec2 q1 = p * 1.15 + vec2(sin(p.y * 1.7 + uTime * 0.9), cos(p.x * 1.6 - uTime * 0.8)) * 0.42;
        vec2 q2 = vec2(p.x * 0.866 - p.y * 0.5, p.x * 0.5 + p.y * 0.866) * 1.28 +
                  vec2(cos(p.y * 1.5 - uTime * 0.7), sin(p.x * 1.4 + uTime * 0.85)) * 0.38;
        float c1 = abs(sin(q1.x * 3.14159) * sin(q1.y * 3.14159));
        float c2 = abs(sin(q2.x * 3.14159) * sin(q2.y * 3.14159));
        return 1.0 - smoothstep(0.02, 0.24, min(c1, c2));
      }

      void main() {
        vec3 col = vec3(1.0, 0.30, 0.34);
        float alpha = 0.0;

        // ------------------------------------------------------------------
        // STYLE 7 (Matriarch 1A · CORAL WAKE ARC — 1:1 ORGANIC OPTION A):
        // ZERO straight ruler triangle edges! Multi-octave domain-warped flanks
        // feathering organically into ocean spray, 3-4 undulating hand-painted
        // coral-white breaking wave crests with lacy seafoam & thick boiling
        // white breaker front sweeping outward!
        // ------------------------------------------------------------------
        if (uStyleKind > 6.5 && uStyleKind < 7.5 && uShape > 1.5) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0 || r < 0.04) discard;
          float ang = atan(p.x, p.y);
          float halfAng = max(0.14, uConeHalfAngle);
          float radM = max(6.0, uWorldRadius);
          // Quad is scaled by 1.12x so leading foam spray never clips at the outer boundary!
          float worldR = r * radM * 1.12;
          vec2 wp = vec2(p.x, p.y) * radM * 1.12;

          // Organic domain warping of fan flanks & leading wave arc (ZERO straight lines!)
          float flankWarp = (fbm3(wp * 0.24 - vec2(0.0, uTime * 1.35)) - 0.5) * 2.6;
          float sx = ang / halfAng;
          float arcHalfWM = max(1.2, worldR * halfAng);
          float distFromSideM = (1.0 - abs(sx)) * arcHalfWM + flankWarp;

          // Sweeping organic leading breaker front (advances smoothly with uProgress)
          float leadWaveNoise = (fbm3(vec2(sx * 4.2, worldR * 0.22 - uTime * 1.5)) - 0.5) * 2.8 +
                                sin(sx * 7.0 + uTime * 1.8) * 0.55;
          float activeOuterM = radM * mix(0.66, 0.98, clamp(uProgress, 0.0, 1.0)) + leadWaveNoise;
          float innerFade = smoothstep(2.4, 5.6, worldR);
          float sideFeather = smoothstep(-0.85, 1.85, distFromSideM);
          float outerMask = 1.0 - smoothstep(activeOuterM - 0.8, activeOuterM + 1.25, worldR);
          float bodyMask = innerFade * sideFeather * outerMask;

          // Frothy white-coral seafoam spray dissolving softly at flanks & leading front!
          float sprayNoise = fbm3(wp * 0.72 - vec2(0.0, uTime * 2.8));
          float frontBand = exp(-pow((worldR - (activeOuterM - 0.55)) / 1.45, 2.0)) *
                            smoothstep(-1.15, 0.95, distFromSideM) * innerFade;
          float frontFoamLace = frontBand * smoothstep(0.24, 0.72, sprayNoise + seafoamLace(wp * 0.55) * 0.55);
          float frontSpecks = exp(-pow((worldR - (activeOuterM + 0.55)) / 1.25, 2.0)) *
                              smoothstep(-0.9, 0.7, distFromSideM) *
                              smoothstep(0.66, 0.88, vnoise(wp * 1.45 - vec2(0.0, uTime * 3.8)));

          // 3-4 crisp organically curved, frothy breaking coral-white wave ridges inside the wake!
          float crestWarp = (fbm3(wp * 0.24 - vec2(0.0, uTime * 1.4)) - 0.5) * 2.1;
          float waveCoord = (worldR + crestWarp) * 0.27 - uTime * 1.35;
          float waveRidge = pow(0.5 + 0.5 * sin(waveCoord * 6.28318), 5.2);
          float laceDetail = seafoamLace(wp * 0.48 - vec2(0.0, uTime * 1.8));
          float breakerCrests = waveRidge * (0.58 + 0.65 * laceDetail) * bodyMask;

          // Delicate feathery side-curl foam wisps dissolving cleanly into the ocean (no chunky white borders!)
          float sideSpray = smoothstep(-0.65, 0.35, distFromSideM) * (1.0 - smoothstep(0.45, 1.65, distFromSideM)) *
                            outerMask * innerFade * smoothstep(0.42, 0.84, sprayNoise * 0.72 + laceDetail * 0.48) * 0.55;

          vec3 deepCoral = vec3(0.86, 0.34, 0.34);
          vec3 salmonWater = vec3(0.98, 0.54, 0.50);
          vec3 roseFoam = vec3(1.0, 0.82, 0.79);
          vec3 pureFoam = vec3(1.0, 0.98, 0.97);

          vec3 wakeCol = mix(deepCoral, salmonWater, clamp(sprayNoise * 0.55 + (worldR / radM) * 0.45, 0.0, 1.0));
          wakeCol = mix(wakeCol, roseFoam, clamp(breakerCrests * 0.88 + sideSpray * 0.55, 0.0, 1.0));
          wakeCol = mix(wakeCol, pureFoam, clamp(breakerCrests * (0.45 + 0.65 * laceDetail) + frontFoamLace * 1.15 + sideSpray * 0.52 + frontSpecks, 0.0, 1.0));

          alpha = (bodyMask * (0.42 + 0.14 * sprayNoise) + breakerCrests * 0.58 +
                   sideSpray * 0.42 + frontFoamLace * 0.92 + frontSpecks * 0.72) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.92);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(wakeCol, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 8 (Matriarch 2A · INK-RIPPLE CORRIDOR — 1:1 ORGANIC OPTION A):
        // ZERO straight ruler rails! ZERO >>> road arrows!
        // Sinuous meandering deep abyssal ink corridor (#050c1d) + thick,
        // billowing irregular WHITE seafoam surf borders curling inward +
        // subtle glowing coral-red underwater caustic veins deep in the ink!
        // ------------------------------------------------------------------
        if (uStyleKind > 7.5 && uStyleKind < 8.5 && uShape > 0.5 && uShape < 1.5) {
          float sx = vUv.x * 2.0 - 1.0;
          float along = vUv.y;
          float lenM = max(4.0, uWorldLength);
          float halfWM = max(0.8, uWorldWidth * 0.5);
          // Quad is widened by 1.85x so organic billowing white surf foam NEVER clips at quad edges!
          float worldAlongM = along * lenM;
          float worldAcrossSignedM = sx * halfWM * 1.85;
          vec2 wp = vec2(worldAcrossSignedM, worldAlongM);

          // Sinuous organic meander + turbulent billowing width
          float meanderM = sin(worldAlongM * 0.24 - uTime * 1.9) * 0.62 +
                           (fbm3(vec2(worldAlongM * 0.18 - uTime * 1.1, 2.3)) - 0.5) * 1.05;
          float localAcrossM = abs(worldAcrossSignedM - meanderM);
          float edgeTurb = (fbm3(vec2(worldAlongM * 0.36 - uTime * 1.8, sign(worldAcrossSignedM - meanderM) * 1.9 + 3.1)) - 0.5) * 1.25;
          float effectiveHalfW = halfWM * 0.96 + edgeTurb;
          float distInM = effectiveHalfW - localAcrossM; // >0 inside ink, ~0 at surf border, <0 outside

          // Natural organic taper at both ends (fades smoothly into ocean, no rectangular cut!)
          float endNoise = (fbm3(wp * 0.45 - vec2(0.0, uTime * 1.6)) - 0.5) * 1.6;
          float sweepLenM = lenM * mix(0.42, 1.0, clamp(uProgress * 1.15, 0.0, 1.0));
          float endMask = smoothstep(0.3, 2.2, worldAlongM + endNoise) *
                          (1.0 - smoothstep(sweepLenM - 2.2, sweepLenM + 0.9, worldAlongM + endNoise));

          // 1. Deep dark abyssal ink interior (#050c1d -> #0f1b34)
          float inkNoise = fbm3(wp * 0.38 - vec2(0.0, uTime * 2.2));
          float inkBody = smoothstep(-0.15, 0.65, distInM) * endMask;

          // 2. Subtle glowing coral-red underwater caustic veins deep INSIDE the ink (ZERO road arrows!)
          vec2 cWarp = wp * 0.46 + vec2(fbm3(wp * 0.32 + uTime * 0.4) - 0.5, fbm3(wp * 0.32 - uTime * 0.5) - 0.5) * 1.65;
          float caustVeins = voronoiEdge(cWarp - vec2(0.0, uTime * 1.1)) * smoothstep(0.25, 1.15, distInM) * endMask;
          // Subtle shadowy submerged tentacle undulation in the ink core
          float subTent = exp(-pow((worldAcrossSignedM - meanderM - sin(worldAlongM * 0.42 - uTime * 2.8) * 0.55) / 0.55, 2.0)) *
                          smoothstep(0.3, 0.9, distInM) * endMask;

          // 3. Thick, irregular, billowing WHITE seafoam surf margins curling over the ink flanks!
          float foamLace = seafoamLace(wp * 0.58 - vec2(0.0, uTime * 2.1));
          float foamCloud = fbm3(wp * 0.72 - vec2(0.0, uTime * 2.4));
          float surfBand = exp(-pow((distInM - 0.08) / 0.78, 2.0)) * endMask;
          float outerSurf = surfBand * smoothstep(0.18, 0.70, foamCloud * 0.78 + foamLace * 0.62);
          float innerLaceCurl = smoothstep(-0.05, 0.95, distInM) * (1.0 - smoothstep(0.95, 1.95, distInM)) *
                                endMask * foamLace * 0.65;
          float leadSurf = exp(-pow((worldAlongM - (sweepLenM - 0.8)) / 1.35, 2.0)) *
                           smoothstep(-0.7, 0.8, distInM) * smoothstep(0.22, 0.72, foamCloud + foamLace * 0.5);

          vec3 abyssInk = vec3(0.025, 0.055, 0.125);
          vec3 deepSlate = vec3(0.08, 0.14, 0.25);
          vec3 coralVein = vec3(0.98, 0.34, 0.32);
          vec3 tentShadow = vec3(0.18, 0.16, 0.28);
          vec3 surfWhite = vec3(0.96, 0.99, 1.0);

          vec3 corrCol = mix(abyssInk, deepSlate, inkNoise * 0.55);
          corrCol = mix(corrCol, tentShadow, subTent * 0.48);
          corrCol = mix(corrCol, coralVein, clamp(caustVeins * 0.88, 0.0, 1.0));
          corrCol = mix(corrCol, surfWhite, clamp(outerSurf * 1.15 + innerLaceCurl * 0.92 + leadSurf * 1.05, 0.0, 1.0));

          alpha = (inkBody * (0.76 + 0.12 * inkNoise) + caustVeins * 0.25 +
                   outerSurf * 0.92 + innerLaceCurl * 0.62 + leadSurf * 0.88) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.94);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(corrCol, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 9 (Matriarch 3A · INK-WELL FOAM CRATER — 1:1 ORGANIC OPTION A):
        // ZERO smooth neon-purple laser circles!
        // Organically scalloped deep violet-black ink crater (#110522 -> #38105e)
        // + dense, ragged milky-white/lavender seafoam crown with marbled foam
        // tendrils bleeding inward + ONE soft organic inward foam timing wave!
        // ------------------------------------------------------------------
        if (uStyleKind > 8.5 && uStyleKind < 9.5 && uShape < 0.5) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;
          float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;
          float radM = max(4.0, uWorldRadius);
          // Quad is scaled by 1.16x so organically scalloped foam lobes never touch quad edges!
          float worldR = r * radM * 1.16;
          vec2 wp = p * radM * 1.16;

          // Multi-lobe organic irregular crater rim (like boiling ocean ink in vfx3 Option A!)
          float rimWarp = sin(ang * 5.0 + 0.7 + uTime * 0.35) * 0.58 +
                          cos(ang * 8.0 - 1.2 - uTime * 0.50) * 0.36 +
                          (fbm3(vec2(cos(ang) * 2.6 + uTime * 0.28, sin(ang) * 2.6 - uTime * 0.24)) - 0.5) * 1.55;
          float effRadM = radM * 0.96 + rimWarp;
          float distFromRimM = effRadM - worldR; // >0 inside crater, ~0 at foam crown, <0 outside

          // 1. Deep swirling violet-black ink well interior with billowing FBM eddies
          float swirlAng = ang + worldR * 0.16 - uTime * 0.65;
          vec2 inkUv = vec2(cos(swirlAng), sin(swirlAng)) * worldR * 0.24;
          float inkCloudA = fbm3(inkUv + vec2(uTime * 0.25, -uTime * 0.20));
          float inkCloudB = fbm3(wp * 0.34 - vec2(inkCloudA * 1.4, -inkCloudA * 1.1));
          float craterBody = smoothstep(-0.35, 0.85, distFromRimM);

          // 2. Dense, ragged milky-white & pale-lavender seafoam crown + marbled inward foam lace!
          float foamNoise = fbm3(wp * 0.68 - vec2(uTime * 0.4, uTime * 0.35));
          float lace = seafoamLace(wp * 0.52 + vec2(uTime * 0.25, -uTime * 0.2));
          float crownBand = exp(-pow((distFromRimM - 0.25) / 1.05, 2.0));
          float foamCrown = crownBand * smoothstep(0.16, 0.70, foamNoise * 0.72 + lace * 0.65);
          float marbledTendrils = smoothstep(0.4, 2.2, distFromRimM) * (1.0 - smoothstep(2.2, 4.6, distFromRimM)) *
                                  lace * smoothstep(0.32, 0.78, inkCloudB) * 0.78;
          // Delicate outer wispy foam flecks beyond the scalloped crown
          float outerSpray = exp(-pow((distFromRimM + 0.85) / 0.85, 2.0)) *
                             smoothstep(0.58, 0.86, foamNoise * 0.8 + lace * 0.45);

          // 3. ONE wispy, organically warped lavender-white foam timing ripple converging inward!
          float convergeM = mix(effRadM - 1.35, 1.5, clamp(uProgress, 0.0, 1.0)) + (inkCloudA - 0.5) * 0.95;
          float timingRipple = exp(-pow((worldR - convergeM) / 0.52, 2.0)) *
                               smoothstep(0.5, 1.6, distFromRimM) * (0.48 + 0.52 * lace);

          vec3 abyssVoid = vec3(0.07, 0.02, 0.14);
          vec3 darkPlum = vec3(0.24, 0.08, 0.40);
          vec3 softViolet = vec3(0.46, 0.22, 0.64);
          vec3 lavenderFoam = vec3(0.84, 0.74, 0.96);
          vec3 milkyWhite = vec3(0.98, 0.96, 1.0);

          vec3 craterCol = mix(abyssVoid, darkPlum, clamp(inkCloudA * 0.75 + inkCloudB * 0.35, 0.0, 1.0));
          craterCol = mix(craterCol, softViolet, clamp(marbledTendrils * 0.85 + timingRipple * 0.45, 0.0, 1.0));
          craterCol = mix(craterCol, lavenderFoam, clamp(foamCrown * 0.85 + marbledTendrils * 0.65 + timingRipple * 0.72, 0.0, 1.0));
          craterCol = mix(craterCol, milkyWhite, clamp(foamCrown * foamNoise * 1.15 + outerSpray * 0.95 + timingRipple * lace * 0.65, 0.0, 1.0));

          alpha = (craterBody * (0.76 + 0.14 * inkCloudB) + foamCrown * 0.94 +
                   marbledTendrils * 0.55 + timingRipple * 0.72 + outerSpray * 0.65) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.95);
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(craterCol, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 10 (Matriarch 4A · GOLDEN MAELSTROM SIPHON — 1:1 ORGANIC OPTION A):
        // ZERO YELLOW DISC! ZERO YELLOW OUTER CIRCLE!
        // Background outside the flowing streams is 100% transparent real ocean (alpha = 0.0)!
        // ONLY 5 organically curved, tapered liquid-gold water-current ribbons
        // swirling gracefully from the open ocean right into the Matriarch!
        // ------------------------------------------------------------------
        if (uStyleKind > 9.5 && uStyleKind < 10.5 && uShape < 0.5) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 0.98 || r < 0.05) discard;
          float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;
          float radM = max(6.0, uWorldRadius);
          vec2 wp = p * radM;

          // Organic domain-warped logarithmic spiral coordinates (5 flowing liquid-gold streams!)
          // Accelerates smoothly as uProgress approaches 1.0 so detonation timing is crystal-clear!
          float prog = clamp(uProgress, 0.0, 1.0);
          float flowWarp = (fbm3(wp * 0.14 + vec2(uTime * 0.35, -uTime * 0.28)) - 0.5) * 0.52;
          float swirlSpeed = 0.55 + prog * 1.15;
          float spiralTheta = ang + log(max(0.06, r)) * 2.05 - uTime * swirlSpeed + flowWarp;

          float numStreams = 5.0;
          float sector = 6.2831853 / numStreams;
          float streamIdx = floor(mod(spiralTheta + 6.2831853 * 8.0, 6.2831853) / sector);
          float localAng = mod(spiralTheta + sector * 0.5, sector) - sector * 0.5;
          // Arc distance from nearest golden stream centerline in normalized angular units
          float normDist = abs(localAng) / (sector * 0.5); // 0 on ribbon spine, 1 midway between streams

          // Staggered wispy outer tail termination per stream -> ZERO circular outer boundary!
          float tailNoise = (fbm3(vec2(streamIdx * 3.7 + r * 3.5, ang * 2.2 - uTime * 1.4)) - 0.5) * 0.18;
          float maxStreamR = 0.80 + 0.14 * sin(streamIdx * 2.4 + 0.6) + tailNoise;
          float outerTaper = smoothstep(maxStreamR, maxStreamR - 0.30, r);
          float innerTaper = smoothstep(0.05, 0.16, r);
          // Ribbon widens lushly in mid-reach like flowing golden silk currents and tapers to feathered wisps!
          float ribbonHalfW = mix(0.32, 0.12, smoothstep(0.22, maxStreamR, r)) * (0.80 + 0.36 * fbm3(wp * 0.26 - vec2(uTime * 0.5)));

          float ribbonSoft = exp(-pow(normDist / max(0.05, ribbonHalfW * 1.55), 2.0)) * outerTaper * innerTaper;
          float ribbonCore = exp(-pow(normDist / max(0.03, ribbonHalfW * 0.54), 2.0)) * outerTaper * innerTaper;

          // Silky internal liquid-gold current filaments flowing INWARD toward the Matriarch!
          float inwardSpeed = 2.8 + prog * 3.4;
          float inwardFlow = fbm3(vec2(normDist * 4.5, r * 7.5 + uTime * inwardSpeed + streamIdx * 2.1));
          float silkFilaments = smoothstep(0.36, 0.84, inwardFlow) * ribbonSoft;
          float hotThread = smoothstep(0.45, 0.88, fbm3(vec2(normDist * 8.0, r * 11.0 + uTime * (inwardSpeed + 1.4)))) * ribbonCore;

          // Contracting luminous ivory-gold charge surge riding INWARD along the 5 streams (0 -> 1 countdown!)
          float chargeR = mix(0.86, 0.13, prog);
          float chargeSurge = exp(-pow((r - chargeR) / 0.11, 2.0)) * (ribbonSoft * 0.72 + ribbonCore * 0.95) * (0.35 + 0.65 * prog);

          // Subtle shimmering golden spray specks drifting inward along the currents
          float goldSparkles = smoothstep(0.74, 0.93, vnoise(wp * 0.95 + vec2(cos(ang) * uTime * 2.2, sin(ang) * uTime * 2.2))) *
                               exp(-pow(normDist / max(0.08, ribbonHalfW * 2.2), 2.0)) * outerTaper * innerTaper;

          float pulseFreq = mix(7.0, 15.0, smoothstep(0.55, 1.0, prog));
          float pulse = (0.88 + 0.12 * sin(uTime * pulseFreq + r * 4.0)) * (0.94 + 0.24 * prog);
          vec3 amberGlow = vec3(0.92, 0.58, 0.14);
          vec3 liquidGold = vec3(1.0, 0.82, 0.34);
          vec3 ivoryCore = vec3(1.0, 0.98, 0.86);

          col = mix(amberGlow, liquidGold, clamp(silkFilaments * 0.95 + ribbonCore * 0.55 + chargeSurge * 0.45, 0.0, 1.0));
          col = mix(col, ivoryCore, clamp(ribbonCore * 0.72 + hotThread * 0.95 + chargeSurge * 0.92 + goldSparkles, 0.0, 1.0));

          // Strictly ZERO background disc / ZERO outer ring: only the 5 flowing golden currents!
          alpha = (ribbonSoft * 0.42 + silkFilaments * 0.46 + ribbonCore * 0.52 + hotThread * 0.42 + chargeSurge * 0.78 + goldSparkles * 0.85) * pulse * uIntensity;
          alpha = clamp(alpha, 0.0, 0.95);
          if (alpha < 0.018) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 11 (Matriarch P2 · EMERGENT OUTER TENTACLE — WORLD-METER LINE, 14.8m x 3.8m):
        // 0.35m slim white-coral foam rails + translucent teal-coral whip wave!
        // ------------------------------------------------------------------
        if (uStyleKind > 10.5 && uShape > 0.5 && uShape < 1.5) {
          float sx = vUv.x * 2.0 - 1.0;
          float along = vUv.y;
          float lenM = max(4.0, uWorldLength);
          float halfWM = max(0.8, uWorldWidth * 0.5);
          float worldAlongM = along * lenM;
          float worldAcrossM = abs(sx) * halfWM;
          float edgeWaveM = (fbm2(vec2(worldAlongM * 0.52 - uTime * 3.4, sx * 2.6)) - 0.5) * 0.16;
          float distFromSideM = halfWM - worldAcrossM + edgeWaveM;

          float endMask = smoothstep(0.0, 0.65, worldAlongM) * (1.0 - smoothstep(lenM - 0.75, lenM, worldAlongM));
          float laneBody = smoothstep(-0.10, 0.18, distFromSideM) * endMask;
          if (laneBody <= 0.004) discard;

          float sideFoam = smoothstep(-0.08, 0.10, distFromSideM) * (1.0 - smoothstep(0.26, 0.44, distFromSideM)) * endMask;
          float sideWhite = smoothstep(-0.02, 0.08, distFromSideM) * (1.0 - smoothstep(0.18, 0.30, distFromSideM)) * endMask;
          float sweepM = clamp(uProgress, 0.0, 1.0) * lenM;
          float sweepFill = (1.0 - smoothstep(sweepM - 1.1, sweepM + 0.5, worldAlongM)) * laneBody;
          float sweepFront = exp(-pow((worldAlongM - sweepM) / 0.68, 2.0)) * laneBody;
          float ripples = fbm2(vec2(worldAcrossM * 1.4, worldAlongM * 0.55 - uTime * 4.8));

          vec3 tealCoral = vec3(0.16, 0.34, 0.40);
          vec3 coralRed = vec3(1.0, 0.32, 0.30);
          vec3 foamWhite = vec3(1.0, 0.96, 0.92);

          col = mix(tealCoral, coralRed, clamp(ripples * 0.45 + sweepFill * 0.55, 0.0, 1.0));
          col = mix(col, coralRed, clamp(sideFoam * 0.92, 0.0, 1.0));
          col = mix(col, foamWhite, clamp(sideWhite * 0.90 + sweepFront * 0.78, 0.0, 1.0));
          alpha = (laneBody * (0.28 + sweepFill * 0.22) + sweepFront * 0.60 + sideFoam * 0.88) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.92);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 1A (1C CONE — Rev. 4 WORLD-METER REWRITE):
        // All edge widths & tooth depths computed in REAL METERS via uWorldRadius!
        // - Slim wavy coral-white foam side edges (~0.55m wide, NOT chunky 2.5m bars!)
        // - Fine proportional row of 11 razor-sharp shark teeth (~1.25m deep!)
        // - Translucent calm dark-turquoise interior (reef floor clearly visible!)
        //   + crisp fast-flowing white streamlines + subtle 0->100% coral surge fill wave!
        // ------------------------------------------------------------------
        if (uStyleKind > 0.5 && uStyleKind < 1.5 && uShape > 1.5) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0 || r < 0.05) discard;
          float ang = atan(p.x, p.y); // 0 along +Y forward, -halfAng..+halfAng across cone
          float halfAng = max(0.14, uConeHalfAngle);
          float sx = ang / halfAng; // -1..+1 across fan width
          float radM = max(6.0, uWorldRadius);
          float worldR = r * radM;
          // Real distance in meters inward from left/right cone edges at this radius
          float arcHalfWM = max(0.9, worldR * halfAng);
          float distFromSideM = (1.0 - abs(sx)) * arcHalfWM;
          float edgeWaveM = (fbm2(vec2(worldR * 0.42 - uTime * 2.4, sx * 3.0)) - 0.5) * 0.34;
          float dEdgeM = distFromSideM + edgeWaveM;

          float bowFade = smoothstep(2.0, 4.2, worldR);
          float outerCut = 1.0 - smoothstep(radM - 0.14, radM + 0.04, worldR);
          float radialMask = bowFade * outerCut;
          float insideCone = smoothstep(-0.16, 0.24, dEdgeM) * radialMask;
          if (insideCone <= 0.004 && worldR < radM - 2.0) discard;

          // 1. Slim organic wavy coral-white foam side rails (~0.55m wide in real world meters!)
          float slimSideFoam = smoothstep(-0.14, 0.14, dEdgeM) * (1.0 - smoothstep(0.42, 0.72, dEdgeM)) * radialMask;
          float slimSideCore = smoothstep(-0.04, 0.16, dEdgeM) * (1.0 - smoothstep(0.28, 0.48, dEdgeM)) * radialMask;

          // 2. Calm translucent dark-turquoise underwater slipstream + crisp fast-flowing white streaks
          float innerTurb = fbm2(vec2(sx * 4.5, worldR * 0.48 - uTime * 4.4));
          float streakA = smoothstep(0.62, 0.90, fbm2(vec2(sx * 9.5, worldR * 0.62 - uTime * 6.8)));
          float streakB = smoothstep(0.56, 0.86, sin(worldR * 1.45 - uTime * 12.5 + innerTurb * 3.2) * 0.5 + 0.5);
          float streamlines = streakA * streakB * smoothstep(0.35, 1.4, dEdgeM) * radialMask;

          // 3. Subtle 0% -> 100% coral surge fill wave sweeping from bow to outer tooth rim!
          float toothDepthM = 1.25;
          float toothBaseM = radM - toothDepthM;
          float sweepM = mix(3.0, toothBaseM, clamp(uProgress, 0.0, 1.0));
          float fillSweep = (1.0 - smoothstep(sweepM - 1.6, sweepM + 0.8, worldR)) * insideCone;
          float fillWaveFront = exp(-pow((worldR - sweepM) / 0.85, 2.0)) * insideCone;

          // 4. Fine proportional row of 11 razor-sharp glowing shark teeth (~1.25m deep!) along outer arc!
          float toothSpan = smoothstep(1.01, 0.95, abs(sx));
          float toothPhase = (sx * 0.5 + 0.5) * 11.0;
          float toothTri = 1.0 - abs(fract(toothPhase) * 2.0 - 1.0); // 11 sleek sharp shark teeth
          float toothTipM = toothBaseM + toothDepthM * 0.96 * toothTri;
          float inTooth = toothSpan * smoothstep(toothBaseM - 0.16, toothBaseM + 0.08, worldR) *
                          (1.0 - smoothstep(toothTipM - 0.09, toothTipM + 0.09, worldR));
          float toothHotCore = toothSpan * smoothstep(toothBaseM + 0.04, toothBaseM + 0.28, worldR) *
                               (1.0 - smoothstep(toothTipM - 0.26, toothTipM - 0.04, worldR));
          float jawArcGlow = toothSpan * exp(-pow((worldR - toothBaseM) / 0.52, 2.0));
          float bitePulse = 0.84 + 0.16 * sin(uTime * 15.0);

          vec3 darkTurquoise = vec3(0.03, 0.23, 0.34);
          vec3 coralRed = vec3(1.0, 0.28, 0.26);
          vec3 warmCoral = vec3(1.0, 0.58, 0.38);
          vec3 foamWhite = vec3(1.0, 0.96, 0.92);

          vec3 slipCol = mix(darkTurquoise, vec3(0.12, 0.42, 0.50), innerTurb * 0.65);
          slipCol = mix(slipCol, coralRed, fillSweep * 0.36 + fillWaveFront * 0.45);
          slipCol = mix(slipCol, vec3(0.90, 0.99, 1.0), streamlines * 0.72);
          slipCol = mix(slipCol, coralRed, clamp(slimSideFoam * 1.15, 0.0, 1.0));
          slipCol = mix(slipCol, foamWhite, clamp(slimSideCore * 0.72, 0.0, 1.0));
          slipCol = mix(slipCol, warmCoral, jawArcGlow * 0.78 * bitePulse);
          slipCol = mix(slipCol, coralRed, clamp(inTooth * 0.85, 0.0, 1.0));
          slipCol = mix(slipCol, foamWhite, clamp(toothHotCore * 0.96 + inTooth * 0.42, 0.0, 1.0));

          col = slipCol;
          alpha = (insideCone * (0.28 + fillSweep * 0.16) + slimSideFoam * 0.82 + streamlines * 0.36 +
                   fillWaveFront * 0.42 + jawArcGlow * 0.56 * bitePulse + inTooth * 0.94) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.92);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 1B (1C LINE fallback): Shark Current & Bite Zone (LINE)
        // ------------------------------------------------------------------
        if (uStyleKind > 0.5 && uStyleKind < 1.5 && uShape > 0.5 && uShape < 1.5) {
          float sx = vUv.x * 2.0 - 1.0; // -1..+1 across lane
          float along = vUv.y;          // 0 (boss) -> 1 (lunge tip)
          float edgeNoise = (fbm2(vec2(along * 6.5 - uTime * 2.4, sx * 2.5)) - 0.5) * 0.24;
          // Taper gently near start and curve inward into jaw arc at the tip
          float widthProfile = mix(0.76, 0.90, smoothstep(0.0, 0.22, along)) * (1.0 - 0.14 * smoothstep(0.76, 1.0, along));
          float across = abs(sx) / max(0.25, widthProfile) + edgeNoise;

          float endMask = smoothstep(0.0, 0.06, along) * (1.0 - smoothstep(0.95, 1.0, along));
          float laneBody = (1.0 - smoothstep(0.72, 0.98, across)) * endMask;
          if (laneBody <= 0.004 && along < 0.65) discard;

          // Wavy coral-red glowing foam border rails
          float outerFoam = smoothstep(0.58, 0.80, across) * (1.0 - smoothstep(0.88, 1.03, across)) * endMask;
          float innerTurbulence = fbm2(vec2(sx * 3.8, along * 9.0 - uTime * 4.8));
          // Flowing white-aqua slipstream streaks
          float streakA = smoothstep(0.62, 0.90, fbm2(vec2(sx * 7.5, along * 11.0 - uTime * 6.5)));
          float streakB = smoothstep(0.55, 0.85, sin((along * 18.0 - uTime * 11.0) + innerTurbulence * 4.0) * 0.5 + 0.5);
          float streamlines = streakA * streakB * (1.0 - smoothstep(0.0, 0.78, across)) * endMask;

          // Forward surge fill sweep along the current
          float fillSweep = smoothstep(uProgress + 0.08, max(0.0, uProgress - 0.10), along) * laneBody;
          float fillFront = smoothstep(0.08, 0.0, abs(along - uProgress)) * laneBody;

          // 7 serrated glowing triangular shark teeth arranged along curved jaw arc at endpoint!
          float jawCurveY = 0.865 - 0.105 * sx * sx;
          float toothPhase = (sx * 0.5 + 0.5) * 7.0;
          float toothTri = 1.0 - abs(fract(toothPhase) * 2.0 - 1.0); // 0..1 sawtooth for 7 sharp teeth
          float toothBase = jawCurveY - 0.015;
          float toothTip = jawCurveY + 0.075 * toothTri;
          float inToothBand = step(abs(sx), 0.78) * smoothstep(toothBase - 0.022, toothBase + 0.008, along) *
                              (1.0 - smoothstep(toothTip - 0.012, toothTip + 0.014, along));
          float jawRimGlow = step(abs(sx), 0.84) * exp(-pow((along - jawCurveY) / 0.048, 2.0));
          float bitePulse = 0.78 + 0.22 * sin(uTime * 16.0);

          vec3 darkTurquoise = vec3(0.03, 0.24, 0.34);
          vec3 coralRed = vec3(1.0, 0.24, 0.26);
          vec3 hotCoral = vec3(1.0, 0.56, 0.36);
          vec3 toothWhite = vec3(1.0, 0.97, 0.88);

          vec3 slipCol = mix(darkTurquoise, vec3(0.14, 0.44, 0.50), innerTurbulence * 0.7);
          slipCol = mix(slipCol, coralRed * 0.82, fillSweep * 0.52);
          slipCol = mix(slipCol, vec3(0.86, 0.98, 1.0), streamlines * 0.78);
          slipCol = mix(slipCol, mix(coralRed, hotCoral, innerTurbulence), clamp(outerFoam * 1.15 + fillFront * 0.75, 0.0, 1.0));
          slipCol = mix(slipCol, hotCoral, jawRimGlow * 0.75 * bitePulse);
          slipCol = mix(slipCol, toothWhite, clamp(inToothBand * 0.96, 0.0, 1.0));

          col = slipCol;
          alpha = (laneBody * 0.58 + outerFoam * 0.88 + streamlines * 0.42 + fillFront * 0.55 + jawRimGlow * 0.65 * bitePulse + inToothBand * 0.95) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.94);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 2 (2F): Organic Underwater Caustic Fan-Shot Lanes (LINE)
        // Voronoi cellular orange-coral underwater caustics + soft feathered
        // FBM edges + foaming luminous impact ripple ring at tip!
        // ------------------------------------------------------------------
        if (uStyleKind > 1.5 && uStyleKind < 2.5 && uShape > 0.5 && uShape < 1.5) {
          float sx = vUv.x * 2.0 - 1.0;
          float along = vUv.y;
          float edgeWobble = (fbm2(vec2(sx * 2.2, along * 7.5 - uTime * 2.8)) - 0.5) * 0.26;
          float across = abs(sx) + edgeWobble;
          float endFade = smoothstep(0.0, 0.08, along) * (1.0 - smoothstep(0.92, 1.0, along));
          float softLane = (1.0 - smoothstep(0.18, 0.92, across)) * endFade;

          // Organic Voronoi underwater caustics flowing along the shot ray
          float caustA = voronoiEdge(vec2(sx * 2.8, along * 8.5 - uTime * 3.4));
          float caustB = fbm2(vec2(sx * 4.0 + 2.1, along * 10.0 - uTime * 4.5));
          float causticWeb = clamp(caustA * 0.85 + caustB * 0.35, 0.0, 1.0) * softLane;
          float centerGlow = (1.0 - smoothstep(0.0, 0.55, across)) * endFade;
          float sweep = smoothstep(uProgress + 0.08, max(0.0, uProgress - 0.08), along) * softLane;

          // Foaming luminous impact ring near tip of lane
          vec2 tipP = vec2(sx * 1.15, (along - 0.88) * 7.2);
          float tipR = length(tipP);
          float tipFoamRing = smoothstep(0.45, 0.72, tipR) * (1.0 - smoothstep(0.76, 1.02, tipR)) *
                              (0.75 + 0.25 * fbm2(tipP * 4.0 + uTime * 3.0));

          vec3 warmCoral = vec3(1.0, 0.36, 0.16);
          vec3 sunlitAmber = vec3(1.0, 0.78, 0.32);
          vec3 seaFoam = vec3(1.0, 0.96, 0.86);

          col = mix(warmCoral, sunlitAmber, clamp(causticWeb * 0.85 + sweep * 0.35, 0.0, 1.0));
          col = mix(col, seaFoam, clamp(caustA * centerGlow * 0.65 + tipFoamRing * 0.90, 0.0, 1.0));

          alpha = (centerGlow * 0.32 + causticWeb * 0.78 + sweep * 0.28 + tipFoamRing * 0.86) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.88);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 6 (4F-Mitte): SINGLE Center Harpoon Pull-Chevron Strip (LINE)
        // Strictly ONE clean center coral-white <<< chevron lane (NEVER 3!).
        // ------------------------------------------------------------------
        if (uStyleKind > 5.5 && uShape > 0.5 && uShape < 1.5) {
          float sx = vUv.x * 2.0 - 1.0;
          float along = vUv.y;
          float across = abs(sx);
          float endFade = smoothstep(0.0, 0.06, along) * (1.0 - smoothstep(0.92, 1.0, along));
          float foamWobble = (fbm2(vec2(sx * 3.0, along * 9.0 - uTime * 4.0)) - 0.5) * 0.14;
          float stripMask = (1.0 - smoothstep(0.54, 0.84, across + foamWobble)) * endFade;

          // Crisp bold coral-white chevrons pointing along +Y (toward pull target / kegs!)
          float chevCoord = fract(along * 6.5 - across * 0.95 - uTime * 3.6);
          float chevBody = smoothstep(0.32, 0.44, chevCoord) * (1.0 - smoothstep(0.68, 0.80, chevCoord)) *
                           (1.0 - smoothstep(0.46, 0.66, across)) * endFade;
          float chevOutline = smoothstep(0.24, 0.36, chevCoord) * (1.0 - smoothstep(0.74, 0.88, chevCoord)) *
                              (1.0 - smoothstep(0.52, 0.72, across)) * endFade;
          float softFoamEdge = smoothstep(0.42, 0.66, across + foamWobble) * (1.0 - smoothstep(0.72, 0.92, across + foamWobble)) * endFade;

          vec3 coral = vec3(1.0, 0.28, 0.24);
          vec3 whiteGold = vec3(1.0, 0.96, 0.88);
          col = mix(coral, whiteGold, clamp(chevBody * 0.88 + softFoamEdge * 0.35, 0.0, 1.0));
          alpha = (stripMask * 0.22 + softFoamEdge * 0.48 + chevOutline * 0.52 + chevBody * 0.90) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.92);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 5 (Option R2): FOAM-KISSED RING & EMBER PULSE (RING)
        // 100% geometrically CIRCULAR thin luminous white-coral outer ring
        // (ZERO radius wobble!) kissed with fine animated sea-foam sparkles +
        // smooth circular 0->100% expanding gold-orange ember heatwave + bubbles!
        // ------------------------------------------------------------------
        if (uStyleKind > 4.5 && uStyleKind < 5.5 && uShape < 0.5) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;
          float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;

          // 1. Razor-clean 100% geometrically circular outer rim (r in 0.94..0.985, ZERO wobble!)
          float outerCore = smoothstep(0.935, 0.955, r) * (1.0 - smoothstep(0.970, 0.990, r));
          float outerHalo = smoothstep(0.885, 0.955, r) * (1.0 - smoothstep(0.972, 1.0, r)) * 0.44;
          // Fine animated white sea-foam sparkles kissed right onto the circular outer ring!
          float spkA = pow(max(0.0, sin(ang * 22.0 + uTime * 2.6) * cos(ang * 31.0 - uTime * 3.8)), 6.0);
          float spkB = pow(max(0.0, sin(ang * 43.0 - uTime * 4.4)), 8.0);
          float foamSparkles = (spkA * 0.85 + spkB * 0.70) * smoothstep(0.90, 0.96, r) * (1.0 - smoothstep(0.975, 1.0, r));

          // 2. Perfectly circular expanding gold-orange ember heatwave (0% -> 100% fuse countdown!)
          float prog = clamp(uProgress, 0.05, 1.0);
          float pulseR = mix(0.24, 0.935, prog);
          float pulseRing = exp(-pow((r - pulseR) / 0.052, 2.0));
          float pulseSoftGlow = exp(-pow((r - pulseR) / 0.125, 2.0)) * 0.42;
          float innerHeatWash = (1.0 - smoothstep(pulseR - 0.04, pulseR + 0.06, r)) * (0.14 + 0.16 * prog);
          float subtleDiscWash = (1.0 - smoothstep(0.88, 0.96, r)) * 0.07;

          // 3. Delicate rising bubbles around barrel base (r ~ 0.18..0.46)
          float bubRing = smoothstep(0.18, 0.28, r) * (1.0 - smoothstep(0.38, 0.48, r));
          float bubDots = pow(max(0.0, sin(ang * 13.0 + r * 24.0 - uTime * 4.2) * cos(ang * 9.0 - r * 18.0 + uTime * 3.1)), 5.0);
          float bubbles = bubRing * bubDots * 0.62;

          float flash = prog > 0.86 ? (0.76 + 0.24 * sin(uTime * 30.0)) : 1.0;

          vec3 warmCoral = vec3(1.0, 0.46, 0.22);
          vec3 emberGold = vec3(1.0, 0.74, 0.28);
          vec3 outerRimTint = vec3(1.0, 0.94, 0.88);
          vec3 foamWhite = vec3(1.0, 1.0, 1.0);

          vec3 colInner = mix(warmCoral, emberGold, clamp(pulseRing * 0.75 + prog * 0.35, 0.0, 1.0));
          if (prog > 0.86) {
            colInner = mix(colInner, vec3(1.0, 0.96, 0.82), (prog - 0.86) / 0.14 * 0.55);
          }
          vec3 col = colInner;
          col = mix(col, outerRimTint, clamp((outerHalo + outerCore) * 1.15, 0.0, 1.0));
          col = mix(col, foamWhite, clamp(outerCore * 0.72 + foamSparkles * 1.15 + bubbles * 0.85, 0.0, 1.0));

          float alpha = (subtleDiscWash + innerHeatWash + pulseSoftGlow * 0.55 + pulseRing * 0.78 +
                         outerHalo + outerCore * 0.92 + foamSparkles * 0.85 + bubbles * 0.55) * flash * uIntensity;
          alpha = clamp(alpha, 0.0, 0.92);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 3 (5A): Abyssal Deep-Violet Rotating Spiral Vortex (RING)
        // Rotating polar-spiral vortex + lavender-white foam rim + shrinking
        // dark central eye / incoming artillery shell shadow!
        // ------------------------------------------------------------------
        if ((uColorKind > 0.5 && uColorKind < 1.5) || (uStyleKind > 2.5 && uStyleKind < 3.5)) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;
          float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;

          float rimNoise = (fbm2(vec2(cos(ang) * 3.0 + uTime * 0.9, sin(ang) * 3.0)) - 0.5) * 0.09;
          float rw = r + rimNoise;
          float discMask = 1.0 - smoothstep(0.91, 1.0, rw);

          // True rotating logarithmic polar spiral arms (5 arms)
          float spiralAngle = ang * 5.0 + log(max(0.05, r)) * 6.5 - uTime * 4.8;
          float spiralWarp = fbm2(p * 3.8 + vec2(uTime * 0.6, -uTime * 0.5)) * 1.4;
          float spiralArms = smoothstep(0.18, 0.88, 0.5 + 0.5 * sin(spiralAngle + spiralWarp));
          float secondaryArm = smoothstep(0.35, 0.92, 0.5 + 0.5 * sin(spiralAngle * 2.0 - r * 8.0 + uTime * 3.0));

          // Lavender-white foaming outer vortex rim
          float foamRim = smoothstep(0.78, 0.88, rw) * (1.0 - smoothstep(0.92, 1.0, rw)) * (0.72 + 0.28 * fbm2(p * 7.0 - uTime * 2.0));

          // Shrinking dark abyssal eye + timing convergence ring as shell descends!
          float eyeR = mix(0.42, 0.16, clamp(uProgress, 0.0, 1.0));
          float darkEye = 1.0 - smoothstep(eyeR * 0.55, eyeR * 1.25, r);
          float convergeR = mix(0.88, 0.16, clamp(uProgress, 0.0, 1.0));
          float convergeRing = smoothstep(0.065, 0.0, abs(r - convergeR)) * discMask;

          vec3 abyssalIndigo = vec3(0.10, 0.02, 0.28);
          vec3 deepViolet = vec3(0.42, 0.08, 0.86);
          vec3 neonMagenta = vec3(0.86, 0.28, 1.0);
          vec3 lavenderFoam = vec3(0.93, 0.82, 1.0);

          vec3 vortexCol = mix(abyssalIndigo, deepViolet, spiralArms * 0.85);
          vortexCol = mix(vortexCol, neonMagenta, clamp(secondaryArm * 0.65 * (1.0 - darkEye) + convergeRing * 0.85, 0.0, 1.0));
          vortexCol = mix(vortexCol, vec3(0.05, 0.01, 0.14), darkEye * 0.82);
          vortexCol = mix(vortexCol, lavenderFoam, clamp(foamRim * 1.15, 0.0, 1.0));

          col = vortexCol;
          alpha = (discMask * (0.48 + 0.36 * spiralArms) + foamRim * 0.92 + convergeRing * 0.78 + darkEye * 0.45) * uIntensity;
          alpha = clamp(alpha, 0.0, 0.92);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // STYLE 4 (6A): Radiant Amber-Gold Vortex + 8 Razor-Sharp Golden V-Chevrons!
        // Exact polar-sector V-chevron SDF in GLSL (no mushy sine wave!).
        // ------------------------------------------------------------------
        if ((uColorKind > 1.5 || (uStyleKind > 3.5 && uStyleKind < 4.5)) && uShape < 0.5) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;
          float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;

          float rotAng = ang - uTime * 1.65;
          // 8 equal angular sectors (each PI/4 wide)
          float sectorSize = 6.2831853 / 8.0;
          float localAng = mod(rotAng + sectorSize * 0.5, sectorSize) - sectorSize * 0.5;
          // Local tangent coordinate along sector arc (normalized) and radial coordinate
          float tArc = abs(localAng) / (sectorSize * 0.5); // 0 at chevron tip, 1 at sector edge
          // Pointed V-chevron pointing CLOCKWISE / INWARD with sharp crisp apex!
          float chevCenterR = 0.76 - tArc * 0.18;
          float chevDist = abs(r - chevCenterR);
          float sharpChev = (1.0 - smoothstep(0.030, 0.052, chevDist)) * (1.0 - smoothstep(0.62, 0.76, tArc));
          float chevGlow = (1.0 - smoothstep(0.045, 0.11, chevDist)) * (1.0 - smoothstep(0.68, 0.85, tArc));

          // Swirling amber-gold water vortex underneath
          float swirl = 0.5 + 0.5 * sin(ang * 6.0 - uTime * 5.2 + log(max(0.06, r)) * 5.0 + fbm2(p * 3.5) * 1.8);
          float outerRim = smoothstep(0.84, 0.92, r) * (1.0 - smoothstep(0.95, 1.0, r));
          float fillSweep = (1.0 - smoothstep(max(0.0, uProgress - 0.06), uProgress + 0.03, r)) * 0.42;
          float heartbeat = 0.82 + 0.18 * sin(uTime * 14.0);

          vec3 warmAmber = vec3(1.0, 0.54, 0.06);
          vec3 radiantGold = vec3(1.0, 0.84, 0.24);
          vec3 hotIvory = vec3(1.0, 0.98, 0.82);

          col = mix(warmAmber, radiantGold, clamp(swirl * 0.65 + chevGlow * 0.6 + outerRim * 0.5, 0.0, 1.0));
          col = mix(col, hotIvory, clamp(sharpChev * 0.92, 0.0, 1.0));

          float disc = 1.0 - smoothstep(0.92, 1.0, r);
          alpha = (disc * (0.20 + 0.30 * swirl + fillSweep) + outerRim * 0.72 + chevGlow * 0.55 + sharpChev * 0.96) * heartbeat * uIntensity;
          alpha = clamp(alpha, 0.0, 0.94);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // ------------------------------------------------------------------
        // FALLBACK: Standard Organic Ring / Line / Cone (e.g. Sunburst Charge Cone)
        // ------------------------------------------------------------------
        float border = 0.0;
        float fill = 0.0;
        float fillRim = 0.0;
        float mask = 0.0;
        float radialCoord = 0.0;

        if (uShape < 0.5) {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;
          radialCoord = r;
          float wob = (fbm2(p * 4.0 + uTime * 1.4) - 0.5) * 0.07;
          float rw = r + wob;
          mask = 1.0 - smoothstep(0.92, 1.0, rw);
          border = smoothstep(0.78, 0.88, rw) * (1.0 - smoothstep(0.92, 1.0, rw));
          float sweepEdge = clamp(uProgress, 0.03, 0.99);
          fill = (1.0 - smoothstep(max(0.0, sweepEdge - 0.05), sweepEdge + 0.02, rw)) * 0.42;
          fillRim = smoothstep(0.05, 0.0, abs(rw - sweepEdge)) * mask;
        } else if (uShape < 1.5) {
          float across = abs(vUv.x * 2.0 - 1.0);
          float along = vUv.y;
          radialCoord = along;
          mask = (1.0 - smoothstep(0.80, 1.0, across)) * smoothstep(0.0, 0.04, along) * (1.0 - smoothstep(0.94, 1.0, along));
          border = smoothstep(0.66, 0.84, across) * mask;
          fill = smoothstep(uProgress + 0.06, max(0.0, uProgress - 0.05), along) * mask * 0.45;
          fillRim = smoothstep(0.06, 0.0, abs(along - uProgress)) * mask;
        } else {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0 || r < 0.04) discard;
          radialCoord = r;
          float a = abs(atan(p.x, p.y));
          float halfAng = max(0.08, uConeHalfAngle);
          float angMask = 1.0 - smoothstep(halfAng - 0.05, halfAng + 0.02, a);
          mask = angMask * (1.0 - smoothstep(0.92, 1.0, r));
          float arcRim = smoothstep(0.78, 0.88, r) * (1.0 - smoothstep(0.92, 1.0, r));
          float sideEdge = smoothstep(halfAng - 0.09, halfAng - 0.02, a) * angMask;
          border = max(arcRim, sideEdge * 0.85) * mask;
          fill = (1.0 - smoothstep(max(0.0, uProgress - 0.06), uProgress + 0.04, r)) * mask * 0.40;
          fillRim = smoothstep(0.05, 0.0, abs(r - uProgress)) * mask;
        }

        if (mask <= 0.005) discard;
        if (uColorKind > 1.5) {
          col = mix(vec3(1.0, 0.62, 0.12), vec3(1.0, 0.94, 0.56), clamp(fillRim * 0.7 + border * 0.4, 0.0, 1.0));
        } else {
          float pulse = 0.78 + 0.22 * sin(uTime * 11.0 - radialCoord * 8.0);
          col = mix(vec3(1.0, 0.30, 0.26), vec3(1.0, 0.64, 0.36), clamp(uProgress * 0.55 + border * 0.45, 0.0, 1.0));
          fill *= pulse;
        }
        alpha = clamp((border * 0.80 + fill + fillRim * 0.55 + mask * 0.12) * uIntensity, 0.0, 0.88);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function $n(){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 0.99 || r < 0.34) discard;
        float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;
        float wob = sin(ang * 3.0 - uTime * 2.4) * 0.022 + cos(ang * 5.0 + uTime * 3.1) * 0.014;
        float rw = r + wob;

        // 3 soft organically undulating concentric aqua water ripples expanding gently outward
        float phase = fract(uTime * 0.55);
        float r1 = mix(0.42, 0.94, phase);
        float r2 = mix(0.42, 0.94, fract(phase + 0.333));
        float r3 = mix(0.42, 0.94, fract(phase + 0.666));
        float w1 = exp(-pow((rw - r1) / 0.042, 2.0)) * (1.0 - smoothstep(0.76, 0.96, r1));
        float w2 = exp(-pow((rw - r2) / 0.045, 2.0)) * (1.0 - smoothstep(0.76, 0.96, r2));
        float w3 = exp(-pow((rw - r3) / 0.048, 2.0)) * (1.0 - smoothstep(0.76, 0.96, r3));
        float steadyRing = exp(-pow((rw - 0.72) / 0.055, 2.0)) * 0.72 +
                           exp(-pow((rw - 0.56) / 0.048, 2.0)) * 0.58;
        float mistHalo = exp(-pow((rw - 0.66) / 0.16, 2.0)) * 0.32;
        // Soft specular water arcs (organic shimmer, NOT mechanical ticks!)
        float shimmer = 0.72 + 0.28 * sin(ang * 2.0 - uTime * 3.2 + r * 6.0);

        vec3 deepAqua = vec3(0.14, 0.78, 0.98);
        vec3 brightCyan = vec3(0.46, 0.96, 1.0);
        vec3 foamCore = vec3(0.90, 1.0, 1.0);
        float rings = clamp((w1 + w2 + w3) * 0.85 + steadyRing, 0.0, 1.35);
        vec3 col = mix(deepAqua, brightCyan, clamp(rings * 0.75 + mistHalo, 0.0, 1.0));
        col = mix(col, foamCore, clamp((rings - 0.55) * 1.15 * shimmer, 0.0, 1.0));
        float alpha = clamp((rings * 0.82 + mistHalo) * shimmer * uIntensity, 0.0, 0.94);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function er(e,t,n){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new y(e)},uColorMid:{value:new y(t)},uColorEdge:{value:new y(n)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorHot;
      uniform vec3 uColorMid;
      uniform vec3 uColorEdge;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;

      void main() {
        float along = clamp(vUv.y, 0.0, 1.0); // 0 = hot source, 1 = wispy trailing tip
        float ndv = abs(dot(normalize(vNormalV), normalize(vViewPos)));
        float softEdge = pow(clamp(ndv, 0.0, 1.0), 1.15);
        float tongue = 0.68 + 0.32 * sin(vUv.x * 25.1327 - along * 11.0 + uTime * 22.0) *
                                     cos(along * 8.5 - uTime * 16.0);
        float headFade = smoothstep(0.0, 0.14, along);
        float tailFade = pow(max(0.0, 1.0 - along), 1.55);
        float alpha = headFade * tailFade * softEdge * tongue * 0.88 * uIntensity;
        if (alpha < 0.01) discard;
        vec3 col = mix(uColorHot, uColorMid, smoothstep(0.05, 0.48, along));
        col = mix(col, uColorEdge, smoothstep(0.45, 0.92, along));
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
      }
    `})}function tr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        // vUv.x = 0 (tail) -> 1 (shark jet nozzle); vUv.y = 0..1 across width
        float across = abs(vUv.y * 2.0 - 1.0);
        float along = vUv.x;
        float core = 1.0 - smoothstep(0.0, 0.42, across);
        float halo = 1.0 - smoothstep(0.25, 0.98, across);
        float flameRipple = 0.72 + 0.28 * sin(along * 18.0 - uTime * 24.0 + across * 4.0);
        float fadeTail = smoothstep(0.0, 0.38, along) * (1.0 - smoothstep(0.94, 1.0, along));
        vec3 coralFlame = vec3(1.0, 0.34, 0.14);
        vec3 goldPlasma = vec3(1.0, 0.84, 0.30);
        vec3 hotCore = vec3(1.0, 0.98, 0.86);
        vec3 col = mix(coralFlame, goldPlasma, clamp(along * 0.7 + core * 0.4, 0.0, 1.0));
        col = mix(col, hotCore, core * along * 0.75);
        float alpha = clamp((core * 0.88 + halo * 0.46) * flameRipple * fadeTail * uIntensity, 0.0, 0.94);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function nr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uPerfect;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.01) discard;
        float sx = vUv.x * 2.0 - 1.0;
        float across = abs(sx);
        // vUv.y = 1.0 near boat stern, 0.0 at trailing wake tail
        float along = vUv.y;
        float trailDist = clamp(1.0 - along, 0.0, 1.0);

        // Bold V-shaped spreading hydroplane wing-spray rails fanning behind the hull (100% NaN-free!)
        float vCenter = mix(0.20, 0.78, sqrt(trailDist));
        float waveWobble = sin(along * 18.0 + uTime * 28.0) * 0.036;
        float railDist = abs(across - (vCenter + waveWobble));
        float railNorm = railDist / mix(0.11, 0.16, trailDist);
        float wingRail = exp(-(railNorm * railNorm));
        float coreNorm = railDist / 0.052;
        float wingCore = exp(-(coreNorm * coreNorm));

        // Central rushing hydro-jet slipstream streaks
        float centerMask = 1.0 - smoothstep(0.0, vCenter + 0.08, across);
        float streakA = smoothstep(0.25, 0.85, sin(along * 32.0 + uTime * 44.0 + across * 14.0) * 0.5 + 0.5);
        float streakB = smoothstep(0.35, 0.90, cos(along * 20.0 + uTime * 34.0 - across * 22.0) * 0.5 + 0.5);
        float innerJet = centerMask * (0.42 + 0.58 * streakA * streakB);

        float fadeEnds = smoothstep(0.0, 0.22, along) * (1.0 - smoothstep(0.88, 1.0, along));

        vec3 deepAqua = vec3(0.02, 0.78, 0.98);
        vec3 brightAqua = vec3(0.24, 0.96, 1.0);
        vec3 deepGold = vec3(0.96, 0.66, 0.08);
        vec3 brightGold = vec3(1.0, 0.90, 0.36);
        vec3 midTint = mix(deepAqua, deepGold, clamp(uPerfect, 0.0, 1.0));
        vec3 hiTint = mix(brightAqua, brightGold, clamp(uPerfect, 0.0, 1.0));
        vec3 whiteFoam = vec3(0.96, 1.0, 1.0);

        vec3 col = mix(midTint, hiTint, clamp(innerJet * 0.75 + wingRail * 0.55, 0.0, 1.0));
        col = mix(col, whiteFoam, clamp(wingCore * 0.88 + streakA * streakB * 0.45, 0.0, 1.0));
        float alpha = clamp((wingRail * 0.96 + wingCore * 0.55 + innerJet * 0.68) * fadeEnds * uIntensity, 0.0, 0.94);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function rr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uPerfect;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        // Boat bow points along +Y in plane UV; crisp teardrop slipstream shield around hull (100% NaN-free!)
        vec2 ep = vec2(p.x * 1.25, p.y * 0.94);
        float r = length(ep);
        if (r >= 1.0 || r < 0.22) discard;
        float ang = atan(ep.y, ep.x);

        float wob = sin(ang * 4.0 - uTime * 14.0) * 0.026 + cos(ang * 6.0 + uTime * 10.0) * 0.016;
        float rw = r + wob;
        float dRing = (rw - 0.70) / 0.095;
        float hullRing = exp(-(dRing * dRing));
        float dMist = (rw - 0.78) / 0.17;
        float outerMist = exp(-(dMist * dMist)) * 0.52;
        // Bright bow-cutting crescent along front half (p.y > -0.25)
        float bowBoost = smoothstep(-0.25, 0.75, p.y);
        float dBow = (rw - 0.76) / 0.068;
        float bowArc = exp(-(dBow * dBow)) * bowBoost * 0.98;
        float shimmer = 0.82 + 0.18 * sin(ang * 10.0 - uTime * 22.0);

        vec3 aquaEdge = vec3(0.02, 0.84, 1.0);
        vec3 goldEdge = vec3(1.0, 0.78, 0.16);
        vec3 core = vec3(0.95, 1.0, 1.0);
        vec3 edgeTint = mix(aquaEdge, goldEdge, clamp(uPerfect, 0.0, 1.0));

        vec3 col = mix(edgeTint, core, clamp(bowArc * 0.78 + hullRing * 0.42, 0.0, 1.0));
        float alpha = clamp((hullRing * 0.84 + outerMist + bowArc) * shimmer * uIntensity, 0.0, 0.94);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function ir(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uTurnSign:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uTurnSign;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        // Curved stern drift arc sweeping behind the boat
        float r = length(p);
        if (r >= 1.0 || r < 0.24) discard;
        float ang = atan(p.y, p.x * uTurnSign);
        float arcBand = smoothstep(0.35, 0.62, r) * (1.0 - smoothstep(0.76, 0.98, r));
        float sweepMask = smoothstep(-1.4, -0.3, ang) * (1.0 - smoothstep(1.1, 2.0, ang));
        float foam = 0.55 + 0.45 * sin(r * 18.0 - uTime * 16.0 + ang * 6.0);
        float env = sin(clamp(uProgress, 0.0, 1.0) * 3.14159);

        vec3 col = mix(vec3(0.56, 0.96, 1.0), vec3(1.0, 0.99, 0.95), foam * 0.72);
        float alpha = clamp(arcBand * sweepMask * foam * env * 0.82, 0.0, 0.84);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function ar(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uLife:{value:0},uColorA:{value:new y(e)},uColorB:{value:new y(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uLife;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;

      void main() {
        if (uLife <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;

        float outerRim = smoothstep(0.66, 0.80, r) * (1.0 - smoothstep(0.86, 1.0, r));
        float innerRim = smoothstep(0.46, 0.56, r) * (1.0 - smoothstep(0.60, 0.70, r)) * 0.45;
        float shimmer = 0.5 + 0.5 * sin(ang * 8.0 - uTime * 14.0);
        vec3 col = mix(uColorA, uColorB, shimmer);
        float alpha = clamp((outerRim + innerRim) * (0.72 + 0.28 * shimmer) * uLife, 0.0, 0.92);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}var or=`
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
  float fbm3(vec2 p) {
    float v = 0.0;
    float amp = 0.54;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    v += amp * vnoise(p); p = rot * p * 2.07 + vec2(17.1, 31.7); amp *= 0.50;
    v += amp * vnoise(p); p = rot * p * 2.09 + vec2(11.3, 19.4); amp *= 0.50;
    v += amp * vnoise(p);
    return clamp(v / 0.945, 0.0, 1.0);
  }
  float seafoamLace(vec2 p) {
    float w = fbm3(p * 0.65);
    float c = fbm3(p * 1.85 + vec2(w * 2.2, -w * 1.9));
    float ridge = 1.0 - abs(c * 2.0 - 1.0);
    return pow(clamp(ridge, 0.0, 1.0), 2.4);
  }
`;function sr(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uTrailLength:{value:12},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uTrailLength;
      uniform float uIntensity;
      varying vec2 vUv;
      ${or}

      void main() {
        // vUv.x: 0 (trailing misty tail) -> 1 (forged iron cannonball head); vUv.y: 0..1 across width
        float along = vUv.x;
        float sx = vUv.y * 2.0 - 1.0;
        float lenM = max(2.5, uTrailLength);
        vec2 wp = vec2(along * lenM, sx * 1.45);

        // Strong multi-octave domain warp so the ghost-mist ribbons curl organically over the sea
        float sway = (fbm3(vec2(wp.x * 0.38 - uTime * 2.4, wp.y * 0.72 + 1.9)) - 0.5) * 0.78;
        float wispyEdge = (fbm3(vec2(wp.x * 0.85 - uTime * 3.8, wp.y * 1.55)) - 0.5) * 0.52;
        float centered = sx + sway * (0.45 + 0.55 * (1.0 - along));
        float across = abs(centered) + wispyEdge * 0.55;

        // Silky fade-in from far tail and soft wrap right behind the iron ball
        float tailFade = smoothstep(0.0, 0.46, along);
        float headFade = 1.0 - smoothstep(0.93, 1.0, along);
        float endMask = tailFade * headFade;

        float smokeBody = (1.0 - smoothstep(0.14, 0.92, across)) * endMask;
        float cloud = fbm3(vec2(wp.x * 0.68 - uTime * 3.6, centered * 1.6 + sway));
        float lace = seafoamLace(vec2(wp.x * 0.88 - uTime * 3.2, centered * 1.9));

        // Thin sinuous glowing emerald-mist veins inside the deeper petrol-teal veil
        float veinA = exp(-pow((centered - sin(wp.x * 0.65 - uTime * 3.4) * 0.24) / 0.22, 2.0)) * endMask;
        float veinB = exp(-pow((centered + cos(wp.x * 0.52 - uTime * 2.9) * 0.28) / 0.26, 2.0)) * endMask * 0.72;
        float mistThreads = clamp((veinA + veinB) * (0.45 + 0.75 * lace), 0.0, 1.0);

        vec3 petrolTeal = vec3(0.078, 0.478, 0.451);   // #147a73
        vec3 ghostEmerald = vec3(0.259, 0.941, 0.722); // #42f0b8
        vec3 paleMint = vec3(0.64, 0.98, 0.88);        // soft mint accents only near ball, never whiteout

        vec3 col = mix(petrolTeal, ghostEmerald, clamp(mistThreads * 0.78 + cloud * 0.35 + along * 0.22, 0.0, 1.0));
        col = mix(col, paleMint, clamp(mistThreads * smoothstep(0.55, 0.98, along) * 0.38, 0.0, 0.42));

        float alpha = (smokeBody * (0.20 + 0.22 * cloud) + mistThreads * (0.34 + 0.24 * along)) * uIntensity;
        alpha = clamp(alpha, 0.0, 0.62);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function cr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vLocalPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vLocalPos;
      ${or}

      void main() {
        // Only illuminate the trailing hemisphere (vLocalPos.y < 0.12) where the ghost-flame plume attaches
        float backMask = smoothstep(0.18, -0.35, vLocalPos.y);
        if (backMask <= 0.01) discard;
        float n = fbm3(vec2(vUv.x * 6.0, vUv.y * 5.0 - uTime * 6.0));
        vec3 col = mix(vec3(0.08, 0.56, 0.46), vec3(0.28, 0.95, 0.74), n);
        float alpha = clamp(backMask * (0.28 + 0.24 * n), 0.0, 0.44);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function lr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      ${or}

      void main() {
        // vUv.y = 0 at iron ball collar -> 1 at wispy trailing tip
        float along = clamp(vUv.y, 0.0, 1.0);
        float ndv = abs(dot(normalize(vNormalV), normalize(vViewPos)));
        float softEdge = pow(clamp(ndv, 0.0, 1.0), 1.15);
        float n = fbm3(vec2(vUv.x * 5.0, along * 4.5 - uTime * 7.5));
        float tailMask = smoothstep(0.0, 0.14, along) * pow(max(0.0, 1.0 - along), 1.35);
        float alpha = clamp(tailMask * softEdge * (0.42 + 0.58 * n) * 0.66, 0.0, 0.64);
        if (alpha < 0.015) discard;
        vec3 deepTeal = vec3(0.06, 0.44, 0.42);
        vec3 emerald = vec3(0.24, 0.92, 0.72);
        vec3 mint = vec3(0.68, 0.99, 0.88);
        vec3 col = mix(deepTeal, emerald, clamp((1.0 - along) * 0.65 + n * 0.45, 0.0, 1.0));
        col = mix(col, mint, clamp((1.0 - along) * n * 0.45, 0.0, 0.45));
        gl_FragColor = vec4(col, alpha);
      }
    `})}function ur(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uPathLength:{value:18},uProgress:{value:.5}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPathLength;
      uniform float uProgress;
      varying vec2 vUv;
      ${or}

      void main() {
        // vUv.x: 0 (ship cannon muzzle) -> 1 (curved predicted path tip); vUv.y: 0..1 across path width
        float along = vUv.x;
        float sx = vUv.y * 2.0 - 1.0;
        float lenM = max(4.0, uPathLength);
        vec2 wp = vec2(along * lenM, sx * 1.15);

        // Organic billowing ghost-mist curl along the predicted homing arc
        float sway = (fbm3(vec2(wp.x * 0.36 - uTime * 3.0, wp.y * 0.72)) - 0.5) * 0.52;
        float across = abs(sx + sway * 0.45);
        float endFade = smoothstep(0.0, 0.09, along) * (1.0 - smoothstep(0.84, 1.0, along));
        if (endFade <= 0.008) discard;

        float cloud = fbm3(vec2(wp.x * 0.58 - uTime * 4.2, sx * 1.45));
        float lace = seafoamLace(vec2(wp.x * 0.75 - uTime * 3.6, sx * 1.75));
        float mistBody = (1.0 - smoothstep(0.12, 0.90, across)) * endFade;
        float centerThread = exp(-pow((sx + sway * 0.35) / 0.24, 2.0)) * endFade;

        // Smooth lock-on pulse travelling forward from ship toward curve end as uProgress fills 0 -> 1
        float pulsePos = clamp(uProgress, 0.0, 1.0);
        float leadWave = exp(-pow((along - pulsePos) / 0.14, 2.0)) * centerThread;
        float filledSpan = (1.0 - smoothstep(pulsePos - 0.06, pulsePos + 0.10, along)) * mistBody;

        vec3 petrolTeal   = vec3(0.063, 0.439, 0.416); // #10706a
        vec3 ghostEmerald = vec3(0.235, 0.949, 0.729); // #3cf2ba
        vec3 mintPulse    = vec3(0.643, 1.000, 0.902); // #a4ffe6

        vec3 col = mix(petrolTeal, ghostEmerald, clamp(centerThread * 0.72 + lace * 0.42 + filledSpan * 0.35, 0.0, 1.0));
        col = mix(col, mintPulse, clamp(leadWave * 0.85 + lace * centerThread * 0.28, 0.0, 0.82));

        float chargeEnv = 0.72 + 0.28 * smoothstep(0.0, 0.25, pulsePos);
        float alpha = (mistBody * (0.16 + 0.16 * cloud) + filledSpan * 0.18 + centerThread * (0.24 + 0.20 * lace) + leadWave * 0.38) * chargeEnv;
        alpha = clamp(alpha, 0.0, 0.58);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function dr(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uProgress:{value:.5}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uWorldLength;
      uniform float uWorldWidth;
      uniform float uProgress;
      varying vec2 vUv;
      ${or}

      void main() {
        float lenM = max(4.0, uWorldLength);
        float halfWM = max(0.9, uWorldWidth * 0.5);
        float worldAlongM = (vUv.y * 1.08 - 0.04) * lenM;
        float worldAcrossSignedM = (vUv.x * 2.0 - 1.0) * halfWM * 1.55;
        vec2 wp = vec2(worldAcrossSignedM, worldAlongM);

        // Organic tattered boiling-water contour (ZERO straight red box!)
        float warpA = (fbm3(vec2(wp.y * 0.36 - uTime * 2.4, wp.x * 0.48)) - 0.5) * 1.15;
        float warpB = (fbm3(vec2(wp.y * 0.85 - uTime * 4.2, wp.x * 0.95)) - 0.5) * 0.52;
        float effHalfW = halfWM * (0.78 + 0.24 * fbm3(vec2(wp.y * 0.42 - uTime * 1.8, 2.3))) + warpA * 0.45;
        float distInM = effHalfW - abs(worldAcrossSignedM + warpB * 0.45);

        float endMask = smoothstep(-0.2, 1.1, worldAlongM) * (1.0 - smoothstep(lenM - 1.6, lenM + 0.6, worldAlongM + warpA));
        float body = smoothstep(-0.18, 0.45, distInM) * endMask;
        if (body <= 0.008 && distInM < -0.65) discard;

        // Boiling emerald water + rising wildfire gas bubbles + seafoam edge lace
        float lace = seafoamLace(vec2(wp.x * 0.85, wp.y * 0.72 - uTime * 2.8));
        float bubbles = smoothstep(0.66, 0.90, vnoise(vec2(wp.x * 2.4, wp.y * 1.8 - uTime * 4.4))) * body;
        float foamMargin = exp(-pow((distInM + 0.12) / 0.36, 2.0)) * endMask * smoothstep(0.24, 0.80, lace * 0.85 + 0.25);

        // Travelling emerald-lime ignition wave sweeping 0% -> 100% from Bone_JawMouth down the 24m line!
        float prog = clamp(uProgress, 0.0, 1.0);
        float surgeM = prog * lenM;
        float ignitedSpan = (1.0 - smoothstep(surgeM - 1.6, surgeM + 0.8, worldAlongM)) * body;
        float surgeFront = exp(-pow((worldAlongM - surgeM) / 1.35, 2.0)) * body;
        float pulse = 0.84 + 0.16 * sin(uTime * 16.0);

        vec3 darkBoil     = vec3(0.024, 0.231, 0.169); // #063b2b dark boiling emerald water
        vec3 igniteGreen  = vec3(0.118, 0.890, 0.420); // #1ee36b vivid emerald ignition
        vec3 surgeLime    = vec3(0.710, 1.000, 0.480); // #b5ff7a bright ignition crest
        vec3 mintBubble   = vec3(0.68, 0.98, 0.82);

        vec3 col = mix(darkBoil, igniteGreen, clamp(ignitedSpan * (0.48 + 0.42 * lace) + foamMargin * 0.55, 0.0, 1.0));
        col = mix(col, surgeLime, clamp(surgeFront * 0.92 + bubbles * (0.55 + 0.45 * ignitedSpan), 0.0, 0.92));
        col = mix(col, mintBubble, clamp(foamMargin * 0.65, 0.0, 0.65));

        float alpha = (body * 0.34 + ignitedSpan * 0.24 + foamMargin * 0.56 + surgeFront * 0.64 + bubbles * 0.52) * pulse;
        alpha = clamp(alpha, 0.0, 0.76);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function fr(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uWorldLength;
      uniform float uWorldWidth;
      uniform float uFade;
      uniform float uIgnite;
      varying vec2 vUv;
      ${or}

      void main() {
        if (uFade <= 0.008) discard;
        float lenM = max(4.0, uWorldLength);
        float halfWM = max(0.9, uWorldWidth * 0.5);
        float worldAlongM = (vUv.y * 1.08 - 0.04) * lenM;
        float worldAcrossSignedM = (vUv.x * 2.0 - 1.0) * halfWM * 1.75;
        vec2 wp = vec2(worldAcrossSignedM, worldAlongM);

        // Flowing 3-octave domain warp -> softly billowing organic heat puddle on the waves!
        float flowA = fbm3(vec2(wp.y * 0.34 - uTime * 2.0, wp.x * 0.42 + 1.7));
        float flowB = fbm3(vec2(wp.y * 0.78 - uTime * 3.6, wp.x * 0.88 - flowA * 1.7));
        float meander = sin(worldAlongM * 0.32 - uTime * 2.0) * 0.34 + (flowA - 0.5) * 0.90;
        float distAcrossM = abs(worldAcrossSignedM - meander);
        float effHalfW = halfWM * (0.64 + 0.42 * clamp(flowA * 0.6 + flowB * 0.5, 0.0, 1.0));
        float normAcross = distAcrossM / max(0.6, effHalfW);

        // Smooth feather at ends & ignition sweep
        float endWarp = (flowB - 0.5) * 1.9;
        float activeLenM = lenM * clamp(uIgnite, 0.05, 1.0);
        float endMask = smoothstep(-0.25, 1.5, worldAlongM + endWarp) *
                        (1.0 - smoothstep(activeLenM - 1.9, activeLenM + 0.95, worldAlongM + endWarp));
        if (endMask <= 0.005) discard;

        // Soft Gaussian-bell feathering into ocean water (ZERO harsh cutoff!)
        float outerGlow = exp(-pow(normAcross / 1.15, 2.0)) * endMask;
        float fireCore = exp(-pow(normAcross / 0.62, 2.0)) * endMask;
        float lace = seafoamLace(vec2(wp.x * 0.76, wp.y * 0.64 - uTime * 2.4));
        float boilRim = exp(-pow((normAcross - 0.92) / 0.24, 2.0)) * endMask *
                        smoothstep(0.28, 0.84, lace * 0.85 + flowB * 0.35);

        float swirlFire = fbm3(vec2(wp.x * 1.15 + (flowB - 0.5) * 1.5, wp.y * 0.62 - uTime * 4.4));
        float hotHeart = fireCore * smoothstep(0.38, 0.84, swirlFire * 0.72 + flowB * 0.45);

        vec3 emeraldTeal   = vec3(0.027, 0.322, 0.204); // #075234 softly dissolving outer glow
        vec3 wildfireGreen = vec3(0.118, 0.910, 0.416); // #1ee86a rich living wildfire
        vec3 brightLime    = vec3(0.420, 1.000, 0.470); // bright mid-fire curls
        vec3 warmYellowGrn = vec3(0.765, 1.000, 0.502); // #c3ff80 warm incandescent core (0 whiteout!)
        vec3 boilFoamCol   = vec3(0.64, 0.96, 0.84);

        vec3 col = mix(emeraldTeal, wildfireGreen, clamp(outerGlow * (0.65 + 0.55 * swirlFire), 0.0, 1.0));
        col = mix(col, brightLime, clamp(fireCore * (0.45 + 0.65 * swirlFire), 0.0, 1.0));
        col = mix(col, warmYellowGrn, clamp(hotHeart * 0.92, 0.0, 0.90));
        col = mix(col, boilFoamCol, clamp(boilRim * 0.62, 0.0, 0.60));

        float alpha = (outerGlow * 0.52 + fireCore * (0.34 + 0.16 * swirlFire) + boilRim * 0.42) * uFade;
        alpha = clamp(alpha, 0.0, 0.82);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function pr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
      attribute float aSeed;
      attribute float aAlong;
      varying vec2 vUv;
      varying float vSeed;
      varying float vAlong;
      void main() {
        vUv = uv;
        vSeed = aSeed;
        vAlong = aAlong;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uFade;
      uniform float uIgnite;
      varying vec2 vUv;
      varying float vSeed;
      varying float vAlong;
      ${or}

      void main() {
        if (uFade <= 0.008) discard;
        float effIgnite = uIgnite >= 0.99 ? 1.15 : clamp(uIgnite, 0.04, 1.0);
        float igniteEnv = 1.0 - smoothstep(effIgnite - 0.09, effIgnite + 0.04, vAlong);
        if (igniteEnv <= 0.01) discard;

        // vUv.x: 0..1 across wide billowing flame veil; vUv.y: 0 (waterline) -> 1 (soft rising curls)
        float sx = vUv.x * 2.0 - 1.0;
        float h = vUv.y;
        float spd = 3.2 + fract(vSeed * 0.41) * 1.2;

        // 3-octave domain-warped curl displacement -> soft waving silk-like flame locks (NO straight triangle sides!)
        float curlX = (fbm3(vec2(sx * 1.55 + vSeed * 2.1, h * 2.0 - uTime * spd * 0.72)) - 0.5) * (0.48 + 0.65 * h);
        float curlY = (fbm3(vec2(sx * 2.1 - vSeed * 1.3, h * 2.6 - uTime * spd * 0.95)) - 0.5) * 0.34;
        float wx = sx + curlX;
        float wh = clamp(h + curlY * h, 0.0, 1.0);

        float flameFlowA = fbm3(vec2(wx * 2.0 + vSeed * 3.7, wh * 2.5 - uTime * spd));
        float flameFlowB = fbm3(vec2(wx * 3.8 + flameFlowA * 1.35, wh * 4.4 - uTime * spd * 1.28));
        float billow = flameFlowA * 0.58 + flameFlowB * 0.42;

        // Soft rounded dome/bell radial envelope (gently rounded wide fire body, NEVER a sharp triangle!)
        float bellWidth = mix(0.86, 0.34, smoothstep(0.08, 0.92, h));
        float radialX = exp(-pow(wx / max(0.18, bellWidth), 2.0));
        // Soft water-line blend-in (0..0.24) + billowing top dissolution
        float baseSoft = smoothstep(0.0, 0.24, h);
        float topMelt = 1.0 - smoothstep(0.32 + billow * 0.58, 0.98, h);
        float bodyMask = radialX * baseSoft * topMelt * smoothstep(0.18, 0.72, billow + (1.0 - h) * 0.45);

        // Soft floating flame curls drifting upward above the main undulating body
        float upperCurls = smoothstep(0.45, 0.72, h) * (1.0 - smoothstep(0.80, 0.99, h)) *
                           exp(-pow(wx / 0.52, 2.0)) * smoothstep(0.54, 0.82, flameFlowB) * 0.72;

        float fireDensity = clamp(bodyMask + upperCurls, 0.0, 1.0);
        if (fireDensity <= 0.025) discard;

        // Warm, luminous GoT Wildfire palette (rich glowing lime-emerald curls, soft teal-emerald rim, 0 whiteout!)
        float heartGlow = exp(-pow(wx / 0.44, 2.0)) * (1.0 - smoothstep(0.10, 0.56, h)) *
                          smoothstep(0.24, 0.78, flameFlowB * 0.7 + flameFlowA * 0.4);

        vec3 emeraldTeal   = vec3(0.027, 0.322, 0.204); // #075234 soft outer wispy rim
        vec3 wildfireGreen = vec3(0.118, 0.910, 0.416); // #1ee86a vivid wildfire body
        vec3 brightFlame   = vec3(0.360, 1.000, 0.490); // lively upper tongue glow
        vec3 warmCore      = vec3(0.749, 1.000, 0.478); // #bfff7a warm yellow-emerald heart!

        vec3 col = mix(emeraldTeal, wildfireGreen, clamp(fireDensity * 1.15 + flameFlowA * 0.32, 0.0, 1.0));
        col = mix(col, brightFlame, clamp(bodyMask * flameFlowB * 0.92 + upperCurls * 0.55, 0.0, 1.0));
        col = mix(col, warmCore, clamp(heartGlow * 0.95, 0.0, 0.92));

        // Feathered organic alpha (max 0.80) so overlapping billows meld seamlessly like real volumetric fire!
        float alpha = clamp(fireDensity * 0.82 * uFade * igniteEnv, 0.0, 0.82);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function mr(){let e=new Float32Array(624),t=new Float32Array(416),n=new Float32Array(208),r=new Float32Array(208),i=[],a=0;for(let o=0;o<26;o++){let s=(o+.5)/26,c=Math.sin(o*12.9898+1.23)*43758.5453,l=c-Math.floor(c),u=Math.sin(o*78.233+4.56)*24634.6345,d=u-Math.floor(u),f=Math.sin(o*37.719+9.12)*19384.2341,p=f-Math.floor(f),m=(s-.5)*23.1+(l-.5)*.36,h=Math.sin(s*11+.6)*.42+(d-.5)*.68,g=2.65+d*1.15,_=.86+.24*Math.sin(s*Math.PI),v=(1.65+p*1.25)*_;for(let c=0;c<2;c++){let u=c===0?(l-.5)*.55:c*1.02+(d-.5)*.65,f=(c===0?1:-1)*(.28+d*.16),p=Math.cos(u),_=Math.sin(u),y=g*(c===0?.54:.46),b=v*(c===0?1:.86),x=o*2.91+c*13.17+l*4.7,ee=-y,S=y,C=Math.sin(f)*b,w=Math.cos(f)*b,T=a*4;e[(T+0)*3+0]=m+ee*p,e[(T+0)*3+1]=.04,e[(T+0)*3+2]=h+ee*_,e[(T+1)*3+0]=m+S*p,e[(T+1)*3+1]=.04,e[(T+1)*3+2]=h+S*_,e[(T+2)*3+0]=m+ee*p-C*_,e[(T+2)*3+1]=.04+w,e[(T+2)*3+2]=h+ee*_+C*p,e[(T+3)*3+0]=m+S*p-C*_,e[(T+3)*3+1]=.04+w,e[(T+3)*3+2]=h+S*_+C*p,t[(T+0)*2+0]=0,t[(T+0)*2+1]=0,t[(T+1)*2+0]=1,t[(T+1)*2+1]=0,t[(T+2)*2+0]=0,t[(T+2)*2+1]=1,t[(T+3)*2+0]=1,t[(T+3)*2+1]=1;for(let e=0;e<4;e++)n[T+e]=x,r[T+e]=s;i.push(T,T+1,T+2,T+1,T+3,T+2),a+=1}}let o=new S;return o.setAttribute(`position`,new re(e,3)),o.setAttribute(`uv`,new re(t,2)),o.setAttribute(`aSeed`,new re(n,1)),o.setAttribute(`aAlong`,new re(r,1)),o.setIndex(i),o}function hr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${or}

      void main() {
        if (uIntensity <= 0.01) discard;
        // vUv.y = 0 directly inside Bone_JawMouth -> 1 blending into the burning 24m sea wall!
        float along = clamp(vUv.y, 0.0, 1.0);
        float sx = vUv.x * 2.0 - 1.0;

        // Conical billowing expansion: dense jet at jaw (~0.65m) -> wide roaring torrent on sea (~3.8m)
        float widthProfile = mix(0.20, 0.98, pow(max(0.0, along), 0.68));
        float curlA = fbm3(vec2(sx * 2.6, along * 5.8 - uTime * 11.5));
        float curlB = fbm3(vec2(sx * 5.2 + curlA * 1.4, along * 11.5 - uTime * 17.5));
        float across = abs(sx) / max(0.14, widthProfile) + (curlA - 0.5) * 0.52;

        float softBody = exp(-pow(across / 0.82, 2.0));
        float coreTorrent = exp(-pow(across / 0.42, 2.0)) * (0.55 + 0.45 * curlB);
        // Immediate fullness right at Bone_JawMouth (0.0 -> 0.03) and smooth meld into sea wall (0.82 -> 1.0)
        float ends = smoothstep(0.0, 0.03, along) * (1.0 - smoothstep(0.82, 1.0, along));

        vec3 emeraldTeal   = vec3(0.027, 0.322, 0.204); // #075234
        vec3 wildfireGreen = vec3(0.118, 0.910, 0.416); // #1ee86a
        vec3 brightLime    = vec3(0.380, 1.000, 0.490);
        vec3 warmHeart     = vec3(0.790, 1.000, 0.520); // #caff85 incandescent breath core!

        vec3 col = mix(emeraldTeal, wildfireGreen, clamp(softBody * (0.75 + 0.45 * curlA), 0.0, 1.0));
        col = mix(col, brightLime, clamp(curlB * softBody * 0.88, 0.0, 1.0));
        col = mix(col, warmHeart, clamp(coreTorrent * (1.05 - along * 0.38), 0.0, 0.92));

        float alpha = clamp((softBody * (0.62 + 0.34 * curlB) + coreTorrent * 0.32) * ends * uIntensity, 0.0, 0.90);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function gr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${or}

      void main() {
        if (uIntensity <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 0.98) discard;
        float n = fbm3(p * 3.4 + vec2(uTime * 2.6, -uTime * 3.2));
        float glow = exp(-r * r * 3.4) * (0.68 + 0.42 * n);
        float core = exp(-r * r * 11.0);
        vec3 col = mix(vec3(0.08, 0.72, 0.36), vec3(0.76, 1.0, 0.52), clamp(core * 0.95 + n * 0.35, 0.0, 0.95));
        float alpha = clamp((glow * 0.85 + core * 0.45) * uIntensity, 0.0, 0.88);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function _r(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldRadius:{value:8.5},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uWorldRadius;
      uniform float uProgress;
      uniform float uIntensity;
      varying vec2 vUv;
      ${or}

      void main() {
        if (uIntensity <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 0.99) discard;
        float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;
        float radM = max(4.0, uWorldRadius);
        vec2 wp = p * radM;

        // Soft 3-arm logarithmic mist & seafoam eddy matching the 3 120-deg separating frigates
        float swirlWarp = (fbm3(wp * 0.28 + vec2(uTime * 0.48, -uTime * 0.42)) - 0.5) * 1.65;
        float spiralCoord = ang * 3.0 - log(max(0.07, r)) * 4.4 - uTime * 3.0 + swirlWarp;
        float spiralArms = smoothstep(0.24, 0.88, 0.5 + 0.5 * sin(spiralCoord));
        float mistCloud = fbm3(vec2(cos(ang - r * 2.0 - uTime * 0.8), sin(ang - r * 2.0 - uTime * 0.8)) * (r * radM * 0.36));
        float lace = seafoamLace(wp * 0.48 - vec2(uTime * 0.65, -uTime * 0.52));

        float outerFade = 1.0 - smoothstep(0.32, 0.94, r + (mistCloud - 0.5) * 0.24);
        float centerSwirl = exp(-r * r * 6.5) * (0.45 + 0.45 * mistCloud);
        float env = smoothstep(0.0, 0.16, uProgress) * (1.0 - smoothstep(0.72, 1.0, uProgress));

        vec3 iceTeal  = vec3(0.14, 0.49, 0.53);
        vec3 paleMist = vec3(0.54, 0.85, 0.87);
        vec3 softFoam = vec3(0.84, 0.96, 0.97);

        vec3 col = mix(iceTeal, paleMist, clamp(spiralArms * 0.62 + mistCloud * 0.45, 0.0, 1.0));
        col = mix(col, softFoam, clamp(lace * spiralArms * 0.65 + centerSwirl * 0.45, 0.0, 0.78));

        float alpha = (centerSwirl * 0.38 + outerFade * (spiralArms * 0.42 + lace * 0.34) * (0.48 + 0.52 * mistCloud)) * env * uIntensity;
        alpha = clamp(alpha, 0.0, 0.52);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function vr(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      varying vec2 vUv;
      ${or}

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 0.99) discard;

        float cloud = fbm3(p * 4.5 + vec2(uTime * 1.1, -uTime * 0.9));
        float lace = seafoamLace(p * 5.6 - vec2(uTime * 1.4));
        float waveR = mix(0.22, 0.88, pow(clamp(uProgress, 0.0, 1.0), 0.72));
        float rw = r + (cloud - 0.5) * 0.16;
        float foamRing = exp(-pow((rw - waveR) / 0.10, 2.0)) * smoothstep(0.20, 0.82, lace * 0.8 + cloud * 0.45);
        float fade = (1.0 - smoothstep(0.35, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress);

        vec3 mistTeal = vec3(0.11, 0.44, 0.44);
        vec3 seaMint  = vec3(0.56, 0.90, 0.84);
        vec3 col = mix(mistTeal, seaMint, clamp(lace * 0.78 + foamRing * 0.45, 0.0, 1.0));
        float alpha = clamp(foamRing * 0.55 * fade, 0.0, 0.38);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function yr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:.6},uSeed:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform float uSeed;
      varying vec2 vUv;
      ${or}

      void main() {
        if (uOpacity <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 0.98) discard;

        // Irregular ragged fbm ghost-fog cloud puff (NEVER a smooth sphere/circle!)
        float nA = fbm3(p * 2.4 + vec2(uSeed * 3.1 + uTime * 0.45, -uTime * 0.65));
        float nB = fbm3(p * 4.6 - vec2(uTime * 0.8, uSeed * 2.3));
        float edgeMask = 1.0 - smoothstep(0.22, 0.92, r + (nA - 0.5) * 0.55);
        float wisp = edgeMask * smoothstep(0.24, 0.78, nA * 0.65 + nB * 0.45);
        if (wisp <= 0.02) discard;

        vec3 deepMistTeal = vec3(0.110, 0.420, 0.408); // #1c6b68
        vec3 ghostMint    = vec3(0.490, 0.910, 0.812); // #7de8cf
        vec3 col = mix(deepMistTeal, ghostMint, clamp(nB * 0.78 + (1.0 - r) * 0.30, 0.0, 1.0));
        float alpha = clamp(wisp * uOpacity, 0.0, 0.60);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function br(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      uniform float uIntensity;
      varying vec2 vUv;
      ${or}

      // Evaluates one organic wind-swept S-curve ghost-mist wisp converging from vUv.x=0 (open sea) -> vUv.x=1 (lantern mast)
      float mistRibbon(vec2 uv, float yStart, float amp, float freq, float phase, float startX, float widthScale, float t) {
        // Converge all streams organically toward the lantern mast around (x=0.92, y=0.50)
        float converge = pow(clamp(uv.x, 0.0, 1.0), 1.35);
        float centerY = mix(yStart, 0.50, converge) +
                        sin(uv.x * freq - t * 2.2 + phase) * amp * (1.0 - converge * 0.76) +
                        (fbm3(vec2(uv.x * 3.4 - t * 0.9 + phase, yStart * 4.0)) - 0.5) * 0.14 * (1.0 - converge * 0.5);
        float d = abs(uv.y - centerY);
        // Staggered outer tail fade -> ZERO straight edge, ZERO circular boundary!
        float tailFade = smoothstep(startX, startX + 0.30, uv.x);
        float mastFade = 1.0 - smoothstep(0.90, 1.0, uv.x);
        float w = mix(0.088, 0.028, converge) * widthScale * (0.78 + 0.44 * fbm3(vec2(uv.x * 4.5 - t * 1.4, phase)));
        return exp(-pow(d / max(0.014, w), 2.0)) * tailFade * mastFade;
      }

      void main() {
        if (uIntensity <= 0.01) discard;
        // vUv.x: 0 (open ocean trailing wisps) -> 1 (ship lantern mast)
        // vUv.y: 0..1 lateral fan spread across the water
        vec2 uv = vUv;

        // 5 asymmetric, staggered, wind-driven S-curve ghost-mist streams (matching Tafel B Mitte!)
        float s0 = mistRibbon(uv, 0.18, 0.11, 7.2, 0.4, 0.12, 1.05, uTime);
        float s1 = mistRibbon(uv, 0.36, 0.09, 8.6, 2.1, 0.02, 1.18, uTime);
        float s2 = mistRibbon(uv, 0.52, 0.10, 6.8, 3.8, 0.08, 1.12, uTime);
        float s3 = mistRibbon(uv, 0.68, 0.11, 8.1, 5.2, 0.04, 1.15, uTime);
        float s4 = mistRibbon(uv, 0.84, 0.09, 7.5, 1.3, 0.18, 0.96, uTime);

        float streamMask = clamp(max(max(max(s0, s1), max(s2, s3)), s4) + (s0 + s1 + s2 + s3 + s4) * 0.22, 0.0, 1.25);
        if (streamMask <= 0.02) discard;

        // Silky internal smoke filaments flowing INWARD toward the ship mast!
        float flowA = fbm3(vec2(uv.x * 7.5 - uTime * 2.8, uv.y * 5.2 + sin(uv.x * 5.0) * 0.4));
        float lace  = seafoamLace(vec2(uv.x * 8.5 - uTime * 2.4, uv.y * 6.4));
        float silk  = streamMask * smoothstep(0.18, 0.84, flowA * 0.68 + lace * 0.55);
        float coreThread = pow(clamp(streamMask, 0.0, 1.0), 2.1) * (0.45 + 0.55 * lace);

        // Subtle emerald sparks drifting along the currents into the mast
        float spark = smoothstep(0.80, 0.95, vnoise(vec2(uv.x * 24.0 - uTime * 4.5, uv.y * 18.0))) *
                      smoothstep(0.22, 0.72, streamMask);

        float chargeBoost = 0.86 + 0.24 * clamp(uProgress, 0.0, 1.0);
        vec3 deepGhostTeal  = vec3(0.055, 0.431, 0.345); // #0e6e58
        vec3 spookyEmerald  = vec3(0.235, 0.949, 0.612); // #3cf29c
        vec3 softMintTip    = vec3(0.659, 1.000, 0.812); // #a8ffcf (NEVER whiteout!)

        vec3 col = mix(deepGhostTeal, spookyEmerald, clamp(silk * 0.92 + coreThread * 0.55 + uv.x * 0.22, 0.0, 1.0));
        col = mix(col, softMintTip, clamp(coreThread * 0.62 * smoothstep(0.35, 0.95, uv.x) + spark * 0.85, 0.0, 0.78));

        // STRICT ZERO filled background / ZERO circular ring; max alpha 0.72!
        float alpha = (streamMask * 0.30 + silk * 0.42 + coreThread * 0.32 + spark * 0.45) * chargeBoost * uIntensity;
        alpha = clamp(alpha, 0.0, 0.72);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function xr(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${or}

      void main() {
        if (uIntensity <= 0.01) discard;
        // vUv.x = 0..1 across 4-lantern crown; vUv.y = 0 (lantern base) -> 1 (rising ghost-fire crown tips)
        float sx = vUv.x * 2.0 - 1.0;
        float h = vUv.y;

        float sway = (fbm3(vec2(sx * 1.8, h * 2.2 - uTime * 3.4)) - 0.5) * 0.52 * h;
        float xs = sx + sway;
        float nA = fbm3(vec2(xs * 2.6, h * 3.1 - uTime * 4.6));
        float nB = fbm3(vec2(xs * 5.2 + 2.3, h * 5.6 - uTime * 6.8));

        // Sculpted crown of 3 jagged emerald flames licking upward from the 4 lanterns
        float widthAtH = mix(0.88, 0.14, pow(max(0.0, h), 0.74));
        float distNorm = abs(xs) / max(0.08, widthAtH);
        float crownPeak = 0.56 + 0.40 * smoothstep(0.22, 0.82, nA * 0.6 + nB * 0.4) - 0.24 * sx * sx;
        float mainTongue = (1.0 - smoothstep(0.38, 0.96, distNorm + (nA - 0.5) * 0.42)) *
                           smoothstep(crownPeak + 0.06, crownPeak - 0.16, h) *
                           smoothstep(0.0, 0.08, h);

        // Detached upward-drifting emerald flame wisps above the crown
        float wisp = smoothstep(crownPeak - 0.04, crownPeak + 0.08, h) * (1.0 - smoothstep(0.86, 0.99, h)) *
                     (1.0 - smoothstep(0.18, 0.65, abs(xs))) * smoothstep(0.58, 0.80, nB);

        float shape = clamp(max(mainTongue, wisp), 0.0, 1.0);
        if (shape <= 0.03) discard;

        float innerCore = (1.0 - smoothstep(0.0, 0.42, distNorm)) * (1.0 - smoothstep(0.08, 0.44, h)) * smoothstep(0.28, 0.74, nB);

        vec3 deepEmerald   = vec3(0.031, 0.310, 0.204); // #084f34
        vec3 wildfireGreen = vec3(0.102, 0.910, 0.431); // #1ae86e
        vec3 brightEmerald = vec3(0.235, 0.949, 0.612); // #3cf29c
        vec3 hotYellowMint = vec3(0.784, 1.000, 0.549); // #c8ff8c ONLY innermost 15-20% core!

        vec3 col = mix(deepEmerald, wildfireGreen, clamp(mainTongue * (0.55 + 0.55 * nA), 0.0, 1.0));
        col = mix(col, brightEmerald, clamp(nB * mainTongue * 0.85 + wisp * 0.55, 0.0, 1.0));
        col = mix(col, hotYellowMint, clamp(innerCore * 0.90, 0.0, 0.88));

        float alpha = clamp(shape * 0.90 * uIntensity, 0.0, 0.90);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Sr(r={}){let a=new i;a.name=`sea-combat-3d-root`,a.visible=!1;let o=!1,f=!1,h=new g(2,2),v=new g(1,1),x=new e(.45,12,10),C=new n(.055,.055,1,6),w=new p(.58,1,28),T=new E(1,24),D=new c(.28,0),te=new N(1.65,9,16,1,!0),k=new n(.42,.62,1.35,12),ne=new e(.44,12,10),ie=new ae,oe=new ae,P=new ae,I=new ae(0,1,0),ce=new u,L=new s,R=new y,z=new t({color:0xffffff,roughness:.44,metalness:.08,emissive:3892856,emissiveIntensity:.35,transparent:!0,opacity:.9}),B=new _(D,z,64);B.name=`sea-combat-particle-pool`,B.castShadow=!1,B.receiveShadow=!1,B.frustumCulled=!1,B.renderOrder=6,a.add(B);let le=Array.from({length:64},()=>({active:!1,age:0,duration:.6,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13,baseScale:1,rotY:0,rotX:0,rotSpeed:3})),ue=0,de=0,V=424242;function fe(){return V=V*1664525+0x3c6ef35f>>>0,V/0xffffffff}function H(e){L.position.set(0,-100,0),L.rotation.set(0,0,0),L.scale.set(0,0,0),L.updateMatrix(),B.setMatrixAt(e,L.matrix)}R.setHex(0xffffff);for(let e=0;e<64;e++)H(e),B.setColorAt(e,R);B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0);function U(e,t,n,r,i,a,o,s,c,l=.65){for(let u=0;u<r;u++){let d=-1;for(let e=0;e<64;e++){let t=(ue+e)%64;if(!le[t].active){d=t;break}}d<0&&(d=ue),ue=(d+1)%64;let f=u/Math.max(1,r)*Math.PI*2+fe()*.75,p=o*(.45+fe()*.85),m=le[d];m.active=!0,m.age=0,m.duration=l*(.78+fe()*.42),m.x=e+Math.cos(f)*.35,m.y=t,m.z=n+Math.sin(f)*.35,m.vx=Math.cos(f)*p,m.vy=s*(.65+fe()*.65),m.vz=Math.sin(f)*p,m.gravity=13.2,m.baseScale=c*(.68+fe()*.64),m.rotY=fe()*Math.PI*2,m.rotX=fe()*Math.PI,m.rotSpeed=(fe()-.5)*7.5,R.setHex(fe()<.55?i:a),B.setColorAt(d,R),B.instanceColor&&(B.instanceColor.needsUpdate=!0),L.position.set(m.x,Math.max(.08,m.y),m.z),L.rotation.set(m.rotX,m.rotY,0),L.scale.setScalar(m.baseScale*.85),L.updateMatrix(),B.setMatrixAt(d,L.matrix),B.instanceMatrix.needsUpdate=!0}}function W(e){let t=0,n=!1;for(let r=0;r<64;r++){let i=le[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,H(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.7*e;let t=i.age/i.duration,a=i.baseScale*(t<.15?.6+t/.15*.4:Math.max(.01,1-(t-.15)/.85));L.position.set(i.x,Math.max(.06,i.y),i.z),L.rotation.set(i.rotX,i.rotY,0),L.scale.setScalar(a),L.updateMatrix(),B.setMatrixAt(r,L.matrix),n=!0}t++}}de=t,n&&(B.instanceMatrix.needsUpdate=!0)}let pe=Array.from({length:20},(e,t)=>{let n=Qn(),r=new M(h,n);return r.name=`combat-telegraph-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.068,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,a.add(r),{mesh:r,mat:n}}),G=0,K=new e(.56,14,12),q=new t({color:3028288,roughness:.35,metalness:.26,emissive:6037256,emissiveIntensity:.34}),me=new e(.42,10,8),he=new m({color:0xff8a2b,transparent:!0,opacity:.52,blending:2,depthWrite:!1}),ge=new N(.58,2.9,12,1,!0),_e=er(0xfff0a8,0xff7b1c,0xd83208),ve=new N(.32,1.95,10,1,!0),ye=er(0xffffff,0xffe066,0xff6e18),J=new e(.36,9,8),Y=new m({color:0xe6eef2,transparent:!0,opacity:.42,depthWrite:!1}),be=Array.from({length:16},(e,t)=>{let n=new i;n.name=`boss-cannonball-${t}`,n.visible=!1;let r=new M(K,q);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new M(me,he);o.position.set(0,.24,0),n.add(o);let s=new M(ge,_e);s.rotation.x=Math.PI,s.position.set(0,-1.48,0),n.add(s);let c=new M(ve,ye);c.rotation.x=Math.PI,c.position.set(0,-1,0),n.add(c);let l=new M(J,Y);l.position.set(.18,-1.95,.1),l.scale.setScalar(.88),n.add(l);let u=new M(J,Y);u.position.set(-.2,-2.55,-.12),u.scale.setScalar(1.06),n.add(u);let d=new M(J,Y);return d.position.set(.12,-3.15,.08),d.scale.setScalar(.76),n.add(d),a.add(n),{group:n,moltenCap:o,trailOuter:s,trailInner:c,smokeA:l,smokeB:u,smokeC:d}}),xe=0,Se=new e(.56,12,10),Ce=new t({color:2238516,roughness:.42,metalness:.24,emissive:0xff6e18,emissiveIntensity:.62}),we=new t({color:4336914,roughness:.32,metalness:.26,emissive:0xffd244,emissiveIntensity:1.15}),Te=new N(.46,2.3,10,1,!0),Ee=new N(.24,1.45,8,1,!0),De=Array.from({length:9},(e,t)=>{let n=new i;n.name=`player-broadside-ball-${t}`,n.visible=!1;let r=new M(Se,Ce);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new M(Te,_e);o.rotation.x=Math.PI,o.position.set(0,-1.18,0),n.add(o);let s=new M(Ee,ye);s.rotation.x=Math.PI,s.position.set(0,-.78,0),n.add(s);let c=new M(J,Y);c.position.set(.12,-1.65,.08),c.scale.setScalar(.66),n.add(c);let l=new M(J,Y);return l.position.set(-.14,-2.18,-.08),l.scale.setScalar(.78),n.add(l),a.add(n),{active:!1,age:0,duration:.44,startX:0,startZ:0,targetX:0,targetZ:0,peakY:2.3,isCrit:!1,group:n,core:r,trailOuter:o,trailInner:s,smokeA:c,smokeB:l}}),Oe=0,ke=0;function Ae(e,t,n,r,i,o){ja(),a.visible=!0;let s=De[Oe%9];Oe+=1,s.active=!0,s.age=0,s.duration=Math.max(.32,i),s.startX=e,s.startZ=t,s.targetX=n,s.targetZ=r;let c=Math.hypot(n-e,r-t);s.peakY=Math.max(1.6,Math.min(3.2,c*.14)),s.isCrit=o,s.core.material=o?we:Ce,s.group.scale.setScalar(o?1.15:.98),s.group.position.set(e,.98,t);let l=n-e,u=r-t,d=s.peakY*Math.PI*.25;l*l+d*d+u*u>1e-5&&(P.set(l,d,u).normalize(),ce.setFromUnitVectors(I,P),s.group.quaternion.copy(ce)),s.group.visible=!0}let je=new n(.84,.78,1.82,12),Me=new t({color:9065520,roughness:.66,metalness:.08,emissive:2756612,emissiveIntensity:.14}),Ne=new n(.855,.835,.56,12),Pe=new t({color:0xd93a2e,roughness:.48,metalness:.12,emissive:6033672,emissiveIntensity:.28}),Fe=new b(.82,.075,6,14),Ie=new t({color:3027513,roughness:.48,metalness:.26}),Le=new N(.055,.95,5),X=new m({color:398882,transparent:!0,opacity:.42,depthWrite:!1}),Re=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-thrown-keg-${t}`,n.visible=!1;let r=new M(je,Me);n.add(r);let o=new M(Ne,Pe);n.add(o);let s=new M(Fe,Ie);s.rotation.x=Math.PI/2,s.position.y=.52,n.add(s);let c=new M(Fe,Ie);c.rotation.x=Math.PI/2,c.position.y=-.52,n.add(c);let l=new m({color:0xffd848,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),u=new i;u.position.set(0,.98,0);let d=new M(x,l);d.scale.setScalar(.28),u.add(d);for(let e=0;e<6;e++){let t=new M(Le,l),n=e*Math.PI*2/6,r=.28+e%2*.34;t.position.set(Math.cos(n)*.18,.38,Math.sin(n)*.18),t.rotation.z=-Math.cos(n)*r,t.rotation.x=Math.sin(n)*r,u.add(t)}n.add(u),a.add(n);let f=new M(T,X);f.rotation.x=-Math.PI/2,f.position.y=.045,f.visible=!1,f.renderOrder=2,a.add(f);let p=new Float32Array(60),g=new S;g.setAttribute(`position`,new re(p,3));let _=new ee({color:0xffaa44,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),v=new j(g,_);v.name=`boss-keg-arc-${t}`,v.visible=!1,v.frustumCulled=!1,v.renderOrder=5,a.add(v);let y=new m({color:0xeefaff,transparent:!0,opacity:.72,side:2,depthWrite:!1}),b=new M(w,y);b.rotation.x=-Math.PI/2,b.position.y=.066,b.visible=!1,b.renderOrder=4,a.add(b);let C=Qn();C.uniforms.uColorKind.value=0,C.uniforms.uShape.value=0,C.uniforms.uStyleKind.value=5;let E=new M(h,C);return E.name=`boss-keg-blast-ring-${t}`,E.rotation.x=-Math.PI/2,E.position.y=.064,E.visible=!1,E.renderOrder=3,a.add(E),{kegGroup:n,sparkCluster:u,sparkMat:l,shadowMesh:f,arcLine:v,arcGeom:g,arcPositions:p,targetRingMesh:b,targetRingMat:y,blastRingMesh:E,blastRingMat:C}}),ze=0,Be=new t({color:0xdca95a,emissive:0xff8c2b,emissiveIntensity:.55,roughness:.52,metalness:.16}),Ve=new M(C,Be);Ve.name=`boss-harpoon-taut-rope`,Ve.visible=!1,Ve.renderOrder=6,a.add(Ve);let He=new t({color:3686733,emissive:0xff5a22,emissiveIntensity:.25,roughness:.38,metalness:.28}),Ue=new t({color:0xefc04a,emissive:8145416,emissiveIntensity:.32,roughness:.36,metalness:.26}),We=new N(.18,.96,4),Ge=new n(.11,.13,1.85,8),Ke=new N(.32,1.35,5),qe=new b(.24,.055,6,12),Je=new i;Je.name=`boss-harpoon-hook`,Je.visible=!1,Je.renderOrder=6;let Ye=new M(Ge,He);Ye.position.y=-.35;let Xe=new M(Ke,He);Xe.position.y=.72;let Ze=new M(We,He);Ze.position.set(-.34,.18,0),Ze.rotation.z=2.48;let Qe=new M(We,He);Qe.position.set(.34,.18,0),Qe.rotation.z=-2.48;let $e=new M(qe,Ue);$e.position.set(0,-1.25,0),Je.add(Ye,Xe,Ze,Qe,$e),a.add(Je);let et=Qn();et.uniforms.uColorKind.value=0,et.uniforms.uShape.value=1,et.uniforms.uStyleKind.value=6;let tt=new M(h,et);tt.name=`boss-harpoon-pull-lane-center`,tt.rotation.x=-Math.PI/2,tt.position.y=.07,tt.visible=!1,tt.renderOrder=4,a.add(tt);let nt=$n(),rt=new M(h,nt);rt.name=`boss-harpoon-boost-break-aura`,rt.rotation.x=-Math.PI/2,rt.position.y=.078,rt.visible=!1,rt.renderOrder=5,a.add(rt);let it=new i;it.name=`matriarch-pearl-eye-star-flare`,it.visible=!1;let at=new l({transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        // Dramatic blazing white-gold celestial 4-point starburst + soft pearl halo ring (1:1 to vfx4 Option A!)
        // Compact pearl core so the Matriarch's eyes & crown stay 100% readable while sharp star beams blaze!
        float core = exp(-r * r * 36.0) * 1.40;
        float warmHalo = exp(-r * r * 9.5) * 0.55;
        float haloRing = exp(-pow((r - 0.28) / 0.022, 2.0)) * 0.38;
        float rayX = exp(-abs(p.y) * 34.0) * pow(max(0.0, 1.0 - abs(p.x)), 1.25) * 1.35;
        float rayY = exp(-abs(p.x) * 34.0) * pow(max(0.0, 1.0 - abs(p.y)), 1.25) * 1.35;
        vec2 dp = vec2(p.x * 0.7071 - p.y * 0.7071, p.x * 0.7071 + p.y * 0.7071);
        float diagA = exp(-abs(dp.y) * 36.0) * pow(max(0.0, 1.0 - abs(dp.x)), 2.1) * 0.52;
        float diagB = exp(-abs(dp.x) * 36.0) * pow(max(0.0, 1.0 - abs(dp.y)), 2.1) * 0.52;
        float star = clamp(core + warmHalo + haloRing + rayX + rayY + diagA + diagB, 0.0, 1.35);
        float pulse = 0.88 + 0.12 * sin(uTime * 14.0);
        vec3 deepGold = vec3(1.0, 0.76, 0.24);
        vec3 whiteHot = vec3(1.0, 0.995, 0.94);
        vec3 col = mix(deepGold, whiteHot, clamp(core * 0.95 + (rayX + rayY) * 0.62, 0.0, 1.0));
        float alpha = clamp(star * pulse * uIntensity, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),ot=new M(h,at);ot.scale.set(4.8,4.8,1),ot.renderOrder=25;let Z=new M(h,at);Z.rotation.y=Math.PI/2,Z.scale.set(4.8,4.8,1),Z.renderOrder=25;let st=new M(h,at);st.rotation.x=-Math.PI/4,st.scale.set(4.2,4.2,1),st.renderOrder=25;let ct=new M(x,new m({color:0xffffff,transparent:!0,opacity:.96,blending:2,depthWrite:!1,depthTest:!1}));ct.scale.setScalar(.38),ct.renderOrder=26,it.add(ot,Z,st,ct),it.renderOrder=25,a.add(it);let lt=0,ut=ar(3864319,0xffe46b),dt=new M(h,ut);dt.name=`boss-harpoon-snap-ring`,dt.rotation.x=-Math.PI/2,dt.position.y=.12,dt.visible=!1,dt.renderOrder=6,a.add(dt);let ft=-1,pt=.42,mt=new n(.4,.46,1.18,12),ht=new N(.46,.74,12),gt=new b(.45,.085,8,16),_t=new O(.08,.56,.44),vt=new N(.52,2.75,12,1,!0),yt=new t({color:4476510,roughness:.36,metalness:.26,emissive:2495554,emissiveIntensity:.22}),bt=new t({color:0xd4a448,roughness:.38,metalness:.26,emissive:6044680,emissiveIntensity:.28}),xt=er(0xffe6ff,0xd948ff,6427860),St=new m({color:0xe8dcf8,transparent:!0,opacity:.36,depthWrite:!1}),Ct=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-mortar-shell-${t}`,n.visible=!1;let r=new M(mt,yt),o=new M(ht,yt);o.rotation.x=Math.PI,o.position.y=-.94;let s=new M(gt,bt);s.rotation.x=Math.PI/2,s.position.y=-.22,n.add(r,o,s);for(let e=0;e<4;e++){let t=new M(_t,yt),r=e*Math.PI/2;t.position.set(Math.sin(r)*.42,.42,Math.cos(r)*.42),t.rotation.y=r,n.add(t)}let c=new M(vt,xt);c.position.y=1.72,n.add(c);let l=new M(J,St);l.position.set(.16,2.55,-.1),l.scale.setScalar(.85),n.add(l);let u=new M(J,St);return u.position.set(-.18,3.25,.14),u.scale.setScalar(1.05),n.add(u),a.add(n),{group:n,flame:c,smokeA:l,smokeB:u}}),wt=new Float32Array(72),Tt=new Float32Array(48),Et=[];for(let e=0;e<12;e++){let t=e/11;if(Tt[e*4+0]=t,Tt[e*4+1]=0,Tt[e*4+2]=t,Tt[e*4+3]=1,e<11){let t=e*2,n=t+1,r=t+2,i=t+3;Et.push(t,n,r,n,i,r)}}let Dt=new S;Dt.setAttribute(`position`,new re(wt,3)),Dt.setAttribute(`uv`,new re(Tt,2)),Dt.setIndex(Et);let Ot=tr(),Q=new M(Dt,Ot);Q.name=`detached-head-jet-ribbon`,Q.visible=!1,Q.frustumCulled=!1,Q.renderOrder=5,a.add(Q);let kt=nr(),At=new M(h,kt);At.name=`boat-boost-speed-streaks`,At.rotation.x=-Math.PI/2,At.position.y=.34,At.visible=!1,At.renderOrder=14,a.add(At);let jt=rr(),Mt=new M(h,jt);Mt.name=`boat-dodge-slipstream-halo`,Mt.rotation.x=-Math.PI/2,Mt.position.y=.36,Mt.visible=!1,Mt.renderOrder=15,a.add(Mt);let Nt=ar(1632511,0xffffff),Pt=new M(h,Nt);Pt.name=`boat-dodge-burst-ring`,Pt.rotation.x=-Math.PI/2,Pt.position.y=.38,Pt.visible=!1,Pt.renderOrder=16,a.add(Pt);let Ft=-1,It=.54,Lt=0,Rt=0,zt=.85,Bt=!1,Vt=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision mediump float;
      varying vec2 vUv;
      uniform float uTime;
      uniform float uProgress;
      uniform float uAlpha;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;

        float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;
        float vortexPhase = smoothstep(0.24, 0.56, uProgress) * (1.0 - smoothstep(0.76, 0.94, uProgress));
        float calmPhase = smoothstep(0.74, 0.92, uProgress);

        float swirl = ang + r * (3.2 + 2.4 * vortexPhase) - uTime * (1.9 + 1.2 * vortexPhase);
        float n1 = vnoise(vec2(cos(swirl) * 2.9 + r * 3.4, sin(swirl) * 2.9 - uTime * 1.4));
        float n2 = vnoise(vec2(p.x * 5.6 + uTime * 0.9, p.y * 5.6 - uTime * 0.7));
        float n = n1 * 0.60 + n2 * 0.40;

        // 3 organic swirling foam ribbons framing the tilted/bow-up hull in Beats 1..3
        float armWave = 0.5 + 0.5 * sin(swirl * 3.0 + (n1 - 0.5) * 2.4);
        float armBand = smoothstep(0.28, 0.46, r) * (1.0 - smoothstep(0.70, 0.94, r));
        float swirlArms = smoothstep(0.54, 0.90, armWave) * armBand * (0.45 + 0.55 * vortexPhase) * (1.0 - calmPhase * 0.58);

        // Concentric outer foam collar & Beat 4 lively central boiling bubble plume over sunken hull shadow
        float dOuter = (r - 0.76 + (n - 0.5) * 0.14) / 0.14;
        float outerFoam = exp(-(dOuter * dOuter)) * (1.0 - calmPhase * 0.48);
        float dMid = (r - 0.48 + (n2 - 0.5) * 0.13) / 0.15;
        float midRing = exp(-(dMid * dMid)) * (0.42 + 0.58 * n) * (0.55 + 0.45 * calmPhase);
        float centerBoil = (1.0 - smoothstep(0.0, 0.38 + 0.12 * calmPhase, r))
          * (0.38 + 0.62 * smoothstep(0.26, 0.74, n))
          * (0.14 + 0.86 * calmPhase);

        float edgeFade = 1.0 - smoothstep(0.84, 1.0, r);
        float foamIntensity = clamp((outerFoam * 0.68 + midRing * 0.54 + swirlArms * 0.76 + centerBoil * 0.88) * edgeFade, 0.0, 1.0);
        if (foamIntensity < 0.02) discard;

        vec3 aquaTurq = vec3(0.26, 0.84, 0.94);
        vec3 whiteFoam = vec3(0.96, 0.995, 1.0);
        vec3 col = mix(aquaTurq, whiteFoam, smoothstep(0.28, 0.76, foamIntensity + n2 * 0.22));
        float alpha = clamp(foamIntensity * (0.84 - calmPhase * 0.10) * uAlpha, 0.0, 0.86);
        gl_FragColor = vec4(col, alpha);
      }
    `}),Ht=new M(h,Vt);Ht.name=`player-boat-sink-foam-vortex`,Ht.rotation.x=-Math.PI/2,Ht.position.y=.35,Ht.visible=!1,Ht.renderOrder=15,a.add(Ht);let Ut=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision mediump float;
      varying vec2 vUv;
      uniform float uAlpha;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        // Tapered boat-hull silhouette (pointed bow at +x, fuller stern at -x)
        float widthScale = mix(0.42, 0.24, smoothstep(-0.2, 0.95, p.x));
        float dx = p.x / 0.88;
        float dy = p.y / max(0.08, widthScale);
        float d2 = dx * dx + dy * dy;
        if (d2 >= 1.0) discard;
        float mask = 1.0 - smoothstep(0.55, 1.0, d2);
        float gunwale = smoothstep(0.58, 0.78, d2) * (1.0 - smoothstep(0.78, 0.96, d2));
        vec3 deepTeal = mix(vec3(0.02, 0.18, 0.28), vec3(0.07, 0.36, 0.48), gunwale * 0.82);
        gl_FragColor = vec4(deepTeal, mask * 0.72 * uAlpha);
      }
    `}),Wt=new M(h,Ut);Wt.name=`player-sink-submerged-shadow`,Wt.rotation.x=-Math.PI/2,Wt.position.y=.335,Wt.visible=!1,Wt.renderOrder=14,a.add(Wt);let Gt=new i;Gt.name=`player-sink-water-geyser`,Gt.visible=!1;let Kt=new e(.42,14,10),qt=new t({color:0xf0fdff,emissive:6021880,emissiveIntensity:.34,roughness:.22,metalness:0,transparent:!0,opacity:.86,depthWrite:!1}),Jt=new t({color:0xffffff,emissive:0xaef6ff,emissiveIntensity:.3,roughness:.3,metalness:0,transparent:!0,opacity:.9,depthWrite:!1}),Yt=new t({color:0xffd15c,emissive:0xff7b24,emissiveIntensity:.85,roughness:.25,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),Xt=[],Zt=[[0,.95,0,.85,2.25,.85,0],[0,2.15,0,.56,1.35,.56,0],[.42,.72,.24,.72,1.55,.72,.28],[-.4,.76,.28,.68,1.5,.68,-.3],[.26,.65,-.38,.64,1.4,.64,.22],[-.28,.62,-.34,.62,1.36,.62,-.24],[.52,1.85,.18,.34,.52,.34,.42],[-.48,1.78,-.15,.32,.48,.32,-.38]];for(let e=0;e<Zt.length;e++){let[t,n,r,i,a,o,s]=Zt[e],c=new M(Kt,e>=6?Jt:qt);c.position.set(t,n,r),c.scale.set(i,a,o),c.rotation.z=s,c.rotation.x=s*.55,c.renderOrder=16,Gt.add(c),Xt.push(c)}let Qt=new i;Qt.name=`player-sink-breach-flash`,Qt.visible=!1;let $t=new M(Kt,Yt);$t.scale.set(1.25,1.25,1.25),$t.renderOrder=18,Qt.add($t);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.3,n=new M(Kt,Yt);n.position.set(Math.cos(t)*.55,.18+Math.sin(t)*.45,Math.sin(t)*.35),n.scale.set(.32,.85,.32),n.rotation.z=-Math.cos(t)*.9,n.renderOrder=18,Qt.add(n)}a.add(Qt),a.add(Gt);let en=new e(.46,12,10),tn=[];for(let e=0;e<8;e++){let n=new t({color:e%2==0?0xf2f7fb:0xc6d4e0,roughness:.92,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),r=new M(en,n);r.name=`player-sink-smoke-puff-${e}`,r.visible=!1,r.renderOrder=17,a.add(r),tn.push({mesh:r,mat:n,phase:e/8,driftX:(e%2==0?1:-1)*(.28+e%3*.16),driftZ:(e%3-1)*.32})}let nn=new t({color:0xc28443,roughness:.78,metalness:.04}),rn=new t({color:8145954,roughness:.84,metalness:.04}),an=new t({color:3884111,roughness:.54,metalness:.22}),on=new i;on.name=`player-sink-crate`,on.visible=!1;let sn=new O(.6,.6,.6),cn=new O(.68,.1,.68),ln=new O(.11,.66,.11),un=new M(sn,nn),dn=new M(cn,rn);dn.position.y=.28;let fn=new M(cn,rn);fn.position.y=-.28,on.add(un,dn,fn);for(let e of[-.28,.28])for(let t of[-.28,.28]){let n=new M(ln,rn);n.position.set(e,0,t),on.add(n)}a.add(on);let pn=new i;pn.name=`player-sink-barrel`,pn.visible=!1;let mn=new n(.28,.26,.74,12),hn=new n(.295,.295,.07,12),gn=new M(mn,nn),_n=new M(hn,an);_n.position.y=.2;let vn=new M(hn,an);vn.position.y=-.2,pn.add(gn,_n,vn),a.add(pn);let yn=new O(1.18,.09,.26),bn=new t({color:0x9b6434,roughness:.86,metalness:.04}),xn=[];for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.45,n=new M(yn,bn);n.name=`player-sink-plank-${e}`,n.visible=!1,n.renderOrder=14,a.add(n),xn.push({mesh:n,dirX:Math.cos(t),dirZ:Math.sin(t),phase:e*1.65,yaw0:t+.8})}let Sn=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uProgress:{value:0},uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision mediump float;
      varying vec2 vUv;
      uniform float uProgress;
      uniform float uTime;
      uniform float uAlpha;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float r1 = fract(uTime * 0.55) * 0.72 + 0.22;
        float r2 = fract(uTime * 0.55 + 0.5) * 0.72 + 0.22;
        float d1 = (r - r1) / 0.085;
        float d2 = (r - r2) / 0.085;
        float ring1 = exp(-(d1 * d1)) * (1.0 - smoothstep(0.68, 0.98, r1));
        float ring2 = exp(-(d2 * d2)) * (1.0 - smoothstep(0.68, 0.98, r2));
        float splashRingD = (r - (0.28 + uProgress * 0.65)) / 0.12;
        float splashBurst = exp(-(splashRingD * splashRingD)) * (1.0 - uProgress) * 0.95;
        float intensity = clamp(ring1 * 0.62 + ring2 * 0.52 + splashBurst, 0.0, 1.0) * (1.0 - smoothstep(0.84, 1.0, r));
        if (intensity < 0.03) discard;
        vec3 col = mix(vec3(0.40, 0.90, 0.98), vec3(0.97, 1.0, 1.0), smoothstep(0.25, 0.80, intensity));
        gl_FragColor = vec4(col, intensity * 0.85 * uAlpha);
      }
    `}),Cn=new M(h,Sn);Cn.name=`player-sink-angler-ripple`,Cn.rotation.x=-Math.PI/2,Cn.position.y=.36,Cn.visible=!1,Cn.renderOrder=16,a.add(Cn);let wn=new i;wn.name=`player-sink-angler-splash-crown`,wn.visible=!1;let Tn=new e(.24,10,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new M(Tn,e%2==0?Jt:qt);n.position.set(Math.cos(t)*.68,.34,Math.sin(t)*.68),n.scale.set(.72,1.55,.72),n.rotation.y=-t,n.rotation.z=-.52,n.renderOrder=17,wn.add(n)}a.add(wn);let Dn=new e(1,16,12),On=[];for(let e=0;e<12;e++){let t=new l({transparent:!0,depthWrite:!1,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        precision mediump float;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        uniform float uAlpha;
        void main() {
          vec3 n = normalize(vNormalView);
          vec3 v = normalize(vViewDir);
          float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
          float rimBase = 1.0 - ndotv;
          float fresnel = rimBase * rimBase * (0.45 + 0.55 * rimBase);
          vec3 lightDir = normalize(vec3(-0.48, 0.76, 0.44));
          vec3 halfVec = normalize(lightDir + v);
          float specBase = clamp(dot(n, halfVec), 0.0, 1.0);
          float specMain = smoothstep(0.91, 0.99, specBase);
          vec3 lightDir2 = normalize(vec3(0.45, -0.55, 0.50));
          float specBounce = smoothstep(0.84, 0.97, clamp(dot(n, normalize(lightDir2 + v)), 0.0, 1.0)) * 0.32;
          vec3 baseCol = mix(vec3(0.32, 0.86, 0.98), vec3(0.95, 1.0, 1.0), clamp(fresnel * 1.15 + specMain + specBounce, 0.0, 1.0));
          float alpha = clamp(0.14 + fresnel * 0.76 + specMain * 0.92 + specBounce * 0.35, 0.0, 0.96) * uAlpha;
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(baseCol, alpha);
        }
      `}),n=new M(Dn,t);n.name=`player-sink-glossy-bubble-${e}`,n.visible=!1,n.renderOrder=18,a.add(n),On.push({mesh:n,mat:t,phase:e/12,radius:.17+e%4*.095,ang:e/12*Math.PI*2+.35,spread:.32+e%3*.56})}let kn=0,An=0,jn=!1,Mn=0,Nn=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;Nn.push(t,n,r,n,i,r)}let Ln=Array.from({length:6},(e,t)=>{let n=new Float32Array(96),r=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;r[e*4+0]=t,r[e*4+1]=0,r[e*4+2]=t,r[e*4+3]=1}let i=new S;i.setAttribute(`position`,new re(n,3)),i.setAttribute(`uv`,new re(r,2)),i.setIndex(Nn);let o=ur(),s=new M(i,o);return s.name=`vane-homing-preview-${t}`,s.visible=!1,s.frustumCulled=!1,s.renderOrder=4,a.add(s),{positions:n,geom:i,mat:o,mesh:s}}),Rn=0,Vn=new e(.58,16,12),Hn=new t({color:2436146,roughness:.45,metalness:.25,emissive:337952,emissiveIntensity:.16}),Wn=new e(.62,12,10),Gn=cr(),Kn=new N(.52,2.75,12,1,!0),Jn=lr(),Yn=new m({color:1465432,transparent:!0,opacity:.28,depthWrite:!1}),Xn=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;Xn.push(t,n,r,n,i,r)}let or=Array.from({length:8},(e,t)=>{let n=new i;n.name=`vane-homing-ball-${t}`,n.visible=!1;let r=new M(Vn,Hn);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new M(Wn,Gn);n.add(o);let s=new M(Kn,Jn);s.rotation.x=Math.PI,s.position.set(0,-1.42,0),n.add(s);let c=new M(J,Yn);c.position.set(.14,-1.92,.08),c.scale.setScalar(.76),n.add(c);let l=new M(J,Yn);l.position.set(-.16,-2.52,-.09),l.scale.setScalar(.92),n.add(l),a.add(n);let u=new Float32Array(96),d=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;d[e*4+0]=t,d[e*4+1]=0,d[e*4+2]=t,d[e*4+3]=1}let f=new S;f.setAttribute(`position`,new re(u,3)),f.setAttribute(`uv`,new re(d,2)),f.setIndex(Xn);let p=sr(),m=new M(f,p);return m.name=`vane-homing-trail-${t}`,m.visible=!1,m.frustumCulled=!1,m.renderOrder=4,a.add(m),{ballGroup:n,backRimMesh:o,plumeOuter:s,mistA:c,mistB:l,trailPositions:u,trailGeom:f,trailMat:p,trailMesh:m}}),Sr=0,Cr=new i;Cr.name=`vane-dragonfire-windup`,Cr.visible=!1;let wr=dr(),Tr=new M(h,wr);Tr.name=`vane-dragonfire-windup-track`,Tr.rotation.set(-Math.PI/2,0,-Math.PI/2),Tr.position.y=.085,Tr.renderOrder=4,Cr.add(Tr),a.add(Cr);let Er=new i;Er.name=`vane-jaw-charge-glow`,Er.visible=!1;let Dr=gr();for(let e=0;e<3;e++){let t=new M(h,Dr);t.rotation.y=e*Math.PI/3,t.renderOrder=8,Er.add(t)}a.add(Er);let Or=0,kr=new i;kr.name=`vane-dragonfire-beam`,kr.visible=!1;let Ar=hr();for(let e=0;e<4;e++){let t=new M(v,Ar);t.rotation.y=e*Math.PI/4,t.renderOrder=7,kr.add(t)}a.add(kr);let jr=new d(.12,0),Mr=new m({color:0xc8ff82,transparent:!0,opacity:.96,depthWrite:!1}),Nr=new c(.55,1),Pr=new m({color:1058852,transparent:!0,opacity:.24,depthWrite:!1}),Fr=new g(1,1);Fr.translate(0,.5,0);let $=mr(),Ir=Array.from({length:2},(e,t)=>{let n=new i;n.name=`vane-dragonfire-zone-${t}`,n.visible=!1;let r=fr(),o=new M(h,r);o.name=`vane-wildfire-water-${t}`,o.rotation.x=-Math.PI/2,o.position.y=.08,o.renderOrder=4,n.add(o);let s=pr(),c=new M($,s);c.name=`vane-wildfire-clusters-${t}`,c.frustumCulled=!1,c.renderOrder=6,n.add(c);let l=new _(jr,Mr,56);l.name=`vane-wildfire-embers-${t}`,l.frustumCulled=!1,l.renderOrder=7,n.add(l);let u=new _(Nr,Pr,16);return u.name=`vane-wildfire-smoke-${t}`,u.frustumCulled=!1,u.renderOrder=5,n.add(u),a.add(n),{group:n,waterMesh:o,waterMat:r,clusterMesh:c,clusterMat:s,embers:l,smokes:u}}),Lr=0,Rr=0,zr=new i;zr.name=`vane-fog-split-vortex`,zr.visible=!1;let Br=_r(),Vr=new M(h,Br);Vr.rotation.x=-Math.PI/2,Vr.position.y=.085,Vr.renderOrder=4;let Hr=_r(),Ur=new M(h,Hr);Ur.rotation.x=-Math.PI/2,Ur.position.y=.42,Ur.renderOrder=5,zr.add(Vr,Ur),a.add(zr);let Wr=new g(2.6,2.6),Gr=Array.from({length:3},(e,t)=>{let n=new i;n.name=`vane-clone-burst-${t}`,n.visible=!1;let r=vr(),o=new M(h,r);o.rotation.x=-Math.PI/2,o.position.y=.095,o.renderOrder=4,n.add(o);let s=[],c=Array.from({length:7},(e,r)=>{let a=new i;a.name=`vane-clone-burst-cloud-${t}-${r}`;let o=yr();o.uniforms.uSeed.value=t*5.1+r*2.7,s.push(o);let c=new M(Wr,o);c.rotation.x=-.62,c.renderOrder=6;let l=new M(Wr,o);return l.rotation.set(-.45,Math.PI/2,.18),l.renderOrder=6,a.add(c,l),n.add(a),a});return a.add(n),{active:!1,age:0,duration:1.05,x:0,z:0,scale:1,group:n,ringMesh:o,ringMat:r,cloudMats:s,clouds:c}}),Kr=0,qr=0,Jr=new i;Jr.name=`vane-spooky-channel-4b`,Jr.visible=!1;let Yr=br(),Xr=new M(v,Yr);Xr.rotation.x=-Math.PI/2,Xr.position.set(-8.6,.095,0),Xr.renderOrder=4;let Zr=br(),Qr=new M(v,Zr);Qr.rotation.set(-Math.PI/2,-.15,0),Qr.position.set(-6.4,1.05,0),Qr.renderOrder=5,Jr.add(Xr,Qr),a.add(Jr);let $r=new i;$r.name=`vane-lantern-mast-corona`,$r.visible=!1;let ei=xr(),ti=[0,Math.PI/4,Math.PI/2,Math.PI*3/4];for(let e=0;e<ti.length;e++){let t=new M(Fr,ei);t.name=`vane-mast-corona-fin-${e}`,t.rotation.set(e%2==0?.16:-.16,ti[e],0),t.scale.set(2.35,2.45+e%2*.32,1),t.renderOrder=8,$r.add(t)}let ni=new m({color:3994268,transparent:!0,opacity:.48,depthWrite:!1}),ri=new M(x,ni);ri.position.y=.32,ri.scale.setScalar(.82),ri.renderOrder=7,$r.add(ri),a.add($r);let ii=0,ai=ar(0xffb838,0xfff0b0),oi=new M(h,ai);oi.name=`ram-prow-impact-shockwave`,oi.rotation.x=-Math.PI/2,oi.position.y=.11,oi.visible=!1,oi.renderOrder=6,a.add(oi);let si=-1,ci=6,li=.55,ui=new t({color:0xff6d28,roughness:.38,metalness:.18,emissive:0xff9a28,emissiveIntensity:1.4}),di=Array.from({length:6},(e,t)=>{let n=new M(x,ui);return n.name=`mortar-shell-${t}`,n.scale.setScalar(.75),n.visible=!1,n.renderOrder=6,a.add(n),{active:!1,age:0,duration:.9,startX:0,startZ:0,targetX:0,targetZ:0,peakHeight:11.5,mesh:n}}),fi=0,pi=Array.from({length:5},(e,t)=>{let n=new Float32Array(27),r=new S;r.setAttribute(`position`,new re(n,3));let i=new ee({color:6485759,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new A(r,i);return o.name=`arc-coil-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6,a.add(o),{active:!1,age:0,duration:.36,ax:0,az:0,bx:0,bz:0,positions:n,geom:r,mat:i,line:o}}),mi=0,hi=ar(5043967,0xffe066),gi=new M(h,hi);gi.name=`arc-coil-emp-shockring`,gi.rotation.x=-Math.PI/2,gi.position.y=.115,gi.visible=!1,gi.renderOrder=6,a.add(gi);let _i=-1,vi=12,yi=.62,bi=ar(0xffd447,0xfff8dc),xi=new M(h,bi);xi.name=`pearl-siphon-blast-ring`,xi.rotation.x=-Math.PI/2,xi.position.y=.118,xi.visible=!1,xi.renderOrder=7,a.add(xi);let Si=-1,Ci=26,wi=.58,Ti=ar(0xff4a36,0xfff0d4),Ei=new M(h,Ti);Ei.name=`player-hull-impact-ring`,Ei.rotation.x=-Math.PI/2,Ei.position.y=.112,Ei.visible=!1,Ei.renderOrder=7,a.add(Ei);let Di=-1,Oi=.42,ki=ir(),Ai=new M(h,ki);Ai.name=`wake-snap-drift-wave`,Ai.rotation.x=-Math.PI/2,Ai.position.y=.072,Ai.visible=!1,Ai.renderOrder=5,a.add(Ai);let ji=ar(0xffd84a,5439464),Mi=new M(h,ji);Mi.name=`perfect-wake-gold-ring`,Mi.rotation.x=-Math.PI/2,Mi.position.y=.125,Mi.visible=!1,Mi.renderOrder=6,a.add(Mi);let Ni=-1,Pi=.72,Fi=0,Ii=new i;Ii.name=`bounty-signal-buoy`,Ii.visible=!1;let Li=new i;Li.name=`bounty-signal-buoy-fallback`;let Ri=qn(0xe8b542,{roughness:.36,metalness:.26,emissiveHex:9198088,emissiveIntensity:.45}),zi=new M(k,Ri);zi.position.set(0,.52,0);let Bi=new m({color:0xffe878,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),Vi=new M(ne,Bi);Vi.position.set(0,1.52,0),Li.add(zi,Vi);let Hi=new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uReady:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uReady;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;
        float wobble = sin(ang * 5.0 + uTime * 1.6) * 0.018 + cos(ang * 3.0 - uTime * 1.1) * 0.014;
        float rw = r + wobble;

        // Soft warm amber-gold water reflection directly beneath the buoy lantern
        float coreGlow = exp(-rw * rw * 4.2) * (0.48 + 0.16 * uReady);

        // Two gentle expanding organic sea-foam & golden shimmer ripples
        float phaseA = fract(rw * 2.1 - uTime * (0.34 + 0.18 * uReady));
        float waveA = smoothstep(0.0, 0.12, phaseA) * (1.0 - smoothstep(0.18, 0.34, phaseA));
        float edgeMask = smoothstep(0.16, 0.30, rw) * (1.0 - smoothstep(0.68, 0.98, rw));
        float foamArc = (0.72 + 0.28 * sin(ang * 7.0 + uTime * 2.2)) * waveA * edgeMask;

        // Soft outer invitation crest ring
        float outerCrest = smoothstep(0.76, 0.84, rw) * (1.0 - smoothstep(0.87, 0.96, rw)) * (0.32 + 0.26 * uReady);

        vec3 warmGold = vec3(1.0, 0.84, 0.42);
        vec3 seaFoam = vec3(0.95, 0.98, 1.0);
        vec3 col = mix(warmGold, seaFoam, clamp(foamArc * 0.72, 0.0, 0.85));
        float alpha = clamp(coreGlow + foamArc * 0.46 + outerCrest, 0.0, 0.74);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),Ui=new M(h,Hi);Ui.name=`bounty-buoy-water-ripple`,Ui.rotation.x=-Math.PI/2,Ui.position.y=.065,Ui.scale.set(8.2,8.2,1),Ui.renderOrder=4;let Wi=new i;Wi.name=`bounty-arena-buoy-glb-holder`,Wi.scale.setScalar(1.42);let Gi=!1,Ki=!1,qi=null,Ji=null,Yi=0,Xi=0;function Zi(){Gi||f||(Gi=!0,Un.load(zn).then(e=>{if(f||!e)return;let t=e.clone(!0);F(t),Wi.add(t),qi=t.getObjectByName(`Buoy_Bell`)??null,Ji=t.getObjectByName(`Buoy_Pennant`)??null,Yi=qi?.rotation.z??0,Xi=Ji?.rotation.y??0,Ki=!0,Li.visible=!1}))}let Qi=new i;Qi.name=`bounty-arena-plunder-cluster`;let $i=qn(9328173,{roughness:.72,metalness:.08}),ea=qn(0xd6a642,{roughness:.38,metalness:.26,emissiveHex:3875844,emissiveIntensity:.16}),ta=new O(1.12,.56,.76),na=new n(.38,.38,1.12,10,1,!1,0,Math.PI);na.rotateZ(Math.PI/2);let ra=new O(.14,.62,.8),ia=new O(.18,.2,.1),aa=[],oa=[{x:-3.25,z:-1.45,rotY:.42,rotZ:.44,phase:.3},{x:3.3,z:1.55,rotY:-.95,rotZ:-.38,phase:2.1}];for(let e=0;e<oa.length;e++){let t=oa[e],n=new i;n.name=`bounty-plunder-barrel-${e}`;let r=new M(je,Me);r.scale.setScalar(.56);let a=new M(Fe,Ie);a.position.y=.25,a.scale.setScalar(.56);let o=new M(Fe,Ie);o.position.y=-.25,o.scale.setScalar(.56),n.add(r,a,o),n.position.set(t.x,.18,t.z),n.rotation.set(.18,t.rotY,t.rotZ),Qi.add(n),aa.push({group:n,baseY:.18,phase:t.phase,baseRotX:.18,baseRotZ:t.rotZ})}let sa=[{x:3.05,z:-1.85,rotY:-.62,phase:1.2},{x:-2.95,z:2.05,rotY:2.25,phase:3.4}];for(let e=0;e<sa.length;e++){let t=sa[e],n=new i;n.name=`bounty-plunder-chest-${e}`;let r=new M(ta,$i);r.position.y=.08;let a=new M(na,$i);a.position.y=.35;let o=new M(ra,ea);o.position.set(-.34,.14,0);let s=new M(ra,ea);s.position.set(.34,.14,0);let c=new M(ia,ea);c.position.set(0,.22,.39),n.add(r,a,o,s,c),n.position.set(t.x,.14,t.z),n.rotation.set(.06,t.rotY,-.07),Qi.add(n),aa.push({group:n,baseY:.14,phase:t.phase,baseRotX:.06,baseRotZ:-.07})}let ca=new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPatrolAngle:{value:0},uActive:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPatrolAngle;
      uniform float uActive;
      varying vec2 vUv;
      void main() {
        if (uActive < 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r < 0.62 || r > 0.99) discard;
        // Plane rotated -PI/2 around X -> +vUv.y maps to world -Z, so worldZ = -p.y
        float worldAng = atan(-p.y, p.x);
        float twoPi = 6.28318530718;
        // Trail directly behind the boss moving in +angle direction
        float behind = mod(uPatrolAngle - worldAng, twoPi);
        float trailFade = smoothstep(0.02, 0.14, behind) * (1.0 - smoothstep(0.55, 2.75, behind));
        float waveNoise = sin(worldAng * 14.0 - uTime * 3.4) * 0.014 + cos(worldAng * 9.0 + uTime * 2.1) * 0.010;
        // Center orbit at R=9.5m / 11.6m = 0.819; wake widens subtly along the trail
        float bandCenter = 0.819 + waveNoise;
        float wakeWidth = mix(0.032, 0.095, clamp(behind / 2.2, 0.0, 1.0));
        float distFromBand = abs(r - bandCenter);
        float coreFoam = exp(-pow(distFromBand / max(0.018, wakeWidth * 0.55), 2.0));
        // Double V-wake feathering lines along stern wash
        float vSplit = exp(-pow((distFromBand - wakeWidth * 0.42) / 0.024, 2.0)) * 0.58;
        float rippleTex = 0.76 + 0.24 * sin(worldAng * 26.0 - uTime * 5.2 + r * 38.0);
        // Subtle ambient wake persistence around full patrol loop
        float faintLoop = exp(-pow(distFromBand / 0.026, 2.0)) * 0.13 * (0.75 + 0.25 * sin(worldAng * 11.0 + uTime * 1.4));
        float alpha = clamp((coreFoam * 0.40 + vSplit * 0.30) * trailFade * rippleTex + faintLoop, 0.0, 0.48) * uActive;
        if (alpha < 0.01) discard;
        vec3 col = mix(vec3(0.84, 0.96, 1.0), vec3(0.98, 0.995, 1.0), clamp(coreFoam * trailFade, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
      }
    `}),la=new M(h,ca);la.name=`bounty-patrol-wake-foam`,la.rotation.x=-Math.PI/2,la.position.y=.058,la.scale.set(23.2,23.2,1),la.renderOrder=3,Ii.add(Li,Wi,Ui,Qi,la),F(Ii),a.add(Ii);let ua=new i;ua.name=`bounty-arena-shipwreck-ring`,ua.visible=!1,a.add(ua);let da=[],fa=!1,pa=!1;function ma(){fa||f||(fa=!0,Un.load(Bn).then(e=>{if(f||!e)return;let t=e.getObjectByName(`Wreck_Hull_Intact`),n=e.getObjectByName(`Wreck_Ribcage_Broken`),r=e.getObjectByName(`Rope_Buoy_Pair`),a=[{proto:t,x:-13.5,z:-10.5,rotY:.44,scale:1.16,phase:0},{proto:t,x:13.5,z:-10.5,rotY:2.7,scale:1.16,phase:1.9},{proto:n,x:-14.2,z:9.8,rotY:-.64,scale:1.12,phase:3.1},{proto:n,x:14.2,z:9.8,rotY:3.78,scale:1.12,phase:4.4},{proto:r,x:0,z:-16.2,rotY:0,scale:1.12,phase:.8},{proto:r,x:-17.8,z:-.4,rotY:1.48,scale:1.12,phase:2.5},{proto:r,x:17.8,z:-.4,rotY:-1.48,scale:1.12,phase:5.2}];for(let e=0;e<a.length;e++){let t=a[e];if(!t.proto)continue;let n=new i;n.name=`arena-prop-${e}`;let r=t.proto.clone(!0);F(r),n.add(r),n.position.set(t.x,0,t.z),n.rotation.y=t.rotY,n.scale.setScalar(t.scale),ua.add(n),da.push({holder:n,phase:t.phase,baseY:0})}pa=!0}))}let ha=new i;ha.name=`bounty-boss-attachments-world`,ha.visible=!1,a.add(ha);let ga=Zn(ha),_a=En();a.add(_a.root);let va=new i;va.name=`boss-region-arena-group`,va.visible=!1,a.add(va);let ya=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorAccent:{value:new y(0xf26b5b)},uColorGlow:{value:new y(6485996)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColorAccent;
      uniform vec3 uColorGlow;
      varying vec2 vUv;
      void main() {
        float w1 = sin(vUv.x * 26.0 + uTime * 1.9 + vUv.y * 5.0) * 0.5 + 0.5;
        float w2 = sin(vUv.x * 42.0 - uTime * 2.4 + vUv.y * 8.0) * 0.5 + 0.5;
        float mist = mix(w1, w2, 0.45);
        float bottomBand = smoothstep(0.32, 0.0, vUv.y);
        float topFade = smoothstep(1.0, 0.14, vUv.y);
        float sideFade = smoothstep(0.0, 0.04, vUv.x) * smoothstep(1.0, 0.96, vUv.x);
        float alpha = (bottomBand * 0.58 + topFade * mist * 0.28) * sideFade;
        vec3 col = mix(uColorAccent, uColorGlow, bottomBand * 0.65 + w1 * 0.22);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.68));
      }
    `}),ba=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new y(6485996)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColorGlow;
      varying vec2 vUv;
      void main() {
        float d = (vUv.y - 0.5) * 2.0;
        float core = exp(-(d * d) * 6.5);
        float dash = sin(vUv.x * 48.0 - uTime * 2.6) * 0.5 + 0.5;
        float foam = smoothstep(0.25, 0.85, dash);
        float endFade = smoothstep(0.0, 0.03, vUv.x) * smoothstep(1.0, 0.97, vUv.x);
        vec3 col = mix(uColorGlow, vec3(0.96, 0.99, 1.0), core * 0.55);
        float alpha = core * (0.28 + foam * 0.42) * endFade;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.65));
      }
    `}),xa=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new y(5436138)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColorGlow;
      varying vec2 vUv;
      void main() {
        float dy = (vUv.y - 0.5) * 2.0;
        float lane = exp(-(dy * dy) * 3.2);
        float flow = fract(vUv.x * 2.6 - uTime * 1.45);
        float streak = smoothstep(0.05, 0.35, flow) * smoothstep(0.95, 0.42, flow);
        float chev = sin((vUv.x * 16.0 - abs(dy) * 3.5) - uTime * 5.2) * 0.5 + 0.5;
        float edgeX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        vec3 col = mix(uColorGlow, vec3(0.95, 1.0, 1.0), streak * 0.45 + chev * 0.25);
        float alpha = lane * edgeX * (0.22 + streak * 0.34 + chev * 0.18);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.64));
      }
    `}),Sa=new g(1,1),Ca=new M(Sa,ya);Ca.name=`region-arena-west-barrier`,Ca.rotation.y=Math.PI/2,Ca.renderOrder=7;let wa=new M(Sa,ya);wa.name=`region-arena-east-barrier`,wa.rotation.y=-Math.PI/2,wa.renderOrder=7;let Ta=new M(h,ba);Ta.name=`region-arena-north-edge`,Ta.rotation.x=-Math.PI/2,Ta.position.y=.34,Ta.renderOrder=6;let Ea=new M(h,ba);Ea.name=`region-arena-south-edge`,Ea.rotation.x=-Math.PI/2,Ea.position.y=.34,Ea.renderOrder=6;let Da=new M(h,ba);Da.name=`region-arena-west-foam`,Da.rotation.x=-Math.PI/2,Da.rotation.z=Math.PI/2,Da.position.y=.34,Da.renderOrder=6;let Oa=new M(h,ba);Oa.name=`region-arena-east-foam`,Oa.rotation.x=-Math.PI/2,Oa.rotation.z=Math.PI/2,Oa.position.y=.34,Oa.renderOrder=6,va.add(Ca,wa,Ta,Ea,Da,Oa);let ka=Pn(va,Un,xa,h,10),Aa=0;function ja(){if(o)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(a),o=!0,!0):!1}function Ma(e,t){let n=e.bx-e.ax,r=e.bz-e.az,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=8;i++){let c=i/8,l=Math.sin(c*Math.PI),u=i===0||i===8?0:Math.sin(i*9.1+t*44)*.92*l,d=.65+l*1.15+Math.cos(i*6.3+t*32)*.25*l,f=i*3;s[f]=e.ax+n*c+a*u,s[f+1]=d,s[f+2]=e.az+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function Na(e){let t=Number.isFinite(e)&&e>0?Math.min(e,.1):0;return Fi<=0||t<=0?t:(Fi=Math.max(0,Fi-t),t*.18)}function Pa(e,t,n,r=!1,i){let a=Math.cos(n),o=-Math.sin(n),s=i?.side??`both`,c=!!(i?.isCrit||r),l=s=>{let l=Math.sin(n)*s*1.15,u=Math.cos(n)*s*1.15,d=e+l,f=t+u;if(U(d,.82,f,r?12:7,c?0xffe46b:0xffb347,0xffffff,r?6:3.8,r?5.6:3.8,r?1.12:.78,r?.65:.45),U(d+l*.4,.95,f+u*.4,r?6:4,0xd8e2ec,9083560,2.4,2.6,.85,.55),typeof i?.targetX==`number`&&typeof i?.targetZ==`number`){let e=r||c?3:2,t=Math.hypot(i.targetX-d,i.targetZ-f),n=Math.max(.36,Math.min(.56,t/42));for(let t=0;t<e;t++){let r=(t-(e-1)*.5)*.95,s=d+a*r,l=f+o*r,u=(t-(e-1)*.5)*.85*a,p=(t-(e-1)*.5)*.85*o;Ae(s,l,i.targetX+u,i.targetZ+p,n+t*.045,c)}}};s===`port`?l(-1):(s===`starboard`||l(-1),l(1))}function Fa(e,t,n=6){si=0,ci=Math.max(2.5,n),oi.position.set(e,.11,t),oi.scale.setScalar(1.2),oi.visible=!0,U(e,.6,t,14,0xffc852,0xe8fbff,6.5,6.2,1.1,.72)}function Ia(e,t,n,r,i={}){let a=di[0];for(let e=0;e<di.length;e++)if(!di[e].active){a=di[e];break}a.active=!0,a.age=0,a.duration=Math.max(.25,i.durationSec??.92),a.startX=e,a.startZ=t,a.targetX=n,a.targetZ=r,a.peakHeight=Math.max(4,i.peakHeight??11.5),a.mesh.position.set(e,.9,t),a.mesh.visible=!0}function La(e){if(e.length<2)return;let t=Math.min(5,e.length-1);for(let n=0;n<t;n++){let t=pi[n%5];for(let e=0;e<pi.length;e++)if(!pi[e].active){t=pi[e];break}t.active=!0,t.age=0,t.duration=.36,t.ax=e[n].x,t.az=e[n].z,t.bx=e[n+1].x,t.bz=e[n+1].z,Ma(t,n*1.1),t.line.visible=!0,t.mat.opacity=.96}}function Ra(e,t,n=12){_i=0,vi=Math.max(4,n),gi.position.set(e,.115,t),gi.scale.setScalar(1.5),gi.visible=!0,U(e,.55,t,14,5043967,0xffe266,7.2,4.6,.95,.62)}function za(e,t,n=26){Si=0,Ci=Math.max(8,n),xi.position.set(e,.118,t),xi.scale.setScalar(2.4),xi.visible=!0,U(e,1.35,t,16,0xfff8d6,0xffc838,12.5,6.2,1.25,.72),U(e,.45,t,10,0xffffff,0xffe27a,10,4.2,1.05,.64)}function Ba(e,t,n=40){Di=0,Ei.position.set(e,.112,t),Ei.scale.setScalar(1.4),Ei.visible=!0;let r=n>=70;U(e,.85,t,r?8:6,0xc97b36,0xffb24c,6.4,5.4,.85,.56),U(e,.95,t,r?7:5,0xff4632,0xfff2ba,5.8,4.6,.78,.44),U(e,.35,t,5,0xf4fcff,0x9be7ff,5.2,3.8,.88,.52)}function Va(e,t,n){if(n===`breach`)Di=0,Ei.position.set(e,.24,t),Ei.scale.setScalar(2.6),Ei.visible=!0,U(e,1.05,t,14,0x9e6230,0xffa842,7.6,6.8,1.05,.82),U(e,1.15,t,10,0xff4828,0xfff4b8,6.8,5.6,.92,.58),U(e,.42,t,12,0xf2fdff,6482175,7.2,5.4,1.05,.72),U(e,1.35,t,8,3883596,6845056,3.2,4.6,1.35,1.15);else if(n===`crack_1`||n===`crack_2`){let r=n===`crack_1`?.85:-.75,i=n===`crack_1`?-.55:.65;U(e+r,.9,t+i,10,9393448,0xffc660,6.2,5.8,.92,.74),U(e+r,1,t+i,8,0xff6b35,0xfff0b2,5.2,4.8,.85,.52),U(e+r,1.2,t+i,7,3752010,0xd8e8f2,2.8,4.8,1.25,1.05)}else n===`plunge`?(U(e,.45,t,14,0xf6feff,4908287,7.2,5.6,.92,.42),U(e,.78,t,8,9262120,0xd09250,5.4,4.4,.8,.44),U(e,.35,t,8,0xffffff,0x9cf4ff,3.8,3.6,.72,.36)):n===`final_bubbles`&&U(e,.32,t,10,0xf8ffff,8319743,3.6,3.4,.68,.3)}function Ha(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=-i,o=r,s=e-r*1.9,c=t-i*1.9;Ft=0,Pt.position.set(e,.38,t),Pt.scale.setScalar(2.2),Pt.visible=!0,zt=.85,Rt=zt,Bt=!1,U(s+a*1.1,.35,c+o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56),U(s-a*1.1,.35,c-o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56)}function Ua(e,t,n){Ni=0,Mi.position.set(e,.125,t),Mi.scale.setScalar(1.4),Mi.visible=!0,Fi=Math.max(Fi,Fn),r.onHitStop?.(Fn,`perfect_wake`),Ha(e,t,n),U(e,.45,t,12,0xffe054,6488042,5.4,5,1,.65)}function Wa(e,t){Fi=Math.max(Fi,In),r.onHitStop?.(In,`boss_break`),U(e,1.2,t,18,0xffd84a,0xffffff,7.2,7,1.25,.85)}function Ga(e,t,n){let r=!!(n&&/lumen|voltaic|abyss|lantern/i.test(n));U(e,1.35,t,16,r?5437183:0xf4b24e,r?0xffe872:0xe86b5e,6.8,6.8,1.18,.82)}function Ka(e,t,n,r=0){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=(r-1)*1.15;U(e+i*2.2+o*c,1.05,t+a*2.2+s*c,8,0xffd858,0xff6e24,4.4,3.6,.92,.45)}function qa(e,t,n=1){U(e,.35,t,12,0xeefaff,7139071,4.6*n,7.4*n,.95*n,.62)}function Ja(e,t){ft=0,dt.position.set(e,.12,t),dt.scale.setScalar(1.4),dt.visible=!0,U(e,.72,t,14,4126463,0xffe86b,6.4,5.8,1.02,.56)}function Ya(e,t,n,r=!1){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=e-i*2.1,l=t-a*2.1;Ft=0,Pt.position.set(e,.38,t),Pt.scale.setScalar(2.2),Pt.visible=!0,zt=r?1.05:.88,Rt=zt,Bt=r;let u=r?0xffe054:2944767;U(c+o*1.25,.42,l+s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58),U(c-o*1.25,.42,l-s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58)}function Xa(e,t,n=!1){Ft=0,Pt.position.set(e,.38,t),Pt.scale.setScalar(2.3),Pt.visible=!0,zt=Math.max(zt,n?1.05:.85),Rt=Math.max(Rt,n?.95:.72),n&&(Bt=!0),U(e,.75,t,n?16:12,n?0xffe054:5175039,0xffffff,6.8,5.2,1.05,.56)}function Za(e,t,n=!1){if(f)return;let r=n?0:t,i=e?Math.min(6,e.length):0,o=0;for(let t=0;t<6;t++){let n=Ln[t],s=e&&t<i?e[t]:null;if(!s||!s.points||s.points.length<2){n.mesh.visible=!1;continue}ja(),a.visible=!0,o+=1;let c=s.points,l=c.length,u=n.positions,d=0;for(let e=0;e<16;e++){let t=e/15,n=t*(l-1),r=Math.min(l-1,Math.floor(n)),i=Math.min(l-1,r+1),a=n-r,o=c[r].x+(c[i].x-c[r].x)*a,s=c[r].z+(c[i].z-c[r].z)*a,f=c[Math.max(0,r-1)],p=c[Math.min(l-1,i)],m=p.x-f.x,h=p.z-f.z,g=Math.hypot(m,h);if(g>.001?(m/=g,h/=g):(m=1,h=0),e>0){let t=(e-1)*6,n=.5*(u[t]+u[t+3]),r=.5*(u[t+2]+u[t+5]);d+=Math.hypot(o-n,s-r)}let _=-h,v=m,y=.34+Math.sin(t*Math.PI)*.44,b=e*6;u[b+0]=o+_*y,u[b+1]=.12,u[b+2]=s+v*y,u[b+3]=o-_*y,u[b+4]=.12,u[b+5]=s-v*y}n.geom.getAttribute(`position`).needsUpdate=!0,n.mat.uniforms.uTime.value=r,n.mat.uniforms.uPathLength.value=Math.max(4,d),n.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,s.progress)),n.mesh.visible=!0}Rn=o}function Qa(e,t,n=!1){if(f)return;let r=n?0:t;Gn.uniforms.uTime.value=r,Jn.uniforms.uTime.value=r;let i=e?Math.min(8,e.length):0;Sr=i,i>0&&(ja(),a.visible=!0);for(let t=0;t<8;t++){let n=or[t];if(t>=i||!e){n.ballGroup.visible=!1,n.trailMesh.visible=!1;continue}let a=e[t];n.ballGroup.visible=!0;let o=Math.max(.88,(a.radius??1.15)*.96);n.ballGroup.position.set(a.x,.96,a.z),n.ballGroup.scale.setScalar(o);let s=a.vx??0,c=a.vz??0,l=s*s+c*c,u=1,d=0;if(l>.001){let e=1/Math.sqrt(l);u=s*e,d=c*e,P.set(u,0,d),ce.setFromUnitVectors(I,P),n.ballGroup.quaternion.copy(ce)}let f=.88+.2*Math.sin(r*22+t*1.9);n.backRimMesh.scale.setScalar(1+.04*Math.sin(r*16+t)),n.plumeOuter.scale.set(1,f,1);let p=Math.sin(r*11+t*2.2);n.mistA.position.set(.14*p,-1.92,.08*Math.cos(r*10+t)),n.mistB.position.set(-.16*p,-2.52,-.09*Math.sin(r*9+t));let m=a.trail,h=n.trailPositions,g=0;if(m&&m.length>=2){let e=m.length;for(let t=0;t<16;t++){let n=t/15,r=n*(e-1),i=Math.min(e-1,Math.floor(r)),a=Math.min(e-1,i+1),s=r-i,c=m[i].x+(m[a].x-m[i].x)*s,l=m[i].z+(m[a].z-m[i].z)*s,f=m[Math.max(0,i-1)],p=m[Math.min(e-1,a)],_=p.x-f.x,v=p.z-f.z,y=Math.hypot(_,v);if(y>.001?(_/=y,v/=y):(_=u,v=d),t>0){let e=(t-1)*6,n=.5*(h[e]+h[e+3]),r=.5*(h[e+2]+h[e+5]);g+=Math.hypot(c-n,l-r)}let b=-v,x=_,ee=(.18+Math.sin(n*Math.PI)*.54+n*.24)*o,S=t*6;h[S+0]=c+b*ee,h[S+1]=.14,h[S+2]=l+x*ee,h[S+3]=c-b*ee,h[S+4]=.14,h[S+5]=l-x*ee}}else{let e=4.2;g=e;let t=-d,n=u;for(let r=0;r<16;r++){let i=r/15,s=(1-i)*e,c=a.x-u*s,l=a.z-d*s,f=(.16+i*.44)*o,p=r*6;h[p+0]=c+t*f,h[p+1]=.14,h[p+2]=l+n*f,h[p+3]=c-t*f,h[p+4]=.14,h[p+5]=l-n*f}}n.trailGeom.getAttribute(`position`).needsUpdate=!0,n.trailMat.uniforms.uTime.value=r,n.trailMat.uniforms.uTrailLength.value=Math.max(3,g),n.trailMat.uniforms.uIntensity.value=.95,n.trailMesh.visible=!0}}function $a(e,t,n=0,r=!1){if(f)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n),s=e?.windup,c=e?.beam;if(s&&s.active){ja(),a.visible=!0;let e=s.heading??s.angle??0,t=Math.max(4,s.length??24),n=Math.max(1.8,s.width??4.2),r=Math.max(0,Math.min(1,s.progress)),c=Math.cos(e),l=-Math.sin(e);Cr.visible=!0,Cr.position.set(s.originX+t*.5*c,0,s.originZ+t*.5*l),Cr.rotation.set(0,e,0),Tr.scale.set(n*.5*1.55,t*.5*1.08,1),wr.uniforms.uTime.value=i,wr.uniforms.uWorldLength.value=t,wr.uniforms.uWorldWidth.value=n,wr.uniforms.uProgress.value=r;let u=s.mouthX??s.originX,d=s.mouthY??1.55,f=s.mouthZ??s.originZ;Er.visible=!0,Er.position.set(u,d,f);let p=.85+r*1.15+.14*Math.sin(i*20);Er.scale.setScalar(p),Er.rotation.y=i*1.2,Dr.uniforms.uTime.value=i,Dr.uniforms.uIntensity.value=.65+r*.35,o>0&&(Or+=o,Or>=.065&&(Or=0,U(u+c*.45,Math.max(.55,d),f+l*.45,2,0xb8ff78,2025578,3.2,2.6,.44,.42)))}else Cr.visible=!1,c&&c.active||(Er.visible=!1);if(c&&c.active){ja(),a.visible=!0;let e=Math.max(4,c.length??24),t=Math.max(0,Math.min(1,c.progress??.5)),n=e*Math.min(1,.38+t*1.05),r=Math.cos(c.heading),s=-Math.sin(c.heading);ie.set(c.mouthX,c.mouthY,c.mouthZ),oe.set(c.mouthX+r*n,.42,c.mouthZ+s*n),P.subVectors(oe,ie);let l=Math.max(.5,P.length());P.divideScalar(l),ce.setFromUnitVectors(I,P),kr.visible=!0,kr.position.addVectors(ie,oe).multiplyScalar(.5),kr.quaternion.copy(ce);let u=3.85+Math.sin(t*Math.PI)*.65;kr.scale.set(u,l,u),Ar.uniforms.uTime.value=i,Ar.uniforms.uIntensity.value=Math.min(1,Math.sin(t*Math.PI)*1.45+.38),Er.visible=!0,Er.position.copy(ie),Er.scale.setScalar(1.65+.32*Math.sin(i*24)),Er.rotation.y=i*1.8,Dr.uniforms.uTime.value=i,Dr.uniforms.uIntensity.value=1,o>0&&(Rr+=o,Rr>=.048&&(Rr=0,U(c.mouthX+r*1.8,Math.max(.55,c.mouthY-.1),c.mouthZ+s*1.8,3,0xc8ff82,2289776,4.8,3,.54,.48)))}else kr.visible=!1;let l=e?.zones,u=l?Math.min(2,l.length):0,d=0;for(let e=0;e<2;e++){let t=Ir[e],n=l&&e<u?l[e]:null;if(!n||n.remainingSec<=0){t.group.visible=!1;continue}ja(),a.visible=!0,d+=1,t.group.visible=!0;let r=Math.max(4,n.length??24),o=Math.max(1.8,n.width??4.2),s=Math.max(.5,n.maxDurationSec??10),c=n.ageSec??Math.max(0,s-n.remainingSec),f=Math.min(1,c/.3),p=Math.min(1,n.remainingSec/1.15),m=Math.max(0,Math.min(1,f*p)),h=Math.min(1,.25+c/.52),g=Math.cos(n.heading),_=-Math.sin(n.heading),v=n.originX+r*.5*g,y=n.originZ+r*.5*_;t.group.position.set(v,0,y),t.group.rotation.set(0,n.heading,0),t.waterMesh.rotation.set(-Math.PI/2,0,-Math.PI/2),t.waterMesh.scale.set(o*.5*1.75,r*.5*1.08,1),t.waterMat.uniforms.uTime.value=i,t.waterMat.uniforms.uWorldLength.value=r,t.waterMat.uniforms.uWorldWidth.value=o,t.waterMat.uniforms.uFade.value=m,t.waterMat.uniforms.uIgnite.value=h;let b=(.96+.1*Math.sin(i*7.2+e))*(.45+.55*m);t.clusterMesh.scale.set(r/24,b,o/4.2),t.clusterMat.uniforms.uTime.value=i+e*3.7,t.clusterMat.uniforms.uFade.value=m,t.clusterMat.uniforms.uIgnite.value=h;for(let n=0;n<56;n++){let a=Math.sin(n*12.9898+e*78.233)*43758.5453,s=Math.sin(n*93.989+e*31.415)*24634.6345,c=a-Math.floor(a),l=s-Math.floor(s),u=((i*(.58+c*.52)+l)%1+1)%1,d=(c*1.37+l*.43)%1;if(d>h){L.scale.set(0,0,0),L.updateMatrix(),t.embers.setMatrixAt(n,L.matrix);continue}let f=(d-.5)*r*.94+Math.sin(i*3.6+n)*.42,p=(l-.5)*o*.88+Math.cos(i*3.1+n*1.7)*.48,g=.25+u*(2.8+c*1.9),_=Math.sin(u*Math.PI)*(.58+c*.68)*m;L.position.set(f,g,p),L.rotation.set(i*3.2+n,i*2.4+n,0),L.scale.setScalar(Math.max(.001,_)),L.updateMatrix(),t.embers.setMatrixAt(n,L.matrix)}t.embers.instanceMatrix.needsUpdate=!0;for(let n=0;n<16;n++){let a=Math.sin(n*41.123+e*19.7)*31415.9265,s=Math.sin(n*67.891+e*53.1)*16180.3398,c=a-Math.floor(a),l=s-Math.floor(s),u=((i*(.34+c*.22)+l)%1+1)%1,d=(n+.5)/16;if(d>h){L.scale.set(0,0,0),L.updateMatrix(),t.smokes.setMatrixAt(n,L.matrix);continue}let f=(d-.5)*r*.9+Math.sin(i*1.5+n)*.55,p=(l-.5)*o*.65+Math.cos(i*1.3+n)*.45,g=1.65+u*2.45,_=Math.sin(u*Math.PI)*(.65+u*1.15)*m;L.position.set(f,g,p),L.rotation.set(i*.6+n,i*.8+n,0),L.scale.setScalar(Math.max(.001,_)),L.updateMatrix(),t.smokes.setMatrixAt(n,L.matrix)}t.smokes.instanceMatrix.needsUpdate=!0}Lr=d}function eo(e,t,n=1){if(f)return;ja(),a.visible=!0;let r=Gr[Kr%3];Kr+=1,r.active=!0,r.age=0,r.duration=1.05,r.x=e,r.z=t,r.scale=Math.max(.65,n),r.group.position.set(e,0,t),r.group.visible=!0,U(e,1.05,t,16,2943132,9369812,6.4*r.scale,5.4*r.scale,.72*r.scale,.74)}function to(e,t,n,r=!1){if(f)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(e&&e.active){ja(),a.visible=!0;let t=Math.max(5,e.radius??8.5),n=Math.max(0,Math.min(1,e.progress)),r=e.intensity??1;zr.visible=!0,zr.position.set(e.x,0,e.z),Vr.scale.set(t,t,1),Br.uniforms.uTime.value=i,Br.uniforms.uWorldRadius.value=t,Br.uniforms.uProgress.value=n,Br.uniforms.uIntensity.value=r;let o=t*(.72+n*.14);Ur.scale.set(o,o,1),Ur.position.y=.42+Math.sin(n*Math.PI)*.32,Hr.uniforms.uTime.value=i*1.14+2.1,Hr.uniforms.uWorldRadius.value=o,Hr.uniforms.uProgress.value=n,Hr.uniforms.uIntensity.value=r*.3}else zr.visible=!1;let s=0;for(let e=0;e<Gr.length;e++){let t=Gr[e];if(!t.active)continue;if(t.age+=o,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}s+=1;let n=Math.max(0,Math.min(1,t.age/t.duration)),r=1-(1-n)*(1-n);t.group.visible=!0,t.ringMesh.scale.setScalar((2.8+r*6.8)*t.scale),t.ringMat.uniforms.uTime.value=i,t.ringMat.uniforms.uProgress.value=n;let a=Math.sin(Math.min(1,n*1.1)*Math.PI)*.58*(1-n*.42);for(let e=0;e<t.clouds.length;e++){let o=t.clouds[e],s=t.cloudMats[e];s.uniforms.uTime.value=i,s.uniforms.uOpacity.value=Math.max(0,a);let c=e/t.clouds.length*Math.PI*2+n*.85,l=(e===0?.25:.65+e%3*.35)*(.65+r*3.2)*t.scale,u=(.75+r*(2.2+e%3*.75))*t.scale;o.position.set(Math.cos(c)*l,u,Math.sin(c)*l),o.rotation.y=c+n*.6,o.scale.setScalar((.72+r*1.45)*t.scale)}}qr=s}function no(e,t,n=0,r=!1){if(f)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(!e||!e.active){Jr.visible=!1,$r.visible=!1;return}ja(),a.visible=!0;let s=Math.max(0,Math.min(1,e.progress)),c=Math.max(12,(e.radius??15)*1.25),l=.88+s*.16,u=e.shipHeading??0;Jr.visible=!0,Jr.position.set(e.mastX,0,e.mastZ),Jr.rotation.set(0,u+.36,0);let d=c,p=c*.78;Xr.position.set(-d*.46,.095,0),Xr.scale.set(d,p,1),Yr.uniforms.uTime.value=i,Yr.uniforms.uProgress.value=s,Yr.uniforms.uIntensity.value=l;let m=d*.72,h=p*.62;Qr.position.set(-m*.46,Math.max(.95,e.mastY*.45),0),Qr.scale.set(m,h,1),Zr.uniforms.uTime.value=i*1.12+1.7,Zr.uniforms.uProgress.value=s,Zr.uniforms.uIntensity.value=l*.56,$r.visible=!0,$r.position.set(e.mastX,e.mastY-.15,e.mastZ);let g=.92+s*.38+.06*Math.sin(i*12);$r.scale.setScalar(g),$r.rotation.y=i*.32,ei.uniforms.uTime.value=i,ei.uniforms.uIntensity.value=.92+s*.18,ri.scale.setScalar(.75+s*.25+.08*Math.sin(i*15)),o>0&&(ii+=o,ii>=.065&&(ii=0,U(e.mastX,e.mastY+.45,e.mastZ,2,3994268,0xa8ffcf,2,4.6,.46,.56)))}function ro(e){if(f)return;if(!e.aboard){a.visible=!1;return}if(!ja())return;a.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.boatX,i=e.boatZ,o=e.boatHeading,s=Math.cos(o),c=-Math.sin(o);o+Math.PI/2;let l=e.telegraphs,u=l?Math.min(20,l.length):0;G=u;for(let e=0;e<20;e++){let a=pe[e];if(e>=u||!l){a.mesh.visible=!1;continue}let o=l[e];a.mesh.visible=!0,a.mat.uniforms.uTime.value=t,a.mat.uniforms.uColorKind.value=o.color===`deep_violet`?1:o.color===`amber_gold`?2:0,a.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,o.progress)),a.mat.uniforms.uIntensity.value=o.intensity??1;let s=o.styleKind===`charge_lane`?1:o.styleKind===`fan_ray`?2:o.styleKind===`mortar_zone`?3:o.styleKind===`interrupt_ring`?4:o.styleKind===`keg_ring`?5:o.styleKind===`harpoon_aim`?6:o.styleKind===`tentacle_whip_cone`?7:o.styleKind===`snare_grasp_line`?8:o.styleKind===`tidal_crush_crater`?9:o.styleKind===`pearl_siphon_ring`?10:o.styleKind===`outer_tentacle_line`?11:o.color===`amber_gold`?4:o.color===`deep_violet`?3:+(o.shape===`line`);a.mat.uniforms.uStyleKind.value=s;let c=o.heading??0;if(o.shape===`line`){a.mat.uniforms.uShape.value=1;let e=Math.max(1.5,o.radius),t=Math.max(1,o.widthOrAngle??3.4);a.mat.uniforms.uWorldLength.value=e,a.mat.uniforms.uWorldWidth.value=t;let n=Math.cos(c),r=-Math.sin(c);a.mesh.position.set(o.x+e*.5*n,.068,o.z+e*.5*r),a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===8?1.85:1;a.mesh.scale.set(t*.5*i,e*.5,1)}else if(o.shape===`cone`){a.mat.uniforms.uShape.value=2;let e=Math.max(1.5,o.radius),t=Math.max(.08,Math.min(Math.PI*.48,(o.widthOrAngle??Math.PI/3)*.5));a.mat.uniforms.uConeHalfAngle.value=t,a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z);let n=Math.cos(c),r=-Math.sin(c);a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===7?1.12:1;a.mesh.scale.set(e*i,e*i,1)}else{a.mat.uniforms.uShape.value=0;let e=Math.max(.8,o.radius);a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z),a.mesh.rotation.set(-Math.PI/2,0,0);let t=s===9?1.16:1;a.mesh.scale.set(e*t,e*t,1)}if(n>0&&(s===7||s===9||s===10)&&(lt+=n,lt>=.09)){if(lt=0,s===7){let n=o.radius*(.66+.3*Math.max(0,Math.min(1,o.progress))),r=(o.widthOrAngle??.98)*.5,i=c+Math.sin(t*17.3+e*2.1)*.85*r;U(o.x+Math.cos(i)*n,.22,o.z-Math.sin(i)*n,2,0xffffff,0xffb4b0,2.2,2.8,.62,.36)}else if(s===9){let n=t*5.2+e*1.9,r=o.radius*.92;U(o.x+Math.cos(n)*r,.2,o.z-Math.sin(n)*r,2,0xe8d8ff,5119610,1.5,2.2,.55,.42)}else if(s===10){let n=t*4.6+e*2.7,a=o.radius*(.28+.48*Math.abs(Math.sin(t*2.1)));U(o.x+Math.cos(n)*a,.35,o.z-Math.sin(n)*a,2,0xfff4b8,0xf2a82e,2.4,2.4,.52,.45);let s=o.x-r,c=o.z-i,l=Math.hypot(s,c);if(l>3&&l<=o.radius+3){let e=.18+t*1.8%.62,n=r+s*e,a=i+c*e;U(n,.65+e*1.6,a,2,0xfff6c2,0xffb830,1.8,1.4,.46,.38)}}}}if(si>=0){if(si+=n,si>=li)si=-1,oi.visible=!1;else{let e=si/li,n=1-(1-e)*(1-e);oi.scale.setScalar(1.2+n*ci),ai.uniforms.uTime.value=t,ai.uniforms.uLife.value=Math.max(0,1-e)}}let d=0;for(let e=0;e<di.length;e++){let t=di[e];if(!t.active)continue;t.age+=n;let r=Math.min(1,t.age/t.duration),i=t.startX+(t.targetX-t.startX)*r,a=t.startZ+(t.targetZ-t.startZ)*r,o=.9*(1-r)+.25*r+Math.sin(r*Math.PI)*t.peakHeight;t.mesh.position.set(i,o,a),r>=1?(t.active=!1,t.mesh.visible=!1,U(t.targetX,.45,t.targetZ,10,0xff7426,0xffe464,5.2,5.6,1,.62)):d++}fi=d;let p=0;for(let r=0;r<pi.length;r++){let i=pi[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1;continue}e.reducedMotion||Ma(i,t+r*.43);let a=i.age/i.duration;i.mat.opacity=Math.max(0,(1-a*a)*.96),p++}if(mi=p,_i>=0){if(_i+=n,_i>=yi)_i=-1,gi.visible=!1;else{let e=_i/yi,n=1-(1-e)*(1-e);gi.scale.setScalar(1.5+n*vi),hi.uniforms.uTime.value=t,hi.uniforms.uLife.value=Math.max(0,1-e)}}if(Si>=0){if(Si+=n,Si>=wi)Si=-1,xi.visible=!1;else{let e=Si/wi,n=1-(1-e)**2.2;xi.scale.setScalar(2.4+Ci*1.92*n),bi.uniforms.uTime.value=t,bi.uniforms.uLife.value=Math.max(0,1-e*e)}}if(Di>=0){if(Di+=n,Di>=Oi)Di=-1,Ei.visible=!1;else{let e=Di/Oi,n=1-(1-e)*(1-e);Ei.scale.setScalar(1.4+n*4.4),Ti.uniforms.uTime.value=t,Ti.uniforms.uLife.value=Math.max(0,1-e)}}let m=e.wakeSnap;if(m&&m.active?(Ai.visible=!0,Ai.position.set(r-s*1.2,.072,i-c*1.2),Ai.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),Ai.scale.set(4.2,4.2,1),ki.uniforms.uTime.value=t,ki.uniforms.uProgress.value=Math.max(0,Math.min(1,m.progress)),ki.uniforms.uTurnSign.value=m.turnSign===-1?-1:1):Ai.visible=!1,Ni>=0){if(Ni+=n,Ni>=Pi)Ni=-1,Mi.visible=!1;else{let e=Ni/Pi,n=1-(1-e)*(1-e);Mi.scale.setScalar(1.6+n*7.8),ji.uniforms.uTime.value=t,ji.uniforms.uLife.value=Math.max(0,1-e)}}let h=e.bountyBeacon;if(h&&h.active){Zi(),Ii.visible=!0;let n=e.reducedMotion?0:Math.sin(t*2.1)*.16;if(Ii.position.set(h.x,0,h.z),Wi.position.y=n,Wi.rotation.x=e.reducedMotion?0:Math.sin(t*1.45)*.036,Wi.rotation.z=e.reducedMotion?0:Math.cos(t*1.72)*.038,qi){let n=h.readyToStart?.24:.14;qi.rotation.z=Yi+(e.reducedMotion?0:Math.sin(t*2.9)*n)}if(Ji&&(Ji.rotation.y=Xi+(e.reducedMotion?0:Math.sin(t*4.4)*.2)),!Ki){Li.visible=!0,Li.position.y=n,zi.rotation.y=t*.55;let e=.72+.28*Math.sin(t*(h.readyToStart?7.5:3.6));Vi.scale.setScalar(.92+e*.24)}let r=h.readyToStart?9.2:7.8;Ui.scale.set(r,r,1),Hi.uniforms.uTime.value=t,Hi.uniforms.uReady.value=+!!h.readyToStart;for(let n=0;n<aa.length;n++){let r=aa[n];e.reducedMotion?(r.group.position.y=r.baseY,r.group.rotation.x=r.baseRotX,r.group.rotation.z=r.baseRotZ):(r.group.position.y=r.baseY+Math.sin(t*2.25+r.phase)*.09,r.group.rotation.x=r.baseRotX+Math.sin(t*1.65+r.phase)*.075,r.group.rotation.z=r.baseRotZ+Math.cos(t*1.9+r.phase)*.085)}let i=typeof h.patrolAngleRad==`number`&&Number.isFinite(h.patrolAngleRad);la.visible=i,i?(ca.uniforms.uTime.value=t,ca.uniforms.uPatrolAngle.value=h.patrolAngleRad,ca.uniforms.uActive.value=1):ca.uniforms.uActive.value=0}else Ii.visible=!1;let g=e.regionArena,_=!!(g&&g.active),v=_?null:e.bountyArenaRing??(h&&h.active?{active:!0,x:h.x,z:h.z}:null);if(v&&v.active){ma(),ua.visible=!0,ua.position.set(v.x,0,v.z);let n=h&&h.active?1:1.48;if(ua.scale.set(n,1,n),!e.reducedMotion)for(let e=0;e<da.length;e++){let n=da[e];n.holder.position.y=n.baseY+Math.sin(t*1.35+n.phase)*.06}}else ua.visible=!1;if(_&&g){va.visible=!0;let n=g.bounds,r=Math.max(10,n.maxX-n.minX),i=Math.max(10,n.maxZ-n.minZ),a=(n.minX+n.maxX)*.5,o=(n.minZ+n.maxZ)*.5;ya.uniforms.uTime.value=t,ya.uniforms.uColorAccent.value.setHex(n.accentHex),ya.uniforms.uColorGlow.value.setHex(n.glowHex),ba.uniforms.uTime.value=t,ba.uniforms.uColorGlow.value.setHex(n.glowHex),xa.uniforms.uTime.value=t,xa.uniforms.uColorGlow.value.setHex(n.glowHex),Ca.position.set(n.minX,2.7,o),Ca.scale.set(i,5.4,1),wa.position.set(n.maxX,2.7,o),wa.scale.set(i,5.4,1),Ta.position.set(a,.34,n.minZ),Ta.scale.set(r,3.2,1),Ea.position.set(a,.34,n.maxZ),Ea.scale.set(r,3.2,1),Da.position.set(n.minX,.34,o),Da.scale.set(i,3.4,1),Oa.position.set(n.maxX,.34,o),Oa.scale.set(i,3.4,1),Aa=ka.sync(n.region,g.elements,t,!!e.reducedMotion)}else va.visible=!1,ka.hideAll(),Aa=0;let y=e.bossAttachments;if(y&&y.active){ga.ensureLoaded(),ha.visible=!0,ha.position.set(y.x,y.yOffset??0,y.z),ha.rotation.y=y.heading;let e=y.scale&&y.scale>0?y.scale:1;ha.scale.setScalar(e);let t=ga.sync(y.bossId,y.destroyedParts,y.hitFlash);for(let e=0;e<t.length;e++)Ga(y.x,y.z,t[e])}else ha.visible=!1;_e.uniforms.uTime.value=t,ye.uniforms.uTime.value=t;let b=e.bossCannonballs,x=b?Math.min(16,b.length):0;xe=x;for(let e=0;e<16;e++){let n=be[e];if(e>=x||!b){n.group.visible=!1;continue}let r=b[e];n.group.visible=!0;let i=Math.max(.88,(r.radius??1.25)*1.02);n.group.position.set(r.x,.92,r.z),n.group.scale.setScalar(i);let a=r.vx??0,o=r.vz??0;a*a+o*o>.01&&(P.set(a,0,o).normalize(),ce.setFromUnitVectors(I,P),n.group.quaternion.copy(ce));let s=.9+.22*Math.sin(t*28+e*1.7);n.moltenCap.scale.setScalar(.92+.14*Math.sin(t*22+e)),n.trailOuter.scale.set(1,s,1),n.trailInner.scale.set(1,.88+.24*Math.cos(t*32+e),1);let c=Math.sin(t*14+e*2.1);n.smokeA.position.set(.16*c,-1.95,.1*Math.cos(t*12+e)),n.smokeA.scale.setScalar(.82+.18*c),n.smokeB.position.set(-.18*c,-2.55,-.12*Math.sin(t*11+e)),n.smokeB.scale.setScalar(.98-.16*c),n.smokeC.position.set(.14*Math.cos(t*10+e),-3.12,.1*c),n.smokeC.scale.setScalar(.72+.14*Math.cos(t*13+e))}let ee=Number.isFinite(e.dt)&&e.dt>0?Math.min(.08,e.dt):0,S=0;for(let e=0;e<9;e++){let n=De[e];if(!n.active)continue;n.age+=ee;let r=Math.min(1,n.age/n.duration),i=Math.max(0,r-.08),a=n.startX+(n.targetX-n.startX)*r,o=n.startZ+(n.targetZ-n.startZ)*r,s=.98*(1-r)+1.25*r+Math.sin(r*Math.PI)*n.peakY,c=n.startX+(n.targetX-n.startX)*i,l=n.startZ+(n.targetZ-n.startZ)*i,u=.98*(1-i)+1.25*i+Math.sin(i*Math.PI)*n.peakY;n.group.position.set(a,s,o);let d=a-c,f=s-u,p=o-l;d*d+f*f+p*p>1e-5&&(P.set(d,f,p).normalize(),ce.setFromUnitVectors(I,P),n.group.quaternion.copy(ce)),n.trailOuter.scale.set(1,.88+.22*Math.sin(t*28+e*1.4),1),n.trailInner.scale.set(1,.86+.24*Math.cos(t*32+e),1);let m=Math.sin(t*14+e*1.9);n.smokeA.position.set(.12*m,-1.65,.08*Math.cos(t*12+e)),n.smokeB.position.set(-.14*m,-2.18,-.08*Math.sin(t*11+e)),r>=1?(n.active=!1,n.group.visible=!1,U(n.targetX,1.3,n.targetZ,n.isCrit?10:6,n.isCrit?0xffe46b:0xff9f38,0xffffff,n.isCrit?5.6:4,n.isCrit?5:3.5,n.isCrit?.98:.72,.46)):S+=1}ke=S;let C=e.bossKegs,w=0;for(let n=0;n<6;n++){let r=Re[n],i=C&&n<C.length?C[n]:null;if(!i||!i.active){r.kegGroup.visible=!1,r.shadowMesh.visible=!1,r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.blastRingMesh.visible=!1;continue}w+=1;let a=Math.max(.05,i.flightDurationSec??.9),o=i.flightElapsedSec??a;if(i.thrown&&o<a){let e=Math.max(0,Math.min(1,o/a)),s=i.startX??i.x,c=i.startZ??i.z,l=i.targetX??i.x,u=i.targetZ??i.z,d=i.peakHeight??8.5,f=s+(l-s)*e,p=c+(u-c)*e,m=1.2*(1-e)+.45*e+Math.sin(e*Math.PI)*d;r.kegGroup.visible=!0,r.kegGroup.position.set(f,m,p),r.kegGroup.rotation.set(t*5.2+n,t*3.4,0),r.sparkCluster.scale.setScalar(.85+.25*Math.sin(t*28+n)),r.sparkCluster.rotation.y=t*8+n,r.shadowMesh.visible=!0,r.shadowMesh.position.set(f,.045,p),r.shadowMesh.scale.setScalar(Math.max(.55,1.35-m/Math.max(1,d)*.72));let h=r.arcPositions;for(let e=0;e<10;e++){let t=e/10,n=Math.min(1,(e+.56)/10),r=e*6;h[r+0]=s+(l-s)*t,h[r+1]=1.2*(1-t)+.35*t+Math.sin(t*Math.PI)*d,h[r+2]=c+(u-c)*t,h[r+3]=s+(l-s)*n,h[r+4]=1.2*(1-n)+.35*n+Math.sin(n*Math.PI)*d,h[r+5]=c+(u-c)*n}r.arcGeom.getAttribute(`position`).needsUpdate=!0,r.arcLine.visible=!0,r.targetRingMesh.visible=!0,r.targetRingMesh.position.set(l,.066,u),r.targetRingMesh.scale.setScalar(Math.max(1.05,3*(1-e*.54))),r.targetRingMat.opacity=.55+e*.35,r.blastRingMesh.visible=!1}else{r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.shadowMesh.visible=!1;let a=e.reducedMotion?0:Math.sin(t*3.8+n*1.4)*.16;r.kegGroup.visible=!0,r.kegGroup.position.set(i.x,.44+a,i.z),r.kegGroup.rotation.set(Math.sin(t*2.4+n)*.12,t*.45+n,Math.cos(t*2.1+n)*.1);let o=Math.max(.1,i.fuseDurationSec??3.2),s=i.fuseRemainingSec??o,c=i.thrown?Math.max(.06,Math.min(1,1-s/o)):.35,l=.78+.36*Math.abs(Math.sin(t*(c>.72?36:18)+n))+c*.42;r.sparkCluster.scale.setScalar(l),r.sparkCluster.rotation.y=t*10.5+n,r.sparkMat.color.setHex(c>.8?0xfff8d0:0xffd040);let u=Math.max(2.8,i.blastRadius??6.2);r.blastRingMesh.visible=!0,r.blastRingMesh.position.set(i.x,.064,i.z),r.blastRingMesh.scale.set(u,u,1),r.blastRingMat.uniforms.uTime.value=t,r.blastRingMat.uniforms.uProgress.value=c,r.blastRingMat.uniforms.uIntensity.value=i.thrown?.96:.74}}ze=w;let T=e.bossHarpoon;if(T&&T.active&&T.phase===`reeling`){ie.set(T.bossX,1.45,T.bossZ),oe.set(T.targetX,.78,T.targetZ),P.subVectors(oe,ie);let e=P.length();if(e>.2){P.divideScalar(e),ce.setFromUnitVectors(I,P),Ve.visible=!0,Ve.position.addVectors(ie,oe).multiplyScalar(.5),Ve.quaternion.copy(ce),Ve.scale.set(1.95,e,1.95),Be.emissiveIntensity=.58+.42*Math.sin(t*20),Je.visible=!0,Je.position.copy(oe),Je.quaternion.copy(ce),Je.scale.setScalar(1.15);let n=T.bossX-T.targetX,r=T.bossZ-T.targetZ,i=Math.hypot(n,r);if(i>2.2){let e=Math.max(4,Math.min(26,i-2.6)),a=n/i,o=r/i;tt.visible=!0,tt.position.set(T.targetX+a*(e*.5+1.2),.07,T.targetZ+o*(e*.5+1.2)),tt.rotation.set(-Math.PI/2,0,Math.atan2(-a,-o)),tt.scale.set(2.2,e*.5,1),et.uniforms.uTime.value=t,et.uniforms.uProgress.value=.5,et.uniforms.uIntensity.value=.96}else tt.visible=!1;rt.visible=!0,rt.position.set(T.targetX,.078,T.targetZ);let a=4.2+.35*Math.sin(t*10);rt.scale.set(a,a,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!1}else if(e.matriarchSnare?.active){Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!0,rt.position.set(e.matriarchSnare.x,.082,e.matriarchSnare.z);let n=5.35+.36*Math.sin(t*6.5);rt.scale.set(n,n,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!1;let E=e.matriarchPearlFlare;if(E&&E.active){it.visible=!0;let e=Math.max(0,Math.min(1,E.progress)),n=e>.72?.2*Math.sin(t*24):.1*Math.sin(t*11),r=.78+e*.86+n;it.position.set(E.x,E.y??3.65,E.z),it.rotation.y=Math.sin(t*(.8+e*1.8))*.35,it.scale.setScalar(r),at.uniforms.uTime.value=t,at.uniforms.uIntensity.value=.85+e*.55}else it.visible=!1;if(ft>=0){if(ft+=n,ft>=pt)ft=-1,dt.visible=!1;else{let e=ft/pt,n=1-(1-e)*(1-e);dt.scale.setScalar(1.4+n*6.2),ut.uniforms.uTime.value=t,ut.uniforms.uLife.value=Math.max(0,1-e)}}xt.uniforms.uTime.value=t;let D=0;if(l)for(let e=0;e<u&&D<6;e++){let n=l[e];if(!(n.styleKind===`mortar_zone`||n.color===`deep_violet`&&n.shape===`ring`&&n.styleKind!==`tidal_crush_crater`))continue;let r=Math.max(0,Math.min(1,n.progress)),i=Ct[D++];if(r<.08){i.group.visible=!1;continue}let a=(r-.08)/.92,o=Math.max(.55,19.5*(1-a*a)),s=(1-a)*2.4*Math.cos(e*2.1),c=(1-a)*2.4*Math.sin(e*2.1);i.group.visible=!0,i.group.position.set(n.x+s,o,n.z+c),i.group.rotation.set(.14*(1-a),t*2.4+e,-.14*(1-a)),i.group.scale.setScalar(1.08),i.flame.scale.set(1,.88+.28*Math.sin(t*28+e),1),i.smokeA.scale.setScalar(.82+.16*Math.sin(t*16+e)),i.smokeB.scale.setScalar(.98+.18*Math.cos(t*14+e))}for(let e=D;e<6;e++)Ct[e].group.visible=!1;let O=e.detachedHeadTrail;if(O&&O.length>=2){let e=Math.min(12,O.length),n=O.length-e,r=wt;for(let t=0;t<12;t++){let i=t<e?n+t:O.length-1,a=O[i],o=O[Math.max(0,i-1)],s=O[Math.min(O.length-1,i+1)],c=s.x-o.x,l=s.z-o.z,u=Math.hypot(c,l);u>.001?(c/=u,l/=u):(c=1,l=0);let d=-l,f=c,p=t/11,m=.42+p*1.15,h=.68+Math.sin(p*Math.PI)*.22,g=t*6;r[g+0]=a.x+d*m,r[g+1]=h,r[g+2]=a.z+f*m,r[g+3]=a.x-d*m,r[g+4]=h,r[g+5]=a.z-f*m}Dt.getAttribute(`position`).needsUpdate=!0,Ot.uniforms.uTime.value=t,Ot.uniforms.uIntensity.value=.96,Q.visible=!0}else Q.visible=!1;if(Ft>=0){if(Ft+=n,Ft>=It)Ft=-1,Pt.visible=!1;else{let e=Ft/It,n=1-(1-e)*(1-e);Pt.scale.setScalar(1.4+n*3.8),Nt.uniforms.uTime.value=t,Nt.uniforms.uLife.value=Math.max(0,1-e)}}let te=e.boatBoost;if(Rt>0&&(Rt=Math.max(0,Rt-n)),te&&te.active||Rt>0){let e=te&&te.active?Math.max(0,Math.min(1,te.progress)):0,a=zt>0?Math.max(0,Math.min(1,Rt/zt)):0,o=Math.max(e,a),l=o>.25?.98:o/.25,u=te&&te.active?te.invulnerable?1:.88:Math.max(0,(a-.3)/.7)*.92,d=te?.perfect||Bt?1:0;if(At.visible=!0,At.position.set(r-s*3.8,.34,i-c*3.8),At.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),At.scale.set(3.4,5.8,1),kt.uniforms.uTime.value=t,kt.uniforms.uIntensity.value=l,kt.uniforms.uPerfect.value=d,Mt.visible=u>.02,Mt.visible&&(Mt.position.set(r+s*.35,.36,i+c*.35),Mt.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),Mt.scale.set(3.4,4.4,1),jt.uniforms.uTime.value=t,jt.uniforms.uIntensity.value=u,jt.uniforms.uPerfect.value=d),n>0&&o>.22&&(Lt+=n,Lt>=.045)){Lt=0;let e=-c,t=s,n=r-s*2.2,a=i-c*2.2,o=d>.5?0xffe066:5699327;U(n+e*1.15,.28,a+t*1.15,2,o,0xffffff,3.6,3.2,.72,.42),U(n-e*1.15,.28,a-t*1.15,2,o,0xffffff,3.6,3.2,.72,.42)}}else At.visible=!1,Mt.visible=!1,Bt=!1,Lt=0;e.vaneHomingPreviews!==void 0&&Za(e.vaneHomingPreviews,t,e.reducedMotion),e.vaneHomingBalls!==void 0&&Qa(e.vaneHomingBalls,t,e.reducedMotion),e.vaneDragonfire!==void 0&&$a(e.vaneDragonfire,t,n,e.reducedMotion),e.vaneFogSplit===void 0?qr>0&&to(null,t,n,e.reducedMotion):to(e.vaneFogSplit,t,n,e.reducedMotion),e.vaneSpookyChannel!==void 0&&no(e.vaneSpookyChannel,t,n,e.reducedMotion),_a.update(e.voltaicVisualState??null,e.voltaicAnchors??null,n,t,e.reducedMotion,e.boatX,e.boatZ);let k=e.playerSink;if(Mn=0,k&&k.active){let r=Math.max(0,Math.min(1,k.progress)),i=k.heading??e.boatHeading??0,a=k.listSign??1,o=Math.cos(i),s=Math.sin(i),c=s,l=o,u=Math.max(3.8,k.hullLength*.96)*(.86+r*.66),d=Math.min(1,r*8),f=r>.88?Math.max(.35,1-(r-.88)/.18):1;Ht.visible=!0,Ht.position.set(k.x,.35,k.z),Ht.scale.set(u,u,1),Vt.uniforms.uTime.value=e.reducedMotion?.5:t,Vt.uniforms.uProgress.value=r,Vt.uniforms.uAlpha.value=d*f;let p=k.submergedShadowAlpha??0;Wt.visible=p>.02,Wt.visible&&(Wt.position.set(k.x,.335,k.z),Wt.rotation.set(-Math.PI/2,0,i),Wt.scale.set(Math.max(3.4,k.hullLength*.82),Math.max(3.4,k.hullLength*.82),1),Ut.uniforms.uAlpha.value=p);let m=k.geyserIntensity??0;Gt.visible=m>.03;let h=Math.max(1.25,k.hullLength*.28);if(Gt.visible){Gt.position.set(k.x-c*a*h,.18,k.z-l*a*h);let e=.72+m*.52,t=.32+m*.96;Gt.scale.set(e,t,e),qt.opacity=Math.min(.84,m*.88),Jt.opacity=Math.min(.9,m*.94)}let g=r<.14?Math.sin(Math.min(1,r/.14)*Math.PI):0;if(Qt.visible=g>.04,Qt.visible){Qt.position.set(k.x-c*a*(h*.65),.95,k.z-l*a*(h*.65));let e=.55+g*.95;Qt.scale.setScalar(e),Qt.rotation.y=i+r*4.5,Yt.opacity=Math.min(.92,g*.95)}let _=r<.76;for(let e=0;e<tn.length;e++){let t=tn[e];if(!_){t.mesh.visible=!1;continue}let n=((r*2.6+t.phase)%1+1)%1,i=1-Math.max(0,(r-.58)/.18),a=Math.sin(n*Math.PI)*.72*i;if(t.mesh.visible=a>.03,t.mesh.visible){let e=1.15+n*2.85+Math.max(0,r-.25)*.8,i=.42+n*1.05;t.mesh.position.set(k.x-o*(.25+n*.95)+t.driftX*n,e,k.z+s*(.25+n*.95)+t.driftZ*n),t.mesh.scale.setScalar(i),t.mat.opacity=a}}let v=r>=.16;if(on.visible=v,v){let n=Math.min(1,(r-.16)/.18),u=Math.max(0,r-.34)*1.45,d=.75+(1.75+k.hullLength*.16)*(n*(2-n))+u,f=n<1?.95*(1-n)+.16*n+Math.sin(n*Math.PI)*1.15:.18+(e.reducedMotion?0:Math.sin(t*2.8+.7)*.08);on.position.set(k.x-c*a*d-o*.7,f,k.z-l*a*d+s*.7),on.rotation.set(n<1?n*2.6:e.reducedMotion?.12:Math.sin(t*2.2)*.18,i+.5+(e.reducedMotion?0:t*.18),n<1?n*1.9:e.reducedMotion?.08:Math.cos(t*2)*.16)}let y=r>=.2;if(pn.visible=y,y){let n=Math.min(1,(r-.2)/.18),u=Math.max(0,r-.38)*1.35,d=.8+(1.65+k.hullLength*.14)*(n*(2-n))+u,f=n<1?.9*(1-n)+.18*n+Math.sin(n*Math.PI)*.95:.18+(e.reducedMotion?0:Math.sin(t*3.1+2.1)*.07);pn.position.set(k.x+o*(1.2+u*.55)+c*a*(d*.55),f,k.z-s*(1.2+u*.55)+l*a*(d*.55)),pn.rotation.set(Math.PI*.5+(e.reducedMotion?0:Math.sin(t*2.5+1.1)*.18),i-.4+(e.reducedMotion?0:t*.22),n<1?n*3.2:e.reducedMotion?0:Math.cos(t*2.3)*.15)}let b=r>=.24,x=Math.max(0,r-.24)*3.4;for(let n=0;n<xn.length;n++){let r=xn[n];if(r.mesh.visible=b,b){let i=1.15+x*(.72+n%2*.35),a=e.reducedMotion?0:Math.sin(t*3.2+r.phase)*.08;r.mesh.position.set(k.x+r.dirX*i,.22+a,k.z+r.dirZ*i),r.mesh.rotation.set(e.reducedMotion?.06:Math.sin(t*2.6+r.phase)*.16,r.yaw0+(e.reducedMotion?0:t*.24*(n%2==0?1:-1)),e.reducedMotion?.04:Math.cos(t*2.3+r.phase)*.12)}}let ee=k.anglerPhase===`floating`,S=k.anglerX??k.x,C=k.anglerZ??k.z,w=k.lifeRingSplashProgress??0;if(ee){if(jn||(jn=!0,e.reducedMotion||U(S,.38,C,10,0xf6feff,6483199,4.6,4.2,.72,.34)),Cn.visible=!0,Cn.position.set(S,.36,C),Cn.scale.set(2.45,2.45,1),Sn.uniforms.uProgress.value=w>0?w:1,Sn.uniforms.uTime.value=e.reducedMotion?.3:t,Sn.uniforms.uAlpha.value=.92,wn.visible=w>.01&&w<.92,wn.visible){let e=Math.sin(w*Math.PI);wn.position.set(S,.18,C),wn.scale.set(.75+w*.75,.35+e*1.15,.75+w*.75)}}else jn=!1,Cn.visible=!1,wn.visible=!1;let T=.42;for(let n=0;n<On.length;n++){let i=On[n];if(r<T){i.mesh.visible=!1;continue}let a=(((r-T)*2.4+i.phase)%1+1)%1,o=Math.sin(a*Math.PI)*.95;if(i.mesh.visible=o>.05,i.mesh.visible){Mn+=1;let r=e.reducedMotion?0:Math.sin(t*4.2+n*1.7)*.24,s=e.reducedMotion?0:Math.cos(t*3.8+n*1.3)*.24,c=i.spread*(.55+a*.85);i.mesh.position.set(k.x+Math.cos(i.ang)*c+r,.35+a*2.35,k.z+Math.sin(i.ang)*c+s);let l=i.radius*(.62+Math.sin(a*Math.PI)*.68);i.mesh.scale.setScalar(l),i.mat.uniforms.uAlpha.value=o}}if(!e.reducedMotion&&n>0&&(r<.62&&(kn+=n,kn>=.14&&(kn=0,U(k.x,1.15,k.z,2,4937059,0xd8e8f4,2.2,3.8,1.15,.95))),r>=.14&&r<=.96&&(An+=n,An>=(r>=.68?.18:.1)))){An=0;let e=.75+r*1.1;U(k.x+Math.sin(t*7.3)*e,.36,k.z+Math.cos(t*6.1)*e,r>=.68?2:3,0xf8ffff,7794431,2.2,3.2,.62,r>=.68?.38:.56)}}else{Ht.visible=!1,Wt.visible=!1,Gt.visible=!1,Qt.visible=!1,on.visible=!1,pn.visible=!1,Cn.visible=!1,wn.visible=!1;for(let e=0;e<tn.length;e++)tn[e].mesh.visible=!1;for(let e=0;e<xn.length;e++)xn[e].mesh.visible=!1;for(let e=0;e<On.length;e++)On[e].mesh.visible=!1;kn=0,An=0,jn=!1}W(n)}function io(){return{mounted:o,activeTelegraphs:G,activeMortarShells:fi,activeChainArcs:mi,activeBossCannonballs:xe,activePlayerCannonballs:ke,activeBossThrownKegs:ze,bossHarpoonRopeVisible:Ve.visible,matriarchSnareAuraVisible:rt.visible&&!Ve.visible,matriarchPearlFlareVisible:it.visible,activeVaneHomingPreviews:Rn,activeVaneHomingBalls:Sr,activeVaneDragonfireZones:Lr,vaneDragonfireWindupVisible:Cr.visible,vaneDragonfireBeamVisible:kr.visible,vaneFogSplitVisible:zr.visible,activeVaneCloneBursts:qr,vaneSpookyChannelVisible:Jr.visible||$r.visible,voltaicVfx:_a.getStats(),boatBoostVisible:At.visible,wakeSnapWaveVisible:Ai.visible,bountyBeaconVisible:Ii.visible,bountyArenaRingVisible:ua.visible,regionArenaBarrierVisible:va.visible,activeRegionArenaElements:Aa,regionArenaGlbsLoadedCount:ka.getLoadedAssetKeys().length,regionArenaLoadedAssetKeys:[...ka.getLoadedAssetKeys()],bountyArenaBuoyGlbLoaded:Ki,bountyArenaWrecksGlbLoaded:pa,bossAttachmentsVisible:ha.visible,bossAttachmentsGlbLoaded:ga.isGlbLoaded(),hitStopRemainingSec:Number(Fi.toFixed(4)),activeParticleCount:de,playerSinkFoamVisible:Ht.visible,playerSinkAnglerSplashVisible:Cn.visible,playerSinkGlossyBubblesActive:Mn,playerSinkPropsVisible:on.visible&&pn.visible}}function ao(){f=!0,ga.dispose(),_a.dispose(),se(a,!0),h.dispose(),v.dispose(),x.dispose(),C.dispose(),w.dispose(),yn.dispose(),bn.dispose(),Ut.dispose(),Kt.dispose(),qt.dispose(),Jt.dispose(),Yt.dispose(),en.dispose();for(let e=0;e<tn.length;e++)tn[e].mat.dispose();nn.dispose(),rn.dispose(),an.dispose(),sn.dispose(),cn.dispose(),ln.dispose(),mn.dispose(),hn.dispose(),Sn.dispose(),Tn.dispose(),Dn.dispose();for(let e=0;e<On.length;e++)On[e].mat.dispose();T.dispose(),D.dispose(),te.dispose(),k.dispose(),ne.dispose(),K.dispose(),me.dispose(),ge.dispose(),ve.dispose(),J.dispose(),Se.dispose(),Ce.dispose(),we.dispose(),Te.dispose(),Ee.dispose(),Hi.dispose(),ca.dispose(),ta.dispose(),na.dispose(),ra.dispose(),ia.dispose(),$i.dispose(),ea.dispose(),je.dispose(),Ne.dispose(),Fe.dispose(),Le.dispose(),We.dispose(),Ge.dispose(),Ke.dispose(),qe.dispose(),mt.dispose(),ht.dispose(),gt.dispose(),_t.dispose(),vt.dispose(),Dt.dispose(),Vn.dispose(),Wn.dispose(),Kn.dispose(),jr.dispose(),Nr.dispose(),Fr.dispose(),$.dispose(),Wr.dispose(),Sa.dispose(),ya.dispose(),ba.dispose(),xa.dispose(),ka.dispose(),o=!1}return{root:a,update:ro,updateAdmiralVaneHomingPreviews:Za,updateAdmiralVaneHomingSalvo:Qa,updateAdmiralVaneDragonfire:$a,updateAdmiralVaneFogSplitAndBursts:to,triggerAdmiralVaneCloneBurst:eo,updateAdmiralVaneSpookyChannel:no,consumeHitStopDt:Na,triggerBroadsideBurst:Pa,triggerRamProwImpact:Fa,launchMortarShell:Ia,triggerChainLightning:La,triggerEmpShockwave:Ra,triggerPearlSiphonBlast:za,triggerPlayerHullImpact:Ba,triggerWakeSnap:Ha,triggerPerfectWake:Ua,triggerBreakHitStop:Wa,triggerPartBreakBurst:Ga,triggerSequentialBroadsideMuzzle:Ka,triggerWaterGeyser:qa,triggerHarpoonSnapBurst:Ja,triggerBoatBoost:Ya,triggerDodgeEvadeBurst:Xa,triggerPlayerBoatSinkBurst:Va,getStats:io,dispose:ao}}var Cr={captain_barnacle:new URL(new URL(`boss_captain_barnacle-BvDyl7aN.glb`,import.meta.url).href,``+import.meta.url).href,coral_matriarch:new URL(new URL(`boss_coral_matriarch-CBeLQVVQ.glb`,import.meta.url).href,``+import.meta.url).href,admiral_vane:new URL(new URL(`boss_admiral_vane-DWbVXjZJ.glb`,import.meta.url).href,``+import.meta.url).href,voltaic_leviathan:new URL(new URL(`boss_voltaic_leviathan-CVg0R7KX.glb`,import.meta.url).href,``+import.meta.url).href,dread_empress_morgana:new URL(new URL(`boss_dread_empress_morgana-CDcGOZOk.glb`,import.meta.url).href,``+import.meta.url).href,charybdis_prime:new URL(new URL(`boss_charybdis_prime-OtrIhWTm.glb`,import.meta.url).href,``+import.meta.url).href},wr={captain_barnacle:{isShip:!0,scale:1.12,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},coral_matriarch:{isShip:!1,scale:1.18,headingOffsetRad:Math.PI/2,idleClip:`Idle_Bob`,defeatClip:`Defeat_Submerge`,channelClip:`Channel_PearlSiphon`},admiral_vane:{isShip:!0,scale:1.1,headingOffsetRad:0,idleClip:`Idle_Sail`,broadsideClip:`Broadside_Salvo`,dragonfireClip:`Dragonfire_Breath`,fogLeapClip:`Fog_Leap`,channelClip:`Channel_Soulfire`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Sink`},voltaic_leviathan:{isShip:!1,scale:1.34,headingOffsetRad:Math.PI/2,idleClip:`Idle_Swim`,arcBreathClip:`Attack_ArcBreath`,stormSurgeClip:`Attack_StormSurge`,tempestCoilsClip:`Attack_TempestCoils`,channelClip:`Channel_MaelstromNova`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Dive`},dread_empress_morgana:{isShip:!0,scale:1.08,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},charybdis_prime:{isShip:!1,scale:1.16,headingOffsetRad:Math.PI/2,idleClip:`Swim_Stalk`,defeatClip:`Defeat_Dive`,channelClip:`Core_Channel`}},Tr=.28,Er=.56,Dr=2.08,Or=13.8,kr=.75,Ar=2,jr={whip:new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,grab:new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href},Mr=R(e=>{let n=jr[e];if(!n)return Promise.resolve(null);let r=ce({priority:`normal`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;F(r),r.traverse(e=>{if(!(e instanceof M))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>Tr&&(r.metalness=Tr,r.roughness=Math.max(.42,r.roughness))}}),L(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})}),Nr=R(e=>{let n=Cr[e];if(!n)return Promise.resolve(null);let r=ce({priority:`high`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;F(r),r.traverse(e=>{if(!(e instanceof M))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>Tr&&(r.metalness=Tr,r.roughness=Math.max(.42,r.roughness))}}),L(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})});function Pr(e){return e.trim().toLowerCase().replace(/^(attach|weakpoint)_/,``).replace(/_\d+$/,``).replace(/[^a-z0-9]/g,``)}function Fr(e,n){let r=U(n.scene);F(r);let i=[],a=new Map,o=null,s=null,c=null,l=null,u=null,d=null,f=null,p=null,m=0;r.traverse(n=>{if(n.type===`Bone`){m+=1,n.name===`Bone_PearlEye`?o=n:n.name===`Bone_JawMouth`?s=n:n.name===`Bone_LanternMast`?c=n:n.name===`Bone_SternLantern`?l=n:n.name===`Head`?u=n:n.name===`Jaw_Lower`?d=n:n.name===`Dorsal_Crest`?f=n:n.name===`Tail_Fluke`&&(p=n);return}if(n instanceof v&&(n.frustumCulled=!1),n.name&&n.name.toLowerCase().startsWith(`weakpoint_`)&&!(n.parent?.name&&n.parent.name.toLowerCase().startsWith(`weakpoint_`)&&n.parent.type!==`Bone`)){let e=Pr(n.name),t=a.get(e);t?t.push(n):a.set(e,[n])}if(!(n instanceof M))return;let r=(Array.isArray(n.material)?n.material:[n.material]).map(n=>{if(n instanceof t){let t=n.clone(),r=t.name.toLowerCase(),a=r.includes(`voltaic_fin_`)||r.includes(`voltaic_storm_horns`),o=r.includes(`voltaic_body_scales`)||r.includes(`voltaic_head_armor`),s=r.includes(`voltaic_amber_eyes`),c=r.includes(`voltaic_belly_plates`)||r.includes(`voltaic_ivory_fangs`);return e===`voltaic_leviathan`&&(o||a?(t.color.multiplyScalar(1.38),t.color.lerp(new y(2673906),a?.28:.22),t.roughness=Math.min(t.roughness,.44)):c&&(t.color.multiplyScalar(1.32),t.color.lerp(new y(0xa8f4ff),.16),t.roughness=Math.min(t.roughness,.46)),t.metalness>Tr&&(t.metalness=Tr)),t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity,__isPearlEye:r.includes(`pearl_eye`),__isEmeraldGlow:r.includes(`emerald_glow`),__isVoltaicFin:a,__isVoltaicBodyGlow:o,__isVoltaicEye:s,__isVoltaicPaleAccent:c},i.push(t),t}return n});n.material=Array.isArray(n.material)?r:r[0]});let h=new D(r),g=new Map,_=new Map,b=[];for(let e=0;e<n.animations.length;e++){let t=n.animations[e];g.set(t.name,h.clipAction(t)),_.set(t.name,Math.max(.05,t.duration)),b.push(t.name)}return{bossId:e,root:r,mixer:h,actions:g,clipDurations:_,clipNames:b,materials:i,weakpointNodes:a,pearlEyeBone:o,jawMouthBone:s,lanternMastBone:c,sternLanternBone:l,voltaicHeadBone:u,voltaicJawBone:d,voltaicDorsalCrestBone:f,voltaicTailFlukeBone:p,boneCount:m,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function $(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(r.timeScale&&r.timeScale>0?r.timeScale:1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(ie,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(oe,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function Ir(e,t=.05){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function Lr(n={}){let r=new i;r.name=`bounty-bosses-3d-root`,r.visible=!1;let o=new i;o.name=`bounty-boss-rig-holder`,r.add(o);let s=new a(0xc2f8ff,0,26,1.45);s.name=`voltaic-leviathan-hero-light`,s.visible=!1,s.castShadow=!1,r.add(s);let c=new i;c.name=`matriarch-outer-tentacle-holder`,c.visible=!1,r.add(c);let u=new i;u.name=`matriarch-snare-grab-holder`,u.visible=!1,r.add(u);let d=!1,f=null,p=null,h=1.4,_=null,v=!1,ee=0,S=0,C={x:0,z:0};function w(e){let t=new y(2067080),n=new y(0xd86c72);for(let r=0;r<e.materials.length;r++){let i=e.materials[r],a=i.name.toLowerCase();a.includes(`sucker`)||a.includes(`coral`)||a.includes(`tip`)?i.color.lerp(n,.38):i.color.lerp(t,.36),i.metalness>Tr&&(i.metalness=Tr),i.roughness=Math.max(.42,i.roughness)}}function T(){le||d||(d=!0,Mr.load(`whip`).then(e=>{if(!e||le)return;let t=Fr(`coral_matriarch`,e);w(t),c.add(t.root),f=t;let n=t.actions.get(`Whip_Attack`)??t.actions.values().next().value??null;n&&(n.enabled=!0,n.setLoop(ie,1),n.clampWhenFinished=!0,n.play(),p=n,h=t.clipDurations.get(`Whip_Attack`)??Math.max(.4,n.getClip().duration)),I(c,!0)}),Mr.load(`grab`).then(e=>{if(!e||le)return;let t=Fr(`coral_matriarch`,e);w(t),u.add(t.root),_=t,I(u,!0)}))}let E=new i;E.name=`barnacle-detached-ironjaw-head`,E.visible=!1,r.add(E);let D=new i;D.name=`barnacle-detached-ironjaw-pivot`,E.add(D);let O=new N(.68,3,12,1,!0),te=new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new y(0xfff5c0)},uColorMid:{value:new y(0xff7d1e)},uColorEdge:{value:new y(0xd8320c)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorHot;
      uniform vec3 uColorMid;
      uniform vec3 uColorEdge;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        float along = clamp(vUv.y, 0.0, 1.0); // 0 at iron collar -> 1 at trailing wispy tip
        float ndv = abs(dot(normalize(vNormalV), normalize(vViewPos)));
        float softEdge = pow(clamp(ndv, 0.0, 1.0), 1.2);
        float flicker = 0.68 + 0.32 * sin(vUv.x * 25.13 - along * 12.0 + uTime * 24.0) * cos(along * 9.0 - uTime * 18.0);
        float alpha = smoothstep(0.0, 0.14, along) * pow(max(0.0, 1.0 - along), 1.55) * softEdge * flicker * 0.88 * uIntensity;
        if (alpha < 0.01) discard;
        vec3 col = mix(uColorHot, uColorMid, smoothstep(0.04, 0.48, along));
        col = mix(col, uColorEdge, smoothstep(0.45, 0.92, along));
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
      }
    `}),k=new M(O,te);k.name=`detached-ironjaw-thruster`,k.rotation.z=Math.PI/2,k.position.set(-2.05,.05,0),E.add(k);let A=new N(.36,1.95,10,1,!0),ne=new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new y(0xffffff)},uColorMid:{value:new y(0xffe066)},uColorEdge:{value:new y(0xff6a18)}},vertexShader:te.vertexShader,fragmentShader:te.fragmentShader}),re=new M(A,ne);re.name=`detached-ironjaw-thruster-core`,re.rotation.z=Math.PI/2,re.position.set(-1.55,.05,0),E.add(re);let j=new e(.11,6,5),oe=new m({color:0xffd858,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),P=Array.from({length:4},(e,t)=>{let n=new M(j,oe);return n.name=`detached-ironjaw-spark-${t}`,E.add(n),n}),F=new b(.46,.09,8,18),ce=new m({color:0xffd65c,transparent:!0,opacity:.72,blending:2,depthWrite:!1}),L=new M(F,ce);L.name=`detached-ironjaw-thruster-ring`,L.rotation.y=Math.PI/2,L.position.set(-.78,.05,0),E.add(L);let R=!1;function z(e){if(R)return;let n=null;if(e.scene.traverse(e=>{n||e.name&&e.name.toLowerCase().startsWith(`weakpoint_coralram`)&&e.type!==`Bone`&&(n=e)}),!n)return;e.scene.updateMatrixWorld(!0);let r=n,a=new i;if(r.traverse(e=>{if(!(e instanceof M))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.emissive.setHex(0xff5a1f),t.emissiveIntensity=.24,t}return e}),r=new M(e.geometry,Array.isArray(e.material)?n:n[0]);r.name=`detached-${e.name}`,r.castShadow=!1,r.receiveShadow=!1,r.matrixAutoUpdate=!0,e.updateWorldMatrix(!0,!1),r.position.setFromMatrixPosition(e.matrixWorld),r.quaternion.setFromRotationMatrix(e.matrixWorld),r.scale.setFromMatrixScale(e.matrixWorld),a.add(r)}),a.children.length===0)return;let o=new x().setFromObject(a),s=new ae;o.getCenter(s),a.position.sub(s),D.add(a),R=!0,I(E,!0)}let B=!1,le=!1,ue=new Set,de=new Map,V=null,fe=new g(4.8,8.6);function U(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          // vUv.y = 1 near hull stern, 0 trailing aft; vUv.x = 0..1 across wake width
          float along = vUv.y;
          float across = abs(vUv.x * 2.0 - 1.0);
          float coneW = mix(0.84, 0.22, along);
          float vArm = exp(-pow((across - coneW) / 0.16, 2.0));
          float inner = (1.0 - smoothstep(0.0, coneW, across)) * 0.34;
          float foamRipple = 0.62 + 0.38 * sin(along * 20.0 + uTime * 9.5 + across * 7.0) * cos(along * 11.0 - uTime * 6.2);
          float endFade = smoothstep(0.0, 0.32, along) * (1.0 - smoothstep(0.86, 1.0, along));
          float alpha = clamp((vArm * 0.56 + inner) * foamRipple * endFade * 0.72 * uOpacity, 0.0, 0.68);
          if (alpha < 0.01) discard;
          vec3 col = mix(vec3(0.76, 0.94, 0.98), vec3(0.97, 0.995, 1.0), clamp(vArm * 0.75 + foamRipple * 0.25, 0.0, 1.0));
          gl_FragColor = vec4(col, alpha);
        }
      `})}let W=Array.from({length:Ar},(e,t)=>{let n=new i;n.name=`admiral-vane-clone-${t}`,n.visible=!1;let a=U(),o=new M(fe,a);return o.name=`admiral-vane-clone-wake-${t}`,o.rotation.set(-Math.PI/2,0,-Math.PI/2),o.position.set(-5.4,.064,0),o.renderOrder=3,o.castShadow=!1,o.receiveShadow=!1,n.add(o),r.add(n),{holder:n,wakeMesh:o,wakeMat:a,rig:null,lastAnimState:`idle`}}),pe=0,G=!1,K=0;function q(){pe=0;for(let e=0;e<W.length;e++)W[e].holder.visible=!1}function me(e){if(e.rig)return e.rig;if(!V||le)return null;let t=Fr(`admiral_vane`,V);return t.root.visible=!0,e.holder.add(t.root),e.rig=t,$(t,wr.admiral_vane.idleClip,0,{loop:`repeat`,forceRestart:!0}),I(e.holder,!0),t}let he=null,ge=null,_e=0,ve=!1,ye=-1,J=-1,Y=!1,be=!1,xe=null,Se=0,Ce={x:0,z:0,heading:0},we=null,Te=0,Ee=new y(0xffb892),De=new y(0xffd65c),Oe=new y(0xfff2b8),ke=new y(4390840),Ae=new y(4650751),je=new y(4650751),Me=new y(0xffca3a),Ne=new y(4117744),Pe=2.15,Fe=new y,Ie=new ae,Le=new ae;function X(e,t=0,n=0,r=0,i=0,a=null){if(!e||i<=.01){s.visible=!1,s.intensity=0;return}s.visible=!0;let o=Math.cos(r),c=-Math.sin(r);s.position.set(t-2.4+o*1.4,7.6,n+4.2+c*1.4),s.intensity=i,a===`amber_channel`?s.color.setHex(0xffeab8):a===`violet_coils`?s.color.setHex(0xdcc8ff):a===`coral_attack`?s.color.setHex(0xd8f4ff):s.color.setHex(0xc4f8ff)}function Re(){if(B||le)return;let e=n.getSeaDynamicGroup?.();e&&(e.add(r),B=!0)}function ze(e){le||de.has(e)||ue.has(e)||(ue.add(e),Nr.load(e).then(t=>{if(!t||le)return;e===`admiral_vane`&&(V=t);let n=Fr(e,t);n.root.visible=!1,o.add(n.root),de.set(e,n),e===`captain_barnacle`&&z(t),I(r,!0)}))}function Be(e){let t=null;return de.forEach((n,r)=>{let i=r===e;n.root.visible=i,i&&(t=n)}),t}function Ve(e,t){return e===`break_dim`?{hex:3577520,intensity:.55+.1*Math.sin(t*5)}:e===`amber_channel`?{hex:0xffd24c,intensity:3.15+.42*Math.sin(t*14)}:e===`violet_coils`?{hex:0xc26eff,intensity:2.85+.38*Math.sin(t*11)}:e===`coral_attack`?{hex:0xff6256,intensity:2.75+.36*Math.sin(t*12)}:{hex:4650751,intensity:2.15+.24*Math.sin(t*4.8)}}function He(e,t,n,r,i=0,a=0,o=null,s=.016){let c=Math.max(0,Math.min(1,t)),l=n?.08+.05*Math.sin(r*9):0;if(o){let e=Ve(o,r);je.setHex(e.hex);let t=Math.min(1,Math.max(.08,s*6.5));Ae.lerp(je,t),Pe+=(e.intensity-Pe)*t}for(let t=0;t<e.materials.length;t++){let n=e.materials[t],s=Number(n.userData.__baseEmissiveHex??0),u=Number(n.userData.__baseEmissiveIntensity??0),d=s===0?0:u;if(o&&(n.userData.__isVoltaicFin||n.userData.__isVoltaicBodyGlow)){if(c>.04)n.emissive.copy(Ee),n.emissiveIntensity=Math.max(d,1.85+c*1.1);else{n.emissive.copy(Ae);let e=n.userData.__isVoltaicFin?1.15:.96;n.emissiveIntensity=Math.max(.45,Pe*e)}}else if(o&&n.userData.__isVoltaicEye)n.emissive.copy(c>.04?Ee:Me),n.emissiveIntensity=o===`break_dim`?.85:2.85+.45*Math.sin(r*9);else if(o&&n.userData.__isVoltaicPaleAccent)c>.04?(n.emissive.copy(Ee),n.emissiveIntensity=.55+c*.45):(n.emissive.copy(Ne),n.emissiveIntensity=o===`break_dim`?.14:.34);else if(n.userData.__isPearlEye&&i>.05){n.emissive.copy(Oe);let e=i>=1.5?2.6+.75*Math.sin(r*14):1.05+.35*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else if(n.userData.__isEmeraldGlow&&a>.05&&c<=.04){n.emissive.copy(ke);let e=a>=1.5?1.95+.55*Math.sin(r*12):1.15+.3*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else c>.04?(n.emissive.copy(Ee),n.emissiveIntensity=Math.max(d,c*.35)):l>.02?(n.emissive.copy(De),n.emissiveIntensity=Math.max(d,l)):(Fe.setHex(s),n.emissive.copy(Fe),n.emissiveIntensity=u)}}function Ue(e,t){let n=[],r=new Set,i=0;for(let e=0;e<t.parts.length;e++){let n=t.parts[e];n.destroyed&&(i+=1,r.add(Pr(n.meshKey)),r.add(Pr(n.id)))}let a=t.parts.length>0&&i===t.parts.length;return e.weakpointNodes.forEach((i,o)=>{let s=r.has(o);!s&&e.bossId===`captain_barnacle`&&o===`coralram`&&t.detachedHead?.launchedOnce&&(s=!0),!s&&e.bossId===`coral_matriarch`&&o===`matriarchcrown`&&(s=a),!s&&r.size>0&&r.forEach(e=>{e&&(o.includes(e)||e.includes(o))&&(s=!0)});for(let e=0;e<i.length;e++)i[e].visible=!s,s&&n.push(i[e].name.replace(/_\d+$/,``))}),n}let We=[];function Ge(e){if(le)return;Re();let t=e.reducedMotion?0:Math.min(.08,Math.max(0,e.dt));if(!e.aboard)r.visible=!1,X(!1),E.visible=!1,c.visible=!1,u.visible=!1,q(),G=!1,xe=null,he=null,ge=null;else if(K=e.elapsedSec,e.fight&&e.fight.status===`active`){let n=e.fight;xe=null;let i=ge===n.bossId;ge=null,(he!==n.bossId||i)&&(he=n.bossId,be=i,ve=!1,_e=0,J=-1,Y=!1,we=null,Te=0,We=[]),ze(n.bossId),n.bossId===`coral_matriarch`&&T();let a=Be(n.bossId),s=wr[n.bossId];if(r.visible=!!a,!a){X(!1);return}let l=n.bossId===`voltaic_leviathan`?Er:0;if(o.position.set(e.bossX,l,e.bossZ),o.rotation.set(0,e.bossHeading+s.headingOffsetRad,0),o.scale.setScalar(s.scale),n.bossId===`coral_matriarch`&&n.matriarchOuterTentacle.active&&f){let e=n.matriarchOuterTentacle;c.visible=!0,c.position.set(e.x,0,e.z),c.rotation.set(0,e.angle+Math.PI/2,0);let r=Math.max(.75,Math.min(1.5,e.length/Or));c.scale.set(1.04,1.04,r);let i=e.modeDurationSec>0?Math.max(0,Math.min(1,e.modeTimerSec/e.modeDurationSec)):1,a=e.mode===`telegraph`?i*.61:e.mode===`slam`?.61+i*.21:.82+i*.18;p&&(p.time=a*h,f.mixer.update(0),t>0&&(f.mixerTime+=t))}else c.visible=!1;if(n.bossId===`coral_matriarch`&&_){let r=n.matriarchSnare,i=r.active,a=r.breakBurstSeq>ee;ee=r.breakBurstSeq,i&&!v?(S=0,$(_,`Grab_Constrict`,.12,{loop:`repeat`,forceRestart:!0})):(!i&&v||a)&&(S=kr,$(_,`Grab_Break`,.08,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})),v=i,i?C={x:e.playerX??r.anchorX,z:e.playerZ??r.anchorZ}:S>0&&(S=Math.max(0,S-t));let o=i||S>0;u.visible=o,o&&(u.position.set(C.x,0,C.z),!e.reducedMotion&&i&&(u.rotation.y+=t*.45),t>0&&(_.mixer.update(t),_.clipElapsed+=t,_.mixerTime+=t))}else u.visible=!1,v=!1,S=0;if(n.bossId===`captain_barnacle`&&n.detachedHead?.active&&R){let t=n.detachedHead,r=e.reducedMotion?0:e.elapsedSec,i=t.mode===`stunned`,a=t.mode===`lunge`,o=e.reducedMotion?0:Math.sin(r*(i?24:14))*(i?.08:.14),c=e.reducedMotion?0:Math.sin(r*(a?28:18)),l=i?Math.sin(r*22)*.34:c*.14;E.visible=!0,E.position.set(t.x,(i?.62:.82)+o,t.z),E.rotation.set(i?.18:0,t.heading,l),E.scale.setScalar(s.scale*(a?1.24:1.18)),D.scale.set(1+Math.abs(c)*(a?.14:.08),1+c*(a?.15:.09),1);let u=i?.3:a?1.42:1,d=(.82+.28*Math.sin(r*28))*u;k.scale.set(.9+d*.18,.85+d*.45,.9+d*.18),re.scale.set(.85+d*.16,.82+d*.4,.85+d*.16),te.uniforms.uTime.value=r,te.uniforms.uIntensity.value=i?.45+.3*Math.abs(Math.sin(r*22)):Math.min(1.15,.8+d*.25),te.uniforms.uColorMid.value.setHex(i?4909311:0xff7d1e),te.uniforms.uColorEdge.value.setHex(i?1476824:0xd8320c),ne.uniforms.uTime.value=r,ne.uniforms.uIntensity.value=i?.4:.92,ne.uniforms.uColorMid.value.setHex(i?0xc2f9ff:0xffe066),oe.color.setHex(i?5698815:0xffdc5c);for(let e=0;e<P.length;e++){let t=((r*2.8+e*.25)%1+1)%1,n=P[e],i=e*1.7+r*5;n.position.set(-1.05-t*2.4,.05+Math.sin(i)*(.28+t*.42),Math.cos(i)*(.28+t*.42)),n.scale.setScalar((1-t)*(a?1.25:.95))}ce.color.setHex(i?4909311:0xffd65c),L.scale.setScalar(.92+d*.18)}else E.visible=!1;We=Ue(a,n),n.bossId===`admiral_vane`?(G=We.some(e=>e.toLowerCase().includes(`lanternmast`)),G&&q()):(G=!1,pe>0&&q());let d=n.bossId===`coral_matriarch`?n.bossMoveMode===`channel`?2:n.isBroken||n.matriarchCrownBroken?1.15:0:0,m=n.bossId===`admiral_vane`?n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`?2:n.activeAttackKey===`dragonfire_breath`?1.6:.45:0,g=n.bossId===`voltaic_leviathan`?H(n)?.emissiveTint??(n.isBroken?`break_dim`:`cyan_idle`):null;if(n.bossId===`voltaic_leviathan`){let t=n.isBroken?34:52+6*Math.sin(e.elapsedSec*5.2);X(!0,e.bossX,e.bossZ,e.bossHeading,t,g)}else X(!1);if(He(a,e.hitFlash,n.isBroken||n.staggerRemainingSec>0,e.elapsedSec,d,m,g,t>0?t:.016),we&&Te>0){if(Te=Math.max(0,Te-t),a.currentClip!==we){let e=we.includes(`Idle`)||we.includes(`Swim`)||we.includes(`Channel`)||we.includes(`Torpedo`)||we.includes(`Stun`)||we.includes(`Flail`);$(a,we,.14,{loop:e?`repeat`:`once`,clampWhenFinished:!e,forceRestart:!0})}Te<=0&&(we=null),t>0&&(a.mixer.update(t),a.clipElapsed+=t,a.mixerTime+=t);return}let y=n.isBroken||n.staggerRemainingSec>0,b=e.hitFlash>.62&&_e<=.62,x=e.salvoPulseSeq??-1,w=x>ye&&ye>=0,O=n.animActionSeq??0,A=O>J&&O>0;if(_e=e.hitFlash,ye=x,J=O,n.bossMoveMode!==`telegraph`&&(Y=!1),!be)be=!0,a.actions.has(`Emerge`)?$(a,`Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):$(a,s.idleClip,0,{loop:`repeat`,forceRestart:!0});else if(a.currentClip!==`Emerge`||Ir(a,.06)){if(n.bossId===`admiral_vane`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(y)$(a,s.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`)$(a,s.channelClip,.18,{loop:`repeat`});else if(A&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===s.idleClip||n.animAction===s.channelClip||n.animAction===(s.breakClip??`Break_Stun`);$(a,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else b&&!t?$(a,s.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===(s.hitClip??`Hit_Recoil`)||a.currentClip===(s.broadsideClip??`Broadside_Salvo`)||a.currentClip===(s.dragonfireClip??`Dragonfire_Breath`)||a.currentClip===(s.fogLeapClip??`Fog_Leap`))&&!Ir(a,.05)||(n.activeAttackKey===`dragonfire_breath`&&a.currentClip!==(s.dragonfireClip??`Dragonfire_Breath`)?$(a,s.dragonfireClip??`Dragonfire_Breath`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):n.activeAttackKey===`phantom_fog_leap`&&a.currentClip!==(s.fogLeapClip??`Fog_Leap`)?$(a,s.fogLeapClip??`Fog_Leap`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):w||n.bossMoveMode===`telegraph`&&!Y&&n.activeAttackKey===`phantom_broadside_salvo`?(n.bossMoveMode===`telegraph`&&(Y=!0),$(a,s.broadsideClip??`Broadside_Salvo`,.12,{loop:`once`,forceRestart:w,timeScale:e})):$(a,s.idleClip,.22,{loop:`repeat`}))}else if(s.isShip){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||n.bossMoveMode===`keg_drop`);if(y)$(a,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||A&&n.animAction===`Jaw_Lunge`))$(a,`Jaw_Lunge`,.1,{loop:`once`,forceRestart:A,timeScale:e});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`keg_drop`||A&&n.animAction===`Keg_Drop`))$(a,`Keg_Drop`,.1,{loop:`once`,forceRestart:A,timeScale:e});else if(b&&!t)$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0});else if(a.currentClip!==`Hit_Recoil`||Ir(a,.05)){if(n.bossMoveMode===`channel`)$(a,`Channel_Attack`,.18,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&A&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===`Channel_Attack`||n.animAction===`Break_Stun`||n.animAction===`Idle_Sail`?`repeat`:`once`;$(a,n.animAction,.12,{loop:t,forceRestart:!0,timeScale:e})}else(a.currentClip===`Jaw_Lunge`||a.currentClip===`Keg_Drop`||a.currentClip===`Broadside_Salvo`)&&!Ir(a,.05)||(w||n.bossId!==`captain_barnacle`&&n.bossMoveMode===`telegraph`&&!Y?(n.bossMoveMode===`telegraph`&&(Y=!0),$(a,`Broadside_Salvo`,.12,{loop:`once`,forceRestart:w,timeScale:e})):$(a,`Idle_Sail`,.22,{loop:`repeat`}))}}else if(n.bossId===`coral_matriarch`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(y)$(a,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(a,`Channel_PearlSiphon`,.18,{loop:`repeat`});else if(A&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===`Idle_Bob`||n.animAction===`Channel_PearlSiphon`||n.animAction===`Break_Stun`,r=n.animAction===`Tidal_Crush`?.12:.1;$(a,n.animAction,r,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else b&&!t?$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===`Hit_Recoil`||a.currentClip===`Tentacle_Whip`||a.currentClip===`Snare_Grasp`||a.currentClip===`Tidal_Crush`)&&!Ir(a,.05)||$(a,`Idle_Bob`,.22,{loop:`repeat`})}else if(n.bossId===`voltaic_leviathan`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`charge`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(n.isBroken)$(a,s.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(a,s.channelClip,.18,{loop:`repeat`});else if(A&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===s.idleClip||n.animAction===s.channelClip||n.animAction===(s.breakClip??`Break_Stun`);$(a,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else b&&!t?$(a,s.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===(s.hitClip??`Hit_Recoil`)||a.currentClip===(s.arcBreathClip??`Attack_ArcBreath`)||a.currentClip===(s.stormSurgeClip??`Attack_StormSurge`)||a.currentClip===(s.tempestCoilsClip??`Attack_TempestCoils`))&&!Ir(a,.05)||(n.activeAttackKey===`voltaic_coil_cage`&&a.currentClip!==(s.stormSurgeClip??`Attack_StormSurge`)?$(a,s.stormSurgeClip??`Attack_StormSurge`,.1,{loop:`repeat`,timeScale:e}):n.activeAttackKey===`voltaic_spiral_barrage`&&a.currentClip!==(s.arcBreathClip??`Attack_ArcBreath`)?$(a,s.arcBreathClip??`Attack_ArcBreath`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_wave_curtain`&&a.currentClip!==(s.tempestCoilsClip??`Attack_TempestCoils`)?$(a,s.tempestCoilsClip??`Attack_TempestCoils`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_ring_pulse`&&a.currentClip!==s.channelClip?$(a,s.channelClip,.12,{loop:`repeat`,timeScale:e}):$(a,s.idleClip,.22,{loop:`repeat`}))}else y?ve?(a.currentClip===`Stun_Roll_Enter`&&Ir(a,.05)||a.currentClip!==`Stun_Roll_Enter`)&&$(a,`Stun_Flail`,.14,{loop:`repeat`}):$(a,`Stun_Roll_Enter`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):ve?$(a,`Stun_Recover`,.12,{loop:`once`,forceRestart:!0}):a.currentClip===`Stun_Recover`&&!Ir(a,.06)||(b&&n.bossMoveMode!==`charge`?$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):a.currentClip===`Hit_Recoil`&&!Ir(a,.05)||(n.bossMoveMode===`charge`?$(a,`Charge_Torpedo`,.08,{loop:`repeat`}):n.bossMoveMode===`telegraph`?$(a,`Charge_Telegraph`,.12,{loop:`once`,clampWhenFinished:!0}):n.bossMoveMode===`channel`?$(a,s.channelClip,.18,{loop:`repeat`}):$(a,`Swim_Stalk`,.22,{loop:`repeat`})))}ve=y,t>0&&(a.mixer.update(t),a.clipElapsed+=t,a.mixerTime+=t)}else if(E.visible=!1,c.visible=!1,u.visible=!1,v=!1,S=0,q(),G=!1,xe){ge=null;let n=Be(xe),i=wr[xe];if(!n){xe=null,r.visible=!1,X(!1);return}r.visible=!0;let a=Math.max(0,1-Se/.9),s=xe===`voltaic_leviathan`?Er*a:0;o.position.set(Ce.x,s,Ce.z),o.rotation.set(0,Ce.heading+i.headingOffsetRad,0),o.scale.setScalar(i.scale),xe===`voltaic_leviathan`?X(a>.02,Ce.x,Ce.z,Ce.heading,34*a,`break_dim`):X(!1),He(n,0,!1,e.elapsedSec,0,0,xe===`voltaic_leviathan`?`break_dim`:null,t>0?t:.016),n.currentClip!==i.defeatClip&&$(n,i.defeatClip,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),t>0&&(n.mixer.update(t),n.clipElapsed+=t,n.mixerTime+=t,Se+=t),Se>=Dr&&(xe=null,he=null,r.visible=!1,X(!1))}else if(e.patrol){let n=e.patrol;q(),G=!1,ze(n.bossId);let i=Be(n.bossId),a=wr[n.bossId];if(he=n.bossId,ge=n.bossId,r.visible=!!i,!i){X(!1);return}let s=n.bossId===`voltaic_leviathan`?Er:0;o.position.set(n.x,s,n.z),o.rotation.set(0,n.heading+a.headingOffsetRad,0),o.scale.setScalar(a.scale),n.bossId===`voltaic_leviathan`?X(!0,n.x,n.z,n.heading,28,`cyan_idle`):X(!1),i.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),We=[],He(i,0,!1,e.elapsedSec,0,0,n.bossId===`voltaic_leviathan`?`cyan_idle`:null,t>0?t:.016),i.currentClip!==a.idleClip&&$(i,a.idleClip,.22,{loop:`repeat`}),t>0&&(i.mixer.update(t),i.clipElapsed+=t,i.mixerTime+=t)}else ge=null,he=null,r.visible=!1,X(!1)}function Ke(e,t,n,r){if(le)return;ze(e),xe=e,he=e,ge=null,Se=0,Ce={x:t,z:n,heading:r};let i=Be(e);i&&$(i,wr[e].defeatClip,.1,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})}function qe(e,t=2){let n=he??xe;if(!n)return!1;let r=de.get(n);if(!r||!r.actions.has(e))return!1;we=e,Te=Math.max(.2,t);let i=e.includes(`Idle`)||e.includes(`Swim`)||e.includes(`Channel`)||e.includes(`Torpedo`)||e.includes(`Stun`)||e.includes(`Flail`);return $(r,e,.1,{loop:i?`repeat`:`once`,clampWhenFinished:!i,forceRestart:!0}),!0}function Je(){he=null,ge=null,xe=null,we=null,Te=0,J=-1,Y=!1,We=[],E.visible=!1,c.visible=!1,u.visible=!1,v=!1,S=0,q(),G=!1,X(!1),r.visible=!1}function Ye(){let e=he??xe,t=e?de.get(e)??null:null;return{mounted:B,visible:r.visible&&!!t,patrolling:!!(ge&&r.visible&&t),activeBossId:e,glbLoaded:!!t,loadedBossIds:Array.from(de.keys()),currentClip:t?.currentClip??null,clipNames:t?[...t.clipNames]:[],mixerTime:t?Number(t.mixerTime.toFixed(3)):0,boneCount:t?.boneCount??0,defeatPlaying:!!xe,hiddenWeakpoints:[...We],detachedHeadVisible:E.visible,outerTentacleVisible:c.visible,snareGrabVisible:u.visible,activeVaneClones:pe}}function Xe(){if(!le){le=!0,de.forEach(e=>{e.mixer.stopAllAction()}),de.clear();for(let e=0;e<W.length;e++)W[e].rig?.mixer.stopAllAction(),W[e].rig=null;fe.dispose(),X(!1),s.dispose(),se(r,!0)}}let Ze=new ae;function Qe(e){if(he!==`coral_matriarch`||!r.visible)return!1;let t=de.get(`coral_matriarch`);if(!t||!t.root.visible)return!1;if(o.updateMatrixWorld(!0),t.pearlEyeBone){t.pearlEyeBone.getWorldPosition(Ze);let n=o.rotation.y-wr.coral_matriarch.headingOffsetRad;return e.x=Ze.x+Math.cos(n)*.52,e.y=Ze.y+.14,e.z=Ze.z-Math.sin(n)*.52,!0}let n=o.rotation.y-wr.coral_matriarch.headingOffsetRad;return e.x=o.position.x+Math.cos(n)*1.9,e.y=3.65,e.z=o.position.z-Math.sin(n)*1.9,!0}function $e(e,t){if(he!==`admiral_vane`)return null;let n=t??Ie,i=de.get(`admiral_vane`);if(i&&i.root.visible&&r.visible){o.updateMatrixWorld(!0);let t=e===`jaw_mouth`?i.jawMouthBone:e===`lantern_mast`?i.lanternMastBone:i.sternLanternBone;if(t)return t.getWorldPosition(n),n}let a=o.rotation.y-wr.admiral_vane.headingOffsetRad,s=Math.cos(a),c=-Math.sin(a),l=wr.admiral_vane.scale;return e===`jaw_mouth`?n.set(o.position.x+s*4.72*l,1.55*l,o.position.z+c*4.72*l):e===`lantern_mast`?n.set(o.position.x-s*2.06*l,3.05*l,o.position.z-c*2.06*l):n.set(o.position.x-s*3.68*l,2.45*l,o.position.z-c*3.68*l),n}function et(e,t,n=K,i=!1){if(le||!e||e.length===0||G||!r.visible||he!==`admiral_vane`){q();return}ze(`admiral_vane`);let a=i||!Number.isFinite(t)||t<=0?0:Math.min(.08,t),o=wr.admiral_vane,s=0;for(let t=0;t<Ar;t++){let r=W[t],c=t<e.length?e[t]:null;if(!c||!c.alive){r.holder.visible=!1;continue}let l=me(r);if(!l){r.holder.visible=!1;continue}s+=1,r.holder.visible=!0;let u=c.emergeProgress===void 0?1:Math.max(.08,Math.min(1,c.emergeProgress)),d=c.splitOriginX!==void 0&&u<1?c.splitOriginX+(c.x-c.splitOriginX)*u:c.x,f=c.splitOriginZ!==void 0&&u<1?c.splitOriginZ+(c.z-c.splitOriginZ)*u:c.z;r.holder.position.set(d,0,f),r.holder.rotation.set(0,c.heading+o.headingOffsetRad,0),r.holder.scale.setScalar(o.scale*(.86+.14*u)),l.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),He(l,c.hitFlash??0,!1,n,0,.45);let p=(c.animState??`idle`).toLowerCase(),m=p!==r.lastAnimState;r.lastAnimState=p,p.includes(`broadside`)||p.includes(`salvo`)||p.includes(`fire`)||p.includes(`attack`)?$(l,o.broadsideClip??`Broadside_Salvo`,.1,{loop:`once`,forceRestart:m}):p.includes(`fog`)||p.includes(`leap`)||p.includes(`split`)?$(l,o.fogLeapClip??`Fog_Leap`,.08,{loop:`once`,forceRestart:m}):p.includes(`hit`)||p.includes(`recoil`)?$(l,o.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:m}):(l.currentClip===(o.broadsideClip??`Broadside_Salvo`)||l.currentClip===(o.fogLeapClip??`Fog_Leap`)||l.currentClip===(o.hitClip??`Hit_Recoil`))&&!Ir(l,.05)||$(l,o.idleClip,.18,{loop:`repeat`}),r.wakeMat.uniforms.uTime.value=i?0:n,r.wakeMat.uniforms.uOpacity.value=u,a>0&&(l.mixer.update(a),l.clipElapsed+=a,l.mixerTime+=a)}pe=s}function tt(e,t){if(he!==`voltaic_leviathan`)return null;let n=t??Le,i=de.get(`voltaic_leviathan`);if(i&&i.root.visible&&r.visible){o.updateMatrixWorld(!0);let t=e===`jaw`?i.voltaicJawBone??i.voltaicHeadBone:e===`head`?i.voltaicHeadBone:e===`dorsal_crest`?i.voltaicDorsalCrestBone:i.voltaicTailFlukeBone;if(t)return t.getWorldPosition(n),n}let a=o.rotation.y-wr.voltaic_leviathan.headingOffsetRad,s=Math.cos(a),c=-Math.sin(a),l=wr.voltaic_leviathan.scale,u=o.position.y;return e===`jaw`||e===`head`?n.set(o.position.x+s*4.2*l,u+2.35*l,o.position.z+c*4.2*l):e===`dorsal_crest`?n.set(o.position.x+s*.4*l,u+3.25*l,o.position.z+c*.4*l):n.set(o.position.x-s*5.6*l,u+1.15*l,o.position.z-c*5.6*l),n}return{root:r,update:Ge,triggerDefeat:Ke,getPearlEyeWorldPosition:Qe,getAdmiralVaneAnchorWorldPosition:$e,getVoltaicAnchorWorldPosition:tt,syncAdmiralVaneClones:et,forceClip:qe,clear:Je,getStats:Ye,dispose:Xe}}function Rr(e){return{seaInteractions3D:Me({getSeaDynamicGroup:e.getSeaDynamicGroup,triggerSonarVisualPulse:e.triggerSonarVisualPulse,setFogClearBoost:e.setFogClearBoost,loadRegionGlb:e.loadRegionGlb}),seaHazards3D:We({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaMonsters3D:mt({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaCombat3D:Sr({getSeaDynamicGroup:e.getSeaDynamicGroup}),bountyBosses3D:Lr({getSeaDynamicGroup:e.getSeaDynamicGroup})}}export{Rr as createSeaWorld3DControllers};