import{_ as e,a as t,b as n,c as r,f as i,g as a,h as o,i as s,l as c,n as l,o as u,r as d,s as f,t as p,u as m,v as h,y as g}from"./battle-ui-CcsY6EqA.js";import{Bo as _,Ka as ee,Mo as v,No as te,Oo as y,Pl as b,Ro as x,So as S,Vo as C,Wo as w,ac as ne,cc as T,d as E,dc as D,do as O,jl as k,ko as A,mo as j,oc as re,qa as M,uc as N}from"./island-BUiysiik.js";import{i as P}from"./tutorial-CvrtxC49.js";import{At as ie,C as ae,Ft as oe,It as se,Mt as ce,Nt as F,Pt as le,_ as ue,jt as de,k as fe,m as pe,p as me,v as he,w as ge}from"./index-ClSPy3M9.js";import{o as _e,s as ve}from"./catalog-DvvKKplT.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var ye=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,be=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,xe=new URL(new URL(`ring_gold_sapphire-CI7A5Er5.webp`,import.meta.url).href,``+import.meta.url).href,Se=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,Ce=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,we=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,Te=new URL(new URL(`chest_coral_reef-Bou8-jQK.webp`,import.meta.url).href,``+import.meta.url).href,Ee=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,De=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,Oe=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,ke=new URL(new URL(`icon_gate_key_pop-BWjoN7IA.webp`,import.meta.url).href,``+import.meta.url).href,Ae=`Tap a fish to summon, drag ready fish onto foes or their boat!`,je={amber:`AMBER WARDEN`,reef:`REEF WARDEN`,ocean:`OCEAN WARDEN`,fog:`FOG WARDEN`,strange:`LUMEN WARDEN`,rift:`RIFT WARDEN`},Me={amber:`armored_wall`,reef:`venom_plague`,ocean:`armored_wall`,fog:`pearl_storm`,strange:`armored_wall`,rift:`venom_plague`},I={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function Ne(e){return I[e??`shallow`]??I.shallow}var Pe={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},Fe=new Intl.NumberFormat(`en-US`),Ie=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var Le=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function Re(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to swap them into your deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function ze(e){return Fe.format(Math.max(0,Math.round(e)))}function Be(e){return e===`shallows`?`shallow`:e}function Ve(e){switch(Be(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function He(e){let t=Math.min(e.discoveredCount,e.requiredSpeciesCount),n=e.minRarity.toUpperCase();if(e.canClaim)return`${e.discoveredCount}/${e.requiredSpeciesCount} SPECIES AND 1 ${n}+ CAUGHT`;let r=e.hasQualifyingRarity?`1 ${n}+ CAUGHT`:`NEED 1 ${n}+ CATCH`;return`${t}/${e.requiredSpeciesCount} SPECIES AND ${r}`}function Ue(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return y(r).map(e=>n.get(e)??e)}function L(I){let Fe=I.container??document.body,L=document.createElement(`div`);L.className=`bm-backdrop`,L.hidden=!0,L.setAttribute(`role`,`dialog`),L.setAttribute(`aria-modal`,`true`),L.setAttribute(`aria-label`,`Tide Arena`),Fe.appendChild(L);let R=!1,z=`hub`,B=`champions`,We=null,V=!1,H=null,U=null,W=!1,Ge=!1,G=!1,K=null,q=null,Ke=null,qe=[],J=[],Y=null,X=null,Z,Je=[],Ye=()=>{for(;Je.length>0;)Je.pop()?.destroy()},Xe=()=>{for(let e of qe)e();qe=[];for(let e of J)window.clearTimeout(e);J=[]},Ze=()=>{Xe();let e=b(),t=e=>`+${ze(e)}`,n=I.audio,r=e=>{try{e()}catch{}},i=Array.from(L.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{J.push(window.setTimeout(()=>{L.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!L.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||J.push(window.setTimeout(()=>{L.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=L.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:J.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=L.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&qe.push(E(s,0,n,e?0:620,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,760))}let c=L.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&qe.push(E(c,0,n,e?0:480,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,900))}},Q=e=>{try{let t=I.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=I.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Qe=()=>{Ke&&=(Ke.destroy(),null)},$e=e=>{Y=e;let t=L.querySelector(`.bm-toast`);t&&(t.textContent=e,t.hidden=!1),X!==null&&window.clearTimeout(X),X=window.setTimeout(()=>{Y=null,X=null;let e=L.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2400)},et=()=>{let e=I.getBinder(),t=[];for(let n of e)try{t.push(O(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of F){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(O(e))}return n},tt=()=>{let e=et(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=I.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):x(s)&&i.push(S(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let e=y(lt());for(let t of e){if(i.length>=16)break;let e=n.get(t);e?i.push({...e,uid:`${e.uid}#${i.length}`}):i.push(S(t,`auto_${t}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=x(e.speciesId),r=x(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??j(t))-(e.power??j(e)):a}).slice(0,3),rawConfiguredCount:a}},nt=e=>{let t=Be(e);if(t===`shallow`)return!0;let n=I.getProgress?.();return n?T(n,t).unlocked:I.getUnlockedRegions().map(Be).includes(t)},rt=(e,t)=>{let n=N(e.id);if(!n||t.has(e.id))return null;let r=I.getProgress?.();return r&&he(r,n.region)?null:n},it=()=>{let e=I.getArenaProgress().bossTierCleared??{},t=Ie.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return se(t,r)}),n=I.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):de,bosses:t}},at=(e,t,n)=>e.kind===`trial`?I.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),ot=(e,t,n)=>!(!nt(e.regionId)||n===`champions`&&rt(e,t)),st=(e,t,n,r)=>{if(e.length===0)return null;let i=e.filter(e=>ot(e,t,r)),a=i.find(e=>!at(e,t,n));if(a)return a;if(i.length>0)return i[i.length-1];let o=e.filter(e=>nt(e.regionId));return o.length>0?o[o.length-1]:e[0]},ct=()=>{let e=I.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=it(),a={champions:r,bosses:i,duelists:ce,trial:[oe(Math.floor(Date.now()/864e5))]}[B],o=a.find(e=>e.id===We)??null;return o||(o=st(a,t,n,B),We=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},lt=()=>{let e=new Set,t=t=>{t&&x(t)&&e.add(t)};for(let e of I.getBinder())t(e.speciesId);let n=I.getProgress?.();if(n?.bestiary)for(let[e,r]of Object.entries(n.bestiary)){if(!r||r.count<=0)continue;let n=Number(e);Number.isInteger(n)&&ve[n]?t(ve[n].id):t(e)}for(let e of n?.basket??[]){let n=ve[e.kind];n&&t(n.id)}let r=[...n?.boat?[n.boat]:[],...Array.isArray(n?.harbor?.reserve)?n.harbor.reserve:[]];for(let e of r)for(let n of e.cargo??[]){let e=ve[n.kind];e&&t(e.id)}return Array.from(e)},ut=e=>{let t=new Map;for(let e of I.getBinder())e.speciesId&&!t.has(e.speciesId)&&t.set(e.speciesId,e.uid);return e.map(e=>t.get(e)??e)},dt=e=>{let t=lt(),n=A(t,e),r=ut(n);if(I.setActiveDeckIds(r),I.getActiveDeckIds().length<16){let t=I.getBinder().map(e=>e.speciesId).filter(Boolean),n=A(t,e),r=ut(n);I.setActiveDeckIds(r)}return I.onSaveProgress?.(),n},ft=()=>{let e=I.getActiveDeckIds(),t=new Map;for(let e of I.getBinder())t.set(e.uid,e.speciesId);let n=[];for(let r of e){let e=t.get(r);if(e&&x(e)){n.push(e);continue}let i=r.replace(/^(master_|card_)/,``);x(i)&&n.push(i)}if(e.length===16&&n.length===16&&_(n,{allowStarterLoaners:!0}).valid)return!1;let r=y(lt());if(I.setActiveDeckIds(ut(r)),I.getActiveDeckIds().length<16){let e=I.getBinder().map(e=>e.speciesId).filter(Boolean),t=y(e);I.setActiveDeckIds(ut(t))}return I.onSaveProgress?.(),!0},pt=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=x(e[0]),r=x(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=x(e),r=n?.name??_e[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${k(e)}"
            aria-label="${k(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${k(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},mt=()=>{L.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=x(t),r=ee({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??_e[t]?.name??t,rarity:n?.rarity??_e[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=M(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});r.coinValue<=0&&(o.coinWrap.hidden=!0,o.coinWrap.style.display=`none`),Je.push(o),e.replaceChildren(o.root)})},ht=()=>{let e=I.getProgress?.();if(e){let t=pe(e),n=me(e);return t.map((e,t)=>{let r=t===n;return`
            <button
              type="button"
              class="bm-deck-slot-tab${r?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${t}"
              aria-pressed="${r?`true`:`false`}"
            >DECK ${t+1}</button>`}).join(``)}let t=I.getDeckProfiles?.()??[],n=I.getActiveDeckProfileId?.()??t[0]?.id??`deck_1`,r=[0,1,2].map(e=>t[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),i=Math.max(0,r.findIndex(e=>e.id===n));return r.map((e,t)=>{let n=t===i;return`
          <button
            type="button"
            class="bm-deck-slot-tab${n?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${t}"
            data-profile-id="${k(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)},gt=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r,secondaryCtaHtml:i,extraActionsHtml:a,hideHarkenTip:o}=e,s=lt(),c=v(t),l=te(t,s),u=Re(c,l),d=ht(),f=i??`<div class="bm-edit-deck-wrap">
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
            <span class="bm-strategy-badge" data-strategy-id="${k(c.id)}">${k(c.label)}</span>
            <span class="bm-deck-count-plaque" data-deck-size="${t.length}">${t.length}/16</span>
          </div>
        </div>

        <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${d}</div>

        ${o?``:`<div class="bm-harken-tip is-${u.kind}" data-tip-kind="${u.kind}">
                <div class="bm-harken-avatar" aria-hidden="true">
                  <img class="bm-harken-ring" src="${xe}" alt="" draggable="false" />
                  <span class="bm-harken-mask">
                    <img class="bm-harken-img" src="${be}" alt="" draggable="false" />
                  </span>
                </div>
                <p class="bm-harken-tip-text">${k(u.text)}</p>
              </div>`}

        <div class="bm-v11-panorama" ${n?`id="bm-player-deck-strip"`:``} aria-label="Swipeable gallery of your 16-card deck">
          ${pt(t)}
        </div>

        <div class="bm-dual-cta-row">
          ${f}
          ${r}
        </div>
        ${a??``}
      </section>`},_t=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:i}=ct();if(!t)return``;let{deckSpeciesIds:a}=tt(),o=t.deckIds&&t.deckIds.length>0?t.deckIds:y(t.teamIds),s=t.teamIds[0]??o[0]??`striped_bream`,l=nt(t.regionId),d=t.kind===`ocean_boss`&&!!t.bossSpeciesId,p=at(t,n,i),g=t.enemyBoatHp??30,_=h({regionId:t.regionId,rivalName:t.name,isBoss:d,boatHp:g}),ee=c(t.regionId,t.tier),v=d&&t.bossSpeciesId?r(t.bossSpeciesId):m(t.regionId),te=d&&t.bossSpeciesId?f(t.bossSpeciesId).url:u[ee],b=e.indexOf(t),x=t=>{if(e.length<2)return``;let n=e[(b+t+e.length)%e.length];return`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${k(n.id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`},S=p&&(I.getArenaProgress().dailyPaidWinsCount??0)>=3,C=p?t.rewards.rematchCoins:t.rewards.firstWinCoins,w=p?0:t.rewards.freeBoosterPacks??0,ne=Ve(t.rewards.freeBoosterRegion??t.regionId),T=p?void 0:t.rewards.chestTier,E=T?`${T.toUpperCase()} CHEST`:``,D=B===`champions`?N(t.id)??null:null,O=B===`champions`?rt(t,n):null,A=O?`<button type="button" class="bm-cta-find-warden-btn" id="bm-hero-battle-btn" data-bm-act="find-warden" data-warden-region="${k(O.region)}">
          FIND AT ${k(O.islandName.toUpperCase())}
        </button>`:l?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${k(t.id)}">
            ${p?`REMATCH!`:`BATTLE!`}
          </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
            UNLOCK ${k(t.regionName.toUpperCase())}
          </button>`,j=t.rewards.freeBoosterRegion??t.regionId,re=d?`OCEAN BOSS TIER ${t.bossTier??1}`:B===`duelists`?`SEA DUELIST`:t.kind===`trial`?`DAILY TIDE TRIAL`:D?je[D.region]:`${ne} CHAMPION`,M=t.kind===`trial`&&t.modifierId?le.find(e=>e.id===t.modifierId):void 0,P=M?.ruleDesc??(t.kind===`trial`?t.tip:void 0),ie=t.kind===`trial`?M?`DAILY RULE: ${M.name.toUpperCase()}`:`DAILY TIDE TRIAL`:t.regionName.toUpperCase();return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${x(-1)}
        <span class="bm-region-plaque">${k(ie)}</span>
        ${x(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${k(t.id)}">
        ${P?`<div class="bm-trial-rule-callout">${k(P)}</div>`:``}
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${k(t.name)}, ${_.hp} HP"
          >
            <div class="bm-hub-rival-medallion${d?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${v}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${te}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ye}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${_.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${k(t.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${k(re)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${k(s)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${k(s)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${p?`REMATCH REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${T?`<div class="bm-loot-item is-chest" data-chest-tier="${k(T)}">
                    <img class="bm-loot-chest-img" src="${Te}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${k(E)}</b>
                  </div>`:``}
            ${w>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Ne(j)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${w}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Ee}" alt="" draggable="false" />
              <b class="bm-loot-qty">${S?`CAP 3/3`:ze(C)}</b>
            </div>
            ${!p&&t.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${t.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${gt({deckSpeciesIds:a,isHub:!0,primaryCtaHtml:A})}`},vt=()=>{let e=K;if(!e)return``;let{deckSpeciesIds:t}=tt(),n=e.kind===`ocean_boss`&&e.bossSpeciesId,i=H?D(H)??null:null,a=I.getProgress?.(),o=I.getArenaProgress(),s=o.defeatedEncounterIds?.includes(e.id),l=s&&(o.dailyPaidWinsCount??0)>=3,d=s?e.rewards.rematchCoins:e.rewards.firstWinCoins,p=s?0:e.rewards.freeBoosterPacks??0,g=e.rewards.freeBoosterRegion??e.regionId,_=s?void 0:e.rewards.chestTier,ee=_?`${_.toUpperCase()} CHEST`:``,v=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,te=e.enemyBoatHp??30,y=h({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:te}),b=c(e.regionId,e.tier),x=n?r(n):m(e.regionId),S=n?f(n).url:u[b],C=i&&a?he(a,i.region):!!s,w=i&&a?ue(a,i.region):0,T=!!(i&&!C&&w>=1),E=i?re(i.region):null,O=i&&a?ne(a,i.region):null,A=!!(i&&!C&&w>=2&&O),j=!!(i?.hasResearchQuests&&U?.onOpenResearchQuests),M=i?`<button type="button" class="bm-cta-battle-btn" id="bm-warden-challenge-btn" data-bm-act="launch-battle">CHALLENGE!</button>`:`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${n?`CHALLENGE!`:`BATTLE!`}</button>`,N=i?`<button type="button" class="bm-cta-smart-btn" id="bm-warden-smart-auto-btn" data-bm-act="warden-smart-auto">SMART AUTO DECK</button>`:void 0,P=j?`<button type="button" class="bm-warden-research-btn" id="bm-warden-research-btn" data-bm-act="open-research-quests">RESEARCH QUESTS</button>`:``,ie=i?i.islandName.toUpperCase():n?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`,ae=T&&E?`<div class="bm-warden-assist-card" data-warden-losses="${w}">
          <div class="bm-warden-harken-row">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${xe}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${be}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-warden-assist-copy">
              <span class="bm-warden-assist-label">HARKEN'S COUNTER DECK</span>
              <p class="bm-warden-assist-tip">${k(E.tip)}</p>
            </div>
          </div>
          <button type="button" class="bm-warden-harken-btn" id="bm-borrow-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>
          ${A&&O?`<div class="bm-warden-assist-divider" aria-hidden="true"></div>
                <div class="bm-warden-pass-block">
                  <span class="bm-warden-pass-title">ANGLER'S PASS</span>
                  <p class="bm-warden-pass-status">${k(He(O))}</p>
                  <button
                    type="button"
                    class="bm-warden-pass-btn ${O.canClaim?`is-ready`:`is-locked`}"
                    id="bm-prove-mastery-btn"
                    data-bm-act="claim-anglers-pass"
                    ${O.canClaim?``:`disabled`}
                  >PROVE ANGLER MASTERY</button>
                </div>`:``}
        </div>`:``;return`
      <section class="bm-hero-stage is-briefing is-option-c${i?` is-warden`:``}" data-warden-region="${i?k(i.region):``}">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${n?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${x}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${S}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ye}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${y.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${k(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${k(ie)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${k(v)}">
              <div class="bm-signature-v11-mount" data-v11-species="${k(v)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${i&&W?`<p class="bm-warden-intro-tip">${k(Ae)}</p>`:``}
        ${n&&e.bossTrait?`<div class="bm-trait">
          <strong>${k(e.bossTrait.name.toUpperCase())}</strong>
          <span>${k(e.bossTrait.desc)}</span>
          ${o.unlockedApexBosses?.includes(n)?``:`<span class="bm-trait-unseal">WIN TO UNSEAL APEX FOR FISHING!</span>`}
        </div>`:``}

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${s?`REMATCH REWARDS`:i?`GATE KEY & REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${i?`<div class="bm-loot-item is-crest${C?` is-earned`:``}">
                    <img class="bm-loot-crest-img" src="${ke}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${k(C?`KEY EARNED`:i.crestName.toUpperCase())}</b>
                  </div>`:``}
            ${_?`<div class="bm-loot-item is-chest" data-chest-tier="${k(_)}">
                    <img class="bm-loot-chest-img" src="${Te}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${k(ee)}</b>
                  </div>`:``}
            ${p>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Ne(g)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${p}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Ee}" alt="" draggable="false" />
              <b class="bm-loot-qty">${l?`CAP 3/3`:ze(d)}</b>
            </div>
            ${!s&&e.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${e.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
        ${ae}
      </section>

      ${gt({deckSpeciesIds:t,isHub:!1,primaryCtaHtml:M,secondaryCtaHtml:N,extraActionsHtml:P,hideHarkenTip:T})}`},yt=()=>{let e=q,n=K;if(!e||!n)return``;let i=e.winner===`player`,a=Math.max(0,e.playerBoatHp??0),o=Math.max(1,e.playerBoatMaxHp??30),s=Math.max(0,e.rivalBoatHp??0),h=Math.max(1,e.rivalBoatMaxHp??30),g=Math.round(a/o*100),_=Math.round(s/h*100),ee=i&&n.kind===`ocean_boss`&&n.bossTier&&n.bossTier<3&&Z?.tierAdvanced,v=Z?.overkillCoins??0,te=v>0,y=Z?.boosterPacksGranted??0,b=n.kind===`ocean_boss`&&!!n.bossSpeciesId,x=c(n.regionId,n.tier),S=b&&n.bossSpeciesId?r(n.bossSpeciesId):m(n.regionId),T=b&&n.bossSpeciesId?f(n.bossSpeciesId).url:u[x],E=i?l:p,O=(e,r)=>{let i=e===`player`,c=i?a:s,l=i?o:h,u=i?g:_,f=i?t:S,p=i?d:T,m=i?`YOU`:n.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${r?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&b?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${f}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${p}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${k(m)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-u)}% 0 0)"></span>
            <strong>${c}/${l} HP</strong>
          </div>
        </div>`},A=()=>{let e=I.getArenaProgress(),t=e.arenaStars??0,r=new Set(e.completedChallengeIdsByEncounter?.[n.id]??[]),i=new Set(Z?.newChallenges??[]),a=Z?.starsGained??0,o=Math.max(0,(Z?.coinsGranted??0)-v),s=Z?.apexBaitGranted??0,c=Z?.newMilestones?.[Z.newMilestones.length-1]??null,u=c?ie.find(e=>e.title===c)??null:null,d=new Set(e.claimedStarMilestones??[]),f=ie.find(e=>!d.has(e.starsRequired))??null,p=!!(u||c),m=(u??f??ie[ie.length-1])?.starsRequired??24,h=Math.max(0,t-a),g=Math.min(p?92:100,Math.round(h/Math.max(1,m)*100)),_=p?100:Math.min(100,Math.round(t/Math.max(1,m)*100)),b=Math.max(0,m-t),x=(c??(f?f.title:`SOVEREIGN MASTER`)).toUpperCase(),S=p||!f?Ce:we,C=p?`<span class="bm-vic-road-count">${m}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>UNLOCKED!</span>`:f?`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>${b} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,w=n.challenges.slice(0,3),ne=w.length===3?1:-1,T=w.map((e,t)=>{let n=i.has(e.id),a=n||r.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===ne?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,n?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${Se}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${k(e.label.toUpperCase())}</span>
            </div>`}).join(``),E=[];if((o>0||y===0&&s===0&&!Z?.rematchCapReached)&&E.push({key:`coins`,rarity:`gold`,imgUrl:Ee,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:Z?.firstClear?`FIRST CLEAR COINS`:`COINS`}),y>0){let e=u?.freeBoosterRegion??n.regionId;E.push({key:`pack`,rarity:`cyan`,imgUrl:Ne(e),imgKind:`pack`,valueHtml:`<b>+${y} ${y===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&E.push({key:`bait`,rarity:`violet`,imgUrl:De,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),te&&E.push({key:`overkill`,rarity:`gold`,imgUrl:Ee,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${v}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`});let O=E;if(E.length===3){let e=E.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...E],[n]=t.splice(e,1);t.splice(1,0,n),O=t}}let A=O.map((e,t)=>{let n=O.length===3&&t===1,r=O.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:O.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${k(e.subLabel)}</span>
            </div>`}).join(``),j=[];if(H){let e=D(H);e&&G&&j.push(`${e.crestName.toUpperCase()} EARNED!`)}return Z?.unlockedBossSpeciesId&&j.push(`APEX UNSEALED FOR FISHING!`),Z?.tierAdvanced&&Z.bossTierNow&&j.push(`TIER ${Z.bossTierNow} CLEARED!`),Z?.rematchCapReached&&j.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${Oe}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${l}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${k(`${n.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${w.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${T}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${Se}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${O.length>0?`<div class="bm-vic-loot-fan count-${O.length}" aria-label="Victory Loot">${A}</div>`:``}

            <div class="bm-vic-chest-stage ${p?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${Oe}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${k(x)}">
                <img class="bm-vic-chest-img" src="${S}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${k(x)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${_}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${_}" style="clip-path:inset(0 ${Math.max(0,100-g)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${C}</strong>
              </div>
            </div>

            ${j.length>0?`<div class="bm-vic-callout-row">${j.map(e=>`<span class="bm-vic-callout">${k(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${ee?`next-boss`:V?`close-modal`:`back-to-hub`}">${ee?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(i)return A();let j=O(`rival`,!0),M=O(`player`,!1),N=I.getProgress?.(),P=H?D(H)??null:null,ae=P&&N?he(N,P.region):!1,oe=P&&N?ue(N,P.region):0,se=!!(P&&!ae&&oe>=1),ce=P?re(P.region):null,F=P&&N?ne(N,P.region):null,le=!!(P&&!ae&&oe>=2&&F),de=se?`HARKEN'S COUNTER DECK`:`CAPTAIN'S TIP`,fe=se&&ce?ce.tip:n.tip||`Use Guard to keep attackers away from your boat.`;return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${E}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${k(n.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${j}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${w.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${M}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${Le}" alt="" />
            <b>${e.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${w.atk}" alt="" />
            <b>${e.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${C.bolt}" alt="" />
            <b>${e.edgeHits}</b>
            <span>EFFECTS</span>
          </div>
        </div>

        <div class="bm-defeat-feedback">
          <div class="bm-close-fight-bar">
            <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-_)}% 0 0)"></span>
            <strong>${s>0&&s<=h*.25?`SO CLOSE! `:s<=h*.6?`CLOSE FIGHT! `:``}${n.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${s}/${h} HP</strong>
          </div>
          <div class="bm-captain-tip-card">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${xe}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${be}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-captain-tip-copy">
              <span class="bm-captain-tip-label">${k(de)}</span>
              <p>${k(fe)}</p>
            </div>
          </div>
          ${le&&F?`<div class="bm-defeat-pass-note">
                  <span class="bm-defeat-pass-title">ANGLER'S PASS</span>
                  <span class="bm-defeat-pass-status">${k(He(F))}</span>
                </div>`:``}
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">${P?`RETRY`:`REMATCH!`}</button>
          ${se?`<button type="button" class="bm-warden-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>`:``}
          ${le&&F?`<button type="button" class="bm-warden-pass-btn ${F.canClaim?`is-ready`:`is-locked`}" data-bm-act="claim-anglers-pass"${F.canClaim?``:` disabled`}>PROVE ANGLER MASTERY</button>`:``}
          <div class="bm-result-secondary-row">
            ${P?`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="back-to-briefing">BRIEFING</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="close-modal">BACK TO ISLAND</button>`:`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${V?`close-modal`:`back-to-hub`}">${V?`SEA`:`ARENA`}</button>`}
          </div>
        </div>
      </section>`},bt=t=>{let n=K;if(!n)return;W&&(W=!1,Ge=!0),Y=null,X!==null&&(window.clearTimeout(X),X=null),Ye(),Qe(),z=`battle`,$();let r=L.querySelector(`.bm-battle-mount`);if(!r)return;let i=t&&t.length===16?t.map((e,t)=>S(e,`harken_loan_${t}_${e}`,{fixedRoll:.6,level:1})):tt().deckCards,a=e(I.getProgress?.()?.boat),o=h({regionId:n.regionId,rivalName:n.name,isBoss:n.kind===`ocean_boss`,boatHp:n.enemyBoatHp??30});Ke=new s(r,{devMode:!1,embedded:!0,encounter:n,playerTeam:i,playerBoatName:a.boatName,rivalBoatName:o.boatName,audio:I.audio,onComplete:e=>{let t=I.getProgress?.(),r=H,i=r&&t?he(t,r):!1;q=e,Z=I.onEncounterComplete?.(e,n),r&&(e.winner===`player`?(t&&(ge(t,r),I.onSaveProgress?.()),G=!i,i||U?.onCrestEarned?.(r,!1)):(G=!1,t&&(ae(t,r),I.onSaveProgress?.())))},onClose:()=>{if(Qe(),q)z=`result`;else if(H)z=`briefing`;else if(V){wt.close();return}else z=`hub`;$()}})},$=()=>{if(Xe(),Ye(),!R)return;let{champions:e,bosses:t,selected:r,defeated:i,bossTiers:a}=ct(),o=e.filter(e=>i.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=H?D(H)??null:null,l=z===`battle`?K?.name??`TIDE ARENA`:z===`briefing`?c?je[c.region]:K?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:z===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,u=z===`hub`?B===`trial`||B===`duelists`?Pe[B].toUpperCase():B===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:c?c.islandName.toUpperCase():K?.regionName.toUpperCase()??`HARBOR DOCK`,d=z===`hub`&&!V,f=``;f=z===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:z===`briefing`?vt():z===`result`?yt():_t();let p=z===`hub`?r:K,m=z===`result`?q?.winner===`rival`:p?.kind===`ocean_boss`;p&&L.style.setProperty(`--bm-region-bg`,`url('${n(p.regionId,m)}')`);let h=z===`result`&&q?.winner===`player`;L.innerHTML=`
      <div class="bm-shell ${z===`battle`?`is-battle-mode`:``} ${z===`result`?`is-result-mode`:``} ${h?`is-victory-result`:``} ${z===`result`&&!h?`is-defeat-result`:``}">
        ${z!==`battle`&&z!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${k(l)}</h2>
                  <span class="bm-header-sub">${k(u)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`:``}
        ${d?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${Object.entries(Pe).map(([e,t])=>`
                  <button type="button" class="bm-tab ${B===e?`is-active`:``}"
                    data-bm-act="switch-tab" data-tab="${e}" aria-pressed="${B===e}">${t}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${z===`battle`?`is-battle-stage`:``}">
          ${f}
        </div>
        <div class="bm-toast" role="status" ${Y?``:`hidden`}>${Y?k(Y):``}</div>
      </div>`;let g=L.querySelector(`.bm-help-slot`);g&&g.replaceChildren(P(`tide_arena`)),z!==`battle`&&mt(),xt(),z===`result`&&q?.winner===`player`&&Ze()},xt=()=>{L.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),L.querySelectorAll(`[data-bm-act]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.bmAct;if(n===`preview-card`){let e=t.dataset.speciesId;if(e){let t=x(e);Q(`click`),a({speciesId:e,artworkSpeciesId:t?.visualSpeciesId,keywords:g(e)})}}else if(n===`inspect-rival-boat`){let{selected:e}=ct(),t=K??e;if(t){let e=h({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Q(`click`),o({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(n===`inspect-player-boat`){let t=e(I.getProgress?.()?.boat);Q(`click`),o({side:`player`,boatName:t.boatName,captainName:`Captain`,hp:t.hp,maxHp:t.hp,summary:t.summary,extraNote:t.tacticalTip})}else if(n===`select-deck-slot`){let e=Number(t.dataset.slotIdx);if(e===0||e===1||e===2){let n=I.getProgress?.();if(n)fe(n,e),I.onSaveProgress?.();else{let n=t.dataset.profileId??`deck_${e+1}`;I.setActiveDeckProfile?.(n)}Q(`tab`),$()}}else if(n===`bounce-chest`){t.classList.remove(`is-tapped`),t.offsetWidth,t.classList.add(`is-tapped`);try{I.audio?.playChestEvent?.(`open`)}catch{}}else if(n===`close-modal`)wt.close();else if(n===`switch-tab`){let e=t.dataset.tab;if(!Object.hasOwn(Pe,e))return;e!==B&&(Q(`tab`),B=e,We=null,$())}else if(n===`select-encounter`){let e=t.dataset.encId;e&&e!==We&&(Q(`click`),We=e,$())}else if(n===`auto-counter`){let{selected:e}=ct();if(!e)return;let t=Ue(et(),e.teamIds);t.length>0&&(I.setActiveDeckIds(t),I.onSaveProgress?.(),Q(`click`),$e(`16-CARD DECK AUTO-BUILT`),$())}else if(n===`edit-deck`){if(Q(`tab`),I.onOpenCardBookTeam){I.onOpenCardBookTeam();return}}else if(n===`find-warden`){let e=t.dataset.wardenRegion;if(!e)return;if(Q(`click`),I.onFindWardenOnMap){I.onFindWardenOnMap(e);return}let n=D(e),r=de.find(t=>t.regionId===e);n&&$e(`Sail to ${n.islandName} in ${r?.regionName??e}`)}else if(n===`warden-smart-auto`){let e=H?Me[H]:`balanced`;dt(e),Q(`click`),$e(`DECK OPTIMIZED!`),$()}else if(n===`borrow-harken-deck`){if(!H)return;let e=re(H);Q(`click`),q=null,bt(e.deckIds)}else if(n===`claim-anglers-pass`){if(!H)return;let e=I.getProgress?.();if(!e||!ne(e,H).canClaim)return;ge(e,H,{viaAnglersPass:!0}),I.onSaveProgress?.(),U?.onCrestEarned?.(H,!0);try{let e=I.audio;e?.playUpgradeChime?e.playUpgradeChime():Q(`click`)}catch{}let t=D(H);$e(`${t?t.crestName.toUpperCase():`GATE KEY`} EARNED!`),z=`briefing`,q=null,$()}else if(n===`open-research-quests`){let e=U?.onOpenResearchQuests;if(!e)return;Q(`click`),wt.close(),e()}else if(n===`back-to-briefing`)Q(`tab`),z=`briefing`,q=null,$();else if(n===`quick-fight`){let e=t.dataset.encId,{activeList:n,defeated:r}=ct(),i=n.find(t=>t.id===e);if(i&&nt(i.regionId)){if(B===`champions`&&rt(i,r))return;Q(`click`),K=i,q=null,bt()}}else if(n===`launch-battle`||n===`retry-battle`)Q(`click`),q=null,bt();else if(n===`next-boss`&&K?.kind===`ocean_boss`){let e=K.bossTier??1;if(e>=3||!Z?.tierAdvanced)return;K=se(K.regionId,e+1),z=`briefing`,q=null,$()}else n===`back-to-hub`&&(Q(`tab`),V=!1,K=null,z=`hub`,q=null,$())})})},St=e=>{e.target===L&&z!==`battle`&&wt.close()};L.addEventListener(`click`,St);let Ct=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!L.inert&&R&&z!==`battle`&&wt.close()};window.addEventListener(`keydown`,Ct);let wt={open(e){e===`deck`&&I.onOpenCardBookTeam?I.onOpenCardBookTeam():(R=!0,V=!1,H=null,U=null,W=!1,G=!1,z=`hub`,B=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,We=null,K=null,q=null,L.hidden=!1,Q(`open`),$())},openDirectEncounter(e){let t=N(e.id)??null;R=!0,V=!0,H=t?.region??null,U=null,G=!1,W=t?ft()&&!Ge:!1,K=e,q=null,z=`briefing`,L.hidden=!1,Q(`open`),$()},openWardenChallenge(e,t){let n=D(e),r=(n?de.find(e=>e.id===n.encounterId):void 0)??de.find(t=>t.regionId===e);if(!r)return;let i=ft();R=!0,V=!0,H=e,U=t??null,W=i&&!Ge,G=!1,K=r,q=null,Z=void 0,z=`briefing`,L.hidden=!1,Q(`open`),$()},close(){R&&(R=!1,H=null,U=null,W=!1,G=!1,X!==null&&(window.clearTimeout(X),X=null),Y=null,i(),Xe(),Ye(),Qe(),L.hidden=!0,L.innerHTML=``,Q(`close`),I.onClose?.())},setPaused(e){L.inert=e,Ke?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return R},refresh(){R&&z!==`battle`&&$()},destroy(){Xe(),Ye(),Qe(),i(),X!==null&&(window.clearTimeout(X),X=null),Y=null,L.removeEventListener(`click`,St),window.removeEventListener(`keydown`,Ct),L.remove()}};return wt}export{Ue as buildAutoCounterDeckIds,L as createBattleModal};