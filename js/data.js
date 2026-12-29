'use strict';
const GN=['중고','새것','한정판'],GCOL=['#d8dde6','#6fc0ff','#c27aff'],GPRE=['','새로 산 ','홈쇼핑 '];
const WNAME=['몽당 빗자루','극세사 밀대','스팀 빗자루','락스 솔','전설의 효자손'],ANAME=['구멍 잠옷','수면 바지','고무장갑 세트','방수 앞치마','엄마의 작업복'];
const DIFF=[{n:'대충',hp:1,dm:1,rw:1,dr:1},{n:'꼼꼼',hp:1.8,dm:1.4,rw:1.5,dr:1.6},{n:'엄마 검사',hp:3,dm:2,rw:2.2,dr:2.5}];
const FATC=[4,6,8,10,12];
const CLS=[{n:'검사',d:''},{n:'검객',d:''},{n:'폭검사',d:'공격력 +25%, 최대 체력 +25%. 전용기: 격노(Lv8) 8초간 공격력 +30%, 지축(Lv12) 대지 강타'},{n:'방패기사',d:'받는 피해 -30%, 최대 체력 +15%. 전용기: 방벽(Lv8) 무적+회복, 천벌(Lv12) 강력한 일격'}];
const cmAtk=()=>1,cmHp=()=>[1,1,1.25,1.15][save.cls||0],cmCrit=()=>0.12+((save.cls||0)===1?0.18:0),cmMp=()=>(save.cls||0)===1?0.7:1,cmDm=()=>(save.cls||0)===3?0.7:1;
const bonusOf=()=>Math.round(D.def.bonus*DIFF[D.dif].rw);
function fatTick(){
 const now=Date.now();
 if(!save.fatT||save.fatT>now)save.fatT=now;
 const add=Math.floor((now-save.fatT)/60000);
 if(add>0){save.fat=Math.min(100,save.fat+add);save.fatT+=add*60000;}
 if(save.fat>=100)save.fatT=now;
}
const eqStr=it=>'['+GN[it.g]+'] '+it.n+(it.s==='w'?' 공격+':' 체력+')+it.v;
const SKK=['s0','s1','s2','s3','s4'];
const SK=[{mp:10,cd:180,lv:1,len:24,iv:12},{mp:30,cd:1200,lv:1,len:30,iv:6},{mp:30,cd:600,lv:1,len:40,iv:6},{mp:40,cd:900,lv:1,len:46,iv:6},{mp:50,cd:2700,lv:1,len:120,iv:6}];
const ATK=[
{len:20,hit:6,reach:70,depth:34,mul:1,kx:3,launch:0,stun:14,lunge:3.2},
{len:20,hit:6,reach:74,depth:34,mul:1.15,kx:3.5,launch:0,stun:14,lunge:3.2},
{len:32,hit:10,reach:88,depth:40,mul:1.7,kx:6,launch:9,stun:20,lunge:4.5,hs:6,sh:4}
];
const ARC=[
{a0:-2.1,a1:0.7,r:64,w:15,c:'#a8e0ff'},
{a0:0.9,a1:-1.6,r:68,w:15,c:'#a8e0ff'},
{a0:-2.8,a1:1.3,r:84,w:22,c:'#ffd27a'},
{a0:-1.3,a1:1.5,r:60,w:13,c:'#d6ecff'},
{a0:0.4,a1:-2.7,r:88,w:22,c:'#ffb35a'}
];
const CSK={};
const SKN=['먼지 승천','물걸레질','벼락 청소','환기 강풍','대청소'];
const NOSK={n:'-',mp:0,cd:1,lv:99,len:1,iv:0};
function skDef(i){
 return SK[i];
}
function skName(i){return SKN[i];}
const SWK=[
[[0,0.55,0.3,0,0.1,-0.1,0,-0.2],[3,2.7,1.3,-0.22,-0.15,-0.25,-1,0.9],[4,2.75,1.35,-0.24,-0.1,-0.25,-1,0.9],[6,1.35,0.25,0.3,0.7,-0.55,2,-0.6],[8,0.7,-0.1,0.38,0.75,-0.6,2.5,-0.9],[13,0.55,-0.05,0.32,0.7,-0.55,2,-0.8],[20,0.55,0.3,0.05,0.2,-0.15,0,-0.2]],
[[0,0.55,-0.05,0.32,0.7,-0.55,2,-0.8],[3,-0.55,0.25,0.42,0.65,-0.7,4,-1],[4,-0.55,0.25,0.42,0.65,-0.7,4,-1],[6,1.5,0.3,0.05,0.6,-0.4,1,0.3],[8,2.6,0.7,-0.2,0.5,-0.25,-2,0.8],[13,2.45,0.65,-0.14,0.45,-0.25,-1,0.7],[20,0.55,0.3,0.05,0.2,-0.15,0,-0.2]],
[[0,2.45,0.65,-0.14,0.45,-0.25,-1,0.7],[6,3.05,1.4,-0.34,-0.3,-0.3,-3,1.3],[8,3.15,1.55,-0.38,-0.35,-0.3,-3,1.35],[10,1.4,0.2,0.32,0.9,-0.7,2,-0.6],[12,0.45,-0.15,0.6,1,-0.8,5,-1.2],[23,0.42,-0.1,0.52,0.95,-0.75,4,-1.1],[32,0.55,0.3,0.05,0.2,-0.15,0,-0.2]]
];
const JWK=[[0,2.6,1.1,-0.2,0.8,-0.3,0,1.1],[3,1.2,0.1,0.25,0.6,0.1,0,-0.6],[5,0.2,-0.1,0.3,0.6,0.1,0,-0.9],[7,-0.35,0.25,0.3,0.7,0,0,-0.9],[9,1.5,0.3,0.05,0.8,-0.2,0,0.3],[11,2.7,0.7,-0.2,0.8,-0.3,0,0.9],[13,3,1.35,-0.3,0.8,-0.35,0,1.2],[15,1.2,0.1,0.35,0.6,0.1,0,-0.6],[17,0.2,-0.1,0.45,0.6,0.1,0,-1],[24,0.4,0,0.25,0.6,0.1,0,-0.7]];
const SWT=[[[4,8]],[[4,8]],[[8,12]]];
const JWT=[[1,5],[7,11],[13,17]];
const SWV={a1:0,w:0,lean:0,l1:0,l2:0,bob:0,a2:0};
const WCOL=['#d5dde8','#7fc0ff','#c795ff','#ffd45a'];
const FLOORS=['1층 · 거실','2층 · 부엌과 창고','3층 · 내 방 앞'];
const NT={m:{n:'청소',c:'#a8603a'},e:{n:'찌든때',s:'때',c:'#8a3a5a'},t:{n:'비상금',s:'돈',c:'#8a7018'},r:{n:'이불',c:'#2f6a44'},b:{n:'보스',c:'#8a2222'}};
const LYR=7;
let TF=1;
const KEYS_A={KeyX:'atk',KeyZ:'s0',KeyJ:'atk',Space:'atk',KeyC:'jump',KeyK:'jump',KeyV:'dash',KeyL:'dash',ShiftLeft:'dash',ShiftRight:'dash',KeyA:'s0',KeyS:'s1',KeyD:'s2',KeyF:'s3',KeyG:'s4',KeyU:'s0',KeyI:'s1',KeyO:'s2',KeyY:'s3',KeyH:'s4',Digit1:'s0',Digit2:'s1',Digit3:'s2',Digit4:'s3',Digit5:'s4',KeyQ:'pot',KeyR:'mpot'};
const KEYS_B={KeyF:'talk',KeyY:'s3',Digit4:'s3',KeyH:'s4',Digit5:'s4',KeyJ:'atk',KeyZ:'atk',KeyE:'atk',Space:'atk',KeyK:'jump',KeyX:'jump',KeyL:'dash',KeyC:'dash',ShiftLeft:'dash',KeyU:'s0',Digit1:'s0',KeyI:'s1',Digit2:'s1',KeyO:'s2',Digit3:'s2',KeyQ:'pot',KeyR:'mpot'};
const RID=[0.55,1,0.7,0.95,0.4,0.85,0.65];

const QUESTS=[
{id:'q1',giver:'elder',name:'빨래 산 소탕',desc:'빨래 산에서 굴러 나온 구멍 난 양말을 12마리 치워. 한 짝도 남기지 말고.',type:'kill',target:'goblin',n:12,gold:300,exp:120,pot:2,req:null},
{id:'q2',giver:'herb',name:'양말 짝 찾기',desc:'내 양말 한 짝이 자꾸 없어져. 네 방에서 6개만 찾아와.',type:'item',target:'herb',n:6,gold:250,exp:100,pot:3,req:null},
{id:'q3',giver:'elder',name:'빨래 산 대왕',desc:'빨래 산 꼭대기에 석 달 묵은 빨래 대왕이 산다. 세탁기에 좀 넣어 줘.',type:'boss',target:'orcb',n:1,gold:800,exp:400,pot:5,req:'q1'},
{id:'q4',giver:'smith',name:'소파 밑 동전 모으기',desc:'500원짜리 8개만 찾아와라. 아빠가 강화 본드로 바꿔 주마.',type:'item',target:'ore',n:8,gold:400,exp:200,pot:0,scroll:2,req:'q1'},
{id:'q6',giver:'elder',name:'전기장판 대마왕',desc:'한여름인데 네 전기장판이 아직도 켜져 있어. 끄고 와!',type:'boss',target:'magmab',n:1,gold:4000,exp:2500,pot:10,scroll:4,req:'q5'},
{id:'q7',giver:'elder',name:'석 달 된 우유',desc:'책상 밑 우유가 말을 하기 시작했어. 숨 참고 치워.',type:'boss',target:'witch',n:1,gold:6000,exp:4000,pot:10,scroll:5,req:'q6'},
{id:'q8',giver:'elder',name:'중2 시절의 나',desc:'옷장 끝에 네 중학교 2학년 때가 갇혀 있어. 이제 그만 보내 주자.',type:'boss',target:'morgas',n:1,gold:12000,exp:8000,pot:15,scroll:8,req:'q7'},
{id:'q5',giver:'elder',name:'침대 밑 먼지 여왕',desc:'침대 밑에서 누가 화장을 하더라. 먼지 여왕을 털어내.',type:'boss',target:'lich',n:1,gold:2000,exp:1200,pot:8,scroll:3,req:'q3'}
];

const DUNGEONS=[
{id:1,name:'빨래 산',lv:1,bonus:200,th:{sky:'#2a1c14',sky2:'#120a07',wall:'#3b2a20',wall2:'#2c1e16',pil:'#53392a',fl1:'#4a3626',fl2:'#3a291d',torch:'#ffae3a',snow:false},
rooms:[[['goblin','goblin','goblin'],['goblin','archer','goblin','goblin']],[['goblin','goblin','archer','goblin'],['orc','goblin','archer']],[['archer','orc','goblin','goblin'],['orc','orc','archer']],[['orcb']]]},
{id:2,name:'침대 밑',lv:4,bonus:600,th:{sky:'#13233f',sky2:'#070d1a',wall:'#1d3050',wall2:'#142238',pil:'#2d4c7a',fl1:'#2b3f5e',fl2:'#22344f',torch:'#6fd6ff',snow:true},
rooms:[[['skel','skel','sarcher'],['skel','sarcher','skel','skel']],[['skel','skel','knight'],['sarcher','sarcher','knight']],[['knight','skel','skel','sarcher'],['knight','knight','sarcher']],[['lich']]]},
{id:3,name:'전선 사막',lv:7,bonus:1200,th:{sky:'#3a1208',sky2:'#150604',wall:'#4a2418',wall2:'#33170f',pil:'#6b3622',fl1:'#573020',fl2:'#432216',torch:'#ff6a2a',snow:false,ember:true},
rooms:[[['imp','imp','emage'],['imp','emage','imp','imp']],[['imp','imp','golemb'],['emage','emage','imp','imp']],[['golemb','imp','emage'],['golemb','golemb','emage']],[['magmab']]]},
{id:4,name:'간식 늪',lv:10,bonus:2000,th:{sky:'#142a14',sky2:'#07120a',wall:'#2a4a2a',wall2:'#1c341e',pil:'#3f6b3a',fl1:'#35502c',fl2:'#2a4023',torch:'#9aff6a',snow:false,ember:true,ec:['#9aff6a','#e4ffb0']},
rooms:[[['rogue','rogue','vsht'],['rogue','vsht','swamp','rogue']],[['swamp','rogue','vsht'],['swamp','swamp','vsht','vsht']],[['swamp','swamp','rogue','vsht'],['swamp','rogue','rogue','vsht']],[['witch']]]},
{id:5,name:'옷장 끝',lv:14,bonus:3500,th:{sky:'#1c0f33',sky2:'#080414',wall:'#33224f',wall2:'#221538',pil:'#4f3a7a',fl1:'#3a2a5a',fl2:'#2b1e44',torch:'#d07aff',snow:false,ember:true,ec:['#c27aff','#f0d4ff']},
rooms:[[['shade','shade','amage'],['shade','amage','dknight']],[['dknight','shade','amage'],['amage','amage','shade','shade']],[['dknight','dknight','amage'],['dknight','shade','shade','amage']],[['morgas']]]}
];
const ET={
goblin:{n:'구멍 난 양말',hp:70,spd:1.45,dmg:9,sc:0.9,ai:'melee',wu:16,rec:22,rng:48,exp:10,gold:[4,10],look:{skin:'#76b34f',c1:'#8a5a2b',c2:'#5a3a1c',boot:'#3a2a1a',head:'goblin',w:'club'}},
archer:{n:'늘어난 팬티',hp:55,spd:1.3,dmg:8,sc:0.9,ai:'range',wu:22,rec:30,rng:320,exp:12,gold:[5,12],look:{skin:'#76b34f',c1:'#3f7a46',c2:'#2a5230',boot:'#3a2a1a',head:'goblin',w:'bow'}},
orc:{n:'무릎 나온 추리닝',hp:240,spd:1.0,dmg:21,sc:1.3,ai:'melee',armor:true,wu:26,rec:34,rng:66,exp:34,gold:[15,30],look:{skin:'#5d8c4a',c1:'#6b4a3a',c2:'#3b2a22',boot:'#2a1a10',head:'orc',w:'axe',pad:true}},
skel:{n:'먼지뭉치',hp:85,spd:1.7,dmg:11,sc:1.0,ai:'melee',wu:14,rec:20,rng:52,exp:15,gold:[6,14],look:{skin:'#e8e8e0',c1:'#4f6f9f',c2:'#2c3f66',boot:'#cfcfc4',head:'skull',w:'blade'}},
sarcher:{n:'머리카락 뭉치',hp:60,spd:1.4,dmg:9,sc:1.0,ai:'range',wu:20,rec:28,rng:340,exp:16,gold:[6,14],look:{skin:'#e8e8e0',c1:'#4f6f9f',c2:'#2c3f66',boot:'#cfcfc4',head:'skull',w:'bow'}},
knight:{n:'먼지 쌓인 통기타',hp:300,spd:1.05,dmg:25,sc:1.3,ai:'melee',armor:true,wu:24,rec:32,rng:70,exp:46,gold:[20,40],look:{skin:'#9fb4c9',c1:'#556a85',c2:'#2f3c4f',boot:'#1f2733',head:'helm',w:'sword',pad:true}},
orcb:{n:'석 달 묵은 빨래 대왕',hp:1700,spd:1.1,dmg:30,sc:1.9,ai:'boss1',boss:true,armor:true,exp:400,gold:[300,400],look:{skin:'#4e7d3d',c1:'#8b2a2a',c2:'#4a1414',boot:'#2a1a10',head:'horns',w:'axe',pad:true,cape:'#6b1a1a',bk:'g'}},
lich:{n:'침대 밑 먼지 여왕',hp:2600,spd:1.0,dmg:30,sc:1.8,ai:'boss2',boss:true,armor:true,exp:1000,gold:[600,800],look:{skin:'#bfe6ff',c1:'#2c5a9c',c2:'#16305e',boot:'#16305e',head:'crown',w:'staff',pad:true,cape:'#1a3b78',bk:'l'}},
imp:{n:'꼬인 충전기',hp:110,spd:2.0,dmg:14,sc:0.95,ai:'melee',wu:12,rec:18,rng:50,exp:22,gold:[8,18],look:{skin:'#d9503a',c1:'#7a2a1a',c2:'#4a1a10',boot:'#2a1008',head:'imp',w:'blade',wc:'#ffb060'}},
emage:{n:'문어발 멀티탭',hp:80,spd:1.35,dmg:13,sc:1.0,ai:'range',wu:24,rec:30,rng:330,exp:24,gold:[9,18],look:{skin:'#e8c4a0',c1:'#b8401e',c2:'#6a2010',boot:'#2a1008',head:'hood',w:'staff'}},
golemb:{n:'끄지 않은 난로',hp:380,spd:0.95,dmg:32,sc:1.35,ai:'melee',armor:true,wu:26,rec:34,rng:70,exp:60,gold:[25,45],look:{skin:'#8a6a5a',c1:'#5a4a44',c2:'#33241e',boot:'#1e140f',head:'helm',w:'hammer',pad:true}},
magmab:{n:'전기장판 대마왕',hp:3600,spd:1.15,dmg:36,sc:2.0,ai:'boss1',boss:true,armor:true,sm:'imp',exp:1600,gold:[900,1200],look:{skin:'#c8482a',c1:'#5a2418',c2:'#2a0f08',boot:'#1a0a06',head:'horns',w:'axe',wc:'#ff9a50',pad:true,cape:'#8a2210',bk:'m'}},
rogue:{n:'먹다 남은 컵라면',hp:150,spd:2.1,dmg:18,sc:0.95,ai:'melee',wu:11,rec:16,rng:48,exp:34,gold:[12,24],look:{skin:'#c8b08a',c1:'#2f4a2a',c2:'#1a2a18',boot:'#14200f',head:'hood',w:'blade',wc:'#b6ffa0'}},
vsht:{n:'김빠진 콜라',hp:110,spd:1.4,dmg:17,sc:1.0,ai:'range',wu:20,rec:26,rng:340,exp:34,gold:[12,24],look:{skin:'#9ac86a',c1:'#3a5a2a',c2:'#223a18',boot:'#14200f',head:'goblin',w:'bow'}},
swamp:{n:'설거지 탑',hp:520,spd:1.0,dmg:38,sc:1.35,ai:'melee',armor:true,wu:26,rec:34,rng:68,exp:78,gold:[30,55],look:{skin:'#6a8a4a',c1:'#4a5a34',c2:'#2a3420',boot:'#1a2210',head:'orc',w:'club',pad:true}},
witch:{n:'석 달 된 우유',hp:5200,spd:1.1,dmg:40,sc:1.8,ai:'boss2',boss:true,armor:true,sm:'rogue',exp:2200,gold:[1200,1600],look:{skin:'#c8e8a0',c1:'#3f7a3a',c2:'#1f4a24',boot:'#1f4a24',head:'long',hair:'#2a5a2a',w:'staff',pad:true,cape:'#1a4a1e',bk:'w'}},
shade:{n:'비밀 일기장',hp:210,spd:2.3,dmg:24,sc:1.0,ai:'melee',wu:10,rec:15,rng:50,exp:52,gold:[18,34],look:{skin:'#8a7ab0',c1:'#2a1f44',c2:'#160f28',boot:'#0e0818',head:'hood',w:'blade',wc:'#e0b0ff'}},
amage:{n:'졸업사진',hp:150,spd:1.35,dmg:22,sc:1.0,ai:'range',wu:22,rec:28,rng:340,exp:52,gold:[18,34],look:{skin:'#d8c4f0',c1:'#4a2a7a',c2:'#2a1650',boot:'#160f28',head:'hood',w:'staff'}},
dknight:{n:'유행 지난 롱패딩',hp:700,spd:1.05,dmg:46,sc:1.4,ai:'melee',armor:true,wu:24,rec:32,rng:72,exp:110,gold:[40,70],look:{skin:'#7a6a9a',c1:'#3a2a5a',c2:'#1f1636',boot:'#120c22',head:'helm',w:'sword',wc:'#c27aff',pad:true}},
morgas:{n:'중2 시절의 나',hp:8200,spd:1.2,dmg:50,sc:2.1,ai:'boss1',boss:true,armor:true,sm:'shade',exp:3500,gold:[2000,2600],look:{skin:'#8a6ab0',c1:'#2a1a4a',c2:'#120a26',boot:'#0a0618',head:'horns',w:'axe',wc:'#c27aff',pad:true,cape:'#4a1a6a',bk:'d'}},
dummy:{n:'샌드백 곰인형',hp:99999,spd:0,dmg:0,sc:1.1,ai:'dummy',dummy:true,exp:0,gold:[0,0],look:{}}
};

const HERO={skin:'#f2c9a3',c1:'#e8583a',c2:'#2b2f4a',boot:'#1d1a26',hair:'#3a2a66',head:'hero',w:'sword',wc:'#d5dde8',scarf:'#d63a3a'};
