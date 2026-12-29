'use strict';
function openQuestLog_(){openQuestLog();}
function openNewConfirm(){
 menu={title:'새로 시작할까요?',lines:['기존 저장 데이터가 삭제됩니다.'],sel:0,items:[
  {t:'취소',f:()=>{menu=null;}},
  {t:'새로 시작',f:()=>{menu=null;newGame();}}
 ]};
}
function newGame(){
 save=defSave();save.started=true;writeSave();P=null;
 startTown(110);
 say('엄마의 목소리',['석 달 동안 방을 안 치웠더니, 방이 미궁이 되었다.','양말이 걸어 다니고 먼지뭉치가 이빨을 드러냈다. 잠옷 차림의 당신은 빗자루를 들었다.','머리 위 ! 표시가 있는 엄마에게 [대화] 버튼(PC는 Space키)으로 말을 걸어보자. 곰인형으로 연습할 수 있고, 오른쪽 끝 계단으로 2층과 3층(내 방 문)에 갈 수 있다.'],null);
}
let lastT=performance.now(),acc=0;
const DT=1000/60;
function loop(now){
 let d=Math.min(100,now-lastT);lastT=now;
 if(Math.abs(d-DT)<1.5)d=DT;
 acc+=d;
 while(acc>=DT-0.01){
  acc-=DT;
  if(playing())step();else time++;
 }
 try{draw();}catch(err){showErr(err);}
 requestAnimationFrame(loop);
}

function showErr(err){
 try{
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#300';ctx.fillRect(0,0,cv.width,Math.min(cv.height,140));
  ctx.fillStyle='#fff';ctx.font='14px sans-serif';
  const m=String(err&&err.stack||err).split('\n').slice(0,5);
  for(let i=0;i<m.length;i++)ctx.fillText(m[i].slice(0,120),8,22+i*20);
 }catch(e2){}
}
window.addEventListener('error',e=>showErr(e.error||e.message));
const FTXT='가간갇갈갑강개객거건걸검것게격견경계고곰공과괄교구굴궁그극금기길김까깡깨꺼꼬꼭꼴꼼꾸꿀꿔끄끗끝끼나난날남납낮내냈너넣네녁년노놈높누눕는늘능늪니닌닝다단닫달담당대더덜데도돈돌동돼됐되된됩두뒤드득든들디딩따때떨또라락랐래러레려력로록롭롯롱료루률르른를름릎리림마막만말매머먹먼멀멍면명모목몫못몽무묵문묻물뭉뭐미민밀밑바받발밥방배백버번벌벨벼벽보복본봤부분불비빗빠빨사삭산삼상새샌생서석선설성세센소속손솔쇼수순술숨스슬습승시식신실심쌓쌩쓰쓸아안않알앞야약양어엄업없었엌에엔여역연열영오온옷와완왕요욕용우운울워원웠웬위유으은을음의이인일임입있자작잖잠장재저적전절점정제져조족존졸좀종주준줄중줘지직진질짐집짜짝째쪽찌차착참찼창찾책천청체쳐초촌최추축충취층치칠침카컵켜코콜콤키킬타탁탑탕태택탭터털템통투트튼틀티팀파판패팬페포폭표풍프피필핑하학한할합해했행향험혀현형홈화확환회획효후히힘0123456789!?';
const fontReady=Promise.race([
 Promise.all([document.fonts.load('20px Jua',FTXT),document.fonts.load('20px "Black Han Sans"',FTXT)]),
 new Promise(r=>setTimeout(r,2500))
]);
Promise.all([fontReady,...[ATI,TTI,TPI,DOORI].map(i=>i.decode().catch(()=>{}))]).then(()=>{
 artInit();
 layout();
 setInterval(bgmTick,50);
 requestAnimationFrame(loop);
});
