'use strict';
function openChest(){
 if(res.opened&&res.chest)return;
 res.opened=true;
 const r=Math.random(),rk=res.rank;
 const g=rk==='S'?(r<0.45?2:1):(rk==='A'?(r<0.15?2:(r<0.8?1:0)):(rk==='B'?(r<0.4?1:0):0));
 const it=makeEq(g);
 res.chest=it;res.items.push(it);
 if(save.inv.length<20)save.inv.push(it);else save.gold+=it.v*2;
 writeSave();sfx.clear();
}
function openClass(){
 menu={title:'전직',lines:['한 번 선택하면 바꿀 수 없습니다.',CLS[1].n+': '+CLS[1].d,CLS[2].n+': '+CLS[2].d,CLS[3].n+': '+CLS[3].d],sel:0,items:[1,2,3].map(i=>({t:CLS[i].n,f:()=>{save.cls=i;writeSave();menu=null;healFull();banner_('전직!',CLS[i].n);sfx.clear();}})).concat([{t:'나중에',f:()=>{menu=null;}}])};
}
function shopBuy(k,pr,cnt){
 const c=pr*cnt;
 if(save.gold<c){shopUI.msg='용돈이 부족합니다';shopUI.mt=70;sfx.hurt();return;}
 save.gold-=c;save[k]+=cnt;writeSave();sfx.coin();
 shopUI.msg='구매 완료 (-'+c+'G)';shopUI.mt=70;
}
function shopEnh(){
 if(save.wlv>=10){shopUI.msg='이미 최고 단계입니다';shopUI.mt=70;return;}
 const cost=150*(save.wlv+1),useScroll=save.scroll>0;
 if(!useScroll&&save.gold<cost){shopUI.msg='용돈이 부족합니다 ('+cost+'G)';shopUI.mt=70;sfx.hurt();return;}
 if(useScroll)save.scroll--;else save.gold-=cost;
 const rate=useScroll?100:clamp(100-save.wlv*9,25,100);
 if(Math.random()*100<rate){save.wlv++;sfx.up();shopUI.msg='강화 성공! 청소도구 +'+save.wlv;}
 else{sfx.hurt();shopUI.msg='강화 실패...';}
 shopUI.mt=90;writeSave();
}
function shopItems(n){
 if(n.id==='herb')return[
  {nm:'비타민 음료',ic:'pot',d:['체력을 회복합니다.','가격 60원 · 가진 것 '+save.pot],b:[{t:'1개 구매',f:()=>shopBuy('pot',60,1)},{t:'5개 구매',f:()=>shopBuy('pot',60,5)}]},
  {nm:'에너지 음료',ic:'mpot',d:['깡을 회복합니다.','가격 70원 · 가진 것 '+save.mpot],b:[{t:'1개 구매',f:()=>shopBuy('mpot',70,1)},{t:'5개 구매',f:()=>shopBuy('mpot',70,5)}]}
 ];
 const cost=150*(save.wlv+1),rate=clamp(100-save.wlv*9,25,100);
 return[
  {nm:'빗자루 수리',ic:'enh',d:save.wlv>=10?['최대 강화 단계입니다.']:['+'+save.wlv+' → +'+(save.wlv+1),save.scroll>0?'본드 사용 (100%)':cost+'원 · 성공률 '+rate+'%'],b:[{t:'강화하기',f:shopEnh}]},
  {nm:'강화 본드',ic:'scr',d:['100% 성공 강화','가격 400원 · 가진 것 '+save.scroll],b:[{t:'1통 구매',f:()=>shopBuy('scroll',400,1)},{t:'3통 구매',f:()=>shopBuy('scroll',400,3)}]},
  {nm:'장비 정리',ic:'bag',d:['가방의 장비를','확인하고 판매합니다.'],b:[{t:'가방 열기',f:()=>{shopUI=null;invUI={sel:-1};}}]}
 ];
}
