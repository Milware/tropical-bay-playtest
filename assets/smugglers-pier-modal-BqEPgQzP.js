import{Ar as e,Fr as t,Kr as n,Pr as r,n as i,r as a}from"./core-catalog-D4HqATUI.js";import{Di as o,Hi as s,Ki as c,Vi as l,ai as u,qi as d}from"./core-base-BYLsS-YG.js";import{Zi as f,bn as p,ha as m,zn as h}from"./core-sim-6EzINvYK.js";import{D as g}from"./core-world-layout-dBp7KXai.js";import{$ as _,X as v,_t as y,et as b,ft as x,ht as S,mt as C,nt as w,pt as T,tt as E,ut as D}from"./core-sea-progress-CdmWCYtg.js";import{L as O}from"./core-gameplay-BNHFCuB8.js";var k=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,A=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,j=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,M=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`icon_corsair_ironclad_rig-CQ9Z5r9B.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function F(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function I(e){return g(e)??j}function L(e){return e.replace(/\bP2\b/g,`Phase 2`).replace(/\bSmuggler\b/gi,`Bounty`)}function R(g){let{progress:R,saveNow:z,onStateChange:B,onClose:V,onTrackBounty:H,onOpenStampPack:U}=g,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=``,K=`default`,q={},J=()=>{z(),B?.()},Y=e=>{let t=Date.now(),n=D(R,t),r=_[e],s=n.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},c=y(R,e,t),d=x(R,e,t),p=n.activeContract?.bossId===e,m=!n.dailyHotBountyClaimed&&C(R,t)===e,h=S(R,e,t),g=q[e]&&q[e]<=h?q[e]:n.activeContract?.bossId===e?n.activeContract.starLevel:1,v=r.firstWinWeaponUnlock?O[r.firstWinWeaponUnlock]:null,b=r.firstWinFleetShipId?f[r.firstWinFleetShipId]:null,T=r.firstWinBossCardId??(r.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),k=T?u[T]:void 0,j=s.kills===0&&b?`${b.name} (+${o(b.baseCoinsPerHour)}/H) + Boss Chest`:s.kills===0&&k?`${k.name} + Boss Chest`:s.kills===0&&v?`${v.name} Blueprint + ${r.basePlunderCrests}`:`Free Boss Chest + ${r.basePlunderCrests*(m?2:1)}${m?` (2x REWARDS)`:``}`,M=[{label:s.kills===0?`FIRST WIN`:`REWARD`,value:j,tone:`gold`,iconUrl:s.kills===0&&(b||k)?I(r.id):s.kills===0&&v?I(v.id):A},{label:`BEST CLEAR`,value:s.bestStarCleared>0?`${s.bestStarCleared}/3 Stars (${s.kills} Wins)`:`Not defeated yet`,tone:s.bestStarCleared>0?`gold`:`default`,symbol:`star`}],N;if(c&&s.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1`},{star:2,label:`2`},{star:3,label:`3`}]){let n=t.star>h,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ui-btn ${n?`ui-btn-locked`:g===t.star?`ui-btn-secondary is-selected`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.setAttribute(`aria-pressed`,String(g===t.star)),i.innerHTML=l(t.star,{size:14}),i.addEventListener(`click`,()=>{q[e]=t.star,Y(e)}),r.append(i)}t.append(r),N=t}let P=c?d>0&&!p?`Ready in ${F(d)} (or win 3 sea fights)`:L(r.summary):r.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${r.requiredTownHall} and ${r.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${r.requiredTownHall} and ${r.regionLabel} access`,z=c?p?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{i(),$(),H?.(e)}}:d>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${F(d)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:m?`HUNT 2x`:`ACCEPT BOUNTY`,variant:m?`gold`:`emerald`,onClick:()=>{let t=w(R,e,g,Date.now());return t.ok?(G=`Tracking ${r.name} in ${r.regionLabel}!`,K=`win`,J(),Q(),H&&($(),H(e)),!0):(G=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,K=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},B=p?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(E(R),G=`Abandoned bounty on ${r.name}.`,K=`default`,J(),Q(),!0)}:void 0;a({id:`cbp-detail-popup`,title:r.name,subtitle:`${r.title}, ${r.regionLabel}`,iconUrl:I(r.id),badgeText:m?`2x REWARDS TODAY`:p?`ACTIVE CONTRACT`:void 0,stats:[{label:`THREAT`,valueText:`${r.statBars.threat}`,basePct:r.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${r.statBars.armor}`,basePct:r.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${r.statBars.speed}`,basePct:r.statBars.speed,symbol:`wave`}],rows:M,customSectionEl:N,note:P,noteTone:c?p?`emerald`:`default`:`lock`,action:z,secondaryAction:B})},X=e=>{let t=T(R,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=D(R,e),a=t.m2Claimed||h(R).includes(`salvage_sonar`),o=t.m4Claimed||p(R);return`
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
              <img src="${M}" alt="Salvage Sonar Buoy" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2</span>
            </div>
            <div class="cbp-ms-stop ${n>=4||o?`is-done`:``}" title="4/6: Corsair Ironclad Rig">
              <img src="${N}" alt="Corsair Ironclad Rig" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4</span>
            </div>
            <div class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" title="6/6: Abyssal Sovereign">
              <img src="${P}" alt="Abyssal Sovereign" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6</span>
            </div>
          </div>
        </div>
      </section>
    `},Z=e=>{let t=D(R,e),n=t.dailyHotBountyClaimed?null:C(R,e),r=!1,i=b.map(i=>{let a=y(R,i.id,e),o=t.byBoss[i.id]?.bestStarCleared??0,c=x(R,i.id,e),u=t.activeContract?.bossId===i.id,f=!i.isTrainingBoss&&a&&!u&&c<=0&&n===i.id&&!r,p=``,m=``,h=``;a?u?(p=`is-active`,h=`<span class="ui-status-badge is-active cbp-tile-badge" data-cbp-boss-open="${i.id}">${s(`compass`,{size:14})}<span>ACTIVE</span></span>`):c>0?h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${i.id}">${s(`clock`,{size:14})}<span>${F(c)}</span></button>`:f?(r=!0,p=`is-hot`,m=`<span class="cbp-tile-reward-tag">2x REWARDS</span>`,h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-gold" data-cbp-boss-open="${i.id}">HUNT 2x</button>`):h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-emerald" data-cbp-boss-open="${i.id}">TRACK</button>`:(p=`is-locked`,h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${i.id}">${s(`lock`,{size:14})}<span>LOCKED</span></button>`);let g=o>0?l(o,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${d(i.regionLabel)}</span>`;return`
        <article class="cbp-tile ${p}" data-cbp-boss-card="${i.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${I(i.id)}" alt="${d(i.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${d(i.name)}</div>
          <div class="cbp-tile-meta">
            ${o>0?`<span class="cbp-tile-region">${d(i.regionLabel)}</span>`:``}
            ${g}
            ${m}
          </div>
          ${h}
        </article>
      `}).join(``);return`
      ${X(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${i}
      </section>
    `},Q=()=>{let i=Date.now();D(R,i);let a=m(R);if(W.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-head-left">
            <img src="${j}" alt="" class="sp-head-ico" />
            <h2 class="sp-title">CORSAIR BOUNTY PIER</h2>
          </div>
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${k}" alt="" class="sp-wallet-ico" />
              <span>${o(R.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${A}" alt="" class="sp-wallet-ico" />
              <span>${o(a)}</span>
            </div>
          </div>
          <div class="sp-head-controls">
            <button type="button" class="sp-help-btn ui-help-btn" data-sp-help aria-label="Corsair Bounty Pier help"></button>
            <button type="button" class="sp-close-btn ui-close-btn" data-sp-close aria-label="Close Corsair Bounty Pier"></button>
          </div>
        </header>

        ${G?`<div class="cbp-status-line is-${K}" role="status">${d(G)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${Z(i)}
        </div>
      </div>
    `,W.querySelector(`[data-sp-help]`)?.addEventListener(`click`,()=>{n(`most_wanted_bosses`,{force:!0})}),W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=v(R,{saveNow:z});!e.ok||!e.trapId||!e.packResult?(G=e.error??`No legacy pack available.`,K=`warn`,Q()):(G=`Legacy pack claimed!`,K=`win`,B?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,n=>{if(n.target?.closest(`button[data-cbp-boss-open]`))return;let r=e.dataset.cbpBossCard;r&&(t(`bounty_pier_first_contract`),Y(r))})}),W.querySelectorAll(`button[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.cbpBossOpen;n&&(t(`bounty_pier_first_contract`),Y(n))})}),!r(`bounty_pier_first_contract`)){let t=W.querySelector(`[data-cbp-boss-card="master_shelldon"]`)??W.querySelector(`[data-cbp-boss-card]`);t&&queueMicrotask(()=>{W.open&&t.isConnected&&!r(`bounty_pier_first_contract`)&&e(t,{id:`bounty_pier_first_contract`,gesture:`tap`,label:`START WARM-UP BOSS!`,position:`top`,scopeEl:W})})}},ee=e=>{W.isConnected||document.body.appendChild(W),G=``,K=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(i(),W.close(),V?.())},te=c(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:ee,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{te(),i(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function z(e){let t=e.onClose,n;return n=R({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{R as createSmugglersPierModal,z as openSmugglersPierModal};