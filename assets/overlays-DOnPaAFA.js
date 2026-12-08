import{W as e,Z as t,i as n}from"./catalog-DTfxEwxo.js";var r={name:`Captain Harken`,role:`Harbor Guildmaster`,greeting:`Beat all 6 rivals to become Harbor Champion and help relight the Grand Lighthouse!`},i=[{id:`tank_torben`,creatorName:`Tank Torben`,homageTitle:`The 5-Pack Pull`,location:`Tropical Bay Beach`,vessel:`Gold-wrapped tackle cooler`,dialogueHook:`Land five Rare or better fish in Amber Shoals to claim my trophy!`,goalTitle:`5 Rare+ fish in Amber Shoals`,goalSummary:`Catch 5 Rare or better fish in Amber Shoals.`,target:5,trinketId:`titan_whale_trophy`,trinketName:`Titan Whale Trophy`,trinketEffect:`+8% fish size, +12% sell value, and +12% rare catch odds.`,accentColor:`#ffcf4a`,unlockTier:`amber`,unlockLabel:`Finish starter challenge or own a boat`,resetOnSwitch:!1},{id:`drift_kev`,creatorName:`Drift Kev`,homageTitle:`No Stress, Tide`,location:`Edge of Shallow Waters`,vessel:`Drifting oak barrel with deck fan`,dialogueHook:`Land three Perfect strikes when the bite ring is small and green!`,goalTitle:`Land 3 Perfect strikes`,goalSummary:`Tap when the bite ring is small and green 3 times.`,target:3,trinketId:`lucky_harbor_cap`,trinketName:`Lucky Harbor Cap`,trinketEffect:`-10% tension, +0.2s hook window, and +10% rare catch odds.`,accentColor:`#63f1d5`,unlockTier:`starter`,unlockLabel:`Starter Challenge (open at the pier)`,resetOnSwitch:!0},{id:`captain_sterling`,creatorName:`Captain Sterling`,homageTitle:`Over 5 Meters!`,location:`Open Ocean Border`,vessel:`White luxury yacht with golden crown banner`,dialogueHook:`Hook five giants over five meters long to win my Golden Crown Medal!`,goalTitle:`5 giant fish over 500 cm`,goalSummary:`Catch 5 sea giants longer than 500 cm.`,target:5,trinketId:`golden_crown_medal`,trinketName:`Golden Crown Medal`,trinketEffect:`+20% value on 100+ cm trophies, +15% rare odds, and -12% snap risk.`,accentColor:`#ff6f61`,unlockTier:`ocean`,unlockLabel:`Reach Open Ocean (Offshore Cutter+)`,resetOnSwitch:!1},{id:`anchor_rocco`,creatorName:`Anchor Rocco`,homageTitle:`Steady at the Reef`,location:`Outer Coral Reef Pier`,vessel:`Reef chair and green harbor lantern`,dialogueHook:`Land three Giant Morays or Cathedral Rays without snapping your line!`,goalTitle:`3 Reef giants with zero snaps`,goalSummary:`Catch 3 Giant Morays or Cathedral Rays without a line snap.`,target:3,trinketId:`iron_abyss_anchor`,trinketName:`Iron Abyss Anchor`,trinketEffect:`-22% tension, -20% snap risk, +0.35s hook window, +25% rare odds, and +22% value.`,accentColor:`#56e38f`,unlockTier:`reef`,unlockLabel:`Reach Coral Reef (Sport Fisher+)`,resetOnSwitch:!0},{id:`gadget_flynn`,creatorName:`Gadget Flynn`,homageTitle:`Precision Cast 2.0`,location:`Outer Coral Reef Ring`,vessel:`Solar catamaran packed with buoys`,dialogueHook:`Nail ten bubble patches in a row and land every single bite!`,goalTitle:`10 bullseye pendulum casts`,goalSummary:`Hit a bubble center 10 times in a row and land each fish.`,target:10,trinketId:`tinker_coil_spring`,trinketName:`Tinker Coil Spring`,trinketEffect:`-30% pendulum swing, -15% tension, +18% rare odds, and +18% value.`,accentColor:`#76baff`,unlockTier:`reef`,unlockLabel:`Reach Coral Reef and beat 1 rival`,resetOnSwitch:!0},{id:`ace_calder`,creatorName:`Ace Calder`,homageTitle:`Speedrun Voyage`,location:`Channel to Coral Reef`,vessel:`Bright red speedboat with checkered flag`,dialogueHook:`Fill 80% of your boat hold and race back to port in under 3 minutes!`,goalTitle:`80%+ cargo back under 3:00`,goalSummary:`Return with 80%+ cargo fill in under 180 seconds.`,target:1,trinketId:`tempo_pocket_watch`,trinketName:`Tempo Pocket Watch`,trinketEffect:`+1.5s drill time, +8% boat speed, and +5% rare catch odds.`,accentColor:`#f778ba`,unlockTier:`voyage`,unlockLabel:`Own a boat and beat 1 rival`,resetOnSwitch:!0}],a=i,o={trymacs:`tank_torben`,papaplatte:`drift_kev`,mrbeast:`captain_sterling`,montanablack:`anchor_rocco`,markrober:`gadget_flynn`,ludwig:`ace_calder`},s={gold_foil_box:`titan_whale_trophy`,humming_desk_fan:`lucky_harbor_cap`,platinum_tow_line:`golden_crown_medal`,harbor_night_float:`iron_abyss_anchor`,spring_launcher_mk2:`tinker_coil_spring`,mogul_stopwatch:`tempo_pocket_watch`,trymacs_trophy:`titan_whale_trophy`,papaplatte_cap:`lucky_harbor_cap`,mrbeast_medal:`golden_crown_medal`,monte_anchor:`iron_abyss_anchor`,rober_spring:`tinker_coil_spring`,ludwig_watch:`tempo_pocket_watch`},c=new Set(i.map(e=>e.id)),l=new Set(i.map(e=>e.trinketId));function u(e){if(e){if(c.has(e))return e;if(Object.hasOwn(o,e))return o[e]}}function d(e){if(e){if(l.has(e))return e;if(Object.hasOwn(s,e))return s[e]}}var f=new Set([`Rare`,`Exotic`,`Legendary`,`Mythic`,`Ancient`,`Abyssal`]),p=new Set([`Giant Moray`,`Cathedral Ray`,`Riesenmuräne`,`Kathedralenrochen`]),m=`tropical-bay.progress.v1`,h={rowboat:1,skiff:2,sport:3,cutter:4,vessel:5,mist_breaker:6,lumen_explorer:7,dreadnought:8};function g(){let e={};for(let t of a)e[t.id]={progress:0,status:`available`};return{records:e,ownedTrinkets:[]}}var _={available:0,active:1,completed:2,claimed:3};function v(e){let t=g();if(!e||typeof e!=`object`)return t;let n=e;if(Array.isArray(n.ownedTrinkets)){let e=new Set;for(let t of n.ownedTrinkets){if(typeof t!=`string`)continue;let n=d(t);n&&e.add(n)}t.ownedTrinkets=[...e]}if(n.records&&typeof n.records==`object`)for(let[e,r]of Object.entries(n.records)){let n=u(e);if(!n||!r||typeof r!=`object`)continue;let i=y(n),a=Math.max(0,Math.min(i.target,Math.floor(Number(r.progress)||0))),o=r.status===`claimed`||r.status===`completed`||r.status===`active`?r.status:`available`,s=t.records[n];(_[o]>_[s.status]||_[o]===_[s.status]&&a>s.progress)&&(t.records[n]={progress:a,status:o})}let r=typeof n.activeId==`string`?u(n.activeId):void 0;return r&&r in t.records&&t.records[r].status===`active`&&(t.activeId=r),t}function y(e){let t=u(e);return(t?i.find(e=>e.id===t):void 0)??i[0]}function b(e){let t=0;for(let n of a){let r=e.records[n.id]?.status;(r===`completed`||r===`claimed`)&&t++}return t}var x=[{id:`harken`,kind:`island`,name:`Captain Harken`,role:`Harbor Guildmaster`,location:`Harbor Pier`,buildingId:`harken`,greeting:`Rebuild Tropical Bay and relight the Grand Lighthouse!`,challenges:[{id:`harken_first_haul`,giverId:`harken`,order:1,title:`Pier Starter Haul`,goalSummary:`Catch 5 fish to kick off the harbor comeback.`,target:5,rewardCoins:120,rewardLabel:`+120 Coins`,actionHint:`Cast at Pier`},{id:`harken_village_rise`,giverId:`harken`,order:2,title:`Growing Village`,goalSummary:`Upgrade Island Village to Lv. 3.`,target:3,rewardCoins:450,rewardLabel:`+450 Coins`,actionHint:`Visit Town Hall`},{id:`harken_beacon_light`,giverId:`harken`,order:3,title:`Spark the Beacon`,goalSummary:`Restore the Grand Lighthouse to Lv. 1.`,target:1,rewardCoins:5e3,rewardLabel:`+5,000 Coins`,actionHint:`Visit Grand Lighthouse`}]},{id:`mara`,kind:`island`,name:`Outfitter Mara`,role:`Master Outfitter`,location:`Harbor Outfitter`,buildingId:`outfitter`,greeting:`Collect stronger rods, bobbers, and lucky trinkets!`,challenges:[{id:`mara_rods`,giverId:`mara`,order:1,title:`Rod Rack`,goalSummary:`Own 3 different fishing rods.`,target:3,rewardCoins:350,rewardLabel:`+350 Coins`,actionHint:`Visit Harbor Outfitter`},{id:`mara_bobbers`,giverId:`mara`,order:2,title:`Float Collector`,goalSummary:`Collect 3 bobbers at the Harbor Outfitter.`,target:3,rewardCoins:900,rewardLabel:`+900 Coins`,actionHint:`Visit Harbor Outfitter`},{id:`mara_trinkets`,giverId:`mara`,order:3,title:`Crown Seeker`,goalSummary:`Collect 4 lucky trinkets for your loadout.`,target:4,rewardCoins:2500,rewardItemId:`sunken_crown`,rewardLabel:`+2,500 Coins & Sunken Crown`,actionHint:`Visit Harbor Outfitter`}]},{id:`bram`,kind:`island`,name:`Shipwright Bram`,role:`Master Shipwright`,location:`Boat Yard`,buildingId:`shipyard`,greeting:`Build a stone harbor and sturdy fleet for deep seas!`,challenges:[{id:`bram_pier`,giverId:`bram`,order:1,title:`Stone Quay Builder`,goalSummary:`Upgrade your Pier to Lv. 3 Cobblestone Quay.`,target:3,rewardCoins:750,rewardLabel:`+750 Coins`,actionHint:`Visit Town Hall`},{id:`bram_fleet`,giverId:`bram`,order:2,title:`Harbor Fleet`,goalSummary:`Own 2 boats docked at your harbor.`,target:2,rewardCoins:1400,rewardLabel:`+1,400 Coins`,actionHint:`Visit Boat Yard`},{id:`bram_armor`,giverId:`bram`,order:3,title:`Battle Ready Hull`,goalSummary:`Install Hull Armor or a Deck Cannon on your boat.`,target:1,rewardCoins:2200,rewardLabel:`+2,200 Coins`,actionHint:`Visit Boat Yard`}]},{id:`maeve`,kind:`island`,name:`Tavern Keeper Maeve`,role:`Tavern Captain`,location:`Pirate Tavern`,buildingId:`tavern`,greeting:`Hire bold crew and prove yourself against rivals!`,challenges:[{id:`maeve_crew`,giverId:`maeve`,order:1,title:`First Mate`,goalSummary:`Hire your first crew fisher at the Pirate Tavern.`,target:1,rewardCoins:400,rewardLabel:`+400 Coins`,actionHint:`Visit Pirate Tavern`},{id:`maeve_rivals`,giverId:`maeve`,order:2,title:`Harbor Challenger`,goalSummary:`Beat 3 Harbor Rivals to earn a brass bobber.`,target:3,rewardCoins:3e3,rewardItemId:`captains_brass`,rewardLabel:`+3,000 Coins & Captain's Brass`,actionHint:`Challenge Rivals`},{id:`maeve_pirates`,giverId:`maeve`,order:3,title:`Corsair Hunter`,goalSummary:`Sink 3 pirate ships on the open sea.`,target:3,rewardCoins:6e3,rewardLabel:`+6,000 Coins`,actionHint:`Sail to Coral Reef`}]}],S=[{id:`barnaby`,kind:`sea`,name:`Navigator Maris`,role:`Shoals Navigator`,location:`Amber Shoals`,region:`amber`,greeting:`Warm shoals hold quick silver for keen anglers!`,challenges:[{id:`barnaby_1`,giverId:`barnaby`,order:1,title:`Shoals Catch`,goalSummary:`Discover 3 Amber Shoals species.`,target:3,rewardCoins:200,rewardLabel:`+200 Coins`,actionHint:`Sail to Amber Shoals`},{id:`barnaby_2`,giverId:`barnaby`,order:2,title:`Sea Trade`,goalSummary:`Trade once with a merchant at sea.`,target:1,rewardCoins:350,rewardLabel:`+350 Coins`,actionHint:`Sail to Amber Shoals`},{id:`barnaby_3`,giverId:`barnaby`,order:3,title:`Coastal Logbook`,goalSummary:`Discover 8 fish species in your Bestiary.`,target:8,rewardCoins:600,rewardLabel:`+600 Coins`,actionHint:`Sail to Amber Shoals`}]},{id:`marina`,kind:`sea`,name:`Captain Harken`,role:`Reef Scout`,location:`Coral Reef`,region:`reef`,greeting:`Bright coral ledges hide rare catches and bold pirates!`,challenges:[{id:`marina_1`,giverId:`marina`,order:1,title:`Reef Explorer`,goalSummary:`Catch 3 fish in Coral Reef.`,target:3,rewardCoins:400,rewardLabel:`+400 Coins`,actionHint:`Sail to Coral Reef`},{id:`marina_2`,giverId:`marina`,order:2,title:`Rare Reef Gem`,goalSummary:`Land a Rare or better Reef fish.`,target:1,rewardCoins:800,rewardLabel:`+800 Coins`,actionHint:`Sail to Coral Reef`},{id:`marina_3`,giverId:`marina`,order:3,title:`Reef Defender`,goalSummary:`Sink 1 Reef Sloop pirate.`,target:1,rewardCoins:1200,rewardLabel:`+1,200 Coins`,actionHint:`Sail to Coral Reef`}]},{id:`vance`,kind:`sea`,name:`Abyssal Scout Vex`,role:`Deepwater Scout`,location:`Open Ocean`,region:`ocean`,greeting:`Out past the reef, true ocean giants wait!`,challenges:[{id:`vance_1`,giverId:`vance`,order:1,title:`Ocean Crossing`,goalSummary:`Land a 100+ cm catch in Open Ocean.`,target:1,rewardCoins:1200,rewardLabel:`+1,200 Coins`,actionHint:`Sail to Open Ocean`},{id:`vance_2`,giverId:`vance`,order:2,title:`Brigantine Breaker`,goalSummary:`Sink 1 Ocean Brigantine.`,target:1,rewardCoins:2e3,rewardLabel:`+2,000 Coins`,actionHint:`Sail to Open Ocean`},{id:`vance_3`,giverId:`vance`,order:3,title:`Ocean Legend`,goalSummary:`Land a Legendary or Mythic ocean giant.`,target:1,rewardCoins:4500,rewardLabel:`+4,500 Coins`,actionHint:`Sail to Open Ocean`}]},{id:`graves`,kind:`sea`,name:`Quartermaster Graves`,role:`Fog Navigator`,location:`Phantom Fog Sea`,region:`fog`,greeting:`Keep your sonar bright in the Phantom Fog Sea!`,challenges:[{id:`graves_1`,giverId:`graves`,order:1,title:`Fog Catcher`,goalSummary:`Catch 3 Phantom Fog Sea fish.`,target:3,rewardCoins:3500,rewardLabel:`+3,500 Coins`,actionHint:`Sail to Phantom Fog Sea`},{id:`graves_2`,giverId:`graves`,order:2,title:`Ghost Buster`,goalSummary:`Sink 1 Ghost Brigantine.`,target:1,rewardCoins:5e3,rewardLabel:`+5,000 Coins`,actionHint:`Sail to Phantom Fog Sea`},{id:`graves_3`,giverId:`graves`,order:3,title:`Ancient Fog Trophy`,goalSummary:`Land an Ancient fish in Phantom Fog Sea.`,target:1,rewardCoins:8500,rewardLabel:`+8,500 Coins`,actionHint:`Sail to Phantom Fog Sea`}]},{id:`lyra`,kind:`sea`,name:`Dr. Lyra Vance`,role:`Deep Researcher`,location:`Strange Waters`,region:`strange`,greeting:`Glowing Strange Waters hide prehistoric wonders!`,challenges:[{id:`lyra_1`,giverId:`lyra`,order:1,title:`Strange Samples`,goalSummary:`Catch 3 Strange Waters fish.`,target:3,rewardCoins:6e3,rewardLabel:`+6,000 Coins`,actionHint:`Sail to Strange Waters`},{id:`lyra_2`,giverId:`lyra`,order:2,title:`Void Hunter`,goalSummary:`Sink 1 Void Corsair.`,target:1,rewardCoins:9500,rewardLabel:`+9,500 Coins`,actionHint:`Sail to Strange Waters`},{id:`lyra_3`,giverId:`lyra`,order:3,title:`Glowing Leviathan`,goalSummary:`Land an Ancient or Abyssal specimen.`,target:1,rewardCoins:14e3,rewardLabel:`+14,000 Coins`,actionHint:`Sail to Strange Waters`}]},{id:`orin`,kind:`sea`,name:`Captain Orin Black`,role:`Rift Commander`,location:`The Abyssal Rift`,region:`rift`,greeting:`Only fearless captains pull titans from the Rift!`,challenges:[{id:`orin_1`,giverId:`orin`,order:1,title:`Rift Veteran`,goalSummary:`Catch 3 Abyssal Rift titans.`,target:3,rewardCoins:12e3,rewardLabel:`+12,000 Coins`,actionHint:`Sail to The Abyssal Rift`},{id:`orin_2`,giverId:`orin`,order:2,title:`Sovereign Slayer`,goalSummary:`Sink 1 Dread Sovereign.`,target:1,rewardCoins:2e4,rewardLabel:`+20,000 Coins`,actionHint:`Sail to The Abyssal Rift`},{id:`orin_3`,giverId:`orin`,order:3,title:`Riftwalker Trial`,goalSummary:`Land an Abyssal Leviathan to earn the Riftwalker Rod.`,target:1,rewardCoins:35e3,rewardItemId:`riftwalker`,rewardLabel:`+35,000 Coins & Riftwalker Rod`,actionHint:`Sail to The Abyssal Rift`}]}],C=[...x,...S],w=Object.fromEntries(C.map(e=>[e.id,e]));function T(e){return!e||typeof e!=`object`?{}:e.harbor?.giverChallengesClaimed??{}}function E(e,t){if(!e||typeof e!=`object`)return 0;let n=e,r=n.harbor??{},i=n.bestiary??{},a=r.seaNpcProgress?.challenges??{},o=Object.values(i).filter(e=>(e?.count??0)>0).length,s=Math.max(Object.values(i).reduce((e,t)=>e+Math.max(0,t?.count??0),0),(n.basket?.length??0)+(n.boat?.cargo?.length??0)),c=[n.boat,...r.reserve??[]].filter(e=>!!e);switch(t.id){case`harken_first_haul`:return Math.min(t.target,s);case`harken_village_rise`:return Math.min(t.target,r.villageLevel??1);case`harken_beacon_light`:return Math.min(t.target,r.grandLighthouseLevel??0);case`mara_rods`:return Math.min(t.target,Math.max(1,n.ownedRods?.length??1));case`mara_bobbers`:return Math.min(t.target,Math.max(1,r.ownedBobbers?.length??1));case`mara_trinkets`:return Math.min(t.target,r.ownedTrinkets?.length??0);case`bram_pier`:return Math.min(t.target,r.pierTier??1);case`bram_fleet`:return Math.min(t.target,c.length);case`bram_armor`:return+!!c.some(e=>!!(e.hullArmor||(e.hullArmorLevel??0)>=1||e.cannon||(e.cannonLevel??0)>=1));case`maeve_crew`:return Math.min(t.target,r.fishers??0);case`maeve_rivals`:return Math.min(t.target,b(H(e)));case`maeve_pirates`:return Math.min(t.target,r.piratesSunk??0);case`barnaby_1`:return Math.min(t.target,[`gilthead_bream`,`bluefin_trevally`,`silver_barracuda`,`glassfin_ray`,`moonlantern_eel`,`garfish`,`flying_fish`,`striped_bream`,`tide_stag`].filter(e=>(i[e]?.count??0)>0).length);case`barnaby_2`:return Math.min(t.target,r.seaNpcProgress?.marisTrades??0);case`barnaby_3`:return Math.min(t.target,o);case`marina_1`:return Math.min(t.target,a.kai_1?.progress??0);case`marina_2`:return Math.min(t.target,a.kai_2?.progress??0);case`marina_3`:return Math.min(t.target,a.kai_3?.progress??0);case`vance_1`:return Math.min(t.target,a.vex_1?.progress??0);case`vance_2`:return Math.min(t.target,a.vex_2?.progress??0);case`vance_3`:return Math.min(t.target,a.vex_3?.progress??0);case`graves_1`:case`graves_2`:case`graves_3`:case`lyra_1`:case`lyra_2`:case`lyra_3`:case`orin_1`:case`orin_2`:case`orin_3`:return Math.min(t.target,a[t.id]?.progress??0);default:return 0}}var D={maris:`barnaby`,kai:`marina`,vex:`vance`},O={marina_1:`kai_1`,marina_2:`kai_2`,marina_3:`kai_3`,vance_1:`vex_1`,vance_2:`vex_2`,vance_3:`vex_3`,graves_1:`graves_1`,graves_2:`graves_2`,graves_3:`graves_3`,lyra_1:`lyra_1`,lyra_2:`lyra_2`,lyra_3:`lyra_3`,orin_1:`orin_1`,orin_2:`orin_2`,orin_3:`orin_3`};function k(e){let t=D[e]??e;return Object.hasOwn(w,t)?t:void 0}var A={mara:`harken`};function j(e){return`harken`}function M(e){return Object.keys(A).filter(t=>A[t]===e)}function N(e){for(let t of C){let n=t.challenges.find(t=>t.id===e);if(n)return n}}var ee={sunken_crown:{iconId:`sunken_crown`,name:t.name,effect:t.summary},captains_brass:{iconId:`captains_brass`,name:n.captains_brass.name,effect:n.captains_brass.summary},riftwalker:{iconId:`riftwalker`,name:e.name,effect:e.summary}},te=new Intl.NumberFormat(`en-US`);function P(e){let t=e.rewardItemId?ee[e.rewardItemId]:void 0;return t?{iconId:t.iconId,name:t.name,effect:t.effect,coins:e.rewardCoins}:{iconId:`bonus_coins`,name:`${te.format(e.rewardCoins)} Coins`,effect:``,coins:e.rewardCoins}}function F(e){return{iconId:e.trinketId,name:e.trinketName,effect:e.trinketEffect,coins:0}}function I(e,t,n){let r=T(e),i=e?.harbor?.seaNpcProgress?.challenges??{};return t.challenges.map(t=>{let a=E(e,t),o=O[t.id]??t.id,s=!!(r[t.id]||i[t.id]?.claimed||i[o]?.claimed),c=s?t.target:Math.min(t.target,a),l=c>=t.target;return{...t,giverName:n,progress:c,completed:l,claimed:s,canClaim:l&&!s}})}function L(e,t,n={}){let r=k(t),i=r?w[r]:void 0;if(!i||!r)return[];let a=I(e,i,(w[j(r)]??i).name);if(n.includeHosted===!1)return a;let o=M(r).flatMap(t=>I(e,w[t],i.name));return[...a,...o]}function R(e,t,n){let r=k(t)??t,i=N(n),a=i!==void 0&&(i.giverId===r||j(i.giverId)===r),o=i&&a?i.giverId:r,s=w[o],c=s?(w[j(o)]??s).name:`Captain Harken`;if(!s||!i||!a||!e||typeof e!=`object`)return{claimed:!1,giverId:o,giverName:c,challengeId:n,coinsAwarded:0,reason:`unknown`};let l=L(e,o,{includeHosted:!1}).find(e=>e.id===n);if(!l)return{claimed:!1,giverId:o,giverName:c,challengeId:n,coinsAwarded:0,reason:`unknown`};if(l.claimed)return{claimed:!1,giverId:o,giverName:c,challengeId:n,coinsAwarded:0,reason:`already_claimed`};if(!l.completed)return{claimed:!1,giverId:o,giverName:c,challengeId:n,coinsAwarded:0,reason:`incomplete`};let u=e;u.harbor||={},u.harbor.giverChallengesClaimed||(u.harbor.giverChallengesClaimed={}),u.harbor.giverChallengesClaimed[n]=!0;let d=O[n];if(d){u.harbor.seaNpcProgress??={},u.harbor.seaNpcProgress.challenges??={};let e=u.harbor.seaNpcProgress.challenges[d]??{progress:i.target};u.harbor.seaNpcProgress.challenges[d]={progress:Math.max(i.target,e.progress??0),claimed:!0}}return typeof u.coins==`number`&&(u.coins+=i.rewardCoins),{claimed:!0,giverId:o,giverName:c,challengeId:n,coinsAwarded:i.rewardCoins,rewardItemId:i.rewardItemId}}var z={drift_kev:`Cast at Pier`,tank_torben:`Sail to Amber Shoals`,ace_calder:`Fill Hold & Dock Fast`,anchor_rocco:`Sail to Coral Reef`,gadget_flynn:`Sail to Coral Reef`,captain_sterling:`Sail to Open Ocean`},B=[`drift_kev`,`tank_torben`,`ace_calder`,`anchor_rocco`,`gadget_flynn`,`captain_sterling`];function V(e){return!!(e&&typeof e==`object`&&`records`in e)}function H(e){if(e&&typeof e==`object`){let t=e;if(t.records&&typeof t.records==`object`)return v(t);if(t.challenges&&typeof t.challenges==`object`)return v(t.challenges)}return g()}function U(e,t){return t||(e&&typeof e==`object`&&!V(e)?K(e):{})}function W(e){let t=H(e),n={},a=0,o=0;for(let e of i){let i=t.records[e.id]??{progress:0,status:`available`};i.status===`completed`&&a++,(i.status===`completed`||i.status===`claimed`)&&o++,n[e.id]={id:e.id,giverId:`harken`,giverName:r.name,title:e.homageTitle,rivalName:e.creatorName,trinketName:e.trinketName,progress:i.progress,target:e.target,status:i.status,ratio:e.target>0?Math.max(0,Math.min(1,i.progress/e.target)):0}}if(!V(e)&&e&&typeof e==`object`)for(let t of C){let r=j(t.id);for(let i of L(e,t.id,{includeHosted:!1})){let e=i.claimed?`claimed`:i.completed?`completed`:i.progress>0?`active`:`available`;e===`completed`&&a++,(e===`completed`||e===`claimed`)&&o++,n[i.id]={id:i.id,giverId:r,giverName:i.giverName,title:i.title,rivalName:i.giverName,trinketName:i.rewardLabel,progress:i.progress,target:i.target,status:e,ratio:i.target>0?Math.max(0,Math.min(1,i.progress/i.target)):0}}}return{activeId:t.activeId,claimableCount:a,completedCount:o,totalCount:Object.keys(n).length,entries:n}}function G(e,t){let n=[];for(let[r,i]of Object.entries(t.entries)){let a=e.entries[r];if(!a)continue;let o=Math.max(0,i.progress-a.progress),s=a.status!==`completed`&&a.status!==`claimed`&&i.status===`completed`;if(o<=0&&!s)continue;let c=`NICE STEP!`;s?c=`CHALLENGE COMPLETE!`:i.target>=2&&i.progress>=i.target-1?c=`ALMOST THERE!`:i.target>=3&&i.progress/i.target>=.5&&(c=`HALFWAY THERE!`);let l=w[i.giverId];n.push({id:i.id,giverId:i.giverId,giverName:i.giverName,title:i.title,rivalName:i.rivalName,trinketName:i.trinketName,before:a.progress,after:i.progress,target:i.target,stepDelta:o,justCompleted:s,claimableCount:t.claimableCount,motivationalTag:c,isSeaNpc:l?.kind===`sea`,giverLocation:l?.location??`Harbor Pier`})}return n.sort((e,t)=>e.justCompleted===t.justCompleted?t.after/Math.max(1,t.target)-e.after/Math.max(1,e.target):e.justCompleted?-1:1),n}function ne(e,t,n){let a=H(e),o=U(e,t),s=n?.giverId?k(n.giverId):void 0,c=n?.atSea,l=!s||s===`harken`,u=s?C.filter(e=>e.id===s||j(e.id)===s):c===!1?[...x,...S]:C,d=(e,t)=>{let n=a.records[e.id]??{progress:0,status:`available`},i=t===`claimable`,o=F(e);return{id:e.id,giverId:`harken`,giverName:r.name,title:e.homageTitle,rivalName:e.creatorName,goalTitle:e.goalTitle,goalSummary:e.goalSummary,trinketName:e.trinketName,progress:n.progress,target:e.target,ratio:e.target>0?Math.max(0,Math.min(1,n.progress/e.target)):0,status:n.status,priority:t,ctaLabel:i?`Claim Reward!`:`Track & Go!`,actionHint:i?`Claim Reward!`:z[e.id],accentColor:e.accentColor,isSeaNpc:!1,giverLocation:`Harbor Pier`,claimLocationHint:`Claim at Captain Harken`,rewardIconId:o.iconId,rewardEffect:o.effect}},f=(e,t)=>{let n=t===`claimable`,r=j(e.giverId),i=w[r],a=i?.kind===`sea`,o=i?.location??`Harbor`,s=a?`Sail to ${o} to claim from ${e.giverName}`:`Claim at ${e.giverName}`,l=P(e);return{id:e.id,giverId:r,giverName:e.giverName,title:e.title,rivalName:e.giverName,goalTitle:e.title,goalSummary:e.goalSummary,trinketName:e.rewardLabel,progress:e.progress,target:e.target,ratio:e.target>0?Math.max(0,Math.min(1,e.progress/e.target)):0,status:n?`completed`:e.progress>0?`active`:`available`,priority:t,ctaLabel:n?`Claim Reward!`:`Track & Go!`,actionHint:n?a&&c===!1?s:`Claim Reward!`:e.actionHint,accentColor:n?`#ffcf4a`:`#40f2a8`,isSeaNpc:a,giverLocation:o,claimLocationHint:s,rewardIconId:l.iconId,rewardEffect:l.effect}};if(l){for(let e of B)if(a.records[e]?.status===`completed`)return d(y(e),`claimable`)}if(!V(e)&&e&&typeof e==`object`){for(let t of u){if(c===!1&&t.kind===`sea`&&!s)continue;let n=L(e,t.id,{includeHosted:!1}).find(e=>e.canClaim);if(n)return f(n,`claimable`)}if(c===!1&&!s)for(let t of S){let n=L(e,t.id,{includeHosted:!1}).find(e=>e.canClaim);if(n)return f(n,`claimable`)}}if(l){let e=i.filter(e=>a.records[e.id]?.status===`active`).sort((e,t)=>{let n=(a.records[e.id]?.progress??0)/Math.max(1,e.target),r=(a.records[t.id]?.progress??0)/Math.max(1,t.target);return r===n?(e.id===a.activeId?-1:0)-(t.id===a.activeId?-1:0):r-n});if(e.length>0)return d(e[0],`active`)}if(l)for(let e of B){let t=a.records[e];if(t&&t.status===`available`&&q(e,a,o).unlocked)return d(y(e),`starter`)}if(!V(e)&&e&&typeof e==`object`)for(let t of u){if(c===!1&&t.kind===`sea`&&!s)continue;let n=L(e,t.id,{includeHosted:!1}).find(e=>!e.claimed);if(n)return f(n,n.progress>0?`active`:`starter`)}return null}function K(e){if(!e||typeof e!=`object`)return{};let t=e,n=[];t.boat&&n.push(t.boat),Array.isArray(t.harbor?.reserve)&&n.push(...t.harbor.reserve);let r=0,i;for(let e of n){let t=typeof e?.model==`string`?e.model:`rowboat`,n=h[t]??1;n>r&&(r=n,i=t)}let a=new Set([`sergeant_major`,`butterflyfish`,`surgeonfish`,`goatfish`,`parrotfish`,`triggerfish`,`clownfish`,`longnose_hawkfish`,`red_lionfish`,`bluespotted_ray`,`giant_moray`,`mandarinfish`,`mirrorfin_butterfly`,`fan_seahorse`,`mosaic_mantle`,`lagoon_crown_koi`,`cathedral_ray`,`wandering_atoll_whale`]),o=new Set([`blue_mackerel`,`atlantic_bonito`,`mahi_mahi`,`rainbow_runner`,`albacore_tuna`,`wahoo`,`yellowfin_tuna`,`swordfish`,`sailfish`,`ocean_sunfish`,`blue_marlin`,`oarfish`,`compass_nautilus`,`mist_shark`,`starchart_ray`,`bell_octopus`,`storm_sailer`,`the_ninth_wave`,`horizon_leviathan`]),s=r>=2,c=r>=4;if(t.bestiary&&typeof t.bestiary==`object`)for(let[e,n]of Object.entries(t.bestiary)){if(!n||(n.count??0)<=0)continue;let t=Number(e);Number.isInteger(t)?(t>=13&&t<=30&&(s=!0),t>=31&&(c=!0)):(a.has(e)&&(s=!0),o.has(e)&&(c=!0))}return{hasBoat:n.length>0,boatModel:i,reachedAmber:n.length>0,reachedReef:s||c,reachedOcean:c}}function re(){try{if(typeof window>`u`||!window.localStorage)return{};let e=window.localStorage.getItem(m);return e?K(JSON.parse(e)):{}}catch{return{}}}function q(e,t,n={}){let r=y(e),i=t.records[e];if(i&&(i.status===`active`||i.status===`completed`||i.status===`claimed`))return{unlocked:!0,requirementLabel:r.unlockLabel};let a=Math.max(b(t),n.completedChallenges??0),o=n.boatModel?h[n.boatModel]??0:0,s=!!(n.hasBoat||o>=1),c=!!(n.reachedAmber||s||o>=1),l=!!(n.reachedReef||n.reachedOcean||o>=3),u=!!(n.reachedOcean||o>=4);return e===`drift_kev`?{unlocked:!0,requirementLabel:r.unlockLabel}:e===`tank_torben`?a>=1||c?{unlocked:!0,requirementLabel:r.unlockLabel}:{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Complete starter challenge ("No Stress, Tide") or buy a boat`}:e===`ace_calder`?s&&a>=1?{unlocked:!0,requirementLabel:r.unlockLabel}:!s&&a<1?{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Buy a boat at Boat Yard and complete 1 challenge`}:s?{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Complete 1 challenge first`}:{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Buy a boat at Boat Yard`}:e===`anchor_rocco`?l?{unlocked:!0,requirementLabel:r.unlockLabel}:{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Reach Coral Reef (Sport Fisher or higher)`}:e===`gadget_flynn`?l&&a>=1?{unlocked:!0,requirementLabel:r.unlockLabel}:!l&&a<1?{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Reach Coral Reef (Sport Fisher) and complete 1 challenge`}:l?{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Complete 1 challenge first`}:{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Reach Coral Reef (Sport Fisher or higher)`}:u?{unlocked:!0,requirementLabel:r.unlockLabel}:{unlocked:!1,requirementLabel:r.unlockLabel,missingReason:`Unlock: Reach Open Ocean (Offshore Cutter or higher)`}}function ie(e,t){let n=e.activeId;if(!n||n===t)return{requiresConfirmation:!1,resetsProgress:!1,currentProgress:0,currentTarget:0,headline:``,detail:``};let r=y(n),i=e.records[n]?.progress??0,a=r.target;return r.resetOnSwitch?{requiresConfirmation:!0,fromId:n,fromTitle:r.homageTitle,resetsProgress:!0,currentProgress:i,currentTarget:a,headline:`Streak resets to 0`,detail:i>0?`Switching resets "${r.homageTitle}" from ${i}/${a} back to 0.`:`Switching leaves "${r.homageTitle}" (0/${a}). Streak progress resets on switch.`}:{requiresConfirmation:!0,fromId:n,fromTitle:r.homageTitle,resetsProgress:!1,currentProgress:i,currentTarget:a,headline:`Progress saved`,detail:`Your progress on "${r.homageTitle}" (${i}/${a}) stays saved when you switch.`}}function J(e,t,n){let r=e.records[t];if(!r||r.status===`claimed`||r.status===`completed`||n?.unlockContext&&!q(t,e,n.unlockContext).unlocked)return!1;if(e.activeId&&e.activeId!==t){if(n?.confirmSwitch===!1)return!1;let t=y(e.activeId),r=e.records[e.activeId];r&&r.status===`active`&&(r.status=`available`,t.resetOnSwitch&&(r.progress=0))}return e.activeId=t,r.status=`active`,!0}function ae(e){if(!e.activeId)return!1;let t=y(e.activeId),n=e.records[e.activeId];return n&&n.status===`active`&&(n.status=`available`,t.resetOnSwitch&&(n.progress=0)),e.activeId=void 0,!0}function oe(e,t={}){for(let n of[`drift_kev`,`tank_torben`,`ace_calder`,`anchor_rocco`,`gadget_flynn`,`captain_sterling`])if(e.records[n].status===`available`&&q(n,e,t).unlocked)return y(n)}function se(e,t,n){if(t.type===`catch`&&t.bred)return{updated:!1};!e.activeId&&t.type===`catch`&&t.perfectStrike&&e.records.drift_kev?.status===`available`&&(e.records.drift_kev.status=`active`,e.activeId=`drift_kev`);let r=[];if(n?.parallelUnlocked){let t=n.unlockContext??{};for(let n of i){let i=e.records[n.id];i&&(i.status===`active`||i.status===`available`&&q(n.id,e,t).unlocked)&&r.push(n.id)}}else{for(let t of i)e.records[t.id]?.status===`active`&&r.push(t.id);e.activeId&&!r.includes(e.activeId)&&e.records[e.activeId]?.status===`active`&&r.unshift(e.activeId)}if(r.length===0)return{updated:!1};let a=!1,o=[];for(let i of r){let r=y(i),s=e.records[i];if(!s||s.status!==`active`&&!n?.parallelUnlocked)continue;let c=!1;t.type===`line_snap`?(i===`drift_kev`||i===`anchor_rocco`||i===`gadget_flynn`)&&s.progress!==0&&(s.progress=0,c=!0):t.type===`catch`?i===`tank_torben`?t.region===`amber`&&f.has(t.rarity)&&(s.progress=Math.min(r.target,s.progress+1),c=!0):i===`drift_kev`?t.perfectStrike&&(s.progress=Math.min(r.target,s.progress+1),c=!0):i===`captain_sterling`?t.lengthCm>500&&(s.progress=Math.min(r.target,s.progress+1),c=!0):i===`anchor_rocco`?p.has(t.speciesName)&&(s.progress=Math.min(r.target,s.progress+1),c=!0):i===`gadget_flynn`&&(t.pendulumBubbleDistance!==void 0&&t.pendulumBubbleDistance<=1?(s.progress=Math.min(r.target,s.progress+1),c=!0):s.progress!==0&&(s.progress=0,c=!0)):t.type===`voyage_return`&&i===`ace_calder`&&t.cargoFillRatio>=.8&&t.durationSeconds<180&&(s.progress=r.target,c=!0),c&&(a=!0,s.status===`available`&&(s.status=`active`),s.progress>=r.target&&(s.status=`completed`,e.activeId===i&&(e.activeId=void 0),o.push(r)))}return{updated:a,...o.length>0?{completed:o[0],completedList:o}:{}}}function Y(e,t){let n=y(t),r=e.records[t];return!r||r.status!==`completed`?{claimed:!1}:(r.status=`claimed`,e.ownedTrinkets.includes(n.trinketId)||e.ownedTrinkets.push(n.trinketId),{claimed:!0,trinketId:n.trinketId,trinketName:n.trinketName})}function X(e){switch(e){case`titan_whale_trophy`:return`<svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true">
        <rect x="6" y="14" width="36" height="24" rx="5" fill="#d99a26" stroke="#fff3c4" stroke-width="2.2"/>
        <path d="M6 22 H42" stroke="#5b370b" stroke-width="2.5"/>
        <rect x="20" y="19" width="8" height="7" rx="2" fill="#ffe678" stroke="#5b370b" stroke-width="1.8"/>
        <path d="M16 14 V10 H32 V14" stroke="#ffe678" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;case`lucky_harbor_cap`:return`<svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true">
        <circle cx="24" cy="21" r="13" fill="#0d3c47" stroke="#63f1d5" stroke-width="2.4"/>
        <path d="M24 21 C20 13 28 11 24 21 C32 17 34 25 24 21 C28 29 20 31 24 21 C16 25 14 17 24 21 Z" fill="#63f1d5"/>
        <circle cx="24" cy="21" r="3" fill="#fff4d8"/>
        <path d="M17 39 H31 M24 34 V39" stroke="#9be4d8" stroke-width="3" stroke-linecap="round"/>
      </svg>`;case`golden_crown_medal`:return`<svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="15" fill="#2b4557" stroke="#e4f2ff" stroke-width="2.4"/>
        <circle cx="24" cy="24" r="8" fill="#102733" stroke="#ff6f61" stroke-width="2.2"/>
        <path d="M12 34 C19 30 29 18 36 14" stroke="#fff4d8" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="24" cy="24" r="3" fill="#e4f2ff"/>
      </svg>`;case`iron_abyss_anchor`:return`<svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true">
        <path d="M24 7 V41" stroke="#c8f7dc" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="24" rx="8.5" ry="11" fill="#1a4e3f" stroke="#56e38f" stroke-width="2.4"/>
        <circle cx="24" cy="11" r="4" fill="#7dffb2"/>
        <path d="M16 24 H32" stroke="#ffe484" stroke-width="2.4"/>
      </svg>`;case`tinker_coil_spring`:return`<svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true">
        <path d="M10 34 L19 14 L25 32 L32 14 L38 26" stroke="#76baff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="8" y="34" width="32" height="5" rx="2.5" fill="#ffe38c"/>
        <circle cx="38" cy="14" r="4" fill="#ffcf4a"/>
      </svg>`;case`tempo_pocket_watch`:return`<svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true">
        <circle cx="24" cy="26" r="14" fill="#1c2f42" stroke="#f778ba" stroke-width="2.5"/>
        <path d="M20 8 H28 M24 8 V12 M34 15 L37 12" stroke="#ffe28c" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M24 26 V17 M24 26 L31 29" stroke="#fff4d8" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="24" cy="26" r="2.5" fill="#f778ba"/>
      </svg>`}}function ce(){if(typeof document>`u`||document.getElementById(`k39-guildmaster-styles`))return;let e=document.createElement(`style`);e.id=`k39-guildmaster-styles`,e.textContent=`
    .challenge-hero-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem;
    }
    .challenge-rule-tag {
      display: inline-flex;
      align-items: center;
      padding: 0.16rem 0.52rem;
      border-radius: 999px;
      border: 1px solid #ffdd54;
      background: rgba(255, 221, 84, 0.16);
      color: #ffe891;
      font-size: 0.68rem;
      font-weight: 900;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .challenge-active-panel {
      display: grid;
      gap: 0.45rem;
      padding: 0.72rem 0.78rem;
      border-radius: 0.78rem;
      border: 2px solid #ffdd54;
      background: linear-gradient(155deg, #124454, #0a2d3a);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    }
    .challenge-active-panel[data-empty="true"] {
      border-color: #3f8a92;
      background: #0a313e;
    }
    .challenge-active-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
    }
    .challenge-active-kicker {
      font-size: 0.7rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #ffdd54;
    }
    .challenge-active-note {
      margin: 0;
      font-size: 0.8rem;
      line-height: 1.32;
      color: #d7f6ee;
    }
    .challenge-active-title {
      margin: 0;
      font-size: 0.98rem;
      color: #fff4d8;
    }
    .challenge-active-meta {
      font-size: 0.75rem;
      color: #9be4d8;
    }
    .challenge-section-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #9be4d8;
      padding: 0.15rem 0.1rem 0;
    }
    .challenge-card[data-locked="true"] {
      opacity: 0.8;
      border-color: #295963;
      background: #07222c;
    }
    .challenge-lock-box {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.45rem 0.58rem;
      border-radius: 0.52rem;
      border: 1px dashed #4e8d96;
      background: rgba(6, 28, 37, 0.85);
      color: #ffe29c;
      font-size: 0.78rem;
      font-weight: 700;
      line-height: 1.28;
    }
    .challenge-reward-row {
      display: flex;
      align-items: center;
      gap: 0.55rem;
    }
    .challenge-trinket-icon {
      flex: none;
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      border-radius: 0.48rem;
      background: #0b3340;
      border: 1px solid #2b6b73;
    }
    .challenge-reward-copy {
      display: grid;
      gap: 0.1rem;
      min-width: 0;
    }
    .challenge-switch-confirm {
      display: grid;
      gap: 0.45rem;
      padding: 0.58rem 0.65rem;
      border-radius: 0.58rem;
      border: 2px solid #ffbe5c;
      background: #143642;
    }
    .challenge-switch-confirm[data-resets="true"] {
      border-color: #ff7b6b;
      background: #2b2330;
    }
    .challenge-switch-headline {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.82rem;
      font-weight: 900;
      color: #ffe28a;
    }
    .challenge-switch-confirm[data-resets="true"] .challenge-switch-headline {
      color: #ff9c8f;
    }
    .challenge-switch-detail {
      margin: 0;
      font-size: 0.78rem;
      line-height: 1.3;
      color: #eafbf5;
    }
    .challenge-switch-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.45rem;
    }
    .challenge-switch-actions button {
      min-height: 44px;
      width: 100%;
    }
    .challenge-policy-hint {
      font-size: 0.72rem;
      color: #9be4d8;
    }
    .harken-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.45rem;
      margin: 0.1rem 0 0.25rem;
    }
    .harken-tab {
      min-height: 44px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      padding: 0.48rem 0.65rem;
      border-radius: 0.68rem;
      border: 2px solid #2d6f78;
      background: #0b313e;
      color: #c8efe7;
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 800;
      cursor: pointer;
    }
    .harken-tab[aria-selected="true"] {
      border-color: #ffcf4a;
      background: linear-gradient(180deg, #ffdf64, #e7a522);
      color: #1d1504;
      box-shadow: 0 3px 0 #0a2531;
    }
    .harken-tab-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 5px;
      border-radius: 999px;
      background: #8b3e18;
      color: #fff6dc;
      font-size: 0.7rem;
      font-weight: 900;
      line-height: 1;
    }
    .harken-tab[aria-selected="true"] .harken-tab-count {
      background: #183240;
      color: #ffdf64;
    }
    .challenge-chapter-card {
      border-color: #ffcf4a;
      background: linear-gradient(155deg, #2b2c1a, #17343e);
    }
    .challenge-reward-coins {
      font-size: 0.74rem;
      font-weight: 800;
      color: #ffe384;
    }
  `,document.head.appendChild(e)}var Z=[{key:`harbor_pier`,label:`Harbor Pier`,minBoatTier:0},{key:`amber_shoals`,label:`Amber Shoals`,minBoatTier:1},{key:`coral_reef`,label:`Coral Reef`,minBoatTier:2},{key:`stormy_waters`,label:`Stormy Waters`,minBoatTier:4},{key:`misty_fog`,label:`Misty Fog`,minBoatTier:6},{key:`strange_waters`,label:`Strange Waters`,minBoatTier:7},{key:`abyssal_rift`,label:`Abyssal Rift`,minBoatTier:8}],le={rowboat:1,skiff:2,sport:3,cutter:4,vessel:5,mist_breaker:6,lumen_explorer:7,dreadnought:8};function ue(e){let t=e,n=0,r=e=>{let t=e?le[e]??0:0;t>n&&(n=t)};r(t?.boat?.model);for(let e of t?.harbor?.reserve??[])r(e?.model);let i=new Set;for(let e of Z)n>=e.minBoatTier&&i.add(e.key);return i}function Q(e){return e.startsWith(`barnaby_`)||e===`bram_fleet`||e===`mara_bobbers`?`amber_shoals`:e.startsWith(`marina_`)||e===`bram_armor`||e===`mara_trinkets`?`coral_reef`:e.startsWith(`vance_`)||e===`maeve_pirates`||e===`maeve_rivals`?`stormy_waters`:e.startsWith(`graves_`)?`misty_fog`:e.startsWith(`lyra_`)?`strange_waters`:e.startsWith(`orin_`)?`abyssal_rift`:`harbor_pier`}function de(e){if(e.id===`drift_kev`)return`harbor_pier`;let t=`${e.homageTitle} ${e.goalSummary} ${e.id}`.toLowerCase();return t.includes(`amber`)||t.includes(`shoal`)?`amber_shoals`:t.includes(`reef`)||t.includes(`coral`)?`coral_reef`:t.includes(`ocean`)||t.includes(`storm`)||t.includes(`deep`)?`stormy_waters`:t.includes(`fog`)?`misty_fog`:t.includes(`strange`)?`strange_waters`:t.includes(`rift`)||t.includes(`abyss`)?`abyssal_rift`:`harbor_pier`}var $=[{minLevel:4,challengeIds:[`harken_first_haul`,`mara_rods`,`bram_pier`]},{minLevel:5,challengeIds:[`mara_bobbers`,`bram_fleet`,`harken_village_rise`]},{minLevel:6,challengeIds:[`bram_armor`,`mara_trinkets`,`harken_beacon_light`]},{minLevel:7,challengeIds:[`maeve_crew`,`maeve_rivals`,`maeve_pirates`]}];function fe(e){let t=e?.playerLevel,n=Math.max(4,Math.floor(t??4)),r=new Map;for(let t of x)for(let n of L(e,t.id))r.set(n.id,n);let i=[];for(let e of $)if(!(e.minLevel>n))for(let t of e.challengeIds){let n=r.get(t);n&&i.push({...n,minLevel:e.minLevel})}let a=[...$].reverse().find(e=>e.minLevel<=n)??$[0],o=e=>e.canClaim?0:!e.claimed&&e.minLevel===a.minLevel?1:e.claimed?e.minLevel===a.minLevel?3:4:2;return[...i].sort((e,t)=>o(e)-o(t)||t.minLevel-e.minLevel||e.order-t.order).slice(0,3)}function pe(e,t,n={}){ce();let i=document.createElement(`dialog`);i.id=`challenge-modal`,i.className=`arcade-overlay challenge-modal`,i.setAttribute(`aria-labelledby`,`challenge-modal-title`),e.appendChild(i);let o,s=`harken`,c=`challenges`,l=()=>n.getUnlockContext?n.getUnlockContext():re(),u=e=>n.renderItemIcon?n.renderItemIcon(e,{size:38}):Object.hasOwn(t.records,e)?X(e):`<svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="16" fill="#d99a26" stroke="#fff3c4" stroke-width="2.4"/>
      <circle cx="24" cy="24" r="10" fill="#f3c448" stroke="#7c4e0e" stroke-width="1.8"/>
    </svg>`,d=e=>n.renderItemIcon?n.renderItemIcon(e,{size:38}):X(e);function f(e){if(t.activeId){let e=y(t.activeId),n=t.records[e.id],r=Math.round(n.progress/e.target*100),i=e.resetOnSwitch?`Streak resets to 0 if switched`:`Progress saved if switched`;return`
        <section id="challenge-active-panel" class="challenge-active-panel" data-empty="false" data-active-id="${e.id}">
          <div class="challenge-active-head">
            <span class="challenge-active-kicker">Active Challenge</span>
          </div>
          <div>
            <h3 class="challenge-active-title">${e.homageTitle}</h3>
            <div class="challenge-active-meta">${e.creatorName} (${e.location})</div>
          </div>
          <p class="challenge-active-note">${e.goalTitle}</p>
          <div class="challenge-progress-wrap" aria-label="Active challenge progress ${n.progress} of ${e.target}">
            <div class="challenge-progress-bar"><i style="width: ${r}%"></i></div>
            <span class="challenge-progress-count">${n.progress} / ${e.target}</span>
          </div>
          <div class="challenge-reward">
            <div class="challenge-reward-row">
              <div class="challenge-trinket-icon">${d(e.trinketId)}</div>
              <div class="challenge-reward-copy">
                <small>Exclusive Reward</small>
                <strong>${e.trinketName}</strong>
                <span>${e.trinketEffect}</span>
              </div>
            </div>
          </div>
          <span class="challenge-policy-hint">${i}</span>
        </section>
      `}let n=a.find(e=>t.records[e.id].status===`completed`);if(n)return`
        <section id="challenge-active-panel" class="challenge-active-panel" data-empty="false" data-ready-claim="${n.id}">
          <div class="challenge-active-head">
            <span class="challenge-active-kicker">Reward Ready</span>
          </div>
          <h3 class="challenge-active-title">${n.homageTitle} Complete!</h3>
          <p class="challenge-active-note">Claim your exclusive <strong>${n.trinketName}</strong> below, then pick your next guild contract.</p>
          <button type="button" class="arcade-primary challenge-btn" data-action="claim" data-id="${n.id}">Claim ${n.trinketName}</button>
        </section>
      `;let r=oe(t,e);return`
      <section id="challenge-active-panel" class="challenge-active-panel" data-empty="true">
        <div class="challenge-active-head">
          <span class="challenge-active-kicker">Active Challenge</span>
        </div>
        <h3 class="challenge-active-title">No Active Contract</h3>
        <p class="challenge-active-note">${r?`Recommended next: <strong>${r.homageTitle}</strong> (${r.goalTitle}).`:`All currently unlocked guild contracts are complete. Unlock new regions for more.`}</p>
      </section>
    `}function p(){let e=i.scrollTop,m=i.querySelector(`.challenge-list`)?.scrollTop??0,g=l();if(o){let e=t.records[o],n=q(o,t,g);t.activeId&&t.activeId!==o&&e.status===`available`&&n.unlocked||(o=void 0)}let _=e=>{let n=t.records[e.id].status;return n===`completed`?0:n===`active`?1:n===`available`?q(e.id,t,g).unlocked?2:3:4},v=n.getProgress?.(),b=v?ue(v):new Set([`harbor_pier`]),x=[...a].filter(e=>{let n=de(e);return b.has(n)?q(e.id,t,g).unlocked||t.records[e.id].status!==`available`:!1}).sort((e,t)=>_(e)-_(t)),S=x.length,C=t.activeId?void 0:a.find(e=>t.records[e.id].status===`completed`)?.id,T=x.map(e=>{let n=t.records[e.id],r=q(e.id,t,g),i=!r.unlocked,a=Math.round(n.progress/e.target*100),s=i?`Locked`:n.status===`claimed`?`Claimed`:n.status===`completed`?`Ready to Claim`:n.status===`active`?`Active`:`Available`,c=o===e.id,l=``;if(i)l=`
          <div class="challenge-lock-box" data-lock-reason="${e.id}">
            <span>${r.missingReason??`Unlock: `+r.requirementLabel}</span>
          </div>
          <button type="button" class="arcade-secondary challenge-btn" disabled>Locked</button>
        `;else if(n.status===`completed`)l=C===e.id?`<span class="challenge-policy-hint">Ready to claim in the Active Challenge banner above.</span>`:`<button type="button" class="arcade-primary challenge-btn" data-action="claim" data-id="${e.id}">Claim Trinket</button>`;else if(n.status===`claimed`)l=`<button type="button" class="arcade-secondary challenge-btn" disabled>Reward Claimed</button>`;else if(n.status===`active`)l=`<button type="button" class="arcade-secondary challenge-btn" data-action="abandon" data-id="${e.id}">Pause Challenge</button>`;else if(t.activeId&&t.activeId!==e.id){if(c){let n=ie(t,e.id);l=`
            <div class="challenge-switch-confirm" data-switch-confirm="${e.id}" data-resets="${n.resetsProgress?`true`:`false`}">
              <strong class="challenge-switch-headline">${n.headline}</strong>
              <p class="challenge-switch-detail">${n.detail}</p>
              <div class="challenge-switch-actions">
                <button type="button" class="arcade-primary" data-action="confirm-switch" data-id="${e.id}">Switch Challenge</button>
                <button type="button" class="arcade-secondary" data-action="cancel-switch" data-id="${e.id}">Keep Current</button>
              </div>
            </div>
          `}else l=`<button type="button" class="arcade-primary challenge-btn" data-action="request-switch" data-id="${e.id}">Switch to Challenge</button>`}else l=`<button type="button" class="arcade-primary challenge-btn" data-action="accept" data-id="${e.id}">Accept Challenge</button>`;return`
        <article class="challenge-card" data-status="${n.status}" data-locked="${i?`true`:`false`}" data-reset-on-switch="${e.resetOnSwitch?`true`:`false`}" data-challenge="${e.id}" style="--ch-accent: ${e.accentColor}">
          <div class="challenge-card-top">
            <div>
              <strong class="challenge-creator">${e.creatorName}</strong>
              <span class="challenge-spot">${e.location}</span>
            </div>
            <span class="overlay-pill challenge-status">${s}</span>
          </div>
          <p class="challenge-vessel">${e.vessel}</p>
          <blockquote class="challenge-quote">"${e.dialogueHook}"</blockquote>
          <div class="challenge-goal">
            <strong>${e.homageTitle}</strong>
            <span>${e.goalTitle}</span>
          </div>
          <div class="challenge-progress-wrap" aria-label="Challenge progress ${n.progress} of ${e.target}">
            <div class="challenge-progress-bar"><i style="width: ${a}%"></i></div>
            <span class="challenge-progress-count">${n.progress} / ${e.target}</span>
          </div>
          <div class="challenge-reward">
            <div class="challenge-reward-row">
              <div class="challenge-trinket-icon">${d(e.trinketId)}</div>
              <div class="challenge-reward-copy">
                <small>Exclusive Trinket</small>
                <strong>${e.trinketName}</strong>
                <span>${e.trinketEffect}</span>
              </div>
            </div>
          </div>
          ${l}
        </article>
      `}).join(``),E=w[s],D=s===`harken`?r.name:E.name,O=s===`harken`?r.role:E.role,A=s===`harken`?r.greeting:E.greeting;s=`harken`;let M=v?fe(v).filter(e=>b.has(Q(e.id))):[],N=new Set,ee=M.filter(e=>{let t=e.id.trim().toLowerCase(),n=e.title.trim().toLowerCase();return N.has(t)||N.has(n)?!1:(N.add(t),N.add(n),!0)}),F=e=>e.canClaim?0:e.claimed?2:1,I=[...ee].sort((e,t)=>F(e)-F(t)),L=n.getChapterReward?.()??null,z=!!L?.canClaim;Math.max(4,Math.floor(v?.playerLevel??4));let B=L&&z?`<article class="challenge-card challenge-chapter-card" data-status="completed" data-chapter-reward="${L.id}">
          <div class="challenge-card-top">
            <div>
              <strong class="challenge-creator">Chapter ${L.chapterIndex} of ${L.totalChapters}: ${L.title}</strong>
              <span class="challenge-spot">Harbor Storyline</span>
            </div>
            <span class="overlay-pill challenge-status">Ready to Claim</span>
          </div>
          <div class="challenge-goal"><span>${L.summary}</span></div>
          <div class="challenge-reward">
            <div class="challenge-reward-row">
              <div class="challenge-trinket-icon">${u(L.iconId)}</div>
              <div class="challenge-reward-copy">
                <small>Chapter Reward</small>
                <strong>${L.rewardLabel}</strong>
                ${L.effect?`<span>${L.effect}</span>`:``}
              </div>
            </div>
          </div>
          <button type="button" class="arcade-primary challenge-btn" data-chapter-claim="${L.id}">Claim Reward!</button>
        </article>`:``,V=e=>{let t=Math.min(100,Math.round(e.progress/Math.max(1,e.target)*100)),n=e.claimed?`claimed`:e.canClaim?`completed`:`active`,r=e.claimed?`Claimed`:e.canClaim?`Ready to Claim`:`In Progress`,i=P(e),a=e.rewardItemId&&i.coins>0?`<span class="challenge-reward-coins">+${te.format(i.coins)} Coins</span>`:``,o=e.canClaim?`<button type="button" class="arcade-primary challenge-btn" data-giver-claim="${e.id}" data-giver-id="${e.giverId}">Claim Reward!</button>`:e.claimed?`<button type="button" class="arcade-secondary challenge-btn" disabled>Reward Claimed</button>`:`<span class="challenge-policy-hint">${e.actionHint}</span>`,s=Q(e.id),c=Z.find(e=>e.key===s)?.label??`Harbor Pier`;return`
        <article class="challenge-card" data-status="${n}" data-giver-challenge="${e.id}" data-giver-id="${e.giverId}" data-challenge-region="${s}" data-min-level="${e.minLevel??``}" style="--ch-accent: #ffcf4a">
          <div class="challenge-card-top">
            <div>
              <strong class="challenge-creator">${e.title}</strong>
              <span class="challenge-spot">${c}</span>
            </div>
            <span class="overlay-pill challenge-status">${r}</span>
          </div>
          <div class="challenge-goal"><span>${e.goalSummary}</span></div>
          <div class="challenge-progress-wrap" aria-label="Progress ${e.progress} of ${e.target}">
            <div class="challenge-progress-bar"><i style="width: ${t}%"></i></div>
            <span class="challenge-progress-count">${e.progress} / ${e.target}</span>
          </div>
          <div class="challenge-reward">
            <div class="challenge-reward-row">
              <div class="challenge-trinket-icon">${u(i.iconId)}</div>
              <div class="challenge-reward-copy">
                <small>${e.rewardItemId?`Exclusive Reward`:`Reward`}</small>
                <strong>${i.name}</strong>
                ${i.effect?`<span>${i.effect}</span>`:``}
                ${a}
              </div>
            </div>
          </div>
          ${o}
        </article>
      `},H=Z.filter(e=>b.has(e.key)).map(e=>{let t=I.filter(t=>Q(t.id)===e.key);return t.length===0?``:`<section class="challenge-region-group" data-challenge-region="${e.key}">
          <div class="challenge-section-head">
            <span>${e.label}</span>
            <span>${t.filter(e=>e.claimed).length} / ${t.length} Done</span>
          </div>
          ${t.map(V).join(``)}
        </section>`}).join(``),U=I.length||B?`${B}${H}`:``,W=s===`harken`?`<div class="captain-portrait-frame"><img class="captain-portrait" src="${new URL(`data:image/webp;base64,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`,``+import.meta.url).href}" alt="Captain Harken" width="52" height="52" /></div>`:`<div class="captain-portrait-frame is-monogram" aria-hidden="true"><span>${D.slice(0,1).toUpperCase()}</span></div>`;i.dataset.giverId=`harken`,i.dataset.unifiedChallenges=`true`,i.dataset.singleQuestGiver=`harken`,i.innerHTML=`
      <div class="overlay-card challenge-board" data-giver-id="harken" data-unified-challenges="true" data-single-quest-giver="harken">
        <div class="challenge-hero">
          ${W}
          <div class="captain-copy">
            <div class="challenge-hero-top">
              <span class="overlay-badge">${O}</span>
              <span id="challenge-active-rule" class="challenge-rule-tag">3 Active Challenges</span>
            </div>
            <h2 id="challenge-modal-title" class="overlay-title">${D}</h2>
            <p class="overlay-copy">"${A}"</p>
          </div>
          <button type="button" id="challenge-close-btn" class="arcade-secondary overlay-close" aria-label="Close challenges">×</button>
        </div>
        <div class="challenge-list">
          ${v?`${U}${f(g)}
               <div class="challenge-section-head">
                 <span>Guild Contracts</span>
                 <span>${S} / ${a.length} Unlocked</span>
               </div>
               ${T}`:`${f(g)}${T}`}
        </div>
      </div>
    `,i.querySelectorAll(`button[data-harken-tab]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.harkenTab;t&&t!==c&&(c=t,o=void 0,p())}}),i.querySelectorAll(`button[data-chapter-claim]`).forEach(e=>{e.onclick=()=>{n.onClaimChapter?.(),n.onChange?.(),p()}}),i.querySelectorAll(`button[data-giver-tab]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.giverTab,n=t?k(t):void 0;n&&n!==s&&(s=j(n),p())}}),i.querySelectorAll(`button[data-giver-claim]`).forEach(e=>{e.onclick=()=>{if(!v)return;let t=e.dataset.giverId,r=e.dataset.giverClaim,i=R(v,t,r);i.claimed&&(n.onClaimGiverChallenge?.(t,r,i),n.onChange?.(),p())}});let G=i.querySelector(`.challenge-list`);G&&(G.scrollTop=m),i.scrollTop=e,o&&i.querySelector(`.challenge-switch-confirm`)?.scrollIntoView({block:`nearest`}),i.querySelector(`#challenge-close-btn`).onclick=h,i.querySelectorAll(`button[data-action]`).forEach(e=>{e.onclick=()=>{let r=e.dataset.id,i=e.dataset.action,a=l();if(i===`accept`)J(t,r,{unlockContext:a,confirmSwitch:!1})&&(o=void 0,n.onChange?.(),p());else if(i===`request-switch`)q(r,t,a).unlocked&&(o=r,p());else if(i===`cancel-switch`)o=void 0,p();else if(i===`confirm-switch`)J(t,r,{unlockContext:a,confirmSwitch:!0})&&(o=void 0,n.onChange?.(),p());else if(i===`abandon`)ae(t)&&(o=void 0,n.onChange?.(),p());else if(i===`claim`){let e=Y(t,r);e.claimed&&e.trinketId&&(o=void 0,n.onClaim?.(e.trinketId,y(r)),n.onChange?.(),p())}}})}function m(e,t){o=void 0,s=`harken`,p(),i.open||i.showModal()}function h(){o=void 0,i.open&&i.close(),n.onClose?.()}return{element:i,show:m,close:h,refresh:()=>{i.open&&p()},isOpen:()=>i.open,destroy:()=>{i.open&&i.close(),i.remove()}}}export{R as a,G as c,W as d,L as f,se as g,v as h,Y as i,N as l,ne as m,$ as n,pe as o,P as p,i as r,K as s,w as t,y as u};