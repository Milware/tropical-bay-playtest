import{Ia as e,Na as t,Qa as n,Rs as r,Wa as i,ga as a,ha as o,qa as s,u as c}from"./island-2sNqYxiK.js";import{B as l,V as u,h as d,m as f,x as p,z as m}from"./index-D6r2_PoY.js";import{a as h,i as ee,o as g,r as _,t as te}from"./battle-ui-B-YTlqwT.js";import{o as v}from"./catalog-DEKdLfa_.js";var y=new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href,ne=new URL(new URL(`boat_medallion_enemy-mKj26Mbx.webp`,import.meta.url).href,``+import.meta.url).href,b=new URL(new URL(`boat_medallion_player-COHrOac9.webp`,import.meta.url).href,``+import.meta.url).href,x=new URL(new URL(`hp_shield_emerald-8Q6Lak4K.webp`,import.meta.url).href,``+import.meta.url).href,re=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,S=new Intl.NumberFormat(`en-US`),ie=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href;var ae=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,oe=new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href,se=new URL(new URL(`icon_lock_closed-ByA_TpO1.webp`,import.meta.url).href,``+import.meta.url).href,C={shallow:new URL(new URL(`arena_bg_shallow-zs_7yPxK.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`arena_bg_amber-zvced-Gn.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`arena_bg_reef-dkrY6v7E.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`arena_bg_ocean-DdCxZ62E.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`arena_bg_fog-C-13FHO4.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`arena_bg_strange-DL52l1Lb.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`arena_bg_rift-CKDfB256.webp`,import.meta.url).href,``+import.meta.url).href};function w(e){return C[D(e)]??C.reef}function T(e){return S.format(Math.max(0,Math.round(e)))}function E(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function D(e){return e===`shallows`?`shallow`:e}function O(e){switch(D(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function ce(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return s(r).map(e=>n.get(e)??e)}function k(S){let C=S.container??document.body,k=document.createElement(`div`);k.className=`bm-backdrop`,k.hidden=!0,k.setAttribute(`role`,`dialog`),k.setAttribute(`aria-modal`,`true`),k.setAttribute(`aria-label`,`Tide Arena`),C.appendChild(k);let A=!1,j=`hub`,M=`champions`,N=null,P=!1,F=null,I=null,L=null,R=[],z=[],B=null,V=null,H=null,U=[],W=()=>{for(;U.length>0;)U.pop()?.destroy()},G=()=>{for(let e of R)e();R=[];for(let e of z)window.clearTimeout(e);z=[]},le=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,ue=()=>{G();let e=le(),t=e=>`+${T(e)} C`,n=k.querySelector(`.bm-rollup-coins`);if(n){let r=Number(n.dataset.rollupTarget??0),i=n.closest(`.bm-reward-line`);R.push(c(n,0,r,e?0:520,{format:t,container:i}))}let r=k.querySelector(`.bm-rollup-overkill`);if(r){let n=Number(r.dataset.rollupTarget??0),i=r.closest(`.bm-reward-line`),a=()=>{r.isConnected&&R.push(c(r,0,n,e?0:420,{format:t,container:i}))};e?a():z.push(window.setTimeout(a,220))}},K=e=>{try{let t=S.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=S.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},q=()=>{L&&=(L.destroy(),null)},de=e=>{B=e,V!==null&&window.clearTimeout(V),V=window.setTimeout(()=>{B=null,V=null;let e=k.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2e3)},fe=()=>{let e=S.getBinder(),n=[];for(let r of e)try{n.push(t(r))}catch{}if(n.length>=3)return n;let r=[...n];for(let e of l){if(r.length>=3)break;r.some(t=>t.speciesId===e.speciesId)||r.push(t(e))}return r},J=()=>{let t=fe(),r=new Map,a=new Map;for(let e of t)r.set(e.uid,e),a.has(e.speciesId)||a.set(e.speciesId,e);let o=S.getActiveDeckIds(),c=[];for(let e=0;e<o.length&&c.length<16;e++){let t=o[e],s=r.get(t);if(s){c.push({...s,uid:`${s.uid}#${c.length}`});continue}let l=t.replace(/^(master_|card_)/,``),u=a.get(l);u?c.push({...u,uid:`${u.uid}#${c.length}`}):n(l)&&c.push(i(l,`loan_${l}_${c.length}`,{fixedRoll:.6,level:1}))}let l=c.length;if(c.length<16){let e=s(t.map(e=>e.speciesId));for(let t of e){if(c.length>=16)break;let e=a.get(t);e?c.push({...e,uid:`${e.uid}#${c.length}`}):c.push(i(t,`auto_${t}_${c.length}`,{fixedRoll:.6,level:1}))}}let u=c.map(e=>e.speciesId),d=new Map;for(let e of c)d.has(e.speciesId)||d.set(e.speciesId,e);return{deckCards:c,deckSpeciesIds:u,showcaseCards:Array.from(d.values()).sort((t,r)=>{let i=n(t.speciesId),a=n(r.speciesId),o=Number(!!a?.isSupercard)-Number(!!i?.isSupercard);if(o!==0)return o;let s=(a?.cost??0)-(i?.cost??0);return s===0?(r.power??e(r))-(t.power??e(t)):s}).slice(0,3),rawConfiguredCount:l}},Y=e=>{let t=D(e);return t===`shallow`||S.getUnlockedRegions().map(D).includes(t)},pe=()=>{let e=S.getArenaProgress().bossTierCleared??{},t=ie.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return u(t,r)}),n=S.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):m,bosses:t}},X=(e,t,n)=>e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),me=(e,t,n)=>{if(e.length===0)return null;let r=e.find(e=>Y(e.regionId)&&!X(e,t,n));if(r)return r;let i=e.filter(e=>Y(e.regionId));return i.length>0?i[i.length-1]:e[0]},Z=()=>{let e=S.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=pe(),a=M===`bosses`?i:r,o=a.find(e=>e.id===N)??null;return o||(o=me(a,t,n),N=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},he=()=>{if(W(),!H)return;let e=k.querySelector(`#bm-card-preview-mount`);if(!e)return;let t=S.getBinder().find(e=>e.speciesId===H),n=v[H],r=t?.bestCardFactor??1,i=o({speciesId:H,sizeFactor:r,isTrophy:r>=1.25,coinValue:Math.max(1,Math.round((n?.value??15)*r)),mutationId:t?.activeMutationId??null,isChaseArt:!!(t?.hasChaseArt&&t?.activeArtMode===`chase`)}),s=a(i,{widthPx:210,interactive:!0});U.push(s),e.replaceChildren(s.root)},ge=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let r=n(e[0]),i=n(t[0]),a=(r?.cost??9)-(i?.cost??9);return a===0?(r?.name??e[0]).localeCompare(i?.name??t[0]):a}).map(([e,t])=>{let r=n(e),i=r?.name??v[e]?.name??e,a=r?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${E(e)}"
            aria-label="${E(i)} Cost ${a} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${E(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},_e=()=>{k.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let r=n(t),i=o({speciesId:t,speciesName:r?.name??v[t]?.name??t,rarity:r?.rarity??v[t]?.rarity??`Common`,cost:r?.cost??1,hp:r?.hp,atk:r?.atk,spd:r?.spd,fishType:r?.fishType,abilityName:r?.abilityName,abilityText:r?.abilityText,abilityIconKey:r?.abilityIconKey}),s=e.classList.contains(`bm-signature-v11-mount`),c=e.getBoundingClientRect().width||e.clientWidth,l=a(i,{widthPx:c>40?Math.round(c):s?78:98,compact:!0,interactive:!1});U.push(l),e.replaceChildren(l.root)})},ve=e=>{let t=S.getProgress?.();if(t){let e=d(t),n=f(t);return{html:`
          <div class="bm-deck-tabs-bar">
            <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${e.map((e,t)=>{let r=t===n;return`
            <button
              type="button"
              class="bm-deck-slot-tab${r?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${t}"
              aria-pressed="${r?`true`:`false`}"
            >DECK ${t+1}</button>`}).join(``)}</div>
            <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">EDIT</button>
          </div>`,activeIdx:n}}let n=S.getDeckProfiles?.()??[],r=S.getActiveDeckProfileId?.()??n[0]?.id??`deck_1`,i=[0,1,2].map(e=>n[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),a=Math.max(0,i.findIndex(e=>e.id===r));return{html:`
        <div class="bm-deck-tabs-bar">
          <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${i.map((e,t)=>{let n=t===a;return`
          <button
            type="button"
            class="bm-deck-slot-tab${n?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${t}"
            data-profile-id="${E(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)}</div>
          <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">EDIT</button>
        </div>`,activeIdx:a}},ye=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:r}=Z();if(!t)return``;let{deckSpeciesIds:i}=J(),a=t.deckIds&&t.deckIds.length>0?t.deckIds:s(t.teamIds),o=t.teamIds[0]??a[0]??`striped_bream`,c=Y(t.regionId),l=t.kind===`ocean_boss`,u=X(t,n,r),d=t.enemyBoatHp??30,f=g({regionId:t.regionId,rivalName:t.name,isBoss:l,boatHp:d}),p=h(S.getProgress?.()?.boat),m=(t.deckArchetype??`TIDE TACTICS`).toUpperCase(),{html:ee}=ve(i.length),_=e.map((e,i)=>{let a=e.id===t.id,o=Y(e.regionId),s=X(e,n,r),c=O(e.regionId),l=e.kind===`ocean_boss`?`T${e.bossTier??1}`:`#${i+1}`;return`
          <button
            type="button"
            class="bm-shield-btn ${o?a?`is-active`:s?`is-cleared`:`is-unlocked`:`is-locked`}"
            data-bm-act="select-encounter"
            data-enc-id="${E(e.id)}"
            aria-pressed="${a?`true`:`false`}"
            aria-label="${E(e.regionName)} - ${E(e.name)}"
          >
            <span class="bm-shield-reg">${E(c)}</span>
            ${o?s&&!a?`<span class="bm-shield-check" aria-hidden="true">&#10003;</span>`:`<span class="bm-shield-lv">${E(l)}</span>`:`<img class="bm-shield-lock" src="${se}" alt="Locked" />`}
            ${a?`<span class="bm-shield-active-tag">ACTIVE</span>`:``}
          </button>`}).join(``),te=u?t.rewards.rematchCoins:t.rewards.firstWinCoins,v=t.rewards.freeBoosterPacks??(l?t.bossTier??1:1),ie=O(t.rewards.freeBoosterRegion??t.regionId);return`
      <div class="bm-shield-rail-wrap">
        <div class="bm-shield-rail" id="bm-shield-rail" role="tablist" aria-label="Arena Regions">
          ${_}
        </div>
      </div>

      <section class="bm-hero-stage" id="bm-hero-stage" data-encounter-id="${E(t.id)}" style="--bm-region-bg: url('${w(t.regionId)}')">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <span class="bm-stage-region-ribbon">${E(t.regionName.toUpperCase())}</span>
            <h3 class="bm-stage-opp-name">${E(t.name)}</h3>
          </div>
        </div>

        <div class="bm-boat-plaque-row is-enemy">
          <button type="button" class="bm-boat-plaque is-enemy" data-bm-act="inspect-rival-boat" aria-label="Inspect enemy boat ${E(f.boatName)}">
            <img class="bm-boat-mini-ico" src="${ne}" alt="" />
            <span class="bm-boat-plaque-name">${E(f.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-enemy">
              <img class="bm-boat-hp-ico" src="${re}" alt="" />
              <span>${f.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-rival-boat" aria-label="Enemy boat info">i</button>
        </div>

        <div class="bm-mystery-stage" id="bm-foe-deck-strip" aria-label="Challenger signature card and hidden 16-card deck">
          <img class="bm-mystery-back is-left" src="${y}" alt="" aria-hidden="true" />
          <button
            type="button"
            class="bm-signature-v11-btn"
            data-bm-act="preview-card"
            data-species-id="${E(o)}"
            aria-label="Inspect rival signature card"
          >
            <div class="bm-signature-v11-mount" data-v11-species="${E(o)}"></div>
          </button>
          <img class="bm-mystery-back is-right" src="${y}" alt="" aria-hidden="true" />
        </div>

        <div class="bm-stage-bottom-stack">
          <span class="bm-tactics-plaque">${E(m)}</span>
          <div class="bm-stage-reward-group">
            ${v>0?`<span class="bm-stat-plaque is-loot"><img class="bm-ico" src="${ae}" alt="" />+${v} ${E(ie)} PACK</span>`:``}
            <span class="bm-stat-plaque is-gold">+${T(te)}<img class="bm-ico" src="${oe}" alt="" /></span>
          </div>
        </div>
      </section>

      <section class="bm-team-dock" id="bm-team-dock" aria-label="Your 16-Card Deck">
        ${ee}
        <div class="bm-boat-plaque-row is-player">
          <button type="button" class="bm-boat-plaque is-player" data-bm-act="inspect-player-boat" aria-label="Inspect your boat ${E(p.boatName)}">
            <img class="bm-boat-mini-ico" src="${b}" alt="" />
            <span class="bm-boat-plaque-name">${E(p.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-player">
              <img class="bm-boat-hp-ico" src="${x}" alt="" />
              <span>${p.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-player-boat" aria-label="Your boat info">i</button>
          <span class="bm-stat-plaque is-gold bm-deck-count-plaque" data-deck-size="${i.length}">${i.length}/16</span>
        </div>

        <div class="bm-v11-panorama" id="bm-player-deck-strip" aria-label="Swipeable gallery of your 16-card deck">
          ${ge(i)}
        </div>

        <div class="bm-battle-cta-row">
          ${c?`<button type="button" class="bm-hero-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${E(t.id)}">
                  ${u?`REMATCH!`:`BATTLE!`}
                </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
                  UNLOCK ${E(t.regionName.toUpperCase())}
                </button>`}
        </div>
      </section>`},be=()=>{let e=F;if(!e)return``;let{deckSpeciesIds:t}=J(),n=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,r=e.enemyBoatHp??30,i=g({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:r}),a=h(S.getProgress?.()?.boat),{html:o}=ve(t.length);return`
      <section class="bm-hero-stage is-briefing" style="--bm-region-bg: url('${w(e.regionId)}')">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <span class="bm-stage-region-ribbon">${E(e.regionName.toUpperCase())}</span>
            <h3 class="bm-stage-opp-name">${E(e.name)}</h3>
          </div>
        </div>
        <div class="bm-boat-plaque-row is-enemy">
          <button type="button" class="bm-boat-plaque is-enemy" data-bm-act="inspect-rival-boat">
            <img class="bm-boat-mini-ico" src="${ne}" alt="" />
            <span class="bm-boat-plaque-name">${E(i.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-enemy">
              <img class="bm-boat-hp-ico" src="${re}" alt="" />
              <span>${i.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-rival-boat" aria-label="Enemy boat info">i</button>
        </div>
        <div class="bm-mystery-stage">
          <img class="bm-mystery-back is-left" src="${y}" alt="" aria-hidden="true" />
          <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${E(n)}">
            <div class="bm-signature-v11-mount" data-v11-species="${E(n)}"></div>
          </button>
          <img class="bm-mystery-back is-right" src="${y}" alt="" aria-hidden="true" />
        </div>
      </section>

      <section class="bm-team-dock">
        ${o}
        <div class="bm-boat-plaque-row is-player">
          <button type="button" class="bm-boat-plaque is-player" data-bm-act="inspect-player-boat">
            <img class="bm-boat-mini-ico" src="${b}" alt="" />
            <span class="bm-boat-plaque-name">${E(a.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-player">
              <img class="bm-boat-hp-ico" src="${x}" alt="" />
              <span>${a.hp} HP</span>
            </span>
          </button>
          <span class="bm-stat-plaque is-gold bm-deck-count-plaque">${t.length}/16</span>
        </div>
        <div class="bm-v11-panorama">
          ${ge(t)}
        </div>
        <div class="bm-battle-cta-row">
          <button type="button" class="bm-hero-battle-btn" data-bm-act="launch-battle">BATTLE!</button>
        </div>
      </section>`},xe=()=>{let e=I,t=F;if(!e||!t)return``;let n=e.winner===`player`,r=e.playerBoatHp??0,i=n&&!!e.overkillBonus&&(e.overkillBonusCoins??0)>0,a=i?e.overkillBonusCoins??0:0,o=t.rewards.freeBoosterPacks??0,s=O(t.rewards.freeBoosterRegion??t.regionId);return`
      <section class="bm-result-sheet ${n?`is-victory`:`is-defeat`}">
        <div class="bm-stage-region-ribbon">${n?`VICTORY`:`DEFEAT`}</div>
        <h3 class="bm-result-title">${E(t.name)}</h3>
        <div class="bm-result-stats">
          <div class="bm-result-stat-box"><span>ROUNDS</span><b>${e.rounds}</b></div>
          <div class="bm-result-stat-box"><span>BOAT HP</span><b>${r}/30</b></div>
          <div class="bm-result-stat-box"><span>TYPE PROCS</span><b>${e.edgeHits}</b></div>
        </div>
        ${n?`<div class="bm-result-rewards">
                <div class="bm-reward-line">
                  <span class="bm-reward-label"><img class="bm-ico" src="${oe}" alt="" />BATTLE COINS</span>
                  <b class="bm-rollup-coins" data-rollup-target="${e.coinsEarned}">+0 C</b>
                </div>
                ${i?`<div class="bm-reward-line is-overkill" data-overkill-bonus="true">
                        <span class="bm-reward-label">OVERKILL! +15% COINS</span>
                        <b class="bm-rollup-overkill" data-rollup-target="${a}">+0 C</b>
                      </div>`:``}
                ${o>0?`<div class="bm-reward-line">
                        <span class="bm-reward-label"><img class="bm-ico" src="${ae}" alt="" />${E(s)} BOOSTER PACK</span>
                        <b>+${o} PACK</b>
                      </div>`:``}
              </div>`:t.tip?`<p class="bm-tip-copy"><strong>Tip:</strong> ${E(t.tip)}</p>`:``}
        <div class="bm-result-actions">
          ${P?`<button type="button" class="bm-hero-battle-btn" data-bm-act="close-modal">RETURN TO SEA</button>
                 <button type="button" class="bm-dock-cards-btn" data-bm-act="retry-battle">REMATCH</button>`:`<button type="button" class="bm-hero-battle-btn" data-bm-act="back-to-hub">BACK TO ARENA</button>
                 <button type="button" class="bm-dock-cards-btn" data-bm-act="retry-battle">REMATCH</button>`}
        </div>
      </section>`},Se=()=>{let e=F;if(!e)return;B=null,V!==null&&(window.clearTimeout(V),V=null),W(),q(),j=`battle`,Q();let t=k.querySelector(`.bm-battle-mount`);if(!t)return;let{deckCards:n}=J(),r=h(S.getProgress?.()?.boat),i=g({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:e.enemyBoatHp??30});L=new te(t,{devMode:!1,embedded:!0,encounter:e,playerTeam:n,playerBoatName:r.boatName,rivalBoatName:i.boatName,relicModifiers:S.getRelicModifiers?.(),audio:S.audio,onComplete:t=>{I=t;let n=e,r=t.winner===`player`&&t.overkillBonus&&(t.overkillBonusCoins??0)>0?t.overkillBonusCoins??0:0;r>0&&(typeof S.addCoins==`function`?S.addCoins(r,`overkill_bonus`):n={...n,rewards:{...n.rewards,firstWinCoins:n.rewards.firstWinCoins+r,rematchCoins:n.rewards.rematchCoins+r}}),S.onEncounterComplete?.(t,n)},onClose:()=>{if(q(),I)j=`result`;else if(P){$.close();return}else j=`hub`;Q()}})},Q=()=>{if(G(),W(),!A)return;let{champions:e,bosses:t,selected:n,defeated:i,bossTiers:a}=Z(),o=e.filter(e=>i.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=j===`battle`?F?.name??`TIDE ARENA`:j===`briefing`?`OCEAN BOSS`:j===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,l=j===`hub`?M===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:F?.regionName.toUpperCase()??`HARBOR DOCK`,u=j===`hub`&&!P,d=``;d=j===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:j===`briefing`?be():j===`result`?xe():ye(),k.innerHTML=`
      <div class="bm-shell ${j===`battle`?`is-battle-mode`:``}">
        ${j===`battle`?``:`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${E(c)}</h2>
                  <span class="bm-header-sub">${E(l)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`}
        ${u?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                <button type="button" class="bm-tab ${M===`champions`?`is-active`:``}" data-bm-act="switch-tab" data-tab="champions" aria-pressed="${M===`champions`?`true`:`false`}">CHAMPIONS (${o}/${e.length})</button>
                <button type="button" class="bm-tab ${M===`bosses`?`is-active`:``}" data-bm-act="switch-tab" data-tab="bosses" aria-pressed="${M===`bosses`?`true`:`false`}">BOSSES (${s}/${t.length})</button>
              </nav>`:``}
        <div class="bm-body ${j===`battle`?`is-battle-stage`:``}">
          ${d}
        </div>
        ${H&&j!==`battle`?`<div class="bm-preview-overlay" data-bm-act="close-preview">
                <div class="bm-preview-box" data-bm-stop="1">
                  <button type="button" class="bm-close-btn bm-preview-close" data-bm-act="close-preview" aria-label="Close card preview">×</button>
                  <div class="bm-preview-card-mount" id="bm-card-preview-mount"></div>
                </div>
              </div>`:``}
        <div class="bm-toast" role="status" ${B?``:`hidden`}>${B?E(B):``}</div>
      </div>`;let f=k.querySelector(`.bm-help-slot`);f&&f.replaceChildren(r(`tide_arena`)),j!==`battle`&&(_e(),he());let p=k.querySelector(`.bm-shield-btn.is-active`);p&&typeof p.scrollIntoView==`function`&&p.scrollIntoView({behavior:`auto`,inline:`center`,block:`nearest`}),Ce(),j===`result`&&I?.winner===`player`&&ue()},Ce=()=>{k.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),k.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.bmAct;if(t===`close-preview`)H=null,K(`close`),Q();else if(t===`preview-card`){let t=e.dataset.speciesId;t&&(K(`click`),ee({speciesId:t}))}else if(t===`inspect-rival-boat`){let{selected:e}=Z(),t=F??e;if(t){let e=g({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});K(`click`),_({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(t===`inspect-player-boat`){let e=h(S.getProgress?.()?.boat);K(`click`),_({side:`player`,boatName:e.boatName,captainName:`Captain`,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}else if(t===`select-deck-slot`){let t=Number(e.dataset.slotIdx);if(t===0||t===1||t===2){let n=S.getProgress?.();if(n)p(n,t),S.onSaveProgress?.();else{let n=e.dataset.profileId??`deck_${t+1}`;S.setActiveDeckProfile?.(n)}K(`tab`),Q()}}else if(t===`close-modal`)$.close();else if(t===`switch-tab`){let t=e.dataset.tab===`bosses`?`bosses`:`champions`;t!==M&&(K(`tab`),M=t,N=null,Q())}else if(t===`select-encounter`){let t=e.dataset.encId;t&&t!==N&&(K(`click`),N=t,Q())}else if(t===`auto-counter`){let{selected:e}=Z();if(!e)return;let t=ce(fe(),e.teamIds);t.length>0&&(S.setActiveDeckIds(t),S.onSaveProgress?.(),K(`click`),de(`16-CARD DECK AUTO-BUILT`),Q())}else if(t===`edit-deck`){if(K(`tab`),S.onOpenCardBookTeam&&!P){$.close(),S.onOpenCardBookTeam();return}}else if(t===`inspect-team-card`){let t=e.dataset.speciesId;t&&(H=t,K(`click`),Q())}else if(t===`quick-fight`){let t=e.dataset.encId,{champions:n,bosses:r}=pe(),i=[...n,...r].find(e=>e.id===t);i&&Y(i.regionId)&&(K(`click`),F=i,I=null,Se())}else t===`launch-battle`||t===`retry-battle`?(K(`click`),I=null,Se()):t===`back-to-hub`&&(K(`tab`),P=!1,j=`hub`,I=null,Q())})})},we=e=>{e.target===k&&j!==`battle`&&$.close()};k.addEventListener(`click`,we);let Te=e=>{e.key===`Escape`&&A&&j!==`battle`&&$.close()};window.addEventListener(`keydown`,Te);let $={open(e){e===`deck`&&S.onOpenCardBookTeam?S.onOpenCardBookTeam():(A=!0,P=!1,j=`hub`,M=e===`bosses`?`bosses`:`champions`,N=null,F=null,I=null,k.hidden=!1,K(`open`),Q())},openDirectEncounter(e){A=!0,P=!0,F=e,I=null,j=`briefing`,k.hidden=!1,K(`open`),Q()},close(){A&&(A=!1,G(),W(),q(),k.hidden=!0,K(`close`),S.onClose?.())},isOpen(){return A},refresh(){A&&j!==`battle`&&Q()},destroy(){G(),W(),q(),V!==null&&(window.clearTimeout(V),V=null),k.removeEventListener(`click`,we),window.removeEventListener(`keydown`,Te),k.remove()}};return $}export{ce as buildAutoCounterDeckIds,k as createBattleModal};