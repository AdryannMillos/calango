/* ---------- a Caranguejeira, no covil: corre no chão, some no teto e despenca em cima ---------- */
receita({
 id:'aranha',nome:'Caranguejeira',sala:'g4',vida:43,tostoes:18,roteiro:['bote','teia','sobe','bote'],
 arena:arenaDe('g4',10,35,{portas:[152,568],teto:2}),fora:[em('g4',118),em('g4',610)],premio:['renda',22,17],repouso:26,
 dicas:['Quando ela some no teto, o anel no chão mostra onde vai cair: saia de baixo e volte batendo.','A teia prende o pé. Bata nela para devolver.'],cores:['#5a4436','#c98a5a','#e8d4b4'],
 nova:v=>({w:42,h:26,x:SALA.g4.x*T+(v?26:24)*T-21,y:SALA.g4.y*T+17*T-26,dir:-1,teto:0}),
 corpo:e=>[{x:e.x+9,y:e.y+9,w:e.w-18,h:e.h-10}],
 ronda(e,c){c.olha();const v=c.ab>96?1.4:c.ab<64?-1.3:0;e.vx=mistura(e.vx,v*e.dir,.16);e.fase+=e.vx*e.dir*.24;c.chao()},
 escolhe:(e,c)=>[...(c.ab<80?['bote','sobe','pelos']:['bote','teia','sobe']),...(e.dois?['filhotes','sobe']:[])],
 vira(e){e.teto=0},
 golpes:{
  bote(e,c,m){const n=c.dur(32,26);if(!e.ar){e.vx=0;if(m<n-10)c.olha();c.chao();c.avisa(n);if(m>=n){e.ar=true;e.arma=0;pulaAte(e,naArena(c.cx+e.dir*trava(c.ab+20,70,170),26),34);e.vx=trava(e.vx,-6,6);som('guincho');mover(e,0,10)}return}
   c.chao();if(e.onGround){e.ar=false;poeira(c.cx,c.pe,6,0);som('batida');if(e.dois&&!e.vez){e.vez=1;c.olha();e.mt=8;return}e.folga=c.dur(50,40);c.vai('cansa')}},
  // sobe no fio, anda no teto procurando ele e larga
  sobe(e,c,m){const alto=cur.y*T+2*T+2;e.vx=0;if(m<18){c.chao();c.avisa(18);if(m===2)som('teia');return}e.arma=0;e.vy=0;e.y=mistura(e.y,alto,.12);e.teto=suave(18,40,m);e.onGround=false;if(m>=46){e.y=alto;c.vai('mira');e.vez2=0}},
  mira(e,c,m){const n=c.dur(58,46);e.teto=1;if(m<n-20){e.vx=trava(c.dx*.09,-3.2,3.2);e.x=trava(e.x+e.vx,ARENA.x0+4,ARENA.x1-e.w-4);e.fase+=Math.abs(e.vx)*.2}else e.vx=0;c.avisa(n);if(m%9===0)poeira(c.cx,e.y+8,1,0);if(m>=n){e.vy=6;e.teto=0;som('guincho');c.vai('desaba')}},
  desaba(e,c){e.vx=0;mover(e,.6,11);if(e.onGround){tremor=11;som('batida');abala(c.cx,c.pe,.7);poeira(c.cx,c.pe,12,0);if(e.dois)ondas(c.cx,e.y+e.h,3);e.folga=c.dur(62,50);c.vai('cansa')}},
  // três bolas de teia: no chão viram visgo que segura o pé
  teia(e,c,m){const n=c.dur(32,26);e.vx=0;if(m<n)c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('teia');for(const i of e.dois?[-1,0,1,2]:[-1,0,1]){const[vx,vy]=arco(c.dx+i*44,4,.15,46);atira('teia',c.cx+e.dir*16,c.pe-20,trava(vx,-4,4),vy,{g:.15,w:10,h:10,cai:q=>{if(!q.meu)solta_('visgo',q.x-9,chaoEm(q.x+5,q.y-8)-6,28,6,v=>{if(v.t>200)v.fim=1;if(p.onGround&&bate(p,v)){p.vx*=.55;if(p.t%9===0)poeira(p.x+5,p.y+20,1,0)}})}})}}if(m>=n+30){e.folga=c.dur(40,30);c.vai('cansa')}},
  // de perto, coça as costas e solta pelo que espeta
  pelos(e,c,m){const n=30;e.vx=0;c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('arremesso');for(let i=0;i<6;i++){const a=-Math.PI*(.12+.76*i/5);atira('espinho',c.cx,c.pe-22,Math.cos(a)*3,Math.sin(a)*3,{w:6,h:6,vida:60})}}if(m>=n+24){e.folga=40;c.vai('cansa')}},
  filhotes(e,c,m){const n=34;e.vx=0;c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('guincho');if(bichos.filter(b=>b.vivo).length<2)for(const d of[-1,1])chamaBicho('fil',naArena(c.cx+d*30),c.pe,{vx:d*2,vy:-3,onGround:false})}if(m>=n+20){e.folga=30;c.vai('cansa')}}
 }
});
/* filhote de caranguejeira: corre para cima dele e cai com um golpe */
MOB.fil={w:12,h:8,hp:.9,n:0,chao:1,cores:['#5a4436','#c98a5a','#1b0f10'],anda(e,o){avisa(e,e.modo==='arma');if(empurrado(e));else if(e.modo==='arma'){e.vx=0;if(e.mt>=18){vira(e,'pula');e.vy=-3.6;e.vx=e.dir*2.4;e.onGround=false}}else if(e.modo==='pula'){if(e.onGround){e.vx=0;vira(e,'cansa')}}else if(e.modo==='cansa'){if(e.mt>30)vira(e,'anda')}else{encara(e,o.dx);e.vx=e.dir*1.2;if(perto_(o,38,24)&&e.onGround)vira(e,'arma')}mover(e,.4,7)}};

/* ---------- Cabriola, no curral: cabra de chifre em brasa e bafo de fogo. Vencida, larga o rojão que tinha engolido ---------- */
receita({
 id:'cabra',nome:'Cabriola',sala:'k5',vida:52,tostoes:22,roteiro:['marrada','bafo','salto','cospe'],
 arena:arenaDe('k5',10,38,{portas:[152,616],teto:2}),fora:[em('k5',116),em('k5',660)],premio:['rojao',24,17],repouso:31,
 dicas:['Antes do bafo ela puxa o ar: suba na prateleira ou passe para trás dela.','Ela pula de prateleira em prateleira. Espere embaixo e bata quando ela pousar.'],cores:['#3a2a30','#ff8a2a','#ffd27a'],
 nova:v=>({w:38,h:36,x:SALA.k5.x*T+(v?31:27)*T-19,y:SALA.k5.y*T+17*T-36,dir:-1,bafo:0}),
 corpo:e=>e.modo==='bafo'||e.modo==='cospe'?[]:[{x:e.x+6,y:e.y+8,w:e.w-12,h:e.h-10}],
 ronda(e,c){c.olha();const v=c.ab>110?1.3:c.ab<64?-1:0;e.vx=mistura(e.vx,v*e.dir,.12);e.fase+=e.vx*e.dir*.2;c.chao()},
 escolhe:(e,c)=>c.ab<86?['bafo','salto','marrada']:['marrada','cospe','salto','bafo'],
 golpes:{
  // corre, e se errar freia, vira e vem de novo na segunda metade
  marrada(e,c,m){const n=c.dur(34,28);if(m<n){e.vx=0;if(m<n-8)c.olha();c.chao();c.avisa(n);if(m%7===0)poeira(c.cx-e.dir*14,c.pe,2,-e.dir);return}
   e.arma=0;if(m===n)som('berro');e.vx=mistura(e.vx,e.dir*c.dur(5,5.6),.16);e.fase+=.42;c.chao();if(m%4===0)brasa(c.cx-e.dir*16,c.pe-4,-e.dir,-.6);
   if(e.wall){tremor=11;som('batida');faisca(c.cx+e.wall*20,c.pe-24,14,['#fff3c4','#ff8a2a'],3.2);if(e.dois&&!e.vez){e.vez=1;e.dir=-e.wall;e.mt=6;e.vx=0;return}e.vx=-e.wall*1.6;e.folga=c.dur(100,84);c.vai('tonta')}},
  // puxa o ar e sopra fogo rente ao chão, varrendo de perto para longe
  bafo(e,c,m){const n=c.dur(40,34);e.vx=0;if(m<n-10)c.olha();c.chao();if(m<=n){c.avisa(n);if(m===2)som('sopro');return}e.arma=0;const u=m-n;if(u===1)som('labareda');e.bafo=u<48?1:Math.max(0,1-(u-48)/10);
   if(u<50){const l=Math.min(118,20+u*5);e.atinge={x:e.dir>0?c.cx+16:c.cx-16-l,y:c.pe-24,w:l,h:22};if(e.dois&&u===30)for(const i of[0,1,2]){const[vx,vy]=arco(e.dir*(150+i*50),0,.2,50);atira('fogo',c.cx+e.dir*18,c.pe-26,vx,vy,{g:.2})}}
   if(u>=60){e.bafo=0;e.folga=c.dur(50,40);c.vai('cansa')}},
  // salta alto com os cascos em brasa
  salto(e,c,m){const n=c.dur(30,24);if(!e.ar){e.vx=0;c.olha();c.chao();c.avisa(n);if(m>=n){e.ar=true;e.arma=0;e.alvoX=naArena(c.px,24);pulaAte(e,e.alvoX,108);som('pulo');mover(e,0,10)}return}
   c.chao();if(e.onGround){e.ar=false;e.vx=0;tremor=9;som('batida');poeira(c.cx,c.pe,10,0);solta_('chamaChao',c.cx-30,e.y+e.h-14,60,14,q=>{q.fere=q.t<34;if(q.t>44)q.fim=1},{fere:1});if(e.dois&&e.vez<1){e.vez++;e.mt=4;return}e.folga=c.dur(50,40);c.vai('cansa')}},
  // três bolas de fogo em arco: dá para rebater
  cospe(e,c,m){const n=c.dur(32,26),k=c.dur(3,4);e.vx=0;c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%14===0&&(m-n)/14<k){som('faisca');const[vx,vy]=arco(c.dx,-10,.16,44);atira('fogo',c.cx+e.dir*18,c.pe-32,trava(vx,-4.6,4.6),vy,{g:.16})}if(m>=n+k*14+10){e.folga=c.dur(44,34);c.vai('cansa')}}
 }
});
