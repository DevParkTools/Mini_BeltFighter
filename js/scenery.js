'use strict';
function mkSky(stops,h){
 const c=newBuf(8,h);
 const n=stops.length-1;
 for(let y=0;y<h;y++){
  const t=y/(h-1)*n,i=Math.min(n-1,Math.floor(t)),fr=t-i;
  for(let x=0;x<8;x++){
   const th=(BAYER[(y&3)*4+(x&3)]+0.5)/16;
   bp(fr>th?stops[i+1]:stops[i],x,y);
  }
 }
 return c;
}
function mkRidge(col,hi,sh,period,baseY,amp,seed,h){
 const c=newBuf(period,h);
 const tops=[];
 for(let x=0;x<=period;x++){
  const t=(x%period)/period*TAU;
  let f=0.5+0.28*Math.sin(t*2+seed)+0.17*Math.sin(t*3+seed*2.1)+0.09*Math.sin(t*7+seed*0.7);
  f=clamp(f,0,1);
  tops.push(Math.round(baseY-amp*f));
 }
 for(let x=0;x<period;x++){
  const top=tops[x],down=tops[x+1]>top;
  const base=down?sh:col;
  bf(base,x,top,1,h-top);
  bf(hi,x,top,1,down?1:2);
  for(let y=top+12;y<top+22&&y<h;y++)if(((x+y)&1)===0)bp(sh,x,y);
  if(top+22<h)bf(sh,x,top+22,1,h-top-22);
  if(down)for(let y=top+2;y<top+10;y++)if(((x*3+y)&3)===0)bp(col,x,y);
 }
 return c;
}
function mkFloor(c1,c2,ln,hi,fh){
 const TWd=96;
 const c=newBuf(TWd,fh);
 bf(ln,0,0,TWd,fh);
 let y=0,r=0,rh=9;
 const mid=mixH(c1,c2,0.5);
 const pal=[c1,c2,mid];
 while(y<fh){
  const h=Math.min(rh,fh-y);
  const wd=y<30?16:(y<62?24:(y<98?32:48));
  const off=(r%2)*(wd/2);
  const cnt=TWd/wd;
  for(let k=-1;k<=cnt;k++){
   const x=k*wd+off,idx=((k%cnt)+cnt)%cnt;
   const hs=hh(idx*31+wd,r*17+7);
   const base=pal[hs%3];
   for(const dx of[0,TWd,-TWd]){
    const xx=x+dx;
    if(xx>=TWd||xx+wd<=0)continue;
    bf(base,xx+1,y+1,wd-1,h-1);
    bf(hi,xx+1,y+1,wd-1,1);
    bf(shd(base,0.82),xx+1,y+h-2,wd-1,1);
    bp(shd(base,1.18),xx+2+(hs%(wd-4)),y+2+((hs>>4)%Math.max(1,h-4)));
    bp(shd(base,0.8),xx+3+((hs>>3)%(wd-5)),y+3+((hs>>7)%Math.max(1,h-5)));
   }
  }
  y+=h;r++;
  rh=Math.min(26,rh+2);
 }
 return c;
}
function mkBricks(w,h,rowH,bw,base,mortar,seed){
 const c=newBuf(w,h);
 bf(mortar,0,0,w,h);
 const rows=Math.ceil(h/rowH);
 const per=Math.round(w/bw);
 for(let r=0;r<rows;r++){
  const off=(r%2)*(bw/2);
  for(let k=-1;k<=per;k++){
   const hs=hh(((k%per)+per)%per+seed,r+seed*3);
   const col=shd(base,0.88+(hs%5)*0.06);
   for(const dx of[0,w,-w]){
    const x=k*bw+off+dx;
    if(x>=w||x+bw<=0)continue;
    bf(col,x+1,r*rowH+1,bw-1,rowH-1);
    bf(shd(col,1.2),x+1,r*rowH+1,bw-1,1);
    bf(shd(col,0.78),x+1,r*rowH+rowH-2,bw-1,1);
    if(hs%4===0)bp(shd(col,0.75),x+3+(hs%(bw-6)),r*rowH+3);
    if(hs%7===0)bp(shd(col,1.25),x+4+(hs%(bw-8)),r*rowH+2+(hs%3));
   }
  }
 }
 return c;
}
function mkCloud(){
 const c=newBuf(64,26);
 const parts=[[14,16,9],[26,11,12],[40,15,10],[52,17,7],[32,18,10]];
 for(const p of parts)bdisc('#dbe9f6',p[0],p[1]+2,p[2]);
 for(const p of parts)bdisc('#ffffff',p[0],p[1],p[2]);
 for(let x=0;x<64;x++)for(let y=15;y<24;y++)if(((x+y)&1)===0)bp('#e4eef8',x,y);
 return c;
}
function mkTree(){
 const c=newBuf(80,100);
 bf('#5a3a1c',34,52,12,46);bf('#3f2813',42,52,4,46);bf('#7a5230',34,52,2,46);
 bf('#3f2813',30,94,20,4);
 const blobs=[[40,30,26],[20,46,18],[60,46,18],[40,52,16]];
 for(const b of blobs)bdisc('#2f6f33',b[0],b[1]+3,b[2]);
 for(const b of blobs)bdisc('#3f8a3f',b[0],b[1],b[2]);
 for(const b of blobs)bdisc('#58a84e',b[0]-4,b[1]-6,Math.round(b[2]*0.6));
 for(let i=0;i<60;i++){
  const x=hh(i,3)%76+2,y=hh(i,9)%62+6;
  let inside=false;
  for(const b of blobs){const dx=x-b[0],dy=y-b[1];if(dx*dx+dy*dy<(b[2]-3)*(b[2]-3))inside=true;}
  if(inside)bp(hr(i,1)>0.5?'#8bd070':'#2a5e2c',x,y);
 }
 return bakeOutline(c,'#1d3a1c');
}
function mkLamp(){
 const c=newBuf(20,90);
 bf('#3a3340',8,12,4,78);bf('#564c60',8,12,1,78);
 bf('#2a2430',4,86,12,4);
 bf('#2a2430',4,4,12,10);bf('#ffe9a0',5,5,10,8);bf('#fff7d0',6,6,4,4);
 bf('#2a2430',3,2,14,3);bf('#2a2430',7,0,6,3);
 return bakeOutline(c,'#2b1d1a');
}
function mkGlowFlame(){
 const c=newBuf(9,13);
 bdisc('#ff7a1a',4,8,3);bdisc('#ffb53a',4,7,2);
 bpoly('#ff7a1a',[1,8,4,0,7,8]);bpoly('#ffd35a',[2,9,4,3,6,9]);bp('#fff6c8',4,8);
 return c;
}

const AS={};
function mkHouse(w,h,wall,roof,label){
 const wl=Math.round(w/PXK),hl=Math.round(h/PXK),ov=10,rh=Math.round(62/PXK);
 const cw=wl+ov*2+4,ch=hl+rh+4;
 const c=newBuf(cw,ch);
 const x0=ov+2,yb=ch-2,yt=yb-hl;
 bf(wall,x0,yt,wl,hl);
 for(let y=yt+5;y<yb;y+=6){bf(shd(wall,0.84),x0,y,wl,1);bf(shd(wall,1.12),x0,y+1,wl,1);}
 for(let x=x0;x<x0+wl;x+=17)bf(shd(wall,0.9),x,yt,1,hl);
 bf(shd(wall,0.74),x0+wl-5,yt,5,hl);
 bf(shd(wall,1.15),x0,yt,2,hl);
 bf(shd(wall,0.6),x0,yb-3,wl,3);
 const ap=[x0-ov,yt,x0+wl/2,yt-rh,x0+wl+ov,yt];
 bpolyF(ap,(y)=>{const r=Math.floor((y-(yt-rh))/5);return r%2?shd(roof,0.88):roof;});
 bpolyF([x0-ov,yt,x0+wl/2,yt-rh,x0+wl/2,yt-rh+3,x0-ov+4,yt],()=>shd(roof,1.25));
 bf(shd(roof,0.6),x0-ov,yt,wl+ov*2,3);
 for(let x=x0-ov;x<x0+wl+ov;x+=5)bf(shd(roof,0.75),x,yt-3,2,3);
 const dw=Math.round(36/PXK),dh=Math.round(54/PXK),dx=x0+Math.round(wl*0.28);
 bf('#2e1c0e',dx-1,yb-dh-1,dw+2,dh+1);
 bf('#5a381c',dx,yb-dh,dw,dh);
 for(let x=dx+4;x<dx+dw;x+=5)bf('#43280f',x,yb-dh,1,dh);
 bdisc('#5a381c',dx+dw/2|0,yb-dh,dw/2|0);
 bf('#ffd23a',dx+dw-5,yb-dh/2|0,2,2);
 const ww=Math.round(28/PXK),wx=x0+wl-ww-Math.round(24/PXK),wy=yt+Math.round(40/PXK);
 bf('#2e1c0e',wx-1,wy-1,ww+2,ww+2);
 bf('#ffe9a0',wx,wy,ww,ww);
 bf('#ffd36a',wx,wy+ww/2|0,ww,ww/2|0);
 bf('#7a4a24',wx+ww/2|0,wy,1,ww);bf('#7a4a24',wx,wy+ww/2|0,ww,1);
 bf('#5a381c',wx-2,wy+ww,ww+4,2);
 BX.font='10px Galmuri9,'+FONT;
 const tw=Math.ceil(BX.measureText(label).width)+8;
 const sx=x0+6,sy=yt+6;
 bf('#2e1c0e',sx-1,sy-1,tw+2,15);
 bf('#e8d29a',sx,sy,tw,13);
 bf('#f6e8bc',sx,sy,tw,1);
 bf('#b89a5a',sx,sy+12,tw,1);
 BX.fillStyle='#3a2a1a';BX.textBaseline='alphabetic';BX.textAlign='left';
 BX.fillText(label,sx+4,sy+10);
 return {c:bakeOutline(c,'#2b1d1a'),ax:(cw+2)/2,ay:ch-1};
}
function mkArch(){
 const c=newBuf(100,130);
 const wall=mkBricks(24,120,8,12,'#6f6a78','#3a3642',5);
 BX=c.getContext('2d');
 BX.drawImage(wall,0,0,18,120,5,8,18,120);
 BX.drawImage(wall,0,0,18,120,77,8,18,120);
 bf('#6f6a78',0,0,100,18);
 for(let x=1;x<100;x+=10)bf('#4a4654',x,0,1,18);
 bf('#8a8696',0,0,100,2);bf('#3a3642',0,16,100,2);
 bf('#2a2430',23,18,54,110);
 bf('#8a8696',5,8,2,120);bf('#8a8696',77,8,2,120);
 return bakeOutline(c,'#2b1d1a');
}
function mkPillar(th,h){
 const c=newBuf(58,h);
 bf(th.pil,8,0,42,h);
 bf(shd(th.pil,1.28),8,0,6,h);
 bf(shd(th.pil,1.12),14,0,6,h);
 bf(shd(th.pil,0.78),38,0,6,h);
 bf(shd(th.pil,0.6),44,0,6,h);
 for(let y=6;y<h;y+=14)bf(shd(th.pil,0.7),8,y,42,1);
 bf(th.wall2,0,0,58,12);bf(shd(th.wall2,1.3),0,0,58,2);bf(shd(th.wall2,0.6),0,10,58,2);
 bf(th.wall2,0,h-22,58,12);bf(shd(th.wall2,1.3),0,h-22,58,2);bf(shd(th.wall2,0.6),0,h-12,58,2);
 bf('#2a2430',26,92,6,10);bf('#2a2430',22,100,14,4);
 return bakeOutline(c,'#0b0810');
}
function mkTomb(){
 const c=newBuf(30,42);
 bf('#5a7090',2,12,26,30);bdisc('#5a7090',15,13,13);
 bf('#7a92b0',2,12,3,30);bf('#3e5470',23,12,5,30);
 bf('#3e5470',6,22,18,2);bf('#3e5470',14,16,2,16);
 return bakeOutline(c,'#0c1424');
}
function mkDoor(th){
 const c=newBuf(76,150);
 bf('#0a0710',8,6,60,144);
 bf(th.pil,0,12,10,138);bf(th.pil,66,12,10,138);bf(th.pil,0,0,76,14);
 bf(shd(th.pil,1.3),0,0,76,2);bf(shd(th.pil,1.25),0,12,3,138);bf(shd(th.pil,0.6),72,12,4,138);
 bf(shd(th.pil,0.65),0,12,76,2);
 return bakeOutline(c,'#0b0810');
}
function mkGrass(){
 const c=newBuf(48,12);
 bf('#4f8a3c',0,4,48,8);
 bf('#5c8f46',0,3,48,9);
 for(let x=0;x<48;x++){
  const h=hh(x,4)%4;
  bf(h>1?'#6fae56':'#4a8038',x,2-(h>2?1:0),1,3);
  if(x%3===0)bp('#86c568',x,4);
 }
 for(let x=0;x<48;x+=2)bp('#3d6e2e',x,9+(x%3===0?1:0));
 return c;
}
function buildVig(){
 const c=mkCanvas(LW,LH);
 const id=c.x.createImageData(LW,LH),d=new Uint32Array(id.data.buffer);
 const cx=LW/2,cy=LH/2,r0=LH*0.38,r1=LW*0.62;
 const lv=[0,0.15,0.3,0.46];
 for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){
  const dist=Math.sqrt((x-cx)*(x-cx)*0.55+(y-cy)*(y-cy)*1.3);
  const t=clamp((dist-r0)/(r1-r0),0,1)*3;
  const i=Math.floor(t),fr=t-i;
  const th=(BAYER[(y&3)*4+(x&3)]+0.5)/16;
  const k=Math.min(3,fr>th?i+1:i);
  if(k>0)d[y*LW+x]=((Math.round(lv[k]*255)<<24)>>>0);
 }
 c.x.putImageData(id,0,0);
 return c.c;
}
