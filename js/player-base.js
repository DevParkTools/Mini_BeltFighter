'use strict';
function newPlayer(){
 const p={isP:true,x:200,y:430,z:0,vx:0,vy:0,vz:0,dir:1,st:'idle',t:0,k:0,combo:0,aid:0,inv:0,stun:0,cd:[0,0,0,0,0],pcd:0,mcd:0,r:14,walkT:0,bounced:false,dying:false};
 p.maxHp=hpFor(save.lv);p.maxMp=mpFor(save.lv);p.hp=p.maxHp;p.mp=p.maxMp;
 return p;
}
function healFull(){P.maxHp=hpFor(save.lv);P.maxMp=mpFor(save.lv);P.hp=P.maxHp;P.mp=P.maxMp;}
function resetP(x,y){
 P.x=x;P.y=y;P.z=0;P.vx=0;P.vz=0;P.st='idle';P.t=0;P.inv=40;P.dying=false;P.bounced=false;
 combo=0;comboT=0;
}
function spawnEnemy(k,x,y){
 const t=ET[k];
 const e={k,t,x,y,z:0,vx:0,vy:0,vz:0,dir:-1,hp:t.hp,maxHp:t.hp,st:'idle',stT:0,cd:rndi(30,90),aidP:-1,r:14*t.sc,inv:0,flash:0,jug:0,active:false,walkT:rnd(0,6),armor:!!t.armor,boss:!!t.boss,dummy:!!t.dummy,mv:false,am:'',ph:0,hit:0,hd:1,dying:false,bounced:false,remove:false,fade:0,cy:y,hitDone:false};
 if(D&&D.dif){const f=DIFF[D.dif];e.hp=Math.round(e.hp*f.hp);e.maxHp=e.hp;}
 E.push(e);
 return e;
}
