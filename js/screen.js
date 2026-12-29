'use strict';
let W=1,H=1,DPR=1,S=1,OX=0,OY=0,VW=960,portrait=false,KU=1;
let touchUI=('ontouchstart' in window)||(navigator.maxTouchPoints>0);
const skyG={};
const BTN={talk:{r:34},s3:{r:28},s4:{r:28},atk:{r:58},jump:{r:36},dash:{r:36},sk:{r:40},pot:{r:24},mpot:{r:24}};
const OFS={talk:[-280,-60],s3:[-192,-238],s4:[-276,-188],atk:[-86,-92],jump:[-196,-52],dash:[-180,-144],sk:[-78,-212]};
let swp=null;
const stk={on:false,id:-1,cx:0,cy:0,x:0,y:0,kx:0,ky:0,rad:55,dx:80,dy:300};
const keys={};
const buf={talk:0,atk:0,jump:0,dash:0,s0:0,s1:0,s2:0,s3:0,s4:0,pot:0,mpot:0};
const MV={x:0,y:0};
let uiRects=[],uiPrimary=null;
const uiNum=[];

let mode='title',dlg=null,menu=null,D=null,P=null,res=null;
let time=0,hitstop=0,shake=0,camX=0,combo=0,comboT=0,ATKN=0;
let E=[],PR=[],PT=[],TX=[],DR=[],toasts=[],banner=null;
const DL=[];
let curFlash=false;

function safeInset(){
 const d=document.createElement('div');
 d.style.cssText='position:fixed;left:0;top:0;width:0;height:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);visibility:hidden';
 document.body.appendChild(d);
 const cs=getComputedStyle(d),r={t:parseFloat(cs.paddingTop)||0,r:parseFloat(cs.paddingRight)||0,b:parseFloat(cs.paddingBottom)||0,l:parseFloat(cs.paddingLeft)||0};
 d.remove();
 return r;
}
function layout(){
 DPR=DPQuality.ratio;
 W=window.innerWidth;H=window.innerHeight;
 cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
 cv.style.width=W+'px';cv.style.height=H+'px';
 portrait=H>W*1.05;
 let kP=0;
 if(portrait){const wp=W*DPR;kP=Math.max(2,Math.round(wp/300));VW=Math.floor(wp/kP)*PXK;}
 else VW=clamp(Math.round(VH*W/H/8)*8,880,1120);
 let tot;
 if(portrait)tot=kP/DPR;
 else{
  tot=Math.min(W/VW,H/VH)*PXK;
  const tD=tot*DPR,fl=Math.floor(tD);
  if(fl>=1&&fl/tD>0.84)tot=fl/DPR;
 }
 S=tot/PXK;
 OX=Math.floor((W-VW*S)/2*DPR)/DPR;
 OY=Math.floor(((portrait?Math.max(safeInset().t,(H*0.7-VH*S)/2):(H-VH*S)/2))*DPR)/DPR;
 initLO();
 KU=clamp(portrait?W/470:H/390,0.62,1.25)*OPT.bsz;
 const SF=safeInset();
 const ax=W-16*KU-SF.r,ay=H-16*KU-SF.b;
 for(const k in OFS){const b=BTN[k];b.x=ax+OFS[k][0]*KU;b.y=ay+OFS[k][1]*KU;b.rr=b.r*KU;b.down=-1;}
 stk.rad=55*KU;
 stk.dx=stk.rad+24*KU+SF.l;stk.dy=H-stk.rad-24*KU-SF.b;
 BTN.pot.x=stk.dx-34*KU;BTN.pot.y=stk.dy-stk.rad-52*KU;BTN.pot.rr=BTN.pot.r*KU;BTN.pot.down=-1;
 BTN.mpot.x=stk.dx+40*KU;BTN.mpot.y=stk.dy-stk.rad-52*KU;BTN.mpot.rr=BTN.mpot.r*KU;BTN.mpot.down=-1;
 if(OPT.left){for(const k in BTN)BTN[k].x=W-BTN[k].x;stk.dx=W-stk.dx;}
}
