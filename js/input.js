'use strict';
function press(k){buf[k]=9;}
function readMove(){
 let x=0,y=0;
 const wz=OPT.wasd;
 if(keys.ArrowLeft||(wz&&keys.KeyA))x-=1;
 if(keys.ArrowRight||(wz&&keys.KeyD))x+=1;
 if(keys.ArrowUp||(wz&&keys.KeyW))y-=1;
 if(keys.ArrowDown||(wz&&keys.KeyS))y+=1;
 if(stk.on){x+=stk.x;y+=stk.y;}
 if(npcGo){
  if(x!==0||y!==0||mode!=='town'||!playing())npcGo=null;
  else{
   const n=npcGo,ddx=n.x-P.x,ddy=n.y-P.y;
   if(Math.abs(ddx)<70&&Math.abs(ddy)<(n.prop?80:35)){npcGo=null;talk(n);}
   else{const dm=Math.hypot(ddx,ddy);x=ddx/dm;y=ddy/dm;}
  }
 }
 if(goTo){
  if(x!==0||y!==0||(mode!=='town'&&mode!=='dungeon')||!playing()||++goTo.t>300)goTo=null;
  else{
   const gdx=goTo.x-P.x,gdy=goTo.y-P.y;
   if(Math.abs(gdx)<10&&Math.abs(gdy)<8)goTo=null;
   else{const gm=Math.hypot(gdx,gdy);x=gdx/gm;y=gdy/gm;}
  }
 }
 const m=Math.hypot(x,y);
 if(m>1){x/=m;y/=m;}
 MV.x=x;MV.y=y;
}
function stickMove(px,py){
 let dx=px-stk.cx,dy=py-stk.cy;
 const m=Math.hypot(dx,dy),R=stk.rad;
 if(m>R){dx=dx/m*R;dy=dy/m*R;}
 stk.kx=dx;stk.ky=dy;
 if(Math.hypot(dx,dy)/R<0.2){stk.x=0;stk.y=0;}else{stk.x=dx/R;stk.y=dy/R;}
}
let invUI=null,shopUI=null,npcGo=null,tapN=null,goTo=null,tapG=null;
function playing(){return(mode==='town'||mode==='dungeon')&&!dlg&&!menu&&!invUI&&!shopUI&&!(D&&D.pick)&&!(VS&&!VS.live);}
function titleOY(){return(mode==='title'&&portrait)?(H-VH*S)/2:OY;}

cv.addEventListener('pointerdown',e=>{
 e.preventDefault();
 if(e.pointerType==='touch')touchUI=true;else if(e.pointerType==='mouse')touchUI=false;
 ensureAudio();
 const gx=(e.clientX-OX)/S,gy=(e.clientY-titleOY())/S;
 for(let i=uiRects.length-1;i>=0;i--){
  const r=uiRects[i];
  if(gx>=r.x&&gx<=r.x+r.w&&gy>=r.y&&gy<=r.y+r.h){r.f();return;}
 }
 if(!playing())return;
 try{cv.setPointerCapture(e.pointerId);}catch(_){}
 let npcHit=null;
 if(mode==='town'){
  const tx=gx+camX;
  for(const n of NPCS){
   if(onFloor(n)&&Math.abs(tx-n.x)<55*n.sc&&gy>n.y-130*n.sc&&gy<n.y+24){npcHit=n;break;}
  }
  tapN=npcHit?{id:e.pointerId,x:e.clientX,y:e.clientY,n:npcHit}:null;
  tapG=npcHit?null:{id:e.pointerId,x:e.clientX,y:e.clientY,wx:tx,wy:gy};
 }
 else if(mode==='dungeon')tapG={id:e.pointerId,x:e.clientX,y:e.clientY,wx:gx+camX,wy:gy};
 for(const k in BTN){
  const b=BTN[k];
  if(!touchUI)break;
  if(k==='talk'&&!(mode==='town'&&nearNpc()))continue;
  if((k==='s3'||k==='s4')&&!save.cls)continue;
  if(Math.hypot(e.clientX-b.x,e.clientY-b.y)<=b.rr*(npcHit?1:1.15)){tapN=null;tapG=null;b.down=e.pointerId;if(k==='sk')swp={id:e.pointerId,x:e.clientX,y:e.clientY,done:false};else press(k);return;}
 }
 if(touchUI&&(OPT.left?W-e.clientX:e.clientX)<W*0.55&&!stk.on&&(!portrait||e.clientY>VH*S)){
  stk.on=true;stk.id=e.pointerId;
  stk.cx=clamp(e.clientX,stk.rad+8,W-stk.rad-8);
  stk.cy=clamp(e.clientY,stk.rad+8,H-stk.rad-8);
  stk.x=0;stk.y=0;stk.kx=0;stk.ky=0;
 }
},{passive:false});
cv.addEventListener('pointermove',e=>{
 if(stk.on&&e.pointerId===stk.id){e.preventDefault();stickMove(e.clientX,e.clientY);}
 if(swp&&!swp.done&&e.pointerId===swp.id){
  e.preventDefault();
  const dx=e.clientX-swp.x,dy=e.clientY-swp.y,th=28*KU;
  if(Math.hypot(dx,dy)>th)fireSwipe(dx,dy);
 }
},{passive:false});
function fireSwipe(dx,dy){
 swp.done=true;
 if(!playing())return;
 if(Math.abs(dy)>Math.abs(dx))press(dy<0?'s1':'s2');
 else{if(dx!==0&&P.st!=='skill')P.dir=dx>0?1:-1;press('s0');}
}
function pointerEnd(e){
 if(swp&&swp.id===e.pointerId){
  if(!swp.done&&e.type==='pointerup'&&playing()){swp.done=true;press('s0');}
  swp=null;
 }
 if(tapG&&tapG.id===e.pointerId){
  const g=tapG;tapG=null;
  if(e.type==='pointerup'&&(mode==='town'||mode==='dungeon')&&playing()&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<14){
   goTo={x:clamp(g.wx,40,(mode==='town'?TOWN_W:ROOM_W)-40),y:clamp(g.wy,LANE_T+20,LANE_B-20),t:0};npcGo=null;
   ringFx(goTo.x,goTo.y,4,20,14,'#fff2c0',3);
  }
 }
 if(tapN&&tapN.id===e.pointerId){
  const t=tapN;tapN=null;
  if(e.type==='pointerup'&&mode==='town'&&playing()&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<14){
   if(nearNpc()===t.n)talk(t.n);else{npcGo=t.n;goTo=null;}
  }
 }
 if(e.pointerId===stk.id){stk.on=false;stk.id=-1;stk.x=0;stk.y=0;stk.kx=0;stk.ky=0;}
 for(const k in BTN)if(BTN[k].down===e.pointerId)BTN[k].down=-1;
}
cv.addEventListener('pointerup',pointerEnd);
cv.addEventListener('pointercancel',pointerEnd);
window.addEventListener('contextmenu',e=>e.preventDefault());

window.addEventListener('keydown',e=>{
 ensureAudio();
 const c=e.code;
 if(c.startsWith('Arrow')||c==='Space')e.preventDefault();
 if(e.repeat)return;
 keys[c]=true;
 if(!playing()){uiKey(c);return;}
 if(c==='Escape'||c==='KeyP'){openPause();return;}
 const k=(OPT.wasd?KEYS_B:KEYS_A)[c];
 if(k)press(k);
});
window.addEventListener('keyup',e=>{keys[e.code]=false;});
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&!VS){writeSave();if(playing())openPause();}
});
window.addEventListener('pagehide',writeSave);
window.addEventListener('resize',layout);
window.addEventListener('orientationchange',()=>setTimeout(layout,120));
