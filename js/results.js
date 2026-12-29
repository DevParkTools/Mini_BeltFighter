'use strict';
function drawResult(){
 dimAll(0.65);
 fullHit(()=>{});
 const pw=Math.min(LW-16,330),ph=Math.min(LH-10,236),px=(LW-pw)>>1,py=(LH-ph)>>1;
 pPanel(px,py,pw,ph);
 ptx('청소 끝!',px+14,py+28,'#ffe27a','left',2,true,true);
 ptx(DIFF[res.dif].n,px+14,py+42,'#9fe0ff','left',1,false,true);
 nrect('#2b1d1a',px+pw-52,py+10,40,40);nrect(res.rc,px+pw-51,py+11,38,38);nrect('#5a3426',px+pw-49,py+13,34,34);
 ptx(res.rank,px+pw-32,py+43,res.rc,'center',3,true,true);
 for(let i=0;i<res.lines.length;i++)ptx(res.lines[i],px+14,py+60+i*14,'#ffffff','left',1,false,true);
 const y0=py+60+res.lines.length*14+4;
 ptx('획득 장비',px+14,y0+8,'#ffe0b8','left',1,false,true);
 const per=Math.floor((pw-28)/25);
 for(let i=0;i<res.items.length&&i<per;i++)iconPx(res.items[i],px+14+i*25,y0+12,22);
 if(res.items.length>per)ptx('+'+(res.items.length-per),px+14+per*25,y0+28,'#ffffff','left',1,false,true);
 if(!res.items.length)ptx('없음',px+14,y0+26,'#ffd9a0','left',1,false,true);
 if(res.chest)ptx('상자: '+res.chest.n+' ('+GN[res.chest.g]+')',px+14,y0+46,GCOL[res.chest.g],'left',1,false,true);
 const bw=Math.floor((pw-20-8)/3),by=py+ph-30;
 uiBtn(px+10,by,bw,22,res.opened?'열림':LW<300?'상자':'보상 상자',()=>{sfx.ui();openChest();},!res.opened);
 uiBtn(px+14+bw,by,bw,22,LW<300?'재도전':'다시 도전',()=>{sfx.ui();retryD();},false);
 const f=()=>{sfx.ui();startTown(1050,3);};
 uiBtn(px+18+bw*2,by,bw,22,'거실로',f,res.opened);
 uiPrimary=res.opened?f:()=>{sfx.ui();openChest();};
}

function drawOver(){
 dimAll(0.7);
 fullHit(()=>{});
 const ty=Math.round(LH*0.3);
 ptx('청소 포기…',LW>>1,ty,'#ff9a9a','center',LW<300?2:3,true,true);
 ptx('포기하면 용돈 10%는 엄마 몫입니다.',LW>>1,ty+26,'#ffffff','center',1,false,true);
 const f=()=>{sfx.ui();returnTown(true);};
 let y=ty+44;
 const hasC=D&&D.coin>0;
 if(hasC){
  const rv=()=>{sfx.ui();reviveCoin();};
  uiBtn((LW>>1)-90,y,180,28,'정신 차리고 다시 하기 (남은 '+D.coin+')',rv,true);
  y+=34;
  uiPrimary=rv;
 }
 uiBtn((LW>>1)-80,y,160,28,'거실에서 눕기',f,!hasC);
 if(!hasC)uiPrimary=f;
}

function draw(){
 TXQ.length=0;
 ctx.setTransform(DPR,0,0,DPR,0,0);
 ctx.fillStyle=mode==='title'?'#ffd34a':'#2b1d1a';ctx.fillRect(0,0,W,H);
 uiRects.length=0;uiPrimary=null;uiNum.length=0;
 camLO=Math.round(camX/PXK);
 ctx.save();
 ctx.beginPath();ctx.rect(OX,titleOY(),VW*S,VH*S);ctx.clip();
 lxBase();
 lx.globalAlpha=1;
 if(mode==='title')drawTitle();
 else{
  const sh=OPT.shake?shake/PXK:0;
  if(sh>0)lxBase(rnd(-sh,sh),rnd(-sh,sh));
  if(mode==='town')bgTown();else if(D)bgDungeon();
  worldPx();
  if(hitstop>2){lx.globalAlpha=0.14;lx.fillStyle='#fff';lx.fillRect(0,0,LW,LH);lx.globalAlpha=1;}
  if(OPT.shake)DPFX.rise(shake,7,14,(OX+lxp(P.x)*PXK*S)/W,(OY+lyp(P.y-50)*PXK*S)/H);
  DPFX.radial(ctx,cv,Math.round(OX*DPR),Math.round(titleOY()*DPR),Math.round(VW*S*DPR),Math.round(VH*S*DPR));
  lxBase();
  drawHUDPx();
 }
 uiBase=mode==='title'?0:uiRects.length;
 blitLO();
 if(dlg)drawDialog();
 if(menu)drawMenu();
 if(invUI)drawInv();
 if(shopUI)drawShop();
 if(mode==='dungeon'&&D&&D.pick)drawRift();
 if(mode==='result'&&res)drawResult();
 if(mode==='over')drawOver();
 blitLO();
 ctx.restore();
 if(portrait&&mode!=='title'){
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.fillStyle='#2b1d1a';ctx.fillRect(0,0,W,OY);ctx.fillRect(0,OY+VH*S,W,H-OY-VH*S);
  ctx.fillStyle='#ffd24a';ctx.fillRect(0,OY+VH*S,W,3);ctx.fillRect(0,OY-3,W,3);
 }
 if(!uiOverlay())uiFA=false;
 drawFocus();
 drawControls();
}
