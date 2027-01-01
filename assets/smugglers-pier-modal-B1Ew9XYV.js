import{Ar as e,Fr as t,Kr as n,Pr as r,n as i,r as a}from"./core-catalog-BSOX7Upt.js";import{Di as o,Hi as s,Ki as c,Vi as l,qi as u,ri as d}from"./core-base-u3aNfGpI.js";import{Ca as f,Kn as p,Tn as m,ia as h}from"./core-sim-CUn8O2JV.js";import{D as g}from"./core-world-layout-BVzJ2gnt.js";import{$ as _,X as v,_t as y,et as b,ft as x,ht as S,mt as C,nt as w,pt as T,tt as E,ut as D}from"./core-sea-progress-Bdxj_1tB.js";import{L as O}from"./core-gameplay-DUAFzbyN.js";var k=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,A=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,j=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,M=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`icon_corsair_ironclad_rig-CQ9Z5r9B.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function F(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function I(e){return g(e)??j}function L(e){return e.replace(/\bP2\b/g,`Phase 2`).replace(/\bSmuggler\b/gi,`Bounty`)}function R(g){let{progress:R,saveNow:z,onStateChange:B,onClose:V,onTrackBounty:H,onOpenStampPack:U}=g,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=``,K=`default`,q={},J=()=>{z(),B?.()},Y=e=>{let t=Date.now(),n=D(R,t),r=_[e],s=n.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},c=y(R,e,t),u=x(R,e,t),f=n.activeContract?.bossId===e,p=!n.dailyHotBountyClaimed&&C(R,t)===e,m=S(R,e,t),g=q[e]&&q[e]<=m?q[e]:n.activeContract?.bossId===e?n.activeContract.starLevel:1,v=r.firstWinWeaponUnlock?O[r.firstWinWeaponUnlock]:null,b=r.firstWinFleetShipId?h[r.firstWinFleetShipId]:null,T=r.firstWinBossCardId??(r.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),k=T?d[T]:void 0,j=s.kills===0&&b?`${b.name} (+${o(b.baseCoinsPerHour)}/H) + Boss Chest`:s.kills===0&&k?`${k.name} + Boss Chest`:s.kills===0&&v?`${v.name} Blueprint + ${r.basePlunderCrests}`:`Free Boss Chest + ${r.basePlunderCrests*(p?2:1)}${p?` (2x REWARDS)`:``}`,M=[{label:s.kills===0?`FIRST WIN`:`REWARD`,value:j,tone:`gold`,iconUrl:s.kills===0&&(b||k)?I(r.id):s.kills===0&&v?I(v.id):A},{label:`BEST CLEAR`,value:s.bestStarCleared>0?`${s.bestStarCleared}/3 Stars (${s.kills} Wins)`:`Not defeated yet`,tone:s.bestStarCleared>0?`gold`:`default`,symbol:`star`}],N;if(c&&s.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1`},{star:2,label:`2`},{star:3,label:`3`}]){let n=t.star>m,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ui-btn ${n?`ui-btn-locked`:g===t.star?`ui-btn-secondary is-selected`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.setAttribute(`aria-pressed`,String(g===t.star)),i.innerHTML=l(t.star,{size:14}),i.addEventListener(`click`,()=>{q[e]=t.star,Y(e)}),r.append(i)}t.append(r),N=t}let P=c?u>0&&!f?`Ready in ${F(u)} (or win 3 sea fights)`:L(r.summary):r.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${r.requiredTownHall} and ${r.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${r.requiredTownHall} and ${r.regionLabel} access`,z=c?f?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{i(),$(),H?.(e)}}:u>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${F(u)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:p?`HUNT 2x`:`ACCEPT BOUNTY`,variant:p?`gold`:`emerald`,onClick:()=>{let t=w(R,e,g,Date.now());return t.ok?(G=`Tracking ${r.name} in ${r.regionLabel}!`,K=`win`,J(),Q(),H&&($(),H(e)),!0):(G=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,K=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},B=f?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(E(R),G=`Abandoned bounty on ${r.name}.`,K=`default`,J(),Q(),!0)}:void 0;a({id:`cbp-detail-popup`,title:r.name,subtitle:`${r.title}, ${r.regionLabel}`,iconUrl:I(r.id),badgeText:p?`2x REWARDS TODAY`:f?`ACTIVE CONTRACT`:void 0,stats:[{label:`THREAT`,valueText:`${r.statBars.threat}`,basePct:r.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${r.statBars.armor}`,basePct:r.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${r.statBars.speed}`,basePct:r.statBars.speed,symbol:`wave`}],rows:M,customSectionEl:N,note:P,noteTone:c?f?`emerald`:`default`:`lock`,action:z,secondaryAction:B})},X=e=>{let t=T(R,Date.now()),n=t.defeatedCount,r=t.m2Claimed||p(R).includes(`salvage_sonar`),i=t.m4Claimed||m(R),o=n>=6||t.abyssalSovereignUnlocked;if(e===2){let e=n>=2||r;a({id:`cbp-milestone-popup`,title:`Salvage Sonar Buoy`,subtitle:`2/6 BOUNTY MILESTONE`,iconUrl:M,badgeText:e?`UNLOCKED`:`${Math.min(2,n)}/2 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(2,n)}/2 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Salvage Sonar Buoy Bobber`,tone:`gold`,symbol:`spark`},{label:`Effect`,value:`+0.55s Green Zone & Ring 4 Overcharge dive`,tone:`emerald`,symbol:`wave`}],note:e?`Unlocked! Equip Salvage Sonar Buoy in Bag & Loadout.`:`Defeat ${Math.max(1,2-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else if(e===4){let e=n>=4||i;a({id:`cbp-milestone-popup`,title:`Corsair Ironclad Rig`,subtitle:`4/6 BOUNTY MILESTONE`,iconUrl:N,badgeText:e?`UNLOCKED`:`${Math.min(4,n)}/4 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(4,n)}/4 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Corsair Ironclad Rig`,tone:`gold`,symbol:`shield`},{label:`Effect`,value:`-12% Sea Damage & -15% Wake Boost CD`,tone:`emerald`,symbol:`shield`}],note:e?`Active automatically on all your boats in sea combat.`:`Defeat ${Math.max(1,4-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else a({id:`cbp-milestone-popup`,title:`Abyssal Sovereign`,subtitle:`6/6 BOUNTY MILESTONE`,iconUrl:P,badgeText:o?`UNLOCKED`:`${Math.min(6,n)}/6 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(6,n)}/6 Most-Wanted Bosses`,tone:o?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Abyssal Sovereign Pennant & Gold Hull Trim`,tone:`gold`,symbol:`star`},{label:`Effect`,value:`Prestige sovereign pennant & gold trim on your fleet`,tone:`emerald`,symbol:`spark`}],note:o?`Unlocked! Sovereign pennant and gold trim fly on your boats.`:`Defeat all 6 Most-Wanted Bosses to claim the Sovereign Pennant.`,noteTone:o?`emerald`:`default`})},Z=e=>{let t=T(R,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=D(R,e),a=Math.min(3,Math.max(0,i.dailyCoinPayoutsClaimed)),o=Math.max(0,3-a),s=t.m2Claimed||p(R).includes(`salvage_sonar`),c=t.m4Claimed||m(R);return`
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
              <img src="${M}" alt="" aria-hidden="true" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2/6</span>
            </button>
            <button type="button" class="cbp-ms-stop ${n>=4||c?`is-done`:``}" data-cbp-milestone="4" aria-label="4 of 6 Milestone: Corsair Ironclad Rig">
              <img src="${N}" alt="" aria-hidden="true" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4/6</span>
            </button>
            <button type="button" class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" data-cbp-milestone="6" aria-label="6 of 6 Milestone: Abyssal Sovereign">
              <img src="${P}" alt="" aria-hidden="true" class="cbp-ms-ico" />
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
    `},ee=e=>{let t=D(R,e),n=t.dailyHotBountyClaimed?null:C(R,e),r=!1,i=b.map(i=>{let a=y(R,i.id,e),o=t.byBoss[i.id]?.bestStarCleared??0,c=x(R,i.id,e),d=t.activeContract?.bossId===i.id,f=!i.isTrainingBoss&&a&&!d&&c<=0&&n===i.id&&!r,p=``,m=``,h=``;a?d?(p=`is-active`,h=`<span class="ui-status-badge is-active cbp-tile-badge" data-cbp-boss-open="${i.id}">${s(`compass`,{size:14})}<span>ACTIVE</span></span>`):c>0?h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${i.id}">${s(`clock`,{size:14})}<span>${F(c)}</span></button>`:f?(r=!0,p=`is-hot`,m=`<span class="cbp-tile-reward-tag">2x REWARDS</span>`,h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-gold" data-cbp-boss-open="${i.id}">HUNT 2x</button>`):h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-emerald" data-cbp-boss-open="${i.id}">TRACK</button>`:(p=`is-locked`,h=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${i.id}">${s(`lock`,{size:14})}<span>LOCKED</span></button>`);let g=o>0?l(o,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${u(i.regionLabel)}</span>`;return`
        <article class="cbp-tile ${p}" data-cbp-boss-card="${i.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${I(i.id)}" alt="${u(i.name)}" class="cbp-tile-art" />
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
      ${Z(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${i}
      </section>
    `},Q=()=>{let i=Date.now();D(R,i);let s=f(R);W.innerHTML=`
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
              <span>${o(s)}</span>
            </div>
          </div>
          <div class="sp-head-controls">
            <button type="button" class="sp-help-btn ui-help-btn" data-sp-help aria-label="Corsair Bounty Pier help"></button>
            <button type="button" class="sp-close-btn ui-close-btn" data-sp-close aria-label="Close Corsair Bounty Pier"></button>
          </div>
        </header>

        ${G?`<div class="cbp-status-line is-${K}" role="status">${u(G)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${ee(i)}
        </div>
      </div>
    `,W.querySelector(`[data-sp-help]`)?.addEventListener(`click`,()=>{n(`most_wanted_bosses`,{force:!0})}),W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelectorAll(`button[data-cbp-milestone]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.cbpMilestone);(t===2||t===4||t===6)&&X(t)})}),W.querySelector(`[data-cbp-daily-chests]`)?.addEventListener(`click`,()=>{let e=D(R,Date.now()),t=Math.min(3,Math.max(0,e.dailyCoinPayoutsClaimed)),n=Math.max(0,3-t);a({id:`cbp-daily-chests-popup`,title:`DAILY BOSS CHESTS`,subtitle:`${n}/3 AVAILABLE TODAY`,iconUrl:I(`chest_pirate`),badgeText:`FIRST WINS ALWAYS FREE`,rows:[{label:`Rematch Chests Left`,value:`${n}/3 Today`,tone:n>0?`gold`:`default`,symbol:`star`},{label:`First Boss Wins`,value:`Always Free Chest + Flagship or Card`,tone:`emerald`,symbol:`spark`}],note:`First wins on each boss always grant a Free Boss Chest. Rematch Coin payouts and Free Boss Chests refresh daily (3x/day).`,noteTone:`emerald`})}),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=v(R,{saveNow:z});!e.ok||!e.trapId||!e.packResult?(G=e.error??`No legacy pack available.`,K=`warn`,Q()):(G=`Legacy pack claimed!`,K=`win`,B?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,n=>{if(n.target?.closest(`button[data-cbp-boss-open]`))return;let r=e.dataset.cbpBossCard;r&&(t(`bounty_pier_first_contract`),Y(r))})}),W.querySelectorAll(`button[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.cbpBossOpen;n&&(t(`bounty_pier_first_contract`),Y(n))})});let c=D(R,i),l=Object.values(c.byBoss).some(e=>(e?.bestStarCleared??0)>0);if(!c.activeContract&&!l&&y(R,`master_shelldon`,i)&&x(R,`master_shelldon`,i)<=0&&!r(`bounty_pier_first_contract`)){let t=W.querySelector(`[data-cbp-boss-card="master_shelldon"] button[data-cbp-boss-open]`);t&&queueMicrotask(()=>{W.open&&t.isConnected&&!r(`bounty_pier_first_contract`)&&e(t,{id:`bounty_pier_first_contract`,gesture:`tap`,label:`START WARM-UP BOSS!`,position:`top`,scopeEl:W})})}},te=e=>{W.isConnected||document.body.appendChild(W),G=``,K=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(i(),W.close(),V?.())},ne=c(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:te,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{ne(),i(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function z(e){let t=e.onClose,n;return n=R({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{R as createSmugglersPierModal,z as openSmugglersPierModal};