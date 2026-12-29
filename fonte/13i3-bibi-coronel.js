/* ---------- Bibiana, a calanga que ficou: baladeira, pulo e pé ligeiro. Não é inimiga: quer saber se ele não vai fugir de novo.
   Vencida, lembra a ele como é que calango anda em parede ---------- */
receita({
 id:'bibi',nome:'Bibiana',sala:'k10',vida:58,tostoes:24,roteiro:['tiro','chute','tripla'],
 arena:arenaDe('k10',14,37,{portas:[216,600],teto:1}),fora:[em('k10',176),em('k10',622)],premio:['cola',25,17],repouso:31,
 dicas:['A pedra da baladeira volta se você bater nela na hora certa.','Quando Bibiana cruza os braços, não bata: ela está esperando o golpe.'],cores:['#e8a07a','#4fb0c8','#f1e2c0'],
 dizDuro:'Ela aparou. Espere ela baixar a guarda.',
 nova:v=>({w:13,h:24,x:SALA.k10.x*T+(v?31:29)*T,y:SALA.k10.y*T+17*T-24,dir:-1}),
 apara:e=>e.modo==='guarda',apanha(e){if(e.modo==='guarda'&&e.mt>6){e.modo='revida';e.mt=0;e.ar=false;e.arma=0}},
 ronda(e,c){c.olha();if(e.onGround){const q=c.ab<70?-1:c.ab>150?1:0;if(q<0&&e.mt%26===8&&!e.wall){e.vy=-4.6;e.vx=-e.dir*3.2;e.onGround=false;som('pulo')}else e.vx=mistura(e.vx,q>0?e.dir*1.9:0,.2)}e.fase+=Math.abs(e.vx)*.14;c.chao()},
 escolhe:(e,c)=>c.ab<76?['chute','guarda','tripla','guarda']:['tiro','tripla','chute','chuva'],
 golpes:{
  // mira com o olho: a linha mostra para onde vai a pedra
  tiro(e,c,m){const n=c.dur(38,30),k=c.dur(1,2);e.vx=0;c.chao();if(m<n-9){c.olha();e.mira=Math.atan2(c.py-(c.pe-16),c.dx)}if(m<=n)c.avisa(n);if(m===n){e.arma=0;som('arremesso');atira('pedra',c.cx+e.dir*8,c.pe-16,Math.cos(e.mira)*6.4,Math.sin(e.mira)*6.4,{vida:110});e.vez=(e.vez||0)+1;if(e.vez<k)e.mt=n-22}if(m>=n+16){e.folga=c.dur(40,30);c.vai('cansa')}},
  // pula para trás e solta três de uma vez
  tripla(e,c,m){const n=22;if(m<n){e.vx=0;c.olha();c.chao();c.avisa(n);return}if(m===n){e.arma=0;e.vy=-5.6;e.vx=-e.dir*2.4;e.onGround=false;som('pulo')}c.chao(.36);if(m===n+11){som('arremesso');const a=Math.atan2(c.py-c.cy,c.dx);for(const i of e.dois?[-2,-1,0,1,2]:[-1,0,1])atira('pedra',c.cx+e.dir*8,c.pe-16,Math.cos(a+i*.26)*4.4,Math.sin(a+i*.26)*4.4,{vida:120})}if(m>n+12&&e.onGround){e.vx=0;e.folga=c.dur(38,28);c.vai('cansa')}},
  // corre num pé só: passa por cima quem pula
  chute(e,c,m){const n=c.dur(28,23);if(m<n){e.vx=0;if(m<n-6)c.olha();c.chao();c.avisa(n);return}e.arma=0;const u=m-n;if(u===0)som('carreira');if(u<22){e.vx=e.dir*6;e.atinge={x:e.dir>0?e.x+4:e.x-10,y:c.pe-18,w:19,h:16};if(u%3===0)poeira(c.cx-e.dir*8,c.pe,1,-e.dir)}else e.vx*=.8;c.chao();if(e.wall&&u<22)e.mt=n+22;if(u>=30){if(e.dois&&!e.vez){e.vez=1;c.olha();e.mt=6;return}e.folga=c.dur(50,40);c.vai('cansa')}},
  // sobe na prateleira e faz chover pedra
  chuva(e,c,m){if(!e.vez){if(m<18){e.vx=0;c.chao();return}if(!e.ar){e.ar=true;c.olha();pulaAte(e,ARENA.meio,124);som('pulo');mover(e,0,10);return}c.chao();if(e.onGround){e.ar=false;e.vx=0;e.vez=1;e.mt=0}return}
   e.vx=0;c.chao();c.olha();const n=24,k=c.dur(5,7),i=(m-n)/12;if(m<=n)c.avisa(n);else e.arma=0;if(i>=0&&i<k&&i%1===0){som('arremesso');despenca(i%2?c.px+(Math.random()-.5)*190:c.px,40,'pedrona')}
   if(m>n+k*12+26){pulaAte(e,naArena(c.cx+(c.dx<0?-1:1)*96,24),26);mover(e,0,10);c.vai('desce')}},
  desce(e,c){c.chao();if(e.onGround){e.vx=0;poeira(c.cx,c.pe,4,0);e.folga=c.dur(46,36);c.vai('cansa')}},
  // espera o golpe para devolver. Sem golpe, ela cansa de esperar
  guarda(e,c,m){e.vx=0;c.olha();c.chao();e.arma=0;if(m>=c.dur(64,52)){e.folga=30;c.vai('cansa')}},
  revida(e,c,m){const n=15;if(m<n){e.vx=0;c.chao();if(m<6)c.olha();e.arma=Math.min(1,m/n+.3);return}e.arma=0;if(m===n)som('golpe');e.vx=m<n+9?e.dir*4.4:e.vx*.8;if(m<n+10)e.atinge={x:e.dir>0?c.cx:c.cx-36,y:c.pe-26,w:36,h:22};c.chao();if(m>=n+22){e.folga=36;c.vai('cansa')}}
 }
});
/* ---------- Coronel Teiú: terno branco, bengala, garrucha e muito rabo. Foi ele que mandou fechar a água ---------- */
receita({
 id:'coronel',nome:'Coronel Teiú',sala:'u7',vida:112,tostoes:40,roteiro:['bengala','garrucha','rabo'],chama:['rat'],
 arena:arenaDe('u7',9,40,{portas:[136,648],teto:2}),fora:[em('u7',90),em('u7',680)],premio:['carranca1',24,19],repouso:33,chega:60,
 dicas:['A linha da garrucha para de mexer um instante antes do tiro. É aí que se sai da frente.','Quando ele gira, o rabo varre o chão dos dois lados: pule.'],cores:['#f4ead4','#3c5a44','#c9a02c'],
 nova:v=>({w:24,h:44,x:SALA.u7.x*T+(v?33:30)*T-12,y:SALA.u7.y*T+19*T-44,dir:-1}),
 ronda(e,c){c.olha();const v=c.ab>104?1.2:c.ab<56?-.9:0;e.vx=mistura(e.vx,v*e.dir,.12);e.fase+=e.vx*e.dir*.13;c.chao()},
 escolhe:(e,c)=>[...(c.ab<78?['bengala','rabo','bengala','salto']:['garrucha','salto','garrucha']),...(c.ab>60&&bichos.filter(b=>b.vivo).length<1?['capanga']:[])],
 golpes:{
  bengala(e,c,m){const n=c.dur(32,26);if(m<n){e.vx=0;if(m<n-8)c.olha();c.chao();c.avisa(n);return}e.arma=0;const u=m-n;if(u===0){som('arremesso');e.vx=e.dir*3.4}else e.vx*=.86;c.chao();if(u<8)e.atinge={x:e.dir>0?c.cx+4:c.cx-62,y:c.pe-40,w:58,h:36};
   if(e.dois&&u===20&&!e.vez){e.vez=1;c.olha();e.mt=n-15;return}if(u>=22){e.folga=c.dur(48,38);c.vai('cansa')}},
  garrucha(e,c,m){const n=c.dur(46,38),k=c.dur(2,3);e.vx=0;c.chao();if(m<n-13){c.olha();e.mira=Math.atan2(c.py-(c.pe-31),c.dx)}if(m<=n)c.avisa(n);if(m===n){e.arma=0;som('estala');tremor=Math.max(tremor,5);const x=c.cx+Math.cos(e.mira)*22,y=c.pe-31+Math.sin(e.mira)*22;atira('chumbo',x,y,Math.cos(e.mira)*8.4,Math.sin(e.mira)*8.4,{w:7,h:7,vida:90});poeira(x,y,7,e.dir);e.vez=(e.vez||0)+1;if(e.vez<k)e.mt=n-28}if(m>=n+20){e.folga=c.dur(56,44);c.vai('cansa')}},
  rabo(e,c,m){const n=c.dur(30,25);if(m<n){e.vx=0;if(m<8)c.olha();c.chao();c.avisa(n);return}e.arma=0;const u=m-n;if(u===0)som('arremesso');e.vx=0;c.chao();if(u<18)e.atinge={x:c.cx-68,y:c.pe-17,w:136,h:15};if(u%4===0&&u<18)poeira(c.cx+(u%8?50:-50),c.pe,2,u%8?1:-1);if(u>=26){e.folga=c.dur(50,40);c.vai('cansa')}},
  salto(e,c,m){const n=c.dur(32,26);if(!e.ar){e.vx=0;c.olha();c.chao();c.avisa(n);if(m>=n){e.ar=true;e.arma=0;e.alvoX=naArena(c.px,24);pulaAte(e,e.alvoX,92);som('pulo');mover(e,0,10)}return}c.chao();if(e.onGround){e.ar=false;e.vx=0;tremor=12;som('batida');abala(c.cx,c.pe,.7);poeira(c.cx,c.pe,12,0);if(e.dois)ondas(c.cx,e.y+e.h,3.2);e.folga=c.dur(52,42);c.vai('cansa')}},
  // assobia: dois ratos da fazenda entram correndo
  capanga(e,c,m){const n=36;e.vx=0;c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('assobio');const l=c.px<ARENA.meio?1:-1;for(const x of e.dois?[ARENA.x0+30,ARENA.x1-30]:[l>0?ARENA.x1-30:ARENA.x0+30])chamaBicho('rat',x,e.y+e.h)}if(m>=n+26){e.folga=34;c.vai('cansa')}}
 }
});
