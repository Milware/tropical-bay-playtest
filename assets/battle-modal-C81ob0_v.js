import{Ia as e,Ja as t,Ls as n,Na as r,Qa as i,Wa as a,ga as o,ha as s,qa as c,u as l,xa as u}from"./island-LgrmrKkq.js";import{B as d,V as f,h as p,m as ee,x as te,z as m}from"./index-CY0KuSKH.js";import{t as h}from"./battle-ui-ScW8bTch.js";import{o as g}from"./catalog-DEKdLfa_.js";var _=new Intl.NumberFormat(`en-US`),ne=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href;var re=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,v=new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href,ie=new URL(new URL(`icon_lock_closed-ByA_TpO1.webp`,import.meta.url).href,``+import.meta.url).href,y={shallow:new URL(new URL(`arena_bg_shallow-zs_7yPxK.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`arena_bg_amber-zvced-Gn.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`arena_bg_reef-dkrY6v7E.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`arena_bg_ocean-DdCxZ62E.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`arena_bg_fog-C-13FHO4.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`arena_bg_strange-DL52l1Lb.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`arena_bg_rift-CKDfB256.webp`,import.meta.url).href,``+import.meta.url).href};function b(e){return y[S(e)]??y.reef}function ae(e){return _.format(Math.max(0,Math.round(e)))}function x(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function S(e){return e===`shallows`?`shallow`:e}function C(e){switch(S(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function w(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return c(r).map(e=>n.get(e)??e)}function T(_){let y=_.container??document.body,T=document.createElement(`div`);T.className=`bm-backdrop`,T.hidden=!0,T.setAttribute(`role`,`dialog`),T.setAttribute(`aria-modal`,`true`),T.setAttribute(`aria-label`,`Tide Arena`),y.appendChild(T);let E=!1,D=`hub`,O=`champions`,k=null,A=!1,j=null,M=null,N=null,P=[],F=[],I=null,L=null,R=null,z=[],B=()=>{for(;z.length>0;)z.pop()?.destroy()},V=()=>{for(let e of P)e();P=[];for(let e of F)window.clearTimeout(e);F=[]},oe=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,se=()=>{V();let e=oe(),t=e=>`+${ae(e)} C`,n=T.querySelector(`.bm-rollup-coins`);if(n){let r=Number(n.dataset.rollupTarget??0),i=n.closest(`.bm-reward-line`);P.push(l(n,0,r,e?0:520,{format:t,container:i}))}let r=T.querySelector(`.bm-rollup-overkill`);if(r){let n=Number(r.dataset.rollupTarget??0),i=r.closest(`.bm-reward-line`),a=()=>{r.isConnected&&P.push(l(r,0,n,e?0:420,{format:t,container:i}))};e?a():F.push(window.setTimeout(a,220))}},H=e=>{try{let t=_.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=_.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},U=()=>{N&&=(N.destroy(),null)},ce=e=>{I=e,L!==null&&window.clearTimeout(L),L=window.setTimeout(()=>{I=null,L=null;let e=T.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2e3)},W=()=>{let e=_.getBinder(),t=[];for(let n of e)try{t.push(r(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of d){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(r(e))}return n},G=()=>{let t=W(),n=new Map,r=new Map;for(let e of t)n.set(e.uid,e),r.has(e.speciesId)||r.set(e.speciesId,e);let o=_.getActiveDeckIds(),s=[];for(let e=0;e<o.length&&s.length<16;e++){let t=o[e],c=n.get(t);if(c){s.push({...c,uid:`${c.uid}#${s.length}`});continue}let l=t.replace(/^(master_|card_)/,``),u=r.get(l);u?s.push({...u,uid:`${u.uid}#${s.length}`}):i(l)&&s.push(a(l,`loan_${l}_${s.length}`,{fixedRoll:.6,level:1}))}let l=s.length;if(s.length<16){let e=c(t.map(e=>e.speciesId));for(let t of e){if(s.length>=16)break;let e=r.get(t);e?s.push({...e,uid:`${e.uid}#${s.length}`}):s.push(a(t,`auto_${t}_${s.length}`,{fixedRoll:.6,level:1}))}}let u=s.map(e=>e.speciesId),d=new Map;for(let e of s)d.has(e.speciesId)||d.set(e.speciesId,e);return{deckCards:s,deckSpeciesIds:u,showcaseCards:Array.from(d.values()).sort((t,n)=>{let r=i(t.speciesId),a=i(n.speciesId),o=Number(!!a?.isSupercard)-Number(!!r?.isSupercard);if(o!==0)return o;let s=(a?.cost??0)-(r?.cost??0);return s===0?(n.power??e(n))-(t.power??e(t)):s}).slice(0,3),rawConfiguredCount:l}},K=e=>{let t=S(e);return t===`shallow`||_.getUnlockedRegions().map(S).includes(t)},q=()=>{let e=_.getArenaProgress().bossTierCleared??{},t=ne.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return f(t,r)}),n=_.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):m,bosses:t}},J=(e,t,n)=>e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),le=(e,t,n)=>{if(e.length===0)return null;let r=e.find(e=>K(e.regionId)&&!J(e,t,n));if(r)return r;let i=e.filter(e=>K(e.regionId));return i.length>0?i[i.length-1]:e[0]},Y=()=>{let e=_.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=q(),a=O===`bosses`?i:r,o=a.find(e=>e.id===k)??null;return o||(o=le(a,t,n),k=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},ue=()=>{if(B(),!R)return;let e=T.querySelector(`#bm-card-preview-mount`);if(!e)return;let t=_.getBinder().find(e=>e.speciesId===R),n=g[R],r=t?.bestCardFactor??1,i=s({speciesId:R,sizeFactor:r,isTrophy:r>=1.25,coinValue:Math.max(1,Math.round((n?.value??15)*r)),mutationId:t?.activeMutationId??null,isChaseArt:!!(t?.hasChaseArt&&t?.activeArtMode===`chase`)}),a=o(i,{widthPx:210,interactive:!0});z.push(a),e.replaceChildren(a.root)},X=(e,t)=>{let n=new Map;for(let t of e)n.set(t,(n.get(t)??0)+1);return Array.from(n.entries()).sort((e,t)=>{let n=i(e[0]),r=i(t[0]),a=(n?.cost??9)-(r?.cost??9);return a===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):a}).map(([e,n])=>{let r=i(e),a=!!r?.isSupercard,o=r?.visualSpeciesId??e,s=r?.name??g[e]?.name??e,c=r?.cost??1;return`
          <button
            type="button"
            class="bm-deck-chip is-${t}${a?` is-super`:``}"
            data-bm-act="preview-card"
            data-species-id="${x(e)}"
            aria-label="${x(s)} Cost ${c} x${n}"
          >
            <img class="bm-deck-chip-img" src="${u(o)}" alt="" loading="lazy" />
            <span class="bm-deck-chip-cost">${c}</span>
            <span class="bm-deck-chip-qty">x${n}</span>
          </button>`}).join(``)},de=e=>{let t=_.getProgress?.();if(t){let n=p(t),r=ee(t);return{html:`<div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${n.map((t,n)=>{let i=n===r,a=i&&t.cardIds.length===0?e:t.cardIds.length;return`
            <button
              type="button"
              class="bm-deck-slot-tab${i?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${n}"
              aria-pressed="${i?`true`:`false`}"
            >DECK ${n+1} (${a})</button>`}).join(``)}</div>`,activeIdx:r}}let n=_.getDeckProfiles?.()??[],r=_.getActiveDeckProfileId?.()??n[0]?.id??`deck_1`,i=[0,1,2].map(e=>n[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),a=Math.max(0,i.findIndex(e=>e.id===r));return{html:`<div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${i.map((t,n)=>{let r=n===a,i=r&&t.cardIds.length===0?e:t.cardIds.length;return`
          <button
            type="button"
            class="bm-deck-slot-tab${r?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${n}"
            data-profile-id="${x(t.id)}"
            aria-pressed="${r?`true`:`false`}"
          >DECK ${n+1} (${i})</button>`}).join(``)}</div>`,activeIdx:a}},fe=()=>{let{activeList:e,selected:n,defeated:r,bossTiers:i}=Y();if(!n)return``;let{deckSpeciesIds:a}=G(),o=t(a),s=n.deckIds&&n.deckIds.length>0?n.deckIds:c(n.teamIds),l=t(s),u=K(n.regionId),d=n.kind===`ocean_boss`,f=J(n,r,i),p=n.enemyBoatHp??30,ee=(n.deckArchetype??`TIDE DECK`).toUpperCase(),{html:te,activeIdx:m}=de(a.length),h=e.map((e,t)=>{let a=e.id===n.id,o=K(e.regionId),s=J(e,r,i),c=C(e.regionId),l=e.kind===`ocean_boss`?`T${e.bossTier??1}`:`#${t+1}`;return`
          <button
            type="button"
            class="bm-shield-btn ${o?a?`is-active`:s?`is-cleared`:`is-unlocked`:`is-locked`}"
            data-bm-act="select-encounter"
            data-enc-id="${x(e.id)}"
            aria-pressed="${a?`true`:`false`}"
            aria-label="${x(e.regionName)} - ${x(e.name)}"
          >
            <span class="bm-shield-reg">${x(c)}</span>
            ${o?s&&!a?`<span class="bm-shield-check" aria-hidden="true">&#10003;</span>`:`<span class="bm-shield-lv">${x(l)}</span>`:`<img class="bm-shield-lock" src="${ie}" alt="Locked" />`}
            ${a?`<span class="bm-shield-active-tag">ACTIVE</span>`:``}
          </button>`}).join(``),g=f?n.rewards.rematchCoins:n.rewards.firstWinCoins,_=n.rewards.freeBoosterPacks??(d?n.bossTier??1:1),ne=C(n.rewards.freeBoosterRegion??n.regionId);return`
      <div class="bm-shield-rail-wrap">
        <div class="bm-shield-rail" id="bm-shield-rail" role="tablist" aria-label="Arena Regions">
          ${h}
        </div>
      </div>

      <section class="bm-hero-stage" id="bm-hero-stage" data-encounter-id="${x(n.id)}" style="--bm-region-bg: url('${b(n.regionId)}')">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <span class="bm-stage-region-ribbon">${x(n.regionName.toUpperCase())}</span>
            <h3 class="bm-stage-opp-name">${x(n.name)}</h3>
          </div>
          <div class="bm-stage-lv-crest" aria-label="Boat ${p} HP">
            <span class="bm-crest-kicker">BOAT</span>
            <strong class="bm-crest-num">${p}</strong>
          </div>
        </div>

        <div class="bm-foe-meta-row">
          <span class="bm-verdict-ribbon">${x(ee)}</span>
          <span class="bm-stat-plaque" data-foe-deck-size="${s.length}">DECK ${s.length}/16</span>
          <span class="bm-stat-plaque bm-curve-mini">${l.small}S ${l.mid}M ${l.big}B</span>
        </div>

        <div class="bm-deck-strip is-enemy" id="bm-foe-deck-strip" aria-label="Opponent 16-Card Deck">
          ${X(s,`enemy`)}
        </div>

        <div class="bm-stage-loot-row">
          <span class="bm-stat-plaque" data-foe-boat-hp="${p}">BOAT ${p} HP</span>
          <div class="bm-stage-reward-group">
            ${_>0?`<span class="bm-stat-plaque is-loot"><img class="bm-ico" src="${re}" alt="" />+${_} ${x(ne)} PACK</span>`:``}
            <span class="bm-stat-plaque is-gold">+${ae(g)}<img class="bm-ico" src="${v}" alt="" /></span>
          </div>
        </div>
      </section>

      <section class="bm-team-dock" id="bm-team-dock" aria-label="Your 16-Card Deck">
        ${te}
        <div class="bm-team-dock-head">
          <div class="bm-team-dock-left">
            <span class="bm-team-dock-title">DECK ${m+1}</span>
            <span class="bm-stat-plaque is-gold" data-deck-size="${a.length}">${a.length}/16</span>
            <span class="bm-stat-plaque bm-curve-mini">${o.small}S ${o.mid}M ${o.big}B</span>
          </div>
          <div class="bm-team-dock-actions">
            <button type="button" class="bm-dock-counter-btn" id="bm-auto-counter-btn" data-bm-act="auto-counter">
              AUTO-BUILD
            </button>
            <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">
              CARDS
            </button>
          </div>
        </div>
        <div class="bm-deck-strip is-player" id="bm-player-deck-strip" aria-label="Your 16-Card Deck Cards">
          ${X(a,`player`)}
        </div>
        <div class="bm-battle-cta-row">
          ${u?`<button type="button" class="bm-hero-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${x(n.id)}">
                  ${f?`REMATCH!`:`BATTLE!`}
                </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
                  UNLOCK ${x(n.regionName.toUpperCase())}
                </button>`}
        </div>
      </section>`},pe=()=>{let e=j;if(!e)return``;let{deckSpeciesIds:t}=G(),n=e.deckIds&&e.deckIds.length>0?e.deckIds:c(e.teamIds),r=e.enemyBoatHp??30,{html:i,activeIdx:a}=de(t.length);return`
      <section class="bm-hero-stage is-briefing" style="--bm-region-bg: url('${b(e.regionId)}')">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <span class="bm-stage-region-ribbon">${x(e.regionName.toUpperCase())}</span>
            <h3 class="bm-stage-opp-name">${x(e.name)}</h3>
          </div>
          <span class="bm-stat-plaque">BOAT ${r} HP</span>
        </div>
        <div class="bm-deck-strip is-enemy">
          ${X(n,`enemy`)}
        </div>
      </section>

      <section class="bm-team-dock">
        ${i}
        <div class="bm-team-dock-head">
          <span class="bm-team-dock-title">DECK ${a+1}</span>
          <span class="bm-stat-plaque is-gold">${t.length}/16</span>
        </div>
        <div class="bm-deck-strip is-player">
          ${X(t,`player`)}
        </div>
        <div class="bm-battle-cta-row">
          <button type="button" class="bm-hero-battle-btn" data-bm-act="launch-battle">BATTLE!</button>
        </div>
      </section>`},me=()=>{let e=M,t=j;if(!e||!t)return``;let n=e.winner===`player`,r=e.playerBoatHp??0,i=n&&!!e.overkillBonus&&(e.overkillBonusCoins??0)>0,a=i?e.overkillBonusCoins??0:0,o=t.rewards.freeBoosterPacks??0,s=C(t.rewards.freeBoosterRegion??t.regionId);return`
      <section class="bm-result-sheet ${n?`is-victory`:`is-defeat`}">
        <div class="bm-stage-region-ribbon">${n?`VICTORY`:`DEFEAT`}</div>
        <h3 class="bm-result-title">${x(t.name)}</h3>
        <div class="bm-result-stats">
          <div class="bm-result-stat-box"><span>ROUNDS</span><b>${e.rounds}</b></div>
          <div class="bm-result-stat-box"><span>BOAT HP</span><b>${r}/30</b></div>
          <div class="bm-result-stat-box"><span>TYPE PROCS</span><b>${e.edgeHits}</b></div>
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
                        <span class="bm-reward-label"><img class="bm-ico" src="${re}" alt="" />${x(s)} BOOSTER PACK</span>
                        <b>+${o} PACK</b>
                      </div>`:``}
              </div>`:t.tip?`<p class="bm-tip-copy"><strong>Tip:</strong> ${x(t.tip)}</p>`:``}
        <div class="bm-result-actions">
          ${A?`<button type="button" class="bm-hero-battle-btn" data-bm-act="close-modal">RETURN TO SEA</button>
                 <button type="button" class="bm-dock-cards-btn" data-bm-act="retry-battle">REMATCH</button>`:`<button type="button" class="bm-hero-battle-btn" data-bm-act="back-to-hub">BACK TO ARENA</button>
                 <button type="button" class="bm-dock-cards-btn" data-bm-act="retry-battle">REMATCH</button>`}
        </div>
      </section>`},Z=()=>{let e=j;if(!e)return;I=null,L!==null&&(window.clearTimeout(L),L=null),B(),U(),D=`battle`,Q();let t=T.querySelector(`.bm-battle-mount`);if(!t)return;let{deckCards:n}=G();N=new h(t,{devMode:!1,embedded:!0,encounter:e,playerTeam:n,relicModifiers:_.getRelicModifiers?.(),audio:_.audio,onComplete:t=>{M=t;let n=e,r=t.winner===`player`&&t.overkillBonus&&(t.overkillBonusCoins??0)>0?t.overkillBonusCoins??0:0;r>0&&(typeof _.addCoins==`function`?_.addCoins(r,`overkill_bonus`):n={...n,rewards:{...n.rewards,firstWinCoins:n.rewards.firstWinCoins+r,rematchCoins:n.rewards.rematchCoins+r}}),_.onEncounterComplete?.(t,n)},onClose:()=>{if(U(),M)D=`result`;else if(A){$.close();return}else D=`hub`;Q()}})},Q=()=>{if(V(),B(),!E)return;let{champions:e,bosses:t,selected:r,defeated:i,bossTiers:a}=Y(),o=e.filter(e=>i.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=D===`battle`?j?.name??`TIDE ARENA`:D===`briefing`?`OCEAN BOSS`:D===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,l=D===`hub`?O===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:j?.regionName.toUpperCase()??`HARBOR DOCK`,u=D===`hub`&&!A,d=``;d=D===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:D===`briefing`?pe():D===`result`?me():fe(),T.innerHTML=`
      <div class="bm-shell ${D===`battle`?`is-battle-mode`:``}">
        ${D===`battle`?``:`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${x(c)}</h2>
                  <span class="bm-header-sub">${x(l)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`}
        ${u?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                <button type="button" class="bm-tab ${O===`champions`?`is-active`:``}" data-bm-act="switch-tab" data-tab="champions" aria-pressed="${O===`champions`?`true`:`false`}">CHAMPIONS (${o}/${e.length})</button>
                <button type="button" class="bm-tab ${O===`bosses`?`is-active`:``}" data-bm-act="switch-tab" data-tab="bosses" aria-pressed="${O===`bosses`?`true`:`false`}">BOSSES (${s}/${t.length})</button>
              </nav>`:``}
        <div class="bm-body ${D===`battle`?`is-battle-stage`:``}">
          ${d}
        </div>
        ${R&&D!==`battle`?`<div class="bm-preview-overlay" data-bm-act="close-preview">
                <div class="bm-preview-box" data-bm-stop="1">
                  <button type="button" class="bm-close-btn bm-preview-close" data-bm-act="close-preview" aria-label="Close card preview">×</button>
                  <div class="bm-preview-card-mount" id="bm-card-preview-mount"></div>
                </div>
              </div>`:``}
        <div class="bm-toast" role="status" ${I?``:`hidden`}>${I?x(I):``}</div>
      </div>`;let f=T.querySelector(`.bm-help-slot`);f&&f.replaceChildren(n(`tide_arena`)),D!==`battle`&&ue();let p=T.querySelector(`.bm-shield-btn.is-active`);p&&typeof p.scrollIntoView==`function`&&p.scrollIntoView({behavior:`auto`,inline:`center`,block:`nearest`}),he(),D===`result`&&M?.winner===`player`&&se()},he=()=>{T.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),T.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.bmAct;if(t===`close-preview`)R=null,H(`close`),Q();else if(t===`preview-card`){let t=e.dataset.speciesId;t&&(R=t,H(`click`),Q())}else if(t===`select-deck-slot`){let t=Number(e.dataset.slotIdx);if(t===0||t===1||t===2){let n=_.getProgress?.();if(n)te(n,t),_.onSaveProgress?.();else{let n=e.dataset.profileId??`deck_${t+1}`;_.setActiveDeckProfile?.(n)}H(`tab`),Q()}}else if(t===`close-modal`)$.close();else if(t===`switch-tab`){let t=e.dataset.tab===`bosses`?`bosses`:`champions`;t!==O&&(H(`tab`),O=t,k=null,Q())}else if(t===`select-encounter`){let t=e.dataset.encId;t&&t!==k&&(H(`click`),k=t,Q())}else if(t===`auto-counter`){let{selected:e}=Y();if(!e)return;let t=w(W(),e.teamIds);t.length>0&&(_.setActiveDeckIds(t),_.onSaveProgress?.(),H(`click`),ce(`16-CARD DECK AUTO-BUILT`),Q())}else if(t===`edit-deck`){if(H(`tab`),_.onOpenCardBookTeam&&!A){$.close(),_.onOpenCardBookTeam();return}}else if(t===`inspect-team-card`){let t=e.dataset.speciesId;t&&(R=t,H(`click`),Q())}else if(t===`quick-fight`){let t=e.dataset.encId,{champions:n,bosses:r}=q(),i=[...n,...r].find(e=>e.id===t);i&&K(i.regionId)&&(H(`click`),j=i,M=null,Z())}else t===`launch-battle`||t===`retry-battle`?(H(`click`),M=null,Z()):t===`back-to-hub`&&(H(`tab`),A=!1,D=`hub`,M=null,Q())})})},ge=e=>{e.target===T&&D!==`battle`&&$.close()};T.addEventListener(`click`,ge);let _e=e=>{e.key===`Escape`&&E&&D!==`battle`&&$.close()};window.addEventListener(`keydown`,_e);let $={open(e){e===`deck`&&_.onOpenCardBookTeam?_.onOpenCardBookTeam():(E=!0,A=!1,D=`hub`,O=e===`bosses`?`bosses`:`champions`,k=null,j=null,M=null,T.hidden=!1,H(`open`),Q())},openDirectEncounter(e){E=!0,A=!0,j=e,M=null,D=`briefing`,T.hidden=!1,H(`open`),Q()},close(){E&&(E=!1,V(),B(),U(),T.hidden=!0,H(`close`),_.onClose?.())},isOpen(){return E},refresh(){E&&D!==`battle`&&Q()},destroy(){V(),B(),U(),L!==null&&(window.clearTimeout(L),L=null),T.removeEventListener(`click`,ge),window.removeEventListener(`keydown`,_e),T.remove()}};return $}export{w as buildAutoCounterDeckIds,T as createBattleModal};