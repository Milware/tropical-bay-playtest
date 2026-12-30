import{n as e,r as t}from"./core-catalog-DXXpCyXE.js";import{Ri as n,Un as r,Xi as i,Zi as a,Zn as o,zi as s}from"./core-base-DtXrtZkm.js";import{Vn as c,or as l,to as u,yo as d}from"./core-sim-SY36Gpx7.js";import{E as f}from"./core-world-layout-rkszOMSE.js";import{$ as p,X as m,_t as h,et as g,ft as _,ht as v,mt as y,nt as b,pt as x,tt as S,ut as C}from"./core-sea-progress-BcW_UJUD.js";import{R as w}from"./core-gameplay-r_UGTr9c.js";var T=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,E=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,D=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,O=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,k=new URL(new URL(`icon_corsair_ironclad_rig-CQ9Z5r9B.webp`,import.meta.url).href,``+import.meta.url).href,A=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function j(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function M(e){return f(e)??D}function N(e){return e.replace(/\bP2\b/g,`Phase 2`).replace(/\bSmuggler\b/gi,`Bounty`)}function P(f){let{progress:P,saveNow:F,onStateChange:I,onClose:L,onTrackBounty:R,onOpenStampPack:z}=f,B=document.createElement(`dialog`);B.id=`smugglers-pier-dialog`,B.className=`sp-dialog`,B.setAttribute(`aria-label`,`Corsair Bounty Pier`);let V=``,H=`default`,U={},W=()=>{F(),I?.()},G=()=>{t({id:`cbp-help-popup`,title:`CORSAIR BOUNTY PIER`,subtitle:`MOST WANTED GUIDE`,iconUrl:E,rows:[{label:`2x REWARDS`,value:`Daily featured boss pays double`,iconUrl:E,tone:`gold`},{label:`COOLDOWN`,value:`Win 3 sea fights to reset faster`,symbol:`clock`},{label:`MILESTONES`,value:`2, 4 and 6 wins grant free rewards`,symbol:`star`,tone:`emerald`}],note:`Boss chests are always free after victory. Spend Plunder Crests in Pirate Tavern Armory.`})},K=i=>{let a=Date.now(),s=C(P,a),c=p[i],l=s.byBoss[i]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},d=h(P,i,a),f=_(P,i,a),m=s.activeContract?.bossId===i,g=!s.dailyHotBountyClaimed&&y(P,a)===i,x=v(P,i,a),T=U[i]&&U[i]<=x?U[i]:s.activeContract?.bossId===i?s.activeContract.starLevel:1,D=c.firstWinWeaponUnlock?w[c.firstWinWeaponUnlock]:null,O=c.firstWinFleetShipId?u[c.firstWinFleetShipId]:null,k=c.firstWinBossCardId??(c.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),A=k?o[k]:void 0,F=l.kills===0&&O?`${O.name} (+${r(O.baseCoinsPerHour)}/H) + Boss Chest`:l.kills===0&&A?`${A.name} + Boss Chest`:l.kills===0&&D?`${D.name} Blueprint + ${c.basePlunderCrests}`:`Free Boss Chest + ${c.basePlunderCrests*(g?2:1)}${g?` (2x REWARDS)`:``}`,I=[{label:l.kills===0?`FIRST WIN`:`REWARD`,value:F,tone:`gold`,iconUrl:l.kills===0&&(O||A)?M(c.id):l.kills===0&&D?M(D.id):E},{label:`BEST CLEAR`,value:l.bestStarCleared>0?`${l.bestStarCleared}/3 Stars (${l.kills} Wins)`:`Not defeated yet`,tone:l.bestStarCleared>0?`gold`:`default`,symbol:`star`}],L;if(d&&l.kills>0){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let t=document.createElement(`div`);t.className=`cbp-detail-toggle-label`,t.textContent=`DREAD SEAL DIFFICULTY`,e.append(t);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let e of[{star:1,label:`1`},{star:2,label:`2`},{star:3,label:`3`}]){let t=e.star>x,a=document.createElement(`button`);a.type=`button`,a.className=`cbp-seg-btn ui-btn ${t?`ui-btn-locked`:T===e.star?`ui-btn-secondary is-selected`:`ui-btn-secondary`}`,a.disabled=t,a.dataset.starPick=String(e.star),a.setAttribute(`aria-pressed`,String(T===e.star)),a.innerHTML=n(e.star,{size:14}),a.addEventListener(`click`,()=>{U[i]=e.star,K(i)}),r.append(a)}e.append(r),L=e}let z=d?f>0&&!m?`Ready in ${j(f)} (or win 3 sea fights)`:N(c.summary):c.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${c.requiredTownHall} and ${c.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${c.requiredTownHall} and ${c.regionLabel} access`,B=d?m?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{e(),Z(),R?.(i)}}:f>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${j(f)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:g?`HUNT 2x`:`ACCEPT BOUNTY`,variant:g?`gold`:`emerald`,onClick:()=>{let e=b(P,i,T,Date.now());return e.ok?(V=`Tracking ${c.name} in ${c.regionLabel}!`,H=`win`,W(),Y(),R&&(Z(),R(i)),!0):(V=e.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,H=`warn`,Y(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},G=m?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(S(P),V=`Abandoned bounty on ${c.name}.`,H=`default`,W(),Y(),!0)}:void 0;t({id:`cbp-detail-popup`,title:c.name,subtitle:`${c.title}, ${c.regionLabel}`,iconUrl:M(c.id),badgeText:g?`2x REWARDS TODAY`:m?`ACTIVE CONTRACT`:void 0,stats:[{label:`THREAT`,valueText:`${c.statBars.threat}`,basePct:c.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${c.statBars.armor}`,basePct:c.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${c.statBars.speed}`,basePct:c.statBars.speed,symbol:`wave`}],rows:I,customSectionEl:L,note:z,noteTone:d?m?`emerald`:`default`:`lock`,action:B,secondaryAction:G})},q=e=>{let t=x(P,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=C(P,e),a=t.m2Claimed||l(P).includes(`salvage_sonar`),o=t.m4Claimed||c(P);return`
      ${i.legacyPendingStampPacks>0?`<div class="cbp-legacy-strip" data-cbp-legacy-strip>
            <div class="cbp-legacy-text">
              <span class="cbp-legacy-title">LEGACY PACKS (${i.legacyPendingStampPacks})</span>
            </div>
            <button type="button" class="cbp-legacy-btn ui-btn ui-btn-emerald" data-cbp-claim-legacy>CLAIM LEGACY PACK</button>
          </div>`:``}
      <section class="cbp-milestone-strip" aria-label="Bounty Milestones">
        <div class="cbp-ms-count">
          <span class="cbp-ms-num">${n}/6</span>
          <span class="cbp-ms-lbl">BOUNTIES</span>
        </div>
        <div class="cbp-ms-track-wrap">
          <div class="cbp-ms-bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${n}">
            ${r>0?`<div class="cbp-ms-bar-fill" style="width:${r}%"></div>`:``}
          </div>
          <div class="cbp-ms-stops">
            <div class="cbp-ms-stop ${n>=2||a?`is-done`:``}" title="2/6: Salvage Sonar Buoy">
              <img src="${O}" alt="Salvage Sonar Buoy" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2</span>
            </div>
            <div class="cbp-ms-stop ${n>=4||o?`is-done`:``}" title="4/6: Corsair Ironclad Rig">
              <img src="${k}" alt="Corsair Ironclad Rig" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4</span>
            </div>
            <div class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" title="6/6: Abyssal Sovereign">
              <img src="${A}" alt="Abyssal Sovereign" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6</span>
            </div>
          </div>
        </div>
      </section>
    `},J=e=>{let t=C(P,e),r=t.dailyHotBountyClaimed?null:y(P,e),i=!1,o=g.filter(e=>e.isTrainingBoss),c=g.filter(e=>!e.isTrainingBoss),l=o.map(r=>{let i=t.byBoss[r.id]?.bestStarCleared??0,o=_(P,r.id,e),c=t.activeContract?.bossId===r.id,l=``,u=``;c?(l=`is-active`,u=`<span class="ui-status-badge is-active" style="min-height:44px;padding:6px 12px;white-space:nowrap;flex-shrink:0" data-cbp-boss-open="${r.id}">${s(`compass`,{size:14})}<span>ACTIVE</span></span>`):u=o>0?`<button type="button" class="cbp-legacy-btn ui-btn ui-btn-locked" style="flex-shrink:0" data-cbp-boss-open="${r.id}">${s(`clock`,{size:14})}<span>${j(o)}</span></button>`:`<button type="button" class="cbp-legacy-btn ui-btn ui-btn-emerald" style="flex-shrink:0" data-cbp-boss-open="${r.id}">TRACK</button>`;let d=i>0?n(i,{size:14,className:`cbp-tile-stars`}):``;return`
        <article class="cbp-tile ${l}" style="flex-direction:row;align-items:center;justify-content:space-between;text-align:left;gap:10px;padding:8px 12px;flex:none" data-cbp-warmup-boss-card="${r.id}">
          <div class="cbp-tile-art-wrap" style="width:62px;height:62px;flex-shrink:0">
            <img src="${M(r.id)}" alt="${a(r.name)}" class="cbp-tile-art" style="width:60px;height:60px" />
          </div>
          <div class="cbp-ms-track-wrap" style="flex:1 1 0;min-width:0;gap:2px">
            <div class="cbp-tile-name" style="text-align:left">${a(r.name)}</div>
            <div class="cbp-tile-region" style="text-align:left">${a(r.title)}</div>
            ${d}
          </div>
          ${u}
        </article>
      `}).join(``),u=c.map(o=>{let c=h(P,o.id,e),l=t.byBoss[o.id]?.bestStarCleared??0,u=_(P,o.id,e),d=t.activeContract?.bossId===o.id,f=c&&!d&&u<=0&&r===o.id&&!i,p=``,m=``,g=``;c?d?(p=`is-active`,g=`<span class="ui-status-badge is-active cbp-tile-badge" data-cbp-boss-open="${o.id}">${s(`compass`,{size:14})}<span>ACTIVE</span></span>`):u>0?g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${o.id}">${s(`clock`,{size:14})}<span>${j(u)}</span></button>`:f?(i=!0,p=`is-hot`,m=`<span class="cbp-tile-reward-tag">2x REWARDS</span>`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-gold" data-cbp-boss-open="${o.id}">HUNT 2x</button>`):g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-emerald" data-cbp-boss-open="${o.id}">TRACK</button>`:(p=`is-locked`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${o.id}">${s(`lock`,{size:14})}<span>LOCKED</span></button>`);let v=l>0?n(l,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${a(o.regionLabel)}</span>`;return`
        <article class="cbp-tile ${p}" data-cbp-boss-card="${o.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${M(o.id)}" alt="${a(o.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${a(o.name)}</div>
          <div class="cbp-tile-meta">
            ${l>0?`<span class="cbp-tile-region">${a(o.regionLabel)}</span>`:``}
            ${v}
            ${m}
          </div>
          ${g}
        </article>
      `}).join(``);return`
      ${q(e)}
      ${l}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${u}
      </section>
    `},Y=()=>{let e=Date.now();C(P,e);let t=d(P);B.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-head-left">
            <img src="${D}" alt="" class="sp-head-ico" />
            <h2 class="sp-title">CORSAIR BOUNTY PIER</h2>
          </div>
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${T}" alt="" class="sp-wallet-ico" />
              <span>${r(P.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${E}" alt="" class="sp-wallet-ico" />
              <span>${r(t)}</span>
            </div>
          </div>
          <div class="sp-head-controls">
            <button type="button" class="sp-help-btn ui-help-btn" data-sp-help aria-label="Corsair Bounty Pier help"></button>
            <button type="button" class="sp-close-btn ui-close-btn" data-sp-close aria-label="Close Corsair Bounty Pier"></button>
          </div>
        </header>

        ${V?`<div class="cbp-status-line is-${H}" role="status">${a(V)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${J(e)}
        </div>
      </div>
    `,B.querySelector(`[data-sp-help]`)?.addEventListener(`click`,()=>G()),B.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>Z()),B.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=m(P,{saveNow:F});!e.ok||!e.trapId||!e.packResult?(V=e.error??`No legacy pack available.`,H=`warn`,Y()):(V=`Legacy pack claimed!`,H=`win`,I?.(),Y(),z&&(Z(),z({trapId:e.trapId,result:e.packResult})))}),B.querySelectorAll(`[data-cbp-boss-card], [data-cbp-warmup-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`button[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard??e.dataset.cbpWarmupBossCard;n&&K(n)})}),B.querySelectorAll(`button[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&K(t)})})},X=e=>{B.isConnected||document.body.appendChild(B),V=``,H=`default`,B.open||B.showModal(),Y()},Z=()=>{B.open&&(e(),B.close(),L?.())},Q=i(B,{onClose:Z,closeOnBackdrop:!0,ignoreClose:()=>B.inert});return{open:X,close:Z,refresh:()=>{B.open&&Y()},destroy:()=>{Q(),e(),B.open&&B.close(),B.remove()},isOpen:()=>B.open,getDialog:()=>B}}function F(e){let t=e.onClose,n;return n=P({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{P as createSmugglersPierModal,F as openSmugglersPierModal};