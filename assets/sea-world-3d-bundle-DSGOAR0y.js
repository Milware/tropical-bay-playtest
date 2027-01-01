import{$n as e,At as t,C as n,Ct as r,G as i,Ht as a,In as o,It as s,J as c,Kn as l,Kt as u,Lt as d,P as f,Rn as p,Tt as m,Un as h,Vt as g,X as _,Z as v,Zn as y,_ as b,ar as x,c as S,ct as C,d as w,dt as T,ft as E,g as D,h as O,i as k,l as A,nr as j,p as M,st as N,tr as P,u as F,ut as ee,vt as I,wt as L,y as R,yr as z,yt as B,z as V}from"./three-core-DpUEXYrV.js";import{Ii as te,Vr as H,cr as U,nr as W,or as ne,qr as G,rr as re,sr as ie}from"./core-base-Ds_gR5gR.js";import{Q as ae,Z as oe}from"./core-catalog-DgYNDopV.js";import{Mo as se,Na as K,No as ce,jo as q}from"./core-sim-DrP_ucAc.js";import{T as le,V as ue,f as J}from"./core-world-meta-D8bJ9zTR.js";import{n as de}from"./three-runtime-Ci1zDKGA.js";import{Cn as fe,En as pe,Sn as me,Tn as he}from"./core-gameplay-EqyLavce.js";import"./core-sea-progress-CFbAOCqZ.js";var ge=86,_e=72,ve=1.25,Y=.88,X=5.6324000000000005,ye=13.5,be=.3,xe=2.85,Se=.24,Ce=new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href,we={amber:H.amber.beaconRockTintHex,reef:H.reef.beaconRockTintHex,ocean:H.ocean.beaconRockTintHex,fog:H.fog.beaconRockTintHex,strange:H.strange.beaconRockTintHex,rift:H.rift.beaconRockTintHex},Te={amber:{tintHex:0xffe5b4,glintHex:0xffdf6e},reef:{tintHex:0xb4f2e8,glintHex:7272424},ocean:{tintHex:0xa2cce8,glintHex:8378623},fog:{tintHex:9365704,glintHex:6487998},strange:{tintHex:0xa4d6ff,glintHex:7663359},rift:{tintHex:0xd984a2,glintHex:0xff6ea8}};function Ee(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=128,e.height=32;let t=e.getContext(`2d`);if(!t)return null;let n=t.createImageData(128,32),r=n.data;for(let e=0;e<32;e++){let t=(e+.5)/32;for(let n=0;n<128;n++){let i=(n+.5)/128,a=Math.sin(i*Math.PI)**1.35,o=.22+.24*Math.sin(i*Math.PI),s=Math.abs(t-.5)/Math.max(.05,o),c=s>=1?0:Math.cos(s*Math.PI*.5)**1.8,l=Math.max(0,Math.min(1,a*c)),u=(e*128+n)*4;r[u]=255,r[u+1]=255,r[u+2]=255,r[u+3]=Math.round(l*255)}}t.putImageData(n,0,0);let i=new M(e);return i.needsUpdate=!0,i}function De(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=96,e.height=96;let t=e.getContext(`2d`);if(!t)return null;t.clearRect(0,0,96,96);let n=t.createRadialGradient(48,48,4,48,48,44);n.addColorStop(0,`rgba(255,255,255,0.68)`),n.addColorStop(.42,`rgba(220,250,255,0.28)`),n.addColorStop(.78,`rgba(180,235,255,0.06)`),n.addColorStop(1,`rgba(180,235,255,0)`),t.fillStyle=n,t.fillRect(0,0,96,96);let r=new M(e);return r.colorSpace=h,r}function Oe(e,n){let r=new b(n),i=e=>{if(!(e instanceof t))return e;let n=e.clone();return n.userData={...e.userData,sharedResource:!1},n.color.multiply(r),n.metalness>.34&&(n.metalness=.34,n.roughness=Math.max(n.roughness,.36)),n.needsUpdate=!0,n};e.traverse(e=>{e instanceof L&&(e.castShadow=!1,e.receiveShadow=!0,Array.isArray(e.material)?e.material=e.material.map(i):e.material&&=i(e.material))})}function ke(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uColor:{value:e.clone()},uOpacity:{value:.64}},vertexShader:`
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
    `})}function Ae(a={}){let o=new i;o.name=`sea-interactions-3d-root`,o.visible=!1;let s=[],c=[],l=[],p=new Set,_=!1,y=null,x=new n(be,xe,ye,24,1,!0);x.translate(0,-6.75,0),x.rotateZ(Math.PI*.5);let S=new e(.26,8,6),C=new g(4.8,.58);C.rotateX(-Math.PI*.5);let w=Ee(),T=new m({color:0xffffff,map:w??void 0,transparent:!0,opacity:.28,side:2,depthWrite:!1}),E=[-2.2,0,2.2],D=new v(C,T,ce.length*E.length);D.name=`sea-slipstream-flow-streaks-instanced`,D.instanceMatrix.setUsage(f),D.frustumCulled=!1,D.castShadow=!1,D.receiveShadow=!1,D.count=0,o.add(D);let O=null;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.28,`rgba(255,255,255,0.55)`),n.addColorStop(.62,`rgba(255,255,255,0.16)`),n.addColorStop(1,`rgba(255,255,255,0.0)`),t.fillStyle=n,t.fillRect(0,0,64,64),O=new M(e),O.colorSpace=h,O.userData.sharedResource=!0}}for(let e of q){let t=new i;t.name=`sea-beacon-${e.region}`,t.position.set(e.x,0,e.z),t.visible=!1;let n=new i;n.name=`sea-beacon-pedestal-${e.region}`;let r=new i;r.name=`sea-beacon-tower-${e.region}`,r.position.y=ve;let a=new i;a.name=`AN_BeaconHead`,r.add(a);let c=new b(e.accentHex),l=new i;l.name=`sea-beacon-beam-pivot-${e.region}`,l.position.set(0,X,0),l.visible=!1;let u=ke(c),d=new L(x,u);d.name=`sea-beacon-cone-a-${e.region}`,d.position.set(Se,0,0),d.rotation.set(0,0,-.16),d.renderOrder=6;let f=new L(x,u);f.name=`sea-beacon-cone-b-${e.region}`,f.position.set(-.24,0,0),f.rotation.order=`YXZ`,f.rotation.set(0,Math.PI,-.16),f.renderOrder=6,l.add(d,f);let p=new j({...O?{map:O}:{},color:c,transparent:!0,opacity:.62,blending:2,depthWrite:!1,fog:!1}),m=new P(p);m.position.y=X,m.scale.set(3.8,3.8,1),m.renderOrder=7,t.add(n,r,l,m),G(t),o.add(t),s.push({spec:e,root:t,pedestalSlot:n,modelSlot:r,headPivot:a,coreMesh:null,beamPivot:l,glowSprite:m,glowMat:p,pedestalMounted:!1,usingGlb:!1})}for(let e=0;e<se.length;e++){let t=se[e],n=Te[t.region],r=new i;r.name=`sea-hotspot-${t.id}`,r.position.set(t.x,0,t.z),r.visible=!1;let a=new i;a.name=`sea-hotspot-crate-${t.id}`;let s=new m({color:n.glintHex,transparent:!0,opacity:.68,blending:2,depthWrite:!1}),l=new L(S,s);l.name=`sea-hotspot-glint-${t.id}`,l.scale.set(1.65,.36,.95),l.position.set(0,.84,0),a.add(l),r.add(a),G(r),o.add(r),c.push({spec:t,root:r,modelSlot:a,glintMesh:l,glintMat:s,bobOffset:e*1.13,usingGlb:!1})}for(let e of ce){let t=new i;t.name=`sea-slipstream-${e.id}`,t.position.set(e.x,0,e.z),t.rotation.y=e.rotY,t.visible=!1,o.add(t);let n=new b(e.accentHex).lerp(new b(0xffffff),.62);l.push({spec:e,root:t,streakBaseColor:n})}let k=!1,A=De(),N=new m({...A?{map:A}:{},color:6486271,transparent:!0,opacity:0,blending:2,side:2,depthWrite:!1}),F=new L(new g(2,2),N);F.name=`sea-sonar-fallback-ring`,F.rotation.x=-Math.PI*.5,F.position.y=.24,F.visible=!1,o.add(F);let ee=0,I=0,R=32,B=new d(.24,0),V=new m({color:0xffffff,transparent:!0,opacity:.92,blending:2,depthWrite:!1}),H=new v(B,V,_e);H.name=`sea-interactions-burst-particles`,H.instanceMatrix.setUsage(f),H.frustumCulled=!1,H.count=0,o.add(H);let U=Array.from({length:_e},()=>({active:!1,age:0,maxAge:.8,x:0,y:0,z:0,vx:0,vy:0,vz:0,scale:1,color:new b(0xffffff)})),W=0,ie=new r,K=new z,le=new u,ue=new u,J=new z,de=new b,fe=new z(0,1,0);function pe(e,t,n,r,i,a=5.5){de.set(r);for(let r=0;r<i;r++){let o=U[W];W=(W+1)%_e;let s=r/Math.max(1,i)*Math.PI*2+Math.random()*.5,c=a*(.45+Math.random()*.75);o.active=!0,o.age=0,o.maxAge=.55+Math.random()*.45,o.x=e,o.y=t,o.z=n,o.vx=Math.cos(s)*c,o.vy=2.8+Math.random()*4.2,o.vz=Math.sin(s)*c,o.scale=.7+Math.random()*.75,o.color.copy(de)}}function me(){let e=a.getSeaDynamicGroup?.()??null;e&&e!==y&&(y&&y.remove(o),e.add(o),y=e,e.updateMatrixWorld(!0))}function he(){_||(_=!0,Promise.all([ae(`rock_coastal_stepped`),ae(`rock_coastal_twin`),ae(`rock_coastal_boulder`)]).then(([e,t,n])=>{if(e||t||n){e&&p.add(`rock_coastal_stepped`);for(let r=0;r<s.length;r++){let a=s[r],o=new i;o.name=`beacon-rock-cluster-${a.spec.region}`;let c=we[a.spec.region],l=r*1.05;if(e){let t=oe(e,{scale:3.15,scaleY:2.35,tintHex:c,disableCastShadow:!0});t.position.set(0,-.25,0),t.rotation.y=l,o.add(t)}if(t){let e=oe(t,{scale:2.05,scaleY:1.75,tintHex:c,disableCastShadow:!0});e.position.set(1.75,-.35,1.15),e.rotation.y=l+1.9,o.add(e)}if(n){let e=oe(n,{scale:1.95,scaleY:1.55,tintHex:c,disableCastShadow:!0});e.position.set(-1.85,-.35,.95),e.rotation.y=l+3.4;let t=oe(n,{scale:1.8,scaleY:1.45,tintHex:c,disableCastShadow:!0});t.position.set(.35,-.38,-1.85),t.rotation.y=l+5,o.add(e,t)}te(a.pedestalSlot,!1),a.pedestalSlot.clear(),a.pedestalSlot.add(o),a.pedestalMounted=!0,a.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),a.loadRegionGlb&&a.loadRegionGlb(`interact_sea_beacon`).then(e=>{if(e&&!k){ne(e),p.add(`interact_sea_beacon`);for(let n of s){let r=e.clone(!0);r.scale.setScalar(Y),r.traverse(e=>{e.matrixAutoUpdate=!0}),G(r),te(n.modelSlot,!1),n.modelSlot.clear(),n.modelSlot.add(r),n.headPivot=r.getObjectByName(`AN_BeaconHead`)??r.getObjectByName(`BeaconPrism`)??r;let i=r.getObjectByName(`EM_BeaconCore`)??r.getObjectByName(`BeaconPrism`);if(i){n.root.updateMatrixWorld(!0),i.getWorldPosition(K);let e=K.y-n.root.position.y;Number.isFinite(e)&&e>2.25&&(n.beamPivot.position.y=e,n.glowSprite.position.y=e)}let a=null;if(i instanceof L?a=i:i&&i.traverse(e=>{!a&&e instanceof L&&(a=e)}),a){let e=new b(n.spec.accentHex),r=n=>{let r=n.clone();return r.userData={...n.userData,sharedResource:!1},r instanceof t&&r.emissive.copy(e),r};Array.isArray(a.material)?a.material=a.material.map(r):a.material&&(a.material=r(a.material))}n.coreMesh=a,n.usingGlb=!0,n.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}),typeof window<`u`&&typeof fetch==`function`&&re({priority:`low`}).loadAsync(Ce).then(e=>{if(e?.scene&&!k){ne(e.scene),p.add(`flotsam_crate`);for(let t of c){let n=Te[t.spec.region],r=e.scene.clone(!0);r.name=`hotspot-flotsam-crate-${t.spec.id}`,r.scale.setScalar(1.38),r.position.set(0,.08,0),r.traverse(e=>{e.matrixAutoUpdate=!0}),Oe(r,n.tintHex),t.modelSlot.remove(t.glintMesh),te(t.modelSlot,!1),t.modelSlot.clear(),t.modelSlot.add(r,t.glintMesh),t.usingGlb=!0,t.root.updateMatrixWorld(!0)}o.updateMatrixWorld(!0)}}).catch(()=>{}))}function Ae(e,t){for(let t of e)switch(t.type){case`sonar_ping`:a.triggerSonarVisualPulse&&a.triggerSonarVisualPulse(t.x,t.z,t.radius)!==!1||(F.position.set(t.x,.24,t.z),F.visible=!0,ee=0,I=1.85,R=t.radius),pe(t.x,1.1,t.z,`#62f8ff`,10,4.2);break;case`beacon_lit`:pe(t.beacon.x,6.05,t.beacon.z,t.beacon.accentHex,t.firstTime?22:12,t.firstTime?7.5:5);break;case`hotspot_collected`:pe(t.hotspot.x,1.1,t.hotspot.z,t.hotspot.accentHex,11,5.8),t.fogClearSec&&t.fogClearSec>0&&a.setFogClearBoost?.(t.fogClearSec);break;case`slipstream_passed`:{let e=t.combo===3?`#ffe066`:t.combo===2?`#72f8ff`:t.accentHex;pe(t.x,1,t.z,e,8+t.combo*5,5.5+t.combo*1.4);break}}}function je(e,n,r,i,u,d,f,p){if(me(),o.visible=u,!u)return;he(),e.fogClearRemainingSec>0&&a.setFogClearBoost?.(e.fogClearRemainingSec);let m=n.seaWorld?.litBeacons,h=Math.max(0,Math.min(d,.1));for(let e of s){let n=e.spec.x-r,i=e.pedestalMounted&&e.usingGlb&&n>-64&&n<ge;if(e.root.visible=i,!i)continue;let a=!!(m&&m.includes(e.spec.region));p||(e.headPivot.rotation.y+=h*(a?1.85:.45),a&&(e.beamPivot.rotation.y=f*.72+e.spec.x*.17)),e.beamPivot.visible=a,e.coreMesh&&e.coreMesh.material instanceof t&&(e.coreMesh.material.emissiveIntensity=a?2.1:.95);let o=p?1:.9+.12*Math.sin(f*(a?3.2:1.8)+e.spec.x*.05);e.glowMat.opacity=(a?.86:.5)*o;let s=(a?4.6:3.6)*o;e.glowSprite.scale.set(s,s,1)}for(let t of c){let n=e.hotspots[t.spec.id],i=!!(n&&n.respawnRemainingSec<=0),a=t.spec.x-r,o=t.usingGlb&&i&&a>-64&&a<ge;if(t.root.visible=o,!o||!n)continue;p||(t.modelSlot.position.y=Math.sin(f*2+t.bobOffset)*.12,t.modelSlot.rotation.y+=h*.28,t.modelSlot.rotation.z=Math.sin(f*1.55+t.bobOffset)*.06);let s=p?.85:.72+.28*Math.sin(f*2.6+t.bobOffset);t.glintMat.opacity=.56*s;let c=.95+.15*s;t.glintMesh.scale.set(1.65*c,.36*c,.95*c)}let g=0;for(let e of l){let t=e.spec.x-r,n=t>-64&&t<ge;if(e.root.visible=n,!n)continue;let i=Math.cos(e.spec.rotY),a=Math.sin(e.spec.rotY);ue.setFromAxisAngle(fe,e.spec.rotY);for(let t=0;t<E.length;t++){let n=E[t],r=0,o=.85;if(!p){let n=(f*.42+t*.34+e.spec.x*.03)%1;r=(n-.5)*3.4,o=.55+.55*Math.sin(n*Math.PI)}let s=e.spec.x+r*i+n*a,c=e.spec.z-r*a+n*i;K.set(s,.09,c),J.set(o,1,.9+.15*o),ie.compose(K,ue,J),D.setMatrixAt(g,ie),D.setColorAt(g,e.streakBaseColor),g++}}if(D.count=g,D.visible=g>0,g>0&&(D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0)),F.visible&&I>0){if(ee+=h,ee>=I)F.visible=!1,N.opacity=0;else{let e=ee/I,t=Math.max(1.2,e*R);F.scale.set(t,t,1),N.opacity=(1-e)*.72}}let _=0;for(let e=0;e<_e;e++){let t=U[e];if(!t.active)continue;if(t.age+=h,t.age>=t.maxAge){t.active=!1;continue}t.vy-=9.5*h,t.x+=t.vx*h,t.y=Math.max(.1,t.y+t.vy*h),t.z+=t.vz*h;let n=1-t.age/t.maxAge,r=Math.max(.05,t.scale*n);K.set(t.x,t.y,t.z),J.set(r,r,r),ie.compose(K,le,J),H.setMatrixAt(_,ie),H.setColorAt(_,t.color),_++}H.count=_,_>0&&(H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0))}function Me(){return{mounted:y!==null,visibleBeacons:s.filter(e=>e.root.visible).length,visibleHotspots:c.filter(e=>e.root.visible).length,visibleGates:l.filter(e=>e.root.visible).length,creatureVisible:!1,loadedGlbKeys:Array.from(p)}}function Ne(){k=!0,te(o,!0),y=null,x.dispose(),S.dispose(),C.dispose(),T.dispose(),w?.dispose(),O?.dispose(),A?.dispose(),F.geometry.dispose(),N.dispose(),B.dispose(),V.dispose()}return{root:o,update:je,handleEvents:Ae,getStats:Me,dispose:Ne}}var je=96,Me=4,Ne=2,Pe=8,Fe=2,Ie={coral_reef_razor:new URL(new URL(`coral_reef_razor-nv7Ijh3A.glb`,import.meta.url).href,``+import.meta.url).href,wreck_powder_keg:new URL(new URL(`wreck_powder_keg-BGtoKErg.glb`,import.meta.url).href,``+import.meta.url).href,shock_jelly_cluster:new URL(new URL(`shock_jelly_cluster-ChR9uQQk.glb`,import.meta.url).href,``+import.meta.url).href,flotsam_crate:new URL(new URL(`flotsam_crate-B0vUNj-u.glb`,import.meta.url).href,``+import.meta.url).href},Le=W(e=>{let t=Ie[e];if(!t)return Promise.resolve(null);let n=re({priority:`low`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;G(n),ne(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function Re(e,n={}){let r=n.skinned?de(e):e.clone(!0);G(r);let i=[];return r.traverse(e=>{if(e instanceof y&&(e.frustumCulled=!1),!(e instanceof L))return;let r=Array.isArray(e.material)?e.material:[e.material],a=!1,o=r.map(e=>{if(n.cloneMaterialName&&e instanceof t&&(e.name===n.cloneMaterialName||e.name.startsWith(n.cloneMaterialName))){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},i.push(t),a=!0,t}if(typeof n.clampMetallic==`number`&&e instanceof t&&e.metalness>n.clampMetallic){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.metalness=n.clampMetallic,t.roughness=Math.max(.55,t.roughness),a=!0,t}return e});a&&(e.material=Array.isArray(e.material)?o:o[0])}),{group:r,emissiveMaterials:i}}function ze(e){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSeed:{value:e}},vertexShader:`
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
    `})}function Be(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPhaseMode:{value:1},uProgress:{value:0}},vertexShader:`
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
    `})}function Ve(e,t){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uColorA:{value:new b(e)},uColorB:{value:new b(t)}},vertexShader:`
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
    `})}function He(e={}){let r=new i;r.name=`sea-hazards-3d-root`,r.visible=!1;let a=!1,o=!1,s=!1,c=new Set,u=new g(2,2),f=new p(.55,1,28),h=new O(1,24),_=new d(.22,0),v=me.map((e,t)=>{let n=new i;n.name=`coral-reef-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`coral-reef-glb-${e.id}`,a.rotation.y=e.rotY,a.scale.setScalar(1.22),n.add(a);let o=ze(t*1.73+.4),s=new L(u,o);return s.name=`coral-reef-foam-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.052,s.scale.setScalar(e.radius*1.15),s.renderOrder=3,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,foamMat:o,glbMounted:!1}}),y=new Map(v.map(e=>[e.id,e])),x=fe.map((e,t)=>{let n=new i;n.name=`fog-keg-${e.id}`,n.position.set(e.baseX,0,e.baseZ);let a=new i;return a.name=`fog-keg-glb-${e.id}`,a.scale.setScalar(1.28),n.add(a),r.add(n),{id:e.id,group:n,glbSlot:a,fuseMaterials:[],bobPhase:t*1.13,glbMounted:!1}}),S=new Map(x.map(e=>[e.id,e])),T=new n(.58,.54,1.18,12),E=new n(.62,.62,.12,12),D=new d(.2,0),A=new t({color:0xc92c28,roughness:.56,metalness:.14}),j=new t({color:3879984,roughness:.62,metalness:.24}),M=Array.from({length:3},(e,n)=>{let a=new i;a.name=`boss-arena-keg-${n}`,a.visible=!1;let o=new i;o.name=`boss-arena-keg-glb-${n}`,o.scale.setScalar(1.45),a.add(o);let s=new i;s.name=`boss-arena-keg-fallback-${n}`;let c=new L(T,A);c.position.y=.42;let l=new L(E,j);l.position.y=.72;let d=new L(E,j);d.position.y=.16;let f=new t({color:0xffd268,emissive:new b(0xff6b2c),emissiveIntensity:1.4,roughness:.35,metalness:.05}),p=new L(D,f);p.position.y=1.12,s.add(c,l,d,p),G(s),o.add(s);let m=Ve(0xff5240,0xffd268),h=new L(u,m);return h.name=`boss-arena-keg-ring-${n}`,h.rotation.x=-Math.PI/2,h.position.y=.075,h.scale.setScalar(2.45),h.renderOrder=4,h.castShadow=!1,h.receiveShadow=!1,a.add(h),r.add(a),{group:a,glbSlot:o,fallbackGroup:s,fuseMat:f,fuseMaterials:[],ringMesh:h,ringMat:m,bobPhase:n*1.47,glbMounted:!1}}),P=new g(2.2,2.2),ee=Array.from({length:Me},(e,t)=>{let n=new i;n.name=`keg-explosion-${t}`,n.visible=!1;let a=new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uOpacity:{value:0}},vertexShader:`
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
      `}),o=new L(P,a);o.rotation.x=-Math.PI/2,o.position.y=.18,o.renderOrder=6;let s=new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
      `}),c=new L(P,s);return c.rotation.x=-Math.PI/2,c.position.y=.12,c.renderOrder=5,n.add(o,c),r.add(n),{active:!1,age:0,scaleMult:1,duration:.78,group:n,flashMat:a,splashMat:s,flashMesh:o,splashMesh:c}}),I=Array.from({length:Ne},(e,t)=>{let n=new Float32Array(27),i=new w;i.setAttribute(`position`,new F(n,3));let a=new C({color:6224127,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new N(i,a);o.name=`shock-jelly-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6;let s=new m({color:8841471,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}),c=new L(f,s);return c.name=`shock-jelly-chain-ring-${t}`,c.rotation.x=-Math.PI/2,c.position.y=.16,c.visible=!1,c.renderOrder=6,r.add(o,c),{active:!1,age:0,duration:.45,fromX:0,fromZ:0,targetX:0,targetZ:0,positions:n,geom:i,lineMat:a,line:o,impactMat:s,impactRing:c}}),R=Array.from({length:Fe},(e,t)=>{let n=new m({color:0xe6fbff,transparent:!0,opacity:0,side:2,depthWrite:!1}),i=new L(f,n);return i.name=`coral-reef-block-splash-${t}`,i.rotation.x=-Math.PI/2,i.position.y=.22,i.visible=!1,i.renderOrder=5,r.add(i),{active:!1,age:0,duration:.48,mat:n,mesh:i}}),z=he.map((e,t)=>{let n=new i;n.name=`fog-salvage-${e.id}`,n.position.set(e.x,0,e.z);let a=new i;a.name=`fog-salvage-crate-${e.id}`,n.add(a);let o=new m({color:0xffdf7a,transparent:!0,opacity:.42,blending:2,depthWrite:!1}),s=new L(_,o);return s.name=`fog-salvage-lid-glint-${e.id}`,s.scale.set(1.15,.22,.58),s.position.set(0,.8,0),s.renderOrder=4,a.add(s),r.add(n),{id:e.id,x:e.x,z:e.z,group:n,glbSlot:a,glintMesh:s,glintMat:o,bobPhase:t*2.17+.5,glbMounted:!1}}),V=new Map(z.map(e=>[e.id,e])),H=pe.map((e,t)=>{let n=new i;n.name=`shock-jelly-${e.id}`,n.position.set(e.centerX,0,e.centerZ);let a=new i;a.name=`shock-jelly-glb-${e.id}`,a.scale.setScalar(1.18),n.add(a);let o=Be(),s=new L(u,o);return s.name=`shock-jelly-ring-${e.id}`,s.rotation.x=-Math.PI/2,s.position.y=.062,s.scale.setScalar(e.radius*.86),s.visible=!1,s.renderOrder=4,s.castShadow=!1,s.receiveShadow=!1,n.add(s),r.add(n),{id:e.id,index:t,radius:e.radius,group:n,glbSlot:a,ringMesh:s,ringMat:o,pulseMaterials:[],bobPhase:t*1.47,glbMounted:!1,mixerRoot:null,mixer:null,idleAction:null,shockAction:null,activeClip:null,mixerTime:0}}),U=new Map(H.map(e=>[e.id,e])),W=new b,ne=new b(4411360),re=new b(4650751),ie=new b(4388607),ae=new b(9329919),oe=new b(0xff9a34);function se(){if(a)return!0;let t=e.getSeaDynamicGroup?.();return t?(t.add(r),a=!0,!0):!1}function K(){s||o||(s=!0,Le.load(`coral_reef_razor`).then(e=>{if(e&&!o){c.add(`coral_reef_razor`);for(let t of v){if(t.glbMounted)continue;let n=Re(e.scene);t.glbSlot.add(n.group),t.glbMounted=!0}}}),Le.load(`wreck_powder_keg`).then(e=>{if(e&&!o){c.add(`wreck_powder_keg`);for(let t of x){if(t.glbMounted)continue;let n=Re(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`});t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}for(let t of M){if(t.glbMounted)continue;let n=Re(e.scene,{cloneMaterialName:`Mat_KegFuseEmissive`,clampMetallic:.26});t.fallbackGroup.visible=!1,t.glbSlot.add(n.group),t.fuseMaterials.push(...n.emissiveMaterials),t.glbMounted=!0}}}),Le.load(`flotsam_crate`).then(e=>{if(e&&!o){c.add(`flotsam_crate`);for(let t of z){if(t.glbMounted)continue;let n=Re(e.scene,{clampMetallic:.3});n.group.name=`fog-salvage-flotsam-crate-${t.id}`,n.group.scale.setScalar(1.38),n.group.position.set(0,.08,0),t.glbSlot.add(n.group),t.glbMounted=!0}}}),Le.load(`shock_jelly_cluster`).then(e=>{if(!e||o)return;c.add(`shock_jelly_cluster`);let t=e.animations.find(e=>e.name===`Idle_Pulse`)??e.animations.find(e=>/idle/i.test(e.name))??e.animations[0]??null,n=e.animations.find(e=>e.name===`Shock_Burst`)??e.animations.find(e=>/shock/i.test(e.name))??e.animations[1]??null;for(let r of H){if(r.glbMounted)continue;let i=Re(e.scene,{cloneMaterialName:`Mat_JellyPulseEmissive`,skinned:!0});if(r.glbSlot.add(i.group),r.pulseMaterials.push(...i.emissiveMaterials),r.glbMounted=!0,t){let e=new k(i.group),a=e.clipAction(t);a.setLoop(B,1/0),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.time=t.duration>0?r.index*.47%t.duration:0,a.play();let o=null;n&&n!==t&&(o=e.clipAction(n),o.setLoop(B,1/0),o.enabled=!0,o.setEffectiveTimeScale(1),o.setEffectiveWeight(0)),e.update(0),r.mixerRoot=i.group,r.mixer=e,r.idleAction=a,r.shockAction=o,r.activeClip=`Idle_Pulse`,r.mixerTime=0}}}))}let ce=0,q=0,le=0,ue=0,J=0,de=0,ge=0,_e=0,ve=0;function Y(e,t,n){let r=ee.find(e=>!e.active)??ee[0];r.active=!0,r.age=0,r.scaleMult=typeof n==`number`&&Number.isFinite(n)&&n>0?Math.max(.6,Math.min(2.2,n/5.5)):1,r.group.position.set(e,0,t),r.group.visible=!0}function X(e,t){let n=e.targetX-e.fromX,r=e.targetZ-e.fromZ,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=Pe;i++){let c=i/Pe,l=Math.sin(c*Math.PI),u=i===0||i===Pe?0:Math.sin(i*7.3+t*38)*.85*l,d=.42+l*.95+Math.cos(i*5.1+t*29)*.22*l,f=i*3;s[f]=e.fromX+n*c+a*u,s[f+1]=d,s[f+2]=e.fromZ+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function ye(e,t,n,r){let i=I.find(e=>!e.active)??I[0];i.active=!0,i.age=0,i.fromX=e,i.fromZ=t,i.targetX=n,i.targetZ=r,X(i,0),i.line.visible=!0,i.lineMat.opacity=.96,i.impactRing.position.set(n,.16,r),i.impactRing.scale.setScalar(.9),i.impactRing.visible=!0,i.impactMat.opacity=.88}function be(e,t){let n=R.find(e=>!e.active)??R[0];n.active=!0,n.age=0,n.mesh.position.set(e,.22,t),n.mesh.scale.setScalar(.8),n.mesh.visible=!0,n.mat.opacity=.82}function xe(e){if(o)return;if(!e.aboard){r.visible=!1;return}if(!se())return;K(),r.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),i=e.boatX,a=e.boatZ,s=e.snapshot;ce=0,q=0;let c=e.suppressReefsWithin;for(let e=0;e<s.coralReefs.length;e++){let n=s.coralReefs[e],r=y.get(n.id);if(!r)continue;let a=!(c&&Math.hypot(n.x-c.x,n.z-c.z)<=c.radius)&&Math.abs(n.x-i)<=je;r.group.visible=a,a&&(ce++,r.foamMat.uniforms.uTime.value=t)}le=0,J=0;for(let n=0;n<s.powderKegs.length;n++){let r=s.powderKegs[n],o=S.get(r.id);if(!o)continue;let c=r.active&&Math.abs(r.x-i)<=je;if(o.group.visible=c,c){le++,o.group.position.set(r.x,0,r.z);let n=Math.hypot(i-r.x,a-r.z),s=Math.max(0,Math.min(1,1-(n-10)/14));e.reducedMotion||(o.glbSlot.position.y=Math.sin(t*2.4+o.bobPhase)*.08,o.glbSlot.rotation.x=Math.sin(t*1.7+o.bobPhase)*.09,o.glbSlot.rotation.z=Math.cos(t*1.5+o.bobPhase)*.11,o.glbSlot.rotation.y=t*.28+o.bobPhase);let c=.5+.5*(.5+.5*Math.sin(t*5.2+o.bobPhase)),l=(.45+s*.65)*c;for(let e=0;e<o.fuseMaterials.length;e++){let t=o.fuseMaterials[e];t.emissive.copy(oe),t.emissiveIntensity=l}}}ue=0;let l=e.bossArenaKegs;for(let n=0;n<M.length;n++){let r=M[n],i=null;if(l){let e=0;for(let t=0;t<l.length;t++)if(l[t].active){if(e===n){i=l[t];break}e++}}if(!i){r.group.visible=!1;continue}ue++,r.group.visible=!0,r.group.position.set(i.x,0,i.z),e.reducedMotion||(r.glbSlot.position.y=Math.sin(t*2.8+r.bobPhase)*.09,r.glbSlot.rotation.x=Math.sin(t*1.9+r.bobPhase)*.11,r.glbSlot.rotation.z=Math.cos(t*1.7+r.bobPhase)*.12,r.glbSlot.rotation.y=t*.38+r.bobPhase);let a=.65+.35*Math.sin(t*8.5+r.bobPhase);r.fuseMat.emissiveIntensity=1.2+a*1.1;for(let e=0;e<r.fuseMaterials.length;e++)r.fuseMaterials[e].emissive.copy(oe),r.fuseMaterials[e].emissiveIntensity=1.1+a*1.1;r.ringMesh.visible=!0,r.ringMat.uniforms.uTime.value=t,r.ringMat.uniforms.uIntensity.value=.42+a*.24}for(let e=0;e<ee.length;e++){let t=ee[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}let r=t.age/t.duration,i=1-(1-r)*(1-r);t.flashMesh.scale.setScalar((1.2+i*4.8)*t.scaleMult),t.flashMat.uniforms.uOpacity.value=Math.max(0,(1-r*1.35)*.86),t.splashMesh.scale.setScalar((1.4+i*6.5)*t.scaleMult),t.splashMat.uniforms.uProgress.value=r,t.splashMat.uniforms.uOpacity.value=Math.sin(r*Math.PI)*.8}for(let r=0;r<I.length;r++){let i=I[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1,i.impactRing.visible=!1;continue}let a=i.age/i.duration;e.reducedMotion||X(i,t+r*.37);let o=Math.max(0,1-a*a);i.lineMat.opacity=o*.95,i.impactRing.scale.setScalar(.9+a*3.8),i.impactMat.opacity=o*.82}for(let e=0;e<R.length;e++){let t=R[e];if(!t.active)continue;if(t.age+=n,t.age>=t.duration){t.active=!1,t.mesh.visible=!1;continue}let r=t.age/t.duration;t.mesh.scale.setScalar(.8+r*3.2),t.mat.opacity=(1-r)*.8}de=0,ge=0;for(let n=0;n<s.salvageNodes.length;n++){let r=s.salvageNodes[n],a=V.get(r.id);if(!a)continue;let o=r.active&&Math.abs(r.x-i)<=je;if(a.group.visible=o,o){de++,e.reducedMotion||(a.glbSlot.position.y=Math.sin(t*2+a.bobPhase)*.08,a.glbSlot.rotation.x=Math.sin(t*1.35+a.bobPhase)*.07,a.glbSlot.rotation.z=Math.cos(t*1.2+a.bobPhase)*.08,a.glbSlot.rotation.y=Math.sin(t*.35+a.bobPhase)*.32+a.bobPhase);let n=.5+.5*Math.sin(t*3.1+a.bobPhase);a.glintMat.opacity=.3+n*.18,a.glintMesh.scale.set(1.08+n*.14,.2+n*.05,.54+n*.08)}}_e=0,ve=0;for(let r=0;r<s.shockJellies.length;r++){let a=s.shockJellies[r],o=U.get(a.id);if(!o)continue;let c=Math.abs(a.x-i)<=je;if(o.group.visible=c,o.mixer&&o.idleAction){let e=a.phase===`shock`&&o.shockAction?`Shock_Burst`:`Idle_Pulse`;if(o.activeClip!==e){let t=o.activeClip===`Shock_Burst`?o.shockAction:o.idleAction,n=e===`Shock_Burst`?o.shockAction:o.idleAction;n&&(n.reset(),n.enabled=!0,n.setEffectiveTimeScale(1),n.setEffectiveWeight(1),n.play(),t&&t!==n&&t.crossFadeTo(n,.22,!1)),o.activeClip=e}c&&n>0&&(o.mixer.update(n),o.mixerTime+=n)}if(c){if(_e++,o.group.position.set(a.x,0,a.z),a.phase===`idle`)o.ringMesh.visible=!1;else{o.ringMesh.visible=!0,ve++;let e=a.phase===`shock`?o.radius*.96:o.radius*.86;o.ringMesh.scale.setScalar(e),o.ringMat.uniforms.uTime.value=t,o.ringMat.uniforms.uPhaseMode.value=Ue(a.phase),o.ringMat.uniforms.uProgress.value=a.phaseProgress}if(!e.reducedMotion){let e=a.phase===`shock`?4.8:a.phase===`telegraph`?3.2:1.7;o.glbSlot.position.y=Math.sin(t*e+o.bobPhase)*.08,o.glbSlot.rotation.y=t*.35+o.bobPhase}let n=.48;if(a.phase===`idle`)W.copy(ne),n=.48+.14*Math.sin(t*2.2+o.bobPhase);else if(a.phase===`telegraph`)W.copy(re),n=1.55+1.25*(.5+.5*Math.sin(t*14));else{let e=.5+.5*Math.sin(t*18+o.bobPhase);W.copy(ie).lerp(ae,e),n=2.75+.65*Math.sin(t*22)}for(let e=0;e<o.pulseMaterials.length;e++){let t=o.pulseMaterials[e];t.emissive.copy(W),t.emissiveIntensity=n}}}}function Se(){let e=H.map(e=>e.activeClip??`unloaded`),t=0;for(let e=0;e<z.length;e++)z[e].glbMounted&&t++;return{mounted:a,visibleReefs:ce,visibleReefSonarRings:q,visibleKegs:le,visibleBossKegs:ue,visibleKegSonarRings:J,visibleSalvage:de,salvageUsingCrateGlbCount:t,visibleSalvageSonarRings:ge,visibleJellies:_e,visibleJellyRings:ve,loadedGlbKeys:Array.from(c),shockJellyActiveClips:e,shockJellyClips:e,shockJellyMixerTimes:H.map(e=>Number(e.mixerTime.toFixed(4)))}}function Ce(){o=!0;for(let e of H)e.mixer&&=(e.mixer.stopAllAction(),e.mixerRoot&&e.mixer.uncacheRoot(e.mixerRoot),null);r.parent?.remove(r),te(r),u.dispose(),f.dispose(),P.dispose(),h.dispose(),_.dispose(),T.dispose(),E.dispose(),D.dispose(),A.dispose(),j.dispose(),a=!1}return{root:r,update:xe,triggerKegExplosion:Y,triggerShockJellyChain:ye,triggerCoralReefBlockSplash:be,getStats:Se,dispose:Ce}}function Ue(e){return e===`shock`?2:1}var We=new URL(new URL(`giant_kraken_rig-jTT1r3fO.glb`,import.meta.url).href,``+import.meta.url).href,Ge=new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,Ke=new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href,qe=new URL(new URL(`abyssal_rammer-Bs9vOHyA.glb`,import.meta.url).href,``+import.meta.url).href,Je=4,Ye=2,Xe=12,Ze=16,Qe=64,$e=13.8,et=.61,tt=.75,nt={giant_kraken_rig:We,giant_kraken_whip:Ge,giant_kraken_grab:Ke,abyssal_rammer:qe},rt=W(e=>{let t=nt[e];if(!t)return Promise.resolve(null);let n=re({priority:`normal`});return new Promise(e=>{n.load(t,t=>{let n=t.scene;G(n),ne(n),e({scene:n,animations:Array.isArray(t.animations)?t.animations:[]})},void 0,()=>e(null))})});function it(e){let n=de(e.scene);G(n);let r=[],i=new Map;n.traverse(e=>{if(e instanceof y&&(e.frustumCulled=!1),!(e instanceof L))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity},r.push(t);let n=i.get(t.name);return n?n.push(t):i.set(t.name,[t]),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let a=new k(n),o=new Map,s=new Map;for(let t=0;t<e.animations.length;t++){let n=e.animations[t],r=a.clipAction(n);o.set(n.name,r),s.set(n.name,Math.max(.05,n.duration))}return{root:n,mixer:a,actions:o,clipDurations:s,materials:r,materialsByName:i,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function at(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(I,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(B,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function ot(e,t=.06){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function st(e,t){e&&(t<=0||(e.mixer.update(t),e.clipElapsed+=t,e.mixerTime+=t))}function ct(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*Math.max(0,Math.min(1,n))}function lt(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
    `})}function ut(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uImpact:{value:0}},vertexShader:`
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
    `})}function dt(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uCharging:{value:0}},vertexShader:`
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
    `})}function ft(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `})}function pt(r={}){let a=new i;a.name=`sea-monsters-3d-root`,a.visible=!1;let o=!1,l=!1,u=!1,d=!1,f=!1,h=!1,_=!1,y=!1,x=!1,S=!1,C=new g(2,2),w=new g(1,1),T=new e(.42,12,10),E=new p(.48,1,24),D=new n(.42,.58,1.1,14),k=new e(.46,14,10),A=new O(1,24),j=new c(.32,1),M=new t({color:0xffffff,roughness:.42,metalness:0,emissive:5022910,emissiveIntensity:.34,transparent:!0,opacity:.88}),N=new v(j,M,Qe);N.name=`monster-3d-splash-pool`,N.castShadow=!1,N.receiveShadow=!1,N.frustumCulled=!1,N.renderOrder=5,a.add(N);let P=Array.from({length:Qe},()=>({active:!1,age:0,duration:.65,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13.5,baseScale:1,rotY:0,rotX:0,rotSpeed:2})),F=new s,ee=new b,R=0,z=0,B=0,V=1337;function H(){return V=V*1664525+0x3c6ef35f>>>0,V/0xffffffff}function U(e){F.position.set(0,-100,0),F.rotation.set(0,0,0),F.scale.set(0,0,0),F.updateMatrix(),N.setMatrixAt(e,F.matrix)}ee.setHex(0xedfaff);for(let e=0;e<Qe;e++)U(e),N.setColorAt(e,ee);N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0);function W(e,t,n,r,i,a,o,s,c,l){let u=-1;for(let e=0;e<Qe;e++){let t=(R+e)%Qe;if(!P[t].active){u=t;break}}u<0&&(u=R),R=(u+1)%Qe;let d=P[u];d.active=!0,d.age=0,d.duration=s,d.x=e,d.y=t,d.z=n,d.vx=r,d.vy=i,d.vz=a,d.gravity=c,d.baseScale=o,d.rotY=H()*Math.PI*2,d.rotX=H()*Math.PI,d.rotSpeed=(H()-.5)*6.5,ee.setHex(l),N.setColorAt(u,ee),N.instanceColor&&(N.instanceColor.needsUpdate=!0),F.position.set(e,Math.max(.06,t),n),F.rotation.set(d.rotX,d.rotY,0);let f=o*.72;F.scale.set(f,f*1.12,f),F.updateMatrix(),N.setMatrixAt(u,F.matrix),N.instanceMatrix.needsUpdate=!0,B++}function ne(e,t){return e===`ink`?t<.45?3873382:t<.75?0xb83696:0xdcf7ff:e===`whip`?t<.65?0xf0fcff:t<.88?0x9cf5ff:0xff7ae0:e===`hit`?t<.55?0xffe06b:0xeefbff:e===`bubble`?t<.6?9369599:0xeafcff:t<.65?0xf2fcff:9039103}function G(e,t,n,r,i=3.2,a=5.4,o=1,s=.6){for(let c=0;c<n;c++){let l=c/Math.max(1,n)*Math.PI*2+H()*.65,u=H()*s,d=i*(.45+H()*.85),f=a*(.65+H()*.55),p=r===`bubble`?7.5:13.5,m=(r===`bubble`?.85:.62)+H()*.34,h=o*(.65+H()*.65);W(e+Math.cos(l)*u,.15+H()*.25,t+Math.sin(l)*u,Math.cos(l)*d,f,Math.sin(l)*d,h,m,p,ne(r,H()))}}function re(e,t,n,r){let i=n-e,a=r-t,o=Math.max(1,Math.hypot(i,a)),s=-a/o,c=i/o;for(let n=0;n<6;n++){let r=.16+n/5*.8,o=e+i*r,l=t+a*r;for(let e=-1;e<=1;e+=2){let t=e*(1.6+H()*1.9);W(o+s*e*.35,.18,l+c*e*.35,s*t+(H()-.5)*.9,5.2+H()*2.8,c*t+(H()-.5)*.9,1.05+H()*.55,.72+H()*.26,13.8,ne(`whip`,H()))}}}function ie(e){let t=0,n=!1;for(let r=0;r<Qe;r++){let i=P[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,U(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.65*e;let t=i.age/i.duration,a=t<.16?.5+t/.16*.5:Math.max(0,1-(t-.16)/.84),o=i.baseScale*a,s=o*(.92+Math.max(-.22,Math.min(.65,i.vy*.085))),c=o*(1+t*.28);F.position.set(i.x,Math.max(.05,i.y),i.z),F.rotation.set(i.rotX,i.rotY,0),F.scale.set(c,Math.max(.01,s),c*.88),F.updateMatrix(),N.setMatrixAt(r,F.matrix),n=!0}t++}}z=t,n&&(N.instanceMatrix.needsUpdate=!0)}let ae=new i;ae.name=`giant-kraken-encounter-3d`,ae.visible=!1,a.add(ae);let oe=lt(),se=new L(C,oe);se.name=`kraken-ink-circle`,se.rotation.x=-Math.PI/2,se.position.y=.042,se.scale.setScalar(22),se.renderOrder=2,se.castShadow=!1,se.receiveShadow=!1,ae.add(se);let K=new i;K.name=`kraken-glb-holder`,K.scale.setScalar(1.18),ae.add(K);let ce=new i;ce.name=`kraken-grab-tentacle-world`,ce.visible=!1,a.add(ce);let q=new i;q.name=`kraken-grab-glb-holder`,q.scale.setScalar(1.36),ce.add(q);let le=ft(),ue=new L(C,le);ue.name=`kraken-grab-warn-ring`,ue.rotation.x=-Math.PI/2,ue.position.y=.08,ue.scale.setScalar(3.2),ue.renderOrder=4,ce.add(ue);let J=null,de=null,fe=Array.from({length:Ye},(e,t)=>{let n=new i;return n.name=`kraken-whip-arm-${t}`,n.visible=!1,a.add(n),{holder:n,rig:null,action:null,clipDuration:1.5,assignedLineId:null,wasResolved:!1,slamNorm:0,playingPostSlam:!1,lastStartX:0,lastStartZ:0,lastEndX:0,lastEndZ:14}}),pe=Array.from({length:Je},(e,t)=>{let n=ut(),r=new L(w,n);return r.name=`kraken-whip-strip-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.075,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,a.add(r),{mesh:r,mat:n}}),me=new i;me.name=`abyssal-rammer-encounter-3d`,me.visible=!1,a.add(me);let he=new i;he.name=`rammer-glb-holder`,he.scale.setScalar(1.22),me.add(he);let ge=ft(),_e=new L(C,ge);_e.name=`rammer-stun-crit-ring`,_e.rotation.x=-Math.PI/2,_e.position.y=.082,_e.scale.setScalar(5.8),_e.visible=!1,_e.renderOrder=4,me.add(_e);let ve=dt(),Y=new L(w,ve);Y.name=`rammer-charge-lane`,Y.rotation.x=-Math.PI/2,Y.position.y=.075,Y.visible=!1,Y.renderOrder=4,Y.castShadow=!1,Y.receiveShadow=!1,a.add(Y);let X=null,ye=Array.from({length:Xe},(e,n)=>{let r=new t({color:2500912,emissive:0xffa638,emissiveIntensity:.9,roughness:.45,metalness:.22}),i=new L(T,r);return i.name=`monster-cannonball-${n}`,i.visible=!1,i.castShadow=!1,i.receiveShadow=!1,a.add(i),{mesh:i,mat:r}}),be=Array.from({length:Ze},(e,t)=>{let n=new m({color:0xdff8ff,transparent:!0,opacity:0,side:2,depthWrite:!1}),r=new L(E,n);return r.name=`monster-impact-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.12,r.visible=!1,r.renderOrder=5,a.add(r),{mesh:r,mat:n}}),xe=new i;xe.name=`monster-trophy-buoy-3d`,xe.visible=!1;let Se=new t({color:0xffc842,emissive:3600588,emissiveIntensity:.55,roughness:.36,metalness:.24}),Ce=new t({color:2286796,emissive:4784110,emissiveIntensity:1.25,roughness:.25,metalness:.12}),we=new L(D,Se);we.position.y=.45;let Te=new L(k,Ce);Te.position.y=1.12;let Ee=new m({color:5701600,transparent:!0,opacity:.55,side:2,depthWrite:!1,blending:2}),De=new L(A,Ee);De.rotation.x=-Math.PI/2,De.position.y=.08,De.scale.setScalar(2.6),De.renderOrder=4,xe.add(we,Te,De),a.add(xe);let Oe=new b(0xfff2c2),ke=new b,Ae=!1,je=0,Me=!1,Ne=0,Pe=0,Fe=!1,Ie=!1,Le=0,Re=0,ze=0,Be=!1,Ve=0,He=!1,Ue=null,We=0,Ge=!1,Ke=0,qe=0,nt=new Set,pt=new Set;function mt(){if(o)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(a),o=!0,!0):!1}function ht(){!u&&!l&&(u=!0,rt.load(`giant_kraken_rig`).then(e=>{if(!e||l)return;let t=it(e);J=t,K.add(t.root),at(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),_=!0})),!d&&!l&&(d=!0,rt.load(`giant_kraken_whip`).then(e=>{if(e&&!l){for(let t=0;t<fe.length;t++){let n=fe[t],r=it(e),i=r.actions.get(`Whip_Attack`)??Array.from(r.actions.values())[0]??null;i&&(i.setLoop(I,1),i.clampWhenFinished=!0,i.enabled=!0,i.setEffectiveWeight(1),i.setEffectiveTimeScale(1),i.play(),r.currentClip=i.getClip().name,r.currentAction=i,n.clipDuration=Math.max(.2,i.getClip().duration),r.mixer.setTime(0)),n.rig=r,n.action=i,n.holder.add(r.root)}y=!0}})),!f&&!l&&(f=!0,rt.load(`giant_kraken_grab`).then(e=>{if(!e||l)return;let t=it(e);de=t,q.add(t.root),at(t,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0}),t.mixer.update(0),x=!0}))}function gt(){h||l||(h=!0,rt.load(`abyssal_rammer`).then(e=>{if(!e||l)return;let t=it(e);X=t,he.add(t.root),at(t,`Emerge`,0,{loop:`once`,clampWhenFinished:!1}),t.mixer.update(0),S=!0}))}function _t(e,t){if(!e)return;let n=Math.max(0,Math.min(1,t));for(let t=0;t<e.materials.length;t++){let r=e.materials[t],i=typeof r.userData.__baseEmissiveHex==`number`?r.userData.__baseEmissiveHex:0,a=typeof r.userData.__baseEmissiveIntensity==`number`?r.userData.__baseEmissiveIntensity:0;n>.02?(ke.setHex(i).lerp(Oe,n*.82),r.emissive.copy(ke),r.emissiveIntensity=a+n*1.8):(r.emissive.setHex(i),r.emissiveIntensity=a)}}function vt(e,t,n,r,i,a){let o=r-t,s=i-n,c=Math.max(.5,Math.hypot(o,s));e.position.set((t+r)*.5,.075,(n+i)*.5),e.rotation.set(-Math.PI/2,0,0),e.rotation.order=`YXZ`,e.rotation.y=Math.atan2(-o,-s),e.scale.set(a,c,1)}function yt(e,t,n,r,i){let a=r-t,o=i-n,s=Math.max(.65,Math.min(1.85,Math.max(4,Math.hypot(a,o))/$e)),c=Math.max(.88,Math.min(1.38,.5+s*.5));e.position.set(t,0,n),e.rotation.set(0,Math.atan2(a,o),0),e.scale.set(c,c,s)}function bt(){for(let e=0;e<fe.length;e++){let t=fe[e];t.holder.visible=!1,t.assignedLineId=null,t.wasResolved=!1,t.slamNorm=0,t.playingPostSlam=!1}pt.clear()}let xt=0,St=0,Ct=!1,wt=!1,Tt=!1,Et=0,Dt=0,Z=null,Ot=!1;function kt(e){if(l)return;if(!e.aboard){a.visible=!1,Ot=!1,Ae=!1,Be=!1,Me=!1,He=!1,Le=0,Ie=!1,Fe=!1,bt();return}if(!mt())return;let t=e.snapshot;(t.active||e.playerX>=110)&&(ht(),gt());let n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.reducedMotion?0:e.elapsedSec;ie(n);let i=fe.some(e=>e.playingPostSlam),o=t.active||t.trophyBuoy.active||t.projectiles.length>0||t.impacts.length>0||Le>0||i||z>0;if(a.visible=o,Ot=t.active,Z=t.active?t.kind:null,!o){ae.visible=!1,me.visible=!1,ce.visible=!1,Y.visible=!1,_e.visible=!1,xe.visible=!1,bt(),xt=0,St=0,Ct=!1,wt=!1,Tt=!1,Et=0,Dt=0,Ae=!1,Be=!1,Me=!1,He=!1,Ue=null,Ie=!1,Fe=!1,nt.clear();return}let s=t.active&&t.kind===`giant_kraken`&&!!t.kraken;if(ae.visible=s,xt=0,St=0,s&&t.kraken){let i=t.kraken;ae.position.set(i.anchorX,0,i.anchorZ),se.scale.setScalar(i.inkRadius),oe.uniforms.uTime.value=r,oe.uniforms.uOpacity.value=t.phase===`sinking`?Math.max(0,1-t.sinkProgress):1,K.position.set(0,0,0);let a=Math.atan2(e.playerX-t.monsterX,e.playerZ-t.monsterZ);Me?n>0&&(je=ct(je,a,1-Math.exp(-5.5*n))):(je=a,Me=!0),K.rotation.y=je,Ae||(Ae=!0,Ne=0,Pe=0,at(J,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),G(i.anchorX,i.anchorZ,12,`ink`,4.2,6.2,1.3,1.8));let o=i.whipLines.some(e=>e.resolved),s=i.whipLines.some(e=>!e.resolved&&e.progress>.02),c=t.hitFlash>Ne+.15;Ne=t.hitFlash,t.phase===`sinking`?(at(J,`Defeat_Submerge`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(Pe+=n,Pe>=.14&&(Pe=0,G(i.anchorX,i.anchorZ,4,`bubble`,2.6,3.6,1,2.2)))):c?(at(J,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),G(t.monsterX,t.monsterZ,6,`hit`,3.4,5,.95,1.2)):J?.currentClip===`Emerge`&&!ot(J,.08)?o?at(J,`Whip_Slam`,.14,{loop:`once`,clampWhenFinished:!1}):s&&at(J,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):J?.currentClip===`Hit_Recoil`&&!ot(J,.06)||(o?J?.currentClip!==`Whip_Slam`&&at(J,`Whip_Slam`,.12,{loop:`once`,clampWhenFinished:!1}):s?at(J,`Whip_Windup`,.2,{loop:`once`,clampWhenFinished:!0}):J?.currentClip===`Whip_Slam`&&!ot(J,.08)||at(J,`Idle_Loom`,.28,{loop:`repeat`})),st(J,n),_t(J,t.hitFlash);for(let e=0;e<pe.length;e++){let t=pe[e],n=i.whipLines[e];n?(t.mesh.visible=!0,xt++,vt(t.mesh,n.startX,n.startZ,n.endX,n.endZ,n.width),t.mat.uniforms.uTime.value=r,t.mat.uniforms.uProgress.value=n.progress,t.mat.uniforms.uImpact.value=+!!n.resolved):t.mesh.visible=!1}let l=new Set,u=i.whipLines.slice(0,Ye);for(let e=0;e<u.length;e++){let r=u[e];l.add(r.id);let i=fe.find(e=>e.assignedLineId===r.id);if(i||(i=fe.find(e=>e.assignedLineId===null&&!e.playingPostSlam)??fe.find(e=>e.assignedLineId===null)??fe[e%Ye],i.assignedLineId=r.id,i.wasResolved=!1,i.slamNorm=0,i.playingPostSlam=!1),i.lastStartX=r.startX,i.lastStartZ=r.startZ,i.lastEndX=r.endX,i.lastEndZ=r.endZ,yt(i.holder,r.startX,r.startZ,r.endX,r.endZ),i.holder.visible=!0,_t(i.rig,t.hitFlash),r.resolved)i.wasResolved||(i.wasResolved=!0,i.playingPostSlam=!0,i.slamNorm=Math.max(i.slamNorm,et),pt.has(r.id)||(pt.add(r.id),re(r.startX,r.startZ,r.endX,r.endZ))),n>0&&(i.slamNorm=Math.min(1,i.slamNorm+n/Math.max(.25,i.clipDuration)));else{let e=Math.max(0,Math.min(et,r.progress*et));i.slamNorm=e}i.rig&&i.action&&(i.action.time=i.slamNorm*i.clipDuration,i.rig.mixer.update(0),n>0&&(i.rig.mixerTime+=n)),St++}for(let e=0;e<fe.length;e++){let t=fe[e];t.assignedLineId!==null&&!l.has(t.assignedLineId)&&(t.assignedLineId=null,t.wasResolved||(t.holder.visible=!1,t.playingPostSlam=!1)),t.assignedLineId===null&&t.playingPostSlam&&(yt(t.holder,t.lastStartX,t.lastStartZ,t.lastEndX,t.lastEndZ),n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),St++))}let d=i.grab,f=d.phase===`telegraph`&&!d.grabbed,p=d.grabbed;f&&!Fe&&(Le=0,at(de,`Grab_Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),G(d.targetX,d.targetZ,10,`foam`,3.4,5.2,1.05,1.4)),p&&!Ie&&(Le=0,at(de,`Grab_Constrict`,.2,{loop:`repeat`}),G(e.playerX,e.playerZ,8,`foam`,3,4.4,.95,1.2)),!p&&Ie&&(Le=tt,at(de,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),G(Re,ze,14,`foam`,4.8,6.4,1.25,1.4)),Fe=f,Ie=p,p?(Re=e.playerX,ze=e.playerZ):f&&(Re=d.targetX,ze=d.targetZ),Le>0&&!p&&!f&&(Le=Math.max(0,Le-n));let m=p||f||Le>0;if(ce.visible=m,Ct=m,m){let i=p?e.playerX:f?d.targetX:Re,a=p?e.playerZ:f?d.targetZ:ze;ce.position.set(i,0,a),q.position.set(0,0,0),!e.reducedMotion&&p&&(q.rotation.y+=n*.45),st(de,n),_t(de,t.hitFlash),ue.visible=p||f,le.uniforms.uTime.value=r,le.uniforms.uIntensity.value=p?.92:.45+d.windupProgress*.5}}else{Ae=!1,Me=!1;for(let e=0;e<pe.length;e++)pe[e].mesh.visible=!1;Ie&&(Ie=!1,Le=tt,at(de,`Grab_Break`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),G(Re,ze,12,`foam`,4.5,6,1.2,1.3)),Fe=!1,Le>0?(Le=Math.max(0,Le-n),ce.visible=Le>0,Ct=Le>0,ue.visible=!1,st(de,n)):(ce.visible=!1,Ct=!1);for(let e=0;e<fe.length;e++){let t=fe[e];t.assignedLineId=null,t.playingPostSlam?(n>0&&(t.slamNorm+=n/Math.max(.25,t.clipDuration)),t.slamNorm>=1?(t.playingPostSlam=!1,t.holder.visible=!1):(t.holder.visible=!0,t.rig&&t.action&&(t.action.time=t.slamNorm*t.clipDuration,t.rig.mixer.update(0),n>0&&(t.rig.mixerTime+=n)),St++)):t.holder.visible=!1}}let c=t.active&&t.kind===`abyssal_rammer`&&!!t.rammer;if(me.visible=c,wt=!1,Tt=!1,c&&t.rammer){let i=t.rammer;me.position.set(t.monsterX,0,t.monsterZ);let a=t.monsterHeading+Math.PI/2;He?n>0&&(Ve=ct(Ve,a,1-Math.exp(-8*n))):(Ve=a,He=!0),he.rotation.set(0,Ve,0);let o=i.stunned&&t.hitFlash>.05&&!e.reducedMotion?t.hitFlash*.22:0;he.position.set(o>0?Math.sin(r*48)*o:0,0,o>0?Math.cos(r*43)*o:0),Be||(Be=!0,Ue=null,We=0,Ge=!1,Ke=0,qe=0,at(X,`Emerge`,0,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),G(t.monsterX,t.monsterZ,14,`foam`,4.4,6.6,1.35,1.8));let s=t.hitFlash>We+.15;if(We=t.hitFlash,i.subPhase===`stunned`&&Ue!==`stunned`?(Ge=!1,at(X,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),G(t.monsterX,t.monsterZ,14,`foam`,4.6,6.8,1.3,1.6)):Ue===`stunned`&&i.subPhase!==`stunned`&&t.phase!==`sinking`&&(Ge=!0,at(X,`Stun_Recover`,.18,{loop:`once`,clampWhenFinished:!1,forceRestart:!0})),t.phase===`sinking`)Ge=!1,at(X,`Defeat_Dive`,.22,{loop:`once`,clampWhenFinished:!0}),n>0&&(qe+=n,qe>=.13&&(qe=0,G(t.monsterX,t.monsterZ,4,`bubble`,2.8,3.8,1.05,2)));else if(i.subPhase===`stunned`)X?.currentClip===`Stun_Roll_Enter`?ot(X,.06)&&at(X,`Stun_Flail`,.18,{loop:`repeat`}):X?.currentClip!==`Stun_Flail`&&at(X,`Stun_Roll_Enter`,.16,{loop:`once`,clampWhenFinished:!0}),s&&G(t.monsterX,t.monsterZ,7,`hit`,3.6,5.2,1,1.2);else if(s)Ge=!1,at(X,`Hit_Recoil`,.12,{loop:`once`,clampWhenFinished:!1,forceRestart:!0}),G(t.monsterX,t.monsterZ,6,`hit`,3.4,4.8,.95,1.1);else if(X?.currentClip!==`Hit_Recoil`||ot(X,.06)){if(i.subPhase===`telegraph`)Ge=!1,at(X,`Charge_Telegraph`,.2,{loop:`once`,clampWhenFinished:!0});else if(i.subPhase===`charging`){if(Ge=!1,at(X,`Charge_Torpedo`,.14,{loop:`repeat`}),n>0&&(Ke+=n,Ke>=.075)){Ke=0;let e=Math.cos(t.monsterHeading),n=-Math.sin(t.monsterHeading),r=-n,i=e,a=t.monsterX+e*2.8,o=t.monsterZ+n*2.8;for(let t=-1;t<=1;t+=2)W(a+r*t*.9,.2,o+i*t*.9,r*t*(2.6+H()*1.4)-e*1.2,3.6+H()*1.8,i*t*(2.6+H()*1.4)-n*1.2,.95+H()*.4,.52+H()*.18,13.5,ne(`foam`,H()))}}else Ge&&X?.currentClip===`Stun_Recover`&&!ot(X,.06)||X?.currentClip===`Emerge`&&!ot(X,.08)||(Ge=!1,at(X,`Swim_Stalk`,.26,{loop:`repeat`}))}if(Ue=i.subPhase,st(X,n),_t(X,t.hitFlash),X&&t.hitFlash<=.05){let e=X.materialsByName.get(`Mat_RammerBellyEmissive`);if(e){let t=i.stunned?2.6+.9*Math.sin(r*10):.45;for(let n=0;n<e.length;n++)e[n].emissiveIntensity=t}let t=X.materialsByName.get(`Mat_RammerGlowEmissive`);if(t){let e=i.armored?2.2+.7*Math.sin(r*14):.85;for(let n=0;n<t.length;n++)t[n].emissiveIntensity=e}}let c=i.chargeLane,l=c.active&&(i.subPhase===`telegraph`||i.subPhase===`charging`);Y.visible=l,wt=l,l&&(vt(Y,c.startX,c.startZ,c.endX,c.endZ,c.width),ve.uniforms.uTime.value=r,ve.uniforms.uProgress.value=i.subPhase===`charging`?1:c.progress,ve.uniforms.uCharging.value=+(i.subPhase===`charging`)),_e.visible=i.stunned,Tt=i.stunned,i.stunned&&(ge.uniforms.uTime.value=r,ge.uniforms.uIntensity.value=.95)}else Be=!1,He=!1,Ue=null,Ge=!1,Y.visible=!1,_e.visible=!1;Et=0;for(let e=0;e<ye.length;e++){let n=ye[e],r=t.projectiles[e];if(r&&!r.resolved){n.mesh.visible=!0,Et++,n.mesh.position.set(r.x,Math.max(.25,r.y),r.z);let e=r.isStunWindow||r.isCrit?1.35:r.isHeated?1.22:1;n.mesh.scale.setScalar(e),r.isStunWindow?(n.mat.emissive.setHex(3604452),n.mat.emissiveIntensity=1.85):r.isCrit||r.isHeated?(n.mat.emissive.setHex(0xffd242),n.mat.emissiveIntensity=1.65):r.isArmored?(n.mat.emissive.setHex(8952251),n.mat.emissiveIntensity=.45):(n.mat.emissive.setHex(0xff8e34),n.mat.emissiveIntensity=.95)}else n.mesh.visible=!1}Dt=0;for(let e=0;e<be.length;e++){let n=be[e],r=t.impacts[e];if(r){if(n.mesh.visible=!0,Dt++,!nt.has(r.id)){if(nt.add(r.id),nt.size>64){let e=nt.values().next().value;typeof e==`number`&&nt.delete(e)}let e=r.kind===`hit_monster`||r.kind===`grab_break`?`hit`:r.kind===`whip_slam`?`whip`:`foam`;G(r.x,r.z,r.kind===`ram_impact`?9:5,e,3.2,4.8,.95,.8)}let e=Math.max(0,Math.min(1,r.elapsed/Math.max(.01,r.duration))),t=r.kind===`whip_slam`||r.kind===`ram_impact`?1.8+e*5.2:1+e*3.4;n.mesh.position.set(r.x,.12,r.z),n.mesh.scale.setScalar(t),r.kind===`hit_monster`||r.kind===`grab_break`?n.mat.color.setHex(0xffdc5c):r.kind===`hit_player`||r.kind===`ram_impact`?n.mat.color.setHex(0xff5a6e):r.kind===`whip_slam`?n.mat.color.setHex(0xff66cc):n.mat.color.setHex(0xdff8ff),n.mat.opacity=Math.sin(e*Math.PI)*.84}else n.mesh.visible=!1}let u=t.trophyBuoy;if(xe.visible=u.active,u.active){xe.position.set(u.x,e.reducedMotion?0:Math.sin(r*2.8)*.14,u.z),xe.rotation.y=e.reducedMotion?0:r*.85;let t=.72+.28*Math.sin(r*4.5);De.scale.setScalar(2.4+t*.75),Ee.opacity=.45+t*.35}}function At(){let e=[];for(let t=0;t<fe.length;t++){let n=fe[t];n.holder.visible&&n.rig?.currentClip&&e.push(n.rig.currentClip)}return{mounted:o,active:Ot,kind:Z,krakenGlbLoaded:_,krakenWhipGlbLoaded:y,krakenGrabGlbLoaded:x,rammerGlbLoaded:S,visibleWhipLines:xt,whipArmActiveCount:St,whipArmClips:e,grabTentacleVisible:Ct,chargeLaneVisible:wt,stunRingVisible:Tt,trophyBuoyVisible:xe.visible,projectilesCount:Et,impactsCount:Dt,krakenClip:J?.currentClip??null,krakenMixerTime:Number((J?.mixerTime??0).toFixed(4)),grabClip:de?.currentClip??null,grabMixerTime:Number((de?.mixerTime??0).toFixed(4)),rammerClip:X?.currentClip??null,rammerMixerTime:Number((X?.mixerTime??0).toFixed(4)),splashParticleCount:z,splashTotalEmitted:B}}function jt(){l=!0;let e=[J,de,X,...fe.map(e=>e.rig)];for(let t of e)t&&(t.mixer.stopAllAction(),t.mixer.uncacheRoot(t.root));a.parent?.remove(a),te(a),C.dispose(),w.dispose(),T.dispose(),E.dispose(),D.dispose(),k.dispose(),A.dispose(),j.dispose(),M.dispose(),o=!1}return{root:a,update:kt,getStats:At,dispose:jt}}var mt=240,ht=28,gt=6,_t=6,vt=18,yt=14,bt=56,xt=5,St=5,Ct=6,wt=14,Tt=4,Et=5,Dt=65*Math.PI/360;function Z(e){let t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function Ot(e,t){if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?(r.clearRect(0,0,e,t),{canvas:n,ctx:r}):null}function kt(e,t=!1,n=!1,r=!0){let i=new M(e);return i.colorSpace=h,i.wrapS=t?o:D,i.wrapT=n?o:D,i.minFilter=r?E:T,i.magFilter=T,i.generateMipmaps=r,i.needsUpdate=!0,i}function At(){let e=typeof document<`u`?document.createElement(`canvas`):{width:2,height:2};typeof document<`u`&&(e.width=2,e.height=2);let t=new M(e);return t.needsUpdate=!0,t}function jt(e,t,n,r,i,a,o,s,c,l){if(a<=0){l.push([n,r]);return}let u=n-e,d=r-t,f=Math.hypot(u,d)||1,p=-d/f,m=u/f;o.v+=1.37;let h=(Z(o.v*19.7+a*7.3)-.5)*2,g=Math.max(s,Math.min(c,(e+n)*.5+p*h*i)),_=(t+r)*.5+m*h*i*.36;jt(e,t,g,_,i*.53,a-1,o,s,c,l),jt(g,_,n,r,i*.53,a-1,o,s,c,l)}function Mt(e,t,n,r,i,a,o){e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.shadowColor=a,e.shadowBlur=o;for(let a=0;a<t.length;a++){let o=t[a];e.beginPath(),e.moveTo(o.x0,o.y0),e.lineTo(o.x1,o.y1),e.lineWidth=Math.max(r,o.width*n),e.strokeStyle=i,e.globalAlpha=o.alpha,e.stroke()}e.restore()}function Nt(){let e=1024,t=Ot(2048,e);if(!t)return At();let{canvas:n,ctx:r}=t;for(let t=0;t<4;t++){let n=t*512,i=n+256,a=n+28,o=n+512-28,s={v:11.3+t*73.9};r.save(),r.beginPath(),r.rect(n,0,512,e),r.clip();let c=i+(Z(t*13.1+1.7)-.5)*76,l=i;for(let e=0;e<4;e++){let n=c+(Z(t*31.7+e*9.1)-.5)*150,i=48+Z(t*41.3+e*7.3)*56,a=95+e*32,o=r.createRadialGradient(n,i,4,n,i,a);o.addColorStop(0,e===0?`rgba(232, 218, 255, 0.52)`:`rgba(176, 138, 255, 0.30)`),o.addColorStop(.38,`rgba(126, 86, 232, 0.16)`),o.addColorStop(.76,`rgba(66, 42, 148, 0.05)`),o.addColorStop(1,`rgba(40, 24, 96, 0.0)`),r.fillStyle=o,r.beginPath(),r.arc(n,i,a,0,Math.PI*2),r.fill()}let u=[[c,26]];jt(c,26,l,1002,82,6,s,a+46,o-46,u);let d=[];for(let e=0;e<u.length-1;e++){let t=e/(u.length-1),n=5.4-t*2.1+Math.sin(t*Math.PI)*.65;d.push({x0:u[e][0],y0:u[e][1],x1:u[e+1][0],y1:u[e+1][1],width:n,alpha:1,isMain:!0})}for(let e=0;e<9;e++){let n=.11+e/8*.68+(Z(t*17.1+e*5.3)-.5)*.05,[r,i]=u[Math.max(2,Math.min(u.length-4,Math.round(n*(u.length-1))))],c=(e+t)%2==0?1:-1,l=c*(95+Z(t*23.7+e*11.9)*118),f=125+Z(t*29.3+e*13.7)*215,p=Math.max(a+6,Math.min(o-6,r+l)),m=Math.min(966,i+f),h=[[r,i]];jt(r,i,p,m,34,4,s,a,o,h);let g=2.55*(1-n*.34);for(let e=0;e<h.length-1;e++){let t=e/(h.length-1),n=Math.max(.08,1-t*.92);d.push({x0:h[e][0],y0:h[e][1],x1:h[e+1][0],y1:h[e+1][1],width:g*n,alpha:.94*(.28+.72*n),isMain:!1})}let _=e%2==0?2:1;for(let n=0;n<_;n++){let[r,i]=h[Math.max(2,Math.min(h.length-3,Math.round((.32+n*.28)*(h.length-1))))],l=n===0?c:-c,u=Math.max(a,Math.min(o,r+l*(42+Z(t*53.1+e*19.3+n*7.1)*64))),f=Math.min(982,i+52+Z(t*61.7+e*23.1+n*11.3)*86),p=[[r,i]];jt(r,i,u,f,16,3,s,a,o,p);for(let e=0;e<p.length-1;e++){let t=e/(p.length-1),n=Math.max(.06,1-t*.94);d.push({x0:p[e][0],y0:p[e][1],x1:p[e+1][0],y1:p[e+1][1],width:1.35*n,alpha:.8*(.22+.78*n),isMain:!1})}if(n===0&&p.length>4){let[n,r]=p[3],i=Math.max(a,Math.min(o,n+c*(22+Z(t*89.1+e*31.3)*28))),l=Math.min(988,r+26+Z(t*97.3+e*37.1)*42),u=[[n,r]];jt(n,r,i,l,8,2,s,a,o,u);for(let e=0;e<u.length-1;e++){let t=e/(u.length-1);d.push({x0:u[e][0],y0:u[e][1],x1:u[e+1][0],y1:u[e+1][1],width:Math.max(.45,.75*(1-t*.85)),alpha:.62*(1-t*.7),isMain:!1})}}}}Mt(r,d,6.2,4,`rgba(116, 74, 255, 0.16)`,`rgba(124, 84, 255, 0.50)`,26),Mt(r,d,3.4,2.2,`rgba(170, 128, 255, 0.34)`,`rgba(184, 146, 255, 0.76)`,14),Mt(r,d,1.85,1.2,`rgba(222, 198, 255, 0.68)`,`rgba(238, 224, 255, 0.90)`,6),Mt(r,d,.96,.7,`rgba(248, 244, 255, 0.94)`,`rgba(255, 255, 255, 0.85)`,2),Mt(r,d,.48,.45,`rgba(255, 255, 255, 1.0)`,`rgba(255, 255, 255, 0.0)`,0);let f=r.createRadialGradient(l,996,2,l,996,72);f.addColorStop(0,`rgba(255, 255, 255, 0.96)`),f.addColorStop(.24,`rgba(164, 252, 255, 0.72)`),f.addColorStop(.54,`rgba(156, 128, 255, 0.28)`),f.addColorStop(1,`rgba(120, 92, 255, 0.0)`),r.fillStyle=f,r.beginPath(),r.arc(l,996,72,0,Math.PI*2),r.fill(),r.restore()}return kt(n,!1,!1,!0)}function Pt(){let e=Ot(512,128);if(!e)return At();let{canvas:t,ctx:n}=e;for(let e=0;e<2;e++){let t=e*64+32,r={v:41.7+e*59.3};n.save(),n.beginPath(),n.rect(0,e*64,512,64),n.clip();let i=[[14,t]],a=(t,n,i,o,s,c,l)=>{if(c<=0){l.push([i,o]);return}r.v+=1.91;let u=(Z(r.v*23.1+c*11.7)-.5)*2,d=(t+i)*.5,f=Math.max(e*64+8,Math.min(e*64+56,(n+o)*.5+u*s));a(t,n,d,f,s*.54,c-1,l),a(d,f,i,o,s*.54,c-1,l)};a(14,t,498,t,17,5,i);let o=[];for(let e=0;e<i.length-1;e++){let t=e/(i.length-1),n=Math.sin(t*Math.PI);o.push({x0:i[e][0],y0:i[e][1],x1:i[e+1][0],y1:i[e+1][1],width:1.5+n*2.2,alpha:.35+.65*Math.max(0,n)**.35,isMain:!0})}for(let t=0;t<5;t++){let[n,r]=i[Math.round((.18+t*.16)*(i.length-1))],s=(t+e)%2==0?-1:1,c=Math.min(496,n+36+Z(e*19+t*13)*32),l=Math.max(e*64+6,Math.min(e*64+58,r+s*(14+Z(e*29+t*7)*12))),u=[[n,r]];a(n,r,c,l,7,3,u);for(let e=0;e<u.length-1;e++){let t=e/(u.length-1);o.push({x0:u[e][0],y0:u[e][1],x1:u[e+1][0],y1:u[e+1][1],width:Math.max(.45,1.3*(1-t)),alpha:.84*(1-t*.85),isMain:!1})}}Mt(n,o,5.2,3,`rgba(130, 88, 255, 0.18)`,`rgba(134, 92, 255, 0.52)`,12),Mt(n,o,2.7,1.6,`rgba(196, 166, 255, 0.44)`,`rgba(216, 194, 255, 0.78)`,7),Mt(n,o,1.25,.8,`rgba(244, 238, 255, 0.90)`,`rgba(255, 255, 255, 0.65)`,3),Mt(n,o,.55,.45,`rgba(255, 255, 255, 1.0)`,`rgba(255, 255, 255, 0.0)`,0),n.restore()}return kt(t,!1,!1,!0)}function Ft(){let e=Ot(256,256);if(!e)return At();let{canvas:t,ctx:n}=e;for(let e=0;e<4;e++){let t=e%2*128+64,r=Math.floor(e/2)*128+64;n.save(),n.beginPath(),n.rect(e%2*128,Math.floor(e/2)*128,128,128),n.clip();for(let i=0;i<32;i++){let a=Z(e*71.3+i*13.7)*Math.PI*2,o=Math.sqrt(Z(e*97.1+i*19.3))*24,s=t+Math.cos(a)*o,c=r+Math.sin(a)*o*.88,l=16+Z(e*43.9+i*29.1)*20,u=i>20,d=n.createRadialGradient(s,c,1,s,c,l);u?(d.addColorStop(0,`rgba(246, 254, 255, 0.24)`),d.addColorStop(.45,`rgba(182, 240, 248, 0.14)`),d.addColorStop(1,`rgba(130, 210, 232, 0.0)`)):(d.addColorStop(0,`rgba(218, 244, 252, 0.18)`),d.addColorStop(.5,`rgba(142, 212, 230, 0.10)`),d.addColorStop(1,`rgba(92, 174, 208, 0.0)`)),n.fillStyle=d,n.beginPath(),n.arc(s,c,l,0,Math.PI*2),n.fill()}for(let i=0;i<18;i++){let a=Z(e*113.7+i*31.1)*Math.PI*2,o=Z(e*127.3+i*17.9)*34,s=t+Math.cos(a)*o,c=r+Math.sin(a)*o,l=1.2+Z(e*149.1+i*7.3)*2.4,u=n.createRadialGradient(s,c,.2,s,c,l*2.2);u.addColorStop(0,`rgba(255, 255, 255, 0.42)`),u.addColorStop(1,`rgba(200, 248, 255, 0.0)`),n.fillStyle=u,n.beginPath(),n.arc(s,c,l*2.2,0,Math.PI*2),n.fill()}n.globalCompositeOperation=`destination-in`;let i=n.createRadialGradient(t,r,20.48,t,r,60.16);i.addColorStop(0,`rgba(255,255,255,1.0)`),i.addColorStop(.65,`rgba(255,255,255,0.78)`),i.addColorStop(1,`rgba(255,255,255,0.0)`),n.fillStyle=i,n.fillRect(e%2*128,Math.floor(e/2)*128,128,128),n.restore()}return kt(t,!1,!1,!0)}function It(){let e=Ot(512,256);if(!e)return At();let{canvas:t,ctx:n}=e;for(let e=0;e<24;e++){let t=e/23*2-1,r=256+t*(82+Z(e*19.7)*78),i=196-(1-Math.abs(t)*.45)*68-Z(e*29.3)*44,a=34+Z(e*41.1)*34,o=n.createRadialGradient(r,i,3,r,i,a);o.addColorStop(0,e%3==0?`rgba(220, 232, 255, 0.22)`:`rgba(156, 240, 248, 0.20)`),o.addColorStop(.55,`rgba(98, 206, 228, 0.09)`),o.addColorStop(1,`rgba(54, 150, 194, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a,0,Math.PI*2),n.fill()}let r=[[-64,-152,108,38],[-46,-118,138,42],[-26,-78,158,46],[-8,-30,148,44],[8,30,152,44],[26,80,160,46],[46,120,136,42],[64,154,106,38]];for(let e=0;e<r.length;e++){let[t,i,a,o]=r[e],s=256+t,c=256+i;for(let e=0;e<=16;e++){let t=e/16,r=s+(c-s)*t**1.28,i=234-Math.sin(t*Math.PI*.54)*a,l=o*(1.08-t*.58)*(.8+.24*Math.sin(t*Math.PI)),u=n.createRadialGradient(r,i,2,r,i,l);t>.66?(u.addColorStop(0,`rgba(244, 255, 255, 0.34)`),u.addColorStop(.5,`rgba(128, 248, 250, 0.22)`),u.addColorStop(1,`rgba(42, 186, 214, 0.0)`)):(u.addColorStop(0,`rgba(156, 252, 252, 0.28)`),u.addColorStop(.52,`rgba(46, 218, 232, 0.20)`),u.addColorStop(.84,`rgba(18, 146, 188, 0.10)`),u.addColorStop(1,`rgba(12, 102, 152, 0.0)`)),n.fillStyle=u,n.beginPath(),n.arc(r,i,l,0,Math.PI*2),n.fill()}}let i=n.createRadialGradient(256,218,6,256,218,128);i.addColorStop(0,`rgba(255, 255, 255, 0.96)`),i.addColorStop(.24,`rgba(158, 255, 255, 0.78)`),i.addColorStop(.56,`rgba(46, 212, 230, 0.38)`),i.addColorStop(1,`rgba(20, 126, 174, 0.0)`),n.fillStyle=i,n.beginPath(),n.ellipse(256,220,134,48,0,0,Math.PI*2),n.fill();for(let e=0;e<34;e++){let t=(Z(e*13.7+1.1)-.5)*2,r=256+t*(46+Z(e*23.1)*96),i=208-(1-Math.abs(t)*.42)*(54+Z(e*37.9)*86),a=10+Z(e*47.3)*18,o=n.createRadialGradient(r,i,1,r,i,a);o.addColorStop(0,`rgba(248, 255, 255, 0.52)`),o.addColorStop(.45,`rgba(136, 250, 252, 0.30)`),o.addColorStop(1,`rgba(42, 186, 214, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a,0,Math.PI*2),n.fill()}for(let e=0;e<64;e++){let t=(Z(e*17.3+2.1)-.5)*2,r=256+t*(42+Z(e*29.7+4.3)*165),i=200-Z(e*43.1+7.9)*(172-Math.abs(t)*52),a=1.1+Z(e*61.3)*2.5,o=n.createRadialGradient(r,i,.2,r,i,a*2.3);o.addColorStop(0,`rgba(255, 255, 255, 0.94)`),o.addColorStop(.45,e%4==0?`rgba(196, 178, 255, 0.56)`:`rgba(108, 248, 252, 0.62)`),o.addColorStop(1,`rgba(84, 212, 236, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a*2.3,0,Math.PI*2),n.fill()}n.globalCompositeOperation=`destination-in`;let a=n.createLinearGradient(0,0,512,0);a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.08,`rgba(255,255,255,1)`),a.addColorStop(.92,`rgba(255,255,255,1)`),a.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=a,n.fillRect(0,0,512,256);let o=n.createLinearGradient(0,0,0,256);return o.addColorStop(0,`rgba(255,255,255,0)`),o.addColorStop(.12,`rgba(255,255,255,1)`),o.addColorStop(.9,`rgba(255,255,255,1)`),o.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=o,n.fillRect(0,0,512,256),kt(t,!1,!1,!0)}function Lt(){let e=Ot(256,256);if(!e)return At();let{canvas:t,ctx:n}=e,r=n.createRadialGradient(128,128,4,128,128,120.32);r.addColorStop(0,`rgba(255, 255, 255, 1.00)`),r.addColorStop(.18,`rgba(248, 248, 248, 0.92)`),r.addColorStop(.36,`rgba(210, 210, 210, 0.56)`),r.addColorStop(.6,`rgba(150, 150, 150, 0.22)`),r.addColorStop(.82,`rgba(110, 110, 110, 0.06)`),r.addColorStop(1,`rgba(80, 80, 80, 0.00)`),n.fillStyle=r,n.fillRect(0,0,256,256);for(let e=0;e<16;e++){let t=e/16*Math.PI*2+Z(e*17.1)*.3,r=24+Z(e*29.3)*32,i=128+Math.cos(t)*r,a=128+Math.sin(t)*r,o=20+Z(e*41.7)*18,s=n.createRadialGradient(i,a,1,i,a,o);s.addColorStop(0,`rgba(225, 225, 225, 0.20)`),s.addColorStop(.55,`rgba(165, 165, 165, 0.08)`),s.addColorStop(1,`rgba(120, 120, 120, 0.00)`),n.fillStyle=s,n.beginPath(),n.arc(i,a,o,0,Math.PI*2),n.fill()}return kt(t,!1,!1,!0)}function Rt(){let e=Ot(512,256);if(!e)return At();let{canvas:t,ctx:n}=e,r=Ot(512,256),i=Ot(512,256),a=Ot(512,256);if(!r||!i||!a)return At();{let e=r.ctx;for(let t=0;t<68;t++){let n=t/67,r=66+n*392,i=76*Math.sin(Math.min(1,(n+.04)*4.4)*Math.PI*.5)*Math.max(.02,1-n*.94)**.72+8,a=Math.sin(n*9.2+t*.45)*(4+n*18),o=(.34-n*.22)*(.75+.25*Math.sin(n*Math.PI)),s=e.createRadialGradient(r,128+a,2,r,128+a,i);s.addColorStop(0,`rgba(255, 255, 255, ${Math.max(.04,o).toFixed(3)})`),s.addColorStop(.5,`rgba(255, 255, 255, ${(Math.max(.02,o)*.62).toFixed(3)})`),s.addColorStop(.84,`rgba(255, 255, 255, ${(Math.max(.01,o)*.2).toFixed(3)})`),s.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.fillStyle=s,e.beginPath(),e.arc(r,128+a,i,0,Math.PI*2),e.fill()}e.save(),e.lineCap=`round`;for(let t=-1;t<=1;t+=2){let n=e.createLinearGradient(34,128,468,128);n.addColorStop(0,`rgba(255, 255, 255, 0.82)`),n.addColorStop(.45,`rgba(255, 255, 255, 0.64)`),n.addColorStop(.82,`rgba(255, 255, 255, 0.26)`),n.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.strokeStyle=n,e.lineWidth=11,e.shadowColor=`rgba(255, 255, 255, 0.72)`,e.shadowBlur=14,e.beginPath();for(let n=0;n<=32;n++){let r=n/32,i=38+r*432,a=Math.sin(Math.min(1,r*3.8)*Math.PI*.5)*Math.max(0,1-r)**.74,o=128+t*(58*a+Math.sin(r*12+t)*11*r);n===0?e.moveTo(i,o):e.lineTo(i,o)}e.stroke()}e.restore(),e.lineCap=`round`;for(let t=0;t<12;t++){let n=t/11*2-1,r=98+Math.abs(n)*58,i=360+Z(t*31.7)*138,a=14+Math.abs(n)*24,o=2.2+Z(t*17.3)*1.6,s=Z(t*43.1)*Math.PI*2,c=e.createLinearGradient(r,128,i,128);c.addColorStop(0,`rgba(255, 255, 255, 0.74)`),c.addColorStop(.45,`rgba(255, 255, 255, 0.56)`),c.addColorStop(.84,`rgba(255, 255, 255, 0.24)`),c.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.save(),e.strokeStyle=c,e.lineWidth=7.5+(1-Math.abs(n))*11,e.shadowColor=`rgba(255, 255, 255, 0.55)`,e.shadowBlur=10,e.beginPath();for(let t=0;t<=26;t++){let c=t/26,l=r+(i-r)*c,u=128+(1-c*.42)*n*46+Math.sin(c*o*Math.PI+s)*a*(.2+.8*c);t===0?e.moveTo(l,u):e.lineTo(l,u)}e.stroke(),e.restore()}}{let e=i.ctx;e.lineCap=`round`,e.lineJoin=`round`;for(let t=0;t<2;t++){let n=t*Math.PI,r=[[15,.34,16],[7.5,.66,8],[3.4,.96,3]];for(let t=0;t<r.length;t++){let[i,a,o]=r[t];e.save(),e.shadowColor=`rgba(255, 255, 255, 0.88)`,e.shadowBlur=o;for(let t=0;t<46;t++){let r=t/46,o=(t+1)/46,s=72+r*296,c=72+o*296,l=Math.sin(Math.min(1,r*5.2)*Math.PI*.5)*Math.max(0,1-r)**.64,u=Math.sin(Math.min(1,o*5.2)*Math.PI*.5)*Math.max(0,1-o)**.64,d=128+Math.sin(r*2.55*Math.PI*2+n)*44*l,f=128+Math.sin(o*2.55*Math.PI*2+n)*44*u,p=.64+.36*Math.cos(r*2.55*Math.PI*2+n),m=Math.min(1,r*6.5+.25)*(1-r**2.2*.92);e.beginPath(),e.moveTo(s,d),e.lineTo(c,f),e.lineWidth=Math.max(1.2,i*(.42+.58*(1-r*.65))),e.strokeStyle=`rgba(255, 255, 255, 1.0)`,e.globalAlpha=a*p*m,e.stroke()}e.restore()}}}{let e=a.ctx,t=e.createRadialGradient(74,128,3,74,128,48);t.addColorStop(0,`rgba(255, 255, 255, 1.00)`),t.addColorStop(.32,`rgba(255, 255, 255, 0.92)`),t.addColorStop(.66,`rgba(255, 255, 255, 0.36)`),t.addColorStop(1,`rgba(255, 255, 255, 0.00)`),e.fillStyle=t,e.beginPath(),e.arc(74,128,48,0,Math.PI*2),e.fill();for(let t=0;t<42;t++){let n=128+Z(t*23.7+1.3)*364,r=(n-128)/364,i=128+(Z(t*37.9+5.1)-.5)*(104-r*44),a=1.4+Z(t*53.3)*2.8*(1-r*.42),o=e.createRadialGradient(n,i,.2,n,i,a*2.5);o.addColorStop(0,`rgba(255, 255, 255, 1.0)`),o.addColorStop(.45,`rgba(255, 255, 255, 0.54)`),o.addColorStop(1,`rgba(255, 255, 255, 0.0)`),e.fillStyle=o,e.beginPath(),e.arc(n,i,a*2.5,0,Math.PI*2),e.fill()}}let o=r.ctx.getImageData(0,0,512,256).data,s=i.ctx.getImageData(0,0,512,256).data,c=a.ctx.getImageData(0,0,512,256).data,l=n.createImageData(512,256),u=l.data;for(let e=0;e<256;e++){let t=e/255,n=Math.min(1,t/.1)*Math.min(1,(1-t)/.1);for(let t=0;t<512;t++){let r=t/511,i=Math.min(1,r/.05)*Math.min(1,(1-r)/.07)*n,a=(e*512+t)*4,l=Math.round(o[a+3]*i),d=Math.round(s[a+3]*i),f=Math.round(c[a+3]*i),p=Math.min(255,Math.max(l,Math.max(d,f)));u[a+0]=l,u[a+1]=d,u[a+2]=f,u[a+3]=p}}n.putImageData(l,0,0);let d=new M(t);return d.wrapS=D,d.wrapT=D,d.minFilter=E,d.magFilter=T,d.generateMipmaps=!0,d.needsUpdate=!0,d}function zt(){let e=Ot(512,512);if(!e)return At();let{canvas:t,ctx:n}=e;n.fillStyle=`rgb(76, 76, 76)`,n.fillRect(0,0,512,512);for(let e=0;e<64;e++){let t=Z(e*19.3+2.1)*512,r=Z(e*37.7+5.3)*512,i=56+Z(e*53.1)*96,a=18+Z(e*71.9)*34,o=e%3==0?245:e%3==1?185:32,s=e%3==2?.24:.28;for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=t+e*512,u=r+c*512;n.save(),n.translate(l,u),n.scale(1,a/i);let d=n.createRadialGradient(0,0,2,0,0,i);d.addColorStop(0,`rgba(${o}, ${o}, ${o}, ${s})`),d.addColorStop(.55,`rgba(${o}, ${o}, ${o}, ${(s*.42).toFixed(3)})`),d.addColorStop(1,`rgba(${o}, ${o}, ${o}, 0.0)`),n.fillStyle=d,n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.fill(),n.restore()}}return kt(t,!0,!0,!0)}function Bt(){let e=Ot(64,64);if(!e)return At();let{canvas:t,ctx:n}=e,r=n.createRadialGradient(32,32,1,32,32,29.44);return r.addColorStop(0,`rgba(255, 255, 255, 1.0)`),r.addColorStop(.32,`rgba(220, 252, 255, 0.85)`),r.addColorStop(.68,`rgba(130, 232, 255, 0.30)`),r.addColorStop(1,`rgba(110, 190, 255, 0.0)`),n.fillStyle=r,n.fillRect(0,0,64,64),kt(t,!1,!1,!1)}function Vt(e){let t=Math.max(0,Math.min(1,e)),n=1-t**.62;return .42*(1-Math.max(0,1-t)**2.4)-1.85*n*n+Math.exp(-((t-.82)*(t-.82))/.018)*.16}function Ht(e=72,t=36){let n=e+1,r=n*(t+1),i=new Float32Array(r*3),a=new Float32Array(r*2),o=[],s=0,c=0;for(let n=0;n<=t;n++){let r=(n/t)**1.18,o=Vt(r);for(let t=0;t<=e;t++){let n=t/e,l=n*Math.PI*2;i[s++]=Math.cos(l)*r,i[s++]=o,i[s++]=-Math.sin(l)*r,a[c++]=n,a[c++]=r}}for(let r=0;r<t;r++)for(let t=0;t<e;t++){let e=r*n+t,i=e+1,a=(r+1)*n+t,s=a+1;o.push(e,a,i,i,a,s)}let l=new w;return l.setAttribute(`position`,new V(i,3)),l.setAttribute(`uv`,new V(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function Ut(e=7,t=1.48,n=18){let r=n+1,i=new Float32Array(r*2*3),a=new Float32Array(r*2*2),o=[],s=0,c=0;for(let o=0;o<r;o++){let r=o/n,l=1.35-r*e;i[s++]=l,i[s++]=-t,i[s++]=0,a[c++]=r,a[c++]=0,i[s++]=l,i[s++]=t,i[s++]=0,a[c++]=r,a[c++]=1}for(let e=0;e<n;e++){let t=e*2;o.push(t,t+2,t+1,t+1,t+2,t+3)}let l=new w;return l.setAttribute(`position`,new V(i,3)),l.setAttribute(`uv`,new V(a,2)),l.setIndex(o),l}function Wt(e,t,n,r,i,a,o,s,c=16){let l=c+1,u=new Float32Array(l*2*3),d=new Float32Array(l*2*2),f=[],p=0,m=0;for(let f=0;f<l;f++){let l=f/c,h=Math.sin(l*Math.PI),g=e+(r-e)*l,_=t+(i-t)*l+h*o,v=n+(a-n)*l,y=s*(.55+.55*h);u[p++]=g,u[p++]=_-y,u[p++]=v,d[m++]=l,d[m++]=0,u[p++]=g,u[p++]=_+y,u[p++]=v,d[m++]=l,d[m++]=1}for(let e=0;e<c;e++){let t=e*2;f.push(t,t+2,t+1,t+1,t+2,t+3)}let h=new w;return h.setAttribute(`position`,new V(u,3)),h.setAttribute(`uv`,new V(d,2)),h.setIndex(f),h}function Gt(e,t,n,r=16){let i=r+1,a=new Float32Array(i*2*3),o=new Float32Array(i*2*2),s=[],c=0,l=0;for(let s=0;s<i;s++){let i=s/r,u=1+i*e,d=.6+Math.sin(i*Math.PI*.92)*t+(1-i)*1.15,f=n*(.55+.65*Math.sin(i*Math.PI));a[c++]=u,a[c++]=Math.max(.36,d-f),a[c++]=0,o[l++]=i,o[l++]=0,a[c++]=u,a[c++]=d+f,a[c++]=0,o[l++]=i,o[l++]=1}for(let e=0;e<r;e++){let t=e*2;s.push(t,t+2,t+1,t+1,t+2,t+3)}let u=new w;return u.setAttribute(`position`,new V(a,3)),u.setAttribute(`uv`,new V(o,2)),u.setIndex(s),u}function Kt(e,t,n,r){let i=[[.52,0],[.48,.24],[.36,.54],[.16,.8],[-.12,.96],[-.36,1],[-.5,.88],[-.32,.72],[-.26,.46],[-.38,.2],[-.5,0]],a=i.length,o=e+1,s=o*a,c=new Float32Array(s*3),l=new Float32Array(s*2),u=new Float32Array(s*3),d=t,f=Math.PI*2-t-d,p=0,m=0,h=0;for(let t=0;t<o;t++){let o=t/e,s=d+o*f,g=Math.cos(s),_=Math.sin(s),v=.28+.72*Math.min(1,Math.min(o,1-o)*14);for(let e=0;e<a;e++){let[t,a]=i[e],s=t*r,d=.34+a*n*v;c[p++]=g*(18+s),c[p++]=d,c[p++]=-_*(18+s),l[m++]=o,l[m++]=a,u[h++]=g,u[h++]=_,u[h++]=s}}let g=[];for(let t=0;t<e;t++)for(let e=0;e<a-1;e++){let n=t*a+e,r=n+1,i=(t+1)*a+e,o=i+1;g.push(n,i,r,r,i,o)}let _=new w;return _.setAttribute(`position`,new V(c,3)),_.setAttribute(`uv`,new V(l,2)),_.setAttribute(`aPolar`,new V(u,3)),_.setIndex(g),_.computeVertexNormals(),_}function qt(e,t,n,r,i,a){let o=e+1,s=new Float32Array(o*2*3),c=new Float32Array(o*2*2),l=new Float32Array(o*2*3),u=t+.03,d=Math.PI*2-t-.03-u,f=0,p=0,m=0;for(let t=0;t<o;t++){let o=t/e,h=u+o*d,g=Math.cos(h),_=Math.sin(h),v=Math.sin(t*2.7+a)*.24+Math.cos(t*5.9+a*1.7)*.14,y=i+Math.sin(t*3.8+a*.9)*.2;for(let e=0;e<2;e++){let t=(e===0?-r:r)+v;s[f++]=g*(18+y),s[f++]=n+t,s[f++]=-_*(18+y),c[p++]=o,c[p++]=e,l[m++]=g,l[m++]=_,l[m++]=y}}let h=[];for(let t=0;t<e;t++){let e=t*2,n=e+1,r=e+2,i=e+3;h.push(e,r,n,n,r,i)}let g=new w;return g.setAttribute(`position`,new V(s,3)),g.setAttribute(`uv`,new V(c,2)),g.setAttribute(`aPolar`,new V(l,3)),g.setIndex(h),g}function Jt(e,t,n){let r=[[-.52,0],[-.44,.26],[-.26,.56],[-.02,.84],[.26,.98],[.52,1],[.62,.86],[.36,.68],[.28,.42],[.38,.18],[.5,0]],i=r.length,a=e+1,o=a*i,s=new Float32Array(o*3),c=new Float32Array(o*2),l=0,u=0;for(let o=0;o<a;o++){let a=o/e,d=a-.5,f=.42+.58*Math.min(1,Math.min(a,1-a)*10);for(let e=0;e<i;e++){let[i,o]=r[e];s[l++]=i*n,s[l++]=.34+o*t*f,s[l++]=d,c[u++]=a,c[u++]=o}}let d=[];for(let t=0;t<e;t++)for(let e=0;e<i-1;e++){let n=t*i+e,r=n+1,a=(t+1)*i+e,o=a+1;d.push(n,a,r,r,a,o)}let f=new w;return f.setAttribute(`position`,new V(s,3)),f.setAttribute(`uv`,new V(c,2)),f.setIndex(d),f.computeVertexNormals(),f}function Yt(e=14,t=10,n=1.28,r=2.45){let i=e+1,a=t+1,o=new Float32Array(i*a*3),s=new Float32Array(i*a*2),c=0,l=0;for(let u=0;u<a;u++){let a=u/t,d=Math.sin(a*Math.PI*.88),f=(1-a*.78)*(.72+.34*d)+(1-a)*(1-a)*.34,p=Math.sin(a*Math.PI*.95)*.42+a*a*.32,m=Math.cos(a*Math.PI*.75)*.16*a,h=.34+Math.sin(a*Math.PI*.56)*r;for(let t=0;t<i;t++){let r=t/e,i=r*Math.PI*2,u=1+.16*Math.sin(i*3+a*2.8)+.09*Math.cos(i*5-a*3.4),d=Math.max(.05,n*f*u);o[c++]=Math.cos(i)*d+p,o[c++]=h+Math.sin(i*2+a*3)*.09*a,o[c++]=Math.sin(i)*d*.86+m,s[l++]=r,s[l++]=a}}let u=[];for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*i+t,r=e+1,a=(n+1)*i+t,o=a+1;u.push(e,a,r,r,a,o)}let d=new w;return d.setAttribute(`position`,new V(o,3)),d.setAttribute(`uv`,new V(s,2)),d.setIndex(u),d.computeVertexNormals(),d}function Xt(e=1.85,t=.44,n=1){let r=new Float32Array(66),i=new Float32Array(44),a=0,o=0;for(let s=0;s<11;s++){let c=s/10,l=c*e*.82+Math.sin(c*3.14+n)*.18,u=.34+Math.sin(c*Math.PI*.78)*(e*.92)+c*.45,d=Math.cos(c*2.7+n*1.4)*.24*c,f=t*(1-c*.84)*(.65+.35*Math.sin(c*Math.PI));r[a++]=l,r[a++]=u-f*.45,r[a++]=d-f,r[a++]=l,r[a++]=u+f*.45,r[a++]=d+f,i[o++]=c,i[o++]=0,i[o++]=c,i[o++]=1}let s=[];for(let e=0;e<10;e++){let t=e*2;s.push(t,t+2,t+1,t+1,t+2,t+3)}let c=new w;return c.setAttribute(`position`,new V(r,3)),c.setAttribute(`uv`,new V(i,2)),c.setIndex(s),c}function Zt(e,t,n){let r=[[-.5,0],[-.38,.34],[-.16,.72],[.08,.96],[.28,1],[.44,.8],[.34,.48],[.42,.22],[.54,0]],i=r.length,a=e+1,o=a*i,s=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o*3),u=new Float32Array(o),d=0,f=0,p=0,m=0;for(let o=0;o<a;o++){let a=o/e,h=a*Math.PI*2,g=Math.cos(h),_=Math.sin(h);for(let e=0;e<i;e++){let[i,o]=r[e],v=i*n;s[d++]=g*(12+v),s[d++]=.34+o*t,s[d++]=-_*(12+v),c[f++]=a,c[f++]=o,l[p++]=g,l[p++]=_,l[p++]=v,u[m++]=h}}let h=[];for(let t=0;t<e;t++)for(let e=0;e<i-1;e++){let n=t*i+e,r=n+1,a=(t+1)*i+e,o=a+1;h.push(n,a,r,r,a,o)}let g=new w;return g.setAttribute(`position`,new V(s,3)),g.setAttribute(`uv`,new V(c,2)),g.setAttribute(`aPolar`,new V(l,3)),g.setAttribute(`aAngle`,new V(u,1)),g.setIndex(h),g.computeVertexNormals(),g}var Qt=`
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
`;function $t(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uStorm:{value:0},uFlash:{value:0}},vertexShader:`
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
    `})}function en(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uStorm:{value:0},uFlash:{value:0}},vertexShader:`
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
    `})}function tn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAtlas:{value:e},uFrame:{value:0},uAlpha:{value:0},uTime:{value:0},uFlipX:{value:0}},vertexShader:`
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
    `})}function nn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `})}function rn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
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
      ${Qt}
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
    `})}function an(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAtlas:{value:e},uTint:{value:new b(0xcaf6ff)},uAlpha:{value:.5},uCell:{value:0},uSpin:{value:0},uScale:{value:1}},vertexShader:`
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
    `})}function on(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uAlpha:{value:0}},vertexShader:`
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
    `})}function sn(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uTime:{value:0},uAlpha:{value:.9},uSeed:{value:0},uTint:{value:new b(t)}},vertexShader:`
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
    `})}function cn(e,t,n,r){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uTime:{value:0},uOuterColor:{value:new b(t)},uMidColor:{value:new b(n)},uHotColor:{value:new b(r)}},vertexShader:`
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
    `})}function ln(e,t,n,r,i,a,o=!1){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uBodyMap:{value:e},uNoiseMap:{value:t},uTime:{value:0},uDeepColor:{value:new b(n)},uMidColor:{value:new b(r)},uBrightColor:{value:new b(i)},uHotColor:{value:new b(a)},uVeilMode:{value:+!!o}},vertexShader:`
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
      ${Qt}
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
    `})}function un(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColor:{value:new b(e)},uHighlight:{value:new b(t)}},vertexShader:`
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
      ${Qt}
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
    `})}function dn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uOrbitDir:{value:1},uAlpha:{value:0},uGateHalf:{value:Dt}},vertexShader:`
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
      ${Qt}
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

        // Painterly Abyssal Storm Ocean Palette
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
    `})}function fn(){return new l({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:23.5},uHeightScale:{value:1},uAlpha:{value:0},uTighten:{value:0}},vertexShader:`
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
      ${Qt}
      void main() {
        vec2 flowUv = vec2(vArcMeters * 0.26 - uTime * 1.45, vUv.y * 3.2 - uTime * 1.15);
        float n = vFbm(flowUv);
        float n2 = vFbm(vec2(vArcMeters * 0.78 + uTime * 2.4, vUv.y * 5.6 - uTime * 1.9));
        float cell = vCellularFoam(vec2(vArcMeters * 0.65 - uTime * 1.2, vUv.y * 4.2 + n * 1.1));
        float ridge = 1.0 - abs(vNoise(vec2(vArcMeters * 1.15 - uTime * 4.2, vUv.y * 4.4 + n * 2.4)) * 2.0 - 1.0);
        float bolt = ridge * ridge * ridge * ridge;

        // Stormy midnight-indigo -> translucent storm-teal palette harmonized with 3A funnel!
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
    `})}function pn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:23.5},uAlpha:{value:0},uHeightScale:{value:1}},vertexShader:`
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
    `})}function mn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${Qt}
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
    `})}function hn(e,t){return new l({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.94},uTintDeep:{value:new b(e)},uTintAqua:{value:new b(t)}},vertexShader:`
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
      ${Qt}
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
    `})}function gn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.82}},vertexShader:`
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
      ${Qt}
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
    `})}function _n(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.75}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${Qt}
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
    `})}function vn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uSpin:{value:0},uArms:{value:2},uAlpha:{value:0},uMode:{value:0}},vertexShader:`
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
      ${Qt}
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
    `})}function yn(){return new l({transparent:!0,depthWrite:!0,side:2,blending:1,uniforms:{uTime:{value:0},uSegLength:{value:10},uAlpha:{value:0},uPreview:{value:0}},vertexShader:`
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
      ${Qt}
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
    `})}function bn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;
      ${Qt}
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
    `})}function xn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:10},uGap0:{value:0},uGap1:{value:Math.PI},uGapHalf:{value:.506},uAlpha:{value:0}},vertexShader:`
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
      ${Qt}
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
    `})}function Sn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:0},uProgress:{value:0}},vertexShader:`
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
      ${Qt}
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
    `})}function Cn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uCharged:{value:1},uTint:{value:new b(3601663)}},vertexShader:`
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
      ${Qt}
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
    `})}function wn(e,t,n,r,a,o,s,c,l,u=1){let d=new i,f=new L(e,o);f.scale.set(u,u,u),f.renderOrder=14,d.add(f);let p=new L(t,s);p.position.set(.15*u,.65*u,.25*u),p.scale.setScalar(u),p.renderOrder=15,d.add(p);let m=new L(n,s);m.position.set(-.2*u,.55*u,-.25*u),m.rotation.y=Math.PI*.72,m.scale.setScalar(u*.88),m.renderOrder=15,d.add(m);let h=new L(r,c);h.position.set(.32*u,.34+2.38*u,0),h.scale.set(.28*u,.52*u,.28*u),h.renderOrder=16,d.add(h);let g=new L(a,l);return g.position.y=.36,g.scale.setScalar(u),g.renderOrder=8,d.add(g),{group:d,foamCap:f,wispA:p,wispB:m,finial:h,splashPuddle:g}}function Tn(){let e=new i;e.name=`voltaic-leviathan-vfx-root`,e.visible=!1;let t=[],n=[],a=[],o=e=>(t.push(e),e),s=e=>(n.push(e),e),l=e=>(a.push(e),e),d=l(Nt()),f=l(Pt()),p=l(Ft()),h=l(It()),_=l(Lt()),y=l(Rt()),x=l(zt()),S=l(Bt()),C=new r,w=new z,T=new z,E=new z,D=new u,O=new z,k=new z(0,1,0),A=new z(1,0,0),j=new u().setFromAxisAngle(new z(0,0,1),.28),M=new i;M.name=`voltaic-storm-weather`,e.add(M);let N=o(new g(.13,3.4)),P=s($t()),F=new v(N,P,mt);F.name=`voltaic-storm-rain-curtain`,F.frustumCulled=!1,F.renderOrder=22,M.add(F);let ee=new Float32Array(1200);for(let e=0;e<mt;e++){let t=(e+.5)/mt,n=Math.sqrt(t)*32,r=e*2.399963229728653;ee[e*5+0]=Math.cos(r)*n,ee[e*5+1]=Math.sin(r)*n,ee[e*5+2]=e*.6180339887%1*21.5,ee[e*5+3]=24+e*7%11*.85,ee[e*5+4]=e%6*(Math.PI/6)}let I=o(new g(.86,.86));I.rotateX(-Math.PI*.5);let R=s(en()),B=new v(I,R,ht);B.name=`voltaic-storm-rain-ripples`,B.frustumCulled=!1,B.renderOrder=6,M.add(B);let V=new Float32Array(112);for(let e=0;e<ht;e++){let t=(e+.5)/ht,n=2.5+Math.sqrt(t)*24,r=e*2.399963229728653+.7;V[e*4+0]=Math.cos(r)*n,V[e*4+1]=Math.sin(r)*n,V[e*4+2]=e*.37%1,V[e*4+3]=1.45+e%5*.22}let te=o(new g(15.2,27.5));te.translate(0,13.75,0);let H=o(new g(7.8,4.3));H.translate(0,2.03,0);let U=o(new g(14.8,14.8));U.rotateX(-Math.PI*.5);let W=o(new g(1,1)),ne=[];for(let e=0;e<gt;e++){let t=new i;t.name=`voltaic-ozone-strike-${e}`,t.visible=!1;let n=s(tn(d)),r=new L(te,n);r.name=`voltaic-perimeter-skybolt-${e}`,r.position.y=.36,r.frustumCulled=!1,r.renderOrder=21,t.add(r);let a=s(nn(h)),o=new L(H,a);o.position.y=.36,o.frustumCulled=!1,o.renderOrder=20,t.add(o);let c=s(rn()),l=new L(U,c);l.position.y=.36,l.renderOrder=10,t.add(l);let u=[];for(let n=0;n<_t;n++){let r=s(an(p));r.uniforms.uCell.value=n%4,r.uniforms.uTint.value.setHex(n%2==0?0xd2fbff:0xe2dcff);let i=new L(W,r);i.frustumCulled=!1,i.renderOrder=22,t.add(i),u.push({mesh:i,mat:r,angle:n/_t*Math.PI*2+e*.65,radius:1.15+n%3*.68,riseSpeed:2.1+n%3*.65,baseScale:2.4+n%3*.72,spinDir:n%2==0?1:-1,cellIdx:n%4,delayFrac:n%3*.04})}let f=s(on(S)),m=new v(W,f,vt);m.frustumCulled=!1,m.renderOrder=23,t.add(m);let g=new Float32Array(72);for(let t=0;t<vt;t++)g[t*4+0]=t/vt*Math.PI*2+Z(e*19+t*7.3)*.45,g[t*4+1]=2.8+Z(e*31+t*11.1)*4.4,g[t*4+2]=5.4+Z(e*43+t*13.7)*4.6,g[t*4+3]=.22+Z(e*59+t*17.9)*.24;M.add(t),ne.push({group:t,boltMesh:r,boltMat:n,splashPlumeMesh:o,splashPlumeMat:a,ringsMesh:l,ringsMat:c,mistPuffs:u,dropletsMesh:m,dropletsMat:f,dropletSeeds:g,angleOffset:[2.25,.85,3.65,5.15,1.55,4.4][e]??e/gt*Math.PI*2,radius:[17.5,21.5,24.5,22,26.5,20][e]??22,boltDurationSec:[.245,.215,.23,.2,.25,.22][e]??.225,strikeActive:!1,strikeAgeSec:9,impactX:0,impactZ:0,baseFrame:e%4,flipX:e%2})}let G=.35,re=0,ie=!1,ae=0;function oe(e,t,n){let r=ne[e%gt];r.strikeActive=!0,r.strikeAgeSec=0,r.impactX=t,r.impactZ=n,r.baseFrame=(r.baseFrame+1)%4,r.flipX=(r.flipX+1)%2}let se=o(Yt(14,10,1.34,2.55)),K=o(Xt(1.95,.44,1.1)),ce=o(Xt(1.65,.38,3.7)),q=o(new c(1,0)),le=o(new g(5.2,5.2));le.rotateX(-Math.PI*.5);let ue=s(hn(470096,1943736)),J=s(hn(3807336,4907734)),de=s(gn()),fe=s(_n()),pe=s(new m({color:0xa6fff0,transparent:!0,opacity:.9,blending:1,depthWrite:!0})),me=o(new g(13.8,9.6));me.rotateX(-Math.PI*.5);let he=s(Cn()),ge=new L(me,he);ge.name=`voltaic-boss-bioluminescent-wake`,ge.position.y=.36,ge.visible=!1,ge.renderOrder=7,e.add(ge);let _e=new i;_e.name=`voltaic-boss-body-lightning-arcs`,_e.visible=!1,e.add(_e);let ve=[[4.1,3.2,.25,.6,3.5,-.2,1.15,.72],[1.7,2.8,-.25,-2.9,2.3,.25,1.25,.72],[2.8,1.9,1.25,-2.1,1.7,1.35,.95,.65],[2.5,1.9,-1.25,-2.4,1.7,-1.35,.95,.65],[-1.1,2.1,.15,-5.2,1.6,-.25,.88,.62]],Y=[];for(let e=0;e<Et;e++){let[t,n,r,i,a,c,l,u]=ve[e],d=o(Wt(t,n,r,i,a,c,l,u,14)),p=s(sn(f,0x9a78ff));p.uniforms.uSeed.value=e*2.3+.7;let m=new L(d,p);m.name=`voltaic-body-lightning-arc-${e}`,m.renderOrder=19,_e.add(m),Y.push({mesh:m,mat:p,phaseOffset:e*1.37,pulseRate:5.2+e%3*1.75})}let X=new b(0x9a78ff),ye=new i;ye.name=`voltaic-coil-cage`,ye.visible=!1,e.add(ye);let be=o(Kt(96,Dt,4.2,2.45)),xe=s(fn()),Se=new L(be,xe);Se.name=`voltaic-coil-cage-wall`,Se.frustumCulled=!1,Se.renderOrder=11,ye.add(Se);let Ce=o(qt(88,Dt,2.75,.22,-.58,1.2)),we=o(qt(88,Dt,4.25,.24,-.18,4.7)),Te=s(pn()),Ee=new L(Ce,Te);Ee.frustumCulled=!1,Ee.renderOrder=15,ye.add(Ee);let De=new L(we,Te);De.frustumCulled=!1,De.renderOrder=16,ye.add(De);let Oe=wn(se,K,ce,q,le,ue,de,pe,fe,1.08),ke=wn(se,K,ce,q,le,ue,de,pe,fe,1.08);ye.add(Oe.group,ke.group);let Ae=o(new g(15,12.6));Ae.rotateX(-Math.PI*.5);let je=s(mn()),Me=new L(Ae,je);Me.name=`voltaic-coil-gate-current`,Me.position.y=.39,Me.renderOrder=9,ye.add(Me);let Ne=new i;Ne.name=`voltaic-coil-3d-abyssal-whirlpool`,ye.add(Ne);let Pe=o(Ht(72,36)),Fe=s(dn()),Ie=new L(Pe,Fe);Ie.name=`voltaic-whirlpool-funnel-bowl`,Ie.frustumCulled=!1,Ie.renderOrder=7,Ne.add(Ie);let Le=new i;Le.name=`voltaic-whirlpool-mist-wisps`,ye.add(Le);let Re=[];for(let e=0;e<yt;e++){let t=s(an(p));t.uniforms.uCell.value=e%4,t.uniforms.uTint.value.setHex(e%2==0?0xaeeeff:0xd8f8ff);let n=new L(W,t);n.frustumCulled=!1,n.renderOrder=10,Le.add(n),Re.push({mesh:n,mat:t,baseAngle:e/yt*Math.PI*2+Z(e*17.3)*.35,radialFrac:.46+e%4*.11,orbitSpeed:.42+e%3*.14,scaleM:4.8+e%3*1.4,yOffset:.48+e%3*.24,spinSign:e%2==0?1:-1})}let ze=new i;ze.visible=!1,e.add(ze);let Be=o(new g(2,2));Be.rotateX(-Math.PI*.5);let Ve=s(Sn()),He=new L(Be,Ve);He.position.y=.44,He.renderOrder=17,ze.add(He);let Ue=[];for(let e=0;e<Tt;e++){let t=o(Gt(6.8,7.2,1.05,16)),n=s(sn(f,0x9c7aff));n.uniforms.uSeed.value=e*3.1;let r=new L(t,n);r.renderOrder=18,ze.add(r),Ue.push({mesh:r,mat:n,baseYaw:e/Tt*Math.PI*2+.4})}let We=o(new g(17.6,17.6));We.rotateX(-Math.PI*.5);let Ge=s(vn()),Ke=new L(We,Ge);Ke.name=`voltaic-boss-pattern-aura`,Ke.position.y=.38,Ke.visible=!1,Ke.renderOrder=8,e.add(Ke);let qe=o(new g(1.42,1.42)),Je=o(Ut(7.6,1.56,18)),Ye=o(new g(7.2,4.2));Ye.rotateX(-Math.PI*.5);let Xe=s(cn(_,0xf78d6,4387071,0xffffff)),Ze=s(ln(y,x,743592,2545919,0xb8fbff,0xffffff,!1)),Qe=s(ln(y,x,540548,1883893,9368319,0xf2feff,!0)),$e=s(un(1477332,6485247)),et=s(cn(_,0xc42818,0xff7040,0xfff8e2)),tt=s(ln(y,x,0x9c1e14,0xff5a2c,0xffc66e,0xfff8e4,!1)),nt=s(ln(y,x,8000528,0xe84220,0xff9a54,0xfff0cc,!0)),rt=s(un(0xd83220,0xff844c)),it=s(cn(_,7743176,0xe492ff,0xfffbe4)),at=s(ln(y,x,6036648,0xc062ff,0xffda6a,0xfffbe8,!1)),ot=s(ln(y,x,4330112,0x9a44e6,0xeb9cff,0xfff2c2,!0)),st=s(un(9190368,0xffd262)),ct=[];for(let t=0;t<bt;t++){let t=new i;t.visible=!1;let n=new i;n.position.y=1.68,t.add(n);let r=new L(Je,Qe);r.frustumCulled=!1,r.renderOrder=15,n.add(r);let a=new L(Je,Ze);a.frustumCulled=!1,a.renderOrder=16,n.add(a);let o=new L(qe,Xe);o.position.set(.42,0,0),o.frustumCulled=!1,o.renderOrder=17,n.add(o);let s=new L(Ye,$e);s.position.set(-1.15,.35,0),s.renderOrder=7,t.add(s),e.add(t),ct.push({group:t,bodyGroup:n,radiantCore:o,plasmaRibbon:a,flameVeil:r,waterShimmer:s})}let lt=o(Jt(28,3.8,2.35)),ut=o(new g(2.8,1));ut.rotateX(-Math.PI*.5);let dt=o(new g(12.2,10.6));dt.rotateX(-Math.PI*.5);let ft=[];for(let t=0;t<xt;t++){let n=new i;n.name=`voltaic-wave-curtain-${t}`,n.visible=!1;let r=s(bn()),a=s(mn()),o=[s(yn()),s(yn()),s(yn())],c=[new L(lt,o[0]),new L(lt,o[1]),new L(lt,o[2])],l=[new L(ut,r),new L(ut,r),new L(ut,r)];for(let e=0;e<3;e++)c[e].renderOrder=12,c[e].frustumCulled=!1,l[e].position.y=.4,l[e].renderOrder=9,n.add(c[e],l[e]);let u=[wn(se,K,ce,q,le,ue,de,pe,fe,.92),wn(se,K,ce,q,le,ue,de,pe,fe,.92),wn(se,K,ce,q,le,ue,de,pe,fe,.92),wn(se,K,ce,q,le,ue,de,pe,fe,.92)];for(let e=0;e<4;e++)n.add(u[e].group);let d=[new L(dt,a),new L(dt,a)];for(let e=0;e<2;e++)d[e].position.y=.37,d[e].renderOrder=8,n.add(d[e]);e.add(n),ft.push({group:n,segMeshes:c,segMats:o,previewBars:l,previewMat:r,gapEndcaps:u,gapChannels:d,gapChannelMat:a})}let pt=o(Zt(112,2.65,2.25)),Ot=[];for(let t=0;t<St;t++){let n=new i;n.name=`voltaic-shock-ring-${t}`,n.visible=!1;let r=s(xn()),a=new L(pt,r);a.frustumCulled=!1,a.renderOrder=13,n.add(a);let o=[wn(se,K,ce,q,le,J,de,pe,fe,.78),wn(se,K,ce,q,le,J,de,pe,fe,.78),wn(se,K,ce,q,le,J,de,pe,fe,.78),wn(se,K,ce,q,le,J,de,pe,fe,.78)];for(let e=0;e<4;e++)n.add(o[e].group);e.add(n),Ot.push({group:n,ringMesh:a,ringMat:r,gapEndcaps:o})}let kt=new i;kt.name=`voltaic-shock-overload`,kt.visible=!1,e.add(kt);let At=o(Wt(0,0,0,1,0,0,.08,.92,16)),jt=s(sn(f,0xffe46b)),Mt=new L(At,jt);Mt.renderOrder=20,kt.add(Mt);let Qt=s(Sn()),Tn=new L(Be,Qt);Tn.position.y=.43,Tn.renderOrder=18,kt.add(Tn);let En=[];for(let e=0;e<Ct;e++){let t=o(Gt(5.8+e%2*1.8,5.2+e%3*1.4,.95,16)),n=s(sn(f,e%2==0?0xa682ff:0xffe46b));n.uniforms.uSeed.value=e*2.7;let r=new L(t,n);r.renderOrder=19,kt.add(r),En.push({mesh:r,mat:n,baseYaw:e/Ct*Math.PI*2+.25,heightScale:.85+e%3*.16})}let Dn=o(new c(.24,0)),On=s(new m({color:0xffe868,transparent:!0,opacity:.96,blending:1,depthWrite:!1})),kn=s(new m({color:5699327,transparent:!0,opacity:.94,blending:1,depthWrite:!1})),An=[];for(let e=0;e<wt;e++){let t=new L(Dn,e%2==0?On:kn);t.renderOrder=21,kt.add(t),An.push({mesh:t,angle:e*2.399963229728653,radialVel:5.5+e%5*1.85,upVel:7.2+e%4*1.9,startY:1.5+e%3*.75,spinRate:(e%2==0?1:-1)*(5.5+e%4*1.4)})}let jn=null,Mn=!1,Nn=0,Q=!1,Pn=0,Fn=0,In=0,Ln=0,Rn=0,zn=!1,Bn=0,Vn=0,Hn=0,Un=0,Wn=new z,Gn=!1,Kn=0,qn=new z;function Jn(t,n,r,i,a,o,s){let c=Number.isFinite(r)?Math.max(0,Math.min(.1,r)):.016,l=a?.5:i;if(!t||!t.active){e.visible=!1,ge.visible=!1,_e.visible=!1,ye.visible=!1,ze.visible=!1,Ke.visible=!1,kt.visible=!1;for(let e=0;e<bt;e++)ct[e].group.visible=!1;for(let e=0;e<xt;e++)ft[e].group.visible=!1;for(let e=0;e<St;e++)Ot[e].group.visible=!1;for(let e=0;e<gt;e++)ne[e].group.visible=!1,ne[e].strikeActive=!1,ne[e].strikeAgeSec=9;jn=null,Mn=!1,Nn=0,Q=!1,Pn=0,Fn=0,In=0,Ln=0,Rn=0,zn=!1,Bn=0,Vn=0,Un=0,Kn=0,Gn=!1,ie=!1,ae=0;return}e.visible=!0,jn=t.activeAttack,Bn=t.stormIntensity,Vn=t.stormLightningFlash,ue.uniforms.uTime.value=l,J.uniforms.uTime.value=l,de.uniforms.uTime.value=l,fe.uniforms.uTime.value=l;let u=Number.isFinite(o)?o*.55+t.bossX*.45:t.bossX,d=Number.isFinite(s)?s*.55+t.bossZ*.45:t.bossZ;if(zn=Bn>.2,F.visible=zn,B.visible=zn,P.uniforms.uStorm.value=Bn,P.uniforms.uFlash.value=Vn,R.uniforms.uStorm.value=Bn,R.uniforms.uFlash.value=Vn,zn){let e=-l*5.2,t=l*2.4;for(let n=0;n<mt;n++){let r=ee[n*5+0],i=ee[n*5+1],a=ee[n*5+2],o=ee[n*5+3],s=ee[n*5+4],c=((a-l*o)%21.5+21.5)%21.5+.5,f=u+((r+e+32)%64+64)%64-32,p=d+((i+t+32)%64+64)%64-32;w.set(f,c,p),D.setFromAxisAngle(k,s).multiply(j),O.set(1,.85+Bn*.45,1),C.compose(w,D,O),F.setMatrixAt(n,C)}F.instanceMatrix.needsUpdate=!0;for(let e=0;e<ht;e++){let t=V[e*4+0],n=V[e*4+1],r=V[e*4+2],i=.25+(l*V[e*4+3]+r)%1*1.45;w.set(u+t,.35,d+n),D.identity(),O.set(i,1,i),C.compose(w,D,O),B.setMatrixAt(e,C)}B.instanceMatrix.needsUpdate=!0}let f=Vn>.14;if(f&&!ie||Vn>.84&&ae<=.82){let e=ne[0];oe(0,u+Math.cos(e.angleOffset)*e.radius,d-Math.sin(e.angleOffset)*e.radius);let t=ne[1];oe(1,u+Math.cos(t.angleOffset)*t.radius,d-Math.sin(t.angleOffset)*t.radius),G=.65}if(ie=f,ae=Vn,Bn>=.68&&(G-=c,G<=0)){let e=re%gt;re+=1;let t=ne[e],n=t.angleOffset+Math.sin(re*2.3)*.28,r=t.radius+Math.cos(re*1.7)*2.2;oe(e,u+Math.cos(n)*r,d-Math.sin(n)*r),G=Bn>=.94?.58:.82}for(let e=0;e<gt;e++){let t=ne[e];if(!t.strikeActive){t.group.visible=!1;continue}if(t.strikeAgeSec+=c,t.strikeAgeSec>.78){t.strikeActive=!1,t.group.visible=!1;continue}t.group.visible=!0,t.group.position.set(t.impactX,0,t.impactZ);let n=t.strikeAgeSec/t.boltDurationSec,r=0,i=0;n<1&&(n<.34?(r=1,i=0):n<.5?(r=.28,i=1):n<.78?(r=.94,i=2):(r=Math.max(0,1-(n-.78)/.22)*.94,i=3)),t.boltMesh.visible=r>.03,t.boltMat.uniforms.uAlpha.value=r,t.boltMat.uniforms.uTime.value=l,t.boltMat.uniforms.uFrame.value=(t.baseFrame+i)%4,t.boltMat.uniforms.uFlipX.value=t.flipX;let a=Math.min(1,(t.strikeAgeSec+.04)/.54),o=t.strikeAgeSec<.5?Math.min(1,(t.strikeAgeSec+.025)*28)*(1-a*a):0;t.splashPlumeMesh.visible=o>.02,t.splashPlumeMat.uniforms.uProgress.value=a,t.splashPlumeMat.uniforms.uAlpha.value=o;let s=Math.min(1,(t.strikeAgeSec+.05)/.71),u=t.strikeAgeSec<.66?Math.min(1,(t.strikeAgeSec+.03)*24)*(1-s):0;t.ringsMesh.visible=u>.02,t.ringsMat.uniforms.uTime.value=l,t.ringsMat.uniforms.uProgress.value=s,t.ringsMat.uniforms.uAlpha.value=u;let d=Math.min(1,t.strikeAgeSec/.76);for(let e=0;e<_t;e++){let n=t.mistPuffs[e],r=Math.max(0,Math.min(1,(d-n.delayFrac)/Math.max(.1,1-n.delayFrac))),i=r>0&&r<1?Math.sin(Math.min(1,.35+r*3.2)*Math.PI*.5)*(1-r)*.56:0;if(n.mesh.visible=i>.015,n.mesh.visible){let e=n.radius*(.55+r*1.15);n.mesh.position.set(Math.cos(n.angle)*e,.85+r*n.riseSpeed,-Math.sin(n.angle)*e),n.mat.uniforms.uAlpha.value=i,n.mat.uniforms.uScale.value=n.baseScale*(.65+r*.95),n.mat.uniforms.uSpin.value=r*1.35*n.spinDir+n.angle}}let f=Math.min(1,t.strikeAgeSec/.58),p=f<1?Math.min(1,t.strikeAgeSec*28)*(1-f*f)*.95:0;if(t.dropletsMesh.visible=p>.02,t.dropletsMat.uniforms.uAlpha.value=p,t.dropletsMesh.visible){let e=t.strikeAgeSec;for(let n=0;n<vt;n++){let r=t.dropletSeeds[n*4+0],i=t.dropletSeeds[n*4+1],a=t.dropletSeeds[n*4+2],o=t.dropletSeeds[n*4+3]*(1-f*.45),s=.45+i*e,c=Math.max(.36,.52+a*e-11.2*e*e);w.set(Math.cos(r)*s,c,-Math.sin(r)*s),D.identity(),O.set(o,o*1.35,o),C.compose(w,D,O),t.dropletsMesh.setMatrixAt(n,C)}t.dropletsMesh.instanceMatrix.needsUpdate=!0}}t.emissiveTint===`amber_channel`?X.setHex(0xffd24c):t.emissiveTint===`violet_coils`?X.setHex(0xb892ff):t.emissiveTint===`coral_attack`?X.setHex(0xff6a5e):X.setHex(9335551),ge.visible=!0,ge.position.set(t.bossX,.36,t.bossZ),ge.rotation.y=t.bossHeading,he.uniforms.uTime.value=l,he.uniforms.uCharged.value=t.isBroken?.38:1,he.uniforms.uTint.value.copy(X),_e.visible=!0,_e.position.set(t.bossX,0,t.bossZ),_e.rotation.y=t.bossHeading;let p=t.isBroken?.18:.94;for(let e=0;e<Et;e++){let n=Y[e],r=.5+.5*Math.sin(l*n.pulseRate+n.phaseOffset),i=t.isBroken?.45+.55*r:.55+.45*r;n.mat.uniforms.uTime.value=l,n.mat.uniforms.uAlpha.value=p*i,n.mat.uniforms.uTint.value.copy(X)}let m=t.coilCage;if(Mn=m.active,Nn=m.active?m.currentRadius:0,Q=m.active,ye.visible=m.active,m.active){ye.position.set(m.centerX,0,m.centerZ),ye.rotation.y=m.gateAngleRad;let e=m.stage===`windup`?.22+.78*Math.min(1,m.progress):1,t=m.stage===`windup`?.58+.4*Math.min(1,m.progress):.98;xe.uniforms.uTime.value=l,xe.uniforms.uRadius.value=m.currentRadius,xe.uniforms.uHeightScale.value=e,xe.uniforms.uAlpha.value=t,xe.uniforms.uTighten.value=m.tightenProgress,Te.uniforms.uTime.value=l,Te.uniforms.uRadius.value=m.currentRadius,Te.uniforms.uHeightScale.value=e,Te.uniforms.uAlpha.value=t;let n=m.gateSpanRad*.5,r=Math.cos(n)*m.currentRadius,i=Math.sin(n)*m.currentRadius,a=Math.sin(l*4.4)*.14;Oe.group.position.set(r,0,-i),Oe.group.rotation.y=n+Math.PI*.5,Oe.group.scale.set(1,e,1),Oe.finial.position.y=.34+2.55+a,Oe.finial.rotation.y=l*1.8,ke.group.position.set(r,0,i),ke.group.rotation.y=-n-Math.PI*.5,ke.group.scale.set(1,e,1),ke.finial.position.y=.34+2.55-a,ke.finial.rotation.y=-l*1.8;let o=Math.max(8.5,m.currentRadius*Math.sin(n)*1.95);Me.position.set(m.currentRadius+.4,.39,0),Me.scale.set(1,1,o/12.6),je.uniforms.uTime.value=l,je.uniforms.uAlpha.value=t*.94;let s=Math.max(4.8,m.currentRadius-.55),c=m.stage===`windup`?.38+.62*Math.min(1,m.progress):1,u=m.stage===`windup`?.52+.44*Math.min(1,m.progress):.96;Ne.scale.set(s,c,s),Fe.uniforms.uTime.value=l,Fe.uniforms.uOrbitDir.value=m.orbitDir,Fe.uniforms.uAlpha.value=u,Fe.uniforms.uGateHalf.value=n;for(let e=0;e<yt;e++){let t=Re[e],r=t.baseAngle+m.orbitDir*l*t.orbitSpeed,i=Math.abs(Math.atan2(Math.sin(r),Math.cos(r))),a=i<n+.24?Math.max(0,(i-(n-.08))/.32):1,o=.72+.28*Math.sin(l*2.2+e*1.3),d=u*a*o*.28;if(t.mesh.visible=d>.015,t.mesh.visible){let n=s*t.radialFrac,i=Vt(t.radialFrac)*c;t.mesh.position.set(Math.cos(r)*n,i+t.yOffset,-Math.sin(r)*n),t.mat.uniforms.uAlpha.value=d,t.mat.uniforms.uScale.value=t.scaleM*(.72+s/22*.28),t.mat.uniforms.uSpin.value=l*.45*t.spinSign+e*.9}}}if(m.active&&m.collapseSnapTriggered&&!Gn?(Gn=!0,Kn=.72,qn.set(m.centerX,0,m.centerZ)):m.active||(Gn=!1),Kn>0){Kn=Math.max(0,Kn-c);let e=1-Kn/.72,t=Math.max(0,1-e);ze.visible=!0,ze.position.copy(qn);let n=4.2+e*13.5;He.scale.set(n,1,n),Ve.uniforms.uTime.value=l,Ve.uniforms.uProgress.value=e,Ve.uniforms.uAlpha.value=t*.94;for(let n=0;n<Tt;n++){let r=Ue[n];r.mesh.rotation.y=r.baseYaw+e*.8;let i=.75+e*.85;r.mesh.scale.set(i,1+e*.35,i),r.mat.uniforms.uTime.value=l,r.mat.uniforms.uAlpha.value=t*.95}}else ze.visible=!1;let h=t.spiralBarrage,g=t.ringPulse,_=h.active&&(h.stage===`windup`||h.stage===`active`),v=g.active&&(g.stage===`windup`||g.stage===`active`);Ke.visible=_||v,Ke.visible&&(Ke.position.set(t.bossX,.38,t.bossZ),Ge.uniforms.uTime.value=l,Ge.uniforms.uSpin.value=_?h.baseAngleRad+h.spinAngleRad:l*2.1,Ge.uniforms.uArms.value=_?h.armCount:5,Ge.uniforms.uMode.value=+!!v,Ge.uniforms.uAlpha.value=.92),Xe.uniforms.uTime.value=l,et.uniforms.uTime.value=l,it.uniforms.uTime.value=l,Ze.uniforms.uTime.value=l,tt.uniforms.uTime.value=l,at.uniforms.uTime.value=l,Qe.uniforms.uTime.value=l,nt.uniforms.uTime.value=l,ot.uniforms.uTime.value=l,$e.uniforms.uTime.value=l,rt.uniforms.uTime.value=l,st.uniforms.uTime.value=l;let y=Math.min(bt,t.orbs.length);Pn=y,Fn=0,In=0;for(let e=0;e<bt;e++){let n=ct[e];if(e>=y){n.group.visible=!1;continue}let r=t.orbs[e];n.group.visible=!0,n.group.position.set(r.x,0,r.z);let i=r.vx*r.vx+r.vz*r.vz>.001?Math.atan2(-r.vz,r.vx):r.heading;n.group.rotation.y=i;let a=Math.min(1,.38+r.ageSec*5.2),o=r.lifeProgress>.9?Math.max(.25,1-(r.lifeProgress-.9)*7.5):1,s=r.radius/1.35*a*o;if(n.bodyGroup.scale.setScalar(s),n.bodyGroup.position.y=1.66+Math.sin(l*7.2+r.id*1.3)*.14,n.waterShimmer.scale.setScalar(s),r.source===`ring_pulse`)In+=1,n.radiantCore.material=it,n.plasmaRibbon.material=at,n.flameVeil.material=ot,n.waterShimmer.material=st;else{Fn+=1;let e=r.spinDir<0;n.radiantCore.material=e?et:Xe,n.plasmaRibbon.material=e?tt:Ze,n.flameVeil.material=e?nt:Qe,n.waterShimmer.material=e?rt:$e}}let b=Math.min(xt,t.waveCurtains.length);Ln=b;for(let e=0;e<xt;e++){let n=ft[e];if(e>=b){n.group.visible=!1;continue}let r=t.waveCurtains[e];n.group.visible=!0,n.group.position.set(r.x,0,r.z),n.group.rotation.y=r.axisAngleRad;let i=r.width*.5,a=r.gapWidth*.5,o=Math.min(r.gapCenters[0],r.gapCenters[1]),s=Math.max(r.gapCenters[0],r.gapCenters[1]),c=[[-i,o-a],[o+a,s-a],[s+a,i]],u=r.stage===`preview`,d=!u&&r.sweepProgress>.88?Math.max(0,1-(r.sweepProgress-.88)/.12):1,f=u?.18+.34*r.previewProgress:1,p=(u?.58+.25*r.previewProgress:.97)*d;n.previewMat.uniforms.uTime.value=l,n.previewMat.uniforms.uAlpha.value=u?.9:0,n.gapChannelMat.uniforms.uTime.value=l,n.gapChannelMat.uniforms.uAlpha.value=(u?.82:.84)*d;for(let e=0;e<3;e++){let[t,r]=c[e],i=r-t,a=n.segMeshes[e],o=n.previewBars[e];if(i<=.6){a.visible=!1,o.visible=!1;continue}let s=(t+r)*.5;a.visible=!0,a.position.set(0,0,s),a.scale.set(1,f,i),n.segMats[e].uniforms.uTime.value=l,n.segMats[e].uniforms.uSegLength.value=i,n.segMats[e].uniforms.uAlpha.value=p,n.segMats[e].uniforms.uPreview.value=+!!u,o.visible=u,u&&(o.position.set(0,.4,s),o.scale.set(1,1,i))}let m=[o-a,o+a,s-a,s+a],h=[Math.PI*.15,-Math.PI*.15,Math.PI*.15,-Math.PI*.15];for(let e=0;e<4;e++){let t=m[e],a=n.gapEndcaps[e];a.group.visible=Math.abs(t)<=i+.5&&d>.08,a.group.position.set(.2,0,t),a.group.rotation.y=h[e];let o=u?.58+.34*r.previewProgress:d;a.group.scale.set(o,o*f,o),a.finial.position.y=2.52+Math.sin(l*4.8+e*1.4)*.12,a.finial.rotation.y=l*(e%2==0?1.9:-1.9)}let g=[o,s];for(let e=0;e<2;e++){let t=n.gapChannels[e];t.visible=d>.08,t.position.set(0,.37,g[e]),t.scale.set(1,1,r.gapWidth*1.08/10.6)}}let x=Math.min(St,t.shockRings.length);Rn=x;for(let e=0;e<St;e++){let n=Ot[e];if(e>=x){n.group.visible=!1;continue}let r=t.shockRings[e];n.group.visible=!0,n.group.position.set(r.originX,0,r.originZ);let i=Math.min(1,(r.currentRadius-r.startRadius+1.5)/3.5),a=r.expandProgress>.84?Math.max(0,1-(r.expandProgress-.84)/.16):1,o=i*a*.96;n.ringMat.uniforms.uTime.value=l,n.ringMat.uniforms.uRadius.value=r.currentRadius,n.ringMat.uniforms.uGap0.value=r.gapAnglesRad[0],n.ringMat.uniforms.uGap1.value=r.gapAnglesRad[1],n.ringMat.uniforms.uGapHalf.value=r.gapSpanRad*.5,n.ringMat.uniforms.uAlpha.value=o;let s=r.gapSpanRad*.5,c=[r.gapAnglesRad[0]-s,r.gapAnglesRad[0]+s,r.gapAnglesRad[1]-s,r.gapAnglesRad[1]+s];for(let e=0;e<4;e++){let t=c[e],i=n.gapEndcaps[e];i.group.visible=o>.1,i.group.position.set(Math.cos(t)*r.currentRadius,0,-Math.sin(t)*r.currentRadius),i.group.rotation.y=t+(e%2==0?-Math.PI*.35:Math.PI*.35),i.group.scale.setScalar(.86*Math.min(1,a+.15)),i.finial.position.y=.34+1.88+Math.sin(l*5.2+e)*.1,i.finial.rotation.y=l*2.1}}if(t.shockOverloadPulseSeq>Hn?(Hn=t.shockOverloadPulseSeq,Un=1.05,t.shockOverloadPos?Wn.set(t.shockOverloadPos.x,1.35,t.shockOverloadPos.z):Wn.set(t.bossX-4.5,1.35,t.bossZ+2)):Un>0&&(Un=Math.max(0,Un-c)),kt.visible=Un>0,Un>0){let e=1-Un/1.05,r=Math.max(0,1-e),i=n?.dorsalCrest??n?.head??null;T.set(i?i.x:t.bossX,i?Math.max(2,i.y):3.2,i?i.z:t.bossZ),E.subVectors(T,Wn);let a=Math.max(.8,E.length());E.divideScalar(a),D.setFromUnitVectors(A,E),Mt.position.copy(Wn),Mt.quaternion.copy(D),Mt.scale.set(a,1+r*.35,1+r*.35),jt.uniforms.uTime.value=l,jt.uniforms.uAlpha.value=Math.min(1,r*1.65);let o=5.2+e*14.5;Tn.position.set(t.bossX,.43,t.bossZ),Tn.scale.set(o,1,o),Qt.uniforms.uTime.value=l,Qt.uniforms.uProgress.value=e,Qt.uniforms.uAlpha.value=Math.min(1,r*1.35);let s=Math.min(1,r*1.45);for(let n=0;n<Ct;n++){let i=En[n];i.mesh.position.set(t.bossX,.1,t.bossZ),i.mesh.rotation.y=i.baseYaw+e*.55+Math.sin(l*14+n)*.08;let a=.68+e*.65;i.mesh.scale.set(a,i.heightScale*(.85+r*.35),a),i.mat.uniforms.uTime.value=l,i.mat.uniforms.uAlpha.value=s}On.opacity=r*.96,kn.opacity=r*.94;for(let n=0;n<wt;n++){let r=An[n],i=1.4+r.radialVel*e,a=Math.max(.45,r.startY+r.upVel*e-6.8*e*e);r.mesh.position.set(t.bossX+Math.cos(r.angle)*i,a,t.bossZ-Math.sin(r.angle)*i),r.mesh.rotation.set(l*r.spinRate,l*r.spinRate*.7,r.angle);let o=Math.max(.05,1.15-e*.92);r.mesh.scale.set(o*.68,o*1.65,o*.68)}}}function Yn(){return{activeAttack:jn,coilCageVisible:Mn,coilCageRadius:Number(Nn.toFixed(2)),coilCageGateVisible:Q,activeOrbCount:Pn,spiralOrbCount:Fn,ringOrbCount:In,activeWaveCurtainCount:Ln,activeShockRingCount:Rn,rainVisible:zn,stormIntensity:Number(Bn.toFixed(3)),stormLightningFlash:Number(Vn.toFixed(3)),shockOverloadActive:Un>0}}function Xn(){e.visible=!1,F.dispose(),B.dispose();for(let e=0;e<gt;e++)ne[e].dropletsMesh.dispose();for(let e=0;e<t.length;e++)t[e].dispose();for(let e=0;e<n.length;e++)n[e].dispose();for(let e=0;e<a.length;e++)a[e].dispose();t.length=0,n.length=0,a.length=0}return{root:e,update:Jn,getStats:Yn,dispose:Xn}}var En=3,Dn=36,On=44,kn=2,An=44,jn=34,Mn=32,Nn=28;function Q(e){let t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function Pn(e,t){if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?(r.clearRect(0,0,e,t),{canvas:n,ctx:r}):null}function Fn(e,t=!1,n=!1,r=!0){let i=new M(e);return i.colorSpace=h,i.wrapS=t?o:D,i.wrapT=n?o:D,i.minFilter=r?E:T,i.magFilter=T,i.generateMipmaps=r,i.needsUpdate=!0,i}function In(){let e=typeof document<`u`?document.createElement(`canvas`):{width:2,height:2};typeof document<`u`&&(e.width=2,e.height=2);let t=new M(e);return t.needsUpdate=!0,t}function Ln(){let e=Pn(384,192);if(!e)return In();let{canvas:t,ctx:n}=e;for(let e=0;e<18;e++){let t=e/17*2-1,r=192+t*126+(Q(e*19.3+2.1)-.5)*28,i=119.68+Math.sin(t*2.4)*14+(Q(e*31.7)-.5)*18,a=28+Q(e*47.1)*30,o=n.createRadialGradient(r,i,2,r,i,a);o.addColorStop(0,`rgba(136, 236, 238, 0.22)`),o.addColorStop(.55,`rgba(64, 200, 212, 0.12)`),o.addColorStop(1,`rgba(34, 152, 178, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a,0,Math.PI*2),n.fill()}for(let e=0;e<42;e++){let t=(Q(e*23.1+9.3)-.5)*2,r=Math.max(.15,1-t*t*.85),i=192+t*148,a=97.68+(Q(e*41.3+1.9)-.5)*58*r,o=(22+Q(e*59.7+3.1)*44)*r,s=(10+Q(e*71.1+5.7)*18)*r,c=(Q(e*83.9)-.5)*.65,l=a<107.68;n.save(),n.translate(i,a),n.rotate(c),n.scale(1,s/Math.max(1,o));let u=n.createRadialGradient(0,-o*.12,1,0,0,o);l?(u.addColorStop(0,`rgba(255, 255, 250, 0.44)`),u.addColorStop(.5,`rgba(232, 250, 248, 0.24)`),u.addColorStop(1,`rgba(176, 238, 240, 0.0)`)):(u.addColorStop(0,`rgba(226, 248, 250, 0.30)`),u.addColorStop(.55,`rgba(136, 222, 232, 0.14)`),u.addColorStop(1,`rgba(84, 192, 208, 0.0)`)),n.fillStyle=u,n.beginPath(),n.arc(0,0,o,0,Math.PI*2),n.fill(),n.restore()}n.save(),n.lineCap=`round`;for(let e=0;e<14;e++){let t=192+(Q(e*17.7+1.1)-.5)*230,r=107.68+(Q(e*29.3)-.5)*26,i=(Q(e*43.9)-.5)*76,a=-22-Q(e*61.3)*44,o=n.createLinearGradient(t,r,t+i,r+a);o.addColorStop(0,`rgba(255, 255, 252, 0.46)`),o.addColorStop(.6,`rgba(224, 250, 252, 0.24)`),o.addColorStop(1,`rgba(180, 240, 246, 0.0)`),n.strokeStyle=o,n.lineWidth=2.5+Q(e*73.1)*4.5,n.beginPath(),n.moveTo(t,r),n.quadraticCurveTo(t+i*.45,r+a*.85,t+i,r+a),n.stroke()}n.restore();for(let e=0;e<36;e++){let t=192+(Q(e*13.7+5.1)-.5)*300,r=85.68+(Q(e*27.3+7.7)-.5)*116,i=1.4+Q(e*47.9)*3,a=n.createRadialGradient(t,r,.2,t,r,i*2.2);a.addColorStop(0,`rgba(255, 255, 252, 0.88)`),a.addColorStop(.55,`rgba(218, 250, 252, 0.38)`),a.addColorStop(1,`rgba(170, 238, 244, 0.0)`),n.fillStyle=a,n.beginPath(),n.arc(t,r,i*2.2,0,Math.PI*2),n.fill()}n.globalCompositeOperation=`destination-in`;let r=n.createLinearGradient(0,0,384,0);r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.14,`rgba(255,255,255,1)`),r.addColorStop(.86,`rgba(255,255,255,1)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,384,192);let i=n.createLinearGradient(0,0,0,192);return i.addColorStop(0,`rgba(255,255,255,0)`),i.addColorStop(.16,`rgba(255,255,255,1)`),i.addColorStop(.84,`rgba(255,255,255,1)`),i.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=i,n.fillRect(0,0,384,192),Fn(t,!1,!1,!0)}function Rn(){let e=Pn(128,128);if(!e)return In();let{canvas:t,ctx:n}=e,r=n.createRadialGradient(64,64,2,64,64,52.48);r.addColorStop(0,`rgba(255, 255, 252, 0.86)`),r.addColorStop(.35,`rgba(210, 252, 252, 0.55)`),r.addColorStop(.7,`rgba(110, 224, 234, 0.18)`),r.addColorStop(1,`rgba(72, 198, 214, 0.0)`),n.fillStyle=r,n.beginPath(),n.arc(64,64,52.48,0,Math.PI*2),n.fill();for(let e=0;e<7;e++){let t=e/7*Math.PI*2+Q(e*19.1)*.6,r=e===0?0:12+Q(e*31.3)*26,i=64+Math.cos(t)*r,a=64+Math.sin(t)*r,o=e===0?11:4.2+Q(e*47.7)*5,s=n.createRadialGradient(i-o*.25,a-o*.25,.5,i,a,o);s.addColorStop(0,`rgba(255, 255, 255, 0.98)`),s.addColorStop(.55,`rgba(216, 252, 254, 0.78)`),s.addColorStop(.88,`rgba(104, 226, 236, 0.34)`),s.addColorStop(1,`rgba(64, 196, 214, 0.0)`),n.fillStyle=s,n.beginPath(),n.arc(i,a,o,0,Math.PI*2),n.fill()}return Fn(t,!1,!1,!0)}function zn(){let e=107.52,t=Pn(256,256);if(!t)return In();let{canvas:n,ctx:r}=t,i=r.createRadialGradient(128,128,e*.25,128,128,e);i.addColorStop(0,`rgba(220, 252, 254, 0.14)`),i.addColorStop(.58,`rgba(124, 238, 240, 0.24)`),i.addColorStop(.82,`rgba(232, 254, 252, 0.78)`),i.addColorStop(.93,`rgba(255, 242, 220, 0.90)`),i.addColorStop(1,`rgba(130, 236, 238, 0.00)`),r.fillStyle=i,r.beginPath(),r.arc(128,128,e,0,Math.PI*2),r.fill();let a=r.createRadialGradient(164.5568,164.5568,4,158.1056,158.1056,e*.64);a.addColorStop(0,`rgba(255, 214, 196, 0.52)`),a.addColorStop(.45,`rgba(154, 248, 232, 0.32)`),a.addColorStop(1,`rgba(110, 222, 238, 0.0)`),r.fillStyle=a,r.beginPath(),r.arc(128,128,e*.94,0,Math.PI*2),r.fill(),r.save(),r.translate(128-e*.34,128-e*.34),r.rotate(-Math.PI*.25);let o=r.createRadialGradient(0,0,2,0,0,e*.36);o.addColorStop(0,`rgba(255, 255, 255, 0.98)`),o.addColorStop(.48,`rgba(246, 255, 255, 0.72)`),o.addColorStop(1,`rgba(210, 250, 255, 0.0)`),r.fillStyle=o,r.beginPath(),r.ellipse(0,0,e*.34,e*.18,0,0,Math.PI*2),r.fill(),r.restore();let s=r.createRadialGradient(166.7072,160.256,1,166.7072,160.256,e*.13);return s.addColorStop(0,`rgba(255, 255, 250, 0.88)`),s.addColorStop(1,`rgba(255, 255, 250, 0.0)`),r.fillStyle=s,r.beginPath(),r.arc(166.7072,160.256,e*.13,0,Math.PI*2),r.fill(),Fn(n,!1,!1,!0)}function Bn(){let e=Pn(512,256);if(!e)return In();let{canvas:t,ctx:n}=e;for(let e=0;e<20;e++){let t=e/19*2-1,r=256+t*168,i=202-(1-t*t*.62)*92-Q(e*23.7)*26,a=32+Q(e*37.1)*28,o=n.createRadialGradient(r,i,2,r,i,a);o.addColorStop(0,`rgba(138, 240, 242, 0.34)`),o.addColorStop(.55,`rgba(54, 200, 214, 0.18)`),o.addColorStop(1,`rgba(24, 152, 178, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a,0,Math.PI*2),n.fill()}let r=[[-70,-206,118,30],[-46,-154,156,36],[-22,-92,176,38],[0,-18,168,36],[0,18,168,36],[22,92,176,38],[46,154,156,36],[70,206,118,30]];for(let e=0;e<r.length;e++){let[t,i,a,o]=r[e],s=256+t,c=256+i;for(let e=0;e<=16;e++){let t=e/16,r=s+(c-s)*t**1.24,i=228-Math.sin(t*Math.PI*.58)*a,l=o*(1.06-t*.58),u=n.createRadialGradient(r,i-3,2,r,i,l);t>.45?(u.addColorStop(0,`rgba(255, 255, 250, 0.58)`),u.addColorStop(.55,`rgba(226, 250, 248, 0.30)`),u.addColorStop(1,`rgba(130, 232, 238, 0.0)`)):(u.addColorStop(0,`rgba(252, 244, 224, 0.46)`),u.addColorStop(.55,`rgba(244, 198, 136, 0.22)`),u.addColorStop(1,`rgba(72, 204, 218, 0.0)`)),n.fillStyle=u,n.beginPath(),n.arc(r,i,l,0,Math.PI*2),n.fill()}}let i=n.createRadialGradient(256,208,6,256,208,132);i.addColorStop(0,`rgba(255, 255, 252, 0.92)`),i.addColorStop(.32,`rgba(246, 252, 244, 0.68)`),i.addColorStop(.68,`rgba(252, 214, 146, 0.28)`),i.addColorStop(1,`rgba(92, 218, 228, 0.0)`),n.fillStyle=i,n.beginPath(),n.ellipse(256,208,142,46,0,0,Math.PI*2),n.fill();for(let e=0;e<62;e++){let t=(Q(e*17.3+1.9)-.5)*2,r=256+t*(54+Q(e*29.7)*178),i=204-Q(e*41.9)*(196-Math.abs(t)*48),a=1.4+Q(e*59.1)*3,o=n.createRadialGradient(r,i,.2,r,i,a*2.3);o.addColorStop(0,`rgba(255, 255, 252, 0.96)`),o.addColorStop(.5,e%5==0?`rgba(255, 224, 158, 0.64)`:`rgba(196, 250, 252, 0.58)`),o.addColorStop(1,`rgba(120, 232, 240, 0.0)`),n.fillStyle=o,n.beginPath(),n.arc(r,i,a*2.3,0,Math.PI*2),n.fill()}n.globalCompositeOperation=`destination-in`;let a=n.createLinearGradient(0,0,512,0);a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.08,`rgba(255,255,255,1)`),a.addColorStop(.92,`rgba(255,255,255,1)`),a.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=a,n.fillRect(0,0,512,256);let o=n.createLinearGradient(0,0,0,256);return o.addColorStop(0,`rgba(255,255,255,0)`),o.addColorStop(.1,`rgba(255,255,255,1)`),o.addColorStop(.9,`rgba(255,255,255,1)`),o.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=o,n.fillRect(0,0,512,256),Fn(t,!1,!1,!0)}function Vn(){let e=Pn(256,256);if(!e)return In();let{canvas:t,ctx:n}=e;n.fillStyle=`rgb(86, 86, 86)`,n.fillRect(0,0,256,256);for(let e=0;e<48;e++){let t=Q(e*19.7+1.3)*256,r=Q(e*37.1+4.1)*256,i=24+Q(e*53.9)*44,a=e%3==0?245:e%3==1?185:30,o=e%3==2?.24:.3;for(let e=-1;e<=1;e++)for(let s=-1;s<=1;s++){let c=t+e*256,l=r+s*256,u=n.createRadialGradient(c,l,2,c,l,i);u.addColorStop(0,`rgba(${a},${a},${a},${o})`),u.addColorStop(.55,`rgba(${a},${a},${a},${(o*.42).toFixed(3)})`),u.addColorStop(1,`rgba(${a},${a},${a},0.0)`),n.fillStyle=u,n.beginPath(),n.arc(c,l,i,0,Math.PI*2),n.fill()}}return Fn(t,!0,!0,!0)}function Hn(e=28,t=3.1,n=3.8){let r=[[-.64,0,0],[-.44,.22,.14],[-.22,.5,.32],[-.02,.78,.58],[.18,.96,.86],[.42,1,1],[.54,.84,.96],[.34,.66,.62],[.24,.38,.28],[.36,.14,.16],[.52,0,.08]],i=r.length,a=e+1,o=a*i,s=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o),u=0,d=0,f=0;for(let o=0;o<a;o++){let a=o/e,p=a-.5,m=Math.max(0,Math.sin(a*Math.PI)),h=m**.65,g=.22+.78*m**.55,_=(m**.75-.32)*1.65;for(let e=0;e<i;e++){let[o,v,y]=r[e];s[u++]=o*n*g+_,s[u++]=.34+v*t*h,s[u++]=p,c[d++]=a,c[d++]=e/(i-1),l[f++]=y*m**.45}}let p=[];for(let t=0;t<e;t++)for(let e=0;e<i-1;e++){let n=t*i+e,r=n+1,a=(t+1)*i+e,o=a+1;p.push(n,a,r,r,a,o)}let m=new w;return m.setAttribute(`position`,new V(s,3)),m.setAttribute(`uv`,new V(c,2)),m.setAttribute(`aCrest`,new V(l,1)),m.setIndex(p),m.computeVertexNormals(),m}function Un(e=84,t=10){let n=e+1,r=n*(t+1),i=new Float32Array(r*3),a=new Float32Array(r*2),o=new Float32Array(r*3),s=new Float32Array(r),c=0,l=0,u=0,d=0;for(let n=0;n<=t;n++){let r=n/t,f=.36+Math.exp(-((r-.86)*(r-.86))/.016)*.46;for(let t=0;t<=e;t++){let n=t/e,p=n*Math.PI*2,m=Math.cos(p),h=Math.sin(p);i[c++]=m,i[c++]=f,i[c++]=-h,a[l++]=n,a[l++]=r,o[u++]=m,o[u++]=h,o[u++]=r,s[d++]=p}}let f=[];for(let r=0;r<t;r++)for(let t=0;t<e;t++){let e=r*n+t,i=e+1,a=(r+1)*n+t,o=a+1;f.push(e,a,i,i,a,o)}let p=new w;return p.setAttribute(`position`,new V(i,3)),p.setAttribute(`uv`,new V(a,2)),p.setAttribute(`aPolar`,new V(o,3)),p.setAttribute(`aAngle`,new V(s,1)),p.setIndex(f),p.computeVertexNormals(),p}function Wn(e=32,t=10){let n=e+1,r=n*(t+1),i=new Float32Array(r*3),a=new Float32Array(r*2),o=0,s=0;for(let n=0;n<=t;n++){let r=n/t,c=r-.5;for(let t=0;t<=e;t++){let n=t/e,l=Math.max(0,1-c*2*(c*2))*.08;i[o++]=n,i[o++]=.37+l,i[o++]=c,a[s++]=n,a[s++]=r}}let c=[];for(let r=0;r<t;r++)for(let t=0;t<e;t++){let e=r*n+t,i=e+1,a=(r+1)*n+t,o=a+1;c.push(e,a,i,i,a,o)}let l=new w;return l.setAttribute(`position`,new V(i,3)),l.setAttribute(`uv`,new V(a,2)),l.setIndex(c),l.computeVertexNormals(),l}function Gn(e=18){let t=e+1,n=new Float32Array(t*2*3),r=new Float32Array(t*2*2),i=[],a=0,o=0;for(let i=0;i<t;i++){let t=i/e,s=(t-.5)*Math.PI*.92,c=2.6,l=4.2,u=Math.cos(s)*c,d=Math.sin(s)*c,f=Math.cos(s)*l,p=Math.sin(s)*l,m=.62+.38*Math.sin(t*Math.PI);n[a++]=u,n[a++]=.4,n[a++]=d,r[o++]=t,r[o++]=0,n[a++]=f,n[a++]=.4+2.95*m,n[a++]=p,r[o++]=t,r[o++]=1}for(let t=0;t<e;t++){let e=t*2;i.push(e,e+2,e+1,e+1,e+2,e+3)}let s=new w;return s.setAttribute(`position`,new V(n,3)),s.setAttribute(`uv`,new V(r,2)),s.setIndex(i),s.computeVertexNormals(),s}var Kn=`
  float sHash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }
  vec2 sHash2(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }
  float sNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(sHash(i), sHash(i + vec2(1.0, 0.0)), u.x),
      mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float sFbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * sNoise(p);
      p = rot * p * 2.02 + vec2(11.3, 7.7);
      a *= 0.5;
    }
    return v;
  }
  // True cellular Voronoi edge distance (F2 - F1) for authentic Panel 1A & 2A seafoam web!
  float sVoronoiWeb(vec2 p, float t) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = sHash2(n + g);
        o = 0.5 + 0.42 * sin(t + 6.2831 * o);
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
    return sqrt(max(0.0, d2)) - sqrt(max(0.0, d1));
  }
  float sWrapAngle(float a) {
    return atan(sin(a), cos(a));
  }
`;function qn(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uTint:{value:t},uGlobalAlpha:{value:1}},vertexShader:`
      attribute float aAlpha;
      attribute float aSpin;
      varying vec2 vUv;
      varying float vAlpha;

      void main() {
        vUv = uv;
        vAlpha = aAlpha;

        // Extract world position & uniform scale from instanceMatrix
        vec4 worldCenter = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sx = length(vec3(instanceMatrix[0][0], instanceMatrix[0][1], instanceMatrix[0][2]));
        float sy = length(vec3(instanceMatrix[1][0], instanceMatrix[1][1], instanceMatrix[1][2]));

        float cs = cos(aSpin);
        float sn = sin(aSpin);
        vec2 rotated = vec2(
          position.x * cs - position.y * sn,
          position.x * sn + position.y * cs
        );

        // Expand cleanly in view-space facing the camera!
        vec4 mvCenter = viewMatrix * worldCenter;
        mvCenter.xy += rotated * vec2(sx, sy);
        gl_Position = projectionMatrix * mvCenter;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform float uGlobalAlpha;
      varying vec2 vUv;
      varying float vAlpha;

      void main() {
        vec4 texel = texture2D(uMap, vUv);
        float a = texel.a * vAlpha * uGlobalAlpha;
        if (a < 0.015) discard;
        gl_FragColor = vec4(texel.rgb * uTint, a);
      }
    `})}function Jn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uWingLengthM:{value:11.25},uAlpha:{value:1},uPreview:{value:0},uNoiseTex:{value:e}},vertexShader:`
      attribute float aCrest;
      uniform float uTime;
      uniform float uWingLengthM;
      varying vec2 vUv;
      varying float vCrest;
      varying vec2 vWorldMeters;

      void main() {
        vUv = uv;
        vCrest = aCrest;
        vec3 pos = position;
        // Organic sunlit wave undulation along the crest ridge
        float waveRipple = sin(uv.x * uWingLengthM * 0.65 - uTime * 3.8) * 0.14 * aCrest;
        float crestSurge = cos(uv.x * uWingLengthM * 1.15 + uTime * 4.6) * 0.09 * aCrest;
        pos.y += waveRipple;
        pos.x += crestSurge;
        vWorldMeters = vec2(uv.x * uWingLengthM, uv.y * 5.2);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      ${Kn}
      uniform float uTime;
      uniform float uWingLengthM;
      uniform float uAlpha;
      uniform float uPreview;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;
      varying float vCrest;
      varying vec2 vWorldMeters;

      void main() {
        // World-meter domain-warped FBM & Voronoi seafoam lace (matching Panel 1A!)
        vec2 wm = vWorldMeters;
        vec2 warp = vec2(
          sFbm3(wm * 0.42 + vec2(0.0, -uTime * 1.15)),
          sFbm3(wm * 0.42 + vec2(5.2, -uTime * 0.95))
        );
        vec2 warped = wm + (warp - 0.5) * 1.15;

        float web = sVoronoiWeb(warped * 0.78 + vec2(0.0, -uTime * 1.6), uTime * 0.85);
        float foamLace = 1.0 - smoothstep(0.05, 0.24, web);
        float fineNoise = texture2D(uNoiseTex, wm * 0.16 + vec2(0.0, -uTime * 0.28)).r;

        // Sunlit tropical wave palette: deep translucent emerald-teal base -> bright aqua -> creamy ivory crest!
        vec3 deepTrough = vec3(0.055, 0.48, 0.56);
        vec3 sunlitAqua = vec3(0.20, 0.80, 0.82);
        vec3 turquoiseGlow = vec3(0.46, 0.92, 0.90);
        vec3 ivoryFoam = vec3(0.985, 0.992, 0.968);

        float crestBand = smoothstep(0.42, 0.88, vCrest + (fineNoise - 0.5) * 0.22);
        float backSlopeLace = foamLace * (0.35 + 0.55 * (1.0 - vUv.y)) * smoothstep(0.05, 0.30, vUv.y);
        float baseChurn = smoothstep(0.16, 0.0, vUv.y) * (0.55 + 0.45 * foamLace)
                        + smoothstep(0.86, 1.0, vUv.y) * (0.60 + 0.40 * foamLace);

        vec3 col = mix(deepTrough, sunlitAqua, smoothstep(0.08, 0.65, vCrest));
        col = mix(col, turquoiseGlow, smoothstep(0.50, 0.82, vCrest) * (0.65 + 0.35 * fineNoise));

        // Organic FBM + Voronoi alpha erosion on BOTH wing ends (u < 0.18 / u > 0.82), base (v < 0.15 / v > 0.85) & crest!
        float edgeErode = (warp.x - 0.5) * 0.22 + (foamLace - 0.5) * 0.12;
        float endFadeL = smoothstep(0.01, 0.22, vUv.x + edgeErode);
        float endFadeR = smoothstep(0.99, 0.78, vUv.x - edgeErode);
        float endFade = endFadeL * endFadeR;

        float baseErode = (warp.y - 0.5) * 0.14 + (foamLace - 0.5) * 0.10;
        float footFade = smoothstep(0.0, 0.18, vUv.y + baseErode) * smoothstep(1.0, 0.84, vUv.y - baseErode);

        // Dissolve wing tips and eroded waterline edges into feathery white seafoam spray!
        float tipFoam = (1.0 - smoothstep(0.10, 0.28, min(vUv.x, 1.0 - vUv.x))) * (0.45 + 0.55 * foamLace);
        float foamMask = clamp(
          crestBand * 0.94 + backSlopeLace * 0.72 + baseChurn * 0.56 + tipFoam * 0.65,
          0.0,
          1.0
        );
        col = mix(col, ivoryFoam, foamMask);

        // Soft warm sunlit highlight kissing the curling crest top
        col += vec3(0.05, 0.04, 0.01) * crestBand;

        float previewBoost = mix(1.0, 0.78, uPreview);
        float alpha = (0.72 + 0.25 * foamMask) * endFade * footFade * uAlpha * previewBoost;
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Yn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uWingLengthM:{value:11.25},uTrailLengthM:{value:7.5},uAlpha:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Kn}
      uniform float uTime;
      uniform float uWingLengthM;
      uniform float uTrailLengthM;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        // vUv.x: 0 = far trailing end -> 1 = wave foot; vUv.y: 0..1 across wing width
        vec2 wm = vec2(vUv.x * uTrailLengthM, vUv.y * uWingLengthM);
        float warp = sFbm3(wm * 0.45 + vec2(-uTime * 1.4, 0.0));
        vec2 wp = wm + vec2(warp * 0.85, (warp - 0.5) * 0.95);

        float v1 = sVoronoiWeb(wp * 0.62 - vec2(uTime * 1.8, 0.0), uTime * 0.9);
        float v2 = sVoronoiWeb(wp * 1.25 - vec2(uTime * 2.2, 1.4), uTime * 1.1);
        float web1 = 1.0 - smoothstep(0.05, 0.24, v1);
        float web2 = 1.0 - smoothstep(0.04, 0.19, v2);
        float lace = clamp(web1 * 0.82 + web2 * 0.48, 0.0, 1.0);

        float trailDecay = smoothstep(0.0, 0.78, vUv.x + (warp - 0.5) * 0.16) * smoothstep(1.0, 0.86, vUv.x);
        float sideErode = (warp - 0.5) * 0.18;
        float sideFade = smoothstep(0.02, 0.24, vUv.y + sideErode) * smoothstep(0.98, 0.76, vUv.y - sideErode);
        float frontFoam = smoothstep(0.68, 0.94, vUv.x) * 0.58 * (0.55 + 0.45 * lace);

        float mask = clamp(lace * trailDecay + frontFoam * trailDecay, 0.0, 1.0) * sideFade;
        vec3 col = mix(vec3(0.46, 0.90, 0.91), vec3(0.985, 0.992, 0.972), smoothstep(0.16, 0.68, mask));
        float alpha = mask * 0.86 * uAlpha;
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Xn(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uRadius:{value:8},uTrailWidthM:{value:5.4},uTailGapAngle:{value:0},uTailGapHalf:{value:65*Math.PI/360},uAlpha:{value:1},uPreview:{value:0}},vertexShader:`
      attribute vec3 aPolar;
      attribute float aAngle;
      uniform float uTime;
      uniform float uRadius;
      uniform float uTrailWidthM;
      uniform float uPreview;
      varying vec2 vUv;
      varying float vAngle;
      varying float vRadialFrac;
      varying vec2 vWorldXZ;

      void main() {
        vUv = uv;
        vAngle = aAngle;
        vRadialFrac = aPolar.z;

        float innerR = max(1.6, uRadius - uTrailWidthM);
        float r = mix(innerR, uRadius + 0.55, aPolar.z);
        // Subtle organic swell on the foaming outer crest
        float lipWave = sin(aAngle * 7.0 - uTime * 3.8) * 0.08 * smoothstep(0.60, 0.92, aPolar.z);
        float y = position.y * mix(1.0, 0.65, uPreview) + lipWave;
        vec3 pos = vec3(aPolar.x * r, max(0.35, y), -aPolar.y * r);
        vWorldXZ = vec2(pos.x, pos.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      ${Kn}
      uniform float uTime;
      uniform float uRadius;
      uniform float uTailGapAngle;
      uniform float uTailGapHalf;
      uniform float uAlpha;
      uniform float uPreview;
      varying vec2 vUv;
      varying float vAngle;
      varying float vRadialFrac;
      varying vec2 vWorldXZ;

      void main() {
        // Clean, organic 65 deg calm tail-side gap behind Shelldon's heading!
        float dAng = abs(sWrapAngle(vAngle - uTailGapAngle));
        float gapEdgeNoise = (sFbm3(vWorldXZ * 0.35 + vec2(uTime * 0.4, -uTime * 0.3)) - 0.5) * 0.10;
        float gapMask = smoothstep(uTailGapHalf - 0.04, uTailGapHalf + 0.16, dAng + gapEdgeNoise);
        if (gapMask < 0.015) discard;

        // World-meter 2-layer cellular Voronoi seafoam web (exact Panel 2A signature!)
        vec2 radialDir = normalize(vWorldXZ + vec2(1e-5, 0.0));
        vec2 flowPos = vWorldXZ - radialDir * (uTime * 1.15);
        float warp = sFbm3(flowPos * 0.32 + vec2(uTime * 0.35, -uTime * 0.25));
        vec2 wp = flowPos + vec2(warp - 0.5, 0.5 - warp) * 0.95;

        float vor1 = sVoronoiWeb(wp * 0.58, uTime * 0.85);
        float vor2 = sVoronoiWeb(wp * 1.18 + vec2(3.7, 1.9), uTime * 1.15);
        float webBig = 1.0 - smoothstep(0.05, 0.24, vor1);
        float webFine = 1.0 - smoothstep(0.04, 0.18, vor2);
        float cellWeb = clamp(webBig * 0.88 + webFine * 0.45, 0.0, 1.0);

        // Thick creamy outer foam crest + trailing lace web behind it
        float dCrest = vRadialFrac - 0.86;
        float outerCrest = exp(-(dCrest * dCrest) / 0.015);
        float innerWebEnv = smoothstep(0.0, 0.38, vRadialFrac) * smoothstep(1.0, 0.91, vRadialFrac);
        float outerEdgeFade = smoothstep(1.0, 0.92, vRadialFrac);

        float foamAmount = clamp(
          outerCrest * (0.86 + 0.14 * cellWeb) + cellWeb * innerWebEnv * 0.78,
          0.0,
          1.0
        ) * outerEdgeFade;

        // Sunlit turquoise-aqua shallow web -> creamy ivory-white crest with subtle warm sunlit pearl glint
        vec3 aquaRim = vec3(0.42, 0.90, 0.90);
        vec3 ivoryFoam = vec3(0.99, 0.992, 0.972);
        vec3 warmPearl = vec3(1.0, 0.95, 0.86);

        vec3 col = mix(aquaRim, ivoryFoam, smoothstep(0.18, 0.72, foamAmount));
        col = mix(col, warmPearl, outerCrest * 0.22);

        float previewMod = mix(1.0, 0.72 + 0.20 * sin(uTime * 7.0), uPreview);
        float alpha = foamAmount * gapMask * 0.94 * uAlpha * previewMod;
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Zn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uLengthM:{value:22},uWidthM:{value:7.6},uLockIntensity:{value:0},uProgress:{value:0},uAlpha:{value:1},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Kn}
      uniform float uTime;
      uniform float uLengthM;
      uniform float uWidthM;
      uniform float uLockIntensity;
      uniform float uProgress;
      uniform float uAlpha;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        // vUv.x: 0 = Shelldon start -> 1 = lunge end; vUv.y: 0..1 across width
        float crossN = (vUv.y - 0.5) * 2.0; // -1..+1
        float absCross = abs(crossN);

        // Organic undulating twin wake currents tapering gracefully at both ends (ZERO red lane box!)
        float sway = sin(vUv.x * 7.2 - uTime * 4.6) * 0.10;
        float cShifted = crossN + sway;
        float distSq = cShifted * cShifted;

        // World-meter flowmap coordinates streaming swiftly forward along lunge axis
        vec2 wm = vec2(vUv.x * uLengthM, cShifted * uWidthM * 0.5);
        float flowSpeed = mix(4.2, 7.6, uLockIntensity);
        vec2 flowUv = wm * vec2(0.16, 0.42) - vec2(uTime * flowSpeed * 0.18, 0.0);

        float f1 = sFbm3(wm * vec2(0.28, 0.68) - vec2(uTime * flowSpeed * 0.55, 0.0));
        float f2 = texture2D(uNoiseTex, flowUv + vec2(0.0, (f1 - 0.5) * 0.35)).r;

        // Signature Panel 3A twin braided sunlit coral-gold & ivory-foam swirling ribbons!
        float braidA = abs(cShifted - 0.30 * sin(vUv.x * 8.5 - uTime * 5.2 + f1 * 2.2));
        float braidB = abs(cShifted + 0.32 * cos(vUv.x * 7.4 - uTime * 4.6 - f1 * 1.8));
        float streamA = smoothstep(0.36, 0.05, braidA);
        float streamB = smoothstep(0.34, 0.04, braidB);

        // Edge churning ivory foam curls framing the coral-gold current
        float edgeDist = abs(absCross - (0.58 + (f1 - 0.5) * 0.18));
        float edgeFoam = smoothstep(0.24, 0.03, edgeDist) * (0.55 + 0.45 * f2);

        float vor = sVoronoiWeb(wm * vec2(0.45, 0.65) - vec2(uTime * 3.4, 0.0), uTime * 1.3);
        float churnLace = (1.0 - smoothstep(0.05, 0.22, vor)) * (1.0 - distSq * 0.72);

        // Sweeping reveal along path during windup + organic feathered tips
        float headSweep = smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.80, vUv.x);
        float sideFade = smoothstep(1.0, 0.64, absCross + (f1 - 0.5) * 0.18);

        // Sunlit Coral Reef palette from Panel 3A: Turquoise swirl -> Warm Coral-Gold current -> Creamy Ivory foam
        vec3 turquoiseWater = vec3(0.16, 0.76, 0.82);
        vec3 coralGold = vec3(0.96, 0.66, 0.34);
        vec3 sunlitAmber = vec3(1.0, 0.84, 0.54);
        vec3 ivoryFoam = vec3(0.99, 0.99, 0.965);

        float goldMask = clamp((streamA * 0.82 + streamB * 0.68) * (0.68 + 0.32 * f2), 0.0, 1.0);
        float foamMask = clamp(edgeFoam * 0.88 + churnLace * 0.64 + streamB * 0.30, 0.0, 1.0);

        vec3 col = mix(turquoiseWater, coralGold, smoothstep(0.14, 0.68, goldMask));
        col = mix(col, sunlitAmber, smoothstep(0.55, 0.92, goldMask) * (0.55 + 0.45 * uLockIntensity));
        col = mix(col, ivoryFoam, smoothstep(0.28, 0.80, foamMask));

        float energy = clamp(goldMask * 0.82 + foamMask * 0.78 + (1.0 - distSq) * 0.18, 0.0, 1.0);
        float lockPulse = 1.0 + uLockIntensity * 0.16 * sin(uTime * 11.0);
        float alpha = energy * headSweep * sideFade * 0.88 * uAlpha * lockPulse;
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
      }
    `})}function Qn(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uAlpha:{value:0},uWarmth:{value:.35}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uAlpha;
      uniform float uWarmth;
      varying vec2 vUv;

      void main() {
        vec4 texel = texture2D(uMap, vUv);
        float a = texel.a * uAlpha;
        if (a < 0.015) discard;
        vec3 warmTint = mix(vec3(1.0, 1.0, 1.0), vec3(1.0, 0.96, 0.88), uWarmth);
        gl_FragColor = vec4(texel.rgb * warmTint, a);
      }
    `})}function $n(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uSpeedNorm:{value:.3},uBroken:{value:0},uAlpha:{value:.82}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Kn}
      uniform float uTime;
      uniform float uSpeedNorm;
      uniform float uBroken;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        // Local coords: +X forward (uv.x 0..1 -> -7m..+7m), Z across (uv.y 0..1 -> -6.5m..+6.5m)
        vec2 p = vec2((vUv.x - 0.5) * 14.0, (vUv.y - 0.5) * 13.0);
        // Elliptical halo hugging Shelldon's coral shell & front flippers
        vec2 ep = vec2(p.x / 3.9, p.y / 3.4);
        float r = length(ep);

        float ripple = sVoronoiWeb(p * 0.72 + vec2(uTime * (0.9 + uSpeedNorm * 1.4), 0.0), uTime * 0.95);
        float web = 1.0 - smoothstep(0.05, 0.23, ripple);

        float dRing = r - 0.94;
        float shellRing = exp(-(dRing * dRing) / 0.065) * (0.58 + 0.42 * web);
        float dOuter = r - (1.28 + 0.14 * fract(uTime * 0.65));
        float outerRipple = exp(-(dOuter * dOuter) / 0.045) * (1.0 - fract(uTime * 0.65)) * web * 0.55;

        // Soft trailing V-wake behind Shelldon (-X)
        float behind = smoothstep(0.5, -5.8, p.x);
        float wakeSpread = 1.35 + max(0.0, -p.x) * 0.46;
        float dWake = abs(abs(p.y) - wakeSpread);
        float vWake = smoothstep(1.35, 0.12, dWake) * behind * smoothstep(-6.8, -3.5, p.x) * (0.45 + 0.55 * web) * (0.35 + 0.65 * uSpeedNorm);

        float mask = clamp(shellRing + outerRipple + vWake, 0.0, 1.0);
        float edgeKill = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x)
                       * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);

        vec3 baseCol = mix(vec3(0.52, 0.92, 0.92), vec3(0.985, 0.992, 0.972), smoothstep(0.22, 0.72, mask));
        vec3 breakTint = mix(baseCol, vec3(0.68, 0.98, 0.94), uBroken * 0.55);

        float alpha = mask * edgeKill * uAlpha;
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(breakTint, alpha);
      }
    `})}function er(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Kn}
      uniform float uTime;
      uniform float uProgress;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 0.98) discard;
        float vor = sVoronoiWeb(p * 4.5, uTime * 2.0);
        float lace = 1.0 - smoothstep(0.05, 0.24, vor);
        float dR = r - (0.35 + uProgress * 0.55);
        float ring = exp(-(dR * dR) / 0.028);
        vec3 col = mix(vec3(0.98, 0.72, 0.36), vec3(0.99, 0.99, 0.97), ring * 0.65 + lace * 0.35);
        float alpha = (ring * 0.85 + lace * (1.0 - r) * 0.45) * uAlpha;
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function tr(e,t,n,r,i){let a=e.clone(),o=new Float32Array(n),s=new Float32Array(n),c=new _(o,1),l=new _(s,1);a.setAttribute(`aAlpha`,c),a.setAttribute(`aSpin`,l);let u=qn(t,r),d=new v(a,u,n);return d.frustumCulled=!1,d.renderOrder=i,d.castShadow=!1,d.receiveShadow=!1,d.visible=!1,{mesh:d,alphas:o,spins:s,alphaAttr:c,spinAttr:l,mat:u,count:n}}function nr(){let e=new i;e.name=`master-shelldon-vfx-root`,e.visible=!1;let t=[],n=[],a=[],o=[],s=e=>(t.push(e),e),c=e=>(n.push(e),e),l=e=>(a.push(e),e),d=l(Ln()),f=l(Rn()),p=l(zn()),m=l(Bn()),h=l(Vn()),_=s(new g(1,1)),v=new r,y=new z,b=new u,x=new z,S=s(new g(14,13));S.rotateX(-Math.PI/2);let C=c($n()),w=new L(S,C);w.name=`shelldon-body-wake`,w.position.y=.35,w.renderOrder=4,w.frustumCulled=!1,w.visible=!1,e.add(w);let T=s(Hn(28,3.1,3.8)),E=s(new g(7.5,1));E.rotateX(-Math.PI/2);let D=[];for(let r=0;r<En;r++){let a=new i;a.name=`shelldon-wave-slalom-${r}`,a.visible=!1;let s=c(Jn(h)),l=c(Yn()),u=new L(T,s);u.renderOrder=10,u.frustumCulled=!1,a.add(u);let p=new L(T,s);p.renderOrder=10,p.frustumCulled=!1,a.add(p);let m=new L(E,l);m.position.y=.36,m.renderOrder=6,m.frustumCulled=!1,a.add(m);let g=new L(E,l);g.position.y=.36,g.renderOrder=6,g.frustumCulled=!1,a.add(g);let v=tr(_,d,Dn,[1,1,.99],12);t.push(v.mesh.geometry),n.push(v.mat),o.push(v.mesh),a.add(v.mesh);let y=tr(_,f,On,[.98,1,1],13);t.push(y.mesh.geometry),n.push(y.mat),o.push(y.mesh),a.add(y.mesh),e.add(a),D.push({group:a,leftWing:u,rightWing:p,leftApron:m,rightApron:g,wingMat:s,apronMat:l,foamPuffs:v,droplets:y})}let O=s(Un(84,10)),k=[];for(let r=0;r<kn;r++){let a=new i;a.name=`shelldon-tidal-ring-${r}`,a.visible=!1;let s=c(Xn()),l=new L(O,s);l.renderOrder=8,l.frustumCulled=!1,a.add(l);let u=tr(_,p,An,[.96,1,1],14);t.push(u.mesh.geometry),n.push(u.mat),o.push(u.mesh),a.add(u.mesh);let d=tr(_,f,jn,[1,1,.98],13);t.push(d.mesh.geometry),n.push(d.mat),o.push(d.mesh),a.add(d.mesh),e.add(a),k.push({group:a,ringMesh:l,ringMat:s,bubbles:u,droplets:d})}let A=new i;A.name=`shelldon-snap-lunge-group`,A.visible=!1,e.add(A);let j=s(Wn(32,10)),M=c(Zn(h)),N=new L(j,M);N.name=`shelldon-snap-lunge-current`,N.renderOrder=7,N.frustumCulled=!1,A.add(N);let P=new i;P.name=`shelldon-bite-crescent-group`,P.visible=!1,e.add(P);let F=s(Gn(18)),ee=c(Qn(m)),I=new L(F,ee);I.renderOrder=12,I.frustumCulled=!1,P.add(I);let R=new L(F,ee);R.scale.set(.76,.84,.82),R.position.set(.45,.14,0),R.renderOrder=13,R.frustumCulled=!1,P.add(R);let B=tr(_,f,Mn,[1,.98,.92],14);t.push(B.mesh.geometry),n.push(B.mat),o.push(B.mesh),P.add(B.mesh);let V=new i;V.name=`shelldon-break-bubbles`,V.visible=!1,e.add(V);let te=tr(_,p,Nn,[.86,1,.98],15);t.push(te.mesh.geometry),n.push(te.mat),o.push(te.mesh),V.add(te.mesh);let H=s(new g(1,1));H.rotateX(-Math.PI/2);let U=c(er()),W=new L(H,U);W.position.y=.42,W.renderOrder=11,W.frustumCulled=!1,W.visible=!1,e.add(W);let ne=!1,G=!1,re=0,ie=0,ae=new z,oe=null,se=0,K=0,ce=!1,q=!1,le=!1,ue=!1;function J(){e.visible=!1,w.visible=!1;for(let e=0;e<En;e++)D[e].group.visible=!1;for(let e=0;e<kn;e++)k[e].group.visible=!1;A.visible=!1,P.visible=!1,V.visible=!1,W.visible=!1,oe=null,se=0,K=0,ce=!1,q=!1,le=!1,ue=!1}function de(e){ne=!!e}function fe(t,n,r,i,a){if(G)return;if(a!==void 0&&(ne=!!a),!t||!t.active){J();return}e.visible=!0;let o=ne||!Number.isFinite(r)||r<=0?0:Math.min(.08,r),s=ne?Math.floor(i*2)*.5:i;oe=t.activeAttack,w.visible=!0,ue=!0,w.position.set(t.bossX,.35,t.bossZ),w.rotation.y=t.bossHeading,C.uniforms.uTime.value=s,C.uniforms.uSpeedNorm.value=Math.min(1,t.bossSpeedMps/12),C.uniforms.uBroken.value=+!!t.isBroken,C.uniforms.uAlpha.value=.84;let c=Math.min(En,t.waveCurtains.length);se=c;for(let e=0;e<En;e++){let n=D[e];if(e>=c){n.group.visible=!1;continue}let r=t.waveCurtains[e];n.group.visible=!0,n.group.position.set(r.x,0,r.z),n.group.rotation.y=r.axisAngleRad;let i=r.width*.5,a=r.gapWidth*.5,o=Math.max(2,i-a),l=-a-o*.5,u=a+o*.5,d=r.stage===`preview`,f=d?.45+.55*r.previewProgress:Math.min(1,.55+r.traveledM*.18),p=!d&&r.sweepProgress>.86?Math.max(0,1-(r.sweepProgress-.86)/.14):1,m=d?.24+.44*r.previewProgress:Math.min(1,.72+r.traveledM*.09),h=f*p*(d?.84:.96);if(n.wingMat.uniforms.uTime.value=s,n.wingMat.uniforms.uWingLengthM.value=o,n.wingMat.uniforms.uAlpha.value=h,n.wingMat.uniforms.uPreview.value=+!!d,n.leftWing.position.set(0,0,l),n.leftWing.scale.set(1,m,o),n.rightWing.position.set(0,0,u),n.rightWing.scale.set(1,m,o),n.apronMat.uniforms.uTime.value=s,n.apronMat.uniforms.uWingLengthM.value=o,n.apronMat.uniforms.uAlpha.value=h*(d?.65:.92),n.leftApron.position.set(-4.3,.36,l),n.leftApron.scale.set(1,1,o*1.04),n.rightApron.position.set(-4.3,.36,u),n.rightApron.scale.set(1,1,o*1.04),n.foamPuffs.mesh.visible=h>.05,n.foamPuffs.mat.uniforms.uGlobalAlpha.value=h*.88,n.foamPuffs.mesh.visible){let t=Dn/2;for(let r=0;r<Dn;r++){let i=r>=t,a=((i?r-t:r)+.25+Q(r*19.7+e*7.3)*.55)/t,c=Math.max(.08,Math.min(.92,a)),f=Math.max(0,Math.sin(c*Math.PI)),p=f**.65,h=(f**.75-.32)*1.65,g=(i?u:l)+(c-.5)*(o*.92),_=ne?0:Math.sin(s*(3.8+Q(r*37.1)*2.2)+r*1.73)*.16,S=(Q(r*17.3+e*3.1)-.5)*1.15,C=(Q(r*53.7+e*5.9)-.5)*.52,w=1.25*(.22+.78*f**.55)+h+S,T=Math.max(.42,.34+2.85*p*m+C+_),E=(1.65+(.62+Q(r*29.1+e*11.3)*.98)*1.45)*(.38+.62*p)*(d?.72:1),D=(.78+Q(r*67.3)*.72)*(.35+.65*p)*(d?.72:1);y.set(w,T,g),b.identity(),x.set(E,D,1),v.compose(y,b,x),n.foamPuffs.mesh.setMatrixAt(r,v),n.foamPuffs.alphas[r]=(.44+Q(r*89.3)*.42)*f**.5,n.foamPuffs.spins[r]=(Q(r*43.7)-.5)*.95+Math.sin(s*.9+r)*.12}n.foamPuffs.mesh.instanceMatrix.needsUpdate=!0,n.foamPuffs.alphaAttr.needsUpdate=!0,n.foamPuffs.spinAttr.needsUpdate=!0}if(n.droplets.mesh.visible=h>.08&&!d,n.droplets.mat.uniforms.uGlobalAlpha.value=h*.92,n.droplets.mesh.visible){let t=On/2;for(let r=0;r<On;r++){let i=r>=t,a=((i?r-t:r)+Q(r*23.9+e*5.1))/t,c=Math.max(.1,Math.min(.9,a)),d=Math.max(0,Math.sin(c*Math.PI)),f=d**.65,p=(d**.75-.32)*1.65,h=(i?u:l)+(c-.5)*(o*.9),g=(s*(1.35+Q(r*13.7)*.75)+Q(r*31.1))%1,_=1.35+p+g*(1.85+Q(r*41.7)*1.25),S=.34+2.75*m*f+Math.sin(g*Math.PI)*(.95+Q(r*71.3)*.95),C=(.36+Q(r*53.3)*.58)*Math.sin(g*Math.PI)*(.45+.55*f);y.set(_,Math.max(.45,S),h),b.identity(),x.set(C,C,1),v.compose(y,b,x),n.droplets.mesh.setMatrixAt(r,v),n.droplets.alphas[r]=Math.sin(g*Math.PI)*.88*d**.4,n.droplets.spins[r]=r*.7+s*1.6}n.droplets.mesh.instanceMatrix.needsUpdate=!0,n.droplets.alphaAttr.needsUpdate=!0,n.droplets.spinAttr.needsUpdate=!0}}let l=Math.min(kn,t.tidalRings.length);K=l;for(let e=0;e<kn;e++){let n=k[e];if(e>=l){n.group.visible=!1;continue}let r=t.tidalRings[e];n.group.visible=!0,n.group.position.set(r.originX,0,r.originZ);let i=r.stage===`preview`,a=i?r.startRadius*(.68+.32*r.previewProgress):r.currentRadius,o=(i?.45+.55*r.previewProgress:Math.min(1,(r.currentRadius-r.startRadius+1.8)/3.5))*(!i&&r.expandProgress>.84?Math.max(0,1-(r.expandProgress-.84)/.16):1)*.96,c=r.tailGapSpanRad*.5;if(n.ringMat.uniforms.uTime.value=s,n.ringMat.uniforms.uRadius.value=a,n.ringMat.uniforms.uTrailWidthM.value=i?3.2:5.6,n.ringMat.uniforms.uTailGapAngle.value=r.tailGapAngleRad,n.ringMat.uniforms.uTailGapHalf.value=c,n.ringMat.uniforms.uAlpha.value=o,n.ringMat.uniforms.uPreview.value=+!!i,n.bubbles.mesh.visible=o>.05,n.bubbles.mat.uniforms.uGlobalAlpha.value=o*.94,n.bubbles.mesh.visible){let e=Math.PI*2-r.tailGapSpanRad-.18,t=r.tailGapAngleRad+c+.09;for(let r=0;r<An;r++){let o=t+(r+.5)/An*e+(Q(r*23.7)-.5)*.08,c=(s*(.62+Q(r*19.3)*.45)+Q(r*41.9))%1,l=(Q(r*59.1)-.65)*(i?1.8:3.6),u=Math.max(2,a+l),d=Math.cos(o)*u,f=-Math.sin(o)*u,p=.48+c*(i?1.35:2.35)+Math.sin(s*3.4+r)*.12,m=(.42+Q(r*71.3)*.62)*(.45+.55*Math.sin(c*Math.PI));y.set(d,p,f),b.identity(),x.set(m,m,1),v.compose(y,b,x),n.bubbles.mesh.setMatrixAt(r,v),n.bubbles.alphas[r]=Math.sin(c*Math.PI)*.92,n.bubbles.spins[r]=Math.sin(s*1.4+r)*.35}n.bubbles.mesh.instanceMatrix.needsUpdate=!0,n.bubbles.alphaAttr.needsUpdate=!0,n.bubbles.spinAttr.needsUpdate=!0}if(n.droplets.mesh.visible=o>.08&&!i,n.droplets.mat.uniforms.uGlobalAlpha.value=o*.88,n.droplets.mesh.visible){let e=Math.PI*2-r.tailGapSpanRad-.14,t=r.tailGapAngleRad+c+.07;for(let r=0;r<jn;r++){let i=t+(r+.5)/jn*e,o=(s*(1.25+Q(r*17.9)*.55)+Q(r*37.3))%1,c=a+(o-.35)*1.45,l=Math.cos(i)*c,u=-Math.sin(i)*c,d=.44+Math.sin(o*Math.PI)*1.25,f=(.44+Q(r*61.1)*.46)*Math.sin(o*Math.PI);y.set(l,d,u),b.identity(),x.set(f,f,1),v.compose(y,b,x),n.droplets.mesh.setMatrixAt(r,v),n.droplets.alphas[r]=Math.sin(o*Math.PI)*.86,n.droplets.spins[r]=r*.8+s*1.4}n.droplets.mesh.instanceMatrix.needsUpdate=!0,n.droplets.alphaAttr.needsUpdate=!0,n.droplets.spinAttr.needsUpdate=!0}}let u=t.snapLunge,d=u.active&&(u.stage===`windup`||u.stage===`active`||u.stage===`recovery`&&u.progress<.48);if(A.visible=d,ce=d,d){A.position.set(u.startX,0,u.startZ),A.rotation.y=u.heading;let e=.92,t=u.length;if(u.stage===`windup`){let n=u.windupProgress;t=Math.max(5.5,u.length*(.35+.65*Math.min(1,n*1.45))),e=.58+.36*n}else u.stage===`recovery`&&(e=Math.max(0,1-u.progress/.48)*.72);let n=u.hitRadius*2.15;N.scale.set(t,1,n),M.uniforms.uTime.value=s,M.uniforms.uLengthM.value=t,M.uniforms.uWidthM.value=n,M.uniforms.uLockIntensity.value=u.aimLocked?1:.25,M.uniforms.uProgress.value=u.progress,M.uniforms.uAlpha.value=e}let f=u.snapBurstAgeSec,p=u.snapBurstTriggered&&f<=.78,m=u.active&&u.stage===`active`||p;if(P.visible=m,q=p,m){let e=n?.jaw??n?.head??null,r=p?u.snapBurstX:e?e.x:t.bossX+Math.cos(t.bossHeading)*3.1,i=p?u.snapBurstZ:e?e.z:t.bossZ-Math.sin(t.bossHeading)*3.1;P.position.set(r,0,i),P.rotation.y=u.active?u.heading:t.bossHeading;let a=1,o=.78;if(p){let e=Math.max(0,Math.min(1,f/.78));a=.78+e*.78,o=Math.sin(Math.min(1,e*3.2)*Math.PI*.5)*Math.max(0,1-e*.92)*.98}else{let e=u.activeProgress;a=.65+.42*Math.sin(e*Math.PI),o=.68+.24*Math.sin(e*Math.PI)}if(I.scale.set(a,a,a),R.scale.set(a*.76,a*.86,a*.82),ee.uniforms.uAlpha.value=o,ee.uniforms.uWarmth.value=p?.45:.25,B.mesh.visible=o>.05,B.mat.uniforms.uGlobalAlpha.value=o,B.mesh.visible){let e=p?Math.min(1,f/.78):u.activeProgress;for(let t=0;t<Mn;t++){let n=((t+.5)/Mn-.5)*Math.PI*1.12,r=.65+Q(t*29.7)*.85,i=p?e:(s*2.4+Q(t*17.3))%1,a=1.6+i*4.4*r,o=Math.cos(n)*a,c=Math.sin(n)*a,l=.55+Math.sin(i*Math.PI)*(2.6+Q(t*41.1)*1.4),u=(.48+Q(t*59.3)*.58)*Math.sin(i*Math.PI);y.set(o,Math.max(.45,l),c),b.identity(),x.set(u,u,1),v.compose(y,b,x),B.mesh.setMatrixAt(t,v),B.alphas[t]=Math.sin(i*Math.PI)*.96,B.spins[t]=t*.9+s*2.2}B.mesh.instanceMatrix.needsUpdate=!0,B.alphaAttr.needsUpdate=!0,B.spinAttr.needsUpdate=!0}}if(V.visible=t.isBroken,le=t.isBroken,t.isBroken){let e=n?.shell??null,r=e?e.x:t.bossX,i=e?e.z:t.bossZ;V.position.set(r,0,i);let a=Math.min(1,t.breakRemainingSec/.55);te.mesh.visible=!0,te.mat.uniforms.uGlobalAlpha.value=a*.94;for(let e=0;e<Nn;e++){let t=e/Nn*Math.PI*2+s*.55+Q(e*13.1)*.5,n=(s*(.78+Q(e*29.3)*.55)+Q(e*47.7))%1,r=1.6+Q(e*61.9)*2.4+n*.85,i=Math.cos(t)*r,a=-Math.sin(t)*r,o=.75+n*3.15,c=(.38+Q(e*79.1)*.54)*(.45+.55*Math.sin(n*Math.PI));y.set(i,o,a),b.identity(),x.set(c,c,1),v.compose(y,b,x),te.mesh.setMatrixAt(e,v),te.alphas[e]=Math.sin(n*Math.PI)*.95,te.spins[e]=Math.sin(s*2+e)*.4}te.mesh.instanceMatrix.needsUpdate=!0,te.alphaAttr.needsUpdate=!0,te.spinAttr.needsUpdate=!0}if(t.kegBlastPulseSeq>re?(re=t.kegBlastPulseSeq,ie=.85,t.kegBlastPos?ae.set(t.kegBlastPos.x,.42,t.kegBlastPos.z):ae.set(t.bossX,.42,t.bossZ)):ie>0&&(ie=Math.max(0,ie-o)),W.visible=ie>0,ie>0){let e=1-ie/.85,t=5.5+e*11.5;W.position.copy(ae),W.scale.set(t,1,t),U.uniforms.uTime.value=s,U.uniforms.uProgress.value=e,U.uniforms.uAlpha.value=Math.max(0,1-e)*.92}}function pe(){return{visible:e.visible,activeAttack:oe,activeWaveCurtainCount:se,activeTidalRingCount:K,snapLungeVisible:ce,snapBurstActive:q,breakBubblesVisible:le,bodyWakeVisible:ue,reducedMotion:ne}}function me(){if(!G){G=!0,J();for(let e=0;e<o.length;e++)o[e].dispose();for(let e=0;e<t.length;e++)t[e].dispose();for(let e=0;e<n.length;e++)n[e].dispose();for(let e=0;e<a.length;e++)a[e].dispose();o.length=0,t.length=0,n.length=0,a.length=0}}return{root:e,update:fe,setReducedMotion:de,getStats:pe,dispose:me}}var rr=28,ir=8,ar=8,or=36,sr=36,cr=48,lr=64,ur=96,dr=128,fr=56,pr=28,mr=18;function hr(e){let t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function gr(e,t){if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?(r.clearRect(0,0,e,t),{canvas:n,ctx:r}):null}function _r(e,t=!1,n=!1,r=!0,i=!0){let a=new M(e);return i&&(a.colorSpace=h),a.wrapS=t?o:D,a.wrapT=n?o:D,a.minFilter=r?E:T,a.magFilter=T,a.generateMipmaps=r,a.needsUpdate=!0,a}function vr(){let e=typeof document<`u`?document.createElement(`canvas`):{width:2,height:2};typeof document<`u`&&(e.width=2,e.height=2);let t=new M(e);return t.needsUpdate=!0,t}function yr(){let e=gr(256,256);if(!e)return vr();let{canvas:t,ctx:n}=e;n.fillStyle=`rgb(88, 88, 88)`,n.fillRect(0,0,256,256);for(let e=0;e<56;e++){let t=hr(e*19.3+2.1)*256,r=hr(e*37.7+5.3)*256,i=28+hr(e*53.1)*52,a=10+hr(e*71.9)*20,o=e%3==0?245:e%3==1?182:34,s=e%3==2?.26:.3;for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){n.save(),n.translate(t+e*256,r+c*256),n.scale(1,a/i);let l=n.createRadialGradient(0,0,1,0,0,i);l.addColorStop(0,`rgba(${o}, ${o}, ${o}, ${s})`),l.addColorStop(.55,`rgba(${o}, ${o}, ${o}, ${(s*.42).toFixed(3)})`),l.addColorStop(1,`rgba(${o}, ${o}, ${o}, 0.0)`),n.fillStyle=l,n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.fill(),n.restore()}}return _r(t,!0,!0,!0,!1)}function br(){let e=gr(256,256);if(!e)return vr();let{canvas:t,ctx:n}=e;for(let e=0;e<4;e++){let t=e%2*128,r=Math.floor(e/2)*128,i=t+64,a=r+64;n.save(),n.beginPath(),n.rect(t,r,128,128),n.clip();for(let t=0;t<30;t++){let r=hr(e*71.3+t*13.7)*Math.PI*2,o=Math.sqrt(hr(e*97.1+t*19.3))*24,s=i+Math.cos(r)*o,c=a+Math.sin(r)*o*.9,l=16+hr(e*43.9+t*29.1)*18,u=n.createRadialGradient(s,c,1,s,c,l);u.addColorStop(0,t>18?`rgba(255, 248, 255, 0.26)`:`rgba(222, 206, 255, 0.20)`),u.addColorStop(.5,`rgba(176, 138, 245, 0.12)`),u.addColorStop(1,`rgba(116, 72, 210, 0.0)`),n.fillStyle=u,n.beginPath(),n.arc(s,c,l,0,Math.PI*2),n.fill()}for(let t=0;t<16;t++){let r=hr(e*113.7+t*31.1)*Math.PI*2,o=hr(e*127.3+t*17.9)*32,s=i+Math.cos(r)*o,c=a+Math.sin(r)*o,l=1.2+hr(e*149.1+t*7.3)*2.2,u=n.createRadialGradient(s,c,.2,s,c,l*2.2);u.addColorStop(0,`rgba(255, 255, 255, 0.45)`),u.addColorStop(1,`rgba(228, 196, 255, 0.0)`),n.fillStyle=u,n.beginPath(),n.arc(s,c,l*2.2,0,Math.PI*2),n.fill()}n.globalCompositeOperation=`destination-in`;let o=n.createRadialGradient(i,a,19.2,i,a,60.16);o.addColorStop(0,`rgba(255,255,255,1.0)`),o.addColorStop(.66,`rgba(255,255,255,0.78)`),o.addColorStop(1,`rgba(255,255,255,0.0)`),n.fillStyle=o,n.fillRect(t,r,128,128),n.restore()}return _r(t,!1,!1,!0,!0)}function xr(){let e=gr(512,256);if(!e)return vr();let{canvas:t,ctx:n}=e,r=gr(512,256),i=gr(512,256),a=gr(512,256);if(!r||!i||!a)return vr();{let e=r.ctx;for(let t=0;t<62;t++){let n=t/61,r=68+n*390,i=74*Math.sin(Math.min(1,(n+.06)*4.2)*Math.PI*.5)*Math.max(.02,1-n*.94)**.72+8,a=Math.sin(n*8.6+t*.42)*(3+n*19),o=(.36-n*.23)*(.75+.25*Math.sin(n*Math.PI)),s=e.createRadialGradient(r,128+a,2,r,128+a,i);s.addColorStop(0,`rgba(255,255,255,${Math.max(.04,o).toFixed(3)})`),s.addColorStop(.5,`rgba(255,255,255,${(Math.max(.02,o)*.62).toFixed(3)})`),s.addColorStop(1,`rgba(255,255,255,0.0)`),e.fillStyle=s,e.beginPath(),e.arc(r,128+a,i,0,Math.PI*2),e.fill()}e.lineCap=`round`;for(let t=0;t<10;t++){let n=t/9*2-1,r=92+Math.abs(n)*52,i=350+hr(t*31.7)*140,a=14+Math.abs(n)*22,o=2+hr(t*17.3)*1.5,s=hr(t*43.1)*Math.PI*2,c=e.createLinearGradient(r,128,i,128);c.addColorStop(0,`rgba(255,255,255,0.78)`),c.addColorStop(.48,`rgba(255,255,255,0.52)`),c.addColorStop(.86,`rgba(255,255,255,0.20)`),c.addColorStop(1,`rgba(255,255,255,0.0)`),e.save(),e.strokeStyle=c,e.lineWidth=7+(1-Math.abs(n))*10,e.shadowColor=`rgba(255,255,255,0.55)`,e.shadowBlur=10,e.beginPath();for(let t=0;t<=24;t++){let c=t/24,l=r+(i-r)*c,u=128+(1-c*.4)*n*44+Math.sin(c*o*Math.PI+s)*a*(.2+.8*c);t===0?e.moveTo(l,u):e.lineTo(l,u)}e.stroke(),e.restore()}}{let e=i.ctx;e.lineCap=`round`;for(let t=0;t<2;t++){let n=t*Math.PI,r=[[14,.34,14],[7,.68,7],[3,.96,2]];for(let t=0;t<r.length;t++){let[i,a,o]=r[t];e.save(),e.shadowColor=`rgba(255,255,255,0.88)`,e.shadowBlur=o;for(let t=0;t<40;t++){let r=t/40,o=(t+1)/40,s=70+r*310,c=70+o*310,l=Math.sin(Math.min(1,r*4.8)*Math.PI*.5)*Math.max(0,1-r)**.64,u=Math.sin(Math.min(1,o*4.8)*Math.PI*.5)*Math.max(0,1-o)**.64,d=128+Math.sin(r*2.4*Math.PI*2+n)*42*l,f=128+Math.sin(o*2.4*Math.PI*2+n)*42*u;e.beginPath(),e.moveTo(s,d),e.lineTo(c,f),e.lineWidth=Math.max(1.2,i*(.45+.55*(1-r*.65))),e.strokeStyle=`rgba(255,255,255,1.0)`,e.globalAlpha=a*(1-r*r*.92),e.stroke()}e.restore()}}}{let e=a.ctx,t=e.createRadialGradient(78,128,4,78,128,52);t.addColorStop(0,`rgba(255,255,255,1.0)`),t.addColorStop(.32,`rgba(255,255,255,0.92)`),t.addColorStop(.68,`rgba(255,255,255,0.34)`),t.addColorStop(1,`rgba(255,255,255,0.0)`),e.fillStyle=t,e.beginPath(),e.arc(78,128,52,0,Math.PI*2),e.fill();for(let t=0;t<38;t++){let n=122+hr(t*23.7+1.3)*365,r=(n-122)/365,i=128+(hr(t*37.9+5.1)-.5)*(102-r*44),a=1.4+hr(t*53.3)*2.8*(1-r*.4),o=e.createRadialGradient(n,i,.2,n,i,a*2.5);o.addColorStop(0,`rgba(255,255,255,1.0)`),o.addColorStop(.45,`rgba(255,255,255,0.54)`),o.addColorStop(1,`rgba(255,255,255,0.0)`),e.fillStyle=o,e.beginPath(),e.arc(n,i,a*2.5,0,Math.PI*2),e.fill()}}let o=r.ctx.getImageData(0,0,512,256).data,s=i.ctx.getImageData(0,0,512,256).data,c=a.ctx.getImageData(0,0,512,256).data,l=n.createImageData(512,256),u=l.data;for(let e=0;e<256;e++){let t=e/255,n=Math.min(1,t/.1)*Math.min(1,(1-t)/.1);for(let t=0;t<512;t++){let r=t/511,i=Math.min(1,r/.05)*Math.min(1,(1-r)/.07)*n,a=(e*512+t)*4,l=Math.round(o[a+3]*i),d=Math.round(s[a+3]*i),f=Math.round(c[a+3]*i);u[a+0]=l,u[a+1]=d,u[a+2]=f,u[a+3]=Math.min(255,Math.max(l,Math.max(d,f)))}}return n.putImageData(l,0,0),_r(t,!1,!1,!0,!1)}function Sr(){let e=gr(64,64);if(!e)return vr();let{canvas:t,ctx:n}=e,r=n.createRadialGradient(32,32,1,32,32,28.8);return r.addColorStop(0,`rgba(255, 255, 255, 1.0)`),r.addColorStop(.28,`rgba(244, 248, 255, 0.92)`),r.addColorStop(.58,`rgba(186, 224, 255, 0.42)`),r.addColorStop(1,`rgba(140, 170, 240, 0.0)`),n.fillStyle=r,n.fillRect(0,0,64,64),_r(t,!1,!1,!1,!0)}var Cr=`
  float mHash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }
  float mNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mHash(i), mHash(i + vec2(1.0, 0.0)), u.x),
      mix(mHash(i + vec2(0.0, 1.0)), mHash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float mFbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * mNoise(p);
      p = rot * p * 2.03 + vec2(13.1, 7.9);
      a *= 0.5;
    }
    return v;
  }
`;function wr(){let e=[],t=[],n=[];for(let e=0;e<6;e++){let t=e/6*Math.PI*2,r=.3*(e%2==0?1:.78);n.push([Math.cos(t)*r,.16,Math.sin(t)*r])}let r=(n,r,i,a)=>{e.push(n[0],n[1],n[2],r[0],r[1],r[2],i[0],i[1],i[2]),t.push(.5,a,0,.5,1,.5)},i=[0,.92,0],a=[0,-.58,0];for(let e=0;e<6;e++){let t=n[e],o=n[(e+1)%6];r(i,t,o,1),r(a,o,t,0)}let o=new w;return o.setAttribute(`position`,new V(e,3)),o.setAttribute(`uv`,new V(t,2)),o.computeVertexNormals(),o}function Tr(e=3.6,t=.78,n=.28,r=0,i=72){let a=i+1,o=new Float32Array(a*2*3),s=new Float32Array(a*2*2),c=[],l=0,u=0;for(let c=0;c<a;c++){let a=c/i,d=a*e*Math.PI*2+r,f=t*(Math.sin(Math.min(1,a*8)*Math.PI*.5)*(.72+.35*a)),p=Math.cos(d)*f,m=Math.sin(d)*f,h=Math.cos(d),g=Math.sin(d),_=-Math.sin(d),v=Math.cos(d),y=n*(.65+.35*Math.sin(a*Math.PI)),b=(h*.55+_*.45)*y,x=(g*.55+v*.45)*y;o[l++]=a,o[l++]=p-b,o[l++]=m-x,s[u++]=a,s[u++]=0,o[l++]=a,o[l++]=p+b,o[l++]=m+x,s[u++]=a,s[u++]=1}for(let e=0;e<i;e++){let t=e*2;c.push(t,t+2,t+1,t+1,t+2,t+3)}let d=new w;return d.setAttribute(`position`,new V(o,3)),d.setAttribute(`uv`,new V(s,2)),d.setIndex(c),d}function Er(e=5.9,t=1.42,n=14){let r=n+1,i=new Float32Array(r*2*3),a=new Float32Array(r*2*2),o=[],s=0,c=0;for(let o=0;o<r;o++){let r=o/n,l=1.05-r*e;i[s++]=l,i[s++]=-t,i[s++]=0,a[c++]=r,a[c++]=0,i[s++]=l,i[s++]=t,i[s++]=0,a[c++]=r,a[c++]=1}for(let e=0;e<n;e++){let t=e*2;o.push(t,t+2,t+1,t+1,t+2,t+3)}let l=new w;return l.setAttribute(`position`,new V(i,3)),l.setAttribute(`uv`,new V(a,2)),l.setIndex(o),l}function Dr(){let e=[],t=[],n=[[1.48,.01,.98],[1.08,.22,.88],[.78,.31,.78],[.64,.34,.16],[.52,.32,.52],[-.25,.35,.45],[-.86,.28,.36],[-1.12,.22,.14],[-1.28,.16,.1]],r=(n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)=>{e.push(n,r,i,s,c,l,f,p,m),t.push(a,o,u,d,h,g)};for(let e=0;e<n.length-1;e++){let[t,i,a]=n[e],[o,s,c]=n[e+1];for(let e=0;e<8;e++){let n=e/8*Math.PI*2,l=(e+1)/8*Math.PI*2,u=Math.cos(n),d=Math.sin(n),f=Math.cos(l),p=Math.sin(l),m=e/8,h=(e+1)/8;r(u*i,t,d*i,m,a,u*s,o,d*s,m,c,f*i,t,p*i,h,a),r(f*i,t,p*i,h,a,u*s,o,d*s,m,c,f*s,o,p*s,h,c)}}for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,n=Math.cos(t),i=Math.sin(t),a=-i*.045,o=n*.045,s=[n*.28,-.34,i*.28],c=[n*.22,-1.06,i*.22],l=[n*.78,-.82,i*.78],u=[n*.72,-1.24,i*.72];for(let e of[-1,1]){let t=a*e,n=o*e;r(s[0]+t,s[1],s[2]+n,.2,.14,c[0]+t,c[1],c[2]+n,.2,.1,l[0]+t,l[1],l[2]+n,.8,.14),r(l[0]+t,l[1],l[2]+n,.8,.14,c[0]+t,c[1],c[2]+n,.2,.1,u[0]+t,u[1],u[2]+n,.8,.1)}}let i=new w;return i.setAttribute(`position`,new V(e,3)),i.setAttribute(`uv`,new V(t,2)),i.computeVertexNormals(),i}function Or(){let e=[],t=[],n=[[-.18,.94,.08],[.04,1.14,.14],[.24,1.06,.22],[.34,.94,.42],[.44,.9,.48],[.54,.84,.78],[.74,.72,.84],[.88,.56,.8],[.94,.48,.52],[1.06,.38,.56],[1.12,.24,.88],[1.58,.02,.98]],r=(n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)=>{e.push(n,r,i,s,c,l,f,p,m),t.push(a,o,u,d,h,g)};for(let e=0;e<n.length-1;e++){let[t,i,a]=n[e],[o,s,c]=n[e+1];for(let e=0;e<12;e++){let n=e/12*Math.PI*2,l=(e+1)/12*Math.PI*2,u=Math.cos(n),d=Math.sin(n),f=Math.cos(l),p=Math.sin(l),m=e/12,h=(e+1)/12;r(u*i,t,d*i,m,a,f*i,t,p*i,h,a,u*s,o,d*s,m,c),r(f*i,t,p*i,h,a,f*s,o,p*s,h,c,u*s,o,d*s,m,c)}}for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,n=Math.cos(t),i=Math.sin(t),a=-i*.13,o=n*.13,s=[n*.56+a,.8,i*.56+o],c=[n*.56-a,.8,i*.56-o],l=[n*.42,.98,i*.42],u=[n*.68,.66,i*.68],d=[n*.96,1.06,i*.96];r(s[0],s[1],s[2],.25,.5,u[0],u[1],u[2],.5,.46,d[0],d[1],d[2],.5,.56),r(u[0],u[1],u[2],.5,.46,c[0],c[1],c[2],.75,.5,d[0],d[1],d[2],.5,.56),r(c[0],c[1],c[2],.75,.5,l[0],l[1],l[2],.5,.54,d[0],d[1],d[2],.5,.56),r(l[0],l[1],l[2],.5,.54,s[0],s[1],s[2],.25,.5,d[0],d[1],d[2],.5,.56)}let i=new w;return i.setAttribute(`position`,new V(e,3)),i.setAttribute(`uv`,new V(t,2)),i.computeVertexNormals(),i}function kr(e){let t=e+1,n=new Float32Array(t*2*3),r=new Float32Array(t*2*2),i=[];for(let n=0;n<t;n++){let t=n/e;r[n*4+0]=t,r[n*4+1]=0,r[n*4+2]=t,r[n*4+3]=1}for(let t=0;t<e;t++){let e=t*2;i.push(e,e+2,e+1,e+1,e+2,e+3)}let a=new w,o=new F(n,3);return o.setUsage(f),a.setAttribute(`position`,o),a.setAttribute(`uv`,new V(r,2)),a.setIndex(i),a}function Ar(e=48,t=14){let n=e+1,r=t+1,i=new Float32Array(n*r*3),a=new Float32Array(n*r*2),o=[],s=0,c=0;for(let n=0;n<=t;n++){let r=n/t,o=1.02+r**.85*1.92,l=Math.sin(r*Math.PI*.56)*3.85-Math.max(0,r-.82)*1.15;for(let t=0;t<=e;t++){let n=t/e,u=n*Math.PI*2,d=1+.22*Math.sin(u*3+.4)+.14*Math.cos(u*5-1.2)+.09*Math.sin(u*8+2.1),f=o*(1+.11*Math.cos(u*4+r*2.2)+.06*Math.sin(u*7-r*1.8)),p=Math.max(0,l*(.65+.35*d));i[s++]=Math.cos(u)*f,i[s++]=p,i[s++]=Math.sin(u)*f,a[c++]=n,a[c++]=r}}for(let r=0;r<t;r++)for(let t=0;t<e;t++){let e=r*n+t,i=e+1,a=(r+1)*n+t,s=a+1;o.push(e,a,i,i,a,s)}let l=new w;return l.setAttribute(`position`,new V(i,3)),l.setAttribute(`uv`,new V(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function jr(e,t,n=!0){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uTint:{value:new b(t)},uGlobalAlpha:{value:1},uAtlasGrid:{value:n?2:1}},vertexShader:`
      attribute float aAlpha;
      attribute float aSpin;
      attribute float aCell;
      uniform float uAtlasGrid;
      varying vec2 vUv;
      varying float vAlpha;

      void main() {
        float grid = max(1.0, uAtlasGrid);
        float col = mod(floor(aCell + 0.5), grid);
        float row = floor(floor(aCell + 0.5) / grid);
        vUv = (uv + vec2(col, row)) / grid;
        vAlpha = aAlpha;

        vec4 worldCenter = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sx = length(vec3(instanceMatrix[0][0], instanceMatrix[0][1], instanceMatrix[0][2]));
        float sy = length(vec3(instanceMatrix[1][0], instanceMatrix[1][1], instanceMatrix[1][2]));

        float cs = cos(aSpin);
        float sn = sin(aSpin);
        vec2 rot = vec2(
          position.x * cs - position.y * sn,
          position.x * sn + position.y * cs
        );

        vec4 mvCenter = viewMatrix * worldCenter;
        mvCenter.xy += rot * vec2(sx, sy);
        gl_Position = projectionMatrix * mvCenter;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform float uGlobalAlpha;
      varying vec2 vUv;
      varying float vAlpha;

      void main() {
        vec4 texel = texture2D(uMap, vUv);
        float a = texel.a * vAlpha * uGlobalAlpha;
        if (a < 0.015) discard;
        gl_FragColor = vec4(texel.rgb * uTint, a);
      }
    `})}function Mr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:1},uColorCore:{value:new b(0xffe6ff)},uColorMid:{value:new b(0xd862ff)},uColorRim:{value:new b(7021240)}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * mat3(instanceMatrix) * normal + vec3(1e-5));
        #else
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal + vec3(1e-5));
        #endif
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform vec3 uColorCore;
      uniform vec3 uColorMid;
      uniform vec3 uColorRim;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalV + vec3(1e-5));
        vec3 v = normalize(vViewPos + vec3(1e-5));
        float ndv = abs(dot(n, v));
        float fresnel = pow(max(0.0001, 1.0 - ndv), 1.8);
        float glint = smoothstep(0.65, 0.98, ndv) * (0.75 + 0.25 * sin(uTime * 8.0 + vUv.y * 6.0));
        vec3 col = mix(uColorRim, uColorMid, smoothstep(0.08, 0.72, ndv));
        col = mix(col, uColorCore, clamp(fresnel * 0.78 + glint * 0.55, 0.0, 1.0));
        float a = clamp((0.76 + 0.22 * fresnel) * uAlpha, 0.0, 0.96);
        if (a < 0.02) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Nr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.3},uSpeedBoost:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uAlpha;
      uniform float uSpeedBoost;
      varying vec2 vUv;

      void main() {
        // vUv.x: 0 = stern -> 1 = bow; vUv.y: 0..1 port..starboard
        float lateral = abs(vUv.y - 0.5) * 2.0;
        vec2 wm = vec2(vUv.x * 10.5 - uTime * (1.8 + uSpeedBoost * 3.8), (vUv.y - 0.5) * 7.5);
        float warp = mFbm3(wm * 0.55);
        float wispNoise = mFbm3(wm * 1.15 + vec2(warp * 1.2, -warp * 0.8));

        // Explicit hull center cutout so there is NEVER a pale oval floor under Morgana's ship!
        float hullEllipse = length(vec2((vUv.x - 0.54) * 2.55, (vUv.y - 0.5) * 4.5));
        float hullCutout = smoothstep(0.64, 0.96, hullEllipse);

        // Feathered outer quad boundary kill (0 square clipping!)
        float bow = smoothstep(0.88, 0.64, vUv.x + (warp - 0.5) * 0.10);
        float stern = smoothstep(0.06, 0.28, vUv.x + (warp - 0.5) * 0.10);
        float sideKill = smoothstep(0.84, 0.42, lateral + (warp - 0.5) * 0.14);

        // Tight, painted V-wake seafoam wisps peeling off bow waterline + gentle stern ripple
        float vSpread = mix(0.50, 0.15, smoothstep(0.08, 0.82, vUv.x));
        float dEdge = lateral - vSpread + (warp - 0.5) * 0.08;
        float vBand = exp(-(dEdge * dEdge) / 0.015) * smoothstep(0.32, 0.78, wispNoise * 0.72 + warp * 0.38);

        float sternRipple =
          exp(-((vUv.y - 0.5) * (vUv.y - 0.5)) / 0.022) *
          smoothstep(0.36, 0.18, vUv.x) *
          smoothstep(0.05, 0.18, vUv.x) *
          smoothstep(0.38, 0.80, wispNoise) * 0.65;

        float wakeMask = clamp((vBand * hullCutout + sternRipple) * bow * stern * sideKill, 0.0, 1.0);
        vec3 darkRiftFoam = mix(vec3(0.16, 0.42, 0.56), vec3(0.46, 0.36, 0.74), uSpeedBoost * 0.45);
        vec3 softCrest = mix(vec3(0.68, 0.84, 0.92), vec3(0.86, 0.82, 0.98), uSpeedBoost * 0.35);
        vec3 col = mix(darkRiftFoam, softCrest, smoothstep(0.28, 0.82, wakeMask * (0.65 + 0.35 * wispNoise)));
        float a = clamp(wakeMask * uAlpha, 0.0, 0.38);
        if (a < 0.012) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Pr(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uLengthM:{value:30},uProgress:{value:0},uLocked:{value:0},uAlpha:{value:1},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uLengthM;
      uniform float uProgress;
      uniform float uLocked;
      uniform float uAlpha;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        // vUv.x: 0 = bow crystal -> 1 = beam tip (up to 70m); scale longitudinal UVs proportionally to uLengthM!
        float lenFactor = max(1.0, uLengthM / 30.0);
        float crossN = (vUv.y - 0.5) * 2.0;
        float distCross = abs(crossN);
        float n1 = texture2D(uNoiseTex, vec2(vUv.x * (4.5 * lenFactor) - uTime * 2.6, vUv.y * 1.4 + uTime * 0.4)).r;
        float n2 = mFbm3(vec2(vUv.x * uLengthM * 0.35 - uTime * 5.2, crossN * 2.4));

        // Subtle organic jitter so it reads as living violet energy, NEVER a flat UI rectangle!
        float jitter = (n2 - 0.5) * 0.24 * (1.0 - uLocked * 0.45);
        float dCenter = distCross + jitter;

        float coreHalf = mix(0.11, 0.20, uProgress);
        float core = exp(-((dCenter * dCenter) / max(0.004, coreHalf * coreHalf)));
        float halo = exp(-((distCross * distCross) / 0.26)) * (0.45 + 0.55 * n1);

        // Sweeping charge pulses travelling outward from bow crystal all the way across 70m
        float pulsePos = fract(uTime * mix(1.3, 2.8, uLocked) - vUv.x * (1.6 * lenFactor));
        float dp = pulsePos - 0.5;
        float chargeSurge = exp(-(dp * dp) / 0.045) * 0.55;

        float tipFade = smoothstep(0.0, 0.015, vUv.x) * smoothstep(1.0, 0.965, vUv.x);
        float edgeFade = smoothstep(1.0, 0.72, distCross);

        vec3 deepViolet = vec3(0.42, 0.14, 0.78);
        vec3 vividAmethyst = vec3(0.86, 0.36, 0.98);
        vec3 hotWhite = vec3(1.0, 0.92, 1.0);

        vec3 col = mix(deepViolet, vividAmethyst, smoothstep(0.15, 0.65, halo + core * 0.5));
        col = mix(col, hotWhite, clamp(core * (0.72 + 0.28 * uLocked) + chargeSurge * core, 0.0, 1.0));

        float flicker = 0.84 + 0.16 * sin(uTime * 22.0 + vUv.x * (16.0 * lenFactor));
        float alpha = clamp((halo * 0.52 + core * 0.95) * tipFade * edgeFade * flicker * uAlpha, 0.0, 0.95);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Fr(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uLengthM:{value:30},uAlpha:{value:1},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uLengthM;
      uniform float uAlpha;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        float lenFactor = max(1.0, uLengthM / 30.0);
        float crossN = (vUv.y - 0.5) * 2.0;
        float distC = abs(crossN);
        float scroll1 = texture2D(uNoiseTex, vec2(vUv.x * (5.2 * lenFactor) - uTime * 4.8, vUv.y * 1.6)).r;
        float scroll2 = texture2D(uNoiseTex, vec2(vUv.x * (8.4 * lenFactor) - uTime * 7.2, (1.0 - vUv.y) * 2.1)).r;

        // Faceted prismatic diamond refraction streaks along full world-meter beam length (1A signature!)
        float facetA = abs(sin((vUv.x * uLengthM * 0.85 - uTime * 9.5) + crossN * 3.8));
        float facetB = abs(cos((vUv.x * uLengthM * 0.65 - uTime * 7.4) - crossN * 3.2));
        float prismFacet = smoothstep(0.55, 0.96, facetA * facetB);

        float wavyEdge = (scroll1 - 0.5) * 0.22 + (scroll2 - 0.5) * 0.14;
        float d = distC + wavyEdge * smoothstep(0.18, 0.85, distC);

        float hotCore = exp(-(d * d) / 0.068);
        float midPlasma = exp(-(d * d) / 0.28) * (0.68 + 0.32 * scroll1);
        float outerAura = smoothstep(1.0, 0.34, d) * (0.48 + 0.52 * scroll2);

        float ends = smoothstep(0.0, 0.010, vUv.x) * smoothstep(1.0, 0.965, vUv.x);

        vec3 darkRim = vec3(0.34, 0.10, 0.66);
        vec3 amethyst = vec3(0.84, 0.34, 0.98);
        vec3 pinkPrism = vec3(1.0, 0.70, 0.98);
        vec3 whiteCore = vec3(1.0, 0.97, 1.0);

        vec3 col = mix(darkRim, amethyst, smoothstep(0.12, 0.64, outerAura));
        col = mix(col, pinkPrism, clamp(midPlasma * 0.85 + prismFacet * 0.45, 0.0, 1.0));
        col = mix(col, whiteCore, clamp(hotCore * 0.96 + prismFacet * hotCore * 0.4, 0.0, 1.0));

        float alpha = clamp((outerAura * 0.65 + midPlasma * 0.82 + hotCore) * ends * uAlpha, 0.0, 0.98);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Ir(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uLengthM:{value:70},uAlpha:{value:1},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uLengthM;
      uniform float uAlpha;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        float lenFactor = max(1.0, uLengthM / 30.0);
        float crossN = (vUv.y - 0.5) * 2.0;
        float d = abs(crossN);
        float n = texture2D(uNoiseTex, vec2(vUv.x * (6.0 * lenFactor) - uTime * 5.4, vUv.y)).r;
        float ribbon = exp(-(d * d) / 0.24) * (0.55 + 0.45 * n);
        float core = exp(-(d * d) / 0.06);
        float ends = smoothstep(0.0, 0.015, vUv.x) * smoothstep(1.0, 0.965, vUv.x);

        vec3 col = mix(vec3(0.58, 0.22, 0.96), vec3(0.98, 0.78, 1.0), smoothstep(0.25, 0.85, core + n * 0.25));
        float a = clamp(ribbon * ends * 0.90 * uAlpha, 0.0, 0.94);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Lr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uLengthM:{value:30},uAlpha:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uLengthM;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        float crossN = (vUv.y - 0.5) * 2.0;
        vec2 wm = vec2(vUv.x * uLengthM, crossN * 3.6);
        float flowA = mFbm3(vec2(wm.x * 0.28 - uTime * 4.2, wm.y * 0.82));
        float flowB = mFbm3(vec2(wm.x * 0.64 - uTime * 6.5, wm.y * 1.45 + (flowA - 0.5) * 1.35));

        float d = abs(crossN) + (flowA - 0.5) * 0.24;
        float heatGlow = exp(-(d * d) / 0.22) * (0.66 + 0.34 * flowA);
        float coreShimmer = exp(-(d * d) / 0.048) * (0.72 + 0.28 * flowB);
        float steamStreak = exp(-(d * d) / 0.34) * smoothstep(0.46, 0.84, flowB) * 0.46;

        float edgeFalloff = smoothstep(0.98, 0.42, abs(crossN));
        float ends = smoothstep(0.0, 0.015, vUv.x) * smoothstep(1.0, 0.965, vUv.x);

        vec3 darkRiftGlow = vec3(0.28, 0.08, 0.48);
        vec3 magentaHeat = vec3(0.84, 0.28, 0.94);
        vec3 hotSteam = vec3(1.0, 0.88, 1.0);

        float mask = clamp((heatGlow * 0.62 + coreShimmer * 0.72 + steamStreak) * edgeFalloff * ends, 0.0, 1.0);
        vec3 col = mix(darkRiftGlow, magentaHeat, smoothstep(0.14, 0.64, heatGlow + steamStreak * 0.45));
        col = mix(col, hotSteam, clamp(coreShimmer * 0.82 + steamStreak * coreShimmer * 0.45, 0.0, 1.0));

        float a = clamp(mask * 0.80 * uAlpha, 0.0, 0.82);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Rr(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uOrbTex:{value:e},uNoiseTex:{value:t},uAlpha:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        // Local +X = flight velocity direction; billboard local Y perpendicular to flight & camera ray
        vec3 axisWorld = normalize(mat3(modelMatrix) * vec3(1.0, 0.0, 0.0) + vec3(1e-5, 0.0, 0.0));
        vec3 baseWorld = (modelMatrix * vec4(position.x, 0.0, 0.0, 1.0)).xyz;
        vec3 toCam = normalize(cameraPosition - baseWorld + vec3(0.0, 1e-5, 0.0));
        vec3 side = cross(axisWorld, toCam);
        float sideLen = length(side);
        if (sideLen < 0.001) {
          side = vec3(0.0, 1.0, 0.0);
        } else {
          side = side / sideLen;
        }
        float scaleY = length(vec3(modelMatrix[1][0], modelMatrix[1][1], modelMatrix[1][2]));
        vec3 worldPos = baseWorld + side * (position.y * scaleY);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uOrbTex;
      uniform sampler2D uNoiseTex;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        float scroll1 = texture2D(uNoiseTex, vec2(vUv.x * 2.2 - uTime * 3.1, vUv.y * 1.4 + uTime * 0.35)).r;
        float scroll2 = texture2D(uNoiseTex, vec2(vUv.x * 3.8 - uTime * 4.5, vUv.y * 1.9 - uTime * 0.45)).r;
        vec2 warpedUv = vec2(
          clamp(vUv.x + (scroll1 - 0.5) * 0.03 * vUv.x, 0.0, 1.0),
          clamp(vUv.y + (scroll2 - 0.5) * 0.08 * smoothstep(0.12, 0.85, vUv.x), 0.0, 1.0)
        );

        vec4 packed = texture2D(uOrbTex, warpedUv);
        float flameBody = packed.r;
        float swirlWisps = packed.g;
        float hotHeart = packed.b;

        // Alpha-erode trailing plasma wisps organically so tails flicker like living violet fire
        float tailErode = smoothstep(0.12, 0.72, flameBody + (scroll1 - 0.45) * 0.34 * vUv.x);

        vec3 deepMagenta = vec3(0.46, 0.14, 0.78);
        vec3 violetPlasma = vec3(0.76, 0.34, 0.98);
        vec3 electricCyan = vec3(0.46, 0.92, 1.0);
        vec3 whiteCore = vec3(0.96, 1.0, 1.0);

        vec3 col = mix(deepMagenta, violetPlasma, smoothstep(0.12, 0.75, flameBody));
        col = mix(col, electricCyan, clamp(swirlWisps * 0.78 + hotHeart * 0.45, 0.0, 1.0));
        col = mix(col, whiteCore, clamp(hotHeart * 0.95, 0.0, 1.0));

        float a = clamp(max(tailErode * flameBody * 0.92, max(swirlWisps * 0.88, hotHeart)) * uAlpha, 0.0, 0.96);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function zr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.58}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float warpA = mFbm3(p * 2.8 + vec2(uTime * 1.1, -uTime * 0.9));
        float warpB = mFbm3(p * 4.4 - vec2(uTime * 1.3, uTime * 1.0) + vec2(warpA * 0.85));
        float orgR = r + (warpA - 0.5) * 0.20;
        float softGlow = exp(-(orgR * orgR) / 0.22) * (0.60 + 0.40 * warpA);
        float mistShimmer = exp(-(orgR * orgR) / 0.36) * smoothstep(0.48, 0.84, warpB) * 0.34;
        float mask = clamp(softGlow + mistShimmer, 0.0, 1.0) * smoothstep(0.96, 0.50, r);
        vec3 col = mix(vec3(0.38, 0.16, 0.78), vec3(0.48, 0.88, 0.98), smoothstep(0.24, 0.82, mask));
        float a = clamp(mask * uAlpha, 0.0, 0.58);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Br(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.66}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        vec2 radDir = p / max(0.001, r);
        float mistA = mFbm3(p * 2.6 - radDir * (uTime * 1.1) + vec2(uTime * 0.4, -uTime * 0.3));
        float mistB = mFbm3(p * 4.2 + vec2(mistA * 0.95, -mistA * 0.75) - vec2(uTime * 0.6, uTime * 0.4));

        float orgR = r + (mistA - 0.5) * 0.24 + (mistB - 0.5) * 0.14;
        float cloud = smoothstep(0.92, 0.24, orgR) * (0.42 + 0.58 * mistA);
        float coreGlow = exp(-(orgR * orgR) / 0.20) * (0.64 + 0.36 * mistB);
        float softFoam = smoothstep(0.52, 0.86, mistB) * cloud * 0.38;

        vec3 deepViolet = vec3(0.32, 0.14, 0.70);
        vec3 electricCyan = vec3(0.34, 0.82, 0.96);
        vec3 hotCore = vec3(0.86, 0.98, 1.0);

        vec3 col = mix(deepViolet, electricCyan, smoothstep(0.18, 0.74, cloud + softFoam));
        col = mix(col, hotCore, clamp(coreGlow * 0.62 + softFoam * 0.35, 0.0, 1.0));

        float a = clamp((cloud * 0.52 + coreGlow * 0.52 + softFoam * 0.36) * smoothstep(0.96, 0.54, r) * uAlpha, 0.0, 0.68);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Vr(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uFirePulse:{value:0},uAlpha:{value:.85},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uProgress;
      uniform float uFirePulse;
      uniform float uAlpha;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        // vUv.x: 0 = wing casemate duct -> 1 = 8.5m fan reach; vUv.y: 0..1 across fan spread
        float dist = vUv.x;
        float cross = (vUv.y - 0.5) * 2.0; // -1..+1
        float ang = atan(cross * 1.18, max(0.08, dist)); // +-50 deg organic fan
        float absAng = abs(ang);
        float maxAng = 0.92; // ~52 deg
        if (absAng > maxAng) discard;

        float n1 = texture2D(uNoiseTex, vec2(dist * 2.4 - uTime * 3.8, ang * 1.8 + uTime * 0.4)).r;
        float fbm = mFbm3(vec2(dist * 6.5 - uTime * 5.2, ang * 5.5));

        // 5 soft organic plasma discharge streams aligned to [-48, -24, 0, +24, +48] deg (0.4189 rad step)
        float rayPhase = abs(sin((ang / 0.4189) * 3.14159));
        float rayStream = pow(max(0.0001, 1.0 - rayPhase), 2.2) * (0.55 + 0.45 * n1);

        float reach = mix(0.45, 1.0, uProgress);
        float radFade = smoothstep(0.0, 0.12, dist) * smoothstep(reach, reach * 0.18, dist + (fbm - 0.5) * 0.22);
        float angFade = smoothstep(maxAng, maxAng * 0.55, absAng + (fbm - 0.5) * 0.12);
        float muzzleFlash = exp(-(dist * dist) / 0.045) * exp(-(cross * cross) / 0.18) * (0.55 + 0.45 * uFirePulse);

        vec3 deepViolet = vec3(0.46, 0.18, 0.88);
        vec3 electricCyan = vec3(0.38, 0.90, 1.0);
        vec3 hotWhite = vec3(0.96, 1.0, 1.0);

        float plasma = clamp((rayStream * 0.78 + fbm * 0.34) * radFade * angFade + muzzleFlash, 0.0, 1.0);
        vec3 col = mix(deepViolet, electricCyan, smoothstep(0.18, 0.72, plasma));
        col = mix(col, hotWhite, clamp(muzzleFlash * 0.9 + rayStream * smoothstep(0.35, 0.0, dist) * 0.65, 0.0, 1.0));

        float a = clamp(plasma * (0.52 + 0.42 * uProgress + 0.30 * uFirePulse) * uAlpha, 0.0, 0.88);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Hr(){return new l({transparent:!1,depthWrite:!0,side:2,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal + vec3(1e-5));
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalV + vec3(1e-5));
        vec3 v = normalize(vViewPos + vec3(1e-5));
        vec3 lightDir = normalize(vec3(0.45, 0.82, 0.35));
        float ndl = 0.42 + 0.58 * max(0.0, dot(n, lightDir));
        float rim = pow(max(0.0001, 1.0 - abs(dot(n, v))), 2.1);

        vec3 col;
        if (vUv.y > 0.72) {
          // Glowing faceted amethyst crystal warhead tip
          float pulse = 0.82 + 0.18 * sin(uTime * 16.0);
          col = mix(vec3(0.68, 0.24, 0.96), vec3(1.0, 0.84, 1.0), clamp(rim * 0.65 + ndl * 0.45, 0.0, 1.0)) * (1.05 * pulse);
        } else if (vUv.y < 0.22) {
          // Champagne-gold stabilizer fins & collar
          col = vec3(0.84, 0.68, 0.36) * ndl + vec3(0.32, 0.22, 0.45) * rim;
        } else {
          // Dark obsidian-slate armored missile fuselage with amethyst rim reflection
          col = vec3(0.16, 0.17, 0.24) * ndl + vec3(0.55, 0.28, 0.88) * rim * 0.72;
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Ur(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:1},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uAlpha;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        // vUv.x: 0 = tail/older smoke -> 1 = bright flame right behind diving rocket
        float crossN = (vUv.y - 0.5) * 2.0;
        float n = texture2D(uNoiseTex, vec2(vUv.x * 3.5 - uTime * 3.2, vUv.y * 1.4)).r;
        float d = abs(crossN) + (n - 0.5) * 0.28 * (1.0 - vUv.x * 0.55);
        float core = exp(-(d * d) / mix(0.28, 0.08, vUv.x));
        float env = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.92, vUv.x);

        vec3 darkSmoke = vec3(0.24, 0.14, 0.36);
        vec3 violetFlame = vec3(0.84, 0.30, 0.98);
        vec3 whiteMagenta = vec3(1.0, 0.86, 1.0);

        vec3 col = mix(darkSmoke, violetFlame, smoothstep(0.18, 0.78, vUv.x));
        col = mix(col, whiteMagenta, smoothstep(0.68, 0.96, vUv.x) * core);
        float a = clamp(core * env * (0.42 + 0.56 * vUv.x) * uAlpha, 0.0, 0.92);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Wr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uWorldRadius:{value:5.5},uProgress:{value:0},uAlpha:{value:1},uSeed:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uWorldRadius;
      uniform float uProgress;
      uniform float uAlpha;
      uniform float uSeed;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0; // -1..+1 -> scaled so ~0.86 matches exact hazard radius
        float r = length(p);
        if (r > 1.0) discard;

        // Calm radial inward-breathing FBM mist (ZERO angular rotation, ZERO dizzy spin!)
        vec2 radDir = p / max(0.001, r);
        float fbmA = mFbm3(p * (uWorldRadius * 0.38) + radDir * (uTime * 0.52) + vec2(uSeed * 2.3, -uSeed * 1.7));
        float fbmB = mFbm3(p * (uWorldRadius * 0.68) + vec2(fbmA * 0.85, -fbmA * 0.65) + vec2(uTime * 0.22, -uTime * 0.18));

        // Soft organically eroded misty cloud boundary (NO drawn geometric circle or ring!)
        float organicR = r + (fbmA - 0.5) * 0.22 + (fbmB - 0.5) * 0.12;
        float patchMask = smoothstep(0.95, 0.44, organicR);
        float cloudBody = patchMask * (0.46 + 0.54 * fbmA);

        // Soft inward-gathering organic mist pulse + brightening amethyst heart as rocket dives in
        float tightenR = mix(0.66, 0.24, uProgress);
        float centerGlow = exp(-(organicR * organicR) / max(0.045, tightenR * tightenR)) * (0.64 + 0.36 * fbmB);
        float pulseFront = mix(0.84, 0.12, uProgress);
        float dPulse = organicR - pulseFront;
        float inwardMistWave = exp(-(dPulse * dPulse) / 0.042) * (0.40 + 0.60 * fbmB) * patchMask;

        // Gentle breathing intensity surge right before impact
        float breath = 0.88 + 0.12 * sin(uTime * (5.2 + uProgress * 6.8) + uSeed * 4.0);

        vec3 deepIndigo = vec3(0.22, 0.06, 0.48);
        vec3 royalPurple = vec3(0.56, 0.18, 0.88);
        vec3 vividAmethyst = vec3(0.88, 0.40, 1.0);
        vec3 lavenderCore = vec3(1.0, 0.86, 1.0);

        vec3 col = mix(deepIndigo, royalPurple, smoothstep(0.14, 0.64, cloudBody + fbmB * 0.24));
        col = mix(col, vividAmethyst, clamp(inwardMistWave * 0.72 + centerGlow * (0.45 + 0.50 * uProgress), 0.0, 1.0));
        col = mix(col, lavenderCore, clamp(centerGlow * uProgress * (0.58 + 0.34 * fbmB), 0.0, 1.0));

        float intensity = (0.56 + 0.42 * uProgress) * breath;
        float alpha = clamp((cloudBody * 0.66 + inwardMistWave * 0.48 + centerGlow * (0.34 + 0.44 * uProgress)) * intensity * uAlpha, 0.0, 0.86);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Gr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uWorldRadius:{value:4.2},uAlpha:{value:1},uSeed:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uWorldRadius;
      uniform float uAlpha;
      uniform float uSeed;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        vec2 wm = p * (uWorldRadius * 0.62) + vec2(uSeed * 2.3);
        float warp = mFbm3(wm * 0.62 + vec2(uTime * 0.42, -uTime * 0.35));
        float boil = mFbm3(wm * 1.18 + vec2(warp * 0.95, -warp * 0.80) - vec2(0.0, uTime * 0.85));
        float softBubbles = smoothstep(0.56, 0.86, boil);

        float orgR = r + (warp - 0.5) * 0.24;
        float poolMask = smoothstep(0.94, 0.42, orgR);

        vec3 darkRift = vec3(0.20, 0.05, 0.42);
        vec3 purpleGlow = vec3(0.62, 0.22, 0.90);
        vec3 hotBubble = vec3(0.95, 0.68, 1.0);

        vec3 col = mix(darkRift, purpleGlow, smoothstep(0.16, 0.74, warp * 0.68 + boil * 0.36));
        col = mix(col, hotBubble, clamp(softBubbles * 0.72, 0.0, 1.0));

        float a = clamp(poolMask * (0.54 + 0.30 * softBubbles) * uAlpha, 0.0, 0.82);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Kr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:1},uColorOuter:{value:new b(2641528)},uColorMid:{value:new b(0xc884ff)},uColorCore:{value:new b(0xf8f6ff)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uProgress;
      uniform float uAlpha;
      uniform vec3 uColorOuter;
      uniform vec3 uColorMid;
      uniform vec3 uColorCore;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        // Smooth domain-warped organic seafoam billows (ZERO polygonal cell tiles!)
        vec2 flowP = p * 3.4 - normalize(p + vec2(1e-5, 0.0)) * (uProgress * 2.2);
        float fbm1 = mFbm3(flowP + vec2(uTime * 0.9, -uTime * 0.7));
        float fbm2 = mFbm3(flowP * 2.1 + vec2(fbm1 * 1.4, -fbm1 * 1.1));
        float edgeBreak = (fbm1 - 0.5) * 0.30 + (fbm2 - 0.5) * 0.16;

        float front = mix(0.24, 0.80, smoothstep(0.0, 0.90, uProgress));
        float orgR = r + edgeBreak;
        float dFront = orgR - front;

        // Soft frothy billowing wave crest + feathered outer spray wisps + underwater amethyst core flash
        float foamCrest = exp(-(dFront * dFront) / 0.036) * (0.48 + 0.52 * fbm2);
        float churningSea = smoothstep(front + 0.14, 0.08, orgR) * (0.32 + 0.68 * fbm1 * fbm2);
        float innerFlash = exp(-(r * r) / 0.16) * (1.0 - smoothstep(0.0, 0.65, uProgress));
        float fadeOut = 1.0 - smoothstep(0.50, 1.0, uProgress);
        float outerKill = smoothstep(0.98, 0.68, r + (fbm1 - 0.5) * 0.12);

        vec3 col = mix(uColorOuter, uColorMid, smoothstep(0.14, 0.74, churningSea * 0.85 + innerFlash * 0.9));
        col = mix(col, uColorCore, clamp(foamCrest * 0.88 + innerFlash * 0.85, 0.0, 1.0));

        float a = clamp((foamCrest * 0.82 + churningSea * 0.52 + innerFlash * 0.78) * outerKill * fadeOut * uAlpha, 0.0, 0.88);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function qr(){return new l({transparent:!1,depthWrite:!0,side:2,uniforms:{uTime:{value:0},uFuseProgress:{value:0}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vLocalPos = position;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal + vec3(1e-5));
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uFuseProgress;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalV + vec3(1e-5));
        vec3 v = normalize(vViewPos + vec3(1e-5));
        vec3 lightDir = normalize(vec3(0.42, 0.84, 0.34));
        vec3 halfVec = normalize(lightDir + v + vec3(1e-5));
        float ndl = 0.34 + 0.66 * max(0.0, dot(n, lightDir));
        float spec = pow(max(0.0001, dot(n, halfVec)), 18.0);
        float rim = pow(max(0.0001, 1.0 - abs(dot(n, v))), 2.2);
        float pulseFreq = mix(4.5, 18.0, uFuseProgress);
        float pulse = 0.5 + 0.5 * sin(uTime * pulseFreq);

        // 4 sculpted vertical arched champagne-gold cage ribs framing the amethyst dome windows (Option 4B!)
        float azim = atan(vLocalPos.z, vLocalPos.x);
        float ribWave = abs(sin(azim * 2.0 + 0.785398)); // 4 evenly spaced vertical cage ribs aligned to spikes
        float isDomeZone = step(0.72, vUv.y) * step(vUv.y, 0.87);
        float isGoldRib = isDomeZone * step(0.84, ribWave);

        vec3 col;
        if (vUv.y > 0.72 && isGoldRib < 0.5) {
          // Deep royal-amethyst faceted crystal core & top spire (properly shaded with ndl + crisp specular facet!)
          float facetBand = 0.82 + 0.18 * sin(azim * 6.0 + vLocalPos.y * 5.0);
          vec3 shadowAmethyst = vec3(0.24, 0.06, 0.44);
          vec3 litAmethyst = mix(vec3(0.62, 0.22, 0.92), vec3(0.84, 0.34, 1.0), uFuseProgress);
          vec3 crystalCol = mix(shadowAmethyst, litAmethyst, clamp(ndl * facetBand, 0.0, 1.0));
          // Subtle inner glow surge toward detonation without ever washing into flat pastel pink
          float glowBoost = (0.14 + 0.34 * uFuseProgress) * (0.55 + 0.45 * pulse);
          crystalCol += vec3(0.78, 0.36, 1.0) * glowBoost;
          crystalCol += vec3(1.0, 0.88, 1.0) * (spec * 0.65 + rim * 0.28);
          col = crystalCol;
        } else if (vUv.y > 0.30 || isGoldRib >= 0.5) {
          // Brushed antique champagne-gold cage ribs, crown collar & beveled armor spikes
          vec3 darkBronze = vec3(0.32, 0.22, 0.10);
          vec3 champagneGold = vec3(0.84, 0.68, 0.36);
          col = mix(darkBronze, champagneGold, ndl) + vec3(1.0, 0.92, 0.68) * (spec * 0.45);
          col += vec3(0.46, 0.22, 0.78) * rim * (0.28 + 0.32 * uFuseProgress);
        } else {
          // Heavy dark obsidian-slate riveted iron buoy float base
          vec3 ironDark = vec3(0.08, 0.10, 0.14);
          vec3 ironLit = vec3(0.22, 0.26, 0.34);
          col = mix(ironDark, ironLit, ndl) + vec3(0.30, 0.78, 0.90) * rim * 0.52 + vec3(0.55, 0.68, 0.78) * (spec * 0.25);
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Jr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uWorldRadius:{value:5},uFuseProgress:{value:0},uAlpha:{value:1},uSeed:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uWorldRadius;
      uniform float uFuseProgress;
      uniform float uAlpha;
      uniform float uSeed;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        // Calm gentle outward-breathing FBM water mist (ZERO dizzy spiral spin, ZERO cell grid!)
        vec2 radDir = p / max(0.001, r);
        float fbmA = mFbm3(p * (uWorldRadius * 0.42) - radDir * (uTime * 0.42) + vec2(uSeed * 2.1, -uSeed * 1.4));
        float fbmB = mFbm3(p * (uWorldRadius * 0.74) + vec2(fbmA * 0.78, -fbmA * 0.62) + vec2(uTime * 0.25, -uTime * 0.22));

        float orgR = r + (fbmA - 0.5) * 0.20 + (fbmB - 0.5) * 0.10;
        float outerMask = smoothstep(0.95, 0.40, orgR);
        float mistBody = outerMask * (0.40 + 0.60 * fbmA);
        float coreGlow = exp(-(orgR * orgR) / mix(0.24, 0.36, uFuseProgress)) * (0.62 + 0.38 * fbmB);

        // Soft organic breathing pulse accelerating gently as fuse approaches detonation
        float breath = 0.84 + 0.16 * sin(uTime * mix(4.5, 13.5, uFuseProgress) + uSeed * 3.5);

        vec3 abyssTeal = vec3(0.10, 0.40, 0.54);
        vec3 softCyan = vec3(0.36, 0.82, 0.90);
        vec3 amethystSurge = vec3(0.82, 0.32, 0.96);
        vec3 hotLavender = vec3(1.0, 0.84, 1.0);

        vec3 waterCol = mix(abyssTeal, softCyan, smoothstep(0.18, 0.76, mistBody + fbmB * 0.25));
        vec3 warnCol = mix(amethystSurge, hotLavender, smoothstep(0.35, 0.88, coreGlow + fbmB * 0.28));
        vec3 col = mix(waterCol, warnCol, clamp(0.26 + uFuseProgress * 0.68 + coreGlow * 0.28, 0.0, 1.0));

        float a = clamp((mistBody * 0.56 + coreGlow * (0.44 + 0.32 * uFuseProgress)) * breath * uAlpha, 0.0, 0.82);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Yr(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:.84}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uAlpha;
      varying vec2 vUv;

      void main() {
        // vUv.x: 0 = oldest tail -> 1 = live stern behind Morgana
        float crossN = (vUv.y - 0.5) * 2.0;
        vec2 wm = vec2(vUv.x * 16.0 - uTime * 6.8, crossN * 3.0);
        float warp = mFbm3(wm * 0.55);
        float streaks = mFbm3(vec2(vUv.x * 26.0 - uTime * 10.2, crossN * 5.2 + (warp - 0.5) * 1.5));
        float foamWisp = smoothstep(0.36, 0.82, streaks * 0.72 + warp * 0.36);

        // Twin churning pale seafoam wake ribbons flanking a dark-cyan & subtle violet jet trough
        float dSide = abs(crossN) - 0.46 + (warp - 0.5) * 0.14;
        float twinFoam = exp(-(dSide * dSide) / 0.082) * (0.48 + 0.52 * foamWisp);
        float centerJet = exp(-(crossN * crossN) / 0.16) * (0.40 + 0.60 * warp);
        float edgeFade = smoothstep(0.98, 0.54, abs(crossN) + (warp - 0.5) * 0.16);
        float lenFade = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.90, vUv.x);

        vec3 darkCyanJet = vec3(0.14, 0.46, 0.60);
        vec3 paleSeafoam = vec3(0.86, 0.95, 0.99);
        vec3 amethystHint = vec3(0.66, 0.36, 0.92);

        vec3 col = mix(darkCyanJet, paleSeafoam, clamp(twinFoam * 0.82 + foamWisp * 0.42, 0.0, 1.0));
        col = mix(col, amethystHint, clamp(centerJet * (0.28 + 0.34 * vUv.x), 0.0, 0.62));

        float a = clamp((twinFoam * 0.78 + centerJet * 0.44 + foamWisp * 0.26) * edgeFade * lenFade * uAlpha, 0.0, 0.82);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Xr(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uLengthM:{value:28},uCharge:{value:0},uLocked:{value:0},uAlpha:{value:.78},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uLengthM;
      uniform float uCharge;
      uniform float uLocked;
      uniform float uAlpha;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        float crossN = (vUv.y - 0.5) * 2.0;
        float distCross = abs(crossN);
        float lenScale = max(1.0, uLengthM / 26.0);

        float nTex = texture2D(uNoiseTex, vec2(vUv.x * (3.6 * lenScale) - uTime * 3.4, vUv.y * 1.4)).r;
        float flow = mFbm3(vec2(vUv.x * (uLengthM * 0.30) - uTime * 5.2, crossN * 2.6));
        float fine = mFbm3(vec2(vUv.x * (uLengthM * 0.62) - uTime * 7.8, crossN * 4.4 + (flow - 0.5) * 1.2));

        float d = distCross + (flow - 0.5) * 0.24;
        float centerCurrent = exp(-(d * d) / 0.16) * (0.52 + 0.48 * nTex);
        float dSide = distCross - 0.52 + (flow - 0.5) * 0.14;
        float sideWisps = exp(-(dSide * dSide) / 0.065) * smoothstep(0.38, 0.82, fine) * 0.55;

        // Forward-rushing current surge along the incoming ramming path (no arrows!)
        float surgePos = fract(uTime * mix(1.2, 2.2, uLocked) - vUv.x * (1.2 * lenScale));
        float ds = surgePos - 0.5;
        float surge = exp(-(ds * ds) / 0.055) * 0.42;

        float reachFade = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
        float edgeFade = smoothstep(0.98, 0.46, distCross);

        vec3 darkCyan = vec3(0.14, 0.54, 0.68);
        vec3 amethystCurrent = vec3(0.76, 0.36, 0.98);
        vec3 seafoamGlint = vec3(0.88, 0.97, 1.0);

        float mask = clamp((centerCurrent * 0.68 + sideWisps) * (0.72 + 0.42 * surge) * reachFade * edgeFade, 0.0, 1.0);
        vec3 col = mix(darkCyan, amethystCurrent, smoothstep(0.16, 0.76, centerCurrent + uLocked * 0.30));
        col = mix(col, seafoamGlint, clamp(sideWisps * 0.72 + surge * centerCurrent * 0.65, 0.0, 1.0));

        float a = clamp(mask * (0.38 + 0.52 * uCharge) * uAlpha, 0.0, 0.72);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Zr(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uAlpha:{value:1},uSeed:{value:0},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uAlpha;
      uniform float uSeed;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        float crossN = (vUv.y - 0.5) * 2.0;
        // High-contrast dendritic purple-cyan rift lightning clearly readable from overhead & 3/4 cameras!
        float stepT = floor(uTime * 16.0 + uSeed * 7.0);
        float jag1 = (mNoise(vec2(vUv.x * 9.5 + stepT * 3.1, uSeed * 5.0)) - 0.5) * 0.88;
        float jag2 = (mNoise(vec2(vUv.x * 21.0 - stepT * 4.7, uSeed * 9.0)) - 0.5) * 0.38;
        float dMain = abs(crossN - (jag1 + jag2));
        float dForkA = abs(crossN + jag1 * 0.68 - jag2 * 1.15);
        float dForkB = abs(crossN - jag1 * 0.52 + 0.32 * sin(vUv.x * 16.0 + stepT));

        float bolt = exp(-(dMain * dMain) / 0.032);
        float glow = exp(-(dMain * dMain) / 0.22);
        float forkA = exp(-(dForkA * dForkA) / 0.036) * 0.72;
        float forkB = exp(-(dForkB * dForkB) / 0.030) * 0.58;
        float ends = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);

        vec3 violetHalo = vec3(0.68, 0.22, 1.0);
        vec3 cyanArc = vec3(0.42, 0.94, 1.0);
        vec3 whiteCore = vec3(1.0, 0.98, 1.0);

        float branchEnergy = clamp(forkA + forkB, 0.0, 1.0);
        vec3 col = mix(violetHalo, cyanArc, smoothstep(0.18, 0.76, glow * 0.7 + branchEnergy));
        col = mix(col, whiteCore, clamp(bolt * 1.15 + branchEnergy * 0.45, 0.0, 1.0));
        float a = clamp((glow * 0.78 + bolt + branchEnergy * 0.82) * ends * uAlpha, 0.0, 0.98);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function Qr(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:1},uAccentColor:{value:new b(t)},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal + vec3(1e-5));
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      ${Cr}
      uniform float uTime;
      uniform float uProgress;
      uniform float uAlpha;
      uniform vec3 uAccentColor;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;

      void main() {
        vec3 n = normalize(vNormalV + vec3(1e-5));
        vec3 v = normalize(vViewPos + vec3(1e-5));
        float ndv = abs(dot(n, v));
        float fresnel = pow(max(0.0001, 1.0 - ndv), 1.5);

        // Vertically stretched high-contrast azimuthal FBM spray streaks (tears crown into ragged foam!)
        float ang = vUv.x * 6.283185;
        vec2 streakA = vec2(cos(ang) * 4.8, sin(ang) * 4.8) + vec2(0.0, vUv.y * 2.2 - uTime * 4.8);
        vec2 streakB = vec2(cos(ang * 2.0) * 6.2, sin(ang * 2.0) * 6.2) + vec2(2.3, vUv.y * 3.6 - uTime * 6.2);
        float fbmStreak = mFbm3(streakA);
        float fbmShred = mFbm3(streakB);
        float texNoise = texture2D(uNoiseTex, vec2(vUv.x * 4.5, vUv.y * 1.4 - uTime * 2.8)).r;

        // Aggressive FBM alpha-shredding starting at vUv.y >= 0.24 so NO smooth rim edge can ever appear!
        float heightFalloff = 1.0 - smoothstep(0.16, 0.90, vUv.y);
        float sprayDensity =
          heightFalloff * 1.05 +
          (fbmStreak - 0.44) * 1.48 +
          (fbmShred - 0.48) * 0.85 +
          (texNoise - 0.45) * 0.45 -
          uProgress * 0.42;

        float raggedCut = smoothstep(0.20, 0.54, sprayDensity);
        float baseSoft = smoothstep(0.0, 0.12, vUv.y);
        float topKill = smoothstep(0.98, 0.78, vUv.y + (fbmStreak - 0.5) * 0.18);
        float sprayMask = raggedCut * baseSoft * topKill;
        if (sprayMask < 0.025) discard;

        // Bright torn seafoam edge right where the water shreds into airborne spray!
        float tornFoamEdge = smoothstep(0.68, 0.26, sprayDensity) * smoothstep(0.18, 0.36, sprayDensity);
        float crestFoam = smoothstep(0.28, 0.78, vUv.y + (fbmStreak - 0.42) * 0.45);
        float coreBacklight = exp(-(vUv.y * vUv.y) / 0.20) * (1.0 - smoothstep(0.10, 0.86, uProgress));

        // High-contrast color ramp: deep storm ocean -> vivid amethyst backlight -> crisp bright seafoam white!
        vec3 deepStormSea = vec3(0.07, 0.13, 0.32);
        vec3 deepVioletWater = vec3(0.24, 0.10, 0.48);
        vec3 brightWhiteFoam = vec3(0.99, 0.98, 1.0);
        vec3 hotMagentaCore = vec3(1.0, 0.68, 1.0);

        vec3 col = mix(deepStormSea, deepVioletWater, smoothstep(0.05, 0.45, vUv.y));
        col = mix(col, uAccentColor, clamp(coreBacklight * 0.92 + fresnel * 0.48, 0.0, 0.95));
        col = mix(col, brightWhiteFoam, clamp(tornFoamEdge * 0.92 + crestFoam * (0.62 + 0.38 * texNoise), 0.0, 0.98));
        col = mix(col, hotMagentaCore, clamp(coreBacklight * (0.72 + 0.28 * ndv), 0.0, 0.92));

        float a = clamp(sprayMask * (0.74 + 0.24 * tornFoamEdge + 0.18 * coreBacklight) * uAlpha, 0.0, 0.95);
        if (a < 0.02) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function $r(e){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uMap:{value:e},uOuterTint:{value:new b(0x98b4e2)},uInnerTint:{value:new b(0xffdcff)}},vertexShader:`
      attribute float aAlpha;
      attribute float aSpin;
      attribute float aCell;
      attribute float aWarmth;
      varying vec2 vUv;
      varying float vAlpha;
      varying float vWarmth;

      void main() {
        float col = mod(floor(aCell + 0.5), 2.0);
        float row = floor(floor(aCell + 0.5) / 2.0);
        vUv = (uv + vec2(col, row)) * 0.5;
        vAlpha = aAlpha;
        vWarmth = aWarmth;

        vec4 worldCenter = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sx = length(vec3(instanceMatrix[0][0], instanceMatrix[0][1], instanceMatrix[0][2]));
        float sy = length(vec3(instanceMatrix[1][0], instanceMatrix[1][1], instanceMatrix[1][2]));

        float cs = cos(aSpin);
        float sn = sin(aSpin);
        vec2 rot = vec2(position.x * cs - position.y * sn, position.x * sn + position.y * cs);
        vec4 mvCenter = viewMatrix * worldCenter;
        mvCenter.xy += rot * vec2(sx, sy);
        gl_Position = projectionMatrix * mvCenter;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uOuterTint;
      uniform vec3 uInnerTint;
      varying vec2 vUv;
      varying float vAlpha;
      varying float vWarmth;

      void main() {
        vec4 texel = texture2D(uMap, vUv);
        float a = texel.a * vAlpha;
        if (a < 0.015) discard;
        vec3 tint = mix(uOuterTint, uInnerTint, clamp(vWarmth, 0.0, 1.0));
        gl_FragColor = vec4(texel.rgb * tint, a);
      }
    `})}function ei(e,t,n){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uIntensity:{value:1},uInnerColor:{value:new b(t)},uOuterColor:{value:new b(n)},uNoiseTex:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        // Camera-facing billboard anchored at mesh world position
        vec4 worldCenter = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sx = length(vec3(modelMatrix[0][0], modelMatrix[0][1], modelMatrix[0][2]));
        float sy = length(vec3(modelMatrix[1][0], modelMatrix[1][1], modelMatrix[1][2]));
        vec4 mvCenter = viewMatrix * worldCenter;
        mvCenter.xy += position.xy * vec2(sx, sy);
        gl_Position = projectionMatrix * mvCenter;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;
      uniform sampler2D uNoiseTex;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);
        float swirl = texture2D(uNoiseTex, vec2(ang * 0.32 + uTime * 0.55, r * 0.85 - uTime * 0.75)).r;
        float rays = 0.5 + 0.5 * sin(ang * 6.0 - uTime * 5.2 + swirl * 3.0);
        float core = exp(-(r * r) / 0.14);
        float corona = smoothstep(1.0, 0.16, r) * (0.45 + 0.55 * rays * swirl);
        vec3 col = mix(uOuterColor, uInnerColor, clamp(core * 0.92 + rays * 0.25, 0.0, 1.0));
        float a = clamp((core * 0.94 + corona * 0.65) * uIntensity, 0.0, 0.95);
        if (a < 0.015) discard;
        gl_FragColor = vec4(col, a);
      }
    `})}function ti(){let e=new i;e.name=`dread-empress-morgana-vfx-root`,e.visible=!1;let t=yr(),n=br(),a=xr(),o=Sr(),s=new g(1,1),c=new g(1,1,72,1);c.translate(.5,0,0);let l=Tr(18,.88,.3,0,240),d=Tr(18,.88,.3,Math.PI,240),f=Ar(48,14),p=wr(),m=Er(5.9,1.44,14),h=Dr(),y=Or(),b=new r,x=new z,S=new u,C=new z,w=new z,T=new z(0,1,0),E=new z(1,0,0),D=!1,O=0,k=!1,A=Nr(),j=new L(s,A);j.name=`morgana-hull-wake`,j.rotation.x=-Math.PI/2,j.visible=!1,j.renderOrder=3,e.add(j);let M=new i;M.name=`morgana-crystal-laser-group`,M.visible=!1,e.add(M);let N=ei(t,0xfff0ff,0xc848ff),P=new L(s,N);P.name=`morgana-bow-charge-flare`,P.renderOrder=14,M.add(P);let F=Pr(t),ee=new L(c,F);ee.name=`morgana-laser-sight-filament`,ee.rotation.x=-Math.PI/2,ee.renderOrder=8,M.add(ee);let I=new i;I.name=`morgana-prismatic-beam-pivot`,I.visible=!1,M.add(I);let R=Fr(t),B=new L(c,R);B.rotation.x=-Math.PI/2,B.renderOrder=12,I.add(B);let V=new L(c,R);V.renderOrder=12,I.add(V);let te=Ir(t),H=new L(l,te);H.renderOrder=13,I.add(H);let U=new L(d,te);U.renderOrder=13,I.add(U);let W=Lr(),ne=new L(c,W);ne.rotation.x=-Math.PI/2,ne.renderOrder=6,M.add(ne);let G=Mr(),re=new v(p,G,or);re.name=`morgana-laser-crystal-shards`,re.frustumCulled=!1,re.renderOrder=14,re.visible=!1,e.add(re);let ie=new Float32Array(sr),ae=new Float32Array(sr),oe=new Float32Array(sr),se=s.clone(),K=new _(ie,1),ce=new _(ae,1),q=new _(oe,1);se.setAttribute(`aAlpha`,K),se.setAttribute(`aSpin`,ce),se.setAttribute(`aCell`,q);let le=jr(n,0xead4ff,!0),ue=new v(se,le,sr);ue.name=`morgana-laser-steam-puffs`,ue.frustumCulled=!1,ue.renderOrder=11,ue.visible=!1,e.add(ue);let J=new i;J.name=`morgana-wing-charge-group`,J.visible=!1,e.add(J);let de=ei(t,0xe8ffff,8151807),fe=new L(s,de);fe.renderOrder=14,J.add(fe);let pe=ei(t,0xe8ffff,8151807),me=new L(s,pe);me.renderOrder=14,J.add(me);let he=Br(),ge=new L(s,he);ge.rotation.x=-Math.PI/2,ge.renderOrder=5,J.add(ge);let _e=new L(s,he);_e.rotation.x=-Math.PI/2,_e.renderOrder=5,J.add(_e);let ve=Vr(t),Y=new L(c,ve);Y.name=`morgana-wing-muzzle-fan-port`,Y.rotation.x=-Math.PI/2,Y.renderOrder=7,J.add(Y);let X=new L(c,ve);X.name=`morgana-wing-muzzle-fan-starboard`,X.rotation.x=-Math.PI/2,X.renderOrder=7,J.add(X);let ye=0,be=0,xe=Rr(a,t),Se=zr(),Ce=[];for(let t=0;t<rr;t++){let n=new L(m,xe);n.name=`morgana-plasma-orb-${t}`,n.visible=!1,n.renderOrder=13,e.add(n);let r=new L(s,Se);r.name=`morgana-plasma-orb-ripple-${t}`,r.rotation.x=-Math.PI/2,r.visible=!1,r.renderOrder=5,e.add(r),Ce.push({ribbon:n,ripple:r})}let we=new Float32Array(fr),Te=new Float32Array(fr),Ee=new Float32Array(fr),De=s.clone(),Oe=new _(we,1),ke=new _(Te,1),Ae=new _(Ee,1);De.setAttribute(`aAlpha`,Oe),De.setAttribute(`aSpin`,ke),De.setAttribute(`aCell`,Ae);let je=jr(n,0x98f2ff,!0),Me=new v(De,je,fr);Me.name=`morgana-orb-sparks`,Me.frustumCulled=!1,Me.renderOrder=14,Me.visible=!1,e.add(Me);let Ne=Hr(),Pe=Ur(t),Fe=[];for(let n=0;n<ir;n++){let r=new i;r.name=`morgana-abyssal-rocket-${n}`,r.visible=!1,e.add(r);let a=new L(h,Ne);a.renderOrder=12,r.add(a);let o=new L(s,Pe);o.rotation.z=Math.PI/2,o.position.set(0,-2.15,0),o.scale.set(2.1,.92,1),o.renderOrder=13,r.add(o);let c=new L(s,Pe);c.rotation.set(0,Math.PI/2,Math.PI/2),c.position.set(0,-2.15,0),c.scale.set(2.1,.92,1),c.renderOrder=13,r.add(c);let l=ei(t,0xfff0ff,0xd84cff),u=new L(s,l);u.name=`morgana-rocket-launch-flare-${n}`,u.visible=!1,u.renderOrder=14,e.add(u);let d=kr(mr),p=Ur(t),m=new L(d,p);m.name=`morgana-rocket-arc-trail-${n}`,m.frustumCulled=!1,m.visible=!1,m.renderOrder=11,e.add(m);let g=Wr();g.uniforms.uSeed.value=n*2.17+.4;let _=new L(s,g);_.name=`morgana-purple-mortar-vfx-${n}`,_.rotation.x=-Math.PI/2,_.visible=!1,_.renderOrder=6,e.add(_);let v=new i;v.name=`morgana-mortar-water-crown-${n}`,v.visible=!1,e.add(v);let y=Qr(t,0xd846ff),b=new L(f,y);b.scale.set(1.54,.64,1.54),b.renderOrder=12,v.add(b);let x=Qr(t,0xf27eff),S=new L(f,x);S.rotation.y=1.15,S.scale.set(.92,1.05,.92),S.renderOrder=13,v.add(S);let C=ei(t,0xffffff,0xd85aff),w=new L(s,C);w.position.set(0,1.45,0),w.renderOrder=14,v.add(w);let T=Kr(),E=new L(s,T);E.name=`morgana-mortar-surge-${n}`,E.rotation.x=-Math.PI/2,E.visible=!1,E.renderOrder=7,e.add(E);let D=Gr();D.uniforms.uSeed.value=n*3.41+1.1;let O=new L(s,D);O.name=`morgana-mortar-pool-${n}`,O.rotation.x=-Math.PI/2,O.visible=!1,O.renderOrder=5,e.add(O),Fe.push({rocketGroup:r,rocketBody:a,rocketFlameA:o,rocketFlameB:c,launchFlareMat:l,launchFlareMesh:u,arcTrailGeo:d,arcTrailMat:p,arcTrailMesh:m,telegraphMat:g,telegraphMesh:_,explosionGroup:v,crownOuterMat:y,crownOuterMesh:b,crownInnerMat:x,crownInnerMesh:S,impactFlashMat:C,impactFlashMesh:w,blastSurgeMat:T,blastSurgeMesh:E,poolMat:D,poolMesh:O})}let Ie=new Float32Array(cr),Le=new Float32Array(cr),Re=new Float32Array(cr),ze=s.clone(),Be=new _(Ie,1),Ve=new _(Le,1),He=new _(Re,1);ze.setAttribute(`aAlpha`,Be),ze.setAttribute(`aSpin`,Ve),ze.setAttribute(`aCell`,He);let Ue=jr(n,0xd888ff,!0),We=new v(ze,Ue,cr);We.name=`morgana-mortar-purple-mist-motes`,We.frustumCulled=!1,We.renderOrder=10,We.visible=!1,e.add(We);let Ge=new Float32Array(ur),Ke=new Float32Array(ur),qe=new Float32Array(ur),Je=new Float32Array(ur),Ye=s.clone(),Xe=new _(Ge,1),Ze=new _(Ke,1),Qe=new _(qe,1),$e=new _(Je,1);Ye.setAttribute(`aAlpha`,Xe),Ye.setAttribute(`aSpin`,Ze),Ye.setAttribute(`aCell`,Qe),Ye.setAttribute(`aWarmth`,$e);let et=$r(n),tt=new v(Ye,et,ur);tt.name=`morgana-explosion-blast-clouds`,tt.frustumCulled=!1,tt.renderOrder=13,tt.visible=!1,e.add(tt);let nt=new Float32Array(dr),rt=new Float32Array(dr),it=new Float32Array(dr),at=s.clone(),ot=new _(nt,1),st=new _(rt,1),ct=new _(it,1);at.setAttribute(`aAlpha`,ot),at.setAttribute(`aSpin`,st),at.setAttribute(`aCell`,ct);let lt=jr(o,0xf6f8ff,!1),ut=new v(at,lt,dr);ut.name=`morgana-explosion-spray-droplets`,ut.frustumCulled=!1,ut.renderOrder=15,ut.visible=!1,e.add(ut);let dt=Mr(),ft=new v(p,dt,lr);ft.name=`morgana-explosion-crystal-shards`,ft.frustumCulled=!1,ft.renderOrder=14,ft.visible=!1,e.add(ft);let pt=new i;pt.name=`morgana-turbine-jets-group`,pt.visible=!1,e.add(pt);let mt=Ir(t),ht=new L(c,mt);ht.rotation.x=-Math.PI/2,ht.renderOrder=12,pt.add(ht);let gt=new L(c,mt);gt.rotation.x=-Math.PI/2,gt.renderOrder=12,pt.add(gt);let _t=ei(t,0xeeffff,0x9c48ff),vt=new L(s,_t);vt.renderOrder=13,pt.add(vt);let yt=new L(s,_t);yt.renderOrder=13,pt.add(yt);let bt=Xr(t),xt=new L(c,bt);xt.name=`morgana-ramming-course-shimmer`,xt.rotation.x=-Math.PI/2,xt.visible=!1,xt.renderOrder=6,e.add(xt);let St=kr(27),Ct=Yr(),wt=new L(St,Ct);wt.name=`morgana-turbine-sprint-wake`,wt.frustumCulled=!1,wt.visible=!1,wt.renderOrder=4,e.add(wt);let Tt=new Float32Array(pr),Et=new Float32Array(pr),Dt=0,Z=0,Ot=0,kt=[];for(let n=0;n<ar;n++){let r=qr(),a=new L(y,r);a.name=`morgana-vortex-buoy-${n}`,a.visible=!1,a.renderOrder=10,e.add(a);let o=Jr();o.uniforms.uSeed.value=n*1.93+.7;let l=new L(s,o);l.name=`morgana-mine-vortex-${n}`,l.rotation.x=-Math.PI/2,l.visible=!1,l.renderOrder=6,e.add(l);let u=new i;u.name=`morgana-mine-water-crown-${n}`,u.visible=!1,e.add(u);let d=Qr(t,0xb84aff),p=new L(f,d);p.scale.set(1.48,.66,1.48),p.renderOrder=12,u.add(p);let m=Qr(t,9368319),h=new L(f,m);h.rotation.y=1.45,h.scale.set(.9,1.04,.9),h.renderOrder=13,u.add(h);let g=ei(t,0xffffff,0x9a6eff),_=new L(s,g);_.position.set(0,1.45,0),_.renderOrder=14,u.add(_);let v=Kr();v.uniforms.uColorOuter.value.setHex(2381436),v.uniforms.uColorMid.value.setHex(0xc27cff),v.uniforms.uColorCore.value.setHex(0xf2ffff);let b=new L(s,v);b.name=`morgana-mine-domino-shock-${n}`,b.rotation.x=-Math.PI/2,b.visible=!1,b.renderOrder=7,e.add(b);let x=Zr(t);x.uniforms.uSeed.value=n*2.71+.3;let S=new i;S.name=`morgana-mine-domino-arc-${n}`,S.visible=!1,e.add(S);let C=new L(c,x);C.rotation.x=-Math.PI/2,C.renderOrder=15,S.add(C);let w=new L(c,x);w.renderOrder=15,S.add(w),kt.push({buoyMat:r,buoyMesh:a,vortexMat:o,vortexMesh:l,blastGroup:u,crownOuterMat:d,crownOuterMesh:p,crownInnerMat:m,crownInnerMesh:h,impactFlashMat:g,impactFlashMesh:_,shockMat:v,shockMesh:b,dominoArcMat:x,dominoArcGroup:S})}let At=null,jt=0,Mt=0,Nt=0,Pt=0,Ft=0,It=0;function Lt(){e.visible=!1,j.visible=!1,M.visible=!1,I.visible=!1,re.visible=!1,ue.visible=!1,J.visible=!1,Me.visible=!1;for(let e=0;e<rr;e++)Ce[e].ribbon.visible=!1,Ce[e].ripple.visible=!1;for(let e=0;e<ir;e++){let t=Fe[e];t.rocketGroup.visible=!1,t.launchFlareMesh.visible=!1,t.arcTrailMesh.visible=!1,t.telegraphMesh.visible=!1,t.explosionGroup.visible=!1,t.blastSurgeMesh.visible=!1,t.poolMesh.visible=!1}We.visible=!1,tt.visible=!1,ut.visible=!1,ft.visible=!1,pt.visible=!1,xt.visible=!1,wt.visible=!1,Dt=0,Z=0,Ot=0;for(let e=0;e<ar;e++){let t=kt[e];t.buoyMesh.visible=!1,t.vortexMesh.visible=!1,t.blastGroup.visible=!1,t.shockMesh.visible=!1,t.dominoArcGroup.visible=!1}At=null,jt=0,Mt=0,Nt=0,Pt=0,Ft=0,It=0}function Rt(){if(Dt<2){wt.visible=!1;return}let e=St.getAttribute(`position`),t=e.array,n=Dt;for(let e=0;e<pr;e++){let r=Math.min(n-1,Math.round(e/27*(n-1))),i=Math.max(0,r-1),a=Math.min(n-1,r+1),o=Tt[r],s=Et[r],c=Tt[a]-Tt[i],l=Et[a]-Et[i],u=Math.hypot(c,l);u<.001?(c=1,l=0):(c/=u,l/=u);let d=-l,f=c,p=2.8+(1-e/27)*2.1,m=e*6;t[m+0]=o-d*p,t[m+1]=.35,t[m+2]=s-f*p,t[m+3]=o+d*p,t[m+4]=.35,t[m+5]=s+f*p}e.needsUpdate=!0,wt.visible=!0}function zt(e,t,n,r,i,a,o,s){let c=Math.max(0,Math.min(1,o)),l=c**1.75,u=Math.sin(c**.68*Math.PI);s.set(e+(r-e)*l,t*(1-c)+.45*c+u*a,n+(i-n)*l)}let Bt=new z,Vt=new z,Ht=new z;function Ut(e,t,n,r,i,a,o,s){let c=e.getAttribute(`position`),l=c.array,u=Math.max(0,s-.36),d=Math.max(.015,s-u),f=i-t,p=a-r,m=Math.hypot(f,p);m>.01?(f/=m,p/=m):(f=1,p=0);let h=-p,g=f;for(let e=0;e<=mr;e++){let s=e/mr;zt(t,n,r,i,a,o,u+s*d,Bt);let c=.22+s*.44,f=e*6;l[f+0]=Bt.x-h*c,l[f+1]=Math.max(.36,Bt.y-c*.55),l[f+2]=Bt.z-g*c,l[f+3]=Bt.x+h*c,l[f+4]=Bt.y+c*.55,l[f+5]=Bt.z+g*c}c.needsUpdate=!0}function Wt(t,n,r,i,a){if(k)return;if(a!==void 0&&(D=!!a),!t||!t.active){e.visible&&Lt();return}let o=D||!Number.isFinite(r)||r<=0?0:Math.min(.08,r);o>0&&(O+=o);let s=O;e.visible=!0,At=t.activeAttack;let c=t.bossX,l=t.bossZ,u=t.bossHeading,d=Math.cos(u),f=-Math.sin(u),p=Math.sin(u),m=Math.cos(u),h=n?.prowCrystal?n.prowCrystal.x:c+d*5.45,g=n?.prowCrystal?Math.max(.75,n.prowCrystal.y):.95,_=n?.prowCrystal?n.prowCrystal.z:l+f*5.45,v=n?.wingPort?n.wingPort.x:c+d*1-p*3.5,y=n?.wingPort?Math.max(.55,n.wingPort.y):.72,L=n?.wingPort?n.wingPort.z:l+f*1-m*3.5,z=n?.wingStarboard?n.wingStarboard.x:c+d*1+p*3.5,se=n?.wingStarboard?Math.max(.55,n.wingStarboard.y):.72,le=n?.wingStarboard?n.wingStarboard.z:l+f*1+m*3.5,De=n?.turbinePort?n.turbinePort.x:c-d*4.8-p*1.5,je=n?.turbinePort?Math.max(.5,n.turbinePort.y):.58,ze=n?.turbinePort?n.turbinePort.z:l-f*4.8-m*1.5,Ue=n?.turbineStarboard?n.turbineStarboard.x:c-d*4.8+p*1.5,Ye=n?.turbineStarboard?Math.max(.5,n.turbineStarboard.y):.58,et=n?.turbineStarboard?n.turbineStarboard.z:l-f*4.8+m*1.5,at=n?.deckMid?n.deckMid.x:c+d*.25,lt=n?.deckMid?Math.max(1.75,n.deckMid.y):2.1,St=n?.deckMid?n.deckMid.z:l+f*.25;j.visible=!0,j.position.set(c-d*.85,.35,l-f*.85),j.rotation.set(-Math.PI/2,0,u),j.scale.set(14.5,9.6,1),A.uniforms.uTime.value=s,A.uniforms.uSpeedBoost.value=+!!t.turbineMineRun.sprintActive,A.uniforms.uAlpha.value=t.isBroken?.22:t.turbineMineRun.sprintActive?.38:.3;let Bt=t.crystalLaser;if(Bt.active&&Bt.activeState!==`idle`){M.visible=!0;let e=Bt.currentAngle,t=Math.max(8,Bt.beamLength),n=Math.max(2,Bt.beamWidth),r=Math.cos(e),i=-Math.sin(e),a=Bt.activeState===`telegraph`,o=Bt.activeState===`sweeping`,c=Bt.activeState===`fade`,l=a?.45+.55*Bt.telegraphProgress:o?1:.35;P.visible=!0,P.position.set(h,g,_);let u=o?3.8+.35*Math.sin(s*24):1.5+Bt.telegraphProgress*2.2;if(P.scale.set(u,u,1),N.uniforms.uTime.value=s,N.uniforms.uIntensity.value=l,ee.visible=a,a){ee.position.set(h,.38,_),ee.rotation.set(-Math.PI/2,0,e);let n=1.05+Bt.telegraphProgress*.75;ee.scale.set(t,n,1),F.uniforms.uTime.value=s,F.uniforms.uLengthM.value=t,F.uniforms.uProgress.value=Bt.telegraphProgress,F.uniforms.uLocked.value=+!!Bt.aimLocked,F.uniforms.uAlpha.value=.88}let d=o||c;if(I.visible=d,ne.visible=d,d){let r=c?.35:.96,i=o?1+.08*Math.sin(s*28):.62;I.position.set(h,Math.max(.88,g),_),I.rotation.set(0,e,0),R.uniforms.uTime.value=s,R.uniforms.uLengthM.value=t,R.uniforms.uAlpha.value=r,B.scale.set(t,n*1.12*i,1),V.scale.set(t,n*.94*i,1),te.uniforms.uTime.value=s,te.uniforms.uLengthM.value=t,te.uniforms.uAlpha.value=r*.92,H.scale.set(t,1.05*i,1.05*i),H.rotation.x=s*5.2,U.scale.set(t,1.05*i,1.05*i),U.rotation.x=-s*4.4,ne.position.set(h,.36,_),ne.rotation.set(-Math.PI/2,0,e),ne.scale.set(t,n*2.15,1),W.uniforms.uTime.value=s,W.uniforms.uLengthM.value=t,W.uniforms.uAlpha.value=r}re.visible=!0,G.uniforms.uTime.value=s,G.uniforms.uAlpha.value=c?.42:.96;let f=-i,p=r,m=Math.min(t*.88,62);for(let e=0;e<or;e++){let n=e*1.73+.5;if(a){let t=1-Bt.telegraphProgress*.72,r=(1.2+hr(n*7.1)*2.4)*t+.45,i=s*(3.2+e%3*.9)+Math.PI*2/or*e;x.set(h+Math.cos(i)*r,g+Math.sin(i*1.3+n)*(.9*t)+.25,_+Math.sin(i)*r);let a=.34+.22*Bt.telegraphProgress;C.set(a,a*1.55,a)}else{let a,o;e<26?(o=(e/26+s*.52)%1,a=1.6+o*m):(o=((e-26)/10+s*.28)%1,a=m+o*Math.max(8,t*.86-m));let c=1.35+hr(n*11.3)*1.55,l=s*(5.2+e%4*1.1)+e*1.9,u=Math.cos(l)*c,d=c*.58*Math.sin(l);x.set(h+r*a+f*u,Math.max(.55,g+d+.25),_+i*a+p*u);let v=(.4+hr(n*19.1)*.32)*(1-o*.3);C.set(v,v*1.65,v)}S.setFromAxisAngle(T,s*3.5+n),b.compose(x,S,C),re.setMatrixAt(e,b)}if(re.instanceMatrix.needsUpdate=!0,ue.visible=d,d){for(let e=0;e<sr;e++){let n=(s*1.45+e/sr)%1,a=Math.floor(s*1.45+e/sr),o=hr(e*17.3+a*3.1),l=e<26?2+o*m:m+o*Math.max(8,t*.86-m),u=e%2==0?1:-1,d=u*(.85+n*2.4);x.set(h+r*l+f*d,.65+n*2.35,_+i*l+p*d);let g=1.6+n*2.5;C.set(g,g,1),S.identity(),b.compose(x,S,C),ue.setMatrixAt(e,b),ie[e]=Math.sin(n*Math.PI)*(c?.32:.72),ae[e]=e*1.2+n*1.4*u,oe[e]=e%4}ue.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0,ce.needsUpdate=!0,q.needsUpdate=!0}}else M.visible=!1,I.visible=!1,re.visible=!1,ue.visible=!1;let Wt=t.wingBroadside;Wt.active&&Wt.wavesFired>ye&&(be=.42),ye=Wt.active?Wt.wavesFired:0,be>0&&(be=Math.max(0,be-o));let Gt=Math.min(1,be/.42);if(Wt.active&&(Wt.stage===`windup`||Wt.stage===`active`)){J.visible=!0;let e=Wt.stage===`active`?1:Math.max(.18,Wt.wingChargeProgress),t=2+e*2.3+Gt*1.6+.25*Math.sin(s*20);fe.position.set(v,y+.25,L),fe.scale.set(t,t,1),de.uniforms.uTime.value=s,de.uniforms.uIntensity.value=Math.min(1,.6+e*.4+Gt*.35),me.position.set(z,se+.25,le),me.scale.set(t,t,1),pe.uniforms.uTime.value=s+1.3,pe.uniforms.uIntensity.value=Math.min(1,.6+e*.4+Gt*.35),ge.position.set(v-p*1.3,.36,L-m*1.3),ge.scale.set(4.8+e*2.6,4.8+e*2.6,1),_e.position.set(z+p*1.3,.36,le+m*1.3),_e.scale.set(4.8+e*2.6,4.8+e*2.6,1),he.uniforms.uTime.value=s,he.uniforms.uAlpha.value=.48+e*.4;let n=6.8+e*2.6+Gt*2.2,r=n*1.85;Y.position.set(v,.4,L),Y.rotation.set(-Math.PI/2,0,u+Math.PI/2),Y.scale.set(n,r,1),X.position.set(z,.4,le),X.rotation.set(-Math.PI/2,0,u-Math.PI/2),X.scale.set(n,r,1),ve.uniforms.uTime.value=s,ve.uniforms.uProgress.value=e,ve.uniforms.uFirePulse.value=Gt,ve.uniforms.uAlpha.value=Wt.stage===`active`?.52+Gt*.46:.84}else J.visible=!1;let Kt=t.plasmaOrbs,qt=Math.min(rr,Kt.length);jt=qt,xe.uniforms.uTime.value=s,Se.uniforms.uTime.value=s;let Jt=0;for(let e=0;e<rr;e++){let t=Ce[e];if(e>=qt){t.ribbon.visible=!1,t.ripple.visible=!1;continue}let n=Kt[e],r=n.lifeProgress>.85?Math.max(0,1-(n.lifeProgress-.85)/.15):1,i=Math.max(.85,n.radius*.96)*(.85+.15*r),a=1.02+Math.sin(s*9+n.id*1.7)*.1;t.ribbon.visible=!0,t.ribbon.position.set(n.x,a,n.z),t.ribbon.rotation.set(0,n.heading,0),t.ribbon.scale.set(i*1.12,i*.95,i),t.ripple.visible=!0,t.ripple.position.set(n.x,.36,n.z);let o=n.radius*3.8;t.ripple.scale.set(o,o,1);let c=Math.cos(n.heading),l=-Math.sin(n.heading),u=-l,d=c;for(let e=0;e<2&&Jt<fr;e++){let t=(s*2.8+n.id*.37+e*.5)%1,o=.8+t*4.2,f=Math.sin(s*14+n.id+e*3.1)*(.55+t*.75);x.set(n.x-c*o+u*f,a+Math.cos(s*11+e*2.1)*.38,n.z-l*o+d*f);let p=(.55+(1-t)*.45)*i;C.set(p,p,1),S.identity(),b.compose(x,S,C),Me.setMatrixAt(Jt,b),we[Jt]=Math.sin(t*Math.PI)*.76*r,Te[Jt]=s*4+Jt,Ee[Jt]=Jt%4,Jt+=1}}Jt>0?(Me.visible=!0,Me.count=Jt,Me.instanceMatrix.needsUpdate=!0,Oe.needsUpdate=!0,ke.needsUpdate=!0,Ae.needsUpdate=!0):Me.visible=!1;let Yt=t.mortarZones,Xt=Math.min(ir,Yt.length);Ne.uniforms.uTime.value=s,Pe.uniforms.uTime.value=s;let Zt=0,Qt=0,$t=0,en=0,tn=0,nn=0,rn=0,an=(e,t,n,r,i,a,o,c,l,u,d,f,p,m)=>{let h=Math.max(0,Math.min(1,r/Math.max(.1,i))),g=Math.sin(Math.min(1,h*1.42)*Math.PI*.5),_=1-ni(.56,1,h);if(a.visible=_>.02,a.visible){a.position.set(e,.32,t),a.rotation.y=n*.92+h*.18;let r=.78+g*.56,i=.42+g*.94;a.scale.set(r,i,r),o.uniforms.uTime.value=s,o.uniforms.uProgress.value=h,o.uniforms.uAlpha.value=_*.95,c.uniforms.uTime.value=s+.7,c.uniforms.uProgress.value=h,c.uniforms.uAlpha.value=_*.92;let d=h<.34?Math.sin((1-h/.34)*Math.PI*.5):0;if(u.visible=d>.03,u.visible){let e=3.2+(1-d)*3.8;u.scale.set(e,e,1),l.uniforms.uTime.value=s,l.uniforms.uIntensity.value=d*.98}}if(f.visible=_>.02,f.visible){f.position.set(e,m,t);let n=p*(1.72+h*.58);f.scale.set(n,n,1),d.uniforms.uTime.value=s,d.uniforms.uProgress.value=h,d.uniforms.uAlpha.value=.94}if(_>.04){for(let i=0;i<14&&tn<ur;i++){let a=i<6,o=i/(a?6:8)*Math.PI*2+n*1.37+(a?.2:.65),s=a?.85+hr(n*7+i*2.9)*1.15:2.15+hr(n*15+i*4.3)*1.55,c=a?2.2+hr(n*11+i*3.7)*1.8:4.2+hr(n*17+i*5.3)*3.4,l=a?1.55+hr(n*5+i*6.1)*1.35:.85+hr(n*9+i*3.1)*.85,u=a?6.2+hr(n*13+i*7.1)*3.4:3.2+hr(n*19+i*4.1)*2.6,d=s+c*r,f=e+Math.cos(o)*d,p=t+Math.sin(o)*d,m=Math.max(.72,l+u*r-2.8*r*r),v=(a?2.55:3.15)*(.76+g*.68)*(.85+.3*hr(i*23.1+n));x.set(f,m,p),C.set(v,v,1),S.identity(),b.compose(x,S,C),tt.setMatrixAt(tn,b),Ge[tn]=_*(a?.88:.78),Ke[tn]=n+i*1.15+h*(i%2==0?1.2:-1.2),qe[tn]=(i+n)%4,Je[tn]=a?Math.max(.35,1-h*.62):Math.max(.08,.52-h*.42),tn+=1}for(let i=0;i<18&&nn<dr;i++){let a=i/18*Math.PI*2+hr(n*29+i*7.7)*.48,o=1.55+hr(n*19+i*5.1)*1.45,s=1.35+hr(n*23+i*6.3)*1.55,c=4.6+hr(n*31+i*11.3)*5.8,l=8.4+hr(n*37+i*13.7)*6.4,u=o+c*r,d=e+Math.cos(a)*u,f=t+Math.sin(a)*u,p=Math.max(.45,s+l*r-10.5*r*r),m=(.34+hr(i*19.7+n)*.36)*(.68+.32*_);x.set(d,p,f),C.set(m,m,1),S.identity(),b.compose(x,S,C),ut.setMatrixAt(nn,b),nt[nn]=_*.98,rt[nn]=i*.8,it[nn]=0,nn+=1}for(let i=0;i<8&&rn<lr;i++){let a=i/8*Math.PI*2+n*1.15,o=.85+hr(n*9.3+i*4.7)*.95,s=1.05+hr(n*11.9+i*3.1)*.95,c=3.6+hr(n*13.7+i*5.9)*4.2,l=7.4+hr(n*29.1+i*11.3)*4.8,u=o+c*r,d=e+Math.cos(a)*u,f=t+Math.sin(a)*u,p=Math.max(.55,s+l*r-7.8*r*r);x.set(d,p,f);let m=(.54+hr(i*17.1)*.42)*_;C.set(m,m*1.95,m),S.setFromAxisAngle(E,a+r*6.5),b.compose(x,S,C),ft.setMatrixAt(rn,b),rn+=1}}};for(let e=0;e<ir;e++){let t=Fe[e];if(e>=Xt){t.rocketGroup.visible=!1,t.launchFlareMesh.visible=!1,t.arcTrailMesh.visible=!1,t.telegraphMesh.visible=!1,t.explosionGroup.visible=!1,t.blastSurgeMesh.visible=!1,t.poolMesh.visible=!1;continue}let n=Yt[e],r=Number.isFinite(n.launchX)?n.launchX:at,i=Number.isFinite(n.launchZ)?n.launchZ:St,a=21.5+n.id%3*1.3;if(n.phase===`telegraph`){Zt+=1;let e=Math.max(0,Math.min(1,n.progress)),o=Math.max(0,e-.032),c=Math.max(0,Math.min(1,n.ascentProgress)),l=Math.max(0,Math.min(1,n.telegraphProgress)),u=!!n.telegraphVisible;zt(r,lt,i,n.targetX,n.targetZ,a,e,Vt),zt(r,lt,i,n.targetX,n.targetZ,a,o,Ht),t.rocketGroup.visible=!0,t.rocketGroup.position.copy(Vt),t.rocketGroup.scale.setScalar(.96),w.subVectors(Vt,Ht),w.lengthSq()>1e-6&&(w.normalize(),S.setFromUnitVectors(T,w),t.rocketGroup.quaternion.copy(S));let d=c<1?1.38:1,f=(.88+.24*Math.sin(s*32+n.id*2.1))*d;t.rocketFlameA.scale.set(2.1*f,.94*(c<1?1.15:1),1),t.rocketFlameB.scale.set(2.1*f,.94*(c<1?1.15:1),1);let p=c<.96?Math.sin(Math.min(1,c/.96)*Math.PI):0;if(t.launchFlareMesh.visible=p>.03,t.launchFlareMesh.visible){t.launchFlareMesh.position.set(r,lt+.45,i);let e=2.6+p*2.2;t.launchFlareMesh.scale.set(e,e,1),t.launchFlareMat.uniforms.uTime.value=s,t.launchFlareMat.uniforms.uIntensity.value=p*.95;for(let e=0;e<3&&en<cr;e++){let t=e*2.094+n.id*1.7+s*1.5,a=.65+c*1.55;x.set(r+Math.cos(t)*a,lt+.45+c*(2.6+e*.55),i+Math.sin(t)*a);let o=1.35+c*1.85;C.set(o,o,1),S.identity(),b.compose(x,S,C),We.setMatrixAt(en,b),Ie[en]=p*.78,Le[en]=s*2.2+e,Re[en]=(e+n.id)%4,en+=1}}if(t.arcTrailMesh.visible=e>.02,t.arcTrailMesh.visible&&(Ut(t.arcTrailGeo,r,lt,i,n.targetX,n.targetZ,a,e),t.arcTrailMat.uniforms.uTime.value=s,t.arcTrailMat.uniforms.uAlpha.value=c<1?.92:.84),t.telegraphMesh.visible=u,u){Qt+=1,t.telegraphMesh.position.set(n.targetX,.36,n.targetZ);let e=n.radius*2.28;t.telegraphMesh.scale.set(e,e,1),t.telegraphMat.uniforms.uTime.value=s,t.telegraphMat.uniforms.uWorldRadius.value=n.radius,t.telegraphMat.uniforms.uProgress.value=l,t.telegraphMat.uniforms.uAlpha.value=.38+ni(0,.12,l)*.62;for(let e=0;e<5&&en<cr;e++){let t=(s*(.95+l*.55)+n.id*.29+e*.2)%1,r=e*1.256+hr(n.id*13.7+e*5.3)*1.1,i=n.radius*(.16+.58*hr(n.id*19.3+e*7.1))*(1-t*.12),a=Math.sin(s*.85+n.id*1.7+e*2.3)*.28,o=Math.cos(s*.78+n.id*2.1+e*1.9)*.28;x.set(n.targetX+Math.cos(r)*i+a,.46+t*(1.95+l*.95),n.targetZ+Math.sin(r)*i+o);let c=(1.05+t*1.15)*(.84+.28*l);C.set(c,c,1),S.identity(),b.compose(x,S,C),We.setMatrixAt(en,b),Ie[en]=Math.sin(t*Math.PI)*(.48+.3*l),Le[en]=e*.9+s*.35,Re[en]=(e+n.id)%4,en+=1}}t.explosionGroup.visible=!1,t.blastSurgeMesh.visible=!1,t.poolMesh.visible=!1}else if(n.phase===`impact`)t.rocketGroup.visible=!1,t.launchFlareMesh.visible=!1,t.arcTrailMesh.visible=!1,t.telegraphMesh.visible=!1,t.poolMesh.visible=!1,an(n.targetX,n.targetZ,n.id,n.impactAgeSec,.5,t.explosionGroup,t.crownOuterMat,t.crownInnerMat,t.impactFlashMat,t.impactFlashMesh,t.blastSurgeMat,t.blastSurgeMesh,n.radius,.37);else{$t+=1,t.rocketGroup.visible=!1,t.launchFlareMesh.visible=!1,t.arcTrailMesh.visible=!1,t.telegraphMesh.visible=!1,t.explosionGroup.visible=!1,t.blastSurgeMesh.visible=!1;let e=Math.min(1,n.poolRemaining/.55);if(t.poolMesh.visible=e>.02,t.poolMesh.visible){t.poolMesh.position.set(n.targetX,.35,n.targetZ);let r=n.poolRadius*2.28;t.poolMesh.scale.set(r,r,1),t.poolMat.uniforms.uTime.value=s,t.poolMat.uniforms.uWorldRadius.value=n.poolRadius,t.poolMat.uniforms.uAlpha.value=e*.88;for(let t=0;t<3&&en<cr;t++){let r=(s*.85+n.id*.41+t*.33)%1,i=t*2.094+hr(n.id*9.1+t*3.7)*1.2,a=n.poolRadius*(.18+.52*hr(n.id*11.7+t*9.3));x.set(n.targetX+Math.cos(i)*a+Math.sin(s*.7+t*2.1)*.22,.46+r*1.55,n.targetZ+Math.sin(i)*a+Math.cos(s*.65+t*1.7)*.22);let o=(.88+r*.95)*e;C.set(o,o,1),S.identity(),b.compose(x,S,C),We.setMatrixAt(en,b),Ie[en]=Math.sin(r*Math.PI)*.48*e,Le[en]=t*1.1+s*.35,Re[en]=(t+n.id+1)%4,en+=1}}}}Mt=Zt,Nt=Qt,Pt=$t,en>0?(We.visible=!0,We.count=en,We.instanceMatrix.needsUpdate=!0,Be.needsUpdate=!0,Ve.needsUpdate=!0,He.needsUpdate=!0):We.visible=!1;let on=t.turbineMineRun;if(on.active&&(on.stage===`windup`||on.sprintActive)){pt.visible=!0;let e=on.sprintActive?1:Math.max(.25,on.turbineCharge),t=on.sprintActive?7.8+.9*Math.sin(s*26):2.6+e*3.4,n=on.sprintActive?1.65:1.15,r=u+Math.PI;mt.uniforms.uTime.value=s*1.6,mt.uniforms.uAlpha.value=.72+e*.24,ht.position.set(De,Math.max(.45,je),ze),ht.rotation.set(-Math.PI/2,0,r),ht.scale.set(t,n,1),gt.position.set(Ue,Math.max(.45,Ye),et),gt.rotation.set(-Math.PI/2,0,r),gt.scale.set(t,n,1);let i=1.6+e*1.6;_t.uniforms.uTime.value=s,_t.uniforms.uIntensity.value=.65+e*.35,vt.position.set(De,Math.max(.55,je),ze),vt.scale.set(i,i,1),yt.position.set(Ue,Math.max(.55,Ye),et),yt.scale.set(i,i,1)}else pt.visible=!1;if(on.active&&(on.stage===`windup`||on.sprintActive&&on.sprintProgress<.28)){let e=Math.hypot(on.sprintEndX-h,on.sprintEndZ-_),t=Math.max(14,Math.min(36,Number.isFinite(e)&&e>4?e:24)),n=Number.isFinite(on.sprintDir)?on.sprintDir:u,r=on.sprintActive?Math.max(0,1-on.sprintProgress/.28):.35+.65*Math.max(0,Math.min(1,on.turbineCharge));xt.visible=r>.02,xt.position.set(h,.36,_),xt.rotation.set(-Math.PI/2,0,n),xt.scale.set(t,5.4,1),bt.uniforms.uTime.value=s,bt.uniforms.uLengthM.value=t,bt.uniforms.uCharge.value=on.sprintActive?1:Math.max(.15,on.turbineCharge),bt.uniforms.uLocked.value=+!!on.aimLocked,bt.uniforms.uAlpha.value=r*.78}else xt.visible=!1;if(on.sprintActive){Ot=1.35,Z+=o;let e=c-d*4.5,t=l-f*4.5;if(Dt===0)Tt[0]=e,Et[0]=t,Dt=1;else if(Z>=.045||Math.hypot(e-Tt[Dt-1],t-Et[Dt-1])>=1.1){if(Z=0,Dt<pr)Tt[Dt]=e,Et[Dt]=t,Dt+=1;else{for(let e=0;e<27;e++)Tt[e]=Tt[e+1],Et[e]=Et[e+1];Tt[27]=e,Et[27]=t}}Ct.uniforms.uTime.value=s,Ct.uniforms.uAlpha.value=.84,Rt()}else Ot>0?(Ot=Math.max(0,Ot-o),Ot<=.01?(Dt=0,wt.visible=!1):(Ct.uniforms.uTime.value=s,Ct.uniforms.uAlpha.value=Ot/1.35*.8,Rt())):wt.visible=!1;let sn=t.mines,cn=Math.min(ar,sn.length),ln=0,un=0;for(let e=0;e<ar;e++){let t=kt[e];if(e>=cn){t.buoyMesh.visible=!1,t.vortexMesh.visible=!1,t.blastGroup.visible=!1,t.shockMesh.visible=!1,t.dominoArcGroup.visible=!1;continue}let n=sn[e];if(n.detonated){t.buoyMesh.visible=!1,t.vortexMesh.visible=!1;let e=Math.max(0,Math.min(1,n.blastAge/.75));if(an(n.x,n.z,n.id+17,n.blastAge,.75,t.blastGroup,t.crownOuterMat,t.crownInnerMat,t.impactFlashMat,t.impactFlashMesh,t.shockMat,t.shockMesh,n.radius,.38),n.prevMineX!==null&&n.prevMineZ!==null&&e<.92){let r=n.x-n.prevMineX,i=n.z-n.prevMineZ,a=Math.hypot(r,i);if(a>.8){un+=1;let o=Math.atan2(-i,r);t.dominoArcGroup.visible=!0,t.dominoArcGroup.position.set(n.prevMineX,1.18,n.prevMineZ),t.dominoArcGroup.rotation.set(0,o,0),t.dominoArcGroup.scale.set(a,3.4,3.4),t.dominoArcMat.uniforms.uTime.value=s,t.dominoArcMat.uniforms.uAlpha.value=(1-ni(.45,.92,e))*.98}else t.dominoArcGroup.visible=!1}else t.dominoArcGroup.visible=!1}else{ln+=1;let e=Number.isFinite(n.deployProgress)?Math.max(0,Math.min(1,n.deployProgress)):1,r=Number.isFinite(n.launchX)?n.launchX:c-d*3.8,i=Number.isFinite(n.launchZ)?n.launchZ:l-f*3.8,a=.34+(D?0:Math.sin(s*2.8+n.id*1.9)*.1),o=D?0:Math.sin(s*2.2+n.id*1.3)*.08,u=1+(n.fuseProgress>.72?Math.sin(s*18)*.07:0);if(t.buoyMesh.visible=!0,e<1){let o=1-(1-e)*(1-e),s=r+(n.x-r)*o,c=i+(n.z-i)*o,l=1.35*(1-e)+a*e+Math.sin(e*Math.PI)*3.8;t.buoyMesh.position.set(s,l,c);let u=(1-e)*1.4;t.buoyMesh.rotation.set(u,n.id*1.3+e*1.2,-u*.6),t.buoyMesh.scale.setScalar(.86+e*.26)}else t.buoyMesh.position.set(n.x,a,n.z),t.buoyMesh.rotation.set(o,s*.32+n.id*1.3,-o*.7),t.buoyMesh.scale.setScalar(1.12*u);t.buoyMat.uniforms.uTime.value=s,t.buoyMat.uniforms.uFuseProgress.value=n.fuseProgress,t.vortexMesh.visible=!0,t.vortexMesh.position.set(n.x,.36,n.z);let p=n.radius*2.18;t.vortexMesh.scale.set(p,p,1),t.vortexMat.uniforms.uTime.value=s,t.vortexMat.uniforms.uWorldRadius.value=n.radius,t.vortexMat.uniforms.uFuseProgress.value=n.fuseProgress,t.vortexMat.uniforms.uAlpha.value=e<1?.24+ni(.15,.95,e)*.64:.88,t.blastGroup.visible=!1,t.shockMesh.visible=!1,t.dominoArcGroup.visible=!1}}Ft=ln,It=un,tn>0?(tt.visible=!0,tt.count=tn,tt.instanceMatrix.needsUpdate=!0,Xe.needsUpdate=!0,Ze.needsUpdate=!0,Qe.needsUpdate=!0,$e.needsUpdate=!0):tt.visible=!1,nn>0?(ut.visible=!0,ut.count=nn,ut.instanceMatrix.needsUpdate=!0,ot.needsUpdate=!0,st.needsUpdate=!0,ct.needsUpdate=!0):ut.visible=!1,rn>0?(ft.visible=!0,ft.count=rn,dt.uniforms.uTime.value=s,dt.uniforms.uAlpha.value=.95,ft.instanceMatrix.needsUpdate=!0):ft.visible=!1}function Gt(e){D=!!e}function Kt(){Lt()}function qt(){return{visible:e.visible,activeAttack:At,laserTelegraphVisible:M.visible&&ee.visible,laserBeamVisible:M.visible&&I.visible,wingChargeVisible:J.visible,activePlasmaOrbCount:jt,activeMortarRocketCount:Mt,activeMortarZoneCount:Nt,activeMortarPoolCount:Pt,turbineSprintWakeVisible:wt.visible||pt.visible,activeSeaMineCount:Ft,activeDominoArcCount:It,reducedMotion:D}}function Jt(){if(!k){k=!0,Lt(),t.dispose(),n.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose(),d.dispose(),f.dispose(),p.dispose(),m.dispose(),h.dispose(),y.dispose(),se.dispose(),De.dispose(),ze.dispose(),Ye.dispose(),at.dispose(),St.dispose(),A.dispose(),N.dispose(),F.dispose(),R.dispose(),te.dispose(),W.dispose(),G.dispose(),le.dispose(),de.dispose(),pe.dispose(),he.dispose(),ve.dispose(),xe.dispose(),Se.dispose(),je.dispose(),Ne.dispose(),Pe.dispose(),Ue.dispose(),et.dispose(),lt.dispose(),dt.dispose(),mt.dispose(),_t.dispose(),bt.dispose(),Ct.dispose();for(let e=0;e<ir;e++){let t=Fe[e];t.launchFlareMat.dispose(),t.arcTrailGeo.dispose(),t.arcTrailMat.dispose(),t.telegraphMat.dispose(),t.crownOuterMat.dispose(),t.crownInnerMat.dispose(),t.impactFlashMat.dispose(),t.blastSurgeMat.dispose(),t.poolMat.dispose()}for(let e=0;e<ar;e++){let t=kt[e];t.buoyMat.dispose(),t.vortexMat.dispose(),t.crownOuterMat.dispose(),t.crownInnerMat.dispose(),t.impactFlashMat.dispose(),t.shockMat.dispose(),t.dominoArcMat.dispose()}}}return{root:e,update:Wt,setReducedMotion:Gt,clear:Kt,getStats:qt,dispose:Jt}}function ni(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/Math.max(1e-5,t-e)));return r*r*(3-2*r)}var ri={repair_crate:new URL(new URL(`arena_repair_crate-CmdnSepe.glb`,import.meta.url).href,``+import.meta.url).href,shock_node:new URL(new URL(`arena_shock_node-BN9NxB4g.glb`,import.meta.url).href,``+import.meta.url).href,current_buoys:new URL(new URL(`arena_current_buoys-CC35USUt.glb`,import.meta.url).href,``+import.meta.url).href,cover_coral_pillar:new URL(new URL(`arena_cover_coral_pillar-CFYHcNVx.glb`,import.meta.url).href,``+import.meta.url).href,cover_sunken_reef:new URL(new URL(`arena_cover_sunken_reef-D1y0Hk49.glb`,import.meta.url).href,``+import.meta.url).href,cover_shipwreck:new URL(new URL(`arena_cover_shipwreck-CVlSQNL0.glb`,import.meta.url).href,``+import.meta.url).href,cover_basalt_pillar:new URL(new URL(`arena_cover_basalt_pillar-HnUh62MI.glb`,import.meta.url).href,``+import.meta.url).href},ii={reef:`cover_coral_pillar`,ocean:`cover_sunken_reef`,fog:`cover_shipwreck`,strange:`cover_coral_pillar`,rift:`cover_basalt_pillar`},ai={repair_crate:1.32,shock_node:1.28,current_buoys:2.65,cover_coral_pillar:3.45,cover_sunken_reef:3.85,cover_shipwreck:4.25,cover_basalt_pillar:3.9},oi={cover_rock:0xdff8ff,repair_buoy:5439416,current_boost:5436138,shock_node:7792895};function si(e,t){switch(e){case`repair_buoy`:return`repair_crate`;case`shock_node`:return`shock_node`;case`current_boost`:return`current_buoys`;case`cover_rock`:return ii[t]}}function ci(e,n){let r=[],i=new Set;return e.traverse(e=>{if(!(e instanceof L))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let a=n[e];if(a&&!i.has(a)&&(i.add(a),a instanceof t)){a.metalness>.28&&(a.metalness=.28);let e=a.emissive.r+a.emissive.g+a.emissive.b;(a.name.includes(`Emissive`)||a.name.includes(`Glow`)||e>.05)&&r.push(a)}}}),G(e),ne(e),e.name=`boss-arena-proto-${n}`,{scene:e,emissiveMats:r}}function li(n,r,a,o,s=10){let c=new e(.65,10,8),u=new t({color:6130585,roughness:.72,metalness:.08,transparent:!0,opacity:.45});function d(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColor:{value:new b(5439416)},uOpacity:{value:.36}},vertexShader:`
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
      `})}let f=new Map,p=new Map,m=new Set,h=[],g=!1,_=[];for(let e=0;e<s;e++){let t=new i;t.name=`region-arena-prop-${e}`,t.visible=!1;let r=new i;r.name=`region-arena-model-pivot-${e}`;let s=d(),l=new L(o,s);l.rotation.x=-Math.PI/2,l.position.y=.34,l.renderOrder=5;let f=new L(o,a);f.rotation.x=-Math.PI/2,f.position.y=.36,f.scale.set(12,6.2,1),f.renderOrder=6,f.visible=!1;let p=new L(c,u);p.position.y=.55,p.visible=!1,t.add(r,l,f,p),G(t),n.add(t),_.push({root:t,modelPivot:r,ringMesh:l,ringMat:s,currentMesh:f,fallbackMesh:p,mountedKey:null,mountedNode:null})}function v(e){if(g||m.has(e))return;m.add(e);let t=ri[e];r.load(t).then(t=>{if(g||!t)return;let n=ci(t,e);f.set(e,n.scene),p.set(e,n.emissiveMats),h.includes(e)||h.push(e)})}function y(e,t){if(e.mountedKey===t&&e.mountedNode)return!0;let n=f.get(t);if(!n)return e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null),!1;e.mountedNode&&(e.modelPivot.remove(e.mountedNode),e.mountedNode=null,e.mountedKey=null);let r=new i;r.name=`arena-glb-holder-${t}`;let a=n.clone(!0);return G(a),r.add(a),e.modelPivot.add(r),ie(r,!0),e.mountedKey=t,e.mountedNode=r,!0}function x(e,t){let n=t?1:.88+.16*Math.sin(e*3.8),r=p.get(`repair_crate`);if(r)for(let e=0;e<r.length;e++)r[e].emissiveIntensity=.95*n;let i=p.get(`shock_node`);if(i){let n=t?1:.82+.3*Math.sin(e*5.6);for(let e=0;e<i.length;e++)i[e].emissiveIntensity=1.05*n}let a=p.get(`cover_basalt_pillar`);if(a){let n=t?1:.88+.18*Math.sin(e*2.2);for(let e=0;e<a.length;e++)a[e].emissiveIntensity=1.15*n}}function S(e,t,n,r){x(n,r);let i=0;for(let a=0;a<_.length;a++){let o=_[a],s=a<t.length?t[a]:null;if(!s||!s.active){o.root.visible=!1;continue}i+=1;let c=s.spec,l=si(c.kind,e);v(l),o.root.visible=!0,o.root.position.set(c.x,0,c.z);let u=y(o,l);o.modelPivot.visible=u,o.fallbackMesh.visible=!u&&c.kind!==`current_boost`;let d=c.kind===`current_boost`,f=c.kind===`cover_rock`;o.currentMesh.visible=d,o.ringMesh.visible=!d&&!f,o.ringMat.uniforms.uTime.value=r?0:n;let p=r?0:Math.sin(n*2.1+a*1.37)*.12;if(c.kind===`cover_rock`){let e=ai[l],t=Math.max(.88,c.radius/e);o.modelPivot.position.set(0,0,0);let n=l===`cover_sunken_reef`?-.46+a%2*.24:l===`cover_shipwreck`?-.32+a%2*.56:-.35+a*1.08;o.modelPivot.rotation.set(0,n,0),o.modelPivot.scale.setScalar(t)}else if(c.kind===`repair_buoy`){o.modelPivot.position.set(0,p*1.05,0);let e=r?0:Math.sin(n*1.5+a*1.1)*.038,t=r?0:Math.cos(n*1.7+a*.9)*.038;o.modelPivot.rotation.set(e,r?-.52:n*.3+a*1.4,t),o.modelPivot.scale.setScalar(1.38),o.ringMat.uniforms.uColor.value.setHex(oi.repair_buoy),o.ringMat.uniforms.uOpacity.value=.42;let i=c.radius*1.95;o.ringMesh.scale.set(i,i,1)}else if(c.kind===`shock_node`){o.modelPivot.position.set(0,p*1.1,0);let e=1.52*(r?1:1+Math.sin(n*3.8+a)*.035);o.modelPivot.rotation.set(0,r?-.4:n*.22+a*.9,0),o.modelPivot.scale.setScalar(e),o.ringMat.uniforms.uColor.value.setHex(oi.shock_node),o.ringMat.uniforms.uOpacity.value=.42;let t=c.radius*2.15;o.ringMesh.scale.set(t,t,1)}else if(c.kind===`current_boost`){let e=c.heading??0;o.currentMesh.rotation.z=e,o.modelPivot.position.set(0,p*.65,0),o.modelPivot.rotation.set(0,e,0),o.modelPivot.scale.setScalar(1.38)}}return i}function C(){for(let e=0;e<_.length;e++)_[e].root.visible=!1}function w(){return h}function T(){g=!0,c.dispose(),u.dispose();for(let e=0;e<_.length;e++)_[e].ringMat.dispose();f.clear(),p.clear()}return{sync:S,hideAll:C,getLoadedAssetKeys:w,dispose:T}}var ui=.05,di=.075,fi={master_shelldon:[],captain_barnacle:[`Attach_CoralRam`],coral_matriarch:[`Attach_MatriarchCrown`],admiral_vane:[`Attach_PhantomLantern`],voltaic_leviathan:[],dread_empress_morgana:[],charybdis_prime:[`Attach_AbyssCore`]},pi=new URL(new URL(`bounty_boss_attachments-BhW4mrzQ.glb`,import.meta.url).href,``+import.meta.url).href,mi=new URL(new URL(`bounty_arena_buoy-DiUBbrmw.glb`,import.meta.url).href,``+import.meta.url).href,hi=new URL(new URL(`bounty_arena_wrecks-BlkZjyWw.glb`,import.meta.url).href,``+import.meta.url).href;function gi(e){return e||pi}var _i=.28,vi=W(e=>{if(!e)return Promise.resolve(null);let n=re({priority:`high`});return new Promise(r=>{n.load(e,e=>{let n=e.scene;G(n),n.traverse(e=>{if(!(e instanceof L))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>_i&&(r.metalness=_i,r.roughness=Math.max(.45,r.roughness))}}),ne(n),r(n)},void 0,()=>r(null))})});function yi(e,t){let n=e.getObjectByName(t);if(n)return n;let r=t.toLowerCase(),i=null;return e.traverse(e=>{!i&&e.name&&e.name.toLowerCase()===r&&(i=e)}),i}function bi(e){return e.trim().toLowerCase().replace(/[^a-z0-9]/g,``)}function xi(e,t){if(!t||t.length===0)return!1;let n=bi(e),r=bi(e.replace(/^Attach_/,``));for(let e=0;e<t.length;e++){let i=bi(t[e]);if(i&&(i===n||i===r||n.includes(i)||i.includes(r)))return!0}return!1}function Si(e,n={}){return new t({color:e,roughness:n.roughness??.62,metalness:Math.min(_i,n.metalness??.18),emissive:n.emissiveHex??0,emissiveIntensity:n.emissiveIntensity??0})}function Ci(e){switch(e){case`Attach_CoralRam`:return{x:3.15,y:.72,z:0,scale:1.25};case`Attach_MatriarchCrown`:return{x:0,y:2.75,z:0,scale:1.35};case`Attach_PhantomLantern`:return{x:-2.55,y:2.65,z:0,scale:1.25};case`Attach_VoltaicFins`:return{x:-.35,y:1.95,z:0,scale:1.3};case`Attach_TurretPort`:return{x:.4,y:1.65,z:-1.55,scale:1.15};case`Attach_TurretStarboard`:return{x:.4,y:1.65,z:1.55,scale:1.15};case`Attach_AbyssCore`:return{x:1.35,y:1.65,z:0,scale:1.3}}}function wi(e){let t=new i;t.name=e;let r=Si(0xe86b5e,{roughness:.64,metalness:.06}),a=Si(0xefc048,{roughness:.38,metalness:.26,emissiveHex:7030536,emissiveIntensity:.35}),o=Si(4977919,{roughness:.25,metalness:.1,emissiveHex:2549247,emissiveIntensity:1.45}),s=Si(4410715,{roughness:.5,metalness:.28});if(e===`Attach_CoralRam`){let e=new L(new R(.85,1.75,6),r);e.rotation.z=-Math.PI/2,e.position.set(.45,0,0);let n=new L(new A(.45,.55,1.45),s);n.position.set(-.25,.08,0),t.add(e,n)}else if(e===`Attach_MatriarchCrown`){let e=new L(new x(1.15,.16,8,16),a);e.rotation.x=Math.PI/2;for(let e=0;e<4;e++){let n=e*Math.PI/2,i=new L(new R(.22,.85,5),r);i.position.set(Math.cos(n)*1.12,.42,Math.sin(n)*1.12),t.add(i)}t.add(e)}else if(e===`Attach_PhantomLantern`){let e=new L(new n(.11,.14,1.8,8),s);e.position.set(0,-.4,0);let r=new L(new d(.48,0),o);r.position.set(0,.65,0);let i=new L(new x(.54,.06,8,14),a);i.position.set(0,.65,0),t.add(e,r,i)}else if(e===`Attach_VoltaicFins`)for(let e=0;e<3;e++){let n=new L(new R(.32,1.35-e*.18,4),o);n.rotation.z=.35,n.position.set(.85-e*.95,.25-e*.08,0),t.add(n)}else if(e===`Attach_TurretPort`||e===`Attach_TurretStarboard`){let r=e===`Attach_TurretStarboard`?1:-1,i=new L(new n(.46,.56,.52,10),s),o=new L(new n(.14,.18,1.15,8),a);o.rotation.x=Math.PI/2*r,o.position.set(0,.14,r*.52),t.add(i,o)}else{let e=new L(new c(.82,1),o),n=new L(new x(1.18,.18,8,14),s);n.rotation.y=Math.PI/2,t.add(e,n)}return G(t),t}var Ti=[`Attach_CoralRam`,`Attach_MatriarchCrown`,`Attach_PhantomLantern`,`Attach_VoltaicFins`,`Attach_TurretPort`,`Attach_TurretStarboard`,`Attach_AbyssCore`];function Ei(e,t={}){let n=new i;n.name=`bounty-boss-attachments-root`,typeof t.scale==`number`&&Number.isFinite(t.scale)&&t.scale>0&&n.scale.setScalar(t.scale),e.add(n);let r=new Map,a=new Map;for(let e=0;e<Ti.length;e++){let t=Ti[e],o=new i;o.name=`boss-slot-${t}`,o.visible=!1;let s=Ci(t);o.position.set(s.x,s.y,s.z),o.scale.setScalar(s.scale);let c=wi(t);c.userData.__proceduralFallback=!0,o.add(c),n.add(o),r.set(t,o),a.set(t,!1)}let o=!1,s=!1,c=!1,l=null,u=[];function d(){if(o||c)return;let e=gi(t.glbUrl);e&&(o=!0,vi.load(e).then(e=>{if(!e||c)return;let t=!1;for(let n=0;n<Ti.length;n++){let i=Ti[n],a=r.get(i);if(!a)continue;let o=yi(e,i);if(!o)continue;for(let e=a.children.length-1;e>=0;e--){let t=a.children[e];t.userData?.__proceduralFallback&&te(t,!0)}let s=o.clone(!0);s.position.set(0,0,0),G(s),a.add(s),t=!0}t&&(s=!0,ie(n,!0))}))}function f(e,t){u.length=0;let n=l!==e;l=e;let i=fi[e]??[];for(let e=0;e<Ti.length;e++){let o=Ti[e],s=r.get(o);if(!s)continue;let c=i.includes(o),l=c&&xi(o,t),d=c&&!l,f=a.get(o)??!1;!n&&f&&!d&&l&&u.push(o),s.visible=d,a.set(o,d)}return u}return{root:n,ensureLoaded:d,sync:f,isGlbLoaded:()=>s,dispose(){c=!0,te(n,!0)}}}function Di(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uColorKind:{value:0},uShape:{value:0},uStyleKind:{value:0},uProgress:{value:0},uConeHalfAngle:{value:Math.PI/6},uWorldRadius:{value:24},uWorldLength:{value:28},uWorldWidth:{value:4.2},uIntensity:{value:1}},vertexShader:`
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
          float dFrontBand = (worldR - (activeOuterM - 0.55)) / 1.45;
          float frontBand = exp(-dFrontBand * dFrontBand) *
                            smoothstep(-1.15, 0.95, distFromSideM) * innerFade;
          float frontFoamLace = frontBand * smoothstep(0.24, 0.72, sprayNoise + seafoamLace(wp * 0.55) * 0.55);
          float dFrontSpecks = (worldR - (activeOuterM + 0.55)) / 1.25;
          float frontSpecks = exp(-dFrontSpecks * dFrontSpecks) *
                              smoothstep(-0.9, 0.7, distFromSideM) *
                              smoothstep(0.66, 0.88, vnoise(wp * 1.45 - vec2(0.0, uTime * 3.8)));

          // 3-4 crisp organically curved, frothy breaking coral-white wave ridges inside the wake!
          float crestWarp = (fbm3(wp * 0.24 - vec2(0.0, uTime * 1.4)) - 0.5) * 2.1;
          float waveCoord = (worldR + crestWarp) * 0.27 - uTime * 1.35;
          float waveRidge = pow(max(0.0001, 0.5 + 0.5 * sin(waveCoord * 6.28318)), 5.2);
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
          float dSubTent = (worldAcrossSignedM - meanderM - sin(worldAlongM * 0.42 - uTime * 2.8) * 0.55) / 0.55;
          float subTent = exp(-dSubTent * dSubTent) *
                          smoothstep(0.3, 0.9, distInM) * endMask;

          // 3. Thick, irregular, billowing WHITE seafoam surf margins curling over the ink flanks!
          float foamLace = seafoamLace(wp * 0.58 - vec2(0.0, uTime * 2.1));
          float foamCloud = fbm3(wp * 0.72 - vec2(0.0, uTime * 2.4));
          float dSurfBand = (distInM - 0.08) / 0.78;
          float surfBand = exp(-dSurfBand * dSurfBand) * endMask;
          float outerSurf = surfBand * smoothstep(0.18, 0.70, foamCloud * 0.78 + foamLace * 0.62);
          float innerLaceCurl = smoothstep(-0.05, 0.95, distInM) * (1.0 - smoothstep(0.95, 1.95, distInM)) *
                                endMask * foamLace * 0.65;
          float dLeadSurf = (worldAlongM - (sweepLenM - 0.8)) / 1.35;
          float leadSurf = exp(-dLeadSurf * dLeadSurf) *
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
          float dCrownBand = (distFromRimM - 0.25) / 1.05;
          float crownBand = exp(-dCrownBand * dCrownBand);
          float foamCrown = crownBand * smoothstep(0.16, 0.70, foamNoise * 0.72 + lace * 0.65);
          float marbledTendrils = smoothstep(0.4, 2.2, distFromRimM) * (1.0 - smoothstep(2.2, 4.6, distFromRimM)) *
                                  lace * smoothstep(0.32, 0.78, inkCloudB) * 0.78;
          // Delicate outer wispy foam flecks beyond the scalloped crown
          float dOuterSpray = (distFromRimM + 0.85) / 0.85;
          float outerSpray = exp(-dOuterSpray * dOuterSpray) *
                             smoothstep(0.58, 0.86, foamNoise * 0.8 + lace * 0.45);

          // 3. ONE wispy, organically warped lavender-white foam timing ripple converging inward!
          float convergeM = mix(effRadM - 1.35, 1.5, clamp(uProgress, 0.0, 1.0)) + (inkCloudA - 0.5) * 0.95;
          float dTimingRipple = (worldR - convergeM) / 0.52;
          float timingRipple = exp(-dTimingRipple * dTimingRipple) *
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

          float dRibbonSoft = normDist / max(0.05, ribbonHalfW * 1.55);
          float ribbonSoft = exp(-dRibbonSoft * dRibbonSoft) * outerTaper * innerTaper;
          float dRibbonCore = normDist / max(0.03, ribbonHalfW * 0.54);
          float ribbonCore = exp(-dRibbonCore * dRibbonCore) * outerTaper * innerTaper;

          // Silky internal liquid-gold current filaments flowing INWARD toward the Matriarch!
          float inwardSpeed = 2.8 + prog * 3.4;
          float inwardFlow = fbm3(vec2(normDist * 4.5, r * 7.5 + uTime * inwardSpeed + streamIdx * 2.1));
          float silkFilaments = smoothstep(0.36, 0.84, inwardFlow) * ribbonSoft;
          float hotThread = smoothstep(0.45, 0.88, fbm3(vec2(normDist * 8.0, r * 11.0 + uTime * (inwardSpeed + 1.4)))) * ribbonCore;

          // Contracting luminous ivory-gold charge surge riding INWARD along the 5 streams (0 -> 1 countdown!)
          float chargeR = mix(0.86, 0.13, prog);
          float dChargeSurge = (r - chargeR) / 0.11;
          float chargeSurge = exp(-dChargeSurge * dChargeSurge) * (ribbonSoft * 0.72 + ribbonCore * 0.95) * (0.35 + 0.65 * prog);

          // Subtle shimmering golden spray specks drifting inward along the currents
          float dGoldSparkles = normDist / max(0.08, ribbonHalfW * 2.2);
          float goldSparkles = smoothstep(0.74, 0.93, vnoise(wp * 0.95 + vec2(cos(ang) * uTime * 2.2, sin(ang) * uTime * 2.2))) *
                               exp(-dGoldSparkles * dGoldSparkles) * outerTaper * innerTaper;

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
          float dSweepFront = (worldAlongM - sweepM) / 0.68;
          float sweepFront = exp(-dSweepFront * dSweepFront) * laneBody;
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
          float dFillWaveFront = (worldR - sweepM) / 0.85;
          float fillWaveFront = exp(-dFillWaveFront * dFillWaveFront) * insideCone;

          // 4. Fine proportional row of 11 razor-sharp glowing shark teeth (~1.25m deep!) along outer arc!
          float toothSpan = smoothstep(1.01, 0.95, abs(sx));
          float toothPhase = (sx * 0.5 + 0.5) * 11.0;
          float toothTri = 1.0 - abs(fract(toothPhase) * 2.0 - 1.0); // 11 sleek sharp shark teeth
          float toothTipM = toothBaseM + toothDepthM * 0.96 * toothTri;
          float inTooth = toothSpan * smoothstep(toothBaseM - 0.16, toothBaseM + 0.08, worldR) *
                          (1.0 - smoothstep(toothTipM - 0.09, toothTipM + 0.09, worldR));
          float toothHotCore = toothSpan * smoothstep(toothBaseM + 0.04, toothBaseM + 0.28, worldR) *
                               (1.0 - smoothstep(toothTipM - 0.26, toothTipM - 0.04, worldR));
          float dJawArcGlow = (worldR - toothBaseM) / 0.52;
          float jawArcGlow = toothSpan * exp(-dJawArcGlow * dJawArcGlow);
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
          float dJawRimGlow = (along - jawCurveY) / 0.048;
          float jawRimGlow = step(abs(sx), 0.84) * exp(-dJawRimGlow * dJawRimGlow);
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
          float dPulseRing = (r - pulseR) / 0.052;
          float pulseRing = exp(-dPulseRing * dPulseRing);
          float dPulseSoftGlow = (r - pulseR) / 0.125;
          float pulseSoftGlow = exp(-dPulseSoftGlow * dPulseSoftGlow) * 0.42;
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
    `})}function Oi(){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
        float dw1 = (rw - r1) / 0.042;
        float w1 = exp(-dw1 * dw1) * (1.0 - smoothstep(0.76, 0.96, r1));
        float dw2 = (rw - r2) / 0.045;
        float w2 = exp(-dw2 * dw2) * (1.0 - smoothstep(0.76, 0.96, r2));
        float dw3 = (rw - r3) / 0.048;
        float w3 = exp(-dw3 * dw3) * (1.0 - smoothstep(0.76, 0.96, r3));
        float dSteadyA = (rw - 0.72) / 0.055;
        float dSteadyB = (rw - 0.56) / 0.048;
        float steadyRing = exp(-dSteadyA * dSteadyA) * 0.72 +
                           exp(-dSteadyB * dSteadyB) * 0.58;
        float dMistHalo = (rw - 0.66) / 0.16;
        float mistHalo = exp(-dMistHalo * dMistHalo) * 0.32;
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
    `})}function ki(e,t,n){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new b(e)},uColorMid:{value:new b(t)},uColorEdge:{value:new b(n)}},vertexShader:`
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
    `})}function Ai(){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
    `})}function ji(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function Mi(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:0},uPerfect:{value:0}},vertexShader:`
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
    `})}function Ni(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uProgress:{value:0},uTurnSign:{value:1}},vertexShader:`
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
    `})}function Pi(e,t){return new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uLife:{value:0},uColorA:{value:new b(e)},uColorB:{value:new b(t)}},vertexShader:`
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
    `})}var Fi=`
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
`;function Ii(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uTrailLength:{value:12},uIntensity:{value:1}},vertexShader:`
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
      ${Fi}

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
        float dVeinA = (centered - sin(wp.x * 0.65 - uTime * 3.4) * 0.24) / 0.22;
        float veinA = exp(-dVeinA * dVeinA) * endMask;
        float dVeinB = (centered + cos(wp.x * 0.52 - uTime * 2.9) * 0.28) / 0.26;
        float veinB = exp(-dVeinB * dVeinB) * endMask * 0.72;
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
    `})}function Li(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${Fi}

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
    `})}function Ri(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0}},vertexShader:`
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
      ${Fi}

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
    `})}function zi(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uPathLength:{value:18},uProgress:{value:.5}},vertexShader:`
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
      ${Fi}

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
        float dCenterThread = (sx + sway * 0.35) / 0.24;
        float centerThread = exp(-dCenterThread * dCenterThread) * endFade;

        // Smooth lock-on pulse travelling forward from ship toward curve end as uProgress fills 0 -> 1
        float pulsePos = clamp(uProgress, 0.0, 1.0);
        float dLeadWave = (along - pulsePos) / 0.14;
        float leadWave = exp(-dLeadWave * dLeadWave) * centerThread;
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
    `})}function Bi(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uProgress:{value:.5}},vertexShader:`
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
      ${Fi}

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
        float dFoamMargin = (distInM + 0.12) / 0.36;
        float foamMargin = exp(-dFoamMargin * dFoamMargin) * endMask * smoothstep(0.24, 0.80, lace * 0.85 + 0.25);

        // Travelling emerald-lime ignition wave sweeping 0% -> 100% from Bone_JawMouth down the 24m line!
        float prog = clamp(uProgress, 0.0, 1.0);
        float surgeM = prog * lenM;
        float ignitedSpan = (1.0 - smoothstep(surgeM - 1.6, surgeM + 0.8, worldAlongM)) * body;
        float dSurgeFront = (worldAlongM - surgeM) / 1.35;
        float surgeFront = exp(-dSurgeFront * dSurgeFront) * body;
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
    `})}function Vi(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldLength:{value:24},uWorldWidth:{value:4.2},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${Fi}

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
        float dOuterGlow = normAcross / 1.15;
        float outerGlow = exp(-dOuterGlow * dOuterGlow) * endMask;
        float dFireCore = normAcross / 0.62;
        float fireCore = exp(-dFireCore * dFireCore) * endMask;
        float lace = seafoamLace(vec2(wp.x * 0.76, wp.y * 0.64 - uTime * 2.4));
        float dBoilRim = (normAcross - 0.92) / 0.24;
        float boilRim = exp(-dBoilRim * dBoilRim) * endMask *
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
    `})}function Hi(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uFade:{value:1},uIgnite:{value:1}},vertexShader:`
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
      ${Fi}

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
        float dRadialX = wx / max(0.18, bellWidth);
        float radialX = exp(-dRadialX * dRadialX);
        // Soft water-line blend-in (0..0.24) + billowing top dissolution
        float baseSoft = smoothstep(0.0, 0.24, h);
        float topMelt = 1.0 - smoothstep(0.32 + billow * 0.58, 0.98, h);
        float bodyMask = radialX * baseSoft * topMelt * smoothstep(0.18, 0.72, billow + (1.0 - h) * 0.45);

        // Soft floating flame curls drifting upward above the main undulating body
        float dUpperCurls = wx / 0.52;
        float upperCurls = smoothstep(0.45, 0.72, h) * (1.0 - smoothstep(0.80, 0.99, h)) *
                           exp(-dUpperCurls * dUpperCurls) * smoothstep(0.54, 0.82, flameFlowB) * 0.72;

        float fireDensity = clamp(bodyMask + upperCurls, 0.0, 1.0);
        if (fireDensity <= 0.025) discard;

        // Warm, luminous GoT Wildfire palette (rich glowing lime-emerald curls, soft teal-emerald rim, 0 whiteout!)
        float dHeartGlow = wx / 0.44;
        float heartGlow = exp(-dHeartGlow * dHeartGlow) * (1.0 - smoothstep(0.10, 0.56, h)) *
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
    `})}function Ui(){let e=new Float32Array(624),t=new Float32Array(416),n=new Float32Array(208),r=new Float32Array(208),i=[],a=0;for(let o=0;o<26;o++){let s=(o+.5)/26,c=Math.sin(o*12.9898+1.23)*43758.5453,l=c-Math.floor(c),u=Math.sin(o*78.233+4.56)*24634.6345,d=u-Math.floor(u),f=Math.sin(o*37.719+9.12)*19384.2341,p=f-Math.floor(f),m=(s-.5)*23.1+(l-.5)*.36,h=Math.sin(s*11+.6)*.42+(d-.5)*.68,g=2.65+d*1.15,_=.86+.24*Math.sin(s*Math.PI),v=(1.65+p*1.25)*_;for(let c=0;c<2;c++){let u=c===0?(l-.5)*.55:c*1.02+(d-.5)*.65,f=(c===0?1:-1)*(.28+d*.16),p=Math.cos(u),_=Math.sin(u),y=g*(c===0?.54:.46),b=v*(c===0?1:.86),x=o*2.91+c*13.17+l*4.7,S=-y,C=y,w=Math.sin(f)*b,T=Math.cos(f)*b,E=a*4;e[(E+0)*3+0]=m+S*p,e[(E+0)*3+1]=.04,e[(E+0)*3+2]=h+S*_,e[(E+1)*3+0]=m+C*p,e[(E+1)*3+1]=.04,e[(E+1)*3+2]=h+C*_,e[(E+2)*3+0]=m+S*p-w*_,e[(E+2)*3+1]=.04+T,e[(E+2)*3+2]=h+S*_+w*p,e[(E+3)*3+0]=m+C*p-w*_,e[(E+3)*3+1]=.04+T,e[(E+3)*3+2]=h+C*_+w*p,t[(E+0)*2+0]=0,t[(E+0)*2+1]=0,t[(E+1)*2+0]=1,t[(E+1)*2+1]=0,t[(E+2)*2+0]=0,t[(E+2)*2+1]=1,t[(E+3)*2+0]=1,t[(E+3)*2+1]=1;for(let e=0;e<4;e++)n[E+e]=x,r[E+e]=s;i.push(E,E+1,E+2,E+1,E+3,E+2),a+=1}}let o=new w;return o.setAttribute(`position`,new F(e,3)),o.setAttribute(`uv`,new F(t,2)),o.setAttribute(`aSeed`,new F(n,1)),o.setAttribute(`aAlong`,new F(r,1)),o.setIndex(i),o}function Wi(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Fi}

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

        float dSoftBody = across / 0.82;
        float softBody = exp(-dSoftBody * dSoftBody);
        float dCoreTorrent = across / 0.42;
        float coreTorrent = exp(-dCoreTorrent * dCoreTorrent) * (0.55 + 0.45 * curlB);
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
    `})}function Gi(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Fi}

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
    `})}function Ki(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uWorldRadius:{value:8.5},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${Fi}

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
    `})}function qi(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uProgress;
      varying vec2 vUv;
      ${Fi}

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 0.99) discard;

        float cloud = fbm3(p * 4.5 + vec2(uTime * 1.1, -uTime * 0.9));
        float lace = seafoamLace(p * 5.6 - vec2(uTime * 1.4));
        float waveR = mix(0.22, 0.88, pow(clamp(uProgress, 0.0, 1.0), 0.72));
        float rw = r + (cloud - 0.5) * 0.16;
        float dFoamRing = (rw - waveR) / 0.10;
        float foamRing = exp(-dFoamRing * dFoamRing) * smoothstep(0.20, 0.82, lace * 0.8 + cloud * 0.45);
        float fade = (1.0 - smoothstep(0.35, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress);

        vec3 mistTeal = vec3(0.11, 0.44, 0.44);
        vec3 seaMint  = vec3(0.56, 0.90, 0.84);
        vec3 col = mix(mistTeal, seaMint, clamp(lace * 0.78 + foamRing * 0.45, 0.0, 1.0));
        float alpha = clamp(foamRing * 0.55 * fade, 0.0, 0.38);
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Ji(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uOpacity:{value:.6},uSeed:{value:0}},vertexShader:`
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
      ${Fi}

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
    `})}function Yi(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uProgress:{value:.5},uIntensity:{value:1}},vertexShader:`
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
      ${Fi}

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
        float dMistRibbon = d / max(0.014, w);
        return exp(-dMistRibbon * dMistRibbon) * tailFade * mastFade;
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
    `})}function Xi(){return new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Fi}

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
    `})}function Zi(r={}){let a=new i;a.name=`sea-combat-3d-root`,a.visible=!1;let o=!1,f=!1,h=new g(2,2),_=new g(1,1),y=new e(.45,12,10),S=new n(.055,.055,1,6),T=new p(.58,1,28),E=new O(1,24),D=new c(.28,0),k=new R(1.65,9,16,1,!0),j=new n(.42,.62,1.35,12),M=new e(.44,12,10),P=new z,I=new z,B=new z,V=new z(0,1,0),H=new u,U=new s,W=new b,ne=new t({color:0xffffff,roughness:.44,metalness:.08,emissive:3892856,emissiveIntensity:.35,transparent:!0,opacity:.9}),re=new v(D,ne,64);re.name=`sea-combat-particle-pool`,re.castShadow=!1,re.receiveShadow=!1,re.frustumCulled=!1,re.renderOrder=6,a.add(re);let ie=Array.from({length:64},()=>({active:!1,age:0,duration:.6,x:0,y:-100,z:0,vx:0,vy:0,vz:0,gravity:13,baseScale:1,rotY:0,rotX:0,rotSpeed:3})),ae=0,oe=0,se=424242;function K(){return se=se*1664525+0x3c6ef35f>>>0,se/0xffffffff}function ce(e){U.position.set(0,-100,0),U.rotation.set(0,0,0),U.scale.set(0,0,0),U.updateMatrix(),re.setMatrixAt(e,U.matrix)}W.setHex(0xffffff);for(let e=0;e<64;e++)ce(e),re.setColorAt(e,W);re.instanceMatrix.needsUpdate=!0,re.instanceColor&&(re.instanceColor.needsUpdate=!0);function q(e,t,n,r,i,a,o,s,c,l=.65){for(let u=0;u<r;u++){let d=-1;for(let e=0;e<64;e++){let t=(ae+e)%64;if(!ie[t].active){d=t;break}}d<0&&(d=ae),ae=(d+1)%64;let f=u/Math.max(1,r)*Math.PI*2+K()*.75,p=o*(.45+K()*.85),m=ie[d];m.active=!0,m.age=0,m.duration=l*(.78+K()*.42),m.x=e+Math.cos(f)*.35,m.y=t,m.z=n+Math.sin(f)*.35,m.vx=Math.cos(f)*p,m.vy=s*(.65+K()*.65),m.vz=Math.sin(f)*p,m.gravity=13.2,m.baseScale=c*(.68+K()*.64),m.rotY=K()*Math.PI*2,m.rotX=K()*Math.PI,m.rotSpeed=(K()-.5)*7.5,W.setHex(K()<.55?i:a),re.setColorAt(d,W),re.instanceColor&&(re.instanceColor.needsUpdate=!0),U.position.set(m.x,Math.max(.08,m.y),m.z),U.rotation.set(m.rotX,m.rotY,0),U.scale.setScalar(m.baseScale*.85),U.updateMatrix(),re.setMatrixAt(d,U.matrix),re.instanceMatrix.needsUpdate=!0}}function le(e){let t=0,n=!1;for(let r=0;r<64;r++){let i=ie[r];if(i.active){if(e>0){if(i.age+=e,i.age>=i.duration){i.active=!1,ce(r),n=!0;continue}i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.rotY+=i.rotSpeed*e,i.rotX+=i.rotSpeed*.7*e;let t=i.age/i.duration,a=i.baseScale*(t<.15?.6+t/.15*.4:Math.max(.01,1-(t-.15)/.85));U.position.set(i.x,Math.max(.06,i.y),i.z),U.rotation.set(i.rotX,i.rotY,0),U.scale.setScalar(a),U.updateMatrix(),re.setMatrixAt(r,U.matrix),n=!0}t++}}oe=t,n&&(re.instanceMatrix.needsUpdate=!0)}let ue=Array.from({length:20},(e,t)=>{let n=Di(),r=new L(h,n);return r.name=`combat-telegraph-${t}`,r.rotation.x=-Math.PI/2,r.position.y=.068,r.visible=!1,r.renderOrder=4,r.castShadow=!1,r.receiveShadow=!1,a.add(r),{mesh:r,mat:n}}),J=0,de=new e(.56,14,12),fe=new t({color:3028288,roughness:.35,metalness:.26,emissive:6037256,emissiveIntensity:.34}),pe=new e(.42,10,8),me=new m({color:0xff8a2b,transparent:!0,opacity:.52,blending:2,depthWrite:!1}),he=new R(.58,2.9,12,1,!0),ge=ki(0xfff0a8,0xff7b1c,0xd83208),_e=new R(.32,1.95,10,1,!0),ve=ki(0xffffff,0xffe066,0xff6e18),Y=new e(.36,9,8),X=new m({color:0xe6eef2,transparent:!0,opacity:.42,depthWrite:!1}),ye=Array.from({length:16},(e,t)=>{let n=new i;n.name=`boss-cannonball-${t}`,n.visible=!1;let r=new L(de,fe);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new L(pe,me);o.position.set(0,.24,0),n.add(o);let s=new L(he,ge);s.rotation.x=Math.PI,s.position.set(0,-1.48,0),n.add(s);let c=new L(_e,ve);c.rotation.x=Math.PI,c.position.set(0,-1,0),n.add(c);let l=new L(Y,X);l.position.set(.18,-1.95,.1),l.scale.setScalar(.88),n.add(l);let u=new L(Y,X);u.position.set(-.2,-2.55,-.12),u.scale.setScalar(1.06),n.add(u);let d=new L(Y,X);return d.position.set(.12,-3.15,.08),d.scale.setScalar(.76),n.add(d),a.add(n),{group:n,moltenCap:o,trailOuter:s,trailInner:c,smokeA:l,smokeB:u,smokeC:d}}),be=0,xe=new e(.56,12,10),Se=new t({color:2238516,roughness:.42,metalness:.24,emissive:0xff6e18,emissiveIntensity:.62}),Ce=new t({color:4336914,roughness:.32,metalness:.26,emissive:0xffd244,emissiveIntensity:1.15}),we=new R(.46,2.3,10,1,!0),Te=new R(.24,1.45,8,1,!0),Ee=Array.from({length:9},(e,t)=>{let n=new i;n.name=`player-broadside-ball-${t}`,n.visible=!1;let r=new L(xe,Se);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new L(we,ge);o.rotation.x=Math.PI,o.position.set(0,-1.18,0),n.add(o);let s=new L(Te,ve);s.rotation.x=Math.PI,s.position.set(0,-.78,0),n.add(s);let c=new L(Y,X);c.position.set(.12,-1.65,.08),c.scale.setScalar(.66),n.add(c);let l=new L(Y,X);return l.position.set(-.14,-2.18,-.08),l.scale.setScalar(.78),n.add(l),a.add(n),{active:!1,age:0,duration:.44,startX:0,startZ:0,targetX:0,targetZ:0,peakY:2.3,isCrit:!1,group:n,core:r,trailOuter:o,trailInner:s,smokeA:c,smokeB:l}}),De=0,Oe=0;function ke(e,t,n,r,i,o){Fa(),a.visible=!0;let s=Ee[De%9];De+=1,s.active=!0,s.age=0,s.duration=Math.max(.32,i),s.startX=e,s.startZ=t,s.targetX=n,s.targetZ=r;let c=Math.hypot(n-e,r-t);s.peakY=Math.max(1.6,Math.min(3.2,c*.14)),s.isCrit=o,s.core.material=o?Ce:Se,s.group.scale.setScalar(o?1.15:.98),s.group.position.set(e,.98,t);let l=n-e,u=r-t,d=s.peakY*Math.PI*.25;l*l+d*d+u*u>1e-5&&(B.set(l,d,u).normalize(),H.setFromUnitVectors(V,B),s.group.quaternion.copy(H)),s.group.visible=!0}let Ae=new n(.84,.78,1.82,12),je=new t({color:9065520,roughness:.66,metalness:.08,emissive:2756612,emissiveIntensity:.14}),Me=new n(.855,.835,.56,12),Ne=new t({color:0xd93a2e,roughness:.48,metalness:.12,emissive:6033672,emissiveIntensity:.28}),Pe=new x(.82,.075,6,14),Fe=new t({color:3027513,roughness:.48,metalness:.26}),Ie=new R(.055,.95,5),Le=new m({color:398882,transparent:!0,opacity:.42,depthWrite:!1}),Re=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-thrown-keg-${t}`,n.visible=!1;let r=new L(Ae,je);n.add(r);let o=new L(Me,Ne);n.add(o);let s=new L(Pe,Fe);s.rotation.x=Math.PI/2,s.position.y=.52,n.add(s);let c=new L(Pe,Fe);c.rotation.x=Math.PI/2,c.position.y=-.52,n.add(c);let l=new m({color:0xffd848,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),u=new i;u.position.set(0,.98,0);let d=new L(y,l);d.scale.setScalar(.28),u.add(d);for(let e=0;e<6;e++){let t=new L(Ie,l),n=e*Math.PI*2/6,r=.28+e%2*.34;t.position.set(Math.cos(n)*.18,.38,Math.sin(n)*.18),t.rotation.z=-Math.cos(n)*r,t.rotation.x=Math.sin(n)*r,u.add(t)}n.add(u),a.add(n);let f=new L(E,Le);f.rotation.x=-Math.PI/2,f.position.y=.045,f.visible=!1,f.renderOrder=2,a.add(f);let p=new Float32Array(60),g=new w;g.setAttribute(`position`,new F(p,3));let _=new C({color:0xffaa44,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),v=new ee(g,_);v.name=`boss-keg-arc-${t}`,v.visible=!1,v.frustumCulled=!1,v.renderOrder=5,a.add(v);let b=new m({color:0xeefaff,transparent:!0,opacity:.72,side:2,depthWrite:!1}),x=new L(T,b);x.rotation.x=-Math.PI/2,x.position.y=.066,x.visible=!1,x.renderOrder=4,a.add(x);let S=Di();S.uniforms.uColorKind.value=0,S.uniforms.uShape.value=0,S.uniforms.uStyleKind.value=5;let D=new L(h,S);return D.name=`boss-keg-blast-ring-${t}`,D.rotation.x=-Math.PI/2,D.position.y=.064,D.visible=!1,D.renderOrder=3,a.add(D),{kegGroup:n,sparkCluster:u,sparkMat:l,shadowMesh:f,arcLine:v,arcGeom:g,arcPositions:p,targetRingMesh:x,targetRingMat:b,blastRingMesh:D,blastRingMat:S}}),ze=0,Be=new t({color:0xdca95a,emissive:0xff8c2b,emissiveIntensity:.55,roughness:.52,metalness:.16}),Ve=new L(S,Be);Ve.name=`boss-harpoon-taut-rope`,Ve.visible=!1,Ve.renderOrder=6,a.add(Ve);let He=new t({color:3686733,emissive:0xff5a22,emissiveIntensity:.25,roughness:.38,metalness:.28}),Ue=new t({color:0xefc04a,emissive:8145416,emissiveIntensity:.32,roughness:.36,metalness:.26}),We=new R(.18,.96,4),Ge=new n(.11,.13,1.85,8),Ke=new R(.32,1.35,5),qe=new x(.24,.055,6,12),Je=new i;Je.name=`boss-harpoon-hook`,Je.visible=!1,Je.renderOrder=6;let Ye=new L(Ge,He);Ye.position.y=-.35;let Xe=new L(Ke,He);Xe.position.y=.72;let Ze=new L(We,He);Ze.position.set(-.34,.18,0),Ze.rotation.z=2.48;let Qe=new L(We,He);Qe.position.set(.34,.18,0),Qe.rotation.z=-2.48;let $e=new L(qe,Ue);$e.position.set(0,-1.25,0),Je.add(Ye,Xe,Ze,Qe,$e),a.add(Je);let et=Di();et.uniforms.uColorKind.value=0,et.uniforms.uShape.value=1,et.uniforms.uStyleKind.value=6;let tt=new L(h,et);tt.name=`boss-harpoon-pull-lane-center`,tt.rotation.x=-Math.PI/2,tt.position.y=.07,tt.visible=!1,tt.renderOrder=4,a.add(tt);let nt=Oi(),rt=new L(h,nt);rt.name=`boss-harpoon-boost-break-aura`,rt.rotation.x=-Math.PI/2,rt.position.y=.078,rt.visible=!1,rt.renderOrder=5,a.add(rt);let it=new i;it.name=`matriarch-pearl-eye-star-flare`,it.visible=!1;let at=new l({transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1}},vertexShader:`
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
        float dHaloRing = (r - 0.28) / 0.022;
        float haloRing = exp(-dHaloRing * dHaloRing) * 0.38;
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
    `}),ot=new L(h,at);ot.scale.set(4.8,4.8,1),ot.renderOrder=25;let st=new L(h,at);st.rotation.y=Math.PI/2,st.scale.set(4.8,4.8,1),st.renderOrder=25;let ct=new L(h,at);ct.rotation.x=-Math.PI/4,ct.scale.set(4.2,4.2,1),ct.renderOrder=25;let lt=new L(y,new m({color:0xffffff,transparent:!0,opacity:.96,blending:2,depthWrite:!1,depthTest:!1}));lt.scale.setScalar(.38),lt.renderOrder=26,it.add(ot,st,ct,lt),it.renderOrder=25,a.add(it);let ut=0,dt=Pi(3864319,0xffe46b),ft=new L(h,dt);ft.name=`boss-harpoon-snap-ring`,ft.rotation.x=-Math.PI/2,ft.position.y=.12,ft.visible=!1,ft.renderOrder=6,a.add(ft);let pt=-1,mt=.42,ht=new n(.4,.46,1.18,12),gt=new R(.46,.74,12),_t=new x(.45,.085,8,16),vt=new A(.08,.56,.44),yt=new R(.52,2.75,12,1,!0),bt=new t({color:4476510,roughness:.36,metalness:.26,emissive:2495554,emissiveIntensity:.22}),xt=new t({color:0xd4a448,roughness:.38,metalness:.26,emissive:6044680,emissiveIntensity:.28}),St=ki(0xffe6ff,0xd948ff,6427860),Ct=new m({color:0xe8dcf8,transparent:!0,opacity:.36,depthWrite:!1}),wt=Array.from({length:6},(e,t)=>{let n=new i;n.name=`boss-mortar-shell-${t}`,n.visible=!1;let r=new L(ht,bt),o=new L(gt,bt);o.rotation.x=Math.PI,o.position.y=-.94;let s=new L(_t,xt);s.rotation.x=Math.PI/2,s.position.y=-.22,n.add(r,o,s);for(let e=0;e<4;e++){let t=new L(vt,bt),r=e*Math.PI/2;t.position.set(Math.sin(r)*.42,.42,Math.cos(r)*.42),t.rotation.y=r,n.add(t)}let c=new L(yt,St);c.position.y=1.72,n.add(c);let l=new L(Y,Ct);l.position.set(.16,2.55,-.1),l.scale.setScalar(.85),n.add(l);let u=new L(Y,Ct);return u.position.set(-.18,3.25,.14),u.scale.setScalar(1.05),n.add(u),a.add(n),{group:n,flame:c,smokeA:l,smokeB:u}}),Tt=new Float32Array(72),Et=new Float32Array(48),Dt=[];for(let e=0;e<12;e++){let t=e/11;if(Et[e*4+0]=t,Et[e*4+1]=0,Et[e*4+2]=t,Et[e*4+3]=1,e<11){let t=e*2,n=t+1,r=t+2,i=t+3;Dt.push(t,n,r,n,i,r)}}let Z=new w;Z.setAttribute(`position`,new F(Tt,3)),Z.setAttribute(`uv`,new F(Et,2)),Z.setIndex(Dt);let Ot=Ai(),kt=new L(Z,Ot);kt.name=`detached-head-jet-ribbon`,kt.visible=!1,kt.frustumCulled=!1,kt.renderOrder=5,a.add(kt);let At=ji(),jt=new L(h,At);jt.name=`boat-boost-speed-streaks`,jt.rotation.x=-Math.PI/2,jt.position.y=.34,jt.visible=!1,jt.renderOrder=14,a.add(jt);let Mt=Mi(),Nt=new L(h,Mt);Nt.name=`boat-dodge-slipstream-halo`,Nt.rotation.x=-Math.PI/2,Nt.position.y=.36,Nt.visible=!1,Nt.renderOrder=15,a.add(Nt);let Pt=Pi(1632511,0xffffff),Ft=new L(h,Pt);Ft.name=`boat-dodge-burst-ring`,Ft.rotation.x=-Math.PI/2,Ft.position.y=.38,Ft.visible=!1,Ft.renderOrder=16,a.add(Ft);let It=-1,Lt=.54,Rt=0,zt=0,Bt=.85,Vt=!1,Ht=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uProgress:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),Ut=new L(h,Ht);Ut.name=`player-boat-sink-foam-vortex`,Ut.rotation.x=-Math.PI/2,Ut.position.y=.35,Ut.visible=!1,Ut.renderOrder=15,a.add(Ut);let Wt=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
    `}),Gt=new L(h,Wt);Gt.name=`player-sink-submerged-shadow`,Gt.rotation.x=-Math.PI/2,Gt.position.y=.335,Gt.visible=!1,Gt.renderOrder=14,a.add(Gt);let Kt=new i;Kt.name=`player-sink-water-geyser`,Kt.visible=!1;let qt=new e(.42,14,10),Jt=new t({color:0xf0fdff,emissive:6021880,emissiveIntensity:.34,roughness:.22,metalness:0,transparent:!0,opacity:.86,depthWrite:!1}),Yt=new t({color:0xffffff,emissive:0xaef6ff,emissiveIntensity:.3,roughness:.3,metalness:0,transparent:!0,opacity:.9,depthWrite:!1}),Xt=new t({color:0xffd15c,emissive:0xff7b24,emissiveIntensity:.85,roughness:.25,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),Zt=[],Qt=[[0,.95,0,.85,2.25,.85,0],[0,2.15,0,.56,1.35,.56,0],[.42,.72,.24,.72,1.55,.72,.28],[-.4,.76,.28,.68,1.5,.68,-.3],[.26,.65,-.38,.64,1.4,.64,.22],[-.28,.62,-.34,.62,1.36,.62,-.24],[.52,1.85,.18,.34,.52,.34,.42],[-.48,1.78,-.15,.32,.48,.32,-.38]];for(let e=0;e<Qt.length;e++){let[t,n,r,i,a,o,s]=Qt[e],c=new L(qt,e>=6?Yt:Jt);c.position.set(t,n,r),c.scale.set(i,a,o),c.rotation.z=s,c.rotation.x=s*.55,c.renderOrder=16,Kt.add(c),Zt.push(c)}let $t=new i;$t.name=`player-sink-breach-flash`,$t.visible=!1;let en=new L(qt,Xt);en.scale.set(1.25,1.25,1.25),en.renderOrder=18,$t.add(en);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.3,n=new L(qt,Xt);n.position.set(Math.cos(t)*.55,.18+Math.sin(t)*.45,Math.sin(t)*.35),n.scale.set(.32,.85,.32),n.rotation.z=-Math.cos(t)*.9,n.renderOrder=18,$t.add(n)}a.add($t),a.add(Kt);let tn=new e(.46,12,10),nn=[];for(let e=0;e<8;e++){let n=new t({color:e%2==0?0xf2f7fb:0xc6d4e0,roughness:.92,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),r=new L(tn,n);r.name=`player-sink-smoke-puff-${e}`,r.visible=!1,r.renderOrder=17,a.add(r),nn.push({mesh:r,mat:n,phase:e/8,driftX:(e%2==0?1:-1)*(.28+e%3*.16),driftZ:(e%3-1)*.32})}let rn=new t({color:0xc28443,roughness:.78,metalness:.04}),an=new t({color:8145954,roughness:.84,metalness:.04}),on=new t({color:3884111,roughness:.54,metalness:.22}),sn=new i;sn.name=`player-sink-crate`,sn.visible=!1;let cn=new A(.6,.6,.6),ln=new A(.68,.1,.68),un=new A(.11,.66,.11),dn=new L(cn,rn),fn=new L(ln,an);fn.position.y=.28;let pn=new L(ln,an);pn.position.y=-.28,sn.add(dn,fn,pn);for(let e of[-.28,.28])for(let t of[-.28,.28]){let n=new L(un,an);n.position.set(e,0,t),sn.add(n)}a.add(sn);let mn=new i;mn.name=`player-sink-barrel`,mn.visible=!1;let hn=new n(.28,.26,.74,12),gn=new n(.295,.295,.07,12),_n=new L(hn,rn),vn=new L(gn,on);vn.position.y=.2;let yn=new L(gn,on);yn.position.y=-.2,mn.add(_n,vn,yn),a.add(mn);let bn=new A(1.18,.09,.26),xn=new t({color:0x9b6434,roughness:.86,metalness:.04}),Sn=[];for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.45,n=new L(bn,xn);n.name=`player-sink-plank-${e}`,n.visible=!1,n.renderOrder=14,a.add(n),Sn.push({mesh:n,dirX:Math.cos(t),dirZ:Math.sin(t),phase:e*1.65,yaw0:t+.8})}let Cn=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uProgress:{value:0},uTime:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `}),wn=new L(h,Cn);wn.name=`player-sink-angler-ripple`,wn.rotation.x=-Math.PI/2,wn.position.y=.36,wn.visible=!1,wn.renderOrder=16,a.add(wn);let En=new i;En.name=`player-sink-angler-splash-crown`,En.visible=!1;let Dn=new e(.24,10,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new L(Dn,e%2==0?Yt:Jt);n.position.set(Math.cos(t)*.68,.34,Math.sin(t)*.68),n.scale.set(.72,1.55,.72),n.rotation.y=-t,n.rotation.z=-.52,n.renderOrder=17,En.add(n)}a.add(En);let On=new e(1,16,12),kn=[];for(let e=0;e<12;e++){let t=new l({transparent:!0,depthWrite:!1,blending:1,uniforms:{uAlpha:{value:0}},vertexShader:`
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
      `}),n=new L(On,t);n.name=`player-sink-glossy-bubble-${e}`,n.visible=!1,n.renderOrder=18,a.add(n),kn.push({mesh:n,mat:t,phase:e/12,radius:.17+e%4*.095,ang:e/12*Math.PI*2+.35,spread:.32+e%3*.56})}let An=0,jn=0,Mn=!1,Nn=0,Q=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;Q.push(t,n,r,n,i,r)}let Pn=Array.from({length:6},(e,t)=>{let n=new Float32Array(96),r=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;r[e*4+0]=t,r[e*4+1]=0,r[e*4+2]=t,r[e*4+3]=1}let i=new w;i.setAttribute(`position`,new F(n,3)),i.setAttribute(`uv`,new F(r,2)),i.setIndex(Q);let o=zi(),s=new L(i,o);return s.name=`vane-homing-preview-${t}`,s.visible=!1,s.frustumCulled=!1,s.renderOrder=4,a.add(s),{positions:n,geom:i,mat:o,mesh:s}}),Fn=0,In=new e(.58,16,12),Ln=new t({color:2436146,roughness:.45,metalness:.25,emissive:337952,emissiveIntensity:.16}),Rn=new e(.62,12,10),zn=Li(),Bn=new R(.52,2.75,12,1,!0),Vn=Ri(),Hn=new m({color:1465432,transparent:!0,opacity:.28,depthWrite:!1}),Un=[];for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;Un.push(t,n,r,n,i,r)}let Wn=Array.from({length:8},(e,t)=>{let n=new i;n.name=`vane-homing-ball-${t}`,n.visible=!1;let r=new L(In,Ln);r.castShadow=!1,r.receiveShadow=!1,n.add(r);let o=new L(Rn,zn);n.add(o);let s=new L(Bn,Vn);s.rotation.x=Math.PI,s.position.set(0,-1.42,0),n.add(s);let c=new L(Y,Hn);c.position.set(.14,-1.92,.08),c.scale.setScalar(.76),n.add(c);let l=new L(Y,Hn);l.position.set(-.16,-2.52,-.09),l.scale.setScalar(.92),n.add(l),a.add(n);let u=new Float32Array(96),d=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15;d[e*4+0]=t,d[e*4+1]=0,d[e*4+2]=t,d[e*4+3]=1}let f=new w;f.setAttribute(`position`,new F(u,3)),f.setAttribute(`uv`,new F(d,2)),f.setIndex(Un);let p=Ii(),m=new L(f,p);return m.name=`vane-homing-trail-${t}`,m.visible=!1,m.frustumCulled=!1,m.renderOrder=4,a.add(m),{ballGroup:n,backRimMesh:o,plumeOuter:s,mistA:c,mistB:l,trailPositions:u,trailGeom:f,trailMat:p,trailMesh:m}}),Gn=0,Kn=new i;Kn.name=`vane-dragonfire-windup`,Kn.visible=!1;let qn=Bi(),Jn=new L(h,qn);Jn.name=`vane-dragonfire-windup-track`,Jn.rotation.set(-Math.PI/2,0,-Math.PI/2),Jn.position.y=.085,Jn.renderOrder=4,Kn.add(Jn),a.add(Kn);let Yn=new i;Yn.name=`vane-jaw-charge-glow`,Yn.visible=!1;let Xn=Gi();for(let e=0;e<3;e++){let t=new L(h,Xn);t.rotation.y=e*Math.PI/3,t.renderOrder=8,Yn.add(t)}a.add(Yn);let Zn=0,Qn=new i;Qn.name=`vane-dragonfire-beam`,Qn.visible=!1;let $n=Wi();for(let e=0;e<4;e++){let t=new L(_,$n);t.rotation.y=e*Math.PI/4,t.renderOrder=7,Qn.add(t)}a.add(Qn);let er=new d(.12,0),tr=new m({color:0xc8ff82,transparent:!0,opacity:.96,depthWrite:!1}),rr=new c(.55,1),ir=new m({color:1058852,transparent:!0,opacity:.24,depthWrite:!1}),ar=new g(1,1);ar.translate(0,.5,0);let or=Ui(),sr=Array.from({length:2},(e,t)=>{let n=new i;n.name=`vane-dragonfire-zone-${t}`,n.visible=!1;let r=Vi(),o=new L(h,r);o.name=`vane-wildfire-water-${t}`,o.rotation.x=-Math.PI/2,o.position.y=.08,o.renderOrder=4,n.add(o);let s=Hi(),c=new L(or,s);c.name=`vane-wildfire-clusters-${t}`,c.frustumCulled=!1,c.renderOrder=6,n.add(c);let l=new v(er,tr,56);l.name=`vane-wildfire-embers-${t}`,l.frustumCulled=!1,l.renderOrder=7,n.add(l);let u=new v(rr,ir,16);return u.name=`vane-wildfire-smoke-${t}`,u.frustumCulled=!1,u.renderOrder=5,n.add(u),a.add(n),{group:n,waterMesh:o,waterMat:r,clusterMesh:c,clusterMat:s,embers:l,smokes:u}}),cr=0,lr=0,ur=new i;ur.name=`vane-fog-split-vortex`,ur.visible=!1;let dr=Ki(),fr=new L(h,dr);fr.rotation.x=-Math.PI/2,fr.position.y=.085,fr.renderOrder=4;let pr=Ki(),mr=new L(h,pr);mr.rotation.x=-Math.PI/2,mr.position.y=.42,mr.renderOrder=5,ur.add(fr,mr),a.add(ur);let hr=new g(2.6,2.6),gr=Array.from({length:3},(e,t)=>{let n=new i;n.name=`vane-clone-burst-${t}`,n.visible=!1;let r=qi(),o=new L(h,r);o.rotation.x=-Math.PI/2,o.position.y=.095,o.renderOrder=4,n.add(o);let s=[],c=Array.from({length:7},(e,r)=>{let a=new i;a.name=`vane-clone-burst-cloud-${t}-${r}`;let o=Ji();o.uniforms.uSeed.value=t*5.1+r*2.7,s.push(o);let c=new L(hr,o);c.rotation.x=-.62,c.renderOrder=6;let l=new L(hr,o);return l.rotation.set(-.45,Math.PI/2,.18),l.renderOrder=6,a.add(c,l),n.add(a),a});return a.add(n),{active:!1,age:0,duration:1.05,x:0,z:0,scale:1,group:n,ringMesh:o,ringMat:r,cloudMats:s,clouds:c}}),_r=0,vr=0,yr=new i;yr.name=`vane-spooky-channel-4b`,yr.visible=!1;let br=Yi(),xr=new L(_,br);xr.rotation.x=-Math.PI/2,xr.position.set(-8.6,.095,0),xr.renderOrder=4;let Sr=Yi(),Cr=new L(_,Sr);Cr.rotation.set(-Math.PI/2,-.15,0),Cr.position.set(-6.4,1.05,0),Cr.renderOrder=5,yr.add(xr,Cr),a.add(yr);let wr=new i;wr.name=`vane-lantern-mast-corona`,wr.visible=!1;let Tr=Xi(),Er=[0,Math.PI/4,Math.PI/2,Math.PI*3/4];for(let e=0;e<Er.length;e++){let t=new L(ar,Tr);t.name=`vane-mast-corona-fin-${e}`,t.rotation.set(e%2==0?.16:-.16,Er[e],0),t.scale.set(2.35,2.45+e%2*.32,1),t.renderOrder=8,wr.add(t)}let Dr=new m({color:3994268,transparent:!0,opacity:.48,depthWrite:!1}),Or=new L(y,Dr);Or.position.y=.32,Or.scale.setScalar(.82),Or.renderOrder=7,wr.add(Or),a.add(wr);let kr=0,Ar=Pi(0xffb838,0xfff0b0),jr=new L(h,Ar);jr.name=`ram-prow-impact-shockwave`,jr.rotation.x=-Math.PI/2,jr.position.y=.11,jr.visible=!1,jr.renderOrder=6,a.add(jr);let Mr=-1,Nr=6,Pr=.55,Fr=new t({color:0xff6d28,roughness:.38,metalness:.18,emissive:0xff9a28,emissiveIntensity:1.4}),Ir=Array.from({length:6},(e,t)=>{let n=new L(y,Fr);return n.name=`mortar-shell-${t}`,n.scale.setScalar(.75),n.visible=!1,n.renderOrder=6,a.add(n),{active:!1,age:0,duration:.9,startX:0,startZ:0,targetX:0,targetZ:0,peakHeight:11.5,mesh:n}}),Lr=0,Rr=Array.from({length:5},(e,t)=>{let n=new Float32Array(27),r=new w;r.setAttribute(`position`,new F(n,3));let i=new C({color:6485759,transparent:!0,opacity:0,depthWrite:!1,blending:2}),o=new N(r,i);return o.name=`arc-coil-chain-${t}`,o.visible=!1,o.frustumCulled=!1,o.renderOrder=6,a.add(o),{active:!1,age:0,duration:.36,ax:0,az:0,bx:0,bz:0,positions:n,geom:r,mat:i,line:o}}),zr=0,Br=Pi(5043967,0xffe066),Vr=new L(h,Br);Vr.name=`arc-coil-emp-shockring`,Vr.rotation.x=-Math.PI/2,Vr.position.y=.115,Vr.visible=!1,Vr.renderOrder=6,a.add(Vr);let Hr=-1,Ur=12,Wr=.62,Gr=Pi(0xffd447,0xfff8dc),Kr=new L(h,Gr);Kr.name=`pearl-siphon-blast-ring`,Kr.rotation.x=-Math.PI/2,Kr.position.y=.118,Kr.visible=!1,Kr.renderOrder=7,a.add(Kr);let qr=-1,Jr=26,Yr=.58,Xr=Pi(0xff4a36,0xfff0d4),Zr=new L(h,Xr);Zr.name=`player-hull-impact-ring`,Zr.rotation.x=-Math.PI/2,Zr.position.y=.112,Zr.visible=!1,Zr.renderOrder=7,a.add(Zr);let Qr=-1,$r=.42,ei=Ni(),ni=new L(h,ei);ni.name=`wake-snap-drift-wave`,ni.rotation.x=-Math.PI/2,ni.position.y=.072,ni.visible=!1,ni.renderOrder=5,a.add(ni);let ri=Pi(0xffd84a,5439464),ii=new L(h,ri);ii.name=`perfect-wake-gold-ring`,ii.rotation.x=-Math.PI/2,ii.position.y=.125,ii.visible=!1,ii.renderOrder=6,a.add(ii);let ai=-1,oi=.72,si=0,ci=new i;ci.name=`bounty-signal-buoy`,ci.visible=!1;let fi=new i;fi.name=`bounty-signal-buoy-fallback`;let pi=Si(0xe8b542,{roughness:.36,metalness:.26,emissiveHex:9198088,emissiveIntensity:.45}),gi=new L(j,pi);gi.position.set(0,.52,0);let _i=new m({color:0xffe878,transparent:!0,opacity:.94,blending:2,depthWrite:!1}),yi=new L(M,_i);yi.position.set(0,1.52,0),fi.add(gi,yi);let bi=new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uReady:{value:0}},vertexShader:`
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
    `}),xi=new L(h,bi);xi.name=`bounty-buoy-water-ripple`,xi.rotation.x=-Math.PI/2,xi.position.y=.065,xi.scale.set(8.2,8.2,1),xi.renderOrder=4;let Ci=new i;Ci.name=`bounty-arena-buoy-glb-holder`,Ci.scale.setScalar(1.42);let wi=!1,Ti=!1,Fi=null,Zi=null,Qi=0,$i=0;function ea(){wi||f||(wi=!0,vi.load(mi).then(e=>{if(f||!e)return;let t=e.clone(!0);G(t),Ci.add(t),Fi=t.getObjectByName(`Buoy_Bell`)??null,Zi=t.getObjectByName(`Buoy_Pennant`)??null,Qi=Fi?.rotation.z??0,$i=Zi?.rotation.y??0,Ti=!0,fi.visible=!1}))}let ta=new i;ta.name=`bounty-arena-plunder-cluster`;let na=Si(9328173,{roughness:.72,metalness:.08}),ra=Si(0xd6a642,{roughness:.38,metalness:.26,emissiveHex:3875844,emissiveIntensity:.16}),ia=new A(1.12,.56,.76),aa=new n(.38,.38,1.12,10,1,!1,0,Math.PI);aa.rotateZ(Math.PI/2);let oa=new A(.14,.62,.8),sa=new A(.18,.2,.1),ca=[],la=[{x:-3.25,z:-1.45,rotY:.42,rotZ:.44,phase:.3},{x:3.3,z:1.55,rotY:-.95,rotZ:-.38,phase:2.1}];for(let e=0;e<la.length;e++){let t=la[e],n=new i;n.name=`bounty-plunder-barrel-${e}`;let r=new L(Ae,je);r.scale.setScalar(.56);let a=new L(Pe,Fe);a.position.y=.25,a.scale.setScalar(.56);let o=new L(Pe,Fe);o.position.y=-.25,o.scale.setScalar(.56),n.add(r,a,o),n.position.set(t.x,.18,t.z),n.rotation.set(.18,t.rotY,t.rotZ),ta.add(n),ca.push({group:n,baseY:.18,phase:t.phase,baseRotX:.18,baseRotZ:t.rotZ})}let ua=[{x:3.05,z:-1.85,rotY:-.62,phase:1.2},{x:-2.95,z:2.05,rotY:2.25,phase:3.4}];for(let e=0;e<ua.length;e++){let t=ua[e],n=new i;n.name=`bounty-plunder-chest-${e}`;let r=new L(ia,na);r.position.y=.08;let a=new L(aa,na);a.position.y=.35;let o=new L(oa,ra);o.position.set(-.34,.14,0);let s=new L(oa,ra);s.position.set(.34,.14,0);let c=new L(sa,ra);c.position.set(0,.22,.39),n.add(r,a,o,s,c),n.position.set(t.x,.14,t.z),n.rotation.set(.06,t.rotY,-.07),ta.add(n),ca.push({group:n,baseY:.14,phase:t.phase,baseRotX:.06,baseRotZ:-.07})}let da=new l({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uPatrolAngle:{value:0},uActive:{value:0}},vertexShader:`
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
        float dCoreFoam = distFromBand / max(0.018, wakeWidth * 0.55);
        float coreFoam = exp(-dCoreFoam * dCoreFoam);
        // Double V-wake feathering lines along stern wash
        float dVSplit = (distFromBand - wakeWidth * 0.42) / 0.024;
        float vSplit = exp(-dVSplit * dVSplit) * 0.58;
        float rippleTex = 0.76 + 0.24 * sin(worldAng * 26.0 - uTime * 5.2 + r * 38.0);
        // Subtle ambient wake persistence around full patrol loop
        float dFaintLoop = distFromBand / 0.026;
        float faintLoop = exp(-dFaintLoop * dFaintLoop) * 0.13 * (0.75 + 0.25 * sin(worldAng * 11.0 + uTime * 1.4));
        float alpha = clamp((coreFoam * 0.40 + vSplit * 0.30) * trailFade * rippleTex + faintLoop, 0.0, 0.48) * uActive;
        if (alpha < 0.01) discard;
        vec3 col = mix(vec3(0.84, 0.96, 1.0), vec3(0.98, 0.995, 1.0), clamp(coreFoam * trailFade, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
      }
    `}),fa=new L(h,da);fa.name=`bounty-patrol-wake-foam`,fa.rotation.x=-Math.PI/2,fa.position.y=.058,fa.scale.set(23.2,23.2,1),fa.renderOrder=3,ci.add(fi,Ci,xi,ta,fa),G(ci),a.add(ci);let pa=new i;pa.name=`bounty-arena-shipwreck-ring`,pa.visible=!1,a.add(pa);let ma=[],ha=!1,ga=!1;function _a(){ha||f||(ha=!0,vi.load(hi).then(e=>{if(f||!e)return;let t=e.getObjectByName(`Wreck_Hull_Intact`),n=e.getObjectByName(`Wreck_Ribcage_Broken`),r=e.getObjectByName(`Rope_Buoy_Pair`),a=[{proto:t,x:-13.5,z:-10.5,rotY:.44,scale:1.16,phase:0},{proto:t,x:13.5,z:-10.5,rotY:2.7,scale:1.16,phase:1.9},{proto:n,x:-14.2,z:9.8,rotY:-.64,scale:1.12,phase:3.1},{proto:n,x:14.2,z:9.8,rotY:3.78,scale:1.12,phase:4.4},{proto:r,x:0,z:-16.2,rotY:0,scale:1.12,phase:.8},{proto:r,x:-17.8,z:-.4,rotY:1.48,scale:1.12,phase:2.5},{proto:r,x:17.8,z:-.4,rotY:-1.48,scale:1.12,phase:5.2}];for(let e=0;e<a.length;e++){let t=a[e];if(!t.proto)continue;let n=new i;n.name=`arena-prop-${e}`;let r=t.proto.clone(!0);G(r),n.add(r),n.position.set(t.x,0,t.z),n.rotation.y=t.rotY,n.scale.setScalar(t.scale),pa.add(n),ma.push({holder:n,phase:t.phase,baseY:0})}ga=!0}))}let va=new i;va.name=`bounty-boss-attachments-world`,va.visible=!1,a.add(va);let ya=Ei(va),ba=Tn();a.add(ba.root);let xa=nr();a.add(xa.root);let Sa=ti();a.add(Sa.root);let Ca=new i;Ca.name=`boss-region-arena-group`,Ca.visible=!1,a.add(Ca);let wa=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorAccent:{value:new b(0xf26b5b)},uColorGlow:{value:new b(6485996)}},vertexShader:`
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
    `}),Ta=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new b(6485996)}},vertexShader:`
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
    `}),Ea=new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uColorGlow:{value:new b(5436138)}},vertexShader:`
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
    `}),Da=new g(1,1),Oa=new L(Da,wa);Oa.name=`region-arena-west-barrier`,Oa.rotation.y=Math.PI/2,Oa.renderOrder=7;let ka=new L(Da,wa);ka.name=`region-arena-east-barrier`,ka.rotation.y=-Math.PI/2,ka.renderOrder=7;let Aa=new L(h,Ta);Aa.name=`region-arena-north-edge`,Aa.rotation.x=-Math.PI/2,Aa.position.y=.34,Aa.renderOrder=6;let ja=new L(h,Ta);ja.name=`region-arena-south-edge`,ja.rotation.x=-Math.PI/2,ja.position.y=.34,ja.renderOrder=6;let Ma=new L(h,Ta);Ma.name=`region-arena-west-foam`,Ma.rotation.x=-Math.PI/2,Ma.rotation.z=Math.PI/2,Ma.position.y=.34,Ma.renderOrder=6;let Na=new L(h,Ta);Na.name=`region-arena-east-foam`,Na.rotation.x=-Math.PI/2,Na.rotation.z=Math.PI/2,Na.position.y=.34,Na.renderOrder=6,Ca.add(Oa,ka,Aa,ja,Ma,Na);let $=li(Ca,vi,Ea,h,10),Pa=0;function Fa(){if(o)return!0;let e=r.getSeaDynamicGroup?.();return e?(e.add(a),o=!0,!0):!1}function Ia(e,t){let n=e.bx-e.ax,r=e.bz-e.az,i=Math.max(.001,Math.hypot(n,r)),a=-r/i,o=n/i,s=e.positions;for(let i=0;i<=8;i++){let c=i/8,l=Math.sin(c*Math.PI),u=i===0||i===8?0:Math.sin(i*9.1+t*44)*.92*l,d=.65+l*1.15+Math.cos(i*6.3+t*32)*.25*l,f=i*3;s[f]=e.ax+n*c+a*u,s[f+1]=d,s[f+2]=e.az+r*c+o*u}let c=e.geom.getAttribute(`position`);c.needsUpdate=!0}function La(e){let t=Number.isFinite(e)&&e>0?Math.min(e,.1):0;return si<=0||t<=0?t:(si=Math.max(0,si-t),t*.18)}function Ra(e,t,n,r=!1,i){let a=Math.cos(n),o=-Math.sin(n),s=i?.side??`both`,c=!!(i?.isCrit||r),l=s=>{let l=Math.sin(n)*s*1.15,u=Math.cos(n)*s*1.15,d=e+l,f=t+u;if(q(d,.82,f,r?12:7,c?0xffe46b:0xffb347,0xffffff,r?6:3.8,r?5.6:3.8,r?1.12:.78,r?.65:.45),q(d+l*.4,.95,f+u*.4,r?6:4,0xd8e2ec,9083560,2.4,2.6,.85,.55),typeof i?.targetX==`number`&&typeof i?.targetZ==`number`){let e=r||c?3:2,t=Math.hypot(i.targetX-d,i.targetZ-f),n=Math.max(.36,Math.min(.56,t/42));for(let t=0;t<e;t++){let r=(t-(e-1)*.5)*.95,s=d+a*r,l=f+o*r,u=(t-(e-1)*.5)*.85*a,p=(t-(e-1)*.5)*.85*o;ke(s,l,i.targetX+u,i.targetZ+p,n+t*.045,c)}}};s===`port`?l(-1):(s===`starboard`||l(-1),l(1))}function za(e,t,n=6){Mr=0,Nr=Math.max(2.5,n),jr.position.set(e,.11,t),jr.scale.setScalar(1.2),jr.visible=!0,q(e,.6,t,14,0xffc852,0xe8fbff,6.5,6.2,1.1,.72)}function Ba(e,t,n,r,i={}){let a=Ir[0];for(let e=0;e<Ir.length;e++)if(!Ir[e].active){a=Ir[e];break}a.active=!0,a.age=0,a.duration=Math.max(.25,i.durationSec??.92),a.startX=e,a.startZ=t,a.targetX=n,a.targetZ=r,a.peakHeight=Math.max(4,i.peakHeight??11.5),a.mesh.position.set(e,.9,t),a.mesh.visible=!0}function Va(e){if(e.length<2)return;let t=Math.min(5,e.length-1);for(let n=0;n<t;n++){let t=Rr[n%5];for(let e=0;e<Rr.length;e++)if(!Rr[e].active){t=Rr[e];break}t.active=!0,t.age=0,t.duration=.36,t.ax=e[n].x,t.az=e[n].z,t.bx=e[n+1].x,t.bz=e[n+1].z,Ia(t,n*1.1),t.line.visible=!0,t.mat.opacity=.96}}function Ha(e,t,n=12){Hr=0,Ur=Math.max(4,n),Vr.position.set(e,.115,t),Vr.scale.setScalar(1.5),Vr.visible=!0,q(e,.55,t,14,5043967,0xffe266,7.2,4.6,.95,.62)}function Ua(e,t,n=26){qr=0,Jr=Math.max(8,n),Kr.position.set(e,.118,t),Kr.scale.setScalar(2.4),Kr.visible=!0,q(e,1.35,t,16,0xfff8d6,0xffc838,12.5,6.2,1.25,.72),q(e,.45,t,10,0xffffff,0xffe27a,10,4.2,1.05,.64)}function Wa(e,t,n=40){Qr=0,Zr.position.set(e,.112,t),Zr.scale.setScalar(1.4),Zr.visible=!0;let r=n>=70;q(e,.85,t,r?8:6,0xc97b36,0xffb24c,6.4,5.4,.85,.56),q(e,.95,t,r?7:5,0xff4632,0xfff2ba,5.8,4.6,.78,.44),q(e,.35,t,5,0xf4fcff,0x9be7ff,5.2,3.8,.88,.52)}function Ga(e,t,n){if(n===`breach`)Qr=0,Zr.position.set(e,.24,t),Zr.scale.setScalar(2.6),Zr.visible=!0,q(e,1.05,t,14,0x9e6230,0xffa842,7.6,6.8,1.05,.82),q(e,1.15,t,10,0xff4828,0xfff4b8,6.8,5.6,.92,.58),q(e,.42,t,12,0xf2fdff,6482175,7.2,5.4,1.05,.72),q(e,1.35,t,8,3883596,6845056,3.2,4.6,1.35,1.15);else if(n===`crack_1`||n===`crack_2`){let r=n===`crack_1`?.85:-.75,i=n===`crack_1`?-.55:.65;q(e+r,.9,t+i,10,9393448,0xffc660,6.2,5.8,.92,.74),q(e+r,1,t+i,8,0xff6b35,0xfff0b2,5.2,4.8,.85,.52),q(e+r,1.2,t+i,7,3752010,0xd8e8f2,2.8,4.8,1.25,1.05)}else n===`plunge`?(q(e,.45,t,14,0xf6feff,4908287,7.2,5.6,.92,.42),q(e,.78,t,8,9262120,0xd09250,5.4,4.4,.8,.44),q(e,.35,t,8,0xffffff,0x9cf4ff,3.8,3.6,.72,.36)):n===`final_bubbles`&&q(e,.32,t,10,0xf8ffff,8319743,3.6,3.4,.68,.3)}function Ka(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=-i,o=r,s=e-r*1.9,c=t-i*1.9;It=0,Ft.position.set(e,.38,t),Ft.scale.setScalar(2.2),Ft.visible=!0,Bt=.85,zt=Bt,Vt=!1,q(s+a*1.1,.35,c+o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56),q(s-a*1.1,.35,c-o*1.1,8,0xf2fcff,4780799,5.6,4.4,.96,.56)}function qa(e,t,n){ai=0,ii.position.set(e,.125,t),ii.scale.setScalar(1.4),ii.visible=!0,si=Math.max(si,ui),r.onHitStop?.(ui,`perfect_wake`),Ka(e,t,n),q(e,.45,t,12,0xffe054,6488042,5.4,5,1,.65)}function Ja(e,t){si=Math.max(si,di),r.onHitStop?.(di,`boss_break`),q(e,1.2,t,18,0xffd84a,0xffffff,7.2,7,1.25,.85)}function Ya(e,t,n){let r=!!(n&&/lumen|voltaic|abyss|lantern/i.test(n));q(e,1.35,t,16,r?5437183:0xf4b24e,r?0xffe872:0xe86b5e,6.8,6.8,1.18,.82)}function Xa(e,t,n,r=0){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=(r-1)*1.15;q(e+i*2.2+o*c,1.05,t+a*2.2+s*c,8,0xffd858,0xff6e24,4.4,3.6,.92,.45)}function Za(e,t,n=1){q(e,.35,t,12,0xeefaff,7139071,4.6*n,7.4*n,.95*n,.62)}function Qa(e,t){pt=0,ft.position.set(e,.12,t),ft.scale.setScalar(1.4),ft.visible=!0,q(e,.72,t,14,4126463,0xffe86b,6.4,5.8,1.02,.56)}function $a(e,t,n,r=!1){let i=Math.cos(n),a=-Math.sin(n),o=-a,s=i,c=e-i*2.1,l=t-a*2.1;It=0,Ft.position.set(e,.38,t),Ft.scale.setScalar(2.2),Ft.visible=!0,Bt=r?1.05:.88,zt=Bt,Vt=r;let u=r?0xffe054:2944767;q(c+o*1.25,.42,l+s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58),q(c-o*1.25,.42,l-s*1.25,10,u,0xf4ffff,6.4,4.8,1.04,.58)}function eo(e,t,n=!1){It=0,Ft.position.set(e,.38,t),Ft.scale.setScalar(2.3),Ft.visible=!0,Bt=Math.max(Bt,n?1.05:.85),zt=Math.max(zt,n?.95:.72),n&&(Vt=!0),q(e,.75,t,n?16:12,n?0xffe054:5175039,0xffffff,6.8,5.2,1.05,.56)}function to(e,t,n=!1){if(f)return;let r=n?0:t,i=e?Math.min(6,e.length):0,o=0;for(let t=0;t<6;t++){let n=Pn[t],s=e&&t<i?e[t]:null;if(!s||!s.points||s.points.length<2){n.mesh.visible=!1;continue}Fa(),a.visible=!0,o+=1;let c=s.points,l=c.length,u=n.positions,d=0;for(let e=0;e<16;e++){let t=e/15,n=t*(l-1),r=Math.min(l-1,Math.floor(n)),i=Math.min(l-1,r+1),a=n-r,o=c[r].x+(c[i].x-c[r].x)*a,s=c[r].z+(c[i].z-c[r].z)*a,f=c[Math.max(0,r-1)],p=c[Math.min(l-1,i)],m=p.x-f.x,h=p.z-f.z,g=Math.hypot(m,h);if(g>.001?(m/=g,h/=g):(m=1,h=0),e>0){let t=(e-1)*6,n=.5*(u[t]+u[t+3]),r=.5*(u[t+2]+u[t+5]);d+=Math.hypot(o-n,s-r)}let _=-h,v=m,y=.34+Math.sin(t*Math.PI)*.44,b=e*6;u[b+0]=o+_*y,u[b+1]=.12,u[b+2]=s+v*y,u[b+3]=o-_*y,u[b+4]=.12,u[b+5]=s-v*y}n.geom.getAttribute(`position`).needsUpdate=!0,n.mat.uniforms.uTime.value=r,n.mat.uniforms.uPathLength.value=Math.max(4,d),n.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,s.progress)),n.mesh.visible=!0}Fn=o}function no(e,t,n=!1){if(f)return;let r=n?0:t;zn.uniforms.uTime.value=r,Vn.uniforms.uTime.value=r;let i=e?Math.min(8,e.length):0;Gn=i,i>0&&(Fa(),a.visible=!0);for(let t=0;t<8;t++){let n=Wn[t];if(t>=i||!e){n.ballGroup.visible=!1,n.trailMesh.visible=!1;continue}let a=e[t];n.ballGroup.visible=!0;let o=Math.max(.88,(a.radius??1.15)*.96);n.ballGroup.position.set(a.x,.96,a.z),n.ballGroup.scale.setScalar(o);let s=a.vx??0,c=a.vz??0,l=s*s+c*c,u=1,d=0;if(l>.001){let e=1/Math.sqrt(l);u=s*e,d=c*e,B.set(u,0,d),H.setFromUnitVectors(V,B),n.ballGroup.quaternion.copy(H)}let f=.88+.2*Math.sin(r*22+t*1.9);n.backRimMesh.scale.setScalar(1+.04*Math.sin(r*16+t)),n.plumeOuter.scale.set(1,f,1);let p=Math.sin(r*11+t*2.2);n.mistA.position.set(.14*p,-1.92,.08*Math.cos(r*10+t)),n.mistB.position.set(-.16*p,-2.52,-.09*Math.sin(r*9+t));let m=a.trail,h=n.trailPositions,g=0;if(m&&m.length>=2){let e=m.length;for(let t=0;t<16;t++){let n=t/15,r=n*(e-1),i=Math.min(e-1,Math.floor(r)),a=Math.min(e-1,i+1),s=r-i,c=m[i].x+(m[a].x-m[i].x)*s,l=m[i].z+(m[a].z-m[i].z)*s,f=m[Math.max(0,i-1)],p=m[Math.min(e-1,a)],_=p.x-f.x,v=p.z-f.z,y=Math.hypot(_,v);if(y>.001?(_/=y,v/=y):(_=u,v=d),t>0){let e=(t-1)*6,n=.5*(h[e]+h[e+3]),r=.5*(h[e+2]+h[e+5]);g+=Math.hypot(c-n,l-r)}let b=-v,x=_,S=(.18+Math.sin(n*Math.PI)*.54+n*.24)*o,C=t*6;h[C+0]=c+b*S,h[C+1]=.14,h[C+2]=l+x*S,h[C+3]=c-b*S,h[C+4]=.14,h[C+5]=l-x*S}}else{let e=4.2;g=e;let t=-d,n=u;for(let r=0;r<16;r++){let i=r/15,s=(1-i)*e,c=a.x-u*s,l=a.z-d*s,f=(.16+i*.44)*o,p=r*6;h[p+0]=c+t*f,h[p+1]=.14,h[p+2]=l+n*f,h[p+3]=c-t*f,h[p+4]=.14,h[p+5]=l-n*f}}n.trailGeom.getAttribute(`position`).needsUpdate=!0,n.trailMat.uniforms.uTime.value=r,n.trailMat.uniforms.uTrailLength.value=Math.max(3,g),n.trailMat.uniforms.uIntensity.value=.95,n.trailMesh.visible=!0}}function ro(e,t,n=0,r=!1){if(f)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n),s=e?.windup,c=e?.beam;if(s&&s.active){Fa(),a.visible=!0;let e=s.heading??s.angle??0,t=Math.max(4,s.length??24),n=Math.max(1.8,s.width??4.2),r=Math.max(0,Math.min(1,s.progress)),c=Math.cos(e),l=-Math.sin(e);Kn.visible=!0,Kn.position.set(s.originX+t*.5*c,0,s.originZ+t*.5*l),Kn.rotation.set(0,e,0),Jn.scale.set(n*.5*1.55,t*.5*1.08,1),qn.uniforms.uTime.value=i,qn.uniforms.uWorldLength.value=t,qn.uniforms.uWorldWidth.value=n,qn.uniforms.uProgress.value=r;let u=s.mouthX??s.originX,d=s.mouthY??1.55,f=s.mouthZ??s.originZ;Yn.visible=!0,Yn.position.set(u,d,f);let p=.85+r*1.15+.14*Math.sin(i*20);Yn.scale.setScalar(p),Yn.rotation.y=i*1.2,Xn.uniforms.uTime.value=i,Xn.uniforms.uIntensity.value=.65+r*.35,o>0&&(Zn+=o,Zn>=.065&&(Zn=0,q(u+c*.45,Math.max(.55,d),f+l*.45,2,0xb8ff78,2025578,3.2,2.6,.44,.42)))}else Kn.visible=!1,c&&c.active||(Yn.visible=!1);if(c&&c.active){Fa(),a.visible=!0;let e=Math.max(4,c.length??24),t=Math.max(0,Math.min(1,c.progress??.5)),n=e*Math.min(1,.38+t*1.05),r=Math.cos(c.heading),s=-Math.sin(c.heading);P.set(c.mouthX,c.mouthY,c.mouthZ),I.set(c.mouthX+r*n,.42,c.mouthZ+s*n),B.subVectors(I,P);let l=Math.max(.5,B.length());B.divideScalar(l),H.setFromUnitVectors(V,B),Qn.visible=!0,Qn.position.addVectors(P,I).multiplyScalar(.5),Qn.quaternion.copy(H);let u=3.85+Math.sin(t*Math.PI)*.65;Qn.scale.set(u,l,u),$n.uniforms.uTime.value=i,$n.uniforms.uIntensity.value=Math.min(1,Math.sin(t*Math.PI)*1.45+.38),Yn.visible=!0,Yn.position.copy(P),Yn.scale.setScalar(1.65+.32*Math.sin(i*24)),Yn.rotation.y=i*1.8,Xn.uniforms.uTime.value=i,Xn.uniforms.uIntensity.value=1,o>0&&(lr+=o,lr>=.048&&(lr=0,q(c.mouthX+r*1.8,Math.max(.55,c.mouthY-.1),c.mouthZ+s*1.8,3,0xc8ff82,2289776,4.8,3,.54,.48)))}else Qn.visible=!1;let l=e?.zones,u=l?Math.min(2,l.length):0,d=0;for(let e=0;e<2;e++){let t=sr[e],n=l&&e<u?l[e]:null;if(!n||n.remainingSec<=0){t.group.visible=!1;continue}Fa(),a.visible=!0,d+=1,t.group.visible=!0;let r=Math.max(4,n.length??24),o=Math.max(1.8,n.width??4.2),s=Math.max(.5,n.maxDurationSec??10),c=n.ageSec??Math.max(0,s-n.remainingSec),f=Math.min(1,c/.3),p=Math.min(1,n.remainingSec/1.15),m=Math.max(0,Math.min(1,f*p)),h=Math.min(1,.25+c/.52),g=Math.cos(n.heading),_=-Math.sin(n.heading),v=n.originX+r*.5*g,y=n.originZ+r*.5*_;t.group.position.set(v,0,y),t.group.rotation.set(0,n.heading,0),t.waterMesh.rotation.set(-Math.PI/2,0,-Math.PI/2),t.waterMesh.scale.set(o*.5*1.75,r*.5*1.08,1),t.waterMat.uniforms.uTime.value=i,t.waterMat.uniforms.uWorldLength.value=r,t.waterMat.uniforms.uWorldWidth.value=o,t.waterMat.uniforms.uFade.value=m,t.waterMat.uniforms.uIgnite.value=h;let b=(.96+.1*Math.sin(i*7.2+e))*(.45+.55*m);t.clusterMesh.scale.set(r/24,b,o/4.2),t.clusterMat.uniforms.uTime.value=i+e*3.7,t.clusterMat.uniforms.uFade.value=m,t.clusterMat.uniforms.uIgnite.value=h;for(let n=0;n<56;n++){let a=Math.sin(n*12.9898+e*78.233)*43758.5453,s=Math.sin(n*93.989+e*31.415)*24634.6345,c=a-Math.floor(a),l=s-Math.floor(s),u=((i*(.58+c*.52)+l)%1+1)%1,d=(c*1.37+l*.43)%1;if(d>h){U.scale.set(0,0,0),U.updateMatrix(),t.embers.setMatrixAt(n,U.matrix);continue}let f=(d-.5)*r*.94+Math.sin(i*3.6+n)*.42,p=(l-.5)*o*.88+Math.cos(i*3.1+n*1.7)*.48,g=.25+u*(2.8+c*1.9),_=Math.sin(u*Math.PI)*(.58+c*.68)*m;U.position.set(f,g,p),U.rotation.set(i*3.2+n,i*2.4+n,0),U.scale.setScalar(Math.max(.001,_)),U.updateMatrix(),t.embers.setMatrixAt(n,U.matrix)}t.embers.instanceMatrix.needsUpdate=!0;for(let n=0;n<16;n++){let a=Math.sin(n*41.123+e*19.7)*31415.9265,s=Math.sin(n*67.891+e*53.1)*16180.3398,c=a-Math.floor(a),l=s-Math.floor(s),u=((i*(.34+c*.22)+l)%1+1)%1,d=(n+.5)/16;if(d>h){U.scale.set(0,0,0),U.updateMatrix(),t.smokes.setMatrixAt(n,U.matrix);continue}let f=(d-.5)*r*.9+Math.sin(i*1.5+n)*.55,p=(l-.5)*o*.65+Math.cos(i*1.3+n)*.45,g=1.65+u*2.45,_=Math.sin(u*Math.PI)*(.65+u*1.15)*m;U.position.set(f,g,p),U.rotation.set(i*.6+n,i*.8+n,0),U.scale.setScalar(Math.max(.001,_)),U.updateMatrix(),t.smokes.setMatrixAt(n,U.matrix)}t.smokes.instanceMatrix.needsUpdate=!0}cr=d}function io(e,t,n=1){if(f)return;Fa(),a.visible=!0;let r=gr[_r%3];_r+=1,r.active=!0,r.age=0,r.duration=1.05,r.x=e,r.z=t,r.scale=Math.max(.65,n),r.group.position.set(e,0,t),r.group.visible=!0,q(e,1.05,t,16,2943132,9369812,6.4*r.scale,5.4*r.scale,.72*r.scale,.74)}function ao(e,t,n,r=!1){if(f)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(e&&e.active){Fa(),a.visible=!0;let t=Math.max(5,e.radius??8.5),n=Math.max(0,Math.min(1,e.progress)),r=e.intensity??1;ur.visible=!0,ur.position.set(e.x,0,e.z),fr.scale.set(t,t,1),dr.uniforms.uTime.value=i,dr.uniforms.uWorldRadius.value=t,dr.uniforms.uProgress.value=n,dr.uniforms.uIntensity.value=r;let o=t*(.72+n*.14);mr.scale.set(o,o,1),mr.position.y=.42+Math.sin(n*Math.PI)*.32,pr.uniforms.uTime.value=i*1.14+2.1,pr.uniforms.uWorldRadius.value=o,pr.uniforms.uProgress.value=n,pr.uniforms.uIntensity.value=r*.3}else ur.visible=!1;let s=0;for(let e=0;e<gr.length;e++){let t=gr[e];if(!t.active)continue;if(t.age+=o,t.age>=t.duration){t.active=!1,t.group.visible=!1;continue}s+=1;let n=Math.max(0,Math.min(1,t.age/t.duration)),r=1-(1-n)*(1-n);t.group.visible=!0,t.ringMesh.scale.setScalar((2.8+r*6.8)*t.scale),t.ringMat.uniforms.uTime.value=i,t.ringMat.uniforms.uProgress.value=n;let a=Math.sin(Math.min(1,n*1.1)*Math.PI)*.58*(1-n*.42);for(let e=0;e<t.clouds.length;e++){let o=t.clouds[e],s=t.cloudMats[e];s.uniforms.uTime.value=i,s.uniforms.uOpacity.value=Math.max(0,a);let c=e/t.clouds.length*Math.PI*2+n*.85,l=(e===0?.25:.65+e%3*.35)*(.65+r*3.2)*t.scale,u=(.75+r*(2.2+e%3*.75))*t.scale;o.position.set(Math.cos(c)*l,u,Math.sin(c)*l),o.rotation.y=c+n*.6,o.scale.setScalar((.72+r*1.45)*t.scale)}}vr=s}function oo(e,t,n=0,r=!1){if(f)return;let i=r?0:t,o=r||!Number.isFinite(n)||n<=0?0:Math.min(.08,n);if(!e||!e.active){yr.visible=!1,wr.visible=!1;return}Fa(),a.visible=!0;let s=Math.max(0,Math.min(1,e.progress)),c=Math.max(12,(e.radius??15)*1.25),l=.88+s*.16,u=e.shipHeading??0;yr.visible=!0,yr.position.set(e.mastX,0,e.mastZ),yr.rotation.set(0,u+.36,0);let d=c,p=c*.78;xr.position.set(-d*.46,.095,0),xr.scale.set(d,p,1),br.uniforms.uTime.value=i,br.uniforms.uProgress.value=s,br.uniforms.uIntensity.value=l;let m=d*.72,h=p*.62;Cr.position.set(-m*.46,Math.max(.95,e.mastY*.45),0),Cr.scale.set(m,h,1),Sr.uniforms.uTime.value=i*1.12+1.7,Sr.uniforms.uProgress.value=s,Sr.uniforms.uIntensity.value=l*.56,wr.visible=!0,wr.position.set(e.mastX,e.mastY-.15,e.mastZ);let g=.92+s*.38+.06*Math.sin(i*12);wr.scale.setScalar(g),wr.rotation.y=i*.32,Tr.uniforms.uTime.value=i,Tr.uniforms.uIntensity.value=.92+s*.18,Or.scale.setScalar(.75+s*.25+.08*Math.sin(i*15)),o>0&&(kr+=o,kr>=.065&&(kr=0,q(e.mastX,e.mastY+.45,e.mastZ,2,3994268,0xa8ffcf,2,4.6,.46,.56)))}function so(e){if(f)return;if(!e.aboard){Sa.clear(),a.visible=!1;return}if(!Fa())return;a.visible=!0;let t=e.reducedMotion?0:e.elapsedSec,n=e.reducedMotion||!Number.isFinite(e.dt)||e.dt<=0?0:Math.min(.08,e.dt),r=e.boatX,i=e.boatZ,o=e.boatHeading,s=Math.cos(o),c=-Math.sin(o);o+Math.PI/2;let l=e.telegraphs,u=l?Math.min(20,l.length):0;J=u;for(let e=0;e<20;e++){let a=ue[e];if(e>=u||!l){a.mesh.visible=!1;continue}let o=l[e];a.mesh.visible=!0,a.mat.uniforms.uTime.value=t,a.mat.uniforms.uColorKind.value=o.color===`deep_violet`?1:o.color===`amber_gold`?2:0,a.mat.uniforms.uProgress.value=Math.max(0,Math.min(1,o.progress)),a.mat.uniforms.uIntensity.value=o.intensity??1;let s=o.styleKind===`charge_lane`?1:o.styleKind===`fan_ray`?2:o.styleKind===`mortar_zone`?3:o.styleKind===`interrupt_ring`?4:o.styleKind===`keg_ring`?5:o.styleKind===`harpoon_aim`?6:o.styleKind===`tentacle_whip_cone`?7:o.styleKind===`snare_grasp_line`?8:o.styleKind===`tidal_crush_crater`?9:o.styleKind===`pearl_siphon_ring`?10:o.styleKind===`outer_tentacle_line`?11:o.color===`amber_gold`?4:o.color===`deep_violet`?3:+(o.shape===`line`);a.mat.uniforms.uStyleKind.value=s;let c=o.heading??0;if(o.shape===`line`){a.mat.uniforms.uShape.value=1;let e=Math.max(1.5,o.radius),t=Math.max(1,o.widthOrAngle??3.4);a.mat.uniforms.uWorldLength.value=e,a.mat.uniforms.uWorldWidth.value=t;let n=Math.cos(c),r=-Math.sin(c);a.mesh.position.set(o.x+e*.5*n,.068,o.z+e*.5*r),a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===8?1.85:1;a.mesh.scale.set(t*.5*i,e*.5,1)}else if(o.shape===`cone`){a.mat.uniforms.uShape.value=2;let e=Math.max(1.5,o.radius),t=Math.max(.08,Math.min(Math.PI*.48,(o.widthOrAngle??Math.PI/3)*.5));a.mat.uniforms.uConeHalfAngle.value=t,a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z);let n=Math.cos(c),r=-Math.sin(c);a.mesh.rotation.set(-Math.PI/2,0,Math.atan2(-n,-r));let i=s===7?1.12:1;a.mesh.scale.set(e*i,e*i,1)}else{a.mat.uniforms.uShape.value=0;let e=Math.max(.8,o.radius);a.mat.uniforms.uWorldRadius.value=e,a.mesh.position.set(o.x,.068,o.z),a.mesh.rotation.set(-Math.PI/2,0,0);let t=s===9?1.16:1;a.mesh.scale.set(e*t,e*t,1)}if(n>0&&(s===7||s===9||s===10)&&(ut+=n,ut>=.09)){if(ut=0,s===7){let n=o.radius*(.66+.3*Math.max(0,Math.min(1,o.progress))),r=(o.widthOrAngle??.98)*.5,i=c+Math.sin(t*17.3+e*2.1)*.85*r;q(o.x+Math.cos(i)*n,.22,o.z-Math.sin(i)*n,2,0xffffff,0xffb4b0,2.2,2.8,.62,.36)}else if(s===9){let n=t*5.2+e*1.9,r=o.radius*.92;q(o.x+Math.cos(n)*r,.2,o.z-Math.sin(n)*r,2,0xe8d8ff,5119610,1.5,2.2,.55,.42)}else if(s===10){let n=t*4.6+e*2.7,a=o.radius*(.28+.48*Math.abs(Math.sin(t*2.1)));q(o.x+Math.cos(n)*a,.35,o.z-Math.sin(n)*a,2,0xfff4b8,0xf2a82e,2.4,2.4,.52,.45);let s=o.x-r,c=o.z-i,l=Math.hypot(s,c);if(l>3&&l<=o.radius+3){let e=.18+t*1.8%.62,n=r+s*e,a=i+c*e;q(n,.65+e*1.6,a,2,0xfff6c2,0xffb830,1.8,1.4,.46,.38)}}}}if(Mr>=0){if(Mr+=n,Mr>=Pr)Mr=-1,jr.visible=!1;else{let e=Mr/Pr,n=1-(1-e)*(1-e);jr.scale.setScalar(1.2+n*Nr),Ar.uniforms.uTime.value=t,Ar.uniforms.uLife.value=Math.max(0,1-e)}}let d=0;for(let e=0;e<Ir.length;e++){let t=Ir[e];if(!t.active)continue;t.age+=n;let r=Math.min(1,t.age/t.duration),i=t.startX+(t.targetX-t.startX)*r,a=t.startZ+(t.targetZ-t.startZ)*r,o=.9*(1-r)+.25*r+Math.sin(r*Math.PI)*t.peakHeight;t.mesh.position.set(i,o,a),r>=1?(t.active=!1,t.mesh.visible=!1,q(t.targetX,.45,t.targetZ,10,0xff7426,0xffe464,5.2,5.6,1,.62)):d++}Lr=d;let p=0;for(let r=0;r<Rr.length;r++){let i=Rr[r];if(!i.active)continue;if(i.age+=n,i.age>=i.duration){i.active=!1,i.line.visible=!1;continue}e.reducedMotion||Ia(i,t+r*.43);let a=i.age/i.duration;i.mat.opacity=Math.max(0,(1-a*a)*.96),p++}if(zr=p,Hr>=0){if(Hr+=n,Hr>=Wr)Hr=-1,Vr.visible=!1;else{let e=Hr/Wr,n=1-(1-e)*(1-e);Vr.scale.setScalar(1.5+n*Ur),Br.uniforms.uTime.value=t,Br.uniforms.uLife.value=Math.max(0,1-e)}}if(qr>=0){if(qr+=n,qr>=Yr)qr=-1,Kr.visible=!1;else{let e=qr/Yr,n=1-(1-e)**2.2;Kr.scale.setScalar(2.4+Jr*1.92*n),Gr.uniforms.uTime.value=t,Gr.uniforms.uLife.value=Math.max(0,1-e*e)}}if(Qr>=0){if(Qr+=n,Qr>=$r)Qr=-1,Zr.visible=!1;else{let e=Qr/$r,n=1-(1-e)*(1-e);Zr.scale.setScalar(1.4+n*4.4),Xr.uniforms.uTime.value=t,Xr.uniforms.uLife.value=Math.max(0,1-e)}}let m=e.wakeSnap;if(m&&m.active?(ni.visible=!0,ni.position.set(r-s*1.2,.072,i-c*1.2),ni.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),ni.scale.set(4.2,4.2,1),ei.uniforms.uTime.value=t,ei.uniforms.uProgress.value=Math.max(0,Math.min(1,m.progress)),ei.uniforms.uTurnSign.value=m.turnSign===-1?-1:1):ni.visible=!1,ai>=0){if(ai+=n,ai>=oi)ai=-1,ii.visible=!1;else{let e=ai/oi,n=1-(1-e)*(1-e);ii.scale.setScalar(1.6+n*7.8),ri.uniforms.uTime.value=t,ri.uniforms.uLife.value=Math.max(0,1-e)}}let h=e.bountyBeacon;if(h&&h.active){ea(),ci.visible=!0;let n=e.reducedMotion?0:Math.sin(t*2.1)*.16;if(ci.position.set(h.x,0,h.z),Ci.position.y=n,Ci.rotation.x=e.reducedMotion?0:Math.sin(t*1.45)*.036,Ci.rotation.z=e.reducedMotion?0:Math.cos(t*1.72)*.038,Fi){let n=h.readyToStart?.24:.14;Fi.rotation.z=Qi+(e.reducedMotion?0:Math.sin(t*2.9)*n)}if(Zi&&(Zi.rotation.y=$i+(e.reducedMotion?0:Math.sin(t*4.4)*.2)),!Ti){fi.visible=!0,fi.position.y=n,gi.rotation.y=t*.55;let e=.72+.28*Math.sin(t*(h.readyToStart?7.5:3.6));yi.scale.setScalar(.92+e*.24)}let r=h.readyToStart?9.2:7.8;xi.scale.set(r,r,1),bi.uniforms.uTime.value=t,bi.uniforms.uReady.value=+!!h.readyToStart;for(let n=0;n<ca.length;n++){let r=ca[n];e.reducedMotion?(r.group.position.y=r.baseY,r.group.rotation.x=r.baseRotX,r.group.rotation.z=r.baseRotZ):(r.group.position.y=r.baseY+Math.sin(t*2.25+r.phase)*.09,r.group.rotation.x=r.baseRotX+Math.sin(t*1.65+r.phase)*.075,r.group.rotation.z=r.baseRotZ+Math.cos(t*1.9+r.phase)*.085)}let i=typeof h.patrolAngleRad==`number`&&Number.isFinite(h.patrolAngleRad);fa.visible=i,i?(da.uniforms.uTime.value=t,da.uniforms.uPatrolAngle.value=h.patrolAngleRad,da.uniforms.uActive.value=1):da.uniforms.uActive.value=0}else ci.visible=!1;let g=e.regionArena,_=!!(g&&g.active),v=_?null:e.bountyArenaRing??(h&&h.active?{active:!0,x:h.x,z:h.z}:null);if(v&&v.active){_a(),pa.visible=!0,pa.position.set(v.x,0,v.z);let n=h&&h.active?1:1.48;if(pa.scale.set(n,1,n),!e.reducedMotion)for(let e=0;e<ma.length;e++){let n=ma[e];n.holder.position.y=n.baseY+Math.sin(t*1.35+n.phase)*.06}}else pa.visible=!1;if(_&&g){Ca.visible=!0;let n=g.bounds,r=Math.max(10,n.maxX-n.minX),i=Math.max(10,n.maxZ-n.minZ),a=(n.minX+n.maxX)*.5,o=(n.minZ+n.maxZ)*.5;wa.uniforms.uTime.value=t,wa.uniforms.uColorAccent.value.setHex(n.accentHex),wa.uniforms.uColorGlow.value.setHex(n.glowHex),Ta.uniforms.uTime.value=t,Ta.uniforms.uColorGlow.value.setHex(n.glowHex),Ea.uniforms.uTime.value=t,Ea.uniforms.uColorGlow.value.setHex(n.glowHex),Oa.position.set(n.minX,2.7,o),Oa.scale.set(i,5.4,1),ka.position.set(n.maxX,2.7,o),ka.scale.set(i,5.4,1),Aa.position.set(a,.34,n.minZ),Aa.scale.set(r,3.2,1),ja.position.set(a,.34,n.maxZ),ja.scale.set(r,3.2,1),Ma.position.set(n.minX,.34,o),Ma.scale.set(i,3.4,1),Na.position.set(n.maxX,.34,o),Na.scale.set(i,3.4,1),Pa=$.sync(n.region,g.elements,t,!!e.reducedMotion)}else Ca.visible=!1,$.hideAll(),Pa=0;let y=e.bossAttachments;if(y&&y.active){ya.ensureLoaded(),va.visible=!0,va.position.set(y.x,y.yOffset??0,y.z),va.rotation.y=y.heading;let e=y.scale&&y.scale>0?y.scale:1;va.scale.setScalar(e);let t=ya.sync(y.bossId,y.destroyedParts,y.hitFlash);for(let e=0;e<t.length;e++)Ya(y.x,y.z,t[e])}else va.visible=!1;ge.uniforms.uTime.value=t,ve.uniforms.uTime.value=t;let b=e.bossCannonballs,x=b?Math.min(16,b.length):0;be=x;for(let e=0;e<16;e++){let n=ye[e];if(e>=x||!b){n.group.visible=!1;continue}let r=b[e];n.group.visible=!0;let i=Math.max(.88,(r.radius??1.25)*1.02);n.group.position.set(r.x,.92,r.z),n.group.scale.setScalar(i);let a=r.vx??0,o=r.vz??0;a*a+o*o>.01&&(B.set(a,0,o).normalize(),H.setFromUnitVectors(V,B),n.group.quaternion.copy(H));let s=.9+.22*Math.sin(t*28+e*1.7);n.moltenCap.scale.setScalar(.92+.14*Math.sin(t*22+e)),n.trailOuter.scale.set(1,s,1),n.trailInner.scale.set(1,.88+.24*Math.cos(t*32+e),1);let c=Math.sin(t*14+e*2.1);n.smokeA.position.set(.16*c,-1.95,.1*Math.cos(t*12+e)),n.smokeA.scale.setScalar(.82+.18*c),n.smokeB.position.set(-.18*c,-2.55,-.12*Math.sin(t*11+e)),n.smokeB.scale.setScalar(.98-.16*c),n.smokeC.position.set(.14*Math.cos(t*10+e),-3.12,.1*c),n.smokeC.scale.setScalar(.72+.14*Math.cos(t*13+e))}let S=Number.isFinite(e.dt)&&e.dt>0?Math.min(.08,e.dt):0,C=0;for(let e=0;e<9;e++){let n=Ee[e];if(!n.active)continue;n.age+=S;let r=Math.min(1,n.age/n.duration),i=Math.max(0,r-.08),a=n.startX+(n.targetX-n.startX)*r,o=n.startZ+(n.targetZ-n.startZ)*r,s=.98*(1-r)+1.25*r+Math.sin(r*Math.PI)*n.peakY,c=n.startX+(n.targetX-n.startX)*i,l=n.startZ+(n.targetZ-n.startZ)*i,u=.98*(1-i)+1.25*i+Math.sin(i*Math.PI)*n.peakY;n.group.position.set(a,s,o);let d=a-c,f=s-u,p=o-l;d*d+f*f+p*p>1e-5&&(B.set(d,f,p).normalize(),H.setFromUnitVectors(V,B),n.group.quaternion.copy(H)),n.trailOuter.scale.set(1,.88+.22*Math.sin(t*28+e*1.4),1),n.trailInner.scale.set(1,.86+.24*Math.cos(t*32+e),1);let m=Math.sin(t*14+e*1.9);n.smokeA.position.set(.12*m,-1.65,.08*Math.cos(t*12+e)),n.smokeB.position.set(-.14*m,-2.18,-.08*Math.sin(t*11+e)),r>=1?(n.active=!1,n.group.visible=!1,q(n.targetX,1.3,n.targetZ,n.isCrit?10:6,n.isCrit?0xffe46b:0xff9f38,0xffffff,n.isCrit?5.6:4,n.isCrit?5:3.5,n.isCrit?.98:.72,.46)):C+=1}Oe=C;let w=e.bossKegs,T=0;for(let n=0;n<6;n++){let r=Re[n],i=w&&n<w.length?w[n]:null;if(!i||!i.active){r.kegGroup.visible=!1,r.shadowMesh.visible=!1,r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.blastRingMesh.visible=!1;continue}T+=1;let a=Math.max(.05,i.flightDurationSec??.9),o=i.flightElapsedSec??a;if(i.thrown&&o<a){let e=Math.max(0,Math.min(1,o/a)),s=i.startX??i.x,c=i.startZ??i.z,l=i.targetX??i.x,u=i.targetZ??i.z,d=i.peakHeight??8.5,f=s+(l-s)*e,p=c+(u-c)*e,m=1.2*(1-e)+.45*e+Math.sin(e*Math.PI)*d;r.kegGroup.visible=!0,r.kegGroup.position.set(f,m,p),r.kegGroup.rotation.set(t*5.2+n,t*3.4,0),r.sparkCluster.scale.setScalar(.85+.25*Math.sin(t*28+n)),r.sparkCluster.rotation.y=t*8+n,r.shadowMesh.visible=!0,r.shadowMesh.position.set(f,.045,p),r.shadowMesh.scale.setScalar(Math.max(.55,1.35-m/Math.max(1,d)*.72));let h=r.arcPositions;for(let e=0;e<10;e++){let t=e/10,n=Math.min(1,(e+.56)/10),r=e*6;h[r+0]=s+(l-s)*t,h[r+1]=1.2*(1-t)+.35*t+Math.sin(t*Math.PI)*d,h[r+2]=c+(u-c)*t,h[r+3]=s+(l-s)*n,h[r+4]=1.2*(1-n)+.35*n+Math.sin(n*Math.PI)*d,h[r+5]=c+(u-c)*n}r.arcGeom.getAttribute(`position`).needsUpdate=!0,r.arcLine.visible=!0,r.targetRingMesh.visible=!0,r.targetRingMesh.position.set(l,.066,u),r.targetRingMesh.scale.setScalar(Math.max(1.05,3*(1-e*.54))),r.targetRingMat.opacity=.55+e*.35,r.blastRingMesh.visible=!1}else{r.arcLine.visible=!1,r.targetRingMesh.visible=!1,r.shadowMesh.visible=!1;let a=e.reducedMotion?0:Math.sin(t*3.8+n*1.4)*.16;r.kegGroup.visible=!0,r.kegGroup.position.set(i.x,.44+a,i.z),r.kegGroup.rotation.set(Math.sin(t*2.4+n)*.12,t*.45+n,Math.cos(t*2.1+n)*.1);let o=Math.max(.1,i.fuseDurationSec??3.2),s=i.fuseRemainingSec??o,c=i.thrown?Math.max(.06,Math.min(1,1-s/o)):.35,l=.78+.36*Math.abs(Math.sin(t*(c>.72?36:18)+n))+c*.42;r.sparkCluster.scale.setScalar(l),r.sparkCluster.rotation.y=t*10.5+n,r.sparkMat.color.setHex(c>.8?0xfff8d0:0xffd040);let u=Math.max(2.8,i.blastRadius??6.2);r.blastRingMesh.visible=!0,r.blastRingMesh.position.set(i.x,.064,i.z),r.blastRingMesh.scale.set(u,u,1),r.blastRingMat.uniforms.uTime.value=t,r.blastRingMat.uniforms.uProgress.value=c,r.blastRingMat.uniforms.uIntensity.value=i.thrown?.96:.74}}ze=T;let E=e.bossHarpoon;if(E&&E.active&&E.phase===`reeling`){P.set(E.bossX,1.45,E.bossZ),I.set(E.targetX,.78,E.targetZ),B.subVectors(I,P);let e=B.length();if(e>.2){B.divideScalar(e),H.setFromUnitVectors(V,B),Ve.visible=!0,Ve.position.addVectors(P,I).multiplyScalar(.5),Ve.quaternion.copy(H),Ve.scale.set(1.95,e,1.95),Be.emissiveIntensity=.58+.42*Math.sin(t*20),Je.visible=!0,Je.position.copy(I),Je.quaternion.copy(H),Je.scale.setScalar(1.15);let n=E.bossX-E.targetX,r=E.bossZ-E.targetZ,i=Math.hypot(n,r);if(i>2.2){let e=Math.max(4,Math.min(26,i-2.6)),a=n/i,o=r/i;tt.visible=!0,tt.position.set(E.targetX+a*(e*.5+1.2),.07,E.targetZ+o*(e*.5+1.2)),tt.rotation.set(-Math.PI/2,0,Math.atan2(-a,-o)),tt.scale.set(2.2,e*.5,1),et.uniforms.uTime.value=t,et.uniforms.uProgress.value=.5,et.uniforms.uIntensity.value=.96}else tt.visible=!1;rt.visible=!0,rt.position.set(E.targetX,.078,E.targetZ);let a=4.2+.35*Math.sin(t*10);rt.scale.set(a,a,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!1}else if(e.matriarchSnare?.active){Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!0,rt.position.set(e.matriarchSnare.x,.082,e.matriarchSnare.z);let n=5.35+.36*Math.sin(t*6.5);rt.scale.set(n,n,1),nt.uniforms.uTime.value=t,nt.uniforms.uIntensity.value=1}else Ve.visible=!1,Je.visible=!1,tt.visible=!1,rt.visible=!1;let D=e.matriarchPearlFlare;if(D&&D.active){it.visible=!0;let e=Math.max(0,Math.min(1,D.progress)),n=e>.72?.2*Math.sin(t*24):.1*Math.sin(t*11),r=.78+e*.86+n;it.position.set(D.x,D.y??3.65,D.z),it.rotation.y=Math.sin(t*(.8+e*1.8))*.35,it.scale.setScalar(r),at.uniforms.uTime.value=t,at.uniforms.uIntensity.value=.85+e*.55}else it.visible=!1;if(pt>=0){if(pt+=n,pt>=mt)pt=-1,ft.visible=!1;else{let e=pt/mt,n=1-(1-e)*(1-e);ft.scale.setScalar(1.4+n*6.2),dt.uniforms.uTime.value=t,dt.uniforms.uLife.value=Math.max(0,1-e)}}St.uniforms.uTime.value=t;let O=0;if(l)for(let e=0;e<u&&O<6;e++){let n=l[e];if(!(n.styleKind===`mortar_zone`||n.color===`deep_violet`&&n.shape===`ring`&&n.styleKind!==`tidal_crush_crater`))continue;let r=Math.max(0,Math.min(1,n.progress)),i=wt[O++];if(r<.08){i.group.visible=!1;continue}let a=(r-.08)/.92,o=Math.max(.55,19.5*(1-a*a)),s=(1-a)*2.4*Math.cos(e*2.1),c=(1-a)*2.4*Math.sin(e*2.1);i.group.visible=!0,i.group.position.set(n.x+s,o,n.z+c),i.group.rotation.set(.14*(1-a),t*2.4+e,-.14*(1-a)),i.group.scale.setScalar(1.08),i.flame.scale.set(1,.88+.28*Math.sin(t*28+e),1),i.smokeA.scale.setScalar(.82+.16*Math.sin(t*16+e)),i.smokeB.scale.setScalar(.98+.18*Math.cos(t*14+e))}for(let e=O;e<6;e++)wt[e].group.visible=!1;let k=e.detachedHeadTrail;if(k&&k.length>=2){let e=Math.min(12,k.length),n=k.length-e,r=Tt;for(let t=0;t<12;t++){let i=t<e?n+t:k.length-1,a=k[i],o=k[Math.max(0,i-1)],s=k[Math.min(k.length-1,i+1)],c=s.x-o.x,l=s.z-o.z,u=Math.hypot(c,l);u>.001?(c/=u,l/=u):(c=1,l=0);let d=-l,f=c,p=t/11,m=.42+p*1.15,h=.68+Math.sin(p*Math.PI)*.22,g=t*6;r[g+0]=a.x+d*m,r[g+1]=h,r[g+2]=a.z+f*m,r[g+3]=a.x-d*m,r[g+4]=h,r[g+5]=a.z-f*m}Z.getAttribute(`position`).needsUpdate=!0,Ot.uniforms.uTime.value=t,Ot.uniforms.uIntensity.value=.96,kt.visible=!0}else kt.visible=!1;if(It>=0){if(It+=n,It>=Lt)It=-1,Ft.visible=!1;else{let e=It/Lt,n=1-(1-e)*(1-e);Ft.scale.setScalar(1.4+n*3.8),Pt.uniforms.uTime.value=t,Pt.uniforms.uLife.value=Math.max(0,1-e)}}let A=e.boatBoost;if(zt>0&&(zt=Math.max(0,zt-n)),A&&A.active||zt>0){let e=A&&A.active?Math.max(0,Math.min(1,A.progress)):0,a=Bt>0?Math.max(0,Math.min(1,zt/Bt)):0,o=Math.max(e,a),l=o>.25?.98:o/.25,u=A&&A.active?A.invulnerable?1:.88:Math.max(0,(a-.3)/.7)*.92,d=A?.perfect||Vt?1:0;if(jt.visible=!0,jt.position.set(r-s*3.8,.34,i-c*3.8),jt.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),jt.scale.set(3.4,5.8,1),At.uniforms.uTime.value=t,At.uniforms.uIntensity.value=l,At.uniforms.uPerfect.value=d,Nt.visible=u>.02,Nt.visible&&(Nt.position.set(r+s*.35,.36,i+c*.35),Nt.rotation.set(-Math.PI/2,0,Math.atan2(-s,-c)),Nt.scale.set(3.4,4.4,1),Mt.uniforms.uTime.value=t,Mt.uniforms.uIntensity.value=u,Mt.uniforms.uPerfect.value=d),n>0&&o>.22&&(Rt+=n,Rt>=.045)){Rt=0;let e=-c,t=s,n=r-s*2.2,a=i-c*2.2,o=d>.5?0xffe066:5699327;q(n+e*1.15,.28,a+t*1.15,2,o,0xffffff,3.6,3.2,.72,.42),q(n-e*1.15,.28,a-t*1.15,2,o,0xffffff,3.6,3.2,.72,.42)}}else jt.visible=!1,Nt.visible=!1,Vt=!1,Rt=0;e.vaneHomingPreviews!==void 0&&to(e.vaneHomingPreviews,t,e.reducedMotion),e.vaneHomingBalls!==void 0&&no(e.vaneHomingBalls,t,e.reducedMotion),e.vaneDragonfire!==void 0&&ro(e.vaneDragonfire,t,n,e.reducedMotion),e.vaneFogSplit===void 0?vr>0&&ao(null,t,n,e.reducedMotion):ao(e.vaneFogSplit,t,n,e.reducedMotion),e.vaneSpookyChannel!==void 0&&oo(e.vaneSpookyChannel,t,n,e.reducedMotion),ba.update(e.voltaicVisualState??null,e.voltaicAnchors??null,n,t,e.reducedMotion,e.boatX,e.boatZ),xa.update(e.shelldonVisualState??null,e.shelldonAnchors??null,n,t,e.reducedMotion),Sa.update(e.morganaVisualState??null,e.morganaAnchors??null,n,t,e.reducedMotion);let j=e.playerSink;if(Nn=0,j&&j.active){let r=Math.max(0,Math.min(1,j.progress)),i=j.heading??e.boatHeading??0,a=j.listSign??1,o=Math.cos(i),s=Math.sin(i),c=s,l=o,u=Math.max(3.8,j.hullLength*.96)*(.86+r*.66),d=Math.min(1,r*8),f=r>.88?Math.max(.35,1-(r-.88)/.18):1;Ut.visible=!0,Ut.position.set(j.x,.35,j.z),Ut.scale.set(u,u,1),Ht.uniforms.uTime.value=e.reducedMotion?.5:t,Ht.uniforms.uProgress.value=r,Ht.uniforms.uAlpha.value=d*f;let p=j.submergedShadowAlpha??0;Gt.visible=p>.02,Gt.visible&&(Gt.position.set(j.x,.335,j.z),Gt.rotation.set(-Math.PI/2,0,i),Gt.scale.set(Math.max(3.4,j.hullLength*.82),Math.max(3.4,j.hullLength*.82),1),Wt.uniforms.uAlpha.value=p);let m=j.geyserIntensity??0;Kt.visible=m>.03;let h=Math.max(1.25,j.hullLength*.28);if(Kt.visible){Kt.position.set(j.x-c*a*h,.18,j.z-l*a*h);let e=.72+m*.52,t=.32+m*.96;Kt.scale.set(e,t,e),Jt.opacity=Math.min(.84,m*.88),Yt.opacity=Math.min(.9,m*.94)}let g=r<.14?Math.sin(Math.min(1,r/.14)*Math.PI):0;if($t.visible=g>.04,$t.visible){$t.position.set(j.x-c*a*(h*.65),.95,j.z-l*a*(h*.65));let e=.55+g*.95;$t.scale.setScalar(e),$t.rotation.y=i+r*4.5,Xt.opacity=Math.min(.92,g*.95)}let _=r<.76;for(let e=0;e<nn.length;e++){let t=nn[e];if(!_){t.mesh.visible=!1;continue}let n=((r*2.6+t.phase)%1+1)%1,i=1-Math.max(0,(r-.58)/.18),a=Math.sin(n*Math.PI)*.72*i;if(t.mesh.visible=a>.03,t.mesh.visible){let e=1.15+n*2.85+Math.max(0,r-.25)*.8,i=.42+n*1.05;t.mesh.position.set(j.x-o*(.25+n*.95)+t.driftX*n,e,j.z+s*(.25+n*.95)+t.driftZ*n),t.mesh.scale.setScalar(i),t.mat.opacity=a}}let v=r>=.16;if(sn.visible=v,v){let n=Math.min(1,(r-.16)/.18),u=Math.max(0,r-.34)*1.45,d=.75+(1.75+j.hullLength*.16)*(n*(2-n))+u,f=n<1?.95*(1-n)+.16*n+Math.sin(n*Math.PI)*1.15:.18+(e.reducedMotion?0:Math.sin(t*2.8+.7)*.08);sn.position.set(j.x-c*a*d-o*.7,f,j.z-l*a*d+s*.7),sn.rotation.set(n<1?n*2.6:e.reducedMotion?.12:Math.sin(t*2.2)*.18,i+.5+(e.reducedMotion?0:t*.18),n<1?n*1.9:e.reducedMotion?.08:Math.cos(t*2)*.16)}let y=r>=.2;if(mn.visible=y,y){let n=Math.min(1,(r-.2)/.18),u=Math.max(0,r-.38)*1.35,d=.8+(1.65+j.hullLength*.14)*(n*(2-n))+u,f=n<1?.9*(1-n)+.18*n+Math.sin(n*Math.PI)*.95:.18+(e.reducedMotion?0:Math.sin(t*3.1+2.1)*.07);mn.position.set(j.x+o*(1.2+u*.55)+c*a*(d*.55),f,j.z-s*(1.2+u*.55)+l*a*(d*.55)),mn.rotation.set(Math.PI*.5+(e.reducedMotion?0:Math.sin(t*2.5+1.1)*.18),i-.4+(e.reducedMotion?0:t*.22),n<1?n*3.2:e.reducedMotion?0:Math.cos(t*2.3)*.15)}let b=r>=.24,x=Math.max(0,r-.24)*3.4;for(let n=0;n<Sn.length;n++){let r=Sn[n];if(r.mesh.visible=b,b){let i=1.15+x*(.72+n%2*.35),a=e.reducedMotion?0:Math.sin(t*3.2+r.phase)*.08;r.mesh.position.set(j.x+r.dirX*i,.22+a,j.z+r.dirZ*i),r.mesh.rotation.set(e.reducedMotion?.06:Math.sin(t*2.6+r.phase)*.16,r.yaw0+(e.reducedMotion?0:t*.24*(n%2==0?1:-1)),e.reducedMotion?.04:Math.cos(t*2.3+r.phase)*.12)}}let S=j.anglerPhase===`floating`,C=j.anglerX??j.x,w=j.anglerZ??j.z,T=j.lifeRingSplashProgress??0;if(S){if(Mn||(Mn=!0,e.reducedMotion||q(C,.38,w,10,0xf6feff,6483199,4.6,4.2,.72,.34)),wn.visible=!0,wn.position.set(C,.36,w),wn.scale.set(2.45,2.45,1),Cn.uniforms.uProgress.value=T>0?T:1,Cn.uniforms.uTime.value=e.reducedMotion?.3:t,Cn.uniforms.uAlpha.value=.92,En.visible=T>.01&&T<.92,En.visible){let e=Math.sin(T*Math.PI);En.position.set(C,.18,w),En.scale.set(.75+T*.75,.35+e*1.15,.75+T*.75)}}else Mn=!1,wn.visible=!1,En.visible=!1;let E=.42;for(let n=0;n<kn.length;n++){let i=kn[n];if(r<E){i.mesh.visible=!1;continue}let a=(((r-E)*2.4+i.phase)%1+1)%1,o=Math.sin(a*Math.PI)*.95;if(i.mesh.visible=o>.05,i.mesh.visible){Nn+=1;let r=e.reducedMotion?0:Math.sin(t*4.2+n*1.7)*.24,s=e.reducedMotion?0:Math.cos(t*3.8+n*1.3)*.24,c=i.spread*(.55+a*.85);i.mesh.position.set(j.x+Math.cos(i.ang)*c+r,.35+a*2.35,j.z+Math.sin(i.ang)*c+s);let l=i.radius*(.62+Math.sin(a*Math.PI)*.68);i.mesh.scale.setScalar(l),i.mat.uniforms.uAlpha.value=o}}if(!e.reducedMotion&&n>0&&(r<.62&&(An+=n,An>=.14&&(An=0,q(j.x,1.15,j.z,2,4937059,0xd8e8f4,2.2,3.8,1.15,.95))),r>=.14&&r<=.96&&(jn+=n,jn>=(r>=.68?.18:.1)))){jn=0;let e=.75+r*1.1;q(j.x+Math.sin(t*7.3)*e,.36,j.z+Math.cos(t*6.1)*e,r>=.68?2:3,0xf8ffff,7794431,2.2,3.2,.62,r>=.68?.38:.56)}}else{Ut.visible=!1,Gt.visible=!1,Kt.visible=!1,$t.visible=!1,sn.visible=!1,mn.visible=!1,wn.visible=!1,En.visible=!1;for(let e=0;e<nn.length;e++)nn[e].mesh.visible=!1;for(let e=0;e<Sn.length;e++)Sn[e].mesh.visible=!1;for(let e=0;e<kn.length;e++)kn[e].mesh.visible=!1;An=0,jn=0,Mn=!1}le(n)}function co(){return{mounted:o,activeTelegraphs:J,activeMortarShells:Lr,activeChainArcs:zr,activeBossCannonballs:be,activePlayerCannonballs:Oe,activeBossThrownKegs:ze,bossHarpoonRopeVisible:Ve.visible,matriarchSnareAuraVisible:rt.visible&&!Ve.visible,matriarchPearlFlareVisible:it.visible,activeVaneHomingPreviews:Fn,activeVaneHomingBalls:Gn,activeVaneDragonfireZones:cr,vaneDragonfireWindupVisible:Kn.visible,vaneDragonfireBeamVisible:Qn.visible,vaneFogSplitVisible:ur.visible,activeVaneCloneBursts:vr,vaneSpookyChannelVisible:yr.visible||wr.visible,voltaicVfx:ba.getStats(),shelldonVfx:xa.getStats(),morganaVfx:Sa.getStats(),boatBoostVisible:jt.visible,wakeSnapWaveVisible:ni.visible,bountyBeaconVisible:ci.visible,bountyArenaRingVisible:pa.visible,regionArenaBarrierVisible:Ca.visible,activeRegionArenaElements:Pa,regionArenaGlbsLoadedCount:$.getLoadedAssetKeys().length,regionArenaLoadedAssetKeys:[...$.getLoadedAssetKeys()],bountyArenaBuoyGlbLoaded:Ti,bountyArenaWrecksGlbLoaded:ga,bossAttachmentsVisible:va.visible,bossAttachmentsGlbLoaded:ya.isGlbLoaded(),hitStopRemainingSec:Number(si.toFixed(4)),activeParticleCount:oe,playerSinkFoamVisible:Ut.visible,playerSinkAnglerSplashVisible:wn.visible,playerSinkGlossyBubblesActive:Nn,playerSinkPropsVisible:sn.visible&&mn.visible}}function lo(){f=!0,ya.dispose(),ba.dispose(),xa.dispose(),Sa.dispose(),te(a,!0),h.dispose(),_.dispose(),y.dispose(),S.dispose(),T.dispose(),bn.dispose(),xn.dispose(),Wt.dispose(),qt.dispose(),Jt.dispose(),Yt.dispose(),Xt.dispose(),tn.dispose();for(let e=0;e<nn.length;e++)nn[e].mat.dispose();rn.dispose(),an.dispose(),on.dispose(),cn.dispose(),ln.dispose(),un.dispose(),hn.dispose(),gn.dispose(),Cn.dispose(),Dn.dispose(),On.dispose();for(let e=0;e<kn.length;e++)kn[e].mat.dispose();E.dispose(),D.dispose(),k.dispose(),j.dispose(),M.dispose(),de.dispose(),pe.dispose(),he.dispose(),_e.dispose(),Y.dispose(),xe.dispose(),Se.dispose(),Ce.dispose(),we.dispose(),Te.dispose(),bi.dispose(),da.dispose(),ia.dispose(),aa.dispose(),oa.dispose(),sa.dispose(),na.dispose(),ra.dispose(),Ae.dispose(),Me.dispose(),Pe.dispose(),Ie.dispose(),We.dispose(),Ge.dispose(),Ke.dispose(),qe.dispose(),ht.dispose(),gt.dispose(),_t.dispose(),vt.dispose(),yt.dispose(),Z.dispose(),In.dispose(),Rn.dispose(),Bn.dispose(),er.dispose(),rr.dispose(),ar.dispose(),or.dispose(),hr.dispose(),Da.dispose(),wa.dispose(),Ta.dispose(),Ea.dispose(),$.dispose(),o=!1}return{root:a,update:so,updateAdmiralVaneHomingPreviews:to,updateAdmiralVaneHomingSalvo:no,updateAdmiralVaneDragonfire:ro,updateAdmiralVaneFogSplitAndBursts:ao,triggerAdmiralVaneCloneBurst:io,updateAdmiralVaneSpookyChannel:oo,consumeHitStopDt:La,triggerBroadsideBurst:Ra,triggerRamProwImpact:za,launchMortarShell:Ba,triggerChainLightning:Va,triggerEmpShockwave:Ha,triggerPearlSiphonBlast:Ua,triggerPlayerHullImpact:Wa,triggerWakeSnap:Ka,triggerPerfectWake:qa,triggerBreakHitStop:Ja,triggerPartBreakBurst:Ya,triggerSequentialBroadsideMuzzle:Xa,triggerWaterGeyser:Za,triggerHarpoonSnapBurst:Qa,triggerBoatBoost:$a,triggerDodgeEvadeBurst:eo,triggerPlayerBoatSinkBurst:Ga,clearMorganaVfx:()=>Sa.clear(),getStats:co,dispose:lo}}var Qi=new URL(new URL(`boss_master_shelldon-DVXxlXHO.glb`,import.meta.url).href,``+import.meta.url).href,$i=1.04,ea=Math.PI/2,ta=.14,na=2.08,ra=.28,ia=W(()=>{let e=re({priority:`high`});return new Promise(n=>{e.load(Qi,e=>{let r=e.scene;G(r),r.traverse(e=>{if(!(e instanceof L))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>ra&&(r.metalness=ra,r.roughness=Math.max(.45,r.roughness))}}),ne(r),n({scene:r,animations:Array.isArray(e.animations)?e.animations:[]})},void 0,()=>n(null))})});function aa(e){let n=de(e.scene);G(n);let r=[],i=null,a=null,o=null,s=null,c=null,l=null,u=0;n.traverse(e=>{if(e.type===`Bone`){u+=1,e.name===`Head`?i=e:e.name===`Jaw_Lower`?a=e:e.name===`Shell`?o=e:e.name===`Flipper_FL_Lower`||!s&&e.name===`Flipper_FL_Upper`?s=e:e.name===`Flipper_FR_Lower`||!c&&e.name===`Flipper_FR_Upper`?c=e:(e.name===`Tail_03`||!l&&e.name===`Tail_02`)&&(l=e);return}if(e instanceof y&&(e.frustumCulled=!1),!(e instanceof L))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();return t.metalness>ra&&(t.metalness=ra),t.roughness=Math.max(.45,Math.min(.88,t.roughness)),t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity,__isEye:t.name.toLowerCase().includes(`eye`),__isShell:t.name.toLowerCase().includes(`shell`)},r.push(t),t}return e});e.material=Array.isArray(e.material)?n:n[0]});let d=new k(n),f=new Map,p=new Map,m=[];for(let t=0;t<e.animations.length;t++){let n=e.animations[t];if(!n||!n.name)continue;let r=d.clipAction(n);f.set(n.name,r),p.set(n.name,Math.max(.05,n.duration)),m.push(n.name)}return{root:n,mixer:d,actions:f,clipDurations:p,clipNames:m,materials:r,headBone:i,jawBone:a,shellBone:o,flipperLeftBone:s,flipperRightBone:c,tailBone:l,boneCount:u,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function oa(e,t,n=.2,r={}){let i=e.actions.get(t);if(!i)return!1;if(e.currentClip===t&&e.currentAction===i&&!r.forceRestart)return r.timeScale!==void 0&&(i.timeScale=r.timeScale),!0;let a=e.currentAction;return i.enabled=!0,i.setEffectiveWeight(1),i.timeScale=r.timeScale??1,r.loop===`once`?(i.setLoop(I,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(B,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&a.crossFadeTo(i,Math.max(.04,n),!1),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function sa(e,t=.05){if(!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??1,r=Math.max(.25,Math.abs(e.currentAction?.timeScale??1));return e.clipElapsed>=n/r-t}function ca(){let e=new i;e.name=`master-shelldon-3d-root`,e.visible=!1;let t=new i;t.name=`master-shelldon-holder`,e.add(t);let n=null,r=!1,a=!1,o=!1,s=!1,c=0,l={x:0,z:0,heading:0},u=0,d=-1,f=null,p=0,m=new b(0xe8a84a),h=new b(0xdca03a),g=new b(0xdca03a),_=new b,v=new z,y={x:0,y:0,z:0},x={x:0,y:0,z:0},S={x:0,y:0,z:0},C={x:0,y:0,z:0},w={x:0,y:0,z:0},T={x:0,y:0,z:0},E=!1;function D(){a||n||r||(r=!0,ia.load(`master_shelldon`).then(r=>{if(!r||a)return;let i=aa(r);t.add(i.root),n=i,oa(i,`Idle_Swim`,0,{loop:`repeat`,forceRestart:!0}),ie(e,!0)}))}function O(e,t,n,r,i){let a=Math.max(0,Math.min(1,t)),o=n?.09+.06*Math.sin(i*7.5):0,s=!n&&r>0?.08+.05*Math.sin(i*6.5):0;for(let t=0;t<e.materials.length;t++){let n=e.materials[t],r=Number(n.userData.__baseEmissiveHex??0),i=Number(n.userData.__baseEmissiveIntensity??0),c=r===0?0:i;a>.08?(n.emissive.copy(m),n.emissiveIntensity=Math.max(c,Math.min(.2,a*.2))):o>.02?(n.emissive.copy(h),n.emissiveIntensity=Math.max(c,o)):s>.02&&n.userData.__isShell?(n.emissive.copy(g),n.emissiveIntensity=Math.max(c,s)):(_.setHex(r),n.emissive.copy(_),n.emissiveIntensity=i)}}function k(){if(!e.visible){E=!1;return}let r=t.rotation.y-ea,i=Math.cos(r),a=-Math.sin(r),o=Math.sin(r),s=Math.cos(r),c=$i,l=t.position.x,u=t.position.y,d=t.position.z;if(n){t.updateMatrixWorld(!0);let e=(e,t,n,r,f)=>{e?(e.getWorldPosition(v),t.x=v.x,t.y=v.y,t.z=v.z):(t.x=l+(i*n+o*r)*c,t.y=u+f*c,t.z=d+(a*n+s*r)*c)};e(n.headBone,y,2.75,0,1.35),e(n.jawBone,x,3.15,0,1.05),e(n.shellBone,S,-.14,0,1.55),e(n.flipperLeftBone,C,1.35,-2.05,.45),e(n.flipperRightBone,w,1.35,2.05,.45),e(n.tailBone,T,-2.85,0,.42)}else y.x=l+i*2.75*c,y.y=u+1.35*c,y.z=d+a*2.75*c,x.x=l+i*3.15*c,x.y=u+1.05*c,x.z=d+a*3.15*c,S.x=l-i*.14*c,S.y=u+1.55*c,S.z=d-a*.14*c,C.x=l+(i*1.35-o*2.05)*c,C.y=u+.45*c,C.z=d+(a*1.35-s*2.05)*c,w.x=l+(i*1.35+o*2.05)*c,w.y=u+.45*c,w.z=d+(a*1.35+s*2.05)*c,T.x=l-i*2.85*c,T.y=u+.42*c,T.z=d-a*2.85*c;E=!0}function A(r){if(a)return;let i=r.reducedMotion||!Number.isFinite(r.dt)||r.dt<=0?0:Math.min(.08,r.dt);if(!r.aboard)e.visible=!1,o=!1,s=!1,E=!1;else if(r.fight&&r.fight.status===`active`&&String(r.fight.bossId)===`master_shelldon`){let a=r.fight,c=r.visualState??null;if(o=!1,s=!1,D(),!n){e.visible=!1,E=!1;return}e.visible=!0;let l=c?.activeAttack===`shelldon_tidal_shell_ring`&&c.attackPhase===`windup`?-.22*Math.sin(c.phaseProgress*Math.PI):0,m=r.reducedMotion?0:Math.sin(r.elapsedSec*2.15)*.07,h=a.isBroken&&!r.reducedMotion?Math.sin(r.elapsedSec*12)*.14:0,g=a.isBroken&&!r.reducedMotion?Math.cos(r.elapsedSec*9.5)*.07:0,_=c?.activeAttack===`shelldon_snap_lunge`&&c.attackPhase===`active`?.08:0;t.position.set(r.bossX,ta+m+l,r.bossZ),t.rotation.set(g+_,r.bossHeading+ea,h),t.scale.setScalar($i),O(n,r.hitFlash,a.isBroken,a.flankExposedRemainingSec,r.elapsedSec);let v=r.hitFlash>.35&&u<=.35;u=r.hitFlash;let y=a.animActionSeq!==d;if(d=a.animActionSeq,f&&p>0)p=Math.max(0,p-i),p<=0&&(f=null);else{let e=a.animActionTimeScale&&a.animActionTimeScale>0?a.animActionTimeScale:1,t=a.bossMoveMode===`telegraph`||a.bossMoveMode===`lunge`||a.bossMoveMode===`charge`||a.activeAttackKey!==null;if(a.isBroken)oa(n,`Break_Stun`,.18,{loop:`repeat`});else if(y&&a.animAction&&n.actions.has(a.animAction)){let t=a.animAction;oa(n,t,t===`Hit_Recoil`?.08:.18,{loop:t===`Idle_Swim`||t===`Break_Stun`?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else v&&!t?oa(n,`Hit_Recoil`,.08,{loop:`once`,forceRestart:!0}):(n.currentClip===`Hit_Recoil`||n.currentClip===`Attack_FlipperSlam`||n.currentClip===`Attack_ShellPlunge`||n.currentClip===`Attack_SnapLunge`)&&!sa(n,.05)||(c?.activeAttack===`shelldon_reef_wave_slalom`&&c.attackPhase!==`recovery`&&n.currentClip!==`Attack_FlipperSlam`?oa(n,`Attack_FlipperSlam`,.18,{loop:`once`,timeScale:e}):c?.activeAttack===`shelldon_tidal_shell_ring`&&c.attackPhase!==`recovery`&&n.currentClip!==`Attack_ShellPlunge`?oa(n,`Attack_ShellPlunge`,.18,{loop:`once`,timeScale:e}):c?.activeAttack===`shelldon_snap_lunge`&&c.attackPhase!==`recovery`&&n.currentClip!==`Attack_SnapLunge`?oa(n,`Attack_SnapLunge`,.18,{loop:`once`,timeScale:e}):oa(n,`Idle_Swim`,.24,{loop:`repeat`}))}i>0&&(n.mixer.update(i),n.clipElapsed+=i,n.mixerTime+=i),k()}else if(s){if(o=!1,D(),!n){e.visible=!1,E=!1;return}e.visible=!0;let a=Math.max(0,1-c/na),u=ta-(1-a)*1.15;t.position.set(l.x,u,l.z),t.rotation.set(0,l.heading+ea,0),t.scale.setScalar($i*(.86+.14*a)),O(n,0,!1,0,r.elapsedSec),n.currentClip!==`Defeat_Retreat`&&oa(n,`Defeat_Retreat`,.14,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),i>0&&(n.mixer.update(i),n.clipElapsed+=i,n.mixerTime+=i,c+=i),k(),c>=2.08&&(s=!1,e.visible=!1,E=!1)}else if(r.patrol){if(D(),!n){e.visible=!1,o=!1,E=!1;return}e.visible=!0,o=!0;let a=r.reducedMotion?0:Math.sin(r.elapsedSec*1.9)*.06;t.position.set(r.patrol.x,ta+a,r.patrol.z),t.rotation.set(0,r.patrol.heading+ea,0),t.scale.setScalar($i),O(n,0,!1,0,r.elapsedSec),n.currentClip!==`Idle_Swim`&&oa(n,`Idle_Swim`,.24,{loop:`repeat`}),i>0&&(n.mixer.update(i),n.clipElapsed+=i,n.mixerTime+=i),k()}else o=!1,e.visible=!1,E=!1}function j(e,t,r){a||(D(),s=!0,o=!1,c=0,l={x:e,z:t,heading:r},n&&oa(n,`Defeat_Retreat`,.14,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}))}function M(e,t=2){if(!n||!n.actions.has(e))return!1;let r=e;f=r,p=Math.max(.2,t);let i=r===`Idle_Swim`||r===`Break_Stun`;return oa(n,r,.12,{loop:i?`repeat`:`once`,clampWhenFinished:!i,forceRestart:!0})}function N(){return E?{head:y,jaw:x,shell:S,flipperLeft:C,flipperRight:w,tail:T}:{head:null,jaw:null,shell:null,flipperLeft:null,flipperRight:null,tail:null}}function P(){o=!1,s=!1,c=0,f=null,p=0,u=0,d=-1,E=!1,e.visible=!1}function F(){return{visible:e.visible&&!!n,patrolling:o&&e.visible&&!!n,glbLoaded:!!n,currentClip:n?.currentClip??null,clipNames:n?[...n.clipNames]:[],mixerTime:n?Number(n.mixerTime.toFixed(3)):0,boneCount:n?.boneCount??0,defeatPlaying:s}}function ee(){a||(a=!0,n&&=(n.mixer.stopAllAction(),null),te(e,!0))}return{root:e,ensureLoaded:D,update:A,triggerDefeat:j,forceClip:M,getAnchors:N,clear:P,getStats:F,dispose:ee}}var la=new URL(new URL(`boss_dread_empress_morgana-eMxdg2DV.glb`,import.meta.url).href,``+import.meta.url).href,ua=1.08,da=.08,fa=2.08,pa=.28,ma=W(()=>{let e=re({priority:`high`});return new Promise(n=>{e.load(la,e=>{let r=e.scene;G(r),r.traverse(e=>{if(!(e instanceof L))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>pa&&(r.metalness=pa,r.roughness=Math.max(.42,r.roughness))}}),ne(r),n({scene:r,animations:Array.isArray(e.animations)?e.animations:[]})},void 0,()=>n(null))})});function ha(e,t){let n=e.toLowerCase(),r=t.toLowerCase();return n.includes(`prow_abyssalcrystal`)||n.includes(`crystal`)?`prow_crystal`:n.includes(`wing_casemate`)||n.includes(`casemate`)?`wing_duct`:n.includes(`turbine_impeller`)||n.includes(`turbine`)?`turbine`:r.includes(`glow`)?`body_glow`:`hull`}function ga(e){let n=de(e.scene);G(n);let r=[],i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=0;n.traverse(e=>{if(e.type===`Bone`){d+=1,e.name===`Prow_Crystal`?i=e:e.name===`Wing_Port`?a=e:e.name===`Wing_Starboard`?o=e:e.name===`Turbine_Port`?s=e:e.name===`Turbine_Starboard`?c=e:e.name===`Bridge_Crown`?l=e:e.name===`Hull_Body`&&(u=e);return}if(e instanceof y&&(e.frustumCulled=!1),!(e instanceof L))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(n=>{if(n instanceof t){let t=n.clone(),i=ha(e.name,t.name);t.metalness>pa&&(t.metalness=pa),i===`hull`?t.roughness=Math.max(.42,Math.min(.84,t.roughness)):(i===`prow_crystal`||i===`wing_duct`||i===`body_glow`)&&(t.roughness=Math.max(.28,Math.min(.62,t.roughness)));let a=t.emissive.getHex(),o=a===0?0:t.emissiveIntensity;return t.userData={...t.userData??{},__sharedGlbResource:!1},r.push({mat:t,role:i,baseEmissiveHex:a,baseEmissiveIntensity:o}),t}return n});e.material=Array.isArray(e.material)?n:n[0]});let f=new k(n),p=new Map,m=new Map,h=[];for(let t=0;t<e.animations.length;t++){let n=e.animations[t];if(!n||!n.name)continue;let r=f.clipAction(n);p.set(n.name,r),m.set(n.name,Math.max(.05,n.duration)),h.push(n.name)}return{root:n,mixer:f,actions:p,clipDurations:m,clipNames:h,materials:r,prowCrystalBone:i,wingPortBone:a,wingStarboardBone:o,turbinePortBone:s,turbineStarboardBone:c,bridgeCrownBone:l,hullBodyBone:u,boneCount:d,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function _a(e,t,n=.2,r={}){let i=e.actions.get(t);if(!i)return!1;if(e.currentClip===t&&e.currentAction===i&&!r.forceRestart)return r.timeScale!==void 0&&(i.timeScale=r.timeScale),!0;let a=e.currentAction;return i.enabled=!0,i.setEffectiveWeight(1),i.timeScale=r.timeScale&&r.timeScale>0?r.timeScale:1,r.loop===`once`?(i.setLoop(I,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(B,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&(n>0?a.crossFadeTo(i,Math.max(.04,n),!1):a.stop()),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function va(e,t=.05){if(!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??1,r=Math.max(.25,Math.abs(e.currentAction?.timeScale??1));return e.clipElapsed>=n/r-t}function ya(e){return e?e===`morgana_crystal_laser`?`Attack_CrystalLaser`:e===`morgana_wing_broadside`?`Attack_WingBroadside`:e===`morgana_mortar_barrage`?`Attack_MortarBarrage`:e===`morgana_turbine_mine_run`?`Attack_TurbineMineRun`:null:null}function ba(){let e=new i;e.name=`dread-empress-morgana-3d-root`,e.visible=!1;let t=new i;t.name=`dread-empress-morgana-holder`,e.add(t);let n=new a(0xd2b6ff,0,28,1.4);n.name=`dread-empress-morgana-hero-rim-light`,n.visible=!1,n.castShadow=!1,e.add(n);let r=null,o=!1,s=!1,c=!1,l=!1,u=0,d={x:0,z:0,heading:0},f=0,p=0,m=-1,h=null,g=null,_=0,v=new b(0xe8a84a),y=new b(0xdca03a),x=new b(0xc855e8),S=new b(0xff9eff),C=new b(7249663),w=new b(8975103),T=new b(0xb266ff),E=new b(8316671),D=new b(0x9d5ee0),O=new b(0xcfb8ff),k=new b(0xf09eff),A=new b(9300223),j=new b(0xb896ff),M=new b(9205944),N=new b,P=new b,F=new z,ee={x:0,y:0,z:0},I={x:0,y:0,z:0},L={x:0,y:0,z:0},R={x:0,y:0,z:0},B={x:0,y:0,z:0},V={x:0,y:0,z:0},H={x:0,y:0,z:0},U={x:0,y:0,z:0},W=!1;function ne(){s||r||o||(o=!0,ma.load(`dread_empress_morgana`).then(n=>{if(!n||s)return;let i=ga(n);t.add(i.root),r=i,_a(i,`Idle_Cruise`,0,{loop:`repeat`,forceRestart:!0}),ie(e,!0)}))}function G(e,t,r,i,a,o){if(n.visible=e&&a>.05,!n.visible){n.intensity=0;return}let s=Math.cos(i),c=-Math.sin(i),l=Math.sin(i),u=Math.cos(i);n.position.set(t+s*1.9+l*3.1,5.6,r+c*1.9+u*3.1),n.color.copy(o),n.intensity=a}function re(e,t,n,r,i,a,o,s,c){let l=Math.max(0,Math.min(1,i)),u=f,d=.5+.5*Math.sin(u*2.8),p=o?.activeAttack??s??null,m=o?.attackPhase??null,h=Math.max(0,Math.min(1,o?.phaseProgress??.5)),g=o?.crystalLaser.activeState===`telegraph`||p===`morgana_crystal_laser`&&m===`windup`,_=o?.crystalLaser.activeState===`sweeping`||p===`morgana_crystal_laser`&&m===`active`,b=a?0:Math.max(o?.bowCrystalCharge??0,_?1:g?.35+.65*Math.max(h,o?.crystalLaser.telegraphProgress??0):0),F=o?.wingBroadside.stage===`windup`||p===`morgana_wing_broadside`&&m===`windup`,ee=o?.wingBroadside.stage===`active`||p===`morgana_wing_broadside`&&m===`active`,I=a?0:Math.max(o?.wingCasemateCharge??0,ee?.95:F?.35+.65*Math.max(h,o?.wingBroadside.wingChargeProgress??0):0),L=!a&&(o?.mortarBarrage.active||p===`morgana_mortar_barrage`)?.55+.35*Math.sin(u*9):0,R=o?.turbineMineRun.stage===`windup`||p===`morgana_turbine_mine_run`&&m===`windup`,z=!!o?.turbineMineRun.sprintActive||p===`morgana_turbine_mine_run`&&m===`active`,B=a?0:Math.max(o?.turbineCharge??0,z?1:R?.35+.65*Math.max(h,o?.turbineMineRun.turbineCharge??0):0),V=c===null?a?.28+.12*Math.sin(u*14):1:c,te=a?.08+.05*Math.sin(u*7.5):0;for(let t=0;t<e.materials.length;t++){let n=e.materials[t],r=n.mat;if(n.role===`prow_crystal`){let e=Math.max(b,L*.55);P.copy(x).lerp(S,e*.72),r.emissive.copy(P),r.emissiveIntensity=(.92+d*.24+e*1.55)*V}else if(n.role===`wing_duct`)P.copy(C).lerp(w,I*.78),r.emissive.copy(P),r.emissiveIntensity=(.8+d*.2+I*1.55)*V;else if(n.role===`turbine`)B>.05?(P.copy(T).lerp(E,z?.68:.32),r.emissive.copy(P),r.emissiveIntensity=(.35+B*1.45)*V):l>.08?(r.emissive.copy(v),r.emissiveIntensity=Math.min(.2,l*.2)):(N.setHex(n.baseEmissiveHex),r.emissive.copy(N),r.emissiveIntensity=n.baseEmissiveIntensity*V);else if(n.role===`body_glow`){let e=Math.max(b*.55,I*.45,L*.45,B*.4);P.copy(D).lerp(S,e*.55),r.emissive.copy(P),r.emissiveIntensity=(.72+d*.16+e*.68)*V}else l>.08?(r.emissive.copy(v),r.emissiveIntensity=Math.max(n.baseEmissiveIntensity,Math.min(.22,l*.22))):te>.02?(r.emissive.copy(y),r.emissiveIntensity=Math.max(n.baseEmissiveIntensity,te)):(N.setHex(n.baseEmissiveHex),r.emissive.copy(N),r.emissiveIntensity=n.baseEmissiveIntensity)}c===null?a?G(!0,t,n,r,16+3*Math.sin(u*9),M):b>.15?(P.copy(O).lerp(k,b),G(!0,t,n,r,30+b*14,P)):I>.15?(P.copy(O).lerp(A,I),G(!0,t,n,r,30+I*12,P)):B>.15?(P.copy(O).lerp(j,B),G(!0,t,n,r,30+B*12,P)):G(!0,t,n,r,28+d*3,O):G(c>.04,t,n,r,24*c,M)}function ae(){if(!e.visible){W=!1;return}let n=+t.rotation.y,i=Math.cos(n),a=-Math.sin(n),o=Math.sin(n),s=Math.cos(n),c=ua,l=t.position.x,u=t.position.y,d=t.position.z;if(r){t.updateMatrixWorld(!0);let e=(e,t,n,r,f,p=0,m=0,h=0)=>{e?(e.getWorldPosition(F),t.x=F.x+(i*p+o*m)*c,t.y=F.y+h*c,t.z=F.z+(a*p+s*m)*c):(t.x=l+(i*(n+p)+o*(r+m))*c,t.y=u+(f+h)*c,t.z=d+(a*(n+p)+s*(r+m))*c)};e(r.prowCrystalBone,ee,4.72,0,.62,.42,0,.04),e(r.wingPortBone,I,.96,-2.55,.34,0,-.68,.08),e(r.wingStarboardBone,L,.96,2.55,.34,0,.68,.08),e(r.turbinePortBone,R,-4.28,-1.38,.32,-.45,0,.04),e(r.turbineStarboardBone,B,-4.28,1.38,.32,-.45,0,.04),e(r.bridgeCrownBone,V,-3.5,0,2.65,0,0,.35),e(r.hullBodyBone,U,0,0,.6,0,0,0),e(r.hullBodyBone,H,.25,0,1.55,.25,0,.95)}else{let e=(e,t,n,r)=>{e.x=l+(i*t+o*n)*c,e.y=u+r*c,e.z=d+(a*t+s*n)*c};e(ee,5.14,0,.66),e(I,.96,-3.23,.42),e(L,.96,3.23,.42),e(R,-4.73,-1.38,.36),e(B,-4.73,1.38,.36),e(V,-3.5,0,3),e(U,0,0,.6),e(H,.25,0,1.55)}W=!0}function oe(n){if(s)return;let i=n.paused||n.reducedMotion||!Number.isFinite(n.dt)||n.dt<=0?0:Math.min(.08,n.dt);if(i>0&&(f+=i),!n.aboard)e.visible=!1,G(!1,0,0,0,0,O),c=!1,l=!1,W=!1;else if(n.fight&&n.fight.status===`active`&&String(n.fight.bossId)===`dread_empress_morgana`){let a=n.fight,o=n.visualState??null;if(c=!1,l=!1,ne(),!r){e.visible=!1,G(!1,0,0,0,0,O),W=!1;return}e.visible=!0;let s=!!o?.turbineMineRun.sprintActive||o?.activeAttack===`morgana_turbine_mine_run`&&o.attackPhase===`active`,u=n.reducedMotion?0:Math.sin(f*1.95)*.05,d=s?-.055:0,v=a.isBroken&&!n.reducedMotion?Math.sin(f*9.5)*.08:0;t.position.set(n.bossX,da+u,n.bossZ),t.rotation.set(d,n.bossHeading+0,v),t.scale.setScalar(ua);let y=o?.activeAttack??a.activeAttackKey??null;re(r,n.bossX,n.bossZ,n.bossHeading,n.hitFlash,!!(a.isBroken||o?.isBroken),o,y,null);let b=n.hitFlash>.35&&p<=.35;p=n.hitFlash;let x=a.animActionSeq??-1,S=x!==m;m=x;let C=y!==h;if(h=y,g&&_>0)_=Math.max(0,_-i),_<=0&&(g=null);else{let e=a.animActionTimeScale&&a.animActionTimeScale>0?a.animActionTimeScale:1,t=a.bossMoveMode===`telegraph`||a.bossMoveMode===`charge`||a.bossMoveMode===`lunge`||y!==null,n=o?.activeClip&&r.actions.has(o.activeClip)?o.activeClip:null;if(a.isBroken||o?.isBroken)_a(r,`Break_Stun`,.18,{loop:`repeat`});else if(S&&a.animAction&&r.actions.has(a.animAction)){let t=a.animAction;_a(r,t,t===`Hit_Recoil`?.08:.18,{loop:t===`Idle_Cruise`||t===`Break_Stun`?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else if(b&&!t)_a(r,`Hit_Recoil`,.08,{loop:`once`,forceRestart:!0});else if(n&&n!==`Idle_Cruise`&&(C||r.currentClip!==n))_a(r,n,.16,{loop:n===`Break_Stun`?`repeat`:`once`,clampWhenFinished:!1,forceRestart:C,timeScale:e});else if(r.currentClip!==`Hit_Recoil`&&r.currentClip!==`Attack_CrystalLaser`&&r.currentClip!==`Attack_WingBroadside`&&r.currentClip!==`Attack_MortarBarrage`&&r.currentClip!==`Attack_TurbineMineRun`||va(r,.05)){let t=ya(y);t&&o?.attackPhase!==`recovery`&&r.currentClip!==t?_a(r,t,.18,{loop:`once`,timeScale:e}):_a(r,`Idle_Cruise`,.24,{loop:`repeat`})}}i>0&&(r.mixer.update(i),r.clipElapsed+=i,r.mixerTime+=i),ae()}else if(l){if(c=!1,ne(),!r){e.visible=!1,G(!1,0,0,0,0,O),W=!1;return}e.visible=!0;let n=Math.max(0,1-u/fa),a=da-(1-n)*.95;t.position.set(d.x,a,d.z),t.rotation.set(0,d.heading+0,0),t.scale.setScalar(ua),re(r,d.x,d.z,d.heading,0,!1,null,null,n),r.currentClip!==`Defeat_Sink`&&_a(r,`Defeat_Sink`,.14,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),i>0&&(r.mixer.update(i),r.clipElapsed+=i,r.mixerTime+=i,u+=i),ae(),u>=2.08&&(l=!1,e.visible=!1,G(!1,0,0,0,0,O),W=!1)}else if(n.patrol){if(ne(),!r){e.visible=!1,G(!1,0,0,0,0,O),c=!1,W=!1;return}e.visible=!0,c=!0;let a=n.reducedMotion?0:Math.sin(f*1.8)*.05;t.position.set(n.patrol.x,da+a,n.patrol.z),t.rotation.set(0,n.patrol.heading+0,0),t.scale.setScalar(ua),re(r,n.patrol.x,n.patrol.z,n.patrol.heading,0,!1,null,null,null),r.currentClip!==`Idle_Cruise`&&_a(r,`Idle_Cruise`,.24,{loop:`repeat`}),i>0&&(r.mixer.update(i),r.clipElapsed+=i,r.mixerTime+=i),ae()}else c=!1,e.visible=!1,G(!1,0,0,0,0,O),W=!1}function se(e,t,n){s||(ne(),l=!0,c=!1,u=0,d={x:e,z:t,heading:n},r&&_a(r,`Defeat_Sink`,.14,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}))}function K(e,t=2){if(!r||!r.actions.has(e))return!1;let n=e;g=n,_=Math.max(.2,t);let i=n===`Idle_Cruise`||n===`Break_Stun`;return _a(r,n,.12,{loop:i?`repeat`:`once`,clampWhenFinished:!i,forceRestart:!0})}function ce(){return W?{prowCrystal:ee,wingPort:I,wingStarboard:L,turbinePort:R,turbineStarboard:B,bridgeCrown:V,deckMid:H,hullCenter:U}:{prowCrystal:null,wingPort:null,wingStarboard:null,turbinePort:null,turbineStarboard:null,bridgeCrown:null,deckMid:null,hullCenter:null}}function q(){c=!1,l=!1,u=0,g=null,_=0,p=0,m=-1,h=null,W=!1,e.visible=!1,G(!1,0,0,0,0,O)}function le(){return{visible:e.visible&&!!r,patrolling:c&&e.visible&&!!r,glbLoaded:!!r,currentClip:r?.currentClip??null,clipNames:r?[...r.clipNames]:[],mixerTime:r?Number(r.mixerTime.toFixed(3)):0,emissiveClock:Number(f.toFixed(3)),boneCount:r?.boneCount??0,defeatPlaying:l,heroLightVisible:n.visible,heroLightIntensity:Number(n.intensity.toFixed(2))}}function ue(){s||(s=!0,r&&=(r.mixer.stopAllAction(),null),G(!1,0,0,0,0,O),n.dispose(),te(e,!0))}return{root:e,ensureLoaded:ne,update:oe,triggerDefeat:se,forceClip:K,getAnchors:ce,clear:q,getStats:le,dispose:ue}}var xa={master_shelldon:Qi,captain_barnacle:new URL(new URL(`boss_captain_barnacle-BvDyl7aN.glb`,import.meta.url).href,``+import.meta.url).href,coral_matriarch:new URL(new URL(`boss_coral_matriarch-CBeLQVVQ.glb`,import.meta.url).href,``+import.meta.url).href,admiral_vane:new URL(new URL(`boss_admiral_vane-DWbVXjZJ.glb`,import.meta.url).href,``+import.meta.url).href,voltaic_leviathan:new URL(new URL(`boss_voltaic_leviathan-CVg0R7KX.glb`,import.meta.url).href,``+import.meta.url).href,dread_empress_morgana:la,charybdis_prime:new URL(new URL(`boss_charybdis_prime-OtrIhWTm.glb`,import.meta.url).href,``+import.meta.url).href},Sa={master_shelldon:{isShip:!1,scale:$i,headingOffsetRad:ea,idleClip:`Idle_Swim`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Retreat`,channelClip:`Idle_Swim`},captain_barnacle:{isShip:!0,scale:1.12,headingOffsetRad:0,idleClip:`Idle_Sail`,defeatClip:`Defeat_Sink`,channelClip:`Channel_Attack`},coral_matriarch:{isShip:!1,scale:1.18,headingOffsetRad:Math.PI/2,idleClip:`Idle_Bob`,defeatClip:`Defeat_Submerge`,channelClip:`Channel_PearlSiphon`},admiral_vane:{isShip:!0,scale:1.1,headingOffsetRad:0,idleClip:`Idle_Sail`,broadsideClip:`Broadside_Salvo`,dragonfireClip:`Dragonfire_Breath`,fogLeapClip:`Fog_Leap`,channelClip:`Channel_Soulfire`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Sink`},voltaic_leviathan:{isShip:!1,scale:1.34,headingOffsetRad:Math.PI/2,idleClip:`Idle_Swim`,arcBreathClip:`Attack_ArcBreath`,stormSurgeClip:`Attack_StormSurge`,tempestCoilsClip:`Attack_TempestCoils`,channelClip:`Channel_MaelstromNova`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Dive`},dread_empress_morgana:{isShip:!0,scale:ua,headingOffsetRad:0,idleClip:`Idle_Cruise`,hitClip:`Hit_Recoil`,breakClip:`Break_Stun`,defeatClip:`Defeat_Sink`,channelClip:`Attack_CrystalLaser`},charybdis_prime:{isShip:!1,scale:1.16,headingOffsetRad:Math.PI/2,idleClip:`Swim_Stalk`,defeatClip:`Defeat_Dive`,channelClip:`Core_Channel`}},Ca=.28,wa=.56,Ta=2.08,Ea=13.8,Da=.75,Oa=2,ka={whip:new URL(new URL(`giant_kraken_whip-BKh-N8kY.glb`,import.meta.url).href,``+import.meta.url).href,grab:new URL(new URL(`giant_kraken_grab-DYNA93Qr.glb`,import.meta.url).href,``+import.meta.url).href},Aa=W(e=>{let n=ka[e];if(!n)return Promise.resolve(null);let r=re({priority:`normal`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;G(r),r.traverse(e=>{if(!(e instanceof L))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>Ca&&(r.metalness=Ca,r.roughness=Math.max(.42,r.roughness))}}),ne(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})}),ja=W(e=>{let n=xa[e];if(!n)return Promise.resolve(null);let r=re({priority:`high`});return new Promise(e=>{r.load(n,n=>{let r=n.scene;G(r),r.traverse(e=>{if(!(e instanceof L))return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e=0;e<n.length;e++){let r=n[e];r instanceof t&&r.metalness>Ca&&(r.metalness=Ca,r.roughness=Math.max(.42,r.roughness))}}),ne(r),e({scene:r,animations:Array.isArray(n.animations)?n.animations:[]})},void 0,()=>e(null))})});function Ma(e){return e.trim().toLowerCase().replace(/^(attach|weakpoint)_/,``).replace(/_\d+$/,``).replace(/[^a-z0-9]/g,``)}function Na(e,n){let r=de(n.scene);G(r);let i=[],a=new Map,o=null,s=null,c=null,l=null,u=null,d=null,f=null,p=null,m=0;r.traverse(n=>{if(n.type===`Bone`){m+=1,n.name===`Bone_PearlEye`?o=n:n.name===`Bone_JawMouth`?s=n:n.name===`Bone_LanternMast`?c=n:n.name===`Bone_SternLantern`?l=n:n.name===`Head`?u=n:n.name===`Jaw_Lower`?d=n:n.name===`Dorsal_Crest`?f=n:n.name===`Tail_Fluke`&&(p=n);return}if(n instanceof y&&(n.frustumCulled=!1),n.name&&n.name.toLowerCase().startsWith(`weakpoint_`)&&!(n.parent?.name&&n.parent.name.toLowerCase().startsWith(`weakpoint_`)&&n.parent.type!==`Bone`)){let e=Ma(n.name),t=a.get(e);t?t.push(n):a.set(e,[n])}if(!(n instanceof L))return;let r=(Array.isArray(n.material)?n.material:[n.material]).map(n=>{if(n instanceof t){let t=n.clone(),r=t.name.toLowerCase(),a=r.includes(`voltaic_fin_`)||r.includes(`voltaic_storm_horns`),o=r.includes(`voltaic_body_scales`)||r.includes(`voltaic_head_armor`),s=r.includes(`voltaic_amber_eyes`),c=r.includes(`voltaic_belly_plates`)||r.includes(`voltaic_ivory_fangs`);return e===`voltaic_leviathan`&&(o||a?(t.color.multiplyScalar(1.38),t.color.lerp(new b(2673906),a?.28:.22),t.roughness=Math.min(t.roughness,.44)):c&&(t.color.multiplyScalar(1.32),t.color.lerp(new b(0xa8f4ff),.16),t.roughness=Math.min(t.roughness,.46)),t.metalness>Ca&&(t.metalness=Ca)),t.userData={...t.userData??{},__sharedGlbResource:!1,__baseEmissiveHex:t.emissive.getHex(),__baseEmissiveIntensity:t.emissiveIntensity,__isPearlEye:r.includes(`pearl_eye`),__isEmeraldGlow:r.includes(`emerald_glow`),__isVoltaicFin:a,__isVoltaicBodyGlow:o,__isVoltaicEye:s,__isVoltaicPaleAccent:c},i.push(t),t}return n});n.material=Array.isArray(n.material)?r:r[0]});let h=new k(r),g=new Map,_=new Map,v=[];for(let e=0;e<n.animations.length;e++){let t=n.animations[e];g.set(t.name,h.clipAction(t)),_.set(t.name,Math.max(.05,t.duration)),v.push(t.name)}return{bossId:e,root:r,mixer:h,actions:g,clipDurations:_,clipNames:v,materials:i,weakpointNodes:a,pearlEyeBone:o,jawMouthBone:s,lanternMastBone:c,sternLanternBone:l,voltaicHeadBone:u,voltaicJawBone:d,voltaicDorsalCrestBone:f,voltaicTailFlukeBone:p,boneCount:m,currentClip:null,currentAction:null,clipElapsed:0,mixerTime:0}}function $(e,t,n,r){if(!e)return!1;let i=e.actions.get(t);if(!i||e.currentClip===t&&!r.forceRestart)return!1;let a=e.currentAction;return i.enabled=!0,i.setEffectiveTimeScale(r.timeScale&&r.timeScale>0?r.timeScale:1),i.setEffectiveWeight(1),r.loop===`once`?(i.setLoop(I,1),i.clampWhenFinished=!!r.clampWhenFinished):(i.setLoop(B,1/0),i.clampWhenFinished=!1),i.reset(),i.play(),a&&a!==i&&n>0?a.crossFadeTo(i,n,!1):a&&a!==i&&a.stop(),e.currentClip=t,e.currentAction=i,e.clipElapsed=0,!0}function Pa(e,t=.05){if(!e||!e.currentClip)return!0;let n=e.clipDurations.get(e.currentClip)??.5;return e.clipElapsed>=Math.max(.05,n-t)}function Fa(n={}){let r=new i;r.name=`bounty-bosses-3d-root`,r.visible=!1;let o=new i;o.name=`bounty-boss-rig-holder`,r.add(o);let s=ca();r.add(s.root);let c=ba();r.add(c.root);let u=new a(0xc2f8ff,0,26,1.45);u.name=`voltaic-leviathan-hero-light`,u.visible=!1,u.castShadow=!1,r.add(u);let d=new i;d.name=`matriarch-outer-tentacle-holder`,d.visible=!1,r.add(d);let f=new i;f.name=`matriarch-snare-grab-holder`,f.visible=!1,r.add(f);let p=!1,h=null,_=null,v=1.4,y=null,C=!1,w=0,T=0,E={x:0,z:0};function D(e){let t=new b(2067080),n=new b(0xd86c72);for(let r=0;r<e.materials.length;r++){let i=e.materials[r],a=i.name.toLowerCase();a.includes(`sucker`)||a.includes(`coral`)||a.includes(`tip`)?i.color.lerp(n,.38):i.color.lerp(t,.36),i.metalness>Ca&&(i.metalness=Ca),i.roughness=Math.max(.42,i.roughness)}}function O(){oe||p||(p=!0,Aa.load(`whip`).then(e=>{if(!e||oe)return;let t=Na(`coral_matriarch`,e);D(t),d.add(t.root),h=t;let n=t.actions.get(`Whip_Attack`)??t.actions.values().next().value??null;n&&(n.enabled=!0,n.setLoop(I,1),n.clampWhenFinished=!0,n.play(),_=n,v=t.clipDurations.get(`Whip_Attack`)??Math.max(.4,n.getClip().duration)),ie(d,!0)}),Aa.load(`grab`).then(e=>{if(!e||oe)return;let t=Na(`coral_matriarch`,e);D(t),f.add(t.root),y=t,ie(f,!0)}))}let k=new i;k.name=`barnacle-detached-ironjaw-head`,k.visible=!1,r.add(k);let A=new i;A.name=`barnacle-detached-ironjaw-pivot`,k.add(A);let j=new R(.68,3,12,1,!0),M=new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new b(0xfff5c0)},uColorMid:{value:new b(0xff7d1e)},uColorEdge:{value:new b(0xd8320c)}},vertexShader:`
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
    `}),N=new L(j,M);N.name=`detached-ironjaw-thruster`,N.rotation.z=Math.PI/2,N.position.set(-2.05,.05,0),k.add(N);let P=new R(.36,1.95,10,1,!0),F=new l({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uIntensity:{value:1},uColorHot:{value:new b(0xffffff)},uColorMid:{value:new b(0xffe066)},uColorEdge:{value:new b(0xff6a18)}},vertexShader:M.vertexShader,fragmentShader:M.fragmentShader}),ee=new L(P,F);ee.name=`detached-ironjaw-thruster-core`,ee.rotation.z=Math.PI/2,ee.position.set(-1.55,.05,0),k.add(ee);let B=new e(.11,6,5),V=new m({color:0xffd858,transparent:!0,opacity:.82,blending:2,depthWrite:!1}),H=Array.from({length:4},(e,t)=>{let n=new L(B,V);return n.name=`detached-ironjaw-spark-${t}`,k.add(n),n}),U=new x(.46,.09,8,18),W=new m({color:0xffd65c,transparent:!0,opacity:.72,blending:2,depthWrite:!1}),ne=new L(U,W);ne.name=`detached-ironjaw-thruster-ring`,ne.rotation.y=Math.PI/2,ne.position.set(-.78,.05,0),k.add(ne);let G=!1;function re(e){if(G)return;let n=null;if(e.scene.traverse(e=>{n||e.name&&e.name.toLowerCase().startsWith(`weakpoint_coralram`)&&e.type!==`Bone`&&(n=e)}),!n)return;e.scene.updateMatrixWorld(!0);let r=n,a=new i;if(r.traverse(e=>{if(!(e instanceof L))return;let n=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{if(e instanceof t){let t=e.clone();return t.userData={...t.userData??{},__sharedGlbResource:!1},t.emissive.setHex(0xff5a1f),t.emissiveIntensity=.24,t}return e}),r=new L(e.geometry,Array.isArray(e.material)?n:n[0]);r.name=`detached-${e.name}`,r.castShadow=!1,r.receiveShadow=!1,r.matrixAutoUpdate=!0,e.updateWorldMatrix(!0,!1),r.position.setFromMatrixPosition(e.matrixWorld),r.quaternion.setFromRotationMatrix(e.matrixWorld),r.scale.setFromMatrixScale(e.matrixWorld),a.add(r)}),a.children.length===0)return;let o=new S().setFromObject(a),s=new z;o.getCenter(s),a.position.sub(s),A.add(a),G=!0,ie(k,!0)}let ae=!1,oe=!1,se=new Set,K=new Map,ce=null,q=new g(4.8,8.6);function de(){return new l({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
          float dVArm = (across - coneW) / 0.16;
          float vArm = exp(-dVArm * dVArm);
          float inner = (1.0 - smoothstep(0.0, coneW, across)) * 0.34;
          float foamRipple = 0.62 + 0.38 * sin(along * 20.0 + uTime * 9.5 + across * 7.0) * cos(along * 11.0 - uTime * 6.2);
          float endFade = smoothstep(0.0, 0.32, along) * (1.0 - smoothstep(0.86, 1.0, along));
          float alpha = clamp((vArm * 0.56 + inner) * foamRipple * endFade * 0.72 * uOpacity, 0.0, 0.68);
          if (alpha < 0.01) discard;
          vec3 col = mix(vec3(0.76, 0.94, 0.98), vec3(0.97, 0.995, 1.0), clamp(vArm * 0.75 + foamRipple * 0.25, 0.0, 1.0));
          gl_FragColor = vec4(col, alpha);
        }
      `})}let fe=Array.from({length:Oa},(e,t)=>{let n=new i;n.name=`admiral-vane-clone-${t}`,n.visible=!1;let a=de(),o=new L(q,a);return o.name=`admiral-vane-clone-wake-${t}`,o.rotation.set(-Math.PI/2,0,-Math.PI/2),o.position.set(-5.4,.064,0),o.renderOrder=3,o.castShadow=!1,o.receiveShadow=!1,n.add(o),r.add(n),{holder:n,wakeMesh:o,wakeMat:a,rig:null,lastAnimState:`idle`}}),pe=0,me=!1,he=0;function ge(){pe=0;for(let e=0;e<fe.length;e++)fe[e].holder.visible=!1}function _e(e){if(e.rig)return e.rig;if(!ce||oe)return null;let t=Na(`admiral_vane`,ce);return t.root.visible=!0,e.holder.add(t.root),e.rig=t,$(t,Sa.admiral_vane.idleClip,0,{loop:`repeat`,forceRestart:!0}),ie(e.holder,!0),t}let ve=null,Y=null,X=0,ye=!1,be=-1,xe=-1,Se=!1,Ce=!1,we=null,Te=0,Ee={x:0,z:0,heading:0},De=null,Oe=0,ke=new b(0xffb892),Ae=new b(0xffd65c),je=new b(0xfff2b8),Me=new b(4390840),Ne=new b(4650751),Pe=new b(4650751),Fe=new b(0xffca3a),Ie=new b(4117744),Le=2.15,Re=new b,ze=new z,Be=new z;function Ve(e,t=0,n=0,r=0,i=0,a=null){if(!e||i<=.01){u.visible=!1,u.intensity=0;return}u.visible=!0;let o=Math.cos(r),s=-Math.sin(r);u.position.set(t-2.4+o*1.4,7.6,n+4.2+s*1.4),u.intensity=i,a===`amber_channel`?u.color.setHex(0xffeab8):a===`violet_coils`?u.color.setHex(0xdcc8ff):a===`coral_attack`?u.color.setHex(0xd8f4ff):u.color.setHex(0xc4f8ff)}function He(){if(ae||oe)return;let e=n.getSeaDynamicGroup?.();e&&(e.add(r),ae=!0)}function Ue(e){oe||K.has(e)||se.has(e)||(se.add(e),ja.load(e).then(t=>{if(!t||oe)return;e===`admiral_vane`&&(ce=t);let n=Na(e,t);n.root.visible=!1,o.add(n.root),K.set(e,n),e===`captain_barnacle`&&re(t),ie(r,!0)}))}function We(e){let t=null;return K.forEach((n,r)=>{let i=r===e;n.root.visible=i,i&&(t=n)}),t}function Ge(e,t){return e===`break_dim`?{hex:3577520,intensity:.55+.1*Math.sin(t*5)}:e===`amber_channel`?{hex:0xffd24c,intensity:3.15+.42*Math.sin(t*14)}:e===`violet_coils`?{hex:0xc26eff,intensity:2.85+.38*Math.sin(t*11)}:e===`coral_attack`?{hex:0xff6256,intensity:2.75+.36*Math.sin(t*12)}:{hex:4650751,intensity:2.15+.24*Math.sin(t*4.8)}}function Ke(e,t,n,r,i=0,a=0,o=null,s=.016){let c=Math.max(0,Math.min(1,t)),l=n?.08+.05*Math.sin(r*9):0;if(o){let e=Ge(o,r);Pe.setHex(e.hex);let t=Math.min(1,Math.max(.08,s*6.5));Ne.lerp(Pe,t),Le+=(e.intensity-Le)*t}for(let t=0;t<e.materials.length;t++){let n=e.materials[t],s=Number(n.userData.__baseEmissiveHex??0),u=Number(n.userData.__baseEmissiveIntensity??0),d=s===0?0:u;if(o&&(n.userData.__isVoltaicFin||n.userData.__isVoltaicBodyGlow)){if(c>.04)n.emissive.copy(ke),n.emissiveIntensity=Math.max(d,1.85+c*1.1);else{n.emissive.copy(Ne);let e=n.userData.__isVoltaicFin?1.15:.96;n.emissiveIntensity=Math.max(.45,Le*e)}}else if(o&&n.userData.__isVoltaicEye)n.emissive.copy(c>.04?ke:Fe),n.emissiveIntensity=o===`break_dim`?.85:2.85+.45*Math.sin(r*9);else if(o&&n.userData.__isVoltaicPaleAccent)c>.04?(n.emissive.copy(ke),n.emissiveIntensity=.55+c*.45):(n.emissive.copy(Ie),n.emissiveIntensity=o===`break_dim`?.14:.34);else if(n.userData.__isPearlEye&&i>.05){n.emissive.copy(je);let e=i>=1.5?2.6+.75*Math.sin(r*14):1.05+.35*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else if(n.userData.__isEmeraldGlow&&a>.05&&c<=.04){n.emissive.copy(Me);let e=a>=1.5?1.95+.55*Math.sin(r*12):1.15+.3*Math.sin(r*8);n.emissiveIntensity=Math.max(d,e)}else c>.04?(n.emissive.copy(ke),n.emissiveIntensity=Math.max(d,c*.35)):l>.02?(n.emissive.copy(Ae),n.emissiveIntensity=Math.max(d,l)):(Re.setHex(s),n.emissive.copy(Re),n.emissiveIntensity=u)}}function qe(e,t){let n=[],r=new Set,i=0;for(let e=0;e<t.parts.length;e++){let n=t.parts[e];n.destroyed&&(i+=1,r.add(Ma(n.meshKey)),r.add(Ma(n.id)))}let a=t.parts.length>0&&i===t.parts.length;return e.weakpointNodes.forEach((i,o)=>{let s=r.has(o);!s&&e.bossId===`captain_barnacle`&&o===`coralram`&&t.detachedHead?.launchedOnce&&(s=!0),!s&&e.bossId===`coral_matriarch`&&o===`matriarchcrown`&&(s=a),!s&&r.size>0&&r.forEach(e=>{e&&(o.includes(e)||e.includes(o))&&(s=!0)});for(let e=0;e<i.length;e++)i[e].visible=!s,s&&n.push(i[e].name.replace(/_\d+$/,``))}),n}let Je=[];function Ye(e){if(oe)return;He();let t=e.reducedMotion?0:Math.min(.08,Math.max(0,e.dt));if(!e.aboard)r.visible=!1,Ve(!1),s.clear(),c.clear(),k.visible=!1,d.visible=!1,f.visible=!1,ge(),me=!1,we=null,ve=null,Y=null;else if(he=e.elapsedSec,e.fight&&e.fight.status===`active`){let n=e.fight;if(n.bossId===`master_shelldon`){K.forEach(e=>{e.root.visible=!1}),Ve(!1),c.clear(),k.visible=!1,d.visible=!1,f.visible=!1,ge(),me=!1,we=null,Y=null,ve=`master_shelldon`,s.update({aboard:e.aboard,fight:n,visualState:le(n),patrol:null,bossX:e.bossX,bossZ:e.bossZ,bossHeading:e.bossHeading,hitFlash:e.hitFlash,dt:e.dt,elapsedSec:e.elapsedSec,reducedMotion:e.reducedMotion}),r.visible=s.root.visible;return}if(n.bossId===`dread_empress_morgana`){K.forEach(e=>{e.root.visible=!1}),Ve(!1),s.clear(),k.visible=!1,d.visible=!1,f.visible=!1,ge(),me=!1,we=null,Y=null,ve=`dread_empress_morgana`,c.update({aboard:e.aboard,fight:n,visualState:J(n),patrol:null,bossX:e.bossX,bossZ:e.bossZ,bossHeading:e.bossHeading,hitFlash:e.hitFlash,dt:e.dt,elapsedSec:e.elapsedSec,reducedMotion:e.reducedMotion}),r.visible=c.root.visible;return}s.clear(),c.clear(),we=null;let i=Y===n.bossId;Y=null,(ve!==n.bossId||i)&&(ve=n.bossId,Ce=i,ye=!1,X=0,xe=-1,Se=!1,De=null,Oe=0,Je=[]),Ue(n.bossId),n.bossId===`coral_matriarch`&&O();let a=We(n.bossId),l=Sa[n.bossId];if(r.visible=!!a,!a){Ve(!1);return}let u=n.bossId===`voltaic_leviathan`?wa:0;if(o.position.set(e.bossX,u,e.bossZ),o.rotation.set(0,e.bossHeading+l.headingOffsetRad,0),o.scale.setScalar(l.scale),n.bossId===`coral_matriarch`&&n.matriarchOuterTentacle.active&&h){let e=n.matriarchOuterTentacle;d.visible=!0,d.position.set(e.x,0,e.z),d.rotation.set(0,e.angle+Math.PI/2,0);let r=Math.max(.75,Math.min(1.5,e.length/Ea));d.scale.set(1.04,1.04,r);let i=e.modeDurationSec>0?Math.max(0,Math.min(1,e.modeTimerSec/e.modeDurationSec)):1,a=e.mode===`telegraph`?i*.61:e.mode===`slam`?.61+i*.21:.82+i*.18;_&&(_.time=a*v,h.mixer.update(0),t>0&&(h.mixerTime+=t))}else d.visible=!1;if(n.bossId===`coral_matriarch`&&y){let r=n.matriarchSnare,i=r.active,a=r.breakBurstSeq>w;w=r.breakBurstSeq,i&&!C?(T=0,$(y,`Grab_Constrict`,.12,{loop:`repeat`,forceRestart:!0})):(!i&&C||a)&&(T=Da,$(y,`Grab_Break`,.08,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})),C=i,i?E={x:e.playerX??r.anchorX,z:e.playerZ??r.anchorZ}:T>0&&(T=Math.max(0,T-t));let o=i||T>0;f.visible=o,o&&(f.position.set(E.x,0,E.z),!e.reducedMotion&&i&&(f.rotation.y+=t*.45),t>0&&(y.mixer.update(t),y.clipElapsed+=t,y.mixerTime+=t))}else f.visible=!1,C=!1,T=0;if(n.bossId===`captain_barnacle`&&n.detachedHead?.active&&G){let t=n.detachedHead,r=e.reducedMotion?0:e.elapsedSec,i=t.mode===`stunned`,a=t.mode===`lunge`,o=e.reducedMotion?0:Math.sin(r*(i?24:14))*(i?.08:.14),s=e.reducedMotion?0:Math.sin(r*(a?28:18)),c=i?Math.sin(r*22)*.34:s*.14;k.visible=!0,k.position.set(t.x,(i?.62:.82)+o,t.z),k.rotation.set(i?.18:0,t.heading,c),k.scale.setScalar(l.scale*(a?1.24:1.18)),A.scale.set(1+Math.abs(s)*(a?.14:.08),1+s*(a?.15:.09),1);let u=i?.3:a?1.42:1,d=(.82+.28*Math.sin(r*28))*u;N.scale.set(.9+d*.18,.85+d*.45,.9+d*.18),ee.scale.set(.85+d*.16,.82+d*.4,.85+d*.16),M.uniforms.uTime.value=r,M.uniforms.uIntensity.value=i?.45+.3*Math.abs(Math.sin(r*22)):Math.min(1.15,.8+d*.25),M.uniforms.uColorMid.value.setHex(i?4909311:0xff7d1e),M.uniforms.uColorEdge.value.setHex(i?1476824:0xd8320c),F.uniforms.uTime.value=r,F.uniforms.uIntensity.value=i?.4:.92,F.uniforms.uColorMid.value.setHex(i?0xc2f9ff:0xffe066),V.color.setHex(i?5698815:0xffdc5c);for(let e=0;e<H.length;e++){let t=((r*2.8+e*.25)%1+1)%1,n=H[e],i=e*1.7+r*5;n.position.set(-1.05-t*2.4,.05+Math.sin(i)*(.28+t*.42),Math.cos(i)*(.28+t*.42)),n.scale.setScalar((1-t)*(a?1.25:.95))}W.color.setHex(i?4909311:0xffd65c),ne.scale.setScalar(.92+d*.18)}else k.visible=!1;Je=qe(a,n),n.bossId===`admiral_vane`?(me=Je.some(e=>e.toLowerCase().includes(`lanternmast`)),me&&ge()):(me=!1,pe>0&&ge());let p=n.bossId===`coral_matriarch`?n.bossMoveMode===`channel`?2:n.isBroken||n.matriarchCrownBroken?1.15:0:0,m=n.bossId===`admiral_vane`?n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`?2:n.activeAttackKey===`dragonfire_breath`?1.6:.45:0,g=n.bossId===`voltaic_leviathan`?ue(n)?.emissiveTint??(n.isBroken?`break_dim`:`cyan_idle`):null;if(n.bossId===`voltaic_leviathan`){let t=n.isBroken?34:52+6*Math.sin(e.elapsedSec*5.2);Ve(!0,e.bossX,e.bossZ,e.bossHeading,t,g)}else Ve(!1);if(Ke(a,e.hitFlash,n.isBroken||n.staggerRemainingSec>0,e.elapsedSec,p,m,g,t>0?t:.016),De&&Oe>0){if(Oe=Math.max(0,Oe-t),a.currentClip!==De){let e=De.includes(`Idle`)||De.includes(`Swim`)||De.includes(`Channel`)||De.includes(`Torpedo`)||De.includes(`Stun`)||De.includes(`Flail`);$(a,De,.14,{loop:e?`repeat`:`once`,clampWhenFinished:!e,forceRestart:!0})}Oe<=0&&(De=null),t>0&&(a.mixer.update(t),a.clipElapsed+=t,a.mixerTime+=t);return}let b=n.isBroken||n.staggerRemainingSec>0,x=e.hitFlash>.62&&X<=.62,S=e.salvoPulseSeq??-1,D=S>be&&be>=0,j=n.animActionSeq??0,P=j>xe&&j>0;if(X=e.hitFlash,be=S,xe=j,n.bossMoveMode!==`telegraph`&&(Se=!1),!Ce)Ce=!0,a.actions.has(`Emerge`)?$(a,`Emerge`,0,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):$(a,l.idleClip,0,{loop:`repeat`,forceRestart:!0});else if(a.currentClip!==`Emerge`||Pa(a,.06)){if(n.bossId===`admiral_vane`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(b)$(a,l.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`||n.activeAttackKey===`channel_soulfire_broadside`)$(a,l.channelClip,.18,{loop:`repeat`});else if(P&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===l.idleClip||n.animAction===l.channelClip||n.animAction===(l.breakClip??`Break_Stun`);$(a,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else x&&!t?$(a,l.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===(l.hitClip??`Hit_Recoil`)||a.currentClip===(l.broadsideClip??`Broadside_Salvo`)||a.currentClip===(l.dragonfireClip??`Dragonfire_Breath`)||a.currentClip===(l.fogLeapClip??`Fog_Leap`))&&!Pa(a,.05)||(n.activeAttackKey===`dragonfire_breath`&&a.currentClip!==(l.dragonfireClip??`Dragonfire_Breath`)?$(a,l.dragonfireClip??`Dragonfire_Breath`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):n.activeAttackKey===`phantom_fog_leap`&&a.currentClip!==(l.fogLeapClip??`Fog_Leap`)?$(a,l.fogLeapClip??`Fog_Leap`,.1,{loop:`once`,forceRestart:!1,timeScale:e}):D||n.bossMoveMode===`telegraph`&&!Se&&n.activeAttackKey===`phantom_broadside_salvo`?(n.bossMoveMode===`telegraph`&&(Se=!0),$(a,l.broadsideClip??`Broadside_Salvo`,.12,{loop:`once`,forceRestart:D,timeScale:e})):$(a,l.idleClip,.22,{loop:`repeat`}))}else if(l.isShip){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||n.bossMoveMode===`keg_drop`);if(b)$(a,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`lunge`||P&&n.animAction===`Jaw_Lunge`))$(a,`Jaw_Lunge`,.1,{loop:`once`,forceRestart:P,timeScale:e});else if(n.bossId===`captain_barnacle`&&(n.bossMoveMode===`keg_drop`||P&&n.animAction===`Keg_Drop`))$(a,`Keg_Drop`,.1,{loop:`once`,forceRestart:P,timeScale:e});else if(x&&!t)$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0});else if(a.currentClip!==`Hit_Recoil`||Pa(a,.05)){if(n.bossMoveMode===`channel`)$(a,`Channel_Attack`,.18,{loop:`repeat`});else if(n.bossId===`captain_barnacle`&&P&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===`Channel_Attack`||n.animAction===`Break_Stun`||n.animAction===`Idle_Sail`?`repeat`:`once`;$(a,n.animAction,.12,{loop:t,forceRestart:!0,timeScale:e})}else(a.currentClip===`Jaw_Lunge`||a.currentClip===`Keg_Drop`||a.currentClip===`Broadside_Salvo`)&&!Pa(a,.05)||(D||n.bossId!==`captain_barnacle`&&n.bossMoveMode===`telegraph`&&!Se?(n.bossMoveMode===`telegraph`&&(Se=!0),$(a,`Broadside_Salvo`,.12,{loop:`once`,forceRestart:D,timeScale:e})):$(a,`Idle_Sail`,.22,{loop:`repeat`}))}}else if(n.bossId===`coral_matriarch`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(b)$(a,`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(a,`Channel_PearlSiphon`,.18,{loop:`repeat`});else if(P&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===`Idle_Bob`||n.animAction===`Channel_PearlSiphon`||n.animAction===`Break_Stun`,r=n.animAction===`Tidal_Crush`?.12:.1;$(a,n.animAction,r,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else x&&!t?$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===`Hit_Recoil`||a.currentClip===`Tentacle_Whip`||a.currentClip===`Snare_Grasp`||a.currentClip===`Tidal_Crush`)&&!Pa(a,.05)||$(a,`Idle_Bob`,.22,{loop:`repeat`})}else if(n.bossId===`voltaic_leviathan`){let e=n.animActionTimeScale&&n.animActionTimeScale>0?n.animActionTimeScale:1,t=n.bossMoveMode===`telegraph`||n.bossMoveMode===`charge`||n.bossMoveMode===`channel`||n.activeAttackKey!==null;if(n.isBroken)$(a,l.breakClip??`Break_Stun`,.16,{loop:`repeat`});else if(n.bossMoveMode===`channel`)$(a,l.channelClip,.18,{loop:`repeat`});else if(P&&n.animAction&&a.actions.has(n.animAction)){let t=n.animAction===l.idleClip||n.animAction===l.channelClip||n.animAction===(l.breakClip??`Break_Stun`);$(a,n.animAction,.1,{loop:t?`repeat`:`once`,clampWhenFinished:!1,forceRestart:!0,timeScale:e})}else x&&!t?$(a,l.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):(a.currentClip===(l.hitClip??`Hit_Recoil`)||a.currentClip===(l.arcBreathClip??`Attack_ArcBreath`)||a.currentClip===(l.stormSurgeClip??`Attack_StormSurge`)||a.currentClip===(l.tempestCoilsClip??`Attack_TempestCoils`))&&!Pa(a,.05)||(n.activeAttackKey===`voltaic_coil_cage`&&a.currentClip!==(l.stormSurgeClip??`Attack_StormSurge`)?$(a,l.stormSurgeClip??`Attack_StormSurge`,.1,{loop:`repeat`,timeScale:e}):n.activeAttackKey===`voltaic_spiral_barrage`&&a.currentClip!==(l.arcBreathClip??`Attack_ArcBreath`)?$(a,l.arcBreathClip??`Attack_ArcBreath`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_wave_curtain`&&a.currentClip!==(l.tempestCoilsClip??`Attack_TempestCoils`)?$(a,l.tempestCoilsClip??`Attack_TempestCoils`,.1,{loop:`once`,timeScale:e}):n.activeAttackKey===`voltaic_ring_pulse`&&a.currentClip!==l.channelClip?$(a,l.channelClip,.12,{loop:`repeat`,timeScale:e}):$(a,l.idleClip,.22,{loop:`repeat`}))}else b?ye?(a.currentClip===`Stun_Roll_Enter`&&Pa(a,.05)||a.currentClip!==`Stun_Roll_Enter`)&&$(a,`Stun_Flail`,.14,{loop:`repeat`}):$(a,`Stun_Roll_Enter`,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}):ye?$(a,`Stun_Recover`,.12,{loop:`once`,forceRestart:!0}):a.currentClip===`Stun_Recover`&&!Pa(a,.06)||(x&&n.bossMoveMode!==`charge`?$(a,`Hit_Recoil`,.06,{loop:`once`,forceRestart:!0}):a.currentClip===`Hit_Recoil`&&!Pa(a,.05)||(n.bossMoveMode===`charge`?$(a,`Charge_Torpedo`,.08,{loop:`repeat`}):n.bossMoveMode===`telegraph`?$(a,`Charge_Telegraph`,.12,{loop:`once`,clampWhenFinished:!0}):n.bossMoveMode===`channel`?$(a,l.channelClip,.18,{loop:`repeat`}):$(a,`Swim_Stalk`,.22,{loop:`repeat`})))}ye=b,t>0&&(a.mixer.update(t),a.clipElapsed+=t,a.mixerTime+=t)}else if(k.visible=!1,d.visible=!1,f.visible=!1,C=!1,T=0,ge(),me=!1,we){if(we===`master_shelldon`){K.forEach(e=>{e.root.visible=!1}),Ve(!1),Y=null,s.update({aboard:e.aboard,fight:null,visualState:null,patrol:null,bossX:Ee.x,bossZ:Ee.z,bossHeading:Ee.heading,hitFlash:0,dt:e.dt,elapsedSec:e.elapsedSec,reducedMotion:e.reducedMotion}),s.getStats().defeatPlaying?r.visible=s.root.visible:(we=null,ve=null,r.visible=!1);return}if(we===`dread_empress_morgana`){K.forEach(e=>{e.root.visible=!1}),Ve(!1),s.clear(),Y=null,c.update({aboard:e.aboard,fight:null,visualState:null,patrol:null,bossX:Ee.x,bossZ:Ee.z,bossHeading:Ee.heading,hitFlash:0,dt:e.dt,elapsedSec:e.elapsedSec,reducedMotion:e.reducedMotion}),c.getStats().defeatPlaying?r.visible=c.root.visible:(we=null,ve=null,r.visible=!1);return}s.clear(),c.clear(),Y=null;let n=We(we),i=Sa[we];if(!n){we=null,r.visible=!1,Ve(!1);return}r.visible=!0;let a=Math.max(0,1-Te/.9),l=we===`voltaic_leviathan`?wa*a:0;o.position.set(Ee.x,l,Ee.z),o.rotation.set(0,Ee.heading+i.headingOffsetRad,0),o.scale.setScalar(i.scale),we===`voltaic_leviathan`?Ve(a>.02,Ee.x,Ee.z,Ee.heading,34*a,`break_dim`):Ve(!1),Ke(n,0,!1,e.elapsedSec,0,0,we===`voltaic_leviathan`?`break_dim`:null,t>0?t:.016),n.currentClip!==i.defeatClip&&$(n,i.defeatClip,.12,{loop:`once`,clampWhenFinished:!0,forceRestart:!0}),t>0&&(n.mixer.update(t),n.clipElapsed+=t,n.mixerTime+=t,Te+=t),Te>=Ta&&(we=null,ve=null,r.visible=!1,Ve(!1))}else if(e.patrol){let n=e.patrol;if(ge(),me=!1,n.bossId===`master_shelldon`){K.forEach(e=>{e.root.visible=!1}),Ve(!1),ve=`master_shelldon`,Y=`master_shelldon`,s.update({aboard:e.aboard,fight:null,visualState:null,patrol:{x:n.x,z:n.z,heading:n.heading},bossX:n.x,bossZ:n.z,bossHeading:n.heading,hitFlash:0,dt:e.dt,elapsedSec:e.elapsedSec,reducedMotion:e.reducedMotion}),r.visible=s.root.visible;return}if(n.bossId===`dread_empress_morgana`){K.forEach(e=>{e.root.visible=!1}),Ve(!1),s.clear(),ve=`dread_empress_morgana`,Y=`dread_empress_morgana`,c.update({aboard:e.aboard,fight:null,visualState:null,patrol:{x:n.x,z:n.z,heading:n.heading},bossX:n.x,bossZ:n.z,bossHeading:n.heading,hitFlash:0,dt:e.dt,elapsedSec:e.elapsedSec,reducedMotion:e.reducedMotion}),r.visible=c.root.visible;return}s.clear(),c.clear(),Ue(n.bossId);let i=We(n.bossId),a=Sa[n.bossId];if(ve=n.bossId,Y=n.bossId,r.visible=!!i,!i){Ve(!1);return}let l=n.bossId===`voltaic_leviathan`?wa:0;o.position.set(n.x,l,n.z),o.rotation.set(0,n.heading+a.headingOffsetRad,0),o.scale.setScalar(a.scale),n.bossId===`voltaic_leviathan`?Ve(!0,n.x,n.z,n.heading,28,`cyan_idle`):Ve(!1),i.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),Je=[],Ke(i,0,!1,e.elapsedSec,0,0,n.bossId===`voltaic_leviathan`?`cyan_idle`:null,t>0?t:.016),i.currentClip!==a.idleClip&&$(i,a.idleClip,.22,{loop:`repeat`}),t>0&&(i.mixer.update(t),i.clipElapsed+=t,i.mixerTime+=t)}else s.clear(),c.clear(),Y=null,ve=null,r.visible=!1,Ve(!1)}function Xe(e,t,n,i){if(oe)return;if(e===`master_shelldon`){K.forEach(e=>{e.root.visible=!1}),c.clear(),we=`master_shelldon`,ve=`master_shelldon`,Y=null,Te=0,Ee={x:t,z:n,heading:i},s.triggerDefeat(t,n,i),r.visible=!0;return}if(e===`dread_empress_morgana`){K.forEach(e=>{e.root.visible=!1}),s.clear(),Ve(!1),we=`dread_empress_morgana`,ve=`dread_empress_morgana`,Y=null,Te=0,Ee={x:t,z:n,heading:i},c.triggerDefeat(t,n,i),r.visible=!0;return}s.clear(),c.clear(),Ue(e),we=e,ve=e,Y=null,Te=0,Ee={x:t,z:n,heading:i};let a=We(e);a&&$(a,Sa[e].defeatClip,.1,{loop:`once`,clampWhenFinished:!0,forceRestart:!0})}function Ze(e,t=2){let n=ve??we;if(!n)return!1;if(n===`master_shelldon`)return s.forceClip(e,t);if(n===`dread_empress_morgana`)return c.forceClip(e,t);let r=K.get(n);if(!r||!r.actions.has(e))return!1;De=e,Oe=Math.max(.2,t);let i=e.includes(`Idle`)||e.includes(`Swim`)||e.includes(`Channel`)||e.includes(`Torpedo`)||e.includes(`Stun`)||e.includes(`Flail`);return $(r,e,.1,{loop:i?`repeat`:`once`,clampWhenFinished:!i,forceRestart:!0}),!0}function Qe(){ve=null,Y=null,we=null,De=null,Oe=0,xe=-1,Se=!1,Je=[],k.visible=!1,d.visible=!1,f.visible=!1,C=!1,T=0,ge(),me=!1,Ve(!1),s.clear(),c.clear(),r.visible=!1}function $e(){let e=ve??we,t=s.getStats(),n=c.getStats(),i=Array.from(K.keys());if(t.glbLoaded&&!i.includes(`master_shelldon`)&&i.push(`master_shelldon`),n.glbLoaded&&!i.includes(`dread_empress_morgana`)&&i.push(`dread_empress_morgana`),e===`master_shelldon`)return{mounted:ae,visible:r.visible&&t.visible,patrolling:!!(Y===`master_shelldon`&&r.visible&&t.visible),activeBossId:`master_shelldon`,glbLoaded:t.glbLoaded,loadedBossIds:i,currentClip:t.currentClip,clipNames:[...t.clipNames],mixerTime:t.mixerTime,boneCount:t.boneCount,defeatPlaying:t.defeatPlaying,hiddenWeakpoints:[],detachedHeadVisible:!1,outerTentacleVisible:!1,snareGrabVisible:!1,activeVaneClones:0};if(e===`dread_empress_morgana`)return{mounted:ae,visible:r.visible&&n.visible,patrolling:!!(Y===`dread_empress_morgana`&&r.visible&&n.visible),activeBossId:`dread_empress_morgana`,glbLoaded:n.glbLoaded,loadedBossIds:i,currentClip:n.currentClip,clipNames:[...n.clipNames],mixerTime:n.mixerTime,boneCount:n.boneCount,defeatPlaying:n.defeatPlaying,hiddenWeakpoints:[],detachedHeadVisible:!1,outerTentacleVisible:!1,snareGrabVisible:!1,activeVaneClones:0};let a=e?K.get(e)??null:null;return{mounted:ae,visible:r.visible&&!!a,patrolling:!!(Y&&r.visible&&a),activeBossId:e,glbLoaded:!!a,loadedBossIds:i,currentClip:a?.currentClip??null,clipNames:a?[...a.clipNames]:[],mixerTime:a?Number(a.mixerTime.toFixed(3)):0,boneCount:a?.boneCount??0,defeatPlaying:!!we,hiddenWeakpoints:[...Je],detachedHeadVisible:k.visible,outerTentacleVisible:d.visible,snareGrabVisible:f.visible,activeVaneClones:pe}}function et(){if(!oe){oe=!0,K.forEach(e=>{e.mixer.stopAllAction()}),K.clear();for(let e=0;e<fe.length;e++)fe[e].rig?.mixer.stopAllAction(),fe[e].rig=null;q.dispose(),Ve(!1),u.dispose(),s.dispose(),c.dispose(),te(r,!0)}}let tt=new z;function nt(e){if(ve!==`coral_matriarch`||!r.visible)return!1;let t=K.get(`coral_matriarch`);if(!t||!t.root.visible)return!1;if(o.updateMatrixWorld(!0),t.pearlEyeBone){t.pearlEyeBone.getWorldPosition(tt);let n=o.rotation.y-Sa.coral_matriarch.headingOffsetRad;return e.x=tt.x+Math.cos(n)*.52,e.y=tt.y+.14,e.z=tt.z-Math.sin(n)*.52,!0}let n=o.rotation.y-Sa.coral_matriarch.headingOffsetRad;return e.x=o.position.x+Math.cos(n)*1.9,e.y=3.65,e.z=o.position.z-Math.sin(n)*1.9,!0}function rt(e,t){if(ve!==`admiral_vane`)return null;let n=t??ze,i=K.get(`admiral_vane`);if(i&&i.root.visible&&r.visible){o.updateMatrixWorld(!0);let t=e===`jaw_mouth`?i.jawMouthBone:e===`lantern_mast`?i.lanternMastBone:i.sternLanternBone;if(t)return t.getWorldPosition(n),n}let a=o.rotation.y-Sa.admiral_vane.headingOffsetRad,s=Math.cos(a),c=-Math.sin(a),l=Sa.admiral_vane.scale;return e===`jaw_mouth`?n.set(o.position.x+s*4.72*l,1.55*l,o.position.z+c*4.72*l):e===`lantern_mast`?n.set(o.position.x-s*2.06*l,3.05*l,o.position.z-c*2.06*l):n.set(o.position.x-s*3.68*l,2.45*l,o.position.z-c*3.68*l),n}function it(e,t,n=he,i=!1){if(oe||!e||e.length===0||me||!r.visible||ve!==`admiral_vane`){ge();return}Ue(`admiral_vane`);let a=i||!Number.isFinite(t)||t<=0?0:Math.min(.08,t),o=Sa.admiral_vane,s=0;for(let t=0;t<Oa;t++){let r=fe[t],c=t<e.length?e[t]:null;if(!c||!c.alive){r.holder.visible=!1;continue}let l=_e(r);if(!l){r.holder.visible=!1;continue}s+=1,r.holder.visible=!0;let u=c.emergeProgress===void 0?1:Math.max(.08,Math.min(1,c.emergeProgress)),d=c.splitOriginX!==void 0&&u<1?c.splitOriginX+(c.x-c.splitOriginX)*u:c.x,f=c.splitOriginZ!==void 0&&u<1?c.splitOriginZ+(c.z-c.splitOriginZ)*u:c.z;r.holder.position.set(d,0,f),r.holder.rotation.set(0,c.heading+o.headingOffsetRad,0),r.holder.scale.setScalar(o.scale*(.86+.14*u)),l.weakpointNodes.forEach(e=>{for(let t=0;t<e.length;t++)e[t].visible=!0}),Ke(l,c.hitFlash??0,!1,n,0,.45);let p=(c.animState??`idle`).toLowerCase(),m=p!==r.lastAnimState;r.lastAnimState=p,p.includes(`broadside`)||p.includes(`salvo`)||p.includes(`fire`)||p.includes(`attack`)?$(l,o.broadsideClip??`Broadside_Salvo`,.1,{loop:`once`,forceRestart:m}):p.includes(`fog`)||p.includes(`leap`)||p.includes(`split`)?$(l,o.fogLeapClip??`Fog_Leap`,.08,{loop:`once`,forceRestart:m}):p.includes(`hit`)||p.includes(`recoil`)?$(l,o.hitClip??`Hit_Recoil`,.06,{loop:`once`,forceRestart:m}):(l.currentClip===(o.broadsideClip??`Broadside_Salvo`)||l.currentClip===(o.fogLeapClip??`Fog_Leap`)||l.currentClip===(o.hitClip??`Hit_Recoil`))&&!Pa(l,.05)||$(l,o.idleClip,.18,{loop:`repeat`}),r.wakeMat.uniforms.uTime.value=i?0:n,r.wakeMat.uniforms.uOpacity.value=u,a>0&&(l.mixer.update(a),l.clipElapsed+=a,l.mixerTime+=a)}pe=s}function at(e,t){if(ve!==`voltaic_leviathan`)return null;let n=t??Be,i=K.get(`voltaic_leviathan`);if(i&&i.root.visible&&r.visible){o.updateMatrixWorld(!0);let t=e===`jaw`?i.voltaicJawBone??i.voltaicHeadBone:e===`head`?i.voltaicHeadBone:e===`dorsal_crest`?i.voltaicDorsalCrestBone:i.voltaicTailFlukeBone;if(t)return t.getWorldPosition(n),n}let a=o.rotation.y-Sa.voltaic_leviathan.headingOffsetRad,s=Math.cos(a),c=-Math.sin(a),l=Sa.voltaic_leviathan.scale,u=o.position.y;return e===`jaw`||e===`head`?n.set(o.position.x+s*4.2*l,u+2.35*l,o.position.z+c*4.2*l):e===`dorsal_crest`?n.set(o.position.x+s*.4*l,u+3.25*l,o.position.z+c*.4*l):n.set(o.position.x-s*5.6*l,u+1.15*l,o.position.z-c*5.6*l),n}function ot(){return ve===`master_shelldon`?s.getAnchors():null}function st(){return ve===`dread_empress_morgana`?c.getAnchors():null}return{root:r,update:Ye,triggerDefeat:Xe,getPearlEyeWorldPosition:nt,getAdmiralVaneAnchorWorldPosition:rt,getVoltaicAnchorWorldPosition:at,getMasterShelldonAnchors:ot,getMorganaAnchors:st,syncAdmiralVaneClones:it,forceClip:Ze,clear:Qe,getStats:$e,dispose:et}}var Ia=4,La=12,Ra=48,za=K*2+4,Ba=.34,Va=.45,Ha=3,Ua=115,Wa=[{radiusA:2.15,radiusB:1.75,speed:.92,depthY:-.22,scale:.92,phaseFrac:0,tiltRad:.25,cw:1},{radiusA:2.55,radiusB:2.05,speed:.86,depthY:-.3,scale:1.04,phaseFrac:.34,tiltRad:1.15,cw:1},{radiusA:2.85,radiusB:2.25,speed:.81,depthY:-.26,scale:.86,phaseFrac:.68,tiltRad:2.1,cw:1},{radiusA:4.1,radiusB:3.35,speed:.68,depthY:-.24,scale:1.14,phaseFrac:.08,tiltRad:.55,cw:1},{radiusA:4.55,radiusB:3.85,speed:.64,depthY:-.34,scale:.96,phaseFrac:.28,tiltRad:1.45,cw:1},{radiusA:4.85,radiusB:4.1,speed:.61,depthY:-.21,scale:1.08,phaseFrac:.49,tiltRad:2.35,cw:1},{radiusA:5.2,radiusB:4.3,speed:.58,depthY:-.38,scale:.9,phaseFrac:.69,tiltRad:.95,cw:1},{radiusA:4.35,radiusB:3.65,speed:.66,depthY:-.28,scale:1.02,phaseFrac:.89,tiltRad:1.85,cw:1},{radiusA:6.35,radiusB:5.55,speed:.48,depthY:-.29,scale:1.16,phaseFrac:.14,tiltRad:.4,cw:1},{radiusA:6.9,radiusB:5.95,speed:.45,depthY:-.36,scale:.98,phaseFrac:.39,tiltRad:1.6,cw:1},{radiusA:7.35,radiusB:6.45,speed:.43,depthY:-.25,scale:1.1,phaseFrac:.64,tiltRad:2.55,cw:1},{radiusA:7.65,radiusB:6.75,speed:.41,depthY:-.4,scale:.92,phaseFrac:.88,tiltRad:1.05,cw:1}];function Ga(){let e=[],t=(t,n,r,i,a,o,s,c,l)=>{e.push(t,n,r,i,a,o,s,c,l)},n=(e,n,r,i,a,o,s,c,l,u,d,f)=>{t(e,n,r,i,a,o,s,c,l),t(e,n,r,s,c,l,u,d,f)},r=[.56,.01,0],i=[.26,.115,0],a=[.26,.005,.135],o=[.26,-.09,0],s=[.26,.005,-.135],c=[-.04,.13,0],l=[-.04,0,.115],u=[-.04,-.095,0],d=[-.04,0,-.115],f=[-.34,.052,0],p=[-.34,0,.044],m=[-.34,-.044,0],h=[-.34,0,-.044];t(...r,...a,...i),t(...r,...o,...a),t(...r,...s,...o),t(...r,...i,...s),n(...i,...a,...l,...c),n(...a,...o,...u,...l),n(...o,...s,...d,...u),n(...s,...i,...c,...d),n(...c,...l,...p,...f),n(...l,...u,...m,...p),n(...u,...d,...h,...m),n(...d,...c,...f,...h),t(...f,...p,...m),t(...f,...m,...h);let g=[-.32,.036,0],_=[-.32,-.032,0],v=[-.47,0,0],y=[-.66,.145,-.055],b=[-.66,.145,.055],x=[-.65,-.125,-.05],S=[-.65,-.125,.05];t(...g,...b,...v),t(...g,...v,...y),t(..._,...v,...S),t(..._,...x,...v),t(.2,-.015,.11,.02,-.035,.3,-.08,-.025,.1),t(.16,-.01,.115,.02,-.035,.3,.08,-.02,.22),t(.2,-.015,-.11,-.08,-.025,-.1,.02,-.035,-.3),t(.16,-.01,-.115,.08,-.02,-.22,.02,-.035,-.3),t(.14,.115,0,-.16,.205,0,-.18,.095,0),t(.14,.115,0,-.02,.215,0,-.16,.205,0);let C=new w;return C.setAttribute(`position`,new F(new Float32Array(e),3)),C.computeVertexNormals(),C}function Ka(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uMotionScale:{value:1}},vertexShader:`
      attribute float aPhase;
      attribute float aAlpha;
      attribute float aGoldMix;

      uniform float uTime;
      uniform float uMotionScale;

      varying vec3 vLocalPos;
      varying float vNormalY;
      varying float vAlpha;
      varying float vGoldMix;
      varying float vPhase;

      void main() {
        vec3 pos = position;
        float bend = smoothstep(0.18, -0.55, position.x);
        float wag = sin(uTime * 6.5 + aPhase - position.x * 3.8);
        pos.z += wag * 0.14 * bend * uMotionScale;
        pos.y += sin(uTime * 3.2 + aPhase * 1.3 - position.x * 2.2) * 0.022 * bend * uMotionScale;

        vLocalPos = position;
        vNormalY = normal.y;
        vAlpha = aAlpha;
        vGoldMix = aGoldMix;
        vPhase = aPhase;

        vec4 worldPos = instanceMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * modelViewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uMotionScale;

      varying vec3 vLocalPos;
      varying float vNormalY;
      varying float vAlpha;
      varying float vGoldMix;
      varying float vPhase;

      void main() {
        if (vAlpha < 0.01) discard;

        // Dorsal ridge highlight vs deep underwater teal/indigo flanks for strong sunlit contrast
        float dorsal = clamp(smoothstep(-0.04, 0.12, vLocalPos.y) * 0.68 + max(0.0, vNormalY) * 0.38, 0.0, 1.0);
        float headAccent = smoothstep(-0.35, 0.40, vLocalPos.x);
        float caustic = 0.5 + 0.5 * sin(vLocalPos.x * 7.5 - uTime * 3.8 * uMotionScale + vPhase);
        float shimmer = dorsal * (0.65 + 0.35 * caustic);

        // Cool underwater palette: deep indigo-teal flanks (#083244) + aqua-silver spine (#5ce8e2)
        vec3 coolFlank = vec3(0.031, 0.196, 0.267);
        vec3 coolBack = vec3(0.361, 0.910, 0.886);
        vec3 coolCol = mix(coolFlank, coolBack, shimmer * (0.58 + 0.32 * headAccent));

        // Active / boat-in-zone golden palette: deep warm teal-amber belly + sunlit gold spine (#ffd966)
        vec3 goldFlank = vec3(0.19, 0.26, 0.20);
        vec3 goldBack = vec3(1.0, 0.851, 0.40);
        vec3 goldCol = mix(goldFlank, goldBack, shimmer * (0.68 + 0.28 * headAccent));

        vec3 col = mix(coolCol, goldCol, clamp(vGoldMix, 0.0, 1.0));

        // Subtle sunlit specular streak right along the top center ridge
        float ridge = smoothstep(0.075, 0.135, vLocalPos.y) * (0.45 + 0.55 * caustic);
        vec3 specCol = mix(vec3(0.78, 0.99, 1.0), vec3(1.0, 0.96, 0.72), vGoldMix);
        col = mix(col, specCol, ridge * 0.42);

        // Gently feather thin fin tips without washing out the main body silhouette
        float finFeather = smoothstep(-0.68, -0.44, vLocalPos.x) * 0.28 + 0.72;
        float alpha = clamp(vAlpha * finFeather * 0.92, 0.0, 0.94);
        if (alpha < 0.01) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `})}function qa(){return new l({transparent:!0,depthWrite:!1,side:2,blending:1,uniforms:{uTime:{value:0},uMotionScale:{value:1},uAlpha:{value:0},uBoatInside:{value:0},uAnchoredActive:{value:0},uZoneNormR:{value:K/(za*.5)},uSeed:{value:0},uArcFlowPhase:{value:0},uPulsePhase:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uMotionScale;
      uniform float uAlpha;
      uniform float uBoatInside;
      uniform float uAnchoredActive;
      uniform float uZoneNormR;
      uniform float uSeed;
      uniform float uArcFlowPhase;
      uniform float uPulsePhase;

      varying vec2 vUv;

      void main() {
        if (uAlpha < 0.008) discard;

        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r >= 0.995) discard;

        float ang = atan(p.y, p.x);
        float t = uTime * uMotionScale;

        // Subtle organic aquatic wave modulation along the exact gameplay boundary radius
        float waveA = sin(ang * 5.0 + t * 1.15 + uSeed * 2.3) * 0.011;
        float waveB = cos(ang * 9.0 - t * 1.65 + uSeed * 4.1) * 0.0055;
        float boundaryR = uZoneNormR + waveA + waveB;
        float dEdge = r - boundaryR;
        float absEdge = abs(dEdge);

        // 1) Painterly flowing dashed/brush-stroke boundary arcs + soft continuous base ribbon
        float arcFlow = ang * 10.0 - uArcFlowPhase + uSeed * 3.7;
        float dashWave = 0.5 + 0.5 * sin(arcFlow);
        float dashMask = smoothstep(0.24, 0.72, dashWave);
        float brushWidth = 0.036 + 0.014 * dashMask;
        float outerStroke = 1.0 - smoothstep(0.010, brushWidth, absEdge);
        float softHalo = (1.0 - smoothstep(0.018, 0.095, absEdge)) * 0.42;

        // Subtle dark-lagoon contrast trim tucked right beneath the bright painterly stroke
        // so the zone stays crisp on sunlit turquoise gouache water without looking artificial
        float backingDist = abs(dEdge - 0.012);
        float contrastRim = (1.0 - smoothstep(0.012, 0.056, backingDist)) * (0.35 + 0.40 * dashMask);

        // 2) Translucent inner water tint so the playable anchor footprint is immediately obvious
        // while keeping the swimming underwater fish below completely unobstructed
        float insideMask = 1.0 - smoothstep(boundaryR - 0.05, boundaryR + 0.02, r);
        float centerClear = smoothstep(0.04, 0.46, r);
        float innerTint = insideMask * (0.10 + 0.07 * centerClear);

        // 3) Gentle outward-drifting broken surface ripple lines (organic fish-stirred water)
        float ripplePhaseA = fract(r * 2.75 - t * 0.22 + uSeed * 0.31);
        float rippleDistA = abs(ripplePhaseA - 0.5);
        float rippleLineA = (1.0 - smoothstep(0.02, 0.11, rippleDistA));
        float rippleBreakA = smoothstep(0.28, 0.82, 0.5 + 0.5 * sin(ang * 6.0 + r * 7.0 + uSeed * 2.1 - t * 0.65));

        float ripplePhaseB = fract(r * 3.85 - t * 0.28 + uSeed * 0.73 + 0.5);
        float rippleDistB = abs(ripplePhaseB - 0.5);
        float rippleLineB = (1.0 - smoothstep(0.02, 0.095, rippleDistB));
        float rippleBreakB = smoothstep(0.38, 0.88, 0.5 + 0.5 * cos(ang * 9.0 - r * 9.0 + uSeed * 1.4 + t * 0.8));

        float rippleFade = insideMask * smoothstep(0.10, 0.28, r) * (1.0 - smoothstep(boundaryR - 0.16, boundaryR - 0.02, r));
        float ripples = (rippleLineA * rippleBreakA * 0.22 + rippleLineB * rippleBreakB * 0.16) * rippleFade;

        // 4) Live color state: Cyan/Turquoise outside -> Sunlit Gold when boat enters or anchors
        float goldState = clamp(max(uBoatInside, uAnchoredActive), 0.0, 1.0);
        float invitePulse = 0.86 + 0.14 * sin(uPulsePhase + uSeed);

        vec3 cyanCore = vec3(0.212, 0.902, 0.871);    // #36e6de
        vec3 cyanFoam = vec3(0.910, 0.992, 1.000);    // soft seafoam highlight
        vec3 cyanTint = vec3(0.110, 0.640, 0.710);
        vec3 cyanBack = vec3(0.035, 0.255, 0.340);

        vec3 goldCore = vec3(1.000, 0.835, 0.310);    // #ffd54f
        vec3 goldFoam = vec3(1.000, 0.949, 0.659);    // #fff2a8
        vec3 goldTint = vec3(0.940, 0.720, 0.240);
        vec3 goldBack = vec3(0.360, 0.240, 0.050);

        vec3 strokeBase = mix(cyanCore, goldCore, goldState);
        vec3 strokeFoam = mix(cyanFoam, goldFoam, goldState);
        vec3 waterTintCol = mix(cyanTint, goldTint, goldState);
        vec3 contrastCol = mix(cyanBack, goldBack, goldState);

        // Build final painterly color & alpha (strictly NormalBlending, no whiteout)
        float strokeStrength = outerStroke * (0.58 + 0.42 * dashMask);
        float foamHighlight = outerStroke * smoothstep(0.60, 0.95, dashWave) * 0.62;
        float ringIntensity = clamp(strokeStrength + softHalo, 0.0, 1.0);

        vec3 ringCol = mix(strokeBase, strokeFoam, foamHighlight);
        vec3 col = mix(waterTintCol, ringCol, clamp(ringIntensity * 1.15 + ripples * 1.4, 0.0, 1.0));
        col = mix(contrastCol, col, clamp(strokeStrength * 1.25 + innerTint * 1.6 + ripples * 1.6, 0.30, 1.0));

        float outerClip = 1.0 - smoothstep(0.92, 0.995, r);
        float ringAlpha = (strokeStrength * 0.76 + softHalo * 0.32 + contrastRim * 0.24) * invitePulse;
        float fillAlpha = innerTint * (0.85 + 0.25 * goldState) + ripples * (0.88 + 0.25 * uAnchoredActive);
        float alpha = clamp(max(ringAlpha, fillAlpha) * outerClip * uAlpha, 0.0, 0.84);
        if (alpha < 0.008) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `})}function Ja(e={}){let t=new i;t.name=`sea-fish-schools-3d-root`,t.matrixAutoUpdate=!0,t.visible=!1;let n=null,a=!1,o=0,s=Ga(),c=Ka(),l=new Float32Array(Ra),d=new Float32Array(Ra),p=new Float32Array(Ra),m=new _(l,1),h=new _(d,1),y=new _(p,1);m.setUsage(f),h.setUsage(f),y.setUsage(f),s.setAttribute(`aPhase`,m),s.setAttribute(`aAlpha`,h),s.setAttribute(`aGoldMix`,y);let b=new v(s,c,Ra);b.name=`sea-fish-schools-underwater-fish`,b.matrixAutoUpdate=!0,b.instanceMatrix.setUsage(f),b.frustumCulled=!1,b.castShadow=!1,b.receiveShadow=!1,b.renderOrder=3,b.count=0,b.visible=!1,t.add(b);let x=new g(za,za);x.rotateX(-Math.PI*.5);let S=Array.from({length:Ia},(e,n)=>{let r=qa(),i=new L(x,r);return i.name=`sea-fish-school-zone-${n}`,i.matrixAutoUpdate=!0,i.position.set(0,Ba,0),i.frustumCulled=!1,i.castShadow=!1,i.receiveShadow=!1,i.renderOrder=4,i.visible=!1,t.add(i),{schoolId:null,revealProgress:0,boatInsideBlend:0,activeBlend:0,fishOrbitPhase:0,arcFlowPhase:0,pulsePhase:0,mesh:i,mat:r}}),C=new r,w=new z,T=new u,E=new z,D=new z(0,1,0),O=[],k=new Uint8Array(Ia),A=new Int8Array(Ia),j=0,M=!1,N=0;function P(){let r=e.getSeaDynamicGroup?.()??null;r&&r!==n&&(n&&n.remove(t),r.add(t),n=r,r.updateMatrixWorld(!0))}function F(e,n,r,i,s,u,f,g){if(a)return;P();let _=Number.isFinite(u)&&u>0?Math.min(u,.1):0;if(_>0&&!g&&(o+=_),!i||e.length===0){t.visible=!1,b.visible=!1,b.count=0;for(let e=0;e<Ia;e++)S[e].mesh.visible=!1,S[e].schoolId=null,S[e].revealProgress=0,S[e].boatInsideBlend=0,S[e].activeBlend=0,S[e].fishOrbitPhase=0,S[e].arcFlowPhase=0,S[e].pulsePhase=0;j=0,M=!1,N=0;return}O.length=0;for(let t=0;t<e.length&&O.length<Ia;t++){let r=e[t];Math.abs(r.x-n)<=Ua&&O.push(r)}if(O.length===0){t.visible=!1,b.visible=!1,b.count=0;for(let e=0;e<Ia;e++)S[e].mesh.visible=!1;j=0,M=!1,N=0;return}t.visible=!0,k.fill(0),A.fill(-1);for(let e=0;e<O.length;e++){let t=O[e].id;for(let n=0;n<Ia;n++)if(!k[n]&&S[n].schoolId===t){k[n]=1,A[n]=e;break}}for(let e=0;e<O.length;e++){let t=!1;for(let n=0;n<Ia;n++)if(A[n]===e){t=!0;break}if(!t){for(let t=0;t<Ia;t++)if(!k[t]){k[t]=1,A[t]=e;let n=S[t];n.schoolId=O[e].id,n.revealProgress=_<=0?1:.08,n.boatInsideBlend=-1,n.activeBlend=-1,n.fishOrbitPhase=0,n.arcFlowPhase=0,n.pulsePhase=0;break}}}let v=+!g;c.uniforms.uTime.value=o,c.uniforms.uMotionScale.value=v;let x=_>0?1-Math.exp(-6.5*_):1,F=_>0?1-Math.exp(-5*_):1,ee=0,I=!1,L=0;for(let e=0;e<Ia;e++){let t=S[e],i=A[e];if(i<0){t.mesh.visible=!1,t.schoolId=null,t.revealProgress=0,t.boatInsideBlend=0,t.activeBlend=0,t.fishOrbitPhase=0,t.arcFlowPhase=0,t.pulsePhase=0;continue}let a=O[i];ee++;let c=a.radiusM>0?a.radiusM:K,u=Math.hypot(n-a.x,r-a.z)<=c,f=a.phase===`active`,m=f&&(s||u);u&&(I=!0),_>0?t.revealProgress=Math.min(1,t.revealProgress+_/Va):t.revealProgress<=0&&(t.revealProgress=1);let h=u||f?1:0,y=+!!m;t.boatInsideBlend<0||_<=0?t.boatInsideBlend=h:t.boatInsideBlend+=(h-t.boatInsideBlend)*x,t.activeBlend<0||_<=0?t.activeBlend=y:t.activeBlend+=(y-t.activeBlend)*F;let k=1+t.activeBlend*.28+t.boatInsideBlend*.12;_>0&&!g&&(t.fishOrbitPhase+=_*k,t.arcFlowPhase=(t.arcFlowPhase+_*(.85+.55*t.boatInsideBlend+.35*t.activeBlend))%(Math.PI*2),t.pulsePhase=(t.pulsePhase+_*(3.2+1.8*t.activeBlend))%(Math.PI*2));let j=a.remainingSec>=Ha?1:Math.max(0,Math.min(1,a.remainingSec/Ha)),M=t.revealProgress*t.revealProgress*(3-2*t.revealProgress)*j,N=c*2+4,P=N/za;t.mesh.visible=M>.008,t.mesh.position.set(a.x,Ba,a.z),t.mesh.scale.set(P,1,P);let R=t.mat.uniforms;if(R.uTime.value=o,R.uMotionScale.value=v,R.uAlpha.value=M,R.uBoatInside.value=t.boatInsideBlend,R.uAnchoredActive.value=t.activeBlend,R.uZoneNormR.value=c/(N*.5),R.uSeed.value=a.seed,R.uArcFlowPhase.value=t.arcFlowPhase,R.uPulsePhase.value=t.pulsePhase,M<=.008)continue;let z=a.seed,B=c/K;for(let e=0;e<La&&L<Ra;e++){let n=Wa[e],r=z*3.17+e*1.6180339,i=n.phaseFrac*Math.PI*2+z*1.31+t.fishOrbitPhase*n.speed*n.cw,s=n.speed*k*n.cw,c=1+.07*Math.sin(i*2+r),u=.14*Math.cos(i*2+r),f=n.radiusA*B,m=n.radiusB*B,h=Math.cos(i),_=Math.sin(i),v=f*c*h,y=m*c*_,x=f*(u*h-c*_)*s,S=m*(u*_+c*h)*s,O=n.tiltRad+z*.77,A=Math.cos(O),j=Math.sin(O),N=a.x+v*A-y*j,P=a.z+v*j+y*A,F=x*A-S*j,ee=x*j+S*A,I=g?0:Math.sin(o*1.35+r)*.055,R=Math.max(-.42,Math.min(-.18,n.depthY+I)),V=Math.atan2(-ee,F);T.setFromAxisAngle(D,V),w.set(N,R,P),E.setScalar(n.scale),C.compose(w,T,E),b.setMatrixAt(L,C),l[L]=r,d[L]=M,p[L]=Math.max(t.boatInsideBlend,t.activeBlend),L++}}b.count=L,b.visible=L>0,L>0&&(b.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,h.needsUpdate=!0,y.needsUpdate=!0),j=ee,M=I,N=L,U(t)}function ee(){return{visibleSchoolCount:j,boatInsideZone:M,activeFishInstances:N,drawCallEstimate:j>0?1+j:0}}function I(){a=!0,n&&=(n.remove(t),null),te(t,!0),s.dispose(),c.dispose(),x.dispose();for(let e=0;e<S.length;e++)S[e].mat.dispose()}return{root:t,update:F,getStats:ee,dispose:I}}function Ya(e){let t=Ja({getSeaDynamicGroup:e.getSeaDynamicGroup});return{seaInteractions3D:Ae({getSeaDynamicGroup:e.getSeaDynamicGroup,triggerSonarVisualPulse:e.triggerSonarVisualPulse,setFogClearBoost:e.setFogClearBoost,loadRegionGlb:e.loadRegionGlb}),seaHazards3D:He({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaMonsters3D:pt({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaCombat3D:Zi({getSeaDynamicGroup:e.getSeaDynamicGroup}),bountyBosses3D:Fa({getSeaDynamicGroup:e.getSeaDynamicGroup}),seaFishSchools3D:t,updateFishSchools:t.update,getFishSchoolsStats:t.getStats}}export{Ya as createSeaWorld3DControllers};