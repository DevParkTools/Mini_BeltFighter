'use strict';
function trySkill(i){
 const p=P,s=skDef(i);
 buf[SKK[i]]=0;
 if(i>=3&&!save.cls)return false;
 if(save.lv<s.lv){toast('스킬'+(i+1)+'은 Lv'+s.lv+'에 해금됩니다');return false;}
 if(p.cd[i]>0)return false;
 const mc=Math.round(s.mp*cmMp());
 if(p.mp<mc){toast('깡이 부족합니다');return false;}
 p.mp-=mc;p.cd[i]=s.cd;p.st='skill';p.k=i;p.t=0;p.sg=0;p.ph=0;p.ch=0;
 if(MV.x>0.1)p.dir=1;else if(MV.x<-0.1)p.dir=-1;
 p.inv=Math.max(p.inv,s.iv||6);
 return true;
}
function startAtk(p,c){
 p.st='atk';p.combo=c;p.t=0;
 if(MV.x>0.1)p.dir=1;else if(MV.x<-0.1)p.dir=-1;
 sfx.swing();
}
function startDash(p){
 p.st='dash';p.t=0;
 if(MV.x>0.1)p.dir=1;else if(MV.x<-0.1)p.dir=-1;
 p.inv=Math.max(p.inv,16);
 sfx.dash();dust(p.x,p.y);
}
function startJump(p){
 p.st='jump';p.vz=11.5;p.t=0;sfx.jump();dust(p.x,p.y);
}
function freeActions(p){
 if(buf.pot>0){buf.pot=0;usePot();}
 if(buf.mpot>0){buf.mpot=0;useMpot();}
 if(buf.talk>0){buf.talk=0;if(mode==='town'){const n=nearNpc();if(n){talk(n);return true;}}}
 for(let i=0;i<5;i++)if(buf[SKK[i]]>0&&trySkill(i))return true;
 if(buf.dash>0){buf.dash=0;startDash(p);return true;}
 if(buf.jump>0){buf.jump=0;startJump(p);return true;}
 if(buf.atk>0){
  if(mode==='town'){const n=nearNpc();if(n){buf.atk=0;talk(n);return true;}}
  buf.atk=0;startAtk(p,0);return true;
 }
 return false;
}
function atkCancel(p){
 for(let i=0;i<5;i++)if(buf[SKK[i]]>0&&trySkill(i))return true;
 if(buf.dash>0){buf.dash=0;startDash(p);return true;}
 if(buf.jump>0){buf.jump=0;startJump(p);return true;}
 if(buf.atk>0&&p.combo<2){buf.atk=0;startAtk(p,p.combo+1);return true;}
 return false;
}

function wmFace(p){if(MV.x>0.1)p.dir=1;else if(MV.x<-0.1)p.dir=-1;}
function wmCancel(p){
 if(buf.jump>0){buf.jump=0;startJump(p);return true;}
 if(buf.atk>0){buf.atk=0;startAtk(p,0);return true;}
 if(buf.dash>0){buf.dash=0;startDash(p);return true;}
 return false;
}
function wmSk(p){
 const k=p.k,t=p.t,g=p.sg;
 if(k===0){
  if(t===7){
   p.aid++;
   strikeEnemies(p,100,52,40,2.0,{kx:0.6,launch:11,stun:10,hs:5,sh:4});
   arcFx(p,4,1.15);ringFx(p.x+p.dir*40,p.y,10,70,10,'#a8e0ff',6);sfx.swing();fxUpper(p);
  }
  if(t>=13&&wmCancel(p))return true;
  if(t>=SK[0].len)p.st='idle';
  return true;
 }
 if(k===1){
  p.sa=2;
  if(t===1){sfx.swing();if(g===0)wmFace(p);}
  if(t===2)ringFx(p.x,p.y,10,60,8,'#9fe0ff',5);
  if(t>=2&&t<=9){
   p.x+=p.dir*(g===2?10:16);
   if(g<2)p.y=clamp(p.y+MV.y*5,LANE_T+10,LANE_B-6);
   if(t%2===0){dust(p.x,p.y);spark(p.x,p.y,rnd(10,50),2,'#9fe0ff');}
  }
  if(t===6){
   p.aid++;
   if(g===2){strikeEnemies(p,100,56,70,6.0,{kx:5,launch:11,stun:20,hs:8,sh:6,shk:0.48,sd:240});arcFx(p,2,1.2);ringFx(p.x,p.y,20,110,10,'#9fe0ff',8);sfx.slam();fxDragon(p,2);}
   else{strikeEnemies(p,95,54,70,4.0,{kx:1.5,launch:0,stun:14,hs:4,sh:3,shk:0.48,sd:240});arcFx(p,g===0?3:1);fxDragon(p,g);}
  }
  if(g<2&&t>=10&&t<=26&&buf.s1>0){buf.s1=0;p.sg=g+1;p.t=0;wmFace(p);return true;}
  if(t>=(g<2?26:30))p.st='idle';
  return true;
 }
 if(k===2){
  if(p.ph===0){
   p.sa=2;
   if(t===1)sfx.swing();
   if(t>=2&&t<=12){
    p.x+=p.dir*8;
    if(t%3===2){p.aid++;strikeEnemies(p,80,56,30,0.7,{kx:5,launch:0,stun:12,hs:2,sh:2});ringFx(p.x+p.dir*30,p.y,10,50,6,'#ffd45a',4);}
   }
   if(t===14){p.aid++;strikeEnemies(p,95,60,40,4.0,{kx:3,launch:12,stun:20,hs:7,sh:5,bld:0.3});arcFx(p,2,1.2);ringFx(p.x+p.dir*40,p.y,20,100,10,'#fff2c0',8);sfx.slam();fxChargeUp(p);}
   if(t>=16&&t<=28&&buf.s2>0){buf.s2=0;p.ph=1;p.t=0;return true;}
   if(t>=28)p.st='idle';
  }else{
   p.sa=2;
   if(t===6){p.aid++;strikeEnemies(p,110,60,50,4.5,{kx:3,launch:12,stun:24,hs:9,sh:8});arcFx(p,1,1.4);ringFx(p.x+p.dir*60,p.y,20,130,12,'#fff2c0',10);dust(p.x,p.y);sfx.slam();fxChargeDown(p);}
   if(t>=22)p.st='idle';
  }
  return true;
 }
 if(k===3){
  if(p.ph===0){
   if(t<18){p.sa=2;if(t===9)ringFx(p.x,p.y,60,10,9,'#d6ecff',4);}
   if(t===18){p.aid++;p.x+=p.dir*10;strikeEnemies(p,210,84,110,9.0,{kx:6,launch:0,stun:26,hs:9,sh:7,bld:0.4});arcFx(p,0,2.0,'#a8e8ff');ringFx(p.x,p.y,20,170,10,'#ffffff',6);sfx.slam();fxBaldo(p,0);}
   if(t>=20&&t<=36&&buf.s3>0){buf.s3=0;p.ph=1;p.t=0;wmFace(p);return true;}
   if(t>=SK[3].len)p.st='idle';
  }else{
   if(t===4){p.aid++;strikeEnemies(p,170,76,90,4.0,{kx:3,launch:11,stun:20,hs:7,sh:5,shk:1,sd:300});arcFx(p,1,1.6,'#d0d0d8');ringFx(p.x+p.dir*50,p.y,20,130,10,'#d0d0d8',8);sfx.swing();fxBaldo(p,1);}
   if(t>=18)p.st='idle';
  }
  return true;
 }
 if(p.ph===0){
  p.sa=2;
  if(t===1){p.acc=0;p.n=0;ringFx(p.x,p.y,90,10,8,'#c795ff',5);}
  let add=1;
  if(buf.atk>0||buf.s4>0){buf.atk=0;buf.s4=0;add=2.5;}
  p.acc+=add;
  while(p.n<12&&p.acc>=8+p.n*4){
   p.aid++;
   strikeEnemies(p,150,70,150,1.5,{kx:0.4,launch:0,stun:10,hs:1,sh:1,shk:1,sd:150});
   arcFx(p,p.n%5,1.2,p.n%2?'#c795ff':'#e8d8ff');fxPhantom(p);
   if(p.n%2===0)sfx.swing();
   spark(p.x+rnd(-90,90),p.y+rnd(-30,30),rnd(20,90),3,'#c795ff');
   p.n++;
  }
  if(p.n>=12){p.ph=1;p.t=0;}
 }else{
  p.sa=2;
  if(t===4){p.aid++;strikeEnemies(p,150,70,150,1.5,{kx:1,launch:0,stun:14,hs:3,sh:2});arcFx(p,4,1.4,'#ffffff');fxPhantomEnd(p);}
  if(t===10||t===13||t===16){
   PR.push({k:'wave',x:p.x+p.dir*30,y:clamp(p.y+MV.y*(t-10)*3,LANE_T+8,LANE_B),z:p.z+24,vx:p.dir*11,dir:p.dir,life:44,hits:[],mul:6.5});
   arcFx(p,2,1.5,'#e8d8ff');sfx.wave();flashFx(0.12,5,'#c795ff');beamFx(p.x,p.y,24,p.dir*170,0,0,6,9,'#e8d8ff');
  }
  if(t>=28)p.st='idle';
 }
 return true;
}
function csk(p,k){
 const t=p.t,len=skDef(k).len;
 {
  if(t===6)ringFx(p.x+p.dir*50,p.y,70,10,14,'#ffd45a',6);
  if(t===20){p.aid++;strikeEnemies(p,130,60,30,3.6,{kx:8,launch:16,stun:24,hs:10,sh:9});arcFx(p,2);ringFx(p.x+p.dir*60,p.y,20,130,12,'#fff2c0',10);sfx.slam();}
  if(t>=len)p.st='idle';
 }
}
function cskPose(p,po){
 const k=p.k,t=p.t;
 {po.a1=t<20?3.0:0.2;po.a2=0.8;po.lean=t<20?-0.2:0.4;po.w=0;}
}
