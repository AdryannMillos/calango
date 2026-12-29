/* ---------- o calango: pele, roupas e armas ---------- */
const PELE={costas:'#a87a45',lado:'#cda063',barriga:'#f2e2b9',risca:'#573620',azul:'#1fa7bf'};
const COR_CAUDA=(()=>{const c=['#b98a50','#7fa070','#3fabab','#22aac8','#1c97d4','#2480da','#3069de','#3f5be0','#5055dc'].map(rgb),o=[];for(let i=0;i<26;i++){const t=i/25*(c.length-1),k=Math.min(c.length-2,t|0),q=entre(c[k],c[k+1],t-k),z=i%4===3?.84:1;o.push('#'+q.map(v=>Math.round(v*z).toString(16).padStart(2,'0')).join(''))}return o})();
const TRAJES={
 cangaceiro:{nome:'Cangaceiro',chapeu:'meialua',caixa:['#f0c645','#b72d22','#f7ead0'],lenco:['#b8322c','#f6e3cf','#f3b63f']},
 vaqueiro:{nome:'Vaqueiro',chapeu:'vaqueiro',caixa:['#e9d3a0','#2f5d50','#f7ead0'],lenco:['#2f6f8f','#f2e6cf','#f0c04a'],gibao:true},
 reisado:{nome:'Reisado',chapeu:'reisado',caixa:['#3f79b8','#f1c23f','#fdf3dc'],lenco:['#e0a52e','#b72d22','#fdf3dc']}
};
/* cada arma ganha numa coisa e perde em outra. Por segundo, as três doem quase o mesmo:
   fósforo é a de toda hora e a que mais esquenta; picolé derruba bicho pequeno de uma vez, mas pesa: ele levanta o braço antes (preparo, em quadros) e quem erra fica exposto;
   espinho não para nunca, mas tem de chegar perto e esquenta pouco. Mudou aqui, meça: ARMA=picole node testes/duelo.mjs boi,tatu */
const ARMAS={
 fosforo:{nome:'Palito de fósforo',alcance:22,altura:16,dano:1,ritmo:18,q:1},
 picole:{nome:'Palito de picolé',alcance:25,altura:21,dano:2,ritmo:36,q:1.5,preparo:7},
 espinho:{nome:'Espinho de mandacaru',alcance:17,altura:13,dano:1,ritmo:12,q:.5}
};
const CAL={}; // peças prontas
const estrela=(g,x,y,r,n=8,k=.45)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU-Math.PI/2,q=i&1?r*k:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()};
const caminho=(g,s)=>{const p=new Path2D(s);return p};
const enche=(g,s,f)=>{g.fillStyle=f;g.fill(new Path2D(s))},risca=(g,s,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(s))};
const grad=(g,x0,y0,x1,y1,...cs)=>{const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};

const CABECA='M-3.4 1.4C-5.9 .4-6.5-3.4-5-6.1C-3.5-8.5.4-9 3-8.2C4.7-7.6 5.4-6.6 6.7-5.9C8.6-5 10.6-4.3 10.8-3C10.9-1.7 9.4-1 7.4-.5C5.2 0 3.6 1.1 1.7 1.9C0 2.4-2 2.2-3.4 1.4Z';
function pintaCabeca(){
 CAL.cabeca=peca(20,14,7.6,10.6,g=>{
  g.save();g.clip(new Path2D(CABECA));g.fillStyle=grad(g,0,-9,0,2.4,PELE.costas,PELE.lado,PELE.lado,PELE.barriga,PELE.barriga);g.fillRect(-8,-10,20,14);
  // bochecha e papo azulados, como nos machos em época de namoro
  const q=g.createRadialGradient(-1.6,1.2,0,-1.6,1.2,5.2);q.addColorStop(0,'rgba(31,167,191,.95)');q.addColorStop(.55,'rgba(31,167,191,.5)');q.addColorStop(1,'rgba(31,167,191,0)');g.fillStyle=q;g.fillRect(-8,-4,14,8);
  // riscas do calango: escura no meio, claras em volta
  risca(g,'M10.6-4.2C7-5.6 5.4-6.2 3-5.6C0-5-2.6-4.4-7-3','#f6e6bd',2.7);risca(g,'M10.6-3.9C7-5.2 5.4-5.6 3-5C0-4.4-2.6-3.8-7-2.5',PELE.risca,1.55);
  risca(g,'M4.6-8.6C1-9.4-3-8.8-6-6','rgba(87,54,32,.5)',1.1);
  for(const[x,y,r]of[[-2.6,-7,.42],[-.8,-7.7,.36],[.9,-7.3,.4],[-4.2,-5.8,.36],[5.4,-3,.26],[6.6,-2.6,.22],[-3.6,-.9,.3],[-2.4,-1.4,.26]]){g.fillStyle='rgba(87,54,32,.55)';g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  g.restore();
  risca(g,'M10.2-1.9C8-1.2 6-1.3 4.4-.9C3.4-.6 2.7-.4 2.2-.9','#5a2c1c',.42);
  g.fillStyle='#4a2517';g.beginPath();g.ellipse(9.2,-3.3,.42,.3,.5,0,TAU);g.fill();
 },{bojo:4.2,escama:1.15,brilho:.13,relevo:g=>{g.fillStyle='#b0b0b0';g.beginPath();g.ellipse(3.1,-4.9,3.5,3.3,0,0,TAU);g.fill();risca(g,'M10.2-1.9C8-1.2 6-1.3 4.4-.9C3.4-.6 2.7-.4 2.2-.9','#303030',.5);risca(g,'M10-4.6C8-5.4 6.5-6.4 5.5-7','#b8b8b8',.7)}});
 // boca aberta (grito, fuga)
 CAL.boca=peca(9,7,2,3,g=>{enche(g,'M0 0C2.4-.9 4.6-1 6-1.2C6 1 3.8 2.6 1.6 2.4C.4 2.2-.2 1.2 0 0Z','#4a1512');enche(g,'M1 1.6C2.4 .7 3.8 .9 4.4 1.2C3.6 2.2 2 2.7 1 1.6Z','#d8606a')},{bojo:1,brilho:.3,tinta:.4});
 const olho=(f)=>peca(8,8,4,4,f,{bojo:1.9,brilho:.75,duro:34,tinta:.42,grao:0});
 const iris=g=>{const q=g.createRadialGradient(.3,.2,.2,.2,0,2.5);q.addColorStop(0,'#ffe07a');q.addColorStop(.55,'#f2a51f');q.addColorStop(1,'#a8540f');g.fillStyle=q;g.beginPath();g.arc(0,0,2.45,0,TAU);g.fill();g.strokeStyle='rgba(120,50,10,.5)';g.lineWidth=.14;for(let i=0;i<22;i++){const a=i/22*TAU;g.beginPath();g.moveTo(.5+Math.cos(a)*1,Math.sin(a)*1.2);g.lineTo(Math.cos(a)*2.2,Math.sin(a)*2.2);g.stroke()}g.fillStyle='#120a0c';g.beginPath();g.ellipse(.55,.05,.86,1.62,0,0,TAU);g.fill()};
 const brilhinho=p=>{const g=pincel(p.c);g.scale(KP,KP);g.translate(p.x,p.y);g.fillStyle='#fffdf2';g.beginPath();g.ellipse(-.35,-.95,.62,.52,-.5,0,TAU);g.fill();g.globalAlpha=.65;g.beginPath();g.arc(1.05,.95,.26,0,TAU);g.fill();return fecha(p,.42)};
 const palp=(g,s)=>{enche(g,s,PELE.lado);};
 CAL.olho=[
  brilhinho(olho(g=>{iris(g);palp(g,'M-2.7-.7C-1.8-2.9 1.6-3 2.7-1.3C1-1.7-1-1.6-2.7-.7Z')})),
  brilhinho(olho(g=>{iris(g);palp(g,'M-2.7 .3C-2.4-3 2.4-3 2.7 0C1-.6-1-.5-2.7 .3Z')})),
  olho(g=>{g.fillStyle=PELE.lado;g.beginPath();g.arc(0,0,2.45,0,TAU);g.fill();risca(g,'M-2.2 .5C-1 1.5 1.1 1.5 2.3 .3','#3a1f14',.5)}),
  olho(g=>{g.fillStyle=PELE.lado;g.beginPath();g.arc(0,0,2.45,0,TAU);g.fill();risca(g,'M-1.6-1.5L1.3 0L-1.6 1.5','#3a1f14',.62)}),
  brilhinho(olho(g=>{iris(g)}))
 ];
}
function pintaChapeus(){
 const LUA='M-10 .5C-9.7-5-5.6-9.6 0-9.7C5.6-9.6 9.7-5 10 .5C6.6 2.4 3.2 2.9 0 2.9C-3.2 2.9-6.6 2.4-10 .5Z';
 CAL.meialua=peca(24,16,12,11.6,g=>{
  enche(g,LUA,grad(g,0,-10,0,3,'#9a6238','#7b4627','#5b301b'));
  g.save();g.clip(new Path2D(LUA));for(let i=0;i<40;i++){const r=sorte(i+3);g.fillStyle=`rgba(${r()<.5?'40,18,10':'190,130,80'},.12)`;g.beginPath();g.ellipse((r()-.5)*20,-9+r()*12,.6+r()*1.6,.3+r()*.7,r()*3,0,TAU);g.fill()}g.restore();
  risca(g,'M-8.8 .2C-8.4-4.4-4.9-8.5 0-8.6C4.9-8.5 8.4-4.4 8.8 .2','#3c1e12',1.1);g.setLineDash([.62,.5]);risca(g,'M-8.8 .2C-8.4-4.4-4.9-8.5 0-8.6C4.9-8.5 8.4-4.4 8.8 .2','#f0cf8a',.36);g.setLineDash([]);
  risca(g,'M-9.5 .9C-6 2.4-3 2.5 0 2.5C3 2.5 6 2.4 9.5 .9','#3c1e12',1.7);
  for(let i=-4;i<=4;i++){const x=i*1.95,y=1.95-Math.abs(i)*.1-(i*i)*.045;g.fillStyle=i&1?'#e9dcc0':'#e9b945';g.beginPath();g.arc(x,y,.72,0,TAU);g.fill();g.fillStyle='rgba(90,48,16,.65)';g.beginPath();g.arc(x,y,.24,0,TAU);g.fill()}
  g.fillStyle='#3c1e12';g.beginPath();g.arc(0,-3.6,3.25,0,TAU);g.fill();g.fillStyle='#f2c94f';estrela(g,0,-3.6,3,8,.5);g.fill();g.fillStyle='#b72d22';g.beginPath();g.arc(0,-3.6,1.02,0,TAU);g.fill();g.fillStyle='#fdf0c8';g.beginPath();g.arc(0,-3.6,.42,0,TAU);g.fill();
  for(const l of[-1,1]){g.save();g.translate(l*5.6,-2.9);g.fillStyle='#3c1e12';g.beginPath();g.arc(0,0,1.85,0,TAU);g.fill();for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.fillStyle='#eee2c6';g.beginPath();g.moveTo(0,0);g.lineTo(-.62,-1.5);g.lineTo(.62,-1.5);g.fill()}g.fillStyle='#2f6f8f';g.beginPath();g.arc(0,0,.44,0,TAU);g.fill();g.restore()}
 },{bojo:1.6,brilho:.22,relevo:g=>{risca(g,'M-9.4 .3C-9-4.8-5.2-9.1 0-9.2C5.2-9.1 9-4.8 9.4 .3','#c8c8c8',.7);g.fillStyle='#d0d0d0';estrela(g,0,-3.6,3,8,.5);g.fill();for(const l of[-1,1]){g.beginPath();g.arc(l*5.6,-2.9,1.6,0,TAU);g.fill()}for(let i=-4;i<=4;i++){g.beginPath();g.arc(i*1.95,1.95-Math.abs(i)*.1-i*i*.045,.62,0,TAU);g.fill()}}});
 // chapéu de vaqueiro: copa redonda, aba curta, barbicacho
 CAL.vaqueiro=peca(24,14,12,10,g=>{
  enche(g,'M-10.4 .6C-8-1.6-4-2 0-2C4-2 8.6-1.8 11 .2C8 2.2 4 2.6 0 2.6C-4.4 2.6-8.4 2.2-10.4 .6Z',grad(g,0,-2,0,3,'#a56c40','#6b3b21'));
  enche(g,'M-6.6-.4C-7-5.6-4.6-8.6-.4-8.7C4.2-8.6 6.6-5.6 6.6-.4C3 .6-3 .6-6.6-.4Z',grad(g,0,-9,0,0,'#b07848','#824a2a'));
  risca(g,'M-6.6-1.2C-3-.2 3-.2 6.6-1.2','#3c1e12',1.3);g.setLineDash([.5,.45]);risca(g,'M-6.5-1.25C-3-.25 3-.25 6.5-1.25','#f0cf8a',.32);risca(g,'M-9.4 .7C-5 2-1 2.1 1 2.1C5 2 8 1.6 10 .4','#e6bd78',.3);g.setLineDash([]);
  risca(g,'M-3.2-8C-3.8-5-3.8-3-3.6-1.4M3-8C3.6-5 3.6-3 3.4-1.4','rgba(60,30,18,.7)',.35);g.fillStyle='#e9dcc0';estrela(g,0,-4.6,1.7,6,.5);g.fill();
 },{bojo:2.6,brilho:.2,relevo:g=>{risca(g,'M-6.6-1.2C-3-.2 3-.2 6.6-1.2','#c8c8c8',1);g.fillStyle='#c8c8c8';estrela(g,0,-4.6,1.7,6,.5);g.fill()}});
 // chapéu de reisado: espelhinhos e fitas (as fitas voam ao vivo)
 CAL.reisado=peca(22,20,11,16,g=>{
  enche(g,'M-8.6 1.4L-8-4L-5.4-3L-4.4-9L-1.8-6.6L0-13.4L1.8-6.6L4.4-9L5.4-3L8-4L8.6 1.4C4 3-4 3-8.6 1.4Z',grad(g,0,-13,0,2,'#f3c33d','#d5542a','#b72d22'));
  risca(g,'M-8.4 1C-4 2.4 4 2.4 8.4 1','#f7ead0',1.3);risca(g,'M-8.3-1.6C-4-.4 4-.4 8.3-1.6','#2f6f8f',1);
  for(const[x,y,r]of[[0,-6.6,1.55],[-4.4,-3.8,1.25],[4.4,-3.8,1.25],[0,-2.6,1.5]]){g.fillStyle='#f7ead0';g.beginPath();g.arc(x,y,r+.4,0,TAU);g.fill();g.fillStyle=grad(g,x-r,y-r,x+r,y+r,'#ffffff','#a9d4e6','#5b93ae');g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  for(let i=-5;i<=5;i++){g.fillStyle=['#f0b83c','#3f8f5a','#fdf3dc'][(i+6)%3];g.beginPath();g.arc(i*1.55,1.5-i*i*.03,.5,0,TAU);g.fill()}
 },{bojo:1.3,brilho:.4,relevo:g=>{g.fillStyle='#c0c0c0';for(const[x,y,r]of[[0,-6.6,1.7],[-4.4,-3.8,1.4],[4.4,-3.8,1.4],[0,-2.6,1.6]]){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}});
}
/* a armadura: caixa de fósforo com rótulo, lixa, palitos de reserva na gaveta e cinto */
function pintaCaixa(nome,[fundo,forte,claro],gibao){
 const C={};
 C.tronco=peca(18,24,8.4,20,g=>{
  // palitos de reserva espiando para fora da gaveta
  for(const[x,h,a]of[[-5,15.4,-.2],[-3.7,16.2,-.1],[-2.3,15.5,-.03]]){g.save();g.translate(x,-11);g.rotate(a);g.fillStyle='#ecd6a4';g.fillRect(-.42,11-h,.84,h-10);g.fillStyle='#c22d23';g.beginPath();g.ellipse(0,10.6-h,.78,1.05,0,0,TAU);g.fill();g.fillStyle='rgba(255,226,206,.8)';g.fillRect(-.4,10-h,.28,.5);g.restore()}
  enche(g,'M-5.7-12L-5.4-13.7L3.4-13.4L6.2-13.8L6.4-12.1L3.4-11.5Z',grad(g,0,-14,0,-11.6,'#ecd6a8','#b58f5e'));enche(g,'M-4.7-12.7L-4.6-13.2L3.2-12.9L5.3-13.2L5.4-12.6L3.3-12.2Z','#5a3b26');
  // frente e lado da caixa
  enche(g,'M-6-12.5L3.4-12L3.4 .7L-6 .2Z',fundo);enche(g,'M3.4-12L6.5-12.6L6.5-.5L3.4 .7Z','#59352a');
  g.save();g.clip(new Path2D('M3.7-11.6L6.3-12.1L6.3-.7L3.7 .3Z'));const r=sorte(8);for(let i=0;i<230;i++){g.fillStyle=r()<.55?'rgba(30,12,10,.75)':'rgba(150,98,78,.6)';g.fillRect(3.6+r()*2.8,-12.2+r()*12.6,.24,.24)}for(let i=0;i<9;i++){g.strokeStyle='rgba(232,198,160,.55)';g.lineWidth=.17;g.beginPath();const y=-9+r()*6;g.moveTo(3.8,y);g.lineTo(6.2,y-1-r());g.stroke()}g.restore();
  // rótulo: o sol do sertão
  g.save();g.clip(new Path2D('M-5.6-12.1L3-11.7L3 .2L-5.6-.2Z'));
  risca(g,'M-5.35-11.75L2.8-11.35L2.8-.05L-5.35-.4Z',forte,.62);risca(g,'M-4.75-11.1L2.25-10.75L2.25-.6L-4.75-.95Z',claro,.22);
  g.save();g.transform(1,.045,0,1,-1.28,-9.9);g.fillStyle=forte;g.font='800 1.36px "Work Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('FÓSFOROS',0,0);g.restore();
  g.save();g.translate(-1.28,-6.15);for(let i=0;i<18;i++){g.fillStyle=i&1?forte:claro;g.beginPath();g.moveTo(0,0);const a=i/18*TAU,b=(i+1)/18*TAU;g.lineTo(Math.cos(a)*3.1,Math.sin(a)*3.1);g.lineTo(Math.cos(b)*3.1,Math.sin(b)*3.1);g.fill()}g.fillStyle=forte;g.beginPath();g.arc(0,0,2.05,0,TAU);g.fill();g.fillStyle=claro;g.beginPath();g.arc(0,0,1.75,0,TAU);g.fill();g.fillStyle='#2a1512';g.beginPath();g.ellipse(-.6,-.25,.24,.34,0,0,TAU);g.ellipse(.6,-.25,.24,.34,0,0,TAU);g.fill();risca(g,'M-.75 .55C-.35 1 .35 1 .75 .55','#2a1512',.24);g.restore();
  g.save();g.transform(1,.045,0,1,-1.28,-2.45);g.fillStyle=forte;g.fillRect(-4.2,-1,8.4,2);g.fillStyle=claro;g.font='800 1.62px "Work Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('CALANGO',0,.08);g.restore();
  g.restore();
  // papelão gasto nas quinas e amassados
  g.save();g.globalAlpha=.8;for(const[q,w]of[['M-5.95-12L-5.95-8.8',.55],['M-5.95-5L-5.95-1.4',.5],['M3.4-11.8L3.4-7.4',.36],['M3.4-4.6L3.4-1.8',.36],['M-5.4-12.42L-2.2-12.25',.36],['M.6-12.1L3.1-11.98',.36],['M-5 .22L-2.4 .35',.42]])risca(g,q,'#ecd6aa',w);g.restore();risca(g,'M-4.2-12.3C-3.6-10-4.1-8.4-3.4-6.4','rgba(90,50,20,.28)',.22);risca(g,'M1.2 0C1.6-2.2 1-3.6 1.5-5.4','rgba(90,50,20,.28)',.22);risca(g,'M-5.8-4.2C-4.6-4.6-3.8-4-2.8-4.5','rgba(90,50,20,.25)',.2);
  // correias de couro nos ombros
  for(const q of['M-5.2-12.5C-5.4-11.4-5.4-10.6-5.2-9.6','M2.5-12.1C2.6-11.2 2.6-10.6 2.4-9.8']){risca(g,q,'#3a1d12',1.35);risca(g,q,'#7a4527',.95)}
  if(gibao){enche(g,'M-6.2-12.7L-3.3-12.6C-4.2-8-4.6-3.6-4.2 .5L-6.2 .5Z',grad(g,-6,0,-3,0,'#8a5230','#b07040'));enche(g,'M2.4-12.2L6.7-12.8L6.7-.4L2.6 1C1.8-3.4 1.7-8 2.4-12.2Z',grad(g,2,0,7,0,'#b07040','#6b3b21'));g.setLineDash([.5,.42]);risca(g,'M-3.7-12.2C-4.6-8-5-3.6-4.6 .2M2-11.8C1.3-8 1.4-3.4 2.2 .7','#f0cf8a',.3);g.setLineDash([]);for(let i=0;i<3;i++){g.fillStyle='#e9b945';g.beginPath();g.arc(2.9,-9.6+i*3,.42,0,TAU);g.fill()}}
  // cinto com fivela
  risca(g,'M-6.1-.7L3.4-.2L6.6-1.3','#3a1d12',2);risca(g,'M-6.1-.7L3.4-.2L6.6-1.3','#6d3c22',1.52);g.setLineDash([.4,.4]);risca(g,'M-6-1.2L3.4-.7L6.5-1.8M-6-.2L3.4 .3L6.5-.8','#e0b06a',.15);g.setLineDash([]);enche(g,'M-.6-1.6L2-1.45L2 1L-.6 .85Z','#e9b945');enche(g,'M0-1L1.4-.9L1.4 .45L0 .35Z','#6d3c22');
 },{bojo:1.1,brilho:.17,relevo:g=>{if(gibao){g.fillStyle='#c4c4c4';g.fill(new Path2D('M-6.2-12.7L-3.3-12.6C-4.2-8-4.6-3.6-4.2 .5L-6.2 .5Z'));g.fill(new Path2D('M2.4-12.2L6.7-12.8L6.7-.4L2.6 1C1.8-3.4 1.7-8 2.4-12.2Z'))}risca(g,'M-6.1-.7L3.4-.2L6.6-1.3','#c4c4c4',1.6);g.fillStyle='#e4e4e4';g.fillRect(-.6,-1.6,2.6,2.5);risca(g,'M3.4-12L3.4 .7','#d8d8d8',.34);for(const q of['M-5.2-12.5C-5.4-11.4-5.4-10.6-5.2-9.6','M2.5-12.1C2.6-11.2 2.6-10.6 2.4-9.8'])risca(g,q,'#c8c8c8',1);risca(g,'M-4.2-12.3C-3.6-10-4.1-8.4-3.4-6.4','#606060',.24)}});
 return C;
}
function pintaMembros(){
 const pele=(g,s,x0,x1)=>enche(g,s,grad(g,x0,0,x1,0,PELE.costas,PELE.lado,PELE.lado,'#dcb87c'));
 CAL.braco=peca(6,8,3,1.8,g=>{pele(g,'M-1.25-.7C-.8-1.4 .9-1.4 1.3-.6C1.5 1.2 1.2 3.4 .95 4.5C.4 5.1-.5 5.1-.95 4.5C-1.3 3-1.6 1-1.25-.7Z',-1.4,1.4);risca(g,'M-.5 0C-.6 1.6-.5 3-.4 4.2',PELE.risca,.42)},{bojo:1.3,escama:1.3,brilho:.12});
 CAL.antebraco=peca(8,9,4,1.6,g=>{pele(g,'M-.95-.6C-.4-1.1 .6-1.1 .95-.5C1.2 1 1.1 2.6 1.05 3.4L-1.05 3.4C-1.2 2.2-1.3 .6-.95-.6Z',-1.2,1.2);enche(g,'M-1.4 1.1L1.45 1.1L1.3 3.3L-1.25 3.3Z',grad(g,-1.4,0,1.4,0,'#5b301b','#8a5230','#6b3b21'));risca(g,'M-1.3 1.7L1.4 1.7M-1.25 2.7L1.3 2.7','#e0b06a',.18);
  // mão fechada, dedos compridos
  g.fillStyle=PELE.lado;g.beginPath();g.ellipse(0,4.35,1.45,1.3,0,0,TAU);g.fill();for(let i=0;i<4;i++){g.fillStyle=i%2?PELE.lado:'#d8b074';g.beginPath();g.ellipse(1.05-i*.12,3.75+i*.52,.78,.36,.12,0,TAU);g.fill()}},{bojo:1.15,escama:1.3,brilho:.12});
 CAL.maoAberta=peca(8,10,4,1.6,g=>{pele(g,'M-.95-.6C-.4-1.1 .6-1.1 .95-.5C1.2 1 1.1 2.6 1.05 3.4L-1.05 3.4C-1.2 2.2-1.3 .6-.95-.6Z',-1.2,1.2);enche(g,'M-1.4 1.1L1.45 1.1L1.3 3.3L-1.25 3.3Z',grad(g,-1.4,0,1.4,0,'#5b301b','#8a5230','#6b3b21'));g.lineCap='round';for(const[a,l]of[[-.85,2.1],[-.3,2.8],[.25,2.8],[.8,2.3],[1.5,1.7]]){g.strokeStyle=PELE.lado;g.lineWidth=.72;g.beginPath();g.moveTo(0,4);g.lineTo(Math.sin(a)*l,4+Math.cos(a)*l);g.stroke();g.fillStyle='#dcb87c';g.beginPath();g.arc(Math.sin(a)*l,4+Math.cos(a)*l,.5,0,TAU);g.fill()}g.fillStyle=PELE.lado;g.beginPath();g.arc(0,4,1.15,0,TAU);g.fill()},{bojo:1,brilho:.12});
 CAL.garra=peca(6,5,2,2.5,g=>{for(let i=0;i<3;i++)enche(g,`M0 ${-1.2+i*.95}C1.2 ${-1.6+i*.95} 2.4 ${-1.3+i*.95} 3.2 ${-.4+i*.95}C2.2 ${-.7+i*.95} 1 ${-.6+i*.95} 0 ${-.5+i*.95}Z`,'#f3cf62')},{bojo:.5,brilho:.9,tinta:.35});
 // ombreira de papelão dobrado
 CAL.ombreira=peca(8,6,4,2.4,g=>{enche(g,'M-2.5 1.5C-2.7-.6-1.4-1.7 .2-1.7C1.8-1.7 2.7-.4 2.6 1.2C1 2-1 2.2-2.5 1.5Z','#dcbf8c');risca(g,'M-2.3 .5C-.8 1.1 1 1 2.5 .3','#b72d22',.7);risca(g,'M-1.8-.7C-.6-.3 .8-.4 1.9-.9','rgba(120,80,40,.6)',.2);g.fillStyle='#5b301b';g.beginPath();g.arc(.1,-.8,.34,0,TAU);g.fill()},{bojo:1.3,brilho:.14});
 CAL.coxa=peca(8,9,4,2.2,g=>{pele(g,'M-1.9-.8C-1.2-2 1.4-2 2-.6C2.2 1.4 1.5 3.4 1.1 4.6C.5 5.4-.6 5.4-1.1 4.6C-1.8 3.2-2.4 1.2-1.9-.8Z',-2,2);risca(g,'M-.8-.6C-1 1-.8 2.8-.5 4.4',PELE.risca,.55);enche(g,'M1.2-.9C2 .4 1.6 2.6 1 4.4C1.6 3 2.4 1.2 1.9-.6Z',PELE.barriga)},{bojo:1.8,escama:1.2,brilho:.12});
 CAL.canela=peca(7,8,3.5,1.6,g=>{pele(g,'M-1.05-.5C-.5-1.2 .7-1.2 1.1-.4C1.3 1.4 1 3 .8 4.6L-.8 4.6C-1 3-1.4 1.2-1.05-.5Z',-1.2,1.2);enche(g,'M-1.45 .4L1.5 .4L1.15 3.9L-1.15 3.9Z',grad(g,-1.4,0,1.4,0,'#6b3b21','#9a6038','#744226'));for(let i=0;i<4;i++)risca(g,`M-1.25 ${.9+i*.75}L1.25 ${1.3+i*.75}M1.25 ${.9+i*.75}L-1.25 ${1.3+i*.75}`,'#e6bd78',.15)},{bojo:1.2,brilho:.14});
 // alpercata com dedos compridos de lagarto
 CAL.pe=peca(11,5.4,3.2,2.8,g=>{enche(g,'M-1.9 .5C-2-.6-1-1.3 .1-1.3C2-1.3 3.2-.5 5.4 .2C6.4 .5 6.6 1.1 6 1.3L-1.5 1.3C-1.9 1.2-1.9 .9-1.9 .5Z',grad(g,0,-1.3,0,1.3,PELE.lado,'#e0bf85'));risca(g,'M2.4 .1C3.6 .3 4.8 .5 5.9 .9M2 .7C3.4 .8 4.4 .9 5.6 1.1','rgba(87,54,32,.6)',.22);for(const[x,y]of[[6.3,.95],[5.7,.4]])enche(g,`M${x-.4} ${y-.25}C${x+.3} ${y-.3} ${x+.9} ${y} ${x+1} ${y+.4}C${x+.5} ${y+.35} ${x} ${y+.3} ${x-.4} ${y+.2}Z`,'#3a2417');enche(g,'M-2.1 1L6.2 1.05C6.3 1.5 6 1.75 5.6 1.75L-1.7 1.7C-2.1 1.6-2.2 1.3-2.1 1Z','#4a2616');risca(g,'M-.9-.9C.2-.2 .4 .4 .3 1.1M2.2-.7C1.5-.2 1.2 .5 1.3 1.1','#7a4527',.62)},{bojo:1.1,brilho:.14});
 // bornal bordado
 CAL.bornal=peca(8,9,4,1.6,g=>{enche(g,'M-2.5-.3L2.4-.5L2.7 4.4C1.4 5.3-1.4 5.4-2.7 4.6Z','#2d5f8a');risca(g,'M-2.3 .1L2.2-.1L2.5 4.2C1.2 4.9-1.2 5-2.4 4.3Z','#f0b83c',.34);g.save();g.translate(0,2.6);for(let i=0;i<6;i++){g.rotate(TAU/6);g.fillStyle=i&1?'#f7ead0':'#d3402e';g.beginPath();g.ellipse(0,-1,.42,.78,0,0,TAU);g.fill()}g.fillStyle='#f0b83c';g.beginPath();g.arc(0,0,.5,0,TAU);g.fill();g.restore();risca(g,'M-2.5 .6L2.4 .4','#1d3f5e',.3)},{bojo:1.4,brilho:.08});
}
function pintaLenco(nome,[f,a,b]){
 const pano=g=>{const r=sorte(5);for(let i=0;i<15;i++){const x=-5+r()*11,y=-2.6+r()*5.4,s=.34+r()*.2;g.fillStyle=i%3?a:b;for(let j=0;j<5;j++){g.beginPath();g.arc(x+Math.cos(j/5*TAU)*s,y+Math.sin(j/5*TAU)*s,s*.62,0,TAU);g.fill()}g.fillStyle=i%3?b:a;g.beginPath();g.arc(x,y,s*.5,0,TAU);g.fill()}};
 return peca(15,8.4,7,3.6,g=>{const S='M-5.3-1.4C-3.4-.4 1.8-.4 4.6-1.6C5.8-.6 5.6 1.2 4.4 1.9C3 2.8 1.6 3 .9 4.3C.3 3.2-.8 2.8-2.4 2.6C-4.6 2.2-6-.1-5.3-1.4Z';enche(g,S,f);g.save();g.clip(new Path2D(S));pano(g);g.restore();risca(g,'M-4.6 .2C-2 1.2 1.6 1 4.4-.2','rgba(50,8,10,.4)',.34);risca(g,'M-3 1.7C-1.2 2 .4 1.8 1.6 1.4','rgba(50,8,10,.35)',.3)},{bojo:1.7,brilho:.06});
}
function pintaArmas(){
 const cabo=g=>{enche(g,'M-2.2-1.05L2.4-1.05L2.4 1.05L-2.2 1.05Z','#5b301b');for(let i=0;i<5;i++)risca(g,`M${-2+i*.95} 1L${-1.3+i*.95}-1`,'#a5663a',.36)};
 const madeira=(g,x0,x1,w,c1,c2)=>{g.fillStyle=grad(g,0,-w,0,w,c2,c1,c1,'#b98d55');g.beginPath();g.moveTo(x0,-w);g.lineTo(x1,-w*.94);g.lineTo(x1,w*.94);g.lineTo(x0,w);g.fill();const r=sorte(3);for(let i=0;i<9;i++){g.strokeStyle=r()<.7?'rgba(140,92,44,.4)':'rgba(255,248,222,.5)';g.lineWidth=.13;const y=(r()-.5)*w*1.7,x=x0+r()*(x1-x0)*.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+4+r()*8,y+(r()-.5)*.2);g.stroke()}};
 const cabeca=(c1,c2,br)=>peca(9,6.4,4.5,3.2,g=>{const q=g.createRadialGradient(-.4,-.9,.2,0,0,2.9);q.addColorStop(0,c1);q.addColorStop(1,c2);enche(g,'M-2.6-.95C-1.9-1.9-.6-2.15 .7-2C2.2-1.8 2.9-.9 2.9 0C2.9 .9 2.2 1.8 .7 2C-.6 2.15-1.9 1.9-2.6 .95Z',q)},{bojo:2,brilho:br,duro:26,grao:.35});
 const pau=(queima)=>peca(28,7,5,3.5,g=>{madeira(g,-3,17.6,.95,'#ecd09a','#fbeac0');if(queima){g.fillStyle=grad(g,11,0,17.6,0,'rgba(40,22,16,0)','rgba(40,22,16,.95)');g.fillRect(10.5,-1,7.2,2)}else{g.fillStyle=grad(g,14.6,0,17.6,0,'rgba(196,60,40,0)','rgba(196,50,36,.75)');g.fillRect(14.5,-1,3.2,2)}cabo(g)},{bojo:.8,brilho:.1});
 CAL.fosforo=colar(pau(false),cabeca('#ee4a34','#a51d18',.85),19,0);CAL.fosforoQueimado=colar(pau(true),cabeca('#4a3a36','#171011',.12),18.8,0,0);
 CAL.picole=peca(29,8,5,4,g=>{const S='M-2.6-1.7C-3.8-1.6-3.8 1.6-2.6 1.7L19.6 1.8C22 1.7 22-1.7 19.6-1.8Z';g.save();g.clip(new Path2D(S));madeira(g,-4,23,1.9,'#efd6a4','#fbeac4');g.fillStyle=grad(g,8.6,0,21,0,'rgba(226,70,110,0)','rgba(226,70,110,.55)','rgba(214,44,92,.9)');g.fillRect(8,-2,14,4);g.restore();g.fillStyle='rgba(122,44,30,.85)';g.font='800 1.7px "Work Sans",sans-serif';g.textBaseline='middle';g.fillText('VALE 1',4.4,.1);cabo(g)},{bojo:.75,brilho:.14});
 CAL.espinho=peca(27,7,5,3.5,g=>{enche(g,'M-3-1.25C4-1.2 12-.7 20.4 0C12 .7 4 1.2-3 1.25Z',grad(g,-3,0,20,0,'#7c5a38','#cdb27c','#f4e8c6','#8a3a24'));risca(g,'M1-.4C7-.3 12-.2 17-.05','rgba(255,250,230,.7)',.2);cabo(g)},{bojo:1,brilho:.5});
}
function pintaCalango(){pintaCabeca();pintaChapeus();pintaResto()}
function pintaResto(){
 pintaMembros();pintaArmas();CAL.roupa={};
 for(const[k,t]of Object.entries(TRAJES))CAL.roupa[k]={...pintaCaixa(k,t.caixa,t.gibao),lenco:pintaLenco(k,t.lenco)};
 CAL.cauda=tabelaTubo(COR_CAUDA,7,LB,.25);CAL.cauda.perto=tabelaTubo(amiudaCor(COR_CAUDA,50),20,LB,.25);CAL.cauda.perto.escamas=true;CAL.toco=tabelaTubo(['#b98a50','#c98a6a','#e8a07a']);
}
