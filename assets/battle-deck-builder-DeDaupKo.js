import{Ba as e,La as t,Ma as n,Na as r,Pa as i,Pn as a,Va as o,Wa as s,_a as c,io as l,mn as u,no as d,ro as f,va as p}from"./island-CzKfj4pi.js";import{o as m}from"./catalog-DEKdLfa_.js";import{n as h}from"./battle-vfx-C-9uqnOa.js";import{y as g}from"./index-C07Ly7lO.js";import{n as _}from"./fish-card-inspect-DzIsAEtR.js";var v=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,y=new URL(new URL(`icon_shield-2EB0CNij.webp`,import.meta.url).href,``+import.meta.url).href,b=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href,x=new URL(new URL(`icon_coin-DzV_dtyL.webp`,import.meta.url).href,``+import.meta.url).href,S=new URL(new URL(`gem_all-CAZ-rrxY.webp`,import.meta.url).href,``+import.meta.url).href,ee={anchor:v,shield:y,compass:b,striker:h(`role_striker.png`),apex:h(`role_apex.png`)},C={common:1,uncommon:2,rare:3,exotic:4,legendary:5,mythic:6,ancient:7,abyssal:8},w=[`LEAD`,`ALLY 1`,`ALLY 2`],T=`<svg class="bdb-hs-lead-svg" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M6 1.5L11 7.2H8.1V10.5H3.9V7.2H1L6 1.5Z" fill="currentColor"/></svg>`,E=`<svg class="bdb-hs-info-svg" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M7.1 4.2h1.8V6H7.1V4.2zm0 3h1.8v4.8H7.1V7.2z" fill="currentColor"/><path d="M2 2h12v12H2V2zm1.6 1.6v8.8h8.8V3.6H3.6z" fill="currentColor"/></svg>`;function D(e){return r[e].shieldUrl||h(r[e].iconKey)}function O(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function k(e){let t=(e??`common`).toLowerCase();return t===`uncommon`?`uncommon`:t===`rare`?`rare`:t===`exotic`?`exotic`:t===`legendary`?`legendary`:t===`mythic`?`mythic`:t===`ancient`?`ancient`:t===`abyssal`?`abyssal`:`common`}function A(e){return C[k(e)]??1}function j(e){let t=e.getProfiles(),n=e.getActiveProfileId();return t.find(e=>e.id===n)||(t.length>0?t[0]:{id:`deck_1`,name:`Battle Team`,crest:`anchor`,cardIds:[]})}function M(t,n){let r=o(t.speciesId),i=m[t.speciesId],a=t.bestCardFactor??t.factor??1,s=n.level??t.level??1,l=n.power??e(n),u=Math.max(0,Math.round((i?.value??20)*a)),d=t.activeMutationId??null,f=!!(t.hasChaseArt&&t.activeArtMode===`chase`);return c({speciesId:r.id,speciesName:r.name,rarity:r.rarity,fishType:r.fishType,sizeFactor:a,isTrophy:a>=1.25||f,coinValue:u,level:s,hp:n.maxHp,atk:n.atk,spd:n.spd,cardPower:l,mutationId:d,isChaseArt:f})}function te(e,t){if(typeof document>`u`)return`<div class="ufc-shell is-compact" style="--ufc-width:${t}px"></div>`;let n=p(e,{widthPx:t,compact:!0,interactive:!1}),r=n.root.querySelector(`.ufc-lv-txt`);r&&r.classList.add(`bdb-master-lv`),n.root.style.removeProperty(`--ufc-width`);let i=n.root.outerHTML;return n.destroy(),i}function N(c){let p=null,m=null,h=!1,y=`all`,b=!1,C=`pwr`,N=null,P=null,F=null,I=``,L=!0,R=0,z=(e,t)=>{if(!Number.isFinite(t)||t<=0)return;let n=t/d.width;e.style.setProperty(`--ufc-scale`,n.toFixed(5))},B=e=>{m&&=(m.disconnect(),null);let t=Array.from(e.querySelectorAll(`.bdb-ufc-fit > .ufc-shell`));if(t.length===0)return;let n=()=>{for(let e of t){let t=e.getBoundingClientRect().width||e.clientWidth;t>0&&z(e,t)}};if(n(),typeof requestAnimationFrame==`function`&&requestAnimationFrame(n),typeof ResizeObserver<`u`){m=new ResizeObserver(e=>{for(let t of e){let e=t.contentRect.width;e>0&&z(t.target,e)}});for(let e of t)m.observe(e)}},V=e=>{if(R<=0)return;let t=e.querySelector(`.bdb-hs-book-scroll`);t&&(t.scrollTop=R)},ne=()=>{if(typeof document>`u`)return;let e=(p??document).querySelector(`.bdb-hs-book-scroll`);e&&(R=e.scrollTop)},H=()=>{if(typeof document>`u`||h)return;h=!0;let e=()=>{h=!1;let e=(p&&p.isConnected?p:document).querySelector(`[data-bdb-root="true"]`);e&&(B(e),V(e))};typeof requestAnimationFrame==`function`?requestAnimationFrame(e):setTimeout(e,0)},U=()=>{ne(),p&&(p.innerHTML=Z(),B(p),V(p)),c.onRequestRender?.(),H()},W=(e,t=!0)=>{I=e,L=t},G=()=>c.getCoins?Math.max(0,Math.floor(c.getCoins())):c.getProgress?Math.max(0,Math.floor(c.getProgress().coins??0)):0,K=()=>c.getVaultCoins?Math.max(0,Math.floor(c.getVaultCoins())):c.getProgress?a(c.getProgress()):0,q=e=>{c.onOpenInspect?c.onOpenInspect(e):c.getProgress&&_(e,c.getProgress(),{onMutated:()=>{c.onSaveProgress?.(),U()},onGoFish:()=>{c.onGoFish?.()}})},J=(n,r,i)=>{let a=[];for(let c of n)try{let n=o(c.speciesId),l=t(c),u=M(c,l),d=s(c,i),f=r.indexOf(c.uid);a.push({entry:c,sp:n,card:l,cardData:u,quote:d,slotIdx:f,pwr:l.power??e(l),level:l.level??c.level??1,tier:k(n.rarity)})}catch{}return a},Y=e=>{let t=[...e];return t.sort((e,t)=>C===`lv`?t.level-e.level||t.pwr-e.pwr||e.sp.name.localeCompare(t.sp.name):C===`rarity`?A(t.sp.rarity)-A(e.sp.rarity)||t.pwr-e.pwr||e.sp.name.localeCompare(t.sp.name):t.pwr-e.pwr||t.level-e.level||e.sp.name.localeCompare(t.sp.name)),t},X=(e,t,n)=>{let i=w[t],a=t===0;if(!e)return`
        <button
          type="button"
          class="bdb-hs-tile is-empty ${a?`is-lead`:``} ${n?`is-swap-target`:``}"
          data-slot="${t}"
          data-bdb-act="slot-click"
          aria-label="${i} empty slot"
        >
          <span class="bdb-hs-empty-badge ${a?`is-lead`:``}">${i}</span>
          <span class="bdb-hs-empty-copy">${n?`CLICK TO PLACE HERE`:`CLICK A FISH TO ADD`}</span>
        </button>`;let{entry:o,sp:s,card:c,cardData:u,pwr:d,level:f,tier:p}=e,m=r[s.fishType],h=l[u.rank],g=u.artworkUrl??``,_=F===o.uid,v=n?`<span class="bdb-hs-swap-tag">SWAP</span>`:`
        <div class="bdb-hs-tile-controls">
          ${a?``:`<button
                  type="button"
                  class="bdb-hs-lead-btn"
                  data-bdb-act="promote-lead"
                  data-uid="${O(o.uid)}"
                  title="Promote to Lead"
                  aria-label="Promote ${O(s.name)} to Lead"
                >${T}<span>LEAD</span></button>`}
          <button
            type="button"
            class="bdb-hs-remove-btn"
            data-bdb-act="remove-from-team"
            data-uid="${O(o.uid)}"
            title="Remove from Battle Team"
            aria-label="Remove ${O(s.name)} from Battle Team"
          ></button>
        </div>`;return`
      <div
        class="bdb-hs-tile is-filled ${a?`is-lead`:``} ${n?`is-swap-target`:``} ${_?`is-flash`:``}"
        data-rarity-tier="${p}"
        data-slot="${t}"
        data-uid="${O(o.uid)}"
        data-species-id="${O(s.id)}"
      >
        ${g?`<div class="bdb-hs-tile-art" aria-hidden="true">
                <img class="bdb-hs-tile-art-img" src="${O(g)}" alt="" loading="lazy" />
              </div>`:``}
        <div class="bdb-hs-tile-fade" aria-hidden="true"></div>
        <div
          class="bdb-hs-tile-main"
          role="button"
          tabindex="0"
          data-bdb-act="slot-click"
          data-slot="${t}"
          data-species-id="${O(s.id)}"
          aria-label="${n?`Replace ${i} ${s.name}`:`Inspect ${s.name} Level ${f}`}"
        >
          <div class="bdb-hs-tile-top">
            <div class="bdb-hs-lv-box" data-rarity-tier="${p}">
              <span class="bdb-hs-lv-kicker">LV</span>
              <strong class="bdb-hs-lv-num">${f}</strong>
            </div>
            <img
              class="bdb-hs-tile-type"
              src="${D(s.fishType)}"
              alt="${m.label}"
              title="${m.label}"
            />
            <div class="bdb-hs-tile-ident">
              <span class="bdb-hs-slot-kicker ${a?`is-lead`:``}">${i}</span>
              <strong class="bdb-hs-tile-name">${O(s.name)}</strong>
            </div>
          </div>
          <div class="bdb-hs-tile-bottom">
            <span class="bdb-hs-tile-pwr-wrap">
              <img
                class="bdb-hs-tile-rank"
                src="${h}"
                alt="Rank ${u.rank}"
                title="Rank ${u.rank}"
              />
              <span class="bdb-hs-tile-pwr">PWR ${d}</span>
            </span>
            <span class="bdb-hs-tile-stats">
              <span>HP ${c.maxHp}</span>
              <span>ATK ${c.atk}</span>
              <span>SPD ${c.spd}</span>
            </span>
          </div>
        </div>
        ${v}
      </div>`},re=(e,t,a,o)=>{let s=t.filter(e=>e!==null),l=s.reduce((e,t)=>e+t.pwr,0),u=s.reduce((e,t)=>e+t.card.maxHp,0),d=s.reduce((e,t)=>e+t.card.atk,0),p=s.length>0?Math.round(s.reduce((e,t)=>e+t.card.spd,0)/s.length):0,m=new Set(s.map(e=>e.sp.fishType)),h=new Set;for(let e of m){let t=i[e];if(t)for(let e of t)h.add(e)}let g=n.filter(e=>h.has(e)),_=ee[e.crest]??v,y=a!==null,b=c.showBackToArena?.()?`<button type="button" class="bdb-hs-back-btn" data-bdb-act="back-to-arena">BACK TO ARENA</button>`:c.showReturnToBriefing?.()?`<button type="button" class="bdb-hs-back-btn" data-bdb-act="return-briefing">BACK TO ARENA</button>`:``;return`
      <aside class="bdb-hs-deck-pane ${y?`is-swap-active`:``}" aria-label="Battle Team Deck">
        <div class="bdb-hs-deck-head">
          <div class="bdb-hs-deck-title-row">
            <div class="bdb-hs-deck-title-wrap">
              <img class="bdb-hs-deck-crest" src="${_}" alt="" />
              <h3 class="bdb-hs-deck-title">BATTLE TEAM</h3>
            </div>
            <span class="bdb-hs-deck-count ${s.length===3?`is-full`:``}">${s.length} / 3</span>
          </div>

          <div class="bdb-hs-deck-power-row">
            <div class="bdb-pwr-plaque" data-team-pwr="${l}">
              <span class="bdb-cost-kicker">TEAM PWR</span>
              <strong class="bdb-cost-value">${l.toLocaleString(`en-US`)}</strong>
            </div>
            <div class="bdb-hs-stat-sums" aria-label="Team Stat Totals">
              <div class="bdb-hs-stat-sum">
                <img src="${f.hp}" alt="" />
                <span>HP</span>
                <strong>${u.toLocaleString(`en-US`)}</strong>
              </div>
              <div class="bdb-hs-stat-sum">
                <img src="${f.atk}" alt="" />
                <span>ATK</span>
                <strong>${d.toLocaleString(`en-US`)}</strong>
              </div>
              <div class="bdb-hs-stat-sum">
                <img src="${f.spd}" alt="" />
                <span>AVG SPD</span>
                <strong>${p}</strong>
              </div>
            </div>
          </div>
        </div>

        ${y?`<div class="bdb-hs-swap-prompt" role="status">
                <span>PICK SLOT FOR ${O(a.sp.name.toUpperCase())}</span>
                <button type="button" class="bdb-hs-swap-cancel" data-bdb-act="cancel-swap">CANCEL</button>
              </div>`:``}

        <div class="bdb-hs-deck-list" aria-label="Battle Team Slots">
          ${X(t[0],0,y)}
          ${X(t[1],1,y)}
          ${X(t[2],2,y)}
        </div>

        <div class="bdb-hs-coverage-panel">
          <div class="bdb-hs-coverage-label">TEAM TYPES</div>
          <div class="bdb-type-coverage-bar" aria-label="Covered Fish Types">
            ${n.map(e=>{let t=r[e];return`
                <div class="bdb-type-chip ${m.has(e)?`is-covered`:``}" data-fish-type="${e}" title="${t.label}">
                  <img src="${D(e)}" alt="${t.label}" />
                  <span>${t.shortLabel}</span>
                </div>`}).join(``)}
          </div>
          <div class="bdb-hs-counters" aria-label="Strong Against">
            <span class="bdb-hs-counters-kicker">STRONG AGAINST:</span>
            ${g.length>0?`<div class="bdb-hs-counter-chips">
                    ${g.map(e=>{let t=r[e];return`
                          <span class="bdb-hs-counter-chip" title="Deals +50% damage to ${t.label}">
                            <img src="${D(e)}" alt="${t.label}" />
                            <span>${t.shortLabel}</span>
                          </span>`}).join(``)}
                  </div>`:`<span class="bdb-hs-counters-empty">ADD FISH FOR +50% COUNTERS</span>`}
          </div>
        </div>

        <div class="bdb-hs-deck-footer">
          <div class="bdb-hs-footer-row">
            <button
              type="button"
              class="bdb-hs-auto-btn"
              data-bdb-act="auto-best"
              ${o===0?`disabled`:``}
            >AUTO BEST</button>
            <button
              type="button"
              class="bdb-hs-clear-btn"
              data-bdb-act="clear-team"
              ${s.length===0?`disabled`:``}
            >CLEAR</button>
          </div>
          ${b}
        </div>
      </aside>`},ie=(e,t,i)=>{let a=new Map;for(let e of n)a.set(e,0);let o=0;for(let t of e)a.set(t.sp.fishType,(a.get(t.sp.fishType)??0)+1),t.quote.canUpgrade&&(o+=1);o===0&&b&&(b=!1);let s=Y(e.filter(e=>!(y!==`all`&&e.sp.fishType!==y||b&&!e.quote.canUpgrade))),l=C===`pwr`?`PWR`:C===`lv`?`LV`:`RARITY`,u=`
      <div class="bdb-hs-type-tabs" role="tablist" aria-label="Filter by Fish Type">
        <button
          type="button"
          class="bdb-hs-type-tab ${y===`all`?`is-active`:``}"
          data-bdb-act="filter-type"
          data-filter-type="all"
          aria-pressed="${y===`all`?`true`:`false`}"
        >
          <img src="${S}" alt="" />
          <span class="bdb-hs-tab-lbl">ALL</span>
          <span class="bdb-hs-tab-cnt">${e.length}</span>
        </button>
        ${n.map(e=>{let t=r[e],n=a.get(e)??0,i=y===e;return`
            <button
              type="button"
              class="bdb-hs-type-tab ${i?`is-active`:``} ${n===0?`is-zero`:``}"
              data-bdb-act="filter-type"
              data-filter-type="${e}"
              aria-pressed="${i?`true`:`false`}"
              title="${t.label} (${n})"
            >
              <img src="${D(e)}" alt="${t.label}" />
              <span class="bdb-hs-tab-lbl">${t.shortLabel}</span>
              <span class="bdb-hs-tab-cnt">${n}</span>
            </button>`}).join(``)}
      </div>`,d=`
      <div class="bdb-hs-subbar">
        <div class="bdb-hs-book-meta">
          <strong>COLLECTION</strong>
          <span>${s.length} / ${e.length} CARDS</span>
        </div>
        <div class="bdb-hs-subbar-controls">
          ${o>0?`<button
                  type="button"
                  class="bdb-hs-upg-filter-btn ${b?`is-active`:``}"
                  data-bdb-act="toggle-upgrade-filter"
                  aria-pressed="${b?`true`:`false`}"
                >UPGRADE READY (${o})</button>`:``}
          <button
            type="button"
            class="bdb-hs-sort-btn"
            data-bdb-act="cycle-sort"
            title="Switch card sort order"
          >SORT: ${l}</button>
        </div>
      </div>`,f=I&&!t?`<div class="bdb-notice-bar ${L?`is-good`:`is-warn`}" role="status">${O(I)}</div>`:``,p=``;return p=e.length===0?`
        <section class="bdb-album-empty">
          <strong>NO MASTER CARDS YET</strong>
          <p>Catch your first fish at the pier or open a Booster Pack to build your 3v3 team.</p>
          ${c.onGoFish?`<button type="button" class="bdb-hs-back-btn" data-bdb-act="go-fish">GO FISH</button>`:``}
        </section>`:s.length===0?`
        <section class="bdb-album-empty">
          <strong>NO MATCHING CARDS</strong>
          <p>Try another fish type tab or clear your filter to see all owned Master Cards.</p>
          <button type="button" class="bdb-hs-auto-btn" data-bdb-act="reset-filters">SHOW ALL CARDS</button>
        </section>`:`<div class="bdb-hs-book-grid">${s.map(e=>{let{entry:t,sp:n,cardData:r,quote:a,slotIdx:o,tier:s}=e,c=o>=0,l=N===t.uid,u=c?w[o]:``,d=a.isMaxLevel?100:Math.min(100,Math.round(a.currentCopies/Math.max(1,a.requiredCopies)*100)),f=a.isMaxLevel?`MAX LEVEL`:`${a.currentCopies}/${a.requiredCopies} COPIES`,p=te(r,168),m=l?`<span class="bdb-hs-card-ribbon is-swap">PICK SLOT TO REPLACE</span>`:c?`<span class="bdb-hs-card-ribbon is-in-team">IN TEAM: ${u}</span>`:``,h=``;a.canUpgrade?h=`
              <button
                type="button"
                class="bdb-card-action-btn hs-btn-emerald"
                data-bdb-act="upgrade-card"
                data-species-id="${O(n.id)}"
              >
                <span class="bdb-act-main">UPGRADE LV ${a.nextLevel}</span>
                <span class="bdb-act-sub"><img class="bdb-coin-mini" src="${x}" alt="" />${a.requiredCoins.toLocaleString(`en-US`)}</span>
              </button>`:a.canAffordCopies&&!a.canAffordCoins&&(h=`
              <button
                type="button"
                class="bdb-card-action-btn hs-btn-gold"
                data-bdb-act="toggle-coin-helper"
                data-species-id="${O(n.id)}"
              >
                <span class="bdb-act-main">NEED ${a.missingCoins.toLocaleString(`en-US`)} COINS</span>
                <span class="bdb-act-sub">VAULT OR GO FISH</span>
              </button>`);let g=P===n.id&&a.canAffordCopies&&!a.canAffordCoins?`
                <div class="bdb-inline-helper" data-coin-helper="${O(n.id)}">
                  ${i>0?`<button type="button" class="bdb-helper-btn hs-btn-emerald" data-bdb-act="collect-vault">COLLECT VAULT (+${i.toLocaleString(`en-US`)})</button>`:``}
                  <button type="button" class="bdb-helper-btn hs-btn-gold" data-bdb-act="go-fish">GO FISH</button>
                </div>`:``,_=l?`Cancel swap for ${n.name}`:c?`Remove ${n.name} from ${u}`:`Add ${n.name} to Battle Team`;return`
            <article
              class="bdb-master-card bdb-hs-book-card is-ufc-master-card ${c?`is-in-team`:``} ${l?`is-swap-source`:``} ${a.canUpgrade?`is-upgrade-ready`:``}"
              data-rarity-tier="${s}"
              data-species-id="${O(n.id)}"
              data-uid="${O(t.uid)}"
            >
              <button
                type="button"
                class="bdb-hs-card-hit"
                data-bdb-act="card-click"
                data-uid="${O(t.uid)}"
                data-species-id="${O(n.id)}"
                aria-label="${O(_)}"
              >
                ${m}
                <div class="bdb-ufc-fit">${p}</div>
                <span class="bdb-hs-card-hint">${l?`SWAPPING`:c?`CLICK TO REMOVE`:`CLICK TO ADD`}</span>
              </button>

              <div class="bdb-hs-card-foot">
                <div class="bdb-copy-progress">
                  <div class="bdb-copy-bar-frame">
                    <span class="bdb-copy-bar-fill ${a.canUpgrade?`is-ready`:``}" style="width:${d}%"></span>
                  </div>
                  <div class="bdb-hs-copy-row">
                    <span class="bdb-copy-count">${f}</span>
                    <button
                      type="button"
                      class="bdb-hs-info-btn"
                      data-bdb-act="inspect-card"
                      data-species-id="${O(n.id)}"
                      aria-label="Inspect ${O(n.name)}"
                    >${E}<span>INFO</span></button>
                  </div>
                </div>
                ${h}
                ${g}
              </div>
            </article>`}).join(``)}</div>`,`
      <section class="bdb-hs-book-pane" aria-label="Master Card Collection Book">
        <div class="bdb-hs-toolbar">
          ${u}
          ${d}
        </div>
        ${f}
        <div class="bdb-hs-book-scroll">
          ${p}
        </div>
      </section>`},Z=()=>{let e=j(c),t=c.getBinderEntries(),n=G(),r=K(),i=e.cardIds.slice(0,3),a=J(t,i,n),o=new Map;for(let e of a)o.set(e.entry.uid,e);N&&(!o.has(N)||i.includes(N)||i.length<3)&&(N=null);let s=[null,null,null];for(let e=0;e<i.length;e++)s[e]=o.get(i[e])??null;let l=N?o.get(N)??null:null;return H(),`
      <div class="bdb-root ${l?`is-swap-mode`:``}" data-bdb-root="true">
        <div class="bdb-hs-workspace">
          ${ie(a,l,r)}
          ${re(e,s,l,a.length)}
        </div>
      </div>`},ae=e=>{p=e,e.innerHTML=Z(),B(e),V(e)},Q=e=>{let t=c.getBinderEntries().find(t=>t.uid===e);if(!t)return`Fish`;try{return o(t.speciesId).name}catch{return t.speciesId}},oe=(e,t)=>{let n=j(c),r=[...n.cardIds.slice(0,3)];for(;r.length<3;)r.push(``);let i=r.indexOf(e);if(i>=0){let n=r[t];r[t]=e,r[i]=n}else r[t]=e;let a=r.filter(e=>e.length>0);c.onSetProfileCards(n.id,a),N=null,F=e,W(`${Q(e)} placed in ${w[t]}!`,!0),U()},se=e=>{let t=j(c),n=t.cardIds.slice(0,3).filter(e=>e.length>0);if(!n.includes(e))return;let r=[e,...n.filter(t=>t!==e)];c.onSetProfileCards(t.id,r),N=null,F=e,W(`${Q(e)} is now LEAD!`,!0),U()},$=e=>{let t=j(c),n=t.cardIds.filter(t=>t!==e);c.onSetProfileCards(t.id,n),N=null,F=null,W(`Removed ${Q(e)} from team.`,!0),U()},ce=()=>{let n=c.getBinderEntries();if(n.length===0)return;let r=n.map(n=>{try{let r=o(n.speciesId),i=t(n);return{uid:n.uid,fishType:r.fishType,pwr:i.power??e(i)}}catch{return null}}).filter(e=>e!==null).sort((e,t)=>t.pwr-e.pwr),i=[],a=new Set;for(let e of r){if(i.length>=3)break;a.has(e.fishType)||(i.push(e),a.add(e.fishType))}for(let e of r){if(i.length>=3)break;i.some(t=>t.uid===e.uid)||i.push(e)}let s=j(c);c.onSetProfileCards(s.id,i.map(e=>e.uid)),N=null,F=i[0]?.uid??null,W(`Best 3-fish Battle Team equipped!`,!0),U()};return{renderHtml:Z,renderInto:ae,handleClick:e=>{let t=e.target?.closest(`[data-bdb-act]`);if(!t)return!1;let n=t.dataset.bdbAct;if(!n)return!1;if(c.onPlayClick?.(),n===`back-to-arena`)return c.onBackToArena?.(),!0;if(n===`return-briefing`)return c.onReturnToBriefing?.(),!0;if(n===`auto-best`)return ce(),!0;if(n===`clear-team`){let e=j(c);return e.cardIds.length===0||(c.onSetProfileCards(e.id,[]),N=null,F=null,W(`Battle Team cleared. Click any fish to build.`,!0),U()),!0}if(n===`filter-type`){let e=t.dataset.filterType;return e&&(y=e,R=0,U()),!0}if(n===`toggle-upgrade-filter`)return b=!b,R=0,U(),!0;if(n===`cycle-sort`)return C=C===`pwr`?`lv`:C===`lv`?`rarity`:`pwr`,R=0,U(),!0;if(n===`reset-filters`)return y=`all`,b=!1,R=0,U(),!0;if(n===`cancel-swap`)return N=null,W(`Swap canceled.`,!0),U(),!0;if(n===`card-click`){let e=t.dataset.uid;if(!e)return!0;let n=j(c),r=n.cardIds.slice(0,3).filter(e=>e.length>0);if(N===e)return N=null,W(`Swap canceled.`,!0),U(),!0;if(r.includes(e))return $(e),!0;if(r.length<3){let t=[...r,e],i=t.length-1;return c.onSetProfileCards(n.id,t),N=null,F=e,W(`Added ${Q(e)} to ${w[i]}!`,!0),U(),!0}return N=e,P=null,W(`Pick a team slot to replace with ${Q(e)}.`,!0),U(),!0}if(n===`slot-click`){let e=Number(t.dataset.slot);if(N&&(e===0||e===1||e===2))return oe(N,e),!0;let n=t.dataset.speciesId;return n&&q(n),!0}if(n===`promote-lead`){let e=t.dataset.uid;return e&&se(e),!0}if(n===`remove-from-team`){let e=t.dataset.uid;return e&&$(e),!0}if(n===`inspect-card`){let e=t.dataset.speciesId;return e&&q(e),!0}if(n===`upgrade-card`){let e=t.dataset.speciesId;if(!e)return!0;if(c.onUpgradeCard)c.onUpgradeCard(e)&&(P=null,W(`Card leveled up!`,!0),U());else if(c.getProgress){let t=g(c.getProgress(),e);t.ok&&(P=null,W(`LEVEL UP! LV ${t.newLevel} (PWR ${t.powerBefore} -> ${t.powerAfter})`,!0),c.onSaveProgress?.(),U())}return!0}if(n===`toggle-coin-helper`){let e=t.dataset.speciesId??null;return P=P===e?null:e,U(),!0}if(n===`collect-vault`){let e=0;return c.onCollectVault?e=c.onCollectVault():c.getProgress&&(e=u(c.getProgress()),c.onSaveProgress?.()),e>0?W(`Collected +${e.toLocaleString(`en-US`)} Coins from Harbor Vault!`,!0):W(`Harbor Vault is empty. Go fish to earn Coins!`,!1),U(),!0}return n===`go-fish`&&(c.onGoFish?.(),!0)},handleInput:e=>!1,handleKeydown:e=>e.key===`Escape`&&N?(N=null,W(`Swap canceled.`,!0),U(),!0):!1,openImportDrawer:()=>{},closeOverlays:()=>{P=null,N=null},resetUiState:()=>{m&&=(m.disconnect(),null),y=`all`,b=!1,C=`pwr`,N=null,P=null,F=null,I=``,R=0}}}export{N as t};