'use strict';
const daR=new DPFX.Ribbon(16),boR=new DPFX.Ribbon(18);
function drawPlayerPx(){
 if(P.st==='dash'||P.st==='skill'&&P.k===1)daR.push(P.x/PXK,(P.y-P.z-46)/PXK,60);else daR.fade();
 daR.draw(lx,P.x/PXK-lxp(P.x),(P.y-P.z)/PXK-lyp(P.y-P.z),30,'#9fdcff',.5);
 applyHeroLook();
 const p=P,po=poseP(p);
 let a=1;
 if(p.inv>0&&p.st!=='dash'&&p.st!=='skill'&&p.st!=='down'&&p.st!=='getup'&&(time>>2)%2===0)a=0.45;
 HERO.wc=save.eq.w&&save.eq.w.g>0?GCOL[save.eq.w.g]:WCOL[Math.min(3,Math.floor(save.wlv/3))];
 HERO.c1=['#e8583a','#2f9ad1','#d1a02f'][save.eq.a?save.eq.a.g:0];
 if(p.st==='dash')for(let k=3;k>0;k--)drawHumanPx(p.x-p.dir*k*22,p.y,p.z,p.dir,1,HERO,po,0.5-k*0.13,true);
 drawHumanPx(p.x,p.y,p.z,p.dir,1,HERO,po,a,false);
 heroTrail(p);
}
function drawEnemyPx(e){
 if(e.dummy){drawDummyPx(e);return;}
 const t=e.t,po=poseE(e);
 if(e.boss){if(e.st==='atk'&&e.am==='charge'&&e.stT>=34)boR.push(e.x/PXK,(e.y-e.z-60)/PXK,80);else boR.fade();boR.draw(lx,e.x/PXK-lxp(e.x),(e.y-e.z)/PXK-lyp(e.y-e.z),54,'#ff7a5a',.45);}
 let a=1;
 if(e.st==='dead')a=clamp(e.fade/25,0,1);
 if(e.fadeA!==undefined&&e.fadeA<1)a=Math.min(a,e.fadeA);
 drawHumanPx(e.x,e.y,e.z,e.dir,t.sc,t.look,po,a,e.flash>0);
 if(e.st==='atk'&&!e.boss&&e.stT<t.wu&&(time>>1)%2===0)ptx('!',lxp(e.x),lyp(e.y-e.z-92*gsc(t.sc)-6),'#ff4040','center',2,true);
 if(!e.boss&&!e.dying&&e.st!=='dead'&&e.hp<e.maxHp){
  const w=30,x0=lxp(e.x)-15,y0=lyp(e.y-e.z-90*gsc(t.sc)-10);
  lx.fillStyle='#2b1d1a';lx.fillRect(x0-1,y0-1,w+2,5);
  lx.fillStyle='#5a1a1a';lx.fillRect(x0,y0,w,3);
  lx.fillStyle='#e04646';lx.fillRect(x0,y0,Math.round(w*clamp(e.hp/e.maxHp,0,1)),3);
  lx.fillStyle='#ff8a8a';lx.fillRect(x0,y0,Math.round(w*clamp(e.hp/e.maxHp,0,1)),1);
 }
}
function drawNpcPx(n){
 const po=rpo();
 po.bob=Math.sin(time*0.07+n.x)*1.1;
 if(Math.abs(P.x-n.x)<220)n.dir=P.x>=n.x?1:-1;
 drawHumanPx(n.x,n.y,0,n.dir,n.sc,n.look,po,1,false);
 ptx(n.n,lxp(n.x),lyp(n.y-96*gsc(n.sc)),'#fff2b0','center',1,false);
 const m=qMark(n);
 if(m)ptx(m,lxp(n.x),lyp(n.y-116*gsc(n.sc)+Math.sin(time*0.12)*4),m==='?'?'#7fe0ff':'#ffd02e','center',2,true);
 if(Math.abs(n.x-P.x)<85&&Math.abs(n.y-P.y)<45)ptx(touchUI?'▼ 대화 버튼':(OPT.wasd?'[F] 대화':'[Space] 대화'),lxp(n.x),lyp(n.y+20),'#ffe27a','center',1,false,true);
}
function dpx(c,x,y,w,h){lx.fillStyle=c;lx.fillRect(x,y,w,h);}

function byY(a,b){return a.y-b.y;}
function worldPx(){
 if(mode==='town')townObjs();else if(D)dungeonObjs();
 groundFx();
 DL.length=0;
 DL.push(P);
 for(let i=0;i<E.length;i++)DL.push(E[i]);
 if(mode==='town')for(let i=0;i<NPCS.length;i++)if(!NPCS[i].prop&&onFloor(NPCS[i]))DL.push(NPCS[i]);
 for(let i=0;i<DR.length;i++)DL.push(DR[i]);
 DL.sort(byY);
 for(let i=0;i<DL.length;i++){
  const o=DL[i];
  if(o.isP)drawPlayerPx();
  else if(o.isNpc)drawNpcPx(o);
  else if(o.isDrop)drawDropPx(o);
  else drawEnemyPx(o);
 }
 topFx();
}
