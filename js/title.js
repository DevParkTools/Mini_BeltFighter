'use strict';
let tFl=0,tLast=-1,tFx=[];
function tBeam(x0,y0,x1,y1,w,life,c,core){tFx.push({x0,y0,x1,y1,w,life,max:life,c,core:core||'#ffffff'});}
function drawTFx(){
 for(let i=tFx.length-1;i>=0;i--){
  const q=tFx[i];q.life--;
  if(q.life<=0){tFx.splice(i,1);continue;}
  const u=1-q.life/q.max,head=Math.min(1,u*3.5),tail=Math.max(0,(u-0.25)*1.3);
  const ex=q.x0+(q.x1-q.x0)*head,ey=q.y0+(q.y1-q.y0)*head,sx=q.x0+(q.x1-q.x0)*tail,sy=q.y0+(q.y1-q.y0)*tail;
  const n=Math.round(Math.max(Math.abs(ex-sx),Math.abs(ey-sy)));
  if(n<2)continue;
  lx.globalAlpha=Math.round(clamp(q.life/q.max*1.6,0,1)*4)/4;
  for(let k=0;k<=n;k++){
   const t=k/n,wv=Math.max(1,Math.round(q.w*Math.sin(Math.PI*Math.min(1,t*0.9+0.1))*(1-u*0.5))),h=wv>>1;
   const px=Math.round(sx+(ex-sx)*t),py=Math.round(sy+(ey-sy)*t),cw=Math.max(1,wv>>1);
   lx.fillStyle=q.c;lx.fillRect(px-h,py-h,wv,wv);
   lx.fillStyle=q.core;lx.fillRect(px-(cw>>1),py-(cw>>1),cw,cw);
  }
 }
 lx.globalAlpha=1;
}
const RIFT_J=[0,14,-9,18,-15,11,-19,7,17,-12,14,-8,10,-5,0],RIFT_M=[1.35,1,0.45],RIFT_C=['#5a2ab8','#b48cff','#f4ecff'];
const violet=(X,Y,fs)=>{const g=ctx.createLinearGradient(0,Y-fs*0.85,0,Y+fs*0.12);g.addColorStop(0,'#ffffff');g.addColorStop(0.55,'#d9c4ff');g.addColorStop(1,'#7a4ce0');return g;};
function titleRift(x,top,bot,w){
 const cy=(top+bot)>>1;
 for(let k=6;k>0;k--)pdisc(x,cy,k*24,'#8a4cff',0.05);
 for(let k=0;k<3;k++)for(let y=top;y<bot;y++){
  const t=(y-top)/(bot-top),f=t*14,i=Math.min(13,f|0),cx=Math.round(x+lerp(RIFT_J[i],RIFT_J[i+1],f-i)),hw=Math.round((Math.sin(t*Math.PI)*w+1)*RIFT_M[k]);
  bf(RIFT_C[k],cx-hw,y,hw*2,1);
 }
 for(let i=0;i<34;i++){
  lx.globalAlpha=0.7;
  bf(i%3?'#c9a8ff':'#ffffff',Math.round(x+Math.sin(i*2.7)*70),Math.round(bot-(time*0.6+i*29)%(bot-top+40)),2,2);
 }
 lx.globalAlpha=1;
}

function titleLogo(x,y,al,two){
 if(two){
  ptx('돼지우리',x,y,'#ff9ec4',al,3,true,3);
  ptx('내 방',x,y+38,'#ffe14a',al,3,true,3);
 }else ptx('돼지우리 내 방',x,y,'#ffe14a',al,3,true,3);
}
function titleContinue(){
 if(slotBest<0)return;
 sfx.ui();ensureAudio();pickSlot(slotBest);P=null;startTown(110);
}
function titleOpenSlots(){sfx.ui();ensureAudio();refreshSlots();titleSlots=true;tFl=1;}
function titleNew(){
 if(slotEmpty<0){titleOpenSlots();return;}
 sfx.ui();ensureAudio();pickSlot(slotEmpty);newGame();
}
function titleVersus(){sfx.ui();ensureAudio();mp.open();}
function titleSet(){sfx.ui();ensureAudio();DPSettings.open();}
function titleRotate(){sfx.ui();ensureAudio();DPRotate.toggle();}
function titleHero(x,y,sc){
 const po=rpo();po.bob=Math.sin(time*0.09)*1.1;po.a1=0.6;
 HERO.wc=WCOL[Math.min(3,Math.floor(save.wlv/3))];
 const sv=camLO;camLO=0;
 drawHumanPxAt(x,y,sc,HERO,po);
 camLO=sv;
}
function drawTitle(){
 applyHeroLook();
 const narrow=LW<400,cx=LW>>1,has=slotBest>=0;
 if(titleSlots){
  titleScene(cx,40);
  lx.globalAlpha=0.7;bf('#4a2a1e',0,0,LW,LH);lx.globalAlpha=1;
  titleLogo(cx,narrow?40:58,'center',narrow);
  drawSlots();
 }else if(narrow){
  titleScene(cx,110);
  
  const bw=Math.min(180,LW-40),x=(LW-bw)>>1;
  if(has){uiBtn(x,244,bw,28,'이어하기',titleContinue,true);ptx(slotLabel,cx,LH-5,'#ffffff','center',1,false,true);}
  uiBtn(x,has?278:261,(bw>>1)-3,28,'새 게임',titleNew,!has);
  uiBtn(x+(bw>>1)+3,has?278:261,(bw>>1)-3,28,'남매 대결',titleVersus,true);
  const tw=DPRotate.can?Math.floor((bw-8)*.29):(bw>>1)-3,ty=has?312:295;
  uiBtn(x,ty,tw,28,'저장',titleOpenSlots,false);
  if(DPRotate.can)uiBtn(x+tw+4,ty,bw-tw*2-8,28,'화면 회전',titleRotate,false);
  uiBtn(x+bw-tw,ty,tw,28,'설정',titleSet,false);
  uiPrimary=has?titleContinue:titleNew;
 }else{
  const hx=Math.round(LW*0.66);
  titleScene(Math.round(LW*0.82),22);
  
  
  if(has){uiBtn(40,150,180,34,'이어하기',titleContinue,true);ptx(slotLabel,40,292,'#ffffff','left',1,false,true);}
  uiBtn(40,has?192:150,87,34,'새 게임',titleNew,!has);
  uiBtn(133,has?192:150,87,34,'남매 대결',titleVersus,true);
  const ty=has?234:192;
  uiBtn(40,ty,DPRotate.can?54:87,34,'저장',titleOpenSlots,false);
  if(DPRotate.can)uiBtn(98,ty,64,34,'화면 회전',titleRotate,false);
  uiBtn(DPRotate.can?166:133,ty,DPRotate.can?54:87,34,'설정',titleSet,false);
  uiPrimary=has?titleContinue:titleNew;
 }
 drawTFx();
 if(tFl>0){lx.globalAlpha=Math.min(1,tFl);lx.fillStyle='#ffffff';lx.fillRect(0,0,LW,LH);lx.globalAlpha=1;tFl=Math.max(0,tFl-0.05);}
}
