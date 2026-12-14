import{t as e}from"./battle-deck-builder-B42U-P7k.js";import{Ba as t,Fs as n,La as r,Na as i,Va as a,u as o}from"./island-DOOssisX.js";import{I as s,L as c,R as l,z as u}from"./index-EEP3Mzgm.js";import{n as d,t as f}from"./battle-ui-DIlxr9Q4.js";import{n as p}from"./battle-vfx-C-9uqnOa.js";import{n as m}from"./fish-card-inspect-CLBeYEGM.js";var h=new Intl.NumberFormat(`en-US`),g=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`],_=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,v=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href;function y(e){return h.format(Math.max(0,Math.round(e)))}function b(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function x(e){return e===`shallows`?`shallow`:e}function S(e){return i[e].shieldUrl||p(i[e].iconKey)}function C(e){let t=(e??`common`).toLowerCase();return t===`uncommon`?`uncommon`:t===`rare`?`rare`:t===`exotic`?`exotic`:t===`legendary`?`legendary`:t===`mythic`?`mythic`:t===`ancient`?`ancient`:t===`abyssal`?`abyssal`:`common`}function w(e){switch(e){case`shallow`:return`Shallow`;case`amber`:return`Amber`;case`reef`:return`Reef`;case`ocean`:return`Ocean`;case`fog`:return`Fog`;case`strange`:return`Strange`;case`rift`:return`Rift`;default:return`Harbor`}}function T(p){let h=p.container??document.body,T=document.createElement(`div`);T.className=`bm-backdrop`,T.hidden=!0,T.setAttribute(`role`,`dialog`),T.setAttribute(`aria-modal`,`true`),T.setAttribute(`aria-label`,`Tide Arena`),h.appendChild(T);let E=!1,D=`hub`,O=`arena`,k=!1,A=null,j=null,M=null,N=[],P=[],F=()=>{for(let e of N)e();N=[];for(let e of P)window.clearTimeout(e);P=[]},I=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,L=()=>{F();let e=I(),t=e=>`+${y(e)} C`,n=T.querySelector(`.bm-rollup-coins`);if(n){let r=Number(n.dataset.rollupTarget??0),i=n.closest(`.bm-reward-line`);N.push(o(n,0,r,e?0:520,{format:t,container:i}))}let r=T.querySelector(`.bm-rollup-overkill`);if(r){let n=Number(r.dataset.rollupTarget??0),i=r.closest(`.bm-reward-line`),a=()=>{r.isConnected&&N.push(o(r,0,n,e?0:420,{format:t,container:i}))};e?a():P.push(window.setTimeout(a,220))}},R=e=>{try{let t=p.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=p.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},z=()=>{M&&=(M.destroy(),null)},B=()=>{let e=p.getBinder(),t=[];for(let n of e)try{t.push(r(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of c){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(r(e))}return n},V=()=>{let e=B(),t=p.getActiveDeckIds(),n=[];for(let r of t){let t=e.find(e=>e.uid===r);if(t&&!n.some(e=>e.uid===t.uid)&&n.push(t),n.length===3)break}for(let t of e){if(n.length===3)break;n.some(e=>e.uid===t.uid)||n.push(t)}return n.slice(0,3)},H=e=>{let t=x(e);return t===`shallow`||p.getUnlockedRegions().map(x).includes(t)},U=()=>{let e=p.getArenaProgress().bossTierCleared??{},t=g.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return u(t,r)}),n=p.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):s,bosses:t}},W=()=>{let e=p.getDeckProfiles?.();return e&&e.length>0?[e[0]]:[{id:`deck_1`,name:`Battle Team`,crest:`anchor`,cardIds:p.getActiveDeckIds()}]},G=e({getProfiles:W,getActiveProfileId:()=>p.getActiveDeckProfileId?.()??W()[0]?.id??`deck_1`,onSelectProfile:()=>{},getBinderEntries:()=>p.getBinder(),getBinderCapacity:()=>86,onSetProfileCards:(e,t)=>{p.setProfileCardIds?p.setProfileCardIds(e,t):p.setActiveDeckIds(t)},getProgress:p.getProgress,getCoins:p.getCoins,onSaveProgress:p.onSaveProgress,onGoFish:()=>{$.close(),p.onGoFish?.()},onOpenInspect:p.getProgress?e=>{m(e,p.getProgress(),{onMutated:()=>{p.onSaveProgress?.(),X()},onGoFish:()=>{$.close(),p.onGoFish?.()}})}:void 0,onRequestRender:()=>{E&&D===`hub`&&O===`deck`&&X()},onPlayClick:()=>R(`click`)});T.addEventListener(`click`,e=>{E&&D===`hub`&&O===`deck`&&G.handleClick(e)});let K=(e,t)=>{let n;try{n=a(e)}catch{return``}let r=d(n.id),o=C(n.rarity),s=i[n.fishType];return`
      <div class="bm-mini-fish" data-tier="${o}" data-fish-type="${n.fishType}">
        <div class="bm-mini-fish-top">
          <img class="bm-ico" src="${S(n.fishType)}" alt="${s.label}" title="${s.label}" />
          <span class="bm-mini-fish-cost">${t?b(t):s.shortLabel}</span>
        </div>
        <div class="bm-mini-fish-art-wrap">
          <img class="bm-mini-fish-art" src="${r}" alt="${b(n.name)}" />
        </div>
        <div class="bm-mini-fish-name">${b(n.name)}</div>
      </div>`},q=()=>{let e=V(),n=e.reduce((e,n)=>e+(n.power??t(n)),0),r=[0,1,2].map(t=>{let n=e[t];if(!n)return`
            <div class="bm-arena-team-slot is-empty ${t===0?`is-lead`:``}">
              <img class="bm-arena-team-empty-ico" src="${_}" alt="" />
            </div>`;let r;try{r=a(n.speciesId)}catch{return``}let i=C(r.rarity),o=n.level??1;return`
          <div class="bm-arena-team-slot ${t===0?`is-lead`:``}" data-tier="${i}">
            <img class="bm-arena-team-type" src="${S(r.fishType)}" alt="${r.fishType}" />
            <img class="bm-arena-team-fish" src="${d(r.id)}" alt="${b(r.name)}" />
            <span class="bm-arena-team-rank">${o>=10?`MAX`:`LV ${o}`}</span>
          </div>`}).join(``);return`
      <section class="bm-arena-team-bar" aria-label="Your Team">
        <div class="bm-arena-team-head">
          <div class="bm-arena-team-copy">
            <span class="bm-arena-team-kicker">YOUR TEAM</span>
            <strong class="bm-arena-team-profile">3v3 BATTLE SQUAD</strong>
          </div>
          <span class="bm-stat-plaque is-gold" data-team-pwr="${n}">TEAM PWR ${y(n)}</span>
        </div>
        <div class="bm-arena-team-body">
          <div class="bm-arena-team-portraits">${r}</div>
          <button
            type="button"
            class="bm-arena-edit-deck-btn"
            data-bm-act="edit-deck"
          >EDIT DECK</button>
        </div>
      </section>`},J=(e,t,n)=>{let r=H(e.regionId),i=e.kind===`ocean_boss`,o=i?n[e.regionId]??0:0,s=i?o>=(e.bossTier??1):t.has(e.id),c=l(e),u=s?e.rewards.rematchCoins:e.rewards.firstWinCoins,d=e.rewards.freeBoosterPacks??(i?e.bossTier??1:1),f=w(e.rewards.freeBoosterRegion??e.regionId),p=i?`abyssal`:C(a(e.teamIds[0]).rarity),m=i?`<span class="bm-tag ${o>0?`is-good`:`is-sealed`}">${o>0?`BOSS T${e.bossTier}`:`OCEAN BOSS`}</span>`:s?`<span class="bm-tag is-good">CLEARED</span>`:r?`<span class="bm-tag">LV ${e.enemyCardLevel??1}</span>`:`<span class="bm-tag is-sealed">LOCKED</span>`;return`
      <article class="bm-plaque ${r?``:`is-locked`}" data-tier="${p}" data-encounter-id="${b(e.id)}" data-encounter-kind="${e.kind}">
        <div class="bm-encounter-head">
          <div class="bm-encounter-copy">
            <div class="bm-encounter-title">${b(e.name)}</div>
            <div class="bm-encounter-sub">${b(e.regionName)}</div>
          </div>
          ${m}
        </div>
        <div class="bm-mini-team">
          ${e.teamIds.map(e=>K(e)).join(``)}
        </div>
        <div class="bm-meta-row">
          <span class="bm-stat-plaque" data-foe-pwr="${c}">FOE PWR ${y(c)}</span>
          <span class="bm-stat-plaque is-good"><img class="bm-ico" src="${v}" alt="" />${d}x ${b(f.toUpperCase())} PACK</span>
          <span class="bm-stat-plaque is-gold"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>${y(u)}</span>
        </div>
        ${r?`<button type="button" class="bm-btn is-emerald" data-bm-act="quick-fight" data-enc-id="${b(e.id)}">
                ${s?`REMATCH`:`FIGHT`}
              </button>`:`<button type="button" class="bm-btn" disabled>UNLOCK ${b(e.regionName.toUpperCase())}</button>`}
      </article>`},ee=()=>{let e=p.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=U();return`
      ${q()}
      <div class="bm-section-bar">
        <h3>Regional Champions</h3>
        <span>${r.length} CHAMPIONS</span>
      </div>
      <div class="bm-encounter-list" id="bm-champions-ladder">
        ${r.map(e=>J(e,t,n)).join(``)}
      </div>
      <div class="bm-section-bar">
        <h3>Ocean Boss Lairs</h3>
        <span>${i.length} BOSSES</span>
      </div>
      <div class="bm-encounter-list" id="bm-bosses-ladder">
        ${i.map(e=>J(e,t,n)).join(``)}
      </div>`},te=()=>{let e=A;if(!e)return``;let n=V(),r=n.reduce((e,n)=>e+(n.power??t(n)),0),i=l(e);return`
      <div class="bm-plaque" data-tier="${e.kind===`ocean_boss`?`abyssal`:`rare`}">
        <div class="bm-section-heading">
          <h3>${b(e.name)}</h3>
          <span class="bm-stat-plaque">FOE PWR ${y(i)}</span>
        </div>
        <p class="bm-muted">${b(e.regionName)}</p>
        ${e.bossTrait?`<div class="bm-atlas-hint"><strong>${b(e.bossTrait.name)}:</strong> ${b(e.bossTrait.desc)}</div>`:``}
        <div class="bm-mini-team">
          ${e.teamIds.map(e=>K(e)).join(``)}
        </div>
      </div>

      <div class="bm-plaque" data-tier="uncommon">
        <div class="bm-section-heading">
          <h3>Your Team</h3>
          <span class="bm-stat-plaque is-gold">TEAM PWR ${y(r)}</span>
        </div>
        <div class="bm-mini-team">
          ${n.map(e=>K(e.speciesId,`LV ${e.level??1}`)).join(``)}
        </div>
        <div class="bm-btn-row">
          <button type="button" class="bm-btn is-emerald" data-bm-act="launch-battle">FIGHT</button>
          <button type="button" class="bm-btn is-secondary" data-bm-act="edit-deck">EDIT DECK</button>
        </div>
      </div>`},ne=()=>{let e=j,t=A;if(!e||!t)return``;let n=e.winner===`player`,r=Math.max(0,3-e.playerKOs),i=n&&!!e.overkillBonus&&(e.overkillBonusCoins??0)>0,a=i?e.overkillBonusCoins??0:0,o=t.rewards.freeBoosterPacks??0,s=w(t.rewards.freeBoosterRegion??t.regionId);return`
      <div class="bm-plaque bm-result-banner ${n?``:`is-defeat`}" data-tier="${n?`legendary`:`abyssal`}">
        <h3>${n?`VICTORY`:`DEFEAT`}</h3>
        <p class="bm-muted">${b(t.name)}</p>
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
                      <span class="bm-tag is-good">+${o}x ${b(s.toUpperCase())} 3D BOOSTER PACK</span>
                    </div>`:``}
            </div>`:``}

      <div class="bm-plaque" data-tier="common">
        ${!n&&t.tip?`<p class="bm-muted bm-tip-copy"><strong>Tip:</strong> ${b(t.tip)}</p>`:``}
        <div class="bm-btn-row">
          ${k?`<button type="button" class="bm-btn is-emerald" data-bm-act="close-modal">RETURN TO SEA</button>
                 <button type="button" class="bm-btn is-secondary" data-bm-act="retry-battle">REMATCH</button>`:`<button type="button" class="bm-btn is-emerald" data-bm-act="back-to-hub">BACK TO ARENA</button>
                 <button type="button" class="bm-btn is-secondary" data-bm-act="retry-battle">REMATCH</button>`}
        </div>
      </div>`},Y=()=>{let e=A;if(!e)return;z(),D=`battle`,X();let t=T.querySelector(`.bm-battle-mount`);if(!t)return;let n=V();M=new f(t,{devMode:!1,embedded:!0,encounter:e,playerTeam:n,relicModifiers:p.getRelicModifiers?.(),audio:p.audio,onComplete:t=>{j=t;let n=e,r=t.winner===`player`&&t.overkillBonus&&(t.overkillBonusCoins??0)>0?t.overkillBonusCoins??0:0;r>0&&(typeof p.addCoins==`function`?p.addCoins(r,`overkill_bonus`):n={...n,rewards:{...n.rewards,firstWinCoins:n.rewards.firstWinCoins+r,rematchCoins:n.rewards.rematchCoins+r}}),p.onEncounterComplete?.(t,n)},onClose:()=>{if(z(),j)D=`result`;else if(k){$.close();return}else D=`hub`;X()}})},X=()=>{if(F(),!E)return;let e=D===`battle`?A?.name??`Tide Arena`:D===`briefing`?`Ocean Boss Challenge`:D===`result`?`Battle Summary`:`Tide Arena`,t=D===`hub`?`3v3 Fish Card Battle Arena`:A?.regionName??`Harbor Dock`,r=D===`hub`&&!k,i=[{id:`arena`,label:`BATTLE`},{id:`deck`,label:`DECK`}],a=``;a=D===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:D===`briefing`?te():D===`result`?ne():O===`deck`?G.renderHtml():ee(),T.innerHTML=`
      <div class="bm-shell ${D===`battle`?`is-battle-mode`:``}">
        ${D===`battle`?``:`<header class="bm-header">
                <div class="bm-header-title">
                  <h2>${b(e)}</h2>
                  <span class="bm-header-sub">${b(t)}</span>
                </div>
                <div class="bm-header-actions" style="display:flex;align-items:center;gap:0.4rem;">
                  <span class="bm-help-slot"></span>
                  <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">Close</button>
                </div>
              </header>`}
        ${r?`<nav class="bm-tabs is-two-tabs" aria-label="Tide Arena sections">
                ${i.map(e=>`<button type="button" class="bm-tab ${O===e.id?`is-active`:``}" data-bm-act="switch-tab" data-tab="${e.id}" aria-pressed="${O===e.id?`true`:`false`}">${e.label}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${D===`battle`?`is-battle-stage`:``}">
          ${a}
        </div>
      </div>`;let o=T.querySelector(`.bm-help-slot`);o&&o.replaceChildren(n(`tide_arena`)),re(),D===`result`&&j?.winner===`player`&&L()},re=()=>{T.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.bmAct;if(t===`close-modal`)$.close();else if(t===`switch-tab`){let t=e.dataset.tab===`deck`?`deck`:`arena`;R(`tab`),O=t,X()}else if(t===`edit-deck`){if(R(`tab`),p.onOpenCardBookTeam&&!k){$.close(),p.onOpenCardBookTeam();return}k=!1,O=`deck`,D=`hub`,X()}else if(t===`quick-fight`){let t=e.dataset.encId,{champions:n,bosses:r}=U(),i=[...n,...r].find(e=>e.id===t);i&&(R(`click`),A=i,j=null,Y())}else t===`launch-battle`||t===`retry-battle`?(R(`click`),j=null,Y()):t===`back-to-hub`&&(R(`tab`),k=!1,D=`hub`,O=`arena`,j=null,X())})})},Z=e=>{e.target===T&&D!==`battle`&&$.close()};T.addEventListener(`click`,Z);let Q=e=>{e.key===`Escape`&&E&&D!==`battle`&&$.close()};window.addEventListener(`keydown`,Q);let $={open(e){E=!0,k=!1,D=`hub`,O=e===`deck`?`deck`:`arena`,A=null,j=null,T.hidden=!1,R(`open`),X()},openDirectEncounter(e){E=!0,k=!0,A=e,j=null,D=`briefing`,T.hidden=!1,R(`open`),X()},close(){E&&(E=!1,F(),z(),T.hidden=!0,R(`close`),p.onClose?.())},isOpen(){return E},refresh(){E&&D!==`battle`&&X()},destroy(){F(),z(),T.removeEventListener(`click`,Z),window.removeEventListener(`keydown`,Q),T.remove()}};return $}export{T as createBattleModal};