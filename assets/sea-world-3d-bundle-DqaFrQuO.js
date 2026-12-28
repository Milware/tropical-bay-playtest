import{$n as e,At as t,C as n,Ct as r,G as i,It as a,J as o,Kn as s,Kt as c,Lt as l,P as u,Rn as d,Tt as f,Un as p,Vt as m,Z as h,Zn as g,_,ar as v,c as y,ct as b,d as x,h as S,i as C,l as w,nr as T,p as E,st as ee,tr as te,u as D,ut as ne,vt as O,wt as k,y as A,yr as j,yt as M}from"./three-core-DpUEXYrV.js";import{C as N,Cl as P,Df as F,Ef as re,H as ie,Of as I,Pp as ae,Tf as L,U as R,_f as z,b as B,cu as V,gf as H,lu as oe,su as se,w as U,x as ce}from"./island-Dur6VXnC.js";import{n as le}from"./three-runtime-Ci1zDKGA.js";import{dt as ue}from"./index-Dp99_SDn.js";var W=86,de=72,fe=14,G=1.25,K=.88,pe=5.6324000000000005,q=13.5,me=.3,he=2.85,ge=.24,_e=new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href,ve={amber:H.amber.beaconRockTintHex,reef:H.reef.beaconRockTintHex,ocean:H.ocean.beaconRockTintHex,fog:H.fog.beaconRockTintHex,strange:H.strange.beaconRockTintHex,rift:H.rift.beaconRockTintHex},ye={amber:{tintHex:0xffe5b4,glintHex:0xffdf6e},reef:{tintHex:0xb4f2e8,glintHex:7272424},ocean:{tintHex:0xa2cce8,glintHex:8378623},fog:{tintHex:9365704,glintHex:6487998},strange:{tintHex:0xa4d6ff,glintHex:7663359},rift:{tintHex:0xd984a2,glintHex:0xff6ea8}};function be(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=128,e.height=32;let t=e.getContext(`2d`);if(!t)return null;let n=t.createImageData(128,32),r=n.data;for(let e=0;e<32;e++){let t=(e+.5)/32;for(let n=0;n<128;n++){let i=(n+.5)/128,a=Math.sin(i*Math.PI)**1.35,o=.22+.24*Math.sin(i*Math.PI),s=Math.abs(t-.5)/Math.max(.05,o),c=s>=1?0:Math.cos(s*Math.PI*.5)**1.8,l=Math.max(0,Math.min(1,a*c)),u=(e*128+n)*4;r[u]=255,r[u+1]=255,r[u+2]=255,r[u+3]=Math.round(l*255)}}t.putImageData(n,0,0);let i=new E(e);return i.needsUpdate=!0,i}function J(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=96,e.height=96;let t=e.getContext(`2d`);if(!t)return null;t.clearRect(0,0,96,96);let n=t.createRadialGradient(48,48,4,48,48,44);n.addColorStop(0,`rgba(255,255,255,0.68)`),n.addColorStop(.42,`rgba(220,250,255,0.28)`),n.addColorStop(.78,`rgba(180,235,255,0.06)`),n.addColorStop(1,`rgba(180,235,255,0)`),t.fillStyle=n,t.fillRect(0,0,96,96);let r=new E(e);return r.colorSpace=p,r}var xe={reef_manta:{url:new URL(new URL(`pet_reef_turtle-DmfJepKI.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_reef_turtle`,targetLength:4.2,submergeFrac:.3,tintHex:0xffffff,emissiveHex:0,emissiveIntensity:0,motionKind:`turtle`},ocean_whale:{url:new URL(new URL(`pet_mini_dolphin-r_vLuX8F.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_ocean_dolphin`,targetLength:4.4,submergeFrac:.28,tintHex:0xf4fbff,emissiveHex:0,emissiveIntensity:0,motionKind:`dolphin`},fog_serpent:{url:new URL(new URL(`pet_baby_shark-Cq2Yu5wM.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_fog_shark`,targetLength:4.6,submergeFrac:.36,tintHex:0xc2f2e4,emissiveHex:4119472,emissiveIntensity:.16,motionKind:`shark`},strange_manta:{url:new URL(new URL(`pet_glow_jelly-DmN8Hi3Q.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_strange_jelly`,targetLength:3.8,submergeFrac:.35,tintHex:0xd8e8ff,emissiveHex:7106303,emissiveIntensity:.26,motionKind:`jelly`},rift_leviathan:{url:new URL(new URL(`pet_abyssal_octo-DdWlUbxn.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_rift_octo`,targetLength:4.4,submergeFrac:.36,tintHex:0xebb0d8,emissiveHex:0xd93cff,emissiveIntensity:.28,motionKind:`octo`}};function Y(e){return{node:e,baseRotX:e.rotation.x,baseRotY:e.rotation.y,baseRotZ:e.rotation.z,basePosY:e.position.y}}function X(e,n){let r=xe[e],a=new i;a.name=`world-creature-glb-${e}`;let o=n.clone(!0);o.rotation.y=Math.PI*.5,o.updateMatrixWorld(!0);let s=new y().setFromObject(o),c=new j,l=new j;s.getSize(c),s.getCenter(l);let u=Math.max(c.x,c.y,c.z,.001),d=r.targetLength/u;o.scale.setScalar(d),o.position.set(-l.x*d,-s.min.y*d-c.y*d*r.submergeFrac,-l.z*d);let f=new _(r.tintHex),p=new _(r.emissiveHex),m=e=>{if(!(e instanceof t)||/eye|pupil|sclera|iris|mouth|tongue|smile/i.test(e.name||``)||r.tintHex===0xffffff&&r.emissiveIntensity<=0)return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(f),r.emissiveIntensity>0&&(n.emissive.copy(p),n.emissiveIntensity=Math.max(n.emissiveIntensity,r.emissiveIntensity)),n.needsUpdate=!0,n},h=[],g=[],v=[],b=[],x=[],S=[];return o.traverse(e=>{e.matrixAutoUpdate=!0,e.castShadow=!1,e.receiveShadow=!1,e instanceof k&&(Array.isArray(e.material)?e.material=e.material.map(m):e.material&&=m(e.material));let t=e.name||``;/^Body\b/i.test(t)?h.push(Y(e)):/^Head\b/i.test(t)?g.push(Y(e)):/^Flipper_L/i.test(t)?v.push(Y(e)):/^Flipper_R/i.test(t)?b.push(Y(e)):/^Tail/i.test(t)?x.push(Y(e)):/^Tentacle/i.test(t)&&S.push(Y(e))}),a.matrixAutoUpdate=!0,a.add(o),z(a),a.updateMatrixWorld(!0),{kind:e,config:r,pivot:a,body:h,head:g,flipperL:v,flipperR:b,tail:x,tentacles:S}}function Se(e,t,n){if(n)return{heaveY:0,pitchZ:0,rollX:0};let r=t;switch(e.config.motionKind){case`turtle`:{let t=Math.sin(r*2.15),n=Math.cos(r*2.15);for(let r of e.flipperL)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY+t*.24,r.baseRotZ+t*.34);for(let r of e.flipperR)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY-t*.24,r.baseRotZ-t*.34);for(let t of e.head)t.node.rotation.set(t.baseRotX+Math.sin(r*1.4)*.08,t.baseRotY+Math.sin(r*.9)*.1,t.baseRotZ);for(let t of e.tail)t.node.rotation.set(t.baseRotX,t.baseRotY+Math.sin(r*2.15)*.16,t.baseRotZ);return{heaveY:Math.sin(r*1.8)*.16,pitchZ:Math.sin(r*1.8-.6)*.05,rollX:Math.sin(r*1.2)*.06}}case`dolphin`:{let t=r*1.85,n=Math.sin(t),i=Math.sin(r*5.2);for(let t of e.tail)t.node.rotation.set(t.baseRotX+i*.32,t.baseRotY,t.baseRotZ);for(let n of e.flipperL)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ+Math.sin(t)*.16);for(let n of e.flipperR)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ-Math.sin(t)*.16);return{heaveY:.18+Math.max(-.32,n*.62),pitchZ:Math.cos(t)*.22,rollX:Math.sin(r*1.4)*.08}}case`shark`:{let t=Math.sin(r*3.4);for(let n of e.tail)n.node.rotation.set(n.baseRotX,n.baseRotY+t*.38,n.baseRotZ);for(let n of e.body)n.node.rotation.set(n.baseRotX,n.baseRotY-t*.09,n.baseRotZ);return{heaveY:Math.sin(r*1.9)*.14,pitchZ:Math.sin(r*1.5)*.04,rollX:t*.08}}case`jelly`:{let t=Math.sin(r*2.4);for(let n of e.body)n.node.position.y=n.basePosY+t*.03;for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*2.8+t*.95;n.node.rotation.set(n.baseRotX+Math.sin(i)*.26,n.baseRotY,n.baseRotZ+Math.cos(i)*.22)}return{heaveY:.16+t*.24,pitchZ:Math.sin(r*1.2)*.07,rollX:Math.cos(r*1.1)*.08}}case`octo`:{let t=Math.sin(r*2);for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*3.1+t*.78;n.node.rotation.set(n.baseRotX+Math.sin(i)*.32,n.baseRotY,n.baseRotZ+Math.cos(i)*.28)}return{heaveY:.12+t*.22,pitchZ:Math.sin(r*1.3)*.06,rollX:Math.cos(r*1.2)*.07}}}}function Ce(e,n){let r=new _(n),i=e=>{if(!(e instanceof t))return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(r),n.metalness>.34&&(n.metalness=.34,n.roughness=Math.max(n.roughness,.36)),n.needsUpdate=!0,n};e.traverse(e=>{e instanceof k&&(e.castShadow=!1,e.receiveShadow=!0,Array.isArray(e.material)?e.material=e.material.map(i):e.material&&=i(e.material))})}function we(e){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uColor:{value:e.clone()},uOpacity:{value:.64}},vertexShader:`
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
    `})}function Te(a={}){let o=new i;o.name=`sea-interactions-3d-root`,o.visible=!1;let s=[],d=[],g=[],v=new Set,y=!1,b=null,x=new n(.14,.42,11.5,8,1,!0),S=new n(me,he,q,24,1,!0);S.translate(0,-6.75,0),S.rotateZ(Math.PI*.5);let C=new e(.26,8,6),w=new m(4.8,.58);w.rotateX(-Math.PI*.5);let ee=be(),D=new f({color:0xffffff,map:ee??void 0,transparent:!0,opacity:.28,side:2,depthWrite:!1}),ne=[-2.2,0,2.2],O=new h(w,D,oe.length*ne.length);O.name=`sea-slipstream-flow-streaks-instanced`,O.instanceMatrix.setUsage(u),O.frustumCulled=!1,O.castShadow=!1,O.receiveShadow=!1,O.count=0,o.add(O);let A=null;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.28,`rgba(255,255,255,0.55)`),n.addColorStop(.62,`rgba(255,255,255,0.16)`),n.addColorStop(1,`rgba(255,255,255,0.0)`),t.fillStyle=n,t.fillRect(0,0,64,64),A=new E(e),A.colorSpace=p,A.userData.sharedResource=!0}}for(let e of se){let t=new i;t.name=`sea-beacon-${e.region}`,t.position.set(e.x,0,e.z),t.visible=!1;let n=new i;n.name=`sea-beacon-pedestal-${e.region}`;let r=new i;r.name=`sea-beacon-tower-${e.region}`,r.position.y=G;let a=new i;a.name=`AN_BeaconHead`,r.add(a);let c=new _(e.accentHex),l=new i;l.name=`sea-beacon-beam-pivot-${e.region}`,l.position.set(0,pe,0),l.visible=!1;let u=we(c),d=new k(S,u);d.name=`sea-beacon-cone-a-${e.region}`,d.position.set(ge,0,0),d.rotation.set(0,0,-.16),d.renderOrder=6;let p=new k(S,u);p.name=`sea-beacon-cone-b-${e.region}`,p.position.set(-.24,0,0),p.rotation.order=`YXZ`,p.rotation.set(0,Math.PI,-.16),p.renderOrder=6,l.add(d,p);let m=new f({color:7796991,transparent:!0,opacity:.5,blending:2,side:2,depthWrite:!1}),h=new k(x,m);h.position.y=7.25,h.visible=!1;let g=new T({...A?{map:A}:{},color:c,transparent:!0,opacity:.62,blending:2,depthWrite:!1,fog:!1}),v=new te(g);v.position.y=pe,v.scale.set(3.8,3.8,1),v.renderOrder=7,t.add(n,r,l,h,v),z(t),o.add(t),s.push({spec:e,root:t,pedestalSlot:n,modelSlot:r,headPivot:a,coreMesh:null,beamPivot:l,echoBeam:h,glowSprite:v,glowMat:g,pedestalMounted:!1,usingGlb:!1})}for(let e=0;e<V.length;e++){let t=V[e],n=ye[t.region],r=new i;r.name=`sea-hotspot-${t.id}`,r.position.set(t.x,0,t.z),r.visible=!1;let a=new i;a.name=`sea-hotspot-crate-${t.id}`;let s=new f({color:n.glintHex,transparent:!0,opacity:.68,blending:2,depthWrite:!1}),c=new k(C,s);c.name=`sea-hotspot-glint-${t.id}`,c.scale.set(1.65,.36,.95),c.position.set(0,.84,0),a.add(c);let l=new f({color:new _(t.accentHex),transparent:!0,opacity:.46,blending:2,side:2,depthWrite:!1}),u=new k(x,l);u.position.y=5.4,u.scale.set(.55,.78,.55),u.visible=!1,r.add(a,u),z(r),o.add(r),d.push({spec:t,root:r,modelSlot:a,glintMesh:c,glintMat:s,echoBeam:u,bobOffset:e*1.13,usingGlb:!1})}for(let e of oe){let t=new i;t.name=`sea-slipstream-${e.id}`,t.position.set(e.x,0,e.z),t.rotation.y=e.rotY,t.visible=!1,o.add(t);let n=new _(e.accentHex).lerp(new _(0xffffff),.62);g.push({spec:e,root:t,streakBaseColor:n})}let M=new i;M.name=`sea-world-creature`,M.matrixAutoUpdate=!0,M.visible=!1;let N=null,P=null,I=null,B=!1,H=new Map,U=L(e=>{if(B||typeof window>`u`||typeof fetch!=`function`)return Promise.resolve(null);let t=xe[e];return t?(I||=re({priority:`normal`}),I.loadAsync(t.url).then(e=>B||!e?.scene?null:(F(e.scene),v.add(t.glbKey),e.scene)).catch(()=>null)):Promise.resolve(null)});o.add(M);function ce(e,t){if(B||N!==e)return;ae(M,!1),M.clear();let n=X(e,t);P=n,M.add(n.pivot),M.updateMatrixWorld(!0),o.updateMatrixWorld(!0)}function le(e){if(!(P&&P.kind===e)&&typeof window<`u`&&typeof fetch==`function`){if(!U.has(e)){let t=H.get(e)??0;if(Date.now()<t)return}U.load(e).then(t=>{B||(t?(H.delete(e),N!==e||P&&P.kind===e||ce(e,t)):H.set(e,Date.now()+5e3))})}}let ue=new m(3.8,3.8);ue.rotateX(-Math.PI*.5);let Y=J(),Te=new f({...Y?{map:Y}:{},color:7534847,transparent:!0,opacity:.42,blending:2,side:2,depthWrite:!1}),Z=new h(ue,Te,fe);Z.name=`sea-creature-wake-trail`,Z.instanceMatrix.setUsage(u),Z.frustumCulled=!1,Z.visible=!1,o.add(Z);let Ee=new f({...Y?{map:Y}:{},color:6486271,transparent:!0,opacity:0,blending:2,side:2,depthWrite:!1}),De=new k(new m(2,2),Ee);De.name=`sea-sonar-fallback-ring`,De.rotation.x=-Math.PI*.5,De.position.y=.24,De.visible=!1,o.add(De);let Oe=0,ke=0,Ae=32,je=new l(.24,0),Me=new f({color:0xffffff,transparent:!0,opacity:.92,blending:2,depthWrite:!1}),Ne=new h(je,Me,de);Ne.name=`sea-interactions-burst-particles`,Ne.instanceMatrix.setUsage(u),Ne.frustumCulled=!1,Ne.count=0,o.add(Ne);let Pe=Array.from({length:de},()=>({active:!1,age:0,maxAge:.8,x:0,y:0,z:0,vx:0,vy:0,vz:0,scale:1,color:new _(0xffffff)})),Fe=0,Q=new r,Ie=new j,Le=new c,Re=new c,ze=new j,Be=new _,Ve=new j(0,1,0);function He(e,t,n,r,i,a=5.5){Be.set(r);for(let r=0;r<i;r++){let o=Pe[Fe];Fe=(Fe+1)%de;let s=r/Math.max(1,i)*Math.PI*2+Math.random()*.5,c=a*(.45+Math.random()*.75);o.active=!0,o.age=0,o.maxAge=.55+Math.random()*.45,o.x=e,o.y=t,o.z=n,o.vx=Math.cos(s)*c,o.vy=2.8+Math.random()*4.2,o.vz=Math.sin(s)*c,o.scale=.7+Math.random()*.75,o.color.copy(Be)}}function Ue(){let e=a.getSeaDynamicGroup?.()??null;e&&e!==b&&(b&&b.remove(o),e.add(o),b=e,e.updateMatrixWorld(!0))}function We(){y||(y=!0,Promise.all([R(`rock_coastal_stepped`),R(`rock_coastal_twin`),R(`rock_coastal_boulder`)]).then(([e,t,n])=>{if(e||t||n){e&&v.add(`rock_coastal_stepped`);for(let r=0;r<s.length;r++){let a=s[r],o=new i;o.name=`beacon-rock-cluster-${a.spec.region}`;let c=ve[a.spec.region],l=r*1.05;if(e){let t=ie(e,{scale:3.15,scaleY:2.35,tintHex:c,disableCastShadow:!0});t.position.set(0,-.25,0),t.rotation.y=l,o.add(t)}if(t){let e=ie(t,{scale:2.05,scaleY:1.75,tintHex:c,disableCastShadow:!0});e.position.set(1.75,-.35,1.15),e.rotation.y=l+1.9,o.add(e)}if(n){let e=ie(n,{scale:1.95,scaleY:1.55,tintHex:c,disableCastShadow:!0});e.position.set(-1.85,-.35,.95),e.rotation.y=l+3.4;let t=ie(n,{scale:1.8,scaleY:1.45,tintHex:c,disableCastShadow:!0});t.position.set(.35,-.38,-1.85),t.rotation.y=l+5,o.add(e,t)}ae(a.pedestalSlot,!1),a.pedestalSlot.clear(),a.pedestalSlot.add(o),a.pedestalMounted=!0,a.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),a.loadRegionGlb&&a.loadRegionGlb(`interact_sea_beacon`).then(e=>{if(e&&!B){F(e),v.add(`interact_sea_beacon`);for(let n of s){let r=e.clone(!0);r.scale.setScalar(K),r.traverse(e=>{e.matrixAutoUpdate=!0}),z(r),ae(n.modelSlot,!1),n.modelSlot.clear(),n.modelSlot.add(r),n.headPivot=r.getObjectByName(`AN_BeaconHead`)??r.getObjectByName(`BeaconPrism`)??r;let i=r.getObjectByName(`EM_BeaconCore`)??r.getObjectByName(`BeaconPrism`);if(i){n.root.updateMatrixWorld(!0),i.getWorldPosition(Ie);let e=Ie.y-n.root.position.y;Number.isFinite(e)&&e>2.25&&(n.beamPivot.position.y=e,n.glowSprite.position.y=e)}let a=null;if(i instanceof k?a=i:i&&i.traverse(e=>{!a&&e instanceof k&&(a=e)}),a){let e=new _(n.spec.accentHex),r=n=>{let r=n.clone();return r.userData={...n.userData,sharedResource:!1},r instanceof t&&r.emissive.copy(e),r};Array.isArray(a.material)?a.material=a.material.map(r):a.material&&(a.material=r(a.material))}n.coreMesh=a,n.usingGlb=!0,n.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),typeof window<`u`&&typeof fetch==`function`&&re({priority:`low`}).loadAsync(_e).then(e=>{if(e?.scene&&!B){F(e.scene),v.add(`flotsam_crate`);for(let t of d){let n=ye[t.spec.region],r=e.scene.clone(!0);r.name=`hotspot-flotsam-crate-${t.spec.id}`,r.scale.setScalar(1.38),r.position.set(0,.08,0),r.traverse(e=>{e.matrixAutoUpdate=!0}),Ce(r,n.tintHex),t.modelSlot.remove(t.glintMesh),ae(t.modelSlot,!1),t.modelSlot.clear(),t.modelSlot.add(r,t.glintMesh),t.usingGlb=!0,t.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}))}function Ge(e,t){for(let n of e)switch(n.type){case`sonar_ping`:a.triggerSonarVisualPulse&&a.triggerSonarVisualPulse(n.x,n.z,n.radius)!==!1||(De.position.set(n.x,.24,n.z),De.visible=!0,Oe=0,ke=1.85,Ae=n.radius),He(n.x,1.1,n.z,`#62f8ff`,10,4.2),n.trackedCreature&&He(n.trackedCreature.x,1.5,n.trackedCreature.z,`#ffe066`,10,5),n.trackedShadowSwirl&&He(n.trackedShadowSwirl.x,1.2,n.trackedShadowSwirl.z,`#a678ff`,10,5);break;case`beacon_lit`:He(n.beacon.x,6.05,n.beacon.z,n.beacon.accentHex,n.firstTime?22:12,n.firstTime?7.5:5);break;case`hotspot_collected`:He(n.hotspot.x,1.1,n.hotspot.z,n.sonarCharged?`#ffe066`:n.hotspot.accentHex,n.sonarCharged?18:11,5.8),n.fogClearSec&&n.fogClearSec>0&&a.setFogClearBoost?.(n.fogClearSec);break;case`slipstream_passed`:{let e=n.combo===3?`#ffe066`:n.combo===2?`#72f8ff`:n.accentHex;He(n.x,1,n.z,e,8+n.combo*5,5.5+n.combo*1.4);break}case`crest_surge_activated`:He(n.x,1.4,n.z,`#ffe066`,16,6.2);break;case`titan_wake_activated`:He(t.creature.active?t.creature.x:n.creature.centerX,1.5,t.creature.active?t.creature.z:n.creature.centerZ,n.creature.accentHex,14,6.2)}}function Ke(e,n,r,i,c,l,u,f){if(Ue(),o.visible=c,!c)return;We(),e.fogClearRemainingSec>0&&a.setFogClearBoost?.(e.fogClearRemainingSec);let p=n.seaWorld?.litBeacons,m=Math.max(0,Math.min(l,.1));for(let n of s){let i=n.spec.x-r,a=n.pedestalMounted&&n.usingGlb&&i>-64&&i<W;if(n.root.visible=a,!a)continue;let o=e.beacons[n.spec.id],s=!!(p&&p.includes(n.spec.region)),c=(o?.sonarRevealedSec??0)>0;if(f||(n.headPivot.rotation.y+=m*(s?1.85:.45),s&&(n.beamPivot.rotation.y=u*.72+n.spec.x*.17)),n.beamPivot.visible=s,n.echoBeam.visible=c&&!s,n.echoBeam.visible){let e=.75+.25*Math.sin(u*7);n.echoBeam.scale.set(e,1,e)}n.coreMesh&&n.coreMesh.material instanceof t&&(n.coreMesh.material.emissiveIntensity=s?2.1:c?1.35:.95);let l=f?1:.9+.12*Math.sin(u*(s?3.2:1.8)+n.spec.x*.05);n.glowMat.opacity=(s?.86:c?.68:.5)*l;let d=(s?4.6:3.6)*l;n.glowSprite.scale.set(d,d,1)}for(let t of d){let n=e.hotspots[t.spec.id],i=!!(n&&n.respawnRemainingSec<=0),a=t.spec.x-r,o=t.usingGlb&&i&&a>-64&&a<W;if(t.root.visible=o,!o||!n)continue;let s=n.sonarChargedSec>0,c=n.sonarRevealedSec>0;f||(t.modelSlot.position.y=Math.sin(u*2+t.bobOffset)*.12,t.modelSlot.rotation.y+=m*(s?.75:.28),t.modelSlot.rotation.z=Math.sin(u*1.55+t.bobOffset)*.06);let l=f?.85:.72+.28*Math.sin(u*(s?6:2.6)+t.bobOffset);t.glintMat.opacity=s?.94:.56*l;let d=s?1.25*l:.95+.15*l;t.glintMesh.scale.set(1.65*d,.36*d,.95*d),t.echoBeam.visible=c||s}let h=0;for(let e of g){let t=e.spec.x-r,n=t>-64&&t<W;if(e.root.visible=n,!n)continue;let i=Math.cos(e.spec.rotY),a=Math.sin(e.spec.rotY);Re.setFromAxisAngle(Ve,e.spec.rotY);for(let t=0;t<ne.length;t++){let n=ne[t],r=0,o=.85;if(!f){let n=(u*.42+t*.34+e.spec.x*.03)%1;r=(n-.5)*3.4,o=.55+.55*Math.sin(n*Math.PI)}let s=e.spec.x+r*i+n*a,c=e.spec.z-r*a+n*i;Ie.set(s,.09,c),ze.set(o,1,.9+.15*o),Q.compose(Ie,Re,ze),O.setMatrixAt(h,Q),O.setColorAt(h,e.streakBaseColor),h++}}O.count=h,O.visible=h>0,h>0&&(O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0));let _=e.creature,v=!!(_.active&&_.spec&&Math.abs(_.x-r)<106);if(M.visible=v,Z.visible=v&&_.wakeTrail.length>0,v&&_.spec){N!==_.spec.modelKind&&(N=_.spec.modelKind,ae(M,!1),M.clear(),P=null,Te.color.set(_.spec.accentHex)),le(_.spec.modelKind);let e=0;if(P&&P.kind===_.spec.modelKind){let t=Se(P,u,f);e=t.heaveY,P.pivot.rotation.set(t.rollX,0,t.pitchZ)}M.position.set(_.x,e,_.z),M.rotation.y=_.heading,M.updateMatrixWorld(!0);let t=Math.min(fe,_.wakeTrail.length);Z.count=t;for(let e=0;e<t;e++){let n=_.wakeTrail[e],r=.65+(e+1)/t*1;Ie.set(n.x,.09,n.z),ze.set(r,1,r),Q.compose(Ie,Le,ze),Z.setMatrixAt(e,Q)}Z.instanceMatrix.needsUpdate=!0}if(De.visible&&ke>0){if(Oe+=m,Oe>=ke)De.visible=!1,Ee.opacity=0;else{let e=Oe/ke,t=Math.max(1.2,e*Ae);De.scale.set(t,t,1),Ee.opacity=(1-e)*.72}}let y=0;for(let e=0;e<de;e++){let t=Pe[e];if(!t.active)continue;if(t.age+=m,t.age>=t.maxAge){t.active=!1;continue}t.vy-=9.5*m,t.x+=t.vx*m,t.y=Math.max(.1,t.y+t.vy*m),t.z+=t.vz*m;let n=1-t.age/t.maxAge,r=Math.max(.05,t.scale*n);Ie.set(t.x,t.y,t.z),ze.set(r,r,r),Q.compose(Ie,Le,ze),Ne.setMatrixAt(y,Q),Ne.setColorAt(y,t.color),y++}Ne.count=y,y>0&&(Ne.instanceMatrix.needsUpdate=!0,Ne.instanceColor&&(Ne.instanceColor.needsUpdate=!0))}function qe(){return{mounted:b!==null,visibleBeacons:s.filter(e=>e.root.visible).length,visibleHotspots:d.filter(e=>e.root.visible).length,visibleGates:g.filter(e=>e.root.visible).length,creatureVisible:M.visible,loadedGlbKeys:Array.from(v)}}function Je(){B=!0,ae(o,!0);for(let e of U.values())e.then(e=>{e&&ae(e,!1,{forceShared:!0})});U.clear(),H.clear(),P=null,b=null,x.dispose(),S.dispose(),C.dispose(),w.dispose(),D.dispose(),ee?.dispose(),A?.dispose(),ue.dispose(),Te.dispose(),Y?.dispose(),De.geometry.dispose(),Ee.dispose(),je.dispose(),Me.dispose()}return{root:o,update:Ke,handleEvents:Ge,getStats:qe,dispose:Je}}var Z=96,Ee=4,De=2,Oe=8,ke=2,Ae={coral_reef_razor:new URL(new URL(`coral_reef_razor-nv7Ijh3A.glb`,import.meta.url).href,``+import.meta.url).href,wreck_powder_keg:new URL(new URL(`wreck_powder_keg-BGtoKErg.glb`,import.meta.url).href,``+import.meta.url).href,shock_jelly_cluster:new URL(new URL(`shock_jelly_cluster-ChR9uQQk.glb`,import.meta.url).href,``+import.meta.url).href,flotsam_crate:new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href},je=L(e=>{let t=Ae[e];if(!t)return Promise.resolve(null);let n=re({priority:`low`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;z(n),F(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function Me(e,n={}){let r=n.skinned?le(e):e.clone(!0);z(r);let i=[];return r.traverse(e=>{if(e instanceof g&&(e.frustumCulled=!1),!(e instanceof k))return;let r=Array.isArray(e.material)?e.material:[e.material],a=!1,o=r.map(e=>{if(n.cloneMaterialName&&e instanceof t&&(e.name===n.cloneMaterialName||e.name.startsWith(n.cloneMaterialName))){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},i.push(t),a=!0,t}if(typeof n.clampMetallic==`number`&&e instanceof t&&e.metalness>n.clampMetallic){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.metalness=n.clampMetallic,t.roughness=Math.max(.55,t.roughness),a=!0,t}return e});a&&(e.material=Array.isArray(e.material)?o:o[0])}),{group:r,emissiveMaterials:i}}function Ne(e){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSeed:{value:e}},vertexShader:`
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
    `})}function Pe(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSpin:{value:1},uTint:{value:new _(0xffffff)},uEyeRatio:{value:P/18},uSlingshotArmed:{value:0}},vertexShader:`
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
    `})}function Fe(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPhaseMode:{value:1},uProgress:{value:0}},vertexShader:`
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
    `})}function Q(e,t){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uColorA:{value:new _(e)},uColorB:{value:new _(t)}},vertexShader:`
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
    `})}function Ie(e={}){let r=new i;r.name=`sea-hazards-3d-root`,r.visible=!1;let a=!1,o=!1,c=!1,u=new Set,p=new m(2,2),h=new d(.55,1,28),g=new S(1,24),v=new l(.22,0),y=B.map((e,t)=>{let n=new i;n.name=`coral-reef-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`coral-reef-glb-${e.id}`,a.rotation.y=e.rotY,a.scale.setScalar(1.22),n.add(a);let o=Ne(t*1.73+.4),s=new k(p,o);s.name=`coral-reef-foam-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.052,s.scale.setScalar(e.radius*1.15),s.renderOrder=3,s.castShadow=!1,s.receiveShadow=!1,n.add(s);let c=Q(2682840,0xffd858),l=new k(p,c);return l.name=`coral-reef-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.warnFoamRadius*1.02),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,foamMat:o,sonarMesh:l,sonarMat:c,glbMounted:!1}}),w=new Map(y.map(e=>[e.id,e])),T=new i;T.name=`maelstrom-two-zone-overlay`,T.visible=!1;let E=Pe(),te=new k(p,E);te.name=`maelstrom-pull-eye-ring`,te.rotation.x=-Math.PI/2,te.position.y=.062,te.scale.setScalar(18),te.renderOrder=3,te.castShadow=!1,te.receiveShadow=!1,T.add(te),r.add(T);let ne=new f({color:5832662,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),O=new k(h,ne);O.name=`maelstrom-slingshot-flash`,O.rotation.x=-Math.PI/2,O.position.y=.14,O.visible=!1,O.renderOrder=5,r.add(O);let A=-1,j=.72,F=ce.map((e,t)=>{let n=new i;n.name=`fog-keg-${e.id}`,n.position.set(e.baseX,0,e.baseZ);let a=new i;a.name=`fog-keg-glb-${e.id}`,a.scale.setScalar(1.28),n.add(a);let o=Q(0xff8e46,0xffe27a),s=new k(p,o);return s.name=`fog-keg-sonar-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.06,s.scale.setScalar(e.radius*1.32),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,group:n,glbSlot:a,sonarMesh:s,sonarMat:o,fuseMaterials:[],bobPhase:t*1.13,glbMounted:!1}}),re=new Map(F.map(e=>[e.id,e])),ie=new n(.58,.54,1.18,12),I=new n(.62,.62,.12,12),L=new l(.2,0),R=new t({color:0xc92c28,roughness:.56,metalness:.14}),V=new t({color:3879984,roughness:.62,metalness:.24}),H=Array.from({length:3},(e,n)=>{let a=new i;a.name=`boss-arena-keg-${n}`,a.visible=!1;let o=new i;o.name=`boss-arena-keg-glb-${n}`,o.scale.setScalar(1.45),a.add(o);let s=new i;s.name=`boss-arena-keg-fallback-${n}`;let c=new k(ie,R);c.position.y=.42;let l=new k(I,V);l.position.y=.72;let u=new k(I,V);u.position.y=.16;let d=new t({color:0xffd268,emissive:new _(0xff6b2c),emissiveIntensity:1.4,roughness:.35,metalness:.05}),f=new k(L,d);f.position.y=1.12,s.add(c,l,u,f),z(s),o.add(s);let m=Q(0xff5240,0xffd268),h=new k(p,m);return h.name=`boss-arena-keg-ring-${n}`,h.rotation.x=-Math.PI/2,h.position.y=.075,h.scale.setScalar(2.45),h.renderOrder=4,h.castShadow=!1,h.receiveShadow=!1,a.add(h),r.add(a),{group:a,glbSlot:o,fallbackGroup:s,fuseMat:d,fuseMaterials:[],ringMesh:h,ringMat:m,bobPhase:n*1.47,glbMounted:!1}}),oe=new m(2.2,2.2),se=Array.from({length:Ee},(e,t)=>{let n=new i;n.name=`keg-explosion-${t}`,n.visible=!1;let a=new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uOpacity:{value:0}},vertexShader:`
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
      `}),o=new k(oe,a);o.rotation.x=-Math.PI/2,o.position.y=.18,o.renderOrder=6;let c=new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
      `}),l=new k(oe,c);return l.rotation.x=-Math.PI/2,l.position.y=.12,l.renderOrder=5,n.add(o,l),r.add(n),{active:!1,age:0,scaleMult:1,duration:.78,group:n,flashMat:a,splashMat:c,flashMesh:o,splashMesh:l}}),le=Array.from({length:De},(e,t)=>{let n=new Float32Array(27),i=new x;i.setAttribute(`position`,new D(n,3));let a=new b({color:6224127,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new ee(i,a);o.name=`shock-jelly-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6;let s=new f({color:8841471,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),c=new k(h,s);return c.name=`shock-jelly-chain-ring-${t}`,c.rotation.x=-Math.PI/2,c.position.y=.16,c.visible=!1,c.renderOrder=6,r.add(o,c),{active:!1,age:0,duration:.45,fromX:0,fromZ:0,targetX:0,targetZ:0,positions:n,geom:i,lineMat:a,line:o,impactMat:s,impactRing:c}}),ue=Array.from({length:ke},(e,t)=>{let n=new f({color:0xe6fbff,transparent:!0,opacity:0,side:2,depthWrite:!1}),i=new k(h,n);return i.name=`coral-reef-block-splash-${t}`,i.rotation.x=-Math.PI/2,i.position.y=.22,i.visible=!1,i.renderOrder=5,r.add(i),{active:!1,age:0,duration:.48,mat:n,mesh:i}}),W=N.map((e,t)=>{let n=new i;n.name=`fog-salvage-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`fog-salvage-crate-${e.id}`,n.add(a);let o=new f({color:0xffdf7a,transparent:!0,opacity:.42,blending:2,depthWrite:!1}),s=new k(v,o);s.name=`fog-salvage-lid-glint-${e.id}`,s.scale.set(1.15,.22,.58),s.position.set(0,.8,0),s.renderOrder=4,a.add(s);let c=Q(5436104,0xffe478),l=new k(p,c);return l.name=`fog-salvage-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.collectRadius*.52),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,glintMesh:s,glintMat:o,sonarMesh:l,sonarMat:c,bobPhase:t*2.17+.5,glbMounted:!1}}),de=new Map(W.map(e=>[e.id,e])),fe=U.map((e,t)=>{let n=new i;n.name=`shock-jelly-${e.id}`,n.position.set(e.centerX,0,e.centerZ);let a=new i;a.name=`shock-jelly-glb-${e.id}`,a.scale.setScalar(1.18),n.add(a);let o=Fe(),s=new k(p,o);return s.name=`shock-jelly-ring-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.062,s.scale.setScalar(e.radius*.86),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,index:t,radius:e.radius,group:n,glbSlot:a,ringMesh:s,ringMat:o,pulseMaterials:[],bobPhase:t*1.47,glbMounted:!1,mixerRoot:null,mixer:null,idleAction:null,shockAction:null,activeClip:null,mixerTime:0}}),G=new Map(fe.map(e=>[e.id,e])),K=new _,pe=new _(4411360),q=new _(4650751),me=new _(4388607),he=new _(9329919),ge=new _(0xff9a34),_e=new _(0xffe46b);function ve(){if(a)return!0;let t=e.getSeaDynamicGroup?.();return t?(t.add(r),a=!0,!0):!1}function ye(){c||o||(c=!0,je.load(`coral_reef_razor`).then(e=>{if(e&&!o){u.add(`coral_reef_razor`);for(let t of y){if(t.glbMounted)continue;let n=Me(e.scene);t.glbSlot.add(n.group),t.glbMounted=!0}}}),je.load(`wreck_powder_keg`).then(e=>{if(e&&!o){u.add(`wreck_powder_keg`);for(let t of F){if(t.glbMounted)continue;let n=Me(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`});t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}for(let t of H){if(t.glbMounted)continue;let n=Me(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`,clampMetallic:.26});t.fallbackGroup.visible=!1,t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}}}),je.load(`flotsam_crate`).then(e=>{if(e&&!o){u.add(`flotsam_crate`);for(let t of W){if(t.glbMounted)continue;let n=Me(e.scene,{clampMetallic:.3});n.group.name=`fog-salvage-flotsam-crate-${t.id}`,n.group.scale.setScalar(1.38),n.group.position.set(0,.08,0),t.glbSlot.add(n.group),t.glbMounted=!0}}}),je.load(`shock_jelly_cluster`).then(e=>{if(!e||o)return;u.add(`shock_jelly_cluster`);let t=e.animations.find(e=>e.name===`Idle_Pulse`)??e.animations.find(e=>/idle/i.test(e.name))??e.animations[0]??null,n=e.animations.find(e=>e.name===`Shock_Burst`)??e.animations.find(e=>/shock/i.test(e.name))??e.animations[1]??null;for(let r of fe){if(r.glbMounted)continue;let i=Me(e.scene,{cloneMaterialName:`Mat_JellyPulseEmissive`,skinned:!0});if(r.glbSlot.add(i.group),r.pulseMaterials.push(...i.emissiveMaterials),r.glbMounted=!0,t){let e=new C(i.group),a=e.clipAction(t);a.setLoop(M,1/0),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.time=t.duration>0?r.index*.47%t.duration:0,a.play();let o=null;n&&n!==t&&(o=e.clipAction(n),o.setLoop(M,1/0),o.enabled=!0,o.setEffectiveTimeScale(1),o.setEffectiveWeight(0)),e.update(0),r.mixerRoot=i.group,r.mixer=e,r.idleAction=a,r.shockAction=o,r.activeClip=`Idle_Pulse`,r.mixerTime=0}}}))}let be=0,J=0,xe=0,Y=0,X=0,Se=0,Ce=0,we=0,Te=0;function Ae(e,t,n){let r=se.find(e=>!e.active)??se[0];r.active=!0,r.age=0,r.scaleMult=typeof n==`number`&&Number.isFinite(n)&&n>0?Math.max(.6,Math.min(2.2,n/5.5)):1,r.group.position.set(e,0,t),r.group.visible=!0}function Ie(e,t){A=0,O.position.set(e,.14,t),O.visible=!0}function Re(e,t){let n=e.targetX-e.fromX,r=e.targetZ-e.fromZ,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=Oe;i++){let c=i/Oe,l=Math.sin(c*Math.PI),u=i===0||i===Oe?0:Math.sin(i*7.3+t*38)*.85*l,d=.42+l*.95+Math.cos(i*5.1+t*29)*.22*l,f=i*3;s[f]=e.fromX+n*c+a*u,s[f+1]=d,s[f+2]=e.fromZ+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function ze(e,t,n,r){let i=le.find(e=>!e.active)??le[0];i.active=!0,i.age=0,i.fromX=e,i.fromZ=t,i.targetX=n,i.targetZ=r,Re(i,0),i.line.visible=!0,i.lineMat.opacity=.96,i.impactRing.position.set(n,.16,r),i.impactRing.scale.setScalar(.9),i.impactRing.visible=!0,i.impactMat.opacity=.88}function Be(e,t){let n=ue.find(e=>!e.active)??ue[0];n.active=!0,n.age=0,n.mesh.position.set(e,.22,t),n.mesh.scale.setScalar(.8),n.mesh.visible=!0,n.mat.opacity=.82}function Ve(e){if(o)return;if(!e.aboard){r.visible=!1;return}if(!ve())return;ye(),r.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),i=e.boatX,a=e.boatZ,s=e.snapshot;be=0,J=0;let c=e.suppressReefsWithin;for(let e=0;e<s.coralReefs.length;e++){let n=s.coralReefs[e],r=w.get(n.id);if(!r)continue;let a=!(c&&Math.hypot(n.x-c.x,n.z-c.z)<=c.radius)&&Math.abs(n.x-i)<=Z;if(r.group.visible=a,a){be++,r.foamMat.uniforms.uTime.value=t;let e=n.sonarRevealedSec>0;if(r.sonarMesh.visible=e,e){J++;let e=Math.min(1,n.sonarRevealedSec/2.2);r.sonarMat.uniforms.uTime.value=t,r.sonarMat.uniforms.uIntensity.value=e*.76}}}let l=e.maelstrom,u=!!(l&&l.active&&!l.consumed&&Math.abs(l.x-i)<=120);if(T.visible=u,u&&l){T.position.set(l.x,0,l.z);let n=l.pullRadius&&l.pullRadius>0?l.pullRadius:18,r=l.radius>0?l.radius:P;te.scale.setScalar(n),E.uniforms.uTime.value=t,E.uniforms.uSpin.value=l.spinDirection===-1?-1:1,E.uniforms.uEyeRatio.value=Math.max(.12,Math.min(.65,r/n)),E.uniforms.uSlingshotArmed.value=+!!s.maelstrom.slingshotArmed;let o=Math.hypot(i-l.x,a-l.z),c=e.tempestCompassEquipped&&o<=28&&l.plannedOutcome?l.plannedOutcome===`pirate_ambush`?0xff5263:0xffe066:0xffffff;E.uniforms.uTint.value.setHex(c)}if(A>=0){if(A+=n,A>=j)A=-1,O.visible=!1;else{let e=A/j,t=2.6+e*8.4;O.scale.set(t,t,1),ne.opacity=(1-e)*(1-e)*.85}}xe=0,X=0;for(let n=0;n<s.powderKegs.length;n++){let r=s.powderKegs[n],o=re.get(r.id);if(!o)continue;let c=r.active&&Math.abs(r.x-i)<=Z;if(o.group.visible=c,c){xe++,o.group.position.set(r.x,0,r.z);let n=Math.hypot(i-r.x,a-r.z),s=r.sonarRevealedSec>0,c=s?Math.min(1,r.sonarRevealedSec/2.2):0,l=Math.max(0,Math.min(1,1-(n-10)/14));e.reducedMotion||(o.glbSlot.position.y=Math.sin(t*2.4+o.bobPhase)*.08,o.glbSlot.rotation.x=Math.sin(t*1.7+o.bobPhase)*.09,o.glbSlot.rotation.z=Math.cos(t*1.5+o.bobPhase)*.11,o.glbSlot.rotation.y=t*.28+o.bobPhase);let u=.5+.5*(.5+.5*Math.sin(t*(s?10:5.2)+o.bobPhase)),d=(.45+l*.65+c*1.35)*u;for(let e=0;e<o.fuseMaterials.length;e++){let t=o.fuseMaterials[e];t.emissive.copy(s?_e:ge),t.emissiveIntensity=d}o.sonarMesh.visible=s,s&&(X++,o.sonarMat.uniforms.uTime.value=t,o.sonarMat.uniforms.uIntensity.value=c*.62)}}Y=0;let d=e.bossArenaKegs;for(let n=0;n<H.length;n++){let r=H[n],i=null;if(d){let e=0;for(let t=0;t<d.length;t++)if(d[t].active){if(e===n){i=d[t];break}e++}}if(!i){r.group.visible=!1;continue}Y++,r.group.visible=!0,r.group.position.set(i.x,0,i.z),e.reducedMotion||(r.glbSlot.position.y=Math.sin(t*2.8+r.bobPhase)*.09,r.glbSlot.rotation.x=Math.sin(t*1.9+r.bobPhase)*.11,r.glbSlot.rotation.z=Math.cos(t*1.7+r.bobPhase)*.12,r.glbSlot.rotation.y=t*.38+r.bobPhase);let a=.65+.35*Math.sin(t*8.5+r.bobPhase);r.fuseMat.emissiveIntensity=1.2+a*1.1;for(let e=0;e<r.fuseMaterials.length;e++)r.fuseMaterials[e].emissive.copy(ge),r.fuseMaterials[e].emissiveIntensity=1.1+a*1.1;r.ringMesh.visible=!0,r.ringMat.uniforms.uTime.value=t,r.ringMat.uniforms.uIntensity.value=.42+a*.24}for(let e=0;e<se.length;e++){let t=se[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}let r=t.age/t.duration,i=1-(1-r)*(1-r);t.flashMesh.scale.setScalar((1.2+i*4.8)*t.scaleMult),t.flashMat.uniforms.uOpacity.value=Math.max(0,(1-r*1.35)*.86),t.splashMesh.scale.setScalar((1.4+i*6.5)*t.scaleMult),t.splashMat.uniforms.uProgress.value=r,t.splashMat.uniforms.uOpacity.value=Math.sin(r*Math.PI)*.8}for(let r=0;r<le.length;r++){let i=le[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1,i.impactRing.visible=!1;continue}let a=i.age/i.duration;e.reducedMotion||Re(i,t+r*.37);let o=Math.max(0,1-a*a);i.lineMat.opacity=o*.95,i.impactRing.scale.setScalar(.9+a*3.8),i.impactMat.opacity=o*.82}for(let e=0;e<ue.length;e++){let t=ue[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.mesh.visible=!1;continue}let r=t.age/t.duration;t.mesh.scale.setScalar(.8+r*3.2),t.mat.opacity=(1-r)*.8}Se=0,Ce=0;for(let n=0;n<s.salvageNodes.length;n++){let r=s.salvageNodes[n],a=de.get(r.id);if(!a)continue;let o=r.active&&Math.abs(r.x-i)<=Z;if(a.group.visible=o,o){Se++,e.reducedMotion||(a.glbSlot.position.y=Math.sin(t*2+a.bobPhase)*.08,a.glbSlot.rotation.x=Math.sin(t*1.35+a.bobPhase)*.07,a.glbSlot.rotation.z=Math.cos(t*1.2+a.bobPhase)*.08,a.glbSlot.rotation.y=Math.sin(t*.35+a.bobPhase)*.32+a.bobPhase);let n=.5+.5*Math.sin(t*3.1+a.bobPhase);a.glintMat.opacity=.3+n*.18,a.glintMesh.scale.set(1.08+n*.14,.2+n*.05,.54+n*.08);let i=r.sonarRevealedSec>0;if(a.sonarMesh.visible=i,i){Ce++;let e=Math.min(1,r.sonarRevealedSec/2.2);a.sonarMat.uniforms.uTime.value=t,a.sonarMat.uniforms.uIntensity.value=e*.68}}}we=0,Te=0;for(let r=0;r<s.shockJellies.length;r++){let a=s.shockJellies[r],o=G.get(a.id);if(!o)continue;let c=Math.abs(a.x-i)<=Z;if(o.group.visible=c,o.mixer&&o.idleAction){let e=a.phase===`shock`&&o.shockAction?`Shock_Burst`:`Idle_Pulse`;if(o.activeClip!==e){let t=o.activeClip===`Shock_Burst`?o.shockAction:o.idleAction,n=e===`Shock_Burst`?o.shockAction:o.idleAction;n&&(n.reset(),n.enabled=!0,n.setEffectiveTimeScale(1),n.setEffectiveWeight(1),n.play(),t&&t!==n&&t.crossFadeTo(n,.22,!1)),o.activeClip=e}c&&n>0&&(o.mixer.update(n),o.mixerTime+=n)}if(c){if(we++,o.group.position.set(a.x,0,a.z),a.phase===`idle`)o.ringMesh.visible=!1;else{o.ringMesh.visible=!0,Te++;let e=a.phase===`shock`?o.radius*.96:o.radius*.86;o.ringMesh.scale.setScalar(e),o.ringMat.uniforms.uTime.value=t,o.ringMat.uniforms.uPhaseMode.value=Le(a.phase),o.ringMat.uniforms.uProgress.value=a.phaseProgress}if(!e.reducedMotion){let e=a.phase===`shock`?4.8:a.phase===`telegraph`?3.2:1.7;o.glbSlot.position.y=Math.sin(t*e+o.bobPhase)*.08,o.glbSlot.rotation.y=t*.35+o.bobPhase}let n=.48;if(a.phase===`idle`)K.copy(pe),n=.48+.14*Math.sin(t*2.2+o.bobPhase);else if(a.phase===`telegraph`)K.copy(q),n=1.55+1.25*(.5+.5*Math.sin(t*14));else{let e=.5+.5*Math.sin(t*18+o.bobPhase);K.copy(me).lerp(he,e),n=2.75+.65*Math.sin(t*22)}for(let e=0;e<o.pulseMaterials.length;e++){let t=o.pulseMaterials[e];t.emissive.copy(K),t.emissiveIntensity=n}}}}function He(){let e=fe.map(e=>e.activeClip??`unloaded`),t=0;for(let e=0;e<W.length;e++)W[e].glbMounted&&t++;return{mounted:a,visibleReefs:be,visibleReefSonarRings:J,visibleKegs:xe,visibleBossKegs:Y,visibleKegSonarRings:X,visibleSalvage:Se,salvageUsingCrateGlbCount:t,visibleSalvageSonarRings:Ce,visibleJellies:we,visibleJellyRings:Te,maelstromOverlayVisible:T.visible,loadedGlbKeys:Array.from(u),shockJellyActiveClips:e,shockJellyClips:e,shockJellyMixerTimes:fe.map(e=>Number(e.mixerTime.toFixed(4)))}}function Ue(){o=!0;for(let e of fe)e.mixer&&=(e.mixer.stopAllAction(),e.mixerRoot&&e.mixer.uncacheRoot(e.mixerRoot),null);r.parent?.remove(r),ae(r),p.dispose(),h.dispose(),oe.dispose(),g.dispose(),v.dispose(),ie.dispose(),I.dispose(),L.dispose(),R.dispose(),V.dispose(),a=!1}return{root:r,update:Ve,triggerKegExplosion:Ae,triggerMaelstromSlingshotFlash:Ie,triggerShockJellyChain:ze,triggerCoralReefBlockSplash:Be,getStats:He,dispose:Ue}}function Le(e){return e===`shock`?2:1}var Re=new URL(new URL(`giant_kraken_rig-jTT1r3fO.glb`,import.meta.url).href,``+import.meta.url).href,ze=new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,Be=new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href,Ve=new URL(new URL(`abyssal_rammer-Bs9vOHyA.glb`,import.meta.url).href,``+import.meta.url).href,He=4,Ue=2,We=12,Ge=16,Ke=64,qe=13.8,Je=.61,Ye=.75,Xe={giant_kraken_rig:Re,giant_kraken_whip:ze,giant_kraken_grab:Be,abyssal_rammer:Ve},Ze=L(e=>{let t=Xe[e];if(!t)return Promise.resolve(null);let n=re({priority:`normal`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;z(n),F(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function Qe(e){let n=le(e.scene);z(n);let r=[],i=new Map;n.traverse(e=>{if(e instanceof g&&(e.frustumCulled=!1),!(e instanceof k))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity},r.push(t);let n=i.get(t.name);return n?n.push(t):i.set(t.name,[t]),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let a=new C(n),o=new Map,s=new Map;for(let t=0;t<e.animations.length;t++){let n=e.animations[t],r=a.clipAction(n);o.set(n.name,r),s.set(n.name,Math.max(.05,n.duration))}return{root:n,mixer:a,actions:o,clipDurations:s,materials:r,materialsByName:i,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function $e(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(O,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(M,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function et(e,t=.06){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function tt(e,t){e&&(t<=0||(e.mixer.update(t),e.clipElapsed+=t,e.mixerTime+=t))}function nt(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*Math.max(0,Math.min(1,n))}function rt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
    `})}function it(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uImpact:{value:0}},vertexShader:`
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
    `})}function at(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uCharging:{value:0}},vertexShader:`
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
    `})}function ot(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `})}function st(r={}){let s=new i;s.name=`sea-monsters-3d-root`,s.visible=!1;let c=!1,l=!1,u=!1,p=!1,g=!1,v=!1,y=!1,b=!1,x=!1,C=!1,w=new m(2,2),T=new m(1,1),E=new e(.42,12,10),ee=new d(.48,1,24),te=new n(.42,.58,1.1,14),D=new e(.46,14,10),ne=new S(1,24),A=new o(.32,1),j=new t({color:0xffffff,roughness:.42,metalness:0,emissive:5022910,emissiveIntensity:.34,transparent:!0,opacity:.88}),M=new h(A,j,Ke);M.name=`monster-3d-splash-pool`,M.castShadow=!1,M.receiveShadow=!1,M.frustumCulled=!1,M.renderOrder=5,s.add(M);let N=Array.from({length:Ke},()=>({active:!1,age:0,duration:.65,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13.5,baseScale:1,rotY:0,rotX:0,rotSpeed:2})),P=new a,F=new _,re=0,ie=0,I=0,L=1337;function R(){return L=L*1664525+0x3c6ef35f>>>0,L/0xffffffff}function z(e){P.position.set(0,-100,0),P.rotation.set(0,0,0),P.scale.set(0,0,0),P.updateMatrix(),M.setMatrixAt(e,P.matrix)}F.setHex(0xedfaff);for(let e=0;e<Ke;e++)z(e),M.setColorAt(e,F);M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0);function B(e,t,n,r,i,a,o,s,c,l){let u=-1;for(let e=0;e<Ke;e++){let t=(re+e)%Ke;if(!N[t].active){u=t;break}}u<0&&(u=re),re=(u+1)%Ke;let d=N[u];d.active=!0,d.age=0,d.duration=s,d.x=e,d.y=t,d.z=n,d.vx=r,d.vy=i,d.vz=a,d.gravity=c,d.baseScale=o,d.rotY=R()*Math.PI*2,d.rotX=R()*Math.PI,d.rotSpeed=(R()-.5)*6.5,F.setHex(l),M.setColorAt(u,F),M.instanceColor&&(M.instanceColor.needsUpdate=!0),P.position.set(e,Math.max(.06,t),n),P.rotation.set(d.rotX,d.rotY,0);let f=o*.72;P.scale.set(f,f*1.12,f),P.updateMatrix(),M.setMatrixAt(u,P.matrix),M.instanceMatrix.needsUpdate=!0,I++}function V(e,t){return e===`ink`?t<.45?3873382:t<.75?0xb83696:0xdcf7ff:e===`whip`?t<.65?0xf0fcff:t<.88?0x9cf5ff:0xff7ae0:e===`hit`?t<.55?0xffe06b:0xeefbff:e===`bubble`?t<.6?9369599:0xeafcff:t<.65?0xf2fcff:9039103}function H(e,t,n,r,i=3.2,a=5.4,o=1,s=.6){for(let c=0;c<n;c++){let l=c/Math.max(1,n)*Math.PI*2+R()*.65,u=R()*s,d=i*(.45+R()*.85),f=a*(.65+R()*.55),p=r===`bubble`?7.5:13.5,m=(r===`bubble`?.85:.62)+R()*.34,h=o*(.65+R()*.65);B(e+Math.cos(l)*u,.15+R()*.25,t+Math.sin(l)*u,Math.cos(l)*d,f,Math.sin(l)*d,h,m,p,V(r,R()))}}function oe(e,t,n,r){let i=n-e,a=r-t,o=Math.max(1,Math.hypot(i,a)),s=-a/o,c=i/o;for(let n=0;n<6;n++){let r=.16+n/5*.8,o=e+i*r,l=t+a*r;for(let e=-1;e<=1;e+=2){let t=e*(1.6+R()*1.9);B(o+s*e*.35,.18,l+c*e*.35,s*t+(R()-.5)*.9,5.2+R()*2.8,c*t+(R()-.5)*.9,1.05+R()*.55,.72+R()*.26,13.8,V(`whip`,R()))}}}function se(e){let t=0,n=!1;for(let r=0;r<Ke;r++){let i=N[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,z(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.65*e;let t=i.age/i.duration,a=t<.16?.5+t/.16*.5:Math.max(0,1-(t-.16)/.84),o=i.baseScale*a,s=o*(.92+Math.max(-.22,Math.min(.65,i.vy*.085))),c=o*(1+t*.28);P.position.set(i.x,Math.max(.05,i.y),i.z),P.rotation.set(i.rotX,i.rotY,0),P.scale.set(c,Math.max(.01,s),c*.88),P.updateMatrix(),M.setMatrixAt(r,P.matrix),n=!0}t++}}ie=t,n&&(M.instanceMatrix.needsUpdate=!0)}let U=new i;U.name=`giant-kraken-encounter-3d`,U.visible=!1,s.add(U);let ce=rt(),le=new k(w,ce);le.name=`kraken-ink-circle`,le.rotation.x=-Math.PI/2,le.position.y=.042,le.scale.setScalar(22),le.renderOrder=2,le.castShadow=!1,le.receiveShadow=!1,U.add(le);let ue=new i;ue.name=`kraken-glb-holder`,ue.scale.setScalar(1.18),U.add(ue);let W=new i;W.name=`kraken-grab-tentacle-world`,W.visible=!1,s.add(W);let de=new i;de.name=`kraken-grab-glb-holder`,de.scale.setScalar(1.36),W.add(de);let fe=ot(),G=new k(w,fe);G.name=`kraken-grab-warn-ring`,G.rotation.x=-Math.PI/2,G.position.y=.08,G.scale.setScalar(3.2),G.renderOrder=4,W.add(G);let K=null,pe=null,q=Array.from({length:Ue},(e,t)=>{let n=new i;return n.name=`kraken-whip-arm-${t}`,n.visible=!1,s.add(n),{holder:n,rig:null,action:null,clipDuration:1.5,assignedLineId:null,wasResolved:!1,slamNorm:0,playingPostSlam:!1,lastStartX:0,lastStartZ:0,lastEndX:0,lastEndZ:14}}),me=Array.from({length:He},(e,t)=>{let n=it(),r=new k(T,n);return r.name=`kraken-whip-strip-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.075,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,s.add(r),{mesh:r,mat:n}}),he=new i;he.name=`abyssal-rammer-encounter-3d`,he.visible=!1,s.add(he);let ge=new i;ge.name=`rammer-glb-holder`,ge.scale.setScalar(1.22),he.add(ge);let _e=ot(),ve=new k(w,_e);ve.name=`rammer-stun-crit-ring`,ve.rotation.x=-Math.PI/2,ve.position.y=.082,ve.scale.setScalar(5.8),ve.visible=!1,ve.renderOrder=4,he.add(ve);let ye=at(),be=new k(T,ye);be.name=`rammer-charge-lane`,be.rotation.x=-Math.PI/2,be.position.y=.075,be.visible=!1,be.renderOrder=4,be.castShadow=!1,be.receiveShadow=!1,s.add(be);let J=null,xe=Array.from({length:We},(e,n)=>{let r=new t({color:2500912,emissive:0xffa638,emissiveIntensity:.9,roughness:.45,metalness:.22}),i=new k(E,r);return i.name=`monster-cannonball-${n}`,i.visible=!1,i.castShadow=!1,i.receiveShadow=!1,s.add(i),{mesh:i,mat:r}}),Y=Array.from({length:Ge},(e,t)=>{let n=new f({color:0xdff8ff,transparent:!0,opacity:0,side:2,depthWrite:!1}),r=new k(ee,n);return r.name=`monster-impact-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.12,r.visible=!1,r.renderOrder=5,s.add(r),{mesh:r,mat:n}}),X=new i;X.name=`monster-trophy-buoy-3d`,X.visible=!1;let Se=new t({color:0xffc842,emissive:3600588,emissiveIntensity:.55,roughness:.36,metalness:.24}),Ce=new t({color:2286796,emissive:4784110,emissiveIntensity:1.25,roughness:.25,metalness:.12}),we=new k(te,Se);we.position.y=.45;let Te=new k(D,Ce);Te.position.y=1.12;let Z=new f({color:5701600,transparent:!0,opacity:.55,side:2,depthWrite:!1,blending:2}),Ee=new k(ne,Z);Ee.rotation.x=-Math.PI/2,Ee.position.y=.08,Ee.scale.setScalar(2.6),Ee.renderOrder=4,X.add(we,Te,Ee),s.add(X);let De=new _(0xfff2c2),Oe=new _,ke=!1,Ae=0,je=!1,Me=0,Ne=0,Pe=!1,Fe=!1,Q=0,Ie=0,Le=0,Re=!1,ze=0,Be=!1,Ve=null,Xe=0,st=!1,ct=0,lt=0,ut=new Set,dt=new Set;function ft(){if(c)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(s),c=!0,!0):!1}function pt(){!u&&!l&&(u=!0,Ze.load(`giant_kraken_rig`).then(e=>{if(!e||l)return;let t=Qe(e);K=t,ue.add(t.root),$e(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),y=!0})),!p&&!l&&(p=!0,Ze.load(`giant_kraken_whip`).then(e=>{if(e&&!l){for(let t=0;t<q.length;t++){let n=q[t],r=Qe(e),i=r.actions.get(`Whip_Attack`)??Array.from(r.actions.values())[0]??null;i&&(i.setLoop(O,1),i.clampWhenFinished=!0,i.enabled=!0,i.setEffectiveWeight(1),i.setEffectiveTimeScale(1),i.play(),r.currentClip=i.getClip().name,r.currentAction=i,n.clipDuration=Math.max(.2,i.getClip().duration),r.mixer.setTime(0)),n.rig=r,n.action=i,n.holder.add(r.root)}b=!0}})),!g&&!l&&(g=!0,Ze.load(`giant_kraken_grab`).then(e=>{if(!e||l)return;let t=Qe(e);pe=t,de.add(t.root),$e(t,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0}),t.mixer.update(0),x=!0}))}function mt(){v||l||(v=!0,Ze.load(`abyssal_rammer`).then(e=>{if(!e||l)return;let t=Qe(e);J=t,ge.add(t.root),$e(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),C=!0}))}function ht(e,t){if(!e)return;let n=Math.max(0,Math.min(1,t));for(let t=0;t<e.materials.length;t++){let r=e.materials[t],i=typeof r.userData.__baseEmissiveHex==`number`?r.userData.__baseEmissiveHex:0,a=typeof r.userData.__baseEmissiveIntensity==`number`?r.userData.__baseEmissiveIntensity:0;n>.02?(Oe.setHex(i).lerp(De,n*.82),r.emissive.copy(Oe),r.emissiveIntensity=a+n*1.8):(r.emissive.setHex(i),r.emissiveIntensity=a)}}function gt(e,t,n,r,i,a){let o=r-t,s=i-n,c=Math.max(.5,Math.hypot(o,s));e.position.set((t+r)*.5,.075,(n+i)*.5),e.rotation.set(-Math.PI/2,0,0),e.rotation.order=`YXZ`,e.rotation.y=Math.atan2(-o,-s),e.scale.set(a,c,1)}function _t(e,t,n,r,i){let a=r-t,o=i-n,s=Math.max(.65,Math.min(1.85,Math.max(4,Math.hypot(a,o))/qe)),c=Math.max(.88,Math.min(1.38,.5+s*.5));e.position.set(t,0,n),e.rotation.set(0,Math.atan2(a,o),0),e.scale.set(c,c,s)}function vt(){for(let e=0;e<q.length;e++){let t=q[e];t.holder.visible=!1,t.assignedLineId=null,t.wasResolved=!1,t.slamNorm=0,t.playingPostSlam=!1}dt.clear()}let yt=0,bt=0,xt=!1,St=!1,Ct=!1,wt=0,Tt=0,Et=null,Dt=!1;function Ot(e){if(l)return;if(!e.aboard){s.visible=!1,Dt=!1,ke=!1,Re=!1,je=!1,Be=!1,Q=0,Fe=!1,Pe=!1,vt();return}if(!ft())return;let t=e.snapshot;(t.active||e.playerX>=110)&&(pt(),mt());let n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.reducedMotion?0:e.elapsedSec;se(n);let i=q.some(e=>e.playingPostSlam),a=t.active||t.trophyBuoy.active||t.projectiles.length>0||t.impacts.length>0||Q>0||i||ie>0;if(s.visible=a,Dt=t.active,Et=t.active?t.kind:null,!a){U.visible=!1,he.visible=!1,W.visible=!1,be.visible=!1,ve.visible=!1,X.visible=!1,vt(),yt=0,bt=0,xt=!1,St=!1,Ct=!1,wt=0,Tt=0,ke=!1,Re=!1,je=!1,Be=!1,Ve=null,Fe=!1,Pe=!1,ut.clear();return}let o=t.active&&t.kind===`giant_kraken`&&!!t.kraken;if(U.visible=o,yt=0,bt=0,o&&t.kraken){let i=t.kraken;U.position.set(i.anchorX,0,i.anchorZ),le.scale.setScalar(i.inkRadius),ce.uniforms.uTime.value=r,ce.uniforms.uOpacity.value=t.phase===`sinking`?Math.max(0,1-t.sinkProgress):1,ue.position.set(0,0,0);let a=Math.atan2(e.playerX-t.monsterX,e.playerZ-t.monsterZ);je?n>0&&(Ae=nt(Ae,a,1-Math.exp(-5.5*n))):(Ae=a,je=!0),ue.rotation.y=Ae,ke||(ke=!0,Me=0,Ne=0,$e(K,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),H(i.anchorX,i.anchorZ,12,`ink`,4.2,6.2,1.3,1.8));let o=i.whipLines.some(e=>e.resolved),s=i.whipLines.some(e=>!e.resolved&&e.progress>.02),c=t.hitFlash>Me+.15;Me=t.hitFlash,t.phase===`sinking`?($e(K,`Defeat_Submerge`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(Ne+=n,Ne>=.14&&(Ne=0,H(i.anchorX,i.anchorZ,4,`bubble`,2.6,3.6,1,2.2)))):c?($e(K,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),H(t.monsterX,t.monsterZ,6,`hit`,3.4,5,.95,1.2)):K?.currentClip===`Emerge`&&!et(K,.08)?o?$e(K,`Whip_Slam`,.14,{loop:`once`,clampWhenFinished:!1}):s&&$e(K,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):K?.currentClip===`Hit_Recoil`&&!et(K,.06)||(o?K?.currentClip!==`Whip_Slam`&&$e(K,`Whip_Slam`,.12,{loop:`once`,clampWhenFinished:!1}):s?$e(K,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):K?.currentClip===`Whip_Slam`&&!et(K,.08)||$e(K,`Idle_Loom`,.28,{loop:`repeat`})),tt(K,n),ht(K,t.hitFlash);for(let e=0;e<me.length;e++){let t=me[e],n=i.whipLines[e];n?(t.mesh.visible=!0,yt++,gt(t.mesh,n.startX,n.startZ,n.endX,n.endZ,n.width),t.mat.uniforms.uTime.value=r,t.mat.uniforms.uProgress.value=n.progress,t.mat.uniforms.uImpact.value=+!!n.resolved):t.mesh.visible=!1}let l=new Set,u=i.whipLines.slice(0,Ue);for(let e=0;e<u.length;e++){let r=u[e];l.add(r.id);let i=q.find(e=>e.assignedLineId===r.id);if(i||(i=q.find(e=>e.assignedLineId===null&&!e.playingPostSlam)??q.find(e=>e.assignedLineId===null)??q[e%Ue],i.assignedLineId=r.id,i.wasResolved=!1,i.slamNorm=0,i.playingPostSlam=!1),i.lastStartX=r.startX,i.lastStartZ=r.startZ,i.lastEndX=r.endX,i.lastEndZ=r.endZ,_t(i.holder,r.startX,r.startZ,r.endX,r.endZ),i.holder.visible=!0,ht(i.rig,t.hitFlash),r.resolved)i.wasResolved||(i.wasResolved=!0,i.playingPostSlam=!0,i.slamNorm=Math.max(i.slamNorm,Je),dt.has(r.id)||(dt.add(r.id),oe(r.startX,r.startZ,r.endX,r.endZ))),n>0&&(i.slamNorm=Math.min(1,i.slamNorm+n/Math.max(.25,i.clipDuration)));else{let e=Math.max(0,Math.min(Je,r.progress*Je));i.slamNorm=e}i.rig&&i.action&&(i.action.time=i.slamNorm*i.clipDuration,i.rig.mixer.update(0),n>0&&(i.rig.mixerTime+=n)),bt++}for(let e=0;e<q.length;e++){let t=q[e];t.assignedLineId!==null&&!l.has(t.assignedLineId)&&(t.assignedLineId=null,t.wasResolved||(t.holder.visible=!1,t.playingPostSlam=!1)),t.assignedLineId===null&&t.playingPostSlam&&(_t(t.holder,t.lastStartX,t.lastStartZ,t.lastEndX,t.lastEndZ),n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),bt++))}let d=i.grab,f=d.phase===`telegraph`&&!d.grabbed,p=d.grabbed;f&&!Pe&&(Q=0,$e(pe,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),H(d.targetX,d.targetZ,10,`foam`,3.4,5.2,1.05,1.4)),p&&!Fe&&(Q=0,$e(pe,`Grab_Constrict`,.2,{loop:`repeat`}),H(e.playerX,e.playerZ,8,`foam`,3,4.4,.95,1.2)),!p&&Fe&&(Q=Ye,$e(pe,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),H(Ie,Le,14,`foam`,4.8,6.4,1.25,1.4)),Pe=f,Fe=p,p?(Ie=e.playerX,Le=e.playerZ):f&&(Ie=d.targetX,Le=d.targetZ),Q>0&&!p&&!f&&(Q=Math.max(0,Q-n));let m=p||f||Q>0;if(W.visible=m,xt=m,m){let i=p?e.playerX:f?d.targetX:Ie,a=p?e.playerZ:f?d.targetZ:Le;W.position.set(i,0,a),de.position.set(0,0,0),!e.reducedMotion&&p&&(de.rotation.y+=n*.45),tt(pe,n),ht(pe,t.hitFlash),G.visible=p||f,fe.uniforms.uTime.value=r,fe.uniforms.uIntensity.value=p?.92:.45+d.windupProgress*.5}}else{ke=!1,je=!1;for(let e=0;e<me.length;e++)me[e].mesh.visible=!1;Fe&&(Fe=!1,Q=Ye,$e(pe,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),H(Ie,Le,12,`foam`,4.5,6,1.2,1.3)),Pe=!1,Q>0?(Q=Math.max(0,Q-n),W.visible=Q>0,xt=Q>0,G.visible=!1,tt(pe,n)):(W.visible=!1,xt=!1);for(let e=0;e<q.length;e++){let t=q[e];t.assignedLineId=null,t.playingPostSlam?(n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),bt++)):t.holder.visible=!1}}let c=t.active&&t.kind===`abyssal_rammer`&&!!t.rammer;if(he.visible=c,St=!1,Ct=!1,c&&t.rammer){let i=t.rammer;he.position.set(t.monsterX,0,t.monsterZ);let a=t.monsterHeading+Math.PI/2;Be?n>0&&(ze=nt(ze,a,1-Math.exp(-8*n))):(ze=a,Be=!0),ge.rotation.set(0,ze,0);let o=i.stunned&&t.hitFlash>.05&&!e.reducedMotion?t.hitFlash*.22:0;ge.position.set(o>0?Math.sin(r*48)*o:0,0,o>0?Math.cos(r*43)*o:0),Re||(Re=!0,Ve=null,Xe=0,st=!1,ct=0,lt=0,$e(J,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),H(t.monsterX,t.monsterZ,14,`foam`,4.4,6.6,1.35,1.8));let s=t.hitFlash>Xe+.15;if(Xe=t.hitFlash,i.subPhase===`stunned`&&Ve!==`stunned`?(st=!1,$e(J,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),H(t.monsterX,t.monsterZ,14,`foam`,4.6,6.8,1.3,1.6)):Ve===`stunned`&&i.subPhase!==`stunned`&&t.phase!==`sinking`&&(st=!0,$e(J,`Stun_Recover`,.18,{loop:`once`,clampWhenFinished:!1,forceRestart:!0})),t.phase===`sinking`)st=!1,$e(J,`Defeat_Dive`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(lt+=n,lt>=.13&&(lt=0,H(t.monsterX,t.monsterZ,4,`bubble`,2.8,3.8,1.05,2)));else if(i.subPhase===`stunned`)J?.currentClip===`Stun_Roll_Enter`?et(J,.06)&&$e(J,`Stun_Flail`,.18,{loop:`repeat`}):J?.currentClip!==`Stun_Flail`&&$e(J,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0}),s&&H(t.monsterX,t.monsterZ,7,`hit`,3.6,5.2,1,1.2);else if(s)st=!1,$e(J,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),H(t.monsterX,t.monsterZ,6,`hit`,3.4,4.8,.95,1.1);else if(J?.currentClip!==`Hit_Recoil`||et(J,.06)){if(i.subPhase===`telegraph`)st=!1,$e(J,`Charge_Telegraph`,.2,{loop:`once`,clampWhenFinished:!0});else if(i.subPhase===`charging`){if(st=!1,$e(J,`Charge_Torpedo`,.14,{loop:`repeat`}),n>0&&(ct+=n,ct>=.075)){ct=0;let e=Math.cos(t.monsterHeading),n=-Math.sin(t.monsterHeading),r=-n,i=e,a=t.monsterX+e*2.8,o=t.monsterZ+n*2.8;for(let t=-1;t<=1;t+=2)B(a+r*t*.9,.2,o+i*t*.9,r*t*(2.6+R()*1.4)-e*1.2,3.6+R()*1.8,i*t*(2.6+R()*1.4)-n*1.2,.95+R()*.4,.52+R()*.18,13.5,V(`foam`,R()))}}else st&&J?.currentClip===`Stun_Recover`&&!et(J,.06)||J?.currentClip===`Emerge`&&!et(J,.08)||(st=!1,$e(J,`Swim_Stalk`,.26,{loop:`repeat`}))}if(Ve=i.subPhase,tt(J,n),ht(J,t.hitFlash),J&&t.hitFlash<=.05){let e=J.materialsByName.get(`Mat_RammerBellyEmissive`);if(e){let t=i.stunned?2.6+.9*Math.sin(r*10):.45;for(let n=0;n<e.length;n++)e[n].emissiveIntensity=t}let t=J.materialsByName.get(`Mat_RammerGlowEmissive`);if(t){let e=i.armored?2.2+.7*Math.sin(r*14):.85;for(let n=0;n<t.length;n++)t[n].emissiveIntensity=e}}let c=i.chargeLane,l=c.active&&(i.subPhase===`telegraph`||i.subPhase===`charging`);be.visible=l,St=l,l&&(gt(be,c.startX,c.startZ,c.endX,c.endZ,c.width),ye.uniforms.uTime.value=r,ye.uniforms.uProgress.value=i.subPhase===`charging`?1:c.progress,ye.uniforms.uCharging.value=+(i.subPhase===`charging`)),ve.visible=i.stunned,Ct=i.stunned,i.stunned&&(_e.uniforms.uTime.value=r,_e.uniforms.uIntensity.value=.95)}else Re=!1,Be=!1,Ve=null,st=!1,be.visible=!1,ve.visible=!1;wt=0;for(let e=0;e<xe.length;e++){let n=xe[e],r=t.projectiles[e];if(r&&!r.resolved){n.mesh.visible=!0,wt++,n.mesh.position.set(r.x,Math.max(.25,r.y),r.z);let e=r.isStunWindow||r.isCrit?1.35:r.isHeated?1.22:1;n.mesh.scale.setScalar(e),r.isStunWindow?(n.mat.emissive.setHex(3604452),n.mat.emissiveIntensity=1.85):r.isCrit||r.isHeated?(n.mat.emissive.setHex(0xffd242),n.mat.emissiveIntensity=1.65):r.isArmored?(n.mat.emissive.setHex(8952251),n.mat.emissiveIntensity=.45):(n.mat.emissive.setHex(0xff8e34),n.mat.emissiveIntensity=.95)}else n.mesh.visible=!1}Tt=0;for(let e=0;e<Y.length;e++){let n=Y[e],r=t.impacts[e];if(r){if(n.mesh.visible=!0,Tt++,!ut.has(r.id)){if(ut.add(r.id),ut.size>64){let e=ut.values().next().value;typeof e==`number`&&ut.delete(e)}let e=r.kind===`hit_monster`||r.kind===`grab_break`?`hit`:r.kind===`whip_slam`?`whip`:`foam`;H(r.x,r.z,r.kind===`ram_impact`?9:5,e,3.2,4.8,.95,.8)}let e=Math.max(0,Math.min(1,r.elapsed/Math.max(.01,r.duration))),t=r.kind===`whip_slam`||r.kind===`ram_impact`?1.8+e*5.2:1+e*3.4;n.mesh.position.set(r.x,.12,r.z),n.mesh.scale.setScalar(t),r.kind===`hit_monster`||r.kind===`grab_break`?n.mat.color.setHex(0xffdc5c):r.kind===`hit_player`||r.kind===`ram_impact`?n.mat.color.setHex(0xff5a6e):r.kind===`whip_slam`?n.mat.color.setHex(0xff66cc):n.mat.color.setHex(0xdff8ff),n.mat.opacity=Math.sin(e*Math.PI)*.84}else n.mesh.visible=!1}let u=t.trophyBuoy;if(X.visible=u.active,u.active){X.position.set(u.x,e.reducedMotion?0:Math.sin(r*2.8)*.14,u.z),X.rotation.y=e.reducedMotion?0:r*.85;let t=.72+.28*Math.sin(r*4.5);Ee.scale.setScalar(2.4+t*.75),Z.opacity=.45+t*.35}}function kt(){let e=[];for(let t=0;t<q.length;t++){let n=q[t];n.holder.visible&&n.rig?.currentClip&&e.push(n.rig.currentClip)}return{mounted:c,active:Dt,kind:Et,krakenGlbLoaded:y,krakenWhipGlbLoaded:b,krakenGrabGlbLoaded:x,rammerGlbLoaded:C,visibleWhipLines:yt,whipArmActiveCount:bt,whipArmClips:e,grabTentacleVisible:xt,chargeLaneVisible:St,stunRingVisible:Ct,trophyBuoyVisible:X.visible,projectilesCount:wt,impactsCount:Tt,krakenClip:K?.currentClip??null,krakenMixerTime:Number((K?.mixerTime??0).toFixed(4)),grabClip:pe?.currentClip??null,grabMixerTime:Number((pe?.mixerTime??0).toFixed(4)),rammerClip:J?.currentClip??null,rammerMixerTime:Number((J?.mixerTime??0).toFixed(4)),splashParticleCount:ie,splashTotalEmitted:I}}function At(){l=!0;let e=[K,pe,J,...q.map(e=>e.rig)];for(let t of e)t&&(t.mixer.stopAllAction(),t.mixer.uncacheRoot(t.root));s.parent?.remove(s),ae(s),w.dispose(),T.dispose(),E.dispose(),ee.dispose(),te.dispose(),D.dispose(),ne.dispose(),A.dispose(),j.dispose(),c=!1}return{root:s,update:Ot,getStats:kt,dispose:At}}var ct=`
float vHash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = vHash21(i);
  float b = vHash21(i + vec2(1.0, 0.0));
  float c = vHash21(i + vec2(0.0, 1.0));
  float d = vHash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm3(vec2 p) {
  float v = 0.0;
  float amp = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  v += amp * vNoise(p); p = rot * p * 2.07 + vec2(17.1, 31.7); amp *= 0.50;
  v += amp * vNoise(p); p = rot * p * 2.09 + vec2(11.3, 19.4); amp *= 0.50;
  v += amp * vNoise(p);
  return clamp(v / 0.945, 0.0, 1.0);
}
float seafoamLace(vec2 p) {
  float w = fbm3(p * 0.62);
  float c = fbm3(p * 1.92 + vec2(w * 2.15, -w * 1.85));
  float ridge = max(0.0, 1.0 - abs(c * 2.0 - 1.0));
  return ridge * ridge * sqrt(ridge);
}
float gauss(float x, float sigma) {
  float k = x / max(0.0001, sigma);
  return exp(-(k * k));
}
`;function lt(e,t,n,r,i){let a=n?2:1,o=e*2,s=o*a,c=new Float32Array(s*3),l=new Float32Array(s*2),d=[];for(let t=0;t<a;t++){let n=t*o;for(let t=0;t<e;t++){let r=t/Math.max(1,e-1),i=n+t*2;if(l[(i+0)*2+0]=0,l[(i+0)*2+1]=r,l[(i+1)*2+0]=1,l[(i+1)*2+1]=r,t<e-1){let e=i,t=i+1,n=i+2,r=i+3;d.push(e,t,n,t,r,n)}}}let f=new x,p=new D(c,3);p.setUsage(u),f.setAttribute(`position`,p),f.setAttribute(`uv`,new D(l,2)),f.setIndex(d);let m=new k(f,t);return m.name=r,m.frustumCulled=!1,m.renderOrder=i,m.visible=!1,m.castShadow=!1,m.receiveShadow=!1,{mesh:m,geometry:f,positions:c,maxPoints:e,crossed:n}}function ut(e,t,n,r,i,a,o,s,c){let l=Math.min(e.maxPoints,Math.max(2,n)),u=e.positions,d=e.maxPoints*2,f=e.crossed?2:1;for(let n=0;n<e.maxPoints;n++){let e=Math.min(n,l-1),p=t[e*3+0],m=t[e*3+1],h=t[e*3+2],g=Math.max(0,e-1),_=Math.min(l-1,e+1),v=t[_*3+0]-t[g*3+0],y=t[_*3+1]-t[g*3+1],b=t[_*3+2]-t[g*3+2],x=Math.hypot(v,y,b);x>1e-5?(v/=x,y/=x,b/=x):(v=1,y=0,b=0);let S=y*c-b*s,C=b*o-v*c,w=v*s-y*o,T=Math.hypot(S,C,w);T<1e-4&&(S=0,C=b,w=-y,T=Math.hypot(S,C,w)||1),S/=T,C/=T,w/=T;let E=y*w-b*C,ee=b*S-v*w,te=v*C-y*S,D=e/Math.max(1,l-1),ne=a+(1-a)*Math.min(1,D*5),O=i+(1-i)*Math.min(1,(1-D)*4),k=r*ne*O;for(let e=0;e<f;e++){let t=e===0?S:E,r=e===0?C:ee,i=e===0?w:te,a=e*d+n*2;u[(a+0)*3+0]=p-t*k,u[(a+0)*3+1]=m-r*k,u[(a+0)*3+2]=h-i*k,u[(a+1)*3+0]=p+t*k,u[(a+1)*3+1]=m+r*k,u[(a+1)*3+2]=h+i*k}}e.geometry.getAttribute(`position`).needsUpdate=!0}function dt(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m=!1){let h=Math.floor(u*16+d*3.1)*.73+u*4.5;for(let u=0;u<t;u++){let g=u/Math.max(1,t-1),_=n+(a-n)*g,v=r+(o-r)*g,y=i+(s-i)*g,b=Math.sin(g*Math.PI),x=Math.sin(g*17.5+h+d*5.7)*.62+Math.sin(g*33.1-h*1.4+d*2.3)*.38,S=Math.cos(g*13.7-h*1.15+d*8.1)*.65+Math.sin(g*27.9+h*1.6+d*4.1)*.35;if(m){let t=x*c*b,n=S*c*b;e[u*3+0]=_+t,e[u*3+1]=v,e[u*3+2]=y+n}else{let t=x*c*b,n=l*b+S*c*.42*b;e[u*3+0]=_+f*t,e[u*3+1]=Math.max(.38,v+n),e[u*3+2]=y+p*t}}}function ft(e,t,n,r=.96){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1},uSeed:{value:0},uCoreColor:{value:new _(e)},uMidColor:{value:new _(t)},uFringeColor:{value:new _(n)},uMaxAlpha:{value:r}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uSeed;
      uniform vec3 uCoreColor;
      uniform vec3 uMidColor;
      uniform vec3 uFringeColor;
      uniform float uMaxAlpha;
      varying vec2 vUv;
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        float across = abs(vUv.x * 2.0 - 1.0);
        float along = vUv.y;

        // Subtle high-frequency electric edge crackle along the ribbon
        float crack = fbm3(vec2(along * 14.0 - uTime * 15.0 + uSeed * 3.1, uSeed * 2.7)) - 0.5;
        float dist = max(0.0, across + crack * 0.24);

        float core = gauss(dist, 0.26);
        float mid  = gauss(dist, 0.54);
        float halo = gauss(dist, 0.88);

        // Travelling voltage surge pulse along the bolt
        float pulse = 0.84 + 0.16 * sin(along * 18.0 - uTime * 22.0 + uSeed * 4.3);
        float endFade = smoothstep(0.0, 0.035, along) * (1.0 - smoothstep(0.94, 1.0, along));

        vec3 col = mix(uFringeColor, uMidColor, clamp(mid * 1.25, 0.0, 1.0));
        col = mix(col, uCoreColor, clamp(core * 1.35, 0.0, 1.0));

        float alpha = clamp((halo * 0.44 + mid * 0.46 + core * 0.55) * pulse * endFade * uIntensity, 0.0, uMaxAlpha);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function pt(e,t,n,r,i){let a=(r+1)*(i+1),o=new Float32Array(a*3),s=new Float32Array(a*2),c=[],l=0;for(let a=0;a<=r;a++){let c=a/r,u=e+(t-e)*c;for(let e=0;e<=i;e++){let t=e/i,r=(t*2-1)*n;o[l*3+0]=Math.cos(r)*u,o[l*3+1]=0,o[l*3+2]=-Math.sin(r)*u,s[l*2+0]=t,s[l*2+1]=c,l+=1}}let u=i+1;for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=e*u+t,r=n+1,i=n+u,a=i+1;c.push(n,i,r,r,i,a)}let d=new x;return d.setAttribute(`position`,new D(o,3)),d.setAttribute(`uv`,new D(s,2)),d.setIndex(c),d}function mt(e,t,n,r,i){let a=(i+1)*(r+1),o=new Float32Array(a*3),s=new Float32Array(a*2),c=[],l=0;for(let a=0;a<=i;a++){let c=a/i,u=Math.sin(c*Math.PI*.78)*1.45-c*.35,d=c**.85*n;for(let n=0;n<=r;n++){let i=n/r,a=(i*2-1)*t,f=Math.sin(i*Math.PI),p=1+.25*Math.sin(i*Math.PI*3)*Math.sin(i*Math.PI*3),m=d*(.28+.72*Math.sqrt(Math.max(0,f)))*p,h=e+u*(.4+.6*f);o[l*3+0]=Math.cos(a)*h,o[l*3+1]=m,o[l*3+2]=-Math.sin(a)*h,s[l*2+0]=i,s[l*2+1]=c,l+=1}}let u=r+1;for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*u+t,r=n+1,i=n+u,a=i+1;c.push(n,r,i,r,a,i)}let d=new x;return d.setAttribute(`position`,new D(o,3)),d.setAttribute(`uv`,new D(s,2)),d.setIndex(c),d}function ht(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uWorldRadius:{value:25},uConeHalfAngle:{value:28*Math.PI/180},uProgress:{value:0},uStage:{value:0},uSweepNorm:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec2 vWorldLocal;
      void main() {
        vUv = uv;
        vWorldLocal = vec2(position.x, position.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uWorldRadius;
      uniform float uConeHalfAngle;
      uniform float uProgress;
      uniform float uStage;
      uniform float uSweepNorm;
      varying vec2 vUv;
      varying vec2 vWorldLocal;
      ${ct}

      void main() {
        float r = length(vWorldLocal);
        float ang = atan(-vWorldLocal.y, vWorldLocal.x);
        float normAng = ang / max(0.12, uConeHalfAngle); // -1..+1 inside exact 56 deg hitbox

        // Organic world-meter warping so flanks & wave crest feel like sculpted ocean water (0 ruler wedges!)
        float warpA = (fbm3(vWorldLocal * 0.24 - vec2(uTime * 1.6, 0.0)) - 0.5) * 0.22;
        float warpR = (fbm3(vWorldLocal * 0.30 + vec2(-uTime * 2.1, uTime * 0.9)) - 0.5) * 2.1;
        float absAng = abs(normAng + warpA);
        if (absAng > 1.24) discard;

        // Swelling outer wave crest position (startup rises 0.52 -> 0.96, active surges right at 0.96..1.02)
        float frontFrac = uStage < 0.5 ? mix(0.56, 0.98, clamp(uProgress, 0.0, 1.0)) : 1.0;
        float targetR = uWorldRadius * frontFrac;
        float dr = r - (targetR + warpR * 0.65);

        // Angled flanks soften smoothly into water spray
        float flankEnv = 1.0 - smoothstep(0.84, 1.18, absAng);

        // Thick sculpted coral-crimson crescent wave body behind the leading crest (~7.2m deep churning surf!)
        float crestBand = exp(-((dr * dr) / 14.5)) * flankEnv;
        float behindBody = smoothstep(-9.5, -1.8, dr) * (1.0 - smoothstep(-0.3, 1.6, dr)) * flankEnv;
        // Subtle inner water charge caustics inside the sector so player reads full 25m zone
        float innerDanger = smoothstep(3.5, 8.0, r) * (1.0 - smoothstep(targetR - 1.2, targetR + 1.2, r)) * flankEnv;
        float caustic = seafoamLace(vWorldLocal * 0.28 - vec2(uTime * 2.2, 0.0));

        // Frothy white-coral curling wave lip right along the outer arc
        float foamN = seafoamLace(vWorldLocal * 0.52 - vec2(uTime * 3.1, uTime * 0.8));
        float leadingLip = gauss(dr - 0.35, 1.15) * (0.55 + 0.65 * foamN) * flankEnv;
        float sprayFront = gauss(dr - 1.55, 1.35) * smoothstep(0.32, 0.78, foamN) * flankEnv * 0.72;

        // Sweep focus highlight (vivid electric plasma splash where sweeping tendrils strike the crest!)
        float sweepDist = normAng - uSweepNorm;
        float sweepBoost = uStage > 0.5 ? (0.45 + 0.55 * gauss(sweepDist, 0.42)) : 0.78;

        // Rich Option 1B coral-crimson & frothy coral-white palette (NormalBlending -> deep contrast!)
        vec3 deepCrimson = vec3(0.58, 0.11, 0.11); // #941c1c deep turbulent trough
        vec3 coralRed    = vec3(0.92, 0.28, 0.22); // #eb4738 vivid coral-crimson storm wave
        vec3 warmCoral   = vec3(0.99, 0.54, 0.44); // #fc8a70 sunlit coral foam swell
        vec3 frothWhite  = vec3(1.00, 0.93, 0.90); // #ffede6 frothy seafoam breaking lip
        vec3 cyanSpark   = vec3(0.65, 0.97, 1.00); // electric cyan reflection near sweep impact

        float surfMix = clamp(behindBody * 0.78 + crestBand * 0.85, 0.0, 1.0);
        vec3 col = mix(deepCrimson, coralRed, clamp(0.35 + surfMix * 0.65 + caustic * 0.25, 0.0, 1.0));
        col = mix(col, warmCoral, clamp(crestBand * (0.45 + 0.55 * foamN), 0.0, 1.0));
        col = mix(col, frothWhite, clamp(leadingLip * 1.15 + sprayFront * 0.85, 0.0, 1.0));
        col = mix(col, cyanSpark, clamp((uStage > 0.5 ? gauss(sweepDist, 0.25) : 0.0) * leadingLip * 0.48, 0.0, 0.55));

        float innerAlpha = innerDanger * (0.14 + caustic * 0.22) * (uStage > 0.5 ? 0.85 : 0.75);
        float crestAlpha = (behindBody * 0.62 + crestBand * 0.52 + leadingLip * 0.88 + sprayFront * 0.58) * sweepBoost;
        float alpha = clamp(max(innerAlpha, crestAlpha), 0.0, 0.92);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function gt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1},uSweepNorm:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uSweepNorm;
      varying vec2 vUv;
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        float u = vUv.x;
        float h = vUv.y;
        float normAng = u * 2.0 - 1.0;

        float f1 = fbm3(vec2(u * 10.5, h * 3.8 - uTime * 4.4));
        float f2 = seafoamLace(vec2(u * 15.0 + f1 * 0.8, h * 5.2 - uTime * 5.8));

        // Undulating breaking wave profile along the arc (tall crashing crests + lacy spray top)
        float edgeFade = smoothstep(0.0, 0.14, u) * (1.0 - smoothstep(0.86, 1.0, u));
        float topCut = 1.0 - smoothstep(0.38 + f1 * 0.52, 0.99, h);
        float baseBlend = smoothstep(0.0, 0.16, h);
        float density = edgeFade * topCut * baseBlend * (0.58 + 0.58 * f1);
        if (density < 0.03) discard;

        float sweepHi = 0.65 + 0.35 * gauss(normAng - uSweepNorm, 0.45);
        vec3 crimsonBase = vec3(0.76, 0.17, 0.15);
        vec3 coralMid    = vec3(0.95, 0.38, 0.30);
        vec3 foamCrest   = vec3(1.00, 0.94, 0.91);

        vec3 col = mix(crimsonBase, coralMid, smoothstep(0.08, 0.55, h));
        col = mix(col, foamCrest, clamp(smoothstep(0.42, 0.86, h) * 0.88 + f2 * 0.62, 0.0, 1.0));

        float alpha = clamp(density * (0.76 + 0.24 * f2) * sweepHi * uIntensity, 0.0, 0.88);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function _t(e,t){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1},uSeed:{value:0},uBaseColor:{value:new _(e)},uTopColor:{value:new _(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uSeed;
      uniform vec3 uBaseColor;
      uniform vec3 uTopColor;
      varying vec2 vUv;
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        float sx = vUv.x * 2.0 - 1.0;
        float h = vUv.y;

        // Fan outward slightly as geyser shoots upward
        float widthEnv = mix(0.46, 0.88, h);
        float curl = (fbm3(vec2(sx * 2.2 + uSeed, h * 3.2 - uTime * 5.2)) - 0.5) * 0.45;
        float radial = gauss(sx + curl, widthEnv * 0.56);
        float streak = fbm3(vec2((sx + curl) * 5.2 + uSeed * 2.3, h * 3.8 - uTime * 7.2));
        float lace = seafoamLace(vec2(sx * 4.0 + uSeed, h * 4.5 - uTime * 6.4));

        float baseIn = smoothstep(0.0, 0.14, h);
        float topOut = 1.0 - smoothstep(0.35 + streak * 0.58, 1.0, h);
        float body = radial * baseIn * topOut * smoothstep(0.18, 0.72, streak + (1.0 - h) * 0.35);
        if (body < 0.025) discard;

        vec3 col = mix(uBaseColor, uTopColor, clamp(smoothstep(0.18, 0.82, h) * 0.82 + lace * 0.48, 0.0, 1.0));
        float alpha = clamp(body * (0.78 + 0.35 * lace) * uIntensity, 0.0, 0.88);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function vt(){let e=new Float32Array([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0,0,0,-.5,0,0,.5,0,1,-.5,0,1,.5]),t=new Float32Array([0,0,1,0,0,1,1,1,0,0,1,0,0,1,1,1]),n=[0,1,2,1,3,2,4,5,6,5,7,6],r=new x;return r.setAttribute(`position`,new D(e,3)),r.setAttribute(`uv`,new D(t,2)),r.setIndex(n),r}function yt(){let e=new Float32Array([0,0,-.5,1,0,-.5,0,0,.5,1,0,.5]),t=new Float32Array([0,0,1,0,0,1,1,1]),n=[0,2,1,1,2,3],r=new x;return r.setAttribute(`position`,new D(e,3)),r.setAttribute(`uv`,new D(t,2)),r.setIndex(n),r}function bt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uWorldLength:{value:28},uWorldWidth:{value:4.6},uProgress:{value:0},uStage:{value:0}},vertexShader:`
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
      uniform float uStage;
      varying vec2 vUv;
      ${ct}

      void main() {
        // World-meter coordinates along corridor: xM in [0..length], zM in [-halfPad..+halfPad]
        float padWidth = uWorldWidth * 2.25;
        float xM = vUv.x * uWorldLength;
        float zM = (vUv.y - 0.5) * padWidth;
        float halfW = uWorldWidth * 0.5;
        float absZ = abs(zM);

        // Sharp V-chevron prow tip at the far end of the lane (xM near uWorldLength)
        float tipDist = uWorldLength - xM;
        float prowLimit = halfW * clamp(tipDist / 4.2, 0.0, 1.0);
        // High-frequency serrated electric zigzag teeth along both flanks (Option 2A signature!)
        float toothPhase = xM * 0.72 - uTime * 9.5;
        float sawTooth = abs(fract(toothPhase * 0.35) * 2.0 - 1.0) * 2.0 - 1.0;
        float jagNoise = (fbm3(vec2(xM * 0.55 - uTime * 5.2, sign(zM) * 3.7)) - 0.5) * 1.45;
        float borderZ = prowLimit + sawTooth * 0.62 + jagNoise * 0.68;

        // Clean entry & far-tip bounds
        float endFade = smoothstep(0.0, 1.8, xM) * smoothstep(0.0, 0.85, tipDist);
        if (endFade <= 0.01) discard;

        // Distance from the serrated electric flank edge
        float edgeDist = abs(absZ - borderZ);
        float coralBorder = gauss(edgeDist, 0.52);
        float cyanCoreLine = gauss(edgeDist, 0.16);
        // Secondary outer crackling electric spikes jutting outward
        float outerTooth = gauss(absZ - (borderZ + 0.72), 0.38) * smoothstep(0.28, 0.82, sawTooth * 0.5 + 0.5);

        // Frothy white-cyan churning wake inside the corridor
        float insideMask = 1.0 - smoothstep(borderZ - 0.55, borderZ + 0.25, absZ);
        float wakeLace = seafoamLace(vec2(xM * 0.38 - uTime * 6.8, zM * 0.65));
        float wakeStreak = fbm3(vec2(xM * 0.26 - uTime * 8.2, zM * 1.15));
        // Travelling forward surge chevrons during startup so direction is unmistakably readable!
        float chevCoord = xM * 0.42 - absZ * 0.58 - uTime * 6.2;
        float chevWave = pow(max(0.0, 0.5 + 0.5 * sin(chevCoord * 3.14159)), 3.0) * insideMask;

        // Option 2A Palette: Deep crimson outer jag -> vivid coral-red fringe -> crisp ice-cyan & frothy white wake!
        vec3 deepWake    = vec3(0.08, 0.38, 0.50);
        vec3 cyanWake    = vec3(0.48, 0.93, 0.99);
        vec3 foamWhite   = vec3(0.95, 0.99, 1.00);
        vec3 coralBorderCol = vec3(0.98, 0.29, 0.22); // #fa4a38 vivid serrated coral-crimson border
        vec3 hotCoral    = vec3(1.00, 0.62, 0.46);

        vec3 col = mix(deepWake, cyanWake, clamp(wakeStreak * 0.85 + chevWave * 0.45, 0.0, 1.0));
        col = mix(col, foamWhite, clamp(wakeLace * 0.92 + chevWave * 0.38, 0.0, 1.0));
        col = mix(col, coralBorderCol, clamp(coralBorder * 1.15 + outerTooth * 0.95, 0.0, 1.0));
        col = mix(col, hotCoral, clamp(coralBorder * 0.55, 0.0, 1.0));
        col = mix(col, foamWhite, clamp(cyanCoreLine * 0.95, 0.0, 1.0));

        float stageGain = uStage > 1.5 ? 0.35 : (uStage > 0.5 ? 1.0 : mix(0.68, 0.98, uProgress));
        float innerAlpha = insideMask * (0.26 + wakeLace * 0.42 + chevWave * 0.28);
        float borderAlpha = coralBorder * 0.92 + cyanCoreLine * 0.72 + outerTooth * 0.65;
        float alpha = clamp(max(innerAlpha, borderAlpha) * endFade * stageGain, 0.0, 0.94);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function xt(){let e=new Float32Array(630),t=new Float32Array(420),n=[];for(let r=0;r<2;r++){let i=r===0?-1:1,a=r*105,o=0;for(let n=0;n<=6;n++){let r=n/6;for(let n=0;n<=14;n++){let s=n/14,c=-s*10.6,l=(.14+s**.74*4.65)*i,u=Math.sin(r*Math.PI*.65)*(.55+s*1.15)*i,d=.3+r**.88*(.95+Math.sin(s*Math.PI*.85)*2.65),f=a+o;e[f*3+0]=c,e[f*3+1]=d,e[f*3+2]=l+u,t[f*2+0]=s,t[f*2+1]=r,o+=1}}for(let e=0;e<6;e++)for(let t=0;t<14;t++){let r=a+e*15+t,i=r+1,o=r+15,s=o+1;n.push(r,i,o,i,s,o)}}let r=new x;return r.setAttribute(`position`,new D(e,3)),r.setAttribute(`uv`,new D(t,2)),r.setIndex(n),r}function St(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        float along = vUv.x; // 0 = razor prow tip -> 1 = trailing spray
        float h = vUv.y;     // 0 = waterline -> 1 = top wave edge

        float flow = fbm3(vec2(along * 6.5 - uTime * 8.5, h * 4.2));
        float lace = seafoamLace(vec2(along * 11.0 - uTime * 11.0, h * 5.0));

        // Razor-sharp glowing coral-crimson shock cutting edge along prow nose + upper rim!
        float prowEdge = gauss(along, 0.14);
        float topRim = gauss(h - 0.82, 0.18) * (1.0 - smoothstep(0.75, 1.0, along));
        float bottomLip = gauss(h - 0.12, 0.16);
        float tailFade = 1.0 - smoothstep(0.62 + flow * 0.28, 1.0, along);
        float topFade = 1.0 - smoothstep(0.55 + flow * 0.40, 1.0, h);

        vec3 cyanWater  = vec3(0.24, 0.80, 0.94);
        vec3 frothWhite = vec3(0.95, 0.99, 1.00);
        vec3 coralShock = vec3(1.00, 0.32, 0.24); // vivid coral-crimson bow shock!
        vec3 coralHot   = vec3(1.00, 0.78, 0.66);

        vec3 col = mix(cyanWater, frothWhite, clamp(lace * 0.95 + flow * 0.45, 0.0, 1.0));
        float coralMask = clamp(prowEdge * 1.15 + bottomLip * 0.92 + topRim * 0.85, 0.0, 1.0);
        col = mix(col, coralShock, coralMask);
        col = mix(col, coralHot, clamp(prowEdge * 0.85 + bottomLip * 0.45, 0.0, 1.0));

        float body = (0.48 + 0.52 * flow) * tailFade * max(topFade, topRim * 0.85);
        float alpha = clamp((body * 0.76 + coralMask * 0.55) * uIntensity, 0.0, 0.94);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Ct(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uWorldRadius:{value:5.5},uStage:{value:0},uProgress:{value:0},uSeed:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uWorldRadius;
      uniform float uStage;
      uniform float uProgress;
      uniform float uSeed;
      varying vec2 vUv;
      ${ct}

      void main() {
        // Quad is padded to 1.28x uWorldRadius so outer spiral foam arms feather organically!
        vec2 p = (vUv * 2.0 - 1.0) * 1.28;
        float rNorm = length(p);
        if (rNorm >= 1.26) discard;
        float rM = rNorm * uWorldRadius;
        float theta = atan(p.y, p.x);

        // Fast logarithmic whirlpool swirl (Option 3A iconic spiral eddies!)
        float spinSpeed = uStage > 0.5 ? 5.6 : 3.2;
        float swirlAng = theta + (1.0 - clamp(rNorm, 0.0, 1.2)) * 5.4 - uTime * spinSpeed + uSeed * 2.1;
        vec2 swirlUv = vec2(cos(swirlAng), sin(swirlAng)) * rM * 0.45;
        float eddyA = fbm3(swirlUv + vec2(uTime * 1.2, -uTime * 0.9));
        float eddyB = seafoamLace(swirlUv * 1.55 - vec2(uTime * 1.8, uTime * 1.4));

        // 5 distinct sculpted spiral foam bands curling smoothly into the lightning impact center!
        float spiralArm = 0.5 + 0.5 * sin(theta * 4.0 + rNorm * 11.5 - uTime * spinSpeed * 1.65 + eddyA * 2.8);
        float spiralRidge = spiralArm * spiralArm * spiralArm;

        // Crisp orchid-magenta foam outer rim right at r = uWorldRadius (rNorm = 1.0)
        float rimWarp = (eddyA - 0.5) * 0.14;
        float outerRim = gauss((rNorm + rimWarp) - 0.96, 0.10) * (0.70 + 0.45 * eddyB);
        float midSwirl = smoothstep(0.06, 0.35, rNorm) * (1.0 - smoothstep(0.86, 1.18, rNorm));
        // Luminous violet-white lightning strike eye at center (intensifies dramatically when active!)
        float centerGlow = gauss(rNorm, uStage > 0.5 ? 0.32 : 0.24) * (uStage > 0.5 ? 1.25 : 0.58);

        // Option 3A Rich Plum-Indigo -> Royal Violet -> Orchid-Magenta -> Ice-Lavender Foam palette!
        vec3 deepPlum      = vec3(0.14, 0.05, 0.28); // #240d47 deep whirlpool trough
        vec3 royalViolet   = vec3(0.49, 0.17, 0.84); // #7d2bd6 rich violet water eddy
        vec3 orchidMagenta = vec3(0.84, 0.48, 1.00); // #d67aff bright orchid foam rim
        vec3 iceLavender   = vec3(0.96, 0.91, 1.00); // #f5e8ff luminous strike center & crisp crest

        vec3 col = mix(deepPlum, royalViolet, clamp(eddyA * 0.85 + spiralRidge * 0.55, 0.0, 1.0));
        col = mix(col, orchidMagenta, clamp(spiralRidge * 0.82 + outerRim * 0.95 + eddyB * 0.42, 0.0, 1.0));
        col = mix(col, iceLavender, clamp(centerGlow * 1.10 + outerRim * eddyB * 0.72 + spiralRidge * eddyB * 0.48, 0.0, 1.0));

        float stageGain = uStage > 0.5 ? 1.0 : mix(0.62, 0.92, uProgress);
        float alpha = clamp(
          (midSwirl * (0.48 + 0.42 * spiralRidge + 0.25 * eddyA) + outerRim * 0.88 + centerGlow * 0.92) * stageGain,
          0.0,
          0.94
        );
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function wt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uLength:{value:10},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uLength;
      uniform float uIntensity;
      varying vec2 vUv;
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        float xM = vUv.x * uLength;
        float across = abs(vUv.y * 2.0 - 1.0);
        // Flowing directional arrow chevrons pointing from start -> end!
        float chevCoord = xM * 0.55 - across * 1.35 - uTime * 4.2;
        float chev = pow(max(0.0, 0.5 + 0.5 * sin(chevCoord * 6.28318)), 3.0);
        float centerLane = gauss(across, 0.52);
        float rail = gauss(across - 0.66, 0.14);
        float ends = smoothstep(0.0, 0.10, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x));

        vec3 violet = vec3(0.58, 0.25, 0.94);
        vec3 cyan   = vec3(0.56, 0.94, 1.00);
        vec3 white  = vec3(0.96, 0.92, 1.00);

        vec3 col = mix(violet, cyan, clamp(chev * 0.78 + rail * 0.45, 0.0, 1.0));
        col = mix(col, white, clamp(chev * centerLane * 0.65, 0.0, 1.0));

        float alpha = clamp((centerLane * (0.20 + chev * 0.68) + rail * 0.55) * ends * uIntensity, 0.0, 0.80);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Tt(e,t,n,r=24){let i=(r+1)*2,a=new Float32Array(i*3),o=new Float32Array(i*2),s=[];for(let i=0;i<=r;i++){let c=i/r,l=c*Math.PI*2,u=Math.cos(l),d=Math.sin(l);if(a[i*2*3+0]=u*e,a[i*2*3+1]=0,a[i*2*3+2]=d*e,o[i*2*2+0]=c,o[i*2*2+1]=0,a[(i*2+1)*3+0]=u*t,a[(i*2+1)*3+1]=n,a[(i*2+1)*3+2]=d*t,o[(i*2+1)*2+0]=c,o[(i*2+1)*2+1]=1,i<r){let e=i*2,t=e+1,n=e+2,r=e+3;s.push(e,n,t,t,n,r)}}let c=new x;return c.setAttribute(`position`,new D(a,3)),c.setAttribute(`uv`,new D(o,2)),c.setIndex(s),c}function Et(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1},uSeed:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform float uSeed;
      varying vec2 vUv;
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        float u = vUv.x;
        float h = vUv.y;

        // 10 crisp radial splash petals erupting upward around the sky-bolt strike!
        float petal = 0.5 + 0.5 * sin(u * 62.83185 + uSeed * 3.1 + sin(u * 25.13 - uTime * 7.0) * 0.7);
        float sprayN = fbm3(vec2(u * 14.0 + uSeed, h * 3.6 - uTime * 8.5));
        float lace = seafoamLace(vec2(u * 18.0, h * 4.4 - uTime * 9.5));

        float crestH = 0.32 + petal * 0.44 + sprayN * 0.24;
        float topCut = 1.0 - smoothstep(crestH - 0.16, crestH + 0.05, h);
        float baseIn = smoothstep(0.0, 0.10, h);
        float mask = topCut * baseIn * (0.55 + 0.55 * petal);
        if (mask < 0.03) discard;

        vec3 violetWater = vec3(0.54, 0.22, 0.88);
        vec3 orchidSpray = vec3(0.84, 0.56, 1.00);
        vec3 whiteFoam   = vec3(0.97, 0.93, 1.00);

        vec3 col = mix(violetWater, orchidSpray, clamp(h * 0.85 + sprayN * 0.40, 0.0, 1.0));
        col = mix(col, whiteFoam, clamp(smoothstep(0.45, 0.92, h) * 0.75 + lace * 0.65, 0.0, 1.0));

        float alpha = clamp(mask * (0.78 + 0.28 * lace) * uIntensity, 0.0, 0.90);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Dt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uInnerSafeRadius:{value:13},uOuterRadius:{value:46},uChannelProgress:{value:0},uStage:{value:0},uWaveRadius:{value:13},uWaveThickness:{value:4.2}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uInnerSafeRadius;
      uniform float uOuterRadius;
      uniform float uChannelProgress;
      uniform float uStage;
      uniform float uWaveRadius;
      uniform float uWaveThickness;
      varying vec2 vUv;
      ${ct}

      void main() {
        // Quad covers radius = 49.5m (padded slightly past 46m outer rim!)
        float padR = uOuterRadius + 3.5;
        vec2 worldP = (vUv * 2.0 - 1.0) * padR;
        float rM = length(worldP);
        if (rM >= padR - 0.25) discard;
        float theta = atan(worldP.y, worldP.x);

        // --- CALM SUNLIT TURQUOISE INNER EYE (r <= 13.0 m) ---
        // Crisp calm shoreline ring at r = 13.0 m so player unmistakably sees the safe flank zone!
        float eyeFoamDist = rM - uInnerSafeRadius;
        float eyeShore = gauss(eyeFoamDist, 0.72) * (0.72 + 0.35 * sin(theta * 14.0 + uTime * 3.5));

        if (uStage < 0.5) {
          // CHANNEL PHASE: TWO MASSIVE COUNTER-ROTATING SOLAR-AMBER STORM-CURRENT RINGS!
          // Inner Golden Band: 13.0 m .. 29.0 m (rotating CW: +uTime)
          // Outer Golden Band: 29.0 m .. 46.0 m (rotating CCW: -uTime!)
          float midSplit = 29.0;
          float inInnerBand = smoothstep(uInnerSafeRadius - 0.4, uInnerSafeRadius + 1.8, rM) *
                              (1.0 - smoothstep(midSplit - 2.2, midSplit + 1.4, rM));
          float inOuterBand = smoothstep(midSplit - 1.4, midSplit + 2.2, rM) *
                              (1.0 - smoothstep(uOuterRadius - 2.0, uOuterRadius + 1.4, rM));

          // Inner band swirls CW
          float angCW = theta + rM * 0.14 - uTime * 1.45;
          vec2 uvCW = vec2(cos(angCW), sin(angCW)) * (rM * 0.16);
          float fCW = fbm3(uvCW + vec2(uTime * 0.7, -uTime * 0.5));
          float streamCW = 0.5 + 0.5 * sin(theta * 5.0 + rM * 0.62 - uTime * 4.4 + fCW * 3.4);
          float goldBandCW = streamCW * streamCW;
          float foamCW = seafoamLace(uvCW * 1.65 - vec2(uTime * 1.4, 0.0));

          // Outer band swirls CCW (counter-rotating!)
          float angCCW = theta - rM * 0.11 + uTime * 1.20;
          vec2 uvCCW = vec2(cos(angCCW), sin(angCCW)) * (rM * 0.13);
          float fCCW = fbm3(uvCCW + vec2(-uTime * 0.6, uTime * 0.6));
          float streamCCW = 0.5 + 0.5 * sin(theta * 7.0 - rM * 0.52 + uTime * 3.9 + fCCW * 3.2);
          float goldBandCCW = streamCCW * streamCCW;
          float foamCCW = seafoamLace(uvCCW * 1.55 + vec2(uTime * 1.3, 0.0));

          // Crisp golden current borders at r = 14.5m, 29.0m, and 44.2m
          float innerCrestRing = gauss(rM - (uInnerSafeRadius + 1.6), 1.45) * (0.65 + 0.45 * foamCW);
          float shearRing      = gauss(rM - midSplit, 1.55) * (0.60 + 0.45 * max(foamCW, foamCCW));
          float outerGoldRim   = gauss(rM - (uOuterRadius - 1.8), 1.65) * (0.65 + 0.45 * foamCCW);

          // Outer deep-violet storm boundary ring right at 46.0 m (framing the snapping 3D purple arcs!)
          float violetRimDist = rM - uOuterRadius;
          float violetRim = gauss(violetRimDist, 1.45) * (0.72 + 0.35 * sin(theta * 18.0 - uTime * 9.0 + fCCW * 4.0));

          // Combine inner + outer amber intensities (with rich dark-ocean contrast between streams just like Option 4B!)
          float amberStrength =
            inInnerBand * (0.28 + goldBandCW * 0.72 + foamCW * 0.25) +
            inOuterBand * (0.26 + goldBandCCW * 0.74 + foamCCW * 0.25) +
            innerCrestRing * 0.65 + shearRing * 0.55 + outerGoldRim * 0.72;
          float goldWhiteHighlight =
            inInnerBand * goldBandCW * foamCW * 0.85 +
            inOuterBand * goldBandCCW * foamCCW * 0.85 +
            (innerCrestRing + outerGoldRim) * 0.48;

        // Option 4B Solar-Amber + Turquoise Eye + Deep-Violet Perimeter Palette!
          vec3 deepAmber   = vec3(0.46, 0.21, 0.02); // rich sculpted amber trough
          vec3 solarGold   = vec3(0.96, 0.64, 0.11); // glowing molten solar-amber stream
          vec3 brightGold  = vec3(1.00, 0.88, 0.38); // incandescent gold ridge
          vec3 goldWhite   = vec3(1.00, 0.98, 0.84); // crackling electric gold-white foam
          vec3 calmTurq    = vec3(0.46, 0.94, 0.90); // calm inner eye safe border tint
          vec3 deepViolet  = vec3(0.56, 0.20, 0.96); // outer 46m lightning border
          vec3 lavWhite    = vec3(0.94, 0.86, 1.00);

          vec3 col = mix(deepAmber, solarGold, clamp(amberStrength * 1.05, 0.0, 1.0));
          col = mix(col, brightGold, clamp((amberStrength - 0.30) * 1.20, 0.0, 1.0));
          col = mix(col, goldWhite, clamp(goldWhiteHighlight * 1.18, 0.0, 1.0));

          // Blend calm turquoise safe-eye shoreline right at r = 13.0m
          col = mix(col, calmTurq, clamp(eyeShore * 0.82 * (1.0 - smoothstep(13.0, 14.6, rM)), 0.0, 0.85));
          // Blend deep-violet 46m perimeter
          col = mix(col, deepViolet, clamp(violetRim * 1.15, 0.0, 1.0));
          col = mix(col, lavWhite, clamp(violetRim * foamCCW * 0.85, 0.0, 1.0));

          float pulse = 0.88 + 0.12 * sin(uTime * 9.0 + uChannelProgress * 6.0);
          float ramp = mix(0.66, 1.0, clamp(uChannelProgress * 1.35, 0.0, 1.0));
          float alpha = clamp(
            (amberStrength * 0.72 + eyeShore * 0.62 + violetRim * 0.92) * pulse * ramp,
            0.0,
            0.88
          );
          // Strictly keep interior of <= 12.2 m calm turquoise eye crystal-clear!
          alpha *= smoothstep(uInnerSafeRadius - 1.1, uInnerSafeRadius - 0.15, rM);
          if (alpha < 0.018) discard;
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // WAVE PAYOFF PHASE: Intense Deep-Violet 4.2m Expanding Shockwave Ring sweeping 13 m -> 46 m!
        float dr = rM - uWaveRadius;
        float halfT = max(1.2, uWaveThickness * 0.55);
        float waveBand = gauss(dr, halfT);
        float leadingFoam = gauss(dr - halfT * 0.65, 0.85);
        float wakeTrail = smoothstep(-halfT * 2.4, -0.4, dr) * (1.0 - smoothstep(0.0, halfT * 0.8, dr));

        float wNoise = fbm3(worldP * 0.28 - vec2(cos(theta), sin(theta)) * uTime * 8.0);
        float wLace = seafoamLace(worldP * 0.42 - vec2(uTime * 4.0, -uTime * 3.0));

        vec3 abyssViolet = vec3(0.24, 0.07, 0.48);
        vec3 shockViolet = vec3(0.66, 0.24, 0.98);
        vec3 orchidEdge  = vec3(0.92, 0.62, 1.00);
        vec3 boltWhite   = vec3(0.97, 0.93, 1.00);

        vec3 col = mix(abyssViolet, shockViolet, clamp(waveBand * 0.95 + wNoise * 0.45, 0.0, 1.0));
        col = mix(col, orchidEdge, clamp(leadingFoam * 1.05 + wLace * 0.55, 0.0, 1.0));
        col = mix(col, boltWhite, clamp(leadingFoam * (0.45 + 0.65 * wLace), 0.0, 1.0));

        float boundsMask = smoothstep(uInnerSafeRadius - 0.5, uInnerSafeRadius + 0.8, rM) *
                           (1.0 - smoothstep(uOuterRadius, uOuterRadius + 2.2, rM));
        float alpha = clamp((waveBand * 0.88 + wakeTrail * 0.42 + leadingFoam * 0.92) * boundsMask, 0.0, 0.94);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Ot(e,t=64){let n=(t+1)*3,r=new Float32Array(n*3),i=new Float32Array(n*2),a=[];for(let n=0;n<=t;n++){let o=n/t,s=o*Math.PI*2,c=Math.cos(s),l=Math.sin(s),u=[.97,1.015,1.035],d=[0,e*.52,e],f=[0,.5,1];for(let e=0;e<3;e++){let t=n*3+e;r[t*3+0]=c*u[e],r[t*3+1]=d[e],r[t*3+2]=l*u[e],i[t*2+0]=o,i[t*2+1]=f[e]}if(n<t){let e=n*3,t=(n+1)*3;a.push(e+0,t+0,e+1,e+1,t+0,t+1),a.push(e+1,t+1,e+2,e+2,t+1,t+2)}}let o=new x;return o.setAttribute(`position`,new D(r,3)),o.setAttribute(`uv`,new D(i,2)),o.setIndex(a),o}function kt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        float u = vUv.x;
        float h = vUv.y;

        float n1 = fbm3(vec2(u * 26.0, h * 3.6 - uTime * 7.2));
        float lace = seafoamLace(vec2(u * 38.0 + n1 * 0.8, h * 5.0 - uTime * 8.5));
        float topCut = 1.0 - smoothstep(0.45 + n1 * 0.48, 0.99, h);
        float baseIn = smoothstep(0.0, 0.14, h);

        vec3 deepViolet  = vec3(0.32, 0.09, 0.62);
        vec3 vividViolet = vec3(0.68, 0.28, 0.98);
        vec3 whiteCrest  = vec3(0.97, 0.92, 1.00);

        vec3 col = mix(deepViolet, vividViolet, clamp(h * 0.85 + n1 * 0.45, 0.0, 1.0));
        col = mix(col, whiteCrest, clamp(smoothstep(0.55, 0.92, h) * 0.85 + lace * 0.72, 0.0, 1.0));

        float alpha = clamp(topCut * baseIn * (0.72 + 0.32 * lace) * uIntensity, 0.0, 0.90);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function At(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uProgress:{value:0},uIntensity:{value:1}},vertexShader:`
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
      ${ct}

      void main() {
        if (uIntensity <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float theta = atan(p.y, p.x);

        float jag = (fbm3(vec2(cos(theta) * 4.5 + uTime * 3.0, sin(theta) * 4.5 - uTime * 3.0)) - 0.5) * 0.14;
        float ringDist = (r + jag) - mix(0.18, 0.92, uProgress);
        float ring = gauss(ringDist, 0.12);
        float innerMist = (1.0 - smoothstep(0.0, 0.75, r)) * (1.0 - uProgress) * 0.45;
        float lace = seafoamLace(p * 6.5 - vec2(uTime * 4.0, -uTime * 3.5));

        vec3 violet = vec3(0.62, 0.25, 0.98);
        vec3 cyan   = vec3(0.32, 0.94, 1.00);
        vec3 white  = vec3(0.95, 0.99, 1.00);

        vec3 col = mix(violet, cyan, clamp(ring * 0.85 + lace * 0.45, 0.0, 1.0));
        col = mix(col, white, clamp(ring * (0.45 + 0.65 * lace), 0.0, 1.0));

        float fade = (1.0 - smoothstep(0.55, 1.0, uProgress)) * uIntensity;
        float alpha = clamp((ring * 0.92 + innerMist) * fade, 0.0, 0.92);
        if (alpha < 0.018) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}var jt=5,Mt=4,Nt=7,Pt=36,Ft=4,It=6,Lt=4,Rt=5,zt=24,Bt=6,Vt=28;function Ht(){let e=new i;e.name=`voltaic-leviathan-vfx-root`,e.visible=!1;let t=[],n=[],a=e=>(t.push(e),e),o=e=>(n.push(e),e),c=new Float32Array(72),l=new Float32Array(36),u=new r,d=new j,p=new j,g=new i,_=a(new m(2,2,1,1)),v=a(vt()),y=a(new m(.28,.95,1,1)),b=new i;b.name=`voltaic-1b-arc-breath`,b.visible=!1,e.add(b);let x=new i;x.name=`voltaic-1b-sector`,b.add(x);let S=a(pt(1.8,28.2,36*Math.PI/180,12,28)),C=o(ht()),w=new k(S,C);w.position.y=.36,w.renderOrder=5,w.frustumCulled=!1,x.add(w);let T=a(mt(24,31*Math.PI/180,4.05,32,7)),E=o(gt()),ee=new k(T,E);ee.position.y=.36,ee.renderOrder=7,ee.frustumCulled=!1,x.add(ee);let te=o(ft(0xffb89e,0xff4c38,0xd4221a,.86)),D=o(ft(0xf8ffff,7010047,2544376,.98)),ne=o(ft(0xf8ffff,7403263,0xff5240,.94)),O=[],A=[];for(let e=0;e<jt;e++){let t=lt(22,te,!0,`voltaic-1b-tendril-outer-${e}`,8),n=lt(22,D,!0,`voltaic-1b-tendril-inner-${e}`,9);a(t.geometry),a(n.geometry),b.add(t.mesh,n.mesh),O.push(t),A.push(n)}let M=[];for(let e=0;e<Mt;e++){let t=lt(10,ne,!0,`voltaic-1b-fork-${e}`,9);a(t.geometry),b.add(t.mesh),M.push(t)}let N=[],P=[];for(let e=0;e<Nt;e++){let t=o(_t(0xd83b2e,0xfff3ee));t.uniforms.uSeed.value=e*3.17+1.1;let n=new k(v,t);n.name=`voltaic-1b-geyser-${e}`,n.renderOrder=8,n.frustumCulled=!1,n.visible=!1,x.add(n),N.push(t),P.push(n)}let F=o(new f({color:0xffd2b8,transparent:!0,opacity:.92,side:2,depthWrite:!1,blending:1})),re=new h(y,F,Pt);re.name=`voltaic-1b-sparks`,re.renderOrder=10,re.frustumCulled=!1,re.visible=!1,x.add(re);let ie=new i;ie.name=`voltaic-2a-storm-surge`,ie.visible=!1,e.add(ie);let I=new i;I.name=`voltaic-2a-corridor`,ie.add(I);let ae=a(yt()),L=o(bt()),R=new k(ae,L);R.position.y=.37,R.renderOrder=5,R.frustumCulled=!1,I.add(R);let z=new i;z.name=`voltaic-2a-bow-wave`,z.visible=!1,ie.add(z);let B=a(xt()),V=o(St()),H=new k(B,V);H.renderOrder=8,H.frustumCulled=!1,z.add(H);let oe=o(ft(0xffc2a8,0xff3b2c,0xa81612,.92)),se=o(ft(0xf4ffff,7140607,2146280,.96)),U=[],ce=[];for(let e=0;e<Ft;e++){let t=lt(16,oe,!0,`voltaic-2a-flank-outer-${e}`,8),n=lt(16,se,!0,`voltaic-2a-flank-inner-${e}`,9);a(t.geometry),a(n.geometry),ie.add(t.mesh,n.mesh),U.push(t),ce.push(n)}let le=[],ue=[];for(let e=0;e<It;e++){let t=o(_t(3979480,0xf5feff));t.uniforms.uSeed.value=e*4.31+.7;let n=new k(v,t);n.name=`voltaic-2a-spray-${e}`,n.renderOrder=8,n.frustumCulled=!1,n.visible=!1,z.add(n),le.push(t),ue.push(n)}let W=new i;W.name=`voltaic-3a-tempest-coils`,W.visible=!1,e.add(W);let de=a(Tt(1.05,3.65,4.25,26)),fe=o(ft(0xf8eaff,0xb254ff,6035629,.94)),G=o(ft(0xffffff,0xcff8ff,0xb26eff,.98)),K=o(ft(0xfaf2ff,0xc274ff,6693054,.92)),pe=o(new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
          float core = exp(-(r * r) / 0.14);
          float halo = exp(-(r * r) / 0.42);
          float pulse = 0.85 + 0.15 * sin(uTime * 28.0);
          vec3 col = mix(vec3(0.76, 0.38, 1.00), vec3(0.98, 0.96, 1.00), clamp(core * 1.3, 0.0, 1.0));
          float alpha = clamp((halo * 0.65 + core * 0.55) * pulse * uIntensity, 0.0, 0.95);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `})),q=()=>o(new s({transparent:!0,depthWrite:!1,side:2,blending:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
            float dash = 0.55 + 0.45 * sin(ang * 10.0 - uTime * 5.0);
            float ringD = r - 0.86;
            float ring = exp(-(ringD * ringD) / 0.008) * dash;
            float inner = exp(-(r * r) / 0.08) * 0.45;
            vec3 col = mix(vec3(0.68, 0.34, 0.98), vec3(0.70, 0.96, 1.00), clamp(dash * 0.65, 0.0, 1.0));
            float alpha = clamp((ring * 0.82 + inner) * uIntensity, 0.0, 0.78);
            if (alpha < 0.018) discard;
            gl_FragColor = vec4(col, alpha);
          }
        `})),me=[];for(let e=0;e<Lt;e++){let t=new i;t.name=`voltaic-3a-coil-${e}`,t.visible=!1,W.add(t);let n=o(wt()),r=new k(ae,n);r.position.y=.36,r.renderOrder=4,r.frustumCulled=!1,t.add(r);let s=q(),c=new k(_,s);c.rotation.x=-Math.PI/2,c.position.y=.365,c.renderOrder=4,c.frustumCulled=!1,t.add(c);let l=o(Ct());l.uniforms.uSeed.value=e*2.71+.5;let u=new k(_,l);u.rotation.x=-Math.PI/2,u.position.y=.38,u.renderOrder=6,u.frustumCulled=!1,t.add(u);let d=o(Et());d.uniforms.uSeed.value=e*3.43+.9;let f=new k(de,d);f.position.y=.36,f.renderOrder=8,f.frustumCulled=!1,f.visible=!1,t.add(f);let p=lt(18,fe,!0,`voltaic-3a-bolt-outer-${e}`,9),m=lt(18,G,!0,`voltaic-3a-bolt-inner-${e}`,10),h=lt(8,K,!0,`voltaic-3a-branch-a-${e}`,10),g=lt(8,K,!0,`voltaic-3a-branch-b-${e}`,10);a(p.geometry),a(m.geometry),a(h.geometry),a(g.geometry),t.add(p.mesh,m.mesh,h.mesh,g.mesh);let v=new k(_,pe);v.rotation.x=-Math.PI/2,v.position.y=.44,v.scale.set(2.8,2.8,1),v.renderOrder=9,v.frustumCulled=!1,v.visible=!1,t.add(v),me.push({container:t,pathMesh:r,pathMat:n,endMarkerMesh:c,endMarkerMat:s,vortexMesh:u,vortexMat:l,splashMesh:f,splashMat:d,boltOuter:p,boltInner:m,branchA:h,branchB:g,impactFlare:v})}let he=new i;he.name=`voltaic-4b-maelstrom-nova`,he.visible=!1,e.add(he);let ge=o(Dt()),_e=new k(_,ge);_e.rotation.x=-Math.PI/2,_e.position.y=.37,_e.renderOrder=5,_e.frustumCulled=!1,he.add(_e);let ve=o(ft(0xfffbe0,0xffbd2e,0xc26508,.92)),ye=o(ft(0xffffff,0xfff5b8,0xffae22,.98)),be=[],J=[],xe=[];for(let e=0;e<Rt;e++){let t=lt(16,ve,!0,`voltaic-4b-spire-outer-${e}`,9),n=lt(16,ye,!0,`voltaic-4b-spire-inner-${e}`,10),r=lt(8,ye,!0,`voltaic-4b-spire-fork-${e}`,10);a(t.geometry),a(n.geometry),a(r.geometry),he.add(t.mesh,n.mesh,r.mesh),be.push(t),J.push(n),xe.push(r)}let Y=o(ft(0xf5e8ff,0x9e42ff,5117078,.92)),X=o(ft(0xffffff,0xe2c4ff,9320692,.98)),Se=[],Ce=[];for(let e=0;e<zt;e++){let t=lt(10,Y,!0,`voltaic-4b-horizon-outer-${e}`,8),n=lt(10,X,!0,`voltaic-4b-horizon-inner-${e}`,9);a(t.geometry),a(n.geometry),he.add(t.mesh,n.mesh),Se.push(t),Ce.push(n)}let we=a(Ot(4.8,64)),Te=o(kt()),Z=new k(we,Te);Z.name=`voltaic-4b-wave-wall`,Z.position.y=.36,Z.renderOrder=9,Z.frustumCulled=!1,Z.visible=!1,he.add(Z);let Ee=new i;Ee.name=`voltaic-shock-overload`,Ee.visible=!1,e.add(Ee);let De=o(At()),Oe=new k(_,De);Oe.rotation.x=-Math.PI/2,Oe.position.y=.42,Oe.renderOrder=7,Oe.frustumCulled=!1,Ee.add(Oe);let ke=o(ft(0xf0ffff,5566463,9319670,.94)),Ae=o(ft(0xffffff,0xa8f8ff,5038847,.98)),je=[],Me=[];for(let e=0;e<Bt;e++){let t=lt(12,ke,!0,`voltaic-shock-outer-${e}`,10),n=lt(12,Ae,!0,`voltaic-shock-inner-${e}`,11);a(t.geometry),a(n.geometry),Ee.add(t.mesh,n.mesh),je.push(t),Me.push(n)}let Ne=o(new f({color:0x9cf8ff,transparent:!0,opacity:.92,side:2,depthWrite:!1,blending:1})),Pe=new h(y,Ne,Vt);Pe.name=`voltaic-shock-sparks`,Pe.renderOrder=11,Pe.frustumCulled=!1,Ee.add(Pe);let Fe=0,Q=99,Ie=1.2,Le=0,Re=0,ze=0,Be=0,Ve=null,He=0,Ue=0,We=0,Ge=0,Ke=`idle`,qe=0,Je=0;function Ye(){e.visible=!1,b.visible=!1,ie.visible=!1,z.visible=!1,W.visible=!1,he.visible=!1,Z.visible=!1,Ee.visible=!1,Ve=null,He=0,Ue=0,We=0,Ge=0,Ke=`idle`,qe=0,Je=0}function Xe(t,n,r,i,a){let o=Math.max(0,Math.min(.1,Number.isFinite(r)?r:.016)),s=a?1.25:i;if(!t||!t.active){Ye(),Fe=0,Q=99;return}e.visible=!0,Ve=t.activeAttack;let f=Math.cos(t.bossHeading),m=Math.sin(t.bossHeading),h=n?.jaw?n.jaw.x:t.bossX+f*4.4,_=n?.jaw?Math.max(1.5,n.jaw.y):2.55,v=n?.jaw?n.jaw.z:t.bossZ-m*4.4,y=n?.head?n.head.x:t.bossX+f*4.2,S=n?.head?n.head.z:t.bossZ-m*4.2,w=n?.dorsalCrest?n.dorsalCrest.x:t.bossX+f*.4,T=n?.dorsalCrest?Math.max(2.6,n.dorsalCrest.y):3.45,k=n?.dorsalCrest?n.dorsalCrest.z:t.bossZ-m*.4,j=t.arcBreath;if(j.active&&(j.stage===`startup`||j.stage===`active`)){b.visible=!0,x.position.set(j.originX,0,j.originZ),x.rotation.set(0,j.baseAngle,0);let e=j.radius/25;x.scale.set(e,1,e);let t=j.stage===`active`,n=t?1-2*j.sweepProgress:0;C.uniforms.uTime.value=s,C.uniforms.uWorldRadius.value=j.radius,C.uniforms.uConeHalfAngle.value=j.halfAngleRad,C.uniforms.uProgress.value=j.progress,C.uniforms.uStage.value=+!!t,C.uniforms.uSweepNorm.value=n;let r=t?1.08:.35+.65*j.progress,i=t?1:.56+.44*j.progress;ee.scale.set(i,r,i),E.uniforms.uTime.value=s,E.uniforms.uIntensity.value=t?1:.55+.4*j.progress,E.uniforms.uSweepNorm.value=n,te.uniforms.uTime.value=s,te.uniforms.uIntensity.value=t?1:.48+.42*j.progress,D.uniforms.uTime.value=s,D.uniforms.uIntensity.value=t?1:.55+.4*j.progress,ne.uniforms.uTime.value=s,ne.uniforms.uIntensity.value=t?.96:.35*j.progress;let a=t?1:.38+.52*j.progress,o=t?jt:3;He=o;for(let e=0;e<jt;e++){let r=e<o;if(O[e].mesh.visible=r,A[e].mesh.visible=r,!r)continue;let i=e/4*2-1,u=Math.sin(s*14+e*2.1)*.1,d=(t?i*.78+n*.24:i*.75)*j.halfAngleRad+u,f=j.baseAngle+d,p=j.radius*a*(.9+.1*Math.cos(i*1.4)),m=j.originX+Math.cos(f)*p,g=j.originZ-Math.sin(f)*p,y=t?1.15+Math.abs(Math.sin(s*11+e))*1.45:.75,b=Math.cos(f),x=- -Math.sin(f),S=b;if(dt(c,22,h,_,v,m,y,g,t?1.45:.88,t?1.45:.78,s,e*3.7+1.2,x,S,!1),ut(O[e],c,22,t?.72:.44,.32,.4,0,1,0),ut(A[e],c,22,t?.36:.22,.28,.48,0,1,0),e<Mt){let n=M[e];if(n.mesh.visible=t||j.progress>.45,n.mesh.visible){let t=8+e%3*3,r=c[t*3+0],i=c[t*3+1],a=c[t*3+2],o=f+(e%2==0?1:-1)*(.28+.14*Math.sin(s*12+e)),u=5.5+e%2*2.4,d=r+Math.cos(o)*u,p=a-Math.sin(o)*u;dt(l,10,r,i,a,d,Math.max(.55,i-.5),p,.92,.45,s,e*7.3+4.1,-Math.sin(o),-Math.cos(o),!1),ut(n,l,10,.26,.12,.65,0,1,0)}}}let u=t||j.progress>.32;Ue=u?Nt:0;let d=24.4*i;for(let e=0;e<Nt;e++){let r=P[e];if(r.visible=u,!u)continue;let i=e/6*2-1,a=i*j.halfAngleRad*.96,o=e===0||e===6,c=t?Math.exp(-((i-n)*(i-n))/.25):.45,l=(o?6.4:3.8+c*2.5)*(t?1:j.progress),f=o?4.2:2.9+c*1.2;r.position.set(Math.cos(a)*d,.34,-Math.sin(a)*d),r.rotation.set(0,a,0),r.scale.set(f,Math.max(.6,l),f),N[e].uniforms.uTime.value=s,N[e].uniforms.uIntensity.value=t?.95:.65*j.progress}if(re.visible=t||j.progress>.4,re.visible){for(let e=0;e<Pt;e++){let n=(s*(1.8+e%5*.32)+e*.27)%1,r=(e*.6180339%1*2-1)*j.halfAngleRad*1.04,a=(21.5+e*1.73%4.5)*i,o=Math.cos(r)*a,c=-Math.sin(r)*a,l=.65+n*(t?5.2:3),u=(1-n)*(t?1.25:.85);g.position.set(o,l,c),g.rotation.set(n*.7,r+e*.9,Math.sin(s*9+e)*.5),g.scale.set(u,u*1.4,u),g.updateMatrix(),re.setMatrixAt(e,g.matrix)}re.instanceMatrix.needsUpdate=!0}}else b.visible=!1,He=0,Ue=0;let F=t.stormSurge;if(F.active&&(F.stage===`startup`||F.stage===`active`||F.stage===`chain_pause`)){ie.visible=!0;let e=F.stage===`active`,n=F.stage===`chain_pause`;I.position.set(F.startX,0,F.startZ),I.rotation.set(0,F.angle,0),R.scale.set(Math.max(6,F.length),1,Math.max(4,F.width*2.25)),L.uniforms.uTime.value=s,L.uniforms.uWorldLength.value=Math.max(6,F.length),L.uniforms.uWorldWidth.value=F.width,L.uniforms.uProgress.value=F.progress,L.uniforms.uStage.value=n?2:+!!e;let r=Math.cos(F.angle),i=-Math.sin(F.angle),a=-i,o=r;if(z.visible=!n,z.visible){let n=e?t.bossX+r*5.8:y+r*2.2,a=e?t.bossZ+i*5.8:S+i*2.2;z.position.set(n,0,a),z.rotation.set(0,F.angle,0);let o=e?1.22:.78+.36*F.progress;H.scale.set(o,e?1.32:.78+.35*F.progress,o),V.uniforms.uTime.value=s,V.uniforms.uIntensity.value=e?1:.65+.35*F.progress;for(let t=0;t<It;t++){let n=ue[t];n.visible=!0;let r=t%2==0?-1:1,i=Math.floor(t/2);n.position.set(-2.2-i*2.8,.34,r*(1.75+i*.75)),n.rotation.set(0,r*.45,r*-.25);let a=(e?2.85:1.55)*(1-i*.18);n.scale.set(2.4,a,2.4),le[t].uniforms.uTime.value=s,le[t].uniforms.uIntensity.value=e?.92:.55}}oe.uniforms.uTime.value=s,oe.uniforms.uIntensity.value=n?.25:e?1:.72+.28*F.progress,se.uniforms.uTime.value=s,se.uniforms.uIntensity.value=n?.25:e?1:.78+.22*F.progress;for(let l=0;l<Ft;l++){let u=!n;if(U[l].mesh.visible=u,ce[l].mesh.visible=u,!u)continue;let d=l%2==0?-1:1,f=Math.floor(l/2),p=d*(F.width*.52+f*.55),m=f===0?.78:1.75,h=e?Math.min(F.length,Math.hypot(t.bossX-F.startX,t.bossZ-F.startZ)+4.8):Math.min(F.length,F.length*(.35+.65*F.progress)),g=Math.min(h+4,21),_=F.startX+r*h+p*.35*a,v=F.startZ+i*h+p*.35*o,y=F.startX+r*(h-g)+p*1.18*a,b=F.startZ+i*(h-g)+p*1.18*o;dt(c,16,_,m,v,y,m+.25,b,e?1.05:.75,.55,s,l*4.9+2.3,a,o,!1),ut(U[l],c,16,f===0?.68:.48,.25,.38,0,1,0),ut(ce[l],c,16,f===0?.3:.22,.22,.4,0,1,0)}}else ie.visible=!1,z.visible=!1;let ae=t.tempestCoils;if(ae.active&&ae.coils.length>0&&(ae.stage===`startup`||ae.stage===`active`)){W.visible=!0;let e=ae.stage===`active`;We=Math.min(Lt,ae.coils.length),Ge=e?We:0,fe.uniforms.uTime.value=s,fe.uniforms.uIntensity.value=+!!e,G.uniforms.uTime.value=s,G.uniforms.uIntensity.value=+!!e,K.uniforms.uTime.value=s,K.uniforms.uIntensity.value=e?.94:0,pe.uniforms.uTime.value=s,pe.uniforms.uIntensity.value=e?1:.45*ae.progress;for(let t=0;t<Lt;t++){let n=me[t],r=t<ae.coils.length?ae.coils[t]:null;if(!r||!r.active){n.container.visible=!1;continue}n.container.visible=!0;let i=r.endX-r.startX,a=r.endZ-r.startZ,o=Math.hypot(i,a),u=Math.atan2(-a,i);n.pathMesh.visible=o>.5,n.pathMesh.visible&&(n.pathMesh.position.set(r.startX,.36,r.startZ),n.pathMesh.rotation.set(0,u,0),n.pathMesh.scale.set(o,1,3.2),n.pathMat.uniforms.uTime.value=s,n.pathMat.uniforms.uLength.value=o,n.pathMat.uniforms.uIntensity.value=e?.36*(1-r.travelProgress*.65):.95),n.endMarkerMesh.visible=!e||r.travelProgress<.88,n.endMarkerMesh.visible&&(n.endMarkerMesh.position.set(r.endX,.365,r.endZ),n.endMarkerMesh.scale.set(r.radius*.85,r.radius*.85,1),n.endMarkerMat.uniforms.uTime.value=s,n.endMarkerMat.uniforms.uIntensity.value=e?.34:.86);let d=r.radius*1.28;if(n.vortexMesh.position.set(r.x,.38,r.z),n.vortexMesh.scale.set(d,d,1),n.vortexMat.uniforms.uTime.value=s,n.vortexMat.uniforms.uWorldRadius.value=r.radius,n.vortexMat.uniforms.uStage.value=+!!e,n.vortexMat.uniforms.uProgress.value=e?r.travelProgress:ae.progress,n.splashMesh.visible=e,e){n.splashMesh.position.set(r.x,.36,r.z),n.splashMesh.rotation.y=s*1.8+t*1.5;let e=.94+.14*Math.sin(s*16+t*2.1);n.splashMesh.scale.set(e,.95+.22*Math.sin(s*13+t),e),n.splashMat.uniforms.uTime.value=s,n.splashMat.uniforms.uIntensity.value=.96}if(n.boltOuter.mesh.visible=e,n.boltInner.mesh.visible=e,n.branchA.mesh.visible=e,n.branchB.mesh.visible=e,n.impactFlare.visible=e||ae.progress>.55,n.impactFlare.position.set(r.x,.44,r.z),e){let e=25+t%2*3,i=Math.cos(t*2.1+.5)*4.2,a=Math.sin(t*2.1+.5)*3.8;dt(c,18,r.x,.45,r.z,r.x+i,e,r.z+a,1.65,0,s,t*5.3+1.7,1,0,!0),ut(n.boltOuter,c,18,1.24,.68,.78,1,0,0),ut(n.boltInner,c,18,.46,.58,.88,1,0,0),dt(l,8,c[18],c[19],c[20],c[18]+Math.cos(s*2.5+t*2.2)*3.8,c[19]-4.4,c[20]+Math.sin(s*2.5+t*2.2)*3.8,.85,0,s,t*9.1+2.1,1,0,!0),ut(n.branchA,l,8,.28,.1,.7,1,0,0),dt(l,8,c[33],c[34],c[35],c[33]-Math.sin(s*2.1+t*1.9)*4.4,c[34]-5.2,c[35]+Math.cos(s*2.1+t*1.9)*4.4,.95,0,s,t*11.4+5.7,1,0,!0),ut(n.branchB,l,8,.26,.1,.7,1,0,0)}}}else W.visible=!1,We=0,Ge=0;let B=t.maelstromNova;if(B.active&&(B.stage===`channel`||B.stage===`wave`)){he.visible=!0;let e=B.stage===`wave`;Ke=B.stage,qe=B.outerRadius;let t=B.outerRadius+3.5;_e.position.set(B.originX,.37,B.originZ),_e.scale.set(t,t,1),ge.uniforms.uTime.value=s,ge.uniforms.uInnerSafeRadius.value=B.innerSafeRadius,ge.uniforms.uOuterRadius.value=B.outerRadius,ge.uniforms.uChannelProgress.value=B.channelProgress,ge.uniforms.uStage.value=+!!e,ge.uniforms.uWaveRadius.value=B.ringRadius,ge.uniforms.uWaveThickness.value=B.ringThickness;let n=!e;Je=n?Rt:0,ve.uniforms.uTime.value=s,ve.uniforms.uIntensity.value=n?.72+.28*B.channelProgress:0,ye.uniforms.uTime.value=s,ye.uniforms.uIntensity.value=n?.82+.18*B.channelProgress:0;let r=[17.5,21,24.5,20.5,17],i=[-3.2,-1.6,0,1.6,3.2],a=[-5.8,-2.9,0,2.9,5.8],o=[-2.4,2,0,-2,2.4],u=m,d=f;for(let e=0;e<Rt;e++){if(be[e].mesh.visible=n,J[e].mesh.visible=n,xe[e].mesh.visible=n,!n)continue;let t=w+f*i[e],p=k-m*i[e],h=T+(e===2?.35:0),g=.58+.42*B.channelProgress,_=h+r[e]*g,v=t+f*a[e]+u*o[e],y=p-m*a[e]+d*o[e];dt(c,16,t,h,p,v,_,y,.95,0,s,e*4.7+.9,1,0,!0);let b=e===2?.64:.5,x=e===2?.24:.19;ut(be[e],c,16,b,.16,.85,1,0,0),ut(J[e],c,16,x,.12,.9,1,0,0);let S=e%2==0?1:-1;dt(l,8,c[24],c[25],c[26],c[24]+u*S*2.6+f*a[e]*.6,c[25]+3.8,c[26]+d*S*2.6-m*a[e]*.6,.65,0,s,e*8.3+3.1,1,0,!0),ut(xe[e],l,8,.18,.08,.65,1,0,0)}let p=!e;Y.uniforms.uTime.value=s,Y.uniforms.uIntensity.value=p?.76+.24*B.channelProgress:0,X.uniforms.uTime.value=s,X.uniforms.uIntensity.value=p?.85+.15*B.channelProgress:0;let h=B.outerRadius,g=Math.PI*2/zt;for(let e=0;e<zt;e++){if(Se[e].mesh.visible=p,Ce[e].mesh.visible=p,!p)continue;let t=e*g+s*.22,n=(e+1)*g+s*.22,r=B.originX+Math.cos(t)*h,i=B.originZ-Math.sin(t)*h,a=B.originX+Math.cos(n)*h,o=B.originZ-Math.sin(n)*h,l=1.15+.75*Math.sin(t*5+s*4),u=1.15+.75*Math.sin(n*5+s*4),d=(t+n)*.5,f=Math.cos(d),m=-Math.sin(d);dt(c,10,r,l,i,a,u,o,1.45,.95,s,e*2.9+1.3,f,m,!1),ut(Se[e],c,10,.92,.75,.75,0,1,0),ut(Ce[e],c,10,.32,.7,.7,0,1,0)}if(Z.visible=e,e){Z.position.set(B.originX,.36,B.originZ);let e=.85+.35*Math.sin(B.waveProgress*Math.PI);Z.scale.set(B.ringRadius,e,B.ringRadius),Te.uniforms.uTime.value=s,Te.uniforms.uIntensity.value=1-Math.max(0,(B.waveProgress-.84)/.16)}}else he.visible=!1,Z.visible=!1,Ke=`idle`,qe=0,Je=0;if(t.shockOverloadPulseSeq>Fe?(Fe=t.shockOverloadPulseSeq,Q=0,Le=t.shockOverloadPos?t.shockOverloadPos.x:t.bossX,Re=t.shockOverloadPos?t.shockOverloadPos.z:t.bossZ,ze=t.bossX,Be=t.bossZ):t.shockOverloadPulseSeq===0&&(Fe=0),Q<Ie){Q+=o;let e=Math.min(1,Q/Ie),n=e<.72?1:Math.max(0,1-(e-.72)/.28);Ee.visible=n>.02,ze=t.bossX,Be=t.bossZ;let r=2.8+e*12.5;Oe.position.set(ze,.42,Be),Oe.scale.set(r,r,1),De.uniforms.uTime.value=s,De.uniforms.uProgress.value=e,De.uniforms.uIntensity.value=n,ke.uniforms.uTime.value=s,ke.uniforms.uIntensity.value=n,Ae.uniforms.uTime.value=s,Ae.uniforms.uIntensity.value=n;for(let e=0;e<Bt;e++){je[e].mesh.visible=Ee.visible,Me[e].mesh.visible=Ee.visible;let t=e/Bt*Math.PI*2+s*2.2,n=e===0?Le:ze+Math.cos(t)*5.8,r=e===0?Re:Be-Math.sin(t)*5.8,i=e===0?1.15:.65+e%2*1.4,a=ze+Math.cos(t+1.6)*2.4,o=Be-Math.sin(t+1.6)*2.4,l=2.6+e%3*1.35;dt(c,12,n,i,r,a,l,o,1.35,1.45,s,e*6.1+.4,-Math.sin(t),-Math.cos(t),!1),ut(je[e],c,12,.65,.35,.35,0,1,0),ut(Me[e],c,12,.24,.25,.35,0,1,0)}for(let t=0;t<Vt;t++){let n=t/Vt*Math.PI*2+t*.41,r=1.6+e*(5.5+t%4*1.8),i=.7+e*(4.2+t%5*1.1),a=(1-e*.75)*(.9+t%3*.35);d.set(ze+Math.cos(n)*r,i,Be-Math.sin(n)*r),p.set(a,a*1.65,a),u.makeRotationY(n+s*3),u.scale(p),u.setPosition(d),Pe.setMatrixAt(t,u)}Pe.instanceMatrix.needsUpdate=!0}else Ee.visible=!1}function Ze(){return{activeAttack:Ve,arcBreathVisible:b.visible,arcBreathTendrilCount:He,arcBreathGeyserCount:Ue,stormSurgeVisible:ie.visible,stormSurgeBowWaveVisible:z.visible,tempestCoilsVisible:W.visible,activeTempestCoilCount:We,activeTempestSkyBolts:Ge,maelstromNovaVisible:he.visible,maelstromNovaStage:Ke,maelstromNovaOuterRadius:qe,maelstromNovaSpireCount:Je,shockOverloadActive:Ee.visible}}function Qe(){for(let e=0;e<t.length;e++)t[e].dispose();for(let e=0;e<n.length;e++)n[e].dispose();t.length=0,n.length=0}return{root:e,update:Xe,getStats:Ze,dispose:Qe}}var Ut={explosive_keg:new URL(new URL(`arena_explosive_keg-CSO6X_9H.glb`,import.meta.url).href,``+import.meta.url).href,repair_crate:new URL(new URL(`arena_repair_crate-CmdnSepe.glb`,import.meta.url).href,``+import.meta.url).href,shock_node:new URL(new URL(`arena_shock_node-BN9NxB4g.glb`,import.meta.url).href,``+import.meta.url).href,current_buoys:new URL(new URL(`arena_current_buoys-CC35USUt.glb`,import.meta.url).href,``+import.meta.url).href,cover_coral_pillar:new URL(new URL(`arena_cover_coral_pillar-CFYHcNVx.glb`,import.meta.url).href,``+import.meta.url).href,cover_sunken_reef:new URL(new URL(`arena_cover_sunken_reef-D1y0Hk49.glb`,import.meta.url).href,``+import.meta.url).href,cover_shipwreck:new URL(new URL(`arena_cover_shipwreck-CVlSQNL0.glb`,import.meta.url).href,``+import.meta.url).href,cover_basalt_pillar:new URL(new URL(`arena_cover_basalt_pillar-HnUh62MI.glb`,import.meta.url).href,``+import.meta.url).href},Wt={reef:`cover_coral_pillar`,ocean:`cover_sunken_reef`,fog:`cover_shipwreck`,strange:`cover_coral_pillar`,rift:`cover_basalt_pillar`},Gt={explosive_keg:1.08,repair_crate:1.32,shock_node:1.28,current_buoys:2.65,cover_coral_pillar:3.45,cover_sunken_reef:3.85,cover_shipwreck:4.25,cover_basalt_pillar:3.9},Kt={reef:0xff8c2b,ocean:0xff8c2b,fog:4784056,strange:6484735,rift:0xffb636},qt={cover_rock:0xdff8ff,explosive_keg:0xff6b4a,repair_buoy:5439416,current_boost:5436138,shock_node:7792895};function Jt(e,t){switch(e){case`explosive_keg`:return`explosive_keg`;case`repair_buoy`:return`repair_crate`;case`shock_node`:return`shock_node`;case`current_boost`:return`current_buoys`;case`cover_rock`:return Wt[t]}}function Yt(e,n){let r=[],i=new Set;return e.traverse(e=>{if(!(e instanceof k))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let a=n[e];if(a&&!i.has(a)&&(i.add(a),a instanceof t)){a.metalness>.28&&(a.metalness=.28);let e=a.emissive.r+a.emissive.g+a.emissive.b;(a.name.includes(`Emissive`)||a.name.includes(`Glow`)||e>.05)&&r.push(a)}}}),z(e),F(e),e.name=`boss-arena-proto-${n}`,{scene:e,emissiveMats:r}}function Xt(n,r,a,o,c=10){let l=new e(.65,10,8),u=new t({color:6130585,roughness:.72,metalness:.08,transparent:!0,opacity:.45});function d(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColor:{value:new _(5439416)},uOpacity:{value:.36}},vertexShader:`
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
      `})}let f=new Map,p=new Map,m=new Set,h=[],g=new _,v=!1,y=[];for(let e=0;e<c;e++){let t=new i;t.name=`region-arena-prop-${e}`,t.visible=!1;let r=new i;r.name=`region-arena-model-pivot-${e}`;let s=d(),c=new k(o,s);c.rotation.x=-Math.PI/2,c.position.y=.34,c.renderOrder=5;let f=new k(o,a);f.rotation.x=-Math.PI/2,f.position.y=.36,f.scale.set(12,6.2,1),f.renderOrder=6,f.visible=!1;let p=new k(l,u);p.position.y=.55,p.visible=!1,t.add(r,c,f,p),z(t),n.add(t),y.push({root:t,modelPivot:r,ringMesh:c,ringMat:s,currentMesh:f,fallbackMesh:p,mountedKey:null,mountedNode:null})}function b(e){if(v||m.has(e))return;m.add(e);let t=Ut[e];r.load(t).then(t=>{if(v||!t)return;let n=Yt(t,e);f.set(e,n.scene),p.set(e,n.emissiveMats),h.includes(e)||h.push(e)})}function x(e,t){if(e.mountedKey===t&&e.mountedNode)return!0;let n=f.get(t);if(!n)return e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null),!1;e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null);let r=new i;r.name=`arena-glb-holder-${t}`;let a=n.clone(!0);return z(a),r.add(a),e.modelPivot.add(r),I(r,!0),e.mountedKey=t,e.mountedNode=r,!0}function S(e,t,n){let r=n?1:.88+.16*Math.sin(t*3.8),i=p.get(`explosive_keg`);if(i&&i.length>0){g.setHex(Kt[e]);let r=n?1:.84+.28*Math.sin(t*7.5);for(let e=0;e<i.length;e++)i[e].name.includes(`Fuse`)&&(i[e].emissive.copy(g),i[e].emissiveIntensity=1.15*r)}let a=p.get(`repair_crate`);if(a)for(let e=0;e<a.length;e++)a[e].emissiveIntensity=.95*r;let o=p.get(`shock_node`);if(o){let e=n?1:.82+.3*Math.sin(t*5.6);for(let t=0;t<o.length;t++)o[t].emissiveIntensity=1.05*e}let s=p.get(`cover_basalt_pillar`);if(s){let e=n?1:.88+.18*Math.sin(t*2.2);for(let t=0;t<s.length;t++)s[t].emissiveIntensity=1.15*e}}function C(e,t,n,r){S(e,n,r);let i=0;for(let a=0;a<y.length;a++){let o=y[a],s=a<t.length?t[a]:null;if(!s||!s.active){o.root.visible=!1;continue}i+=1;let c=s.spec,l=Jt(c.kind,e);b(l),o.root.visible=!0,o.root.position.set(c.x,0,c.z);let u=x(o,l);o.modelPivot.visible=u,o.fallbackMesh.visible=!u&&c.kind!==`current_boost`;let d=c.kind===`current_boost`,f=c.kind===`cover_rock`;o.currentMesh.visible=d,o.ringMesh.visible=!d&&!f,o.ringMat.uniforms.uTime.value=r?0:n;let p=r?0:Math.sin(n*2.1+a*1.37)*.12;if(c.kind===`cover_rock`){let e=Gt[l],t=Math.max(.88,c.radius/e);o.modelPivot.position.set(0,0,0);let n=l===`cover_sunken_reef`?-.46+a%2*.24:l===`cover_shipwreck`?-.32+a%2*.56:-.35+a*1.08;o.modelPivot.rotation.set(0,n,0),o.modelPivot.scale.setScalar(t)}else if(c.kind===`explosive_keg`){o.modelPivot.position.set(0,p,0);let t=r?0:Math.sin(n*1.6+a)*.045,i=r?0:Math.cos(n*1.9+a*.7)*.045;o.modelPivot.rotation.set(t,r?-.45:n*.38+a*1.2,i),o.modelPivot.scale.setScalar(1.55),o.ringMat.uniforms.uColor.value.setHex(e===`fog`?5046206:qt.explosive_keg),o.ringMat.uniforms.uOpacity.value=.42;let s=c.radius*2.35;o.ringMesh.scale.set(s,s,1)}else if(c.kind===`repair_buoy`){o.modelPivot.position.set(0,p*1.05,0);let e=r?0:Math.sin(n*1.5+a*1.1)*.038,t=r?0:Math.cos(n*1.7+a*.9)*.038;o.modelPivot.rotation.set(e,r?-.52:n*.3+a*1.4,t),o.modelPivot.scale.setScalar(1.38),o.ringMat.uniforms.uColor.value.setHex(qt.repair_buoy),o.ringMat.uniforms.uOpacity.value=.42;let i=c.radius*1.95;o.ringMesh.scale.set(i,i,1)}else if(c.kind===`shock_node`){o.modelPivot.position.set(0,p*1.1,0);let e=1.52*(r?1:1+Math.sin(n*3.8+a)*.035);o.modelPivot.rotation.set(0,r?-.4:n*.22+a*.9,0),o.modelPivot.scale.setScalar(e),o.ringMat.uniforms.uColor.value.setHex(qt.shock_node),o.ringMat.uniforms.uOpacity.value=.42;let t=c.radius*2.15;o.ringMesh.scale.set(t,t,1)}else if(c.kind===`current_boost`){let e=c.heading??0;o.currentMesh.rotation.z=e,o.modelPivot.position.set(0,p*.65,0),o.modelPivot.rotation.set(0,e,0),o.modelPivot.scale.setScalar(1.38)}}return i}function w(){for(let e=0;e<y.length;e++)y[e].root.visible=!1}function T(){return h}function E(){v=!0,l.dispose(),u.dispose();for(let e=0;e<y.length;e++)y[e].ringMat.dispose();f.clear(),p.clear()}return{sync:C,hideAll:w,getLoadedAssetKeys:T,dispose:E}}var Zt=.05,Qt=.075,$t={captain_barnacle:[`Attach_CoralRam`],coral_matriarch:[`Attach_MatriarchCrown`],admiral_vane:[`Attach_PhantomLantern`],voltaic_leviathan:[],dread_empress_morgana:[`Attach_TurretPort`,`Attach_TurretStarboard`],charybdis_prime:[`Attach_AbyssCore`]},en=new URL(new URL(`bounty_boss_attachments-BhW4mrzQ.glb`,import.meta.url).href,``+import.meta.url).href,tn=new URL(new URL(`bounty_arena_buoy-BoQjgjK5.glb`,import.meta.url).href,``+import.meta.url).href,nn=new URL(new URL(`bounty_arena_wrecks-BlkZjyWw.glb`,import.meta.url).href,``+import.meta.url).href;function rn(e){return e||en}var an=.28,on=L(e=>{if(!e)return Promise.resolve(null);let n=re({priority:`high`});return new Promise(r=>{n.load(e,e=>{let n=e.scene;z(n),n.traverse(e=>{if(!(e instanceof k))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>an&&(r.metalness=an,r.roughness=Math.max(.45,r.roughness))}}),F(n),r(n)},void 0,()=>r(null))})});function sn(e,t){let n=e.getObjectByName(t);if(n)return n;let r=t.toLowerCase(),i=null;return e.traverse(e=>{!i&&e.name&&e.name.toLowerCase()===r&&(i=e)}),i}function cn(e){return e.trim().toLowerCase().replace(/[^a-z0-9]/g,``)}function ln(e,t){if(!t||t.length===0)return!1;let n=cn(e),r=cn(e.replace(/^Attach_/,``));for(let e=0;e<t.length;e++){let i=cn(t[e]);if(i&&(i===n||i===r||n.includes(i)||i.includes(r)))return!0}return!1}function un(e,n={}){return new t({color:e,roughness:n.roughness??.62,metalness:Math.min(an,n.metalness??.18),emissive:n.emissiveHex??0,emissiveIntensity:n.emissiveIntensity??0})}function dn(e){switch(e){case`Attach_CoralRam`:return{x:3.15,y:.72,z:0,scale:1.25};case`Attach_MatriarchCrown`:return{x:0,y:2.75,z:0,scale:1.35};case`Attach_PhantomLantern`:return{x:-2.55,y:2.65,z:0,scale:1.25};case`Attach_VoltaicFins`:return{x:-.35,y:1.95,z:0,scale:1.3};case`Attach_TurretPort`:return{x:.4,y:1.65,z:-1.55,scale:1.15};case`Attach_TurretStarboard`:return{x:.4,y:1.65,z:1.55,scale:1.15};case`Attach_AbyssCore`:return{x:1.35,y:1.65,z:0,scale:1.3}}}function fn(e){let t=new i;t.name=e;let r=un(0xe86b5e,{roughness:.64,metalness:.06}),a=un(0xefc048,{roughness:.38,metalness:.26,emissiveHex:7030536,emissiveIntensity:.35}),s=un(4977919,{roughness:.25,metalness:.1,emissiveHex:2549247,emissiveIntensity:1.45}),c=un(4410715,{roughness:.5,metalness:.28});if(e===`Attach_CoralRam`){let e=new k(new A(.85,1.75,6),r);e.rotation.z=-Math.PI/2,e.position.set(.45,0,0);let n=new k(new w(.45,.55,1.45),c);n.position.set(-.25,.08,0),t.add(e,n)}else if(e===`Attach_MatriarchCrown`){let e=new k(new v(1.15,.16,8,16),a);e.rotation.x=Math.PI/2;for(let e=0;e<4;e++){let n=e*Math.PI/2,i=new k(new A(.22,.85,5),r);i.position.set(Math.cos(n)*1.12,.42,Math.sin(n)*1.12),t.add(i)}t.add(e)}else if(e===`Attach_PhantomLantern`){let e=new k(new n(.11,.14,1.8,8),c);e.position.set(0,-.4,0);let r=new k(new l(.48,0),s);r.position.set(0,.65,0);let i=new k(new v(.54,.06,8,14),a);i.position.set(0,.65,0),t.add(e,r,i)}else if(e===`Attach_VoltaicFins`)for(let e=0;e<3;e++){let n=new k(new A(.32,1.35-e*.18,4),s);n.rotation.z=.35,n.position.set(.85-e*.95,.25-e*.08,0),t.add(n)}else if(e===`Attach_TurretPort`||e===`Attach_TurretStarboard`){let r=e===`Attach_TurretStarboard`?1:-1,i=new k(new n(.46,.56,.52,10),c),o=new k(new n(.14,.18,1.15,8),a);o.rotation.x=Math.PI/2*r,o.position.set(0,.14,r*.52),t.add(i,o)}else{let e=new k(new o(.82,1),s),n=new k(new v(1.18,.18,8,14),c);n.rotation.y=Math.PI/2,t.add(e,n)}return z(t),t}var pn=[`Attach_CoralRam`,`Attach_MatriarchCrown`,`Attach_PhantomLantern`,`Attach_VoltaicFins`,`Attach_TurretPort`,`Attach_TurretStarboard`,`Attach_AbyssCore`];function mn(e,t={}){let n=new i;n.name=`bounty-boss-attachments-root`,typeof t.scale==`number`&&Number.isFinite(t.scale)&&t.scale>0&&n.scale.setScalar(t.scale),e.add(n);let r=new Map,a=new Map;for(let e=0;e<pn.length;e++){let t=pn[e],o=new i;o.name=`boss-slot-${t}`,o.visible=!1;let s=dn(t);o.position.set(s.x,s.y,s.z),o.scale.setScalar(s.scale);let c=fn(t);c.userData.__proceduralFallback=!0,o.add(c),n.add(o),r.set(t,o),a.set(t,!1)}let o=!1,s=!1,c=!1,l=null,u=[];function d(){if(o||c)return;let e=rn(t.glbUrl);e&&(o=!0,on.load(e).then(e=>{if(!e||c)return;let t=!1;for(let n=0;n<pn.length;n++){let i=pn[n],a=r.get(i);if(!a)continue;let o=sn(e,i);if(!o)continue;for(let e=a.children.length-1;e>=0;e--){let t=a.children[e];t.userData?.__proceduralFallback&&ae(t,!0)}let s=o.clone(!0);s.position.set(0,0,0),z(s),a.add(s),t=!0}t&&(s=!0,I(n,!0))}))}function f(e,t){u.length=0;let n=l!==e;l=e;let i=$t[e]??[];for(let e=0;e<pn.length;e++){let o=pn[e],s=r.get(o);if(!s)continue;let c=i.includes(o),l=c&&ln(o,t),d=c&&!l,f=a.get(o)??!1;!n&&f&&!d&&l&&u.push(o),s.visible=d,a.set(o,d)}return u}return{root:n,ensureLoaded:d,sync:f,isGlbLoaded:()=>s,dispose(){c=!0,ae(n,!0)}}}function hn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uColorKind:{value:0},uShape:{value:0},uStyleKind:{value:0},uProgress:{value:0},uConeHalfAngle:{value:Math.PI/6},uWorldRadius:{value:24},uWorldLength:{value:28},uWorldWidth:{value:4.2},uIntensity:{value:1}},vertexShader:`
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
    `})}function gn(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `})}function _n(e,t,n){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new _(e)},uColorMid:{value:new _(t)},uColorEdge:{value:new _(n)}},vertexShader:`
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
    `})}function vn(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `})}function yn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function bn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function xn(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
        // V-shaped foaming torpedo wake widening from bow (vUv.y = 1) toward stern (vUv.y = 0)
        float along = vUv.y;
        float across = abs(vUv.x * 2.0 - 1.0);
        float coneWidth = mix(0.92, 0.12, along);
        float armDist = abs(across - coneWidth);
        float vArm = smoothstep(0.22, 0.04, armDist);
        float innerFoam = (1.0 - smoothstep(0.0, coneWidth, across)) * 0.36;
        float streak = 0.55 + 0.45 * sin(along * 22.0 + uTime * 22.0 + across * 8.0);
        float tailFade = smoothstep(0.0, 0.25, along) * (1.0 - smoothstep(0.88, 1.0, along));

        vec3 col = mix(vec3(0.42, 0.94, 1.0), vec3(1.0, 0.96, 0.82), vArm * 0.72);
        float alpha = clamp((vArm * 0.78 + innerFoam) * streak * tailFade * uIntensity, 0.0, 0.86);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Sn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uLife:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uLife;
      varying vec2 vUv;

      void main() {
        if (uLife <= 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float ang = r > 1e-4 ? atan(p.y, p.x) : 0.0;

        float wobble = sin(ang * 5.0 + uTime * 3.5) * 0.06 + cos(ang * 8.0 - uTime * 4.8) * 0.035;
        float rr = r + wobble;
        float pool = 1.0 - smoothstep(0.62, 0.96, rr);
        float fireRim = smoothstep(0.56, 0.78, rr) * (1.0 - smoothstep(0.82, 0.99, rr));
        float lick = 0.5 + 0.5 * sin(ang * 7.0 - uTime * 8.5 + rr * 12.0);

        vec3 ember = vec3(1.0, 0.34, 0.08);
        vec3 flame = vec3(1.0, 0.78, 0.20);
        vec3 col = mix(ember, flame, clamp(lick * 0.65 + fireRim * 0.5, 0.0, 1.0));
        float alpha = clamp((pool * 0.42 + fireRim * (0.58 + 0.32 * lick)) * uLife, 0.0, 0.82);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Cn(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uRamp:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRamp;
      varying vec2 vUv;

      void main() {
        // Beam runs along vUv.y (0..1); thickness across vUv.x
        float across = abs(vUv.x * 2.0 - 1.0);
        float core = 1.0 - smoothstep(0.0, 0.36 + uRamp * 0.14, across);
        float sheath = 1.0 - smoothstep(0.25, 1.0, across);
        float scroll = 0.68 + 0.32 * sin(vUv.y * 26.0 - uTime * 28.0);
        float endCaps = smoothstep(0.0, 0.04, vUv.y) * (1.0 - smoothstep(0.95, 1.0, vUv.y));

        vec3 cyan = vec3(0.24, 0.94, 1.0);
        vec3 gold = vec3(1.0, 0.86, 0.34);
        vec3 hotCore = vec3(0.96, 1.0, 1.0);
        vec3 beamCol = mix(cyan, gold, clamp(uRamp * 0.85, 0.0, 1.0));
        vec3 col = mix(beamCol, hotCore, core * 0.82);

        float alpha = clamp((core * 0.92 + sheath * 0.48 * scroll) * endCaps, 0.0, 0.96);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function wn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uTurnSign:{value:1}},vertexShader:`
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
    `})}function Tn(e,t){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uLife:{value:0},uColorA:{value:new _(e)},uColorB:{value:new _(t)}},vertexShader:`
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
    `})}var En=`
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
`;function Dn(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uTrailLength:{value:12},uIntensity:{value:1}},vertexShader:`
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
      ${En}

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
    `})}function On(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${En}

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
    `})}function kn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${En}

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
    `})}function An(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uPathLength:{value:18},uProgress:{value:.5}},vertexShader:`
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
      ${En}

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
    `})}function jn(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uProgress:{value:.5}},vertexShader:`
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
      ${En}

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
    `})}function Mn(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${En}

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
    `})}function Nn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${En}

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
    `})}function Pn(){let e=new Float32Array(624),t=new Float32Array(416),n=new Float32Array(208),r=new Float32Array(208),i=[],a=0;for(let o=0;o<26;o++){let s=(o+.5)/26,c=Math.sin(o*12.9898+1.23)*43758.5453,l=c-Math.floor(c),u=Math.sin(o*78.233+4.56)*24634.6345,d=u-Math.floor(u),f=Math.sin(o*37.719+9.12)*19384.2341,p=f-Math.floor(f),m=(s-.5)*23.1+(l-.5)*.36,h=Math.sin(s*11+.6)*.42+(d-.5)*.68,g=2.65+d*1.15,_=.86+.24*Math.sin(s*Math.PI),v=(1.65+p*1.25)*_;for(let c=0;c<2;c++){let u=c===0?(l-.5)*.55:c*1.02+(d-.5)*.65,f=(c===0?1:-1)*(.28+d*.16),p=Math.cos(u),_=Math.sin(u),y=g*(c===0?.54:.46),b=v*(c===0?1:.86),x=o*2.91+c*13.17+l*4.7,S=-y,C=y,w=Math.sin(f)*b,T=Math.cos(f)*b,E=a*4;e[(E+0)*3+0]=m+S*p,e[(E+0)*3+1]=.04,e[(E+0)*3+2]=h+S*_,e[(E+1)*3+0]=m+C*p,e[(E+1)*3+1]=.04,e[(E+1)*3+2]=h+C*_,e[(E+2)*3+0]=m+S*p-w*_,e[(E+2)*3+1]=.04+T,e[(E+2)*3+2]=h+S*_+w*p,e[(E+3)*3+0]=m+C*p-w*_,e[(E+3)*3+1]=.04+T,e[(E+3)*3+2]=h+C*_+w*p,t[(E+0)*2+0]=0,t[(E+0)*2+1]=0,t[(E+1)*2+0]=1,t[(E+1)*2+1]=0,t[(E+2)*2+0]=0,t[(E+2)*2+1]=1,t[(E+3)*2+0]=1,t[(E+3)*2+1]=1;for(let e=0;e<4;e++)n[E+e]=x,r[E+e]=s;i.push(E,E+1,E+2,E+1,E+3,E+2),a+=1}}let o=new x;return o.setAttribute(`position`,new D(e,3)),o.setAttribute(`uv`,new D(t,2)),o.setAttribute(`aSeed`,new D(n,1)),o.setAttribute(`aAlong`,new D(r,1)),o.setIndex(i),o}function Fn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${En}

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
    `})}function In(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${En}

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
    `})}function Ln(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldRadius:{value:8.5},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${En}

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
    `})}function Rn(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      varying vec2 vUv;
      ${En}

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
    `})}function zn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:.6},uSeed:{value:0}},vertexShader:`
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
      ${En}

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
    `})}function Bn(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${En}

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
    `})}function Vn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${En}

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
    `})}function Hn(r={}){let u=new i;u.name=`sea-combat-3d-root`,u.visible=!1;let p=!1,g=!1,y=new m(2,2),C=new m(1,1),T=new e(.45,12,10),E=new A(.55,1.85,5),te=new A(.14,1.35,6),O=new n(.055,.055,1,6),M=new d(.58,1,28),N=new S(1,24),P=new o(.28,0),F=new A(1.65,9,16,1,!0),re=new n(.42,.62,1.35,12),ie=new e(.44,12,10),I=new j,L=new j,R=new j,B=new j(0,1,0),V=new c,H=new a,oe=new _,se=new t({color:0xffffff,roughness:.44,metalness:.08,emissive:3892856,emissiveIntensity:.35,transparent:!0,opacity:.9}),U=new h(P,se,64);U.name=`sea-combat-particle-pool`,U.castShadow=!1,U.receiveShadow=!1,U.frustumCulled=!1,U.renderOrder=6,u.add(U);let ce=Array.from({length:64},()=>({active:!1,age:0,duration:.6,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13,baseScale:1,rotY:0,rotX:0,rotSpeed:3})),le=0,ue=0,W=424242;function de(){return W=W*1664525+0x3c6ef35f>>>0,W/0xffffffff}function fe(e){H.position.set(0,-100,0),H.rotation.set(0,0,0),H.scale.set(0,0,0),H.updateMatrix(),U.setMatrixAt(e,H.matrix)}oe.setHex(0xffffff);for(let e=0;e<64;e++)fe(e),U.setColorAt(e,oe);U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0);function G(e,t,n,r,i,a,o,s,c,l=.65){for(let u=0;u<r;u++){let d=-1;for(let e=0;e<64;e++){let t=(le+e)%64;if(!ce[t].active){d=t;break}}d<0&&(d=le),le=(d+1)%64;let f=u/Math.max(1,r)*Math.PI*2+de()*.75,p=o*(.45+de()*.85),m=ce[d];m.active=!0,m.age=0,m.duration=l*(.78+de()*.42),m.x=e+Math.cos(f)*.35,m.y=t,m.z=n+Math.sin(f)*.35,m.vx=Math.cos(f)*p,m.vy=s*(.65+de()*.65),m.vz=Math.sin(f)*p,m.gravity=13.2,m.baseScale=c*(.68+de()*.64),m.rotY=de()*Math.PI*2,m.rotX=de()*Math.PI,m.rotSpeed=(de()-.5)*7.5,oe.setHex(de()<.55?i:a),U.setColorAt(d,oe),U.instanceColor&&(U.instanceColor.needsUpdate=!0),H.position.set(m.x,Math.max(.08,m.y),m.z),H.rotation.set(m.rotX,m.rotY,0),H.scale.setScalar(m.baseScale*.85),H.updateMatrix(),U.setMatrixAt(d,H.matrix),U.instanceMatrix.needsUpdate=!0}}function K(e){let t=0,n=!1;for(let r=0;r<64;r++){let i=ce[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,fe(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.7*e;let t=i.age/i.duration,a=i.baseScale*(t<.15?.6+t/.15*.4:Math.max(.01,1-(t-.15)/.85));H.position.set(i.x,Math.max(.06,i.y),i.z),H.rotation.set(i.rotX,i.rotY,0),H.scale.setScalar(a),H.updateMatrix(),U.setMatrixAt(r,H.matrix),n=!0}t++}}ue=t,n&&(U.instanceMatrix.needsUpdate=!0)}let pe=Array.from({length:20},(e,t)=>{let n=hn(),r=new k(y,n);return r.name=`combat-telegraph-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.068,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,u.add(r),{mesh:r,mat:n}}),q=0,me=new e(.56,14,12),he=new t({color:3028288,roughness:.35,metalness:.26,emissive:6037256,emissiveIntensity:.34}),ge=new e(.42,10,8),_e=new f({color:0xff8a2b,transparent:!0,opacity:.52,blending:2,depthWrite:!1}),ve=new A(.58,2.9,12,1,!0),ye=_n(0xfff0a8,0xff7b1c,0xd83208),be=new A(.32,1.95,10,1,!0),J=_n(0xffffff,0xffe066,0xff6e18),xe=new e(.36,9,8),Y=new f({color:0xe6eef2,transparent:!0,opacity:.42,depthWrite:!1}),X=Array.from({length:16},(e,t)=>{let n=new i;n.name=`boss-cannonball-${t}`,n.visible=!1;let r=new k(me,he);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let a=new k(ge,_e);a.position.set(0,.24,0),n.add(a);let o=new k(ve,ye);o.rotation.x=Math.PI,o.position.set(0,-1.48,0),n.add(o);let s=new k(be,J);s.rotation.x=Math.PI,s.position.set(0,-1,0),n.add(s);let c=new k(xe,Y);c.position.set(.18,-1.95,.1),c.scale.setScalar(.88),n.add(c);let l=new k(xe,Y);l.position.set(-.2,-2.55,-.12),l.scale.setScalar(1.06),n.add(l);let d=new k(xe,Y);return d.position.set(.12,-3.15,.08),d.scale.setScalar(.76),n.add(d),u.add(n),{group:n,moltenCap:a,trailOuter:o,trailInner:s,smokeA:c,smokeB:l,smokeC:d}}),Se=0,Ce=new e(.56,12,10),we=new t({color:2238516,roughness:.42,metalness:.24,emissive:0xff6e18,emissiveIntensity:.62}),Te=new t({color:4336914,roughness:.32,metalness:.26,emissive:0xffd244,emissiveIntensity:1.15}),Z=new A(.46,2.3,10,1,!0),Ee=new A(.24,1.45,8,1,!0),De=Array.from({length:9},(e,t)=>{let n=new i;n.name=`player-broadside-ball-${t}`,n.visible=!1;let r=new k(Ce,we);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let a=new k(Z,ye);a.rotation.x=Math.PI,a.position.set(0,-1.18,0),n.add(a);let o=new k(Ee,J);o.rotation.x=Math.PI,o.position.set(0,-.78,0),n.add(o);let s=new k(xe,Y);s.position.set(.12,-1.65,.08),s.scale.setScalar(.66),n.add(s);let c=new k(xe,Y);return c.position.set(-.14,-2.18,-.08),c.scale.setScalar(.78),n.add(c),u.add(n),{active:!1,age:0,duration:.44,startX:0,startZ:0,targetX:0,targetZ:0,peakY:2.3,isCrit:!1,group:n,core:r,trailOuter:a,trailInner:o,smokeA:s,smokeB:c}}),Oe=0,ke=0;function Ae(e,t,n,r,i,a){so(),u.visible=!0;let o=De[Oe%9];Oe+=1,o.active=!0,o.age=0,o.duration=Math.max(.32,i),o.startX=e,o.startZ=t,o.targetX=n,o.targetZ=r;let s=Math.hypot(n-e,r-t);o.peakY=Math.max(1.6,Math.min(3.2,s*.14)),o.isCrit=a,o.core.material=a?Te:we,o.group.scale.setScalar(a?1.15:.98),o.group.position.set(e,.98,t);let c=n-e,l=r-t,d=o.peakY*Math.PI*.25;c*c+d*d+l*l>1e-5&&(R.set(c,d,l).normalize(),V.setFromUnitVectors(B,R),o.group.quaternion.copy(V)),o.group.visible=!0}let je=new n(.84,.78,1.82,12),Me=new t({color:9065520,roughness:.66,metalness:.08,emissive:2756612,emissiveIntensity:.14}),Ne=new n(.855,.835,.56,12),Pe=new t({color:0xd93a2e,roughness:.48,metalness:.12,emissive:6033672,emissiveIntensity:.28}),Fe=new v(.82,.075,6,14),Q=new t({color:3027513,roughness:.48,metalness:.26}),Ie=new A(.055,.95,5),Le=new f({color:398882,transparent:!0,opacity:.42,depthWrite:!1}),Re=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-thrown-keg-${t}`,n.visible=!1;let r=new k(je,Me);n.add(r);let a=new k(Ne,Pe);n.add(a);let o=new k(Fe,Q);o.rotation.x=Math.PI/2,o.position.y=.52,n.add(o);let s=new k(Fe,Q);s.rotation.x=Math.PI/2,s.position.y=-.52,n.add(s);let c=new f({color:0xffd848,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),l=new i;l.position.set(0,.98,0);let d=new k(T,c);d.scale.setScalar(.28),l.add(d);for(let e=0;e<6;e++){let t=new k(Ie,c),n=e*Math.PI*2/6,r=.28+e%2*.34;t.position.set(Math.cos(n)*.18,.38,Math.sin(n)*.18),t.rotation.z=-Math.cos(n)*r,t.rotation.x=Math.sin(n)*r,l.add(t)}n.add(l),u.add(n);let p=new k(N,Le);p.rotation.x=-Math.PI/2,p.position.y=.045,p.visible=!1,p.renderOrder=2,u.add(p);let m=new Float32Array(60),h=new x;h.setAttribute(`position`,new D(m,3));let g=new b({color:0xffaa44,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),_=new ne(h,g);_.name=`boss-keg-arc-${t}`,_.visible=!1,_.frustumCulled=!1,_.renderOrder=5,u.add(_);let v=new f({color:0xeefaff,transparent:!0,opacity:.72,side:2,depthWrite:!1}),S=new k(M,v);S.rotation.x=-Math.PI/2,S.position.y=.066,S.visible=!1,S.renderOrder=4,u.add(S);let C=hn();C.uniforms.uColorKind.value=0,C.uniforms.uShape.value=0,C.uniforms.uStyleKind.value=5;let w=new k(y,C);return w.name=`boss-keg-blast-ring-${t}`,w.rotation.x=-Math.PI/2,w.position.y=.064,w.visible=!1,w.renderOrder=3,u.add(w),{kegGroup:n,sparkCluster:l,sparkMat:c,shadowMesh:p,arcLine:_,arcGeom:h,arcPositions:m,targetRingMesh:S,targetRingMat:v,blastRingMesh:w,blastRingMat:C}}),ze=0,Be=new t({color:0xdca95a,emissive:0xff8c2b,emissiveIntensity:.55,roughness:.52,metalness:.16}),Ve=new k(O,Be);Ve.name=`boss-harpoon-taut-rope`,Ve.visible=!1,Ve.renderOrder=6,u.add(Ve);let He=new t({color:3686733,emissive:0xff5a22,emissiveIntensity:.25,roughness:.38,metalness:.28}),Ue=new t({color:0xefc04a,emissive:8145416,emissiveIntensity:.32,roughness:.36,metalness:.26}),We=new A(.18,.96,4),Ge=new n(.11,.13,1.85,8),Ke=new A(.32,1.35,5),qe=new v(.24,.055,6,12),Je=new i;Je.name=`boss-harpoon-hook`,Je.visible=!1,Je.renderOrder=6;let Ye=new k(Ge,He);Ye.position.y=-.35;let Xe=new k(Ke,He);Xe.position.y=.72;let Ze=new k(We,He);Ze.position.set(-.34,.18,0),Ze.rotation.z=2.48;let Qe=new k(We,He);Qe.position.set(.34,.18,0),Qe.rotation.z=-2.48;let $e=new k(qe,Ue);$e.position.set(0,-1.25,0),Je.add(Ye,Xe,Ze,Qe,$e),u.add(Je);let et=hn();et.uniforms.uColorKind.value=0,et.uniforms.uShape.value=1,et.uniforms.uStyleKind.value=6;let tt=new k(y,et);tt.name=`boss-harpoon-pull-lane-center`,tt.rotation.x=-Math.PI/2,tt.position.y=.07,tt.visible=!1,tt.renderOrder=4,u.add(tt);let nt=gn(),rt=new k(y,nt);rt.name=`boss-harpoon-boost-break-aura`,rt.rotation.x=-Math.PI/2,rt.position.y=.078,rt.visible=!1,rt.renderOrder=5,u.add(rt);let it=new i;it.name=`matriarch-pearl-eye-star-flare`,it.visible=!1;let at=new s({transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `}),ot=new k(y,at);ot.scale.set(4.8,4.8,1),ot.renderOrder=25;let st=new k(y,at);st.rotation.y=Math.PI/2,st.scale.set(4.8,4.8,1),st.renderOrder=25;let ct=new k(y,at);ct.rotation.x=-Math.PI/4,ct.scale.set(4.2,4.2,1),ct.renderOrder=25;let lt=new k(T,new f({color:0xffffff,transparent:!0,opacity:.96,blending:2,depthWrite:!1,depthTest:!1}));lt.scale.setScalar(.38),lt.renderOrder=26,it.add(ot,st,ct,lt),it.renderOrder=25,u.add(it);let ut=0,dt=Tn(3864319,0xffe46b),ft=new k(y,dt);ft.name=`boss-harpoon-snap-ring`,ft.rotation.x=-Math.PI/2,ft.position.y=.12,ft.visible=!1,ft.renderOrder=6,u.add(ft);let pt=-1,mt=.42,ht=new n(.4,.46,1.18,12),gt=new A(.46,.74,12),_t=new v(.45,.085,8,16),vt=new w(.08,.56,.44),yt=new A(.52,2.75,12,1,!0),bt=new t({color:4476510,roughness:.36,metalness:.26,emissive:2495554,emissiveIntensity:.22}),xt=new t({color:0xd4a448,roughness:.38,metalness:.26,emissive:6044680,emissiveIntensity:.28}),St=_n(0xffe6ff,0xd948ff,6427860),Ct=new f({color:0xe8dcf8,transparent:!0,opacity:.36,depthWrite:!1}),wt=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-mortar-shell-${t}`,n.visible=!1;let r=new k(ht,bt),a=new k(gt,bt);a.rotation.x=Math.PI,a.position.y=-.94;let o=new k(_t,xt);o.rotation.x=Math.PI/2,o.position.y=-.22,n.add(r,a,o);for(let e=0;e<4;e++){let t=new k(vt,bt),r=e*Math.PI/2;t.position.set(Math.sin(r)*.42,.42,Math.cos(r)*.42),t.rotation.y=r,n.add(t)}let s=new k(yt,St);s.position.y=1.72,n.add(s);let c=new k(xe,Ct);c.position.set(.16,2.55,-.1),c.scale.setScalar(.85),n.add(c);let l=new k(xe,Ct);return l.position.set(-.18,3.25,.14),l.scale.setScalar(1.05),n.add(l),u.add(n),{group:n,flame:s,smokeA:c,smokeB:l}}),Tt=new Float32Array(72),Et=new Float32Array(48),Dt=[];for(let e=0;e<12;e++){let t=e/11;if(Et[e*4+0]=t,Et[e*4+1]=0,Et[e*4+2]=t,Et[e*4+3]=1,e<11){let t=e*2,n=t+1,r=t+2,i=t+3;Dt.push(t,n,r,n,i,r)}}let Ot=new x;Ot.setAttribute(`position`,new D(Tt,3)),Ot.setAttribute(`uv`,new D(Et,2)),Ot.setIndex(Dt);let kt=vn(),At=new k(Ot,kt);At.name=`detached-head-jet-ribbon`,At.visible=!1,At.frustumCulled=!1,At.renderOrder=5,u.add(At);let jt=yn(),Mt=new k(y,jt);Mt.name=`boat-boost-speed-streaks`,Mt.rotation.x=-Math.PI/2,Mt.position.y=.34,Mt.visible=!1,Mt.renderOrder=14,u.add(Mt);let Nt=bn(),Pt=new k(y,Nt);Pt.name=`boat-dodge-slipstream-halo`,Pt.rotation.x=-Math.PI/2,Pt.position.y=.36,Pt.visible=!1,Pt.renderOrder=15,u.add(Pt);let Ft=Tn(1632511,0xffffff),It=new k(y,Ft);It.name=`boat-dodge-burst-ring`,It.rotation.x=-Math.PI/2,It.position.y=.38,It.visible=!1,It.renderOrder=16,u.add(It);let Lt=-1,Rt=.54,zt=0,Bt=0,Vt=.85,Ut=!1,Wt=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),Gt=new k(y,Wt);Gt.name=`player-boat-sink-foam-vortex`,Gt.rotation.x=-Math.PI/2,Gt.position.y=.35,Gt.visible=!1,Gt.renderOrder=15,u.add(Gt);let Kt=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
    `}),qt=new k(y,Kt);qt.name=`player-sink-submerged-shadow`,qt.rotation.x=-Math.PI/2,qt.position.y=.335,qt.visible=!1,qt.renderOrder=14,u.add(qt);let Jt=new i;Jt.name=`player-sink-water-geyser`,Jt.visible=!1;let Yt=new e(.42,14,10),$t=new t({color:0xf0fdff,emissive:6021880,emissiveIntensity:.34,roughness:.22,metalness:0,transparent:!0,opacity:.86,depthWrite:!1}),en=new t({color:0xffffff,emissive:0xaef6ff,emissiveIntensity:.3,roughness:.3,metalness:0,transparent:!0,opacity:.9,depthWrite:!1}),rn=new t({color:0xffd15c,emissive:0xff7b24,emissiveIntensity:.85,roughness:.25,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),an=[],sn=[[0,.95,0,.85,2.25,.85,0],[0,2.15,0,.56,1.35,.56,0],[.42,.72,.24,.72,1.55,.72,.28],[-.4,.76,.28,.68,1.5,.68,-.3],[.26,.65,-.38,.64,1.4,.64,.22],[-.28,.62,-.34,.62,1.36,.62,-.24],[.52,1.85,.18,.34,.52,.34,.42],[-.48,1.78,-.15,.32,.48,.32,-.38]];for(let e=0;e<sn.length;e++){let[t,n,r,i,a,o,s]=sn[e],c=new k(Yt,e>=6?en:$t);c.position.set(t,n,r),c.scale.set(i,a,o),c.rotation.z=s,c.rotation.x=s*.55,c.renderOrder=16,Jt.add(c),an.push(c)}let cn=new i;cn.name=`player-sink-breach-flash`,cn.visible=!1;let ln=new k(Yt,rn);ln.scale.set(1.25,1.25,1.25),ln.renderOrder=18,cn.add(ln);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.3,n=new k(Yt,rn);n.position.set(Math.cos(t)*.55,.18+Math.sin(t)*.45,Math.sin(t)*.35),n.scale.set(.32,.85,.32),n.rotation.z=-Math.cos(t)*.9,n.renderOrder=18,cn.add(n)}u.add(cn),u.add(Jt);let dn=new e(.46,12,10),fn=[];for(let e=0;e<8;e++){let n=new t({color:e%2==0?0xf2f7fb:0xc6d4e0,roughness:.92,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),r=new k(dn,n);r.name=`player-sink-smoke-puff-${e}`,r.visible=!1,r.renderOrder=17,u.add(r),fn.push({mesh:r,mat:n,phase:e/8,driftX:(e%2==0?1:-1)*(.28+e%3*.16),driftZ:(e%3-1)*.32})}let pn=new t({color:0xc28443,roughness:.78,metalness:.04}),En=new t({color:8145954,roughness:.84,metalness:.04}),Hn=new t({color:3884111,roughness:.54,metalness:.22}),Un=new i;Un.name=`player-sink-crate`,Un.visible=!1;let Wn=new w(.6,.6,.6),Gn=new w(.68,.1,.68),Kn=new w(.11,.66,.11),qn=new k(Wn,pn),Jn=new k(Gn,En);Jn.position.y=.28;let Yn=new k(Gn,En);Yn.position.y=-.28,Un.add(qn,Jn,Yn);for(let e of[-.28,.28])for(let t of[-.28,.28]){let n=new k(Kn,En);n.position.set(e,0,t),Un.add(n)}u.add(Un);let Xn=new i;Xn.name=`player-sink-barrel`,Xn.visible=!1;let Zn=new n(.28,.26,.74,12),Qn=new n(.295,.295,.07,12),$n=new k(Zn,pn),er=new k(Qn,Hn);er.position.y=.2;let $=new k(Qn,Hn);$.position.y=-.2,Xn.add($n,er,$),u.add(Xn);let tr=new w(1.18,.09,.26),nr=new t({color:0x9b6434,roughness:.86,metalness:.04}),rr=[];for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.45,n=new k(tr,nr);n.name=`player-sink-plank-${e}`,n.visible=!1,n.renderOrder=14,u.add(n),rr.push({mesh:n,dirX:Math.cos(t),dirZ:Math.sin(t),phase:e*1.65,yaw0:t+.8})}let ir=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uProgress:{value:0},uTime:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),ar=new k(y,ir);ar.name=`player-sink-angler-ripple`,ar.rotation.x=-Math.PI/2,ar.position.y=.36,ar.visible=!1,ar.renderOrder=16,u.add(ar);let or=new i;or.name=`player-sink-angler-splash-crown`,or.visible=!1;let sr=new e(.24,10,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new k(sr,e%2==0?en:$t);n.position.set(Math.cos(t)*.68,.34,Math.sin(t)*.68),n.scale.set(.72,1.55,.72),n.rotation.y=-t,n.rotation.z=-.52,n.renderOrder=17,or.add(n)}u.add(or);let cr=new e(1,16,12),lr=[];for(let e=0;e<12;e++){let t=new s({transparent:!0,depthWrite:!1,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
      `}),n=new k(cr,t);n.name=`player-sink-glossy-bubble-${e}`,n.visible=!1,n.renderOrder=18,u.add(n),lr.push({mesh:n,mat:t,phase:e/12,radius:.17+e%4*.095,ang:e/12*Math.PI*2+.35,spread:.32+e%3*.56})}let ur=0,dr=0,fr=!1,pr=0,mr=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;mr.push(t,n,r,n,i,r)}let hr=Array.from({length:6},(e,t)=>{let n=new Float32Array(96),r=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;r[e*4+0]=t,r[e*4+1]=0,r[e*4+2]=t,r[e*4+3]=1}let i=new x;i.setAttribute(`position`,new D(n,3)),i.setAttribute(`uv`,new D(r,2)),i.setIndex(mr);let a=An(),o=new k(i,a);return o.name=`vane-homing-preview-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=4,u.add(o),{positions:n,geom:i,mat:a,mesh:o}}),gr=0,_r=new e(.58,16,12),vr=new t({color:2436146,roughness:.45,metalness:.25,emissive:337952,emissiveIntensity:.16}),yr=new e(.62,12,10),br=On(),xr=new A(.52,2.75,12,1,!0),Sr=kn(),Cr=new f({color:1465432,transparent:!0,opacity:.28,depthWrite:!1}),wr=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;wr.push(t,n,r,n,i,r)}let Tr=Array.from({length:8},(e,t)=>{let n=new i;n.name=`vane-homing-ball-${t}`,n.visible=!1;let r=new k(_r,vr);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let a=new k(yr,br);n.add(a);let o=new k(xr,Sr);o.rotation.x=Math.PI,o.position.set(0,-1.42,0),n.add(o);let s=new k(xe,Cr);s.position.set(.14,-1.92,.08),s.scale.setScalar(.76),n.add(s);let c=new k(xe,Cr);c.position.set(-.16,-2.52,-.09),c.scale.setScalar(.92),n.add(c),u.add(n);let l=new Float32Array(96),d=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;d[e*4+0]=t,d[e*4+1]=0,d[e*4+2]=t,d[e*4+3]=1}let f=new x;f.setAttribute(`position`,new D(l,3)),f.setAttribute(`uv`,new D(d,2)),f.setIndex(wr);let p=Dn(),m=new k(f,p);return m.name=`vane-homing-trail-${t}`,m.visible=!1,m.frustumCulled=!1,m.renderOrder=4,u.add(m),{ballGroup:n,backRimMesh:a,plumeOuter:o,mistA:s,mistB:c,trailPositions:l,trailGeom:f,trailMat:p,trailMesh:m}}),Er=0,Dr=new i;Dr.name=`vane-dragonfire-windup`,Dr.visible=!1;let Or=jn(),kr=new k(y,Or);kr.name=`vane-dragonfire-windup-track`,kr.rotation.set(-Math.PI/2,0,-Math.PI/2),kr.position.y=.085,kr.renderOrder=4,Dr.add(kr),u.add(Dr);let Ar=new i;Ar.name=`vane-jaw-charge-glow`,Ar.visible=!1;let jr=In();for(let e=0;e<3;e++){let t=new k(y,jr);t.rotation.y=e*Math.PI/3,t.renderOrder=8,Ar.add(t)}u.add(Ar);let Mr=0,Nr=new i;Nr.name=`vane-dragonfire-beam`,Nr.visible=!1;let Pr=Fn();for(let e=0;e<4;e++){let t=new k(C,Pr);t.rotation.y=e*Math.PI/4,t.renderOrder=7,Nr.add(t)}u.add(Nr);let Fr=new l(.12,0),Ir=new f({color:0xc8ff82,transparent:!0,opacity:.96,depthWrite:!1}),Lr=new o(.55,1),Rr=new f({color:1058852,transparent:!0,opacity:.24,depthWrite:!1}),zr=new m(1,1);zr.translate(0,.5,0);let Br=Pn(),Vr=Array.from({length:2},(e,t)=>{let n=new i;n.name=`vane-dragonfire-zone-${t}`,n.visible=!1;let r=Mn(),a=new k(y,r);a.name=`vane-wildfire-water-${t}`,a.rotation.x=-Math.PI/2,a.position.y=.08,a.renderOrder=4,n.add(a);let o=Nn(),s=new k(Br,o);s.name=`vane-wildfire-clusters-${t}`,s.frustumCulled=!1,s.renderOrder=6,n.add(s);let c=new h(Fr,Ir,56);c.name=`vane-wildfire-embers-${t}`,c.frustumCulled=!1,c.renderOrder=7,n.add(c);let l=new h(Lr,Rr,16);return l.name=`vane-wildfire-smoke-${t}`,l.frustumCulled=!1,l.renderOrder=5,n.add(l),u.add(n),{group:n,waterMesh:a,waterMat:r,clusterMesh:s,clusterMat:o,embers:c,smokes:l}}),Hr=0,Ur=0,Wr=new i;Wr.name=`vane-fog-split-vortex`,Wr.visible=!1;let Gr=Ln(),Kr=new k(y,Gr);Kr.rotation.x=-Math.PI/2,Kr.position.y=.085,Kr.renderOrder=4;let qr=Ln(),Jr=new k(y,qr);Jr.rotation.x=-Math.PI/2,Jr.position.y=.42,Jr.renderOrder=5,Wr.add(Kr,Jr),u.add(Wr);let Yr=new m(2.6,2.6),Xr=Array.from({length:3},(e,t)=>{let n=new i;n.name=`vane-clone-burst-${t}`,n.visible=!1;let r=Rn(),a=new k(y,r);a.rotation.x=-Math.PI/2,a.position.y=.095,a.renderOrder=4,n.add(a);let o=[],s=Array.from({length:7},(e,r)=>{let a=new i;a.name=`vane-clone-burst-cloud-${t}-${r}`;let s=zn();s.uniforms.uSeed.value=t*5.1+r*2.7,o.push(s);let c=new k(Yr,s);c.rotation.x=-.62,c.renderOrder=6;let l=new k(Yr,s);return l.rotation.set(-.45,Math.PI/2,.18),l.renderOrder=6,a.add(c,l),n.add(a),a});return u.add(n),{active:!1,age:0,duration:1.05,x:0,z:0,scale:1,group:n,ringMesh:a,ringMat:r,cloudMats:o,clouds:s}}),Zr=0,Qr=0,$r=new i;$r.name=`vane-spooky-channel-4b`,$r.visible=!1;let ei=Bn(),ti=new k(C,ei);ti.rotation.x=-Math.PI/2,ti.position.set(-8.6,.095,0),ti.renderOrder=4;let ni=Bn(),ri=new k(C,ni);ri.rotation.set(-Math.PI/2,-.15,0),ri.position.set(-6.4,1.05,0),ri.renderOrder=5,$r.add(ti,ri),u.add($r);let ii=new i;ii.name=`vane-lantern-mast-corona`,ii.visible=!1;let ai=Vn(),oi=[0,Math.PI/4,Math.PI/2,Math.PI*3/4];for(let e=0;e<oi.length;e++){let t=new k(zr,ai);t.name=`vane-mast-corona-fin-${e}`,t.rotation.set(e%2==0?.16:-.16,oi[e],0),t.scale.set(2.35,2.45+e%2*.32,1),t.renderOrder=8,ii.add(t)}let si=new f({color:3994268,transparent:!0,opacity:.48,depthWrite:!1}),ci=new k(T,si);ci.position.y=.32,ci.scale.setScalar(.82),ci.renderOrder=7,ii.add(ci),u.add(ii);let li=0,ui=new f({color:0xffc648,transparent:!0,opacity:0,blending:2,depthWrite:!1}),di=new k(T,ui);di.name=`sunburst-charge-orb`,di.visible=!1,di.renderOrder=6,u.add(di);let fi=hn(),pi=new k(y,fi);pi.name=`sunburst-charge-arc`,pi.rotation.x=-Math.PI/2,pi.position.y=.072,pi.visible=!1,pi.renderOrder=4,u.add(pi);let mi=new f({color:0xff8a2b,transparent:!0,opacity:0,blending:2,depthWrite:!1}),hi=new k(E,mi);hi.name=`ram-prow-glow-wedge`,hi.visible=!1,hi.renderOrder=6,u.add(hi);let gi=xn(),_i=new k(y,gi);_i.name=`ram-prow-torpedo-wave`,_i.rotation.x=-Math.PI/2,_i.position.y=.075,_i.visible=!1,_i.renderOrder=5,u.add(_i);let vi=Tn(0xffb838,0xfff0b0),yi=new k(y,vi);yi.name=`ram-prow-impact-shockwave`,yi.rotation.x=-Math.PI/2,yi.position.y=.11,yi.visible=!1,yi.renderOrder=6,u.add(yi);let bi=-1,xi=6,Si=.55,Ci=new t({color:0xdce4ee,roughness:.35,metalness:.28,emissive:3520767,emissiveIntensity:.55}),wi=new k(te,Ci);wi.name=`harpoon-spear-vfx`,wi.visible=!1,wi.renderOrder=6,u.add(wi);let Ti=new t({color:0xe8d2a0,roughness:.72,metalness:.05,emissive:0xffc64a,emissiveIntensity:.25}),Ei=new k(O,Ti);Ei.name=`harpoon-rope-vfx`,Ei.visible=!1,Ei.renderOrder=5,u.add(Ei);let Di=Tn(0xffe066,5437183),Oi=new k(y,Di);Oi.name=`harpoon-yank-flash`,Oi.rotation.x=-Math.PI/2,Oi.position.y=.12,Oi.visible=!1,Oi.renderOrder=6,u.add(Oi);let ki=-1,Ai=.45,ji=new t({color:0xff6d28,roughness:.38,metalness:.18,emissive:0xff9a28,emissiveIntensity:1.4}),Mi=Array.from({length:6},(e,t)=>{let n=new k(T,ji);return n.name=`mortar-shell-${t}`,n.scale.setScalar(.75),n.visible=!1,n.renderOrder=6,u.add(n),{active:!1,age:0,duration:.9,startX:0,startZ:0,targetX:0,targetZ:0,peakHeight:11.5,spawnBurnZone:!1,burnDurationSec:3.5,burnRadius:4.6,mesh:n}}),Ni=hn(),Pi=new k(y,Ni);Pi.name=`mortar-drag-reticle`,Pi.rotation.x=-Math.PI/2,Pi.position.y=.074,Pi.visible=!1,Pi.renderOrder=5,u.add(Pi);let Fi=Array.from({length:3},(e,t)=>{let n=Sn(),r=new k(y,n);return r.name=`mortar-burn-zone-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.07,r.visible=!1,r.renderOrder=4,u.add(r),{localActive:!1,x:0,z:0,radius:4.5,remainingSec:0,maxSec:3.5,mesh:r,mat:n}}),Ii=0,Li=0,Ri=0,zi=Cn(),Bi=new k(C,zi);Bi.name=`lumen-prism-beam`,Bi.visible=!1,Bi.renderOrder=6,u.add(Bi);let Vi=new f({color:7796991,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),Hi=new k(N,Vi);Hi.name=`lumen-prism-impact-glow`,Hi.rotation.x=-Math.PI/2,Hi.position.y=.16,Hi.visible=!1,Hi.renderOrder=6,u.add(Hi);let Ui=Array.from({length:5},(e,t)=>{let n=new Float32Array(27),r=new x;r.setAttribute(`position`,new D(n,3));let i=new b({color:6485759,transparent:!0,opacity:0,depthWrite:!1,blending:2}),a=new ee(r,i);return a.name=`arc-coil-chain-${t}`,a.visible=!1,a.frustumCulled=!1,a.renderOrder=6,u.add(a),{active:!1,age:0,duration:.36,ax:0,az:0,bx:0,bz:0,positions:n,geom:r,mat:i,line:a}}),Wi=0,Gi=Tn(5043967,0xffe066),Ki=new k(y,Gi);Ki.name=`arc-coil-emp-shockring`,Ki.rotation.x=-Math.PI/2,Ki.position.y=.115,Ki.visible=!1,Ki.renderOrder=6,u.add(Ki);let qi=-1,Ji=12,Yi=.62,Xi=Tn(0xffd447,0xfff8dc),Zi=new k(y,Xi);Zi.name=`pearl-siphon-blast-ring`,Zi.rotation.x=-Math.PI/2,Zi.position.y=.118,Zi.visible=!1,Zi.renderOrder=7,u.add(Zi);let Qi=-1,$i=26,ea=.58,ta=Tn(0xff4a36,0xfff0d4),na=new k(y,ta);na.name=`player-hull-impact-ring`,na.rotation.x=-Math.PI/2,na.position.y=.112,na.visible=!1,na.renderOrder=7,u.add(na);let ra=-1,ia=.42,aa=wn(),oa=new k(y,aa);oa.name=`wake-snap-drift-wave`,oa.rotation.x=-Math.PI/2,oa.position.y=.072,oa.visible=!1,oa.renderOrder=5,u.add(oa);let sa=Tn(0xffd84a,5439464),ca=new k(y,sa);ca.name=`perfect-wake-gold-ring`,ca.rotation.x=-Math.PI/2,ca.position.y=.125,ca.visible=!1,ca.renderOrder=6,u.add(ca);let la=-1,ua=.72,da=0,fa=new i;fa.name=`bounty-signal-buoy`,fa.visible=!1;let pa=new i;pa.name=`bounty-signal-buoy-fallback`;let ma=un(0xe8b542,{roughness:.36,metalness:.26,emissiveHex:9198088,emissiveIntensity:.45}),ha=new k(re,ma);ha.position.set(0,.52,0);let ga=new f({color:0xffe878,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),_a=new k(ie,ga);_a.position.set(0,1.52,0),pa.add(ha,_a);let va=new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uReady:{value:0}},vertexShader:`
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
    `}),ya=new k(y,va);ya.name=`bounty-buoy-water-ripple`,ya.rotation.x=-Math.PI/2,ya.position.y=.065,ya.scale.set(8.2,8.2,1),ya.renderOrder=4;let ba=new i;ba.name=`bounty-arena-buoy-glb-holder`,ba.scale.setScalar(1.42);let xa=!1,Sa=!1,Ca=null,wa=null,Ta=0,Ea=0;function Da(){xa||g||(xa=!0,on.load(tn).then(e=>{if(g||!e)return;let t=e.clone(!0);z(t),ba.add(t),Ca=t.getObjectByName(`Buoy_Bell`)??null,wa=t.getObjectByName(`Buoy_Pennant`)??null,Ta=Ca?.rotation.z??0,Ea=wa?.rotation.y??0,Sa=!0,pa.visible=!1}))}let Oa=new i;Oa.name=`bounty-arena-plunder-cluster`;let ka=un(9328173,{roughness:.72,metalness:.08}),Aa=un(0xd6a642,{roughness:.38,metalness:.26,emissiveHex:3875844,emissiveIntensity:.16}),ja=new w(1.12,.56,.76),Ma=new n(.38,.38,1.12,10,1,!1,0,Math.PI);Ma.rotateZ(Math.PI/2);let Na=new w(.14,.62,.8),Pa=new w(.18,.2,.1),Fa=[],Ia=[{x:-3.25,z:-1.45,rotY:.42,rotZ:.44,phase:.3},{x:3.3,z:1.55,rotY:-.95,rotZ:-.38,phase:2.1}];for(let e=0;e<Ia.length;e++){let t=Ia[e],n=new i;n.name=`bounty-plunder-barrel-${e}`;let r=new k(je,Me);r.scale.setScalar(.56);let a=new k(Fe,Q);a.position.y=.25,a.scale.setScalar(.56);let o=new k(Fe,Q);o.position.y=-.25,o.scale.setScalar(.56),n.add(r,a,o),n.position.set(t.x,.18,t.z),n.rotation.set(.18,t.rotY,t.rotZ),Oa.add(n),Fa.push({group:n,baseY:.18,phase:t.phase,baseRotX:.18,baseRotZ:t.rotZ})}let La=[{x:3.05,z:-1.85,rotY:-.62,phase:1.2},{x:-2.95,z:2.05,rotY:2.25,phase:3.4}];for(let e=0;e<La.length;e++){let t=La[e],n=new i;n.name=`bounty-plunder-chest-${e}`;let r=new k(ja,ka);r.position.y=.08;let a=new k(Ma,ka);a.position.y=.35;let o=new k(Na,Aa);o.position.set(-.34,.14,0);let s=new k(Na,Aa);s.position.set(.34,.14,0);let c=new k(Pa,Aa);c.position.set(0,.22,.39),n.add(r,a,o,s,c),n.position.set(t.x,.14,t.z),n.rotation.set(.06,t.rotY,-.07),Oa.add(n),Fa.push({group:n,baseY:.14,phase:t.phase,baseRotX:.06,baseRotZ:-.07})}let Ra=new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPatrolAngle:{value:0},uActive:{value:0}},vertexShader:`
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
    `}),za=new k(y,Ra);za.name=`bounty-patrol-wake-foam`,za.rotation.x=-Math.PI/2,za.position.y=.058,za.scale.set(23.2,23.2,1),za.renderOrder=3,fa.add(pa,ba,ya,Oa,za),z(fa),u.add(fa);let Ba=new i;Ba.name=`bounty-arena-shipwreck-ring`,Ba.visible=!1,u.add(Ba);let Va=[],Ha=!1,Ua=!1;function Wa(){Ha||g||(Ha=!0,on.load(nn).then(e=>{if(g||!e)return;let t=e.getObjectByName(`Wreck_Hull_Intact`),n=e.getObjectByName(`Wreck_Ribcage_Broken`),r=e.getObjectByName(`Rope_Buoy_Pair`),a=[{proto:t,x:-13.5,z:-10.5,rotY:.44,scale:1.16,phase:0},{proto:t,x:13.5,z:-10.5,rotY:2.7,scale:1.16,phase:1.9},{proto:n,x:-14.2,z:9.8,rotY:-.64,scale:1.12,phase:3.1},{proto:n,x:14.2,z:9.8,rotY:3.78,scale:1.12,phase:4.4},{proto:r,x:0,z:-16.2,rotY:0,scale:1.12,phase:.8},{proto:r,x:-17.8,z:-.4,rotY:1.48,scale:1.12,phase:2.5},{proto:r,x:17.8,z:-.4,rotY:-1.48,scale:1.12,phase:5.2}];for(let e=0;e<a.length;e++){let t=a[e];if(!t.proto)continue;let n=new i;n.name=`arena-prop-${e}`;let r=t.proto.clone(!0);z(r),n.add(r),n.position.set(t.x,0,t.z),n.rotation.y=t.rotY,n.scale.setScalar(t.scale),Ba.add(n),Va.push({holder:n,phase:t.phase,baseY:0})}Ua=!0}))}let Ga=new i;Ga.name=`bounty-boss-attachments-world`,Ga.visible=!1,u.add(Ga);let Ka=mn(Ga),qa=Ht();u.add(qa.root);let Ja=new i;Ja.name=`boss-region-arena-group`,Ja.visible=!1,u.add(Ja);let Ya=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorAccent:{value:new _(0xf26b5b)},uColorGlow:{value:new _(6485996)}},vertexShader:`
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
    `}),Xa=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new _(6485996)}},vertexShader:`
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
    `}),Za=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new _(5436138)}},vertexShader:`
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
    `}),Qa=new m(1,1),$a=new k(Qa,Ya);$a.name=`region-arena-west-barrier`,$a.rotation.y=Math.PI/2,$a.renderOrder=7;let eo=new k(Qa,Ya);eo.name=`region-arena-east-barrier`,eo.rotation.y=-Math.PI/2,eo.renderOrder=7;let to=new k(y,Xa);to.name=`region-arena-north-edge`,to.rotation.x=-Math.PI/2,to.position.y=.34,to.renderOrder=6;let no=new k(y,Xa);no.name=`region-arena-south-edge`,no.rotation.x=-Math.PI/2,no.position.y=.34,no.renderOrder=6;let ro=new k(y,Xa);ro.name=`region-arena-west-foam`,ro.rotation.x=-Math.PI/2,ro.rotation.z=Math.PI/2,ro.position.y=.34,ro.renderOrder=6;let io=new k(y,Xa);io.name=`region-arena-east-foam`,io.rotation.x=-Math.PI/2,io.rotation.z=Math.PI/2,io.position.y=.34,io.renderOrder=6,Ja.add($a,eo,to,no,ro,io);let ao=Xt(Ja,on,Za,y,10),oo=0;function so(){if(p)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(u),p=!0,!0):!1}function co(e,t){let n=e.bx-e.ax,r=e.bz-e.az,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=8;i++){let c=i/8,l=Math.sin(c*Math.PI),u=i===0||i===8?0:Math.sin(i*9.1+t*44)*.92*l,d=.65+l*1.15+Math.cos(i*6.3+t*32)*.25*l,f=i*3;s[f]=e.ax+n*c+a*u,s[f+1]=d,s[f+2]=e.az+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function lo(e,t,n,r){let i=Fi[Ii];Ii=(Ii+1)%3,i.localActive=!0,i.x=e,i.z=t,i.radius=n,i.remainingSec=r,i.maxSec=Math.max(.1,r)}function uo(e){let t=Number.isFinite(e)&&e>0?Math.min(e,.1):0;return da<=0||t<=0?t:(da=Math.max(0,da-t),t*.18)}function fo(e,t,n,r=!1,i){let a=Math.cos(n),o=-Math.sin(n),s=i?.side??`both`,c=!!(i?.isCrit||r),l=s=>{let l=Math.sin(n)*s*1.15,u=Math.cos(n)*s*1.15,d=e+l,f=t+u;if(G(d,.82,f,r?12:7,c?0xffe46b:0xffb347,0xffffff,r?6:3.8,r?5.6:3.8,r?1.12:.78,r?.65:.45),G(d+l*.4,.95,f+u*.4,r?6:4,0xd8e2ec,9083560,2.4,2.6,.85,.55),typeof i?.targetX==`number`&&typeof i?.targetZ==`number`){let e=r||c?3:2,t=Math.hypot(i.targetX-d,i.targetZ-f),n=Math.max(.36,Math.min(.56,t/42));for(let t=0;t<e;t++){let r=(t-(e-1)*.5)*.95,s=d+a*r,l=f+o*r,u=(t-(e-1)*.5)*.85*a,p=(t-(e-1)*.5)*.85*o;Ae(s,l,i.targetX+u,i.targetZ+p,n+t*.045,c)}}};s===`port`?l(-1):(s===`starboard`||l(-1),l(1))}function po(e,t,n=6){bi=0,xi=Math.max(2.5,n),yi.position.set(e,.11,t),yi.scale.setScalar(1.2),yi.visible=!0,G(e,.6,t,14,0xffc852,0xe8fbff,6.5,6.2,1.1,.72)}function mo(e,t,n,r){ki=0,Oi.position.set(n,.12,r),Oi.scale.setScalar(1.2),Oi.visible=!0,go([{x:e,z:t},{x:n,z:r}]),G(n,.55,r,10,0xffe46b,7534847,4.8,5.2,.95,.58)}function ho(e,t,n,r,i={}){let a=Mi[0];for(let e=0;e<Mi.length;e++)if(!Mi[e].active){a=Mi[e];break}a.active=!0,a.age=0,a.duration=Math.max(.25,i.durationSec??.92),a.startX=e,a.startZ=t,a.targetX=n,a.targetZ=r,a.peakHeight=Math.max(4,i.peakHeight??11.5),a.spawnBurnZone=!!i.spawnBurnZone,a.burnDurationSec=Math.max(.5,i.burnDurationSec??3.5),a.burnRadius=Math.max(2,i.burnRadius??4.6),a.mesh.position.set(e,.9,t),a.mesh.visible=!0}function go(e){if(e.length<2)return;let t=Math.min(5,e.length-1);for(let n=0;n<t;n++){let t=Ui[n%5];for(let e=0;e<Ui.length;e++)if(!Ui[e].active){t=Ui[e];break}t.active=!0,t.age=0,t.duration=.36,t.ax=e[n].x,t.az=e[n].z,t.bx=e[n+1].x,t.bz=e[n+1].z,co(t,n*1.1),t.line.visible=!0,t.mat.opacity=.96}}function _o(e,t,n=12){qi=0,Ji=Math.max(4,n),Ki.position.set(e,.115,t),Ki.scale.setScalar(1.5),Ki.visible=!0,G(e,.55,t,14,5043967,0xffe266,7.2,4.6,.95,.62)}function vo(e,t,n=26){Qi=0,$i=Math.max(8,n),Zi.position.set(e,.118,t),Zi.scale.setScalar(2.4),Zi.visible=!0,G(e,1.35,t,16,0xfff8d6,0xffc838,12.5,6.2,1.25,.72),G(e,.45,t,10,0xffffff,0xffe27a,10,4.2,1.05,.64)}function yo(e,t,n=40){ra=0,na.position.set(e,.112,t),na.scale.setScalar(1.4),na.visible=!0;let r=n>=70;G(e,.85,t,r?8:6,0xc97b36,0xffb24c,6.4,5.4,.85,.56),G(e,.95,t,r?7:5,0xff4632,0xfff2ba,5.8,4.6,.78,.44),G(e,.35,t,5,0xf4fcff,0x9be7ff,5.2,3.8,.88,.52)}function bo(e,t,n){if(n===`breach`)ra=0,na.position.set(e,.24,t),na.scale.setScalar(2.6),na.visible=!0,G(e,1.05,t,14,0x9e6230,0xffa842,7.6,6.8,1.05,.82),G(e,1.15,t,10,0xff4828,0xfff4b8,6.8,5.6,.92,.58),G(e,.42,t,12,0xf2fdff,6482175,7.2,5.4,1.05,.72),G(e,1.35,t,8,3883596,6845056,3.2,4.6,1.35,1.15);else if(n===`crack_1`||n===`crack_2`){let r=n===`crack_1`?.85:-.75,i=n===`crack_1`?-.55:.65;G(e+r,.9,t+i,10,9393448,0xffc660,6.2,5.8,.92,.74),G(e+r,1,t+i,8,0xff6b35,0xfff0b2,5.2,4.8,.85,.52),G(e+r,1.2,t+i,7,3752010,0xd8e8f2,2.8,4.8,1.25,1.05)}else n===`plunge`?(G(e,.45,t,14,0xf6feff,4908287,7.2,5.6,.92,.42),G(e,.78,t,8,9262120,0xd09250,5.4,4.4,.8,.44),G(e,.35,t,8,0xffffff,0x9cf4ff,3.8,3.6,.72,.36)):n===`final_bubbles`&&G(e,.32,t,10,0xf8ffff,8319743,3.6,3.4,.68,.3)}function xo(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=-i,o=r,s=e-r*1.9,c=t-i*1.9;Lt=0,It.position.set(e,.38,t),It.scale.setScalar(2.2),It.visible=!0,Vt=.85,Bt=Vt,Ut=!1,G(s+a*1.1,.35,c+o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56),G(s-a*1.1,.35,c-o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56)}function So(e,t,n){la=0,ca.position.set(e,.125,t),ca.scale.setScalar(1.4),ca.visible=!0,da=Math.max(da,Zt),r.onHitStop?.(Zt,`perfect_wake`),xo(e,t,n),G(e,.45,t,12,0xffe054,6488042,5.4,5,1,.65)}function Co(e,t){da=Math.max(da,Qt),r.onHitStop?.(Qt,`boss_break`),G(e,1.2,t,18,0xffd84a,0xffffff,7.2,7,1.25,.85)}function wo(e,t,n){let r=!!(n&&/lumen|voltaic|abyss|lantern/i.test(n));G(e,1.35,t,16,r?5437183:0xf4b24e,r?0xffe872:0xe86b5e,6.8,6.8,1.18,.82)}function To(e,t,n,r=0){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=(r-1)*1.15;G(e+i*2.2+o*c,1.05,t+a*2.2+s*c,8,0xffd858,0xff6e24,4.4,3.6,.92,.45)}function Eo(e,t,n=1){G(e,.35,t,12,0xeefaff,7139071,4.6*n,7.4*n,.95*n,.62)}function Do(e,t){pt=0,ft.position.set(e,.12,t),ft.scale.setScalar(1.4),ft.visible=!0,G(e,.72,t,14,4126463,0xffe86b,6.4,5.8,1.02,.56)}function Oo(e,t,n,r=!1){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=e-i*2.1,l=t-a*2.1;Lt=0,It.position.set(e,.38,t),It.scale.setScalar(2.2),It.visible=!0,Vt=r?1.05:.88,Bt=Vt,Ut=r;let u=r?0xffe054:2944767;G(c+o*1.25,.42,l+s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58),G(c-o*1.25,.42,l-s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58)}function ko(e,t,n=!1){Lt=0,It.position.set(e,.38,t),It.scale.setScalar(2.3),It.visible=!0,Vt=Math.max(Vt,n?1.05:.85),Bt=Math.max(Bt,n?.95:.72),n&&(Ut=!0),G(e,.75,t,n?16:12,n?0xffe054:5175039,0xffffff,6.8,5.2,1.05,.56)}function Ao(e,t,n=!1){if(g)return;let r=n?0:t,i=e?Math.min(6,e.length):0,a=0;for(let t=0;t<6;t++){let n=hr[t],o=e&&t<i?e[t]:null;if(!o||!o.points||o.points.length<2){n.mesh.visible=!1;continue}so(),u.visible=!0,a+=1;let s=o.points,c=s.length,l=n.positions,d=0;for(let e=0;e<16;e++){let t=e/15,n=t*(c-1),r=Math.min(c-1,Math.floor(n)),i=Math.min(c-1,r+1),a=n-r,o=s[r].x+(s[i].x-s[r].x)*a,u=s[r].z+(s[i].z-s[r].z)*a,f=s[Math.max(0,r-1)],p=s[Math.min(c-1,i)],m=p.x-f.x,h=p.z-f.z,g=Math.hypot(m,h);if(g>.001?(m/=g,h/=g):(m=1,h=0),e>0){let t=(e-1)*6,n=.5*(l[t]+l[t+3]),r=.5*(l[t+2]+l[t+5]);d+=Math.hypot(o-n,u-r)}let _=-h,v=m,y=.34+Math.sin(t*Math.PI)*.44,b=e*6;l[b+0]=o+_*y,l[b+1]=.12,l[b+2]=u+v*y,l[b+3]=o-_*y,l[b+4]=.12,l[b+5]=u-v*y}n.geom.getAttribute(`position`).needsUpdate=!0,n.mat.uniforms.uTime.value=r,n.mat.uniforms.uPathLength.value=Math.max(4,d),n.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,o.progress)),n.mesh.visible=!0}gr=a}function jo(e,t,n=!1){if(g)return;let r=n?0:t;br.uniforms.uTime.value=r,Sr.uniforms.uTime.value=r;let i=e?Math.min(8,e.length):0;Er=i,i>0&&(so(),u.visible=!0);for(let t=0;t<8;t++){let n=Tr[t];if(t>=i||!e){n.ballGroup.visible=!1,n.trailMesh.visible=!1;continue}let a=e[t];n.ballGroup.visible=!0;let o=Math.max(.88,(a.radius??1.15)*.96);n.ballGroup.position.set(a.x,.96,a.z),n.ballGroup.scale.setScalar(o);let s=a.vx??0,c=a.vz??0,l=s*s+c*c,u=1,d=0;if(l>.001){let e=1/Math.sqrt(l);u=s*e,d=c*e,R.set(u,0,d),V.setFromUnitVectors(B,R),n.ballGroup.quaternion.copy(V)}let f=.88+.2*Math.sin(r*22+t*1.9);n.backRimMesh.scale.setScalar(1+.04*Math.sin(r*16+t)),n.plumeOuter.scale.set(1,f,1);let p=Math.sin(r*11+t*2.2);n.mistA.position.set(.14*p,-1.92,.08*Math.cos(r*10+t)),n.mistB.position.set(-.16*p,-2.52,-.09*Math.sin(r*9+t));let m=a.trail,h=n.trailPositions,g=0;if(m&&m.length>=2){let e=m.length;for(let t=0;t<16;t++){let n=t/15,r=n*(e-1),i=Math.min(e-1,Math.floor(r)),a=Math.min(e-1,i+1),s=r-i,c=m[i].x+(m[a].x-m[i].x)*s,l=m[i].z+(m[a].z-m[i].z)*s,f=m[Math.max(0,i-1)],p=m[Math.min(e-1,a)],_=p.x-f.x,v=p.z-f.z,y=Math.hypot(_,v);if(y>.001?(_/=y,v/=y):(_=u,v=d),t>0){let e=(t-1)*6,n=.5*(h[e]+h[e+3]),r=.5*(h[e+2]+h[e+5]);g+=Math.hypot(c-n,l-r)}let b=-v,x=_,S=(.18+Math.sin(n*Math.PI)*.54+n*.24)*o,C=t*6;h[C+0]=c+b*S,h[C+1]=.14,h[C+2]=l+x*S,h[C+3]=c-b*S,h[C+4]=.14,h[C+5]=l-x*S}}else{let e=4.2;g=e;let t=-d,n=u;for(let r=0;r<16;r++){let i=r/15,s=(1-i)*e,c=a.x-u*s,l=a.z-d*s,f=(.16+i*.44)*o,p=r*6;h[p+0]=c+t*f,h[p+1]=.14,h[p+2]=l+n*f,h[p+3]=c-t*f,h[p+4]=.14,h[p+5]=l-n*f}}n.trailGeom.getAttribute(`position`).needsUpdate=!0,n.trailMat.uniforms.uTime.value=r,n.trailMat.uniforms.uTrailLength.value=Math.max(3,g),n.trailMat.uniforms.uIntensity.value=.95,n.trailMesh.visible=!0}}function Mo(e,t,n=0,r=!1){if(g)return;let i=r?0:t,a=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n),o=e?.windup,s=e?.beam;if(o&&o.active){so(),u.visible=!0;let e=o.heading??o.angle??0,t=Math.max(4,o.length??24),n=Math.max(1.8,o.width??4.2),r=Math.max(0,Math.min(1,o.progress)),s=Math.cos(e),c=-Math.sin(e);Dr.visible=!0,Dr.position.set(o.originX+t*.5*s,0,o.originZ+t*.5*c),Dr.rotation.set(0,e,0),kr.scale.set(n*.5*1.55,t*.5*1.08,1),Or.uniforms.uTime.value=i,Or.uniforms.uWorldLength.value=t,Or.uniforms.uWorldWidth.value=n,Or.uniforms.uProgress.value=r;let l=o.mouthX??o.originX,d=o.mouthY??1.55,f=o.mouthZ??o.originZ;Ar.visible=!0,Ar.position.set(l,d,f);let p=.85+r*1.15+.14*Math.sin(i*20);Ar.scale.setScalar(p),Ar.rotation.y=i*1.2,jr.uniforms.uTime.value=i,jr.uniforms.uIntensity.value=.65+r*.35,a>0&&(Mr+=a,Mr>=.065&&(Mr=0,G(l+s*.45,Math.max(.55,d),f+c*.45,2,0xb8ff78,2025578,3.2,2.6,.44,.42)))}else Dr.visible=!1,s&&s.active||(Ar.visible=!1);if(s&&s.active){so(),u.visible=!0;let e=Math.max(4,s.length??24),t=Math.max(0,Math.min(1,s.progress??.5)),n=e*Math.min(1,.38+t*1.05),r=Math.cos(s.heading),o=-Math.sin(s.heading);I.set(s.mouthX,s.mouthY,s.mouthZ),L.set(s.mouthX+r*n,.42,s.mouthZ+o*n),R.subVectors(L,I);let c=Math.max(.5,R.length());R.divideScalar(c),V.setFromUnitVectors(B,R),Nr.visible=!0,Nr.position.addVectors(I,L).multiplyScalar(.5),Nr.quaternion.copy(V);let l=3.85+Math.sin(t*Math.PI)*.65;Nr.scale.set(l,c,l),Pr.uniforms.uTime.value=i,Pr.uniforms.uIntensity.value=Math.min(1,Math.sin(t*Math.PI)*1.45+.38),Ar.visible=!0,Ar.position.copy(I),Ar.scale.setScalar(1.65+.32*Math.sin(i*24)),Ar.rotation.y=i*1.8,jr.uniforms.uTime.value=i,jr.uniforms.uIntensity.value=1,a>0&&(Ur+=a,Ur>=.048&&(Ur=0,G(s.mouthX+r*1.8,Math.max(.55,s.mouthY-.1),s.mouthZ+o*1.8,3,0xc8ff82,2289776,4.8,3,.54,.48)))}else Nr.visible=!1;let c=e?.zones,l=c?Math.min(2,c.length):0,d=0;for(let e=0;e<2;e++){let t=Vr[e],n=c&&e<l?c[e]:null;if(!n||n.remainingSec<=0){t.group.visible=!1;continue}so(),u.visible=!0,d+=1,t.group.visible=!0;let r=Math.max(4,n.length??24),a=Math.max(1.8,n.width??4.2),o=Math.max(.5,n.maxDurationSec??10),s=n.ageSec??Math.max(0,o-n.remainingSec),f=Math.min(1,s/.3),p=Math.min(1,n.remainingSec/1.15),m=Math.max(0,Math.min(1,f*p)),h=Math.min(1,.25+s/.52),g=Math.cos(n.heading),_=-Math.sin(n.heading),v=n.originX+r*.5*g,y=n.originZ+r*.5*_;t.group.position.set(v,0,y),t.group.rotation.set(0,n.heading,0),t.waterMesh.rotation.set(-Math.PI/2,0,-Math.PI/2),t.waterMesh.scale.set(a*.5*1.75,r*.5*1.08,1),t.waterMat.uniforms.uTime.value=i,t.waterMat.uniforms.uWorldLength.value=r,t.waterMat.uniforms.uWorldWidth.value=a,t.waterMat.uniforms.uFade.value=m,t.waterMat.uniforms.uIgnite.value=h;let b=(.96+.1*Math.sin(i*7.2+e))*(.45+.55*m);t.clusterMesh.scale.set(r/24,b,a/4.2),t.clusterMat.uniforms.uTime.value=i+e*3.7,t.clusterMat.uniforms.uFade.value=m,t.clusterMat.uniforms.uIgnite.value=h;for(let n=0;n<56;n++){let o=Math.sin(n*12.9898+e*78.233)*43758.5453,s=Math.sin(n*93.989+e*31.415)*24634.6345,c=o-Math.floor(o),l=s-Math.floor(s),u=((i*(.58+c*.52)+l)%1+1)%1,d=(c*1.37+l*.43)%1;if(d>h){H.scale.set(0,0,0),H.updateMatrix(),t.embers.setMatrixAt(n,H.matrix);continue}let f=(d-.5)*r*.94+Math.sin(i*3.6+n)*.42,p=(l-.5)*a*.88+Math.cos(i*3.1+n*1.7)*.48,g=.25+u*(2.8+c*1.9),_=Math.sin(u*Math.PI)*(.58+c*.68)*m;H.position.set(f,g,p),H.rotation.set(i*3.2+n,i*2.4+n,0),H.scale.setScalar(Math.max(.001,_)),H.updateMatrix(),t.embers.setMatrixAt(n,H.matrix)}t.embers.instanceMatrix.needsUpdate=!0;for(let n=0;n<16;n++){let o=Math.sin(n*41.123+e*19.7)*31415.9265,s=Math.sin(n*67.891+e*53.1)*16180.3398,c=o-Math.floor(o),l=s-Math.floor(s),u=((i*(.34+c*.22)+l)%1+1)%1,d=(n+.5)/16;if(d>h){H.scale.set(0,0,0),H.updateMatrix(),t.smokes.setMatrixAt(n,H.matrix);continue}let f=(d-.5)*r*.9+Math.sin(i*1.5+n)*.55,p=(l-.5)*a*.65+Math.cos(i*1.3+n)*.45,g=1.65+u*2.45,_=Math.sin(u*Math.PI)*(.65+u*1.15)*m;H.position.set(f,g,p),H.rotation.set(i*.6+n,i*.8+n,0),H.scale.setScalar(Math.max(.001,_)),H.updateMatrix(),t.smokes.setMatrixAt(n,H.matrix)}t.smokes.instanceMatrix.needsUpdate=!0}Hr=d}function No(e,t,n=1){if(g)return;so(),u.visible=!0;let r=Xr[Zr%3];Zr+=1,r.active=!0,r.age=0,r.duration=1.05,r.x=e,r.z=t,r.scale=Math.max(.65,n),r.group.position.set(e,0,t),r.group.visible=!0,G(e,1.05,t,16,2943132,9369812,6.4*r.scale,5.4*r.scale,.72*r.scale,.74)}function Po(e,t,n,r=!1){if(g)return;let i=r?0:t,a=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(e&&e.active){so(),u.visible=!0;let t=Math.max(5,e.radius??8.5),n=Math.max(0,Math.min(1,e.progress)),r=e.intensity??1;Wr.visible=!0,Wr.position.set(e.x,0,e.z),Kr.scale.set(t,t,1),Gr.uniforms.uTime.value=i,Gr.uniforms.uWorldRadius.value=t,Gr.uniforms.uProgress.value=n,Gr.uniforms.uIntensity.value=r;let a=t*(.72+n*.14);Jr.scale.set(a,a,1),Jr.position.y=.42+Math.sin(n*Math.PI)*.32,qr.uniforms.uTime.value=i*1.14+2.1,qr.uniforms.uWorldRadius.value=a,qr.uniforms.uProgress.value=n,qr.uniforms.uIntensity.value=r*.3}else Wr.visible=!1;let o=0;for(let e=0;e<Xr.length;e++){let t=Xr[e];if(!t.active)continue;if(t.age+=a,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}o+=1;let n=Math.max(0,Math.min(1,t.age/t.duration)),r=1-(1-n)*(1-n);t.group.visible=!0,t.ringMesh.scale.setScalar((2.8+r*6.8)*t.scale),t.ringMat.uniforms.uTime.value=i,t.ringMat.uniforms.uProgress.value=n;let s=Math.sin(Math.min(1,n*1.1)*Math.PI)*.58*(1-n*.42);for(let e=0;e<t.clouds.length;e++){let a=t.clouds[e],o=t.cloudMats[e];o.uniforms.uTime.value=i,o.uniforms.uOpacity.value=Math.max(0,s);let c=e/t.clouds.length*Math.PI*2+n*.85,l=(e===0?.25:.65+e%3*.35)*(.65+r*3.2)*t.scale,u=(.75+r*(2.2+e%3*.75))*t.scale;a.position.set(Math.cos(c)*l,u,Math.sin(c)*l),a.rotation.y=c+n*.6,a.scale.setScalar((.72+r*1.45)*t.scale)}}Qr=o}function Fo(e,t,n=0,r=!1){if(g)return;let i=r?0:t,a=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(!e||!e.active){$r.visible=!1,ii.visible=!1;return}so(),u.visible=!0;let o=Math.max(0,Math.min(1,e.progress)),s=Math.max(12,(e.radius??15)*1.25),c=.88+o*.16,l=e.shipHeading??0;$r.visible=!0,$r.position.set(e.mastX,0,e.mastZ),$r.rotation.set(0,l+.36,0);let d=s,f=s*.78;ti.position.set(-d*.46,.095,0),ti.scale.set(d,f,1),ei.uniforms.uTime.value=i,ei.uniforms.uProgress.value=o,ei.uniforms.uIntensity.value=c;let p=d*.72,m=f*.62;ri.position.set(-p*.46,Math.max(.95,e.mastY*.45),0),ri.scale.set(p,m,1),ni.uniforms.uTime.value=i*1.12+1.7,ni.uniforms.uProgress.value=o,ni.uniforms.uIntensity.value=c*.56,ii.visible=!0,ii.position.set(e.mastX,e.mastY-.15,e.mastZ);let h=.92+o*.38+.06*Math.sin(i*12);ii.scale.setScalar(h),ii.rotation.y=i*.32,ai.uniforms.uTime.value=i,ai.uniforms.uIntensity.value=.92+o*.18,ci.scale.setScalar(.75+o*.25+.08*Math.sin(i*15)),a>0&&(li+=a,li>=.065&&(li=0,G(e.mastX,e.mastY+.45,e.mastZ,2,3994268,0xa8ffcf,2,4.6,.46,.56)))}function Io(e){if(g)return;if(!e.aboard){u.visible=!1;return}if(!so())return;u.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.boatX,i=e.boatZ,a=e.boatHeading,o=Math.cos(a),s=-Math.sin(a);a+Math.PI/2;let c=e.telegraphs,l=c?Math.min(20,c.length):0;q=l;for(let e=0;e<20;e++){let a=pe[e];if(e>=l||!c){a.mesh.visible=!1;continue}let o=c[e];a.mesh.visible=!0,a.mat.uniforms.uTime.value=t,a.mat.uniforms.uColorKind.value=o.color===`deep_violet`?1:o.color===`amber_gold`?2:0,a.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,o.progress)),a.mat.uniforms.uIntensity.value=o.intensity??1;let s=o.styleKind===`charge_lane`?1:o.styleKind===`fan_ray`?2:o.styleKind===`mortar_zone`?3:o.styleKind===`interrupt_ring`?4:o.styleKind===`keg_ring`?5:o.styleKind===`harpoon_aim`?6:o.styleKind===`tentacle_whip_cone`?7:o.styleKind===`snare_grasp_line`?8:o.styleKind===`tidal_crush_crater`?9:o.styleKind===`pearl_siphon_ring`?10:o.styleKind===`outer_tentacle_line`?11:o.color===`amber_gold`?4:o.color===`deep_violet`?3:+(o.shape===`line`);a.mat.uniforms.uStyleKind.value=s;let u=o.heading??0;if(o.shape===`line`){a.mat.uniforms.uShape.value=1;let e=Math.max(1.5,o.radius),t=Math.max(1,o.widthOrAngle??3.4);a.mat.uniforms.uWorldLength.value=e,a.mat.uniforms.uWorldWidth.value=t;let n=Math.cos(u),r=-Math.sin(u);a.mesh.position.set(o.x+e*.5*n,.068,o.z+e*.5*r),a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===8?1.85:1;a.mesh.scale.set(t*.5*i,e*.5,1)}else if(o.shape===`cone`){a.mat.uniforms.uShape.value=2;let e=Math.max(1.5,o.radius),t=Math.max(.08,Math.min(Math.PI*.48,(o.widthOrAngle??Math.PI/3)*.5));a.mat.uniforms.uConeHalfAngle.value=t,a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z);let n=Math.cos(u),r=-Math.sin(u);a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===7?1.12:1;a.mesh.scale.set(e*i,e*i,1)}else{a.mat.uniforms.uShape.value=0;let e=Math.max(.8,o.radius);a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z),a.mesh.rotation.set(-Math.PI/2,0,0);let t=s===9?1.16:1;a.mesh.scale.set(e*t,e*t,1)}if(n>0&&(s===7||s===9||s===10)&&(ut+=n,ut>=.09)){if(ut=0,s===7){let n=o.radius*(.66+.3*Math.max(0,Math.min(1,o.progress))),r=(o.widthOrAngle??.98)*.5,i=u+Math.sin(t*17.3+e*2.1)*.85*r;G(o.x+Math.cos(i)*n,.22,o.z-Math.sin(i)*n,2,0xffffff,0xffb4b0,2.2,2.8,.62,.36)}else if(s===9){let n=t*5.2+e*1.9,r=o.radius*.92;G(o.x+Math.cos(n)*r,.2,o.z-Math.sin(n)*r,2,0xe8d8ff,5119610,1.5,2.2,.55,.42)}else if(s===10){let n=t*4.6+e*2.7,a=o.radius*(.28+.48*Math.abs(Math.sin(t*2.1)));G(o.x+Math.cos(n)*a,.35,o.z-Math.sin(n)*a,2,0xfff4b8,0xf2a82e,2.4,2.4,.52,.45);let s=o.x-r,c=o.z-i,l=Math.hypot(s,c);if(l>3&&l<=o.radius+3){let e=.18+t*1.8%.62,n=r+s*e,a=i+c*e;G(n,.65+e*1.6,a,2,0xfff6c2,0xffb830,1.8,1.4,.46,.38)}}}}let d=e.sunburst;if(d&&d.active){let e=Math.max(0,Math.min(1,d.progress)),n=e>=.99?1.25:e>=.66?1.08:e>=.33?.95:.8;di.visible=!0,di.position.set(r,1.25+e*.35,i),di.scale.setScalar((.35+e*.95)*n),ui.opacity=.45+e*.48,ui.color.setHex(e>=.95?0xfff094:0xffaa34),pi.visible=!0;let o=Math.max(8,d.range??22),s=a+(d.side===`port`?Math.PI/2:-Math.PI/2),c=Math.cos(s),l=-Math.sin(s);pi.position.set(r,.072,i),pi.rotation.set(-Math.PI/2,0,Math.atan2(-c,-l)),pi.scale.set(o,o,1),fi.uniforms.uTime.value=t,fi.uniforms.uColorKind.value=2,fi.uniforms.uShape.value=2,fi.uniforms.uProgress.value=e,fi.uniforms.uConeHalfAngle.value=(38-e*22)*(Math.PI/180),fi.uniforms.uIntensity.value=.55+e*.45}else di.visible=!1,pi.visible=!1;let f=e.ramProw;if(f&&f.active&&(f.charging||f.dashing)){let e=f.dashing?1:.35+Math.max(0,Math.min(1,f.chargeProgress))*.65;hi.visible=!0,hi.position.set(r+o*2.15,.42,i+s*2.15),hi.rotation.set(Math.PI/2,0,0),R.set(o,0,s).normalize(),V.setFromUnitVectors(B,R),hi.quaternion.copy(V),hi.scale.setScalar(.85+e*.45),mi.opacity=e*.82,mi.color.setHex(f.dashing?0xffe478:0xff7e24),_i.visible=f.dashing,f.dashing&&(_i.position.set(r-o*1.4,.075,i-s*1.4),_i.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),_i.scale.set(3.4,5.2,1),gi.uniforms.uTime.value=t,gi.uniforms.uIntensity.value=.88)}else hi.visible=!1,_i.visible=!1;if(bi>=0){if(bi+=n,bi>=Si)bi=-1,yi.visible=!1;else{let e=bi/Si,n=1-(1-e)*(1-e);yi.scale.setScalar(1.2+n*xi),vi.uniforms.uTime.value=t,vi.uniforms.uLife.value=Math.max(0,1-e)}}let p=e.harpoon;if(p&&p.active){let e=r+o*1.5,n=i+s*1.5,a=p.tipY??.72;I.set(e,.62,n),L.set(p.tipX,a,p.tipZ),R.subVectors(L,I);let c=R.length();c>.1?(R.divideScalar(c),V.setFromUnitVectors(B,R),wi.visible=!0,wi.position.copy(L),wi.quaternion.copy(V),Ei.visible=!0,Ei.position.addVectors(I,L).multiplyScalar(.5),Ei.quaternion.copy(V),Ei.scale.set(1,c,1),Ti.emissiveIntensity=p.yankReady?.85+.45*Math.sin(t*16):.22):(wi.visible=!1,Ei.visible=!1)}else wi.visible=!1,Ei.visible=!1;if(ki>=0){if(ki+=n,ki>=Ai)ki=-1,Oi.visible=!1;else{let e=ki/Ai;Oi.scale.setScalar(1.2+e*4.8),Di.uniforms.uTime.value=t,Di.uniforms.uLife.value=Math.max(0,1-e)}}let m=e.mortarAim;if(m&&m.active){Pi.visible=!0,Pi.position.set(m.targetX,.074,m.targetZ),Pi.rotation.set(-Math.PI/2,0,0);let e=Math.max(2,m.radius??5.5);Pi.scale.set(e,e,1),Ni.uniforms.uTime.value=t,Ni.uniforms.uColorKind.value=2,Ni.uniforms.uShape.value=0,Ni.uniforms.uProgress.value=Math.max(.15,Math.min(1,m.progress??.8)),Ni.uniforms.uIntensity.value=.88}else Pi.visible=!1;let h=0;for(let e=0;e<Mi.length;e++){let t=Mi[e];if(!t.active)continue;t.age+=n;let r=Math.min(1,t.age/t.duration),i=t.startX+(t.targetX-t.startX)*r,a=t.startZ+(t.targetZ-t.startZ)*r,o=.9*(1-r)+.25*r+Math.sin(r*Math.PI)*t.peakHeight;t.mesh.position.set(i,o,a),r>=1?(t.active=!1,t.mesh.visible=!1,G(t.targetX,.45,t.targetZ,10,0xff7426,0xffe464,5.2,5.6,1,.62),t.spawnBurnZone&&lo(t.targetX,t.targetZ,t.burnRadius,t.burnDurationSec)):h++}Li=h;let _=e.mortarBurnZones,v=0;for(let e=0;e<3;e++){let r=Fi[e];if(_&&e<_.length&&_[e].remainingSec>0){let n=_[e];r.mesh.visible=!0,r.mesh.position.set(n.x,.07,n.z),r.mesh.scale.set(n.radius,n.radius,1),r.mat.uniforms.uTime.value=t,r.mat.uniforms.uLife.value=Math.min(1,n.remainingSec/Math.max(.1,n.maxSec)*1.4),v++}else r.localActive?(r.remainingSec=Math.max(0,r.remainingSec-n),r.remainingSec<=0?(r.localActive=!1,r.mesh.visible=!1):(r.mesh.visible=!0,r.mesh.position.set(r.x,.07,r.z),r.mesh.scale.set(r.radius,r.radius,1),r.mat.uniforms.uTime.value=t,r.mat.uniforms.uLife.value=Math.min(1,r.remainingSec/r.maxSec*1.4),v++)):r.mesh.visible=!1}Ri=v;let y=e.lumenBeam;if(y&&y.active){let e=y.startX??r+o*.9,n=y.startZ??i+s*.9,a=y.endX-e,c=y.endZ-n,l=Math.max(.5,Math.hypot(a,c)),u=Math.max(0,Math.min(1,y.ramp));Bi.visible=!0,Bi.position.set((e+y.endX)*.5,.82,(n+y.endZ)*.5),Bi.rotation.set(-Math.PI/2,0,Math.atan2(-a,-c)),Bi.scale.set(.65+u*.72,l,1),zi.uniforms.uTime.value=t,zi.uniforms.uRamp.value=u,Hi.visible=!0,Hi.position.set(y.endX,.16,y.endZ);let d=.85+.15*Math.sin(t*22);Hi.scale.setScalar((1.35+u*1.45)*d),Vi.opacity=.65+u*.3,Vi.color.setHex(u>.65?0xffe478:6486271)}else Bi.visible=!1,Hi.visible=!1;let b=0;for(let r=0;r<Ui.length;r++){let i=Ui[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1;continue}e.reducedMotion||co(i,t+r*.43);let a=i.age/i.duration;i.mat.opacity=Math.max(0,(1-a*a)*.96),b++}if(Wi=b,qi>=0){if(qi+=n,qi>=Yi)qi=-1,Ki.visible=!1;else{let e=qi/Yi,n=1-(1-e)*(1-e);Ki.scale.setScalar(1.5+n*Ji),Gi.uniforms.uTime.value=t,Gi.uniforms.uLife.value=Math.max(0,1-e)}}if(Qi>=0){if(Qi+=n,Qi>=ea)Qi=-1,Zi.visible=!1;else{let e=Qi/ea,n=1-(1-e)**2.2;Zi.scale.setScalar(2.4+$i*1.92*n),Xi.uniforms.uTime.value=t,Xi.uniforms.uLife.value=Math.max(0,1-e*e)}}if(ra>=0){if(ra+=n,ra>=ia)ra=-1,na.visible=!1;else{let e=ra/ia,n=1-(1-e)*(1-e);na.scale.setScalar(1.4+n*4.4),ta.uniforms.uTime.value=t,ta.uniforms.uLife.value=Math.max(0,1-e)}}let x=e.wakeSnap;if(x&&x.active?(oa.visible=!0,oa.position.set(r-o*1.2,.072,i-s*1.2),oa.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),oa.scale.set(4.2,4.2,1),aa.uniforms.uTime.value=t,aa.uniforms.uProgress.value=Math.max(0,Math.min(1,x.progress)),aa.uniforms.uTurnSign.value=x.turnSign===-1?-1:1):oa.visible=!1,la>=0){if(la+=n,la>=ua)la=-1,ca.visible=!1;else{let e=la/ua,n=1-(1-e)*(1-e);ca.scale.setScalar(1.6+n*7.8),sa.uniforms.uTime.value=t,sa.uniforms.uLife.value=Math.max(0,1-e)}}let S=e.bountyBeacon;if(S&&S.active){Da(),fa.visible=!0;let n=e.reducedMotion?0:Math.sin(t*2.1)*.16;if(fa.position.set(S.x,0,S.z),ba.position.y=n,ba.rotation.x=e.reducedMotion?0:Math.sin(t*1.45)*.036,ba.rotation.z=e.reducedMotion?0:Math.cos(t*1.72)*.038,Ca){let n=S.readyToStart?.24:.14;Ca.rotation.z=Ta+(e.reducedMotion?0:Math.sin(t*2.9)*n)}if(wa&&(wa.rotation.y=Ea+(e.reducedMotion?0:Math.sin(t*4.4)*.2)),!Sa){pa.visible=!0,pa.position.y=n,ha.rotation.y=t*.55;let e=.72+.28*Math.sin(t*(S.readyToStart?7.5:3.6));_a.scale.setScalar(.92+e*.24)}let r=S.readyToStart?9.2:7.8;ya.scale.set(r,r,1),va.uniforms.uTime.value=t,va.uniforms.uReady.value=+!!S.readyToStart;for(let n=0;n<Fa.length;n++){let r=Fa[n];e.reducedMotion?(r.group.position.y=r.baseY,r.group.rotation.x=r.baseRotX,r.group.rotation.z=r.baseRotZ):(r.group.position.y=r.baseY+Math.sin(t*2.25+r.phase)*.09,r.group.rotation.x=r.baseRotX+Math.sin(t*1.65+r.phase)*.075,r.group.rotation.z=r.baseRotZ+Math.cos(t*1.9+r.phase)*.085)}let i=typeof S.patrolAngleRad==`number`&&Number.isFinite(S.patrolAngleRad);za.visible=i,i?(Ra.uniforms.uTime.value=t,Ra.uniforms.uPatrolAngle.value=S.patrolAngleRad,Ra.uniforms.uActive.value=1):Ra.uniforms.uActive.value=0}else fa.visible=!1;let C=e.regionArena,w=!!(C&&C.active),T=w?null:e.bountyArenaRing??(S&&S.active?{active:!0,x:S.x,z:S.z}:null);if(T&&T.active){Wa(),Ba.visible=!0,Ba.position.set(T.x,0,T.z);let n=S&&S.active?1:1.48;if(Ba.scale.set(n,1,n),!e.reducedMotion)for(let e=0;e<Va.length;e++){let n=Va[e];n.holder.position.y=n.baseY+Math.sin(t*1.35+n.phase)*.06}}else Ba.visible=!1;if(w&&C){Ja.visible=!0;let n=C.bounds,r=Math.max(10,n.maxX-n.minX),i=Math.max(10,n.maxZ-n.minZ),a=(n.minX+n.maxX)*.5,o=(n.minZ+n.maxZ)*.5;Ya.uniforms.uTime.value=t,Ya.uniforms.uColorAccent.value.setHex(n.accentHex),Ya.uniforms.uColorGlow.value.setHex(n.glowHex),Xa.uniforms.uTime.value=t,Xa.uniforms.uColorGlow.value.setHex(n.glowHex),Za.uniforms.uTime.value=t,Za.uniforms.uColorGlow.value.setHex(n.glowHex),$a.position.set(n.minX,2.7,o),$a.scale.set(i,5.4,1),eo.position.set(n.maxX,2.7,o),eo.scale.set(i,5.4,1),to.position.set(a,.34,n.minZ),to.scale.set(r,3.2,1),no.position.set(a,.34,n.maxZ),no.scale.set(r,3.2,1),ro.position.set(n.minX,.34,o),ro.scale.set(i,3.4,1),io.position.set(n.maxX,.34,o),io.scale.set(i,3.4,1),oo=ao.sync(n.region,C.elements,t,!!e.reducedMotion)}else Ja.visible=!1,ao.hideAll(),oo=0;let E=e.bossAttachments;if(E&&E.active){Ka.ensureLoaded(),Ga.visible=!0,Ga.position.set(E.x,E.yOffset??0,E.z),Ga.rotation.y=E.heading;let e=E.scale&&E.scale>0?E.scale:1;Ga.scale.setScalar(e);let t=Ka.sync(E.bossId,E.destroyedParts,E.hitFlash);for(let e=0;e<t.length;e++)wo(E.x,E.z,t[e])}else Ga.visible=!1;ye.uniforms.uTime.value=t,J.uniforms.uTime.value=t;let ee=e.bossCannonballs,te=ee?Math.min(16,ee.length):0;Se=te;for(let e=0;e<16;e++){let n=X[e];if(e>=te||!ee){n.group.visible=!1;continue}let r=ee[e];n.group.visible=!0;let i=Math.max(.88,(r.radius??1.25)*1.02);n.group.position.set(r.x,.92,r.z),n.group.scale.setScalar(i);let a=r.vx??0,o=r.vz??0;a*a+o*o>.01&&(R.set(a,0,o).normalize(),V.setFromUnitVectors(B,R),n.group.quaternion.copy(V));let s=.9+.22*Math.sin(t*28+e*1.7);n.moltenCap.scale.setScalar(.92+.14*Math.sin(t*22+e)),n.trailOuter.scale.set(1,s,1),n.trailInner.scale.set(1,.88+.24*Math.cos(t*32+e),1);let c=Math.sin(t*14+e*2.1);n.smokeA.position.set(.16*c,-1.95,.1*Math.cos(t*12+e)),n.smokeA.scale.setScalar(.82+.18*c),n.smokeB.position.set(-.18*c,-2.55,-.12*Math.sin(t*11+e)),n.smokeB.scale.setScalar(.98-.16*c),n.smokeC.position.set(.14*Math.cos(t*10+e),-3.12,.1*c),n.smokeC.scale.setScalar(.72+.14*Math.cos(t*13+e))}let D=Number.isFinite(e.dt)&&e.dt>0?Math.min(.08,e.dt):0,ne=0;for(let e=0;e<9;e++){let n=De[e];if(!n.active)continue;n.age+=D;let r=Math.min(1,n.age/n.duration),i=Math.max(0,r-.08),a=n.startX+(n.targetX-n.startX)*r,o=n.startZ+(n.targetZ-n.startZ)*r,s=.98*(1-r)+1.25*r+Math.sin(r*Math.PI)*n.peakY,c=n.startX+(n.targetX-n.startX)*i,l=n.startZ+(n.targetZ-n.startZ)*i,u=.98*(1-i)+1.25*i+Math.sin(i*Math.PI)*n.peakY;n.group.position.set(a,s,o);let d=a-c,f=s-u,p=o-l;d*d+f*f+p*p>1e-5&&(R.set(d,f,p).normalize(),V.setFromUnitVectors(B,R),n.group.quaternion.copy(V)),n.trailOuter.scale.set(1,.88+.22*Math.sin(t*28+e*1.4),1),n.trailInner.scale.set(1,.86+.24*Math.cos(t*32+e),1);let m=Math.sin(t*14+e*1.9);n.smokeA.position.set(.12*m,-1.65,.08*Math.cos(t*12+e)),n.smokeB.position.set(-.14*m,-2.18,-.08*Math.sin(t*11+e)),r>=1?(n.active=!1,n.group.visible=!1,G(n.targetX,1.3,n.targetZ,n.isCrit?10:6,n.isCrit?0xffe46b:0xff9f38,0xffffff,n.isCrit?5.6:4,n.isCrit?5:3.5,n.isCrit?.98:.72,.46)):ne+=1}ke=ne;let O=e.bossKegs,k=0;for(let n=0;n<6;n++){let r=Re[n],i=O&&n<O.length?O[n]:null;if(!i||!i.active){r.kegGroup.visible=!1,r.shadowMesh.visible=!1,r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.blastRingMesh.visible=!1;continue}k+=1;let a=Math.max(.05,i.flightDurationSec??.9),o=i.flightElapsedSec??a;if(i.thrown&&o<a){let e=Math.max(0,Math.min(1,o/a)),s=i.startX??i.x,c=i.startZ??i.z,l=i.targetX??i.x,u=i.targetZ??i.z,d=i.peakHeight??8.5,f=s+(l-s)*e,p=c+(u-c)*e,m=1.2*(1-e)+.45*e+Math.sin(e*Math.PI)*d;r.kegGroup.visible=!0,r.kegGroup.position.set(f,m,p),r.kegGroup.rotation.set(t*5.2+n,t*3.4,0),r.sparkCluster.scale.setScalar(.85+.25*Math.sin(t*28+n)),r.sparkCluster.rotation.y=t*8+n,r.shadowMesh.visible=!0,r.shadowMesh.position.set(f,.045,p),r.shadowMesh.scale.setScalar(Math.max(.55,1.35-m/Math.max(1,d)*.72));let h=r.arcPositions;for(let e=0;e<10;e++){let t=e/10,n=Math.min(1,(e+.56)/10),r=e*6;h[r+0]=s+(l-s)*t,h[r+1]=1.2*(1-t)+.35*t+Math.sin(t*Math.PI)*d,h[r+2]=c+(u-c)*t,h[r+3]=s+(l-s)*n,h[r+4]=1.2*(1-n)+.35*n+Math.sin(n*Math.PI)*d,h[r+5]=c+(u-c)*n}r.arcGeom.getAttribute(`position`).needsUpdate=!0,r.arcLine.visible=!0,r.targetRingMesh.visible=!0,r.targetRingMesh.position.set(l,.066,u),r.targetRingMesh.scale.setScalar(Math.max(1.05,3*(1-e*.54))),r.targetRingMat.opacity=.55+e*.35,r.blastRingMesh.visible=!1}else{r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.shadowMesh.visible=!1;let a=e.reducedMotion?0:Math.sin(t*3.8+n*1.4)*.16;r.kegGroup.visible=!0,r.kegGroup.position.set(i.x,.44+a,i.z),r.kegGroup.rotation.set(Math.sin(t*2.4+n)*.12,t*.45+n,Math.cos(t*2.1+n)*.1);let o=Math.max(.1,i.fuseDurationSec??3.2),s=i.fuseRemainingSec??o,c=i.thrown?Math.max(.06,Math.min(1,1-s/o)):.35,l=.78+.36*Math.abs(Math.sin(t*(c>.72?36:18)+n))+c*.42;r.sparkCluster.scale.setScalar(l),r.sparkCluster.rotation.y=t*10.5+n,r.sparkMat.color.setHex(c>.8?0xfff8d0:0xffd040);let u=Math.max(2.8,i.blastRadius??6.2);r.blastRingMesh.visible=!0,r.blastRingMesh.position.set(i.x,.064,i.z),r.blastRingMesh.scale.set(u,u,1),r.blastRingMat.uniforms.uTime.value=t,r.blastRingMat.uniforms.uProgress.value=c,r.blastRingMat.uniforms.uIntensity.value=i.thrown?.96:.74}}ze=k;let A=e.bossHarpoon;if(A&&A.active&&A.phase===`reeling`){I.set(A.bossX,1.45,A.bossZ),L.set(A.targetX,.78,A.targetZ),R.subVectors(L,I);let e=R.length();if(e>.2){R.divideScalar(e),V.setFromUnitVectors(B,R),Ve.visible=!0,Ve.position.addVectors(I,L).multiplyScalar(.5),Ve.quaternion.copy(V),Ve.scale.set(1.95,e,1.95),Be.emissiveIntensity=.58+.42*Math.sin(t*20),Je.visible=!0,Je.position.copy(L),Je.quaternion.copy(V),Je.scale.setScalar(1.15);let n=A.bossX-A.targetX,r=A.bossZ-A.targetZ,i=Math.hypot(n,r);if(i>2.2){let e=Math.max(4,Math.min(26,i-2.6)),a=n/i,o=r/i;tt.visible=!0,tt.position.set(A.targetX+a*(e*.5+1.2),.07,A.targetZ+o*(e*.5+1.2)),tt.rotation.set(-Math.PI/2,0,Math.atan2(-a,-o)),tt.scale.set(2.2,e*.5,1),et.uniforms.uTime.value=t,et.uniforms.uProgress.value=.5,et.uniforms.uIntensity.value=.96}else tt.visible=!1;rt.visible=!0,rt.position.set(A.targetX,.078,A.targetZ);let a=4.2+.35*Math.sin(t*10);rt.scale.set(a,a,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!1}else if(e.matriarchSnare?.active){Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!0,rt.position.set(e.matriarchSnare.x,.082,e.matriarchSnare.z);let n=5.35+.36*Math.sin(t*6.5);rt.scale.set(n,n,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!1;let j=e.matriarchPearlFlare;if(j&&j.active){it.visible=!0;let e=Math.max(0,Math.min(1,j.progress)),n=e>.72?.2*Math.sin(t*24):.1*Math.sin(t*11),r=.78+e*.86+n;it.position.set(j.x,j.y??3.65,j.z),it.rotation.y=Math.sin(t*(.8+e*1.8))*.35,it.scale.setScalar(r),at.uniforms.uTime.value=t,at.uniforms.uIntensity.value=.85+e*.55}else it.visible=!1;if(pt>=0){if(pt+=n,pt>=mt)pt=-1,ft.visible=!1;else{let e=pt/mt,n=1-(1-e)*(1-e);ft.scale.setScalar(1.4+n*6.2),dt.uniforms.uTime.value=t,dt.uniforms.uLife.value=Math.max(0,1-e)}}St.uniforms.uTime.value=t;let M=0;if(c)for(let e=0;e<l&&M<6;e++){let n=c[e];if(!(n.styleKind===`mortar_zone`||n.color===`deep_violet`&&n.shape===`ring`&&n.styleKind!==`tidal_crush_crater`))continue;let r=Math.max(0,Math.min(1,n.progress)),i=wt[M++];if(r<.08){i.group.visible=!1;continue}let a=(r-.08)/.92,o=Math.max(.55,19.5*(1-a*a)),s=(1-a)*2.4*Math.cos(e*2.1),l=(1-a)*2.4*Math.sin(e*2.1);i.group.visible=!0,i.group.position.set(n.x+s,o,n.z+l),i.group.rotation.set(.14*(1-a),t*2.4+e,-.14*(1-a)),i.group.scale.setScalar(1.08),i.flame.scale.set(1,.88+.28*Math.sin(t*28+e),1),i.smokeA.scale.setScalar(.82+.16*Math.sin(t*16+e)),i.smokeB.scale.setScalar(.98+.18*Math.cos(t*14+e))}for(let e=M;e<6;e++)wt[e].group.visible=!1;let N=e.detachedHeadTrail;if(N&&N.length>=2){let e=Math.min(12,N.length),n=N.length-e,r=Tt;for(let t=0;t<12;t++){let i=t<e?n+t:N.length-1,a=N[i],o=N[Math.max(0,i-1)],s=N[Math.min(N.length-1,i+1)],c=s.x-o.x,l=s.z-o.z,u=Math.hypot(c,l);u>.001?(c/=u,l/=u):(c=1,l=0);let d=-l,f=c,p=t/11,m=.42+p*1.15,h=.68+Math.sin(p*Math.PI)*.22,g=t*6;r[g+0]=a.x+d*m,r[g+1]=h,r[g+2]=a.z+f*m,r[g+3]=a.x-d*m,r[g+4]=h,r[g+5]=a.z-f*m}Ot.getAttribute(`position`).needsUpdate=!0,kt.uniforms.uTime.value=t,kt.uniforms.uIntensity.value=.96,At.visible=!0}else At.visible=!1;if(Lt>=0){if(Lt+=n,Lt>=Rt)Lt=-1,It.visible=!1;else{let e=Lt/Rt,n=1-(1-e)*(1-e);It.scale.setScalar(1.4+n*3.8),Ft.uniforms.uTime.value=t,Ft.uniforms.uLife.value=Math.max(0,1-e)}}let P=e.boatBoost;if(Bt>0&&(Bt=Math.max(0,Bt-n)),P&&P.active||Bt>0){let e=P&&P.active?Math.max(0,Math.min(1,P.progress)):0,a=Vt>0?Math.max(0,Math.min(1,Bt/Vt)):0,c=Math.max(e,a),l=c>.25?.98:c/.25,u=P&&P.active?P.invulnerable?1:.88:Math.max(0,(a-.3)/.7)*.92,d=P?.perfect||Ut?1:0;if(Mt.visible=!0,Mt.position.set(r-o*3.8,.34,i-s*3.8),Mt.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),Mt.scale.set(3.4,5.8,1),jt.uniforms.uTime.value=t,jt.uniforms.uIntensity.value=l,jt.uniforms.uPerfect.value=d,Pt.visible=u>.02,Pt.visible&&(Pt.position.set(r+o*.35,.36,i+s*.35),Pt.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),Pt.scale.set(3.4,4.4,1),Nt.uniforms.uTime.value=t,Nt.uniforms.uIntensity.value=u,Nt.uniforms.uPerfect.value=d),n>0&&c>.22&&(zt+=n,zt>=.045)){zt=0;let e=-s,t=o,n=r-o*2.2,a=i-s*2.2,c=d>.5?0xffe066:5699327;G(n+e*1.15,.28,a+t*1.15,2,c,0xffffff,3.6,3.2,.72,.42),G(n-e*1.15,.28,a-t*1.15,2,c,0xffffff,3.6,3.2,.72,.42)}}else Mt.visible=!1,Pt.visible=!1,Ut=!1,zt=0;e.vaneHomingPreviews!==void 0&&Ao(e.vaneHomingPreviews,t,e.reducedMotion),e.vaneHomingBalls!==void 0&&jo(e.vaneHomingBalls,t,e.reducedMotion),e.vaneDragonfire!==void 0&&Mo(e.vaneDragonfire,t,n,e.reducedMotion),e.vaneFogSplit===void 0?Qr>0&&Po(null,t,n,e.reducedMotion):Po(e.vaneFogSplit,t,n,e.reducedMotion),e.vaneSpookyChannel!==void 0&&Fo(e.vaneSpookyChannel,t,n,e.reducedMotion),qa.update(e.voltaicVisualState??null,e.voltaicAnchors??null,n,t,e.reducedMotion);let F=e.playerSink;if(pr=0,F&&F.active){let r=Math.max(0,Math.min(1,F.progress)),i=F.heading??e.boatHeading??0,a=F.listSign??1,o=Math.cos(i),s=Math.sin(i),c=s,l=o,u=Math.max(3.8,F.hullLength*.96)*(.86+r*.66),d=Math.min(1,r*8),f=r>.88?Math.max(.35,1-(r-.88)/.18):1;Gt.visible=!0,Gt.position.set(F.x,.35,F.z),Gt.scale.set(u,u,1),Wt.uniforms.uTime.value=e.reducedMotion?.5:t,Wt.uniforms.uProgress.value=r,Wt.uniforms.uAlpha.value=d*f;let p=F.submergedShadowAlpha??0;qt.visible=p>.02,qt.visible&&(qt.position.set(F.x,.335,F.z),qt.rotation.set(-Math.PI/2,0,i),qt.scale.set(Math.max(3.4,F.hullLength*.82),Math.max(3.4,F.hullLength*.82),1),Kt.uniforms.uAlpha.value=p);let m=F.geyserIntensity??0;Jt.visible=m>.03;let h=Math.max(1.25,F.hullLength*.28);if(Jt.visible){Jt.position.set(F.x-c*a*h,.18,F.z-l*a*h);let e=.72+m*.52,t=.32+m*.96;Jt.scale.set(e,t,e),$t.opacity=Math.min(.84,m*.88),en.opacity=Math.min(.9,m*.94)}let g=r<.14?Math.sin(Math.min(1,r/.14)*Math.PI):0;if(cn.visible=g>.04,cn.visible){cn.position.set(F.x-c*a*(h*.65),.95,F.z-l*a*(h*.65));let e=.55+g*.95;cn.scale.setScalar(e),cn.rotation.y=i+r*4.5,rn.opacity=Math.min(.92,g*.95)}let _=r<.76;for(let e=0;e<fn.length;e++){let t=fn[e];if(!_){t.mesh.visible=!1;continue}let n=((r*2.6+t.phase)%1+1)%1,i=1-Math.max(0,(r-.58)/.18),a=Math.sin(n*Math.PI)*.72*i;if(t.mesh.visible=a>.03,t.mesh.visible){let e=1.15+n*2.85+Math.max(0,r-.25)*.8,i=.42+n*1.05;t.mesh.position.set(F.x-o*(.25+n*.95)+t.driftX*n,e,F.z+s*(.25+n*.95)+t.driftZ*n),t.mesh.scale.setScalar(i),t.mat.opacity=a}}let v=r>=.16;if(Un.visible=v,v){let n=Math.min(1,(r-.16)/.18),u=Math.max(0,r-.34)*1.45,d=.75+(1.75+F.hullLength*.16)*(n*(2-n))+u,f=n<1?.95*(1-n)+.16*n+Math.sin(n*Math.PI)*1.15:.18+(e.reducedMotion?0:Math.sin(t*2.8+.7)*.08);Un.position.set(F.x-c*a*d-o*.7,f,F.z-l*a*d+s*.7),Un.rotation.set(n<1?n*2.6:e.reducedMotion?.12:Math.sin(t*2.2)*.18,i+.5+(e.reducedMotion?0:t*.18),n<1?n*1.9:e.reducedMotion?.08:Math.cos(t*2)*.16)}let y=r>=.2;if(Xn.visible=y,y){let n=Math.min(1,(r-.2)/.18),u=Math.max(0,r-.38)*1.35,d=.8+(1.65+F.hullLength*.14)*(n*(2-n))+u,f=n<1?.9*(1-n)+.18*n+Math.sin(n*Math.PI)*.95:.18+(e.reducedMotion?0:Math.sin(t*3.1+2.1)*.07);Xn.position.set(F.x+o*(1.2+u*.55)+c*a*(d*.55),f,F.z-s*(1.2+u*.55)+l*a*(d*.55)),Xn.rotation.set(Math.PI*.5+(e.reducedMotion?0:Math.sin(t*2.5+1.1)*.18),i-.4+(e.reducedMotion?0:t*.22),n<1?n*3.2:e.reducedMotion?0:Math.cos(t*2.3)*.15)}let b=r>=.24,x=Math.max(0,r-.24)*3.4;for(let n=0;n<rr.length;n++){let r=rr[n];if(r.mesh.visible=b,b){let i=1.15+x*(.72+n%2*.35),a=e.reducedMotion?0:Math.sin(t*3.2+r.phase)*.08;r.mesh.position.set(F.x+r.dirX*i,.22+a,F.z+r.dirZ*i),r.mesh.rotation.set(e.reducedMotion?.06:Math.sin(t*2.6+r.phase)*.16,r.yaw0+(e.reducedMotion?0:t*.24*(n%2==0?1:-1)),e.reducedMotion?.04:Math.cos(t*2.3+r.phase)*.12)}}let S=F.anglerPhase===`floating`,C=F.anglerX??F.x,w=F.anglerZ??F.z,T=F.lifeRingSplashProgress??0;if(S){if(fr||(fr=!0,e.reducedMotion||G(C,.38,w,10,0xf6feff,6483199,4.6,4.2,.72,.34)),ar.visible=!0,ar.position.set(C,.36,w),ar.scale.set(2.45,2.45,1),ir.uniforms.uProgress.value=T>0?T:1,ir.uniforms.uTime.value=e.reducedMotion?.3:t,ir.uniforms.uAlpha.value=.92,or.visible=T>.01&&T<.92,or.visible){let e=Math.sin(T*Math.PI);or.position.set(C,.18,w),or.scale.set(.75+T*.75,.35+e*1.15,.75+T*.75)}}else fr=!1,ar.visible=!1,or.visible=!1;let E=.42;for(let n=0;n<lr.length;n++){let i=lr[n];if(r<E){i.mesh.visible=!1;continue}let a=(((r-E)*2.4+i.phase)%1+1)%1,o=Math.sin(a*Math.PI)*.95;if(i.mesh.visible=o>.05,i.mesh.visible){pr+=1;let r=e.reducedMotion?0:Math.sin(t*4.2+n*1.7)*.24,s=e.reducedMotion?0:Math.cos(t*3.8+n*1.3)*.24,c=i.spread*(.55+a*.85);i.mesh.position.set(F.x+Math.cos(i.ang)*c+r,.35+a*2.35,F.z+Math.sin(i.ang)*c+s);let l=i.radius*(.62+Math.sin(a*Math.PI)*.68);i.mesh.scale.setScalar(l),i.mat.uniforms.uAlpha.value=o}}if(!e.reducedMotion&&n>0&&(r<.62&&(ur+=n,ur>=.14&&(ur=0,G(F.x,1.15,F.z,2,4937059,0xd8e8f4,2.2,3.8,1.15,.95))),r>=.14&&r<=.96&&(dr+=n,dr>=(r>=.68?.18:.1)))){dr=0;let e=.75+r*1.1;G(F.x+Math.sin(t*7.3)*e,.36,F.z+Math.cos(t*6.1)*e,r>=.68?2:3,0xf8ffff,7794431,2.2,3.2,.62,r>=.68?.38:.56)}}else{Gt.visible=!1,qt.visible=!1,Jt.visible=!1,cn.visible=!1,Un.visible=!1,Xn.visible=!1,ar.visible=!1,or.visible=!1;for(let e=0;e<fn.length;e++)fn[e].mesh.visible=!1;for(let e=0;e<rr.length;e++)rr[e].mesh.visible=!1;for(let e=0;e<lr.length;e++)lr[e].mesh.visible=!1;ur=0,dr=0,fr=!1}K(n)}function Lo(){return{mounted:p,activeTelegraphs:q,activeMortarShells:Li,activeMortarBurnZones:Ri,activeChainArcs:Wi,activeBossCannonballs:Se,activePlayerCannonballs:ke,activeBossThrownKegs:ze,bossHarpoonRopeVisible:Ve.visible,matriarchSnareAuraVisible:rt.visible&&!Ve.visible,matriarchPearlFlareVisible:it.visible,activeVaneHomingPreviews:gr,activeVaneHomingBalls:Er,activeVaneDragonfireZones:Hr,vaneDragonfireWindupVisible:Dr.visible,vaneDragonfireBeamVisible:Nr.visible,vaneFogSplitVisible:Wr.visible,activeVaneCloneBursts:Qr,vaneSpookyChannelVisible:$r.visible||ii.visible,voltaicVfx:qa.getStats(),boatBoostVisible:Mt.visible,lumenBeamVisible:Bi.visible,harpoonRopeVisible:Ei.visible,ramProwWaveVisible:_i.visible,wakeSnapWaveVisible:oa.visible,bountyBeaconVisible:fa.visible,bountyArenaRingVisible:Ba.visible,regionArenaBarrierVisible:Ja.visible,activeRegionArenaElements:oo,regionArenaGlbsLoadedCount:ao.getLoadedAssetKeys().length,regionArenaLoadedAssetKeys:[...ao.getLoadedAssetKeys()],bountyArenaBuoyGlbLoaded:Sa,bountyArenaWrecksGlbLoaded:Ua,bossAttachmentsVisible:Ga.visible,bossAttachmentsGlbLoaded:Ka.isGlbLoaded(),hitStopRemainingSec:Number(da.toFixed(4)),activeParticleCount:ue,playerSinkFoamVisible:Gt.visible,playerSinkAnglerSplashVisible:ar.visible,playerSinkGlossyBubblesActive:pr,playerSinkPropsVisible:Un.visible&&Xn.visible}}function Ro(){g=!0,Ka.dispose(),qa.dispose(),ae(u,!0),y.dispose(),C.dispose(),T.dispose(),E.dispose(),te.dispose(),O.dispose(),M.dispose(),tr.dispose(),nr.dispose(),Kt.dispose(),Yt.dispose(),$t.dispose(),en.dispose(),rn.dispose(),dn.dispose();for(let e=0;e<fn.length;e++)fn[e].mat.dispose();pn.dispose(),En.dispose(),Hn.dispose(),Wn.dispose(),Gn.dispose(),Kn.dispose(),Zn.dispose(),Qn.dispose(),ir.dispose(),sr.dispose(),cr.dispose();for(let e=0;e<lr.length;e++)lr[e].mat.dispose();N.dispose(),P.dispose(),F.dispose(),re.dispose(),ie.dispose(),me.dispose(),ge.dispose(),ve.dispose(),be.dispose(),xe.dispose(),Ce.dispose(),we.dispose(),Te.dispose(),Z.dispose(),Ee.dispose(),va.dispose(),Ra.dispose(),ja.dispose(),Ma.dispose(),Na.dispose(),Pa.dispose(),ka.dispose(),Aa.dispose(),je.dispose(),Ne.dispose(),Fe.dispose(),Ie.dispose(),We.dispose(),Ge.dispose(),Ke.dispose(),qe.dispose(),ht.dispose(),gt.dispose(),_t.dispose(),vt.dispose(),yt.dispose(),Ot.dispose(),_r.dispose(),yr.dispose(),xr.dispose(),Fr.dispose(),Lr.dispose(),zr.dispose(),Br.dispose(),Yr.dispose(),Qa.dispose(),Ya.dispose(),Xa.dispose(),Za.dispose(),ao.dispose(),p=!1}return{root:u,update:Io,updateAdmiralVaneHomingPreviews:Ao,updateAdmiralVaneHomingSalvo:jo,updateAdmiralVaneDragonfire:Mo,updateAdmiralVaneFogSplitAndBursts:Po,triggerAdmiralVaneCloneBurst:No,updateAdmiralVaneSpookyChannel:Fo,consumeHitStopDt:uo,triggerBroadsideBurst:fo,triggerRamProwImpact:po,triggerHarpoonYank:mo,launchMortarShell:ho,triggerChainLightning:go,triggerEmpShockwave:_o,triggerPearlSiphonBlast:vo,triggerPlayerHullImpact:yo,triggerWakeSnap:xo,triggerPerfectWake:So,triggerBreakHitStop:Co,triggerPartBreakBurst:wo,triggerSequentialBroadsideMuzzle:To,triggerWaterGeyser:Eo,triggerHarpoonSnapBurst:Do,triggerBoatBoost:Oo,triggerDodgeEvadeBurst:ko,triggerPlayerBoatSinkBurst:bo,getStats:Lo,dispose:Ro}}var Un={captain_barnacle:new URL(new URL(`boss_captain_barnacle-BvDyl7aN.glb`,import.meta.url).href,``+import.meta.url).href,coral_matriarch:new URL(new URL(`boss_coral_matriarch-CBeLQVVQ.glb`,import.meta.url).href,``+import.meta.url).href,admiral_vane:new URL(new URL(`boss_admiral_vane-DWbVXjZJ.glb`,import.meta.url).href,``+import.meta.url).href,voltaic_leviathan:new URL(new URL(`boss_voltaic_leviathan-CVg0R7KX.glb`,import.meta.url).href,``+import.meta.url).href,dread_empress_morgana:new URL(new URL(`boss_dread_empress_morgana-CDcGOZOk.glb`,import.meta.url).href,``+import.meta.url).href,charybdis_prime:new URL(new URL(`boss_charybdis_prime-OtrIhWTm.glb`,import.meta.url).href,``+import.meta.url).href},Wn={captain_barnacle:{isShip:!0,scale:1.12,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},coral_matriarch:{isShip:!1,scale:1.18,headingOffsetRad:Math.PI/2,idleClip:`Idle_Bob`,defeatClip:`Defeat_Submerge`,channelClip:`Channel_PearlSiphon`},admiral_vane:{isShip:!0,scale:1.1,headingOffsetRad:0,idleClip:`Idle_Sail`,broadsideClip:`Broadside_Salvo`,dragonfireClip:`Dragonfire_Breath`,fogLeapClip:`Fog_Leap`,channelClip:`Channel_Soulfire`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Sink`},voltaic_leviathan:{isShip:!1,scale:1.08,headingOffsetRad:Math.PI/2,idleClip:`Idle_Swim`,arcBreathClip:`Attack_ArcBreath`,stormSurgeClip:`Attack_StormSurge`,tempestCoilsClip:`Attack_TempestCoils`,channelClip:`Channel_MaelstromNova`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Dive`},dread_empress_morgana:{isShip:!0,scale:1.08,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},charybdis_prime:{isShip:!1,scale:1.16,headingOffsetRad:Math.PI/2,idleClip:`Swim_Stalk`,defeatClip:`Defeat_Dive`,channelClip:`Core_Channel`}},Gn=.28,Kn=2.08,qn=13.8,Jn=.75,Yn=2,Xn={whip:new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,grab:new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href},Zn=L(e=>{let n=Xn[e];if(!n)return Promise.resolve(null);let r=re({priority:`normal`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;z(r),r.traverse(e=>{if(!(e instanceof k))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>Gn&&(r.metalness=Gn,r.roughness=Math.max(.42,r.roughness))}}),F(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})}),Qn=L(e=>{let n=Un[e];if(!n)return Promise.resolve(null);let r=re({priority:`high`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;z(r),r.traverse(e=>{if(!(e instanceof k))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>Gn&&(r.metalness=Gn,r.roughness=Math.max(.42,r.roughness))}}),F(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})});function $n(e){return e.trim().toLowerCase().replace(/^(attach|weakpoint)_/,``).replace(/_\d+$/,``).replace(/[^a-z0-9]/g,``)}function er(e,n){let r=le(n.scene);z(r);let i=[],a=new Map,o=null,s=null,c=null,l=null,u=null,d=null,f=null,p=null,m=0;r.traverse(e=>{if(e.type===`Bone`){m+=1,e.name===`Bone_PearlEye`?o=e:e.name===`Bone_JawMouth`?s=e:e.name===`Bone_LanternMast`?c=e:e.name===`Bone_SternLantern`?l=e:e.name===`Head`?u=e:e.name===`Jaw_Lower`?d=e:e.name===`Dorsal_Crest`?f=e:e.name===`Tail_Fluke`&&(p=e);return}if(e instanceof g&&(e.frustumCulled=!1),e.name&&e.name.toLowerCase().startsWith(`weakpoint_`)&&!(e.parent?.name&&e.parent.name.toLowerCase().startsWith(`weakpoint_`)&&e.parent.type!==`Bone`)){let t=$n(e.name),n=a.get(t);n?n.push(e):a.set(t,[e])}if(!(e instanceof k))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone(),n=t.name.toLowerCase();return t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity,__isPearlEye:n.includes(`pearl_eye`),__isEmeraldGlow:n.includes(`emerald_glow`),__isVoltaicFin:n.includes(`voltaic_fin_`)||n.includes(`voltaic_storm_horns`),__isVoltaicBodyGlow:n.includes(`voltaic_body_scales`)||n.includes(`voltaic_head_armor`)},i.push(t),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let h=new C(r),_=new Map,v=new Map,y=[];for(let e=0;e<n.animations.length;e++){let t=n.animations[e];_.set(t.name,h.clipAction(t)),v.set(t.name,Math.max(.05,t.duration)),y.push(t.name)}return{bossId:e,root:r,mixer:h,actions:_,clipDurations:v,clipNames:y,materials:i,weakpointNodes:a,pearlEyeBone:o,jawMouthBone:s,lanternMastBone:c,sternLanternBone:l,voltaicHeadBone:u,voltaicJawBone:d,voltaicDorsalCrestBone:f,voltaicTailFlukeBone:p,boneCount:m,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function $(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(r.timeScale&&r.timeScale>0?r.timeScale:1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(O,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(M,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function tr(e,t=.05){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function nr(n={}){let r=new i;r.name=`bounty-bosses-3d-root`,r.visible=!1;let a=new i;a.name=`bounty-boss-rig-holder`,r.add(a);let o=new i;o.name=`matriarch-outer-tentacle-holder`,o.visible=!1,r.add(o);let c=new i;c.name=`matriarch-snare-grab-holder`,c.visible=!1,r.add(c);let l=!1,u=null,d=null,p=1.4,h=null,g=!1,b=0,x=0,S={x:0,z:0};function C(e){let t=new _(2067080),n=new _(0xd86c72);for(let r=0;r<e.materials.length;r++){let i=e.materials[r],a=i.name.toLowerCase();a.includes(`sucker`)||a.includes(`coral`)||a.includes(`tip`)?i.color.lerp(n,.38):i.color.lerp(t,.36),i.metalness>Gn&&(i.metalness=Gn),i.roughness=Math.max(.42,i.roughness)}}function w(){H||l||(l=!0,Zn.load(`whip`).then(e=>{if(!e||H)return;let t=er(`coral_matriarch`,e);C(t),o.add(t.root),u=t;let n=t.actions.get(`Whip_Attack`)??t.actions.values().next().value??null;n&&(n.enabled=!0,n.setLoop(O,1),n.clampWhenFinished=!0,n.play(),d=n,p=t.clipDurations.get(`Whip_Attack`)??Math.max(.4,n.getClip().duration)),I(o,!0)}),Zn.load(`grab`).then(e=>{if(!e||H)return;let t=er(`coral_matriarch`,e);C(t),c.add(t.root),h=t,I(c,!0)}))}let T=new i;T.name=`barnacle-detached-ironjaw-head`,T.visible=!1,r.add(T);let E=new i;E.name=`barnacle-detached-ironjaw-pivot`,T.add(E);let ee=new A(.68,3,12,1,!0),te=new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new _(0xfff5c0)},uColorMid:{value:new _(0xff7d1e)},uColorEdge:{value:new _(0xd8320c)}},vertexShader:`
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
    `}),D=new k(ee,te);D.name=`detached-ironjaw-thruster`,D.rotation.z=Math.PI/2,D.position.set(-2.05,.05,0),T.add(D);let ne=new A(.36,1.95,10,1,!0),M=new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new _(0xffffff)},uColorMid:{value:new _(0xffe066)},uColorEdge:{value:new _(0xff6a18)}},vertexShader:te.vertexShader,fragmentShader:te.fragmentShader}),N=new k(ne,M);N.name=`detached-ironjaw-thruster-core`,N.rotation.z=Math.PI/2,N.position.set(-1.55,.05,0),T.add(N);let P=new e(.11,6,5),F=new f({color:0xffd858,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),re=Array.from({length:4},(e,t)=>{let n=new k(P,F);return n.name=`detached-ironjaw-spark-${t}`,T.add(n),n}),ie=new v(.46,.09,8,18),L=new f({color:0xffd65c,transparent:!0,opacity:.72,blending:2,depthWrite:!1}),R=new k(ie,L);R.name=`detached-ironjaw-thruster-ring`,R.rotation.y=Math.PI/2,R.position.set(-.78,.05,0),T.add(R);let z=!1;function B(e){if(z)return;let n=null;if(e.scene.traverse(e=>{n||e.name&&e.name.toLowerCase().startsWith(`weakpoint_coralram`)&&e.type!==`Bone`&&(n=e)}),!n)return;e.scene.updateMatrixWorld(!0);let r=n,a=new i;if(r.traverse(e=>{if(!(e instanceof k))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.emissive.setHex(0xff5a1f),t.emissiveIntensity=.24,t}return e}),r=new k(e.geometry,Array.isArray(e.material)?n:n[0]);r.name=`detached-${e.name}`,r.castShadow=!1,r.receiveShadow=!1,r.matrixAutoUpdate=!0,e.updateWorldMatrix(!0,!1),r.position.setFromMatrixPosition(e.matrixWorld),r.quaternion.setFromRotationMatrix(e.matrixWorld),r.scale.setFromMatrixScale(e.matrixWorld),a.add(r)}),a.children.length===0)return;let o=new y().setFromObject(a),s=new j;o.getCenter(s),a.position.sub(s),E.add(a),z=!0,I(T,!0)}let V=!1,H=!1,oe=new Set,se=new Map,U=null,ce=new m(4.8,8.6);function le(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
      `})}let W=Array.from({length:Yn},(e,t)=>{let n=new i;n.name=`admiral-vane-clone-${t}`,n.visible=!1;let a=le(),o=new k(ce,a);return o.name=`admiral-vane-clone-wake-${t}`,o.rotation.set(-Math.PI/2,0,-Math.PI/2),o.position.set(-5.4,.064,0),o.renderOrder=3,o.castShadow=!1,o.receiveShadow=!1,n.add(o),r.add(n),{holder:n,wakeMesh:o,wakeMat:a,rig:null,lastAnimState:`idle`}}),de=0,fe=!1,G=0;function K(){de=0;for(let e=0;e<W.length;e++)W[e].holder.visible=!1}function pe(e){if(e.rig)return e.rig;if(!U||H)return null;let t=er(`admiral_vane`,U);return t.root.visible=!0,e.holder.add(t.root),e.rig=t,$(t,Wn.admiral_vane.idleClip,0,{loop:`repeat`,forceRestart:!0}),I(e.holder,!0),t}let q=null,me=null,he=0,ge=!1,_e=-1,ve=-1,ye=!1,be=!1,J=null,xe=0,Y={x:0,z:0,heading:0},X=null,Se=0,Ce=new _(0xffb892),we=new _(0xffd65c),Te=new _(0xfff2b8),Z=new _(4390840),Ee=new _(2944767),De=new _(2944767),Oe=.85,ke=new _,Ae=new j,je=new j;function Me(){if(V||H)return;let e=n.getSeaDynamicGroup?.();e&&(e.add(r),V=!0)}function Ne(e){H||se.has(e)||oe.has(e)||(oe.add(e),Qn.load(e).then(t=>{if(!t||H)return;e===`admiral_vane`&&(U=t);let n=er(e,t);n.root.visible=!1,a.add(n.root),se.set(e,n),e===`captain_barnacle`&&B(t),I(r,!0)}))}function Pe(e){let t=null;return se.forEach((n,r)=>{let i=r===e;n.root.visible=i,i&&(t=n)}),t}function Fe(e,t){return e===`break_dim`?{hex:2513774,intensity:.22+.08*Math.sin(t*5)}:e===`amber_channel`?{hex:0xffc638,intensity:1.85+.45*Math.sin(t*14)}:e===`violet_coils`?{hex:0xa052ff,intensity:1.5+.35*Math.sin(t*11)}:e===`coral_attack`?{hex:0xff5246,intensity:1.45+.32*Math.sin(t*12)}:{hex:2944767,intensity:.85+.18*Math.sin(t*4.5)}}function Q(e,t,n,r,i=0,a=0,o=null,s=.016){let c=Math.max(0,Math.min(1,t)),l=n?.08+.05*Math.sin(r*9):0;if(o){let e=Fe(o,r);De.setHex(e.hex);let t=Math.min(1,Math.max(.08,s*6.5));Ee.lerp(De,t),Oe+=(e.intensity-Oe)*t}for(let t=0;t<e.materials.length;t++){let n=e.materials[t],s=Number(n.userData.__baseEmissiveHex??0),u=Number(n.userData.__baseEmissiveIntensity??0),d=s===0?0:u;if(o&&(n.userData.__isVoltaicFin||n.userData.__isVoltaicBodyGlow)){if(c>.04)n.emissive.copy(Ce),n.emissiveIntensity=Math.max(d,.75+c*.65);else{n.emissive.copy(Ee);let e=n.userData.__isVoltaicFin?1:.72;n.emissiveIntensity=Math.max(.12,Oe*e)}}else if(n.userData.__isPearlEye&&i>.05){n.emissive.copy(Te);let e=i>=1.5?2.6+.75*Math.sin(r*14):1.05+.35*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else if(n.userData.__isEmeraldGlow&&a>.05&&c<=.04){n.emissive.copy(Z);let e=a>=1.5?1.95+.55*Math.sin(r*12):1.15+.3*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else c>.04?(n.emissive.copy(Ce),n.emissiveIntensity=Math.max(d,c*.35)):l>.02?(n.emissive.copy(we),n.emissiveIntensity=Math.max(d,l)):(ke.setHex(s),n.emissive.copy(ke),n.emissiveIntensity=u)}}function Ie(e,t){let n=[],r=new Set,i=0;for(let e=0;e<t.parts.length;e++){let n=t.parts[e];n.destroyed&&(i+=1,r.add($n(n.meshKey)),r.add($n(n.id)))}let a=t.parts.length>0&&i===t.parts.length;return e.weakpointNodes.forEach((i,o)=>{let s=r.has(o);!s&&e.bossId===`captain_barnacle`&&o===`coralram`&&t.detachedHead?.launchedOnce&&(s=!0),!s&&e.bossId===`coral_matriarch`&&o===`matriarchcrown`&&(s=a),!s&&r.size>0&&r.forEach(e=>{e&&(o.includes(e)||e.includes(o))&&(s=!0)});for(let e=0;e<i.length;e++)i[e].visible=!s,s&&n.push(i[e].name.replace(/_\d+$/,``))}),n}let Le=[];function Re(e){if(H)return;Me();let t=e.reducedMotion?0:Math.min(.08,Math.max(0,e.dt));if(!e.aboard)r.visible=!1,T.visible=!1,o.visible=!1,c.visible=!1,K(),fe=!1,J=null,q=null,me=null;else if(G=e.elapsedSec,e.fight&&e.fight.status===`active`){let n=e.fight;J=null;let i=me===n.bossId;me=null,(q!==n.bossId||i)&&(q=n.bossId,be=i,ge=!1,he=0,ve=-1,ye=!1,X=null,Se=0,Le=[]),Ne(n.bossId),n.bossId===`coral_matriarch`&&w();let s=Pe(n.bossId),l=Wn[n.bossId];if(r.visible=!!s,!s)return;if(a.position.set(e.bossX,0,e.bossZ),a.rotation.set(0,e.bossHeading+l.headingOffsetRad,0),a.scale.setScalar(l.scale),n.bossId===`coral_matriarch`&&n.matriarchOuterTentacle.active&&u){let e=n.matriarchOuterTentacle;o.visible=!0,o.position.set(e.x,0,e.z),o.rotation.set(0,e.angle+Math.PI/2,0);let r=Math.max(.75,Math.min(1.5,e.length/qn));o.scale.set(1.04,1.04,r);let i=e.modeDurationSec>0?Math.max(0,Math.min(1,e.modeTimerSec/e.modeDurationSec)):1,a=e.mode===`telegraph`?i*.61:e.mode===`slam`?.61+i*.21:.82+i*.18;d&&(d.time=a*p,u.mixer.update(0),t>0&&(u.mixerTime+=t))}else o.visible=!1;if(n.bossId===`coral_matriarch`&&h){let r=n.matriarchSnare,i=r.active,a=r.breakBurstSeq>b;b=r.breakBurstSeq,i&&!g?(x=0,$(h,`Grab_Constrict`,.12,{loop:`repeat`,forceRestart:!0})):(!i&&g||a)&&(x=Jn,$(h,`Grab_Break`,.08,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})),g=i,i?S={x:e.playerX??r.anchorX,z:e.playerZ??r.anchorZ}:x>0&&(x=Math.max(0,x-t));let o=i||x>0;c.visible=o,o&&(c.position.set(S.x,0,S.z),!e.reducedMotion&&i&&(c.rotation.y+=t*.45),t>0&&(h.mixer.update(t),h.clipElapsed+=t,h.mixerTime+=t))}else c.visible=!1,g=!1,x=0;if(n.bossId===`captain_barnacle`&&n.detachedHead?.active&&z){let t=n.detachedHead,r=e.reducedMotion?0:e.elapsedSec,i=t.mode===`stunned`,a=t.mode===`lunge`,o=e.reducedMotion?0:Math.sin(r*(i?24:14))*(i?.08:.14),s=e.reducedMotion?0:Math.sin(r*(a?28:18)),c=i?Math.sin(r*22)*.34:s*.14;T.visible=!0,T.position.set(t.x,(i?.62:.82)+o,t.z),T.rotation.set(i?.18:0,t.heading,c),T.scale.setScalar(l.scale*(a?1.24:1.18)),E.scale.set(1+Math.abs(s)*(a?.14:.08),1+s*(a?.15:.09),1);let u=i?.3:a?1.42:1,d=(.82+.28*Math.sin(r*28))*u;D.scale.set(.9+d*.18,.85+d*.45,.9+d*.18),N.scale.set(.85+d*.16,.82+d*.4,.85+d*.16),te.uniforms.uTime.value=r,te.uniforms.uIntensity.value=i?.45+.3*Math.abs(Math.sin(r*22)):Math.min(1.15,.8+d*.25),te.uniforms.uColorMid.value.setHex(i?4909311:0xff7d1e),te.uniforms.uColorEdge.value.setHex(i?1476824:0xd8320c),M.uniforms.uTime.value=r,M.uniforms.uIntensity.value=i?.4:.92,M.uniforms.uColorMid.value.setHex(i?0xc2f9ff:0xffe066),F.color.setHex(i?5698815:0xffdc5c);for(let e=0;e<re.length;e++){let t=((r*2.8+e*.25)%1+1)%1,n=re[e],i=e*1.7+r*5;n.position.set(-1.05-t*2.4,.05+Math.sin(i)*(.28+t*.42),Math.cos(i)*(.28+t*.42)),n.scale.setScalar((1-t)*(a?1.25:.95))}L.color.setHex(i?4909311:0xffd65c),R.scale.setScalar(.92+d*.18)}else T.visible=!1;Le=Ie(s,n),n.bossId===`admiral_vane`?(fe=Le.some(e=>e.toLowerCase().includes(`lanternmast`)),fe&&K()):(fe=!1,de>0&&K());let f=n.bossId===`coral_matriarch`?n.bossMoveMode===`channel`?2:n.isBroken||n.matriarchCrownBroken?1.15:0:0,m=n.bossId===`admiral_vane`?n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`?2:n.activeAttackKey===`dragonfire_breath`?1.6:.45:0,_=n.bossId===`voltaic_leviathan`?ue(n)?.emissiveTint??(n.isBroken?`break_dim`:`cyan_idle`):null;if(Q(s,e.hitFlash,n.isBroken||n.staggerRemainingSec>0,e.elapsedSec,f,m,_,t>0?t:.016),X&&Se>0){if(Se=Math.max(0,Se-t),s.currentClip!==X){let e=X.includes(`Idle`)||X.includes(`Swim`)||X.includes(`Channel`)||X.includes(`Torpedo`)||X.includes(`Stun`)||X.includes(`Flail`);$(s,X,.14,{loop:e?`repeat`:`once`,clampWhenFinished:!e,forceRestart:!0})}Se<=0&&(X=null),t>0&&(s.mixer.update(t),s.clipElapsed+=t,s.mixerTime+=t);return}let v=n.isBroken||n.staggerRemainingSec>0,y=e.hitFlash>.62&&he<=.62,C=e.salvoPulseSeq??-1,ee=C>_e&&_e>=0,ne=n.animActionSeq??0,O=ne>ve&&ne>0;if(he=e.hitFlash,_e=C,ve=ne,n.bossMoveMode!==`telegraph`&&(ye=!1),!be)be=!0,s.actions.has(`Emerge`)?$(s,`Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):$(s,l.idleClip,0,{loop:`repeat`,forceRestart:!0});else if(s.currentClip!==`Emerge`||tr(s,.06)){if(n.bossId===`admiral_vane`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(v)$(s,l.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`)$(s,l.channelClip,.18,{loop:`repeat`});else if(O&&n.animAction&&s.actions.has(n.animAction)){let t=n.animAction===l.idleClip||n.animAction===l.channelClip||n.animAction===(l.breakClip??`Break_Stun`);$(s,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else y&&!t?$(s,l.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(s.currentClip===(l.hitClip??`Hit_Recoil`)||s.currentClip===(l.broadsideClip??`Broadside_Salvo`)||s.currentClip===(l.dragonfireClip??`Dragonfire_Breath`)||s.currentClip===(l.fogLeapClip??`Fog_Leap`))&&!tr(s,.05)||(n.activeAttackKey===`dragonfire_breath`&&s.currentClip!==(l.dragonfireClip??`Dragonfire_Breath`)?$(s,l.dragonfireClip??`Dragonfire_Breath`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):n.activeAttackKey===`phantom_fog_leap`&&s.currentClip!==(l.fogLeapClip??`Fog_Leap`)?$(s,l.fogLeapClip??`Fog_Leap`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):ee||n.bossMoveMode===`telegraph`&&!ye&&n.activeAttackKey===`phantom_broadside_salvo`?(n.bossMoveMode===`telegraph`&&(ye=!0),$(s,l.broadsideClip??`Broadside_Salvo`,.12,{loop:`once`,forceRestart:ee,timeScale:e})):$(s,l.idleClip,.22,{loop:`repeat`}))}else if(l.isShip){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||n.bossMoveMode===`keg_drop`);if(v)$(s,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||O&&n.animAction===`Jaw_Lunge`))$(s,`Jaw_Lunge`,.1,{loop:`once`,forceRestart:O,timeScale:e});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`keg_drop`||O&&n.animAction===`Keg_Drop`))$(s,`Keg_Drop`,.1,{loop:`once`,forceRestart:O,timeScale:e});else if(y&&!t)$(s,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0});else if(s.currentClip!==`Hit_Recoil`||tr(s,.05)){if(n.bossMoveMode===`channel`)$(s,`Channel_Attack`,.18,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&O&&n.animAction&&s.actions.has(n.animAction)){let t=n.animAction===`Channel_Attack`||n.animAction===`Break_Stun`||n.animAction===`Idle_Sail`?`repeat`:`once`;$(s,n.animAction,.12,{loop:t,forceRestart:!0,timeScale:e})}else(s.currentClip===`Jaw_Lunge`||s.currentClip===`Keg_Drop`||s.currentClip===`Broadside_Salvo`)&&!tr(s,.05)||(ee||n.bossId!==`captain_barnacle`&&n.bossMoveMode===`telegraph`&&!ye?(n.bossMoveMode===`telegraph`&&(ye=!0),$(s,`Broadside_Salvo`,.12,{loop:`once`,forceRestart:ee,timeScale:e})):$(s,`Idle_Sail`,.22,{loop:`repeat`}))}}else if(n.bossId===`coral_matriarch`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(v)$(s,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(s,`Channel_PearlSiphon`,.18,{loop:`repeat`});else if(O&&n.animAction&&s.actions.has(n.animAction)){let t=n.animAction===`Idle_Bob`||n.animAction===`Channel_PearlSiphon`||n.animAction===`Break_Stun`,r=n.animAction===`Tidal_Crush`?.12:.1;$(s,n.animAction,r,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else y&&!t?$(s,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(s.currentClip===`Hit_Recoil`||s.currentClip===`Tentacle_Whip`||s.currentClip===`Snare_Grasp`||s.currentClip===`Tidal_Crush`)&&!tr(s,.05)||$(s,`Idle_Bob`,.22,{loop:`repeat`})}else if(n.bossId===`voltaic_leviathan`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`charge`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(n.isBroken)$(s,l.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(s,l.channelClip,.18,{loop:`repeat`});else if(O&&n.animAction&&s.actions.has(n.animAction)){let t=n.animAction===l.idleClip||n.animAction===l.channelClip||n.animAction===(l.breakClip??`Break_Stun`);$(s,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else y&&!t?$(s,l.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(s.currentClip===(l.hitClip??`Hit_Recoil`)||s.currentClip===(l.arcBreathClip??`Attack_ArcBreath`)||s.currentClip===(l.stormSurgeClip??`Attack_StormSurge`)||s.currentClip===(l.tempestCoilsClip??`Attack_TempestCoils`))&&!tr(s,.05)||(n.activeAttackKey===`voltaic_arc_breath`&&s.currentClip!==(l.arcBreathClip??`Attack_ArcBreath`)?$(s,l.arcBreathClip??`Attack_ArcBreath`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_storm_surge`&&s.currentClip!==(l.stormSurgeClip??`Attack_StormSurge`)?$(s,l.stormSurgeClip??`Attack_StormSurge`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_tempest_coils`&&s.currentClip!==(l.tempestCoilsClip??`Attack_TempestCoils`)?$(s,l.tempestCoilsClip??`Attack_TempestCoils`,.1,{loop:`once`,timeScale:e}):$(s,l.idleClip,.22,{loop:`repeat`}))}else v?ge?(s.currentClip===`Stun_Roll_Enter`&&tr(s,.05)||s.currentClip!==`Stun_Roll_Enter`)&&$(s,`Stun_Flail`,.14,{loop:`repeat`}):$(s,`Stun_Roll_Enter`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):ge?$(s,`Stun_Recover`,.12,{loop:`once`,forceRestart:!0}):s.currentClip===`Stun_Recover`&&!tr(s,.06)||(y&&n.bossMoveMode!==`charge`?$(s,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):s.currentClip===`Hit_Recoil`&&!tr(s,.05)||(n.bossMoveMode===`charge`?$(s,`Charge_Torpedo`,.08,{loop:`repeat`}):n.bossMoveMode===`telegraph`?$(s,`Charge_Telegraph`,.12,{loop:`once`,clampWhenFinished:!0}):n.bossMoveMode===`channel`?$(s,l.channelClip,.18,{loop:`repeat`}):$(s,`Swim_Stalk`,.22,{loop:`repeat`})))}ge=v,t>0&&(s.mixer.update(t),s.clipElapsed+=t,s.mixerTime+=t)}else if(T.visible=!1,o.visible=!1,c.visible=!1,g=!1,x=0,K(),fe=!1,J){me=null;let n=Pe(J),i=Wn[J];if(!n){J=null,r.visible=!1;return}r.visible=!0,a.position.set(Y.x,0,Y.z),a.rotation.set(0,Y.heading+i.headingOffsetRad,0),a.scale.setScalar(i.scale),Q(n,0,!1,e.elapsedSec,0,0,J===`voltaic_leviathan`?`break_dim`:null,t>0?t:.016),n.currentClip!==i.defeatClip&&$(n,i.defeatClip,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),t>0&&(n.mixer.update(t),n.clipElapsed+=t,n.mixerTime+=t,xe+=t),xe>=Kn&&(J=null,q=null,r.visible=!1)}else if(e.patrol){let n=e.patrol;K(),fe=!1,Ne(n.bossId);let i=Pe(n.bossId),o=Wn[n.bossId];if(q=n.bossId,me=n.bossId,r.visible=!!i,!i)return;a.position.set(n.x,0,n.z),a.rotation.set(0,n.heading+o.headingOffsetRad,0),a.scale.setScalar(o.scale),i.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),Le=[],Q(i,0,!1,e.elapsedSec,0,0,n.bossId===`voltaic_leviathan`?`cyan_idle`:null,t>0?t:.016),i.currentClip!==o.idleClip&&$(i,o.idleClip,.22,{loop:`repeat`}),t>0&&(i.mixer.update(t),i.clipElapsed+=t,i.mixerTime+=t)}else me=null,q=null,r.visible=!1}function ze(e,t,n,r){if(H)return;Ne(e),J=e,q=e,me=null,xe=0,Y={x:t,z:n,heading:r};let i=Pe(e);i&&$(i,Wn[e].defeatClip,.1,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})}function Be(e,t=2){let n=q??J;if(!n)return!1;let r=se.get(n);if(!r||!r.actions.has(e))return!1;X=e,Se=Math.max(.2,t);let i=e.includes(`Idle`)||e.includes(`Swim`)||e.includes(`Channel`)||e.includes(`Torpedo`)||e.includes(`Stun`)||e.includes(`Flail`);return $(r,e,.1,{loop:i?`repeat`:`once`,clampWhenFinished:!i,forceRestart:!0}),!0}function Ve(){q=null,me=null,J=null,X=null,Se=0,ve=-1,ye=!1,Le=[],T.visible=!1,o.visible=!1,c.visible=!1,g=!1,x=0,K(),fe=!1,r.visible=!1}function He(){let e=q??J,t=e?se.get(e)??null:null;return{mounted:V,visible:r.visible&&!!t,patrolling:!!(me&&r.visible&&t),activeBossId:e,glbLoaded:!!t,loadedBossIds:Array.from(se.keys()),currentClip:t?.currentClip??null,clipNames:t?[...t.clipNames]:[],mixerTime:t?Number(t.mixerTime.toFixed(3)):0,boneCount:t?.boneCount??0,defeatPlaying:!!J,hiddenWeakpoints:[...Le],detachedHeadVisible:T.visible,outerTentacleVisible:o.visible,snareGrabVisible:c.visible,activeVaneClones:de}}function Ue(){if(!H){H=!0,se.forEach(e=>{e.mixer.stopAllAction()}),se.clear();for(let e=0;e<W.length;e++)W[e].rig?.mixer.stopAllAction(),W[e].rig=null;ce.dispose(),ae(r,!0)}}let We=new j;function Ge(e){if(q!==`coral_matriarch`||!r.visible)return!1;let t=se.get(`coral_matriarch`);if(!t||!t.root.visible)return!1;if(a.updateMatrixWorld(!0),t.pearlEyeBone){t.pearlEyeBone.getWorldPosition(We);let n=a.rotation.y-Wn.coral_matriarch.headingOffsetRad;return e.x=We.x+Math.cos(n)*.52,e.y=We.y+.14,e.z=We.z-Math.sin(n)*.52,!0}let n=a.rotation.y-Wn.coral_matriarch.headingOffsetRad;return e.x=a.position.x+Math.cos(n)*1.9,e.y=3.65,e.z=a.position.z-Math.sin(n)*1.9,!0}function Ke(e,t){if(q!==`admiral_vane`)return null;let n=t??Ae,i=se.get(`admiral_vane`);if(i&&i.root.visible&&r.visible){a.updateMatrixWorld(!0);let t=e===`jaw_mouth`?i.jawMouthBone:e===`lantern_mast`?i.lanternMastBone:i.sternLanternBone;if(t)return t.getWorldPosition(n),n}let o=a.rotation.y-Wn.admiral_vane.headingOffsetRad,s=Math.cos(o),c=-Math.sin(o),l=Wn.admiral_vane.scale;return e===`jaw_mouth`?n.set(a.position.x+s*4.72*l,1.55*l,a.position.z+c*4.72*l):e===`lantern_mast`?n.set(a.position.x-s*2.06*l,3.05*l,a.position.z-c*2.06*l):n.set(a.position.x-s*3.68*l,2.45*l,a.position.z-c*3.68*l),n}function qe(e,t,n=G,i=!1){if(H||!e||e.length===0||fe||!r.visible||q!==`admiral_vane`){K();return}Ne(`admiral_vane`);let a=i||!Number.isFinite(t)||t<=0?0:Math.min(.08,t),o=Wn.admiral_vane,s=0;for(let t=0;t<Yn;t++){let r=W[t],c=t<e.length?e[t]:null;if(!c||!c.alive){r.holder.visible=!1;continue}let l=pe(r);if(!l){r.holder.visible=!1;continue}s+=1,r.holder.visible=!0;let u=c.emergeProgress===void 0?1:Math.max(.08,Math.min(1,c.emergeProgress)),d=c.splitOriginX!==void 0&&u<1?c.splitOriginX+(c.x-c.splitOriginX)*u:c.x,f=c.splitOriginZ!==void 0&&u<1?c.splitOriginZ+(c.z-c.splitOriginZ)*u:c.z;r.holder.position.set(d,0,f),r.holder.rotation.set(0,c.heading+o.headingOffsetRad,0),r.holder.scale.setScalar(o.scale*(.86+.14*u)),l.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),Q(l,c.hitFlash??0,!1,n,0,.45);let p=(c.animState??`idle`).toLowerCase(),m=p!==r.lastAnimState;r.lastAnimState=p,p.includes(`broadside`)||p.includes(`salvo`)||p.includes(`fire`)||p.includes(`attack`)?$(l,o.broadsideClip??`Broadside_Salvo`,.1,{loop:`once`,forceRestart:m}):p.includes(`fog`)||p.includes(`leap`)||p.includes(`split`)?$(l,o.fogLeapClip??`Fog_Leap`,.08,{loop:`once`,forceRestart:m}):p.includes(`hit`)||p.includes(`recoil`)?$(l,o.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:m}):(l.currentClip===(o.broadsideClip??`Broadside_Salvo`)||l.currentClip===(o.fogLeapClip??`Fog_Leap`)||l.currentClip===(o.hitClip??`Hit_Recoil`))&&!tr(l,.05)||$(l,o.idleClip,.18,{loop:`repeat`}),r.wakeMat.uniforms.uTime.value=i?0:n,r.wakeMat.uniforms.uOpacity.value=u,a>0&&(l.mixer.update(a),l.clipElapsed+=a,l.mixerTime+=a)}de=s}function Je(e,t){if(q!==`voltaic_leviathan`)return null;let n=t??je,i=se.get(`voltaic_leviathan`);if(i&&i.root.visible&&r.visible){a.updateMatrixWorld(!0);let t=e===`jaw`?i.voltaicJawBone??i.voltaicHeadBone:e===`head`?i.voltaicHeadBone:e===`dorsal_crest`?i.voltaicDorsalCrestBone:i.voltaicTailFlukeBone;if(t)return t.getWorldPosition(n),n}let o=a.rotation.y-Wn.voltaic_leviathan.headingOffsetRad,s=Math.cos(o),c=-Math.sin(o),l=Wn.voltaic_leviathan.scale;return e===`jaw`||e===`head`?n.set(a.position.x+s*4.2*l,2.35*l,a.position.z+c*4.2*l):e===`dorsal_crest`?n.set(a.position.x+s*.4*l,3.25*l,a.position.z+c*.4*l):n.set(a.position.x-s*5.6*l,1.15*l,a.position.z-c*5.6*l),n}return{root:r,update:Re,triggerDefeat:ze,getPearlEyeWorldPosition:Ge,getAdmiralVaneAnchorWorldPosition:Ke,getVoltaicAnchorWorldPosition:Je,syncAdmiralVaneClones:qe,forceClip:Be,clear:Ve,getStats:He,dispose:Ue}}function rr(e){return{seaInteractions3D:Te({getSeaDynamicGroup:e.getSeaDynamicGroup,triggerSonarVisualPulse:e.triggerSonarVisualPulse,setFogClearBoost:e.setFogClearBoost,loadRegionGlb:e.loadRegionGlb}),seaHazards3D:Ie({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaMonsters3D:st({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaCombat3D:Hn({getSeaDynamicGroup:e.getSeaDynamicGroup}),bountyBosses3D:nr({getSeaDynamicGroup:e.getSeaDynamicGroup})}}export{rr as createSeaWorld3DControllers};