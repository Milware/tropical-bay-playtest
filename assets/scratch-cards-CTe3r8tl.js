import{Ot as e,Qn as t,Va as n,d as r,f as i,l as a}from"./island-CYeSHEpV.js";import{C as o,T as s,ct as c}from"./index-DkFlI0LH.js";var l=`tb_scratch_maps_v1`,u=5,d=[150,260,420,650,950,1300,1700,2100,2550,3e3],f=[{id:`anchor`,label:`ANCHOR`,payoutText:`1.2X C`,coinMultiplier:1.2,kind:`coins`,accentHex:`#255868`},{id:`compass`,label:`COMPASS`,payoutText:`1.8X C`,coinMultiplier:1.8,kind:`coins`,accentHex:`#1d5e4a`},{id:`bait`,label:`SHRIMP BAIT`,payoutText:`+4 BAIT`,coinMultiplier:0,kind:`bait`,accentHex:`#236b52`},{id:`key`,label:`CHEST KEY`,payoutText:`+1 KEY`,coinMultiplier:0,kind:`key`,accentHex:`#8c5916`},{id:`rune`,label:`RUNE STONE`,payoutText:`+1 RUNE`,coinMultiplier:0,kind:`stone`,accentHex:`#2b4d78`},{id:`doubloon`,label:`DOUBLOON`,payoutText:`3.0X C`,coinMultiplier:3,kind:`coins`,accentHex:`#b37a18`},{id:`crown`,label:`CAPTAIN CROWN`,payoutText:`10X C`,coinMultiplier:10,kind:`coins`,accentHex:`#8f261c`}],p=Object.fromEntries(f.map(e=>[e.id,e])),m=[{symbol:null,weight:45},{symbol:`anchor`,weight:22},{symbol:`compass`,weight:14},{symbol:`bait`,weight:6},{symbol:`key`,weight:4},{symbol:`rune`,weight:3},{symbol:`doubloon`,weight:4.5},{symbol:`crown`,weight:1.5}],h=new Map;function g(){if(typeof window<`u`)return window.__gameAudio}function _(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function v(e){return d[Math.max(1,Math.min(10,Math.floor(Number.isFinite(e)?e:1)))-1]??150}function y(){let e=_(),t=null;try{t=typeof window<`u`&&window.localStorage?window.localStorage.getItem(l):h.get(`tb_scratch_maps_v1`)??null}catch{t=h.get(`tb_scratch_maps_v1`)??null}if(t)try{let n=JSON.parse(t),r=n.dayKey===e,i=n.activeCard&&Array.isArray(n.activeCard.cells)&&n.activeCard.cells.length===9?n.activeCard:null;return{dayKey:e,cardsBoughtToday:r&&Number.isFinite(n.cardsBoughtToday)?Math.max(0,Math.min(5,Math.floor(n.cardsBoughtToday))):0,activeCard:i}}catch{}return{dayKey:e,cardsBoughtToday:0,activeCard:null}}function b(e){let t=JSON.stringify(e);h.set(l,t);try{typeof window<`u`&&window.localStorage&&window.localStorage.setItem(l,t)}catch{}}function x(e){let t=y();return{dayKey:t.dayKey,cardsBoughtToday:t.cardsBoughtToday,cardsRemaining:Math.max(0,5-t.cardsBoughtToday),maxCardsPerDay:5,priceCoins:v(e),activeCard:t.activeCard}}function S(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}return n}function C(e,t){let n=f.map(e=>e.id);if(e){let r=S(n.filter(t=>t!==e),t);return S([e,e,e,r[0],r[0],r[1],r[1],r[2],r[3]],t)}let r=S(n,t);return S([r[0],r[0],r[1],r[1],r[2],r[2],r[3],r[4],r[5]],t)}function w(e){let t=m.reduce((e,t)=>e+t.weight,0),n=e()*t;for(let e of m)if(n-=e.weight,n<0)return e.symbol;return null}function T(r,i=Math.random){let a=e(r),l=v(a),u=y();if(u.activeCard&&!u.activeCard.settled)return{ok:!0,card:u.activeCard};if(u.cardsBoughtToday>=5)return{ok:!1,error:`Daily map limit reached (5/5).`};if(r.coins<l)return{ok:!1,error:`Need ${l.toLocaleString(`en-US`)} Coins for a Scratch Map.`};r.coins-=l;let d=c(l,a,i);d.won&&d.wonCoins>0&&(r.coins+=d.wonCoins);let f=w(i),m=C(f,i),h=0,g=`NO 3-OF-A-KIND MATCH THIS TIME.`;if(f){let e=p[f];switch(e.kind){case`coins`:h=Math.round(l*e.coinMultiplier),r.coins+=h,g=`3X ${e.label}! +${h.toLocaleString(`en-US`)} COINS`;break;case`bait`:{let n=t(r);n.baits.shrimp=Math.max(0,Math.floor(n.baits.shrimp??0)+4),g=`3X ${e.label}! +4 SHRIMP BAIT`;break}case`key`:{let t=n(r.chests);t.chestKeys=Math.max(0,(t.chestKeys??0)+1),r.chests=t,g=`3X ${e.label}! +1 CHEST KEY`;break}case`stone`:s(r,1),g=`3X ${e.label}! +1 ENCHANT STONE`}}let _={cells:m,revealed:Array.from({length:9},()=>!1),winningSymbol:f,priceCoins:l,coinsAwarded:h,itemSummary:g,vaultWonCoins:d.won?d.wonCoins:0,settled:!1};return u.cardsBoughtToday+=1,u.activeCard=_,b(u),o(r),{ok:!0,card:_,vaultResult:d}}function E(e){switch(e){case`anchor`:return`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v14M8 8h8M6 13c0 3.5 2.7 6 6 6s6-2.5 6-6" stroke="#1d4958" stroke-width="2.4" stroke-linecap="square"/><circle cx="12" cy="4" r="2" fill="#d9a03b" stroke="#2c1708" stroke-width="1.5"/></svg>`;case`compass`:return`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,2 15,12 12,22 9,12" fill="#1d5e4a" stroke="#2c1708" stroke-width="1.6"/><polygon points="2,12 12,9 22,12 12,15" fill="#d9a03b" stroke="#2c1708" stroke-width="1.4"/></svg>`;case`bait`:return`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="4,12 14,6 20,12 14,18" fill="#237a5b" stroke="#2c1708" stroke-width="1.8"/><polygon points="18,12 22,8 22,16" fill="#7ef0b8" stroke="#2c1708" stroke-width="1.5"/></svg>`;case`key`:return`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="8" width="8" height="8" fill="#d9a03b" stroke="#2c1708" stroke-width="1.8"/><path d="M11 12h10M17 12v4M20 12v3" stroke="#2c1708" stroke-width="2.4" stroke-linecap="square"/></svg>`;case`rune`:return`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,2 20,12 12,22 4,12" fill="#2b5f9e" stroke="#2c1708" stroke-width="1.8"/><path d="M12 7v10M9 10l6 4" stroke="#cdeaff" stroke-width="2"/></svg>`;case`doubloon`:return`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,2 20,6 20,18 12,22 4,18 4,6" fill="#e5ab3a" stroke="#2c1708" stroke-width="1.8"/><path d="M9 12h6M12 9v6" stroke="#2c1708" stroke-width="2.2"/></svg>`;case`crown`:return`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="3,18 5,7 9,12 12,5 15,12 19,7 21,18" fill="#d9a03b" stroke="#2c1708" stroke-width="1.8"/><rect x="4" y="18" width="16" height="3" fill="#8f261c" stroke="#2c1708" stroke-width="1.5"/></svg>`}}var D=new URL(new URL(`card_wood_brass-_gla9ooa.webp`,import.meta.url).href,``+import.meta.url).href,O=new URL(new URL(`stat_plaque_brass-D1hJVd5i.webp`,import.meta.url).href,``+import.meta.url).href,k=new URL(new URL(`badge_ruby_seal-BRK6GCcP.webp`,import.meta.url).href,``+import.meta.url).href;function A(){return`<img class="sm-seal-img" src="${k}" alt="" aria-hidden="true" draggable="false" />`}function j(){if(typeof document>`u`||document.getElementById(`tb-scratch-map-styles`))return;let e=document.createElement(`style`);e.id=`tb-scratch-map-styles`,e.textContent=`
    .sm-wrap {
      display: flex;
      flex-direction: column;
      gap: 0.62rem;
      color: #fff6e0;
    }
    .sm-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .sm-tag {
      box-sizing: border-box;
      padding: 8px 14px;
      border: 1px solid transparent;
      border-radius: 0;
      clip-path: none;
      background: transparent;
      border-image-source: url('${O}');
      border-image-slice: 26 30 26 30 fill;
      border-image-width: 7px 11px;
      border-image-outset: 0;
      border-image-repeat: stretch;
      filter: drop-shadow(0 2px 4px rgba(4, 10, 14, 0.48));
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #ffe285;
      text-shadow: 0 1.5px 0 rgba(12, 8, 4, 0.88);
      font-variant-numeric: tabular-nums;
    }
    .sm-board {
      box-sizing: border-box;
      padding: 20px 18px;
      border: 1px solid transparent;
      border-radius: 0;
      clip-path: none;
      background: radial-gradient(circle at 50% 20%, #f8ecd4 0%, #ead3a6 78%, #dfc18a 100%);
      background-clip: padding-box;
      border-image-source: url('${D}');
      border-image-slice: 46 42 46 42;
      border-image-width: 14px 13px;
      border-image-outset: 0;
      border-image-repeat: stretch;
      box-shadow: inset 0 1px 0 rgba(255, 252, 236, 0.7);
      filter: drop-shadow(0 5px 10px rgba(6, 12, 18, 0.52));
      touch-action: none;
    }
    .sm-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.48rem;
    }
    .sm-cell {
      position: relative;
      box-sizing: border-box;
      min-height: 82px;
      padding: 10px 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.16rem;
      border: 1px solid transparent;
      border-radius: 0;
      clip-path: none;
      background: radial-gradient(circle at 50% 25%, #fff7e4 0%, #ecd4a7 100%);
      background-clip: padding-box;
      border-image-source: url('${D}');
      border-image-slice: 46 42 46 42;
      border-image-width: 10px 10px;
      border-image-outset: 0;
      border-image-repeat: stretch;
      color: #2c1708;
      cursor: pointer;
      user-select: none;
      transition: transform 0.12s ease;
    }
    .sm-cell.is-sealed {
      background: radial-gradient(circle at 50% 30%, #f5e2bc 0%, #dec08b 100%);
      color: #4a230b;
    }
    .sm-cell.is-winner {
      background: radial-gradient(circle at 50% 25%, #fff6c2 0%, #f2c453 100%);
      box-shadow: inset 0 0 12px rgba(217, 160, 59, 0.55);
    }
    .sm-seal-img {
      display: block;
      width: 44px;
      height: 44px;
      object-fit: contain;
      filter: drop-shadow(0 3px 4px rgba(34, 12, 6, 0.48));
      pointer-events: none;
    }
    .sm-cell-label {
      font-size: 0.62rem;
      font-weight: 950;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      text-align: center;
      line-height: 1.1;
    }
    .sm-cell-sub {
      font-size: 0.62rem;
      font-weight: 900;
      color: #7c4a12;
      text-transform: uppercase;
    }
    .sm-status {
      box-sizing: border-box;
      padding: 18px 20px;
      border: 1px solid transparent;
      border-radius: 0;
      clip-path: none;
      background: radial-gradient(circle at 50% 22%, #185164 0%, #0b2a36 74%, #071b24 100%);
      background-clip: padding-box;
      border-image-source: url('${D}');
      border-image-slice: 46 42 46 42;
      border-image-width: 14px 13px;
      border-image-outset: 0;
      border-image-repeat: stretch;
      filter: drop-shadow(0 4px 8px rgba(4, 12, 18, 0.48));
      color: #fff6e0;
      text-shadow: 0 1.5px 0 rgba(12, 8, 4, 0.88);
      font-size: 0.8rem;
      font-weight: 900;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      text-align: center;
    }
    .sm-status.is-win {
      background: radial-gradient(circle at 50% 20%, #f8ecd4 0%, #e5cd9e 100%);
      color: #2c1708;
      text-shadow: none;
    }
    .sm-actions {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
    }
    .sm-btn {
      min-height: 50px;
      padding: 12px 14px;
      border-radius: 0;
      clip-path: none;
      font-size: 0.8rem;
      font-weight: 950;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .sm-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }
    .sm-legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.36rem;
      font-size: 0.65rem;
      font-weight: 850;
      color: #fff6e0;
      text-transform: uppercase;
    }
    .sm-legend span {
      box-sizing: border-box;
      padding: 6px 10px;
      border: 1px solid transparent;
      border-radius: 0;
      background: transparent;
      border-image-source: url('${O}');
      border-image-slice: 26 30 26 30 fill;
      border-image-width: 6px 9px;
      border-image-outset: 0;
      border-image-repeat: stretch;
      text-shadow: 0 1px 0 rgba(12, 8, 4, 0.88);
    }
    @media (prefers-reduced-motion: reduce) {
      .sm-cell {
        transition: none;
      }
    }
  `,document.head.appendChild(e)}function M(t){j();let{container:n,progress:o,onCommit:s,onVaultUpdated:c}=t,l=!1,u=``,d=()=>{let t=x(e(o)),f=t.activeCard,m=!!(f&&f.revealed.every(Boolean)),h=u||`BUY A MAP AND SCRATCH 9 WAX SEALS. MATCH 3 SYMBOLS TO WIN!`,_=!1;!u&&f&&(m?(h=f.vaultWonCoins>0?`${f.itemSummary} + SUNKEN VAULT +${f.vaultWonCoins.toLocaleString(`en-US`)} C!`:f.itemSummary,_=!!(f.winningSymbol||f.vaultWonCoins>0)):h=`SCRATCH OR TAP SEALS (${f.revealed.filter(e=>!e).length} LEFT). MATCH 3 TO WIN!`);let v=document.createElement(`div`);v.className=`sm-wrap`,v.dataset.scratchMap=`true`,v.innerHTML=`
      <div class="sm-top-bar">
        <span class="sm-tag">MAPS TODAY: ${t.cardsRemaining}/${t.maxCardsPerDay} LEFT</span>
        <span class="sm-tag">PRICE: ${t.priceCoins.toLocaleString(`en-US`)} C</span>
      </div>

      <div class="sm-board" data-sm-board>
        <div class="sm-grid">
          ${Array.from({length:9},(e,t)=>{if(!f)return`
                <button type="button" class="sm-cell is-sealed" disabled>
                  ${A()}
                  <span class="sm-cell-label">SEAL ${t+1}</span>
                </button>
              `;if(!f.revealed[t])return`
                <button type="button" class="sm-cell is-sealed" data-sm-cell="${t}" aria-label="Scratch seal ${t+1}">
                  ${A()}
                  <span class="sm-cell-label">SCRATCH</span>
                </button>
              `;let n=f.cells[t],r=p[n];return`
              <button type="button" class="sm-cell${m&&f.winningSymbol===n?` is-winner`:``}" data-sm-cell="${t}" disabled>
                ${E(n)}
                <span class="sm-cell-label">${r.label}</span>
                <span class="sm-cell-sub">${r.payoutText}</span>
              </button>
            `}).join(``)}
        </div>
      </div>

      <div class="sm-status${_?` is-win`:``}" role="status" aria-live="polite">${h}</div>

      <div class="sm-actions">
        <button
          type="button"
          class="sm-btn hs-btn-gold"
          data-sm-buy
          ${f&&!m||t.cardsRemaining<=0||o.coins<t.priceCoins?`disabled`:``}
        >
          ${t.cardsRemaining<=0?`DAILY LIMIT (5/5)`:`BUY MAP (${t.priceCoins.toLocaleString(`en-US`)} C)`}
        </button>
        <button
          type="button"
          class="sm-btn hs-btn-blue"
          data-sm-reveal-all
          ${!f||m?`disabled`:``}
        >
          REVEAL ALL
        </button>
      </div>

      <div class="sm-legend">
        <span>3X ANCHOR 1.2X</span>
        <span>3X COMPASS 1.8X</span>
        <span>3X DOUBLOON 3X</span>
        <span>3X CROWN 10X</span>
        <span>BAIT / KEY / RUNE</span>
      </div>
    `,n.replaceChildren(v);let S=(e,t)=>{if(e.activeCard&&e.activeCard.revealed.every(Boolean)&&!e.activeCard.settled){e.activeCard.settled=!0,b(e);let n=e.activeCard;n.vaultWonCoins>0?(g()?.playGoldenFrenzy?.(),a(t,8),c?.(n.vaultWonCoins)):n.coinsAwarded>0?(g()?.playCoinSale?.(n.coinsAwarded>=n.priceCoins*2),a(t,6)):n.winningSymbol&&g()?.playUpgradeChime?.(),s(n.itemSummary)}},C=(e,t)=>{let n=y();n.activeCard&&!n.activeCard.revealed[e]&&(n.activeCard.revealed[e]=!0,b(n),g()?.playReelClick?.(.35),S(n,t),d())},w=v.querySelector(`[data-sm-board]`);if(w){w.addEventListener(`pointerdown`,e=>{l=!0;let t=e.target?.closest(`[data-sm-cell]`);if(t&&!t.disabled){let e=Number(t.dataset.smCell);Number.isInteger(e)&&C(e,t)}}),w.addEventListener(`pointermove`,e=>{if(!l)return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`[data-sm-cell]`);if(t&&!t.disabled){let e=Number(t.dataset.smCell);Number.isInteger(e)&&C(e,t)}});let e=()=>{l=!1};w.addEventListener(`pointerup`,e),w.addEventListener(`pointercancel`,e),w.addEventListener(`pointerleave`,e)}v.querySelector(`[data-sm-buy]`)?.addEventListener(`click`,e=>{let t=e.currentTarget;r(t);let a=T(o);if(!a.ok){u=a.error??`Cannot buy Scratch Map.`,d();return}u=``,g()?.playClick?.(),c?.(a.vaultResult?.won?a.vaultResult.wonCoins:void 0),s(`Bought Captain Scratch Map`),d();let l=n.querySelector(`[data-sm-board]`);l&&i(l)}),v.querySelector(`[data-sm-reveal-all]`)?.addEventListener(`click`,e=>{let t=e.currentTarget;r(t);let n=y();n.activeCard&&(n.activeCard.revealed=n.activeCard.revealed.map(()=>!0),b(n),S(n,t),d())})};d()}export{u as SCRATCH_MAP_MAX_PER_DAY,l as SCRATCH_MAP_STORAGE_KEY,f as SCRATCH_SYMBOLS,p as SCRATCH_SYMBOL_BY_ID,T as buyScratchMap,v as getScratchMapPrice,x as getScratchMapStatus,M as renderScratchMapView};