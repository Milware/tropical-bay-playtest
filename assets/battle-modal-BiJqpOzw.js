import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./battle-ui-Cx5-kmso.js";import{Ga as c,Ja as l,La as u,Pa as d,Ws as f,eo as p,ga as m,ha as h,u as g}from"./island-C_VMWZti.js";import{B as ee,H as _,U as v,V as te,h as y,m as b,x as ne,z as re}from"./index-CNjtKfXw.js";import{o as x}from"./catalog-DEKdLfa_.js";var S=new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href,C=new URL(new URL(`boat_medallion_enemy-mKj26Mbx.webp`,import.meta.url).href,``+import.meta.url).href,ie=new URL(new URL(`boat_medallion_player-COHrOac9.webp`,import.meta.url).href,``+import.meta.url).href,ae=new URL(new URL(`hp_shield_emerald-8Q6Lak4K.webp`,import.meta.url).href,``+import.meta.url).href,oe=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,w={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},T=new Intl.NumberFormat(`en-US`),se=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href;var E=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,ce=new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;function D(e){return T.format(Math.max(0,Math.round(e)))}function O(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function k(e){return e===`shallows`?`shallow`:e}function le(e){switch(k(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function ue(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return l(r).map(e=>n.get(e)??e)}function de(T){let de=T.container??document.body,A=document.createElement(`div`);A.className=`bm-backdrop`,A.hidden=!0,A.setAttribute(`role`,`dialog`),A.setAttribute(`aria-modal`,`true`),A.setAttribute(`aria-label`,`Tide Arena`),de.appendChild(A);let j=!1,M=`hub`,N=`champions`,P=null,F=!1,I=null,L=null,R=null,z=[],B=[],V=null,H=null,U,W=[],G=()=>{for(;W.length>0;)W.pop()?.destroy()},K=()=>{for(let e of z)e();z=[];for(let e of B)window.clearTimeout(e);B=[]},fe=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,pe=()=>{K();let e=fe(),t=e=>`+${D(e)} C`,n=A.querySelector(`.bm-rollup-coins`);if(n){let r=Number(n.dataset.rollupTarget??0),i=n.closest(`.bm-reward-line`);z.push(g(n,0,r,e?0:520,{format:t,container:i}))}let r=A.querySelector(`.bm-rollup-overkill`);if(r){let n=Number(r.dataset.rollupTarget??0),i=r.closest(`.bm-reward-line`),a=()=>{r.isConnected&&z.push(g(r,0,n,e?0:420,{format:t,container:i}))};e?a():B.push(window.setTimeout(a,220))}},q=e=>{try{let t=T.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=T.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},J=()=>{R&&=(R.destroy(),null)},me=e=>{V=e,H!==null&&window.clearTimeout(H),H=window.setTimeout(()=>{V=null,H=null;let e=A.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2e3)},he=()=>{let e=T.getBinder(),t=[];for(let n of e)try{t.push(d(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of te){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(d(e))}return n},Y=()=>{let e=he(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=T.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),l=n.get(s);l?i.push({...l,uid:`${l.uid}#${i.length}`}):p(s)&&i.push(c(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let t=l(e.map(e=>e.speciesId));for(let e of t){if(i.length>=16)break;let t=n.get(e);t?i.push({...t,uid:`${t.uid}#${i.length}`}):i.push(c(e,`auto_${e}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=p(e.speciesId),r=p(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??u(t))-(e.power??u(e)):a}).slice(0,3),rawConfiguredCount:a}},X=e=>{let t=k(e);return t===`shallow`||T.getUnlockedRegions().map(k).includes(t)},ge=()=>{let e=T.getArenaProgress().bossTierCleared??{},t=se.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return v(t,r)}),n=T.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):re,bosses:t}},_e=(e,t,n)=>e.kind===`trial`?T.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),ve=(e,t,n)=>{if(e.length===0)return null;let r=e.find(e=>X(e.regionId)&&!_e(e,t,n));if(r)return r;let i=e.filter(e=>X(e.regionId));return i.length>0?i[i.length-1]:e[0]},Z=()=>{let e=T.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=ge(),a={champions:r,bosses:i,duelists:ee,trial:[_(Math.floor(Date.now()/864e5))]}[N],o=a.find(e=>e.id===P)??null;return o||(o=ve(a,t,n),P=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},ye=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=p(e[0]),r=p(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=p(e),r=n?.name??x[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${O(e)}"
            aria-label="${O(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${O(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},be=()=>{A.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=p(t),r=h({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??x[t]?.name??t,rarity:n?.rarity??x[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=m(r,{widthPx:a>40?Math.round(a):i?78:98,compact:!0,interactive:!1});W.push(o),e.replaceChildren(o.root)})},xe=e=>{let t=T.getProgress?.();if(t){let e=y(t),n=b(t);return{html:`
          <div class="bm-deck-tabs-bar">
            <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${e.map((e,t)=>{let r=t===n;return`
            <button
              type="button"
              class="bm-deck-slot-tab${r?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${t}"
              aria-pressed="${r?`true`:`false`}"
            >DECK ${t+1}</button>`}).join(``)}</div>
            <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">EDIT DECK</button>
          </div>`,activeIdx:n}}let n=T.getDeckProfiles?.()??[],r=T.getActiveDeckProfileId?.()??n[0]?.id??`deck_1`,i=[0,1,2].map(e=>n[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),a=Math.max(0,i.findIndex(e=>e.id===r));return{html:`
        <div class="bm-deck-tabs-bar">
          <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${i.map((e,t)=>{let n=t===a;return`
          <button
            type="button"
            class="bm-deck-slot-tab${n?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${t}"
            data-profile-id="${O(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)}</div>
          <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">EDIT DECK</button>
        </div>`,activeIdx:a}},Se=()=>{let{activeList:t,selected:n,defeated:r,bossTiers:a}=Z();if(!n)return``;let{deckSpeciesIds:o}=Y(),s=n.deckIds&&n.deckIds.length>0?n.deckIds:l(n.teamIds),c=n.teamIds[0]??s[0]??`striped_bream`,u=X(n.regionId),d=n.kind===`ocean_boss`,f=_e(n,r,a),p=n.enemyBoatHp??30,m=i({regionId:n.regionId,rivalName:n.name,isBoss:d,boatHp:p}),h=e(T.getProgress?.()?.boat),{html:g}=xe(o.length),ee=t.indexOf(n),_=e=>t.length<2?``:`<button type="button" class="bm-tab" data-bm-act="select-encounter"
        data-enc-id="${O(t[(ee+e+t.length)%t.length].id)}" aria-label="${e<0?`Previous`:`Next`} region">${e<0?`&lt;`:`&gt;`}</button>`,v=f&&(T.getArenaProgress().dailyPaidWinsCount??0)>=3,te=f?n.rewards.rematchCoins:n.rewards.firstWinCoins,y=f?0:n.rewards.freeBoosterPacks??0,b=le(n.rewards.freeBoosterRegion??n.regionId);return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${_(-1)}
        <span class="bm-tactics-plaque">${O(n.regionName.toUpperCase())}</span>
        ${_(1)}
      </nav>

      <section class="bm-hero-stage" id="bm-hero-stage" data-encounter-id="${O(n.id)}">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <h3 class="bm-stage-opp-name">${O(n.name)}</h3>
          </div>
        </div>

        <div class="bm-boat-plaque-row is-enemy">
          <button type="button" class="bm-boat-plaque is-enemy" data-bm-act="inspect-rival-boat" aria-label="Inspect enemy boat ${O(m.boatName)}">
            <img class="bm-boat-mini-ico" src="${C}" alt="" />
            <span class="bm-boat-plaque-name">${O(m.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-enemy">
              <img class="bm-boat-hp-ico" src="${oe}" alt="" />
              <span>${m.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-rival-boat" aria-label="Enemy boat info">i</button>
        </div>

        <div class="bm-mystery-stage" id="bm-foe-deck-strip" aria-label="Challenger signature card and hidden 16-card deck">
          <img class="bm-mystery-back is-left" src="${S}" alt="" aria-hidden="true" />
          <button
            type="button"
            class="bm-signature-v11-btn"
            data-bm-act="preview-card"
            data-species-id="${O(c)}"
            aria-label="Inspect rival signature card"
          >
            <div class="bm-signature-v11-mount" data-v11-species="${O(c)}"></div>
          </button>
          <img class="bm-mystery-back is-right" src="${S}" alt="" aria-hidden="true" />
        </div>

        <div class="bm-stage-bottom-stack">
          <span class="bm-tactics-plaque">${f?`REMATCH`:`FIRST CLEAR`}</span>
          <div class="bm-stage-reward-group">
            ${!f&&n.rewards.apexBaitCount?`<span class="bm-stat-plaque">+${n.rewards.apexBaitCount} APEX BAIT</span>`:``}
            ${y>0?`<span class="bm-stat-plaque is-loot"><img class="bm-ico" src="${E}" alt="" />+${y} ${O(b)} PACK</span>`:``}
            <span class="bm-stat-plaque is-gold">${v?`DAILY CAP 3/3`:`+${D(te)}<img class="bm-ico" src="${ce}" alt="" />`}</span>
          </div>
        </div>
      </section>

      <section class="bm-team-dock" id="bm-team-dock" aria-label="Your 16-Card Deck">
        ${g}
        <div class="bm-boat-plaque-row is-player">
          <button type="button" class="bm-boat-plaque is-player" data-bm-act="inspect-player-boat" aria-label="Inspect your boat ${O(h.boatName)}">
            <img class="bm-boat-mini-ico" src="${ie}" alt="" />
            <span class="bm-boat-plaque-name">${O(h.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-player">
              <img class="bm-boat-hp-ico" src="${ae}" alt="" />
              <span>${h.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-player-boat" aria-label="Your boat info">i</button>
          <span class="bm-stat-plaque is-gold bm-deck-count-plaque" data-deck-size="${o.length}">${o.length}/16</span>
        </div>

        <div class="bm-v11-panorama" id="bm-player-deck-strip" aria-label="Swipeable gallery of your 16-card deck">
          ${ye(o)}
        </div>

        <div class="bm-battle-cta-row">
          ${u?`<button type="button" class="bm-hero-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${O(n.id)}">
                  ${f?`REMATCH!`:`BATTLE!`}
                </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
                  UNLOCK ${O(n.regionName.toUpperCase())}
                </button>`}
        </div>
      </section>`},Ce=()=>{let t=I;if(!t)return``;let{deckSpeciesIds:n}=Y(),a=t.kind===`ocean_boss`&&t.bossSpeciesId,o=T.getArenaProgress(),s=o.defeatedEncounterIds?.includes(t.id),c=[s&&(o.dailyPaidWinsCount??0)>=3?`DAILY CAP 3/3`:`+${D(s?t.rewards.rematchCoins:t.rewards.firstWinCoins)} COINS`];!s&&t.rewards.freeBoosterPacks&&c.push(`+${t.rewards.freeBoosterPacks} PACK`),!s&&t.rewards.apexBaitCount&&c.push(`+${t.rewards.apexBaitCount} APEX BAIT`);let l=t.teamIds[0]??t.deckIds?.[0]??`striped_bream`,u=t.enemyBoatHp??30,d=i({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:u}),f=e(T.getProgress?.()?.boat),{html:p}=xe(n.length);return`
      <section class="bm-hero-stage is-briefing">
        ${a?`<img class="bm-boss-art" src="${r(a)}" alt="" />`:``}
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            ${a?`<span class="bm-tactics-plaque">TIER ${`I`.repeat(t.bossTier??1)}</span>`:``}
            <h3 class="bm-stage-opp-name">${O(t.name)}</h3>
          </div>
        </div>
        <div class="bm-boat-plaque-row is-enemy">
          <button type="button" class="bm-boat-plaque is-enemy" data-bm-act="inspect-rival-boat">
            <img class="bm-boat-mini-ico" src="${C}" alt="" />
            <span class="bm-boat-plaque-name">${O(d.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-enemy">
              <img class="bm-boat-hp-ico" src="${oe}" alt="" />
              <span>${d.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-rival-boat" aria-label="Enemy boat info">i</button>
        </div>
        <div class="bm-mystery-stage">
          <img class="bm-mystery-back is-left" src="${S}" alt="" aria-hidden="true" />
          <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${O(l)}">
            <div class="bm-signature-v11-mount" data-v11-species="${O(l)}"></div>
          </button>
          <img class="bm-mystery-back is-right" src="${S}" alt="" aria-hidden="true" />
        </div>
        ${a&&t.bossTrait?`<div class="bm-trait">
          <strong>${O(t.bossTrait.name.toUpperCase())}</strong>
          <span>${O(t.bossTrait.desc)}</span>
          ${o.unlockedApexBosses?.includes(a)?``:`<strong>WIN TO UNSEAL APEX FOR FISHING</strong>`}
          <span>${s?`REMATCH`:`FIRST CLEAR`} ${c.join(`  `)}</span>
        </div>`:``}
      </section>

      <section class="bm-team-dock">
        ${p}
        <div class="bm-boat-plaque-row is-player">
          <button type="button" class="bm-boat-plaque is-player" data-bm-act="inspect-player-boat">
            <img class="bm-boat-mini-ico" src="${ie}" alt="" />
            <span class="bm-boat-plaque-name">${O(f.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-player">
              <img class="bm-boat-hp-ico" src="${ae}" alt="" />
              <span>${f.hp} HP</span>
            </span>
          </button>
          <span class="bm-stat-plaque is-gold bm-deck-count-plaque">${n.length}/16</span>
        </div>
        <div class="bm-v11-panorama">
          ${ye(n)}
        </div>
        <div class="bm-battle-cta-row">
          <button type="button" class="bm-hero-battle-btn" data-bm-act="launch-battle">${a?`CHALLENGE!`:`BATTLE!`}</button>
        </div>
      </section>`},we=()=>{let e=L,t=I;if(!e||!t)return``;let n=e.winner===`player`,r=e.playerBoatHp??0,i=e.rivalBoatHp??0,a=n&&t.kind===`ocean_boss`&&t.bossTier&&t.bossTier<3&&U?.tierAdvanced,o=U?.overkillCoins??0,s=o>0,c=U?.boosterPacksGranted??0,l=[];if(U){U.rematchCapReached&&l.push(`DAILY CAP 3/3`),U.starsGained&&l.push(`ARENA STARS +`+U.starsGained),U.apexBaitGranted&&l.push(`APEX BAIT +`+U.apexBaitGranted),U.binderSlotsAdded&&l.push(`BINDER SLOTS +`+U.binderSlotsAdded),U.unlockedBossSpeciesId&&l.push(`APEX UNSEALED FOR FISHING!`),U.tierAdvanced&&l.push(`TIER `+U.bossTierNow+` CLEARED`),l.push(...U.newMilestones);for(let e of U.newChallenges){let n=t.challenges.find(t=>t.id===e);n&&l.push(n.label)}}return`
      <section class="bm-result-sheet ${n?`is-victory`:`is-defeat`}">
        <div class="bm-outcome">${n?`VICTORY`:`DEFEAT`}</div>
        <h3 class="bm-result-title">${O(t.name)}</h3>
        <div class="bm-result-stats">
          <div class="bm-result-stat-box"><span>TURNS</span><b>${e.rounds}</b></div>
          <div class="bm-result-stat-box"><span>BOAT HP</span><b>${r}/${e.playerBoatMaxHp}</b></div>
          <div class="bm-result-stat-box"><span>FOES KO</span><b>${e.rivalKOs}</b></div>
          <div class="bm-result-stat-box"><span>TYPE PROCS</span><b>${e.edgeHits}</b></div>
        </div>
        ${n?`<div class="bm-result-rewards">
                <div class="bm-reward-line">
                  <span class="bm-reward-label"><img class="bm-ico" src="${ce}" alt="" />${U?.firstClear?`FIRST CLEAR`:`REMATCH`}</span>
                  <b class="bm-rollup-coins" data-rollup-target="${(U?.coinsGranted??0)-o}">+0 C</b>
                </div>
                ${s?`<div class="bm-reward-line is-overkill" data-overkill-bonus="true">
                        <span class="bm-reward-label">OVERKILL! +15% COINS</span>
                        <b class="bm-rollup-overkill" data-rollup-target="${o}">+0 C</b>
                      </div>`:``}
                ${c>0?`<div class="bm-reward-line">
                        <span class="bm-reward-label"><img class="bm-ico" src="${E}" alt="" />BOOSTER PACK</span>
                        <b>+${c} PACK</b>
                      </div>`:``}
                ${l.map(e=>`<div class="bm-reward-line">${O(e)}</div>`).join(``)}
              </div>`:`<div class="bm-trait">
                <strong>${t.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL LEFT ${i}/${e.rivalBoatMaxHp} HP</strong>
                <span class="bm-hull"><span style="clip-path:inset(0 ${100-100*i/e.rivalBoatMaxHp}% 0 0)"></span></span>
                ${i>0&&i<=e.rivalBoatMaxHp/4?`<strong>SO CLOSE! ALMOST SUNK</strong>`:``}
                <strong>CAPTAIN TIP</strong>
                <span>${O(t.tip||`Use Guard to keep attackers away from your boat.`)}</span>
              </div>`}
        <div class="bm-result-actions">
          ${a?`<button type="button" class="bm-hero-battle-btn" data-bm-act="next-boss">NEXT BOSS</button>`:``}
          <button type="button" class="${a?`bm-dock-cards-btn`:`bm-hero-battle-btn`}" data-bm-act="retry-battle">REMATCH</button>
          ${n?``:`<button type="button" class="bm-dock-cards-btn" data-bm-act="edit-deck">EDIT DECK</button>`}
          <button type="button" class="bm-dock-cards-btn" data-bm-act="back-to-hub">BACK TO ARENA</button>
          ${F?`<button type="button" class="bm-dock-cards-btn" data-bm-act="close-modal">RETURN TO SEA</button>`:``}
        </div>
      </section>`},Te=()=>{let t=I;if(!t)return;V=null,H!==null&&(window.clearTimeout(H),H=null),G(),J(),M=`battle`,Q();let n=A.querySelector(`.bm-battle-mount`);if(!n)return;let{deckCards:r}=Y(),a=e(T.getProgress?.()?.boat),o=i({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});R=new s(n,{devMode:!1,embedded:!0,encounter:t,playerTeam:r,playerBoatName:a.boatName,rivalBoatName:o.boatName,relicModifiers:T.getRelicModifiers?.(),audio:T.audio,onComplete:e=>{L=e,U=T.onEncounterComplete?.(e,t)},onClose:()=>{if(J(),L)M=`result`;else if(F){$.close();return}else M=`hub`;Q()}})},Q=()=>{if(K(),G(),!j)return;let{champions:e,bosses:n,selected:r,defeated:i,bossTiers:a}=Z(),o=e.filter(e=>i.has(e.id)).length,s=n.filter(e=>(a[e.regionId]??0)>=1).length,c=M===`battle`?I?.name??`TIDE ARENA`:M===`briefing`?I?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:M===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,l=M===`hub`?N===`trial`||N===`duelists`?w[N].toUpperCase():N===`bosses`?`OCEAN BOSSES ${s} / ${n.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:I?.regionName.toUpperCase()??`HARBOR DOCK`,u=M===`hub`&&!F,d=``;d=M===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:M===`briefing`?Ce():M===`result`?we():Se();let p=M===`hub`?r:I,m=M===`result`?L?.winner===`rival`:p?.kind===`ocean_boss`;p&&A.style.setProperty(`--bm-region-bg`,`url('${t(p.regionId,m)}')`),A.innerHTML=`
      <div class="bm-shell ${M===`battle`?`is-battle-mode`:``}">
        ${M===`battle`?``:`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${O(c)}</h2>
                  <span class="bm-header-sub">${O(l)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`}
        ${u?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${Object.entries(w).map(([e,t])=>`
                  <button type="button" class="bm-tab ${N===e?`is-active`:``}"
                    data-bm-act="switch-tab" data-tab="${e}" aria-pressed="${N===e}">${t}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${M===`battle`?`is-battle-stage`:``}">
          ${d}
        </div>
        <div class="bm-toast" role="status" ${V?``:`hidden`}>${V?O(V):``}</div>
      </div>`;let h=A.querySelector(`.bm-help-slot`);h&&h.replaceChildren(f(`tide_arena`)),M!==`battle`&&be(),Ee(),M===`result`&&L?.winner===`player`&&pe()},Ee=()=>{A.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),A.querySelectorAll(`[data-bm-act]`).forEach(t=>{t.addEventListener(`click`,()=>{let r=t.dataset.bmAct;if(r===`preview-card`){let e=t.dataset.speciesId;if(e){let t=p(e);q(`click`),n({speciesId:e,artworkSpeciesId:t?.visualSpeciesId,keywords:o(e)})}}else if(r===`inspect-rival-boat`){let{selected:e}=Z(),t=I??e;if(t){let e=i({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});q(`click`),a({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(r===`inspect-player-boat`){let t=e(T.getProgress?.()?.boat);q(`click`),a({side:`player`,boatName:t.boatName,captainName:`Captain`,hp:t.hp,maxHp:t.hp,summary:t.summary,extraNote:t.tacticalTip})}else if(r===`select-deck-slot`){let e=Number(t.dataset.slotIdx);if(e===0||e===1||e===2){let n=T.getProgress?.();if(n)ne(n,e),T.onSaveProgress?.();else{let n=t.dataset.profileId??`deck_${e+1}`;T.setActiveDeckProfile?.(n)}q(`tab`),Q()}}else if(r===`close-modal`)$.close();else if(r===`switch-tab`){let e=t.dataset.tab;if(!Object.hasOwn(w,e))return;e!==N&&(q(`tab`),N=e,P=null,Q())}else if(r===`select-encounter`){let e=t.dataset.encId;e&&e!==P&&(q(`click`),P=e,Q())}else if(r===`auto-counter`){let{selected:e}=Z();if(!e)return;let t=ue(he(),e.teamIds);t.length>0&&(T.setActiveDeckIds(t),T.onSaveProgress?.(),q(`click`),me(`16-CARD DECK AUTO-BUILT`),Q())}else if(r===`edit-deck`){if(q(`tab`),T.onOpenCardBookTeam){T.onOpenCardBookTeam();return}}else if(r===`quick-fight`){let e=t.dataset.encId,n=Z().activeList.find(t=>t.id===e);n&&X(n.regionId)&&(q(`click`),I=n,L=null,Te())}else if(r===`launch-battle`||r===`retry-battle`)q(`click`),L=null,Te();else if(r===`next-boss`&&I?.kind===`ocean_boss`){let e=I.bossTier??1;if(e>=3||!U?.tierAdvanced)return;I=v(I.regionId,e+1),M=`briefing`,L=null,Q()}else r===`back-to-hub`&&(q(`tab`),F=!1,I=null,M=`hub`,L=null,Q())})})},De=e=>{e.target===A&&M!==`battle`&&$.close()};A.addEventListener(`click`,De);let Oe=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!A.inert&&j&&M!==`battle`&&$.close()};window.addEventListener(`keydown`,Oe);let $={open(e){e===`deck`&&T.onOpenCardBookTeam?T.onOpenCardBookTeam():(j=!0,F=!1,M=`hub`,N=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,P=null,I=null,L=null,A.hidden=!1,q(`open`),Q())},openDirectEncounter(e){j=!0,F=!0,I=e,L=null,M=`briefing`,A.hidden=!1,q(`open`),Q()},close(){j&&(j=!1,K(),G(),J(),A.hidden=!0,q(`close`),T.onClose?.())},setPaused(e){A.inert=e,R?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return j},refresh(){j&&M!==`battle`&&Q()},destroy(){K(),G(),J(),H!==null&&(window.clearTimeout(H),H=null),A.removeEventListener(`click`,De),window.removeEventListener(`keydown`,Oe),A.remove()}};return $}export{ue as buildAutoCounterDeckIds,de as createBattleModal};