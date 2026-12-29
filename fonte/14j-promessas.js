/* ---------- rótulo no peito e promessas na tela: a pedra na cabeça, a vela na mão, as pecinhas de madeira na parede da Capelinha ---------- */
/* o rótulo colado na frente aparece no peito da caixa, acompanhando o corpo. Cada um é pintado uma vez só */
const PEITO_ROT={};
function rotuloNoPeito(g,id,hx,hy,tr){
 const R=GRANDE?16:E*2,k=id+R;let c=PEITO_ROT[k];
 if(!c){c=PEITO_ROT[k]=tela(9*R,12*R);const q=pincel(c);q.scale(R,R);q.translate(4.5,6);q.fillStyle=PRETO;q.beginPath();q.roundRect(-4.1,-5.3,8.2,10.6,.7);q.fill();q.fillStyle=PAPEL_ROT[id]||'#d8c090';q.beginPath();q.roundRect(-3.5,-4.7,7,9.4,.4);q.fill();q.strokeStyle='#160a08';q.lineWidth=.3;q.strokeRect(-2.95,-4.15,5.9,8.3);q.save();q.scale(.255,.255);q.translate(0,-2.6);q.lineCap=q.lineJoin='round';DESENHO_ROT[id]?.(q);q.restore();q.fillStyle='#160a08';q.fillRect(-2.4,2.7,4.8,.75)}
 g.save();g.translate(hx,hy);g.rotate(tr);g.transform(1,.045,0,1,-1.28,-6.2);g.drawImage(c,-4.5,-6,9,12);g.restore();
}
/* prêmio que é mosquinha: brilha verde, para ninguém confundir com tesouro de metal */
const MOSCAS_DE=new Set(['ticao','escondido','sotao']);
/* caixinha com a gaveta entreaberta: o passo que a La Ursa ensina */
function pintaGaveta(g,x,y,k=1){
 g.save();g.translate(x,y);g.scale(k,k);g.rotate(-.1);const r=(X,Y,W,H,c,q=.6)=>{g.fillStyle=c;g.beginPath();g.roundRect(X,Y,W,H,q);g.fill()};
 r(-2,-5.6,15.4,10.8,PRETO,1.2);r(-1,-4.6,13.4,8.8,'#ecd7a8');r(.4,-3.2,10.8,6,'#2a1512');r(8.2,-2.4,2,2.6,'#f6d34a',.3);r(9,-2.4,.8,2.6,'#120808',.2);
 r(-12.4,-6.6,18,12.8,PRETO,1.2);r(-11.4,-5.6,16,10.8,'#f0c645');r(-11.4,3.2,16,2,'#59352a',.2);r(-10.2,-4.5,13.6,6.8,'#b72d22',.3);g.fillStyle='#f0c645';estrela(g,-3.4,-1.1,2.8,8,.5);g.fill();
 g.strokeStyle='#ffd27a';g.lineCap='round';g.lineWidth=1.1;g.beginPath();for(const[a,b]of[[-4,5],[-1,7],[2,5]]){g.moveTo(-15,a);g.lineTo(-15-b,a)}g.stroke();g.restore();
}
/* mão de calango aberta na pedra: andar na parede */
function pintaPalma(g,x,y,k=1){
 g.save();g.translate(x,y+2);g.scale(k,k);g.lineCap=g.lineJoin='round';
 for(const[c,w,z]of[[PRETO,3.6,1.4],['#6fcf8a',2,0]]){g.strokeStyle=g.fillStyle=c;g.lineWidth=w;g.beginPath();for(const a of[-2.75,-2.15,-1.57,-1,-.4]){g.moveTo(0,0);g.lineTo(Math.cos(a)*8.4,Math.sin(a)*8.4)}g.stroke();for(const a of[-2.75,-2.15,-1.57,-1,-.4]){g.beginPath();g.arc(Math.cos(a)*9.2,Math.sin(a)*9.2,1.9+z,0,TAU);g.fill()}g.beginPath();g.ellipse(0,1,4.2+z,4.8+z,0,0,TAU);g.fill()}
 g.fillStyle='rgba(230,255,220,.75)';g.beginPath();g.ellipse(-1.2,-.4,1.6,1,-.5,0,TAU);g.fill();g.fillStyle='#ffc93c';for(const a of[-2.75,-2.15,-1.57,-1,-.4]){g.beginPath();g.arc(Math.cos(a)*9.2-.4,Math.sin(a)*9.2-.4,.8,0,TAU);g.fill()}g.restore();
}
/* ===== pecinhas de madeira: uma para cada promessa paga ===== */
const TALHA={
 pedra:q=>{q('M-4.2-.4C-4.4 3.8-2.2 6.6 0 6.6C2.2 6.6 4.4 3.8 4.2-.4C3-2.4-3-2.4-4.2-.4Z');q('M-4.8-1.8C-5.2-4.6-2.4-6.6 .2-6.4C3.2-6.4 5.2-4.4 4.8-1.8C2.4-.9-2.4-.9-4.8-1.8Z','#a3adae');q.l('M-2.4 1.6L-1.4 1.6M1.4 1.6L2.4 1.6M-1.4 4.2L1.4 4.2')},
 vela:q=>{q('M-4.4 4.8L4.4 4.8L3.4 7L-3.4 7Z','#8a5426');q('M-2-1.6L2-1.6L2.3 5L-2.3 5Z','#ecd2a0');q('M0-1.8C-2.4-3.6-.8-5.4 .1-7C1.3-5.4 2.4-3.4 0-1.8Z','#e8642c');q.l('M-1.2 0L-1 3')},
 jejum:q=>{q('M-2-6.4L2-6.4L1.6-3.8C5-2.6 5.2 3.8 2.6 6.8L-2.6 6.8C-5.2 3.8-5-2.6-1.6-3.8Z');q.l('M-2.6-.6L2.6-.6M-1.7-4.6L1.7-4.6M-1.4 2L0 3.6L1.4 2')},
 mao:q=>{q('M-3 6.8L-3.4 1.8L-5.2 .2C-5.8-1-4.4-2-3.6-1.2L-2.8-.3L-3-4.8C-2.9-5.9-1.6-5.9-1.5-4.8L-1.3-1.7L-1-5.9C-.9-7 .5-7 .5-5.9L.5-1.7L1.2-5.4C1.4-6.4 2.7-6.2 2.6-5.1L2-1.2L3.2-3.8C3.7-4.7 4.9-4.2 4.6-3.2L3 2L2.5 6.8Z');q.l('M-1.6 2.4C-.4 1.2 1 1.4 1.8 2.6')},
 boca:q=>{q('M-6 0C-3.4-3.8-1-2.6 0-1.8C1-2.6 3.4-3.8 6 0C3.2 4.4-3.2 4.4-6 0Z','#c85a42');q.l('M-5 0L5 0');q.l('M-3.4-1.6L-2.8 1.8M-1.2-1.8L-.8 2M1.2-1.8L.8 2M3.4-1.6L2.8 1.8','#f7ead0')},
 descanso:q=>{q('M-2.8-6.4L1.2-6.4L1.3 1.4C3.2 2.2 5.4 3 5.6 5C5.6 6.6 4.2 6.8 3 6.8L-2.8 6.8C-3.8 4-3.2-1-2.8-6.4Z');q.l('M2.2 6.6L2.6 5M3.8 6.6L4 5.2M-2.6-3.6L1-3.6')}
};
function exVoto(g,k,x,y,s=1,a=0){
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.lineCap=g.lineJoin='round';risca(g,'M0-10.4L0-6','#e9d3a2',.8);
 const q=(d,c='#c08448')=>{risca(g,d,PRETO,2.2);enche(g,d,c);g.save();g.clip(new Path2D(d));g.fillStyle='rgba(255,236,196,.34)';g.fillRect(-7,-8,5.4,16);g.fillStyle='rgba(60,24,8,.28)';g.fillRect(2.2,-8,6,16);g.restore()};q.l=(d,c='rgba(50,20,8,.8)')=>risca(g,d,c,.8);TALHA[k](q);g.restore();
}
/* o barbante onde a Beata pendura: fica atrás dela, do lado do altar */
const VARAL_DELA=[{x:12.2,y:11.2},{x:16.8,y:11.4}];
function paredeDeExVotos(g,t){
 const X=SALA.e10.x*T,Y=SALA.e10.y*T,[a,b]=VARAL_DELA.map(q=>[X+q.x*T,Y+q.y*T]),l=[...dons],n=6,em_=u=>[mistura(a[0],b[0],u),mistura(a[1],b[1],u)+Math.sin(u*Math.PI)*6];if(!l.length)return;
 g.lineCap='round';for(const[c,w]of[[PRETO,1.8],['#d8b98a',.8]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<=16;i++)g[i?'lineTo':'moveTo'](...em_(i/16));g.stroke()}for(const q of[a,b]){g.fillStyle=PRETO;g.beginPath();g.arc(q[0],q[1],1.5,0,TAU);g.fill()}
 l.forEach((k,i)=>{const[x,y]=em_((i+.75)/(n+.5));exVoto(g,k,x,y+9.4,.86,MOLE?0:Math.sin(t*.03+i*1.3)*.07)});
}
/* ===== o que ele carrega ===== */
const pedraNaCabeca=(g,f,x,y,a)=>{g.save();g.translate(x,y);g.rotate(a*.5);if(!f){g.fillStyle=PRETO;g.beginPath();g.ellipse(0,-3.4,8.4,5.6,0,0,TAU);g.fill()}else{enche(g,'M-7.4-1.8C-8.2-6-4-8.6 .4-8.2C5-8 8-5.4 7.4-2C6 1.2-6 1.4-7.4-1.8Z','#8f9a9c');enche(g,'M-6-4.4C-4.6-7.2-1-7.8 1.6-7.2C-.6-5.4-3.4-4.2-6-4.4Z','#c4cdce');risca(g,'M1-2.4L3.4-3.8L5.4-3M-3.6-.6L-1.4-1.8','rgba(30,30,36,.6)',.6)}g.restore()};
const velaNaMao=(g,f,x,y)=>{const u=promessa?.vela>0?promessa.vela/TEMPO_VELA:0,h=2.4+6*u;if(!f){g.fillStyle=PRETO;g.beginPath();g.roundRect(x-2,y-h-.8,4,h+3,.8);g.fill();return}g.fillStyle='#f4e8cc';g.beginPath();g.roundRect(x-1.2,y-h,2.4,h+1.4,.4);g.fill();chama(g,x,y-h,2.6+Math.min(1,u*3)*1.2,quadro)};
const levandoPedra=()=>promessa?.k==='pedra'&&promessa.leva,comVela=()=>promessa?.k==='vela'&&promessa.vela>0,luzDaVela=()=>comVela()?46+44*promessa.vela/TEMPO_VELA:0;
/* a conta que o canto da tela mostra ao lado do nome da promessa */
const contaDaJura=()=>comVela()?Math.ceil(promessa.vela/60)+' s':promessa?.k==='boca'&&promessa.salas?.size?promessa.salas.size+' de 7':'';
/* no cruzeiro: um laço no meio para a promessa da vez, e uma fita nova no travessão para cada uma já paga */
const COR_JURA={pedra:'#7f98a8',vela:'#f0c645',jejum:'#3a86c8',mao:'#e08a3a',boca:'#d3402e',descanso:'#4fa56a'};
function lacoDaVez(g,x,y,cor,t){
 const v=MOLE?0:Math.sin(t*.035)*1.6,w=MOLE?0:Math.sin(t*.035+1)*1.8,pontas=[`M${x} ${y}C${x-2} ${y+7} ${x-6+v*.5} ${y+12} ${x-5+v} ${y+21}`,`M${x} ${y}C${x+2} ${y+8} ${x+5+w*.5} ${y+14} ${x+3.4+w} ${y+24}`],alcas=[-1,1].map(s=>`M${x} ${y}C${x+s*4} ${y-6} ${x+s*10} ${y-5.4} ${x+s*9} ${y-.6}C${x+s*8.4} ${y+3} ${x+s*3} ${y+2.4} ${x} ${y}Z`);
 g.lineCap='butt';g.lineJoin='round';for(const d of pontas)risca(g,d,PRETO,4.2);for(const d of alcas)risca(g,d,PRETO,2);
 for(const d of pontas){risca(g,d,cor,2.8);risca(g,d,'rgba(255,246,220,.55)',.6)}for(const d of alcas){enche(g,d,cor);risca(g,d,'rgba(20,8,6,.35)',.5)}
 for(const[c,r]of[[PRETO,2.6],[cor,1.8]]){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
}
function fitasPagas(g,x,y,t){let i=0;g.lineCap='butt';for(const k of dons){const o=[-18,14,-12.5,19,-7,8.5][i],h=19+i*5%7,v=MOLE?0:Math.sin(t*.028+i*1.7)*1.7,d=`M${x+o} ${y}C${x+o+.8} ${y+h*.35} ${x+o-1+v} ${y+h*.7} ${x+o+v*1.3} ${y+h}`;risca(g,d,'rgba(24,10,8,.45)',3);risca(g,d,COR_JURA[k],2.2);i++}}
/* o que elas deixam no mundo: o monte de pedras na Boca da gruta, as fitas no cruzeiro, as pecinhas na Capelinha */
function desenhaPromessas(g,r,t){
 if(r.id==='e10')paredeDeExVotos(g,t);
 if(r.id==='g'){const q=promessa?.k==='pedra'&&!promessa.leva,x=PEDRAS.x,y=PEDRAS.y;if(q){g.globalCompositeOperation='lighter';clareia(g,'#ffd98a',x,y-9,30,.5+.14*Math.sin(t*.07));g.globalCompositeOperation='source-over'}
  for(const[a,b,s]of q?[[-9,-2.6,.8],[8,-2.4,.76],[0,-3,1],[-.6,-9.6,.82]]:[[-9,-2.6,.8],[8,-2.4,.76],[0,-3,1]])for(const f of[0,1]){g.save();g.translate(x+a,y+b+3);g.scale(s,s);pedraNaCabeca(g,f,0,0,0);g.restore()}
  if(q&&t%90<10)brilhoOuro(g,x+3,y-13,Math.sin(t%90/10*Math.PI)*1.4)}
 if(r.id==='a4'){fitasPagas(g,CRUZ.x+1,CRUZ.y-51,t);if(promessa)lacoDaVez(g,CRUZ.x+1.4,CRUZ.y-50,COR_JURA[promessa.k],t)}
}
function luzDasPromessas(m,r,ox,oy){if(r.id==='g'&&promessa?.k==='pedra'&&!promessa.leva)clareia(m,'#ffe0b0',PEDRAS.x-ox,PEDRAS.y-oy-8,54,.8);if(r.id==='e10'&&dons.size)clareia(m,'#ffe0b0',(VARAL_DELA[0].x+VARAL_DELA[1].x)/2*T,VARAL_DELA[0].y*T+10,64,.55)}
