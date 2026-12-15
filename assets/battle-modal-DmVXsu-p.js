import{Ba as e,Ia as t,Ka as n,_a as r,ga as i,u as a,za as o,zs as s}from"./island-CJVgnSiE.js";import{I as c,L as l,R as u,z as d}from"./index-Dl0xkEGl.js";import{t as f}from"./battle-ui-ISvC2Wg7.js";import{o as p}from"./catalog-DEKdLfa_.js";import{n as m}from"./fish-card-inspect-CpxNQXZV.js";var h=new Intl.NumberFormat(`en-US`),g=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`],ee=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,_=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,v=new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href,te=new URL(new URL(`icon_lock_closed-ByA_TpO1.webp`,import.meta.url).href,``+import.meta.url).href,y={shallow:new URL(new URL(`arena_bg_shallow-zs_7yPxK.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`arena_bg_amber-zvced-Gn.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`arena_bg_reef-dkrY6v7E.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`arena_bg_ocean-DdCxZ62E.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`arena_bg_fog-C-13FHO4.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`arena_bg_strange-DL52l1Lb.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`arena_bg_rift-CKDfB256.webp`,import.meta.url).href,``+import.meta.url).href};function b(e){return y[C(e)]??y.reef}function x(e){return h.format(Math.max(0,Math.round(e)))}function S(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function C(e){return e===`shallows`?`shallow`:e}function w(e){switch(C(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function T(t,r){let i=[];for(let t of r)try{i.push(e(t).fishType)}catch{}let a=t.map(t=>{let r=t.power??o(t),a=`Swarm`;try{a=e(t.speciesId).fishType}catch{a=`Swarm`}let s=0;for(let e of i){let t=n(a,e);t>1.05?s+=1:t<.95&&(s-=.7)}return{card:t,effectiveScore:r*(1+s*.24),pwr:r}});a.sort((e,t)=>t.effectiveScore-e.effectiveScore||t.pwr-e.pwr);let s=[],c=new Set;for(let e of a){if(s.length>=3)break;c.has(e.card.speciesId)||(s.push(e.card.uid),c.add(e.card.speciesId))}return s}function E(e){let n=e.container??document.body,h=document.createElement(`div`);h.className=`bm-backdrop`,h.hidden=!0,h.setAttribute(`role`,`dialog`),h.setAttribute(`aria-modal`,`true`),h.setAttribute(`aria-label`,`Tide Arena`),n.appendChild(h);let y=!1,E=`hub`,D=`champions`,O=null,k=!1,A=null,j=null,M=null,N=[],P=[],F=null,I=null,L=[],R=()=>{for(;L.length>0;)L.pop()?.destroy()},z=()=>{for(let e of N)e();N=[];for(let e of P)window.clearTimeout(e);P=[]},ne=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,re=()=>{z();let e=ne(),t=e=>`+${x(e)} C`,n=h.querySelector(`.bm-rollup-coins`);if(n){let r=Number(n.dataset.rollupTarget??0),i=n.closest(`.bm-reward-line`);N.push(a(n,0,r,e?0:520,{format:t,container:i}))}let r=h.querySelector(`.bm-rollup-overkill`);if(r){let n=Number(r.dataset.rollupTarget??0),i=r.closest(`.bm-reward-line`),o=()=>{r.isConnected&&N.push(a(r,0,n,e?0:420,{format:t,container:i}))};e?o():P.push(window.setTimeout(o,220))}},B=t=>{try{let n=e.audio;if(n&&typeof n.playUiSound==`function`){n.playUiSound(t);return}let r=e.audio;r&&typeof r.playUiClick==`function`&&r.playUiClick()}catch{}},V=()=>{M&&=(M.destroy(),null)},ie=e=>{F=e,I!==null&&window.clearTimeout(I),I=window.setTimeout(()=>{F=null,I=null;let e=h.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2e3)},H=()=>{let n=e.getBinder(),r=[];for(let e of n)try{r.push(t(e))}catch{}if(r.length>=3)return r;let i=[...r];for(let e of l){if(i.length>=3)break;i.some(t=>t.speciesId===e.speciesId)||i.push(t(e))}return i},U=()=>{let t=H(),n=e.getActiveDeckIds(),r=[];for(let e of n){let n=t.find(t=>t.uid===e||`card_${t.speciesId}`===e);if(n&&!r.some(e=>e.speciesId===n.speciesId)&&r.push(n),r.length===3)break}for(let e of t){if(r.length===3)break;r.some(t=>t.speciesId===e.speciesId)||r.push(e)}return r.slice(0,3)},W=t=>{let n=C(t);return n===`shallow`||e.getUnlockedRegions().map(C).includes(n)},G=()=>{let t=e.getArenaProgress().bossTierCleared??{},n=g.map(e=>{let n=t[e]??0,r=Math.max(1,Math.min(3,n+1));return d(e,r)}),r=e.getEncounters?.();return{champions:r&&r.length>0?r.filter(e=>e.kind===`league`):c,bosses:n}},K=(e,t,n)=>e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),ae=(e,t,n)=>{if(e.length===0)return null;let r=e.find(e=>W(e.regionId)&&!K(e,t,n));if(r)return r;let i=e.filter(e=>W(e.regionId));return i.length>0?i[i.length-1]:e[0]},q=()=>{let t=e.getArenaProgress(),n=new Set(t.defeatedEncounterIds??[]),r=t.bossTierCleared??{},{champions:i,bosses:a}=G(),o=D===`bosses`?a:i,s=o.find(e=>e.id===O)??null;return s||(s=ae(o,n,r),O=s?.id??null),{champions:i,bosses:a,activeList:o,selected:s,defeated:n,bossTiers:r}},J=(t,n,a)=>{R();let s=new Map;for(let t of e.getBinder())s.set(t.speciesId,t);h.querySelectorAll(`[data-bm-foe-slot]`).forEach(e=>{let a=t[Number(e.dataset.bmFoeSlot??-1)];if(!a)return;let o=p[a],s=i({speciesId:a,level:n,coinValue:o?.value??15}),c=r(s,{compact:!0,interactive:!1});L.push(c),e.replaceChildren(c.root)}),h.querySelectorAll(`[data-bm-team-slot]`).forEach(e=>{let t=a[Number(e.dataset.bmTeamSlot??-1)];if(!t)return;let n=s.get(t.speciesId),c=p[t.speciesId],l=n?.bestCardFactor??1,u=t.power??o(t),d=i({speciesId:t.speciesId,level:t.level??1,sizeFactor:l,isTrophy:l>=1.25,coinValue:Math.max(1,Math.round((c?.value??15)*l)),mutationId:n?.activeMutationId??t.mutation??null,isChaseArt:!!(n?.hasChaseArt&&n?.activeArtMode===`chase`),cardPower:u}),f=r(d,{compact:!0,interactive:!1});L.push(f),e.replaceChildren(f.root)})},oe=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:r}=q();if(!t)return``;let i=U(),a=i.reduce((e,t)=>e+(t.power??o(t)),0),s=u(t),c=W(t.regionId),l=t.kind===`ocean_boss`,d=K(t,n,r),f=e.map(e=>{let i=e.id===t.id,a=W(e.regionId),o=K(e,n,r),s=w(e.regionId),c=e.kind===`ocean_boss`?`T${e.bossTier??1}`:`LV ${e.enemyCardLevel??1}`;return`
          <button
            type="button"
            class="bm-shield-btn ${a?i?`is-active`:o?`is-cleared`:`is-unlocked`:`is-locked`}"
            data-bm-act="select-encounter"
            data-enc-id="${S(e.id)}"
            aria-pressed="${i?`true`:`false`}"
            aria-label="${S(e.regionName)} - ${S(e.name)}"
          >
            <span class="bm-shield-reg">${S(s)}</span>
            ${a?o&&!i?`<span class="bm-shield-check" aria-hidden="true">&#10003;</span>`:`<span class="bm-shield-lv">${S(c)}</span>`:`<img class="bm-shield-lock" src="${te}" alt="Locked" />`}
            ${i?`<span class="bm-shield-active-tag">ACTIVE</span>`:``}
          </button>`}).join(``),p=[0,1,2].map(e=>`<div class="bm-v11-card-slot" data-bm-foe-slot="${e}"></div>`).join(``),m=a/Math.max(1,s),h=m>=1.1?{label:`FAVORED`,cls:`is-favored`}:m>=.85?{label:`EVEN`,cls:`is-even`}:{label:`TOUGH`,cls:`is-tough`},g=d?t.rewards.rematchCoins:t.rewards.firstWinCoins,y=t.rewards.freeBoosterPacks??(l?t.bossTier??1:1),C=w(t.rewards.freeBoosterRegion??t.regionId),T=l?`T${t.bossTier??1}`:`LV ${t.enemyCardLevel??1}`,E=[0,1,2].map(e=>{let t=i[e];return t?`
          <button
            type="button"
            class="bm-v11-team-btn"
            data-bm-act="inspect-team-card"
            data-species-id="${S(t.speciesId)}"
            aria-label="Inspect ${S(t.speciesId)}"
          >
            <div class="bm-v11-card-slot" data-bm-team-slot="${e}"></div>
          </button>`:`
            <div class="bm-v11-empty-slot">
              <img class="bm-team-empty-ico" src="${ee}" alt="" />
            </div>`}).join(``);return`
      <div class="bm-shield-rail-wrap">
        <div class="bm-shield-rail" id="bm-shield-rail" role="tablist" aria-label="Arena Regions">
          ${f}
        </div>
      </div>

      <section class="bm-hero-stage" id="bm-hero-stage" data-encounter-id="${S(t.id)}" style="--bm-region-bg: url('${b(t.regionId)}')">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <span class="bm-stage-region-ribbon">${S(t.regionName.toUpperCase())}</span>
            <h3 class="bm-stage-opp-name">${S(t.name)}</h3>
          </div>
          <div class="bm-stage-lv-crest" aria-label="${S(T)}">
            <span class="bm-crest-kicker">${l?`BOSS`:`LV`}</span>
            <strong class="bm-crest-num">${l?t.bossTier??1:t.enemyCardLevel??1}</strong>
          </div>
        </div>
        <div class="bm-foe-row">
          ${p}
        </div>
        <div class="bm-stage-loot-row">
          <div class="bm-stage-pwr-group">
            <span class="bm-stat-plaque" data-foe-pwr="${s}">FOE PWR ${x(s)}</span>
            <span class="bm-verdict-ribbon ${h.cls}">${h.label}</span>
          </div>
          <div class="bm-stage-reward-group">
            ${y>0?`<span class="bm-stat-plaque is-loot"><img class="bm-ico" src="${_}" alt="" />+${y} ${S(C)} PACK</span>`:``}
            <span class="bm-stat-plaque is-gold">+${x(g)}<img class="bm-ico" src="${v}" alt="" /></span>
          </div>
        </div>
      </section>

      <section class="bm-team-dock" id="bm-team-dock" aria-label="Your Team">
        <div class="bm-team-dock-head">
          <div class="bm-team-dock-left">
            <span class="bm-team-dock-title">YOUR TEAM</span>
            <span class="bm-stat-plaque is-gold" data-team-pwr="${a}">PWR ${x(a)}</span>
          </div>
          <div class="bm-team-dock-actions">
            <button type="button" class="bm-dock-counter-btn" id="bm-auto-counter-btn" data-bm-act="auto-counter">
              AUTO COUNTER
            </button>
            <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">
              CARDS
            </button>
          </div>
        </div>
        <div class="bm-team-slots">
          ${E}
        </div>
        <div class="bm-battle-cta-row">
          ${c?`<button type="button" class="bm-hero-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${S(t.id)}">
                  ${d?`REMATCH!`:`BATTLE!`}
                </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
                  UNLOCK ${S(t.regionName.toUpperCase())}
                </button>`}
        </div>
      </section>`},se=()=>{let e=A;if(!e)return``;let t=U().reduce((e,t)=>e+(t.power??o(t)),0),n=u(e);return`
      <section class="bm-hero-stage is-briefing" style="--bm-region-bg: url('${b(e.regionId)}')">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <span class="bm-stage-region-ribbon">${S(e.regionName.toUpperCase())}</span>
            <h3 class="bm-stage-opp-name">${S(e.name)}</h3>
          </div>
          <span class="bm-stat-plaque">FOE PWR ${x(n)}</span>
        </div>
        <div class="bm-foe-row">
          ${[0,1,2].map(e=>`<div class="bm-v11-card-slot" data-bm-foe-slot="${e}"></div>`).join(``)}
        </div>
      </section>

      <section class="bm-team-dock">
        <div class="bm-team-dock-head">
          <span class="bm-team-dock-title">YOUR TEAM</span>
          <span class="bm-stat-plaque is-gold">PWR ${x(t)}</span>
        </div>
        <div class="bm-team-slots">
          ${[0,1,2].map(e=>`<div class="bm-v11-card-slot" data-bm-team-slot="${e}"></div>`).join(``)}
        </div>
        <div class="bm-battle-cta-row">
          <button type="button" class="bm-hero-battle-btn" data-bm-act="launch-battle">BATTLE!</button>
        </div>
      </section>`},ce=()=>{let e=j,t=A;if(!e||!t)return``;let n=e.winner===`player`,r=Math.max(0,3-e.playerKOs),i=n&&!!e.overkillBonus&&(e.overkillBonusCoins??0)>0,a=i?e.overkillBonusCoins??0:0,o=t.rewards.freeBoosterPacks??0,s=w(t.rewards.freeBoosterRegion??t.regionId);return`
      <section class="bm-result-sheet ${n?`is-victory`:`is-defeat`}">
        <div class="bm-stage-region-ribbon">${n?`VICTORY`:`DEFEAT`}</div>
        <h3 class="bm-result-title">${S(t.name)}</h3>
        <div class="bm-result-stats">
          <div class="bm-result-stat-box"><span>TURNS</span><b>${e.rounds}</b></div>
          <div class="bm-result-stat-box"><span>STRONG HITS</span><b>${e.edgeHits}</b></div>
          <div class="bm-result-stat-box"><span>SURVIVORS</span><b>${r}/3</b></div>
        </div>
        ${n?`<div class="bm-result-rewards">
                <div class="bm-reward-line">
                  <span class="bm-reward-label"><img class="bm-ico" src="${v}" alt="" />BATTLE COINS</span>
                  <b class="bm-rollup-coins" data-rollup-target="${e.coinsEarned}">+0 C</b>
                </div>
                ${i?`<div class="bm-reward-line is-overkill" data-overkill-bonus="true">
                        <span class="bm-reward-label">OVERKILL! +15% COINS</span>
                        <b class="bm-rollup-overkill" data-rollup-target="${a}">+0 C</b>
                      </div>`:``}
                ${o>0?`<div class="bm-reward-line">
                        <span class="bm-reward-label"><img class="bm-ico" src="${_}" alt="" />${S(s)} BOOSTER PACK</span>
                        <b>+${o} PACK</b>
                      </div>`:``}
              </div>`:t.tip?`<p class="bm-tip-copy"><strong>Tip:</strong> ${S(t.tip)}</p>`:``}
        <div class="bm-result-actions">
          ${k?`<button type="button" class="bm-hero-battle-btn" data-bm-act="close-modal">RETURN TO SEA</button>
                 <button type="button" class="bm-dock-cards-btn" data-bm-act="retry-battle">REMATCH</button>`:`<button type="button" class="bm-hero-battle-btn" data-bm-act="back-to-hub">BACK TO ARENA</button>
                 <button type="button" class="bm-dock-cards-btn" data-bm-act="retry-battle">REMATCH</button>`}
        </div>
      </section>`},Y=()=>{let t=A;if(!t)return;F=null,I!==null&&(window.clearTimeout(I),I=null),R(),V(),E=`battle`,X();let n=h.querySelector(`.bm-battle-mount`);if(!n)return;let r=U();M=new f(n,{devMode:!1,embedded:!0,encounter:t,playerTeam:r,relicModifiers:e.getRelicModifiers?.(),audio:e.audio,onComplete:n=>{j=n;let r=t,i=n.winner===`player`&&n.overkillBonus&&(n.overkillBonusCoins??0)>0?n.overkillBonusCoins??0:0;i>0&&(typeof e.addCoins==`function`?e.addCoins(i,`overkill_bonus`):r={...r,rewards:{...r.rewards,firstWinCoins:r.rewards.firstWinCoins+i,rematchCoins:r.rewards.rematchCoins+i}}),e.onEncounterComplete?.(n,r)},onClose:()=>{if(V(),j)E=`result`;else if(k){$.close();return}else E=`hub`;X()}})},X=()=>{if(z(),R(),!y)return;let{champions:e,bosses:t,selected:n,defeated:r,bossTiers:i}=q(),a=e.filter(e=>r.has(e.id)).length,o=t.filter(e=>(i[e.regionId]??0)>=1).length,c=E===`battle`?A?.name??`TIDE ARENA`:E===`briefing`?`OCEAN BOSS`:E===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,l=E===`hub`?D===`bosses`?`OCEAN BOSSES ${o} / ${t.length}`:`REGIONAL CHAMPIONS ${a} / ${e.length}`:A?.regionName.toUpperCase()??`HARBOR DOCK`,u=E===`hub`&&!k,d=``;d=E===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:E===`briefing`?se():E===`result`?ce():oe(),h.innerHTML=`
      <div class="bm-shell ${E===`battle`?`is-battle-mode`:``}">
        ${E===`battle`?``:`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${S(c)}</h2>
                  <span class="bm-header-sub">${S(l)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`}
        ${u?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                <button type="button" class="bm-tab ${D===`champions`?`is-active`:``}" data-bm-act="switch-tab" data-tab="champions" aria-pressed="${D===`champions`?`true`:`false`}">CHAMPIONS (${a}/${e.length})</button>
                <button type="button" class="bm-tab ${D===`bosses`?`is-active`:``}" data-bm-act="switch-tab" data-tab="bosses" aria-pressed="${D===`bosses`?`true`:`false`}">BOSSES (${o}/${t.length})</button>
              </nav>`:``}
        <div class="bm-body ${E===`battle`?`is-battle-stage`:``}">
          ${d}
        </div>
        <div class="bm-toast" role="status" ${F?``:`hidden`}>${F?S(F):``}</div>
      </div>`;let f=h.querySelector(`.bm-help-slot`);if(f&&f.replaceChildren(s(`tide_arena`)),E===`hub`&&n){let e=n.enemyCardLevel??(n.bossTier?n.bossTier*3:1);J(n.teamIds,e,U())}else if(E===`briefing`&&A){let e=A.enemyCardLevel??(A.bossTier?A.bossTier*3:1);J(A.teamIds,e,U())}let p=h.querySelector(`.bm-shield-btn.is-active`);p&&typeof p.scrollIntoView==`function`&&p.scrollIntoView({behavior:`auto`,inline:`center`,block:`nearest`}),le(),E===`result`&&j?.winner===`player`&&re()},le=()=>{h.querySelectorAll(`[data-bm-act]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.bmAct;if(n===`close-modal`)$.close();else if(n===`switch-tab`){let e=t.dataset.tab===`bosses`?`bosses`:`champions`;e!==D&&(B(`tab`),D=e,O=null,X())}else if(n===`select-encounter`){let e=t.dataset.encId;e&&e!==O&&(B(`click`),O=e,X())}else if(n===`auto-counter`){let{selected:t}=q();if(!t)return;let n=T(H(),t.teamIds);n.length>0&&(e.setActiveDeckIds(n),e.onSaveProgress?.(),B(`click`),ie(`AUTO COUNTER TEAM EQUIPPED`),X())}else if(n===`edit-deck`){if(B(`tab`),e.onOpenCardBookTeam&&!k){$.close(),e.onOpenCardBookTeam();return}}else if(n===`inspect-team-card`){let n=t.dataset.speciesId;n&&e.getProgress&&(B(`click`),m(n,e.getProgress(),{onMutated:()=>{e.onSaveProgress?.(),X()},onGoFish:()=>{$.close(),e.onGoFish?.()}}))}else if(n===`quick-fight`){let e=t.dataset.encId,{champions:n,bosses:r}=G(),i=[...n,...r].find(t=>t.id===e);i&&W(i.regionId)&&(B(`click`),A=i,j=null,Y())}else n===`launch-battle`||n===`retry-battle`?(B(`click`),j=null,Y()):n===`back-to-hub`&&(B(`tab`),k=!1,E=`hub`,j=null,X())})})},Z=e=>{e.target===h&&E!==`battle`&&$.close()};h.addEventListener(`click`,Z);let Q=e=>{e.key===`Escape`&&y&&E!==`battle`&&$.close()};window.addEventListener(`keydown`,Q);let $={open(t){t===`deck`&&e.onOpenCardBookTeam?e.onOpenCardBookTeam():(y=!0,k=!1,E=`hub`,D=t===`bosses`?`bosses`:`champions`,O=null,A=null,j=null,h.hidden=!1,B(`open`),X())},openDirectEncounter(e){y=!0,k=!0,A=e,j=null,E=`briefing`,h.hidden=!1,B(`open`),X()},close(){y&&(y=!1,z(),R(),V(),h.hidden=!0,B(`close`),e.onClose?.())},isOpen(){return y},refresh(){y&&E!==`battle`&&X()},destroy(){z(),R(),V(),I!==null&&(window.clearTimeout(I),I=null),h.removeEventListener(`click`,Z),window.removeEventListener(`keydown`,Q),h.remove()}};return $}export{T as buildAutoCounterDeckIds,E as createBattleModal};