/* ===== a Caranguejeira: oito pernas peludas, listra cor de brasa, e um fio de teia no teto ===== */
PINTA_CHEFE.aranha=()=>{const a='#4a3630',c='#d9853a',n='#1d1210',P='rgba(236,176,120,.6)';
 BI.agA=peca(46,40,25,21,g=>{const S='M-19 2C-21-10-12-18-1-17.6C11-17 17-8 15.6 2C14 12-2 18-11 13.6C-16 11-18.4 7-19 2Z';enche(g,S,grad(g,-6,-18,4,15,'#8a5e48',a,n));g.save();g.clip(new Path2D(S));enche(g,'M-6-19C-3-10 2-8 7-12L10-19Z',c);for(const[y,k]of[[-6,1],[0,.86],[6,.66]])risca(g,`M${-16*k} ${y-1}C${-8*k} ${y+4} ${6*k} ${y+4} ${15*k} ${y-2}`,c,2.2*k);for(const[x,y]of[[-3,-9],[-4,-2.6],[-4.6,3.6]])enche(g,`M${x-3} ${y}C${x-1} ${y-3} ${x+2} ${y-3} ${x+4} ${y}C${x+2} ${y+2.4} ${x-1} ${y+2.4} ${x-3} ${y}Z`,n);g.restore();pelos(g,-16,12,-14,10,230,2,P,2.6,-.5);pelos(g,-17,-8,-10,9,30,9,P,2.6,-.8)},{bojo:10,brilho:.16});
 BI.agF=peca(38,32,16,17,g=>{const S='M-12 0C-12.6-8-5-11.6 2-10.6C9.4-9.6 14-4.6 13.4 2C12.6 8-2 10-8 7.4C-11 6-11.8 3-12 0Z';enche(g,S,grad(g,0,-11,0,9,'#8a6450',a,n));g.save();g.clip(new Path2D(S));risca(g,'M-10-3C-4-6 4-6 11-3',c,1.4);g.restore();pelos(g,-11,8,-10,7,110,4,P,2.6,-.6);for(const[x,y,r]of[[7.4,-5.4,2.2],[11.2,-3,1.8],[3.6,-7,1.4],[10,-7.2,1.2],[13,-.2,1.1]])olhinho(g,x,y,r,'#ff7a3a')},{bojo:5.6,brilho:.24});
 BI.agQ=peca(12,18,5,3,g=>{enche(g,'M-3-1C-3.4 3-1.6 6 .6 7L3.4 5C4 2 3.4 0 2.6-1.4Z',grad(g,-3,0,3,4,'#7a5a48',n));enche(g,'M.2 6C3.6 7.4 4.8 10.4 2.6 14C2.4 10.8 1 8.6-1.4 7.4Z','#e8d4b4')},{bojo:2,brilho:.5});
 BI.agP1=peca(13,22,6.5,3,g=>{enche(g,'M-1.9-1.6C-2.5 5-2.1 11-1.3 17L1.3 17C2.1 11 2.5 5 1.9-1.6Z',grad(g,-2,0,2,0,'#94705a',a));enche(g,'M-2.3 9L2.3 9L2 12.4L-2 12.4Z',c);pelos(g,-1.6,2,0,14,26,3,P,1.3,-.5);pelos(g,-1,2,0,14,14,5,P,1.2,.6)},{bojo:1.9,brilho:.3,tinta:.5});BI.agP1.l=16;
 BI.agP2=peca(12,25,6,3,g=>{enche(g,'M-1.6-1.4C-1.9 6-1.3 13-.5 20.4L.5 20.4C1.3 13 1.8 6 1.5-1.4Z',grad(g,0,0,0,20,'#94705a',a,n));enche(g,'M-1.8 6L1.7 6L1.5 9.4L-1.6 9.4Z',c);pelos(g,-1.3,1.2,0,16,24,6,P,1.2,-.5);pelos(g,-.8,1.4,0,16,12,7,P,1.1,.6)},{bojo:1.5,brilho:.3,tinta:.5});BI.agP2.l=20;
};
telaDe('aranha',{sombra:84,ate:300,raio:74,meio:18,claro:108,
 semSombra:e=>(e.teto||0)>.6,
 antes(g,e,cx,pe){if(e.modo==='mira'||e.modo==='desaba'){const y=cur.y*T+17*T,k=e.modo==='mira'?e.arma:1;alvoNoChao(g,cx,y,16+k*18,.4+.6*k)}
  if(e.modo==='sobe'&&e.mt>14||e.modo==='mira'){g.strokeStyle='rgba(236,240,234,.8)';g.lineWidth=.9;g.beginPath();g.moveTo(cx,cur.y*T+2*T);g.lineTo(cx,pe-18);g.stroke()}},
 pinta(g,e,cx,pe){
  const n=e.modo,m=e.mt,d=e.dir,k=e.arma||0,t=e.ft,v=MOLE?.3:1,tt=suave(.2,.8,e.teto||0),anda=Math.min(1,Math.abs(e.vx)/.8)*(e.onGround||n==='mira'?1:.2),ar=!e.onGround&&n!=='mira'&&n!=='sobe';
  const q=amacia(e,{y:n==='bote'&&!ar?5*k:n==='cansa'||n==='tonta'?6:n==='calma'?7:ar?-3:0,ca:n==='pelos'?.3*k:n==='urra'||n==='vence'?-.5:n==='bote'?.16*k:n==='teia'?-.3*k:0,ab:n==='pelos'?-.5*k:n==='teia'?.3*k:0,ex:ar?1.25:n==='cansa'?1.12:n==='sobe'?.7:1,er:n==='urra'||n==='vence'?1:n==='pelos'?.4*k:0},.28),tr=k>.4?Math.sin(t*1.5)*.7*v:0,l=[];
  g.save();g.translate(cx,pe-(tt>0?e.h*tt:0));g.scale(d,1-2*tt||.01);
  const cy=-18+q.y*.7+Math.sin(t*.06)*.6*v,pe_=(i,z)=>{const f=e.fase*1.6+i*1.75+z*2.6,bx=(i-1.2)*3.4+(z?1:-1),X=[-36,-21,23,39][i]*q.ex+(z?2.4:-1.4)+Math.cos(f)*4*anda,Y=-.6-Math.max(0,Math.sin(f))*4.4*anda-(ar?4:0),up=q.er*(i===3?1:0),tx=mistura(X,30,up),ty=mistura(Y,-34+Math.sin(t*.4+z)*3*v,up),A=dobra(bx,cy,tx,ty,19.4,26,i<2?1:-1),o=z?{}:{d:.6};l.push({p:BI.agP1,x:bx,y:cy,a:A.a1,sy:19.4/16,...o},{p:BI.agP2,x:A.ex,y:A.ey,a:A.a2,sy:26/20,...o})};
  for(let i=0;i<4;i++)pe_(i,1);
  l.push({p:BI.agA,x:-14+tr,y:cy-5,a:-.18+q.ab+Math.sin(t*.06+1)*.03*v,d:.6});for(let i=0;i<4;i++)pe_(i,0);l.push({p:BI.agQ,x:17+tr,y:cy+3,a:-.5-(n==='bote'&&k?.4*k:0)+q.ca},{p:BI.agF,x:9+tr,y:cy,a:q.ca,d:.6},{p:BI.agQ,x:13+tr,y:cy+4,a:-.2+(n==='bote'&&k?.4*k:0)+q.ca});
  desenhaPecas(g,l);g.restore();
  const s=1-2*tt,b=pe-(tt>0?e.h*tt:0);return{olho:[cx+d*18,b+(cy-5)*s],boca:[cx+d*20,b+(cy+6)*s],topo:[cx+d*4,b-38],sinal:n==='pelos'?[cx-d*12,b+(cy-20)*s]:[cx+d*19,b+(cy-6)*s]}
 }});
PINTA_MOB.fil=()=>{BI.filC=peca(14,11,7,7,g=>{const S='M-5 0C-5.4-4-2-5.4 1-5C4.6-4.6 5.4-1.6 5 .8C4 3-3.6 3.2-5 0Z';enche(g,S,grad(g,0,-5,0,3,'#8a5e48','#3a2822'));risca(g,'M-4-1.6C-1 0 2 0 4.6-2','#d9853a',.9);pelos(g,-5,3,-5,2,40,2,'rgba(236,176,120,.6)',1.4,-.6);olhinho(g,3,-2.2,1.1,'#ff7a3a');olhinho(g,4.6,-.8,.7,'#ff7a3a')},{bojo:2.8,brilho:.2});BI.filP=pataDe('#7a5644','#1d1210',4.6,.6)};
TRACO_MOB.fil=(g,e,x,y)=>poe_(g,e,x,y,l=>{const cy=-4.4+(e.arma||0)*1.2,k=Math.min(1,Math.abs(e.vx))*1;for(let i=0;i<4;i++){const f=e.ft*.5+i*1.7;perna_(l,BI.filP,(i-1.5)*1.2,cy,[-8,-4,4,8][i]+Math.cos(f)*k,-.2-Math.max(0,Math.sin(f))*1.6*k,4.4,5,i<2?1:-1)}l.push({p:BI.filC,x:0,y:cy,d:.4})});
/* ===== Cabriola: cabra preta de chifre em brasa e olho de fogo ===== */
PINTA_CHEFE.cabra=()=>{const a='#3c2c34',b='#6a5058',n='#170c10',P='rgba(150,116,128,.5)';
 BI.cbC=peca(62,42,30,24,g=>{const S='M-23-1C-25-10-17-16-6-14.6C3-13.6 10-18 18-14C24-10 24 1 19 6C10 12-10 13-18 9C-21.6 7-22.6 3-23-1Z';enche(g,S,grad(g,0,-16,0,11,b,a,n));g.save();g.clip(new Path2D(S));pelos(g,-24,20,-15,8,260,3,P,4,-.35);pelos(g,-24,20,-4,10,120,5,'rgba(20,10,14,.6)',4,-.3);for(const[x,y]of[[-14,2],[-5,5],[6,5],[14,1]])risca(g,`M${x} ${y}q1.6 2.6 0 5`,'rgba(255,120,40,.5)',.8);g.restore();enche(g,'M-22-6C-27-10-29-14-28-18C-24-16-21-13-19.6-10Z',a)},{bojo:9,brilho:.16});
 BI.cbJ=peca(50,16,25,4,g=>{const r=sorte(8);for(let i=0;i<34;i++){const x=-20+i*1.2+r(),l=2.4+r()*3.4;enche(g,`M${x-1.8}-2.4L${x+1.8}-2.4L${x-.6-r()} ${l}Z`,r()<.5?'#2c1d24':'#231519')}},{bojo:1,brilho:.06,tinta:.3});
 BI.cbK=peca(56,56,22,36,g=>{enche(g,'M-14 9C-14 0-9-7-3-10C4-12 9-8 8-1C7 5 3 9 1 14C-4 15-11 13-14 9Z',grad(g,-10,0,6,0,a,b));
  for(const s of[0,1]){const x=s*4.6;enche(g,`M${1+x}-9C${-1+x}-18 ${-8+x}-25 ${-16+x}-26C${-22+x}-26 ${-24+x}-20 ${-20+x}-17C${-19+x}-21 ${-14+x}-21 ${-10+x}-18C${-6+x}-14 ${-5+x}-11 ${-5+x}-7Z`,grad(g,-20+x,-24,2+x,-8,s?'#ffd27a':'#e8823a',s?'#e8602a':'#a8401e','#4a1c18'))}
  for(const[x,y,q]of[[-10,-22.6,1.75],[-5.4,-20,2.05],[-1.6,-16,2.4],[.8,-12,2.7]])risca(g,`M${x-Math.cos(q)*3} ${y-Math.sin(q)*3}L${x+Math.cos(q)*3} ${y+Math.sin(q)*3}`,'rgba(70,16,8,.6)',.9);
  enche(g,'M-5-7C-13-9-17-4-14-1.4C-10-1-7-3-4-4.4Z',n);
  enche(g,'M-4-9C2-13 9-11 13-5.6C17 0 22 4 22.4 8C22.4 12 18.6 13 15 11.6C7 10-3 7-5-1C-5.6-5-5.6-7-4-9Z',grad(g,0,-11,10,12,b,a));pelos(g,-4,12,-8,6,60,4,P,2.2,-.3);
  g.fillStyle='#ffb03a';g.beginPath();g.ellipse(7,-4.2,3.2,2.3,.4,0,TAU);g.fill();g.fillStyle='#1a0806';g.fillRect(4.6,-4.9,4.8,1.3);g.fillStyle='#fff3c4';g.beginPath();g.arc(5.4,-5.4,.6,0,TAU);g.fill();risca(g,'M2.6-8.4L11-6',n,1.6);
  enche(g,'M20 5.4C22.6 5.6 23 8 21.4 8.8Z',n);risca(g,'M13.6 9.6C16.4 10.4 19 10.4 21 9.4',n,1);
  enche(g,'M8 9.6C10 16 9.6 21 12 24.6C15 20 15.6 15 14.4 11Z',grad(g,0,9,0,24,a,n))},{bojo:6,brilho:.2});
 BI.cbP1=peca(14,21,7,6,g=>{enche(g,'M-5-1.6C-6 3-3.2 8-2 13L2 13C3.4 8 5.8 3 5-1.6C3.4-5.4-3.4-5.4-5-1.6Z',grad(g,0,-4,0,12,'#56414b',a));pelos(g,-4,4,-3,9,34,2,P,2,-.2)},{bojo:3.6,brilho:.14,tinta:.3});BI.cbP1.l=12;
 BI.cbP2=peca(12,19,6,3,g=>{enche(g,'M-1.8-1.4C-2 4-1.6 8-1.4 11L1.6 11C1.8 8 2.2 4 1.8-1.4Z',a);enche(g,'M-2.6 10.4L2.4 10.4L4 14.6L-2.8 14.6Z',grad(g,0,10,0,15,'#ff9a3a','#7a2412'))},{bojo:1.8,brilho:.3});BI.cbP2.l=13.4;
};
telaDe('cabra',{sombra:84,raio:78,meio:26,claro:116,pinta(g,e,cx,pe){
 const n=e.modo,m=e.mt,d=e.dir,k=e.arma||0,t=e.ft,v=MOLE?.3:1,corre=n==='marrada'&&Math.abs(e.vx)>2,ar=!e.onGround,anda=corre?1:Math.min(1,Math.abs(e.vx)/.7),dorme=n==='calma';
 const q=amacia(e,{y:n==='salto'&&!ar?6*k:n==='cansa'?2:dorme?12:0,tr:ar?(e.vy<0?-.34:.22):n==='bafo'&&e.bafo?.06:n==='urra'||n==='vence'?-.3:corre?.08:0,ca:n==='marrada'?(corre?1:.7*k):n==='bafo'?(e.bafo?.5:-.55*k):n==='cospe'?-.4*k:n==='urra'||n==='vence'?-.2:n==='cansa'||n==='tonta'?.6:dorme?.7:0,cx:n==='marrada'&&!corre?-4*k:0},.28),W=corre?Math.sin(e.fase)*1.8:Math.sin(e.fase*2)*.6*anda;
 const tr=k>.5?Math.sin(t*1.4)*.6*v:0,Y=-23+q.y+W+Math.sin(t*.07)*.5*v,co=Math.cos(q.tr),se=Math.sin(q.tr),em_=(x,y)=>[x*co-y*se,Y+x*se+y*co],l=[];
 g.save();g.translate(cx,pe);g.scale(d,1);
 const pe_=(X,f,fr,o={})=>{const[hx,hy]=em_(X,5),a=e.fase*(corre?1:1.3)+f*TAU,raspa=n==='marrada'&&!corre&&fr&&f===0?Math.sin(m*.5)*4*k:0,tx=ar?hx+(fr?9:-8):dorme?hx+(fr?6:4):X+Math.cos(a)*(corre?11:4.6)*anda+raspa,ty=ar?hy+15:dorme?-.6:-.6-Math.max(0,Math.sin(a))*(corre?6:4)*anda-Math.abs(raspa)*.4,A=dobra(hx,hy,tx,ty-1,9.4,11,fr?1:-1);l.push({p:BI.cbP2,x:A.ex,y:A.ey,a:A.a2,sy:11/13.4,...o},{p:BI.cbP1,x:hx,y:hy,a:A.a1,sy:9.4/12,...o})};
 pe_(-14,.5,0);pe_(13,.05,1);const[jx,jy]=em_(-1,9),[kx,ky]=em_(21+q.cx,-11);
 l.push({p:BI.cbC,x:tr,y:Y,a:q.tr,d:.6},{p:BI.cbJ,x:jx,y:jy,a:q.tr+W*.02},{p:BI.cbK,x:kx+tr,y:ky,a:q.ca+q.tr*.5+(n==='tonta'?Math.sin(t*.14)*.16:0),d:.6});pe_(-10,0,0,{d:.6});pe_(17,.55,1,{d:.6});desenhaPecas(g,l);
 // crina de fogo
 if(!dorme)for(let i=0;i<7;i++){const[x,y]=em_(17-i*5.6,-12+Math.abs(i-1.4)*.5);chama(g,x-anda*(corre?3:0),y+3,(e.dois?18:14)*(1-i*.085)*(1+k*.3),t+i*13,i,1)}
 g.restore();const a=q.ca+q.tr*.5,X=kx+Math.cos(a)*20-Math.sin(a)*8,B=ky+Math.sin(a)*20+Math.cos(a)*8;
 return{olho:[cx+d*(kx+Math.cos(a)*7+Math.sin(a)*4),pe+ky+Math.sin(a)*7-Math.cos(a)*4],boca:[cx+d*X,pe+B],topo:[cx+d*kx,pe+ky-30],sinal:n==='bafo'||n==='cospe'?[cx+d*(X+3),pe+B]:0}
 },depois(g,e,cx,pe,r){if(e.modo==='bafo'){const d=e.dir,[x,y]=r.boca;if(e.arma>0&&!MOLE){for(let i=0;i<4;i++){const u=(e.ft*.05+i/4)%1;g.globalAlpha=u*.7;g.fillStyle='#ffcf8a';g.beginPath();g.arc(x+d*(1-u)*38,y+Math.sin(i*2.4)*(1-u)*20,1.6,0,TAU);g.fill()}g.globalAlpha=1}
   if(e.bafo>0){const z=e.atinge?[].concat(e.atinge)[0].w:118*e.bafo,x0=cx+d*16;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const u=i/11,s=(5+u*13)*e.bafo,bx=mistura(x,x0+d*z,u),by=mistura(y,pe-11,Math.min(1,u*2.2))+Math.sin(e.ft*.5+i)*2*u;clareia(g,i%2?'#ff8a2a':'#ffb84a',bx,by,s*2,.42*e.bafo)}g.globalCompositeOperation='source-over';for(let i=1;i<11;i++){const u=i/10.4,s=(3+u*9)*e.bafo,bx=mistura(x,x0+d*z,u)+((e.ft*3+i*7)%9-4),by=mistura(y,pe-3,Math.min(1,u*1.8));chama(g,bx,by+s*.5,s*1.3,e.ft*1.4+i*11,i)}g.restore()}}},
 brilho(g,e){const d=e.dir;if(e.luz?.olho)clareia(g,'#ff8a3a',...e.luz.olho,9,.7)},
 luz:e=>[[e.x+e.w/2,e.y+4,120,.75],...(e.bafo>0?[[e.x+e.w/2+e.dir*70,e.y+26,110,.9]]:[])]
});
