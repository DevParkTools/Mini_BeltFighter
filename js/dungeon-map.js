'use strict';
function startDungeon(id,dif){
 const def=DUNGEONS[id-1];
 D={def,room:0,wave:0,wcd:0,cleared:false,win:false,winT:0,boss:null,gold:0,exp:0,kills:0,frames:0,mc:0,hit:0,dif:dif||0,coin:3,items:[]};
 mode='dungeon';E=[];PR=[];PT=[];TX=[];DR=[];dlg=null;menu=null;
 healFull();resetP(70,440);
 P.cd.fill(0);P.rage=0;
 camX=0;
 D.map=buildMap(def);
 enterRoom(0,'start');
}
const DOORX=750;
function buildMap(def){
 const pool=def.rooms[0].concat(def.rooms[1],def.rooms[2]),L=[];
 const make=(l,t)=>({l,row:0,t,w:t==='m'?[pool[Math.min(pool.length-1,l+rndi(0,1))]]:(t==='e'?def.rooms[2]:(t==='b'?def.rooms[3]:[])),next:[],cleared:false,vis:false});
 const roll=l=>{const r=Math.random();if(l===1)return r<0.85?'m':'t';return r<0.55?'m':(r<0.75?'e':(r<0.85?'t':'r'));};
 for(let l=0;l<LYR;l++){
  const n=(l===0||l===LYR-1)?1:rndi(2,3),a=[];
  for(let k=0;k<n;k++)a.push(l===0?'m':(l===LYR-1?'b':roll(l)));
  if(l===2)a[0]='e';
  if(l===3)a[n-1]='t';
  if(l===LYR-2)a[rndi(0,n-1)]='r';
  L.push(a.map(t=>make(l,t)));
 }
 const m=[],id=[];
 for(let l=0;l<LYR;l++){id.push([]);for(let k=0;k<L[l].length;k++){L[l][k].row=k;id[l].push(m.length);m.push(L[l][k]);}}
 const link=(l,i,j)=>{const nx=m[id[l][i]].next;if(!nx.includes(id[l+1][j]))nx.push(id[l+1][j]);};
 for(let l=0;l<LYR-1;l++){
  const a=id[l].length,b=id[l+1].length;
  for(let i=0;i<a;i++){
   if(a===1){for(let j=0;j<b;j++)link(l,i,j);continue;}
   const j=Math.round(i*(b-1)/(a-1));
   link(l,i,j);
   if(b>1&&Math.random()<0.5)link(l,i,j>0?j-1:j+1);
  }
  for(let j=0;j<b;j++)if(!id[l].some(q=>m[q].next.includes(id[l+1][j])))link(l,b===1?0:Math.round(j*(a-1)/(b-1)),j);
 }
 return m;
}
function enterRoom(i){
 D.room=i;D.wave=0;D.wcd=0;D.cleared=false;D.boss=null;D.pick=false;
 E=[];PR=[];DR=[];PT=[];TX=[];
 const r=D.map[i];
 r.vis=true;
 const y=clamp(P.y,LANE_T+20,LANE_B-10);
 resetP(70,y);
 camX=0;
 banner_(D.def.name,NT[r.t].n+' · '+(r.l+1)+' / '+LYR);
 if(r.t==='t'){
  r.cleared=true;D.cleared=true;
  const rw=DIFF[D.dif].rw;
  drop('eq',DOORX,y,makeEq(1));
  for(let k=0;k<5;k++)drop('gold',DOORX-120+k*60,LANE_T+60+k*18,Math.round(rndi(60,100)*rw*(D.def.id)));
  drop('herb',DOORX,LANE_T+80,1);drop('pot',DOORX+40,LANE_T+90,1);
  banner_('비상금 발견!','떨어진 것들을 주우세요');sfx.clear();
  return;
 }
 if(r.t==='r'){
  r.cleared=true;D.cleared=true;
  P.hp=Math.min(P.maxHp,Math.round(P.hp+P.maxHp*0.45));P.mp=P.maxMp;
  banner_('이불 속','5분만 누웠다 · 체력 45% 회복');sfx.up();
  return;
 }
 spawnWave();
}
function chooseNode(i){
 const hp=P.hp,mp=P.mp;
 enterRoom(i);
 P.hp=hp;P.mp=mp;
 if(D.map[i].t==='r'){P.hp=Math.min(P.maxHp,Math.round(hp+P.maxHp*0.45));P.mp=P.maxMp;}
 sfx.ui();
}
function spawnWave(){
 const wl=D.map[D.room].w[D.wave];
 wl.forEach((k,i)=>{
  let x=D.wave===0?clamp(480+i*190+rnd(-30,30),400,ROOM_W-200):clamp(camX+VW-60+i*60,500,ROOM_W-140);
  let y=rnd(LANE_T+25,LANE_B-8);
  const e=spawnEnemy(k,x,y);
  if(D.map[D.room].t==='e'){e.hp=e.maxHp=Math.round(e.maxHp*1.35);}
  if(e.boss){
   e.x=ROOM_W-420;e.y=440;e.active=true;D.boss=e;
   banner_('BOSS',e.t.n);shake=8;sfx.roar();
  }
 });
 if(D.wave>0)banner_('WAVE '+(D.wave+1),'');
}
