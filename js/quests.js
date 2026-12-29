'use strict';
function banner_(text,sub){banner={text,sub,life:110,max:110};}
function toast(s){toasts.push({s,life:150});if(toasts.length>4)toasts.shift();}

function qProg(q){
 if(q.type==='item')return Math.min(save[q.target],q.n);
 const s=save.q[q.id];
 return s?Math.min(s.p,q.n):0;
}
function qState(q){
 const s=save.q[q.id];
 if(s&&s.s===2)return 'done';
 if(q.req&&!(save.q[q.req]&&save.q[q.req].s===2))return 'locked';
 if(!s)return 'avail';
 return qProg(q)>=q.n?'ready':'act';
}
function questKill(e){
 for(const q of QUESTS){
  const s=save.q[q.id];
  if(!s||s.s!==1)continue;
  if(q.type==='kill'&&q.target==='goblin'&&(e.k==='goblin'||e.k==='archer'))s.p++;
  else if(q.type==='boss'&&q.target===e.k)s.p=1;
  else continue;
  if(s.p>=q.n&&!s.noti){s.noti=1;toast('심부름 끝! 거실에서 검사받으세요');}
 }
}
function questItemCheck(){
 for(const q of QUESTS){
  const s=save.q[q.id];
  if(q.type==='item'&&s&&s.s===1&&save[q.target]>=q.n&&!s.noti){s.noti=1;toast('심부름 끝! 거실에서 검사받으세요');}
 }
}
function qMark(n){
 let m='';
 for(const q of QUESTS){
  if(q.giver!==n.id)continue;
  const st=qState(q);
  if(st==='ready')return '?';
  if(st==='avail')m='!';
 }
 return m;
}
