'use strict';
function pellFill(cx,cy,rx,ry,col,a){
 if(rx<=0||ry<=0)return;
 lx.globalAlpha=a;lx.fillStyle=col;lx.beginPath();lx.ellipse(cx,cy,rx,ry,0,0,TAU);lx.fill();lx.globalAlpha=1;
}
function pdisc(cx,cy,r,col,a){
 if(r<=0)return;
 lx.globalAlpha=a;lx.fillStyle=col;lx.beginPath();lx.arc(cx,cy,r+0.4,0,TAU);lx.fill();lx.globalAlpha=1;
}
function pring(cx,cy,rx,ry,th,col,a){
 lx.globalAlpha=a;lx.strokeStyle=col;lx.lineWidth=th;lx.beginPath();lx.ellipse(cx,cy,Math.max(1,rx-th/2),Math.max(1,ry-th/4),0,0,TAU);lx.stroke();lx.globalAlpha=1;
}
function nrect(c,x,y,w,h){
 if(w<=0||h<=0)return;
 lx.fillStyle=c;lx.beginPath();lx.roundRect(x,y,w,h,Math.min(5,w/2,h/2));lx.fill();
}
function pxDisc(c2,cx,cy,r,cell,col){
 c2.fillStyle=col;c2.beginPath();c2.arc(cx,cy,Math.max(1,r),0,TAU);c2.fill();
}
function pxPie(c2,cx,cy,r,cell,frac,col){
 c2.fillStyle=col;c2.beginPath();c2.moveTo(cx,cy);c2.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+TAU*frac);c2.fill();
}
