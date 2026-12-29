'use strict';
(function(){
 const MB=[[['goblin',8],['archer',6],['orc',22],['orcb',250]],[['skel',8],['sarcher',6],['knight',22],['lich',270]],[['imp',8],['emage',6],['golemb',22],['magmab',290]],[['rogue',8],['vsht',6],['swamp',22],['witch',310]],[['shade',8],['amage',6],['dknight',22],['morgas',340]]];
 for(let i=0;i<MB.length;i++){
  const lv=DUNGEONS[i].lv,atk=10+lv*3.2,hp=120+lv*40;
  for(let j=0;j<MB[i].length;j++){
   const k=MB[i][j][0],u=MB[i][j][1],t=ET[k];
   t.hp=Math.round(atk*u);
   t.dmg=Math.round(hp*(u>=250?0.15:(u>=20?0.12:0.06)));
  }
 }
})();

function beamFx(x,y,z,dx,dy,dz,w,life,c,core){PT.push({k:'bm',x,y,z,dx,dy,dz,w,life,max:life,c,core:core||'#ffffff'});}
function flashFx(a,life,c){PT.push({k:'fl',a:Math.min(.16,a*.4),life,max:life,c:c||'#ffffff'});}
function rayFx(x,y,z,n,r0,r1,w,life,c){
 for(let i=0;i<n;i++){
  const a=i/(n-1)*Math.PI,cs=Math.cos(a),sn=Math.sin(a);
  beamFx(x+cs*r0,y,z+sn*r0,cs*(r1-r0),0,sn*(r1-r0),w,life,c);
 }
}
function drawBm(q){
 if(q.k==='fl'){
  lx.globalAlpha=q.a*clamp(q.life/q.max,0,1);lx.fillStyle=q.c;lx.fillRect(0,0,LW,LH);lx.globalAlpha=1;
  if(P&&q.a>=.3)DPFX.flare(lx,lxp(P.x+P.dir*60),lyp(P.y-P.z-50),90,LW/2,LH/2,q.life/q.max*.7,'#dff0ff');
  return;
 }
 const u=1-q.life/q.max;
 const x0=lxp(q.x),y0=lyp(q.y-q.z),x1=lxp(q.x+q.dx),y1=lyp(q.y+q.dy-q.z-q.dz);
 const head=Math.min(1,u*3.5),tail=Math.max(0,(u-0.25)*1.3);
 const ex=x0+(x1-x0)*head,ey=y0+(y1-y0)*head,sx=x0+(x1-x0)*tail,sy=y0+(y1-y0)*tail;
 const n=Math.round(Math.max(Math.abs(ex-sx),Math.abs(ey-sy)));
 if(n<2)return;
 lx.globalAlpha=Math.round(clamp(q.life/q.max*1.6,0,1)*4)/4;
 const fade=1-u*0.5;
 for(let i=0;i<=n;i++){
  const t=i/n,wv=Math.max(1,Math.round(q.w*1.7*Math.sin(Math.PI*Math.min(1,t*0.9+0.1))*fade));
  const px=Math.round(sx+(ex-sx)*t),py=Math.round(sy+(ey-sy)*t),h=wv>>1;
  lx.fillStyle=q.c;lx.fillRect(px-h,py-h,wv,wv);
  const cw=Math.max(1,wv>>1);
  lx.fillStyle=q.core;lx.fillRect(px-(cw>>1),py-(cw>>1),cw,cw);
 }
 lx.globalAlpha=1;
}
function fxUpper(p){
 const d=p.dir;
 beamFx(p.x+d*46,p.y,0,0,0,150,9,12,'#a8e0ff');
 beamFx(p.x+d*28,p.y,0,d*16,0,120,5,10,'#ffffff','#a8e0ff');
 rayFx(p.x+d*46,p.y,10,5,10,60,3,9,'#cfeaff');
 flashFx(0.16,6,'#cfeaff');
}
function fxDragon(p,g){
 const d=p.dir;
 if(g===0)beamFx(p.x-d*10,p.y,16,d*140,0,80,8,11,'#9fe0ff');
 else if(g===1)beamFx(p.x-d*10,p.y,100,d*140,0,-80,8,11,'#9fe0ff');
 else{
  for(let i=-1;i<=1;i++)beamFx(p.x+d*(60+i*20),p.y+i*4,0,d*i*8,0,190,10-Math.abs(i)*3,14,'#9fe0ff');
  rayFx(p.x+d*60,p.y,20,7,14,90,4,12,'#dff4ff');
  flashFx(0.3,8,'#bfe8ff');shake=Math.max(shake,8);
 }
}
function fxChargeUp(p){
 const d=p.dir;
 beamFx(p.x,p.y,6,d*120,0,150,10,12,'#ffd27a');
 beamFx(p.x+d*10,p.y,0,d*100,0,130,4,10,'#ffffff','#ffd27a');
 flashFx(0.12,5,'#fff2c0');
}
function fxChargeDown(p){
 const d=p.dir;
 beamFx(p.x+d*60,p.y,180,0,0,-180,13,13,'#fff2c0');
 beamFx(p.x+d*40,p.y,150,d*40,0,-150,6,11,'#ffd27a');
 rayFx(p.x+d*60,p.y,4,9,10,100,5,12,'#fff2c0');
 ringFx(p.x+d*60,p.y,10,190,16,'#ffd27a',9);
 flashFx(0.35,9,'#fff2c0');shake=Math.max(shake,11);
}
function fxBaldo(p,ph){
 const d=p.dir;
 if(ph===0){
  beamFx(p.x-d*30,p.y,48,d*280,0,0,18,14,'#a8e8ff');
  beamFx(p.x-d*30,p.y,54,d*260,0,0,6,12,'#ffffff','#a8e8ff');
  beamFx(p.x-d*10,p.y,36,d*220,0,0,7,12,'#d6ecff');
  flashFx(0.5,6,'#ffffff');shake=Math.max(shake,9);
 }else{
  beamFx(p.x,p.y,120,d*170,0,-110,9,12,'#e6e6f0');
  beamFx(p.x,p.y,10,d*170,0,110,9,12,'#e6e6f0');
  flashFx(0.25,6,'#ffffff');
 }
}
function fxPhantom(p){
 const d=p.dir,a=rnd(-1.2,1.2),cs=Math.cos(a)*190,sn=Math.sin(a)*190,cx=p.x+d*rnd(30,110),zc=rnd(50,90);
 beamFx(cx-d*cs*0.5,p.y+rnd(-24,24),Math.max(4,zc-sn*0.5),d*cs,0,sn,6,9,p.n%2?'#c795ff':'#ffffff','#e8d8ff');
 if(p.n%4===0)flashFx(0.12,4,'#c795ff');
}
function fxPhantomEnd(p){
 const d=p.dir;
 rayFx(p.x+d*40,p.y,10,11,10,150,5,14,'#e8d8ff');
 ringFx(p.x,p.y,10,200,16,'#c795ff',9);
 flashFx(0.4,8,'#ffffff');shake=Math.max(shake,8);
}
