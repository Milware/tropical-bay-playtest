import{a as e,c as t,d as n,f as r,g as i,h as a,i as o,l as s,m as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./battle-ui-CyNIkbmr.js";import{Ga as g,Ja as _,La as v,Pa as y,Xs as b,ao as x,eo as S,ga as C,ha as ee,u as te}from"./island-Bq0yjiB4.js";import{B as ne,H as re,U as w,V as T,h as ie,m as ae,x as oe,z as se}from"./index-tKYzzsid.js";import{o as E}from"./catalog-DEKdLfa_.js";var D=new URL(new URL(`card_back_coastal_anchor-C_3wbouX.webp`,import.meta.url).href,``+import.meta.url).href,ce=new URL(new URL(`boat_medallion_enemy-mKj26Mbx.webp`,import.meta.url).href,``+import.meta.url).href,le=new URL(new URL(`boat_medallion_player-COHrOac9.webp`,import.meta.url).href,``+import.meta.url).href,ue=new URL(new URL(`hp_shield_emerald-8Q6Lak4K.webp`,import.meta.url).href,``+import.meta.url).href,de=new URL(new URL(`hp_shield_ruby-CZDxJ71i.webp`,import.meta.url).href,``+import.meta.url).href,O={champions:`Champions`,bosses:`Ocean Bosses`,duelists:`Sea Duelists`,trial:`Daily Trial`},k=new Intl.NumberFormat(`en-US`),fe=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href;var pe=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,A=new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href;function me(e){return k.format(Math.max(0,Math.round(e)))}function j(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function he(e){return e===`shallows`?`shallow`:e}function ge(e){switch(he(e)){case`shallow`:return`SHALLOW`;case`amber`:return`AMBER`;case`reef`:return`REEF`;case`ocean`:return`OCEAN`;case`fog`:return`FOG`;case`strange`:return`STRANGE`;case`rift`:return`RIFT`;default:return`HARBOR`}}function _e(e,t){let n=new Map,r=[];for(let t of e)n.has(t.speciesId)||(n.set(t.speciesId,t.uid),r.push(t.speciesId));return _(r).map(e=>n.get(e)??e)}function ve(k){let ve=k.container??document.body,M=document.createElement(`div`);M.className=`bm-backdrop`,M.hidden=!0,M.setAttribute(`role`,`dialog`),M.setAttribute(`aria-modal`,`true`),M.setAttribute(`aria-label`,`Tide Arena`),ve.appendChild(M);let N=!1,P=`hub`,F=`champions`,I=null,L=!1,R=null,z=null,B=null,V=[],H=[],U=null,W=null,G,ye=[],K=()=>{for(;ye.length>0;)ye.pop()?.destroy()},q=()=>{for(let e of V)e();V=[];for(let e of H)window.clearTimeout(e);H=[]},be=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,xe=()=>{q();let e=be(),t=e=>`+${me(e)} C`,n=M.querySelector(`.bm-rollup-coins`);if(n){let r=Number(n.dataset.rollupTarget??0),i=n.closest(`.bm-reward-line`);V.push(te(n,0,r,e?0:520,{format:t,container:i}))}let r=M.querySelector(`.bm-rollup-overkill`);if(r){let n=Number(r.dataset.rollupTarget??0),i=r.closest(`.bm-reward-line`),a=()=>{r.isConnected&&V.push(te(r,0,n,e?0:420,{format:t,container:i}))};e?a():H.push(window.setTimeout(a,220))}},J=e=>{try{let t=k.audio;if(t&&typeof t.playUiSound==`function`){t.playUiSound(e);return}let n=k.audio;n&&typeof n.playUiClick==`function`&&n.playUiClick()}catch{}},Y=()=>{B&&=(B.destroy(),null)},Se=e=>{U=e,W!==null&&window.clearTimeout(W),W=window.setTimeout(()=>{U=null,W=null;let e=M.querySelector(`.bm-toast`);e&&(e.hidden=!0)},2e3)},Ce=()=>{let e=k.getBinder(),t=[];for(let n of e)try{t.push(y(n))}catch{}if(t.length>=3)return t;let n=[...t];for(let e of T){if(n.length>=3)break;n.some(t=>t.speciesId===e.speciesId)||n.push(y(e))}return n},we=()=>{let e=Ce(),t=new Map,n=new Map;for(let r of e)t.set(r.uid,r),n.has(r.speciesId)||n.set(r.speciesId,r);let r=k.getActiveDeckIds(),i=[];for(let e=0;e<r.length&&i.length<16;e++){let a=r[e],o=t.get(a);if(o){i.push({...o,uid:`${o.uid}#${i.length}`});continue}let s=a.replace(/^(master_|card_)/,``),c=n.get(s);c?i.push({...c,uid:`${c.uid}#${i.length}`}):S(s)&&i.push(g(s,`loan_${s}_${i.length}`,{fixedRoll:.6,level:1}))}let a=i.length;if(i.length<16){let t=_(e.map(e=>e.speciesId));for(let e of t){if(i.length>=16)break;let t=n.get(e);t?i.push({...t,uid:`${t.uid}#${i.length}`}):i.push(g(e,`auto_${e}_${i.length}`,{fixedRoll:.6,level:1}))}}let o=i.map(e=>e.speciesId),s=new Map;for(let e of i)s.has(e.speciesId)||s.set(e.speciesId,e);return{deckCards:i,deckSpeciesIds:o,showcaseCards:Array.from(s.values()).sort((e,t)=>{let n=S(e.speciesId),r=S(t.speciesId),i=Number(!!r?.isSupercard)-Number(!!n?.isSupercard);if(i!==0)return i;let a=(r?.cost??0)-(n?.cost??0);return a===0?(t.power??v(t))-(e.power??v(e)):a}).slice(0,3),rawConfiguredCount:a}},X=e=>{let t=he(e);return t===`shallow`||k.getUnlockedRegions().map(he).includes(t)},Te=()=>{let e=k.getArenaProgress().bossTierCleared??{},t=fe.map(t=>{let n=e[t]??0,r=Math.max(1,Math.min(3,n+1));return w(t,r)}),n=k.getEncounters?.();return{champions:n&&n.length>0?n.filter(e=>e.kind===`league`):se,bosses:t}},Ee=(e,t,n)=>e.kind===`trial`?k.getArenaProgress().dailyTrialClearedDate===new Date().toISOString().slice(0,10):e.kind===`ocean_boss`?(n[e.regionId]??0)>=(e.bossTier??1):t.has(e.id),De=(e,t,n)=>{if(e.length===0)return null;let r=e.find(e=>X(e.regionId)&&!Ee(e,t,n));if(r)return r;let i=e.filter(e=>X(e.regionId));return i.length>0?i[i.length-1]:e[0]},Z=()=>{let e=k.getArenaProgress(),t=new Set(e.defeatedEncounterIds??[]),n=e.bossTierCleared??{},{champions:r,bosses:i}=Te(),a={champions:r,bosses:i,duelists:ne,trial:[re(Math.floor(Date.now()/864e5))]}[F],o=a.find(e=>e.id===I)??null;return o||(o=De(a,t,n),I=o?.id??null),{champions:r,bosses:i,activeList:a,selected:o,defeated:t,bossTiers:n}},Oe=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return Array.from(t.entries()).sort((e,t)=>{let n=S(e[0]),r=S(t[0]),i=(n?.cost??9)-(r?.cost??9);return i===0?(n?.name??e[0]).localeCompare(r?.name??t[0]):i}).map(([e,t])=>{let n=S(e),r=n?.name??E[e]?.name??e,i=n?.cost??1;return`
          <button
            type="button"
            class="bm-pano-card-btn"
            data-bm-act="preview-card"
            data-species-id="${j(e)}"
            aria-label="${j(r)} Cost ${i} x${t}, tap for details"
          >
            <div class="bm-pano-v11-mount" data-v11-species="${j(e)}"></div>
            ${t>1?`<span class="bm-pano-qty">x${t}</span>`:``}
          </button>`}).join(``)},ke=()=>{M.querySelectorAll(`[data-v11-species]`).forEach(e=>{let t=e.dataset.v11Species;if(!t)return;let n=S(t),r=ee({speciesId:t,artworkSpeciesId:n?.visualSpeciesId,speciesName:n?.name??E[t]?.name??t,rarity:n?.rarity??E[t]?.rarity??`Common`,cost:n?.cost??1,hp:n?.hp,atk:n?.atk,spd:n?.spd,fishType:n?.fishType,abilityName:n?.abilityName,abilityText:n?.abilityText,abilityIconKey:n?.abilityIconKey}),i=e.classList.contains(`bm-signature-v11-mount`),a=e.getBoundingClientRect().width||e.clientWidth,o=C(r,{widthPx:a>40?Math.round(a):i?78:98,compact:!0,interactive:!1});ye.push(o),e.replaceChildren(o.root)})},Ae=e=>{let t=k.getProgress?.();if(t){let e=ie(t),n=ae(t);return{html:`
          <div class="bm-deck-tabs-bar">
            <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${e.map((e,t)=>{let r=t===n;return`
            <button
              type="button"
              class="bm-deck-slot-tab${r?` is-active`:``}"
              data-bm-act="select-deck-slot"
              data-slot-idx="${t}"
              aria-pressed="${r?`true`:`false`}"
            >DECK ${t+1}</button>`}).join(``)}</div>
            <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">EDIT DECK</button>
          </div>`,activeIdx:n}}let n=k.getDeckProfiles?.()??[],r=k.getActiveDeckProfileId?.()??n[0]?.id??`deck_1`,i=[0,1,2].map(e=>n[e]??{id:`deck_${e+1}`,name:`Deck ${e+1}`,cardIds:[]}),a=Math.max(0,i.findIndex(e=>e.id===r));return{html:`
        <div class="bm-deck-tabs-bar">
          <div class="bm-deck-slot-tabs" role="tablist" aria-label="Battle Deck Slots">${i.map((e,t)=>{let n=t===a;return`
          <button
            type="button"
            class="bm-deck-slot-tab${n?` is-active`:``}"
            data-bm-act="select-deck-slot"
            data-slot-idx="${t}"
            data-profile-id="${j(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >DECK ${t+1}</button>`}).join(``)}</div>
          <button type="button" class="bm-dock-cards-btn" id="bm-open-cards-btn" data-bm-act="edit-deck">EDIT DECK</button>
        </div>`,activeIdx:a}},je=()=>{let{activeList:e,selected:t,defeated:n,bossTiers:r}=Z();if(!t)return``;let{deckSpeciesIds:i}=we(),a=t.deckIds&&t.deckIds.length>0?t.deckIds:_(t.teamIds),o=t.teamIds[0]??a[0]??`striped_bream`,s=X(t.regionId),l=t.kind===`ocean_boss`,u=Ee(t,n,r),f=t.enemyBoatHp??30,p=c({regionId:t.regionId,rivalName:t.name,isBoss:l,boatHp:f}),m=d(k.getProgress?.()?.boat),{html:h}=Ae(i.length),g=e.indexOf(t),v=t=>e.length<2?``:`<button type="button" class="bm-tab" data-bm-act="select-encounter"
        data-enc-id="${j(e[(g+t+e.length)%e.length].id)}" aria-label="${t<0?`Previous`:`Next`} region">${t<0?`&lt;`:`&gt;`}</button>`,y=u&&(k.getArenaProgress().dailyPaidWinsCount??0)>=3,b=u?t.rewards.rematchCoins:t.rewards.firstWinCoins,x=u?0:t.rewards.freeBoosterPacks??0,S=ge(t.rewards.freeBoosterRegion??t.regionId);return`
      <nav class="bm-region-picker" aria-label="Arena regions">
        ${v(-1)}
        <span class="bm-tactics-plaque">${j(t.regionName.toUpperCase())}</span>
        ${v(1)}
      </nav>

      <section class="bm-hero-stage" id="bm-hero-stage" data-encounter-id="${j(t.id)}">
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            <h3 class="bm-stage-opp-name">${j(t.name)}</h3>
          </div>
        </div>

        <div class="bm-boat-plaque-row is-enemy">
          <button type="button" class="bm-boat-plaque is-enemy" data-bm-act="inspect-rival-boat" aria-label="Inspect enemy boat ${j(p.boatName)}">
            <img class="bm-boat-mini-ico" src="${ce}" alt="" />
            <span class="bm-boat-plaque-name">${j(p.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-enemy">
              <img class="bm-boat-hp-ico" src="${de}" alt="" />
              <span>${p.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-rival-boat" aria-label="Enemy boat info">i</button>
        </div>

        <div class="bm-mystery-stage" id="bm-foe-deck-strip" aria-label="Challenger signature card and hidden 16-card deck">
          <img class="bm-mystery-back is-left" src="${D}" alt="" aria-hidden="true" />
          <button
            type="button"
            class="bm-signature-v11-btn"
            data-bm-act="preview-card"
            data-species-id="${j(o)}"
            aria-label="Inspect rival signature card"
          >
            <div class="bm-signature-v11-mount" data-v11-species="${j(o)}"></div>
          </button>
          <img class="bm-mystery-back is-right" src="${D}" alt="" aria-hidden="true" />
        </div>

        <div class="bm-stage-bottom-stack">
          <span class="bm-tactics-plaque">${u?`REMATCH`:`FIRST CLEAR`}</span>
          <div class="bm-stage-reward-group">
            ${!u&&t.rewards.apexBaitCount?`<span class="bm-stat-plaque">+${t.rewards.apexBaitCount} APEX BAIT</span>`:``}
            ${x>0?`<span class="bm-stat-plaque is-loot"><img class="bm-ico" src="${pe}" alt="" />+${x} ${j(S)} PACK</span>`:``}
            <span class="bm-stat-plaque is-gold">${y?`DAILY CAP 3/3`:`+${me(b)}<img class="bm-ico" src="${A}" alt="" />`}</span>
          </div>
        </div>
      </section>

      <section class="bm-team-dock" id="bm-team-dock" aria-label="Your 16-Card Deck">
        ${h}
        <div class="bm-boat-plaque-row is-player">
          <button type="button" class="bm-boat-plaque is-player" data-bm-act="inspect-player-boat" aria-label="Inspect your boat ${j(m.boatName)}">
            <img class="bm-boat-mini-ico" src="${le}" alt="" />
            <span class="bm-boat-plaque-name">${j(m.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-player">
              <img class="bm-boat-hp-ico" src="${ue}" alt="" />
              <span>${m.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-player-boat" aria-label="Your boat info">i</button>
          <span class="bm-stat-plaque is-gold bm-deck-count-plaque" data-deck-size="${i.length}">${i.length}/16</span>
        </div>

        <div class="bm-v11-panorama" id="bm-player-deck-strip" aria-label="Swipeable gallery of your 16-card deck">
          ${Oe(i)}
        </div>

        <div class="bm-battle-cta-row">
          ${s?`<button type="button" class="bm-hero-battle-btn" id="bm-hero-battle-btn" data-bm-act="quick-fight" data-enc-id="${j(t.id)}">
                  ${u?`REMATCH!`:`BATTLE!`}
                </button>`:`<button type="button" class="bm-hero-locked-btn" disabled>
                  UNLOCK ${j(t.regionName.toUpperCase())}
                </button>`}
        </div>
      </section>`},Me=()=>{let e=R;if(!e)return``;let{deckSpeciesIds:n}=we(),r=e.kind===`ocean_boss`&&e.bossSpeciesId,i=k.getArenaProgress(),a=i.defeatedEncounterIds?.includes(e.id),o=[a&&(i.dailyPaidWinsCount??0)>=3?`DAILY CAP 3/3`:`+${me(a?e.rewards.rematchCoins:e.rewards.firstWinCoins)} COINS`];!a&&e.rewards.freeBoosterPacks&&o.push(`+${e.rewards.freeBoosterPacks} PACK`),!a&&e.rewards.apexBaitCount&&o.push(`+${e.rewards.apexBaitCount} APEX BAIT`);let s=e.teamIds[0]??e.deckIds?.[0]??`striped_bream`,l=e.enemyBoatHp??30,u=c({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:l}),f=d(k.getProgress?.()?.boat),{html:p}=Ae(n.length);return`
      <section class="bm-hero-stage is-briefing">
        ${r?`<img class="bm-boss-art" src="${t(r)}" alt="" />`:``}
        <div class="bm-stage-head">
          <div class="bm-stage-title-stack">
            ${r?`<span class="bm-tactics-plaque">TIER ${`I`.repeat(e.bossTier??1)}</span>`:``}
            <h3 class="bm-stage-opp-name">${j(e.name)}</h3>
          </div>
        </div>
        <div class="bm-boat-plaque-row is-enemy">
          <button type="button" class="bm-boat-plaque is-enemy" data-bm-act="inspect-rival-boat">
            <img class="bm-boat-mini-ico" src="${ce}" alt="" />
            <span class="bm-boat-plaque-name">${j(u.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-enemy">
              <img class="bm-boat-hp-ico" src="${de}" alt="" />
              <span>${u.hp} HP</span>
            </span>
          </button>
          <button type="button" class="bm-info-btn" data-bm-act="inspect-rival-boat" aria-label="Enemy boat info">i</button>
        </div>
        <div class="bm-mystery-stage">
          <img class="bm-mystery-back is-left" src="${D}" alt="" aria-hidden="true" />
          <button type="button" class="bm-signature-v11-btn" data-bm-act="preview-card" data-species-id="${j(s)}">
            <div class="bm-signature-v11-mount" data-v11-species="${j(s)}"></div>
          </button>
          <img class="bm-mystery-back is-right" src="${D}" alt="" aria-hidden="true" />
        </div>
        ${r&&e.bossTrait?`<div class="bm-trait">
          <strong>${j(e.bossTrait.name.toUpperCase())}</strong>
          <span>${j(e.bossTrait.desc)}</span>
          ${i.unlockedApexBosses?.includes(r)?``:`<strong>WIN TO UNSEAL APEX FOR FISHING</strong>`}
          <span>${a?`REMATCH`:`FIRST CLEAR`} ${o.join(`  `)}</span>
        </div>`:``}
      </section>

      <section class="bm-team-dock">
        ${p}
        <div class="bm-boat-plaque-row is-player">
          <button type="button" class="bm-boat-plaque is-player" data-bm-act="inspect-player-boat">
            <img class="bm-boat-mini-ico" src="${le}" alt="" />
            <span class="bm-boat-plaque-name">${j(f.boatName.toUpperCase())}</span>
            <span class="bm-boat-hp-inline is-player">
              <img class="bm-boat-hp-ico" src="${ue}" alt="" />
              <span>${f.hp} HP</span>
            </span>
          </button>
          <span class="bm-stat-plaque is-gold bm-deck-count-plaque">${n.length}/16</span>
        </div>
        <div class="bm-v11-panorama">
          ${Oe(n)}
        </div>
        <div class="bm-battle-cta-row">
          <button type="button" class="bm-hero-battle-btn" data-bm-act="launch-battle">${r?`CHALLENGE!`:`BATTLE!`}</button>
        </div>
      </section>`},Ne=()=>{let n=z,r=R;if(!n||!r)return``;let i=n.winner===`player`,a=Math.max(0,n.playerBoatHp??0),o=Math.max(1,n.playerBoatMaxHp??30),c=Math.max(0,n.rivalBoatHp??0),d=Math.max(1,n.rivalBoatMaxHp??30),g=Math.round(a/o*100),_=Math.round(c/d*100),v=i&&r.kind===`ocean_boss`&&r.bossTier&&r.bossTier<3&&G?.tierAdvanced,y=G?.overkillCoins??0,b=y>0,S=G?.boosterPacksGranted??0,C=r.kind===`ocean_boss`&&!!r.bossSpeciesId,ee=s(r.regionId,r.tier),te=C&&r.bossSpeciesId?t(r.bossSpeciesId):h(r.regionId),ne=C&&r.bossSpeciesId?p(r.bossSpeciesId).url:u[ee],re=i?l:m,w=[];if(G){G.rematchCapReached&&w.push(`DAILY CAP 3/3`),G.starsGained&&w.push(`ARENA STARS +`+G.starsGained),G.apexBaitGranted&&w.push(`APEX BAIT +`+G.apexBaitGranted),G.binderSlotsAdded&&w.push(`BINDER SLOTS +`+G.binderSlotsAdded),G.unlockedBossSpeciesId&&w.push(`APEX UNSEALED FOR FISHING!`),G.tierAdvanced&&w.push(`TIER `+G.bossTierNow+` CLEARED`),w.push(...G.newMilestones);for(let e of G.newChallenges){let t=r.challenges.find(t=>t.id===e);t&&w.push(t.label)}}let T=(t,n)=>{let i=t===`player`,s=i?a:c,l=i?o:d,u=i?g:_,p=i?e:te,m=i?f:ne,h=i?`YOU`:r.name.split(` `).slice(-1)[0].toUpperCase();return`
        <div class="bm-duelist-col ${i?`is-player`:`is-rival`} ${n?`is-winner`:`is-fallen`}">
          <div class="bm-duelist-medallion ${!i&&C?`is-boss`:``}">
            <span class="bm-duelist-mask">
              <img class="bm-duelist-art" src="${p}" alt="" draggable="false" />
            </span>
            <img class="bm-duelist-frame" src="${m}" alt="" draggable="false" />
          </div>
          <span class="bm-duelist-name">${j(h)}</span>
          <div class="bm-duelist-hp ${i?`is-player`:`is-rival`}">
            <span class="bm-duelist-hp-fill" style="clip-path:inset(0 ${Math.max(0,100-u)}% 0 0)"></span>
            <strong>${s}/${l} HP</strong>
          </div>
        </div>`},ie=T(i?`player`:`rival`,!0),ae=T(i?`rival`:`player`,!1);return`
      <section class="bm-result-sheet ${i?`is-victory`:`is-defeat`}">
        <button type="button" class="bm-close-btn bm-result-close" data-bm-act="close-modal" aria-label="Close battle result">×</button>
        <header class="bm-result-hero">
          <img class="bm-result-crest" src="${re}" alt="" draggable="false" />
          <div class="bm-outcome">${i?`VICTORY!`:`DEFEAT`}</div>
          <h3 class="bm-result-title">${j(i?`${r.name.toUpperCase()} DEFEATED`:r.name.toUpperCase())}</h3>
        </header>

        <div class="bm-duelist-faceoff">
          ${ie}
          <div class="bm-duelist-vs" aria-hidden="true">
            <img class="bm-vs-swords" src="${x.atk}" alt="" draggable="false" />
            <span>VS</span>
          </div>
          ${ae}
        </div>

        <div class="bm-result-stats-bar" aria-label="Battle summary">
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${x.spd}" alt="" />
            <b>${n.rounds}</b>
            <span>TURNS</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${x.atk}" alt="" />
            <b>${n.rivalKOs}</b>
            <span>FOES KO</span>
          </div>
          <div class="bm-result-stat-item">
            <img class="bm-stat-ico" src="${x.hp}" alt="" />
            <b>${n.edgeHits}</b>
            <span>PROCS</span>
          </div>
        </div>

        ${i?`<div class="bm-result-rewards-panel">
                <div class="bm-rewards-heading">${G?.firstClear?`FIRST CLEAR REWARDS`:`BATTLE REWARDS`}</div>
                <div class="bm-reward-cards-row">
                  <div class="bm-reward-card is-coins">
                    <img class="bm-reward-card-ico" src="${A}" alt="" />
                    <b class="bm-rollup-coins" data-rollup-target="${(G?.coinsGranted??0)-y}">+0 C</b>
                    <span>${G?.firstClear?`FIRST CLEAR!`:`COINS`}</span>
                  </div>
                  ${S>0?`<div class="bm-reward-card is-pack">
                          <img class="bm-reward-card-ico" src="${pe}" alt="" />
                          <b>+${S} PACK</b>
                          <span>BOOSTER PACK</span>
                        </div>`:b?`<div class="bm-reward-card is-overkill" data-overkill-bonus="true">
                          <img class="bm-reward-card-ico" src="${A}" alt="" />
                          <b class="bm-rollup-overkill" data-rollup-target="${y}">+0 C</b>
                          <span>OVERKILL +15%</span>
                        </div>`:``}
                </div>
                ${S>0&&b?`<div class="bm-reward-extra-strip is-overkill" data-overkill-bonus="true">
                        <span>OVERKILL +15% COINS</span>
                        <b class="bm-rollup-overkill" data-rollup-target="${y}">+0 C</b>
                      </div>`:``}
                ${w.map(e=>`<div class="bm-reward-extra-strip"><span>${j(e)}</span></div>`).join(``)}
              </div>`:`<div class="bm-defeat-feedback">
                <div class="bm-close-fight-bar">
                  <span class="bm-close-fight-fill" style="clip-path:inset(0 ${Math.max(0,100-_)}% 0 0)"></span>
                  <strong>${c>0&&c<=d*.25?`SO CLOSE! `:c<=d*.6?`CLOSE FIGHT! `:``}${r.kind===`ocean_boss`?`BOSS`:`RIVAL`} HULL ${c}/${d} HP</strong>
                </div>
                <div class="bm-captain-tip-card">
                  <span class="bm-captain-tip-label">CAPTAIN'S TIP</span>
                  <p>${j(r.tip||`Use Guard to keep attackers away from your boat.`)}</p>
                </div>
              </div>`}

        <div class="bm-result-actions">
          ${i?`<button type="button" class="bm-res-hero-cta is-gold" data-bm-act="${v?`next-boss`:L?`close-modal`:`back-to-hub`}">${v?`NEXT BOSS!`:`CLAIM & CONTINUE!`}</button>
                 <div class="bm-result-secondary-row">
                   <button type="button" class="bm-res-sec-btn is-emerald" data-bm-act="retry-battle">REMATCH</button>
                   <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                 </div>`:`<button type="button" class="bm-res-hero-cta is-emerald" data-bm-act="retry-battle">REMATCH!</button>
                 <div class="bm-result-secondary-row">
                   <button type="button" class="bm-res-sec-btn is-navy" data-bm-act="edit-deck">EDIT DECK</button>
                   <button type="button" class="bm-res-sec-btn is-timber" data-bm-act="${L?`close-modal`:`back-to-hub`}">${L?`SEA`:`ARENA`}</button>
                 </div>`}
        </div>
      </section>`},Pe=()=>{let e=R;if(!e)return;U=null,W!==null&&(window.clearTimeout(W),W=null),K(),Y(),P=`battle`,Q();let t=M.querySelector(`.bm-battle-mount`);if(!t)return;let{deckCards:n}=we(),r=d(k.getProgress?.()?.boat),i=c({regionId:e.regionId,rivalName:e.name,isBoss:e.kind===`ocean_boss`,boatHp:e.enemyBoatHp??30});B=new o(t,{devMode:!1,embedded:!0,encounter:e,playerTeam:n,playerBoatName:r.boatName,rivalBoatName:i.boatName,relicModifiers:k.getRelicModifiers?.(),audio:k.audio,onComplete:t=>{z=t,G=k.onEncounterComplete?.(t,e)},onClose:()=>{if(Y(),z)P=`result`;else if(L){$.close();return}else P=`hub`;Q()}})},Q=()=>{if(q(),K(),!N)return;let{champions:e,bosses:t,selected:n,defeated:r,bossTiers:a}=Z(),o=e.filter(e=>r.has(e.id)).length,s=t.filter(e=>(a[e.regionId]??0)>=1).length,c=P===`battle`?R?.name??`TIDE ARENA`:P===`briefing`?R?.kind===`ocean_boss`?`OCEAN BOSS`:`SEA DUELIST`:P===`result`?`BATTLE SUMMARY`:`TIDE ARENA`,l=P===`hub`?F===`trial`||F===`duelists`?O[F].toUpperCase():F===`bosses`?`OCEAN BOSSES ${s} / ${t.length}`:`REGIONAL CHAMPIONS ${o} / ${e.length}`:R?.regionName.toUpperCase()??`HARBOR DOCK`,u=P===`hub`&&!L,d=``;d=P===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:P===`briefing`?Me():P===`result`?Ne():je();let f=P===`hub`?n:R,p=P===`result`?z?.winner===`rival`:f?.kind===`ocean_boss`;f&&M.style.setProperty(`--bm-region-bg`,`url('${i(f.regionId,p)}')`),M.innerHTML=`
      <div class="bm-shell ${P===`battle`?`is-battle-mode`:``} ${P===`result`?`is-result-mode`:``}">
        ${P!==`battle`&&P!==`result`?`<header class="bm-header">
                <span class="bm-help-slot"></span>
                <div class="bm-header-center">
                  <h2>${j(c)}</h2>
                  <span class="bm-header-sub">${j(l)}</span>
                </div>
                <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">×</button>
              </header>`:``}
        ${u?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${Object.entries(O).map(([e,t])=>`
                  <button type="button" class="bm-tab ${F===e?`is-active`:``}"
                    data-bm-act="switch-tab" data-tab="${e}" aria-pressed="${F===e}">${t}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${P===`battle`?`is-battle-stage`:``}">
          ${d}
        </div>
        <div class="bm-toast" role="status" ${U?``:`hidden`}>${U?j(U):``}</div>
      </div>`;let m=M.querySelector(`.bm-help-slot`);m&&m.replaceChildren(b(`tide_arena`)),P!==`battle`&&ke(),Fe(),P===`result`&&z?.winner===`player`&&xe()},Fe=()=>{M.querySelectorAll(`[data-bm-stop]`).forEach(e=>{e.addEventListener(`click`,e=>e.stopPropagation())}),M.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.bmAct;if(t===`preview-card`){let t=e.dataset.speciesId;if(t){let e=S(t);J(`click`),r({speciesId:t,artworkSpeciesId:e?.visualSpeciesId,keywords:a(t)})}}else if(t===`inspect-rival-boat`){let{selected:e}=Z(),t=R??e;if(t){let e=c({regionId:t.regionId,rivalName:t.name,isBoss:t.kind===`ocean_boss`,boatHp:t.enemyBoatHp??30});J(`click`),n({side:`enemy`,boatName:e.boatName,captainName:t.name,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}}else if(t===`inspect-player-boat`){let e=d(k.getProgress?.()?.boat);J(`click`),n({side:`player`,boatName:e.boatName,captainName:`Captain`,hp:e.hp,maxHp:e.hp,summary:e.summary,extraNote:e.tacticalTip})}else if(t===`select-deck-slot`){let t=Number(e.dataset.slotIdx);if(t===0||t===1||t===2){let n=k.getProgress?.();if(n)oe(n,t),k.onSaveProgress?.();else{let n=e.dataset.profileId??`deck_${t+1}`;k.setActiveDeckProfile?.(n)}J(`tab`),Q()}}else if(t===`close-modal`)$.close();else if(t===`switch-tab`){let t=e.dataset.tab;if(!Object.hasOwn(O,t))return;t!==F&&(J(`tab`),F=t,I=null,Q())}else if(t===`select-encounter`){let t=e.dataset.encId;t&&t!==I&&(J(`click`),I=t,Q())}else if(t===`auto-counter`){let{selected:e}=Z();if(!e)return;let t=_e(Ce(),e.teamIds);t.length>0&&(k.setActiveDeckIds(t),k.onSaveProgress?.(),J(`click`),Se(`16-CARD DECK AUTO-BUILT`),Q())}else if(t===`edit-deck`){if(J(`tab`),k.onOpenCardBookTeam){k.onOpenCardBookTeam();return}}else if(t===`quick-fight`){let t=e.dataset.encId,n=Z().activeList.find(e=>e.id===t);n&&X(n.regionId)&&(J(`click`),R=n,z=null,Pe())}else if(t===`launch-battle`||t===`retry-battle`)J(`click`),z=null,Pe();else if(t===`next-boss`&&R?.kind===`ocean_boss`){let e=R.bossTier??1;if(e>=3||!G?.tierAdvanced)return;R=w(R.regionId,e+1),P=`briefing`,z=null,Q()}else t===`back-to-hub`&&(J(`tab`),L=!1,R=null,P=`hub`,z=null,Q())})})},Ie=e=>{e.target===M&&P!==`battle`&&$.close()};M.addEventListener(`click`,Ie);let Le=e=>{e.key===`Escape`&&!document.querySelector(`dialog[open], .cdm-backdrop`)&&!M.inert&&N&&P!==`battle`&&$.close()};window.addEventListener(`keydown`,Le);let $={open(e){e===`deck`&&k.onOpenCardBookTeam?k.onOpenCardBookTeam():(N=!0,L=!1,P=`hub`,F=e===`trials`?`trial`:e===`bosses`?`bosses`:`champions`,I=null,R=null,z=null,M.hidden=!1,J(`open`),Q())},openDirectEncounter(e){N=!0,L=!0,R=e,z=null,P=`briefing`,M.hidden=!1,J(`open`),Q()},close(){N&&(N=!1,q(),K(),Y(),M.hidden=!0,M.innerHTML=``,J(`close`),k.onClose?.())},setPaused(e){M.inert=e,B?.setPaused(e);let t=document.querySelector(`.cdm-backdrop`);t&&(t.inert=e)},isOpen(){return N},refresh(){N&&P!==`battle`&&Q()},destroy(){q(),K(),Y(),W!==null&&(window.clearTimeout(W),W=null),M.removeEventListener(`click`,Ie),window.removeEventListener(`keydown`,Le),M.remove()}};return $}export{_e as buildAutoCounterDeckIds,ve as createBattleModal};