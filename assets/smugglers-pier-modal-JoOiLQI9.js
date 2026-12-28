import{Dt as e}from"./catalog-BNcEI6Ef.js";import{v as t,y as n}from"./overlays-DAXKnAZx.js";import{Bp as r,Hp as i,Up as a,Yc as o,ad as s,ml as c,tf as l,ui as u,zp as d}from"./island-Dur6VXnC.js";import{$ as f,G as p,Gt as m,J as h,K as g,Q as _,W as v,X as y,Z as b,at as x,ct as S,et as C,it as ee,lt as te,nt as w,ot as T,q as E,rt as D,st as O,tt as k,ut as A}from"./index-Dp99_SDn.js";var j=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,M=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,F=new URL(new URL(`icon_lantern_smuggler_crab-DrESAoqG.webp`,import.meta.url).href,``+import.meta.url).href,ne=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function I(e){return e===`armory`?`armory`:`bounties`}function re(e){let t=Math.max(0,Math.floor(e));return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,``)}M`:t>=1e4?`${(t/1e3).toFixed(1).replace(/\.0$/,``)}K`:t.toLocaleString(`en-US`)}function L(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function R(e){return m(e)??N}function z(e,t,n,r){let i=v[e];switch(t){case`boss_locked`:{let e=i.unlockBossId?k[i.unlockBossId]:null;return e?`Defeat ${e.name} (${e.regionLabel}) to unlock Blueprint.`:`Boss Blueprint required.`}case`boss_count_locked`:return`Defeat more Most-Wanted Sea Bosses to unlock this tier.`;case`masterwork_locked`:return`Defeat Dread Empress Morgana to unlock Masterwork Lv. 5.`;case`insufficient_coins`:return`Need ${n.toLocaleString(`en-US`)} Coins.`;case`insufficient_crests`:return`Need ${r} Plunder Crests.`;default:return i.counterRole}}function B(m){let{progress:N,saveNow:B,onStateChange:V,onClose:ie,onTrackBounty:H,onOpenStampPack:U}=m,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=I(m.initialTab),K=``,q=`default`,J={},Y=()=>{B(),V?.()},X=e=>{let r=Date.now(),i=x(N,r),a=k[e],s=i.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},c=A(N,e,r),u=T(N,e,r),d=i.activeContract?.bossId===e,f=!i.dailyHotBountyClaimed&&S(N,r)===e,p=te(N,e,r),m=J[e]&&J[e]<=p?J[e]:i.activeContract?.bossId===e?i.activeContract.starLevel:1,h=a.recommendedCounterWeapons[0]??`broadside_battery`,g=v[h],_=a.firstWinWeaponUnlock?v[a.firstWinWeaponUnlock]:null,y=a.firstWinFleetShipId?o[a.firstWinFleetShipId]:null,b=a.firstWinBossCardId??(a.id===`coral_matriarch`?`boss_coral_matriarch`:void 0),C=b?l[b]:void 0,w=s.kills===0&&y?`${y.name} (+${y.baseCoinsPerHour}/h Fleet) + Free Boss Chest`:s.kills===0&&C?`${C.name} (Boss Supercard) + Free Boss Chest`:s.kills===0&&_?`${_.name} Blueprint + ${a.basePlunderCrests} Crests`:`Free Boss Chest + ${a.basePlunderCrests*(f?2:1)} Crests${f?` (2x HOT!)`:``}`,E=[{label:`BEST COUNTER`,value:g.name,tone:`emerald`,iconUrl:R(g.id)},{label:s.kills===0?`FIRST WIN`:`REWARD`,value:w,tone:`gold`,iconUrl:s.kills===0&&(y||C)?R(a.id):s.kills===0&&_?R(_.id):M},{label:`BEST CLEAR`,value:s.bestStarCleared>0?`${s.bestStarCleared}/3 Stars (${s.kills} Wins)`:`Not defeated yet`,tone:s.bestStarCleared>0?`gold`:`default`,symbol:`star`}],O;if(c&&s.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1-STAR`},{star:2,label:`2-STAR`},{star:3,label:`3-STAR`}]){let n=t.star>p,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ${n?`ui-btn-locked`:m===t.star?`ui-btn-gold`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.textContent=t.label,i.addEventListener(`click`,()=>{J[e]=t.star,X(e)}),r.append(i)}t.append(r),O=t}let j=c?u>0&&!d?`Ready in ${L(u)} (or win 3 sea fights)`:a.summary:a.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.regionLabel} access`,P=c?d?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{t(),$(),H?.(e)}}:u>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${L(u)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:`ACCEPT BOUNTY`,variant:`gold`,onClick:()=>{let t=ee(N,e,m,Date.now());return t.ok?(K=`Tracking ${a.name} in ${a.regionLabel}!`,q=`win`,Y(),Q(),H&&($(),H(e)),!0):(K=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,q=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},F=d?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(D(N),K=`Abandoned bounty on ${a.name}.`,q=`default`,Y(),Q(),!0)}:void 0;n({id:`cbp-detail-popup`,title:a.name,subtitle:`${a.title}, ${a.regionLabel}`,iconUrl:R(a.id),badgeText:f?`DAILY HOT BOUNTY: 2X CRESTS`:d?`ACTIVE CONTRACT ON SEA`:void 0,stats:[{label:`THREAT`,valueText:`${a.statBars.threat}`,basePct:a.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${a.statBars.armor}`,basePct:a.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${a.statBars.speed}`,basePct:a.statBars.speed,symbol:`wave`}],rows:E,customSectionEl:O,note:j,noteTone:c?d?`emerald`:`default`:`lock`,action:P,secondaryAction:F})},Z=t=>{let r=E(N),i=v[t],a=r.unlocked[t],o=!!a,s=a?a.level:1,c=a?.activeMod??null,l=e(N.boat),u=b(t,s,c,N),d=y(N,t),m=o?Math.min(100,Math.round(i.statBars.damage*(.82+s*.045))):i.statBars.damage,h=o&&s<5?Math.min(100,Math.round(i.statBars.damage*(.82+(s+1)*.045))):m,x=i.statBars.breakPower,S=o&&s<5?Math.min(100,x+6):x,C=i.statBars.cadence,ee=o&&s===1?Math.min(100,C+8):C,te=[{label:t===`broadside_battery`?`AUTO`:`TAP`,value:`${u.tapDamage} DMG, ${u.cooldownSec.toFixed(2)}s CD`,tone:`default`,symbol:`spark`},{label:t===`broadside_battery`?`CRIT ARC`:`HOLD`,value:t===`broadside_battery`?`1.5x Gold Arc (${i.subtitle})`:`${u.holdDamage} DMG, ${i.subtitle}`,tone:`gold`,symbol:`ram_prow`},{label:`CALIBER`,value:`Deck Cannon Lv.${l} (${p[l]})`,tone:`emerald`,symbol:`shield`}],w;if(o&&a){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=s>=3?`TACTICAL MOD (FREE SWITCH)`:`TACTICAL MODS (UNLOCKS AT LV. 3)`,e.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;let o=[{slot:`modA`,name:i.modA.name},{slot:`modB`,name:i.modB.name}];for(let e of o){let n=a.activeMod===e.slot,o=document.createElement(`button`);o.type=`button`,o.className=`cbp-seg-btn ${s<3?`ui-btn-locked`:n?`ui-btn-gold`:`ui-btn-secondary`}`,o.disabled=s<3,o.dataset.modPick=e.slot,o.textContent=e.name.toUpperCase(),o.addEventListener(`click`,()=>{_(N,t,e.slot).ok&&(K=`${i.name}: switched mod to ${e.name}.`,q=`win`,Y(),Q(),Z(t))}),r.append(o)}e.append(r);let c=a.activeMod===`modB`?i.modB:i.modA,l=document.createElement(`div`);l.className=`cbp-detail-mod-desc`,l.textContent=`${c.name}: ${c.shortEffect}`,e.append(l),w=e}let T,D,O=i.counterRole,k=`default`;o?s>=5?(D={label:`MASTERWORK LV. 5`,variant:`active`},O=`Masterwork: ${i.masterworkEffect}`,k=`gold`):d.nextLevel&&(T={id:`cbp-weapon-upgrade-btn`,label:`UPGRADE LV.${d.nextLevel} (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=f(N,t);return e.ok?(K=`${i.name} upgraded to Lv. ${e.newLevel}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(O=z(t,d.lockReason,d.coinsCost,d.crestsCost),k=`lock`)):d.lockReason===`boss_locked`?(O=z(t,d.lockReason,d.coinsCost,d.crestsCost),k=`lock`,T={id:`cbp-weapon-locked-btn`,label:`BLUEPRINT LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1}):(T={id:`cbp-weapon-forge-btn`,label:`FORGE (${d.crestsCost} CRESTS)`,variant:d.canPerform?`gold`:`locked`,coinAmount:d.coinsCost,disabled:!d.canPerform,onClick:()=>{let e=g(N,t);return e.ok?(K=`Forged ${i.name}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,d.coinsCost,d.crestsCost),q=`warn`,Q(),!1)}},d.canPerform||(O=z(t,d.lockReason,d.coinsCost,d.crestsCost),k=`lock`)),n({id:`cbp-detail-popup`,title:i.name,subtitle:o?`${i.subtitle}, Lv. ${s}/5`:`${i.subtitle}, Blueprint`,iconUrl:R(i.id),badgeText:o&&s>=4?`WAKE SNAP 50% PRE-CHARGE ACTIVE`:void 0,stats:[{label:`DAMAGE`,valueText:`${u.tapDamage}`,deltaText:o&&s<5?`Lv.${s+1}`:void 0,basePct:m,targetPct:h,symbol:`spark`},{label:`BREAK`,valueText:`${Math.round(i.holdBreakMult*100)}%`,basePct:x,targetPct:S,symbol:`shield`},{label:`CADENCE`,valueText:`${u.cooldownSec.toFixed(2)}s`,basePct:C,targetPct:ee,symbol:`clock`}],rows:te,customSectionEl:w,note:O,noteTone:k,statusBadge:D,action:T})},ae=e=>{let t=O(N,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),i=x(N,e),a=t.m2Claimed||u(N).includes(`salvage_sonar`),o=t.m4Claimed||s(N,`lantern_smuggler_crab`);return`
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
    `},oe=e=>{let t=x(N,e),n=t.dailyHotBountyClaimed?null:S(N,e),i=w.map(i=>{let o=A(N,i.id,e),s=t.byBoss[i.id]?.bestStarCleared??0,c=T(N,i.id,e),l=t.activeContract?.bossId===i.id,u=o&&n===i.id,f=`TRACK`,p=`ui-btn-emerald`,m=``;o?l?(f=`ACTIVE`,p=`ui-btn-gold`,m=`is-active`):c>0?(f=`${r(`clock`,{size:14})}<span>${L(c)}</span>`,p=`ui-btn-secondary`):u&&(f=`HOT!`,p=`ui-btn-gold`,m=`is-hot`):(f=`${r(`lock`,{size:14})}<span>LOCKED</span>`,p=`ui-btn-locked`,m=`is-locked`);let h=s>0?d(s,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${a(i.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${i.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(i.id)}" alt="${a(i.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${a(i.name)}</div>
          <div class="cbp-tile-meta">
            ${s>0?`<span class="cbp-tile-region">${a(i.regionLabel)}</span>`:``}
            ${h}
          </div>
          <button type="button" class="cbp-tile-cta ${p}" data-cbp-boss-open="${i.id}">${f}</button>
        </article>
      `}).join(``);return`
      ${ae(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${i}
      </section>
    `},se=()=>{let t=E(N),n=h(),i=v.broadside_battery,o=e(N.boat),s=p[o];return`
      
      <section class="cbp-loadout-strip" aria-label="Equipped Boat Weapon">
        <button type="button" class="cbp-slot-card is-slot1" data-cbp-weapon-open="broadside_battery">
          <img src="${R(`broadside_battery`)}" alt="${a(i.name)}" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">ACTIVE CANNON</span>
            <span class="cbp-slot-name">${a(i.name)}</span>
          </div>
        </button>
      </section>
      <div class="cbp-caliber-line">
        ${r(`shield`,{size:15})}
        <span>DECK CANNON LV.${o} CALIBER ${s}</span>
      </div>
    
      <section class="cbp-grid-2x3" aria-label="Boat Weapons Armory">
        ${n.map(e=>{let n=t.unlocked[e.id],r=y(N,e.id),i=e.subtitle,o=`EQUIPPED`,s=`ui-btn-emerald`;if(n){let t=n.level>=3?n.activeMod===`modB`?e.modB.name:e.modA.name:e.subtitle;i=`Lv.${n.level}/5, ${t}`,r.canPerform?(o=`UPGRADE`,s=`ui-btn-gold`):(o=n.level>=5?`MAXED`:`ACTIVE`,s=`ui-btn-emerald`)}return`
        <article class="cbp-tile is-equipped" data-cbp-weapon-card="${e.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(e.id)}" alt="${a(e.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${a(e.name)}</div>
          <div class="cbp-tile-meta">
            <span class="cbp-tile-sub">${a(i)}</span>
          </div>
          <button type="button" class="cbp-tile-cta ${s}" data-cbp-weapon-open="${e.id}">${o}</button>
        </article>
      `}).join(``)}
      </section>
    `},Q=()=>{let e=Date.now();x(N,e),E(N);let t=c(N);W.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${j}" alt="" class="sp-wallet-ico" />
              <span>${re(N.coins)}</span>
            </div>
            <div class="sp-wallet is-crests" aria-label="Plunder Crests">
              <img src="${M}" alt="" class="sp-wallet-ico" />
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
          ${G===`bounties`?oe(e):se()}
        </div>
      </div>
    `,W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelectorAll(`[data-sp-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.spTab;t&&t!==G&&(G=t,K=``,Q())})}),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=C(N,{saveNow:B});!e.ok||!e.trapId||!e.packResult?(K=e.error??`No legacy pack available.`,q=`warn`,Q()):(K=`Legacy pack claimed!`,q=`win`,V?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&X(n)})}),W.querySelectorAll(`[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&X(t)})}),W.querySelectorAll(`[data-cbp-weapon-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-weapon-open]`))return;let n=e.dataset.cbpWeaponCard;n&&Z(n)})}),W.querySelectorAll(`[data-cbp-weapon-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpWeaponOpen;t&&Z(t)})})},ce=e=>{W.isConnected||document.body.appendChild(W),e&&(G=I(e)),K=``,q=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(t(),W.close(),ie?.())},le=i(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:ce,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{le(),t(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function V(e){let t=e.onClose,n;return n=B({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{B as createSmugglersPierModal,V as openSmugglersPierModal};