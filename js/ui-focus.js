'use strict';
let uiFX=0,uiFY=0,uiFA=false,uiBase=0;
function uiOverlay(){return !!(dlg||menu||invUI||shopUI||(mode==='dungeon'&&D&&D.pick)||mode==='result'||mode==='over'||mode==='title');}
function uiFocusIdx(){
 let b=-1,bd=1e9;
 for(let i=uiBase;i<uiRects.length;i++){
  const r=uiRects[i],d=Math.abs(r.x+r.w/2-uiFX)+Math.abs(r.y+r.h/2-uiFY);
  if(d<bd){bd=d;b=i;}
 }
 return b;
}
function uiFocusMove(c){
 const dx=c==='ArrowRight'?1:(c==='ArrowLeft'?-1:0),dy=c==='ArrowDown'?1:(c==='ArrowUp'?-1:0);
 const n=uiRects.length;
 if(n<=uiBase)return false;
 if(!uiFA){
  uiFA=true;
  const r=uiRects[uiBase];uiFX=r.x+r.w/2;uiFY=r.y+r.h/2;
  return true;
 }
 const cur=uiFocusIdx();
 let best=-1,bs=1e9;
 for(let i=uiBase;i<n;i++){
  if(i===cur)continue;
  const r=uiRects[i],vx=r.x+r.w/2-uiFX,vy=r.y+r.h/2-uiFY;
  let s;
  if(dx){if(vx*dx<=4)continue;s=Math.abs(vx)+Math.abs(vy)*2.5;}
  else{if(vy*dy<=4)continue;s=Math.abs(vy)+Math.abs(vx)*2.5;}
  if(s<bs){bs=s;best=i;}
 }
 if(best>=0){const r=uiRects[best];uiFX=r.x+r.w/2;uiFY=r.y+r.h/2;}
 return true;
}
function drawFocus(){
 if(!uiFA||!uiOverlay())return;
 const i=uiFocusIdx();
 if(i<0)return;
 const r=uiRects[i],oy=titleOY();
 ctx.save();
 ctx.setTransform(DPR,0,0,DPR,0,0);
 ctx.strokeStyle=(time>>3)%2?'#ffe27a':'#ffffff';
 ctx.lineWidth=2;
 ctx.strokeRect(OX+r.x*S-2,oy+r.y*S-2,r.w*S+4,r.h*S+4);
 ctx.restore();
}
function uiKey(c){
 if(c==='Escape'&&mode==='title'&&titleSlots&&!menu){titleSlots=false;return;}
 if(uiOverlay()&&!menu&&c.startsWith('Arrow')&&uiFocusMove(c))return;
 if(uiFA&&(c==='Enter'||c==='Space'||c==='KeyJ'||c==='KeyE'||c==='KeyZ')){
  const i=uiFocusIdx();
  if(i>=0&&uiRects[i].f){const f=uiRects[i].f;uiFA=false;f();return;}
 }
 if(c==='Enter'||c==='Space'||c==='KeyJ'||c==='KeyE'||c==='KeyZ'){if(uiPrimary)uiPrimary();return;}
 if(c.startsWith('Digit')){const n=parseInt(c.slice(5),10)-1;if(uiNum[n])uiNum[n]();return;}
 if(c==='Escape'){
  if(shopUI){shopUI=null;}
  else if(invUI){invUI=null;openPause();}
  else if(menu){menu=null;}
  else if(dlg){dlg=null;}
  return;
 }
 if(menu&&(c==='ArrowUp'||c==='ArrowDown')){
  const n=menu.items.length;
  menu.sel=(menu.sel+(c==='ArrowDown'?1:n-1))%n;
 }
}
