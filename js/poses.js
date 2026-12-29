'use strict';
const PO={bob:0,lean:0,rot:0,l1:0,l2:0,a1:0.5,a2:-0.2,w:0.3,sx:1};
function rpo(){PO.bob=0;PO.lean=0;PO.rot=0;PO.l1=0;PO.l2=0;PO.a1=0.5;PO.a2=-0.2;PO.w=0.3;PO.sx=1;return PO;}
function swingAt(K,t){
 let i=1;
 while(i<K.length-1&&K[i][0]<t)i++;
 const a=K[i-1],b=K[i];
 let u=clamp((t-a[0])/(b[0]-a[0]),0,1);
 u=u*u*(3-2*u);
 SWV.a1=lerp(a[1],b[1],u);SWV.w=lerp(a[2],b[2],u);SWV.lean=lerp(a[3],b[3],u);
 SWV.l1=lerp(a[4],b[4],u);SWV.l2=lerp(a[5],b[5],u);SWV.bob=lerp(a[6],b[6],u);SWV.a2=lerp(a[7],b[7],u);
 return SWV;
}
function swingPose(po,K,t){
 const v=swingAt(K,t);
 po.a1=v.a1;po.w=v.w;po.lean=v.lean;po.l1=v.l1;po.l2=v.l2;po.bob=v.bob;po.a2=v.a2;
}
const TRB=[0.02,0.5,0.84,1];
const TRC=[['#4f9fe8','#a8e0ff','#ffffff'],['#e8862a','#ffd27a','#ffffff']];
const TRQ=new Float64Array(16);
function trailRow(y,xa,xb){lx.fillRect(xa,y,xb-xa+1,1);}
function swingTrail(p,K,from,to,heavy){
 const t=p.t;
 const head=Math.min(t,to),tail=Math.max(from,t-2.6);
 if(t<=from||tail>=head)return;
 const s=gsc(1),ox=lxp(p.x),oy=lyp(p.y-p.z);
 const n=Math.ceil((head-tail)*9);
 const fade=t>to?clamp(1-(t-to)/3.5,0,1):1;
 const col=TRC[heavy?1:0],tip=heavy?68:60,wide=heavy?34:28;
 for(let i=0;i<=n;i++){
  const f=i/n,v=swingAt(K,tail+(head-tail)*f);
  mReset(1,1,0,0);
  mS(p.dir*s,s);
  mT(0,v.bob-24);mR(v.lean);mT(6,-22);mR(-v.a1);mT(0,17);mR(-v.w);
  const inner=tip-wide*f;
  for(let k=0;k<4;k++){
   const r=inner+(tip-inner)*TRB[k];
   const x=ox+(me+mc*r)/PXK,y=oy+(mf+md*r)/PXK;
   if(i>0&&k>0){
    lx.fillStyle=col[k-1];
    lx.globalAlpha=(0.2+0.7*f)*fade;
    PN=0;pv(TRQ[8],TRQ[9]);pv(TRQ[k*2],TRQ[k*2+1]);pv(x,y);pv(TRQ[(k-1)*2],TRQ[(k-1)*2+1]);
    lx.beginPath();lx.moveTo(PX[0],PY[0]);for(let j=1;j<PN;j++)lx.lineTo(PX[j],PY[j]);lx.fill();
   }
   TRQ[8]=TRQ[k*2];TRQ[9]=TRQ[k*2+1];
   TRQ[k*2]=x;TRQ[k*2+1]=y;
  }
 }
 lx.globalAlpha=1;
}
function heroTrail(p){
 if(p.st==='atk'){const r=SWT[p.combo][0];swingTrail(p,SWK[p.combo],r[0],r[1],p.combo===2);}
 else if(p.st==='jatk'){
  for(let i=0;i<JWT.length;i++)swingTrail(p,JWK,JWT[i][0],JWT[i][1],false);
 }
}
function skillPose(p,po){
 const k=p.k,t=p.t;po.w=0;
 if(k===0){const u=easeOut(clamp(t/9,0,1));po.a1=lerp(-0.4,3.0,u);po.a2=1.2;po.l1=0.5;po.l2=-0.4;po.lean=-0.15;}
 else if(k===1){po.lean=0.5;po.l1=1.0;po.l2=-0.9;po.a1=p.sg===1?2.2:(t<6?lerp(2.6,-0.6,t/6):-0.6);po.a2=-0.8;}
 else if(k===2){
  if(p.ph===0){
   if(t<14){po.lean=0.55;po.l1=1.0;po.l2=-0.8;po.a1=-0.5;po.a2=-0.6;}
   else{po.a1=lerp(-0.3,3.0,clamp((t-14)/3,0,1));po.a2=1.5;po.lean=-0.12;po.l1=0.9;po.l2=-0.2;}
  }else{po.a1=t<6?lerp(3.0,0.1,t/6):0.1;po.a2=po.a1;po.lean=t<6?-0.3:0.45;po.l1=0.7;po.l2=-0.3;}
 }
 else if(k===3){
  if(p.ph===0){if(t<18){po.a1=-0.2;po.a2=0.1;po.lean=-0.1;po.l1=0.9;po.l2=-0.5;}else{po.a1=lerp(2.5,0.3,clamp((t-18)/4,0,1));po.a2=1.2;po.lean=0.5;po.l1=1.0;po.l2=-0.9;}}
  else{po.a1=t<4?lerp(0.3,3.0,t/4):3.0;po.a2=1.5;po.lean=-0.12;po.l1=0.9;po.l2=-0.2;}
 }
 else{
  if(p.ph===0){po.a1=1.5+Math.sin(time*0.9)*1.5;po.a2=1.3;po.lean=0.2+Math.sin(time*0.5)*0.15;po.l1=0.5;po.l2=-0.4;}
  else{po.a1=t<10?lerp(2.8,0.3,clamp((t-4)/5,0,1)):0.3;po.a2=1.5;po.lean=0.3;po.l1=0.8;po.l2=-0.3;}
 }
}
function poseP(p){
 const po=rpo();
 switch(p.st){
  case 'idle':po.bob=Math.sin(time*0.09)*1.1;po.a1=0.55+Math.sin(time*0.09)*0.06;break;
  case 'walk':{const run=mode==='town',s=Math.sin(p.walkT*(run?0.38:0.3)),leg=run?1.1:0.8;po.l1=s*leg;po.l2=-s*leg;po.a1=0.5-s*(run?0.6:0.35);po.a2=s*(run?1.1:0.6);po.bob=-Math.abs(s)*(run?3:1.6);po.lean=run?0.28:0.07;break;}
  case 'jump':po.l1=0.8;po.l2=-0.3;po.a1=1.3;po.a2=1.1;po.lean=0.05;break;
  case 'jatk':swingPose(po,JWK,p.t);break;
  case 'dash':po.lean=0.5;po.l1=1.0;po.l2=-0.9;po.a1=-0.6;po.a2=-0.8;po.w=0;break;
  case 'atk':swingPose(po,SWK[p.combo],p.t);break;
  case 'skill':skillPose(p,po);break;
  case 'hurt':po.lean=-0.3;po.a1=-0.5;po.a2=-0.9;po.l1=0.3;po.l2=-0.3;break;
  case 'air':po.lean=-0.55;po.a1=-1.1;po.a2=-1.2;po.l1=0.5;po.l2=-0.6;break;
  case 'down':case 'dead':po.rot=-Math.PI/2;po.a1=0.2;po.a2=0.2;break;
  case 'getup':po.lean=0.5;po.l1=0.6;po.l2=-0.4;po.a1=0.8;break;
 }
 return po;
}
function bossPose(e,po){
 const s=e.stT;
 po.w=0;
 switch(e.am){
  case 'swing':po.a1=s<24?lerp(0.5,3.0,s/24):lerp(3.0,0.2,clamp((s-24)/5,0,1));po.lean=s<24?-0.15:0.3;break;
  case 'slam':po.a1=s<46?lerp(0.5,3.1,clamp(s/40,0,1)):lerp(3.1,0.1,clamp((s-46)/4,0,1));po.a2=po.a1;po.lean=s<46?-0.2:0.4;break;
  case 'charge':
   if(s<34){po.lean=-0.2;po.a1=2.0;}
   else{po.lean=0.5;po.a1=-0.2;po.l1=Math.sin(time*0.6)*0.9;po.l2=-po.l1;}
   break;
  case 'roar':po.a1=2.9;po.a2=2.9;po.lean=-0.25;break;
  case 'orbs':po.a1=lerp(0.8,2.2,clamp(s/30,0,1));po.a2=1.5;break;
  case 'pillars':po.a1=lerp(0.5,3.0,clamp(s/30,0,1));po.a2=2.8;break;
  case 'nova':po.a1=lerp(0.5,3.0,clamp(s/50,0,1));po.a2=3.0;po.lean=-0.15;break;
  case 'blink':po.a1=1.2;po.a2=1.0;if(s>30)po.a1=lerp(2.8,0.3,clamp((s-30)/8,0,1));break;
  case 'summon':po.a1=2.6;po.a2=2.6;break;
 }
}
function enemyAtkPose(e,po){
 const t=e.t;
 if(t.ai==='boss1'||t.ai==='boss2'){bossPose(e,po);return;}
 if(t.look.w==='bow'){const u=clamp(e.stT/t.wu,0,1);po.a1=1.5;po.a2=lerp(1.5,0.6,u);po.lean=0.05;return;}
 const u=clamp(e.stT/t.wu,0,1);
 if(e.stT<t.wu){po.a1=lerp(0.5,2.8,u);po.lean=-0.1*u;}
 else{const v=clamp((e.stT-t.wu)/4,0,1);po.a1=lerp(2.8,0.3,v);po.lean=0.3*v;}
 po.a2=0.8;po.w=0;
}
function poseE(e){
 const po=rpo(),t=e.t;
 switch(e.st){
  case 'atk':enemyAtkPose(e,po);break;
  case 'hurt':po.lean=-0.3;po.a1=-0.4;po.a2=-0.6;break;
  case 'air':po.lean=-0.6;po.a1=-1;po.a2=-1;po.l1=0.4;po.l2=-0.5;break;
  case 'down':case 'dead':po.rot=-Math.PI/2;break;
  case 'getup':po.lean=0.5;break;
  default:
   if(e.mv){const s=Math.sin(e.walkT*0.28);po.l1=s*0.7;po.l2=-s*0.7;po.a2=s*0.5;po.a1=0.5-s*0.3;po.bob=-Math.abs(s)*1.4;po.lean=0.08;}
   else po.bob=Math.sin(time*0.08+e.x)*1.2;
   if(t.look.w==='bow'){po.a1=1.1;po.a2=0.9;}
   if(t.ai==='boss2')po.a1=1.0;
 }
 return po;
}
