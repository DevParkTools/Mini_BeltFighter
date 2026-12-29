'use strict';
const ICN=['i_s0','i_s1','i_s2','i_s3','i_s4','i_hp'];
function iconAt(c,k,cx,cy,s){
 const a=ATM[k];
 if(a&&ART.ready)c.drawImage(ATI,a[0],a[1],a[2],a[3],cx-s/2,cy-s/2,s,s);
}
function skIcon(c,i,x,y,s,col){
 const a=c.globalAlpha;
 if(col==='#a8866a'||col==='#7a84a8')c.globalAlpha=a*0.45;
 iconAt(c,i===5&&(col==='#6aaeff'||col==='#7ab8ff')?'i_mp':ICN[i],x+4*s,y+4*s,s*9);
 c.globalAlpha=a;
}
const BRM={'#d5dde8':0,'#7fc0ff':1,'#6fc0ff':1,'#c795ff':2,'#c27aff':2,'#ffd45a':3};
const HCI={'#e8583a':0,'#2f9ad1':1,'#d1a02f':2};
