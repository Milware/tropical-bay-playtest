import{C as e,Zr as t,mi as n,ni as r,ti as i,w as a,wa as o}from"./core-catalog-EqKWTJpg.js";import{Di as s,Hi as c,Ki as l,Vi as u,qi as d,ri as f}from"./core-base-BEyRtq5V.js";import{Ca as p,En as m,ia as h,qn as g}from"./core-sim-Cv_hDJR8.js";import{D as _}from"./core-world-layout-ChA6nk0N.js";import{Q as v,_t as ee,ft as y,gt as b,ht as x,it as S,mt as C,nt as w,rt as T,tt as E,yt as D}from"./core-sea-progress-Car16kDT.js";import{L as te}from"./core-gameplay-DFfDWxBP.js";var O=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,k=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,A=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,j=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,M=new URL(new URL(`icon_corsair_ironclad_rig-CQ9Z5r9B.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function P(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function F(e){return _(e)??A}function I(e){return e.replace(/\bP2\b/g,`Phase 2`).replace(/\bSmuggler\b/gi,`Bounty`)}function L(_){let{progress:L,saveNow:R,onStateChange:z,onClose:B,onTrackBounty:V,onOpenStampPack:H}=_,U=document.createElement(`dialog`);U.id=`smugglers-pier-dialog`,U.className=`sp-dialog`,U.setAttribute(`aria-label`,`Corsair Bounty Pier`);let W=``,G=`default`,K={},q=()=>{R(),z?.()},J=t=>{let n=Date.now(),r=y(L,n),i=E[t],c=r.byBoss[t]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},l=D(L,t,n),d=C(L,t,n),p=r.activeContract?.bossId===t,m=!r.dailyHotBountyClaimed&&b(L,n)===t,g=ee(L,t,n),_=K[t]&&K[t]<=g?K[t]:r.activeContract?.bossId===t?r.activeContract.starLevel:1,v=i.firstWinWeaponUnlock?te[i.firstWinWeaponUnlock]:null,x=i.firstWinFleetShipId?h[i.firstWinFleetShipId]:null,w=i.firstWinBossCardId??(i.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),O=w?f[w]:void 0,A=c.kills===0&&x?`${x.name} (+${s(x.baseCoinsPerHour)}/H) + Boss Chest`:c.kills===0&&O?`${O.name} + Boss Chest`:c.kills===0&&v?`${v.name} Blueprint + ${i.basePlunderCrests}`:`Free Boss Chest + ${i.basePlunderCrests*(m?2:1)}${m?` (2x REWARDS)`:``}`,j=[{label:c.kills===0?`FIRST WIN`:`REWARD`,value:A,tone:`gold`,iconUrl:c.kills===0&&(x||O)?F(i.id):c.kills===0&&v?F(v.id):k},{label:`BEST CLEAR`,value:c.bestStarCleared>0?`${c.bestStarCleared}/3 Stars (${c.kills} Wins)`:`Not defeated yet`,tone:c.bestStarCleared>0?`gold`:`default`,symbol:`star`}],M;if(l&&c.kills>0){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,e.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let e of[{star:1,label:`1`},{star:2,label:`2`},{star:3,label:`3`}]){let n=e.star>g,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ui-btn ${n?`ui-btn-locked`:_===e.star?`ui-btn-secondary is-selected`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(e.star),i.setAttribute(`aria-pressed`,String(_===e.star)),i.innerHTML=u(e.star,{size:14}),i.addEventListener(`click`,()=>{K[t]=e.star,J(t)}),r.append(i)}e.append(r),M=e}let N=o(L.boat),R=l?N?d>0&&!p?`Ready in ${P(d)} (or win 3 sea fights)`:I(i.summary):`Requires Deck Cannon Lv. 1 on Sport Fisher or larger (Boat Yard)`:i.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${i.requiredTownHall} and ${i.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${i.requiredTownHall} and ${i.regionLabel} access`,z=l?N?p?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{e(),$(),V?.(t)}}:d>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${P(d)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:m?`HUNT 2x`:`ACCEPT BOUNTY`,variant:m?`gold`:`emerald`,onClick:()=>{let e=S(L,t,_,Date.now());return e.ok?(W=`Tracking ${i.name} in ${i.regionLabel}!`,G=`win`,q(),Q(),V&&($(),V(t)),!0):(W=e.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,G=`warn`,Q(),!1)}}:{id:`cbp-boss-cannon-locked-btn`,label:`NEED DECK CANNON`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},B=p?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(T(L),W=`Abandoned bounty on ${i.name}.`,G=`default`,q(),Q(),!0)}:void 0;a({id:`cbp-detail-popup`,title:i.name,subtitle:`${i.title}, ${i.regionLabel}`,iconUrl:F(i.id),badgeText:m?`2x REWARDS TODAY`:p?`ACTIVE CONTRACT`:void 0,stats:[{label:`THREAT`,valueText:`${i.statBars.threat}`,basePct:i.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${i.statBars.armor}`,basePct:i.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${i.statBars.speed}`,basePct:i.statBars.speed,symbol:`wave`}],rows:j,customSectionEl:M,note:R,noteTone:!l||!N?`lock`:p?`emerald`:`default`,action:z,secondaryAction:B})},Y=e=>{let t=x(L,Date.now()),n=t.defeatedCount,r=t.m2Claimed||g(L).includes(`salvage_sonar`),i=t.m4Claimed||m(L),o=n>=6||t.abyssalSovereignUnlocked;if(e===2){let e=n>=2||r;a({id:`cbp-milestone-popup`,title:`Salvage Sonar Buoy`,subtitle:`2/6 BOUNTY MILESTONE`,iconUrl:j,badgeText:e?`UNLOCKED`:`${Math.min(2,n)}/2 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(2,n)}/2 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Salvage Sonar Buoy Bobber`,tone:`gold`,symbol:`spark`},{label:`Effect`,value:`+0.55s Green Zone & Ring 4 Overcharge dive`,tone:`emerald`,symbol:`wave`}],note:e?`Unlocked! Equip Salvage Sonar Buoy in Bag & Loadout.`:`Defeat ${Math.max(1,2-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else if(e===4){let e=n>=4||i;a({id:`cbp-milestone-popup`,title:`Corsair Ironclad Rig`,subtitle:`4/6 BOUNTY MILESTONE`,iconUrl:M,badgeText:e?`UNLOCKED`:`${Math.min(4,n)}/4 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(4,n)}/4 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Corsair Ironclad Rig`,tone:`gold`,symbol:`shield`},{label:`Effect`,value:`-12% Sea Damage & -15% Wake Boost CD`,tone:`emerald`,symbol:`shield`}],note:e?`Active automatically on all your boats in sea combat.`:`Defeat ${Math.max(1,4-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else a({id:`cbp-milestone-popup`,title:`Abyssal Sovereign`,subtitle:`6/6 BOUNTY MILESTONE`,iconUrl:N,badgeText:o?`UNLOCKED`:`${Math.min(6,n)}/6 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(6,n)}/6 Most-Wanted Bosses`,tone:o?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Abyssal Sovereign Pennant & Gold Hull Trim`,tone:`gold`,symbol:`star`},{label:`Effect`,value:`Prestige sovereign pennant & gold trim on your fleet`,tone:`emerald`,symbol:`spark`}],note:o?`Unlocked! Sovereign pennant and gold trim fly on your boats.`:`Defeat all 6 Most-Wanted Bosses to claim the Sovereign Pennant.`,noteTone:o?`emerald`:`default`})},X=e=>{let t=x(L,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=y(L,e),a=Math.min(3,Math.max(0,i.dailyCoinPayoutsClaimed)),o=Math.max(0,3-a),s=t.m2Claimed||g(L).includes(`salvage_sonar`),c=t.m4Claimed||m(L);return`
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
            <button type="button" class="cbp-ms-stop ${n>=2||s?`is-done`:``}" data-cbp-milestone="2" aria-label="2 of 6 Milestone: Salvage Sonar Buoy">
              <img src="${j}" alt="" aria-hidden="true" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2/6</span>
            </button>
            <button type="button" class="cbp-ms-stop ${n>=4||c?`is-done`:``}" data-cbp-milestone="4" aria-label="4 of 6 Milestone: Corsair Ironclad Rig">
              <img src="${M}" alt="" aria-hidden="true" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4/6</span>
            </button>
            <button type="button" class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" data-cbp-milestone="6" aria-label="6 of 6 Milestone: Abyssal Sovereign">
              <img src="${N}" alt="" aria-hidden="true" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6/6</span>
            </button>
          </div>
        </div>
      </section>
      <button
        type="button"
        id="cbp-daily-boss-chests"
        class="cbp-daily-chests-btn"
        data-cbp-daily-chests
        data-daily-boss-chests-remaining="${o}"
        data-daily-boss-chests-claimed="${a}"
        aria-label="Daily Boss Chests ${o} of 3, first wins always free"
      >
        <span class="cbp-daily-chests-main">DAILY BOSS CHESTS: ${o}/3</span>
        <span class="cbp-daily-chests-note">FIRST WINS ALWAYS FREE</span>
      </button>
    `},Z=e=>{let t=y(L,e),n=o(L.boat),r=t.dailyHotBountyClaimed?null:b(L,e),i=!1,a=w.map(a=>{let o=D(L,a.id,e),s=t.byBoss[a.id]?.bestStarCleared??0,l=C(L,a.id,e),f=t.activeContract?.bossId===a.id,p=!a.isTrainingBoss&&o&&n&&!f&&l<=0&&r===a.id&&!i,m=``,h=``,g=``;o?f?(m=`is-active`,g=`<span class="ui-status-badge is-active cbp-tile-badge" data-cbp-boss-open="${a.id}">${c(`compass`,{size:14})}<span>ACTIVE</span></span>`):n?l>0?g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${a.id}">${c(`clock`,{size:14})}<span>${P(l)}</span></button>`:p?(i=!0,m=`is-hot`,h=`<span class="cbp-tile-reward-tag">2x REWARDS</span>`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-gold" data-cbp-boss-open="${a.id}">HUNT 2x</button>`):g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-emerald" data-cbp-boss-open="${a.id}">TRACK</button>`:(m=`is-locked`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${a.id}">${c(`lock`,{size:14})}<span>NEED CANNON</span></button>`):(m=`is-locked`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${a.id}">${c(`lock`,{size:14})}<span>LOCKED</span></button>`);let _=s>0?u(s,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${d(a.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${a.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${F(a.id)}" alt="${d(a.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${d(a.name)}</div>
          <div class="cbp-tile-meta">
            ${s>0?`<span class="cbp-tile-region">${d(a.regionLabel)}</span>`:``}
            ${_}
            ${h}
          </div>
          ${g}
        </article>
      `}).join(``);return`
      ${X(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${a}
      </section>
    `},Q=()=>{let e=Date.now();y(L,e);let c=p(L);U.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-head-left">
            <img src="${A}" alt="" class="sp-head-ico" />
            <h2 class="sp-title">CORSAIR BOUNTY PIER</h2>
          </div>
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${O}" alt="" class="sp-wallet-ico" />
              <span>${s(L.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${k}" alt="" class="sp-wallet-ico" />
              <span>${s(c)}</span>
            </div>
          </div>
          <div class="sp-head-controls">
            <button type="button" class="sp-help-btn ui-help-btn" data-sp-help aria-label="Corsair Bounty Pier help"></button>
            <button type="button" class="sp-close-btn ui-close-btn" data-sp-close aria-label="Close Corsair Bounty Pier"></button>
          </div>
        </header>

        ${W?`<div class="cbp-status-line is-${G}" role="status">${d(W)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${Z(e)}
        </div>
      </div>
    `,U.querySelector(`[data-sp-help]`)?.addEventListener(`click`,()=>{n(`most_wanted_bosses`,{force:!0})}),U.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),U.querySelectorAll(`button[data-cbp-milestone]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.cbpMilestone);(t===2||t===4||t===6)&&Y(t)})}),U.querySelector(`[data-cbp-daily-chests]`)?.addEventListener(`click`,()=>{let e=y(L,Date.now()),t=Math.min(3,Math.max(0,e.dailyCoinPayoutsClaimed)),n=Math.max(0,3-t);a({id:`cbp-daily-chests-popup`,title:`DAILY BOSS CHESTS`,subtitle:`${n}/3 AVAILABLE TODAY`,iconUrl:F(`chest_pirate`),badgeText:`FIRST WINS ALWAYS FREE`,rows:[{label:`Rematch Chests Left`,value:`${n}/3 Today`,tone:n>0?`gold`:`default`,symbol:`star`},{label:`First Boss Wins`,value:`Always Free Chest + Flagship or Card`,tone:`emerald`,symbol:`spark`}],note:`First wins on each boss always grant a Free Boss Chest. Rematch Coin payouts and Free Boss Chests refresh daily (3x/day).`,noteTone:`emerald`})}),U.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=v(L,{saveNow:R});!e.ok||!e.trapId||!e.packResult?(W=e.error??`No legacy pack available.`,G=`warn`,Q()):(W=`Legacy pack claimed!`,G=`win`,z?.(),Q(),H&&($(),H({trapId:e.trapId,result:e.packResult})))}),U.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`button[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&(r(`bounty_pier_first_contract`),J(n))})}),U.querySelectorAll(`button[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&(r(`bounty_pier_first_contract`),J(t))})});let l=y(L,e),u=Object.values(l.byBoss).some(e=>(e?.bestStarCleared??0)>0);if(!l.activeContract&&!u&&o(L.boat)&&D(L,`master_shelldon`,e)&&C(L,`master_shelldon`,e)<=0&&!i(`bounty_pier_first_contract`)){let e=U.querySelector(`[data-cbp-boss-card="master_shelldon"] button[data-cbp-boss-open]`);e&&queueMicrotask(()=>{U.open&&e.isConnected&&!i(`bounty_pier_first_contract`)&&t(e,{id:`bounty_pier_first_contract`,gesture:`tap`,label:`START WARM-UP BOSS!`,position:`top`,scopeEl:U})})}},ne=e=>{U.isConnected||document.body.appendChild(U),W=``,G=`default`,U.open||U.showModal(),Q()},$=()=>{U.open&&(e(),U.close(),B?.())},re=l(U,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>U.inert});return{open:ne,close:$,refresh:()=>{U.open&&Q()},destroy:()=>{re(),e(),U.open&&U.close(),U.remove()},isOpen:()=>U.open,getDialog:()=>U}}function R(e){let t=e.onClose,n;return n=L({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{L as createSmugglersPierModal,R as openSmugglersPierModal};