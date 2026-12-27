import{Dt as e}from"./catalog-BZTUcdue.js";import{v as t,y as n}from"./overlays-8njG8dDu.js";import{Ls as r,_i as i,cp as a,dp as o,od as s,sp as c,up as l}from"./island-KrVwvZH0.js";import{$ as u,G as d,Gt as f,J as p,K as m,Q as h,W as g,Y as _,Z as v,at as y,ct as b,dt as x,et as S,it as C,lt as w,nt as T,ot as E,q as D,rt as O,st as k,tt as A,ut as j}from"./index-mtArbhQj.js";var M=new URL(new URL(`icon_coin_pop-DOaatARV.webp`,import.meta.url).href,``+import.meta.url).href,N=new URL(new URL(`icon_plunder_crest-ClT8Gj_I.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,ee=new URL(new URL(`icon_salvage_sonar_buoy-Cz9YYO0b.webp`,import.meta.url).href,``+import.meta.url).href,te=new URL(new URL(`icon_lantern_smuggler_crab-DrESAoqG.webp`,import.meta.url).href,``+import.meta.url).href,ne=new URL(new URL(`sym_ram_prow-M3VlD_C0.webp`,import.meta.url).href,``+import.meta.url).href;function F(e){return e===`armory`?`armory`:`bounties`}function I(e){let t=Math.max(0,Math.floor(e));return t>=1e6?`${(t/1e6).toFixed(1).replace(/\.0$/,``)}M`:t>=1e4?`${(t/1e3).toFixed(1).replace(/\.0$/,``)}K`:t.toLocaleString(`en-US`)}function L(e){let t=Math.max(1,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return n>=1?`${n}m`:`${r}s`}function R(e){return f(e)??P}function z(e,t,n,r){let i=g[e];switch(t){case`boss_locked`:{let e=i.unlockBossId?T[i.unlockBossId]:null;return e?`Defeat ${e.name} (${e.regionLabel}) to unlock Blueprint.`:`Boss Blueprint required.`}case`boss_count_locked`:return`Defeat more Most-Wanted Sea Bosses to unlock this tier.`;case`masterwork_locked`:return`Defeat Dread Empress Morgana to unlock Masterwork Lv. 5.`;case`insufficient_coins`:return`Need ${n.toLocaleString(`en-US`)} Coins.`;case`insufficient_crests`:return`Need ${r} Plunder Crests.`;default:return i.counterRole}}function B(f){let{progress:B,saveNow:V,onStateChange:re,onClose:ie,onTrackBounty:H,onOpenStampPack:U}=f,W=document.createElement(`dialog`);W.id=`smugglers-pier-dialog`,W.className=`sp-dialog`,W.setAttribute(`aria-label`,`Corsair Bounty Pier`);let G=F(f.initialTab),K=``,q=`default`,J={},Y=()=>{V(),re?.()},X=e=>{let r=Date.now(),i=E(B,r),a=T[e],o=i.byBoss[e]??{kills:0,bestStarCleared:0,bestClearSeconds:0,cooldownUntilMs:0,dreadSealClaimed:!1},s=x(B,e,r),c=k(B,e,r),l=i.activeContract?.bossId===e,u=!i.dailyHotBountyClaimed&&w(B,r)===e,d=j(B,e,r),f=J[e]&&J[e]<=d?J[e]:i.activeContract?.bossId===e?i.activeContract.starLevel:1,p=a.recommendedCounterWeapons[0]??`broadside_battery`,m=g[p],h=a.firstWinWeaponUnlock?g[a.firstWinWeaponUnlock]:null,_=o.kills===0&&h?`${h.name} Blueprint + ${a.basePlunderCrests} Crests`:`${a.basePlunderCrests*(u?2:1)} Plunder Crests${u?` (2x HOT!)`:``}`,v=[{label:`BEST COUNTER`,value:m.name,tone:`emerald`,iconUrl:R(m.id)},{label:o.kills===0?`FIRST WIN`:`REWARD`,value:_,tone:`gold`,iconUrl:o.kills===0&&h?R(h.id):N},{label:`BEST CLEAR`,value:o.bestStarCleared>0?`${o.bestStarCleared}/3 Stars (${o.kills} Wins)`:`Not defeated yet`,tone:o.bestStarCleared>0?`gold`:`default`,symbol:`star`}],b;if(s&&o.kills>0){let t=document.createElement(`div`);t.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`DREAD SEAL DIFFICULTY`,t.append(n);let r=document.createElement(`div`);r.className=`cbp-detail-toggle-row`;for(let t of[{star:1,label:`1-STAR`},{star:2,label:`2-STAR`},{star:3,label:`3-STAR`}]){let n=t.star>d,i=document.createElement(`button`);i.type=`button`,i.className=`cbp-seg-btn ${n?`ui-btn-locked`:f===t.star?`ui-btn-gold`:`ui-btn-secondary`}`,i.disabled=n,i.dataset.starPick=String(t.star),i.textContent=t.label,i.addEventListener(`click`,()=>{J[e]=t.star,X(e)}),r.append(i)}t.append(r),b=t}let S=s?c>0&&!l?`Ready in ${L(c)} (or win 3 sea fights)`:a.summary:a.requiredUniqueBossesDefeated>0?`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.requiredUniqueBossesDefeated} Most-Wanted Wins`:`Requires Town Hall Lv. ${a.requiredTownHall} and ${a.regionLabel} access`,D=s?l?{id:`cbp-boss-track-btn`,label:`TRACK ON SEA`,variant:`emerald`,onClick:()=>{t(),$(),H?.(e)}}:c>0?{id:`cbp-boss-cd-btn`,label:`WAIT ${L(c)}`,variant:`locked`,disabled:!0,onClick:()=>!1}:{id:`cbp-boss-accept-btn`,label:`ACCEPT BOUNTY`,variant:`gold`,onClick:()=>{let t=y(B,e,f,Date.now());return t.ok?(K=`Tracking ${a.name} in ${a.regionLabel}!`,q=`win`,Y(),Q(),H&&($(),H(e)),!0):(K=t.reason===`on_cooldown`?`Boss is on cooldown.`:`Could not accept bounty.`,q=`warn`,Q(),!1)}}:{id:`cbp-boss-locked-btn`,label:`LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1},O=l?{id:`cbp-boss-abandon-btn`,label:`ABANDON`,variant:`danger`,onClick:()=>(C(B),K=`Abandoned bounty on ${a.name}.`,q=`default`,Y(),Q(),!0)}:void 0;n({id:`cbp-detail-popup`,title:a.name,subtitle:`${a.title} | ${a.regionLabel}`,iconUrl:R(a.id),badgeText:u?`DAILY HOT BOUNTY: 2X CRESTS`:l?`ACTIVE CONTRACT ON SEA`:void 0,stats:[{label:`THREAT`,valueText:`${a.statBars.threat}`,basePct:a.statBars.threat,symbol:`spark`},{label:`ARMOR`,valueText:`${a.statBars.armor}`,basePct:a.statBars.armor,symbol:`shield`},{label:`SPEED`,valueText:`${a.statBars.speed}`,basePct:a.statBars.speed,symbol:`wave`}],rows:v,customSectionEl:b,note:S,noteTone:s?l?`emerald`:`default`:`lock`,action:D,secondaryAction:O})},Z=t=>{let r=p(B),i=g[t],a=r.unlocked[t],o=!!a,s=a?a.level:1,c=a?.activeMod??null,l=e(B.boat),d=h(t,s,c,B),f=v(B,t),y=o?Math.min(100,Math.round(i.statBars.damage*(.82+s*.045))):i.statBars.damage,b=o&&s<5?Math.min(100,Math.round(i.statBars.damage*(.82+(s+1)*.045))):y,x=i.statBars.breakPower,C=o&&s<5?Math.min(100,x+6):x,w=i.statBars.cadence,T=o&&s===1?Math.min(100,w+8):w,E=[{label:`TAP`,value:`${d.tapDamage} DMG | ${d.cooldownSec.toFixed(2)}s CD`,tone:`default`,symbol:`spark`},{label:`HOLD`,value:`${d.holdDamage} DMG | ${i.subtitle}`,tone:`gold`,symbol:`ram_prow`},{label:`CALIBER`,value:`Deck Cannon Lv.${l} (${m[l]})`,tone:`emerald`,symbol:`shield`}],O;if(o&&a){let e=document.createElement(`div`);e.className=`cbp-detail-toggles`;let n=document.createElement(`div`);n.className=`cbp-detail-toggle-label`,n.textContent=`LOADOUT SLOT`,e.append(n);let o=document.createElement(`div`);o.className=`cbp-detail-toggle-row`;for(let e of[1,2]){let n=(e===1?r.slot1:r.slot2)===t,a=document.createElement(`button`);a.type=`button`,a.className=`cbp-seg-btn ${n?`ui-btn-emerald`:`ui-btn-secondary`}`,a.dataset.equipSlot=String(e),a.textContent=n?`SLOT ${e} ACTIVE`:`EQUIP SLOT ${e}`,a.addEventListener(`click`,()=>{_(B,t,e).ok&&(K=`Equipped ${i.name} in Slot ${e}.`,q=`win`,Y(),Q(),Z(t))}),o.append(a)}e.append(o);let c=document.createElement(`div`);c.className=`cbp-detail-toggle-label`,c.textContent=s>=3?`TACTICAL MOD (FREE SWITCH)`:`TACTICAL MODS (UNLOCKS AT LV. 3)`,e.append(c);let l=document.createElement(`div`);l.className=`cbp-detail-toggle-row`;let d=[{slot:`modA`,name:i.modA.name},{slot:`modB`,name:i.modB.name}];for(let e of d){let n=a.activeMod===e.slot,r=document.createElement(`button`);r.type=`button`,r.className=`cbp-seg-btn ${s<3?`ui-btn-locked`:n?`ui-btn-gold`:`ui-btn-secondary`}`,r.disabled=s<3,r.dataset.modPick=e.slot,r.textContent=e.name.toUpperCase(),r.addEventListener(`click`,()=>{u(B,t,e.slot).ok&&(K=`${i.name}: switched mod to ${e.name}.`,q=`win`,Y(),Q(),Z(t))}),l.append(r)}e.append(l);let f=a.activeMod===`modB`?i.modB:i.modA,p=document.createElement(`div`);p.className=`cbp-detail-mod-desc`,p.textContent=`${f.name}: ${f.shortEffect}`,e.append(p),O=e}let k,A,j=i.counterRole,M=`default`;o?s>=5?(A={label:`MASTERWORK LV. 5`,variant:`active`},j=`Masterwork: ${i.masterworkEffect}`,M=`gold`):f.nextLevel&&(k={id:`cbp-weapon-upgrade-btn`,label:`UPGRADE LV.${f.nextLevel} (${f.crestsCost} CRESTS)`,variant:f.canPerform?`gold`:`locked`,coinAmount:f.coinsCost,disabled:!f.canPerform,onClick:()=>{let e=S(B,t);return e.ok?(K=`${i.name} upgraded to Lv. ${e.newLevel}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,f.coinsCost,f.crestsCost),q=`warn`,Q(),!1)}},f.canPerform||(j=z(t,f.lockReason,f.coinsCost,f.crestsCost),M=`lock`)):f.lockReason===`boss_locked`?(j=z(t,f.lockReason,f.coinsCost,f.crestsCost),M=`lock`,k={id:`cbp-weapon-locked-btn`,label:`BLUEPRINT LOCKED`,variant:`locked`,disabled:!0,onClick:()=>!1}):(k={id:`cbp-weapon-forge-btn`,label:`FORGE (${f.crestsCost} CRESTS)`,variant:f.canPerform?`gold`:`locked`,coinAmount:f.coinsCost,disabled:!f.canPerform,onClick:()=>{let e=D(B,t);return e.ok?(K=`Forged ${i.name}!`,q=`win`,Y(),Q(),Z(t),!1):(K=z(t,e.reason,f.coinsCost,f.crestsCost),q=`warn`,Q(),!1)}},f.canPerform||(j=z(t,f.lockReason,f.coinsCost,f.crestsCost),M=`lock`)),n({id:`cbp-detail-popup`,title:i.name,subtitle:o?`${i.subtitle} | Lv. ${s}/5`:`${i.subtitle} | Blueprint`,iconUrl:R(i.id),badgeText:o&&s>=4?`WAKE SNAP 50% PRE-CHARGE ACTIVE`:void 0,stats:[{label:`DAMAGE`,valueText:`${d.tapDamage}`,deltaText:o&&s<5?`Lv.${s+1}`:void 0,basePct:y,targetPct:b,symbol:`spark`},{label:`BREAK`,valueText:`${Math.round(i.holdBreakMult*100)}%`,basePct:x,targetPct:C,symbol:`shield`},{label:`CADENCE`,valueText:`${d.cooldownSec.toFixed(2)}s`,basePct:w,targetPct:T,symbol:`clock`}],rows:E,customSectionEl:O,note:j,noteTone:M,statusBadge:A,action:k})},ae=e=>{let t=b(B,e),n=t.defeatedCount,r=Math.max(0,Math.min(100,Math.round(n/6*100))),a=E(B,e),o=t.m2Claimed||i(B).includes(`salvage_sonar`),c=t.m4Claimed||s(B,`lantern_smuggler_crab`);return`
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
            <div class="cbp-ms-stop ${n>=2||o?`is-done`:``}" title="2/6: Salvage Sonar Buoy">
              <img src="${ee}" alt="Salvage Sonar Buoy" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">2</span>
            </div>
            <div class="cbp-ms-stop ${n>=4||c?`is-done`:``}" title="4/6: Lantern Smuggler Crab">
              <img src="${te}" alt="Lantern Smuggler Crab" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">4</span>
            </div>
            <div class="cbp-ms-stop ${n>=6||t.abyssalSovereignUnlocked?`is-done`:``}" title="6/6: Abyssal Sovereign">
              <img src="${ne}" alt="Abyssal Sovereign" class="cbp-ms-ico" />
              <span class="cbp-ms-tag">6</span>
            </div>
          </div>
        </div>
      </section>
    `},oe=e=>{let t=E(B,e),n=t.dailyHotBountyClaimed?null:w(B,e),r=O.map(r=>{let i=x(B,r.id,e),s=t.byBoss[r.id]?.bestStarCleared??0,l=k(B,r.id,e),u=t.activeContract?.bossId===r.id,d=i&&n===r.id,f=`TRACK`,p=`ui-btn-emerald`,m=``;i?u?(f=`ACTIVE`,p=`ui-btn-gold`,m=`is-active`):l>0?(f=`${a(`clock`,{size:14})}<span>${L(l)}</span>`,p=`ui-btn-secondary`):d&&(f=`HOT!`,p=`ui-btn-gold`,m=`is-hot`):(f=`${a(`lock`,{size:14})}<span>LOCKED</span>`,p=`ui-btn-locked`,m=`is-locked`);let h=s>0?c(s,{size:14,className:`cbp-tile-stars`}):`<span class="cbp-tile-stars-empty">${o(r.regionLabel)}</span>`;return`
        <article class="cbp-tile ${m}" data-cbp-boss-card="${r.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(r.id)}" alt="${o(r.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${o(r.name)}</div>
          <div class="cbp-tile-meta">
            ${s>0?`<span class="cbp-tile-region">${o(r.regionLabel)}</span>`:``}
            ${h}
          </div>
          <button type="button" class="cbp-tile-cta ${p}" data-cbp-boss-open="${r.id}">${f}</button>
        </article>
      `}).join(``);return`
      ${ae(e)}
      <section class="cbp-grid-2x3" aria-label="Most Wanted Sea Bosses">
        ${r}
      </section>
    `},se=()=>{let t=p(B),n=g[t.slot1],r=t.slot2?g[t.slot2]:null,i=e(B.boat),s=m[i];return`
      
      <section class="cbp-loadout-strip" aria-label="Equipped Boat Weapons">
        <button type="button" class="cbp-slot-card is-slot1" data-cbp-weapon-open="${t.slot1}">
          <img src="${R(t.slot1)}" alt="${o(n.name)}" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">SLOT 1</span>
            <span class="cbp-slot-name">${o(n.name)}</span>
          </div>
        </button>
        <button type="button" class="cbp-slot-card ${r?`is-slot2`:`is-empty`}" ${r?`data-cbp-weapon-open="${r.id}"`:`disabled`}>
          <img src="${r?R(r.id):P}" alt="" class="cbp-slot-ico" />
          <div class="cbp-slot-info">
            <span class="cbp-slot-tag">SLOT 2</span>
            <span class="cbp-slot-name">${r?o(r.name):`EMPTY`}</span>
          </div>
        </button>
      </section>
      <div class="cbp-caliber-line">
        ${a(`shield`,{size:15})}
        <span>DECK CANNON LV.${i} CALIBER ${s}</span>
      </div>
    
      <section class="cbp-grid-2x3" aria-label="Boat Weapons Armory">
        ${d.map(e=>{let n=t.unlocked[e.id],r=t.slot1===e.id,i=t.slot2===e.id,s=v(B,e.id),c=`BOSS #${Math.max(1,e.order-1)} BLUEPRINT`,l=`${a(`lock`,{size:14})}<span>LOCKED</span>`,u=`ui-btn-locked`,d=`is-locked`;if(n){let t=n.level>=3?n.activeMod===`modB`?e.modB.name:e.modA.name:e.subtitle;c=`Lv.${n.level}/5 | ${t}`,d=r||i?`is-equipped`:``,r?(l=`SLOT 1`,u=`ui-btn-emerald`):i?(l=`SLOT 2`,u=`ui-btn-emerald`):s.canPerform?(l=`UPGRADE`,u=`ui-btn-gold`):(l=`EQUIP`,u=`ui-btn-secondary`)}else s.lockReason!==`boss_locked`&&(c=`${I(e.craftCoins)}C + ${e.craftCrests} CRESTS`,l=`FORGE`,u=s.canPerform?`ui-btn-gold`:`ui-btn-secondary`,d=`is-hot`);return`
        <article class="cbp-tile ${d}" data-cbp-weapon-card="${e.id}">
          <div class="cbp-tile-art-wrap">
            <img src="${R(e.id)}" alt="${o(e.name)}" class="cbp-tile-art" />
          </div>
          <div class="cbp-tile-name">${o(e.name)}</div>
          <div class="cbp-tile-meta">
            <span class="cbp-tile-sub">${o(c)}</span>
          </div>
          <button type="button" class="cbp-tile-cta ${u}" data-cbp-weapon-open="${e.id}">${l}</button>
        </article>
      `}).join(``)}
      </section>
    `},Q=()=>{let e=Date.now();E(B,e),p(B);let t=r(B);W.innerHTML=`
      <div class="sp-shell">
        <header class="sp-header">
          <div class="sp-wallets">
            <div class="sp-wallet" aria-label="Coins">
              <img src="${M}" alt="" class="sp-wallet-ico" />
              <span>${I(B.coins)}</span>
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

        ${K?`<div class="cbp-status-line is-${q}" role="status">${o(K)}</div>`:``}

        <div class="sp-body" data-sp-body>
          ${G===`bounties`?oe(e):se()}
        </div>
      </div>
    `,W.querySelector(`[data-sp-close]`)?.addEventListener(`click`,()=>$()),W.querySelectorAll(`[data-sp-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.spTab;t&&t!==G&&(G=t,K=``,Q())})}),W.querySelector(`[data-cbp-claim-legacy]`)?.addEventListener(`click`,()=>{let e=A(B,{saveNow:V});!e.ok||!e.trapId||!e.packResult?(K=e.error??`No legacy pack available.`,q=`warn`,Q()):(K=`Legacy pack claimed!`,q=`win`,re?.(),Q(),U&&($(),U({trapId:e.trapId,result:e.packResult})))}),W.querySelectorAll(`[data-cbp-boss-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-boss-open]`))return;let n=e.dataset.cbpBossCard;n&&X(n)})}),W.querySelectorAll(`[data-cbp-boss-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpBossOpen;t&&X(t)})}),W.querySelectorAll(`[data-cbp-weapon-card]`).forEach(e=>{e.addEventListener(`click`,t=>{if(t.target?.closest(`[data-cbp-weapon-open]`))return;let n=e.dataset.cbpWeaponCard;n&&Z(n)})}),W.querySelectorAll(`[data-cbp-weapon-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.cbpWeaponOpen;t&&Z(t)})})},ce=e=>{W.isConnected||document.body.appendChild(W),e&&(G=F(e)),K=``,q=`default`,W.open||W.showModal(),Q()},$=()=>{W.open&&(t(),W.close(),ie?.())},le=l(W,{onClose:$,closeOnBackdrop:!0,ignoreClose:()=>W.inert});return{open:ce,close:$,refresh:()=>{W.open&&Q()},destroy:()=>{le(),t(),W.open&&W.close(),W.remove()},isOpen:()=>W.open,getDialog:()=>W}}function V(e){let t=e.onClose,n;return n=B({...e,onClose:()=>{t?.(),n.destroy()}}),n.open(e.initialTab),n}export{B as createSmugglersPierModal,V as openSmugglersPierModal};