'use strict';
function startTown(x,f){
 mode='town';D=null;E=[];PR=[];PT=[];TX=[];DR=[];dlg=null;menu=null;res=null;
 TF=f||1;
 if(!P)P=newPlayer();
 healFull();resetP(x||300,440);
 if(TF===1){const d=spawnEnemy('dummy',1400,452);d.active=true;}
 camX=clamp(P.x-VW*0.4,0,TOWN_W-VW);
 writeSave();
}
function onFloor(n){return n.f===0||(n.f||1)===TF;}
function liftMenu(){
 menu={title:'계단',lines:['현재 '+FLOORS[TF-1]],sel:0,items:FLOORS.map((t,i)=>({t,f:()=>{menu=null;if(i+1===TF)return;startTown(1540,i+1);banner_(FLOORS[i],'돼지우리 우리 집');sfx.ui();}})).concat([{t:'취소',f:()=>{menu=null;}}])};
}
