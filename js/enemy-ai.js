'use strict';
function clampE(e){
 const lim=mode==='town'?TOWN_W:ROOM_W;
 e.x=clamp(e.x,30,lim-30);
 e.y=clamp(e.y,LANE_T+8,LANE_B);
}
function updEnemies(){
 ATKN=0;
 for(let i=0;i<E.length;i++)if(E[i].st==='atk'&&!E[i].boss)ATKN++;
 for(let i=E.length-1;i>=0;i--){
  const e=E[i];
  updEnemy(e);
  if(e.remove)E.splice(i,1);
 }
}
function stDot(e,d,c){
 e.hp-=d;txt(e.x,e.y,e.z+54,d,c,13);spark(e.x,e.y,e.z+rnd(14,50),2,c);
 if(e.hp<=0)killEnemy(e,1);
}
function stTick(e){
 if(e.dying||e.st==='dead'||e.dummy){e.shk=0;e.bld=0;e.bs=0;return;}
 if(e.shk>0){
  e.shk--;
  if(e.shk%20===0)stDot(e,Math.max(1,Math.round(atkFor()*0.22)),'#8fd0ff');
  else if(e.shk%6===0)spark(e.x,e.y,e.z+rnd(10,56),1,'#bfe8ff');
 }
 if(e.bld>0){
  e.bld--;
  if(e.bld%30===0){stDot(e,Math.max(1,Math.round(atkFor()*0.16*e.bs)),'#ff4a5a');}
  else if(e.bld%10===0)spark(e.x,e.y,e.z+rnd(10,56),1,'#c8283a');
  if(e.bld<=0)e.bs=0;
 }
}
function updEnemy(e){
 if(e.shk>0||e.bld>0)stTick(e);
 if(e.inv>0)e.inv--;
 if(e.flash>0)e.flash--;
 if(e.hit>0)e.hit--;
 switch(e.st){
  case 'dead':if(--e.fade<=0)e.remove=true;return;
  case 'air':
   e.vz-=GRAV;e.z+=e.vz;e.x+=e.vx;e.vx*=0.985;
   if(e.z<=0){
    e.z=0;
    if(Math.abs(e.vz)>6&&!e.bounced){e.vz=-e.vz*0.35;e.bounced=true;e.z=0.01;dust(e.x,e.y);}
    else if(e.dying){e.st='dead';e.fade=45;e.vx=0;e.vz=0;}
    else{e.st='down';e.stT=40;e.vx=0;e.vz=0;e.bounced=false;e.jug=0;}
   }
   clampE(e);return;
  case 'down':if(--e.stT<=0){e.st='getup';e.stT=16;e.inv=45;}return;
  case 'getup':if(--e.stT<=0){e.st='idle';e.cd=Math.max(e.cd,30);}return;
  case 'hurt':
   e.x+=e.vx;e.vx*=0.85;clampE(e);
   if(--e.stT<=0){e.st='idle';e.cd=Math.max(e.cd,25);}
   return;
 }
 if(e.dummy)return;
 aiEnemy(e);
 clampE(e);
}
function sep(e){
 for(let i=0;i<E.length;i++){
  const o=E[i];
  if(o===e||o.st==='dead')continue;
  const dx=e.x-o.x,dy=e.y-o.y;
  if(Math.abs(dx)<30&&Math.abs(dy)<12){e.x+=dx>=0?0.8:-0.8;e.y+=dy>=0?0.4:-0.4;}
 }
}
function aiEnemy(e){
 const t=e.t,dx=P.x-e.x,dy=P.y-e.y,adx=Math.abs(dx),ady=Math.abs(dy);
 if(!e.active){if(adx<600||e.boss)e.active=true;else return;}
 if(e.cd>0)e.cd--;
 if(P.st==='dead'||P.dying){e.mv=false;return;}
 if(e.st!=='atk')e.dir=dx>=0?1:-1;
 switch(t.ai){
  case 'melee':aiMelee(e,dx,dy,adx,ady);break;
  case 'range':aiRange(e,dx,dy,adx,ady);break;
  case 'boss1':aiBoss1(e,dx,dy,adx,ady);break;
  case 'boss2':aiBoss2(e,dx,dy,adx,ady);break;
 }
}
function aiMelee(e,dx,dy,adx,ady){
 const t=e.t;
 if(e.st==='atk'){
  e.stT++;
  if(e.stT===t.wu){strikeP(e,t.rng,t.dmg,t.armor?10:0);e.x+=e.dir*8;}
  if(e.stT>=t.wu+t.rec){e.st='idle';e.cd=rndi(45,100);}
  return;
 }
 const want=t.rng*0.75;
 let mx=0,my=0;
 if(adx>want)mx=dx>0?1:-1;
 if(ady>10)my=dy>0?1:-1;
 e.mv=mx!==0||my!==0;
 e.x+=mx*t.spd;e.y+=my*t.spd*0.7;
 if(e.mv)e.walkT++;
 if(adx<=t.rng&&ady<=22&&e.cd<=0&&ATKN<2){e.st='atk';e.stT=0;e.mv=false;ATKN++;}
 sep(e);
}
function aiRange(e,dx,dy,adx,ady){
 const t=e.t;
 if(e.st==='atk'){
  e.stT++;
  if(e.stT===t.wu){
   PR.push({k:'arrow',x:e.x+e.dir*18,y:e.y,z:e.z+36,vx:e.dir*6.5,vy:0,dir:e.dir,dmg:t.dmg,life:120});
   sfx.bow();
  }
  if(e.stT>=t.wu+t.rec){e.st='idle';e.cd=rndi(70,130);}
  return;
 }
 const pref=t.rng*0.62;
 let mx=0,my=0;
 if(adx<pref-70)mx=dx>0?-1:1;else if(adx>pref+60)mx=dx>0?1:-1;
 if(ady>12)my=dy>0?1:-1;
 e.mv=mx!==0||my!==0;
 e.x+=mx*t.spd;e.y+=my*t.spd*0.8;
 if(e.mv)e.walkT++;
 if(e.cd<=0&&ady<=24&&adx<t.rng&&adx>110){e.st='atk';e.stT=0;e.mv=false;}
 sep(e);
}
