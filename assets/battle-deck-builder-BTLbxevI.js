import{Ba as e,Ia as t,Ma as n,Pn as r,Ua as i,_a as a,ga as o,ja as s,mn as c,to as l,za as u}from"./island-DPw9pezj.js";import{o as d}from"./catalog-DEKdLfa_.js";import{n as f}from"./battle-vfx-C-9uqnOa.js";import{y as p}from"./index-BGPpxrus.js";import{n as m}from"./fish-card-inspect-B6NZC6wM.js";var h=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href;new URL(new URL(`icon_shield-2EB0CNij.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;var g=new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;f(`role_striker.png`),f(`role_apex.png`);function _(e){return n[e].shieldUrl||f(n[e].iconKey)}function v(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function y(e){let t=(e??`common`).toLowerCase();return t===`uncommon`?`uncommon`:t===`rare`?`rare`:t===`exotic`?`exotic`:t===`legendary`?`legendary`:t===`mythic`?`mythic`:t===`ancient`?`ancient`:t===`abyssal`?`abyssal`:`common`}function b(e){let t=e.getProfiles(),n=e.getActiveProfileId();return t.find(e=>e.id===n)||(t.length>0?t[0]:{id:`deck_1`,name:`Battle Team`,crest:`anchor`,cardIds:[]})}function x(t,n){let r=e(t.speciesId),i=d[t.speciesId],a=t.bestCardFactor??t.factor??1,s=n.level??t.level??1,c=n.power??u(n),l=Math.max(0,Math.round((i?.value??20)*a)),f=t.activeMutationId??null,p=!!(t.hasChaseArt&&t.activeArtMode===`chase`);return o({speciesId:r.id,speciesName:r.name,rarity:r.rarity,fishType:r.fishType,sizeFactor:a,isTrophy:a>=1.25||p,coinValue:l,level:s,hp:n.maxHp,atk:n.atk,spd:n.spd,cardPower:c,mutationId:f,isChaseArt:p})}function S(e,t){if(typeof document>`u`)return`<div class="ufc-shell is-compact" style="--ufc-width:${t}px"></div>`;let n=a(e,{widthPx:t,compact:!0,interactive:!1}),r=n.root.querySelector(`.ufc-lv-txt`);r&&r.classList.add(`bdb-master-lv`),n.root.style.removeProperty(`--ufc-width`);let i=n.root.outerHTML;return n.destroy(),i}function C(a){let o=null,d=null,f=null,C=null,w=``,T=!1,E=e=>{d&&=(d.disconnect(),null);let t=Array.from(e.querySelectorAll(`.bdb-ufc-fit > .ufc-shell`));if(t.length===0)return;let n=(e,t)=>{if(!Number.isFinite(t)||t<=0)return;let n=t/l.width;e.style.setProperty(`--ufc-scale`,n.toFixed(5))},r=()=>{for(let e of t){let t=e.getBoundingClientRect().width||e.clientWidth;t>0&&n(e,t)}};if(r(),typeof requestAnimationFrame==`function`&&requestAnimationFrame(r),typeof ResizeObserver<`u`){d=new ResizeObserver(e=>{for(let t of e){let e=t.contentRect.width;e>0&&n(t.target,e)}});for(let e of t)d.observe(e)}},D=()=>{o&&(o.innerHTML=F(),E(o)),a.onRequestRender?.()},O=(e,t=!0)=>{w=e,T=t},k=()=>a.getCoins?Math.max(0,Math.floor(a.getCoins())):a.getProgress?Math.max(0,Math.floor(a.getProgress().coins??0)):0,A=()=>a.getVaultCoins?Math.max(0,Math.floor(a.getVaultCoins())):a.getProgress?r(a.getProgress()):0,j=e=>{a.onOpenInspect?a.onOpenInspect(e):a.getProgress&&m(e,a.getProgress(),{onMutated:()=>{a.onSaveProgress?.(),D()},onGoFish:()=>{a.onGoFish?.()}})},M=(t,n,r)=>{let i=r===0,a=i?`LEAD`:`ALLY ${r}`;if(!t||!n)return`
        <div class="bdb-stage-slot-wrap">
          <div class="bdb-stage-card is-empty ${i?`is-lead`:``}" data-slot="${r}">
            <img class="bdb-socket-watermark" src="${h}" alt="" />
            <span class="bdb-socket-cta">PICK FISH</span>
          </div>
          <span class="bdb-slot-plaque ${i?`is-lead`:``}">${a}</span>
        </div>`;let o=e(t.speciesId),s=y(o.rarity),c=x(t,n),l=S(c,i?120:102);return`
      <div class="bdb-stage-slot-wrap">
        <button
          type="button"
          class="bdb-stage-card is-ufc-stage-card ${i?`is-lead`:``}"
          data-tier="${s}"
          data-bdb-act="inspect-card"
          data-species-id="${v(o.id)}"
          data-slot="${r}"
          aria-label="${v(o.name)} Level ${c.level}"
        >
          <div class="bdb-ufc-fit">${l}</div>
        </button>
        <span class="bdb-slot-plaque ${i?`is-lead`:``}">${a}</span>
      </div>`},N=t=>{let r=t.filter(e=>e!==null),i=r.reduce((e,t)=>e+(t.card.power??u(t.card)),0),o=new Set(r.map(t=>e(t.entry.speciesId).fishType));return`
      ${a.showBackToArena?.()?`<button type="button" class="bdb-cta-btn is-gold bdb-back-arena-btn" data-bdb-act="back-to-arena">BACK TO ARENA</button>`:a.showReturnToBriefing?.()?`<button type="button" class="bdb-cta-btn is-gold bdb-back-arena-btn" data-bdb-act="return-briefing">BACK TO ARENA</button>`:``}
      <section class="bdb-stage-tray" aria-label="Battle Team Stage">
        <div class="bdb-stage-arena">
          ${M(t[1]?.entry??null,t[1]?.card??null,1)}
          ${M(t[0]?.entry??null,t[0]?.card??null,0)}
          ${M(t[2]?.entry??null,t[2]?.card??null,2)}
        </div>

        <div class="bdb-team-summary-row">
          <div class="bdb-pwr-plaque" data-team-pwr="${i}">
            <span class="bdb-cost-kicker">TEAM PWR</span>
            <strong class="bdb-cost-value">${i.toLocaleString(`en-US`)}</strong>
          </div>
          <button type="button" class="bdb-autofit-btn" data-bdb-act="auto-best">AUTO BEST</button>
        </div>

        <div class="bdb-type-coverage-bar" aria-label="Covered Fish Types">
          ${s.map(e=>{let t=n[e];return`
              <div class="bdb-type-chip ${o.has(e)?`is-covered`:``}" data-fish-type="${e}" title="${t.label}">
                <img src="${_(e)}" alt="${t.label}" />
                <span>${t.shortLabel}</span>
              </div>`}).join(``)}
        </div>
      </section>`},P=(n,r)=>{let o=k(),s=A();if(n.length===0)return`
        <section class="bdb-album-empty">
          <strong>NO MASTER CARDS YET</strong>
          <p>Catch your first fish at the pier or open a 3D Booster Pack to build your 3v3 team.</p>
          ${a.onGoFish?`<button type="button" class="bdb-cta-btn is-gold" data-bdb-act="go-fish">GO FISH</button>`:``}
        </section>`;let c=n.map(n=>{try{let a=e(n.speciesId),s=t(n);return{entry:n,sp:a,card:s,quote:i(n,o),slotIdx:r.indexOf(n.uid),pwr:s.power??u(s)}}catch{return null}}).filter(e=>e!==null);c.sort((e,t)=>{let n=e.slotIdx>=0?e.slotIdx:99,r=t.slotIdx>=0?t.slotIdx:99;if(n!==r)return n-r;let i=e.quote.canAffordCopies&&!e.quote.isMaxLevel?0:1,a=t.quote.canAffordCopies&&!t.quote.isMaxLevel?0:1;return i===a?t.pwr-e.pwr||e.sp.name.localeCompare(t.sp.name):i-a});let l=c.map(({entry:e,sp:t,card:n,quote:r,slotIdx:i})=>{let a=y(t.rarity),o=i>=0,c=i===0?`LEAD`:i===1?`ALLY 1`:i===2?`ALLY 2`:``,l=r.isMaxLevel?100:Math.min(100,Math.round(r.currentCopies/Math.max(1,r.requiredCopies)*100)),u=r.isMaxLevel?`MAX LEVEL`:`${r.currentCopies}/${r.requiredCopies} COPIES`,d=x(e,n),p=S(d,156),m=``;m=r.canUpgrade?`
            <button
              type="button"
              class="bdb-card-action-btn hs-btn-emerald"
              data-bdb-act="upgrade-card"
              data-species-id="${v(t.id)}"
            >
              <span class="bdb-act-main">UPGRADE LV ${r.nextLevel}</span>
              <span class="bdb-act-sub"><img class="bdb-coin-mini" src="${g}" alt="" />${r.requiredCoins.toLocaleString(`en-US`)} | PWR ${r.currentPower} -> ${r.nextPower}</span>
            </button>`:r.canAffordCopies&&!r.canAffordCoins?`
            <button
              type="button"
              class="bdb-card-action-btn hs-btn-gold"
              data-bdb-act="toggle-coin-helper"
              data-species-id="${v(t.id)}"
            >
              <span class="bdb-act-main">NEED ${r.missingCoins.toLocaleString(`en-US`)} COINS</span>
              <span class="bdb-act-sub">TAP FOR VAULT OR FISH</span>
            </button>`:o?`
            <button
              type="button"
              class="bdb-card-action-btn hs-btn-blue is-in-team"
              data-bdb-act="toggle-slot-picker"
              data-uid="${v(e.uid)}"
            >
              <span class="bdb-act-main">IN TEAM (${c})</span>
              <span class="bdb-act-sub">TAP TO MOVE OR REMOVE</span>
            </button>`:`
            <button
              type="button"
              class="bdb-card-action-btn hs-btn-blue"
              data-bdb-act="equip-card"
              data-uid="${v(e.uid)}"
            >
              <span class="bdb-act-main">EQUIP</span>
              <span class="bdb-act-sub">ADD TO BATTLE TEAM</span>
            </button>`;let h=f===t.id&&r.canAffordCopies&&!r.canAffordCoins?`
              <div class="bdb-inline-helper" data-coin-helper="${v(t.id)}">
                ${s>0?`<button type="button" class="bdb-helper-btn hs-btn-emerald" data-bdb-act="collect-vault">COLLECT VAULT (+${s.toLocaleString(`en-US`)})</button>`:``}
                <button type="button" class="bdb-helper-btn hs-btn-gold" data-bdb-act="go-fish">GO FISH</button>
              </div>`:``,_=C===e.uid?`
              <div class="bdb-inline-helper" data-slot-picker="${v(e.uid)}">
                <button type="button" class="bdb-helper-btn hs-btn-gold" data-bdb-act="assign-slot" data-uid="${v(e.uid)}" data-slot="0">LEAD</button>
                <button type="button" class="bdb-helper-btn hs-btn-blue" data-bdb-act="assign-slot" data-uid="${v(e.uid)}" data-slot="1">ALLY 1</button>
                <button type="button" class="bdb-helper-btn hs-btn-blue" data-bdb-act="assign-slot" data-uid="${v(e.uid)}" data-slot="2">ALLY 2</button>
                ${o?`<button type="button" class="bdb-helper-btn hs-btn-blue" data-bdb-act="remove-from-team" data-uid="${v(e.uid)}">REMOVE</button>`:``}
              </div>`:``;return`
          <article class="bdb-master-card is-ufc-master-card ${o?`is-in-team`:``} ${r.canUpgrade?`is-upgrade-ready`:``}" data-tier="${a}" data-species-id="${v(t.id)}">
            <button
              type="button"
              class="bdb-master-card-top is-ufc-album-top"
              data-bdb-act="inspect-card"
              data-species-id="${v(t.id)}"
              aria-label="${v(t.name)} Level ${d.level}"
            >
              ${o?`<span class="bdb-master-slot-tag">${c}</span>`:``}
              <div class="bdb-ufc-fit">${p}</div>
            </button>
            <div class="bdb-copy-progress">
              <div class="bdb-copy-bar-frame">
                <span class="bdb-copy-bar-fill" style="width:${l}%"></span>
              </div>
              <span class="bdb-copy-count">${u}</span>
            </div>
            ${m}
            ${h}
            ${_}
          </article>`}).join(``);return`
      <section class="bdb-album-section" aria-label="Master Card Album">
        <div class="bdb-album-head">
          <h3>MASTER CARDS (${n.length}/86)</h3>
          <span>TAP CARD TO INSPECT</span>
        </div>
        ${w?`<div class="bdb-notice-bar ${T?`is-good`:`is-warn`}" role="status">${v(w)}</div>`:``}
        <div class="bdb-master-grid">
          ${l}
        </div>
      </section>`},F=()=>{let e=b(a),n=a.getBinderEntries(),r=new Map;for(let e of n)r.set(e.uid,e);let i=[null,null,null],o=e.cardIds.slice(0,3);for(let e=0;e<o.length;e++){let n=r.get(o[e]);if(n)try{i[e]={entry:n,card:t(n)}}catch{}}return`
      <div class="bdb-root" data-bdb-root="true">
        ${N(i)}
        ${P(n,o)}
      </div>`},I=e=>{o=e,e.innerHTML=F(),E(e)},L=(e,t)=>{let n=b(a),r=[...n.cardIds.slice(0,3)];for(;r.length<3;)r.push(``);let i=r.indexOf(e);if(i>=0){let n=r[t];r[t]=e,r[i]=n}else r[t]=e;let o=r.filter(e=>e.length>0);a.onSetProfileCards(n.id,o),C=null,O(`Battle Team updated!`,!0),D()},R=()=>{let n=a.getBinderEntries();if(n.length===0)return;let r=n.map(n=>{try{let r=e(n.speciesId),i=t(n);return{uid:n.uid,fishType:r.fishType,pwr:i.power??u(i)}}catch{return null}}).filter(e=>e!==null).sort((e,t)=>t.pwr-e.pwr),i=[],o=new Set;for(let e of r){if(i.length>=3)break;o.has(e.fishType)||(i.push(e),o.add(e.fishType))}for(let e of r){if(i.length>=3)break;i.some(t=>t.uid===e.uid)||i.push(e)}let s=b(a);a.onSetProfileCards(s.id,i.map(e=>e.uid)),O(`Best 3-fish Battle Team equipped!`,!0),D()};return{renderHtml:F,renderInto:I,handleClick:e=>{let t=e.target?.closest(`[data-bdb-act]`);if(!t)return!1;let n=t.dataset.bdbAct;if(!n)return!1;if(a.onPlayClick?.(),n===`back-to-arena`)return a.onBackToArena?.(),!0;if(n===`return-briefing`)return a.onReturnToBriefing?.(),!0;if(n===`auto-best`)return R(),!0;if(n===`inspect-card`){let e=t.dataset.speciesId;return e&&j(e),!0}if(n===`upgrade-card`){let e=t.dataset.speciesId;if(!e)return!0;if(a.onUpgradeCard)a.onUpgradeCard(e)&&(f=null,O(`Card leveled up!`,!0),D());else if(a.getProgress){let t=p(a.getProgress(),e);t.ok&&(f=null,O(`LEVEL UP! LV ${t.newLevel} (PWR ${t.powerBefore} -> ${t.powerAfter})`,!0),a.onSaveProgress?.(),D())}return!0}if(n===`toggle-coin-helper`){let e=t.dataset.speciesId??null;return f=f===e?null:e,C=null,D(),!0}if(n===`collect-vault`){let e=0;return a.onCollectVault?e=a.onCollectVault():a.getProgress&&(e=c(a.getProgress()),a.onSaveProgress?.()),e>0?O(`Collected +${e.toLocaleString(`en-US`)} Coins from Harbor Vault!`,!0):O(`Harbor Vault is empty. Go fish to earn Coins!`,!1),D(),!0}if(n===`go-fish`)return a.onGoFish?.(),!0;if(n===`equip-card`){let e=t.dataset.uid;if(!e)return!0;let n=b(a),r=[...n.cardIds];return r.length<3&&!r.includes(e)?(a.onSetProfileCards(n.id,[...r,e]),C=null,O(`Added to your Battle Team!`,!0),D()):(C=C===e?null:e,f=null,D()),!0}if(n===`toggle-slot-picker`){let e=t.dataset.uid??null;return C=C===e?null:e,f=null,D(),!0}if(n===`assign-slot`){let e=t.dataset.uid,n=Number(t.dataset.slot);return e&&(n===0||n===1||n===2)&&L(e,n),!0}if(n===`remove-from-team`){let e=t.dataset.uid;if(!e)return!0;let n=b(a),r=n.cardIds.filter(t=>t!==e);return a.onSetProfileCards(n.id,r),C=null,O(`Removed from Battle Team.`,!0),D(),!0}return!1},handleInput:e=>!1,handleKeydown:e=>!1,openImportDrawer:()=>{},closeOverlays:()=>{f=null,C=null},resetUiState:()=>{d&&=(d.disconnect(),null),f=null,C=null,w=``}}}export{C as t};