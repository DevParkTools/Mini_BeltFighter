'use strict';
let AC=null;
function ensureAudio(){
 if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){AC=null;}}
 if(AC&&AC.state==='suspended')AC.resume();
}
function tone(f,d,type,vol,slide,bgm){
 if(!AC||AC.state!=='running')return;
 const k=OPT.mute?0:bgm?OPT.bgm:OPT.sfx;
 if(k<=0)return;
 const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;
 o.type=type||'square';
 o.frequency.setValueAtTime(f,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);
 g.gain.setValueAtTime((vol||0.06)*k,t);
 g.gain.exponentialRampToValueAtTime(0.0001,t+d);
 o.connect(g);g.connect(AC.destination);
 o.start(t);o.stop(t+d);
}
const sfx={
 hit:()=>tone(170,0.09,'sawtooth',0.08,0.4),
 swing:()=>tone(420,0.08,'triangle',0.05,0.5),
 jump:()=>tone(300,0.12,'square',0.03,1.8),
 dash:()=>tone(240,0.12,'sawtooth',0.04,0.5),
 wave:()=>tone(600,0.25,'sine',0.07,0.4),
 slam:()=>tone(80,0.35,'sawtooth',0.12,0.4),
 roar:()=>tone(90,0.6,'sawtooth',0.1,0.6),
 coin:()=>tone(880,0.08,'square',0.04,1.5),
 bow:()=>tone(700,0.1,'triangle',0.04,0.5),
 hurt:()=>tone(120,0.18,'sawtooth',0.1,0.5),
 ui:()=>tone(660,0.05,'square',0.03),
 up:()=>{tone(523,0.12,'square',0.05);setTimeout(()=>tone(659,0.12,'square',0.05),110);setTimeout(()=>tone(784,0.2,'square',0.05),220);},
 clear:()=>{tone(392,0.14,'square',0.05);setTimeout(()=>tone(523,0.14,'square',0.05),130);setTimeout(()=>tone(659,0.24,'square',0.05),260);}
};

function bgP(s){return s.split(' ').map(t=>t==='-'?null:+t);}
const TRK={
 title:{bpm:100,root:62,lt:'square',lv:0.04,bt:'triangle',bv:0.07,dv:1,
  lead:bgP('0 - 7 - 5 7 10 - 12 - 10 7 5 - 3 - 2 - 5 - 7 5 3 - 5 - 3 2 0 - - -'),
  bass:bgP('0 - 0 - 7 - 0 - -4 - -4 - 3 - -4 - -9 - -9 - -2 - -9 - -2 - -2 - 5 - -2 -'),
  dr:'k.s.k.s.k.s.k.sh'.slice(0,8)+'k.s.k.s.'},
 town:{bpm:84,root:60,lt:'triangle',lv:0.06,bt:'sine',bv:0.1,dv:0.5,
  lead:bgP('0 - 4 - 7 - 4 - 5 - 9 - 7 - 4 - 2 - 5 - 9 - 7 5 4 - 2 - 0 - - -'),
  bass:bgP('0 - 7 - 0 - 7 - 5 - 0 - 5 - 0 - 7 - 2 - 7 - 2 - 0 - 7 - 0 - - -'),
  dr:'..h...h.'},
 d1:{bpm:120,root:57,lt:'sawtooth',lv:0.03,bt:'square',bv:0.04,dv:1,
  lead:bgP('0 - 0 3 - 5 3 - 0 - 0 3 - 7 6 - 0 - 0 3 - 5 3 - 7 - 6 5 3 - 0 -'),
  bass:bgP('0 0 - 0 0 - 0 - 0 0 - 0 0 - 3 - 0 0 - 0 0 - 0 - 5 5 - 5 3 - 0 -'),
  dr:'k.hsk.hs'},
 d2:{bpm:72,root:64,lt:'sine',lv:0.09,bt:'sine',bv:0.1,dv:0.5,
  lead:bgP('12 - - 7 - - 10 - 7 - - - 3 - 5 - 10 - - 7 - - 3 - 5 - - - 0 - - -'),
  bass:bgP('0 - - - - - - - -4 - - - - - - - -5 - - - - - - - -7 - - - - - - -'),
  dr:'k.....h.'},
 d3:{bpm:144,root:52,lt:'square',lv:0.035,bt:'sawtooth',bv:0.045,dv:1.1,
  lead:bgP('0 0 - 1 0 - 3 - 0 0 - 1 0 - 5 3 7 - 8 7 5 - 3 - 1 0 - 1 3 - 0 -'),
  bass:bgP('0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 5 5 5 5 3 3 3 3 1 1 1 1 0 0 0 0'),
  dr:'KhshKhsh'},
 d4:{bpm:92,root:50,lt:'square',lv:0.03,bt:'triangle',bv:0.08,dv:0.8,
  lead:bgP('0 - 1 - 6 - 5 - 3 - 1 - 0 - - - 0 - 1 - 7 - 6 - 5 - 3 - 1 - 0 -'),
  bass:bgP('0 - - 0 - - 1 - 0 - - 0 - - 6 - 0 - - 0 - - 1 - 5 - - 3 - - 0 -'),
  dr:'k..hs.h.'},
 d5:{bpm:100,root:50,lt:'sawtooth',lv:0.03,bt:'sawtooth',bv:0.05,dv:1.1,
  lead:bgP('12 - - - 10 - - - 9 - - - 7 - - - 8 - - - 7 - - - 5 - 3 - 2 - - -'),
  bass:bgP('0 - - - 0 - 0 - -2 - - - -2 - -2 - -4 - - - -4 - -4 - -5 - - - -7 - - -'),
  dr:'k...s..k'},
 boss:{bpm:156,root:50,lt:'sawtooth',lv:0.035,bt:'square',bv:0.05,dv:1.2,
  lead:bgP('0 3 7 12 7 3 0 3 -2 2 5 10 5 2 -2 2 -4 0 3 8 3 0 -4 0 -5 -2 2 7 5 3 2 1'),
  bass:bgP('0 0 0 0 0 0 0 0 -2 -2 -2 -2 -2 -2 -2 -2 -4 -4 -4 -4 -4 -4 -4 -4 -5 -5 -5 -5 -5 -5 -5 -5'),
  dr:'KhsKKhsh'}
};
let BG=null,BGN=null,bgKey='',bgStep=0,bgNext=0;
function bgPick(){
 if(OPT.mute||OPT.bgm<=0)return null;
 if(mode==='title')return 'title';
 if(mode==='town'||mode==='result')return 'town';
 if(mode==='dungeon'&&D){
  if(D.map&&D.map[D.room]&&D.map[D.room].t==='b'&&!D.win)return 'boss';
  return 'd'+D.def.id;
 }
 return null;
}
function bgNote(f,t,d,type,v){
 const o=AC.createOscillator(),g=AC.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);
 g.gain.setValueAtTime(0.0001,t);
 g.gain.linearRampToValueAtTime(v,t+0.01);
 g.gain.exponentialRampToValueAtTime(0.0001,t+d);
 o.connect(g);g.connect(BG);o.start(t);o.stop(t+d+0.02);
}
function bgDrum(c,t,v){
 if(c==='k'||c==='K'){
  const o=AC.createOscillator(),g=AC.createGain();
  o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+0.12);
  g.gain.setValueAtTime(0.16*v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.16);
  o.connect(g);g.connect(BG);o.start(t);o.stop(t+0.18);
 }
 if(c==='s'||c==='h'||c==='K'){
  const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();
  s.buffer=BGN;f.type=c==='s'?'bandpass':'highpass';f.frequency.value=c==='s'?1800:7000;
  const d=c==='s'?0.12:0.04,vv=(c==='s'?0.08:0.035)*v;
  g.gain.setValueAtTime(vv,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  s.connect(f);f.connect(g);g.connect(BG);s.start(t);s.stop(t+d+0.02);
 }
}
function bgmTick(){
 if(!AC||AC.state!=='running')return;
 if(!BG){
  BG=AC.createGain();BG.gain.value=0.9;BG.connect(AC.destination);
  BGN=AC.createBuffer(1,Math.round(AC.sampleRate*0.3),AC.sampleRate);
  const ch=BGN.getChannelData(0);
  for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;
 }
 const key=bgPick(),now=AC.currentTime;
 if(key!==bgKey){
  bgKey=key;bgStep=0;bgNext=now+0.12;
  BG.gain.cancelScheduledValues(now);BG.gain.setValueAtTime(0.0001,now);BG.gain.linearRampToValueAtTime(0.9*OPT.bgm,now+0.5);
 }
 if(!key)return;
 const T=TRK[key],st=60/T.bpm/2,L=T.lead,B=T.bass;
 if(bgNext<now-0.3)bgNext=now+0.05;
 while(bgNext<now+0.3){
  const i=bgStep,li=i%L.length,bi=i%B.length,t=bgNext;
  const ln=L[li];
  if(ln!==null){
   let h=1;while(h<8&&L[(li+h)%L.length]===null)h++;
   bgNote(440*Math.pow(2,(T.root+ln-69)/12),t,Math.min(0.7,st*h*0.92),T.lt,T.lv);
  }
  const bn=B[bi];
  if(bn!==null){
   let h=1;while(h<8&&B[(bi+h)%B.length]===null)h++;
   bgNote(440*Math.pow(2,(T.root-12+bn-69)/12),t,Math.min(0.7,st*h*0.9),T.bt,T.bv);
  }
  const dc=T.dr[i%T.dr.length];
  if(dc!=='.')bgDrum(dc,t,T.dv);
  bgStep++;bgNext+=st;
 }
}
function applyVol(){if(BG&&bgKey&&!OPT.mute&&OPT.bgm>0){BG.gain.cancelScheduledValues(AC.currentTime);BG.gain.setValueAtTime(0.9*OPT.bgm,AC.currentTime);}}
function vib(ms){if(OPT.vib&&navigator.vibrate)navigator.vibrate(ms);}
