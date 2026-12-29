'use strict';
function say(name,pages,choices){
 dlg={name,pages:Array.isArray(pages)?pages:[pages],pi:0,choices:choices||null,lines:null};
 stk.on=false;stk.x=0;stk.y=0;
}
function dlgNext(){
 if(!dlg)return;
 if(dlg.pi<dlg.pages.length-1){dlg.pi++;dlg.lines=null;sfx.ui();}
 else if(!dlg.choices)dlg=null;
}
function nearNpc(){
 for(const n of NPCS)if(onFloor(n)&&Math.abs(n.x-P.x)<85&&Math.abs(n.y-P.y)<(n.prop?95:45))return n;
 return null;
}
const LORE=['네가 방 안 치운 지 석 달째야. 이제 쓰레기가 알아서 걸어 다닌다.','빨래 산은 그나마 입구고, 침대 밑은 엄마도 무서워서 못 들어가.','제일 안쪽 옷장에는… 네 중학교 때 물건이 있더라. 마음 단단히 먹어.'];
function talk(n){
 if(n.id==='gate'||n.id==='rift'){gateMenu();return;}
 if(n.id==='lift'){liftMenu();return;}
 if(n.id==='store'){say(n.n,'나 백수 아니고 창고 담당이야. 가방 정리해 줄까?',[{t:'가방 열기',f:()=>{dlg=null;openEquip(0);}},{t:'대화 종료',f:()=>{dlg=null;}}]);return;}
 if(n.id==='inn'){say(n.n,'아이고 내 새끼. 밥 먹고 한숨 자면 의욕이 돌아온단다.',[{t:'밥 먹고 자기 (200원 · 의욕 +30)',f:()=>{
  fatTick();
  if(save.fat>=100){say(n.n,'아직 쌩쌩하구나. 밥은 이따 또 먹자.',null);return;}
  if(save.gold<200){say(n.n,'용돈이 모자라네. 할미도 연금날이 아직이야.',null);return;}
  save.gold-=200;save.fat=Math.min(100,save.fat+30);writeSave();sfx.up();
  say(n.n,'배부르지? 의욕 '+save.fat+'/100',null);
 }},{t:'대화 종료',f:()=>{dlg=null;}}]);return;}
 const g={smith:'아빠가 고쳐 주마. 본드만 있으면 세상에 못 고칠 게 없다.',herb:'동생아, 누나 비타민 음료 사 갈래? 가족 할인은 없어.',elder:'너 방 꼴이 이게 뭐니? 오늘 안에 다 치우기 전엔 저녁 없어!'};
 say(n.n,g[n.id],npcChoices(n));
}
function npcChoices(n){
 const ch=[];
 for(const q of QUESTS){
  if(q.giver!==n.id)continue;
  const st=qState(q);
  if(st==='avail')ch.push({t:'[새 심부름] '+q.name,f:()=>acceptQ(q,n)});
  else if(st==='ready')ch.push({t:'[검사 받기] '+q.name,f:()=>completeQ(q,n)});
  else if(st==='act')ch.push({t:'[진행중] '+q.name+' '+qProg(q)+'/'+q.n,f:()=>say(n.n,q.desc,npcChoices(n))});
 }
 if(n.id==='herb'||n.id==='smith')ch.push({t:'상점 열기',f:()=>{dlg=null;shopUI={n,sel:0,msg:'',mt:0};}});
 if(n.id==='elder')ch.push({t:'방 상태 묻기',f:()=>say(n.n,LORE,npcChoices(n))});
 ch.push({t:'대화 종료',f:()=>{dlg=null;}});
 return ch;
}
function buy(k,price,n){
 if(save.gold<price){say(n.n,'용돈이 부족해. ('+price+'원 필요)',npcChoices(n));return;}
 save.gold-=price;save[k]++;writeSave();sfx.coin();
 say(n.n,'구매 완료! 소지금 '+save.gold+'원',npcChoices(n));
}
function enhance(n){
 if(save.wlv>=10){say(n.n,'이보다 더 튼튼할 순 없다!',npcChoices(n));return;}
 const cost=150*(save.wlv+1);
 const useScroll=save.scroll>0;
 if(!useScroll&&save.gold<cost){say(n.n,'용돈이 부족하구나. ('+cost+'원 필요)',npcChoices(n));return;}
 if(useScroll)save.scroll--;else save.gold-=cost;
 const rate=useScroll?100:clamp(100-save.wlv*9,25,100);
 if(Math.random()*100<rate){
  save.wlv++;writeSave();sfx.up();
  say(n.n,'수리 성공! 빗자루가 +'+save.wlv+' 됐다. 아빠 실력 봤지?',npcChoices(n));
 }else{
  writeSave();sfx.hurt();
  say(n.n,'어… 본드가 덜 말랐네. 돈은 못 돌려준다.',npcChoices(n));
 }
}
function acceptQ(q,n){
 save.q[q.id]={s:1,p:0};writeSave();sfx.ui();
 questItemCheck();
 say(n.n,[q.desc,'다 치우면 말해. 검사한다!'],npcChoices(n));
}
function completeQ(q,n){
 if(q.type==='item')save[q.target]-=q.n;
 save.q[q.id].s=2;
 save.gold+=q.gold;
 if(q.pot)save.pot+=q.pot;
 if(q.scroll)save.scroll+=q.scroll;
 gainExp(q.exp);
 writeSave();sfx.up();
 let r=q.gold+'G, 경험치 '+q.exp;
 if(q.pot)r+=', 비타민 음료 '+q.pot+'개';
 if(q.scroll)r+=', 강화 본드 '+q.scroll+'장';
 say(n.n,['웬일이니, 진짜 치웠네? 자, 약속한 용돈.','보상: '+r],npcChoices(n));
}
function gateMenu(){
 fatTick();
 const ch=DUNGEONS.map(d=>({
  t:d.name+' (Lv'+d.lv+' · 의욕 '+FATC[d.id-1]+')'+(save.clear[d.id]?' ✔':''),
  f:()=>{
   if(d.id>1&&!save.clear[d.id-1]){say('동생','앞 구역도 안 치웠잖아. 못 들어가!',null);return;}
   dlg=null;openDiff(d);
  }
 }));
 ch.push({t:'취소',f:()=>{dlg=null;}});
 say('동생','어디부터 치울 거야? 의욕이 있어야 들어갈 수 있어. (현재 '+save.fat+'/100)',ch);
}
function openDiff(d){
 const c=FATC[d.id-1],cd=save.cd[d.id]||0;
 menu={title:d.name,lines:['의욕 '+c+' 소모 (현재 '+save.fat+'/100)','난이도가 높을수록 보상과 장비 드롭이 늘어납니다.'],sel:0,items:DIFF.map((f,i)=>({t:f.n+(i>cd?' (잠김)':'')+(i>0?' · 보상 x'+f.rw:''),f:()=>{
  if(i>cd){toast('이전 단계부터 끝내세요');return;}
  fatTick();
  if(save.fat<c){toast('의욕이 부족합니다');return;}
  save.fat-=c;writeSave();menu=null;startDungeon(d.id,i);
 }})).concat([{t:'취소',f:()=>{menu=null;}}])};
}
function reviveCoin(){
 D.coin--;mode='dungeon';
 P.hp=P.maxHp;P.mp=P.maxMp;P.dying=false;P.st='idle';P.t=0;P.z=0;P.vx=0;P.vz=0;P.inv=120;P.bounced=false;
 combo=0;comboT=0;banner_('다시 시작!','남은 코인 '+D.coin);sfx.up();
}
function retryD(){
 const c=FATC[D.def.id-1];
 fatTick();
 if(save.fat<c){toast('의욕이 부족합니다');return;}
 save.fat-=c;writeSave();
 const id=D.def.id,df=D.dif;res=null;
 startDungeon(id,df);
}
