import{Ot as e,d as t,f as n,l as r}from"./island-BaghBPR9.js";import{C as i,ct as a,ut as o}from"./index-BcCk6G9L.js";var s=`tb_harbor_plinko_v1`,c=8,l=1,u=5,d=[{id:`calm`,label:`CALM`,rangeLabel:`0.5X TO 3X`,multipliers:[3,1.8,1.25,.85,.5,.85,1.25,1.8,3],theoreticalRtp:235/256},{id:`swell`,label:`SWELL`,rangeLabel:`0.2X TO 8X`,multipliers:[8,3.4,1.5,.6,.2,.6,1.5,3.4,8],theoreticalRtp:.9203125},{id:`abyssal`,label:`ABYSSAL`,rangeLabel:`0X TO 25X`,multipliers:[25,5.3,1.4,.2,0,.2,1.4,5.3,25],theoreticalRtp:.9203125}],f={calm:d[0],swell:d[1],abyssal:d[2]},p=new Map;function m(){if(typeof window<`u`)return window.__gameAudio}function h(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function g(e,t){let n=Math.max(1,Math.min(t,Math.floor(e)));return n>=1e3?Math.max(100,Math.floor(n/50)*50):n>=100?Math.max(10,Math.floor(n/10)*10):n>=20?Math.max(5,Math.floor(n/5)*5):n}function _(e){let t=o(e);return Math.max(100,Math.floor(t*.5))}function v(e){let t=o(e),n=Math.max(2,Math.floor(t*.02)),r=n,i=Math.min(r,Math.max(1,g(n*.5,r)));return[{id:`low`,label:`LIGHT`,coinsPerBall:Math.min(i,Math.max(1,g(n*.25,i)))},{id:`mid`,label:`STEADY`,coinsPerBall:i},{id:`high`,label:`HEAVY`,coinsPerBall:r}]}function y(){let e=h(),t=null;try{t=typeof window<`u`&&window.localStorage?window.localStorage.getItem(s):p.get(`tb_harbor_plinko_v1`)??null}catch{t=p.get(`tb_harbor_plinko_v1`)??null}if(t)try{let n=JSON.parse(t),r=n.dayKey===e;return{dayKey:e,wageredToday:r&&Number.isFinite(n.wageredToday)?Math.max(0,Math.floor(n.wageredToday)):0,dropsToday:r&&Number.isFinite(n.dropsToday)?Math.max(0,Math.floor(n.dropsToday)):0}}catch{}return{dayKey:e,wageredToday:0,dropsToday:0}}function b(e){let t=JSON.stringify(e);p.set(s,t);try{typeof window<`u`&&window.localStorage&&window.localStorage.setItem(s,t)}catch{}}function x(e){let t=y(),n=_(e);return{dayKey:t.dayKey,wageredToday:t.wageredToday,dailyWagerCap:n,remainingDailyCap:Math.max(0,n-t.wageredToday),dropsToday:t.dropsToday,stakeOptions:v(e)}}function S(t,n,r,o,s=Math.random){let c=e(t),l=_(c),u=v(c),d=u[u.length-1]?.coinsPerBall??10,p=y(),m=Math.max(1,Math.min(5,Math.floor(Number.isFinite(r)?r:1))),h=Math.floor(Number.isFinite(o)?o:0),g=m*h;if(h<=0||h>d)return{ok:!1,error:`Ball stake must be between 1 and ${d.toLocaleString(`en-US`)} C.`,volatility:n,ballCount:m,stakePerBall:h,totalWagerCoins:g,totalPayoutCoins:0,balls:[],vaultResult:null};if(p.wageredToday+g>l){let e=Math.max(0,l-p.wageredToday);return{ok:!1,error:e<=0?`Daily pegboard wager cap reached.`:`Exceeds daily cap (${e.toLocaleString(`en-US`)} C left today).`,volatility:n,ballCount:m,stakePerBall:h,totalWagerCoins:g,totalPayoutCoins:0,balls:[],vaultResult:null}}if(t.coins<g)return{ok:!1,error:`Need ${g.toLocaleString(`en-US`)} Coins to drop ${m} ${m===1?`ball`:`balls`}.`,volatility:n,ballCount:m,stakePerBall:h,totalWagerCoins:g,totalPayoutCoins:0,balls:[],vaultResult:null};t.coins-=g;let x=a(g,c,s);x.won&&x.wonCoins>0&&(t.coins+=x.wonCoins);let S=f[n]??f.calm,C=[],w=0;for(let e=0;e<m;e++){let e=[],t=0;for(let n=0;n<8;n++){let n=s()<.5?0:1;e.push(n),t+=n}let n=S.multipliers[t]??0,r=Math.round(h*n);w+=r,C.push({directions:e,slotIndex:t,multiplier:n,payoutCoins:r})}return t.coins+=w,p.wageredToday+=g,p.dropsToday+=1,b(p),i(t),{ok:!0,volatility:S.id,ballCount:m,stakePerBall:h,totalWagerCoins:g,totalPayoutCoins:w,balls:C,vaultResult:x}}var C=340,w=266,T=18,E=44,D=22.5,O=228,k=30,A=34;function j(e,t){return{x:C/2+(t-e/2)*A,y:E+e*D}}function M(e){return C/2+(e-4)*A}function N(e){return e>=8?{fill:`#b37a18`,text:`#241205`,border:`#fff2a6`}:e>=2.5?{fill:`#8c5916`,text:`#fff6e0`,border:`#ffe285`}:e>=1.2?{fill:`#1d5e4a`,text:`#fff6e0`,border:`#7ef0b8`}:e>=.5?{fill:`#174857`,text:`#e9f6f8`,border:`#76b5c4`}:{fill:`#4f1e18`,text:`#ffd8c4`,border:`#b8503c`}}function P(e){return e===0?`0X`:`${e}X`}function F(e,t,n,r,i,a){let o=e.getContext(`2d`);if(!o)return;let s=Math.min(2,typeof window<`u`&&window.devicePixelRatio||1);(e.width!==C*s||e.height!==w*s)&&(e.width=C*s,e.height=w*s),o.save(),o.scale(s,s),o.clearRect(0,0,C,w);let c=o.createLinearGradient(0,0,0,w);c.addColorStop(0,`#4a2b14`),c.addColorStop(.5,`#3b210e`),c.addColorStop(1,`#2a1609`),o.fillStyle=c,o.fillRect(0,0,C,w),o.strokeStyle=`rgba(20, 10, 4, 0.42)`,o.lineWidth=1.2;for(let e=32;e<w;e+=34)o.beginPath(),o.moveTo(4,e),o.lineTo(336,e),o.stroke();o.strokeStyle=`#d9a03b`,o.lineWidth=3,o.strokeRect(1.5,1.5,337,263),o.strokeStyle=`#6e4214`,o.lineWidth=1,o.strokeRect(5.5,5.5,329,255);for(let[e,t]of[[10,10],[330,10],[10,256],[330,256]])o.fillStyle=`#d9a03b`,o.fillRect(e-3,t-3,6,6),o.strokeStyle=`#241205`,o.lineWidth=1,o.strokeRect(e-3,t-3,6,6);o.fillStyle=`#7a4b1b`,o.strokeStyle=`#ffe285`,o.lineWidth=1.6,o.fillRect(C/2-14,4,28,12),o.strokeRect(C/2-14,4,28,12);for(let e=0;e<8;e++)for(let t=0;t<=e;t++){let{x:r,y:i}=j(e,t),s=`${e}:${t}`,c=n.get(s)??0,l=c>0?Math.max(0,1-(a-c)/280):0;l>0&&(o.fillStyle=`rgba(255, 226, 133, ${(l*.55).toFixed(3)})`,o.beginPath(),o.arc(r,i,7.5+l*3,0,Math.PI*2),o.fill()),o.beginPath(),o.arc(r,i,4.2,0,Math.PI*2),o.fillStyle=l>0?`#fff2b0`:`#d9a03b`,o.fill(),o.lineWidth=1.5,o.strokeStyle=`#241205`,o.stroke(),o.fillStyle=`#fff8d6`,o.fillRect(r-1.4,i-2,1.8,1.8)}for(let e=0;e<=8;e++){let n=M(e),i=t.multipliers[e]??0,s=N(i),c=r.get(e)??0,l=c>0?Math.max(0,1-(a-c)/650):0,u=l>0?Math.sin(l*Math.PI)*3:0,d=n-15,f=O+u;o.fillStyle=l>.2?`#f6d674`:s.fill,o.fillRect(d,f,30,k),o.lineWidth=l>.2?2.2:1.5,o.strokeStyle=l>.2?`#fff9d6`:s.border,o.strokeRect(d,f,30,k),o.fillStyle=l>.2?`#241205`:s.text,o.font=`900 9.5px system-ui, -apple-system, sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(P(i),n,f+k/2+.5)}for(let e of i){o.beginPath(),o.arc(e.x,e.y,6,0,Math.PI*2);let t=o.createRadialGradient(e.x-2,e.y-2,1,e.x,e.y,6);t.addColorStop(0,`#fff9d6`),t.addColorStop(.5,`#e8ae40`),t.addColorStop(1,`#7a4b14`),o.fillStyle=t,o.fill(),o.lineWidth=1.5,o.strokeStyle=`#241205`,o.stroke()}o.restore()}function I(e,t,n){let r=Math.max(0,t/n),i=Math.floor(r),a=Math.min(1,r-i);if(i>=9)return{x:M(e.slotIndex),y:223,rowHit:8,finished:!0};if(i===0){let e=C/2,t=T,n=j(0,0);return{x:e+(n.x-e)*a,y:t+(n.y-7-t)*(a*a),rowHit:a>=.92?0:-1,finished:!1}}let o=i-1,s=0;for(let t=0;t<o;t++)s+=e.directions[t];let c=s+e.directions[o],l=j(o,s),u=i<8?j(i,c):{x:M(e.slotIndex),y:224};return{x:l.x+(u.x-l.x)*a,y:l.y-6+(u.y-6-(l.y-6))*a+-Math.sin(a*Math.PI)*9,rowHit:a>=.92?i:o,finished:!1}}function L(i){let{container:a,progress:o,onCommit:s,onVaultUpdated:c}=i,l=`calm`,u=3,p=1,h=!1,g=0,_=`CHOOSE VOLATILITY, BALLS (1 TO 5), AND DROP BRASS BALLS INTO THE BUCKETS.`,v=`default`,y=new Map,b=new Map,T=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,E=()=>{g&&=(cancelAnimationFrame(g),0)},D=()=>{let i=x(e(o)),O=f[l],k=i.stakeOptions;p>=k.length&&(p=k.length-1);let A=k[p]??k[0],j=A.coinsPerBall*u,M=o.coins>=j,N=j<=i.remainingDailyCap,L=document.createElement(`div`);L.className=`hp-wrap`,L.dataset.harborPlinko=`true`,L.innerHTML=`
      <div class="hp-meta-strip">
        <div class="hp-stat">
          <span class="hp-stat-label">DAILY CAP LEFT</span>
          <span class="hp-stat-val">${i.remainingDailyCap.toLocaleString(`en-US`)} C</span>
        </div>
        <div class="hp-stat">
          <span class="hp-stat-label">DROP COST</span>
          <span class="hp-stat-val">${j.toLocaleString(`en-US`)} C</span>
        </div>
        <div class="hp-stat">
          <span class="hp-stat-label">WALLET</span>
          <span class="hp-stat-val">${o.coins.toLocaleString(`en-US`)} C</span>
        </div>
      </div>

      <div class="hp-vol-row" role="group" aria-label="Select volatility">
        ${d.map(e=>`
            <button
              type="button"
              class="hp-vol-btn ${e.id===l?`hs-btn-gold is-selected`:`hs-btn-blue`}"
              data-hp-vol="${e.id}"
              aria-pressed="${e.id===l}"
              ${h?`disabled`:``}
            >
              <strong>${e.label}</strong>
              <span>${e.rangeLabel}</span>
            </button>
          `).join(``)}
      </div>

      <div class="hp-board-shell">
        <canvas class="hp-canvas" width="${C}" height="${w}" aria-label="Pirate's Pegboard"></canvas>
      </div>

      <div class="hp-status${v===`win`?` is-win`:v===`error`?` is-error`:``}" role="status" aria-live="polite">
        ${_}
      </div>

      <div class="hp-controls">
        <div class="hp-control-group">
          <span class="hp-control-label">BRASS BALLS</span>
          <div class="hp-ball-row" role="group" aria-label="Number of balls">
            ${[1,2,3,4,5].map(e=>`
                  <button
                    type="button"
                    class="hp-mini-btn ${e===u?`hs-btn-gold is-selected`:`hs-btn-blue`}"
                    data-hp-balls="${e}"
                    aria-pressed="${e===u}"
                    ${h?`disabled`:``}
                  >${e}</button>
                `).join(``)}
          </div>
        </div>

        <div class="hp-control-group">
          <span class="hp-control-label">STAKE PER BALL</span>
          <div class="hp-stake-row" role="group" aria-label="Stake per ball">
            ${k.map((e,t)=>`
                  <button
                    type="button"
                    class="hp-mini-btn ${t===p?`hs-btn-gold is-selected`:`hs-btn-blue`}"
                    data-hp-stake-idx="${t}"
                    aria-pressed="${t===p}"
                    ${h?`disabled`:``}
                  >${e.coinsPerBall.toLocaleString(`en-US`)} C</button>
                `).join(``)}
          </div>
        </div>
      </div>

      <button
        type="button"
        class="hp-drop-btn hs-btn-emerald"
        data-hp-drop
        ${h||!M||!N?`disabled`:``}
      >
        ${N?`DROP ${u} ${u===1?`BALL`:`BALLS`} (${j.toLocaleString(`en-US`)} C)`:`DAILY WAGER CAP REACHED`}
      </button>

      <p class="hp-footnote">
        3% OF EVERY DROP FEEDS THE SUNKEN VAULT. ~92% RTP FAIR BINOMIAL PEGBOARD.
      </p>
    `,a.replaceChildren(L);let R=L.querySelector(`.hp-canvas`);R&&F(R,O,y,b,[],performance.now()),L.querySelectorAll(`[data-hp-vol]`).forEach(e=>{e.addEventListener(`click`,()=>{if(h)return;let t=e.dataset.hpVol;t&&t!==l&&(l=t,y.clear(),b.clear(),m()?.playClick?.(),D())})}),L.querySelectorAll(`[data-hp-balls]`).forEach(e=>{e.addEventListener(`click`,()=>{if(h)return;let t=Number(e.dataset.hpBalls);Number.isInteger(t)&&t!==u&&(u=t,m()?.playClick?.(),D())})}),L.querySelectorAll(`[data-hp-stake-idx]`).forEach(e=>{e.addEventListener(`click`,()=>{if(h)return;let t=Number(e.dataset.hpStakeIdx);Number.isInteger(t)&&t!==p&&(p=t,m()?.playClick?.(),D())})}),L.querySelector(`[data-hp-drop]`)?.addEventListener(`click`,e=>{if(h)return;let i=e.currentTarget;t(i);let d=S(o,l,u,A.coinsPerBall);if(!d.ok){_=(d.error??`CANNOT DROP BALLS.`).toUpperCase(),v=`error`,D();return}d.vaultResult&&c?.(d.vaultResult.won?d.vaultResult.wonCoins:void 0);let f=d.balls.map(e=>P(e.multiplier)).join(` + `),p=d.vaultResult?.won&&d.vaultResult.wonCoins>0?` + VAULT JACKPOT ${d.vaultResult.wonCoins.toLocaleString(`en-US`)} C!`:``,x=()=>{h=!1;let e=d.totalPayoutCoins>=d.totalWagerCoins;_=`LANDED ${f} = +${d.totalPayoutCoins.toLocaleString(`en-US`)} COINS!${p}`,v=e||(d.vaultResult?.won??!1)?`win`:`default`,d.vaultResult?.won?(m()?.playGoldenFrenzy?.(),r(i,8)):d.totalPayoutCoins>=d.totalWagerCoins*2?(m()?.playGoldenFrenzy?.(),r(i,7)):d.totalPayoutCoins>0&&(m()?.playCoinSale?.(e),r(i,e?5:3)),s(_),D();let t=a.querySelector(`.hp-board-shell`);t&&e&&n(t)};if(T()||!R){b.clear();let e=performance.now();for(let t of d.balls)b.set(t.slotIndex,e);x();return}h=!0,L.querySelectorAll(`button`).forEach(e=>{e.disabled=!0});let C=d.balls.map((e,t)=>({result:e,startDelayMs:t*140,lastRowSound:-1,landed:!1})),w=performance.now();E();let k=e=>{if(!R.isConnected){E(),h=!1;return}let t=[],n=!0;for(let r of C){let i=e-w-r.startDelayMs;if(i<0){n=!1;continue}let a=I(r.result,i,130);if(t.push({x:a.x,y:a.y}),a.rowHit>r.lastRowSound&&a.rowHit<8){r.lastRowSound=a.rowHit;let t=0;for(let e=0;e<a.rowHit;e++)t+=r.result.directions[e];y.set(`${a.rowHit}:${t}`,e);let n=Math.min(1,.12+a.rowHit/7*.88);m()?.playReelClick?.(n)}a.finished?r.landed||(r.landed=!0,b.set(r.result.slotIndex,e),r.result.multiplier>=3?m()?.playComboStep?.(8):r.result.multiplier>=1&&m()?.playComboStep?.(3)):n=!1}F(R,O,y,b,t,e),n?(g=0,window.setTimeout(()=>{x()},260)):g=requestAnimationFrame(k)};g=requestAnimationFrame(k)})};D()}export{u as HARBOR_PLINKO_MAX_BALLS,l as HARBOR_PLINKO_MIN_BALLS,c as HARBOR_PLINKO_ROWS,s as HARBOR_PLINKO_STORAGE_KEY,d as PLINKO_VOLATILITIES,f as PLINKO_VOLATILITY_BY_ID,S as executeHarborPlinkoDrop,_ as getHarborPlinkoDailyCap,v as getHarborPlinkoStakeOptions,x as getHarborPlinkoStatus,L as renderHarborPlinkoView};