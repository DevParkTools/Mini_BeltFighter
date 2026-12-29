'use strict';
function defSave(){return{started:false,lv:1,exp:0,gold:150,pot:3,mpot:2,herb:0,ore:0,scroll:0,wlv:0,eq:{w:null,a:null},inv:[],fat:100,fatT:0,cls:1,cd:{},q:{},clear:{},set:{snd:true,bgm:true,vib:true,alpha:1}};}
function loadSave(){
 const d=defSave();
 try{
  const s=JSON.parse(localStorage.getItem(SKEYS[curSlot])||'null');
  if(s&&typeof s.lv==='number'){Object.assign(d,s);d.set=Object.assign(defSave().set,s.set||{});}
 }catch(e){}
 d.cls=1;
 return d;
}
function writeSave(){if(VS)return;try{save.ts=Date.now();localStorage.setItem(SKEYS[curSlot],JSON.stringify(save));}catch(e){}}
for(const k in ET)ET[k].look.id=k;
for(const n of NPCS)if(n.look)n.look.id=n.id;
HERO.id='hero';
let save=loadSave();
const OPT={bgm:1,sfx:1,mute:0,shake:1,vib:1,bop:0.8,bsz:1,left:0,wasd:0};
try{
 const o=JSON.parse(localStorage.getItem('dungeonBreakerOpt')||'null');
 if(o)Object.assign(OPT,o);
 else{const s=save.set;OPT.bgm=s.bgm?1:0;OPT.sfx=s.snd?1:0;OPT.vib=s.vib?1:0;OPT.wasd=s.wasd?1:0;OPT.bop=[0.5,0.8,0.95][s.alpha]||0.8;}
}catch(e){}
function saveOpt(){try{localStorage.setItem('dungeonBreakerOpt',JSON.stringify(OPT));}catch(e){}}
const slotInfo=[null,null,null];
let titleSlots=false,slotBest=-1,slotEmpty=-1,slotLabel='';
function peekSlot(i){
 try{
  const s=JSON.parse(localStorage.getItem(SKEYS[i])||'null');
  if(s&&typeof s.lv==='number'&&s.started){
   const d=new Date(s.ts||0),p=n=>(n<10?'0':'')+n;
   return {lv:s.lv,gold:s.gold||0,clr:Object.keys(s.clear||{}).length,wlv:s.wlv||0,ts:s.ts||0,tsStr:s.ts?(d.getMonth()+1)+'/'+d.getDate()+' '+p(d.getHours())+':'+p(d.getMinutes()):'-'};
  }
 }catch(e){}
 return null;
}
function refreshSlots(){
 slotBest=-1;slotEmpty=-1;let bt=-1;
 for(let i=0;i<3;i++){
  const s=slotInfo[i]=peekSlot(i);
  if(!s){if(slotEmpty<0)slotEmpty=i;}
  else if(s.ts>=bt){bt=s.ts;slotBest=i;}
 }
 const s=slotBest<0?null:slotInfo[slotBest];
 slotLabel=s?'SLOT '+(slotBest+1)+' · Lv '+s.lv+' · 청소 '+s.clr+'/'+DUNGEONS.length:'';
}
function pickSlot(i){curSlot=i;save=loadSave();}
function deleteSlot(i){try{localStorage.removeItem(SKEYS[i]);}catch(e){}refreshSlots();}
function confirmDelete(i){
 menu={title:'슬롯 '+(i+1)+' 삭제',lines:['저장된 데이터가 영구 삭제됩니다.'],sel:0,items:[
  {t:'취소',f:()=>{menu=null;}},
  {t:'삭제',f:()=>{deleteSlot(i);menu=null;}}
 ]};
}
refreshSlots();
