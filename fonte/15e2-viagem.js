/* ---------- a viagem no caminhãozinho de Seu Barrica: uma gravura comprida, que corre enquanto o outro lugar é pintado.
   O papel tem a cor da região de chegada, como capa de folheto ---------- */
let carona=null; // {t, de, para, dir, x: quanto rodou, v, chega: em que ponto ele para, sai: já está escurecendo}
const QUADRAS={
 v1:['Voltar pra Rua do Meio','é coisa que não se apressa:','Barrica freia no canto','e a conversa já começa.'],
 a4:['Sobe a serra, caminhão,','que o Mirante fica em cima;','quem tem medo de ladeira','fecha o olho e puxa a rima.'],
 g:['Na boca da gruta escura','o dia para e se agacha;','por isso leve consigo','um palito e a sua caixa.'],
 k3:['Umbuzeiro guarda sombra','pra quem vem e pra quem vai;','Barrica desce e cochila','até ver se um umbu cai.'],
 u2:['Canoa em cima do seco','não tem pressa de partir;','diz que a água é quem demora,','e ela espera sem dormir.'],
 e2:['Bagaceira tem de tudo:','resto, sobra e assombração;','Barrica deixa o farol','aceso, por precaução.'],
 b3:['Lá no Olho do Brejo chove','de manhã e de noitinha;','quem chega leva de graça','folha, reza e uma sombrinha.'],
 w1:['Carranca de cara feia','só assusta quem vacila;','Barrica olha pro lado','e estaciona na fila.']
};
const ESTRADA=(()=>{
 const X=XL,{K,P,V,O,A,goiva,forma,linha,bola}=X,W=640,ALT=190,VERDE='#6d8a3a',BARRO='#b06a3c';
 const PAPEL={vila:'#f3d38a',serra:'#f0c09c',gruta:'#b6d2c6',caatinga:'#efdfba',acude:'#b1cfda',engenho:'#d9c3dc',brejo:'#c7d8a2',olho:'#a8d9d3'};
 const PASSO=620,VAO=118; // largura de um lugar e distância entre as coisas da beira da estrada
 /* ---- o que se vê de cada lugar: x de 0 a 560, chão em y = 0 ---- */
 const morro=(g,ps,c,o={})=>forma(g,X.rude(ps,2.4,13,o.sem??3),c,{l:o.l??2.6,d:0});
 const cerca=(g,x,n,s=1)=>{for(let i=0;i<n;i++)linha(g,`M${x+i*15*s} 2l${(i%3-1)*1.5} ${-26*s-(i%2)*4}`,K,3.4);linha(g,`M${x-5} ${-10*s}h${n*15*s-5}M${x-5} ${-20*s}h${n*15*s-5}`,K,1.5)};
 const cana=(g,x,h,s=1)=>{const v=s*(3+h*.05);linha(g,`M${x} 3Q${x+v*.3} ${-h*.5} ${x+v} ${-h}`,K,6.4);linha(g,`M${x} 3Q${x+v*.3} ${-h*.5} ${x+v} ${-h}`,VERDE,3.4);for(let i=1;i<h/15;i++)linha(g,`M${x-2.6+v*(i*15/h)**2} ${-i*15}h5.4`,K,1.3);for(const[a,b,c]of[[-24,-6,.7],[22,-10,.8],[-16,-26,1],[17,-24,.94]])forma(g,`M${x+v*c} ${-h*c}Q${x+v*c+a*.5} ${-h*c+b-12} ${x+v*c+a} ${-h*c+b+9}Q${x+v*c+a*.4} ${-h*c+b} ${x+v*c} ${-h*c+3}Z`,VERDE,{l:1.3,d:.5})};
 const pe=(g,x,h,r,c=VERDE,sem=1)=>{const q=sorte(sem*31+7);forma(g,`M${x-5} 3L${x-3} ${-h*.6}L${x+3} ${-h*.6}L${x+6} 3Z`,K,{l:1,d:0});const ps=[];for(let i=0;i<13;i++){const a=i/13*TAU,z=r*(.86+q()*.26);ps.push([x+Math.cos(a)*z*1.12,-h+Math.sin(a)*z*.82])}const b=new Path2D();ps.forEach(([a,b_],i)=>{const[c_,d]=ps[(i+1)%13];if(!i)b.moveTo((a+ps[12][0])/2,(b_+ps[12][1])/2);b.quadraticCurveTo(a,b_,(a+c_)/2,(b_+d)/2)});b.closePath();g.fillStyle=c;g.fill(b);g.save();g.clip(b);g.fillStyle=goiva(null,K,-.7,64,1.7,8+sem);g.beginPath();g.ellipse(x+r*.42,-h+r*.34,r*1.05,r*.86,0,0,TAU);g.fill();g.restore();g.strokeStyle=K;g.lineWidth=2.4;g.stroke(b)};
 const palmeira=(g,x,h,s=1)=>{linha(g,`M${x} 3Q${x+5*s} ${-h*.5} ${x+2*s} ${-h}`,K,6.4);for(let i=1;i<h/9;i++)linha(g,`M${x-2+4*s*Math.sin(i*9/h*Math.PI)} ${-i*9}h5`,P,1);for(let i=0;i<11;i++){const a=-Math.PI*1.12+i/10*Math.PI*1.24,l=36,X_=x+2*s+Math.cos(a)*l,Y_=-h+Math.sin(a)*l*.8+Math.abs(Math.cos(a))*11;forma(g,`M${x+2*s} ${-h}Q${x+2*s+Math.cos(a)*l*.55-3} ${-h+Math.sin(a)*l-5} ${X_} ${Y_}Q${x+2*s+Math.cos(a)*l*.5+2} ${-h+Math.sin(a)*l*.7+4} ${x+2*s} ${-h}Z`,i%2?VERDE:K,{l:1.2,d:0})}};
 const pedra=(g,x,w,h,c=BARRO,sem=2)=>morro(g,[[x-w/2,3],[x-w*.42,-h*.6],[x-w*.16,-h],[x+w*.2,-h*.92],[x+w*.44,-h*.44],[x+w/2,3],[x-w/2,3]],goiva(c,K,-.6,54,1.4,sem),{sem,l:2.4});
 /* carranca de proa: cara brava, dente de papel, olho arregalado */
 const carranca=(g,x,s,vira)=>{g.save();g.translate(x,0);g.scale(s*vira,s);forma(g,'M-22 3L-20-34L20-34L24 3Z',goiva(BARRO,K,Math.PI/2,40,1.5,4),{d:0});
  forma(g,'M-24-34C-34-58-32-92-14-106C2-116 22-108 26-92L34-70C36-60 30-54 26-52L28-34Z',V,{d:0,l:3});forma(g,'M-24-34C-40-48-46-84-26-108C-24-90-14-100-12-112C-2-104 6-112 8-122C18-112 30-104 26-92C10-104-8-98-14-82C-20-66-14-48-10-34Z',K,{d:0,l:1});
  bola(g,11,-82,8.6,9.4);bola(g,11,-82,7,7.8,P);bola(g,13,-80.6,3.2,3.8);linha(g,'M0-96L24-92',K,4.4);forma(g,'M22-76L38-70L34-62L22-64Z',O,{l:2,d:0});forma(g,'M-6-60L32-58L30-40L-2-38Z',K,{d:0,l:2});for(let i=0;i<5;i++){forma(g,`M${-3+i*7}-58.6L${3+i*7}-58.4L${i*7}-50Z`,P,{l:.8,d:0});forma(g,`M${-1+i*6.4}-39.6L${5+i*6.4}-40L${2+i*6.4}-47Z`,P,{l:.8,d:0})}g.restore()};
 const LUGAR={
  vila(g){X.casa(g,8,2,84,58,O,{porta:.3,jan:[.74]});X.casa(g,104,2,68,66,P,{porta:.7,jan:[.3],barra:A});X.capela(g,222,2,1.5,0);X.casa(g,276,2,80,56,V,{porta:.28,jan:[.72],barra:O});X.casa(g,368,2,92,64,A,{porta:.5,jan:[.18,.82],barra:V});X.casa(g,474,2,76,52,O,{porta:.68,jan:[.28]});X.bandeiras(g,26,-104,222,-122,0,10,14);X.bandeiras(g,222,-122,424,-108,30,11,16)},
  serra(g){morro(g,[[6,3],[22,-58],[52,-92],[96,-100],[168,-98],[196,-60],[222,3],[6,3]],goiva(V,K,-.35,80,1.7,4),{sem:9,l:3});morro(g,[[290,3],[304,-86],[330,-128],[392,-138],[470,-134],[500,-84],[526,3],[290,3]],goiva(BARRO,K,.3,84,1.8,5),{sem:5,l:3});for(const[x,y,w]of[[40,-62,142],[24,-30,176],[316,-92,168],[304,-52,200],[298,-20,214]])linha(g,X.rude([[x,y],[x+w,y+3]],2.4,16,w),K,1.8);X.mandacaru(g,250,3,92,{flor:1});X.mandacaru(g,548,3,58,{vira:-1});cerca(g,214,3,.8)},
  gruta(g){morro(g,[[2,3],[24,-60],[70,-104],[140,-138],[236,-150],[340,-142],[430,-112],[498,-62],[540,3],[2,3]],goiva(K,P,-.5,90,1.5,7),{sem:6,l:3});forma(g,X.rude([[176,3],[180,-54],[206,-92],[252,-106],[304,-98],[336,-64],[344,3]],2.6,12,4),'#120b0a',{l:4,k:P,d:0});for(let i=0;i<7;i++){const x=200+i*20,h=[18,34,22,42,20,36,16][i],y=[-86,-97,-102,-102,-99,-92,-74][i];forma(g,[[x-7,y-4],[x+7,y-4],[x+.5,y+h]],goiva(BARRO,K,Math.PI/2,30,1.3,3),{l:1.2,k:P,d:0})}for(const s of[-1,1]){bola(g,262+s*11,-34,6,7.4,O);bola(g,263+s*11,-33,2.4,4.4)}for(const[x,y,k]of[[120,-60,1],[414,-66,-1],[80,-28,1]]){forma(g,`M${x-3} 3L${x-2} ${y*.4}L${x+3} ${y*.4}L${x+4} 3Z`,P,{l:1.4,d:0});forma(g,`M${x-16} ${y*.36}C${x-14} ${y*.8} ${x+14} ${y*.8} ${x+17} ${y*.36}Z`,k>0?A:V,{l:1.8,d:0})}},
  caatinga(g){X.arvoreSeca(g,48,4,150,7);X.mandacaru(g,128,3,104,{flor:1});cerca(g,164,6);X.arvoreSeca(g,300,4,172,3);X.caveira(g,372,2,1);X.arvoreSeca(g,440,4,128,12);X.mandacaru(g,520,3,72,{vira:-1,sem:2});pedra(g,236,54,24,O,5)},
  acude(g){forma(g,'M20 3L34-76H336L350 3Z',goiva('#d9c39a',K,0,44,1.4,4),{l:3});for(let i=0;i<5;i++)forma(g,`M${48+i*62} 3L${54+i*62}-84H${68+i*62}L${76+i*62} 3Z`,P,{l:2.2});linha(g,'M28-84H344',K,5);for(let i=0;i<8;i++)linha(g,`M${36+i*43}-84v-11`,K,2.4);linha(g,'M34-95H340',K,2.4);forma(g,'M172-40h26v30h-26Z',K,{d:0});linha(g,'M178-34v18M185-34v18M192-34v18',P,1.4);
   forma(g,'M396-16C420-4 494-4 530-26C526 0 508 6 462 6C420 6 400 0 396-16Z',V,{l:2.6});linha(g,'M400-10C430 0 490-2 526-18',P,2);linha(g,'M448-10L474-64',K,3);forma(g,'M474-64l9 3l-7 20l-8-3Z',O,{l:1.6});X.peixe(g,384,-3,1.1,2.9,P)},
  engenho(g){for(let i=0;i<6;i++)cana(g,14+i*15,64+(i*37%30),i%2?1:-1);forma(g,'M150 3V-62H330V3Z',goiva(P,K,0,26,1.2,3),{l:2.8});forma(g,'M136-60L172-102H308L344-60Z',goiva(V,K,Math.PI/2-.1,60,1.7,6),{l:2.8});forma(g,'M184 3V-36C184-50 216-50 216-36V3Z',K,{d:0});for(const x of[244,284]){forma(g,`M${x}-42h20v20h-20Z`,O,{l:2.2});linha(g,`M${x+10}-42v20M${x}-32h20`,K,1.6)}forma(g,'M352 3L358-138H382L390 3Z',goiva(BARRO,K,0,52,1.5,5),{l:2.8});forma(g,'M354-138h32v-9h-32Z',V,{l:2.2});for(let i=0;i<10;i++)cana(g,414+i*14.6,58+(i*53%44),i%2?1:-1)},
  brejo(g){pe(g,46,84,40,VERDE,1);palmeira(g,118,126);pe(g,196,104,52,'#4f7340',2);palmeira(g,284,96,-1);pe(g,364,92,46,VERDE,3);pe(g,452,116,56,'#4f7340',4);palmeira(g,532,112);for(const[x,y]of[[330,-20],[204,-88]])for(const s of[-1,1]){bola(g,x+s*7,y,4.4,5.4,O);bola(g,x+s*7,y,1.7,3.4)}const r=sorte(12);for(let j=0;j<8;j++)for(let x=-10+r()*60;x<560;){const w=40+r()*110,y=-6-j*6.4;linha(g,`M${x} ${y}q${w*.25} ${-4} ${w*.5} 0t${w*.5} 0`,P,(3.4-j*.28)*(.7+r()*.5));x+=w+24+r()*70+j*9}},
  olho(g){morro(g,[[4,3],[12,-70],[52,-118],[170,-140],[380,-138],[486,-112],[536,-60],[548,3],[4,3]],goiva('#3f7f80',K,-.2,84,1.7,6),{sem:7,l:3});forma(g,'M196 3V-72C196-128 358-128 358-72V3Z',K,{l:4,k:P,d:0});for(let j=0;j<6;j++)for(let i=0;i<4;i++){const y=-72+j*13+(i%2)*5,x=208+i*36;linha(g,`M${x} ${y}q9-6 18 0t16 0`,j%2?A:P,2.2)}forma(g,'M182 3V-76C182-146 372-146 372-76V3H356V-72C356-126 198-126 198-72V3Z',goiva(P,K,.1,40,1.2,5),{l:2.4,d:0});carranca(g,126,1.05,1);carranca(g,428,1.05,-1)}
 };
 /* ---- coisas soltas na beira da estrada, uma a cada vão ---- */
 const BEIRA=[g=>X.mandacaru(g,56,3,88,{flor:1}),g=>X.arvoreSeca(g,58,4,120,5),g=>{pedra(g,52,70,34,BARRO,4);X.mandacaru(g,88,3,46,{sem:3})},g=>{cerca(g,18,5)},g=>X.arvoreSeca(g,54,4,104,9),g=>{X.caveira(g,46,2,.9);pedra(g,86,34,17,O,6)}];
 /* ---- telas prontas de uma viagem ---- */
 let Q=2,feitas=new Map();
 const bloco=(k,w,fn)=>{let c=feitas.get(k);if(!c){c=tela(w*Q,ALT*Q);const g=pincel(c);g.scale(Q,Q);g.translate(0,ALT-10);fn(g);feitas.set(k,c)}return c};
 const cola=(g,c,x,y,w)=>{if(x<W+4&&x+w>-4)g.drawImage(c,x,y-ALT+10,w,ALT)};
 const longe=()=>bloco('longe',900,g=>{const ps=[[0,-40],[70,-74],[150,-46],[230,-92],[330,-60],[410,-34],[520,-82],[610,-50],[700,-100],[800,-58],[900,-40]];g.beginPath();const b=X.rude(ps,2.6,14,8);b[b.length-1]=[900,b[0][1]];forma(g,[...b,[900,20],[0,20]],goiva(BARRO,K,-.5,80,1.6,6),{l:0,d:0});linha(g,b,K,2.6)});
 /* ---- o caminhãozinho: o mesmo da Rua do Meio, com a mudança em cima ---- */
 const escreve=(g,t,x,y,f,c,dir,al='center')=>{g.save();g.translate(x,y);g.scale(dir,1);g.font=f;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,0,0);g.restore()};
 const heroi=()=>X.heroi('parado',0,{},{traje,arma,cauda:!!p.hasTail});
 const roda=(g,x,t)=>{g.save();g.translate(x,-19);bola(g,0,0,19.6);bola(g,0,0,12.8,12.8,O);bola(g,0,0,4.6,4.6,V);g.rotate(t);for(let i=0;i<4;i++){const a=i/4*TAU;bola(g,Math.cos(a)*8.4,Math.sin(a)*8.4,2.4,2.4,K)}linha(g,'M-12 0H12M0-12V12',K,1.3);g.restore()};
 function caminhaozinho(g,x,y,s,t,giro,dir,mexe){
  const pulo=mexe&&t%52<8?-Math.sin((t%52)/8*Math.PI)*3.4:0,b=mexe?Math.sin(t*.7)*.9+pulo:0;g.save();g.translate(x,y);g.scale(s,s);g.save();g.translate(0,b);
  // a mudança: colchão enrolado, cadeira de pernas para o ar, pote de barro e gaiola
  forma(g,'M-108-66C-120-84-108-104-92-100L-66-98C-52-100-46-80-56-66Z',goiva(P,A,Math.PI/2,40,2,3),{l:2.4,d:0});linha(g,'M-96-70C-106-80-100-94-90-90C-82-86-86-76-92-80',K,2);linha(g,'M-76-99V-68M-64-98V-68',V,3);
  forma(g,'M-4-68C-16-76-16-92-6-98L-7-103H9L8-98C18-92 18-76 6-68Z',goiva(V,K,-.6,30,1.3,5),{l:2.4});linha(g,'M-10-88C-4-84 6-84 12-88',P,1.8);
  linha(g,'M-50-70L-46-88H-22L-18-70M-46-88L-49-114M-22-88L-19-114M-47-104H-21',K,3.6);linha(g,'M-46-88H-22',O,4.6);
  X.poe(g,heroi(),-34+Math.sin(t*.11)*.6,-86+b*.4,1.62,1,Math.sin(t*.11)*.02,.435,.865);
  // carroceria de tábua pintada, com flor
  forma(g,'M-112-70H12V-20H-112Z',K,{d:0});for(let i=0;i<4;i++){g.fillStyle=[A,O,VERDE,V][i];g.fillRect(-110,-68.6+i*12,120,10.4)}for(let i=0;i<5;i++){g.fillStyle=K;g.fillRect(-112+i*29.6,-72,5.4,52)}for(let i=0;i<4;i++){const q=-94.4+i*29.6;for(let k=0;k<5;k++){const a=k/5*TAU-.3;bola(g,q+Math.cos(a)*5.4,-44+Math.sin(a)*5.4,4.2,4.2,P)}bola(g,q,-44,3.2,3.2,O)}
  forma(g,'M-84-86H-6V-71H-84Z',K,{d:0,l:1.4});linha(g,'M-82-84.4H-8M-82-72.8H-8',P,1);escreve(g,'VOU E VOLTO',-45,-78.2,'800 10.4px "Work Sans",sans-serif',P,dir);
  forma(g,'M-112-20H104V-9H-112Z',K,{d:0,l:1});
  // cabine, com Seu Barrica no volante
  forma(g,'M16-18V-84C16-92 20-96 28-96H58C66-96 70-92 72-85L80-57L100-52C106-50 108-44 108-38V-18Z',V,{l:2.8});forma(g,'M26-58V-80C26-84 28-87 32-87H54C60-87 62-84 64-80L70-58Z',P,{l:2.2,d:0});
  g.save();g.beginPath();g.moveTo(26,-58);g.lineTo(26,-96);g.lineTo(62,-96);g.lineTo(70,-58);g.clip();const f=Math.sin(t*.13)*.8;bola(g,46,-64+f,12.4,12);bola(g,43,-66+f,3,3.4,P);bola(g,53,-66+f,3.2,3.6,P);bola(g,44.4,-65.6+f,1.3,1.6);bola(g,54.4,-65.6+f,1.3,1.6);linha(g,`M45 ${-58.4+f}Q50 ${-55.4+f} 55 ${-58.8+f}`,P,1.6);forma(g,`M34 ${-70+f}C34 ${-84+f} 56 ${-85+f} 57 ${-71+f}L66 ${-68+f}C58 ${-71+f} 44 ${-72+f} 34 ${-70+f}Z`,O,{l:1.8,d:0});g.restore();
  linha(g,'M70-58V-24M22-34H104M84-46H100M84-40H102',K,1.7);linha(g,'M64-60L60-50',K,3);bola(g,104,-41,6.4,7.4);bola(g,104.6,-41,4.6,5.4,O);forma(g,'M92-22H116V-12H92Z',P,{l:2.2,d:0});forma(g,'M42-18C42-42 86-42 88-18Z',K,{d:0,l:1});forma(g,'M-94-18C-94-40-50-40-48-18Z',K,{d:0,l:1});g.restore();roda(g,-71,giro);roda(g,65,giro);g.restore();
 }
 const LETRA_PLACA='400 16.5px Rye,Georgia,serif',placa=(g,x,y,nome,dir)=>{g.save();g.translate(x,y);g.font=LETRA_PLACA;const w=Math.max(84,g.measureText(nome).width+28);g.translate(-w/2,0);linha(g,`M${-w*.28} 4L${-w*.27}-40M${w*.28} 4L${w*.29}-40`,K,4.6);forma(g,`M${-w/2}-55L${w/2-10}-57L${w/2+9}-42L${w/2-10}-28L${-w/2}-28Z`,P,{l:2.6});escreve(g,nome,-3,-41.4,LETRA_PLACA,K,dir);g.restore()};
 let molde=null;
 function moldura(g,H,cor,t){const k=[W,H|0,cor].join();if(!molde||molde.k!==k){molde={k,c:[0,1].map(i=>{const c=tela(W*Q,H*Q),q=pincel(c);q.scale(Q,Q);const r=sorte(40+i);for(let n=0;n<820;n++){q.fillStyle=r()<.72?cor:K;q.globalAlpha=.35+r()*.6;const s=.3+r()*r()*1.7;q.fillRect(r()*W,r()*H,s*(1+r()*2),s)}q.globalAlpha=1;const m=10,b=X.rude([[m,m],[W-m,m+1],[W-m-1,H-m+4],[m+1,H-m+3],[m,m]],1.7,17,12),d=new Path2D();d.rect(-2,-2,W+4,H+4);b.forEach(([x,y],j)=>d[j?'lineTo':'moveTo'](x,y));q.fillStyle=cor;q.fill(d,'evenodd');linha(q,b,K,3.4);return c})}}g.drawImage(molde.c[(t/14|0)%2],0,0,W,H)}
 const papel=c=>PAPEL[SALA[c.para].regiao]||P,regiao=id=>SALA[id].regiao;
 return{papel,ate:x=>x+(W+VAO-30)/.74,
  /* uma tela por vez, enquanto a luz do jogo se apaga */
  prepara(c,n){const l=[()=>bloco('de',PASSO,LUGAR[regiao(c.de)]),()=>bloco('para',PASSO,LUGAR[regiao(c.para)]),longe,heroi,...BEIRA.map((f,i)=>()=>bloco('b'+i,VAO,f))];if(n<l.length)l[n]();return n>=l.length},
  mede(){const c=$('estrada'),q=c.getBoundingClientRect(),w=Math.round(trava(q.width*Math.min(2,devicePixelRatio||1),320,E<3?800:1280)),h=Math.max(60,Math.round(w*q.height/Math.max(1,q.width)));if(c.width!==w||c.height!==h){c.width=w;c.height=h;molde=null}return w/W},
  escala(z){Q=trava(z,1,2)},
  solta(){for(const c of feitas.values())c.width=c.height=0;feitas=new Map();molde=null;X.esquece()},
  pinta(c,t){
   const cv_=$('estrada'),g=cv_.getContext('2d'),z=cv_.width/W,H=cv_.height/z,Y=H-34,cor=papel(c),x=c.x,dir=c.dir;
   g.setTransform(z,0,0,z,0,0);g.globalAlpha=1;g.fillStyle=cor;g.fillRect(0,0,W,H);g.save();if(dir<0){g.translate(W,0);g.scale(-1,1)}
   X.sol(g,W-104,Math.max(56,Y-150),27,t);X.nuvem(g,((150-x*.03)%760+760)%760-60,52,1.05,cor);X.nuvem(g,((470-x*.045)%760+760)%760-60,84,.7,cor);for(let i=0;i<3;i++)X.passaro(g,300+i*24-x*.02,42+i*9,1.1,t+i*13);
   for(let i=0,a=-(x*.22%900);i<2;i++,a+=900)cola(g,longe(),a,Y+4,900);
   // a beira da estrada: o lugar de onde ele sai, o caminho, e o lugar aonde ele chega
   const m=x*.74;cola(g,bloco('de',PASSO,LUGAR[regiao(c.de)]),24-m,Y,PASSO);
   for(let i=Math.max(0,Math.floor((m-PASSO-24)/VAO)-1);i<Math.floor((m+W-PASSO)/VAO)+2;i++){const a=PASSO+34+i*VAO;if(c.chega&&a+VAO>c.chega*.74+30)break;const k=(i*5+c.sorte)%BEIRA.length;cola(g,bloco('b'+k,VAO,BEIRA[k]),a-m,Y,VAO)}
   if(c.chega)cola(g,bloco('para',PASSO,LUGAR[regiao(c.para)]),c.chega*.74+40-m,Y,PASSO);
   // o chão corre com a roda
   g.save();g.beginPath();g.rect(-2,Y,W+4,H-Y+2);g.clip();const a=x%120;g.translate(-a,Y);g.fillStyle=goiva(K,cor,.04,64,1.9,9);g.fillRect(-2,0,W+126,H-Y+2);g.restore();linha(g,`M-2 ${Y}H${W+2}`,K,3);
   for(let i=0;i<7;i++){const q=((i*113-x)%790+790)%790-70;linha(g,`M${q} ${Y+9+i%3*6}h${26+i%4*9}`,cor,2.6)}
   if(c.chega)placa(g,c.chega+W-30-x,Y+3,PARADAS[c.para][0],dir);
   const cx=c.cx;X.poeira(g,cx-118,Y+16,t,c.v>1?5:2,cor);caminhaozinho(g,cx,Y+20,1.02,t,x/19.6,dir,c.v>.4);
   g.restore();moldura(g,H,cor,t);
  }};
})();
/* ---- o que acontece: a luz apaga, a gravura corre até o outro lugar ficar pronto, ele salta ---- */
function vaiDeCarona(k){
 zeraPose();carona={t:0,n:0,de:cur.id,para:k,x:0,v:0,cx:-160,chega:0,sai:0,sorte:Math.random()*6|0,dir:SALA[k].mx<SALA[cur.id].mx?-1:1};estado='viagem';som('buzina');apressa(k);
}
function abreViagem(){
 const c=carona,q=$('quadra');q.textContent='';for(const[i,l]of QUADRAS[c.para].entries()){const s=el('span','',l);s.style.setProperty('--n',i);junta(q,s)}
 $('viagem').style.background=ESTRADA.papel(c);$('viagem').hidden=false;$('msg').classList.remove('on','grande');msgT=0;$('viagem-lida').textContent=`Viajando para ${PARADAS[c.para][0]}. ${QUADRAS[c.para].join(' ')}`;ESTRADA.mede();void $('viagem').offsetWidth;$('viagem').classList.add('on');c.aberta=1;som('papel');
}
function andaCarona(){
 const c=carona,t=++c.t;p.vx=0;p.t++;
 if(!c.aberta){escuro=Math.min(1,t/24);if(t===2)ESTRADA.escala((E<3?800:1280)/640);if(t>2)c.pronto=ESTRADA.prepara(c,t-3);if(t%9===0)som('motor');if(t>=26&&c.pronto)abreViagem();return}
 // só pendura a chegada na estrada quando a sala de lá já está pintada
 const n=++c.n,ja=!!cena[c.para];
 if(!c.chega){c.v=Math.min(8,c.v+.2);if(n>60&&ja)c.chega=ESTRADA.ate(c.x)}
 else{const falta=c.chega-c.x;if(falta<c.v*c.v/.4+c.v)c.v=Math.max(.3,c.v-.2);if(falta<=c.v&&c.v){c.x=c.chega;c.v=0;c.parou=n;som('buzina')}}
 c.x+=c.v;c.cx=mistura(c.cx,206,.04);if(n%9===0&&c.v>.6)som('motor');
 // qualquer botão chega logo, se a sala já estiver pronta
 if(!c.sai&&(ja&&n>24&&(toques.a||toques.j||toques.u||c.pula)||c.parou&&n>c.parou+34)){c.sai=n;$('viagem').classList.remove('on')}
 if(c.sai&&n>c.sai+18)chegaDeCarona();
}
function chegaDeCarona(){
 const c=carona,r=SALA[c.para],o=naFileira(r,PARADAS[c.para][1]+1.6);carona=null;$('viagem').hidden=true;$('quadra').textContent='';ESTRADA.solta();fixas.delete(c.para);
 p.x=o.x-5;p.y=o.y-20;p.vx=p.vy=0;p.rest=false;p.safe={x:p.x,y:p.y};estado='jogo';const veio=trazDonos();falhaPromessa('carona');deCarona=true;entraSala(r);deCarona=false;escuro=1;if(veio)msg(veio,420);
}
function desenhaViagem(){const c=carona,k=MOLE?0:c.t;if(c.des===k)return;c.des=k;ESTRADA.pinta(c,k)}
