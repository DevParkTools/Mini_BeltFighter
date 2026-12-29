'use strict';
function cellHit(x,y,w,h,f){uiRects.push({x:x*PXK,y:y*PXK,w:w*PXK,h:h*PXK,f});}

function invEquipSel(it){
 const old=save.eq[it.s];
 save.eq[it.s]=it;
 save.inv.splice(save.inv.indexOf(it),1);
 if(old)save.inv.push(old);
 writeSave();applyEq();invUI.sel=-1;sfx.up();
}
function invSell(it){
 save.gold+=it.v*3;
 save.inv.splice(save.inv.indexOf(it),1);
 writeSave();invUI.sel=-1;sfx.coin();
}
function drawInv(){
 applyHeroLook();
 dimAll(0.62);
 fullHit(()=>{});
 const pw=Math.min(LW-8,340),ph=Math.min(LH-8,312),px=(LW-pw)>>1,py=(LH-ph)>>1;
 pPanel(px,py,pw,ph);
 ptx('내 가방',px+10,py+17,'#ffffff','left',1,true,true);
 uiBtn(px+pw-46,py+5,38,16,'닫기',()=>{sfx.ui();invUI=null;openPause();},false);
 uiBtn(px+pw-112,py+5,62,16,'일괄판매',()=>{
  let g=0;for(const it of save.inv)g+=it.v*3;
  if(g>0){save.gold+=g;save.inv.length=0;writeSave();invUI.sel=-1;sfx.coin();toast('판매: +'+g+'원');}
 },false);
 const ey=py+26,s=32;
 const slots=[['w',px+10,'도구'],['a',px+10+s+8,'작업복']];
 for(const sl of slots){
  const it=save.eq[sl[0]],x=sl[1];
  if(it)iconPx(it,x,ey,s);
  else{nrect('#2b1d1a',x,ey,s,s);nrect('#a8603a',x+1,ey+1,s-2,s-2);nrect('#5a3426',x+2,ey+2,s-4,s-4);ptx(sl[2],x+(s>>1),ey+(s>>1)+4,'#ffd9a0','center',1,false,false);}
  if(invUI.sel===(sl[0]==='w'?-2:-3)){lx.fillStyle='#ffe27a';lx.fillRect(x-2,ey-2,s+4,1);lx.fillRect(x-2,ey+s+1,s+4,1);lx.fillRect(x-2,ey-2,1,s+4);lx.fillRect(x+s+1,ey-2,1,s+4);}
  if(it)cellHit(x,ey,s,s,()=>{sfx.ui();invUI.sel=sl[0]==='w'?-2:-3;});
  ptx(sl[2],x+(s>>1),ey+s+11,'#9fb0e8','center',1,false,true);
 }
 const sx=px+10+(s+8)*2+6;
 ptx('공격력 '+atkFor(),sx,ey+10,'#ffd2a0','left',1,false,true);
 ptx('체력 '+hpFor(save.lv),sx,ey+24,'#ffa0a8','left',1,false,true);
 ptx('가방 '+save.inv.length+'/20',sx,ey+38,'#ffe0b8','left',1,false,true);
 if(pw>=300){
  nrect('#2b1d1a',px+pw-62,ey-2,52,50);nrect('#a8603a',px+pw-61,ey-1,50,48);nrect('#fff0d0',px+pw-60,ey,48,46);
  lx.save();lx.beginPath();lx.rect(px+pw-60,ey,48,46);lx.clip();
  const sv=HERO.c1;HERO.c1=['#e8583a','#2f9ad1','#d1a02f'][save.eq.a?save.eq.a.g:0];
  drawPortraitPx(HERO,px+pw-36,ey+22);HERO.c1=sv;
  lx.restore();
 }
 const gx=px+10,gy=py+96,cs=30,gp=3,cols=5;
 for(let i=0;i<20;i++){
  const x=gx+(i%cols)*(cs+gp),y=gy+Math.floor(i/cols)*(cs+gp),it=save.inv[i];
  if(it)iconPx(it,x,y,cs);
  else{nrect('#2b1d1a',x,y,cs,cs);nrect('#6a3c28',x+1,y+1,cs-2,cs-2);nrect('#4a2a1e',x+2,y+2,cs-4,cs-4);}
  if(invUI.sel===i){lx.fillStyle='#ffe27a';lx.fillRect(x-1,y-1,cs+2,1);lx.fillRect(x-1,y+cs,cs+2,1);lx.fillRect(x-1,y-1,1,cs+2);lx.fillRect(x+cs,y-1,1,cs+2);}
  if(it)cellHit(x,y,cs,cs,()=>{sfx.ui();invUI.sel=i;});
 }
 const gw=cols*(cs+gp)-gp;
 const wide=pw>=300;
 const dx=wide?gx+gw+10:gx,dy=wide?gy:gy+4*(cs+gp)+2,dw=wide?pw-20-gw-10:pw-20,dh=wide?4*(cs+gp)-gp:py+ph-dy-6;
 nrect('#2b1d1a',dx,dy,dw,dh);nrect('#a8603a',dx+1,dy+1,dw-2,dh-2);nrect('#4a2a1e',dx+2,dy+2,dw-4,dh-4);
 let it=null,eqd=false;
 if(invUI.sel>=0)it=save.inv[invUI.sel]||null;
 else if(invUI.sel===-2){it=save.eq.w;eqd=true;}
 else if(invUI.sel===-3){it=save.eq.a;eqd=true;}
 if(!it){
  ptx('아이템을 선택하세요',dx+(dw>>1),dy+(dh>>1)+3,'#ffd9a0','center',1,false,false);
  uiPrimary=()=>{invUI=null;openPause();};
  return;
 }
 ptx(it.n,dx+6,dy+14,GCOL[it.g],'left',1,false,true);
 ptx('['+GN[it.g]+'] '+(it.s==='w'?'공격력 +':'체력 +')+it.v,dx+6,dy+28,'#ffffff','left',1,false,true);
 if(!eqd){
  const cur=save.eq[it.s],df=it.v-(cur?cur.v:0);
  ptx('장착 중 대비 '+(df>=0?'+':'')+df,dx+6,dy+42,df>=0?'#7dff8a':'#ff7a7a','left',1,false,true);
  const by=dy+dh-22;
  const eqf=()=>{sfx.ui();invEquipSel(it);};
  uiBtn(dx+4,by,(dw>>1)-6,18,'장착',eqf,true);
  uiBtn(dx+(dw>>1),by,(dw>>1)-4,18,'판매 '+it.v*3+'원',()=>invSell(it),false);
  uiPrimary=eqf;
 }else{
  const by=dy+dh-22;
  uiBtn(dx+4,by,dw-8,18,'해제',()=>{
   if(save.inv.length>=20){toast('가방이 가득 찼습니다');return;}
   save.inv.push(it);save.eq[it.s]=null;writeSave();applyEq();invUI.sel=-1;sfx.ui();
  },false);
  uiPrimary=()=>{invUI=null;openPause();};
 }
}

function drawShop(){
 dimAll(0.62);
 fullHit(()=>{});
 const n=shopUI.n,its=shopItems(n);
 if(shopUI.sel>=its.length)shopUI.sel=0;
 const pw=Math.min(LW-8,310),ph=Math.min(LH-8,230),px=(LW-pw)>>1,py=(LH-ph)>>1;
 pPanel(px,py,pw,ph);
 ptx(n.n+'의 가게',px+10,py+17,'#ffffff','left',1,true,true);
 ptx(save.gold+' 원',px+pw-56,py+17,'#ffe27a','right',1,false,true);
 uiBtn(px+pw-46,py+5,38,16,'닫기',()=>{sfx.ui();shopUI=null;},false);
 const wide=pw>=300,lx0=px+10,ly0=py+28,lw=wide?112:pw-20,rh=30;
 for(let i=0;i<its.length;i++){
  const y=ly0+i*(rh+2),sel=i===shopUI.sel;
  nrect('#2b1d1a',lx0,y,lw,rh);nrect(sel?'#ffe27a':'#a8603a',lx0+1,y+1,lw-2,rh-2);nrect(sel?'#e8583a':'#5a3426',lx0+2,y+2,lw-4,rh-4);
  iconShop(its[i].ic,lx0+3,y+3,rh-6);
  ptx(its[i].nm,lx0+rh+2,y+(rh>>1)+4,'#ffffff','left',1,false,false);
  cellHit(lx0,y,lw,rh,()=>{sfx.ui();shopUI.sel=i;});
 }
 const it=its[shopUI.sel];
 const dx=wide?lx0+lw+8:lx0,dy=wide?ly0:ly0+its.length*(rh+2)+4,dw=wide?pw-20-lw-8:pw-20,dh=wide?ph-28-24:py+ph-dy-24;
 nrect('#2b1d1a',dx,dy,dw,dh);nrect('#a8603a',dx+1,dy+1,dw-2,dh-2);nrect('#4a2a1e',dx+2,dy+2,dw-4,dh-4);
 ptx(it.nm,dx+6,dy+15,'#ffe27a','left',1,false,true);
 for(let i=0;i<it.d.length;i++)ptx(it.d[i],dx+6,dy+30+i*13,'#ffffff','left',1,false,true);
 const nb=it.b.length,bw=Math.floor((dw-8-(nb-1)*4)/nb),by=dy+dh-22;
 for(let i=0;i<nb;i++){const f=it.b[i].f;uiBtn(dx+4+i*(bw+4),by,bw,18,it.b[i].t,()=>{sfx.ui();f();},i===0);}
 uiPrimary=()=>{it.b[0].f();};
 if(shopUI.mt>0){shopUI.mt--;ptx(shopUI.msg,px+(pw>>1),py+ph-8,'#9fe0ff','center',1,false,true);}
}
function applyHeroLook(){
 const c=save.cls||0;
 HERO.scarf=['#d63a3a','#3ad6ff','#ff7a2a','#e8d070'][c];
 HERO.hair=['#3a2a66','#2a3a8a','#8a1a1a','#4a4a60'][c];
 HERO.cape=['','#2a4aa0','#8a2a1a','#4a5068'][c]||undefined;
}
