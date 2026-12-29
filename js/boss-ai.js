'use strict';
function bossStart(e,m){e.st='atk';e.mv=false;e.am=m;e.stT=0;e.hitDone=false;e.cy=P.y;}
function endBoss(e,cd){e.st='idle';e.cd=cd;e.am='';}
function aiBoss1(e,dx,dy,adx,ady){
 const t=e.t;
 if(e.st==='atk'){boss1Atk(e);return;}
 if(e.hp<e.maxHp*0.66&&e.ph<1){e.ph=1;bossStart(e,'roar');return;}
 if(e.hp<e.maxHp*0.33&&e.ph<2){e.ph=2;bossStart(e,'roar');return;}
 let mx=0,my=0;
 if(adx>110)mx=dx>0?1:-1;
 if(ady>12)my=dy>0?1:-1;
 e.mv=mx!==0||my!==0;
 e.x+=mx*t.spd*(1+e.ph*0.15);e.y+=my*t.spd*0.7;
 if(e.mv)e.walkT++;
 if(e.cd<=0){
  const r=Math.random();
  if(adx<150&&ady<36)bossStart(e,r<0.45?'swing':(r<0.8?'slam':'charge'));
  else if(adx<420)bossStart(e,r<0.5?'charge':'slam');
  else bossStart(e,'charge');
 }
}
function boss1Atk(e){
 const t=e.t;
 e.stT++;
 switch(e.am){
  case 'swing':
   if(e.stT===24){strikeP(e,110,t.dmg,9);e.x+=e.dir*14;}
   if(e.stT>=52)endBoss(e,50);
   break;
  case 'slam':
   if(e.stT===46){ringAoe(e.x+e.dir*50,e.y,250,t.dmg+6,12,'#ffb36a');sfx.slam();}
   if(e.stT>=88)endBoss(e,60);
   break;
  case 'charge':
   if(e.stT<34){e.dir=P.x>=e.x?1:-1;e.cy=P.y;}
   else if(e.stT<64){
    e.x+=e.dir*10.5;e.y+=clamp(e.cy-e.y,-2,2);
    if(!e.hitDone){
     const ddx=P.x-e.x,ddy=P.y-e.y;
     if(Math.abs(ddx)<60&&Math.abs(ddy)<30&&P.z<40){dmgPlayer(t.dmg+8,e.x,13);e.hitDone=true;}
    }
    if(e.stT%4===0)dust(e.x,e.y);
   }
   if(e.stT>=110)endBoss(e,40);
   break;
  case 'roar':
   if(e.stT===40){shake=8;summon(e,e.t.sm||'goblin',2);sfx.roar();}
   if(e.stT>=84)endBoss(e,30);
   break;
 }
}
function aiBoss2(e,dx,dy,adx,ady){
 const t=e.t;
 e.z=22+Math.sin(time*0.05)*8;
 if(e.st==='atk'){boss2Atk(e);return;}
 if(e.hp<e.maxHp*0.66&&e.ph<1){e.ph=1;bossStart(e,'summon');return;}
 if(e.hp<e.maxHp*0.33&&e.ph<2){e.ph=2;bossStart(e,'summon');return;}
 let mx=0,my=0;
 if(adx<240)mx=dx>0?-1:1;else if(adx>380)mx=dx>0?1:-1;
 if(ady>14)my=dy>0?1:-1;
 e.mv=mx!==0||my!==0;
 e.x+=mx*t.spd;e.y+=my*t.spd*0.7;
 if(e.mv)e.walkT++;
 if(e.cd<=0){
  const r=Math.random();
  if(adx<170)bossStart(e,r<0.5?'blink':(e.ph>=1?'nova':'pillars'));
  else bossStart(e,r<0.4?'orbs':(r<0.8?'pillars':(e.ph>=1?'nova':'orbs')));
 }
}
function boss2Atk(e){
 const t=e.t;
 e.stT++;
 switch(e.am){
  case 'orbs':
   if(e.stT===30){
    const n=e.ph>=1?5:3,base=clamp((P.y-e.y)/70,-1.4,1.4);
    for(let i=0;i<n;i++)PR.push({k:'orb',x:e.x+e.dir*30,y:e.y,z:e.z+40,vx:e.dir*5,vy:base+(i-(n-1)/2)*0.55,dir:e.dir,dmg:t.dmg*0.8,life:160});
    sfx.wave();
   }
   if(e.stT>=62)endBoss(e,55);
   break;
  case 'pillars':
   if(e.stT===30){
    const n=e.ph>=1?6:4;
    for(let i=0;i<n;i++){
     const px=i===0?P.x:clamp(P.x+rnd(-220,220),50,ROOM_W-50);
     const py=i===0?P.y:clamp(P.y+rnd(-70,70),LANE_T+10,LANE_B);
     PR.push({k:'pillar',x:px,y:py,r:54,t:0,d:48,dmg:t.dmg,life:66,hit:false});
    }
   }
   if(e.stT>=80)endBoss(e,60);
   break;
  case 'blink':
   if(e.stT<18){e.fadeA=1-e.stT/18;e.inv=2;}
   else if(e.stT===18){
    const side=Math.random()<0.5?-1:1;
    e.x=clamp(P.x+side*150,60,ROOM_W-60);e.y=P.y;e.dir=P.x>=e.x?1:-1;e.inv=2;
   }
   else if(e.stT<32){e.fadeA=(e.stT-18)/14;e.inv=2;}
   else e.fadeA=1;
   if(e.stT===36){strikeP(e,130,t.dmg,10);}
   if(e.stT>=64){e.fadeA=1;endBoss(e,45);}
   break;
  case 'nova':
   if(e.stT===50){ringAoe(e.x,e.y,280,t.dmg+4,12,'#9fe3ff');sfx.slam();}
   if(e.stT>=90)endBoss(e,60);
   break;
  case 'summon':
   if(e.stT===40){shake=6;summon(e,e.t.sm||'skel',2);sfx.roar();}
   if(e.stT>=80)endBoss(e,40);
   break;
 }
}
