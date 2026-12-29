'use strict';
function ctlText(s,x,y,col,k){
 ctx.font=(12.5*k)+'px '+FNT9;
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillStyle='#2b1d1a';
 ctx.fillText(s,x+k,y);ctx.fillText(s,x-k,y);ctx.fillText(s,x,y+k);ctx.fillText(s,x,y-k);
 ctx.fillStyle=col;
 ctx.fillText(s,x,y);
 ctx.textBaseline='alphabetic';
}
const SKI=[
 ["...##...","..####..",".######.","...##...","...##...","...##...","...##...","...##..."],
 ["...##...","...##...","...##...","...##...","...##...",".######.","...##...","...##..."],
 ["##....##",".##..##.","..####..","...##...","...##...","..####..",".##..##.","##....##"],
 ["......##",".....###","....###.","...###..","..###...",".###....","###.#...","#...##.."],
 ["#..#..#.",".#.#.#..","..###...","#######.","..###...",".#.#.#..","#..#..#.","........"],
 ["..####..","...##...","..####..",".######.",".######.",".######.",".######.","..####.."]
];

function cdSec(i){return Math.ceil(P.cd[i]/60);}
const SWO=[[1,0,-1],[0,-1,0],[2,0,1]];
function skillRing(b,open,cell){
 for(let j=0;j<3;j++){
  const o=SWO[j],i=o[0],d=skDef(i),lock=save.lv<d.lv,ready=!lock&&P.cd[i]<=0&&P.mp>=d.mp;
  if(!open){
   pxDisc(ctx,b.x+o[1]*b.rr,b.y+o[2]*b.rr,cell*2,cell,'#2b1d1a');
   pxDisc(ctx,b.x+o[1]*b.rr,b.y+o[2]*b.rr,cell,cell,ready?'#7fe0ff':'#a8866a');
   continue;
  }
  const r=28*KU,sd=OPT.left?-1:1,x=b.x-sd*(j===1?b.rr+r:r*0.2),y=b.y+(j===1?0:o[2]*(b.rr+r));
  pxDisc(ctx,x,y,r+cell,cell,'#2b1d1a');
  pxDisc(ctx,x,y,r,cell,ready?'#9fd0ff':'#a8866a');
  pxDisc(ctx,x,y,r-cell,cell,'#ff8a3a');
  ctlText((j===1?'◀▶ ':(j===0?'▲ ':'▼ '))+skName(i),Math.round(x),Math.round(y),ready?'#ffffff':'#e8d8c0',1);
  if(lock)ctlText('Lv'+d.lv,Math.round(x),Math.round(y+r*0.5),'#e8d8c0',1);
  else if(P.cd[i]>0)ctlText(String(cdSec(i)),Math.round(x),Math.round(y+r*0.5),'#ffe27a',1);
 }
}
function drawControls(){
 if(!touchUI||!playing())return;
 const al=OPT.bop;
 ctx.save();
 ctx.setTransform(DPR,0,0,DPR,0,0);
 ctx.imageSmoothingEnabled=false;
 ctx.globalAlpha=al;
 const cell=Math.max(2,Math.round(3*KU));
 const R=stk.rad,cx=stk.on?stk.cx:stk.dx,cy=stk.on?stk.cy:stk.dy;
 pxDisc(ctx,cx,cy,R+cell,cell,'#2b1d1a');
 pxDisc(ctx,cx,cy,R,cell,'#ffd24a');
 pxDisc(ctx,cx,cy,R-cell,cell,'#8a5a3a');
 pxDisc(ctx,cx+stk.kx,cy+stk.ky,R*0.44+cell,cell,'#2b1d1a');
 pxDisc(ctx,cx+stk.kx,cy+stk.ky,R*0.44,cell,'#ffd21e');
 pxDisc(ctx,cx+stk.kx-cell,cy+stk.ky-cell,R*0.24,cell,'#fff3b0');
 const near=mode==='town'&&nearNpc();
 const k=KU>=1?2:1;
 for(const key in BTN){
  if((key==='s3'||key==='s4')&&!save.cls)continue;
  if(key==='talk'&&!near)continue;
  const b=BTN[key],pressed=b.down>=0;
  const rim=key==='talk'?((time>>4)%2?'#ffe27a':'#fff6c0'):key==='atk'?'#ffb35a':(key[0]==='s'?'#9fd0ff':'#fff0c8');
  pxDisc(ctx,b.x,b.y,b.rr+cell,cell,'#2b1d1a');
  pxDisc(ctx,b.x,b.y,b.rr,cell,rim);
  pxDisc(ctx,b.x,b.y,b.rr-cell,cell,pressed?'#ffd9a0':'#ff8a3a');
  let label='',sub='',frac=0,dim=false;
  switch(key){
   case 'atk':label='쓸기';break;
   case 'talk':label='대화';break;
   case 'jump':label='점프';break;
   case 'dash':label='회피';break;
   case 'sk':label='기술';break;
   case 's0':case 's1':case 's2':case 's3':case 's4':{
    const i=+key[1],s=skDef(i);
    label=skName(i);
    if(save.lv<s.lv){dim=true;sub='Lv'+s.lv;}
    else{frac=P.cd[i]/s.cd;if(P.mp<s.mp)dim=true;}
    break;
   }
   case 'pot':label='힘';sub=String(save.pot);break;
   case 'mpot':label='깡';sub=String(save.mpot);break;
  }
  if(frac>0)pxPie(ctx,b.x,b.y,b.rr-cell*2,cell,frac,'rgba(0,0,0,0.62)');
  const kk=(key==='pot'||key==='mpot')?1:k;
  if(key[0]==='s'&&key!=='sk'){
   const si=+key[1],ps=Math.max(2,Math.round(b.rr/7.5)),ix=Math.round(b.x-ps*4),iy=Math.round(b.y-ps*6.2);
   skIcon(ctx,si,ix,iy,ps,frac>0?'#a8866a':dim?'#7a84a8':'#dff0ff');
   if(frac>0)ctlText(String(cdSec(si)),Math.round(b.x),Math.round(iy+ps*4),'#ffe27a',kk);
   ctlText(label,Math.round(b.x),Math.round(b.y+b.rr*0.52),dim?'#e8d8c0':'#ffffff',1);
  }else if(key==='pot'||key==='mpot'){
   const ps=Math.max(2,Math.round(b.rr/7.5)),ix=Math.round(b.x-ps*4),iy=Math.round(b.y-ps*6.2);
   skIcon(ctx,5,ix,iy,ps,key==='pot'?'#ff6a7a':'#6aaeff');
   ctlText(label+' '+sub,Math.round(b.x),Math.round(b.y+b.rr*0.52),dim?'#e8d8c0':'#ffffff',1);
  }else ctlText(label,Math.round(b.x),Math.round(b.y-(sub?b.rr*0.14:0)),dim?'#e8d8c0':'#ffffff',kk);
  if(sub&&key!=='pot'&&key!=='mpot')ctlText(sub,Math.round(b.x),Math.round(b.y+b.rr*0.46),dim?'#e8d8c0':'#ffe27a',1);
  if(key==='sk')skillRing(b,pressed,cell);
 }
 ctx.restore();
}

function porb(cx,cy,r,f,c,cl,cd,txt){
 pdisc(cx,cy,r+2,'#2b1d1a',1);
 pdisc(cx,cy,r+1,'#8a8aa8',1);
 pdisc(cx,cy,r,'#1a1424',1);
 const lvl=cy+r-Math.round(2*r*clamp(f,0,1));
 for(let y=-r;y<=r;y++){
  const yy=cy+y;
  if(yy<lvl)continue;
  const w=Math.floor(Math.sqrt(r*r+r*0.7-y*y));
  lx.fillStyle=yy-lvl<2?cl:(y>r*0.45?cd:c);
  lx.fillRect(cx-w,yy,w*2+1,1);
 }
 lx.fillStyle='rgba(255,255,255,0.35)';
 lx.fillRect(cx-r+5,cy-r+5,4,2);lx.fillRect(cx-r+4,cy-r+7,2,3);
 ptx(txt,cx,cy-r-4,'#ffffff','center',1,false,true);
}
const PCS_N=7;
const PCS_K=[['U','I','O','Y','H'],['Z','S','D','F','G']];
const PCS_A=[['U',0],['I',1],['O',2],['Q','p'],['R','m']],PCS_B=[['U',0],['I',1],['O',2],['Y',3],['H',4],['Q','p'],['R','m']];
const pcPress=k=>()=>{if(playing())press(k);};
const PCS_FA=[pcPress('s0'),pcPress('s1'),pcPress('s2'),pcPress('pot'),pcPress('mpot')];
const PCS_FB=[pcPress('s0'),pcPress('s1'),pcPress('s2'),pcPress('s3'),pcPress('s4'),pcPress('pot'),pcPress('mpot')];
function drawPcBar(){
  const PCS=save.cls?PCS_B:PCS_A;
 const PCS_F=save.cls?PCS_FB:PCS_FA;
 const sw=46,sh=36,gap=4,n=PCS.length,tw=n*sw+(n-1)*gap,x0=(LW-tw)>>1,y0=LH-sh-8;
 pPanel(x0-5,y0-5,tw+10,sh+10,'#4a2a1e','#ffd24a');
 for(let i=0;i<n;i++){
  const x=x0+i*(sw+gap),k=PCS[i][1];
  nrect('#2b1d1a',x,y0,sw,sh);nrect('#6a3c28',x+1,y0+1,sw-2,sh-2);
  uiRects.push({x:x*PXK,y:y0*PXK,w:sw*PXK,h:sh*PXK,f:PCS_F[i]});
  let ic='#9fd0ff',fr=0,dim=false,sub='',nm='';
  if(typeof k==='number'){
   const s=skDef(k);nm=skName(k);
   if(save.lv<s.lv){dim=true;sub='Lv'+s.lv;}
   else{fr=P.cd[k]/s.cd;if(P.mp<s.mp)dim=true;}
  }else if(k==='p'){nm='힘';sub=String(save.pot);ic='#ff8a9a';dim=save.pot<=0;}
  else{nm='깡';sub=String(save.mpot);ic='#7ab8ff';dim=save.mpot<=0;}
  if(typeof k==='number')skIcon(lx,k,x+15,y0+10,2,fr>0?'#a8866a':dim?'#7a84a8':'#dff0ff');
  else skIcon(lx,5,x+15,y0+10,2,dim?'#7a84a8':ic);
  ptx(nm,x+(sw>>1),y0+sh-4,dim?'#7a84a8':ic,'center',1,false,true);
  if(fr>0){lx.fillStyle='rgba(0,0,0,0.65)';lx.fillRect(x+1,y0+1,sw-2,Math.round((sh-2)*clamp(fr,0,1)));ptx(String(cdSec(k)),x+(sw>>1),y0+22,'#ffe27a','center',1,false,true);}
  if(sub)ptx(sub,x+sw-3,y0+10,'#ffe27a','right',1,false,true);
  lx.fillStyle='#ffffff';
  ptx(typeof k==='number'?PCS_K[OPT.wasd?0:1][k]:PCS[i][0],x+4,y0+10,'#ffffff','left',1,false,true);
 }
 const ew=tw+10;
 pbar(x0-5,LH-4,ew,2,save.lv>=20?1:save.exp/expNeed(save.lv),'#e0c34a','#fff0a0','#8a7420');
}
function drawMini(){
 const r=D.map[D.room],x0=LW-10-LYR*11;
 for(let i=0;i<LYR;i++){
  const x=x0+i*11,now=i===r.l;
  nrect('#2b1d1a',x,60,9,9);
  nrect(now?((time>>4)%2?'#ffe27a':'#fff6c0'):(i<r.l?'#4fc24a':(i===LYR-1?'#a83a3a':'#a8603a')),x+1,61,7,7);
 }
 ptx(NT[r.t].n+' '+(r.l+1)+' / '+LYR,LW-8,82,'#ffffff','right',1,false,true);
 ptx('코인 '+D.coin+' · '+DIFF[D.dif].n,LW-8,95,'#ffe27a','right',1,false,true);
}
function drawRift(){
 dimAll(0.72);
 fullHit(()=>{});
 const pw=Math.min(LW-8,460),ph=190,px=(LW-pw)>>1,py=(LH-ph)>>1;
 pPanel(px,py,pw,ph);
 ptx('갈림길 · 어디부터 치울까',LW>>1,py+22,'#ffffff','center',1,true,true);
 const m=D.map,cur=m[D.room],cw=Math.floor((pw-12)/LYR),bw=Math.min(40,cw-4),bh=22;
 const cnt=[];
 for(const n of m)cnt[n.l]=(cnt[n.l]||0)+1;
 const nx=n=>px+6+n.l*cw+((cw-bw)>>1),ny=n=>py+96+Math.round((n.row-(cnt[n.l]-1)/2)*40)-(bh>>1);
 for(const n of m)for(const j of n.next){
  const q=m[j],ax=nx(n)+bw,ay=ny(n)+(bh>>1),ex=nx(q),ey=ny(q)+(bh>>1),len=Math.max(1,Math.abs(ex-ax),Math.abs(ey-ay));
  lx.fillStyle=n===cur?'#ffe27a':'#a8866a';
  for(let k=0;k<=len;k+=3)lx.fillRect(Math.round(ax+(ex-ax)*k/len),Math.round(ay+(ey-ay)*k/len),2,2);
 }
 let first=null;
 for(let i=0;i<m.length;i++){
  const n=m[i],x=nx(n),y=ny(n);
  if(cur.next.includes(i)){
   const f=()=>chooseNode(i);
   uiBtn(x,y,bw,bh,bw<34&&NT[n.t].s||NT[n.t].n,f,true);
   if(!first)first=f;
  }else{
   nrect('#2b1d1a',x,y,bw,bh);
   nrect(n===cur?'#ffe27a':(n.vis?'#4fc24a':NT[n.t].c),x+1,y+1,bw-2,bh-2);
   ptx(bw<34&&NT[n.t].s||NT[n.t].n,x+(bw>>1),y+15,n===cur?'#1a1424':'#ffffff','center',1,false,n!==cur);
  }
 }
 ptx(LW<300?'때: 센 놈 + 장비 · 이불: 회복':'찌든때: 센 놈 + 장비 · 이불: 체력 회복',LW>>1,py+ph-10,'#ffe0b8','center',1,false,true);
 uiPrimary=first;
}
function drawGoArrows(){
 if(D.map[D.room].next.length)drawGoArrow(1);
}
function drawGoArrow(d){
 if((time>>4)%3===2)return;
 const x=d>0?LW-30+Math.round(Math.sin(time*0.2)*3):30-Math.round(Math.sin(time*0.2)*3),y=LH>>1;
 lx.fillStyle='#ffe27a';
 for(let i=0;i<=12;i++){const w=i<=6?2+i*2:2+(12-i)*2;lx.fillRect(d>0?x:x-w,y-6+i,w,1);}
 lx.fillRect(d>0?x-12:x,y-2,12,5);
 lx.fillStyle='#fff6c0';lx.fillRect(d>0?x-12:x,y-2,12,1);
 ptx('다음!',x-4*d,y-14,'#ffe27a','center',1,true,true);
}

function fullHit(f){uiRects.push({x:0,y:0,w:VW,h:VH,f});}
function dimAll(a){lx.globalAlpha=a;lx.fillStyle='#000';lx.fillRect(0,0,LW,LH);lx.globalAlpha=1;}
