'use strict';
let hudFat='',hudFatV=-1;
function drawFat(){
 if(save.fat!==hudFatV){hudFatV=save.fat;hudFat='의욕 '+save.fat+'/100';}
 let w,y;
 if(touchUI){
  if(portrait){
   let top=1e9;
   for(const k in BTN){const b=BTN[k];if(b.y-b.rr<top)top=b.y-b.rr;}
   w=Math.min(LW-24,260);y=Math.min(LH-14,Math.round((top-OY)/(S*PXK))-16);
  }else{w=Math.min(150,LW-120);y=LH-14;}
 }
 else{
  const n=save.cls?7:5,ew=n*28+(n-1)*4+10;
  w=LW<364?Math.min(ew,LW-100):ew;
  y=LH-36-8-5-14;
 }
 const x=(LW-w)>>1,f=clamp(save.fat/100,0,1);
 if(f>0.5)pbar(x,y,w,10,f,'#4fc24a','#8ff08a','#2e8a34');
 else if(f>0.2)pbar(x,y,w,10,f,'#e0c34a','#fff0a0','#8a7420');
 else pbar(x,y,w,10,f,'#d84a4a','#ff8a8a','#8a2a2a');
 ptx(hudFat,x+(w>>1),y+8,'#ffffff','center',1,false,true);
}
let hudHp='',hudMp='',hudHpV=-1,hudMpV=-1,hudQ=[],hudQT=-99,hudGold='',hudGoldV=-1;
function drawHUDPx(){
 const hpv=Math.ceil(P.hp),mpv=Math.floor(P.mp);
 if(hpv!==hudHpV){hudHpV=hpv;hudHp=hpv+'/'+P.maxHp;}
 if(mpv!==hudMpV){hudMpV=mpv;hudMp=mpv+'/'+P.maxMp;}
 nrect('#2b1d1a',5,4,172,54);
 lx.globalAlpha=0.82;nrect('#4a2a1e',6,5,170,52);lx.globalAlpha=1;
 pdisc(28,30,17,'#2b1d1a',1);
 pdisc(28,30,15,'#ffe0b8',1);
 pdisc(28,30,13,'#e8583a',1);
 pdisc(26,26,6,'#ff8a5a',1);
 ptx('Lv',28,27,'#ffffff','center',1,false,false);
 ptx(String(save.lv),28,39,'#ffffff','center',1,false,false);
 pbar(52,10,118,11,P.hp/P.maxHp,'#d84a4a','#ff8a8a','#8a2a2a');
 pbar(52,26,118,9,P.mp/P.maxMp,'#3f86e0','#8ac0ff','#254f8a');
 pbar(52,40,118,4,save.lv>=20?1:save.exp/expNeed(save.lv),'#e0c34a','#fff0a0','#8a7420');
 ptx(hudHp,56,19,'#ffffff','left',1,false,true);
 ptx(hudMp,56,34,'#ffffff','left',1,false,true);
 if(!touchUI)drawPcBar();
 if(mode==='town')ptx(FLOORS[TF-1],LW>>1,LW<440?70:16,'#e8dcff','center',1,true,true);
 if(save.gold!==hudGoldV){hudGoldV=save.gold;hudGold=save.gold+' 원';}
 ptx(hudGold,LW-8,52,'#ffe27a','right',1,false,true);
 if(mode==='town'){fatTick();drawFat();}
 const pbx=LW-30,qbx=LW-60;
 uiRects.push({x:pbx*PXK,y:5*PXK,w:26*PXK,h:26*PXK,f:openPause});
 uiRects.push({x:qbx*PXK,y:5*PXK,w:26*PXK,h:26*PXK,f:openQuestLog_});
 for(const bx of[pbx,qbx]){
  nrect('#2b1d1a',bx,5,26,26);nrect('#ffd24a',bx+1,6,24,24);nrect('#8a4a2a',bx+2,7,22,22);
 }
 lx.fillStyle='#ffffff';
 lx.fillRect(pbx+8,12,3,12);lx.fillRect(pbx+15,12,3,12);
 lx.fillRect(qbx+12,11,3,10);lx.fillRect(qbx+12,23,3,3);
 if(time-hudQT>=10||time<hudQT){
  hudQT=time;hudQ.length=0;
  for(const q of QUESTS){
   const st=qState(q);
   if(st!=='act'&&st!=='ready')continue;
   hudQ.push({s:(st==='ready'?'✔ ':'• ')+q.name+' '+qProg(q)+'/'+q.n,c:st==='ready'?'#7fe0ff':'#ffffff'});
  }
 }
 let qy=70;
 for(let i=0;i<hudQ.length;i++){ptx(hudQ[i].s,8,qy,hudQ[i].c,'left',1,false,true);qy+=13;}
 if(mode==='dungeon'&&D&&D.boss&&!D.boss.dying&&D.boss.st!=='dead'){
  const w=Math.min(280,LW-150),x=(LW-w)>>1;
  ptx(D.boss.t.n,LW>>1,16,'#ffd0d0','center',1,true,true);
  pbar(x,22,w,8,D.boss.hp/D.boss.maxHp,'#c83a3a','#ff8a8a','#7a1e1e');
 }
 if(combo>1){
  const ck=comboT>100?4:3;
  ptx(String(combo),LW-10,126,'#ffd45a','right',ck,true,true);
  ptx('연속 청소',LW-10,138,'#ffffff','right',1,false,true);
 }
 if(banner){
  const a=Math.round(clamp(Math.min(banner.life,banner.max-banner.life)/16,0,1)*4)/4;
  lx.globalAlpha=a;
  ptx(banner.text,LW>>1,112,'#fff0b0','center',3,true,true);
  ptx(banner.sub,LW>>1,134,'#ffffff','center',1,true,true);
  lx.globalAlpha=1;
 }
 for(let i=0;i<toasts.length;i++){
  const t=toasts[i];
  lx.globalAlpha=t.life<20?0.5:1;
  ptx(t.s,LW>>1,160+i*14,'#ffffff','center',1,false,true);
  lx.globalAlpha=1;
 }
 if(mode==='dungeon'&&D)drawMini();
 if(mode==='dungeon'&&D&&D.cleared&&!D.win)drawGoArrows();
 if(P&&P.rage>0)ptx('격노 '+Math.ceil(P.rage/60)+'s',LW>>1,LH-50,'#ff9a5a','center',1,false,true);
}
