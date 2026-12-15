import{U as e}from"./catalog-DEKdLfa_.js";import{o as t}from"./item-icons-Bl1YgZKH.js";import{Ba as n,Fa as r,La as i,Na as a,Pa as o,Pn as s,Ua as c,Va as l,Wa as ee,_a as te,aa as u,ao as ne,mn as re,nt as d,oo as f,ra as p,ro as m,ut as h,va as ie,ya as g,za as _}from"./island-CzKfj4pi.js";import{_ as v,d as y,f as b,g as x,p as ae,s as S,u as C,v as w,y as oe}from"./index-C07Ly7lO.js";var T=null,E=null;function D(){if(E&&=(E.destroy(),null),T){try{T.open&&T.close()}catch{}T.remove(),T=null}}function O(n,r,i={}){if(typeof document>`u`)return;let a=h[n.kind];if(!a)return;D(),t.playUiSound(`click`);let o=document.createElement(`dialog`);o.id=`fish-card-inspect-dialog`,o.className=`fish-card-inspect-dialog`,o.setAttribute(`aria-label`,`${S(a.name)} Card`);let s=document.createElement(`div`);s.className=`fish-card-inspect-shell`;let c=document.createElement(`button`);c.type=`button`,c.className=`fish-card-inspect-close close`,c.setAttribute(`aria-label`,`Close card`),c.textContent=`×`,c.addEventListener(`click`,()=>{t.playUiSound(`click`),D()});let l=document.createElement(`div`);l.className=`fish-card-inspect-stage`;let ee=e[a.region]?.name??a.region,ne=i.coinValueOverride??d(n,r.boat),re=r.battleBinder?.find(e=>e.speciesId===a.id),f=te({speciesId:a.id,speciesName:S(a.name),rarity:a.extendedRarity,cm:a.cm*n.factor,sizeFactor:n.factor,isTrophy:n.factor>=1.25,regionName:ee,coinValue:ne,level:re?.level??1,mutationId:n.mutation??null,combatSeed:n.combatSeed}),m=Math.min(296,Math.max(220,Math.round(window.innerWidth*.76))),g=ie(f,{widthPx:m,interactive:!0,maxRotateY:18,maxRotateX:13,isHidden:()=>!o.open});E=g,l.append(g.root);let _=document.createElement(`div`);_.className=`fish-card-inspect-actions`;let v=document.createElement(`button`);v.type=`button`,v.className=`hs-btn-gold fish-card-inspect-btn`,(()=>{let e=ae(r,n);e===`new`?(v.textContent=`SAVE TO DECK`,v.disabled=!1):e===`upgrade`?(v.textContent=`UPGRADE CARD`,v.disabled=!1):e===`full`?(v.textContent=`BINDER FULL`,v.disabled=!0):(v.textContent=`IN DECK`,v.disabled=!0)})(),v.addEventListener(`click`,()=>{let e=C(r,n);t.playUiSound(`click`),e.status===`upgraded`?v.textContent=`CARD UPGRADED`:e.status===`added`?v.textContent=`SAVED TO DECK`:e.status===`full`?v.textContent=`BINDER FULL`:v.textContent=`IN DECK`,v.disabled=!0,i.onMutated?.()});let y=document.createElement(`button`);y.type=`button`,y.className=`hs-btn-blue fish-card-inspect-btn`;let b=()=>{let e=p(n);y.textContent=e?`UNLOCK FISH`:`LOCK FISH`,y.setAttribute(`aria-pressed`,String(e))};b(),y.addEventListener(`click`,()=>{u(n),t.playUiSound(`click`),b(),i.onMutated?.()}),_.append(v,y),s.append(c,l,_),o.append(s),o.addEventListener(`click`,e=>{e.target===o&&(t.playUiSound(`click`),D())}),o.addEventListener(`cancel`,()=>{D()}),document.body.append(o),T=o;try{o.showModal()}catch{o.setAttribute(`open`,``)}}function k(){if(typeof document>`u`||document.getElementById(`mci-styles`))return;let e=document.createElement(`style`);e.id=`mci-styles`,e.textContent=`
    .mci-dialog {
      box-sizing: border-box;
      width: min(96vw, 408px);
      max-width: none;
      max-height: 94dvh;
      margin: auto;
      padding: 0;
      border: 14px solid transparent;
      border-radius: 0;
      background:
        linear-gradient(180deg, rgba(8, 30, 42, 0.96) 0%, rgba(5, 18, 28, 0.98) 100%);
      background-clip: padding-box;
      border-image-source: url('${new URL(new URL(`panel_petrol_brass-DiS7rwel.webp`,import.meta.url).href,``+import.meta.url).href}');
      border-image-slice: 64;
      border-image-width: 14px;
      border-image-repeat: stretch;
      color: #fff6e0;
      overflow: hidden;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    .mci-dialog::backdrop { background: rgba(4, 10, 18, 0.82); }
    .mci-dialog, .mci-dialog * { box-sizing: border-box; }
    .mci-shell {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: calc(94dvh - 28px);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 6px 6px 10px;
      -webkit-overflow-scrolling: touch;
    }
    .mci-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 52px;
      padding: 8px 10px 10px 22px;
      border: 1px solid transparent;
      border-radius: 0;
      border-image-source: url('${new URL(new URL(`header_wood_banner-C64QhQl6.webp`,import.meta.url).href,``+import.meta.url).href}');
      border-image-slice: 24 44 26 78 fill;
      border-image-width: 10px 14px 11px 22px;
      border-image-repeat: stretch;
    }
    .mci-head-copy { display: flex; flex-direction: column; min-width: 0; }
    .mci-head-copy h3 {
      margin: 0;
      font-size: 14px;
      font-weight: 950;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: #fff6d9;
      text-shadow: 0 2px 0 #3b1e08;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mci-head-sub {
      font-size: 10px;
      font-weight: 800;
      color: #ffe4a3;
      text-transform: uppercase;
    }
    .mci-close {
      flex: none;
      width: 48px;
      height: 48px;
      min-width: 48px;
      min-height: 48px;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: url('${new URL(new URL(`btn_close_coral-BxHTVk71.webp`,import.meta.url).href,``+import.meta.url).href}') center / 100% 100% no-repeat;
      color: transparent;
      font-size: 0;
      cursor: pointer;
    }
    .mci-card-stage {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 4px 0 6px;
      overflow: visible;
    }
    .mci-plaque {
      padding: 18px;
      border: 1px solid transparent;
      border-radius: 0;
      border-image-source: url('${new URL(new URL(`card_wood_brass-_gla9ooa.webp`,import.meta.url).href,``+import.meta.url).href}');
      border-image-slice: 46 42 46 42;
      border-image-width: 14px;
      border-image-repeat: stretch;
      background: linear-gradient(180deg, rgba(16, 46, 62, 0.9) 0%, rgba(9, 28, 40, 0.94) 100%);
      background-clip: padding-box;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .mci-top-badges {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 5px;
    }
    .mci-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border: 1px solid transparent;
      border-radius: 0;
      border-image-source: url('${new URL(new URL(`stat_plaque_brass-D1hJVd5i.webp`,import.meta.url).href,``+import.meta.url).href}');
      border-image-slice: 26 30 26 30 fill;
      border-image-width: 4px 6px;
      border-image-repeat: stretch;
      font-size: 10.5px;
      font-weight: 900;
      color: #fff6d9;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .mci-badge img { width: 15px; height: 15px; object-fit: contain; }
    .mci-badge.is-gold { color: #ffe285; }
    .mci-badge.is-good { color: #9effc9; }
    .mci-badge.is-weak { color: #ffb4a8; }
    .mci-stats-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }
    .mci-stat-cell {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 7px 6px;
      border: 1px solid transparent;
      border-radius: 0;
      border-image-source: url('${new URL(new URL(`stat_plaque_brass-D1hJVd5i.webp`,import.meta.url).href,``+import.meta.url).href}');
      border-image-slice: 26 30 26 30 fill;
      border-image-width: 5px 7px;
      border-image-repeat: stretch;
    }
    .mci-stat-cell img { width: 18px; height: 18px; object-fit: contain; flex: none; }
    .mci-stat-copy { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.05; }
    .mci-stat-copy span { font-size: 9px; font-weight: 800; color: #d8c29a; }
    .mci-stat-copy strong { font-size: 14px; font-weight: 950; color: #fff8e2; font-variant-numeric: tabular-nums; }
    .mci-skill-box {
      padding: 7px 10px;
      background: rgba(6, 18, 28, 0.72);
      border: 1.5px solid #9e7440;
      border-radius: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .mci-skill-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 11px;
      font-weight: 950;
      color: #ffe285;
      text-transform: uppercase;
    }
    .mci-skill-desc {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11.5px;
      font-weight: 850;
      color: #e8f2f7;
      line-height: 1.25;
      text-transform: uppercase;
    }
    .mci-skill-desc img { width: 14px; height: 14px; object-fit: contain; }
    .mci-matchup-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .mci-matchup-col {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 6px 8px;
      background: rgba(6, 18, 28, 0.65);
      border: 1.5px solid #8a6438;
      border-radius: 0;
    }
    .mci-matchup-kicker {
      font-size: 9.5px;
      font-weight: 950;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .mci-matchup-kicker.is-strong { color: #7ff0b6; }
    .mci-matchup-kicker.is-weak { color: #ff9a8a; }
    .mci-matchup-tags { display: flex; flex-wrap: wrap; gap: 4px; }
    .mci-style-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
    }
    .mci-style-title { font-size: 11px; font-weight: 950; color: #fff0c2; letter-spacing: 0.04em; }
    .mci-style-note {
      font-size: 9.5px;
      font-weight: 900;
      color: #9effc9;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .mci-style-row {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
    .mci-style-btn {
      min-height: 44px;
      padding: 6px 10px;
      border: 1px solid transparent;
      border-radius: 0;
      background: transparent;
      border-image-source: url('${new URL(new URL(`tab_blue_inactive-Owiw7iDo.webp`,import.meta.url).href,``+import.meta.url).href}');
      border-image-slice: 24 38 24 38 fill;
      border-image-width: 8px 12px;
      border-image-repeat: stretch;
      color: #e4f4ff;
      font-size: 10.5px;
      font-weight: 900;
      text-transform: uppercase;
      cursor: pointer;
    }
    .mci-style-btn.is-active {
      border-image-source: url('${new URL(new URL(`tab_gold_active-DinZxYz6.webp`,import.meta.url).href,``+import.meta.url).href}');
      color: #2c1708;
      text-shadow: 0 1px 0 rgba(255, 248, 206, 0.65);
    }
    .mci-copy-bar-wrap { display: flex; flex-direction: column; gap: 4px; }
    .mci-copy-label {
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      font-weight: 900;
      color: #ffe8ad;
    }
    .mci-bar-frame {
      height: 15px;
      width: 100%;
      padding: 2px 4px;
      border: 1px solid transparent;
      border-radius: 0;
      border-image-source: url('${new URL(new URL(`bar_frame_brass-DlfELMy1.webp`,import.meta.url).href,``+import.meta.url).href}');
      border-image-slice: 14 22 14 22 fill;
      border-image-width: 3px 6px;
      border-image-repeat: stretch;
      background: rgba(7, 20, 28, 0.85);
      overflow: hidden;
    }
    .mci-bar-fill {
      display: block;
      height: 100%;
      background: url('${new URL(new URL(`bar_fill_gold-CiG4Iswq.webp`,import.meta.url).href,``+import.meta.url).href}') left center / 100% 100% no-repeat;
      transition: width 0.2s ease-out;
    }
    .mci-upgrade-preview {
      padding: 7px 9px;
      background: rgba(6, 18, 28, 0.72);
      border: 1.5px solid #9e7440;
      border-radius: 0;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .mci-preview-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 10.5px;
      font-weight: 950;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #d8c29a;
    }
    .mci-preview-lv {
      color: #ffe285;
      font-variant-numeric: tabular-nums;
    }
    .mci-preview-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px 6px;
    }
    .mci-preview-stat {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      padding: 4px 7px;
      background: rgba(12, 34, 46, 0.78);
      border: 1px solid #7f5d34;
      border-radius: 0;
      font-size: 10.5px;
      font-variant-numeric: tabular-nums;
    }
    .mci-preview-stat span {
      font-weight: 900;
      color: #d8c29a;
      text-transform: uppercase;
    }
    .mci-preview-stat strong {
      font-weight: 950;
      color: #9effc9;
      white-space: nowrap;
    }
    .mci-actions {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .mci-btn {
      min-height: 48px;
      padding: 8px 10px;
      font-size: 11.5px;
      font-weight: 950;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      cursor: pointer;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 1.15;
    }
    .mci-btn.is-full { grid-column: 1 / -1; }
    .mci-btn-sub { font-size: 9.5px; font-weight: 800; opacity: 0.92; }
    .mci-coin-helper {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
      padding-top: 2px;
    }
    .mci-feedback {
      padding: 6px 10px;
      background: rgba(16, 84, 52, 0.85);
      border: 1.5px solid #6ee7b7;
      border-radius: 0;
      color: #e6fff2;
      font-size: 11px;
      font-weight: 900;
      text-align: center;
      text-transform: uppercase;
    }
  `,document.head.append(e)}function A(e,u,d={}){if(typeof document>`u`)return;let p=h.findIndex(t=>t.id===e);if(p<0)return;let ae=h[p],S;try{S=l(e)}catch{return}k(),D(),t.playUiSound(`click`),y(u),u.battleBinder?.some(t=>t.speciesId===e)||w(u,e);let C=document.createElement(`dialog`);C.id=`master-card-inspect-dialog`,C.className=`mci-dialog`,C.setAttribute(`aria-label`,`${S.name} Master Card`);let O=``,A=!1,se=()=>u.battleBinder?.find(t=>t.speciesId===e),j=()=>{E&&=(E.destroy(),null);let l=se();if(!l){D();return}let p=i(l),h=ee(l,u.coins),y=c(l.bestCardFactor??l.factor??1),w=_(l),T=l.hasChaseArt&&l.activeArtMode===`chase`?`chase`:`standard`,k=T===`chase`?null:l.activeMutationId&&w.includes(l.activeMutationId)?l.activeMutationId:null,ce=a[S.fishType],le=f(S.fishType),ue=o[S.fishType],de=r[S.fishType],M=b(u),N=[...M.cardIds],fe=N.indexOf(l.uid),P=fe>=0,F=fe===0,I=l.bestCardFactor??l.factor??1,pe=u.bestiary?.[e],me=p.power??n(p),L=te({speciesId:S.id,speciesName:S.name,rarity:S.rarity,cm:pe?.bestCm??ae.cm*I,sizeFactor:I,isTrophy:I>=1.25,regionName:S.region,coinValue:Math.round(ae.value*I),level:h.currentLevel,mutationId:k,isChaseArt:T===`chase`,cardPower:me,hp:p.maxHp,atk:p.atk,spd:p.spd}),R=document.createElement(`div`);R.className=`mci-shell`;let z=document.createElement(`header`);z.className=`mci-header`;let B=document.createElement(`div`);B.className=`mci-head-copy`;let he=document.createElement(`h3`);he.textContent=S.name;let V=document.createElement(`span`);V.className=`mci-head-sub`,V.textContent=`${S.rarity} | ${ce.label} | ${h.isMaxLevel?`LV 10 MAX`:`LV ${h.currentLevel}`}`,B.append(he,V);let H=document.createElement(`button`);H.type=`button`,H.className=`mci-close`,H.setAttribute(`aria-label`,`Close card inspect`),H.textContent=`×`,H.onclick=()=>{t.playUiSound(`click`),D()},z.append(B,H);let U=document.createElement(`div`);U.className=`mci-card-stage`;let ge=Math.min(256,Math.max(204,Math.round(window.innerWidth*.68))),_e=ie(L,{widthPx:ge,interactive:!0,maxRotateY:16,maxRotateX:12,isHidden:()=>!C.open});E=_e,U.append(_e.root);let W=document.createElement(`section`);W.className=`mci-plaque`;let G=document.createElement(`div`);G.className=`mci-top-badges`;let K=(e,t=``,n)=>{let r=document.createElement(`span`);if(r.className=`mci-badge ${t}`.trim(),n){let e=document.createElement(`img`);e.src=n,e.alt=``,r.append(e)}return r.append(document.createTextNode(e)),r};G.append(K(ce.label,``,ne[le]),K(h.isMaxLevel?`LV 10 MAX`:`LV ${h.currentLevel}`,`is-gold`),K(`RANK ${L.rank} (${me})`,`is-gold`)),y.rank>=1&&G.append(K(`${y.label.toUpperCase()} +${Math.round(y.bonus*100)}%`,`is-good`)),P&&G.append(K(F?`LEAD`:`ALLY ${fe}`,`is-good`)),W.append(G);let ve=document.createElement(`div`);ve.className=`mci-stats-grid`;for(let[e,t,n]of[[`HP`,L.hp,m.hp],[`ATK`,L.atk,m.atk],[`SPD`,L.spd,m.spd]]){let r=document.createElement(`div`);r.className=`mci-stat-cell`;let i=document.createElement(`img`);i.src=n,i.alt=``;let a=document.createElement(`div`);a.className=`mci-stat-copy`;let o=document.createElement(`span`);o.textContent=e;let s=document.createElement(`strong`);s.textContent=String(t),a.append(o,s),r.append(i,a),ve.append(r)}W.append(ve);let ye=document.createElement(`div`);ye.className=`mci-skill-box`;let be=document.createElement(`div`);be.className=`mci-skill-head`;let xe=document.createElement(`span`);xe.textContent=`SUPER: ${L.superName}`;let Se=document.createElement(`span`);Se.textContent=`${L.superCells} CELLS`,be.append(xe,Se);let Ce=document.createElement(`p`);Ce.className=`mci-skill-desc`;let we=document.createElement(`img`);we.src=m.atk,we.alt=``,Ce.append(we,document.createTextNode(L.superAoe?`${L.superDmg} DMG ALL FOES`:`${L.superDmg} DMG SINGLE FOE`)),ye.append(be,Ce),W.append(ye);let Te=document.createElement(`div`);Te.className=`mci-matchup-grid`;let Ee=(e,t,n)=>{let r=document.createElement(`div`);r.className=`mci-matchup-col`;let i=document.createElement(`span`);i.className=`mci-matchup-kicker ${t}`,i.textContent=e;let o=document.createElement(`div`);o.className=`mci-matchup-tags`;for(let e of n){let n=a[e];if(n){let r=f(e);o.append(K(n.label,t===`is-strong`?`is-good`:`is-weak`,ne[r]))}}return r.append(i,o),r};Te.append(Ee(`STRONG VS (+50%)`,`is-strong`,ue),Ee(`WEAK VS (-33%)`,`is-weak`,de)),W.append(Te);let De=w.length>0||!!l.hasChaseArt,q=null;if(De){q=document.createElement(`section`),q.className=`mci-plaque`,q.id=`mci-card-style-section`;let n=document.createElement(`div`);n.className=`mci-style-head`;let r=document.createElement(`span`);r.className=`mci-style-title`,r.textContent=`CARD STYLE`;let i=document.createElement(`span`);i.className=`mci-style-note`,i.textContent=`BEST BONUS ALWAYS ACTIVE`,n.append(r,i);let a=document.createElement(`div`);a.className=`mci-style-row`;let o=(e,n,r,i)=>{let a=document.createElement(`button`);return a.type=`button`,a.className=`mci-style-btn${n?` is-active`:``}`,a.dataset.cardStyle=r,a.setAttribute(`aria-pressed`,String(n)),a.textContent=e,a.onclick=()=>{t.playUiSound(`tab`),i(),d.onMutated?.(),j()},a};a.append(o(`BASE`,T===`standard`&&k===null,`base`,()=>{v(u,e,{activeMutationId:null,activeArtMode:`standard`})}));for(let t of w){let n=g(t)??t.toUpperCase();a.append(o(n,T===`standard`&&k===t,t,()=>{v(u,e,{activeMutationId:t,activeArtMode:`standard`})}))}l.hasChaseArt&&a.append(o(`SECRET ART`,T===`chase`,`chase`,()=>{v(u,e,{activeArtMode:`chase`})})),q.append(n,a)}let J=document.createElement(`section`);J.className=`mci-plaque`;let Oe=document.createElement(`div`);Oe.className=`mci-copy-bar-wrap`;let ke=document.createElement(`div`);ke.className=`mci-copy-label`;let Ae=document.createElement(`span`);Ae.textContent=h.isMaxLevel?`MASTER LEVEL MAXED`:`COPIES: ${h.currentCopies} / ${h.requiredCopies}`;let je=document.createElement(`span`);je.textContent=h.isMaxLevel?`PWR ${h.currentPower}`:`LV ${h.currentLevel} \u2192 LV ${h.nextLevel}`,ke.append(Ae,je);let Y=document.createElement(`div`);Y.className=`mci-bar-frame`;let Me=document.createElement(`span`);Me.className=`mci-bar-fill`;let Ne=h.isMaxLevel?100:Math.min(100,Math.round(h.currentCopies/Math.max(1,h.requiredCopies)*100));if(Me.style.width=`${Ne}%`,Y.append(Me),Oe.append(ke,Y),J.append(Oe),!h.isMaxLevel){let e=i({...l,level:h.nextLevel}),t=document.createElement(`div`);t.className=`mci-upgrade-preview`,t.id=`mci-upgrade-preview`;let n=document.createElement(`div`);n.className=`mci-preview-head`;let r=document.createElement(`span`);r.textContent=`NEXT LEVEL STATS`;let a=document.createElement(`span`);a.className=`mci-preview-lv`,a.textContent=`LV ${h.currentLevel} \u2192 LV ${h.nextLevel}`,n.append(r,a);let o=document.createElement(`div`);o.className=`mci-preview-grid`;for(let[t,n,r]of[[`HP`,p.maxHp,e.maxHp],[`ATK`,p.atk,e.atk],[`SPD`,p.spd,e.spd],[`PWR`,h.currentPower,h.nextPower]]){let e=document.createElement(`div`);e.className=`mci-preview-stat`;let i=document.createElement(`span`);i.textContent=t;let a=document.createElement(`strong`);a.textContent=`${n} \u2192 ${r}`,e.append(i,a),o.append(e)}t.append(n,o),J.append(t)}if(O){let e=document.createElement(`div`);e.className=`mci-feedback`,e.textContent=O,J.append(e)}let X=document.createElement(`div`);X.className=`mci-actions`;let Z=document.createElement(`button`);Z.type=`button`,Z.id=`mci-upgrade-btn`,h.isMaxLevel?(Z.className=`mci-btn is-full hs-btn-blue`,Z.textContent=`MAX LEVEL`,Z.disabled=!0):h.canUpgrade?(Z.className=`mci-btn is-full hs-btn-emerald`,Z.innerHTML=`<span>UPGRADE LV ${h.nextLevel} (${h.requiredCoins.toLocaleString(`en-US`)} C)</span><span class="mci-btn-sub">LV ${h.currentLevel} \u2192 LV ${h.nextLevel} | PWR ${h.currentPower} \u2192 ${h.nextPower}</span>`,Z.onclick=()=>{let n=oe(u,e);n.ok&&(t.playUpgradeChime?.(),O=`LEVEL UP! LV ${n.newLevel} (PWR ${n.powerBefore} \u2192 ${n.powerAfter})`,A=!1,d.onMutated?.(),j())}):h.canAffordCopies&&!h.canAffordCoins?(Z.className=`mci-btn is-full hs-btn-gold`,Z.innerHTML=`<span>NEED ${h.missingCoins.toLocaleString(`en-US`)} COINS</span><span class="mci-btn-sub">TAP FOR VAULT OR FISHING</span>`,Z.onclick=()=>{t.playUiSound(`click`),A=!A,j()}):(Z.className=`mci-btn is-full hs-btn-blue`,Z.textContent=`NEED ${h.missingCopies} MORE COPIES`,Z.disabled=!0),X.append(Z);let Q=document.createElement(`button`);Q.type=`button`,Q.id=`mci-set-lead-btn`,Q.className=`mci-btn hs-btn-gold`,Q.textContent=F?`ACTIVE LEAD`:`SET LEAD`,Q.disabled=F,Q.onclick=()=>{t.playUiSound(`click`);let e=[l.uid,...N.filter(e=>e!==l.uid)].slice(0,3);x(u,M.id,e),O=`${S.name} set as Team Lead!`,d.onMutated?.(),j()},X.append(Q);let $=document.createElement(`button`);if($.type=`button`,$.id=`mci-equip-btn`,$.className=`mci-btn hs-btn-blue`,$.textContent=P?`REMOVE`:`EQUIP`,$.onclick=()=>{if(t.playUiSound(`click`),P){let e=N.filter(e=>e!==l.uid);x(u,M.id,e),O=`${S.name} removed from Battle Team.`}else{let e=N.length<3?[...N,l.uid]:[N[0],N[1],l.uid];x(u,M.id,e),O=`${S.name} added to Battle Team!`}d.onMutated?.(),j()},X.append($),J.append(X),A&&h.canAffordCopies&&!h.canAffordCoins){let e=s(u),n=document.createElement(`div`);if(n.className=`mci-coin-helper`,e>0){let r=document.createElement(`button`);r.type=`button`,r.className=`mci-btn hs-btn-emerald`,r.textContent=`COLLECT VAULT (+${e.toLocaleString(`en-US`)})`,r.onclick=()=>{let e=re(u);t.playUpgradeChime?.(),O=`Collected +${e.toLocaleString(`en-US`)} Coins from Harbor Vault!`,d.onMutated?.(),j()},n.append(r)}let r=document.createElement(`button`);r.type=`button`,r.className=`mci-btn hs-btn-gold${e<=0?` is-full`:``}`,r.textContent=`GO FISH`,r.onclick=()=>{t.playUiSound(`click`),D(),d.onGoFish?.()},n.append(r),J.append(n)}q?R.append(z,U,W,q,J):R.append(z,U,W,J),C.replaceChildren(R)};C.addEventListener(`click`,e=>{e.target===C&&(t.playUiSound(`click`),D())}),C.addEventListener(`cancel`,()=>{D()}),document.body.append(C),T=C;try{C.showModal()}catch{C.setAttribute(`open`,``)}j()}export{A as n,O as t};