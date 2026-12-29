/* ---------- tesouros: poderes, lascas de rapadura, pedra de amolar e rótulos ---------- */
function pintaTesouros(){
 const vm='#c8372c',cr='#f4e2bb';
 /* cabaça com corda: agora ele boia */
 BI.cabaca=peca(20,27,10,15,g=>{enche(g,'M-2-12.4C-3-10-1.6-8.6-2.4-7C-4.6-5.8-5-2.6-3-.8C-6.8 .4-8 4-6.8 7C-5 10.6 5 10.6 6.8 7C8 4 6.8 .4 3-.8C5-2.6 4.6-5.8 2.4-7C1.6-8.6 3-10 2-12.4Z',grad(g,-7,0,7,0,'#f0cf8a','#d8a24a','#9a6426'));risca(g,'M-3.4-.9C-1.4 .1 1.4 .1 3.4-.9',vm,1.5);risca(g,'M-3.2-.5C-6 2.4-6.6 5.4-6 8',vm,.7);g.fillStyle='#5a3414';g.beginPath();g.ellipse(0,-12.3,1.9,1.1,0,0,TAU);g.fill();for(let i=0;i<5;i++)risca(g,`M${-4.4+i*2.2} 4.4L${-3.6+i*2.2} 6`,'rgba(110,60,20,.6)',.5)},{bojo:4,brilho:.7});
 /* candeeiro de lata */
 BI.candeeiro=peca(20,27,10,16,g=>{risca(g,'M-4.6-8.6C-6-14.6 6-14.6 4.6-8.6','#8d9a92',1);enche(g,'M-5.6 8.6C-7 5-6.4 1-3.4-.6L3.4-.6C6.4 1 7 5 5.6 8.6Z',grad(g,-6,0,6,0,'#d8b060','#a87a30','#6a4818'));enche(g,'M-3.2-1C-4.8-4-3.6-7.6-2-9.4L2-9.4C3.6-7.6 4.8-4 3.2-1Z','rgba(255,240,196,.85)');enche(g,'M-.2-2C-2.2-3.8-.6-5.6 .2-7.6C1.6-5.4 2-3.4-.2-2Z','#ff8a2a');enche(g,'M0-2.2C-.9-3.2-.2-4.4 .3-5.4C.9-4.2 1-3 0-2.2Z','#fff2b0');g.fillStyle='#8a6424';g.fillRect(-3,-10.6,6,1.8);g.fillRect(-3.6,-1.4,7.2,1.6)},{bojo:2.6,brilho:.8});
 /* lixa de riscar dos dois lados */
 BI.lixa=peca(24,20,12,10,g=>{g.save();g.rotate(-.32);enche(g,'M-9-4.6L9-4.6L9 4.6L-9 4.6Z',grad(g,0,-5,0,5,'#e0b070','#a87840'));enche(g,'M-8-3L8-3L8 3L-8 3Z','#5a1c16');pinta_(g,-8,8,-3,3,70,9,['rgba(220,120,90,.7)','rgba(20,4,4,.6)'],.2,.3);risca(g,'M-6 1.6L6-1.6M-5.4-1.4L6.4 1.4','#ffd27a',.7);g.restore();for(const[x,y]of[[8.6,-6.4],[10,-3],[5.4,-8]])risca(g,`M${x} ${y}l1.6-1.4`,'#ff9a3a',.8)},{bojo:1.6,brilho:.3,grao:.5});
 /* lasca de rapadura: com quatro, o doce fica inteiro e chama mais uma mosquinha */
 BI.lasca=peca(22,18,11,9.4,g=>{const S='M-8.4-1.6L-5.8-5.6L4.6-6.6L8.6-3.4L8 3.4L5.2 5.4L2.4 4L.4 6.2L-6.8 5.6L-8.8 3Z';enche(g,S,grad(g,-8,-6,8,6,'#e0a058','#b06a2c','#6e3a16'));g.save();g.clip(new Path2D(S));enche(g,'M-8.4-1.6L-5.8-5.6L4.6-6.6L8.6-3.4L4.4-1.4L-3-.4Z','#f0c07c');risca(g,'M-3-.4L-3.4 6M4.4-1.4L5 5.6','rgba(80,36,10,.5)',.6);const r=sorte(21);for(let i=0;i<44;i++){g.fillStyle=r()<.5?'rgba(255,226,170,.7)':'rgba(90,40,12,.45)';g.fillRect(-9+r()*18,-7+r()*14,.5+r()*.5,.5+r()*.5)}g.restore();risca(g,'M.6 6L1.6 3.4L4.4 2.6','rgba(60,26,8,.6)',.6)},{bojo:2,brilho:.5,grao:.4});
 /* renda de bilro, para forrar a caixa */
 BI.renda=peca(26,26,13,13,g=>{for(let i=0;i<12;i++){const a=i/12*TAU;g.fillStyle='#fbf4e6';g.beginPath();g.arc(Math.cos(a)*8.6,Math.sin(a)*8.6,2.5,0,TAU);g.fill()}g.fillStyle='#fbf4e6';g.beginPath();g.arc(0,0,8.8,0,TAU);g.fill();g.fillStyle='#c4392b';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.arc(Math.cos(a)*8.8,Math.sin(a)*8.8,.8,0,TAU);g.fill()}for(let i=0;i<8;i++){const a=i/8*TAU;g.beginPath();g.ellipse(Math.cos(a)*5,Math.sin(a)*5,1.9,.9,a,0,TAU);g.fill()}g.beginPath();g.arc(0,0,1.7,0,TAU);g.fill();g.strokeStyle='#c4392b';g.lineWidth=.4;g.beginPath();g.arc(0,0,7.3,0,TAU);g.stroke()},{bojo:1.2,brilho:.2});
 /* olho do boitatá */
 BI.olhoFogo=peca(24,24,12,12,g=>{enche(g,'M0-10C3-6 9-6 10 0C10 6 5 10 0 10C-5 10-10 6-10 0C-9-4-5-4-4-7C-2-5-1-7 0-10Z',grad(g,0,-10,0,10,'#ffe26a','#ff9a2a','#d8401c'));g.fillStyle='#fff6d0';g.beginPath();g.ellipse(0,1.4,6,5,0,0,TAU);g.fill();g.fillStyle='#e8641c';g.beginPath();g.arc(0,1.4,3.8,0,TAU);g.fill();g.fillStyle='#1b0f10';g.beginPath();g.ellipse(0,1.4,1.2,3.4,0,0,TAU);g.fill()},{bojo:3,brilho:.8});
 /* a cantiga da volta: uma cauda que virou nota */
 BI.cantiga=peca(26,28,13,18,g=>{risca(g,'M5 4L5-12C9-12 11-9 10-5','#2fc0d8',2.2);g.fillStyle='#2fc0d8';g.beginPath();g.ellipse(1.6,5,4.4,3.2,-.3,0,TAU);g.fill();risca(g,'M-8 2C-11-3-6-6-8-11M-3-2C-5-5-2-8-3-12','#ffd76a',1.3)},{bojo:2,brilho:.6});
 /* pedra de amolar */
 BI.amolar=peca(24,17,12,9,g=>{enche(g,'M-9.6 4L-8-3.4L7-5L9.6 1.4L8.6 4.6L-8.4 6Z',grad(g,0,-5,0,6,'#c0ccd0','#8a989e','#58656c'));enche(g,'M-8-3.4L7-5L8.2-1.6L-8.8 .2Z','#dfe8ea');risca(g,'M-5-2L3.6-3','#ffffff',.6);pinta_(g,-8,8,0,5,18,4,['rgba(40,50,56,.5)'],.2,.4);for(const x of[-10,9.8])risca(g,`M${x}-5l${x<0?-1.4:1.4}-1.6`,'#ffe9a8',.8)},{bojo:1.6,brilho:.7});
 /* carranca de proa: cara de pau que assusta o que mora no rio */
 BI.carranca=[['#a8482e','#f0c04a','#2f6f5a'],['#3f6f8a','#e8d4a0','#c4392b'],['#7a5aa0','#f0c04a','#d86a3a']].map(([a,b,c],i)=>peca(28,30,14,16,g=>{
  enche(g,'M-8-7C-10-13 -4-14.6 0-13C4-14.6 10-13 8-7Z',c);for(let k=0;k<5;k++)risca(g,`M${-6+k*3}-8L${-7+k*3.4}-13`,'rgba(20,10,8,.5)',.8);
  enche(g,'M-9-7C-11-1-9.6 5-6 9.6C-3 12.4 3 12.4 6 9.6C9.6 5 11-1 9-7C4-9.6-4-9.6-9-7Z',grad(g,-9,0,9,0,a,a,'#3a1a10'));
  for(const s of[-1,1]){g.fillStyle='#fff6e0';g.beginPath();g.ellipse(s*4,-3,3,2.6,0,0,TAU);g.fill();g.fillStyle='#160a08';g.beginPath();g.arc(s*3.6,-2.8,1.3,0,TAU);g.fill();risca(g,`M${s*1.4}-6.6L${s*7.6}-6`,'#160a08',1.4);enche(g,`M${s*9}-5L${s*13}-9L${s*10.4} 0Z`,c)}
  enche(g,'M-2 0C-3.4 3 3.4 3 2 0L0-3Z',b);enche(g,'M-6.6 4.4C-3 3.2 3 3.2 6.6 4.4C6 9.4-6 9.4-6.6 4.4Z','#3a0a08');for(let k=0;k<5;k++){enche(g,`M${-5.4+k*2.3} 4.2L${-4.3+k*2.3} 6.8L${-3.2+k*2.3} 4Z`,'#fff6dc');if(k<4)enche(g,`M${-4+k*2.3} 8L${-3+k*2.3} 6L${-2+k*2.3} 8Z`,'#fff6dc')}
  if(i===1)risca(g,'M-3 10L-3.4 13M0 11L0 14M3 10L3.4 13',b,1.2)},{bojo:3.6,brilho:.45,grao:.3}));
}
/* ===== rótulos de caixa de fósforo ===== xilogravura de duas cores: papel e tinta preta */
const PAPEL_ROT={varanda:'#f0b43c',fumaca:'#c8d0cc',arrasta:'#e8683a',prea:'#c9a05a',grilo:'#8fc05a',palha:'#f0d060',sebo:'#f0e0b0',bode:'#d85a4a',corisco:'#7a9ae0',couro:'#c98a4a',mandacaru:'#6fb070',rabo:'#6fc8d0',estopa:'#e8d8b8',dormida:'#f08040',fole:'#d8506a',ima:'#e8c050',vagalume:'#5a7ab0',santo:'#a8c8f0',xodo:'#f09aa8',seteanos:'#e8c84a',bocalivre:'#9ad07a',saojoao:'#f2a04a',fiado:'#e4d8b8',cochilo:'#8fb8e0',cabracega:'#f0a0b8'};
const DESENHO_ROT={
 varanda:g=>{risca(g,'M-9-6C-6 6 6 6 9-6','#160a08',2.2);risca(g,'M-9-6L-9-9M9-6L9-9','#160a08',1.4);for(let i=-3;i<4;i++)risca(g,`M${i*2.2} ${3.4-Math.abs(i)*.9}l0 3`,'#160a08',.8)},
 fumaca:g=>{risca(g,'M-1 9C-6 5 6 3 1-1C-4-4 5-7 0-10M4 8C1 5 8 3 5-1M-5 8C-8 4-2 2-5-2','#160a08',1.6)},
 arrasta:g=>{enche(g,'M-9 3C-6-1-2-1 1-3C4-1 8 1 9 4L9 6L-9 6Z','#160a08');risca(g,'M-3 0L1 4M1-2L4 3',PAPEL_ROT.arrasta,1.1);for(let i=0;i<4;i++)enche(g,`M${-8+i*4.4} 7L${-6.6+i*4.4} 10.4L${-5+i*4.4} 7Z`,'#160a08')},
 prea:g=>{enche(g,'M-9 5C-10-1-3-4 2-3C5-5 9-2 10 1C9 4 6 5 6 6L-7 6Z','#160a08');g.fillStyle=PAPEL_ROT.prea;g.beginPath();g.arc(6,-.4,.9,0,TAU);g.fill();risca(g,'M-7 0C-4-2 0-2 2-1',PAPEL_ROT.prea,.7);risca(g,'M-13 0L-10 0M-13 3L-10 3','#160a08',1)},
 grilo:g=>{enche(g,'M-8 1C-4-3 4-3 8-1C8 2 2 4-8 1Z','#160a08');risca(g,'M-1 1L-6-7L-10 6M3 1L5 6M6 0L8 5M7-2C9-7 11-7 12-8','#160a08',1.3)},
 palha:g=>{for(let i=-4;i<5;i++)risca(g,`M${i*.5} 8Q${i*.8} 0 ${i*2.1}-9`,'#160a08',1);risca(g,'M-3.4 2L3.4 2','#160a08',2.4)},
 sebo:g=>{enche(g,'M-6 7C-7 0-4-3 0-3C4-3 7 0 6 7Z','#160a08');risca(g,'M0-3C-1-6 2-7 0-10','#160a08',1.3);risca(g,'M-3 1L-3 5M0 0L0 5M3 1L3 5',PAPEL_ROT.sebo,.8)},
 bode:g=>{enche(g,'M-4-3C-7-4-9-7-7-10C-6-7-3-6-1-5L1-5C3-6 6-7 7-10C9-7 7-4 4-3C5 1 3 5 0 7C-3 5-5 1-4-3Z','#160a08');enche(g,'M-1.6 6L0 11L1.6 6Z','#160a08');g.fillStyle=PAPEL_ROT.bode;for(const s of[-1,1]){g.beginPath();g.ellipse(s*2,-.6,.9,.6,0,0,TAU);g.fill()}},
 corisco:g=>enche(g,'M3-10L-6 1L-1 1L-4 10L6-2L1-2L5-10Z','#160a08'),
 couro:g=>{enche(g,'M-10 3C-8-1-5-1-5-3C-5-8 5-8 5-3C5-1 8-1 10 3C5 6-5 6-10 3Z','#160a08');estrela(g,0,-3,2.4,5,.45);g.fillStyle=PAPEL_ROT.couro;estrela(g,0,-2.8,2,5,.45);g.fill()},
 mandacaru:g=>{risca(g,'M0 9L0-9','#160a08',4);risca(g,'M0 3L-6 3L-6-4M0 0L6 0L6-6','#160a08',3);risca(g,'M0 8L0-8M-6 2L-6-3M6-1L6-5',PAPEL_ROT.mandacaru,.6)},
 rabo:g=>{risca(g,'M-9 6C-2 8 0 2-3 0C-7-3-1-8 3-5C7-2 2 3 8 4','#160a08',2.6)},
 estopa:g=>{for(let i=0;i<9;i++){g.save();g.rotate(i*.7);risca(g,`M-7 0Q0 ${3-i%3*3} 7 0`,'#160a08',.9);g.restore()}},
 dormida:g=>{enche(g,'M-9 7C-6 2-2 4 0 1C3 4 7 2 9 7Z','#160a08');risca(g,'M0-1C-3-4 2-6 0-10M-5 0C-6-3-3-4-5-7M5 0C4-3 7-4 5-7','#160a08',1.1)},
 fole:g=>{enche(g,'M-10-5L-5-6L-5 6L-10 5ZM10-5L5-6L5 6L10 5Z','#160a08');for(let i=0;i<5;i++)risca(g,`M${-4+i*2}-6L${-3+i*2} 6`,'#160a08',1);for(let i=0;i<3;i++){g.fillStyle=PAPEL_ROT.fole;g.beginPath();g.arc(7.6,-3+i*3,.8,0,TAU);g.fill()}},
 ima:g=>{enche(g,'M-7 8C-9 2-6 0-5-2L-5-8L-3-8L-2.6-2L-1.6-9L.6-9L.6-2L2.4-8.4L4.4-8L3.6-1L6-5L7.6-4L5 4C4 7 2 8 1 9Z','#160a08');g.fillStyle=PAPEL_ROT.ima;g.beginPath();g.arc(-1,3,2.6,0,TAU);g.fill();g.fillStyle='#160a08';estrela(g,-1,3,1.6,5,.45);g.fill()},
 vagalume:g=>{enche(g,'M-2-5C2-7 5-3 3 0C2 6-4 8-5 3C-5 0-5-3-2-5Z','#160a08');g.fillStyle='#fff2a0';g.beginPath();g.ellipse(-2,3.6,2.4,3,.3,0,TAU);g.fill();for(let i=0;i<5;i++){const a=1.2+i*.5;risca(g,`M${-2+Math.cos(a)*5} ${4+Math.sin(a)*5}L${-2+Math.cos(a)*7.6} ${4+Math.sin(a)*7.6}`,'#fff2a0',.9)}},
 xodo:g=>{enche(g,'M0 9C-12 1-9-9-3-8C-1-8 0-6 0-5C0-6 1-8 3-8C9-9 12 1 0 9Z','#160a08');risca(g,'M-4-2C-2-5 1-3 0 0C-1 3 3 4 4 1',PAPEL_ROT.xodo,1.3)},
 seteanos:g=>{g.strokeStyle='#160a08';g.lineWidth=2.2;for(let i=0;i<7;i++){const a=-Math.PI/2+i/7*TAU;g.beginPath();g.moveTo(Math.cos(a)*4.6,Math.sin(a)*4.6);g.lineTo(Math.cos(a)*9,Math.sin(a)*9);g.stroke()}g.fillStyle='#160a08';g.beginPath();g.arc(0,0,4.4,0,TAU);g.fill();risca(g,'M-1.8-2L2-2L-.4 2.4',PAPEL_ROT.seteanos,1.1)},
 santo:g=>{enche(g,'M-6 9C-6 1-4-3 0-4C4-3 6 1 6 9Z','#160a08');g.fillStyle='#160a08';g.beginPath();g.arc(0,-5.6,2.8,0,TAU);g.fill();g.strokeStyle='#160a08';g.lineWidth=.9;g.beginPath();g.arc(0,-6,5.2,0,TAU);g.stroke();risca(g,'M-2.4 2L2.4 2M0 0L0 6',PAPEL_ROT.santo,.9)}
};
Object.assign(DESENHO_ROT,{
 // a mosquinha vai e volta
 bocalivre:g=>{enche(g,'M-4 3C-7.4 1.6-7-3-3-3C1.6-3.4 4.4 0 3.6 2.4C2.4 5-1.4 4.6-4 3Z','#160a08');g.fillStyle='#160a08';g.beginPath();g.arc(5,.4,2.8,0,TAU);g.fill();for(const[x,a]of[[-2.4,-.7],[.8,-.1]]){g.save();g.translate(x,-2);g.rotate(a);g.beginPath();g.ellipse(0,-4,2,4.4,0,0,TAU);g.fill();g.fillStyle=PAPEL_ROT.bocalivre;g.beginPath();g.ellipse(0,-4.2,.8,2.8,0,0,TAU);g.fill();g.fillStyle='#160a08';g.restore()}g.fillStyle=PAPEL_ROT.bocalivre;g.beginPath();g.arc(5.8,-.2,1.1,0,TAU);g.fill();risca(g,'M8.6 5C5 10.4-5 10.6-9 5.4','#160a08',1.5);enche(g,'M-10.6 8.4L-10.6 2.4L-5.8 5.4Z','#160a08')},
 // fogueira com estrela em cima
 saojoao:g=>{g.fillStyle='#160a08';estrela(g,0,-6.6,4.6,5,.44);g.fill();enche(g,'M0-1C-5 3-4 7 0 7C4 7 5 3 0-1Z','#160a08');enche(g,'M0 2.4C-2 4.2-1.6 6 0 6C1.6 6 2 4.2 0 2.4Z',PAPEL_ROT.saojoao);risca(g,'M-8 10L8 6M-8 6L8 10','#160a08',2);for(const s of[-1,1]){risca(g,`M${s*7} 1L${s*9}-1M${s*8} -5L${s*10}-6`,'#160a08',1)}},
 // caderneta e lápis
 fiado:g=>{enche(g,'M-8-9L5-9L5 8L-8 8Z','#160a08');for(let i=0;i<4;i++)risca(g,`M-5.6 ${-5.4+i*3.6}L${[2.4,.6,2.6,-1][i]} ${-5.4+i*3.6}`,PAPEL_ROT.fiado,1.1);for(let i=0;i<5;i++){g.fillStyle=PAPEL_ROT.fiado;g.beginPath();g.arc(-7,-7+i*3.4,.6,0,TAU);g.fill()}g.save();g.translate(6,2);g.rotate(.5);g.fillStyle=PAPEL_ROT.fiado;g.fillRect(-2.6,-9.4,5.2,16);g.fillStyle='#160a08';g.fillRect(-1.6,-8.4,3.2,12);enche(g,'M-1.6 4.2L1.6 4.2L0 8.4Z','#160a08');g.restore()},
 // rede armada e o sono saindo dela
 cochilo:g=>{risca(g,'M-10-3C-7 8 7 8 10-3','#160a08',3);enche(g,'M-6 2C-4-2 4-2 6 2C4 6-4 6-6 2Z','#160a08');risca(g,'M-10-3L-11-7M10-3L11-7','#160a08',1.4);for(const[x,y,s]of[[-3,-3.4,1],[2.4,-6,1.5]])risca(g,`M${x-1.6*s} ${y-1.8*s}L${x+1.6*s} ${y-1.8*s}L${x-1.6*s} ${y+1.4*s}L${x+1.6*s} ${y+1.4*s}`,'#160a08',1.2)},
 // cabrinha de olho vendado
 cabracega:g=>{enche(g,'M-6-3C-8-8-8-10-6-11C-5-8-4-6-2.6-5.4L2.6-5.4C4-6 5-8 6-11C8-10 8-8 6-3C6.6 3 3 8 0 8C-3 8-6.6 3-6-3Z','#160a08');enche(g,'M-7.4-2.6L7.4-2.6L7.4 1L-7.4 1Z',PAPEL_ROT.cabracega);risca(g,'M-7.4-2.6L7.4-2.6M-7.4 1L7.4 1','#160a08',.8);risca(g,'M7-1L11-4M7-1L11 2.4','#160a08',1.6);g.fillStyle=PAPEL_ROT.cabracega;for(const s of[-1,1]){g.beginPath();g.arc(s*1.4,4.6,.6,0,TAU);g.fill()}enche(g,'M-1.4 7.6L0 11L1.4 7.6Z','#160a08')}
});
/* um rótulo inteiro, no tamanho pedido (largura w; a altura acompanha) */
function rotulo(g,id,x,y,w,ap=0){const k=w/26;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#1b0f10';g.beginPath();g.roundRect(-13.6,-17.6,27.2,35.2,1.6);g.fill();g.fillStyle=PAPEL_ROT[id]||'#d8c090';g.beginPath();g.roundRect(-12.6,-16.6,25.2,33.2,1);g.fill();g.strokeStyle='#160a08';g.lineWidth=.8;g.strokeRect(-10.8,-14.8,21.6,29.6);
 g.save();g.translate(0,-3);g.lineCap=g.lineJoin='round';DESENHO_ROT[id]?.(g);g.restore();g.fillStyle='#160a08';g.fillRect(-9.4,10,18.8,2.6);g.fillStyle=PAPEL_ROT[id]||'#d8c090';for(let i=0;i<5;i++)g.fillRect(-7.6+i*3.4,10.9,1.8,.8);
 if(ap){g.globalAlpha=ap;g.fillStyle='#1b0f10';g.fillRect(-13.6,-17.6,27.2,35.2);g.globalAlpha=1}g.restore()}
/* os poderes e achados novos, no pedestal e na barra */
const VIVO_NOVO={renda:['renda',0,0],lado:['renda',0,0],olho:['olhoFogo',0,0],fio:['amolar',0,0],cantiga:['cantiga',0,2],cabaca:['cabaca',0,2],candeeiro:['candeeiro',0,2],riscada:['lixa',0,0],lasca:['lasca',0,0],amolar:['amolar',0,0]};
