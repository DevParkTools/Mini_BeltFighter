'use strict';
function toTitle(){refreshSlots();titleSlots=false;mode='title';D=null;dlg=null;menu=null;res=null;E=[];PR=[];PT=[];TX=[];DR=[];}
function showResult(){
 mode='result';
 save.clear[D.def.id]=true;
 save.gold+=bonusOf();
 writeSave();
 const sec=Math.floor(D.frames/60);
 const sc=100-D.hit*5-Math.max(0,sec-60*D.def.rooms.length)/5+Math.min(10,D.mc/4);
 const rk=sc>=88?'S':(sc>=72?'A':(sc>=52?'B':'C'));
 res={rank:rk,rc:{S:'#ffd45a',A:'#ff9a5a',B:'#7fe0ff',C:'#c8c8d0'}[rk],lines:[D.def.name+' 끝!','치운 쓰레기: '+D.kills+' / 최대 콤보: '+D.mc,'획득 경험치: '+D.exp,'획득 용돈: '+D.gold+' + 보너스 '+bonusOf(),'끝 시간: '+Math.floor(sec/60)+'분 '+(sec%60)+'초 / 피격: '+D.hit+'회']};
 res.items=D.items.slice();res.opened=false;res.chest=null;res.dif=D.dif;
 save.cd[D.def.id]=Math.max(save.cd[D.def.id]||0,D.dif+1);
 sfx.clear();
}
function showOver(){if(VS){vsRevive();return;}mode='over';}
function returnTown(penalty){
 if(penalty)save.gold=Math.floor(save.gold*0.9);
 startTown(1050,3);
}
