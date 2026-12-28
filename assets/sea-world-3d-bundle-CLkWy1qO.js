import{$n as e,At as t,C as n,Ct as r,G as i,It as a,J as o,Kn as s,Kt as c,Lt as l,P as u,Rn as d,Tt as f,Un as p,Vt as m,Z as h,Zn as g,_,ar as v,c as y,ct as b,d as x,h as S,i as C,l as w,nr as T,p as E,st as ee,tr as te,u as ne,ut as re,vt as D,wt as O,y as k,yr as ie,yt as A}from"./three-core-DpUEXYrV.js";import{C as j,Cl as M,Df as N,Ef as ae,H as oe,Of as P,Pp as se,Tf as F,U as I,_f as L,b as ce,cu as R,gf as z,lu as le,su as ue,w as B,x as de}from"./island-CL1c3www.js";import{n as fe}from"./three-runtime-Ci1zDKGA.js";import"./index-DuJVjGBx.js";var pe=86,V=72,H=14,me=1.25,U=.88,W=5.6324000000000005,G=13.5,K=.3,he=2.85,ge=.24,_e=new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href,ve={amber:z.amber.beaconRockTintHex,reef:z.reef.beaconRockTintHex,ocean:z.ocean.beaconRockTintHex,fog:z.fog.beaconRockTintHex,strange:z.strange.beaconRockTintHex,rift:z.rift.beaconRockTintHex},ye={amber:{tintHex:0xffe5b4,glintHex:0xffdf6e},reef:{tintHex:0xb4f2e8,glintHex:7272424},ocean:{tintHex:0xa2cce8,glintHex:8378623},fog:{tintHex:9365704,glintHex:6487998},strange:{tintHex:0xa4d6ff,glintHex:7663359},rift:{tintHex:0xd984a2,glintHex:0xff6ea8}};function be(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=128,e.height=32;let t=e.getContext(`2d`);if(!t)return null;let n=t.createImageData(128,32),r=n.data;for(let e=0;e<32;e++){let t=(e+.5)/32;for(let n=0;n<128;n++){let i=(n+.5)/128,a=Math.sin(i*Math.PI)**1.35,o=.22+.24*Math.sin(i*Math.PI),s=Math.abs(t-.5)/Math.max(.05,o),c=s>=1?0:Math.cos(s*Math.PI*.5)**1.8,l=Math.max(0,Math.min(1,a*c)),u=(e*128+n)*4;r[u]=255,r[u+1]=255,r[u+2]=255,r[u+3]=Math.round(l*255)}}t.putImageData(n,0,0);let i=new E(e);return i.needsUpdate=!0,i}function q(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=96,e.height=96;let t=e.getContext(`2d`);if(!t)return null;t.clearRect(0,0,96,96);let n=t.createRadialGradient(48,48,4,48,48,44);n.addColorStop(0,`rgba(255,255,255,0.68)`),n.addColorStop(.42,`rgba(220,250,255,0.28)`),n.addColorStop(.78,`rgba(180,235,255,0.06)`),n.addColorStop(1,`rgba(180,235,255,0)`),t.fillStyle=n,t.fillRect(0,0,96,96);let r=new E(e);return r.colorSpace=p,r}var J={reef_manta:{url:new URL(new URL(`pet_reef_turtle-DmfJepKI.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_reef_turtle`,targetLength:4.2,submergeFrac:.3,tintHex:0xffffff,emissiveHex:0,emissiveIntensity:0,motionKind:`turtle`},ocean_whale:{url:new URL(new URL(`pet_mini_dolphin-r_vLuX8F.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_ocean_dolphin`,targetLength:4.4,submergeFrac:.28,tintHex:0xf4fbff,emissiveHex:0,emissiveIntensity:0,motionKind:`dolphin`},fog_serpent:{url:new URL(new URL(`pet_baby_shark-Cq2Yu5wM.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_fog_shark`,targetLength:4.6,submergeFrac:.36,tintHex:0xc2f2e4,emissiveHex:4119472,emissiveIntensity:.16,motionKind:`shark`},strange_manta:{url:new URL(new URL(`pet_glow_jelly-DmN8Hi3Q.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_strange_jelly`,targetLength:3.8,submergeFrac:.35,tintHex:0xd8e8ff,emissiveHex:7106303,emissiveIntensity:.26,motionKind:`jelly`},rift_leviathan:{url:new URL(new URL(`pet_abyssal_octo-DdWlUbxn.glb`,import.meta.url).href,``+import.meta.url).href,glbKey:`creature_rift_octo`,targetLength:4.4,submergeFrac:.36,tintHex:0xebb0d8,emissiveHex:0xd93cff,emissiveIntensity:.28,motionKind:`octo`}};function Y(e){return{node:e,baseRotX:e.rotation.x,baseRotY:e.rotation.y,baseRotZ:e.rotation.z,basePosY:e.position.y}}function X(e,n){let r=J[e],a=new i;a.name=`world-creature-glb-${e}`;let o=n.clone(!0);o.rotation.y=Math.PI*.5,o.updateMatrixWorld(!0);let s=new y().setFromObject(o),c=new ie,l=new ie;s.getSize(c),s.getCenter(l);let u=Math.max(c.x,c.y,c.z,.001),d=r.targetLength/u;o.scale.setScalar(d),o.position.set(-l.x*d,-s.min.y*d-c.y*d*r.submergeFrac,-l.z*d);let f=new _(r.tintHex),p=new _(r.emissiveHex),m=e=>{if(!(e instanceof t)||/eye|pupil|sclera|iris|mouth|tongue|smile/i.test(e.name||``)||r.tintHex===0xffffff&&r.emissiveIntensity<=0)return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(f),r.emissiveIntensity>0&&(n.emissive.copy(p),n.emissiveIntensity=Math.max(n.emissiveIntensity,r.emissiveIntensity)),n.needsUpdate=!0,n},h=[],g=[],v=[],b=[],x=[],S=[];return o.traverse(e=>{e.matrixAutoUpdate=!0,e.castShadow=!1,e.receiveShadow=!1,e instanceof O&&(Array.isArray(e.material)?e.material=e.material.map(m):e.material&&=m(e.material));let t=e.name||``;/^Body\b/i.test(t)?h.push(Y(e)):/^Head\b/i.test(t)?g.push(Y(e)):/^Flipper_L/i.test(t)?v.push(Y(e)):/^Flipper_R/i.test(t)?b.push(Y(e)):/^Tail/i.test(t)?x.push(Y(e)):/^Tentacle/i.test(t)&&S.push(Y(e))}),a.matrixAutoUpdate=!0,a.add(o),L(a),a.updateMatrixWorld(!0),{kind:e,config:r,pivot:a,body:h,head:g,flipperL:v,flipperR:b,tail:x,tentacles:S}}function xe(e,t,n){if(n)return{heaveY:0,pitchZ:0,rollX:0};let r=t;switch(e.config.motionKind){case`turtle`:{let t=Math.sin(r*2.15),n=Math.cos(r*2.15);for(let r of e.flipperL)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY+t*.24,r.baseRotZ+t*.34);for(let r of e.flipperR)r.node.rotation.set(r.baseRotX+n*.28,r.baseRotY-t*.24,r.baseRotZ-t*.34);for(let t of e.head)t.node.rotation.set(t.baseRotX+Math.sin(r*1.4)*.08,t.baseRotY+Math.sin(r*.9)*.1,t.baseRotZ);for(let t of e.tail)t.node.rotation.set(t.baseRotX,t.baseRotY+Math.sin(r*2.15)*.16,t.baseRotZ);return{heaveY:Math.sin(r*1.8)*.16,pitchZ:Math.sin(r*1.8-.6)*.05,rollX:Math.sin(r*1.2)*.06}}case`dolphin`:{let t=r*1.85,n=Math.sin(t),i=Math.sin(r*5.2);for(let t of e.tail)t.node.rotation.set(t.baseRotX+i*.32,t.baseRotY,t.baseRotZ);for(let n of e.flipperL)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ+Math.sin(t)*.16);for(let n of e.flipperR)n.node.rotation.set(n.baseRotX,n.baseRotY,n.baseRotZ-Math.sin(t)*.16);return{heaveY:.18+Math.max(-.32,n*.62),pitchZ:Math.cos(t)*.22,rollX:Math.sin(r*1.4)*.08}}case`shark`:{let t=Math.sin(r*3.4);for(let n of e.tail)n.node.rotation.set(n.baseRotX,n.baseRotY+t*.38,n.baseRotZ);for(let n of e.body)n.node.rotation.set(n.baseRotX,n.baseRotY-t*.09,n.baseRotZ);return{heaveY:Math.sin(r*1.9)*.14,pitchZ:Math.sin(r*1.5)*.04,rollX:t*.08}}case`jelly`:{let t=Math.sin(r*2.4);for(let n of e.body)n.node.position.y=n.basePosY+t*.03;for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*2.8+t*.95;n.node.rotation.set(n.baseRotX+Math.sin(i)*.26,n.baseRotY,n.baseRotZ+Math.cos(i)*.22)}return{heaveY:.16+t*.24,pitchZ:Math.sin(r*1.2)*.07,rollX:Math.cos(r*1.1)*.08}}case`octo`:{let t=Math.sin(r*2);for(let t=0;t<e.tentacles.length;t++){let n=e.tentacles[t],i=r*3.1+t*.78;n.node.rotation.set(n.baseRotX+Math.sin(i)*.32,n.baseRotY,n.baseRotZ+Math.cos(i)*.28)}return{heaveY:.12+t*.22,pitchZ:Math.sin(r*1.3)*.06,rollX:Math.cos(r*1.2)*.07}}}}function Se(e,n){let r=new _(n),i=e=>{if(!(e instanceof t))return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(r),n.metalness>.34&&(n.metalness=.34,n.roughness=Math.max(n.roughness,.36)),n.needsUpdate=!0,n};e.traverse(e=>{e instanceof O&&(e.castShadow=!1,e.receiveShadow=!0,Array.isArray(e.material)?e.material=e.material.map(i):e.material&&=i(e.material))})}function Ce(e){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uColor:{value:e.clone()},uOpacity:{value:.64}},vertexShader:`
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
    `})}function we(a={}){let o=new i;o.name=`sea-interactions-3d-root`,o.visible=!1;let s=[],d=[],g=[],v=new Set,y=!1,b=null,x=new n(.14,.42,11.5,8,1,!0),S=new n(K,he,G,24,1,!0);S.translate(0,-6.75,0),S.rotateZ(Math.PI*.5);let C=new e(.26,8,6),w=new m(4.8,.58);w.rotateX(-Math.PI*.5);let ee=be(),ne=new f({color:0xffffff,map:ee??void 0,transparent:!0,opacity:.28,side:2,depthWrite:!1}),re=[-2.2,0,2.2],D=new h(w,ne,le.length*re.length);D.name=`sea-slipstream-flow-streaks-instanced`,D.instanceMatrix.setUsage(u),D.frustumCulled=!1,D.castShadow=!1,D.receiveShadow=!1,D.count=0,o.add(D);let k=null;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.28,`rgba(255,255,255,0.55)`),n.addColorStop(.62,`rgba(255,255,255,0.16)`),n.addColorStop(1,`rgba(255,255,255,0.0)`),t.fillStyle=n,t.fillRect(0,0,64,64),k=new E(e),k.colorSpace=p,k.userData.sharedResource=!0}}for(let e of ue){let t=new i;t.name=`sea-beacon-${e.region}`,t.position.set(e.x,0,e.z),t.visible=!1;let n=new i;n.name=`sea-beacon-pedestal-${e.region}`;let r=new i;r.name=`sea-beacon-tower-${e.region}`,r.position.y=me;let a=new i;a.name=`AN_BeaconHead`,r.add(a);let c=new _(e.accentHex),l=new i;l.name=`sea-beacon-beam-pivot-${e.region}`,l.position.set(0,W,0),l.visible=!1;let u=Ce(c),d=new O(S,u);d.name=`sea-beacon-cone-a-${e.region}`,d.position.set(ge,0,0),d.rotation.set(0,0,-.16),d.renderOrder=6;let p=new O(S,u);p.name=`sea-beacon-cone-b-${e.region}`,p.position.set(-.24,0,0),p.rotation.order=`YXZ`,p.rotation.set(0,Math.PI,-.16),p.renderOrder=6,l.add(d,p);let m=new f({color:7796991,transparent:!0,opacity:.5,blending:2,side:2,depthWrite:!1}),h=new O(x,m);h.position.y=7.25,h.visible=!1;let g=new T({...k?{map:k}:{},color:c,transparent:!0,opacity:.62,blending:2,depthWrite:!1,fog:!1}),v=new te(g);v.position.y=W,v.scale.set(3.8,3.8,1),v.renderOrder=7,t.add(n,r,l,h,v),L(t),o.add(t),s.push({spec:e,root:t,pedestalSlot:n,modelSlot:r,headPivot:a,coreMesh:null,beamPivot:l,echoBeam:h,glowSprite:v,glowMat:g,pedestalMounted:!1,usingGlb:!1})}for(let e=0;e<R.length;e++){let t=R[e],n=ye[t.region],r=new i;r.name=`sea-hotspot-${t.id}`,r.position.set(t.x,0,t.z),r.visible=!1;let a=new i;a.name=`sea-hotspot-crate-${t.id}`;let s=new f({color:n.glintHex,transparent:!0,opacity:.68,blending:2,depthWrite:!1}),c=new O(C,s);c.name=`sea-hotspot-glint-${t.id}`,c.scale.set(1.65,.36,.95),c.position.set(0,.84,0),a.add(c);let l=new f({color:new _(t.accentHex),transparent:!0,opacity:.46,blending:2,side:2,depthWrite:!1}),u=new O(x,l);u.position.y=5.4,u.scale.set(.55,.78,.55),u.visible=!1,r.add(a,u),L(r),o.add(r),d.push({spec:t,root:r,modelSlot:a,glintMesh:c,glintMat:s,echoBeam:u,bobOffset:e*1.13,usingGlb:!1})}for(let e of le){let t=new i;t.name=`sea-slipstream-${e.id}`,t.position.set(e.x,0,e.z),t.rotation.y=e.rotY,t.visible=!1,o.add(t);let n=new _(e.accentHex).lerp(new _(0xffffff),.62);g.push({spec:e,root:t,streakBaseColor:n})}let A=new i;A.name=`sea-world-creature`,A.matrixAutoUpdate=!0,A.visible=!1;let j=null,M=null,P=null,ce=!1,z=new Map,B=F(e=>{if(ce||typeof window>`u`||typeof fetch!=`function`)return Promise.resolve(null);let t=J[e];return t?(P||=ae({priority:`normal`}),P.loadAsync(t.url).then(e=>ce||!e?.scene?null:(N(e.scene),v.add(t.glbKey),e.scene)).catch(()=>null)):Promise.resolve(null)});o.add(A);function de(e,t){if(ce||j!==e)return;se(A,!1),A.clear();let n=X(e,t);M=n,A.add(n.pivot),A.updateMatrixWorld(!0),o.updateMatrixWorld(!0)}function fe(e){if(!(M&&M.kind===e)&&typeof window<`u`&&typeof fetch==`function`){if(!B.has(e)){let t=z.get(e)??0;if(Date.now()<t)return}B.load(e).then(t=>{ce||(t?(z.delete(e),j!==e||M&&M.kind===e||de(e,t)):z.set(e,Date.now()+5e3))})}}let Y=new m(3.8,3.8);Y.rotateX(-Math.PI*.5);let we=q(),Te=new f({...we?{map:we}:{},color:7534847,transparent:!0,opacity:.42,blending:2,side:2,depthWrite:!1}),Ee=new h(Y,Te,H);Ee.name=`sea-creature-wake-trail`,Ee.instanceMatrix.setUsage(u),Ee.frustumCulled=!1,Ee.visible=!1,o.add(Ee);let De=new f({...we?{map:we}:{},color:6486271,transparent:!0,opacity:0,blending:2,side:2,depthWrite:!1}),Oe=new O(new m(2,2),De);Oe.name=`sea-sonar-fallback-ring`,Oe.rotation.x=-Math.PI*.5,Oe.position.y=.24,Oe.visible=!1,o.add(Oe);let ke=0,Ae=0,je=32,Me=new l(.24,0),Ne=new f({color:0xffffff,transparent:!0,opacity:.92,blending:2,depthWrite:!1}),Pe=new h(Me,Ne,V);Pe.name=`sea-interactions-burst-particles`,Pe.instanceMatrix.setUsage(u),Pe.frustumCulled=!1,Pe.count=0,o.add(Pe);let Fe=Array.from({length:V},()=>({active:!1,age:0,maxAge:.8,x:0,y:0,z:0,vx:0,vy:0,vz:0,scale:1,color:new _(0xffffff)})),Ie=0,Z=new r,Le=new ie,Re=new c,ze=new c,Be=new ie,Ve=new _,He=new ie(0,1,0);function Ue(e,t,n,r,i,a=5.5){Ve.set(r);for(let r=0;r<i;r++){let o=Fe[Ie];Ie=(Ie+1)%V;let s=r/Math.max(1,i)*Math.PI*2+Math.random()*.5,c=a*(.45+Math.random()*.75);o.active=!0,o.age=0,o.maxAge=.55+Math.random()*.45,o.x=e,o.y=t,o.z=n,o.vx=Math.cos(s)*c,o.vy=2.8+Math.random()*4.2,o.vz=Math.sin(s)*c,o.scale=.7+Math.random()*.75,o.color.copy(Ve)}}function We(){let e=a.getSeaDynamicGroup?.()??null;e&&e!==b&&(b&&b.remove(o),e.add(o),b=e,e.updateMatrixWorld(!0))}function Ge(){y||(y=!0,Promise.all([I(`rock_coastal_stepped`),I(`rock_coastal_twin`),I(`rock_coastal_boulder`)]).then(([e,t,n])=>{if(e||t||n){e&&v.add(`rock_coastal_stepped`);for(let r=0;r<s.length;r++){let a=s[r],o=new i;o.name=`beacon-rock-cluster-${a.spec.region}`;let c=ve[a.spec.region],l=r*1.05;if(e){let t=oe(e,{scale:3.15,scaleY:2.35,tintHex:c,disableCastShadow:!0});t.position.set(0,-.25,0),t.rotation.y=l,o.add(t)}if(t){let e=oe(t,{scale:2.05,scaleY:1.75,tintHex:c,disableCastShadow:!0});e.position.set(1.75,-.35,1.15),e.rotation.y=l+1.9,o.add(e)}if(n){let e=oe(n,{scale:1.95,scaleY:1.55,tintHex:c,disableCastShadow:!0});e.position.set(-1.85,-.35,.95),e.rotation.y=l+3.4;let t=oe(n,{scale:1.8,scaleY:1.45,tintHex:c,disableCastShadow:!0});t.position.set(.35,-.38,-1.85),t.rotation.y=l+5,o.add(e,t)}se(a.pedestalSlot,!1),a.pedestalSlot.clear(),a.pedestalSlot.add(o),a.pedestalMounted=!0,a.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),a.loadRegionGlb&&a.loadRegionGlb(`interact_sea_beacon`).then(e=>{if(e&&!ce){N(e),v.add(`interact_sea_beacon`);for(let n of s){let r=e.clone(!0);r.scale.setScalar(U),r.traverse(e=>{e.matrixAutoUpdate=!0}),L(r),se(n.modelSlot,!1),n.modelSlot.clear(),n.modelSlot.add(r),n.headPivot=r.getObjectByName(`AN_BeaconHead`)??r.getObjectByName(`BeaconPrism`)??r;let i=r.getObjectByName(`EM_BeaconCore`)??r.getObjectByName(`BeaconPrism`);if(i){n.root.updateMatrixWorld(!0),i.getWorldPosition(Le);let e=Le.y-n.root.position.y;Number.isFinite(e)&&e>2.25&&(n.beamPivot.position.y=e,n.glowSprite.position.y=e)}let a=null;if(i instanceof O?a=i:i&&i.traverse(e=>{!a&&e instanceof O&&(a=e)}),a){let e=new _(n.spec.accentHex),r=n=>{let r=n.clone();return r.userData={...n.userData,sharedResource:!1},r instanceof t&&r.emissive.copy(e),r};Array.isArray(a.material)?a.material=a.material.map(r):a.material&&(a.material=r(a.material))}n.coreMesh=a,n.usingGlb=!0,n.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),typeof window<`u`&&typeof fetch==`function`&&ae({priority:`low`}).loadAsync(_e).then(e=>{if(e?.scene&&!ce){N(e.scene),v.add(`flotsam_crate`);for(let t of d){let n=ye[t.spec.region],r=e.scene.clone(!0);r.name=`hotspot-flotsam-crate-${t.spec.id}`,r.scale.setScalar(1.38),r.position.set(0,.08,0),r.traverse(e=>{e.matrixAutoUpdate=!0}),Se(r,n.tintHex),t.modelSlot.remove(t.glintMesh),se(t.modelSlot,!1),t.modelSlot.clear(),t.modelSlot.add(r,t.glintMesh),t.usingGlb=!0,t.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}))}function Ke(e,t){for(let n of e)switch(n.type){case`sonar_ping`:a.triggerSonarVisualPulse&&a.triggerSonarVisualPulse(n.x,n.z,n.radius)!==!1||(Oe.position.set(n.x,.24,n.z),Oe.visible=!0,ke=0,Ae=1.85,je=n.radius),Ue(n.x,1.1,n.z,`#62f8ff`,10,4.2),n.trackedCreature&&Ue(n.trackedCreature.x,1.5,n.trackedCreature.z,`#ffe066`,10,5),n.trackedShadowSwirl&&Ue(n.trackedShadowSwirl.x,1.2,n.trackedShadowSwirl.z,`#a678ff`,10,5);break;case`beacon_lit`:Ue(n.beacon.x,6.05,n.beacon.z,n.beacon.accentHex,n.firstTime?22:12,n.firstTime?7.5:5);break;case`hotspot_collected`:Ue(n.hotspot.x,1.1,n.hotspot.z,n.sonarCharged?`#ffe066`:n.hotspot.accentHex,n.sonarCharged?18:11,5.8),n.fogClearSec&&n.fogClearSec>0&&a.setFogClearBoost?.(n.fogClearSec);break;case`slipstream_passed`:{let e=n.combo===3?`#ffe066`:n.combo===2?`#72f8ff`:n.accentHex;Ue(n.x,1,n.z,e,8+n.combo*5,5.5+n.combo*1.4);break}case`crest_surge_activated`:Ue(n.x,1.4,n.z,`#ffe066`,16,6.2);break;case`titan_wake_activated`:Ue(t.creature.active?t.creature.x:n.creature.centerX,1.5,t.creature.active?t.creature.z:n.creature.centerZ,n.creature.accentHex,14,6.2)}}function qe(e,n,r,i,c,l,u,f){if(We(),o.visible=c,!c)return;Ge(),e.fogClearRemainingSec>0&&a.setFogClearBoost?.(e.fogClearRemainingSec);let p=n.seaWorld?.litBeacons,m=Math.max(0,Math.min(l,.1));for(let n of s){let i=n.spec.x-r,a=n.pedestalMounted&&n.usingGlb&&i>-64&&i<pe;if(n.root.visible=a,!a)continue;let o=e.beacons[n.spec.id],s=!!(p&&p.includes(n.spec.region)),c=(o?.sonarRevealedSec??0)>0;if(f||(n.headPivot.rotation.y+=m*(s?1.85:.45),s&&(n.beamPivot.rotation.y=u*.72+n.spec.x*.17)),n.beamPivot.visible=s,n.echoBeam.visible=c&&!s,n.echoBeam.visible){let e=.75+.25*Math.sin(u*7);n.echoBeam.scale.set(e,1,e)}n.coreMesh&&n.coreMesh.material instanceof t&&(n.coreMesh.material.emissiveIntensity=s?2.1:c?1.35:.95);let l=f?1:.9+.12*Math.sin(u*(s?3.2:1.8)+n.spec.x*.05);n.glowMat.opacity=(s?.86:c?.68:.5)*l;let d=(s?4.6:3.6)*l;n.glowSprite.scale.set(d,d,1)}for(let t of d){let n=e.hotspots[t.spec.id],i=!!(n&&n.respawnRemainingSec<=0),a=t.spec.x-r,o=t.usingGlb&&i&&a>-64&&a<pe;if(t.root.visible=o,!o||!n)continue;let s=n.sonarChargedSec>0,c=n.sonarRevealedSec>0;f||(t.modelSlot.position.y=Math.sin(u*2+t.bobOffset)*.12,t.modelSlot.rotation.y+=m*(s?.75:.28),t.modelSlot.rotation.z=Math.sin(u*1.55+t.bobOffset)*.06);let l=f?.85:.72+.28*Math.sin(u*(s?6:2.6)+t.bobOffset);t.glintMat.opacity=s?.94:.56*l;let d=s?1.25*l:.95+.15*l;t.glintMesh.scale.set(1.65*d,.36*d,.95*d),t.echoBeam.visible=c||s}let h=0;for(let e of g){let t=e.spec.x-r,n=t>-64&&t<pe;if(e.root.visible=n,!n)continue;let i=Math.cos(e.spec.rotY),a=Math.sin(e.spec.rotY);ze.setFromAxisAngle(He,e.spec.rotY);for(let t=0;t<re.length;t++){let n=re[t],r=0,o=.85;if(!f){let n=(u*.42+t*.34+e.spec.x*.03)%1;r=(n-.5)*3.4,o=.55+.55*Math.sin(n*Math.PI)}let s=e.spec.x+r*i+n*a,c=e.spec.z-r*a+n*i;Le.set(s,.09,c),Be.set(o,1,.9+.15*o),Z.compose(Le,ze,Be),D.setMatrixAt(h,Z),D.setColorAt(h,e.streakBaseColor),h++}}D.count=h,D.visible=h>0,h>0&&(D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0));let _=e.creature,v=!!(_.active&&_.spec&&Math.abs(_.x-r)<106);if(A.visible=v,Ee.visible=v&&_.wakeTrail.length>0,v&&_.spec){j!==_.spec.modelKind&&(j=_.spec.modelKind,se(A,!1),A.clear(),M=null,Te.color.set(_.spec.accentHex)),fe(_.spec.modelKind);let e=0;if(M&&M.kind===_.spec.modelKind){let t=xe(M,u,f);e=t.heaveY,M.pivot.rotation.set(t.rollX,0,t.pitchZ)}A.position.set(_.x,e,_.z),A.rotation.y=_.heading,A.updateMatrixWorld(!0);let t=Math.min(H,_.wakeTrail.length);Ee.count=t;for(let e=0;e<t;e++){let n=_.wakeTrail[e],r=.65+(e+1)/t*1;Le.set(n.x,.09,n.z),Be.set(r,1,r),Z.compose(Le,Re,Be),Ee.setMatrixAt(e,Z)}Ee.instanceMatrix.needsUpdate=!0}if(Oe.visible&&Ae>0){if(ke+=m,ke>=Ae)Oe.visible=!1,De.opacity=0;else{let e=ke/Ae,t=Math.max(1.2,e*je);Oe.scale.set(t,t,1),De.opacity=(1-e)*.72}}let y=0;for(let e=0;e<V;e++){let t=Fe[e];if(!t.active)continue;if(t.age+=m,t.age>=t.maxAge){t.active=!1;continue}t.vy-=9.5*m,t.x+=t.vx*m,t.y=Math.max(.1,t.y+t.vy*m),t.z+=t.vz*m;let n=1-t.age/t.maxAge,r=Math.max(.05,t.scale*n);Le.set(t.x,t.y,t.z),Be.set(r,r,r),Z.compose(Le,Re,Be),Pe.setMatrixAt(y,Z),Pe.setColorAt(y,t.color),y++}Pe.count=y,y>0&&(Pe.instanceMatrix.needsUpdate=!0,Pe.instanceColor&&(Pe.instanceColor.needsUpdate=!0))}function Je(){return{mounted:b!==null,visibleBeacons:s.filter(e=>e.root.visible).length,visibleHotspots:d.filter(e=>e.root.visible).length,visibleGates:g.filter(e=>e.root.visible).length,creatureVisible:A.visible,loadedGlbKeys:Array.from(v)}}function Ye(){ce=!0,se(o,!0);for(let e of B.values())e.then(e=>{e&&se(e,!1,{forceShared:!0})});B.clear(),z.clear(),M=null,b=null,x.dispose(),S.dispose(),C.dispose(),w.dispose(),ne.dispose(),ee?.dispose(),k?.dispose(),Y.dispose(),Te.dispose(),we?.dispose(),Oe.geometry.dispose(),De.dispose(),Me.dispose(),Ne.dispose()}return{root:o,update:qe,handleEvents:Ke,getStats:Je,dispose:Ye}}var Te=96,Ee=4,De=2,Oe=8,ke=2,Ae={coral_reef_razor:new URL(new URL(`coral_reef_razor-nv7Ijh3A.glb`,import.meta.url).href,``+import.meta.url).href,wreck_powder_keg:new URL(new URL(`wreck_powder_keg-BGtoKErg.glb`,import.meta.url).href,``+import.meta.url).href,shock_jelly_cluster:new URL(new URL(`shock_jelly_cluster-ChR9uQQk.glb`,import.meta.url).href,``+import.meta.url).href,flotsam_crate:new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href},je=F(e=>{let t=Ae[e];if(!t)return Promise.resolve(null);let n=ae({priority:`low`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;L(n),N(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function Me(e,n={}){let r=n.skinned?fe(e):e.clone(!0);L(r);let i=[];return r.traverse(e=>{if(e instanceof g&&(e.frustumCulled=!1),!(e instanceof O))return;let r=Array.isArray(e.material)?e.material:[e.material],a=!1,o=r.map(e=>{if(n.cloneMaterialName&&e instanceof t&&(e.name===n.cloneMaterialName||e.name.startsWith(n.cloneMaterialName))){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},i.push(t),a=!0,t}if(typeof n.clampMetallic==`number`&&e instanceof t&&e.metalness>n.clampMetallic){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.metalness=n.clampMetallic,t.roughness=Math.max(.55,t.roughness),a=!0,t}return e});a&&(e.material=Array.isArray(e.material)?o:o[0])}),{group:r,emissiveMaterials:i}}function Ne(e){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSeed:{value:e}},vertexShader:`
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
    `})}function Pe(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSpin:{value:1},uTint:{value:new _(0xffffff)},uEyeRatio:{value:M/18},uSlingshotArmed:{value:0}},vertexShader:`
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
    `})}function Ie(e,t){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uColorA:{value:new _(e)},uColorB:{value:new _(t)}},vertexShader:`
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
    `})}function Z(e={}){let r=new i;r.name=`sea-hazards-3d-root`,r.visible=!1;let a=!1,o=!1,c=!1,u=new Set,p=new m(2,2),h=new d(.55,1,28),g=new S(1,24),v=new l(.22,0),y=ce.map((e,t)=>{let n=new i;n.name=`coral-reef-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`coral-reef-glb-${e.id}`,a.rotation.y=e.rotY,a.scale.setScalar(1.22),n.add(a);let o=Ne(t*1.73+.4),s=new O(p,o);s.name=`coral-reef-foam-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.052,s.scale.setScalar(e.radius*1.15),s.renderOrder=3,s.castShadow=!1,s.receiveShadow=!1,n.add(s);let c=Ie(2682840,0xffd858),l=new O(p,c);return l.name=`coral-reef-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.warnFoamRadius*1.02),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,foamMat:o,sonarMesh:l,sonarMat:c,glbMounted:!1}}),w=new Map(y.map(e=>[e.id,e])),T=new i;T.name=`maelstrom-two-zone-overlay`,T.visible=!1;let E=Pe(),te=new O(p,E);te.name=`maelstrom-pull-eye-ring`,te.rotation.x=-Math.PI/2,te.position.y=.062,te.scale.setScalar(18),te.renderOrder=3,te.castShadow=!1,te.receiveShadow=!1,T.add(te),r.add(T);let re=new f({color:5832662,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),D=new O(h,re);D.name=`maelstrom-slingshot-flash`,D.rotation.x=-Math.PI/2,D.position.y=.14,D.visible=!1,D.renderOrder=5,r.add(D);let k=-1,ie=.72,N=de.map((e,t)=>{let n=new i;n.name=`fog-keg-${e.id}`,n.position.set(e.baseX,0,e.baseZ);let a=new i;a.name=`fog-keg-glb-${e.id}`,a.scale.setScalar(1.28),n.add(a);let o=Ie(0xff8e46,0xffe27a),s=new O(p,o);return s.name=`fog-keg-sonar-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.06,s.scale.setScalar(e.radius*1.32),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,group:n,glbSlot:a,sonarMesh:s,sonarMat:o,fuseMaterials:[],bobPhase:t*1.13,glbMounted:!1}}),ae=new Map(N.map(e=>[e.id,e])),oe=new n(.58,.54,1.18,12),P=new n(.62,.62,.12,12),F=new l(.2,0),I=new t({color:0xc92c28,roughness:.56,metalness:.14}),R=new t({color:3879984,roughness:.62,metalness:.24}),z=Array.from({length:3},(e,n)=>{let a=new i;a.name=`boss-arena-keg-${n}`,a.visible=!1;let o=new i;o.name=`boss-arena-keg-glb-${n}`,o.scale.setScalar(1.45),a.add(o);let s=new i;s.name=`boss-arena-keg-fallback-${n}`;let c=new O(oe,I);c.position.y=.42;let l=new O(P,R);l.position.y=.72;let u=new O(P,R);u.position.y=.16;let d=new t({color:0xffd268,emissive:new _(0xff6b2c),emissiveIntensity:1.4,roughness:.35,metalness:.05}),f=new O(F,d);f.position.y=1.12,s.add(c,l,u,f),L(s),o.add(s);let m=Ie(0xff5240,0xffd268),h=new O(p,m);return h.name=`boss-arena-keg-ring-${n}`,h.rotation.x=-Math.PI/2,h.position.y=.075,h.scale.setScalar(2.45),h.renderOrder=4,h.castShadow=!1,h.receiveShadow=!1,a.add(h),r.add(a),{group:a,glbSlot:o,fallbackGroup:s,fuseMat:d,fuseMaterials:[],ringMesh:h,ringMat:m,bobPhase:n*1.47,glbMounted:!1}}),le=new m(2.2,2.2),ue=Array.from({length:Ee},(e,t)=>{let n=new i;n.name=`keg-explosion-${t}`,n.visible=!1;let a=new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uOpacity:{value:0}},vertexShader:`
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
      `}),o=new O(le,a);o.rotation.x=-Math.PI/2,o.position.y=.18,o.renderOrder=6;let c=new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
      `}),l=new O(le,c);return l.rotation.x=-Math.PI/2,l.position.y=.12,l.renderOrder=5,n.add(o,l),r.add(n),{active:!1,age:0,scaleMult:1,duration:.78,group:n,flashMat:a,splashMat:c,flashMesh:o,splashMesh:l}}),fe=Array.from({length:De},(e,t)=>{let n=new Float32Array(27),i=new x;i.setAttribute(`position`,new ne(n,3));let a=new b({color:6224127,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new ee(i,a);o.name=`shock-jelly-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6;let s=new f({color:8841471,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),c=new O(h,s);return c.name=`shock-jelly-chain-ring-${t}`,c.rotation.x=-Math.PI/2,c.position.y=.16,c.visible=!1,c.renderOrder=6,r.add(o,c),{active:!1,age:0,duration:.45,fromX:0,fromZ:0,targetX:0,targetZ:0,positions:n,geom:i,lineMat:a,line:o,impactMat:s,impactRing:c}}),pe=Array.from({length:ke},(e,t)=>{let n=new f({color:0xe6fbff,transparent:!0,opacity:0,side:2,depthWrite:!1}),i=new O(h,n);return i.name=`coral-reef-block-splash-${t}`,i.rotation.x=-Math.PI/2,i.position.y=.22,i.visible=!1,i.renderOrder=5,r.add(i),{active:!1,age:0,duration:.48,mat:n,mesh:i}}),V=j.map((e,t)=>{let n=new i;n.name=`fog-salvage-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`fog-salvage-crate-${e.id}`,n.add(a);let o=new f({color:0xffdf7a,transparent:!0,opacity:.42,blending:2,depthWrite:!1}),s=new O(v,o);s.name=`fog-salvage-lid-glint-${e.id}`,s.scale.set(1.15,.22,.58),s.position.set(0,.8,0),s.renderOrder=4,a.add(s);let c=Ie(5436104,0xffe478),l=new O(p,c);return l.name=`fog-salvage-sonar-${e.id}`,l.rotation.x=-Math.PI/2,l.position.y=.062,l.scale.setScalar(e.collectRadius*.52),l.visible=!1,l.renderOrder=4,l.castShadow=!1,l.receiveShadow=!1,n.add(l),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,glintMesh:s,glintMat:o,sonarMesh:l,sonarMat:c,bobPhase:t*2.17+.5,glbMounted:!1}}),H=new Map(V.map(e=>[e.id,e])),me=B.map((e,t)=>{let n=new i;n.name=`shock-jelly-${e.id}`,n.position.set(e.centerX,0,e.centerZ);let a=new i;a.name=`shock-jelly-glb-${e.id}`,a.scale.setScalar(1.18),n.add(a);let o=Fe(),s=new O(p,o);return s.name=`shock-jelly-ring-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.062,s.scale.setScalar(e.radius*.86),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,index:t,radius:e.radius,group:n,glbSlot:a,ringMesh:s,ringMat:o,pulseMaterials:[],bobPhase:t*1.47,glbMounted:!1,mixerRoot:null,mixer:null,idleAction:null,shockAction:null,activeClip:null,mixerTime:0}}),U=new Map(me.map(e=>[e.id,e])),W=new _,G=new _(4411360),K=new _(4650751),he=new _(4388607),ge=new _(9329919),_e=new _(0xff9a34),ve=new _(0xffe46b);function ye(){if(a)return!0;let t=e.getSeaDynamicGroup?.();return t?(t.add(r),a=!0,!0):!1}function be(){c||o||(c=!0,je.load(`coral_reef_razor`).then(e=>{if(e&&!o){u.add(`coral_reef_razor`);for(let t of y){if(t.glbMounted)continue;let n=Me(e.scene);t.glbSlot.add(n.group),t.glbMounted=!0}}}),je.load(`wreck_powder_keg`).then(e=>{if(e&&!o){u.add(`wreck_powder_keg`);for(let t of N){if(t.glbMounted)continue;let n=Me(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`});t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}for(let t of z){if(t.glbMounted)continue;let n=Me(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`,clampMetallic:.26});t.fallbackGroup.visible=!1,t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}}}),je.load(`flotsam_crate`).then(e=>{if(e&&!o){u.add(`flotsam_crate`);for(let t of V){if(t.glbMounted)continue;let n=Me(e.scene,{clampMetallic:.3});n.group.name=`fog-salvage-flotsam-crate-${t.id}`,n.group.scale.setScalar(1.38),n.group.position.set(0,.08,0),t.glbSlot.add(n.group),t.glbMounted=!0}}}),je.load(`shock_jelly_cluster`).then(e=>{if(!e||o)return;u.add(`shock_jelly_cluster`);let t=e.animations.find(e=>e.name===`Idle_Pulse`)??e.animations.find(e=>/idle/i.test(e.name))??e.animations[0]??null,n=e.animations.find(e=>e.name===`Shock_Burst`)??e.animations.find(e=>/shock/i.test(e.name))??e.animations[1]??null;for(let r of me){if(r.glbMounted)continue;let i=Me(e.scene,{cloneMaterialName:`Mat_JellyPulseEmissive`,skinned:!0});if(r.glbSlot.add(i.group),r.pulseMaterials.push(...i.emissiveMaterials),r.glbMounted=!0,t){let e=new C(i.group),a=e.clipAction(t);a.setLoop(A,1/0),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.time=t.duration>0?r.index*.47%t.duration:0,a.play();let o=null;n&&n!==t&&(o=e.clipAction(n),o.setLoop(A,1/0),o.enabled=!0,o.setEffectiveTimeScale(1),o.setEffectiveWeight(0)),e.update(0),r.mixerRoot=i.group,r.mixer=e,r.idleAction=a,r.shockAction=o,r.activeClip=`Idle_Pulse`,r.mixerTime=0}}}))}let q=0,J=0,Y=0,X=0,xe=0,Se=0,Ce=0,we=0,Ae=0;function Z(e,t,n){let r=ue.find(e=>!e.active)??ue[0];r.active=!0,r.age=0,r.scaleMult=typeof n==`number`&&Number.isFinite(n)&&n>0?Math.max(.6,Math.min(2.2,n/5.5)):1,r.group.position.set(e,0,t),r.group.visible=!0}function Re(e,t){k=0,D.position.set(e,.14,t),D.visible=!0}function ze(e,t){let n=e.targetX-e.fromX,r=e.targetZ-e.fromZ,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=Oe;i++){let c=i/Oe,l=Math.sin(c*Math.PI),u=i===0||i===Oe?0:Math.sin(i*7.3+t*38)*.85*l,d=.42+l*.95+Math.cos(i*5.1+t*29)*.22*l,f=i*3;s[f]=e.fromX+n*c+a*u,s[f+1]=d,s[f+2]=e.fromZ+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function Be(e,t,n,r){let i=fe.find(e=>!e.active)??fe[0];i.active=!0,i.age=0,i.fromX=e,i.fromZ=t,i.targetX=n,i.targetZ=r,ze(i,0),i.line.visible=!0,i.lineMat.opacity=.96,i.impactRing.position.set(n,.16,r),i.impactRing.scale.setScalar(.9),i.impactRing.visible=!0,i.impactMat.opacity=.88}function Ve(e,t){let n=pe.find(e=>!e.active)??pe[0];n.active=!0,n.age=0,n.mesh.position.set(e,.22,t),n.mesh.scale.setScalar(.8),n.mesh.visible=!0,n.mat.opacity=.82}function He(e){if(o)return;if(!e.aboard){r.visible=!1;return}if(!ye())return;be(),r.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),i=e.boatX,a=e.boatZ,s=e.snapshot;q=0,J=0;let c=e.suppressReefsWithin;for(let e=0;e<s.coralReefs.length;e++){let n=s.coralReefs[e],r=w.get(n.id);if(!r)continue;let a=!(c&&Math.hypot(n.x-c.x,n.z-c.z)<=c.radius)&&Math.abs(n.x-i)<=Te;if(r.group.visible=a,a){q++,r.foamMat.uniforms.uTime.value=t;let e=n.sonarRevealedSec>0;if(r.sonarMesh.visible=e,e){J++;let e=Math.min(1,n.sonarRevealedSec/2.2);r.sonarMat.uniforms.uTime.value=t,r.sonarMat.uniforms.uIntensity.value=e*.76}}}let l=e.maelstrom,u=!!(l&&l.active&&!l.consumed&&Math.abs(l.x-i)<=120);if(T.visible=u,u&&l){T.position.set(l.x,0,l.z);let n=l.pullRadius&&l.pullRadius>0?l.pullRadius:18,r=l.radius>0?l.radius:M;te.scale.setScalar(n),E.uniforms.uTime.value=t,E.uniforms.uSpin.value=l.spinDirection===-1?-1:1,E.uniforms.uEyeRatio.value=Math.max(.12,Math.min(.65,r/n)),E.uniforms.uSlingshotArmed.value=+!!s.maelstrom.slingshotArmed;let o=Math.hypot(i-l.x,a-l.z),c=e.tempestCompassEquipped&&o<=28&&l.plannedOutcome?l.plannedOutcome===`pirate_ambush`?0xff5263:0xffe066:0xffffff;E.uniforms.uTint.value.setHex(c)}if(k>=0){if(k+=n,k>=ie)k=-1,D.visible=!1;else{let e=k/ie,t=2.6+e*8.4;D.scale.set(t,t,1),re.opacity=(1-e)*(1-e)*.85}}Y=0,xe=0;for(let n=0;n<s.powderKegs.length;n++){let r=s.powderKegs[n],o=ae.get(r.id);if(!o)continue;let c=r.active&&Math.abs(r.x-i)<=Te;if(o.group.visible=c,c){Y++,o.group.position.set(r.x,0,r.z);let n=Math.hypot(i-r.x,a-r.z),s=r.sonarRevealedSec>0,c=s?Math.min(1,r.sonarRevealedSec/2.2):0,l=Math.max(0,Math.min(1,1-(n-10)/14));e.reducedMotion||(o.glbSlot.position.y=Math.sin(t*2.4+o.bobPhase)*.08,o.glbSlot.rotation.x=Math.sin(t*1.7+o.bobPhase)*.09,o.glbSlot.rotation.z=Math.cos(t*1.5+o.bobPhase)*.11,o.glbSlot.rotation.y=t*.28+o.bobPhase);let u=.5+.5*(.5+.5*Math.sin(t*(s?10:5.2)+o.bobPhase)),d=(.45+l*.65+c*1.35)*u;for(let e=0;e<o.fuseMaterials.length;e++){let t=o.fuseMaterials[e];t.emissive.copy(s?ve:_e),t.emissiveIntensity=d}o.sonarMesh.visible=s,s&&(xe++,o.sonarMat.uniforms.uTime.value=t,o.sonarMat.uniforms.uIntensity.value=c*.62)}}X=0;let d=e.bossArenaKegs;for(let n=0;n<z.length;n++){let r=z[n],i=null;if(d){let e=0;for(let t=0;t<d.length;t++)if(d[t].active){if(e===n){i=d[t];break}e++}}if(!i){r.group.visible=!1;continue}X++,r.group.visible=!0,r.group.position.set(i.x,0,i.z),e.reducedMotion||(r.glbSlot.position.y=Math.sin(t*2.8+r.bobPhase)*.09,r.glbSlot.rotation.x=Math.sin(t*1.9+r.bobPhase)*.11,r.glbSlot.rotation.z=Math.cos(t*1.7+r.bobPhase)*.12,r.glbSlot.rotation.y=t*.38+r.bobPhase);let a=.65+.35*Math.sin(t*8.5+r.bobPhase);r.fuseMat.emissiveIntensity=1.2+a*1.1;for(let e=0;e<r.fuseMaterials.length;e++)r.fuseMaterials[e].emissive.copy(_e),r.fuseMaterials[e].emissiveIntensity=1.1+a*1.1;r.ringMesh.visible=!0,r.ringMat.uniforms.uTime.value=t,r.ringMat.uniforms.uIntensity.value=.42+a*.24}for(let e=0;e<ue.length;e++){let t=ue[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}let r=t.age/t.duration,i=1-(1-r)*(1-r);t.flashMesh.scale.setScalar((1.2+i*4.8)*t.scaleMult),t.flashMat.uniforms.uOpacity.value=Math.max(0,(1-r*1.35)*.86),t.splashMesh.scale.setScalar((1.4+i*6.5)*t.scaleMult),t.splashMat.uniforms.uProgress.value=r,t.splashMat.uniforms.uOpacity.value=Math.sin(r*Math.PI)*.8}for(let r=0;r<fe.length;r++){let i=fe[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1,i.impactRing.visible=!1;continue}let a=i.age/i.duration;e.reducedMotion||ze(i,t+r*.37);let o=Math.max(0,1-a*a);i.lineMat.opacity=o*.95,i.impactRing.scale.setScalar(.9+a*3.8),i.impactMat.opacity=o*.82}for(let e=0;e<pe.length;e++){let t=pe[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.mesh.visible=!1;continue}let r=t.age/t.duration;t.mesh.scale.setScalar(.8+r*3.2),t.mat.opacity=(1-r)*.8}Se=0,Ce=0;for(let n=0;n<s.salvageNodes.length;n++){let r=s.salvageNodes[n],a=H.get(r.id);if(!a)continue;let o=r.active&&Math.abs(r.x-i)<=Te;if(a.group.visible=o,o){Se++,e.reducedMotion||(a.glbSlot.position.y=Math.sin(t*2+a.bobPhase)*.08,a.glbSlot.rotation.x=Math.sin(t*1.35+a.bobPhase)*.07,a.glbSlot.rotation.z=Math.cos(t*1.2+a.bobPhase)*.08,a.glbSlot.rotation.y=Math.sin(t*.35+a.bobPhase)*.32+a.bobPhase);let n=.5+.5*Math.sin(t*3.1+a.bobPhase);a.glintMat.opacity=.3+n*.18,a.glintMesh.scale.set(1.08+n*.14,.2+n*.05,.54+n*.08);let i=r.sonarRevealedSec>0;if(a.sonarMesh.visible=i,i){Ce++;let e=Math.min(1,r.sonarRevealedSec/2.2);a.sonarMat.uniforms.uTime.value=t,a.sonarMat.uniforms.uIntensity.value=e*.68}}}we=0,Ae=0;for(let r=0;r<s.shockJellies.length;r++){let a=s.shockJellies[r],o=U.get(a.id);if(!o)continue;let c=Math.abs(a.x-i)<=Te;if(o.group.visible=c,o.mixer&&o.idleAction){let e=a.phase===`shock`&&o.shockAction?`Shock_Burst`:`Idle_Pulse`;if(o.activeClip!==e){let t=o.activeClip===`Shock_Burst`?o.shockAction:o.idleAction,n=e===`Shock_Burst`?o.shockAction:o.idleAction;n&&(n.reset(),n.enabled=!0,n.setEffectiveTimeScale(1),n.setEffectiveWeight(1),n.play(),t&&t!==n&&t.crossFadeTo(n,.22,!1)),o.activeClip=e}c&&n>0&&(o.mixer.update(n),o.mixerTime+=n)}if(c){if(we++,o.group.position.set(a.x,0,a.z),a.phase===`idle`)o.ringMesh.visible=!1;else{o.ringMesh.visible=!0,Ae++;let e=a.phase===`shock`?o.radius*.96:o.radius*.86;o.ringMesh.scale.setScalar(e),o.ringMat.uniforms.uTime.value=t,o.ringMat.uniforms.uPhaseMode.value=Le(a.phase),o.ringMat.uniforms.uProgress.value=a.phaseProgress}if(!e.reducedMotion){let e=a.phase===`shock`?4.8:a.phase===`telegraph`?3.2:1.7;o.glbSlot.position.y=Math.sin(t*e+o.bobPhase)*.08,o.glbSlot.rotation.y=t*.35+o.bobPhase}let n=.48;if(a.phase===`idle`)W.copy(G),n=.48+.14*Math.sin(t*2.2+o.bobPhase);else if(a.phase===`telegraph`)W.copy(K),n=1.55+1.25*(.5+.5*Math.sin(t*14));else{let e=.5+.5*Math.sin(t*18+o.bobPhase);W.copy(he).lerp(ge,e),n=2.75+.65*Math.sin(t*22)}for(let e=0;e<o.pulseMaterials.length;e++){let t=o.pulseMaterials[e];t.emissive.copy(W),t.emissiveIntensity=n}}}}function Ue(){let e=me.map(e=>e.activeClip??`unloaded`),t=0;for(let e=0;e<V.length;e++)V[e].glbMounted&&t++;return{mounted:a,visibleReefs:q,visibleReefSonarRings:J,visibleKegs:Y,visibleBossKegs:X,visibleKegSonarRings:xe,visibleSalvage:Se,salvageUsingCrateGlbCount:t,visibleSalvageSonarRings:Ce,visibleJellies:we,visibleJellyRings:Ae,maelstromOverlayVisible:T.visible,loadedGlbKeys:Array.from(u),shockJellyActiveClips:e,shockJellyClips:e,shockJellyMixerTimes:me.map(e=>Number(e.mixerTime.toFixed(4)))}}function We(){o=!0;for(let e of me)e.mixer&&=(e.mixer.stopAllAction(),e.mixerRoot&&e.mixer.uncacheRoot(e.mixerRoot),null);r.parent?.remove(r),se(r),p.dispose(),h.dispose(),le.dispose(),g.dispose(),v.dispose(),oe.dispose(),P.dispose(),F.dispose(),I.dispose(),R.dispose(),a=!1}return{root:r,update:He,triggerKegExplosion:Z,triggerMaelstromSlingshotFlash:Re,triggerShockJellyChain:Be,triggerCoralReefBlockSplash:Ve,getStats:Ue,dispose:We}}function Le(e){return e===`shock`?2:1}var Re=new URL(new URL(`giant_kraken_rig-jTT1r3fO.glb`,import.meta.url).href,``+import.meta.url).href,ze=new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,Be=new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href,Ve=new URL(new URL(`abyssal_rammer-Bs9vOHyA.glb`,import.meta.url).href,``+import.meta.url).href,He=4,Ue=2,We=12,Ge=16,Ke=64,qe=13.8,Je=.61,Ye=.75,Xe={giant_kraken_rig:Re,giant_kraken_whip:ze,giant_kraken_grab:Be,abyssal_rammer:Ve},Ze=F(e=>{let t=Xe[e];if(!t)return Promise.resolve(null);let n=ae({priority:`normal`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;L(n),N(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function Qe(e){let n=fe(e.scene);L(n);let r=[],i=new Map;n.traverse(e=>{if(e instanceof g&&(e.frustumCulled=!1),!(e instanceof O))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity},r.push(t);let n=i.get(t.name);return n?n.push(t):i.set(t.name,[t]),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let a=new C(n),o=new Map,s=new Map;for(let t=0;t<e.animations.length;t++){let n=e.animations[t],r=a.clipAction(n);o.set(n.name,r),s.set(n.name,Math.max(.05,n.duration))}return{root:n,mixer:a,actions:o,clipDurations:s,materials:r,materialsByName:i,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function Q(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(D,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(A,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function $e(e,t=.06){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function et(e,t){e&&(t<=0||(e.mixer.update(t),e.clipElapsed+=t,e.mixerTime+=t))}function tt(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*Math.max(0,Math.min(1,n))}function nt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
    `})}function rt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uImpact:{value:0}},vertexShader:`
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
    `})}function it(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uCharging:{value:0}},vertexShader:`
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
    `})}function at(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `})}function ot(r={}){let s=new i;s.name=`sea-monsters-3d-root`,s.visible=!1;let c=!1,l=!1,u=!1,p=!1,g=!1,v=!1,y=!1,b=!1,x=!1,C=!1,w=new m(2,2),T=new m(1,1),E=new e(.42,12,10),ee=new d(.48,1,24),te=new n(.42,.58,1.1,14),ne=new e(.46,14,10),re=new S(1,24),k=new o(.32,1),ie=new t({color:0xffffff,roughness:.42,metalness:0,emissive:5022910,emissiveIntensity:.34,transparent:!0,opacity:.88}),A=new h(k,ie,Ke);A.name=`monster-3d-splash-pool`,A.castShadow=!1,A.receiveShadow=!1,A.frustumCulled=!1,A.renderOrder=5,s.add(A);let j=Array.from({length:Ke},()=>({active:!1,age:0,duration:.65,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13.5,baseScale:1,rotY:0,rotX:0,rotSpeed:2})),M=new a,N=new _,ae=0,oe=0,P=0,F=1337;function I(){return F=F*1664525+0x3c6ef35f>>>0,F/0xffffffff}function L(e){M.position.set(0,-100,0),M.rotation.set(0,0,0),M.scale.set(0,0,0),M.updateMatrix(),A.setMatrixAt(e,M.matrix)}N.setHex(0xedfaff);for(let e=0;e<Ke;e++)L(e),A.setColorAt(e,N);A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0);function ce(e,t,n,r,i,a,o,s,c,l){let u=-1;for(let e=0;e<Ke;e++){let t=(ae+e)%Ke;if(!j[t].active){u=t;break}}u<0&&(u=ae),ae=(u+1)%Ke;let d=j[u];d.active=!0,d.age=0,d.duration=s,d.x=e,d.y=t,d.z=n,d.vx=r,d.vy=i,d.vz=a,d.gravity=c,d.baseScale=o,d.rotY=I()*Math.PI*2,d.rotX=I()*Math.PI,d.rotSpeed=(I()-.5)*6.5,N.setHex(l),A.setColorAt(u,N),A.instanceColor&&(A.instanceColor.needsUpdate=!0),M.position.set(e,Math.max(.06,t),n),M.rotation.set(d.rotX,d.rotY,0);let f=o*.72;M.scale.set(f,f*1.12,f),M.updateMatrix(),A.setMatrixAt(u,M.matrix),A.instanceMatrix.needsUpdate=!0,P++}function R(e,t){return e===`ink`?t<.45?3873382:t<.75?0xb83696:0xdcf7ff:e===`whip`?t<.65?0xf0fcff:t<.88?0x9cf5ff:0xff7ae0:e===`hit`?t<.55?0xffe06b:0xeefbff:e===`bubble`?t<.6?9369599:0xeafcff:t<.65?0xf2fcff:9039103}function z(e,t,n,r,i=3.2,a=5.4,o=1,s=.6){for(let c=0;c<n;c++){let l=c/Math.max(1,n)*Math.PI*2+I()*.65,u=I()*s,d=i*(.45+I()*.85),f=a*(.65+I()*.55),p=r===`bubble`?7.5:13.5,m=(r===`bubble`?.85:.62)+I()*.34,h=o*(.65+I()*.65);ce(e+Math.cos(l)*u,.15+I()*.25,t+Math.sin(l)*u,Math.cos(l)*d,f,Math.sin(l)*d,h,m,p,R(r,I()))}}function le(e,t,n,r){let i=n-e,a=r-t,o=Math.max(1,Math.hypot(i,a)),s=-a/o,c=i/o;for(let n=0;n<6;n++){let r=.16+n/5*.8,o=e+i*r,l=t+a*r;for(let e=-1;e<=1;e+=2){let t=e*(1.6+I()*1.9);ce(o+s*e*.35,.18,l+c*e*.35,s*t+(I()-.5)*.9,5.2+I()*2.8,c*t+(I()-.5)*.9,1.05+I()*.55,.72+I()*.26,13.8,R(`whip`,I()))}}}function ue(e){let t=0,n=!1;for(let r=0;r<Ke;r++){let i=j[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,L(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.65*e;let t=i.age/i.duration,a=t<.16?.5+t/.16*.5:Math.max(0,1-(t-.16)/.84),o=i.baseScale*a,s=o*(.92+Math.max(-.22,Math.min(.65,i.vy*.085))),c=o*(1+t*.28);M.position.set(i.x,Math.max(.05,i.y),i.z),M.rotation.set(i.rotX,i.rotY,0),M.scale.set(c,Math.max(.01,s),c*.88),M.updateMatrix(),A.setMatrixAt(r,M.matrix),n=!0}t++}}oe=t,n&&(A.instanceMatrix.needsUpdate=!0)}let B=new i;B.name=`giant-kraken-encounter-3d`,B.visible=!1,s.add(B);let de=nt(),fe=new O(w,de);fe.name=`kraken-ink-circle`,fe.rotation.x=-Math.PI/2,fe.position.y=.042,fe.scale.setScalar(22),fe.renderOrder=2,fe.castShadow=!1,fe.receiveShadow=!1,B.add(fe);let pe=new i;pe.name=`kraken-glb-holder`,pe.scale.setScalar(1.18),B.add(pe);let V=new i;V.name=`kraken-grab-tentacle-world`,V.visible=!1,s.add(V);let H=new i;H.name=`kraken-grab-glb-holder`,H.scale.setScalar(1.36),V.add(H);let me=at(),U=new O(w,me);U.name=`kraken-grab-warn-ring`,U.rotation.x=-Math.PI/2,U.position.y=.08,U.scale.setScalar(3.2),U.renderOrder=4,V.add(U);let W=null,G=null,K=Array.from({length:Ue},(e,t)=>{let n=new i;return n.name=`kraken-whip-arm-${t}`,n.visible=!1,s.add(n),{holder:n,rig:null,action:null,clipDuration:1.5,assignedLineId:null,wasResolved:!1,slamNorm:0,playingPostSlam:!1,lastStartX:0,lastStartZ:0,lastEndX:0,lastEndZ:14}}),he=Array.from({length:He},(e,t)=>{let n=rt(),r=new O(T,n);return r.name=`kraken-whip-strip-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.075,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,s.add(r),{mesh:r,mat:n}}),ge=new i;ge.name=`abyssal-rammer-encounter-3d`,ge.visible=!1,s.add(ge);let _e=new i;_e.name=`rammer-glb-holder`,_e.scale.setScalar(1.22),ge.add(_e);let ve=at(),ye=new O(w,ve);ye.name=`rammer-stun-crit-ring`,ye.rotation.x=-Math.PI/2,ye.position.y=.082,ye.scale.setScalar(5.8),ye.visible=!1,ye.renderOrder=4,ge.add(ye);let be=it(),q=new O(T,be);q.name=`rammer-charge-lane`,q.rotation.x=-Math.PI/2,q.position.y=.075,q.visible=!1,q.renderOrder=4,q.castShadow=!1,q.receiveShadow=!1,s.add(q);let J=null,Y=Array.from({length:We},(e,n)=>{let r=new t({color:2500912,emissive:0xffa638,emissiveIntensity:.9,roughness:.45,metalness:.22}),i=new O(E,r);return i.name=`monster-cannonball-${n}`,i.visible=!1,i.castShadow=!1,i.receiveShadow=!1,s.add(i),{mesh:i,mat:r}}),X=Array.from({length:Ge},(e,t)=>{let n=new f({color:0xdff8ff,transparent:!0,opacity:0,side:2,depthWrite:!1}),r=new O(ee,n);return r.name=`monster-impact-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.12,r.visible=!1,r.renderOrder=5,s.add(r),{mesh:r,mat:n}}),xe=new i;xe.name=`monster-trophy-buoy-3d`,xe.visible=!1;let Se=new t({color:0xffc842,emissive:3600588,emissiveIntensity:.55,roughness:.36,metalness:.24}),Ce=new t({color:2286796,emissive:4784110,emissiveIntensity:1.25,roughness:.25,metalness:.12}),we=new O(te,Se);we.position.y=.45;let Te=new O(ne,Ce);Te.position.y=1.12;let Ee=new f({color:5701600,transparent:!0,opacity:.55,side:2,depthWrite:!1,blending:2}),De=new O(re,Ee);De.rotation.x=-Math.PI/2,De.position.y=.08,De.scale.setScalar(2.6),De.renderOrder=4,xe.add(we,Te,De),s.add(xe);let Oe=new _(0xfff2c2),ke=new _,Ae=!1,je=0,Me=!1,Ne=0,Pe=0,Fe=!1,Ie=!1,Z=0,Le=0,Re=0,ze=!1,Be=0,Ve=!1,Xe=null,ot=0,st=!1,ct=0,lt=0,ut=new Set,dt=new Set;function ft(){if(c)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(s),c=!0,!0):!1}function pt(){!u&&!l&&(u=!0,Ze.load(`giant_kraken_rig`).then(e=>{if(!e||l)return;let t=Qe(e);W=t,pe.add(t.root),Q(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),y=!0})),!p&&!l&&(p=!0,Ze.load(`giant_kraken_whip`).then(e=>{if(e&&!l){for(let t=0;t<K.length;t++){let n=K[t],r=Qe(e),i=r.actions.get(`Whip_Attack`)??Array.from(r.actions.values())[0]??null;i&&(i.setLoop(D,1),i.clampWhenFinished=!0,i.enabled=!0,i.setEffectiveWeight(1),i.setEffectiveTimeScale(1),i.play(),r.currentClip=i.getClip().name,r.currentAction=i,n.clipDuration=Math.max(.2,i.getClip().duration),r.mixer.setTime(0)),n.rig=r,n.action=i,n.holder.add(r.root)}b=!0}})),!g&&!l&&(g=!0,Ze.load(`giant_kraken_grab`).then(e=>{if(!e||l)return;let t=Qe(e);G=t,H.add(t.root),Q(t,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0}),t.mixer.update(0),x=!0}))}function mt(){v||l||(v=!0,Ze.load(`abyssal_rammer`).then(e=>{if(!e||l)return;let t=Qe(e);J=t,_e.add(t.root),Q(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),C=!0}))}function ht(e,t){if(!e)return;let n=Math.max(0,Math.min(1,t));for(let t=0;t<e.materials.length;t++){let r=e.materials[t],i=typeof r.userData.__baseEmissiveHex==`number`?r.userData.__baseEmissiveHex:0,a=typeof r.userData.__baseEmissiveIntensity==`number`?r.userData.__baseEmissiveIntensity:0;n>.02?(ke.setHex(i).lerp(Oe,n*.82),r.emissive.copy(ke),r.emissiveIntensity=a+n*1.8):(r.emissive.setHex(i),r.emissiveIntensity=a)}}function gt(e,t,n,r,i,a){let o=r-t,s=i-n,c=Math.max(.5,Math.hypot(o,s));e.position.set((t+r)*.5,.075,(n+i)*.5),e.rotation.set(-Math.PI/2,0,0),e.rotation.order=`YXZ`,e.rotation.y=Math.atan2(-o,-s),e.scale.set(a,c,1)}function _t(e,t,n,r,i){let a=r-t,o=i-n,s=Math.max(.65,Math.min(1.85,Math.max(4,Math.hypot(a,o))/qe)),c=Math.max(.88,Math.min(1.38,.5+s*.5));e.position.set(t,0,n),e.rotation.set(0,Math.atan2(a,o),0),e.scale.set(c,c,s)}function vt(){for(let e=0;e<K.length;e++){let t=K[e];t.holder.visible=!1,t.assignedLineId=null,t.wasResolved=!1,t.slamNorm=0,t.playingPostSlam=!1}dt.clear()}let yt=0,bt=0,xt=!1,St=!1,Ct=!1,wt=0,Tt=0,Et=null,Dt=!1;function Ot(e){if(l)return;if(!e.aboard){s.visible=!1,Dt=!1,Ae=!1,ze=!1,Me=!1,Ve=!1,Z=0,Ie=!1,Fe=!1,vt();return}if(!ft())return;let t=e.snapshot;(t.active||e.playerX>=110)&&(pt(),mt());let n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.reducedMotion?0:e.elapsedSec;ue(n);let i=K.some(e=>e.playingPostSlam),a=t.active||t.trophyBuoy.active||t.projectiles.length>0||t.impacts.length>0||Z>0||i||oe>0;if(s.visible=a,Dt=t.active,Et=t.active?t.kind:null,!a){B.visible=!1,ge.visible=!1,V.visible=!1,q.visible=!1,ye.visible=!1,xe.visible=!1,vt(),yt=0,bt=0,xt=!1,St=!1,Ct=!1,wt=0,Tt=0,Ae=!1,ze=!1,Me=!1,Ve=!1,Xe=null,Ie=!1,Fe=!1,ut.clear();return}let o=t.active&&t.kind===`giant_kraken`&&!!t.kraken;if(B.visible=o,yt=0,bt=0,o&&t.kraken){let i=t.kraken;B.position.set(i.anchorX,0,i.anchorZ),fe.scale.setScalar(i.inkRadius),de.uniforms.uTime.value=r,de.uniforms.uOpacity.value=t.phase===`sinking`?Math.max(0,1-t.sinkProgress):1,pe.position.set(0,0,0);let a=Math.atan2(e.playerX-t.monsterX,e.playerZ-t.monsterZ);Me?n>0&&(je=tt(je,a,1-Math.exp(-5.5*n))):(je=a,Me=!0),pe.rotation.y=je,Ae||(Ae=!0,Ne=0,Pe=0,Q(W,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(i.anchorX,i.anchorZ,12,`ink`,4.2,6.2,1.3,1.8));let o=i.whipLines.some(e=>e.resolved),s=i.whipLines.some(e=>!e.resolved&&e.progress>.02),c=t.hitFlash>Ne+.15;Ne=t.hitFlash,t.phase===`sinking`?(Q(W,`Defeat_Submerge`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(Pe+=n,Pe>=.14&&(Pe=0,z(i.anchorX,i.anchorZ,4,`bubble`,2.6,3.6,1,2.2)))):c?(Q(W,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,6,`hit`,3.4,5,.95,1.2)):W?.currentClip===`Emerge`&&!$e(W,.08)?o?Q(W,`Whip_Slam`,.14,{loop:`once`,clampWhenFinished:!1}):s&&Q(W,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):W?.currentClip===`Hit_Recoil`&&!$e(W,.06)||(o?W?.currentClip!==`Whip_Slam`&&Q(W,`Whip_Slam`,.12,{loop:`once`,clampWhenFinished:!1}):s?Q(W,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):W?.currentClip===`Whip_Slam`&&!$e(W,.08)||Q(W,`Idle_Loom`,.28,{loop:`repeat`})),et(W,n),ht(W,t.hitFlash);for(let e=0;e<he.length;e++){let t=he[e],n=i.whipLines[e];n?(t.mesh.visible=!0,yt++,gt(t.mesh,n.startX,n.startZ,n.endX,n.endZ,n.width),t.mat.uniforms.uTime.value=r,t.mat.uniforms.uProgress.value=n.progress,t.mat.uniforms.uImpact.value=+!!n.resolved):t.mesh.visible=!1}let l=new Set,u=i.whipLines.slice(0,Ue);for(let e=0;e<u.length;e++){let r=u[e];l.add(r.id);let i=K.find(e=>e.assignedLineId===r.id);if(i||(i=K.find(e=>e.assignedLineId===null&&!e.playingPostSlam)??K.find(e=>e.assignedLineId===null)??K[e%Ue],i.assignedLineId=r.id,i.wasResolved=!1,i.slamNorm=0,i.playingPostSlam=!1),i.lastStartX=r.startX,i.lastStartZ=r.startZ,i.lastEndX=r.endX,i.lastEndZ=r.endZ,_t(i.holder,r.startX,r.startZ,r.endX,r.endZ),i.holder.visible=!0,ht(i.rig,t.hitFlash),r.resolved)i.wasResolved||(i.wasResolved=!0,i.playingPostSlam=!0,i.slamNorm=Math.max(i.slamNorm,Je),dt.has(r.id)||(dt.add(r.id),le(r.startX,r.startZ,r.endX,r.endZ))),n>0&&(i.slamNorm=Math.min(1,i.slamNorm+n/Math.max(.25,i.clipDuration)));else{let e=Math.max(0,Math.min(Je,r.progress*Je));i.slamNorm=e}i.rig&&i.action&&(i.action.time=i.slamNorm*i.clipDuration,i.rig.mixer.update(0),n>0&&(i.rig.mixerTime+=n)),bt++}for(let e=0;e<K.length;e++){let t=K[e];t.assignedLineId!==null&&!l.has(t.assignedLineId)&&(t.assignedLineId=null,t.wasResolved||(t.holder.visible=!1,t.playingPostSlam=!1)),t.assignedLineId===null&&t.playingPostSlam&&(_t(t.holder,t.lastStartX,t.lastStartZ,t.lastEndX,t.lastEndZ),n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),bt++))}let d=i.grab,f=d.phase===`telegraph`&&!d.grabbed,p=d.grabbed;f&&!Fe&&(Z=0,Q(G,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(d.targetX,d.targetZ,10,`foam`,3.4,5.2,1.05,1.4)),p&&!Ie&&(Z=0,Q(G,`Grab_Constrict`,.2,{loop:`repeat`}),z(e.playerX,e.playerZ,8,`foam`,3,4.4,.95,1.2)),!p&&Ie&&(Z=Ye,Q(G,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(Le,Re,14,`foam`,4.8,6.4,1.25,1.4)),Fe=f,Ie=p,p?(Le=e.playerX,Re=e.playerZ):f&&(Le=d.targetX,Re=d.targetZ),Z>0&&!p&&!f&&(Z=Math.max(0,Z-n));let m=p||f||Z>0;if(V.visible=m,xt=m,m){let i=p?e.playerX:f?d.targetX:Le,a=p?e.playerZ:f?d.targetZ:Re;V.position.set(i,0,a),H.position.set(0,0,0),!e.reducedMotion&&p&&(H.rotation.y+=n*.45),et(G,n),ht(G,t.hitFlash),U.visible=p||f,me.uniforms.uTime.value=r,me.uniforms.uIntensity.value=p?.92:.45+d.windupProgress*.5}}else{Ae=!1,Me=!1;for(let e=0;e<he.length;e++)he[e].mesh.visible=!1;Ie&&(Ie=!1,Z=Ye,Q(G,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(Le,Re,12,`foam`,4.5,6,1.2,1.3)),Fe=!1,Z>0?(Z=Math.max(0,Z-n),V.visible=Z>0,xt=Z>0,U.visible=!1,et(G,n)):(V.visible=!1,xt=!1);for(let e=0;e<K.length;e++){let t=K[e];t.assignedLineId=null,t.playingPostSlam?(n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),bt++)):t.holder.visible=!1}}let c=t.active&&t.kind===`abyssal_rammer`&&!!t.rammer;if(ge.visible=c,St=!1,Ct=!1,c&&t.rammer){let i=t.rammer;ge.position.set(t.monsterX,0,t.monsterZ);let a=t.monsterHeading+Math.PI/2;Ve?n>0&&(Be=tt(Be,a,1-Math.exp(-8*n))):(Be=a,Ve=!0),_e.rotation.set(0,Be,0);let o=i.stunned&&t.hitFlash>.05&&!e.reducedMotion?t.hitFlash*.22:0;_e.position.set(o>0?Math.sin(r*48)*o:0,0,o>0?Math.cos(r*43)*o:0),ze||(ze=!0,Xe=null,ot=0,st=!1,ct=0,lt=0,Q(J,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,14,`foam`,4.4,6.6,1.35,1.8));let s=t.hitFlash>ot+.15;if(ot=t.hitFlash,i.subPhase===`stunned`&&Xe!==`stunned`?(st=!1,Q(J,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),z(t.monsterX,t.monsterZ,14,`foam`,4.6,6.8,1.3,1.6)):Xe===`stunned`&&i.subPhase!==`stunned`&&t.phase!==`sinking`&&(st=!0,Q(J,`Stun_Recover`,.18,{loop:`once`,clampWhenFinished:!1,forceRestart:!0})),t.phase===`sinking`)st=!1,Q(J,`Defeat_Dive`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(lt+=n,lt>=.13&&(lt=0,z(t.monsterX,t.monsterZ,4,`bubble`,2.8,3.8,1.05,2)));else if(i.subPhase===`stunned`)J?.currentClip===`Stun_Roll_Enter`?$e(J,.06)&&Q(J,`Stun_Flail`,.18,{loop:`repeat`}):J?.currentClip!==`Stun_Flail`&&Q(J,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0}),s&&z(t.monsterX,t.monsterZ,7,`hit`,3.6,5.2,1,1.2);else if(s)st=!1,Q(J,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),z(t.monsterX,t.monsterZ,6,`hit`,3.4,4.8,.95,1.1);else if(J?.currentClip!==`Hit_Recoil`||$e(J,.06)){if(i.subPhase===`telegraph`)st=!1,Q(J,`Charge_Telegraph`,.2,{loop:`once`,clampWhenFinished:!0});else if(i.subPhase===`charging`){if(st=!1,Q(J,`Charge_Torpedo`,.14,{loop:`repeat`}),n>0&&(ct+=n,ct>=.075)){ct=0;let e=Math.cos(t.monsterHeading),n=-Math.sin(t.monsterHeading),r=-n,i=e,a=t.monsterX+e*2.8,o=t.monsterZ+n*2.8;for(let t=-1;t<=1;t+=2)ce(a+r*t*.9,.2,o+i*t*.9,r*t*(2.6+I()*1.4)-e*1.2,3.6+I()*1.8,i*t*(2.6+I()*1.4)-n*1.2,.95+I()*.4,.52+I()*.18,13.5,R(`foam`,I()))}}else st&&J?.currentClip===`Stun_Recover`&&!$e(J,.06)||J?.currentClip===`Emerge`&&!$e(J,.08)||(st=!1,Q(J,`Swim_Stalk`,.26,{loop:`repeat`}))}if(Xe=i.subPhase,et(J,n),ht(J,t.hitFlash),J&&t.hitFlash<=.05){let e=J.materialsByName.get(`Mat_RammerBellyEmissive`);if(e){let t=i.stunned?2.6+.9*Math.sin(r*10):.45;for(let n=0;n<e.length;n++)e[n].emissiveIntensity=t}let t=J.materialsByName.get(`Mat_RammerGlowEmissive`);if(t){let e=i.armored?2.2+.7*Math.sin(r*14):.85;for(let n=0;n<t.length;n++)t[n].emissiveIntensity=e}}let c=i.chargeLane,l=c.active&&(i.subPhase===`telegraph`||i.subPhase===`charging`);q.visible=l,St=l,l&&(gt(q,c.startX,c.startZ,c.endX,c.endZ,c.width),be.uniforms.uTime.value=r,be.uniforms.uProgress.value=i.subPhase===`charging`?1:c.progress,be.uniforms.uCharging.value=+(i.subPhase===`charging`)),ye.visible=i.stunned,Ct=i.stunned,i.stunned&&(ve.uniforms.uTime.value=r,ve.uniforms.uIntensity.value=.95)}else ze=!1,Ve=!1,Xe=null,st=!1,q.visible=!1,ye.visible=!1;wt=0;for(let e=0;e<Y.length;e++){let n=Y[e],r=t.projectiles[e];if(r&&!r.resolved){n.mesh.visible=!0,wt++,n.mesh.position.set(r.x,Math.max(.25,r.y),r.z);let e=r.isStunWindow||r.isCrit?1.35:r.isHeated?1.22:1;n.mesh.scale.setScalar(e),r.isStunWindow?(n.mat.emissive.setHex(3604452),n.mat.emissiveIntensity=1.85):r.isCrit||r.isHeated?(n.mat.emissive.setHex(0xffd242),n.mat.emissiveIntensity=1.65):r.isArmored?(n.mat.emissive.setHex(8952251),n.mat.emissiveIntensity=.45):(n.mat.emissive.setHex(0xff8e34),n.mat.emissiveIntensity=.95)}else n.mesh.visible=!1}Tt=0;for(let e=0;e<X.length;e++){let n=X[e],r=t.impacts[e];if(r){if(n.mesh.visible=!0,Tt++,!ut.has(r.id)){if(ut.add(r.id),ut.size>64){let e=ut.values().next().value;typeof e==`number`&&ut.delete(e)}let e=r.kind===`hit_monster`||r.kind===`grab_break`?`hit`:r.kind===`whip_slam`?`whip`:`foam`;z(r.x,r.z,r.kind===`ram_impact`?9:5,e,3.2,4.8,.95,.8)}let e=Math.max(0,Math.min(1,r.elapsed/Math.max(.01,r.duration))),t=r.kind===`whip_slam`||r.kind===`ram_impact`?1.8+e*5.2:1+e*3.4;n.mesh.position.set(r.x,.12,r.z),n.mesh.scale.setScalar(t),r.kind===`hit_monster`||r.kind===`grab_break`?n.mat.color.setHex(0xffdc5c):r.kind===`hit_player`||r.kind===`ram_impact`?n.mat.color.setHex(0xff5a6e):r.kind===`whip_slam`?n.mat.color.setHex(0xff66cc):n.mat.color.setHex(0xdff8ff),n.mat.opacity=Math.sin(e*Math.PI)*.84}else n.mesh.visible=!1}let u=t.trophyBuoy;if(xe.visible=u.active,u.active){xe.position.set(u.x,e.reducedMotion?0:Math.sin(r*2.8)*.14,u.z),xe.rotation.y=e.reducedMotion?0:r*.85;let t=.72+.28*Math.sin(r*4.5);De.scale.setScalar(2.4+t*.75),Ee.opacity=.45+t*.35}}function kt(){let e=[];for(let t=0;t<K.length;t++){let n=K[t];n.holder.visible&&n.rig?.currentClip&&e.push(n.rig.currentClip)}return{mounted:c,active:Dt,kind:Et,krakenGlbLoaded:y,krakenWhipGlbLoaded:b,krakenGrabGlbLoaded:x,rammerGlbLoaded:C,visibleWhipLines:yt,whipArmActiveCount:bt,whipArmClips:e,grabTentacleVisible:xt,chargeLaneVisible:St,stunRingVisible:Ct,trophyBuoyVisible:xe.visible,projectilesCount:wt,impactsCount:Tt,krakenClip:W?.currentClip??null,krakenMixerTime:Number((W?.mixerTime??0).toFixed(4)),grabClip:G?.currentClip??null,grabMixerTime:Number((G?.mixerTime??0).toFixed(4)),rammerClip:J?.currentClip??null,rammerMixerTime:Number((J?.mixerTime??0).toFixed(4)),splashParticleCount:oe,splashTotalEmitted:P}}function At(){l=!0;let e=[W,G,J,...K.map(e=>e.rig)];for(let t of e)t&&(t.mixer.stopAllAction(),t.mixer.uncacheRoot(t.root));s.parent?.remove(s),se(s),w.dispose(),T.dispose(),E.dispose(),ee.dispose(),te.dispose(),ne.dispose(),re.dispose(),k.dispose(),ie.dispose(),c=!1}return{root:s,update:Ot,getStats:kt,dispose:At}}var st={explosive_keg:new URL(new URL(`arena_explosive_keg-CSO6X_9H.glb`,import.meta.url).href,``+import.meta.url).href,repair_crate:new URL(new URL(`arena_repair_crate-CmdnSepe.glb`,import.meta.url).href,``+import.meta.url).href,shock_node:new URL(new URL(`arena_shock_node-BN9NxB4g.glb`,import.meta.url).href,``+import.meta.url).href,current_buoys:new URL(new URL(`arena_current_buoys-CC35USUt.glb`,import.meta.url).href,``+import.meta.url).href,cover_coral_pillar:new URL(new URL(`arena_cover_coral_pillar-CFYHcNVx.glb`,import.meta.url).href,``+import.meta.url).href,cover_sunken_reef:new URL(new URL(`arena_cover_sunken_reef-D1y0Hk49.glb`,import.meta.url).href,``+import.meta.url).href,cover_shipwreck:new URL(new URL(`arena_cover_shipwreck-CVlSQNL0.glb`,import.meta.url).href,``+import.meta.url).href,cover_basalt_pillar:new URL(new URL(`arena_cover_basalt_pillar-HnUh62MI.glb`,import.meta.url).href,``+import.meta.url).href},ct={reef:`cover_coral_pillar`,ocean:`cover_sunken_reef`,fog:`cover_shipwreck`,strange:`cover_coral_pillar`,rift:`cover_basalt_pillar`},lt={explosive_keg:1.08,repair_crate:1.32,shock_node:1.28,current_buoys:2.65,cover_coral_pillar:3.45,cover_sunken_reef:3.85,cover_shipwreck:4.25,cover_basalt_pillar:3.9},ut={reef:0xff8c2b,ocean:0xff8c2b,fog:4784056,strange:6484735,rift:0xffb636},dt={cover_rock:0xdff8ff,explosive_keg:0xff6b4a,repair_buoy:5439416,current_boost:5436138,shock_node:7792895};function ft(e,t){switch(e){case`explosive_keg`:return`explosive_keg`;case`repair_buoy`:return`repair_crate`;case`shock_node`:return`shock_node`;case`current_boost`:return`current_buoys`;case`cover_rock`:return ct[t]}}function pt(e,n){let r=[],i=new Set;return e.traverse(e=>{if(!(e instanceof O))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let a=n[e];if(a&&!i.has(a)&&(i.add(a),a instanceof t)){a.metalness>.28&&(a.metalness=.28);let e=a.emissive.r+a.emissive.g+a.emissive.b;(a.name.includes(`Emissive`)||a.name.includes(`Glow`)||e>.05)&&r.push(a)}}}),L(e),N(e),e.name=`boss-arena-proto-${n}`,{scene:e,emissiveMats:r}}function mt(n,r,a,o,c=10){let l=new e(.65,10,8),u=new t({color:6130585,roughness:.72,metalness:.08,transparent:!0,opacity:.45});function d(){return new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColor:{value:new _(5439416)},uOpacity:{value:.36}},vertexShader:`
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
      `})}let f=new Map,p=new Map,m=new Set,h=[],g=new _,v=!1,y=[];for(let e=0;e<c;e++){let t=new i;t.name=`region-arena-prop-${e}`,t.visible=!1;let r=new i;r.name=`region-arena-model-pivot-${e}`;let s=d(),c=new O(o,s);c.rotation.x=-Math.PI/2,c.position.y=.34,c.renderOrder=5;let f=new O(o,a);f.rotation.x=-Math.PI/2,f.position.y=.36,f.scale.set(12,6.2,1),f.renderOrder=6,f.visible=!1;let p=new O(l,u);p.position.y=.55,p.visible=!1,t.add(r,c,f,p),L(t),n.add(t),y.push({root:t,modelPivot:r,ringMesh:c,ringMat:s,currentMesh:f,fallbackMesh:p,mountedKey:null,mountedNode:null})}function b(e){if(v||m.has(e))return;m.add(e);let t=st[e];r.load(t).then(t=>{if(v||!t)return;let n=pt(t,e);f.set(e,n.scene),p.set(e,n.emissiveMats),h.includes(e)||h.push(e)})}function x(e,t){if(e.mountedKey===t&&e.mountedNode)return!0;let n=f.get(t);if(!n)return e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null),!1;e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null);let r=new i;r.name=`arena-glb-holder-${t}`;let a=n.clone(!0);return L(a),r.add(a),e.modelPivot.add(r),P(r,!0),e.mountedKey=t,e.mountedNode=r,!0}function S(e,t,n){let r=n?1:.88+.16*Math.sin(t*3.8),i=p.get(`explosive_keg`);if(i&&i.length>0){g.setHex(ut[e]);let r=n?1:.84+.28*Math.sin(t*7.5);for(let e=0;e<i.length;e++)i[e].name.includes(`Fuse`)&&(i[e].emissive.copy(g),i[e].emissiveIntensity=1.15*r)}let a=p.get(`repair_crate`);if(a)for(let e=0;e<a.length;e++)a[e].emissiveIntensity=.95*r;let o=p.get(`shock_node`);if(o){let e=n?1:.82+.3*Math.sin(t*5.6);for(let t=0;t<o.length;t++)o[t].emissiveIntensity=1.05*e}let s=p.get(`cover_basalt_pillar`);if(s){let e=n?1:.88+.18*Math.sin(t*2.2);for(let t=0;t<s.length;t++)s[t].emissiveIntensity=1.15*e}}function C(e,t,n,r){S(e,n,r);let i=0;for(let a=0;a<y.length;a++){let o=y[a],s=a<t.length?t[a]:null;if(!s||!s.active){o.root.visible=!1;continue}i+=1;let c=s.spec,l=ft(c.kind,e);b(l),o.root.visible=!0,o.root.position.set(c.x,0,c.z);let u=x(o,l);o.modelPivot.visible=u,o.fallbackMesh.visible=!u&&c.kind!==`current_boost`;let d=c.kind===`current_boost`,f=c.kind===`cover_rock`;o.currentMesh.visible=d,o.ringMesh.visible=!d&&!f,o.ringMat.uniforms.uTime.value=r?0:n;let p=r?0:Math.sin(n*2.1+a*1.37)*.12;if(c.kind===`cover_rock`){let e=lt[l],t=Math.max(.88,c.radius/e);o.modelPivot.position.set(0,0,0);let n=l===`cover_sunken_reef`?-.46+a%2*.24:l===`cover_shipwreck`?-.32+a%2*.56:-.35+a*1.08;o.modelPivot.rotation.set(0,n,0),o.modelPivot.scale.setScalar(t)}else if(c.kind===`explosive_keg`){o.modelPivot.position.set(0,p,0);let t=r?0:Math.sin(n*1.6+a)*.045,i=r?0:Math.cos(n*1.9+a*.7)*.045;o.modelPivot.rotation.set(t,r?-.45:n*.38+a*1.2,i),o.modelPivot.scale.setScalar(1.55),o.ringMat.uniforms.uColor.value.setHex(e===`fog`?5046206:dt.explosive_keg),o.ringMat.uniforms.uOpacity.value=.42;let s=c.radius*2.35;o.ringMesh.scale.set(s,s,1)}else if(c.kind===`repair_buoy`){o.modelPivot.position.set(0,p*1.05,0);let e=r?0:Math.sin(n*1.5+a*1.1)*.038,t=r?0:Math.cos(n*1.7+a*.9)*.038;o.modelPivot.rotation.set(e,r?-.52:n*.3+a*1.4,t),o.modelPivot.scale.setScalar(1.38),o.ringMat.uniforms.uColor.value.setHex(dt.repair_buoy),o.ringMat.uniforms.uOpacity.value=.42;let i=c.radius*1.95;o.ringMesh.scale.set(i,i,1)}else if(c.kind===`shock_node`){o.modelPivot.position.set(0,p*1.1,0);let e=1.52*(r?1:1+Math.sin(n*3.8+a)*.035);o.modelPivot.rotation.set(0,r?-.4:n*.22+a*.9,0),o.modelPivot.scale.setScalar(e),o.ringMat.uniforms.uColor.value.setHex(dt.shock_node),o.ringMat.uniforms.uOpacity.value=.42;let t=c.radius*2.15;o.ringMesh.scale.set(t,t,1)}else if(c.kind===`current_boost`){let e=c.heading??0;o.currentMesh.rotation.z=e,o.modelPivot.position.set(0,p*.65,0),o.modelPivot.rotation.set(0,e,0),o.modelPivot.scale.setScalar(1.38)}}return i}function w(){for(let e=0;e<y.length;e++)y[e].root.visible=!1}function T(){return h}function E(){v=!0,l.dispose(),u.dispose();for(let e=0;e<y.length;e++)y[e].ringMat.dispose();f.clear(),p.clear()}return{sync:C,hideAll:w,getLoadedAssetKeys:T,dispose:E}}var ht=.05,gt=.075,_t={captain_barnacle:[`Attach_CoralRam`],coral_matriarch:[`Attach_MatriarchCrown`],admiral_vane:[`Attach_PhantomLantern`],voltaic_leviathan:[`Attach_VoltaicFins`],dread_empress_morgana:[`Attach_TurretPort`,`Attach_TurretStarboard`],charybdis_prime:[`Attach_AbyssCore`]},vt=new URL(new URL(`bounty_boss_attachments-BhW4mrzQ.glb`,import.meta.url).href,``+import.meta.url).href,yt=new URL(new URL(`bounty_arena_buoy-BoQjgjK5.glb`,import.meta.url).href,``+import.meta.url).href,bt=new URL(new URL(`bounty_arena_wrecks-BlkZjyWw.glb`,import.meta.url).href,``+import.meta.url).href;function xt(e){return e||vt}var St=.28,Ct=F(e=>{if(!e)return Promise.resolve(null);let n=ae({priority:`high`});return new Promise(r=>{n.load(e,e=>{let n=e.scene;L(n),n.traverse(e=>{if(!(e instanceof O))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>St&&(r.metalness=St,r.roughness=Math.max(.45,r.roughness))}}),N(n),r(n)},void 0,()=>r(null))})});function wt(e,t){let n=e.getObjectByName(t);if(n)return n;let r=t.toLowerCase(),i=null;return e.traverse(e=>{!i&&e.name&&e.name.toLowerCase()===r&&(i=e)}),i}function Tt(e){return e.trim().toLowerCase().replace(/[^a-z0-9]/g,``)}function Et(e,t){if(!t||t.length===0)return!1;let n=Tt(e),r=Tt(e.replace(/^Attach_/,``));for(let e=0;e<t.length;e++){let i=Tt(t[e]);if(i&&(i===n||i===r||n.includes(i)||i.includes(r)))return!0}return!1}function Dt(e,n={}){return new t({color:e,roughness:n.roughness??.62,metalness:Math.min(St,n.metalness??.18),emissive:n.emissiveHex??0,emissiveIntensity:n.emissiveIntensity??0})}function Ot(e){switch(e){case`Attach_CoralRam`:return{x:3.15,y:.72,z:0,scale:1.25};case`Attach_MatriarchCrown`:return{x:0,y:2.75,z:0,scale:1.35};case`Attach_PhantomLantern`:return{x:-2.55,y:2.65,z:0,scale:1.25};case`Attach_VoltaicFins`:return{x:-.35,y:1.95,z:0,scale:1.3};case`Attach_TurretPort`:return{x:.4,y:1.65,z:-1.55,scale:1.15};case`Attach_TurretStarboard`:return{x:.4,y:1.65,z:1.55,scale:1.15};case`Attach_AbyssCore`:return{x:1.35,y:1.65,z:0,scale:1.3}}}function kt(e){let t=new i;t.name=e;let r=Dt(0xe86b5e,{roughness:.64,metalness:.06}),a=Dt(0xefc048,{roughness:.38,metalness:.26,emissiveHex:7030536,emissiveIntensity:.35}),s=Dt(4977919,{roughness:.25,metalness:.1,emissiveHex:2549247,emissiveIntensity:1.45}),c=Dt(4410715,{roughness:.5,metalness:.28});if(e===`Attach_CoralRam`){let e=new O(new k(.85,1.75,6),r);e.rotation.z=-Math.PI/2,e.position.set(.45,0,0);let n=new O(new w(.45,.55,1.45),c);n.position.set(-.25,.08,0),t.add(e,n)}else if(e===`Attach_MatriarchCrown`){let e=new O(new v(1.15,.16,8,16),a);e.rotation.x=Math.PI/2;for(let e=0;e<4;e++){let n=e*Math.PI/2,i=new O(new k(.22,.85,5),r);i.position.set(Math.cos(n)*1.12,.42,Math.sin(n)*1.12),t.add(i)}t.add(e)}else if(e===`Attach_PhantomLantern`){let e=new O(new n(.11,.14,1.8,8),c);e.position.set(0,-.4,0);let r=new O(new l(.48,0),s);r.position.set(0,.65,0);let i=new O(new v(.54,.06,8,14),a);i.position.set(0,.65,0),t.add(e,r,i)}else if(e===`Attach_VoltaicFins`)for(let e=0;e<3;e++){let n=new O(new k(.32,1.35-e*.18,4),s);n.rotation.z=.35,n.position.set(.85-e*.95,.25-e*.08,0),t.add(n)}else if(e===`Attach_TurretPort`||e===`Attach_TurretStarboard`){let r=e===`Attach_TurretStarboard`?1:-1,i=new O(new n(.46,.56,.52,10),c),o=new O(new n(.14,.18,1.15,8),a);o.rotation.x=Math.PI/2*r,o.position.set(0,.14,r*.52),t.add(i,o)}else{let e=new O(new o(.82,1),s),n=new O(new v(1.18,.18,8,14),c);n.rotation.y=Math.PI/2,t.add(e,n)}return L(t),t}var At=[`Attach_CoralRam`,`Attach_MatriarchCrown`,`Attach_PhantomLantern`,`Attach_VoltaicFins`,`Attach_TurretPort`,`Attach_TurretStarboard`,`Attach_AbyssCore`];function jt(e,t={}){let n=new i;n.name=`bounty-boss-attachments-root`,typeof t.scale==`number`&&Number.isFinite(t.scale)&&t.scale>0&&n.scale.setScalar(t.scale),e.add(n);let r=new Map,a=new Map;for(let e=0;e<At.length;e++){let t=At[e],o=new i;o.name=`boss-slot-${t}`,o.visible=!1;let s=Ot(t);o.position.set(s.x,s.y,s.z),o.scale.setScalar(s.scale);let c=kt(t);c.userData.__proceduralFallback=!0,o.add(c),n.add(o),r.set(t,o),a.set(t,!1)}let o=!1,s=!1,c=!1,l=null,u=[];function d(){if(o||c)return;let e=xt(t.glbUrl);e&&(o=!0,Ct.load(e).then(e=>{if(!e||c)return;let t=!1;for(let n=0;n<At.length;n++){let i=At[n],a=r.get(i);if(!a)continue;let o=wt(e,i);if(!o)continue;for(let e=a.children.length-1;e>=0;e--){let t=a.children[e];t.userData?.__proceduralFallback&&se(t,!0)}let s=o.clone(!0);s.position.set(0,0,0),L(s),a.add(s),t=!0}t&&(s=!0,P(n,!0))}))}function f(e,t){u.length=0;let n=l!==e;l=e;let i=_t[e]??[];for(let e=0;e<At.length;e++){let o=At[e],s=r.get(o);if(!s)continue;let c=i.includes(o),l=c&&Et(o,t),d=c&&!l,f=a.get(o)??!1;!n&&f&&!d&&l&&u.push(o),s.visible=d,a.set(o,d)}return u}return{root:n,ensureLoaded:d,sync:f,isGlbLoaded:()=>s,dispose(){c=!0,se(n,!0)}}}function Mt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uColorKind:{value:0},uShape:{value:0},uStyleKind:{value:0},uProgress:{value:0},uConeHalfAngle:{value:Math.PI/6},uWorldRadius:{value:24},uWorldLength:{value:28},uWorldWidth:{value:4.2},uIntensity:{value:1}},vertexShader:`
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
    `})}function Nt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `})}function Pt(e,t,n){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new _(e)},uColorMid:{value:new _(t)},uColorEdge:{value:new _(n)}},vertexShader:`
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
    `})}function Ft(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `})}function It(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function Lt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function Rt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `})}function zt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uLife:{value:1}},vertexShader:`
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
    `})}function Bt(){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uRamp:{value:0}},vertexShader:`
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
    `})}function Vt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uTurnSign:{value:1}},vertexShader:`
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
    `})}function Ht(e,t){return new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uLife:{value:0},uColorA:{value:new _(e)},uColorB:{value:new _(t)}},vertexShader:`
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
    `})}var Ut=`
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
`;function Wt(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uTrailLength:{value:12},uIntensity:{value:1}},vertexShader:`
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
      ${Ut}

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
    `})}function Gt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${Ut}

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
    `})}function Kt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${Ut}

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
    `})}function qt(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uPathLength:{value:18},uProgress:{value:.5}},vertexShader:`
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
      ${Ut}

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
    `})}function Jt(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uProgress:{value:.5}},vertexShader:`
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
      ${Ut}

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
    `})}function Yt(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${Ut}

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
    `})}function Xt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${Ut}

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
    `})}function Zt(){let e=new Float32Array(624),t=new Float32Array(416),n=new Float32Array(208),r=new Float32Array(208),i=[],a=0;for(let o=0;o<26;o++){let s=(o+.5)/26,c=Math.sin(o*12.9898+1.23)*43758.5453,l=c-Math.floor(c),u=Math.sin(o*78.233+4.56)*24634.6345,d=u-Math.floor(u),f=Math.sin(o*37.719+9.12)*19384.2341,p=f-Math.floor(f),m=(s-.5)*23.1+(l-.5)*.36,h=Math.sin(s*11+.6)*.42+(d-.5)*.68,g=2.65+d*1.15,_=.86+.24*Math.sin(s*Math.PI),v=(1.65+p*1.25)*_;for(let c=0;c<2;c++){let u=c===0?(l-.5)*.55:c*1.02+(d-.5)*.65,f=(c===0?1:-1)*(.28+d*.16),p=Math.cos(u),_=Math.sin(u),y=g*(c===0?.54:.46),b=v*(c===0?1:.86),x=o*2.91+c*13.17+l*4.7,S=-y,C=y,w=Math.sin(f)*b,T=Math.cos(f)*b,E=a*4;e[(E+0)*3+0]=m+S*p,e[(E+0)*3+1]=.04,e[(E+0)*3+2]=h+S*_,e[(E+1)*3+0]=m+C*p,e[(E+1)*3+1]=.04,e[(E+1)*3+2]=h+C*_,e[(E+2)*3+0]=m+S*p-w*_,e[(E+2)*3+1]=.04+T,e[(E+2)*3+2]=h+S*_+w*p,e[(E+3)*3+0]=m+C*p-w*_,e[(E+3)*3+1]=.04+T,e[(E+3)*3+2]=h+C*_+w*p,t[(E+0)*2+0]=0,t[(E+0)*2+1]=0,t[(E+1)*2+0]=1,t[(E+1)*2+1]=0,t[(E+2)*2+0]=0,t[(E+2)*2+1]=1,t[(E+3)*2+0]=1,t[(E+3)*2+1]=1;for(let e=0;e<4;e++)n[E+e]=x,r[E+e]=s;i.push(E,E+1,E+2,E+1,E+3,E+2),a+=1}}let o=new x;return o.setAttribute(`position`,new ne(e,3)),o.setAttribute(`uv`,new ne(t,2)),o.setAttribute(`aSeed`,new ne(n,1)),o.setAttribute(`aAlong`,new ne(r,1)),o.setIndex(i),o}function Qt(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Ut}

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
    `})}function $t(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Ut}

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
    `})}function en(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldRadius:{value:8.5},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${Ut}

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
    `})}function tn(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      varying vec2 vUv;
      ${Ut}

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
    `})}function nn(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:.6},uSeed:{value:0}},vertexShader:`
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
      ${Ut}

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
    `})}function rn(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${Ut}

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
    `})}function an(){return new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Ut}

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
    `})}function on(r={}){let u=new i;u.name=`sea-combat-3d-root`,u.visible=!1;let p=!1,g=!1,y=new m(2,2),C=new m(1,1),T=new e(.45,12,10),E=new k(.55,1.85,5),te=new k(.14,1.35,6),D=new n(.055,.055,1,6),A=new d(.58,1,28),j=new S(1,24),M=new o(.28,0),N=new k(1.65,9,16,1,!0),ae=new n(.42,.62,1.35,12),oe=new e(.44,12,10),P=new ie,F=new ie,I=new ie,ce=new ie(0,1,0),R=new c,z=new a,le=new _,ue=new t({color:0xffffff,roughness:.44,metalness:.08,emissive:3892856,emissiveIntensity:.35,transparent:!0,opacity:.9}),B=new h(M,ue,64);B.name=`sea-combat-particle-pool`,B.castShadow=!1,B.receiveShadow=!1,B.frustumCulled=!1,B.renderOrder=6,u.add(B);let de=Array.from({length:64},()=>({active:!1,age:0,duration:.6,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13,baseScale:1,rotY:0,rotX:0,rotSpeed:3})),fe=0,pe=0,V=424242;function H(){return V=V*1664525+0x3c6ef35f>>>0,V/0xffffffff}function me(e){z.position.set(0,-100,0),z.rotation.set(0,0,0),z.scale.set(0,0,0),z.updateMatrix(),B.setMatrixAt(e,z.matrix)}le.setHex(0xffffff);for(let e=0;e<64;e++)me(e),B.setColorAt(e,le);B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0);function U(e,t,n,r,i,a,o,s,c,l=.65){for(let u=0;u<r;u++){let d=-1;for(let e=0;e<64;e++){let t=(fe+e)%64;if(!de[t].active){d=t;break}}d<0&&(d=fe),fe=(d+1)%64;let f=u/Math.max(1,r)*Math.PI*2+H()*.75,p=o*(.45+H()*.85),m=de[d];m.active=!0,m.age=0,m.duration=l*(.78+H()*.42),m.x=e+Math.cos(f)*.35,m.y=t,m.z=n+Math.sin(f)*.35,m.vx=Math.cos(f)*p,m.vy=s*(.65+H()*.65),m.vz=Math.sin(f)*p,m.gravity=13.2,m.baseScale=c*(.68+H()*.64),m.rotY=H()*Math.PI*2,m.rotX=H()*Math.PI,m.rotSpeed=(H()-.5)*7.5,le.setHex(H()<.55?i:a),B.setColorAt(d,le),B.instanceColor&&(B.instanceColor.needsUpdate=!0),z.position.set(m.x,Math.max(.08,m.y),m.z),z.rotation.set(m.rotX,m.rotY,0),z.scale.setScalar(m.baseScale*.85),z.updateMatrix(),B.setMatrixAt(d,z.matrix),B.instanceMatrix.needsUpdate=!0}}function W(e){let t=0,n=!1;for(let r=0;r<64;r++){let i=de[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,me(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.7*e;let t=i.age/i.duration,a=i.baseScale*(t<.15?.6+t/.15*.4:Math.max(.01,1-(t-.15)/.85));z.position.set(i.x,Math.max(.06,i.y),i.z),z.rotation.set(i.rotX,i.rotY,0),z.scale.setScalar(a),z.updateMatrix(),B.setMatrixAt(r,z.matrix),n=!0}t++}}pe=t,n&&(B.instanceMatrix.needsUpdate=!0)}let G=Array.from({length:20},(e,t)=>{let n=Mt(),r=new O(y,n);return r.name=`combat-telegraph-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.068,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,u.add(r),{mesh:r,mat:n}}),K=0,he=new e(.56,14,12),ge=new t({color:3028288,roughness:.35,metalness:.26,emissive:6037256,emissiveIntensity:.34}),_e=new e(.42,10,8),ve=new f({color:0xff8a2b,transparent:!0,opacity:.52,blending:2,depthWrite:!1}),ye=new k(.58,2.9,12,1,!0),be=Pt(0xfff0a8,0xff7b1c,0xd83208),q=new k(.32,1.95,10,1,!0),J=Pt(0xffffff,0xffe066,0xff6e18),Y=new e(.36,9,8),X=new f({color:0xe6eef2,transparent:!0,opacity:.42,depthWrite:!1}),xe=Array.from({length:16},(e,t)=>{let n=new i;n.name=`boss-cannonball-${t}`,n.visible=!1;let r=new O(he,ge);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let a=new O(_e,ve);a.position.set(0,.24,0),n.add(a);let o=new O(ye,be);o.rotation.x=Math.PI,o.position.set(0,-1.48,0),n.add(o);let s=new O(q,J);s.rotation.x=Math.PI,s.position.set(0,-1,0),n.add(s);let c=new O(Y,X);c.position.set(.18,-1.95,.1),c.scale.setScalar(.88),n.add(c);let l=new O(Y,X);l.position.set(-.2,-2.55,-.12),l.scale.setScalar(1.06),n.add(l);let d=new O(Y,X);return d.position.set(.12,-3.15,.08),d.scale.setScalar(.76),n.add(d),u.add(n),{group:n,moltenCap:a,trailOuter:o,trailInner:s,smokeA:c,smokeB:l,smokeC:d}}),Se=0,Ce=new e(.56,12,10),we=new t({color:2238516,roughness:.42,metalness:.24,emissive:0xff6e18,emissiveIntensity:.62}),Te=new t({color:4336914,roughness:.32,metalness:.26,emissive:0xffd244,emissiveIntensity:1.15}),Ee=new k(.46,2.3,10,1,!0),De=new k(.24,1.45,8,1,!0),Oe=Array.from({length:9},(e,t)=>{let n=new i;n.name=`player-broadside-ball-${t}`,n.visible=!1;let r=new O(Ce,we);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let a=new O(Ee,be);a.rotation.x=Math.PI,a.position.set(0,-1.18,0),n.add(a);let o=new O(De,J);o.rotation.x=Math.PI,o.position.set(0,-.78,0),n.add(o);let s=new O(Y,X);s.position.set(.12,-1.65,.08),s.scale.setScalar(.66),n.add(s);let c=new O(Y,X);return c.position.set(-.14,-2.18,-.08),c.scale.setScalar(.78),n.add(c),u.add(n),{active:!1,age:0,duration:.44,startX:0,startZ:0,targetX:0,targetZ:0,peakY:2.3,isCrit:!1,group:n,core:r,trailOuter:a,trailInner:o,smokeA:s,smokeB:c}}),ke=0,Ae=0;function je(e,t,n,r,i,a){ao(),u.visible=!0;let o=Oe[ke%9];ke+=1,o.active=!0,o.age=0,o.duration=Math.max(.32,i),o.startX=e,o.startZ=t,o.targetX=n,o.targetZ=r;let s=Math.hypot(n-e,r-t);o.peakY=Math.max(1.6,Math.min(3.2,s*.14)),o.isCrit=a,o.core.material=a?Te:we,o.group.scale.setScalar(a?1.15:.98),o.group.position.set(e,.98,t);let c=n-e,l=r-t,d=o.peakY*Math.PI*.25;c*c+d*d+l*l>1e-5&&(I.set(c,d,l).normalize(),R.setFromUnitVectors(ce,I),o.group.quaternion.copy(R)),o.group.visible=!0}let Me=new n(.84,.78,1.82,12),Ne=new t({color:9065520,roughness:.66,metalness:.08,emissive:2756612,emissiveIntensity:.14}),Pe=new n(.855,.835,.56,12),Fe=new t({color:0xd93a2e,roughness:.48,metalness:.12,emissive:6033672,emissiveIntensity:.28}),Ie=new v(.82,.075,6,14),Z=new t({color:3027513,roughness:.48,metalness:.26}),Le=new k(.055,.95,5),Re=new f({color:398882,transparent:!0,opacity:.42,depthWrite:!1}),ze=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-thrown-keg-${t}`,n.visible=!1;let r=new O(Me,Ne);n.add(r);let a=new O(Pe,Fe);n.add(a);let o=new O(Ie,Z);o.rotation.x=Math.PI/2,o.position.y=.52,n.add(o);let s=new O(Ie,Z);s.rotation.x=Math.PI/2,s.position.y=-.52,n.add(s);let c=new f({color:0xffd848,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),l=new i;l.position.set(0,.98,0);let d=new O(T,c);d.scale.setScalar(.28),l.add(d);for(let e=0;e<6;e++){let t=new O(Le,c),n=e*Math.PI*2/6,r=.28+e%2*.34;t.position.set(Math.cos(n)*.18,.38,Math.sin(n)*.18),t.rotation.z=-Math.cos(n)*r,t.rotation.x=Math.sin(n)*r,l.add(t)}n.add(l),u.add(n);let p=new O(j,Re);p.rotation.x=-Math.PI/2,p.position.y=.045,p.visible=!1,p.renderOrder=2,u.add(p);let m=new Float32Array(60),h=new x;h.setAttribute(`position`,new ne(m,3));let g=new b({color:0xffaa44,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),_=new re(h,g);_.name=`boss-keg-arc-${t}`,_.visible=!1,_.frustumCulled=!1,_.renderOrder=5,u.add(_);let v=new f({color:0xeefaff,transparent:!0,opacity:.72,side:2,depthWrite:!1}),S=new O(A,v);S.rotation.x=-Math.PI/2,S.position.y=.066,S.visible=!1,S.renderOrder=4,u.add(S);let C=Mt();C.uniforms.uColorKind.value=0,C.uniforms.uShape.value=0,C.uniforms.uStyleKind.value=5;let w=new O(y,C);return w.name=`boss-keg-blast-ring-${t}`,w.rotation.x=-Math.PI/2,w.position.y=.064,w.visible=!1,w.renderOrder=3,u.add(w),{kegGroup:n,sparkCluster:l,sparkMat:c,shadowMesh:p,arcLine:_,arcGeom:h,arcPositions:m,targetRingMesh:S,targetRingMat:v,blastRingMesh:w,blastRingMat:C}}),Be=0,Ve=new t({color:0xdca95a,emissive:0xff8c2b,emissiveIntensity:.55,roughness:.52,metalness:.16}),He=new O(D,Ve);He.name=`boss-harpoon-taut-rope`,He.visible=!1,He.renderOrder=6,u.add(He);let Ue=new t({color:3686733,emissive:0xff5a22,emissiveIntensity:.25,roughness:.38,metalness:.28}),We=new t({color:0xefc04a,emissive:8145416,emissiveIntensity:.32,roughness:.36,metalness:.26}),Ge=new k(.18,.96,4),Ke=new n(.11,.13,1.85,8),qe=new k(.32,1.35,5),Je=new v(.24,.055,6,12),Ye=new i;Ye.name=`boss-harpoon-hook`,Ye.visible=!1,Ye.renderOrder=6;let Xe=new O(Ke,Ue);Xe.position.y=-.35;let Ze=new O(qe,Ue);Ze.position.y=.72;let Qe=new O(Ge,Ue);Qe.position.set(-.34,.18,0),Qe.rotation.z=2.48;let Q=new O(Ge,Ue);Q.position.set(.34,.18,0),Q.rotation.z=-2.48;let $e=new O(Je,We);$e.position.set(0,-1.25,0),Ye.add(Xe,Ze,Qe,Q,$e),u.add(Ye);let et=Mt();et.uniforms.uColorKind.value=0,et.uniforms.uShape.value=1,et.uniforms.uStyleKind.value=6;let tt=new O(y,et);tt.name=`boss-harpoon-pull-lane-center`,tt.rotation.x=-Math.PI/2,tt.position.y=.07,tt.visible=!1,tt.renderOrder=4,u.add(tt);let nt=Nt(),rt=new O(y,nt);rt.name=`boss-harpoon-boost-break-aura`,rt.rotation.x=-Math.PI/2,rt.position.y=.078,rt.visible=!1,rt.renderOrder=5,u.add(rt);let it=new i;it.name=`matriarch-pearl-eye-star-flare`,it.visible=!1;let at=new s({transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `}),ot=new O(y,at);ot.scale.set(4.8,4.8,1),ot.renderOrder=25;let st=new O(y,at);st.rotation.y=Math.PI/2,st.scale.set(4.8,4.8,1),st.renderOrder=25;let ct=new O(y,at);ct.rotation.x=-Math.PI/4,ct.scale.set(4.2,4.2,1),ct.renderOrder=25;let lt=new O(T,new f({color:0xffffff,transparent:!0,opacity:.96,blending:2,depthWrite:!1,depthTest:!1}));lt.scale.setScalar(.38),lt.renderOrder=26,it.add(ot,st,ct,lt),it.renderOrder=25,u.add(it);let ut=0,dt=Ht(3864319,0xffe46b),ft=new O(y,dt);ft.name=`boss-harpoon-snap-ring`,ft.rotation.x=-Math.PI/2,ft.position.y=.12,ft.visible=!1,ft.renderOrder=6,u.add(ft);let pt=-1,_t=.42,vt=new n(.4,.46,1.18,12),xt=new k(.46,.74,12),St=new v(.45,.085,8,16),wt=new w(.08,.56,.44),Tt=new k(.52,2.75,12,1,!0),Et=new t({color:4476510,roughness:.36,metalness:.26,emissive:2495554,emissiveIntensity:.22}),Ot=new t({color:0xd4a448,roughness:.38,metalness:.26,emissive:6044680,emissiveIntensity:.28}),kt=Pt(0xffe6ff,0xd948ff,6427860),At=new f({color:0xe8dcf8,transparent:!0,opacity:.36,depthWrite:!1}),Ut=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-mortar-shell-${t}`,n.visible=!1;let r=new O(vt,Et),a=new O(xt,Et);a.rotation.x=Math.PI,a.position.y=-.94;let o=new O(St,Ot);o.rotation.x=Math.PI/2,o.position.y=-.22,n.add(r,a,o);for(let e=0;e<4;e++){let t=new O(wt,Et),r=e*Math.PI/2;t.position.set(Math.sin(r)*.42,.42,Math.cos(r)*.42),t.rotation.y=r,n.add(t)}let s=new O(Tt,kt);s.position.y=1.72,n.add(s);let c=new O(Y,At);c.position.set(.16,2.55,-.1),c.scale.setScalar(.85),n.add(c);let l=new O(Y,At);return l.position.set(-.18,3.25,.14),l.scale.setScalar(1.05),n.add(l),u.add(n),{group:n,flame:s,smokeA:c,smokeB:l}}),on=new Float32Array(72),sn=new Float32Array(48),cn=[];for(let e=0;e<12;e++){let t=e/11;if(sn[e*4+0]=t,sn[e*4+1]=0,sn[e*4+2]=t,sn[e*4+3]=1,e<11){let t=e*2,n=t+1,r=t+2,i=t+3;cn.push(t,n,r,n,i,r)}}let ln=new x;ln.setAttribute(`position`,new ne(on,3)),ln.setAttribute(`uv`,new ne(sn,2)),ln.setIndex(cn);let un=Ft(),dn=new O(ln,un);dn.name=`detached-head-jet-ribbon`,dn.visible=!1,dn.frustumCulled=!1,dn.renderOrder=5,u.add(dn);let fn=It(),pn=new O(y,fn);pn.name=`boat-boost-speed-streaks`,pn.rotation.x=-Math.PI/2,pn.position.y=.34,pn.visible=!1,pn.renderOrder=14,u.add(pn);let mn=Lt(),hn=new O(y,mn);hn.name=`boat-dodge-slipstream-halo`,hn.rotation.x=-Math.PI/2,hn.position.y=.36,hn.visible=!1,hn.renderOrder=15,u.add(hn);let gn=Ht(1632511,0xffffff),_n=new O(y,gn);_n.name=`boat-dodge-burst-ring`,_n.rotation.x=-Math.PI/2,_n.position.y=.38,_n.visible=!1,_n.renderOrder=16,u.add(_n);let vn=-1,$=.54,yn=0,bn=0,xn=.85,Sn=!1,Cn=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),wn=new O(y,Cn);wn.name=`player-boat-sink-foam-vortex`,wn.rotation.x=-Math.PI/2,wn.position.y=.35,wn.visible=!1,wn.renderOrder=15,u.add(wn);let Tn=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
    `}),En=new O(y,Tn);En.name=`player-sink-submerged-shadow`,En.rotation.x=-Math.PI/2,En.position.y=.335,En.visible=!1,En.renderOrder=14,u.add(En);let Dn=new i;Dn.name=`player-sink-water-geyser`,Dn.visible=!1;let On=new e(.42,14,10),kn=new t({color:0xf0fdff,emissive:6021880,emissiveIntensity:.34,roughness:.22,metalness:0,transparent:!0,opacity:.86,depthWrite:!1}),An=new t({color:0xffffff,emissive:0xaef6ff,emissiveIntensity:.3,roughness:.3,metalness:0,transparent:!0,opacity:.9,depthWrite:!1}),jn=new t({color:0xffd15c,emissive:0xff7b24,emissiveIntensity:.85,roughness:.25,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),Mn=[],Nn=[[0,.95,0,.85,2.25,.85,0],[0,2.15,0,.56,1.35,.56,0],[.42,.72,.24,.72,1.55,.72,.28],[-.4,.76,.28,.68,1.5,.68,-.3],[.26,.65,-.38,.64,1.4,.64,.22],[-.28,.62,-.34,.62,1.36,.62,-.24],[.52,1.85,.18,.34,.52,.34,.42],[-.48,1.78,-.15,.32,.48,.32,-.38]];for(let e=0;e<Nn.length;e++){let[t,n,r,i,a,o,s]=Nn[e],c=new O(On,e>=6?An:kn);c.position.set(t,n,r),c.scale.set(i,a,o),c.rotation.z=s,c.rotation.x=s*.55,c.renderOrder=16,Dn.add(c),Mn.push(c)}let Pn=new i;Pn.name=`player-sink-breach-flash`,Pn.visible=!1;let Fn=new O(On,jn);Fn.scale.set(1.25,1.25,1.25),Fn.renderOrder=18,Pn.add(Fn);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.3,n=new O(On,jn);n.position.set(Math.cos(t)*.55,.18+Math.sin(t)*.45,Math.sin(t)*.35),n.scale.set(.32,.85,.32),n.rotation.z=-Math.cos(t)*.9,n.renderOrder=18,Pn.add(n)}u.add(Pn),u.add(Dn);let In=new e(.46,12,10),Ln=[];for(let e=0;e<8;e++){let n=new t({color:e%2==0?0xf2f7fb:0xc6d4e0,roughness:.92,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),r=new O(In,n);r.name=`player-sink-smoke-puff-${e}`,r.visible=!1,r.renderOrder=17,u.add(r),Ln.push({mesh:r,mat:n,phase:e/8,driftX:(e%2==0?1:-1)*(.28+e%3*.16),driftZ:(e%3-1)*.32})}let Rn=new t({color:0xc28443,roughness:.78,metalness:.04}),zn=new t({color:8145954,roughness:.84,metalness:.04}),Bn=new t({color:3884111,roughness:.54,metalness:.22}),Vn=new i;Vn.name=`player-sink-crate`,Vn.visible=!1;let Hn=new w(.6,.6,.6),Un=new w(.68,.1,.68),Wn=new w(.11,.66,.11),Gn=new O(Hn,Rn),Kn=new O(Un,zn);Kn.position.y=.28;let qn=new O(Un,zn);qn.position.y=-.28,Vn.add(Gn,Kn,qn);for(let e of[-.28,.28])for(let t of[-.28,.28]){let n=new O(Wn,zn);n.position.set(e,0,t),Vn.add(n)}u.add(Vn);let Jn=new i;Jn.name=`player-sink-barrel`,Jn.visible=!1;let Yn=new n(.28,.26,.74,12),Xn=new n(.295,.295,.07,12),Zn=new O(Yn,Rn),Qn=new O(Xn,Bn);Qn.position.y=.2;let $n=new O(Xn,Bn);$n.position.y=-.2,Jn.add(Zn,Qn,$n),u.add(Jn);let er=new w(1.18,.09,.26),tr=new t({color:0x9b6434,roughness:.86,metalness:.04}),nr=[];for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.45,n=new O(er,tr);n.name=`player-sink-plank-${e}`,n.visible=!1,n.renderOrder=14,u.add(n),nr.push({mesh:n,dirX:Math.cos(t),dirZ:Math.sin(t),phase:e*1.65,yaw0:t+.8})}let rr=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uProgress:{value:0},uTime:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),ir=new O(y,rr);ir.name=`player-sink-angler-ripple`,ir.rotation.x=-Math.PI/2,ir.position.y=.36,ir.visible=!1,ir.renderOrder=16,u.add(ir);let ar=new i;ar.name=`player-sink-angler-splash-crown`,ar.visible=!1;let or=new e(.24,10,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new O(or,e%2==0?An:kn);n.position.set(Math.cos(t)*.68,.34,Math.sin(t)*.68),n.scale.set(.72,1.55,.72),n.rotation.y=-t,n.rotation.z=-.52,n.renderOrder=17,ar.add(n)}u.add(ar);let sr=new e(1,16,12),cr=[];for(let e=0;e<12;e++){let t=new s({transparent:!0,depthWrite:!1,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
      `}),n=new O(sr,t);n.name=`player-sink-glossy-bubble-${e}`,n.visible=!1,n.renderOrder=18,u.add(n),cr.push({mesh:n,mat:t,phase:e/12,radius:.17+e%4*.095,ang:e/12*Math.PI*2+.35,spread:.32+e%3*.56})}let lr=0,ur=0,dr=!1,fr=0,pr=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;pr.push(t,n,r,n,i,r)}let mr=Array.from({length:6},(e,t)=>{let n=new Float32Array(96),r=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;r[e*4+0]=t,r[e*4+1]=0,r[e*4+2]=t,r[e*4+3]=1}let i=new x;i.setAttribute(`position`,new ne(n,3)),i.setAttribute(`uv`,new ne(r,2)),i.setIndex(pr);let a=qt(),o=new O(i,a);return o.name=`vane-homing-preview-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=4,u.add(o),{positions:n,geom:i,mat:a,mesh:o}}),hr=0,gr=new e(.58,16,12),_r=new t({color:2436146,roughness:.45,metalness:.25,emissive:337952,emissiveIntensity:.16}),vr=new e(.62,12,10),yr=Gt(),br=new k(.52,2.75,12,1,!0),xr=Kt(),Sr=new f({color:1465432,transparent:!0,opacity:.28,depthWrite:!1}),Cr=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;Cr.push(t,n,r,n,i,r)}let wr=Array.from({length:8},(e,t)=>{let n=new i;n.name=`vane-homing-ball-${t}`,n.visible=!1;let r=new O(gr,_r);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let a=new O(vr,yr);n.add(a);let o=new O(br,xr);o.rotation.x=Math.PI,o.position.set(0,-1.42,0),n.add(o);let s=new O(Y,Sr);s.position.set(.14,-1.92,.08),s.scale.setScalar(.76),n.add(s);let c=new O(Y,Sr);c.position.set(-.16,-2.52,-.09),c.scale.setScalar(.92),n.add(c),u.add(n);let l=new Float32Array(96),d=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;d[e*4+0]=t,d[e*4+1]=0,d[e*4+2]=t,d[e*4+3]=1}let f=new x;f.setAttribute(`position`,new ne(l,3)),f.setAttribute(`uv`,new ne(d,2)),f.setIndex(Cr);let p=Wt(),m=new O(f,p);return m.name=`vane-homing-trail-${t}`,m.visible=!1,m.frustumCulled=!1,m.renderOrder=4,u.add(m),{ballGroup:n,backRimMesh:a,plumeOuter:o,mistA:s,mistB:c,trailPositions:l,trailGeom:f,trailMat:p,trailMesh:m}}),Tr=0,Er=new i;Er.name=`vane-dragonfire-windup`,Er.visible=!1;let Dr=Jt(),Or=new O(y,Dr);Or.name=`vane-dragonfire-windup-track`,Or.rotation.set(-Math.PI/2,0,-Math.PI/2),Or.position.y=.085,Or.renderOrder=4,Er.add(Or),u.add(Er);let kr=new i;kr.name=`vane-jaw-charge-glow`,kr.visible=!1;let Ar=$t();for(let e=0;e<3;e++){let t=new O(y,Ar);t.rotation.y=e*Math.PI/3,t.renderOrder=8,kr.add(t)}u.add(kr);let jr=0,Mr=new i;Mr.name=`vane-dragonfire-beam`,Mr.visible=!1;let Nr=Qt();for(let e=0;e<4;e++){let t=new O(C,Nr);t.rotation.y=e*Math.PI/4,t.renderOrder=7,Mr.add(t)}u.add(Mr);let Pr=new l(.12,0),Fr=new f({color:0xc8ff82,transparent:!0,opacity:.96,depthWrite:!1}),Ir=new o(.55,1),Lr=new f({color:1058852,transparent:!0,opacity:.24,depthWrite:!1}),Rr=new m(1,1);Rr.translate(0,.5,0);let zr=Zt(),Br=Array.from({length:2},(e,t)=>{let n=new i;n.name=`vane-dragonfire-zone-${t}`,n.visible=!1;let r=Yt(),a=new O(y,r);a.name=`vane-wildfire-water-${t}`,a.rotation.x=-Math.PI/2,a.position.y=.08,a.renderOrder=4,n.add(a);let o=Xt(),s=new O(zr,o);s.name=`vane-wildfire-clusters-${t}`,s.frustumCulled=!1,s.renderOrder=6,n.add(s);let c=new h(Pr,Fr,56);c.name=`vane-wildfire-embers-${t}`,c.frustumCulled=!1,c.renderOrder=7,n.add(c);let l=new h(Ir,Lr,16);return l.name=`vane-wildfire-smoke-${t}`,l.frustumCulled=!1,l.renderOrder=5,n.add(l),u.add(n),{group:n,waterMesh:a,waterMat:r,clusterMesh:s,clusterMat:o,embers:c,smokes:l}}),Vr=0,Hr=0,Ur=new i;Ur.name=`vane-fog-split-vortex`,Ur.visible=!1;let Wr=en(),Gr=new O(y,Wr);Gr.rotation.x=-Math.PI/2,Gr.position.y=.085,Gr.renderOrder=4;let Kr=en(),qr=new O(y,Kr);qr.rotation.x=-Math.PI/2,qr.position.y=.42,qr.renderOrder=5,Ur.add(Gr,qr),u.add(Ur);let Jr=new m(2.6,2.6),Yr=Array.from({length:3},(e,t)=>{let n=new i;n.name=`vane-clone-burst-${t}`,n.visible=!1;let r=tn(),a=new O(y,r);a.rotation.x=-Math.PI/2,a.position.y=.095,a.renderOrder=4,n.add(a);let o=[],s=Array.from({length:7},(e,r)=>{let a=new i;a.name=`vane-clone-burst-cloud-${t}-${r}`;let s=nn();s.uniforms.uSeed.value=t*5.1+r*2.7,o.push(s);let c=new O(Jr,s);c.rotation.x=-.62,c.renderOrder=6;let l=new O(Jr,s);return l.rotation.set(-.45,Math.PI/2,.18),l.renderOrder=6,a.add(c,l),n.add(a),a});return u.add(n),{active:!1,age:0,duration:1.05,x:0,z:0,scale:1,group:n,ringMesh:a,ringMat:r,cloudMats:o,clouds:s}}),Xr=0,Zr=0,Qr=new i;Qr.name=`vane-spooky-channel-4b`,Qr.visible=!1;let $r=rn(),ei=new O(C,$r);ei.rotation.x=-Math.PI/2,ei.position.set(-8.6,.095,0),ei.renderOrder=4;let ti=rn(),ni=new O(C,ti);ni.rotation.set(-Math.PI/2,-.15,0),ni.position.set(-6.4,1.05,0),ni.renderOrder=5,Qr.add(ei,ni),u.add(Qr);let ri=new i;ri.name=`vane-lantern-mast-corona`,ri.visible=!1;let ii=an(),ai=[0,Math.PI/4,Math.PI/2,Math.PI*3/4];for(let e=0;e<ai.length;e++){let t=new O(Rr,ii);t.name=`vane-mast-corona-fin-${e}`,t.rotation.set(e%2==0?.16:-.16,ai[e],0),t.scale.set(2.35,2.45+e%2*.32,1),t.renderOrder=8,ri.add(t)}let oi=new f({color:3994268,transparent:!0,opacity:.48,depthWrite:!1}),si=new O(T,oi);si.position.y=.32,si.scale.setScalar(.82),si.renderOrder=7,ri.add(si),u.add(ri);let ci=0,li=new f({color:0xffc648,transparent:!0,opacity:0,blending:2,depthWrite:!1}),ui=new O(T,li);ui.name=`sunburst-charge-orb`,ui.visible=!1,ui.renderOrder=6,u.add(ui);let di=Mt(),fi=new O(y,di);fi.name=`sunburst-charge-arc`,fi.rotation.x=-Math.PI/2,fi.position.y=.072,fi.visible=!1,fi.renderOrder=4,u.add(fi);let pi=new f({color:0xff8a2b,transparent:!0,opacity:0,blending:2,depthWrite:!1}),mi=new O(E,pi);mi.name=`ram-prow-glow-wedge`,mi.visible=!1,mi.renderOrder=6,u.add(mi);let hi=Rt(),gi=new O(y,hi);gi.name=`ram-prow-torpedo-wave`,gi.rotation.x=-Math.PI/2,gi.position.y=.075,gi.visible=!1,gi.renderOrder=5,u.add(gi);let _i=Ht(0xffb838,0xfff0b0),vi=new O(y,_i);vi.name=`ram-prow-impact-shockwave`,vi.rotation.x=-Math.PI/2,vi.position.y=.11,vi.visible=!1,vi.renderOrder=6,u.add(vi);let yi=-1,bi=6,xi=.55,Si=new t({color:0xdce4ee,roughness:.35,metalness:.28,emissive:3520767,emissiveIntensity:.55}),Ci=new O(te,Si);Ci.name=`harpoon-spear-vfx`,Ci.visible=!1,Ci.renderOrder=6,u.add(Ci);let wi=new t({color:0xe8d2a0,roughness:.72,metalness:.05,emissive:0xffc64a,emissiveIntensity:.25}),Ti=new O(D,wi);Ti.name=`harpoon-rope-vfx`,Ti.visible=!1,Ti.renderOrder=5,u.add(Ti);let Ei=Ht(0xffe066,5437183),Di=new O(y,Ei);Di.name=`harpoon-yank-flash`,Di.rotation.x=-Math.PI/2,Di.position.y=.12,Di.visible=!1,Di.renderOrder=6,u.add(Di);let Oi=-1,ki=.45,Ai=new t({color:0xff6d28,roughness:.38,metalness:.18,emissive:0xff9a28,emissiveIntensity:1.4}),ji=Array.from({length:6},(e,t)=>{let n=new O(T,Ai);return n.name=`mortar-shell-${t}`,n.scale.setScalar(.75),n.visible=!1,n.renderOrder=6,u.add(n),{active:!1,age:0,duration:.9,startX:0,startZ:0,targetX:0,targetZ:0,peakHeight:11.5,spawnBurnZone:!1,burnDurationSec:3.5,burnRadius:4.6,mesh:n}}),Mi=Mt(),Ni=new O(y,Mi);Ni.name=`mortar-drag-reticle`,Ni.rotation.x=-Math.PI/2,Ni.position.y=.074,Ni.visible=!1,Ni.renderOrder=5,u.add(Ni);let Pi=Array.from({length:3},(e,t)=>{let n=zt(),r=new O(y,n);return r.name=`mortar-burn-zone-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.07,r.visible=!1,r.renderOrder=4,u.add(r),{localActive:!1,x:0,z:0,radius:4.5,remainingSec:0,maxSec:3.5,mesh:r,mat:n}}),Fi=0,Ii=0,Li=0,Ri=Bt(),zi=new O(C,Ri);zi.name=`lumen-prism-beam`,zi.visible=!1,zi.renderOrder=6,u.add(zi);let Bi=new f({color:7796991,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),Vi=new O(j,Bi);Vi.name=`lumen-prism-impact-glow`,Vi.rotation.x=-Math.PI/2,Vi.position.y=.16,Vi.visible=!1,Vi.renderOrder=6,u.add(Vi);let Hi=Array.from({length:5},(e,t)=>{let n=new Float32Array(27),r=new x;r.setAttribute(`position`,new ne(n,3));let i=new b({color:6485759,transparent:!0,opacity:0,depthWrite:!1,blending:2}),a=new ee(r,i);return a.name=`arc-coil-chain-${t}`,a.visible=!1,a.frustumCulled=!1,a.renderOrder=6,u.add(a),{active:!1,age:0,duration:.36,ax:0,az:0,bx:0,bz:0,positions:n,geom:r,mat:i,line:a}}),Ui=0,Wi=Ht(5043967,0xffe066),Gi=new O(y,Wi);Gi.name=`arc-coil-emp-shockring`,Gi.rotation.x=-Math.PI/2,Gi.position.y=.115,Gi.visible=!1,Gi.renderOrder=6,u.add(Gi);let Ki=-1,qi=12,Ji=.62,Yi=Ht(0xffd447,0xfff8dc),Xi=new O(y,Yi);Xi.name=`pearl-siphon-blast-ring`,Xi.rotation.x=-Math.PI/2,Xi.position.y=.118,Xi.visible=!1,Xi.renderOrder=7,u.add(Xi);let Zi=-1,Qi=26,$i=.58,ea=Ht(0xff4a36,0xfff0d4),ta=new O(y,ea);ta.name=`player-hull-impact-ring`,ta.rotation.x=-Math.PI/2,ta.position.y=.112,ta.visible=!1,ta.renderOrder=7,u.add(ta);let na=-1,ra=.42,ia=Vt(),aa=new O(y,ia);aa.name=`wake-snap-drift-wave`,aa.rotation.x=-Math.PI/2,aa.position.y=.072,aa.visible=!1,aa.renderOrder=5,u.add(aa);let oa=Ht(0xffd84a,5439464),sa=new O(y,oa);sa.name=`perfect-wake-gold-ring`,sa.rotation.x=-Math.PI/2,sa.position.y=.125,sa.visible=!1,sa.renderOrder=6,u.add(sa);let ca=-1,la=.72,ua=0,da=new i;da.name=`bounty-signal-buoy`,da.visible=!1;let fa=new i;fa.name=`bounty-signal-buoy-fallback`;let pa=Dt(0xe8b542,{roughness:.36,metalness:.26,emissiveHex:9198088,emissiveIntensity:.45}),ma=new O(ae,pa);ma.position.set(0,.52,0);let ha=new f({color:0xffe878,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),ga=new O(oe,ha);ga.position.set(0,1.52,0),fa.add(ma,ga);let _a=new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uReady:{value:0}},vertexShader:`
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
    `}),va=new O(y,_a);va.name=`bounty-buoy-water-ripple`,va.rotation.x=-Math.PI/2,va.position.y=.065,va.scale.set(8.2,8.2,1),va.renderOrder=4;let ya=new i;ya.name=`bounty-arena-buoy-glb-holder`,ya.scale.setScalar(1.42);let ba=!1,xa=!1,Sa=null,Ca=null,wa=0,Ta=0;function Ea(){ba||g||(ba=!0,Ct.load(yt).then(e=>{if(g||!e)return;let t=e.clone(!0);L(t),ya.add(t),Sa=t.getObjectByName(`Buoy_Bell`)??null,Ca=t.getObjectByName(`Buoy_Pennant`)??null,wa=Sa?.rotation.z??0,Ta=Ca?.rotation.y??0,xa=!0,fa.visible=!1}))}let Da=new i;Da.name=`bounty-arena-plunder-cluster`;let Oa=Dt(9328173,{roughness:.72,metalness:.08}),ka=Dt(0xd6a642,{roughness:.38,metalness:.26,emissiveHex:3875844,emissiveIntensity:.16}),Aa=new w(1.12,.56,.76),ja=new n(.38,.38,1.12,10,1,!1,0,Math.PI);ja.rotateZ(Math.PI/2);let Ma=new w(.14,.62,.8),Na=new w(.18,.2,.1),Pa=[],Fa=[{x:-3.25,z:-1.45,rotY:.42,rotZ:.44,phase:.3},{x:3.3,z:1.55,rotY:-.95,rotZ:-.38,phase:2.1}];for(let e=0;e<Fa.length;e++){let t=Fa[e],n=new i;n.name=`bounty-plunder-barrel-${e}`;let r=new O(Me,Ne);r.scale.setScalar(.56);let a=new O(Ie,Z);a.position.y=.25,a.scale.setScalar(.56);let o=new O(Ie,Z);o.position.y=-.25,o.scale.setScalar(.56),n.add(r,a,o),n.position.set(t.x,.18,t.z),n.rotation.set(.18,t.rotY,t.rotZ),Da.add(n),Pa.push({group:n,baseY:.18,phase:t.phase,baseRotX:.18,baseRotZ:t.rotZ})}let Ia=[{x:3.05,z:-1.85,rotY:-.62,phase:1.2},{x:-2.95,z:2.05,rotY:2.25,phase:3.4}];for(let e=0;e<Ia.length;e++){let t=Ia[e],n=new i;n.name=`bounty-plunder-chest-${e}`;let r=new O(Aa,Oa);r.position.y=.08;let a=new O(ja,Oa);a.position.y=.35;let o=new O(Ma,ka);o.position.set(-.34,.14,0);let s=new O(Ma,ka);s.position.set(.34,.14,0);let c=new O(Na,ka);c.position.set(0,.22,.39),n.add(r,a,o,s,c),n.position.set(t.x,.14,t.z),n.rotation.set(.06,t.rotY,-.07),Da.add(n),Pa.push({group:n,baseY:.14,phase:t.phase,baseRotX:.06,baseRotZ:-.07})}let La=new s({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPatrolAngle:{value:0},uActive:{value:0}},vertexShader:`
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
    `}),Ra=new O(y,La);Ra.name=`bounty-patrol-wake-foam`,Ra.rotation.x=-Math.PI/2,Ra.position.y=.058,Ra.scale.set(23.2,23.2,1),Ra.renderOrder=3,da.add(fa,ya,va,Da,Ra),L(da),u.add(da);let za=new i;za.name=`bounty-arena-shipwreck-ring`,za.visible=!1,u.add(za);let Ba=[],Va=!1,Ha=!1;function Ua(){Va||g||(Va=!0,Ct.load(bt).then(e=>{if(g||!e)return;let t=e.getObjectByName(`Wreck_Hull_Intact`),n=e.getObjectByName(`Wreck_Ribcage_Broken`),r=e.getObjectByName(`Rope_Buoy_Pair`),a=[{proto:t,x:-13.5,z:-10.5,rotY:.44,scale:1.16,phase:0},{proto:t,x:13.5,z:-10.5,rotY:2.7,scale:1.16,phase:1.9},{proto:n,x:-14.2,z:9.8,rotY:-.64,scale:1.12,phase:3.1},{proto:n,x:14.2,z:9.8,rotY:3.78,scale:1.12,phase:4.4},{proto:r,x:0,z:-16.2,rotY:0,scale:1.12,phase:.8},{proto:r,x:-17.8,z:-.4,rotY:1.48,scale:1.12,phase:2.5},{proto:r,x:17.8,z:-.4,rotY:-1.48,scale:1.12,phase:5.2}];for(let e=0;e<a.length;e++){let t=a[e];if(!t.proto)continue;let n=new i;n.name=`arena-prop-${e}`;let r=t.proto.clone(!0);L(r),n.add(r),n.position.set(t.x,0,t.z),n.rotation.y=t.rotY,n.scale.setScalar(t.scale),za.add(n),Ba.push({holder:n,phase:t.phase,baseY:0})}Ha=!0}))}let Wa=new i;Wa.name=`bounty-boss-attachments-world`,Wa.visible=!1,u.add(Wa);let Ga=jt(Wa),Ka=new i;Ka.name=`boss-region-arena-group`,Ka.visible=!1,u.add(Ka);let qa=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorAccent:{value:new _(0xf26b5b)},uColorGlow:{value:new _(6485996)}},vertexShader:`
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
    `}),Ja=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new _(6485996)}},vertexShader:`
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
    `}),Ya=new s({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new _(5436138)}},vertexShader:`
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
    `}),Xa=new m(1,1),Za=new O(Xa,qa);Za.name=`region-arena-west-barrier`,Za.rotation.y=Math.PI/2,Za.renderOrder=7;let Qa=new O(Xa,qa);Qa.name=`region-arena-east-barrier`,Qa.rotation.y=-Math.PI/2,Qa.renderOrder=7;let $a=new O(y,Ja);$a.name=`region-arena-north-edge`,$a.rotation.x=-Math.PI/2,$a.position.y=.34,$a.renderOrder=6;let eo=new O(y,Ja);eo.name=`region-arena-south-edge`,eo.rotation.x=-Math.PI/2,eo.position.y=.34,eo.renderOrder=6;let to=new O(y,Ja);to.name=`region-arena-west-foam`,to.rotation.x=-Math.PI/2,to.rotation.z=Math.PI/2,to.position.y=.34,to.renderOrder=6;let no=new O(y,Ja);no.name=`region-arena-east-foam`,no.rotation.x=-Math.PI/2,no.rotation.z=Math.PI/2,no.position.y=.34,no.renderOrder=6,Ka.add(Za,Qa,$a,eo,to,no);let ro=mt(Ka,Ct,Ya,y,10),io=0;function ao(){if(p)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(u),p=!0,!0):!1}function oo(e,t){let n=e.bx-e.ax,r=e.bz-e.az,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=8;i++){let c=i/8,l=Math.sin(c*Math.PI),u=i===0||i===8?0:Math.sin(i*9.1+t*44)*.92*l,d=.65+l*1.15+Math.cos(i*6.3+t*32)*.25*l,f=i*3;s[f]=e.ax+n*c+a*u,s[f+1]=d,s[f+2]=e.az+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function so(e,t,n,r){let i=Pi[Fi];Fi=(Fi+1)%3,i.localActive=!0,i.x=e,i.z=t,i.radius=n,i.remainingSec=r,i.maxSec=Math.max(.1,r)}function co(e){let t=Number.isFinite(e)&&e>0?Math.min(e,.1):0;return ua<=0||t<=0?t:(ua=Math.max(0,ua-t),t*.18)}function lo(e,t,n,r=!1,i){let a=Math.cos(n),o=-Math.sin(n),s=i?.side??`both`,c=!!(i?.isCrit||r),l=s=>{let l=Math.sin(n)*s*1.15,u=Math.cos(n)*s*1.15,d=e+l,f=t+u;if(U(d,.82,f,r?12:7,c?0xffe46b:0xffb347,0xffffff,r?6:3.8,r?5.6:3.8,r?1.12:.78,r?.65:.45),U(d+l*.4,.95,f+u*.4,r?6:4,0xd8e2ec,9083560,2.4,2.6,.85,.55),typeof i?.targetX==`number`&&typeof i?.targetZ==`number`){let e=r||c?3:2,t=Math.hypot(i.targetX-d,i.targetZ-f),n=Math.max(.36,Math.min(.56,t/42));for(let t=0;t<e;t++){let r=(t-(e-1)*.5)*.95,s=d+a*r,l=f+o*r,u=(t-(e-1)*.5)*.85*a,p=(t-(e-1)*.5)*.85*o;je(s,l,i.targetX+u,i.targetZ+p,n+t*.045,c)}}};s===`port`?l(-1):(s===`starboard`||l(-1),l(1))}function uo(e,t,n=6){yi=0,bi=Math.max(2.5,n),vi.position.set(e,.11,t),vi.scale.setScalar(1.2),vi.visible=!0,U(e,.6,t,14,0xffc852,0xe8fbff,6.5,6.2,1.1,.72)}function fo(e,t,n,r){Oi=0,Di.position.set(n,.12,r),Di.scale.setScalar(1.2),Di.visible=!0,mo([{x:e,z:t},{x:n,z:r}]),U(n,.55,r,10,0xffe46b,7534847,4.8,5.2,.95,.58)}function po(e,t,n,r,i={}){let a=ji[0];for(let e=0;e<ji.length;e++)if(!ji[e].active){a=ji[e];break}a.active=!0,a.age=0,a.duration=Math.max(.25,i.durationSec??.92),a.startX=e,a.startZ=t,a.targetX=n,a.targetZ=r,a.peakHeight=Math.max(4,i.peakHeight??11.5),a.spawnBurnZone=!!i.spawnBurnZone,a.burnDurationSec=Math.max(.5,i.burnDurationSec??3.5),a.burnRadius=Math.max(2,i.burnRadius??4.6),a.mesh.position.set(e,.9,t),a.mesh.visible=!0}function mo(e){if(e.length<2)return;let t=Math.min(5,e.length-1);for(let n=0;n<t;n++){let t=Hi[n%5];for(let e=0;e<Hi.length;e++)if(!Hi[e].active){t=Hi[e];break}t.active=!0,t.age=0,t.duration=.36,t.ax=e[n].x,t.az=e[n].z,t.bx=e[n+1].x,t.bz=e[n+1].z,oo(t,n*1.1),t.line.visible=!0,t.mat.opacity=.96}}function ho(e,t,n=12){Ki=0,qi=Math.max(4,n),Gi.position.set(e,.115,t),Gi.scale.setScalar(1.5),Gi.visible=!0,U(e,.55,t,14,5043967,0xffe266,7.2,4.6,.95,.62)}function go(e,t,n=26){Zi=0,Qi=Math.max(8,n),Xi.position.set(e,.118,t),Xi.scale.setScalar(2.4),Xi.visible=!0,U(e,1.35,t,16,0xfff8d6,0xffc838,12.5,6.2,1.25,.72),U(e,.45,t,10,0xffffff,0xffe27a,10,4.2,1.05,.64)}function _o(e,t,n=40){na=0,ta.position.set(e,.112,t),ta.scale.setScalar(1.4),ta.visible=!0;let r=n>=70;U(e,.85,t,r?8:6,0xc97b36,0xffb24c,6.4,5.4,.85,.56),U(e,.95,t,r?7:5,0xff4632,0xfff2ba,5.8,4.6,.78,.44),U(e,.35,t,5,0xf4fcff,0x9be7ff,5.2,3.8,.88,.52)}function vo(e,t,n){if(n===`breach`)na=0,ta.position.set(e,.24,t),ta.scale.setScalar(2.6),ta.visible=!0,U(e,1.05,t,14,0x9e6230,0xffa842,7.6,6.8,1.05,.82),U(e,1.15,t,10,0xff4828,0xfff4b8,6.8,5.6,.92,.58),U(e,.42,t,12,0xf2fdff,6482175,7.2,5.4,1.05,.72),U(e,1.35,t,8,3883596,6845056,3.2,4.6,1.35,1.15);else if(n===`crack_1`||n===`crack_2`){let r=n===`crack_1`?.85:-.75,i=n===`crack_1`?-.55:.65;U(e+r,.9,t+i,10,9393448,0xffc660,6.2,5.8,.92,.74),U(e+r,1,t+i,8,0xff6b35,0xfff0b2,5.2,4.8,.85,.52),U(e+r,1.2,t+i,7,3752010,0xd8e8f2,2.8,4.8,1.25,1.05)}else n===`plunge`?(U(e,.45,t,14,0xf6feff,4908287,7.2,5.6,.92,.42),U(e,.78,t,8,9262120,0xd09250,5.4,4.4,.8,.44),U(e,.35,t,8,0xffffff,0x9cf4ff,3.8,3.6,.72,.36)):n===`final_bubbles`&&U(e,.32,t,10,0xf8ffff,8319743,3.6,3.4,.68,.3)}function yo(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=-i,o=r,s=e-r*1.9,c=t-i*1.9;vn=0,_n.position.set(e,.38,t),_n.scale.setScalar(2.2),_n.visible=!0,xn=.85,bn=xn,Sn=!1,U(s+a*1.1,.35,c+o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56),U(s-a*1.1,.35,c-o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56)}function bo(e,t,n){ca=0,sa.position.set(e,.125,t),sa.scale.setScalar(1.4),sa.visible=!0,ua=Math.max(ua,ht),r.onHitStop?.(ht,`perfect_wake`),yo(e,t,n),U(e,.45,t,12,0xffe054,6488042,5.4,5,1,.65)}function xo(e,t){ua=Math.max(ua,gt),r.onHitStop?.(gt,`boss_break`),U(e,1.2,t,18,0xffd84a,0xffffff,7.2,7,1.25,.85)}function So(e,t,n){let r=!!(n&&/lumen|voltaic|abyss|lantern/i.test(n));U(e,1.35,t,16,r?5437183:0xf4b24e,r?0xffe872:0xe86b5e,6.8,6.8,1.18,.82)}function Co(e,t,n,r=0){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=(r-1)*1.15;U(e+i*2.2+o*c,1.05,t+a*2.2+s*c,8,0xffd858,0xff6e24,4.4,3.6,.92,.45)}function wo(e,t,n=1){U(e,.35,t,12,0xeefaff,7139071,4.6*n,7.4*n,.95*n,.62)}function To(e,t){pt=0,ft.position.set(e,.12,t),ft.scale.setScalar(1.4),ft.visible=!0,U(e,.72,t,14,4126463,0xffe86b,6.4,5.8,1.02,.56)}function Eo(e,t,n,r=!1){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=e-i*2.1,l=t-a*2.1;vn=0,_n.position.set(e,.38,t),_n.scale.setScalar(2.2),_n.visible=!0,xn=r?1.05:.88,bn=xn,Sn=r;let u=r?0xffe054:2944767;U(c+o*1.25,.42,l+s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58),U(c-o*1.25,.42,l-s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58)}function Do(e,t,n=!1){vn=0,_n.position.set(e,.38,t),_n.scale.setScalar(2.3),_n.visible=!0,xn=Math.max(xn,n?1.05:.85),bn=Math.max(bn,n?.95:.72),n&&(Sn=!0),U(e,.75,t,n?16:12,n?0xffe054:5175039,0xffffff,6.8,5.2,1.05,.56)}function Oo(e,t,n=!1){if(g)return;let r=n?0:t,i=e?Math.min(6,e.length):0,a=0;for(let t=0;t<6;t++){let n=mr[t],o=e&&t<i?e[t]:null;if(!o||!o.points||o.points.length<2){n.mesh.visible=!1;continue}ao(),u.visible=!0,a+=1;let s=o.points,c=s.length,l=n.positions,d=0;for(let e=0;e<16;e++){let t=e/15,n=t*(c-1),r=Math.min(c-1,Math.floor(n)),i=Math.min(c-1,r+1),a=n-r,o=s[r].x+(s[i].x-s[r].x)*a,u=s[r].z+(s[i].z-s[r].z)*a,f=s[Math.max(0,r-1)],p=s[Math.min(c-1,i)],m=p.x-f.x,h=p.z-f.z,g=Math.hypot(m,h);if(g>.001?(m/=g,h/=g):(m=1,h=0),e>0){let t=(e-1)*6,n=.5*(l[t]+l[t+3]),r=.5*(l[t+2]+l[t+5]);d+=Math.hypot(o-n,u-r)}let _=-h,v=m,y=.34+Math.sin(t*Math.PI)*.44,b=e*6;l[b+0]=o+_*y,l[b+1]=.12,l[b+2]=u+v*y,l[b+3]=o-_*y,l[b+4]=.12,l[b+5]=u-v*y}n.geom.getAttribute(`position`).needsUpdate=!0,n.mat.uniforms.uTime.value=r,n.mat.uniforms.uPathLength.value=Math.max(4,d),n.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,o.progress)),n.mesh.visible=!0}hr=a}function ko(e,t,n=!1){if(g)return;let r=n?0:t;yr.uniforms.uTime.value=r,xr.uniforms.uTime.value=r;let i=e?Math.min(8,e.length):0;Tr=i,i>0&&(ao(),u.visible=!0);for(let t=0;t<8;t++){let n=wr[t];if(t>=i||!e){n.ballGroup.visible=!1,n.trailMesh.visible=!1;continue}let a=e[t];n.ballGroup.visible=!0;let o=Math.max(.88,(a.radius??1.15)*.96);n.ballGroup.position.set(a.x,.96,a.z),n.ballGroup.scale.setScalar(o);let s=a.vx??0,c=a.vz??0,l=s*s+c*c,u=1,d=0;if(l>.001){let e=1/Math.sqrt(l);u=s*e,d=c*e,I.set(u,0,d),R.setFromUnitVectors(ce,I),n.ballGroup.quaternion.copy(R)}let f=.88+.2*Math.sin(r*22+t*1.9);n.backRimMesh.scale.setScalar(1+.04*Math.sin(r*16+t)),n.plumeOuter.scale.set(1,f,1);let p=Math.sin(r*11+t*2.2);n.mistA.position.set(.14*p,-1.92,.08*Math.cos(r*10+t)),n.mistB.position.set(-.16*p,-2.52,-.09*Math.sin(r*9+t));let m=a.trail,h=n.trailPositions,g=0;if(m&&m.length>=2){let e=m.length;for(let t=0;t<16;t++){let n=t/15,r=n*(e-1),i=Math.min(e-1,Math.floor(r)),a=Math.min(e-1,i+1),s=r-i,c=m[i].x+(m[a].x-m[i].x)*s,l=m[i].z+(m[a].z-m[i].z)*s,f=m[Math.max(0,i-1)],p=m[Math.min(e-1,a)],_=p.x-f.x,v=p.z-f.z,y=Math.hypot(_,v);if(y>.001?(_/=y,v/=y):(_=u,v=d),t>0){let e=(t-1)*6,n=.5*(h[e]+h[e+3]),r=.5*(h[e+2]+h[e+5]);g+=Math.hypot(c-n,l-r)}let b=-v,x=_,S=(.18+Math.sin(n*Math.PI)*.54+n*.24)*o,C=t*6;h[C+0]=c+b*S,h[C+1]=.14,h[C+2]=l+x*S,h[C+3]=c-b*S,h[C+4]=.14,h[C+5]=l-x*S}}else{let e=4.2;g=e;let t=-d,n=u;for(let r=0;r<16;r++){let i=r/15,s=(1-i)*e,c=a.x-u*s,l=a.z-d*s,f=(.16+i*.44)*o,p=r*6;h[p+0]=c+t*f,h[p+1]=.14,h[p+2]=l+n*f,h[p+3]=c-t*f,h[p+4]=.14,h[p+5]=l-n*f}}n.trailGeom.getAttribute(`position`).needsUpdate=!0,n.trailMat.uniforms.uTime.value=r,n.trailMat.uniforms.uTrailLength.value=Math.max(3,g),n.trailMat.uniforms.uIntensity.value=.95,n.trailMesh.visible=!0}}function Ao(e,t,n=0,r=!1){if(g)return;let i=r?0:t,a=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n),o=e?.windup,s=e?.beam;if(o&&o.active){ao(),u.visible=!0;let e=o.heading??o.angle??0,t=Math.max(4,o.length??24),n=Math.max(1.8,o.width??4.2),r=Math.max(0,Math.min(1,o.progress)),s=Math.cos(e),c=-Math.sin(e);Er.visible=!0,Er.position.set(o.originX+t*.5*s,0,o.originZ+t*.5*c),Er.rotation.set(0,e,0),Or.scale.set(n*.5*1.55,t*.5*1.08,1),Dr.uniforms.uTime.value=i,Dr.uniforms.uWorldLength.value=t,Dr.uniforms.uWorldWidth.value=n,Dr.uniforms.uProgress.value=r;let l=o.mouthX??o.originX,d=o.mouthY??1.55,f=o.mouthZ??o.originZ;kr.visible=!0,kr.position.set(l,d,f);let p=.85+r*1.15+.14*Math.sin(i*20);kr.scale.setScalar(p),kr.rotation.y=i*1.2,Ar.uniforms.uTime.value=i,Ar.uniforms.uIntensity.value=.65+r*.35,a>0&&(jr+=a,jr>=.065&&(jr=0,U(l+s*.45,Math.max(.55,d),f+c*.45,2,0xb8ff78,2025578,3.2,2.6,.44,.42)))}else Er.visible=!1,s&&s.active||(kr.visible=!1);if(s&&s.active){ao(),u.visible=!0;let e=Math.max(4,s.length??24),t=Math.max(0,Math.min(1,s.progress??.5)),n=e*Math.min(1,.38+t*1.05),r=Math.cos(s.heading),o=-Math.sin(s.heading);P.set(s.mouthX,s.mouthY,s.mouthZ),F.set(s.mouthX+r*n,.42,s.mouthZ+o*n),I.subVectors(F,P);let c=Math.max(.5,I.length());I.divideScalar(c),R.setFromUnitVectors(ce,I),Mr.visible=!0,Mr.position.addVectors(P,F).multiplyScalar(.5),Mr.quaternion.copy(R);let l=3.85+Math.sin(t*Math.PI)*.65;Mr.scale.set(l,c,l),Nr.uniforms.uTime.value=i,Nr.uniforms.uIntensity.value=Math.min(1,Math.sin(t*Math.PI)*1.45+.38),kr.visible=!0,kr.position.copy(P),kr.scale.setScalar(1.65+.32*Math.sin(i*24)),kr.rotation.y=i*1.8,Ar.uniforms.uTime.value=i,Ar.uniforms.uIntensity.value=1,a>0&&(Hr+=a,Hr>=.048&&(Hr=0,U(s.mouthX+r*1.8,Math.max(.55,s.mouthY-.1),s.mouthZ+o*1.8,3,0xc8ff82,2289776,4.8,3,.54,.48)))}else Mr.visible=!1;let c=e?.zones,l=c?Math.min(2,c.length):0,d=0;for(let e=0;e<2;e++){let t=Br[e],n=c&&e<l?c[e]:null;if(!n||n.remainingSec<=0){t.group.visible=!1;continue}ao(),u.visible=!0,d+=1,t.group.visible=!0;let r=Math.max(4,n.length??24),a=Math.max(1.8,n.width??4.2),o=Math.max(.5,n.maxDurationSec??10),s=n.ageSec??Math.max(0,o-n.remainingSec),f=Math.min(1,s/.3),p=Math.min(1,n.remainingSec/1.15),m=Math.max(0,Math.min(1,f*p)),h=Math.min(1,.25+s/.52),g=Math.cos(n.heading),_=-Math.sin(n.heading),v=n.originX+r*.5*g,y=n.originZ+r*.5*_;t.group.position.set(v,0,y),t.group.rotation.set(0,n.heading,0),t.waterMesh.rotation.set(-Math.PI/2,0,-Math.PI/2),t.waterMesh.scale.set(a*.5*1.75,r*.5*1.08,1),t.waterMat.uniforms.uTime.value=i,t.waterMat.uniforms.uWorldLength.value=r,t.waterMat.uniforms.uWorldWidth.value=a,t.waterMat.uniforms.uFade.value=m,t.waterMat.uniforms.uIgnite.value=h;let b=(.96+.1*Math.sin(i*7.2+e))*(.45+.55*m);t.clusterMesh.scale.set(r/24,b,a/4.2),t.clusterMat.uniforms.uTime.value=i+e*3.7,t.clusterMat.uniforms.uFade.value=m,t.clusterMat.uniforms.uIgnite.value=h;for(let n=0;n<56;n++){let o=Math.sin(n*12.9898+e*78.233)*43758.5453,s=Math.sin(n*93.989+e*31.415)*24634.6345,c=o-Math.floor(o),l=s-Math.floor(s),u=((i*(.58+c*.52)+l)%1+1)%1,d=(c*1.37+l*.43)%1;if(d>h){z.scale.set(0,0,0),z.updateMatrix(),t.embers.setMatrixAt(n,z.matrix);continue}let f=(d-.5)*r*.94+Math.sin(i*3.6+n)*.42,p=(l-.5)*a*.88+Math.cos(i*3.1+n*1.7)*.48,g=.25+u*(2.8+c*1.9),_=Math.sin(u*Math.PI)*(.58+c*.68)*m;z.position.set(f,g,p),z.rotation.set(i*3.2+n,i*2.4+n,0),z.scale.setScalar(Math.max(.001,_)),z.updateMatrix(),t.embers.setMatrixAt(n,z.matrix)}t.embers.instanceMatrix.needsUpdate=!0;for(let n=0;n<16;n++){let o=Math.sin(n*41.123+e*19.7)*31415.9265,s=Math.sin(n*67.891+e*53.1)*16180.3398,c=o-Math.floor(o),l=s-Math.floor(s),u=((i*(.34+c*.22)+l)%1+1)%1,d=(n+.5)/16;if(d>h){z.scale.set(0,0,0),z.updateMatrix(),t.smokes.setMatrixAt(n,z.matrix);continue}let f=(d-.5)*r*.9+Math.sin(i*1.5+n)*.55,p=(l-.5)*a*.65+Math.cos(i*1.3+n)*.45,g=1.65+u*2.45,_=Math.sin(u*Math.PI)*(.65+u*1.15)*m;z.position.set(f,g,p),z.rotation.set(i*.6+n,i*.8+n,0),z.scale.setScalar(Math.max(.001,_)),z.updateMatrix(),t.smokes.setMatrixAt(n,z.matrix)}t.smokes.instanceMatrix.needsUpdate=!0}Vr=d}function jo(e,t,n=1){if(g)return;ao(),u.visible=!0;let r=Yr[Xr%3];Xr+=1,r.active=!0,r.age=0,r.duration=1.05,r.x=e,r.z=t,r.scale=Math.max(.65,n),r.group.position.set(e,0,t),r.group.visible=!0,U(e,1.05,t,16,2943132,9369812,6.4*r.scale,5.4*r.scale,.72*r.scale,.74)}function Mo(e,t,n,r=!1){if(g)return;let i=r?0:t,a=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(e&&e.active){ao(),u.visible=!0;let t=Math.max(5,e.radius??8.5),n=Math.max(0,Math.min(1,e.progress)),r=e.intensity??1;Ur.visible=!0,Ur.position.set(e.x,0,e.z),Gr.scale.set(t,t,1),Wr.uniforms.uTime.value=i,Wr.uniforms.uWorldRadius.value=t,Wr.uniforms.uProgress.value=n,Wr.uniforms.uIntensity.value=r;let a=t*(.72+n*.14);qr.scale.set(a,a,1),qr.position.y=.42+Math.sin(n*Math.PI)*.32,Kr.uniforms.uTime.value=i*1.14+2.1,Kr.uniforms.uWorldRadius.value=a,Kr.uniforms.uProgress.value=n,Kr.uniforms.uIntensity.value=r*.3}else Ur.visible=!1;let o=0;for(let e=0;e<Yr.length;e++){let t=Yr[e];if(!t.active)continue;if(t.age+=a,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}o+=1;let n=Math.max(0,Math.min(1,t.age/t.duration)),r=1-(1-n)*(1-n);t.group.visible=!0,t.ringMesh.scale.setScalar((2.8+r*6.8)*t.scale),t.ringMat.uniforms.uTime.value=i,t.ringMat.uniforms.uProgress.value=n;let s=Math.sin(Math.min(1,n*1.1)*Math.PI)*.58*(1-n*.42);for(let e=0;e<t.clouds.length;e++){let a=t.clouds[e],o=t.cloudMats[e];o.uniforms.uTime.value=i,o.uniforms.uOpacity.value=Math.max(0,s);let c=e/t.clouds.length*Math.PI*2+n*.85,l=(e===0?.25:.65+e%3*.35)*(.65+r*3.2)*t.scale,u=(.75+r*(2.2+e%3*.75))*t.scale;a.position.set(Math.cos(c)*l,u,Math.sin(c)*l),a.rotation.y=c+n*.6,a.scale.setScalar((.72+r*1.45)*t.scale)}}Zr=o}function No(e,t,n=0,r=!1){if(g)return;let i=r?0:t,a=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(!e||!e.active){Qr.visible=!1,ri.visible=!1;return}ao(),u.visible=!0;let o=Math.max(0,Math.min(1,e.progress)),s=Math.max(12,(e.radius??15)*1.25),c=.88+o*.16,l=e.shipHeading??0;Qr.visible=!0,Qr.position.set(e.mastX,0,e.mastZ),Qr.rotation.set(0,l+.36,0);let d=s,f=s*.78;ei.position.set(-d*.46,.095,0),ei.scale.set(d,f,1),$r.uniforms.uTime.value=i,$r.uniforms.uProgress.value=o,$r.uniforms.uIntensity.value=c;let p=d*.72,m=f*.62;ni.position.set(-p*.46,Math.max(.95,e.mastY*.45),0),ni.scale.set(p,m,1),ti.uniforms.uTime.value=i*1.12+1.7,ti.uniforms.uProgress.value=o,ti.uniforms.uIntensity.value=c*.56,ri.visible=!0,ri.position.set(e.mastX,e.mastY-.15,e.mastZ);let h=.92+o*.38+.06*Math.sin(i*12);ri.scale.setScalar(h),ri.rotation.y=i*.32,ii.uniforms.uTime.value=i,ii.uniforms.uIntensity.value=.92+o*.18,si.scale.setScalar(.75+o*.25+.08*Math.sin(i*15)),a>0&&(ci+=a,ci>=.065&&(ci=0,U(e.mastX,e.mastY+.45,e.mastZ,2,3994268,0xa8ffcf,2,4.6,.46,.56)))}function Po(e){if(g)return;if(!e.aboard){u.visible=!1;return}if(!ao())return;u.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.boatX,i=e.boatZ,a=e.boatHeading,o=Math.cos(a),s=-Math.sin(a);a+Math.PI/2;let c=e.telegraphs,l=c?Math.min(20,c.length):0;K=l;for(let e=0;e<20;e++){let a=G[e];if(e>=l||!c){a.mesh.visible=!1;continue}let o=c[e];a.mesh.visible=!0,a.mat.uniforms.uTime.value=t,a.mat.uniforms.uColorKind.value=o.color===`deep_violet`?1:o.color===`amber_gold`?2:0,a.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,o.progress)),a.mat.uniforms.uIntensity.value=o.intensity??1;let s=o.styleKind===`charge_lane`?1:o.styleKind===`fan_ray`?2:o.styleKind===`mortar_zone`?3:o.styleKind===`interrupt_ring`?4:o.styleKind===`keg_ring`?5:o.styleKind===`harpoon_aim`?6:o.styleKind===`tentacle_whip_cone`?7:o.styleKind===`snare_grasp_line`?8:o.styleKind===`tidal_crush_crater`?9:o.styleKind===`pearl_siphon_ring`?10:o.styleKind===`outer_tentacle_line`?11:o.color===`amber_gold`?4:o.color===`deep_violet`?3:+(o.shape===`line`);a.mat.uniforms.uStyleKind.value=s;let u=o.heading??0;if(o.shape===`line`){a.mat.uniforms.uShape.value=1;let e=Math.max(1.5,o.radius),t=Math.max(1,o.widthOrAngle??3.4);a.mat.uniforms.uWorldLength.value=e,a.mat.uniforms.uWorldWidth.value=t;let n=Math.cos(u),r=-Math.sin(u);a.mesh.position.set(o.x+e*.5*n,.068,o.z+e*.5*r),a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===8?1.85:1;a.mesh.scale.set(t*.5*i,e*.5,1)}else if(o.shape===`cone`){a.mat.uniforms.uShape.value=2;let e=Math.max(1.5,o.radius),t=Math.max(.08,Math.min(Math.PI*.48,(o.widthOrAngle??Math.PI/3)*.5));a.mat.uniforms.uConeHalfAngle.value=t,a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z);let n=Math.cos(u),r=-Math.sin(u);a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===7?1.12:1;a.mesh.scale.set(e*i,e*i,1)}else{a.mat.uniforms.uShape.value=0;let e=Math.max(.8,o.radius);a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z),a.mesh.rotation.set(-Math.PI/2,0,0);let t=s===9?1.16:1;a.mesh.scale.set(e*t,e*t,1)}if(n>0&&(s===7||s===9||s===10)&&(ut+=n,ut>=.09)){if(ut=0,s===7){let n=o.radius*(.66+.3*Math.max(0,Math.min(1,o.progress))),r=(o.widthOrAngle??.98)*.5,i=u+Math.sin(t*17.3+e*2.1)*.85*r;U(o.x+Math.cos(i)*n,.22,o.z-Math.sin(i)*n,2,0xffffff,0xffb4b0,2.2,2.8,.62,.36)}else if(s===9){let n=t*5.2+e*1.9,r=o.radius*.92;U(o.x+Math.cos(n)*r,.2,o.z-Math.sin(n)*r,2,0xe8d8ff,5119610,1.5,2.2,.55,.42)}else if(s===10){let n=t*4.6+e*2.7,a=o.radius*(.28+.48*Math.abs(Math.sin(t*2.1)));U(o.x+Math.cos(n)*a,.35,o.z-Math.sin(n)*a,2,0xfff4b8,0xf2a82e,2.4,2.4,.52,.45);let s=o.x-r,c=o.z-i,l=Math.hypot(s,c);if(l>3&&l<=o.radius+3){let e=.18+t*1.8%.62,n=r+s*e,a=i+c*e;U(n,.65+e*1.6,a,2,0xfff6c2,0xffb830,1.8,1.4,.46,.38)}}}}let d=e.sunburst;if(d&&d.active){let e=Math.max(0,Math.min(1,d.progress)),n=e>=.99?1.25:e>=.66?1.08:e>=.33?.95:.8;ui.visible=!0,ui.position.set(r,1.25+e*.35,i),ui.scale.setScalar((.35+e*.95)*n),li.opacity=.45+e*.48,li.color.setHex(e>=.95?0xfff094:0xffaa34),fi.visible=!0;let o=Math.max(8,d.range??22),s=a+(d.side===`port`?Math.PI/2:-Math.PI/2),c=Math.cos(s),l=-Math.sin(s);fi.position.set(r,.072,i),fi.rotation.set(-Math.PI/2,0,Math.atan2(-c,-l)),fi.scale.set(o,o,1),di.uniforms.uTime.value=t,di.uniforms.uColorKind.value=2,di.uniforms.uShape.value=2,di.uniforms.uProgress.value=e,di.uniforms.uConeHalfAngle.value=(38-e*22)*(Math.PI/180),di.uniforms.uIntensity.value=.55+e*.45}else ui.visible=!1,fi.visible=!1;let f=e.ramProw;if(f&&f.active&&(f.charging||f.dashing)){let e=f.dashing?1:.35+Math.max(0,Math.min(1,f.chargeProgress))*.65;mi.visible=!0,mi.position.set(r+o*2.15,.42,i+s*2.15),mi.rotation.set(Math.PI/2,0,0),I.set(o,0,s).normalize(),R.setFromUnitVectors(ce,I),mi.quaternion.copy(R),mi.scale.setScalar(.85+e*.45),pi.opacity=e*.82,pi.color.setHex(f.dashing?0xffe478:0xff7e24),gi.visible=f.dashing,f.dashing&&(gi.position.set(r-o*1.4,.075,i-s*1.4),gi.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),gi.scale.set(3.4,5.2,1),hi.uniforms.uTime.value=t,hi.uniforms.uIntensity.value=.88)}else mi.visible=!1,gi.visible=!1;if(yi>=0){if(yi+=n,yi>=xi)yi=-1,vi.visible=!1;else{let e=yi/xi,n=1-(1-e)*(1-e);vi.scale.setScalar(1.2+n*bi),_i.uniforms.uTime.value=t,_i.uniforms.uLife.value=Math.max(0,1-e)}}let p=e.harpoon;if(p&&p.active){let e=r+o*1.5,n=i+s*1.5,a=p.tipY??.72;P.set(e,.62,n),F.set(p.tipX,a,p.tipZ),I.subVectors(F,P);let c=I.length();c>.1?(I.divideScalar(c),R.setFromUnitVectors(ce,I),Ci.visible=!0,Ci.position.copy(F),Ci.quaternion.copy(R),Ti.visible=!0,Ti.position.addVectors(P,F).multiplyScalar(.5),Ti.quaternion.copy(R),Ti.scale.set(1,c,1),wi.emissiveIntensity=p.yankReady?.85+.45*Math.sin(t*16):.22):(Ci.visible=!1,Ti.visible=!1)}else Ci.visible=!1,Ti.visible=!1;if(Oi>=0){if(Oi+=n,Oi>=ki)Oi=-1,Di.visible=!1;else{let e=Oi/ki;Di.scale.setScalar(1.2+e*4.8),Ei.uniforms.uTime.value=t,Ei.uniforms.uLife.value=Math.max(0,1-e)}}let m=e.mortarAim;if(m&&m.active){Ni.visible=!0,Ni.position.set(m.targetX,.074,m.targetZ),Ni.rotation.set(-Math.PI/2,0,0);let e=Math.max(2,m.radius??5.5);Ni.scale.set(e,e,1),Mi.uniforms.uTime.value=t,Mi.uniforms.uColorKind.value=2,Mi.uniforms.uShape.value=0,Mi.uniforms.uProgress.value=Math.max(.15,Math.min(1,m.progress??.8)),Mi.uniforms.uIntensity.value=.88}else Ni.visible=!1;let h=0;for(let e=0;e<ji.length;e++){let t=ji[e];if(!t.active)continue;t.age+=n;let r=Math.min(1,t.age/t.duration),i=t.startX+(t.targetX-t.startX)*r,a=t.startZ+(t.targetZ-t.startZ)*r,o=.9*(1-r)+.25*r+Math.sin(r*Math.PI)*t.peakHeight;t.mesh.position.set(i,o,a),r>=1?(t.active=!1,t.mesh.visible=!1,U(t.targetX,.45,t.targetZ,10,0xff7426,0xffe464,5.2,5.6,1,.62),t.spawnBurnZone&&so(t.targetX,t.targetZ,t.burnRadius,t.burnDurationSec)):h++}Ii=h;let _=e.mortarBurnZones,v=0;for(let e=0;e<3;e++){let r=Pi[e];if(_&&e<_.length&&_[e].remainingSec>0){let n=_[e];r.mesh.visible=!0,r.mesh.position.set(n.x,.07,n.z),r.mesh.scale.set(n.radius,n.radius,1),r.mat.uniforms.uTime.value=t,r.mat.uniforms.uLife.value=Math.min(1,n.remainingSec/Math.max(.1,n.maxSec)*1.4),v++}else r.localActive?(r.remainingSec=Math.max(0,r.remainingSec-n),r.remainingSec<=0?(r.localActive=!1,r.mesh.visible=!1):(r.mesh.visible=!0,r.mesh.position.set(r.x,.07,r.z),r.mesh.scale.set(r.radius,r.radius,1),r.mat.uniforms.uTime.value=t,r.mat.uniforms.uLife.value=Math.min(1,r.remainingSec/r.maxSec*1.4),v++)):r.mesh.visible=!1}Li=v;let y=e.lumenBeam;if(y&&y.active){let e=y.startX??r+o*.9,n=y.startZ??i+s*.9,a=y.endX-e,c=y.endZ-n,l=Math.max(.5,Math.hypot(a,c)),u=Math.max(0,Math.min(1,y.ramp));zi.visible=!0,zi.position.set((e+y.endX)*.5,.82,(n+y.endZ)*.5),zi.rotation.set(-Math.PI/2,0,Math.atan2(-a,-c)),zi.scale.set(.65+u*.72,l,1),Ri.uniforms.uTime.value=t,Ri.uniforms.uRamp.value=u,Vi.visible=!0,Vi.position.set(y.endX,.16,y.endZ);let d=.85+.15*Math.sin(t*22);Vi.scale.setScalar((1.35+u*1.45)*d),Bi.opacity=.65+u*.3,Bi.color.setHex(u>.65?0xffe478:6486271)}else zi.visible=!1,Vi.visible=!1;let b=0;for(let r=0;r<Hi.length;r++){let i=Hi[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1;continue}e.reducedMotion||oo(i,t+r*.43);let a=i.age/i.duration;i.mat.opacity=Math.max(0,(1-a*a)*.96),b++}if(Ui=b,Ki>=0){if(Ki+=n,Ki>=Ji)Ki=-1,Gi.visible=!1;else{let e=Ki/Ji,n=1-(1-e)*(1-e);Gi.scale.setScalar(1.5+n*qi),Wi.uniforms.uTime.value=t,Wi.uniforms.uLife.value=Math.max(0,1-e)}}if(Zi>=0){if(Zi+=n,Zi>=$i)Zi=-1,Xi.visible=!1;else{let e=Zi/$i,n=1-(1-e)**2.2;Xi.scale.setScalar(2.4+Qi*1.92*n),Yi.uniforms.uTime.value=t,Yi.uniforms.uLife.value=Math.max(0,1-e*e)}}if(na>=0){if(na+=n,na>=ra)na=-1,ta.visible=!1;else{let e=na/ra,n=1-(1-e)*(1-e);ta.scale.setScalar(1.4+n*4.4),ea.uniforms.uTime.value=t,ea.uniforms.uLife.value=Math.max(0,1-e)}}let x=e.wakeSnap;if(x&&x.active?(aa.visible=!0,aa.position.set(r-o*1.2,.072,i-s*1.2),aa.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),aa.scale.set(4.2,4.2,1),ia.uniforms.uTime.value=t,ia.uniforms.uProgress.value=Math.max(0,Math.min(1,x.progress)),ia.uniforms.uTurnSign.value=x.turnSign===-1?-1:1):aa.visible=!1,ca>=0){if(ca+=n,ca>=la)ca=-1,sa.visible=!1;else{let e=ca/la,n=1-(1-e)*(1-e);sa.scale.setScalar(1.6+n*7.8),oa.uniforms.uTime.value=t,oa.uniforms.uLife.value=Math.max(0,1-e)}}let S=e.bountyBeacon;if(S&&S.active){Ea(),da.visible=!0;let n=e.reducedMotion?0:Math.sin(t*2.1)*.16;if(da.position.set(S.x,0,S.z),ya.position.y=n,ya.rotation.x=e.reducedMotion?0:Math.sin(t*1.45)*.036,ya.rotation.z=e.reducedMotion?0:Math.cos(t*1.72)*.038,Sa){let n=S.readyToStart?.24:.14;Sa.rotation.z=wa+(e.reducedMotion?0:Math.sin(t*2.9)*n)}if(Ca&&(Ca.rotation.y=Ta+(e.reducedMotion?0:Math.sin(t*4.4)*.2)),!xa){fa.visible=!0,fa.position.y=n,ma.rotation.y=t*.55;let e=.72+.28*Math.sin(t*(S.readyToStart?7.5:3.6));ga.scale.setScalar(.92+e*.24)}let r=S.readyToStart?9.2:7.8;va.scale.set(r,r,1),_a.uniforms.uTime.value=t,_a.uniforms.uReady.value=+!!S.readyToStart;for(let n=0;n<Pa.length;n++){let r=Pa[n];e.reducedMotion?(r.group.position.y=r.baseY,r.group.rotation.x=r.baseRotX,r.group.rotation.z=r.baseRotZ):(r.group.position.y=r.baseY+Math.sin(t*2.25+r.phase)*.09,r.group.rotation.x=r.baseRotX+Math.sin(t*1.65+r.phase)*.075,r.group.rotation.z=r.baseRotZ+Math.cos(t*1.9+r.phase)*.085)}let i=typeof S.patrolAngleRad==`number`&&Number.isFinite(S.patrolAngleRad);Ra.visible=i,i?(La.uniforms.uTime.value=t,La.uniforms.uPatrolAngle.value=S.patrolAngleRad,La.uniforms.uActive.value=1):La.uniforms.uActive.value=0}else da.visible=!1;let C=e.regionArena,w=!!(C&&C.active),T=w?null:e.bountyArenaRing??(S&&S.active?{active:!0,x:S.x,z:S.z}:null);if(T&&T.active){Ua(),za.visible=!0,za.position.set(T.x,0,T.z);let n=S&&S.active?1:1.48;if(za.scale.set(n,1,n),!e.reducedMotion)for(let e=0;e<Ba.length;e++){let n=Ba[e];n.holder.position.y=n.baseY+Math.sin(t*1.35+n.phase)*.06}}else za.visible=!1;if(w&&C){Ka.visible=!0;let n=C.bounds,r=Math.max(10,n.maxX-n.minX),i=Math.max(10,n.maxZ-n.minZ),a=(n.minX+n.maxX)*.5,o=(n.minZ+n.maxZ)*.5;qa.uniforms.uTime.value=t,qa.uniforms.uColorAccent.value.setHex(n.accentHex),qa.uniforms.uColorGlow.value.setHex(n.glowHex),Ja.uniforms.uTime.value=t,Ja.uniforms.uColorGlow.value.setHex(n.glowHex),Ya.uniforms.uTime.value=t,Ya.uniforms.uColorGlow.value.setHex(n.glowHex),Za.position.set(n.minX,2.7,o),Za.scale.set(i,5.4,1),Qa.position.set(n.maxX,2.7,o),Qa.scale.set(i,5.4,1),$a.position.set(a,.34,n.minZ),$a.scale.set(r,3.2,1),eo.position.set(a,.34,n.maxZ),eo.scale.set(r,3.2,1),to.position.set(n.minX,.34,o),to.scale.set(i,3.4,1),no.position.set(n.maxX,.34,o),no.scale.set(i,3.4,1),io=ro.sync(n.region,C.elements,t,!!e.reducedMotion)}else Ka.visible=!1,ro.hideAll(),io=0;let E=e.bossAttachments;if(E&&E.active){Ga.ensureLoaded(),Wa.visible=!0,Wa.position.set(E.x,E.yOffset??0,E.z),Wa.rotation.y=E.heading;let e=E.scale&&E.scale>0?E.scale:1;Wa.scale.setScalar(e);let t=Ga.sync(E.bossId,E.destroyedParts,E.hitFlash);for(let e=0;e<t.length;e++)So(E.x,E.z,t[e])}else Wa.visible=!1;be.uniforms.uTime.value=t,J.uniforms.uTime.value=t;let ee=e.bossCannonballs,te=ee?Math.min(16,ee.length):0;Se=te;for(let e=0;e<16;e++){let n=xe[e];if(e>=te||!ee){n.group.visible=!1;continue}let r=ee[e];n.group.visible=!0;let i=Math.max(.88,(r.radius??1.25)*1.02);n.group.position.set(r.x,.92,r.z),n.group.scale.setScalar(i);let a=r.vx??0,o=r.vz??0;a*a+o*o>.01&&(I.set(a,0,o).normalize(),R.setFromUnitVectors(ce,I),n.group.quaternion.copy(R));let s=.9+.22*Math.sin(t*28+e*1.7);n.moltenCap.scale.setScalar(.92+.14*Math.sin(t*22+e)),n.trailOuter.scale.set(1,s,1),n.trailInner.scale.set(1,.88+.24*Math.cos(t*32+e),1);let c=Math.sin(t*14+e*2.1);n.smokeA.position.set(.16*c,-1.95,.1*Math.cos(t*12+e)),n.smokeA.scale.setScalar(.82+.18*c),n.smokeB.position.set(-.18*c,-2.55,-.12*Math.sin(t*11+e)),n.smokeB.scale.setScalar(.98-.16*c),n.smokeC.position.set(.14*Math.cos(t*10+e),-3.12,.1*c),n.smokeC.scale.setScalar(.72+.14*Math.cos(t*13+e))}let ne=Number.isFinite(e.dt)&&e.dt>0?Math.min(.08,e.dt):0,re=0;for(let e=0;e<9;e++){let n=Oe[e];if(!n.active)continue;n.age+=ne;let r=Math.min(1,n.age/n.duration),i=Math.max(0,r-.08),a=n.startX+(n.targetX-n.startX)*r,o=n.startZ+(n.targetZ-n.startZ)*r,s=.98*(1-r)+1.25*r+Math.sin(r*Math.PI)*n.peakY,c=n.startX+(n.targetX-n.startX)*i,l=n.startZ+(n.targetZ-n.startZ)*i,u=.98*(1-i)+1.25*i+Math.sin(i*Math.PI)*n.peakY;n.group.position.set(a,s,o);let d=a-c,f=s-u,p=o-l;d*d+f*f+p*p>1e-5&&(I.set(d,f,p).normalize(),R.setFromUnitVectors(ce,I),n.group.quaternion.copy(R)),n.trailOuter.scale.set(1,.88+.22*Math.sin(t*28+e*1.4),1),n.trailInner.scale.set(1,.86+.24*Math.cos(t*32+e),1);let m=Math.sin(t*14+e*1.9);n.smokeA.position.set(.12*m,-1.65,.08*Math.cos(t*12+e)),n.smokeB.position.set(-.14*m,-2.18,-.08*Math.sin(t*11+e)),r>=1?(n.active=!1,n.group.visible=!1,U(n.targetX,1.3,n.targetZ,n.isCrit?10:6,n.isCrit?0xffe46b:0xff9f38,0xffffff,n.isCrit?5.6:4,n.isCrit?5:3.5,n.isCrit?.98:.72,.46)):re+=1}Ae=re;let D=e.bossKegs,O=0;for(let n=0;n<6;n++){let r=ze[n],i=D&&n<D.length?D[n]:null;if(!i||!i.active){r.kegGroup.visible=!1,r.shadowMesh.visible=!1,r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.blastRingMesh.visible=!1;continue}O+=1;let a=Math.max(.05,i.flightDurationSec??.9),o=i.flightElapsedSec??a;if(i.thrown&&o<a){let e=Math.max(0,Math.min(1,o/a)),s=i.startX??i.x,c=i.startZ??i.z,l=i.targetX??i.x,u=i.targetZ??i.z,d=i.peakHeight??8.5,f=s+(l-s)*e,p=c+(u-c)*e,m=1.2*(1-e)+.45*e+Math.sin(e*Math.PI)*d;r.kegGroup.visible=!0,r.kegGroup.position.set(f,m,p),r.kegGroup.rotation.set(t*5.2+n,t*3.4,0),r.sparkCluster.scale.setScalar(.85+.25*Math.sin(t*28+n)),r.sparkCluster.rotation.y=t*8+n,r.shadowMesh.visible=!0,r.shadowMesh.position.set(f,.045,p),r.shadowMesh.scale.setScalar(Math.max(.55,1.35-m/Math.max(1,d)*.72));let h=r.arcPositions;for(let e=0;e<10;e++){let t=e/10,n=Math.min(1,(e+.56)/10),r=e*6;h[r+0]=s+(l-s)*t,h[r+1]=1.2*(1-t)+.35*t+Math.sin(t*Math.PI)*d,h[r+2]=c+(u-c)*t,h[r+3]=s+(l-s)*n,h[r+4]=1.2*(1-n)+.35*n+Math.sin(n*Math.PI)*d,h[r+5]=c+(u-c)*n}r.arcGeom.getAttribute(`position`).needsUpdate=!0,r.arcLine.visible=!0,r.targetRingMesh.visible=!0,r.targetRingMesh.position.set(l,.066,u),r.targetRingMesh.scale.setScalar(Math.max(1.05,3*(1-e*.54))),r.targetRingMat.opacity=.55+e*.35,r.blastRingMesh.visible=!1}else{r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.shadowMesh.visible=!1;let a=e.reducedMotion?0:Math.sin(t*3.8+n*1.4)*.16;r.kegGroup.visible=!0,r.kegGroup.position.set(i.x,.44+a,i.z),r.kegGroup.rotation.set(Math.sin(t*2.4+n)*.12,t*.45+n,Math.cos(t*2.1+n)*.1);let o=Math.max(.1,i.fuseDurationSec??3.2),s=i.fuseRemainingSec??o,c=i.thrown?Math.max(.06,Math.min(1,1-s/o)):.35,l=.78+.36*Math.abs(Math.sin(t*(c>.72?36:18)+n))+c*.42;r.sparkCluster.scale.setScalar(l),r.sparkCluster.rotation.y=t*10.5+n,r.sparkMat.color.setHex(c>.8?0xfff8d0:0xffd040);let u=Math.max(2.8,i.blastRadius??6.2);r.blastRingMesh.visible=!0,r.blastRingMesh.position.set(i.x,.064,i.z),r.blastRingMesh.scale.set(u,u,1),r.blastRingMat.uniforms.uTime.value=t,r.blastRingMat.uniforms.uProgress.value=c,r.blastRingMat.uniforms.uIntensity.value=i.thrown?.96:.74}}Be=O;let k=e.bossHarpoon;if(k&&k.active&&k.phase===`reeling`){P.set(k.bossX,1.45,k.bossZ),F.set(k.targetX,.78,k.targetZ),I.subVectors(F,P);let e=I.length();if(e>.2){I.divideScalar(e),R.setFromUnitVectors(ce,I),He.visible=!0,He.position.addVectors(P,F).multiplyScalar(.5),He.quaternion.copy(R),He.scale.set(1.95,e,1.95),Ve.emissiveIntensity=.58+.42*Math.sin(t*20),Ye.visible=!0,Ye.position.copy(F),Ye.quaternion.copy(R),Ye.scale.setScalar(1.15);let n=k.bossX-k.targetX,r=k.bossZ-k.targetZ,i=Math.hypot(n,r);if(i>2.2){let e=Math.max(4,Math.min(26,i-2.6)),a=n/i,o=r/i;tt.visible=!0,tt.position.set(k.targetX+a*(e*.5+1.2),.07,k.targetZ+o*(e*.5+1.2)),tt.rotation.set(-Math.PI/2,0,Math.atan2(-a,-o)),tt.scale.set(2.2,e*.5,1),et.uniforms.uTime.value=t,et.uniforms.uProgress.value=.5,et.uniforms.uIntensity.value=.96}else tt.visible=!1;rt.visible=!0,rt.position.set(k.targetX,.078,k.targetZ);let a=4.2+.35*Math.sin(t*10);rt.scale.set(a,a,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else He.visible=!1,Ye.visible=!1,tt.visible=!1,rt.visible=!1}else if(e.matriarchSnare?.active){He.visible=!1,Ye.visible=!1,tt.visible=!1,rt.visible=!0,rt.position.set(e.matriarchSnare.x,.082,e.matriarchSnare.z);let n=5.35+.36*Math.sin(t*6.5);rt.scale.set(n,n,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else He.visible=!1,Ye.visible=!1,tt.visible=!1,rt.visible=!1;let ie=e.matriarchPearlFlare;if(ie&&ie.active){it.visible=!0;let e=Math.max(0,Math.min(1,ie.progress)),n=e>.72?.2*Math.sin(t*24):.1*Math.sin(t*11),r=.78+e*.86+n;it.position.set(ie.x,ie.y??3.65,ie.z),it.rotation.y=Math.sin(t*(.8+e*1.8))*.35,it.scale.setScalar(r),at.uniforms.uTime.value=t,at.uniforms.uIntensity.value=.85+e*.55}else it.visible=!1;if(pt>=0){if(pt+=n,pt>=_t)pt=-1,ft.visible=!1;else{let e=pt/_t,n=1-(1-e)*(1-e);ft.scale.setScalar(1.4+n*6.2),dt.uniforms.uTime.value=t,dt.uniforms.uLife.value=Math.max(0,1-e)}}kt.uniforms.uTime.value=t;let A=0;if(c)for(let e=0;e<l&&A<6;e++){let n=c[e];if(!(n.styleKind===`mortar_zone`||n.color===`deep_violet`&&n.shape===`ring`&&n.styleKind!==`tidal_crush_crater`))continue;let r=Math.max(0,Math.min(1,n.progress)),i=Ut[A++];if(r<.08){i.group.visible=!1;continue}let a=(r-.08)/.92,o=Math.max(.55,19.5*(1-a*a)),s=(1-a)*2.4*Math.cos(e*2.1),l=(1-a)*2.4*Math.sin(e*2.1);i.group.visible=!0,i.group.position.set(n.x+s,o,n.z+l),i.group.rotation.set(.14*(1-a),t*2.4+e,-.14*(1-a)),i.group.scale.setScalar(1.08),i.flame.scale.set(1,.88+.28*Math.sin(t*28+e),1),i.smokeA.scale.setScalar(.82+.16*Math.sin(t*16+e)),i.smokeB.scale.setScalar(.98+.18*Math.cos(t*14+e))}for(let e=A;e<6;e++)Ut[e].group.visible=!1;let j=e.detachedHeadTrail;if(j&&j.length>=2){let e=Math.min(12,j.length),n=j.length-e,r=on;for(let t=0;t<12;t++){let i=t<e?n+t:j.length-1,a=j[i],o=j[Math.max(0,i-1)],s=j[Math.min(j.length-1,i+1)],c=s.x-o.x,l=s.z-o.z,u=Math.hypot(c,l);u>.001?(c/=u,l/=u):(c=1,l=0);let d=-l,f=c,p=t/11,m=.42+p*1.15,h=.68+Math.sin(p*Math.PI)*.22,g=t*6;r[g+0]=a.x+d*m,r[g+1]=h,r[g+2]=a.z+f*m,r[g+3]=a.x-d*m,r[g+4]=h,r[g+5]=a.z-f*m}ln.getAttribute(`position`).needsUpdate=!0,un.uniforms.uTime.value=t,un.uniforms.uIntensity.value=.96,dn.visible=!0}else dn.visible=!1;if(vn>=0){if(vn+=n,vn>=$)vn=-1,_n.visible=!1;else{let e=vn/$,n=1-(1-e)*(1-e);_n.scale.setScalar(1.4+n*3.8),gn.uniforms.uTime.value=t,gn.uniforms.uLife.value=Math.max(0,1-e)}}let M=e.boatBoost;if(bn>0&&(bn=Math.max(0,bn-n)),M&&M.active||bn>0){let e=M&&M.active?Math.max(0,Math.min(1,M.progress)):0,a=xn>0?Math.max(0,Math.min(1,bn/xn)):0,c=Math.max(e,a),l=c>.25?.98:c/.25,u=M&&M.active?M.invulnerable?1:.88:Math.max(0,(a-.3)/.7)*.92,d=M?.perfect||Sn?1:0;if(pn.visible=!0,pn.position.set(r-o*3.8,.34,i-s*3.8),pn.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),pn.scale.set(3.4,5.8,1),fn.uniforms.uTime.value=t,fn.uniforms.uIntensity.value=l,fn.uniforms.uPerfect.value=d,hn.visible=u>.02,hn.visible&&(hn.position.set(r+o*.35,.36,i+s*.35),hn.rotation.set(-Math.PI/2,0,Math.atan2(-o,-s)),hn.scale.set(3.4,4.4,1),mn.uniforms.uTime.value=t,mn.uniforms.uIntensity.value=u,mn.uniforms.uPerfect.value=d),n>0&&c>.22&&(yn+=n,yn>=.045)){yn=0;let e=-s,t=o,n=r-o*2.2,a=i-s*2.2,c=d>.5?0xffe066:5699327;U(n+e*1.15,.28,a+t*1.15,2,c,0xffffff,3.6,3.2,.72,.42),U(n-e*1.15,.28,a-t*1.15,2,c,0xffffff,3.6,3.2,.72,.42)}}else pn.visible=!1,hn.visible=!1,Sn=!1,yn=0;e.vaneHomingPreviews!==void 0&&Oo(e.vaneHomingPreviews,t,e.reducedMotion),e.vaneHomingBalls!==void 0&&ko(e.vaneHomingBalls,t,e.reducedMotion),e.vaneDragonfire!==void 0&&Ao(e.vaneDragonfire,t,n,e.reducedMotion),e.vaneFogSplit===void 0?Zr>0&&Mo(null,t,n,e.reducedMotion):Mo(e.vaneFogSplit,t,n,e.reducedMotion),e.vaneSpookyChannel!==void 0&&No(e.vaneSpookyChannel,t,n,e.reducedMotion);let N=e.playerSink;if(fr=0,N&&N.active){let r=Math.max(0,Math.min(1,N.progress)),i=N.heading??e.boatHeading??0,a=N.listSign??1,o=Math.cos(i),s=Math.sin(i),c=s,l=o,u=Math.max(3.8,N.hullLength*.96)*(.86+r*.66),d=Math.min(1,r*8),f=r>.88?Math.max(.35,1-(r-.88)/.18):1;wn.visible=!0,wn.position.set(N.x,.35,N.z),wn.scale.set(u,u,1),Cn.uniforms.uTime.value=e.reducedMotion?.5:t,Cn.uniforms.uProgress.value=r,Cn.uniforms.uAlpha.value=d*f;let p=N.submergedShadowAlpha??0;En.visible=p>.02,En.visible&&(En.position.set(N.x,.335,N.z),En.rotation.set(-Math.PI/2,0,i),En.scale.set(Math.max(3.4,N.hullLength*.82),Math.max(3.4,N.hullLength*.82),1),Tn.uniforms.uAlpha.value=p);let m=N.geyserIntensity??0;Dn.visible=m>.03;let h=Math.max(1.25,N.hullLength*.28);if(Dn.visible){Dn.position.set(N.x-c*a*h,.18,N.z-l*a*h);let e=.72+m*.52,t=.32+m*.96;Dn.scale.set(e,t,e),kn.opacity=Math.min(.84,m*.88),An.opacity=Math.min(.9,m*.94)}let g=r<.14?Math.sin(Math.min(1,r/.14)*Math.PI):0;if(Pn.visible=g>.04,Pn.visible){Pn.position.set(N.x-c*a*(h*.65),.95,N.z-l*a*(h*.65));let e=.55+g*.95;Pn.scale.setScalar(e),Pn.rotation.y=i+r*4.5,jn.opacity=Math.min(.92,g*.95)}let _=r<.76;for(let e=0;e<Ln.length;e++){let t=Ln[e];if(!_){t.mesh.visible=!1;continue}let n=((r*2.6+t.phase)%1+1)%1,i=1-Math.max(0,(r-.58)/.18),a=Math.sin(n*Math.PI)*.72*i;if(t.mesh.visible=a>.03,t.mesh.visible){let e=1.15+n*2.85+Math.max(0,r-.25)*.8,i=.42+n*1.05;t.mesh.position.set(N.x-o*(.25+n*.95)+t.driftX*n,e,N.z+s*(.25+n*.95)+t.driftZ*n),t.mesh.scale.setScalar(i),t.mat.opacity=a}}let v=r>=.16;if(Vn.visible=v,v){let n=Math.min(1,(r-.16)/.18),u=Math.max(0,r-.34)*1.45,d=.75+(1.75+N.hullLength*.16)*(n*(2-n))+u,f=n<1?.95*(1-n)+.16*n+Math.sin(n*Math.PI)*1.15:.18+(e.reducedMotion?0:Math.sin(t*2.8+.7)*.08);Vn.position.set(N.x-c*a*d-o*.7,f,N.z-l*a*d+s*.7),Vn.rotation.set(n<1?n*2.6:e.reducedMotion?.12:Math.sin(t*2.2)*.18,i+.5+(e.reducedMotion?0:t*.18),n<1?n*1.9:e.reducedMotion?.08:Math.cos(t*2)*.16)}let y=r>=.2;if(Jn.visible=y,y){let n=Math.min(1,(r-.2)/.18),u=Math.max(0,r-.38)*1.35,d=.8+(1.65+N.hullLength*.14)*(n*(2-n))+u,f=n<1?.9*(1-n)+.18*n+Math.sin(n*Math.PI)*.95:.18+(e.reducedMotion?0:Math.sin(t*3.1+2.1)*.07);Jn.position.set(N.x+o*(1.2+u*.55)+c*a*(d*.55),f,N.z-s*(1.2+u*.55)+l*a*(d*.55)),Jn.rotation.set(Math.PI*.5+(e.reducedMotion?0:Math.sin(t*2.5+1.1)*.18),i-.4+(e.reducedMotion?0:t*.22),n<1?n*3.2:e.reducedMotion?0:Math.cos(t*2.3)*.15)}let b=r>=.24,x=Math.max(0,r-.24)*3.4;for(let n=0;n<nr.length;n++){let r=nr[n];if(r.mesh.visible=b,b){let i=1.15+x*(.72+n%2*.35),a=e.reducedMotion?0:Math.sin(t*3.2+r.phase)*.08;r.mesh.position.set(N.x+r.dirX*i,.22+a,N.z+r.dirZ*i),r.mesh.rotation.set(e.reducedMotion?.06:Math.sin(t*2.6+r.phase)*.16,r.yaw0+(e.reducedMotion?0:t*.24*(n%2==0?1:-1)),e.reducedMotion?.04:Math.cos(t*2.3+r.phase)*.12)}}let S=N.anglerPhase===`floating`,C=N.anglerX??N.x,w=N.anglerZ??N.z,T=N.lifeRingSplashProgress??0;if(S){if(dr||(dr=!0,e.reducedMotion||U(C,.38,w,10,0xf6feff,6483199,4.6,4.2,.72,.34)),ir.visible=!0,ir.position.set(C,.36,w),ir.scale.set(2.45,2.45,1),rr.uniforms.uProgress.value=T>0?T:1,rr.uniforms.uTime.value=e.reducedMotion?.3:t,rr.uniforms.uAlpha.value=.92,ar.visible=T>.01&&T<.92,ar.visible){let e=Math.sin(T*Math.PI);ar.position.set(C,.18,w),ar.scale.set(.75+T*.75,.35+e*1.15,.75+T*.75)}}else dr=!1,ir.visible=!1,ar.visible=!1;let E=.42;for(let n=0;n<cr.length;n++){let i=cr[n];if(r<E){i.mesh.visible=!1;continue}let a=(((r-E)*2.4+i.phase)%1+1)%1,o=Math.sin(a*Math.PI)*.95;if(i.mesh.visible=o>.05,i.mesh.visible){fr+=1;let r=e.reducedMotion?0:Math.sin(t*4.2+n*1.7)*.24,s=e.reducedMotion?0:Math.cos(t*3.8+n*1.3)*.24,c=i.spread*(.55+a*.85);i.mesh.position.set(N.x+Math.cos(i.ang)*c+r,.35+a*2.35,N.z+Math.sin(i.ang)*c+s);let l=i.radius*(.62+Math.sin(a*Math.PI)*.68);i.mesh.scale.setScalar(l),i.mat.uniforms.uAlpha.value=o}}if(!e.reducedMotion&&n>0&&(r<.62&&(lr+=n,lr>=.14&&(lr=0,U(N.x,1.15,N.z,2,4937059,0xd8e8f4,2.2,3.8,1.15,.95))),r>=.14&&r<=.96&&(ur+=n,ur>=(r>=.68?.18:.1)))){ur=0;let e=.75+r*1.1;U(N.x+Math.sin(t*7.3)*e,.36,N.z+Math.cos(t*6.1)*e,r>=.68?2:3,0xf8ffff,7794431,2.2,3.2,.62,r>=.68?.38:.56)}}else{wn.visible=!1,En.visible=!1,Dn.visible=!1,Pn.visible=!1,Vn.visible=!1,Jn.visible=!1,ir.visible=!1,ar.visible=!1;for(let e=0;e<Ln.length;e++)Ln[e].mesh.visible=!1;for(let e=0;e<nr.length;e++)nr[e].mesh.visible=!1;for(let e=0;e<cr.length;e++)cr[e].mesh.visible=!1;lr=0,ur=0,dr=!1}W(n)}function Fo(){return{mounted:p,activeTelegraphs:K,activeMortarShells:Ii,activeMortarBurnZones:Li,activeChainArcs:Ui,activeBossCannonballs:Se,activePlayerCannonballs:Ae,activeBossThrownKegs:Be,bossHarpoonRopeVisible:He.visible,matriarchSnareAuraVisible:rt.visible&&!He.visible,matriarchPearlFlareVisible:it.visible,activeVaneHomingPreviews:hr,activeVaneHomingBalls:Tr,activeVaneDragonfireZones:Vr,vaneDragonfireWindupVisible:Er.visible,vaneDragonfireBeamVisible:Mr.visible,vaneFogSplitVisible:Ur.visible,activeVaneCloneBursts:Zr,vaneSpookyChannelVisible:Qr.visible||ri.visible,boatBoostVisible:pn.visible,lumenBeamVisible:zi.visible,harpoonRopeVisible:Ti.visible,ramProwWaveVisible:gi.visible,wakeSnapWaveVisible:aa.visible,bountyBeaconVisible:da.visible,bountyArenaRingVisible:za.visible,regionArenaBarrierVisible:Ka.visible,activeRegionArenaElements:io,regionArenaGlbsLoadedCount:ro.getLoadedAssetKeys().length,regionArenaLoadedAssetKeys:[...ro.getLoadedAssetKeys()],bountyArenaBuoyGlbLoaded:xa,bountyArenaWrecksGlbLoaded:Ha,bossAttachmentsVisible:Wa.visible,bossAttachmentsGlbLoaded:Ga.isGlbLoaded(),hitStopRemainingSec:Number(ua.toFixed(4)),activeParticleCount:pe,playerSinkFoamVisible:wn.visible,playerSinkAnglerSplashVisible:ir.visible,playerSinkGlossyBubblesActive:fr,playerSinkPropsVisible:Vn.visible&&Jn.visible}}function Io(){g=!0,Ga.dispose(),se(u,!0),y.dispose(),C.dispose(),T.dispose(),E.dispose(),te.dispose(),D.dispose(),A.dispose(),er.dispose(),tr.dispose(),Tn.dispose(),On.dispose(),kn.dispose(),An.dispose(),jn.dispose(),In.dispose();for(let e=0;e<Ln.length;e++)Ln[e].mat.dispose();Rn.dispose(),zn.dispose(),Bn.dispose(),Hn.dispose(),Un.dispose(),Wn.dispose(),Yn.dispose(),Xn.dispose(),rr.dispose(),or.dispose(),sr.dispose();for(let e=0;e<cr.length;e++)cr[e].mat.dispose();j.dispose(),M.dispose(),N.dispose(),ae.dispose(),oe.dispose(),he.dispose(),_e.dispose(),ye.dispose(),q.dispose(),Y.dispose(),Ce.dispose(),we.dispose(),Te.dispose(),Ee.dispose(),De.dispose(),_a.dispose(),La.dispose(),Aa.dispose(),ja.dispose(),Ma.dispose(),Na.dispose(),Oa.dispose(),ka.dispose(),Me.dispose(),Pe.dispose(),Ie.dispose(),Le.dispose(),Ge.dispose(),Ke.dispose(),qe.dispose(),Je.dispose(),vt.dispose(),xt.dispose(),St.dispose(),wt.dispose(),Tt.dispose(),ln.dispose(),gr.dispose(),vr.dispose(),br.dispose(),Pr.dispose(),Ir.dispose(),Rr.dispose(),zr.dispose(),Jr.dispose(),Xa.dispose(),qa.dispose(),Ja.dispose(),Ya.dispose(),ro.dispose(),p=!1}return{root:u,update:Po,updateAdmiralVaneHomingPreviews:Oo,updateAdmiralVaneHomingSalvo:ko,updateAdmiralVaneDragonfire:Ao,updateAdmiralVaneFogSplitAndBursts:Mo,triggerAdmiralVaneCloneBurst:jo,updateAdmiralVaneSpookyChannel:No,consumeHitStopDt:co,triggerBroadsideBurst:lo,triggerRamProwImpact:uo,triggerHarpoonYank:fo,launchMortarShell:po,triggerChainLightning:mo,triggerEmpShockwave:ho,triggerPearlSiphonBlast:go,triggerPlayerHullImpact:_o,triggerWakeSnap:yo,triggerPerfectWake:bo,triggerBreakHitStop:xo,triggerPartBreakBurst:So,triggerSequentialBroadsideMuzzle:Co,triggerWaterGeyser:wo,triggerHarpoonSnapBurst:To,triggerBoatBoost:Eo,triggerDodgeEvadeBurst:Do,triggerPlayerBoatSinkBurst:vo,getStats:Fo,dispose:Io}}var sn={captain_barnacle:new URL(new URL(`boss_captain_barnacle-BvDyl7aN.glb`,import.meta.url).href,``+import.meta.url).href,coral_matriarch:new URL(new URL(`boss_coral_matriarch-CBeLQVVQ.glb`,import.meta.url).href,``+import.meta.url).href,admiral_vane:new URL(new URL(`boss_admiral_vane-DWbVXjZJ.glb`,import.meta.url).href,``+import.meta.url).href,voltaic_leviathan:new URL(new URL(`boss_voltaic_leviathan-CCzKpf7_.glb`,import.meta.url).href,``+import.meta.url).href,dread_empress_morgana:new URL(new URL(`boss_dread_empress_morgana-CDcGOZOk.glb`,import.meta.url).href,``+import.meta.url).href,charybdis_prime:new URL(new URL(`boss_charybdis_prime-OtrIhWTm.glb`,import.meta.url).href,``+import.meta.url).href},cn={captain_barnacle:{isShip:!0,scale:1.12,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},coral_matriarch:{isShip:!1,scale:1.18,headingOffsetRad:Math.PI/2,idleClip:`Idle_Bob`,defeatClip:`Defeat_Submerge`,channelClip:`Channel_PearlSiphon`},admiral_vane:{isShip:!0,scale:1.1,headingOffsetRad:0,idleClip:`Idle_Sail`,broadsideClip:`Broadside_Salvo`,dragonfireClip:`Dragonfire_Breath`,fogLeapClip:`Fog_Leap`,channelClip:`Channel_Soulfire`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Sink`},voltaic_leviathan:{isShip:!1,scale:1.08,headingOffsetRad:Math.PI/2,idleClip:`Swim_Stalk`,defeatClip:`Defeat_Dive`,channelClip:`Nova_Channel`},dread_empress_morgana:{isShip:!0,scale:1.08,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},charybdis_prime:{isShip:!1,scale:1.16,headingOffsetRad:Math.PI/2,idleClip:`Swim_Stalk`,defeatClip:`Defeat_Dive`,channelClip:`Core_Channel`}},ln=.28,un=2.08,dn=13.8,fn=.75,pn=2,mn={whip:new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,grab:new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href},hn=F(e=>{let n=mn[e];if(!n)return Promise.resolve(null);let r=ae({priority:`normal`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;L(r),r.traverse(e=>{if(!(e instanceof O))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>ln&&(r.metalness=ln,r.roughness=Math.max(.42,r.roughness))}}),N(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})}),gn=F(e=>{let n=sn[e];if(!n)return Promise.resolve(null);let r=ae({priority:`high`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;L(r),r.traverse(e=>{if(!(e instanceof O))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>ln&&(r.metalness=ln,r.roughness=Math.max(.42,r.roughness))}}),N(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})});function _n(e){return e.trim().toLowerCase().replace(/^(attach|weakpoint)_/,``).replace(/_\d+$/,``).replace(/[^a-z0-9]/g,``)}function vn(e,n){let r=fe(n.scene);L(r);let i=[],a=new Map,o=null,s=null,c=null,l=null,u=0;r.traverse(e=>{if(e.type===`Bone`){u+=1,e.name===`Bone_PearlEye`?o=e:e.name===`Bone_JawMouth`?s=e:e.name===`Bone_LanternMast`?c=e:e.name===`Bone_SternLantern`&&(l=e);return}if(e instanceof g&&(e.frustumCulled=!1),e.name&&e.name.toLowerCase().startsWith(`weakpoint_`)&&!(e.parent?.name&&e.parent.name.toLowerCase().startsWith(`weakpoint_`)&&e.parent.type!==`Bone`)){let t=_n(e.name),n=a.get(t);n?n.push(e):a.set(t,[e])}if(!(e instanceof O))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone(),n=t.name.toLowerCase();return t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity,__isPearlEye:n.includes(`pearl_eye`),__isEmeraldGlow:n.includes(`emerald_glow`)},i.push(t),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let d=new C(r),f=new Map,p=new Map,m=[];for(let e=0;e<n.animations.length;e++){let t=n.animations[e];f.set(t.name,d.clipAction(t)),p.set(t.name,Math.max(.05,t.duration)),m.push(t.name)}return{bossId:e,root:r,mixer:d,actions:f,clipDurations:p,clipNames:m,materials:i,weakpointNodes:a,pearlEyeBone:o,jawMouthBone:s,lanternMastBone:c,sternLanternBone:l,boneCount:u,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function $(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(r.timeScale&&r.timeScale>0?r.timeScale:1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(D,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(A,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function yn(e,t=.05){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function bn(n={}){let r=new i;r.name=`bounty-bosses-3d-root`,r.visible=!1;let a=new i;a.name=`bounty-boss-rig-holder`,r.add(a);let o=new i;o.name=`matriarch-outer-tentacle-holder`,o.visible=!1,r.add(o);let c=new i;c.name=`matriarch-snare-grab-holder`,c.visible=!1,r.add(c);let l=!1,u=null,d=null,p=1.4,h=null,g=!1,b=0,x=0,S={x:0,z:0};function C(e){let t=new _(2067080),n=new _(0xd86c72);for(let r=0;r<e.materials.length;r++){let i=e.materials[r],a=i.name.toLowerCase();a.includes(`sucker`)||a.includes(`coral`)||a.includes(`tip`)?i.color.lerp(n,.38):i.color.lerp(t,.36),i.metalness>ln&&(i.metalness=ln),i.roughness=Math.max(.42,i.roughness)}}function w(){z||l||(l=!0,hn.load(`whip`).then(e=>{if(!e||z)return;let t=vn(`coral_matriarch`,e);C(t),o.add(t.root),u=t;let n=t.actions.get(`Whip_Attack`)??t.actions.values().next().value??null;n&&(n.enabled=!0,n.setLoop(D,1),n.clampWhenFinished=!0,n.play(),d=n,p=t.clipDurations.get(`Whip_Attack`)??Math.max(.4,n.getClip().duration)),P(o,!0)}),hn.load(`grab`).then(e=>{if(!e||z)return;let t=vn(`coral_matriarch`,e);C(t),c.add(t.root),h=t,P(c,!0)}))}let T=new i;T.name=`barnacle-detached-ironjaw-head`,T.visible=!1,r.add(T);let E=new i;E.name=`barnacle-detached-ironjaw-pivot`,T.add(E);let ee=new k(.68,3,12,1,!0),te=new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new _(0xfff5c0)},uColorMid:{value:new _(0xff7d1e)},uColorEdge:{value:new _(0xd8320c)}},vertexShader:`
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
    `}),ne=new O(ee,te);ne.name=`detached-ironjaw-thruster`,ne.rotation.z=Math.PI/2,ne.position.set(-2.05,.05,0),T.add(ne);let re=new k(.36,1.95,10,1,!0),A=new s({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new _(0xffffff)},uColorMid:{value:new _(0xffe066)},uColorEdge:{value:new _(0xff6a18)}},vertexShader:te.vertexShader,fragmentShader:te.fragmentShader}),j=new O(re,A);j.name=`detached-ironjaw-thruster-core`,j.rotation.z=Math.PI/2,j.position.set(-1.55,.05,0),T.add(j);let M=new e(.11,6,5),N=new f({color:0xffd858,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),ae=Array.from({length:4},(e,t)=>{let n=new O(M,N);return n.name=`detached-ironjaw-spark-${t}`,T.add(n),n}),oe=new v(.46,.09,8,18),F=new f({color:0xffd65c,transparent:!0,opacity:.72,blending:2,depthWrite:!1}),I=new O(oe,F);I.name=`detached-ironjaw-thruster-ring`,I.rotation.y=Math.PI/2,I.position.set(-.78,.05,0),T.add(I);let L=!1;function ce(e){if(L)return;let n=null;if(e.scene.traverse(e=>{n||e.name&&e.name.toLowerCase().startsWith(`weakpoint_coralram`)&&e.type!==`Bone`&&(n=e)}),!n)return;e.scene.updateMatrixWorld(!0);let r=n,a=new i;if(r.traverse(e=>{if(!(e instanceof O))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.emissive.setHex(0xff5a1f),t.emissiveIntensity=.24,t}return e}),r=new O(e.geometry,Array.isArray(e.material)?n:n[0]);r.name=`detached-${e.name}`,r.castShadow=!1,r.receiveShadow=!1,r.matrixAutoUpdate=!0,e.updateWorldMatrix(!0,!1),r.position.setFromMatrixPosition(e.matrixWorld),r.quaternion.setFromRotationMatrix(e.matrixWorld),r.scale.setFromMatrixScale(e.matrixWorld),a.add(r)}),a.children.length===0)return;let o=new y().setFromObject(a),s=new ie;o.getCenter(s),a.position.sub(s),E.add(a),L=!0,P(T,!0)}let R=!1,z=!1,le=new Set,ue=new Map,B=null,de=new m(4.8,8.6);function fe(){return new s({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
      `})}let pe=Array.from({length:pn},(e,t)=>{let n=new i;n.name=`admiral-vane-clone-${t}`,n.visible=!1;let a=fe(),o=new O(de,a);return o.name=`admiral-vane-clone-wake-${t}`,o.rotation.set(-Math.PI/2,0,-Math.PI/2),o.position.set(-5.4,.064,0),o.renderOrder=3,o.castShadow=!1,o.receiveShadow=!1,n.add(o),r.add(n),{holder:n,wakeMesh:o,wakeMat:a,rig:null,lastAnimState:`idle`}}),V=0,H=!1,me=0;function U(){V=0;for(let e=0;e<pe.length;e++)pe[e].holder.visible=!1}function W(e){if(e.rig)return e.rig;if(!B||z)return null;let t=vn(`admiral_vane`,B);return t.root.visible=!0,e.holder.add(t.root),e.rig=t,$(t,cn.admiral_vane.idleClip,0,{loop:`repeat`,forceRestart:!0}),P(e.holder,!0),t}let G=null,K=null,he=0,ge=!1,_e=-1,ve=-1,ye=!1,be=!1,q=null,J=0,Y={x:0,z:0,heading:0},X=null,xe=0,Se=new _(0xffb892),Ce=new _(0xffd65c),we=new _(0xfff2b8),Te=new _(4390840),Ee=new _,De=new ie;function Oe(){if(R||z)return;let e=n.getSeaDynamicGroup?.();e&&(e.add(r),R=!0)}function ke(e){z||ue.has(e)||le.has(e)||(le.add(e),gn.load(e).then(t=>{if(!t||z)return;e===`admiral_vane`&&(B=t);let n=vn(e,t);n.root.visible=!1,a.add(n.root),ue.set(e,n),e===`captain_barnacle`&&ce(t),P(r,!0)}))}function Ae(e){let t=null;return ue.forEach((n,r)=>{let i=r===e;n.root.visible=i,i&&(t=n)}),t}function je(e,t,n,r,i=0,a=0){let o=Math.max(0,Math.min(1,t)),s=n?.08+.05*Math.sin(r*9):0;for(let t=0;t<e.materials.length;t++){let n=e.materials[t],c=Number(n.userData.__baseEmissiveHex??0),l=Number(n.userData.__baseEmissiveIntensity??0),u=c===0?0:l;if(n.userData.__isPearlEye&&i>.05){n.emissive.copy(we);let e=i>=1.5?2.6+.75*Math.sin(r*14):1.05+.35*Math.sin(r*8);n.emissiveIntensity=Math.max(u,e)}else if(n.userData.__isEmeraldGlow&&a>.05&&o<=.04){n.emissive.copy(Te);let e=a>=1.5?1.95+.55*Math.sin(r*12):1.15+.3*Math.sin(r*8);n.emissiveIntensity=Math.max(u,e)}else o>.04?(n.emissive.copy(Se),n.emissiveIntensity=Math.max(u,o*.35)):s>.02?(n.emissive.copy(Ce),n.emissiveIntensity=Math.max(u,s)):(Ee.setHex(c),n.emissive.copy(Ee),n.emissiveIntensity=l)}}function Me(e,t){let n=[],r=new Set,i=0;for(let e=0;e<t.parts.length;e++){let n=t.parts[e];n.destroyed&&(i+=1,r.add(_n(n.meshKey)),r.add(_n(n.id)))}let a=t.parts.length>0&&i===t.parts.length;return e.weakpointNodes.forEach((i,o)=>{let s=r.has(o);!s&&e.bossId===`captain_barnacle`&&o===`coralram`&&t.detachedHead?.launchedOnce&&(s=!0),!s&&e.bossId===`coral_matriarch`&&o===`matriarchcrown`&&(s=a),!s&&r.size>0&&r.forEach(e=>{e&&(o.includes(e)||e.includes(o))&&(s=!0)});for(let e=0;e<i.length;e++)i[e].visible=!s,s&&n.push(i[e].name.replace(/_\d+$/,``))}),n}let Ne=[];function Pe(e){if(z)return;Oe();let t=e.reducedMotion?0:Math.min(.08,Math.max(0,e.dt));if(!e.aboard)r.visible=!1,T.visible=!1,o.visible=!1,c.visible=!1,U(),H=!1,q=null,G=null,K=null;else if(me=e.elapsedSec,e.fight&&e.fight.status===`active`){let n=e.fight;q=null;let i=K===n.bossId;K=null,(G!==n.bossId||i)&&(G=n.bossId,be=i,ge=!1,he=0,ve=-1,ye=!1,X=null,xe=0,Ne=[]),ke(n.bossId),n.bossId===`coral_matriarch`&&w();let s=Ae(n.bossId),l=cn[n.bossId];if(r.visible=!!s,!s)return;if(a.position.set(e.bossX,0,e.bossZ),a.rotation.set(0,e.bossHeading+l.headingOffsetRad,0),a.scale.setScalar(l.scale),n.bossId===`coral_matriarch`&&n.matriarchOuterTentacle.active&&u){let e=n.matriarchOuterTentacle;o.visible=!0,o.position.set(e.x,0,e.z),o.rotation.set(0,e.angle+Math.PI/2,0);let r=Math.max(.75,Math.min(1.5,e.length/dn));o.scale.set(1.04,1.04,r);let i=e.modeDurationSec>0?Math.max(0,Math.min(1,e.modeTimerSec/e.modeDurationSec)):1,a=e.mode===`telegraph`?i*.61:e.mode===`slam`?.61+i*.21:.82+i*.18;d&&(d.time=a*p,u.mixer.update(0),t>0&&(u.mixerTime+=t))}else o.visible=!1;if(n.bossId===`coral_matriarch`&&h){let r=n.matriarchSnare,i=r.active,a=r.breakBurstSeq>b;b=r.breakBurstSeq,i&&!g?(x=0,$(h,`Grab_Constrict`,.12,{loop:`repeat`,forceRestart:!0})):(!i&&g||a)&&(x=fn,$(h,`Grab_Break`,.08,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})),g=i,i?S={x:e.playerX??r.anchorX,z:e.playerZ??r.anchorZ}:x>0&&(x=Math.max(0,x-t));let o=i||x>0;c.visible=o,o&&(c.position.set(S.x,0,S.z),!e.reducedMotion&&i&&(c.rotation.y+=t*.45),t>0&&(h.mixer.update(t),h.clipElapsed+=t,h.mixerTime+=t))}else c.visible=!1,g=!1,x=0;if(n.bossId===`captain_barnacle`&&n.detachedHead?.active&&L){let t=n.detachedHead,r=e.reducedMotion?0:e.elapsedSec,i=t.mode===`stunned`,a=t.mode===`lunge`,o=e.reducedMotion?0:Math.sin(r*(i?24:14))*(i?.08:.14),s=e.reducedMotion?0:Math.sin(r*(a?28:18)),c=i?Math.sin(r*22)*.34:s*.14;T.visible=!0,T.position.set(t.x,(i?.62:.82)+o,t.z),T.rotation.set(i?.18:0,t.heading,c),T.scale.setScalar(l.scale*(a?1.24:1.18)),E.scale.set(1+Math.abs(s)*(a?.14:.08),1+s*(a?.15:.09),1);let u=i?.3:a?1.42:1,d=(.82+.28*Math.sin(r*28))*u;ne.scale.set(.9+d*.18,.85+d*.45,.9+d*.18),j.scale.set(.85+d*.16,.82+d*.4,.85+d*.16),te.uniforms.uTime.value=r,te.uniforms.uIntensity.value=i?.45+.3*Math.abs(Math.sin(r*22)):Math.min(1.15,.8+d*.25),te.uniforms.uColorMid.value.setHex(i?4909311:0xff7d1e),te.uniforms.uColorEdge.value.setHex(i?1476824:0xd8320c),A.uniforms.uTime.value=r,A.uniforms.uIntensity.value=i?.4:.92,A.uniforms.uColorMid.value.setHex(i?0xc2f9ff:0xffe066),N.color.setHex(i?5698815:0xffdc5c);for(let e=0;e<ae.length;e++){let t=((r*2.8+e*.25)%1+1)%1,n=ae[e],i=e*1.7+r*5;n.position.set(-1.05-t*2.4,.05+Math.sin(i)*(.28+t*.42),Math.cos(i)*(.28+t*.42)),n.scale.setScalar((1-t)*(a?1.25:.95))}F.color.setHex(i?4909311:0xffd65c),I.scale.setScalar(.92+d*.18)}else T.visible=!1;Ne=Me(s,n),n.bossId===`admiral_vane`?(H=Ne.some(e=>e.toLowerCase().includes(`lanternmast`)),H&&U()):(H=!1,V>0&&U());let f=n.bossId===`coral_matriarch`?n.bossMoveMode===`channel`?2:n.isBroken||n.matriarchCrownBroken?1.15:0:0,m=n.bossId===`admiral_vane`?n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`?2:n.activeAttackKey===`dragonfire_breath`?1.6:.45:0;if(je(s,e.hitFlash,n.isBroken||n.staggerRemainingSec>0,e.elapsedSec,f,m),X&&xe>0){if(xe=Math.max(0,xe-t),s.currentClip!==X){let e=X.includes(`Idle`)||X.includes(`Swim`)||X.includes(`Channel`)||X.includes(`Torpedo`)||X.includes(`Stun`)||X.includes(`Flail`);$(s,X,.14,{loop:e?`repeat`:`once`,clampWhenFinished:!e,forceRestart:!0})}xe<=0&&(X=null),t>0&&(s.mixer.update(t),s.clipElapsed+=t,s.mixerTime+=t);return}let _=n.isBroken||n.staggerRemainingSec>0,v=e.hitFlash>.62&&he<=.62,y=e.salvoPulseSeq??-1,C=y>_e&&_e>=0,ee=n.animActionSeq??0,re=ee>ve&&ee>0;if(he=e.hitFlash,_e=y,ve=ee,n.bossMoveMode!==`telegraph`&&(ye=!1),!be)be=!0,s.actions.has(`Emerge`)?$(s,`Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):$(s,l.idleClip,0,{loop:`repeat`,forceRestart:!0});else if(s.currentClip!==`Emerge`||yn(s,.06)){if(n.bossId===`admiral_vane`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(_)$(s,l.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`)$(s,l.channelClip,.18,{loop:`repeat`});else if(re&&n.animAction&&s.actions.has(n.animAction)){let t=n.animAction===l.idleClip||n.animAction===l.channelClip||n.animAction===(l.breakClip??`Break_Stun`);$(s,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else v&&!t?$(s,l.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(s.currentClip===(l.hitClip??`Hit_Recoil`)||s.currentClip===(l.broadsideClip??`Broadside_Salvo`)||s.currentClip===(l.dragonfireClip??`Dragonfire_Breath`)||s.currentClip===(l.fogLeapClip??`Fog_Leap`))&&!yn(s,.05)||(n.activeAttackKey===`dragonfire_breath`&&s.currentClip!==(l.dragonfireClip??`Dragonfire_Breath`)?$(s,l.dragonfireClip??`Dragonfire_Breath`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):n.activeAttackKey===`phantom_fog_leap`&&s.currentClip!==(l.fogLeapClip??`Fog_Leap`)?$(s,l.fogLeapClip??`Fog_Leap`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):C||n.bossMoveMode===`telegraph`&&!ye&&n.activeAttackKey===`phantom_broadside_salvo`?(n.bossMoveMode===`telegraph`&&(ye=!0),$(s,l.broadsideClip??`Broadside_Salvo`,.12,{loop:`once`,forceRestart:C,timeScale:e})):$(s,l.idleClip,.22,{loop:`repeat`}))}else if(l.isShip){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||n.bossMoveMode===`keg_drop`);if(_)$(s,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||re&&n.animAction===`Jaw_Lunge`))$(s,`Jaw_Lunge`,.1,{loop:`once`,forceRestart:re,timeScale:e});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`keg_drop`||re&&n.animAction===`Keg_Drop`))$(s,`Keg_Drop`,.1,{loop:`once`,forceRestart:re,timeScale:e});else if(v&&!t)$(s,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0});else if(s.currentClip!==`Hit_Recoil`||yn(s,.05)){if(n.bossMoveMode===`channel`)$(s,`Channel_Attack`,.18,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&re&&n.animAction&&s.actions.has(n.animAction)){let t=n.animAction===`Channel_Attack`||n.animAction===`Break_Stun`||n.animAction===`Idle_Sail`?`repeat`:`once`;$(s,n.animAction,.12,{loop:t,forceRestart:!0,timeScale:e})}else(s.currentClip===`Jaw_Lunge`||s.currentClip===`Keg_Drop`||s.currentClip===`Broadside_Salvo`)&&!yn(s,.05)||(C||n.bossId!==`captain_barnacle`&&n.bossMoveMode===`telegraph`&&!ye?(n.bossMoveMode===`telegraph`&&(ye=!0),$(s,`Broadside_Salvo`,.12,{loop:`once`,forceRestart:C,timeScale:e})):$(s,`Idle_Sail`,.22,{loop:`repeat`}))}}else if(n.bossId===`coral_matriarch`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(_)$(s,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(s,`Channel_PearlSiphon`,.18,{loop:`repeat`});else if(re&&n.animAction&&s.actions.has(n.animAction)){let t=n.animAction===`Idle_Bob`||n.animAction===`Channel_PearlSiphon`||n.animAction===`Break_Stun`,r=n.animAction===`Tidal_Crush`?.12:.1;$(s,n.animAction,r,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else v&&!t?$(s,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(s.currentClip===`Hit_Recoil`||s.currentClip===`Tentacle_Whip`||s.currentClip===`Snare_Grasp`||s.currentClip===`Tidal_Crush`)&&!yn(s,.05)||$(s,`Idle_Bob`,.22,{loop:`repeat`})}else _?ge?(s.currentClip===`Stun_Roll_Enter`&&yn(s,.05)||s.currentClip!==`Stun_Roll_Enter`)&&$(s,`Stun_Flail`,.14,{loop:`repeat`}):$(s,`Stun_Roll_Enter`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):ge?$(s,`Stun_Recover`,.12,{loop:`once`,forceRestart:!0}):s.currentClip===`Stun_Recover`&&!yn(s,.06)||(v&&n.bossMoveMode!==`charge`?$(s,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):s.currentClip===`Hit_Recoil`&&!yn(s,.05)||(n.bossMoveMode===`charge`?$(s,`Charge_Torpedo`,.08,{loop:`repeat`}):n.bossMoveMode===`telegraph`?$(s,`Charge_Telegraph`,.12,{loop:`once`,clampWhenFinished:!0}):n.bossMoveMode===`channel`?$(s,l.channelClip,.18,{loop:`repeat`}):$(s,`Swim_Stalk`,.22,{loop:`repeat`})))}ge=_,t>0&&(s.mixer.update(t),s.clipElapsed+=t,s.mixerTime+=t)}else if(T.visible=!1,o.visible=!1,c.visible=!1,g=!1,x=0,U(),H=!1,q){K=null;let n=Ae(q),i=cn[q];if(!n){q=null,r.visible=!1;return}r.visible=!0,a.position.set(Y.x,0,Y.z),a.rotation.set(0,Y.heading+i.headingOffsetRad,0),a.scale.setScalar(i.scale),je(n,0,!1,e.elapsedSec),n.currentClip!==i.defeatClip&&$(n,i.defeatClip,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),t>0&&(n.mixer.update(t),n.clipElapsed+=t,n.mixerTime+=t,J+=t),J>=un&&(q=null,G=null,r.visible=!1)}else if(e.patrol){let n=e.patrol;U(),H=!1,ke(n.bossId);let i=Ae(n.bossId),o=cn[n.bossId];if(G=n.bossId,K=n.bossId,r.visible=!!i,!i)return;a.position.set(n.x,0,n.z),a.rotation.set(0,n.heading+o.headingOffsetRad,0),a.scale.setScalar(o.scale),i.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),Ne=[],je(i,0,!1,e.elapsedSec),i.currentClip!==o.idleClip&&$(i,o.idleClip,.22,{loop:`repeat`}),t>0&&(i.mixer.update(t),i.clipElapsed+=t,i.mixerTime+=t)}else K=null,G=null,r.visible=!1}function Fe(e,t,n,r){if(z)return;ke(e),q=e,G=e,K=null,J=0,Y={x:t,z:n,heading:r};let i=Ae(e);i&&$(i,cn[e].defeatClip,.1,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})}function Ie(e,t=2){let n=G??q;if(!n)return!1;let r=ue.get(n);if(!r||!r.actions.has(e))return!1;X=e,xe=Math.max(.2,t);let i=e.includes(`Idle`)||e.includes(`Swim`)||e.includes(`Channel`)||e.includes(`Torpedo`)||e.includes(`Stun`)||e.includes(`Flail`);return $(r,e,.1,{loop:i?`repeat`:`once`,clampWhenFinished:!i,forceRestart:!0}),!0}function Z(){G=null,K=null,q=null,X=null,xe=0,ve=-1,ye=!1,Ne=[],T.visible=!1,o.visible=!1,c.visible=!1,g=!1,x=0,U(),H=!1,r.visible=!1}function Le(){let e=G??q,t=e?ue.get(e)??null:null;return{mounted:R,visible:r.visible&&!!t,patrolling:!!(K&&r.visible&&t),activeBossId:e,glbLoaded:!!t,loadedBossIds:Array.from(ue.keys()),currentClip:t?.currentClip??null,clipNames:t?[...t.clipNames]:[],mixerTime:t?Number(t.mixerTime.toFixed(3)):0,boneCount:t?.boneCount??0,defeatPlaying:!!q,hiddenWeakpoints:[...Ne],detachedHeadVisible:T.visible,outerTentacleVisible:o.visible,snareGrabVisible:c.visible,activeVaneClones:V}}function Re(){if(!z){z=!0,ue.forEach(e=>{e.mixer.stopAllAction()}),ue.clear();for(let e=0;e<pe.length;e++)pe[e].rig?.mixer.stopAllAction(),pe[e].rig=null;de.dispose(),se(r,!0)}}let ze=new ie;function Be(e){if(G!==`coral_matriarch`||!r.visible)return!1;let t=ue.get(`coral_matriarch`);if(!t||!t.root.visible)return!1;if(a.updateMatrixWorld(!0),t.pearlEyeBone){t.pearlEyeBone.getWorldPosition(ze);let n=a.rotation.y-cn.coral_matriarch.headingOffsetRad;return e.x=ze.x+Math.cos(n)*.52,e.y=ze.y+.14,e.z=ze.z-Math.sin(n)*.52,!0}let n=a.rotation.y-cn.coral_matriarch.headingOffsetRad;return e.x=a.position.x+Math.cos(n)*1.9,e.y=3.65,e.z=a.position.z-Math.sin(n)*1.9,!0}function Ve(e,t){if(G!==`admiral_vane`)return null;let n=t??De,i=ue.get(`admiral_vane`);if(i&&i.root.visible&&r.visible){a.updateMatrixWorld(!0);let t=e===`jaw_mouth`?i.jawMouthBone:e===`lantern_mast`?i.lanternMastBone:i.sternLanternBone;if(t)return t.getWorldPosition(n),n}let o=a.rotation.y-cn.admiral_vane.headingOffsetRad,s=Math.cos(o),c=-Math.sin(o),l=cn.admiral_vane.scale;return e===`jaw_mouth`?n.set(a.position.x+s*4.72*l,1.55*l,a.position.z+c*4.72*l):e===`lantern_mast`?n.set(a.position.x-s*2.06*l,3.05*l,a.position.z-c*2.06*l):n.set(a.position.x-s*3.68*l,2.45*l,a.position.z-c*3.68*l),n}function He(e,t,n=me,i=!1){if(z||!e||e.length===0||H||!r.visible||G!==`admiral_vane`){U();return}ke(`admiral_vane`);let a=i||!Number.isFinite(t)||t<=0?0:Math.min(.08,t),o=cn.admiral_vane,s=0;for(let t=0;t<pn;t++){let r=pe[t],c=t<e.length?e[t]:null;if(!c||!c.alive){r.holder.visible=!1;continue}let l=W(r);if(!l){r.holder.visible=!1;continue}s+=1,r.holder.visible=!0;let u=c.emergeProgress===void 0?1:Math.max(.08,Math.min(1,c.emergeProgress)),d=c.splitOriginX!==void 0&&u<1?c.splitOriginX+(c.x-c.splitOriginX)*u:c.x,f=c.splitOriginZ!==void 0&&u<1?c.splitOriginZ+(c.z-c.splitOriginZ)*u:c.z;r.holder.position.set(d,0,f),r.holder.rotation.set(0,c.heading+o.headingOffsetRad,0),r.holder.scale.setScalar(o.scale*(.86+.14*u)),l.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),je(l,c.hitFlash??0,!1,n,0,.45);let p=(c.animState??`idle`).toLowerCase(),m=p!==r.lastAnimState;r.lastAnimState=p,p.includes(`broadside`)||p.includes(`salvo`)||p.includes(`fire`)||p.includes(`attack`)?$(l,o.broadsideClip??`Broadside_Salvo`,.1,{loop:`once`,forceRestart:m}):p.includes(`fog`)||p.includes(`leap`)||p.includes(`split`)?$(l,o.fogLeapClip??`Fog_Leap`,.08,{loop:`once`,forceRestart:m}):p.includes(`hit`)||p.includes(`recoil`)?$(l,o.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:m}):(l.currentClip===(o.broadsideClip??`Broadside_Salvo`)||l.currentClip===(o.fogLeapClip??`Fog_Leap`)||l.currentClip===(o.hitClip??`Hit_Recoil`))&&!yn(l,.05)||$(l,o.idleClip,.18,{loop:`repeat`}),r.wakeMat.uniforms.uTime.value=i?0:n,r.wakeMat.uniforms.uOpacity.value=u,a>0&&(l.mixer.update(a),l.clipElapsed+=a,l.mixerTime+=a)}V=s}return{root:r,update:Pe,triggerDefeat:Fe,getPearlEyeWorldPosition:Be,getAdmiralVaneAnchorWorldPosition:Ve,syncAdmiralVaneClones:He,forceClip:Ie,clear:Z,getStats:Le,dispose:Re}}function xn(e){return{seaInteractions3D:we({getSeaDynamicGroup:e.getSeaDynamicGroup,triggerSonarVisualPulse:e.triggerSonarVisualPulse,setFogClearBoost:e.setFogClearBoost,loadRegionGlb:e.loadRegionGlb}),seaHazards3D:Z({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaMonsters3D:ot({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaCombat3D:on({getSeaDynamicGroup:e.getSeaDynamicGroup}),bountyBosses3D:bn({getSeaDynamicGroup:e.getSeaDynamicGroup})}}export{xn as createSeaWorld3DControllers};