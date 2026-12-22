import{S as e,_ as t,a as n,b as r,c as i,i as a,l as o,m as s,n as c,o as l,r as u,s as d,t as f,u as p,v as m,x as h,y as g}from"./battle-ui-DSEhEi3o.js";import{$s as _,Co as v,Do as ee,Fo as y,Ha as te,Io as ne,No as b,Ol as x,Oo as re,Tl as S,Ua as C,ac as w,d as T,ec as ie,ic as E,nc as D,so as O,uo as k,vo as ae,wo as A,zo as oe}from"./island-B8-d63hv.js";import{i as j}from"./tutorial-BwZBEbJ1.js";import{At as se,Dt as ce,E as le,Et as M,Ot as N,Tt as ue,b as de,d as fe,f as pe,g as me,h as he,jt as ge,kt as _e,x as ve}from"./index-6roepRZT.js";import{o as ye,s as be}from"./catalog-DvvKKplT.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var xe=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,Se=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,Ce=new URL(new URL(`ring_gold_sapphire-CI7A5Er5.webp`,import.meta.url).href,``+import.meta.url).href,we=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,Te=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,Ee=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,De=new URL(new URL(`chest_coral_reef-Bou8-jQK.webp`,import.meta.url).href,``+import.meta.url).href,Oe=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,ke=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,Ae=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,je=new URL(new URL(`icon_gate_key_pop-BWjoN7IA.webp`,import.meta.url).href,``+import.meta.url).href,Me=`Tap a fish to summon, drag ready fish onto foes or their boat!`,Ne={amber:`AMBER WARDEN`,reef:`REEF WARDEN`,ocean:`OCEAN WARDEN`,fog:`FOG WARDEN`,strange:`LUMEN WARDEN`,rift:`RIFT WARDEN`},Pe={amber:`armored_wall`,reef:`venom_plague`,ocean:`armored_wall`,fog:`pearl_storm`,strange:`armored_wall`,rift:`venom_plague`},P={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function Fe(e){return P[e??`shallow`]??P.shallow}var Ie={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},Le=new Intl.NumberFormat(`en-US`),Re=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var ze=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function Be(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to swap them into your deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function Ve(e){return Le.format(Math.max(0,Math.round(e)))}function He(e){return e===`shallows`?`shallow`:e}function Ue(e){switch(He(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function We(e){let t=Math.min(e.discoveredCount,e.requiredSpeciesCount),n=e.minRarity.toUpperCase();if(e.canClaim)return`${e.discoveredCount}/${e.requiredSpeciesCount} SPECIES AND 1 ${n}+ CAUGHT`;let r=e.hasQualifyingRarity?`1 ${n}+ CAUGHT`:`NEED 1 ${n}+ CATCH`;return`${t}/${e.requiredSpeciesCount} SPECIES AND ${r}`}function Ge(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return v(r).map(e=>n.get(e)??e)}function F(P){let Le=P.container??document.body,F=document.createElement(`div`);F.className=`bm-backdrop`,F.hidden=!0,F.setAttribute(`role`,`dialog`),F.setAttribute(`aria-modal`,`true`),F.setAttribute(`aria-label`,`Tide Arena`),Le.appendChild(F);let I=!1,L=`hub`,R=`champions`,z=null,B=!1,V=null,H=null,U=!1,Ke=!1,W=!1,G=null,K=null,qe=null,Je=[],q=[],J=null,Y=null,X,Ye=[],Xe=()=>{for(;Ye.length>0;)Ye.pop()?.destroy()},Ze=()=>{for(let e of Je)e();Je=[];for(let e of q)window.clearTimeout(e);q=[]},Qe=()=>{Ze();let e=x(),t=e=>`+${Ve(e)}`,n=P.audio,r=e=>{try{e()}catch{}},i=Array.from(F.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{q.push(window.setTimeout(()=>{F.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!F.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||q.push(window.setTimeout(()=>{F.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=F.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:q.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=F.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&Je.push(T(s,0,n,e?0:620,{format:t,container:r}))};e?i():q.push(window.setTimeout(i,760))}let c=F.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&Je.push(T(c,0,n,e?0:480,{format:t,container:r}))};e?i():q.push(window.setTimeout(i,900))}},Z=e=>{try{let t=P.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=P.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},$e=()=>{qe&&=(qe.destroy(),null)},et=e=>{J=e;let t=F.querySelector(`.bm-toast`);t&&(t.textContent=e,t.hidden=!1),Y!==null&&window.clearTimeout(Y),Y=window.setTimeout(()=>{J=null,Y=null;let e=F.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2400)},tt=()=>{let e=P.getBinder(),t=[];for(let n of e)try{t.push(O(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of N){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(O(e))}return n},nt=()=>{let e=tt(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=P.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):b(s)&&i.push(ae(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let e=v(ut());for(let t of e){if(i.length>=16)break;let e=n.get(t);e?i.push({...e,uid:`${e.uid}#${i.length}`}):i.push(ae(t,`auto_${t}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=b(e.speciesId),r=b(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??k(t))-(e.power??k(e)):a}).slice(0,3),rawConfiguredCount:a}},rt=e=>{let t=He(e);if(t===`shallow`)return!0;let n=P.getProgress?.();return n?D(n,t).unlocked:P.getUnlockedRegions().map(He).includes(t)},it=(e,t)=>{let n=E(e.id);if(!n||t.has(e.id))return null;let r=P.getProgress?.();return r&&me(r,n.region)?null:n},at=()=>{let e=P.getArenaProgress().bossTierCleared??{},t=Re.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return ge(t,r)}),n=P.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):M,bosses:t}},ot=(e,t,n)=>e.kind===`trial`?P.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),st=(e,t,n)=>!(!rt(e.regionId)||n===`champions`&&it(e,t)),ct=(e,t,n,r)=>{if(e.length===0)return null;let i=e.filter(e=>st(e,t,r)),a=i.find(e=>!ot(e,t,n));if(a)return a;if(i.length>0)return i[i.length-1];let o=e.filter(e=>rt(e.regionId));return o.length>0?o[o.length-1]:e[0]},lt=()=>{let e=P.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=at(),a={champions:r,bosses:i,duelists:ce,trial:[se(Math.floor(Date.now()/864e5))]}[R],o=a.find(e=>e.id===z)??null;return o||(o=ct(a,t,n,R),z=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},ut=()=>{let e=new Set,t=t=>{t&&b(t)&&e.add(t)};for(let e of P.getBinder())t(e.speciesId);let n=P.getProgress?.();if(n?.bestiary)for(let[e,r]of Object.entries(n.bestiary)){if(!r||r.count<=0)continue;let n=Number(e);Number.isInteger(n)&&be[n]?t(be[n].id):t(e)}for(let e of n?.basket??[]){let n=be[e.kind];n&&t(n.id)}let r=[...n?.boat?[n.boat]:[],...Array.isArray(n?.harbor?.reserve)?n.harbor.reserve:[]];for(let e of r)for(let n of e.cargo??[]){let e=be[n.kind];e&&t(e.id)}return Array.from(e)},dt=e=>{let t=new Map;for(let e of P.getBinder())e.speciesId&&!t.has(e.speciesId)&&t.set(e.speciesId,e.uid);return e.map(e=>t.get(e)??e)},ft=e=>{let t=ut(),n=A(t,e),r=dt(n);if(P.setActiveDeckIds(r),P.getActiveDeckIds().length<16){let t=P.getBinder().map(e=>e.speciesId).filter(Boolean),n=A(t,e),r=dt(n);P.setActiveDeckIds(r)}return P.onSaveProgress?.(),n},pt=()=>{let e=P.getActiveDeckIds(),t=new Map;for(let e of P.getBinder())t.set(e.uid,e.speciesId);let n=[];for(let r of e){let e=t.get(r);if(e&&b(e)){n.push(e);continue}let i=r.replace(/^(master_|card_)/,``);b(i)&&n.push(i)}if(e.length===16&&n.length===16&&y(n,{allowStarterLoaners:!0}).valid)return!1;let r=v(ut());if(P.setActiveDeckIds(dt(r)),P.getActiveDeckIds().length<16){let e=P.getBinder().map(e=>e.speciesId).filter(Boolean),t=v(e);P.setActiveDeckIds(dt(t))}return P.onSaveProgress?.(),!0},mt=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=b(e[0]),r=b(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=b(e),r=n?.name??ye[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${S(e)}"
            aria-label="${S(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${S(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},ht=()=>{F.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=b(t),r=te({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??ye[t]?.name??t,rarity:n?.rarity??ye[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=C(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});r.coinValue<=0&&(o.coinWrap.hidden=!0,o.coinWrap.style.display=`none`),Ye.push(o),e.replaceChildren(o.root)})},gt=()=>{let e=P.getProgress?.();if(e){let t=pe(e),n=fe(e);return t.map((e,t)=>{let r=t===n;return`
            <button
              type="button"
              class="bm-deck-slot-tab${r?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${t}"
              aria-pressed="${r?`true`:`false`}"
            >DECK ${t+1}</button>`}).join(``)}let t=P.getDeckProfiles?.()??[],n=P.getActiveDeckProfileId?.()??t[0]?.id??`deck_1`,r=[0,1,2].map(e=>t[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),i=Math.max(0,r.findIndex(e=>e.id===n));return r.map((e,t)=>{let n=t===i;return`
          <button
            type="button"
            class="bm-deck-slot-tab${n?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${t}"
            data-profile-id="${S(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)},_t=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r,secondaryCtaHtml:i,extraActionsHtml:a,hideHarkenTip:o}=e,s=ut(),c=ee(t),l=re(t,s),u=Be(c,l),d=gt(),f=i??`<div class="bm-edit-deck-wrap">
        <button
          type="button"
          class="bm-cta-edit-btn"
          ${n?`id="bm-open-cards-btn"`:``}
          data-bm-act="edit-deck"
        >EDIT DECK</button>
        ${l.hasRecommendation?`<span class="bm-new-badge" aria-label="Deck upgrade available">NEW!</span>`:``}
      </div>`;return`
      <section class="bm-team-dock" ${n?`id="bm-team-dock"`:``} aria-label="Your Battle Deck">
        <div class="bm-deck-panel-head">
          <h3 class="bm-deck-panel-title">YOUR BATTLE DECK</h3>
          <div class="bm-deck-panel-meta">
            <span class="bm-strategy-badge" data-strategy-id="${S(c.id)}">${S(c.label)}</span>
            <span class="bm-deck-count-plaque" data-deck-size="${t.length}">${t.length}/16</span>
          </div>
        </div>

        <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${d}</div>

        ${o?``:`<div class="bm-harken-tip is-${u.kind}" data-tip-kind="${u.kind}">
                <div class="bm-harken-avatar" aria-hidden="true">
                  <img class="bm-harken-ring" src="${Ce}" alt="" draggable="false" />
                  <span class="bm-harken-mask">
                    <img class="bm-harken-img" src="${Se}" alt="" draggable="false" />
                  </span>
                </div>
                <p class="bm-harken-tip-text">${S(u.text)}</p>
              </div>`}

        <div class="bm-v11-panorama" ${n?`id="bm-player-deck-strip"`:``} aria-label="Swipeable gallery of your 16-card deck">
          ${mt(t)}
        </div>

        <div class="bm-dual-cta-row">
          ${f}
          ${r}
        </div>
        ${a??``}
      </section>`},vt=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:a}=lt();if(!t)return``;let{deckSpeciesIds:s}=nt(),c=t.deckIds&&t.deckIds.length>0?t.deckIds:v(t.teamIds),u=t.teamIds[0]??c[0]??`striped_bream`,f=rt(t.regionId),m=t.kind===`ocean_boss`&&!!t.bossSpeciesId,h=ot(t,n,a),g=t.enemyBoatHp??30,_=r({regionId:t.regionId,rivalName:t.name,isBoss:m,boatHp:g}),ee=o(t.regionId,t.tier),y=m&&t.bossSpeciesId?i(t.bossSpeciesId):p(t.regionId),te=m&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[ee],ne=e.indexOf(t),b=t=>{if(e.length<2)return``;let n=e[(ne+t+e.length)%e.length];return`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${S(n.id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`},x=h&&(P.getArenaProgress().dailyPaidWinsCount??0)>=3,re=h?t.rewards.rematchCoins:t.rewards.firstWinCoins,C=h?0:t.rewards.freeBoosterPacks??0,w=Ue(t.rewards.freeBoosterRegion??t.regionId),T=h?void 0:t.rewards.chestTier,ie=T?`${T.toUpperCase()} CHEST`:``,D=R===`champions`?E(t.id)??null:null,O=R===`champions`?it(t,n):null,k=O?`<button type="button" class="bm-cta-find-warden-btn" id="bm-hero-battle-btn" data-bm-act="find-warden" data-warden-region="${S(O.region)}">
          FIND AT ${S(O.islandName.toUpperCase())}
        </button>`:f?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${S(t.id)}">
            ${h?`REMATCH!`:`BATTLE!`}
          </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
            UNLOCK ${S(t.regionName.toUpperCase())}
          </button>`,ae=t.rewards.freeBoosterRegion??t.regionId,A=m?`OCEAN BOSS TIER ${t.bossTier??1}`:R===`duelists`?`SEA DUELIST`:t.kind===`trial`?`DAILY TIDE TRIAL`:D?Ne[D.region]:`${w} CHAMPION`,oe=t.kind===`trial`&&t.modifierId?_e.find(e=>e.id===t.modifierId):void 0,j=oe?.ruleDesc??(t.kind===`trial`?t.tip:void 0),se=t.kind===`trial`?oe?`DAILY RULE: ${oe.name.toUpperCase()}`:`DAILY TIDE TRIAL`:t.regionName.toUpperCase();return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${b(-1)}
        <span class="bm-region-plaque">${S(se)}</span>
        ${b(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${S(t.id)}">
        ${j?`<div class="bm-trial-rule-callout">${S(j)}</div>`:``}
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${S(t.name)}, ${_.hp} HP"
          >
            <div class="bm-hub-rival-medallion${m?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${y}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${te}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${xe}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${_.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${S(t.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${S(A)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${S(u)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${S(u)}"></div>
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
            ${T?`<div class="bm-loot-item is-chest" data-chest-tier="${S(T)}">
                    <img class="bm-loot-chest-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${S(ie)}</b>
                  </div>`:``}
            ${C>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Fe(ae)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${C}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Oe}" alt="" draggable="false" />
              <b class="bm-loot-qty">${x?`CAP 3/3`:Ve(re)}</b>
            </div>
            ${!h&&t.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${ke}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${t.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${_t({deckSpeciesIds:s,isHub:!0,primaryCtaHtml:k})}`},yt=()=>{let e=G;if(!e)return``;let{deckSpeciesIds:t}=nt(),n=e.kind===`ocean_boss`&&e.bossSpeciesId,a=V?w(V)??null:null,s=P.getProgress?.(),c=P.getArenaProgress(),u=c.defeatedEncounterIds?.includes(e.id),f=u&&(c.dailyPaidWinsCount??0)>=3,m=u?e.rewards.rematchCoins:e.rewards.firstWinCoins,h=u?0:e.rewards.freeBoosterPacks??0,g=e.rewards.freeBoosterRegion??e.regionId,v=u?void 0:e.rewards.chestTier,ee=v?`${v.toUpperCase()} CHEST`:``,y=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,te=e.enemyBoatHp??30,ne=r({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:te}),b=o(e.regionId,e.tier),x=n?i(n):p(e.regionId),re=n?d(n).url:l[b],C=a&&s?me(s,a.region):!!u,T=a&&s?he(s,a.region):0,E=!!(a&&!C&&T>=1),D=a?ie(a.region):null,O=a&&s?_(s,a.region):null,k=!!(a&&!C&&T>=2&&O),ae=!!(a?.hasResearchQuests&&H?.onOpenResearchQuests),A=a?`<button type="button" class="bm-cta-battle-btn" id="bm-warden-challenge-btn" data-bm-act="launch-battle">CHALLENGE!</button>`:`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${n?`CHALLENGE!`:`BATTLE!`}</button>`,oe=a?`<button type="button" class="bm-cta-smart-btn" id="bm-warden-smart-auto-btn" data-bm-act="warden-smart-auto">SMART AUTO DECK</button>`:void 0,j=ae?`<button type="button" class="bm-warden-research-btn" id="bm-warden-research-btn" data-bm-act="open-research-quests">RESEARCH QUESTS</button>`:``,se=a?a.islandName.toUpperCase():n?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`,ce=E&&D?`<div class="bm-warden-assist-card" data-warden-losses="${T}">
          <div class="bm-warden-harken-row">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${Ce}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${Se}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-warden-assist-copy">
              <span class="bm-warden-assist-label">HARKEN'S COUNTER DECK</span>
              <p class="bm-warden-assist-tip">${S(D.tip)}</p>
            </div>
          </div>
          <button type="button" class="bm-warden-harken-btn" id="bm-borrow-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>
          ${k&&O?`<div class="bm-warden-assist-divider" aria-hidden="true"></div>
                <div class="bm-warden-pass-block">
                  <span class="bm-warden-pass-title">ANGLER'S PASS</span>
                  <p class="bm-warden-pass-status">${S(We(O))}</p>
                  <button
                    type="button"
                    class="bm-warden-pass-btn ${O.canClaim?`is-ready`:`is-locked`}"
                    id="bm-prove-mastery-btn"
                    data-bm-act="claim-anglers-pass"
                    ${O.canClaim?``:`disabled`}
                  >PROVE ANGLER MASTERY</button>
                </div>`:``}
        </div>`:``;return`
      <section class="bm-hero-stage is-briefing is-option-c${a?` is-warden`:``}" data-warden-region="${a?S(a.region):``}">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${n?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${x}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${re}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${xe}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${ne.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${S(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${S(se)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${S(y)}">
              <div class="bm-signature-v11-mount" data-v11-species="${S(y)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${a&&U?`<p class="bm-warden-intro-tip">${S(Me)}</p>`:``}
        ${n&&e.bossTrait?`<div class="bm-trait">
          <strong>${S(e.bossTrait.name.toUpperCase())}</strong>
          <span>${S(e.bossTrait.desc)}</span>
          ${c.unlockedApexBosses?.includes(n)?``:`<span class="bm-trait-unseal">WIN TO UNSEAL APEX FOR FISHING!</span>`}
        </div>`:``}

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${u?`REMATCH REWARDS`:a?`GATE KEY & REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${a?`<div class="bm-loot-item is-crest${C?` is-earned`:``}">
                    <img class="bm-loot-crest-img" src="${je}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${S(C?`KEY EARNED`:a.crestName.toUpperCase())}</b>
                  </div>`:``}
            ${v?`<div class="bm-loot-item is-chest" data-chest-tier="${S(v)}">
                    <img class="bm-loot-chest-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${S(ee)}</b>
                  </div>`:``}
            ${h>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Fe(g)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${h}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Oe}" alt="" draggable="false" />
              <b class="bm-loot-qty">${f?`CAP 3/3`:Ve(m)}</b>
            </div>
            ${!u&&e.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${ke}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${e.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
        ${ce}
      </section>

      ${_t({deckSpeciesIds:t,isHub:!1,primaryCtaHtml:A,secondaryCtaHtml:oe,extraActionsHtml:j,hideHarkenTip:E})}`},bt=()=>{let e=K,t=G;if(!e||!t)return``;let r=e.winner===`player`,a=Math.max(0,e.playerBoatHp??0),s=Math.max(1,e.playerBoatMaxHp??30),m=Math.max(0,e.rivalBoatHp??0),h=Math.max(1,e.rivalBoatMaxHp??30),g=Math.round(a/s*100),v=Math.round(m/h*100),ee=r&&t.kind===`ocean_boss`&&t.bossTier&&t.bossTier<3&&X?.tierAdvanced,y=X?.overkillCoins??0,te=y>0,b=X?.boosterPacksGranted??0,x=t.kind===`ocean_boss`&&!!t.bossSpeciesId,re=o(t.regionId,t.tier),C=x&&t.bossSpeciesId?i(t.bossSpeciesId):p(t.regionId),T=x&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[re],E=r?c:f,D=(e,r)=>{let i=e===`player`,o=i?a:m,c=i?s:h,l=i?g:v,d=i?n:C,f=i?u:T,p=i?`YOU`:t.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${r?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&x?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${d}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${f}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${S(p)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-l)}% 0 0)"></span>
            <strong>${o}/${c} HP</strong>
          </div>
        </div>`},O=()=>{let e=P.getArenaProgress(),n=e.arenaStars??0,r=new Set(e.completedChallengeIdsByEncounter?.[t.id]??[]),i=new Set(X?.newChallenges??[]),a=X?.starsGained??0,o=Math.max(0,(X?.coinsGranted??0)-y),s=X?.apexBaitGranted??0,l=X?.newMilestones?.[X.newMilestones.length-1]??null,u=l?ue.find(e=>e.title===l)??null:null,d=new Set(e.claimedStarMilestones??[]),f=ue.find(e=>!d.has(e.starsRequired))??null,p=!!(u||l),m=(u??f??ue[ue.length-1])?.starsRequired??24,h=Math.max(0,n-a),g=Math.min(p?92:100,Math.round(h/Math.max(1,m)*100)),_=p?100:Math.min(100,Math.round(n/Math.max(1,m)*100)),v=Math.max(0,m-n),ne=(l??(f?f.title:`SOVEREIGN MASTER`)).toUpperCase(),x=p||!f?Te:Ee,re=p?`<span class="bm-vic-road-count">${m}/${m}</span><img class="bm-vic-mini-star" src="${we}" alt="" /><span>UNLOCKED!</span>`:f?`<span class="bm-vic-road-count">${n}/${m}</span><img class="bm-vic-mini-star" src="${we}" alt="" /><span>${v} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${n}/${m}</span><img class="bm-vic-mini-star" src="${we}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,C=t.challenges.slice(0,3),T=C.length===3?1:-1,ie=C.map((e,t)=>{let n=i.has(e.id),a=n||r.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===T?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,n?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${we}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${S(e.label.toUpperCase())}</span>
            </div>`}).join(``),E=[];if((o>0||b===0&&s===0&&!X?.rematchCapReached)&&E.push({key:`coins`,rarity:`gold`,imgUrl:Oe,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:X?.firstClear?`FIRST CLEAR COINS`:`COINS`}),b>0){let e=u?.freeBoosterRegion??t.regionId;E.push({key:`pack`,rarity:`cyan`,imgUrl:Fe(e),imgKind:`pack`,valueHtml:`<b>+${b} ${b===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&E.push({key:`bait`,rarity:`violet`,imgUrl:ke,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),te&&E.push({key:`overkill`,rarity:`gold`,imgUrl:Oe,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${y}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`});let D=E;if(E.length===3){let e=E.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...E],[n]=t.splice(e,1);t.splice(1,0,n),D=t}}let O=D.map((e,t)=>{let n=D.length===3&&t===1,r=D.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:D.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${S(e.subLabel)}</span>
            </div>`}).join(``),k=[];if(V){let e=w(V);e&&W&&k.push(`${e.crestName.toUpperCase()} EARNED!`)}return X?.unlockedBossSpeciesId&&k.push(`APEX UNSEALED FOR FISHING!`),X?.tierAdvanced&&X.bossTierNow&&k.push(`TIER ${X.bossTierNow} CLEARED!`),X?.rematchCapReached&&k.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${Ae}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${c}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${S(`${t.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${C.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${ie}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${we}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${D.length>0?`<div class="bm-vic-loot-fan count-${D.length}" aria-label="Victory Loot">${O}</div>`:``}

            <div class="bm-vic-chest-stage ${p?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${Ae}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${S(ne)}">
                <img class="bm-vic-chest-img" src="${x}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${S(ne)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${_}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${_}" style="clip-path:inset(0 ${Math.max(0,100-g)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${re}</strong>
              </div>
            </div>

            ${k.length>0?`<div class="bm-vic-callout-row">${k.map(e=>`<span class="bm-vic-callout">${S(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${ee?`next-boss`:B?`close-modal`:`back-to-hub`}">${ee?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(r)return O();let k=D(`rival`,!0),ae=D(`player`,!1),A=P.getProgress?.(),j=V?w(V)??null:null,se=j&&A?me(A,j.region):!1,ce=j&&A?he(A,j.region):0,le=!!(j&&!se&&ce>=1),M=j?ie(j.region):null,N=j&&A?_(A,j.region):null,de=!!(j&&!se&&ce>=2&&N),fe=le?`HARKEN'S COUNTER DECK`:`CAPTAIN'S TIP`,pe=le&&M?M.tip:t.tip||`Use Guard to keep attackers away from your boat.`;return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${E}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${S(t.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${k}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${oe.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${ae}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${ze}" alt="" />
            <b>${e.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${oe.atk}" alt="" />
            <b>${e.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${ne.bolt}" alt="" />
            <b>${e.edgeHits}</b>
            <span>EFFECTS</span>
          </div>
        </div>

        <div class="bm-defeat-feedback">
          <div class="bm-close-fight-bar">
            <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-v)}% 0 0)"></span>
            <strong>${m>0&&m<=h*.25?`SO CLOSE! `:m<=h*.6?`CLOSE FIGHT! `:``}${t.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${m}/${h} HP</strong>
          </div>
          <div class="bm-captain-tip-card">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${Ce}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${Se}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-captain-tip-copy">
              <span class="bm-captain-tip-label">${S(fe)}</span>
              <p>${S(pe)}</p>
            </div>
          </div>
          ${de&&N?`<div class="bm-defeat-pass-note">
                  <span class="bm-defeat-pass-title">ANGLER'S PASS</span>
                  <span class="bm-defeat-pass-status">${S(We(N))}</span>
                </div>`:``}
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">${j?`RETRY`:`REMATCH!`}</button>
          ${le?`<button type="button" class="bm-warden-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>`:``}
          ${de&&N?`<button type="button" class="bm-warden-pass-btn ${N.canClaim?`is-ready`:`is-locked`}" data-bm-act="claim-anglers-pass"${N.canClaim?``:` disabled`}>PROVE ANGLER MASTERY</button>`:``}
          <div class="bm-result-secondary-row">
            ${j?`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="back-to-briefing">BRIEFING</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="close-modal">BACK TO ISLAND</button>`:`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${B?`close-modal`:`back-to-hub`}">${B?`SEA`:`ARENA`}</button>`}
          </div>
        </div>
      </section>`},xt=e=>{let t=G;if(!t)return;U&&(U=!1,Ke=!0),J=null,Y!==null&&(window.clearTimeout(Y),Y=null),Xe(),$e(),L=`battle`,Q();let n=F.querySelector(`.bm-battle-mount`);if(!n)return;let i=e&&e.length===16?e.map((e,t)=>ae(e,`harken_loan_${t}_${e}`,{fixedRoll:.6,level:1})):nt().deckCards,o=g(P.getProgress?.()?.boat),s=r({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});qe=new a(n,{devMode:!1,embedded:!0,encounter:t,playerTeam:i,playerBoatName:o.boatName,rivalBoatName:s.boatName,audio:P.audio,onComplete:e=>{let n=P.getProgress?.(),r=V,i=r&&n?me(n,r):!1;K=e,X=P.onEncounterComplete?.(e,t),r&&(e.winner===`player`?(n&&(ve(n,r),P.onSaveProgress?.()),W=!i,i||H?.onCrestEarned?.(r,!1)):(W=!1,n&&(de(n,r),P.onSaveProgress?.())))},onClose:()=>{if($e(),K)L=`result`;else if(V)L=`briefing`;else if(B){$.close();return}else L=`hub`;Q()}})},Q=()=>{if(Ze(),Xe(),!I)return;let{champions:t,bosses:n,selected:r,defeated:i,bossTiers:a}=lt(),o=t.filter(e=>i.has(e.id)).length,s=n.filter(e=>(a[e.regionId]??0)>=1).length,c=V?w(V)??null:null,l=L===`battle`?G?.name??`TIDE ARENA`:L===`briefing`?c?Ne[c.region]:G?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:L===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,u=L===`hub`?R===`trial`||R===`duelists`?Ie[R].toUpperCase():R===`bosses`?`OCEAN BOSSES ${s} / ${n.length}`:`REGIONAL CHAMPIONS ${o} / ${t.length}`:c?c.islandName.toUpperCase():G?.regionName.toUpperCase()??`HARBOR DOCK`,d=L===`hub`&&!B,f=``;f=L===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:L===`briefing`?yt():L===`result`?bt():vt();let p=L===`hub`?r:G,m=L===`result`?K?.winner===`rival`:p?.kind===`ocean_boss`;p&&F.style.setProperty(`--bm-region-bg`,`url('${e(p.regionId,m)}')`);let h=L===`result`&&K?.winner===`player`;F.innerHTML=`
      <div class="bm-shell ${L===`battle`?`is-battle-mode`:``} ${L===`result`?`is-result-mode`:``} ${h?`is-victory-result`:``} ${L===`result`&&!h?`is-defeat-result`:``}">
        ${L!==`battle`&&L!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${S(l)}</h2>
                  <span class="bm-header-sub">${S(u)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`:``}
        ${d?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${Object.entries(Ie).map(([e,t])=>`
                  <button type="button" class="bm-tab ${R===e?`is-active`:``}"
                    data-bm-act="switch-tab" data-tab="${e}" aria-pressed="${R===e}">${t}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${L===`battle`?`is-battle-stage`:``}">
          ${f}
        </div>
        <div class="bm-toast" role="status" ${J?``:`hidden`}>${J?S(J):``}</div>
      </div>`;let g=F.querySelector(`.bm-help-slot`);g&&g.replaceChildren(j(`tide_arena`)),L!==`battle`&&ht(),St(),L===`result`&&K?.winner===`player`&&Qe()},St=()=>{F.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),F.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.bmAct;if(n===`preview-card`){let t=e.dataset.speciesId;if(t){let e=b(t);Z(`click`),m({speciesId:t,artworkSpeciesId:e?.visualSpeciesId,keywords:h(t)})}}else if(n===`inspect-rival-boat`){let{selected:e}=lt(),n=G??e;if(n){let e=r({regionId:n.regionId,rivalName:n.name,isBoss:n.kind===`ocean_boss`,boatHp:n.enemyBoatHp??30});Z(`click`),t({side:`enemy`,boatName:e.boatName,captainName:n.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(n===`inspect-player-boat`){let e=g(P.getProgress?.()?.boat);Z(`click`),t({side:`player`,boatName:e.boatName,captainName:`Captain`,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}else if(n===`select-deck-slot`){let t=Number(e.dataset.slotIdx);if(t===0||t===1||t===2){let n=P.getProgress?.();if(n)le(n,t),P.onSaveProgress?.();else{let n=e.dataset.profileId??`deck_${t+1}`;P.setActiveDeckProfile?.(n)}Z(`tab`),Q()}}else if(n===`bounce-chest`){e.classList.remove(`is-tapped`),e.offsetWidth,e.classList.add(`is-tapped`);try{P.audio?.playChestEvent?.(`open`)}catch{}}else if(n===`close-modal`)$.close();else if(n===`switch-tab`){let t=e.dataset.tab;if(!Object.hasOwn(Ie,t))return;t!==R&&(Z(`tab`),R=t,z=null,Q())}else if(n===`select-encounter`){let t=e.dataset.encId;t&&t!==z&&(Z(`click`),z=t,Q())}else if(n===`auto-counter`){let{selected:e}=lt();if(!e)return;let t=Ge(tt(),e.teamIds);t.length>0&&(P.setActiveDeckIds(t),P.onSaveProgress?.(),Z(`click`),et(`16-CARD DECK AUTO-BUILT`),Q())}else if(n===`edit-deck`){if(Z(`tab`),P.onOpenCardBookTeam){P.onOpenCardBookTeam();return}}else if(n===`find-warden`){let t=e.dataset.wardenRegion;if(!t)return;if(Z(`click`),P.onFindWardenOnMap){P.onFindWardenOnMap(t);return}let n=w(t),r=M.find(e=>e.regionId===t);n&&et(`Sail to ${n.islandName} in ${r?.regionName??t}`)}else if(n===`warden-smart-auto`){let e=V?Pe[V]:`balanced`;ft(e),Z(`click`),et(`DECK OPTIMIZED!`),Q()}else if(n===`borrow-harken-deck`){if(!V)return;let e=ie(V);Z(`click`),K=null,xt(e.deckIds)}else if(n===`claim-anglers-pass`){if(!V)return;let e=P.getProgress?.();if(!e||!_(e,V).canClaim)return;ve(e,V,{viaAnglersPass:!0}),P.onSaveProgress?.(),H?.onCrestEarned?.(V,!0);try{let e=P.audio;e?.playUpgradeChime?e.playUpgradeChime():Z(`click`)}catch{}let t=w(V);et(`${t?t.crestName.toUpperCase():`GATE KEY`} EARNED!`),L=`briefing`,K=null,Q()}else if(n===`open-research-quests`){let e=H?.onOpenResearchQuests;if(!e)return;Z(`click`),$.close(),e()}else if(n===`back-to-briefing`)Z(`tab`),L=`briefing`,K=null,Q();else if(n===`quick-fight`){let t=e.dataset.encId,{activeList:n,defeated:r}=lt(),i=n.find(e=>e.id===t);if(i&&rt(i.regionId)){if(R===`champions`&&it(i,r))return;Z(`click`),G=i,K=null,xt()}}else if(n===`launch-battle`||n===`retry-battle`)Z(`click`),K=null,xt();else if(n===`next-boss`&&G?.kind===`ocean_boss`){let e=G.bossTier??1;if(e>=3||!X?.tierAdvanced)return;G=ge(G.regionId,e+1),L=`briefing`,K=null,Q()}else n===`back-to-hub`&&(Z(`tab`),B=!1,G=null,L=`hub`,K=null,Q())})})},Ct=e=>{e.target===F&&L!==`battle`&&$.close()};F.addEventListener(`click`,Ct);let wt=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!F.inert&&I&&L!==`battle`&&$.close()};window.addEventListener(`keydown`,wt);let $={open(e){e===`deck`&&P.onOpenCardBookTeam?P.onOpenCardBookTeam():(I=!0,B=!1,V=null,H=null,U=!1,W=!1,L=`hub`,R=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,z=null,G=null,K=null,F.hidden=!1,Z(`open`),Q())},openDirectEncounter(e){let t=E(e.id)??null;I=!0,B=!0,V=t?.region??null,H=null,W=!1,U=t?pt()&&!Ke:!1,G=e,K=null,L=`briefing`,F.hidden=!1,Z(`open`),Q()},openWardenChallenge(e,t){let n=w(e),r=(n?M.find(e=>e.id===n.encounterId):void 0)??M.find(t=>t.regionId===e);if(!r)return;let i=pt();I=!0,B=!0,V=e,H=t??null,U=i&&!Ke,W=!1,G=r,K=null,X=void 0,L=`briefing`,F.hidden=!1,Z(`open`),Q()},close(){I&&(I=!1,V=null,H=null,U=!1,W=!1,Y!==null&&(window.clearTimeout(Y),Y=null),J=null,s(),Ze(),Xe(),$e(),F.hidden=!0,F.innerHTML=``,Z(`close`),P.onClose?.())},setPaused(e){F.inert=e,qe?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return I},refresh(){I&&L!==`battle`&&Q()},destroy(){Ze(),Xe(),$e(),s(),Y!==null&&(window.clearTimeout(Y),Y=null),J=null,F.removeEventListener(`click`,Ct),window.removeEventListener(`keydown`,wt),F.remove()}};return $}export{Ge as buildAutoCounterDeckIds,F as createBattleModal};