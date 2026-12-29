'use strict';
const SW=224,SHT=224,OXB=112,OYB=176;
const SPR=mkCanvas(SW,SHT);
const SIMG=new ImageData(SW,SHT);
const SOUT=new Uint32Array(SIMG.data.buffer);
const SCOL=new Uint32Array(SW*SHT);
const SPID=new Uint8Array(SW*SHT);
const WHITE32=0xFFFFFFFF;
const OUTL32=c32('#2b1d1a');
let RCOL=0,RPID=0,FLASH=false,bbx0=0,bbx1=0,bby0=0,bby1=0;

function sprBegin(){
 mReset(1/PXK,1/PXK,OXB,OYB);
 RPID=0;bbx0=SW;bbx1=-1;bby0=SHT;bby1=-1;
}
function rowSpr(y,xa,xb){
 if(y<2||y>=SHT-2)return;
 if(xa<2)xa=2;
 if(xb>SW-3)xb=SW-3;
 if(xb<xa)return;
 const o=y*SW;
 for(let x=xa;x<=xb;x++){SCOL[o+x]=RCOL;SPID[o+x]=RPID;}
 if(xa<bbx0)bbx0=xa;
 if(xb>bbx1)bbx1=xb;
 if(y<bby0)bby0=y;
 if(y>bby1)bby1=y;
}
function fillSpr(c){
 RCOL=FLASH?WHITE32:c32(c);
 RPID++;
 if(RPID>250)RPID=1;
 spans(rowSpr);
}
function rbx(x,y,w,h,c){PN=0;pvT(x,y);pvT(x+w,y);pvT(x+w,y+h);pvT(x,y+h);fillSpr(c);}
function rtri(c,x0,y0,x1,y1,x2,y2){PN=0;pvT(x0,y0);pvT(x1,y1);pvT(x2,y2);fillSpr(c);}
function rquad(c,x0,y0,x1,y1,x2,y2,x3,y3){PN=0;pvT(x0,y0);pvT(x1,y1);pvT(x2,y2);pvT(x3,y3);fillSpr(c);}
function rcirc(x,y,r,c){PN=0;for(let i=0;i<CN;i++)pvT(x+CCS[i]*r,y+CSN[i]*r);fillSpr(c);}
function rline(x0,y0,x1,y1,w,c){
 const dx=x1-x0,dy=y1-y0,l=Math.sqrt(dx*dx+dy*dy)||1;
 const nx=-dy/l*w*0.5,ny=dx/l*w*0.5;
 rquad(c,x0+nx,y0+ny,x1+nx,y1+ny,x1-nx,y1-ny,x0-nx,y0-ny);
}

function rleg(hx,a,c,b){
 mPush();mT(hx,-24);mR(-a);
 rbx(-3.5,0,7,16,c);
 rbx(-3.5,0,2,16,shd(c,1.22));rbx(1.5,0,2,16,shd(c,0.78));rbx(-3.5,8,7,1,shd(c,0.65));
 rbx(-4,15,10,8,b||'#2a2018');rbx(-4,19,10,1,shd(b||'#2a2018',0.7));
 rbx(-4,15,10,2,shd(b||'#2a2018',1.3));
 mPop();
}
function rarmBack(sx,sy,f,sleeve,skin){
 mPush();mT(sx,sy);mR(-f);
 rbx(-3.5,-2,7,11,sleeve);
 rbx(-3.5,7,7,2,shd(sleeve,0.7));
 rbx(-3,9,6,9,skin);
 mPop();
}
function rweap(L){
 const c=L.wc||'#cfd6de',cl=shd(c,1.35);
 switch(L.w){
  case 'sword':rbx(-2,-3,4,10,'#6b4226');rbx(-2,-5,4,3,'#c9a227');rbx(-1,-4,2,1.5,'#7fe0ff');rbx(-7,6,14,3,'#c9a227');rbx(-7,6,3,5,'#e0bd45');rbx(4,6,3,5,'#e0bd45');rbx(-3,9,6,40,c);rbx(-1,9,2,40,cl);rbx(-3,9,1.5,40,shd(c,0.78));rbx(0.5,14,1,30,shd(c,0.7));rtri(c,-3,49,3,49,0,57);rtri(cl,-1,49,1,49,0,55);break;
  case 'blade':rbx(-2,-3,4,9,'#6b4226');rbx(-5,5,10,3,'#8a8f99');rbx(-2.5,8,5,34,c);rbx(-0.5,8,1.5,34,cl);break;
  case 'club':rbx(-2.5,-2,5,30,'#7a4f26');rbx(-6,24,12,14,'#8a5a2c');rbx(-6,24,12,3,'#a8743c');rbx(-3,28,2,2,'#c9a060');rbx(2,33,2,2,'#c9a060');break;
  case 'axe':rbx(-2,-4,4,48,'#6b4226');rquad('#aab4c0',2,26,16,20,16,46,2,40);rquad('#aab4c0',-2,26,-12,28,-12,40,-2,40);rbx(4,24,3,18,'#d6dde6');break;
  case 'bow':{
   const px=[-16,-10,-5,0,5,10,16],py=[4,12,17,19,17,12,4];
   for(let i=0;i<6;i++)rline(px[i],py[i],px[i+1],py[i+1],3.2,'#7a4f26');
   rline(-16,4,16,4,1.2,'#e6e6e6');
   break;
  }
  case 'staff':rbx(-2,-14,4,80,'#5a4a7a');rbx(-0.5,-14,1.5,80,'#7a6a9a');rcirc(0,70,7,'#7fe0ff');rcirc(-1.5,68,2.6,'#e6fbff');break;
  case 'hammer':rbx(-2,-4,4,34,'#6b4226');rbx(-9,28,18,12,'#555b66');rbx(-9,28,18,3,'#7b828e');break;
  case 'cane':rbx(-1.5,-2,3,36,'#8a6a3a');rbx(-3,32,7,3,'#8a6a3a');break;
  case 'spear':rbx(-1.5,-10,3,70,'#8a6a3a');rtri('#cfd6de',-4,60,4,60,0,76);rbx(-0.5,60,1.4,10,'#f0f4f8');break;
 }
}
function rhead(L){
 mPush();mT(2,-58);
 switch(L.head){
  case 'goblin':
   rtri(L.skin,-6,-3,-20,-12,-6,5);rtri(L.skin,6,-3,20,-12,6,5);
   rcirc(0,0,9,L.skin);
   rbx(2,-3,4,3,'#ffe14a');rbx(3,-3,2,3,'#1a1010');rbx(-2,4,6,2,'#fff');
   break;
  case 'orc':
   rbx(-10,-9,20,19,L.skin);rbx(-10,-10,20,5,L.c2);rbx(3,-3,4,3,'#ff5050');rbx(4,-3,2,3,'#200');
   rtri('#f4f0e0',-5,10,-2,10,-3,3);rtri('#f4f0e0',4,10,7,10,5,3);
   break;
  case 'horns':
   rbx(-10,-9,20,19,L.skin);rbx(-10,-12,20,7,'#666d78');rbx(3,-3,4,3,'#ff5050');rbx(4,-3,2,3,'#200');
   rtri('#e8dcc0',-8,-8,-22,-12,-12,-26);rtri('#e8dcc0',8,-8,22,-12,12,-26);
   rtri('#f4f0e0',-5,10,-2,10,-3,3);rtri('#f4f0e0',4,10,7,10,5,3);
   break;
  case 'skull':
   rcirc(0,0,9,L.skin);rbx(-6,-3,4,5,'#111');rbx(2,-3,4,5,'#111');rbx(-5,6,10,5,L.skin);rbx(-3,8,1.5,3,'#555');rbx(1,8,1.5,3,'#555');
   break;
  case 'crown':
   rcirc(0,0,9,L.skin);rbx(-6,-3,4,5,'#1a4a7a');rbx(2,-3,4,5,'#7fe0ff');rbx(-5,6,10,5,L.skin);
   rtri('#9fe3ff',-9,-7,-7,-22,-3,-8);rtri('#9fe3ff',-4,-8,0,-26,4,-8);rtri('#9fe3ff',3,-8,7,-22,9,-7);
   break;
  case 'helm':
   rbx(-10,-11,20,22,'#9aa6b6');rbx(0,-3,10,4,'#ff4b4b');rbx(-10,-14,20,5,L.c2);
   rtri('#d63a3a',-2,-14,2,-14,-8,-24);
   break;
  case 'hero':
   rcirc(0,0,9,L.skin);rbx(2,-3,5,5,'#ffffff');rbx(4,-3,3,5,'#1b1b2b');rbx(4,-3,1.5,1.5,'#fff');rbx(2,-6,6,1.5,shd(L.hair,0.7));rbx(2,4,4,1,shd(L.skin,0.75));
   rquad(L.hair,-10,0,-10,-12,-2,-17,10,-6);rbx(-6,-13,7,1.5,shd(L.hair,1.6));rtri(shd(L.hair,1.4),-1,-14,4,-23,6,-14);
   rtri(L.hair,-6,-14,-1,-24,2,-14);rtri(L.hair,2,-14,8,-22,9,-8);rtri(L.hair,-10,-6,-18,-2,-10,4);
   break;
  case 'imp':
   rtri(L.skin,-6,-6,-14,-22,-1,-10);rtri(L.skin,2,-8,12,-22,8,-6);
   rcirc(0,0,9,L.skin);rbx(2,-3,5,3,'#ffe14a');rbx(4,-3,2,3,'#200');rbx(-2,4,7,2,'#2a0a05');rbx(-1,4,1.5,2,'#fff');rbx(3,4,1.5,2,'#fff');
   break;
  case 'hood':
   rcirc(0,0,10,L.c1);rbx(-8,-4,13,10,L.skin);rbx(2,-2,3,3,'#1b1b2b');rbx(-8,-4,13,2,shd(L.c1,0.6));
   rtri(L.c1,-10,-6,-6,-18,2,-9);
   break;
  case 'long':
   rbx(-12,-8,10,28,L.hair);
   rcirc(0,0,9,L.skin);rbx(3,-2,3,4,'#1b1b2b');
   rquad(L.hair,-10,0,-10,-12,0,-14,10,-4);
   break;
  case 'bearded':
   rcirc(0,0,9,L.skin);rbx(3,-2,3,4,'#1b1b2b');
   rquad(L.hair,-9,-2,-9,-12,9,-12,9,-2);
   rquad(L.hair,-8,2,8,2,5,16,-5,16);
   break;
  case 'elder':
   rcirc(0,0,9,L.skin);rbx(3,-2,3,4,'#1b1b2b');
   rbx(-11,-6,5,10,L.hair);rbx(6,-6,5,10,L.hair);
   rquad(L.hair,-8,2,8,2,4,22,-4,22);
   break;
 }
 mPop();
}
function sprFlush(dx,dy,alpha){
 if(bbx1<0)return;
 const x0=bbx0-1,x1=bbx1+1,y0=bby0-1,y1=bby1+1;
 for(let y=y0;y<=y1;y++){
  const o=y*SW;
  for(let x=x0;x<=x1;x++){
   const i=o+x,v=SCOL[i];
   if(v===0){
    SOUT[i]=(SCOL[i-1]|SCOL[i+1]|SCOL[i-SW]|SCOL[i+SW])?OUTL32:0;
    continue;
   }
   if(FLASH){SOUT[i]=WHITE32;continue;}
   const p=SPID[i];
   let r=v&255,g=(v>>8)&255,b=(v>>16)&255;
   if(SPID[i-SW]!==p){r+=(255-r)*0.26;g+=(255-g)*0.26;b+=(255-b)*0.26;}
   else if(SPID[i+SW]!==p){r*=0.7;g*=0.7;b*=0.74;}
   else if(SPID[i+1]!==p&&SCOL[i+1]!==0){r*=0.86;g*=0.86;b*=0.88;}
   SOUT[i]=((255<<24)|((b|0)<<16)|((g|0)<<8)|(r|0))>>>0;
  }
 }
 const rw=x1-x0+1,rh=y1-y0+1;
 SPR.x.putImageData(SIMG,0,0,x0,y0,rw,rh);
 const pa=lx.globalAlpha;
 lx.globalAlpha=alpha;
 lx.drawImage(SPR.c,x0,y0,rw,rh,dx-OXB+x0,dy-OYB+y0,rw,rh);
 lx.globalAlpha=pa;
 for(let y=y0;y<=y1;y++){
  const o=y*SW+x0;
  SCOL.fill(0,o,o+rw);
  SPID.fill(0,o,o+rw);
 }
}
