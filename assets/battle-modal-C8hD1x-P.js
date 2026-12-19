import{a as e,c as t,d as n,f as r,g as i,h as a,i as o,l as s,m as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./battle-ui-DDaiIp34.js";import{Ba as g,Sa as _,Sc as v,Ua as y,Za as b,fo as x,no as S,oo as C,so as w,u as T,vo as E,xa as D}from"./island-aKlVBIs9.js";import{Jt as O,Kt as k,Xt as A,Yt as j,Zt as M,m as ee,p as N,qt as te,x as ne}from"./index-CfjlmGsC.js";import{o as re}from"./catalog-BDOlEQLJ.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var ie=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,ae=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,oe=new URL(new URL(`harbor_ring_frame-CAnIle74.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,se=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,ce=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,le=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,ue=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,de=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,fe=new URL(new URL(`enchant_stone-Biin_yIp.png`,import.meta.url).href,``+import.meta.url).href,F={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function pe(e){return F[e??`shallow`]??F.shallow}var me={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},he=new Intl.NumberFormat(`en-US`),ge=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var _e=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function ve(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to upgrade your battle deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function ye(e){return he.format(Math.max(0,Math.round(e)))}function I(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function be(e){return e===`shallows`?`shallow`:e}function xe(e){switch(be(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function Se(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return S(r).map(e=>n.get(e)??e)}function L(F){let he=F.container??document.body,L=document.createElement(`div`);L.className=`bm-backdrop`,L.hidden=!0,L.setAttribute(`role`,`dialog`),L.setAttribute(`aria-modal`,`true`),L.setAttribute(`aria-label`,`Tide Arena`),he.appendChild(L);let R=!1,z=`hub`,B=`champions`,V=null,H=!1,U=null,W=null,Ce=null,we=[],G=[],K=null,q=null,J,Te=[],Ee=()=>{for(;Te.length>0;)Te.pop()?.destroy()},De=()=>{for(let e of we)e();we=[];for(let e of G)window.clearTimeout(e);G=[]},Oe=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,ke=()=>{De();let e=Oe(),t=e=>`+${ye(e)}`,n=F.audio,r=e=>{try{e()}catch{}},i=Array.from(L.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{G.push(window.setTimeout(()=>{L.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!L.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||G.push(window.setTimeout(()=>{L.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=L.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:G.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=L.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&we.push(T(s,0,n,e?0:620,{format:t,container:r}))};e?i():G.push(window.setTimeout(i,760))}let c=L.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&we.push(T(c,0,n,e?0:480,{format:t,container:r}))};e?i():G.push(window.setTimeout(i,900))}},Y=e=>{try{let t=F.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=F.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Ae=()=>{Ce&&=(Ce.destroy(),null)},je=e=>{K=e,q!==null&&window.clearTimeout(q),q=window.setTimeout(()=>{K=null,q=null;let e=L.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2e3)},Me=()=>{let e=F.getBinder(),t=[];for(let n of e)try{t.push(g(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of j){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(g(e))}return n},Ne=()=>{let e=Me(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=F.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):x(s)&&i.push(b(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let t=S(e.map(e=>e.speciesId));for(let e of t){if(i.length>=16)break;let t=n.get(e);t?i.push({...t,uid:`${t.uid}#${i.length}`}):i.push(b(e,`auto_${e}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=x(e.speciesId),r=x(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??y(t))-(e.power??y(e)):a}).slice(0,3),rawConfiguredCount:a}},X=e=>{let t=be(e);return t===`shallow`||F.getUnlockedRegions().map(be).includes(t)},Pe=()=>{let e=F.getArenaProgress().bossTierCleared??{},t=ge.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return M(t,r)}),n=F.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):te,bosses:t}},Fe=(e,t,n)=>e.kind===`trial`?F.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),Ie=(e,t,n)=>{if(e.length===0)return null;let r=e.find(e=>X(e.regionId)&&!Fe(e,t,n));if(r)return r;let i=e.filter(e=>X(e.regionId));return i.length>0?i[i.length-1]:e[0]},Z=()=>{let e=F.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=Pe(),a={champions:r,bosses:i,duelists:O,trial:[A(Math.floor(Date.now()/864e5))]}[B],o=a.find(e=>e.id===V)??null;return o||(o=Ie(a,t,n),V=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},Le=()=>{let e=new Set;for(let t of F.getBinder())t.speciesId&&e.add(t.speciesId);let t=F.getProgress?.();if(t?.bestiary)for(let[n,r]of Object.entries(t.bestiary))r&&r.count>0&&e.add(n);return Array.from(e)},Re=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=x(e[0]),r=x(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=x(e),r=n?.name??re[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${I(e)}"
            aria-label="${I(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${I(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},ze=()=>{L.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=x(t),r=D({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??re[t]?.name??t,rarity:n?.rarity??re[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=_(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});Te.push(o),e.replaceChildren(o.root)})},Be=()=>{let e=F.getProgress?.();if(e){let t=ee(e),n=N(e);return t.map((e,t)=>{let r=t===n;return`
            <button
              type="button"
              class="bm-deck-slot-tab${r?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${t}"
              aria-pressed="${r?`true`:`false`}"
            >DECK ${t+1}</button>`}).join(``)}let t=F.getDeckProfiles?.()??[],n=F.getActiveDeckProfileId?.()??t[0]?.id??`deck_1`,r=[0,1,2].map(e=>t[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),i=Math.max(0,r.findIndex(e=>e.id===n));return r.map((e,t)=>{let n=t===i;return`
          <button
            type="button"
            class="bm-deck-slot-tab${n?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${t}"
            data-profile-id="${I(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)},Ve=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r}=e,i=Le(),a=C(t),o=w(t,i),s=ve(a,o),c=Be();return`
      <section class="bm-team-dock" ${n?`id="bm-team-dock"`:``} aria-label="Your Battle Deck">
        <div class="bm-deck-panel-head">
          <h3 class="bm-deck-panel-title">YOUR BATTLE DECK</h3>
          <div class="bm-deck-panel-meta">
            <span class="bm-strategy-badge" data-strategy-id="${I(a.id)}">${I(a.label)}</span>
            <span class="bm-deck-count-plaque" data-deck-size="${t.length}">${t.length}/16</span>
          </div>
        </div>

        <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${c}</div>

        <div class="bm-harken-tip is-${s.kind}" data-tip-kind="${s.kind}">
          <div class="bm-harken-avatar" aria-hidden="true">
            <img class="bm-harken-ring" src="${oe}" alt="" draggable="false" />
            <span class="bm-harken-mask">
              <img class="bm-harken-img" src="${ae}" alt="" draggable="false" />
            </span>
          </div>
          <p class="bm-harken-tip-text">${I(s.text)}</p>
        </div>

        <div class="bm-v11-panorama" ${n?`id="bm-player-deck-strip"`:``} aria-label="Swipeable gallery of your 16-card deck">
          ${Re(t)}
        </div>

        <div class="bm-dual-cta-row">
          <div class="bm-edit-deck-wrap">
            <button
              type="button"
              class="bm-cta-edit-btn"
              ${n?`id="bm-open-cards-btn"`:``}
              data-bm-act="edit-deck"
            >EDIT DECK</button>
            ${o.hasRecommendation?`<span class="bm-new-badge" aria-label="Deck upgrade available">NEW!</span>`:``}
          </div>
          ${r}
        </div>
      </section>`},He=()=>{let{activeList:e,selected:n,defeated:r,bossTiers:i}=Z();if(!n)return``;let{deckSpeciesIds:a}=Ne(),o=n.deckIds&&n.deckIds.length>0?n.deckIds:S(n.teamIds),l=n.teamIds[0]??o[0]??`striped_bream`,d=X(n.regionId),f=n.kind===`ocean_boss`&&!!n.bossSpeciesId,m=Fe(n,r,i),g=n.enemyBoatHp??30,_=c({regionId:n.regionId,rivalName:n.name,isBoss:f,boatHp:g}),v=s(n.regionId,n.tier),y=f&&n.bossSpeciesId?t(n.bossSpeciesId):h(n.regionId),b=f&&n.bossSpeciesId?p(n.bossSpeciesId).url:u[v],x=e.indexOf(n),C=t=>e.length<2?``:`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${I(e[(x+t+e.length)%e.length].id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`,w=m&&(F.getArenaProgress().dailyPaidWinsCount??0)>=3,T=m?n.rewards.rematchCoins:n.rewards.firstWinCoins,E=m?0:n.rewards.freeBoosterPacks??0,D=xe(n.rewards.freeBoosterRegion??n.regionId),O=d?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${I(n.id)}">
          ${m?`REMATCH!`:`BATTLE!`}
        </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
          UNLOCK ${I(n.regionName.toUpperCase())}
        </button>`,k=n.rewards.freeBoosterRegion??n.regionId,A=f?`OCEAN BOSS TIER ${n.bossTier??1}`:B===`duelists`?`SEA DUELIST`:n.kind===`trial`?`DAILY TIDE TRIAL`:`${D} CHAMPION`;return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${C(-1)}
        <span class="bm-region-plaque">${I(n.regionName.toUpperCase())}</span>
        ${C(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${I(n.id)}">
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${I(n.name)}, ${_.hp} HP"
          >
            <div class="bm-hub-rival-medallion${f?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${y}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${b}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ie}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${_.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${I(n.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${I(A)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${I(l)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${I(l)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${m?`REMATCH REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${E>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${pe(k)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${E}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${le}" alt="" draggable="false" />
              <b class="bm-loot-qty">${w?`CAP 3/3`:ye(T)}</b>
            </div>
            ${!m&&n.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${ue}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${n.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${Ve({deckSpeciesIds:a,isHub:!0,primaryCtaHtml:O})}`},Ue=()=>{let e=U;if(!e)return``;let{deckSpeciesIds:n}=Ne(),r=e.kind===`ocean_boss`&&e.bossSpeciesId,i=F.getArenaProgress(),a=i.defeatedEncounterIds?.includes(e.id),o=[a&&(i.dailyPaidWinsCount??0)>=3?`DAILY CAP 3/3`:`+${ye(a?e.rewards.rematchCoins:e.rewards.firstWinCoins)} COINS`];!a&&e.rewards.freeBoosterPacks&&o.push(`+${e.rewards.freeBoosterPacks} PACK`),!a&&e.rewards.apexBaitCount&&o.push(`+${e.rewards.apexBaitCount} APEX BAIT`);let l=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,d=e.enemyBoatHp??30,f=c({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:d}),m=s(e.regionId,e.tier),g=r?t(r):h(e.regionId),_=r?p(r).url:u[m],v=`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${r?`CHALLENGE!`:`BATTLE!`}</button>`,y=r?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`;return`
      <section class="bm-hero-stage is-briefing is-option-c">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${r?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${g}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${_}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ie}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${f.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${I(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${I(y)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${I(l)}">
              <div class="bm-signature-v11-mount" data-v11-species="${I(l)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${r&&e.bossTrait?`<div class="bm-trait">
          <strong>${I(e.bossTrait.name.toUpperCase())}</strong>
          <span>${I(e.bossTrait.desc)}</span>
          ${i.unlockedApexBosses?.includes(r)?``:`<strong>WIN TO UNSEAL APEX FOR FISHING</strong>`}
          <span>${a?`REMATCH`:`FIRST CLEAR`} ${o.join(`  `)}</span>
        </div>`:``}
      </section>

      ${Ve({deckSpeciesIds:n,isHub:!1,primaryCtaHtml:v})}`},We=()=>{let n=W,r=U;if(!n||!r)return``;let i=n.winner===`player`,a=Math.max(0,n.playerBoatHp??0),o=Math.max(1,n.playerBoatMaxHp??30),c=Math.max(0,n.rivalBoatHp??0),d=Math.max(1,n.rivalBoatMaxHp??30),g=Math.round(a/o*100),_=Math.round(c/d*100),v=i&&r.kind===`ocean_boss`&&r.bossTier&&r.bossTier<3&&J?.tierAdvanced,y=J?.overkillCoins??0,b=y>0,x=J?.boosterPacksGranted??0,S=r.kind===`ocean_boss`&&!!r.bossSpeciesId,C=s(r.regionId,r.tier),w=S&&r.bossSpeciesId?t(r.bossSpeciesId):h(r.regionId),T=S&&r.bossSpeciesId?p(r.bossSpeciesId).url:u[C],D=i?l:m,O=(t,n)=>{let i=t===`player`,s=i?a:c,l=i?o:d,u=i?g:_,p=i?e:w,m=i?f:T,h=i?`YOU`:r.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${n?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&S?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${p}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${m}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${I(h)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-u)}% 0 0)"></span>
            <strong>${s}/${l} HP</strong>
          </div>
        </div>`},A=()=>{let e=F.getArenaProgress(),t=e.arenaStars??0,n=new Set(e.completedChallengeIdsByEncounter?.[r.id]??[]),i=new Set(J?.newChallenges??[]),a=J?.starsGained??0,o=Math.max(0,(J?.coinsGranted??0)-y),s=J?.apexBaitGranted??0,c=J?.enchantStonesGranted??0,u=J?.newMilestones?.[J.newMilestones.length-1]??null,d=u?k.find(e=>e.title===u)??null:null,f=new Set(e.claimedStarMilestones??[]),p=k.find(e=>!f.has(e.starsRequired))??null,m=!!(d||u),h=(d??p??k[k.length-1])?.starsRequired??24,g=Math.max(0,t-a),_=Math.min(m?92:100,Math.round(g/Math.max(1,h)*100)),S=m?100:Math.min(100,Math.round(t/Math.max(1,h)*100)),C=Math.max(0,h-t),w=(u??(p?p.title:`SOVEREIGN MASTER`)).toUpperCase(),T=m||!p?se:ce,E=m?`<span class="bm-vic-road-count">${h}/${h}</span><img class="bm-vic-mini-star" src="${P}" alt="" /><span>UNLOCKED!</span>`:p?`<span class="bm-vic-road-count">${t}/${h}</span><img class="bm-vic-mini-star" src="${P}" alt="" /><span>${C} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${t}/${h}</span><img class="bm-vic-mini-star" src="${P}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,D=r.challenges.slice(0,3),O=D.length===3?1:-1,A=D.map((e,t)=>{let r=i.has(e.id),a=r||n.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===O?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,r?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${P}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${I(e.label.toUpperCase())}</span>
            </div>`}).join(``),j=[];if((o>0||x===0&&s===0&&!J?.rematchCapReached)&&j.push({key:`coins`,rarity:`gold`,imgUrl:le,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:J?.firstClear?`FIRST CLEAR COINS`:`COINS`}),x>0){let e=d?.freeBoosterRegion??r.regionId;j.push({key:`pack`,rarity:`cyan`,imgUrl:pe(e),imgKind:`pack`,valueHtml:`<b>+${x} ${x===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&j.push({key:`bait`,rarity:`violet`,imgUrl:ue,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),b&&j.push({key:`overkill`,rarity:`gold`,imgUrl:le,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${y}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`}),c>0&&j.length<4&&j.push({key:`enchant`,rarity:`emerald`,imgUrl:fe,imgKind:`icon`,valueHtml:`<b>+${c}</b>`,subLabel:c===1?`ENCHANT STONE`:`ENCHANT STONES`});let M=j;if(j.length===3){let e=j.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...j],[n]=t.splice(e,1);t.splice(1,0,n),M=t}}let ee=M.map((e,t)=>{let n=M.length===3&&t===1,r=M.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:M.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${I(e.subLabel)}</span>
            </div>`}).join(``),N=[];return J?.unlockedBossSpeciesId&&N.push(`APEX UNSEALED FOR FISHING!`),J?.tierAdvanced&&J.bossTierNow&&N.push(`TIER ${J.bossTierNow} CLEARED!`),J?.binderSlotsAdded&&N.push(`+${J.binderSlotsAdded} BINDER SLOTS`),J?.rematchCapReached&&N.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${de}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${l}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${I(`${r.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${D.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${A}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${P}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${M.length>0?`<div class="bm-vic-loot-fan count-${M.length}" aria-label="Victory Loot">${ee}</div>`:``}

            <div class="bm-vic-chest-stage ${m?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${de}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${I(w)}">
                <img class="bm-vic-chest-img" src="${T}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${I(w)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${S}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${S}" style="clip-path:inset(0 ${Math.max(0,100-_)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${E}</strong>
              </div>
            </div>

            ${N.length>0?`<div class="bm-vic-callout-row">${N.map(e=>`<span class="bm-vic-callout">${I(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${v?`next-boss`:H?`close-modal`:`back-to-hub`}">${v?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(i)return A();let j=O(`rival`,!0),M=O(`player`,!1);return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${D}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${I(r.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${j}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${E.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${M}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${_e}" alt="" />
            <b>${n.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${E.atk}" alt="" />
            <b>${n.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${E.hp}" alt="" />
            <b>${n.edgeHits}</b>
            <span>PROCS</span>
          </div>
        </div>

        <div class="bm-defeat-feedback">
          <div class="bm-close-fight-bar">
            <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-_)}% 0 0)"></span>
            <strong>${c>0&&c<=d*.25?`SO CLOSE! `:c<=d*.6?`CLOSE FIGHT! `:``}${r.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${c}/${d} HP</strong>
          </div>
          <div class="bm-captain-tip-card">
            <span class="bm-captain-tip-label">CAPTAIN'S TIP</span>
            <p>${I(r.tip||`Use Guard to keep attackers away from your boat.`)}</p>
          </div>
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">REMATCH!</button>
          <div class="bm-result-secondary-row">
            <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${H?`close-modal`:`back-to-hub`}">${H?`SEA`:`ARENA`}</button>
          </div>
        </div>
      </section>`},Ge=()=>{let e=U;if(!e)return;K=null,q!==null&&(window.clearTimeout(q),q=null),Ee(),Ae(),z=`battle`,Q();let t=L.querySelector(`.bm-battle-mount`);if(!t)return;let{deckCards:n}=Ne(),r=d(F.getProgress?.()?.boat),i=c({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:e.enemyBoatHp??30});Ce=new o(t,{devMode:!1,embedded:!0,encounter:e,playerTeam:n,playerBoatName:r.boatName,rivalBoatName:i.boatName,relicModifiers:F.getRelicModifiers?.(),audio:F.audio,onComplete:t=>{W=t,J=F.onEncounterComplete?.(t,e)},onClose:()=>{if(Ae(),W)z=`result`;else if(H){$.close();return}else z=`hub`;Q()}})},Q=()=>{if(De(),Ee(),!R)return;let{champions:e,bosses:t,selected:n,defeated:r,bossTiers:a}=Z(),o=e.filter(e=>r.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=z===`battle`?U?.name??`TIDE ARENA`:z===`briefing`?U?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:z===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,l=z===`hub`?B===`trial`||B===`duelists`?me[B].toUpperCase():B===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:U?.regionName.toUpperCase()??`HARBOR DOCK`,u=z===`hub`&&!H,d=``;d=z===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:z===`briefing`?Ue():z===`result`?We():He();let f=z===`hub`?n:U,p=z===`result`?W?.winner===`rival`:f?.kind===`ocean_boss`;f&&L.style.setProperty(`--bm-region-bg`,`url('${i(f.regionId,p)}')`);let m=z===`result`&&W?.winner===`player`;L.innerHTML=`
      <div class="bm-shell ${z===`battle`?`is-battle-mode`:``} ${z===`result`?`is-result-mode`:``} ${m?`is-victory-result`:``}">
        ${z!==`battle`&&z!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${I(c)}</h2>
                  <span class="bm-header-sub">${I(l)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`:``}
        ${u?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${Object.entries(me).map(([e,t])=>`
                  <button type="button" class="bm-tab ${B===e?`is-active`:``}"
                    data-bm-act="switch-tab" data-tab="${e}" aria-pressed="${B===e}">${t}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${z===`battle`?`is-battle-stage`:``}">
          ${d}
        </div>
        <div class="bm-toast" role="status" ${K?``:`hidden`}>${K?I(K):``}</div>
      </div>`;let h=L.querySelector(`.bm-help-slot`);h&&h.replaceChildren(v(`tide_arena`)),z!==`battle`&&ze(),Ke(),z===`result`&&W?.winner===`player`&&ke()},Ke=()=>{L.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),L.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.bmAct;if(t===`preview-card`){let t=e.dataset.speciesId;if(t){let e=x(t);Y(`click`),r({speciesId:t,artworkSpeciesId:e?.visualSpeciesId,keywords:a(t)})}}else if(t===`inspect-rival-boat`){let{selected:e}=Z(),t=U??e;if(t){let e=c({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Y(`click`),n({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(t===`inspect-player-boat`){let e=d(F.getProgress?.()?.boat);Y(`click`),n({side:`player`,boatName:e.boatName,captainName:`Captain`,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}else if(t===`select-deck-slot`){let t=Number(e.dataset.slotIdx);if(t===0||t===1||t===2){let n=F.getProgress?.();if(n)ne(n,t),F.onSaveProgress?.();else{let n=e.dataset.profileId??`deck_${t+1}`;F.setActiveDeckProfile?.(n)}Y(`tab`),Q()}}else if(t===`bounce-chest`){e.classList.remove(`is-tapped`),e.offsetWidth,e.classList.add(`is-tapped`);try{F.audio?.playChestEvent?.(`open`)}catch{}}else if(t===`close-modal`)$.close();else if(t===`switch-tab`){let t=e.dataset.tab;if(!Object.hasOwn(me,t))return;t!==B&&(Y(`tab`),B=t,V=null,Q())}else if(t===`select-encounter`){let t=e.dataset.encId;t&&t!==V&&(Y(`click`),V=t,Q())}else if(t===`auto-counter`){let{selected:e}=Z();if(!e)return;let t=Se(Me(),e.teamIds);t.length>0&&(F.setActiveDeckIds(t),F.onSaveProgress?.(),Y(`click`),je(`16-CARD DECK AUTO-BUILT`),Q())}else if(t===`edit-deck`){if(Y(`tab`),F.onOpenCardBookTeam){F.onOpenCardBookTeam();return}}else if(t===`quick-fight`){let t=e.dataset.encId,n=Z().activeList.find(e=>e.id===t);n&&X(n.regionId)&&(Y(`click`),U=n,W=null,Ge())}else if(t===`launch-battle`||t===`retry-battle`)Y(`click`),W=null,Ge();else if(t===`next-boss`&&U?.kind===`ocean_boss`){let e=U.bossTier??1;if(e>=3||!J?.tierAdvanced)return;U=M(U.regionId,e+1),z=`briefing`,W=null,Q()}else t===`back-to-hub`&&(Y(`tab`),H=!1,U=null,z=`hub`,W=null,Q())})})},qe=e=>{e.target===L&&z!==`battle`&&$.close()};L.addEventListener(`click`,qe);let Je=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!L.inert&&R&&z!==`battle`&&$.close()};window.addEventListener(`keydown`,Je);let $={open(e){e===`deck`&&F.onOpenCardBookTeam?F.onOpenCardBookTeam():(R=!0,H=!1,z=`hub`,B=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,V=null,U=null,W=null,L.hidden=!1,Y(`open`),Q())},openDirectEncounter(e){R=!0,H=!0,U=e,W=null,z=`briefing`,L.hidden=!1,Y(`open`),Q()},close(){R&&(R=!1,De(),Ee(),Ae(),L.hidden=!0,L.innerHTML=``,Y(`close`),F.onClose?.())},setPaused(e){L.inert=e,Ce?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return R},refresh(){R&&z!==`battle`&&Q()},destroy(){De(),Ee(),Ae(),q!==null&&(window.clearTimeout(q),q=null),L.removeEventListener(`click`,qe),window.removeEventListener(`keydown`,Je),L.remove()}};return $}export{Se as buildAutoCounterDeckIds,L as createBattleModal};