'use strict';
let camLO=0;
const FNT9='Jua,'+FONT;
const FNT11='"Black Han Sans",'+FONT;
function lxp(x){return Math.round(x/PXK)-camLO;}
function lyp(y){return Math.round(y/PXK);}

const TXQ=[];
function ptx(s,x,y,col,al,k,big,out){
 lx.font=(big?'13px ':'11.5px ')+(big?FNT11:FNT9);
 TXQ.push(s,x,y,col,al,k,big,out);
}
function flushTX(){
 const q=TXQ,n=q.length;
 if(!n)return;
 const sc=PXK*S,oy=titleOY(),u=1/DPR;
 ctx.save();
 ctx.setTransform(DPR,0,0,DPR,0,0);
 ctx.textBaseline='alphabetic';
 ctx.lineJoin='round';
 ctx.lineWidth=Math.max(2*u,Math.round(2*sc*DPR*0.8)*u);
 ctx.strokeStyle='#2b1d1a';
 for(let i=0;i<n;i+=8){
  const big=q[i+6],k=q[i+5]||1;
  const fs=Math.round((big?13:11.5)*k*sc*DPR)*u;
  ctx.font=fs+'px '+(big?FNT11:FNT9);
  const al=q[i+4];
  ctx.textAlign=al==='center'?'center':(al==='right'?'right':'left');
  const X=Math.round((OX+q[i+1]*sc)*DPR)*u,Y=Math.round((oy+q[i+2]*sc)*DPR)*u;
  const ow=q[i+7],fn=typeof q[i+3]==='function';
  if(ow!==false){
   if(typeof ow==='number'){const lw0=ctx.lineWidth;ctx.lineWidth=Math.max(lw0,ow*sc*DPR*u);ctx.strokeText(q[i],X,Y);ctx.lineWidth=lw0;}
   else ctx.strokeText(q[i],X,Y);
  }
  ctx.fillStyle=fn?q[i+3](X,Y,fs):q[i+3];
  if(fn){ctx.shadowColor='rgba(255,110,30,0.75)';ctx.shadowBlur=fs*0.3;}
  ctx.fillText(q[i],X,Y);
  if(fn){ctx.shadowBlur=0;ctx.shadowColor='transparent';}
 }
 ctx.restore();
 q.length=0;
}
function blitLO(){
 ctx.imageSmoothingEnabled=true;
 ctx.drawImage(lx===lx2?LO2:LO,0,0,LW*KR,LH*KR,OX,titleOY(),LW*PXK*S,LH*PXK*S);
 flushTX();
 if(lx===lx1){
  lx=lx2;
  lx.setTransform(KR,0,0,KR,0,0);
  lx.globalAlpha=1;
  lx.clearRect(0,0,LW,LH);
 }
}
