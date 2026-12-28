import{Dt as e}from"./catalog-BNcEI6Ef.js";import{v as t,y as n}from"./overlays-iuuFE7NW.js";import{Ap as r,Dp as i,Ep as a,Kd as o,Yc as s,Zu as c,fi as l,kp as u,ml as d}from"./island-BlLV8LH1.js";import{$ as f,G as p,J as m,K as h,Q as g,W as _,Wt as v,X as y,Z as b,at as x,ct as S,et as C,it as w,lt as T,nt as E,ot as D,q as O,rt as k,st as A,tt as j,ut as M}from"./index-BvE4JNCN.js";var N=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,F=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,I=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,ee=new URL(new URL(`icon_lantern_smuggler_crab-DrESAoqG.webp`,import.meta.url).href,``+import.meta.url).href,te=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function ne(e){return e===`armory`?`armory`:`bounties`}function re(e){let t=Math.max(0,Math.floor(e));return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,``)}M`:t>=1e4?`${(t/1e3).toFixed(1).replace(/\.0$/,``)}K`:t.toLocaleString(`en-US`)}function L(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function R(e){return v(e)??F}function z(e,t,n,r){let i=_[e];switch(t){case`boss_locked`:{let e=i.unlockBossId?j[i.unlockBossId]:null;return e?`Defeat ${e.name} (${e.regionLabel}) to unlock Blueprint.`:`Boss Blueprint required.`}case`boss_count_locked`:return`Defeat more Most-Wanted Sea Bosses to unlock this tier.`;case`masterwork_locked`:return`Defeat Dread Empress Morgana to unlock Masterwork Lv. 5.`;case`insufficient_coins`:return`Need ${n.toLocaleString(`en-US`)} Coins.`;case`insufficient_crests`:return`Need ${r} Plunder Crests.`;default:return i.counterRole}}function B(v){let{progress:F,saveNow:B,onStateChange:V,onClose:ie,onTrackBounty:H,onOpenStampPack:U}=v,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=ne(v.initialTab),K=``,q=`default`,J={},Y=()=>{B(),V?.()},X=e=>{let r=Date.now(),i=x(F,r),a=j[e],c=i.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},l=M(F,e,r),u=D(F,e,r),d=i.activeContract?.bossId===e,f=!i.dailyHotBountyClaimed&&S(F,r)===e,p=T(F,e,r),m=J[e]&&J[e]<=p?J[e]:i.activeContract?.bossId===e?i.activeContract.starLevel:1,h=a.recommendedCounterWeapons[0]??`broadside_battery`,g=_[h],v=a.firstWinWeaponUnlock?_[a.firstWinWeaponUnlock]:null,y=a.firstWinFleetShipId?s[a.firstWinFleetShipId]:null,b=a.firstWinBossCardId??(a.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),C=b?o[b]:void 0,E=c.kills===0&&y?`${y.name} (+${y.baseCoinsPerHour}/h Fleet) + Free Boss Chest`:c.kills===0&&C?`${C.name} (Boss Supercard) + Free Boss Chest`:c.kills===0&&v?`${v.name} Blueprint + ${a.basePlunderCrests} Crests`:`Free Boss Chest + ${a.basePlunderCrests*(f?2:1)} Crests${f?` (2x HOT!)`:``}`,O=[{label:`BEST COUNTER`,value:g.name,tone:`emerald`,iconUrl:R(g.id)},{label:c.kills===0?`FIRST WIN`:`REWARD`,value:E,tone:`gold`,iconUrl:c.kills===0&&(y||C)?R(a.id):c.kills===0&&v?R(v.id):P},{label:`BEST CLEAR`,value:c.bestStarCleared>0?`${c.bestStarCleared}/3 Stars (${c.kills} Wins)`:`Not defeated yet`,tone:c.bestStarCleared>0?`gold`:`default`,symbol:`star`}],A;if(l&&c.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1-STAR`},{star:2,label:`2-STAR`},{star:3,label:`3-STAR`}]){let n=t.star>p,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ${n?`ui-btn-locked`:m===t.star?`ui-btn-gold`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.textContent=t.label,i.addEventListener(`click`,()=>{J[e]=t.star,X(e)}),r.append(i)}t.append(r),A=t}let N=l?u>0&&!d?`Ready in ${L(u)} (or win 3 sea fights)`:a.summary:a.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.regionLabel} access`,I=l?d?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{t(),$(),H?.(e)}}:u>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${L(u)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:`ACCEPT BOUNTY`,variant:`gold`,onClick:()=>{let t=w(F,e,m,Date.now());return t.ok?(K=`Tracking ${a.name} in ${a.regionLabel}!`,q=`win`,Y(),Q(),H&&($(),H(e)),!0):(K=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,q=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},ee=d?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(k(F),K=`Abandoned bounty on ${a.name}.`,q=`default`,Y(),Q(),!0)}:void 0;n({id:`cbp-detail-popup`,title:a.name,subtitle:`${a.title}, ${a.regionLabel}`,iconUrl:R(a.id),badgeText:f?`DAILY HOT BOUNTY: 2X CRESTS`:d?`ACTIVE CONTRACT ON SEA`:void 0,stats:[{label:`THREAT`,valueText:`${a.statBars.threat}`,basePct:a.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${a.statBars.armor}`,basePct:a.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${a.statBars.speed}`,basePct:a.statBars.speed,symbol:`wave`}],rows:O,customSectionEl:A,note:N,noteTone:l?d?`emerald`:`default`:`lock`,action:I,secondaryAction:ee})},Z=t=>{let r=O(F),i=_[t],a=r.unlocked[t],o=!!a,s=a?a.level:1,c=a?.activeMod??null,l=e(F.boat),u=b(t,s,c,F),d=y(F,t),m=o?Math.min(100,Math.round(i.statBars.damage*(.82+s*.045))):i.statBars.damage,v=o&&s<5?Math.min(100,Math.round(i.statBars.damage*(.82+(s+1)*.045))):m,x=i.statBars.breakPower,S=o&&s<5?Math.min(100,x+6):x,C=i.statBars.cadence,w=o&&s===1?Math.min(100,C+8):C,T=[{label:t===`broadside_battery`?`AUTO`:`TAP`,value:`${u.tapDamage} DMG, ${u.cooldownSec.toFixed(2)}s CD`,tone:`default`,symbol:`spark`},{label:t===`broadside_battery`?`CRIT ARC`:`HOLD`,value:t===`broadside_battery`?`1.5x Gold Arc (${i.subtitle})`:`${u.holdDamage} DMG, ${i.subtitle}`,tone:`gold`,symbol:`ram_prow`},{label:`CALIBER`,value:`Deck Cannon Lv.${l} (${p[l]})`,tone:`emerald`,symbol:`shield`}],E;if(o&&a){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=s>=3?`TACTICAL MOD (FREE SWITCH)`:`TACTICAL MODS (UNLOCKS AT LV. 3)`,e.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;let o=[{slot:`modA`,name:i.modA.name},{slot:`modB`,name:i.modB.name}];for(let e of o){let n=a.activeMod===e.slot,o=document.createElement(`button`);o.type=`button`,o.className=`cbp-seg-btn ${s<3?`ui-btn-locked`:n?`ui-btn-gold`:`ui-btn-secondary`}`,o.disabled=s<3,o.dataset.modPick=e.slot,o.textContent=e.name.toUpperCase(),o.addEventListener(`click`,()=>{g(F,t,e.slot).ok&&(K=`${i.name}: switched mod to ${e.name}.`,q=`win`,Y(),Q(),Z(t))}),r.append(o)}e.append(r);let c=a.activeMod===`modB`?i.modB:i.modA,l=document.createElement(`div`);l.className=`cbp-detail-mod-desc`,l.textContent=`${c.name}: ${c.shortEffect}`,e.append(l),E=e}let D,k,A=i.counterRole,j=`default`;o?s>=5?(k={label:`MASTERWORK LV. 5`,variant:`active`},A=`Masterwork: ${i.masterworkEffect}`,j=`gold`):d.nextLevel&&(D={id:`cbp-weapon-upgrade-btn`,label:`UPGRADE LV.${d.nextLevel} (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=f(F,t);return e.ok?(K=`${i.name} upgraded to Lv. ${e.newLevel}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(A=z(t,d.lockReason,d.coinsCost,d.crestsCost),j=`lock`)):d.lockReason===`boss_locked`?(A=z(t,d.lockReason,d.coinsCost,d.crestsCost),j=`lock`,D={id:`cbp-weapon-locked-btn`,label:`BLUEPRINT LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1}):(D={id:`cbp-weapon-forge-btn`,label:`FORGE (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=h(F,t);return e.ok?(K=`Forged ${i.name}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(A=z(t,d.lockReason,d.coinsCost,d.crestsCost),j=`lock`)),n({id:`cbp-detail-popup`,title:i.name,subtitle:o?`${i.subtitle}, Lv. ${s}/5`:`${i.subtitle}, Blueprint`,iconUrl:R(i.id),badgeText:o&&s>=4?`WAKE SNAP 50% PRE-CHARGE ACTIVE`:void 0,stats:[{label:`DAMAGE`,valueText:`${u.tapDamage}`,deltaText:o&&s<5?`Lv.${s+1}`:void 0,basePct:m,targetPct:v,symbol:`spark`},{label:`BREAK`,valueText:`${Math.round(i.holdBreakMult*100)}%`,basePct:x,targetPct:S,symbol:`shield`},{label:`CADENCE`,valueText:`${u.cooldownSec.toFixed(2)}s`,basePct:C,targetPct:w,symbol:`clock`}],rows:T,customSectionEl:E,note:A,noteTone:j,statusBadge:k,action:D})},ae=e=>{let t=A(F,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=x(F,e),a=t.m2Claimed||l(F).includes(`salvage_sonar`),o=t.m4Claimed||c(F,`lantern_smuggler_crab`);return`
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
              <img src="${I}" alt="Salvage Sonar Buoy" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2</span>
            </div>
            <div class="cbp-ms-stop ${n>=4||o?`is-done`:``}" title="4/6: Lantern Smuggler Crab">
              <img src="${ee}" alt="Lantern Smuggler Crab" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4</span>
            </div>
            <div class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" title="6/6: Abyssal Sovereign">
              <img src="${te}" alt="Abyssal Sovereign" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6</span>
            </div>
          </div>
        </div>
      </section>
    `},oe=e=>{let t=x(F,e),n=t.dailyHotBountyClaimed?null:S(F,e),o=E.map(o=>{let s=M(F,o.id,e),c=t.byBoss[o.id]?.bestStarCleared??0,l=D(F,o.id,e),u=t.activeContract?.bossId===o.id,d=s&&n===o.id,f=`TRACK`,p=`ui-btn-emerald`,m=``;s?u?(f=`ACTIVE`,p=`ui-btn-gold`,m=`is-active`):l>0?(f=`${i(`clock`,{size:14})}<span>${L(l)}</span>`,p=`ui-btn-secondary`):d&&(f=`HOT!`,p=`ui-btn-gold`,m=`is-hot`):(f=`${i(`lock`,{size:14})}<span>LOCKED</span>`,p=`ui-btn-locked`,m=`is-locked`);let h=c>0?a(c,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${r(o.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${o.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(o.id)}" alt="${r(o.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${r(o.name)}</div>
          <div class="cbp-tile-meta">
            ${c>0?`<span class="cbp-tile-region">${r(o.regionLabel)}</span>`:``}
            ${h}
          </div>
          <button type="button" class="cbp-tile-cta ${p}" data-cbp-boss-open="${o.id}">${f}</button>
        </article>
      `}).join(``);return`
      ${ae(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${o}
      </section>
    `},se=()=>{let t=O(F),n=m(),a=_.broadside_battery,o=e(F.boat),s=p[o];return`
      
      <section class="cbp-loadout-strip" aria-label="Equipped Boat Weapon">
        <button type="button" class="cbp-slot-card is-slot1" data-cbp-weapon-open="broadside_battery">
          <img src="${R(`broadside_battery`)}" alt="${r(a.name)}" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">ACTIVE CANNON</span>
            <span class="cbp-slot-name">${r(a.name)}</span>
          </div>
        </button>
      </section>
      <div class="cbp-caliber-line">
        ${i(`shield`,{size:15})}
        <span>DECK CANNON LV.${o} CALIBER ${s}</span>
      </div>
    
      <section class="cbp-grid-2x3" aria-label="Boat Weapons Armory">
        ${n.map(e=>{let n=t.unlocked[e.id],i=y(F,e.id),a=e.subtitle,o=`EQUIPPED`,s=`ui-btn-emerald`;if(n){let t=n.level>=3?n.activeMod===`modB`?e.modB.name:e.modA.name:e.subtitle;a=`Lv.${n.level}/5, ${t}`,i.canPerform?(o=`UPGRADE`,s=`ui-btn-gold`):(o=n.level>=5?`MAXED`:`ACTIVE`,s=`ui-btn-emerald`)}return`
        <article class="cbp-tile is-equipped" data-cbp-weapon-card="${e.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(e.id)}" alt="${r(e.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${r(e.name)}</div>
          <div class="cbp-tile-meta">
            <span class="cbp-tile-sub">${r(a)}</span>
          </div>
          <button type="button" class="cbp-tile-cta ${s}" data-cbp-weapon-open="${e.id}">${o}</button>
        </article>
      `}).join(``)}
      </section>
    `},Q=()=>{let e=Date.now();x(F,e),O(F);let t=d(F);W.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${N}" alt="" class="sp-wallet-ico" />
              <span>${re(F.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${P}" alt="" class="sp-wallet-ico" />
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

        ${K?`<div class="cbp-status-line is-${q}" role="status">${r(K)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${G===`bounties`?oe(e):se()}
        </div>
      </div>
    `,W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelectorAll(`[data-sp-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.spTab;t&&t!==G&&(G=t,K=``,Q())})}),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=C(F,{saveNow:B});!e.ok||!e.trapId||!e.packResult?(K=e.error??`No legacy pack available.`,q=`warn`,Q()):(K=`Legacy pack claimed!`,q=`win`,V?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&X(n)})}),W.querySelectorAll(`[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&X(t)})}),W.querySelectorAll(`[data-cbp-weapon-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-weapon-open]`))return;let n=e.dataset.cbpWeaponCard;n&&Z(n)})}),W.querySelectorAll(`[data-cbp-weapon-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpWeaponOpen;t&&Z(t)})})},ce=e=>{W.isConnected||document.body.appendChild(W),e&&(G=ne(e)),K=``,q=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(t(),W.close(),ie?.())},le=u(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:ce,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{le(),t(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function V(e){let t=e.onClose,n;return n=B({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{B as createSmugglersPierModal,V as openSmugglersPierModal};