'use strict';
function rigArt(c,L,po,fl){
 const id=L.id==='hero'?'hero'+(HCI[L.c1]||0):L.id;
 const w=L.w?'w_'+(L.id==='hero'?'broom'+(BRM[L.wc]||0):L.w):'';
 const leg=ATM[id+'_l']?id:(id.startsWith('hero')?id:id);
 c.save();c.translate(-4,-24);c.rotate(-po.l2);part(c,leg+'_l',fl);c.restore();
 c.save();c.translate(4,-24);c.rotate(-po.l1);part(c,leg+'_l',fl);c.restore();
 c.save();
 c.translate(0,-24);c.rotate(po.lean);c.translate(0,24);
 const ax=SHX[id]||10;
 c.save();c.translate(-ax,-45);c.rotate(-po.a2);part(c,id+'_a',fl);c.restore();
 part(c,id+'_b',fl);
 c.save();c.translate(ax,-45);c.rotate(-po.a1);
 if(w){c.save();c.translate(0,16.5);c.rotate(-po.w);part(c,w,fl);c.restore();}
 part(c,id+'_a',fl);
 c.restore();c.restore();
}
const SHX={orc:17,orcb:24,lich:25,skel:16,sarcher:15,knight:16,golemb:19,magmab:25,swamp:18,witch:17,dknight:19,morgas:14,shade:14,amage:17,rogue:12,vsht:13};
function drawHumanPx(x,y,z,dir,sc,L,po,alpha,flash){
 const s=gsc(sc)/PXK,sh=clamp(1-z/240,0.45,1);
 pellFill(lxp(x),lyp(y)+1,19*s*sh,6*s*sh,'#2b1d1a',alpha*0.28);
 lx.save();lx.globalAlpha=alpha;
 lx.translate(lxp(x),lyp(y-z));lx.scale(dir*s*po.sx,s);
 if(po.rot){lx.translate(0,-4);lx.rotate(po.rot);lx.translate(0,12);}
 lx.translate(0,po.bob);
 rigArt(lx,L,po,flash);
 lx.restore();
}
function drawHumanPxAt(lxx,lyy,sc,L,po){
 const s=sc/PXK;
 pellFill(lxx,lyy+1,19*s,6*s,'#2b1d1a',0.28);
 lx.save();lx.translate(lxx,lyy);lx.scale(s*po.sx,s);lx.translate(0,po.bob);rigArt(lx,L,po,false);lx.restore();
}
function drawPortraitPx(L,lxx,lyy){
 lx.save();lx.translate(lxx+2,lyy+76);lx.scale(1.15,1.15);part(lx,(L.id==='hero'?'hero0':L.id)+'_b');lx.restore();
}
function drawDummyPx(e){
 const tilt=e.hit>0?Math.sin(e.hit*0.9)*0.14*e.hd:0;
 pellFill(lxp(e.x),lyp(e.y)+1,17,5,'#2b1d1a',0.28);
 lx.save();lx.translate(lxp(e.x),lyp(e.y));lx.scale(0.85,0.85);lx.rotate(tilt);part(lx,'dummy_b',e.flash>0);lx.restore();
}
function drawDropPx(d){
 const b=Math.sin(time*0.15+d.x)*1.5,cx=lxp(d.x),cy=lyp(d.y-d.z-8)+b;
 pellFill(cx,lyp(d.y),6,2,'#2b1d1a',0.28);
 iconAt(lx,d.k==='eq'?(d.amt.s==='w'?'i_w':'i_a'):d.k==='gold'?'i_gold':d.k==='herb'?'i_herb':d.k==='ore'?'i_ore':'i_hp',cx,cy,17);
 if(d.k==='eq'&&d.amt.g>0)pring(cx,cy,11,11,1.5,GCOL[d.amt.g],0.6+0.4*Math.sin(time*0.2));
}
function iconPx(it,x,y,s){
 const gc=GCOL[it.g];
 nrect('#2b1d1a',x,y,s,s);nrect(gc,x+1,y+1,s-2,s-2);nrect('#fff0d0',x+2.5,y+2.5,s-5,s-5);
 iconAt(lx,it.s==='w'?'i_w':'i_a',x+s/2,y+s/2,s-4);
}
function iconShop(ic,x,y,s){
 nrect('#2b1d1a',x,y,s,s);nrect('#ffd24a',x+1,y+1,s-2,s-2);nrect('#fff0d0',x+2.5,y+2.5,s-5,s-5);
 iconAt(lx,ic==='pot'?'i_hp':ic==='mpot'?'i_mp':'i_'+ic,x+s/2,y+s/2,s-3);
}
function titleScene(){
 BX=lx;
 lx.fillStyle='#ffd34a';lx.fillRect(0,0,LW,LH);
 if(!ART.ready)return;
 if(LW<400){const w=Math.max(300,LW);lx.drawImage(TPI,(LW-w)/2,(LH-w*1.2)/2,w,w*1.2);}
 else lx.drawImage(TTI,(LW-780)/2,0,780,360);
}
