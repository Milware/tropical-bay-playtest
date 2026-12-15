import{t as e}from"./battle-deck-builder-JNRd7cQQ.js";import{Ba as t,La as n,Na as r,Va as i,Vs as a,u as o}from"./island-BuPFaLgn.js";import{I as s,L as c,R as l,z as u}from"./index-CME9RQgd.js";import{n as d,t as f}from"./battle-ui-BNgkL4wB.js";import{n as p}from"./battle-vfx-C-9uqnOa.js";import{n as m}from"./fish-card-inspect-BHNa9jYO.js";var h=new Intl.NumberFormat(`en-US`),g=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`],_=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,ee=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href;function v(e){return h.format(Math.max(0,Math.round(e)))}function y(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function b(e){return e===`shallows`?`shallow`:e}function x(e){return r[e].shieldUrl||p(r[e].iconKey)}function S(e){let t=(e??`common`).toLowerCase();return t===`uncommon`?`uncommon`:t===`rare`?`rare`:t===`exotic`?`exotic`:t===`legendary`?`legendary`:t===`mythic`?`mythic`:t===`ancient`?`ancient`:t===`abyssal`?`abyssal`:`common`}function C(e){switch(e){case`shallow`:return`Shallow`;case`amber`:return`Amber`;case`reef`:return`Reef`;case`ocean`:return`Ocean`;case`fog`:return`Fog`;case`strange`:return`Strange`;case`rift`:return`Rift`;default:return`Harbor`}}function w(p){let h=p.container??document.body,w=document.createElement(`div`);w.className=`bm-backdrop`,w.hidden=!0,w.setAttribute(`role`,`dialog`),w.setAttribute(`aria-modal`,`true`),w.setAttribute(`aria-label`,`Tide Arena`),h.appendChild(w);let T=!1,E=`hub`,D=`arena`,O=!1,k=null,A=null,j=null,M=[],N=[],P=()=>{for(let e of M)e();M=[];for(let e of N)window.clearTimeout(e);N=[]},F=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,I=()=>{P();let e=F(),t=e=>`+${v(e)} C`,n=w.querySelector(`.bm-rollup-coins`);if(n){let r=Number(n.dataset.rollupTarget??0),i=n.closest(`.bm-reward-line`);M.push(o(n,0,r,e?0:520,{format:t,container:i}))}let r=w.querySelector(`.bm-rollup-overkill`);if(r){let n=Number(r.dataset.rollupTarget??0),i=r.closest(`.bm-reward-line`),a=()=>{r.isConnected&&M.push(o(r,0,n,e?0:420,{format:t,container:i}))};e?a():N.push(window.setTimeout(a,220))}},L=e=>{try{let t=p.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=p.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},R=()=>{j&&=(j.destroy(),null)},z=()=>{let e=p.getBinder(),t=[];for(let r of e)try{t.push(n(r))}catch{}if(t.length>=3)return t;let r=[...t];for(let e of c){if(r.length>=3)break;r.some(t=>t.speciesId===e.speciesId)||r.push(n(e))}return r},B=()=>{let e=z(),t=p.getActiveDeckIds(),n=[];for(let r of t){let t=e.find(e=>e.uid===r);if(t&&!n.some(e=>e.uid===t.uid)&&n.push(t),n.length===3)break}for(let t of e){if(n.length===3)break;n.some(e=>e.uid===t.uid)||n.push(t)}return n.slice(0,3)},V=e=>{let t=b(e);return t===`shallow`||p.getUnlockedRegions().map(b).includes(t)},H=()=>{let e=p.getArenaProgress().bossTierCleared??{},t=g.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return u(t,r)}),n=p.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):s,bosses:t}},U=()=>{let e=p.getDeckProfiles?.();return e&&e.length>0?[e[0]]:[{id:`deck_1`,name:`Battle Team`,crest:`anchor`,cardIds:p.getActiveDeckIds()}]},W=e({getProfiles:U,getActiveProfileId:()=>p.getActiveDeckProfileId?.()??U()[0]?.id??`deck_1`,onSelectProfile:()=>{},getBinderEntries:()=>p.getBinder(),getBinderCapacity:()=>86,onSetProfileCards:(e,t)=>{p.setProfileCardIds?p.setProfileCardIds(e,t):p.setActiveDeckIds(t)},getProgress:p.getProgress,getCoins:p.getCoins,onSaveProgress:p.onSaveProgress,onGoFish:()=>{$.close(),p.onGoFish?.()},onOpenInspect:p.getProgress?e=>{m(e,p.getProgress(),{onMutated:()=>{p.onSaveProgress?.(),X()},onGoFish:()=>{$.close(),p.onGoFish?.()}})}:void 0,onRequestRender:()=>{T&&E===`hub`&&D===`deck`&&X()},onPlayClick:()=>L(`click`)});w.addEventListener(`click`,e=>{T&&E===`hub`&&D===`deck`&&W.handleClick(e)});let G=(e,t)=>{let n;try{n=i(e)}catch{return``}let a=d(n.id),o=S(n.rarity),s=r[n.fishType];return`
      <div class="bm-mini-fish" data-tier="${o}" data-fish-type="${n.fishType}">
        <div class="bm-mini-fish-top">
          <img class="bm-ico" src="${x(n.fishType)}" alt="${s.label}" title="${s.label}" />
          <span class="bm-mini-fish-cost">${t?y(t):s.shortLabel}</span>
        </div>
        <div class="bm-mini-fish-art-wrap">
          <img class="bm-mini-fish-art" src="${a}" alt="${y(n.name)}" />
        </div>
        <div class="bm-mini-fish-name">${y(n.name)}</div>
      </div>`},K=()=>{let e=B(),n=e.reduce((e,n)=>e+(n.power??t(n)),0),r=[0,1,2].map(t=>{let n=e[t];if(!n)return`
            <div class="bm-arena-team-slot is-empty ${t===0?`is-lead`:``}">
              <img class="bm-arena-team-empty-ico" src="${_}" alt="" />
            </div>`;let r;try{r=i(n.speciesId)}catch{return``}let a=S(r.rarity),o=n.level??1;return`
          <div class="bm-arena-team-slot ${t===0?`is-lead`:``}" data-tier="${a}">
            <img class="bm-arena-team-type" src="${x(r.fishType)}" alt="${r.fishType}" />
            <img class="bm-arena-team-fish" src="${d(r.id)}" alt="${y(r.name)}" />
            <span class="bm-arena-team-rank">${o>=10?`MAX`:`LV ${o}`}</span>
          </div>`}).join(``);return`
      <section class="bm-arena-team-bar" aria-label="Your Team">
        <div class="bm-arena-team-head">
          <div class="bm-arena-team-copy">
            <span class="bm-arena-team-kicker">YOUR TEAM</span>
            <strong class="bm-arena-team-profile">3v3 BATTLE SQUAD</strong>
          </div>
          <span class="bm-stat-plaque is-gold" data-team-pwr="${n}">TEAM PWR ${v(n)}</span>
        </div>
        <div class="bm-arena-team-body">
          <div class="bm-arena-team-portraits">${r}</div>
          <button
            type="button"
            class="bm-arena-edit-deck-btn"
            data-bm-act="edit-deck"
          >EDIT DECK</button>
        </div>
      </section>`},q=(e,t,n)=>{let r=V(e.regionId),a=e.kind===`ocean_boss`,o=a?n[e.regionId]??0:0,s=a?o>=(e.bossTier??1):t.has(e.id),c=l(e),u=s?e.rewards.rematchCoins:e.rewards.firstWinCoins,d=e.rewards.freeBoosterPacks??(a?e.bossTier??1:1),f=C(e.rewards.freeBoosterRegion??e.regionId),p=a?`abyssal`:S(i(e.teamIds[0]).rarity),m=a?`<span class="bm-tag ${o>0?`is-good`:`is-sealed`}">${o>0?`BOSS T${e.bossTier}`:`OCEAN BOSS`}</span>`:s?`<span class="bm-tag is-good">CLEARED</span>`:r?`<span class="bm-tag">LV ${e.enemyCardLevel??1}</span>`:`<span class="bm-tag is-sealed">LOCKED</span>`;return`
      <article class="bm-plaque ${r?``:`is-locked`}" data-tier="${p}" data-encounter-id="${y(e.id)}" data-encounter-kind="${e.kind}">
        <div class="bm-encounter-head">
          <div class="bm-encounter-copy">
            <div class="bm-encounter-title">${y(e.name)}</div>
            <div class="bm-encounter-sub">${y(e.regionName)}</div>
          </div>
          ${m}
        </div>
        <div class="bm-mini-team">
          ${e.teamIds.map(e=>G(e)).join(``)}
        </div>
        <div class="bm-meta-row">
          <span class="bm-stat-plaque" data-foe-pwr="${c}">FOE PWR ${v(c)}</span>
          <span class="bm-stat-plaque is-good"><img class="bm-ico" src="${ee}" alt="" />${d}x ${y(f.toUpperCase())} PACK</span>
          <span class="bm-stat-plaque is-gold"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>${v(u)}</span>
        </div>
        ${r?`<button type="button" class="bm-btn is-emerald" data-bm-act="quick-fight" data-enc-id="${y(e.id)}">
                ${s?`REMATCH`:`FIGHT`}
              </button>`:`<button type="button" class="bm-btn" disabled>UNLOCK ${y(e.regionName.toUpperCase())}</button>`}
      </article>`},J=()=>{let e=p.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=H();return`
      ${K()}
      <div class="bm-section-bar">
        <h3>Regional Champions</h3>
        <span>${r.length} CHAMPIONS</span>
      </div>
      <div class="bm-encounter-list" id="bm-champions-ladder">
        ${r.map(e=>q(e,t,n)).join(``)}
      </div>
      <div class="bm-section-bar">
        <h3>Ocean Boss Lairs</h3>
        <span>${i.length} BOSSES</span>
      </div>
      <div class="bm-encounter-list" id="bm-bosses-ladder">
        ${i.map(e=>q(e,t,n)).join(``)}
      </div>`},te=()=>{let e=k;if(!e)return``;let n=B(),r=n.reduce((e,n)=>e+(n.power??t(n)),0),i=l(e);return`
      <div class="bm-plaque" data-tier="${e.kind===`ocean_boss`?`abyssal`:`rare`}">
        <div class="bm-section-heading">
          <h3>${y(e.name)}</h3>
          <span class="bm-stat-plaque">FOE PWR ${v(i)}</span>
        </div>
        <p class="bm-muted">${y(e.regionName)}</p>
        ${e.bossTrait?`<div class="bm-atlas-hint"><strong>${y(e.bossTrait.name)}:</strong> ${y(e.bossTrait.desc)}</div>`:``}
        <div class="bm-mini-team">
          ${e.teamIds.map(e=>G(e)).join(``)}
        </div>
      </div>

      <div class="bm-plaque" data-tier="uncommon">
        <div class="bm-section-heading">
          <h3>Your Team</h3>
          <span class="bm-stat-plaque is-gold">TEAM PWR ${v(r)}</span>
        </div>
        <div class="bm-mini-team">
          ${n.map(e=>G(e.speciesId,`LV ${e.level??1}`)).join(``)}
        </div>
        <div class="bm-btn-row">
          <button type="button" class="bm-btn is-emerald" data-bm-act="launch-battle">FIGHT</button>
          <button type="button" class="bm-btn is-secondary" data-bm-act="edit-deck">EDIT DECK</button>
        </div>
      </div>`},ne=()=>{let e=A,t=k;if(!e||!t)return``;let n=e.winner===`player`,r=Math.max(0,3-e.playerKOs),i=n&&!!e.overkillBonus&&(e.overkillBonusCoins??0)>0,a=i?e.overkillBonusCoins??0:0,o=t.rewards.freeBoosterPacks??0,s=C(t.rewards.freeBoosterRegion??t.regionId);return`
      <div class="bm-plaque bm-result-banner ${n?``:`is-defeat`}" data-tier="${n?`legendary`:`abyssal`}">
        <h3>${n?`VICTORY`:`DEFEAT`}</h3>
        <p class="bm-muted">${y(t.name)}</p>
        <div class="bm-result-grid">
          <div class="bm-result-stat"><span>Turns</span><b>${e.rounds}</b></div>
          <div class="bm-result-stat"><span>Strong Hits</span><b>${e.edgeHits}</b></div>
          <div class="bm-result-stat"><span>Survivors</span><b>${r}/3</b></div>
        </div>
      </div>

      ${n?`<div class="bm-plaque bm-victory-rewards-plaque" data-tier="uncommon">
              <div class="bm-section-heading"><h3>Battle Rewards</h3><span class="bm-tag is-good">EARNED</span></div>
              <div class="bm-reward-rollup-list">
                <div class="bm-reward-line">
                  <span class="bm-reward-label"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>BATTLE COINS</span>
                  <b class="bm-rollup-coins" data-rollup-target="${e.coinsEarned}">+0 C</b>
                </div>
                ${i?`<div class="bm-reward-line is-overkill" data-overkill-bonus="true">
                        <span class="bm-reward-label">OVERKILL! +15% COINS</span>
                        <b class="bm-rollup-overkill" data-rollup-target="${a}">+0 C</b>
                      </div>`:``}
              </div>
              ${o>0?`<div class="bm-meta-row">
                      <span class="bm-tag is-good">+${o}x ${y(s.toUpperCase())} 3D BOOSTER PACK</span>
                    </div>`:``}
            </div>`:``}

      <div class="bm-plaque" data-tier="common">
        ${!n&&t.tip?`<p class="bm-muted bm-tip-copy"><strong>Tip:</strong> ${y(t.tip)}</p>`:``}
        <div class="bm-btn-row">
          ${O?`<button type="button" class="bm-btn is-emerald" data-bm-act="close-modal">RETURN TO SEA</button>
                 <button type="button" class="bm-btn is-secondary" data-bm-act="retry-battle">REMATCH</button>`:`<button type="button" class="bm-btn is-emerald" data-bm-act="back-to-hub">BACK TO ARENA</button>
                 <button type="button" class="bm-btn is-secondary" data-bm-act="retry-battle">REMATCH</button>`}
        </div>
      </div>`},Y=()=>{let e=k;if(!e)return;R(),E=`battle`,X();let t=w.querySelector(`.bm-battle-mount`);if(!t)return;let n=B();j=new f(t,{devMode:!1,embedded:!0,encounter:e,playerTeam:n,relicModifiers:p.getRelicModifiers?.(),audio:p.audio,onComplete:t=>{A=t;let n=e,r=t.winner===`player`&&t.overkillBonus&&(t.overkillBonusCoins??0)>0?t.overkillBonusCoins??0:0;r>0&&(typeof p.addCoins==`function`?p.addCoins(r,`overkill_bonus`):n={...n,rewards:{...n.rewards,firstWinCoins:n.rewards.firstWinCoins+r,rematchCoins:n.rewards.rematchCoins+r}}),p.onEncounterComplete?.(t,n)},onClose:()=>{if(R(),A)E=`result`;else if(O){$.close();return}else E=`hub`;X()}})},X=()=>{if(P(),!T)return;let e=E===`battle`?k?.name??`Tide Arena`:E===`briefing`?`Ocean Boss Challenge`:E===`result`?`Battle Summary`:`Tide Arena`,t=E===`hub`?`3v3 Fish Card Battle Arena`:k?.regionName??`Harbor Dock`,n=E===`hub`&&!O,r=[{id:`arena`,label:`BATTLE`},{id:`deck`,label:`DECK`}],i=``;i=E===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:E===`briefing`?te():E===`result`?ne():D===`deck`?W.renderHtml():J(),w.innerHTML=`
      <div class="bm-shell ${E===`battle`?`is-battle-mode`:``}">
        ${E===`battle`?``:`<header class="bm-header">
                <div class="bm-header-title">
                  <h2>${y(e)}</h2>
                  <span class="bm-header-sub">${y(t)}</span>
                </div>
                <div class="bm-header-actions" style="display:flex;align-items:center;gap:0.4rem;">
                  <span class="bm-help-slot"></span>
                  <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">Close</button>
                </div>
              </header>`}
        ${n?`<nav class="bm-tabs is-two-tabs" aria-label="Tide Arena sections">
                ${r.map(e=>`<button type="button" class="bm-tab ${D===e.id?`is-active`:``}" data-bm-act="switch-tab" data-tab="${e.id}" aria-pressed="${D===e.id?`true`:`false`}">${e.label}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${E===`battle`?`is-battle-stage`:``}">
          ${i}
        </div>
      </div>`;let o=w.querySelector(`.bm-help-slot`);o&&o.replaceChildren(a(`tide_arena`)),re(),E===`result`&&A?.winner===`player`&&I()},re=()=>{w.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.bmAct;if(t===`close-modal`)$.close();else if(t===`switch-tab`){let t=e.dataset.tab===`deck`?`deck`:`arena`;L(`tab`),D=t,X()}else if(t===`edit-deck`){if(L(`tab`),p.onOpenCardBookTeam&&!O){$.close(),p.onOpenCardBookTeam();return}O=!1,D=`deck`,E=`hub`,X()}else if(t===`quick-fight`){let t=e.dataset.encId,{champions:n,bosses:r}=H(),i=[...n,...r].find(e=>e.id===t);i&&(L(`click`),k=i,A=null,Y())}else t===`launch-battle`||t===`retry-battle`?(L(`click`),A=null,Y()):t===`back-to-hub`&&(L(`tab`),O=!1,E=`hub`,D=`arena`,A=null,X())})})},Z=e=>{e.target===w&&E!==`battle`&&$.close()};w.addEventListener(`click`,Z);let Q=e=>{e.key===`Escape`&&T&&E!==`battle`&&$.close()};window.addEventListener(`keydown`,Q);let $={open(e){T=!0,O=!1,E=`hub`,D=e===`deck`?`deck`:`arena`,k=null,A=null,w.hidden=!1,L(`open`),X()},openDirectEncounter(e){T=!0,O=!0,k=e,A=null,E=`briefing`,w.hidden=!1,L(`open`),X()},close(){T&&(T=!1,P(),R(),w.hidden=!0,L(`close`),p.onClose?.())},isOpen(){return T},refresh(){T&&E!==`battle`&&X()},destroy(){P(),R(),w.removeEventListener(`click`,Z),window.removeEventListener(`keydown`,Q),w.remove()}};return $}export{w as createBattleModal};