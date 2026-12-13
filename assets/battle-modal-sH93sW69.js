import{_a as e,ba as t,c as n,ls as r,rs as i,us as a,va as o,xa as s}from"./island-CYeSHEpV.js";import{i as c,n as l,r as u,t as d}from"./battle-ui-COCFPQft.js";import{$ as f,G as p,H as m,K as h,Q as g,U as _,V as v,W as ee,X as y,Y as te,Z as b,at as x,et as ne,it as S,nt as re,ot as ie,q as ae,rt as C,st as oe,tt as se}from"./index-DkFlI0LH.js";var w=5,T=16,E=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,D=new URL(new URL(`icon_shield-2EB0CNij.webp`,import.meta.url).href,``+import.meta.url).href,O=new URL(new URL(`icon_compass-COUpZ_QR.webp`,import.meta.url).href,``+import.meta.url).href,k=new URL(new URL(`icon_crate-DDzPnC9Q.webp`,import.meta.url).href,``+import.meta.url).href,A=new URL(new URL(`icon_check_gold-DTos8aZh.webp`,import.meta.url).href,``+import.meta.url).href,j={Striker:u(`role_striker.png`),Disruptor:u(`role_disruptor.png`),Tank:u(`role_tank.png`),Prey:u(`role_prey.png`),Apex:u(`role_apex.png`)},M=u(`ico_atk.png`),ce=u(`ico_def.png`),le=u(`ico_spd.png`),N=u(`ico_hp.png`),P=u(`ico_edge.png`),F=u(`crystal_lit.png`),I=[`anchor`,`shield`,`compass`,`striker`,`apex`],ue={anchor:E,shield:D,compass:O,striker:j.Striker,apex:j.Apex},de={atk:M,def:ce,heal:N,spd:le,crit:P,energy:F},L=`<svg class="bdb-edit-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17.25V20h2.75L17.81 8.94l-2.75-2.75L4 17.25z" fill="#fff3c8" stroke="#3b1e08" stroke-width="1.4" stroke-linejoin="round"/><path d="M19.71 6.04a1 1 0 0 0 0-1.41l-1.34-1.34a1 1 0 0 0-1.41 0l-1.13 1.13 2.75 2.75 1.13-1.13z" fill="#ffd978" stroke="#3b1e08" stroke-width="1.2"/></svg>`;function R(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function z(e){return e.replace(/[\u00b7\u2014\u2013\u2713\u2714\u2605]/g,` `).replace(/\s+/g,` `).trim().slice(0,T)}function B(e){let t=(e??`common`).toLowerCase();return t===`uncommon`?`uncommon`:t===`rare`?`rare`:t===`exotic`?`exotic`:t===`legendary`?`legendary`:t===`mythic`?`mythic`:t===`ancient`?`ancient`:t===`abyssal`?`abyssal`:`common`}function V(e,t){return t||(e===`basket`?`CATCH BAG`:e===`boat_cargo`?`BOAT CARGO`:e===`harbor_cargo`?`HARBOR CARGO`:e.replace(/_/g,` `).toUpperCase())}function H(t){return t.getBinderCards?[...t.getBinderCards()]:t.getBinderEntries().map(t=>e(t))}function U(e){let t=e.getProfiles(),n=e.getActiveProfileId();return t.find(e=>e.id===n)||(t.length>0?t[0]:{id:`deck_1`,name:`REEF`,crest:`anchor`,cardIds:[]})}function W(e,t,n){let r=new Map;for(let e of t)r.set(e.uid,e);let i=[null,null,null],a=e.cardIds.slice(0,3),o=0;for(let e=0;e<a.length;e+=1){let t=r.get(a[e]);t&&(i[e]=t,o+=1)}if(o===0&&n.getActiveTeamCards){let e=n.getActiveTeamCards();for(let t=0;t<Math.min(3,e.length);t+=1)i[t]=e[t]??null}return i}function fe(e,t){let n=e??t,r=o(n.speciesId);return{card:n,species:r,hp:e?e.maxHp:0,maxHp:n.maxHp,shield:0,poisonTurns:0,shocked:!1,inspiredTurns:0,chumTurns:0,inkTurns:0,devourAtkPct:0,guardsRemaining:+!!r.bench.decoyGuard,bossCharged:!1,bossEnraged:!1}}function G(e){let t=e[0];if(!t)return null;let n={fighters:[fe(e[0],t),fe(e[1],t),fe(e[2],t)],activeIndex:0,energy:0,tempoGauge:0,swarmStacks:0};return c(n)}function pe(e,n){if(!e)return{icon:P,label:`OPEN BENCH`,filled:!1};let r=o(e.speciesId),i=de[t(r.bench)],a=n?.badges.find(e=>e.sourceName===r.name);if(a)return{icon:i,label:a.label,filled:!0};let s=r.bench;return s.firstStrikePct?{icon:i,label:`+${Math.round(s.firstStrikePct*100)}% 1ST HIT`,filled:!0}:s.pivotShieldPct?{icon:i,label:`${Math.round(s.pivotShieldPct*100)}% SHIELD`,filled:!0}:s.startEnergy?{icon:i,label:`+${s.startEnergy} ENERGY`,filled:!0}:s.critEnergy?{icon:i,label:`CRIT ENERGY`,filled:!0}:s.decoyGuard?{icon:i,label:`DECOY GUARD`,filled:!0}:s.noWeakHits?{icon:i,label:`NO WEAK HIT`,filled:!0}:s.tempoPerTurn?{icon:i,label:`+${s.tempoPerTurn} TEMPO`,filled:!0}:s.poisonAmpPct?{icon:i,label:`+${Math.round(s.poisonAmpPct*100)}% POISON`,filled:!0}:{icon:i,label:r.bench.name.toUpperCase(),filled:!0}}function me(e){let t=e.selectActionAttr??`briefing-select-profile`,n=e.autoFitActionAttr??`briefing-autofit`,r=e.profiles.slice(0,w),i=e.budgetCap!==null&&e.budgetCap!==void 0,a=i?e.isLegal?`is-legal`:`is-over`:`is-open`,o=i?e.isLegal?`LEGAL`:`OVER CAP`:`OPEN`,s=i?`COST ${e.teamCost} / ${e.budgetCap} ${o}`:`COST ${e.teamCost} OPEN`;return`
    <div class="bdb-prefight-strip">
      <div class="bdb-prefight-tabs" role="tablist" aria-label="Deck Profiles">
        ${r.map((n,r)=>{let i=n.id===e.activeProfileId,a=ue[n.crest]??E;return`
              <button
                type="button"
                role="tab"
                aria-selected="${i?`true`:`false`}"
                class="bdb-prefight-tab ${i?`is-active`:``}"
                data-bm-act="${R(t)}"
                data-bdb-act="select-profile"
                data-profile-id="${R(n.id)}"
              >
                <img src="${a}" alt="" />
                <span class="bdb-profile-label">${r+1} ${R(n.name)}</span>
              </button>`}).join(``)}
      </div>
      <div class="bdb-prefight-status-row">
        <span class="bdb-prefight-cost ${a}">${s}</span>
        ${i&&!e.isLegal?`<button
                type="button"
                class="bdb-prefight-autofit"
                data-bm-act="${R(n)}"
                data-bdb-act="autofit"
              >AUTO-FIT CAP</button>`:``}
      </div>
    </div>`}function he(e){let t=!1,n=``,r=``,i=null,a=`vault`,c=null,u=``,d=!1,f=null,p=()=>{f&&(f.innerHTML=x()),e.onRequestRender?.()},m=(e,t=!1)=>{u=e,d=t},h=()=>{let t=U(e);r!==t.id&&(r=t.id,n=t.name)},g=(e,r)=>{let i=e.slice(0,w),a=i.length<w,o=i.map((e,t)=>{let n=e.id===r.id,i=ue[e.crest]??E;return`
          <button
            type="button"
            class="bdb-profile-tab ${n?`is-active`:``}"
            data-bdb-act="select-profile"
            data-profile-id="${R(e.id)}"
            aria-pressed="${n?`true`:`false`}"
          >
            ${n?`<span class="bdb-profile-active-tag">ACTIVE</span>`:``}
            <img class="bdb-profile-crest" src="${i}" alt="" />
            <span class="bdb-profile-label">${t+1} ${R(e.name)}</span>
          </button>`}).join(``),s=t?`
        <div class="bdb-editor-panel">
          <div class="bdb-editor-head">
            <span class="bdb-editor-title">EDIT DECK PROFILE</span>
            <span class="bdb-editor-count">${i.length} / ${w} DECKS</span>
          </div>
          <div class="bdb-editor-name-row">
            <input
              type="text"
              class="bdb-name-input"
              maxlength="${T}"
              value="${R(n)}"
              placeholder="DECK NAME"
              aria-label="Deck Profile Name"
              data-bdb-input="profile-name"
            />
            <button type="button" class="bdb-autofit-btn" data-bdb-act="save-profile-name">SAVE</button>
          </div>
          <div class="bdb-crest-picker" role="group" aria-label="Deck Crest">
            ${I.map(e=>`
                <button
                  type="button"
                  class="bdb-crest-opt ${r.crest===e?`is-selected`:``}"
                  data-bdb-act="pick-crest"
                  data-crest="${e}"
                  aria-label="Crest ${e}"
                >
                  <img src="${ue[e]}" alt="${e}" />
                </button>`).join(``)}
          </div>
          <div class="bdb-editor-actions">
            <button
              type="button"
              class="bdb-cta-btn is-gold"
              data-bdb-act="clone-profile"
              ${a?``:`disabled`}
            >CLONE</button>
            <button
              type="button"
              class="bdb-cta-btn is-blue"
              data-bdb-act="clear-profile"
            >CLEAR</button>
            <button
              type="button"
              class="bdb-cta-btn"
              data-bdb-act="new-profile"
              ${a?``:`disabled`}
            >+ NEW</button>
          </div>
        </div>`:``;return`
      <div class="bdb-profile-row">
        <div class="bdb-profile-tabs" role="tablist" aria-label="Saved Deck Profiles">
          ${o}
        </div>
        <button
          type="button"
          class="bdb-edit-btn ${t?`is-open`:``}"
          data-bdb-act="toggle-editor"
          aria-label="Edit Deck Profile"
          aria-expanded="${t?`true`:`false`}"
        >${L}</button>
      </div>
      ${s}`},_=(e,t)=>{let n=t===0,r=n?`ACTIVE`:`BENCH ${t}`;if(!e)return`
        <div class="bdb-stage-slot-wrap">
          <button
            type="button"
            class="bdb-stage-card is-empty ${n?`is-lead`:``}"
            data-bdb-act="stage-empty-tap"
            data-slot="${t}"
          >
            <img class="bdb-socket-watermark" src="${E}" alt="" />
            <span class="bdb-socket-cta">+ ADD FISH</span>
          </button>
          <span class="bdb-slot-plaque ${n?`is-lead`:``}">${r}</span>
        </div>`;let i=o(e.speciesId),a=B(i.rarity);return`
      <div class="bdb-stage-slot-wrap">
        <button
          type="button"
          class="bdb-stage-card ${n?`is-lead`:``}"
          data-tier="${a}"
          data-bdb-act="stage-slot-tap"
          data-slot="${t}"
          data-uid="${R(e.uid)}"
        >
          <span class="bdb-role-badge"><img src="${j[i.role]}" alt="${i.role}" /></span>
          <span class="bdb-cost-gem">${i.cost}</span>
          <div class="bdb-stage-art-wrap">
            <img class="bdb-stage-art" src="${l(i.id)}" alt="${R(i.name)}" />
          </div>
          <span class="bdb-rank-shield">${R(e.rank)}</span>
          <div class="bdb-nameplate">${R(i.name)}</div>
          ${n?`<div class="bdb-lead-stats">ATK ${e.atk} / HP ${e.maxHp}</div>`:``}
        </button>
        <span class="bdb-slot-plaque ${n?`is-lead`:``}">${r}</span>
      </div>`},v=t=>{let n=t.filter(e=>e!==null),r=s(n),i=e.getBudgetCap?e.getBudgetCap():null,a=i!=null,c=!a||n.length===3&&r<=i,l=a&&r>i,u=a?l?`is-over`:`is-legal`:`is-open`,d=a?l?`OVER CAP`:c?`LEGAL`:`NEED 3`:`OPEN`,f=G(t),p=pe(t[1],f),m=pe(t[2],f),h=new Set(n.map(e=>o(e.speciesId).role));return`
      <section class="bdb-stage-tray" aria-label="Active Squad Stage">
        <div class="bdb-stage-arena">
          <div class="bdb-aura-link is-left ${t[0]&&t[1]?`is-lit`:``}" aria-hidden="true"></div>
          <div class="bdb-aura-link is-right ${t[0]&&t[2]?`is-lit`:``}" aria-hidden="true"></div>
          ${_(t[1],1)}
          ${_(t[0],0)}
          ${_(t[2],2)}
        </div>

        <div class="bdb-synergy-bar">
          <div class="bdb-cost-plaque ${u}">
            <span class="bdb-cost-kicker">TEAM COST</span>
            <span class="bdb-cost-value">${a?`${r} / ${i}`:`${r}`}</span>
            <span class="bdb-cost-status">${d}</span>
          </div>

          <div class="bdb-aura-plaques">
            <div class="bdb-aura-plaque ${p.filled?``:`is-empty`}">
              <img src="${p.icon}" alt="" />
              <span class="bdb-aura-text">${R(p.label)}</span>
            </div>
            <div class="bdb-aura-plaque ${m.filled?``:`is-empty`}">
              <img src="${m.icon}" alt="" />
              <span class="bdb-aura-text">${R(m.label)}</span>
            </div>
          </div>

          <button type="button" class="bdb-autofit-btn" data-bdb-act="autofit">AUTO-FIT</button>
        </div>

        <div class="bdb-triangle-bar" aria-label="Role Triangle Coverage">
          ${[`Striker`,`Disruptor`,`Tank`].map(e=>`
                <div class="bdb-triangle-chip ${h.has(e)?`is-covered`:``}">
                  <img src="${j[e]}" alt="${e}" />
                  <span>${e.toUpperCase()}</span>
                </div>`).join(``)}
        </div>

        ${e.showReturnToBriefing?.()?`<button type="button" class="bdb-cta-btn is-gold" data-bdb-act="return-briefing">BACK TO BRIEFING</button>`:``}
      </section>`},ee=(e,t)=>{let n=e.length<3,r=t.filter(e=>e.status===`new`||e.status===`upgrade`).length;return`
      <div class="bdb-why-banner" role="note">
        <span class="bdb-why-text">Saved fish stay safe when you Sell All. Tap 3 to fight!</span>
      </div>
      ${n?`
            <div class="bdb-quickstart-banner">
              <div class="bdb-quickstart-steps">
                <span class="bdb-quickstart-step">1. Grab fish from Catch Bag</span>
                <span class="bdb-quickstart-step">2. Tap fish to add to Squad</span>
              </div>
              ${a===`vault`?`<button type="button" class="bdb-cta-btn is-gold" data-bdb-act="switch-vault-tab" data-vault-tab="bag">
                      ${r>0?`OPEN CATCH BAG (${r} READY)`:`OPEN CATCH BAG`}
                    </button>`:``}
            </div>`:``}`},y=(e,t,n,r)=>{let i=r.filter(e=>e.status===`new`||e.status===`upgrade`).length,s=a===`vault`,c=`
      <div class="bdb-collection-tabs" role="tablist" aria-label="Vault and Catch Bag">
        <button
          type="button"
          role="tab"
          aria-selected="${s?`true`:`false`}"
          class="bdb-collection-tab ${s?`is-active`:``}"
          data-bdb-act="switch-vault-tab"
          data-vault-tab="vault"
        >
          <span class="bdb-collection-tab-label">MY VAULT (${e.length}/${t})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="${s?`false`:`true`}"
          class="bdb-collection-tab ${s?``:`is-active`} ${i>0&&s?`has-ready`:``}"
          data-bdb-act="switch-vault-tab"
          data-vault-tab="bag"
        >
          <span class="bdb-collection-tab-label">CATCH BAG (${r.length})</span>
          ${i>0?`<span class="bdb-tab-ready-tag">${i} NEW</span>`:``}
        </button>
      </div>`;if(s){let r=Math.max(9,t,e.length),i=[];for(let t=0;t<r;t+=1){let r=e[t];if(!r){i.push(`
            <div class="bdb-vault-slot">
              <button type="button" class="bdb-empty-socket" data-bdb-act="switch-vault-tab" data-vault-tab="bag">
                <img class="bdb-socket-watermark" src="${E}" alt="" />
                <span class="bdb-socket-cta">+ ADD FISH</span>
              </button>
            </div>`);continue}let a=o(r.speciesId),s=B(a.rarity),c=n.indexOf(r.uid),u=c>=0,d=c===0?`ACTIVE`:c===1?`BENCH 1`:c===2?`BENCH 2`:``;i.push(`
          <div class="bdb-vault-slot">
            <button
              type="button"
              class="bdb-vault-card ${u?`is-in-deck`:``}"
              data-tier="${s}"
              data-bdb-act="vault-card-tap"
              data-uid="${R(r.uid)}"
            >
              ${u?`<span class="bdb-indeck-ribbon"><img src="${A}" alt="" />${d}</span>`:``}
              <span class="bdb-role-badge"><img src="${j[a.role]}" alt="${a.role}" /></span>
              <span class="bdb-cost-gem">${a.cost}</span>
              <div class="bdb-vault-art-wrap">
                <img class="bdb-vault-art" src="${l(a.id)}" alt="${R(a.name)}" />
              </div>
              <span class="bdb-rank-shield">${R(r.rank)}</span>
              <div class="bdb-nameplate">${R(a.name)}</div>
            </button>
            <button
              type="button"
              class="bdb-info-btn"
              data-bdb-act="open-detail"
              data-uid="${R(r.uid)}"
              aria-label="Inspect ${R(a.name)}"
            ><span class="bdb-info-badge">i</span></button>
          </div>`)}return`
        <section class="bdb-vault-section" aria-label="My Fish Vault">
          ${c}
          <div class="bdb-vault-tray">
            <div class="bdb-vault-grid">
              ${i.join(``)}
            </div>
          </div>
        </section>`}let u=e.length>=t;return`
      <section class="bdb-vault-section" aria-label="Catch Bag Fish">
        ${c}
        <div class="bdb-vault-tray">
          <div class="bdb-bag-subhead">
            <span>SAVING COPIES YOUR FISH TO VAULT (0 BAG SLOTS USED)</span>
          </div>
          ${r.length===0?`
          <div class="bdb-empty-bag">
            <img src="${k}" alt="" />
            <div>No fish in your Catch Bag or Boat Cargo yet. Catch fish first, then save your strongest here!</div>
          </div>`:`
          <div class="bdb-import-list">
            ${r.map((e,t)=>{let n=e.previewCard,r=o(n.speciesId),i=B(r.rarity),a=e.status===`new`?`NEW`:e.status===`upgrade`?`UPGRADE`:`SAVED`,s=e.status===`new`?`is-new`:e.status===`upgrade`?`is-upgrade`:`is-owned`,c=e.status===`owned`,d=e.status===`owned`?`IN VAULT`:e.status===`upgrade`?`UPGRADE`:u?`SWAP IN`:`SAVE TO VAULT`,f=e.status===`owned`?`is-owned`:e.status===`upgrade`||u?`is-gold`:`is-emerald`;return`
                  <div class="bdb-bag-card" data-tier="${i}">
                    <img class="bdb-import-thumb" src="${l(r.id)}" alt="${R(r.name)}" />
                    <div class="bdb-import-copy">
                      <div class="bdb-bag-title-row">
                        <span class="bdb-import-title">${R(r.name)}</span>
                        <span class="bdb-bag-status ${s}">${a}</span>
                      </div>
                      <div class="bdb-import-sub">
                        ${V(e.source,e.sourceLabel)} RANK ${R(n.rank)} COST ${r.cost}
                      </div>
                      <div class="bdb-import-stats">
                        ATK ${n.atk} / HP ${n.maxHp}
                      </div>
                    </div>
                    <button
                      type="button"
                      class="bdb-bag-action-btn ${f}"
                      data-bdb-act="import-candidate"
                      data-cand-index="${t}"
                      ${c?`disabled`:``}
                    >${d}</button>
                  </div>`}).join(``)}
          </div>`}
        </div>
      </section>`},te=(t,n)=>{if(!i)return``;let r=t.find(e=>e.uid===i);if(!r)return``;let a=o(r.speciesId),s=B(a.rarity),c=n.cardIds.indexOf(r.uid),u=c===0,d=c>=0,f=!!r.isLoaner||r.uid.startsWith(`loaner_`);return`
      <div class="bdb-sheet-overlay" data-bdb-act="close-sheet-backdrop">
        <div class="bdb-sheet-panel" role="dialog" aria-modal="true" aria-label="${R(a.name)} Details">
          <div class="bdb-sheet-head">
            <div class="bdb-sheet-head-copy">
              <h4>${R(a.name)}</h4>
              <span>${a.rarity.toUpperCase()} ${a.role.toUpperCase()}</span>
            </div>
            <button type="button" class="bdb-sheet-close" data-bdb-act="close-sheet" aria-label="Close">CLOSE</button>
          </div>

          <div class="bdb-detail-hero" data-tier="${s}">
            <div class="bdb-detail-art-box">
              <img src="${l(a.id)}" alt="${R(a.name)}" />
            </div>
            <div class="bdb-detail-meta">
              <div class="bdb-detail-name">${R(a.name)}</div>
              <div class="bdb-detail-tags">
                <span class="bdb-detail-tag"><img src="${j[a.role]}" alt="" />${a.role.toUpperCase()}</span>
                <span class="bdb-detail-tag">COST ${a.cost}</span>
                <span class="bdb-detail-tag">RANK ${R(r.rank)}</span>
                ${r.mutation?`<span class="bdb-detail-tag">${R(r.mutation.toUpperCase())}</span>`:``}
                ${r.isTrophy?`<span class="bdb-detail-tag">TROPHY</span>`:``}
              </div>
            </div>
          </div>

          <div class="bdb-detail-stats">
            <div class="bdb-detail-stat"><span><img src="${N}" alt="" />HP</span><b>${r.maxHp}</b></div>
            <div class="bdb-detail-stat"><span><img src="${M}" alt="" />ATK</span><b>${r.atk}</b></div>
            <div class="bdb-detail-stat"><span><img src="${ce}" alt="" />DEF</span><b>${r.def}</b></div>
            <div class="bdb-detail-stat"><span><img src="${le}" alt="" />SPD</span><b>${r.spd}</b></div>
          </div>

          <div class="bdb-skill-box">
            <div class="bdb-skill-head">
              <span class="bdb-skill-kicker">ACTIVE SKILL</span>
              <span class="bdb-skill-kicker">ENERGY ${a.active.cost}</span>
            </div>
            <div class="bdb-skill-name">${R(a.active.name)}</div>
            <p class="bdb-skill-desc">${R(a.active.desc)}</p>
          </div>

          <div class="bdb-skill-box">
            <div class="bdb-skill-head">
              <span class="bdb-skill-kicker">BENCH PASSIVE</span>
              <span class="bdb-skill-kicker">${R(a.bench.archetype.toUpperCase())}</span>
            </div>
            <div class="bdb-skill-name">${R(a.bench.name)}</div>
            <p class="bdb-skill-desc">${R(a.bench.desc)}</p>
          </div>

          <div class="bdb-sheet-actions">
            <button
              type="button"
              class="bdb-cta-btn"
              data-bdb-act="detail-set-lead"
              data-uid="${R(r.uid)}"
              ${u?`disabled`:``}
            >${u?`ACTIVE LEAD`:`SET ACTIVE`}</button>
            <button
              type="button"
              class="bdb-cta-btn is-gold"
              data-bdb-act="detail-put-bench"
              data-uid="${R(r.uid)}"
              ${c===1||c===2?`disabled`:``}
            >${c===1||c===2?`ON BENCH ${c}`:`PUT ON BENCH`}</button>
          </div>

          <button
            type="button"
            class="bdb-cta-btn is-blue"
            data-bdb-act="detail-toggle-deck"
            data-uid="${R(r.uid)}"
          >${d?`REMOVE FROM SQUAD`:`ADD TO SQUAD`}</button>

          ${!f&&e.onRemoveFromBinder?`<button
                  type="button"
                  class="bdb-cta-btn is-danger"
                  data-bdb-act="detail-remove-vault"
                  data-uid="${R(r.uid)}"
                >RELEASE FROM VAULT</button>`:``}
        </div>
      </div>`},b=(e,t,n)=>{if(!c)return``;let r=c.previewCard,i=o(r.speciesId),a=new Set(n);return`
      <div class="bdb-sheet-overlay" data-bdb-act="close-sheet-backdrop">
        <div class="bdb-sheet-panel" role="dialog" aria-modal="true" aria-label="Vault Full Replace Picker">
          <div class="bdb-sheet-head">
            <div class="bdb-sheet-head-copy">
              <h4>VAULT FULL ${e.length} / ${t}</h4>
              <span>PICK A CARD TO REPLACE</span>
            </div>
            <button type="button" class="bdb-sheet-close" data-bdb-act="close-replace" aria-label="Close">CLOSE</button>
          </div>

          <div class="bdb-replace-preview">
            <img src="${l(i.id)}" alt="${R(i.name)}" />
            <div class="bdb-import-copy">
              <div class="bdb-import-title">INCOMING ${R(i.name)}</div>
              <div class="bdb-import-sub">RANK ${R(r.rank)} COST ${i.cost} ATK ${r.atk} HP ${r.maxHp}</div>
            </div>
          </div>

          <p class="bdb-replace-hint">Tap any card below to swap it out. Active decks keep their slot.</p>

          <div class="bdb-vault-grid">
            ${e.map(e=>{let t=o(e.speciesId),n=B(t.rarity),r=a.has(e.uid);return`
                  <div class="bdb-vault-slot">
                    <button
                      type="button"
                      class="bdb-vault-card ${r?`is-in-deck`:``}"
                      data-tier="${n}"
                      data-bdb-act="confirm-replace"
                      data-uid="${R(e.uid)}"
                    >
                      ${r?`<span class="bdb-indeck-ribbon"><img src="${A}" alt="" />IN DECK</span>`:``}
                      <span class="bdb-role-badge"><img src="${j[t.role]}" alt="${t.role}" /></span>
                      <span class="bdb-cost-gem">${t.cost}</span>
                      <div class="bdb-vault-art-wrap">
                        <img class="bdb-vault-art" src="${l(t.id)}" alt="${R(t.name)}" />
                      </div>
                      <span class="bdb-rank-shield">${R(e.rank)}</span>
                      <div class="bdb-nameplate">${R(t.name)}</div>
                    </button>
                  </div>`}).join(``)}
          </div>

          <button type="button" class="bdb-cta-btn is-blue" data-bdb-act="close-replace">CANCEL</button>
        </div>
      </div>`},x=()=>{h();let t=e.getProfiles(),n=U(e),r=H(e),i=Math.max(9,e.getBinderCapacity()),a=W(n,r,e),o=a.filter(e=>e!==null).map(e=>e.uid),s=e.listImportableFish?e.listImportableFish():[];return`
      <div class="bdb-root">
        ${g(t,n)}
        ${u?`<div class="bdb-notice ${d?`is-warn`:``}">${R(u)}</div>`:``}
        ${v(a)}
        ${ee(r,s)}
        ${y(r,i,o,s)}
        ${te(r,n)}
        ${c?b(r,i,o):``}
      </div>`},ne=t=>{let n=U(e),r=[...n.cardIds],i=r.indexOf(t);i>=0?(r.splice(i,1),m(`Removed card from active deck.`)):r.length<3?(r.push(t),m(`Added card to active deck.`)):(r[2]=t,m(`Swapped into Bench 2.`)),e.onSetProfileCards(n.id,r)},S=t=>{let n=U(e),r=[t,...n.cardIds.filter(e=>e!==t)].slice(0,3);e.onSetProfileCards(n.id,r),m(`Set as Active Lead.`)},re=t=>{let n=U(e),r=[...n.cardIds],i=r.indexOf(t);if(i!==1&&i!==2){if(i===0){if(r.length>=2){let e=r[1];r[1]=t,r[0]=e}else{m(`Add another fish to swap Lead to Bench.`,!0);return}}else r.length===0||r.length<3?r.push(t):r[2]=t;e.onSetProfileCards(n.id,r.slice(0,3)),m(`Placed card on Bench.`)}};return{renderHtml:x,renderInto:e=>{f=e,e.innerHTML=x()},handleClick:s=>{let l=s.target;if(!l)return!1;let u=l.closest(`[data-bdb-act]`);if(!u)return!1;let d=u.dataset.bdbAct;if(!d)return!1;if(d===`close-sheet-backdrop`)return l===u&&(i=null,c=null,p(),!0);if(e.onPlayClick?.(),d===`select-profile`){let t=u.dataset.profileId;return t&&(e.onSelectProfile(t),r=``,m(``),p()),!0}if(d===`toggle-editor`)return t=!t,t&&(r=``,h()),p(),!0;if(d===`save-profile-name`){let t=U(e),r=z(n);return r.length>0?(e.onUpdateProfile?.(t.id,{name:r}),n=r,m(`Renamed deck to ${r}.`)):m(`Enter a deck name first.`,!0),p(),!0}if(d===`pick-crest`){let t=u.dataset.crest;if(t&&I.includes(t)){let n=U(e);e.onUpdateProfile?.(n.id,{crest:t}),m(`Updated deck crest.`),p()}return!0}if(d===`clone-profile`){let t=U(e);return e.onDuplicateProfile?.(t.id),r=``,m(`Cloned deck profile.`),p(),!0}if(d===`clear-profile`){let t=U(e);return e.onClearProfile?e.onClearProfile(t.id):e.onSetProfileCards(t.id,[]),m(`Cleared active deck slots.`),p(),!0}if(d===`new-profile`)return e.onAddProfile?.(),r=``,m(`Created new deck profile.`),p(),!0;if(d===`stage-slot-tap`){let t=Number(u.dataset.slot??-1),n=u.dataset.uid??``;if(!n)return!0;if(t===0)i=n;else if(t===1||t===2){let r=U(e),i=[...r.cardIds];if(i.length>t){let n=i[0];i[0]=i[t],i[t]=n,e.onSetProfileCards(r.id,i),m(`Swapped Bench card into Active Lead.`)}else S(n)}return p(),!0}if(d===`stage-empty-tap`||d===`open-import`)return i=null,c=null,a=`bag`,p(),!0;if(d===`switch-vault-tab`)return a=u.dataset.vaultTab===`bag`?`bag`:`vault`,i=null,c=null,p(),!0;if(d===`autofit`){let t=e.getBudgetCap?e.getBudgetCap():null;return e.onAutoFitDeck?.(t),m(t===null?`Auto-fitted strongest squad.`:`Auto-fitted strongest legal squad for Cap ${t}.`),p(),!0}if(d===`return-briefing`)return e.onReturnToBriefing?.(),!0;if(d===`vault-card-tap`){let e=u.dataset.uid;return e&&(ne(e),p()),!0}if(d===`open-detail`){let e=u.dataset.uid;return e&&(i=e,c=null,p()),!0}if(d===`close-sheet`)return i=null,c=null,p(),!0;if(d===`close-replace`)return c=null,a=`bag`,p(),!0;if(d===`detail-set-lead`){let e=u.dataset.uid;return e&&(S(e),i=null,p()),!0}if(d===`detail-put-bench`){let e=u.dataset.uid;return e&&(re(e),i=null,p()),!0}if(d===`detail-toggle-deck`){let e=u.dataset.uid;return e&&(ne(e),i=null,p()),!0}if(d===`detail-remove-vault`){let t=u.dataset.uid;return t&&(e.onRemoveFromBinder?.(t),i=null,m(`Released fish from Vault.`),p()),!0}if(d===`import-candidate`){let t=Number(u.dataset.candIndex??-1),n=(e.listImportableFish?e.listImportableFish():[])[t];if(!n||n.status===`owned`)return!0;let r=H(e),i=Math.max(9,e.getBinderCapacity());if(r.length>=i&&n.status===`new`)return c=n,p(),!0;let a=new Set(r.map(e=>e.uid)),s=U(e).cardIds.length<3,l=e.onImportFish?.(n);if(typeof l==`object`&&l&&!l.ok&&(l.status===`full`||l.reason===`full`))return c=n,p(),!0;let d=H(e).find(e=>!a.has(e.uid)),f=!1;if(s&&d){let t=U(e);t.cardIds.includes(d.uid)?f=!0:t.cardIds.length<3&&(e.onSetProfileCards(t.id,[...t.cardIds,d.uid]),f=!0)}let h=o(n.previewCard.speciesId);return n.status===`upgrade`?m(`Upgraded ${h.name} in Vault.`):m(f?`Saved to Vault & added to Squad!`:`Saved ${h.name} to Vault.`),c=null,p(),!0}if(d===`confirm-replace`){let t=u.dataset.uid;if(t&&c){let n=o(c.previewCard.speciesId);e.onReplaceInBinder?.(t,c),m(`Swapped ${n.name} into Vault.`),c=null,p()}return!0}return!1},handleInput:e=>{let t=e.target;return!t||t.dataset.bdbInput!==`profile-name`?!1:(n=t.value.slice(0,T),!0)},handleKeydown:t=>{let r=t.target;if(t.key===`Enter`&&r?.dataset.bdbInput===`profile-name`){t.preventDefault();let r=U(e),i=z(n);return i.length>0&&(e.onUpdateProfile?.(r.id,{name:i}),n=i,m(`Renamed deck to ${i}.`),p()),!0}return t.key===`Escape`&&(i||c)?(t.preventDefault(),i=null,c=null,p(),!0):!1},openImportDrawer:()=>{i=null,c=null,a=`bag`,p()},closeOverlays:()=>{i=null,c=null,p()},resetUiState:()=>{t=!1,i=null,a=`vault`,c=null,u=``,d=!1,r=``}}}var ge=new Intl.NumberFormat(`en-US`);function K(e){return ge.format(Math.max(0,Math.round(e)))}function q(e){return`${e.toFixed(1)}x`}var _e={Striker:u(`role_striker.png`),Disruptor:u(`role_disruptor.png`),Tank:u(`role_tank.png`),Prey:u(`role_prey.png`),Apex:u(`role_apex.png`)},ve=u(`ico_atk.png`),ye=u(`ico_def.png`),be=u(`ico_spd.png`),xe=u(`ico_hp.png`),Se=u(`ico_edge.png`),Ce=u(`crystal_lit.png`),we=u(`ruby_lit.png`),Te=new URL(new URL(`icon_anchor-BBEmoY04.webp`,import.meta.url).href,``+import.meta.url).href,Ee={amber:`Northwest Shoals Monolith`,reef:`South Coral Basin`,ocean:`Deep Trench Maelstrom`,fog:`North Mist Stone Arch`,strange:`Crystal Obelisk Ring`,rift:`Outer Rift Obsidian Altar`},De=[`amber`,`reef`,`ocean`,`fog`,`strange`,`rift`];function Oe(e){let t=(e??`common`).toLowerCase();return t===`uncommon`?`uncommon`:t===`rare`?`rare`:t===`exotic`?`exotic`:t===`legendary`?`legendary`:t===`mythic`?`mythic`:t===`ancient`?`ancient`:t===`abyssal`?`abyssal`:`common`}var ke=[`common`,`uncommon`,`rare`,`exotic`,`legendary`,`mythic`,`ancient`,`abyssal`];function Ae(e){if(e.kind===`ocean_boss`)return`abyssal`;if(e.kind===`gauntlet`)return`exotic`;if(e.kind===`trial`)return`rare`;if(e.kind===`draft`)return`uncommon`;let t=0;for(let n of e.teamIds)try{let e=Oe(o(n).rarity),r=ke.indexOf(e);r>t&&(t=r)}catch{}return ke[t]??`common`}function J(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function je(){return new Date().toISOString().slice(0,10)}function Me(){return Math.floor(Date.parse(`${je()}T00:00:00Z`)/864e5)}function Ne(e){return e===`shallows`?`shallow`:e}function Pe(e){let t=C(e);return{seed:e,offers:[t[0],t[1],t[2]],series:se(e),picks:[],matchIndex:0,wins:0,finished:!1,started:!1,stake:0,rerollUsed:!1,jackpotEarned:0,notice:``}}function Fe(e){if(!e.modifierId)return null;let t=y.find(t=>t.id===e.modifierId);return t?{name:t.name,desc:t.ruleDesc}:null}function Y(t){let s=t.container??document.body,c=document.createElement(`div`);c.className=`bm-backdrop`,c.hidden=!0,c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-modal`,`true`),c.setAttribute(`aria-label`,`Tide Arena`),s.appendChild(c);let u=!1,y=`hub`,C=`arena`,se=e=>{e===`deck`?r(`arena_deck_cap`,`Watch your Deck Cost Cap when picking fish!`):e===`draft`?r(`arena_draft_dock`,`Draft Dock: pick a fresh 3-fish squad!`):e===`gauntlet`&&r(`arena_gauntlet`,`Gauntlet: survive waves for streak rewards!`)},w=!1,T=!1,E=!1,D=null,O=null,k=null,A=[],j=[],M=()=>{for(let e of A)e();A=[];for(let e of j)window.clearTimeout(e);j=[]},ce=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,le=()=>{M();let e=ce(),t=e=>`+${K(e)} C`,r=c.querySelector(`.bm-rollup-coins`);if(r){let i=Number(r.dataset.rollupTarget??0),a=r.closest(`.bm-reward-line`);A.push(n(r,0,i,e?0:520,{format:t,container:a}))}let i=c.querySelector(`.bm-rollup-overkill`);if(i){let r=Number(i.dataset.rollupTarget??0),a=i.closest(`.bm-reward-line`),o=()=>{i.isConnected&&A.push(n(i,0,r,e?0:420,{format:t,container:a}))};e?o():j.push(window.setTimeout(o,220))}let a=c.querySelector(`.bm-rollup-jackpot`);if(a){let r=Number(a.dataset.rollupTarget??0),i=a.closest(`.bm-reward-line`),o=()=>{a.isConnected&&A.push(n(a,0,r,e?0:480,{format:t,container:i}))};e?o():j.push(window.setTimeout(o,340))}let o=c.querySelector(`.bm-milestone-fill`);if(o){let t=Math.max(0,Math.min(100,Number(o.dataset.targetPct??0)));if(e)o.style.width=`${t}%`;else{let e=window.setTimeout(()=>{o.isConnected&&(o.style.width=`${t}%`)},180);j.push(e)}}},N=Date.now()&65535||1337,P=Pe(N),F=0,I=1,de=4201,L=null,R=null,z=0,B=0,V=0,H=0,U=0,W=0,fe=()=>{if(typeof t.getCoins==`function`){let e=t.getCoins();if(typeof e==`number`&&Number.isFinite(e))return Math.max(0,Math.floor(e))}let e=t.getArenaProgress().coins;return typeof e==`number`&&Number.isFinite(e)?Math.max(0,Math.floor(e)):null},G=e=>{if(e<=0)return!0;let t=fe();return t===null||t>=e},pe=(e,n)=>e<=0?!0:G(e)?typeof t.spendCoins!=`function`||t.spendCoins(e,n):!1,ge=(e,n,r)=>{let i=Math.max(0,Math.round(e));if(!(i<=0)){if(typeof t.addCoins==`function`)t.addCoins(i,n);else if(t.onEncounterComplete&&r){let e={...r,id:`${n}_${Date.now()}_${Math.floor(Math.random()*1e4)}`,challenges:[],waveIndex:void 0,rewards:{firstWinCoins:i,rematchCoins:i,firstWinLabel:`${K(i)} Coins`}},a={encounterId:e.id,encounterKind:e.kind,winner:`player`,rounds:1,playerKOs:0,edgeHits:0,highTideFinish:!1,playerTeamBudget:0,completedChallengeIds:[],coinsEarned:i,starsEarned:0};t.onEncounterComplete(a,e)}}},ke=(e=!1)=>{I=1,z=0,B=0,V=0,L=null,R=null,e&&(de=de+97&65535||4201)},Y=e=>{try{let n=t.audio;if(n&&typeof n.playUiSound==`function`){n.playUiSound(e);return}let r=t.audio;r&&typeof r.playUiClick==`function`&&r.playUiClick()}catch{}},X=()=>{k&&=(k.destroy(),null)},Ie=()=>{let n=t.getBinder(),r=[];for(let t of n)try{r.push(e(t))}catch{}if(r.length>=3)return{cards:r,isLoanerFallback:!1};let i=[...r];for(let t of te){if(i.length>=3&&i.length>=r.length+te.length)break;i.some(e=>e.uid===t.uid)||i.push(e(t))}return{cards:i,isLoanerFallback:!0}},Le=()=>{let{cards:e}=Ie(),n=t.getActiveDeckIds(),r=[];for(let t of n){let n=e.find(e=>e.uid===t);if(n&&!r.some(e=>e.uid===n.uid)&&r.push(n),r.length===3)break}for(let t of e){if(r.length===3)break;r.some(e=>e.uid===t.uid)||r.push(t)}return r.slice(0,3)},Re=()=>{let e=t.getEncounters?.();return e&&e.length>0?e:v},ze=e=>{let n=Ne(e);return n===`shallow`||t.getUnlockedRegions().map(Ne).includes(n)},Z=(e,t)=>{let n;try{n=o(e)}catch{return``}let r=l(n.id);return`
      <div class="bm-mini-fish" data-tier="${Oe(n.rarity)}">
        <div class="bm-mini-fish-top">
          <img class="bm-ico" src="${_e[n.role]}" alt="${n.role}" />
          <span class="bm-mini-fish-cost">${t?J(t):`C${n.cost}`}</span>
        </div>
        <div class="bm-mini-fish-art-wrap">
          <img class="bm-mini-fish-art" src="${r}" alt="${J(n.name)}" />
        </div>
        <div class="bm-mini-fish-name">${J(n.name)}</div>
      </div>`},Be=(e,t,n)=>{let r=ze(e.regionId),i=t.has(e.id),a=n[e.id]??[],o=e.challenges.length,s=e.budgetCap===null?`OPEN COST`:`COST CAP ${e.budgetCap}`,c=Ae(e),l=i?e.rewards.rematchCoins:e.rewards.firstWinCoins,u=i?`<span class="bm-tag is-good">CLEARED</span>`:r?o>0?`<span class="bm-tag">STARS ${a.length}/${o}</span>`:``:`<span class="bm-tag is-sealed">LOCKED</span>`;return`
      <div class="bm-plaque ${r?``:`is-locked`}" data-tier="${c}">
        <div class="bm-encounter-head">
          <div class="bm-encounter-copy">
            <div class="bm-encounter-title">${J(e.name)}</div>
            <div class="bm-encounter-sub">${J(e.regionName)}</div>
          </div>
          ${u}
        </div>
        <div class="bm-mini-team">
          ${e.teamIds.map(e=>Z(e)).join(``)}
        </div>
        <div class="bm-meta-row">
          <span class="bm-stat-plaque">${s}</span>
          ${i&&o>0?`<span class="bm-stat-plaque"><img class="bm-ico" src="${Ce}" alt="" />${a.length}/${o}</span>`:``}
          <span class="bm-stat-plaque is-gold"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>${l}</span>
        </div>
        ${r?`<button type="button" class="bm-btn ${i?``:`is-emerald`}" data-bm-act="open-briefing" data-enc-id="${J(e.id)}">
                ${i?`REMATCH`:`CHALLENGE RIVAL`}
              </button>`:`<button type="button" class="bm-btn" disabled>UNLOCK ${J(e.regionName.toUpperCase())}</button>`}
      </div>`},Ve=()=>{let e=Ke(),n=qe(),r=e.find(e=>e.id===n)??e[0],i=t.getBinder(),a=t.getArenaProgress().binderCapacity??9,s=Le(),c=r?ue[r.crest]??Te:Te,u=(t.getImportableFish?.()??[]).filter(e=>e.status===`new`||e.status===`upgrade`).length,d=[0,1,2].map(e=>{let t=s[e];if(!t)return`
            <div class="bm-arena-team-slot is-empty ${e===0?`is-lead`:``}">
              <img class="bm-arena-team-empty-ico" src="${Te}" alt="" />
            </div>`;let n;try{n=o(t.speciesId)}catch{return`
            <div class="bm-arena-team-slot is-empty ${e===0?`is-lead`:``}">
              <img class="bm-arena-team-empty-ico" src="${Te}" alt="" />
            </div>`}let r=Oe(n.rarity);return`
          <div class="bm-arena-team-slot ${e===0?`is-lead`:``}" data-tier="${r}">
            <img class="bm-arena-team-fish" src="${l(n.id)}" alt="${J(n.name)}" />
            <span class="bm-arena-team-rank">${J(t.rank)}</span>
          </div>`}).join(``);return`
      <section class="bm-arena-team-bar" aria-label="Your Battle Team">
        <div class="bm-arena-team-head">
          <div class="bm-arena-team-title">
            <img class="bm-arena-team-crest" src="${c}" alt="" />
            <div class="bm-arena-team-copy">
              <span class="bm-arena-team-kicker">YOUR BATTLE TEAM</span>
              <strong class="bm-arena-team-profile">${J(r?.name??`Reef Squad`)}</strong>
            </div>
          </div>
          <div class="bm-arena-team-tags">
            <span class="bm-stat-plaque is-gold">VAULT ${i.length}/${a}</span>
            ${u>0?`<span class="bm-tag is-good">${u} IN BAG</span>`:``}
          </div>
        </div>
        <div class="bm-arena-team-body">
          <div class="bm-arena-team-portraits">${d}</div>
          <button
            type="button"
            class="bm-arena-edit-deck-btn"
            data-bm-act="switch-tab"
            data-tab="deck"
          >EDIT DECK</button>
        </div>
      </section>`},He=()=>{let e=t.getArenaProgress(),n=new Set(e.defeatedEncounterIds??[]),r=e.completedChallengeIdsByEncounter??{},i=Re(),a=e.arenaStars??Object.values(r).reduce((e,t)=>e+t.length,0),o=m.find(e=>a<e.starsRequired),s=new Set(h.map(e=>e.id)),c=i.filter(e=>s.has(e.id)),l=i.filter(e=>!s.has(e.id));return`
      ${Ve()}
      <div class="bm-plaque bm-milestone-card" data-tier="rare">
        <div class="bm-section-heading">
          <h3>Harbor League</h3>
          <span class="bm-stat-plaque is-gold"><img class="bm-ico" src="${Ce}" alt="" />${a} STARS</span>
        </div>
        ${o?`<div class="bm-meta-row">
                <span class="bm-tag">NEXT ${a}/${o.starsRequired}</span>
                <span class="bm-tag is-good">${J(o.summary)}</span>
              </div>`:`<div class="bm-meta-row"><span class="bm-tag is-good">ALL MILESTONES CLAIMED</span></div>`}
      </div>
      <div class="bm-encounter-list">
        ${c.map(e=>Be(e,n,r)).join(``)}
      </div>
      ${l.length>0?`<div class="bm-section-bar">
              <h3>Regional Champions</h3>
              <span>${l.length} RIVALS</span>
            </div>
            <div class="bm-encounter-list">
              ${l.map(e=>Be(e,n,r)).join(``)}
            </div>`:``}`},Ue=()=>{let e=S(Me()),n=Fe(e),r=t.getArenaProgress().dailyTrialClearedDate===je();return`
      <div class="bm-plaque" data-tier="rare">
        <div class="bm-section-heading">
          <h3>Daily Tide Trial</h3>
          <span class="bm-tag ${r?`is-good`:``}">${r?`CLAIMED`:`DAILY`}</span>
        </div>
        <p class="bm-muted"><strong>${J(n?.name??e.name)}:</strong> ${J(n?.desc??e.tip)}</p>
        <div class="bm-meta-row">
          <span class="bm-stat-plaque">${e.budgetCap===null?`OPEN COST`:`COST CAP ${e.budgetCap}`}</span>
          <span class="bm-stat-plaque is-gold"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>${e.rewards.firstWinCoins}</span>
          <span class="bm-tag is-good">${J(e.rewards.firstWinLabel)}</span>
        </div>
        <div class="bm-mini-team">
          ${e.teamIds.map(e=>Z(e)).join(``)}
        </div>
        <button type="button" class="bm-btn is-emerald" data-bm-act="start-trial">
          ${r?`REPLAY TRIAL`:`ENTER DAILY TRIAL`}
        </button>
      </div>`},We=()=>{let e=fe();if(!P.started){F>0&&!G(F)&&(F=0);let t=b(F),n=_.map(e=>{let t=G(e),n=F===e,r=e===0?`FREE`:`${K(e)} C`,i=e===0?`Standard`:`3.5x: ${K(b(e))} C`;return`
          <button
            type="button"
            class="bm-stake-btn ${n?`is-active`:``}"
            data-bm-act="draft-stake"
            data-stake="${e}"
            aria-pressed="${n?`true`:`false`}"
            ${t?``:`disabled`}
          >
            <strong>${r}</strong>
            <span>${i}</span>
          </button>`}).join(``),r=F>0?`ENTER DRAFT (${K(F)} C)`:`START FREE DRAFT`;return`
        <div class="bm-plaque" data-tier="uncommon">
          <div class="bm-section-heading">
            <h3>Draft Dock High-Stakes</h3>
            <span class="bm-stat-plaque is-gold">${F>0?`JACKPOT ${K(t)} C`:`3-MATCH SERIES`}</span>
          </div>
          <p class="bm-muted">Draft 3 loaner fish and sweep 3-0 for a ${ee}x Coin Jackpot plus Series Chest rewards.</p>
          <div class="bm-stake-block" data-selected-stake="${F}">
            <div class="bm-stake-head">
              <span>Select Optional Buy-In</span>
              <strong>${e===null?`3-0 Sweep Pays 3.5x`:`Balance: ${K(e)} C`}</strong>
            </div>
            <div class="bm-stake-row" role="group" aria-label="Select Draft Dock Buy-In">
              ${n}
            </div>
          </div>
          ${P.notice?`<p class="bm-warn-copy">${J(P.notice)}</p>`:``}
          <div class="bm-action-gap">
            <button type="button" class="bm-btn is-emerald" data-bm-act="draft-start">${r}</button>
          </div>
        </div>`}if(P.picks.length<3){let e=P.offers[P.picks.length],[t,n]=e.options,r=!P.rerollUsed&&G(150),i=P.rerollUsed?`REROLL USED (0/1)`:`REROLL PAIR (${K(150)} C)`,a=(e,t)=>{let n=o(e.speciesId);return`
          <button type="button" class="bm-draft-choice" data-tier="${Oe(n.rarity)}" data-bm-act="draft-pick" data-choice="${t}">
            <div class="bm-draft-top">
              <img class="bm-role-ico" src="${_e[n.role]}" alt="${n.role}" />
              <span class="bm-rank-crest is-sm">${J(e.rank)}</span>
            </div>
            <div class="bm-draft-art-wrap">
              <img class="bm-draft-art" src="${l(n.id)}" alt="${J(n.name)}" />
            </div>
            <div class="bm-mini-fish-name">${J(n.name)}</div>
            <div class="bm-stat-strip">
              <span><img class="bm-ico" src="${xe}" alt="" />${e.maxHp}</span>
              <span><img class="bm-ico" src="${ve}" alt="" />${e.atk}</span>
              <span><img class="bm-ico" src="${ye}" alt="" />${e.def}</span>
              <span><img class="bm-ico" src="${be}" alt="" />${e.spd}</span>
            </div>
            <div class="bm-draft-skill"><b>Skill:</b> ${J(n.active.name)}</div>
            <div class="bm-draft-skill"><b>Bench:</b> ${J(n.bench.name)}</div>
          </button>`};return`
        <div class="bm-plaque" data-tier="uncommon">
          <div class="bm-section-heading">
            <h3>Draft Pick ${P.picks.length+1}/3</h3>
            <span class="bm-tag">${J(e.slotLabel)}</span>
          </div>
          <div class="bm-meta-row">
            <span class="bm-stat-plaque ${P.stake>0?`is-gold`:``}">${P.stake>0?`BUY-IN ${K(P.stake)} C`:`FREE ENTRY`}</span>
            ${P.stake>0?`<span class="bm-tag is-good">3-0 JACKPOT ${K(b(P.stake))} C</span>`:``}
          </div>
          <p class="bm-muted">Pick 1 of 2 loaner fish for a 3-match Dock Series.</p>
          <div class="bm-draft-pair">
            ${a(t,0)}
            ${a(n,1)}
          </div>
          ${P.notice?`<p class="bm-warn-copy">${J(P.notice)}</p>`:``}
          <div class="bm-action-gap">
            <button type="button" class="bm-btn" data-bm-act="draft-reroll" ${r?``:`disabled`}>
              ${i}
            </button>
          </div>
        </div>
        ${P.picks.length>0?`<div class="bm-plaque" data-tier="common">
                <div class="bm-section-heading"><h3>Drafted Squad</h3><span class="bm-tag">${P.picks.length}/3</span></div>
                <div class="bm-mini-team">${P.picks.map(e=>Z(e.speciesId,e.rank)).join(``)}</div>
              </div>`:``}`}let t=b(P.stake);return`
      <div class="bm-plaque" data-tier="uncommon">
        <div class="bm-section-heading">
          <h3>Draft Dock Series</h3>
          <span class="bm-tag ${P.finished?`is-good`:``}">WINS ${P.wins}/3</span>
        </div>
        <div class="bm-meta-row">
          <span class="bm-stat-plaque ${P.stake>0?`is-gold`:``}">${P.stake>0?`BUY-IN ${K(P.stake)} C`:`FREE ENTRY`}</span>
          ${P.stake>0?`<span class="bm-tag ${P.jackpotEarned>0?`is-good`:``}">${P.jackpotEarned>0?`3-0 JACKPOT WON +${K(P.jackpotEarned)} C`:`3-0 SWEEP JACKPOT ${K(t)} C`}</span>`:``}
        </div>
        <p class="bm-muted">${P.finished?`Series finished (${P.wins}/3 wins).`:`Ready for Match ${P.matchIndex+1} of 3.`}</p>
        <div class="bm-mini-team">
          ${P.picks.map(e=>Z(e.speciesId,e.rank)).join(``)}
        </div>
        <div class="bm-btn-row">
          ${P.finished?`<button type="button" class="bm-btn is-emerald" data-bm-act="draft-reset">NEW DRAFT</button>`:`<button type="button" class="bm-btn is-emerald" data-bm-act="draft-fight">FIGHT MATCH ${P.matchIndex+1}</button>`}
          <button type="button" class="bm-btn is-secondary" data-bm-act="draft-reset">RESET DRAFT</button>
        </div>
      </div>`},Ge=()=>{let e=t.getArenaProgress().gauntletHighScore??0,n=L??Le(),r=x(Math.max(1,z)),i=x(I),a=V>0;return`
      <div class="bm-plaque" data-tier="exotic">
        <div class="bm-section-heading">
          <h3>Abyssal Gauntlet</h3>
          <span class="bm-stat-plaque is-gold"><img class="bm-ico" src="${we}" alt="" />BEST ${e}</span>
        </div>
        <p class="bm-muted">Wave coins build a Multiplier Pot (1.0x up to 4.0x at Wave 10). Bank Loot anytime or risk it for higher multipliers. Defeat pays ${Math.round(p*100)}% consolation.</p>
        <div class="bm-meta-row">
          <span class="bm-stat-plaque">WAVE ${I}</span>
          <span class="bm-stat-plaque is-gold">${a?`POT ${K(V)} C (${q(r)})`:`NEXT MULT ${q(i)}`}</span>
          <span class="bm-tag">OPEN COST</span>
        </div>
        ${H>0&&!a?`<div class="bm-pot-banner is-banked" data-gauntlet-banked="true">
                <strong>LOOT BANKED SAFELY</strong>
                <span>+${K(H)} C added to your balance</span>
              </div>`:``}
        ${a?`<div class="bm-pot-banner" data-gauntlet-pot="${V}">
                <strong>ACTIVE CASH-OUT POT: ${K(V)} C</strong>
                <span>Current ${q(r)} | Next Wave ${q(i)} | Defeat pays ${K(f(V))} C (30%)</span>
              </div>`:``}
        <div class="bm-mini-team">
          ${n.map(e=>Z(e.speciesId,e.rank)).join(``)}
        </div>
        ${a?`<div class="bm-pot-actions">
                <button type="button" class="bm-btn" data-bm-act="gauntlet-bank">BANK LOOT (${K(V)} C)</button>
                <button type="button" class="bm-btn is-emerald" data-bm-act="gauntlet-start">RISK NEXT WAVE (${q(i)})</button>
              </div>`:`<div class="bm-btn-row">
                <button type="button" class="bm-btn is-emerald" data-bm-act="gauntlet-start">
                  ${I>1?`RISK WAVE ${I} (${q(i)})`:`START WAVE 1 (1.0x)`}
                </button>
                <button type="button" class="bm-btn is-secondary" data-bm-act="gauntlet-reset">RESET RUN</button>
              </div>`}
      </div>`},Ke=()=>{let e=t.getDeckProfiles?.();return e&&e.length>0?e:[{id:`deck_1`,name:`Reef Squad`,crest:`anchor`,cardIds:t.getActiveDeckIds()}]},qe=()=>t.getActiveDeckProfileId?.()||(Ke()[0]?.id??`deck_1`),Q=he({getProfiles:Ke,getActiveProfileId:qe,onSelectProfile:e=>{t.setActiveDeckProfile?.(e)},onUpdateProfile:(e,n)=>{t.updateDeckProfile?.(e,n)},onAddProfile:(e,n)=>{t.addDeckProfile?.(e,n)},onDuplicateProfile:e=>{t.duplicateDeckProfile?.(e)},onClearProfile:e=>{t.clearDeckProfile?t.clearDeckProfile(e):t.setActiveDeckIds([])},getBinderEntries:()=>t.getBinder(),getBinderCapacity:()=>t.getArenaProgress().binderCapacity??9,onSetProfileCards:(e,n)=>{t.setProfileCardIds?t.setProfileCardIds(e,n):t.setActiveDeckIds(n)},onAutoFitDeck:e=>{t.autoFitDeckForCap?.(e)},getBudgetCap:()=>E&&D?D.budgetCap:null,listImportableFish:()=>t.getImportableFish?.()??[],onImportFish:e=>t.importFishToBinder?.(e),onReplaceInBinder:(e,n)=>t.replaceInBinder?.(e,n),onRemoveFromBinder:e=>t.removeFromBinder?.(e),showReturnToBriefing:()=>!!(E&&D),onReturnToBriefing:()=>{Y(`click`),w=T,E=!1,y=`briefing`,$()},onRequestRender:()=>{u&&y===`hub`&&C===`deck`&&$()},onPlayClick:()=>Y(`click`)}),Je=e=>{u&&y===`hub`&&C===`deck`&&Q.handleClick(e)},Ye=e=>{u&&y===`hub`&&C===`deck`&&Q.handleInput(e)},Xe=e=>{u&&y===`hub`&&C===`deck`&&Q.handleKeydown(e)};c.addEventListener(`click`,Je),c.addEventListener(`input`,Ye),c.addEventListener(`keydown`,Xe);let Ze=()=>Q.renderHtml(),Qe=()=>{let e=t.getArenaProgress(),n=new Set(e.unlockedApexBosses??[]),r=e.bossTierCleared??{};return`
      <div class="bm-plaque" data-tier="abyssal">
        <div class="bm-section-heading">
          <h3>Ocean Apex Atlas</h3>
          <span class="bm-stat-plaque is-gold">${n.size}/6 UNSEALED</span>
        </div>
        <p class="bm-muted">Defeat bosses at their ocean lairs to unseal catching and Auction cards.</p>
      </div>
      <div class="bm-encounter-list">
        ${De.map(e=>{let t=ae[e],i=r[t.regionId]??0,a=n.has(t.speciesId)||i>0;return`
            <div class="bm-plaque" data-tier="${a?`legendary`:`abyssal`}">
              <div class="bm-encounter-head">
                <div class="bm-binder-top">
                  <img class="bm-binder-thumb" src="${l(t.speciesId)}" alt="${J(t.name)}" />
                  <div class="bm-encounter-copy">
                    <div class="bm-encounter-title">${J(t.name)}</div>
                    <div class="bm-encounter-sub">${J(Ee[e])}</div>
                  </div>
                </div>
                ${a?`<span class="bm-tag is-good">CLEARED${i>0?` T${i}`:``}</span>`:`<span class="bm-seal-badge" title="Sealed">SEALED</span>`}
              </div>
              <div class="bm-atlas-hint">Sail to ${J(t.regionName)} to challenge</div>
            </div>`}).join(``)}
      </div>`},$e=()=>{let e=D;if(!e)return``;let n=e.kind===`draft`&&P.picks.length===3?P.picks:Le(),r=ie(n,e),i=t.getArenaProgress(),a=new Set(i.completedChallengeIdsByEncounter?.[e.id]??[]),o=Fe(e);return`
      <div class="bm-plaque" data-tier="${Ae(e)}">
        <div class="bm-section-heading">
          <h3>${J(e.name)}</h3>
          <span class="bm-stat-plaque">${e.budgetCap===null?`OPEN COST`:`COST CAP ${e.budgetCap}`}</span>
        </div>
        <p class="bm-muted">${J(e.regionName)}</p>
        ${e.bossTrait?`<div class="bm-atlas-hint"><strong>${J(e.bossTrait.name)}:</strong> ${J(e.bossTrait.desc)}</div>`:o?`<div class="bm-atlas-hint"><strong>${J(o.name)}:</strong> ${J(o.desc)}</div>`:``}
        <div class="bm-mini-team">
          ${e.teamIds.map(e=>Z(e)).join(``)}
        </div>
      </div>

      ${e.challenges.length>0?`<div class="bm-plaque" data-tier="common">
              <div class="bm-section-heading">
                <h3>Bonus Challenges</h3>
                <span class="bm-tag"><img class="bm-ico" src="${Se}" alt="" />STARS</span>
              </div>
              <div class="bm-challenges">
                ${e.challenges.map(e=>{let t=a.has(e.id);return`
                      <div class="bm-challenge-item ${t?`is-done`:``}">
                        <div>
                          <strong>${J(e.label)}</strong>
                          <span>${J(e.desc)}</span>
                        </div>
                        <span class="bm-tag ${t?`is-good`:``}">${t?`CLEARED`:e.bonusCoins?`+${e.bonusCoins}C`:`+1 STAR`}</span>
                      </div>`}).join(``)}
              </div>
            </div>`:``}

      ${e.kind===`draft`?``:me({profiles:Ke(),activeProfileId:qe(),teamCost:r.totalCost,budgetCap:e.budgetCap,isLegal:r.valid,selectActionAttr:`briefing-select-profile`,autoFitActionAttr:`briefing-autofit`})}

      <div class="bm-plaque" data-tier="uncommon">
        <div class="bm-section-heading">
          <h3>Your Squad</h3>
          <span class="bm-tag ${r.valid?`is-good`:`is-warn`}">COST ${r.totalCost}${e.budgetCap===null?``:`/${e.budgetCap}`}</span>
        </div>
        <div class="bm-mini-team">
          ${n.map(e=>Z(e.speciesId,e.rank)).join(``)}
        </div>
        ${!r.valid&&r.reason?`<p class="bm-warn-copy">${J(r.reason)}</p>`:``}
        <div class="bm-btn-row">
          <button type="button" class="bm-btn is-emerald" data-bm-act="launch-battle" ${r.valid?``:`disabled`}>START BATTLE</button>
          ${e.kind===`draft`?`<button type="button" class="bm-btn is-secondary" data-bm-act="back-to-hub">BACK</button>`:`<button type="button" class="bm-btn is-secondary" data-bm-act="edit-team">EDIT TEAM</button>`}
        </div>
      </div>`},et=()=>{let e=O,n=D;if(!e||!n)return``;let r=e.winner===`player`,i=new Set(e.completedChallengeIds),a=Math.max(0,3-e.playerKOs),o=n.kind===`gauntlet`,s=x(Math.max(1,z)),c=x(I),l=n.kind===`draft`&&r&&P.finished&&P.jackpotEarned>0,u=r&&!!e.overkillBonus&&(e.overkillBonusCoins??0)>0,d=u?e.overkillBonusCoins??0:0,p=t.getArenaProgress(),h=p.completedChallengeIdsByEncounter??{},g=p.arenaStars??Object.values(h).reduce((e,t)=>e+t.length,0),_=m.find(e=>g<e.starsRequired),v=_?_.starsRequired:m[m.length-1].starsRequired,ee=Math.max(0,g-e.starsEarned),y=Math.min(100,Math.round(ee/Math.max(1,v)*100)),te=Math.min(100,Math.round(g/Math.max(1,v)*100)),b=Math.max(n.challenges.length,e.starsEarned),ne=r&&b>0?`<div class="bm-victory-stars" aria-label="Earned ${e.starsEarned} of ${b} stars">
            ${Array.from({length:b},(t,n)=>`<span class="bm-victory-star ${n<e.starsEarned?`is-earned`:`is-missed`}" style="--star-idx:${n}"><img class="bm-ico" src="${Ce}" alt="" /></span>`).join(``)}
          </div>`:``,S=r&&(n.challenges.length>0||e.starsEarned>0||_)?`<div class="bm-milestone-progress">
            <div class="bm-milestone-head">
              <span>${_?`NEXT MILESTONE: ${g}/${v} STARS`:`ALL STAR MILESTONES CLAIMED`}</span>
              <strong>${_?J(_.summary):`100%`}</strong>
            </div>
            <div class="bm-milestone-track" role="progressbar" aria-valuenow="${g}" aria-valuemin="0" aria-valuemax="${v}">
              <div class="bm-milestone-fill" style="width:${y}%" data-target-pct="${te}"></div>
            </div>
          </div>`:``;return`
      <div class="bm-plaque bm-result-banner ${r?``:`is-defeat`}" data-tier="${r?`legendary`:`abyssal`}">
        <h3>${r?`VICTORY`:`DEFEAT`}</h3>
        <p class="bm-muted">${J(n.name)}</p>
        <div class="bm-result-grid">
          <div class="bm-result-stat"><span>Turns</span><b>${e.rounds}</b></div>
          <div class="bm-result-stat"><span>EDGE Hits</span><b>${e.edgeHits}</b></div>
          <div class="bm-result-stat"><span>Survivors</span><b>${a}/3</b></div>
        </div>
      </div>

      ${o&&r?`<div class="bm-plaque bm-pot-plaque" data-tier="legendary" data-gauntlet-pot="${V}">
              <div class="bm-section-heading">
                <h3>Gauntlet Cash-Out Pot</h3>
                <span class="bm-stat-plaque is-gold">${q(s)} POT</span>
              </div>
                <div class="bm-pot-readout">
                <div class="bm-pot-value"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>${K(V)} C</div>
                ${u?`<div class="bm-reward-line is-overkill"><span>OVERKILL! +15% COINS</span><b class="bm-rollup-overkill" data-rollup-target="${d}">+${K(d)} C</b></div>`:``}
                <div class="bm-pot-sub">Bank 100% now or risk it for Wave ${I} (${q(c)}). Defeat pays ${K(f(V))} C (30%).</div>
              </div>
              <div class="bm-pot-actions">
                <button type="button" class="bm-btn" data-bm-act="gauntlet-bank">BANK LOOT (${K(V)} C)</button>
                <button type="button" class="bm-btn is-emerald" data-bm-act="gauntlet-next">RISK NEXT WAVE (${q(c)})</button>
              </div>
            </div>`:o&&!r&&U>0?`<div class="bm-plaque bm-pot-plaque is-lost" data-tier="abyssal" data-gauntlet-consolation="${U}">
                <div class="bm-section-heading">
                  <h3>Pot Lost in Gauntlet</h3>
                  <span class="bm-tag is-warn">30% CONSOLATION</span>
                </div>
                <p class="bm-muted">Your ${K(W)} C pot collapsed. Salvaged 30% consolation payout:</p>
                <div class="bm-meta-row">
                  <span class="bm-stat-plaque is-gold"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>+${K(U)} C</span>
                </div>
              </div>`:r?`<div class="bm-plaque bm-victory-rewards-plaque" data-tier="uncommon">
                  <div class="bm-section-heading"><h3>Battle Rewards</h3><span class="bm-tag is-good">EARNED</span></div>
                  <div class="bm-reward-rollup-list">
                    <div class="bm-reward-line">
                      <span class="bm-reward-label"><span class="hs-icon hs-icon-coin bm-coin-ico" aria-hidden="true"></span>BATTLE COINS</span>
                      <b class="bm-rollup-coins" data-rollup-target="${e.coinsEarned}">+0 C</b>
                    </div>
                    ${u?`<div class="bm-reward-line is-overkill" data-overkill-bonus="true">
                            <span class="bm-reward-label">OVERKILL! +15% COINS</span>
                            <b class="bm-rollup-overkill" data-rollup-target="${d}">+0 C</b>
                          </div>`:``}
                    ${l?`<div class="bm-reward-line is-jackpot">
                            <span class="bm-reward-label">3-0 SWEEP JACKPOT</span>
                            <b class="bm-rollup-jackpot" data-rollup-target="${P.jackpotEarned}">+0 C</b>
                          </div>`:``}
                  </div>
                  ${ne}
                  ${n.rewards.firstWinLabel||e.starsEarned>0?`<div class="bm-meta-row">
                          ${n.rewards.firstWinLabel?`<span class="bm-tag is-good">${J(n.rewards.firstWinLabel)}</span>`:``}
                          ${e.starsEarned>0?`<span class="bm-tag is-good">+${e.starsEarned} STARS</span>`:``}
                        </div>`:``}
                  ${S}
                </div>`:``}

      ${n.challenges.length>0?`<div class="bm-plaque" data-tier="common">
              <div class="bm-section-heading"><h3>Bonus Challenges</h3></div>
              <div class="bm-challenges">
                ${n.challenges.map(e=>{let t=i.has(e.id);return`
                      <div class="bm-challenge-item ${t?`is-done`:``}">
                        <div>
                          <strong>${J(e.label)}</strong>
                          <span>${J(e.desc)}</span>
                        </div>
                        <span class="bm-tag ${t?`is-good`:``}">${t?`CLEARED`:`MISSED`}</span>
                      </div>`}).join(``)}
              </div>
            </div>`:``}

      ${o&&r?``:`<div class="bm-plaque" data-tier="common">
              ${!r&&n.tip?`<p class="bm-muted bm-tip-copy"><strong>Tip:</strong> ${J(n.tip)}</p>`:``}
              <div class="bm-btn-row">
                ${w?`<button type="button" class="bm-btn is-emerald" data-bm-act="close-modal">RETURN TO SEA</button>
                       <button type="button" class="bm-btn is-secondary" data-bm-act="retry-battle">REMATCH</button>`:`<button type="button" class="bm-btn is-emerald" data-bm-act="back-to-hub">BACK TO ARENA</button>
                       <button type="button" class="bm-btn is-secondary" data-bm-act="retry-battle">REMATCH</button>`}
              </div>
            </div>`}`},tt=()=>{let e=D;if(!e)return;X(),y=`battle`,$();let n=c.querySelector(`.bm-battle-mount`);if(!n)return;let r=e.kind===`draft`&&P.picks.length===3?P.picks:e.kind===`gauntlet`&&L&&L.length===3?L:Le();k=new d(n,{devMode:!1,embedded:!0,encounter:e,playerTeam:r,relicModifiers:t.getRelicModifiers?.(),playerHpCarryOver:e.kind===`gauntlet`&&R?R:void 0,audio:t.audio,onComplete:n=>{O=n;let r=e,i=n.winner===`player`&&n.overkillBonus&&(n.overkillBonusCoins??0)>0?n.overkillBonusCoins??0:0;if(e.kind!==`gauntlet`&&i>0&&(typeof t.addCoins==`function`?t.addCoins(i,`overkill_bonus`):r={...r,rewards:{...r.rewards,firstWinCoins:r.rewards.firstWinCoins+i,rematchCoins:r.rewards.rematchCoins+i}}),e.kind===`draft`&&(n.winner===`player`&&(P.wins+=1),P.matchIndex+=1,P.matchIndex>=3&&(P.finished=!0,P.wins===3&&P.stake>0&&P.jackpotEarned===0))){let e=b(P.stake);P.jackpotEarned=e,typeof t.addCoins==`function`?t.addCoins(e,`draft_jackpot`):r={...r,rewards:{...r.rewards,firstWinCoins:r.rewards.firstWinCoins+e,rematchCoins:r.rewards.rematchCoins+e}}}if(e.kind===`gauntlet`){if(n.winner===`player`&&k){let t=k.getPlayerHpSnapshot(),a=k.getPlayerMaxHpSnapshot();R=g([{hp:t[0],maxHp:a[0]},{hp:t[1],maxHp:a[1]},{hp:t[2],maxHp:a[2]}]);let o=(n.coinsEarned>0?n.coinsEarned:e.rewards.firstWinCoins)+i;z=Math.max(z+1,e.waveIndex??1),B+=o,V=ne(B,z),H=0,U=0,W=0,I=z+1,r={...e,rewards:{...e.rewards,firstWinCoins:0,rematchCoins:0}}}else{let r=V,i=f(r);W=r,U=i,H=0,ke(!1),t.onEncounterComplete?.(n,e),i>0&&ge(i,`gauntlet_consolation`,e);return}}t.onEncounterComplete?.(n,r)},onClose:()=>{if(X(),O)y=`result`;else if(w){rt.close();return}else y=`briefing`;$()}})},$=()=>{if(M(),!u)return;let e=y===`battle`?D?.name??`Tide Arena`:y===`briefing`?`Pre-Fight Briefing`:y===`result`?`Battle Summary`:`Tide Arena`,t=y===`hub`?`3v3 Tactical Fish Card Arena`:D?.regionName??`Harbor Dock`,n=y===`hub`&&!w,r=[{id:`arena`,label:`Arena`},{id:`trials`,label:`Trials`},{id:`draft`,label:`Draft`},{id:`gauntlet`,label:`Gauntlet`},{id:`deck`,label:`Deck`},{id:`bosses`,label:`Bosses`}],a=``;a=y===`battle`?`<div class="bm-battle-mount" style="width:100%;height:100%;display:flex;justify-content:center;align-items:center;"></div>`:y===`briefing`?$e():y===`result`?et():C===`arena`?He():C===`trials`?Ue():C===`draft`?We():C===`gauntlet`?Ge():C===`deck`?Ze():Qe(),c.innerHTML=`
      <div class="bm-shell ${y===`battle`?`is-battle-mode`:``}">
        ${y===`battle`?``:`<header class="bm-header">
                <div class="bm-header-title">
                  <h2>${J(e)}</h2>
                  <span class="bm-header-sub">${J(t)}</span>
                </div>
                <div class="bm-header-actions" style="display:flex;align-items:center;gap:0.4rem;">
                  <span class="bm-help-slot"></span>
                  <button type="button" class="bm-close-btn" data-bm-act="close-modal" aria-label="Close Tide Arena">Close</button>
                </div>
              </header>`}
        ${n?`<nav class="bm-tabs" aria-label="Tide Arena sections">
                ${r.map(e=>`<button type="button" class="bm-tab ${C===e.id?`is-active`:``}" data-bm-act="switch-tab" data-tab="${e.id}" aria-pressed="${C===e.id?`true`:`false`}">${e.label}</button>`).join(``)}
              </nav>`:``}
        <div class="bm-body ${y===`battle`?`is-battle-stage`:``}">
          ${a}
        </div>
      </div>`;let o=c.querySelector(`.bm-help-slot`);if(o){let e=w&&D?.kind===`ocean_boss`?`ocean_bosses`:y===`hub`&&C===`deck`?`deck_vault`:`tide_arena`;o.replaceChildren(i(e))}nt(),y===`result`&&O?.winner===`player`&&le()},nt=()=>{c.querySelectorAll(`[data-bm-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.bmAct;if(n===`close-modal`)rt.close();else if(n===`switch-tab`){let t=e.dataset.tab;t&&(Y(`tab`),C=t,E=!1,$(),t===`deck`&&a(`deck_vault`),se(t))}else if(n===`open-briefing`){let t=e.dataset.encId,n=Re().find(e=>e.id===t);n&&(Y(`click`),D=n,O=null,y=`briefing`,$())}else if(n===`start-trial`)Y(`click`),D=S(Me()),O=null,y=`briefing`,$();else if(n===`draft-stake`){let t=Number(e.dataset.stake??0),n=_.includes(t)?t:0;G(n)&&(Y(`tab`),F=n,P.notice=``,$())}else if(n===`draft-start`){if(!G(F)||!pe(F,`draft_buyin`)){P.notice=`Need ${K(F)} C for this Buy-In.`,$();return}Y(`click`),P.started=!0,P.stake=F,P.rerollUsed=!1,P.jackpotEarned=0,P.notice=``,$()}else if(n===`draft-reroll`){let e=P.picks.length;if(P.rerollUsed||e>2)return;if(!G(150)||!pe(150,`draft_reroll`)){P.notice=`Need ${K(150)} C to reroll.`,$();return}Y(`click`);let t=P.offers[e],n=t?t.options.map(e=>e.speciesId):[];P.offers[e]=oe(e,P.seed+7919&65535||3571,n),P.rerollUsed=!0,P.notice=``,$()}else if(n===`draft-pick`){let t=Number(e.dataset.choice),n=P.offers[P.picks.length];n&&(Y(`click`),P.picks.push(n.options[t]),P.notice=``,$())}else if(n===`draft-fight`)Y(`click`),D=P.series[Math.min(2,P.matchIndex)],O=null,y=`briefing`,$();else if(n===`draft-reset`)Y(`click`),N=N+137&65535||1337,P=Pe(N),$();else if(n===`gauntlet-bank`){if(V<=0)return;Y(`click`);let e=V,t=D??re(Math.max(1,z),de);ge(e,`gauntlet_bank`,t),H=e,U=0,W=0,ke(!0),C=`gauntlet`,y=`hub`,O=null,$(),se(`gauntlet`)}else if(n===`gauntlet-start`||n===`gauntlet-next`)Y(`click`),H=0,U=0,W=0,L||(L=Le(),R=null),D=re(I,de),O=null,y=`briefing`,$();else if(n===`gauntlet-reset`)Y(`click`),H=0,U=0,W=0,ke(!0),$();else if(n===`briefing-select-profile`){let n=e.dataset.profileId;n&&(Y(`tab`),t.setActiveDeckProfile?.(n),$())}else if(n===`briefing-autofit`){Y(`click`);let e=D?.budgetCap??null;t.autoFitDeckForCap?.(e),$()}else n===`edit-team`?(Y(`tab`),T=w,E=!0,w=!1,C=`deck`,y=`hub`,$(),a(`deck_vault`),se(`deck`)):n===`return-briefing`?(Y(`click`),w=T,E=!1,y=`briefing`,$()):n===`launch-battle`||n===`retry-battle`?(Y(`click`),O=null,tt()):n===`back-to-hub`&&(Y(`tab`),w=!1,y=`hub`,$())})})},rt={open(e=`arena`){X(),Q.resetUiState(),u=!0,w=!1,E=!1,C=e,y=`hub`,O=null,c.hidden=!1,Y(`open`),$(),a(e===`deck`?`deck_vault`:`tide_arena`),se(e)},openDirectEncounter(e){X(),u=!0,w=!0,E=!1,D=e,O=null,y=`briefing`,c.hidden=!1,Y(`open`),$(),a(e.kind===`ocean_boss`?`ocean_bosses`:`tide_arena`)},close(){u&&(M(),X(),Q.resetUiState(),u=!1,c.hidden=!0,Y(`close`),t.onClose?.())},isOpen(){return u},refresh(){u&&y!==`battle`&&$()},destroy(){M(),X(),c.removeEventListener(`click`,Je),c.removeEventListener(`input`,Ye),c.removeEventListener(`keydown`,Xe),c.remove()}};return rt}export{Y as createBattleModal};