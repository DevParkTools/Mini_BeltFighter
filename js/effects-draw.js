'use strict';
function rowFx(y){return y;}
function groundFx(){
 for(let i=0;i<PR.length;i++){
  const q=PR[i];
  if(q.k==='pillar'&&q.t<q.d){
   const cx=lxp(q.x),cy=lyp(q.y),rx=Math.round(q.r/PXK),ry=Math.max(1,Math.round(q.r*0.5/PXK));
   pellFill(cx,cy,rx,ry,'#78d2ff',0.18+0.12*Math.sin(time*0.4));
   pring(cx,cy,rx,ry,2,'#c8f2ff',0.9);
  }else if(q.k==='ring'){
   const a=clamp(1-q.r/q.maxR*0.6,0.2,1);
   pring(lxp(q.x),lyp(q.y),Math.round(q.r/PXK),Math.max(1,Math.round(q.r*0.5/PXK)),Math.max(2,Math.round(8/PXK)),q.c,Math.round(a*4)/4);
  }
 }
 for(let i=0;i<PT.length;i++){
  const q=PT[i];
  if(q.k==='ring'){
   const u=1-q.life/q.max,r=lerp(q.r0,q.r1,u);
   pring(lxp(q.x),lyp(q.y),Math.max(2,Math.round(r/PXK)),Math.max(1,Math.round(r*0.5/PXK)),Math.max(1,Math.round(q.w/PXK)),q.c,Math.round(clamp(q.life/q.max,0,1)*4)/4);
  }
 }
 for(let i=0;i<E.length;i++){
  const e=E[i];
  if(e.boss&&e.st==='atk'&&e.am==='charge'&&e.stT<34){
   const x0=e.dir>0?e.x:e.x-700;
   lx.globalAlpha=0.14+0.1*Math.sin(time*0.5);
   lx.fillStyle='#ff3c3c';
   lx.fillRect(lxp(x0),lyp(e.cy-26),Math.round(700/PXK),Math.round(52/PXK));
   lx.globalAlpha=1;
  }
 }
}
function arcPx(cx,cy,dir,r,a0,a1,sz,col,tp){
 const n=Math.max(2,Math.ceil(Math.abs(a1-a0)*r/1.1));
 lx.fillStyle=col;
 for(let i=0;i<=n;i++){
  const a=a0+(a1-a0)*i/n;
  const d=tp?Math.max(1,Math.round(sz*i/n)):sz,rr=r+(sz-d)*0.5;
  lx.beginPath();lx.arc(cx+dir*Math.cos(a)*rr,cy+Math.sin(a)*rr,d/2,0,TAU);lx.fill();
 }
}
function topFx(){
 for(let i=0;i<PR.length;i++){
  const q=PR[i];
  const sx=lxp(q.x),sy=lyp(q.y-(q.z||0));
  switch(q.k){
   case 'wave':{
    const r=Math.round(44/PXK),cx=sx+q.dir*Math.round(-26/PXK);
    for(let k=3;k>=1;k--){lx.globalAlpha=0.16*(4-k);arcPx(cx-q.dir*k*5,sy,q.dir,r,-0.8,0.8,5,'#3a78c8');}
    lx.globalAlpha=1;
    arcPx(cx,sy,q.dir,r,-0.8,0.8,9,'#2f62b0');
    arcPx(cx,sy,q.dir,r,-0.8,0.8,7,'#5aa8e8');
    arcPx(cx,sy,q.dir,r,-0.8,0.8,5,'#a8dcff');
    arcPx(cx,sy,q.dir,r,-0.8,0.8,2,'#ffffff');
    break;
   }
   case 'arrow':{
    DPFX.streak(lx,sx,sy,q.vx||q.dir||0,q.vy||0,34,8,'#ffe9b0',.6);
    lx.save();lx.translate(sx,sy);lx.rotate(time*0.3);lx.scale(1.1,1.1);part(lx,'band');lx.restore();
    break;
   }
   case 'orb':
    DPFX.streak(lx,sx,sy,q.vx||q.dir||0,q.vy||0,40,16,'#78dcff',.7);
    pdisc(sx,sy,11,'#78dcff',0.35);
    pdisc(sx,sy,7,'#bff2ff',1);
    pdisc(sx-1,sy-1,3,'#ffffff',1);
    break;
   case 'pillar':
    if(q.t>=q.d){
     const u=(q.t-q.d)/16,h=Math.round(140*Math.min(1,(q.t-q.d)/4+0.2)/PXK);
     const w=Math.max(3,Math.round(q.r*1.2/PXK)),a=Math.round(clamp(1-u,0,1)*4)/4;
     lx.globalAlpha=a;
     lx.fillStyle='#aee9ff';lx.fillRect(sx-(w>>1),lyp(q.y)-h,w,h);
     lx.fillStyle='#ffffff';lx.fillRect(sx-(w>>2),lyp(q.y)-h,Math.max(1,w>>1),h);
     lx.globalAlpha=1;
    }
    break;
  }
 }
 for(let i=0;i<PT.length;i++){
  const q=PT[i];
  if(q.k==='sp'||q.k==='dust'){
   const sz=Math.max(1,Math.round(q.s/PXK));
   lx.globalAlpha=Math.round(clamp(q.life/q.max,0,1)*4)/4;
   lx.fillStyle=q.c;
   const px=lxp(q.x),py=lyp(q.y-q.z);
   lx.beginPath();lx.arc(px,py,sz*0.7+0.5,0,TAU);lx.fill();
   lx.globalAlpha=1;
  }else if(q.k==='bm'||q.k==='fl'){drawBm(q);
  }else if(q.k==='arc'){
   const u=1-q.life/q.max,ae=q.a0+(q.a1-q.a0)*Math.min(1,u*2.5);
   if(q.life/q.max<0.12)continue;
   const cx=lxp(q.x),cy=lyp(q.y-q.z-54),r=Math.round(q.r*1.15/PXK);
   const a0=q.a0+(ae-q.a0)*u*0.7;
   arcPx(cx,cy,q.dir,r,a0,ae,Math.max(2,Math.round(q.w*(1-u*0.5)/PXK)),q.c,true);
   arcPx(cx,cy,q.dir,r,a0,ae,Math.max(1,Math.round(q.w*0.3*(1-u)/PXK)),'#ffffff',true);
  }
 }
 for(let i=0;i<TX.length;i++){
  const q=TX[i];
  const sz=q.size;
  lx.globalAlpha=q.life<8?0.6:1;
  const kk=sz>=22?3:(sz>=17?2:1),pop=q.max-q.life<3&&kk>=2?1:0;
  ptx(String(q.s),lxp(q.x),lyp(q.y-q.z),q.c,'center',kk+pop,sz>=16,true);
  lx.globalAlpha=1;
 }
}
