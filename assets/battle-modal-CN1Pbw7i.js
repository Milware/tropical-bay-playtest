import{_ as e,a as t,b as n,c as r,g as i,h as a,i as o,l as s,n as c,o as l,r as u,s as d,t as f,u as p,v as m,y as h}from"./battle-ui-CNpsf9Rj.js";import{r as g}from"./tutorial-CxHbQksD.js";import{Ha as _,Sa as v,Xa as y,_o as b,ao as x,do as S,oo as C,to as w,u as T,xa as E,za as D}from"./island-D2-2PfDf.js";import{$t as O,Jt as k,Qt as A,Xt as j,Yt as M,Zt as ee,m as te,p as ne,qt as N,x as re}from"./index-Bc69kkSU.js";import{o as ie}from"./catalog-BN6Nxc-o.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var ae=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,oe=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,se=new URL(new URL(`harbor_ring_frame-CAnIle74.webp`,import.meta.url).href,``+import.meta.url).href,P=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,ce=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,le=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,ue=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,de=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,fe=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,F={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function pe(e){return F[e??`shallow`]??F.shallow}var me={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},he=new Intl.NumberFormat(`en-US`),ge=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var _e=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function ve(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to upgrade your battle deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function ye(e){return he.format(Math.max(0,Math.round(e)))}function I(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function be(e){return e===`shallows`?`shallow`:e}function xe(e){switch(be(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function Se(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return w(r).map(e=>n.get(e)??e)}function L(F){let he=F.container??document.body,L=document.createElement(`div`);L.className=`bm-backdrop`,L.hidden=!0,L.setAttribute(`role`,`dialog`),L.setAttribute(`aria-modal`,`true`),L.setAttribute(`aria-label`,`Tide Arena`),he.appendChild(L);let R=!1,z=`hub`,B=`champions`,V=null,H=!1,U=null,W=null,Ce=null,we=[],G=[],K=null,q=null,J,Te=[],Ee=()=>{for(;Te.length>0;)Te.pop()?.destroy()},De=()=>{for(let e of we)e();we=[];for(let e of G)window.clearTimeout(e);G=[]},Oe=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,ke=()=>{De();let e=Oe(),t=e=>`+${ye(e)}`,n=F.audio,r=e=>{try{e()}catch{}},i=Array.from(L.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{G.push(window.setTimeout(()=>{L.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!L.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||G.push(window.setTimeout(()=>{L.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=L.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:G.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=L.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&we.push(T(s,0,n,e?0:620,{format:t,container:r}))};e?i():G.push(window.setTimeout(i,760))}let c=L.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&we.push(T(c,0,n,e?0:480,{format:t,container:r}))};e?i():G.push(window.setTimeout(i,900))}},Y=e=>{try{let t=F.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=F.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Ae=()=>{Ce&&=(Ce.destroy(),null)},je=e=>{K=e,q!==null&&window.clearTimeout(q),q=window.setTimeout(()=>{K=null,q=null;let e=L.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2e3)},Me=()=>{let e=F.getBinder(),t=[];for(let n of e)try{t.push(D(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of j){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(D(e))}return n},Ne=()=>{let e=Me(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=F.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):S(s)&&i.push(y(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let t=w(e.map(e=>e.speciesId));for(let e of t){if(i.length>=16)break;let t=n.get(e);t?i.push({...t,uid:`${t.uid}#${i.length}`}):i.push(y(e,`auto_${e}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=S(e.speciesId),r=S(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??_(t))-(e.power??_(e)):a}).slice(0,3),rawConfiguredCount:a}},X=e=>{let t=be(e);return t===`shallow`||F.getUnlockedRegions().map(be).includes(t)},Pe=()=>{let e=F.getArenaProgress().bossTierCleared??{},t=ge.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return O(t,r)}),n=F.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):k,bosses:t}},Fe=(e,t,n)=>e.kind===`trial`?F.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),Ie=(e,t,n)=>{if(e.length===0)return null;let r=e.find(e=>X(e.regionId)&&!Fe(e,t,n));if(r)return r;let i=e.filter(e=>X(e.regionId));return i.length>0?i[i.length-1]:e[0]},Z=()=>{let e=F.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=Pe(),a={champions:r,bosses:i,duelists:M,trial:[A(Math.floor(Date.now()/864e5))]}[B],o=a.find(e=>e.id===V)??null;return o||(o=Ie(a,t,n),V=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},Le=()=>{let e=new Set;for(let t of F.getBinder())t.speciesId&&e.add(t.speciesId);let t=F.getProgress?.();if(t?.bestiary)for(let[n,r]of Object.entries(t.bestiary))r&&r.count>0&&e.add(n);return Array.from(e)},Re=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=S(e[0]),r=S(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=S(e),r=n?.name??ie[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${I(e)}"
            aria-label="${I(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${I(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},ze=()=>{L.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=S(t),r=E({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??ie[t]?.name??t,rarity:n?.rarity??ie[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=v(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});r.coinValue<=0&&(o.coinWrap.hidden=!0,o.coinWrap.style.display=`none`),Te.push(o),e.replaceChildren(o.root)})},Be=()=>{let e=F.getProgress?.();if(e){let t=te(e),n=ne(e);return t.map((e,t)=>{let r=t===n;return`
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
          >DECK ${t+1}</button>`}).join(``)},Ve=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r}=e,i=Le(),a=x(t),o=C(t,i),s=ve(a,o),c=Be();return`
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
            <img class="bm-harken-ring" src="${se}" alt="" draggable="false" />
            <span class="bm-harken-mask">
              <img class="bm-harken-img" src="${oe}" alt="" draggable="false" />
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
      </section>`},He=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:i}=Z();if(!t)return``;let{deckSpeciesIds:a}=Ne(),o=t.deckIds&&t.deckIds.length>0?t.deckIds:w(t.teamIds),c=t.teamIds[0]??o[0]??`striped_bream`,u=X(t.regionId),f=t.kind===`ocean_boss`&&!!t.bossSpeciesId,h=Fe(t,n,i),g=t.enemyBoatHp??30,_=m({regionId:t.regionId,rivalName:t.name,isBoss:f,boatHp:g}),v=s(t.regionId,t.tier),y=f&&t.bossSpeciesId?r(t.bossSpeciesId):p(t.regionId),b=f&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[v],x=e.indexOf(t),S=t=>e.length<2?``:`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${I(e[(x+t+e.length)%e.length].id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`,C=h&&(F.getArenaProgress().dailyPaidWinsCount??0)>=3,T=h?t.rewards.rematchCoins:t.rewards.firstWinCoins,E=h?0:t.rewards.freeBoosterPacks??0,D=xe(t.rewards.freeBoosterRegion??t.regionId),O=u?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${I(t.id)}">
          ${h?`REMATCH!`:`BATTLE!`}
        </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
          UNLOCK ${I(t.regionName.toUpperCase())}
        </button>`,k=t.rewards.freeBoosterRegion??t.regionId,A=f?`OCEAN BOSS TIER ${t.bossTier??1}`:B===`duelists`?`SEA DUELIST`:t.kind===`trial`?`DAILY TIDE TRIAL`:`${D} CHAMPION`,j=t.kind===`trial`&&t.modifierId?ee.find(e=>e.id===t.modifierId):void 0,M=j?.ruleDesc??(t.kind===`trial`?t.tip:void 0),te=t.kind===`trial`?j?`DAILY RULE: ${j.name.toUpperCase()}`:`DAILY TIDE TRIAL`:t.regionName.toUpperCase();return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${S(-1)}
        <span class="bm-region-plaque">${I(te)}</span>
        ${S(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${I(t.id)}">
        ${M?`<div class="bm-trial-rule-callout">${I(M)}</div>`:``}
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${I(t.name)}, ${_.hp} HP"
          >
            <div class="bm-hub-rival-medallion${f?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${y}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${b}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ae}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${_.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${I(t.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${I(A)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${I(c)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${I(c)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${h?`REMATCH REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${E>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${pe(k)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${E}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${ue}" alt="" draggable="false" />
              <b class="bm-loot-qty">${C?`CAP 3/3`:ye(T)}</b>
            </div>
            ${!h&&t.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${de}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${t.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${Ve({deckSpeciesIds:a,isHub:!0,primaryCtaHtml:O})}`},Ue=()=>{let e=U;if(!e)return``;let{deckSpeciesIds:t}=Ne(),n=e.kind===`ocean_boss`&&e.bossSpeciesId,i=F.getArenaProgress(),a=i.defeatedEncounterIds?.includes(e.id),o=a&&(i.dailyPaidWinsCount??0)>=3,c=a?e.rewards.rematchCoins:e.rewards.firstWinCoins,u=a?0:e.rewards.freeBoosterPacks??0,f=e.rewards.freeBoosterRegion??e.regionId,h=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,g=e.enemyBoatHp??30,_=m({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:g}),v=s(e.regionId,e.tier),y=n?r(n):p(e.regionId),b=n?d(n).url:l[v],x=`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${n?`CHALLENGE!`:`BATTLE!`}</button>`,S=n?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`;return`
      <section class="bm-hero-stage is-briefing is-option-c">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${n?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${y}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${b}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ae}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${_.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${I(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${I(S)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${I(h)}">
              <div class="bm-signature-v11-mount" data-v11-species="${I(h)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${n&&e.bossTrait?`<div class="bm-trait">
          <strong>${I(e.bossTrait.name.toUpperCase())}</strong>
          <span>${I(e.bossTrait.desc)}</span>
          ${i.unlockedApexBosses?.includes(n)?``:`<span class="bm-trait-unseal">WIN TO UNSEAL APEX FOR FISHING!</span>`}
        </div>`:``}

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${a?`REMATCH REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${u>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${pe(f)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${u}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${ue}" alt="" draggable="false" />
              <b class="bm-loot-qty">${o?`CAP 3/3`:ye(c)}</b>
            </div>
            ${!a&&e.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${de}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${e.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${Ve({deckSpeciesIds:t,isHub:!1,primaryCtaHtml:x})}`},We=()=>{let e=W,n=U;if(!e||!n)return``;let i=e.winner===`player`,a=Math.max(0,e.playerBoatHp??0),o=Math.max(1,e.playerBoatMaxHp??30),m=Math.max(0,e.rivalBoatHp??0),h=Math.max(1,e.rivalBoatMaxHp??30),g=Math.round(a/o*100),_=Math.round(m/h*100),v=i&&n.kind===`ocean_boss`&&n.bossTier&&n.bossTier<3&&J?.tierAdvanced,y=J?.overkillCoins??0,x=y>0,S=J?.boosterPacksGranted??0,C=n.kind===`ocean_boss`&&!!n.bossSpeciesId,w=s(n.regionId,n.tier),T=C&&n.bossSpeciesId?r(n.bossSpeciesId):p(n.regionId),E=C&&n.bossSpeciesId?d(n.bossSpeciesId).url:l[w],D=i?c:f,O=(e,r)=>{let i=e===`player`,s=i?a:m,c=i?o:h,l=i?g:_,d=i?t:T,f=i?u:E,p=i?`YOU`:n.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${r?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&C?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${d}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${f}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${I(p)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-l)}% 0 0)"></span>
            <strong>${s}/${c} HP</strong>
          </div>
        </div>`},k=()=>{let e=F.getArenaProgress(),t=e.arenaStars??0,r=new Set(e.completedChallengeIdsByEncounter?.[n.id]??[]),i=new Set(J?.newChallenges??[]),a=J?.starsGained??0,o=Math.max(0,(J?.coinsGranted??0)-y),s=J?.apexBaitGranted??0,l=J?.newMilestones?.[J.newMilestones.length-1]??null,u=l?N.find(e=>e.title===l)??null:null,d=new Set(e.claimedStarMilestones??[]),f=N.find(e=>!d.has(e.starsRequired))??null,p=!!(u||l),m=(u??f??N[N.length-1])?.starsRequired??24,h=Math.max(0,t-a),g=Math.min(p?92:100,Math.round(h/Math.max(1,m)*100)),_=p?100:Math.min(100,Math.round(t/Math.max(1,m)*100)),b=Math.max(0,m-t),C=(l??(f?f.title:`SOVEREIGN MASTER`)).toUpperCase(),w=p||!f?ce:le,T=p?`<span class="bm-vic-road-count">${m}/${m}</span><img class="bm-vic-mini-star" src="${P}" alt="" /><span>UNLOCKED!</span>`:f?`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${P}" alt="" /><span>${b} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${P}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,E=n.challenges.slice(0,3),D=E.length===3?1:-1,O=E.map((e,t)=>{let n=i.has(e.id),a=n||r.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===D?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,n?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${P}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${I(e.label.toUpperCase())}</span>
            </div>`}).join(``),k=[];if((o>0||S===0&&s===0&&!J?.rematchCapReached)&&k.push({key:`coins`,rarity:`gold`,imgUrl:ue,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:J?.firstClear?`FIRST CLEAR COINS`:`COINS`}),S>0){let e=u?.freeBoosterRegion??n.regionId;k.push({key:`pack`,rarity:`cyan`,imgUrl:pe(e),imgKind:`pack`,valueHtml:`<b>+${S} ${S===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&k.push({key:`bait`,rarity:`violet`,imgUrl:de,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),x&&k.push({key:`overkill`,rarity:`gold`,imgUrl:ue,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${y}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`});let A=k;if(k.length===3){let e=k.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...k],[n]=t.splice(e,1);t.splice(1,0,n),A=t}}let j=A.map((e,t)=>{let n=A.length===3&&t===1,r=A.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:A.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${I(e.subLabel)}</span>
            </div>`}).join(``),M=[];return J?.unlockedBossSpeciesId&&M.push(`APEX UNSEALED FOR FISHING!`),J?.tierAdvanced&&J.bossTierNow&&M.push(`TIER ${J.bossTierNow} CLEARED!`),J?.binderSlotsAdded&&M.push(`+${J.binderSlotsAdded} BINDER SLOTS`),J?.rematchCapReached&&M.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${fe}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${c}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${I(`${n.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${E.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${O}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${P}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${A.length>0?`<div class="bm-vic-loot-fan count-${A.length}" aria-label="Victory Loot">${j}</div>`:``}

            <div class="bm-vic-chest-stage ${p?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${fe}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${I(C)}">
                <img class="bm-vic-chest-img" src="${w}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${I(C)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${_}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${_}" style="clip-path:inset(0 ${Math.max(0,100-g)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${T}</strong>
              </div>
            </div>

            ${M.length>0?`<div class="bm-vic-callout-row">${M.map(e=>`<span class="bm-vic-callout">${I(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${v?`next-boss`:H?`close-modal`:`back-to-hub`}">${v?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(i)return k();let A=O(`rival`,!0),j=O(`player`,!1);return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${D}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${I(n.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${A}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${b.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${j}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${_e}" alt="" />
            <b>${e.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${b.atk}" alt="" />
            <b>${e.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${b.hp}" alt="" />
            <b>${e.edgeHits}</b>
            <span>EFFECTS</span>
          </div>
        </div>

        <div class="bm-defeat-feedback">
          <div class="bm-close-fight-bar">
            <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-_)}% 0 0)"></span>
            <strong>${m>0&&m<=h*.25?`SO CLOSE! `:m<=h*.6?`CLOSE FIGHT! `:``}${n.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${m}/${h} HP</strong>
          </div>
          <div class="bm-captain-tip-card">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${se}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${oe}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-captain-tip-copy">
              <span class="bm-captain-tip-label">CAPTAIN'S TIP</span>
              <p>${I((n.tip||`Use Guard to keep attackers away from your boat.`).split(/(?<=[.!?])\s+/)[0])}</p>
            </div>
          </div>
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">REMATCH!</button>
          <div class="bm-result-secondary-row">
            <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${H?`close-modal`:`back-to-hub`}">${H?`SEA`:`ARENA`}</button>
          </div>
        </div>
      </section>`},Ge=()=>{let t=U;if(!t)return;K=null,q!==null&&(window.clearTimeout(q),q=null),Ee(),Ae(),z=`battle`,Q();let n=L.querySelector(`.bm-battle-mount`);if(!n)return;let{deckCards:r}=Ne(),i=e(F.getProgress?.()?.boat),a=m({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Ce=new o(n,{devMode:!1,embedded:!0,encounter:t,playerTeam:r,playerBoatName:i.boatName,rivalBoatName:a.boatName,relicModifiers:F.getRelicModifiers?.(),audio:F.audio,onComplete:e=>{W=e,J=F.onEncounterComplete?.(e,t)},onClose:()=>{if(Ae(),W)z=`result`;else if(H){$.close();return}else z=`hub`;Q()}})},Q=()=>{if(De(),Ee(),!R)return;let{champions:e,bosses:t,selected:r,defeated:i,bossTiers:a}=Z(),o=e.filter(e=>i.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=z===`battle`?U?.name??`TIDE ARENA`:z===`briefing`?U?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:z===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,l=z===`hub`?B===`trial`||B===`duelists`?me[B].toUpperCase():B===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:U?.regionName.toUpperCase()??`HARBOR DOCK`,u=z===`hub`&&!H,d=``;d=z===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:z===`briefing`?Ue():z===`result`?We():He();let f=z===`hub`?r:U,p=z===`result`?W?.winner===`rival`:f?.kind===`ocean_boss`;f&&L.style.setProperty(`--bm-region-bg`,`url('${n(f.regionId,p)}')`);let m=z===`result`&&W?.winner===`player`;L.innerHTML=`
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
      </div>`;let h=L.querySelector(`.bm-help-slot`);h&&h.replaceChildren(g(`tide_arena`)),z!==`battle`&&ze(),Ke(),z===`result`&&W?.winner===`player`&&ke()},Ke=()=>{L.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),L.querySelectorAll(`[data-bm-act]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.bmAct;if(n===`preview-card`){let e=t.dataset.speciesId;if(e){let t=S(e);Y(`click`),i({speciesId:e,artworkSpeciesId:t?.visualSpeciesId,keywords:h(e)})}}else if(n===`inspect-rival-boat`){let{selected:e}=Z(),t=U??e;if(t){let e=m({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Y(`click`),a({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(n===`inspect-player-boat`){let t=e(F.getProgress?.()?.boat);Y(`click`),a({side:`player`,boatName:t.boatName,captainName:`Captain`,hp:t.hp,maxHp:t.hp,summary:t.summary,extraNote:t.tacticalTip})}else if(n===`select-deck-slot`){let e=Number(t.dataset.slotIdx);if(e===0||e===1||e===2){let n=F.getProgress?.();if(n)re(n,e),F.onSaveProgress?.();else{let n=t.dataset.profileId??`deck_${e+1}`;F.setActiveDeckProfile?.(n)}Y(`tab`),Q()}}else if(n===`bounce-chest`){t.classList.remove(`is-tapped`),t.offsetWidth,t.classList.add(`is-tapped`);try{F.audio?.playChestEvent?.(`open`)}catch{}}else if(n===`close-modal`)$.close();else if(n===`switch-tab`){let e=t.dataset.tab;if(!Object.hasOwn(me,e))return;e!==B&&(Y(`tab`),B=e,V=null,Q())}else if(n===`select-encounter`){let e=t.dataset.encId;e&&e!==V&&(Y(`click`),V=e,Q())}else if(n===`auto-counter`){let{selected:e}=Z();if(!e)return;let t=Se(Me(),e.teamIds);t.length>0&&(F.setActiveDeckIds(t),F.onSaveProgress?.(),Y(`click`),je(`16-CARD DECK AUTO-BUILT`),Q())}else if(n===`edit-deck`){if(Y(`tab`),F.onOpenCardBookTeam){F.onOpenCardBookTeam();return}}else if(n===`quick-fight`){let e=t.dataset.encId,n=Z().activeList.find(t=>t.id===e);n&&X(n.regionId)&&(Y(`click`),U=n,W=null,Ge())}else if(n===`launch-battle`||n===`retry-battle`)Y(`click`),W=null,Ge();else if(n===`next-boss`&&U?.kind===`ocean_boss`){let e=U.bossTier??1;if(e>=3||!J?.tierAdvanced)return;U=O(U.regionId,e+1),z=`briefing`,W=null,Q()}else n===`back-to-hub`&&(Y(`tab`),H=!1,U=null,z=`hub`,W=null,Q())})})},qe=e=>{e.target===L&&z!==`battle`&&$.close()};L.addEventListener(`click`,qe);let Je=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!L.inert&&R&&z!==`battle`&&$.close()};window.addEventListener(`keydown`,Je);let $={open(e){e===`deck`&&F.onOpenCardBookTeam?F.onOpenCardBookTeam():(R=!0,H=!1,z=`hub`,B=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,V=null,U=null,W=null,L.hidden=!1,Y(`open`),Q())},openDirectEncounter(e){R=!0,H=!0,U=e,W=null,z=`briefing`,L.hidden=!1,Y(`open`),Q()},close(){R&&(R=!1,De(),Ee(),Ae(),L.hidden=!0,L.innerHTML=``,Y(`close`),F.onClose?.())},setPaused(e){L.inert=e,Ce?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return R},refresh(){R&&z!==`battle`&&Q()},destroy(){De(),Ee(),Ae(),q!==null&&(window.clearTimeout(q),q=null),L.removeEventListener(`click`,qe),window.removeEventListener(`keydown`,Je),L.remove()}};return $}export{Se as buildAutoCounterDeckIds,L as createBattleModal};