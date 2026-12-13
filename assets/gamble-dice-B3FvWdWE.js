import{Ot as e,c as t,d as n,f as r,l as i}from"./island-CYeSHEpV.js";import{C as a,ct as o,ut as s}from"./index-DkFlI0LH.js";var c=`tb_kraken_dice_v1`,l=10,u=.1,d=[.48,.45,.42],f=[2,4,8],p=.15,m=new Map;function h(){if(typeof window<`u`)return window.__gameAudio}function g(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function _(e,t){let n=Math.max(1,Math.min(t,Math.floor(e)));return n>=1e3?Math.max(100,Math.floor(n/100)*100):n>=200?Math.max(25,Math.floor(n/25)*25):n>=50?Math.max(10,Math.floor(n/5)*5):n}function v(e){let t=s(e);return Math.max(10,Math.floor(t*u))}function y(e){let t=v(e),n=t,r=Math.min(n,Math.max(5,_(t*.5,n)));return[{id:`low`,label:`DECK`,coins:Math.min(r,Math.max(3,_(t*.25,r)))},{id:`mid`,label:`CAPTAIN`,coins:r},{id:`high`,label:`KRAKEN`,coins:n}]}function b(e){return Array.isArray(e)&&e.length===2&&Number.isInteger(e[0])&&Number.isInteger(e[1])&&e[0]>=1&&e[0]<=6&&e[1]>=1&&e[1]<=6}function x(){let e=g(),t=null;try{t=typeof window<`u`&&window.localStorage?window.localStorage.getItem(c):m.get(`tb_kraken_dice_v1`)??null}catch{t=m.get(`tb_kraken_dice_v1`)??null}if(t)try{let n=JSON.parse(t),r=n.dayKey===e,i=null,a=n.activeSession;return a&&a.status===`awaiting_choice`&&Number.isFinite(a.stakeCoins)&&a.stakeCoins>0&&Number.isFinite(a.potCoins)&&a.potCoins>0&&(a.round===1||a.round===2)&&a.lastRoll&&b(a.lastRoll.playerDice)&&b(a.lastRoll.krakenDice)&&(i=a),{dayKey:e,sessionsToday:r&&Number.isFinite(n.sessionsToday)?Math.max(0,Math.min(10,Math.floor(n.sessionsToday))):0,activeSession:i,lifetimeWonCoins:Number.isFinite(n.lifetimeWonCoins)?Math.max(0,Math.round(n.lifetimeWonCoins)):0,lifetimeWageredCoins:Number.isFinite(n.lifetimeWageredCoins)?Math.max(0,Math.round(n.lifetimeWageredCoins)):0}}catch{}return{dayKey:e,sessionsToday:0,activeSession:null,lifetimeWonCoins:0,lifetimeWageredCoins:0}}function S(e){let t=JSON.stringify(e);m.set(c,t);try{typeof window<`u`&&window.localStorage&&window.localStorage.setItem(c,t)}catch{}}function C(e){let t=x(),n=v(e),r=y(e);return{dayKey:t.dayKey,sessionsToday:t.sessionsToday,sessionsRemaining:Math.max(0,10-t.sessionsToday),maxSessionsPerDay:10,maxStakeCoins:n,stakeOptions:r,activeSession:t.activeSession}}function w(e,t){let n=()=>1+Math.floor(t()*6);for(let t=0;t<24;t++){let t=n(),r=n(),i=n(),a=n(),o=t+r,s=i+a;if(e&&o>s||!e&&s>=o)return{playerDice:[t,r],krakenDice:[i,a]}}return e?{playerDice:[5,4],krakenDice:[3,2]}:{playerDice:[2,3],krakenDice:[5,4]}}function T(t,n,r=Math.random){let i=e(t),s=v(i),c=x();if(c.activeSession&&c.activeSession.status===`awaiting_choice`)return{ok:!1,error:`Finish or bank your active pot first.`,payoutCoins:0,consolationCoins:0,vaultResult:null};if(c.sessionsToday>=10)return{ok:!1,error:`Daily table limit reached (10/10 sessions).`,payoutCoins:0,consolationCoins:0,vaultResult:null};let l=Math.floor(Number.isFinite(n)?n:0);if(l<=0||l>s)return{ok:!1,error:`Stake must be between 1 and ${s.toLocaleString(`en-US`)} C.`,payoutCoins:0,consolationCoins:0,vaultResult:null};if(t.coins<l)return{ok:!1,error:`Need ${l.toLocaleString(`en-US`)} Coins to play.`,payoutCoins:0,consolationCoins:0,vaultResult:null};t.coins-=l;let u=o(l,i,r);u.won&&u.wonCoins>0&&(t.coins+=u.wonCoins);let m=r()<d[0],h=w(m,r),g={round:1,won:m,playerDice:h.playerDice,krakenDice:h.krakenDice,multiplier:f[0]};if(c.sessionsToday+=1,c.lifetimeWageredCoins+=l,m){let e={stakeCoins:l,round:1,potCoins:l*f[0],status:`awaiting_choice`,consolationCoins:0,vaultWonCoins:u.won?u.wonCoins:0,lastRoll:g};return c.activeSession=e,S(c),a(t),{ok:!0,session:e,roll:g,payoutCoins:0,consolationCoins:0,vaultResult:u}}let _=Math.max(1,Math.round(l*p));t.coins+=_,c.lifetimeWonCoins+=_,c.activeSession=null;let y={stakeCoins:l,round:1,potCoins:0,status:`lost`,consolationCoins:_,vaultWonCoins:u.won?u.wonCoins:0,lastRoll:g};return S(c),a(t),{ok:!0,session:y,roll:g,payoutCoins:0,consolationCoins:_,vaultResult:u}}function E(e,t=Math.random){let n=x(),r=n.activeSession;if(!r||r.status!==`awaiting_choice`||r.round>=3)return{ok:!1,error:`No active pot to double.`,payoutCoins:0,consolationCoins:0,vaultResult:null};let i=r.round+1,o=d[i-1],s=f[i-1],c=t()<o,l=w(c,t),u={round:i,won:c,playerDice:l.playerDice,krakenDice:l.krakenDice,multiplier:s};if(c){let t=r.stakeCoins*s;if(i===3){e.coins+=t,n.lifetimeWonCoins+=t,n.activeSession=null;let i={...r,round:3,potCoins:t,status:`won_max`,consolationCoins:0,lastRoll:u};return S(n),a(e),{ok:!0,session:i,roll:u,payoutCoins:t,consolationCoins:0,vaultResult:null}}let o={...r,round:2,potCoins:t,status:`awaiting_choice`,consolationCoins:0,lastRoll:u};return n.activeSession=o,S(n),a(e),{ok:!0,session:o,roll:u,payoutCoins:0,consolationCoins:0,vaultResult:null}}let m=Math.max(1,Math.round(r.stakeCoins*p));e.coins+=m,n.lifetimeWonCoins+=m,n.activeSession=null;let h={...r,round:i,potCoins:0,status:`lost`,consolationCoins:m,lastRoll:u};return S(n),a(e),{ok:!0,session:h,roll:u,payoutCoins:0,consolationCoins:m,vaultResult:null}}function D(e){let t=x(),n=t.activeSession;if(!n||n.status!==`awaiting_choice`||n.potCoins<=0)return{ok:!1,error:`No pot ready to bank.`,payoutCoins:0,consolationCoins:0,vaultResult:null};let r=n.potCoins;e.coins+=r,t.lifetimeWonCoins+=r,t.activeSession=null;let i={...n,status:`cashed_out`};return S(t),a(e),{ok:!0,session:i,roll:n.lastRoll,payoutCoins:r,consolationCoins:0,vaultResult:null}}function O(e,t){let n={1:[[20,20]],2:[[12,12],[28,28]],3:[[12,12],[20,20],[28,28]],4:[[12,12],[28,12],[12,28],[28,28]],5:[[12,12],[28,12],[20,20],[12,28],[28,28]],6:[[12,11],[28,11],[12,20],[28,20],[12,29],[28,29]]},r=n[Math.max(1,Math.min(6,e))]??n[1],i=t===`player`?`#f6e6c2`:`#2a1610`,a=t===`player`?`#8c5916`:`#c24a30`,o=t===`player`?`#2c1708`:`#ffe285`;return`
    <svg width="46" height="46" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <polygon points="5,2 35,2 38,5 38,35 35,38 5,38 2,35 2,5" fill="${i}" stroke="${a}" stroke-width="2.4"/>
      <polygon points="7,5 33,5 35,7 35,33 33,35 7,35 5,33 5,7" stroke="${t===`player`?`#fff7e0`:`#63261a`}" stroke-width="1"/>
      ${r.map(([e,t])=>`<rect x="${e-2.6}" y="${t-2.6}" width="5.2" height="5.2" fill="${o}"/>`).join(``)}
    </svg>
  `}function k(a){let{container:o,progress:s,onCommit:c,onVaultUpdated:l}=a,u=1,p=!1,m=C(e(s)).activeSession,g=m?`ACTIVE POT READY: ${m.potCoins.toLocaleString(`en-US`)} C. BANK POT OR DOUBLE IT!`:`BEAT THE KRAKEN ROLL TO DOUBLE YOUR POT UP TO 8X. 15% CONSOLATION ON LOSS.`,_=m?`win`:`default`,v=m?[m.lastRoll.playerDice[0],m.lastRoll.playerDice[1]]:[5,3],y=m?[m.lastRoll.krakenDice[0],m.lastRoll.krakenDice[1]]:[3,4],b=null,x=()=>typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=()=>{b!==null&&(window.clearInterval(b),b=null)},w=()=>{let a=C(e(s)),k=a.activeSession,A=a.stakeOptions;u>=A.length&&(u=A.length-1);let j=A[u]??A[0],M=k?k.round:0,N=k?k.potCoins:0,P=k?k.round:0,F=f[Math.min(2,P)],I=Math.round(d[Math.min(2,P)]*100),L=v[0]+v[1],R=y[0]+y[1],z=document.createElement(`div`);z.className=`kd-wrap`,z.dataset.krakenDice=`true`,z.innerHTML=`
      <div class="kd-meta-strip">
        <div class="kd-stat">
          <span class="kd-stat-label">SESSIONS</span>
          <span class="kd-stat-val">${a.sessionsRemaining}/${a.maxSessionsPerDay} LEFT</span>
        </div>
        <div class="kd-stat">
          <span class="kd-stat-label">ACTIVE POT</span>
          <span class="kd-stat-val" data-kd-pot>${N>0?`${N.toLocaleString(`en-US`)} C`:`0 C`}</span>
        </div>
        <div class="kd-stat">
          <span class="kd-stat-label">WALLET</span>
          <span class="kd-stat-val">${s.coins.toLocaleString(`en-US`)} C</span>
        </div>
      </div>

      <div class="kd-ladder" aria-label="Multiplier ladder">
        ${f.map((e,t)=>{let n=t+1,r=Math.round(d[t]*100),i=M>=n,a=k?k.round+1===n:n===1;return`
            <div class="kd-rung${i?` is-won`:``}${a?` is-next`:``}">
              <span class="kd-rung-mult">${e}X</span>
              <span class="kd-rung-meta">R${n} (${r}%)</span>
            </div>
          `}).join(``)}
      </div>

      <div class="kd-table${p?` is-rolling`:``}" data-kd-table>
        <div class="kd-side">
          <span class="kd-side-label">CAPTAIN (${L})</span>
          <div class="kd-dice-pair" data-kd-player-dice>
            ${O(v[0],`player`)}
            ${O(v[1],`player`)}
          </div>
        </div>
        <div class="kd-vs">VS</div>
        <div class="kd-side">
          <span class="kd-side-label is-kraken">KRAKEN (${R})</span>
          <div class="kd-dice-pair" data-kd-kraken-dice>
            ${O(y[0],`kraken`)}
            ${O(y[1],`kraken`)}
          </div>
        </div>
      </div>

      <div class="kd-status${_===`win`?` is-win`:_===`error`?` is-error`:``}" role="status" aria-live="polite">
        ${g}
      </div>

      ${k&&k.status===`awaiting_choice`?`
            <div class="kd-actions">
              <button type="button" class="kd-btn hs-btn-emerald" data-kd-bank ${p?`disabled`:``}>
                BANK POT (${k.potCoins.toLocaleString(`en-US`)} C)
              </button>
              <button type="button" class="kd-btn hs-btn-gold" data-kd-double ${p?`disabled`:``}>
                DOUBLE TO ${F}X (${I}%)
              </button>
            </div>
          `:`
            <div class="kd-stake-row" role="group" aria-label="Select stake">
              ${A.map((e,t)=>`
                    <button
                      type="button"
                      class="kd-stake-btn ${t===u?`hs-btn-gold is-selected`:`hs-btn-blue`}"
                      data-kd-stake-idx="${t}"
                      aria-pressed="${t===u}"
                      ${p?`disabled`:``}
                    >
                      <span>${e.label}</span>
                      <strong>${e.coins.toLocaleString(`en-US`)} C</strong>
                    </button>
                  `).join(``)}
            </div>
            <button
              type="button"
              class="kd-btn kd-btn-full hs-btn-gold"
              data-kd-start
              ${p||a.sessionsRemaining<=0||s.coins<j.coins?`disabled`:``}
            >
              ${a.sessionsRemaining<=0?`DAILY LIMIT REACHED (10/10)`:`ROLL FOR 2X (${j.coins.toLocaleString(`en-US`)} C)`}
            </button>
          `}

      <p class="kd-footnote">
        3% OF EVERY STAKE FEEDS THE SUNKEN VAULT. MAX STAKE <= 10% OF NEXT TOWN HALL.
      </p>
    `,o.replaceChildren(z);let B=(e,t,n)=>{if(!e.roll){n();return}let r=e.roll.playerDice,a=e.roll.krakenDice;if(x()){v=[r[0],r[1]],y=[a[0],a[1]],n();return}p=!0;let o=0;S();let s=z.querySelector(`[data-kd-player-dice]`),c=z.querySelector(`[data-kd-kraken-dice]`);z.querySelector(`[data-kd-table]`)?.classList.add(`is-rolling`),b=window.setInterval(()=>{if(o+=1,h()?.playReelClick?.(Math.min(1,o/8)),o<8){let e=1+Math.floor(Math.random()*6),t=1+Math.floor(Math.random()*6),n=1+Math.floor(Math.random()*6),r=1+Math.floor(Math.random()*6);s&&(s.innerHTML=O(e,`player`)+O(t,`player`)),c&&(c.innerHTML=O(n,`kraken`)+O(r,`kraken`))}else S(),p=!1,v=[r[0],r[1]],y=[a[0],a[1]],n(),(e.payoutCoins>0||(e.vaultResult?.won??!1))&&i(t,7)},65)};z.querySelectorAll(`[data-kd-stake-idx]`).forEach(e=>{e.addEventListener(`click`,()=>{if(p)return;let t=Number(e.dataset.kdStakeIdx);Number.isInteger(t)&&(u=t,h()?.playClick?.(),w())})}),z.querySelector(`[data-kd-start]`)?.addEventListener(`click`,e=>{if(p)return;let r=e.currentTarget;n(r);let i=T(s,j.coins);!i.ok||!i.session?(g=(i.error??`CANNOT START KRAKEN DICE.`).toUpperCase(),_=`error`,w()):(m=i.session,i.vaultResult&&l?.(i.vaultResult.won?i.vaultResult.wonCoins:void 0),B(i,r,()=>{let e=i.session;e.status===`awaiting_choice`?(h()?.playComboStep?.(2),g=`ROUND 1 WON! POT IS ${e.potCoins.toLocaleString(`en-US`)} C (2X). BANK POT OR PRESS FOR 4X!`,_=`win`,e.vaultWonCoins>0&&(h()?.playGoldenFrenzy?.(),g+=` VAULT JACKPOT +${e.vaultWonCoins.toLocaleString(`en-US`)} C!`)):(h()?.playClick?.(),g=`KRAKEN WINS ROUND 1. +${e.consolationCoins.toLocaleString(`en-US`)} C CONSOLATION SAVED.`,_=`default`,e.vaultWonCoins>0&&(h()?.playGoldenFrenzy?.(),g+=` VAULT JACKPOT +${e.vaultWonCoins.toLocaleString(`en-US`)} C!`)),c(g),w();let n=o.querySelector(`[data-kd-pot]`);n&&e.potCoins>0&&t(n,j.coins,e.potCoins,340,{format:e=>`${Math.round(e).toLocaleString(`en-US`)} C`})}))}),z.querySelector(`[data-kd-double]`)?.addEventListener(`click`,e=>{if(p)return;let i=e.currentTarget;n(i);let a=k?.potCoins??0,l=E(s);!l.ok||!l.session?(g=(l.error??`CANNOT DOUBLE POT.`).toUpperCase(),_=`error`,w()):(m=l.session,B(l,i,()=>{let e=l.session;e.status===`won_max`?(h()?.playGoldenFrenzy?.(),g=`8X KRAKEN SWEEP! BANKED +${e.potCoins.toLocaleString(`en-US`)} C!`,_=`win`):e.status===`awaiting_choice`?(h()?.playComboStep?.(5),g=`ROUND 2 WON! POT IS ${e.potCoins.toLocaleString(`en-US`)} C (4X). BANK POT OR RISK FOR 8X!`,_=`win`):(h()?.playClick?.(),g=`KRAKEN TOOK ROUND ${e.round}. +${e.consolationCoins.toLocaleString(`en-US`)} C CONSOLATION RETURNED.`,_=`default`),c(g),w();let n=o.querySelector(`[data-kd-pot]`);n&&e.status===`awaiting_choice`&&e.potCoins>a&&t(n,a,e.potCoins,360,{format:e=>`${Math.round(e).toLocaleString(`en-US`)} C`});let i=o.querySelector(`[data-kd-table]`);i&&(e.status===`won_max`||e.status===`awaiting_choice`)&&r(i)}))}),z.querySelector(`[data-kd-bank]`)?.addEventListener(`click`,e=>{if(p)return;let t=e.currentTarget;n(t);let r=D(s);r.ok?(m=r.session??null,h()?.playCoinSale?.(!0),i(t,7),g=`POT BANKED! +${r.payoutCoins.toLocaleString(`en-US`)} COINS ADDED TO YOUR WALLET.`,_=`win`,c(g),w()):(g=(r.error??`NOTHING TO BANK.`).toUpperCase(),_=`error`,w())})};w()}export{p as KRAKEN_DICE_CONSOLATION_RATE,l as KRAKEN_DICE_MAX_SESSIONS_PER_DAY,u as KRAKEN_DICE_MAX_STAKE_TH_RATIO,d as KRAKEN_DICE_ROUND_CHANCES,f as KRAKEN_DICE_ROUND_MULTIPLIERS,c as KRAKEN_DICE_STORAGE_KEY,D as bankKrakenDicePot,v as getKrakenDiceMaxStake,y as getKrakenDiceStakeOptions,C as getKrakenDiceStatus,E as pressKrakenDiceLuck,k as renderKrakenDiceView,T as startKrakenDiceSession};