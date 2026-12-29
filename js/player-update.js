'use strict';
function updPlayer(){
 const p=P;
 for(let i=0;i<5;i++)if(p.cd[i]>0)p.cd[i]--;
 if(p.rage>0){p.rage--;if(time%5===0)spark(p.x,p.y,rnd(8,60),1,'#ff5a3a');}
 if(p.pcd>0)p.pcd--;
 if(p.mcd>0)p.mcd--;
 if(p.inv>0)p.inv--;
 if(p.sa>0)p.sa--;
 p.mp=Math.min(p.maxMp,p.mp+0.15);
 if(comboT>0&&--comboT===0)combo=0;
 switch(p.st){
  case 'idle':case 'walk':{
   if(freeActions(p))break;
   const spd=mode==='town'?2.8*TOWN_RUN:2.8;
   p.x+=MV.x*spd;p.y+=MV.y*spd*0.72;
   if(MV.x>0.1)p.dir=1;else if(MV.x<-0.1)p.dir=-1;
   if(MV.x||MV.y){p.st='walk';p.walkT++;if(mode==='town'&&p.walkT%9===0)dust(p.x,p.y);}else p.st='idle';
   break;
  }
  case 'atk':{
   const a=ATK[p.combo];
   p.t++;
   if(p.t<a.hit)p.x+=p.dir*a.lunge*0.6;
   if(p.t===a.hit){p.aid++;strikeEnemies(p,a.reach,a.depth,12,a.mul,a);}
   if(p.t>=a.hit+3&&atkCancel(p))break;
   if(p.t>=a.len)p.st='idle';
   break;
  }
  case 'skill':{
   const k=p.k;
   p.t++;
   if(p.z>0&&k!==1)p.vz=0;
   if(wmSk(p))break;
   if(k===0){
    if(p.t>=3&&p.t<=11){
     p.x+=p.dir*17;
     if(p.t%3===0){p.aid++;strikeEnemies(p,70,52,30,1.1,{kx:2,launch:0,stun:10,hs:2,sh:2});arcFx(p,3);}
     if(p.t%2===0)dust(p.x,p.y);
    }
    if(p.t===13){p.aid++;strikeEnemies(p,110,56,40,3.0,{kx:6,launch:13,stun:16,hs:7,sh:6});arcFx(p,2);ringFx(p.x,p.y,20,110,10,'#9fe0ff',8);sfx.slam();}
    if(p.t>=SK[0].len)p.st='idle';
   }else if(k===1){
    if(p.t===6){
     p.vz=7.5;p.aid++;
     strikeEnemies(p,92,46,22,2.4,{kx:3,launch:15,stun:10,hs:6,sh:5});
     arcFx(p,4);sfx.swing();
    }
    if(p.t>6){p.vz-=GRAV;p.z+=p.vz;if(p.z<0){p.z=0;p.vz=0;}}
    if(p.t>=SK[1].len&&p.z<=0){p.z=0;p.vz=0;p.st='idle';}
   }else if(k>=3){
    csk(p,k);
   }else{
    if(p.t>=8&&p.t<=32&&p.t%6===2){
     p.aid++;
     strikeEnemies(p,125,60,125,0.9,{kx:1.5,launch:0,stun:12,hs:3,sh:2});
     ringFx(p.x,p.y,30,130,10,'#ffd27a',8);sfx.swing();
    }
    if(p.t===40){
     p.aid++;
     strikeEnemies(p,140,64,140,2.2,{kx:7,launch:13,stun:20,hs:8,sh:7});
     ringFx(p.x,p.y,40,160,14,'#fff2c0',12);sfx.slam();
    }
    if(p.t>=SK[2].len)p.st='idle';
   }
   break;
  }
  case 'jump':case 'jatk':{
   for(let i=0;i<5;i++)if(buf[SKK[i]]>0&&trySkill(i)){p.vz=0;break;}
   if(p.st==='skill')break;
   p.vz-=GRAV;p.z+=p.vz;
   p.x+=MV.x*2.2;p.y+=MV.y*1.4;
   if(p.st==='jump'){
    if(MV.x>0.1)p.dir=1;else if(MV.x<-0.1)p.dir=-1;
    if(buf.atk>0){buf.atk=0;p.st='jatk';p.t=0;sfx.swing();}
   }else{
    p.t++;
    if(p.t===3||p.t===9||p.t===15){
     p.aid++;
     strikeEnemies(p,80,44,16,0.9,{kx:2,launch:0,stun:12});
     sfx.swing();
    }
   }
   if(p.z<=0){p.z=0;p.vz=0;p.st='idle';dust(p.x,p.y);}
   break;
  }
  case 'dash':{
   p.t++;
   p.x+=p.dir*(9-p.t*0.45);p.y+=MV.y*1.2;
   if(p.t%3===0)dust(p.x,p.y);
   if(p.t>=7&&buf.atk>0){buf.atk=0;startAtk(p,0);break;}
   if(p.t>=16)p.st='idle';
   break;
  }
  case 'hurt':{
   p.t++;p.x+=p.vx;p.vx*=0.85;
   if(p.t>=p.stun){p.st='idle';p.inv=Math.max(p.inv,25);}
   break;
  }
  case 'air':{
   p.vz-=GRAV;p.z+=p.vz;p.x+=p.vx;p.vx*=0.985;
   if(p.z<=0){
    p.z=0;
    if(Math.abs(p.vz)>6&&!p.bounced){p.vz=-p.vz*0.35;p.bounced=true;p.z=0.01;shake=Math.max(shake,3);dust(p.x,p.y);}
    else{
     p.vz=0;p.vx=0;p.bounced=false;
     if(p.dying){p.st='dead';p.t=0;}else{p.st='down';p.t=0;}
    }
   }
   break;
  }
  case 'down':p.t++;if(p.t>=36){p.st='getup';p.t=0;}break;
  case 'getup':p.t++;p.inv=Math.max(p.inv,20);if(p.t>=14){p.st='idle';p.inv=70;}break;
  case 'dead':p.t++;if(p.t===70&&mode!=='over')showOver();break;
 }
 if(p.st==='idle'&&p.z>0){p.st='jump';p.vz=0;}
 const lim=mode==='town'?TOWN_W:ROOM_W;
 const maxX=(mode==='dungeon'&&D&&!D.cleared)?ROOM_W-110:lim-30;
 p.x=clamp(p.x,30,maxX);
 p.y=clamp(p.y,LANE_T+8,LANE_B);
}
