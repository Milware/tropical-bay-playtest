import{_ as e,a as t,b as n,c as r,f as i,g as a,h as o,i as s,l as c,n as l,o as u,r as d,s as f,t as p,u as m,v as h,y as g}from"./battle-ui-B1D6v3Qe.js";import{Ao as _,Bo as v,Fo as y,Ho as ee,Il as b,Ka as x,Ko as S,Nl as C,Po as te,So as w,Uo as T,cc as ne,d as E,do as D,fc as O,jo as k,mo as A,pc as j,qa as re,sc as ie,uc as M}from"./island-Cl04VyV_.js";import{i as N}from"./tutorial-Cmr-8Zew.js";import{At as ae,C as oe,Ft as se,It as ce,Mt as le,Nt as P,Pt as ue,_ as de,jt as fe,k as pe,m as me,p as he,v as ge,w as _e}from"./index-maAJjDXz.js";import{o as ve,s as ye}from"./catalog-DcT-0LWd.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var be=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,xe=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,Se=new URL(new URL(`ring_gold_sapphire-CI7A5Er5.webp`,import.meta.url).href,``+import.meta.url).href,Ce=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,we=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,Te=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,Ee=new URL(new URL(`chest_coral_reef-Bou8-jQK.webp`,import.meta.url).href,``+import.meta.url).href,De=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,Oe=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,ke=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,Ae=new URL(new URL(`icon_gate_key_pop-BWjoN7IA.webp`,import.meta.url).href,``+import.meta.url).href,je=`Tap a fish to summon, drag ready fish onto foes or their boat!`,Me={amber:`AMBER WARDEN`,reef:`REEF WARDEN`,ocean:`OCEAN WARDEN`,fog:`FOG WARDEN`,strange:`LUMEN WARDEN`,rift:`RIFT WARDEN`},Ne={amber:`armored_wall`,reef:`venom_plague`,ocean:`armored_wall`,fog:`pearl_storm`,strange:`armored_wall`,rift:`venom_plague`},F={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function Pe(e){return F[e??`shallow`]??F.shallow}var Fe={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},Ie=new Intl.NumberFormat(`en-US`),Le=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var Re=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function ze(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to swap them into your deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function Be(e){return Ie.format(Math.max(0,Math.round(e)))}function Ve(e){return e===`shallows`?`shallow`:e}function He(e){switch(Ve(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function Ue(e){let t=Math.min(e.discoveredCount,e.requiredSpeciesCount),n=e.minRarity.toUpperCase();if(e.canClaim)return`${e.discoveredCount}/${e.requiredSpeciesCount} SPECIES AND 1 ${n}+ CAUGHT`;let r=e.hasQualifyingRarity?`1 ${n}+ CAUGHT`:`NEED 1 ${n}+ CATCH`;return`${t}/${e.requiredSpeciesCount} SPECIES AND ${r}`}function We(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return _(r).map(e=>n.get(e)??e)}function I(F){let Ie=F.container??document.body,I=document.createElement(`div`);I.className=`bm-backdrop`,I.hidden=!0,I.setAttribute(`role`,`dialog`),I.setAttribute(`aria-modal`,`true`),I.setAttribute(`aria-label`,`Tide Arena`),Ie.appendChild(I);let L=!1,R=`hub`,z=`champions`,B=null,V=!1,H=null,U=null,W=!1,Ge=!1,G=!1,K=null,q=null,Ke=null,qe=[],J=[],Y=null,X=null,Z,Je=[],Ye=()=>{for(;Je.length>0;)Je.pop()?.destroy()},Xe=()=>{for(let e of qe)e();qe=[];for(let e of J)window.clearTimeout(e);J=[]},Ze=()=>{Xe();let e=b(),t=e=>`+${Be(e)}`,n=F.audio,r=e=>{try{e()}catch{}},i=Array.from(I.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{J.push(window.setTimeout(()=>{I.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!I.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||J.push(window.setTimeout(()=>{I.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=I.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:J.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=I.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&qe.push(E(s,0,n,e?0:620,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,760))}let c=I.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&qe.push(E(c,0,n,e?0:480,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,900))}},Q=e=>{try{let t=F.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=F.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Qe=()=>{Ke&&=(Ke.destroy(),null)},$e=e=>{Y=e;let t=I.querySelector(`.bm-toast`);t&&(t.textContent=e,t.hidden=!1),X!==null&&window.clearTimeout(X),X=window.setTimeout(()=>{Y=null,X=null;let e=I.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2400)},et=()=>{let e=F.getBinder(),t=[];for(let n of e)try{t.push(D(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of P){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(D(e))}return n},tt=()=>{let e=et(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=F.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):v(s)&&i.push(w(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let e=_(lt());for(let t of e){if(i.length>=16)break;let e=n.get(t);e?i.push({...e,uid:`${e.uid}#${i.length}`}):i.push(w(t,`auto_${t}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=v(e.speciesId),r=v(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??A(t))-(e.power??A(e)):a}).slice(0,3),rawConfiguredCount:a}},nt=e=>{let t=Ve(e);if(t===`shallow`)return!0;let n=F.getProgress?.();return n?M(n,t).unlocked:F.getUnlockedRegions().map(Ve).includes(t)},rt=(e,t)=>{let n=O(e.id);if(!n||t.has(e.id))return null;let r=F.getProgress?.();return r&&ge(r,n.region)?null:n},it=()=>{let e=F.getArenaProgress().bossTierCleared??{},t=Le.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return ce(t,r)}),n=F.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):fe,bosses:t}},at=(e,t,n)=>e.kind===`trial`?F.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),ot=(e,t,n)=>!(!nt(e.regionId)||n===`champions`&&rt(e,t)),st=(e,t,n,r)=>{if(e.length===0)return null;let i=e.filter(e=>ot(e,t,r)),a=i.find(e=>!at(e,t,n));if(a)return a;if(i.length>0)return i[i.length-1];let o=e.filter(e=>nt(e.regionId));return o.length>0?o[o.length-1]:e[0]},ct=()=>{let e=F.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=it(),a={champions:r,bosses:i,duelists:le,trial:[se(Math.floor(Date.now()/864e5))]}[z],o=a.find(e=>e.id===B)??null;return o||(o=st(a,t,n,z),B=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},lt=()=>{let e=new Set,t=t=>{t&&v(t)&&e.add(t)};for(let e of F.getBinder())t(e.speciesId);let n=F.getProgress?.();if(n?.bestiary)for(let[e,r]of Object.entries(n.bestiary)){if(!r||r.count<=0)continue;let n=Number(e);Number.isInteger(n)&&ye[n]?t(ye[n].id):t(e)}for(let e of n?.basket??[]){let n=ye[e.kind];n&&t(n.id)}let r=[...n?.boat?[n.boat]:[],...Array.isArray(n?.harbor?.reserve)?n.harbor.reserve:[]];for(let e of r)for(let n of e.cargo??[]){let e=ye[n.kind];e&&t(e.id)}return Array.from(e)},ut=e=>{let t=new Map;for(let e of F.getBinder())e.speciesId&&!t.has(e.speciesId)&&t.set(e.speciesId,e.uid);return e.map(e=>t.get(e)??e)},dt=e=>{let t=lt(),n=k(t,e),r=ut(n);if(F.setActiveDeckIds(r),F.getActiveDeckIds().length<16){let t=F.getBinder().map(e=>e.speciesId).filter(Boolean),n=k(t,e),r=ut(n);F.setActiveDeckIds(r)}return F.onSaveProgress?.(),n},ft=()=>{let e=F.getActiveDeckIds(),t=new Map;for(let e of F.getBinder())t.set(e.uid,e.speciesId);let n=[];for(let r of e){let e=t.get(r);if(e&&v(e)){n.push(e);continue}let i=r.replace(/^(master_|card_)/,``);v(i)&&n.push(i)}if(e.length===16&&n.length===16&&ee(n,{allowStarterLoaners:!0}).valid)return!1;let r=_(lt());if(F.setActiveDeckIds(ut(r)),F.getActiveDeckIds().length<16){let e=F.getBinder().map(e=>e.speciesId).filter(Boolean),t=_(e);F.setActiveDeckIds(ut(t))}return F.onSaveProgress?.(),!0},pt=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=v(e[0]),r=v(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=v(e),r=n?.name??ve[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${C(e)}"
            aria-label="${C(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${C(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},mt=()=>{I.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=v(t),r=x({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??ve[t]?.name??t,rarity:n?.rarity??ve[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=re(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});r.coinValue<=0&&(o.coinWrap.hidden=!0,o.coinWrap.style.display=`none`),Je.push(o),e.replaceChildren(o.root)})},ht=()=>{let e=F.getProgress?.();if(e){let t=me(e),n=he(e);return t.map((e,t)=>{let r=t===n;return`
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
            data-profile-id="${C(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)},gt=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r,secondaryCtaHtml:i,extraActionsHtml:a,hideHarkenTip:o}=e,s=lt(),c=te(t),l=y(t,s),u=ze(c,l),d=ht(),f=i??`<div class="bm-edit-deck-wrap">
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
            <span class="bm-strategy-badge" data-strategy-id="${C(c.id)}">${C(c.label)}</span>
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
                <p class="bm-harken-tip-text">${C(u.text)}</p>
              </div>`}

        <div class="bm-v11-panorama" ${n?`id="bm-player-deck-strip"`:``} aria-label="Swipeable gallery of your 16-card deck">
          ${pt(t)}
        </div>

        <div class="bm-dual-cta-row">
          ${f}
          ${r}
        </div>
        ${a??``}
      </section>`},_t=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:i}=ct();if(!t)return``;let{deckSpeciesIds:a}=tt(),o=t.deckIds&&t.deckIds.length>0?t.deckIds:_(t.teamIds),s=t.teamIds[0]??o[0]??`striped_bream`,l=nt(t.regionId),d=t.kind===`ocean_boss`&&!!t.bossSpeciesId,p=at(t,n,i),g=t.enemyBoatHp??30,v=h({regionId:t.regionId,rivalName:t.name,isBoss:d,boatHp:g}),y=c(t.regionId,t.tier),ee=d&&t.bossSpeciesId?r(t.bossSpeciesId):m(t.regionId),b=d&&t.bossSpeciesId?f(t.bossSpeciesId).url:u[y],x=e.indexOf(t),S=t=>{if(e.length<2)return``;let n=e[(x+t+e.length)%e.length];return`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${C(n.id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`},te=p&&(F.getArenaProgress().dailyPaidWinsCount??0)>=3,w=p?t.rewards.rematchCoins:t.rewards.firstWinCoins,T=p?0:t.rewards.freeBoosterPacks??0,ne=He(t.rewards.freeBoosterRegion??t.regionId),E=p?void 0:t.rewards.chestTier,D=E?`${E.toUpperCase()} CHEST`:``,k=z===`champions`?O(t.id)??null:null,A=z===`champions`?rt(t,n):null,j=A?`<button type="button" class="bm-cta-find-warden-btn" id="bm-hero-battle-btn" data-bm-act="find-warden" data-warden-region="${C(A.region)}">
          FIND AT ${C(A.islandName.toUpperCase())}
        </button>`:l?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${C(t.id)}">
            ${p?`REMATCH!`:`BATTLE!`}
          </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
            UNLOCK ${C(t.regionName.toUpperCase())}
          </button>`,re=t.rewards.freeBoosterRegion??t.regionId,ie=d?`OCEAN BOSS TIER ${t.bossTier??1}`:z===`duelists`?`SEA DUELIST`:t.kind===`trial`?`DAILY TIDE TRIAL`:k?Me[k.region]:`${ne} CHAMPION`,M=t.kind===`trial`&&t.modifierId?ue.find(e=>e.id===t.modifierId):void 0,N=M?.ruleDesc??(t.kind===`trial`?t.tip:void 0),ae=t.kind===`trial`?M?`DAILY RULE: ${M.name.toUpperCase()}`:`DAILY TIDE TRIAL`:t.regionName.toUpperCase();return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${S(-1)}
        <span class="bm-region-plaque">${C(ae)}</span>
        ${S(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${C(t.id)}">
        ${N?`<div class="bm-trial-rule-callout">${C(N)}</div>`:``}
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${C(t.name)}, ${v.hp} HP"
          >
            <div class="bm-hub-rival-medallion${d?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${ee}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${b}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${be}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${v.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${C(t.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${C(ie)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${C(s)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${C(s)}"></div>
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
            ${E?`<div class="bm-loot-item is-chest" data-chest-tier="${C(E)}">
                    <img class="bm-loot-chest-img" src="${Ee}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${C(D)}</b>
                  </div>`:``}
            ${T>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Pe(re)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${T}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${De}" alt="" draggable="false" />
              <b class="bm-loot-qty">${te?`CAP 3/3`:Be(w)}</b>
            </div>
            ${!p&&t.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${Oe}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${t.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${gt({deckSpeciesIds:a,isHub:!0,primaryCtaHtml:j})}`},vt=()=>{let e=K;if(!e)return``;let{deckSpeciesIds:t}=tt(),n=e.kind===`ocean_boss`&&e.bossSpeciesId,i=H?j(H)??null:null,a=F.getProgress?.(),o=F.getArenaProgress(),s=o.defeatedEncounterIds?.includes(e.id),l=s&&(o.dailyPaidWinsCount??0)>=3,d=s?e.rewards.rematchCoins:e.rewards.firstWinCoins,p=s?0:e.rewards.freeBoosterPacks??0,g=e.rewards.freeBoosterRegion??e.regionId,_=s?void 0:e.rewards.chestTier,v=_?`${_.toUpperCase()} CHEST`:``,y=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,ee=e.enemyBoatHp??30,b=h({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:ee}),x=c(e.regionId,e.tier),S=n?r(n):m(e.regionId),te=n?f(n).url:u[x],w=i&&a?ge(a,i.region):!!s,T=i&&a?de(a,i.region):0,E=!!(i&&!w&&T>=1),D=i?ne(i.region):null,O=i&&a?ie(a,i.region):null,k=!!(i&&!w&&T>=2&&O),A=!!(i?.hasResearchQuests&&U?.onOpenResearchQuests),re=i?`<button type="button" class="bm-cta-battle-btn" id="bm-warden-challenge-btn" data-bm-act="launch-battle">CHALLENGE!</button>`:`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${n?`CHALLENGE!`:`BATTLE!`}</button>`,M=i?`<button type="button" class="bm-cta-smart-btn" id="bm-warden-smart-auto-btn" data-bm-act="warden-smart-auto">SMART AUTO DECK</button>`:void 0,N=A?`<button type="button" class="bm-warden-research-btn" id="bm-warden-research-btn" data-bm-act="open-research-quests">RESEARCH QUESTS</button>`:``,ae=i?i.islandName.toUpperCase():n?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`,oe=E&&D?`<div class="bm-warden-assist-card" data-warden-losses="${T}">
          <div class="bm-warden-harken-row">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${Se}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${xe}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-warden-assist-copy">
              <span class="bm-warden-assist-label">HARKEN'S COUNTER DECK</span>
              <p class="bm-warden-assist-tip">${C(D.tip)}</p>
            </div>
          </div>
          <button type="button" class="bm-warden-harken-btn" id="bm-borrow-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>
          ${k&&O?`<div class="bm-warden-assist-divider" aria-hidden="true"></div>
                <div class="bm-warden-pass-block">
                  <span class="bm-warden-pass-title">ANGLER'S PASS</span>
                  <p class="bm-warden-pass-status">${C(Ue(O))}</p>
                  <button
                    type="button"
                    class="bm-warden-pass-btn ${O.canClaim?`is-ready`:`is-locked`}"
                    id="bm-prove-mastery-btn"
                    data-bm-act="claim-anglers-pass"
                    ${O.canClaim?``:`disabled`}
                  >PROVE ANGLER MASTERY</button>
                </div>`:``}
        </div>`:``;return`
      <section class="bm-hero-stage is-briefing is-option-c${i?` is-warden`:``}" data-warden-region="${i?C(i.region):``}">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${n?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${S}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${te}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${be}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${b.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${C(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${C(ae)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${C(y)}">
              <div class="bm-signature-v11-mount" data-v11-species="${C(y)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${i&&W?`<p class="bm-warden-intro-tip">${C(je)}</p>`:``}
        ${n&&e.bossTrait?`<div class="bm-trait">
          <strong>${C(e.bossTrait.name.toUpperCase())}</strong>
          <span>${C(e.bossTrait.desc)}</span>
          ${o.unlockedApexBosses?.includes(n)?``:`<span class="bm-trait-unseal">WIN TO UNSEAL APEX FOR FISHING!</span>`}
        </div>`:``}

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${s?`REMATCH REWARDS`:i?`GATE KEY & REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${i?`<div class="bm-loot-item is-crest${w?` is-earned`:``}">
                    <img class="bm-loot-crest-img" src="${Ae}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${C(w?`KEY EARNED`:i.crestName.toUpperCase())}</b>
                  </div>`:``}
            ${_?`<div class="bm-loot-item is-chest" data-chest-tier="${C(_)}">
                    <img class="bm-loot-chest-img" src="${Ee}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${C(v)}</b>
                  </div>`:``}
            ${p>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Pe(g)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${p}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${De}" alt="" draggable="false" />
              <b class="bm-loot-qty">${l?`CAP 3/3`:Be(d)}</b>
            </div>
            ${!s&&e.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${Oe}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${e.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
        ${oe}
      </section>

      ${gt({deckSpeciesIds:t,isHub:!1,primaryCtaHtml:re,secondaryCtaHtml:M,extraActionsHtml:N,hideHarkenTip:E})}`},yt=()=>{let e=q,n=K;if(!e||!n)return``;let i=e.winner===`player`,a=Math.max(0,e.playerBoatHp??0),o=Math.max(1,e.playerBoatMaxHp??30),s=Math.max(0,e.rivalBoatHp??0),h=Math.max(1,e.rivalBoatMaxHp??30),g=Math.round(a/o*100),_=Math.round(s/h*100),v=i&&n.kind===`ocean_boss`&&n.bossTier&&n.bossTier<3&&Z?.tierAdvanced,y=Z?.overkillCoins??0,ee=y>0,b=Z?.boosterPacksGranted??0,x=n.kind===`ocean_boss`&&!!n.bossSpeciesId,te=c(n.regionId,n.tier),w=x&&n.bossSpeciesId?r(n.bossSpeciesId):m(n.regionId),E=x&&n.bossSpeciesId?f(n.bossSpeciesId).url:u[te],D=i?l:p,O=(e,r)=>{let i=e===`player`,c=i?a:s,l=i?o:h,u=i?g:_,f=i?t:w,p=i?d:E,m=i?`YOU`:n.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${r?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&x?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${f}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${p}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${C(m)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-u)}% 0 0)"></span>
            <strong>${c}/${l} HP</strong>
          </div>
        </div>`},k=()=>{let e=F.getArenaProgress(),t=e.arenaStars??0,r=new Set(e.completedChallengeIdsByEncounter?.[n.id]??[]),i=new Set(Z?.newChallenges??[]),a=Z?.starsGained??0,o=Math.max(0,(Z?.coinsGranted??0)-y),s=Z?.apexBaitGranted??0,c=Z?.newMilestones?.[Z.newMilestones.length-1]??null,u=c?ae.find(e=>e.title===c)??null:null,d=new Set(e.claimedStarMilestones??[]),f=ae.find(e=>!d.has(e.starsRequired))??null,p=!!(u||c),m=(u??f??ae[ae.length-1])?.starsRequired??24,h=Math.max(0,t-a),g=Math.min(p?92:100,Math.round(h/Math.max(1,m)*100)),_=p?100:Math.min(100,Math.round(t/Math.max(1,m)*100)),x=Math.max(0,m-t),S=(c??(f?f.title:`SOVEREIGN MASTER`)).toUpperCase(),te=p||!f?we:Te,w=p?`<span class="bm-vic-road-count">${m}/${m}</span><img class="bm-vic-mini-star" src="${Ce}" alt="" /><span>UNLOCKED!</span>`:f?`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${Ce}" alt="" /><span>${x} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${Ce}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,T=n.challenges.slice(0,3),ne=T.length===3?1:-1,E=T.map((e,t)=>{let n=i.has(e.id),a=n||r.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===ne?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,n?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${Ce}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${C(e.label.toUpperCase())}</span>
            </div>`}).join(``),D=[];if((o>0||b===0&&s===0&&!Z?.rematchCapReached)&&D.push({key:`coins`,rarity:`gold`,imgUrl:De,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:Z?.firstClear?`FIRST CLEAR COINS`:`COINS`}),b>0){let e=u?.freeBoosterRegion??n.regionId;D.push({key:`pack`,rarity:`cyan`,imgUrl:Pe(e),imgKind:`pack`,valueHtml:`<b>+${b} ${b===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&D.push({key:`bait`,rarity:`violet`,imgUrl:Oe,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),ee&&D.push({key:`overkill`,rarity:`gold`,imgUrl:De,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${y}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`});let O=D;if(D.length===3){let e=D.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...D],[n]=t.splice(e,1);t.splice(1,0,n),O=t}}let k=O.map((e,t)=>{let n=O.length===3&&t===1,r=O.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:O.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${C(e.subLabel)}</span>
            </div>`}).join(``),A=[];if(H){let e=j(H);e&&G&&A.push(`${e.crestName.toUpperCase()} EARNED!`)}return Z?.unlockedBossSpeciesId&&A.push(`APEX UNSEALED FOR FISHING!`),Z?.tierAdvanced&&Z.bossTierNow&&A.push(`TIER ${Z.bossTierNow} CLEARED!`),Z?.rematchCapReached&&A.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${ke}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${l}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${C(`${n.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${T.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${E}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${Ce}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${O.length>0?`<div class="bm-vic-loot-fan count-${O.length}" aria-label="Victory Loot">${k}</div>`:``}

            <div class="bm-vic-chest-stage ${p?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${ke}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${C(S)}">
                <img class="bm-vic-chest-img" src="${te}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${C(S)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${_}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${_}" style="clip-path:inset(0 ${Math.max(0,100-g)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${w}</strong>
              </div>
            </div>

            ${A.length>0?`<div class="bm-vic-callout-row">${A.map(e=>`<span class="bm-vic-callout">${C(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${v?`next-boss`:V?`close-modal`:`back-to-hub`}">${v?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(i)return k();let A=O(`rival`,!0),re=O(`player`,!1),M=F.getProgress?.(),N=H?j(H)??null:null,oe=N&&M?ge(M,N.region):!1,se=N&&M?de(M,N.region):0,ce=!!(N&&!oe&&se>=1),le=N?ne(N.region):null,P=N&&M?ie(M,N.region):null,ue=!!(N&&!oe&&se>=2&&P),fe=ce?`HARKEN'S COUNTER DECK`:`CAPTAIN'S TIP`,pe=ce&&le?le.tip:n.tip||`Use Guard to keep attackers away from your boat.`;return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${D}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${C(n.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${A}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${S.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${re}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${Re}" alt="" />
            <b>${e.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${S.atk}" alt="" />
            <b>${e.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${T.bolt}" alt="" />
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
              <img class="bm-harken-ring" src="${Se}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${xe}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-captain-tip-copy">
              <span class="bm-captain-tip-label">${C(fe)}</span>
              <p>${C(pe)}</p>
            </div>
          </div>
          ${ue&&P?`<div class="bm-defeat-pass-note">
                  <span class="bm-defeat-pass-title">ANGLER'S PASS</span>
                  <span class="bm-defeat-pass-status">${C(Ue(P))}</span>
                </div>`:``}
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">${N?`RETRY`:`REMATCH!`}</button>
          ${ce?`<button type="button" class="bm-warden-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>`:``}
          ${ue&&P?`<button type="button" class="bm-warden-pass-btn ${P.canClaim?`is-ready`:`is-locked`}" data-bm-act="claim-anglers-pass"${P.canClaim?``:` disabled`}>PROVE ANGLER MASTERY</button>`:``}
          <div class="bm-result-secondary-row">
            ${N?`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="back-to-briefing">BRIEFING</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="close-modal">BACK TO ISLAND</button>`:`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${V?`close-modal`:`back-to-hub`}">${V?`SEA`:`ARENA`}</button>`}
          </div>
        </div>
      </section>`},bt=t=>{let n=K;if(!n)return;W&&(W=!1,Ge=!0),Y=null,X!==null&&(window.clearTimeout(X),X=null),Ye(),Qe(),R=`battle`,$();let r=I.querySelector(`.bm-battle-mount`);if(!r)return;let i=t&&t.length===16?t.map((e,t)=>w(e,`harken_loan_${t}_${e}`,{fixedRoll:.6,level:1})):tt().deckCards,a=e(F.getProgress?.()?.boat),o=h({regionId:n.regionId,rivalName:n.name,isBoss:n.kind===`ocean_boss`,boatHp:n.enemyBoatHp??30});Ke=new s(r,{devMode:!1,embedded:!0,encounter:n,playerTeam:i,playerBoatName:a.boatName,rivalBoatName:o.boatName,audio:F.audio,onComplete:e=>{let t=F.getProgress?.(),r=H,i=r&&t?ge(t,r):!1;q=e,Z=F.onEncounterComplete?.(e,n),r&&(e.winner===`player`?(t&&(_e(t,r),F.onSaveProgress?.()),G=!i,i||U?.onCrestEarned?.(r,!1)):(G=!1,t&&(oe(t,r),F.onSaveProgress?.())))},onClose:()=>{if(Qe(),q)R=`result`;else if(H)R=`briefing`;else if(V){wt.close();return}else R=`hub`;$()}})},$=()=>{if(Xe(),Ye(),!L)return;let{champions:e,bosses:t,selected:r,defeated:i,bossTiers:a}=ct(),o=e.filter(e=>i.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=H?j(H)??null:null,l=R===`battle`?K?.name??`TIDE ARENA`:R===`briefing`?c?Me[c.region]:K?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:R===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,u=R===`hub`?z===`trial`||z===`duelists`?Fe[z].toUpperCase():z===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:c?c.islandName.toUpperCase():K?.regionName.toUpperCase()??`HARBOR DOCK`,d=R===`hub`&&!V,f=``;f=R===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:R===`briefing`?vt():R===`result`?yt():_t();let p=R===`hub`?r:K,m=R===`result`?q?.winner===`rival`:p?.kind===`ocean_boss`;p&&I.style.setProperty(`--bm-region-bg`,`url('${n(p.regionId,m)}')`);let h=R===`result`&&q?.winner===`player`;I.innerHTML=`
      <div class="bm-shell ${R===`battle`?`is-battle-mode`:``} ${R===`result`?`is-result-mode`:``} ${h?`is-victory-result`:``} ${R===`result`&&!h?`is-defeat-result`:``}">
        ${R!==`battle`&&R!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${C(l)}</h2>
                  <span class="bm-header-sub">${C(u)}</span>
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
        <div class="bm-toast" role="status" ${Y?``:`hidden`}>${Y?C(Y):``}</div>
      </div>`;let g=I.querySelector(`.bm-help-slot`);g&&g.replaceChildren(N(`tide_arena`)),R!==`battle`&&mt(),xt(),R===`result`&&q?.winner===`player`&&Ze()},xt=()=>{I.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),I.querySelectorAll(`[data-bm-act]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.bmAct;if(n===`preview-card`){let e=t.dataset.speciesId;if(e){let t=v(e);Q(`click`),a({speciesId:e,artworkSpeciesId:t?.visualSpeciesId,keywords:g(e)})}}else if(n===`inspect-rival-boat`){let{selected:e}=ct(),t=K??e;if(t){let e=h({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Q(`click`),o({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(n===`inspect-player-boat`){let t=e(F.getProgress?.()?.boat);Q(`click`),o({side:`player`,boatName:t.boatName,captainName:`Captain`,hp:t.hp,maxHp:t.hp,summary:t.summary,extraNote:t.tacticalTip})}else if(n===`select-deck-slot`){let e=Number(t.dataset.slotIdx);if(e===0||e===1||e===2){let n=F.getProgress?.();if(n)pe(n,e),F.onSaveProgress?.();else{let n=t.dataset.profileId??`deck_${e+1}`;F.setActiveDeckProfile?.(n)}Q(`tab`),$()}}else if(n===`bounce-chest`){t.classList.remove(`is-tapped`),t.offsetWidth,t.classList.add(`is-tapped`);try{F.audio?.playChestEvent?.(`open`)}catch{}}else if(n===`close-modal`)wt.close();else if(n===`switch-tab`){let e=t.dataset.tab;if(!Object.hasOwn(Fe,e))return;e!==z&&(Q(`tab`),z=e,B=null,$())}else if(n===`select-encounter`){let e=t.dataset.encId;e&&e!==B&&(Q(`click`),B=e,$())}else if(n===`auto-counter`){let{selected:e}=ct();if(!e)return;let t=We(et(),e.teamIds);t.length>0&&(F.setActiveDeckIds(t),F.onSaveProgress?.(),Q(`click`),$e(`16-CARD DECK AUTO-BUILT`),$())}else if(n===`edit-deck`){if(Q(`tab`),F.onOpenCardBookTeam){F.onOpenCardBookTeam();return}}else if(n===`find-warden`){let e=t.dataset.wardenRegion;if(!e)return;if(Q(`click`),F.onFindWardenOnMap){F.onFindWardenOnMap(e);return}let n=j(e),r=fe.find(t=>t.regionId===e);n&&$e(`Sail to ${n.islandName} in ${r?.regionName??e}`)}else if(n===`warden-smart-auto`){let e=H?Ne[H]:`balanced`;dt(e),Q(`click`),$e(`DECK OPTIMIZED!`),$()}else if(n===`borrow-harken-deck`){if(!H)return;let e=ne(H);Q(`click`),q=null,bt(e.deckIds)}else if(n===`claim-anglers-pass`){if(!H)return;let e=F.getProgress?.();if(!e||!ie(e,H).canClaim)return;_e(e,H,{viaAnglersPass:!0}),F.onSaveProgress?.(),U?.onCrestEarned?.(H,!0);try{let e=F.audio;e?.playUpgradeChime?e.playUpgradeChime():Q(`click`)}catch{}let t=j(H);$e(`${t?t.crestName.toUpperCase():`GATE KEY`} EARNED!`),R=`briefing`,q=null,$()}else if(n===`open-research-quests`){let e=U?.onOpenResearchQuests;if(!e)return;Q(`click`),wt.close(),e()}else if(n===`back-to-briefing`)Q(`tab`),R=`briefing`,q=null,$();else if(n===`quick-fight`){let e=t.dataset.encId,{activeList:n,defeated:r}=ct(),i=n.find(t=>t.id===e);if(i&&nt(i.regionId)){if(z===`champions`&&rt(i,r))return;Q(`click`),K=i,q=null,bt()}}else if(n===`launch-battle`||n===`retry-battle`)Q(`click`),q=null,bt();else if(n===`next-boss`&&K?.kind===`ocean_boss`){let e=K.bossTier??1;if(e>=3||!Z?.tierAdvanced)return;K=ce(K.regionId,e+1),R=`briefing`,q=null,$()}else n===`back-to-hub`&&(Q(`tab`),V=!1,K=null,R=`hub`,q=null,$())})})},St=e=>{e.target===I&&R!==`battle`&&wt.close()};I.addEventListener(`click`,St);let Ct=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!I.inert&&L&&R!==`battle`&&wt.close()};window.addEventListener(`keydown`,Ct);let wt={open(e){e===`deck`&&F.onOpenCardBookTeam?F.onOpenCardBookTeam():(L=!0,V=!1,H=null,U=null,W=!1,G=!1,R=`hub`,z=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,B=null,K=null,q=null,I.hidden=!1,Q(`open`),$())},openDirectEncounter(e){let t=O(e.id)??null;L=!0,V=!0,H=t?.region??null,U=null,G=!1,W=t?ft()&&!Ge:!1,K=e,q=null,R=`briefing`,I.hidden=!1,Q(`open`),$()},openWardenChallenge(e,t){let n=j(e),r=(n?fe.find(e=>e.id===n.encounterId):void 0)??fe.find(t=>t.regionId===e);if(!r)return;let i=ft();L=!0,V=!0,H=e,U=t??null,W=i&&!Ge,G=!1,K=r,q=null,Z=void 0,R=`briefing`,I.hidden=!1,Q(`open`),$()},close(){L&&(L=!1,H=null,U=null,W=!1,G=!1,X!==null&&(window.clearTimeout(X),X=null),Y=null,i(),Xe(),Ye(),Qe(),I.hidden=!0,I.innerHTML=``,Q(`close`),F.onClose?.())},setPaused(e){I.inert=e,Ke?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return L},refresh(){L&&R!==`battle`&&$()},destroy(){Xe(),Ye(),Qe(),i(),X!==null&&(window.clearTimeout(X),X=null),Y=null,I.removeEventListener(`click`,St),window.removeEventListener(`keydown`,Ct),I.remove()}};return wt}export{We as buildAutoCounterDeckIds,I as createBattleModal};