import{Dt as e}from"./catalog-BZTUcdue.js";import{v as t,y as n}from"./overlays-D6zcESn1.js";import{Bs as r,_i as i,_p as a,fd as o,gp as s,mp as c,pp as l,xs as u}from"./island-BTWMetCM.js";import{$ as d,G as f,Gt as p,J as m,K as h,Q as g,W as _,Y as v,Z as y,at as b,ct as x,dt as S,et as C,it as w,lt as T,nt as E,ot as D,q as O,rt as k,st as A,tt as j,ut as M}from"./index-buZq1tH0.js";var ee=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,te=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,ne=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,re=new URL(new URL(`icon_lantern_smuggler_crab-DrESAoqG.webp`,import.meta.url).href,``+import.meta.url).href,ie=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function P(e){return e===`armory`?`armory`:`bounties`}function F(e){let t=Math.max(0,Math.floor(e));return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,``)}M`:t>=1e4?`${(t/1e3).toFixed(1).replace(/\.0$/,``)}K`:t.toLocaleString(`en-US`)}function I(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function L(e){return p(e)??te}function R(e,t,n,r){let i=_[e];switch(t){case`boss_locked`:{let e=i.unlockBossId?E[i.unlockBossId]:null;return e?`Defeat ${e.name} (${e.regionLabel}) to unlock Blueprint.`:`Boss Blueprint required.`}case`boss_count_locked`:return`Defeat more Most-Wanted Sea Bosses to unlock this tier.`;case`masterwork_locked`:return`Defeat Dread Empress Morgana to unlock Masterwork Lv. 5.`;case`insufficient_coins`:return`Need ${n.toLocaleString(`en-US`)} Coins.`;case`insufficient_crests`:return`Need ${r} Plunder Crests.`;default:return i.counterRole}}function z(p){let{progress:z,saveNow:B,onStateChange:V,onClose:ae,onTrackBounty:H,onOpenStampPack:U}=p,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=P(p.initialTab),K=``,q=`default`,J={},Y=()=>{B(),V?.()},X=e=>{let r=Date.now(),i=D(z,r),a=E[e],o=i.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},s=S(z,e,r),c=A(z,e,r),l=i.activeContract?.bossId===e,d=!i.dailyHotBountyClaimed&&T(z,r)===e,f=M(z,e,r),p=J[e]&&J[e]<=f?J[e]:i.activeContract?.bossId===e?i.activeContract.starLevel:1,m=a.recommendedCounterWeapons[0]??`broadside_battery`,h=_[m],g=a.firstWinWeaponUnlock?_[a.firstWinWeaponUnlock]:null,v=a.firstWinFleetShipId?u[a.firstWinFleetShipId]:null,y=o.kills===0&&v?`${v.name} (+${v.baseCoinsPerHour}/h Fleet) + Free Boss Chest`:o.kills===0&&g?`${g.name} Blueprint + ${a.basePlunderCrests} Crests`:`Free Boss Chest + ${a.basePlunderCrests*(d?2:1)} Crests${d?` (2x HOT!)`:``}`,x=[{label:`BEST COUNTER`,value:h.name,tone:`emerald`,iconUrl:L(h.id)},{label:o.kills===0?`FIRST WIN`:`REWARD`,value:y,tone:`gold`,iconUrl:o.kills===0&&v?L(a.id):o.kills===0&&g?L(g.id):N},{label:`BEST CLEAR`,value:o.bestStarCleared>0?`${o.bestStarCleared}/3 Stars (${o.kills} Wins)`:`Not defeated yet`,tone:o.bestStarCleared>0?`gold`:`default`,symbol:`star`}],C;if(s&&o.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1-STAR`},{star:2,label:`2-STAR`},{star:3,label:`3-STAR`}]){let n=t.star>f,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ${n?`ui-btn-locked`:p===t.star?`ui-btn-gold`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.textContent=t.label,i.addEventListener(`click`,()=>{J[e]=t.star,X(e)}),r.append(i)}t.append(r),C=t}let O=s?c>0&&!l?`Ready in ${I(c)} (or win 3 sea fights)`:a.summary:a.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.regionLabel} access`,k=s?l?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{t(),$(),H?.(e)}}:c>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${I(c)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:`ACCEPT BOUNTY`,variant:`gold`,onClick:()=>{let t=b(z,e,p,Date.now());return t.ok?(K=`Tracking ${a.name} in ${a.regionLabel}!`,q=`win`,Y(),Q(),H&&($(),H(e)),!0):(K=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,q=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},j=l?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(w(z),K=`Abandoned bounty on ${a.name}.`,q=`default`,Y(),Q(),!0)}:void 0;n({id:`cbp-detail-popup`,title:a.name,subtitle:`${a.title} | ${a.regionLabel}`,iconUrl:L(a.id),badgeText:d?`DAILY HOT BOUNTY: 2X CRESTS`:l?`ACTIVE CONTRACT ON SEA`:void 0,stats:[{label:`THREAT`,valueText:`${a.statBars.threat}`,basePct:a.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${a.statBars.armor}`,basePct:a.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${a.statBars.speed}`,basePct:a.statBars.speed,symbol:`wave`}],rows:x,customSectionEl:C,note:O,noteTone:s?l?`emerald`:`default`:`lock`,action:k,secondaryAction:j})},Z=t=>{let r=m(z),i=_[t],a=r.unlocked[t],o=!!a,s=a?a.level:1,c=a?.activeMod??null,l=e(z.boat),u=g(t,s,c,z),f=y(z,t),p=o?Math.min(100,Math.round(i.statBars.damage*(.82+s*.045))):i.statBars.damage,b=o&&s<5?Math.min(100,Math.round(i.statBars.damage*(.82+(s+1)*.045))):p,x=i.statBars.breakPower,S=o&&s<5?Math.min(100,x+6):x,w=i.statBars.cadence,T=o&&s===1?Math.min(100,w+8):w,E=[{label:`TAP`,value:`${u.tapDamage} DMG | ${u.cooldownSec.toFixed(2)}s CD`,tone:`default`,symbol:`spark`},{label:`HOLD`,value:`${u.holdDamage} DMG | ${i.subtitle}`,tone:`gold`,symbol:`ram_prow`},{label:`CALIBER`,value:`Deck Cannon Lv.${l} (${h[l]})`,tone:`emerald`,symbol:`shield`}],D;if(o&&a){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`LOADOUT SLOT`,e.append(n);let o=document.createElement(`div`);o.className=`cbp-detail-toggle-row`;for(let e of[1,2]){let n=(e===1?r.slot1:r.slot2)===t,a=document.createElement(`button`);a.type=`button`,a.className=`cbp-seg-btn ${n?`ui-btn-emerald`:`ui-btn-secondary`}`,a.dataset.equipSlot=String(e),a.textContent=n?`SLOT ${e} ACTIVE`:`EQUIP SLOT ${e}`,a.addEventListener(`click`,()=>{v(z,t,e).ok&&(K=`Equipped ${i.name} in Slot ${e}.`,q=`win`,Y(),Q(),Z(t))}),o.append(a)}e.append(o);let c=document.createElement(`div`);c.className=`cbp-detail-toggle-label`,c.textContent=s>=3?`TACTICAL MOD (FREE SWITCH)`:`TACTICAL MODS (UNLOCKS AT LV. 3)`,e.append(c);let l=document.createElement(`div`);l.className=`cbp-detail-toggle-row`;let u=[{slot:`modA`,name:i.modA.name},{slot:`modB`,name:i.modB.name}];for(let e of u){let n=a.activeMod===e.slot,r=document.createElement(`button`);r.type=`button`,r.className=`cbp-seg-btn ${s<3?`ui-btn-locked`:n?`ui-btn-gold`:`ui-btn-secondary`}`,r.disabled=s<3,r.dataset.modPick=e.slot,r.textContent=e.name.toUpperCase(),r.addEventListener(`click`,()=>{d(z,t,e.slot).ok&&(K=`${i.name}: switched mod to ${e.name}.`,q=`win`,Y(),Q(),Z(t))}),l.append(r)}e.append(l);let f=a.activeMod===`modB`?i.modB:i.modA,p=document.createElement(`div`);p.className=`cbp-detail-mod-desc`,p.textContent=`${f.name}: ${f.shortEffect}`,e.append(p),D=e}let k,A,j=i.counterRole,M=`default`;o?s>=5?(A={label:`MASTERWORK LV. 5`,variant:`active`},j=`Masterwork: ${i.masterworkEffect}`,M=`gold`):f.nextLevel&&(k={id:`cbp-weapon-upgrade-btn`,label:`UPGRADE LV.${f.nextLevel} (${f.crestsCost} CRESTS)`,variant:f.canPerform?`gold`:`locked`,coinAmount:f.coinsCost,disabled:!f.canPerform,onClick:()=>{let e=C(z,t);return e.ok?(K=`${i.name} upgraded to Lv. ${e.newLevel}!`,q=`win`,Y(),Q(),Z(t),!1):(K=R(t,e.reason,f.coinsCost,f.crestsCost),q=`warn`,Q(),!1)}},f.canPerform||(j=R(t,f.lockReason,f.coinsCost,f.crestsCost),M=`lock`)):f.lockReason===`boss_locked`?(j=R(t,f.lockReason,f.coinsCost,f.crestsCost),M=`lock`,k={id:`cbp-weapon-locked-btn`,label:`BLUEPRINT LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1}):(k={id:`cbp-weapon-forge-btn`,label:`FORGE (${f.crestsCost} CRESTS)`,variant:f.canPerform?`gold`:`locked`,coinAmount:f.coinsCost,disabled:!f.canPerform,onClick:()=>{let e=O(z,t);return e.ok?(K=`Forged ${i.name}!`,q=`win`,Y(),Q(),Z(t),!1):(K=R(t,e.reason,f.coinsCost,f.crestsCost),q=`warn`,Q(),!1)}},f.canPerform||(j=R(t,f.lockReason,f.coinsCost,f.crestsCost),M=`lock`)),n({id:`cbp-detail-popup`,title:i.name,subtitle:o?`${i.subtitle} | Lv. ${s}/5`:`${i.subtitle} | Blueprint`,iconUrl:L(i.id),badgeText:o&&s>=4?`WAKE SNAP 50% PRE-CHARGE ACTIVE`:void 0,stats:[{label:`DAMAGE`,valueText:`${u.tapDamage}`,deltaText:o&&s<5?`Lv.${s+1}`:void 0,basePct:p,targetPct:b,symbol:`spark`},{label:`BREAK`,valueText:`${Math.round(i.holdBreakMult*100)}%`,basePct:x,targetPct:S,symbol:`shield`},{label:`CADENCE`,valueText:`${u.cooldownSec.toFixed(2)}s`,basePct:w,targetPct:T,symbol:`clock`}],rows:E,customSectionEl:D,note:j,noteTone:M,statusBadge:A,action:k})},oe=e=>{let t=x(z,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),a=D(z,e),s=t.m2Claimed||i(z).includes(`salvage_sonar`),c=t.m4Claimed||o(z,`lantern_smuggler_crab`);return`
      ${a.legacyPendingStampPacks>0?`<div class="cbp-legacy-strip" data-cbp-legacy-strip>
            <div class="cbp-legacy-text">
              <span class="cbp-legacy-title">LEGACY PACKS READY (${a.legacyPendingStampPacks})</span>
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
            <div class="cbp-ms-stop ${n>=2||s?`is-done`:``}" title="2/6: Salvage Sonar Buoy">
              <img src="${ne}" alt="Salvage Sonar Buoy" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2</span>
            </div>
            <div class="cbp-ms-stop ${n>=4||c?`is-done`:``}" title="4/6: Lantern Smuggler Crab">
              <img src="${re}" alt="Lantern Smuggler Crab" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4</span>
            </div>
            <div class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" title="6/6: Abyssal Sovereign">
              <img src="${ie}" alt="Abyssal Sovereign" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6</span>
            </div>
          </div>
        </div>
      </section>
    `},se=e=>{let t=D(z,e),n=t.dailyHotBountyClaimed?null:T(z,e),r=k.map(r=>{let i=S(z,r.id,e),o=t.byBoss[r.id]?.bestStarCleared??0,s=A(z,r.id,e),u=t.activeContract?.bossId===r.id,d=i&&n===r.id,f=`TRACK`,p=`ui-btn-emerald`,m=``;i?u?(f=`ACTIVE`,p=`ui-btn-gold`,m=`is-active`):s>0?(f=`${c(`clock`,{size:14})}<span>${I(s)}</span>`,p=`ui-btn-secondary`):d&&(f=`HOT!`,p=`ui-btn-gold`,m=`is-hot`):(f=`${c(`lock`,{size:14})}<span>LOCKED</span>`,p=`ui-btn-locked`,m=`is-locked`);let h=o>0?l(o,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${a(r.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${r.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${L(r.id)}" alt="${a(r.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${a(r.name)}</div>
          <div class="cbp-tile-meta">
            ${o>0?`<span class="cbp-tile-region">${a(r.regionLabel)}</span>`:``}
            ${h}
          </div>
          <button type="button" class="cbp-tile-cta ${p}" data-cbp-boss-open="${r.id}">${f}</button>
        </article>
      `}).join(``);return`
      ${oe(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${r}
      </section>
    `},ce=()=>{let t=m(z),n=_[t.slot1],r=t.slot2?_[t.slot2]:null,i=e(z.boat),o=h[i];return`
      
      <section class="cbp-loadout-strip" aria-label="Equipped Boat Weapons">
        <button type="button" class="cbp-slot-card is-slot1" data-cbp-weapon-open="${t.slot1}">
          <img src="${L(t.slot1)}" alt="${a(n.name)}" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">SLOT 1</span>
            <span class="cbp-slot-name">${a(n.name)}</span>
          </div>
        </button>
        <button type="button" class="cbp-slot-card ${r?`is-slot2`:`is-empty`}" ${r?`data-cbp-weapon-open="${r.id}"`:`disabled`}>
          <img src="${r?L(r.id):te}" alt="" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">SLOT 2</span>
            <span class="cbp-slot-name">${r?a(r.name):`EMPTY`}</span>
          </div>
        </button>
      </section>
      <div class="cbp-caliber-line">
        ${c(`shield`,{size:15})}
        <span>DECK CANNON LV.${i} CALIBER ${o}</span>
      </div>
    
      <section class="cbp-grid-2x3" aria-label="Boat Weapons Armory">
        ${f.map(e=>{let n=t.unlocked[e.id],r=t.slot1===e.id,i=t.slot2===e.id,o=y(z,e.id),s=`BOSS #${Math.max(1,e.order-1)} BLUEPRINT`,l=`${c(`lock`,{size:14})}<span>LOCKED</span>`,u=`ui-btn-locked`,d=`is-locked`;if(n){let t=n.level>=3?n.activeMod===`modB`?e.modB.name:e.modA.name:e.subtitle;s=`Lv.${n.level}/5 | ${t}`,d=r||i?`is-equipped`:``,r?(l=`SLOT 1`,u=`ui-btn-emerald`):i?(l=`SLOT 2`,u=`ui-btn-emerald`):o.canPerform?(l=`UPGRADE`,u=`ui-btn-gold`):(l=`EQUIP`,u=`ui-btn-secondary`)}else o.lockReason!==`boss_locked`&&(s=`${F(e.craftCoins)}C + ${e.craftCrests} CRESTS`,l=`FORGE`,u=o.canPerform?`ui-btn-gold`:`ui-btn-secondary`,d=`is-hot`);return`
        <article class="cbp-tile ${d}" data-cbp-weapon-card="${e.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${L(e.id)}" alt="${a(e.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${a(e.name)}</div>
          <div class="cbp-tile-meta">
            <span class="cbp-tile-sub">${a(s)}</span>
          </div>
          <button type="button" class="cbp-tile-cta ${u}" data-cbp-weapon-open="${e.id}">${l}</button>
        </article>
      `}).join(``)}
      </section>
    `},Q=()=>{let e=Date.now();D(z,e),m(z);let t=r(z);W.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${ee}" alt="" class="sp-wallet-ico" />
              <span>${F(z.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${N}" alt="" class="sp-wallet-ico" />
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

        ${K?`<div class="cbp-status-line is-${q}" role="status">${a(K)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${G===`bounties`?se(e):ce()}
        </div>
      </div>
    `,W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelectorAll(`[data-sp-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.spTab;t&&t!==G&&(G=t,K=``,Q())})}),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=j(z,{saveNow:B});!e.ok||!e.trapId||!e.packResult?(K=e.error??`No legacy pack available.`,q=`warn`,Q()):(K=`Legacy pack claimed!`,q=`win`,V?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&X(n)})}),W.querySelectorAll(`[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&X(t)})}),W.querySelectorAll(`[data-cbp-weapon-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-weapon-open]`))return;let n=e.dataset.cbpWeaponCard;n&&Z(n)})}),W.querySelectorAll(`[data-cbp-weapon-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpWeaponOpen;t&&Z(t)})})},le=e=>{W.isConnected||document.body.appendChild(W),e&&(G=P(e)),K=``,q=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(t(),W.close(),ae?.())},ue=s(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:le,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{ue(),t(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function B(e){let t=e.onClose,n;return n=z({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{z as createSmugglersPierModal,B as openSmugglersPierModal};