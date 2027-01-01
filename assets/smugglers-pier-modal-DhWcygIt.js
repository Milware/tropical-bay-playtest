import{C as e,Qr as t,Ta as n,dt as r,hi as i,ni as a,ri as o,w as s}from"./core-catalog-DgYNDopV.js";import{Di as c,Hi as l,Ki as u,Vi as d,qi as f,ri as p}from"./core-base-Ds_gR5gR.js";import{Dn as m,Jn as h,aa as g,wa as _}from"./core-sim-DrP_ucAc.js";import{D as v}from"./core-world-layout-CEOaQ8U2.js";import{$ as y,_t as b,at as x,bt as S,gt as C,ht as w,it as T,nt as ee,pt as E,rt as D,vt as O}from"./core-sea-progress-CFbAOCqZ.js";import{L as k}from"./core-gameplay-EqyLavce.js";var A=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,j=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,M=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`icon_corsair_ironclad_rig-CQ9Z5r9B.webp`,import.meta.url).href,``+import.meta.url).href,F=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function I(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function L(e){return v(e)??M}function R(e){return e.replace(/\bP2\b/g,`Phase 2`).replace(/\bSmuggler\b/gi,`Bounty`)}function z(v){let{progress:z,saveNow:B,onStateChange:V,onClose:H,onTrackBounty:U,onOpenStampPack:W}=v,G=document.createElement(`dialog`);G.id=`smugglers-pier-dialog`,G.className=`sp-dialog`,G.setAttribute(`aria-label`,`Corsair Bounty Pier`);let K=``,q=`default`,J={},Y=()=>{B(),V?.()},X=t=>{let i=Date.now(),a=E(z,i),o=ee[t],l=a.byBoss[t]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},u=S(z,t,i),f=w(z,t,i),m=a.activeContract?.bossId===t,h=!a.dailyHotBountyClaimed&&b(z,i)===t,_=O(z,t,i),v=J[t]&&J[t]<=_?J[t]:a.activeContract?.bossId===t?a.activeContract.starLevel:1,y=o.firstWinWeaponUnlock?k[o.firstWinWeaponUnlock]:null,C=o.firstWinFleetShipId?g[o.firstWinFleetShipId]:null,D=o.firstWinBossCardId??(o.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),A=D?p[D]:void 0,M=l.kills===0&&C?`${C.name} (+${c(C.baseCoinsPerHour)}/H) + Boss Chest`:l.kills===0&&A?`${A.name} + Boss Chest`:l.kills===0&&y?`${y.name} Blueprint + ${o.basePlunderCrests}`:`Free Boss Chest + ${o.basePlunderCrests*(h?2:1)}${h?` (2x REWARDS)`:``}`,N=[{label:l.kills===0?`FIRST WIN`:`REWARD`,value:M,tone:`gold`,iconUrl:l.kills===0&&(C||A)?L(o.id):l.kills===0&&y?L(y.id):j},{label:`BEST CLEAR`,value:l.bestStarCleared>0?`${l.bestStarCleared}/3 Stars (${l.kills} Wins)`:`Not defeated yet`,tone:l.bestStarCleared>0?`gold`:`default`,symbol:`star`}],P;if(u&&l.kills>0){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,e.append(n);let i=document.createElement(`div`);i.className=`cbp-detail-toggle-row`;for(let e of[{star:1,label:`1`},{star:2,label:`2`},{star:3,label:`3`}]){let n=e.star>_,a=document.createElement(`button`);a.type=`button`,a.className=`cbp-seg-btn ui-btn ${n?`ui-btn-locked`:v===e.star?`ui-btn-secondary is-selected`:`ui-btn-secondary`}`,a.disabled=n,a.dataset.starPick=String(e.star),a.setAttribute(`aria-pressed`,String(v===e.star)),a.innerHTML=d(e.star,{size:14}),a.addEventListener(`click`,()=>{r.playUiSound(`tab`),J[t]=e.star,X(t)}),i.append(a)}e.append(i),P=e}let F=n(z.boat),B=u?F?f>0&&!m?`Ready in ${I(f)} (or win 3 sea fights)`:R(o.summary):`Requires Deck Cannon Lv. 1 on Sport Fisher or larger (Boat Yard)`:o.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${o.requiredTownHall} and ${o.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${o.requiredTownHall} and ${o.regionLabel} access`,V=u?F?m?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{r.playUiSound(`click`),e(),$(),U?.(t)}}:f>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${I(f)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:h?`HUNT 2x`:`ACCEPT BOUNTY`,variant:h?`gold`:`emerald`,onClick:()=>{let e=x(z,t,v,Date.now());return e.ok?(r.playLeagueEvent(`boss_intro`),K=`Tracking ${o.name} in ${o.regionLabel}!`,q=`win`,Y(),Q(),U&&($(),U(t)),!0):(r.playUiSound(`locked`),K=e.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,q=`warn`,Q(),!1)}}:{id:`cbp-boss-cannon-locked-btn`,label:`NEED DECK CANNON`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},H=m?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(r.playUiSound(`click`),T(z),K=`Abandoned bounty on ${o.name}.`,q=`default`,Y(),Q(),!0)}:void 0;s({id:`cbp-detail-popup`,title:o.name,subtitle:`${o.title}, ${o.regionLabel}`,iconUrl:L(o.id),badgeText:h?`2x REWARDS TODAY`:m?`ACTIVE CONTRACT`:void 0,stats:[{label:`THREAT`,valueText:`${o.statBars.threat}`,basePct:o.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${o.statBars.armor}`,basePct:o.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${o.statBars.speed}`,basePct:o.statBars.speed,symbol:`wave`}],rows:N,customSectionEl:P,note:B,noteTone:!u||!F?`lock`:m?`emerald`:`default`,action:V,secondaryAction:H})},Z=e=>{let t=C(z,Date.now()),n=t.defeatedCount,r=t.m2Claimed||h(z).includes(`salvage_sonar`),i=t.m4Claimed||m(z),a=n>=6||t.abyssalSovereignUnlocked;if(e===2){let e=n>=2||r;s({id:`cbp-milestone-popup`,title:`Salvage Sonar Buoy`,subtitle:`2/6 BOUNTY MILESTONE`,iconUrl:N,badgeText:e?`UNLOCKED`:`${Math.min(2,n)}/2 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(2,n)}/2 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Salvage Sonar Buoy Bobber`,tone:`gold`,symbol:`spark`},{label:`Effect`,value:`+0.55s Green Zone & Ring 4 Overcharge dive`,tone:`emerald`,symbol:`wave`}],note:e?`Unlocked! Equip Salvage Sonar Buoy in Bag & Loadout.`:`Defeat ${Math.max(1,2-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else if(e===4){let e=n>=4||i;s({id:`cbp-milestone-popup`,title:`Corsair Ironclad Rig`,subtitle:`4/6 BOUNTY MILESTONE`,iconUrl:P,badgeText:e?`UNLOCKED`:`${Math.min(4,n)}/4 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(4,n)}/4 Most-Wanted Bosses`,tone:e?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Corsair Ironclad Rig`,tone:`gold`,symbol:`shield`},{label:`Effect`,value:`-12% Sea Damage & -15% Wake Boost CD`,tone:`emerald`,symbol:`shield`}],note:e?`Active automatically on all your boats in sea combat.`:`Defeat ${Math.max(1,4-n)} more unique Most-Wanted Bosses to unlock.`,noteTone:e?`emerald`:`default`})}else s({id:`cbp-milestone-popup`,title:`Abyssal Sovereign`,subtitle:`6/6 BOUNTY MILESTONE`,iconUrl:F,badgeText:a?`UNLOCKED`:`${Math.min(6,n)}/6 BOSSES`,rows:[{label:`Progress`,value:`${Math.min(6,n)}/6 Most-Wanted Bosses`,tone:a?`emerald`:`gold`,symbol:`star`},{label:`Reward`,value:`Abyssal Sovereign Pennant & Gold Hull Trim`,tone:`gold`,symbol:`star`},{label:`Effect`,value:`Prestige sovereign pennant & gold trim on your fleet`,tone:`emerald`,symbol:`spark`}],note:a?`Unlocked! Sovereign pennant and gold trim fly on your boats.`:`Defeat all 6 Most-Wanted Bosses to claim the Sovereign Pennant.`,noteTone:a?`emerald`:`default`})},te=e=>{let t=C(z,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=E(z,e),a=Math.min(3,Math.max(0,i.dailyCoinPayoutsClaimed)),o=Math.max(0,3-a),s=t.m2Claimed||h(z).includes(`salvage_sonar`),c=t.m4Claimed||m(z);return`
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
              <img src="${N}" alt="" aria-hidden="true" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2/6</span>
            </button>
            <button type="button" class="cbp-ms-stop ${n>=4||c?`is-done`:``}" data-cbp-milestone="4" aria-label="4 of 6 Milestone: Corsair Ironclad Rig">
              <img src="${P}" alt="" aria-hidden="true" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4/6</span>
            </button>
            <button type="button" class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" data-cbp-milestone="6" aria-label="6 of 6 Milestone: Abyssal Sovereign">
              <img src="${F}" alt="" aria-hidden="true" class="cbp-ms-ico" />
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
    `},ne=e=>{let t=E(z,e),r=n(z.boat),i=t.dailyHotBountyClaimed?null:b(z,e),a=!1,o=D.map(n=>{let o=S(z,n.id,e),s=t.byBoss[n.id]?.bestStarCleared??0,c=w(z,n.id,e),u=t.activeContract?.bossId===n.id,p=!n.isTrainingBoss&&o&&r&&!u&&c<=0&&i===n.id&&!a,m=``,h=``,g=``;o?u?(m=`is-active`,g=`<span class="ui-status-badge is-active cbp-tile-badge" data-cbp-boss-open="${n.id}">${l(`compass`,{size:14})}<span>ACTIVE</span></span>`):r?c>0?g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${n.id}">${l(`clock`,{size:14})}<span>${I(c)}</span></button>`:p?(a=!0,m=`is-hot`,h=`<span class="cbp-tile-reward-tag">2x REWARDS</span>`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-gold" data-cbp-boss-open="${n.id}">HUNT 2x</button>`):g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-emerald" data-cbp-boss-open="${n.id}">TRACK</button>`:(m=`is-locked`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${n.id}">${l(`lock`,{size:14})}<span>NEED CANNON</span></button>`):(m=`is-locked`,g=`<button type="button" class="cbp-tile-cta ui-btn ui-btn-locked" data-cbp-boss-open="${n.id}">${l(`lock`,{size:14})}<span>LOCKED</span></button>`);let _=s>0?d(s,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${f(n.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${n.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${L(n.id)}" alt="${f(n.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${f(n.name)}</div>
          <div class="cbp-tile-meta">
            ${s>0?`<span class="cbp-tile-region">${f(n.regionLabel)}</span>`:``}
            ${_}
            ${h}
          </div>
          ${g}
        </article>
      `}).join(``);return`
      ${te(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${o}
      </section>
    `},Q=()=>{let e=Date.now();E(z,e);let l=_(z);G.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-head-left">
            <img src="${M}" alt="" class="sp-head-ico" />
            <h2 class="sp-title">CORSAIR BOUNTY PIER</h2>
          </div>
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${A}" alt="" class="sp-wallet-ico" />
              <span>${c(z.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${j}" alt="" class="sp-wallet-ico" />
              <span>${c(l)}</span>
            </div>
          </div>
          <div class="sp-head-controls">
            <button type="button" class="sp-help-btn ui-help-btn" data-sp-help aria-label="Corsair Bounty Pier help"></button>
            <button type="button" class="sp-close-btn ui-close-btn" data-sp-close aria-label="Close Corsair Bounty Pier"></button>
          </div>
        </header>

        ${K?`<div class="cbp-status-line is-${q}" role="status">${f(K)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${ne(e)}
        </div>
      </div>
    `,G.querySelector(`[data-sp-help]`)?.addEventListener(`click`,()=>{r.playUiSound(`click`),i(`most_wanted_bosses`,{force:!0})}),G.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),G.querySelectorAll(`button[data-cbp-milestone]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.cbpMilestone);(t===2||t===4||t===6)&&(r.playUiSound(`click`),Z(t))})}),G.querySelector(`[data-cbp-daily-chests]`)?.addEventListener(`click`,()=>{r.playUiSound(`click`);let e=E(z,Date.now()),t=Math.min(3,Math.max(0,e.dailyCoinPayoutsClaimed)),n=Math.max(0,3-t);s({id:`cbp-daily-chests-popup`,title:`DAILY BOSS CHESTS`,subtitle:`${n}/3 AVAILABLE TODAY`,iconUrl:L(`chest_pirate`),badgeText:`FIRST WINS ALWAYS FREE`,rows:[{label:`Rematch Chests Left`,value:`${n}/3 Today`,tone:n>0?`gold`:`default`,symbol:`star`},{label:`First Boss Wins`,value:`Always Free Chest + Flagship or Card`,tone:`emerald`,symbol:`spark`}],note:`First wins on each boss always grant a Free Boss Chest. Rematch Coin payouts and Free Boss Chests refresh daily (3x/day).`,noteTone:`emerald`})}),G.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=y(z,{saveNow:B});!e.ok||!e.trapId||!e.packResult?(r.playUiSound(`locked`),K=e.error??`No legacy pack available.`,q=`warn`,Q()):(r.playChestEvent(`standard`),K=`Legacy pack claimed!`,q=`win`,V?.(),Q(),W&&($(),W({trapId:e.trapId,result:e.packResult})))}),G.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`button[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&(r.playUiSound(`click`),o(`bounty_pier_first_contract`),X(n))})}),G.querySelectorAll(`button[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&(r.playUiSound(`click`),o(`bounty_pier_first_contract`),X(t))})});let u=E(z,e),d=Object.values(u.byBoss).some(e=>(e?.bestStarCleared??0)>0);if(!u.activeContract&&!d&&n(z.boat)&&S(z,`master_shelldon`,e)&&w(z,`master_shelldon`,e)<=0&&!a(`bounty_pier_first_contract`)){let e=G.querySelector(`[data-cbp-boss-card="master_shelldon"] button[data-cbp-boss-open]`);e&&queueMicrotask(()=>{G.open&&e.isConnected&&!a(`bounty_pier_first_contract`)&&t(e,{id:`bounty_pier_first_contract`,gesture:`tap`,label:`START WARM-UP BOSS!`,position:`top`,scopeEl:G})})}},re=e=>{G.isConnected||document.body.appendChild(G),K=``,q=`default`,G.open||(G.showModal(),r.playUiSound(`open`)),Q()},$=()=>{G.open&&(r.playUiSound(`close`),e(),G.close(),H?.())},ie=u(G,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>G.inert});return{open:re,close:$,refresh:()=>{G.open&&Q()},destroy:()=>{ie(),e(),G.open&&G.close(),G.remove()},isOpen:()=>G.open,getDialog:()=>G}}function B(e){let t=e.onClose,n;return n=z({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{z as createSmugglersPierModal,B as openSmugglersPierModal};