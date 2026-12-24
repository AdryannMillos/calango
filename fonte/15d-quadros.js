/* ---------- os quadros da história: cada um é uma estrofe de cordel e uma gravura que se mexe (400 por 400).
   t conta desde que o quadro entrou; u vai de 0 a 1 até ele acabar ---------- */
const QUADRO_=(()=>{
 const X=XL,{K,P,V,O,A,goiva,forma,linha,bola,chao,rabo,curva}=X,ate=(a,b,u)=>suave(a,b,u),TONS=[A,V,O,'#6d8a3a','#8a5a84',A,V];
 const papel=(g,c=P)=>{g.fillStyle=c;g.fillRect(-2,-2,404,404)};
 /* ---- a vila, com a fileira de casas na altura y ---- */
 const vila=(g,y,t,luz=0)=>{X.casa(g,18,y,54,40,O,{porta:.3,jan:[.74],luz});X.casa(g,84,y-2,46,46,P,{porta:.7,jan:[.3],barra:A,luz});X.capela(g,166,y-2,1.02,t);X.casa(g,204,y-1,50,38,V,{porta:.28,jan:[.72],barra:O,luz});X.casa(g,266,y,58,45,A,{porta:.5,jan:[.18,.82],barra:V,luz});X.casa(g,338,y+1,48,36,O,{porta:.68,jan:[.28],luz})};
 const varais=(g,y,t)=>{X.bandeiras(g,46,y-62,166,y-74,t,9,14);X.bandeiras(g,166,y-74,296,y-70,t+30,10,15)};
 /* estrada que passa: o mesmo chão, rolando */
 const passa=(g,v,y,fn,L=520,n=3)=>{for(let i=0;i<n;i++){const x=((i*L/n*1.0-v)%L+L)%L-60;fn(g,x,y,i)}};
 const ABERTURA=[
 /* 1. quando o rio ainda corria */
 {dur:800,verso:['Quando o rio inda corria','na Vila de Barro em flor,','tinha peixe, tinha feira,','tinha festa e cantador,','e o calango pequenino','não sabia o que era dor.'],pinta(g,t,u){
  X.parado(g,'rio',q=>{papel(q);q.fillStyle=goiva(null,K,0,20,1.1,2);q.fillRect(0,0,400,150);chao(q,[[-4,196],[56,150],[118,178],[186,134],[262,176],[332,142],[404,182]],goiva(O,K,-.5,70,1.5,4),{sem:3});chao(q,[[-4,226],[90,204],[190,220],[290,200],[404,222]],goiva(K,P,.16,80,1.8,6),{sem:5});q.fillStyle=goiva(O,K,0,34,1.3,7);q.fillRect(0,252,400,60);vila(q,262,0)});
  X.sol(g,322,72,29,t);X.nuvem(g,96+Math.sin(t*.004)*14,58,1);X.nuvem(g,214+t*.02,96,.62);for(let i=0;i<3;i++)X.passaro(g,150+i*22+t*.09,40+i*9,1,t+i*13);X.capela(g,166,260,1.02,t);varais(g,262,t);
  X.agua(g,310,404,t);chao(g,[[-6,322],[70,316],[104,330],[118,402]],goiva(K,P,.1,60,1.8,8),{sem:4});chao(g,[[262,404],[282,326],[320,312],[406,314]],goiva(K,P,.1,60,1.8,9),{sem:6});
  for(const[a,b]of[[0,0],[190,1]]){const f=((t+a)%230)/60;if(f<1)X.peixe(g,150+b*60+f*44,336-Math.sin(f*Math.PI)*44,1.15,-1+f*2.1,b?V:O);if(f<1.25&&f>.9||f<.12)for(let i=0;i<5;i++)linha(g,`M${(f<.5?150:194)+b*60} 336l${(i-2)*5}-${9-Math.abs(i-2)*2}`,P,2)}
  X.poe(g,X.pessoa('cururu',(t/6|0)%8*6,true),58,326,1.5);X.notas(g,92,300,t,3);X.mandacaru(g,386,300,70,{flor:1});
  const s=(t%150)/34,h=s<1?Math.sin(s*Math.PI)*24:0;X.filhote(g,310,318-h,1.75,t,{ar:h>1,acena:1,boca:1,vira:-1})}},
 /* 2. o sol bebe o açude de canudo */
 {dur:800,verso:['Mas o sol bebeu o açude,','rachou a pele do chão,','morreu a roça de milho,','secou até o pilão,','e o povo juntou os trapos','na boca do caminhão.'],pinta(g,t,u){
  const bebe=ate(.04,.6,u),R=52+bebe*13,sx=250,sy=96;
  X.parado(g,'seca',q=>{papel(q);q.save();q.translate(sx,sy);for(let i=0;i<26;i++){const a=i/26*TAU;q.fillStyle=i%2?O:P;q.beginPath();q.moveTo(0,0);q.lineTo(Math.cos(a)*620,Math.sin(a)*620);q.lineTo(Math.cos(a+TAU/26)*620,Math.sin(a+TAU/26)*620);q.fill()}q.restore();chao(q,[[-4,250],[80,226],[200,242],[300,222],[404,244]],goiva(V,K,-.3,80,1.6,4),{sem:9});X.rachado(q,258,404,4,O);linha(q,X.rude([[-4,258],[404,257]],2,12,3),K,2.6)});
  X.arvoreSeca(g,376,276,104,7);X.passaro(g,366,176,1.1,t*.4);
  // o açude vai baixando dentro da cova
  bola(g,112,330,104,34);bola(g,112,330,99,30.5,'#7a3a1e');const w=1-bebe;if(w>.03){g.save();g.beginPath();g.ellipse(112,330,99,30.5,0,0,TAU);g.clip();bola(g,112,336+bebe*12,97*Math.sqrt(w)+2,(27*w)+1.4,A);for(let i=0;i<3;i++){const q=((t*.01+i/3)%1);g.strokeStyle=P;g.lineWidth=1.6*(1-q);g.beginPath();g.ellipse(112,334+bebe*12,80*w*q,22*w*q,0,0,TAU);g.stroke()}g.restore()}
  if(w<.5){const z=Math.sin(t*.5)*.5*(u<.8?1:.1);X.peixe(g,78,336,1,2.6+z,P);X.peixe(g,140,344,.8,.4-z,P)}
  // canudo de mandacaru, com a água subindo
  const c=[[118,334],[136,240],[168,170],[sx-24,sy+22]],pt=k=>{const q=1-k;return[0,1].map(i=>q*q*q*c[0][i]+3*q*q*k*c[1][i]+3*q*k*k*c[2][i]+k*k*k*c[3][i])},L=Array.from({length:22},(_,i)=>pt(i/21));linha(g,L,K,12);linha(g,L,P,7.6);if(w>.02)for(let i=0;i<6;i++){const k=((t*.011+i/6)%1),[x,y]=pt(k);bola(g,x,y,4.6,4.6,A)}
  X.sol(g,sx,sy,R,t,{cara:'brava',boca:w>.02?1+Math.sin(t*.35)*.6:0,raio:V});
  X.caveira(g,322,368,1.1);forma(g,'M250 352C238 336 246 322 262 322L286 330C296 336 294 350 284 354Z',goiva(V,K,.4,60,1.4,4));bola(g,254,337,7,11,K,-.3);
  if(u>.62){const e=ate(.62,.82,u);X.caminhao(g,480-e*196,264,.52,t,{vira:-1,anda:u<.82,gente:3});for(let i=0;i<4;i++){const k=ate(.68+i*.03,.98+i*.02,u),x=mistura(-20-i*22,212-i*26,k),y=284+i%2*5;g.save();g.translate(x,y-Math.abs(Math.sin(t*.25+i))*2);g.scale(.8,.8);forma(g,'M-6 0C-8-14-4-18 0-18C4-18 8-14 6 0Z',[A,V,P,K][i],{l:1.8});g.translate(0,-22);X.CAB[(i+1)%6](g);forma(g,'M-9-12C-13-20-6-27 2-26C10-25 12-17 7-12Z',[P,O,V,P][i],{l:1.8});g.restore()}}}},
 /* 3. a Grande Retirada: o filhote corre, pula, e a cauda fica */
 {dur:800,verso:['Foi a Grande Retirada:','poeira, reza e motor.','Calango, quando se assusta,','larga a cauda e leva a dor;','na estrada ficou um rastro','de rabo de toda cor.'],pinta(g,t,u){
  const fim=.5,v=Math.min(t,800*fim)*3.4+(t>800*fim?(1-Math.exp(-(t-800*fim)*.05))*40:0),foi=Math.max(0,u-fim)/(1-fim);
  X.parado(g,'ida',q=>{papel(q,O);q.fillStyle=goiva(null,V,0,60,2.6,3);q.fillRect(0,0,400,240);q.fillStyle=goiva(null,P,0,26,2.2,5);q.fillRect(0,90,400,150)});
  X.sol(g,70,176,40,t,{cor:V,raio:K,n:18,cara:'triste'});
  passa(g,v*.12,250,(q,x,y,i)=>chao(q,[[x-160,y+8],[x-60,y-44-i*8],[x+20,y-20],[x+90,y-52],[x+200,y+8]],goiva(K,P,-.4,70,1.6,5),{sem:3+i,amp:1.4}),780,3);g.fillStyle=goiva(V,K,.1,70,1.5,6);g.fillRect(-2,250,404,60);linha(g,'M-2 250H402',K,2.4);
  passa(g,v*.4,268,(q,x,y,i)=>i%2?X.mandacaru(q,x,y,74+i*8,{sem:i}):X.arvoreSeca(q,x,y,72,3+i),620,4);
  g.fillStyle=goiva(K,P,0,60,2,9);g.fillRect(-2,300,404,104);linha(g,'M-2 300H402',P,1.4);passa(g,v,0,(q,x,y,i)=>{linha(q,`M${x} ${324+i*7}h${44+i*9}M${x+90} ${372-i*6}h60`,O,3)},560,5);
  const pul=ate(.4,.5,u),X0=250+foi*foi*330,S=1.12-foi*.66,Y0=342-foi*44;
  if(X0-104*S<420){X.poeira(g,X0-100*S,Y0-6,t,6);X.caminhao(g,X0,Y0,S,t,{gente:6,lenco:foi>.05})}
  if(u<.4)X.filhote(g,46+Math.sin(t*.05)*8+u*70,352,1.7,t,{corre:1,boca:1});
  else if(u<fim){const x=mistura(76,150,pul),y=352-Math.sin(pul*Math.PI*.8)*64;X.filhote(g,x,y,1.7,t,{ar:1,boca:1,cauda:pul<.35});}
  else if(X0<440){X.filhote(g,X0-88*S,Y0-34*S,1.5*S,t,{cauda:0,vira:-1,acena:1,boca:0})}
  // a cauda dele, sozinha na estrada, e atrás dela as dos outros
  const cai=ate(.44,.54,u);if(u>.435){const vai=(v-800*fim*3.4*.88)*.0,x=mistura(104,150,cai)-vai,y=mistura(312,356,cai)-Math.sin(cai*Math.PI)*22,ag=u<.86?.75:.3;if(cai<.9)X.astro(g,108,316,20*(1-cai),P,7);rabo(g,curva(x,y,78,.12+(1-cai)*2.4,t,{v:.24*(u<.86?1:.4),amp:ag,on:4}),15,A,P)}
  if(foi>.12)for(let i=0;i<5;i++){const k=ate(.12+i*.1,.3+i*.1,foi);if(k<=0)continue;const x=[262,60,330,212,30][i],y=[330,384,376,388,322][i]-(1-k)*26;rabo(g,curva(x,y,[46,58,54,48,34][i],[.3,-.2,2.9,.1,.2][i],t+i*31,{v:.16,amp:.6}),[8,10,10,9,6][i],[V,O,'#6d8a3a',V,O][i],P)}}},
 /* 4. de noite as caudas vão embora, e o olho se fecha */
 {dur:800,verso:['Dizem que, de noite, as caudas','foram atrás da nascente.','O que fizeram por lá,','ninguém contou para a gente;','só sei que, desde esse dia,','a água sumiu de repente.'],pinta(g,t,u){
  X.parado(g,'noite',q=>{papel(q,K);const r=sorte(5);for(let i=0;i<46;i++)X.astro(q,r()*400,r()*170,1.4+r()*r()*7,r()<.2?O:P);q.fillStyle=goiva(null,A,0,26,2,4);q.fillRect(0,120,400,90);chao(q,[[-4,206],[70,168],[150,200],[236,156],[320,196],[404,170]],goiva('#0f0a0a',P,-.5,56,1.4,7),{sem:4});chao(q,[[-4,236],[120,222],[250,232],[404,218]],goiva(K,'#7a4a34',.1,80,2,8),{sem:8});linha(q,X.rude([[-4,236],[120,222],[250,232],[404,218]],2,11,8),P,1.8);linha(q,'M30 250C120 262 60 292 150 300M372 238C300 258 356 290 262 304M210 236C196 256 226 268 206 286',P,2.2)});
  X.lua(g,78,72,34);const ab=u<.86?1:1-ate(.86,.91,u),R=88+Math.sin(t*.05)*1.5*ab;
  // vêm em fila, descendo a ladeira
  const T0=[[-60,246,60,254,96,300,168,330],[460,232,330,244,352,296,238,332],[212,196,190,246,236,262,204,322],[-80,340,40,316,90,350,140,344],[470,330,360,312,312,350,262,346]];
  X.olho(g,200,342,R,ab,t,{olhaX:Math.sin(t*.02)*14});
  for(let i=0;i<16;i++){const q=T0[i*3%5],k=(u-.0-i*.034)/.3;if(k<=0||k>=1.12)continue;const ps=[];for(let j=0;j<=14;j++){const z=trava(k-j*.024,-.2,1),w=1-z,m=[0,1].map(d=>w*w*w*q[d]+3*w*w*z*q[2+d]+3*w*z*z*q[4+d]+z*z*z*q[6+d]);ps.push([m[0]+Math.sin(t*.18+j*.9+i)*3*(1-z*.6),m[1]+Math.cos(t*.18+j*.9+i)*2])}g.save();if(k>.9){g.globalAlpha=1;g.beginPath();g.rect(-2,-2,404,344);g.clip()}rabo(g,ps,[15,12,17,11,14][i%5]*(1-Math.max(0,k-.8)*1.4),TONS[i%7],P);g.restore()}
  if(u>.9){const k=ate(.9,.93,u);for(let i=0;i<9;i++){const a=Math.PI+(i+.5)/9*Math.PI;linha(g,`M${200+Math.cos(a)*98} ${336+Math.sin(a)*38}L${200+Math.cos(a)*(98+26*(1-k))} ${336+Math.sin(a)*(38+20*(1-k))}`,P,2.6*(1-k))}}}},
 /* 5. sete anos longe */
 {dur:800,verso:['Sete anos fora de casa,','o filhote foi crescendo.','Um dia sentiu no toco','uma saudade doendo:','quem foge não esqueceu','o que deixou se perdendo.'],pinta(g,t,u){
  X.parado(g,'longe',q=>{papel(q,goiva(K,'#6a4636',Math.PI/2,46,1.8,3));forma(q,'M126 60H372V300H126Z',P,{l:5,k:P,d:0});q.save();q.beginPath();q.rect(130,64,238,232);q.clip();q.fillStyle=A;q.fillRect(130,64,238,232);q.fillStyle=goiva(null,K,0,60,2,5);q.fillRect(130,64,238,232);const r=sorte(8);for(let i=0;i<14;i++)X.astro(q,136+r()*230,68+r()*90,1.5+r()*3.4);
   let x=126;while(x<372){const w=26+r()*26,h=60+r()*92;forma(q,[[x,300],[x,300-h],[x+w,300-h],[x+w,300]],K,{l:1.6,k:P,d:0});for(let j=0;j<h/15-1;j++)for(let i=0;i<(w-8)/9;i++)if(r()<.62){q.fillStyle=r()<.5?O:P;q.fillRect(x+5+i*9,308-h+j*15,4.6,6.6)}x+=w+2}q.restore();linha(q,'M249 62V298M128 176H370',P,5);forma(q,'M108 298H390V314H108Z',P,{l:2.4});linha(q,'M116 306H382',K,1.2);q.fillStyle=goiva(K,O,.05,40,1.6,6);q.fillRect(-2,350,404,54);linha(q,'M-2 350H402',P,2)});
  X.lua(g,312,112,24);
  // sete riscos na parede, um por ano
  const n=Math.floor(trava((u-.04)/.4,0,1)*7+.001);for(let i=0;i<n;i++){const x=30+(i%5)*13,y=92+(i>4?44:0);if(i===4)linha(g,`M24 ${y+26}L80 ${y-2}`,P,3.6);else linha(g,`M${x} ${y-3}l1.6 30`,P,3.6)}
  // ele cresceu: sentado na janela, olhando para longe
  const b=Math.sin(t*.045)*1.2,d=ate(.44,.56,u);
  g.save();g.translate(214,298);g.scale(3.5,3.5);const o={l:.9,k:P,d:0},F=goiva(K,O,-.5,70,1.1,12);g.save();forma(g,'M-9 0C-13-8-10-18-3-21C4-23 9-18 9-10L10 0Z',F,o);linha(g,'M-7-3C-9-10-7-16-3-19',O,1.6);forma(g,'M-3 1C-6-7 2-11 8-8L22-6C25-6 26-3 24-2L23 11L30 13L29 16L18 15L17 2L6 3Z',F,o);forma(g,`M-4-19C-6-28 1-35 9-33C17-32 24-27 23-23C21-19 13-18 7-18C2-16-3-15-4-19Z`,K,o);g.save();g.translate(0,b*.2);bola(g,11.4,-27,2.5,2.7,P);bola(g,12.6,-27,1.2,1.5,K);linha(g,'M12-20.6C16-19.6 20-20.6 22.4-22.4',P,.8);g.restore();for(const[c,w]of[[P,3.6],[K,2]])linha(g,'M3-16C4-9 10-9 13-16',c,w);forma(g,'M-8-5L-17-3.4L-16 .6L-8 0Z',V,o);g.restore();g.restore();
  if(d>0)for(let i=0;i<4;i++){const k=((t*.012+i/4)%1),r=8+k*44;g.globalAlpha=1;g.strokeStyle=i%2?V:A;g.lineWidth=3.6*(1-k)*d;g.beginPath();g.arc(156,294,r,Math.PI*.62,Math.PI*1.42);g.stroke()}
  // e a caixa de fósforos em cima do caixote
  forma(g,'M22 402V336H104V402Z',goiva(O,K,0,50,1.4,4));linha(g,'M22 358H104M22 380H104',K,2);X.caixa(g,64,320,.62,-.05);if(u>.7){const k=ate(.7,.8,u);for(let i=0;i<7;i++){const a=-Math.PI*(i+.5)/7;linha(g,`M${64+Math.cos(a)*26} ${312+Math.sin(a)*28}l${Math.cos(a)*12*k} ${Math.sin(a)*12*k}`,O,3)}}}},
 /* 6. veste a caixa, acende o palito e volta */
 {dur:1600,titulo:.76,horas:[20,205,320,560,690,820],verso:['Vestiu a caixa de fósforo,','botou o chapéu na testa,','fez de um palito uma espada','e veio ver o que resta:','calango que volta atrás','só tem um, e a história é esta.'],pinta(g,t,u){
  if(u<.36){
   const a=ate(.03,.09,u),h=ate(.11,.16,u),m=ate(.2,.215,u),fogo=ate(.225,.27,u),tr=(u>.088&&u<.1||u>.158&&u<.17)?Math.sin(t*2)*3:0;papel(g,goiva(K,'#5a3a2c',Math.PI/2,40,1.7,3));
   if(fogo>0){g.save();g.translate(200,146);for(let i=0;i<20;i++){const q=i/20*TAU+t*.006,L=330*fogo;g.fillStyle=i%2?O:V;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(q)*L,Math.sin(q)*L);g.lineTo(Math.cos(q+TAU/20)*L,Math.sin(q+TAU/20)*L);g.fill()}bola(g,0,0,70*fogo,70*fogo,P);g.restore()}
   chao(g,[[-4,336],[404,334]],goiva(K,P,0,50,1.8,8),{sem:4});g.save();g.translate(tr,0);
   if(u<.16)X.filhote(g,196,336,5.2,t*.5,{cauda:1,olho:1,cor:O,veste:a>=1});
   if(a<1){for(const s of[-1,1])linha(g,`M${200+s*46} ${20+a*110}v-70`,P,2);X.caixa(g,201,-60+a*342,1.87,0)}
   if(u>=.09&&u<.16){g.save();g.translate(0,0);const y=-70+h*168;forma(g,`M120 ${y+34}C150 ${y+12} 270 ${y+12} 304 ${y+34}C270 ${y+44} 150 ${y+44} 120 ${y+34}Z`,goiva(O,K,0,60,1.5,3));forma(g,`M160 ${y+24}C160 ${y-26} 260 ${y-26} 262 ${y+24}C230 ${y+32} 190 ${y+32} 160 ${y+24}Z`,goiva(O,K,.3,60,1.5,4));X.astro(g,212,y+4,11,P,5);g.restore()}
   if(u>=.16){const q=m>0?X.heroi('golpeCima',m<1?3:7,{},{olho:1}):X.heroi('parado',(t/10|0)%6*10);X.poe(g,q,196,356,4.4,1,0,.435,.865);if(m>=1)X.chama(g,199,150+Math.sin(t*.2)*2,1.7+fogo*.7,t)}
   if(u>.088&&u<.12)X.astro(g,204,270,130*(1-ate(.088,.12,u)),P,9);if(u>.158&&u<.19)X.astro(g,200,170,120*(1-ate(.158,.19,u)),P,9);g.restore();
  }else{
   const v=(t-576)*2.3,k=(u-.36)/.64,che=ate(.66,.98,k),y0=mistura(214,132,ate(0,.75,k));
   X.parado(g,'volta',q=>{papel(q);q.fillStyle=O;q.fillRect(0,120,400,150);q.fillStyle=goiva(null,V,0,46,2.4,3);q.fillRect(0,170,400,100);q.fillStyle=goiva(null,K,0,18,1.2,2);q.fillRect(0,0,400,130)});
   X.sol(g,286,y0,46,t,{n:20});passa(g,v*.1,262,(q,x,y,i)=>chao(q,[[x-170,y+12],[x-70,y-40-i*10],[x+10,y-14],[x+96,y-58],[x+210,y+12]],goiva(V,K,-.4,70,1.6,5),{sem:3+i,amp:1.4}),820,3);
   if(che>0){g.save();g.translate(440-che*400,-24);g.scale(.8,.8);g.translate(0,96);vila(g,262,t);varais(g,262,t);g.restore()}
   g.fillStyle=goiva(O,K,.05,60,1.5,6);g.fillRect(-2,262,404,80);linha(g,X.rude([[-4,262],[404,261]],2,12,3),K,2.4);passa(g,v*.42,300,(q,x,y,i)=>i===1?X.caveira(q,x,y+22,.9):i===3?X.arvoreSeca(q,x,y,86,5):X.mandacaru(q,x,y,96+i*6,{sem:i,flor:i===2}),720,4);
   g.fillStyle=goiva(K,P,0,64,2,9);g.fillRect(-2,336,404,70);linha(g,X.rude([[-4,336],[404,336]],2,12,5),K,3);passa(g,v,0,(q,x,y,i)=>linha(q,`M${x} ${354+i*8}h${40+i*8}`,O,3),560,5);
   {const x=560-(v-1100)*1.0;if(x<470&&x>-120){linha(g,`M${x} 350V262M${x+62} 350V262`,K,6);forma(g,[[x-16,226],[x+76,222],[x+88,243],[x+76,264],[x-16,266]],P,{l:3});g.fillStyle=K;g.font='400 15px Rye,serif';g.textAlign='center';g.fillText('VILA DE',x+30,242);g.fillText('BARRO',x+30,258)}}
   for(let i=0;i<5;i++)X.passaro(g,90+i*26+k*60,70+((i*37)%30),1,t+i*17);
   const fa=Math.floor(t/5)%8/8*TAU;X.poeira(g,140,352,t,4);X.poe(g,X.heroi('corre',0,{fase:+fa.toFixed(2)}),176,372,2.9,1,0,.435,.865);
  }}}
 ];
 /* ---- final 1: chuva de uma noite ---- */
 const RAINHA=(g,t)=>{};
 const NOITE=[
 {dur:960,verso:['Cortou-se o nó da saudade,','água subiu lá do breu;','choveu a noite todinha','e cada pote se encheu,','e a Vila, de boca aberta,','olhou o céu e bebeu.'],pinta(g,t,u){
  const k=ate(.1,.34,u),cho=ate(.32,.42,u);X.parado(g,'chove',q=>{papel(q,K);q.fillStyle=goiva(null,A,0,70,2.4,5);q.fillRect(0,0,400,200);chao(q,[[-4,196],[70,160],[150,190],[240,150],[330,186],[404,164]],goiva('#0f0a0a',P,-.5,56,1.4,7),{sem:4});q.fillStyle=goiva(K,'#7a4a34',.05,70,2,8);q.fillRect(-2,232,404,60);vila(q,250,0,1)});
  for(let i=0;i<3;i++)X.nuvem(g,((i*150+t*.12)%520)-60,40+i%2*26,1.35,i%2?A:'#5a7f88');X.capela(g,166,248,1.02,t*(cho>.5?2:0));
  // corte da terra: o nó se desfaz e a água sobe
  chao(g,[[-4,296],[158,291],[172,326],[228,326],[242,291],[404,298]],goiva('#5a2c1a',K,.2,80,1.8,4),{sem:7});
  bola(g,200,362,86,38,K);bola(g,200,362,82,34.5,A);for(let i=0;i<9;i++){const a=i/9*TAU+t*.004*(i%2?1:-1),R=12+k*(46+i%3*16);rabo(g,curva(200+Math.cos(a)*R*(1+k*.6),358+Math.sin(a)*R*.42-k*20*(i%3),44+k*10,a+.9+k*Math.sin(t*.02+i),t+i*20,{v:.12,amp:.5+(1-k)*.9}),9,TONS[i%7],P)}
  if(k>0){const h=mistura(320,-10,k);for(const[q,c]of[[30,K],[25,A]]){g.fillStyle=c;g.beginPath();g.moveTo(200-q,332);g.bezierCurveTo(200-q*.6,240,200-q*.7,h+60,200-q*(.6+k*1.6),h);g.lineTo(200+q*(.6+k*1.6),h);g.bezierCurveTo(200+q*.7,h+60,200+q*.6,240,200+q,332);g.fill()}for(let i=0;i<7;i++){const w=((t*.03+i/7)%1);linha(g,`M${190+i*3.4} ${mistura(330,h,w)}q${(i-3)*2}-14 0-28`,P,2.2)}}
  if(cho>0){X.chuva(g,t,90*cho|0,P,{y1:292,sem:3});for(const[x,s]of[[40,1],[112,.8],[292,1],[350,.9]]){const c=ate(.42,.85,u);g.save();g.translate(x,292);g.scale(s,s);forma(g,'M-13 0C-19-10-17-22-10-26L10-26C17-22 19-10 13 0Z',goiva(V,K,.3,60,1.4,3),{l:2.2,k:P,d:0});bola(g,0,-26,10.5,3.4,K);bola(g,0,-25+(1-c)*2.4,9*Math.min(1,c+.3),2.6*Math.min(1,c+.3),A);if(c>.7)linha(g,`M-11-25q-5 8-3 22M11-25q6 8 3 23`,A,2.4);g.restore()}
   for(const[x,i]of[[76,0],[262,2],[322,4],[240,3]]){g.save();g.translate(x,290-Math.abs(Math.sin(t*.12+i*1.7))*7*cho);g.scale(1.25,1.25);forma(g,'M-7 0C-9-12-5-17 0-17C5-17 9-12 7 0Z',[O,A,V,P,V][i],{l:1.8,k:P});g.translate(0,-20);g.rotate(-.55);X.cabeca(g,i,1);g.restore()}}}},
 {dur:960,verso:['Mas quando o dia raiou','o sol voltou a mandar.','Pois saudade é feito cauda:','quem só corta vê brotar.','Lá embaixo, no escuro d’água,','um nó torna a se apertar.'],pinta(g,t,u){
  const s=ate(.04,.4,u),n=ate(.5,.96,u);X.parado(g,'raiou',q=>{papel(q);q.fillStyle=O;q.fillRect(0,0,400,210);q.fillStyle=goiva(null,P,0,40,2.4,5);q.fillRect(0,0,400,210)});
  X.sol(g,206,mistura(220,96,s),58,t,{cara:'brava'});X.parado(g,'raiou2',q=>{chao(q,[[-4,190],[80,164],[170,186],[270,160],[404,186]],goiva(V,K,-.4,70,1.6,4),{sem:5});X.rachado(q,208,262,6,O);vila(q,226,0)});
  for(const[x,w]of[[60,34],[312,40],[230,24]]){const z=1-ate(.2,.62,u);if(z>.05){bola(g,x,244,w*z+2,6*z+1.6);bola(g,x,244,w*z,6*z,A)}}
  X.parado(g,'fundo1',q=>{chao(q,[[-4,262],[404,260]],goiva('#5a2c1a',K,.2,80,1.8,4),{sem:7});bola(q,200,338,150,54,K);bola(q,200,338,146,50,'#0f1c22');q.fillStyle=goiva(null,A,0,40,2,6);q.beginPath();q.ellipse(200,338,140,46,0,0,TAU);q.fill()});
  for(let i=0;i<10;i++){const a=i/10*TAU+n*2.6,R=mistura(118,26,n);rabo(g,curva(200+Math.cos(a)*R,338+Math.sin(a)*R*mistura(.34,.8,n),mistura(50,74,n),a+Math.PI*.6+n*.9,t+i*23,{v:.09,amp:.45+n*1.3,on:3+n*2}),mistura(10,14,n),TONS[i%7],P)}
  if(n>.7){const q=ate(.7,.8,n);for(const s of[-1,1]){bola(g,200+s*17,334,11,12.4*q,K);bola(g,200+s*17,334,8.6,10*q,P);bola(g,200+s*16,336,3.8,5*q,K)}}}},
 {dur:960,verso:['Quem sabe, se alguém trouxesse','toda cauda que ficou,','e cantasse, em vez de corte,','o que a gente já cantou,','quem sabe a chuva ficava.','Isso o verso não contou.'],pinta(g,t,u){
  X.parado(g,'beira',q=>{papel(q,K);q.fillStyle=goiva(null,A,0,40,2,4);q.fillRect(0,0,400,232);for(let i=0;i<9;i++)forma(q,[[i*50-24,-4],[i*50-6,40+((i*37)%50)],[i*50+18,-4]],goiva('#0f0a0a',P,Math.PI/2,40,1.3,5),{l:2,k:P,d:0})});
  g.fillStyle=A;g.fillRect(-2,232,404,174);X.agua(g,232,404,t*.35);forma(g,X.rude([[-6,222],[170,218],[236,230],[214,244],[120,254],[-6,258]],3,14,4),goiva(K,P,.1,60,1.8,8),{k:P,l:2});
  X.poe(g,X.heroi('parado',(t/10|0)%6*10,{},{olho:1}),172,246,2.5,1,0,.435,.865);
  // no espelho d'água ele ainda é filhote
  g.save();g.translate(180+Math.sin(t*.05)*2,262);g.scale(1,-1);X.filhote(g,0,0,3.2,t,{olho:(t%200)>10});g.restore();for(let i=0;i<6;i++)linha(g,`M${120+i*7} ${276+i*17}q15 ${4+Math.sin(t*.1+i)*2.4} 30 0t30 0t30 0t24 0`,i%2?P:A,i%2?2:4);
  for(let i=0;i<6;i++){const x=[306,342,366,296,340,56][i],y=[286,330,262,372,386,372][i]+Math.sin(t*.04+i)*4;rabo(g,curva(x,y,40,-.5+i,t+i*30,{v:.08,amp:.6}),7,TONS[i],P)}
  X.notas(g,286,212,t,u>.35?4:0,P)}}
 ];
 /* ---- final 2: inverno bom ---- */
 const INVERNO=[
 {dur:860,verso:['Quem voltou, abraçou tudo','que largou naquela estrada,','e o nó, de tão apertado,','se desmanchou em risada.','Choveu manso, choveu grosso,','choveu até madrugada.'],pinta(g,t,u){
  const k=ate(.12,.5,u),cho=ate(.5,.62,u);X.parado(g,'abraco',q=>{papel(q,K);q.save();q.translate(200,216);for(let i=0;i<24;i++){q.fillStyle=i%2?A:'#1d5a66';q.beginPath();q.moveTo(0,0);q.lineTo(Math.cos(i/24*TAU)*400,Math.sin(i/24*TAU)*400);q.lineTo(Math.cos((i+1)/24*TAU)*400,Math.sin((i+1)/24*TAU)*400);q.fill()}q.restore();bola(q,200,216,112,112,P);q.fillStyle=goiva(null,O,0,60,2,4);q.beginPath();q.arc(200,216,112,0,TAU);q.fill()});
  for(let i=0;i<14;i++){const a=i/14*TAU+t*.004,R=mistura(86,150,k)+Math.sin(t*.05+i)*5;rabo(g,curva(200+Math.cos(a)*R,216+Math.sin(a)*R,64,a+mistura(1.9,.5,k)+Math.sin(t*.03+i)*.2,t+i*19,{v:.14,amp:mistura(1.3,.7,k)}),12,TONS[i%7],P)}
  if(cho>0)X.chuva(g,t,70*cho|0,P,{sem:4});const b=1+Math.sin(t*.1)*.015;X.poe(g,X.heroi('cura',12,{},{olho:0,semArma:true}),196,282,3.6*b,1,0,.435,.865);rabo(g,curva(214,214,54,1.2,t,{v:.12,amp:.9,on:5}),13,A,K);for(let i=0;i<3;i++){const q=((t*.008+i/3)%1);g.save();g.translate(226+Math.sin(q*7+i)*12,176-q*70);g.scale(1-q*.4,1-q*.4);forma(g,'M0 5C-9-3-5-10 0-5C5-10 9-3 0 5Z',V,{l:1.6,d:0});g.restore()}}},
 {dur:860,verso:['O rio desceu cantando','por cima do chão rachado,','e lá na curva da estrada','buzinou, todo enfeitado,','o caminhão da partida,','voltando, e vinha lotado.'],pinta(g,t,u){
  const k=ate(.02,.4,u),c=ate(.4,.72,u);X.parado(g,'desce',q=>{papel(q);q.fillStyle=goiva(null,A,0,30,1.8,2);q.fillRect(0,0,400,150);chao(q,[[-4,196],[70,150],[140,184],[220,140],[310,182],[404,156]],goiva('#6d8a3a',K,-.5,70,1.6,4),{sem:3});q.fillStyle=goiva(O,K,.05,50,1.4,7);q.fillRect(-2,214,404,96);linha(q,X.rude([[-4,214],[404,213]],2,12,3),K,2.4);X.rachado(q,306,404,8,O)});
  X.sol(g,74,66,27,t);X.nuvem(g,210+Math.sin(t*.005)*20,60,1.1);X.nuvem(g,330,88,.7);X.chuva(g,t,16,A,{y1:200,sem:6});
  g.save();g.beginPath();g.rect(-2,300,408*k,110);g.clip();X.agua(g,306,404,-t*1.4);g.restore();if(k<1&&k>0)for(let i=0;i<7;i++)bola(g,408*k+Math.sin(t*.3+i*2)*8,312+i*14,7+i%3*2,6,i%2?P:A);
  for(let i=0;i<9;i++){const h=ate(.2+i*.04,.5+i*.04,u);X.mandacaru(g,[24,66,372][i%3]+(i>2?400:0),236,60*h+1,{flor:h>.9,sem:i%3});if(h>.1&&i<8)linha(g,`M${30+i*48} 300q-3-${10*h} -8-${16*h}M${30+i*48} 300v-${20*h}M${30+i*48} 300q3-${10*h} 8-${15*h}`,'#4c6a24',3)}
  if(c>0){const x=mistura(520,196,c);X.poeira(g,x+104,284,t,3);X.caminhao(g,x,296,1.12,t,{vira:-1,festa:1,frase:'EU DISSE QUE VOLTAVA',gente:7,lenco:1,anda:c<1});X.notas(g,x-60,170,t,4)}
  if(k>.95)for(const a of[0,120]){const f=((t+a)%210)/56;if(f<1)X.peixe(g,70+a*1.6+f*40,330-Math.sin(f*Math.PI)*36,1.2,-1+f*2.1,a?V:O)}}},
 {dur:860,verso:['Vó Jabota, no terreiro,','chamou cada um pelo nome,','devolveu cauda por cauda,','pôs feijão pra quem tem fome.','Que saudade, quando é boa,','não amarra e não consome.'],pinta(g,t,u){
  X.parado(g,'terreiro',q=>{papel(q);q.fillStyle=goiva(null,A,0,34,1.8,4);q.fillRect(0,0,400,190);X.arcoIris(q,214,196,158);chao(q,[[-4,176],[90,146],[190,170],[290,142],[404,170]],goiva('#6d8a3a',K,-.4,70,1.6,5),{sem:4});q.fillStyle=goiva('#6d8a3a',K,.05,46,1.6,7);q.fillRect(-2,236,404,60);vila(q,244,0);chao(q,[[-4,288],[404,286]],goiva(O,K,0,60,1.6,9),{sem:3})});
  varais(g,244,t);X.nuvem(g,52+Math.sin(t*.005)*10,58,.9);X.nuvem(g,350-Math.sin(t*.004)*12,44,.74);
  X.poe(g,X.pessoa('jabota',(t/8|0)%8*8,true),84,372,2.3);
  // cada um na fila recebe a sua
  for(let i=0;i<5;i++){const x=192+i*43,y=358+(i%2)*26,q=ate(.12+i*.13,.2+i*.13,u),pu=q>=1?Math.abs(Math.sin(t*.16+i))*12:0;if(q>0&&q<1)rabo(g,curva(mistura(120,x-8,q),mistura(320,y-14,q)-Math.sin(q*Math.PI)*66,34,2+q*2,t,{v:.4,amp:.8}),8,TONS[i],K);
   g.save();g.translate(x,y-pu);g.scale(2.05,2.05);if(q>=1)rabo(g,curva(-5,-4,20,Math.PI-.4,t+i*11,{v:.26,amp:.6}),5.4,TONS[i],K);forma(g,'M-7 0C-9-14-5-19 0-19C5-19 9-14 7 0Z',[O,A,V,P,O][i],{l:1.8});g.translate(0,-22);X.CAB[[0,1,3,2,4][i]](g);g.restore()}
  // o caldeirão
  forma(g,'M28 398C14 380 18 362 26 358L70 358C78 362 82 380 68 398Z',K,{k:P,l:1.8,d:0});bola(g,48,358,24,5,V);for(let i=0;i<3;i++)linha(g,`M${36+i*12} ${350}q-5-8 0-15t0-15`,P,2.6);for(let i=0;i<5;i++)linha(g,`M${28+i*10} 402l${4-i*2}-10`,O,3)}},
 {dur:1000,verso:['E o calango? Foi ficando,','de rede e chapéu no chão.','Tem duas caudas guardadas:','a do corpo e a do sertão.','Quem foge também tem volta.','Aqui se acaba a canção.'],pinta(g,t,u){
  const y0=mistura(96,150,u);X.parado(g,'rede',q=>{papel(q);q.fillStyle=O;q.fillRect(0,70,400,160);q.fillStyle=goiva(null,V,0,46,2.4,3);q.fillRect(0,120,400,110);q.fillStyle=goiva(null,K,0,16,1.2,2);q.fillRect(0,0,400,80)});
  X.sol(g,204,y0,44,t,{cor:V,raio:K,n:20,cara:'calma'});for(let i=0;i<4;i++)X.passaro(g,250+i*24-t*.05,56+i*8,1,t+i*13);X.parado(g,'rede2',q=>{chao(q,[[-4,212],[80,184],[190,206],[300,180],[404,208]],goiva('#6d8a3a',K,-.4,70,1.6,5),{sem:4})});X.agua(g,222,276,t*.6);X.parado(g,'rede3',q=>{chao(q,[[-4,280],[120,274],[260,280],[404,272]],goiva('#6d8a3a',K,.05,60,1.7,7),{sem:6});
   for(const[x,d]of[[58,1],[346,-1]]){forma(q,[[x-13,402],[x-9,250],[x-15,120],[x-4,60],[x+8,60],[x+13,130],[x+9,250],[x+15,402]],goiva(K,P,Math.PI/2,60,1.8,5),{k:K,l:2.6,d:0});for(const[a,b,r]of[[x-24,60,44],[x+26,44,40],[x+4,22,46],[x-40,96,26],[x+44,86,26]]){forma(q,X.rude(Array.from({length:15},(_,i)=>[a+Math.cos(i/14*TAU)*r,b+Math.sin(i/14*TAU)*r*.74]),4,12,a|0),goiva('#6d8a3a',K,-.5,70,1.8,8),{l:2.4,d:0})}}});
  // a rede, com ele dentro
  const b=Math.sin(t*.03)*7;g.save();g.translate(200+b,0);linha(g,`M${-134-b} 206Q-104 252-94 274M${136-b} 206Q106 252 98 274`,K,3);forma(g,'M-94 272C-60 346 62 346 98 272C60 300-56 300-94 272Z',goiva(V,K,.1,90,1.7,5),{d:0});
  const q=X.gravado('dorme'+((t/12|0)%6),110,74,z=>calango(z,50,52,1,{pose:poseDe('rede',(t/12|0)%6*30,{}),t:(t/12|0)%6*12,traje:'cangaceiro',cauda:false,garras:true,puxa:0,semArma:true,semChapeu:true,olho:2}),{z:5});X.poe(g,q,4,330,2.5,1,-.12,.455,.70);forma(g,'M-94 272C-62 330 62 330 98 272C72 368-68 368-94 272Z',V);for(let i=0;i<9;i++){const u=(i+.5)/9*2-1;linha(g,`M${u*80} ${318-u*u*32}l${-3+u*4} ${22-u*u*8}`,[O,P,A][i%3],3.4)}linha(g,'M-76 304C-50 340 54 340 80 304',K,1.6);for(let i=0;i<12;i++){const u=(i+.5)/12*2-1;linha(g,`M${u*62} ${342-u*u*22}v9`,P,1.6)}rabo(g,curva(66,308,64,1.25,t,{v:.05,amp:.35,on:3}),11,A,K);g.restore();
  // chapéu e caixa no chão; do lado, uma muda
  forma(g,'M90 382C108 371 176 371 194 382C176 391 108 391 90 382Z',goiva(O,K,0,60,1.5,3));forma(g,'M114 379C112 348 170 348 170 379C150 384 134 384 114 379Z',goiva(O,K,.3,60,1.5,4));X.astro(g,142,367,7,P,5);X.caixa(g,250,378,.56,.3);const m=ate(.3,.9,u);linha(g,`M306 382q2-${16*m} 0-${30*m}`,'#4c6a24',3.4);for(const s of[-1,1])forma(g,`M306 ${382-22*m}q${s*13*m}-${12*m} ${s*18*m}-${2*m}q${-s*8*m} ${7*m} ${-s*18*m} ${2*m}Z`,'#6d8a3a',{l:1.6,d:0});X.notas(g,232,268,t,2)}}
 ];
 /* ---- os créditos: todo mundo passa dançando ---- */
 const DESFILE=[['Calango','ele mesmo','h'],['Zé Cururu','viola e mapa','cururu'],['Vó Jabota','guarda das caudas','jabota'],['Dona Traça','tipografia','traca'],['Dona Bilro','renda e rótulo','bilro'],['Mestra Ferrugem','amolação','ferrugem'],['Mestre Estopim','fogos','estopim'],['Seu Barrica','transporte','barrica'],['Tonho Tatu','coragem','tonho'],['Zeca Chocalho','ganzá','zeca'],['A Pintora','paredes','pintora'],['Comadre Raposa','não estava aqui','raposa'],['Seu Remanso','paciência','barqueiro'],['Dona Cágada','testemunha','cagada'],['Dona Garapa','garapa','alambiqueira'],['Beata Mariposa','velas','santa'],['Mãe Timbu','reza','curandeira'],['Rainha Uruçu','mel','urucu']];
 function desfile(g,t){
  X.parado(g,'baile',q=>{papel(q,K);const r=sorte(5);for(let i=0;i<40;i++)X.astro(q,r()*400,r()*150,1.4+r()*r()*7,r()<.3?O:P);q.fillStyle=goiva('#0f0a0a',P,0,30,1.3,7);chao(q,[[-4,214],[90,180],[190,206],[290,176],[404,204]],goiva('#0f0a0a',P,-.5,50,1.4,7),{sem:4});q.fillStyle=goiva(K,'#7a4a34',.05,70,2,8);q.fillRect(-2,232,404,60);vila(q,248,0,1);chao(q,[[-4,288],[404,286]],goiva(O,K,0,60,1.6,9),{sem:3})});
  varais(g,248,t);X.bandeiras(g,-6,70,210,40,t,15,30);X.bandeiras(g,210,40,406,76,t+40,13,26);const L=176,n=DESFILE.length,v=t*1.15;
  // foguete de São João
  for(let i=0;i<3;i++){const c=(t+i*97)%290,x=70+((i*131+Math.floor((t+i*97)/290)*83)%270),y=60+i*22;if(c<60)linha(g,`M${x} ${270-c*3.4}v14`,O,3);else if(c<120){const k=(c-60)/60;for(let j=0;j<12;j++){const a=j/12*TAU;linha(g,`M${x+Math.cos(a)*k*30} ${y+Math.sin(a)*k*30}l${Math.cos(a)*10*(1-k)} ${Math.sin(a)*10*(1-k)}`,[V,O,P][j%3],3.4*(1-k)+.4)}}}
  for(let i=0;i<n;i++){const x=v-70-i*L;if(x<-90||x>490)continue;const[,,id]=DESFILE[i],s=Math.abs(Math.sin(t*.11+i*1.3)),y=366-s*13,q=id==='h'?X.heroi('fala',(t/8|0)%8*8):X.pessoa(id,(t/8|0)%8*8,true,id==='tonho'?4:1);bola(g,x,370,40-s*8,6-s,K);if(id==='h')X.poe(g,q,x,y+18,2.7,1,Math.sin(t*.11+i)*.05,.435,.865);else X.poe(g,q,x,y,2.15,1,Math.sin(t*.11+i)*.05,.477,.917)}
  X.notas(g,30,150,t,2,O);X.notas(g,330,160,t+40,2,A);
 }
 const nomeDa=t=>{const i=Math.floor((t*1.15-180)/176);return i<0?0:Math.min(DESFILE.length-1,i)};
 return{ABERTURA,NOITE,INVERNO,DESFILE,desfile,nomeDa};
})();
