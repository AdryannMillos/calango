/* ---------- a Onça-Pintada: chefe do Salão, pintada na pedra e viva quando quer ---------- */
const ON={alto:'#9c5217',lado:'#cf7c29',claro:'#e79f48',barriga:'#f6e6c4',tinta:'#35120e',miolo:'#a3501c',risco:'#8e2f1c',giz:'#f3e6cc'};
const COR_ONCA=[0,0,2,0,1,2,0,1,3,1,1,3,1,3,1,3,3,3].map(i=>[ON.lado,ON.claro,'#9a541c','#2a0f0d'][i]);
/* roseta: anel quebrado com miolo mais escuro e, às vezes, um pingo no meio */
function roseta(g,x,y,r,s){
 const q=sorte(s*97+3),n=3+(q()*2|0),a0=q()*TAU;g.fillStyle='rgba(150,70,22,.6)';g.beginPath();g.ellipse(x,y,r,r*.88,q(),0,TAU);g.fill();
 g.strokeStyle=ON.tinta;g.lineCap='round';for(let i=0;i<n;i++){g.lineWidth=r*(.46+q()*.24);g.beginPath();g.ellipse(x,y,r,r*.88,0,a0+i/n*TAU+.26,a0+(i+1)/n*TAU-.3);g.stroke()}
 if(q()<.62){g.fillStyle=ON.tinta;g.beginPath();g.arc(x+(q()-.5)*r*.6,y+(q()-.5)*r*.6,r*.27,0,TAU);g.fill()}
}
const pinta=(g,x,y,a,b,gira)=>{g.fillStyle=ON.tinta;g.beginPath();g.ellipse(x,y,a,b,gira||0,0,TAU);g.fill()};
/* espiral de tinta vermelha, como nas pinturas da pedra */
const espiral=(g,x,y,r,voltas,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();for(let i=0;i<=40;i++){const u=i/40,a=u*voltas*TAU;g.lineTo(x+Math.cos(a)*r*u,y+Math.sin(a)*r*u)}g.stroke()};
/* a mão de quem pintou */
function maoDeGiz(g,x,y,s,gira,c){g.save();g.translate(x,y);g.rotate(gira);g.scale(s,s);g.fillStyle=c;g.beginPath();g.ellipse(0,1,1.9,2.1,0,0,TAU);g.fill();for(let i=-1.5;i<=1.5;i++){g.save();g.rotate(i*.3);g.beginPath();g.ellipse(0,-2.5,.55,1.9,0,0,TAU);g.fill();g.restore()}g.save();g.rotate(-1.25);g.beginPath();g.ellipse(0,-2.1,.55,1.5,0,0,TAU);g.fill();g.restore();g.restore()}

const ONCA_TRONCO='M-27.4-2.6C-28.2-8-23.4-11-17-10.6C-10-10.1-6-8.6 0-8.8C6-9 9.6-11.8 15.4-12.2C20-12.6 23.4-14.4 27-14.6C31.4-14.6 33.8-10.8 33.2-6.4C32.6-2 30-.2 27.6 3.4C25.4 8.6 18 12 10 11.4C2 10.8-6 9.4-13 6.4C-18 5.4-22 6-25.4 4C-27.8 2.4-27.2 0-27.4-2.6Z';
const ONCA_CABECA='M-6.6 4.8C-9.4 .4-8.8-6.2-4.8-8.8C-1.6-10.8 3.2-10.8 6.4-8.9C8.8-7.5 10.6-6.2 12.8-5.5C15.4-4.8 17.2-3.8 17.2-1.9C17.2 .4 16 1.8 14.3 2.6C11.8 3.8 8.6 3.9 6.2 4.8C3.4 7.8-2.6 8.8-6.6 4.8Z';
function pintaOnca(){
 const pelo=(g,n,x0,y0,w,h,sem)=>{const r=sorte(sem);for(let i=0;i<n;i++){const x=x0+r()*w,y=y0+r()*h;risca(g,`M${x} ${y}q-1-.1-1.9 .35`,r()<.5?'rgba(255,226,160,.22)':'rgba(80,34,10,.2)',.2)}};
 BI.onTronco=peca(68,34,32,20,g=>{
  const S=new Path2D(ONCA_TRONCO);g.save();g.clip(S);g.fillStyle=grad(g,0,-15,0,10,ON.alto,ON.lado,ON.claro,ON.barriga);g.fillRect(-32,-20,68,34);
  // peito e garganta claros
  {const q=g.createRadialGradient(30,2,0,30,2,13);q.addColorStop(0,ON.barriga);q.addColorStop(1,'rgba(246,230,196,0)');g.fillStyle=q;g.fillRect(14,-14,22,28)}
  pelo(g,240,-28,-14,62,22,5);
  // lombo: pintas compridas em fila
  for(let i=0;i<13;i++){const x=-23.6+i*3.9,y=-9.6+(i>9?-(i-9)*.95:i>4&&i<8?1.1:0);pinta(g,x,y+(i&1?.5:0),1.6,.66,i>9?-.25:-.04)}
  for(const[x,y,r,s]of[[-22,-5,2.1,1],[-14.6,-5.4,2.3,2],[-7.6,-4.2,2.4,3],[-.6,-4.6,2.4,4],[6.4,-4.8,2.4,5],[-18.2,.8,2,7],[-11,1.4,2.2,8],[-4,2,2.3,9],[3,1.8,2.3,10],[9.4,2.4,2.2,11],[14.6,-7,2.2,12],[21.4,-8.8,2.1,13],[27,-9.6,1.9,14],[15.4,3.6,2,15],[22,-2.8,2,16]])roseta(g,x,y,r,s);
  for(const[x,y]of[[-14.6,5],[-8,6.4],[-1.6,7.4],[4.4,7.6],[10.4,8.4],[16.4,8.2],[21.4,5.4],[26,1.2],[29.6,-4],[20,1.6],[-24.4,.6]])pinta(g,x,y,1.15,.8,.3);
  g.restore();
 },{bojo:7.2,brilho:.12,grao:.2,relevo:g=>{risca(g,'M10-9C12.5-4 12 2 9.4 8','#a4a4a4',2.6);risca(g,'M-12-9C-9.4-5-9.6 0-13 5','#a0a0a0',2.4)}});
 BI.onCabeca=peca(30,24,10.5,14,g=>{
  const S=new Path2D(ONCA_CABECA);
  // orelha de cá, curta e redonda
  enche(g,'M-6-6.6C-7.4-10.2-5.2-13-2.2-12.6C.2-12.2 1.4-10 .9-7.4Z',ON.lado);enche(g,'M-5-7.6C-5.6-10-4-11.7-2.2-11.4C-.8-11-.1-9.6-.4-8Z','#5a2417');
  g.save();g.clip(S);g.fillStyle=grad(g,0,-10.6,0,7.6,ON.alto,ON.lado,ON.claro,ON.barriga);g.fillRect(-12,-14,32,26);
  // focinho, sobrancelha e queixada claros
  enche(g,'M9.6-3C12.4-4.4 16.6-4 18-2.4L18 4L7 5.6C6.4 1.6 7.4-1.6 9.6-3Z',ON.barriga);enche(g,'M4.4-6.9C5.8-7.4 7.8-7 8.8-5.9C7.6-6.2 5.8-6.2 4.6-5.8Z','rgba(246,230,196,.8)');enche(g,'M-2 4C1 3 4 3.4 7 4.4L2 10L-6 9Z',ON.barriga);
  pelo(g,46,-8,-6,16,12,9);
  for(const[x,y,a,b,r]of[[-.6,-8.8,1,.55,.1],[2,-9.2,.9,.5,.2],[4.4,-8.6,.8,.45,.4],[-3.6,-6.6,1.1,.7,-.4],[-1,-6.4,.9,.6,.2],[1.2,-7,.8,.5,.3],[-5.6,-3.4,1.2,.8,1.2],[-3-.4,-2.6,1,.75,.6],[-.8,-3.4,.95,.7,.3],[-5,.4,1.2,.75,1.1],[-2.4,.6,1.1,.75,.4],[.4,-.4,1,.6,.2],[-3.2,3.6,1.1,.7,.5],[.2,3,1,.6,.2],[3,1.6,.9,.55,.2]])pinta(g,x,y,a,b,r);
  // risco do canto do olho até o focinho, boca e furinhos do bigode
  risca(g,'M8.4-3.6C9.6-2.8 10-1.8 10.4-.6',ON.tinta,.62);risca(g,'M15.6 .9C13.4 2.2 10.6 1.8 7.4 3.2C6.6 3.5 5.8 3.4 5 2.8',ON.tinta,.75);
  for(const[x,y]of[[11.8,-.9],[13.2,-.4],[12.4,.6],[10.8,.4],[13.9,.7]])pinta(g,x,y,.26,.26);g.restore();
  enche(g,'M14.6-4.6C16.2-5 17.8-4 17.7-2.6C17.2-1.6 15.8-1.5 14.9-2.5C14.3-3.2 14.1-4.2 14.6-4.6Z','#54201c');enche(g,'M15-4.2C15.8-4.5 16.6-4.2 16.8-3.8C16.2-3.9 15.6-3.9 15.1-3.6Z','rgba(255,214,196,.6)');
 },{bojo:5.2,brilho:.2,grao:.16,relevo:g=>{g.fillStyle='#a8a8a8';g.beginPath();g.ellipse(12.4,-.6,4.2,3,.1,0,TAU);g.fill();risca(g,'M2-7C4.6-7.4 7.4-7 9.6-5','#b0b0b0',1);risca(g,'M15.6 .9C13.4 2.2 10.6 1.8 7.4 3.2','#303030',.6)}});
 BI.onOrelha=peca(10,9,4.6,6.8,g=>{enche(g,'M-3.4 .6C-4.4-3-2.4-5.6 .4-5.2C2.8-4.8 4-2.4 3.2 .6Z','#a8641f');enche(g,'M-2.2 .2C-2.8-2.4-1.2-4.2 .4-3.9C1.8-3.6 2.6-1.8 2.1 .2Z','#45190f')},{bojo:1.6,brilho:.1});
 // queixo com o céu da boca por trás: fechado, some atrás da cabeça; aberto, aparece
 BI.onQueixo=peca(20,18,5.5,10.6,g=>{
  enche(g,'M-3.4-9.4C3-9.4 8-6 11-1L9.4 .8L-3.4 1.2Z','#4a0f0f');enche(g,'M-1.6-1C1.6-3.6 6-3 9-.8C7 1 2 1.4-1.4 .8Z','#d2606a');risca(g,'M0-.6C3-2 6-1.8 8-.9','rgba(120,30,40,.6)',.4);
  enche(g,'M-3.4-1C0-.2 5.8 0 10.8-1.1C12 .7 10.8 3.2 8 4C4 5-.8 4.6-3.6 2.6C-4.4 1.3-4.2-.4-3.4-1Z',ON.barriga);for(const[x,y]of[[1.2,2],[4.6,2.6],[-1.6,1.4],[7.4,2.2]])pinta(g,x,y,.7,.42,.1);
  enche(g,'M8-.7C8.3-3 8.9-4.4 9.8-5.2C10.3-3.8 10.3-2 9.9-.6Z','#fffaf0');for(let i=0;i<4;i++)enche(g,`M${1.4+i*1.6}-.3l.6-1.5l.7 1.5Z`,'#f4ead6');
 },{bojo:2.4,brilho:.16});
 BI.onDentes=peca(11,8,5,1.6,g=>{enche(g,'M2-1C2.1 2 2.8 4.6 3.8 5.6C4.7 3.8 5 1.2 4.9-1Z','#fffaf0');for(let i=0;i<4;i++)enche(g,`M${-3.4+i*1.3}-.9l.5 1.5l.6-1.5Z`,'#f4ead6')},{bojo:.7,brilho:.5,tinta:.4});
 // olhos: aberto, bravo, fechado e zonzo
 const olho=f=>peca(8,7,4,3.5,f,{bojo:1.3,brilho:.6,duro:34,tinta:.5,grao:0}),iris=g=>{enche(g,'M-2.9 .3C-1.6-2.1 1.4-2.2 3 .1C1.6 1.6-1.4 1.8-2.9 .3Z',ON.tinta);const q=g.createRadialGradient(.2,-.1,.1,.1,-.1,1.7);q.addColorStop(0,'#fff0a0');q.addColorStop(.6,'#ffc02e');q.addColorStop(1,'#c4640c');g.fillStyle=q;g.beginPath();g.ellipse(.1,-.1,1.95,1.35,0,0,TAU);g.fill();g.fillStyle='#120707';g.beginPath();g.ellipse(.35,-.1,.55,.95,0,0,TAU);g.fill();g.fillStyle='#fffdf0';g.beginPath();g.arc(-.25,-.6,.32,0,TAU);g.fill()};
 BI.onOlho=[olho(iris),olho(g=>{iris(g);enche(g,'M-3.2-1.4C-1.4-2.6 2-2 3.4 .2C1.4-.7-.8-1-3 .1Z',ON.alto);risca(g,'M-3 .1C-.8-1 1.4-.7 3.3 .2',ON.tinta,.6)}),olho(g=>{enche(g,'M-2.8 0C-1.6-1.8 1.6-1.8 2.9 0C1.4 1.3-1.4 1.3-2.8 0Z',ON.lado);risca(g,'M-2.7-.1C-1.2 1.2 1.4 1.2 2.8-.2',ON.tinta,.7)}),olho(g=>{enche(g,'M-2.9 0C-1.6-2.2 1.6-2.2 3 0C1.6 2-1.6 2-2.9 0Z','#fff3cf');espiral(g,0,0,1.8,2,ON.tinta,.42)})];
 // pernas: a de cá e a de lá, que é a mesma na sombra
 const pernas=lon=>{
  const c=lon?{alto:'#7c4214',lado:'#9c6220',claro:'#ad7430',barriga:'#b99a70'}:ON,op=b=>({bojo:b,brilho:lon?.05:.12,grao:.18}),n=lon?'L':'P',m=(g,x,y,a,b,r)=>pinta(g,x,y,a,b,r);
  BI['onBraco'+n]=peca(20,27,10,9.5,g=>{const S='M-7-4.4C-3-8.6 5.4-7.8 7.2-2.4C8 3 5 8 4 13.2C2.8 15.6-2.2 15.4-3.2 13C-3.8 8-9 1.6-7-4.4Z';enche(g,S,grad(g,-6,0,7,0,c.lado,c.claro,c.lado));g.save();g.clip(new Path2D(S));for(const[x,y,a,b,r]of[[-5.2,2.4,1.3,.9,.4],[5.2,1.6,1.2,.9,.2],[3.8,5.6,1.4,.9,.1],[-1.6,7.4,1.3,.9,.2],[-4.4,-3.6,1.2,.9,.6],[2,10.4,1.3,.8,0],[-1.8,11.4,1.1,.7,0],[4.8,-3.4,1.2,.9,.4]])m(g,x,y,a,b,r);if(!lon)espiral(g,0,0,4.1,2.2,ON.risco,1.15);g.restore()},op(4));
  BI['onAnte'+n]=peca(12,20,6,5,g=>{const S='M-3.8-2C-1.4-4 3-3.6 4-1C4.2 3 3.3 7.4 3 11.4C2 13-2 13-2.9 11.4C-3.3 7.4-4.6 .4-3.8-2Z';enche(g,S,grad(g,-3.6,0,3.8,0,c.lado,c.claro,c.claro));g.save();g.clip(new Path2D(S));for(const[x,y,a,b,r]of[[-2.2,.4,1.2,.7,.1],[1.8,2,1.3,.7,-.1],[-1.6,4.2,1.3,.65,.1],[1.6,6,1.2,.62,0],[-1.2,8,1.2,.6,0],[1.4,9.8,1.1,.55,0]])m(g,x,y,a,b,r);g.restore()},op(2.6));
  const pata=garra=>peca(18,12,5.5,5,g=>{if(garra)for(let i=0;i<4;i++)enche(g,`M${5.6+i*.8} ${.2+i*.85}C${8+i*.9} ${-.6+i*.9} ${10.2+i*.5} ${.6+i*.9} ${10.8+i*.3} ${3+i*.8}C${9.6+i*.4} ${2.2+i*.7} ${7.6+i*.5} ${2+i*.6} ${5.8+i*.6} ${1.8+i*.5}Z`,ON.giz);
   enche(g,'M-3.4-2.4C-1.6-3.8 2.2-3.4 3.8-1.4C6.2-.8 8.8 .8 9.2 2.6C9.4 4 8.4 4.7 7 4.7L-2.6 4.7C-4.2 4.6-4.4-.6-3.4-2.4Z',grad(g,0,-3,0,4.6,c.claro,c.lado,c.claro));risca(g,'M4.4 4.4C4.2 3 4.6 2 5.6 1.2M6.8 4.4C6.6 3.2 7 2.4 7.8 1.9','rgba(60,22,14,.75)',.5);m(g,-.6,0,1,.6,.2);m(g,2.2,1,.9,.5,.3)},op(2.4));
  BI['onPata'+n]=pata(0);BI['onGarra'+n]=pata(1);
  BI['onCoxa'+n]=peca(24,30,12,12,g=>{const S='M-9-5C-6-11.4 5.6-11.4 9-5.6C11.8 0 8.4 6 6 12.4C4.4 15.6-1.8 15.4-3.2 12.6C-4 7-12 2-9-5Z';enche(g,S,grad(g,-8,-8,8,8,c.alto,c.lado,c.claro));g.save();g.clip(new Path2D(S));if(!lon){roseta(g,-6,-5.4,2.1,31);roseta(g,5.6,-6.4,2.1,32);roseta(g,6,3.4,2,33);maoDeGiz(g,-.8,-.6,1.42,-.35,ON.giz)}for(const[x,y,a,b,r]of[[-5,3.4,1.3,.9,.5],[1,7.6,1.3,.8,.2],[3,11.4,1.2,.7,0],[-1.2,10.8,1.1,.7,0],...(lon?[[-4,-4,1.6,1.1,.2],[3,-5,1.6,1.1,0],[4,1,1.5,1,.2],[-1,1,1.5,1,0]]:[])])m(g,x,y,a,b,r);g.restore()},op(4.6));
  BI['onCanela'+n]=peca(13,20,6.5,5.5,g=>{const S='M-4.6-2.6C-1.8-5 4-4.4 4.6-1.2C4.4 3 2.7 7.4 2.4 11C1.4 12.6-1.9 12.6-2.6 11C-3.2 6-5.6 .2-4.6-2.6Z';enche(g,S,grad(g,-4,0,4,0,c.lado,c.claro));g.save();g.clip(new Path2D(S));for(const[x,y,a,b,r]of[[-2.2,.2,1.3,.75,.2],[1.8,1.8,1.2,.7,0],[-1.2,4,1.2,.65,.1],[1.2,6,1.1,.6,0],[-.8,8.4,1.1,.55,0]])m(g,x,y,a,b,r);g.restore()},op(2.8));
  BI['onPe'+n]=peca(9,15,4.5,3.6,g=>{enche(g,'M-2.7-1.8C-1.2-3.2 2.2-3 2.9-1C2.9 2.4 2.6 6 2.8 8.6C1.6 10.2-1.8 10.2-2.7 8.6C-2.9 5-3.4-.2-2.7-1.8Z',grad(g,-2.6,0,2.8,0,c.lado,c.claro));m(g,-.6,1.2,1.2,.55,.1);m(g,.6,4,1.1,.5,0);m(g,-.4,6.6,1.1,.5,0)},op(2));
 };
 pernas(1);pernas(0);
 BI.caudaOnca=tabelaTubo(COR_ONCA,7,LB);BI.caudaOncaT=null;
}

/* ---------- poses. origem: no chão, embaixo do meio do corpo; x para a frente ----------
   h* quadril/tronco, c* cabeça, p1/p2 patas da frente (cá/lá), q1/q2 de trás, r* cauda */
const PO={hx:0,hy:0,tr:0,sx:1,ca:0,cx:0,cy:0,bo:0,or:0,p1x:18,p1y:0,p1a:0,p2x:24,p2y:0,p2a:0,q1x:-20,q1y:0,q1a:0,q1l:.5,q2x:-14,q2y:0,q2a:0,q2l:.5,ga:0,ra:Math.PI+.35,rc:-.13,ro:1};
function poseOnca(e,u,o={}){
 const s=Math.sin,P=q=>({...PO,...q}),f=o.fase||0;
 if(e==='ronda'){const n=(d,x)=>{const v=passada(f+d,7.4,4.6);return[x+v.x,v.y,v.a*.7]},[a,b,c]=n(Math.PI*.5,20),[d,g,h]=n(Math.PI*1.5,20),[i,j,k]=n(0,-18),[l,m,q]=n(Math.PI,-18);return P({hy:1.4+s(f*2)*.5,tr:.03+s(f*2+.8)*.018,ca:.1+s(f*2)*.03,cx:2,cy:5.6+s(f*2+.5)*.5,or:.35,p1x:a,p1y:b,p1a:c,p2x:d,p2y:g,p2a:h,q1x:i,q1y:j,q1a:k,q2x:l,q2y:m,q2a:q,ra:Math.PI+.5,rc:-.15,ro:1.2})}
 if(e==='agacha'){const t=s(u*.9);return P({hx:-3,hy:10+s(u*.35)*.4,tr:.05,ca:-.02,cx:3.4,cy:4,or:1,p1x:20,p2x:27,q1x:-15,q1l:.95,q2x:-9,q2l:.95,ra:Math.PI+.18+t*.1,rc:-.07,ro:2.4,bo:.16})}
 if(e==='salta'){const v=trava((o.vy||0)/7,-1,1),k=(v+1)/2;return P({hy:-1,tr:mistura(-.46,.42,k),sx:mistura(1.1,1.03,k),ca:mistura(.24,-.24,k),cx:2.4,bo:.8,or:1,ga:1,p1x:mistura(47,43,k),p1y:mistura(-33,-6,k),p1a:mistura(-.55,.4,k),p2x:mistura(51,46,k),p2y:mistura(-39,-9,k),p2a:mistura(-.6,.3,k),q1x:mistura(-43,-27,k),q1y:mistura(0,-25,k),q1a:mistura(1.25,.7,k),q1l:mistura(-.95,.2,k),q2x:mistura(-38,-22,k),q2y:mistura(4,-22,k),q2a:mistura(1.2,.7,k),q2l:mistura(-.8,.2,k),ra:Math.PI+mistura(-.2,.6,k),rc:.02,ro:.8})}
 if(e==='aterra'){const k=1-suave(0,30,u);return P({hx:2*k,hy:2+9*k,tr:.17*k+.02,ca:-.12*k,cy:3+3*k,or:.6,p1x:23,p2x:29,q1x:-15,q1l:.5+.4*k,q2x:-10,q2l:.5+.4*k,bo:.2+.12*s(u*.3),ra:Math.PI-.5*k+.3,rc:.05*k-.1,ro:1.4})}
 if(e==='ergue'){const k=suave(0,14,u),t=s(u*1.1)*.4*k;return P({hx:-4.6*k,hy:2.6*k,tr:-.13*k,ca:.05*k,cx:-1,cy:2*k,or:k,bo:.5*k,ga:k,p1x:mistura(18,27,k)+t,p1y:-47*k,p1a:-1.05*k,p2x:21,q1x:-21,q1l:.7,q2x:-14,q2l:.7,ra:Math.PI+.1,rc:-.1,ro:1.6})}
 if(e==='patada'){const k=suave(0,5,u),v=suave(9,17,u),a=mistura(-1.2,.62,k);return P({hx:mistura(-4.6,9,k)*(1-v*.6),hy:mistura(2.6,3.6,k),tr:mistura(-.13,.13,k)*(1-v),ca:mistura(.05,-.06,k),cx:2*k,cy:2.4,or:1,bo:mistura(.5,.95,k)*(1-v*.7),ga:1-v,p1x:mistura(24+Math.cos(a)*24,24,v),p1y:mistura(-22+Math.sin(a)*24,0,v),p1a:mistura(mistura(-1.25,.7,k),0,v),p2x:24+4*k,q1x:-22+4*k,q1l:.9,q2x:-13+4*k,q2l:.8,ra:Math.PI+.2-.5*k*(1-v),rc:-.04,ro:1.4})}
 if(e==='raspa'){const v=s(u*.42);return P({hx:-3,hy:4.4,tr:.1,ca:.2,cx:4,cy:9.6+s(u*.21)*.8,or:1,bo:.22,p1x:19+v*6.4,p1y:Math.min(0,Math.cos(u*.42)*3.4),p1a:v>0?.2:-.3,ga:.6,p2x:25,q1x:-19,q1l:.8,q2x:-12,q2l:.8,ra:Math.PI-.34+s(u*.3)*.08,rc:.02,ro:.9})}
 if(e==='corre'){const n=(d,x,k)=>{const v=passada(f+d,15.5,8.4*k);return[x+v.x,v.y-Math.max(0,s(f+d+Math.PI))*1.5,v.a]},[a,b,c]=n(Math.PI*.92,19,1),[d,g,h]=n(Math.PI*1.12,21,1),[i,j,k]=n(0,-13,1),[l,m,q]=n(.44,-11,1),w=Math.cos(f+.5);return P({hy:.8-Math.abs(s(f+.5))*3,tr:w*.1,sx:1+s(f+.4)*.07,ca:-w*.12+.03,cx:3,cy:4.4,or:1,bo:.42,p1x:a,p1y:b,p1a:c,p2x:d,p2y:g,p2a:h,q1x:i,q1y:j,q1a:k,q1l:.62-w*.3,q2x:l,q2y:m,q2a:q,q2l:.62-w*.3,ra:Math.PI+.02+w*.16,rc:.015,ro:1.1})}
 if(e==='tonta'){const b=s(u*.12);return P({hx:-3+b*1.4,hy:7.6,tr:-.11+b*.02,ca:.26+s(u*.12+1)*.2,cx:1+b*2,cy:9+Math.cos(u*.12)*1.4,or:.7,bo:.5,p1x:25,p1a:.05,p2x:15,q1x:-12,q1l:1.05,q2x:-22,q2l:1.05,ra:Math.PI+.85,rc:-.1,ro:.6})}
 if(e==='urra'){const k=suave(4,16,u)*(1-suave(58,72,u)),t=k*s(u*1.7)*.35;return P({hx:-3*k,hy:1.6*k,tr:-.06*k,ca:mistura(.06,-.2,k)+t*.02,cx:3*k+t*.4,cy:mistura(4,-.6,k)+t*.4,or:k,bo:k,p1x:mistura(18,23,k),p2x:mistura(24,29,k),q1x:-21,q2x:-14,ga:k*.7,ra:Math.PI-.55*k+.3,rc:mistura(-.13,.08,k),ro:1.3})}
 if(e==='calma'){const b=s(u*.04);return P({hx:-2,hy:15.4+b*.3,tr:.01,ca:.1+b*.02,cx:1,cy:.8+b*.4,or:.1,p1x:33,p1a:0,p2x:38,q1x:-9,q1l:1.25,q2x:-4,q2l:1.25,ra:Math.PI+.02,rc:.075,ro:.5})}
 if(e==='cai'){const k=suave(0,26,u);return P({hx:-2*k,hy:12*k,tr:.05*k,ca:.42*k,cx:3*k,cy:8*k,or:.8,bo:.35*(1-k),p1x:28,p2x:33,q1x:-12,q1l:1.1,q2x:-6,q2l:1.1,ra:Math.PI+.6,rc:-.08,ro:.5})}
 const b=s(u*.06);return P({hy:.4+b*.35,tr:.01+b*.006,ca:.04+s(u*.06-.6)*.03,cx:1,cy:2.6+b*.5,ro:1});
}

/* ---------- desenho. d: {dir,t,pose,olho,plana} ---------- */
let SEM_CONTORNO=false;
/* várias peças que valem como uma só: primeiro o contorno de todas, depois as cores, sem linha nas juntas */
const junto=l=>({f:(g,fase)=>{const b=(i,c)=>bota(g,i.p,i.x,i.y,i.a||0,i.sx||1,i.sy||1,c);if(!fase)for(const i of l)b(i,1);else{if(!SEM_CONTORNO)for(const i of l)b(i,2);for(const i of l)b(i)}}});
function onca(g,x,y,d){
 const q=d.pose,t=d.t,l=[],c=Math.cos(q.tr),s=Math.sin(q.tr),ox=q.hx,oy=-27+q.hy,J=(a,b)=>[ox+a*q.sx*c-b*s,oy+a*q.sx*s+b*c];
 g.save();g.translate(x,y);g.scale(d.dir,1);
 const frente=(n,px,py,pa,ga)=>{const[sx,sy]=J(n==='P'?16:19,-1.6),wx=px,wy=py-4.7,m=dobra(sx,sy,wx,wy,12.8,11.2,1),q=junto([{p:BI['onAnte'+n],x:m.ex,y:m.ey,a:m.a2},{p:ga>.35?BI['onGarra'+n]:BI['onPata'+n],x:m.px,y:m.py,a:pa},{p:BI['onBraco'+n],x:sx,y:sy,a:m.a1}]);return q};
 const tras=(n,px,py,pa,le)=>{const[sx,sy]=J(n==='P'?-18:-15.4,-1.4),ax=px+Math.sin(pa)*2,ay=py-4.7,kx=ax-Math.sin(le)*8.4,ky=ay-Math.cos(le)*8.4,m=dobra(sx,sy,kx,ky,12.4,10.8,-1),an=Math.atan2(ay-m.py,ax-m.px)-Math.PI/2;return junto([{p:BI['onPe'+n],x:m.px,y:m.py,a:an,sy:trava(Math.hypot(ax-m.px,ay-m.py)/8.4,.6,1.5)},{p:BI['onPata'+n],x:ax,y:ay,a:pa},{p:BI['onCanela'+n],x:m.ex,y:m.ey,a:m.a2},{p:BI['onCoxa'+n],x:sx,y:sy,a:m.a1}])};
 l.push(tras('L',q.q2x,q.q2y,q.q2a,q.q2l),frente('L',q.p2x,q.p2y,q.p2a,q.ga*.8));
 // cauda grossa e comprida, com anéis e ponta preta
 {const[bx,by]=J(-25.6,-6.4),pts=[{x:bx,y:by,w:6}],n=18;let a=q.ra;for(let i=1;i<=n;i++){const u=i/n,z=pts[i-1];a+=q.rc*(.4+u)+Math.sin(t*.09-i*.42)*.075*q.ro*u;const nx=z.x+Math.cos(a)*2.55,ny=Math.min(-1.6,z.y-Math.sin(a)*2.55);pts.push({x:nx,y:ny,w:i===n?2.2:i===n-1?4:6-1.7*u})}const tb=GRANDE?BI.caudaOnca:BI.caudaOncaT||BI.caudaOnca;l.push({f:(g,f)=>tuboVivo(g,f,pts,tb)})}
 l.push({p:BI.onTronco,x:ox,y:oy,a:q.tr,sx:q.sx,d:.5});
 const golpe=q.p1y<-14&&q.ga>.3&&q.tr>-.3;l.push(tras('P',q.q1x,q.q1y,q.q1a,q.q1l));if(!golpe)l.push(frente('P',q.p1x,q.p1y,q.p1a,q.ga));
 const M=1.1,[nx,ny]=J(27,-9.6),cx=nx+q.cx,cy=ny+q.cy,ca=q.ca+q.tr*.35,K=(a,b)=>[cx+(a*Math.cos(ca)-b*Math.sin(ca))*M,cy+(a*Math.sin(ca)+b*Math.cos(ca))*M];
 {const[a,b]=K(3.4,-8.6);l.push({p:BI.onOrelha,x:a,y:b,a:ca-.1-q.or*.75,sx:M,sy:M-q.or*.25})}
 {const[a,b]=K(4.2,2.2);l.push({p:BI.onQueixo,x:a,y:b,a:ca-.04+q.bo*.86,sx:M,sy:M})}if(q.bo>.25){const[a,b]=K(9.8,2.6);l.push({p:BI.onDentes,x:a,y:b,a:ca,sx:M,sy:M*trava((q.bo-.2)*1.6,.2,1)})}
 l.push({p:BI.onCabeca,x:cx,y:cy,a:ca,sx:M,sy:M,d:.5});{const[a,b]=K(6.6,-3.9),z=d.olho===3?1.5:1.1;l.push({p:BI.onOlho[d.olho??1],x:a,y:b,a:ca+.12,sx:z,sy:z})}
 if(golpe)l.push(frente('P',q.p1x,q.p1y,q.p1a,q.ga)); // a pata que vai bater passa na frente da cara
 if(SEM_CONTORNO){for(const i of l){if(i.f){i.f(g,1);continue}bota(g,i.p,i.x,i.y,i.a||0,i.sx||1,i.sy||1)}}else desenhaPecas(g,l);
 g.restore();
 const o=K(7,-4),b=K(15.5,2.6);return{olho:[x+o[0]*d.dir,y+o[1]],boca:[x+b[0]*d.dir,y+b[1]],cabeca:[x+cx*d.dir,y+cy],pata:[x+(q.p1x+5)*d.dir,y+q.p1y-3]};
}
/* a mesma onça como pintura: tinta de terra gasta pelo tempo, chapada na parede */
let GASTO=null;
function oncaNaPedra(g,x,y,d,alfa=1){
 const R0=78,n=Math.ceil(R0*2*E),k=SOPRO.onca||(SOPRO.onca=tela(n,n)),q=pincel(k),oy=y-34;let r;
 if(!GASTO){const m=160;GASTO=tela(m,m);const z=GASTO.getContext('2d'),i=z.createImageData(m,m);for(let b=0,p=0;b<m;b++)for(let a=0;a<m;a++,p+=4)i.data[p+3]=255*(1-suave(.2,.5,liso(R.medio,a*3.2,b*3.2)*.55+liso(R.fino,a*2.9,b*2.9)*.45))*.92;z.putImageData(i,0,0)}
 q.clearRect(0,0,n,n);q.setTransform(E,0,0,E,(R0-x)*E,(R0-oy)*E);SEM_CONTORNO=true;r=onca(q,x,y,d);SEM_CONTORNO=false;
 q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=.74;q.fillStyle='#8a2c18';q.fillRect(0,0,n,n);q.globalAlpha=1;q.globalCompositeOperation='destination-out';q.drawImage(GASTO,0,0,n,n);q.globalCompositeOperation='source-over';
 const c0=g.globalCompositeOperation;g.globalCompositeOperation='multiply';g.globalAlpha=alfa;g.drawImage(k,x-R0,oy-R0,R0*2,R0*2);g.globalCompositeOperation='lighter';g.globalAlpha=alfa*.26;g.drawImage(k,x-R0,oy-R0,R0*2,R0*2);g.globalAlpha=1;g.globalCompositeOperation=c0;return r;
}
