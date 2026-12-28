import{Dt as e}from"./catalog-BZTUcdue.js";import{v as t,y as n}from"./overlays-DpBIFueJ.js";import{Bd as r,Cp as i,Gu as a,Uc as o,bp as s,cl as c,oi as l,wp as u,xp as d}from"./island-Bjhrh-T0.js";import{$ as f,G as p,Gt as m,J as h,K as g,Q as _,W as v,Y as y,Z as b,at as x,ct as S,dt as C,et as w,it as T,lt as E,nt as D,ot as O,q as k,rt as A,st as j,tt as M,ut as ee}from"./index-CdFSsqou.js";var N=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,F=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,te=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,ne=new URL(new URL(`icon_lantern_smuggler_crab-DrESAoqG.webp`,import.meta.url).href,``+import.meta.url).href,re=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function ie(e){return e===`armory`?`armory`:`bounties`}function ae(e){let t=Math.max(0,Math.floor(e));return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,``)}M`:t>=1e4?`${(t/1e3).toFixed(1).replace(/\.0$/,``)}K`:t.toLocaleString(`en-US`)}function I(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function L(e){return m(e)??F}function R(e,t,n,r){let i=v[e];switch(t){case`boss_locked`:{let e=i.unlockBossId?D[i.unlockBossId]:null;return e?`Defeat ${e.name} (${e.regionLabel}) to unlock Blueprint.`:`Boss Blueprint required.`}case`boss_count_locked`:return`Defeat more Most-Wanted Sea Bosses to unlock this tier.`;case`masterwork_locked`:return`Defeat Dread Empress Morgana to unlock Masterwork Lv. 5.`;case`insufficient_coins`:return`Need ${n.toLocaleString(`en-US`)} Coins.`;case`insufficient_crests`:return`Need ${r} Plunder Crests.`;default:return i.counterRole}}function z(m){let{progress:z,saveNow:B,onStateChange:V,onClose:oe,onTrackBounty:H,onOpenStampPack:U}=m,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=ie(m.initialTab),K=``,q=`default`,J={},Y=()=>{B(),V?.()},X=e=>{let i=Date.now(),a=O(z,i),s=D[e],c=a.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},l=C(z,e,i),u=j(z,e,i),d=a.activeContract?.bossId===e,f=!a.dailyHotBountyClaimed&&E(z,i)===e,p=ee(z,e,i),m=J[e]&&J[e]<=p?J[e]:a.activeContract?.bossId===e?a.activeContract.starLevel:1,h=s.recommendedCounterWeapons[0]??`broadside_battery`,g=v[h],_=s.firstWinWeaponUnlock?v[s.firstWinWeaponUnlock]:null,y=s.firstWinFleetShipId?o[s.firstWinFleetShipId]:null,b=s.firstWinBossCardId??(s.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),S=b?r[b]:void 0,w=c.kills===0&&y?`${y.name} (+${y.baseCoinsPerHour}/h Fleet) + Free Boss Chest`:c.kills===0&&S?`${S.name} (Boss Supercard) + Free Boss Chest`:c.kills===0&&_?`${_.name} Blueprint + ${s.basePlunderCrests} Crests`:`Free Boss Chest + ${s.basePlunderCrests*(f?2:1)} Crests${f?` (2x HOT!)`:``}`,k=[{label:`BEST COUNTER`,value:g.name,tone:`emerald`,iconUrl:L(g.id)},{label:c.kills===0?`FIRST WIN`:`REWARD`,value:w,tone:`gold`,iconUrl:c.kills===0&&(y||S)?L(s.id):c.kills===0&&_?L(_.id):P},{label:`BEST CLEAR`,value:c.bestStarCleared>0?`${c.bestStarCleared}/3 Stars (${c.kills} Wins)`:`Not defeated yet`,tone:c.bestStarCleared>0?`gold`:`default`,symbol:`star`}],A;if(l&&c.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1-STAR`},{star:2,label:`2-STAR`},{star:3,label:`3-STAR`}]){let n=t.star>p,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ${n?`ui-btn-locked`:m===t.star?`ui-btn-gold`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.textContent=t.label,i.addEventListener(`click`,()=>{J[e]=t.star,X(e)}),r.append(i)}t.append(r),A=t}let M=l?u>0&&!d?`Ready in ${I(u)} (or win 3 sea fights)`:s.summary:s.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${s.requiredTownHall} and ${s.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${s.requiredTownHall} and ${s.regionLabel} access`,N=l?d?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{t(),$(),H?.(e)}}:u>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${I(u)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:`ACCEPT BOUNTY`,variant:`gold`,onClick:()=>{let t=x(z,e,m,Date.now());return t.ok?(K=`Tracking ${s.name} in ${s.regionLabel}!`,q=`win`,Y(),Q(),H&&($(),H(e)),!0):(K=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,q=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},F=d?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(T(z),K=`Abandoned bounty on ${s.name}.`,q=`default`,Y(),Q(),!0)}:void 0;n({id:`cbp-detail-popup`,title:s.name,subtitle:`${s.title}, ${s.regionLabel}`,iconUrl:L(s.id),badgeText:f?`DAILY HOT BOUNTY: 2X CRESTS`:d?`ACTIVE CONTRACT ON SEA`:void 0,stats:[{label:`THREAT`,valueText:`${s.statBars.threat}`,basePct:s.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${s.statBars.armor}`,basePct:s.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${s.statBars.speed}`,basePct:s.statBars.speed,symbol:`wave`}],rows:k,customSectionEl:A,note:M,noteTone:l?d?`emerald`:`default`:`lock`,action:N,secondaryAction:F})},Z=t=>{let r=h(z),i=v[t],a=r.unlocked[t],o=!!a,s=a?a.level:1,c=a?.activeMod??null,l=e(z.boat),u=_(t,s,c,z),d=b(z,t),p=o?Math.min(100,Math.round(i.statBars.damage*(.82+s*.045))):i.statBars.damage,m=o&&s<5?Math.min(100,Math.round(i.statBars.damage*(.82+(s+1)*.045))):p,x=i.statBars.breakPower,S=o&&s<5?Math.min(100,x+6):x,C=i.statBars.cadence,T=o&&s===1?Math.min(100,C+8):C,E=[{label:t===`broadside_battery`?`AUTO`:`TAP`,value:`${u.tapDamage} DMG, ${u.cooldownSec.toFixed(2)}s CD`,tone:`default`,symbol:`spark`},{label:t===`broadside_battery`?`CRIT ARC`:`HOLD`,value:t===`broadside_battery`?`1.5x Gold Arc (${i.subtitle})`:`${u.holdDamage} DMG, ${i.subtitle}`,tone:`gold`,symbol:`ram_prow`},{label:`CALIBER`,value:`Deck Cannon Lv.${l} (${g[l]})`,tone:`emerald`,symbol:`shield`}],D;if(o&&a){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`LOADOUT SLOT`,e.append(n);let o=document.createElement(`div`);o.className=`cbp-detail-toggle-row`;for(let e of[1,2]){let n=(e===1?r.slot1:r.slot2)===t,a=document.createElement(`button`);a.type=`button`,a.className=`cbp-seg-btn ${n?`ui-btn-emerald`:`ui-btn-secondary`}`,a.dataset.equipSlot=String(e),a.textContent=n?`SLOT ${e} ACTIVE`:`EQUIP SLOT ${e}`,a.addEventListener(`click`,()=>{y(z,t,e).ok&&(K=`Equipped ${i.name} in Slot ${e}.`,q=`win`,Y(),Q(),Z(t))}),o.append(a)}e.append(o);let c=document.createElement(`div`);c.className=`cbp-detail-toggle-label`,c.textContent=s>=3?`TACTICAL MOD (FREE SWITCH)`:`TACTICAL MODS (UNLOCKS AT LV. 3)`,e.append(c);let l=document.createElement(`div`);l.className=`cbp-detail-toggle-row`;let u=[{slot:`modA`,name:i.modA.name},{slot:`modB`,name:i.modB.name}];for(let e of u){let n=a.activeMod===e.slot,r=document.createElement(`button`);r.type=`button`,r.className=`cbp-seg-btn ${s<3?`ui-btn-locked`:n?`ui-btn-gold`:`ui-btn-secondary`}`,r.disabled=s<3,r.dataset.modPick=e.slot,r.textContent=e.name.toUpperCase(),r.addEventListener(`click`,()=>{f(z,t,e.slot).ok&&(K=`${i.name}: switched mod to ${e.name}.`,q=`win`,Y(),Q(),Z(t))}),l.append(r)}e.append(l);let d=a.activeMod===`modB`?i.modB:i.modA,p=document.createElement(`div`);p.className=`cbp-detail-mod-desc`,p.textContent=`${d.name}: ${d.shortEffect}`,e.append(p),D=e}let O,A,j=i.counterRole,M=`default`;o?s>=5?(A={label:`MASTERWORK LV. 5`,variant:`active`},j=`Masterwork: ${i.masterworkEffect}`,M=`gold`):d.nextLevel&&(O={id:`cbp-weapon-upgrade-btn`,label:`UPGRADE LV.${d.nextLevel} (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=w(z,t);return e.ok?(K=`${i.name} upgraded to Lv. ${e.newLevel}!`,q=`win`,Y(),Q(),Z(t),!1):(K=R(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(j=R(t,d.lockReason,d.coinsCost,d.crestsCost),M=`lock`)):d.lockReason===`boss_locked`?(j=R(t,d.lockReason,d.coinsCost,d.crestsCost),M=`lock`,O={id:`cbp-weapon-locked-btn`,label:`BLUEPRINT LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1}):(O={id:`cbp-weapon-forge-btn`,label:`FORGE (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=k(z,t);return e.ok?(K=`Forged ${i.name}!`,q=`win`,Y(),Q(),Z(t),!1):(K=R(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(j=R(t,d.lockReason,d.coinsCost,d.crestsCost),M=`lock`)),n({id:`cbp-detail-popup`,title:i.name,subtitle:o?`${i.subtitle}, Lv. ${s}/5`:`${i.subtitle}, Blueprint`,iconUrl:L(i.id),badgeText:o&&s>=4?`WAKE SNAP 50% PRE-CHARGE ACTIVE`:void 0,stats:[{label:`DAMAGE`,valueText:`${u.tapDamage}`,deltaText:o&&s<5?`Lv.${s+1}`:void 0,basePct:p,targetPct:m,symbol:`spark`},{label:`BREAK`,valueText:`${Math.round(i.holdBreakMult*100)}%`,basePct:x,targetPct:S,symbol:`shield`},{label:`CADENCE`,valueText:`${u.cooldownSec.toFixed(2)}s`,basePct:C,targetPct:T,symbol:`clock`}],rows:E,customSectionEl:D,note:j,noteTone:M,statusBadge:A,action:O})},se=e=>{let t=S(z,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=O(z,e),o=t.m2Claimed||l(z).includes(`salvage_sonar`),s=t.m4Claimed||a(z,`lantern_smuggler_crab`);return`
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
            <div class="cbp-ms-stop ${n>=2||o?`is-done`:``}" title="2/6: Salvage Sonar Buoy">
              <img src="${te}" alt="Salvage Sonar Buoy" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2</span>
            </div>
            <div class="cbp-ms-stop ${n>=4||s?`is-done`:``}" title="4/6: Lantern Smuggler Crab">
              <img src="${ne}" alt="Lantern Smuggler Crab" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4</span>
            </div>
            <div class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" title="6/6: Abyssal Sovereign">
              <img src="${re}" alt="Abyssal Sovereign" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6</span>
            </div>
          </div>
        </div>
      </section>
    `},ce=e=>{let t=O(z,e),n=t.dailyHotBountyClaimed?null:E(z,e),r=A.map(r=>{let i=C(z,r.id,e),a=t.byBoss[r.id]?.bestStarCleared??0,o=j(z,r.id,e),c=t.activeContract?.bossId===r.id,l=i&&n===r.id,f=`TRACK`,p=`ui-btn-emerald`,m=``;i?c?(f=`ACTIVE`,p=`ui-btn-gold`,m=`is-active`):o>0?(f=`${d(`clock`,{size:14})}<span>${I(o)}</span>`,p=`ui-btn-secondary`):l&&(f=`HOT!`,p=`ui-btn-gold`,m=`is-hot`):(f=`${d(`lock`,{size:14})}<span>LOCKED</span>`,p=`ui-btn-locked`,m=`is-locked`);let h=a>0?s(a,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${u(r.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${r.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${L(r.id)}" alt="${u(r.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${u(r.name)}</div>
          <div class="cbp-tile-meta">
            ${a>0?`<span class="cbp-tile-region">${u(r.regionLabel)}</span>`:``}
            ${h}
          </div>
          <button type="button" class="cbp-tile-cta ${p}" data-cbp-boss-open="${r.id}">${f}</button>
        </article>
      `}).join(``);return`
      ${se(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${r}
      </section>
    `},le=()=>{let t=h(z),n=v[t.slot1],r=t.slot2?v[t.slot2]:null,i=e(z.boat),a=g[i];return`
      
      <section class="cbp-loadout-strip" aria-label="Equipped Boat Weapons">
        <button type="button" class="cbp-slot-card is-slot1" data-cbp-weapon-open="${t.slot1}">
          <img src="${L(t.slot1)}" alt="${u(n.name)}" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">SLOT 1</span>
            <span class="cbp-slot-name">${u(n.name)}</span>
          </div>
        </button>
        <button type="button" class="cbp-slot-card ${r?`is-slot2`:`is-empty`}" ${r?`data-cbp-weapon-open="${r.id}"`:`disabled`}>
          <img src="${r?L(r.id):F}" alt="" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">SLOT 2</span>
            <span class="cbp-slot-name">${r?u(r.name):`EMPTY`}</span>
          </div>
        </button>
      </section>
      <div class="cbp-caliber-line">
        ${d(`shield`,{size:15})}
        <span>DECK CANNON LV.${i} CALIBER ${a}</span>
      </div>
    
      <section class="cbp-grid-2x3" aria-label="Boat Weapons Armory">
        ${p.map(e=>{let n=t.unlocked[e.id],r=t.slot1===e.id,i=t.slot2===e.id,a=b(z,e.id),o=`BOSS #${Math.max(1,e.order-1)} BLUEPRINT`,s=`${d(`lock`,{size:14})}<span>LOCKED</span>`,c=`ui-btn-locked`,l=`is-locked`;if(n){let t=n.level>=3?n.activeMod===`modB`?e.modB.name:e.modA.name:e.subtitle;o=`Lv.${n.level}/5, ${t}`,l=r||i?`is-equipped`:``,r?(s=`SLOT 1`,c=`ui-btn-emerald`):i?(s=`SLOT 2`,c=`ui-btn-emerald`):a.canPerform?(s=`UPGRADE`,c=`ui-btn-gold`):(s=`EQUIP`,c=`ui-btn-secondary`)}else a.lockReason!==`boss_locked`&&(o=`${ae(e.craftCoins)}C + ${e.craftCrests} CRESTS`,s=`FORGE`,c=a.canPerform?`ui-btn-gold`:`ui-btn-secondary`,l=`is-hot`);return`
        <article class="cbp-tile ${l}" data-cbp-weapon-card="${e.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${L(e.id)}" alt="${u(e.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${u(e.name)}</div>
          <div class="cbp-tile-meta">
            <span class="cbp-tile-sub">${u(o)}</span>
          </div>
          <button type="button" class="cbp-tile-cta ${c}" data-cbp-weapon-open="${e.id}">${s}</button>
        </article>
      `}).join(``)}
      </section>
    `},Q=()=>{let e=Date.now();O(z,e),h(z);let t=c(z);W.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${N}" alt="" class="sp-wallet-ico" />
              <span>${ae(z.coins)}</span>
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

        ${K?`<div class="cbp-status-line is-${q}" role="status">${u(K)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${G===`bounties`?ce(e):le()}
        </div>
      </div>
    `,W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelectorAll(`[data-sp-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.spTab;t&&t!==G&&(G=t,K=``,Q())})}),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=M(z,{saveNow:B});!e.ok||!e.trapId||!e.packResult?(K=e.error??`No legacy pack available.`,q=`warn`,Q()):(K=`Legacy pack claimed!`,q=`win`,V?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&X(n)})}),W.querySelectorAll(`[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&X(t)})}),W.querySelectorAll(`[data-cbp-weapon-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-weapon-open]`))return;let n=e.dataset.cbpWeaponCard;n&&Z(n)})}),W.querySelectorAll(`[data-cbp-weapon-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpWeaponOpen;t&&Z(t)})})},ue=e=>{W.isConnected||document.body.appendChild(W),e&&(G=ie(e)),K=``,q=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(t(),W.close(),oe?.())},de=i(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:ue,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{de(),t(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function B(e){let t=e.onClose,n;return n=z({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{z as createSmugglersPierModal,B as openSmugglersPierModal};