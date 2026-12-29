'use strict';
function updProj(){
 const lim=mode==='town'?TOWN_W:ROOM_W;
 for(let i=PR.length-1;i>=0;i--){
  const q=PR[i];
  q.life--;
  switch(q.k){
   case 'wave':
    q.x+=q.vx;
    for(let j=0;j<E.length;j++){
     const e=E[j];
     if(!hittable(e)||q.hits.indexOf(e)>=0||(e.st==='down'&&q.z>24))continue;
     if(Math.abs(e.x-q.x)<e.r+22&&Math.abs(e.y-q.y)<36&&Math.abs(e.z-q.z+20)<90){
      q.hits.push(e);
      hurtEnemy(e,q.mul,{kx:3,launch:0,stun:14,hs:3,sh:2},q.x-q.dir*40);
     }
    }
    break;
   case 'arrow':case 'orb':
    q.x+=q.vx;q.y+=q.vy||0;
    if(Math.abs(q.x-P.x)<18&&Math.abs(q.y-P.y)<22&&Math.abs(q.z-(P.z+30))<44){
     dmgPlayer(q.dmg*rnd(0.95,1.05),q.x-q.vx*4,q.k==='orb'?9:0);
     spark(q.x,q.y,q.z,6,q.k==='orb'?'#bff2ff':'#ffe0a0');
     q.life=0;
    }
    if(q.x<0||q.x>lim)q.life=0;
    break;
   case 'pillar':
    q.t++;
    if(q.t===q.d){
     shake=Math.max(shake,5);
     if(!q.hit&&P.z<40&&Math.abs(P.x-q.x)<q.r&&Math.abs(P.y-q.y)<q.r*0.5){dmgPlayer(q.dmg,q.x,12);q.hit=true;}
    }
    break;
   case 'ring':
    q.r+=q.maxR/24;
    if(!q.hit&&P.z<28){
     const d=Math.hypot(P.x-q.x,(P.y-q.y)*2);
     if(Math.abs(d-q.r)<28){dmgPlayer(q.dmg,q.x,q.launch);q.hit=true;}
    }
    break;
  }
  if(q.life<=0)PR.splice(i,1);
 }
}
function updDrops(){
 const mag=D&&D.cleared;
 for(let i=DR.length-1;i>=0;i--){
  const d=DR[i];
  d.t++;
  d.vz-=0.5;d.z+=d.vz;d.x+=d.vx;d.y+=d.vy;
  if(d.z<=0){d.z=0;if(d.vz<-2)d.vz=-d.vz*0.4;else{d.vz=0;d.vx=0;d.vy=0;}}
  if(d.t>25&&P.st!=='dead'&&!P.dying){
   const dx=P.x-d.x,dy=P.y-d.y,dist=Math.hypot(dx,dy*1.6);
   if(dist<(mag?99999:90)){d.x+=dx*0.18;d.y+=dy*0.18;}
   if(dist<22){pickup(d);DR.splice(i,1);}
  }
 }
}
function updFx(){
 for(let i=PT.length-1;i>=0;i--){
  const q=PT[i];
  q.life--;
  if(q.k==='sp'||q.k==='dust'){
   q.x+=q.vx;q.y+=q.vy;q.z+=q.vz;q.vz-=q.g;
   if(q.z<0){q.z=0;q.vz*=-0.3;q.vx*=0.6;}
  }
  if(q.life<=0)PT.splice(i,1);
 }
 for(let i=TX.length-1;i>=0;i--){
  const q=TX[i];
  q.life--;q.z+=q.vz;q.vz*=0.95;
  if(q.life<=0)TX.splice(i,1);
 }
 if(banner&&--banner.life<=0)banner=null;
 for(let i=toasts.length-1;i>=0;i--)if(--toasts[i].life<=0)toasts.splice(i,1);
}
function updCam(){
 const worldW=mode==='town'?TOWN_W:ROOM_W;
 const target=clamp(P.x-VW*0.42,0,worldW-VW);
 camX+=(target-camX)*0.12;
 camX=clamp(camX,0,worldW-VW);
}
function updDungeon(){
 D.frames++;
 if(VS){vsWave();return;}
 if(D.win){D.winT++;if(D.winT>150&&mode==='dungeon')showResult();return;}
 const r=D.map[D.room];
 if(!D.cleared){
  let alive=0;
  for(let i=0;i<E.length;i++){const e=E[i];if(!e.dying&&e.st!=='dead')alive++;}
  if(alive===0){
   if(D.wave+1<r.w.length){
    if(++D.wcd>45){D.wave++;D.wcd=0;spawnWave();}
   }else{
    D.cleared=true;r.cleared=true;
    if(r.t==='e'){
     drop('eq',P.x+30,P.y,makeEq(1));
     if(Math.random()<0.5)drop('eq',P.x-30,P.y,makeEq());
     for(let k=0;k<4;k++)drop('gold',P.x+rnd(-80,80),P.y+rnd(-20,20),Math.round(rndi(40,80)*DIFF[D.dif].rw*D.def.id));
    }
    banner_('깨끗!','오른쪽 끝에서 다음 구역을 고르세요');sfx.clear();
   }
  }
 }else if(P.st!=='dead'&&!P.dying&&P.z<=0){
  if(r.next.length&&P.x>ROOM_W-70){D.pick=true;P.x=ROOM_W-76;P.st='idle';goTo=null;stk.on=false;stk.x=0;stk.y=0;}
 }
}
function step(){
 time++;
 shake*=0.86;if(shake<0.3)shake=0;
 if(hitstop>0){hitstop--;return;}
 readMove();
 updPlayer();
 updEnemies();
 updProj();
 updDrops();
 updFx();
 if(mode==='dungeon')updDungeon();
 updCam();
 for(const k in buf)if(buf[k]>0)buf[k]--;
}
