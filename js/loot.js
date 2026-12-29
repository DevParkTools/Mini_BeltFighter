'use strict';
function makeEq(gf){
 const id=D?D.def.id:1,boss=D&&D.boss;
 const r=Math.random()/(D?DIFF[D.dif].dr:1),g=gf!==undefined?gf:(r<(boss?0.3:0.04)?2:(r<(boss?0.8:0.22)?1:0));
 const s=Math.random()<0.5?'w':'a';
 const base=s==='w'?(6+id*7):(30+id*35);
 const v=Math.round((base+rndi(0,Math.round(base*0.4)))*(1+g*0.55));
 return {s,g,n:GPRE[g]+(s==='w'?WNAME[id-1]:ANAME[id-1]),v};
}
function loot(e){
 if(e.boss){drop('eq',e.x,e.y,makeEq());drop('eq',e.x,e.y,makeEq());}
 else if(Math.random()<0.07*(D?DIFF[D.dif].dr:1))drop('eq',e.x,e.y,makeEq());
 const t=e.t,n=e.boss?10:rndi(1,2),g=Math.round(rndi(t.gold[0],t.gold[1])*(D?DIFF[D.dif].rw:1));
 for(let i=0;i<n;i++)drop('gold',e.x,e.y,Math.max(1,Math.round(g/n)));
 if(e.boss){for(let i=0;i<2;i++){drop('herb',e.x,e.y,1);drop('ore',e.x,e.y,1);}}
 else{
  if(Math.random()<0.22)drop('herb',e.x,e.y,1);
  if(Math.random()<0.16)drop('ore',e.x,e.y,1);
  if(Math.random()<0.07)drop('pot',e.x,e.y,1);
 }
}
function pickup(d){
 sfx.coin();
 if(d.k==='eq'){
  const it=d.amt;
  if(save.inv.length>=20){const g=it.v*2;save.gold+=g;txt(P.x,P.y,80,'가방 가득: +'+g+'원','#ffe27a',15);return;}
  save.inv.push(it);writeSave();if(D)D.items.push(it);
  txt(P.x,P.y,80,it.n,GCOL[it.g],15);
  return;
 }
 if(d.k==='gold'){save.gold+=d.amt;if(D)D.gold+=d.amt;txt(P.x,P.y,80,'+'+d.amt+'원','#ffe27a',15);}
 else if(d.k==='herb'){save.herb++;txt(P.x,P.y,80,'양말 한 짝 +1','#9cf27a',15);questItemCheck();}
 else if(d.k==='ore'){save.ore++;txt(P.x,P.y,80,'500원 +1','#a9c7ff',15);questItemCheck();}
 else if(d.k==='pot'){save.pot++;txt(P.x,P.y,80,'비타민 음료 +1','#ff9aa8',15);}
}
function usePot(){
 const p=P;
 if(p.pcd>0||p.st==='dead')return;
 if(save.pot<=0){toast('비타민 음료가 없습니다');return;}
 if(p.hp>=p.maxHp){toast('체력이 가득 찼습니다');return;}
 save.pot--;p.pcd=45;
 const h=Math.round(p.maxHp*0.45);
 p.hp=Math.min(p.maxHp,p.hp+h);
 txt(p.x,p.y,80,'+'+h,'#7dff8a',18);sfx.up();
}
function useMpot(){
 const p=P;
 if(p.mcd>0||p.st==='dead')return;
 if(save.mpot<=0){toast('에너지 음료가 없습니다');return;}
 if(p.mp>=p.maxMp){toast('깡이 가득 찼습니다');return;}
 save.mpot--;p.mcd=45;
 const h=Math.round(p.maxMp*0.5);
 p.mp=Math.min(p.maxMp,p.mp+h);
 txt(p.x,p.y,80,'+'+h,'#7ab8ff',18);sfx.up();
}
