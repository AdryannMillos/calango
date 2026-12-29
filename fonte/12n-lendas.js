/* ---------- as assombrações do Engenho, desenhadas em tamanho de gente. Perto delas, o calango é do tamanho de uma caixa de fósforo.
   Aqui só o desenho; a regra de cada uma está em 13m-lendas.js ---------- */
const PINTA_LENDA={},lendaPronta=new Set();
function prontaLenda(q){if(lendaPronta.has(q))return false;lendaPronta.add(q);const v=ENXUTO;ENXUTO=true;try{noTamanho(q,PINTA_LENDA[q])}finally{ENXUTO=v}return true}
/* pelo em tufos, para dentro de uma forma já recortada */
const pelame=(g,n,sem,x0,x1,y0,y1,c,l,w=.7,dir=1)=>{const r=sorte(sem);g.lineCap='round';for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),k=l*(.6+r()*.8),a=(r()-.5)*1.1;g.strokeStyle=c[r()*c.length|0];g.lineWidth=w*(.6+r()*.7);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dir*k*.5+a*2,y+k*.4,x+dir*k*.5+a*3,y+k);g.stroke()}};
/* ===== Papa-Figo: só se vê da cintura para baixo ===== */
PINTA_LENDA.papafigo=()=>{
 BI.pfBota=peca(74,44,22,36,g=>{enche(g,'M-12 0C-14-10-12-22-11-30L16-30C17-21 20-15 29-13C41-11 47-5 46 0Z',grad(g,0,-30,0,2,'#6a4630','#3a2418','#1e1210'));enche(g,'M-13-1L46.6-1C47 2 46 3.4 44 3.4L-11 3.4C-13 3.4-13.6 1-13-1Z','#17100e');for(let i=0;i<4;i++)risca(g,`M${12+i*3.4} ${-25+i*3.6}L${20+i*3.2} ${-22+i*3}`,'#c8a878',1.1);risca(g,'M-10-22C-4-19 6-19 15-23','rgba(20,10,8,.6)',1.2);enche(g,'M33-9C36-11 41-9 42-5C39-3 34-4 33-9Z','#1a0f0e');vv(g,37.6,-6.6,3,2,'#c89a78');risca(g,'M39-7.6C40.4-7.4 40.6-6 39.6-5.4','#7a5040',.6)},{bojo:6,brilho:.25,grao:.3});
 BI.pfPerna=peca(52,150,24,140,g=>{const d='M-12 4C-15-40-14-90-18-136L22-136C24-92 20-40 18 4L12-2L7 5L1-3L-5 5Z';enche(g,d,grad(g,-16,0,20,0,'#1f2030','#3a3d54','#181826'));g.save();g.clip(new Path2D(d));for(let i=0;i<9;i++)risca(g,`M${-20+i*5}-140L${-16+i*4.4} 8`,'rgba(150,160,200,.09)',1.4);enche(g,'M-8-62L10-64L12-42L-7-40Z','#5a4a3a');for(const[a,b]of[[-8,-62],[-3,-63],[3,-63.6],[9,-64],[12,-50],[12,-43],[6,-41],[-1,-40.6],[-7,-41],[-8,-52]])risca(g,`M${a-1.6} ${b-1.6}L${a+1.6} ${b+1.6}`,'#d8c8a0',.8);risca(g,'M-12-30C-4-26 8-27 18-32M-13-88C-4-84 10-84 21-90','rgba(8,8,16,.6)',1.6);g.restore()},{bojo:7,brilho:.2,grao:.3});
 BI.pfCasaco=peca(132,190,66,176,g=>{const d='M-44-170L46-170C54-120 54-70 50-24L42-38L35-14L27-34L17-6L8-30L-3-4L-13-30L-24-10L-32-34L-41-16L-48-40C-52-90-50-130-44-170Z';enche(g,d,grad(g,-50,0,52,0,'#15121c','#37303f','#4a3f4c','#17131d'));g.save();g.clip(new Path2D(d));for(const a of[-26,-6,18,36])risca(g,`M${a*.7}-170C${a}-110 ${a*1.1}-60 ${a} ${-24}`,'rgba(8,6,12,.55)',2.4);enche(g,'M-34-96L-14-98L-12-70L-33-68Z','#4a3830');for(let i=0;i<5;i++)risca(g,`M${-35+i*5}-98l2.4 4M${-34+i*5}-70l2.4 4`,'#b8a888',.8);for(const y of[-140,-112,-84,-56])vv(g,2,y,2.6,2.6,'#a88a50');risca(g,'M8-170C10-110 9-60 8-30','rgba(6,4,10,.8)',1.6);g.restore()},{bojo:9,brilho:.16,grao:.35});
 BI.pfMao=peca(34,40,14,8,g=>{enche(g,'M-9-6L9-7C11 0 11 6 8 11C10 17 9 24 6 27C4 27 3.4 22 3 17C2.6 23 1.6 29-1 30C-3.4 29-3-22-3 16C-4 21-5.6 26-8 26C-10.4 24-9 16-9 11C-11 6-11 0-9-6Z'.replace('-3.4 29-3-22-3 16','-3.4 29-3.2 22-3 16'),grad(g,-9,0,10,0,'#d8c0a0','#a88868','#6a4c3c'));for(const[a,b]of[[6,26],[-1,29],[-8,25]])enche(g,`M${a-1.8} ${b-2}C${a-1} ${b+4} ${a+1} ${b+4} ${a+1.8} ${b-2}Z`,'#3a2c28');risca(g,'M3 11L3 18M-3 11L-3 18','rgba(60,34,26,.7)',.8)},{bojo:4,brilho:.25});
 BI.pfManga=peca(44,90,20,8,g=>enche(g,'M-15-6L16-8C20 24 18 52 15 78L8 72L2 80L-4 72L-11 79C-17 50-18 22-15-6Z',grad(g,-16,0,18,0,'#17131d','#443a48','#1a1520')),{bojo:7,brilho:.16,grao:.35});
 BI.pfSaco=peca(92,110,46,96,g=>{const d='M-6-88C-34-92-46-62-42-34C-40-6-24 8 2 8C28 8 42-8 40-34C38-60 26-84 8-88Z';enche(g,d,grad(g,-40,-60,36,10,'#c0a06a','#8a6a3e','#4a3420'));g.save();g.clip(new Path2D(d));for(let i=0;i<26;i++){risca(g,`M${-46+i*4}-96L${-48+i*4} 12`,'rgba(60,38,18,.16)',.9);risca(g,`M-48 ${-92+i*4}L44 ${-93+i*4}`,'rgba(255,230,170,.08)',.9)}enche(g,'M-28-34L-4-37L-2-12L-26-10Z','#6e2a22');for(let i=0;i<6;i++)risca(g,`M${-28+i*5}-38l2 6M${-26+i*5}-13l2 6`,'#e8d8b0',.8);risca(g,'M10-70C20-52 22-30 16-10M-34-60C-36-40-34-20-28-6','rgba(50,28,14,.5)',2);g.restore();risca(g,'M-8-87C0-83 6-84 10-88','#5a3a20',4)},{bojo:11,brilho:.2,grao:.3});
};
/* o candeeiro dele: vidro aceso numa armação de lata */
function lanternaVelha(g,x,y,s,q,t=quadro){g.save();g.translate(x,y);g.rotate(q);g.scale(s,s);g.strokeStyle=TINTA_;g.lineWidth=3;g.beginPath();g.arc(0,8,9,Math.PI,0);g.stroke();g.strokeStyle='#9a8a6a';g.lineWidth=1.4;g.beginPath();g.arc(0,8,9,Math.PI,0);g.stroke();enche(g,'M-9 8L9 8L11 12L-11 12ZM-11 36L11 36L13 42L-13 42Z',TINTA_);enche(g,'M-8 9L8 9L9.6 11.6L-9.6 11.6ZM-10 37L10 37L11.6 41L-11.6 41Z','#8a6a3a');enche(g,'M-9 12C-12 20-12 28-9.6 36L9.6 36C12 28 12 20 9 12Z',TINTA_);enche(g,'M-7.6 13C-10.4 20-10.4 28-8 35L8 35C10.4 28 10.4 20 7.6 13Z','rgba(255,190,90,.92)');chama(g,0,34,14,t,2);g.restore()}
/* X: o meio dele no chão; d: para que lado anda; f: passo; o: {baixa: quanto abaixou o candeeiro, mao:[x,y] onde a mão que pega está} */
function pintaPapaFigo(g,X,Y,d,f,o={}){
 prontaLenda('papafigo');const[a,ha,qa]=passoDele(f),[b,hb,qb]=passoDele(f+.5),z=Math.abs(Math.sin(f*TAU))*2.4,v=Math.sin(f*TAU)*.03,q=o.baixa||0;
 const perna=(x,h,c,k)=>{const s=46*Math.sin(c)*(c>0?1:.2);return[{p:BI.pfPerna,x:x-4,y:-24-h-s*.7,a:Math.atan2(-x*.55,136)+.02,d:k},{p:BI.pfBota,x,y:-h-s*.5,a:c}]};
 const l=[{p:BI.pfSaco,x:-54,y:-92-z,a:-.12+v*2},...perna(b,hb,qb),{p:BI.pfManga,x:-34,y:-176-z,a:.2-v*2},...perna(a,ha,qa),{p:BI.pfCasaco,x:0,y:-46-z,a:v*.5},{p:BI.pfManga,x:44,y:-178-z+q*26,a:-.16-q*.06},{p:BI.pfMao,x:55+q*2,y:-106-z+q*30,a:-.1}];
 g.save();g.translate(X,Y);g.scale(d,1);g.fillStyle='rgba(6,3,10,.5)';g.beginPath();g.ellipse(0,1,86,7,0,0,TAU);g.fill();desenhaPecas(g,l);lanternaVelha(g,56+q*3,-88-z+q*34,1.05,.05+v);g.restore();
}
/* a mão que desce para pegar quem ele viu */
function maoDoSaco(g,x,y,teto){prontaLenda('papafigo');const h=Math.max(20,y-24-teto);desenhaPecas(g,[{p:BI.pfManga,x:x-1,y:y-26-h,sy:h/74},{p:BI.pfMao,x,y:y-26}])}
/* a caixa fechada, com os dois olhos na fresta. k: quanto já fechou */
function caixinhaDele(g,x,y,d,t,k=1){
 const pisca=(t%170)<7||((t+60)%310)<5,treme=k>=1&&!MOLE&&t%90<6?Math.sin(t*2)*.02:0;g.save();g.translate(x,y);g.scale(d,1);g.rotate(treme);g.translate(-1.5,0);
 const r=(X,Y,W,H,c)=>{g.fillStyle=c;g.fillRect(X,Y,W,H)};r(-15.2,-14.2,32.4,15.4,TINTA_);r(-14,-13,30,13,'#7a4428');r(-14,-13,30,3.4,'#9a5a34');r(11.4,-11.8,4.8,10.4,'#1a0c0a');
 for(const q of[-9.4,-5]){if(pisca)r(12.6,q-.3,2.6,.7,'#c8923a');else{g.fillStyle='#ffd23a';g.beginPath();g.ellipse(13.9,q,1.5,1.7,0,0,TAU);g.fill();g.fillStyle='#1a0c0a';g.beginPath();g.ellipse(13.7,q,.55,1.1,0,0,TAU);g.fill()}}
 r(-14,-13,25.4,13,'#f0c645');r(-14,-2.4,25.4,2.4,'#59352a');r(-12.6,-11.8,22.6,8.4,'#b72d22');r(-11.7,-11,20.8,6.8,'#f0c645');g.scale(d,1);g.fillStyle='#b72d22';g.font='800 5.2px "Work Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('CALANGO',-1.3*d,-7.4);g.restore();
}
/* ===== Num-se-pode: a moça do lampião ===== */
PINTA_GENTE.moca=()=>{
 BI.nsVeste=peca(58,150,28,140,g=>{const d='M-7-134C-10-118-9-104-10-92C-14-58-20-28-18 2L-12-6L-7 4L-1-6L5 4L11-6L18 1C20-30 13-60 10-92C9-106 10-120 8-134Z';enche(g,d,grad(g,-16,0,18,0,'#8a94b8','#e8ecf6','#f6f2ea','#9aa0c0'));g.save();g.clip(new Path2D(d));for(const[a,b]of[[-6,-12],[-1,-4],[4,5],[7,12]])risca(g,`M${a}-96C${a}-60 ${b}-30 ${b} 2`,'rgba(90,96,140,.45)',1.3);risca(g,'M-10-94C-4-91 4-91 10-94','rgba(80,84,130,.7)',1.6);g.restore()},{bojo:5,brilho:.3});
 BI.nsBraco=peca(14,52,7,4,g=>enche(g,'M-3.4-2C-3.6 14-3 30-2.2 44C-1.4 46 1.6 46 2.2 44C3 30 3.8 14 3.4-2C2-4-2-4-3.4-2Z',grad(g,-3,0,3,0,'#b8bcd0','#f4f0ee','#a8acc4')),{bojo:2.4,brilho:.3});
 BI.nsMao=peca(20,20,7,6,g=>enche(g,'M-3-3L3-3C4 1 4 3 3.4 5C5 9 6 12 5.4 14C4.4 14 3 11 2 7.6C2.6 12 2.6 15 1.4 16C.2 15.6 0 11-.4 8C-1 12-1.6 14.6-2.8 14.6C-3.6 13.6-2.8 10-2.6 7C-4.4 9-6 10.6-6.8 10C-6.8 8-4.6 5-3.6 3C-4 1-3.6-1-3-3Z',grad(g,-4,0,5,0,'#c8cce0','#f6f2f0')),{bojo:1.6,brilho:.3});
 BI.nsCara=peca(34,40,17,22,g=>{enche(g,'M-9-6C-9-14-4-17 1-17C8-17 11-12 10.4-4C10 4 6 12 1.4 13C-4 12-9 3-9-6Z',grad(g,-8,-10,10,8,'#aeb2cc','#f4f0ee','#d8d4e0'));for(const x of[-2.4,5.6]){vv(g,x,-3,3,3.6,'rgba(70,60,100,.55)');vv(g,x,-2.4,1.9,1.5,TINTA_);vv(g,x+.5,-2.8,.55,.55,'#fff');risca(g,`M${x-2.6}-7.4C${x-1}-9 ${x+1}-9 ${x+2.6}-8`,'#2a2238',.9)}risca(g,'M2.4-1C3.4 1.6 3 3 1.6 3.2','rgba(110,100,140,.8)',.8);risca(g,'M-1.4 7.8C.6 6.4 3 6.4 5 7.6','#6a3a4a',1);risca(g,'M-3.6 .4C-4.2 3-4 5-3.4 6.6','rgba(140,200,240,.9)',.9)},{bojo:4,brilho:.3});
 [0,1].forEach(a=>{BI['nsCab'+a]=peca(64,120,40,22,g=>{const d=a?'M-8-14C-2-21 10-21 14-11C16-4 14 2 13 6C12-2 8-10 1-11C-4-9-6-4-7 2C-10 0-11-8-8-14Z':'M-6-18C6-22 16-14 14 0C8 14 0 18-2 34C-4 54-14 66-30 84C-28 70-34 66-38 78C-36 56-28 46-24 30C-20 10-20-12-6-18Z';enche(g,d,grad(g,-20,-10,14,40,'#2c2440','#120e1c','#1c162a'));g.save();g.clip(new Path2D(d));for(let i=0;i<9;i++)risca(g,a?`M${-8+i*2.6}-20C${-6+i*2.6}-12 ${-8+i*2.8}-4 ${-9+i*3} 6`:`M${-14+i*3.4}-18C${-22+i*4} 14 ${-24+i*3} 40 ${-40+i*3.4} 88`,'rgba(150,140,210,.28)',.9);g.restore()},{bojo:3,brilho:.35})});
};
/* os braços dela: k=0 pede fogo, k=1 aponta o caminho lá em cima */
function corpoDaMoca(l,t,k=0,alto=1){
 const b=MOLE?0:Math.sin(t*.028),br=(x,y,a,s=1)=>[x-Math.sin(a)*45*s,y+Math.cos(a)*45*s],A1=mistura(-.5,-2.16,k)+b*.02,[x1,y1]=br(6,-127,A1),A2=mistura(-.78,-2.42,k)+b*.03,[x2,y2]=br(x1,y1,A2,.92),B1=mistura(2.5,.34,k),[u1,v1]=br(-5,-128,B1),B2=mistura(2.86,.1,k),[u2,v2]=br(u1,v1,B2,.96);
 l.push({p:BI.nsCab0,x:4,y:-150+b*.6,a:.06+b*.03},{p:BI.nsBraco,x:-5,y:-128,a:B1},{p:BI.nsBraco,x:u1,y:v1,a:B2},{p:BI.nsMao,x:u2,y:v2,a:B2+.14},{p:BI.nsVeste,x:0,y:0,a:b*.006},{p:BI.nsBraco,x:6,y:-127,a:A1},{p:BI.nsBraco,x:x1,y:y1,a:A2,sy:.92},{p:BI.nsMao,x:x2,y:y2,a:A2-.24});
 const f=mistura(.5,-.12,k)+b*.03;l.push({p:BI.nsCara,x:11,y:-149+b*.5,a:f},{p:BI.nsCab1,x:11,y:-150+b*.5,a:f-.06});
}
TRACO_GENTE.moca=(l,t,f)=>corpoDaMoca(l,t,mocaAponta(),1);
FOCO.moca=[11,-148,1.05];
/* poste de ferro com o lampião; aceso, tem chama viva dentro */
function posteVelho(g,x,y,h,aceso,t){
 g.save();g.translate(x,y);const f=(d,c)=>enche(g,d,c),fe=g.createLinearGradient(-3,0,3,0);fe.addColorStop(0,'#2c3038');fe.addColorStop(.35,'#7a8492');fe.addColorStop(1,'#1c2026');f(`M-4.6 1L-4 ${-h}L4 ${-h}L4.6 1Z`,TINTA_);f(`M-3 0L-2.4 ${-h}L2.4 ${-h}L3 0Z`,fe);
 for(const b of[-6,-22,-h+8]){f(`M-7.4 ${b+3}L7.4 ${b+3}L6 ${b-3}L-6 ${b-3}Z`,TINTA_);f(`M-6 ${b+2}L6 ${b+2}L5 ${b-2}L-5 ${b-2}Z`,'#5a626e')}
 g.translate(0,-h);f('M-9 0L-12-20L12-20L9 0Z',TINTA_);f('M-7.4-1.4L-10-18.6L10-18.6L7.4-1.4Z',aceso?'#ffd88a':'#39405a');f('M-15-19L15-19L6-31L-6-31Z',TINTA_);f('M-12.6-20.4L12.6-20.4L5-29.6L-5-29.6Z','#4a525e');f('M-2-30L2-30L2-37L-2-37Z',TINTA_);if(aceso)chama(g,0,-3,11,t,1);risca(g,'M0-1L0-19','rgba(20,16,20,.8)',1.2);g.restore();
}
/* quem nega vê ela crescer: a mesma moça, do tamanho do céu, na frente da lua. x,y: o meio da cara; k: quanto já cresceu */
function mocaGigante(g,x,y,k,t){preparaGente('moca');const s=mistura(.9,3,suave(0,1,k)),l=[];corpoDaMoca(l,t*.6,0);g.save();g.globalAlpha=Math.min(1,k*2.4);g.translate(x-11*s,y+149*s+(1-k)*150);g.scale(s,s);desenhaPecas(g,l);g.restore();
 g.save();g.globalCompositeOperation='lighter';for(const d of[-4.4,3.6])clareia(g,'#9fb4ff',x+d*s*.9+2,y-2.4*s+(1-k)*150,9*k,.55*k);g.restore()}
/* ===== Emparedada: o reboco com forma de gente ===== */
PINTA_GENTE.emparedada=()=>{
 BI.emReboco=peca(120,130,60,66,g=>{enche(g,'M-56-50C-40-64 30-66 52-52C62-30 58 20 54 52C30 62-30 64-54 54C-62 20-60-30-56-50Z',grad(g,-40,-50,40,50,'#8a6a5a','#6a4c42','#4a322c'));const r=sorte(12);for(let i=0;i<5;i++){let a=r()*TAU,x=Math.cos(a)*48,y=Math.sin(a)*50;g.strokeStyle='rgba(30,14,12,.55)';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x*=.86;y*=.86;x+=(r()-.5)*7;y+=(r()-.5)*7;g.lineTo(x,y)}g.stroke()}},{bojo:3,brilho:.1,grao:.5,tinta:.1});
 BI.emCara=peca(44,62,22,44,g=>enche(g,'M-15-14C-16-32-7-40 1-40C11-40 18-31 16-14C15 0 8 10 1 11C-7 10-14 0-15-14Z',grad(g,-14,-36,14,10,'#b08c76','#8a6856','#5e443a')),{bojo:6,brilho:.26,grao:.4,tinta:.14});
 BI.emMao=peca(40,86,10,22,g=>enche(g,'M0 30C-5 18-3 6 1-2C2-8 6-8 6-2L6 4C6-10 8-18 11-17C14-16 12-4 12 4C14-8 17-13 19-12C22-10 18 2 17 8C20 2 24 0 25 2C26 6 20 16 17 24C15 34 14 46 16 60L-2 60C0 48 2 38 0 30Z',grad(g,-4,-16,22,56,'#b08c76','#8a6856','#5e443a')),{bojo:5,brilho:.26,grao:.4,tinta:.14});
 // livre: vestido de gola alta, coque e uma mão no peito. A barra se desmancha no ar
 BI.emLivre=peca(70,124,35,62,g=>{const pele='#efeaf6';enche(g,'M-9-34C-13-48-6-54 0-54C7-54 13-47 9-33C8-26 9-22 7-18L-7-18C-9-23-8-28-9-34Z','#4a4a70');vv(g,-1,-55,6,4.6,'#5a5a84');
  const v='M-6-19C-11-15-12-6-9 6C-14 20-19 36-22 54C-12 60-4 52 2 58C9 60 16 52 23 54C19 36 14 20 9 6C12-6 11-15 6-19Z';enche(g,v,grad(g,0,-20,0,58,'#f6f8ff','#dfe6ff','#a9b8ea'));for(const[a,b]of[[-4,-12],[0,-2],[4,9]])risca(g,`M${a} 8C${a*1.4} 24 ${b} 40 ${b*1.2} 54`,'rgba(96,112,170,.5)',1.2);risca(g,'M-9 6C-4 9 4 9 9 6','rgba(96,112,170,.7)',1.4);
  enche(g,'M-5-24L5-24L6-17C2-14-2-14-6-17Z','#f6f8ff');enche(g,'M-6.6-36C-6.6-44-3-47 .4-47C5-47 7.4-43 7-36C6.6-29 3.6-25 .4-24.6C-3-25-6.4-30-6.6-36Z',pele);enche(g,'M-8-35C-9-46-3-50 1-49.4C7-49 9-43 8-37C6-43 1-45-2-44C-5-43-7-40-8-35Z','#4a4a70');
  risca(g,'M-4.4-35.4C-3.4-34.2-2-34.2-1-35.2M2.4-35.2C3.4-34.2 4.8-34.2 5.8-35.4','#4a5a8a',1.1);risca(g,'M-1.6-29.4C-.4-28 2-28 3.2-29.6','#8a5a7a',1);
  enche(g,'M-9-15C-14-8-15-1-10 2C-5 3 0-2 3-7L1-10C-3-6-7-4-9-5C-10-8-8-11-6-14Z','#e4eaff');vv(g,3.4,-9.4,3,2.4,pele,-.5);enche(g,'M8-16C14-14 19-20 23-31L20-33C16-25 12-21 7-20Z','#e4eaff');vv(g,22.4,-34,2.4,3.4,pele,.4);
  g.globalCompositeOperation='destination-out';const q=g.createLinearGradient(0,16,0,56);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=q;g.fillRect(-40,16,80,60);g.globalCompositeOperation='source-over'},{bojo:3.4,brilho:.3,grao:.05,tinta:0});
};
const manchaMole=(g,x,y,a,b,al)=>{const m=Math.max(a,b),q=g.createRadialGradient(0,0,0,0,0,m);q.addColorStop(0,`rgba(20,8,8,${al})`);q.addColorStop(1,'rgba(20,8,8,0)');g.save();g.translate(x,y);g.scale(a/m,b/m);g.fillStyle=q;g.beginPath();g.arc(0,0,m,0,TAU);g.fill();g.restore()};
/* sai: 0 é parede com mancha, 1 é cara e mãos empurrando o reboco; fere: quantas pancadas já levou */
function corpoEmparedada(l,t,sai,g){const b=MOLE?0:Math.sin(t*.06),e=sai*(5+b*1.4);l.push({p:BI.emMao,x:19-e*.2,y:-6-e*.5,a:.05*b,sx:.5+.5*sai},{p:BI.emMao,x:-19+e*.2,y:-6-e*.5,a:-.05*b,sx:-.5-.5*sai},{p:BI.emCara,x:0,y:-6+(1-sai)*5+b*.8,sx:.84+.16*sai,sy:.84+.16*sai,d:.6})}
function pintaEmparedada(g,x,y,k,t,sai,fere){
 preparaGente('emparedada');g.save();g.translate(x,y);g.scale(k,k);cola(g,{c:BI.emReboco.c2,x:BI.emReboco.x,y:BI.emReboco.y,w:BI.emReboco.w,h:BI.emReboco.h},0,0);
 if(sai>.02){g.save();g.globalAlpha=Math.min(1,sai*1.5);const l=[];corpoEmparedada(l,t,sai,g);desenhaPecas(g,l);const b=MOLE?0:Math.sin(t*.06),ab=5+2.6*Math.max(0,Math.sin(t*.031));for(const s of[-1,1])manchaMole(g,1+s*6,-25+b*.8,5.6,5,.95*sai);manchaMole(g,1.4,-9+b*.8,5,ab,.98*sai);g.restore()}
 g.strokeStyle='rgba(20,8,8,.85)';g.lineCap='round';const r=sorte(4);for(let i=0;i<4+fere*4;i++){let a=i/7*TAU+.3,X=Math.cos(a)*(46-fere*8),Y=Math.sin(a)*(48-fere*8);g.lineWidth=1+fere*.35;g.beginPath();g.moveTo(X,Y);for(let q=0;q<4+fere*2;q++){a+=(r()-.5)*1.1;X+=Math.cos(a)*8*(i%2?-1:1);Y+=Math.sin(a)*8*(i%2?-1:1);g.lineTo(trava(X,-54,54),trava(Y,-58,58))}g.stroke()}
 g.restore();
}
TRACO_GENTE.emparedada=(l,t)=>l.push({p:BI.emLivre,x:0,y:MOLE?0:Math.sin(t*.06)*.5}); // na conversa ela já saiu da parede
FOCO.emparedada=[0,-35,1.05];
/* depois de quebrada: um vão escuro na parede, com o vestido dela pendurado e uma luzinha */
function vaoDaParede(g,x,y,k,t,livre){
 g.save();g.translate(x,y);g.scale(k,k);const S='M-44-40C-30-58 26-60 42-44C54-20 48 24 46 52L-46 52C-52 20-52-20-44-40Z';enche(g,S,TINTA_);g.save();g.clip(new Path2D(S));enche(g,'M-40-37C-28-54 24-56 38-42C50-20 44 24 42 52L-42 52C-48 20-48-20-40-37Z','#160a10');for(let j=0;j<7;j++)for(let i=0;i<6;i++)if((i*7+j*5)%4)enche(g,`M${-46+i*17+(j&1)*8} ${-56+j*16}l14 0l0 12l-14 0Z`,'rgba(110,56,44,.32)');g.restore();
 if(livre<1){const a=(1-livre)*.9,s=1+livre*.2,b=MOLE?0:Math.sin(t*.05)*2;g.globalAlpha=a;g.globalCompositeOperation='lighter';clareia(g,'#c8d8ff',0,-14-livre*70+b,60*s,.7*a);g.globalAlpha=a;g.globalCompositeOperation='source-over';g.translate(0,-livre*70+b);preparaGente('emparedada');desenhaPecas(g,[{p:BI.emLivre,x:0,y:0,a:MOLE?0:Math.sin(t*.03)*.03}])}
 g.restore();
}
/* a cruz de beira de estrada, com uma fita branca: é ela que aparece no sonho */
let CRUZ_B;function cruzDeBeira(g,x,y){CRUZ_B=CRUZ_B||peca(44,64,22,58,g=>{const m='#7a5a40';enche(g,'M-3 3L-2.6-54L2.6-54L3 3Z',grad(g,-3,0,3,0,'#5a3f2c',m,'#4a3324'));enche(g,'M-16-42L16-43L16-37.6L-16-36.6Z',grad(g,0,-43,0,-36,m,'#8a684c','#4a3324'));for(const[a,b]of[[-1,-50],[1,-28],[-1,-12]])risca(g,`M${a} ${b}l.6 9`,'rgba(30,16,10,.5)',.7);enche(g,'M-4-41C-1-36 2-36 4.4-41L5-35C1-31-2-31-4.6-35Z','#efe6d2');enche(g,'M2-35C6-30 5-24 8-19L5-18.4C3-24 2-29-.4-34Z','#efe6d2');enche(g,'M-1-34C-3-28-6-24-6-17L-8.6-18C-8-25-5-30-3-35Z','#d8cbb0');enche(g,'M-12 3C-10-3-5-4 0-3.4C6-4 11-2 13 3Z','#4a3a34')},{bojo:2,brilho:.2,grao:.4});cola(g,CRUZ_B,x,y)}
/* os arcos do gemido, dos dois lados do lugar de onde ele vem */
function arcosDoGemido(g,x,y,k,R=52,a=.36){g.save();g.lineCap='round';for(let i=0;i<3;i++){const z=k*2.2-i*.4,v=z<=0||z>=1.4?0:Math.sin(z/1.4*Math.PI);if(v<=0)continue;g.strokeStyle=`rgba(214,226,255,${.85*v})`;g.lineWidth=2.2-.4*i;for(const s of[0,Math.PI]){g.beginPath();g.arc(x,y,R+i*9+z*6,s-a,s+a);g.stroke()}}g.restore()}
/* ===== a corrente de ouro que é cobra ===== */
PINTA_MOB.cor=()=>{BI.corCab=peca(46,30,16,16,g=>{risca(g,'M24 2C29 3 30 1 34 0M29 2.4C31 4 32 4.4 34.4 4.6','#e02a3a',1.3);enche(g,'M-11 3C-13-6-4-12 5-11C14-10 24-5 25 0C25 4 18 6 8 7C-2 8-10 8-11 3Z',grad(g,0,-11,0,7,'#fff2b0','#f0bc34','#a86a12'));for(const[a,b]of[[-5,-4],[0,-8],[-3,2]])vv(g,a,b,2,1.4,'rgba(160,96,14,.6)');vv(g,9,-4.6,3.4,3,TINTA_);vv(g,9.4,-4.6,2.6,2.3,'#ff3a2a');vv(g,9.8,-4.6,.7,2,TINTA_);risca(g,'M6 2.4C12 4 20 3.4 24.6 1','#5a3208',1.2)},{bojo:4,brilho:.8})};
function correnteDeOuro(g,ps,k=1){const n=ps.length;for(let i=0;i<n;i++){const[x,y]=ps[i],[a,b]=ps[Math.min(n-1,i+1)],[c,d]=ps[Math.max(0,i-1)],q=Math.atan2(b-d,a-c),e=i%2;for(const[cr,w]of[[TINTA_,e?4.6:5.4],[0,e?2.4:2.9]]){g.save();g.translate(x,y);g.rotate(q);g.scale(k,k);if(!cr){const l=g.createLinearGradient(0,-4,0,4);l.addColorStop(0,'#fff6c0');l.addColorStop(.4,'#f6c63a');l.addColorStop(1,'#a86a12');g.strokeStyle=l}else g.strokeStyle=cr;g.lineWidth=w;g.beginPath();g.ellipse(0,0,6.4,e?1.4:3.7,0,0,TAU);g.stroke();g.restore()}}}
TRACO_MOB.cor=(g,e,x,y)=>{
 const cx=x+e.w/2,pe=y+e.h,d=e.dir||1,m=e.modo,s=m==='corrente'?0:m==='ergue'?Math.min(1,e.mt/20):m==='foge'?.2:1,b=m==='bote'?Math.sin(Math.min(1,e.mt/12)*Math.PI):0,t=e.ft,ps=[],an=m==='foge'?t*.5:0,k=.62;
 for(let i=0;i<13;i++){const u=i/12;ps.push([cx-d*22+d*u*30,pe-2.6-Math.max(0,Math.sin(u*9+an)*(m==='foge'?3.4:2.6)*(1-u*.4))])}
 for(let i=1;i<6;i++){const u=i/5;ps.push([cx+d*(8+Math.sin(u*2.8)*7*s+b*12*u+(1-s)*u*10),pe-2.6-u*27*s*(1-b*.4)])}
 correnteDeOuro(g,ps,k);const[hx,hy]=ps[ps.length-1];if(s>.05)desenhaPecas(g,[{p:BI.corCab,x:hx+d*2,y:hy-1,a:d*(.12-b*.2),sx:d*k*s,sy:k*s}]);
 else{const u=(t%110)/110;if(u<.16){const i=(t/110|0)*5%13,[a,c]=ps[i];brilhoOuro(g,a,c-2,Math.sin(u/.16*Math.PI))}}
};
const brilhoOuro=(g,x,y,k)=>{g.fillStyle='#fffbe0';for(const a of[0,Math.PI/2]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-4.4*k,0);g.lineTo(0,-.6*k);g.lineTo(4.4*k,0);g.lineTo(0,.6*k);g.fill();g.restore()}};
/* ===== a botija: pote de barro cheio de ouro ===== */
function poteDeOuro(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);enche(g,'M-11 0C-17-8-15-20-8-23L-9-27L9-27L8-23C15-20 17-8 11 0Z',TINTA_);const q=g.createLinearGradient(-14,0,14,0);q.addColorStop(0,'#7a3a22');q.addColorStop(.4,'#d07a4a');q.addColorStop(1,'#6a2e1a');enche(g,'M-9.6-1.4C-15-8-13-18.6-6.6-21.6L-7.4-25.6L7.4-25.6L6.6-21.6C13-18.6 15-8 9.6-1.4Z',q);g.restore();for(const[a,b]of[[-5,-29],[1,-31],[6,-28.6],[-1.6,-26.6]])for(const k of[1,0])bota(g,BI.tostao,x+a*s,y+b*s,a*.1,1.05*s,1.05*s,k)}
/* o sonho dele, em balão, em cima da rede: a cruz e o pote embaixo dela */
function balaoDoSonho(g,x,y,k,t){
 if(k<=0)return;const X=x+58,Y=y-74,b=MOLE?0:Math.sin(t*.03)*1.6;g.save();g.globalAlpha=Math.min(1,k*1.4);for(const[f,c]of[[1.8,TINTA_],[0,'#dcc69a']]){g.fillStyle=c;for(const[a,q,r]of[[x+16,y-22,2.6],[x+25,y-33,4]]){g.beginPath();g.arc(a,q+b*.4,(r+f)*Math.min(1,k*2),0,TAU);g.fill()}for(const[a,q,rx,ry]of[[0,0,46,27],[-30,7,23,17],[30,7,25,18],[-12,-15,26,16],[16,-13,26,17]]){g.beginPath();g.ellipse(X+a*k,Y+q*k+b,(rx+f)*k,(ry+f)*k,0,0,TAU);g.fill()}}
 if(k>=.9){g.save();g.beginPath();g.rect(X-40,Y-24+b,80,48);g.clip();g.fillStyle='#8a5a3a';g.beginPath();g.ellipse(X+4,Y+30+b,50,18,0,0,TAU);g.fill();enche(g,`M${X+18} ${Y+14+b}L${X+18} ${Y-19+b}L${X+22} ${Y-19+b}L${X+22} ${Y+14+b}ZM${X+10} ${Y-12+b}L${X+30} ${Y-12+b}L${X+30} ${Y-8+b}L${X+10} ${Y-8+b}Z`,'#4a3022');poteDeOuro(g,X-12,Y+21+b,.95);g.restore()}
 g.restore();g.save();g.font='400 11px Rye,Georgia,serif';g.lineJoin='round';for(let i=0;i<3;i++){const u=((t*.008+i/3)%1);g.globalAlpha=Math.sin(u*Math.PI)*Math.min(1,k*3);g.save();g.translate(x-8+u*20+Math.sin(u*9)*2,y-16-u*26);g.scale(.6+u*.6,.6+u*.6);g.strokeStyle=TINTA_;g.lineWidth=2.4;g.strokeText('z',0,0);g.fillStyle='#fdf1d8';g.fillText('z',0,0);g.restore()}g.restore();
}
/* bombinha da caixa de fogos: pavio aceso quando ele joga */
function bombinhaDe(g,x,y,a=0,s=1,acesa=1,t=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.strokeStyle='#e9d3a2';g.lineWidth=.9;g.lineCap='round';g.beginPath();g.moveTo(0,-5);g.quadraticCurveTo(.8,-8,3,-8.4);g.stroke();g.fillStyle=TINTA_;g.beginPath();g.roundRect(-3.6,-5.8,7.2,12.4,1.4);g.fill();g.fillStyle='#c8332a';g.beginPath();g.roundRect(-2.8,-5,5.6,10.8,.9);g.fill();g.fillStyle='#f0c645';g.fillRect(-2.8,-2.4,5.6,1.6);g.fillRect(-2.8,2.2,5.6,1.4);if(acesa){g.fillStyle='#fff1c1';g.beginPath();g.arc(3.2,-8.5,1.4+Math.sin(t*1.3)*.4,0,TAU);g.fill()}g.restore()}
