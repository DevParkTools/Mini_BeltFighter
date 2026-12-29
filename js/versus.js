'use strict';
let VS=null,vsKeep=null,vsSlot=0,vsN=0,vsWait=0;
function vsRevive(){
 P.hp=P.maxHp;P.mp=P.maxMp;P.dying=false;P.st='idle';P.t=0;P.z=0;P.vx=0;P.vz=0;P.inv=120;P.bounced=false;
 combo=0;comboT=0;banner_('다시 일어났다','등짝은 아직 얼얼하다');sfx.up();
}
function vsAdd(n){
 const pool=D.def.rooms[Math.min(2,Math.floor(vsN/3))][0];
 for(let i=0;i<n&&E.length<9;i++){
  const e=spawnEnemy(pool[(vsN+i)%pool.length],clamp(P.x+(i%2?-1:1)*rnd(200,380),60,ROOM_W-60),rnd(LANE_T+25,LANE_B-8));
  e.active=true;
 }
}
function vsWave(){
 let live=0;
 for(let i=0;i<E.length;i++)if(!E[i].dying&&E[i].st!=='dead')live++;
 if(vsWait>0)vsWait--;
 if(live<=1&&vsWait===0){vsWait=40;vsN++;vsAdd(Math.min(5,3+Math.floor(vsN/4)));}
}

let vsQuitAt=0;
function vsQuit(){
 const n=Date.now();
 if(n-vsQuitAt<2500){mp.leave();return;}
 vsQuitAt=n;
 mp.toast('한 번 더 누르면 대전을 그만둡니다');
}

const mp=DPMulti.setup({
 game:'Mini_BeltFighter',version:1,title:'남매 청소 대결',desc:'90초 동안 쓰레기를 더 많이 치우면 승리. 6마리마다 상대 방에 쓰레기를 던집니다.',
 rule:'score',time:90,unit:'점',aiScore:[1500,2600,4200],aiStep:100,attackEvery:600,attackText:'남매가 쓰레기를 던졌다!',hudTop:6,
 theme:{accent:'#ff7a3a',accentInk:'#ffffff',bg:'#fff0d8',ink:'#2b1d1a',line:'#2b1d1a',font:'Jua,sans-serif'},
 launcher:{text:'남매 청소 대결',css:'right:14px;top:calc(env(safe-area-inset-top,0px) + 14px)',when:()=>mode==='title'&&!titleSlots&&!menu},
 onPrepare(m){
  ensureAudio();
  if(!VS){vsKeep=save;vsSlot=curSlot;}
  VS=m;
  const st=vsKeep.set;
  save=defSave();save.started=true;save.lv=6;save.set=st;save.pot=2;save.mpot=2;
  P=newPlayer();vsN=0;vsWait=0;
  startDungeon(1+Math.floor(m.rand()*3),0);
  E=[];
  resetP(ROOM_W/2,440);camX=ROOM_W/2-VW*0.42;
  DPMulti.withSeed(m.seed,()=>vsAdd(3));
 },
 getScore:()=>D?D.kills*100:0,
 onAttack(n){vsAdd(Math.min(4,1+n));shake=Math.max(shake,8);vib(50);},
 onExit(){VS=null;save=vsKeep;curSlot=vsSlot;P=null;toTitle();}
});
{
 const s=document.createElement('style');
 s.textContent='@media(orientation:portrait){.hud{top:calc(env(safe-area-inset-top,0px) + 118px)!important}}';
 document.getElementById('dp-multi').shadowRoot.appendChild(s);
}
