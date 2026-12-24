/* ===== La Ursa: fantasia de estopa e retalho, máscara de papel machê e pandeiro ===== */
PINTA_CHEFE.ursa=()=>{
 const F='M-15-37C-8-42 8-42 15-37C21-28 23-14 21-1L15 2L-15 2L-21-1C-23-14-21-28-15-37Z';
 BI.urCorpo=peca(52,50,26,44,g=>{enche(g,F,'#7a4a2a');retalhos(g,F,-23,24,-40,-2,9.5,5)},{bojo:9,brilho:.12,grao:.3});
 const B='M-4.6-2C-6 6-6.4 14-4.6 20L4.6 20C6.4 14 6 6 4.6-2Z';
 BI.urBraco=peca(16,28,8,4.6,g=>{enche(g,B,'#7a4a2a');retalhos(g,B,-7,8,-3,17,6.4,11);g.fillStyle='#5a3420';g.beginPath();g.ellipse(0,20.4,4.8,3.4,0,0,TAU);g.fill();for(const x of[-2.6,0,2.6])risca(g,`M${x} 21l.3 2.2`,'#f1e2c0',.9)},{bojo:4,brilho:.14,grao:.3});
 BI.urPe=peca(16,10,6,6,g=>enche(g,'M-4.6 2C-5-2-3-5 .4-5C4-5 8-3 8.6 0C8.8 1.6 7.6 2.6 6 2.6L-3.6 2.6C-4.4 2.6-4.6 2.4-4.6 2Z',grad(g,0,-5,0,3,'#6a4028','#3a2014')),{bojo:3,brilho:.3});
 // máscara de papel machê: riso pintado, remendo e olho vazado
 BI.urCara=peca(40,38,20,21,g=>{for(const s of[-1,1]){enche(g,`M${s*8}-13C${s*9}-19 ${s*17}-19 ${s*16.4}-12C${s*16}-8 ${s*12}-7.4 ${s*10}-8Z`,'#6e4226');enche(g,`M${s*10.4}-12.4C${s*11}-16 ${s*15}-16 ${s*14.4}-12C${s*14}-10 ${s*11.6}-9.6 ${s*10.4}-12.4Z`,'#d8705a')}
  enche(g,'M-14.6-3C-15-12-8-16.4 0-16.4C8-16.4 15-12 14.6-3C14.4 7 8 13.4 0 13.4C-8 13.4-14.4 7-14.6-3Z',grad(g,-10,-14,10,12,'#a4683c','#84502c','#5a341c'));
  enche(g,'M-8.6 3C-9-3-4-5.4 1-5.4C7-5.4 11-2 10.6 3.4C10.2 9 5 12 .6 12C-4.4 12-8.4 8.4-8.6 3Z',grad(g,0,-5,0,12,'#f4e6c8','#d8bf94'));
  enche(g,'M-1.8-3.4C-1.4-5.4 4.4-5.4 4.8-3.2C4.8-1 2.6 .4 1.4 .6C.2 .4-2-1.2-1.8-3.4Z','#1b0f10');
  enche(g,'M-6.6 3.6C-3 6.6 6 6.6 9.2 3.2C9 9-4.4 11-6.6 3.6Z','#7a1a14');for(let i=0;i<6;i++)enche(g,`M${-4.8+i*2.3} 4.9l1.9 .2l-.3 2.2l-1.4 0Z`,'#fff6e0');
  for(const[x,y]of[[-5.6,-6.6],[7,-7]]){g.fillStyle='#f0c645';g.beginPath();g.arc(x,y,3.6,0,TAU);g.fill();g.fillStyle='#160a08';g.beginPath();g.arc(x+.7,y+.2,2.1,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+1.4,y-.6,.6,0,TAU);g.fill()}
  risca(g,'M-9.6-11.4L-3.4-10M4-10.6L10.6-11.6','#2a140c',1.7);for(const[x,y]of[[-10.4,2],[12,1]]){g.fillStyle='rgba(211,64,46,.75)';g.beginPath();g.arc(x,y,2.4,0,TAU);g.fill()}
  risca(g,'M-12-2L-9-1M-12.4 .4L-9.4 1M-11.6-4.4L-9.6-3','rgba(255,240,210,.6)',.6)},{bojo:6.5,brilho:.3,grao:.25});
 BI.urGola=peca(44,16,22,7,g=>{for(let i=0;i<13;i++){const x=-18+i*3,c=RETALHO[i%RETALHO.length];enche(g,`M${x-2.4}-4.6L${x+2.4}-4.6L${x+1.7} ${5-Math.abs(i-6)*.3}L${x} ${3.4-Math.abs(i-6)*.3}L${x-1.7} ${5-Math.abs(i-6)*.3}Z`,c)}},{bojo:2.4,brilho:.2});
 BI.urChapeu=peca(20,24,10,20,g=>{enche(g,'M-6.6 1C-4-2 4-2 6.6 1L.6-15.6Z',grad(g,-6,0,6,0,'#3a6fb0','#2a4a8a'));for(const[x,y]of[[-2.6,-2],[2.4,-4],[-.4,-8]]){g.fillStyle='#f0c645';estrela(g,x,y,1.7,5,.45);g.fill()}g.fillStyle='#d3402e';g.beginPath();g.arc(.6,-16.4,2.6,0,TAU);g.fill()},{bojo:3,brilho:.4});
 BI.pandeiro=peca(20,20,10,10,g=>{g.fillStyle='#b8762e';g.beginPath();g.arc(0,0,8.4,0,TAU);g.fill();g.fillStyle='#f4e8cb';g.beginPath();g.arc(0,0,6.6,0,TAU);g.fill();g.fillStyle='#d3402e';estrela(g,0,0,4.2,5,.45);g.fill();for(let i=0;i<6;i++){const a=i/6*TAU;g.fillStyle='#f6d878';g.beginPath();g.arc(Math.cos(a)*7.6,Math.sin(a)*7.6,1.5,0,TAU);g.fill()}},{bojo:2,brilho:.5});
 BI.urBola=peca(42,42,21,21,g=>{const S='M0-17C10-17 17-10 17 0C17 10 10 17 0 17C-10 17-17 10-17 0C-17-10-10-17 0-17Z';enche(g,S,'#7a4a2a');retalhos(g,S,-18,19,-18,14,8.6,23)},{bojo:9,brilho:.14,grao:.3});
 BI.urSaco=peca(14,16,7,5,g=>{enche(g,'M-2.4-2C-6 2-6.4 8-3 9.4C0 10.4 3 10.4 4.6 9C7 6 4.6 1 2.4-2Z',grad(g,-5,0,5,0,'#d8b078','#8a6236'));risca(g,'M-2.6-1.8L2.6-1.8','#7a1a14',1.4);g.fillStyle='#8a5a14';g.beginPath();g.arc(-.2,4.6,2.2,0,TAU);g.fill()},{bojo:2.6,brilho:.2});
};
telaDe('ursa',{sombra:66,raio:66,meio:28,claro:110,pinta(g,e,cx,pe){
 const m=e.mt,n=e.modo,t=e.ft,d=e.dir,k=e.arma||0,v=MOLE?.3:1,anda=Math.abs(e.vx)>.3&&e.onGround,ar=!e.onGround,W=Math.sin(e.fase*2);
 if(n==='rola'&&m>=22){const r=17.5,a=e.fase*2.2*d;for(const c of[1,0])bota(g,BI.urBola,cx,pe-r,a,1,1,c);return{olho:[cx,pe-r-8],topo:[cx,pe-40]}}
 const bate=n==='patada'&&e.atinge?1:0,alvo={y:n==='cansa'||n==='tonta'?3:n==='rola'?8*k:ar?-2:0,tr:n==='patada'?(bate?.34:-.2*k):n==='pandeiro'?-.22*k:n==='danca'&&!ar?.06:n==='cansa'?.16:n==='urra'||n==='vence'?-.12:0,ca:n==='urra'||n==='vence'?-.3:n==='cansa'||n==='tonta'?.3:n==='patada'&&!bate?-.1:0,
  a1:n==='patada'?(bate?-1.1:-2.8*k):n==='danca'||n==='vence'?(ar?-2.6:-1.7):n==='urra'?-2.2:n==='moedas'?-2.6*k-.3:-.5,a2:n==='pandeiro'?(k?-2.7*k:-1.2):n==='danca'||n==='vence'?(ar?-2.9:-1.9):n==='urra'?-2.4:n==='tonta'?-.1:-.9,pn:ar?-5:0,pf:ar?-3:0,sq:n==='danca'&&!ar?.9+.1*k:ar?1.05:1};
 const q=amacia(e,alvo,bate?.6:.3),dorme=n==='calma'||n==='volta',bal=(anda?W*.07:Math.sin(t*.06)*.02)*v+(n==='tonta'?Math.sin(t*.12)*.1:0)+(n==='danca'?Math.sin(t*.3)*.08*v:0),l=[],y0=pe-5+q.y+(anda?-Math.abs(W)*1.6:Math.sin(t*.07)*.5*v);
 g.save();g.translate(cx,y0);g.scale(d*(2-q.sq),q.sq);g.rotate(q.tr+bal);
 const pand=e.pand&&!e.pand.fim;
 l.push({p:BI.urBraco,x:12,y:-31,a:q.a2,sx:.95});if(!pand&&n!=='moedas')l.push({p:BI.pandeiro,x:12-Math.sin(q.a2)*22,y:-31+Math.cos(q.a2)*22,a:t*.02+(n==='danca'||k&&n==='pandeiro'?Math.sin(t*.9)*.3*v:0)});
 desenhaPecas(g,l);g.restore();
 g.save();g.translate(cx,pe);g.scale(d,1);desenhaPecas(g,[{p:BI.urPe,x:9+(anda?Math.cos(e.fase)*5:0),y:-2+q.pf-(anda?Math.max(0,Math.sin(e.fase))*3:0),a:ar?.4:0},{p:BI.urPe,x:-8-(anda?Math.cos(e.fase)*5:0),y:-2+q.pn-(anda?Math.max(0,-Math.sin(e.fase))*3:0),a:ar?.5:0}]);g.restore();
 g.save();g.translate(cx,y0);g.scale(d*(2-q.sq),q.sq);g.rotate(q.tr+bal);
 desenhaPecas(g,[{p:BI.urCorpo,x:0,y:0},{p:BI.urSaco,x:-14,y:-14,a:Math.sin(t*.1)*.1+bal*2,sx:1+Math.min(.5,(e.bolso||0)*.02),sy:1+Math.min(.5,(e.bolso||0)*.02)},{p:BI.urGola,x:2,y:-36},{p:BI.urCara,x:5,y:-45,a:q.ca+bal,d:.6},{p:BI.urChapeu,x:-1+Math.sin(q.ca)*8,y:-58,a:q.ca+bal-.12},{p:BI.urBraco,x:-13,y:-31,a:q.a1}]);
 g.restore();
 if(bate){g.save();g.translate(cx+d*8,pe-22);g.scale(d,1);for(let i=0;i<3;i++)meiaLua(g,36-i*6,4.6,-1.3,.9-i*.12,[[1,'#ff9a3c',.5],[.62,'#fff4d8',1]],1);g.restore()}
 return{olho:[cx+d*12,pe-54],boca:[cx+d*14,pe-42],topo:[cx+d*4,pe-70],sinal:n==='pandeiro'?[cx+d*18,pe-58]:[cx+d*12,pe-54]}
}});
/* ===== Zé Bolão ===== */
PINTA_CHEFE.tatu=()=>{
 const placas=(g,x0,x1,y0,y1,s,sem)=>{const r=sorte(sem);for(let y=y0;y<y1;y+=s)for(let x=x0+((y/s|0)&1?s*.5:0);x<x1;x+=s){g.fillStyle=`rgba(${r()<.5?'60,36,20':'255,232,190'},${.12+r()*.16})`;g.beginPath();g.arc(x,y,s*.42,0,TAU);g.fill();g.strokeStyle='rgba(50,28,16,.45)';g.lineWidth=.35;g.stroke()}};
 BI.taBola=peca(38,38,19,19,g=>{const S=new Path2D('M0-15.4C9-15.4 15.4-9 15.4 0C15.4 9 9 15.4 0 15.4C-9 15.4-15.4 9-15.4 0C-15.4-9-9-15.4 0-15.4Z');g.fillStyle=grad(g,-12,-14,12,14,'#d8b27c','#a87c4c','#6e4a2a');g.fill(S);g.save();g.clip(S);placas(g,-16,16,-16,16,3.1,3);for(const x of[-3.6,0,3.6]){risca(g,`M${x-5}-16Q${x+4} 0 ${x-5} 16`,'#4a2c18',1.5);risca(g,`M${x-3.8}-16Q${x+5.2} 0 ${x-3.8} 16`,'rgba(255,236,200,.45)',.6)}g.restore();enche(g,'M9.4-6C14-5 15.4-1.6 15.2 1.4C15 4.4 12.4 6 9.8 5.6C8.4 2 8.4-2.4 9.4-6Z','#8a6038');risca(g,'M9.8-5.6C8.8-2 8.8 2 10 5.2','#4a2c18',.9)},{bojo:9,brilho:.45,grao:.2});
 BI.taCasco=peca(48,34,24,27,g=>{const S=new Path2D('M-20 3C-22-10-12-22 1-22.6C13-23 21-13 20 2C14 5-14 6-20 3Z');g.fillStyle=grad(g,-6,-22,6,5,'#d8b27c','#a87c4c','#6e4a2a');g.fill(S);g.save();g.clip(S);placas(g,-22,-5,-24,6,3.1,7);placas(g,7,22,-24,6,3.1,8);for(let i=0;i<4;i++){const x=-5.4+i*3.8;risca(g,`M${x}-24Q${x+2.6}-10 ${x-.6} 6`,'#4a2c18',1.5);risca(g,`M${x+1.2}-24Q${x+3.8}-10 ${x+.6} 6`,'rgba(255,236,200,.5)',.6)}risca(g,'M-21 1.6C-10 5 10 4.4 21 .6','#4a2c18',1.6);g.restore()},{bojo:9,brilho:.45,grao:.2});
 BI.taCara=peca(30,24,7,14,g=>{for(const x of[-1,3.4]){enche(g,`M${x-1.6}-6C${x-3}-12 ${x+1.4}-13 ${x+2.4}-6.6Z`,x<0?'#8a6040':'#a87850')}enche(g,'M-5-4C-3-8.4 4-8 8-4.6C12-3 17-1.4 19 1C20 3 18.6 4.6 16 4.6C10 5.6 0 6-4 3.4C-6 1-6-2-5-4Z',grad(g,0,-7,0,6,'#c89a68','#8a6038'));g.save();g.clip(new Path2D('M-5-5C-3-9 4-8 9-4L6 1L-5 1Z'));placas(g,-6,10,-9,2,2.4,4);g.restore();g.fillStyle='#1b0f10';g.beginPath();g.ellipse(18,.8,1.7,1.3,0,0,TAU);g.fill();risca(g,'M8 4C11 4.4 14 4.2 16.4 3.6','#3a1f12',.7);olhinho(g,6.6,-2.4,1.9)},{bojo:3.6,brilho:.35});
 BI.taPata=peca(14,16,6,3,g=>{enche(g,'M-3.4-1.6C-4.4 3-3.6 7-2.6 9L3.4 9C4.4 6 4 1 2.8-1.6Z',grad(g,-3,0,3,0,'#b88a58','#6e4a2a'));for(const x of[-1.8,.6,3])enche(g,`M${x-.9} 8L${x+3.4} 11L${x+.9} 8Z`,'#f0e4c8')},{bojo:2.4,brilho:.3});
 BI.taTubo=tabelaTubo(['#a87c4c','#8a6038','#5a3c22'],6);
};
telaDe('tatu',{sombra:62,raio:60,meio:18,claro:104,pinta(g,e,cx,pe){
 const n=e.modo,m=e.mt,d=e.dir,k=e.arma||0,t=e.ft,v=MOLE?.3:1,bola=n==='rola'||n==='salto'&&(m>12||!e.onGround);
 if(bola){const z=n==='rola'&&k?Math.sin(t*1.4)*.6*v:0,s=n==='salto'&&e.onGround?1+.08*k:1;for(const c of[1,0])bota(g,BI.taBola,cx+z,pe-15*(2-s),(e.giro||0)*(n==='rola'?1:1),d*s,2-s,c);if(Math.abs(e.vx)>3.4)riscos(g,cx,pe-15,e.vx>0?0:Math.PI,.8);return{olho:[cx+d*8,pe-24],topo:[cx,pe-38]}}
 const anda=Math.abs(e.vx)>.2,W=Math.sin(e.fase),de=n==='tonta',q=amacia(e,{y:n==='cansa'?2:0,tr:n==='cava'?.14:n==='urra'||n==='vence'?-.2:de?.05:0,ca:n==='urra'||n==='vence'?-.4:n==='cansa'?.25:n==='cava'?.3:0},.3),dorme=n==='calma';
 g.save();g.translate(cx,pe+q.y);g.scale(d,1);
 if(de){g.translate(0,-13);g.rotate(Math.PI+Math.sin(t*.1)*.16*v);g.translate(0,13)} // de barriga para cima, balançando
 g.rotate(q.tr);
 const pat=(x,f,a=0)=>({p:BI.taPata,x:x+(anda?Math.cos(e.fase+f)*3.4:0)+(n==='cava'&&k?Math.sin(t*.9+f)*2*v:0),y:-8-(anda?Math.max(0,Math.sin(e.fase+f))*2.4:0)+(de?-1+Math.sin(t*.4+f)*1.6*v:0),a:a+(de?Math.sin(t*.4+f)*.4*v:0)}),rab=[];for(let i=0;i<=9;i++){const u=i/9;rab.push({x:-18-u*16,y:-7+u*5+Math.sin(t*.08-u*3)*1.6*v*u,w:5.4*(1-u*.8)})}
 desenhaPecas(g,[pat(11,2),pat(-9,1),{f:(g,f)=>tuboVivo(g,f,rab,BI.taTubo)},{p:BI.taCara,x:16,y:-13+(anda?W*.6:0),a:q.ca+(dorme?.3:0)},{p:BI.taCasco,x:0,y:-5+(anda?Math.abs(W)*-.8:Math.sin(t*.06)*.4*v),d:.6},pat(14,0,-.1),pat(-12,3.4)]);
 g.restore();const a=q.ca+q.tr;
 return{olho:[cx+d*23,pe-16],boca:[cx+d*32,pe-12],topo:[cx,pe-36]}
}});
