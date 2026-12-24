/* ===== Boitatá: corpo de brasa viva, cabeça de cobra com crista de chama e olhos azuis no lombo ===== */
PINTA_CHEFE.boitata=()=>{const a='#ff8a2a',b='#ffd27a',n='#7a1c10';
 BI.btCab=peca(56,40,22,22,g=>{const S='M-15 2C-17-8-9-14 0-13.4C9-13 17-8 24-3.6C29 0 28 5 22 6.6C12 9-4 12-11 9C-14 7.4-14.8 5-15 2Z';enche(g,S,grad(g,-4,-13,4,10,b,a,'#d8421c'));g.save();g.clip(new Path2D(S));for(let i=0;i<9;i++)for(let j=0;j<5;j++)risca(g,`M${-15+i*4+(j&1)*2} ${-11+j*4}q2 2.4 4 0`,'rgba(150,34,10,.5)',.7);risca(g,'M6 5C14 5 20 4 28 1.6',n,1.3);for(let i=0;i<5;i++)enche(g,`M${10+i*3.4} 4.6l1.8-.2l-.8 3Z`,'#fff6e0');g.restore();
  enche(g,'M-9-10C-13-17-20-19-26-16C-20-14-17-10-15-5ZM-2-12.6C-4-19-10-23-16-22C-12-19-10-15-8-11Z',grad(g,-20,-18,-6,-8,'#fff3c4',a));
  for(const[x,y,r]of[[8,-5.6,3.6]]){g.fillStyle='#0c2a3a';g.beginPath();g.ellipse(x,y,r+1,r,.3,0,TAU);g.fill();g.fillStyle='#7ff0ff';g.beginPath();g.ellipse(x,y,r,r*.8,.3,0,TAU);g.fill();g.fillStyle='#06141c';g.beginPath();g.ellipse(x+.6,y,.9,r*.76,.3,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-1.2,y-1.4,.8,0,TAU);g.fill()}risca(g,'M3-10L13-7.6',n,1.8);g.fillStyle=n;g.beginPath();g.ellipse(24.6,-1.4,1.1,.7,.5,0,TAU);g.fill()},{bojo:7,brilho:.5,tinta:.7});
 BI.btMan=peca(40,16,14,5,g=>{enche(g,'M-8-1C-2 2 10 2 22-1C22 3 16 6.6 6 7C-2 7.4-7 4-8-1Z',grad(g,0,-1,0,7,a,n));risca(g,'M-5 0C2 2.4 12 2.4 21 .2','#5a0f0a',1.6)},{bojo:3,brilho:.4});
 BI.btOlho=peca(14,14,7,7,g=>{g.fillStyle='#fff3c4';g.beginPath();g.arc(0,0,5,0,TAU);g.fill();g.fillStyle='#5fe0f4';g.beginPath();g.arc(.4,0,3.4,0,TAU);g.fill();g.fillStyle='#08202c';g.beginPath();g.ellipse(.6,0,1.1,2.8,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-1,-1.6,.8,0,TAU);g.fill()},{bojo:3,brilho:.6});
 BI.btTubo=tabelaTubo(['#ffb04a','#ff8a2a','#f0641e','#d8421c','#a82a14'],7,LB,.2);
};
/* o corpo inteiro, do pescoço à ponta: cada ponto está a 3 unidades do outro */
function corpoBoitata(g,pts,t,chao,ini=0,larg=17){
 const n=pts.length;if(n<4)return;const l=[];for(let i=2;i<n;i+=3){const u=(i+ini)/84;l.push({x:pts[i].x,y:pts[i].y+Math.sin(t*.14-i*.16)*(MOLE?0:1.4)*Math.min(1,i/14),w:Math.max(1.6,larg*(1-u*u*.9)*(u<.08?.8+u*2.5:1)*Math.min(1,.12+(n-i)/22))})}
 if(l.length<2)return;g.save();g.beginPath();g.rect(-1e5,-1e5,2e5,1e5+chao);g.clip();
 g.globalCompositeOperation='lighter';for(let i=0;i<l.length;i+=3)clareia(g,'#ff7a24',l[i].x,l[i].y,l[i].w*1.9,.26);g.globalCompositeOperation='source-over';
 for(let i=1;i<l.length-1;i+=2){const A=l[i-1],B=l[i+1],a=Math.atan2(B.y-A.y,B.x-A.x),s=Math.cos(a)<0?1:-1;g.save();g.translate(l[i].x+Math.sin(a)*s*-l[i].w*.3,l[i].y-Math.abs(Math.cos(a))*l[i].w*.34);chama(g,0,2,l[i].w*.86,t+i*9,i,1);g.restore()}
 tuboVivo(g,0,l,BI.btTubo);tuboVivo(g,1,l,BI.btTubo);
 for(let i=2;i<l.length-3;i+=3){const z=.42*l[i].w/17;for(const c of[1,0])bota(g,BI.btOlho,l[i].x,l[i].y,0,z*1.3,z*1.3*(((t+i*31)%190)<8?.15:1),c)}
 g.restore();
}
telaDe('boitata',{semSombra:()=>true,raio:60,meio:13,pinta(g,e,cx,pe){
 const n=e.modo,k=e.arma||0,t=e.ft,cy=pe-e.h/2,chao=(cur.y+21)*T,a0=e.rumo||0,d=Math.cos(a0)<0?-1:1,a=d>0?a0:Math.PI-a0,ab=n==='urra'||n==='vence'||n==='olhos'&&k<.1&&e.mt>30?1:n==='rasteja'||n==='arco'&&e.vez?.7:n==='cansa'?.35+.2*Math.sin(t*.12):.08+k*.5;
 if(!e.fundo||n==='cansa'||n==='cai'){corpoBoitata(g,e.pts,t,chao+(n==='calma'||n==='cai'?0:0));
  g.save();g.beginPath();g.rect(-1e5,-1e5,2e5,1e5+chao+1);g.clip();g.translate(cx,cy);g.scale(d,1);const A=n==='cansa'||n==='calma'||n==='cai'||n==='volta'?.08:Math.atan2(Math.sin(a),Math.cos(a));g.rotate(A);
  desenhaPecas(g,[{p:BI.btMan,x:2,y:4+ab*2,a:ab*.42},{p:BI.btCab,x:0,y:-1,a:-ab*.16}]);
  for(let i=0;i<3;i++)chama(g,-9-i*3,-10+i*3,(e.dois?15:11)*(1+k*.4)-i*2,t+i*17,i,1);g.restore()}
 return{olho:[cx+d*8,cy-7],boca:[cx+d*20,cy+5],topo:[cx,cy-24]}
 },antes(g,e){if(e.velho){const n=Math.max(1,quadro-(e.vq_??quadro));e.vq_=quadro;e.velho.length=Math.max(0,e.velho.length-2*Math.min(4,n));if(e.velho.length>5)corpoBoitata(g,e.velho,e.ft,(cur.y+21)*T,84-e.velho.length);else{e.velho=null;e.vq_=undefined}}},
 brilho(g,e){if(!e.fundo){const cx=e.x+e.w/2,cy=e.y+e.h/2;clareia(g,'#ff8a2a',cx,cy,34,.5+.4*(e.arma||0))}},
 luz:e=>e.fundo?[[e.x+14,(cur.y+20)*T,60,.5]]:[[e.x+14,e.y+13,130,.9],...(e.pts[30]?[[e.pts[30].x,e.pts[30].y,90,.6]]:[]),...(e.pts[60]?[[e.pts[60].x,e.pts[60].y,70,.5]]:[])]
});
SOLTO.marca=(g,q,x,y)=>{const u=Math.min(1,q.t/12),cx=x+q.w/2,b=y+q.h;g.globalCompositeOperation='lighter';clareia(g,'#ff5a2a',cx,b,q.w*.8,.5*u+.2*Math.sin(q.t*.5)*(MOLE?0:1));g.globalCompositeOperation='source-over';alvoNoChao(g,cx,b,q.w*.5*u,.9);g.strokeStyle='rgba(255,170,80,.8)';g.lineWidth=1;for(let i=0;i<4;i++){const z=(q.t*.05+i/4)%1;g.globalAlpha=(1-z)*u;g.beginPath();g.moveTo(cx+(i-1.5)*7,b-z*16);g.lineTo(cx+(i-1.5)*7,b-z*16-4);g.stroke()}g.globalAlpha=1};
SOLTO.fogueira=(g,q,x,y,t)=>{const k=Math.min(1,q.t/10)*Math.min(1,(q.n-q.t)/10);if(k<=0)return;for(const[dx,s]of[[-4,8],[4,9],[0,13]])chama(g,x+9+dx,y+q.h,s*k,t+dx*9+q.x,dx,1)};
SOLTO.olho=(g,q,x,y,t)=>{const cx=x+q.w/2,cy=y+q.h/2;g.globalCompositeOperation='lighter';clareia(g,'#ff8a2a',cx,cy,20,.6);g.globalCompositeOperation='source-over';g.save();g.translate(cx,cy);g.rotate(Math.atan2(q.vy,q.vx)+Math.PI/2);chama(g,0,12,12,t+q.x,1,1);g.restore();for(const c of[1,0])bota(g,BI.btOlho,cx,cy,0,1,(q.t%70)<6?.2:1,c)};
/* ===== Rasga-Mortalha: suindara branca, cara de coração, garra comprida e pano rasgado nos pés ===== */
PINTA_CHEFE.rasga=()=>{const br='#fbf6ea',cr='#e8d8b4',ou='#c99a54',es='#7a5a34',pr='#1b1214',Q=Math.PI/2;
 for(const L of[0,1]){const c=L?{a:'#cbbfa4',b:'#a08450',c:'#6a5234'}:{a:br,b:ou,c:es},s=L?'L':'P',op={bojo:2,brilho:L?.06:.16,grao:.12};
  BI['rmA'+s]=peca(48,46,38,34,g=>{for(let i=0;i<8;i++){const t=i/7;poePena(g,2.6*t,-24*t,Q-.62+t*.92,()=>penaLonga(g,26+4*Math.sin(t*3),6.4,[c.b,c.a,c.b],3))}for(let i=0;i<8;i++){const t=i/7;poePena(g,2.8*t+.6,-24*t-.6,Q-.5+t*.84,()=>penaLonga(g,15,5,[c.b,c.a,c.b],1))}enche(g,'M-2.4 4.6C.6 5.6 4.6 4.4 5-.6C5.8-9 6.6-17 6.8-25C6-28.4 2.6-29 1-26.4C.4-17-1-8-3.4-.4C-4 1.8-3.6 3.8-2.4 4.6Z',grad(g,-3,0,6,0,c.b,c.a,c.b));pinta_(g,-2,6,-26,3,30,L+3,['rgba(60,40,24,.55)','rgba(255,255,255,.6)'],.4,.6)},op);
  BI['rmB'+s]=peca(60,50,42,38,g=>{for(let i=0;i<9;i++){const t=i/8;poePena(g,.4+t*2.6,-1-t*1.4,Q+.12+t*1.42,()=>penaLonga(g,27+9*Math.sin(.5+t*1.9),6.4-t*1.4,[c.b,c.a,c.a,c.b],4))}for(let i=0;i<8;i++){const t=i/7;poePena(g,1+t*2.4,-1-t*1.4,Q+.16+t*1.34,()=>penaLonga(g,13,4.6,[c.b,c.a,c.b],0))}enche(g,'M-2.6 1.6C-3-2 0-5.6 4.4-6.6C7.4-6.6 7.8-3.4 6.2-.8C4 2.4-1.4 4-2.6 1.6Z',grad(g,0,-6,0,3,c.a,c.b))},op)}
 BI.rmCor=peca(34,44,17,20,g=>{const S='M-10-12C-13-2-10 12-3 20C3 21 8 14 11 4C12-4 11-11 7-14C2-17-6-16-10-12Z';enche(g,S,grad(g,-12,0,12,0,ou,br,br));g.save();g.clip(new Path2D(S));for(let i=0;i<7;i++)for(let j=0;j<9;j++)risca(g,`M${-11+i*3.6+(j&1)*1.8} ${-14+j*4}q1.6 2.4 3.4 0`,i<2?'rgba(90,60,30,.45)':'rgba(190,164,120,.4)',.5);pinta_(g,-4,10,-12,16,26,6,['rgba(70,48,28,.65)'],.35,.4);g.restore()},{bojo:6,brilho:.1});
 BI.rmCab=peca(34,34,17,18,g=>{enche(g,'M-12 1C-13-9-6-14.6 1-14.6C9-14.4 14-8 13 1C12 9 5 13 0 13C-6 13-11.4 9-12 1Z',grad(g,-12,0,12,0,ou,cr,ou));pinta_(g,-11,12,-14,-6,24,2,['rgba(70,48,28,.6)','rgba(255,255,255,.6)'],.35,.4);
  enche(g,'M2-6.6C5-11.4 12.6-9.6 12.4-2C12 5 6 10 2.4 11.6C-2 10-8.6 5-8.6-2C-8.6-9.6-1-11.4 2-6.6Z',grad(g,0,-10,0,11,'#fffdf6','#efe4cc'));risca(g,'M2-6.6C5-11.4 12.6-9.6 12.4-2C12 5 6 10 2.4 11.6C-2 10-8.6 5-8.6-2C-8.6-9.6-1-11.4 2-6.6Z','#a87a3a',.9);
  for(const x of[-2.8,7]){g.fillStyle=pr;g.beginPath();g.ellipse(x,-1.6,2.5,3,x<0?.2:-.2,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-.7,-2.8,.7,0,TAU);g.fill();g.fillStyle='rgba(180,140,90,.35)';g.beginPath();g.ellipse(x,-1.6,4,4.4,0,0,TAU);g.fill()}
  risca(g,'M2-6C2.2-2 2.2 0 2.2 2','rgba(168,122,58,.6)',.9)},{bojo:5,brilho:.14});
 BI.rmBic=peca(8,13,4,2,g=>enche(g,'M-1.8-1C-2 3-.8 6.6 .6 8.6C2.4 6.4 2.8 2.6 2-1C1-2-1-2-1.8-1Z',grad(g,0,-1,0,8,'#f4dcb0','#a87a4a')),{bojo:1.3,brilho:.6});
 BI.rmGar=peca(18,28,8,4,g=>{enche(g,'M-3.4-2.6C-3.6 3-2 8-1 11L1.6 11C2.6 8 3.6 3 3-2.6Z',grad(g,0,-3,0,11,br,cr));for(const a of[-.8,0,.8]){const x=Math.sin(a)*5,y=13+Math.cos(a)*4;risca(g,`M.2 11Q${x*.7} 12 ${x} ${y}`,'#c9a878',1.8);enche(g,`M${x-.8} ${y-.6}C${x+.6} ${y+1} ${x+1.4} ${y+2.8} ${x+1.2} ${y+5}C${x-.4} ${y+3.6} ${x-1.2} ${y+1.4} ${x-.8} ${y-.6}Z`,pr)}},{bojo:1.6,brilho:.4});
 BI.rmPan=peca(34,34,17,5,g=>{enche(g,'M-9-2C-3-4 5-4 10-1.6C11 8 9 14 12 22L7 19L5 26L1 20L-3 27L-5 19L-10 23C-8 14-11 8-9-2Z',grad(g,0,-3,0,26,'#f2ece0','#c9bfae','#8f8574'));for(const x of[-6,-1,4,8])risca(g,`M${x}-1C${x+1.4} 8 ${x-1.4} 14 ${x+.6} 19`,'rgba(90,78,66,.4)',.7)},{bojo:1.8,brilho:.08,tinta:.5});
};
telaDe('rasga',{sombra:46,ate:240,raio:80,meio:15,claro:112,semSombra:e=>e.sumida>.5,
 antes(g,e,cx,pe){if(e.modo==='some'&&e.sumida>.4&&e.mt>30){const k=Math.max(.25,e.arma),z=.6+.4*k;g.globalCompositeOperation='lighter';for(const d of[-1,1])clareia(g,'#ffe7a0',cx+e.dir*4+d*5,pe-22,9*z,.8*k);g.globalCompositeOperation='source-over';for(const d of[-1,1]){g.fillStyle='#fff6c8';g.beginPath();g.ellipse(cx+e.dir*4+d*5,pe-22,2.6*z,3.2*z*(MOLE?1:Math.min(1,.2+Math.abs(Math.sin(e.mt*.18))*1.4)),0,0,TAU);g.fill()}}},
 pinta(g,e,cx,pe){
  const n=e.modo,m=e.mt,k=e.arma||0,t=e.ft,v=MOLE?.4:1,d=e.dir,cy=pe-e.h/2,mer=n==='rasante'&&!k&&m>20,gri=n==='grito',pousa=n==='cansa'||n==='tonta'||n==='calma'||n==='cai'||n==='volta',gar=n==='garras'&&m<14,vis=1-(e.sumida||0);if(vis<=.02)return{olho:[cx+d*6,cy-14]};
  const bt=Math.sin(t*(n==='ronda'?.2:.26)),q=amacia(e,{a:mer?.7:gar?-.5:gri?-.25+.2*k:n==='urra'||n==='vence'?-.3:.1,f:mer?.86:gri||n==='urra'||n==='vence'?1:pousa?-.72:gar?.9:n==='rasante'?.95:n==='mortalha'?.9:2,ga:gar?-1.1:mer?.9:pousa?0:.3,ca:mer?-.5:gri?-.1:pousa?.1:0,bi:gri?k:n==='urra'||n==='vence'?1:0,ab:mer?.4:pousa?.15:1},gar?.6:.24);
  const F=q.f>1.2?bt*v+(MOLE?.5:0):q.f+Math.sin(t*.5)*.05*v,c=Math.cos(q.a),s=Math.sin(q.a),l=[],R=(x,y)=>[x*c-y*s,x*s+y*c-(pousa?0:F*2.4)];
  if(vis<1)g.globalAlpha=vis;g.save();g.translate(cx,cy);g.scale(d,1);
  const asa=(s_,ox,oy,z,at)=>{const Fq=Math.abs(F)<.16?.16:Math.abs(F),sg=F<0?-1:1,h=(.4+.6*Fq)*z,[px,py]=R(ox,oy),a=q.a*.4+sg*mistura(-.86,-.4,Fq)*(pousa?.5:1)+at,C=Math.cos(a),S=Math.sin(a),wx=3*z,wy=-25*h*sg;l.push({p:BI['rmB'+s_],x:px+wx*C-wy*S,y:py+wx*S+wy*C,a:a+sg*mistura(-1.15,.08,q.ab)*.9,sx:z*(.6+.4*q.ab),sy:h*sg},{p:BI['rmA'+s_],x:px,y:py,a,sx:z,sy:h*sg})};
  asa('L',4,-8,.98,.3);const[gx,gy]=R(2,13),[g2,h2]=R(-3,13.6),ga=q.ga+q.a*.5;
  l.push({p:BI.rmPan,x:gx-1,y:gy+(pousa?0:8),a:q.a*.6+Math.sin(t*.1)*.16*v-(e.vx*d||0)*.05,sx:.8,sy:pousa?.36:.8},{p:BI.rmGar,x:gx,y:gy-2,a:-ga+.1,sy:pousa?.6:1},{p:BI.rmGar,x:g2,y:h2-2,a:-ga,sy:pousa?.6:1,d:.4},{p:BI.rmCor,x:R(0,0)[0],y:R(0,0)[1],a:q.a,d:.5});
  asa('P',-3,-8,1.06,0);const[hx,hy]=R(5,-18),ca=q.a*.4+q.ca+(n==='calma'?Math.sin(t*.02)*.3:n==='ronda'?Math.sin(t*.05)*.14*v:0);
  l.push({p:BI.rmCab,x:hx,y:hy,a:ca,d:.5},{p:BI.rmBic,x:hx+2.2*Math.cos(ca)-1.6*Math.sin(ca),y:hy+2.2*Math.sin(ca)+1.6*Math.cos(ca),a:ca-q.bi*.2,sy:1+q.bi*.24});if(q.bi>.2)l.push({f:(g,f)=>{if(f){g.fillStyle='#6a1420';g.beginPath();g.ellipse(hx+2.6,hy+10,2.4*q.bi,4*q.bi,0,0,TAU);g.fill()}}});
  desenhaPecas(g,l);g.restore();g.globalAlpha=1;
  if(gar){g.save();g.translate(cx+d*12,cy);g.scale(d,1);for(let i=0;i<3;i++)meiaLua(g,22,2.4,-1+i*.36,.3+i*.3,[[1,'#ffffff',.9]],1);g.restore()}
  if(mer)riscos(g,cx,cy,Math.atan2(e.vy||0,(e.vx||d*4)),.8);
  return{olho:[cx+d*(hx+4),cy+hy-3],boca:[cx+d*(hx+4),cy+hy+8],topo:[cx+d*hx,cy+hy-20],sinal:n==='some'?[cx,cy-40]:0}
 }});
SOLTO.grito=(g,q,x,y)=>{const cx=x+q.w/2,cy=y+q.h/2,a=Math.atan2(q.vy,q.vx),k=Math.min(1,q.t/6)*Math.min(1,(110-q.t)/16);g.save();g.translate(cx,cy);g.rotate(a);g.globalAlpha=Math.max(0,k);g.lineCap='round';for(let i=0;i<3;i++){const r=9-i*2.6;for(const[c,w]of[['#1b0f10',3.6],['#fff6e0',2]]){g.strokeStyle=c;g.lineWidth=w-i*.4;g.beginPath();g.arc(-6-i*4,0,r+2,-.85,.85);g.stroke()}}g.restore();g.globalAlpha=1};
SOLTO.pano=(g,q,x,y,t)=>{const cx=x+q.w/2,k=q.caiu?Math.max(0,1-(q.t-q.caiu)/26):1;if(!q.caiu)alvoNoChao(g,q.alvo,q.chao,15,.35+.4*Math.min(1,q.t/60));g.globalAlpha=k;for(const c of[1,0])bota(g,BI.rmPan,cx,y,q.caiu?0:Math.sin(q.t*.09+1.4)*.4,.86,q.caiu?.3:.62,c);g.globalAlpha=1};
