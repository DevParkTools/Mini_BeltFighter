'use strict';
let BX=null;
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function hh(a,b){return(((a*73856093)^(b*19349663))>>>0);}
function hr(a,b){return(hh(a,b)%1000)/1000;}
function bf(c,x,y,w,h){BX.fillStyle=c;BX.fillRect(x,y,w,h);}
function bp(c,x,y){BX.fillStyle=c;BX.fillRect(x,y,1,1);}
function bdisc(c,cx,cy,r){
 BX.fillStyle=c;
 for(let y=-r;y<=r;y++){
  const w=Math.floor(Math.sqrt(r*r+r*0.7-y*y));
  BX.fillRect(cx-w,cy+y,w*2+1,1);
 }
}
function bpolyF(pts,f){
 PN=0;
 for(let i=0;i<pts.length;i+=2)pv(pts[i],pts[i+1]);
 spans((y,xa,xb)=>{BX.fillStyle=f(y,xa,xb);BX.fillRect(xa,y,xb-xa+1,1);});
}
function bpoly(c,pts){bpolyF(pts,()=>c);}
function bline(c,x0,y0,x1,y1){
 BX.fillStyle=c;
 const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));
 for(let i=0;i<=n;i++)BX.fillRect(Math.round(x0+(x1-x0)*i/(n||1)),Math.round(y0+(y1-y0)*i/(n||1)),1,1);
}
function newBuf(w,h){
 const o=mkCanvas(w,h);
 BX=o.x;
 return o.c;
}
function bakeOutline(src,col,pad){
 pad=pad===undefined?1:pad;
 const w=src.width+pad*2,h=src.height+pad*2;
 const d=mkCanvas(w,h);
 d.x.drawImage(src,pad,pad);
 const id=d.x.getImageData(0,0,w,h),a=id.data;
 const al=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++)al[i]=a[i*4+3]>100?1:0;
 const cv32=c32(col),o32=new Uint32Array(id.data.buffer);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x;
  if(al[i]){o32[i]=o32[i]|0xFF000000;continue;}
  const n=(x>0&&al[i-1])||(x<w-1&&al[i+1])||(y>0&&al[i-w])||(y<h-1&&al[i+w]);
  if(n)o32[i]=cv32;else o32[i]=0;
 }
 d.x.putImageData(id,0,0);
 return d.c;
}
