import{S as e,_ as t,a as n,b as r,c as i,i as a,l as o,m as s,n as c,o as l,r as u,s as d,t as f,u as p,v as m,x as h,y as g}from"./battle-ui-wmcu6D0O.js";import{Bo as _,El as v,Ha as y,Io as ee,Lo as te,Oo as b,Po as x,To as S,Ua as C,ac as w,d as T,ec as ne,kl as E,ko as D,oc as O,rc as k,so as re,tc as A,uo as ie,vo as j,wo as M}from"./island-CC_6_xuL.js";import{i as N}from"./tutorial-BFf_96_x.js";import{At as ae,Dt as P,E as oe,Et as se,Mt as ce,Ot as F,b as le,d as ue,f as de,g as fe,h as pe,jt as me,kt as he,x as ge}from"./index-DaeaTrR4.js";import{o as _e,s as ve}from"./catalog-DvvKKplT.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var ye=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,be=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,xe=new URL(new URL(`ring_gold_sapphire-CI7A5Er5.webp`,import.meta.url).href,``+import.meta.url).href,Se=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,Ce=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,we=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,Te=new URL(new URL(`chest_coral_reef-Bou8-jQK.webp`,import.meta.url).href,``+import.meta.url).href,Ee=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,De=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,Oe=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,ke=new URL(new URL(`icon_gate_key_pop-BWjoN7IA.webp`,import.meta.url).href,``+import.meta.url).href,Ae=`Tap a fish to summon, drag ready fish onto foes or their boat!`,je={amber:`AMBER WARDEN`,reef:`REEF WARDEN`,ocean:`OCEAN WARDEN`,fog:`FOG WARDEN`,strange:`LUMEN WARDEN`,rift:`RIFT WARDEN`},Me={amber:`armored_wall`,reef:`venom_plague`,ocean:`armored_wall`,fog:`pearl_storm`,strange:`armored_wall`,rift:`venom_plague`},I={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function Ne(e){return I[e??`shallow`]??I.shallow}var Pe={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},Fe=new Intl.NumberFormat(`en-US`),Ie=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var Le=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function Re(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to swap them into your deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function ze(e){return Fe.format(Math.max(0,Math.round(e)))}function Be(e){return e===`shallows`?`shallow`:e}function Ve(e){switch(Be(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function He(e){let t=Math.min(e.discoveredCount,e.requiredSpeciesCount),n=e.minRarity.toUpperCase();if(e.canClaim)return`${e.discoveredCount}/${e.requiredSpeciesCount} SPECIES AND 1 ${n}+ CAUGHT`;let r=e.hasQualifyingRarity?`1 ${n}+ CAUGHT`:`NEED 1 ${n}+ CATCH`;return`${t}/${e.requiredSpeciesCount} SPECIES AND ${r}`}function Ue(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return M(r).map(e=>n.get(e)??e)}function L(I){let Fe=I.container??document.body,L=document.createElement(`div`);L.className=`bm-backdrop`,L.hidden=!0,L.setAttribute(`role`,`dialog`),L.setAttribute(`aria-modal`,`true`),L.setAttribute(`aria-label`,`Tide Arena`),Fe.appendChild(L);let R=!1,z=`hub`,B=`champions`,We=null,V=!1,H=null,U=null,W=!1,Ge=!1,G=!1,K=null,q=null,Ke=null,qe=[],J=[],Y=null,X=null,Z,Je=[],Ye=()=>{for(;Je.length>0;)Je.pop()?.destroy()},Xe=()=>{for(let e of qe)e();qe=[];for(let e of J)window.clearTimeout(e);J=[]},Ze=()=>{Xe();let e=E(),t=e=>`+${ze(e)}`,n=I.audio,r=e=>{try{e()}catch{}},i=Array.from(L.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{J.push(window.setTimeout(()=>{L.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!L.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||J.push(window.setTimeout(()=>{L.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=L.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:J.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=L.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&qe.push(T(s,0,n,e?0:620,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,760))}let c=L.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&qe.push(T(c,0,n,e?0:480,{format:t,container:r}))};e?i():J.push(window.setTimeout(i,900))}},Q=e=>{try{let t=I.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=I.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Qe=()=>{Ke&&=(Ke.destroy(),null)},$e=e=>{Y=e;let t=L.querySelector(`.bm-toast`);t&&(t.textContent=e,t.hidden=!1),X!==null&&window.clearTimeout(X),X=window.setTimeout(()=>{Y=null,X=null;let e=L.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2400)},et=()=>{let e=I.getBinder(),t=[];for(let n of e)try{t.push(re(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of he){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(re(e))}return n},tt=()=>{let e=et(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=I.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):x(s)&&i.push(j(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let e=M(lt());for(let t of e){if(i.length>=16)break;let e=n.get(t);e?i.push({...e,uid:`${e.uid}#${i.length}`}):i.push(j(t,`auto_${t}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=x(e.speciesId),r=x(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??ie(t))-(e.power??ie(e)):a}).slice(0,3),rawConfiguredCount:a}},nt=e=>{let t=Be(e);if(t===`shallow`)return!0;let n=I.getProgress?.();return n?k(n,t).unlocked:I.getUnlockedRegions().map(Be).includes(t)},rt=(e,t)=>{let n=w(e.id);if(!n||t.has(e.id))return null;let r=I.getProgress?.();return r&&fe(r,n.region)?null:n},it=()=>{let e=I.getArenaProgress().bossTierCleared??{},t=Ie.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return ce(t,r)}),n=I.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):P,bosses:t}},at=(e,t,n)=>e.kind===`trial`?I.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),ot=(e,t,n)=>!(!nt(e.regionId)||n===`champions`&&rt(e,t)),st=(e,t,n,r)=>{if(e.length===0)return null;let i=e.filter(e=>ot(e,t,r)),a=i.find(e=>!at(e,t,n));if(a)return a;if(i.length>0)return i[i.length-1];let o=e.filter(e=>nt(e.regionId));return o.length>0?o[o.length-1]:e[0]},ct=()=>{let e=I.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=it(),a={champions:r,bosses:i,duelists:F,trial:[me(Math.floor(Date.now()/864e5))]}[B],o=a.find(e=>e.id===We)??null;return o||(o=st(a,t,n,B),We=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},lt=()=>{let e=new Set,t=t=>{t&&x(t)&&e.add(t)};for(let e of I.getBinder())t(e.speciesId);let n=I.getProgress?.();if(n?.bestiary)for(let[e,r]of Object.entries(n.bestiary)){if(!r||r.count<=0)continue;let n=Number(e);Number.isInteger(n)&&ve[n]?t(ve[n].id):t(e)}for(let e of n?.basket??[]){let n=ve[e.kind];n&&t(n.id)}let r=[...n?.boat?[n.boat]:[],...Array.isArray(n?.harbor?.reserve)?n.harbor.reserve:[]];for(let e of r)for(let n of e.cargo??[]){let e=ve[n.kind];e&&t(e.id)}return Array.from(e)},ut=e=>{let t=new Map;for(let e of I.getBinder())e.speciesId&&!t.has(e.speciesId)&&t.set(e.speciesId,e.uid);return e.map(e=>t.get(e)??e)},dt=e=>{let t=lt(),n=S(t,e),r=ut(n);if(I.setActiveDeckIds(r),I.getActiveDeckIds().length<16){let t=I.getBinder().map(e=>e.speciesId).filter(Boolean),n=S(t,e),r=ut(n);I.setActiveDeckIds(r)}return I.onSaveProgress?.(),n},ft=()=>{let e=I.getActiveDeckIds(),t=new Map;for(let e of I.getBinder())t.set(e.uid,e.speciesId);let n=[];for(let r of e){let e=t.get(r);if(e&&x(e)){n.push(e);continue}let i=r.replace(/^(master_|card_)/,``);x(i)&&n.push(i)}if(e.length===16&&n.length===16&&ee(n,{allowStarterLoaners:!0}).valid)return!1;let r=M(lt());if(I.setActiveDeckIds(ut(r)),I.getActiveDeckIds().length<16){let e=I.getBinder().map(e=>e.speciesId).filter(Boolean),t=M(e);I.setActiveDeckIds(ut(t))}return I.onSaveProgress?.(),!0},pt=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=x(e[0]),r=x(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=x(e),r=n?.name??_e[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${v(e)}"
            aria-label="${v(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${v(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},mt=()=>{L.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=x(t),r=y({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??_e[t]?.name??t,rarity:n?.rarity??_e[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=C(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});r.coinValue<=0&&(o.coinWrap.hidden=!0,o.coinWrap.style.display=`none`),Je.push(o),e.replaceChildren(o.root)})},ht=()=>{let e=I.getProgress?.();if(e){let t=de(e),n=ue(e);return t.map((e,t)=>{let r=t===n;return`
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
            data-profile-id="${v(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)},gt=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r,secondaryCtaHtml:i,extraActionsHtml:a,hideHarkenTip:o}=e,s=lt(),c=b(t),l=D(t,s),u=Re(c,l),d=ht(),f=i??`<div class="bm-edit-deck-wrap">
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
            <span class="bm-strategy-badge" data-strategy-id="${v(c.id)}">${v(c.label)}</span>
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
                <p class="bm-harken-tip-text">${v(u.text)}</p>
              </div>`}

        <div class="bm-v11-panorama" ${n?`id="bm-player-deck-strip"`:``} aria-label="Swipeable gallery of your 16-card deck">
          ${pt(t)}
        </div>

        <div class="bm-dual-cta-row">
          ${f}
          ${r}
        </div>
        ${a??``}
      </section>`},_t=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:a}=ct();if(!t)return``;let{deckSpeciesIds:s}=tt(),c=t.deckIds&&t.deckIds.length>0?t.deckIds:M(t.teamIds),u=t.teamIds[0]??c[0]??`striped_bream`,f=nt(t.regionId),m=t.kind===`ocean_boss`&&!!t.bossSpeciesId,h=at(t,n,a),g=t.enemyBoatHp??30,_=r({regionId:t.regionId,rivalName:t.name,isBoss:m,boatHp:g}),y=o(t.regionId,t.tier),ee=m&&t.bossSpeciesId?i(t.bossSpeciesId):p(t.regionId),te=m&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[y],b=e.indexOf(t),x=t=>{if(e.length<2)return``;let n=e[(b+t+e.length)%e.length];return`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${v(n.id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`},S=h&&(I.getArenaProgress().dailyPaidWinsCount??0)>=3,C=h?t.rewards.rematchCoins:t.rewards.firstWinCoins,T=h?0:t.rewards.freeBoosterPacks??0,ne=Ve(t.rewards.freeBoosterRegion??t.regionId),E=h?void 0:t.rewards.chestTier,D=E?`${E.toUpperCase()} CHEST`:``,O=B===`champions`?w(t.id)??null:null,k=B===`champions`?rt(t,n):null,re=k?`<button type="button" class="bm-cta-find-warden-btn" id="bm-hero-battle-btn" data-bm-act="find-warden" data-warden-region="${v(k.region)}">
          FIND AT ${v(k.islandName.toUpperCase())}
        </button>`:f?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${v(t.id)}">
            ${h?`REMATCH!`:`BATTLE!`}
          </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
            UNLOCK ${v(t.regionName.toUpperCase())}
          </button>`,A=t.rewards.freeBoosterRegion??t.regionId,ie=m?`OCEAN BOSS TIER ${t.bossTier??1}`:B===`duelists`?`SEA DUELIST`:t.kind===`trial`?`DAILY TIDE TRIAL`:O?je[O.region]:`${ne} CHAMPION`,j=t.kind===`trial`&&t.modifierId?ae.find(e=>e.id===t.modifierId):void 0,N=j?.ruleDesc??(t.kind===`trial`?t.tip:void 0),P=t.kind===`trial`?j?`DAILY RULE: ${j.name.toUpperCase()}`:`DAILY TIDE TRIAL`:t.regionName.toUpperCase();return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${x(-1)}
        <span class="bm-region-plaque">${v(P)}</span>
        ${x(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${v(t.id)}">
        ${N?`<div class="bm-trial-rule-callout">${v(N)}</div>`:``}
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${v(t.name)}, ${_.hp} HP"
          >
            <div class="bm-hub-rival-medallion${m?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${ee}" alt="" draggable="false" />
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
            <span class="bm-rival-nameplate">${v(t.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${v(ie)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${v(u)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${v(u)}"></div>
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
            ${E?`<div class="bm-loot-item is-chest" data-chest-tier="${v(E)}">
                    <img class="bm-loot-chest-img" src="${Te}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${v(D)}</b>
                  </div>`:``}
            ${T>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Ne(A)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${T}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Ee}" alt="" draggable="false" />
              <b class="bm-loot-qty">${S?`CAP 3/3`:ze(C)}</b>
            </div>
            ${!h&&t.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${t.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${gt({deckSpeciesIds:s,isHub:!0,primaryCtaHtml:re})}`},vt=()=>{let e=K;if(!e)return``;let{deckSpeciesIds:t}=tt(),n=e.kind===`ocean_boss`&&e.bossSpeciesId,a=H?O(H)??null:null,s=I.getProgress?.(),c=I.getArenaProgress(),u=c.defeatedEncounterIds?.includes(e.id),f=u&&(c.dailyPaidWinsCount??0)>=3,m=u?e.rewards.rematchCoins:e.rewards.firstWinCoins,h=u?0:e.rewards.freeBoosterPacks??0,g=e.rewards.freeBoosterRegion??e.regionId,_=u?void 0:e.rewards.chestTier,y=_?`${_.toUpperCase()} CHEST`:``,ee=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,te=e.enemyBoatHp??30,b=r({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:te}),x=o(e.regionId,e.tier),S=n?i(n):p(e.regionId),C=n?d(n).url:l[x],w=a&&s?fe(s,a.region):!!u,T=a&&s?pe(s,a.region):0,E=!!(a&&!w&&T>=1),D=a?A(a.region):null,k=a&&s?ne(s,a.region):null,re=!!(a&&!w&&T>=2&&k),ie=!!(a?.hasResearchQuests&&U?.onOpenResearchQuests),j=a?`<button type="button" class="bm-cta-battle-btn" id="bm-warden-challenge-btn" data-bm-act="launch-battle">CHALLENGE!</button>`:`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${n?`CHALLENGE!`:`BATTLE!`}</button>`,M=a?`<button type="button" class="bm-cta-smart-btn" id="bm-warden-smart-auto-btn" data-bm-act="warden-smart-auto">SMART AUTO DECK</button>`:void 0,N=ie?`<button type="button" class="bm-warden-research-btn" id="bm-warden-research-btn" data-bm-act="open-research-quests">RESEARCH QUESTS</button>`:``,ae=a?a.islandName.toUpperCase():n?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`,P=E&&D?`<div class="bm-warden-assist-card" data-warden-losses="${T}">
          <div class="bm-warden-harken-row">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${xe}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${be}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-warden-assist-copy">
              <span class="bm-warden-assist-label">HARKEN'S COUNTER DECK</span>
              <p class="bm-warden-assist-tip">${v(D.tip)}</p>
            </div>
          </div>
          <button type="button" class="bm-warden-harken-btn" id="bm-borrow-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>
          ${re&&k?`<div class="bm-warden-assist-divider" aria-hidden="true"></div>
                <div class="bm-warden-pass-block">
                  <span class="bm-warden-pass-title">ANGLER'S PASS</span>
                  <p class="bm-warden-pass-status">${v(He(k))}</p>
                  <button
                    type="button"
                    class="bm-warden-pass-btn ${k.canClaim?`is-ready`:`is-locked`}"
                    id="bm-prove-mastery-btn"
                    data-bm-act="claim-anglers-pass"
                    ${k.canClaim?``:`disabled`}
                  >PROVE ANGLER MASTERY</button>
                </div>`:``}
        </div>`:``;return`
      <section class="bm-hero-stage is-briefing is-option-c${a?` is-warden`:``}" data-warden-region="${a?v(a.region):``}">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${n?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${S}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${C}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ye}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${b.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${v(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${v(ae)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${v(ee)}">
              <div class="bm-signature-v11-mount" data-v11-species="${v(ee)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${a&&W?`<p class="bm-warden-intro-tip">${v(Ae)}</p>`:``}
        ${n&&e.bossTrait?`<div class="bm-trait">
          <strong>${v(e.bossTrait.name.toUpperCase())}</strong>
          <span>${v(e.bossTrait.desc)}</span>
          ${c.unlockedApexBosses?.includes(n)?``:`<span class="bm-trait-unseal">WIN TO UNSEAL APEX FOR FISHING!</span>`}
        </div>`:``}

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${u?`REMATCH REWARDS`:a?`GATE KEY & REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${a?`<div class="bm-loot-item is-crest${w?` is-earned`:``}">
                    <img class="bm-loot-crest-img" src="${ke}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${v(w?`KEY EARNED`:a.crestName.toUpperCase())}</b>
                  </div>`:``}
            ${_?`<div class="bm-loot-item is-chest" data-chest-tier="${v(_)}">
                    <img class="bm-loot-chest-img" src="${Te}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${v(y)}</b>
                  </div>`:``}
            ${h>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Ne(g)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${h}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Ee}" alt="" draggable="false" />
              <b class="bm-loot-qty">${f?`CAP 3/3`:ze(m)}</b>
            </div>
            ${!u&&e.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${e.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
        ${P}
      </section>

      ${gt({deckSpeciesIds:t,isHub:!1,primaryCtaHtml:j,secondaryCtaHtml:M,extraActionsHtml:N,hideHarkenTip:E})}`},yt=()=>{let e=q,t=K;if(!e||!t)return``;let r=e.winner===`player`,a=Math.max(0,e.playerBoatHp??0),s=Math.max(1,e.playerBoatMaxHp??30),m=Math.max(0,e.rivalBoatHp??0),h=Math.max(1,e.rivalBoatMaxHp??30),g=Math.round(a/s*100),y=Math.round(m/h*100),ee=r&&t.kind===`ocean_boss`&&t.bossTier&&t.bossTier<3&&Z?.tierAdvanced,b=Z?.overkillCoins??0,x=b>0,S=Z?.boosterPacksGranted??0,C=t.kind===`ocean_boss`&&!!t.bossSpeciesId,w=o(t.regionId,t.tier),T=C&&t.bossSpeciesId?i(t.bossSpeciesId):p(t.regionId),E=C&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[w],D=r?c:f,k=(e,r)=>{let i=e===`player`,o=i?a:m,c=i?s:h,l=i?g:y,d=i?n:T,f=i?u:E,p=i?`YOU`:t.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${r?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&C?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${d}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${f}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${v(p)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-l)}% 0 0)"></span>
            <strong>${o}/${c} HP</strong>
          </div>
        </div>`},re=()=>{let e=I.getArenaProgress(),n=e.arenaStars??0,r=new Set(e.completedChallengeIdsByEncounter?.[t.id]??[]),i=new Set(Z?.newChallenges??[]),a=Z?.starsGained??0,o=Math.max(0,(Z?.coinsGranted??0)-b),s=Z?.apexBaitGranted??0,l=Z?.newMilestones?.[Z.newMilestones.length-1]??null,u=l?se.find(e=>e.title===l)??null:null,d=new Set(e.claimedStarMilestones??[]),f=se.find(e=>!d.has(e.starsRequired))??null,p=!!(u||l),m=(u??f??se[se.length-1])?.starsRequired??24,h=Math.max(0,n-a),g=Math.min(p?92:100,Math.round(h/Math.max(1,m)*100)),_=p?100:Math.min(100,Math.round(n/Math.max(1,m)*100)),y=Math.max(0,m-n),te=(l??(f?f.title:`SOVEREIGN MASTER`)).toUpperCase(),C=p||!f?Ce:we,w=p?`<span class="bm-vic-road-count">${m}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>UNLOCKED!</span>`:f?`<span class="bm-vic-road-count">${n}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>${y} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${n}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,T=t.challenges.slice(0,3),ne=T.length===3?1:-1,E=T.map((e,t)=>{let n=i.has(e.id),a=n||r.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===ne?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,n?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${Se}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${v(e.label.toUpperCase())}</span>
            </div>`}).join(``),D=[];if((o>0||S===0&&s===0&&!Z?.rematchCapReached)&&D.push({key:`coins`,rarity:`gold`,imgUrl:Ee,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:Z?.firstClear?`FIRST CLEAR COINS`:`COINS`}),S>0){let e=u?.freeBoosterRegion??t.regionId;D.push({key:`pack`,rarity:`cyan`,imgUrl:Ne(e),imgKind:`pack`,valueHtml:`<b>+${S} ${S===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&D.push({key:`bait`,rarity:`violet`,imgUrl:De,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),x&&D.push({key:`overkill`,rarity:`gold`,imgUrl:Ee,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${b}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`});let k=D;if(D.length===3){let e=D.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...D],[n]=t.splice(e,1);t.splice(1,0,n),k=t}}let re=k.map((e,t)=>{let n=k.length===3&&t===1,r=k.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:k.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${v(e.subLabel)}</span>
            </div>`}).join(``),A=[];if(H){let e=O(H);e&&G&&A.push(`${e.crestName.toUpperCase()} EARNED!`)}return Z?.unlockedBossSpeciesId&&A.push(`APEX UNSEALED FOR FISHING!`),Z?.tierAdvanced&&Z.bossTierNow&&A.push(`TIER ${Z.bossTierNow} CLEARED!`),Z?.rematchCapReached&&A.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${Oe}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${c}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${v(`${t.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${T.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${E}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${Se}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${k.length>0?`<div class="bm-vic-loot-fan count-${k.length}" aria-label="Victory Loot">${re}</div>`:``}

            <div class="bm-vic-chest-stage ${p?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${Oe}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${v(te)}">
                <img class="bm-vic-chest-img" src="${C}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${v(te)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${_}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${_}" style="clip-path:inset(0 ${Math.max(0,100-g)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${w}</strong>
              </div>
            </div>

            ${A.length>0?`<div class="bm-vic-callout-row">${A.map(e=>`<span class="bm-vic-callout">${v(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${ee?`next-boss`:V?`close-modal`:`back-to-hub`}">${ee?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(r)return re();let ie=k(`rival`,!0),j=k(`player`,!1),M=I.getProgress?.(),N=H?O(H)??null:null,ae=N&&M?fe(M,N.region):!1,P=N&&M?pe(M,N.region):0,oe=!!(N&&!ae&&P>=1),ce=N?A(N.region):null,F=N&&M?ne(M,N.region):null,le=!!(N&&!ae&&P>=2&&F),ue=oe?`HARKEN'S COUNTER DECK`:`CAPTAIN'S TIP`,de=oe&&ce?ce.tip:t.tip||`Use Guard to keep attackers away from your boat.`;return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${D}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${v(t.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${ie}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${_.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${j}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${Le}" alt="" />
            <b>${e.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${_.atk}" alt="" />
            <b>${e.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${te.bolt}" alt="" />
            <b>${e.edgeHits}</b>
            <span>EFFECTS</span>
          </div>
        </div>

        <div class="bm-defeat-feedback">
          <div class="bm-close-fight-bar">
            <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-y)}% 0 0)"></span>
            <strong>${m>0&&m<=h*.25?`SO CLOSE! `:m<=h*.6?`CLOSE FIGHT! `:``}${t.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${m}/${h} HP</strong>
          </div>
          <div class="bm-captain-tip-card">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${xe}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${be}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-captain-tip-copy">
              <span class="bm-captain-tip-label">${v(ue)}</span>
              <p>${v(de)}</p>
            </div>
          </div>
          ${le&&F?`<div class="bm-defeat-pass-note">
                  <span class="bm-defeat-pass-title">ANGLER'S PASS</span>
                  <span class="bm-defeat-pass-status">${v(He(F))}</span>
                </div>`:``}
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">${N?`RETRY`:`REMATCH!`}</button>
          ${oe?`<button type="button" class="bm-warden-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>`:``}
          ${le&&F?`<button type="button" class="bm-warden-pass-btn ${F.canClaim?`is-ready`:`is-locked`}" data-bm-act="claim-anglers-pass"${F.canClaim?``:` disabled`}>PROVE ANGLER MASTERY</button>`:``}
          <div class="bm-result-secondary-row">
            ${N?`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="back-to-briefing">BRIEFING</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="close-modal">BACK TO ISLAND</button>`:`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${V?`close-modal`:`back-to-hub`}">${V?`SEA`:`ARENA`}</button>`}
          </div>
        </div>
      </section>`},bt=e=>{let t=K;if(!t)return;W&&(W=!1,Ge=!0),Y=null,X!==null&&(window.clearTimeout(X),X=null),Ye(),Qe(),z=`battle`,$();let n=L.querySelector(`.bm-battle-mount`);if(!n)return;let i=e&&e.length===16?e.map((e,t)=>j(e,`harken_loan_${t}_${e}`,{fixedRoll:.6,level:1})):tt().deckCards,o=g(I.getProgress?.()?.boat),s=r({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Ke=new a(n,{devMode:!1,embedded:!0,encounter:t,playerTeam:i,playerBoatName:o.boatName,rivalBoatName:s.boatName,audio:I.audio,onComplete:e=>{let n=I.getProgress?.(),r=H,i=r&&n?fe(n,r):!1;q=e,Z=I.onEncounterComplete?.(e,t),r&&(e.winner===`player`?(n&&(ge(n,r),I.onSaveProgress?.()),G=!i,i||U?.onCrestEarned?.(r,!1)):(G=!1,n&&(le(n,r),I.onSaveProgress?.())))},onClose:()=>{if(Qe(),q)z=`result`;else if(H)z=`briefing`;else if(V){wt.close();return}else z=`hub`;$()}})},$=()=>{if(Xe(),Ye(),!R)return;let{champions:t,bosses:n,selected:r,defeated:i,bossTiers:a}=ct(),o=t.filter(e=>i.has(e.id)).length,s=n.filter(e=>(a[e.regionId]??0)>=1).length,c=H?O(H)??null:null,l=z===`battle`?K?.name??`TIDE ARENA`:z===`briefing`?c?je[c.region]:K?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:z===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,u=z===`hub`?B===`trial`||B===`duelists`?Pe[B].toUpperCase():B===`bosses`?`OCEAN BOSSES ${s} / ${n.length}`:`REGIONAL CHAMPIONS ${o} / ${t.length}`:c?c.islandName.toUpperCase():K?.regionName.toUpperCase()??`HARBOR DOCK`,d=z===`hub`&&!V,f=``;f=z===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:z===`briefing`?vt():z===`result`?yt():_t();let p=z===`hub`?r:K,m=z===`result`?q?.winner===`rival`:p?.kind===`ocean_boss`;p&&L.style.setProperty(`--bm-region-bg`,`url('${e(p.regionId,m)}')`);let h=z===`result`&&q?.winner===`player`;L.innerHTML=`
      <div class="bm-shell ${z===`battle`?`is-battle-mode`:``} ${z===`result`?`is-result-mode`:``} ${h?`is-victory-result`:``} ${z===`result`&&!h?`is-defeat-result`:``}">
        ${z!==`battle`&&z!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${v(l)}</h2>
                  <span class="bm-header-sub">${v(u)}</span>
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
        <div class="bm-toast" role="status" ${Y?``:`hidden`}>${Y?v(Y):``}</div>
      </div>`;let g=L.querySelector(`.bm-help-slot`);g&&g.replaceChildren(N(`tide_arena`)),z!==`battle`&&mt(),xt(),z===`result`&&q?.winner===`player`&&Ze()},xt=()=>{L.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),L.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.bmAct;if(n===`preview-card`){let t=e.dataset.speciesId;if(t){let e=x(t);Q(`click`),m({speciesId:t,artworkSpeciesId:e?.visualSpeciesId,keywords:h(t)})}}else if(n===`inspect-rival-boat`){let{selected:e}=ct(),n=K??e;if(n){let e=r({regionId:n.regionId,rivalName:n.name,isBoss:n.kind===`ocean_boss`,boatHp:n.enemyBoatHp??30});Q(`click`),t({side:`enemy`,boatName:e.boatName,captainName:n.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(n===`inspect-player-boat`){let e=g(I.getProgress?.()?.boat);Q(`click`),t({side:`player`,boatName:e.boatName,captainName:`Captain`,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}else if(n===`select-deck-slot`){let t=Number(e.dataset.slotIdx);if(t===0||t===1||t===2){let n=I.getProgress?.();if(n)oe(n,t),I.onSaveProgress?.();else{let n=e.dataset.profileId??`deck_${t+1}`;I.setActiveDeckProfile?.(n)}Q(`tab`),$()}}else if(n===`bounce-chest`){e.classList.remove(`is-tapped`),e.offsetWidth,e.classList.add(`is-tapped`);try{I.audio?.playChestEvent?.(`open`)}catch{}}else if(n===`close-modal`)wt.close();else if(n===`switch-tab`){let t=e.dataset.tab;if(!Object.hasOwn(Pe,t))return;t!==B&&(Q(`tab`),B=t,We=null,$())}else if(n===`select-encounter`){let t=e.dataset.encId;t&&t!==We&&(Q(`click`),We=t,$())}else if(n===`auto-counter`){let{selected:e}=ct();if(!e)return;let t=Ue(et(),e.teamIds);t.length>0&&(I.setActiveDeckIds(t),I.onSaveProgress?.(),Q(`click`),$e(`16-CARD DECK AUTO-BUILT`),$())}else if(n===`edit-deck`){if(Q(`tab`),I.onOpenCardBookTeam){I.onOpenCardBookTeam();return}}else if(n===`find-warden`){let t=e.dataset.wardenRegion;if(!t)return;if(Q(`click`),I.onFindWardenOnMap){I.onFindWardenOnMap(t);return}let n=O(t),r=P.find(e=>e.regionId===t);n&&$e(`Sail to ${n.islandName} in ${r?.regionName??t}`)}else if(n===`warden-smart-auto`){let e=H?Me[H]:`balanced`;dt(e),Q(`click`),$e(`DECK OPTIMIZED!`),$()}else if(n===`borrow-harken-deck`){if(!H)return;let e=A(H);Q(`click`),q=null,bt(e.deckIds)}else if(n===`claim-anglers-pass`){if(!H)return;let e=I.getProgress?.();if(!e||!ne(e,H).canClaim)return;ge(e,H,{viaAnglersPass:!0}),I.onSaveProgress?.(),U?.onCrestEarned?.(H,!0);try{let e=I.audio;e?.playUpgradeChime?e.playUpgradeChime():Q(`click`)}catch{}let t=O(H);$e(`${t?t.crestName.toUpperCase():`GATE KEY`} EARNED!`),z=`briefing`,q=null,$()}else if(n===`open-research-quests`){let e=U?.onOpenResearchQuests;if(!e)return;Q(`click`),wt.close(),e()}else if(n===`back-to-briefing`)Q(`tab`),z=`briefing`,q=null,$();else if(n===`quick-fight`){let t=e.dataset.encId,{activeList:n,defeated:r}=ct(),i=n.find(e=>e.id===t);if(i&&nt(i.regionId)){if(B===`champions`&&rt(i,r))return;Q(`click`),K=i,q=null,bt()}}else if(n===`launch-battle`||n===`retry-battle`)Q(`click`),q=null,bt();else if(n===`next-boss`&&K?.kind===`ocean_boss`){let e=K.bossTier??1;if(e>=3||!Z?.tierAdvanced)return;K=ce(K.regionId,e+1),z=`briefing`,q=null,$()}else n===`back-to-hub`&&(Q(`tab`),V=!1,K=null,z=`hub`,q=null,$())})})},St=e=>{e.target===L&&z!==`battle`&&wt.close()};L.addEventListener(`click`,St);let Ct=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!L.inert&&R&&z!==`battle`&&wt.close()};window.addEventListener(`keydown`,Ct);let wt={open(e){e===`deck`&&I.onOpenCardBookTeam?I.onOpenCardBookTeam():(R=!0,V=!1,H=null,U=null,W=!1,G=!1,z=`hub`,B=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,We=null,K=null,q=null,L.hidden=!1,Q(`open`),$())},openDirectEncounter(e){let t=w(e.id)??null;R=!0,V=!0,H=t?.region??null,U=null,G=!1,W=t?ft()&&!Ge:!1,K=e,q=null,z=`briefing`,L.hidden=!1,Q(`open`),$()},openWardenChallenge(e,t){let n=O(e),r=(n?P.find(e=>e.id===n.encounterId):void 0)??P.find(t=>t.regionId===e);if(!r)return;let i=ft();R=!0,V=!0,H=e,U=t??null,W=i&&!Ge,G=!1,K=r,q=null,Z=void 0,z=`briefing`,L.hidden=!1,Q(`open`),$()},close(){R&&(R=!1,H=null,U=null,W=!1,G=!1,X!==null&&(window.clearTimeout(X),X=null),Y=null,s(),Xe(),Ye(),Qe(),L.hidden=!0,L.innerHTML=``,Q(`close`),I.onClose?.())},setPaused(e){L.inert=e,Ke?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return R},refresh(){R&&z!==`battle`&&$()},destroy(){Xe(),Ye(),Qe(),s(),X!==null&&(window.clearTimeout(X),X=null),Y=null,L.removeEventListener(`click`,St),window.removeEventListener(`keydown`,Ct),L.remove()}};return wt}export{Ue as buildAutoCounterDeckIds,L as createBattleModal};