'use strict';
function gsc(sc){return sc*(sc<1.6?1.3:1.15);}

function bossBack(L){
 const w=Math.sin(time*0.08)*3;
 if(L.bk==='d'){
  rtri('#3a1a5a',-6,-46,-36,-74+w,-22,-40);rtri('#4a2a70',-6,-44,-30,-66+w,-20,-42);
  rtri('#3a1a5a',-6,-38,-40,-54+w,-20,-28);rtri('#4a2a70',-6,-38,-33,-50+w,-19,-31);
 }else if(L.bk==='l'){
  rtri('#bfeaff',-34,-66+w,-30,-66+w,-32,-84+w);rtri('#e8fbff',-26,-80-w,-22,-80-w,-24,-96-w);
  rtri('#bfeaff',-38,-48-w,-34,-48-w,-36,-62-w);
 }else if(L.bk==='m'){
  rtri('#ff7a20',-12,-52,-4,-52,-8,-72+w);rtri('#ffd060',-10,-52,-6,-52,-8,-64+w);
 }
}
function bossBody(L){
 const g=Math.sin(time*0.15)>0.2;
 switch(L.bk){
  case 'g':
   rtri('#d8d0b8',-12,-52,-5,-52,-10,-66);rtri('#d8d0b8',5,-52,12,-52,10,-66);
   rbx(-7,-44,14,2,'#e8e0c8');rbx(-6,-40,12,2,'#e8e0c8');rbx(-5,-36,10,2,'#e8e0c8');rbx(-1,-45,2,12,'#cfc6aa');
   rcirc(0,-26,3.2,'#e8e0c8');rbx(-1.5,-27,1,1.5,'#222');rbx(0.5,-27,1,1.5,'#222');
   break;
  case 'l':
   rtri('#bfeaff',-13,-52,-5,-52,-12,-70);rtri('#e8fbff',5,-52,13,-52,12,-70);
   rtri('#7fe0ff',-4,-38,4,-38,0,-47);rtri('#7fe0ff',-4,-38,4,-38,0,-29);rtri('#e6fbff',-1.5,-38,1.5,-38,0,-42);
   break;
  case 'm':{
   const c=g?'#ffd060':'#ff8a30';
   rbx(-6,-46,1.6,9,c);rbx(-6,-38,6,1.6,c);rbx(0,-42,1.6,12,c);rbx(3,-33,5,1.6,c);rbx(-8,-30,4,1.6,c);
   rtri('#ff7a20',-12,-52,-5,-52,-9,-64);rtri('#ff7a20',5,-52,12,-52,9,-64);
   break;
  }
  case 'w':
   rline(-13,-48,-3,-30,1.8,'#2a7a2a');rline(13,-48,3,-30,1.8,'#2a7a2a');
   rtri('#7ad05a',-14,-50,-8,-55,-9,-46);rtri('#7ad05a',14,-50,8,-55,9,-46);
   rcirc(0,-26,3.6,'#9aff6a');rcirc(-1,-27,1.3,'#e6ffd0');
   break;
  case 'd':{
   const c=g?'#e8c8ff':'#c27aff';
   rbx(-5,-44,1.6,10,c);rbx(3,-44,1.6,10,c);rbx(-5,-39,10,1.6,c);rbx(-1,-36,2,6,c);
   rtri('#6a3aa0',-13,-52,-5,-52,-14,-68);rtri('#6a3aa0',5,-52,13,-52,14,-68);
   break;
  }
 }
}
function bossHead(L){
 mPush();mT(2,-58);
 switch(L.bk){
  case 'g':rbx(2,4,7,1.6,'#c33');rbx(-6,-2,5,1.6,'#c33');rbx(3,-3,4,3,'#ff9a50');break;
  case 'l':rtri('#e8fbff',-6,8,6,8,0,20);rbx(-9,-9,18,2,'#bfeaff');break;
  case 'm':rbx(3,-3,4,3,'#ffd060');rtri('#ff9a30',-22,-12,-17,-12,-20,-30);rtri('#ff9a30',17,-12,22,-12,20,-30);break;
  case 'w':rtri('#1f3a1f',-15,-8,15,-8,2,-36);rbx(-15,-10,30,3,'#142a14');rbx(-9,-15,18,2,'#c8e8a0');rcirc(3,-1,1.6,'#9aff6a');break;
  case 'd':rbx(3,-3,4,3,'#ffffff');rbx(4,-3,2,3,'#c27aff');rtri('#c27aff',-9,-12,-4,-12,-7,-28);rtri('#c27aff',-2,-12,3,-12,0,-30);rtri('#c27aff',4,-12,9,-12,7,-28);break;
 }
 mPop();
}
