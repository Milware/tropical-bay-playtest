import{C as e,Zr as t,mi as n,ni as r,ti as i,w as a}from"./core-catalog-DHLKEy7E.js";import{Di as o,Hi as s,Ki as c,Vi as l,qi as u,ri as d}from"./core-base-Bfx_h1Mp.js";import{Ca as f,En as p,ia as m,qn as h}from"./core-sim-T6ooiIz4.js";import{D as g}from"./core-world-layout-DH8PfG-U.js";import{Q as _,_t as v,ft as y,gt as b,ht as x,it as S,mt as C,nt as w,rt as T,tt as E,yt as D}from"./core-sea-progress-D_FB8A-A.js";import{L as ee}from"./core-gameplay-CETp2dlV.js";var O=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,k=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,A=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,j=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,M=new URL(new URL(`icon_corsair_ironclad_rig-CQ9Z5r9B.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function P(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function F(e){return g(e)??A}function I(e){return e.replace(/\bP2\b/g,`Phase 2`).replace(/\bSmuggler\b/gi,`Bounty`)}function L(g){let{progress:L,saveNow:R,onStateChange:z,onClose:B,onTrackBounty:V,onOpenStampPack:H}=g,U=document.createElement(`dialog`);U.id=`smugglers-pier-dialog`,U.className=`sp-dialog`,U.setAttribute(`aria-label`,`Corsair Bounty Pier`);let W=``,G=`default`,K={},q=()=>{R(),z?.()},J=t=>{let n=Date.now(),r=y(L,n),i=E[t],s=r.byBoss[t]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},c=D(L,t,n),u=C(L,t,n),f=r.activeContract?.bossId===t,p=!r.dailyHotBountyClaimed&&b(L,n)===t,h=v(L,t,n),g=K[t]&&K[t]<=h?K[t]:r.activeContract?.bossId===t?r.activeContract.starLevel:1,_=i.firstWinWeaponUnlock?ee[i.firstWinWeaponUnlock]:null,x=i.firstWinFleetShipId?m[i.firstWinFleetShipId]:null,w=i.firstWinBossCardId??(i.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),O=w?d[w]:void 0,A=s.kills===0&&x?`${x.name} (+${o(x.baseCoinsPerHour)}/H) + Boss Chest`:s.kills===0&&O?`${O.name} + Boss Chest`:s.kills===0&&_?`${_.name} Blueprint + ${i.basePlunderCrests}`:`Free Boss Chest + ${i.basePlunderCrests*(p?2:1)}${p?` (2x REWARDS)`:``}`,j=[{label:s.kills===0?`FIRST WIN`:`REWARD`,value:A,tone:`gold`,iconUrl:s.kills===0&&(x||O)?F(i.id):s.kills===0&&_?F(_.id):k},{label:`BEST CLEAR`,value:s.bestStarCleared>0?`${s.bestStarCleared}/3 Stars (${s.kills} Wins)`:`Not defeated yet`,tone:s.bestStarCleared>0?`gold`:`default`,symbol:`star`}],M;if(c&&s.kills>0){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,e.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let e of[{star:1,label:`1`},{star:2,label:`2`},{star:3,label:`3`}]){let n=e.star>h,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ui-btn ${n?`ui-btn-locked`:g===e.star?`ui-btn-secondary is-selected`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(e.star),i.setAttribute(`aria-pressed`,String(g===e.star)),i.innerHTML=l(e.star,{size:14}),i.addEventListener(`click`,()=>{K[t]=e.star,J(t)}),r.append(i)}e.append(r),M=e}let N=c?u>0&&!f?`Ready in ${P(u)} (or win 3 sea fights)`:I(i.summary):i.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${i.requiredTownHall} and ${i.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${i.requiredTownHall} and ${i.regionLabel} access`,R=c?f?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{e(),$(),V?.(t)}}:u>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${P(u)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:p?`HUNT 2x`:`ACCEPT BOUNTY`,variant:p?`gold`:`emerald`,onClick:()=>{let e=S(L,t,g,Date.now());return e.ok?(W=`Tracking ${i.name} in ${i.regionLabel}!`,G=`win`,q(),Q(),V&&($(),V(t)),!0):(W=e.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,G=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},z=f?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(T(L),W=`Abandoned bounty on ${i.name}.`,G=`default`,q(),Q(),!0)}:void 0;a({id:`cbp-detail-popup`,title:i.name,subtitle:`${i.title}, ${i.regionLabel}`,iconUrl:F(i.id),badgeText:p?`2x REWARDS TODAY`:f?`ACTIVE CONTRACT`:void 0,stats:[{label:`THREAT`,valueText:`${i.statBars.threat}`,basePct:i.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${i.statBars.armor}`,basePct:i.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${i.statBars.speed}`,basePct:i.statBars.speed,symbol:`wave`}],rows:j,customSectionEl:M,note:N,noteTone:c?f?`emerald`:`default`:`lock`,action:R,secondaryAction:z})},Y=e=>{let t=x(L,Date.now()),n=t.defeatedCount,r=t.m2Claimed||h(L).includes(`salvage_sonar`),i=t.m4Claimed||p(L),o=n>=6||t.abyssalSovereignUnlocked;if(e===2){let e=n>=2||r;a({id:`cbp-milestone-popup`,title:`Salvage Sonar Buoy`,subtitle:`2/6 BOUNTY MILESTONE`,iconUrl:j,badgeText:e?`UNLOCKED`:`${Math.min(2,n)}/2 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(2,n)}/2 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Salvage Sonar Buoy Bobber`,tone:`gold`,symbol:`spark`},{label:`Effect`,value:`+0.55s Green Zone & Ring 4 Overcharge dive`,tone:`emerald`,symbol:`wave`}],note:e?`Unlocked! Equip Salvage Sonar Buoy in Bag & Loadout.`:`Defeat ${Math.max(1,2-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else if(e===4){let e=n>=4||i;a({id:`cbp-milestone-popup`,title:`Corsair Ironclad Rig`,subtitle:`4/6 BOUNTY MILESTONE`,iconUrl:M,badgeText:e?`UNLOCKED`:`${Math.min(4,n)}/4 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(4,n)}/4 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Corsair Ironclad Rig`,tone:`gold`,symbol:`shield`},{label:`Effect`,value:`-12% Sea Damage & -15% Wake Boost CD`,tone:`emerald`,symbol:`shield`}],note:e?`Active automatically on all your boats in sea combat.`:`Defeat ${Math.max(1,4-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else a({id:`cbp-milestone-popup`,title:`Abyssal Sovereign`,subtitle:`6/6 BOUNTY MILESTONE`,iconUrl:N,badgeText:o?`UNLOCKED`:`${Math.min(6,n)}/6 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(6,n)}/6 Most-Wanted Bosses`,tone:o?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Abyssal Sovereign Pennant & Gold Hull Trim`,tone:`gold`,symbol:`star`},{label:`Effect`,value:`Prestige sovereign pennant & gold trim on your fleet`,tone:`emerald`,symbol:`spark`}],note:o?`Unlocked! Sovereign pennant and gold trim fly on your boats.`:`Defeat all 6 Most-Wanted Bosses to claim the Sovereign Pennant.`,noteTone:o?`emerald`:`default`})},X=e=>{let t=x(L,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=y(L,e),a=Math.min(3,Math.max(0,i.dailyCoinPayoutsClaimed)),o=Math.max(0,3-a),s=t.m2Claimed||h(L).includes(`salvage_sonar`),c=t.m4Claimed||p(L);return`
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
    `},Z=e=>{let t=y(L,e),n=t.dailyHotBountyClaimed?null:b(L,e),r=!1,i=w.map(i=>{let a=D(L,i.id,e),o=t.byBoss[i.id]?.bestStarCleared??0,c=C(L,i.id,e),d=t.activeContract?.bossId===i.id,f=!i.isTrainingBoss&&a&&!d&&c<=0&&n===i.id&&!r,p=``,m=``,h=``;a?d?(p=`is-active`,h=`<span class="ui-status-badge is-active cbp-tile-badge" data-cbp-boss-open="${i.id}">${s(`compass`,{size:14})}<span>ACTIVE</span></span>`):c>0?h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${i.id}">${s(`clock`,{size:14})}<span>${P(c)}</span></button>`:f?(r=!0,p=`is-hot`,m=`<span class="cbp-tile-reward-tag">2x REWARDS</span>`,h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-gold" data-cbp-boss-open="${i.id}">HUNT 2x</button>`):h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-emerald" data-cbp-boss-open="${i.id}">TRACK</button>`:(p=`is-locked`,h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${i.id}">${s(`lock`,{size:14})}<span>LOCKED</span></button>`);let g=o>0?l(o,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${u(i.regionLabel)}</span>`;return`
        <article class="cbp-tile ${p}" data-cbp-boss-card="${i.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${F(i.id)}" alt="${u(i.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${u(i.name)}</div>
          <div class="cbp-tile-meta">
            ${o>0?`<span class="cbp-tile-region">${u(i.regionLabel)}</span>`:``}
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
    `},Q=()=>{let e=Date.now();y(L,e);let s=f(L);U.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-head-left">
            <img src="${A}" alt="" class="sp-head-ico" />
            <h2 class="sp-title">CORSAIR BOUNTY PIER</h2>
          </div>
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${O}" alt="" class="sp-wallet-ico" />
              <span>${o(L.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${k}" alt="" class="sp-wallet-ico" />
              <span>${o(s)}</span>
            </div>
          </div>
          <div class="sp-head-controls">
            <button type="button" class="sp-help-btn ui-help-btn" data-sp-help aria-label="Corsair Bounty Pier help"></button>
            <button type="button" class="sp-close-btn ui-close-btn" data-sp-close aria-label="Close Corsair Bounty Pier"></button>
          </div>
        </header>

        ${W?`<div class="cbp-status-line is-${G}" role="status">${u(W)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${Z(e)}
        </div>
      </div>
    `,U.querySelector(`[data-sp-help]`)?.addEventListener(`click`,()=>{n(`most_wanted_bosses`,{force:!0})}),U.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),U.querySelectorAll(`button[data-cbp-milestone]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.cbpMilestone);(t===2||t===4||t===6)&&Y(t)})}),U.querySelector(`[data-cbp-daily-chests]`)?.addEventListener(`click`,()=>{let e=y(L,Date.now()),t=Math.min(3,Math.max(0,e.dailyCoinPayoutsClaimed)),n=Math.max(0,3-t);a({id:`cbp-daily-chests-popup`,title:`DAILY BOSS CHESTS`,subtitle:`${n}/3 AVAILABLE TODAY`,iconUrl:F(`chest_pirate`),badgeText:`FIRST WINS ALWAYS FREE`,rows:[{label:`Rematch Chests Left`,value:`${n}/3 Today`,tone:n>0?`gold`:`default`,symbol:`star`},{label:`First Boss Wins`,value:`Always Free Chest + Flagship or Card`,tone:`emerald`,symbol:`spark`}],note:`First wins on each boss always grant a Free Boss Chest. Rematch Coin payouts and Free Boss Chests refresh daily (3x/day).`,noteTone:`emerald`})}),U.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=_(L,{saveNow:R});!e.ok||!e.trapId||!e.packResult?(W=e.error??`No legacy pack available.`,G=`warn`,Q()):(W=`Legacy pack claimed!`,G=`win`,z?.(),Q(),H&&($(),H({trapId:e.trapId,result:e.packResult})))}),U.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`button[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&(r(`bounty_pier_first_contract`),J(n))})}),U.querySelectorAll(`button[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&(r(`bounty_pier_first_contract`),J(t))})});let c=y(L,e),l=Object.values(c.byBoss).some(e=>(e?.bestStarCleared??0)>0);if(!c.activeContract&&!l&&D(L,`master_shelldon`,e)&&C(L,`master_shelldon`,e)<=0&&!i(`bounty_pier_first_contract`)){let e=U.querySelector(`[data-cbp-boss-card="master_shelldon"] button[data-cbp-boss-open]`);e&&queueMicrotask(()=>{U.open&&e.isConnected&&!i(`bounty_pier_first_contract`)&&t(e,{id:`bounty_pier_first_contract`,gesture:`tap`,label:`START WARM-UP BOSS!`,position:`top`,scopeEl:U})})}},te=e=>{U.isConnected||document.body.appendChild(U),W=``,G=`default`,U.open||U.showModal(),Q()},$=()=>{U.open&&(e(),U.close(),B?.())},ne=c(U,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>U.inert});return{open:te,close:$,refresh:()=>{U.open&&Q()},destroy:()=>{ne(),e(),U.open&&U.close(),U.remove()},isOpen:()=>U.open,getDialog:()=>U}}function R(e){let t=e.onClose,n;return n=L({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{L as createSmugglersPierModal,R as openSmugglersPierModal};