'use strict';
function gainExp(n){
 save.exp+=n;
 while(save.lv<20&&save.exp>=expNeed(save.lv)){
  save.exp-=expNeed(save.lv);save.lv++;levelUp();
 }
 if(save.lv>=20)save.exp=Math.min(save.exp,expNeed(20)-1);
}
function levelUp(){
 if(!P)return;
 P.maxHp=hpFor(save.lv);P.maxMp=mpFor(save.lv);P.hp=P.maxHp;P.mp=P.maxMp;
 banner_('LEVEL UP!','Lv '+save.lv);
 ringFx(P.x,P.y,20,150,22,'#ffe27a',8);
 sfx.up();
 writeSave();
}

function spark(x,y,z,n,c){
 if(PT.length>260)return;
 for(let i=0;i<n;i++)PT.push({k:'sp',x,y,z,vx:rnd(-3,3),vy:rnd(-1,1),vz:rnd(1,5),life:14,max:14,s:rnd(2,4),c,g:0.3});
}
function dust(x,y){
 if(PT.length>260)return;
 for(let i=0;i<4;i++)PT.push({k:'dust',x,y,z:2,vx:rnd(-1.2,1.2),vy:rnd(-0.3,0.3),vz:rnd(0.5,1.6),life:18,max:18,s:rnd(3,6),c:'rgba(220,210,190,0.7)',g:0.08});
}
function ringFx(x,y,r0,r1,life,c,w){PT.push({k:'ring',x,y,r0,r1,life,max:life,c,w});}
function arcFx(o,idx,sc,col){
 const a=ARC[idx];
 PT.push({k:'arc',x:o.x,y:o.y,z:o.z,dir:o.dir,a0:a.a0,a1:a.a1,r:a.r*(sc||1),w:a.w,c:col||a.c,life:10,max:10});
}
function txt(x,y,z,s,c,size){TX.push({x,y,z,vz:2.2,life:40,max:40,s,c,size});}
function drop(k,x,y,amt){DR.push({isDrop:true,k,x,y,z:10,vx:rnd(-2,2),vy:rnd(-1,1),vz:rnd(4,7),t:0,amt:amt||1});}

function hittable(e){return e.st!=='dead'&&!e.dying&&e.inv<=0;}
function strikeEnemies(p,reach,depth,back,mul,o){
 let n=0;
 for(let i=0;i<E.length;i++){
  const e=E[i];
  if(!hittable(e)||e.aidP===p.aid)continue;
  const dx=(e.x-p.x)*p.dir;
  if(dx<-back-e.r||dx>reach+e.r)continue;
  if(Math.abs(e.y-p.y)>depth)continue;
  if(Math.abs(e.z-p.z)>100)continue;
  if(e.st==='down'&&p.z>24)continue;
  e.aidP=p.aid;
  hurtEnemy(e,mul,o,p.x);
  n++;
 }
 return n;
}
function hurtEnemy(e,mul,o,fx){
 let d=atkFor()*mul*rnd(0.92,1.08);
 const crit=Math.random()<cmCrit();
 if(crit)d*=1.6;
 d=Math.max(1,Math.round(d));
 const dir=fx<=e.x?1:-1;
 combo++;comboT=110;if(D&&combo>D.mc)D.mc=combo;
 hitstop=Math.max(hitstop,o.hs||(crit?5:3));
 shake=Math.max(shake,o.sh||(crit?4:2));
 e.flash=6;
 spark(e.x,e.y,e.z+34,crit?9:5,crit?'#ffd45a':'#fff2c0');
 txt(e.x,e.y,e.z+62,d,crit?'#ffb02e':'#ffffff',crit?24:17);
 sfx.hit();vib(8);
 if(e.dummy){e.hit=14;e.hd=dir;return;}
 e.hp-=d;
 if(e.hp<=0){killEnemy(e,dir);return;}
 if(o.shk&&Math.random()<o.shk)e.shk=o.sd||180;
 if(o.bld&&Math.random()<o.bld){e.bld=300;e.bs=Math.min(5,(e.bs||0)+1);}
 if(e.armor&&(e.boss||!(o.launch>=12))){e.x+=dir*1.2;return;}
 if(e.st==='down'&&!(o.launch>0)){e.stT=Math.max(e.stT,24);return;}
 if(o.launch>0||e.st==='air'){
  if(e.st==='air'){e.vz=o.launch>=11?Math.max(e.vz,o.launch*0.8):Math.max(e.vz,e.jug>12?2.5:Math.max(4.5,7.5-e.jug*0.5));e.vx=dir*(o.kx||2)*0.5;e.jug++;}
  else{e.st='air';e.vz=o.launch||8;e.vx=dir*(o.kx||2);e.jug=1;e.bounced=false;}
 }else{
  e.st='hurt';e.stT=o.stun||14;e.vx=dir*(o.kx||2);e.cd=Math.max(e.cd,25);
 }
 e.dir=-dir;
}
function killEnemy(e,dir){
 e.hp=0;e.dying=true;e.st='air';e.vz=e.boss?7:9;e.vx=dir*(e.boss?2:5);e.z=Math.max(e.z,1);e.bounced=true;e.inv=0;
 const xp=Math.round(e.t.exp*(D?DIFF[D.dif].rw:1));
 gainExp(xp);
 if(D){D.exp+=xp;D.kills++;}
 loot(e);questKill(e);
 spark(e.x,e.y,e.z+30,14,'#ffffff');
 if(e.boss&&D){
  D.win=true;D.winT=0;hitstop=Math.max(hitstop,26);shake=14;
  banner_('묵은 때 제거!',e.t.n);sfx.clear();
  for(const o of E){if(o!==e&&!o.dying&&!o.dummy){o.dying=true;o.st='air';o.vz=6;o.vx=0;o.bounced=true;o.inv=0;}}
 }
}
