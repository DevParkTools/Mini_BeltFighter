'use strict';
function pPanel(x,y,w,h,bg,bd){
 nrect('#2b1d1a',x,y,w,h);
 nrect(bd||'#ffd24a',x+1,y+1,w-2,h-2);
 nrect(bg||'#5a3426',x+2,y+2,w-4,h-4);
 lx.fillStyle='#7a4a34';
 lx.fillRect(x+3,y+3,w-6,1);
}
function uiBtn(x,y,w,h,label,f,sel){
 uiRects.push({x:x*PXK,y:y*PXK,w:w*PXK,h:h*PXK,f});
 nrect('#2b1d1a',x,y,w,h);
 nrect(sel?'#ffe27a':'#ffb35a',x+1,y+1,w-2,h-2);
 nrect(sel?'#e8583a':'#8a4a2a',x+2,y+2,w-4,h-4);
 lx.fillStyle=sel?'#ff8a5a':'#a8603a';
 lx.fillRect(x+3,y+3,w-6,1);
 lx.fillStyle=sel?'#b83a2a':'#6a3420';
 lx.fillRect(x+3,y+h-4,w-6,1);
 ptx(label,x+(w>>1),y+((h-9)>>1)+8,'#ffffff','center',1,false,false);
}
function wrap(text,maxW){
 lx.save();
 lx.setTransform(KR,0,0,KR,0,0);
 lx.font='11.5px '+FNT9;
 const out=[];
 let cur='';
 for(const ch of text){
  if(ch==='\n'){out.push(cur);cur='';continue;}
  const t=cur+ch;
  if(lx.measureText(t).width>maxW){out.push(cur);cur=ch;}else cur=t;
 }
 if(cur)out.push(cur);
 lx.restore();
 return out;
}
function pbar(x,y,w,h,f,c,cl,cd){
 lx.fillStyle='#2b1d1a';lx.fillRect(x-1,y-1,w+2,h+2);
 lx.fillStyle='#2a1c28';lx.fillRect(x,y,w,h);
 const fw=Math.round(w*clamp(f,0,1));
 if(fw>0){
  lx.fillStyle=c;lx.fillRect(x,y,fw,h);
  lx.fillStyle=cl;lx.fillRect(x,y,fw,1);
  lx.fillStyle=cd;lx.fillRect(x,y+h-1,fw,1);
 }
}
