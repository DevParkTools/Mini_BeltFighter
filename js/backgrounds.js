'use strict';
function spr(img,ax,ay,wx,wy){lx.drawImage(img,lxp(wx)-ax,lyp(wy)-ay);}
function tileX(img,off,y,w){
 const iw=img.width;
 let x=-(((off%iw)+iw)%iw)-iw;
 while(x<w+8){lx.drawImage(img,x,y);x+=iw;}
}
const PIMG={};
for(const k in PLATES){const im=new Image();im.src=PLATES[k].src;PIMG[k]=im;}
let ridgeA=null,ridgeB=null;
function plate(k){
 const im=PIMG[k];
 if(im.complete&&im.naturalWidth)lx.drawImage(im,-camLO,0,im.width/2,im.height/2);
}
function plateGlow(k){
 const a=PLATES[k].lights;
 for(let i=0;i<a.length;i++){
  const q=a[i],x=q[0]-camLO,r=q[2];
  if(x<-r||x>LW+r)continue;
  const f=Math.round(Math.sin(time*0.17+i*2.3)*r*0.06);
  pdisc(x,q[1],r+f,q[3],0.07);
  pdisc(x,q[1],Math.round(r*0.55)+f,q[3],0.09);
 }
}
function mkRidges(){
 const h=Math.ceil(LANE_T/PXK)+8;
 ridgeA=mkRidge('#211c40','#332a5c','#1a1634',256,120,90,2.3,h);
 ridgeB=mkRidge('#17132e','#241e44','#120f26',208,175,70,6.1,h);
}
function bgTown(){
 plate('town'+TF);
}
function townObjs(){
 plateGlow('town'+TF);
 lx.fillStyle=TF===3?'#d8b8ff':'#ffd890';
 for(let i=0;i<18;i++){
  const x=((i*193+Math.sin(time*0.01+i)*30-camX)%VW+VW)%VW,y=LANE_B-((i*71+time*(0.25+(i%3)*0.1))%330);
  lx.globalAlpha=0.55;
  lx.fillRect(Math.round(x/PXK),Math.round(y/PXK),1,1);
 }
 lx.globalAlpha=1;
 const near=nearNpc();
 for(const n of NPCS){
  if(!n.prop||!onFloor(n))continue;
  const x=lxp(n.x),y=lyp(n.id==='lift'?250:205);
  ptx(n.id==='rift'?'내 방 문 · 청소 시작':n.n,x,y,n.id==='rift'?'#e0c8ff':'#fff2b0','center',1,false,true);
  if(near===n)ptx(touchUI?'▼ 대화 버튼':(save.set.wasd?'[F] 이용':'[Space] 이용'),x,y+13,'#ffe27a','center',1,false,true);
 }
}
function bgDungeon(){
 plate('dg'+D.def.id);
}
function dgDoor(wx,o,by,open){
 const dl=lxp(wx),dt=lyp(by)-150;
 if(ART.ready)lx.drawImage(DOORI,dl,dt,77,150);
 const ix=dl+9,iy=dt+6,iw=59,ih=144;
 if(!open){
  lx.globalAlpha=0.28+0.14*Math.sin(time*0.2);lx.fillStyle='#ffe14a';lx.fillRect(ix,iy,iw,ih);
  lx.globalAlpha=0.85;lx.fillStyle='#ffe14a';
  for(let k=0;k<5;k++)lx.fillRect(ix+3+k*13,iy,1,ih);
  lx.globalAlpha=1;
 }else{lx.globalAlpha=0.28;lx.fillStyle='#fff0a0';lx.fillRect(ix,iy,iw,ih);lx.globalAlpha=1;}
 return dl;
}
function dungeonObjs(){
 const o=AS.dg[D.def.id],by=LANE_T+14,r=D.map[D.room],open=D.cleared;
 if(r.next.length){const dl=dgDoor(ROOM_W-20,o,by,open);if(open)ptx('다음 길 ▶',dl-14+Math.round(Math.sin(time*0.15)*5),lyp(by-110),'#ffe27a','center',1,true);}
 if(r.t==='r'){
  const x=lxp(DOORX),y=lyp(440);
  pdisc(x,y-8,34,'#ff9a40',0.12);pdisc(x,y-8,20,'#ffc060',0.14);
  lx.save();lx.translate(x,y+4);lx.scale(1.3,1.3);part(lx,'rest');lx.restore();
 }
}
