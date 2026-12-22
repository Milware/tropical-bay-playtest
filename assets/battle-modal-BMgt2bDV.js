import{S as e,_ as t,a as n,b as r,c as i,i as a,l as o,m as s,n as c,o as l,r as u,s as d,t as f,u as p,v as m,x as h,y as g}from"./battle-ui-Dn3WvE23.js";import{Eo as _,Fa as ee,Ia as v,Ks as te,Mo as ne,Oo as re,Qs as y,Ys as b,Zs as x,_o as S,bo as C,do as w,eo as T,go as E,ko as D,qs as O,ro as k,u as ie,vl as A,xl as ae,xo as j}from"./island-NFRs4dcc.js";import{i as M}from"./tutorial-DqC3__hU.js";import{Ct as N,E as oe,St as se,_t as ce,b as le,bt as P,d as ue,f as de,g as fe,h as pe,vt as me,x as he,xt as ge,yt as _e}from"./index-9HrZ2YYG.js";import{o as ve,s as ye}from"./catalog-C4nFe1C4.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var be=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,xe=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,Se=new URL(new URL(`ring_gold_sapphire-CI7A5Er5.webp`,import.meta.url).href,``+import.meta.url).href,Ce=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,we=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,Te=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,Ee=new URL(new URL(`chest_coral_reef-Bou8-jQK.webp`,import.meta.url).href,``+import.meta.url).href,De=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,Oe=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,ke=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,Ae=new URL(new URL(`icon_gate_key_pop-BWjoN7IA.webp`,import.meta.url).href,``+import.meta.url).href,je=`Tap a fish to summon, drag ready fish onto foes or their boat!`,Me={amber:`AMBER WARDEN`,reef:`REEF WARDEN`,ocean:`OCEAN WARDEN`,fog:`FOG WARDEN`,strange:`LUMEN WARDEN`,rift:`RIFT WARDEN`},Ne={amber:`armored_wall`,reef:`venom_plague`,ocean:`armored_wall`,fog:`pearl_storm`,strange:`armored_wall`,rift:`venom_plague`},F={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function Pe(e){return F[e??`shallow`]??F.shallow}var Fe={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},Ie=new Intl.NumberFormat(`en-US`),Le=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var Re=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function ze(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to swap them into your deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function Be(e){return Ie.format(Math.max(0,Math.round(e)))}function Ve(e){return e===`shallows`?`shallow`:e}function He(e){switch(Ve(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function Ue(e){let t=Math.min(e.discoveredCount,e.requiredSpeciesCount),n=e.minRarity.toUpperCase();if(e.canClaim)return`${e.discoveredCount}/${e.requiredSpeciesCount} SPECIES AND 1 ${n}+ CAUGHT`;let r=e.hasQualifyingRarity?`1 ${n}+ CAUGHT`:`NEED 1 ${n}+ CATCH`;return`${t}/${e.requiredSpeciesCount} SPECIES AND ${r}`}function We(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return E(r).map(e=>n.get(e)??e)}function I(F){let Ie=F.container??document.body,I=document.createElement(`div`);I.className=`bm-backdrop`,I.hidden=!0,I.setAttribute(`role`,`dialog`),I.setAttribute(`aria-modal`,`true`),I.setAttribute(`aria-label`,`Tide Arena`),Ie.appendChild(I);let L=!1,R=`hub`,z=`champions`,B=null,V=!1,H=null,U=null,W=!1,Ge=!1,G=!1,K=null,q=null,Ke=null,qe=[],J=[],Y=null,X=null,Z,Je=[],Ye=()=>{for(;Je.length>0;)Je.pop()?.destroy()},Xe=()=>{for(let e of qe)e();qe=[];for(let e of J)window.clearTimeout(e);J=[]},Ze=()=>{Xe();let e=ae(),t=e=>`+${Be(e)}`,n=F.audio,r=e=>{try{e()}catch{}},i=Array.from(I.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{J.push(window.setTimeout(()=>{I.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!I.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||J.push(window.setTimeout(()=>{I.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=I.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:J.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=I.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&qe.push(ie(s,0,n,e?0:620,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,760))}let c=I.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&qe.push(ie(c,0,n,e?0:480,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,900))}},Q=e=>{try{let t=F.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=F.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Qe=()=>{Ke&&=(Ke.destroy(),null)},$e=e=>{Y=e;let t=I.querySelector(`.bm-toast`);t&&(t.textContent=e,t.hidden=!1),X!==null&&window.clearTimeout(X),X=window.setTimeout(()=>{Y=null,X=null;let e=I.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2400)},et=()=>{let e=F.getBinder(),t=[];for(let n of e)try{t.push(T(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of P){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(T(e))}return n},tt=()=>{let e=et(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=F.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):_(s)&&i.push(w(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let e=E(lt());for(let t of e){if(i.length>=16)break;let e=n.get(t);e?i.push({...e,uid:`${e.uid}#${i.length}`}):i.push(w(t,`auto_${t}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=_(e.speciesId),r=_(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??k(t))-(e.power??k(e)):a}).slice(0,3),rawConfiguredCount:a}},nt=e=>{let t=Ve(e);if(t===`shallow`)return!0;let n=F.getProgress?.();return n?b(n,t).unlocked:F.getUnlockedRegions().map(Ve).includes(t)},rt=(e,t)=>{let n=x(e.id);if(!n||t.has(e.id))return null;let r=F.getProgress?.();return r&&fe(r,n.region)?null:n},it=()=>{let e=F.getArenaProgress().bossTierCleared??{},t=Le.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return N(t,r)}),n=F.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):me,bosses:t}},at=(e,t,n)=>e.kind===`trial`?F.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),ot=(e,t,n)=>!(!nt(e.regionId)||n===`champions`&&rt(e,t)),st=(e,t,n,r)=>{if(e.length===0)return null;let i=e.filter(e=>ot(e,t,r)),a=i.find(e=>!at(e,t,n));if(a)return a;if(i.length>0)return i[i.length-1];let o=e.filter(e=>nt(e.regionId));return o.length>0?o[o.length-1]:e[0]},ct=()=>{let e=F.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=it(),a={champions:r,bosses:i,duelists:_e,trial:[se(Math.floor(Date.now()/864e5))]}[z],o=a.find(e=>e.id===B)??null;return o||(o=st(a,t,n,z),B=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},lt=()=>{let e=new Set,t=t=>{t&&_(t)&&e.add(t)};for(let e of F.getBinder())t(e.speciesId);let n=F.getProgress?.();if(n?.bestiary)for(let[e,r]of Object.entries(n.bestiary)){if(!r||r.count<=0)continue;let n=Number(e);Number.isInteger(n)&&ye[n]?t(ye[n].id):t(e)}for(let e of n?.basket??[]){let n=ye[e.kind];n&&t(n.id)}let r=[...n?.boat?[n.boat]:[],...Array.isArray(n?.harbor?.reserve)?n.harbor.reserve:[]];for(let e of r)for(let n of e.cargo??[]){let e=ye[n.kind];e&&t(e.id)}return Array.from(e)},ut=e=>{let t=new Map;for(let e of F.getBinder())e.speciesId&&!t.has(e.speciesId)&&t.set(e.speciesId,e.uid);return e.map(e=>t.get(e)??e)},dt=e=>{let t=lt(),n=S(t,e),r=ut(n);if(F.setActiveDeckIds(r),F.getActiveDeckIds().length<16){let t=F.getBinder().map(e=>e.speciesId).filter(Boolean),n=S(t,e),r=ut(n);F.setActiveDeckIds(r)}return F.onSaveProgress?.(),n},ft=()=>{let e=F.getActiveDeckIds(),t=new Map;for(let e of F.getBinder())t.set(e.uid,e.speciesId);let n=[];for(let r of e){let e=t.get(r);if(e&&_(e)){n.push(e);continue}let i=r.replace(/^(master_|card_)/,``);_(i)&&n.push(i)}if(e.length===16&&n.length===16&&re(n,{allowStarterLoaners:!0}).valid)return!1;let r=E(lt());if(F.setActiveDeckIds(ut(r)),F.getActiveDeckIds().length<16){let e=F.getBinder().map(e=>e.speciesId).filter(Boolean),t=E(e);F.setActiveDeckIds(ut(t))}return F.onSaveProgress?.(),!0},pt=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=_(e[0]),r=_(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=_(e),r=n?.name??ve[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${A(e)}"
            aria-label="${A(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${A(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},mt=()=>{I.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=_(t),r=ee({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??ve[t]?.name??t,rarity:n?.rarity??ve[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=v(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});r.coinValue<=0&&(o.coinWrap.hidden=!0,o.coinWrap.style.display=`none`),Je.push(o),e.replaceChildren(o.root)})},ht=()=>{let e=F.getProgress?.();if(e){let t=de(e),n=ue(e);return t.map((e,t)=>{let r=t===n;return`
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
            data-profile-id="${A(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)},gt=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r,secondaryCtaHtml:i,extraActionsHtml:a,hideHarkenTip:o}=e,s=lt(),c=C(t),l=j(t,s),u=ze(c,l),d=ht(),f=i??`<div class="bm-edit-deck-wrap">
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
            <span class="bm-strategy-badge" data-strategy-id="${A(c.id)}">${A(c.label)}</span>
            <span class="bm-deck-count-plaque" data-deck-size="${t.length}">${t.length}/16</span>
          </div>
        </div>

        <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${d}</div>

        ${o?``:`<div class="bm-harken-tip is-${u.kind}" data-tip-kind="${u.kind}">
                <div class="bm-harken-avatar" aria-hidden="true">
                  <img class="bm-harken-ring" src="${Se}" alt="" draggable="false" />
                  <span class="bm-harken-mask">
                    <img class="bm-harken-img" src="${xe}" alt="" draggable="false" />
                  </span>
                </div>
                <p class="bm-harken-tip-text">${A(u.text)}</p>
              </div>`}

        <div class="bm-v11-panorama" ${n?`id="bm-player-deck-strip"`:``} aria-label="Swipeable gallery of your 16-card deck">
          ${pt(t)}
        </div>

        <div class="bm-dual-cta-row">
          ${f}
          ${r}
        </div>
        ${a??``}
      </section>`},_t=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:a}=ct();if(!t)return``;let{deckSpeciesIds:s}=tt(),c=t.deckIds&&t.deckIds.length>0?t.deckIds:E(t.teamIds),u=t.teamIds[0]??c[0]??`striped_bream`,f=nt(t.regionId),m=t.kind===`ocean_boss`&&!!t.bossSpeciesId,h=at(t,n,a),g=t.enemyBoatHp??30,_=r({regionId:t.regionId,rivalName:t.name,isBoss:m,boatHp:g}),ee=o(t.regionId,t.tier),v=m&&t.bossSpeciesId?i(t.bossSpeciesId):p(t.regionId),te=m&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[ee],ne=e.indexOf(t),re=t=>{if(e.length<2)return``;let n=e[(ne+t+e.length)%e.length];return`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${A(n.id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`},y=h&&(F.getArenaProgress().dailyPaidWinsCount??0)>=3,b=h?t.rewards.rematchCoins:t.rewards.firstWinCoins,S=h?0:t.rewards.freeBoosterPacks??0,C=He(t.rewards.freeBoosterRegion??t.regionId),w=h?void 0:t.rewards.chestTier,T=w?`${w.toUpperCase()} CHEST`:``,D=z===`champions`?x(t.id)??null:null,O=z===`champions`?rt(t,n):null,k=O?`<button type="button" class="bm-cta-find-warden-btn" id="bm-hero-battle-btn" data-bm-act="find-warden" data-warden-region="${A(O.region)}">
          FIND AT ${A(O.islandName.toUpperCase())}
        </button>`:f?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${A(t.id)}">
            ${h?`REMATCH!`:`BATTLE!`}
          </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
            UNLOCK ${A(t.regionName.toUpperCase())}
          </button>`,ie=t.rewards.freeBoosterRegion??t.regionId,ae=m?`OCEAN BOSS TIER ${t.bossTier??1}`:z===`duelists`?`SEA DUELIST`:t.kind===`trial`?`DAILY TIDE TRIAL`:D?Me[D.region]:`${C} CHAMPION`,j=t.kind===`trial`&&t.modifierId?ge.find(e=>e.id===t.modifierId):void 0,M=j?.ruleDesc??(t.kind===`trial`?t.tip:void 0),N=t.kind===`trial`?j?`DAILY RULE: ${j.name.toUpperCase()}`:`DAILY TIDE TRIAL`:t.regionName.toUpperCase();return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${re(-1)}
        <span class="bm-region-plaque">${A(N)}</span>
        ${re(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${A(t.id)}">
        ${M?`<div class="bm-trial-rule-callout">${A(M)}</div>`:``}
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${A(t.name)}, ${_.hp} HP"
          >
            <div class="bm-hub-rival-medallion${m?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${v}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${te}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${be}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${_.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${A(t.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${A(ae)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${A(u)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${A(u)}"></div>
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
            ${w?`<div class="bm-loot-item is-chest" data-chest-tier="${A(w)}">
                    <img class="bm-loot-chest-img" src="${Ee}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${A(T)}</b>
                  </div>`:``}
            ${S>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Pe(ie)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${S}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${De}" alt="" draggable="false" />
              <b class="bm-loot-qty">${y?`CAP 3/3`:Be(b)}</b>
            </div>
            ${!h&&t.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${Oe}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${t.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${gt({deckSpeciesIds:s,isHub:!0,primaryCtaHtml:k})}`},vt=()=>{let e=K;if(!e)return``;let{deckSpeciesIds:t}=tt(),n=e.kind===`ocean_boss`&&e.bossSpeciesId,a=H?y(H)??null:null,s=F.getProgress?.(),c=F.getArenaProgress(),u=c.defeatedEncounterIds?.includes(e.id),f=u&&(c.dailyPaidWinsCount??0)>=3,m=u?e.rewards.rematchCoins:e.rewards.firstWinCoins,h=u?0:e.rewards.freeBoosterPacks??0,g=e.rewards.freeBoosterRegion??e.regionId,_=u?void 0:e.rewards.chestTier,ee=_?`${_.toUpperCase()} CHEST`:``,v=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,ne=e.enemyBoatHp??30,re=r({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:ne}),b=o(e.regionId,e.tier),x=n?i(n):p(e.regionId),S=n?d(n).url:l[b],C=a&&s?fe(s,a.region):!!u,w=a&&s?pe(s,a.region):0,T=!!(a&&!C&&w>=1),E=a?O(a.region):null,D=a&&s?te(s,a.region):null,k=!!(a&&!C&&w>=2&&D),ie=!!(a?.hasResearchQuests&&U?.onOpenResearchQuests),ae=a?`<button type="button" class="bm-cta-battle-btn" id="bm-warden-challenge-btn" data-bm-act="launch-battle">CHALLENGE!</button>`:`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${n?`CHALLENGE!`:`BATTLE!`}</button>`,j=a?`<button type="button" class="bm-cta-smart-btn" id="bm-warden-smart-auto-btn" data-bm-act="warden-smart-auto">SMART AUTO DECK</button>`:void 0,M=ie?`<button type="button" class="bm-warden-research-btn" id="bm-warden-research-btn" data-bm-act="open-research-quests">RESEARCH QUESTS</button>`:``,N=a?a.islandName.toUpperCase():n?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`,oe=T&&E?`<div class="bm-warden-assist-card" data-warden-losses="${w}">
          <div class="bm-warden-harken-row">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${Se}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${xe}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-warden-assist-copy">
              <span class="bm-warden-assist-label">HARKEN'S COUNTER DECK</span>
              <p class="bm-warden-assist-tip">${A(E.tip)}</p>
            </div>
          </div>
          <button type="button" class="bm-warden-harken-btn" id="bm-borrow-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>
          ${k&&D?`<div class="bm-warden-assist-divider" aria-hidden="true"></div>
                <div class="bm-warden-pass-block">
                  <span class="bm-warden-pass-title">ANGLER'S PASS</span>
                  <p class="bm-warden-pass-status">${A(Ue(D))}</p>
                  <button
                    type="button"
                    class="bm-warden-pass-btn ${D.canClaim?`is-ready`:`is-locked`}"
                    id="bm-prove-mastery-btn"
                    data-bm-act="claim-anglers-pass"
                    ${D.canClaim?``:`disabled`}
                  >PROVE ANGLER MASTERY</button>
                </div>`:``}
        </div>`:``;return`
      <section class="bm-hero-stage is-briefing is-option-c${a?` is-warden`:``}" data-warden-region="${a?A(a.region):``}">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${n?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${x}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${S}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${be}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${re.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${A(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${A(N)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${A(v)}">
              <div class="bm-signature-v11-mount" data-v11-species="${A(v)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${a&&W?`<p class="bm-warden-intro-tip">${A(je)}</p>`:``}
        ${n&&e.bossTrait?`<div class="bm-trait">
          <strong>${A(e.bossTrait.name.toUpperCase())}</strong>
          <span>${A(e.bossTrait.desc)}</span>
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
                    <img class="bm-loot-crest-img" src="${Ae}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${A(C?`KEY EARNED`:a.crestName.toUpperCase())}</b>
                  </div>`:``}
            ${_?`<div class="bm-loot-item is-chest" data-chest-tier="${A(_)}">
                    <img class="bm-loot-chest-img" src="${Ee}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${A(ee)}</b>
                  </div>`:``}
            ${h>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Pe(g)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${h}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${De}" alt="" draggable="false" />
              <b class="bm-loot-qty">${f?`CAP 3/3`:Be(m)}</b>
            </div>
            ${!u&&e.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${Oe}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${e.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
        ${oe}
      </section>

      ${gt({deckSpeciesIds:t,isHub:!1,primaryCtaHtml:ae,secondaryCtaHtml:j,extraActionsHtml:M,hideHarkenTip:T})}`},yt=()=>{let e=q,t=K;if(!e||!t)return``;let r=e.winner===`player`,a=Math.max(0,e.playerBoatHp??0),s=Math.max(1,e.playerBoatMaxHp??30),m=Math.max(0,e.rivalBoatHp??0),h=Math.max(1,e.rivalBoatMaxHp??30),g=Math.round(a/s*100),_=Math.round(m/h*100),ee=r&&t.kind===`ocean_boss`&&t.bossTier&&t.bossTier<3&&Z?.tierAdvanced,v=Z?.overkillCoins??0,re=v>0,b=Z?.boosterPacksGranted??0,x=t.kind===`ocean_boss`&&!!t.bossSpeciesId,S=o(t.regionId,t.tier),C=x&&t.bossSpeciesId?i(t.bossSpeciesId):p(t.regionId),w=x&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[S],T=r?c:f,E=(e,r)=>{let i=e===`player`,o=i?a:m,c=i?s:h,l=i?g:_,d=i?n:C,f=i?u:w,p=i?`YOU`:t.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${r?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&x?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${d}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${f}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${A(p)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-l)}% 0 0)"></span>
            <strong>${o}/${c} HP</strong>
          </div>
        </div>`},k=()=>{let e=F.getArenaProgress(),n=e.arenaStars??0,r=new Set(e.completedChallengeIdsByEncounter?.[t.id]??[]),i=new Set(Z?.newChallenges??[]),a=Z?.starsGained??0,o=Math.max(0,(Z?.coinsGranted??0)-v),s=Z?.apexBaitGranted??0,l=Z?.newMilestones?.[Z.newMilestones.length-1]??null,u=l?ce.find(e=>e.title===l)??null:null,d=new Set(e.claimedStarMilestones??[]),f=ce.find(e=>!d.has(e.starsRequired))??null,p=!!(u||l),m=(u??f??ce[ce.length-1])?.starsRequired??24,h=Math.max(0,n-a),g=Math.min(p?92:100,Math.round(h/Math.max(1,m)*100)),_=p?100:Math.min(100,Math.round(n/Math.max(1,m)*100)),te=Math.max(0,m-n),ne=(l??(f?f.title:`SOVEREIGN MASTER`)).toUpperCase(),x=p||!f?we:Te,S=p?`<span class="bm-vic-road-count">${m}/${m}</span><img class="bm-vic-mini-star" src="${Ce}" alt="" /><span>UNLOCKED!</span>`:f?`<span class="bm-vic-road-count">${n}/${m}</span><img class="bm-vic-mini-star" src="${Ce}" alt="" /><span>${te} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${n}/${m}</span><img class="bm-vic-mini-star" src="${Ce}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,C=t.challenges.slice(0,3),w=C.length===3?1:-1,T=C.map((e,t)=>{let n=i.has(e.id),a=n||r.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===w?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,n?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${Ce}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${A(e.label.toUpperCase())}</span>
            </div>`}).join(``),E=[];if((o>0||b===0&&s===0&&!Z?.rematchCapReached)&&E.push({key:`coins`,rarity:`gold`,imgUrl:De,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:Z?.firstClear?`FIRST CLEAR COINS`:`COINS`}),b>0){let e=u?.freeBoosterRegion??t.regionId;E.push({key:`pack`,rarity:`cyan`,imgUrl:Pe(e),imgKind:`pack`,valueHtml:`<b>+${b} ${b===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&E.push({key:`bait`,rarity:`violet`,imgUrl:Oe,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),re&&E.push({key:`overkill`,rarity:`gold`,imgUrl:De,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${v}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`});let D=E;if(E.length===3){let e=E.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...E],[n]=t.splice(e,1);t.splice(1,0,n),D=t}}let O=D.map((e,t)=>{let n=D.length===3&&t===1,r=D.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:D.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${A(e.subLabel)}</span>
            </div>`}).join(``),k=[];if(H){let e=y(H);e&&G&&k.push(`${e.crestName.toUpperCase()} EARNED!`)}return Z?.unlockedBossSpeciesId&&k.push(`APEX UNSEALED FOR FISHING!`),Z?.tierAdvanced&&Z.bossTierNow&&k.push(`TIER ${Z.bossTierNow} CLEARED!`),Z?.rematchCapReached&&k.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${ke}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${c}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${A(`${t.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${C.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${T}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${Ce}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${D.length>0?`<div class="bm-vic-loot-fan count-${D.length}" aria-label="Victory Loot">${O}</div>`:``}

            <div class="bm-vic-chest-stage ${p?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${ke}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${A(ne)}">
                <img class="bm-vic-chest-img" src="${x}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${A(ne)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${_}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${_}" style="clip-path:inset(0 ${Math.max(0,100-g)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${S}</strong>
              </div>
            </div>

            ${k.length>0?`<div class="bm-vic-callout-row">${k.map(e=>`<span class="bm-vic-callout">${A(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${ee?`next-boss`:V?`close-modal`:`back-to-hub`}">${ee?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(r)return k();let ie=E(`rival`,!0),ae=E(`player`,!1),j=F.getProgress?.(),M=H?y(H)??null:null,N=M&&j?fe(j,M.region):!1,oe=M&&j?pe(j,M.region):0,se=!!(M&&!N&&oe>=1),le=M?O(M.region):null,P=M&&j?te(j,M.region):null,ue=!!(M&&!N&&oe>=2&&P),de=se?`HARKEN'S COUNTER DECK`:`CAPTAIN'S TIP`,me=se&&le?le.tip:t.tip||`Use Guard to keep attackers away from your boat.`;return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${T}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${A(t.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${ie}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${ne.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${ae}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${Re}" alt="" />
            <b>${e.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${ne.atk}" alt="" />
            <b>${e.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${D.bolt}" alt="" />
            <b>${e.edgeHits}</b>
            <span>EFFECTS</span>
          </div>
        </div>

        <div class="bm-defeat-feedback">
          <div class="bm-close-fight-bar">
            <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-_)}% 0 0)"></span>
            <strong>${m>0&&m<=h*.25?`SO CLOSE! `:m<=h*.6?`CLOSE FIGHT! `:``}${t.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${m}/${h} HP</strong>
          </div>
          <div class="bm-captain-tip-card">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${Se}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${xe}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-captain-tip-copy">
              <span class="bm-captain-tip-label">${A(de)}</span>
              <p>${A(me)}</p>
            </div>
          </div>
          ${ue&&P?`<div class="bm-defeat-pass-note">
                  <span class="bm-defeat-pass-title">ANGLER'S PASS</span>
                  <span class="bm-defeat-pass-status">${A(Ue(P))}</span>
                </div>`:``}
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">${M?`RETRY`:`REMATCH!`}</button>
          ${se?`<button type="button" class="bm-warden-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>`:``}
          ${ue&&P?`<button type="button" class="bm-warden-pass-btn ${P.canClaim?`is-ready`:`is-locked`}" data-bm-act="claim-anglers-pass"${P.canClaim?``:` disabled`}>PROVE ANGLER MASTERY</button>`:``}
          <div class="bm-result-secondary-row">
            ${M?`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="back-to-briefing">BRIEFING</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="close-modal">BACK TO ISLAND</button>`:`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${V?`close-modal`:`back-to-hub`}">${V?`SEA`:`ARENA`}</button>`}
          </div>
        </div>
      </section>`},bt=e=>{let t=K;if(!t)return;W&&(W=!1,Ge=!0),Y=null,X!==null&&(window.clearTimeout(X),X=null),Ye(),Qe(),R=`battle`,$();let n=I.querySelector(`.bm-battle-mount`);if(!n)return;let i=e&&e.length===16?e.map((e,t)=>w(e,`harken_loan_${t}_${e}`,{fixedRoll:.6,level:1})):tt().deckCards,o=g(F.getProgress?.()?.boat),s=r({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Ke=new a(n,{devMode:!1,embedded:!0,encounter:t,playerTeam:i,playerBoatName:o.boatName,rivalBoatName:s.boatName,audio:F.audio,onComplete:e=>{let n=F.getProgress?.(),r=H,i=r&&n?fe(n,r):!1;q=e,Z=F.onEncounterComplete?.(e,t),r&&(e.winner===`player`?(n&&(he(n,r),F.onSaveProgress?.()),G=!i,i||U?.onCrestEarned?.(r,!1)):(G=!1,n&&(le(n,r),F.onSaveProgress?.())))},onClose:()=>{if(Qe(),q)R=`result`;else if(H)R=`briefing`;else if(V){wt.close();return}else R=`hub`;$()}})},$=()=>{if(Xe(),Ye(),!L)return;let{champions:t,bosses:n,selected:r,defeated:i,bossTiers:a}=ct(),o=t.filter(e=>i.has(e.id)).length,s=n.filter(e=>(a[e.regionId]??0)>=1).length,c=H?y(H)??null:null,l=R===`battle`?K?.name??`TIDE ARENA`:R===`briefing`?c?Me[c.region]:K?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:R===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,u=R===`hub`?z===`trial`||z===`duelists`?Fe[z].toUpperCase():z===`bosses`?`OCEAN BOSSES ${s} / ${n.length}`:`REGIONAL CHAMPIONS ${o} / ${t.length}`:c?c.islandName.toUpperCase():K?.regionName.toUpperCase()??`HARBOR DOCK`,d=R===`hub`&&!V,f=``;f=R===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:R===`briefing`?vt():R===`result`?yt():_t();let p=R===`hub`?r:K,m=R===`result`?q?.winner===`rival`:p?.kind===`ocean_boss`;p&&I.style.setProperty(`--bm-region-bg`,`url('${e(p.regionId,m)}')`);let h=R===`result`&&q?.winner===`player`;I.innerHTML=`
      <div class="bm-shell ${R===`battle`?`is-battle-mode`:``} ${R===`result`?`is-result-mode`:``} ${h?`is-victory-result`:``} ${R===`result`&&!h?`is-defeat-result`:``}">
        ${R!==`battle`&&R!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${A(l)}</h2>
                  <span class="bm-header-sub">${A(u)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`:``}
        ${d?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${Object.entries(Fe).map(([e,t])=>`
                  <button type="button" class="bm-tab ${z===e?`is-active`:``}"
                    data-bm-act="switch-tab" data-tab="${e}" aria-pressed="${z===e}">${t}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${R===`battle`?`is-battle-stage`:``}">
          ${f}
        </div>
        <div class="bm-toast" role="status" ${Y?``:`hidden`}>${Y?A(Y):``}</div>
      </div>`;let g=I.querySelector(`.bm-help-slot`);g&&g.replaceChildren(M(`tide_arena`)),R!==`battle`&&mt(),xt(),R===`result`&&q?.winner===`player`&&Ze()},xt=()=>{I.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),I.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.bmAct;if(n===`preview-card`){let t=e.dataset.speciesId;if(t){let e=_(t);Q(`click`),m({speciesId:t,artworkSpeciesId:e?.visualSpeciesId,keywords:h(t)})}}else if(n===`inspect-rival-boat`){let{selected:e}=ct(),n=K??e;if(n){let e=r({regionId:n.regionId,rivalName:n.name,isBoss:n.kind===`ocean_boss`,boatHp:n.enemyBoatHp??30});Q(`click`),t({side:`enemy`,boatName:e.boatName,captainName:n.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(n===`inspect-player-boat`){let e=g(F.getProgress?.()?.boat);Q(`click`),t({side:`player`,boatName:e.boatName,captainName:`Captain`,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}else if(n===`select-deck-slot`){let t=Number(e.dataset.slotIdx);if(t===0||t===1||t===2){let n=F.getProgress?.();if(n)oe(n,t),F.onSaveProgress?.();else{let n=e.dataset.profileId??`deck_${t+1}`;F.setActiveDeckProfile?.(n)}Q(`tab`),$()}}else if(n===`bounce-chest`){e.classList.remove(`is-tapped`),e.offsetWidth,e.classList.add(`is-tapped`);try{F.audio?.playChestEvent?.(`open`)}catch{}}else if(n===`close-modal`)wt.close();else if(n===`switch-tab`){let t=e.dataset.tab;if(!Object.hasOwn(Fe,t))return;t!==z&&(Q(`tab`),z=t,B=null,$())}else if(n===`select-encounter`){let t=e.dataset.encId;t&&t!==B&&(Q(`click`),B=t,$())}else if(n===`auto-counter`){let{selected:e}=ct();if(!e)return;let t=We(et(),e.teamIds);t.length>0&&(F.setActiveDeckIds(t),F.onSaveProgress?.(),Q(`click`),$e(`16-CARD DECK AUTO-BUILT`),$())}else if(n===`edit-deck`){if(Q(`tab`),F.onOpenCardBookTeam){F.onOpenCardBookTeam();return}}else if(n===`find-warden`){let t=e.dataset.wardenRegion;if(!t)return;if(Q(`click`),F.onFindWardenOnMap){F.onFindWardenOnMap(t);return}let n=y(t),r=me.find(e=>e.regionId===t);n&&$e(`Sail to ${n.islandName} in ${r?.regionName??t}`)}else if(n===`warden-smart-auto`){let e=H?Ne[H]:`balanced`;dt(e),Q(`click`),$e(`DECK OPTIMIZED!`),$()}else if(n===`borrow-harken-deck`){if(!H)return;let e=O(H);Q(`click`),q=null,bt(e.deckIds)}else if(n===`claim-anglers-pass`){if(!H)return;let e=F.getProgress?.();if(!e||!te(e,H).canClaim)return;he(e,H,{viaAnglersPass:!0}),F.onSaveProgress?.(),U?.onCrestEarned?.(H,!0);try{let e=F.audio;e?.playUpgradeChime?e.playUpgradeChime():Q(`click`)}catch{}let t=y(H);$e(`${t?t.crestName.toUpperCase():`GATE KEY`} EARNED!`),R=`briefing`,q=null,$()}else if(n===`open-research-quests`){let e=U?.onOpenResearchQuests;if(!e)return;Q(`click`),wt.close(),e()}else if(n===`back-to-briefing`)Q(`tab`),R=`briefing`,q=null,$();else if(n===`quick-fight`){let t=e.dataset.encId,{activeList:n,defeated:r}=ct(),i=n.find(e=>e.id===t);if(i&&nt(i.regionId)){if(z===`champions`&&rt(i,r))return;Q(`click`),K=i,q=null,bt()}}else if(n===`launch-battle`||n===`retry-battle`)Q(`click`),q=null,bt();else if(n===`next-boss`&&K?.kind===`ocean_boss`){let e=K.bossTier??1;if(e>=3||!Z?.tierAdvanced)return;K=N(K.regionId,e+1),R=`briefing`,q=null,$()}else n===`back-to-hub`&&(Q(`tab`),V=!1,K=null,R=`hub`,q=null,$())})})},St=e=>{e.target===I&&R!==`battle`&&wt.close()};I.addEventListener(`click`,St);let Ct=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!I.inert&&L&&R!==`battle`&&wt.close()};window.addEventListener(`keydown`,Ct);let wt={open(e){e===`deck`&&F.onOpenCardBookTeam?F.onOpenCardBookTeam():(L=!0,V=!1,H=null,U=null,W=!1,G=!1,R=`hub`,z=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,B=null,K=null,q=null,I.hidden=!1,Q(`open`),$())},openDirectEncounter(e){let t=x(e.id)??null;L=!0,V=!0,H=t?.region??null,U=null,G=!1,W=t?ft()&&!Ge:!1,K=e,q=null,R=`briefing`,I.hidden=!1,Q(`open`),$()},openWardenChallenge(e,t){let n=y(e),r=(n?me.find(e=>e.id===n.encounterId):void 0)??me.find(t=>t.regionId===e);if(!r)return;let i=ft();L=!0,V=!0,H=e,U=t??null,W=i&&!Ge,G=!1,K=r,q=null,Z=void 0,R=`briefing`,I.hidden=!1,Q(`open`),$()},close(){L&&(L=!1,H=null,U=null,W=!1,G=!1,X!==null&&(window.clearTimeout(X),X=null),Y=null,s(),Xe(),Ye(),Qe(),I.hidden=!0,I.innerHTML=``,Q(`close`),F.onClose?.())},setPaused(e){I.inert=e,Ke?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return L},refresh(){L&&R!==`battle`&&$()},destroy(){Xe(),Ye(),Qe(),s(),X!==null&&(window.clearTimeout(X),X=null),Y=null,I.removeEventListener(`click`,St),window.removeEventListener(`keydown`,Ct),I.remove()}};return wt}export{We as buildAutoCounterDeckIds,I as createBattleModal};