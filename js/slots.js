'use strict';
function drawSlots(){
 const cw=Math.min(LW-24,270),ch=36,gp=6,x0=(LW-cw)>>1,dw=40;
 let y=Math.max(Math.round(LH*0.385),Math.round(LH*0.24)+(LW<400?74:50));
 ptx('저장 슬롯을 선택하세요',LW>>1,y,'#ffe0b8','center',1,false,true);
 y+=8;
 let best=-1,bt=-1;
 for(let i=0;i<3;i++){const s=slotInfo[i];if(s&&s.ts>=bt){bt=s.ts;best=i;}}
 let first=null;
 for(let i=0;i<3;i++){
  const s=slotInfo[i],cwm=s?cw-dw-4:cw;
  const f=()=>{sfx.ui();ensureAudio();pickSlot(i);if(s){P=null;startTown(110);}else newGame();};
  uiBtn(x0,y,cwm,ch,'',f,!!s);
  if(i===best||(best<0&&i===0))first=f;
  ptx('SLOT '+(i+1),x0+8,y+14,'#ffe27a','left',1,false,true);
  if(s){
   ptx('Lv '+s.lv+'   '+s.gold+' 원',x0+8,y+28,'#ffffff','left',1,false,true);
   ptx(s.tsStr,x0+cwm-8,y+14,'#ffe0b8','right',1,false,true);
   ptx('청소 '+s.clr+'/'+DUNGEONS.length,x0+cwm-8,y+28,'#ffe0b8','right',1,false,true);
   uiBtn(x0+cwm+4,y,dw,ch,'삭제',()=>{sfx.ui();confirmDelete(i);},false);
  }else ptx('비어 있음 · 새로 시작',x0+(cwm>>1),y+25,'#ffe0b8','center',1,false,true);
  y+=ch+gp;
 }
 uiBtn((LW-64)>>1,y+2,64,22,'뒤로',()=>{sfx.ui();titleSlots=false;},false);
 uiPrimary=first;
}
