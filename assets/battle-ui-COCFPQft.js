import{Sa as e,ba as t,ma as n,va as r,wa as i,xa as a,ya as o}from"./island-CYeSHEpV.js";import{l as s,u as c}from"./index-DkFlI0LH.js";var l=.12,u=.15,d=.1,f=.15;function p(e,t=!1){let n=r(e.speciesId),i=e.mutation===`neon`?Math.round(e.maxHp*.15):0;return{card:e,species:n,hp:e.maxHp,maxHp:e.maxHp,shield:i,poisonTurns:0,shocked:!1,inspiredTurns:0,chumTurns:0,inkTurns:0,devourAtkPct:0,guardsRemaining:+!!n.bench.decoyGuard,isBoss:t,bossCharged:!1,bossEnraged:!1}}function m(e){let t=_(e);if(t.hp<=0||!t.species.active.canDevour)return[];let n=[];for(let r of[0,1,2]){if(r===e.activeIndex)continue;let i=e.fighters[r];i.hp>0&&(i.species.role===`Prey`||i.species.cost<t.species.cost)&&n.push(r)}return n}function h(e,t){return t===`player`?e.player:e.rivalTeam}function g(e){return e===`player`?`rival`:`player`}function _(e){return e.fighters[e.activeIndex]}function v(e){let t=0,n=0,r=0,i=0,a=0,o=!1,s=0,c=0,l=0,u=0,d=!1,f=0,p=0,m=!1,h=null,g=[],_=e.fighters.filter(e=>e.hp>0&&(e.species.rarity===`Common`||e.species.rarity===`Uncommon`||e.species.rarity===`Rare`)).length;return e.fighters.forEach((v,y)=>{if(y===e.activeIndex||v.hp<=0)return;let b=v.card.mutation===`rainbow`?1.25:1,x=v.species.bench;if(x.atkPct){let e=x.atkPct*b;t+=e,g.push({sourceName:v.species.name,label:`+${Math.round(e*100)}% ATK`})}if(x.schoolAtkPct){let e=x.schoolAtkPct*_*b;t+=e,g.push({sourceName:v.species.name,label:`+${Math.round(e*100)}% SWARM`})}if(x.spdFlat){let e=Math.round(x.spdFlat*b);n+=e,g.push({sourceName:v.species.name,label:`+${e} SPD`})}if(x.defFlat){let e=Math.round(x.defFlat*b);r+=e,g.push({sourceName:v.species.name,label:`+${e} DEF`})}if(x.healPct){let e=x.healPct*b;i+=e,g.push({sourceName:v.species.name,label:`+${Math.round(e*100)}% HEAL`})}if(x.critBonusPct){let e=x.critBonusPct*b;a+=e,g.push({sourceName:v.species.name,label:`+${Math.round(e*100)}% CRIT`})}if(x.noWeakHits&&(o=!0),x.skillPct){let e=x.skillPct*b;s+=e,g.push({sourceName:v.species.name,label:`+${Math.round(e*100)}% SKILL`})}if(x.reflectPct){let e=x.reflectPct*b;c+=e,g.push({sourceName:v.species.name,label:`${Math.round(e*100)}% REFLECT`})}x.firstStrikePct&&(l+=x.firstStrikePct*b),x.pivotShieldPct&&(u+=x.pivotShieldPct*b),x.critEnergy&&(d=!0),x.poisonAmpPct&&(f+=x.poisonAmpPct*b),x.tempoPerTurn&&(p+=Math.round(x.tempoPerTurn*b)),x.swarmRamp&&(m=!0),x.decoyGuard&&v.guardsRemaining>0&&v.hp>v.maxHp*.3&&h===null&&(h=y)}),e.swarmStacks>0&&(t+=e.swarmStacks*.05),{atkPct:t,spdFlat:n,defFlat:r,healPct:i,critBonusPct:a,noWeakHits:o,skillPct:s,reflectPct:c,firstStrikePct:l,pivotShieldPct:u,critEnergy:d,poisonAmpPct:f,tempoPerTurn:p,hasSwarmRamp:m,guardBenchIndex:h,badges:g}}function y(e){return{id:e.id,kind:`league`,name:e.name,title:e.title,regionId:o(e.teamIds[0]),regionName:e.region,tier:e.tier,budgetCap:e.budgetCap,teamIds:e.teamIds,rivalRoll:e.rivalRoll,challenges:[],rewards:{firstWinCoins:e.firstWinCoins,rematchCoins:e.rematchCoins,firstWinLabel:e.firstWinReward},tip:e.tip}}function b(e){return{id:e.id,tier:e.tier,name:e.name,title:e.title,region:e.regionName,budgetCap:e.budgetCap,teamIds:e.teamIds,rivalRoll:e.rivalRoll,firstWinCoins:e.rewards.firstWinCoins,rematchCoins:e.rewards.rematchCoins,firstWinReward:e.rewards.firstWinLabel,tip:e.tip}}function x(e,t,o){let s,c;if(typeof t==`string`){let e=n.find(e=>e.id===t);if(!e)throw Error(`Unknown battle rival: ${t}`);s=e,c=y(e)}else c=t,s=b(c);let l=o?.relicModifiers,u=l?.teamSpdMult&&l.teamSpdMult>0?l.teamSpdMult:1,d=[u===1?e[0]:{...e[0],spd:Math.max(1,Math.round(e[0].spd*u))},u===1?e[1]:{...e[1],spd:Math.max(1,Math.round(e[1].spd*u))},u===1?e[2]:{...e[2],spd:Math.max(1,Math.round(e[2].spd*u))}],f=e=>{let t=i(c.teamIds[e],`${c.id}_${e}`,{fixedRoll:c.rivalRoll,rng:o?.rng,mutation:c.rivalMutations?.[e]});if(e===0&&c.bossTrait){let e=c.bossTrait;return{...t,maxHp:Math.max(1,Math.round(t.maxHp*e.hpMultiplier)),atk:e.atkMultiplier?Math.max(1,Math.round(t.atk*e.atkMultiplier)):t.atk,def:e.defMultiplier?Math.max(1,Math.round(t.def*e.defMultiplier)):t.def}}return t},m=[f(0),f(1),f(2)],h=[p(d[0],!1),p(d[1],!1),p(d[2],!1)];if(o?.playerHpCarryOver)for(let e of[0,1,2]){let t=o.playerHpCarryOver[e];typeof t==`number`&&Number.isFinite(t)&&(h[e].hp=Math.max(0,Math.min(h[e].maxHp,Math.round(t))))}let g=0;if(h[0].hp<=0){let e=[0,1,2].find(e=>h[e].hp>0);e!==void 0&&(g=e)}let _=[p(m[0],!!c.bossTrait),p(m[1],!1),p(m[2],!1)],v=e=>{let t=1;for(let n=1;n<e.length;n++)t+=e[n].species.bench.startEnergy??0;return c.modifierId===`speed_blitz`&&(t+=1),c.modifierId===`mutant_clash`&&e.some(e=>!!e.card.mutation)&&(t+=1),Math.min(5,t)},x=c.modifierId===`high_tide_surge`||c.bossTrait?.forceHighTide?`high`:(o?.rng??Math.random)()<.5?`low`:`high`,S=c.modifierId===`high_tide_surge`?99:2;return{rival:s,encounter:c,modifierId:c.modifierId,bossTrait:c.bossTrait,relicModifiers:l,stats:{playerKOs:0,rivalKOs:0,edgeHits:0,highTideFinish:!1,tempoFinish:!1,overkillBonus:!1,overkillPct:0,turns:1,playerTeamBudget:a(e),hasCommonInTeam:e.some(e=>r(e.speciesId).rarity===`Common`)},round:1,tidePhase:x,tideTurnsLeft:S,winner:null,player:{fighters:h,activeIndex:g,energy:v(h),tempoGauge:0,swarmStacks:0},rivalTeam:{fighters:_,activeIndex:0,energy:v(_),tempoGauge:0,swarmStacks:0},pendingForcedSwitch:null}}function S(t,n,r){let i=h(t,n),a=h(t,g(n)),o=_(i),s=_(a),c=v(i),l=v(a),d=o.species.active,f=r?d.cost:0,p=o.hp>0&&i.energy>=f&&t.winner===null,m=r?d.atkMult*(1+c.skillPct):1;r&&d.lowHpBonus&&s.hp<s.maxHp*.5&&(m+=d.lowHpBonus),r&&d.fullHpBonus&&s.hp===s.maxHp&&(m+=d.fullHpBonus);let y=e(o.species.role,s.species.role),b=Math.round(o.card.atk*m),x=Math.round(b*(c.atkPct+(o.inspiredTurns>0?.2:0))),S=y?Math.round((b+x)*u):0,C=r&&d.ignoreDef?0:Math.floor((s.card.def+l.defFlat)/2),w=c.noWeakHits?1:.85;return{minDmg:Math.max(4,Math.round(b*w)+x+S-C),maxDmg:Math.max(4,Math.round(b*1.15)+x+S-C),hasEdge:y,canUse:p,energyCost:f,label:r?d.name:`Attack`}}function C(e){for(let t of[0,1,2])if(t!==e.activeIndex&&e.fighters[t].hp>0)return t;return null}function w(t,n=Math.random){let r=t.rivalTeam,i=t.player,a=_(r),o=_(i);if(a.hp<a.maxHp*.35&&e(o.species.role,a.species.role))for(let t of[0,1,2]){if(t===r.activeIndex)continue;let i=r.fighters[t];if(i.hp>i.maxHp*.5&&!e(o.species.role,i.species.role)&&n()<.65)return{type:`switch`,targetIndex:t}}return r.energy>=a.species.active.cost?{type:`skill`}:{type:`attack`}}function T(e,t,n){let r=n();if(r<e)return`crit`;let i=1-e,a=t?0:.15*i,o=a+.2*i;return r<e+a?`weak`:r<e+o?`strong`:`clean`}function E(t,n,r,i,a,o,s=!1){let c=g(n),f=h(t,n),p=h(t,c),m=_(f),y=_(p);if(m.hp<=0||y.hp<=0)return;let b=v(f),x=v(p),S=m.species.active,w=0,E=!s&&r&&f.energy>=S.cost;E&&(w=S.cost,f.energy-=w);let D=s?.92:E?S.atkMult*(1+b.skillPct):1;E&&S.lowHpBonus&&y.hp<y.maxHp*.5&&(D+=S.lowHpBonus),E&&S.fullHpBonus&&y.hp===y.maxHp&&(D+=S.fullHpBonus),E&&S.firstStrikeBonus&&i&&(D+=S.firstStrikeBonus),E&&S.poisonBonusPct&&y.poisonTurns>0&&(D+=S.poisonBonusPct);let O=Math.max(4,Math.round(m.card.atk*D));E&&S.shieldSlam&&m.shield>0&&(O+=Math.round(m.shield*1.15));let k=e(m.species.role,y.species.role),A=l+b.critBonusPct;n===`player`&&t.relicModifiers?.critChanceAdd&&(A+=t.relicModifiers.critChanceAdd),m.inspiredTurns>0&&(A+=.2),m.card.mutation===`shiny`&&(A+=.1),k&&(A+=d),A=Math.min(.75,A);let j;m.inkTurns>0?(j=`weak`,--m.inkTurns):j=T(A,b.noWeakHits,o);let ee={weak:`WEAK HIT`,clean:`CLEAN HIT`,strong:`STRONG HIT`,crit:`CRITICAL HIT!`},M=j===`crit`?Math.round(O*.5):j===`strong`?Math.round(O*.15):j===`weak`?-Math.round(O*.15):0,N=[],P=O+M;if(E&&t.tidePhase===`high`){let e=t.modifierId===`high_tide_surge`?.25:.15,n=Math.round(O*e);P+=n,N.push({label:t.modifierId===`high_tide_surge`?`SURGE TIDE`:`HIGH TIDE`,delta:n,tone:`edge`})}if(t.modifierId===`pauper_tide`&&(m.species.rarity===`Common`||m.species.rarity===`Uncommon`)){let e=Math.round(O*.1);P+=e,N.push({label:`PAUPER`,delta:e,tone:`buff`})}if(t.modifierId===`mutant_clash`&&m.card.mutation){let e=Math.round(O*.15);P+=e,N.push({label:`MUTANT`,delta:e,tone:`buff`})}if(m.isBoss&&m.bossCharged){let e=Math.round(O*.35);P+=e,m.bossCharged=!1,N.push({label:`BOSS SURGE`,delta:e,tone:`crit`})}if(m.isBoss&&m.bossEnraged&&t.bossTrait?.enrageAtkBonusPct){let e=Math.round(O*t.bossTrait.enrageAtkBonusPct);P+=e,N.push({label:`BOSS ENRAGE`,delta:e,tone:`crit`})}if(m.devourAtkPct>0){let e=Math.round(O*m.devourAtkPct);P+=e,N.push({label:`DEVOUR`,delta:e,tone:`buff`})}let F=0;if(y.chumTurns>0&&(m.species.role===`Striker`||m.species.role===`Apex`)){let e=Math.round(O*.25);P+=e,N.push({label:`CHUM`,delta:e,tone:`buff`}),F=Math.round(m.maxHp*.12)}let te=b.atkPct+(i?b.firstStrikePct:0)+(y.poisonTurns>0?b.poisonAmpPct:0);if(te>0){let e=Math.round(O*te);P+=e;let t=f.swarmStacks>0?`SWARM x${f.swarmStacks}`:y.poisonTurns>0&&b.poisonAmpPct>0?`VENOM AMP`:i&&b.firstStrikePct>0?`FIRST STRIKE`:`BENCH`;N.push({label:t,delta:e,tone:`buff`})}if(m.inspiredTurns>0){let e=Math.round(O*.2);P+=e,N.push({label:`INSPIRED`,delta:e,tone:`buff`})}if(k){let e=Math.round(O*u);P+=e,N.push({label:`EDGE`,delta:e,tone:`edge`}),n===`player`&&(t.stats.edgeHits+=1)}let ne=j===`crit`||E&&!!S.ignoreDef,I=y,L;if(x.guardBenchIndex!==null&&!(E&&S.ignoreShield)&&(y.hp<y.maxHp*.65||E&&S.cost>=3)){let e=p.fighters[x.guardBenchIndex];--e.guardsRemaining,I=e,L=x.guardBenchIndex}let re=I.card.def+(L===void 0?x.defFlat:0),R=Math.floor(s?re/4:re/2);if(R>0&&(ne?N.push({label:`DEF BROKEN`,delta:0,tone:`armor`,broken:!0}):(P-=R,N.push({label:L===void 0?`DEF`:`GUARD DEF`,delta:-R,tone:`armor`}))),n===`player`&&I.isBoss&&t.relicModifiers?.bossDmgMult&&t.relicModifiers.bossDmgMult>1){let e=Math.round(Math.max(1,P)*(t.relicModifiers.bossDmgMult-1));e>0&&(P+=e,N.push({label:`RELIC`,delta:e,tone:`buff`}))}let z=Math.max(4,P),B=0,ie=E&&!!S.ignoreShield;if(I.shield>0){if(ie)N.push({label:`SHIELD BROKEN`,delta:0,tone:`shield`,broken:!0}),I.shield=0;else{let e=n===`player`&&I.isBoss&&t.relicModifiers?.bossShieldDmgMult?Math.max(1,t.relicModifiers.bossShieldDmgMult):1,r=Math.round(z*e);B=Math.min(I.shield,r),I.shield-=B;let i=Math.min(z,Math.ceil(B/e));z-=i,B>0&&N.push({label:`SHIELD`,delta:-B,tone:`shield`})}}let V=I.hp;I.hp=Math.max(0,I.hp-z),I.isBoss&&!I.bossEnraged&&I.hp>0&&t.bossTrait?.enrageThresholdPct&&I.hp<=I.maxHp*t.bossTrait.enrageThresholdPct&&(I.bossEnraged=!0,a.push({type:`boss_trait`,side:c,traitName:t.bossTrait.name,effect:`enrage`})),L!==void 0&&a.push({type:`decoy_guard`,side:c,guardIndex:L,guardName:I.species.name,damageTaken:z,guardHpAfter:I.hp});let H=[],U,W,G,ae,K,q=t.tidePhase===`low`?1.15:1;if(F>0&&m.hp>0){let e=Math.round(F*q);m.hp=Math.min(m.maxHp,m.hp+e),U=(U??0)+e,H.push(`FEED +${e}`)}if(j===`crit`&&b.critEnergy&&f.energy<5&&(f.energy=Math.min(5,f.energy+1),ae=!0,H.push(`+1 CRIT ENERGY`)),E){if(S.cleanse&&m.hp>0&&(m.poisonTurns>0||m.shocked||m.inkTurns>0)&&(m.poisonTurns=0,m.shocked=!1,m.inkTurns=0,H.push(`CLEANSED`)),S.shieldPct&&m.hp>0){let e=Math.round(m.maxHp*S.shieldPct*q);m.shield+=e,W=e,H.push(`SHIELD +${e}`)}if(S.healPct&&m.hp>0){let e=Math.round(m.maxHp*S.healPct*q);m.hp=Math.min(m.maxHp,m.hp+e),U=(U??0)+e,H.push(`HEAL +${e}`)}if(S.poisonTurns&&y.hp>0&&(y.poisonTurns=Math.max(y.poisonTurns,S.poisonTurns),H.push(`POISONED`)),S.shock&&y.hp>0&&(y.shocked=!0,H.push(`SHOCKED`),y.isBoss&&y.bossCharged&&(y.bossCharged=!1,H.push(`CHARGE BROKEN`))),S.chumTurns&&y.hp>0&&(y.chumTurns=Math.max(y.chumTurns,S.chumTurns),H.push(`CHUMMED`)),S.inkTurns&&y.hp>0&&(y.inkTurns=Math.max(y.inkTurns,S.inkTurns),H.push(`INKED`)),S.tempoBoost&&(f.tempoGauge+=S.tempoBoost,H.push(`+${S.tempoBoost} TEMPO`)),S.stealEnergy){let e=Math.min(p.energy,S.stealEnergy);e>0&&(p.energy-=e,f.energy=Math.min(5,f.energy+e),G=e,H.push(`SIPHON +${e}E`))}else S.drainEnergy&&(p.energy=Math.max(0,p.energy-S.drainEnergy),H.push(`-${S.drainEnergy} ENERGY`));S.inspiredTurns&&m.hp>0&&(m.inspiredTurns=Math.max(m.inspiredTurns,S.inspiredTurns),H.push(`INSPIRED`)),S.forceSwitch&&y.hp>0&&C(p)!==null&&(K=!0,H.push(`HOOKED!`)),S.flipTide&&(t.modifierId===`high_tide_surge`||t.bossTrait?.forceHighTide?(t.tidePhase=`high`,t.tideTurnsLeft=t.modifierId===`high_tide_surge`?99:2,H.push(`HIGH TIDE LOCKED`)):(t.tidePhase=t.tidePhase===`low`?`high`:`low`,t.tideTurnsLeft=2,H.push(t.tidePhase===`high`?`HIGH TIDE!`:`LOW TIDE!`)))}if(a.push({type:`attack`,attackerSide:n,defenderSide:c,skillName:s?`TEMPO DOUBLE STRIKE`:E?S.name:`Base Attack`,isSkill:E,isBonusTurn:s,energySpent:w,breakdown:{baseDamage:O,hitTier:j,hitLabel:ee[j],hitDelta:M,pills:N,shieldAbsorbed:B,finalHpDamage:z,hasEdge:k},defenderHpAfter:y.hp,defenderShieldAfter:y.shield,appliedStatuses:H,selfHeal:U,selfShield:W,energyStolen:G,critEnergyGain:ae,forcedSwitch:K,guardedByIndex:L}),E&&S.flipTide&&a.push({type:`tide_shift`,phase:t.tidePhase,flippedBy:n}),L!==void 0&&I.hp===0&&(c===`player`?t.stats.playerKOs+=1:t.stats.rivalKOs+=1,a.push({type:`ko`,side:c,fighterIndex:L,fishName:I.species.name})),K&&y.hp>0){let e=C(p);if(e!==null){let t=p.activeIndex;p.activeIndex=e,a.push({type:`switch`,side:c,fromIndex:t,toIndex:e,forced:!0})}}if(E&&S.benchPct&&p.fighters.forEach((e,n)=>{if(n===p.activeIndex||e.hp<=0)return;let r=Math.max(3,Math.round(O*S.benchPct)-Math.floor(e.card.def/2));e.hp=Math.max(0,e.hp-r),a.push({type:`bench_aoe`,defenderSide:c,targetIndex:n,damage:r,hpAfter:e.hp}),e.hp===0&&(c===`player`?t.stats.playerKOs+=1:t.stats.rivalKOs+=1,a.push({type:`ko`,side:c,fighterIndex:n,fishName:e.species.name}))}),x.reflectPct>0&&z>0&&m.hp>0){let e=Math.max(1,Math.round(z*x.reflectPct));m.hp=Math.max(0,m.hp-e),a.push({type:`reflect`,attackerSide:n,damage:e,hpAfter:m.hp})}for(let e of[c,n]){let r=h(t,e),i=_(r);if(i.hp===0){e===`player`?t.stats.playerKOs+=1:t.stats.rivalKOs+=1;let o=C(r),c=e===`rival`&&o===null&&n===`player`&&L===void 0&&V>0&&z*100>=V*130;if(c&&(t.stats.overkillBonus=!0,t.stats.overkillPct=Math.round((z-V)/V*100)),a.push({type:`ko`,side:e,fighterIndex:r.activeIndex,fishName:i.species.name,...c?{overkill:!0}:{}}),o===null){t.winner=g(e),t.stats.turns=t.round,t.winner===`player`&&((t.tidePhase===`high`||s)&&(t.stats.highTideFinish=!0),s&&(t.stats.tempoFinish=!0)),a.push({type:`battle_end`,winner:t.winner,rounds:t.round,...t.stats.overkillBonus?{overkillBonus:!0}:{}});return}let l=r.activeIndex;r.activeIndex=o,a.push({type:`switch`,side:e,fromIndex:l,toIndex:o,forced:!0})}}}function D(e,t,n){if(e.winner!==null)return[];let r=n?.rng??Math.random,i=n?.rivalAction??w(e,r),a=[],o={player:t,rival:i};for(let t of[`player`,`rival`]){let n=o[t],r=h(e,t);if(n.type===`switch`){if(n.targetIndex!==r.activeIndex&&r.fighters[n.targetIndex].hp>0){let e=r.activeIndex;r.activeIndex=n.targetIndex;let i=v(r),o=r.fighters[n.targetIndex];i.pivotShieldPct>0&&(o.shield+=Math.round(o.maxHp*i.pivotShieldPct)),a.push({type:`switch`,side:t,fromIndex:e,toIndex:n.targetIndex})}}else if(n.type===`devour`&&m(r).includes(n.targetIndex)){let e=_(r),i=r.fighters[n.targetIndex];i.hp=0,e.devourAtkPct+=.45;let o=Math.round(e.maxHp*.45);e.hp=Math.min(e.maxHp,e.hp+o),e.shield+=Math.round(e.maxHp*.3),e.inspiredTurns=Math.max(e.inspiredTurns,2),r.energy=Math.min(5,r.energy+2),a.push({type:`devour`,side:t,eaterName:e.species.name,preyIndex:n.targetIndex,preyName:i.species.name,healAmount:o})}}let s=_(e.player),c=_(e.rivalTeam),l=v(e.player),u=v(e.rivalTeam),d=s.card.spd+l.spdFlat-(s.shocked?4:0),f=c.card.spd+u.spdFlat-(c.shocked?4:0);s.shocked=!1,c.shocked=!1;let p=Math.floor(r()*5)-2,y=Math.floor(r()*5)-2,b=d+p,x=f+y,S=b>x?`player`:x>b?`rival`:d>=f?`player`:`rival`,T=g(S);(o.player.type!==`switch`||o.rival.type!==`switch`)&&a.push({type:`speed_check`,firstSide:S,playerBaseSpd:d,playerVariance:p,playerTotal:b,rivalBaseSpd:f,rivalVariance:y,rivalTotal:x});let D=e.modifierId===`speed_blitz`?1.5:1;e.player.tempoGauge+=Math.round((Math.max(6,d)+l.tempoPerTurn)*D),e.rivalTeam.tempoGauge+=Math.round((Math.max(6,f)+u.tempoPerTurn)*D);for(let[t,n]of[S,T].entries()){if(e.winner!==null)break;let i=o[n];(i.type===`attack`||i.type===`skill`)&&E(e,n,i.type===`skill`,t===0,a,r,!1);let s=h(e,n);e.winner===null&&s.tempoGauge>=100&&_(s).hp>0&&(s.tempoGauge-=100,E(e,n,!1,!0,a,r,!0))}if(e.winner!==null)return a;let O=e.tidePhase===`low`?1.15:1;for(let t of[`player`,`rival`]){let n=h(e,t),r=_(n);if(r.hp>0){let e=v(n);if(e.healPct>0&&r.hp<r.maxHp){let i=Math.max(2,Math.round(r.maxHp*e.healPct*O));r.hp=Math.min(r.maxHp,r.hp+i),a.push({type:`bench_heal`,side:t,fighterIndex:n.activeIndex,amount:i,hpAfter:r.hp})}e.hasSwarmRamp&&(n.swarmStacks=Math.min(4,n.swarmStacks+1)),r.inspiredTurns>0&&--r.inspiredTurns,r.chumTurns>0&&--r.chumTurns}}e.round+=1,e.stats.turns=e.round,e.player.energy=Math.min(5,e.player.energy+1),e.rivalTeam.energy=Math.min(5,e.rivalTeam.energy+1);let k=e.modifierId===`high_tide_surge`||!!e.bossTrait?.forceHighTide,A=!1;if(k?(e.tidePhase=`high`,e.tideTurnsLeft=e.modifierId===`high_tide_surge`?99:2):(--e.tideTurnsLeft,e.tideTurnsLeft<=0&&(e.tidePhase=e.tidePhase===`low`?`high`:`low`,e.tideTurnsLeft=2,A=!0)),a.push({type:`round_start`,round:e.round,playerEnergy:e.player.energy,rivalEnergy:e.rivalTeam.energy,tidePhase:e.tidePhase,tideTurnsLeft:e.tideTurnsLeft}),A&&a.push({type:`tide_shift`,phase:e.tidePhase}),e.bossTrait){let t=e.bossTrait,n=_(e.rivalTeam);if(n.isBoss&&n.hp>0){if(t.shieldTurnInterval&&t.shieldTurnInterval>0&&e.round%t.shieldTurnInterval===0){let e=Math.max(6,Math.round(n.maxHp*(t.shieldPct??.2)));n.shield+=e,a.push({type:`boss_trait`,side:`rival`,traitName:t.name,effect:`shield`,amount:e})}t.chargeTurnInterval&&t.chargeTurnInterval>1&&e.round%t.chargeTurnInterval===t.chargeTurnInterval-1&&(n.bossCharged=!0,a.push({type:`boss_trait`,side:`rival`,traitName:t.name,effect:`charge_telegraph`}))}}for(let t of[`player`,`rival`]){if(e.winner!==null)break;let n=h(e,t),r=_(n);if(r.hp>0&&r.poisonTurns>0){let i=Math.max(3,Math.round(r.maxHp*.11));if(r.hp=Math.max(0,r.hp-i),--r.poisonTurns,a.push({type:`poison_tick`,side:t,fighterIndex:n.activeIndex,damage:i,hpAfter:r.hp}),r.hp===0){t===`player`?e.stats.playerKOs+=1:e.stats.rivalKOs+=1,a.push({type:`ko`,side:t,fighterIndex:n.activeIndex,fishName:r.species.name});let i=C(n);if(i===null)e.winner=g(t),e.stats.turns=e.round,e.winner===`player`&&e.tidePhase===`high`&&(e.stats.highTideFinish=!0),a.push({type:`battle_end`,winner:e.winner,rounds:e.round});else{let e=n.activeIndex;n.activeIndex=i,a.push({type:`switch`,side:t,fromIndex:e,toIndex:i,forced:!0})}}}}return a}function O(e,t){if(e.winner!==`player`)return[];let n=t??e.encounter,r=[];for(let t of n.challenges){let i=!1;switch(t.id){case`speed_clear`:i=e.stats.turns<=(t.maxTurns??6);break;case`clean_sweep`:i=e.stats.playerKOs===0;break;case`underdog_budget`:i=n.budgetCap===null?e.stats.hasCommonInTeam:e.stats.playerTeamBudget<=n.budgetCap-(t.maxBudgetDelta??1);break;case`tide_finisher`:i=e.stats.highTideFinish||e.stats.tempoFinish;break;case`class_counter`:i=e.stats.edgeHits>=(t.minEdgeHits??3)}i&&r.push(t.id)}return r}function k(e,t,n){let r=t??e.encounter,i=e.winner??`rival`,a=O(e,r),o=0,s=0;for(let e of r.challenges)a.includes(e.id)&&(o+=e.stars,s+=e.bonusCoins);let c=i===`player`?n?.isFirstWin===!1?r.rewards.rematchCoins:r.rewards.firstWinCoins:0,l=i===`player`?c+s:0,u=i===`player`&&!!e.stats.overkillBonus,d=u&&l>0?Math.max(1,Math.round(l*f)):0;return{encounterId:r.id,encounterKind:r.kind,winner:i,rounds:e.stats.turns,playerKOs:e.stats.playerKOs,edgeHits:e.stats.edgeHits,highTideFinish:e.stats.highTideFinish,playerTeamBudget:e.stats.playerTeamBudget,completedChallengeIds:a,starsEarned:o,coinsEarned:l,overkillBonus:u,overkillBonusCoins:d,isFirstWin:n?.isFirstWin,bossRegionId:r.kind===`ocean_boss`?r.regionId:void 0,bossTier:r.bossTier,bossSpeciesId:r.bossSpeciesId,waveReached:r.waveIndex}}var A=new URL(`albacore_tuna-Cj96PxX4.webp`,import.meta.url).href,j=new URL(`anchovy-DenYVCTX.webp`,import.meta.url).href,ee=new URL(`astral_angler-iXmZPU32.webp`,import.meta.url).href,M=new URL(`atlantic_bonito-DwMPsPw1.webp`,import.meta.url).href,N=new URL(`bell_octopus-CZ_Bb0BN.webp`,import.meta.url).href,P=new URL(`blue_mackerel-CrruJy4g.webp`,import.meta.url).href,F=new URL(`blue_marlin-7nhBX_pp.webp`,import.meta.url).href,te=new URL(`bluefin_trevally-CgGs13is.webp`,import.meta.url).href,ne=new URL(`bluespotted_ray-CDaAK07Y.webp`,import.meta.url).href,I=new URL(`butterflyfish-Ceqa4vM3.webp`,import.meta.url).href,L=new URL(`cathedral_ray-CgOnaswd.webp`,import.meta.url).href,re=new URL(`chime_jelly-D7uULpjN.webp`,import.meta.url).href,R=new URL(`clownfish-CeceQ5ne.webp`,import.meta.url).href,z=new URL(`coelacanth_prime-BN74mG3b.webp`,import.meta.url).href,B=new URL(`compass_nautilus-BEfj0Fd1.webp`,import.meta.url).href,ie=new URL(`dunkleosteus-ymCb2Hb_.webp`,import.meta.url).href,V=new URL(`fan_seahorse-BCsWfL3O.webp`,import.meta.url).href,H=new URL(`flying_fish-B99BW3A8.webp`,import.meta.url).href,U=new URL(`fog_lanternfish-CcWAEFVm.webp`,import.meta.url).href,W=new URL(`garfish-BJQQwPBv.webp`,import.meta.url).href,G=new URL(`ghost_sturgeon-Zw-q3eOL.webp`,import.meta.url).href,ae=new URL(`giant_moray-BSOlV7e5.webp`,import.meta.url).href,K=new URL(`gilthead_bream-BY8AMQY6.webp`,import.meta.url).href,q=new URL(`glassfin_ray-yk6net01.webp`,import.meta.url).href,oe=new URL(`goatfish-XaRM_aV1.webp`,import.meta.url).href,se=new URL(`horizon_leviathan-qkFT6ify.webp`,import.meta.url).href,ce=new URL(`jack_mackerel-DVP5D7ev.webp`,import.meta.url).href,le=new URL(`kronosaurus-BP9CDkvy.webp`,import.meta.url).href,ue=new URL(`lagoon_crown_koi-DVvKXrn2.webp`,import.meta.url).href,de=new URL(`loch_ness_monster-BbLQGk8C.webp`,import.meta.url).href,fe=new URL(`longnose_hawkfish-BrW0JFg7.webp`,import.meta.url).href,pe=new URL(`lumen_nautilus-NhrD1YEL.webp`,import.meta.url).href,me=new URL(`mahi_mahi-BVpga6bU.webp`,import.meta.url).href,he=new URL(`mandarinfish-C_pjKq0X.webp`,import.meta.url).href,ge=new URL(`megalodon-DFpr6rx7.webp`,import.meta.url).href,_e=new URL(`mirrorfin_butterfly-D6-F_bU3.webp`,import.meta.url).href,ve=new URL(`mist_shark-B7Bc8kYB.webp`,import.meta.url).href,ye=new URL(`moonlantern_eel-p86CKLdk.webp`,import.meta.url).href,be=new URL(`mosaic_mantle-keAgdbHN.webp`,import.meta.url).href,xe=new URL(`mosasaurus-CcLovYvR.webp`,import.meta.url).href,Se=new URL(`mullet-woij17iY.webp`,import.meta.url).href,Ce=new URL(`oarfish-Ba7hXVTS.webp`,import.meta.url).href,we=new URL(`obsidian_fangtooth-DrF84ZgO.webp`,import.meta.url).href,Te=new URL(`ocean_sunfish-DWJVo9fn.webp`,import.meta.url).href,Ee=new URL(`parrotfish-C2JNl8uq.webp`,import.meta.url).href,De=new URL(`prism_kraken-DA-BKjXk.webp`,import.meta.url).href,Oe=new URL(`rainbow_runner-CLi5grh4.webp`,import.meta.url).href,ke=new URL(`red_lionfish-C0AWQ9-e.webp`,import.meta.url).href,Ae=new URL(`sailfish-BhZA2ddG.webp`,import.meta.url).href,je=new URL(`sardine-BWmTre4K.webp`,import.meta.url).href,Me=new URL(`sergeant_major-BxmjqIc6.webp`,import.meta.url).href,Ne=new URL(`shroud_eel-sMTNX2oi.webp`,import.meta.url).href,Pe=new URL(`silver_barracuda-BV3JVNyp.webp`,import.meta.url).href,Fe=new URL(`specter_hammerhead-CpwofelG.webp`,import.meta.url).href,Ie=new URL(`starborn_leviathan-BFRMJfEV.webp`,import.meta.url).href,Le=new URL(`starchart_ray-iPKxLgp9.webp`,import.meta.url).href,Re=new URL(`storm_sailer-BA2mcR3y.webp`,import.meta.url).href,ze=new URL(`striped_bream-C3J2gcMb.webp`,import.meta.url).href,Be=new URL(`surgeonfish-CWNGzhCO.webp`,import.meta.url).href,Ve=new URL(`swordfish-j9A5m5kh.webp`,import.meta.url).href,He=new URL(`the_ninth_wave-hwyBPAM0.webp`,import.meta.url).href,Ue=new URL(`tide_stag-wrLy_anc.webp`,import.meta.url).href,We=new URL(`triggerfish-rjaTNJMq.webp`,import.meta.url).href,Ge=new URL(`void_mantis-Bqn3al0X.webp`,import.meta.url).href,Ke=new URL(`wahoo-DCEbq4kS.webp`,import.meta.url).href,qe=new URL(`wandering_atoll_whale-GV2ojY7D.webp`,import.meta.url).href,Je=new URL(`xenofin_stalker-BHrQe3PL.webp`,import.meta.url).href,Ye=new URL(`yellowfin_tuna-f4iPNniV.webp`,import.meta.url).href,Xe=new URL(`battle_arena_board_low_tide_v01-CRqMn3Fb.webp`,import.meta.url).href,Ze=new URL(`battle_arena_board_v01-DLGHFsUA.webp`,import.meta.url).href,Qe=new URL(`cinzel-D6OAyMmL.woff2`,import.meta.url).href,$e=new URL(`btn_attack-D2OA-owX.webp`,import.meta.url).href,et=new URL(`btn_skill-DbZsTdWO.webp`,import.meta.url).href,tt=new URL(`btn_switch-epogFM8T.webp`,import.meta.url).href,nt=new URL(`crystal_dim-YhNNc0Yw.webp`,import.meta.url).href,rt=new URL(`crystal_lit-b15PSJVC.webp`,import.meta.url).href,it=new URL(`damage_splat-SY65xxVE.webp`,import.meta.url).href,at=new URL(`dock-B5m7iY-y.webp`,import.meta.url).href,ot=new URL(`event_ribbon-eRd9I7hm.webp`,import.meta.url).href,st=new URL(`battle_frame_abyssal-wBW6R9ow.webp`,import.meta.url).href,ct=new URL(`battle_frame_ancient-B1ImzQy9.webp`,import.meta.url).href,lt=new URL(`battle_frame_common-D4BqlVnD.webp`,import.meta.url).href,ut=new URL(`battle_frame_exotic-SBQ3m5bt.webp`,import.meta.url).href,dt=new URL(`battle_frame_legendary-CaLjZI5t.webp`,import.meta.url).href,ft=new URL(`battle_frame_mythic-ILCT6VeM.webp`,import.meta.url).href,pt=new URL(`battle_frame_rare-BfusoR9j.webp`,import.meta.url).href,mt=new URL(`battle_frame_uncommon-IvgKnbVm.webp`,import.meta.url).href,ht=new URL(`heal_aura-C6kWU67L.webp`,import.meta.url).href,gt=new URL(`ico_atk-CPcPVhqD.webp`,import.meta.url).href,_t=new URL(`ico_bench-pPtsJufN.webp`,import.meta.url).href,vt=new URL(`ico_def-ycjal-k2.webp`,import.meta.url).href,yt=new URL(`ico_edge-h9PR3Vsi.webp`,import.meta.url).href,bt=new URL(`ico_hp-CqEM_acU.webp`,import.meta.url).href,xt=new URL(`ico_spd-DGoFsQQi.webp`,import.meta.url).href,St=new URL(`inspect_panel-CLiGi3Su.webp`,import.meta.url).href,Ct=new URL(`role_apex-BtM8H5mI.webp`,import.meta.url).href,wt=new URL(`role_disruptor-CQpUfFR8.webp`,import.meta.url).href,Tt=new URL(`role_prey-DB1BBO7W.webp`,import.meta.url).href,Et=new URL(`role_striker-BAgTihxx.webp`,import.meta.url).href,Dt=new URL(`role_tank-DTvqMsO0.webp`,import.meta.url).href,Ot=new URL(`ruby_dim-mthcVuQP.webp`,import.meta.url).href,kt=new URL(`ruby_lit-BslZ5qBA.webp`,import.meta.url).href,At=new URL(`splat_heal-DyJrMd8P.webp`,import.meta.url).href,jt=new URL(`splat_heavy-io7K77c4.webp`,import.meta.url).href,Mt=new URL(`splat_light-DevNwTmW.webp`,import.meta.url).href,Nt=new URL(`splat_massive-C_pXMhJL.webp`,import.meta.url).href,Pt=new URL(`splat_poison-BpUVijaM.webp`,import.meta.url).href,Ft=new URL(`splat_solid-dN0AaMYF.webp`,import.meta.url).href,It=new URL(`tide_high-BlEzfBSE.webp`,import.meta.url).href,Lt=new URL(`tide_low-C57czwJX.webp`,import.meta.url).href,Rt=new URL(`tile_frame-BfoYkILZ.webp`,import.meta.url).href,zt=new URL(`topbar-BSj28IUU.webp`,import.meta.url).href,Bt=new URL(`vfx_abyssal_vortex-BRlw9c2I.webp`,import.meta.url).href,Vt=new URL(`vfx_buff_flare-DWRXSf7d.webp`,import.meta.url).href,Ht=new URL(`vfx_chum_frenzy-CRYRkXUU.webp`,import.meta.url).href,Ut=new URL(`vfx_energy_siphon-DFQktLkn.webp`,import.meta.url).href,Wt=new URL(`vfx_harpoon_hook-CUBZTlNm.webp`,import.meta.url).href,Gt=new URL(`vfx_heal_heart_burst-CqlsDH2h.webp`,import.meta.url).href,Kt=new URL(`vfx_heal_heart_mote-D5ApvcGo.webp`,import.meta.url).href,qt=new URL(`vfx_heal_orb_bloom-BxzaoG77.webp`,import.meta.url).href,Jt=new URL(`vfx_heal_pillar-o3hMlq8V.webp`,import.meta.url).href,Yt=new URL(`vfx_ink_cloud-QT5Uttc5.webp`,import.meta.url).href,Xt=new URL(`vfx_jaws_bite-DYszfnnF.webp`,import.meta.url).href,Zt=new URL(`vfx_ko_shatter-Bg5jLfoj.webp`,import.meta.url).href,Qt=new URL(`vfx_lightning-BoOcyiUQ.webp`,import.meta.url).href,$t=new URL(`vfx_shield_barrier-mNqbtEpb.webp`,import.meta.url).href,en=new URL(`vfx_switch_splash-D5PJBTI2.webp`,import.meta.url).href,tn=new URL(`vfx_thorns_burst-0Vw_HAQf.webp`,import.meta.url).href,nn=new URL(`vfx_tidal_wave-DR1V7IJO.webp`,import.meta.url).href,rn=new URL(`vfx_venom_burst-Bww6sLWU.webp`,import.meta.url).href,an=new URL(`vfx_water_slash_arc-Vg0K2Qcc.webp`,import.meta.url).href,on=new URL(`water_slash-BIAfSG6p.webp`,import.meta.url).href,sn=Object.assign({"../assets/ui/battle_kit/btn_attack.webp":$e,"../assets/ui/battle_kit/btn_skill.webp":et,"../assets/ui/battle_kit/btn_switch.webp":tt,"../assets/ui/battle_kit/crystal_dim.webp":nt,"../assets/ui/battle_kit/crystal_lit.webp":rt,"../assets/ui/battle_kit/damage_splat.webp":it,"../assets/ui/battle_kit/dock.webp":at,"../assets/ui/battle_kit/event_ribbon.webp":ot,"../assets/ui/battle_kit/frames/battle_frame_abyssal.webp":st,"../assets/ui/battle_kit/frames/battle_frame_ancient.webp":ct,"../assets/ui/battle_kit/frames/battle_frame_common.webp":lt,"../assets/ui/battle_kit/frames/battle_frame_exotic.webp":ut,"../assets/ui/battle_kit/frames/battle_frame_legendary.webp":dt,"../assets/ui/battle_kit/frames/battle_frame_mythic.webp":ft,"../assets/ui/battle_kit/frames/battle_frame_rare.webp":pt,"../assets/ui/battle_kit/frames/battle_frame_uncommon.webp":mt,"../assets/ui/battle_kit/heal_aura.webp":ht,"../assets/ui/battle_kit/ico_atk.webp":gt,"../assets/ui/battle_kit/ico_bench.webp":_t,"../assets/ui/battle_kit/ico_def.webp":vt,"../assets/ui/battle_kit/ico_edge.webp":yt,"../assets/ui/battle_kit/ico_hp.webp":bt,"../assets/ui/battle_kit/ico_spd.webp":xt,"../assets/ui/battle_kit/inspect_panel.webp":St,"../assets/ui/battle_kit/role_apex.webp":Ct,"../assets/ui/battle_kit/role_disruptor.webp":wt,"../assets/ui/battle_kit/role_prey.webp":Tt,"../assets/ui/battle_kit/role_striker.webp":Et,"../assets/ui/battle_kit/role_tank.webp":Dt,"../assets/ui/battle_kit/ruby_dim.webp":Ot,"../assets/ui/battle_kit/ruby_lit.webp":kt,"../assets/ui/battle_kit/splat_heal.webp":At,"../assets/ui/battle_kit/splat_heavy.webp":jt,"../assets/ui/battle_kit/splat_light.webp":Mt,"../assets/ui/battle_kit/splat_massive.webp":Nt,"../assets/ui/battle_kit/splat_poison.webp":Pt,"../assets/ui/battle_kit/splat_solid.webp":Ft,"../assets/ui/battle_kit/tide_high.webp":It,"../assets/ui/battle_kit/tide_low.webp":Lt,"../assets/ui/battle_kit/tile_frame.webp":Rt,"../assets/ui/battle_kit/topbar.webp":zt,"../assets/ui/battle_kit/vfx_abyssal_vortex.webp":Bt,"../assets/ui/battle_kit/vfx_buff_flare.webp":Vt,"../assets/ui/battle_kit/vfx_chum_frenzy.webp":Ht,"../assets/ui/battle_kit/vfx_energy_siphon.webp":Ut,"../assets/ui/battle_kit/vfx_harpoon_hook.webp":Wt,"../assets/ui/battle_kit/vfx_heal_heart_burst.webp":Gt,"../assets/ui/battle_kit/vfx_heal_heart_mote.webp":Kt,"../assets/ui/battle_kit/vfx_heal_orb_bloom.webp":qt,"../assets/ui/battle_kit/vfx_heal_pillar.webp":Jt,"../assets/ui/battle_kit/vfx_ink_cloud.webp":Yt,"../assets/ui/battle_kit/vfx_jaws_bite.webp":Xt,"../assets/ui/battle_kit/vfx_ko_shatter.webp":Zt,"../assets/ui/battle_kit/vfx_lightning.webp":Qt,"../assets/ui/battle_kit/vfx_shield_barrier.webp":$t,"../assets/ui/battle_kit/vfx_switch_splash.webp":en,"../assets/ui/battle_kit/vfx_thorns_burst.webp":tn,"../assets/ui/battle_kit/vfx_tidal_wave.webp":nn,"../assets/ui/battle_kit/vfx_venom_burst.webp":rn,"../assets/ui/battle_kit/vfx_water_slash_arc.webp":an,"../assets/ui/battle_kit/water_slash.webp":on});function J(e){let t=e.replace(/^\/+/,``);return sn[`../assets/ui/battle_kit/${t.replace(/\.png$/i,`.webp`)}`]??sn[`../assets/ui/battle_kit/${t}`]??``}var cn={atk:{glow:`#fb923c`,core:`#fef08a`,rgb:`251, 146, 60`},def:{glow:`#38bdf8`,core:`#e0f2fe`,rgb:`56, 189, 248`},heal:{glow:`#34d399`,core:`#d1fae5`,rgb:`52, 211, 153`},spd:{glow:`#22d3ee`,core:`#ffffff`,rgb:`34, 211, 238`},crit:{glow:`#f43f5e`,core:`#fde047`,rgb:`244, 63, 94`},energy:{glow:`#f59e0b`,core:`#fef3c7`,rgb:`245, 158, 11`}},ln=class{canvas=null;ctx=null;particles=[];slashes=[];bolts=[];rings=[];shieldHexes=[];hooks=[];tideWaves=[];flyingShields=[];additiveSprites=[];screenFlashes=[];spellImgs={};slashSpriteImg=null;healAuraImg=null;spriteSlashes=[];healBlooms=[];auraLinks=[];rafId=null;lastTs=0;hitstopUntil=0;glowSpriteCache=new Map;auraMoteCache=new Map;getGlowSprite(e){let t=this.glowSpriteCache.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=32,n.height=32;let r=n.getContext(`2d`);if(r){let t=r.createRadialGradient(16,16,1,16,16,15);t.addColorStop(0,`#ffffff`),t.addColorStop(.32,e),t.addColorStop(1,`rgba(0, 0, 0, 0)`),r.fillStyle=t,r.fillRect(0,0,32,32)}return this.glowSpriteCache.set(e,n),n}getAuraMoteSprite(e){let t=this.auraMoteCache.get(e);if(t)return t;let n=cn[e],r=document.createElement(`canvas`);r.width=24,r.height=24;let i=r.getContext(`2d`);if(i){let e=i.createRadialGradient(12,12,0,12,12,11);e.addColorStop(0,n.core),e.addColorStop(.45,`rgba(${n.rgb}, 0.65)`),e.addColorStop(1,`rgba(${n.rgb}, 0)`),i.fillStyle=e,i.fillRect(0,0,24,24)}return this.auraMoteCache.set(e,r),r}prefersReducedMotion(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}constructor(){let e=J(`water_slash.png`);if(e){let t=new Image;t.src=e,t.onload=()=>{this.slashSpriteImg=t}}let t=J(`heal_aura.png`);if(t){let e=new Image;e.src=t,e.onload=()=>{this.healAuraImg=e}}for(let[e,t]of[[`lightning`,`vfx_lightning.png`],[`tidal_wave`,`vfx_tidal_wave.png`],[`venom_burst`,`vfx_venom_burst.png`],[`jaws_bite`,`vfx_jaws_bite.png`],[`shield_barrier`,`vfx_shield_barrier.png`],[`abyssal_vortex`,`vfx_abyssal_vortex.png`],[`switch_splash`,`vfx_switch_splash.png`],[`ko_shatter`,`vfx_ko_shatter.png`],[`buff_flare`,`vfx_buff_flare.png`],[`heal_pillar`,`vfx_heal_pillar.png`],[`heal_orb_bloom`,`vfx_heal_orb_bloom.png`],[`heal_heart_burst`,`vfx_heal_heart_burst.png`],[`heal_heart_mote`,`vfx_heal_heart_mote.png`],[`water_slash_arc`,`vfx_water_slash_arc.png`],[`ink_cloud`,`vfx_ink_cloud.png`],[`chum_frenzy`,`vfx_chum_frenzy.png`],[`thorns_burst`,`vfx_thorns_burst.png`],[`harpoon_hook`,`vfx_harpoon_hook.png`],[`energy_siphon`,`vfx_energy_siphon.png`]]){let n=J(t);if(!n)continue;let r=new Image;r.src=n,r.onload=()=>{this.spellImgs[e]=r}}}triggerHitstop(e=90){if(this.prefersReducedMotion()||e<=0)return;let t=performance.now()+e;t>this.hitstopUntil&&(this.hitstopUntil=t),this.ensureLoop()}flashScreen(e,t=.42,n=.42){this.prefersReducedMotion()||(this.screenFlashes.push({color:e,alpha:t,life:n,maxLife:n}),this.ensureLoop())}spawnAdditive(e,t,n,r){let i=(r.duration??.62)*1.65;this.additiveSprites.push({key:e,from:t,to:n,size:r.size,startScale:r.startScale??.45,endScale:r.endScale??1.22,rot:r.rot??0,vrot:r.vrot??0,life:i,maxLife:i})}setAuraLinks(e){this.auraLinks=e,e.length>0&&this.ensureLoop()}attach(e){this.canvas=e;let t=Math.min(window.devicePixelRatio||1,2),n=e.getBoundingClientRect(),r=Math.max(390,Math.round(n.width||390)),i=Math.max(720,Math.round(n.height||720));e.width=r*t,e.height=i*t,this.ctx=e.getContext(`2d`),this.ctx&&this.ctx.setTransform(t,0,0,t,0,0)}centerOf(e){if(!e||!this.canvas)return{x:195,y:300};let t=this.canvas.getBoundingClientRect(),n=e.getBoundingClientRect();return{x:n.left-t.left+n.width/2,y:n.top-t.top+n.height/2}}playSwitchPortal(e){this.spawnAdditive(`switch_splash`,e,e,{size:220,startScale:.35,endScale:1.22,vrot:4.5,duration:.56}),this.rings.push({x:e.x,y:e.y,r:14,maxR:92,color:`#38bdf8`,life:.42,maxLife:.42,lineWidth:5}),this.spawnSparks(e,18,`#7ef3ff`,165),this.ensureLoop()}playKoShatter(e){this.spawnAdditive(`ko_shatter`,e,e,{size:295,startScale:.4,endScale:1.38,vrot:.9,duration:.78}),this.flashScreen(`#fde047`,.48,.32),this.rings.push({x:e.x,y:e.y,r:12,maxR:125,color:`#fb923c`,life:.48,maxLife:.48,lineWidth:7}),this.rings.push({x:e.x,y:e.y,r:10,maxR:95,color:`#7ef3ff`,life:.4,maxLife:.4,lineWidth:4});for(let t=0;t<28;t++){let n=t/28*Math.PI*2,r=90+Math.random()*190;this.particles.push({x:e.x,y:e.y,vx:Math.cos(n)*r,vy:Math.sin(n)*r-30,size:5+Math.random()*5,life:.62,maxLife:.62,color:t%2==0?`#fbbf24`:`#7ef3ff`,shape:`shard`,rot:n,vrot:12})}this.ensureLoop()}playOverkillBurst(e){this.spawnAdditive(`ko_shatter`,e,e,{size:320,startScale:.45,endScale:1.48,vrot:1.2,duration:.86}),this.spawnAdditive(`buff_flare`,e,{x:e.x,y:e.y-18},{size:240,startScale:.5,endScale:1.32,duration:.72}),this.flashScreen(`#fbbf24`,.54,.36),this.rings.push({x:e.x,y:e.y,r:16,maxR:148,color:`#fde047`,life:.54,maxLife:.54,lineWidth:8}),this.rings.push({x:e.x,y:e.y,r:10,maxR:112,color:`#f43f5e`,life:.44,maxLife:.44,lineWidth:5});let t=this.prefersReducedMotion()?10:34;for(let n=0;n<t;n++){let r=n/t*Math.PI*2,i=110+Math.random()*210;this.particles.push({x:e.x,y:e.y,vx:Math.cos(r)*i,vy:Math.sin(r)*i-40,size:5.5+Math.random()*5.5,life:.68,maxLife:.68,color:n%3==0?`#fde047`:n%3==1?`#fb7185`:`#fffbeb`,shape:`shard`,rot:r,vrot:14})}this.ensureLoop()}playBuffFlare(e){this.spawnAdditive(`buff_flare`,e,{x:e.x,y:e.y-14},{size:195,startScale:.6,endScale:1.15,duration:.56}),this.ensureLoop()}playTideTransition(e){this.tideWaves.push({phase:e,life:1.35,maxLife:1.35});let t=e===`high`?`#38bdf8`:`#f59e0b`;for(let n=0;n<28;n++)this.particles.push({x:Math.random()*390,y:e===`high`?620:120,vx:(Math.random()-.5)*40,vy:e===`high`?-(260+Math.random()*180):260+Math.random()*180,size:5+Math.random()*6,life:.72,maxLife:.72,color:n%3==0?`#ffffff`:t,shape:`bubble`});this.ensureLoop()}playPassivePulse(e,t,n){let r=cn[n],i=n===`def`?`hex`:n===`heal`?`petal`:n===`energy`?`shard`:`spark`,a=n===`def`?7:12;for(let n=0;n<a;n++){let o=n/a,s=e.x+(t.x-e.x)*o+(Math.random()-.5)*14,c=e.y+(t.y-e.y)*o+(Math.random()-.5)*14;this.particles.push({x:s,y:c,vx:(t.x-e.x)*.55+(Math.random()-.5)*24,vy:(t.y-e.y)*.55+(Math.random()-.5)*24,size:i===`hex`?7:3.5+Math.random()*3.5,life:.42,maxLife:.42,color:n%2==0?r.glow:r.core,shape:i,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*6})}n===`def`?this.shieldHexes.push({x:t.x,y:t.y,life:.48,maxLife:.48,color:`#38bdf8`}):n===`crit`?this.rings.push({x:t.x,y:t.y,r:44,maxR:8,color:`#f43f5e`,life:.34,maxLife:.34,lineWidth:3,implode:!0}):this.rings.push({x:t.x,y:t.y,r:12,maxR:58,color:r.glow,life:.36,maxLife:.36,lineWidth:3}),this.ensureLoop()}playImpact(e,t,n,r){let i=!!r?.isCrit,a=Math.max(.72,Math.min(1.55,r?.intensity??1));if(e===`slash`||e===`pierce`){let r=i?`#ffd84d`:e===`pierce`?`#38bdf8`:`#7ef3ff`,o=t.y>n.y?-1:1;this.spawnAdditive(`water_slash_arc`,{x:n.x-42,y:n.y+o*28},{x:n.x+36,y:n.y-o*24},{size:Math.round((i?245:e===`pierce`?225:190)*a),startScale:.72,endScale:1.24,rot:o<0?-.65:2.45,vrot:o<0?1.85:-1.85,duration:.44}),(i||e===`pierce`||a>=1.22)&&this.spawnAdditive(`water_slash_arc`,{x:n.x+42,y:n.y+o*24},{x:n.x-34,y:n.y-o*22},{size:Math.round((i?230:205)*a),startScale:.65,endScale:1.18,rot:o<0?1.15:-1.95,vrot:o<0?-1.95:1.95,duration:.48}),e===`pierce`?(this.spawnAdditive(`lightning`,n,n,{size:Math.round(215*a),startScale:.55,endScale:1.18,duration:.46}),this.flashScreen(`#38bdf8`,Math.min(.55,.32*a),.34)):(i||a>=1.25)&&this.flashScreen(i?`#fde047`:`#7ef3ff`,Math.min(.5,.28*a),.32);let s=e===`pierce`||i||a>=1.25?2:1;for(let t=0;t<s;t++)this.slashes.push({x:n.x+(t===1?8:-6),y:n.y,angle:e===`pierce`?t===0?-.35:.35:t===0?-.68:.68,length:Math.round((i?136:e===`pierce`?124:94)*a),width:Math.round((i?12:e===`pierce`?10:8)*a),color:r,life:.36,maxLife:.36});this.spawnSparks(n,Math.round((i?32:18)*a),r,Math.round(185*a)),this.rings.push({x:n.x,y:n.y,r:12,maxR:Math.round((i?98:70)*a),color:r,life:.42,maxLife:.42,lineWidth:Math.round((i?6:3.5)*a)})}else if(e===`heavy_bite`||e===`execute_bite`){let t=e===`execute_bite`,r=t?`#ef4444`:i?`#fde047`:`#fb923c`;this.spawnAdditive(`jaws_bite`,{x:n.x,y:n.y-14},n,{size:Math.round((t?268:220)*a),startScale:1.48,endScale:.84,duration:t?.66:.52}),(t||i)&&this.spawnAdditive(`water_slash_arc`,{x:n.x-30,y:n.y+18},{x:n.x+30,y:n.y-18},{size:Math.round(205*a),startScale:.75,endScale:1.25,rot:-.5,vrot:2.2,duration:.42}),a>=1&&this.flashScreen(t?`#ef4444`:`#fb923c`,Math.min(.55,(t?.44:.28)*a),.36),this.rings.push({x:n.x,y:n.y,r:10,maxR:Math.round((t?124:94)*a),color:r,life:.46,maxLife:.46,lineWidth:Math.round(6*a)}),this.spawnSparks(n,Math.round(30*a),r,Math.round(220*a))}else if(e===`shield_slam`){this.spawnAdditive(`shield_barrier`,t,n,{size:215,startScale:.65,endScale:1.28,vrot:4.2,duration:.58}),this.flashScreen(`#38bdf8`,.36,.24),this.rings.push({x:n.x,y:n.y,r:14,maxR:108,color:`#38bdf8`,life:.44,maxLife:.44,lineWidth:6}),this.rings.push({x:n.x,y:n.y,r:10,maxR:78,color:`#fde68a`,life:.36,maxLife:.36,lineWidth:4});for(let e=0;e<18;e++){let t=e/18*Math.PI*2,r=80+Math.random()*140;this.particles.push({x:n.x,y:n.y,vx:Math.cos(t)*r,vy:Math.sin(t)*r,size:6,life:.48,maxLife:.48,color:e%2==0?`#60a5fa`:`#fde68a`,shape:`hex`,rot:t,vrot:6})}}else if(e===`ink_cloud`){this.spawnAdditive(`ink_cloud`,n,n,{size:Math.round(255*a),startScale:.38,endScale:1.28,vrot:1.1,duration:.68}),this.flashScreen(`#6366f1`,.28,.28),this.rings.push({x:n.x,y:n.y,r:12,maxR:Math.round(92*a),color:`#818cf8`,life:.52,maxLife:.52,lineWidth:6});for(let e=0;e<22;e++){let t=Math.random()*Math.PI*2,r=35+Math.random()*115;this.particles.push({x:n.x+(Math.random()-.5)*28,y:n.y+(Math.random()-.5)*28,vx:Math.cos(t)*r,vy:Math.sin(t)*r,size:6+Math.random()*8,life:.68+Math.random()*.24,maxLife:.92,color:e%3==0?`#22d3ee`:e%2==0?`#a855f7`:`#312e81`,shape:`ink`})}}else if(e===`chum`){this.spawnAdditive(`chum_frenzy`,n,n,{size:Math.round(250*a),startScale:.42,endScale:1.26,vrot:4.5,duration:.66}),this.flashScreen(`#dc2626`,.3,.28),this.rings.push({x:n.x,y:n.y,r:14,maxR:Math.round(88*a),color:`#ef4444`,life:.48,maxLife:.48,lineWidth:5});for(let e=0;e<20;e++){let t=Math.random()*Math.PI*2,r=30+Math.random()*95;this.particles.push({x:n.x+(Math.random()-.5)*32,y:n.y+(Math.random()-.5)*28,vx:Math.cos(t)*r,vy:Math.sin(t)*r-22,size:4.5+Math.random()*5,life:.56,maxLife:.56,color:e%2==0?`#ef4444`:`#fb923c`,shape:`bubble`})}}else if(e===`thorns`){this.spawnAdditive(`thorns_burst`,t,n,{size:Math.round(225*a),startScale:.45,endScale:1.22,vrot:3.4,duration:.52});for(let e=0;e<12;e++)this.particles.push({x:t.x+(Math.random()-.5)*36,y:t.y+(Math.random()-.5)*36,vx:(n.x-t.x)*2.2+(Math.random()-.5)*50,vy:(n.y-t.y)*2.2+(Math.random()-.5)*50,size:6.5,life:.42,maxLife:.42,color:e%2==0?`#c084fc`:`#fbbf24`,shape:`shard`,rot:Math.random()*Math.PI,vrot:14,target:n});this.rings.push({x:n.x,y:n.y,r:10,maxR:68,color:`#c084fc`,life:.36,maxLife:.36,lineWidth:4.5})}else if(e===`cleanse`){this.rings.push({x:n.x,y:n.y,r:12,maxR:84,color:`#fef9c3`,life:.5,maxLife:.5,lineWidth:4.5});for(let e=0;e<18;e++)this.particles.push({x:n.x+(Math.random()-.5)*70,y:n.y+30,vx:(Math.random()-.5)*16,vy:-(65+Math.random()*85),size:3.5+Math.random()*3.5,life:.58,maxLife:.58,color:e%2==0?`#ffffff`:`#fde68a`,shape:`spark`})}else if(e===`tempo_surge`){this.rings.push({x:t.x,y:t.y,r:12,maxR:72,color:`#22d3ee`,life:.38,maxLife:.38,lineWidth:4});for(let e=0;e<16;e++)this.particles.push({x:t.x+(Math.random()-.5)*60,y:t.y+(Math.random()-.5)*40,vx:(Math.random()-.5)*40,vy:40+Math.random()*50,size:4,life:.44,maxLife:.44,color:e%2==0?`#67e8f9`:`#ffffff`,shape:`spark`,target:{x:t.x,y:t.y+72}})}else if(e===`prism_maelstrom`){this.spawnAdditive(`abyssal_vortex`,n,n,{size:320,startScale:.35,endScale:1.38,vrot:5.5,duration:.85}),this.spawnAdditive(`venom_burst`,n,n,{size:250,startScale:.4,endScale:1.25,duration:.68}),this.flashScreen(`#c084fc`,.52,.36),this.playImpact(`ink_cloud`,t,n);let e=[`#ec4899`,`#a855f7`,`#22d3ee`,`#fde047`,`#4ade80`];for(let t=0;t<42;t++){let r=t/42*Math.PI*2,i=85+Math.random()*175;this.particles.push({x:n.x,y:n.y,vx:Math.cos(r)*i,vy:Math.sin(r)*i,size:5+Math.random()*5,life:.62,maxLife:.62,color:e[t%e.length],shape:`shard`,rot:r,vrot:10})}for(let e of r?.benchTargets??[])this.rings.push({x:e.x,y:e.y,r:10,maxR:78,color:`#ec4899`,life:.48,maxLife:.48,lineWidth:5}),this.spawnSparks(e,14,`#22d3ee`,145)}else if(e===`supernova_tide`){this.spawnAdditive(`abyssal_vortex`,n,n,{size:340,startScale:.3,endScale:1.45,vrot:-6,duration:.9}),this.spawnAdditive(`tidal_wave`,t,n,{size:270,startScale:.6,endScale:1.3,duration:.72}),this.flashScreen(`#38bdf8`,.55,.38),this.rings.push({x:n.x,y:n.y,r:10,maxR:150,color:`#38bdf8`,life:.62,maxLife:.62,lineWidth:8});for(let e=0;e<44;e++){let t=e/44*Math.PI*2,r=95+Math.random()*190;this.particles.push({x:n.x,y:n.y,vx:Math.cos(t)*r,vy:Math.sin(t)*r,size:4+Math.random()*5,life:.65,maxLife:.65,color:e%3==0?`#fde047`:e%3==1?`#38bdf8`:`#c084fc`,shape:`shard`,rot:t,vrot:8})}for(let e of r?.benchTargets??[])this.rings.push({x:e.x,y:e.y,r:10,maxR:84,color:`#38bdf8`,life:.5,maxLife:.5,lineWidth:5}),this.spawnSparks(e,16,`#fde047`,155)}else if(e===`bolt`){this.spawnAdditive(`lightning`,{x:n.x,y:n.y-55},{x:n.x,y:n.y-35},{size:255,startScale:.85,endScale:1.18,duration:.56}),this.flashScreen(`#7be8ff`,.44,.26);let e=this.buildLightning(t,n,8);this.bolts.push({points:e,color:`#7be8ff`,life:.34,maxLife:.34,width:i?5.5:3.8}),this.spawnSparks(n,i?30:22,`#ffd84d`,210),this.rings.push({x:n.x,y:n.y,r:10,maxR:84,color:`#7be8ff`,life:.36,maxLife:.36,lineWidth:5})}else if(e===`venom`){this.spawnAdditive(`venom_burst`,n,n,{size:245,startScale:.38,endScale:1.24,vrot:.6,duration:.68}),this.flashScreen(`#4ade80`,.34,.26);for(let e=0;e<24;e++){let t=Math.random()*Math.PI*2,r=25+Math.random()*95;this.particles.push({x:n.x+(Math.random()-.5)*36,y:n.y+(Math.random()-.5)*28,vx:Math.cos(t)*r,vy:Math.sin(t)*r-38,size:5+Math.random()*7,life:.58+Math.random()*.24,maxLife:.82,color:e%2==0?`#a855f7`:`#4ade80`,shape:`bubble`})}this.rings.push({x:n.x,y:n.y,r:14,maxR:86,color:`#a855f7`,life:.44,maxLife:.44,lineWidth:5})}else if(e===`wave`){this.spawnAdditive(`tidal_wave`,{x:t.x,y:(t.y+n.y)*.5},n,{size:285,startScale:.6,endScale:1.28,duration:.72}),this.flashScreen(`#38bdf8`,.38,.28);let e=[n,...r?.benchTargets??[]];for(let t of e)this.rings.push({x:t.x,y:t.y,r:16,maxR:96,color:`#38bdf8`,life:.46,maxLife:.46,lineWidth:6}),this.spawnSparks(t,16,`#7ef3ff`,175)}else if(e===`abyssal_crush`){this.spawnAdditive(`abyssal_vortex`,n,n,{size:300,startScale:.32,endScale:1.32,vrot:5,duration:.78}),this.flashScreen(`#a855f7`,.46,.32),this.rings.push({x:n.x,y:n.y,r:12,maxR:128,color:`#22d3ee`,life:.52,maxLife:.52,lineWidth:7});for(let e=0;e<36;e++){let t=e/36*Math.PI*2,r=95+Math.random()*170;this.particles.push({x:n.x,y:n.y,vx:Math.cos(t)*r,vy:Math.sin(t)*r,size:5+Math.random()*5,life:.56,maxLife:.56,color:e%2==0?`#a855f7`:`#22d3ee`,shape:`shard`,rot:t,vrot:(Math.random()-.5)*12})}if(r?.benchTargets)for(let e of r.benchTargets)this.rings.push({x:e.x,y:e.y,r:10,maxR:74,color:`#a855f7`,life:.44,maxLife:.44,lineWidth:5}),this.spawnSparks(e,12,`#22d3ee`,135)}else if(e===`shield`){this.spawnAdditive(`shield_barrier`,n,n,{size:210,startScale:.5,endScale:1.12,vrot:1.4,duration:.68}),this.rings.push({x:n.x,y:n.y,r:22,maxR:86,color:`#60a5fa`,life:.46,maxLife:.46,lineWidth:5});for(let e=0;e<12;e++){let t=e/12*Math.PI*2;this.particles.push({x:n.x+Math.cos(t)*44,y:n.y+Math.sin(t)*44,vx:Math.cos(t)*28,vy:Math.sin(t)*28,size:6.5,life:.52,maxLife:.52,color:e%2==0?`#60a5fa`:`#fde68a`,shape:`hex`,rot:t,vrot:3})}}else if(e===`heal`){this.spawnAdditive(`heal_pillar`,{x:n.x,y:n.y+24},{x:n.x,y:n.y-20},{size:Math.round(230*a),startScale:.65,endScale:1.12,duration:.72}),this.spawnAdditive(`heal_heart_burst`,{x:n.x,y:n.y+12},{x:n.x,y:n.y-26},{size:Math.round(255*a),startScale:.45,endScale:1.2,duration:.84}),this.flashScreen(`#34d399`,.2,.36),this.rings.push({x:n.x,y:n.y+10,r:14,maxR:92,color:`#34d399`,life:.56,maxLife:.56,lineWidth:4});for(let e=0;e<12;e++)this.particles.push({x:n.x+(Math.random()-.5)*96,y:n.y+36+(Math.random()-.5)*34,vx:(Math.random()-.5)*26,vy:-(68+Math.random()*88),size:18+Math.random()*12,life:.85+Math.random()*.35,maxLife:1.2,color:`#34d399`,shape:`heart`});for(let e=0;e<14;e++)this.particles.push({x:n.x+(Math.random()-.5)*84,y:n.y+34+(Math.random()-.5)*28,vx:(Math.random()-.5)*24,vy:-(60+Math.random()*85),size:3.5+Math.random()*3.5,life:.65+Math.random()*.25,maxLife:.9,color:e%2==0?`#fde68a`:`#a7f3d0`,shape:`spark`})}else if(e===`bench_heal`||e===`lifesteal`){let r=e===`lifesteal`,i=r?n:t,o=r?t:n;for(let e=0;e<8;e++)this.particles.push({x:i.x+(Math.random()-.5)*34,y:i.y+(Math.random()-.5)*34,vx:(o.x-i.x)*1.15+(Math.random()-.5)*58,vy:(o.y-i.y)*1.15+(Math.random()-.5)*58,size:17+Math.random()*9,life:.62+Math.random()*.18,maxLife:.8,color:`#34d399`,shape:`heart`,target:o});this.spawnAdditive(`heal_heart_burst`,o,{x:o.x,y:o.y-18},{size:Math.round(205*a),startScale:.4,endScale:1.16,duration:.72}),this.rings.push({x:o.x,y:o.y,r:12,maxR:78,color:`#34d399`,life:.48,maxLife:.48,lineWidth:3.5});for(let e=0;e<6;e++)this.particles.push({x:o.x+(Math.random()-.5)*72,y:o.y+22,vx:(Math.random()-.5)*20,vy:-(54+Math.random()*68),size:16+Math.random()*8,life:.78,maxLife:.78,color:`#34d399`,shape:`heart`})}else if(e===`siphon`){let e=r?.dockPoint??t;this.spawnAdditive(`energy_siphon`,n,n,{size:Math.round(240*a),startScale:.38,endScale:1.22,vrot:-5.2,duration:.66}),this.rings.push({x:n.x,y:n.y,r:12,maxR:78,color:`#f59e0b`,life:.42,maxLife:.42,lineWidth:4.5});for(let t=0;t<18;t++)this.particles.push({x:n.x+(Math.random()-.5)*44,y:n.y+(Math.random()-.5)*44,vx:(Math.random()-.5)*80,vy:(Math.random()-.5)*80,size:6+Math.random()*4,life:.64,maxLife:.64,color:t%2==0?`#fbbf24`:`#fef08a`,shape:`shard`,rot:Math.random()*Math.PI,vrot:10,target:e})}else if(e===`hook`){let e=Math.atan2(n.y-t.y,n.x-t.x)+Math.PI/4;this.spawnAdditive(`harpoon_hook`,t,n,{size:Math.round(235*a),startScale:.68,endScale:1.2,rot:e,duration:.52}),this.hooks.push({from:t,to:n,life:.48,maxLife:.48}),this.rings.push({x:n.x,y:n.y,r:68,maxR:12,color:`#fbbf24`,life:.44,maxLife:.44,lineWidth:5,implode:!0}),this.spawnSparks(n,24,`#fde047`,190)}else if(e===`surge`){this.rings.push({x:t.x,y:t.y,r:14,maxR:92,color:`#fbbf24`,life:.48,maxLife:.48,lineWidth:5}),this.rings.push({x:t.x,y:t.y,r:10,maxR:64,color:`#ffffff`,life:.34,maxLife:.34,lineWidth:3});for(let e=0;e<20;e++)this.particles.push({x:t.x+(Math.random()-.5)*76,y:t.y+30,vx:(Math.random()-.5)*26,vy:-(70+Math.random()*90),size:4+Math.random()*4,life:.56,maxLife:.56,color:e%2==0?`#fde047`:`#fb923c`,shape:`spark`});this.playImpact(`slash`,t,n,{isCrit:i})}if(r?.shieldBroken)for(let e=0;e<14;e++){let e=Math.random()*Math.PI*2,t=90+Math.random()*140;this.particles.push({x:n.x,y:n.y,vx:Math.cos(e)*t,vy:Math.sin(e)*t-40,size:6+Math.random()*5,life:.48,maxLife:.48,color:`#93c5fd`,shape:`shard`,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*14})}this.ensureLoop()}spawnSparks(e,t,n,r){for(let i=0;i<t;i++){let t=Math.random()*Math.PI*2,a=45+Math.random()*r;this.particles.push({x:e.x,y:e.y,vx:Math.cos(t)*a,vy:Math.sin(t)*a,size:3+Math.random()*4.5,life:.28+Math.random()*.22,maxLife:.5,color:i%4==0?`#ffffff`:n,shape:`spark`})}}buildLightning(e,t,n){let r=[e];for(let i=1;i<n;i++){let a=i/n,o=(1-Math.abs(a-.5)*1.6)*28;r.push({x:e.x+(t.x-e.x)*a+(Math.random()-.5)*o*2,y:e.y+(t.y-e.y)*a+(Math.random()-.5)*o})}return r.push(t),r}ensureLoop(){if(this.rafId!==null)return;this.lastTs=performance.now();let e=t=>{if(t<this.hitstopUntil){this.lastTs=t,this.rafId=requestAnimationFrame(e);return}let n=Math.min(.05,Math.max(.004,(t-this.lastTs)/1e3));this.lastTs=t,this.updateAndDraw(n,t*.001),this.rafId=this.particles.length>0||this.slashes.length>0||this.bolts.length>0||this.rings.length>0||this.shieldHexes.length>0||this.hooks.length>0||this.tideWaves.length>0||this.flyingShields.length>0||this.additiveSprites.length>0||this.screenFlashes.length>0||this.spriteSlashes.length>0||this.healBlooms.length>0||this.auraLinks.length>0?requestAnimationFrame(e):null};this.rafId=requestAnimationFrame(e)}drawHexagon(e,t){e.beginPath();for(let n=0;n<6;n++){let r=n*Math.PI/3-Math.PI/6,i=Math.cos(r)*t,a=Math.sin(r)*t;n===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath()}drawAmbientAuras(e,t){if(this.auraLinks.length!==0){e.save();for(let n=0;n<this.auraLinks.length;n++){let{from:r,to:i,kind:a}=this.auraLinks[n],o=cn[a],s=(r.x+i.x)*.5,c=Math.max(r.y,i.y)+(a===`energy`?14:22)+Math.sin(t*2.1+n)*4,l=e.createLinearGradient(r.x,r.y,i.x,i.y);l.addColorStop(0,`rgba(${o.rgb}, 0.06)`),l.addColorStop(.5,`rgba(${o.rgb}, 0.52)`),l.addColorStop(1,`rgba(${o.rgb}, 0.14)`),e.lineCap=`round`,e.beginPath(),e.moveTo(r.x,r.y),e.quadraticCurveTo(s,c,i.x,i.y),e.strokeStyle=`rgba(${o.rgb}, 0.24)`,e.lineWidth=a===`spd`?8:13,e.stroke(),e.strokeStyle=l,e.lineWidth=a===`spd`?3:6,e.stroke();let u=(t*(a===`spd`?.65:a===`atk`?.44:.34)+n*.5)%1,d=1-u,f=d*d*r.x+2*d*u*s+u*u*i.x,p=d*d*r.y+2*d*u*c+u*u*i.y,m=Math.sin(u*Math.PI);if(e.save(),e.translate(f,p),e.globalAlpha=.85*m,a===`def`)e.rotate(t*2.2+n),e.fillStyle=`rgba(${o.rgb}, 0.45)`,e.strokeStyle=o.core,e.lineWidth=1.6,this.drawHexagon(e,6.5),e.fill(),e.stroke();else if(a===`energy`)e.fillStyle=o.glow,e.strokeStyle=o.core,e.lineWidth=1.4,e.beginPath(),e.moveTo(0,-6.5),e.lineTo(4.5,0),e.lineTo(0,6.5),e.lineTo(-4.5,0),e.closePath(),e.fill(),e.stroke();else if(a===`crit`){e.fillStyle=o.core,e.strokeStyle=o.glow,e.lineWidth=1.2,e.beginPath();for(let t=0;t<8;t++){let n=t%2==0?7:2.2,r=t*Math.PI/4;t===0?e.moveTo(Math.cos(r)*n,Math.sin(r)*n):e.lineTo(Math.cos(r)*n,Math.sin(r)*n)}e.closePath(),e.fill(),e.stroke()}else{let t=this.getAuraMoteSprite(a);e.drawImage(t,-11,-11,22,22)}e.restore()}e.restore()}}updateAndDraw(e,t){let n=this.ctx,r=this.canvas;if(!n||!r)return;let i=Math.min(window.devicePixelRatio||1,2),a=r.width/i,o=r.height/i;n.clearRect(0,0,a,o),this.drawAmbientAuras(n,t);for(let t=this.tideWaves.length-1;t>=0;t--){let r=this.tideWaves[t];if(r.life-=e,r.life<=0){this.tideWaves.splice(t,1);continue}let i=1-r.life/r.maxLife,s=r.phase===`high`?o*(1.05-i*1.15):o*(-.08+i*1.15),c=Math.sin(i*Math.PI)*.78;n.save(),n.globalAlpha=Math.max(0,c);let l=n.createLinearGradient(0,s-55,0,s+55);r.phase===`high`?(l.addColorStop(0,`rgba(56, 189, 248, 0)`),l.addColorStop(.45,`rgba(56, 189, 248, 0.55)`),l.addColorStop(.55,`rgba(224, 247, 255, 0.92)`),l.addColorStop(1,`rgba(14, 116, 144, 0)`)):(l.addColorStop(0,`rgba(245, 158, 11, 0)`),l.addColorStop(.45,`rgba(253, 224, 150, 0.55)`),l.addColorStop(.55,`rgba(255, 251, 235, 0.85)`),l.addColorStop(1,`rgba(180, 120, 48, 0)`)),n.fillStyle=l,n.fillRect(0,s-55,a,110),n.restore()}for(let t=this.additiveSprites.length-1;t>=0;t--){let r=this.additiveSprites[t];if(r.life-=e,r.life<=0){this.additiveSprites.splice(t,1);continue}let i=this.spellImgs[r.key];if(!i)continue;let a=1-r.life/r.maxLife,o=1-(1-a)*(1-a),s=r.from.x+(r.to.x-r.from.x)*o,c=r.from.y+(r.to.y-r.from.y)*o,l=r.startScale+(r.endScale-r.startScale)*o,u=a<.16?a/.16:a>.68?Math.max(0,1-(a-.68)/.32):1;n.save(),n.globalCompositeOperation=`source-over`,n.globalAlpha=u,n.translate(s,c),n.rotate(r.rot+r.vrot*a),n.scale(l,l);let d=i.height/i.width,f=r.size,p=f*d;n.drawImage(i,-f/2,-p/2,f,p),n.restore()}for(let t=this.screenFlashes.length-1;t>=0;t--){let r=this.screenFlashes[t];if(r.life-=e,r.life<=0){this.screenFlashes.splice(t,1);continue}let i=r.life/r.maxLife;n.save(),n.globalCompositeOperation=`screen`,n.globalAlpha=r.alpha*i*i,n.fillStyle=r.color,n.fillRect(0,0,a,o),n.restore()}for(let t=this.spriteSlashes.length-1;t>=0;t--){let r=this.spriteSlashes[t];if(r.life-=e,r.life<=0)this.spriteSlashes.splice(t,1);else if(this.slashSpriteImg){let e=1-r.life/r.maxLife,t=e<.25?e/.25:1-(e-.25)/.75;n.save(),n.translate(r.x,r.y),n.rotate(r.rot),n.scale(r.scale*(.72+e*.42),r.scale*(.72+e*.42)),n.globalAlpha=Math.max(0,Math.min(1,t));let i=this.slashSpriteImg.height/this.slashSpriteImg.width*158;n.drawImage(this.slashSpriteImg,-79,-i/2,158,i),n.restore()}}for(let t=this.healBlooms.length-1;t>=0;t--){let r=this.healBlooms[t];if(r.life-=e,r.life<=0)this.healBlooms.splice(t,1);else if(this.healAuraImg){let e=1-r.life/r.maxLife,t=e<.22?e/.22:1-(e-.22)/.78,i=.65+e*.48;n.save(),n.translate(r.x,r.y),n.rotate(e*.35),n.scale(i,i),n.globalAlpha=Math.max(0,Math.min(.95,t));let a=this.healAuraImg.height/this.healAuraImg.width*156;n.drawImage(this.healAuraImg,-78,-a/2,156,a),n.restore()}}for(let t=this.flyingShields.length-1;t>=0;t--){let r=this.flyingShields[t];if(r.life-=e,r.life<=0){this.flyingShields.splice(t,1);continue}let i=1-r.life/r.maxLife,a=r.from.x+(r.to.x-r.from.x)*i,o=r.from.y+(r.to.y-r.from.y)*i,s=26+i*10;n.save(),n.translate(a,o),n.rotate(i*Math.PI*2),this.drawHexagon(n,s),n.fillStyle=`rgba(56, 189, 248, 0.55)`,n.fill(),n.strokeStyle=`rgba(56, 189, 248, 0.35)`,n.lineWidth=10,n.stroke(),n.strokeStyle=`#fde68a`,n.lineWidth=3.5,n.stroke(),n.restore()}for(let t=this.shieldHexes.length-1;t>=0;t--){let r=this.shieldHexes[t];if(r.life-=e,r.life<=0){this.shieldHexes.splice(t,1);continue}let i=1-r.life/r.maxLife,a=Math.max(0,i<.2?i/.2:1-(i-.2)/.8);n.save(),n.translate(r.x,r.y),n.rotate(i*.75),this.drawHexagon(n,48+i*14),n.globalAlpha=a*.3,n.strokeStyle=r.color,n.lineWidth=11,n.stroke(),n.globalAlpha=a,n.fillStyle=`rgba(56, 189, 248, 0.16)`,n.fill(),n.strokeStyle=r.color,n.lineWidth=4,n.stroke(),n.strokeStyle=`#fde68a`,n.lineWidth=1.8,this.drawHexagon(n,36+i*10),n.stroke(),n.restore()}for(let t=this.hooks.length-1;t>=0;t--){let r=this.hooks[t];if(r.life-=e,r.life<=0){this.hooks.splice(t,1);continue}let i=1-r.life/r.maxLife,a=r.from.x+(r.to.x-r.from.x)*Math.min(1,i*2.2),o=r.from.y+(r.to.y-r.from.y)*Math.min(1,i*2.2),s=r.life/r.maxLife;n.save(),n.setLineDash([8,4]),n.beginPath(),n.moveTo(r.from.x,r.from.y),n.lineTo(a,o),n.globalAlpha=s*.3,n.strokeStyle=`#fde047`,n.lineWidth=10,n.stroke(),n.globalAlpha=s,n.strokeStyle=`#fbbf24`,n.lineWidth=4,n.stroke(),n.restore()}for(let t=this.rings.length-1;t>=0;t--){let r=this.rings[t];if(r.life-=e,r.life<=0){this.rings.splice(t,1);continue}let i=1-r.life/r.maxLife,a=Math.max(2,r.implode?r.r-(r.r-r.maxR)*i:r.r+(r.maxR-r.r)*i),o=Math.max(0,1-i),s=r.lineWidth*(1-i*.55);n.save(),n.beginPath(),n.arc(r.x,r.y,a,0,Math.PI*2),n.strokeStyle=r.color,n.globalAlpha=o*.28,n.lineWidth=s*2.5,n.stroke(),n.globalAlpha=o,n.lineWidth=s,n.stroke(),n.restore()}for(let t=this.slashes.length-1;t>=0;t--){let r=this.slashes[t];if(r.life-=e,r.life<=0){this.slashes.splice(t,1);continue}let i=r.life/r.maxLife;n.save(),n.translate(r.x,r.y),n.rotate(r.angle),n.globalAlpha=i*.32,n.fillStyle=r.color,n.beginPath(),n.moveTo(-r.length*.56,0),n.quadraticCurveTo(0,-r.width*1.8*i,r.length*.56,0),n.quadraticCurveTo(0,r.width*.9*i,-r.length*.56,0),n.fill(),n.globalAlpha=i,n.beginPath(),n.moveTo(-r.length/2,0),n.quadraticCurveTo(0,-r.width*i,r.length/2,0),n.quadraticCurveTo(0,r.width*.45*i,-r.length/2,0),n.fill(),n.fillStyle=`#ffffff`,n.beginPath(),n.moveTo(-r.length*.36,0),n.quadraticCurveTo(0,-r.width*.38*i,r.length*.36,0),n.quadraticCurveTo(0,r.width*.18*i,-r.length*.36,0),n.fill(),n.restore()}for(let t=this.bolts.length-1;t>=0;t--){let r=this.bolts[t];if(r.life-=e,r.life<=0){this.bolts.splice(t,1);continue}let i=r.life/r.maxLife;n.save(),n.lineCap=`round`,n.lineJoin=`round`,n.beginPath(),r.points.forEach((e,t)=>t===0?n.moveTo(e.x,e.y):n.lineTo(e.x,e.y)),n.globalAlpha=i*.32,n.strokeStyle=r.color,n.lineWidth=r.width*3,n.stroke(),n.globalAlpha=i,n.strokeStyle=r.color,n.lineWidth=r.width,n.stroke(),n.strokeStyle=`#ffffff`,n.lineWidth=Math.max(1.2,r.width*.4),n.stroke(),n.restore()}for(let t=this.particles.length-1;t>=0;t--){let r=this.particles[t];if(r.life-=e,r.life<=0){this.particles.splice(t,1);continue}r.target&&(r.vx+=(r.target.x-r.x)*14*e,r.vy+=(r.target.y-r.y)*14*e),r.x+=r.vx*e,r.y+=r.vy*e,r.vx*=.94,r.vy*=.94,r.rot!==void 0&&r.vrot!==void 0&&(r.rot+=r.vrot*e);let i=Math.min(1,r.life/r.maxLife);if(n.save(),n.globalAlpha=i,n.translate(r.x,r.y),r.rot&&n.rotate(r.rot),r.shape===`heart`&&this.spellImgs.heal_heart_mote){let e=r.size;n.drawImage(this.spellImgs.heal_heart_mote,-e/2,-e/2,e,e)}else if(r.shape===`bubble`)n.strokeStyle=r.color,n.fillStyle=`${r.color}44`,n.lineWidth=2,n.beginPath(),n.arc(0,0,r.size,0,Math.PI*2),n.fill(),n.stroke();else if(r.shape===`shard`){let e=this.getGlowSprite(r.color),t=r.size*2.6;n.globalAlpha=i*.55,n.drawImage(e,-t*.5,-t*.5,t,t),n.globalAlpha=i,n.fillStyle=r.color,n.beginPath(),n.moveTo(0,-r.size),n.lineTo(r.size*.6,0),n.lineTo(0,r.size),n.lineTo(-r.size*.6,0),n.closePath(),n.fill()}else if(r.shape===`hex`)n.fillStyle=`${r.color}55`,n.strokeStyle=r.color,n.lineWidth=1.6,this.drawHexagon(n,r.size),n.fill(),n.stroke();else if(r.shape===`ink`)n.fillStyle=`rgba(2, 6, 23, 0.35)`,n.beginPath(),n.arc(0,0,r.size*1.45,0,Math.PI*2),n.fill(),n.fillStyle=r.color,n.beginPath(),n.arc(0,0,r.size,0,Math.PI*2),n.fill();else if(r.shape===`petal`)n.fillStyle=r.color,n.beginPath(),n.ellipse(0,0,r.size,r.size*.45,0,0,Math.PI*2),n.fill();else{let e=this.getGlowSprite(r.color),t=Math.max(4,r.size*i*3.2);n.drawImage(e,-t*.5,-t*.5,t,t)}n.restore()}}},Y=Object.assign({"../assets/fish_art/albacore_tuna.webp":A,"../assets/fish_art/anchovy.webp":j,"../assets/fish_art/astral_angler.webp":ee,"../assets/fish_art/atlantic_bonito.webp":M,"../assets/fish_art/bell_octopus.webp":N,"../assets/fish_art/blue_mackerel.webp":P,"../assets/fish_art/blue_marlin.webp":F,"../assets/fish_art/bluefin_trevally.webp":te,"../assets/fish_art/bluespotted_ray.webp":ne,"../assets/fish_art/butterflyfish.webp":I,"../assets/fish_art/cathedral_ray.webp":L,"../assets/fish_art/chime_jelly.webp":re,"../assets/fish_art/clownfish.webp":R,"../assets/fish_art/coelacanth_prime.webp":z,"../assets/fish_art/compass_nautilus.webp":B,"../assets/fish_art/dunkleosteus.webp":ie,"../assets/fish_art/fan_seahorse.webp":V,"../assets/fish_art/flying_fish.webp":H,"../assets/fish_art/fog_lanternfish.webp":U,"../assets/fish_art/garfish.webp":W,"../assets/fish_art/ghost_sturgeon.webp":G,"../assets/fish_art/giant_moray.webp":ae,"../assets/fish_art/gilthead_bream.webp":K,"../assets/fish_art/glassfin_ray.webp":q,"../assets/fish_art/goatfish.webp":oe,"../assets/fish_art/horizon_leviathan.webp":se,"../assets/fish_art/jack_mackerel.webp":ce,"../assets/fish_art/kronosaurus.webp":le,"../assets/fish_art/lagoon_crown_koi.webp":ue,"../assets/fish_art/loch_ness_monster.webp":de,"../assets/fish_art/longnose_hawkfish.webp":fe,"../assets/fish_art/lumen_nautilus.webp":pe,"../assets/fish_art/mahi_mahi.webp":me,"../assets/fish_art/mandarinfish.webp":he,"../assets/fish_art/megalodon.webp":ge,"../assets/fish_art/mirrorfin_butterfly.webp":_e,"../assets/fish_art/mist_shark.webp":ve,"../assets/fish_art/moonlantern_eel.webp":ye,"../assets/fish_art/mosaic_mantle.webp":be,"../assets/fish_art/mosasaurus.webp":xe,"../assets/fish_art/mullet.webp":Se,"../assets/fish_art/oarfish.webp":Ce,"../assets/fish_art/obsidian_fangtooth.webp":we,"../assets/fish_art/ocean_sunfish.webp":Te,"../assets/fish_art/parrotfish.webp":Ee,"../assets/fish_art/prism_kraken.webp":De,"../assets/fish_art/rainbow_runner.webp":Oe,"../assets/fish_art/red_lionfish.webp":ke,"../assets/fish_art/sailfish.webp":Ae,"../assets/fish_art/sardine.webp":je,"../assets/fish_art/sergeant_major.webp":Me,"../assets/fish_art/shroud_eel.webp":Ne,"../assets/fish_art/silver_barracuda.webp":Pe,"../assets/fish_art/specter_hammerhead.webp":Fe,"../assets/fish_art/starborn_leviathan.webp":Ie,"../assets/fish_art/starchart_ray.webp":Le,"../assets/fish_art/storm_sailer.webp":Re,"../assets/fish_art/striped_bream.webp":ze,"../assets/fish_art/surgeonfish.webp":Be,"../assets/fish_art/swordfish.webp":Ve,"../assets/fish_art/the_ninth_wave.webp":He,"../assets/fish_art/tide_stag.webp":Ue,"../assets/fish_art/triggerfish.webp":We,"../assets/fish_art/void_mantis.webp":Ge,"../assets/fish_art/wahoo.webp":Ke,"../assets/fish_art/wandering_atoll_whale.webp":qe,"../assets/fish_art/xenofin_stalker.webp":Je,"../assets/fish_art/yellowfin_tuna.webp":Ye}),X=Object.assign({"../assets/ui/battle_arena_board_low_tide_v01.webp":Xe,"../assets/ui/battle_arena_board_v01.webp":Ze}),un=Object.assign({"../assets/catch-fonts/cinzel.woff2":Qe});function Z(e){return J(e)}function dn(e){let t=s(e);return Y[`../assets/fish_art/${e}.webp`]??Y[`../assets/fish_art/${e}.png`]??Y[`../assets/fish_art/${t}.webp`]??Y[`../assets/fish_art/${t}.png`]??c(e)}function fn(e){let t=s(e);return!(Y[`../assets/fish_art/${e}.webp`]??Y[`../assets/fish_art/${e}.png`]??Y[`../assets/fish_art/${t}.webp`]??Y[`../assets/fish_art/${t}.png`])}var pn=X[`../assets/ui/battle_arena_board_v01.webp`]??X[`../assets/ui/battle_arena_board_v01.jpg`]??``,mn=X[`../assets/ui/battle_arena_board_low_tide_v01.webp`]??X[`../assets/ui/battle_arena_board_low_tide_v01.jpg`]??``,hn=un[`../assets/catch-fonts/cinzel.woff2`]??``,gn={Common:`#d1b588`,Uncommon:`#4fd18b`,Rare:`#3b9eff`,Exotic:`#c66bff`,Legendary:`#ffb938`,Mythic:`#ff5d47`,Ancient:`#38e6c5`,Abyssal:`#ff49b4`},_n={Common:Z(`frames/battle_frame_common.png`),Uncommon:Z(`frames/battle_frame_uncommon.png`),Rare:Z(`frames/battle_frame_rare.png`),Exotic:Z(`frames/battle_frame_exotic.png`),Legendary:Z(`frames/battle_frame_legendary.png`),Mythic:Z(`frames/battle_frame_mythic.png`),Ancient:Z(`frames/battle_frame_ancient.png`),Abyssal:Z(`frames/battle_frame_abyssal.png`)},vn=[39.45,50,60.57],yn=[30.07,39.99,49.96,59.82,69.7],Q={Striker:Z(`role_striker.png`),Disruptor:Z(`role_disruptor.png`),Tank:Z(`role_tank.png`),Prey:Z(`role_prey.png`),Apex:Z(`role_apex.png`)},bn={brawler_finn:[`jack_mackerel`,`sardine`,`anchovy`],alchemist_mara:[`silver_barracuda`,`clownfish`,`striped_bream`],captain_blitz:[`swordfish`,`mandarinfish`,`butterflyfish`],ironclad_bram:[`moonlantern_eel`,`swordfish`,`clownfish`],oracle_nyx:[`tide_stag`,`void_mantis`,`lumen_nautilus`],sovereign_vael:[`xenofin_stalker`,`starborn_leviathan`,`megalodon`]},xn=[{id:`auto`,label:`Deck: Auto (Rival Match)`},{id:`swarm`,label:`Deck: Swarm Momentum (Cost 4)`,teamIds:[`jack_mackerel`,`anchovy`,`sardine`]},{id:`guard`,label:`Deck: GlassCannon + Guard (Cost 5)`,teamIds:[`silver_barracuda`,`lumen_nautilus`,`striped_bream`]},{id:`devour`,label:`Deck: Chum + Devour (Cost 5)`,teamIds:[`giant_moray`,`mullet`,`clownfish`]},{id:`tempo`,label:`Deck: Tempo Surge (Cost 4)`,teamIds:[`sailfish`,`flying_fish`,`rainbow_runner`]},{id:`fortress`,label:`Deck: Fortress Slam (Cost 4)`,teamIds:[`ocean_sunfish`,`triggerfish`,`parrotfish`]},{id:`venom`,label:`Deck: Coral Venom (Cost 6)`,teamIds:[`red_lionfish`,`bluespotted_ray`,`clownfish`]},{id:`abyssal`,label:`Deck: Abyssal Tide-Flip (Open)`,teamIds:[`starborn_leviathan`,`cathedral_ray`,`coelacanth_prime`]}];function Sn(e){return new Promise(t=>window.setTimeout(t,e))}function $(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Cn(e){return dn(e)}function wn(e,t){let n=e.species.active;return t?e.species.id===`prism_kraken`?`prism_maelstrom`:e.species.id===`starborn_leviathan`?`supernova_tide`:n.shieldSlam?`shield_slam`:n.lowHpBonus&&n.cost>=3?`execute_bite`:n.cost>=4&&(e.species.rarity===`Abyssal`||e.species.rarity===`Ancient`||e.species.rarity===`Mythic`)?`abyssal_crush`:n.forceSwitch?`hook`:n.stealEnergy||n.drainEnergy?`siphon`:n.benchPct?`wave`:n.poisonTurns||n.poisonBonusPct?`venom`:n.chumTurns?`chum`:n.shock?`bolt`:n.inspiredTurns?`surge`:n.ignoreDef||n.ignoreShield?`pierce`:n.shieldPct&&n.atkMult<=1.2?`heavy_bite`:`slash`:e.species.role===`Tank`||e.species.role===`Apex`?`heavy_bite`:`slash`}function Tn(e,t){let n=t===`player`?e.player:e.rivalTeam,r=t===`player`?e.rivalTeam:e.player,i=_(n),a=_(r),o=i.species.active;return!!(e.tidePhase===`high`||o.lowHpBonus&&a.hp<a.maxHp*.5||o.fullHpBonus&&a.hp===a.maxHp||o.poisonBonusPct&&a.poisonTurns>0||o.shieldSlam&&i.shield>0||a.chumTurns>0&&(i.species.role===`Striker`||i.species.role===`Apex`))}function En(e){return e.benchPct&&e.flipTide?`ALL FOES+TIDE`:e.benchPct&&e.poisonTurns?`ALL FOES+PSN`:e.benchPct?`ALL FOES`:e.shieldSlam?`SHIELD SLAM`:e.stealEnergy?`STEAL 1E`:e.forceSwitch?`FORCE SWITCH`:e.ignoreDef&&e.ignoreShield?`PIERCE DEF`:e.lowHpBonus?`EXECUTE`:e.chumTurns?`CHUM+SHOCK`:e.poisonTurns?`POISON`:e.healPct&&e.cleanse?`HEAL+CLEANSE`:e.healPct?`DMG+HEAL`:e.shieldPct&&e.cleanse?`SHIELD+CLEAN`:e.shieldPct?`SHIELD`:e.tempoBoost?`+TEMPO`:e.shock?`SHOCK`:e.inspiredTurns?`INSPIRED`:`HEAVY HIT`}function Dn(e){let t=[],n=e.species.active,r=e.species.bench;return r.decoyGuard&&t.push({term:`DECOY GUARD`,text:`Jumps in front once to block a hit when your active fish is below 65% HP.`}),r.swarmRamp&&t.push({term:`SWARM RAMP`,text:`Adds +5% ATK every round (up to +20%) while Swarm allies stay alive.`}),n.shieldSlam&&t.push({term:`SHIELD SLAM`,text:`Adds 115% of your current Shield directly to this attack’s damage.`}),n.chumTurns&&t.push({term:`CHUM`,text:`Marks target for 2 turns. Strikers & Apex deal +25% DMG and heal.`}),n.inkTurns&&t.push({term:`INK CLOUD`,text:`Forces the target’s next attack to be a Weak Hit (cannot Crit).`}),n.flipTide&&t.push({term:`FLIP TIDE`,text:`Immediately swaps High Tide (+15% Skill DMG) and Low Tide (+15% Shield/Heal).`}),n.stealEnergy&&t.push({term:`SIPHON`,text:`Steals 1 Tide Energy from the rival into your own Energy dock.`}),n.forceSwitch&&t.push({term:`FORCE SWITCH`,text:`Drags a random rival bench fish into the active front slot.`}),n.canDevour&&t.push({term:`DEVOUR`,text:`Feed a smaller bench ally to permanently gain +45% ATK, Heal & +2 Energy.`}),r.critEnergy&&t.push({term:`CRIT ENERGY`,text:`Whenever your active fish lands a Critical Hit, gain +1 Tide Energy.`}),t.slice(0,3)}function On(e){return e.decoyGuard?{icon:Z(`ico_def.png`),text:`GUARD`}:e.swarmRamp?{icon:Z(`ico_atk.png`),text:`SWARM`}:e.tempoPerTurn?{icon:Z(`ico_spd.png`),text:`+${e.tempoPerTurn} TMP`}:e.startEnergy?{icon:Z(`crystal_lit.png`),text:`+1 NRG`}:e.critEnergy?{icon:Z(`crystal_lit.png`),text:`CRIT+1E`}:e.pivotShieldPct&&e.defFlat?{icon:Z(`ico_def.png`),text:`+${e.defFlat} DEF`}:e.poisonAmpPct?{icon:Z(`ico_atk.png`),text:`+15% PSN`}:e.atkPct?{icon:Z(`ico_atk.png`),text:`+${Math.round(e.atkPct*100)}% ATK`}:e.schoolAtkPct?{icon:Z(`ico_atk.png`),text:`SWARM`}:e.spdFlat?{icon:Z(`ico_spd.png`),text:`+${e.spdFlat} SPD`}:e.defFlat?{icon:Z(`ico_def.png`),text:`+${e.defFlat} DEF`}:e.healPct?{icon:Z(`ico_hp.png`),text:`+${Math.round(e.healPct*100)}% HP`}:e.critBonusPct?{icon:Z(`ico_edge.png`),text:`+${Math.round(e.critBonusPct*100)}% CRT`}:e.reflectPct?{icon:Z(`ico_def.png`),text:`${Math.round(e.reflectPct*100)}% THN`}:{icon:Z(`ico_bench.png`),text:e.name}}function kn(e){return Z(e===`buff`?`ico_bench.png`:e===`edge`?`ico_edge.png`:e===`armor`||e===`shield`?`ico_def.png`:`ico_atk.png`)}var An=class{root;options;devMode;embedded;vfx=new ln;state;speedMult=1;busy=!1;switchMode=!1;devourMode=!1;deckPresetId=`auto`;inspected=null;rivalIdx=1;lastBannerHtml=``;vfxLabOpen=!1;destroyed=!1;completionEmitted=!1;edgeHitsCount=0;surgeComboCount=0;surgeComboJustBumped=!1;lastPlayerAttackHighTide=!1;lastPlayerAttackBonusTurn=!1;activePlayerTeam=null;prefersReducedMotion(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}async triggerImpactHitstop(e,t){if(this.destroyed||this.prefersReducedMotion()||(this.vfx.triggerHitstop(90),e?.classList.add(`is-hitstop`),await Sn(90),e?.classList.remove(`is-hitstop`),this.destroyed||!e))return;let n=t===`heavy`?`board-shake-heavy`:`board-shake-micro`;e.classList.remove(`board-shake`,`board-shake-micro`,`board-shake-heavy`),e.offsetWidth,e.classList.add(n)}spawnOverkillBanner(e){if(!e||this.destroyed)return;e.querySelectorAll(`.ba-overkill-banner`).forEach(e=>e.remove());let t=document.createElement(`div`);t.className=`ba-overkill-banner`,t.innerHTML=`
      <strong>OVERKILL!</strong>
      <span>+15% COINS</span>`,e.appendChild(t),window.setTimeout(()=>t.remove(),Math.round(1450/this.speedMult))}constructor(e,t={}){this.root=e,this.options=t;let n=typeof window<`u`&&new URLSearchParams(window.location.search).get(`dev`)===`1`;this.devMode=t.devMode??n,this.embedded=t.embedded??!this.devMode,this.state=this.buildMatch(this.rivalIdx),this.injectStyles(),this.render()}destroy(){this.destroyed=!0,this.vfx.setAuraLinks([]),this.root.innerHTML=``}playAudio(e){let t=this.options.audio;if(t)try{let n=t,r=t;switch(e){case`attack`:typeof n.playAttack==`function`?n.playAttack(!1):typeof r.playPirateEvent==`function`?r.playPirateEvent(`harpoon`):typeof r.playUiSound==`function`&&r.playUiSound(`click`);break;case`skill`:typeof n.playAttack==`function`?n.playAttack(!0):typeof r.playPirateEvent==`function`?r.playPirateEvent(`player_cannon`):typeof r.playDuelHorn==`function`&&r.playDuelHorn();break;case`crit`:typeof n.playCrit==`function`?n.playCrit():typeof r.playPirateEvent==`function`?r.playPirateEvent(`critical`):typeof r.playHookSuccess==`function`&&r.playHookSuccess(`perfect`);break;case`heal`:typeof n.playHeal==`function`?n.playHeal():typeof r.playGymBuff==`function`?r.playGymBuff():typeof r.playUpgradeChime==`function`&&r.playUpgradeChime();break;case`switch`:typeof n.playSwitch==`function`?n.playSwitch():typeof r.playSplash==`function`?r.playSplash():typeof r.playUiSound==`function`&&r.playUiSound(`tab`);break;case`tide_high`:case`tide_low`:typeof n.playTideShift==`function`?n.playTideShift(e===`tide_high`?`high`:`low`):typeof r.playFishSchool==`function`?r.playFishSchool():typeof r.playDuelLeadChange==`function`&&r.playDuelLeadChange();break;case`ko`:typeof n.playKo==`function`?n.playKo():typeof r.playPirateEvent==`function`&&r.playPirateEvent(`hull_hit`);break;case`victory`:typeof n.playVictory==`function`?n.playVictory():typeof r.playDuelOutcome==`function`?r.playDuelOutcome(`win`):typeof r.playCatchFanfare==`function`&&r.playCatchFanfare(`Legendary`);break;case`defeat`:typeof n.playDefeat==`function`?n.playDefeat():typeof r.playDuelOutcome==`function`&&r.playDuelOutcome(`loss`);break;case`ui`:typeof n.playUiClick==`function`?n.playUiClick():typeof r.playUiSound==`function`&&r.playUiSound(`click`)}}catch{}}getPlayerHpSnapshot(){return[this.state.player.fighters[0].hp,this.state.player.fighters[1].hp,this.state.player.fighters[2].hp]}getPlayerMaxHpSnapshot(){return[this.state.player.fighters[0].maxHp,this.state.player.fighters[1].maxHp,this.state.player.fighters[2].maxHp]}buildMatch(e){this.completionEmitted=!1,this.edgeHitsCount=0,this.surgeComboCount=0,this.surgeComboJustBumped=!1,this.lastPlayerAttackHighTide=!1,this.lastPlayerAttackBonusTurn=!1;let t=this.options.encounter,r=n[e]??n[0],a;if(this.options.playerTeam&&this.options.playerTeam.length>=3)a=[this.options.playerTeam[0],this.options.playerTeam[1],this.options.playerTeam[2]];else if(this.devMode){let t=xn.find(e=>e.id===this.deckPresetId)?.teamIds??bn[r.id]??[`silver_barracuda`,`mandarinfish`,`clownfish`];a=[i(t[0],`p0`,{fixedRoll:.78,mutation:e>=2?`electric`:void 0}),i(t[1],`p1`,{fixedRoll:.72,mutation:e>=3?`rainbow`:void 0}),i(t[2],`p2`,{fixedRoll:.7})]}else{let e=[`jack_mackerel`,`sardine`,`anchovy`];a=[i(e[0],`loan_0`,{fixedRoll:.58}),i(e[1],`loan_1`,{fixedRoll:.54}),i(e[2],`loan_2`,{fixedRoll:.52})]}this.activePlayerTeam=a;let o=t??r.id;return x(a,o,{relicModifiers:this.options.relicModifiers,playerHpCarryOver:this.options.playerHpCarryOver})}buildResultSummary(){return k(this.state,this.options.encounter)}attachVfxCanvas(){let e=this.root.querySelector(`.ba-vfx-canvas`);if(!e)return;this.vfx.attach(e);let t=this.root.querySelector(`.ba-player-active`),n=this.root.querySelector(`.ba-dock`),r=[];if(t&&this.state.winner===null){let e=this.vfx.centerOf(t);e.y+=38;let i=n?{x:this.vfx.centerOf(n).x,y:this.vfx.centerOf(n).y-36}:e;this.root.querySelectorAll(`.ba-player-zone .ba-bench-card:not(.is-ko)`).forEach(t=>{let n=this.vfx.centerOf(t);n.y+=20;let a=t.dataset.aura||`atk`;r.push({from:n,to:a===`energy`?i:e,kind:a})})}this.vfx.setAuraLinks(r)}spawnCardSplat(e,t,n){if(!e)return;let r=document.createElement(`div`);r.className=`ba-splat ${n}`,r.innerHTML=`<span>${$(t)}</span>`,e.appendChild(r),window.setTimeout(()=>r.remove(),Math.round(1260/this.speedMult))}async handleAction(e){if(this.busy||this.state.winner!==null)return;this.busy=!0,this.switchMode=!1,this.inspected=null;let t=D(this.state,e),n=e=>Sn(Math.round(e/this.speedMult));for(let e of t)await this.playEvent(e,n);this.busy=!1,this.render()}buildBreakdownTilesHtml(e,t){let n=e.breakdown,r=n.hitDelta>0?`+${n.hitDelta}`:n.hitDelta<0?`${n.hitDelta}`:`0`,i=`tier-${n.hitTier}`,a=`
      <div class="ba-tile ba-pill base">
        <span class="ba-tile-val">${n.baseDamage}</span>
        <span class="ba-tile-lbl"><img class="ba-mini-ico" src="${Z(`ico_atk.png`)}" alt="" />BASE</span>
      </div>`,o=`
      <div class="ba-tile ba-pill ${i}">
        <span class="ba-tile-val">${r}</span>
        <span class="ba-tile-lbl">${n.hitLabel}</span>
      </div>`;return t?`<div class="ba-tiles-row">${a}${o}${n.pills.slice(0,3).map(e=>{let t=e.broken?`BRK`:e.delta>0?`+${e.delta}`:`${e.delta}`;return`
          <div class="ba-tile ba-pill tone-${e.tone} ${e.broken?`broken`:``}">
            <span class="ba-tile-val">${t}</span>
            <span class="ba-tile-lbl"><img class="ba-mini-ico" src="${kn(e.tone)}" alt="" />${$(e.label)}</span>
          </div>`}).join(``)}</div>`:`<div class="ba-tiles-row">${a}${o}</div>`}async playEvent(e,t){if(this.destroyed)return;let n=this.root.querySelector(`.ba-fx-band`),r=this.root.querySelector(`.ba-phone`);if(e.type===`tide_shift`){this.playAudio(e.phase===`high`?`tide_high`:`tide_low`),this.vfx.playTideTransition(e.phase);let n=e.phase===`high`?`HIGH TIDE! (+15% Skill DMG)`:`LOW TIDE! (+15% Shield & Heal)`;this.lastBannerHtml=`<div class="ba-event-note ${e.phase===`high`?`tide-high`:`tide-low`}">${n}</div>`,this.render(),await t(960)}else if(e.type===`devour`){this.playAudio(`heal`);let n=e.side===`player`?`.ba-player-zone`:`.ba-enemy-zone`,i=this.root.querySelector(`${n} .ba-bench-card[data-idx="${e.preyIndex}"]`),a=this.root.querySelector(e.side===`player`?`.ba-player-active`:`.ba-rival-active`),o=this.root.querySelector(e.side===`player`?`.ba-dock`:`.ba-rival-energy-rack`);i?.classList.add(i.classList.contains(`slot-left`)?`devour-from-left`:`devour-from-right`),await t(360);let s=this.vfx.centerOf(a),c=this.vfx.centerOf(o);this.vfx.playImpact(`execute_bite`,s,s,{isCrit:!0}),this.vfx.playImpact(`heal`,s,s),this.vfx.playImpact(`siphon`,s,s,{dockPoint:c}),r?.classList.add(`board-shake`),await t(280),this.lastBannerHtml=`<div class="ba-event-note warn">${$(e.eaterName)} devoured <strong>${$(e.preyName)}</strong>! (+45% ATK, +${e.healAmount} HP, +2E)</div>`,this.render();let l=this.root.querySelector(e.side===`player`?`.ba-player-active`:`.ba-rival-active`);l?.classList.add(`heal-glow`),e.healAmount>0&&this.spawnCardSplat(l,`+${e.healAmount}`,`tier-heal`),await t(860),l?.classList.remove(`heal-glow`),r?.classList.remove(`board-shake`)}else if(e.type===`decoy_guard`){let r=this.root.querySelector(`${e.side===`player`?`.ba-player-zone`:`.ba-enemy-zone`} .ba-bench-card[data-idx="${e.guardIndex}"]`),i=r?.classList.contains(`slot-left`)?`guard-slide-left`:`guard-slide-right`;r?.classList.add(i);let a=this.root.querySelector(e.side===`player`?`.ba-player-active`:`.ba-rival-active`),o=this.vfx.centerOf(a);this.vfx.playImpact(`shield`,o,o),this.lastBannerHtml=`<div class="ba-event-note good">DECOY GUARD! <strong>${$(e.guardName)}</strong> blocked -${e.damageTaken}!</div>`,n&&(n.className=`ba-fx-band is-active`,n.innerHTML=this.lastBannerHtml),await t(860),r?.classList.remove(i)}else if(e.type===`reflect`){let n=this.root.querySelector(e.attackerSide===`player`?`.ba-player-active`:`.ba-rival-active`),r=this.root.querySelector(e.attackerSide===`player`?`.ba-rival-active`:`.ba-player-active`);this.vfx.playImpact(`thorns`,this.vfx.centerOf(r),this.vfx.centerOf(n)),await t(260),this.lastBannerHtml=`<div class="ba-event-note warn">THORNS reflected <strong>-${e.damage}</strong>!</div>`,this.render();let i=this.root.querySelector(e.attackerSide===`player`?`.ba-player-active`:`.ba-rival-active`);i?.classList.add(`hit-shake`,`hit-flash`),this.spawnCardSplat(i,`-${e.damage}`,`tier-poison`),await t(640),i?.classList.remove(`hit-shake`,`hit-flash`)}else if(e.type===`speed_check`){let r=e.playerVariance>=0?`+${e.playerVariance}`:`${e.playerVariance}`,i=e.rivalVariance>=0?`+${e.rivalVariance}`:`${e.rivalVariance}`,a=e.firstSide===`player`?`YOU STRIKE FIRST`:`RIVAL STRIKES FIRST`;this.lastBannerHtml=`
        <div class="ba-speed-line">
          <span><img class="ba-mini-ico" src="${Z(`ico_spd.png`)}" alt="" />YOU ${e.playerBaseSpd}<em>${r}</em></span>
          <strong class="${e.firstSide===`player`?`good`:`warn`}">${a}</strong>
          <span>FOE ${e.rivalBaseSpd}<em>${i}</em></span>
        </div>`,n&&(n.className=`ba-fx-band is-active`,n.innerHTML=this.lastBannerHtml),await t(660)}else if(e.type===`switch`){this.playAudio(`switch`);let n=e.side===`player`?`You`:this.state.rival.name,r=(e.side===`player`?this.state.player:this.state.rivalTeam).fighters[e.toIndex],i=e.side===`player`?`.ba-player-active`:`.ba-rival-active`,a=this.root.querySelector(i);a&&(this.vfx.playSwitchPortal(this.vfx.centerOf(a)),a.classList.add(`switch-dive`),await t(340)),this.lastBannerHtml=`<div class="ba-event-note">${$(n)} sent out <strong>${$(r.species.name)}</strong>!</div>`,this.render();let o=this.root.querySelector(i);o&&(this.vfx.playSwitchPortal(this.vfx.centerOf(o)),o.classList.add(`enter-pop`)),await t(580),o?.classList.remove(`enter-pop`)}else if(e.type===`attack`){let i=e.breakdown,a=e.attackerSide===`player`?`.ba-player-active`:`.ba-rival-active`,o=e.defenderSide===`player`?`.ba-player-active`:`.ba-rival-active`,s=this.root.querySelector(a),c=this.root.querySelector(o),l=_(e.attackerSide===`player`?this.state.player:this.state.rivalTeam);if(i.pills.some(e=>e.tone===`buff`)){let n=e.attackerSide===`player`?`.ba-player-zone .ba-bench-card:not(.is-ko)`:`.ba-enemy-zone .ba-bench-card:not(.is-ko)`,r=this.vfx.centerOf(s);this.root.querySelectorAll(n).forEach(e=>{let t=e.dataset.aura||`atk`;e.classList.add(`bench-trigger-pop`);let n=e.querySelector(`.ba-bench-effect`)?.textContent?.trim();if(n){let r=document.createElement(`div`);r.className=`ba-bench-pop aura-${t}`,r.textContent=n,e.appendChild(r),window.setTimeout(()=>r.remove(),Math.round(720/this.speedMult))}this.vfx.playPassivePulse(this.vfx.centerOf(e),r,t),window.setTimeout(()=>e.classList.remove(`bench-trigger-pop`),Math.round(460/this.speedMult))}),this.vfx.playBuffFlare(r),s?.querySelector(`.ba-stat-line`)?.classList.add(`stat-pop`),await t(340),s?.querySelector(`.ba-stat-line`)?.classList.remove(`stat-pop`)}if(e.isSkill){r?.classList.add(`skill-spotlight`),s?.classList.add(`skill-charge`);let n=document.createElement(`div`);n.className=`ba-skill-callout`,n.innerHTML=`<span>${$(e.skillName.toUpperCase())}</span>`,r?.appendChild(n),await t(720),n.remove(),s?.classList.remove(`skill-charge`)}s?.classList.add(e.attackerSide===`player`?`windup-up`:`windup-down`),n&&(n.className=`ba-fx-band is-active`,n.innerHTML=this.buildBreakdownTilesHtml(e,!1)),await t(280),n&&(n.className=`ba-fx-band is-active`,n.innerHTML=this.buildBreakdownTilesHtml(e,!0)),s?.classList.remove(`windup-up`,`windup-down`),s?.classList.add(e.attackerSide===`player`?`slam-up`:`slam-down`),await t(210);let u=this.vfx.centerOf(s),d=this.vfx.centerOf(c),f=wn(l,e.isSkill),p=[];if(f===`wave`||f===`prism_maelstrom`||f===`supernova_tide`||f===`abyssal_crush`&&l.species.active.benchPct){let t=e.defenderSide===`player`?`.ba-player-zone .ba-bench-card:not(.is-ko)`:`.ba-enemy-zone .ba-bench-card:not(.is-ko)`;this.root.querySelectorAll(t).forEach(e=>p.push(this.vfx.centerOf(e)))}let m=this.root.querySelector(e.attackerSide===`player`?`.ba-dock`:`.ba-rival-energy-rack`),h=m?this.vfx.centerOf(m):u,g=_(e.defenderSide===`player`?this.state.player:this.state.rivalTeam),v=i.finalHpDamage/Math.max(1,g.maxHp),y=i.hitTier===`crit`||v>=.55||e.defenderHpAfter===0?`massive`:v>=.36?`heavy`:v>=.19?`solid`:`light`,b=y===`massive`?1.48:y===`heavy`?1.24:y===`solid`?1:.78,x=i.pills.some(e=>e.broken);if(e.attackerSide===`player`&&(i.hasEdge&&(this.edgeHitsCount+=1),this.lastPlayerAttackHighTide=this.state.tidePhase===`high`,this.lastPlayerAttackBonusTurn=!!e.isBonusTurn,e.isSkill||e.isBonusTurn||i.hasEdge||i.hitTier===`crit`?(this.surgeComboCount+=1,this.surgeComboJustBumped=!0):(this.surgeComboCount=0,this.surgeComboJustBumped=!1)),i.hitTier===`crit`?this.playAudio(`crit`):this.playAudio(e.isSkill?`skill`:`attack`),this.vfx.playImpact(f,u,d,{isCrit:i.hitTier===`crit`,shieldBroken:x,benchTargets:p,dockPoint:h,intensity:b}),e.selfShield&&this.vfx.playImpact(`shield`,u,u),e.appliedStatuses.includes(`CLEANSED`)&&this.vfx.playImpact(`cleanse`,u,u),e.appliedStatuses.includes(`INKED`)&&f!==`prism_maelstrom`&&this.vfx.playImpact(`ink_cloud`,u,d),e.appliedStatuses.includes(`CHUMMED`)&&f!==`chum`&&this.vfx.playImpact(`chum`,u,d),e.isSkill&&l.species.active.tempoBoost&&this.vfx.playImpact(`tempo_surge`,u,u),e.critEnergyGain&&this.vfx.playImpact(`siphon`,u,u,{dockPoint:h}),await t(e.isSkill?380:260),i.hitTier===`crit`||e.isSkill||e.isBonusTurn||e.defenderHpAfter===0){let t=y===`massive`||e.defenderHpAfter===0?`heavy`:`micro`;await this.triggerImpactHitstop(r,t)}else y!==`heavy`&&f!==`abyssal_crush`&&f!==`prism_maelstrom`&&f!==`supernova_tide`||this.prefersReducedMotion()||r?.classList.add(`board-shake`);let S=`tier-${i.hitTier} dmg-${y}`,C=e.appliedStatuses.length?`<span class="ba-status-pop">${e.appliedStatuses.map($).join(`  `)}</span>`:``,w=e.selfHeal?`<span class="ba-status-pop">+${e.selfHeal} HP</span>`:``;this.lastBannerHtml=`
        ${this.buildBreakdownTilesHtml(e,!0)}
        <div class="ba-final-hit ${S}">${$(e.skillName)}: -${i.finalHpDamage} ${w} ${C}</div>`,this.render();let T=this.root.querySelector(o),E=this.root.querySelector(a),D=y===`light`?`hit-tap`:e.defenderSide===`rival`?y===`massive`?`hit-recoil-up-heavy`:`hit-recoil-up`:y===`massive`?`hit-recoil-down-heavy`:`hit-recoil-down`;T?.classList.add(i.hitTier===`crit`?`hit-crit`:`hit-shake`,`hit-flash`,D);let O=y===`massive`?`-${i.finalHpDamage}!`:`-${i.finalHpDamage}`;if(this.spawnCardSplat(T,O,S),e.selfHeal&&e.selfHeal>0){await t(180),this.playAudio(`heal`);let n=i.finalHpDamage>0?`lifesteal`:`heal`;this.vfx.playImpact(n,this.vfx.centerOf(E),this.vfx.centerOf(T)),await t(240),E?.classList.add(`heal-glow`),this.spawnCardSplat(E,`+${e.selfHeal}`,`tier-heal`)}await t(e.isSkill?900:y===`massive`?780:640),T?.classList.remove(`hit-crit`,`hit-shake`,`hit-flash`,D),E?.classList.remove(`heal-glow`),r?.classList.remove(`board-shake`,`board-shake-micro`,`board-shake-heavy`,`is-hitstop`,`skill-spotlight`)}else if(e.type===`poison_tick`){let n=this.root.querySelector(e.side===`player`?`.ba-player-active`:`.ba-rival-active`),r=this.vfx.centerOf(n);this.vfx.playImpact(`venom`,r,r),await t(280),this.lastBannerHtml=`<div class="ba-event-note warn">POISON deals <strong>-${e.damage}</strong>!</div>`,this.render();let i=this.root.querySelector(e.side===`player`?`.ba-player-active`:`.ba-rival-active`);i?.classList.add(`hit-shake`),this.spawnCardSplat(i,`-${e.damage}`,`tier-poison`),await t(680),i?.classList.remove(`hit-shake`)}else if(e.type===`bench_heal`){this.playAudio(`heal`);let n=e.side===`player`?`.ba-player-zone`:`.ba-enemy-zone`,r=this.root.querySelector(e.side===`player`?`.ba-player-active`:`.ba-rival-active`),i=this.root.querySelector(`${n} .ba-bench-card[data-aura="heal"]:not(.is-ko)`)??this.root.querySelector(`${n} .ba-bench-card:not(.is-ko)`),a=i?this.vfx.centerOf(i):this.vfx.centerOf(r),o=this.vfx.centerOf(r);i?.classList.add(`bench-trigger-pop`),this.vfx.playImpact(`bench_heal`,a,o),await t(280),this.lastBannerHtml=`<div class="ba-event-note good">Bench Aura healed <strong>+${e.amount} HP</strong>!</div>`,this.render();let s=this.root.querySelector(e.side===`player`?`.ba-player-active`:`.ba-rival-active`);s?.classList.add(`heal-glow`),this.spawnCardSplat(s,`+${e.amount}`,`tier-heal`),await t(760),i?.classList.remove(`bench-trigger-pop`),s?.classList.remove(`heal-glow`)}else if(e.type===`ko`){this.playAudio(`ko`);let n=e.side===`player`?`.ba-player-zone`:`.ba-enemy-zone`,i=this.root.querySelector(`${n} [data-idx="${e.fighterIndex}"]`);if(i){i.classList.add(`ko-crack`);let n=this.vfx.centerOf(i);e.overkill?(this.vfx.playOverkillBurst(n),this.spawnOverkillBanner(r)):this.vfx.playKoShatter(n),await this.triggerImpactHitstop(r,`heavy`),await t(e.overkill?560:420)}this.lastBannerHtml=e.overkill?`<div class="ba-event-note overkill">OVERKILL! <strong>${$(e.fishName)}</strong> obliterated (+15% Coins)!</div>`:`<div class="ba-event-note ko"><strong>${$(e.fishName)}</strong> knocked out!</div>`,this.render(),await t(e.overkill?820:680),r?.classList.remove(`board-shake`,`board-shake-micro`,`board-shake-heavy`,`is-hitstop`)}else if(e.type===`boss_trait`){let n=e.effect===`shield`&&e.amount?`gains +${e.amount} Shield`:e.effect===`charge_telegraph`?`is charging a massive strike (use SHOCK to interrupt)`:e.effect===`enrage`?`enters ENRAGE (+ATK)`:`locks High Tide`;this.lastBannerHtml=`<div class="ba-event-note"><strong>${$(e.traitName)}:</strong> Boss ${n}!</div>`,this.render(),await t(720)}else if(e.type===`battle_end`){let n=e.winner===`player`;this.playAudio(n?`victory`:`defeat`);let r=this.options.encounter?.rewards.firstWinLabel??this.state.rival.firstWinReward,i=r?` &amp; ${$(r)}`:``;this.lastBannerHtml=n?`<div class="ba-victory">VICTORY! +${this.state.rival.firstWinCoins} Coins${i}</div>`:`<div class="ba-defeat">DEFEAT - Switch for EDGE or tune your bench!</div>`,this.render(),await t(300),!this.completionEmitted&&!this.destroyed&&(this.completionEmitted=!0,this.options.onComplete?.(this.buildResultSummary()))}}renderVfxLabPanel(){return`
      <div class="ba-vfx-lab">
        <div class="ba-vfx-lab-group">
          <div class="ba-vfx-lab-title">Damage Impact Tiers</div>
          <div class="ba-vfx-lab-grid">
            ${[[`tier:light`,`Light (-14)`],[`tier:solid`,`Solid (-32)`],[`tier:heavy`,`Heavy (-58)`],[`tier:massive`,`Massive (-96!)`],[`tier:crit`,`CRIT (-118!)`]].map(([e,t])=>`<button type="button" class="ba-lab-btn is-tier" data-act="vfx-demo" data-demo="${e}">${t}</button>`).join(``)}
          </div>
        </div>
        <div class="ba-vfx-lab-group">
          <div class="ba-vfx-lab-title">Damage &amp; Skill Animations</div>
          <div class="ba-vfx-lab-grid">
            ${[[`vfx:slash`,`Slash`],[`vfx:heavy_bite`,`Heavy Bite`],[`vfx:execute_bite`,`Execute`],[`vfx:pierce`,`Pierce`],[`vfx:bolt`,`Bolt`],[`vfx:venom`,`Venom`],[`vfx:wave`,`Tidal Wave`],[`vfx:shield_slam`,`Shield Slam`],[`vfx:ink_cloud`,`Ink Cloud`],[`vfx:chum`,`Chum`],[`vfx:thorns`,`Thorns`],[`vfx:hook`,`Harpoon`],[`vfx:siphon`,`Siphon`],[`vfx:abyssal_crush`,`Abyssal`],[`vfx:prism_maelstrom`,`Prism Ult`],[`vfx:supernova_tide`,`Supernova`]].map(([e,t])=>`<button type="button" class="ba-lab-btn" data-act="vfx-demo" data-demo="${e}">${t}</button>`).join(``)}
          </div>
        </div>
        <div class="ba-vfx-lab-group">
          <div class="ba-vfx-lab-title">Healing &amp; Utility VFX</div>
          <div class="ba-vfx-lab-grid">
            ${[[`heal:active`,`Active Heal (+38)`],[`heal:bench`,`Bench Heal (+14)`],[`heal:lifesteal`,`Lifesteal (+22)`],[`util:shield`,`Shield`],[`util:switch`,`Switch Portal`],[`util:ko`,`K.O. Shatter`]].map(([e,t])=>`<button type="button" class="ba-lab-btn is-heal" data-act="vfx-demo" data-demo="${e}">${t}</button>`).join(``)}
          </div>
        </div>
      </div>`}async playLabDemo(e){if(this.busy)return;this.busy=!0;let t=e=>Sn(Math.round(e/this.speedMult)),n=this.root.querySelector(`.ba-phone`),r=this.root.querySelector(`.ba-player-active`),i=this.root.querySelector(`.ba-rival-active`),a=this.root.querySelector(`.ba-player-zone .ba-bench-card:not(.is-ko)`),o=this.root.querySelector(`.ba-dock`),s=this.vfx.centerOf(r),c=this.vfx.centerOf(i),l=this.vfx.centerOf(o),u=[];this.root.querySelectorAll(`.ba-enemy-zone .ba-bench-card:not(.is-ko)`).forEach(e=>{u.push(this.vfx.centerOf(e))});try{if(e.startsWith(`heal:`)){let n=e.slice(5);if(n===`active`)this.vfx.playImpact(`heal`,s,s,{intensity:1.15}),await t(280),r?.classList.add(`heal-glow`),this.spawnCardSplat(r,`+38`,`tier-heal`),await t(840),r?.classList.remove(`heal-glow`);else if(n===`bench`){let e=a?this.vfx.centerOf(a):{x:s.x-85,y:s.y+18};a?.classList.add(`bench-trigger-pop`),this.vfx.playImpact(`bench_heal`,e,s,{intensity:1}),await t(280),r?.classList.add(`heal-glow`),this.spawnCardSplat(r,`+14`,`tier-heal`),await t(820),a?.classList.remove(`bench-trigger-pop`),r?.classList.remove(`heal-glow`)}else n===`lifesteal`&&(this.vfx.playImpact(`lifesteal`,s,c,{intensity:1.05}),await t(280),r?.classList.add(`heal-glow`),this.spawnCardSplat(r,`+22`,`tier-heal`),await t(820),r?.classList.remove(`heal-glow`));return}if(e.startsWith(`util:`)){let a=e.slice(5);a===`shield`?(this.vfx.playImpact(`shield`,s,s),await t(760)):a===`switch`?(this.vfx.playSwitchPortal(s),r?.classList.add(`enter-pop`),await t(660),r?.classList.remove(`enter-pop`)):a===`ko`&&(i?.classList.add(`ko-crack`),this.vfx.playKoShatter(c),n?.classList.add(`board-shake-heavy`),await t(760),i?.classList.remove(`ko-crack`),n?.classList.remove(`board-shake-heavy`));return}let o=e.startsWith(`tier:`),d=o?e.slice(5):`heavy`,f=o?d===`massive`||d===`crit`?`heavy_bite`:`slash`:e.slice(4),p=d===`crit`?`massive`:d,m=p===`massive`?1.48:p===`heavy`?1.24:p===`solid`?1:.78,h=d===`light`?`-14`:d===`solid`?`-32`:d===`heavy`?`-58`:d===`massive`?`-96!`:`-118!`;r?.classList.add(`windup-up`),await t(220),r?.classList.remove(`windup-up`),r?.classList.add(`slam-up`),await t(180);let g=f===`thorns`?c:s,_=f===`thorns`?s:c,v=f===`thorns`?r:i;this.vfx.playImpact(f,g,_,{isCrit:d===`crit`,benchTargets:u,dockPoint:l,intensity:m}),await t(o?260:380),p===`massive`?(await t(85),n?.classList.add(`board-shake-heavy`)):p===`heavy`&&n?.classList.add(`board-shake`);let y=p===`light`?`hit-tap`:p===`massive`?`hit-recoil-up-heavy`:`hit-recoil-up`;v?.classList.add(d===`crit`?`hit-crit`:`hit-shake`,`hit-flash`,y),this.spawnCardSplat(v,h,`${d===`crit`?`tier-crit`:`tier-clean`} dmg-${p}`),await t(760),r?.classList.remove(`slam-up`),v?.classList.remove(`hit-crit`,`hit-shake`,`hit-flash`,y),n?.classList.remove(`board-shake`,`board-shake-heavy`)}finally{this.busy=!1}}renderBenchCard(e,n,r,i,a,o){let s=e.hp<=0,c=Math.max(0,Math.round(e.hp/e.maxHp*100)),l=gn[e.species.rarity],u=a?`switch-target`:``,d=On(e.species.bench),f=t(e.species.bench);return`
      <button type="button" class="ba-bench-card slot-${i} aura-${f} ${s?`is-ko`:`has-aura`} ${u}"
        data-side="${r}" data-idx="${n}" data-aura="${f}" data-card-tap="1"
        style="--rarity:${l}">
        <div class="ba-bench-inner">
          <div class="ba-bench-art">
            <img class="${fn(e.species.id)?`is-portrait`:``}" src="${Cn(e.species.id)}" alt="${$(e.species.name)}" />
          </div>
          <div class="ba-bench-foot">
            <div class="ba-mini-bar"><span style="width:${c}%"></span></div>
            <div class="ba-bench-effect">
              ${s?`K.O.`:`<img class="ba-micro-ico" src="${d.icon}" alt="" /><span>${$(d.text)}</span>`}
            </div>
          </div>
        </div>
        <img class="ba-bench-frame" src="${_n[e.species.rarity]}" alt="" aria-hidden="true" />
        <img class="ba-bench-role-ico" src="${Q[e.species.role]}" alt="${e.species.role}" title="${e.species.role}" />
        ${o&&!s?`<div class="ba-edge-tag"><img class="ba-micro-ico" src="${Z(`ico_edge.png`)}" alt="" />EDGE</div>`:``}
      </button>`}renderActiveCard(e,t,n,r){let i=Math.max(0,Math.round(e.hp/e.maxHp*100)),a=gn[e.species.rarity],o=[`Exotic`,`Legendary`,`Mythic`,`Ancient`,`Abyssal`].includes(e.species.rarity),s=[];e.shield>0&&s.push(`<span class="st-pill shield">SHIELD ${e.shield}</span>`),e.poisonTurns>0&&s.push(`<span class="st-pill poison">POISON ${e.poisonTurns}T</span>`),e.shocked&&s.push(`<span class="st-pill shock">SHOCKED</span>`),e.inspiredTurns>0&&s.push(`<span class="st-pill insp">INSPIRED</span>`),e.chumTurns>0&&s.push(`<span class="st-pill chum">CHUM ${e.chumTurns}T</span>`),e.inkTurns>0&&s.push(`<span class="st-pill ink">INKED</span>`),e.devourAtkPct>0&&s.push(`<span class="st-pill devour">FED +${Math.round(e.devourAtkPct*100)}%</span>`);let c=n===`player`?this.state.player:this.state.rivalTeam,l=Math.min(100,Math.round(c.tempoGauge)),u=Math.round(e.card.atk*(1+r.atkPct+e.devourAtkPct+(e.inspiredTurns>0?.2:0))),d=e.card.def+r.defFlat,f=e.card.spd+r.spdFlat-(e.shocked?4:0),p=u>e.card.atk?`is-buffed`:``,m=d>e.card.def?`is-buffed`:``,h=f>e.card.spd?`is-buffed`:f<e.card.spd?`is-debuffed`:``,g=n===`rival`&&this.state.winner===null&&e.hp>0&&(e.bossCharged||c.energy>=e.species.active.cost);return`
      <div class="ba-active-card ${n===`player`?`ba-player-active`:`ba-rival-active`} ${o?`is-holo`:``} ${e.inkTurns>0?`is-inked`:``} ${e.chumTurns>0?`is-chummed`:``} ${g?`is-surge-charged`:``}"
        data-side="${n}" data-idx="${t}" data-card-tap="1"
        style="--rarity:${a}">
        <div class="ba-card-inner">
          <div class="ba-card-art-window">
            <img class="ba-fish-art ${fn(e.species.id)?`is-portrait`:``}" src="${Cn(e.species.id)}" alt="${$(e.species.name)}" />
            <div class="ba-role-banner">
              <img class="ba-role-banner-ico" src="${Q[e.species.role]}" alt="" />
              <span>${e.species.role.toUpperCase()}</span>
            </div>
            <span class="ba-rank-chip">${e.card.rank}</span>
          </div>
          <div class="ba-card-footer">
            <div class="ba-stat-line">
              <span class="ba-stat-item"><img class="ba-stat-ico" src="${Z(`ico_atk.png`)}" alt="ATK" /><b class="${p}">${u}</b></span>
              <span class="ba-stat-item"><img class="ba-stat-ico" src="${Z(`ico_def.png`)}" alt="DEF" /><b class="${m}">${d}</b></span>
              <span class="ba-stat-item"><img class="ba-stat-ico" src="${Z(`ico_spd.png`)}" alt="SPD" /><b class="${h}">${f}</b></span>
            </div>
            <div class="ba-hp-row">
              <img class="ba-hp-ico" src="${Z(`ico_hp.png`)}" alt="HP" />
              <div class="ba-hp-bar"><span style="width:${i}%"></span></div>
              <span class="ba-hp-num">${e.hp}</span>
            </div>
            <div class="ba-tempo-track" title="Initiative Tempo (${l}%, 100% = Bonus Strike!)">
              <span style="width:${l}%"></span>
            </div>
          </div>
        </div>
        <img class="ba-rarity-frame" src="${_n[e.species.rarity]}" alt="" aria-hidden="true" />
        ${s.length?`<div class="ba-float-badges ${n===`rival`?`bot`:`top`}">${s.join(``)}</div>`:``}
      </div>`}renderInspectorModal(){if(!this.inspected)return``;let e=this.inspected.side===`player`?this.state.player:this.state.rivalTeam,t=e.fighters[this.inspected.idx],n=this.inspected.idx===e.activeIndex,r=t.species.role===`Striker`?`EDGE vs Disruptor (+15% DMG, +10% Crit)`:t.species.role===`Disruptor`?`EDGE vs Tank (+15% DMG, +10% Crit)`:t.species.role===`Tank`?`EDGE vs Striker (+15% DMG, +10% Crit)`:`Neutral class (no weakness)`;return`
      <div class="ba-modal-backdrop" data-act="close-inspect">
        <div class="ba-inspect-wood" onclick="event.stopPropagation()">
          <div class="ba-inspect-head">
            <div class="ba-inspect-thumb-wrap">
              <img class="ba-inspect-thumb" src="${Cn(t.species.id)}" alt="" />
              <img class="ba-inspect-role" src="${Q[t.species.role]}" alt="${t.species.role}" />
            </div>
            <div class="ba-inspect-meta">
              <div class="ba-inspect-title">${$(t.species.name)} <span class="ba-rank-inline">${t.card.rank}</span></div>
              <div class="ba-inspect-sub">${t.species.rarity} | ${t.species.role} | COST ${t.species.cost}</div>
              <div class="ba-inspect-edge"><img class="ba-micro-ico" src="${Z(`ico_edge.png`)}" alt="" />${r}</div>
            </div>
          </div>

          <div class="ba-inspect-stats">
            <div><img class="ba-stat-ico" src="${Z(`ico_hp.png`)}" alt="" /><span>HP</span><b>${t.hp}/${t.maxHp}</b></div>
            <div><img class="ba-stat-ico" src="${Z(`ico_atk.png`)}" alt="" /><span>ATK</span><b>${t.card.atk}</b></div>
            <div><img class="ba-stat-ico" src="${Z(`ico_def.png`)}" alt="" /><span>DEF</span><b>${t.card.def}</b></div>
            <div><img class="ba-stat-ico" src="${Z(`ico_spd.png`)}" alt="" /><span>SPD</span><b>${t.card.spd}</b></div>
          </div>

          <div class="ba-inspect-plaque ${n?`is-live`:``}">
            <div class="ba-ib-tag">ACTIVE SKILL ${n?`(ACTIVE IN FRONT)`:`(WHEN IN FRONT)`}</div>
            <strong>${$(t.species.active.name)} (${t.species.active.cost} Energy)</strong>
            <p>${$(t.species.active.desc)}</p>
          </div>

          <div class="ba-inspect-plaque ${!n&&t.hp>0?`is-live`:``}">
            <div class="ba-ib-tag">BENCH PASSIVE ${!n&&t.hp>0?`(CURRENTLY BUFFING ACTIVE)`:`(WHEN ON BENCH)`}</div>
            <strong>${$(t.species.bench.name)}</strong>
            <p>${$(t.species.bench.desc)}</p>
          </div>

          ${(()=>{let e=Dn(t);return e.length===0?``:`<div class="ba-inspect-glossary">${e.map(e=>`<div><b>${$(e.term)}:</b> ${$(e.text)}</div>`).join(``)}</div>`})()}

          <button type="button" class="ba-sprite-btn btn-atk full" data-act="close-inspect">CLOSE</button>
        </div>
      </div>`}render(){let t=this.state.rival,r=this.state.player,i=this.state.rivalTeam,a=_(r),o=_(i),s=v(r),c=v(i),l=S(this.state,`player`,!1),u=S(this.state,`player`,!0),d=[0,1,2].filter(e=>e!==r.activeIndex),f=[0,1,2].filter(e=>e!==i.activeIndex),p=d.some(e=>r.fighters[e].hp>0)&&this.state.winner===null,h=m(r),g=h.length>0&&this.state.winner===null,y=xn.map(e=>`<option value="${e.id}" ${e.id===this.deckPresetId?`selected`:``}>${$(e.label)}</option>`).join(``),b=i.fighters.map((e,t)=>`<img class="ba-gem-img" style="left:${vn[t]}%" src="${Z(e.hp>0?`ruby_lit.png`:`ruby_dim.png`)}" alt="${e.hp>0?`Alive`:`KO`}" />`).join(``),x=r.fighters.filter(e=>e.hp>0).length,C=Array.from({length:5},(e,t)=>`<img class="ba-crystal-img" style="left:${yn[t]}%" src="${Z(t<r.energy?`crystal_lit.png`:`crystal_dim.png`)}" alt="" />`).join(``),w=n.map((e,t)=>`<option value="${t}" ${t===this.rivalIdx?`selected`:``}>L${e.tier} ${$(e.name)} (Cap ${e.budgetCap??`Open`})</option>`).join(``),T=t.name.split(` `),E=T[0]?.toUpperCase()??t.name,D=T.slice(1).join(` `).toUpperCase(),O=this.devMode?`
        <div class="ba-demo-bar">
          <select class="ba-rival-select" aria-label="Select Battle Rival">${w}</select>
          <button type="button" class="ba-mini-btn" data-act="restart">Reset</button>
          <button type="button" class="ba-mini-btn" data-act="speed">${this.speedMult}x</button>
          <button type="button" class="ba-mini-btn ${this.vfxLabOpen?`is-active`:``}" data-act="toggle-vfx-lab">VFX Lab</button>
        </div>
        <div class="ba-demo-bar">
          <select class="ba-deck-select" aria-label="Select Meta Deck Preset">${y}</select>
          ${g?`<button type="button" class="ba-mini-btn devour-btn" data-act="devour-mode">DEVOUR</button>`:``}
        </div>
        ${this.vfxLabOpen?this.renderVfxLabPanel():``}`:`
        <div class="ba-embed-bar">
          <div class="ba-embed-meta">
            <strong>${$(t.name)}</strong>
            <span>${$(this.options.encounter?.bossTrait?.name??this.options.encounter?.modifierId?.replace(/_/g,` `)??t.region)}</span>
          </div>
          <div class="ba-embed-actions">
            ${g?`<button type="button" class="ba-mini-btn devour-btn" data-act="devour-mode">DEVOUR</button>`:``}
            <button type="button" class="ba-mini-btn" data-act="speed" aria-label="Toggle battle speed">${this.speedMult}x</button>
            ${this.options.onClose?`<button type="button" class="ba-mini-btn" data-act="close-battle" aria-label="Retreat from battle">${this.state.winner===null?`EXIT`:`DONE`}</button>`:``}
          </div>
        </div>`,k=this.state.winner===null&&o.hp>0&&(o.bossCharged||i.energy>=o.species.active.cost),A=this.surgeComboCount>=2&&this.state.winner===null?`<div class="ba-surge-combo-banner ${this.surgeComboJustBumped?`is-pop`:``}" data-surge-combo="${this.surgeComboCount}">
            <img class="ba-micro-ico" src="${Z(`ico_edge.png`)}" alt="" />
            <span>SURGE COMBO x${this.surgeComboCount}</span>
          </div>`:``,j=k?`<div class="ba-charge-warn-plaque" role="status" aria-live="polite">
          <img class="ba-micro-ico" src="${Z(`ruby_lit.png`)}" alt="" />
          <span>CHARGED: SURGE NEXT!</span>
        </div>`:``;this.root.innerHTML=`
      <div class="ba-shell ${this.embedded?`is-embedded`:``}">
        ${O}

        <div class="ba-phone ${this.embedded?`is-embedded`:``}">
          <canvas class="ba-vfx-canvas"></canvas>

          <header class="ba-topbar">
            <img class="ba-topbar-bg" src="${Z(`topbar.png`)}" alt="" aria-hidden="true" />
            <img class="ba-rival-crest" src="${Q[o.species.role]}" alt="${o.species.role}" />
            <div class="ba-rival-names">
              <span class="ba-rn-sub">${$(E)}</span>
              <strong class="ba-rn-main">${$(D||E)}</strong>
            </div>
            <div class="ba-ruby-layer" title="Remaining Rival Fish (3v3)">
              ${b}
            </div>
            <div class="ba-round-slot" title="Current Turn"><span>TURN</span><b>${this.state.round}</b></div>
            <div class="ba-cost-slot" title="Your Remaining Fish"><span>YOU</span><b>${x}/3</b></div>
          </header>

          <div class="ba-arena-field tide-${this.state.tidePhase} ${k?`is-rival-charged`:``}">
            <div class="ba-board-layer board-high" aria-hidden="true"></div>
            <div class="ba-board-layer board-low" aria-hidden="true"></div>

            <div class="ba-tide-medallion" title="${this.state.tidePhase===`high`?`High Tide (+15% Skill DMG)`:`Low Tide (+15% Shield & Heal)`} - ${this.state.tideTurnsLeft} turn(s) until shift">
              <img class="ba-tide-ico" src="${Z(this.state.tidePhase===`high`?`tide_high.png`:`tide_low.png`)}" alt="${this.state.tidePhase===`high`?`High Tide`:`Low Tide`}" />
              <span class="ba-tide-cd">${this.state.tideTurnsLeft}</span>
            </div>

            <div class="ba-rival-energy-rack ${k?`is-charged`:``}" title="Rival Tide Energy (${i.energy}/5)">
              ${Array.from({length:5},(e,t)=>`<img class="ba-mini-crystal" src="${Z(t<i.energy?`crystal_lit.png`:`crystal_dim.png`)}" alt="" />`).join(``)}
            </div>

            ${j}
            ${A}

            <section class="ba-zone ba-enemy-zone">
              ${this.renderBenchCard(i.fighters[f[0]],f[0],`rival`,`left`,!1,!1)}
              ${this.renderActiveCard(o,i.activeIndex,`rival`,c)}
              ${this.renderBenchCard(i.fighters[f[1]],f[1],`rival`,`right`,!1,!1)}
            </section>

            <section class="ba-fx-band ${this.lastBannerHtml?`is-active`:`is-idle`}">${this.lastBannerHtml}</section>

            <section class="ba-zone ba-player-zone">
              ${this.renderBenchCard(r.fighters[d[0]],d[0],`player`,`left`,this.switchMode&&r.fighters[d[0]].hp>0||this.devourMode&&h.includes(d[0]),e(r.fighters[d[0]].species.role,o.species.role))}
              ${this.renderActiveCard(a,r.activeIndex,`player`,s)}
              ${this.renderBenchCard(r.fighters[d[1]],d[1],`player`,`right`,this.switchMode&&r.fighters[d[1]].hp>0||this.devourMode&&h.includes(d[1]),e(r.fighters[d[1]].species.role,o.species.role))}
            </section>
          </div>

          <footer class="ba-dock">
            <img class="ba-dock-bg" src="${Z(`dock.png`)}" alt="" aria-hidden="true" />
            <div class="ba-crystal-layer" title="Your Tide Energy (${r.energy}/5)">
              ${C}
            </div>
            ${this.state.winner===null?this.switchMode||this.devourMode?`<div class="ba-switch-prompt">
                      <span>${this.devourMode?`Tap a Prey ally to DEVOUR!`:`Tap a glowing Bench card!`}</span>
                      <button type="button" class="ba-sprite-btn btn-switch sm" data-act="cancel-switch">CANCEL</button>
                    </div>`:`<div class="ba-actions">
                      <button type="button" class="ba-sprite-btn btn-atk" data-act="attack" ${this.busy?`disabled`:``}>
                        <span class="ba-btn-title">ATTACK ${l.hasEdge?`<img class="ba-micro-ico" src="${Z(`ico_edge.png`)}" alt="EDGE" />`:``}</span>
                        <span class="ba-btn-sub">(${l.minDmg}-${l.maxDmg})</span>
                      </button>
                      <button type="button" class="ba-sprite-btn btn-skill ${u.canUse&&Tn(this.state,`player`)?`is-combo-ready`:``}" data-act="skill" ${!u.canUse||this.busy?`disabled`:``}>
                        <span class="ba-btn-title">${$(u.label.toUpperCase())}</span>
                        <span class="ba-btn-sub">${u.energyCost}E ${En(a.species.active)}</span>
                      </button>
                      <button type="button" class="ba-sprite-btn btn-switch" data-act="switch-mode" ${!p||this.busy?`disabled`:``}>
                        <span class="ba-btn-title">SWITCH</span>
                      </button>
                    </div>`:this.devMode?`<button type="button" class="ba-sprite-btn btn-skill full" data-act="restart">PLAY AGAIN</button>`:`<button type="button" class="ba-sprite-btn btn-skill full" data-act="close-battle">CONTINUE</button>`}
          </footer>
          ${this.renderInspectorModal()}
        </div>
        ${this.devMode?`<div class="ba-tip-bar"><strong>Tip:</strong> ${$(t.tip)} | <strong>Tap any card</strong> to inspect full skills.</div>`:``}
      </div>`,this.surgeComboJustBumped=!1,this.attachVfxCanvas(),this.bindEvents()}bindEvents(){this.root.querySelector(`.ba-rival-select`)?.addEventListener(`change`,e=>{this.rivalIdx=Number(e.target.value),this.busy=!1,this.switchMode=!1,this.devourMode=!1,this.inspected=null,this.state=this.buildMatch(this.rivalIdx),this.lastBannerHtml=``,this.render()}),this.root.querySelector(`.ba-deck-select`)?.addEventListener(`change`,e=>{this.deckPresetId=e.target.value,this.busy=!1,this.switchMode=!1,this.devourMode=!1,this.inspected=null,this.state=this.buildMatch(this.rivalIdx),this.lastBannerHtml=``,this.render()}),this.root.querySelectorAll(`[data-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.act;if(t===`restart`)this.busy=!1,this.switchMode=!1,this.inspected=null,this.state=this.buildMatch(this.rivalIdx),this.lastBannerHtml=``,this.render();else if(t===`speed`)this.speedMult=this.speedMult===1?2:1,this.render();else if(t===`toggle-vfx-lab`)this.vfxLabOpen=!this.vfxLabOpen,this.render();else if(t===`vfx-demo`){let t=e.dataset.demo;t&&this.playLabDemo(t)}else t===`attack`?this.handleAction({type:`attack`}):t===`skill`?this.handleAction({type:`skill`}):t===`switch-mode`?(this.switchMode=!0,this.devourMode=!1,this.render()):t===`devour-mode`?(this.devourMode=!0,this.switchMode=!1,this.render()):t===`cancel-switch`?(this.switchMode=!1,this.devourMode=!1,this.render()):t===`close-inspect`?(this.playAudio(`ui`),this.inspected=null,this.render()):t===`close-battle`&&(this.playAudio(`ui`),this.options.onClose?.())})}),this.root.querySelectorAll(`[data-card-tap]`).forEach(e=>{e.addEventListener(`click`,()=>{if(this.busy)return;let t=e.dataset.side,n=Number(e.dataset.idx);this.devourMode&&e.classList.contains(`switch-target`)?(this.devourMode=!1,this.handleAction({type:`devour`,targetIndex:n})):this.switchMode&&e.classList.contains(`switch-target`)?this.handleAction({type:`switch`,targetIndex:n}):(this.inspected={side:t,idx:n},this.render())})})}injectStyles(){if(document.getElementById(`ba-styles`))return;let e=document.createElement(`style`);e.id=`ba-styles`,e.textContent=`
      @font-face {
        font-family: 'Cinzel';
        src: url('${hn}') format('woff2');
        font-weight: 800;
        font-display: swap;
      }
      body.ba-preview-body { margin: 0; background: #07131d; font-family: 'Cinzel', Georgia, serif; color: #fff6e0; display: flex; justify-content: center; padding: 10px; }
      .ba-shell, .ba-shell * { box-sizing: border-box; }
      .ba-shell { display: flex; flex-direction: column; align-items: center; gap: 6px; font-family: 'Cinzel', Georgia, serif; color: #fff6e0; }
      .ba-shell.is-embedded { width: 100%; height: 100%; min-height: 0; gap: 0; justify-content: flex-start; overflow: hidden; }
      .ba-demo-bar { display: flex; gap: 6px; width: 390px; font-family: system-ui, sans-serif; }
      .ba-embed-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        width: 100%; max-width: 390px; min-height: 44px; padding: 4px 8px;
        background: linear-gradient(180deg, #3b2413 0%, #24140a 100%);
        border-bottom: 2px solid #b5874c;
        font-family: system-ui, sans-serif;
      }
      .ba-embed-meta { display: flex; flex-direction: column; min-width: 0; line-height: 1.15; }
      .ba-embed-meta strong { font-family: 'Cinzel', Georgia, serif; font-size: 12px; color: #fef08a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ba-embed-meta span { font-size: 10px; font-weight: 700; color: #d8c098; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ba-embed-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
      .ba-rival-select, .ba-deck-select { flex: 1; background: #3b2413; color: #fbe8c3; border: 2px solid #b5874c; border-radius: 0; padding: 5px 8px; font-weight: 800; font-size: 11.5px; }
      .ba-mini-btn { background: #513219; color: #fbe8c3; border: 2px solid #b5874c; border-radius: 0; min-height: 36px; padding: 5px 10px; font-weight: 800; font-size: 11.5px; cursor: pointer; }
      .ba-mini-btn.is-active { background: #7c4a16; border-color: #fde047; color: #fef08a; }
      .ba-mini-btn.devour-btn { background: #7f1d1d; border-color: #f59e0b; color: #fef08a; }

      .ba-vfx-lab {
        width: 390px; background: #1e130b; border: 2px solid #b5874c; padding: 7px 8px;
        display: flex; flex-direction: column; gap: 6px; font-family: system-ui, sans-serif;
      }
      .ba-vfx-lab-group { display: flex; flex-direction: column; gap: 4px; }
      .ba-vfx-lab-title { font-size: 9.5px; font-weight: 900; letter-spacing: 0.7px; color: #f6d591; text-transform: uppercase; }
      .ba-vfx-lab-grid { display: flex; flex-wrap: wrap; gap: 4px; }
      .ba-lab-btn {
        background: #3b2413; color: #fbe8c3; border: 1.5px solid #9c723f; border-radius: 0;
        padding: 3px 6px; font-size: 10.5px; font-weight: 700; cursor: pointer;
      }
      .ba-lab-btn:hover { background: #5c381c; border-color: #fde047; color: #ffffff; }
      .ba-lab-btn.is-heal { border-color: #34d399; color: #a7f3d0; }
      .ba-lab-btn.is-tier { border-color: #fb923c; color: #fef08a; }

      .ba-active-card.hit-flash {
        animation: baHitFlash 0.34s ease;
      }
      @keyframes baHitFlash {
        0% { filter: brightness(2.3) saturate(1.4) drop-shadow(0 0 22px #ef4444); }
        45% { filter: brightness(1.45) drop-shadow(0 0 12px #fb923c); }
        100% { filter: none; }
      }
      .ba-active-card.heal-glow {
        animation: baHealGlow 0.85s ease;
      }
      @keyframes baHealGlow {
        0% { filter: drop-shadow(0 0 0 rgba(52,211,153,0)); transform: translateY(0); }
        35% { filter: brightness(1.22) drop-shadow(0 0 22px #34d399) drop-shadow(0 0 10px #fde68a); transform: translateY(-5px) scale(1.03); }
        100% { filter: drop-shadow(0 0 0 rgba(52,211,153,0)); transform: translateY(0); }
      }

      .ba-phone {
        width: 390px; height: 720px; border-radius: 0; overflow: hidden;
        display: flex; flex-direction: column; position: relative;
        box-shadow: 0 24px 56px rgba(0,0,0,0.8);
        background: #23140a;
      }
      .ba-phone.is-embedded {
        flex: 1 1 auto; min-height: 0;
        width: 100%; max-width: 390px; height: auto;
        border-radius: 0; box-shadow: none;
      }
      .ba-phone.is-hitstop .ba-active-card,
      .ba-phone.is-hitstop .ba-bench-card {
        animation-play-state: paused !important;
      }
      .ba-phone.board-shake-micro { animation: baBoardShakeMicro 0.24s ease; }
      .ba-phone.board-shake { animation: baBoardShake 0.44s ease; }
      .ba-phone.board-shake-heavy { animation: baBoardShakeHeavy 0.56s ease; }
      @keyframes baBoardShakeMicro { 0%,100%{transform:translate(0,0)} 22%{transform:translate(-3px,2px)} 52%{transform:translate(3px,-2px)} 78%{transform:translate(-2px,1px)} }
      @keyframes baBoardShake { 0%,100%{transform:translate(0,0)} 15%{transform:translate(-6px,4px)} 35%{transform:translate(6px,-4px)} 55%{transform:translate(-4px,3px)} 75%{transform:translate(3px,-2px)} }
      @keyframes baBoardShakeHeavy { 0%,100%{transform:translate(0,0)} 10%{transform:translate(-11px,7px) rotate(-0.6deg)} 24%{transform:translate(11px,-7px) rotate(0.6deg)} 38%{transform:translate(-9px,6px) rotate(-0.4deg)} 54%{transform:translate(8px,-5px) rotate(0.4deg)} 72%{transform:translate(-5px,3px)} 86%{transform:translate(3px,-2px)} }

      /* Phase D1: OVERKILL! VFX Banner (Chamfered Coastal Nautical Plaque, 0 CSS pills) */
      .ba-overkill-banner {
        position: absolute; left: 14px; right: 14px; top: 44%; transform: translateY(-50%); z-index: 48;
        padding: 10px 14px; pointer-events: none;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
        background: linear-gradient(180deg, #991b1b 0%, #5c0c14 55%, #34070c 100%);
        border: 2px solid #fbbf24;
        clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px);
        box-shadow: inset 0 1px 0 rgba(254, 240, 138, 0.65), 0 10px 28px rgba(0, 0, 0, 0.9);
        animation: baOverkillPop 0.34s cubic-bezier(0.16, 1.32, 0.32, 1) forwards;
      }
      .ba-overkill-banner strong {
        font-family: 'Cinzel', Georgia, serif; font-size: 22px; font-weight: 900; letter-spacing: 2px;
        color: #fef08a; text-shadow: 0 2px 0 #5c1208, 0 0 16px rgba(251, 191, 36, 0.9);
        line-height: 1.05;
      }
      .ba-overkill-banner span {
        font-family: system-ui, sans-serif; font-size: 11px; font-weight: 900; letter-spacing: 1px;
        color: #ffe4a3; text-shadow: 0 1px 2px #000;
      }
      @keyframes baOverkillPop { 0%{transform:translateY(-50%) scale(0.5);opacity:0} 45%{transform:translateY(-50%) scale(1.08);opacity:1} 100%{transform:translateY(-50%) scale(1);opacity:1} }

      /* Phase D1: SURGE COMBO xN Banner (Chamfered Coastal Nautical Plaque, 0 CSS pills) */
      .ba-surge-combo-banner {
        position: absolute; left: 8px; bottom: 8px; z-index: 24; pointer-events: none;
        display: inline-flex; align-items: center; gap: 5px;
        padding: 5px 11px;
        background: linear-gradient(180deg, #1b4d63 0%, #0d2b3a 100%);
        border: 1.5px solid #f5c259;
        clip-path: polygon(7px 0, calc(100% - 7px) 0, 100% 7px, 100% calc(100% - 7px), calc(100% - 7px) 100%, 7px 100%, 0 calc(100% - 7px), 0 7px);
        box-shadow: inset 0 1px 0 rgba(254, 240, 138, 0.45), 0 4px 12px rgba(0, 0, 0, 0.72);
        font-family: 'Cinzel', Georgia, serif; font-size: 10.5px; font-weight: 900; letter-spacing: 0.7px;
        color: #fef08a; text-shadow: 0 1.5px 0 #1f1005;
      }
      .ba-surge-combo-banner.is-pop {
        animation: baComboBannerPop 0.34s cubic-bezier(0.2, 1.4, 0.36, 1);
      }
      @keyframes baComboBannerPop { 0%{transform:scale(0.75)} 50%{transform:scale(1.14)} 100%{transform:scale(1)} }

      /* Phase D1: Boss / Rival Charged Surge Warning Frame & Plaque (Coral-Ruby, 0 CSS pills) */
      .ba-arena-field.is-rival-charged {
        box-shadow: inset 0 0 0 3px rgba(244, 63, 94, 0.85), inset 0 0 24px rgba(225, 29, 72, 0.45);
        animation: baChargeFieldPulse 1.25s ease-in-out infinite;
      }
      @keyframes baChargeFieldPulse {
        0%, 100% { box-shadow: inset 0 0 0 2.5px rgba(244, 63, 94, 0.65), inset 0 0 16px rgba(225, 29, 72, 0.3); }
        50% { box-shadow: inset 0 0 0 3.5px rgba(251, 113, 133, 0.98), inset 0 0 28px rgba(225, 29, 72, 0.58); }
      }
      .ba-active-card.ba-rival-active.is-surge-charged {
        filter: drop-shadow(0 0 14px rgba(244, 63, 94, 0.92)) drop-shadow(0 12px 18px rgba(0, 0, 0, 0.72));
        animation: baBossChargeCardPulse 1.15s ease-in-out infinite;
      }
      @keyframes baBossChargeCardPulse {
        0%, 100% { filter: drop-shadow(0 0 10px rgba(244, 63, 94, 0.75)) drop-shadow(0 12px 18px rgba(0, 0, 0, 0.72)); }
        50% { filter: drop-shadow(0 0 22px rgba(251, 113, 133, 1)) drop-shadow(0 12px 18px rgba(0, 0, 0, 0.72)); }
      }
      .ba-charge-warn-plaque {
        position: absolute; top: 6px; left: 50%; transform: translateX(-50%); z-index: 24;
        pointer-events: none;
        display: inline-flex; align-items: center; gap: 5px;
        padding: 4px 10px;
        background: linear-gradient(180deg, #b91c1c 0%, #6b0f1a 100%);
        border: 1.5px solid #fda4af;
        clip-path: polygon(6px 0, calc(100% - 6px) 0, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0 calc(100% - 6px), 0 6px);
        box-shadow: inset 0 1px 0 rgba(255, 228, 230, 0.45), 0 4px 12px rgba(0, 0, 0, 0.8);
        font-family: system-ui, sans-serif; font-size: 9.5px; font-weight: 900; letter-spacing: 0.7px;
        color: #fff1f2; text-shadow: 0 1px 2px #4c0519; white-space: nowrap;
        animation: baChargeWarnPulse 1.15s ease-in-out infinite;
      }
      @keyframes baChargeWarnPulse {
        0%, 100% { transform: translateX(-50%) scale(1); filter: brightness(1); }
        50% { transform: translateX(-50%) scale(1.04); filter: brightness(1.18); }
      }
      .ba-event-note.overkill { color: #fde047; text-shadow: 0 1px 2px #5c1208; }
      .ba-phone.skill-spotlight .ba-arena-field::after {
        content: ''; position: absolute; inset: 0; z-index: 12; pointer-events: none;
        background: radial-gradient(circle at 50% 50%, rgba(8, 22, 36, 0.25) 0%, rgba(2, 8, 16, 0.72) 100%);
      }
      .ba-active-card.skill-charge {
        z-index: 28; transform: scale(1.22) translateY(-6px);
        filter: drop-shadow(0 0 28px #fde047) drop-shadow(0 0 12px #38bdf8);
        transition: transform 0.22s cubic-bezier(0.22, 1.4, 0.36, 1), filter 0.22s ease;
      }
      .ba-skill-callout {
        position: absolute; left: 8px; right: 8px; top: 47%; transform: translateY(-50%); z-index: 45;
        height: 58px; pointer-events: none;
        background: url('${Z(`event_ribbon.png`)}') center center / 100% 100% no-repeat;
        display: flex; align-items: center; justify-content: center;
        filter: drop-shadow(0 8px 20px rgba(0,0,0,0.9));
        animation: baSkillCallout 0.36s cubic-bezier(0.16, 1.25, 0.3, 1) forwards;
      }
      .ba-skill-callout span {
        font-family: 'Cinzel', Georgia, serif; font-size: 18px; font-weight: 900; letter-spacing: 1.4px;
        color: #fef08a; text-shadow: 0 2px 0 #5c1c05, 0 0 14px rgba(251, 191, 36, 0.85);
      }
      @keyframes baSkillCallout { 0%{transform:translateY(-50%) scale(0.55);opacity:0} 35%{transform:translateY(-50%) scale(1.06);opacity:1} 100%{transform:translateY(-50%) scale(1);opacity:1} }
      .ba-vfx-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 30; }

      /* Shared Hand-Painted Mini Icons (Zero Emojis) */
      .ba-stat-ico { width: 13px; height: 13px; object-fit: contain; vertical-align: middle; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.7)); }
      .ba-hp-ico { width: 13px; height: 13px; object-fit: contain; flex-shrink: 0; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.7)); }
      .ba-mini-ico { width: 12px; height: 12px; object-fit: contain; vertical-align: -2px; margin-right: 3px; }
      .ba-micro-ico { width: 12px; height: 12px; object-fit: contain; flex-shrink: 0; }

      /* Carved Wood & Brass Top Bar (Pixel-Exact Socket Calibration) */
      .ba-topbar { position: relative; height: 72px; width: 100%; flex-shrink: 0; z-index: 14; margin-bottom: -10px; }
      .ba-topbar-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; pointer-events: none; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.65)); }
      .ba-rival-crest { position: absolute; left: 9.1%; top: 49.5%; transform: translate(-50%, -50%); width: 26px; height: 26px; object-fit: contain; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.75)); }
      .ba-rival-names { position: absolute; left: 14.5%; top: 50%; transform: translateY(-50%); width: 18%; display: flex; flex-direction: column; line-height: 1.05; }
      .ba-rn-sub { font-size: 7.5px; color: #e9c991; letter-spacing: 0.4px; }
      .ba-rn-main { font-size: 12.5px; color: #fff6e0; text-shadow: 0 1px 2px #000; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ba-ruby-layer { position: absolute; inset: 0; pointer-events: none; }
      .ba-rack-caption { position: absolute; top: 3.5px; left: 50%; transform: translateX(-50%); font-size: 7.5px; font-family: system-ui, sans-serif; font-weight: 900; color: #fde68a; letter-spacing: 0.8px; text-shadow: 0 1px 2px #000; white-space: nowrap; }
      .ba-gem-img { position: absolute; top: 55.2%; transform: translate(-50%, -50%); width: 40px; height: 40px; object-fit: contain; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.6)); }
      .ba-round-slot { position: absolute; left: 70.2%; top: 50%; transform: translateY(-50%); width: 11.5%; display: flex; flex-direction: column; align-items: center; line-height: 1.05; }
      .ba-round-slot span { font-size: 7.5px; color: #e2be84; letter-spacing: 0.4px; }
      .ba-round-slot b { font-size: 14px; color: #fff4d2; text-shadow: 0 1px 3px #000; }
      .ba-cost-slot { position: absolute; left: 83%; top: 50%; transform: translateY(-50%); width: 13.5%; display: flex; flex-direction: column; align-items: center; line-height: 1.05; }
      .ba-cost-slot span { font-size: 7.5px; color: #86efac; letter-spacing: 0.4px; }
      .ba-cost-slot b { font-size: 13px; color: #fff6e0; text-shadow: 0 1px 2px #000; }

      /* Approved Sunlit AAA Harbor Duel Board (High Tide <-> Low Tide Crossfade) */
      .ba-arena-field {
        flex: 1; display: flex; flex-direction: column; justify-content: space-between;
        position: relative; overflow: hidden; padding: 10px 0 14px; background: #1c3a47;
      }
      .ba-board-layer { position: absolute; inset: 0; background-position: center center; background-size: 100% 100%; background-repeat: no-repeat; pointer-events: none; transition: opacity 0.85s ease-in-out; }
      .ba-board-layer.board-high { background-image: url('${pn}'); z-index: 0; opacity: 1; }
      .ba-board-layer.board-low { background-image: url('${mn}'); z-index: 1; opacity: 0; }
      .ba-arena-field.tide-low .ba-board-layer.board-low { opacity: 1; }

      .ba-tide-medallion {
        position: absolute; top: 6px; left: 8px; z-index: 16;
        width: 48px; height: 48px;
        filter: drop-shadow(0 3px 6px rgba(0,0,0,0.75));
      }
      .ba-tide-ico { width: 100%; height: 100%; object-fit: contain; display: block; }
      .ba-tide-cd {
        position: absolute; right: -4px; bottom: -2px;
        background: url('${Z(`tile_frame.png`)}') center center / 100% 100% no-repeat;
        color: #fff6e0; font-family: 'Cinzel', Georgia, serif; font-size: 10.5px; font-weight: 900;
        padding: 1px 6px; line-height: 1.1; text-shadow: 0 1px 2px #000;
      }
      .ba-rival-energy-rack {
        position: absolute; top: 10px; right: 10px; z-index: 16;
        display: flex; align-items: center; gap: 2px;
        background: url('${Z(`event_ribbon.png`)}') center center / 100% 100% no-repeat;
        padding: 4px 11px; filter: drop-shadow(0 2px 5px rgba(0,0,0,0.65));
      }
      .ba-mini-crystal { width: 13px; height: 15px; object-fit: contain; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.7)); }

      .ba-zone { flex: 1; display: flex; align-items: center; justify-content: center; position: relative; z-index: 4; }

      /* Compact Sculpted Rarity-Framed Active Battle Card (8 Hand-Painted Rarity Frames) */
      .ba-active-card {
        position: relative; z-index: 15; width: 156px; height: 212px; cursor: pointer;
        filter: drop-shadow(0 12px 18px rgba(0,0,0,0.72));
        transition: transform 0.16s cubic-bezier(0.22, 1.35, 0.36, 1), filter 0.18s ease;
      }
      .ba-rarity-frame {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill;
        pointer-events: none; z-index: 8;
      }
      .ba-card-medallion {
        position: absolute; top: -8px; left: -9px; z-index: 12;
        width: 30px; height: 30px; object-fit: contain;
        filter: drop-shadow(0 3px 5px rgba(0,0,0,0.8));
      }
      .ba-card-inner {
        position: absolute; top: 18px; right: 16px; bottom: 16px; left: 16px;
        border-radius: 5px; overflow: hidden; display: flex; flex-direction: column;
        background: #0c1f2e; z-index: 4;
      }
      .ba-active-card.is-holo .ba-card-inner::after {
        content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 6;
        background: linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.2) 48%, rgba(110,245,255,0.16) 54%, transparent 78%);
        mix-blend-mode: screen;
      }
      .ba-active-card.windup-up { transform: translateY(14px) scale(1.13) rotate(-4deg); filter: drop-shadow(0 20px 26px rgba(0,0,0,0.85)); z-index: 25; }
      .ba-active-card.windup-down { transform: translateY(-14px) scale(1.13) rotate(4deg); filter: drop-shadow(0 20px 26px rgba(0,0,0,0.85)); z-index: 25; }
      .ba-active-card.slam-up { transform: translateY(-118px) scale(1.18); transition: transform 0.1s cubic-bezier(0.55, 0.05, 0.85, 0.35); z-index: 28; }
      .ba-active-card.slam-down { transform: translateY(118px) scale(1.18); transition: transform 0.1s cubic-bezier(0.55, 0.05, 0.85, 0.35); z-index: 28; }
      .ba-active-card.switch-dive { transform: scale(0.45) rotate(16deg); opacity: 0.15; transition: transform 0.19s ease-in, opacity 0.19s ease-in; }
      .ba-active-card.enter-pop { animation: baEnterPop 0.36s cubic-bezier(0.18, 1.45, 0.32, 1); }
      @keyframes baEnterPop { 0%{transform:scale(0.52) translateY(22px) rotate(-8deg);opacity:0.2} 65%{transform:scale(1.08) translateY(-4px) rotate(1deg);opacity:1} 100%{transform:scale(1) translateY(0) rotate(0deg);opacity:1} }
      .ba-active-card.hit-shake { animation: baHitShake 0.34s ease; }
      .ba-active-card.hit-crit { animation: baHitShake 0.42s ease; filter: drop-shadow(0 0 24px #ffd84d) brightness(1.35); }
      .ba-active-card.hit-tap { animation: baHitTap 0.24s ease; }
      @keyframes baHitTap { 0%,100%{transform:translateX(0)} 35%{transform:translateX(-4px);filter:brightness(1.25)} 70%{transform:translateX(3px)} }
      .ba-active-card.hit-recoil-up { animation: baRecoilUp 0.36s cubic-bezier(0.22, 1.2, 0.36, 1); }
      .ba-active-card.hit-recoil-down { animation: baRecoilDown 0.36s cubic-bezier(0.22, 1.2, 0.36, 1); }
      .ba-active-card.hit-recoil-up-heavy { animation: baRecoilUpHeavy 0.48s cubic-bezier(0.22, 1.25, 0.36, 1); }
      .ba-active-card.hit-recoil-down-heavy { animation: baRecoilDownHeavy 0.48s cubic-bezier(0.22, 1.25, 0.36, 1); }
      @keyframes baRecoilUp { 0%{transform:translateY(0);filter:brightness(1.6)} 25%{transform:translateY(-15px) rotate(-4deg);filter:brightness(1.35)} 60%{transform:translateY(4px) rotate(2deg);filter:brightness(1)} 100%{transform:translateY(0) rotate(0)} }
      @keyframes baRecoilDown { 0%{transform:translateY(0);filter:brightness(1.6)} 25%{transform:translateY(15px) rotate(4deg);filter:brightness(1.35)} 60%{transform:translateY(-4px) rotate(-2deg);filter:brightness(1)} 100%{transform:translateY(0) rotate(0)} }
      @keyframes baRecoilUpHeavy { 0%{transform:translateY(0);filter:brightness(2.2)} 20%{transform:translateY(-26px) rotate(-8deg) scale(0.92);filter:brightness(1.8)} 50%{transform:translateY(8px) rotate(5deg);filter:brightness(1.1)} 75%{transform:translateY(-5px) rotate(-2deg)} 100%{transform:translateY(0) rotate(0)} }
      @keyframes baRecoilDownHeavy { 0%{transform:translateY(0);filter:brightness(2.2)} 20%{transform:translateY(26px) rotate(8deg) scale(0.92);filter:brightness(1.8)} 50%{transform:translateY(-8px) rotate(-5deg);filter:brightness(1.1)} 75%{transform:translateY(5px) rotate(2deg)} 100%{transform:translateY(0) rotate(0)} }
      .ba-active-card.ko-crack, .ba-bench-card.ko-crack { animation: baKoCrack 0.28s ease-in forwards; }
      @keyframes baKoCrack { 0%{transform:scale(1);filter:brightness(2)} 45%{transform:scale(1.12) rotate(-7deg);filter:brightness(2.4) contrast(1.4)} 100%{transform:scale(0.6) rotate(12deg);opacity:0} }
      .ba-bench-card.bench-trigger-pop { transform: translateY(-12px) scale(1.12) rotate(0deg) !important; z-index: 22; filter: drop-shadow(0 0 18px #fde047) brightness(1.25) !important; }
      @keyframes baHitShake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-10px) rotate(-3deg)} 50%{transform:translateX(10px) rotate(3deg)} 75%{transform:translateX(-6px)} }

      .ba-card-art-window { position: relative; flex: 1; overflow: hidden; background: radial-gradient(circle at 50% 42%, #195370 0%, #0a2031 76%, #05111c 100%); }
      .ba-fish-art { width: 100%; height: 100%; object-fit: cover; display: block; }
      .ba-fish-art.is-portrait, .ba-bench-art img.is-portrait { object-fit: contain; padding: 6px 5px; background: radial-gradient(circle at 50% 44%, #1a5a7a 0%, #0a2133 74%, #05101b 100%); }
      .ba-role-banner {
        position: absolute; bottom: 0; left: 0; right: 0; z-index: 5;
        display: flex; align-items: center; justify-content: center; gap: 4px;
        background: linear-gradient(180deg, rgba(16, 10, 5, 0) 0%, rgba(16, 10, 5, 0.88) 45%, rgba(16, 10, 5, 0.96) 100%);
        padding: 6px 4px 2px;
        font-family: 'Cinzel', Georgia, serif; font-size: 8.5px; font-weight: 800; letter-spacing: 0.7px;
        color: #fde68a; text-shadow: 0 1px 2px #000;
      }
      .ba-role-banner-ico { width: 14px; height: 14px; object-fit: contain; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.9)); }
      .ba-rank-chip {
        position: absolute; top: 15px; right: 12px; z-index: 5;
        background: url('${Z(`tile_frame.png`)}') center center / 100% 100% no-repeat;
        color: #fde68a; padding: 2px 6px; font-size: 9px; font-family: 'Cinzel', Georgia, serif; font-weight: 800;
        text-shadow: 0 1px 2px #000;
      }

      .ba-card-footer { padding: 4px 12px 11px; background: linear-gradient(180deg, #241810 0%, #120b07 100%); border-top: 1.5px solid #cfa058; font-family: system-ui, sans-serif; }
      .ba-stat-line { display: flex; justify-content: space-between; align-items: center; font-size: 10px; font-weight: 900; color: #fff4d6; margin-bottom: 4px; padding: 0 2px; transition: transform 0.2s ease; }
      .ba-stat-line.stat-pop { transform: scale(1.16); filter: drop-shadow(0 0 8px #4ade80); }
      .ba-stat-item b.is-buffed { color: #4ade80; text-shadow: 0 0 6px rgba(74, 222, 128, 0.7), 0 1px 2px #000; }
      .ba-stat-item b.is-debuffed { color: #f87171; text-shadow: 0 0 6px rgba(248, 113, 113, 0.7), 0 1px 2px #000; }
      .ba-bench-pop {
        position: absolute; top: -18px; left: 50%; transform: translateX(-50%); z-index: 30;
        background: url('${Z(`tile_frame.png`)}') center center / 100% 100% no-repeat;
        color: #fef08a; font-family: system-ui, sans-serif; font-size: 9px; font-weight: 900;
        padding: 2px 7px; white-space: nowrap; pointer-events: none;
        animation: baBenchPopUp 0.72s ease-out forwards;
      }
      @keyframes baBenchPopUp { 0%{transform:translate(-50%, 6px) scale(0.7);opacity:0} 25%{transform:translate(-50%, -6px) scale(1.12);opacity:1} 100%{transform:translate(-50%, -22px) scale(0.95);opacity:0} }
      .ba-sprite-btn.btn-skill.is-combo-ready {
        animation: baComboGlow 1.15s ease-in-out infinite;
      }
      @keyframes baComboGlow { 0%,100%{filter:drop-shadow(0 0 6px #fbbf24) brightness(1.04)} 50%{filter:drop-shadow(0 0 16px #fde047) brightness(1.2)} }
      .ba-stat-item { display: inline-flex; align-items: center; gap: 2px; }
      .ba-hp-row { display: flex; align-items: center; gap: 3px; padding: 0 10px; }
      .ba-hp-bar { flex: 1; height: 6px; background: #0b161e; overflow: hidden; border: 1px solid #8a6a3e; }
      .ba-hp-bar span { display: block; height: 100%; background: linear-gradient(90deg, #16a34a, #4ade80); transition: width 0.25s ease; }
      .ba-hp-num { font-size: 9.5px; font-weight: 900; color: #fff4d6; min-width: 20px; text-align: right; }
      .ba-tempo-track { height: 3px; margin: 3px 10px 0; background: rgba(8, 22, 34, 0.9); overflow: hidden; }
      .ba-tempo-track span { display: block; height: 100%; background: linear-gradient(90deg, #0ea5e9, #67e8f9); transition: width 0.28s ease; }

      .ba-float-badges { position: absolute; left: -12px; right: -12px; display: flex; flex-wrap: wrap; gap: 3px; justify-content: center; z-index: 18; pointer-events: none; font-family: system-ui, sans-serif; }
      .ba-float-badges.top { top: -15px; }
      .ba-float-badges.bot { bottom: -14px; }
      .st-pill {
        font-size: 8.5px; font-weight: 900; padding: 2px 6px;
        clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px);
        box-shadow: inset 0 1px 0 rgba(255,235,190,0.45);
      }
      .st-pill.shield { background: #1d4ed8; color: #fff; }
      .st-pill.poison { background: #7e22ce; color: #fff; }
      .st-pill.shock { background: #ca8a04; color: #fff; }
      .st-pill.insp { background: #c2410c; color: #fff; }
      .st-pill.chum { background: #991b1b; color: #fecaca; }
      .st-pill.ink { background: #1f2937; color: #e5e7eb; }
      .st-pill.devour { background: #7c2d12; color: #fde047; }

      /* Compact Rarity-Framed Fanned Bench Cards BEHIND Active Card (z=2) */
      .ba-bench-card {
        position: relative; z-index: 2; width: 108px; height: 146px; cursor: pointer;
        padding: 0; border: none; background: transparent;
        filter: drop-shadow(0 8px 14px rgba(0,0,0,0.65));
        transition: transform 0.18s ease, filter 0.18s ease;
      }
      .ba-bench-inner {
        position: absolute; top: 13px; right: 11px; bottom: 11px; left: 11px;
        border-radius: 4px; overflow: hidden; display: flex; flex-direction: column;
        background: #0a2233; z-index: 2;
      }
      .ba-bench-frame {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill;
        pointer-events: none; z-index: 5;
      }
      .ba-bench-role-ico {
        position: absolute; top: -10px; left: 50%; transform: translateX(-50%); z-index: 7;
        width: 26px; height: 26px; object-fit: contain; pointer-events: none;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.9));
      }
      .ba-player-zone .ba-bench-card.has-aura.aura-atk { filter: drop-shadow(0 8px 14px rgba(0,0,0,0.65)) drop-shadow(0 0 8px rgba(251, 146, 60, 0.65)); }
      .ba-player-zone .ba-bench-card.has-aura.aura-def { filter: drop-shadow(0 8px 14px rgba(0,0,0,0.65)) drop-shadow(0 0 8px rgba(56, 189, 248, 0.68)); }
      .ba-player-zone .ba-bench-card.has-aura.aura-heal { filter: drop-shadow(0 8px 14px rgba(0,0,0,0.65)) drop-shadow(0 0 8px rgba(52, 211, 153, 0.65)); }
      .ba-player-zone .ba-bench-card.has-aura.aura-spd { filter: drop-shadow(0 8px 14px rgba(0,0,0,0.65)) drop-shadow(0 0 8px rgba(34, 211, 238, 0.65)); }
      .ba-player-zone .ba-bench-card.has-aura.aura-crit { filter: drop-shadow(0 8px 14px rgba(0,0,0,0.65)) drop-shadow(0 0 8px rgba(244, 63, 94, 0.65)); }
      .ba-player-zone .ba-bench-card.has-aura.aura-energy { filter: drop-shadow(0 8px 14px rgba(0,0,0,0.65)) drop-shadow(0 0 8px rgba(245, 158, 11, 0.72)); }
      .ba-bench-card.slot-left { margin-right: -12px; transform: rotate(-7deg) translateY(8px); }
      .ba-bench-card.slot-right { margin-left: -12px; transform: rotate(7deg) translateY(8px); }
      .ba-bench-card.is-ko { opacity: 0.35; filter: grayscale(1); }
      .ba-active-card.is-inked .ba-card-art-window::before {
        content: ''; position: absolute; inset: 0; z-index: 4; pointer-events: none;
        background: radial-gradient(circle at 45% 45%, rgba(15, 23, 42, 0.72) 0%, rgba(2, 6, 23, 0.45) 65%, transparent 100%);
      }
      .ba-active-card.is-chummed .ba-card-art-window::before {
        content: ''; position: absolute; inset: 0; z-index: 4; pointer-events: none;
        background: radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.34) 0%, transparent 72%);
      }
      .ba-bench-card.switch-target { z-index: 20; transform: translateY(-10px) scale(1.08) rotate(0deg); filter: drop-shadow(0 0 18px #4ade80); }
      .ba-bench-card.guard-slide-left { z-index: 26; transform: translate(88px, -6px) scale(1.18) rotate(0deg); transition: transform 0.16s cubic-bezier(0.22, 1.35, 0.36, 1); filter: drop-shadow(0 0 22px #38bdf8); }
      .ba-bench-card.guard-slide-right { z-index: 26; transform: translate(-88px, -6px) scale(1.18) rotate(0deg); transition: transform 0.16s cubic-bezier(0.22, 1.35, 0.36, 1); filter: drop-shadow(0 0 22px #38bdf8); }
      .ba-bench-card.devour-from-left { z-index: 26; transform: translate(92px, -4px) scale(0.45) rotate(12deg); opacity: 0.2; transition: transform 0.22s ease-in, opacity 0.22s ease-in; }
      .ba-bench-card.devour-from-right { z-index: 26; transform: translate(-92px, -4px) scale(0.45) rotate(-12deg); opacity: 0.2; transition: transform 0.22s ease-in, opacity 0.22s ease-in; }
      .ba-bench-art { flex: 1; overflow: hidden; background: #0a2233; }
      .ba-bench-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .ba-bench-foot { background: linear-gradient(180deg, #311f12, #180e07); border-top: 1.5px solid #c89852; padding: 3px 4px 5px; font-family: system-ui, sans-serif; }
      .ba-mini-bar { height: 5px; background: #0b161e; overflow: hidden; margin-bottom: 3px; }
      .ba-mini-bar span { display: block; height: 100%; background: linear-gradient(90deg, #16a34a, #4ade80); }
      .ba-bench-effect { display: flex; align-items: center; justify-content: center; gap: 3px; font-size: 9.5px; font-weight: 900; color: #fff6e0; text-shadow: 0 1px 2px #000; white-space: nowrap; }
      .ba-bench-effect .ba-micro-ico { width: 13px; height: 13px; }
      .ba-edge-tag {
        position: absolute; top: 2px; left: 50%; transform: translateX(-50%); z-index: 10;
        display: flex; align-items: center; gap: 2px;
        background: url('${Z(`tile_frame.png`)}') center center / 100% 100% no-repeat;
        color: #99f6e4; font-size: 8px; font-family: system-ui, sans-serif; font-weight: 900; padding: 2px 7px;
      }

      /* Hand-Painted Carved Wood & Brass Event Ribbon (event_ribbon.png) */
      .ba-fx-band {
        min-height: 46px; margin: 0 12px; padding: 6px 18px;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        text-align: center; z-index: 8; transition: opacity 0.18s ease;
      }
      .ba-fx-band.is-idle { background: transparent; pointer-events: none; }
      .ba-fx-band.is-active {
        background: url('${Z(`event_ribbon.png`)}') center center / 100% 100% no-repeat;
        filter: drop-shadow(0 5px 10px rgba(0,0,0,0.65));
      }
      .ba-event-note.tide-high { color: #7dd3fc; }
      .ba-event-note.tide-low { color: #fcd34d; }
      .ba-tiles-row { display: flex; gap: 5px; justify-content: center; width: 100%; }
      .ba-tile {
        flex: 1; max-width: 68px; min-height: 48px; padding: 4px 3px;
        background: url('${Z(`tile_frame.png`)}') center center / 100% 100% no-repeat;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
      }
      .ba-tile-val { font-size: 16px; font-weight: 800; line-height: 1.05; color: #fff6e0; text-shadow: 0 1px 2px #000; }
      .ba-tile-lbl { display: inline-flex; align-items: center; justify-content: center; font-size: 6.8px; font-family: system-ui, sans-serif; font-weight: 800; letter-spacing: 0.2px; color: #e2f0f8; white-space: nowrap; max-width: 92%; overflow: hidden; }
      .ba-tile.tier-crit .ba-tile-val { color: #fde047; }
      .ba-tile.tone-buff .ba-tile-val { color: #86efac; }
      .ba-tile.tone-edge .ba-tile-val { color: #5eead4; }
      .ba-tile.broken .ba-tile-val { color: #fca5a5; }
      .ba-final-hit { font-size: 11px; font-family: system-ui, sans-serif; font-weight: 900; color: #fff2cf; text-shadow: 0 1px 2px #000; }
      .ba-final-hit.tier-crit { color: #fde047; }
      .ba-status-pop { font-size: 9.5px; color: #86efac; margin-left: 4px; }
      .ba-idle-hint { font-size: 11px; font-family: system-ui, sans-serif; color: #e9f4fa; font-weight: 700; }
      .ba-speed-line { display: flex; align-items: center; justify-content: space-between; width: 100%; font-size: 11px; font-family: system-ui, sans-serif; font-weight: 800; }
      .ba-speed-line em { font-style: normal; color: #7be0ff; }
      .ba-speed-line .good { color: #6ee7b7; }
      .ba-speed-line .warn { color: #fca5a5; }
      .ba-event-note { font-size: 12px; font-family: system-ui, sans-serif; font-weight: 800; }
      .ba-event-note.good { color: #6ee7b7; }
      .ba-event-note.warn { color: #e9d5ff; }
      .ba-event-note.ko { color: #fca5a5; }
      .ba-victory { font-size: 11.5px; line-height: 1.25; color: #fde047; padding: 0 4px; max-width: 100%; word-break: break-word; }
      .ba-defeat { font-size: 11px; line-height: 1.25; color: #fca5a5; padding: 0 4px; max-width: 100%; }

      /* 4 Distinct Hand-Painted Damage Impact Splats (Light -> Solid -> Heavy -> Massive!) */
      .ba-splat {
        position: absolute; left: 64%; top: 54%; transform: translate(-50%, -50%);
        z-index: 42; width: 96px; height: 96px; pointer-events: none;
        background: url('${Z(`splat_solid.png`)}') center center / contain no-repeat;
        display: flex; align-items: center; justify-content: center;
        animation: baSplatPop 1.24s cubic-bezier(0.18, 1.35, 0.35, 1) forwards;
      }
      .ba-splat span { font-size: 24px; font-weight: 900; color: #fff; text-shadow: 0 2px 0 #5c1c05, 0 0 8px rgba(0,0,0,0.9); }
      .ba-splat.dmg-light { width: 82px; height: 82px; background-image: url('${Z(`splat_light.png`)}'); }
      .ba-splat.dmg-light span { font-size: 20px; color: #fff4ec; text-shadow: 0 2px 0 #5c0f0f, 0 0 6px #000; }
      .ba-splat.dmg-solid { width: 100px; height: 100px; background-image: url('${Z(`splat_solid.png`)}'); filter: drop-shadow(0 0 8px rgba(239, 68, 68, 0.55)); }
      .ba-splat.dmg-solid span { font-size: 25px; color: #fff6e0; text-shadow: 0 2px 0 #6b1208, 0 0 8px #000; }
      .ba-splat.dmg-heavy { width: 120px; height: 120px; background-image: url('${Z(`splat_heavy.png`)}'); filter: drop-shadow(0 0 12px rgba(251, 146, 60, 0.85)); }
      .ba-splat.dmg-heavy span { font-size: 29px; color: #fef08a; text-shadow: 0 2px 0 #7c2d12, 0 0 10px #000; }
      .ba-splat.dmg-massive, .ba-splat.tier-crit { width: 144px; height: 144px; background-image: url('${Z(`splat_massive.png`)}'); filter: drop-shadow(0 0 20px rgba(239, 68, 68, 0.95)); }
      .ba-splat.dmg-massive span, .ba-splat.tier-crit span { font-size: 35px; color: #fef08a; text-shadow: 0 3px 0 #7f1d1d, 0 0 14px #f59e0b; }
      .ba-splat.tier-heal { width: 96px; height: 96px; background-image: url('${Z(`splat_heal.png`)}'); filter: drop-shadow(0 0 12px rgba(52, 211, 153, 0.7)); }
      .ba-splat.tier-heal span { font-size: 23px; color: #ecfdf5; text-shadow: 0 2px 0 #064e3b, 0 0 8px #000; margin-top: -4px; }
      .ba-splat.tier-poison { width: 96px; height: 96px; background-image: url('${Z(`splat_poison.png`)}'); filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.7)); }
      .ba-splat.tier-poison span { font-size: 23px; color: #d9f99d; text-shadow: 0 2px 0 #3b0764, 0 0 8px #000; }
      @keyframes baSplatPop { 0%{transform:translate(-50%,-20%) scale(0.3);opacity:0} 24%{transform:translate(-50%,-50%) scale(1.18);opacity:1} 80%{transform:translate(-50%,-58%) scale(1);opacity:1} 100%{transform:translate(-50%,-75%) scale(0.85);opacity:0} }

      /* Carved Wood & Brass Bottom Dock (Pixel-Exact 5-Socket & Trough Alignment) */
      .ba-dock { position: relative; height: 122px; width: 100%; flex-shrink: 0; z-index: 14; margin-top: -20px; }
      .ba-dock-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; pointer-events: none; filter: drop-shadow(0 -4px 10px rgba(0,0,0,0.65)); }
      .ba-crystal-layer { position: absolute; inset: 0; pointer-events: none; z-index: 3; }
      .ba-crystal-img { position: absolute; top: 20.6%; transform: translate(-50%, -50%); width: 32px; height: 37px; object-fit: contain; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.6)); }

      .ba-actions {
        position: absolute; top: 40.5%; bottom: 18.2%; left: 7.2%; right: 7.2%; z-index: 4;
        display: grid; grid-template-columns: 1fr 1.15fr 0.92fr; gap: 7px; align-items: stretch;
      }
      .ba-sprite-btn {
        height: 100%; border: none; background: transparent; cursor: pointer;
        background-size: 100% 100%; background-repeat: no-repeat;
        color: #fffaf0; font-family: 'Cinzel', Georgia, serif; font-weight: 800;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        padding: 2px 5px; text-shadow: 0 2px 3px rgba(0,0,0,0.9);
        transition: transform 0.1s ease, filter 0.15s ease;
      }
      .ba-sprite-btn:active:not(:disabled) { transform: translateY(2px) scale(0.98); }
      .ba-sprite-btn:disabled { filter: saturate(0.22) brightness(0.68); opacity: 0.94; cursor: not-allowed; }
      .ba-sprite-btn.btn-atk { background-image: url('${Z(`btn_attack.png`)}'); }
      .ba-sprite-btn.btn-skill { background-image: url('${Z(`btn_skill.png`)}'); }
      .ba-sprite-btn.btn-switch { background-image: url('${Z(`btn_switch.png`)}'); }
      .ba-sprite-btn.full { position: absolute; top: 40.5%; bottom: 18.2%; left: 7.2%; right: 7.2%; width: auto; height: auto; z-index: 4; font-size: 15px; }
      .ba-sprite-btn.sm { height: 40px; padding: 0 18px; font-size: 12px; }
      .ba-btn-title { font-size: 11.5px; letter-spacing: 0.3px; line-height: 1.1; display: inline-flex; align-items: center; gap: 3px; }
      .ba-btn-sub { font-size: 10px; font-family: system-ui, sans-serif; font-weight: 800; color: #fff4d2; }
      .ba-switch-prompt { position: absolute; top: 40.5%; bottom: 18.2%; left: 7.2%; right: 7.2%; z-index: 4; display: flex; align-items: center; justify-content: space-between; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 800; color: #a7f3d0; padding: 0 6px; }

      /* Hand-Painted Carved Wood & Brass Card Inspector Modal (inspect_panel.png) */
      .ba-modal-backdrop { position: absolute; inset: 0; z-index: 50; background: rgba(6, 12, 18, 0.78); display: flex; align-items: center; justify-content: center; padding: 14px; font-family: system-ui, sans-serif; }
      .ba-inspect-wood {
        width: 100%; padding: 28px 24px 26px;
        background: url('${Z(`inspect_panel.png`)}') center center / 100% 100% no-repeat;
        display: flex; flex-direction: column; gap: 10px;
        filter: drop-shadow(0 18px 36px rgba(0,0,0,0.85));
      }
      .ba-inspect-head { display: flex; gap: 10px; align-items: center; }
      .ba-inspect-thumb-wrap { position: relative; flex-shrink: 0; }
      .ba-inspect-thumb { width: 64px; height: 64px; object-fit: cover; border: 2px solid #b88746; box-shadow: 0 4px 10px rgba(0,0,0,0.6); display: block; }
      .ba-inspect-role { position: absolute; bottom: -6px; right: -6px; width: 26px; height: 26px; object-fit: contain; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.75)); }
      .ba-inspect-meta { min-width: 0; }
      .ba-inspect-title { font-size: 15px; font-weight: 800; font-family: 'Cinzel', Georgia, serif; color: #fff6e0; text-shadow: 0 1px 2px #000; }
      .ba-rank-inline { background: url('${Z(`tile_frame.png`)}') center center / 100% 100% no-repeat; color: #fde68a; font-size: 10px; padding: 2px 7px; margin-left: 4px; }
      .ba-inspect-sub { font-size: 11px; color: #e8cfa3; font-weight: 700; margin-top: 2px; }
      .ba-inspect-edge { display: flex; align-items: center; gap: 4px; font-size: 10.5px; color: #86efac; font-weight: 800; margin-top: 3px; }
      .ba-inspect-stats {
        display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; text-align: center;
        padding: 4px 0; border-top: 1px solid rgba(212, 166, 106, 0.35); border-bottom: 1px solid rgba(212, 166, 106, 0.35);
      }
      .ba-inspect-stats div {
        display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 4px;
        background: url('${Z(`tile_frame.png`)}') center center / 100% 100% no-repeat;
      }
      .ba-inspect-stats span { font-size: 9px; color: #d8b885; font-weight: 800; }
      .ba-inspect-stats b { font-size: 13px; color: #fff6e0; }
      .ba-inspect-plaque {
        background: rgba(20, 11, 5, 0.52);
        border: 1.5px solid #b5874c;
        border-top: 1px solid rgba(212, 166, 106, 0.28);
        border-bottom: 1px solid rgba(0, 0, 0, 0.55);
        padding: 8px 11px;
        box-shadow: inset 0 2px 6px rgba(0,0,0,0.45);
      }
      .ba-inspect-plaque.is-live {
        border: 1.5px solid #f5c259;
        background: rgba(38, 24, 11, 0.68);
      }
      .ba-ib-tag { font-size: 9.5px; font-weight: 900; color: #86efac; letter-spacing: 0.4px; margin-bottom: 2px; }
      .ba-inspect-plaque strong { font-size: 13px; font-family: 'Cinzel', Georgia, serif; color: #fde68a; display: block; }
      .ba-inspect-plaque p { margin: 2px 0 0; font-size: 11.5px; color: #f6ead4; }
      .ba-inspect-glossary {
        background: rgba(14, 9, 5, 0.65); border: 1.5px solid #d4a66a;
        padding: 6px 9px; display: flex; flex-direction: column; gap: 4px;
        font-size: 10px; line-height: 1.3; color: #e8d7b8;
      }
      .ba-inspect-glossary b { color: #fde68a; }

      .ba-inspect-wood .ba-sprite-btn.full { position: static; width: 100%; height: 48px; }
      .ba-tip-bar { width: 390px; font-family: system-ui, sans-serif; font-size: 11px; color: #d8c7aa; background: #26160b; border: 1.5px solid #8a6234; border-radius: 0; padding: 7px 10px; line-height: 1.4; }

      @media (max-height: 740px) {
        .ba-topbar { height: 64px; margin-bottom: -8px; }
        .ba-arena-field { padding: 4px 0 8px; }
        .ba-active-card { width: 142px; height: 192px; }
        .ba-bench-card { width: 96px; height: 128px; }
        .ba-bench-card.slot-left { margin-right: -10px; transform: rotate(-6deg) translateY(2px); }
        .ba-bench-card.slot-right { margin-left: -10px; transform: rotate(6deg) translateY(2px); }
        .ba-fx-band { min-height: 34px; padding: 3px 12px; }
        .ba-dock { height: 108px; margin-top: -14px; }
      }

      @media (max-height: 660px) {
        .ba-topbar { height: 56px; margin-bottom: -6px; }
        .ba-arena-field { padding: 2px 0 4px; }
        .ba-active-card { width: 126px; height: 170px; }
        .ba-bench-card { width: 84px; height: 112px; }
        .ba-fx-band { min-height: 28px; padding: 2px 10px; }
        .ba-dock { height: 96px; margin-top: -10px; }
      }

      @media (max-width: 375px) {
        .ba-active-card { width: 132px; height: 178px; }
        .ba-bench-card { width: 86px; height: 116px; }
        .ba-bench-card.slot-left { margin-right: -12px; }
        .ba-bench-card.slot-right { margin-left: -12px; }
      }

      @media (prefers-reduced-motion: reduce) {
        .ba-phone.board-shake,
        .ba-phone.board-shake-micro,
        .ba-phone.board-shake-heavy,
        .ba-arena-field.is-rival-charged,
        .ba-active-card.ba-rival-active.is-surge-charged,
        .ba-charge-warn-plaque,
        .ba-surge-combo-banner.is-pop,
        .ba-overkill-banner,
        .ba-sprite-btn.btn-skill.is-combo-ready {
          animation: none !important;
        }
      }
    `,document.head.appendChild(e)}};export{v as i,dn as n,J as r,An as t};