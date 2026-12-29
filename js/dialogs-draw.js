'use strict';
function drawDialog(){
 const d=dlg;
 dimAll(0.3);
 fullHit(dlgNext);
 uiPrimary=dlgNext;
 const bx0=8,bw=LW-16,bh=84,by0=LH-bh-8;
 pPanel(bx0,by0,bw,bh);
 const nw=Math.min(150,bw-24);
 nrect('#2b1d1a',bx0+10,by0-10,nw,20);
 nrect('#ffe27a',bx0+11,by0-9,nw-2,18);
 nrect('#e8583a',bx0+12,by0-8,nw-4,16);
 ptx(d.name,bx0+18,by0+4,'#ffffff','left',1,false,false);
 const npc=NPCS.find(o=>o.n===d.name);
 const tx0=npc?bx0+64:bx0+13;
 if(npc){
  nrect('#2b1d1a',bx0+8,by0+12,50,62);nrect('#ffd24a',bx0+9,by0+13,48,60);nrect('#6a3c28',bx0+10,by0+14,46,58);
  lx.save();lx.beginPath();lx.rect(bx0+10,by0+14,46,58);lx.clip();
  drawPortraitPx(npc.look,bx0+30,by0+38);
  lx.restore();
 }
 if(!d.lines)d.lines=wrap(d.pages[d.pi],bw-(npc?78:26));
 for(let i=0;i<d.lines.length&&i<4;i++)ptx(d.lines[i],tx0,by0+27+i*15,'#ffffff','left',1,false,false);
 const last=d.pi>=d.pages.length-1;
 if(last&&d.choices){
  const n=d.choices.length,cw=Math.min(250,LW-20),ch=22,gap=4;
  let y=by0-16-n*(ch+gap);
  const x=LW-cw-10;
  for(let i=0;i<n;i++){
   const c=d.choices[i];
   uiNum[i]=()=>{sfx.ui();c.f();};
   uiBtn(x,y,cw,ch,(i+1)+'. '+c.t,uiNum[i],false);
   y+=ch+gap;
  }
 }else ptx(Math.floor(time/20)%2?'▼':'▽',bx0+bw-14,by0+bh-9,'#ffe27a','right',1,false,false);
}
function drawMenu(){
 const m=menu;
 dimAll(0.6);
 fullHit(()=>{});
 const pw=Math.min(300,LW-24),ih=22,gap=4;
 const wl=[];
 if(m.lines)for(const l of m.lines){const w=wrap(l,pw-26);if(!w.length)wl.push('');for(const x of w)wl.push(x);}
 const ph=36+wl.length*13+m.items.length*(ih+gap)+10;
 const px=(LW-pw)>>1,py=Math.max(4,(LH-ph)>>1);
 pPanel(px,py,pw,ph);
 ptx(m.title,LW>>1,py+22,'#ffffff','center',1,true,true);
 let y=py+38;
 for(const l of wl){ptx(l,px+13,y,'#fff3dc','left',1,false,false);y+=13;}
 y-=6;
 for(let i=0;i<m.items.length;i++){
  const it=m.items[i];
  const label=typeof it.t==='function'?it.t():it.t;
  const f=()=>{sfx.ui();it.f();};
  uiNum[i]=f;
  uiBtn(px+13,y,pw-26,ih,label,f,i===m.sel);
  y+=ih+gap;
 }
 uiPrimary=()=>{const it=m.items[m.sel];if(it){sfx.ui();it.f();}};
}
