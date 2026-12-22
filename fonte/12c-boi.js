/* ---------- o Boi de Barro: boneco de feira, pintado à mão, que saiu do forno com fogo por dentro ---------- */
const BB={luz:'#e9bd8c',lado:'#cf935f',sombra:'#a8683f',manta:'#a9302a',manta2:'#77201d',ouro:'#f2c14e',cal:'#fbf0d6',azul:'#2d6c8e',verde:'#4b7b48',tinta:'#3a1712'};
const COR_RABO_BOI=['#c58a58','#cf935f','#c58a58','#b97c4c'];
const BOI_TRONCO='M-28 1C-29.4-7-26-13.4-18-14.2C-10-15-4-13.4 2-13.6C4.6-19.8 12-22.8 17.4-18.8C20.4-16.4 21.6-13 25-10.4C29.4-6.6 29.4 3 26 8.4C21.6 14.6 12 14 4 13.2C-6 13.8-17 14.2-23.6 10.4C-27.2 8-27.8 5-28 1Z';
const BOI_CABECA='M-8.4-4.6C-7.6-10.4-1.4-12.6 4.6-11C9-9.8 11.2-6.6 13.4-3.6C16.6-2.8 19.6-.4 20 3.8C20.6 9.4 18.4 13.4 13.4 13.6C9 13.8 6.2 11.4 2 10.4C-4 9.4-8.8 .4-8.4-4.6Z';
/* rachaduras do corpo e da cabeça, em três fases */
const BOI_RACHA=[['M-9-13.8L-6.6-8.6L-9.6-4.4L-6-.4','M15-19.6L13.2-14.6L16.4-11'],['M-6-.4L-9 4.6L-5.4 9.6M-9.6-4.4L-15-2.8L-18.6 1.2','M16.4-11L13-6.2L16.8-1.4L14 4.6'],['M-18.6 1.2L-22.6-1.2L-26.4 1.4M-18.6 1.2L-19.6 7.4L-16 12','M16.8-1.4L22-2.4L26.6 .4M14 4.6L8.6 7.2L5.4 12.8M-6-.4L.6-2.4L4.6 1.4L8.6 7.2']],
 BOI_RACHA_CARA=[['M1-10.4L2.6-6.6L.2-4'],['M.2-4L-3 -1.4L-1.8 3.4'],['M8.4-7.4L9.8-2.6L7.6 1.6L10.4 6']];
/* flor de pincel: cinco pétalas e um miolo */
const florPintada=(g,x,y,r,c,m)=>{g.fillStyle=c;for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;g.beginPath();g.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.5,r*.36,a,0,TAU);g.fill()}g.fillStyle=m;g.beginPath();g.arc(x,y,r*.3,0,TAU);g.fill()};
const virgula=(g,x,y,s,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);enche(g,'M0-1C1.6-1.2 2.6 .2 1.6 1.8C.8 3-.8 3.8-2.2 4C-.8 2.8-.6 1.8-1 .8C-1.2-.2-.8-.9 0-1Z',c);g.restore()};
function pintaBoi(){
 const barro=(g,x0,y0,x1,y1)=>grad(g,x0,y0,x1,y1,BB.luz,BB.lado,BB.sombra),grao=(g,n,x0,y0,w,h,s)=>{const r=sorte(s);for(let i=0;i<n;i++){g.fillStyle=r()<.5?'rgba(110,56,26,.22)':'rgba(255,232,196,.26)';g.beginPath();g.arc(x0+r()*w,y0+r()*h,.14+r()*.3,0,TAU);g.fill()}};
 BI.boTronco=peca(64,42,32,25,g=>{
  const S=new Path2D(BOI_TRONCO);g.save();g.clip(S);g.fillStyle=barro(g,0,-18,0,13);g.fillRect(-32,-26,66,44);grao(g,200,-29,-22,60,38,3);
  // vírgulas de pincel na barriga
  for(let i=0;i<9;i++)virgula(g,-20+i*4.7,8.6+(i&1),.62,-.5,i%3===1?BB.manta:i%3?BB.cal:BB.azul);
  // manta pintada, com barra de festão
  const M='M-31-20L18-27L19.4-7C18.4 .4 15.4 2.8 12.2 0C10.4 4.6 6 5 3.6 .8C1.6 5.4-3.4 5.4-5.4 1C-7.6 5.4-12.4 5.2-14.2 .6C-16.6 4.6-21.2 4-22.8-.6C-25.4 1.6-28.4-.4-29-4Z';
  enche(g,M,grad(g,0,-20,0,5,'#c03c31',BB.manta,BB.manta2));g.save();g.clip(new Path2D(M));
  for(let i=0;i<70;i++){const r=sorte(i+90),x=-29+r()*50,y=-20+r()*25;g.fillStyle='rgba(255,220,170,.16)';g.beginPath();g.arc(x,y,.24,0,TAU);g.fill()}g.restore();
  risca(g,'M-29-4C-28.4-.4-25.4 1.6-22.8-.6C-21.2 4-16.6 4.6-14.2 .6C-12.4 5.2-7.6 5.4-5.4 1C-3.4 5.4 1.6 5.4 3.6 .8C6 5 10.4 4.6 12.2 0C15.4 2.8 18.4 .4 19.4-7L18-27',BB.ouro,1.5);
  risca(g,'M-28.4-6C-27.4-2.4-25-.8-22.2-3C-20.4 1.4-16.6 1.8-14.2-1.8C-12 2.6-7.8 2.8-5.4-1.4C-3.2 2.8 1.4 2.8 3.4-1.4C5.6 2.4 9.8 2.2 11.6-2.2C14.4 .2 16.6-2.2 17.4-8',BB.cal,.5);
  // estrela, flores e folhas da manta
  g.fillStyle=BB.ouro;estrela(g,-4.6,-7.4,4.6,8,.5);g.fill();g.fillStyle=BB.manta2;g.beginPath();g.arc(-4.6,-7.4,1.5,0,TAU);g.fill();g.fillStyle=BB.cal;g.beginPath();g.arc(-4.6,-7.4,.8,0,TAU);g.fill();
  for(const[x,y,a]of[[-15.6,-5.6,.6],[-20.6,-8.6,2.6],[6.6,-8.4,2.4],[12,-13.6,.5]])virgula(g,x,y,.8,a,BB.verde);
  florPintada(g,-18.4,-6.6,3.5,BB.cal,BB.ouro);florPintada(g,9.6,-10.4,3.8,BB.cal,BB.ouro);for(let i=0;i<7;i++){g.fillStyle=BB.ouro;g.beginPath();g.arc(-13+i*2.8,-12.4+(i%2)*.7,.36,0,TAU);g.fill()}
  g.restore();
 },{bojo:8,brilho:.34,duro:16,grao:.3,relevo:g=>{risca(g,'M-29-4C-28.4-.4-25.4 1.6-22.8-.6C-21.2 4-16.6 4.6-14.2 .6C-12.4 5.2-7.6 5.4-5.4 1C-3.4 5.4 1.6 5.4 3.6 .8C6 5 10.4 4.6 12.2 0C15.4 2.8 18.4 .4 19.4-7L18-27','#c8c8c8',1.4);risca(g,'M19-9C22-4 22 3 18.6 9','#5e5e5e',1.6)}});
 // pescoço com barbela e a coleira do chocalho
 BI.boPescoco=peca(28,26,14,13,g=>{const S='M-11.6-8C-5-12.4 5-10.4 9-5C11.6-1 10.4 5.4 6 9.4C1.4 12.6-6 11.6-9.4 8C-13 4-13.4-4-11.6-8Z';enche(g,S,barro(g,0,-11,0,11));g.save();g.clip(new Path2D(S));grao(g,60,-12,-12,24,24,8);for(let i=0;i<4;i++)risca(g,`M${-4+i*3.4} ${6-i*.6}q1.6 2.8 .4 5.4`,'rgba(92,44,22,.5)',.6);
  risca(g,'M-.4-11.4C3.6-5 3.6 4 -1.4 12',BB.tinta,3.5);risca(g,'M-.4-11.4C3.6-5 3.6 4 -1.4 12',BB.azul,2.7);for(let i=0;i<8;i++){const u=i/7;g.fillStyle=i&1?BB.ouro:BB.cal;g.beginPath();g.arc(-.2+3.1*Math.sin(u*Math.PI)-u,-9.8+u*20,.62,0,TAU);g.fill()}g.restore()},{bojo:5.4,brilho:.28,duro:16,grao:.3});
 BI.boSino=peca(11,12,5.5,2.4,g=>{risca(g,'M-1.4 0C-1.2-1.8 1.2-1.8 1.4 0','#6a4a20',.8);enche(g,'M-2.5 0L2.5 0C2.8 3 3.6 5.4 4.2 7.4L-4.2 7.4C-3.6 5.4-2.8 3-2.5 0Z',grad(g,-4,0,4,0,'#8a5a1c','#f2cf6a','#9a641e'));risca(g,'M-3.8 6.2L3.8 6.2M-2.7 1.2L2.7 1.2','#6e4414',.42);enche(g,'M-.8 7.4L.8 7.4L.9 9C.4 9.6-.4 9.6-.9 9Z','#4a2a10')},{bojo:2,brilho:.9,duro:24,tinta:.5});
 // cabeça: venta larga, testa pintada
 BI.boCabeca=peca(33,28,9.5,13.4,g=>{
  const S=new Path2D(BOI_CABECA);g.save();g.clip(S);g.fillStyle=barro(g,0,-11,2,12);g.fillRect(-10,-14,34,30);grao(g,80,-8,-11,30,24,5);
  // focinho largo e claro
  enche(g,'M13-4.4C17.6-3.6 21.4 .4 21 5.6C21 11 18.6 14.6 13 14.6C9.4 14.2 7.8 11.4 8 7.4C8.2 3 10-1.6 13-4.4Z',BB.cal);enche(g,'M13.4-4C15.6-3.6 18-2.4 19.4 .2C17.4-.8 14.6-1 12-.6Z','rgba(196,120,96,.45)');
  // tarja da testa, com losango e pingos
  enche(g,'M4.8-12C9-10.4 11.4-7 13.6-3.8L11.2-1.8C9.2-5 6.4-8.2 2.6-9.6Z',BB.manta);enche(g,'M6.4-9.4L9-8.2L9.4-5.2L6.9-6.6Z',BB.ouro);g.fillStyle=BB.cal;for(const[x,y]of[[4.6,-10.6],[11.2,-3.9]]){g.beginPath();g.arc(x,y,.5,0,TAU);g.fill()}
  // cílios e bochecha
  florPintada(g,-1,3.4,2.6,BB.manta,BB.ouro);virgula(g,3,6.6,.6,2.2,BB.azul);
  g.restore();
  enche(g,'M16.2 1C18-.2 19.8 1 19.8 2.8C19.6 4.6 17.4 4.8 16 3.8C15 2.8 15.2 1.6 16.2 1Z','#2a100c');enche(g,'M11.6 .8C12.8 0 14 .8 13.8 2C13.4 3.2 11.8 3.2 11.2 2.4C10.8 1.8 11 1.2 11.6 .8Z','#4a1f16');risca(g,'M19.8 9.4C16.6 11 12.4 10.6 9 8.6',BB.tinta,.8);
 },{bojo:5.6,brilho:.34,duro:16,grao:.26,relevo:g=>{g.fillStyle='#b4b4b4';g.beginPath();g.ellipse(15.6,3.6,5,4.8,.2,0,TAU);g.fill();risca(g,'M0-8.4C3.4-8.6 6.4-6.8 7.6-4.4','#c0c0c0',1.8);risca(g,'M19.8 9.4C16.6 11 12.4 10.6 9 8.6','#303030',.8)}});
 BI.boQueixo=peca(18,12,3,5,g=>{enche(g,'M-1.6-3C4-3.6 10-1.6 13.2 .4L12 2.4L-1 1.6Z','#4a120e');enche(g,'M1-.6C4.6-2 8.6-1 11 .4C9 2 4 2 1.4 1.4Z','#c8584e');enche(g,'M-2-1C3 1.4 9 1.6 13.4 .4C14 3 12 5.4 8.4 5.6C3.6 5.6-1 4-2.4 1.6Z',barro(g,0,-1,0,6));for(let i=0;i<4;i++){g.fillStyle='#fff6e0';g.fillRect(8.2+i*1.1,-.6+i*.12,.95,1.5)}},{bojo:2.4,brilho:.3});
 // argola de latão na venta
 BI.boArgola=peca(9,9,4.5,1.2,g=>{g.strokeStyle=grad(g,-3,0,3,0,'#a8701e','#ffe39a','#b87f28');g.lineWidth=1.05;g.beginPath();g.arc(0,2.6,2.6,0,TAU);g.stroke()},{bojo:.6,brilho:1,duro:24,tinta:.45});
 // chifre comprido, claro, com anel vermelho e ponta escura
 const CH='M-2.4 1.6C-3.8-3.4-2.6-9.6 2.4-14.4C6-17.6 10.6-19.4 14.6-19C11-16 7.8-12.6 6.2-8.2C5-4.6 4.4-1.4 2.6 2Z';
 BI.boChifre=peca(24,25,5,20.6,g=>{enche(g,CH,grad(g,0,2,12,-18,'#e8d2a4','#fdf3da','#f0dcb0','#8a5630','#3a1a10'));g.save();g.clip(new Path2D(CH));risca(g,'M-4-1.4C-1 .2 3 0 6-1.8',BB.manta,1.9);risca(g,'M-4-4C-1-2.6 3-3 6.6-4.8',BB.ouro,.7);for(let i=0;i<5;i++)risca(g,`M${-3+i*1.2} ${-6-i*2.1}q3 1.2 6-.6`,'rgba(120,70,30,.28)',.4);g.restore()},{bojo:2.4,brilho:.7,duro:26});
 BI.boOrelha=peca(15,10,12.4,5,g=>{enche(g,'M.6-1.8C-2.6-5-8-5.6-11.4-3.4C-9.8 .6-4.4 2.6 .4 2Z',barro(g,0,-5,0,2));enche(g,'M-1-.8C-3.6-3-7-3.4-9.4-2.6C-7.8 0-4 1-1 .8Z','#8e3a2a')},{bojo:1.8,brilho:.25});
 const olho=f=>peca(8,7,4,3.5,f,{bojo:1.3,brilho:.7,duro:30,tinta:.5,grao:0});
 BI.boOlho=[olho(g=>{g.fillStyle=BB.cal;g.beginPath();g.ellipse(0,0,2.8,2.2,0,0,TAU);g.fill();g.fillStyle='#1c0c0a';g.beginPath();g.arc(.5,.1,1.35,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(.1,-.5,.4,0,TAU);g.fill()}),
  olho(g=>{const q=g.createRadialGradient(.3,.1,.1,.2,0,2.6);q.addColorStop(0,'#fff6c0');q.addColorStop(.45,'#ffb52e');q.addColorStop(1,'#d8400e');g.fillStyle=q;g.beginPath();g.ellipse(0,.2,2.8,2,0,0,TAU);g.fill();g.fillStyle='#1c0806';g.beginPath();g.ellipse(.7,.2,.6,1.2,0,0,TAU);g.fill();enche(g,'M-3.6-2.2C-1-3 2-2.4 3.6-.2C1.6-.9-1-1.1-3.4-.4Z',BB.sombra)}),
  olho(g=>{g.fillStyle=BB.lado;g.beginPath();g.ellipse(0,0,2.8,2,0,0,TAU);g.fill();risca(g,'M-2.6 .1C-1.2 1.5 1.4 1.5 2.7 0M-1.8 1.1L-2.4 2M0 1.5L0 2.4M1.8 1.1L2.4 2',BB.tinta,.6)}),
  olho(g=>{g.fillStyle=BB.cal;g.beginPath();g.ellipse(0,0,2.9,2.3,0,0,TAU);g.fill();espiral(g,0,0,1.8,2,BB.tinta,.42)})];
 // pernas roliças, com anéis pintados
 const pernas=lon=>{
  const c=lon?['#a8754a','#94613a','#6f4226']:[BB.luz,BB.lado,BB.sombra],n=lon?'L':'P',op=b=>({bojo:b,brilho:lon?.12:.32,duro:16,grao:.26}),anel=(g,y,w)=>{risca(g,`M-6 ${y}Q0 ${y+1.6} 6 ${y}`,lon?'#6d221d':BB.manta,w);risca(g,`M-6 ${y+w*.9}Q0 ${y+w*.9+1.6} 6 ${y+w*.9}`,lon?'#a4925f':BB.ouro,w*.4)};
  BI['boBraco'+n]=peca(19,27,9.5,9,g=>{const S='M-6.6-4.6C-3-8.8 5.4-8 7.2-3C8 3 5.8 8.6 4.8 14C3.2 16.4-3.2 16.4-4.6 14C-5.6 8-8.4 2-6.6-4.6Z';enche(g,S,grad(g,-7,0,8,0,c[1],c[0],c[2]));g.save();g.clip(new Path2D(S));if(!lon)florPintada(g,.2,1,3.3,BB.azul,BB.ouro);g.restore()},op(4));
  BI['boCanela'+n]=peca(12,19,6,4.6,g=>{const S='M-4-2.4C-1.6-4.2 3-4 4.2-1.4C4.6 3 3.9 8 4.1 12C2.6 13.6-2.8 13.6-4.1 12C-4.3 7.4-4.9 1-4-2.4Z';enche(g,S,grad(g,-4,0,4.4,0,c[1],c[0],c[2]));g.save();g.clip(new Path2D(S));anel(g,5.4,1.5);g.restore()},op(2.7));
  BI['boCasco'+n]=peca(15,10,6.5,3.6,g=>{enche(g,'M-4.4-2.4L4.2-2.4C5.6 .2 6.6 2.4 7 5L-5.2 5C-5.4 2.4-5-.4-4.4-2.4Z',grad(g,0,-2.4,0,5,lon?'#3a221a':'#5a3222',lon?'#24140f':'#341a12'));risca(g,'M3.2-1.6C3.8 .6 4.2 2.8 4.2 4.8','rgba(255,220,180,.3)',.4)},op(1.8));
  BI['boCoxa'+n]=peca(25,31,12.5,12,g=>{const S='M-9.4-6C-5.6-12 6-11.6 9-5.4C11 1 7.6 7 5.4 13.6C3.6 16.6-3 16.6-4.4 13.2C-5.2 7-12 2-9.4-6Z';enche(g,S,grad(g,-9,-9,9,9,c[0],c[1],c[2]));g.save();g.clip(new Path2D(S));if(!lon){g.strokeStyle=BB.cal;g.lineWidth=.7;g.beginPath();for(let i=0;i<=34;i++){const u=i/34,a=u*2.2*TAU+.6;g.lineTo(-.4+Math.cos(a)*5*u,-1.6+Math.sin(a)*5*u)}g.stroke();for(let i=0;i<9;i++){const a=i/9*TAU;g.fillStyle=BB.manta;g.beginPath();g.arc(-.4+Math.cos(a)*6.8,-1.6+Math.sin(a)*6.8,.55,0,TAU);g.fill()}}g.restore()},op(4.8));
 };
 pernas(1);pernas(0);
 BI.boTufo=peca(10,13,5,1.6,g=>{enche(g,'M-1.4-.6C-3.6 3-4 7-1.6 10.4C-.8 9-.4 8.6 .2 10.8C1 9 1.8 8.6 2.6 9.8C4 6 3 2 1.4-.6Z',grad(g,0,0,0,11,'#8a4a28','#4a2214'));risca(g,'M-1.8 .4L1.8 .4',BB.manta,1.4)},{bojo:1.8,brilho:.1});
 BI.caudaBoi=tabelaTubo(COR_RABO_BOI,7,LB);BI.caudaBoiT=null;
}
/* ---------- poses do boi. origem: no chão, embaixo do meio do corpo ---------- */
const PB={hx:0,hy:0,tr:0,sx:1,ca:.14,cx:0,cy:0,bo:0,or:0,p1x:17,p1y:0,p1a:0,p2x:23,p2y:0,p2a:0,q1x:-20,q1y:0,q1a:0,q2x:-14,q2y:0,q2a:0,ra:Math.PI+.5,rc:.075,ro:1};
function poseBoi(e,u,o={}){
 const s=Math.sin,P=q=>({...PB,...q}),f=o.fase||0;
 if(e==='ronda'){const n=(d,x)=>{const v=passada(f+d,6.4,3.6);return[x+v.x,v.y,v.a*.6]},[a,b,c]=n(Math.PI*.5,18),[d,g,h]=n(Math.PI*1.5,20),[i,j,k]=n(0,-18),[l,m,q]=n(Math.PI,-16);return P({hy:.6+s(f*2)*.6,tr:.02+s(f*2+.8)*.02,ca:.16+s(f*2)*.05,cy:1+s(f*2+.4)*.6,p1x:a,p1y:b,p1a:c,p2x:d,p2y:g,p2a:h,q1x:i,q1y:j,q1a:k,q2x:l,q2y:m,q2a:q,ro:1.3})}
 if(e==='raspa'){const v=s(u*.4),k=suave(0,10,u);return P({hx:-2*k,hy:2.4*k,tr:.1*k,ca:mistura(.14,.66,k)+s(u*.2)*.03,cx:4*k,cy:9*k,or:k,p1x:19+v*6.6*k,p1y:Math.min(0,Math.cos(u*.4)*4)*k,p1a:v>0?.25:-.35,p2x:24,q1x:-21,q2x:-13,ra:Math.PI-.2+s(u*.3)*.2,rc:.03,ro:1.8})}
 if(e==='corre'){const n=(d,x,k)=>{const v=passada(f+d,12.5,7*k);return[x+v.x,v.y,v.a]},[a,b,c]=n(Math.PI*.94,18,1),[d,g,h]=n(Math.PI*1.16,21,1),[i,j,k]=n(0,-15,1),[l,m,q]=n(.5,-12,1),w=Math.cos(f+.5);return P({hy:1-Math.abs(s(f+.5))*2.6,tr:w*.07+.06,ca:.62-w*.06,cx:5,cy:8.6,or:1,p1x:a,p1y:b,p1a:c,p2x:d,p2y:g,p2a:h,q1x:i,q1y:j,q1a:k,q2x:l,q2y:m,q2a:q,ra:Math.PI-.25+w*.2,rc:.02,ro:1.4})}
 if(e==='preso'){const j=(u%64)<26?s(u*1.1)*Math.sin((u%64)/26*Math.PI):0;return P({hx:3+j*1.2,hy:3,tr:.09+j*.02,ca:.6+j*.05,cx:4.6-j*.6,cy:8+j*.6,or:.6,p1x:12-j*1.4,p2x:19-j,q1x:-25+j,q1a:.1,q2x:-17+j,ra:Math.PI+.3+j*.4,rc:.06,ro:2,bo:.25})}
 if(e==='solta'){const k=suave(0,10,u),v=suave(14,26,u);return P({hx:mistura(3,-3,k)*(1-v),hy:2*(1-v),tr:mistura(.09,-.1,k)*(1-v),ca:mistura(.6,-.34,k)*(1-v)+.14*v+s(u*.9)*.07*(1-v),cx:mistura(4,-1,k)*(1-v),cy:mistura(8,-2,k)*(1-v),bo:.4*(1-v),p1x:15,p2x:22,q1x:-21,q2x:-14})}
 if(e==='empina'){const k=suave(0,16,u),t=s(u*1.2)*.5*k*suave(16,40,u);return P({hx:-7*k,hy:-5*k,tr:-.66*k+t*.01,ca:.5*k-.1,cx:-1.4*k,cy:1.6*k,or:k*.8,bo:.5*k,p1x:mistura(17,27,k)+t,p1y:-33*k+t,p1a:.95*k,p2x:mistura(23,33,k),p2y:-29*k-t,p2a:.8*k,q1x:-20+3*k,q1a:0,q2x:-14+5*k,ra:Math.PI+.2,rc:.08,ro:1.8})}
 if(e==='pisa'){const k=suave(0,4,u),v=suave(6,16,u);return P({hx:mistura(-7,5,k)*(1-v),hy:mistura(-5,6,k)*(1-v*.6),tr:mistura(-.66,.2,k)*(1-v*.7),ca:mistura(.4,.5,k)*(1-v*.4),cx:3*k,cy:mistura(1.6,8,k),or:1,bo:.3,p1x:mistura(27,20,k),p1y:mistura(-33,0,k),p1a:mistura(.95,0,k),p2x:mistura(33,27,k),p2y:mistura(-29,0,k),q1x:-19,q2x:-12,ra:Math.PI-.3,rc:.05})}
 // chifrada: baixa a cabeça, treme, e joga os chifres para cima
 if(e==='chifra'){const n=o.n||44,k=suave(0,14,u),z=suave(n,n+5,u),w=suave(n+7,n+15,u),t=s(u*1.3)*.5*k*(1-z);return P({hx:mistura(-4*k,6,z)*(1-w),hy:mistura(3.4*k,-1,z)*(1-w)+2*w,tr:mistura(.1*k,-.17,z)*(1-w),ca:mistura(mistura(.14,.84,k),-.66,z)*(1-w)+.4*w,cx:mistura(3*k,6,z)*(1-w)+t*.3,cy:mistura(10.5*k,-6,z)*(1-w)+6*w+t*.4,or:1,bo:.3*z,p1x:17+3*z,p2x:24+3*z,q1x:-21,q2x:-13,ra:mistura(Math.PI+.5,Math.PI-.5,k),rc:.03,ro:1.6})}
 if(e==='freia'){const k=suave(0,5,u);return P({hx:-5*k,hy:3*k,tr:-.12*k,ca:.34,cx:-k,cy:4*k,or:.8,bo:.3,p1x:17+10*k,p1a:-.3*k,p2x:23+10*k,p2a:-.3*k,q1x:-20+8*k,q1a:-.2*k,q2x:-14+8*k,ra:Math.PI-.4,rc:.03,ro:1.8})}
 if(e==='cansa'){const b=s(u*.2);return P({hx:1,hy:3+b*.8,tr:.08+b*.012,ca:.46+b*.06,cx:3,cy:7.6+b*1.2,or:.5,bo:.35+b*.12,p1x:16,p2x:25,q1x:-22,q2x:-13,ro:.7})}
 if(e==='urra'){const k=suave(4,16,u)*(1-suave(58,72,u)),t=k*s(u*1.7)*.35;return P({hx:-2*k,hy:1.4*k,tr:-.07*k,ca:mistura(.14,-.62,k)+t*.02,cx:-1*k+t*.4,cy:mistura(0,-3.6,k)+t*.4,or:k,bo:k,p1x:mistura(17,21,k),p2x:mistura(23,28,k),q1x:-21,q2x:-14,ra:Math.PI-.5*k+.4,rc:mistura(.075,.03,k),ro:1.6})}
 if(e==='calma'){const b=s(u*.035);return P({hx:0,hy:15.6+b*.25,tr:.01,ca:.06+b*.03,cx:0,cy:-.6+b*.4,bo:Math.max(0,s(u*.09))*.16,p1x:37,p1a:0,p2x:43,q1x:-10,q2x:-5,ra:Math.PI+.1,rc:.03,ro:.5})}
 if(e==='cai'){const k=suave(0,24,u);return P({hx:2*k,hy:13*k,tr:.12*k,ca:.14+.42*k,cx:3*k,cy:7*k,or:.7,bo:.3*(1-k),p1x:23,p2x:29,q1x:-15,q2x:-8,ro:.5})}
 const b=o.viva?s(u*.06):0;return P({hy:b*.4,ca:.14+b*.03,cy:b*.5,ro:o.viva?1:0});
}
/* d: {dir,t,pose,olho,racha(0..3),fogo(0..1)} */
function boi(g,x,y,d){
 const q=d.pose,t=d.t,l=[],c=Math.cos(q.tr),s=Math.sin(q.tr),ox=q.hx,oy=-32+q.hy,J=(a,b)=>[ox+a*q.sx*c-b*s,oy+a*q.sx*s+b*c];
 g.save();g.translate(x,y);g.scale(d.dir,1);
 const perna=(n,a,b,px,py,pa,atras)=>{const[sx,sy]=J(a,b),ax=px+Math.sin(pa)*1.6,ay=py-5,m=dobra(sx,sy,ax,ay,atras?13.4:13,atras?12.8:12.4,atras?-1:1);return junto([{p:BI['boCasco'+n],x:ax,y:ay,a:pa},{p:BI['boCanela'+n],x:m.ex,y:m.ey,a:m.a2},{p:BI[(atras?'boCoxa':'boBraco')+n],x:sx,y:sy,a:m.a1}])};
 l.push(perna('L',-14.5,3,q.q2x,q.q2y,q.q2a,1),perna('L',18,4,q.p2x,q.p2y,q.p2a,0));
 // rabo com tufo, sempre abanando
 {const[bx,by]=J(-26.6,-7),pts=[{x:bx,y:by,w:3.6}],n=11;let a=q.ra;for(let i=1;i<=n;i++){const u=i/n,z=pts[i-1];a+=q.rc*(.5+u)+Math.sin(t*.07-i*.4)*.07*q.ro*u;pts.push({x:z.x+Math.cos(a)*2.3,y:Math.min(-3,z.y-Math.sin(a)*2.3),w:3.6-1.6*u})}const z=pts[n],y0=pts[n-1],tb=GRANDE?BI.caudaBoi:BI.caudaBoiT||BI.caudaBoi;l.push({p:BI.boTufo,x:z.x,y:z.y,a:Math.atan2(z.y-y0.y,z.x-y0.x)-Math.PI/2},{f:(g,f)=>tuboVivo(g,f,pts,tb)})}
 l.push({p:BI.boTronco,x:ox,y:oy,a:q.tr,sx:q.sx,d:.5});
 const M=1.12,[nx,ny]=J(25,-7.6),ca=q.ca+q.tr*.4,cx=nx+7+q.cx,cy=ny-3+q.cy,K=(a,b)=>[cx+(a*Math.cos(ca)-b*Math.sin(ca))*M,cy+(a*Math.sin(ca)+b*Math.cos(ca))*M];
 const alto=q.p1y<-14;l.push(perna('P',-18,3,q.q1x,q.q1y,q.q1a,1));if(!alto)l.push(perna('P',15,4,q.p1x,q.p1y,q.p1a,0));
 // o chifre e a orelha de lá saem por trás do pescoço
 {const[a,b]=K(6.4,-9);l.push({p:BI.boChifre,x:a,y:b,a:ca+.3,sx:M*.9,sy:M*.9})}
 {const px=(nx+cx)/2-3,py=(ny+cy)/2+2.6,pa=ca*.5+q.tr*.4+Math.atan2(cy-ny,cx-nx)*.35;l.push({p:BI.boPescoco,x:px,y:py,a:pa,sx:1.06,sy:1.02,d:.5});const w=Math.sin(t*.11)*.16*q.ro-q.tr;l.push({p:BI.boSino,x:px-1.6-10*Math.sin(pa),y:py+10.6*Math.cos(pa),a:w})}
 {const[a,b]=K(5.6,6.6);if(q.bo>.05)l.push({p:BI.boQueixo,x:a,y:b,a:ca+.2+q.bo*.62,sx:M,sy:M})}
 {const[a,b]=K(-3.6,-5.4);l.push({p:BI.boOrelha,x:a,y:b,a:ca-.12-q.or*.5,sx:M,sy:M})}
 l.push({p:BI.boCabeca,x:cx,y:cy,a:ca,sx:M,sy:M,d:.5});{const[a,b]=K(5,-3.6);l.push({p:BI.boOlho[d.olho??0],x:a,y:b,a:ca+.1,sx:d.olho===3?1.4:1.12,sy:d.olho===3?1.4:1.12})}
 {const[a,b]=K(17.4,3.4);l.push({p:BI.boArgola,x:a,y:b,a:Math.sin(t*.13)*.2*q.ro})}
 {const[a,b]=K(-1.2,-9);l.push({p:BI.boChifre,x:a,y:b,a:ca-.42,sx:M*1.04,sy:M*1.04,d:.5})}
 if(alto)l.push(perna('P',15,4,q.p1x,q.p1y,q.p1a,0));
 desenhaPecas(g,l);
 // rachaduras: escuras por fora e com brasa por dentro, mais acesas quando ele está bravo
 const n=d.racha|0,fogo=d.fogo||0;if(n>0){const faz=(ls,X,Y,A,z)=>{g.save();g.translate(X,Y);g.rotate(A);g.scale(z,z);g.lineJoin='miter';for(let i=0;i<Math.min(n,ls.length);i++)for(const k of ls[i])risca(g,k,'#2a0d08',1.25);if(fogo>0){g.globalCompositeOperation='lighter';g.globalAlpha=fogo;for(let i=0;i<Math.min(n,ls.length);i++)for(const k of ls[i]){risca(g,k,'rgba(255,90,20,.55)',1.9);risca(g,k,'#ffb640',.6)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.restore()};faz(BOI_RACHA,ox,oy,q.tr,1);faz(BOI_RACHA_CARA,cx,cy,ca,M)}
 g.restore();
 const v=(a,b)=>{const z=K(a,b);return[x+z[0]*d.dir,y+z[1]]};return{olho:v(5.4,-3.6),boca:v(19,10),cabeca:v(3,-7),chifre:v(12,-26),pata:[x+(q.p1x+3)*d.dir,y+q.p1y-3]};
}
