/* ---------- La Ursa, no Beco do Carnaval: pede dinheiro e, se não dão, ela pega ---------- */
receita({
 id:'ursa',nome:'La Ursa',sala:'v7',vida:30,tostoes:10,roteiro:['danca','pandeiro','patada'],
 arena:arenaDe('v7',10,37,{portas:[152,600]}),fora:[em('v7',100),em('v7',624)],premio:['gaveta',20,15],repouso:29,
 dicas:['Quando ela ergue o pandeiro, ele vai e volta: pule nas duas vezes, ou bata nele.','Ela pula alto na dança. Passe por baixo.'],cores:['#f0b83c','#d3402e','#3f8f5a','#f7ead0'],
 nova:v=>({w:32,h:40,x:SALA.v7.x*T+(v?29:26)*T-16,y:SALA.v7.y*T+15*T-40,dir:-1,bolso:0}),
 // quando ela acerta, leva tostões; vencida, devolve em dobro
 feriu(e){const n=Math.max(0,Math.min(p.money,5));if(n){p.money-=n;e.bolso+=n;umaVez('ursa-leva','“A Ursa quer dinheiro!” Ela pegou os teus tostões. Vença a festa e ela devolve em dobro.')}},
 cai(e){if(e.mt===20&&e.bolso){for(let i=0;i<Math.min(40,e.bolso*2);i++)moedas.push({x:e.x+16,y:e.y+4,w:5,h:5,vx:(Math.random()-.5)*5,vy:-2.4-Math.random()*3,t:-i,onGround:false});e.bolso=0}},
 ronda(e,c){c.olha();const v=c.ab>96?1.15:c.ab<50?-.7:0;e.vx=mistura(e.vx,v*e.dir,.12);e.fase+=Math.abs(e.vx)*.16;c.chao()},
 escolhe:(e,c)=>[...(c.ab<66?['patada','patada','danca']:['pandeiro','danca','danca']),...(e.dois?['rola','moedas']:[])],
 golpes:{
  patada(e,c,m){const n=c.dur(34,28);e.vx=0;if(m<n-14)c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('arremesso');e.vx=e.dir*3}if(m>n&&m<n+7)e.atinge={x:e.dir>0?c.cx+4:c.cx-50,y:c.pe-42,w:46,h:40};if(m>=n+14){e.folga=c.dur(46,38);c.vai('cansa')}},
  // o pandeiro sai, faz a volta e retorna para a mão
  pandeiro(e,c,m){const n=c.dur(36,30);e.vx=0;if(m<n-8)c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;
   if(m===n){som('guizo');const d=e.dir;e.pand=atira('pandeiro',c.cx+d*18,c.pe-15,d*c.dur(5,5.6),0,{w:14,h:14,vida:140,passa:1,passo:q=>{q.vx-=d*.085;const y=q.volta?c.pe-15:c.pe-15;q.y+=(y-7-q.y)*.1;if(q.vx*d<0&&bate(q,{x:e.x,y:e.y,w:e.w,h:e.h}))q.fim=1}})}
   if(m>n+10&&(!e.pand||e.pand.fim||e.pand.meu||m>n+130)){e.pand=null;e.folga=c.dur(36,28);c.vai('cansa')}},
  // três pulos no compasso. No alto dá para passar por baixo
  danca(e,c,m){if(!e.vez&&m===0)e.vez=0;if(e.onGround&&m<c.dur(26,20)){e.vx=0;c.olha();c.chao();c.avisa(c.dur(26,20))}
   else if(e.onGround&&!e.ar){e.ar=true;e.arma=0;e.vez++;pulaAte(e,naArena(c.cx+trava(c.dx,-120,120),30),58);som('pulo');mover(e,0,10)}
   else{c.chao();if(e.onGround){e.ar=false;e.vx=0;tremor=Math.max(tremor,6);som('batida');poeira(c.cx,c.pe,8,0);if(e.dois)ondas(c.cx,e.y+e.h,2.6);if(e.vez>=3){e.vez=0;e.folga=c.dur(48,40);c.vai('cansa')}else e.mt=6}}},
  // cambalhota: vira uma bola de retalho e só para na parede
  rola(e,c,m){const n=30;if(m<n){e.vx=0;c.olha();c.chao();c.avisa(n)}else{if(m===n){som('rola');e.vx=0}e.arma=0;e.vx=mistura(e.vx,e.dir*4.7,.14);e.fase+=Math.abs(e.vx)*.09;c.chao();if(m%4===0)poeira(c.cx-e.dir*14,c.pe,2,-e.dir);if(e.wall){tremor=10;som('batida');e.vx=-e.wall*2;faisca(c.cx+e.wall*16,c.pe-18,12,['#fff3c4','#f0b83c','#d3402e'],3);e.folga=96;c.vai('tonta')}}},
  // joga os tostões roubados para o alto: dá para rebater
  moedas(e,c,m){const n=30;e.vx=0;c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('moeda');for(let i=0;i<5;i++){const[vx,vy]=arco(c.dx*.35+(i-2)*34,20,.2,46+i*3);atira('tostao',c.cx,c.pe-38,vx,vy,{g:.2,w:9,h:9})}}if(m>=n+26){e.folga=34;c.vai('cansa')}}
 }
});
/* ---------- Zé Bolão, no Rodeio: tatu-bola do tamanho de um barril. Fechado, nem adianta bater ---------- */
receita({
 id:'tatu',nome:'Zé Bolão',sala:'a3',vida:31,tostoes:16,roteiro:['rola','salto','rola'],
 arena:arenaDe('a3',4,34,{portas:[56,552]}),fora:[em('a3',586),em('a3',586)],premio:['rot-mandacaru',19,15],repouso:22,chega:60,
 dicas:['Fechado, o casco dele não sente nada. Suba num toco, deixe ele bater e, quando ele ficar tonto, bata.','Com raiva, ele aprende a pular os tocos. Aí é você que tem de pular por cima dele.','Quando ele pula, o anel no chão mostra onde vai cair.'],cores:['#c9a06a','#8a6a44','#f0dcb4'],
 dizDuro:'Com o casco fechado não adianta. Espere ele abrir.',
 nova:v=>({w:40,h:37,x:SALA.a3.x*T+(v?22:20)*T,y:SALA.a3.y*T+15*T-37,dir:1,giro:0,bola:0}),
 apara:e=>['enrola','rola','salto','quica'].includes(e.modo),
 ronda(e,c){c.olha();const v=c.ab>110?.9:c.ab<60?-.8:0;e.vx=mistura(e.vx,v*e.dir,.1);e.fase+=Math.abs(e.vx)*.18;c.chao();if(e.wall&&c.ab<60)e.espera=0},
 escolhe:(e,c)=>c.ab<70?['cava','salto','rola']:['rola','rola','salto','cava'],
 golpes:{
  // fecha, treme e rola: bate no toco ou na parede e volta. Na última batida ele abre, tonto. Depois da metade da vida, pula os tocos
  rola(e,c,m){const n=c.dur(42,34);if(m<n){e.vx=0;c.olha();c.chao();c.avisa(n);e.giro+=m*.012*e.dir;if(m%5===0)poeira(c.cx,c.pe,1,-e.dir);return}
   if(m===n){e.arma=0;e.bate=0;som('rola')}e.vx=mistura(e.vx,e.dir*c.dur(3.8,4.6),.1);c.chao(.4);e.giro+=e.vx/15;
   if(e.onGround&&m%5===0)poeira(c.cx-e.dir*12,c.pe,1,-e.dir);
   if(e.onGround&&e.dois){const tx=Math.floor((c.cx+e.dir*44)/T);if(firme(tx,Math.floor((c.pe-6)/T))&&tx*T>ARENA.x0+8&&tx*T<ARENA.x1-24){e.vy=-7.6;e.onGround=false;som('pulo')}}
   if(e.wall){const noCanto=!e.dois||(e.wall>0?c.cx>ARENA.x1-40:c.cx<ARENA.x0+40);e.dir=-e.wall;if(noCanto){e.bate++;tremor=9;som('batida');faisca(c.cx+e.wall*15,c.pe-14,12,['#fff3c4','#c9a06a'],3);if(e.dois){despenca(c.px,40,'pedrona');despenca(c.px+(Math.random()-.5)*150,54,'pedrona')}if(e.bate>=c.dur(2,3)){e.vy=-3.4;e.vx=-e.wall*1.8;e.giro=0;return c.vai('tonta')}e.vx=e.dir*3}else e.vx=e.dir*2}
   if(m>520)c.vai('tonta')},
  // pula fechado em cima dele: anel no chão, onda para os dois lados
  salto(e,c,m){const n=c.dur(34,28);if(m<n&&!e.ar){e.vx=0;c.olha();c.chao();c.avisa(n);if(m===n-1){e.alvoX=naArena(c.px,24);e.ar=true;e.arma=0;pulaAte(e,e.alvoX,104);som('pulo');mover(e,0,10)}return}
   c.chao();e.giro+=.3*e.dir;if(e.onGround){e.ar=false;e.vx=0;e.giro=0;tremor=12;som('batida');abala(c.cx,c.pe,.8);poeira(c.cx,c.pe,12,0);ondas(c.cx,e.y+e.h,c.dur(2.8,3.3));e.folga=c.dur(56,44);c.vai('cansa')}},
  // cava e joga pedra em arco
  cava(e,c,m){const n=c.dur(32,26),k=c.dur(3,4);e.vx=0;if(m<n)c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%11===0&&(m-n)/11<k){const i=(m-n)/11,[vx,vy]=arco(c.dx+(i-1)*30,-6,.22,44);som('arremesso');atira('pedra',c.cx+e.dir*14,c.pe-12,trava(vx,-4.4,4.4),vy,{g:.22});poeira(c.cx+e.dir*12,c.pe,3,e.dir)}if(m>=n+k*11+16){e.folga=c.dur(44,34);c.vai('cansa')}}
 }
});
