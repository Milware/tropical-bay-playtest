import{ca as e,n as t,r as n}from"./core-catalog-DUGlnOAs.js";import{$n as r,Bi as i,Ui as a,Vi as o,Wi as s}from"./core-base-A8O6NBny.js";import{no as c,sr as l,xo as u}from"./core-sim-BBfe8FFv.js";import{E as d,en as f}from"./core-world-layout-BN87Tqmf.js";import{$ as p,X as m,_t as h,et as g,ft as _,ht as ee,mt as v,nt as y,pt as b,tt as x,ut as S}from"./core-sea-progress-S1ptZREd.js";import{B as C,K as w,W as T,Z as E,ct as D,et as O,it as k,q as A,z as j}from"./core-gameplay-nXPkmXqW.js";var M=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,te=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,F=new URL(new URL(`icon_lantern_smuggler_crab-DrESAoqG.webp`,import.meta.url).href,``+import.meta.url).href,ne=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function I(e){return e===`armory`?`armory`:`bounties`}function re(e){let t=Math.max(0,Math.floor(e));return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,``)}M`:t>=1e4?`${(t/1e3).toFixed(1).replace(/\.0$/,``)}K`:t.toLocaleString(`en-US`)}function L(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function R(e){return d(e)??N}function z(e,t,n,r){let i=j[e];switch(t){case`boss_locked`:{let e=i.unlockBossId?p[i.unlockBossId]:null;return e?`Defeat ${e.name} (${e.regionLabel}) to unlock Blueprint.`:`Boss Blueprint required.`}case`boss_count_locked`:return`Defeat more Most-Wanted Sea Bosses to unlock this tier.`;case`masterwork_locked`:return`Defeat Dread Empress Morgana to unlock Masterwork Lv. 5.`;case`insufficient_coins`:return`Need ${n.toLocaleString(`en-US`)} Coins.`;case`insufficient_crests`:return`Need ${r} Plunder Crests.`;default:return i.counterRole}}function B(d){let{progress:N,saveNow:B,onStateChange:V,onClose:ie,onTrackBounty:H,onOpenStampPack:U}=d,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=I(d.initialTab),K=``,q=`default`,J={},Y=()=>{B(),V?.()},X=e=>{let i=Date.now(),a=S(N,i),o=p[e],s=a.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},l=h(N,e,i),u=_(N,e,i),d=a.activeContract?.bossId===e,f=!a.dailyHotBountyClaimed&&v(N,i)===e,m=ee(N,e,i),g=J[e]&&J[e]<=m?J[e]:a.activeContract?.bossId===e?a.activeContract.starLevel:1,b=o.recommendedCounterWeapons[0]??`broadside_battery`,C=j[b],w=o.firstWinWeaponUnlock?j[o.firstWinWeaponUnlock]:null,T=o.firstWinFleetShipId?c[o.firstWinFleetShipId]:null,E=o.firstWinBossCardId??(o.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),D=E?r[E]:void 0,O=s.kills===0&&T?`${T.name} (+${T.baseCoinsPerHour}/h Fleet) + Free Boss Chest`:s.kills===0&&D?`${D.name} (Boss Supercard) + Free Boss Chest`:s.kills===0&&w?`${w.name} Blueprint + ${o.basePlunderCrests} Crests`:`Free Boss Chest + ${o.basePlunderCrests*(f?2:1)} Crests${f?` (2x HOT!)`:``}`,k=[{label:`BEST COUNTER`,value:C.name,tone:`emerald`,iconUrl:R(C.id)},{label:s.kills===0?`FIRST WIN`:`REWARD`,value:O,tone:`gold`,iconUrl:s.kills===0&&(T||D)?R(o.id):s.kills===0&&w?R(w.id):te},{label:`BEST CLEAR`,value:s.bestStarCleared>0?`${s.bestStarCleared}/3 Stars (${s.kills} Wins)`:`Not defeated yet`,tone:s.bestStarCleared>0?`gold`:`default`,symbol:`star`}],A;if(l&&s.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1-STAR`},{star:2,label:`2-STAR`},{star:3,label:`3-STAR`}]){let n=t.star>m,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ${n?`ui-btn-locked`:g===t.star?`ui-btn-gold`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.textContent=t.label,i.addEventListener(`click`,()=>{J[e]=t.star,X(e)}),r.append(i)}t.append(r),A=t}let M=l?u>0&&!d?`Ready in ${L(u)} (or win 3 sea fights)`:o.summary:o.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${o.requiredTownHall} and ${o.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${o.requiredTownHall} and ${o.regionLabel} access`,P=l?d?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{t(),$(),H?.(e)}}:u>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${L(u)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:`ACCEPT BOUNTY`,variant:`gold`,onClick:()=>{let t=y(N,e,g,Date.now());return t.ok?(K=`Tracking ${o.name} in ${o.regionLabel}!`,q=`win`,Y(),Q(),H&&($(),H(e)),!0):(K=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,q=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},F=d?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(x(N),K=`Abandoned bounty on ${o.name}.`,q=`default`,Y(),Q(),!0)}:void 0;n({id:`cbp-detail-popup`,title:o.name,subtitle:`${o.title}, ${o.regionLabel}`,iconUrl:R(o.id),badgeText:f?`DAILY HOT BOUNTY: 2X CRESTS`:d?`ACTIVE CONTRACT ON SEA`:void 0,stats:[{label:`THREAT`,valueText:`${o.statBars.threat}`,basePct:o.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${o.statBars.armor}`,basePct:o.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${o.statBars.speed}`,basePct:o.statBars.speed,symbol:`wave`}],rows:k,customSectionEl:A,note:M,noteTone:l?d?`emerald`:`default`:`lock`,action:P,secondaryAction:F})},Z=t=>{let r=w(N),i=j[t],a=r.unlocked[t],o=!!a,s=a?a.level:1,c=a?.activeMod??null,l=e(N.boat),u=O(t,s,c,N),d=E(N,t),f=o?Math.min(100,Math.round(i.statBars.damage*(.82+s*.045))):i.statBars.damage,p=o&&s<5?Math.min(100,Math.round(i.statBars.damage*(.82+(s+1)*.045))):f,m=i.statBars.breakPower,h=o&&s<5?Math.min(100,m+6):m,g=i.statBars.cadence,_=o&&s===1?Math.min(100,g+8):g,ee=[{label:t===`broadside_battery`?`AUTO`:`TAP`,value:`${u.tapDamage} DMG, ${u.cooldownSec.toFixed(2)}s CD`,tone:`default`,symbol:`spark`},{label:t===`broadside_battery`?`CRIT ARC`:`HOLD`,value:t===`broadside_battery`?`1.5x Gold Arc (${i.subtitle})`:`${u.holdDamage} DMG, ${i.subtitle}`,tone:`gold`,symbol:`ram_prow`},{label:`CALIBER`,value:`Deck Cannon Lv.${l} (${C[l]})`,tone:`emerald`,symbol:`shield`}],v;if(o&&a){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=s>=3?`TACTICAL MOD (FREE SWITCH)`:`TACTICAL MODS (UNLOCKS AT LV. 3)`,e.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;let o=[{slot:`modA`,name:i.modA.name},{slot:`modB`,name:i.modB.name}];for(let e of o){let n=a.activeMod===e.slot,o=document.createElement(`button`);o.type=`button`,o.className=`cbp-seg-btn ${s<3?`ui-btn-locked`:n?`ui-btn-gold`:`ui-btn-secondary`}`,o.disabled=s<3,o.dataset.modPick=e.slot,o.textContent=e.name.toUpperCase(),o.addEventListener(`click`,()=>{k(N,t,e.slot).ok&&(K=`${i.name}: switched mod to ${e.name}.`,q=`win`,Y(),Q(),Z(t))}),r.append(o)}e.append(r);let c=a.activeMod===`modB`?i.modB:i.modA,l=document.createElement(`div`);l.className=`cbp-detail-mod-desc`,l.textContent=`${c.name}: ${c.shortEffect}`,e.append(l),v=e}let y,b,x=i.counterRole,S=`default`;o?s>=5?(b={label:`MASTERWORK LV. 5`,variant:`active`},x=`Masterwork: ${i.masterworkEffect}`,S=`gold`):d.nextLevel&&(y={id:`cbp-weapon-upgrade-btn`,label:`UPGRADE LV.${d.nextLevel} (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=D(N,t);return e.ok?(K=`${i.name} upgraded to Lv. ${e.newLevel}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(x=z(t,d.lockReason,d.coinsCost,d.crestsCost),S=`lock`)):d.lockReason===`boss_locked`?(x=z(t,d.lockReason,d.coinsCost,d.crestsCost),S=`lock`,y={id:`cbp-weapon-locked-btn`,label:`BLUEPRINT LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1}):(y={id:`cbp-weapon-forge-btn`,label:`FORGE (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=T(N,t);return e.ok?(K=`Forged ${i.name}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(x=z(t,d.lockReason,d.coinsCost,d.crestsCost),S=`lock`)),n({id:`cbp-detail-popup`,title:i.name,subtitle:o?`${i.subtitle}, Lv. ${s}/5`:`${i.subtitle}, Blueprint`,iconUrl:R(i.id),badgeText:o&&s>=4?`WAKE SNAP 50% PRE-CHARGE ACTIVE`:void 0,stats:[{label:`DAMAGE`,valueText:`${u.tapDamage}`,deltaText:o&&s<5?`Lv.${s+1}`:void 0,basePct:f,targetPct:p,symbol:`spark`},{label:`BREAK`,valueText:`${Math.round(i.holdBreakMult*100)}%`,basePct:m,targetPct:h,symbol:`shield`},{label:`CADENCE`,valueText:`${u.cooldownSec.toFixed(2)}s`,basePct:g,targetPct:_,symbol:`clock`}],rows:ee,customSectionEl:v,note:x,noteTone:S,statusBadge:b,action:y})},ae=e=>{let t=b(N,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=S(N,e),a=t.m2Claimed||l(N).includes(`salvage_sonar`),o=t.m4Claimed||f(N,`lantern_smuggler_crab`);return`
      ${i.legacyPendingStampPacks>0?`<div class="cbp-legacy-strip" data-cbp-legacy-strip>
            <div class="cbp-legacy-text">
              <span class="cbp-legacy-title">LEGACY PACKS READY (${i.legacyPendingStampPacks})</span>
            </div>
            <button type="button" class="cbp-legacy-btn ui-btn-gold" data-cbp-claim-legacy>CLAIM LEGACY PACK</button>
          </div>`:``}
      <section class="cbp-milestone-strip" aria-label="Bounty Milestones">
        <div class="cbp-ms-count">
          <span class="cbp-ms-num">${n}/6</span>
          <span class="cbp-ms-lbl">BOUNTIES</span>
        </div>
        <div class="cbp-ms-track-wrap">
          <div class="cbp-ms-bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${n}">
            <div class="cbp-ms-bar-fill" style="width:${r}%"></div>
          </div>
          <div class="cbp-ms-stops">
            <div class="cbp-ms-stop ${n>=2||a?`is-done`:``}" title="2/6: Salvage Sonar Buoy">
              <img src="${P}" alt="Salvage Sonar Buoy" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2</span>
            </div>
            <div class="cbp-ms-stop ${n>=4||o?`is-done`:``}" title="4/6: Lantern Smuggler Crab">
              <img src="${F}" alt="Lantern Smuggler Crab" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4</span>
            </div>
            <div class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" title="6/6: Abyssal Sovereign">
              <img src="${ne}" alt="Abyssal Sovereign" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6</span>
            </div>
          </div>
        </div>
      </section>
    `},oe=e=>{let t=S(N,e),n=t.dailyHotBountyClaimed?null:v(N,e),r=g.map(r=>{let a=h(N,r.id,e),c=t.byBoss[r.id]?.bestStarCleared??0,l=_(N,r.id,e),u=t.activeContract?.bossId===r.id,d=a&&n===r.id,f=`TRACK`,p=`ui-btn-emerald`,m=``;a?u?(f=`ACTIVE`,p=`ui-btn-gold`,m=`is-active`):l>0?(f=`${o(`clock`,{size:14})}<span>${L(l)}</span>`,p=`ui-btn-secondary`):d&&(f=`HOT!`,p=`ui-btn-gold`,m=`is-hot`):(f=`${o(`lock`,{size:14})}<span>LOCKED</span>`,p=`ui-btn-locked`,m=`is-locked`);let g=c>0?i(c,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${s(r.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${r.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(r.id)}" alt="${s(r.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${s(r.name)}</div>
          <div class="cbp-tile-meta">
            ${c>0?`<span class="cbp-tile-region">${s(r.regionLabel)}</span>`:``}
            ${g}
          </div>
          <button type="button" class="cbp-tile-cta ${p}" data-cbp-boss-open="${r.id}">${f}</button>
        </article>
      `}).join(``);return`
      ${ae(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${r}
      </section>
    `},se=()=>{let t=w(N),n=A(),r=j.broadside_battery,i=e(N.boat),a=C[i];return`
      
      <section class="cbp-loadout-strip" aria-label="Equipped Boat Weapon">
        <button type="button" class="cbp-slot-card is-slot1" data-cbp-weapon-open="broadside_battery">
          <img src="${R(`broadside_battery`)}" alt="${s(r.name)}" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">ACTIVE CANNON</span>
            <span class="cbp-slot-name">${s(r.name)}</span>
          </div>
        </button>
      </section>
      <div class="cbp-caliber-line">
        ${o(`shield`,{size:15})}
        <span>DECK CANNON LV.${i} CALIBER ${a}</span>
      </div>
    
      <section class="cbp-grid-2x3" aria-label="Boat Weapons Armory">
        ${n.map(e=>{let n=t.unlocked[e.id],r=E(N,e.id),i=e.subtitle,a=`EQUIPPED`,o=`ui-btn-emerald`;if(n){let t=n.level>=3?n.activeMod===`modB`?e.modB.name:e.modA.name:e.subtitle;i=`Lv.${n.level}/5, ${t}`,r.canPerform?(a=`UPGRADE`,o=`ui-btn-gold`):(a=n.level>=5?`MAXED`:`ACTIVE`,o=`ui-btn-emerald`)}return`
        <article class="cbp-tile is-equipped" data-cbp-weapon-card="${e.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(e.id)}" alt="${s(e.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${s(e.name)}</div>
          <div class="cbp-tile-meta">
            <span class="cbp-tile-sub">${s(i)}</span>
          </div>
          <button type="button" class="cbp-tile-cta ${o}" data-cbp-weapon-open="${e.id}">${a}</button>
        </article>
      `}).join(``)}
      </section>
    `},Q=()=>{let e=Date.now();S(N,e),w(N);let t=u(N);W.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${M}" alt="" class="sp-wallet-ico" />
              <span>${re(N.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${te}" alt="" class="sp-wallet-ico" />
              <span>${t}</span>
            </div>
          </div>
          <div class="sp-title-wrap">
            <h2 class="sp-title">CORSAIR BOUNTY PIER</h2>
          </div>
          <button type="button" class="sp-close-btn ui-close-btn" data-sp-close aria-label="Close Corsair Bounty Pier">X</button>
        </header>

        <nav class="sp-tabs" role="tablist" aria-label="Corsair Bounty Pier Sections">
          <button type="button" role="tab" class="sp-tab ${G===`bounties`?`is-active`:``}" aria-selected="${G===`bounties`}" data-sp-tab="bounties">MOST WANTED</button>
          <button type="button" role="tab" class="sp-tab ${G===`armory`?`is-active`:``}" aria-selected="${G===`armory`}" data-sp-tab="armory">ARMORY</button>
        </nav>

        ${K?`<div class="cbp-status-line is-${q}" role="status">${s(K)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${G===`bounties`?oe(e):se()}
        </div>
      </div>
    `,W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelectorAll(`[data-sp-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.spTab;t&&t!==G&&(G=t,K=``,Q())})}),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=m(N,{saveNow:B});!e.ok||!e.trapId||!e.packResult?(K=e.error??`No legacy pack available.`,q=`warn`,Q()):(K=`Legacy pack claimed!`,q=`win`,V?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&X(n)})}),W.querySelectorAll(`[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&X(t)})}),W.querySelectorAll(`[data-cbp-weapon-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-weapon-open]`))return;let n=e.dataset.cbpWeaponCard;n&&Z(n)})}),W.querySelectorAll(`[data-cbp-weapon-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpWeaponOpen;t&&Z(t)})})},ce=e=>{W.isConnected||document.body.appendChild(W),e&&(G=I(e)),K=``,q=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(t(),W.close(),ie?.())},le=a(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:ce,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{le(),t(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function V(e){let t=e.onClose,n;return n=B({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{B as createSmugglersPierModal,V as openSmugglersPierModal};