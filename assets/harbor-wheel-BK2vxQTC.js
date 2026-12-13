import{Ot as e,Qn as t,Va as n,d as r,f as i,l as a}from"./island-CYeSHEpV.js";import{C as o,T as s,ct as c,lt as l}from"./index-DkFlI0LH.js";var u=`tb_harbor_wheel_v1`,d=5,f=[200,350,550,800,1100,1500,1900,2300,2750,3200],p=[{index:0,id:`coin_small`,label:`0.5X COINS`,shortLabel:`0.5X C`,weight:24,fillHex:`#154754`,accentHex:`#84c5d2`,textHex:`#fff6e0`,coinMultiplier:.5,kind:`coins`},{index:1,id:`bait_pack`,label:`+3 SHRIMP BAIT`,shortLabel:`3 BAIT`,weight:14,fillHex:`#1d5e4a`,accentHex:`#7ef0b8`,textHex:`#fff6e0`,coinMultiplier:0,kind:`bait`},{index:2,id:`coin_even`,label:`1.0X COINS`,shortLabel:`1.0X C`,weight:20,fillHex:`#255868`,accentHex:`#c6e8f0`,textHex:`#fff6e0`,coinMultiplier:1,kind:`coins`},{index:3,id:`chest_key`,label:`+1 CHEST KEY`,shortLabel:`1 KEY`,weight:9,fillHex:`#6c3e18`,accentHex:`#ffe285`,textHex:`#fff6e0`,coinMultiplier:0,kind:`key`},{index:4,id:`coin_big`,label:`1.5X COINS`,shortLabel:`1.5X C`,weight:12,fillHex:`#1b5060`,accentHex:`#ffd770`,textHex:`#fff6e0`,coinMultiplier:1.5,kind:`coins`},{index:5,id:`double_next`,label:`2X NEXT SPIN`,shortLabel:`2X NEXT`,weight:7,fillHex:`#7b2a24`,accentHex:`#ffb57c`,textHex:`#fff6e0`,coinMultiplier:0,kind:`double_next`},{index:6,id:`coin_treasure`,label:`2.5X COINS`,shortLabel:`2.5X C`,weight:5,fillHex:`#8d5b16`,accentHex:`#fff0ad`,textHex:`#fff6e0`,coinMultiplier:2.5,kind:`coins`},{index:7,id:`enchant_stone`,label:`+1 RUNE STONE`,shortLabel:`1 RUNE`,weight:6,fillHex:`#2a4a6e`,accentHex:`#9fd8ff`,textHex:`#fff6e0`,coinMultiplier:0,kind:`stone`},{index:8,id:`vault_bonus`,label:`VAULT RAID`,shortLabel:`VAULT`,weight:2,fillHex:`#5c2d12`,accentHex:`#ffe875`,textHex:`#fff6e0`,coinMultiplier:2,kind:`vault_bonus`},{index:9,id:`captain_jackpot`,label:`5.0X CAPTAIN LOOT`,shortLabel:`5.0X C`,weight:1,fillHex:`#b37a18`,accentHex:`#fff9d6`,textHex:`#2c1708`,coinMultiplier:5,kind:`coins`}],m=new Map;function h(){if(typeof window<`u`)return window.__gameAudio}function g(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function _(e=new Date){return g(new Date(e.getTime()-864e5))}function v(){let e=g(),t=null;try{t=typeof window<`u`&&window.localStorage?window.localStorage.getItem(u):m.get(`tb_harbor_wheel_v1`)??null}catch{t=m.get(`tb_harbor_wheel_v1`)??null}if(t)try{let n=JSON.parse(t),r=n.dayKey===e;return{dayKey:e,freeUsedToday:r?!!n.freeUsedToday:!1,paidSpinsToday:r&&Number.isFinite(n.paidSpinsToday)?Math.max(0,Math.min(5,Math.floor(n.paidSpinsToday))):0,streakDays:Number.isFinite(n.streakDays)?Math.max(0,Math.floor(n.streakDays)):0,lastFreeDayKey:typeof n.lastFreeDayKey==`string`?n.lastFreeDayKey:null,doubleNextSpin:!!n.doubleNextSpin}}catch{}return{dayKey:e,freeUsedToday:!1,paidSpinsToday:0,streakDays:0,lastFreeDayKey:null,doubleNextSpin:!1}}function y(e){let t=JSON.stringify(e);m.set(u,t);try{typeof window<`u`&&window.localStorage&&window.localStorage.setItem(u,t)}catch{}}function b(e){return f[Math.max(1,Math.min(10,Math.floor(Number.isFinite(e)?e:1)))-1]??200}function x(e){return e>=7?100:e>=5?50:e>=3?25:0}function S(e){let t=v(),n=t.dayKey,r=_(),i=t.lastFreeDayKey===n||t.lastFreeDayKey===r?t.streakDays:0,a=t.freeUsedToday?i:Math.min(7,i+1);return{dayKey:n,freeAvailable:!t.freeUsedToday,paidSpinsToday:t.paidSpinsToday,paidSpinsRemaining:Math.max(0,5-t.paidSpinsToday),maxPaidSpins:5,streakDays:i,nextFreeStreakDay:a,streakBonusPct:x(a),doubleNextSpin:t.doubleNextSpin,wagerCoins:b(e)}}function C(e){let t=p.reduce((e,t)=>e+t.weight,0),n=e()*t;for(let e of p)if(n-=e.weight,n<0)return e;return p[0]}function w(e,t){let r=n(e.chests);r.chestKeys=Math.max(0,(r.chestKeys??0)+t),e.chests=r}function T(e,n){let r=t(e);r.baits.shrimp=Math.max(0,Math.floor(r.baits.shrimp??0)+n)}function E(t,n,r=Math.random){let i=e(t),a=b(i),u=v(),d=u.dayKey,f=_();if(n===`free`&&u.freeUsedToday)return{ok:!1,error:`Free daily spin already claimed today.`,mode:n,wagerCoins:0,sector:p[0],coinsAwarded:0,itemSummary:``,doubledByPrev:!1,streakBonusPct:0,streakBonusKey:!1,vaultResult:null};if(n===`paid`){if(u.paidSpinsToday>=5)return{ok:!1,error:`Daily paid spin limit reached (5/5).`,mode:n,wagerCoins:a,sector:p[0],coinsAwarded:0,itemSummary:``,doubledByPrev:!1,streakBonusPct:0,streakBonusKey:!1,vaultResult:null};if(t.coins<a)return{ok:!1,error:`Need ${a.toLocaleString(`en-US`)} Coins to spin.`,mode:n,wagerCoins:a,sector:p[0],coinsAwarded:0,itemSummary:``,doubledByPrev:!1,streakBonusPct:0,streakBonusKey:!1,vaultResult:null}}let m=null;n===`paid`&&(t.coins-=a,m=c(a,i,r),m.won&&m.wonCoins>0&&(t.coins+=m.wonCoins));let h=0,g=!1;if(n===`free`){let e=u.lastFreeDayKey===f?Math.min(7,u.streakDays+1):1;u.streakDays=e,u.lastFreeDayKey=d,u.freeUsedToday=!0,h=x(e),e>=7&&(g=!0,w(t,1))}else u.paidSpinsToday+=1;let S=u.doubleNextSpin,E=S?2:1;u.doubleNextSpin=!1;let D=C(r),O=a,k=0,A=``;switch(D.kind){case`coins`:{let e=Math.round(O*D.coinMultiplier*E);k=Math.round(e*(1+h/100)),t.coins+=k,A=`+${k.toLocaleString(`en-US`)} COINS`;break}case`bait`:{let e=3*E;T(t,e),A=`+${e} SHRIMP BAIT`;break}case`key`:{let e=+E;w(t,e),A=`+${e} CHEST ${e===1?`KEY`:`KEYS`}`;break}case`stone`:{let e=+E;s(t,e),A=`+${e} ENCHANT ${e===1?`STONE`:`STONES`}`;break}case`double_next`:{u.doubleNextSpin=!0;let e=Math.round(O*.25*E);k=e,t.coins+=e,A=`2X NEXT SPIN + ${e.toLocaleString(`en-US`)} C`;break}case`vault_bonus`:{let e=l(i),n=Math.max(Math.round(O*2),Math.round(e.poolCoins*.25))*E;k=Math.round(n*(1+h/100)),t.coins+=k,A=`VAULT RAID +${k.toLocaleString(`en-US`)} C`;break}}return g&&(A=`${A} + DAY 7 KEY`),y(u),o(t),{ok:!0,mode:n,wagerCoins:n===`paid`?a:0,sector:D,coinsAwarded:k,itemSummary:A,doubledByPrev:S,streakBonusPct:h,streakBonusKey:g,vaultResult:m}}var D=new URL(new URL(`card_wood_brass-_gla9ooa.webp`,import.meta.url).href,``+import.meta.url).href,O=new URL(new URL(`stat_plaque_brass-D1hJVd5i.webp`,import.meta.url).href,``+import.meta.url).href;function k(){if(typeof document>`u`||document.getElementById(`tb-harbor-wheel-styles`))return;let e=document.createElement(`style`);e.id=`tb-harbor-wheel-styles`,e.textContent=`
    .hw-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.65rem;
      color: #fff6e0;
    }
    .hw-stage {
      position: relative;
      width: min(244px, 66vw);
      height: min(244px, 66vw);
      display: grid;
      place-items: center;
      user-select: none;
    }
    .hw-canvas {
      position: relative;
      inset: auto;
      width: 100%;
      height: 100%;
      display: block;
    }
    .hw-clapper {
      position: absolute;
      top: -6px;
      left: 50%;
      width: 24px;
      height: 30px;
      margin-left: -12px;
      transform-origin: 50% 4px;
      pointer-events: none;
      filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.55));
    }
    .hw-meta-strip {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.42rem;
    }
    .hw-stat {
      box-sizing: border-box;
      padding: 10px 10px;
      text-align: center;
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
    }
    .hw-stat-label {
      display: block;
      font-size: 0.62rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #ffe285;
      text-shadow: 0 1.5px 0 rgba(12, 8, 4, 0.88);
    }
    .hw-stat-val {
      display: block;
      margin-top: 0.1rem;
      font-size: 0.82rem;
      font-weight: 950;
      font-variant-numeric: tabular-nums;
      color: #fff6e0;
      text-shadow: 0 1.5px 0 rgba(12, 8, 4, 0.88);
    }
    .hw-actions {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
    }
    .hw-btn {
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
    .hw-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }
    .hw-result {
      width: 100%;
      box-sizing: border-box;
      padding: 18px 20px;
      border: 1px solid transparent;
      border-radius: 0;
      clip-path: none;
      background: radial-gradient(circle at 50% 20%, #f8ecd4 0%, #e5cd9e 100%);
      background-clip: padding-box;
      border-image-source: url('${D}');
      border-image-slice: 46 42 46 42;
      border-image-width: 14px 13px;
      border-image-outset: 0;
      border-image-repeat: stretch;
      filter: drop-shadow(0 4px 8px rgba(4, 12, 18, 0.48));
      color: #2c1708;
      font-size: 0.82rem;
      font-weight: 950;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      text-align: center;
    }
    .hw-result.is-error {
      background: radial-gradient(circle at 50% 20%, #66231a 0%, #3a120d 100%);
      color: #ffe4c8;
      text-shadow: 0 1.5px 0 rgba(18, 6, 4, 0.9);
    }
    .hw-footnote {
      margin: 0;
      font-size: 0.7rem;
      color: #d6efe8;
      text-align: center;
      line-height: 1.3;
    }
  `,document.head.appendChild(e)}function A(e,t){let n=e.getContext(`2d`);if(!n)return;let r=Math.min(2,typeof window<`u`&&window.devicePixelRatio||1);(e.width!==290*r||e.height!==290*r)&&(e.width=290*r,e.height=290*r),n.save(),n.scale(r,r),n.clearRect(0,0,290,290);let i=Math.PI*2/p.length;n.translate(145,145),n.rotate(t);for(let e=0;e<p.length;e++){let t=e*i;n.save(),n.rotate(t),n.fillStyle=`#6e3f1b`,n.strokeStyle=`#2c1708`,n.lineWidth=2,n.fillRect(-5,-136,10,28),n.strokeRect(-5,-136,10,28),n.fillStyle=`#d9a03b`,n.fillRect(-6,-138,12,7),n.strokeRect(-6,-138,12,7),n.restore()}n.beginPath(),n.arc(0,0,122,0,Math.PI*2),n.fillStyle=`#5c3518`,n.fill(),n.lineWidth=3,n.strokeStyle=`#d9a03b`,n.stroke();for(let e=0;e<p.length;e++){let t=p[e],r=-Math.PI/2+e*i,a=r-.5*i,o=r+.5*i;n.beginPath(),n.moveTo(0,0),n.arc(0,0,114,a,o),n.closePath(),n.fillStyle=t.fillHex,n.fill(),n.lineWidth=2,n.strokeStyle=`#d9a03b`,n.stroke(),n.save(),n.rotate(r),n.fillStyle=t.textHex,n.font=`900 10px system-ui, -apple-system, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(t.shortLabel,114*.64,0,63.84),n.restore(),n.save(),n.rotate(a),n.fillStyle=`#ffe285`,n.strokeStyle=`#2c1708`,n.lineWidth=1.4,n.fillRect(115.5,-2.5,5,5),n.strokeRect(115.5,-2.5,5,5),n.restore()}n.beginPath(),n.arc(0,0,26,0,Math.PI*2),n.fillStyle=`#d9a03b`,n.fill(),n.lineWidth=3,n.strokeStyle=`#2c1708`,n.stroke(),n.beginPath(),n.arc(0,0,17,0,Math.PI*2),n.fillStyle=`#5c3518`,n.fill(),n.lineWidth=2,n.strokeStyle=`#ffe285`,n.stroke(),n.restore()}function j(t){k();let{container:n,progress:o,onCommit:s,onVaultUpdated:c}=t,l=S(e(o)),u=!1,d=0,f=l.doubleNextSpin?`2X NEXT SPIN ACTIVE! SPIN NOW FOR DOUBLE REWARDS.`:`SPIN THE HELM FOR COINS, BAIT, KEYS, OR RUNE STONES.`,m=!1,g=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,_=document.createElement(`div`);_.className=`hw-wrap`,_.dataset.harborWheel=`true`,_.innerHTML=`
    <div class="hw-meta-strip">
      <div class="hw-stat">
        <span class="hw-stat-label">DAILY STREAK</span>
        <span class="hw-stat-val" data-hw-streak>DAY ${l.nextFreeStreakDay} (${l.streakBonusPct>0?`+${l.streakBonusPct}%`:`BASE`})</span>
      </div>
      <div class="hw-stat">
        <span class="hw-stat-label">PAID SPINS</span>
        <span class="hw-stat-val" data-hw-paid>${l.paidSpinsRemaining}/${l.maxPaidSpins} LEFT</span>
      </div>
      <div class="hw-stat">
        <span class="hw-stat-label">NEXT MULTI</span>
        <span class="hw-stat-val" data-hw-mult>${l.doubleNextSpin?`2X ACTIVE`:`1X`}</span>
      </div>
    </div>

    <div class="hw-stage">
      <canvas class="hw-canvas" width="290" height="290" aria-label="Captain's Harbor Wheel"></canvas>
      <div class="hw-clapper" data-hw-clapper aria-hidden="true">
        <svg width="24" height="30" viewBox="0 0 24 30" fill="none">
          <polygon points="12,29 2,4 22,4" fill="#ffe285" stroke="#2c1708" stroke-width="2.5"/>
          <rect x="8" y="1" width="8" height="6" fill="#d9a03b" stroke="#2c1708" stroke-width="2"/>
        </svg>
      </div>
    </div>

    <div class="hw-result" data-hw-result role="status" aria-live="polite">${f}</div>

    <div class="hw-actions">
      <button type="button" class="hw-btn hs-btn-emerald" data-hw-spin="free">
        ${l.freeAvailable?`FREE DAILY SPIN`:`FREE SPIN USED`}
      </button>
      <button type="button" class="hw-btn hs-btn-gold" data-hw-spin="paid">
        SPIN (${l.wagerCoins.toLocaleString(`en-US`)} C)
      </button>
    </div>

    <p class="hw-footnote">
      100% fair odds. 3% of every paid spin feeds The Sunken Vault. Streak boosts on Day 3, 5, and 7.
    </p>
  `,n.replaceChildren(_);let v=_.querySelector(`.hw-canvas`),y=_.querySelector(`[data-hw-clapper]`),b=_.querySelector(`[data-hw-result]`),x=_.querySelector(`[data-hw-streak]`),C=_.querySelector(`[data-hw-paid]`),w=_.querySelector(`[data-hw-mult]`),T=_.querySelector(`[data-hw-spin="free"]`),D=_.querySelector(`[data-hw-spin="paid"]`),O=()=>{l=S(e(o)),x.textContent=`DAY ${l.nextFreeStreakDay} (${l.streakBonusPct>0?`+${l.streakBonusPct}%`:`BASE`})`,C.textContent=`${l.paidSpinsRemaining}/${l.maxPaidSpins} LEFT`,w.textContent=l.doubleNextSpin?`2X ACTIVE`:`1X`,T.textContent=l.freeAvailable?`FREE DAILY SPIN`:`FREE SPIN USED`,T.disabled=u||!l.freeAvailable,D.textContent=l.paidSpinsRemaining>0?`SPIN (${l.wagerCoins.toLocaleString(`en-US`)} C)`:`DAILY LIMIT (5/5)`,D.disabled=u||l.paidSpinsRemaining<=0||o.coins<l.wagerCoins,b.textContent=f,b.classList.toggle(`is-error`,m)};A(v,d),O();let j=(e,t)=>{u=!1;let n=e.vaultResult?.won?e.vaultResult.wonCoins:0;n>0?(f=`${e.itemSummary} + SUNKEN VAULT +${n.toLocaleString(`en-US`)} C!`,h()?.playGoldenFrenzy?.(),a(t,8)):(f=e.doubledByPrev?`2X BOOSTED! ${e.itemSummary}`:`LANDED ON ${e.sector.label}: ${e.itemSummary}`,e.coinsAwarded>0?(h()?.playCoinSale?.(e.coinsAwarded>=e.wagerCoins*2),a(t,6)):h()?.playUpgradeChime?.()),m=!1,i(b),c?.(n>0?n:void 0),s(f),O()},M=(e,t)=>{if(u)return;r(t);let n=E(o,e);if(!n.ok){f=n.error??`Cannot spin right now.`,m=!0,O();return}let i=Math.PI*2/p.length,a=-n.sector.index*i,s=(Math.random()-.5)*i*.45;if(g()){d=a+s,A(v,d),j(n,t);return}u=!0,m=!1,f=e===`free`?`SPINNING FREE DAILY HELM...`:`SPINNING CAPTAIN HELM...`,O();let c=d,l=(c%(Math.PI*2)+Math.PI*2)%(Math.PI*2),_=((a+s)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-l;_<=0&&(_+=Math.PI*2);let b=(4+Math.floor(Math.random()*2))*Math.PI*2+_,x=performance.now(),S=Math.floor(c/i),C=e=>{if(!v.isConnected){u=!1;return}let r=Math.min(1,(e-x)/2850),a=1-(1-r)**4;d=c+b*a,A(v,d);let o=Math.floor(d/i);if(o!==S){S=o;let e=1-r;h()?.playReelClick?.(Math.max(.1,e*.7));let t=-Math.min(28,10+e*18);y.style.transform=`rotate(${t.toFixed(1)}deg)`,window.setTimeout(()=>{y.isConnected&&(y.style.transform=`rotate(0deg)`)},65)}r<1?requestAnimationFrame(C):(y.style.transform=`rotate(0deg)`,j(n,t))};requestAnimationFrame(C)};T.addEventListener(`click`,()=>M(`free`,T)),D.addEventListener(`click`,()=>M(`paid`,D))}export{d as HARBOR_WHEEL_MAX_PAID_SPINS_PER_DAY,p as HARBOR_WHEEL_SECTORS,u as HARBOR_WHEEL_STORAGE_KEY,E as executeHarborWheelSpin,x as getDailyStreakBonusPct,S as getHarborWheelStatus,b as getHarborWheelWager,j as renderHarborWheelView};