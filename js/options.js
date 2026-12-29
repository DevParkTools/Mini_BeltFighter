'use strict';
DPQuality.onChange(layout);
const optRow=(tab,type,label,k,o)=>Object.assign({tab,type,label,get:()=>type==='toggle'?!!OPT[k]:OPT[k],set:v=>{OPT[k]=+v;}},o);
const optTouch={when:()=>touchUI};
let optPaused=false;
DPSettings.setup({
 theme:{bg:'#fff3dc',text:'#2b1d1a',accent:'#ff8a3a',accentText:'#2b1d1a',line:'#2b1d1a',off:'#d8c3a5'},
 onChange(){saveOpt();applyVol();layout();},
 onOpen(){if(!VS&&playing()){openPause();optPaused=true;}},
 onClose(){if(optPaused){optPaused=false;menu=null;}},
 rows:[
  optRow('sound','range','배경음','bgm'),
  optRow('sound','range','효과음','sfx',{done:()=>sfx.hit()}),
  optRow('sound','toggle','소리 끄기','mute'),
  DPFX.row,
optRow('screen','toggle','화면 흔들림','shake'),
  optRow('control','range','버튼 크기','bsz',{min:.8,max:1.15,when:optTouch.when}),
  optRow('control','range','버튼 진하기','bop',{min:.2,max:1,when:optTouch.when}),
  optRow('control','toggle','왼손 모드','left',optTouch),
  optRow('control','toggle','진동','vib',optTouch),
  optRow('control','choice','키보드 이동','wasd',{options:[[0,'방향키'],[1,'WASD']],when:()=>!touchUI}),
  {tab:'game',type:'button',label:'저장 데이터 초기화',text:'지우기',danger:true,close:true,when:()=>!VS&&mode!=='title',run:()=>{optPaused=false;openReset();}},
  {tab:'game',type:'button',label:'대전 그만두기',text:'나가기',danger:true,close:true,when:()=>!!VS,run:()=>mp.leave()}
 ]
});
