'use strict';
function dmgPlayer(d,fromX,launch){
 const p=P;
 if(p.inv>0||p.st==='dead'||p.st==='down'||p.st==='getup'||p.dying)return;
 d=Math.max(1,Math.round(d*cmDm()*(D?DIFF[D.dif].dm:1)));
 if(D)D.hit++;
 p.hp-=d;
 txt(p.x,p.y,p.z+78,'-'+d,'#ff5a5a',20);
 hitstop=Math.max(hitstop,4);shake=Math.max(shake,5);vib(35);sfx.hurt();
 spark(p.x,p.y,p.z+36,6,'#ff9a9a');
 const dir=p.x>=fromX?1:-1;
 combo=0;comboT=0;
 if(p.hp<=0){
  p.hp=0;p.dying=true;p.st='air';p.vz=9;p.vx=dir*4;p.z=Math.max(p.z,1);p.bounced=true;
 }else if(p.sa>0&&p.st==='skill'&&!(launch>=12)){
  p.hit=6;
 }else if(launch>0||p.st==='air'){
  p.st='air';p.vz=launch||8;p.vx=dir*4;p.bounced=false;
 }else{
  p.st='hurt';p.t=0;p.stun=16;p.vx=dir*3;
 }
}
function strikeP(e,reach,dmg,launch){
 const dx=(P.x-e.x)*e.dir;
 arcFx(e,0,e.t.sc,'#ffb0b0');
 sfx.swing();
 if(dx>-14&&dx<reach+P.r&&Math.abs(P.y-e.y)<28&&P.z<46)dmgPlayer(dmg*rnd(0.92,1.08),e.x,launch);
}
function ringAoe(x,y,maxR,dmg,launch,c){
 PR.push({k:'ring',x,y,r:10,maxR,dmg,launch,life:30,hit:false,c});
 shake=Math.max(shake,8);
}
function summon(e,kind,n){
 if(E.length>9)return;
 for(let i=0;i<n;i++){
  const m=spawnEnemy(kind,clamp(e.x+rnd(-220,220),60,ROOM_W-60),rnd(LANE_T+25,LANE_B-8));
  m.active=true;
  spark(m.x,m.y,30,8,'#ffffff');
 }
}
