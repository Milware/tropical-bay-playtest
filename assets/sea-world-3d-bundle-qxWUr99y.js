import{$n as e,At as t,C as n,Ct as r,G as i,Ht as a,It as o,J as s,Kn as c,Kt as l,Lt as u,P as d,Rn as f,Tt as p,Un as m,Vt as h,Z as g,Zn as _,_ as v,ar as y,c as b,ct as ee,d as x,h as S,i as C,l as w,nr as T,p as E,st as te,tr as ne,u as D,ut as O,vt as k,wt as A,y as j,yr as M,yt as re,z as N}from"./three-core-DpUEXYrV.js";import{Dr as P,Ei as ie,Gi as ae,Si as oe,Ti as F,xi as I,xr as L}from"./core-base-B2HMvSoj.js";import{F as se,P as R}from"./core-catalog-PSTdPfnQ.js";import{Mo as ce,Ms as z,Ns as B,Ps as le}from"./core-sim-CIOvTMcP.js";import{m as ue}from"./core-world-meta-DvUOKvPn.js";import{n as de}from"./three-runtime-Ci1zDKGA.js";import{Bn as fe,Ln as V,Rn as pe,Vn as H}from"./core-gameplay-DSgKUhjY.js";import"./core-sea-progress-QcDxxfrj.js";var me=86,he=72,U=14,ge=1.25,W=.88,_e=5.6324000000000005,G=13.5,ve=.3,ye=2.85,be=.24,xe=new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href,K={amber:L.amber.beaconRockTintHex,reef:L.reef.beaconRockTintHex,ocean:L.ocean.beaconRockTintHex,fog:L.fog.beaconRockTintHex,strange:L.strange.beaconRockTintHex,rift:L.rift.beaconRockTintHex},q={amber:{tintHex:0xffe5b4,glintHex:0xffdf6e},reef:{tintHex:0xb4f2e8,glintHex:7272424},ocean:{tintHex:0xa2cce8,glintHex:8378623},fog:{tintHex:9365704,glintHex:6487998},strange:{tintHex:0xa4d6ff,glintHex:7663359},rift:{tintHex:0xd984a2,glintHex:0xff6ea8}};function Se(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=128,e.height=32;let t=e.getContext(`2d`);if(!t)return null;let n=t.createImageData(128,32),r=n.data;for(let e=0;e<32;e++){let t=(e+.5)/32;for(let n=0;n<128;n++){let i=(n+.5)/128,a=Math.sin(i*Math.PI)**1.35,o=.22+.24*Math.sin(i*Math.PI),s=Math.abs(t-.5)/Math.max(.05,o),c=s>=1?0:Math.cos(s*Math.PI*.5)**1.8,l=Math.max(0,Math.min(1,a*c)),u=(e*128+n)*4;r[u]=255,r[u+1]=255,r[u+2]=255,r[u+3]=Math.round(l*255)}}t.putImageData(n,0,0);let i=new E(e);return i.needsUpdate=!0,i}function J(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=96,e.height=96;let t=e.getContext(`2d`);if(!t)return null;t.clearRect(0,0,96,96);let n=t.createRadialGradient(48,48,4,48,48,44);n.addColorStop(0,`rgba(255,255,255,0.68)`),n.addColorStop(.42,`rgba(220,250,255,0.28)`),n.addColorStop(.78,`rgba(180,235,255,0.06)`),n.addColorStop(1,`rgba(180,235,255,0)`),t.fillStyle=n,t.fillRect(0,0,96,96);let r=new E(e);return r.colorSpace=m,r}var Ce={reef_manta:{url:new URL(new URL(`pet_reef_turtle-DmfJepKI.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_reef_turtle`,targetLength:4.2,submergeFrac:.3,tintHex:0xffffff,emissiveHex:0,emissiveIntensity:0,motionKind:`turtle`},ocean_whale:{url:new URL(new URL(`pet_mini_dolphin-r_vLuX8F.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_ocean_dolphin`,targetLength:4.4,submergeFrac:.28,tintHex:0xf4fbff,emissiveHex:0,emissiveIntensity:0,motionKind:`dolphin`},fog_serpent:{url:new URL(new URL(`pet_baby_shark-Cq2Yu5wM.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_fog_shark`,targetLength:4.6,submergeFrac:.36,tintHex:0xc2f2e4,emissiveHex:4119472,emissiveIntensity:.16,motionKind:`shark`},strange_manta:{url:new URL(new URL(`pet_glow_jelly-DmN8Hi3Q.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_strange_jelly`,targetLength:3.8,submergeFrac:.35,tintHex:0xd8e8ff,emissiveHex:7106303,emissiveIntensity:.26,motionKind:`jelly`},rift_leviathan:{url:new URL(new URL(`pet_abyssal_octo-DdWlUbxn.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_rift_octo`,targetLength:4.4,submergeFrac:.36,tintHex:0xebb0d8,emissiveHex:0xd93cff,emissiveIntensity:.28,motionKind:`octo`}};function Y(e){return{node:e,baseRotX:e.rotation.x,baseRotY:e.rotation.y,baseRotZ:e.rotation.z,basePosY:e.position.y}}function we(e,n){let r=Ce[e],a=new i;a.name=`world-creature-glb-${e}`;let o=n.clone(!0);o.rotation.y=Math.PI*.5,o.updateMatrixWorld(!0);let s=new b().setFromObject(o),c=new M,l=new M;s.getSize(c),s.getCenter(l);let u=Math.max(c.x,c.y,c.z,.001),d=r.targetLength/u;o.scale.setScalar(d),o.position.set(-l.x*d,-s.min.y*d-c.y*d*r.submergeFrac,-l.z*d);let f=new v(r.tintHex),p=new v(r.emissiveHex),m=e=>{if(!(e instanceof t)||/eye|pupil|sclera|iris|mouth|tongue|smile/i.test(e.name||``)||r.tintHex===0xffffff&&r.emissiveIntensity<=0)return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(f),r.emissiveIntensity>0&&(n.emissive.copy(p),n.emissiveIntensity=Math.max(n.emissiveIntensity,r.emissiveIntensity)),n.needsUpdate=!0,n},h=[],g=[],_=[],y=[],ee=[],x=[];return o.traverse(e=>{e.matrixAutoUpdate=!0,e.castShadow=!1,e.receiveShadow=!1,e instanceof A&&(Array.isArray(e.material)?e.material=e.material.map(m):e.material&&=m(e.material));let t=e.name||``;/^Body\b/i.test(t)?h.push(Y(e)):/^Head\b/i.test(t)?g.push(Y(e)):/^Flipper_L/i.test(t)?_.push(Y(e)):/^Flipper_R/i.test(t)?y.push(Y(e)):/^Tail/i.test(t)?ee.push(Y(e)):/^Tentacle/i.test(t)&&x.push(Y(e))}),a.matrixAutoUpdate=!0,a.add(o),P(a),a.updateMatrixWorld(!0),{kind:e,config:r,pivot:a,body:h,head:g,flipperL:_,flipperR:y,tail:ee,tentacles:x}}function Te(e,t,n){if(n)return{heaveY:0,pitchZ:0,rollX:0};let r=t;switch(e.config.motionKind){case`turtle`:{let t=Math.sin(r*2.15),n=Math.cos(r*2.15);for(let r of e.flipperL)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY+t*.24,r.baseRotZ+t*.34);for(let r of e.flipperR)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY-t*.24,r.baseRotZ-t*.34);for(let t of e.head)t.node.rotation.set(t.baseRotX+Math.sin(r*1.4)*.08,t.baseRotY+Math.sin(r*.9)*.1,t.baseRotZ);for(let t of e.tail)t.node.rotation.set(t.baseRotX,t.baseRotY+Math.sin(r*2.15)*.16,t.baseRotZ);return{heaveY:Math.sin(r*1.8)*.16,pitchZ:Math.sin(r*1.8-.6)*.05,rollX:Math.sin(r*1.2)*.06}}case`dolphin`:{let t=r*1.85,n=Math.sin(t),i=Math.sin(r*5.2);for(let t of e.tail)t.node.rotation.set(t.baseRotX+i*.32,t.baseRotY,t.baseRotZ);for(let n of e.flipperL)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ+Math.sin(t)*.16);for(let n of e.flipperR)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ-Math.sin(t)*.16);return{heaveY:.18+Math.max(-.32,n*.62),pitchZ:Math.cos(t)*.22,rollX:Math.sin(r*1.4)*.08}}case`shark`:{let t=Math.sin(r*3.4);for(let n of e.tail)n.node.rotation.set(n.baseRotX,n.baseRotY+t*.38,n.baseRotZ);for(let n of e.body)n.node.rotation.set(n.baseRotX,n.baseRotY-t*.09,n.baseRotZ);return{heaveY:Math.sin(r*1.9)*.14,pitchZ:Math.sin(r*1.5)*.04,rollX:t*.08}}case`jelly`:{let t=Math.sin(r*2.4);for(let n of e.body)n.node.position.y=n.basePosY+t*.03;for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*2.8+t*.95;n.node.rotation.set(n.baseRotX+Math.sin(i)*.26,n.baseRotY,n.baseRotZ+Math.cos(i)*.22)}return{heaveY:.16+t*.24,pitchZ:Math.sin(r*1.2)*.07,rollX:Math.cos(r*1.1)*.08}}case`octo`:{let t=Math.sin(r*2);for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*3.1+t*.78;n.node.rotation.set(n.baseRotX+Math.sin(i)*.32,n.baseRotY,n.baseRotZ+Math.cos(i)*.28)}return{heaveY:.12+t*.22,pitchZ:Math.sin(r*1.3)*.06,rollX:Math.cos(r*1.2)*.07}}}}function Ee(e,n){let r=new v(n),i=e=>{if(!(e instanceof t))return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(r),n.metalness>.34&&(n.metalness=.34,n.roughness=Math.max(n.roughness,.36)),n.needsUpdate=!0,n};e.traverse(e=>{e instanceof A&&(e.castShadow=!1,e.receiveShadow=!0,Array.isArray(e.material)?e.material=e.material.map(i):e.material&&=i(e.material))})}function De(e){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uColor:{value:e.clone()},uOpacity:{value:.64}},vertexShader:`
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
    `})}function Oe(a={}){let o=new i;o.name=`sea-interactions-3d-root`,o.visible=!1;let s=[],c=[],f=[],_=new Set,y=!1,b=null,ee=new n(.14,.42,11.5,8,1,!0),x=new n(ve,ye,G,24,1,!0);x.translate(0,-6.75,0),x.rotateZ(Math.PI*.5);let S=new e(.26,8,6),C=new h(4.8,.58);C.rotateX(-Math.PI*.5);let w=Se(),te=new p({color:0xffffff,map:w??void 0,transparent:!0,opacity:.28,side:2,depthWrite:!1}),D=[-2.2,0,2.2],O=new g(C,te,le.length*D.length);O.name=`sea-slipstream-flow-streaks-instanced`,O.instanceMatrix.setUsage(d),O.frustumCulled=!1,O.castShadow=!1,O.receiveShadow=!1,O.count=0,o.add(O);let k=null;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.28,`rgba(255,255,255,0.55)`),n.addColorStop(.62,`rgba(255,255,255,0.16)`),n.addColorStop(1,`rgba(255,255,255,0.0)`),t.fillStyle=n,t.fillRect(0,0,64,64),k=new E(e),k.colorSpace=m,k.userData.sharedResource=!0}}for(let e of z){let t=new i;t.name=`sea-beacon-${e.region}`,t.position.set(e.x,0,e.z),t.visible=!1;let n=new i;n.name=`sea-beacon-pedestal-${e.region}`;let r=new i;r.name=`sea-beacon-tower-${e.region}`,r.position.y=ge;let a=new i;a.name=`AN_BeaconHead`,r.add(a);let c=new v(e.accentHex),l=new i;l.name=`sea-beacon-beam-pivot-${e.region}`,l.position.set(0,_e,0),l.visible=!1;let u=De(c),d=new A(x,u);d.name=`sea-beacon-cone-a-${e.region}`,d.position.set(be,0,0),d.rotation.set(0,0,-.16),d.renderOrder=6;let f=new A(x,u);f.name=`sea-beacon-cone-b-${e.region}`,f.position.set(-.24,0,0),f.rotation.order=`YXZ`,f.rotation.set(0,Math.PI,-.16),f.renderOrder=6,l.add(d,f);let m=new p({color:7796991,transparent:!0,opacity:.5,blending:2,side:2,depthWrite:!1}),h=new A(ee,m);h.position.y=7.25,h.visible=!1;let g=new T({...k?{map:k}:{},color:c,transparent:!0,opacity:.62,blending:2,depthWrite:!1,fog:!1}),_=new ne(g);_.position.y=_e,_.scale.set(3.8,3.8,1),_.renderOrder=7,t.add(n,r,l,h,_),P(t),o.add(t),s.push({spec:e,root:t,pedestalSlot:n,modelSlot:r,headPivot:a,coreMesh:null,beamPivot:l,echoBeam:h,glowSprite:_,glowMat:g,pedestalMounted:!1,usingGlb:!1})}for(let e=0;e<B.length;e++){let t=B[e],n=q[t.region],r=new i;r.name=`sea-hotspot-${t.id}`,r.position.set(t.x,0,t.z),r.visible=!1;let a=new i;a.name=`sea-hotspot-crate-${t.id}`;let s=new p({color:n.glintHex,transparent:!0,opacity:.68,blending:2,depthWrite:!1}),l=new A(S,s);l.name=`sea-hotspot-glint-${t.id}`,l.scale.set(1.65,.36,.95),l.position.set(0,.84,0),a.add(l);let u=new p({color:new v(t.accentHex),transparent:!0,opacity:.46,blending:2,side:2,depthWrite:!1}),d=new A(ee,u);d.position.y=5.4,d.scale.set(.55,.78,.55),d.visible=!1,r.add(a,d),P(r),o.add(r),c.push({spec:t,root:r,modelSlot:a,glintMesh:l,glintMat:s,echoBeam:d,bobOffset:e*1.13,usingGlb:!1})}for(let e of le){let t=new i;t.name=`sea-slipstream-${e.id}`,t.position.set(e.x,0,e.z),t.rotation.y=e.rotY,t.visible=!1,o.add(t);let n=new v(e.accentHex).lerp(new v(0xffffff),.62);f.push({spec:e,root:t,streakBaseColor:n})}let j=new i;j.name=`sea-world-creature`,j.matrixAutoUpdate=!0,j.visible=!1;let re=null,N=null,ie=null,L=!1,ce=new Map,ue=I(e=>{if(L||typeof window>`u`||typeof fetch!=`function`)return Promise.resolve(null);let t=Ce[e];return t?(ie||=oe({priority:`normal`}),ie.loadAsync(t.url).then(e=>L||!e?.scene?null:(F(e.scene),_.add(t.glbKey),e.scene)).catch(()=>null)):Promise.resolve(null)});o.add(j);function de(e,t){if(L||re!==e)return;ae(j,!1),j.clear();let n=we(e,t);N=n,j.add(n.pivot),j.updateMatrixWorld(!0),o.updateMatrixWorld(!0)}function fe(e){if(!(N&&N.kind===e)&&typeof window<`u`&&typeof fetch==`function`){if(!ue.has(e)){let t=ce.get(e)??0;if(Date.now()<t)return}ue.load(e).then(t=>{L||(t?(ce.delete(e),re!==e||N&&N.kind===e||de(e,t)):ce.set(e,Date.now()+5e3))})}}let V=new h(3.8,3.8);V.rotateX(-Math.PI*.5);let pe=J(),H=new p({...pe?{map:pe}:{},color:7534847,transparent:!0,opacity:.42,blending:2,side:2,depthWrite:!1}),Y=new g(V,H,U);Y.name=`sea-creature-wake-trail`,Y.instanceMatrix.setUsage(d),Y.frustumCulled=!1,Y.visible=!1,o.add(Y);let Oe=new p({...pe?{map:pe}:{},color:6486271,transparent:!0,opacity:0,blending:2,side:2,depthWrite:!1}),ke=new A(new h(2,2),Oe);ke.name=`sea-sonar-fallback-ring`,ke.rotation.x=-Math.PI*.5,ke.position.y=.24,ke.visible=!1,o.add(ke);let Ae=0,je=0,Me=32,Ne=new u(.24,0),Pe=new p({color:0xffffff,transparent:!0,opacity:.92,blending:2,depthWrite:!1}),X=new g(Ne,Pe,he);X.name=`sea-interactions-burst-particles`,X.instanceMatrix.setUsage(d),X.frustumCulled=!1,X.count=0,o.add(X);let Fe=Array.from({length:he},()=>({active:!1,age:0,maxAge:.8,x:0,y:0,z:0,vx:0,vy:0,vz:0,scale:1,color:new v(0xffffff)})),Ie=0,Z=new r,Le=new M,Re=new l,ze=new l,Be=new M,Ve=new v,He=new M(0,1,0);function Ue(e,t,n,r,i,a=5.5){Ve.set(r);for(let r=0;r<i;r++){let o=Fe[Ie];Ie=(Ie+1)%he;let s=r/Math.max(1,i)*Math.PI*2+Math.random()*.5,c=a*(.45+Math.random()*.75);o.active=!0,o.age=0,o.maxAge=.55+Math.random()*.45,o.x=e,o.y=t,o.z=n,o.vx=Math.cos(s)*c,o.vy=2.8+Math.random()*4.2,o.vz=Math.sin(s)*c,o.scale=.7+Math.random()*.75,o.color.copy(Ve)}}function We(){let e=a.getSeaDynamicGroup?.()??null;e&&e!==b&&(b&&b.remove(o),e.add(o),b=e,e.updateMatrixWorld(!0))}function Ge(){y||(y=!0,Promise.all([se(`rock_coastal_stepped`),se(`rock_coastal_twin`),se(`rock_coastal_boulder`)]).then(([e,t,n])=>{if(e||t||n){e&&_.add(`rock_coastal_stepped`);for(let r=0;r<s.length;r++){let a=s[r],o=new i;o.name=`beacon-rock-cluster-${a.spec.region}`;let c=K[a.spec.region],l=r*1.05;if(e){let t=R(e,{scale:3.15,scaleY:2.35,tintHex:c,disableCastShadow:!0});t.position.set(0,-.25,0),t.rotation.y=l,o.add(t)}if(t){let e=R(t,{scale:2.05,scaleY:1.75,tintHex:c,disableCastShadow:!0});e.position.set(1.75,-.35,1.15),e.rotation.y=l+1.9,o.add(e)}if(n){let e=R(n,{scale:1.95,scaleY:1.55,tintHex:c,disableCastShadow:!0});e.position.set(-1.85,-.35,.95),e.rotation.y=l+3.4;let t=R(n,{scale:1.8,scaleY:1.45,tintHex:c,disableCastShadow:!0});t.position.set(.35,-.38,-1.85),t.rotation.y=l+5,o.add(e,t)}ae(a.pedestalSlot,!1),a.pedestalSlot.clear(),a.pedestalSlot.add(o),a.pedestalMounted=!0,a.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),a.loadRegionGlb&&a.loadRegionGlb(`interact_sea_beacon`).then(e=>{if(e&&!L){F(e),_.add(`interact_sea_beacon`);for(let n of s){let r=e.clone(!0);r.scale.setScalar(W),r.traverse(e=>{e.matrixAutoUpdate=!0}),P(r),ae(n.modelSlot,!1),n.modelSlot.clear(),n.modelSlot.add(r),n.headPivot=r.getObjectByName(`AN_BeaconHead`)??r.getObjectByName(`BeaconPrism`)??r;let i=r.getObjectByName(`EM_BeaconCore`)??r.getObjectByName(`BeaconPrism`);if(i){n.root.updateMatrixWorld(!0),i.getWorldPosition(Le);let e=Le.y-n.root.position.y;Number.isFinite(e)&&e>2.25&&(n.beamPivot.position.y=e,n.glowSprite.position.y=e)}let a=null;if(i instanceof A?a=i:i&&i.traverse(e=>{!a&&e instanceof A&&(a=e)}),a){let e=new v(n.spec.accentHex),r=n=>{let r=n.clone();return r.userData={...n.userData,sharedResource:!1},r instanceof t&&r.emissive.copy(e),r};Array.isArray(a.material)?a.material=a.material.map(r):a.material&&(a.material=r(a.material))}n.coreMesh=a,n.usingGlb=!0,n.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),typeof window<`u`&&typeof fetch==`function`&&oe({priority:`low`}).loadAsync(xe).then(e=>{if(e?.scene&&!L){F(e.scene),_.add(`flotsam_crate`);for(let t of c){let n=q[t.spec.region],r=e.scene.clone(!0);r.name=`hotspot-flotsam-crate-${t.spec.id}`,r.scale.setScalar(1.38),r.position.set(0,.08,0),r.traverse(e=>{e.matrixAutoUpdate=!0}),Ee(r,n.tintHex),t.modelSlot.remove(t.glintMesh),ae(t.modelSlot,!1),t.modelSlot.clear(),t.modelSlot.add(r,t.glintMesh),t.usingGlb=!0,t.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}))}function Ke(e,t){for(let n of e)switch(n.type){case`sonar_ping`:a.triggerSonarVisualPulse&&a.triggerSonarVisualPulse(n.x,n.z,n.radius)!==!1||(ke.position.set(n.x,.24,n.z),ke.visible=!0,Ae=0,je=1.85,Me=n.radius),Ue(n.x,1.1,n.z,`#62f8ff`,10,4.2),n.trackedCreature&&Ue(n.trackedCreature.x,1.5,n.trackedCreature.z,`#ffe066`,10,5),n.trackedShadowSwirl&&Ue(n.trackedShadowSwirl.x,1.2,n.trackedShadowSwirl.z,`#a678ff`,10,5);break;case`beacon_lit`:Ue(n.beacon.x,6.05,n.beacon.z,n.beacon.accentHex,n.firstTime?22:12,n.firstTime?7.5:5);break;case`hotspot_collected`:Ue(n.hotspot.x,1.1,n.hotspot.z,n.sonarCharged?`#ffe066`:n.hotspot.accentHex,n.sonarCharged?18:11,5.8),n.fogClearSec&&n.fogClearSec>0&&a.setFogClearBoost?.(n.fogClearSec);break;case`slipstream_passed`:{let e=n.combo===3?`#ffe066`:n.combo===2?`#72f8ff`:n.accentHex;Ue(n.x,1,n.z,e,8+n.combo*5,5.5+n.combo*1.4);break}case`crest_surge_activated`:Ue(n.x,1.4,n.z,`#ffe066`,16,6.2);break;case`titan_wake_activated`:Ue(t.creature.active?t.creature.x:n.creature.centerX,1.5,t.creature.active?t.creature.z:n.creature.centerZ,n.creature.accentHex,14,6.2)}}function qe(e,n,r,i,l,u,d,p){if(We(),o.visible=l,!l)return;Ge(),e.fogClearRemainingSec>0&&a.setFogClearBoost?.(e.fogClearRemainingSec);let m=n.seaWorld?.litBeacons,h=Math.max(0,Math.min(u,.1));for(let n of s){let i=n.spec.x-r,a=n.pedestalMounted&&n.usingGlb&&i>-64&&i<me;if(n.root.visible=a,!a)continue;let o=e.beacons[n.spec.id],s=!!(m&&m.includes(n.spec.region)),c=(o?.sonarRevealedSec??0)>0;if(p||(n.headPivot.rotation.y+=h*(s?1.85:.45),s&&(n.beamPivot.rotation.y=d*.72+n.spec.x*.17)),n.beamPivot.visible=s,n.echoBeam.visible=c&&!s,n.echoBeam.visible){let e=.75+.25*Math.sin(d*7);n.echoBeam.scale.set(e,1,e)}n.coreMesh&&n.coreMesh.material instanceof t&&(n.coreMesh.material.emissiveIntensity=s?2.1:c?1.35:.95);let l=p?1:.9+.12*Math.sin(d*(s?3.2:1.8)+n.spec.x*.05);n.glowMat.opacity=(s?.86:c?.68:.5)*l;let u=(s?4.6:3.6)*l;n.glowSprite.scale.set(u,u,1)}for(let t of c){let n=e.hotspots[t.spec.id],i=!!(n&&n.respawnRemainingSec<=0),a=t.spec.x-r,o=t.usingGlb&&i&&a>-64&&a<me;if(t.root.visible=o,!o||!n)continue;let s=n.sonarChargedSec>0,c=n.sonarRevealedSec>0;p||(t.modelSlot.position.y=Math.sin(d*2+t.bobOffset)*.12,t.modelSlot.rotation.y+=h*(s?.75:.28),t.modelSlot.rotation.z=Math.sin(d*1.55+t.bobOffset)*.06);let l=p?.85:.72+.28*Math.sin(d*(s?6:2.6)+t.bobOffset);t.glintMat.opacity=s?.94:.56*l;let u=s?1.25*l:.95+.15*l;t.glintMesh.scale.set(1.65*u,.36*u,.95*u),t.echoBeam.visible=c||s}let g=0;for(let e of f){let t=e.spec.x-r,n=t>-64&&t<me;if(e.root.visible=n,!n)continue;let i=Math.cos(e.spec.rotY),a=Math.sin(e.spec.rotY);ze.setFromAxisAngle(He,e.spec.rotY);for(let t=0;t<D.length;t++){let n=D[t],r=0,o=.85;if(!p){let n=(d*.42+t*.34+e.spec.x*.03)%1;r=(n-.5)*3.4,o=.55+.55*Math.sin(n*Math.PI)}let s=e.spec.x+r*i+n*a,c=e.spec.z-r*a+n*i;Le.set(s,.09,c),Be.set(o,1,.9+.15*o),Z.compose(Le,ze,Be),O.setMatrixAt(g,Z),O.setColorAt(g,e.streakBaseColor),g++}}O.count=g,O.visible=g>0,g>0&&(O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0));let _=e.creature,v=!!(_.active&&_.spec&&Math.abs(_.x-r)<106);if(j.visible=v,Y.visible=v&&_.wakeTrail.length>0,v&&_.spec){re!==_.spec.modelKind&&(re=_.spec.modelKind,ae(j,!1),j.clear(),N=null,H.color.set(_.spec.accentHex)),fe(_.spec.modelKind);let e=0;if(N&&N.kind===_.spec.modelKind){let t=Te(N,d,p);e=t.heaveY,N.pivot.rotation.set(t.rollX,0,t.pitchZ)}j.position.set(_.x,e,_.z),j.rotation.y=_.heading,j.updateMatrixWorld(!0);let t=Math.min(U,_.wakeTrail.length);Y.count=t;for(let e=0;e<t;e++){let n=_.wakeTrail[e],r=.65+(e+1)/t*1;Le.set(n.x,.09,n.z),Be.set(r,1,r),Z.compose(Le,Re,Be),Y.setMatrixAt(e,Z)}Y.instanceMatrix.needsUpdate=!0}if(ke.visible&&je>0){if(Ae+=h,Ae>=je)ke.visible=!1,Oe.opacity=0;else{let e=Ae/je,t=Math.max(1.2,e*Me);ke.scale.set(t,t,1),Oe.opacity=(1-e)*.72}}let y=0;for(let e=0;e<he;e++){let t=Fe[e];if(!t.active)continue;if(t.age+=h,t.age>=t.maxAge){t.active=!1;continue}t.vy-=9.5*h,t.x+=t.vx*h,t.y=Math.max(.1,t.y+t.vy*h),t.z+=t.vz*h;let n=1-t.age/t.maxAge,r=Math.max(.05,t.scale*n);Le.set(t.x,t.y,t.z),Be.set(r,r,r),Z.compose(Le,Re,Be),X.setMatrixAt(y,Z),X.setColorAt(y,t.color),y++}X.count=y,y>0&&(X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0))}function Je(){return{mounted:b!==null,visibleBeacons:s.filter(e=>e.root.visible).length,visibleHotspots:c.filter(e=>e.root.visible).length,visibleGates:f.filter(e=>e.root.visible).length,creatureVisible:j.visible,loadedGlbKeys:Array.from(_)}}function Ye(){L=!0,ae(o,!0);for(let e of ue.values())e.then(e=>{e&&ae(e,!1,{forceShared:!0})});ue.clear(),ce.clear(),N=null,b=null,ee.dispose(),x.dispose(),S.dispose(),C.dispose(),te.dispose(),w?.dispose(),k?.dispose(),V.dispose(),H.dispose(),pe?.dispose(),ke.geometry.dispose(),Oe.dispose(),Ne.dispose(),Pe.dispose()}return{root:o,update:qe,handleEvents:Ke,getStats:Je,dispose:Ye}}var ke=96,Ae=4,je=2,Me=8,Ne=2,Pe={coral_reef_razor:new URL(new URL(`coral_reef_razor-nv7Ijh3A.glb`,import.meta.url).href,``+import.meta.url).href,wreck_powder_keg:new URL(new URL(`wreck_powder_keg-BGtoKErg.glb`,import.meta.url).href,``+import.meta.url).href,shock_jelly_cluster:new URL(new URL(`shock_jelly_cluster-ChR9uQQk.glb`,import.meta.url).href,``+import.meta.url).href,flotsam_crate:new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href},X=I(e=>{let t=Pe[e];if(!t)return Promise.resolve(null);let n=oe({priority:`low`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;P(n),F(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function Fe(e,n={}){let r=n.skinned?de(e):e.clone(!0);P(r);let i=[];return r.traverse(e=>{if(e instanceof _&&(e.frustumCulled=!1),!(e instanceof A))return;let r=Array.isArray(e.material)?e.material:[e.material],a=!1,o=r.map(e=>{if(n.cloneMaterialName&&e instanceof t&&(e.name===n.cloneMaterialName||e.name.startsWith(n.cloneMaterialName))){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},i.push(t),a=!0,t}if(typeof n.clampMetallic==`number`&&e instanceof t&&e.metalness>n.clampMetallic){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.metalness=n.clampMetallic,t.roughness=Math.max(.55,t.roughness),a=!0,t}return e});a&&(e.material=Array.isArray(e.material)?o:o[0])}),{group:r,emissiveMaterials:i}}function Ie(e){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSeed:{value:e}},vertexShader:`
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
    `})}function Z(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSpin:{value:1},uTint:{value:new v(0xffffff)},uEyeRatio:{value:ce/18},uSlingshotArmed:{value:0}},vertexShader:`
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
    `})}function Le(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPhaseMode:{value:1},uProgress:{value:0}},vertexShader:`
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
    `})}function Re(e,t){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uColorA:{value:new v(e)},uColorB:{value:new v(t)}},vertexShader:`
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
    `})}function ze(e={}){let r=new i;r.name=`sea-hazards-3d-root`,r.visible=!1;let a=!1,o=!1,s=!1,l=new Set,d=new h(2,2),m=new f(.55,1,28),g=new S(1,24),_=new u(.22,0),y=V.map((e,t)=>{let n=new i;n.name=`coral-reef-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`coral-reef-glb-${e.id}`,a.rotation.y=e.rotY,a.scale.setScalar(1.22),n.add(a);let o=Ie(t*1.73+.4),s=new A(d,o);s.name=`coral-reef-foam-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.052,s.scale.setScalar(e.radius*1.15),s.renderOrder=3,s.castShadow=!1,s.receiveShadow=!1,n.add(s);let c=Re(2682840,0xffd858),l=new A(d,c);return l.name=`coral-reef-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.warnFoamRadius*1.02),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,foamMat:o,sonarMesh:l,sonarMat:c,glbMounted:!1}}),b=new Map(y.map(e=>[e.id,e])),w=new i;w.name=`maelstrom-two-zone-overlay`,w.visible=!1;let T=Z(),E=new A(d,T);E.name=`maelstrom-pull-eye-ring`,E.rotation.x=-Math.PI/2,E.position.y=.062,E.scale.setScalar(18),E.renderOrder=3,E.castShadow=!1,E.receiveShadow=!1,w.add(E),r.add(w);let ne=new p({color:5832662,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),O=new A(m,ne);O.name=`maelstrom-slingshot-flash`,O.rotation.x=-Math.PI/2,O.position.y=.14,O.visible=!1,O.renderOrder=5,r.add(O);let k=-1,j=.72,M=pe.map((e,t)=>{let n=new i;n.name=`fog-keg-${e.id}`,n.position.set(e.baseX,0,e.baseZ);let a=new i;a.name=`fog-keg-glb-${e.id}`,a.scale.setScalar(1.28),n.add(a);let o=Re(0xff8e46,0xffe27a),s=new A(d,o);return s.name=`fog-keg-sonar-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.06,s.scale.setScalar(e.radius*1.32),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,group:n,glbSlot:a,sonarMesh:s,sonarMat:o,fuseMaterials:[],bobPhase:t*1.13,glbMounted:!1}}),N=new Map(M.map(e=>[e.id,e])),ie=new n(.58,.54,1.18,12),oe=new n(.62,.62,.12,12),F=new u(.2,0),I=new t({color:0xc92c28,roughness:.56,metalness:.14}),L=new t({color:3879984,roughness:.62,metalness:.24}),se=Array.from({length:3},(e,n)=>{let a=new i;a.name=`boss-arena-keg-${n}`,a.visible=!1;let o=new i;o.name=`boss-arena-keg-glb-${n}`,o.scale.setScalar(1.45),a.add(o);let s=new i;s.name=`boss-arena-keg-fallback-${n}`;let c=new A(ie,I);c.position.y=.42;let l=new A(oe,L);l.position.y=.72;let u=new A(oe,L);u.position.y=.16;let f=new t({color:0xffd268,emissive:new v(0xff6b2c),emissiveIntensity:1.4,roughness:.35,metalness:.05}),p=new A(F,f);p.position.y=1.12,s.add(c,l,u,p),P(s),o.add(s);let m=Re(0xff5240,0xffd268),h=new A(d,m);return h.name=`boss-arena-keg-ring-${n}`,h.rotation.x=-Math.PI/2,h.position.y=.075,h.scale.setScalar(2.45),h.renderOrder=4,h.castShadow=!1,h.receiveShadow=!1,a.add(h),r.add(a),{group:a,glbSlot:o,fallbackGroup:s,fuseMat:f,fuseMaterials:[],ringMesh:h,ringMat:m,bobPhase:n*1.47,glbMounted:!1}}),R=new h(2.2,2.2),z=Array.from({length:Ae},(e,t)=>{let n=new i;n.name=`keg-explosion-${t}`,n.visible=!1;let a=new c({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uOpacity:{value:0}},vertexShader:`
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
      `}),o=new A(R,a);o.rotation.x=-Math.PI/2,o.position.y=.18,o.renderOrder=6;let s=new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
      `}),l=new A(R,s);return l.rotation.x=-Math.PI/2,l.position.y=.12,l.renderOrder=5,n.add(o,l),r.add(n),{active:!1,age:0,scaleMult:1,duration:.78,group:n,flashMat:a,splashMat:s,flashMesh:o,splashMesh:l}}),B=Array.from({length:je},(e,t)=>{let n=new Float32Array(27),i=new x;i.setAttribute(`position`,new D(n,3));let a=new ee({color:6224127,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new te(i,a);o.name=`shock-jelly-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6;let s=new p({color:8841471,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),c=new A(m,s);return c.name=`shock-jelly-chain-ring-${t}`,c.rotation.x=-Math.PI/2,c.position.y=.16,c.visible=!1,c.renderOrder=6,r.add(o,c),{active:!1,age:0,duration:.45,fromX:0,fromZ:0,targetX:0,targetZ:0,positions:n,geom:i,lineMat:a,line:o,impactMat:s,impactRing:c}}),le=Array.from({length:Ne},(e,t)=>{let n=new p({color:0xe6fbff,transparent:!0,opacity:0,side:2,depthWrite:!1}),i=new A(m,n);return i.name=`coral-reef-block-splash-${t}`,i.rotation.x=-Math.PI/2,i.position.y=.22,i.visible=!1,i.renderOrder=5,r.add(i),{active:!1,age:0,duration:.48,mat:n,mesh:i}}),ue=fe.map((e,t)=>{let n=new i;n.name=`fog-salvage-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`fog-salvage-crate-${e.id}`,n.add(a);let o=new p({color:0xffdf7a,transparent:!0,opacity:.42,blending:2,depthWrite:!1}),s=new A(_,o);s.name=`fog-salvage-lid-glint-${e.id}`,s.scale.set(1.15,.22,.58),s.position.set(0,.8,0),s.renderOrder=4,a.add(s);let c=Re(5436104,0xffe478),l=new A(d,c);return l.name=`fog-salvage-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.collectRadius*.52),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,glintMesh:s,glintMat:o,sonarMesh:l,sonarMat:c,bobPhase:t*2.17+.5,glbMounted:!1}}),de=new Map(ue.map(e=>[e.id,e])),me=H.map((e,t)=>{let n=new i;n.name=`shock-jelly-${e.id}`,n.position.set(e.centerX,0,e.centerZ);let a=new i;a.name=`shock-jelly-glb-${e.id}`,a.scale.setScalar(1.18),n.add(a);let o=Le(),s=new A(d,o);return s.name=`shock-jelly-ring-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.062,s.scale.setScalar(e.radius*.86),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,index:t,radius:e.radius,group:n,glbSlot:a,ringMesh:s,ringMat:o,pulseMaterials:[],bobPhase:t*1.47,glbMounted:!1,mixerRoot:null,mixer:null,idleAction:null,shockAction:null,activeClip:null,mixerTime:0}}),he=new Map(me.map(e=>[e.id,e])),U=new v,ge=new v(4411360),W=new v(4650751),_e=new v(4388607),G=new v(9329919),ve=new v(0xff9a34),ye=new v(0xffe46b);function be(){if(a)return!0;let t=e.getSeaDynamicGroup?.();return t?(t.add(r),a=!0,!0):!1}function xe(){s||o||(s=!0,X.load(`coral_reef_razor`).then(e=>{if(e&&!o){l.add(`coral_reef_razor`);for(let t of y){if(t.glbMounted)continue;let n=Fe(e.scene);t.glbSlot.add(n.group),t.glbMounted=!0}}}),X.load(`wreck_powder_keg`).then(e=>{if(e&&!o){l.add(`wreck_powder_keg`);for(let t of M){if(t.glbMounted)continue;let n=Fe(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`});t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}for(let t of se){if(t.glbMounted)continue;let n=Fe(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`,clampMetallic:.26});t.fallbackGroup.visible=!1,t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}}}),X.load(`flotsam_crate`).then(e=>{if(e&&!o){l.add(`flotsam_crate`);for(let t of ue){if(t.glbMounted)continue;let n=Fe(e.scene,{clampMetallic:.3});n.group.name=`fog-salvage-flotsam-crate-${t.id}`,n.group.scale.setScalar(1.38),n.group.position.set(0,.08,0),t.glbSlot.add(n.group),t.glbMounted=!0}}}),X.load(`shock_jelly_cluster`).then(e=>{if(!e||o)return;l.add(`shock_jelly_cluster`);let t=e.animations.find(e=>e.name===`Idle_Pulse`)??e.animations.find(e=>/idle/i.test(e.name))??e.animations[0]??null,n=e.animations.find(e=>e.name===`Shock_Burst`)??e.animations.find(e=>/shock/i.test(e.name))??e.animations[1]??null;for(let r of me){if(r.glbMounted)continue;let i=Fe(e.scene,{cloneMaterialName:`Mat_JellyPulseEmissive`,skinned:!0});if(r.glbSlot.add(i.group),r.pulseMaterials.push(...i.emissiveMaterials),r.glbMounted=!0,t){let e=new C(i.group),a=e.clipAction(t);a.setLoop(re,1/0),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.time=t.duration>0?r.index*.47%t.duration:0,a.play();let o=null;n&&n!==t&&(o=e.clipAction(n),o.setLoop(re,1/0),o.enabled=!0,o.setEffectiveTimeScale(1),o.setEffectiveWeight(0)),e.update(0),r.mixerRoot=i.group,r.mixer=e,r.idleAction=a,r.shockAction=o,r.activeClip=`Idle_Pulse`,r.mixerTime=0}}}))}let K=0,q=0,Se=0,J=0,Ce=0,Y=0,we=0,Te=0,Ee=0;function De(e,t,n){let r=z.find(e=>!e.active)??z[0];r.active=!0,r.age=0,r.scaleMult=typeof n==`number`&&Number.isFinite(n)&&n>0?Math.max(.6,Math.min(2.2,n/5.5)):1,r.group.position.set(e,0,t),r.group.visible=!0}function Oe(e,t){k=0,O.position.set(e,.14,t),O.visible=!0}function Pe(e,t){let n=e.targetX-e.fromX,r=e.targetZ-e.fromZ,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=Me;i++){let c=i/Me,l=Math.sin(c*Math.PI),u=i===0||i===Me?0:Math.sin(i*7.3+t*38)*.85*l,d=.42+l*.95+Math.cos(i*5.1+t*29)*.22*l,f=i*3;s[f]=e.fromX+n*c+a*u,s[f+1]=d,s[f+2]=e.fromZ+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function ze(e,t,n,r){let i=B.find(e=>!e.active)??B[0];i.active=!0,i.age=0,i.fromX=e,i.fromZ=t,i.targetX=n,i.targetZ=r,Pe(i,0),i.line.visible=!0,i.lineMat.opacity=.96,i.impactRing.position.set(n,.16,r),i.impactRing.scale.setScalar(.9),i.impactRing.visible=!0,i.impactMat.opacity=.88}function Ve(e,t){let n=le.find(e=>!e.active)??le[0];n.active=!0,n.age=0,n.mesh.position.set(e,.22,t),n.mesh.scale.setScalar(.8),n.mesh.visible=!0,n.mat.opacity=.82}function He(e){if(o)return;if(!e.aboard){r.visible=!1;return}if(!be())return;xe(),r.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),i=e.boatX,a=e.boatZ,s=e.snapshot;K=0,q=0;let c=e.suppressReefsWithin;for(let e=0;e<s.coralReefs.length;e++){let n=s.coralReefs[e],r=b.get(n.id);if(!r)continue;let a=!(c&&Math.hypot(n.x-c.x,n.z-c.z)<=c.radius)&&Math.abs(n.x-i)<=ke;if(r.group.visible=a,a){K++,r.foamMat.uniforms.uTime.value=t;let e=n.sonarRevealedSec>0;if(r.sonarMesh.visible=e,e){q++;let e=Math.min(1,n.sonarRevealedSec/2.2);r.sonarMat.uniforms.uTime.value=t,r.sonarMat.uniforms.uIntensity.value=e*.76}}}let l=e.maelstrom,u=!!(l&&l.active&&!l.consumed&&Math.abs(l.x-i)<=120);if(w.visible=u,u&&l){w.position.set(l.x,0,l.z);let n=l.pullRadius&&l.pullRadius>0?l.pullRadius:18,r=l.radius>0?l.radius:ce;E.scale.setScalar(n),T.uniforms.uTime.value=t,T.uniforms.uSpin.value=l.spinDirection===-1?-1:1,T.uniforms.uEyeRatio.value=Math.max(.12,Math.min(.65,r/n)),T.uniforms.uSlingshotArmed.value=+!!s.maelstrom.slingshotArmed;let o=Math.hypot(i-l.x,a-l.z),c=e.tempestCompassEquipped&&o<=28&&l.plannedOutcome?l.plannedOutcome===`pirate_ambush`?0xff5263:0xffe066:0xffffff;T.uniforms.uTint.value.setHex(c)}if(k>=0){if(k+=n,k>=j)k=-1,O.visible=!1;else{let e=k/j,t=2.6+e*8.4;O.scale.set(t,t,1),ne.opacity=(1-e)*(1-e)*.85}}Se=0,Ce=0;for(let n=0;n<s.powderKegs.length;n++){let r=s.powderKegs[n],o=N.get(r.id);if(!o)continue;let c=r.active&&Math.abs(r.x-i)<=ke;if(o.group.visible=c,c){Se++,o.group.position.set(r.x,0,r.z);let n=Math.hypot(i-r.x,a-r.z),s=r.sonarRevealedSec>0,c=s?Math.min(1,r.sonarRevealedSec/2.2):0,l=Math.max(0,Math.min(1,1-(n-10)/14));e.reducedMotion||(o.glbSlot.position.y=Math.sin(t*2.4+o.bobPhase)*.08,o.glbSlot.rotation.x=Math.sin(t*1.7+o.bobPhase)*.09,o.glbSlot.rotation.z=Math.cos(t*1.5+o.bobPhase)*.11,o.glbSlot.rotation.y=t*.28+o.bobPhase);let u=.5+.5*(.5+.5*Math.sin(t*(s?10:5.2)+o.bobPhase)),d=(.45+l*.65+c*1.35)*u;for(let e=0;e<o.fuseMaterials.length;e++){let t=o.fuseMaterials[e];t.emissive.copy(s?ye:ve),t.emissiveIntensity=d}o.sonarMesh.visible=s,s&&(Ce++,o.sonarMat.uniforms.uTime.value=t,o.sonarMat.uniforms.uIntensity.value=c*.62)}}J=0;let d=e.bossArenaKegs;for(let n=0;n<se.length;n++){let r=se[n],i=null;if(d){let e=0;for(let t=0;t<d.length;t++)if(d[t].active){if(e===n){i=d[t];break}e++}}if(!i){r.group.visible=!1;continue}J++,r.group.visible=!0,r.group.position.set(i.x,0,i.z),e.reducedMotion||(r.glbSlot.position.y=Math.sin(t*2.8+r.bobPhase)*.09,r.glbSlot.rotation.x=Math.sin(t*1.9+r.bobPhase)*.11,r.glbSlot.rotation.z=Math.cos(t*1.7+r.bobPhase)*.12,r.glbSlot.rotation.y=t*.38+r.bobPhase);let a=.65+.35*Math.sin(t*8.5+r.bobPhase);r.fuseMat.emissiveIntensity=1.2+a*1.1;for(let e=0;e<r.fuseMaterials.length;e++)r.fuseMaterials[e].emissive.copy(ve),r.fuseMaterials[e].emissiveIntensity=1.1+a*1.1;r.ringMesh.visible=!0,r.ringMat.uniforms.uTime.value=t,r.ringMat.uniforms.uIntensity.value=.42+a*.24}for(let e=0;e<z.length;e++){let t=z[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}let r=t.age/t.duration,i=1-(1-r)*(1-r);t.flashMesh.scale.setScalar((1.2+i*4.8)*t.scaleMult),t.flashMat.uniforms.uOpacity.value=Math.max(0,(1-r*1.35)*.86),t.splashMesh.scale.setScalar((1.4+i*6.5)*t.scaleMult),t.splashMat.uniforms.uProgress.value=r,t.splashMat.uniforms.uOpacity.value=Math.sin(r*Math.PI)*.8}for(let r=0;r<B.length;r++){let i=B[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1,i.impactRing.visible=!1;continue}let a=i.age/i.duration;e.reducedMotion||Pe(i,t+r*.37);let o=Math.max(0,1-a*a);i.lineMat.opacity=o*.95,i.impactRing.scale.setScalar(.9+a*3.8),i.impactMat.opacity=o*.82}for(let e=0;e<le.length;e++){let t=le[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.mesh.visible=!1;continue}let r=t.age/t.duration;t.mesh.scale.setScalar(.8+r*3.2),t.mat.opacity=(1-r)*.8}Y=0,we=0;for(let n=0;n<s.salvageNodes.length;n++){let r=s.salvageNodes[n],a=de.get(r.id);if(!a)continue;let o=r.active&&Math.abs(r.x-i)<=ke;if(a.group.visible=o,o){Y++,e.reducedMotion||(a.glbSlot.position.y=Math.sin(t*2+a.bobPhase)*.08,a.glbSlot.rotation.x=Math.sin(t*1.35+a.bobPhase)*.07,a.glbSlot.rotation.z=Math.cos(t*1.2+a.bobPhase)*.08,a.glbSlot.rotation.y=Math.sin(t*.35+a.bobPhase)*.32+a.bobPhase);let n=.5+.5*Math.sin(t*3.1+a.bobPhase);a.glintMat.opacity=.3+n*.18,a.glintMesh.scale.set(1.08+n*.14,.2+n*.05,.54+n*.08);let i=r.sonarRevealedSec>0;if(a.sonarMesh.visible=i,i){we++;let e=Math.min(1,r.sonarRevealedSec/2.2);a.sonarMat.uniforms.uTime.value=t,a.sonarMat.uniforms.uIntensity.value=e*.68}}}Te=0,Ee=0;for(let r=0;r<s.shockJellies.length;r++){let a=s.shockJellies[r],o=he.get(a.id);if(!o)continue;let c=Math.abs(a.x-i)<=ke;if(o.group.visible=c,o.mixer&&o.idleAction){let e=a.phase===`shock`&&o.shockAction?`Shock_Burst`:`Idle_Pulse`;if(o.activeClip!==e){let t=o.activeClip===`Shock_Burst`?o.shockAction:o.idleAction,n=e===`Shock_Burst`?o.shockAction:o.idleAction;n&&(n.reset(),n.enabled=!0,n.setEffectiveTimeScale(1),n.setEffectiveWeight(1),n.play(),t&&t!==n&&t.crossFadeTo(n,.22,!1)),o.activeClip=e}c&&n>0&&(o.mixer.update(n),o.mixerTime+=n)}if(c){if(Te++,o.group.position.set(a.x,0,a.z),a.phase===`idle`)o.ringMesh.visible=!1;else{o.ringMesh.visible=!0,Ee++;let e=a.phase===`shock`?o.radius*.96:o.radius*.86;o.ringMesh.scale.setScalar(e),o.ringMat.uniforms.uTime.value=t,o.ringMat.uniforms.uPhaseMode.value=Be(a.phase),o.ringMat.uniforms.uProgress.value=a.phaseProgress}if(!e.reducedMotion){let e=a.phase===`shock`?4.8:a.phase===`telegraph`?3.2:1.7;o.glbSlot.position.y=Math.sin(t*e+o.bobPhase)*.08,o.glbSlot.rotation.y=t*.35+o.bobPhase}let n=.48;if(a.phase===`idle`)U.copy(ge),n=.48+.14*Math.sin(t*2.2+o.bobPhase);else if(a.phase===`telegraph`)U.copy(W),n=1.55+1.25*(.5+.5*Math.sin(t*14));else{let e=.5+.5*Math.sin(t*18+o.bobPhase);U.copy(_e).lerp(G,e),n=2.75+.65*Math.sin(t*22)}for(let e=0;e<o.pulseMaterials.length;e++){let t=o.pulseMaterials[e];t.emissive.copy(U),t.emissiveIntensity=n}}}}function Ue(){let e=me.map(e=>e.activeClip??`unloaded`),t=0;for(let e=0;e<ue.length;e++)ue[e].glbMounted&&t++;return{mounted:a,visibleReefs:K,visibleReefSonarRings:q,visibleKegs:Se,visibleBossKegs:J,visibleKegSonarRings:Ce,visibleSalvage:Y,salvageUsingCrateGlbCount:t,visibleSalvageSonarRings:we,visibleJellies:Te,visibleJellyRings:Ee,maelstromOverlayVisible:w.visible,loadedGlbKeys:Array.from(l),shockJellyActiveClips:e,shockJellyClips:e,shockJellyMixerTimes:me.map(e=>Number(e.mixerTime.toFixed(4)))}}function We(){o=!0;for(let e of me)e.mixer&&=(e.mixer.stopAllAction(),e.mixerRoot&&e.mixer.uncacheRoot(e.mixerRoot),null);r.parent?.remove(r),ae(r),d.dispose(),m.dispose(),R.dispose(),g.dispose(),_.dispose(),ie.dispose(),oe.dispose(),F.dispose(),I.dispose(),L.dispose(),a=!1}return{root:r,update:He,triggerKegExplosion:De,triggerMaelstromSlingshotFlash:Oe,triggerShockJellyChain:ze,triggerCoralReefBlockSplash:Ve,getStats:Ue,dispose:We}}function Be(e){return e===`shock`?2:1}var Ve=new URL(new URL(`giant_kraken_rig-jTT1r3fO.glb`,import.meta.url).href,``+import.meta.url).href,He=new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,Ue=new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href,We=new URL(new URL(`abyssal_rammer-Bs9vOHyA.glb`,import.meta.url).href,``+import.meta.url).href,Ge=4,Ke=2,qe=12,Je=16,Ye=64,Xe=13.8,Ze=.61,Qe=.75,$e={giant_kraken_rig:Ve,giant_kraken_whip:He,giant_kraken_grab:Ue,abyssal_rammer:We},et=I(e=>{let t=$e[e];if(!t)return Promise.resolve(null);let n=oe({priority:`normal`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;P(n),F(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function tt(e){let n=de(e.scene);P(n);let r=[],i=new Map;n.traverse(e=>{if(e instanceof _&&(e.frustumCulled=!1),!(e instanceof A))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity},r.push(t);let n=i.get(t.name);return n?n.push(t):i.set(t.name,[t]),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let a=new C(n),o=new Map,s=new Map;for(let t=0;t<e.animations.length;t++){let n=e.animations[t],r=a.clipAction(n);o.set(n.name,r),s.set(n.name,Math.max(.05,n.duration))}return{root:n,mixer:a,actions:o,clipDurations:s,materials:r,materialsByName:i,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function Q(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(k,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(re,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function nt(e,t=.06){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function rt(e,t){e&&(t<=0||(e.mixer.update(t),e.clipElapsed+=t,e.mixerTime+=t))}function it(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*Math.max(0,Math.min(1,n))}function at(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
    `})}function ot(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uImpact:{value:0}},vertexShader:`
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
    `})}function st(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uCharging:{value:0}},vertexShader:`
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
    `})}function ct(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `})}function lt(r={}){let a=new i;a.name=`sea-monsters-3d-root`,a.visible=!1;let c=!1,l=!1,u=!1,d=!1,m=!1,_=!1,y=!1,b=!1,ee=!1,x=!1,C=new h(2,2),w=new h(1,1),T=new e(.42,12,10),E=new f(.48,1,24),te=new n(.42,.58,1.1,14),ne=new e(.46,14,10),D=new S(1,24),O=new s(.32,1),j=new t({color:0xffffff,roughness:.42,metalness:0,emissive:5022910,emissiveIntensity:.34,transparent:!0,opacity:.88}),M=new g(O,j,Ye);M.name=`monster-3d-splash-pool`,M.castShadow=!1,M.receiveShadow=!1,M.frustumCulled=!1,M.renderOrder=5,a.add(M);let re=Array.from({length:Ye},()=>({active:!1,age:0,duration:.65,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13.5,baseScale:1,rotY:0,rotX:0,rotSpeed:2})),N=new o,P=new v,ie=0,oe=0,F=0,I=1337;function L(){return I=I*1664525+0x3c6ef35f>>>0,I/0xffffffff}function se(e){N.position.set(0,-100,0),N.rotation.set(0,0,0),N.scale.set(0,0,0),N.updateMatrix(),M.setMatrixAt(e,N.matrix)}P.setHex(0xedfaff);for(let e=0;e<Ye;e++)se(e),M.setColorAt(e,P);M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0);function R(e,t,n,r,i,a,o,s,c,l){let u=-1;for(let e=0;e<Ye;e++){let t=(ie+e)%Ye;if(!re[t].active){u=t;break}}u<0&&(u=ie),ie=(u+1)%Ye;let d=re[u];d.active=!0,d.age=0,d.duration=s,d.x=e,d.y=t,d.z=n,d.vx=r,d.vy=i,d.vz=a,d.gravity=c,d.baseScale=o,d.rotY=L()*Math.PI*2,d.rotX=L()*Math.PI,d.rotSpeed=(L()-.5)*6.5,P.setHex(l),M.setColorAt(u,P),M.instanceColor&&(M.instanceColor.needsUpdate=!0),N.position.set(e,Math.max(.06,t),n),N.rotation.set(d.rotX,d.rotY,0);let f=o*.72;N.scale.set(f,f*1.12,f),N.updateMatrix(),M.setMatrixAt(u,N.matrix),M.instanceMatrix.needsUpdate=!0,F++}function ce(e,t){return e===`ink`?t<.45?3873382:t<.75?0xb83696:0xdcf7ff:e===`whip`?t<.65?0xf0fcff:t<.88?0x9cf5ff:0xff7ae0:e===`hit`?t<.55?0xffe06b:0xeefbff:e===`bubble`?t<.6?9369599:0xeafcff:t<.65?0xf2fcff:9039103}function z(e,t,n,r,i=3.2,a=5.4,o=1,s=.6){for(let c=0;c<n;c++){let l=c/Math.max(1,n)*Math.PI*2+L()*.65,u=L()*s,d=i*(.45+L()*.85),f=a*(.65+L()*.55),p=r===`bubble`?7.5:13.5,m=(r===`bubble`?.85:.62)+L()*.34,h=o*(.65+L()*.65);R(e+Math.cos(l)*u,.15+L()*.25,t+Math.sin(l)*u,Math.cos(l)*d,f,Math.sin(l)*d,h,m,p,ce(r,L()))}}function B(e,t,n,r){let i=n-e,a=r-t,o=Math.max(1,Math.hypot(i,a)),s=-a/o,c=i/o;for(let n=0;n<6;n++){let r=.16+n/5*.8,o=e+i*r,l=t+a*r;for(let e=-1;e<=1;e+=2){let t=e*(1.6+L()*1.9);R(o+s*e*.35,.18,l+c*e*.35,s*t+(L()-.5)*.9,5.2+L()*2.8,c*t+(L()-.5)*.9,1.05+L()*.55,.72+L()*.26,13.8,ce(`whip`,L()))}}}function le(e){let t=0,n=!1;for(let r=0;r<Ye;r++){let i=re[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,se(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.65*e;let t=i.age/i.duration,a=t<.16?.5+t/.16*.5:Math.max(0,1-(t-.16)/.84),o=i.baseScale*a,s=o*(.92+Math.max(-.22,Math.min(.65,i.vy*.085))),c=o*(1+t*.28);N.position.set(i.x,Math.max(.05,i.y),i.z),N.rotation.set(i.rotX,i.rotY,0),N.scale.set(c,Math.max(.01,s),c*.88),N.updateMatrix(),M.setMatrixAt(r,N.matrix),n=!0}t++}}oe=t,n&&(M.instanceMatrix.needsUpdate=!0)}let ue=new i;ue.name=`giant-kraken-encounter-3d`,ue.visible=!1,a.add(ue);let de=at(),fe=new A(C,de);fe.name=`kraken-ink-circle`,fe.rotation.x=-Math.PI/2,fe.position.y=.042,fe.scale.setScalar(22),fe.renderOrder=2,fe.castShadow=!1,fe.receiveShadow=!1,ue.add(fe);let V=new i;V.name=`kraken-glb-holder`,V.scale.setScalar(1.18),ue.add(V);let pe=new i;pe.name=`kraken-grab-tentacle-world`,pe.visible=!1,a.add(pe);let H=new i;H.name=`kraken-grab-glb-holder`,H.scale.setScalar(1.36),pe.add(H);let me=ct(),he=new A(C,me);he.name=`kraken-grab-warn-ring`,he.rotation.x=-Math.PI/2,he.position.y=.08,he.scale.setScalar(3.2),he.renderOrder=4,pe.add(he);let U=null,ge=null,W=Array.from({length:Ke},(e,t)=>{let n=new i;return n.name=`kraken-whip-arm-${t}`,n.visible=!1,a.add(n),{holder:n,rig:null,action:null,clipDuration:1.5,assignedLineId:null,wasResolved:!1,slamNorm:0,playingPostSlam:!1,lastStartX:0,lastStartZ:0,lastEndX:0,lastEndZ:14}}),_e=Array.from({length:Ge},(e,t)=>{let n=ot(),r=new A(w,n);return r.name=`kraken-whip-strip-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.075,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,a.add(r),{mesh:r,mat:n}}),G=new i;G.name=`abyssal-rammer-encounter-3d`,G.visible=!1,a.add(G);let ve=new i;ve.name=`rammer-glb-holder`,ve.scale.setScalar(1.22),G.add(ve);let ye=ct(),be=new A(C,ye);be.name=`rammer-stun-crit-ring`,be.rotation.x=-Math.PI/2,be.position.y=.082,be.scale.setScalar(5.8),be.visible=!1,be.renderOrder=4,G.add(be);let xe=st(),K=new A(w,xe);K.name=`rammer-charge-lane`,K.rotation.x=-Math.PI/2,K.position.y=.075,K.visible=!1,K.renderOrder=4,K.castShadow=!1,K.receiveShadow=!1,a.add(K);let q=null,Se=Array.from({length:qe},(e,n)=>{let r=new t({color:2500912,emissive:0xffa638,emissiveIntensity:.9,roughness:.45,metalness:.22}),i=new A(T,r);return i.name=`monster-cannonball-${n}`,i.visible=!1,i.castShadow=!1,i.receiveShadow=!1,a.add(i),{mesh:i,mat:r}}),J=Array.from({length:Je},(e,t)=>{let n=new p({color:0xdff8ff,transparent:!0,opacity:0,side:2,depthWrite:!1}),r=new A(E,n);return r.name=`monster-impact-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.12,r.visible=!1,r.renderOrder=5,a.add(r),{mesh:r,mat:n}}),Ce=new i;Ce.name=`monster-trophy-buoy-3d`,Ce.visible=!1;let Y=new t({color:0xffc842,emissive:3600588,emissiveIntensity:.55,roughness:.36,metalness:.24}),we=new t({color:2286796,emissive:4784110,emissiveIntensity:1.25,roughness:.25,metalness:.12}),Te=new A(te,Y);Te.position.y=.45;let Ee=new A(ne,we);Ee.position.y=1.12;let De=new p({color:5701600,transparent:!0,opacity:.55,side:2,depthWrite:!1,blending:2}),Oe=new A(D,De);Oe.rotation.x=-Math.PI/2,Oe.position.y=.08,Oe.scale.setScalar(2.6),Oe.renderOrder=4,Ce.add(Te,Ee,Oe),a.add(Ce);let ke=new v(0xfff2c2),Ae=new v,je=!1,Me=0,Ne=!1,Pe=0,X=0,Fe=!1,Ie=!1,Z=0,Le=0,Re=0,ze=!1,Be=0,Ve=!1,He=null,Ue=0,We=!1,$e=0,lt=0,ut=new Set,dt=new Set;function ft(){if(c)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(a),c=!0,!0):!1}function pt(){!u&&!l&&(u=!0,et.load(`giant_kraken_rig`).then(e=>{if(!e||l)return;let t=tt(e);U=t,V.add(t.root),Q(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),y=!0})),!d&&!l&&(d=!0,et.load(`giant_kraken_whip`).then(e=>{if(e&&!l){for(let t=0;t<W.length;t++){let n=W[t],r=tt(e),i=r.actions.get(`Whip_Attack`)??Array.from(r.actions.values())[0]??null;i&&(i.setLoop(k,1),i.clampWhenFinished=!0,i.enabled=!0,i.setEffectiveWeight(1),i.setEffectiveTimeScale(1),i.play(),r.currentClip=i.getClip().name,r.currentAction=i,n.clipDuration=Math.max(.2,i.getClip().duration),r.mixer.setTime(0)),n.rig=r,n.action=i,n.holder.add(r.root)}b=!0}})),!m&&!l&&(m=!0,et.load(`giant_kraken_grab`).then(e=>{if(!e||l)return;let t=tt(e);ge=t,H.add(t.root),Q(t,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0}),t.mixer.update(0),ee=!0}))}function mt(){_||l||(_=!0,et.load(`abyssal_rammer`).then(e=>{if(!e||l)return;let t=tt(e);q=t,ve.add(t.root),Q(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),x=!0}))}function ht(e,t){if(!e)return;let n=Math.max(0,Math.min(1,t));for(let t=0;t<e.materials.length;t++){let r=e.materials[t],i=typeof r.userData.__baseEmissiveHex==`number`?r.userData.__baseEmissiveHex:0,a=typeof r.userData.__baseEmissiveIntensity==`number`?r.userData.__baseEmissiveIntensity:0;n>.02?(Ae.setHex(i).lerp(ke,n*.82),r.emissive.copy(Ae),r.emissiveIntensity=a+n*1.8):(r.emissive.setHex(i),r.emissiveIntensity=a)}}function gt(e,t,n,r,i,a){let o=r-t,s=i-n,c=Math.max(.5,Math.hypot(o,s));e.position.set((t+r)*.5,.075,(n+i)*.5),e.rotation.set(-Math.PI/2,0,0),e.rotation.order=`YXZ`,e.rotation.y=Math.atan2(-o,-s),e.scale.set(a,c,1)}function _t(e,t,n,r,i){let a=r-t,o=i-n,s=Math.max(.65,Math.min(1.85,Math.max(4,Math.hypot(a,o))/Xe)),c=Math.max(.88,Math.min(1.38,.5+s*.5));e.position.set(t,0,n),e.rotation.set(0,Math.atan2(a,o),0),e.scale.set(c,c,s)}function vt(){for(let e=0;e<W.length;e++){let t=W[e];t.holder.visible=!1,t.assignedLineId=null,t.wasResolved=!1,t.slamNorm=0,t.playingPostSlam=!1}dt.clear()}let yt=0,bt=0,xt=!1,St=!1,Ct=!1,wt=0,Tt=0,Et=null,Dt=!1;function Ot(e){if(l)return;if(!e.aboard){a.visible=!1,Dt=!1,je=!1,ze=!1,Ne=!1,Ve=!1,Z=0,Ie=!1,Fe=!1,vt();return}if(!ft())return;let t=e.snapshot;(t.active||e.playerX>=110)&&(pt(),mt());let n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.reducedMotion?0:e.elapsedSec;le(n);let i=W.some(e=>e.playingPostSlam),o=t.active||t.trophyBuoy.active||t.projectiles.length>0||t.impacts.length>0||Z>0||i||oe>0;if(a.visible=o,Dt=t.active,Et=t.active?t.kind:null,!o){ue.visible=!1,G.visible=!1,pe.visible=!1,K.visible=!1,be.visible=!1,Ce.visible=!1,vt(),yt=0,bt=0,xt=!1,St=!1,Ct=!1,wt=0,Tt=0,je=!1,ze=!1,Ne=!1,Ve=!1,He=null,Ie=!1,Fe=!1,ut.clear();return}let s=t.active&&t.kind===`giant_kraken`&&!!t.kraken;if(ue.visible=s,yt=0,bt=0,s&&t.kraken){let i=t.kraken;ue.position.set(i.anchorX,0,i.anchorZ),fe.scale.setScalar(i.inkRadius),de.uniforms.uTime.value=r,de.uniforms.uOpacity.value=t.phase===`sinking`?Math.max(0,1-t.sinkProgress):1,V.position.set(0,0,0);let a=Math.atan2(e.playerX-t.monsterX,e.playerZ-t.monsterZ);Ne?n>0&&(Me=it(Me,a,1-Math.exp(-5.5*n))):(Me=a,Ne=!0),V.rotation.y=Me,je||(je=!0,Pe=0,X=0,Q(U,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(i.anchorX,i.anchorZ,12,`ink`,4.2,6.2,1.3,1.8));let o=i.whipLines.some(e=>e.resolved),s=i.whipLines.some(e=>!e.resolved&&e.progress>.02),c=t.hitFlash>Pe+.15;Pe=t.hitFlash,t.phase===`sinking`?(Q(U,`Defeat_Submerge`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(X+=n,X>=.14&&(X=0,z(i.anchorX,i.anchorZ,4,`bubble`,2.6,3.6,1,2.2)))):c?(Q(U,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,6,`hit`,3.4,5,.95,1.2)):U?.currentClip===`Emerge`&&!nt(U,.08)?o?Q(U,`Whip_Slam`,.14,{loop:`once`,clampWhenFinished:!1}):s&&Q(U,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):U?.currentClip===`Hit_Recoil`&&!nt(U,.06)||(o?U?.currentClip!==`Whip_Slam`&&Q(U,`Whip_Slam`,.12,{loop:`once`,clampWhenFinished:!1}):s?Q(U,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):U?.currentClip===`Whip_Slam`&&!nt(U,.08)||Q(U,`Idle_Loom`,.28,{loop:`repeat`})),rt(U,n),ht(U,t.hitFlash);for(let e=0;e<_e.length;e++){let t=_e[e],n=i.whipLines[e];n?(t.mesh.visible=!0,yt++,gt(t.mesh,n.startX,n.startZ,n.endX,n.endZ,n.width),t.mat.uniforms.uTime.value=r,t.mat.uniforms.uProgress.value=n.progress,t.mat.uniforms.uImpact.value=+!!n.resolved):t.mesh.visible=!1}let l=new Set,u=i.whipLines.slice(0,Ke);for(let e=0;e<u.length;e++){let r=u[e];l.add(r.id);let i=W.find(e=>e.assignedLineId===r.id);if(i||(i=W.find(e=>e.assignedLineId===null&&!e.playingPostSlam)??W.find(e=>e.assignedLineId===null)??W[e%Ke],i.assignedLineId=r.id,i.wasResolved=!1,i.slamNorm=0,i.playingPostSlam=!1),i.lastStartX=r.startX,i.lastStartZ=r.startZ,i.lastEndX=r.endX,i.lastEndZ=r.endZ,_t(i.holder,r.startX,r.startZ,r.endX,r.endZ),i.holder.visible=!0,ht(i.rig,t.hitFlash),r.resolved)i.wasResolved||(i.wasResolved=!0,i.playingPostSlam=!0,i.slamNorm=Math.max(i.slamNorm,Ze),dt.has(r.id)||(dt.add(r.id),B(r.startX,r.startZ,r.endX,r.endZ))),n>0&&(i.slamNorm=Math.min(1,i.slamNorm+n/Math.max(.25,i.clipDuration)));else{let e=Math.max(0,Math.min(Ze,r.progress*Ze));i.slamNorm=e}i.rig&&i.action&&(i.action.time=i.slamNorm*i.clipDuration,i.rig.mixer.update(0),n>0&&(i.rig.mixerTime+=n)),bt++}for(let e=0;e<W.length;e++){let t=W[e];t.assignedLineId!==null&&!l.has(t.assignedLineId)&&(t.assignedLineId=null,t.wasResolved||(t.holder.visible=!1,t.playingPostSlam=!1)),t.assignedLineId===null&&t.playingPostSlam&&(_t(t.holder,t.lastStartX,t.lastStartZ,t.lastEndX,t.lastEndZ),n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),bt++))}let d=i.grab,f=d.phase===`telegraph`&&!d.grabbed,p=d.grabbed;f&&!Fe&&(Z=0,Q(ge,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(d.targetX,d.targetZ,10,`foam`,3.4,5.2,1.05,1.4)),p&&!Ie&&(Z=0,Q(ge,`Grab_Constrict`,.2,{loop:`repeat`}),z(e.playerX,e.playerZ,8,`foam`,3,4.4,.95,1.2)),!p&&Ie&&(Z=Qe,Q(ge,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(Le,Re,14,`foam`,4.8,6.4,1.25,1.4)),Fe=f,Ie=p,p?(Le=e.playerX,Re=e.playerZ):f&&(Le=d.targetX,Re=d.targetZ),Z>0&&!p&&!f&&(Z=Math.max(0,Z-n));let m=p||f||Z>0;if(pe.visible=m,xt=m,m){let i=p?e.playerX:f?d.targetX:Le,a=p?e.playerZ:f?d.targetZ:Re;pe.position.set(i,0,a),H.position.set(0,0,0),!e.reducedMotion&&p&&(H.rotation.y+=n*.45),rt(ge,n),ht(ge,t.hitFlash),he.visible=p||f,me.uniforms.uTime.value=r,me.uniforms.uIntensity.value=p?.92:.45+d.windupProgress*.5}}else{je=!1,Ne=!1;for(let e=0;e<_e.length;e++)_e[e].mesh.visible=!1;Ie&&(Ie=!1,Z=Qe,Q(ge,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(Le,Re,12,`foam`,4.5,6,1.2,1.3)),Fe=!1,Z>0?(Z=Math.max(0,Z-n),pe.visible=Z>0,xt=Z>0,he.visible=!1,rt(ge,n)):(pe.visible=!1,xt=!1);for(let e=0;e<W.length;e++){let t=W[e];t.assignedLineId=null,t.playingPostSlam?(n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),bt++)):t.holder.visible=!1}}let c=t.active&&t.kind===`abyssal_rammer`&&!!t.rammer;if(G.visible=c,St=!1,Ct=!1,c&&t.rammer){let i=t.rammer;G.position.set(t.monsterX,0,t.monsterZ);let a=t.monsterHeading+Math.PI/2;Ve?n>0&&(Be=it(Be,a,1-Math.exp(-8*n))):(Be=a,Ve=!0),ve.rotation.set(0,Be,0);let o=i.stunned&&t.hitFlash>.05&&!e.reducedMotion?t.hitFlash*.22:0;ve.position.set(o>0?Math.sin(r*48)*o:0,0,o>0?Math.cos(r*43)*o:0),ze||(ze=!0,He=null,Ue=0,We=!1,$e=0,lt=0,Q(q,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,14,`foam`,4.4,6.6,1.35,1.8));let s=t.hitFlash>Ue+.15;if(Ue=t.hitFlash,i.subPhase===`stunned`&&He!==`stunned`?(We=!1,Q(q,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(t.monsterX,t.monsterZ,14,`foam`,4.6,6.8,1.3,1.6)):He===`stunned`&&i.subPhase!==`stunned`&&t.phase!==`sinking`&&(We=!0,Q(q,`Stun_Recover`,.18,{loop:`once`,clampWhenFinished:!1,forceRestart:!0})),t.phase===`sinking`)We=!1,Q(q,`Defeat_Dive`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(lt+=n,lt>=.13&&(lt=0,z(t.monsterX,t.monsterZ,4,`bubble`,2.8,3.8,1.05,2)));else if(i.subPhase===`stunned`)q?.currentClip===`Stun_Roll_Enter`?nt(q,.06)&&Q(q,`Stun_Flail`,.18,{loop:`repeat`}):q?.currentClip!==`Stun_Flail`&&Q(q,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0}),s&&z(t.monsterX,t.monsterZ,7,`hit`,3.6,5.2,1,1.2);else if(s)We=!1,Q(q,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,6,`hit`,3.4,4.8,.95,1.1);else if(q?.currentClip!==`Hit_Recoil`||nt(q,.06)){if(i.subPhase===`telegraph`)We=!1,Q(q,`Charge_Telegraph`,.2,{loop:`once`,clampWhenFinished:!0});else if(i.subPhase===`charging`){if(We=!1,Q(q,`Charge_Torpedo`,.14,{loop:`repeat`}),n>0&&($e+=n,$e>=.075)){$e=0;let e=Math.cos(t.monsterHeading),n=-Math.sin(t.monsterHeading),r=-n,i=e,a=t.monsterX+e*2.8,o=t.monsterZ+n*2.8;for(let t=-1;t<=1;t+=2)R(a+r*t*.9,.2,o+i*t*.9,r*t*(2.6+L()*1.4)-e*1.2,3.6+L()*1.8,i*t*(2.6+L()*1.4)-n*1.2,.95+L()*.4,.52+L()*.18,13.5,ce(`foam`,L()))}}else We&&q?.currentClip===`Stun_Recover`&&!nt(q,.06)||q?.currentClip===`Emerge`&&!nt(q,.08)||(We=!1,Q(q,`Swim_Stalk`,.26,{loop:`repeat`}))}if(He=i.subPhase,rt(q,n),ht(q,t.hitFlash),q&&t.hitFlash<=.05){let e=q.materialsByName.get(`Mat_RammerBellyEmissive`);if(e){let t=i.stunned?2.6+.9*Math.sin(r*10):.45;for(let n=0;n<e.length;n++)e[n].emissiveIntensity=t}let t=q.materialsByName.get(`Mat_RammerGlowEmissive`);if(t){let e=i.armored?2.2+.7*Math.sin(r*14):.85;for(let n=0;n<t.length;n++)t[n].emissiveIntensity=e}}let c=i.chargeLane,l=c.active&&(i.subPhase===`telegraph`||i.subPhase===`charging`);K.visible=l,St=l,l&&(gt(K,c.startX,c.startZ,c.endX,c.endZ,c.width),xe.uniforms.uTime.value=r,xe.uniforms.uProgress.value=i.subPhase===`charging`?1:c.progress,xe.uniforms.uCharging.value=+(i.subPhase===`charging`)),be.visible=i.stunned,Ct=i.stunned,i.stunned&&(ye.uniforms.uTime.value=r,ye.uniforms.uIntensity.value=.95)}else ze=!1,Ve=!1,He=null,We=!1,K.visible=!1,be.visible=!1;wt=0;for(let e=0;e<Se.length;e++){let n=Se[e],r=t.projectiles[e];if(r&&!r.resolved){n.mesh.visible=!0,wt++,n.mesh.position.set(r.x,Math.max(.25,r.y),r.z);let e=r.isStunWindow||r.isCrit?1.35:r.isHeated?1.22:1;n.mesh.scale.setScalar(e),r.isStunWindow?(n.mat.emissive.setHex(3604452),n.mat.emissiveIntensity=1.85):r.isCrit||r.isHeated?(n.mat.emissive.setHex(0xffd242),n.mat.emissiveIntensity=1.65):r.isArmored?(n.mat.emissive.setHex(8952251),n.mat.emissiveIntensity=.45):(n.mat.emissive.setHex(0xff8e34),n.mat.emissiveIntensity=.95)}else n.mesh.visible=!1}Tt=0;for(let e=0;e<J.length;e++){let n=J[e],r=t.impacts[e];if(r){if(n.mesh.visible=!0,Tt++,!ut.has(r.id)){if(ut.add(r.id),ut.size>64){let e=ut.values().next().value;typeof e==`number`&&ut.delete(e)}let e=r.kind===`hit_monster`||r.kind===`grab_break`?`hit`:r.kind===`whip_slam`?`whip`:`foam`;z(r.x,r.z,r.kind===`ram_impact`?9:5,e,3.2,4.8,.95,.8)}let e=Math.max(0,Math.min(1,r.elapsed/Math.max(.01,r.duration))),t=r.kind===`whip_slam`||r.kind===`ram_impact`?1.8+e*5.2:1+e*3.4;n.mesh.position.set(r.x,.12,r.z),n.mesh.scale.setScalar(t),r.kind===`hit_monster`||r.kind===`grab_break`?n.mat.color.setHex(0xffdc5c):r.kind===`hit_player`||r.kind===`ram_impact`?n.mat.color.setHex(0xff5a6e):r.kind===`whip_slam`?n.mat.color.setHex(0xff66cc):n.mat.color.setHex(0xdff8ff),n.mat.opacity=Math.sin(e*Math.PI)*.84}else n.mesh.visible=!1}let u=t.trophyBuoy;if(Ce.visible=u.active,u.active){Ce.position.set(u.x,e.reducedMotion?0:Math.sin(r*2.8)*.14,u.z),Ce.rotation.y=e.reducedMotion?0:r*.85;let t=.72+.28*Math.sin(r*4.5);Oe.scale.setScalar(2.4+t*.75),De.opacity=.45+t*.35}}function kt(){let e=[];for(let t=0;t<W.length;t++){let n=W[t];n.holder.visible&&n.rig?.currentClip&&e.push(n.rig.currentClip)}return{mounted:c,active:Dt,kind:Et,krakenGlbLoaded:y,krakenWhipGlbLoaded:b,krakenGrabGlbLoaded:ee,rammerGlbLoaded:x,visibleWhipLines:yt,whipArmActiveCount:bt,whipArmClips:e,grabTentacleVisible:xt,chargeLaneVisible:St,stunRingVisible:Ct,trophyBuoyVisible:Ce.visible,projectilesCount:wt,impactsCount:Tt,krakenClip:U?.currentClip??null,krakenMixerTime:Number((U?.mixerTime??0).toFixed(4)),grabClip:ge?.currentClip??null,grabMixerTime:Number((ge?.mixerTime??0).toFixed(4)),rammerClip:q?.currentClip??null,rammerMixerTime:Number((q?.mixerTime??0).toFixed(4)),splashParticleCount:oe,splashTotalEmitted:F}}function At(){l=!0;let e=[U,ge,q,...W.map(e=>e.rig)];for(let t of e)t&&(t.mixer.stopAllAction(),t.mixer.uncacheRoot(t.root));a.parent?.remove(a),ae(a),C.dispose(),w.dispose(),T.dispose(),E.dispose(),te.dispose(),ne.dispose(),D.dispose(),O.dispose(),j.dispose(),c=!1}return{root:a,update:Ot,getStats:kt,dispose:At}}var ut=260,dt=28,ft=6,pt=56,mt=5,ht=5,gt=6,_t=14,vt=4,yt=5,bt=65*Math.PI/360;function xt(e,t,n,r){let i=[[.52,0],[.48,.24],[.36,.54],[.16,.8],[-.12,.96],[-.36,1],[-.5,.88],[-.32,.72],[-.26,.46],[-.38,.2],[-.5,0]],a=i.length,o=e+1,s=o*a,c=new Float32Array(s*3),l=new Float32Array(s*2),u=new Float32Array(s*3),d=t,f=Math.PI*2-t-d,p=0,m=0,h=0;for(let t=0;t<o;t++){let o=t/e,s=d+o*f,g=Math.cos(s),_=Math.sin(s),v=.28+.72*Math.min(1,Math.min(o,1-o)*14);for(let e=0;e<a;e++){let[t,a]=i[e],s=t*r,d=.34+a*n*v;c[p++]=g*(18+s),c[p++]=d,c[p++]=-_*(18+s),l[m++]=o,l[m++]=a,u[h++]=g,u[h++]=_,u[h++]=s}}let g=[];for(let t=0;t<e;t++)for(let e=0;e<a-1;e++){let n=t*a+e,r=n+1,i=(t+1)*a+e,o=i+1;g.push(n,i,r,r,i,o)}let _=new x;return _.setAttribute(`position`,new N(c,3)),_.setAttribute(`uv`,new N(l,2)),_.setAttribute(`aPolar`,new N(u,3)),_.setIndex(g),_.computeVertexNormals(),_}function St(e,t,n,r,i,a){let o=e+1,s=new Float32Array(o*2*3),c=new Float32Array(o*2*2),l=new Float32Array(o*2*3),u=t+.03,d=Math.PI*2-t-.03-u,f=0,p=0,m=0;for(let t=0;t<o;t++){let o=t/e,h=u+o*d,g=Math.cos(h),_=Math.sin(h),v=Math.sin(t*2.7+a)*.42+Math.cos(t*5.9+a*1.7)*.24,y=i+Math.sin(t*3.8+a*.9)*.35;for(let e=0;e<2;e++){let t=(e===0?-r:r)+v;s[f++]=g*(18+y),s[f++]=n+t,s[f++]=-_*(18+y),c[p++]=o,c[p++]=e,l[m++]=g,l[m++]=_,l[m++]=y}}let h=[];for(let t=0;t<e;t++){let e=t*2,n=e+1,r=e+2,i=e+3;h.push(e,r,n,n,r,i)}let g=new x;return g.setAttribute(`position`,new N(s,3)),g.setAttribute(`uv`,new N(c,2)),g.setAttribute(`aPolar`,new N(l,3)),g.setIndex(h),g}function Ct(e,t,n){let r=[[-.52,0],[-.44,.26],[-.26,.56],[-.02,.84],[.26,.98],[.52,1],[.62,.86],[.36,.68],[.28,.42],[.38,.18],[.5,0]],i=r.length,a=e+1,o=a*i,s=new Float32Array(o*3),c=new Float32Array(o*2),l=0,u=0;for(let o=0;o<a;o++){let a=o/e,d=a-.5,f=.42+.58*Math.min(1,Math.min(a,1-a)*10);for(let e=0;e<i;e++){let[i,o]=r[e];s[l++]=i*n,s[l++]=.34+o*t*f,s[l++]=d,c[u++]=a,c[u++]=o}}let d=[];for(let t=0;t<e;t++)for(let e=0;e<i-1;e++){let n=t*i+e,r=n+1,a=(t+1)*i+e,o=a+1;d.push(n,a,r,r,a,o)}let f=new x;return f.setAttribute(`position`,new N(s,3)),f.setAttribute(`uv`,new N(c,2)),f.setIndex(d),f.computeVertexNormals(),f}function wt(e=14,t=10,n=1.28,r=2.45){let i=e+1,a=t+1,o=new Float32Array(i*a*3),s=new Float32Array(i*a*2),c=0,l=0;for(let u=0;u<a;u++){let a=u/t,d=Math.sin(a*Math.PI*.88),f=(1-a*.78)*(.72+.34*d)+(1-a)*(1-a)*.34,p=Math.sin(a*Math.PI*.95)*.42+a*a*.32,m=Math.cos(a*Math.PI*.75)*.16*a,h=.34+Math.sin(a*Math.PI*.56)*r;for(let t=0;t<i;t++){let r=t/e,i=r*Math.PI*2,u=1+.16*Math.sin(i*3+a*2.8)+.09*Math.cos(i*5-a*3.4),d=Math.max(.05,n*f*u);o[c++]=Math.cos(i)*d+p,o[c++]=h+Math.sin(i*2+a*3)*.09*a,o[c++]=Math.sin(i)*d*.86+m,s[l++]=r,s[l++]=a}}let u=[];for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*i+t,r=e+1,a=(n+1)*i+t,o=a+1;u.push(e,a,r,r,a,o)}let d=new x;return d.setAttribute(`position`,new N(o,3)),d.setAttribute(`uv`,new N(s,2)),d.setIndex(u),d.computeVertexNormals(),d}function Tt(e=1.85,t=.44,n=1){let r=new Float32Array(66),i=new Float32Array(44),a=0,o=0;for(let s=0;s<11;s++){let c=s/10,l=c*e*.82+Math.sin(c*3.14+n)*.18,u=.34+Math.sin(c*Math.PI*.78)*(e*.92)+c*.45,d=Math.cos(c*2.7+n*1.4)*.24*c,f=t*(1-c*.84)*(.65+.35*Math.sin(c*Math.PI));r[a++]=l,r[a++]=u-f*.45,r[a++]=d-f,r[a++]=l,r[a++]=u+f*.45,r[a++]=d+f,i[o++]=c,i[o++]=0,i[o++]=c,i[o++]=1}let s=[];for(let e=0;e<10;e++){let t=e*2;s.push(t,t+2,t+1,t+1,t+2,t+3)}let c=new x;return c.setAttribute(`position`,new N(r,3)),c.setAttribute(`uv`,new N(i,2)),c.setIndex(s),c}function Et(e,t,n){let r=[[-.5,0],[-.38,.34],[-.16,.72],[.08,.96],[.28,1],[.44,.8],[.34,.48],[.42,.22],[.54,0]],i=r.length,a=e+1,o=a*i,s=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o*3),u=new Float32Array(o),d=0,f=0,p=0,m=0;for(let o=0;o<a;o++){let a=o/e,h=a*Math.PI*2,g=Math.cos(h),_=Math.sin(h);for(let e=0;e<i;e++){let[i,o]=r[e],v=i*n;s[d++]=g*(12+v),s[d++]=.34+o*t,s[d++]=-_*(12+v),c[f++]=a,c[f++]=o,l[p++]=g,l[p++]=_,l[p++]=v,u[m++]=h}}let h=[];for(let t=0;t<e;t++)for(let e=0;e<i-1;e++){let n=t*i+e,r=n+1,a=(t+1)*i+e,o=a+1;h.push(n,a,r,r,a,o)}let g=new x;return g.setAttribute(`position`,new N(s,3)),g.setAttribute(`uv`,new N(c,2)),g.setAttribute(`aPolar`,new N(l,3)),g.setAttribute(`aAngle`,new N(u,1)),g.setIndex(h),g.computeVertexNormals(),g}function Dt(e,t){let n=-.35,r=n-e,i=new Float32Array([n,0,-t,n,0,t,r,0,-t*.14,r,0,t*.14,n,-t*.78,0,n,t*.78,0,r,-t*.12,0,r,t*.12,0]),a=new Float32Array([0,0,0,1,1,0,1,1,0,0,0,1,1,0,1,1]),o=[0,2,1,1,2,3,4,6,5,5,6,7],s=new x;return s.setAttribute(`position`,new N(i,3)),s.setAttribute(`uv`,new N(a,2)),s.setIndex(o),s}function Ot(e,t,n,r){let i=e+1,a=new Float32Array(i*2*3),o=new Float32Array(i*2*2),s=0,c=0,l=0,u=0;for(let d=0;d<i;d++){let i=d/e;d>0&&d<e?(s+=Math.sin(d*4.3+r*3.1)*1.15,c+=Math.cos(d*3.7+r*2.3)*.85):d===e&&(s*=.4,c*=.4);let f=.4+i*t,p=n*(.55+.65*(1-i*.45));a[l++]=s-p,a[l++]=f,a[l++]=c,a[l++]=s+p,a[l++]=f,a[l++]=c,o[u++]=0,o[u++]=i,o[u++]=1,o[u++]=i}let d=[];for(let t=0;t<e;t++){let e=t*2;d.push(e,e+2,e+1,e+1,e+2,e+3)}let f=new x;return f.setAttribute(`position`,new N(a,3)),f.setAttribute(`uv`,new N(o,2)),f.setIndex(d),f}function kt(e,t){let n=e+1,r=new Float32Array(n*2*3),i=new Float32Array(n*2*2),a=0,o=0;for(let s=0;s<n;s++){let n=s/e;r[a++]=n,r[a++]=-t,r[a++]=0,r[a++]=n,r[a++]=t,r[a++]=0,i[o++]=n,i[o++]=0,i[o++]=n,i[o++]=1}let s=[];for(let t=0;t<e;t++){let e=t*2;s.push(e,e+2,e+1,e+1,e+2,e+3)}let c=new x;return c.setAttribute(`position`,new N(r,3)),c.setAttribute(`uv`,new N(i,2)),c.setIndex(s),c}function At(e,t,n,r){let i=new Float32Array(120),a=new Float32Array(80),o=[],s=0,c=0,l=0,u=0,d=0;for(let o=0;o<=12;o++){let f=o/12,p=1.05+f*e,m=.75+Math.sin(f*Math.PI*.92)*t+(1-f)*1.4,h=o>0&&o<12?Math.sin(o*3.9+r*2.7)*.72+Math.cos(o*6.3-r*1.9)*.34:0,g=o>0&&o<12?Math.cos(o*4.7+r*1.5)*.56:0,_=p,v=Math.max(.45,m+g),y=h;o===5&&(l=_,u=v,d=y);let b=n*(.35+.85*Math.sin(f*Math.PI));i[s++]=_,i[s++]=v-b,i[s++]=y-b*.45,i[s++]=_,i[s++]=v+b,i[s++]=y+b*.45,a[c++]=f,a[c++]=0,a[c++]=f,a[c++]=1}for(let e=0;e<12;e++){let t=e*2;o.push(t,t+2,t+1,t+1,t+2,t+3)}let f=r%2>1?1:-1;for(let o=0;o<=6;o++){let p=o/6,m=l+e*.44*p,h=u+t*.58*p+Math.sin(o*4.1+r)*.32*p,g=d+f*(p*2.15+Math.cos(o*5.2+r)*.35*p),_=n*.62*(1-p*.78);i[s++]=m,i[s++]=h-_,i[s++]=g,i[s++]=m,i[s++]=h+_,i[s++]=g,a[c++]=.25+p*.75,a[c++]=0,a[c++]=.25+p*.75,a[c++]=1}for(let e=0;e<6;e++){let t=26+e*2;o.push(t,t+2,t+1,t+1,t+2,t+3)}let p=new x;return p.setAttribute(`position`,new N(i,3)),p.setAttribute(`uv`,new N(a,2)),p.setIndex(o),p}function jt(e,t,n,r,i,a,o,s,c){let l=new Float32Array(78),u=new Float32Array(52),d=0,f=0;for(let p=0;p<13;p++){let m=p/12,h=Math.sin(m*Math.PI),g=e+(r-e)*m+Math.sin(p*4.1+c*2.3)*.24*h,_=t+(i-t)*m+h*o+Math.cos(p*5.3+c*1.7)*.22*h,v=n+(a-n)*m+Math.sin(p*3.7-c*2.9)*.26*h,y=s*(.4+.72*h);l[d++]=g,l[d++]=_-y,l[d++]=v-y*.45,l[d++]=g,l[d++]=_+y,l[d++]=v+y*.45,u[f++]=m,u[f++]=0,u[f++]=m,u[f++]=1}let p=[];for(let e=0;e<12;e++){let t=e*2;p.push(t,t+2,t+1,t+1,t+2,t+3)}let m=new x;return m.setAttribute(`position`,new N(l,3)),m.setAttribute(`uv`,new N(u,2)),m.setIndex(p),m}var Mt=`
  float vHash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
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
`;function Nt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uStorm:{value:0},uFlash:{value:0}},vertexShader:`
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
        float alpha = clamp(core * vFade * hFade * stormVis * (0.50 + uFlash * 0.24), 0.0, 0.74);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Pt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uStorm:{value:0},uFlash:{value:0}},vertexShader:`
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
    `})}function Ft(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        float dx = abs(vUv.x - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 0.38, dx);
        float glow = 1.0 - smoothstep(0.18, 1.0, dx);
        float vFade = smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.86, 1.0, vUv.y));
        vec3 col = mix(vec3(0.20, 0.84, 1.00), vec3(0.98, 1.00, 1.00), core);
        float alpha = clamp((glow * 0.85 + core * 0.35) * vFade * uAlpha, 0.0, 0.96);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function It(){return new c({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:23.5},uHeightScale:{value:1},uAlpha:{value:0},uTighten:{value:0}},vertexShader:`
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
        float waveUndulate = sin(arcM * 0.72 - uTime * 5.4) * 0.36
          + cos(arcM * 1.55 + uTime * 4.3) * 0.22
          + sin(arcM * 3.10 - uTime * 7.8) * 0.12;
        float crestLift = smoothstep(0.28, 1.0, uv.y) * waveUndulate;
        vCrest = uv.y;
        float r = max(4.0, uRadius + aPolar.z + (sin(arcM * 0.62 - uTime * 4.2) * 0.24 + cos(arcM * 1.8 + uTime * 5.1) * 0.12) * uv.y);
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
      ${Mt}
      void main() {
        vec2 flowUv = vec2(vArcMeters * 0.26 - uTime * 1.45, vUv.y * 3.2 - uTime * 1.15);
        float n = vFbm(flowUv);
        float n2 = vFbm(vec2(vArcMeters * 0.78 + uTime * 2.4, vUv.y * 5.6 - uTime * 1.9));
        float ridge = 1.0 - abs(vNoise(vec2(vArcMeters * 1.15 - uTime * 4.2, vUv.y * 4.4 + n * 2.4)) * 2.0 - 1.0);
        float bolt = ridge * ridge * ridge * ridge;

        vec3 baseWater = vec3(0.025, 0.10, 0.26);
        vec3 midCyan   = vec3(0.06, 0.62, 0.94);
        vec3 hotArc    = mix(vec3(0.28, 0.96, 1.00), vec3(1.00, 0.46, 0.36), uTighten * 0.45);
        vec3 foamWhite = vec3(0.92, 0.98, 1.00);
        vec3 goldSpark = vec3(1.00, 0.92, 0.42);

        float waterShade = smoothstep(0.06, 0.78, vCrest + (n - 0.5) * 0.42);
        vec3 col = mix(baseWater, midCyan, waterShade);
        col *= 0.78 + 0.38 * smoothstep(0.22, 0.82, n2);
        float boltMask = smoothstep(0.22, 0.86, bolt) * smoothstep(0.12, 0.92, vCrest);
        col = mix(col, hotArc, clamp(boltMask * 0.92, 0.0, 0.96));
        col = mix(col, goldSpark, clamp(smoothstep(0.58, 0.95, bolt) * 0.90, 0.0, 0.94));

        float foamErode = vCrest + (n - 0.48) * 0.36 + (n2 - 0.5) * 0.18;
        float topFoam = smoothstep(0.76, 0.95, foamErode);
        float sprayFlecks = smoothstep(0.68, 0.90, n2) * smoothstep(0.45, 0.88, vCrest) * 0.65;
        float baseFoam = (1.0 - smoothstep(0.0, 0.22, vCrest + (n - 0.5) * 0.14)) * smoothstep(0.32, 0.78, n);
        col = mix(col, foamWhite, clamp(topFoam * 0.92 + sprayFlecks + baseFoam * 0.62, 0.0, 0.96));

        float endFade = smoothstep(0.0, 0.022, vUv.x) * (1.0 - smoothstep(0.978, 1.0, vUv.x));
        float alpha = clamp((0.88 + topFoam * 0.10) * endFade * uAlpha, 0.0, 0.97);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Lt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:23.5},uAlpha:{value:0},uHeightScale:{value:1}},vertexShader:`
      attribute vec3 aPolar;
      uniform float uTime;
      uniform float uRadius;
      uniform float uHeightScale;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        float jitter = sin(uv.x * 84.0 - uTime * 22.0) * 0.28 + cos(uv.x * 131.0 + uTime * 17.0) * 0.16;
        float r = max(4.0, uRadius + aPolar.z + jitter * 0.35);
        float y = 0.34 + (position.y - 0.34) * uHeightScale + jitter * 0.55;
        vec3 wp = vec3(aPolar.x * r, y, -aPolar.y * r);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        float dy = abs(vUv.y - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 0.42, dy);
        float glow = 1.0 - smoothstep(0.22, 1.0, dy);
        float pulse = 0.55 + 0.45 * sin(vUv.x * 38.0 - uTime * 16.0);
        float endFade = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
        vec3 col = mix(vec3(0.18, 0.94, 1.00), vec3(1.00, 0.96, 0.65), core * 0.72 + pulse * 0.28);
        float alpha = clamp((glow * 0.78 + core * 0.30) * (0.65 + 0.35 * pulse) * endFade * uAlpha, 0.0, 0.96);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Rt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uOrbitDir:{value:1},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOrbitDir;
      uniform float uAlpha;
      varying vec2 vUv;
      ${Mt}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.96 || r < 0.14) discard;
        float ang = atan(-p.y, p.x);
        float n = vFbm(p * 3.8 + vec2(uTime * 0.45, -uTime * 0.35));
        float spiral = sin(ang * 5.0 - uOrbitDir * r * 10.5 - uTime * 4.4 + (n - 0.5) * 1.6);
        float streak = smoothstep(0.56, 0.96, spiral);
        float dash = smoothstep(0.28, 0.86, sin(r * 15.0 + uTime * 5.2 + n * 2.4) * 0.5 + 0.5);
        float radFade = smoothstep(0.14, 0.34, r) * (1.0 - smoothstep(0.72, 0.94, r + (n - 0.5) * 0.12));
        vec3 col = mix(vec3(0.12, 0.74, 0.96), vec3(0.76, 0.98, 1.00), streak * dash);
        float alpha = clamp(streak * (0.45 + 0.55 * dash) * radFade * uAlpha * 0.50, 0.0, 0.54);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function zt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${Mt}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;

        // Domain-warped organic sea current flowing smoothly outward along +vUv.x
        vec2 flowA = vec2(vUv.x * 2.6 - uTime * 1.10, vUv.y * 3.4);
        float n1 = vFbm(flowA);
        float n2 = vFbm(vec2(vUv.x * 5.2 - uTime * 1.85 + (n1 - 0.5) * 0.95, vUv.y * 5.8 + (n1 - 0.5) * 0.85));

        // Ultra-soft domain-warped elliptical feather mask -> ZERO rectangular borders possible!
        vec2 ep = vec2(p.x * 1.04, p.y * 1.06);
        float rDist = length(ep) + (n1 - 0.5) * 0.22 + (n2 - 0.5) * 0.10;
        float softEllipse = 1.0 - smoothstep(0.36, 0.84, rDist);
        float uvSafety = smoothstep(0.03, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 0.97, vUv.x))
                       * smoothstep(0.03, 0.16, vUv.y) * (1.0 - smoothstep(0.84, 0.97, vUv.y));
        float mask = softEllipse * uvSafety;
        if (mask < 0.015) discard;

        // S-curved organic flowing seafoam ribbons (ZERO chevrons, ZERO straight lines!)
        float sway = sin(vUv.x * 6.4 - uTime * 2.4 + n1 * 2.5) * 0.14;
        float streamBands = 0.5 + 0.5 * sin((vUv.y + sway) * 15.0 + n1 * 3.0);
        float streamWisp = smoothstep(0.46, 0.90, streamBands) * smoothstep(0.22, 0.78, n2);
        float wakeFlow = 0.5 + 0.5 * sin(vUv.x * 8.5 - uTime * 3.2 + n1 * 4.0);
        float foamRibbons = streamWisp * (0.55 + 0.45 * smoothstep(0.28, 0.86, wakeFlow));

        // Gentle sunlit-lagoon seafoam sparkle droplets drifting through the calm opening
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
    `})}function Bt(e,t){return new c({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.94},uTintDeep:{value:new v(e)},uTintAqua:{value:new v(t)}},vertexShader:`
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
      ${Mt}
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
    `})}function Vt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.82}},vertexShader:`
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
      ${Mt}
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
    `})}function Ht(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.75}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${Mt}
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
    `})}function Ut(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uSpin:{value:0},uArms:{value:2},uAlpha:{value:0},uMode:{value:0}},vertexShader:`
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
      ${Mt}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.96 || r < 0.10) discard;
        float ang = atan(-p.y, p.x);

        // Domain-warped churning sea-whirlpool coordinates
        vec2 rotP = vec2(
          p.x * cos(uSpin * 0.45) - p.y * sin(uSpin * 0.45),
          p.x * sin(uSpin * 0.45) + p.y * cos(uSpin * 0.45)
        );
        float n1 = vFbm(rotP * 3.4 + vec2(uTime * 0.65, -uTime * 0.55));
        float n2 = vFbm(rotP * 6.8 - vec2(uTime * 1.4, uTime * 1.1));

        // Feathered organic fbm spiral foam arms curving around the Leviathan
        float armPhaseA = (ang - uSpin) * uArms - r * 5.2 + (n1 - 0.5) * 1.75;
        float armPhaseB = (ang + uSpin * 0.85) * uArms + r * 4.4 + (n2 - 0.5) * 1.50;
        float armA = smoothstep(0.42, 0.94, 0.5 + 0.5 * cos(armPhaseA)) * smoothstep(0.28, 0.82, n1);
        float armB = smoothstep(0.48, 0.95, 0.5 + 0.5 * cos(armPhaseB)) * smoothstep(0.32, 0.84, n2);
        float foamArms = max(armA, armB * 0.82);

        // Crackling water-surface lightning veins threaded along the whirlpool
        float ridge = 1.0 - abs(vNoise(vec2(armPhaseA * 1.25, r * 8.5 - uTime * 4.6)) * 2.0 - 1.0);
        float arcVein = ridge * ridge * ridge * ridge;

        // Soft organic inner & outer fade (ZERO sharp geometric circles!)
        float rWarp = r + (n1 - 0.5) * 0.18 + (n2 - 0.5) * 0.08;
        float innerFade = smoothstep(0.14, 0.34, rWarp);
        float outerFade = 1.0 - smoothstep(0.46, 0.86, rWarp);
        float outerKill = 1.0 - smoothstep(0.78, 0.95, r);
        float mask = innerFade * outerFade * outerKill;
        if (mask < 0.015) discard;

        // Deep churning storm-indigo water + bioluminescent cyan foam + warm coral/gold crackling veins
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
    `})}function Wt(e,t){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRimColor:{value:new v(e)},uMidColor:{value:new v(t)}},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uRimColor;
      uniform vec3 uMidColor;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndotv = abs(dot(normalize(vNormalW), V));
        float fresnel = 1.0 - ndotv;
        float f2 = fresnel * fresnel;
        float crackle = 0.5 + 0.5 * sin(vLocalPos.x * 11.0 + uTime * 15.0) * cos(vLocalPos.y * 13.0 - uTime * 12.0 + vLocalPos.z * 9.0);
        float band = smoothstep(0.62, 0.96, crackle);

        vec3 coreWhite = vec3(1.00, 0.99, 0.94);
        vec3 col = mix(coreWhite, uMidColor, smoothstep(0.10, 0.48, fresnel));
        col = mix(col, uRimColor, smoothstep(0.32, 0.82, f2 + band * 0.30));
        float alpha = clamp(0.50 + f2 * 0.46 + band * 0.18, 0.0, 0.96);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Gt(e){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uColor:{value:new v(e)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float across = abs(vUv.y - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 0.85, across);
        float along = (1.0 - smoothstep(0.0, 1.0, vUv.x));
        float along2 = along * along;
        vec3 col = mix(uColor, vec3(1.00, 0.98, 0.88), core * along * 0.72);
        float alpha = clamp(core * along2 * 0.82, 0.0, 0.85);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Kt(e){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uColor:{value:new v(e)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.94) discard;
        float core = 1.0 - smoothstep(0.0, 0.86, r);
        float soft = core * core;
        float ripple = (1.0 - smoothstep(0.0, 0.24, abs(r - 0.56))) * 0.35;
        vec3 col = mix(uColor, vec3(0.96, 0.99, 1.00), soft * 0.45);
        float alpha = clamp((soft * 0.46 + ripple) * (1.0 - smoothstep(0.70, 0.92, r)), 0.0, 0.56);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function qt(){return new c({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uSegLength:{value:10},uAlpha:{value:0},uPreview:{value:0}},vertexShader:`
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
      ${Mt}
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
    `})}function Jt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${Mt}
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
    `})}function Yt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:10},uGap0:{value:0},uGap1:{value:Math.PI},uGapHalf:{value:.506},uAlpha:{value:0}},vertexShader:`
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
      ${Mt}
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
    `})}function Xt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float midMask = sin(uv.x * 3.14159265);
        pos.y += (sin(uv.x * 34.0 + uTime * 38.0) * 0.68 + cos(uv.x * 61.0 - uTime * 29.0) * 0.34) * midMask;
        pos.z += (cos(uv.x * 29.0 - uTime * 33.0) * 0.58) * midMask;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        float dy = abs(vUv.y - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 0.38, dy);
        float glow = 1.0 - smoothstep(0.18, 1.0, dy);
        vec3 col = mix(vec3(0.18, 0.94, 1.00), vec3(1.00, 0.96, 0.58), core * 0.85);
        float alpha = clamp((glow * 0.85 + core * 0.30) * uAlpha, 0.0, 0.98);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Zt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0},uSeed:{value:0}},vertexShader:`
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float midMask = sin(uv.x * 3.14159265);
        pos.y += (sin(uv.x * 26.0 + uTime * 34.0 + uSeed) * 0.36 + cos(uv.x * 49.0 - uTime * 27.0) * 0.18) * midMask;
        pos.z += (cos(uv.x * 23.0 - uTime * 31.0 + uSeed * 1.3) * 0.38) * midMask;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        float dy = abs(vUv.y - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 0.34, dy);
        float glow = 1.0 - smoothstep(0.16, 1.0, dy);
        float endFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));
        float flicker = 0.72 + 0.28 * sin(uTime * 32.0 + vUv.x * 22.0);
        vec3 cyanArc = vec3(0.20, 0.94, 1.00);
        vec3 goldArc = vec3(1.00, 0.90, 0.42);
        vec3 hotCore = vec3(1.00, 0.99, 0.90);
        vec3 col = mix(cyanArc, goldArc, 0.45 + 0.35 * sin(vUv.x * 12.0 - uTime * 18.0));
        col = mix(col, hotCore, core * 0.85);
        float alpha = clamp((glow * 0.84 + core * 0.34) * endFade * flicker * uAlpha, 0.0, 0.96);
        if (alpha < 0.025) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Qt(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0},uProgress:{value:0}},vertexShader:`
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
      ${Mt}
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 0.95) discard;
        float ang = atan(-p.y, p.x);

        // Domain-warped churning sea-splash & branching surface lightning
        float n1 = vFbm(p * 3.6 + vec2(uTime * 1.4, -uTime * 1.1));
        float n2 = vFbm(vec2(cos(ang) * 2.8 + uTime * 1.8, sin(ang) * 2.8 - uTime * 1.5) + p * 4.8);
        float ridge = 1.0 - abs(vNoise(vec2(ang * 5.0 + n1 * 3.2, r * 11.0 - uTime * 6.5)) * 2.0 - 1.0);
        float bolt = ridge * ridge * ridge * ridge;

        // Heavily irregular, broken sea-splash wave crest (NEVER a flat uniform circle!)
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
    `})}function $t(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uCharged:{value:1},uTint:{value:new v(3601663)}},vertexShader:`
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
      ${Mt}
      void main() {
        // Local +X (vUv.x = 1) is dragon nose/bow; -X (vUv.x = 0) is trailing tail wake
        vec2 p = vUv * 2.0 - 1.0;

        // Organic teardrop dragon-body footprint: broader around bow/chest, streaming wake aft
        float bowStretch = mix(0.84, 1.12, smoothstep(-0.65, 0.55, p.x));
        vec2 q = vec2(p.x * 1.02, p.y / max(0.45, bowStretch));
        float r = length(q);
        if (r > 0.96) discard;

        // Flowing water & frothy wake advection streaming backwards from head (+X) toward tail (-X)
        float n1 = vFbm(vec2(p.x * 3.1 + uTime * 1.55, p.y * 3.8 + sin(p.x * 2.4 - uTime * 1.2) * 0.35));
        float n2 = vFbm(vec2(p.x * 6.4 + uTime * 2.65 + (n1 - 0.5) * 0.8, p.y * 7.2 - uTime * 1.15));
        float rWarp = r + (n1 - 0.5) * 0.24 + (n2 - 0.5) * 0.12;

        // Soft outer feather -> strictly alpha = 0 well inside mesh edge (ZERO quad or circle border!)
        float outerKill = (1.0 - smoothstep(0.62, 0.90, r)) * (1.0 - smoothstep(0.56, 0.86, rWarp));
        if (outerKill < 0.015) discard;

        // Underwater bioluminescent turquoise glow halo framing the Leviathan's dark dragon silhouette
        float bioGlow = (1.0 - smoothstep(0.08, 0.78, rWarp)) * (0.58 + 0.42 * n1);

        // Frothy churning waterline seafoam crests hugging the dragon's flanks & bow-wave
        float foamDist = abs(rWarp - 0.38);
        float waterlineFoam = (1.0 - smoothstep(0.0, 0.24, foamDist)) * smoothstep(0.28, 0.78, n2);
        float bowCrest = smoothstep(0.05, 0.58, p.x) * (1.0 - smoothstep(0.18, 0.68, abs(p.y) + (n1 - 0.5) * 0.22)) * smoothstep(0.32, 0.82, n2);
        float tailStream = smoothstep(-0.82, -0.05, p.x) * (1.0 - smoothstep(0.0, 0.52, abs(p.y) + (n2 - 0.5) * 0.24)) * smoothstep(0.42, 0.86, n1);

        // Subtle crackling turquoise surface-spark veins threading through the churning wake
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
    `})}function en(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.9},uSeed:{value:0},uOuterColor:{value:new v(2945791)}},vertexShader:`
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float mid = sin(uv.x * 3.14159265);
        pos.y += (sin(uv.x * 28.0 + uTime * 32.0 + uSeed * 4.1) * 0.24 + cos(uv.x * 52.0 - uTime * 25.0 + uSeed) * 0.12) * mid;
        pos.z += (cos(uv.x * 24.0 - uTime * 29.0 + uSeed * 3.3) * 0.26) * mid;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform float uSeed;
      uniform vec3 uOuterColor;
      varying vec2 vUv;
      void main() {
        float dy = abs(vUv.y - 0.5) * 2.0;
        float core = 1.0 - smoothstep(0.0, 0.36, dy);
        float glow = 1.0 - smoothstep(0.16, 1.0, dy);
        float endFade = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));
        float pulse = 0.58 + 0.42 * sin(uTime * 22.0 + uSeed * 5.7 + vUv.x * 14.0);
        vec3 goldHot = vec3(1.00, 0.96, 0.66);
        vec3 whiteHot = vec3(1.00, 1.00, 0.94);
        vec3 col = mix(uOuterColor, goldHot, clamp(core * 0.72 + pulse * 0.22, 0.0, 1.0));
        col = mix(col, whiteHot, clamp(core * core * 0.75, 0.0, 0.95));
        float alpha = clamp((glow * 0.80 + core * 0.34) * endFade * (0.65 + 0.35 * pulse) * uAlpha, 0.0, 0.96);
        if (alpha < 0.025) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function tn(e,t,n,r,a,o,s,c,l,u=1){let d=new i,f=new A(e,o);f.scale.set(u,u,u),f.renderOrder=14,d.add(f);let p=new A(t,s);p.position.set(.15*u,.65*u,.25*u),p.scale.setScalar(u),p.renderOrder=15,d.add(p);let m=new A(n,s);m.position.set(-.2*u,.55*u,-.25*u),m.rotation.y=Math.PI*.72,m.scale.setScalar(u*.88),m.renderOrder=15,d.add(m);let h=new A(r,c);h.position.set(.32*u,.34+2.38*u,0),h.scale.set(.28*u,.52*u,.28*u),h.renderOrder=16,d.add(h);let g=new A(a,l);return g.position.y=.36,g.scale.setScalar(u),g.renderOrder=8,d.add(g),{group:d,foamCap:f,wispA:p,wispB:m,finial:h,splashPuddle:g}}function nn(){let e=new i;e.name=`voltaic-leviathan-vfx-root`,e.visible=!1;let t=[],n=[],a=e=>(t.push(e),e),o=e=>(n.push(e),e),c=new r,u=new M,d=new M,f=new M,m=new l,_=new M,b=new M(0,1,0),ee=new M(1,0,0),x=new l().setFromAxisAngle(new M(0,0,1),.28),S=new i;S.name=`voltaic-storm-weather`,e.add(S);let C=a(new h(.13,3.4)),w=o(Nt()),T=new g(C,w,ut);T.name=`voltaic-storm-rain-curtain`,T.frustumCulled=!1,T.renderOrder=22,S.add(T);let E=new Float32Array(ut*5);for(let e=0;e<ut;e++){let t=(e+.5)/ut,n=Math.sqrt(t)*32,r=e*2.399963229728653;E[e*5+0]=Math.cos(r)*n,E[e*5+1]=Math.sin(r)*n,E[e*5+2]=e*.6180339887%1*21.5,E[e*5+3]=24+e*7%11*.85,E[e*5+4]=e%6*(Math.PI/6)}let te=a(new h(.86,.86));te.rotateX(-Math.PI*.5);let ne=o(Pt()),D=new g(te,ne,dt);D.name=`voltaic-storm-rain-ripples`,D.frustumCulled=!1,D.renderOrder=6,S.add(D);let O=new Float32Array(112);for(let e=0;e<dt;e++){let t=(e+.5)/dt,n=2.5+Math.sqrt(t)*24,r=e*2.399963229728653+.7;O[e*4+0]=Math.cos(r)*n,O[e*4+1]=Math.sin(r)*n,O[e*4+2]=e*.37%1,O[e*4+3]=1.45+e%5*.22}let k=[];for(let e=0;e<ft;e++){let t=a(Ot(14,30,.85,e+1.3)),n=o(Ft()),r=new A(t,n);r.name=`voltaic-perimeter-skybolt-${e}`,r.visible=!1,r.renderOrder=19,S.add(r),k.push({mesh:r,mat:n,angleOffset:e/ft*Math.PI*2+.35,radius:26+e%3*5})}let j=a(wt(14,10,1.34,2.55)),re=a(Tt(1.95,.44,1.1)),N=a(Tt(1.65,.38,3.7)),P=a(new s(1,0)),ie=a(new h(5.2,5.2));ie.rotateX(-Math.PI*.5);let ae=o(Bt(605035,2413766)),oe=o(Bt(3807336,4907734)),F=o(Vt()),I=o(Ht()),L=o(new p({color:0xa6fff0,transparent:!0,opacity:.9,blending:1,depthWrite:!0})),se=a(new h(13.8,9.6));se.rotateX(-Math.PI*.5);let R=o($t()),ce=new A(se,R);ce.name=`voltaic-boss-bioluminescent-wake`,ce.position.y=.36,ce.visible=!1,ce.renderOrder=7,e.add(ce);let z=new i;z.name=`voltaic-boss-body-lightning-arcs`,z.visible=!1,e.add(z);let B=[[4.1,3.3,.25,.6,3.6,-.2,1.35,.26],[1.7,2.9,-.25,-2.9,2.3,.25,1.45,.25],[2.8,1.9,1.25,-2.1,1.7,1.35,1.15,.22],[2.5,1.9,-1.25,-2.4,1.7,-1.35,1.15,.22],[-1.1,2.1,.15,-5.2,1.6,-.25,1.05,.22]],le=[];for(let e=0;e<yt;e++){let[t,n,r,i,s,c,l,u]=B[e],d=a(jt(t,n,r,i,s,c,l,u,e+1.4)),f=o(en());f.uniforms.uSeed.value=e*2.3+.7;let p=new A(d,f);p.name=`voltaic-body-lightning-arc-${e}`,p.renderOrder=19,z.add(p),le.push({mesh:p,mat:f,phaseOffset:e*1.37,pulseRate:4.8+e%3*1.65})}let ue=new v(3601663),de=new i;de.name=`voltaic-coil-cage`,de.visible=!1,e.add(de);let fe=a(xt(96,bt,4.2,2.45)),V=o(It()),pe=new A(fe,V);pe.name=`voltaic-coil-cage-wall`,pe.frustumCulled=!1,pe.renderOrder=11,de.add(pe);let H=a(St(88,bt,2.75,.42,-.58,1.2)),me=a(St(88,bt,4.25,.46,-.18,4.7)),he=o(Lt()),U=new A(H,he);U.frustumCulled=!1,U.renderOrder=15,de.add(U);let ge=new A(me,he);ge.frustumCulled=!1,ge.renderOrder=16,de.add(ge);let W=tn(j,re,N,P,ie,ae,F,L,I,1.08),_e=tn(j,re,N,P,ie,ae,F,L,I,1.08);de.add(W.group,_e.group);let G=a(new h(15,12.6));G.rotateX(-Math.PI*.5);let ve=o(zt()),ye=new A(G,ve);ye.name=`voltaic-coil-gate-current`,ye.position.y=.39,ye.renderOrder=9,de.add(ye);let be=a(new h(2,2));be.rotateX(-Math.PI*.5);let xe=o(Rt()),K=new A(be,xe);K.name=`voltaic-coil-swirl-currents`,K.position.y=.36,K.renderOrder=7,de.add(K);let q=new i;q.visible=!1,e.add(q);let Se=a(new h(2,2));Se.rotateX(-Math.PI*.5);let J=o(Qt()),Ce=new A(Se,J);Ce.position.y=.44,Ce.renderOrder=17,q.add(Ce);let Y=[];for(let e=0;e<vt;e++){let t=a(At(6.8,7.6,.44,e*2.1+.7)),n=o(Zt());n.uniforms.uSeed.value=e*3.1;let r=new A(t,n);r.renderOrder=18,q.add(r),Y.push({mesh:r,mat:n,baseYaw:e/vt*Math.PI*2+.4})}let we=a(new h(17.6,17.6));we.rotateX(-Math.PI*.5);let Te=o(Ut()),Ee=new A(we,Te);Ee.name=`voltaic-boss-pattern-aura`,Ee.position.y=.38,Ee.visible=!1,Ee.renderOrder=8,e.add(Ee);let De=a(new s(.76,2)),Oe=a(new s(1.38,2)),ke=a(new y(1.56,.14,8,28)),Ae=a(Dt(5.2,1.02)),je=a(new h(3.6,3.6));je.rotateX(-Math.PI*.5);let Me=o(new p({color:0xfffef0,blending:1})),Ne=o(new p({color:0xfff5c8,blending:1})),Pe=o(Wt(58879,3601151)),X=o(Wt(0xff2a54,0xff8040)),Fe=o(Wt(0xa030ff,0xffcf40)),Ie=o(new p({color:5175039,transparent:!0,opacity:.94,blending:1,depthWrite:!1})),Z=o(new p({color:0xff6258,transparent:!0,opacity:.94,blending:1,depthWrite:!1})),Le=o(new p({color:0xffdc52,transparent:!0,opacity:.95,blending:1,depthWrite:!1})),Re=o(Gt(1763583)),ze=o(Gt(0xff4a5c)),Be=o(Gt(0xc05cff)),Ve=o(Kt(3076351)),He=o(Kt(0xff5a5c)),Ue=o(Kt(0xd068ff)),We=[];for(let t=0;t<pt;t++){let t=new i;t.visible=!1;let n=new i;n.position.y=1.72,t.add(n);let r=new A(De,Me);r.renderOrder=16,n.add(r);let a=new A(Oe,Pe);a.renderOrder=17,n.add(a);let o=new A(ke,Ie);o.renderOrder=18,n.add(o);let s=new A(Ae,Re);s.renderOrder=15,n.add(s);let c=new A(je,Ve);c.position.y=.36,c.renderOrder=7,t.add(c),e.add(t),We.push({group:t,bodyGroup:n,core:r,shell:a,eqRing:o,tail:s,footprint:c})}let Ge=a(Ct(28,3.8,2.35)),Ke=a(new h(2.8,1));Ke.rotateX(-Math.PI*.5);let qe=a(new h(12.2,10.6));qe.rotateX(-Math.PI*.5);let Je=[];for(let t=0;t<mt;t++){let n=new i;n.name=`voltaic-wave-curtain-${t}`,n.visible=!1;let r=o(Jt()),a=o(zt()),s=[o(qt()),o(qt()),o(qt())],c=[new A(Ge,s[0]),new A(Ge,s[1]),new A(Ge,s[2])],l=[new A(Ke,r),new A(Ke,r),new A(Ke,r)];for(let e=0;e<3;e++)c[e].renderOrder=12,c[e].frustumCulled=!1,l[e].position.y=.4,l[e].renderOrder=9,n.add(c[e],l[e]);let u=[tn(j,re,N,P,ie,ae,F,L,I,.92),tn(j,re,N,P,ie,ae,F,L,I,.92),tn(j,re,N,P,ie,ae,F,L,I,.92),tn(j,re,N,P,ie,ae,F,L,I,.92)];for(let e=0;e<4;e++)n.add(u[e].group);let d=[new A(qe,a),new A(qe,a)];for(let e=0;e<2;e++)d[e].position.y=.37,d[e].renderOrder=8,n.add(d[e]);e.add(n),Je.push({group:n,segMeshes:c,segMats:s,previewBars:l,previewMat:r,gapEndcaps:u,gapChannels:d,gapChannelMat:a})}let Ye=a(Et(112,2.65,2.25)),Xe=[];for(let t=0;t<ht;t++){let n=new i;n.name=`voltaic-shock-ring-${t}`,n.visible=!1;let r=o(Yt()),a=new A(Ye,r);a.frustumCulled=!1,a.renderOrder=13,n.add(a);let s=[tn(j,re,N,P,ie,oe,F,L,I,.78),tn(j,re,N,P,ie,oe,F,L,I,.78),tn(j,re,N,P,ie,oe,F,L,I,.78),tn(j,re,N,P,ie,oe,F,L,I,.78)];for(let e=0;e<4;e++)n.add(s[e].group);e.add(n),Xe.push({group:n,ringMesh:a,ringMat:r,gapEndcaps:s})}let Ze=new i;Ze.name=`voltaic-shock-overload`,Ze.visible=!1,e.add(Ze);let Qe=a(kt(22,.62)),$e=o(Xt()),et=new A(Qe,$e);et.renderOrder=20,Ze.add(et);let tt=new A(Qe,$e);tt.rotation.x=Math.PI*.5,tt.renderOrder=20,Ze.add(tt);let Q=o(Qt()),nt=new A(Se,Q);nt.position.y=.43,nt.renderOrder=18,Ze.add(nt);let rt=[];for(let e=0;e<gt;e++){let t=a(At(5.8+e%2*1.8,5.4+e%3*1.4,.4,e*1.9+.5)),n=o(Zt());n.uniforms.uSeed.value=e*2.7;let r=new A(t,n);r.renderOrder=19,Ze.add(r),rt.push({mesh:r,mat:n,baseYaw:e/gt*Math.PI*2+.25,heightScale:.85+e%3*.16})}let it=a(new s(.28,0)),at=o(new p({color:0xffe868,transparent:!0,opacity:.96,blending:1,depthWrite:!1})),ot=o(new p({color:5699327,transparent:!0,opacity:.94,blending:1,depthWrite:!1})),st=[];for(let e=0;e<_t;e++){let t=new A(it,e%2==0?at:ot);t.renderOrder=21,Ze.add(t),st.push({mesh:t,angle:e*2.399963229728653,radialVel:5.5+e%5*1.85,upVel:7.2+e%4*1.9,startY:1.5+e%3*.75,spinRate:(e%2==0?1:-1)*(5.5+e%4*1.4)})}let ct=null,lt=!1,Mt=0,nn=!1,rn=0,an=0,on=0,sn=0,cn=0,ln=!1,un=0,dn=0,fn=0,pn=0,mn=new M,hn=!1,gn=0,_n=new M;function vn(t,n,r,i,a,o,s){let l=Number.isFinite(r)?Math.max(0,Math.min(.1,r)):.016,p=a?.5:i;if(!t||!t.active){e.visible=!1,ce.visible=!1,z.visible=!1,de.visible=!1,q.visible=!1,Ee.visible=!1,Ze.visible=!1;for(let e=0;e<pt;e++)We[e].group.visible=!1;for(let e=0;e<mt;e++)Je[e].group.visible=!1;for(let e=0;e<ht;e++)Xe[e].group.visible=!1;for(let e=0;e<ft;e++)k[e].mesh.visible=!1;ct=null,lt=!1,Mt=0,nn=!1,rn=0,an=0,on=0,sn=0,cn=0,ln=!1,un=0,dn=0,pn=0,gn=0,hn=!1;return}e.visible=!0,ct=t.activeAttack,un=t.stormIntensity,dn=t.stormLightningFlash,ae.uniforms.uTime.value=p,oe.uniforms.uTime.value=p,F.uniforms.uTime.value=p,I.uniforms.uTime.value=p;let h=Number.isFinite(o)?o*.55+t.bossX*.45:t.bossX,g=Number.isFinite(s)?s*.55+t.bossZ*.45:t.bossZ;if(ln=un>.2,T.visible=ln,D.visible=ln,w.uniforms.uStorm.value=un,w.uniforms.uFlash.value=dn,ne.uniforms.uStorm.value=un,ne.uniforms.uFlash.value=dn,ln){let e=-p*5.2,t=p*2.4;for(let n=0;n<ut;n++){let r=E[n*5+0],i=E[n*5+1],a=E[n*5+2],o=E[n*5+3],s=E[n*5+4],l=((a-p*o)%21.5+21.5)%21.5+.5,d=h+((r+e+32)%64+64)%64-32,f=g+((i+t+32)%64+64)%64-32;u.set(d,l,f),m.setFromAxisAngle(b,s).multiply(x),_.set(1,.85+un*.45,1),c.compose(u,m,_),T.setMatrixAt(n,c)}T.instanceMatrix.needsUpdate=!0;for(let e=0;e<dt;e++){let t=O[e*4+0],n=O[e*4+1],r=O[e*4+2],i=.25+(p*O[e*4+3]+r)%1*1.45;u.set(h+t,.35,g+n),m.identity(),_.set(i,1,i),c.compose(u,m,_),D.setMatrixAt(e,c)}D.instanceMatrix.needsUpdate=!0}let v=un>=.72?Math.max(0,Math.sin(p*2.1)*Math.sin(p*7.3)-.82)*3.8:0,y=Math.max(dn,v);for(let e=0;e<ft;e++){let t=k[e],n=dn>.08?e%2==Math.floor(p*4)%2?1:.55:+(e===Math.floor(p*.9)%ft),r=Math.min(1,y*n);if(t.mesh.visible=r>.06,t.mesh.visible){let e=t.angleOffset+Math.floor(p*.5)*.42;t.mesh.position.set(h+Math.cos(e)*t.radius,.35,g-Math.sin(e)*t.radius),t.mesh.rotation.y=e+Math.PI*.5,t.mat.uniforms.uAlpha.value=r}}t.emissiveTint===`amber_channel`?ue.setHex(0xffd24c):t.emissiveTint===`violet_coils`?ue.setHex(0xc66eff):t.emissiveTint===`coral_attack`?ue.setHex(0xff6a5e):ue.setHex(3732735),ce.visible=!0,ce.position.set(t.bossX,.36,t.bossZ),ce.rotation.y=t.bossHeading,R.uniforms.uTime.value=p,R.uniforms.uCharged.value=t.isBroken?.38:1,R.uniforms.uTint.value.copy(ue),z.visible=!0,z.position.set(t.bossX,0,t.bossZ),z.rotation.y=t.bossHeading;let S=t.isBroken?.16:.96;for(let e=0;e<yt;e++){let n=le[e],r=.5+.5*Math.sin(p*n.pulseRate+n.phaseOffset),i=t.isBroken?.45+.55*r:.52+.48*r;n.mat.uniforms.uTime.value=p,n.mat.uniforms.uAlpha.value=S*i,n.mat.uniforms.uOuterColor.value.copy(ue)}let C=t.coilCage;if(lt=C.active,Mt=C.active?C.currentRadius:0,nn=C.active,de.visible=C.active,C.active){de.position.set(C.centerX,0,C.centerZ),de.rotation.y=C.gateAngleRad;let e=C.stage===`windup`?.22+.78*Math.min(1,C.progress):1,t=C.stage===`windup`?.58+.4*Math.min(1,C.progress):.98;V.uniforms.uTime.value=p,V.uniforms.uRadius.value=C.currentRadius,V.uniforms.uHeightScale.value=e,V.uniforms.uAlpha.value=t,V.uniforms.uTighten.value=C.tightenProgress,he.uniforms.uTime.value=p,he.uniforms.uRadius.value=C.currentRadius,he.uniforms.uHeightScale.value=e,he.uniforms.uAlpha.value=t;let n=C.gateSpanRad*.5,r=Math.cos(n)*C.currentRadius,i=Math.sin(n)*C.currentRadius,a=Math.sin(p*4.4)*.14;W.group.position.set(r,0,-i),W.group.rotation.y=n+Math.PI*.5,W.group.scale.set(1,e,1),W.finial.position.y=.34+2.55+a,W.finial.rotation.y=p*1.8,_e.group.position.set(r,0,i),_e.group.rotation.y=-n-Math.PI*.5,_e.group.scale.set(1,e,1),_e.finial.position.y=.34+2.55-a,_e.finial.rotation.y=-p*1.8;let o=Math.max(8.5,C.currentRadius*Math.sin(n)*1.95);ye.position.set(C.currentRadius+.4,.39,0),ye.scale.set(1,1,o/12.6),ve.uniforms.uTime.value=p,ve.uniforms.uAlpha.value=t*.92;let s=Math.max(4,C.currentRadius-1.1);K.scale.set(s,1,s),xe.uniforms.uTime.value=p,xe.uniforms.uOrbitDir.value=C.orbitDir,xe.uniforms.uAlpha.value=C.stage===`windup`?.45:.9}if(C.active&&C.collapseSnapTriggered&&!hn?(hn=!0,gn=.72,_n.set(C.centerX,0,C.centerZ)):C.active||(hn=!1),gn>0){gn=Math.max(0,gn-l);let e=1-gn/.72,t=Math.max(0,1-e);q.visible=!0,q.position.copy(_n);let n=4.2+e*13.5;Ce.scale.set(n,1,n),J.uniforms.uTime.value=p,J.uniforms.uProgress.value=e,J.uniforms.uAlpha.value=t*.94;for(let n=0;n<vt;n++){let r=Y[n];r.mesh.rotation.y=r.baseYaw+e*.8;let i=.75+e*.85;r.mesh.scale.set(i,1+e*.35,i),r.mat.uniforms.uTime.value=p,r.mat.uniforms.uAlpha.value=t*.95}}else q.visible=!1;let te=t.spiralBarrage,A=t.ringPulse,j=te.active&&(te.stage===`windup`||te.stage===`active`),M=A.active&&(A.stage===`windup`||A.stage===`active`);Ee.visible=j||M,Ee.visible&&(Ee.position.set(t.bossX,.38,t.bossZ),Te.uniforms.uTime.value=p,Te.uniforms.uSpin.value=j?te.baseAngleRad+te.spinAngleRad:p*2.1,Te.uniforms.uArms.value=j?te.armCount:5,Te.uniforms.uMode.value=+!!M,Te.uniforms.uAlpha.value=.92),Pe.uniforms.uTime.value=p,X.uniforms.uTime.value=p,Fe.uniforms.uTime.value=p;let re=Math.min(pt,t.orbs.length);rn=re,an=0,on=0;for(let e=0;e<pt;e++){let n=We[e];if(e>=re){n.group.visible=!1;continue}let r=t.orbs[e];n.group.visible=!0,n.group.position.set(r.x,0,r.z),n.group.rotation.y=r.heading;let i=Math.min(1,.35+r.ageSec*5.5),a=r.lifeProgress>.9?Math.max(.25,1-(r.lifeProgress-.9)*7.5):1,o=r.radius/1.35*i*a;if(n.bodyGroup.scale.setScalar(o),n.bodyGroup.position.y=1.68+Math.sin(p*7.5+r.id*1.3)*.16,n.footprint.scale.setScalar(o),n.eqRing.rotation.set(.55+Math.sin(p*4.2+r.id)*.35,p*5.6*(r.spinDir===-1?-1:1)+r.id,.35),r.source===`ring_pulse`)on+=1,n.core.material=Ne,n.shell.material=Fe,n.eqRing.material=Le,n.tail.material=Be,n.footprint.material=Ue;else{an+=1,n.core.material=Me;let e=r.spinDir<0;n.shell.material=e?X:Pe,n.eqRing.material=e?Z:Ie,n.tail.material=e?ze:Re,n.footprint.material=e?He:Ve}}let N=Math.min(mt,t.waveCurtains.length);sn=N;for(let e=0;e<mt;e++){let n=Je[e];if(e>=N){n.group.visible=!1;continue}let r=t.waveCurtains[e];n.group.visible=!0,n.group.position.set(r.x,0,r.z),n.group.rotation.y=r.axisAngleRad;let i=r.width*.5,a=r.gapWidth*.5,o=Math.min(r.gapCenters[0],r.gapCenters[1]),s=Math.max(r.gapCenters[0],r.gapCenters[1]),c=[[-i,o-a],[o+a,s-a],[s+a,i]],l=r.stage===`preview`,u=!l&&r.sweepProgress>.88?Math.max(0,1-(r.sweepProgress-.88)/.12):1,d=l?.18+.34*r.previewProgress:1,f=(l?.58+.25*r.previewProgress:.97)*u;n.previewMat.uniforms.uTime.value=p,n.previewMat.uniforms.uAlpha.value=l?.9:0,n.gapChannelMat.uniforms.uTime.value=p,n.gapChannelMat.uniforms.uAlpha.value=(l?.82:.84)*u;for(let e=0;e<3;e++){let[t,r]=c[e],i=r-t,a=n.segMeshes[e],o=n.previewBars[e];if(i<=.6){a.visible=!1,o.visible=!1;continue}let s=(t+r)*.5;a.visible=!0,a.position.set(0,0,s),a.scale.set(1,d,i),n.segMats[e].uniforms.uTime.value=p,n.segMats[e].uniforms.uSegLength.value=i,n.segMats[e].uniforms.uAlpha.value=f,n.segMats[e].uniforms.uPreview.value=+!!l,o.visible=l,l&&(o.position.set(0,.4,s),o.scale.set(1,1,i))}let m=[o-a,o+a,s-a,s+a],h=[Math.PI*.15,-Math.PI*.15,Math.PI*.15,-Math.PI*.15];for(let e=0;e<4;e++){let t=m[e],a=n.gapEndcaps[e];a.group.visible=Math.abs(t)<=i+.5&&u>.08,a.group.position.set(.2,0,t),a.group.rotation.y=h[e];let o=l?.58+.34*r.previewProgress:u;a.group.scale.set(o,o*d,o),a.finial.position.y=2.52+Math.sin(p*4.8+e*1.4)*.12,a.finial.rotation.y=p*(e%2==0?1.9:-1.9)}let g=[o,s];for(let e=0;e<2;e++){let t=n.gapChannels[e];t.visible=u>.08,t.position.set(0,.37,g[e]),t.scale.set(1,1,r.gapWidth*1.08/10.6)}}let P=Math.min(ht,t.shockRings.length);cn=P;for(let e=0;e<ht;e++){let n=Xe[e];if(e>=P){n.group.visible=!1;continue}let r=t.shockRings[e];n.group.visible=!0,n.group.position.set(r.originX,0,r.originZ);let i=Math.min(1,(r.currentRadius-r.startRadius+1.5)/3.5),a=r.expandProgress>.84?Math.max(0,1-(r.expandProgress-.84)/.16):1,o=i*a*.96;n.ringMat.uniforms.uTime.value=p,n.ringMat.uniforms.uRadius.value=r.currentRadius,n.ringMat.uniforms.uGap0.value=r.gapAnglesRad[0],n.ringMat.uniforms.uGap1.value=r.gapAnglesRad[1],n.ringMat.uniforms.uGapHalf.value=r.gapSpanRad*.5,n.ringMat.uniforms.uAlpha.value=o;let s=r.gapSpanRad*.5,c=[r.gapAnglesRad[0]-s,r.gapAnglesRad[0]+s,r.gapAnglesRad[1]-s,r.gapAnglesRad[1]+s];for(let e=0;e<4;e++){let t=c[e],i=n.gapEndcaps[e];i.group.visible=o>.1,i.group.position.set(Math.cos(t)*r.currentRadius,0,-Math.sin(t)*r.currentRadius),i.group.rotation.y=t+(e%2==0?-Math.PI*.35:Math.PI*.35),i.group.scale.setScalar(.86*Math.min(1,a+.15)),i.finial.position.y=.34+1.88+Math.sin(p*5.2+e)*.1,i.finial.rotation.y=p*2.1}}if(t.shockOverloadPulseSeq>fn?(fn=t.shockOverloadPulseSeq,pn=1.05,t.shockOverloadPos?mn.set(t.shockOverloadPos.x,1.35,t.shockOverloadPos.z):mn.set(t.bossX-4.5,1.35,t.bossZ+2)):pn>0&&(pn=Math.max(0,pn-l)),Ze.visible=pn>0,pn>0){let e=1-pn/1.05,r=Math.max(0,1-e),i=n?.dorsalCrest??n?.head??null;d.set(i?i.x:t.bossX,i?Math.max(2,i.y):3.2,i?i.z:t.bossZ),f.subVectors(d,mn);let a=Math.max(.8,f.length());f.divideScalar(a),m.setFromUnitVectors(ee,f),et.position.copy(mn),et.quaternion.copy(m),et.scale.set(a,1+r*.45,1),tt.position.copy(mn),tt.quaternion.copy(m),tt.rotateX(Math.PI*.5),tt.scale.set(a,1+r*.45,1),$e.uniforms.uTime.value=p,$e.uniforms.uAlpha.value=Math.min(1,r*1.65);let o=5.2+e*14.5;nt.position.set(t.bossX,.43,t.bossZ),nt.scale.set(o,1,o),Q.uniforms.uTime.value=p,Q.uniforms.uProgress.value=e,Q.uniforms.uAlpha.value=Math.min(1,r*1.35);let s=Math.min(1,r*1.45);for(let n=0;n<gt;n++){let i=rt[n];i.mesh.position.set(t.bossX,.1,t.bossZ),i.mesh.rotation.y=i.baseYaw+e*.55+Math.sin(p*14+n)*.08;let a=.68+e*.65;i.mesh.scale.set(a,i.heightScale*(.85+r*.35),a),i.mat.uniforms.uTime.value=p,i.mat.uniforms.uAlpha.value=s}at.opacity=r*.96,ot.opacity=r*.94;for(let n=0;n<_t;n++){let r=st[n],i=1.4+r.radialVel*e,a=Math.max(.45,r.startY+r.upVel*e-6.8*e*e);r.mesh.position.set(t.bossX+Math.cos(r.angle)*i,a,t.bossZ-Math.sin(r.angle)*i),r.mesh.rotation.set(p*r.spinRate,p*r.spinRate*.7,r.angle);let o=Math.max(.05,1.15-e*.92);r.mesh.scale.set(o*.68,o*1.65,o*.68)}}}function yn(){return{activeAttack:ct,coilCageVisible:lt,coilCageRadius:Number(Mt.toFixed(2)),coilCageGateVisible:nn,activeOrbCount:rn,spiralOrbCount:an,ringOrbCount:on,activeWaveCurtainCount:sn,activeShockRingCount:cn,rainVisible:ln,stormIntensity:Number(un.toFixed(3)),stormLightningFlash:Number(dn.toFixed(3)),shockOverloadActive:pn>0}}function bn(){e.visible=!1,T.dispose(),D.dispose();for(let e=0;e<t.length;e++)t[e].dispose();for(let e=0;e<n.length;e++)n[e].dispose();t.length=0,n.length=0}return{root:e,update:vn,getStats:yn,dispose:bn}}var rn={explosive_keg:new URL(new URL(`arena_explosive_keg-CSO6X_9H.glb`,import.meta.url).href,``+import.meta.url).href,repair_crate:new URL(new URL(`arena_repair_crate-CmdnSepe.glb`,import.meta.url).href,``+import.meta.url).href,shock_node:new URL(new URL(`arena_shock_node-BN9NxB4g.glb`,import.meta.url).href,``+import.meta.url).href,current_buoys:new URL(new URL(`arena_current_buoys-CC35USUt.glb`,import.meta.url).href,``+import.meta.url).href,cover_coral_pillar:new URL(new URL(`arena_cover_coral_pillar-CFYHcNVx.glb`,import.meta.url).href,``+import.meta.url).href,cover_sunken_reef:new URL(new URL(`arena_cover_sunken_reef-D1y0Hk49.glb`,import.meta.url).href,``+import.meta.url).href,cover_shipwreck:new URL(new URL(`arena_cover_shipwreck-CVlSQNL0.glb`,import.meta.url).href,``+import.meta.url).href,cover_basalt_pillar:new URL(new URL(`arena_cover_basalt_pillar-HnUh62MI.glb`,import.meta.url).href,``+import.meta.url).href},an={reef:`cover_coral_pillar`,ocean:`cover_sunken_reef`,fog:`cover_shipwreck`,strange:`cover_coral_pillar`,rift:`cover_basalt_pillar`},on={explosive_keg:1.08,repair_crate:1.32,shock_node:1.28,current_buoys:2.65,cover_coral_pillar:3.45,cover_sunken_reef:3.85,cover_shipwreck:4.25,cover_basalt_pillar:3.9},sn={reef:0xff8c2b,ocean:0xff8c2b,fog:4784056,strange:6484735,rift:0xffb636},cn={cover_rock:0xdff8ff,explosive_keg:0xff6b4a,repair_buoy:5439416,current_boost:5436138,shock_node:7792895};function ln(e,t){switch(e){case`explosive_keg`:return`explosive_keg`;case`repair_buoy`:return`repair_crate`;case`shock_node`:return`shock_node`;case`current_boost`:return`current_buoys`;case`cover_rock`:return an[t]}}function un(e,n){let r=[],i=new Set;return e.traverse(e=>{if(!(e instanceof A))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let a=n[e];if(a&&!i.has(a)&&(i.add(a),a instanceof t)){a.metalness>.28&&(a.metalness=.28);let e=a.emissive.r+a.emissive.g+a.emissive.b;(a.name.includes(`Emissive`)||a.name.includes(`Glow`)||e>.05)&&r.push(a)}}}),P(e),F(e),e.name=`boss-arena-proto-${n}`,{scene:e,emissiveMats:r}}function dn(n,r,a,o,s=10){let l=new e(.65,10,8),u=new t({color:6130585,roughness:.72,metalness:.08,transparent:!0,opacity:.45});function d(){return new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColor:{value:new v(5439416)},uOpacity:{value:.36}},vertexShader:`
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
      `})}let f=new Map,p=new Map,m=new Set,h=[],g=new v,_=!1,y=[];for(let e=0;e<s;e++){let t=new i;t.name=`region-arena-prop-${e}`,t.visible=!1;let r=new i;r.name=`region-arena-model-pivot-${e}`;let s=d(),c=new A(o,s);c.rotation.x=-Math.PI/2,c.position.y=.34,c.renderOrder=5;let f=new A(o,a);f.rotation.x=-Math.PI/2,f.position.y=.36,f.scale.set(12,6.2,1),f.renderOrder=6,f.visible=!1;let p=new A(l,u);p.position.y=.55,p.visible=!1,t.add(r,c,f,p),P(t),n.add(t),y.push({root:t,modelPivot:r,ringMesh:c,ringMat:s,currentMesh:f,fallbackMesh:p,mountedKey:null,mountedNode:null})}function b(e){if(_||m.has(e))return;m.add(e);let t=rn[e];r.load(t).then(t=>{if(_||!t)return;let n=un(t,e);f.set(e,n.scene),p.set(e,n.emissiveMats),h.includes(e)||h.push(e)})}function ee(e,t){if(e.mountedKey===t&&e.mountedNode)return!0;let n=f.get(t);if(!n)return e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null),!1;e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null);let r=new i;r.name=`arena-glb-holder-${t}`;let a=n.clone(!0);return P(a),r.add(a),e.modelPivot.add(r),ie(r,!0),e.mountedKey=t,e.mountedNode=r,!0}function x(e,t,n){let r=n?1:.88+.16*Math.sin(t*3.8),i=p.get(`explosive_keg`);if(i&&i.length>0){g.setHex(sn[e]);let r=n?1:.84+.28*Math.sin(t*7.5);for(let e=0;e<i.length;e++)i[e].name.includes(`Fuse`)&&(i[e].emissive.copy(g),i[e].emissiveIntensity=1.15*r)}let a=p.get(`repair_crate`);if(a)for(let e=0;e<a.length;e++)a[e].emissiveIntensity=.95*r;let o=p.get(`shock_node`);if(o){let e=n?1:.82+.3*Math.sin(t*5.6);for(let t=0;t<o.length;t++)o[t].emissiveIntensity=1.05*e}let s=p.get(`cover_basalt_pillar`);if(s){let e=n?1:.88+.18*Math.sin(t*2.2);for(let t=0;t<s.length;t++)s[t].emissiveIntensity=1.15*e}}function S(e,t,n,r){x(e,n,r);let i=0;for(let a=0;a<y.length;a++){let o=y[a],s=a<t.length?t[a]:null;if(!s||!s.active){o.root.visible=!1;continue}i+=1;let c=s.spec,l=ln(c.kind,e);b(l),o.root.visible=!0,o.root.position.set(c.x,0,c.z);let u=ee(o,l);o.modelPivot.visible=u,o.fallbackMesh.visible=!u&&c.kind!==`current_boost`;let d=c.kind===`current_boost`,f=c.kind===`cover_rock`;o.currentMesh.visible=d,o.ringMesh.visible=!d&&!f,o.ringMat.uniforms.uTime.value=r?0:n;let p=r?0:Math.sin(n*2.1+a*1.37)*.12;if(c.kind===`cover_rock`){let e=on[l],t=Math.max(.88,c.radius/e);o.modelPivot.position.set(0,0,0);let n=l===`cover_sunken_reef`?-.46+a%2*.24:l===`cover_shipwreck`?-.32+a%2*.56:-.35+a*1.08;o.modelPivot.rotation.set(0,n,0),o.modelPivot.scale.setScalar(t)}else if(c.kind===`explosive_keg`){o.modelPivot.position.set(0,p,0);let t=r?0:Math.sin(n*1.6+a)*.045,i=r?0:Math.cos(n*1.9+a*.7)*.045;o.modelPivot.rotation.set(t,r?-.45:n*.38+a*1.2,i),o.modelPivot.scale.setScalar(1.55),o.ringMat.uniforms.uColor.value.setHex(e===`fog`?5046206:cn.explosive_keg),o.ringMat.uniforms.uOpacity.value=.42;let s=c.radius*2.35;o.ringMesh.scale.set(s,s,1)}else if(c.kind===`repair_buoy`){o.modelPivot.position.set(0,p*1.05,0);let e=r?0:Math.sin(n*1.5+a*1.1)*.038,t=r?0:Math.cos(n*1.7+a*.9)*.038;o.modelPivot.rotation.set(e,r?-.52:n*.3+a*1.4,t),o.modelPivot.scale.setScalar(1.38),o.ringMat.uniforms.uColor.value.setHex(cn.repair_buoy),o.ringMat.uniforms.uOpacity.value=.42;let i=c.radius*1.95;o.ringMesh.scale.set(i,i,1)}else if(c.kind===`shock_node`){o.modelPivot.position.set(0,p*1.1,0);let e=1.52*(r?1:1+Math.sin(n*3.8+a)*.035);o.modelPivot.rotation.set(0,r?-.4:n*.22+a*.9,0),o.modelPivot.scale.setScalar(e),o.ringMat.uniforms.uColor.value.setHex(cn.shock_node),o.ringMat.uniforms.uOpacity.value=.42;let t=c.radius*2.15;o.ringMesh.scale.set(t,t,1)}else if(c.kind===`current_boost`){let e=c.heading??0;o.currentMesh.rotation.z=e,o.modelPivot.position.set(0,p*.65,0),o.modelPivot.rotation.set(0,e,0),o.modelPivot.scale.setScalar(1.38)}}return i}function C(){for(let e=0;e<y.length;e++)y[e].root.visible=!1}function w(){return h}function T(){_=!0,l.dispose(),u.dispose();for(let e=0;e<y.length;e++)y[e].ringMat.dispose();f.clear(),p.clear()}return{sync:S,hideAll:C,getLoadedAssetKeys:w,dispose:T}}var fn=.05,pn=.075,mn={captain_barnacle:[`Attach_CoralRam`],coral_matriarch:[`Attach_MatriarchCrown`],admiral_vane:[`Attach_PhantomLantern`],voltaic_leviathan:[],dread_empress_morgana:[`Attach_TurretPort`,`Attach_TurretStarboard`],charybdis_prime:[`Attach_AbyssCore`]},hn=new URL(new URL(`bounty_boss_attachments-BhW4mrzQ.glb`,import.meta.url).href,``+import.meta.url).href,gn=new URL(new URL(`bounty_arena_buoy-BoQjgjK5.glb`,import.meta.url).href,``+import.meta.url).href,_n=new URL(new URL(`bounty_arena_wrecks-BlkZjyWw.glb`,import.meta.url).href,``+import.meta.url).href;function vn(e){return e||hn}var yn=.28,bn=I(e=>{if(!e)return Promise.resolve(null);let n=oe({priority:`high`});return new Promise(r=>{n.load(e,e=>{let n=e.scene;P(n),n.traverse(e=>{if(!(e instanceof A))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>yn&&(r.metalness=yn,r.roughness=Math.max(.45,r.roughness))}}),F(n),r(n)},void 0,()=>r(null))})});function xn(e,t){let n=e.getObjectByName(t);if(n)return n;let r=t.toLowerCase(),i=null;return e.traverse(e=>{!i&&e.name&&e.name.toLowerCase()===r&&(i=e)}),i}function Sn(e){return e.trim().toLowerCase().replace(/[^a-z0-9]/g,``)}function Cn(e,t){if(!t||t.length===0)return!1;let n=Sn(e),r=Sn(e.replace(/^Attach_/,``));for(let e=0;e<t.length;e++){let i=Sn(t[e]);if(i&&(i===n||i===r||n.includes(i)||i.includes(r)))return!0}return!1}function wn(e,n={}){return new t({color:e,roughness:n.roughness??.62,metalness:Math.min(yn,n.metalness??.18),emissive:n.emissiveHex??0,emissiveIntensity:n.emissiveIntensity??0})}function Tn(e){switch(e){case`Attach_CoralRam`:return{x:3.15,y:.72,z:0,scale:1.25};case`Attach_MatriarchCrown`:return{x:0,y:2.75,z:0,scale:1.35};case`Attach_PhantomLantern`:return{x:-2.55,y:2.65,z:0,scale:1.25};case`Attach_VoltaicFins`:return{x:-.35,y:1.95,z:0,scale:1.3};case`Attach_TurretPort`:return{x:.4,y:1.65,z:-1.55,scale:1.15};case`Attach_TurretStarboard`:return{x:.4,y:1.65,z:1.55,scale:1.15};case`Attach_AbyssCore`:return{x:1.35,y:1.65,z:0,scale:1.3}}}function En(e){let t=new i;t.name=e;let r=wn(0xe86b5e,{roughness:.64,metalness:.06}),a=wn(0xefc048,{roughness:.38,metalness:.26,emissiveHex:7030536,emissiveIntensity:.35}),o=wn(4977919,{roughness:.25,metalness:.1,emissiveHex:2549247,emissiveIntensity:1.45}),c=wn(4410715,{roughness:.5,metalness:.28});if(e===`Attach_CoralRam`){let e=new A(new j(.85,1.75,6),r);e.rotation.z=-Math.PI/2,e.position.set(.45,0,0);let n=new A(new w(.45,.55,1.45),c);n.position.set(-.25,.08,0),t.add(e,n)}else if(e===`Attach_MatriarchCrown`){let e=new A(new y(1.15,.16,8,16),a);e.rotation.x=Math.PI/2;for(let e=0;e<4;e++){let n=e*Math.PI/2,i=new A(new j(.22,.85,5),r);i.position.set(Math.cos(n)*1.12,.42,Math.sin(n)*1.12),t.add(i)}t.add(e)}else if(e===`Attach_PhantomLantern`){let e=new A(new n(.11,.14,1.8,8),c);e.position.set(0,-.4,0);let r=new A(new u(.48,0),o);r.position.set(0,.65,0);let i=new A(new y(.54,.06,8,14),a);i.position.set(0,.65,0),t.add(e,r,i)}else if(e===`Attach_VoltaicFins`)for(let e=0;e<3;e++){let n=new A(new j(.32,1.35-e*.18,4),o);n.rotation.z=.35,n.position.set(.85-e*.95,.25-e*.08,0),t.add(n)}else if(e===`Attach_TurretPort`||e===`Attach_TurretStarboard`){let r=e===`Attach_TurretStarboard`?1:-1,i=new A(new n(.46,.56,.52,10),c),o=new A(new n(.14,.18,1.15,8),a);o.rotation.x=Math.PI/2*r,o.position.set(0,.14,r*.52),t.add(i,o)}else{let e=new A(new s(.82,1),o),n=new A(new y(1.18,.18,8,14),c);n.rotation.y=Math.PI/2,t.add(e,n)}return P(t),t}var Dn=[`Attach_CoralRam`,`Attach_MatriarchCrown`,`Attach_PhantomLantern`,`Attach_VoltaicFins`,`Attach_TurretPort`,`Attach_TurretStarboard`,`Attach_AbyssCore`];function On(e,t={}){let n=new i;n.name=`bounty-boss-attachments-root`,typeof t.scale==`number`&&Number.isFinite(t.scale)&&t.scale>0&&n.scale.setScalar(t.scale),e.add(n);let r=new Map,a=new Map;for(let e=0;e<Dn.length;e++){let t=Dn[e],o=new i;o.name=`boss-slot-${t}`,o.visible=!1;let s=Tn(t);o.position.set(s.x,s.y,s.z),o.scale.setScalar(s.scale);let c=En(t);c.userData.__proceduralFallback=!0,o.add(c),n.add(o),r.set(t,o),a.set(t,!1)}let o=!1,s=!1,c=!1,l=null,u=[];function d(){if(o||c)return;let e=vn(t.glbUrl);e&&(o=!0,bn.load(e).then(e=>{if(!e||c)return;let t=!1;for(let n=0;n<Dn.length;n++){let i=Dn[n],a=r.get(i);if(!a)continue;let o=xn(e,i);if(!o)continue;for(let e=a.children.length-1;e>=0;e--){let t=a.children[e];t.userData?.__proceduralFallback&&ae(t,!0)}let s=o.clone(!0);s.position.set(0,0,0),P(s),a.add(s),t=!0}t&&(s=!0,ie(n,!0))}))}function f(e,t){u.length=0;let n=l!==e;l=e;let i=mn[e]??[];for(let e=0;e<Dn.length;e++){let o=Dn[e],s=r.get(o);if(!s)continue;let c=i.includes(o),l=c&&Cn(o,t),d=c&&!l,f=a.get(o)??!1;!n&&f&&!d&&l&&u.push(o),s.visible=d,a.set(o,d)}return u}return{root:n,ensureLoaded:d,sync:f,isGlbLoaded:()=>s,dispose(){c=!0,ae(n,!0)}}}function kn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uColorKind:{value:0},uShape:{value:0},uStyleKind:{value:0},uProgress:{value:0},uConeHalfAngle:{value:Math.PI/6},uWorldRadius:{value:24},uWorldLength:{value:28},uWorldWidth:{value:4.2},uIntensity:{value:1}},vertexShader:`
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
    `})}function An(){return new c({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `})}function jn(e,t,n){return new c({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new v(e)},uColorMid:{value:new v(t)},uColorEdge:{value:new v(n)}},vertexShader:`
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
    `})}function Mn(){return new c({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `})}function Nn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function Pn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function Fn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uTurnSign:{value:1}},vertexShader:`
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
    `})}function In(e,t){return new c({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uLife:{value:0},uColorA:{value:new v(e)},uColorB:{value:new v(t)}},vertexShader:`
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
    `})}var Ln=`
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
`;function Rn(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uTrailLength:{value:12},uIntensity:{value:1}},vertexShader:`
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
      ${Ln}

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
    `})}function zn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${Ln}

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
    `})}function Bn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${Ln}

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
    `})}function Vn(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uPathLength:{value:18},uProgress:{value:.5}},vertexShader:`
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
      ${Ln}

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
    `})}function Hn(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uProgress:{value:.5}},vertexShader:`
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
      ${Ln}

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
    `})}function Un(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${Ln}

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
    `})}function Wn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${Ln}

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
    `})}function Gn(){let e=new Float32Array(624),t=new Float32Array(416),n=new Float32Array(208),r=new Float32Array(208),i=[],a=0;for(let o=0;o<26;o++){let s=(o+.5)/26,c=Math.sin(o*12.9898+1.23)*43758.5453,l=c-Math.floor(c),u=Math.sin(o*78.233+4.56)*24634.6345,d=u-Math.floor(u),f=Math.sin(o*37.719+9.12)*19384.2341,p=f-Math.floor(f),m=(s-.5)*23.1+(l-.5)*.36,h=Math.sin(s*11+.6)*.42+(d-.5)*.68,g=2.65+d*1.15,_=.86+.24*Math.sin(s*Math.PI),v=(1.65+p*1.25)*_;for(let c=0;c<2;c++){let u=c===0?(l-.5)*.55:c*1.02+(d-.5)*.65,f=(c===0?1:-1)*(.28+d*.16),p=Math.cos(u),_=Math.sin(u),y=g*(c===0?.54:.46),b=v*(c===0?1:.86),ee=o*2.91+c*13.17+l*4.7,x=-y,S=y,C=Math.sin(f)*b,w=Math.cos(f)*b,T=a*4;e[(T+0)*3+0]=m+x*p,e[(T+0)*3+1]=.04,e[(T+0)*3+2]=h+x*_,e[(T+1)*3+0]=m+S*p,e[(T+1)*3+1]=.04,e[(T+1)*3+2]=h+S*_,e[(T+2)*3+0]=m+x*p-C*_,e[(T+2)*3+1]=.04+w,e[(T+2)*3+2]=h+x*_+C*p,e[(T+3)*3+0]=m+S*p-C*_,e[(T+3)*3+1]=.04+w,e[(T+3)*3+2]=h+S*_+C*p,t[(T+0)*2+0]=0,t[(T+0)*2+1]=0,t[(T+1)*2+0]=1,t[(T+1)*2+1]=0,t[(T+2)*2+0]=0,t[(T+2)*2+1]=1,t[(T+3)*2+0]=1,t[(T+3)*2+1]=1;for(let e=0;e<4;e++)n[T+e]=ee,r[T+e]=s;i.push(T,T+1,T+2,T+1,T+3,T+2),a+=1}}let o=new x;return o.setAttribute(`position`,new D(e,3)),o.setAttribute(`uv`,new D(t,2)),o.setAttribute(`aSeed`,new D(n,1)),o.setAttribute(`aAlong`,new D(r,1)),o.setIndex(i),o}function Kn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Ln}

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
    `})}function qn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Ln}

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
    `})}function Jn(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldRadius:{value:8.5},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${Ln}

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
    `})}function Yn(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      varying vec2 vUv;
      ${Ln}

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
    `})}function Xn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:.6},uSeed:{value:0}},vertexShader:`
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
      ${Ln}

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
    `})}function Zn(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${Ln}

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
    `})}function Qn(){return new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Ln}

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
    `})}function $n(r={}){let a=new i;a.name=`sea-combat-3d-root`,a.visible=!1;let d=!1,m=!1,_=new h(2,2),b=new h(1,1),C=new e(.45,12,10),T=new n(.055,.055,1,6),E=new f(.58,1,28),ne=new S(1,24),k=new s(.28,0),re=new j(1.65,9,16,1,!0),N=new n(.42,.62,1.35,12),ie=new e(.44,12,10),oe=new M,F=new M,I=new M,L=new M(0,1,0),se=new l,R=new o,ce=new v,z=new t({color:0xffffff,roughness:.44,metalness:.08,emissive:3892856,emissiveIntensity:.35,transparent:!0,opacity:.9}),B=new g(k,z,64);B.name=`sea-combat-particle-pool`,B.castShadow=!1,B.receiveShadow=!1,B.frustumCulled=!1,B.renderOrder=6,a.add(B);let le=Array.from({length:64},()=>({active:!1,age:0,duration:.6,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13,baseScale:1,rotY:0,rotX:0,rotSpeed:3})),ue=0,de=0,fe=424242;function V(){return fe=fe*1664525+0x3c6ef35f>>>0,fe/0xffffffff}function pe(e){R.position.set(0,-100,0),R.rotation.set(0,0,0),R.scale.set(0,0,0),R.updateMatrix(),B.setMatrixAt(e,R.matrix)}ce.setHex(0xffffff);for(let e=0;e<64;e++)pe(e),B.setColorAt(e,ce);B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0);function H(e,t,n,r,i,a,o,s,c,l=.65){for(let u=0;u<r;u++){let d=-1;for(let e=0;e<64;e++){let t=(ue+e)%64;if(!le[t].active){d=t;break}}d<0&&(d=ue),ue=(d+1)%64;let f=u/Math.max(1,r)*Math.PI*2+V()*.75,p=o*(.45+V()*.85),m=le[d];m.active=!0,m.age=0,m.duration=l*(.78+V()*.42),m.x=e+Math.cos(f)*.35,m.y=t,m.z=n+Math.sin(f)*.35,m.vx=Math.cos(f)*p,m.vy=s*(.65+V()*.65),m.vz=Math.sin(f)*p,m.gravity=13.2,m.baseScale=c*(.68+V()*.64),m.rotY=V()*Math.PI*2,m.rotX=V()*Math.PI,m.rotSpeed=(V()-.5)*7.5,ce.setHex(V()<.55?i:a),B.setColorAt(d,ce),B.instanceColor&&(B.instanceColor.needsUpdate=!0),R.position.set(m.x,Math.max(.08,m.y),m.z),R.rotation.set(m.rotX,m.rotY,0),R.scale.setScalar(m.baseScale*.85),R.updateMatrix(),B.setMatrixAt(d,R.matrix),B.instanceMatrix.needsUpdate=!0}}function me(e){let t=0,n=!1;for(let r=0;r<64;r++){let i=le[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,pe(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.7*e;let t=i.age/i.duration,a=i.baseScale*(t<.15?.6+t/.15*.4:Math.max(.01,1-(t-.15)/.85));R.position.set(i.x,Math.max(.06,i.y),i.z),R.rotation.set(i.rotX,i.rotY,0),R.scale.setScalar(a),R.updateMatrix(),B.setMatrixAt(r,R.matrix),n=!0}t++}}de=t,n&&(B.instanceMatrix.needsUpdate=!0)}let he=Array.from({length:20},(e,t)=>{let n=kn(),r=new A(_,n);return r.name=`combat-telegraph-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.068,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,a.add(r),{mesh:r,mat:n}}),U=0,ge=new e(.56,14,12),W=new t({color:3028288,roughness:.35,metalness:.26,emissive:6037256,emissiveIntensity:.34}),_e=new e(.42,10,8),G=new p({color:0xff8a2b,transparent:!0,opacity:.52,blending:2,depthWrite:!1}),ve=new j(.58,2.9,12,1,!0),ye=jn(0xfff0a8,0xff7b1c,0xd83208),be=new j(.32,1.95,10,1,!0),xe=jn(0xffffff,0xffe066,0xff6e18),K=new e(.36,9,8),q=new p({color:0xe6eef2,transparent:!0,opacity:.42,depthWrite:!1}),Se=Array.from({length:16},(e,t)=>{let n=new i;n.name=`boss-cannonball-${t}`,n.visible=!1;let r=new A(ge,W);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new A(_e,G);o.position.set(0,.24,0),n.add(o);let s=new A(ve,ye);s.rotation.x=Math.PI,s.position.set(0,-1.48,0),n.add(s);let c=new A(be,xe);c.rotation.x=Math.PI,c.position.set(0,-1,0),n.add(c);let l=new A(K,q);l.position.set(.18,-1.95,.1),l.scale.setScalar(.88),n.add(l);let u=new A(K,q);u.position.set(-.2,-2.55,-.12),u.scale.setScalar(1.06),n.add(u);let d=new A(K,q);return d.position.set(.12,-3.15,.08),d.scale.setScalar(.76),n.add(d),a.add(n),{group:n,moltenCap:o,trailOuter:s,trailInner:c,smokeA:l,smokeB:u,smokeC:d}}),J=0,Ce=new e(.56,12,10),Y=new t({color:2238516,roughness:.42,metalness:.24,emissive:0xff6e18,emissiveIntensity:.62}),we=new t({color:4336914,roughness:.32,metalness:.26,emissive:0xffd244,emissiveIntensity:1.15}),Te=new j(.46,2.3,10,1,!0),Ee=new j(.24,1.45,8,1,!0),De=Array.from({length:9},(e,t)=>{let n=new i;n.name=`player-broadside-ball-${t}`,n.visible=!1;let r=new A(Ce,Y);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new A(Te,ye);o.rotation.x=Math.PI,o.position.set(0,-1.18,0),n.add(o);let s=new A(Ee,xe);s.rotation.x=Math.PI,s.position.set(0,-.78,0),n.add(s);let c=new A(K,q);c.position.set(.12,-1.65,.08),c.scale.setScalar(.66),n.add(c);let l=new A(K,q);return l.position.set(-.14,-2.18,-.08),l.scale.setScalar(.78),n.add(l),a.add(n),{active:!1,age:0,duration:.44,startX:0,startZ:0,targetX:0,targetZ:0,peakY:2.3,isCrit:!1,group:n,core:r,trailOuter:o,trailInner:s,smokeA:c,smokeB:l}}),Oe=0,ke=0;function Ae(e,t,n,r,i,o){ja(),a.visible=!0;let s=De[Oe%9];Oe+=1,s.active=!0,s.age=0,s.duration=Math.max(.32,i),s.startX=e,s.startZ=t,s.targetX=n,s.targetZ=r;let c=Math.hypot(n-e,r-t);s.peakY=Math.max(1.6,Math.min(3.2,c*.14)),s.isCrit=o,s.core.material=o?we:Y,s.group.scale.setScalar(o?1.15:.98),s.group.position.set(e,.98,t);let l=n-e,u=r-t,d=s.peakY*Math.PI*.25;l*l+d*d+u*u>1e-5&&(I.set(l,d,u).normalize(),se.setFromUnitVectors(L,I),s.group.quaternion.copy(se)),s.group.visible=!0}let je=new n(.84,.78,1.82,12),Me=new t({color:9065520,roughness:.66,metalness:.08,emissive:2756612,emissiveIntensity:.14}),Ne=new n(.855,.835,.56,12),Pe=new t({color:0xd93a2e,roughness:.48,metalness:.12,emissive:6033672,emissiveIntensity:.28}),X=new y(.82,.075,6,14),Fe=new t({color:3027513,roughness:.48,metalness:.26}),Ie=new j(.055,.95,5),Z=new p({color:398882,transparent:!0,opacity:.42,depthWrite:!1}),Le=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-thrown-keg-${t}`,n.visible=!1;let r=new A(je,Me);n.add(r);let o=new A(Ne,Pe);n.add(o);let s=new A(X,Fe);s.rotation.x=Math.PI/2,s.position.y=.52,n.add(s);let c=new A(X,Fe);c.rotation.x=Math.PI/2,c.position.y=-.52,n.add(c);let l=new p({color:0xffd848,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),u=new i;u.position.set(0,.98,0);let d=new A(C,l);d.scale.setScalar(.28),u.add(d);for(let e=0;e<6;e++){let t=new A(Ie,l),n=e*Math.PI*2/6,r=.28+e%2*.34;t.position.set(Math.cos(n)*.18,.38,Math.sin(n)*.18),t.rotation.z=-Math.cos(n)*r,t.rotation.x=Math.sin(n)*r,u.add(t)}n.add(u),a.add(n);let f=new A(ne,Z);f.rotation.x=-Math.PI/2,f.position.y=.045,f.visible=!1,f.renderOrder=2,a.add(f);let m=new Float32Array(60),h=new x;h.setAttribute(`position`,new D(m,3));let g=new ee({color:0xffaa44,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),v=new O(h,g);v.name=`boss-keg-arc-${t}`,v.visible=!1,v.frustumCulled=!1,v.renderOrder=5,a.add(v);let y=new p({color:0xeefaff,transparent:!0,opacity:.72,side:2,depthWrite:!1}),b=new A(E,y);b.rotation.x=-Math.PI/2,b.position.y=.066,b.visible=!1,b.renderOrder=4,a.add(b);let S=kn();S.uniforms.uColorKind.value=0,S.uniforms.uShape.value=0,S.uniforms.uStyleKind.value=5;let w=new A(_,S);return w.name=`boss-keg-blast-ring-${t}`,w.rotation.x=-Math.PI/2,w.position.y=.064,w.visible=!1,w.renderOrder=3,a.add(w),{kegGroup:n,sparkCluster:u,sparkMat:l,shadowMesh:f,arcLine:v,arcGeom:h,arcPositions:m,targetRingMesh:b,targetRingMat:y,blastRingMesh:w,blastRingMat:S}}),Re=0,ze=new t({color:0xdca95a,emissive:0xff8c2b,emissiveIntensity:.55,roughness:.52,metalness:.16}),Be=new A(T,ze);Be.name=`boss-harpoon-taut-rope`,Be.visible=!1,Be.renderOrder=6,a.add(Be);let Ve=new t({color:3686733,emissive:0xff5a22,emissiveIntensity:.25,roughness:.38,metalness:.28}),He=new t({color:0xefc04a,emissive:8145416,emissiveIntensity:.32,roughness:.36,metalness:.26}),Ue=new j(.18,.96,4),We=new n(.11,.13,1.85,8),Ge=new j(.32,1.35,5),Ke=new y(.24,.055,6,12),qe=new i;qe.name=`boss-harpoon-hook`,qe.visible=!1,qe.renderOrder=6;let Je=new A(We,Ve);Je.position.y=-.35;let Ye=new A(Ge,Ve);Ye.position.y=.72;let Xe=new A(Ue,Ve);Xe.position.set(-.34,.18,0),Xe.rotation.z=2.48;let Ze=new A(Ue,Ve);Ze.position.set(.34,.18,0),Ze.rotation.z=-2.48;let Qe=new A(Ke,He);Qe.position.set(0,-1.25,0),qe.add(Je,Ye,Xe,Ze,Qe),a.add(qe);let $e=kn();$e.uniforms.uColorKind.value=0,$e.uniforms.uShape.value=1,$e.uniforms.uStyleKind.value=6;let et=new A(_,$e);et.name=`boss-harpoon-pull-lane-center`,et.rotation.x=-Math.PI/2,et.position.y=.07,et.visible=!1,et.renderOrder=4,a.add(et);let tt=An(),Q=new A(_,tt);Q.name=`boss-harpoon-boost-break-aura`,Q.rotation.x=-Math.PI/2,Q.position.y=.078,Q.visible=!1,Q.renderOrder=5,a.add(Q);let nt=new i;nt.name=`matriarch-pearl-eye-star-flare`,nt.visible=!1;let rt=new c({transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `}),it=new A(_,rt);it.scale.set(4.8,4.8,1),it.renderOrder=25;let at=new A(_,rt);at.rotation.y=Math.PI/2,at.scale.set(4.8,4.8,1),at.renderOrder=25;let ot=new A(_,rt);ot.rotation.x=-Math.PI/4,ot.scale.set(4.2,4.2,1),ot.renderOrder=25;let st=new A(C,new p({color:0xffffff,transparent:!0,opacity:.96,blending:2,depthWrite:!1,depthTest:!1}));st.scale.setScalar(.38),st.renderOrder=26,nt.add(it,at,ot,st),nt.renderOrder=25,a.add(nt);let ct=0,lt=In(3864319,0xffe46b),ut=new A(_,lt);ut.name=`boss-harpoon-snap-ring`,ut.rotation.x=-Math.PI/2,ut.position.y=.12,ut.visible=!1,ut.renderOrder=6,a.add(ut);let dt=-1,ft=.42,pt=new n(.4,.46,1.18,12),mt=new j(.46,.74,12),ht=new y(.45,.085,8,16),gt=new w(.08,.56,.44),_t=new j(.52,2.75,12,1,!0),vt=new t({color:4476510,roughness:.36,metalness:.26,emissive:2495554,emissiveIntensity:.22}),yt=new t({color:0xd4a448,roughness:.38,metalness:.26,emissive:6044680,emissiveIntensity:.28}),bt=jn(0xffe6ff,0xd948ff,6427860),xt=new p({color:0xe8dcf8,transparent:!0,opacity:.36,depthWrite:!1}),St=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-mortar-shell-${t}`,n.visible=!1;let r=new A(pt,vt),o=new A(mt,vt);o.rotation.x=Math.PI,o.position.y=-.94;let s=new A(ht,yt);s.rotation.x=Math.PI/2,s.position.y=-.22,n.add(r,o,s);for(let e=0;e<4;e++){let t=new A(gt,vt),r=e*Math.PI/2;t.position.set(Math.sin(r)*.42,.42,Math.cos(r)*.42),t.rotation.y=r,n.add(t)}let c=new A(_t,bt);c.position.y=1.72,n.add(c);let l=new A(K,xt);l.position.set(.16,2.55,-.1),l.scale.setScalar(.85),n.add(l);let u=new A(K,xt);return u.position.set(-.18,3.25,.14),u.scale.setScalar(1.05),n.add(u),a.add(n),{group:n,flame:c,smokeA:l,smokeB:u}}),Ct=new Float32Array(72),wt=new Float32Array(48),Tt=[];for(let e=0;e<12;e++){let t=e/11;if(wt[e*4+0]=t,wt[e*4+1]=0,wt[e*4+2]=t,wt[e*4+3]=1,e<11){let t=e*2,n=t+1,r=t+2,i=t+3;Tt.push(t,n,r,n,i,r)}}let Et=new x;Et.setAttribute(`position`,new D(Ct,3)),Et.setAttribute(`uv`,new D(wt,2)),Et.setIndex(Tt);let Dt=Mn(),Ot=new A(Et,Dt);Ot.name=`detached-head-jet-ribbon`,Ot.visible=!1,Ot.frustumCulled=!1,Ot.renderOrder=5,a.add(Ot);let kt=Nn(),At=new A(_,kt);At.name=`boat-boost-speed-streaks`,At.rotation.x=-Math.PI/2,At.position.y=.34,At.visible=!1,At.renderOrder=14,a.add(At);let jt=Pn(),Mt=new A(_,jt);Mt.name=`boat-dodge-slipstream-halo`,Mt.rotation.x=-Math.PI/2,Mt.position.y=.36,Mt.visible=!1,Mt.renderOrder=15,a.add(Mt);let Nt=In(1632511,0xffffff),Pt=new A(_,Nt);Pt.name=`boat-dodge-burst-ring`,Pt.rotation.x=-Math.PI/2,Pt.position.y=.38,Pt.visible=!1,Pt.renderOrder=16,a.add(Pt);let Ft=-1,It=.54,Lt=0,Rt=0,zt=.85,Bt=!1,Vt=new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),Ht=new A(_,Vt);Ht.name=`player-boat-sink-foam-vortex`,Ht.rotation.x=-Math.PI/2,Ht.position.y=.35,Ht.visible=!1,Ht.renderOrder=15,a.add(Ht);let Ut=new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
    `}),Wt=new A(_,Ut);Wt.name=`player-sink-submerged-shadow`,Wt.rotation.x=-Math.PI/2,Wt.position.y=.335,Wt.visible=!1,Wt.renderOrder=14,a.add(Wt);let Gt=new i;Gt.name=`player-sink-water-geyser`,Gt.visible=!1;let Kt=new e(.42,14,10),qt=new t({color:0xf0fdff,emissive:6021880,emissiveIntensity:.34,roughness:.22,metalness:0,transparent:!0,opacity:.86,depthWrite:!1}),Jt=new t({color:0xffffff,emissive:0xaef6ff,emissiveIntensity:.3,roughness:.3,metalness:0,transparent:!0,opacity:.9,depthWrite:!1}),Yt=new t({color:0xffd15c,emissive:0xff7b24,emissiveIntensity:.85,roughness:.25,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),Xt=[],Zt=[[0,.95,0,.85,2.25,.85,0],[0,2.15,0,.56,1.35,.56,0],[.42,.72,.24,.72,1.55,.72,.28],[-.4,.76,.28,.68,1.5,.68,-.3],[.26,.65,-.38,.64,1.4,.64,.22],[-.28,.62,-.34,.62,1.36,.62,-.24],[.52,1.85,.18,.34,.52,.34,.42],[-.48,1.78,-.15,.32,.48,.32,-.38]];for(let e=0;e<Zt.length;e++){let[t,n,r,i,a,o,s]=Zt[e],c=new A(Kt,e>=6?Jt:qt);c.position.set(t,n,r),c.scale.set(i,a,o),c.rotation.z=s,c.rotation.x=s*.55,c.renderOrder=16,Gt.add(c),Xt.push(c)}let Qt=new i;Qt.name=`player-sink-breach-flash`,Qt.visible=!1;let $t=new A(Kt,Yt);$t.scale.set(1.25,1.25,1.25),$t.renderOrder=18,Qt.add($t);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.3,n=new A(Kt,Yt);n.position.set(Math.cos(t)*.55,.18+Math.sin(t)*.45,Math.sin(t)*.35),n.scale.set(.32,.85,.32),n.rotation.z=-Math.cos(t)*.9,n.renderOrder=18,Qt.add(n)}a.add(Qt),a.add(Gt);let en=new e(.46,12,10),tn=[];for(let e=0;e<8;e++){let n=new t({color:e%2==0?0xf2f7fb:0xc6d4e0,roughness:.92,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),r=new A(en,n);r.name=`player-sink-smoke-puff-${e}`,r.visible=!1,r.renderOrder=17,a.add(r),tn.push({mesh:r,mat:n,phase:e/8,driftX:(e%2==0?1:-1)*(.28+e%3*.16),driftZ:(e%3-1)*.32})}let rn=new t({color:0xc28443,roughness:.78,metalness:.04}),an=new t({color:8145954,roughness:.84,metalness:.04}),on=new t({color:3884111,roughness:.54,metalness:.22}),sn=new i;sn.name=`player-sink-crate`,sn.visible=!1;let cn=new w(.6,.6,.6),ln=new w(.68,.1,.68),un=new w(.11,.66,.11),mn=new A(cn,rn),hn=new A(ln,an);hn.position.y=.28;let vn=new A(ln,an);vn.position.y=-.28,sn.add(mn,hn,vn);for(let e of[-.28,.28])for(let t of[-.28,.28]){let n=new A(un,an);n.position.set(e,0,t),sn.add(n)}a.add(sn);let yn=new i;yn.name=`player-sink-barrel`,yn.visible=!1;let xn=new n(.28,.26,.74,12),Sn=new n(.295,.295,.07,12),Cn=new A(xn,rn),Tn=new A(Sn,on);Tn.position.y=.2;let En=new A(Sn,on);En.position.y=-.2,yn.add(Cn,Tn,En),a.add(yn);let Dn=new w(1.18,.09,.26),Ln=new t({color:0x9b6434,roughness:.86,metalness:.04}),$n=[];for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.45,n=new A(Dn,Ln);n.name=`player-sink-plank-${e}`,n.visible=!1,n.renderOrder=14,a.add(n),$n.push({mesh:n,dirX:Math.cos(t),dirZ:Math.sin(t),phase:e*1.65,yaw0:t+.8})}let er=new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uProgress:{value:0},uTime:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),tr=new A(_,er);tr.name=`player-sink-angler-ripple`,tr.rotation.x=-Math.PI/2,tr.position.y=.36,tr.visible=!1,tr.renderOrder=16,a.add(tr);let nr=new i;nr.name=`player-sink-angler-splash-crown`,nr.visible=!1;let rr=new e(.24,10,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new A(rr,e%2==0?Jt:qt);n.position.set(Math.cos(t)*.68,.34,Math.sin(t)*.68),n.scale.set(.72,1.55,.72),n.rotation.y=-t,n.rotation.z=-.52,n.renderOrder=17,nr.add(n)}a.add(nr);let ir=new e(1,16,12),ar=[];for(let e=0;e<12;e++){let t=new c({transparent:!0,depthWrite:!1,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
      `}),n=new A(ir,t);n.name=`player-sink-glossy-bubble-${e}`,n.visible=!1,n.renderOrder=18,a.add(n),ar.push({mesh:n,mat:t,phase:e/12,radius:.17+e%4*.095,ang:e/12*Math.PI*2+.35,spread:.32+e%3*.56})}let or=0,sr=0,cr=!1,lr=0,ur=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;ur.push(t,n,r,n,i,r)}let dr=Array.from({length:6},(e,t)=>{let n=new Float32Array(96),r=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;r[e*4+0]=t,r[e*4+1]=0,r[e*4+2]=t,r[e*4+3]=1}let i=new x;i.setAttribute(`position`,new D(n,3)),i.setAttribute(`uv`,new D(r,2)),i.setIndex(ur);let o=Vn(),s=new A(i,o);return s.name=`vane-homing-preview-${t}`,s.visible=!1,s.frustumCulled=!1,s.renderOrder=4,a.add(s),{positions:n,geom:i,mat:o,mesh:s}}),fr=0,$=new e(.58,16,12),pr=new t({color:2436146,roughness:.45,metalness:.25,emissive:337952,emissiveIntensity:.16}),mr=new e(.62,12,10),hr=zn(),gr=new j(.52,2.75,12,1,!0),_r=Bn(),vr=new p({color:1465432,transparent:!0,opacity:.28,depthWrite:!1}),yr=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;yr.push(t,n,r,n,i,r)}let br=Array.from({length:8},(e,t)=>{let n=new i;n.name=`vane-homing-ball-${t}`,n.visible=!1;let r=new A($,pr);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new A(mr,hr);n.add(o);let s=new A(gr,_r);s.rotation.x=Math.PI,s.position.set(0,-1.42,0),n.add(s);let c=new A(K,vr);c.position.set(.14,-1.92,.08),c.scale.setScalar(.76),n.add(c);let l=new A(K,vr);l.position.set(-.16,-2.52,-.09),l.scale.setScalar(.92),n.add(l),a.add(n);let u=new Float32Array(96),d=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;d[e*4+0]=t,d[e*4+1]=0,d[e*4+2]=t,d[e*4+3]=1}let f=new x;f.setAttribute(`position`,new D(u,3)),f.setAttribute(`uv`,new D(d,2)),f.setIndex(yr);let p=Rn(),m=new A(f,p);return m.name=`vane-homing-trail-${t}`,m.visible=!1,m.frustumCulled=!1,m.renderOrder=4,a.add(m),{ballGroup:n,backRimMesh:o,plumeOuter:s,mistA:c,mistB:l,trailPositions:u,trailGeom:f,trailMat:p,trailMesh:m}}),xr=0,Sr=new i;Sr.name=`vane-dragonfire-windup`,Sr.visible=!1;let Cr=Hn(),wr=new A(_,Cr);wr.name=`vane-dragonfire-windup-track`,wr.rotation.set(-Math.PI/2,0,-Math.PI/2),wr.position.y=.085,wr.renderOrder=4,Sr.add(wr),a.add(Sr);let Tr=new i;Tr.name=`vane-jaw-charge-glow`,Tr.visible=!1;let Er=qn();for(let e=0;e<3;e++){let t=new A(_,Er);t.rotation.y=e*Math.PI/3,t.renderOrder=8,Tr.add(t)}a.add(Tr);let Dr=0,Or=new i;Or.name=`vane-dragonfire-beam`,Or.visible=!1;let kr=Kn();for(let e=0;e<4;e++){let t=new A(b,kr);t.rotation.y=e*Math.PI/4,t.renderOrder=7,Or.add(t)}a.add(Or);let Ar=new u(.12,0),jr=new p({color:0xc8ff82,transparent:!0,opacity:.96,depthWrite:!1}),Mr=new s(.55,1),Nr=new p({color:1058852,transparent:!0,opacity:.24,depthWrite:!1}),Pr=new h(1,1);Pr.translate(0,.5,0);let Fr=Gn(),Ir=Array.from({length:2},(e,t)=>{let n=new i;n.name=`vane-dragonfire-zone-${t}`,n.visible=!1;let r=Un(),o=new A(_,r);o.name=`vane-wildfire-water-${t}`,o.rotation.x=-Math.PI/2,o.position.y=.08,o.renderOrder=4,n.add(o);let s=Wn(),c=new A(Fr,s);c.name=`vane-wildfire-clusters-${t}`,c.frustumCulled=!1,c.renderOrder=6,n.add(c);let l=new g(Ar,jr,56);l.name=`vane-wildfire-embers-${t}`,l.frustumCulled=!1,l.renderOrder=7,n.add(l);let u=new g(Mr,Nr,16);return u.name=`vane-wildfire-smoke-${t}`,u.frustumCulled=!1,u.renderOrder=5,n.add(u),a.add(n),{group:n,waterMesh:o,waterMat:r,clusterMesh:c,clusterMat:s,embers:l,smokes:u}}),Lr=0,Rr=0,zr=new i;zr.name=`vane-fog-split-vortex`,zr.visible=!1;let Br=Jn(),Vr=new A(_,Br);Vr.rotation.x=-Math.PI/2,Vr.position.y=.085,Vr.renderOrder=4;let Hr=Jn(),Ur=new A(_,Hr);Ur.rotation.x=-Math.PI/2,Ur.position.y=.42,Ur.renderOrder=5,zr.add(Vr,Ur),a.add(zr);let Wr=new h(2.6,2.6),Gr=Array.from({length:3},(e,t)=>{let n=new i;n.name=`vane-clone-burst-${t}`,n.visible=!1;let r=Yn(),o=new A(_,r);o.rotation.x=-Math.PI/2,o.position.y=.095,o.renderOrder=4,n.add(o);let s=[],c=Array.from({length:7},(e,r)=>{let a=new i;a.name=`vane-clone-burst-cloud-${t}-${r}`;let o=Xn();o.uniforms.uSeed.value=t*5.1+r*2.7,s.push(o);let c=new A(Wr,o);c.rotation.x=-.62,c.renderOrder=6;let l=new A(Wr,o);return l.rotation.set(-.45,Math.PI/2,.18),l.renderOrder=6,a.add(c,l),n.add(a),a});return a.add(n),{active:!1,age:0,duration:1.05,x:0,z:0,scale:1,group:n,ringMesh:o,ringMat:r,cloudMats:s,clouds:c}}),Kr=0,qr=0,Jr=new i;Jr.name=`vane-spooky-channel-4b`,Jr.visible=!1;let Yr=Zn(),Xr=new A(b,Yr);Xr.rotation.x=-Math.PI/2,Xr.position.set(-8.6,.095,0),Xr.renderOrder=4;let Zr=Zn(),Qr=new A(b,Zr);Qr.rotation.set(-Math.PI/2,-.15,0),Qr.position.set(-6.4,1.05,0),Qr.renderOrder=5,Jr.add(Xr,Qr),a.add(Jr);let $r=new i;$r.name=`vane-lantern-mast-corona`,$r.visible=!1;let ei=Qn(),ti=[0,Math.PI/4,Math.PI/2,Math.PI*3/4];for(let e=0;e<ti.length;e++){let t=new A(Pr,ei);t.name=`vane-mast-corona-fin-${e}`,t.rotation.set(e%2==0?.16:-.16,ti[e],0),t.scale.set(2.35,2.45+e%2*.32,1),t.renderOrder=8,$r.add(t)}let ni=new p({color:3994268,transparent:!0,opacity:.48,depthWrite:!1}),ri=new A(C,ni);ri.position.y=.32,ri.scale.setScalar(.82),ri.renderOrder=7,$r.add(ri),a.add($r);let ii=0,ai=In(0xffb838,0xfff0b0),oi=new A(_,ai);oi.name=`ram-prow-impact-shockwave`,oi.rotation.x=-Math.PI/2,oi.position.y=.11,oi.visible=!1,oi.renderOrder=6,a.add(oi);let si=-1,ci=6,li=.55,ui=new t({color:0xff6d28,roughness:.38,metalness:.18,emissive:0xff9a28,emissiveIntensity:1.4}),di=Array.from({length:6},(e,t)=>{let n=new A(C,ui);return n.name=`mortar-shell-${t}`,n.scale.setScalar(.75),n.visible=!1,n.renderOrder=6,a.add(n),{active:!1,age:0,duration:.9,startX:0,startZ:0,targetX:0,targetZ:0,peakHeight:11.5,mesh:n}}),fi=0,pi=Array.from({length:5},(e,t)=>{let n=new Float32Array(27),r=new x;r.setAttribute(`position`,new D(n,3));let i=new ee({color:6485759,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new te(r,i);return o.name=`arc-coil-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6,a.add(o),{active:!1,age:0,duration:.36,ax:0,az:0,bx:0,bz:0,positions:n,geom:r,mat:i,line:o}}),mi=0,hi=In(5043967,0xffe066),gi=new A(_,hi);gi.name=`arc-coil-emp-shockring`,gi.rotation.x=-Math.PI/2,gi.position.y=.115,gi.visible=!1,gi.renderOrder=6,a.add(gi);let _i=-1,vi=12,yi=.62,bi=In(0xffd447,0xfff8dc),xi=new A(_,bi);xi.name=`pearl-siphon-blast-ring`,xi.rotation.x=-Math.PI/2,xi.position.y=.118,xi.visible=!1,xi.renderOrder=7,a.add(xi);let Si=-1,Ci=26,wi=.58,Ti=In(0xff4a36,0xfff0d4),Ei=new A(_,Ti);Ei.name=`player-hull-impact-ring`,Ei.rotation.x=-Math.PI/2,Ei.position.y=.112,Ei.visible=!1,Ei.renderOrder=7,a.add(Ei);let Di=-1,Oi=.42,ki=Fn(),Ai=new A(_,ki);Ai.name=`wake-snap-drift-wave`,Ai.rotation.x=-Math.PI/2,Ai.position.y=.072,Ai.visible=!1,Ai.renderOrder=5,a.add(Ai);let ji=In(0xffd84a,5439464),Mi=new A(_,ji);Mi.name=`perfect-wake-gold-ring`,Mi.rotation.x=-Math.PI/2,Mi.position.y=.125,Mi.visible=!1,Mi.renderOrder=6,a.add(Mi);let Ni=-1,Pi=.72,Fi=0,Ii=new i;Ii.name=`bounty-signal-buoy`,Ii.visible=!1;let Li=new i;Li.name=`bounty-signal-buoy-fallback`;let Ri=wn(0xe8b542,{roughness:.36,metalness:.26,emissiveHex:9198088,emissiveIntensity:.45}),zi=new A(N,Ri);zi.position.set(0,.52,0);let Bi=new p({color:0xffe878,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),Vi=new A(ie,Bi);Vi.position.set(0,1.52,0),Li.add(zi,Vi);let Hi=new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uReady:{value:0}},vertexShader:`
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
    `}),Ui=new A(_,Hi);Ui.name=`bounty-buoy-water-ripple`,Ui.rotation.x=-Math.PI/2,Ui.position.y=.065,Ui.scale.set(8.2,8.2,1),Ui.renderOrder=4;let Wi=new i;Wi.name=`bounty-arena-buoy-glb-holder`,Wi.scale.setScalar(1.42);let Gi=!1,Ki=!1,qi=null,Ji=null,Yi=0,Xi=0;function Zi(){Gi||m||(Gi=!0,bn.load(gn).then(e=>{if(m||!e)return;let t=e.clone(!0);P(t),Wi.add(t),qi=t.getObjectByName(`Buoy_Bell`)??null,Ji=t.getObjectByName(`Buoy_Pennant`)??null,Yi=qi?.rotation.z??0,Xi=Ji?.rotation.y??0,Ki=!0,Li.visible=!1}))}let Qi=new i;Qi.name=`bounty-arena-plunder-cluster`;let $i=wn(9328173,{roughness:.72,metalness:.08}),ea=wn(0xd6a642,{roughness:.38,metalness:.26,emissiveHex:3875844,emissiveIntensity:.16}),ta=new w(1.12,.56,.76),na=new n(.38,.38,1.12,10,1,!1,0,Math.PI);na.rotateZ(Math.PI/2);let ra=new w(.14,.62,.8),ia=new w(.18,.2,.1),aa=[],oa=[{x:-3.25,z:-1.45,rotY:.42,rotZ:.44,phase:.3},{x:3.3,z:1.55,rotY:-.95,rotZ:-.38,phase:2.1}];for(let e=0;e<oa.length;e++){let t=oa[e],n=new i;n.name=`bounty-plunder-barrel-${e}`;let r=new A(je,Me);r.scale.setScalar(.56);let a=new A(X,Fe);a.position.y=.25,a.scale.setScalar(.56);let o=new A(X,Fe);o.position.y=-.25,o.scale.setScalar(.56),n.add(r,a,o),n.position.set(t.x,.18,t.z),n.rotation.set(.18,t.rotY,t.rotZ),Qi.add(n),aa.push({group:n,baseY:.18,phase:t.phase,baseRotX:.18,baseRotZ:t.rotZ})}let sa=[{x:3.05,z:-1.85,rotY:-.62,phase:1.2},{x:-2.95,z:2.05,rotY:2.25,phase:3.4}];for(let e=0;e<sa.length;e++){let t=sa[e],n=new i;n.name=`bounty-plunder-chest-${e}`;let r=new A(ta,$i);r.position.y=.08;let a=new A(na,$i);a.position.y=.35;let o=new A(ra,ea);o.position.set(-.34,.14,0);let s=new A(ra,ea);s.position.set(.34,.14,0);let c=new A(ia,ea);c.position.set(0,.22,.39),n.add(r,a,o,s,c),n.position.set(t.x,.14,t.z),n.rotation.set(.06,t.rotY,-.07),Qi.add(n),aa.push({group:n,baseY:.14,phase:t.phase,baseRotX:.06,baseRotZ:-.07})}let ca=new c({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPatrolAngle:{value:0},uActive:{value:0}},vertexShader:`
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
    `}),la=new A(_,ca);la.name=`bounty-patrol-wake-foam`,la.rotation.x=-Math.PI/2,la.position.y=.058,la.scale.set(23.2,23.2,1),la.renderOrder=3,Ii.add(Li,Wi,Ui,Qi,la),P(Ii),a.add(Ii);let ua=new i;ua.name=`bounty-arena-shipwreck-ring`,ua.visible=!1,a.add(ua);let da=[],fa=!1,pa=!1;function ma(){fa||m||(fa=!0,bn.load(_n).then(e=>{if(m||!e)return;let t=e.getObjectByName(`Wreck_Hull_Intact`),n=e.getObjectByName(`Wreck_Ribcage_Broken`),r=e.getObjectByName(`Rope_Buoy_Pair`),a=[{proto:t,x:-13.5,z:-10.5,rotY:.44,scale:1.16,phase:0},{proto:t,x:13.5,z:-10.5,rotY:2.7,scale:1.16,phase:1.9},{proto:n,x:-14.2,z:9.8,rotY:-.64,scale:1.12,phase:3.1},{proto:n,x:14.2,z:9.8,rotY:3.78,scale:1.12,phase:4.4},{proto:r,x:0,z:-16.2,rotY:0,scale:1.12,phase:.8},{proto:r,x:-17.8,z:-.4,rotY:1.48,scale:1.12,phase:2.5},{proto:r,x:17.8,z:-.4,rotY:-1.48,scale:1.12,phase:5.2}];for(let e=0;e<a.length;e++){let t=a[e];if(!t.proto)continue;let n=new i;n.name=`arena-prop-${e}`;let r=t.proto.clone(!0);P(r),n.add(r),n.position.set(t.x,0,t.z),n.rotation.y=t.rotY,n.scale.setScalar(t.scale),ua.add(n),da.push({holder:n,phase:t.phase,baseY:0})}pa=!0}))}let ha=new i;ha.name=`bounty-boss-attachments-world`,ha.visible=!1,a.add(ha);let ga=On(ha),_a=nn();a.add(_a.root);let va=new i;va.name=`boss-region-arena-group`,va.visible=!1,a.add(va);let ya=new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorAccent:{value:new v(0xf26b5b)},uColorGlow:{value:new v(6485996)}},vertexShader:`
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
    `}),ba=new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new v(6485996)}},vertexShader:`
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
    `}),xa=new c({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new v(5436138)}},vertexShader:`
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
    `}),Sa=new h(1,1),Ca=new A(Sa,ya);Ca.name=`region-arena-west-barrier`,Ca.rotation.y=Math.PI/2,Ca.renderOrder=7;let wa=new A(Sa,ya);wa.name=`region-arena-east-barrier`,wa.rotation.y=-Math.PI/2,wa.renderOrder=7;let Ta=new A(_,ba);Ta.name=`region-arena-north-edge`,Ta.rotation.x=-Math.PI/2,Ta.position.y=.34,Ta.renderOrder=6;let Ea=new A(_,ba);Ea.name=`region-arena-south-edge`,Ea.rotation.x=-Math.PI/2,Ea.position.y=.34,Ea.renderOrder=6;let Da=new A(_,ba);Da.name=`region-arena-west-foam`,Da.rotation.x=-Math.PI/2,Da.rotation.z=Math.PI/2,Da.position.y=.34,Da.renderOrder=6;let Oa=new A(_,ba);Oa.name=`region-arena-east-foam`,Oa.rotation.x=-Math.PI/2,Oa.rotation.z=Math.PI/2,Oa.position.y=.34,Oa.renderOrder=6,va.add(Ca,wa,Ta,Ea,Da,Oa);let ka=dn(va,bn,xa,_,10),Aa=0;function ja(){if(d)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(a),d=!0,!0):!1}function Ma(e,t){let n=e.bx-e.ax,r=e.bz-e.az,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=8;i++){let c=i/8,l=Math.sin(c*Math.PI),u=i===0||i===8?0:Math.sin(i*9.1+t*44)*.92*l,d=.65+l*1.15+Math.cos(i*6.3+t*32)*.25*l,f=i*3;s[f]=e.ax+n*c+a*u,s[f+1]=d,s[f+2]=e.az+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function Na(e){let t=Number.isFinite(e)&&e>0?Math.min(e,.1):0;return Fi<=0||t<=0?t:(Fi=Math.max(0,Fi-t),t*.18)}function Pa(e,t,n,r=!1,i){let a=Math.cos(n),o=-Math.sin(n),s=i?.side??`both`,c=!!(i?.isCrit||r),l=s=>{let l=Math.sin(n)*s*1.15,u=Math.cos(n)*s*1.15,d=e+l,f=t+u;if(H(d,.82,f,r?12:7,c?0xffe46b:0xffb347,0xffffff,r?6:3.8,r?5.6:3.8,r?1.12:.78,r?.65:.45),H(d+l*.4,.95,f+u*.4,r?6:4,0xd8e2ec,9083560,2.4,2.6,.85,.55),typeof i?.targetX==`number`&&typeof i?.targetZ==`number`){let e=r||c?3:2,t=Math.hypot(i.targetX-d,i.targetZ-f),n=Math.max(.36,Math.min(.56,t/42));for(let t=0;t<e;t++){let r=(t-(e-1)*.5)*.95,s=d+a*r,l=f+o*r,u=(t-(e-1)*.5)*.85*a,p=(t-(e-1)*.5)*.85*o;Ae(s,l,i.targetX+u,i.targetZ+p,n+t*.045,c)}}};s===`port`?l(-1):(s===`starboard`||l(-1),l(1))}function Fa(e,t,n=6){si=0,ci=Math.max(2.5,n),oi.position.set(e,.11,t),oi.scale.setScalar(1.2),oi.visible=!0,H(e,.6,t,14,0xffc852,0xe8fbff,6.5,6.2,1.1,.72)}function Ia(e,t,n,r,i={}){let a=di[0];for(let e=0;e<di.length;e++)if(!di[e].active){a=di[e];break}a.active=!0,a.age=0,a.duration=Math.max(.25,i.durationSec??.92),a.startX=e,a.startZ=t,a.targetX=n,a.targetZ=r,a.peakHeight=Math.max(4,i.peakHeight??11.5),a.mesh.position.set(e,.9,t),a.mesh.visible=!0}function La(e){if(e.length<2)return;let t=Math.min(5,e.length-1);for(let n=0;n<t;n++){let t=pi[n%5];for(let e=0;e<pi.length;e++)if(!pi[e].active){t=pi[e];break}t.active=!0,t.age=0,t.duration=.36,t.ax=e[n].x,t.az=e[n].z,t.bx=e[n+1].x,t.bz=e[n+1].z,Ma(t,n*1.1),t.line.visible=!0,t.mat.opacity=.96}}function Ra(e,t,n=12){_i=0,vi=Math.max(4,n),gi.position.set(e,.115,t),gi.scale.setScalar(1.5),gi.visible=!0,H(e,.55,t,14,5043967,0xffe266,7.2,4.6,.95,.62)}function za(e,t,n=26){Si=0,Ci=Math.max(8,n),xi.position.set(e,.118,t),xi.scale.setScalar(2.4),xi.visible=!0,H(e,1.35,t,16,0xfff8d6,0xffc838,12.5,6.2,1.25,.72),H(e,.45,t,10,0xffffff,0xffe27a,10,4.2,1.05,.64)}function Ba(e,t,n=40){Di=0,Ei.position.set(e,.112,t),Ei.scale.setScalar(1.4),Ei.visible=!0;let r=n>=70;H(e,.85,t,r?8:6,0xc97b36,0xffb24c,6.4,5.4,.85,.56),H(e,.95,t,r?7:5,0xff4632,0xfff2ba,5.8,4.6,.78,.44),H(e,.35,t,5,0xf4fcff,0x9be7ff,5.2,3.8,.88,.52)}function Va(e,t,n){if(n===`breach`)Di=0,Ei.position.set(e,.24,t),Ei.scale.setScalar(2.6),Ei.visible=!0,H(e,1.05,t,14,0x9e6230,0xffa842,7.6,6.8,1.05,.82),H(e,1.15,t,10,0xff4828,0xfff4b8,6.8,5.6,.92,.58),H(e,.42,t,12,0xf2fdff,6482175,7.2,5.4,1.05,.72),H(e,1.35,t,8,3883596,6845056,3.2,4.6,1.35,1.15);else if(n===`crack_1`||n===`crack_2`){let r=n===`crack_1`?.85:-.75,i=n===`crack_1`?-.55:.65;H(e+r,.9,t+i,10,9393448,0xffc660,6.2,5.8,.92,.74),H(e+r,1,t+i,8,0xff6b35,0xfff0b2,5.2,4.8,.85,.52),H(e+r,1.2,t+i,7,3752010,0xd8e8f2,2.8,4.8,1.25,1.05)}else n===`plunge`?(H(e,.45,t,14,0xf6feff,4908287,7.2,5.6,.92,.42),H(e,.78,t,8,9262120,0xd09250,5.4,4.4,.8,.44),H(e,.35,t,8,0xffffff,0x9cf4ff,3.8,3.6,.72,.36)):n===`final_bubbles`&&H(e,.32,t,10,0xf8ffff,8319743,3.6,3.4,.68,.3)}function Ha(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=-i,o=r,s=e-r*1.9,c=t-i*1.9;Ft=0,Pt.position.set(e,.38,t),Pt.scale.setScalar(2.2),Pt.visible=!0,zt=.85,Rt=zt,Bt=!1,H(s+a*1.1,.35,c+o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56),H(s-a*1.1,.35,c-o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56)}function Ua(e,t,n){Ni=0,Mi.position.set(e,.125,t),Mi.scale.setScalar(1.4),Mi.visible=!0,Fi=Math.max(Fi,fn),r.onHitStop?.(fn,`perfect_wake`),Ha(e,t,n),H(e,.45,t,12,0xffe054,6488042,5.4,5,1,.65)}function Wa(e,t){Fi=Math.max(Fi,pn),r.onHitStop?.(pn,`boss_break`),H(e,1.2,t,18,0xffd84a,0xffffff,7.2,7,1.25,.85)}function Ga(e,t,n){let r=!!(n&&/lumen|voltaic|abyss|lantern/i.test(n));H(e,1.35,t,16,r?5437183:0xf4b24e,r?0xffe872:0xe86b5e,6.8,6.8,1.18,.82)}function Ka(e,t,n,r=0){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=(r-1)*1.15;H(e+i*2.2+o*c,1.05,t+a*2.2+s*c,8,0xffd858,0xff6e24,4.4,3.6,.92,.45)}function qa(e,t,n=1){H(e,.35,t,12,0xeefaff,7139071,4.6*n,7.4*n,.95*n,.62)}function Ja(e,t){dt=0,ut.position.set(e,.12,t),ut.scale.setScalar(1.4),ut.visible=!0,H(e,.72,t,14,4126463,0xffe86b,6.4,5.8,1.02,.56)}function Ya(e,t,n,r=!1){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=e-i*2.1,l=t-a*2.1;Ft=0,Pt.position.set(e,.38,t),Pt.scale.setScalar(2.2),Pt.visible=!0,zt=r?1.05:.88,Rt=zt,Bt=r;let u=r?0xffe054:2944767;H(c+o*1.25,.42,l+s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58),H(c-o*1.25,.42,l-s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58)}function Xa(e,t,n=!1){Ft=0,Pt.position.set(e,.38,t),Pt.scale.setScalar(2.3),Pt.visible=!0,zt=Math.max(zt,n?1.05:.85),Rt=Math.max(Rt,n?.95:.72),n&&(Bt=!0),H(e,.75,t,n?16:12,n?0xffe054:5175039,0xffffff,6.8,5.2,1.05,.56)}function Za(e,t,n=!1){if(m)return;let r=n?0:t,i=e?Math.min(6,e.length):0,o=0;for(let t=0;t<6;t++){let n=dr[t],s=e&&t<i?e[t]:null;if(!s||!s.points||s.points.length<2){n.mesh.visible=!1;continue}ja(),a.visible=!0,o+=1;let c=s.points,l=c.length,u=n.positions,d=0;for(let e=0;e<16;e++){let t=e/15,n=t*(l-1),r=Math.min(l-1,Math.floor(n)),i=Math.min(l-1,r+1),a=n-r,o=c[r].x+(c[i].x-c[r].x)*a,s=c[r].z+(c[i].z-c[r].z)*a,f=c[Math.max(0,r-1)],p=c[Math.min(l-1,i)],m=p.x-f.x,h=p.z-f.z,g=Math.hypot(m,h);if(g>.001?(m/=g,h/=g):(m=1,h=0),e>0){let t=(e-1)*6,n=.5*(u[t]+u[t+3]),r=.5*(u[t+2]+u[t+5]);d+=Math.hypot(o-n,s-r)}let _=-h,v=m,y=.34+Math.sin(t*Math.PI)*.44,b=e*6;u[b+0]=o+_*y,u[b+1]=.12,u[b+2]=s+v*y,u[b+3]=o-_*y,u[b+4]=.12,u[b+5]=s-v*y}n.geom.getAttribute(`position`).needsUpdate=!0,n.mat.uniforms.uTime.value=r,n.mat.uniforms.uPathLength.value=Math.max(4,d),n.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,s.progress)),n.mesh.visible=!0}fr=o}function Qa(e,t,n=!1){if(m)return;let r=n?0:t;hr.uniforms.uTime.value=r,_r.uniforms.uTime.value=r;let i=e?Math.min(8,e.length):0;xr=i,i>0&&(ja(),a.visible=!0);for(let t=0;t<8;t++){let n=br[t];if(t>=i||!e){n.ballGroup.visible=!1,n.trailMesh.visible=!1;continue}let a=e[t];n.ballGroup.visible=!0;let o=Math.max(.88,(a.radius??1.15)*.96);n.ballGroup.position.set(a.x,.96,a.z),n.ballGroup.scale.setScalar(o);let s=a.vx??0,c=a.vz??0,l=s*s+c*c,u=1,d=0;if(l>.001){let e=1/Math.sqrt(l);u=s*e,d=c*e,I.set(u,0,d),se.setFromUnitVectors(L,I),n.ballGroup.quaternion.copy(se)}let f=.88+.2*Math.sin(r*22+t*1.9);n.backRimMesh.scale.setScalar(1+.04*Math.sin(r*16+t)),n.plumeOuter.scale.set(1,f,1);let p=Math.sin(r*11+t*2.2);n.mistA.position.set(.14*p,-1.92,.08*Math.cos(r*10+t)),n.mistB.position.set(-.16*p,-2.52,-.09*Math.sin(r*9+t));let m=a.trail,h=n.trailPositions,g=0;if(m&&m.length>=2){let e=m.length;for(let t=0;t<16;t++){let n=t/15,r=n*(e-1),i=Math.min(e-1,Math.floor(r)),a=Math.min(e-1,i+1),s=r-i,c=m[i].x+(m[a].x-m[i].x)*s,l=m[i].z+(m[a].z-m[i].z)*s,f=m[Math.max(0,i-1)],p=m[Math.min(e-1,a)],_=p.x-f.x,v=p.z-f.z,y=Math.hypot(_,v);if(y>.001?(_/=y,v/=y):(_=u,v=d),t>0){let e=(t-1)*6,n=.5*(h[e]+h[e+3]),r=.5*(h[e+2]+h[e+5]);g+=Math.hypot(c-n,l-r)}let b=-v,ee=_,x=(.18+Math.sin(n*Math.PI)*.54+n*.24)*o,S=t*6;h[S+0]=c+b*x,h[S+1]=.14,h[S+2]=l+ee*x,h[S+3]=c-b*x,h[S+4]=.14,h[S+5]=l-ee*x}}else{let e=4.2;g=e;let t=-d,n=u;for(let r=0;r<16;r++){let i=r/15,s=(1-i)*e,c=a.x-u*s,l=a.z-d*s,f=(.16+i*.44)*o,p=r*6;h[p+0]=c+t*f,h[p+1]=.14,h[p+2]=l+n*f,h[p+3]=c-t*f,h[p+4]=.14,h[p+5]=l-n*f}}n.trailGeom.getAttribute(`position`).needsUpdate=!0,n.trailMat.uniforms.uTime.value=r,n.trailMat.uniforms.uTrailLength.value=Math.max(3,g),n.trailMat.uniforms.uIntensity.value=.95,n.trailMesh.visible=!0}}function $a(e,t,n=0,r=!1){if(m)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n),s=e?.windup,c=e?.beam;if(s&&s.active){ja(),a.visible=!0;let e=s.heading??s.angle??0,t=Math.max(4,s.length??24),n=Math.max(1.8,s.width??4.2),r=Math.max(0,Math.min(1,s.progress)),c=Math.cos(e),l=-Math.sin(e);Sr.visible=!0,Sr.position.set(s.originX+t*.5*c,0,s.originZ+t*.5*l),Sr.rotation.set(0,e,0),wr.scale.set(n*.5*1.55,t*.5*1.08,1),Cr.uniforms.uTime.value=i,Cr.uniforms.uWorldLength.value=t,Cr.uniforms.uWorldWidth.value=n,Cr.uniforms.uProgress.value=r;let u=s.mouthX??s.originX,d=s.mouthY??1.55,f=s.mouthZ??s.originZ;Tr.visible=!0,Tr.position.set(u,d,f);let p=.85+r*1.15+.14*Math.sin(i*20);Tr.scale.setScalar(p),Tr.rotation.y=i*1.2,Er.uniforms.uTime.value=i,Er.uniforms.uIntensity.value=.65+r*.35,o>0&&(Dr+=o,Dr>=.065&&(Dr=0,H(u+c*.45,Math.max(.55,d),f+l*.45,2,0xb8ff78,2025578,3.2,2.6,.44,.42)))}else Sr.visible=!1,c&&c.active||(Tr.visible=!1);if(c&&c.active){ja(),a.visible=!0;let e=Math.max(4,c.length??24),t=Math.max(0,Math.min(1,c.progress??.5)),n=e*Math.min(1,.38+t*1.05),r=Math.cos(c.heading),s=-Math.sin(c.heading);oe.set(c.mouthX,c.mouthY,c.mouthZ),F.set(c.mouthX+r*n,.42,c.mouthZ+s*n),I.subVectors(F,oe);let l=Math.max(.5,I.length());I.divideScalar(l),se.setFromUnitVectors(L,I),Or.visible=!0,Or.position.addVectors(oe,F).multiplyScalar(.5),Or.quaternion.copy(se);let u=3.85+Math.sin(t*Math.PI)*.65;Or.scale.set(u,l,u),kr.uniforms.uTime.value=i,kr.uniforms.uIntensity.value=Math.min(1,Math.sin(t*Math.PI)*1.45+.38),Tr.visible=!0,Tr.position.copy(oe),Tr.scale.setScalar(1.65+.32*Math.sin(i*24)),Tr.rotation.y=i*1.8,Er.uniforms.uTime.value=i,Er.uniforms.uIntensity.value=1,o>0&&(Rr+=o,Rr>=.048&&(Rr=0,H(c.mouthX+r*1.8,Math.max(.55,c.mouthY-.1),c.mouthZ+s*1.8,3,0xc8ff82,2289776,4.8,3,.54,.48)))}else Or.visible=!1;let l=e?.zones,u=l?Math.min(2,l.length):0,d=0;for(let e=0;e<2;e++){let t=Ir[e],n=l&&e<u?l[e]:null;if(!n||n.remainingSec<=0){t.group.visible=!1;continue}ja(),a.visible=!0,d+=1,t.group.visible=!0;let r=Math.max(4,n.length??24),o=Math.max(1.8,n.width??4.2),s=Math.max(.5,n.maxDurationSec??10),c=n.ageSec??Math.max(0,s-n.remainingSec),f=Math.min(1,c/.3),p=Math.min(1,n.remainingSec/1.15),m=Math.max(0,Math.min(1,f*p)),h=Math.min(1,.25+c/.52),g=Math.cos(n.heading),_=-Math.sin(n.heading),v=n.originX+r*.5*g,y=n.originZ+r*.5*_;t.group.position.set(v,0,y),t.group.rotation.set(0,n.heading,0),t.waterMesh.rotation.set(-Math.PI/2,0,-Math.PI/2),t.waterMesh.scale.set(o*.5*1.75,r*.5*1.08,1),t.waterMat.uniforms.uTime.value=i,t.waterMat.uniforms.uWorldLength.value=r,t.waterMat.uniforms.uWorldWidth.value=o,t.waterMat.uniforms.uFade.value=m,t.waterMat.uniforms.uIgnite.value=h;let b=(.96+.1*Math.sin(i*7.2+e))*(.45+.55*m);t.clusterMesh.scale.set(r/24,b,o/4.2),t.clusterMat.uniforms.uTime.value=i+e*3.7,t.clusterMat.uniforms.uFade.value=m,t.clusterMat.uniforms.uIgnite.value=h;for(let n=0;n<56;n++){let a=Math.sin(n*12.9898+e*78.233)*43758.5453,s=Math.sin(n*93.989+e*31.415)*24634.6345,c=a-Math.floor(a),l=s-Math.floor(s),u=((i*(.58+c*.52)+l)%1+1)%1,d=(c*1.37+l*.43)%1;if(d>h){R.scale.set(0,0,0),R.updateMatrix(),t.embers.setMatrixAt(n,R.matrix);continue}let f=(d-.5)*r*.94+Math.sin(i*3.6+n)*.42,p=(l-.5)*o*.88+Math.cos(i*3.1+n*1.7)*.48,g=.25+u*(2.8+c*1.9),_=Math.sin(u*Math.PI)*(.58+c*.68)*m;R.position.set(f,g,p),R.rotation.set(i*3.2+n,i*2.4+n,0),R.scale.setScalar(Math.max(.001,_)),R.updateMatrix(),t.embers.setMatrixAt(n,R.matrix)}t.embers.instanceMatrix.needsUpdate=!0;for(let n=0;n<16;n++){let a=Math.sin(n*41.123+e*19.7)*31415.9265,s=Math.sin(n*67.891+e*53.1)*16180.3398,c=a-Math.floor(a),l=s-Math.floor(s),u=((i*(.34+c*.22)+l)%1+1)%1,d=(n+.5)/16;if(d>h){R.scale.set(0,0,0),R.updateMatrix(),t.smokes.setMatrixAt(n,R.matrix);continue}let f=(d-.5)*r*.9+Math.sin(i*1.5+n)*.55,p=(l-.5)*o*.65+Math.cos(i*1.3+n)*.45,g=1.65+u*2.45,_=Math.sin(u*Math.PI)*(.65+u*1.15)*m;R.position.set(f,g,p),R.rotation.set(i*.6+n,i*.8+n,0),R.scale.setScalar(Math.max(.001,_)),R.updateMatrix(),t.smokes.setMatrixAt(n,R.matrix)}t.smokes.instanceMatrix.needsUpdate=!0}Lr=d}function eo(e,t,n=1){if(m)return;ja(),a.visible=!0;let r=Gr[Kr%3];Kr+=1,r.active=!0,r.age=0,r.duration=1.05,r.x=e,r.z=t,r.scale=Math.max(.65,n),r.group.position.set(e,0,t),r.group.visible=!0,H(e,1.05,t,16,2943132,9369812,6.4*r.scale,5.4*r.scale,.72*r.scale,.74)}function to(e,t,n,r=!1){if(m)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(e&&e.active){ja(),a.visible=!0;let t=Math.max(5,e.radius??8.5),n=Math.max(0,Math.min(1,e.progress)),r=e.intensity??1;zr.visible=!0,zr.position.set(e.x,0,e.z),Vr.scale.set(t,t,1),Br.uniforms.uTime.value=i,Br.uniforms.uWorldRadius.value=t,Br.uniforms.uProgress.value=n,Br.uniforms.uIntensity.value=r;let o=t*(.72+n*.14);Ur.scale.set(o,o,1),Ur.position.y=.42+Math.sin(n*Math.PI)*.32,Hr.uniforms.uTime.value=i*1.14+2.1,Hr.uniforms.uWorldRadius.value=o,Hr.uniforms.uProgress.value=n,Hr.uniforms.uIntensity.value=r*.3}else zr.visible=!1;let s=0;for(let e=0;e<Gr.length;e++){let t=Gr[e];if(!t.active)continue;if(t.age+=o,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}s+=1;let n=Math.max(0,Math.min(1,t.age/t.duration)),r=1-(1-n)*(1-n);t.group.visible=!0,t.ringMesh.scale.setScalar((2.8+r*6.8)*t.scale),t.ringMat.uniforms.uTime.value=i,t.ringMat.uniforms.uProgress.value=n;let a=Math.sin(Math.min(1,n*1.1)*Math.PI)*.58*(1-n*.42);for(let e=0;e<t.clouds.length;e++){let o=t.clouds[e],s=t.cloudMats[e];s.uniforms.uTime.value=i,s.uniforms.uOpacity.value=Math.max(0,a);let c=e/t.clouds.length*Math.PI*2+n*.85,l=(e===0?.25:.65+e%3*.35)*(.65+r*3.2)*t.scale,u=(.75+r*(2.2+e%3*.75))*t.scale;o.position.set(Math.cos(c)*l,u,Math.sin(c)*l),o.rotation.y=c+n*.6,o.scale.setScalar((.72+r*1.45)*t.scale)}}qr=s}function no(e,t,n=0,r=!1){if(m)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(!e||!e.active){Jr.visible=!1,$r.visible=!1;return}ja(),a.visible=!0;let s=Math.max(0,Math.min(1,e.progress)),c=Math.max(12,(e.radius??15)*1.25),l=.88+s*.16,u=e.shipHeading??0;Jr.visible=!0,Jr.position.set(e.mastX,0,e.mastZ),Jr.rotation.set(0,u+.36,0);let d=c,f=c*.78;Xr.position.set(-d*.46,.095,0),Xr.scale.set(d,f,1),Yr.uniforms.uTime.value=i,Yr.uniforms.uProgress.value=s,Yr.uniforms.uIntensity.value=l;let p=d*.72,h=f*.62;Qr.position.set(-p*.46,Math.max(.95,e.mastY*.45),0),Qr.scale.set(p,h,1),Zr.uniforms.uTime.value=i*1.12+1.7,Zr.uniforms.uProgress.value=s,Zr.uniforms.uIntensity.value=l*.56,$r.visible=!0,$r.position.set(e.mastX,e.mastY-.15,e.mastZ);let g=.92+s*.38+.06*Math.sin(i*12);$r.scale.setScalar(g),$r.rotation.y=i*.32,ei.uniforms.uTime.value=i,ei.uniforms.uIntensity.value=.92+s*.18,ri.scale.setScalar(.75+s*.25+.08*Math.sin(i*15)),o>0&&(ii+=o,ii>=.065&&(ii=0,H(e.mastX,e.mastY+.45,e.mastZ,2,3994268,0xa8ffcf,2,4.6,.46,.56)))}function ro(e){if(m)return;if(!e.aboard){a.visible=!1;return}if(!ja())return;a.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.boatX,i=e.boatZ,o=e.boatHeading,s=Math.cos(o),c=-Math.sin(o);o+Math.PI/2;let l=e.telegraphs,u=l?Math.min(20,l.length):0;U=u;for(let e=0;e<20;e++){let a=he[e];if(e>=u||!l){a.mesh.visible=!1;continue}let o=l[e];a.mesh.visible=!0,a.mat.uniforms.uTime.value=t,a.mat.uniforms.uColorKind.value=o.color===`deep_violet`?1:o.color===`amber_gold`?2:0,a.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,o.progress)),a.mat.uniforms.uIntensity.value=o.intensity??1;let s=o.styleKind===`charge_lane`?1:o.styleKind===`fan_ray`?2:o.styleKind===`mortar_zone`?3:o.styleKind===`interrupt_ring`?4:o.styleKind===`keg_ring`?5:o.styleKind===`harpoon_aim`?6:o.styleKind===`tentacle_whip_cone`?7:o.styleKind===`snare_grasp_line`?8:o.styleKind===`tidal_crush_crater`?9:o.styleKind===`pearl_siphon_ring`?10:o.styleKind===`outer_tentacle_line`?11:o.color===`amber_gold`?4:o.color===`deep_violet`?3:+(o.shape===`line`);a.mat.uniforms.uStyleKind.value=s;let c=o.heading??0;if(o.shape===`line`){a.mat.uniforms.uShape.value=1;let e=Math.max(1.5,o.radius),t=Math.max(1,o.widthOrAngle??3.4);a.mat.uniforms.uWorldLength.value=e,a.mat.uniforms.uWorldWidth.value=t;let n=Math.cos(c),r=-Math.sin(c);a.mesh.position.set(o.x+e*.5*n,.068,o.z+e*.5*r),a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===8?1.85:1;a.mesh.scale.set(t*.5*i,e*.5,1)}else if(o.shape===`cone`){a.mat.uniforms.uShape.value=2;let e=Math.max(1.5,o.radius),t=Math.max(.08,Math.min(Math.PI*.48,(o.widthOrAngle??Math.PI/3)*.5));a.mat.uniforms.uConeHalfAngle.value=t,a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z);let n=Math.cos(c),r=-Math.sin(c);a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===7?1.12:1;a.mesh.scale.set(e*i,e*i,1)}else{a.mat.uniforms.uShape.value=0;let e=Math.max(.8,o.radius);a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z),a.mesh.rotation.set(-Math.PI/2,0,0);let t=s===9?1.16:1;a.mesh.scale.set(e*t,e*t,1)}if(n>0&&(s===7||s===9||s===10)&&(ct+=n,ct>=.09)){if(ct=0,s===7){let n=o.radius*(.66+.3*Math.max(0,Math.min(1,o.progress))),r=(o.widthOrAngle??.98)*.5,i=c+Math.sin(t*17.3+e*2.1)*.85*r;H(o.x+Math.cos(i)*n,.22,o.z-Math.sin(i)*n,2,0xffffff,0xffb4b0,2.2,2.8,.62,.36)}else if(s===9){let n=t*5.2+e*1.9,r=o.radius*.92;H(o.x+Math.cos(n)*r,.2,o.z-Math.sin(n)*r,2,0xe8d8ff,5119610,1.5,2.2,.55,.42)}else if(s===10){let n=t*4.6+e*2.7,a=o.radius*(.28+.48*Math.abs(Math.sin(t*2.1)));H(o.x+Math.cos(n)*a,.35,o.z-Math.sin(n)*a,2,0xfff4b8,0xf2a82e,2.4,2.4,.52,.45);let s=o.x-r,c=o.z-i,l=Math.hypot(s,c);if(l>3&&l<=o.radius+3){let e=.18+t*1.8%.62,n=r+s*e,a=i+c*e;H(n,.65+e*1.6,a,2,0xfff6c2,0xffb830,1.8,1.4,.46,.38)}}}}if(si>=0){if(si+=n,si>=li)si=-1,oi.visible=!1;else{let e=si/li,n=1-(1-e)*(1-e);oi.scale.setScalar(1.2+n*ci),ai.uniforms.uTime.value=t,ai.uniforms.uLife.value=Math.max(0,1-e)}}let d=0;for(let e=0;e<di.length;e++){let t=di[e];if(!t.active)continue;t.age+=n;let r=Math.min(1,t.age/t.duration),i=t.startX+(t.targetX-t.startX)*r,a=t.startZ+(t.targetZ-t.startZ)*r,o=.9*(1-r)+.25*r+Math.sin(r*Math.PI)*t.peakHeight;t.mesh.position.set(i,o,a),r>=1?(t.active=!1,t.mesh.visible=!1,H(t.targetX,.45,t.targetZ,10,0xff7426,0xffe464,5.2,5.6,1,.62)):d++}fi=d;let f=0;for(let r=0;r<pi.length;r++){let i=pi[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1;continue}e.reducedMotion||Ma(i,t+r*.43);let a=i.age/i.duration;i.mat.opacity=Math.max(0,(1-a*a)*.96),f++}if(mi=f,_i>=0){if(_i+=n,_i>=yi)_i=-1,gi.visible=!1;else{let e=_i/yi,n=1-(1-e)*(1-e);gi.scale.setScalar(1.5+n*vi),hi.uniforms.uTime.value=t,hi.uniforms.uLife.value=Math.max(0,1-e)}}if(Si>=0){if(Si+=n,Si>=wi)Si=-1,xi.visible=!1;else{let e=Si/wi,n=1-(1-e)**2.2;xi.scale.setScalar(2.4+Ci*1.92*n),bi.uniforms.uTime.value=t,bi.uniforms.uLife.value=Math.max(0,1-e*e)}}if(Di>=0){if(Di+=n,Di>=Oi)Di=-1,Ei.visible=!1;else{let e=Di/Oi,n=1-(1-e)*(1-e);Ei.scale.setScalar(1.4+n*4.4),Ti.uniforms.uTime.value=t,Ti.uniforms.uLife.value=Math.max(0,1-e)}}let p=e.wakeSnap;if(p&&p.active?(Ai.visible=!0,Ai.position.set(r-s*1.2,.072,i-c*1.2),Ai.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),Ai.scale.set(4.2,4.2,1),ki.uniforms.uTime.value=t,ki.uniforms.uProgress.value=Math.max(0,Math.min(1,p.progress)),ki.uniforms.uTurnSign.value=p.turnSign===-1?-1:1):Ai.visible=!1,Ni>=0){if(Ni+=n,Ni>=Pi)Ni=-1,Mi.visible=!1;else{let e=Ni/Pi,n=1-(1-e)*(1-e);Mi.scale.setScalar(1.6+n*7.8),ji.uniforms.uTime.value=t,ji.uniforms.uLife.value=Math.max(0,1-e)}}let h=e.bountyBeacon;if(h&&h.active){Zi(),Ii.visible=!0;let n=e.reducedMotion?0:Math.sin(t*2.1)*.16;if(Ii.position.set(h.x,0,h.z),Wi.position.y=n,Wi.rotation.x=e.reducedMotion?0:Math.sin(t*1.45)*.036,Wi.rotation.z=e.reducedMotion?0:Math.cos(t*1.72)*.038,qi){let n=h.readyToStart?.24:.14;qi.rotation.z=Yi+(e.reducedMotion?0:Math.sin(t*2.9)*n)}if(Ji&&(Ji.rotation.y=Xi+(e.reducedMotion?0:Math.sin(t*4.4)*.2)),!Ki){Li.visible=!0,Li.position.y=n,zi.rotation.y=t*.55;let e=.72+.28*Math.sin(t*(h.readyToStart?7.5:3.6));Vi.scale.setScalar(.92+e*.24)}let r=h.readyToStart?9.2:7.8;Ui.scale.set(r,r,1),Hi.uniforms.uTime.value=t,Hi.uniforms.uReady.value=+!!h.readyToStart;for(let n=0;n<aa.length;n++){let r=aa[n];e.reducedMotion?(r.group.position.y=r.baseY,r.group.rotation.x=r.baseRotX,r.group.rotation.z=r.baseRotZ):(r.group.position.y=r.baseY+Math.sin(t*2.25+r.phase)*.09,r.group.rotation.x=r.baseRotX+Math.sin(t*1.65+r.phase)*.075,r.group.rotation.z=r.baseRotZ+Math.cos(t*1.9+r.phase)*.085)}let i=typeof h.patrolAngleRad==`number`&&Number.isFinite(h.patrolAngleRad);la.visible=i,i?(ca.uniforms.uTime.value=t,ca.uniforms.uPatrolAngle.value=h.patrolAngleRad,ca.uniforms.uActive.value=1):ca.uniforms.uActive.value=0}else Ii.visible=!1;let g=e.regionArena,_=!!(g&&g.active),v=_?null:e.bountyArenaRing??(h&&h.active?{active:!0,x:h.x,z:h.z}:null);if(v&&v.active){ma(),ua.visible=!0,ua.position.set(v.x,0,v.z);let n=h&&h.active?1:1.48;if(ua.scale.set(n,1,n),!e.reducedMotion)for(let e=0;e<da.length;e++){let n=da[e];n.holder.position.y=n.baseY+Math.sin(t*1.35+n.phase)*.06}}else ua.visible=!1;if(_&&g){va.visible=!0;let n=g.bounds,r=Math.max(10,n.maxX-n.minX),i=Math.max(10,n.maxZ-n.minZ),a=(n.minX+n.maxX)*.5,o=(n.minZ+n.maxZ)*.5;ya.uniforms.uTime.value=t,ya.uniforms.uColorAccent.value.setHex(n.accentHex),ya.uniforms.uColorGlow.value.setHex(n.glowHex),ba.uniforms.uTime.value=t,ba.uniforms.uColorGlow.value.setHex(n.glowHex),xa.uniforms.uTime.value=t,xa.uniforms.uColorGlow.value.setHex(n.glowHex),Ca.position.set(n.minX,2.7,o),Ca.scale.set(i,5.4,1),wa.position.set(n.maxX,2.7,o),wa.scale.set(i,5.4,1),Ta.position.set(a,.34,n.minZ),Ta.scale.set(r,3.2,1),Ea.position.set(a,.34,n.maxZ),Ea.scale.set(r,3.2,1),Da.position.set(n.minX,.34,o),Da.scale.set(i,3.4,1),Oa.position.set(n.maxX,.34,o),Oa.scale.set(i,3.4,1),Aa=ka.sync(n.region,g.elements,t,!!e.reducedMotion)}else va.visible=!1,ka.hideAll(),Aa=0;let y=e.bossAttachments;if(y&&y.active){ga.ensureLoaded(),ha.visible=!0,ha.position.set(y.x,y.yOffset??0,y.z),ha.rotation.y=y.heading;let e=y.scale&&y.scale>0?y.scale:1;ha.scale.setScalar(e);let t=ga.sync(y.bossId,y.destroyedParts,y.hitFlash);for(let e=0;e<t.length;e++)Ga(y.x,y.z,t[e])}else ha.visible=!1;ye.uniforms.uTime.value=t,xe.uniforms.uTime.value=t;let b=e.bossCannonballs,ee=b?Math.min(16,b.length):0;J=ee;for(let e=0;e<16;e++){let n=Se[e];if(e>=ee||!b){n.group.visible=!1;continue}let r=b[e];n.group.visible=!0;let i=Math.max(.88,(r.radius??1.25)*1.02);n.group.position.set(r.x,.92,r.z),n.group.scale.setScalar(i);let a=r.vx??0,o=r.vz??0;a*a+o*o>.01&&(I.set(a,0,o).normalize(),se.setFromUnitVectors(L,I),n.group.quaternion.copy(se));let s=.9+.22*Math.sin(t*28+e*1.7);n.moltenCap.scale.setScalar(.92+.14*Math.sin(t*22+e)),n.trailOuter.scale.set(1,s,1),n.trailInner.scale.set(1,.88+.24*Math.cos(t*32+e),1);let c=Math.sin(t*14+e*2.1);n.smokeA.position.set(.16*c,-1.95,.1*Math.cos(t*12+e)),n.smokeA.scale.setScalar(.82+.18*c),n.smokeB.position.set(-.18*c,-2.55,-.12*Math.sin(t*11+e)),n.smokeB.scale.setScalar(.98-.16*c),n.smokeC.position.set(.14*Math.cos(t*10+e),-3.12,.1*c),n.smokeC.scale.setScalar(.72+.14*Math.cos(t*13+e))}let x=Number.isFinite(e.dt)&&e.dt>0?Math.min(.08,e.dt):0,S=0;for(let e=0;e<9;e++){let n=De[e];if(!n.active)continue;n.age+=x;let r=Math.min(1,n.age/n.duration),i=Math.max(0,r-.08),a=n.startX+(n.targetX-n.startX)*r,o=n.startZ+(n.targetZ-n.startZ)*r,s=.98*(1-r)+1.25*r+Math.sin(r*Math.PI)*n.peakY,c=n.startX+(n.targetX-n.startX)*i,l=n.startZ+(n.targetZ-n.startZ)*i,u=.98*(1-i)+1.25*i+Math.sin(i*Math.PI)*n.peakY;n.group.position.set(a,s,o);let d=a-c,f=s-u,p=o-l;d*d+f*f+p*p>1e-5&&(I.set(d,f,p).normalize(),se.setFromUnitVectors(L,I),n.group.quaternion.copy(se)),n.trailOuter.scale.set(1,.88+.22*Math.sin(t*28+e*1.4),1),n.trailInner.scale.set(1,.86+.24*Math.cos(t*32+e),1);let m=Math.sin(t*14+e*1.9);n.smokeA.position.set(.12*m,-1.65,.08*Math.cos(t*12+e)),n.smokeB.position.set(-.14*m,-2.18,-.08*Math.sin(t*11+e)),r>=1?(n.active=!1,n.group.visible=!1,H(n.targetX,1.3,n.targetZ,n.isCrit?10:6,n.isCrit?0xffe46b:0xff9f38,0xffffff,n.isCrit?5.6:4,n.isCrit?5:3.5,n.isCrit?.98:.72,.46)):S+=1}ke=S;let C=e.bossKegs,w=0;for(let n=0;n<6;n++){let r=Le[n],i=C&&n<C.length?C[n]:null;if(!i||!i.active){r.kegGroup.visible=!1,r.shadowMesh.visible=!1,r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.blastRingMesh.visible=!1;continue}w+=1;let a=Math.max(.05,i.flightDurationSec??.9),o=i.flightElapsedSec??a;if(i.thrown&&o<a){let e=Math.max(0,Math.min(1,o/a)),s=i.startX??i.x,c=i.startZ??i.z,l=i.targetX??i.x,u=i.targetZ??i.z,d=i.peakHeight??8.5,f=s+(l-s)*e,p=c+(u-c)*e,m=1.2*(1-e)+.45*e+Math.sin(e*Math.PI)*d;r.kegGroup.visible=!0,r.kegGroup.position.set(f,m,p),r.kegGroup.rotation.set(t*5.2+n,t*3.4,0),r.sparkCluster.scale.setScalar(.85+.25*Math.sin(t*28+n)),r.sparkCluster.rotation.y=t*8+n,r.shadowMesh.visible=!0,r.shadowMesh.position.set(f,.045,p),r.shadowMesh.scale.setScalar(Math.max(.55,1.35-m/Math.max(1,d)*.72));let h=r.arcPositions;for(let e=0;e<10;e++){let t=e/10,n=Math.min(1,(e+.56)/10),r=e*6;h[r+0]=s+(l-s)*t,h[r+1]=1.2*(1-t)+.35*t+Math.sin(t*Math.PI)*d,h[r+2]=c+(u-c)*t,h[r+3]=s+(l-s)*n,h[r+4]=1.2*(1-n)+.35*n+Math.sin(n*Math.PI)*d,h[r+5]=c+(u-c)*n}r.arcGeom.getAttribute(`position`).needsUpdate=!0,r.arcLine.visible=!0,r.targetRingMesh.visible=!0,r.targetRingMesh.position.set(l,.066,u),r.targetRingMesh.scale.setScalar(Math.max(1.05,3*(1-e*.54))),r.targetRingMat.opacity=.55+e*.35,r.blastRingMesh.visible=!1}else{r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.shadowMesh.visible=!1;let a=e.reducedMotion?0:Math.sin(t*3.8+n*1.4)*.16;r.kegGroup.visible=!0,r.kegGroup.position.set(i.x,.44+a,i.z),r.kegGroup.rotation.set(Math.sin(t*2.4+n)*.12,t*.45+n,Math.cos(t*2.1+n)*.1);let o=Math.max(.1,i.fuseDurationSec??3.2),s=i.fuseRemainingSec??o,c=i.thrown?Math.max(.06,Math.min(1,1-s/o)):.35,l=.78+.36*Math.abs(Math.sin(t*(c>.72?36:18)+n))+c*.42;r.sparkCluster.scale.setScalar(l),r.sparkCluster.rotation.y=t*10.5+n,r.sparkMat.color.setHex(c>.8?0xfff8d0:0xffd040);let u=Math.max(2.8,i.blastRadius??6.2);r.blastRingMesh.visible=!0,r.blastRingMesh.position.set(i.x,.064,i.z),r.blastRingMesh.scale.set(u,u,1),r.blastRingMat.uniforms.uTime.value=t,r.blastRingMat.uniforms.uProgress.value=c,r.blastRingMat.uniforms.uIntensity.value=i.thrown?.96:.74}}Re=w;let T=e.bossHarpoon;if(T&&T.active&&T.phase===`reeling`){oe.set(T.bossX,1.45,T.bossZ),F.set(T.targetX,.78,T.targetZ),I.subVectors(F,oe);let e=I.length();if(e>.2){I.divideScalar(e),se.setFromUnitVectors(L,I),Be.visible=!0,Be.position.addVectors(oe,F).multiplyScalar(.5),Be.quaternion.copy(se),Be.scale.set(1.95,e,1.95),ze.emissiveIntensity=.58+.42*Math.sin(t*20),qe.visible=!0,qe.position.copy(F),qe.quaternion.copy(se),qe.scale.setScalar(1.15);let n=T.bossX-T.targetX,r=T.bossZ-T.targetZ,i=Math.hypot(n,r);if(i>2.2){let e=Math.max(4,Math.min(26,i-2.6)),a=n/i,o=r/i;et.visible=!0,et.position.set(T.targetX+a*(e*.5+1.2),.07,T.targetZ+o*(e*.5+1.2)),et.rotation.set(-Math.PI/2,0,Math.atan2(-a,-o)),et.scale.set(2.2,e*.5,1),$e.uniforms.uTime.value=t,$e.uniforms.uProgress.value=.5,$e.uniforms.uIntensity.value=.96}else et.visible=!1;Q.visible=!0,Q.position.set(T.targetX,.078,T.targetZ);let a=4.2+.35*Math.sin(t*10);Q.scale.set(a,a,1),tt.uniforms.uTime.value=t,tt.uniforms.uIntensity.value=1}else Be.visible=!1,qe.visible=!1,et.visible=!1,Q.visible=!1}else if(e.matriarchSnare?.active){Be.visible=!1,qe.visible=!1,et.visible=!1,Q.visible=!0,Q.position.set(e.matriarchSnare.x,.082,e.matriarchSnare.z);let n=5.35+.36*Math.sin(t*6.5);Q.scale.set(n,n,1),tt.uniforms.uTime.value=t,tt.uniforms.uIntensity.value=1}else Be.visible=!1,qe.visible=!1,et.visible=!1,Q.visible=!1;let E=e.matriarchPearlFlare;if(E&&E.active){nt.visible=!0;let e=Math.max(0,Math.min(1,E.progress)),n=e>.72?.2*Math.sin(t*24):.1*Math.sin(t*11),r=.78+e*.86+n;nt.position.set(E.x,E.y??3.65,E.z),nt.rotation.y=Math.sin(t*(.8+e*1.8))*.35,nt.scale.setScalar(r),rt.uniforms.uTime.value=t,rt.uniforms.uIntensity.value=.85+e*.55}else nt.visible=!1;if(dt>=0){if(dt+=n,dt>=ft)dt=-1,ut.visible=!1;else{let e=dt/ft,n=1-(1-e)*(1-e);ut.scale.setScalar(1.4+n*6.2),lt.uniforms.uTime.value=t,lt.uniforms.uLife.value=Math.max(0,1-e)}}bt.uniforms.uTime.value=t;let te=0;if(l)for(let e=0;e<u&&te<6;e++){let n=l[e];if(!(n.styleKind===`mortar_zone`||n.color===`deep_violet`&&n.shape===`ring`&&n.styleKind!==`tidal_crush_crater`))continue;let r=Math.max(0,Math.min(1,n.progress)),i=St[te++];if(r<.08){i.group.visible=!1;continue}let a=(r-.08)/.92,o=Math.max(.55,19.5*(1-a*a)),s=(1-a)*2.4*Math.cos(e*2.1),c=(1-a)*2.4*Math.sin(e*2.1);i.group.visible=!0,i.group.position.set(n.x+s,o,n.z+c),i.group.rotation.set(.14*(1-a),t*2.4+e,-.14*(1-a)),i.group.scale.setScalar(1.08),i.flame.scale.set(1,.88+.28*Math.sin(t*28+e),1),i.smokeA.scale.setScalar(.82+.16*Math.sin(t*16+e)),i.smokeB.scale.setScalar(.98+.18*Math.cos(t*14+e))}for(let e=te;e<6;e++)St[e].group.visible=!1;let ne=e.detachedHeadTrail;if(ne&&ne.length>=2){let e=Math.min(12,ne.length),n=ne.length-e,r=Ct;for(let t=0;t<12;t++){let i=t<e?n+t:ne.length-1,a=ne[i],o=ne[Math.max(0,i-1)],s=ne[Math.min(ne.length-1,i+1)],c=s.x-o.x,l=s.z-o.z,u=Math.hypot(c,l);u>.001?(c/=u,l/=u):(c=1,l=0);let d=-l,f=c,p=t/11,m=.42+p*1.15,h=.68+Math.sin(p*Math.PI)*.22,g=t*6;r[g+0]=a.x+d*m,r[g+1]=h,r[g+2]=a.z+f*m,r[g+3]=a.x-d*m,r[g+4]=h,r[g+5]=a.z-f*m}Et.getAttribute(`position`).needsUpdate=!0,Dt.uniforms.uTime.value=t,Dt.uniforms.uIntensity.value=.96,Ot.visible=!0}else Ot.visible=!1;if(Ft>=0){if(Ft+=n,Ft>=It)Ft=-1,Pt.visible=!1;else{let e=Ft/It,n=1-(1-e)*(1-e);Pt.scale.setScalar(1.4+n*3.8),Nt.uniforms.uTime.value=t,Nt.uniforms.uLife.value=Math.max(0,1-e)}}let D=e.boatBoost;if(Rt>0&&(Rt=Math.max(0,Rt-n)),D&&D.active||Rt>0){let e=D&&D.active?Math.max(0,Math.min(1,D.progress)):0,a=zt>0?Math.max(0,Math.min(1,Rt/zt)):0,o=Math.max(e,a),l=o>.25?.98:o/.25,u=D&&D.active?D.invulnerable?1:.88:Math.max(0,(a-.3)/.7)*.92,d=D?.perfect||Bt?1:0;if(At.visible=!0,At.position.set(r-s*3.8,.34,i-c*3.8),At.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),At.scale.set(3.4,5.8,1),kt.uniforms.uTime.value=t,kt.uniforms.uIntensity.value=l,kt.uniforms.uPerfect.value=d,Mt.visible=u>.02,Mt.visible&&(Mt.position.set(r+s*.35,.36,i+c*.35),Mt.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),Mt.scale.set(3.4,4.4,1),jt.uniforms.uTime.value=t,jt.uniforms.uIntensity.value=u,jt.uniforms.uPerfect.value=d),n>0&&o>.22&&(Lt+=n,Lt>=.045)){Lt=0;let e=-c,t=s,n=r-s*2.2,a=i-c*2.2,o=d>.5?0xffe066:5699327;H(n+e*1.15,.28,a+t*1.15,2,o,0xffffff,3.6,3.2,.72,.42),H(n-e*1.15,.28,a-t*1.15,2,o,0xffffff,3.6,3.2,.72,.42)}}else At.visible=!1,Mt.visible=!1,Bt=!1,Lt=0;e.vaneHomingPreviews!==void 0&&Za(e.vaneHomingPreviews,t,e.reducedMotion),e.vaneHomingBalls!==void 0&&Qa(e.vaneHomingBalls,t,e.reducedMotion),e.vaneDragonfire!==void 0&&$a(e.vaneDragonfire,t,n,e.reducedMotion),e.vaneFogSplit===void 0?qr>0&&to(null,t,n,e.reducedMotion):to(e.vaneFogSplit,t,n,e.reducedMotion),e.vaneSpookyChannel!==void 0&&no(e.vaneSpookyChannel,t,n,e.reducedMotion),_a.update(e.voltaicVisualState??null,e.voltaicAnchors??null,n,t,e.reducedMotion,e.boatX,e.boatZ);let O=e.playerSink;if(lr=0,O&&O.active){let r=Math.max(0,Math.min(1,O.progress)),i=O.heading??e.boatHeading??0,a=O.listSign??1,o=Math.cos(i),s=Math.sin(i),c=s,l=o,u=Math.max(3.8,O.hullLength*.96)*(.86+r*.66),d=Math.min(1,r*8),f=r>.88?Math.max(.35,1-(r-.88)/.18):1;Ht.visible=!0,Ht.position.set(O.x,.35,O.z),Ht.scale.set(u,u,1),Vt.uniforms.uTime.value=e.reducedMotion?.5:t,Vt.uniforms.uProgress.value=r,Vt.uniforms.uAlpha.value=d*f;let p=O.submergedShadowAlpha??0;Wt.visible=p>.02,Wt.visible&&(Wt.position.set(O.x,.335,O.z),Wt.rotation.set(-Math.PI/2,0,i),Wt.scale.set(Math.max(3.4,O.hullLength*.82),Math.max(3.4,O.hullLength*.82),1),Ut.uniforms.uAlpha.value=p);let m=O.geyserIntensity??0;Gt.visible=m>.03;let h=Math.max(1.25,O.hullLength*.28);if(Gt.visible){Gt.position.set(O.x-c*a*h,.18,O.z-l*a*h);let e=.72+m*.52,t=.32+m*.96;Gt.scale.set(e,t,e),qt.opacity=Math.min(.84,m*.88),Jt.opacity=Math.min(.9,m*.94)}let g=r<.14?Math.sin(Math.min(1,r/.14)*Math.PI):0;if(Qt.visible=g>.04,Qt.visible){Qt.position.set(O.x-c*a*(h*.65),.95,O.z-l*a*(h*.65));let e=.55+g*.95;Qt.scale.setScalar(e),Qt.rotation.y=i+r*4.5,Yt.opacity=Math.min(.92,g*.95)}let _=r<.76;for(let e=0;e<tn.length;e++){let t=tn[e];if(!_){t.mesh.visible=!1;continue}let n=((r*2.6+t.phase)%1+1)%1,i=1-Math.max(0,(r-.58)/.18),a=Math.sin(n*Math.PI)*.72*i;if(t.mesh.visible=a>.03,t.mesh.visible){let e=1.15+n*2.85+Math.max(0,r-.25)*.8,i=.42+n*1.05;t.mesh.position.set(O.x-o*(.25+n*.95)+t.driftX*n,e,O.z+s*(.25+n*.95)+t.driftZ*n),t.mesh.scale.setScalar(i),t.mat.opacity=a}}let v=r>=.16;if(sn.visible=v,v){let n=Math.min(1,(r-.16)/.18),u=Math.max(0,r-.34)*1.45,d=.75+(1.75+O.hullLength*.16)*(n*(2-n))+u,f=n<1?.95*(1-n)+.16*n+Math.sin(n*Math.PI)*1.15:.18+(e.reducedMotion?0:Math.sin(t*2.8+.7)*.08);sn.position.set(O.x-c*a*d-o*.7,f,O.z-l*a*d+s*.7),sn.rotation.set(n<1?n*2.6:e.reducedMotion?.12:Math.sin(t*2.2)*.18,i+.5+(e.reducedMotion?0:t*.18),n<1?n*1.9:e.reducedMotion?.08:Math.cos(t*2)*.16)}let y=r>=.2;if(yn.visible=y,y){let n=Math.min(1,(r-.2)/.18),u=Math.max(0,r-.38)*1.35,d=.8+(1.65+O.hullLength*.14)*(n*(2-n))+u,f=n<1?.9*(1-n)+.18*n+Math.sin(n*Math.PI)*.95:.18+(e.reducedMotion?0:Math.sin(t*3.1+2.1)*.07);yn.position.set(O.x+o*(1.2+u*.55)+c*a*(d*.55),f,O.z-s*(1.2+u*.55)+l*a*(d*.55)),yn.rotation.set(Math.PI*.5+(e.reducedMotion?0:Math.sin(t*2.5+1.1)*.18),i-.4+(e.reducedMotion?0:t*.22),n<1?n*3.2:e.reducedMotion?0:Math.cos(t*2.3)*.15)}let b=r>=.24,ee=Math.max(0,r-.24)*3.4;for(let n=0;n<$n.length;n++){let r=$n[n];if(r.mesh.visible=b,b){let i=1.15+ee*(.72+n%2*.35),a=e.reducedMotion?0:Math.sin(t*3.2+r.phase)*.08;r.mesh.position.set(O.x+r.dirX*i,.22+a,O.z+r.dirZ*i),r.mesh.rotation.set(e.reducedMotion?.06:Math.sin(t*2.6+r.phase)*.16,r.yaw0+(e.reducedMotion?0:t*.24*(n%2==0?1:-1)),e.reducedMotion?.04:Math.cos(t*2.3+r.phase)*.12)}}let x=O.anglerPhase===`floating`,S=O.anglerX??O.x,C=O.anglerZ??O.z,w=O.lifeRingSplashProgress??0;if(x){if(cr||(cr=!0,e.reducedMotion||H(S,.38,C,10,0xf6feff,6483199,4.6,4.2,.72,.34)),tr.visible=!0,tr.position.set(S,.36,C),tr.scale.set(2.45,2.45,1),er.uniforms.uProgress.value=w>0?w:1,er.uniforms.uTime.value=e.reducedMotion?.3:t,er.uniforms.uAlpha.value=.92,nr.visible=w>.01&&w<.92,nr.visible){let e=Math.sin(w*Math.PI);nr.position.set(S,.18,C),nr.scale.set(.75+w*.75,.35+e*1.15,.75+w*.75)}}else cr=!1,tr.visible=!1,nr.visible=!1;let T=.42;for(let n=0;n<ar.length;n++){let i=ar[n];if(r<T){i.mesh.visible=!1;continue}let a=(((r-T)*2.4+i.phase)%1+1)%1,o=Math.sin(a*Math.PI)*.95;if(i.mesh.visible=o>.05,i.mesh.visible){lr+=1;let r=e.reducedMotion?0:Math.sin(t*4.2+n*1.7)*.24,s=e.reducedMotion?0:Math.cos(t*3.8+n*1.3)*.24,c=i.spread*(.55+a*.85);i.mesh.position.set(O.x+Math.cos(i.ang)*c+r,.35+a*2.35,O.z+Math.sin(i.ang)*c+s);let l=i.radius*(.62+Math.sin(a*Math.PI)*.68);i.mesh.scale.setScalar(l),i.mat.uniforms.uAlpha.value=o}}if(!e.reducedMotion&&n>0&&(r<.62&&(or+=n,or>=.14&&(or=0,H(O.x,1.15,O.z,2,4937059,0xd8e8f4,2.2,3.8,1.15,.95))),r>=.14&&r<=.96&&(sr+=n,sr>=(r>=.68?.18:.1)))){sr=0;let e=.75+r*1.1;H(O.x+Math.sin(t*7.3)*e,.36,O.z+Math.cos(t*6.1)*e,r>=.68?2:3,0xf8ffff,7794431,2.2,3.2,.62,r>=.68?.38:.56)}}else{Ht.visible=!1,Wt.visible=!1,Gt.visible=!1,Qt.visible=!1,sn.visible=!1,yn.visible=!1,tr.visible=!1,nr.visible=!1;for(let e=0;e<tn.length;e++)tn[e].mesh.visible=!1;for(let e=0;e<$n.length;e++)$n[e].mesh.visible=!1;for(let e=0;e<ar.length;e++)ar[e].mesh.visible=!1;or=0,sr=0,cr=!1}me(n)}function io(){return{mounted:d,activeTelegraphs:U,activeMortarShells:fi,activeChainArcs:mi,activeBossCannonballs:J,activePlayerCannonballs:ke,activeBossThrownKegs:Re,bossHarpoonRopeVisible:Be.visible,matriarchSnareAuraVisible:Q.visible&&!Be.visible,matriarchPearlFlareVisible:nt.visible,activeVaneHomingPreviews:fr,activeVaneHomingBalls:xr,activeVaneDragonfireZones:Lr,vaneDragonfireWindupVisible:Sr.visible,vaneDragonfireBeamVisible:Or.visible,vaneFogSplitVisible:zr.visible,activeVaneCloneBursts:qr,vaneSpookyChannelVisible:Jr.visible||$r.visible,voltaicVfx:_a.getStats(),boatBoostVisible:At.visible,wakeSnapWaveVisible:Ai.visible,bountyBeaconVisible:Ii.visible,bountyArenaRingVisible:ua.visible,regionArenaBarrierVisible:va.visible,activeRegionArenaElements:Aa,regionArenaGlbsLoadedCount:ka.getLoadedAssetKeys().length,regionArenaLoadedAssetKeys:[...ka.getLoadedAssetKeys()],bountyArenaBuoyGlbLoaded:Ki,bountyArenaWrecksGlbLoaded:pa,bossAttachmentsVisible:ha.visible,bossAttachmentsGlbLoaded:ga.isGlbLoaded(),hitStopRemainingSec:Number(Fi.toFixed(4)),activeParticleCount:de,playerSinkFoamVisible:Ht.visible,playerSinkAnglerSplashVisible:tr.visible,playerSinkGlossyBubblesActive:lr,playerSinkPropsVisible:sn.visible&&yn.visible}}function ao(){m=!0,ga.dispose(),_a.dispose(),ae(a,!0),_.dispose(),b.dispose(),C.dispose(),T.dispose(),E.dispose(),Dn.dispose(),Ln.dispose(),Ut.dispose(),Kt.dispose(),qt.dispose(),Jt.dispose(),Yt.dispose(),en.dispose();for(let e=0;e<tn.length;e++)tn[e].mat.dispose();rn.dispose(),an.dispose(),on.dispose(),cn.dispose(),ln.dispose(),un.dispose(),xn.dispose(),Sn.dispose(),er.dispose(),rr.dispose(),ir.dispose();for(let e=0;e<ar.length;e++)ar[e].mat.dispose();ne.dispose(),k.dispose(),re.dispose(),N.dispose(),ie.dispose(),ge.dispose(),_e.dispose(),ve.dispose(),be.dispose(),K.dispose(),Ce.dispose(),Y.dispose(),we.dispose(),Te.dispose(),Ee.dispose(),Hi.dispose(),ca.dispose(),ta.dispose(),na.dispose(),ra.dispose(),ia.dispose(),$i.dispose(),ea.dispose(),je.dispose(),Ne.dispose(),X.dispose(),Ie.dispose(),Ue.dispose(),We.dispose(),Ge.dispose(),Ke.dispose(),pt.dispose(),mt.dispose(),ht.dispose(),gt.dispose(),_t.dispose(),Et.dispose(),$.dispose(),mr.dispose(),gr.dispose(),Ar.dispose(),Mr.dispose(),Pr.dispose(),Fr.dispose(),Wr.dispose(),Sa.dispose(),ya.dispose(),ba.dispose(),xa.dispose(),ka.dispose(),d=!1}return{root:a,update:ro,updateAdmiralVaneHomingPreviews:Za,updateAdmiralVaneHomingSalvo:Qa,updateAdmiralVaneDragonfire:$a,updateAdmiralVaneFogSplitAndBursts:to,triggerAdmiralVaneCloneBurst:eo,updateAdmiralVaneSpookyChannel:no,consumeHitStopDt:Na,triggerBroadsideBurst:Pa,triggerRamProwImpact:Fa,launchMortarShell:Ia,triggerChainLightning:La,triggerEmpShockwave:Ra,triggerPearlSiphonBlast:za,triggerPlayerHullImpact:Ba,triggerWakeSnap:Ha,triggerPerfectWake:Ua,triggerBreakHitStop:Wa,triggerPartBreakBurst:Ga,triggerSequentialBroadsideMuzzle:Ka,triggerWaterGeyser:qa,triggerHarpoonSnapBurst:Ja,triggerBoatBoost:Ya,triggerDodgeEvadeBurst:Xa,triggerPlayerBoatSinkBurst:Va,getStats:io,dispose:ao}}var er={captain_barnacle:new URL(new URL(`boss_captain_barnacle-BvDyl7aN.glb`,import.meta.url).href,``+import.meta.url).href,coral_matriarch:new URL(new URL(`boss_coral_matriarch-CBeLQVVQ.glb`,import.meta.url).href,``+import.meta.url).href,admiral_vane:new URL(new URL(`boss_admiral_vane-DWbVXjZJ.glb`,import.meta.url).href,``+import.meta.url).href,voltaic_leviathan:new URL(new URL(`boss_voltaic_leviathan-CVg0R7KX.glb`,import.meta.url).href,``+import.meta.url).href,dread_empress_morgana:new URL(new URL(`boss_dread_empress_morgana-CDcGOZOk.glb`,import.meta.url).href,``+import.meta.url).href,charybdis_prime:new URL(new URL(`boss_charybdis_prime-OtrIhWTm.glb`,import.meta.url).href,``+import.meta.url).href},tr={captain_barnacle:{isShip:!0,scale:1.12,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},coral_matriarch:{isShip:!1,scale:1.18,headingOffsetRad:Math.PI/2,idleClip:`Idle_Bob`,defeatClip:`Defeat_Submerge`,channelClip:`Channel_PearlSiphon`},admiral_vane:{isShip:!0,scale:1.1,headingOffsetRad:0,idleClip:`Idle_Sail`,broadsideClip:`Broadside_Salvo`,dragonfireClip:`Dragonfire_Breath`,fogLeapClip:`Fog_Leap`,channelClip:`Channel_Soulfire`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Sink`},voltaic_leviathan:{isShip:!1,scale:1.34,headingOffsetRad:Math.PI/2,idleClip:`Idle_Swim`,arcBreathClip:`Attack_ArcBreath`,stormSurgeClip:`Attack_StormSurge`,tempestCoilsClip:`Attack_TempestCoils`,channelClip:`Channel_MaelstromNova`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Dive`},dread_empress_morgana:{isShip:!0,scale:1.08,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},charybdis_prime:{isShip:!1,scale:1.16,headingOffsetRad:Math.PI/2,idleClip:`Swim_Stalk`,defeatClip:`Defeat_Dive`,channelClip:`Core_Channel`}},nr=.28,rr=.56,ir=2.08,ar=13.8,or=.75,sr=2,cr={whip:new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,grab:new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href},lr=I(e=>{let n=cr[e];if(!n)return Promise.resolve(null);let r=oe({priority:`normal`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;P(r),r.traverse(e=>{if(!(e instanceof A))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>nr&&(r.metalness=nr,r.roughness=Math.max(.42,r.roughness))}}),F(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})}),ur=I(e=>{let n=er[e];if(!n)return Promise.resolve(null);let r=oe({priority:`high`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;P(r),r.traverse(e=>{if(!(e instanceof A))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>nr&&(r.metalness=nr,r.roughness=Math.max(.42,r.roughness))}}),F(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})});function dr(e){return e.trim().toLowerCase().replace(/^(attach|weakpoint)_/,``).replace(/_\d+$/,``).replace(/[^a-z0-9]/g,``)}function fr(e,n){let r=de(n.scene);P(r);let i=[],a=new Map,o=null,s=null,c=null,l=null,u=null,d=null,f=null,p=null,m=0;r.traverse(n=>{if(n.type===`Bone`){m+=1,n.name===`Bone_PearlEye`?o=n:n.name===`Bone_JawMouth`?s=n:n.name===`Bone_LanternMast`?c=n:n.name===`Bone_SternLantern`?l=n:n.name===`Head`?u=n:n.name===`Jaw_Lower`?d=n:n.name===`Dorsal_Crest`?f=n:n.name===`Tail_Fluke`&&(p=n);return}if(n instanceof _&&(n.frustumCulled=!1),n.name&&n.name.toLowerCase().startsWith(`weakpoint_`)&&!(n.parent?.name&&n.parent.name.toLowerCase().startsWith(`weakpoint_`)&&n.parent.type!==`Bone`)){let e=dr(n.name),t=a.get(e);t?t.push(n):a.set(e,[n])}if(!(n instanceof A))return;let r=(Array.isArray(n.material)?n.material:[n.material]).map(n=>{if(n instanceof t){let t=n.clone(),r=t.name.toLowerCase(),a=r.includes(`voltaic_fin_`)||r.includes(`voltaic_storm_horns`),o=r.includes(`voltaic_body_scales`)||r.includes(`voltaic_head_armor`),s=r.includes(`voltaic_amber_eyes`),c=r.includes(`voltaic_belly_plates`)||r.includes(`voltaic_ivory_fangs`);return e===`voltaic_leviathan`&&(o||a?(t.color.multiplyScalar(1.38),t.color.lerp(new v(2673906),a?.28:.22),t.roughness=Math.min(t.roughness,.44)):c&&(t.color.multiplyScalar(1.32),t.color.lerp(new v(0xa8f4ff),.16),t.roughness=Math.min(t.roughness,.46)),t.metalness>nr&&(t.metalness=nr)),t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity,__isPearlEye:r.includes(`pearl_eye`),__isEmeraldGlow:r.includes(`emerald_glow`),__isVoltaicFin:a,__isVoltaicBodyGlow:o,__isVoltaicEye:s,__isVoltaicPaleAccent:c},i.push(t),t}return n});n.material=Array.isArray(n.material)?r:r[0]});let h=new C(r),g=new Map,y=new Map,b=[];for(let e=0;e<n.animations.length;e++){let t=n.animations[e];g.set(t.name,h.clipAction(t)),y.set(t.name,Math.max(.05,t.duration)),b.push(t.name)}return{bossId:e,root:r,mixer:h,actions:g,clipDurations:y,clipNames:b,materials:i,weakpointNodes:a,pearlEyeBone:o,jawMouthBone:s,lanternMastBone:c,sternLanternBone:l,voltaicHeadBone:u,voltaicJawBone:d,voltaicDorsalCrestBone:f,voltaicTailFlukeBone:p,boneCount:m,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function $(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(r.timeScale&&r.timeScale>0?r.timeScale:1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(k,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(re,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function pr(e,t=.05){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function mr(n={}){let r=new i;r.name=`bounty-bosses-3d-root`,r.visible=!1;let o=new i;o.name=`bounty-boss-rig-holder`,r.add(o);let s=new a(0xc2f8ff,0,26,1.45);s.name=`voltaic-leviathan-hero-light`,s.visible=!1,s.castShadow=!1,r.add(s);let l=new i;l.name=`matriarch-outer-tentacle-holder`,l.visible=!1,r.add(l);let u=new i;u.name=`matriarch-snare-grab-holder`,u.visible=!1,r.add(u);let d=!1,f=null,m=null,g=1.4,_=null,ee=!1,x=0,S=0,C={x:0,z:0};function w(e){let t=new v(2067080),n=new v(0xd86c72);for(let r=0;r<e.materials.length;r++){let i=e.materials[r],a=i.name.toLowerCase();a.includes(`sucker`)||a.includes(`coral`)||a.includes(`tip`)?i.color.lerp(n,.38):i.color.lerp(t,.36),i.metalness>nr&&(i.metalness=nr),i.roughness=Math.max(.42,i.roughness)}}function T(){le||d||(d=!0,lr.load(`whip`).then(e=>{if(!e||le)return;let t=fr(`coral_matriarch`,e);w(t),l.add(t.root),f=t;let n=t.actions.get(`Whip_Attack`)??t.actions.values().next().value??null;n&&(n.enabled=!0,n.setLoop(k,1),n.clampWhenFinished=!0,n.play(),m=n,g=t.clipDurations.get(`Whip_Attack`)??Math.max(.4,n.getClip().duration)),ie(l,!0)}),lr.load(`grab`).then(e=>{if(!e||le)return;let t=fr(`coral_matriarch`,e);w(t),u.add(t.root),_=t,ie(u,!0)}))}let E=new i;E.name=`barnacle-detached-ironjaw-head`,E.visible=!1,r.add(E);let te=new i;te.name=`barnacle-detached-ironjaw-pivot`,E.add(te);let ne=new j(.68,3,12,1,!0),D=new c({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new v(0xfff5c0)},uColorMid:{value:new v(0xff7d1e)},uColorEdge:{value:new v(0xd8320c)}},vertexShader:`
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
    `}),O=new A(ne,D);O.name=`detached-ironjaw-thruster`,O.rotation.z=Math.PI/2,O.position.set(-2.05,.05,0),E.add(O);let re=new j(.36,1.95,10,1,!0),N=new c({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new v(0xffffff)},uColorMid:{value:new v(0xffe066)},uColorEdge:{value:new v(0xff6a18)}},vertexShader:D.vertexShader,fragmentShader:D.fragmentShader}),P=new A(re,N);P.name=`detached-ironjaw-thruster-core`,P.rotation.z=Math.PI/2,P.position.set(-1.55,.05,0),E.add(P);let oe=new e(.11,6,5),F=new p({color:0xffd858,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),I=Array.from({length:4},(e,t)=>{let n=new A(oe,F);return n.name=`detached-ironjaw-spark-${t}`,E.add(n),n}),L=new y(.46,.09,8,18),se=new p({color:0xffd65c,transparent:!0,opacity:.72,blending:2,depthWrite:!1}),R=new A(L,se);R.name=`detached-ironjaw-thruster-ring`,R.rotation.y=Math.PI/2,R.position.set(-.78,.05,0),E.add(R);let ce=!1;function z(e){if(ce)return;let n=null;if(e.scene.traverse(e=>{n||e.name&&e.name.toLowerCase().startsWith(`weakpoint_coralram`)&&e.type!==`Bone`&&(n=e)}),!n)return;e.scene.updateMatrixWorld(!0);let r=n,a=new i;if(r.traverse(e=>{if(!(e instanceof A))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.emissive.setHex(0xff5a1f),t.emissiveIntensity=.24,t}return e}),r=new A(e.geometry,Array.isArray(e.material)?n:n[0]);r.name=`detached-${e.name}`,r.castShadow=!1,r.receiveShadow=!1,r.matrixAutoUpdate=!0,e.updateWorldMatrix(!0,!1),r.position.setFromMatrixPosition(e.matrixWorld),r.quaternion.setFromRotationMatrix(e.matrixWorld),r.scale.setFromMatrixScale(e.matrixWorld),a.add(r)}),a.children.length===0)return;let o=new b().setFromObject(a),s=new M;o.getCenter(s),a.position.sub(s),te.add(a),ce=!0,ie(E,!0)}let B=!1,le=!1,de=new Set,fe=new Map,V=null,pe=new h(4.8,8.6);function H(){return new c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
      `})}let me=Array.from({length:sr},(e,t)=>{let n=new i;n.name=`admiral-vane-clone-${t}`,n.visible=!1;let a=H(),o=new A(pe,a);return o.name=`admiral-vane-clone-wake-${t}`,o.rotation.set(-Math.PI/2,0,-Math.PI/2),o.position.set(-5.4,.064,0),o.renderOrder=3,o.castShadow=!1,o.receiveShadow=!1,n.add(o),r.add(n),{holder:n,wakeMesh:o,wakeMat:a,rig:null,lastAnimState:`idle`}}),he=0,U=!1,ge=0;function W(){he=0;for(let e=0;e<me.length;e++)me[e].holder.visible=!1}function _e(e){if(e.rig)return e.rig;if(!V||le)return null;let t=fr(`admiral_vane`,V);return t.root.visible=!0,e.holder.add(t.root),e.rig=t,$(t,tr.admiral_vane.idleClip,0,{loop:`repeat`,forceRestart:!0}),ie(e.holder,!0),t}let G=null,ve=null,ye=0,be=!1,xe=-1,K=-1,q=!1,Se=!1,J=null,Ce=0,Y={x:0,z:0,heading:0},we=null,Te=0,Ee=new v(0xffb892),De=new v(0xffd65c),Oe=new v(0xfff2b8),ke=new v(4390840),Ae=new v(4650751),je=new v(4650751),Me=new v(0xffca3a),Ne=new v(4117744),Pe=2.15,X=new v,Fe=new M,Ie=new M;function Z(e,t=0,n=0,r=0,i=0,a=null){if(!e||i<=.01){s.visible=!1,s.intensity=0;return}s.visible=!0;let o=Math.cos(r),c=-Math.sin(r);s.position.set(t-2.4+o*1.4,7.6,n+4.2+c*1.4),s.intensity=i,a===`amber_channel`?s.color.setHex(0xffeab8):a===`violet_coils`?s.color.setHex(0xdcc8ff):a===`coral_attack`?s.color.setHex(0xd8f4ff):s.color.setHex(0xc4f8ff)}function Le(){if(B||le)return;let e=n.getSeaDynamicGroup?.();e&&(e.add(r),B=!0)}function Re(e){le||fe.has(e)||de.has(e)||(de.add(e),ur.load(e).then(t=>{if(!t||le)return;e===`admiral_vane`&&(V=t);let n=fr(e,t);n.root.visible=!1,o.add(n.root),fe.set(e,n),e===`captain_barnacle`&&z(t),ie(r,!0)}))}function ze(e){let t=null;return fe.forEach((n,r)=>{let i=r===e;n.root.visible=i,i&&(t=n)}),t}function Be(e,t){return e===`break_dim`?{hex:3577520,intensity:.55+.1*Math.sin(t*5)}:e===`amber_channel`?{hex:0xffd24c,intensity:3.15+.42*Math.sin(t*14)}:e===`violet_coils`?{hex:0xc26eff,intensity:2.85+.38*Math.sin(t*11)}:e===`coral_attack`?{hex:0xff6256,intensity:2.75+.36*Math.sin(t*12)}:{hex:4650751,intensity:2.15+.24*Math.sin(t*4.8)}}function Ve(e,t,n,r,i=0,a=0,o=null,s=.016){let c=Math.max(0,Math.min(1,t)),l=n?.08+.05*Math.sin(r*9):0;if(o){let e=Be(o,r);je.setHex(e.hex);let t=Math.min(1,Math.max(.08,s*6.5));Ae.lerp(je,t),Pe+=(e.intensity-Pe)*t}for(let t=0;t<e.materials.length;t++){let n=e.materials[t],s=Number(n.userData.__baseEmissiveHex??0),u=Number(n.userData.__baseEmissiveIntensity??0),d=s===0?0:u;if(o&&(n.userData.__isVoltaicFin||n.userData.__isVoltaicBodyGlow)){if(c>.04)n.emissive.copy(Ee),n.emissiveIntensity=Math.max(d,1.85+c*1.1);else{n.emissive.copy(Ae);let e=n.userData.__isVoltaicFin?1.15:.96;n.emissiveIntensity=Math.max(.45,Pe*e)}}else if(o&&n.userData.__isVoltaicEye)n.emissive.copy(c>.04?Ee:Me),n.emissiveIntensity=o===`break_dim`?.85:2.85+.45*Math.sin(r*9);else if(o&&n.userData.__isVoltaicPaleAccent)c>.04?(n.emissive.copy(Ee),n.emissiveIntensity=.55+c*.45):(n.emissive.copy(Ne),n.emissiveIntensity=o===`break_dim`?.14:.34);else if(n.userData.__isPearlEye&&i>.05){n.emissive.copy(Oe);let e=i>=1.5?2.6+.75*Math.sin(r*14):1.05+.35*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else if(n.userData.__isEmeraldGlow&&a>.05&&c<=.04){n.emissive.copy(ke);let e=a>=1.5?1.95+.55*Math.sin(r*12):1.15+.3*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else c>.04?(n.emissive.copy(Ee),n.emissiveIntensity=Math.max(d,c*.35)):l>.02?(n.emissive.copy(De),n.emissiveIntensity=Math.max(d,l)):(X.setHex(s),n.emissive.copy(X),n.emissiveIntensity=u)}}function He(e,t){let n=[],r=new Set,i=0;for(let e=0;e<t.parts.length;e++){let n=t.parts[e];n.destroyed&&(i+=1,r.add(dr(n.meshKey)),r.add(dr(n.id)))}let a=t.parts.length>0&&i===t.parts.length;return e.weakpointNodes.forEach((i,o)=>{let s=r.has(o);!s&&e.bossId===`captain_barnacle`&&o===`coralram`&&t.detachedHead?.launchedOnce&&(s=!0),!s&&e.bossId===`coral_matriarch`&&o===`matriarchcrown`&&(s=a),!s&&r.size>0&&r.forEach(e=>{e&&(o.includes(e)||e.includes(o))&&(s=!0)});for(let e=0;e<i.length;e++)i[e].visible=!s,s&&n.push(i[e].name.replace(/_\d+$/,``))}),n}let Ue=[];function We(e){if(le)return;Le();let t=e.reducedMotion?0:Math.min(.08,Math.max(0,e.dt));if(!e.aboard)r.visible=!1,Z(!1),E.visible=!1,l.visible=!1,u.visible=!1,W(),U=!1,J=null,G=null,ve=null;else if(ge=e.elapsedSec,e.fight&&e.fight.status===`active`){let n=e.fight;J=null;let i=ve===n.bossId;ve=null,(G!==n.bossId||i)&&(G=n.bossId,Se=i,be=!1,ye=0,K=-1,q=!1,we=null,Te=0,Ue=[]),Re(n.bossId),n.bossId===`coral_matriarch`&&T();let a=ze(n.bossId),s=tr[n.bossId];if(r.visible=!!a,!a){Z(!1);return}let c=n.bossId===`voltaic_leviathan`?rr:0;if(o.position.set(e.bossX,c,e.bossZ),o.rotation.set(0,e.bossHeading+s.headingOffsetRad,0),o.scale.setScalar(s.scale),n.bossId===`coral_matriarch`&&n.matriarchOuterTentacle.active&&f){let e=n.matriarchOuterTentacle;l.visible=!0,l.position.set(e.x,0,e.z),l.rotation.set(0,e.angle+Math.PI/2,0);let r=Math.max(.75,Math.min(1.5,e.length/ar));l.scale.set(1.04,1.04,r);let i=e.modeDurationSec>0?Math.max(0,Math.min(1,e.modeTimerSec/e.modeDurationSec)):1,a=e.mode===`telegraph`?i*.61:e.mode===`slam`?.61+i*.21:.82+i*.18;m&&(m.time=a*g,f.mixer.update(0),t>0&&(f.mixerTime+=t))}else l.visible=!1;if(n.bossId===`coral_matriarch`&&_){let r=n.matriarchSnare,i=r.active,a=r.breakBurstSeq>x;x=r.breakBurstSeq,i&&!ee?(S=0,$(_,`Grab_Constrict`,.12,{loop:`repeat`,forceRestart:!0})):(!i&&ee||a)&&(S=or,$(_,`Grab_Break`,.08,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})),ee=i,i?C={x:e.playerX??r.anchorX,z:e.playerZ??r.anchorZ}:S>0&&(S=Math.max(0,S-t));let o=i||S>0;u.visible=o,o&&(u.position.set(C.x,0,C.z),!e.reducedMotion&&i&&(u.rotation.y+=t*.45),t>0&&(_.mixer.update(t),_.clipElapsed+=t,_.mixerTime+=t))}else u.visible=!1,ee=!1,S=0;if(n.bossId===`captain_barnacle`&&n.detachedHead?.active&&ce){let t=n.detachedHead,r=e.reducedMotion?0:e.elapsedSec,i=t.mode===`stunned`,a=t.mode===`lunge`,o=e.reducedMotion?0:Math.sin(r*(i?24:14))*(i?.08:.14),c=e.reducedMotion?0:Math.sin(r*(a?28:18)),l=i?Math.sin(r*22)*.34:c*.14;E.visible=!0,E.position.set(t.x,(i?.62:.82)+o,t.z),E.rotation.set(i?.18:0,t.heading,l),E.scale.setScalar(s.scale*(a?1.24:1.18)),te.scale.set(1+Math.abs(c)*(a?.14:.08),1+c*(a?.15:.09),1);let u=i?.3:a?1.42:1,d=(.82+.28*Math.sin(r*28))*u;O.scale.set(.9+d*.18,.85+d*.45,.9+d*.18),P.scale.set(.85+d*.16,.82+d*.4,.85+d*.16),D.uniforms.uTime.value=r,D.uniforms.uIntensity.value=i?.45+.3*Math.abs(Math.sin(r*22)):Math.min(1.15,.8+d*.25),D.uniforms.uColorMid.value.setHex(i?4909311:0xff7d1e),D.uniforms.uColorEdge.value.setHex(i?1476824:0xd8320c),N.uniforms.uTime.value=r,N.uniforms.uIntensity.value=i?.4:.92,N.uniforms.uColorMid.value.setHex(i?0xc2f9ff:0xffe066),F.color.setHex(i?5698815:0xffdc5c);for(let e=0;e<I.length;e++){let t=((r*2.8+e*.25)%1+1)%1,n=I[e],i=e*1.7+r*5;n.position.set(-1.05-t*2.4,.05+Math.sin(i)*(.28+t*.42),Math.cos(i)*(.28+t*.42)),n.scale.setScalar((1-t)*(a?1.25:.95))}se.color.setHex(i?4909311:0xffd65c),R.scale.setScalar(.92+d*.18)}else E.visible=!1;Ue=He(a,n),n.bossId===`admiral_vane`?(U=Ue.some(e=>e.toLowerCase().includes(`lanternmast`)),U&&W()):(U=!1,he>0&&W());let d=n.bossId===`coral_matriarch`?n.bossMoveMode===`channel`?2:n.isBroken||n.matriarchCrownBroken?1.15:0:0,p=n.bossId===`admiral_vane`?n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`?2:n.activeAttackKey===`dragonfire_breath`?1.6:.45:0,h=n.bossId===`voltaic_leviathan`?ue(n)?.emissiveTint??(n.isBroken?`break_dim`:`cyan_idle`):null;if(n.bossId===`voltaic_leviathan`){let t=n.isBroken?34:52+6*Math.sin(e.elapsedSec*5.2);Z(!0,e.bossX,e.bossZ,e.bossHeading,t,h)}else Z(!1);if(Ve(a,e.hitFlash,n.isBroken||n.staggerRemainingSec>0,e.elapsedSec,d,p,h,t>0?t:.016),we&&Te>0){if(Te=Math.max(0,Te-t),a.currentClip!==we){let e=we.includes(`Idle`)||we.includes(`Swim`)||we.includes(`Channel`)||we.includes(`Torpedo`)||we.includes(`Stun`)||we.includes(`Flail`);$(a,we,.14,{loop:e?`repeat`:`once`,clampWhenFinished:!e,forceRestart:!0})}Te<=0&&(we=null),t>0&&(a.mixer.update(t),a.clipElapsed+=t,a.mixerTime+=t);return}let v=n.isBroken||n.staggerRemainingSec>0,y=e.hitFlash>.62&&ye<=.62,b=e.salvoPulseSeq??-1,w=b>xe&&xe>=0,ne=n.animActionSeq??0,k=ne>K&&ne>0;if(ye=e.hitFlash,xe=b,K=ne,n.bossMoveMode!==`telegraph`&&(q=!1),!Se)Se=!0,a.actions.has(`Emerge`)?$(a,`Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):$(a,s.idleClip,0,{loop:`repeat`,forceRestart:!0});else if(a.currentClip!==`Emerge`||pr(a,.06)){if(n.bossId===`admiral_vane`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(v)$(a,s.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`)$(a,s.channelClip,.18,{loop:`repeat`});else if(k&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===s.idleClip||n.animAction===s.channelClip||n.animAction===(s.breakClip??`Break_Stun`);$(a,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else y&&!t?$(a,s.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===(s.hitClip??`Hit_Recoil`)||a.currentClip===(s.broadsideClip??`Broadside_Salvo`)||a.currentClip===(s.dragonfireClip??`Dragonfire_Breath`)||a.currentClip===(s.fogLeapClip??`Fog_Leap`))&&!pr(a,.05)||(n.activeAttackKey===`dragonfire_breath`&&a.currentClip!==(s.dragonfireClip??`Dragonfire_Breath`)?$(a,s.dragonfireClip??`Dragonfire_Breath`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):n.activeAttackKey===`phantom_fog_leap`&&a.currentClip!==(s.fogLeapClip??`Fog_Leap`)?$(a,s.fogLeapClip??`Fog_Leap`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):w||n.bossMoveMode===`telegraph`&&!q&&n.activeAttackKey===`phantom_broadside_salvo`?(n.bossMoveMode===`telegraph`&&(q=!0),$(a,s.broadsideClip??`Broadside_Salvo`,.12,{loop:`once`,forceRestart:w,timeScale:e})):$(a,s.idleClip,.22,{loop:`repeat`}))}else if(s.isShip){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||n.bossMoveMode===`keg_drop`);if(v)$(a,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||k&&n.animAction===`Jaw_Lunge`))$(a,`Jaw_Lunge`,.1,{loop:`once`,forceRestart:k,timeScale:e});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`keg_drop`||k&&n.animAction===`Keg_Drop`))$(a,`Keg_Drop`,.1,{loop:`once`,forceRestart:k,timeScale:e});else if(y&&!t)$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0});else if(a.currentClip!==`Hit_Recoil`||pr(a,.05)){if(n.bossMoveMode===`channel`)$(a,`Channel_Attack`,.18,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&k&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===`Channel_Attack`||n.animAction===`Break_Stun`||n.animAction===`Idle_Sail`?`repeat`:`once`;$(a,n.animAction,.12,{loop:t,forceRestart:!0,timeScale:e})}else(a.currentClip===`Jaw_Lunge`||a.currentClip===`Keg_Drop`||a.currentClip===`Broadside_Salvo`)&&!pr(a,.05)||(w||n.bossId!==`captain_barnacle`&&n.bossMoveMode===`telegraph`&&!q?(n.bossMoveMode===`telegraph`&&(q=!0),$(a,`Broadside_Salvo`,.12,{loop:`once`,forceRestart:w,timeScale:e})):$(a,`Idle_Sail`,.22,{loop:`repeat`}))}}else if(n.bossId===`coral_matriarch`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(v)$(a,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(a,`Channel_PearlSiphon`,.18,{loop:`repeat`});else if(k&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===`Idle_Bob`||n.animAction===`Channel_PearlSiphon`||n.animAction===`Break_Stun`,r=n.animAction===`Tidal_Crush`?.12:.1;$(a,n.animAction,r,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else y&&!t?$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===`Hit_Recoil`||a.currentClip===`Tentacle_Whip`||a.currentClip===`Snare_Grasp`||a.currentClip===`Tidal_Crush`)&&!pr(a,.05)||$(a,`Idle_Bob`,.22,{loop:`repeat`})}else if(n.bossId===`voltaic_leviathan`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`charge`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(n.isBroken)$(a,s.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(a,s.channelClip,.18,{loop:`repeat`});else if(k&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===s.idleClip||n.animAction===s.channelClip||n.animAction===(s.breakClip??`Break_Stun`);$(a,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else y&&!t?$(a,s.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===(s.hitClip??`Hit_Recoil`)||a.currentClip===(s.arcBreathClip??`Attack_ArcBreath`)||a.currentClip===(s.stormSurgeClip??`Attack_StormSurge`)||a.currentClip===(s.tempestCoilsClip??`Attack_TempestCoils`))&&!pr(a,.05)||(n.activeAttackKey===`voltaic_coil_cage`&&a.currentClip!==(s.stormSurgeClip??`Attack_StormSurge`)?$(a,s.stormSurgeClip??`Attack_StormSurge`,.1,{loop:`repeat`,timeScale:e}):n.activeAttackKey===`voltaic_spiral_barrage`&&a.currentClip!==(s.arcBreathClip??`Attack_ArcBreath`)?$(a,s.arcBreathClip??`Attack_ArcBreath`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_wave_curtain`&&a.currentClip!==(s.tempestCoilsClip??`Attack_TempestCoils`)?$(a,s.tempestCoilsClip??`Attack_TempestCoils`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_ring_pulse`&&a.currentClip!==s.channelClip?$(a,s.channelClip,.12,{loop:`repeat`,timeScale:e}):$(a,s.idleClip,.22,{loop:`repeat`}))}else v?be?(a.currentClip===`Stun_Roll_Enter`&&pr(a,.05)||a.currentClip!==`Stun_Roll_Enter`)&&$(a,`Stun_Flail`,.14,{loop:`repeat`}):$(a,`Stun_Roll_Enter`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):be?$(a,`Stun_Recover`,.12,{loop:`once`,forceRestart:!0}):a.currentClip===`Stun_Recover`&&!pr(a,.06)||(y&&n.bossMoveMode!==`charge`?$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):a.currentClip===`Hit_Recoil`&&!pr(a,.05)||(n.bossMoveMode===`charge`?$(a,`Charge_Torpedo`,.08,{loop:`repeat`}):n.bossMoveMode===`telegraph`?$(a,`Charge_Telegraph`,.12,{loop:`once`,clampWhenFinished:!0}):n.bossMoveMode===`channel`?$(a,s.channelClip,.18,{loop:`repeat`}):$(a,`Swim_Stalk`,.22,{loop:`repeat`})))}be=v,t>0&&(a.mixer.update(t),a.clipElapsed+=t,a.mixerTime+=t)}else if(E.visible=!1,l.visible=!1,u.visible=!1,ee=!1,S=0,W(),U=!1,J){ve=null;let n=ze(J),i=tr[J];if(!n){J=null,r.visible=!1,Z(!1);return}r.visible=!0;let a=Math.max(0,1-Ce/.9),s=J===`voltaic_leviathan`?rr*a:0;o.position.set(Y.x,s,Y.z),o.rotation.set(0,Y.heading+i.headingOffsetRad,0),o.scale.setScalar(i.scale),J===`voltaic_leviathan`?Z(a>.02,Y.x,Y.z,Y.heading,34*a,`break_dim`):Z(!1),Ve(n,0,!1,e.elapsedSec,0,0,J===`voltaic_leviathan`?`break_dim`:null,t>0?t:.016),n.currentClip!==i.defeatClip&&$(n,i.defeatClip,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),t>0&&(n.mixer.update(t),n.clipElapsed+=t,n.mixerTime+=t,Ce+=t),Ce>=ir&&(J=null,G=null,r.visible=!1,Z(!1))}else if(e.patrol){let n=e.patrol;W(),U=!1,Re(n.bossId);let i=ze(n.bossId),a=tr[n.bossId];if(G=n.bossId,ve=n.bossId,r.visible=!!i,!i){Z(!1);return}let s=n.bossId===`voltaic_leviathan`?rr:0;o.position.set(n.x,s,n.z),o.rotation.set(0,n.heading+a.headingOffsetRad,0),o.scale.setScalar(a.scale),n.bossId===`voltaic_leviathan`?Z(!0,n.x,n.z,n.heading,28,`cyan_idle`):Z(!1),i.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),Ue=[],Ve(i,0,!1,e.elapsedSec,0,0,n.bossId===`voltaic_leviathan`?`cyan_idle`:null,t>0?t:.016),i.currentClip!==a.idleClip&&$(i,a.idleClip,.22,{loop:`repeat`}),t>0&&(i.mixer.update(t),i.clipElapsed+=t,i.mixerTime+=t)}else ve=null,G=null,r.visible=!1,Z(!1)}function Ge(e,t,n,r){if(le)return;Re(e),J=e,G=e,ve=null,Ce=0,Y={x:t,z:n,heading:r};let i=ze(e);i&&$(i,tr[e].defeatClip,.1,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})}function Ke(e,t=2){let n=G??J;if(!n)return!1;let r=fe.get(n);if(!r||!r.actions.has(e))return!1;we=e,Te=Math.max(.2,t);let i=e.includes(`Idle`)||e.includes(`Swim`)||e.includes(`Channel`)||e.includes(`Torpedo`)||e.includes(`Stun`)||e.includes(`Flail`);return $(r,e,.1,{loop:i?`repeat`:`once`,clampWhenFinished:!i,forceRestart:!0}),!0}function qe(){G=null,ve=null,J=null,we=null,Te=0,K=-1,q=!1,Ue=[],E.visible=!1,l.visible=!1,u.visible=!1,ee=!1,S=0,W(),U=!1,Z(!1),r.visible=!1}function Je(){let e=G??J,t=e?fe.get(e)??null:null;return{mounted:B,visible:r.visible&&!!t,patrolling:!!(ve&&r.visible&&t),activeBossId:e,glbLoaded:!!t,loadedBossIds:Array.from(fe.keys()),currentClip:t?.currentClip??null,clipNames:t?[...t.clipNames]:[],mixerTime:t?Number(t.mixerTime.toFixed(3)):0,boneCount:t?.boneCount??0,defeatPlaying:!!J,hiddenWeakpoints:[...Ue],detachedHeadVisible:E.visible,outerTentacleVisible:l.visible,snareGrabVisible:u.visible,activeVaneClones:he}}function Ye(){if(!le){le=!0,fe.forEach(e=>{e.mixer.stopAllAction()}),fe.clear();for(let e=0;e<me.length;e++)me[e].rig?.mixer.stopAllAction(),me[e].rig=null;pe.dispose(),Z(!1),s.dispose(),ae(r,!0)}}let Xe=new M;function Ze(e){if(G!==`coral_matriarch`||!r.visible)return!1;let t=fe.get(`coral_matriarch`);if(!t||!t.root.visible)return!1;if(o.updateMatrixWorld(!0),t.pearlEyeBone){t.pearlEyeBone.getWorldPosition(Xe);let n=o.rotation.y-tr.coral_matriarch.headingOffsetRad;return e.x=Xe.x+Math.cos(n)*.52,e.y=Xe.y+.14,e.z=Xe.z-Math.sin(n)*.52,!0}let n=o.rotation.y-tr.coral_matriarch.headingOffsetRad;return e.x=o.position.x+Math.cos(n)*1.9,e.y=3.65,e.z=o.position.z-Math.sin(n)*1.9,!0}function Qe(e,t){if(G!==`admiral_vane`)return null;let n=t??Fe,i=fe.get(`admiral_vane`);if(i&&i.root.visible&&r.visible){o.updateMatrixWorld(!0);let t=e===`jaw_mouth`?i.jawMouthBone:e===`lantern_mast`?i.lanternMastBone:i.sternLanternBone;if(t)return t.getWorldPosition(n),n}let a=o.rotation.y-tr.admiral_vane.headingOffsetRad,s=Math.cos(a),c=-Math.sin(a),l=tr.admiral_vane.scale;return e===`jaw_mouth`?n.set(o.position.x+s*4.72*l,1.55*l,o.position.z+c*4.72*l):e===`lantern_mast`?n.set(o.position.x-s*2.06*l,3.05*l,o.position.z-c*2.06*l):n.set(o.position.x-s*3.68*l,2.45*l,o.position.z-c*3.68*l),n}function $e(e,t,n=ge,i=!1){if(le||!e||e.length===0||U||!r.visible||G!==`admiral_vane`){W();return}Re(`admiral_vane`);let a=i||!Number.isFinite(t)||t<=0?0:Math.min(.08,t),o=tr.admiral_vane,s=0;for(let t=0;t<sr;t++){let r=me[t],c=t<e.length?e[t]:null;if(!c||!c.alive){r.holder.visible=!1;continue}let l=_e(r);if(!l){r.holder.visible=!1;continue}s+=1,r.holder.visible=!0;let u=c.emergeProgress===void 0?1:Math.max(.08,Math.min(1,c.emergeProgress)),d=c.splitOriginX!==void 0&&u<1?c.splitOriginX+(c.x-c.splitOriginX)*u:c.x,f=c.splitOriginZ!==void 0&&u<1?c.splitOriginZ+(c.z-c.splitOriginZ)*u:c.z;r.holder.position.set(d,0,f),r.holder.rotation.set(0,c.heading+o.headingOffsetRad,0),r.holder.scale.setScalar(o.scale*(.86+.14*u)),l.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),Ve(l,c.hitFlash??0,!1,n,0,.45);let p=(c.animState??`idle`).toLowerCase(),m=p!==r.lastAnimState;r.lastAnimState=p,p.includes(`broadside`)||p.includes(`salvo`)||p.includes(`fire`)||p.includes(`attack`)?$(l,o.broadsideClip??`Broadside_Salvo`,.1,{loop:`once`,forceRestart:m}):p.includes(`fog`)||p.includes(`leap`)||p.includes(`split`)?$(l,o.fogLeapClip??`Fog_Leap`,.08,{loop:`once`,forceRestart:m}):p.includes(`hit`)||p.includes(`recoil`)?$(l,o.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:m}):(l.currentClip===(o.broadsideClip??`Broadside_Salvo`)||l.currentClip===(o.fogLeapClip??`Fog_Leap`)||l.currentClip===(o.hitClip??`Hit_Recoil`))&&!pr(l,.05)||$(l,o.idleClip,.18,{loop:`repeat`}),r.wakeMat.uniforms.uTime.value=i?0:n,r.wakeMat.uniforms.uOpacity.value=u,a>0&&(l.mixer.update(a),l.clipElapsed+=a,l.mixerTime+=a)}he=s}function et(e,t){if(G!==`voltaic_leviathan`)return null;let n=t??Ie,i=fe.get(`voltaic_leviathan`);if(i&&i.root.visible&&r.visible){o.updateMatrixWorld(!0);let t=e===`jaw`?i.voltaicJawBone??i.voltaicHeadBone:e===`head`?i.voltaicHeadBone:e===`dorsal_crest`?i.voltaicDorsalCrestBone:i.voltaicTailFlukeBone;if(t)return t.getWorldPosition(n),n}let a=o.rotation.y-tr.voltaic_leviathan.headingOffsetRad,s=Math.cos(a),c=-Math.sin(a),l=tr.voltaic_leviathan.scale,u=o.position.y;return e===`jaw`||e===`head`?n.set(o.position.x+s*4.2*l,u+2.35*l,o.position.z+c*4.2*l):e===`dorsal_crest`?n.set(o.position.x+s*.4*l,u+3.25*l,o.position.z+c*.4*l):n.set(o.position.x-s*5.6*l,u+1.15*l,o.position.z-c*5.6*l),n}return{root:r,update:We,triggerDefeat:Ge,getPearlEyeWorldPosition:Ze,getAdmiralVaneAnchorWorldPosition:Qe,getVoltaicAnchorWorldPosition:et,syncAdmiralVaneClones:$e,forceClip:Ke,clear:qe,getStats:Je,dispose:Ye}}function hr(e){return{seaInteractions3D:Oe({getSeaDynamicGroup:e.getSeaDynamicGroup,triggerSonarVisualPulse:e.triggerSonarVisualPulse,setFogClearBoost:e.setFogClearBoost,loadRegionGlb:e.loadRegionGlb}),seaHazards3D:ze({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaMonsters3D:lt({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaCombat3D:$n({getSeaDynamicGroup:e.getSeaDynamicGroup}),bountyBosses3D:mr({getSeaDynamicGroup:e.getSeaDynamicGroup})}}export{hr as createSeaWorld3DControllers};