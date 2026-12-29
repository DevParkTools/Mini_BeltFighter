'use strict';
const PXK=1.5,KR=3;
let LO=null,lx=null,LO2=null,lx1=null,lx2=null,LW=640,LH=360;
const C32={};
const SHD={};
function c32(h){
 let v=C32[h];
 if(v!==undefined)return v;
 let r,g,b;
 if(h.length===4){r=parseInt(h[1]+h[1],16);g=parseInt(h[2]+h[2],16);b=parseInt(h[3]+h[3],16);}
 else{r=parseInt(h.substr(1,2),16);g=parseInt(h.substr(3,2),16);b=parseInt(h.substr(5,2),16);}
 v=((255<<24)|(b<<16)|(g<<8)|r)>>>0;
 C32[h]=v;
 return v;
}
function h2(n){return (n<16?'0':'')+n.toString(16);}
function shd(h,f){
 const k=h+f;
 let v=SHD[k];
 if(v!==undefined)return v;
 const c=c32(h);
 let r=c&255,g=(c>>8)&255,b=(c>>16)&255;
 if(f>=1){const t=f-1;r+=(255-r)*t;g+=(255-g)*t;b+=(255-b)*t;}
 else{r*=f;g*=f;b*=f;}
 v='#'+h2(Math.round(r))+h2(Math.round(g))+h2(Math.round(b));
 SHD[k]=v;
 return v;
}
function mixH(a,b,t){
 const k=a+b+t;
 let v=SHD[k];
 if(v!==undefined)return v;
 const ca=c32(a),cb=c32(b);
 const r=(ca&255)*(1-t)+(cb&255)*t,g=((ca>>8)&255)*(1-t)+((cb>>8)&255)*t,bl=((ca>>16)&255)*(1-t)+((cb>>16)&255)*t;
 v='#'+h2(Math.round(r))+h2(Math.round(g))+h2(Math.round(bl));
 SHD[k]=v;
 return v;
}
function initLO(){
 LW=Math.ceil(VW/PXK);LH=Math.ceil(VH/PXK);
 if(!LO)LO=document.createElement('canvas');
 LO.width=LW*KR;LO.height=LH*KR;
 lx1=LO.getContext('2d');
 lx1.imageSmoothingQuality='high';
 if(!LO2)LO2=document.createElement('canvas');
 LO2.width=LW*KR;LO2.height=LH*KR;
 lx2=LO2.getContext('2d');
 lx2.imageSmoothingQuality='high';
 lx=lx1;
}
function mkCanvas(w,h){
 const c=document.createElement('canvas');
 c.width=w;c.height=h;
 const x=c.getContext('2d');
 x.imageSmoothingEnabled=false;
 return {c,x};
}

const PX=new Float32Array(24),PY=new Float32Array(24),XI=new Float32Array(24);
let PN=0;
function pv(x,y){PX[PN]=x;PY[PN]=y;PN++;}
function spans(cb){
 let mn=1e9,mx=-1e9;
 for(let i=0;i<PN;i++){const y=PY[i];if(y<mn)mn=y;if(y>mx)mx=y;}
 const y0=Math.ceil(mn-0.5),y1=Math.ceil(mx-0.5)-1;
 for(let y=y0;y<=y1;y++){
  const yc=y+0.5;
  let n=0;
  for(let i=0;i<PN;i++){
   const j=i+1===PN?0:i+1;
   const ya=PY[i],yb=PY[j];
   if((ya<=yc&&yb>yc)||(yb<=yc&&ya>yc))XI[n++]=PX[i]+(yc-ya)/(yb-ya)*(PX[j]-PX[i]);
  }
  for(let a=1;a<n;a++){const v=XI[a];let b=a-1;while(b>=0&&XI[b]>v){XI[b+1]=XI[b];b--;}XI[b+1]=v;}
  for(let k=0;k+1<n;k+=2){
   const xa=Math.ceil(XI[k]-0.5),xb=Math.ceil(XI[k+1]-0.5)-1;
   if(xb>=xa)cb(y,xa,xb);
  }
 }
}

const CN=14;
const CCS=new Float32Array(CN),CSN=new Float32Array(CN);
for(let i=0;i<CN;i++){CCS[i]=Math.cos(i/CN*TAU);CSN[i]=Math.sin(i/CN*TAU);}

const MS=new Float64Array(6*24);
let MP=0,ma=1,mb=0,mc=0,md=1,me=0,mf=0;
function mReset(a,d,e,f){ma=a;mb=0;mc=0;md=d;me=e;mf=f;MP=0;}
function mPush(){const o=MP*6;MS[o]=ma;MS[o+1]=mb;MS[o+2]=mc;MS[o+3]=md;MS[o+4]=me;MS[o+5]=mf;MP++;}
function mPop(){MP--;const o=MP*6;ma=MS[o];mb=MS[o+1];mc=MS[o+2];md=MS[o+3];me=MS[o+4];mf=MS[o+5];}
function mT(x,y){me+=ma*x+mc*y;mf+=mb*x+md*y;}
function mR(a){
 const c=Math.cos(a),s=Math.sin(a);
 const na=ma*c+mc*s,nb=mb*c+md*s,nc=-ma*s+mc*c,nd=-mb*s+md*c;
 ma=na;mb=nb;mc=nc;md=nd;
}
function mS(x,y){ma*=x;mb*=x;mc*=y;md*=y;}
function pvT(x,y){PX[PN]=ma*x+mc*y+me;PY[PN]=mb*x+md*y+mf;PN++;}
