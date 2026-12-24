/* ===== Bibiana: calanga como ele, mas de couro vermelho, trança, lenço azul e baladeira na mão ===== */
PINTA_CHEFE.bibi=()=>{const v='#a8492e',o='#d98a4a',b='#f0cf9a',n='#4a1a12';
 BI.biCab=peca(40,32,14,18,g=>{const S='M-8 2C-9.4-5-5-10.6 1-10.6C6-10.6 9-7.6 14-5.4C19-3.4 23-1.6 22.6 1.4C22 4.4 14 5.4 7 5.4C0 5.6-7 6-8 2Z';enche(g,S,grad(g,0,-11,0,6,'#c96a42',v,b));g.save();g.clip(new Path2D(S));pinta_(g,-8,10,-10,-2,34,3,['rgba(90,26,14,.5)','rgba(255,206,150,.5)'],.5,.9);risca(g,'M7 1.6C12 2.6 18 2.4 23 .6',n,.8);g.restore();risca(g,'M3-6C6-7.4 9-6.6 10.6-5',n,1.1);olhinho(g,6,-3.4,2.7,'#ffd76a');g.fillStyle=n;g.beginPath();g.arc(20.4,-1.8,.6,0,TAU);g.fill()},{bojo:5,brilho:.3});
 BI.biLen=peca(36,24,18,14,g=>{enche(g,'M-9 3C-11-6-5-12 2-11.6C7-11.4 10-8.4 11-5.4C6-6.6 1-6-2-3C-4 0-6 3-9 3Z',grad(g,0,-12,0,3,'#5ac0d6','#2f7f9c'));for(const[x,y]of[[-5,-4],[-1,-8],[4,-9],[8,-7.4],[-7,0]]){g.fillStyle='#fff6e0';g.beginPath();g.arc(x,y,.9,0,TAU);g.fill()}enche(g,'M-8 0C-13-1-16 2-15 6C-12 5-10 4-8 3.4Z','#3f9cba')},{bojo:3.4,brilho:.24});
 BI.biTr=peca(16,30,8,3,g=>{for(let i=0;i<5;i++)enche(g,`M${-3+i*.2} ${i*4.6-1}C${-4} ${i*4.6+3} ${-1} ${i*4.6+5} 0 ${i*4.6+5}C${1.4} ${i*4.6+5} ${4} ${i*4.6+3} ${3-i*.2} ${i*4.6-1}Z`,grad(g,0,i*4.6,0,i*4.6+5,'#3a201a','#6a3a28'));enche(g,'M-2.6 21L2.6 21L1.6 24L-1.6 24Z','#d3402e')},{bojo:2.4,brilho:.4});
 BI.biCor=peca(24,30,12,15,g=>{enche(g,'M-6-9C-7.4-3-7 5-5 9L5 9C7 5 7.4-3 5-9C2-11-3-11-6-9Z',grad(g,-6,0,6,0,'#c96a42',b,v));enche(g,'M-6.4-8C-7.4-2-7.4 2-6.6 5L-1 6L-1.6-9Z','#e8dcc0');enche(g,'M5.4-8C7-3 7.2 2 6.4 5L1.4 6L1-9Z','#d8caa8');risca(g,'M-6 4.6L6 4.6','#7a3f22',2);risca(g,'M-1.4-8L-1-1M1.2-8L1.2-1','#8a5a3a',.5);enche(g,'M-6.8 5.6L6.6 5.6L8 11.6C3 13.2-4 13.2-8 11.6Z',grad(g,0,5,0,13,'#4a7fa0','#2c5a78'));for(const x of[-5,-1.6,1.8,5])risca(g,`M${x} 6.6L${x*1.2} 12`,'rgba(255,255,255,.25)',.5)},{bojo:4,brilho:.2});
 BI.biB=pataDe('#c96a42',v,7,1.35);BI.biP=pataDe('#b8573a','#7a2c1c',7.4,1.7);
 BI.biMao=peca(8,8,4,4,g=>{enche(g,'M-2-1.6C-2.4 1 0 2.4 1.6 2C3 1.4 3-1 1.6-2C.4-2.6-1.6-2.6-2-1.6Z','#c96a42')},{bojo:1.6,brilho:.3});
 BI.biPe=peca(12,6,4,3.6,g=>{enche(g,'M-2.4 1.4C-2.8-1.4-1-2.4 1-2.2C4-1.8 6 0 6.4 1.4Z',grad(g,0,-2,0,2,'#8a5a34','#5a3420'))},{bojo:1.6,brilho:.3});
 BI.balad=peca(16,20,8,14,g=>{risca(g,'M0 4L0-1C-3-3-4-6-4-9M0-1C3-3 4-6 4-9','#7a4a26',2.4);risca(g,'M.4 4L.4-1','#c08a52',.8);risca(g,'M-1.6 2L1.8 2M-1.6 .4L1.8 .4','#d3402e',.7)},{bojo:1.2,brilho:.3});
 BI.biRab=tabelaTubo(['#a8492e','#c96a42','#e8a07a','#f0cf9a'],7);
};
telaDe('bibi',{sombra:32,ate:220,raio:44,meio:14,claro:96,pinta(g,e,cx,pe){
 const n=e.modo,m=e.mt,d=e.dir,k=e.arma||0,t=e.ft,v=MOLE?.3:1,ar=!e.onGround,anda=Math.min(1,Math.abs(e.vx)/1)*(ar?0:1),chuta=n==='chute'&&!k&&Math.abs(e.vx)>3||n==='revida'&&e.atinge,Z=1.12;
 const q=amacia(e,{y:n==='chute'&&k?3*k:n==='cansa'?1.4:ar?-1:0,tr:chuta?-.5:n==='chute'?.2*k:ar?-.12:n==='cansa'||n==='tonta'?.24:n==='urra'?-.1:anda*.12,ca:n==='cansa'?.2:n==='urra'||n==='vence'?-.2:0,mx:n==='tiro'||n==='tripla'&&m>20?12:n==='guarda'?4:chuta?-6:6,my:n==='tiro'||n==='tripla'&&m>20?-17:n==='guarda'?-15:n==='chuva'&&e.vez?-30:chuta?-14:-10,nx:n==='tiro'||n==='tripla'&&m>20?4-6*k:n==='guarda'?6:n==='chuva'&&e.vez?-2:-5,ny:n==='tiro'||n==='tripla'&&m>20?-16.4:n==='guarda'?-13:n==='chuva'&&e.vez?-24+8*k:-9.4},chuta?.6:.34);
 g.save();g.translate(cx,pe+q.y);g.scale(d*Z,Z);const l=[],W=Math.sin(e.fase*2)*.7*anda,by=-9+W,co=Math.cos(q.tr),se=Math.sin(q.tr),c=(x,y)=>[x*co-(y-by)*se,by+x*se+(y-by)*co];
 const rab=[];for(let i=0;i<=11;i++){const u=i/11;rab.push({x:-3-u*21,y:by+1+u*(ar?-4:6)+Math.sin(t*.09-u*4)*2.6*u*v-(n==='chute'?u*5:0),w:5*(1-u*.86)})}l.push({f:(g,f)=>tuboVivo(g,f,rab,BI.biRab)});
 const perna=(X,f,o={})=>{const a=e.fase*2+f,tx=chuta?(f?-6:11):ar?X+(f?-4:4):X+Math.cos(a)*5*anda,ty=chuta?(f?-3:-10):ar?-3+(f?2:0):-1-Math.max(0,Math.sin(a))*3*anda,A=dobra(X*.5,by+1,tx,ty,5.6,5.8,1);l.push({p:BI.biP,x:X*.5,y:by+1,a:A.a1,sy:.8,...o},{p:BI.biP,x:A.ex,y:A.ey,a:A.a2,sy:.8,sx:.8,...o},{p:BI.biPe,x:tx,y:ty,a:chuta&&!f?-.9:0,...o})};
 const braco=(sx,sy,tx,ty,arma,o={})=>{const[x,y]=c(sx,sy),A=dobra(x,y,tx,ty,5.4,5.8,-1);l.push({p:BI.biB,x,y,a:A.a1,sy:.78,...o},{p:BI.biB,x:A.ex,y:A.ey,a:A.a2,sy:.8,sx:.86,...o});if(arma)l.push({p:BI.balad,x:A.px,y:A.py,a:n==='tiro'?Math.PI/2+(e.mira!==undefined?Math.asin(trava(Math.sin(e.mira),-1,1)):0)*.8:n==='chuva'?0:.5});l.push({p:BI.biMao,x:A.px,y:A.py,...o});return[A.px,A.py]};
 perna(-2.4,Math.PI);const[hx,hy]=c(1.6,-22.4),[tx,ty]=c(-5.4,-23);
 const M2=braco(3,-17,q.mx,q.my,true);
 l.push({p:BI.biTr,x:tx,y:ty,a:.5+q.tr+Math.sin(t*.08)*.12*v+anda*.3-(ar?e.vy*.08:0),sx:.8,sy:.72},{p:BI.biCor,x:c(0,-13.6)[0],y:c(0,-13.6)[1],a:q.tr,sx:.8,sy:.82,d:.5});perna(2.4,0,{d:.4});
 l.push({p:BI.biCab,x:hx,y:hy,a:q.ca+q.tr*.5,sx:.78,sy:.78,d:.5},{p:BI.biLen,x:hx-.6,y:hy-.4,a:q.ca+q.tr*.5,sx:.78,sy:.78,d:.5});const M1=braco(-2.6,-17,q.nx,q.ny,false,{d:.4});
 desenhaPecas(g,l);
 // elástico esticado
 if((n==='tiro'||n==='tripla'&&m>20)&&k>.1){g.strokeStyle='#5a2a1a';g.lineWidth=.9;g.beginPath();g.moveTo(M2[0]+2,M2[1]-5);g.lineTo(M1[0],M1[1]);g.lineTo(M2[0]+2,M2[1]+1);g.stroke();bota(g,BI.pedra,M1[0],M1[1],0,.4,.4)}
 g.restore();
 if(n==='guarda'&&!MOLE){g.globalAlpha=.5+.3*Math.sin(t*.3);g.strokeStyle='#bfeef6';g.lineWidth=1.2;g.beginPath();g.ellipse(cx,pe-15,15,19,0,0,TAU);g.stroke();g.globalAlpha=1}
 if(n==='tiro'&&k>0&&e.mira!==undefined){linhaDeMira(g,cx+d*9,pe-17,e.mira,k,m>=(e.dois?21:29))}
 if(chuta)riscos(g,cx,pe-12,d>0?0:Math.PI,.9);
 return{olho:[cx+d*(hx+5)*Z,pe+(hy-3)*Z],boca:[cx+d*(hx+16)*Z,pe+hy*Z],topo:[cx+d*hx*Z,pe-38],sinal:n==='chute'?[cx+d*8,pe-4]:0}
}});
/* linha de mira: firma quando não vai mais mexer */
function linhaDeMira(g,x,y,a,k,firme_){g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=firme_?.9:.42*k;g.strokeStyle=firme_?'#ff4a2a':'#ffd27a';g.lineWidth=firme_?1.1:.7;g.setLineDash(firme_?[]:[4,4]);g.lineDashOffset=-quadro*.6;g.beginPath();g.moveTo(8,0);g.lineTo(300,0);g.stroke();g.restore();g.globalAlpha=1}
SOLTO.chumbo=(g,q,x,y)=>{const cx=x+q.w/2,cy=y+q.h/2,a=Math.atan2(q.vy,q.vx);g.save();g.translate(cx,cy);g.rotate(a);g.globalCompositeOperation='lighter';clareia(g,'#ffcf7a',0,0,14,.6);g.globalCompositeOperation='source-over';g.strokeStyle='rgba(255,226,170,.7)';g.lineWidth=2;g.beginPath();g.moveTo(-22,0);g.lineTo(0,0);g.stroke();g.fillStyle='#1b0f10';g.beginPath();g.arc(0,0,4.2,0,TAU);g.fill();g.fillStyle='#8a8f98';g.beginPath();g.arc(0,0,3.2,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-1,-1.2,.9,0,TAU);g.fill();g.restore()};
/* ===== Coronel Teiú: lagartão de paletó de linho ===== */
PINTA_CHEFE.coronel=()=>{const a='#4a5a40',b='#a8b47a',n='#20281c';
 BI.coCab=peca(56,40,18,22,g=>{const S='M-12 6C-14-4-9-12 0-13C6-13.6 11-10 17-8C24-6 32-4 33 0C33 5 24 7 14 7.4C6 11-10 14-12 6Z';enche(g,S,grad(g,0,-13,0,10,'#6a7a54',a,'#d8d0a0'));g.save();g.clip(new Path2D(S));pinta_(g,-12,30,-12,2,90,5,['rgba(20,28,16,.6)','rgba(216,216,150,.5)'],.6,1.1);risca(g,'M12 2.6C18 4.4 26 4 33 1',n,1.1);for(let i=0;i<5;i++)enche(g,`M${15+i*3.4} 3l1.6 0l-.8 2.4Z`,'#fff6e0');g.restore();
  olhinho(g,9,-5.4,3,'#e8c03a');risca(g,'M4-9.4C8-10.4 12-9 14-6.6',n,1.7);g.fillStyle=n;g.beginPath();g.arc(30,-2.6,.9,0,TAU);g.fill();enche(g,'M20-1.4C24-3.6 30-2 34 2.4C30 1.4 27 2 25 3.4C23 1.6 21 .4 20-1.4Z','#f2ead6')},{bojo:7,brilho:.3,escama:.5});
 BI.coCha=peca(52,26,26,18,g=>{enche(g,'M-22 2C-14-1 14-1 22 2C20 5.4-20 5.4-22 2Z',grad(g,0,-1,0,5,'#fbf4e2','#cfc3a4'));enche(g,'M-11 1.4C-12-8-9-13-4-13C-1-11 1-11 4-13C9-13 12-8 11 1.4Z',grad(g,-10,0,10,0,'#fffaf0','#d8ccae'));enche(g,'M-11.4 1.6C-11.6-.6-11.6-2.4-11.4-4C-4-2.6 4-2.6 11.4-4C11.6-2.4 11.6-.6 11.4 1.6C4 2.8-4 2.8-11.4 1.6Z','#1f1a18')},{bojo:4,brilho:.24});
 BI.coCor=peca(50,56,25,24,g=>{enche(g,'M-14-16C-18-6-18 12-15 24L15 24C18 12 18-6 13-16C6-20-8-20-14-16Z',grad(g,-16,0,16,0,'#fbf3df','#f0e4c6','#c9b98f'));enche(g,'M1-18C6-12 8-2 7 6L4 6C4-4 2-12-3-18Z','#8a2a24');enche(g,'M-5-18C1-10 4-2 4 8L15 24L2 24L-1 6C-2-4-6-12-10-17Z',grad(g,-8,0,8,0,'#fffaf0','#e8dcbc'));enche(g,'M13-16C10-8 8-1 7 7L12 8C15 0 16-8 13-16Z','#efe3c4');risca(g,'M-1 6L-6 24','rgba(120,100,60,.5)',.8);for(const y of[8,13])risca(g,`M1.6 ${y}l.2 0`,'#a07a2c',1.8);risca(g,'M6 2C9 4 12 4 14 2','#d8a92c',1);g.fillStyle='#d8a92c';g.beginPath();g.arc(11,4.4,2,0,TAU);g.fill();enche(g,'M-13 4C-9 3-7 3.4-6 4.4L-6 7L-13 7.6Z','#d3402e')},{bojo:7,brilho:.16,grao:.2});
 BI.coBr=peca(16,22,8,4,g=>enche(g,'M-4.6-1C-5.6 5-4.6 11-3.4 16L3.4 16C4.6 11 5.4 5 4.4-1C2-3.4-2.6-3.4-4.6-1Z',grad(g,-5,0,5,0,'#fbf3df','#d0c29a')),{bojo:3.4,brilho:.14});
 BI.coMao=peca(13,13,6,5,g=>{enche(g,'M-3.4-3C-4 1-2.4 4 0 4.6C3 5 4.6 2 4-1C3.4-3.4-2-4.4-3.4-3Z',grad(g,-3,-3,3,4,'#7a8a5c',a));for(const x of[-1.4,1,3])enche(g,`M${x-.6} 3.6L${x+.3} 6L${x+.9} 3.4Z`,'#f0e4c8');g.fillStyle='#d8a92c';g.fillRect(-1.4,1.2,2.6,1.2)},{bojo:2.2,brilho:.3});
 BI.coPe=peca(20,22,8,8,g=>{enche(g,'M-4.4-5C-5 0-5 4-4.6 8L4 8C4.6 4 4.6 0 4-5Z',grad(g,-5,0,5,0,'#efe3c4','#b8a87c'));enche(g,'M-5 7C-5 11-5 12-4.4 12.4L9 12.4C9.6 10-2 7.4 4.4 6.6Z',grad(g,0,6,0,12,'#4a2c1c','#1f120c'))},{bojo:2.6,brilho:.5});
 BI.benga=peca(12,50,6,5,g=>{risca(g,'M0-1C-.2 14 .2 30 0 42','#3a1f14',2.6);risca(g,'M-.5 0C-.7 14-.3 30-.5 40','#8a5a38',.7);g.fillStyle='#d8a92c';g.beginPath();g.arc(0,-1.4,2.8,0,TAU);g.fill();g.fillStyle='#fff3b8';g.beginPath();g.arc(-.8,-2.2,.8,0,TAU);g.fill()},{bojo:1.6,brilho:.6});
 BI.garru=peca(28,14,5,6,g=>{enche(g,'M-2-2C-3 1-4 4-3.4 6L0 6C.6 4 1.4 2 3 1.4L3-2Z',grad(g,-3,0,2,4,'#8a5a34','#4a2a18'));enche(g,'M0-3.4L19-3.4L19-.8L0-.8ZM0-.4L19-.4L19 1.8L3 1.8Z',grad(g,0,-3,0,2,'#aab0ba','#4a505a'));g.fillStyle='#d8a92c';g.fillRect(4,-3.6,1.4,5.6)},{bojo:1.4,brilho:.7});
 BI.coRab=tabelaTubo(['#4a5a40','#5c6c48','#8a9660','#c9c48c'],9);
};
telaDe('coronel',{sombra:62,ate:240,raio:76,meio:28,claro:112,pinta(g,e,cx,pe){
 const n=e.modo,m=e.mt,d=e.dir,k=e.arma||0,t=e.ft,v=MOLE?.3:1,ar=!e.onGround,anda=Math.min(1,Math.abs(e.vx)/.8)*(ar?0:1),bate=n==='bengala'&&e.atinge,gira=n==='rabo'&&e.atinge;
 const q=amacia(e,{y:n==='salto'&&!ar?6*k:n==='cansa'?2:0,tr:bate?.26:n==='bengala'?-.2*k:n==='cansa'||n==='tonta'?.2:n==='urra'||n==='vence'?-.16:n==='salto'&&ar?.1:n==='rabo'?-.14*k:0,ca:n==='urra'||n==='vence'?-.34:n==='cansa'?.24:bate?.1:0,mx:bate?26:n==='bengala'?mistura(12,-14,k):n==='urra'?8:12,my:bate?-30:n==='bengala'?mistura(-31,-48,k):n==='urra'?-44:-31,ba:bate?-1.36:n==='bengala'?mistura(0,2.5,k):n==='urra'?3.1:0,gx:n==='garrucha'?20:-9,gy:n==='garrucha'?-32:-19},bate?.6:.26),dorme=n==='calma';
 g.save();g.translate(cx,pe+q.y);let D=d;if(gira){const u=((m-(e.dois?25:30))/18);D=d*Math.cos(u*TAU);if(Math.abs(D)<.5)D=.5*Math.sign(D||1)}g.scale(D,1);const l=[],by=-15,W=Math.sin(e.fase*2)*.8*anda,co=Math.cos(q.tr),se=Math.sin(q.tr),c=(x,y)=>[x*co-(y-by)*se,by+W+x*se+(y-by)*co];
 const rab=[],up=n==='rabo'?k:0;for(let i=0;i<=14;i++){const u=i/14;rab.push({x:-7-u*(gira?66:44)*(1-up*.4),y:by+4+(gira?u*6:u*10-up*26*u*u)+Math.sin(t*.07-u*3.4)*(3+up*2)*u*v,w:13*(1-u*.84)})}l.push({f:(g,f)=>tuboVivo(g,f,rab,BI.coRab)});
 const perna=(X,f,o={})=>{const a=e.fase*1.6+f;l.push({p:BI.coPe,x:X+Math.cos(a)*5*anda+(ar?(f?-5:4):0),y:-12.6-Math.max(0,Math.sin(a))*3*anda-(ar?(f?1:4):0),a:ar?(f?.4:-.3):0,...o})};
 perna(-5,Math.PI);
 const braco=(sx,sy,tx,ty,o={})=>{const[x,y]=c(sx,sy),A=dobra(x,y,tx,ty,13,12,-1);l.push({p:BI.coBr,x,y,a:A.a1,sy:.84,...o},{p:BI.coBr,x:A.ex,y:A.ey,a:A.a2,sy:.76,sx:.86,...o});return A};
 const[hx,hy]=c(6,-52),[bx,b_]=c(0,-29);
 // braço da garrucha atrás do corpo, bengala na frente
 if(n==='garrucha'){const an=e.mira===undefined?0:(d>0?e.mira:Math.PI-e.mira),A=braco(5,-41,5+Math.cos(an)*20,-34+Math.sin(an)*20);l.push({p:BI.garru,x:A.px,y:A.py,a:Math.atan2(Math.sin(an),Math.cos(an))-(m>(e.dois?38:46)?.3:0)},{p:BI.coMao,x:A.px,y:A.py})}else{const A=braco(5,-41,q.gx+16,q.gy-2);l.push({p:BI.coMao,x:A.px,y:A.py})}
 l.push({p:BI.coCor,x:bx,y:b_,a:q.tr,sx:.86,sy:.86,d:.6});perna(6,0,{d:.5});l.push({p:BI.coCab,x:hx,y:hy,a:q.ca+q.tr*.5+(dorme?.2:0),d:.6},{p:BI.coCha,x:hx+Math.sin(q.ca)*8-1,y:hy-10+(1-Math.cos(q.ca))*2,a:q.ca+q.tr*.5-.1,d:.6});
 {const[x,y]=c(-9,-41),A=dobra(x,y,q.mx,q.my,13,13,-1);l.push({p:BI.benga,x:A.px,y:A.py,a:q.ba,sy:bate||n==='bengala'?.9:.71},{p:BI.coBr,x,y,a:A.a1,sy:.84,d:.5},{p:BI.coBr,x:A.ex,y:A.ey,a:A.a2,sy:.8,sx:.86,d:.5},{p:BI.coMao,x:A.px,y:A.py,d:.5})}
 desenhaPecas(g,l);g.restore();
 if(bate){g.save();g.translate(cx+d*8,pe-24);g.scale(d,1);for(let i=0;i<2;i++)meiaLua(g,50-i*8,5,-1.4,.7,[[1,'#c9a02c',.5],[.62,'#fff6dc',1]],1);g.restore()}
 if(gira){g.save();g.globalAlpha=.6;g.strokeStyle='#e8ecc0';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.ellipse(cx,pe-9,62-i*9,7-i,0,m*.5+i,m*.5+i+2.4);g.stroke()}g.restore()}
 if(n==='garrucha'&&k>0&&e.mira!==undefined)linhaDeMira(g,cx+Math.cos(e.mira)*24,pe-32+Math.sin(e.mira)*24,e.mira,k,m>=(e.dois?25:33));
 return{olho:[cx+d*(hx+10),pe+hy-6],boca:[cx+d*(hx+30),pe+hy+4],topo:[cx+d*hx,pe-80],sinal:n==='rabo'?[cx-d*34,pe-26]:n==='garrucha'?[cx+(e.mira===undefined?d:Math.cos(e.mira))*30,pe-32+(e.mira===undefined?0:Math.sin(e.mira)*30)]:0}
}});
