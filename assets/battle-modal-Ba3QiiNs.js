import{_ as e,a as t,b as n,c as r,g as i,h as a,i as o,l as s,n as c,o as l,r as u,s as d,t as f,u as p,v as m,y as h}from"./battle-ui-ONHzKwhV.js";import{r as ee}from"./tutorial-Dpv2C733.js";import{Ao as g,Bo as te,Fo as _,Go as v,Io as y,Qo as ne,So as b,Yo as re,d as x,fc as S,hc as C,lc as w,mc as T,no as E,qo as D,to as O,uc as k,yo as ie,zo as ae}from"./island-C_z_VPNz.js";import{D as A,S as j,_ as oe,an as se,cn as ce,dn as le,f as ue,g as de,ln as fe,on as M,p as pe,sn as me,un as he,x as ge}from"./index-DxJ24WjN.js";import{o as _e,s as ve}from"./catalog-C2swOT9O.js";new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href;var ye=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,be=new URL(new URL(`captain_harken-DGD0oCXm.webp`,import.meta.url).href,``+import.meta.url).href,xe=new URL(new URL(`harbor_ring_frame-BK1lPtvF.webp`,import.meta.url).href,``+import.meta.url).href,Se=new URL(new URL(`star_victory_gold-DImyEOI1.webp`,import.meta.url).href,``+import.meta.url).href,Ce=new URL(new URL(`victory_chest_open-Cv3zo9PT.webp`,import.meta.url).href,``+import.meta.url).href,we=new URL(new URL(`victory_chest_closed-B3l2KMbb.webp`,import.meta.url).href,``+import.meta.url).href,Te=new URL(new URL(`chest_coral_reef-Bou8-jQK.webp`,import.meta.url).href,``+import.meta.url).href,Ee=new URL(new URL(`victory_coin_hoard-CTX9DKQn.webp`,import.meta.url).href,``+import.meta.url).href,De=new URL(new URL(`victory_apex_bait-4p_cWUNn.webp`,import.meta.url).href,``+import.meta.url).href,Oe=new URL(new URL(`enemy_reveal_sunburst-DXuY-gEh.webp`,import.meta.url).href,``+import.meta.url).href,ke=new URL(new URL(`shield_region_gold-tSsGieKE.webp`,import.meta.url).href,``+import.meta.url).href,Ae=`Tap a fish to summon, drag ready fish onto foes or their boat!`,je={amber:`AMBER WARDEN`,reef:`REEF WARDEN`,ocean:`OCEAN WARDEN`,fog:`FOG WARDEN`,strange:`LUMEN WARDEN`,rift:`RIFT WARDEN`},Me={amber:`armored_wall`,reef:`venom_plague`,ocean:`armored_wall`,fog:`pearl_storm`,strange:`armored_wall`,rift:`venom_plague`},N={shallow:new URL(new URL(`pack_pier_trap_front-BTYdYtGd.webp`,import.meta.url).href,``+import.meta.url).href,amber:new URL(new URL(`pack_bay_basket_front-DS9p-SHV.webp`,import.meta.url).href,``+import.meta.url).href,reef:new URL(new URL(`pack_reef_pot_front-Dasxvun0.webp`,import.meta.url).href,``+import.meta.url).href,ocean:new URL(new URL(`pack_deep_cage_front-BnXmVGmo.webp`,import.meta.url).href,``+import.meta.url).href,fog:new URL(new URL(`pack_fog_drift_cage_front-DEPmmaVY.webp`,import.meta.url).href,``+import.meta.url).href,strange:new URL(new URL(`pack_lumen_pulse_trap_front-DaRYwdhk.webp`,import.meta.url).href,``+import.meta.url).href,rift:new URL(new URL(`pack_abyssal_pressure_cage_front-BerNIiYp.webp`,import.meta.url).href,``+import.meta.url).href};function Ne(e){return N[e??`shallow`]??N.shallow}var Pe={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},Fe=new Intl.NumberFormat(`en-US`),Ie=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;var Le=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href;function Re(e,t){return t.loanerCount>0?(t.loanerCount,{kind:`loaner`,text:`${t.loanerCount} starter fish in your deck! Tap EDIT DECK to swap in stronger catches.`}):t.unequippedUpgradeCount>0?{kind:`upgrade`,text:`Stronger catches ready! Tap EDIT DECK to upgrade your battle deck.`}:{kind:`ready`,text:{bigger_fish:`Deck ready! Your Bigger Fish lineup is set for Tide Arena.`,flank_anchor:`Deck ready! Your Flank & Anchor lineup is set for Tide Arena.`,swarm_surge:`Deck ready! Your Swarm Surge pack is set for Tide Arena.`,armored_wall:`Deck ready! Your Armored Wall lineup is set for Tide Arena.`,apex_hunt:`Deck ready! Your Apex Hunt lineup is set for Tide Arena.`,pearl_storm:`Deck ready! Your Pearl Storm combo deck is set for Tide Arena.`,sanctuary_surge:`Deck ready! Your Sanctuary Surge heal deck is set for Tide Arena.`,venom_plague:`Deck ready! Your Venom Plague poison deck is set for Tide Arena.`,abyss_ambush:`Deck ready! Your Abyss Ambush stealth deck is set for Tide Arena.`,deep_colossus:`Deck ready! Your Deep Colossus lineup is set for Tide Arena.`,balanced:`Deck ready! Your Balanced lineup is set for Tide Arena.`}[e.id]??`Deck ready! Your battle deck is set for Tide Arena.`}}function ze(e){return Fe.format(Math.max(0,Math.round(e)))}function P(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Be(e){return e===`shallows`?`shallow`:e}function Ve(e){switch(Be(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function He(e){let t=Math.min(e.discoveredCount,e.requiredSpeciesCount),n=e.minRarity.toUpperCase();if(e.canClaim)return`${e.discoveredCount}/${e.requiredSpeciesCount} SPECIES AND 1 ${n}+ CAUGHT`;let r=e.hasQualifyingRarity?`1 ${n}+ CAUGHT`:`NEED 1 ${n}+ CATCH`;return`${t}/${e.requiredSpeciesCount} SPECIES AND ${r}`}function Ue(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return _(r).map(e=>n.get(e)??e)}function F(N){let Fe=N.container??document.body,F=document.createElement(`div`);F.className=`bm-backdrop`,F.hidden=!0,F.setAttribute(`role`,`dialog`),F.setAttribute(`aria-modal`,`true`),F.setAttribute(`aria-label`,`Tide Arena`),Fe.appendChild(F);let I=!1,L=`hub`,R=`champions`,z=null,B=!1,V=null,H=null,U=!1,We=!1,W=!1,G=null,K=null,Ge=null,Ke=[],q=[],J=null,Y=null,X,qe=[],Je=()=>{for(;qe.length>0;)qe.pop()?.destroy()},Ye=()=>{for(let e of Ke)e();Ke=[];for(let e of q)window.clearTimeout(e);q=[]},Xe=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,Ze=()=>{Ye();let e=Xe(),t=e=>`+${ze(e)}`,n=N.audio,r=e=>{try{e()}catch{}},i=Array.from(F.querySelectorAll(`.bm-vic-star-item.is-fresh`));e||i.forEach((e,t)=>{q.push(window.setTimeout(()=>{F.isConnected&&r(()=>n?.playUpgradeChime?.())},190+t*210))});let a=!!F.querySelector(`.bm-vic-chest-stage.is-unlocked`);e||q.push(window.setTimeout(()=>{F.isConnected&&r(a?()=>n?.playChestEvent?.(`grand`):()=>n?.playCoinSale?.(!0))},720));let o=F.querySelector(`.bm-vic-road-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.toPct??100)));e?o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`:q.push(window.setTimeout(()=>{o.isConnected&&(o.style.clipPath=`inset(0 ${Math.max(0,100-t)}% 0 0)`)},680))}let s=F.querySelector(`.bm-rollup-coins`);if(s){let n=Number(s.dataset.rollupTarget??0),r=s.closest(`.bm-vic-loot-item`),i=()=>{s.isConnected&&Ke.push(x(s,0,n,e?0:620,{format:t,container:r}))};e?i():q.push(window.setTimeout(i,760))}let c=F.querySelector(`.bm-rollup-overkill`);if(c){let n=Number(c.dataset.rollupTarget??0),r=c.closest(`.bm-vic-loot-item`),i=()=>{c.isConnected&&Ke.push(x(c,0,n,e?0:480,{format:t,container:r}))};e?i():q.push(window.setTimeout(i,900))}},Z=e=>{try{let t=N.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=N.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Qe=()=>{Ge&&=(Ge.destroy(),null)},$e=e=>{J=e;let t=F.querySelector(`.bm-toast`);t&&(t.textContent=e,t.hidden=!1),Y!==null&&window.clearTimeout(Y),Y=window.setTimeout(()=>{J=null,Y=null;let e=F.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2400)},et=()=>{let e=N.getBinder(),t=[];for(let n of e)try{t.push(ie(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of ce){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(ie(e))}return n},tt=()=>{let e=et(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=N.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):v(s)&&i.push(g(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let e=_(lt());for(let t of e){if(i.length>=16)break;let e=n.get(t);e?i.push({...e,uid:`${e.uid}#${i.length}`}):i.push(g(t,`auto_${t}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=v(e.speciesId),r=v(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??b(t))-(e.power??b(e)):a}).slice(0,3),rawConfiguredCount:a}},nt=e=>{let t=Be(e);if(t===`shallow`)return!0;let n=N.getProgress?.();return n?S(n,t).unlocked:N.getUnlockedRegions().map(Be).includes(t)},rt=(e,t)=>{let n=T(e.id);if(!n||t.has(e.id))return null;let r=N.getProgress?.();return r&&oe(r,n.region)?null:n},it=()=>{let e=N.getArenaProgress().bossTierCleared??{},t=Ie.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return le(t,r)}),n=N.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):M,bosses:t}},at=(e,t,n)=>e.kind===`trial`?N.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),ot=(e,t,n)=>!(!nt(e.regionId)||n===`champions`&&rt(e,t)),st=(e,t,n,r)=>{if(e.length===0)return null;let i=e.filter(e=>ot(e,t,r)),a=i.find(e=>!at(e,t,n));if(a)return a;if(i.length>0)return i[i.length-1];let o=e.filter(e=>nt(e.regionId));return o.length>0?o[o.length-1]:e[0]},ct=()=>{let e=N.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=it(),a={champions:r,bosses:i,duelists:me,trial:[he(Math.floor(Date.now()/864e5))]}[R],o=a.find(e=>e.id===z)??null;return o||(o=st(a,t,n,R),z=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},lt=()=>{let e=new Set,t=t=>{t&&v(t)&&e.add(t)};for(let e of N.getBinder())t(e.speciesId);let n=N.getProgress?.();if(n?.bestiary)for(let[e,r]of Object.entries(n.bestiary)){if(!r||r.count<=0)continue;let n=Number(e);Number.isInteger(n)&&ve[n]?t(ve[n].id):t(e)}for(let e of n?.basket??[]){let n=ve[e.kind];n&&t(n.id)}let r=[...n?.boat?[n.boat]:[],...Array.isArray(n?.harbor?.reserve)?n.harbor.reserve:[]];for(let e of r)for(let n of e.cargo??[]){let e=ve[n.kind];e&&t(e.id)}return Array.from(e)},ut=e=>{let t=new Map;for(let e of N.getBinder())e.speciesId&&!t.has(e.speciesId)&&t.set(e.speciesId,e.uid);return e.map(e=>t.get(e)??e)},dt=e=>{let t=lt(),n=y(t,e),r=ut(n);if(N.setActiveDeckIds(r),N.getActiveDeckIds().length<16){let t=N.getBinder().map(e=>e.speciesId).filter(Boolean),n=y(t,e),r=ut(n);N.setActiveDeckIds(r)}return N.onSaveProgress?.(),n},ft=()=>{let e=N.getActiveDeckIds(),t=new Map;for(let e of N.getBinder())t.set(e.uid,e.speciesId);let n=[];for(let r of e){let e=t.get(r);if(e&&v(e)){n.push(e);continue}let i=r.replace(/^(master_|card_)/,``);v(i)&&n.push(i)}if(e.length===16&&n.length===16&&D(n,{allowStarterLoaners:!0}).valid)return!1;let r=_(lt());if(N.setActiveDeckIds(ut(r)),N.getActiveDeckIds().length<16){let e=N.getBinder().map(e=>e.speciesId).filter(Boolean),t=_(e);N.setActiveDeckIds(ut(t))}return N.onSaveProgress?.(),!0},pt=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=v(e[0]),r=v(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=v(e),r=n?.name??_e[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${P(e)}"
            aria-label="${P(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${P(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},mt=()=>{F.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=v(t),r=O({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??_e[t]?.name??t,rarity:n?.rarity??_e[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=E(r,{widthPx:a>36?Math.round(a):i?98:66,compact:!0,interactive:!1});r.coinValue<=0&&(o.coinWrap.hidden=!0,o.coinWrap.style.display=`none`),qe.push(o),e.replaceChildren(o.root)})},ht=()=>{let e=N.getProgress?.();if(e){let t=pe(e),n=ue(e);return t.map((e,t)=>{let r=t===n;return`
            <button
              type="button"
              class="bm-deck-slot-tab${r?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${t}"
              aria-pressed="${r?`true`:`false`}"
            >DECK ${t+1}</button>`}).join(``)}let t=N.getDeckProfiles?.()??[],n=N.getActiveDeckProfileId?.()??t[0]?.id??`deck_1`,r=[0,1,2].map(e=>t[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),i=Math.max(0,r.findIndex(e=>e.id===n));return r.map((e,t)=>{let n=t===i;return`
          <button
            type="button"
            class="bm-deck-slot-tab${n?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${t}"
            data-profile-id="${P(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)},gt=e=>{let{deckSpeciesIds:t,isHub:n,primaryCtaHtml:r,secondaryCtaHtml:i,extraActionsHtml:a,hideHarkenTip:o}=e,s=lt(),c=ae(t),l=te(t,s),u=Re(c,l),d=ht(),f=i??`<div class="bm-edit-deck-wrap">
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
            <span class="bm-strategy-badge" data-strategy-id="${P(c.id)}">${P(c.label)}</span>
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
                <p class="bm-harken-tip-text">${P(u.text)}</p>
              </div>`}

        <div class="bm-v11-panorama" ${n?`id="bm-player-deck-strip"`:``} aria-label="Swipeable gallery of your 16-card deck">
          ${pt(t)}
        </div>

        <div class="bm-dual-cta-row">
          ${f}
          ${r}
        </div>
        ${a??``}
      </section>`},_t=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:i}=ct();if(!t)return``;let{deckSpeciesIds:a}=tt(),o=t.deckIds&&t.deckIds.length>0?t.deckIds:_(t.teamIds),c=t.teamIds[0]??o[0]??`striped_bream`,u=nt(t.regionId),f=t.kind===`ocean_boss`&&!!t.bossSpeciesId,h=at(t,n,i),ee=t.enemyBoatHp??30,g=m({regionId:t.regionId,rivalName:t.name,isBoss:f,boatHp:ee}),te=s(t.regionId,t.tier),v=f&&t.bossSpeciesId?r(t.bossSpeciesId):p(t.regionId),y=f&&t.bossSpeciesId?d(t.bossSpeciesId).url:l[te],ne=e.indexOf(t),b=t=>e.length<2?``:`<button type="button" class="bm-region-arrow" data-bm-act="select-encounter"
        data-enc-id="${P(e[(ne+t+e.length)%e.length].id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`,re=h&&(N.getArenaProgress().dailyPaidWinsCount??0)>=3,x=h?t.rewards.rematchCoins:t.rewards.firstWinCoins,S=h?0:t.rewards.freeBoosterPacks??0,C=Ve(t.rewards.freeBoosterRegion??t.regionId),w=h?void 0:t.rewards.chestTier,E=w?`${w.toUpperCase()} CHEST`:``,D=R===`champions`?T(t.id)??null:null,O=R===`champions`?rt(t,n):null,k=O?`<button type="button" class="bm-cta-find-warden-btn" id="bm-hero-battle-btn" data-bm-act="find-warden" data-warden-region="${P(O.region)}">
          FIND AT ${P(O.islandName.toUpperCase())}
        </button>`:u?`<button type="button" class="bm-cta-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${P(t.id)}">
            ${h?`REMATCH!`:`BATTLE!`}
          </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
            UNLOCK ${P(t.regionName.toUpperCase())}
          </button>`,ie=t.rewards.freeBoosterRegion??t.regionId,ae=f?`OCEAN BOSS TIER ${t.bossTier??1}`:R===`duelists`?`SEA DUELIST`:t.kind===`trial`?`DAILY TIDE TRIAL`:D?je[D.region]:`${C} CHAMPION`,A=t.kind===`trial`&&t.modifierId?fe.find(e=>e.id===t.modifierId):void 0,j=A?.ruleDesc??(t.kind===`trial`?t.tip:void 0),oe=t.kind===`trial`?A?`DAILY RULE: ${A.name.toUpperCase()}`:`DAILY TIDE TRIAL`:t.regionName.toUpperCase();return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${b(-1)}
        <span class="bm-region-plaque">${P(oe)}</span>
        ${b(1)}
      </nav>

      <section class="bm-hero-stage is-option-c" id="bm-hero-stage" data-encounter-id="${P(t.id)}">
        ${j?`<div class="bm-trial-rule-callout">${P(j)}</div>`:``}
        <div class="bm-stage-showcase-row">
          <button
            type="button"
            class="bm-rival-card-btn"
            data-bm-act="inspect-rival-boat"
            aria-label="Inspect ${P(t.name)}, ${g.hp} HP"
          >
            <div class="bm-hub-rival-medallion${f?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${v}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${y}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ye}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${g.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${P(t.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${P(ae)}</span>
          </button>

          <div class="bm-ace-stage" id="bm-foe-deck-strip" aria-label="Challenger signature ace card">
            <button
              type="button"
              class="bm-signature-v11-btn"
              data-bm-act="preview-card"
              data-species-id="${P(c)}"
              aria-label="Inspect rival ace card"
            >
              <div class="bm-signature-v11-mount" data-v11-species="${P(c)}"></div>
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
            ${w?`<div class="bm-loot-item is-chest" data-chest-tier="${P(w)}">
                    <img class="bm-loot-chest-img" src="${Te}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${P(E)}</b>
                  </div>`:``}
            ${S>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Ne(ie)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${S}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Ee}" alt="" draggable="false" />
              <b class="bm-loot-qty">${re?`CAP 3/3`:ze(x)}</b>
            </div>
            ${!h&&t.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${t.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
      </section>

      ${gt({deckSpeciesIds:a,isHub:!0,primaryCtaHtml:k})}`},vt=()=>{let e=G;if(!e)return``;let{deckSpeciesIds:t}=tt(),n=e.kind===`ocean_boss`&&e.bossSpeciesId,i=V?C(V)??null:null,a=N.getProgress?.(),o=N.getArenaProgress(),c=o.defeatedEncounterIds?.includes(e.id),u=c&&(o.dailyPaidWinsCount??0)>=3,f=c?e.rewards.rematchCoins:e.rewards.firstWinCoins,h=c?0:e.rewards.freeBoosterPacks??0,ee=e.rewards.freeBoosterRegion??e.regionId,g=c?void 0:e.rewards.chestTier,te=g?`${g.toUpperCase()} CHEST`:``,_=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,v=e.enemyBoatHp??30,y=m({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:v}),ne=s(e.regionId,e.tier),b=n?r(n):p(e.regionId),re=n?d(n).url:l[ne],x=i&&a?oe(a,i.region):!!c,S=i&&a?de(a,i.region):0,T=!!(i&&!x&&S>=1),E=i?k(i.region):null,D=i&&a?w(a,i.region):null,O=!!(i&&!x&&S>=2&&D),ie=!!(i?.hasResearchQuests&&H?.onOpenResearchQuests),ae=i?`<button type="button" class="bm-cta-battle-btn" id="bm-warden-challenge-btn" data-bm-act="launch-battle">CHALLENGE!</button>`:`<button type="button" class="bm-cta-battle-btn" data-bm-act="launch-battle">${n?`CHALLENGE!`:`BATTLE!`}</button>`,A=i?`<button type="button" class="bm-cta-smart-btn" id="bm-warden-smart-auto-btn" data-bm-act="warden-smart-auto">SMART AUTO DECK</button>`:void 0,j=ie?`<button type="button" class="bm-warden-research-btn" id="bm-warden-research-btn" data-bm-act="open-research-quests">RESEARCH QUESTS</button>`:``,se=i?i.islandName.toUpperCase():n?`OCEAN BOSS TIER ${e.bossTier??1}`:`SEA DUELIST`,ce=T&&E?`<div class="bm-warden-assist-card" data-warden-losses="${S}">
          <div class="bm-warden-harken-row">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${xe}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${be}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-warden-assist-copy">
              <span class="bm-warden-assist-label">HARKEN'S COUNTER DECK</span>
              <p class="bm-warden-assist-tip">${P(E.tip)}</p>
            </div>
          </div>
          <button type="button" class="bm-warden-harken-btn" id="bm-borrow-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>
          ${O&&D?`<div class="bm-warden-assist-divider" aria-hidden="true"></div>
                <div class="bm-warden-pass-block">
                  <span class="bm-warden-pass-title">ANGLER'S PASS</span>
                  <p class="bm-warden-pass-status">${P(He(D))}</p>
                  <button
                    type="button"
                    class="bm-warden-pass-btn ${D.canClaim?`is-ready`:`is-locked`}"
                    id="bm-prove-mastery-btn"
                    data-bm-act="claim-anglers-pass"
                    ${D.canClaim?``:`disabled`}
                  >PROVE ANGLER MASTERY</button>
                </div>`:``}
        </div>`:``;return`
      <section class="bm-hero-stage is-briefing is-option-c${i?` is-warden`:``}" data-warden-region="${i?P(i.region):``}">
        <div class="bm-stage-showcase-row">
          <button type="button" class="bm-rival-card-btn" data-bm-act="inspect-rival-boat">
            <div class="bm-hub-rival-medallion${n?` is-boss`:``}">
              <span class="bm-hub-rival-glow" aria-hidden="true"></span>
              <span class="bm-hub-rival-mask">
                <img class="bm-hub-rival-art" src="${b}" alt="" draggable="false" />
              </span>
              <img class="bm-hub-rival-frame" src="${re}" alt="" draggable="false" />
              <span class="bm-hub-hp-crest" aria-hidden="true">
                <img class="bm-hub-hp-crest-bg" src="${ye}" alt="" draggable="false" />
                <span class="bm-hub-hp-crest-val">
                  <b>${y.hp}</b>
                  <small>HP</small>
                </span>
              </span>
            </div>
            <span class="bm-rival-nameplate">${P(e.name.toUpperCase())}</span>
            <span class="bm-rival-role-sub">${P(se)}</span>
          </button>

          <div class="bm-ace-stage">
            <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${P(_)}">
              <div class="bm-signature-v11-mount" data-v11-species="${P(_)}"></div>
            </button>
            <span class="bm-ace-label">ACE CARD</span>
          </div>
        </div>
        ${i&&U?`<p class="bm-warden-intro-tip">${P(Ae)}</p>`:``}
        ${n&&e.bossTrait?`<div class="bm-trait">
          <strong>${P(e.bossTrait.name.toUpperCase())}</strong>
          <span>${P(e.bossTrait.desc)}</span>
          ${o.unlockedApexBosses?.includes(n)?``:`<span class="bm-trait-unseal">WIN TO UNSEAL APEX FOR FISHING!</span>`}
        </div>`:``}

        <div class="bm-loot-tray" aria-label="Victory rewards">
          <div class="bm-loot-tray-head">
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
            <span class="bm-loot-tray-title">${c?`REMATCH REWARDS`:i?`SEA CREST & REWARDS`:`VICTORY REWARDS`}</span>
            <span class="bm-loot-tray-line" aria-hidden="true"></span>
          </div>
          <div class="bm-loot-tray-items">
            ${i?`<div class="bm-loot-item is-crest${x?` is-earned`:``}">
                    <img class="bm-loot-crest-img" src="${ke}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${P(x?`CREST EARNED`:i.crestName.toUpperCase())}</b>
                  </div>`:``}
            ${g?`<div class="bm-loot-item is-chest" data-chest-tier="${P(g)}">
                    <img class="bm-loot-chest-img" src="${Te}" alt="" draggable="false" />
                    <b class="bm-loot-qty">${P(te)}</b>
                  </div>`:``}
            ${h>0?`<div class="bm-loot-item is-pack">
                    <img class="bm-loot-pack-img" src="${Ne(ee)}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${h}</b>
                  </div>`:``}
            <div class="bm-loot-item is-coins">
              <img class="bm-loot-coin-img" src="${Ee}" alt="" draggable="false" />
              <b class="bm-loot-qty">${u?`CAP 3/3`:ze(f)}</b>
            </div>
            ${!c&&e.rewards.apexBaitCount?`<div class="bm-loot-item is-bait">
                    <img class="bm-loot-bait-img" src="${De}" alt="" draggable="false" />
                    <b class="bm-loot-qty">x${e.rewards.apexBaitCount}</b>
                  </div>`:``}
          </div>
        </div>
        ${ce}
      </section>

      ${gt({deckSpeciesIds:t,isHub:!1,primaryCtaHtml:ae,secondaryCtaHtml:A,extraActionsHtml:j,hideHarkenTip:T})}`},yt=()=>{let e=K,n=G;if(!e||!n)return``;let i=e.winner===`player`,a=Math.max(0,e.playerBoatHp??0),o=Math.max(1,e.playerBoatMaxHp??30),m=Math.max(0,e.rivalBoatHp??0),h=Math.max(1,e.rivalBoatMaxHp??30),ee=Math.round(a/o*100),g=Math.round(m/h*100),te=i&&n.kind===`ocean_boss`&&n.bossTier&&n.bossTier<3&&X?.tierAdvanced,_=X?.overkillCoins??0,v=_>0,y=X?.boosterPacksGranted??0,b=n.kind===`ocean_boss`&&!!n.bossSpeciesId,x=s(n.regionId,n.tier),S=b&&n.bossSpeciesId?r(n.bossSpeciesId):p(n.regionId),T=b&&n.bossSpeciesId?d(n.bossSpeciesId).url:l[x],E=i?c:f,D=(e,r)=>{let i=e===`player`,s=i?a:m,c=i?o:h,l=i?ee:g,d=i?t:S,f=i?u:T,p=i?`YOU`:n.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${r?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&b?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${d}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${f}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${P(p)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-l)}% 0 0)"></span>
            <strong>${s}/${c} HP</strong>
          </div>
        </div>`},O=()=>{let e=N.getArenaProgress(),t=e.arenaStars??0,r=new Set(e.completedChallengeIdsByEncounter?.[n.id]??[]),i=new Set(X?.newChallenges??[]),a=X?.starsGained??0,o=Math.max(0,(X?.coinsGranted??0)-_),s=X?.apexBaitGranted??0,l=X?.newMilestones?.[X.newMilestones.length-1]??null,u=l?se.find(e=>e.title===l)??null:null,d=new Set(e.claimedStarMilestones??[]),f=se.find(e=>!d.has(e.starsRequired))??null,p=!!(u||l),m=(u??f??se[se.length-1])?.starsRequired??24,h=Math.max(0,t-a),ee=Math.min(p?92:100,Math.round(h/Math.max(1,m)*100)),g=p?100:Math.min(100,Math.round(t/Math.max(1,m)*100)),ne=Math.max(0,m-t),b=(l??(f?f.title:`SOVEREIGN MASTER`)).toUpperCase(),re=p||!f?Ce:we,x=p?`<span class="bm-vic-road-count">${m}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>UNLOCKED!</span>`:f?`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>${ne} MORE TO UNLOCK</span>`:`<span class="bm-vic-road-count">${t}/${m}</span><img class="bm-vic-mini-star" src="${Se}" alt="" /><span>ALL CHESTS CLAIMED!</span>`,S=n.challenges.slice(0,3),w=S.length===3?1:-1,T=S.map((e,t)=>{let n=i.has(e.id),a=n||r.has(e.id);return`
            <div class="${[`bm-vic-star-item`,t===w?`is-center`:t===0?`is-left`:`is-right`,a?`is-earned`:`is-locked`,n?`is-fresh`:``].filter(Boolean).join(` `)}" style="--star-idx:${t}">
              <div class="bm-vic-star-orb">
                ${a?`<span class="bm-vic-star-ring" aria-hidden="true"></span>`:``}
                <img class="bm-vic-star-img" src="${Se}" alt="" draggable="false" />
              </div>
              <span class="bm-vic-star-label">${P(e.label.toUpperCase())}</span>
            </div>`}).join(``),E=[];if((o>0||y===0&&s===0&&!X?.rematchCapReached)&&E.push({key:`coins`,rarity:`gold`,imgUrl:Ee,imgKind:`icon`,valueHtml:`<b class="bm-rollup-coins" data-rollup-target="${o}">+0</b>`,subLabel:X?.firstClear?`FIRST CLEAR COINS`:`COINS`}),y>0){let e=u?.freeBoosterRegion??n.regionId;E.push({key:`pack`,rarity:`cyan`,imgUrl:Ne(e),imgKind:`pack`,valueHtml:`<b>+${y} ${y===1?`PACK`:`PACKS`}</b>`,subLabel:`${e.toUpperCase()} PACK`})}s>0&&E.push({key:`bait`,rarity:`violet`,imgUrl:De,imgKind:`icon`,valueHtml:`<b>+${s}</b>`,subLabel:`APEX BAIT`}),v&&E.push({key:`overkill`,rarity:`gold`,imgUrl:Ee,imgKind:`icon`,valueHtml:`<b class="bm-rollup-overkill" data-rollup-target="${_}">+0</b>`,subLabel:`OVERKILL +15%`,extraAttr:`data-overkill-bonus="true"`});let D=E;if(E.length===3){let e=E.findIndex(e=>e.key===`pack`);if(e!==-1&&e!==1){let t=[...E],[n]=t.splice(e,1);t.splice(1,0,n),D=t}}let O=D.map((e,t)=>{let n=D.length===3&&t===1,r=D.length===3?t===0?`is-fan-left`:t===1?`is-fan-center`:`is-fan-right`:D.length===2?t===0?`is-fan-pair-left`:`is-fan-pair-right`:``;return`
            <div class="bm-vic-loot-item is-${e.rarity} ${r} ${n?`is-hero`:``}" style="--loot-idx:${t}" ${e.extraAttr??``}>
              <div class="bm-vic-loot-art-wrap ${e.imgKind===`pack`?`is-pack`:``}">
                <span class="bm-vic-loot-glow" aria-hidden="true"></span>
                <img class="bm-vic-loot-img ${e.imgKind===`pack`?`is-pack`:``}" src="${e.imgUrl}" alt="" draggable="false" />
              </div>
              <div class="bm-vic-loot-val">${e.valueHtml}</div>
              <span class="bm-vic-loot-sub">${P(e.subLabel)}</span>
            </div>`}).join(``),k=[];if(V){let e=C(V);e&&W&&k.push(`${e.crestName.toUpperCase()} EARNED!`)}return X?.unlockedBossSpeciesId&&k.push(`APEX UNSEALED FOR FISHING!`),X?.tierAdvanced&&X.bossTierNow&&k.push(`TIER ${X.bossTierNow} CLEARED!`),X?.binderSlotsAdded&&k.push(`+${X.binderSlotsAdded} BINDER SLOTS`),X?.rematchCapReached&&k.push(`DAILY COIN CAP 3/3`),`
        <section class="bm-result-sheet is-victory is-victory-b">
          <div class="bm-vic-confetti" aria-hidden="true">${Array.from({length:12},(e,t)=>`<span class="bm-vic-spark s${t+1}"></span>`).join(``)}</div>
          <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>

          <header class="bm-vic-hero">
            <div class="bm-vic-crest-wrap">
              <img class="bm-vic-sunburst" src="${Oe}" alt="" aria-hidden="true" draggable="false" />
              <img class="bm-vic-crest" src="${c}" alt="" draggable="false" />
            </div>
            <div class="bm-vic-outcome">VICTORY!</div>
            <div class="bm-vic-subtitle">${P(`${n.name.toUpperCase()} DEFEATED`)}</div>
          </header>

          ${S.length>0?`<div class="bm-vic-stars-stage" aria-label="Arena Stars earned">
                  <div class="bm-vic-stars-row">${T}</div>
                  ${a>0?`<div class="bm-vic-stars-delta">
                          <span>+${a}</span>
                          <img class="bm-vic-delta-star" src="${Se}" alt="" draggable="false" />
                        </div>`:``}
                </div>`:``}

          <div class="bm-vic-treasure-stage">
            ${D.length>0?`<div class="bm-vic-loot-fan count-${D.length}" aria-label="Victory Loot">${O}</div>`:``}

            <div class="bm-vic-chest-stage ${p?`is-unlocked`:`is-locked`}">
              <div class="bm-vic-chest-aura" aria-hidden="true">
                <img class="bm-vic-chest-rays" src="${Oe}" alt="" draggable="false" />
              </div>
              <button type="button" class="bm-vic-chest-btn" data-bm-act="bounce-chest" aria-label="${P(b)}">
                <img class="bm-vic-chest-img" src="${re}" alt="" draggable="false" />
              </button>
              <div class="bm-vic-chest-name">${P(b)}</div>
              <div class="bm-vic-road-bar" role="progressbar" aria-valuenow="${g}" aria-valuemin="0" aria-valuemax="100">
                <span class="bm-vic-road-fill" data-to-pct="${g}" style="clip-path:inset(0 ${Math.max(0,100-ee)}% 0 0)"></span>
                <strong class="bm-vic-road-label">${x}</strong>
              </div>
            </div>

            ${k.length>0?`<div class="bm-vic-callout-row">${k.map(e=>`<span class="bm-vic-callout">${P(e)}</span>`).join(``)}</div>`:``}
          </div>

          <div class="bm-result-actions bm-vic-actions">
            <button type="button" class="bm-res-hero-cta is-gold bm-vic-claim-cta" data-bm-act="${te?`next-boss`:B?`close-modal`:`back-to-hub`}">${te?`NEXT BOSS!`:`CLAIM ALL!`}</button>
            <div class="bm-result-secondary-row">
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="retry-battle">REMATCH</button>
              <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
            </div>
          </div>
        </section>`};if(i)return O();let ie=D(`rival`,!0),ae=D(`player`,!1),A=N.getProgress?.(),j=V?C(V)??null:null,ce=j&&A?oe(A,j.region):!1,le=j&&A?de(A,j.region):0,ue=!!(j&&!ce&&le>=1),fe=j?k(j.region):null,M=j&&A?w(A,j.region):null,pe=!!(j&&!ce&&le>=2&&M),me=ue?`HARKEN'S COUNTER DECK`:`CAPTAIN'S TIP`,he=ue&&fe?fe.tip:n.tip||`Use Guard to keep attackers away from your boat.`;return`
      <section class="bm-result-sheet is-defeat">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${E}" alt="" draggable="false" />
          <div class="bm-outcome">DEFEAT</div>
          <h3 class="bm-result-title">${P(n.name.toUpperCase())}</h3>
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
            <img class="bm-stat-ico" src="${Le}" alt="" />
            <b>${e.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${ne.atk}" alt="" />
            <b>${e.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${re.bolt}" alt="" />
            <b>${e.edgeHits}</b>
            <span>EFFECTS</span>
          </div>
        </div>

        <div class="bm-defeat-feedback">
          <div class="bm-close-fight-bar">
            <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-g)}% 0 0)"></span>
            <strong>${m>0&&m<=h*.25?`SO CLOSE! `:m<=h*.6?`CLOSE FIGHT! `:``}${n.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${m}/${h} HP</strong>
          </div>
          <div class="bm-captain-tip-card">
            <div class="bm-harken-avatar" aria-hidden="true">
              <img class="bm-harken-ring" src="${xe}" alt="" draggable="false" />
              <span class="bm-harken-mask">
                <img class="bm-harken-img" src="${be}" alt="" draggable="false" />
              </span>
            </div>
            <div class="bm-captain-tip-copy">
              <span class="bm-captain-tip-label">${P(me)}</span>
              <p>${P(he)}</p>
            </div>
          </div>
          ${pe&&M?`<div class="bm-defeat-pass-note">
                  <span class="bm-defeat-pass-title">ANGLER'S PASS</span>
                  <span class="bm-defeat-pass-status">${P(He(M))}</span>
                </div>`:``}
        </div>

        <div class="bm-result-actions">
          <button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">${j?`RETRY`:`REMATCH!`}</button>
          ${ue?`<button type="button" class="bm-warden-harken-btn" data-bm-act="borrow-harken-deck">BORROW HARKEN'S COUNTER DECK</button>`:``}
          ${pe&&M?`<button type="button" class="bm-warden-pass-btn ${M.canClaim?`is-ready`:`is-locked`}" data-bm-act="claim-anglers-pass"${M.canClaim?``:` disabled`}>PROVE ANGLER MASTERY</button>`:``}
          <div class="bm-result-secondary-row">
            ${j?`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="back-to-briefing">BRIEFING</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="close-modal">BACK TO ISLAND</button>`:`<button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${B?`close-modal`:`back-to-hub`}">${B?`SEA`:`ARENA`}</button>`}
          </div>
        </div>
      </section>`},bt=t=>{let n=G;if(!n)return;U&&(U=!1,We=!0),J=null,Y!==null&&(window.clearTimeout(Y),Y=null),Je(),Qe(),L=`battle`,Q();let r=F.querySelector(`.bm-battle-mount`);if(!r)return;let i=t&&t.length===16?t.map((e,t)=>g(e,`harken_loan_${t}_${e}`,{fixedRoll:.6,level:1})):tt().deckCards,a=e(N.getProgress?.()?.boat),s=m({regionId:n.regionId,rivalName:n.name,isBoss:n.kind===`ocean_boss`,boatHp:n.enemyBoatHp??30});Ge=new o(r,{devMode:!1,embedded:!0,encounter:n,playerTeam:i,playerBoatName:a.boatName,rivalBoatName:s.boatName,relicModifiers:N.getRelicModifiers?.(),audio:N.audio,onComplete:e=>{let t=N.getProgress?.(),r=V,i=r&&t?oe(t,r):!1;K=e,X=N.onEncounterComplete?.(e,n),r&&(e.winner===`player`?(t&&(j(t,r),N.onSaveProgress?.()),W=!i,i||H?.onCrestEarned?.(r,!1)):(W=!1,t&&(ge(t,r),N.onSaveProgress?.())))},onClose:()=>{if(Qe(),K)L=`result`;else if(V)L=`briefing`;else if(B){$.close();return}else L=`hub`;Q()}})},Q=()=>{if(Ye(),Je(),!I)return;let{champions:e,bosses:t,selected:r,defeated:i,bossTiers:a}=ct(),o=e.filter(e=>i.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=V?C(V)??null:null,l=L===`battle`?G?.name??`TIDE ARENA`:L===`briefing`?c?je[c.region]:G?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:L===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,u=L===`hub`?R===`trial`||R===`duelists`?Pe[R].toUpperCase():R===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:c?c.islandName.toUpperCase():G?.regionName.toUpperCase()??`HARBOR DOCK`,d=L===`hub`&&!B,f=``;f=L===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:L===`briefing`?vt():L===`result`?yt():_t();let p=L===`hub`?r:G,m=L===`result`?K?.winner===`rival`:p?.kind===`ocean_boss`;p&&F.style.setProperty(`--bm-region-bg`,`url('${n(p.regionId,m)}')`);let h=L===`result`&&K?.winner===`player`;F.innerHTML=`
      <div class="bm-shell ${L===`battle`?`is-battle-mode`:``} ${L===`result`?`is-result-mode`:``} ${h?`is-victory-result`:``} ${L===`result`&&!h?`is-defeat-result`:``}">
        ${L!==`battle`&&L!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${P(l)}</h2>
                  <span class="bm-header-sub">${P(u)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`:``}
        ${d?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${Object.entries(Pe).map(([e,t])=>`
                  <button type="button" class="bm-tab ${R===e?`is-active`:``}"
                    data-bm-act="switch-tab" data-tab="${e}" aria-pressed="${R===e}">${t}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${L===`battle`?`is-battle-stage`:``}">
          ${f}
        </div>
        <div class="bm-toast" role="status" ${J?``:`hidden`}>${J?P(J):``}</div>
      </div>`;let g=F.querySelector(`.bm-help-slot`);g&&g.replaceChildren(ee(`tide_arena`)),L!==`battle`&&mt(),xt(),L===`result`&&K?.winner===`player`&&Ze()},xt=()=>{F.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),F.querySelectorAll(`[data-bm-act]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.bmAct;if(n===`preview-card`){let e=t.dataset.speciesId;if(e){let t=v(e);Z(`click`),i({speciesId:e,artworkSpeciesId:t?.visualSpeciesId,keywords:h(e)})}}else if(n===`inspect-rival-boat`){let{selected:e}=ct(),t=G??e;if(t){let e=m({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});Z(`click`),a({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(n===`inspect-player-boat`){let t=e(N.getProgress?.()?.boat);Z(`click`),a({side:`player`,boatName:t.boatName,captainName:`Captain`,hp:t.hp,maxHp:t.hp,summary:t.summary,extraNote:t.tacticalTip})}else if(n===`select-deck-slot`){let e=Number(t.dataset.slotIdx);if(e===0||e===1||e===2){let n=N.getProgress?.();if(n)A(n,e),N.onSaveProgress?.();else{let n=t.dataset.profileId??`deck_${e+1}`;N.setActiveDeckProfile?.(n)}Z(`tab`),Q()}}else if(n===`bounce-chest`){t.classList.remove(`is-tapped`),t.offsetWidth,t.classList.add(`is-tapped`);try{N.audio?.playChestEvent?.(`open`)}catch{}}else if(n===`close-modal`)$.close();else if(n===`switch-tab`){let e=t.dataset.tab;if(!Object.hasOwn(Pe,e))return;e!==R&&(Z(`tab`),R=e,z=null,Q())}else if(n===`select-encounter`){let e=t.dataset.encId;e&&e!==z&&(Z(`click`),z=e,Q())}else if(n===`auto-counter`){let{selected:e}=ct();if(!e)return;let t=Ue(et(),e.teamIds);t.length>0&&(N.setActiveDeckIds(t),N.onSaveProgress?.(),Z(`click`),$e(`16-CARD DECK AUTO-BUILT`),Q())}else if(n===`edit-deck`){if(Z(`tab`),N.onOpenCardBookTeam){N.onOpenCardBookTeam();return}}else if(n===`find-warden`){let e=t.dataset.wardenRegion;if(!e)return;if(Z(`click`),N.onFindWardenOnMap){N.onFindWardenOnMap(e);return}let n=C(e),r=M.find(t=>t.regionId===e);n&&$e(`Sail to ${n.islandName} in ${r?.regionName??e}`)}else if(n===`warden-smart-auto`){let e=V?Me[V]:`balanced`;dt(e),Z(`click`),$e(`DECK OPTIMIZED!`),Q()}else if(n===`borrow-harken-deck`){if(!V)return;let e=k(V);Z(`click`),K=null,bt(e.deckIds)}else if(n===`claim-anglers-pass`){if(!V)return;let e=N.getProgress?.();if(!e||!w(e,V).canClaim)return;j(e,V,{viaAnglersPass:!0}),N.onSaveProgress?.(),H?.onCrestEarned?.(V,!0);try{let e=N.audio;e?.playUpgradeChime?e.playUpgradeChime():Z(`click`)}catch{}let t=C(V);$e(`${t?t.crestName.toUpperCase():`SEA CREST`} EARNED!`),L=`briefing`,K=null,Q()}else if(n===`open-research-quests`){let e=H?.onOpenResearchQuests;if(!e)return;Z(`click`),$.close(),e()}else if(n===`back-to-briefing`)Z(`tab`),L=`briefing`,K=null,Q();else if(n===`quick-fight`){let e=t.dataset.encId,{activeList:n,defeated:r}=ct(),i=n.find(t=>t.id===e);if(i&&nt(i.regionId)){if(R===`champions`&&rt(i,r))return;Z(`click`),G=i,K=null,bt()}}else if(n===`launch-battle`||n===`retry-battle`)Z(`click`),K=null,bt();else if(n===`next-boss`&&G?.kind===`ocean_boss`){let e=G.bossTier??1;if(e>=3||!X?.tierAdvanced)return;G=le(G.regionId,e+1),L=`briefing`,K=null,Q()}else n===`back-to-hub`&&(Z(`tab`),B=!1,G=null,L=`hub`,K=null,Q())})})},St=e=>{e.target===F&&L!==`battle`&&$.close()};F.addEventListener(`click`,St);let Ct=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!F.inert&&I&&L!==`battle`&&$.close()};window.addEventListener(`keydown`,Ct);let $={open(e){e===`deck`&&N.onOpenCardBookTeam?N.onOpenCardBookTeam():(I=!0,B=!1,V=null,H=null,U=!1,W=!1,L=`hub`,R=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,z=null,G=null,K=null,F.hidden=!1,Z(`open`),Q())},openDirectEncounter(e){let t=T(e.id)??null;I=!0,B=!0,V=t?.region??null,H=null,W=!1,U=t?ft()&&!We:!1,G=e,K=null,L=`briefing`,F.hidden=!1,Z(`open`),Q()},openWardenChallenge(e,t){let n=C(e),r=(n?M.find(e=>e.id===n.encounterId):void 0)??M.find(t=>t.regionId===e);if(!r)return;let i=ft();I=!0,B=!0,V=e,H=t??null,U=i&&!We,W=!1,G=r,K=null,X=void 0,L=`briefing`,F.hidden=!1,Z(`open`),Q()},close(){I&&(I=!1,V=null,H=null,U=!1,W=!1,Ye(),Je(),Qe(),F.hidden=!0,F.innerHTML=``,Z(`close`),N.onClose?.())},setPaused(e){F.inert=e,Ge?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return I},refresh(){I&&L!==`battle`&&Q()},destroy(){Ye(),Je(),Qe(),Y!==null&&(window.clearTimeout(Y),Y=null),F.removeEventListener(`click`,St),window.removeEventListener(`keydown`,Ct),F.remove()}};return $}export{Ue as buildAutoCounterDeckIds,F as createBattleModal};