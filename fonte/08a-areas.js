/* ---------- as áreas novas de cada mapa: feira, olaria, ninho, rio, toca, cacimba e galeria ---------- */
/* tábua presa na parede com duas mãos-francesas: o alto dela é o y da prateleira */
function prancha(l,luz,E,sem){return pranchaDe(l+14,34,E,l/2+7,5,g=>{for(const s of[-1,1]){const x=s*(l/2-6);vara(g,x,2,x,22,2.4,luz,sem+s,'#6f5a48');vara(g,x+s*-11,3,x,18,1.7,luz,sem+s+4,'#6f5a48')}comSombra(g,l+14,34,-l/2-7,-5,E,0,1.6,2,.55,q=>tabua(q,-l/2-2,0,l+4,4.6,luz,sem+2))})}
/* pilha de potes: do mais bojudo ao mais fino, com uma tábua em cima */
function pilhaDePotes(l,h,luz,E,sem){return pranchaDe(l+22,h+14,E,l/2+11,h+8,g=>{
 const n=4,ks=[.34,.27,.22,.17];let y=3;for(let i=0;i<n;i++){const a=h*ks[i]+2.4,w=(l+8)*(1-i*.13);por(g,pote(a,w,[2,1,3,1][i],luz,E,{sem:sem+i,base:i&1?'#c98a5a':undefined,perfil:i?'pote':'emborcado'}),(i&1?1.5:-1)*(i>0),y);y-=a-2.6}
 comSombra(g,l+22,h+14,-l/2-11,-h-8,E,0,1.6,1.8,.55,q=>tabua(q,-l/2-2,-h,l+4,4.6,luz,sem+7))})}
/* o ninho do Carcará-Rei: graveto trançado, com pena, fita e osso */
function ninho(l,luz,E){return pranchaDe(l+34,48,E,l/2+17,18,g=>{const r=sorte(17),cs=['#7a6450','#94806a','#5e4c3e','#a8937a'].map(lin);
 const q=g.createLinearGradient(0,0,0,24);q.addColorStop(0,'#1a0f12');q.addColorStop(1,'#3a2820');g.fillStyle=q;g.beginPath();g.ellipse(0,8,l*.46,10,0,0,TAU);g.fill();
 for(let i=0;i<230;i++){const u=(r()-.5)*2,x=u*l*.52,y=1+r()*18*(1-u*u*.72)-Math.abs(u)*3.4,a=(r()-.5)*.7+u*-.5,c=9+r()*17,t=i/230;g.strokeStyle=luzir(cs[r()*4|0],(r()-.5)*.8,-.5+r()*.6,.7,luz,.5+.62*t);g.lineWidth=.7+r()*1.1;g.beginPath();g.moveTo(x-Math.cos(a)*c/2,y-Math.sin(a)*c/2);g.quadraticCurveTo(x,y+(r()-.5)*3,x+Math.cos(a)*c/2,y+Math.sin(a)*c/2);g.stroke()}
 for(let i=0;i<9;i++){const x=(r()-.5)*l*.9,a=(r()-.5)*2,s=5+r()*3;g.save();g.translate(x,3+r()*9);g.rotate(a);g.fillStyle=luzir(lin(i&1?'#f0e4c8':'#6b4a34'),0,-.4,.8,luz,1);g.beginPath();g.ellipse(0,0,s,1.5,0,0,TAU);g.fill();g.fillStyle='rgba(28,14,12,.8)';g.beginPath();g.ellipse(s*.72,0,s*.26,1.1,0,0,TAU);g.fill();g.restore()}
 const fs=['#c4392b','#ecb93f','#2f5f9a','#f1e2c0'];for(let i=0;i<9;i++){const x=(i-4)*l*.11+(r()-.5)*4,c=10+r()*12;g.strokeStyle=luzir(lin(fs[i%4]),(r()-.5),-.2,.8,luz,1.05);g.lineWidth=1.7;g.beginPath();g.moveTo(x,9);g.bezierCurveTo(x+2,13,x-2,9+c*.6,x+(r()-.5)*5,9+c);g.stroke()}
 manchar(g,l+34,48,-l/2-17,-18,{forca:.3,f:3})})}
/* boizinhos de barro secando na prateleira: três irmãos menores do que está no meio da olaria */
function boizinho(s,luz,E,c='#b5744a'){return pranchaDe(34*s,26*s,E,16*s,23*s,g=>{g.scale(s,s);const b=lin(c),f=(nx,ny,k=1)=>luzir(b,nx,ny,.7,luz,k),p=(d,q)=>{g.fillStyle=q;g.fill(new Path2D(d))};
 for(const[x,k]of[[-7.6,.7],[5,.7],[-9.6,1],[3,1]])p(`M${x} 0L${x+.4} -9L${x+4.4} -9L${x+3.8} 0Z`,f(-.2,.1,k));
 const q=g.createLinearGradient(0,-17,0,-5);q.addColorStop(0,f(.2,-.8,1.15));q.addColorStop(1,f(0,.4,.7));p('M-11-8C-12-15-7-16-2-15C0-19 5-19 6-14C10-13 9-6 4-5.4L-8-5.4C-10-5.6-11-6.4-11-8Z',q);
 p('M5-14C7-18 13-18 15-14C17-12 18-9 15.6-8C12-7 8-8 6-10Z',f(.3,-.4,1.1));g.lineCap='round';g.strokeStyle=luzir(lin('#ead9b4'),0,-.4,.8,luz,1);g.lineWidth=1.5;g.stroke(new Path2D('M9-16.6C8-20 10-22 12-22.4M12.6-16.4C14-19 16.4-20 18-19.6'));g.strokeStyle=f(-.2,-.2);g.lineWidth=1.1;g.stroke(new Path2D('M-11-11C-14-10-14-6-13-4'));
 g.fillStyle='#241010';g.beginPath();g.arc(12.6,-12.6,.7,0,TAU);g.fill();manchar(g,34,26,-16,-23,{forca:.3,f:3})})}
const paineis=(g,ls)=>{for(const[x,y,s,a]of ls){const z=g.createRadialGradient(x,y,0,x,y,s*1.35);z.addColorStop(0,`rgba(214,164,104,${a})`);z.addColorStop(.6,`rgba(170,110,70,${a*.46})`);z.addColorStop(1,'rgba(120,70,40,0)');g.fillStyle=z;g.fillRect(x-s*1.4,y-s*1.4,s*2.8,s*2.8)}};
const sombras=(g,ls,c='3,7,10')=>{for(const[x,y,s,a]of ls){const z=g.createRadialGradient(x,y,0,x,y,s);z.addColorStop(0,`rgba(${c},${a})`);z.addColorStop(1,`rgba(${c},0)`);g.fillStyle=z;g.fillRect(x-s,y-s,s*2,s*2)}};
/* pintura de terra na parede: entra na pedra em vez de ficar por cima */
const naPedra=(g,q,x,y,al=.18,n=2)=>{g.globalCompositeOperation='multiply';for(let i=0;i<n;i++)por(g,q,x,y);g.globalCompositeOperation='lighter';por(g,q,x,y,{alfa:al});g.globalCompositeOperation='source-over'};

Object.assign(MONTA,{
 /* Feira de Barro: tudo que dá pé é coisa de feira (toldo, jirau, andaime, pilha de pote) */
 async f(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  A.push(g=>{const q=g.createLinearGradient(0,236,0,288);q.addColorStop(0,'#1c0b09');q.addColorStop(.35,'#5c2410');q.addColorStop(1,'#f0a044');g.fillStyle=q;g.fillRect(634,243,76,45);g.save();g.translate(672,246);g.scale(1,.9);const z=g.createRadialGradient(0,0,4,0,0,58);z.addColorStop(0,'rgba(255,176,90,.6)');z.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=z;g.fillRect(-60,-60,120,57);g.restore()});
  A.push(g=>{const n=longe('dourada',.36),m=longe('dourada',.24);
   por(g,arvoreSeca(118,23,luz,E,{folhas:.45}),574,ch(574)+4,m);por(g,mandacaru(96,16,luz,E),36,ch(36)+4,m);
   for(const[x,h,l,e]of[[92,84,74,2],[262,96,80,3],[428,88,78,1],[530,76,70,2]]){por(g,casaPote(h,l,e,luz,E,{janela:1,sem:x}),x,ch(x)+4,n);por(g,chapeuPalha(l+8,luz,E),x,ch(x)+5-h,n)}
   por(g,cerca(110,26,22,luz,E),566,ch(566)+4,{...m,esc:.95});por(g,moita(36,18,12,luz,E),350,ch(350)+3,m);por(g,moita(30,15,13,luz,E,{seca:.7}),186,ch(186)+3,m);por(g,palma(30,8,luz,E),724,ch(724)+3,m)});
  D.push(g=>{
   for(const[x,s]of[[240,3],[400,8]]){contato(g,x,ch(x)+2,80,4,.45);por(g,jirau(64,ch(x)+3-144,luz,E,s),x,ch(x)+3)}
   contato(g,304,ch(304)+2,76,4,.4);por(g,andaime(64,ch(304)+3-96,luz,E,5),304,ch(304)+3);
   contato(g,472,ch(472)+2,66,4.4,.55);por(g,pilhaDePotes(48,ch(472)+3-96,luz,E,11),472,ch(472)+3);
   for(const[x,s,cs,pano]of[[160,1,['#c33a2e','#f0e2c4'],'#2f7d57'],[320,6,['#2f5f9a','#f0e2c4'],'#b8322c']]){contato(g,x,ch(x)+2,88,4,.5);por(g,barraca(64,ch(x)+3-192,luz,E,cs,pano,s),x,ch(x)+3)}
   // o fogareiro que guarda a brasa à venda
   contato(g,400,ch(400)+3,24,3,.5);por(g,pote(13,20,3,luz,E,{perfil:'panela',sem:9}),400,ch(400)+3.4);
   for(const[x,h,l,e,q]of[[92,20,19,2,'pote'],[108,14,13,1,'moringa'],[512,24,22,1,'pote'],[529,16,16,3,'panela'],[716,20,18,2,'pote']]){contato(g,x,ch(x)+3,l,2.6,.5);por(g,pote(h,l,e,luz,E,{perfil:q,sem:x}),x,ch(x)+4)}
   for(const x of[161,320])por(g,lamparina(9,luz,E),x,ch(x)-14.6);
   contato(g,52,ch(52)+2,24,3,.4);por(g,placa(luz,E,0),52,ch(52)+2);contato(g,616,ch(616)+2,24,3,.4);por(g,placa(luz,E,'b'),616,ch(616)+2);
   // corrimão na beira do buraco: dois paus com corda, para ninguém cair sem querer
   for(const x of[636,708])vara(g,x,ch(x)+4,x,ch(x)-17,3,luz,x);corda(g,caida(708,ch(708)-14,728,ch(708)-14,3,8),1,luz);
   // degrau de tábua na metade da esquerda; a outra metade é queda livre
   por(g,prancha(32,luz,E,14),656,272)});
  k.chamas=[[161,ch(161)-21.6,2.4],[320,ch(320)-21.6,2.4,2]];
  k.mato=sorteiaMato(r,luz,E,33,{evita:[[1,1.8],[5,12.6],[12.6,22.6],[22.6,31.4],[39,45]],passo:9,frente:.4});
 },
 /* Olaria: o boi no meio, o forno aceso atrás e a louça no alto, pronta para cair */
 async o(r,A,D,luz,E,k){
  const w=r.w*T,h=r.h*T,ch=x=>r.chao[x|0],c=await paredeLisa(r,E,{mat:'barro',luz:LUZ.galpao,esc:.8,claro:.94,relevo:.55});
  A.push(g=>{g.drawImage(c,0,0,w,h);
   // alicerce de pedra e escoras de madeira na parede do fundo, apagados
   const n=longe('forno',.42);for(const x of[92,176,272,352,432,516,600,680])por(g,pranchaDe(20,250,E,10,246,q=>vara(q,0,3,0,-242,7,luz,x,'#6f543c')),x,274,n);
   por(g,pranchaDe(w+20,20,E,10,10,q=>{for(let x=-6;x<w;x+=118)vara(q,x,0,x+122,1,6,luz,x+7|0,'#6f543c')}),0,122,n);
   const q=g.createLinearGradient(0,30,0,170);q.addColorStop(0,'rgba(8,3,3,.86)');q.addColorStop(1,'rgba(8,3,3,0)');g.fillStyle=q;g.fillRect(0,0,w,170);
   sombras(g,[[60,150,130,.5],[330,170,110,.34],[470,220,120,.5],[640,250,120,.4]],'8,3,3');
   // fumaça velha marcada acima do forno
   const z=g.createRadialGradient(216,150,10,216,150,96);z.addColorStop(0,'rgba(6,2,2,.8)');z.addColorStop(1,'rgba(6,2,2,0)');g.fillStyle=z;g.fillRect(110,40,212,200);
   paineis(g,[[216,240,120,.3],[608,60,90,.34]]);por(g,forno(74,82,luz,E),216,276);
   const m=longe('forno',.3);por(g,prancha(104,luz,E,60),402,188,m);for(const[x,s,cr]of[[368,1,'#b5744a'],[402,1.1,'#c98a5a'],[438,.95,'#a4623c']])por(g,boizinho(s,luz,E,cr),x,188.6,m);
   por(g,estante(56,64,luz,E),402,276,m);por(g,pote(30,28,1,luz,E,{sem:31}),452,276,m);por(g,pote(22,22,3,luz,E,{sem:33}),146,276,m)});
  D.push(g=>{por(g,prateleiraAlta(328,28,luz,E),304,60);
   for(const[x,y,l]of[[656,224,64],[568,176,48],[664,128,48],[584,80,48],[624,32,32]]){por(g,prancha(l,luz,E,x),x,y)}
   for(const[x,y,a,l,e,f]of[[676,224,17,16,1,'pote'],[552,176,14,13,2,'moringa'],[682,128,13,14,3,'panela'],[596,80,14,13,1,'pote']])por(g,pote(a,l,e,luz,E,{perfil:f,sem:x}),x,y+.6);
   for(const[x,a,l,e,f]of[[692,30,28,2,'pote'],[670,18,18,1,'panela']]){contato(g,x,ch(x)+1,l,2.6,.6);por(g,pote(a,l,e,luz,E,{perfil:f,sem:x}),x,ch(x)+2)}
   contato(g,66,ch(66)+1,24,3,.5);por(g,placa(luz,E,-1),66,ch(66)+1.5);contato(g,540,ch(540)+1,24,3,.5);por(g,placa(luz,E,0),540,ch(540)+1.5);
   for(const x of[48,512,612])por(g,lamparina(13,luz,E),x,ch(x)+1.5)});
  k.porteira=porteira(luz,E);
  k.chamas=[[194,270,13,1],[210,271,17,2],[227,271,15,3],[240,270,11,4],[202,272,9,5],[219,272,10,0],[48,ch(48)-10.9,3.2],[512,ch(512)-10.9,3.2,1],[612,ch(612)-10.9,3.2,2]];
  acendeVelas(D,k,luz,E,[[636,224,[[-3,7],[1.4,4.6]]],[580,176,[[-3,5],[1.6,8]]],[652,128,[[-3,8],[1.6,5]]],[572,80,[[-3,5.4],[1.4,8]]]]);
  k.taipas=[{id:'olaria',x:16,y:272,p:taipa(32,64,luz,E,3),q:entulho(30,luz,E)}];
  k.feixes=[{x:608,y:-16,a:Math.PI/2+.04,l:300,w:50,f:.8,cor:[255,206,140]}];
  k.luzes=[[216,238,118,.95,'#ff9a4a'],[402,170,60,.3,'#ffb070']];
 },
 /* Ninho do Carcará: uma árvore morta gigante, sozinha no topo da serra */
 async n(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0],n=longe('aurora',.4);
  A.push(g=>{ // o poço de vento desce até o céu do Terreiro
   const q=g.createLinearGradient(0,274,0,448);q.addColorStop(0,'rgba(60,34,44,.96)');q.addColorStop(.6,'rgba(120,74,78,.96)');q.addColorStop(1,'rgba(244,196,170,1)');g.fillStyle=q;g.fillRect(618,274,60,174)});
  const p1=await matacao(120,84,41,luz,E,n),p2=await matacao(84,60,43,luz,E,n);
  A.push(g=>{por(g,p1,300,300);por(g,p2,552,296);por(g,arvoreSeca(96,29,luz,E,{folhas:0}),676,ch(690)+4,n);
   // a árvore: o tronco no meio, dois galhos que dão pé e o galho do ninho lá em cima
   por(g,arvoreDeSubir(380,300,E,176,290,[[[-10,8,44],[-6,-20,34],[4,-54,27],[-4,-96,22],[8,-128,17],[6,-141,12]],[[2,-50,17],[-22,-66,13],[-56,-69.5,9.6],[-90,-70,8.4],[-118,-72,6],[-136,-80,3],[-148,-92,1]],[[0,-58,16],[30,-67,12.6],[66,-70,9.4],[104,-70,8.4],[130,-73,5.6],[146,-82,3],[156,-94,1]],[[-2,-96,14],[-22,-122,10],[-34,-138,7],[-42,-160,4],[-40,-182,1.2]],[[4,-112,13],[30,-132,9.6],[46,-150,6.4],[50,-176,3.4],[60,-198,1]]],91,luz,{casca:'#94827a',densa:0}),416,280)});
  D.push(g=>{por(g,ninho(74,luz,E),416,134);
   for(const[x,c]of[[262,'#a32a26'],[570,'#2f5f9a']]){contato(g,x,ch(x)+2,20,3,.4);por(g,estandarte(96,luz,E,c),x,ch(x)+3)}
   for(const[x,y,s]of[[356,ch(356),16],[486,ch(486),14]])por(g,caveira(s,luz,E),x,y+3);
   contato(g,166,193,24,3,.4);por(g,placa(luz,E,0),166,193.4);contato(g,592,ch(592)+2,24,3,.4);por(g,placa(luz,E,'b'),594,ch(592)+2);
   por(g,moita(20,9,8,luz,E,{seca:.5}),18,97);por(g,moita(18,8,9,luz,E,{seca:.4}),690,ch(690)+3)});
  k.mato=sorteiaMato(r,luz,E,61,{evita:[[0,1],[4.6,5.8],[36,43]],passo:14,alt:[4,9],cores:['#b9a07c','#94805f','#d2bb90','#7f6d54']});
  acendeVelas(D,k,luz,E,[[118,144,[[-4,8],[.8,5],[5,9]]],[208,240,[[-3,9],[1.6,5.6]]],[610,272,[[-1,6],[3.4,9]]]]);
 },
 /* Rio escondido: água de verdade correndo, e o barranco verde e molhado no fim */
 async r(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  A.push(g=>{const q=g.createLinearGradient(0,196,0,300);q.addColorStop(0,'rgba(70,180,176,0)');q.addColorStop(.62,'rgba(70,180,176,.3)');q.addColorStop(1,'rgba(30,90,96,.5)');g.fillStyle=q;g.fillRect(224,196,360,104);
   paineis(g,[[120,150,60,.22]]);const z=pinturaRupestre(4,.7,E);naPedra(g,z,112,156,.16,1)});
  D.push(g=>{por(g,placa(luz,E,1),52,ch(52)+2);por(g,placa(luz,E,'b'),384,225.6);for(const x of[22,200])por(g,lamparina(13,luz,E),x,ch(x)+2);
   contato(g,140,ch(140)+2,60,4,.5);// uma canoa virada, para quem tem medo de molhar o pé
   por(g,canoa(74,luz,E),142,ch(142)+2);
   for(const[x,y,n]of[[204,33,2],[120,81,1],[230,129,3],[118,177,2],[34,ch(34)+2,4],[300,209,1],[400,225,2],[470,241,1],[522,241,5],[640,161,3],[676,161,4],[600,161,1]])por(g,samambaia(8+n*.9,n,luz,E),x,y+1);
   por(g,limoNaPedra(126,luz,E,3),576,160)});
  k.chamas=[[22,ch(22)-10.4,3.2],[200,ch(200)-10.4,3.2,2]];
  k.aguas=[{x0:262,x1:512,y:262,flui:1},{x0:560,x1:577,y:262,flui:1}];
  k.feixes=[{x:192,y:-16,a:Math.PI/2-.04,l:250,w:40,f:.5},{x:470,y:100,a:Math.PI/2+.1,l:190,w:60,f:.5,cor:[150,236,226]}];
  k.luzes=[[300,262,84,.5,'#8fe6de'],[390,262,84,.5,'#8fe6de'],[478,262,84,.5,'#8fe6de'],[566,230,80,.62,'#b6f0a0'],[650,140,70,.4,'#d6e6b0']];
 },
 /* Toca da cascavel: penteadeira, pele trocada e cinco buracos */
 async t(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  A.push(g=>{paineis(g,[[384,190,150,.2],[300,120,70,.14],[480,120,70,.14]]);const n=longe('gruta',.3);
   por(g,peleVelha(128,luz,E,4),300,134,n);por(g,peleVelha(98,luz,E,7),462,150,{...n,vira:true});por(g,penteadeira(luz,E),320,ch(320)+2,longe('gruta',.28));por(g,pote(34,32,2,luz,E,{sem:41}),452,ch(452)+2,n);por(g,pote(22,24,1,luz,E,{sem:43,perfil:'panela'}),478,ch(478)+2,n)});
  D.push(g=>{contato(g,108,162,24,3,.4);por(g,placa(luz,E,0),108,161.6);
   for(const[x,y]of[[24,161.6],[146,209.6],[596,ch(596)+1.6],[626,ch(626)+1.6]])por(g,lamparina(13,luz,E),x,y);
   for(const[x,y,n]of[[12,161,2],[624,209,2],[668,161,1],[612,113,3],[660,65,2]])por(g,samambaia(8+n*.8,n,luz,E),x,y+1);
   for(const x of[290,478])por(g,fogareu(luz,E,56),x,86)});
  k.chamas=[[24,151.1,3.2],[146,199.1,3.2,1],[596,ch(596)-10.9,3.2,2],[626,ch(626)-10.9,3.2,3],[290,81,5.4,4],[478,81,5.4,5]];
  k.dentes=await dentesDePedra(luz,E);
  k.feixes=[{x:640,y:-16,a:Math.PI/2+.02,l:290,w:36,f:.56,cor:[226,240,232]}];
 },
 /* Fundo da cacimba: o meio do mundo de baixo, sem bicho nenhum. Aqui se descansa */
 async c(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  A.push(g=>{const q=g.createLinearGradient(0,250,0,288);q.addColorStop(0,'#0a1412');q.addColorStop(1,'#1c4a40');g.fillStyle=q;g.fillRect(204,253,56,35);
   paineis(g,[[44,160,66,.34],[330,190,80,.18]]);naPedra(g,pinturaRupestre(3,.86,E),44,160,.2)});
  D.push(g=>{por(g,balde(150,luz,E),175,200);
   por(g,lamparina(13,luz,E),16,ch(16)+2);por(g,lamparina(13,luz,E),286,ch(286)+2);
   for(const[x,h,l,e,p]of[[192,22,20,2,'pote'],[366,18,17,1,'pote'],[270,13,14,3,'panela']]){contato(g,x,ch(x)+3,l,2.6,.5);por(g,pote(h,l,e,luz,E,{perfil:p,sem:x}),x,ch(x)+4)}
   por(g,placa(luz,E,'c'),384,ch(384)+2);
   for(const[x,y,n]of[[104,65,2],[84,113,1],[164,161,3],[166,17,2],[60,209,2],[182,ch(182)+1,3]])por(g,samambaia(8+n*.8,n,luz,E),x,y+1)});
  k.chamas=[[16,ch(16)-10.4,3.2],[286,ch(286)-10.4,3.2,2]];
  k.feixes=[{x:136,y:-20,a:Math.PI/2+.1,l:300,w:42,f:.62}];k.aguas=[{x0:66,x1:173,y:252}];
 },
 /* Galeria das mãos: cada um que passou deixou a sua na parede */
 async q(r,A,D,luz,E,k){
  const w=r.w*T,h=r.h*T,ch=x=>r.chao[x|0],c=await paredeLisa(r,E);
  A.push(g=>{g.drawImage(c,0,0,w,h);const s=sorte(14),es=[];
   paineis(g,[[52,206,74,.36],[212,170,96,.32],[350,216,70,.32],[250,322,84,.34],[120,300,60,.2],[360,70,60,.26],[80,80,60,.24]]);
   for(let i=0;i<26;i++)es.push([s()*w,s()<.5?s()*90:h-30-s()*60,30+s()*46,.46]);sombras(g,es);
   // [centro x, y, espalha x, espalha y, quantas]. Cada mão é de uma pessoa: tamanho, cor e jeito próprios
   let n=0;for(const[x,y,a,b,q]of[[46,206,30,30,7],[212,174,66,20,9],[214,138,46,12,4],[348,226,26,34,7],[250,326,62,26,9],[126,292,34,12,4],[360,68,26,18,4],[78,82,42,16,6],[40,358,18,10,3],[300,116,26,14,3]])for(let i=0;i<q;i++){const u=(i+.5)/q*2-1;por(g,maoNaPedra(.86+s()*.62,E,++n),x+u*a+(s()-.5)*8,y+(s()*2-1)*b,{gira:(s()-.5)*.9,alfa:.62+s()*.3})}
   naPedra(g,pinturaRupestre(3,.7,E),180,60,.16);naPedra(g,pinturaRupestre(0,.6,E),296,284,.14,1)});
  D.push(g=>{contato(g,84,258,24,3,.4);por(g,placa(luz,E,1),84,257.4);
   for(const[x,y]of[[14,257.4],[334,273.4],[232,ch(232)+1.6],[376,ch(376)+1.6]])por(g,lamparina(13,luz,E),x,y);
   por(g,pote(18,17,1,luz,E),340,ch(340)+3);por(g,pote(14,14,3,luz,E,{perfil:'panela'}),356,ch(356)+3);por(g,pote(20,19,2,luz,E),64+44,ch(108)+3);
   for(const[x,y,n]of[[70,257,2],[312,161,1],[24,113,3],[118,113,2],[392,97,2],[324,273,3],[164,ch(164)+1,2]])por(g,samambaia(8+n*.8,n,luz,E),x,y+1)});
  acendeVelas(D,k,luz,E,[[150,240,[[-4,6],[.6,9],[5,5]]],[216,208,[[-3,8],[2,5.4]]],[214,112,[[-4,5],[.6,8.6]]],[300,160,[[-3,8],[1.6,5]]]]);
  k.chamas=[...k.chamas||[],[14,246.9,3.2],[334,262.9,3.2,1],[232,ch(232)-10.9,3.2,2],[376,ch(376)-10.9,3.2,3]];
  k.taipas=[{id:'olaria',x:400,y:272,p:taipa(32,64,luz,E,5),q:entulho(30,luz,E)},{id:'porao',x:80,y:ch(80),p:taipa(32,48,luz,E,9),q:entulho(30,luz,E)}];
 }
});
