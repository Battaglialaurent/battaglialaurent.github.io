// Source réelle du logo d'introduction.
(function(){
'use strict';
var LG="00000000000000000000000000000000,00000000000000000000000000000000,00000000000000000000000000000000,00000000000000000000000000000000,000c0000000000000000000000003000,000c0000000000000000000000003000,000c0000000000000000000000003000,000c0000000000000000000000003000,000c0000000000000000000000003000,000c0000000000000000000000003000,000c0000000000000000000000003000,000c0000000000000000000000003000";
var cv=document.getElementById('lg');
if(!cv||!cv.getContext)return;
var x=cv.getContext('2d'),rows=LG.split(','),N=rows.length,P=[],S,dpr;
for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(parseInt(rows[r][c>>2],16)>>(3-(c&3))&1)P.push({c:c,r:r,d:.38*(.7*Math.random()+.3*(1-Math.abs(r/N-.5)*2)),ox:(Math.random()-.5)*2.6,oy:(Math.random()-.5)*2.6,oz:Math.random()*2-.6,a:(Math.random()-.5)*6,b:Math.random()<.1});
function size(){S=Math.min(Math.min(innerWidth,innerHeight)*.66,540);dpr=Math.min(window.devicePixelRatio||1,2);cv.style.width=cv.style.height=S+'px';cv.width=cv.height=Math.round(S*dpr)}
size();window.addEventListener('resize',size);
window.lgK=function(e){x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,S,S);var u=S/N,i,p,q,m,w,f,X,Y,z,co,si;for(i=0;i<P.length;i++){p=P[i];q=Math.min(1,Math.max(0,(e-p.d)/.5));m=1-q;w=m*m*m;f=1/(1+w*p.oz*.8);X=S/2+((p.c+.5)*u+w*p.ox*S-S/2)*f;Y=S/2+((p.r+.5)*u+w*p.oy*S-S/2)*f;z=u*f*1.06;x.globalAlpha=.15+.85*q;x.fillStyle=(p.b&&q<1)?'#8f9bff':'#eceded';if(w<.002)x.fillRect(X-z/2,Y-z/2,z,z);else{co=Math.cos(w*p.a)*dpr;si=Math.sin(w*p.a)*dpr;x.setTransform(co,si,-si,co,X*dpr,Y*dpr);x.fillRect(-z/2,-z/2,z,z);x.setTransform(dpr,0,0,dpr,0,0)}}x.globalAlpha=1};window.lgK(0);
})();
