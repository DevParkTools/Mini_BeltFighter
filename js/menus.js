'use strict';
function openPause(){
 if(VS){vsQuit();return;}
 menu={title:'일시정지',lines:null,sel:0,items:[
  {t:'계속하기',f:()=>{menu=null;}},
  {t:'심부름 목록',f:openQuestLog},
  {t:'장비',f:()=>{menu=null;invUI={sel:-1};}},
  {t:()=>'효과음: '+(save.set.snd?'켜짐':'꺼짐'),f:()=>{save.set.snd=!save.set.snd;writeSave();}},
  {t:()=>'배경음: '+(save.set.bgm?'켜짐':'꺼짐'),f:()=>{save.set.bgm=!save.set.bgm;writeSave();}},
  {t:()=>'진동: '+(save.set.vib?'켜짐':'꺼짐'),f:()=>{save.set.vib=!save.set.vib;writeSave();}},
  {t:()=>'버튼 투명도: '+['낮음','보통','높음'][save.set.alpha],f:()=>{save.set.alpha=(save.set.alpha+1)%3;writeSave();}},
  {t:()=>'조작: '+(save.set.wasd?'WASD + JKL':'방향키 + XC'),f:()=>{save.set.wasd=!save.set.wasd;writeSave();}},
  ...(DPRotate.can?[{t:()=>'화면 회전: '+(DPRotate.on?'켜짐':'꺼짐'),f:DPRotate.toggle}]:[]),
  {t:'전체화면 전환',f:()=>{try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();}catch(e){}}},
  {t:mode==='dungeon'?'청소 포기 (거실로)':'타이틀로',f:()=>{menu=null;if(mode==='dungeon')startTown(1050,3);else toTitle();}},
  {t:'데이터 초기화',f:openReset}
 ]};
}
function applyEq(){
 if(!P)return;
 const mh=hpFor(save.lv);
 P.maxHp=mh;if(P.hp>mh)P.hp=mh;
}
function openEquip(pg){
 const per=5,pages=Math.max(1,Math.ceil(save.inv.length/per));
 if(pg>=pages)pg=pages-1;
 const lines=[
  '청소도구: '+(save.eq.w?eqStr(save.eq.w):'없음'),
  '작업복: '+(save.eq.a?eqStr(save.eq.a):'없음'),
  '가방 '+save.inv.length+'/20 · 공격력 '+atkFor()+' · 최대체력 '+hpFor(save.lv),
  '아래 장비를 누르면 장착합니다.'
 ];
 const items=[];
 for(let i=pg*per;i<Math.min(save.inv.length,pg*per+per);i++){
  const it=save.inv[i];
  items.push({t:eqStr(it),f:()=>{
   const old=save.eq[it.s];
   save.eq[it.s]=it;
   save.inv.splice(save.inv.indexOf(it),1);
   if(old)save.inv.push(old);
   writeSave();applyEq();openEquip(pg);
  }});
 }
 if(pages>1)items.push({t:'다음 페이지 ('+(pg+1)+'/'+pages+')',f:()=>openEquip((pg+1)%pages)});
 if(save.inv.length)items.push({t:'가방 장비 모두 판매',f:()=>{
  let g=0;for(const it of save.inv)g+=it.v*3;
  save.gold+=g;save.inv.length=0;writeSave();
  toast('판매: +'+g+'원');openEquip(0);
 }});
 items.push({t:'뒤로',f:openPause});
 menu={title:'장비',lines,sel:0,items};
}
function openReset(){
 menu={title:'정말 초기화할까요?',lines:['레벨, 용돈, 심부름 진행이 모두 삭제됩니다.'],sel:1,items:[
  {t:'취소',f:openPause},
  {t:'초기화 후 타이틀로',f:()=>{save=defSave();writeSave();P=null;menu=null;toTitle();}}
 ]};
}
function openQuestLog(){
 const lines=[];
 for(const q of QUESTS){
  const st=qState(q);
  if(st==='act'||st==='ready')lines.push((st==='ready'?'[완료 가능] ':'[진행중] ')+q.name+' ('+qProg(q)+'/'+q.n+')');
 }
 if(!lines.length)lines.push('진행 중인 심부름이 없습니다. 거실의 가족에게 말을 걸어보세요.');
 lines.push('');
 lines.push('가진 것: 용돈 '+save.gold+' / 비타민 음료 '+save.pot+' / 에너지 음료 '+save.mpot);
 lines.push('양말 한 짝 '+save.herb+' / 500원 '+save.ore+' / 강화 본드 '+save.scroll+' / 청소도구 +'+save.wlv);
 menu={title:'심부름',lines,sel:0,items:[{t:'뒤로',f:openPause}]};
}
