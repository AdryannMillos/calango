/* ---------- Mestre Mamulengo: duas mãos enormes por trás do pano, e a cara de pau que só desce no fim ----------
   (x,y) é sempre a mão que está atacando; e.o é a outra; e.cara é a cabeça lá em cima */
receita({
 id:'mamu',nome:'Mestre Mamulengo',sala:'e8',vida:84,tostoes:44,roteiro:['soco','varre','fios','soco'],voa:true,chama:['mam'],
 arena:arenaDe('e8',9,41,{portas:[136,664],teto:2}),fora:[em('e8',100),em('e8',690)],premio:['carranca3',25,19],repouso:25,chega:70,
 dicas:['Depois do soco a mão fica presa no chão. É a hora de bater.','Fio de boneco avisa no chão antes de descer. Fique entre um e outro.'],cores:['#d8a868','#b8402e','#f4e6c8'],
 nova(v){const x=SALA.e8.x*T,y=SALA.e8.y*T;return{w:40,h:34,x:x+(v?21:18)*T-20,y:y+(v?9:8)*T,dir:1,mao:-1,o:{x:x+32*T,y:y+8*T+17},cara:{x:x+25*T,y:y+4.4*T,q:0},pega:0}},
 corpo(e){if(e.modo==='cara')return e.preso?[]:[{x:e.x+6,y:e.y+6,w:e.w-12,h:e.h-8}];return e.modo==='soco'||e.modo==='varre'||e.modo==='palma'?[{x:e.x+5,y:e.y+6,w:e.w-10,h:e.h-8}]:[]},
 // as duas mãos apanham, e a cara quando ela desce
 corpoTodo(e){const mao=(x,y,aberta)=>aberta?{x:x-16,y:y-29,w:32,h:28}:{x:x-19,y:y-39,w:38,h:56},cx=e.x+e.w/2,cy=e.y+e.h/2,o=mao(e.o.x,e.o.y,e.modo==='palma');return e.modo==='cara'||e.modo==='sobe'?[{x:cx-26,y:cy-68,w:52,h:92},{x:cx-32,y:cy-46,w:66,h:40},o]:[mao(cx,cy,e.modo==='varre'||e.modo==='palma'),o]},
 calma(e,c){vaiPara(e,(cur.x+21)*T,(cur.y+8)*T,2,.08);e.o.x=mistura(e.o.x,(cur.x+29)*T,.05);e.o.y=mistura(e.o.y,(cur.y+8)*T,.05)},
 paira(e,c){if(e.modo==='cansa')return outraMao(e,c);if(e.modo==='urra'){e.x=mistura(e.x,ARENA.meio+e.mao*90-20,.12);e.y=mistura(e.y,(cur.y+9)*T,.12);outraMao(e,c)}},
 desperta(e,c){vaiPara(e,ARENA.meio+e.mao*100,(cur.y+8.6)*T,3,.1);outraMao(e,c)},
 ronda(e,c){e.w=40;e.h=34;e.preso=0;vaiPara(e,naArena(ARENA.meio+e.mao*110+c.dx*.12,24),(cur.y+10)*T+Math.sin(e.ft*.06)*12,3.6,.1);e.dir=-e.mao;outraMao(e,c)},
 escolhe:(e,c)=>[...(e.dois?['cara','palma','palma']:[]),'soco','soco','varre','fios',...(bichos.filter(b=>b.vivo).length<1?['bonecos']:[])],
 vira(e){e.preso=0;e.w=40;e.h=34},
 cai(e){e.w=40;e.h=34;e.preso=1},
 golpes:{
  soco(e,c,m){const n=c.dur(46,37),chao=(cur.y+19)*T;outraMao(e,c);if(m<n){c.avisa(n);if(m<n-12)vaiPara(e,naArena(c.px,24),chao-132,6,.16);else{e.vx=0;e.vy=-.8;segueLinha(e,c.cx,c.cy-.8)}e.vq=2;return}
   if(m===n)som('arremesso');e.arma=0;e.vq=Math.min(12,e.vq+1.1);segueLinha(e,c.cx,Math.min(chao-e.h/2,c.cy+e.vq));if(c.cy>=chao-e.h/2-.5){tremor=12;som('batida');abala(c.cx,chao,.8);poeira(c.cx,chao,14,0);if(e.dois)ondas(c.cx,chao,3.2);trocaMao(e,e.dois&&!e.vez);if(e.dois&&!e.vez){e.vez=1;e.mt=6;return}e.folga=c.dur(74,60);c.vai('cansa')}},
  varre(e,c,m){const n=c.dur(44,36),chao=(cur.y+19)*T;outraMao(e,c);if(m<n){c.avisa(n);vaiPara(e,e.mao<0?ARENA.x0+24:ARENA.x1-24,chao-e.h/2,7,.16);return}if(m===n)som('arremesso');e.arma=0;segueLinha(e,c.cx-e.mao*c.dur(4.8,5.6),chao-e.h/2);if(m%3===0)poeira(c.cx,chao,2,e.mao);if(e.mao<0?c.cx>=ARENA.x1-24:c.cx<=ARENA.x0+24){tremor=7;som('batida');e.mao=-e.mao;e.folga=c.dur(60,48);c.vai('cansa')}},
  // as duas mãos batem palma com ele no meio
  palma(e,c,m){const n=44,chao=(cur.y+19)*T;if(m<n){c.avisa(n);if(m<n-10)e.alvoX=naArena(c.px,96);vaiPara(e,e.alvoX+e.mao*92,chao-26,7,.18);e.o.x=mistura(e.o.x,e.alvoX-e.mao*92,.16);e.o.y=mistura(e.o.y,chao-26,.16);return}e.arma=0;const u=(m-n)/11;if(u<=1){const q=92*(1-u*u)+17*u*u;segueLinha(e,e.alvoX+e.mao*q,chao-26);e.o.x=e.alvoX-e.mao*q;e.o.y=chao-26;e.atinge={x:e.o.x-14,y:e.o.y-14,w:28,h:28}}else{if(!e.vez){e.vez=1;som('tapa');tremor=12;abala(e.alvoX,chao-26,1);faisca(e.alvoX,chao-30,18,['#fff3c4','#d8a868'],3.4)}if(m>n+16){e.folga=66;c.vai('cansa')}}},
  // fios descem do teto: o chão marca onde
  fios(e,c,m){const n=30,k=c.dur(5,7);vaiPara(e,ARENA.meio+e.mao*70,(cur.y+6)*T,4,.1);outraMao(e,c);if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('teia');const l=(ARENA.x1-ARENA.x0-40)/k,s=Math.random()*l*.5;for(let i=0;i<k;i++)soltaFio(ARENA.x0+30+s+i*l,44,30)}if(e.dois&&m===n+58){const l=(ARENA.x1-ARENA.x0-40)/k,s=Math.random()*l*.5;for(let i=0;i<k;i++)soltaFio(ARENA.x0+30+s+i*l+l*.5,40,30)}
   if(m>=n+(e.dois?140:84)){e.alvoX=c.cx;e.folga=c.dur(30,22);c.vai('desce')}},
  // desce para respirar: a mão encosta no chão
  desce(e,c,m){const chao=(cur.y+19)*T;outraMao(e,c);vaiPara(e,c.cx,chao-e.h/2,5,.14);if(c.cy>chao-e.h/2-6||m>70){e.folga=c.dur(62,50);c.vai('cansa')}},
  bonecos(e,c,m){const n=36;vaiPara(e,ARENA.meio+e.mao*90,(cur.y+7)*T,4,.1);outraMao(e,c);if(m<=n)c.avisa(n);else e.arma=0;if(m===n){som('chocalho');for(const x of e.dois?[ARENA.x0+60,ARENA.x1-60]:[c.px<ARENA.meio?ARENA.x1-70:ARENA.x0+70])chamaBicho('mam',x,(cur.y+19)*T)}if(m>=n+20)c.vai('desce')},
  // a cabeça despenca do teto e fica rindo no chão, de boca aberta
  cara(e,c,m){const n=52,chao=(cur.y+19)*T,q=e.cara;outraMao(e,c);if(m===1){e.o2={x:c.cx,y:c.cy};e.w=58;e.h=60;e.x=q.x-29;e.y=q.y-30}if(e.preso){e.vx=0;segueLinha(e,c.cx,chao-30);if(m>=c.dur(120,104)){e.preso=0;c.vai('sobe')}return}
   if(m<n){c.avisa(n);const x=mistura(c.cx,naArena(c.px,40),m<n-14?.09:0);segueLinha(e,x,mistura(c.cy,(cur.y+5)*T,.1));e.vq=1;return}e.arma=0;e.vq=Math.min(11,e.vq+.9);segueLinha(e,c.cx,Math.min(chao-30,c.cy+e.vq));if(c.cy>=chao-30.5){e.preso=1;e.mt=1;tremor=16;som('batida');abala(c.cx,chao,1.2);poeira(c.cx,chao,20,0);ondas(c.cx,chao,3)}},
  sobe(e,c,m){vaiPara(e,ARENA.meio,(cur.y+4.4)*T,5,.12);outraMao(e,c);if(m>46){e.cara.x=c.cx;e.cara.y=(cur.y+4.4)*T;e.w=40;e.h=34;e.x=ARENA.meio+e.mao*110-20;e.y=(cur.y+8)*T;e.espera=30;c.vai('ronda')}}
 }
});
const outraMao=(e,c)=>{const q=ARENA.meio-e.mao*(e.modo==='cara'||e.modo==='sobe'?130:112);e.o.x=mistura(e.o.x,q,.06);e.o.y=mistura(e.o.y,(cur.y+9.4)*T+Math.sin(e.ft*.05+2)*10,.06);if(e.modo!=='cara'&&e.modo!=='sobe'){e.cara.x=mistura(e.cara.x,ARENA.meio+(p.x-ARENA.meio)*.12,.03);e.cara.y=mistura(e.cara.y,(cur.y+(e.dois?5.4:4.4))*T+Math.sin(e.ft*.04)*4,.05)}else if(e.modo==='cara')e.cara.y=(cur.y-6)*T};
const trocaMao=(e,sim)=>{if(!sim)return;const x=e.x,y=e.y;e.x=e.o.x-e.w/2;e.y=e.o.y-e.h/2;e.o.x=x+e.w/2;e.o.y=y+e.h/2;e.mao=-e.mao};
const soltaFio=(x,n,d)=>solta_('fio',x-3,(cur.y+2)*T,6,(chaoEm(x,(cur.y+4)*T)||0)-(cur.y+2)*T,q=>{q.fere=q.t>n&&q.t<n+d?1:0;if(q.t===n)som('teia');if(q.t>n+d+12)q.fim=1},{n,d});
/* ---------- Comadre Fulozinha: dona da mata, cabelo de cipó. Quanto mais perto o assobio, mais longe ela está ---------- */
receita({
 id:'fulo',nome:'Comadre Fulozinha',sala:'b7',vida:91,tostoes:40,roteiro:['chicote','cipos','assobio','roda'],
 arena:arenaDe('b7',6,38,{portas:[88,616],teto:1}),fora:[em('b7',60),em('b7',650)],premio:['carranca2',22,19],repouso:14,
 dicas:['Se o cabelo se enrola no chão, pule. Se ele sobe, fique parado embaixo.','Quando ela some, escute: assobio alto é ela longe, assobio baixinho é ela atrás de você.'],cores:['#6fae4a','#3f7a34','#c94a3a'],
 nova:v=>({w:16,h:32,x:SALA.b7.x*T+(v?14:20)*T,y:SALA.b7.y*T+19*T-32,dir:1,cabelo:0,sumida:0}),
 manso:['assobio'],
 vira(e){e.sumida=e.plana=0;e.cabelo=0},
 ronda(e,c){c.olha();if(e.onGround){const q=c.ab<74?-1:c.ab>150?1:0;if(q<0&&e.mt%30===10&&!e.wall){e.vy=-5;e.vx=-e.dir*3;e.onGround=false;som('pulo')}else e.vx=mistura(e.vx,q>0?e.dir*1.7:0,.16)}e.fase+=Math.abs(e.vx)*.13;c.chao(.36);e.cabelo=mistura(e.cabelo,0,.1)},
 escolhe:(e,c)=>c.ab<120?['chicote','chicote','cipos','assobio','roda']:['cipos','roda','assobio','cipos'],
 golpes:{
  // baixo: enrola no chão, é para pular. Alto: sobe, é para ficar no chão
  chicote(e,c,m){const n=c.dur(36,29);if(m===1)e.alto=Math.random()<.5;e.vx=0;if(m<n-8)c.olha();c.chao();if(m<n){c.avisa(n);e.cabelo=e.alto?m/n:-m/n;return}e.arma=0;const u=m-n;if(u===0)som('chicote');e.estica=u<14?Math.min(1,(u+1)/5):Math.max(0,1-(u-14)/9);if(u<13){const w=30+118*e.estica;e.atinge=e.alto?{x:e.dir>0?c.cx:c.cx-w,y:c.pe-60,w,h:26}:{x:e.dir>0?c.cx:c.cx-w,y:c.pe-15,w,h:14}}
   if(u>=22){e.estica=0;if(e.dois&&(e.vez||0)<1){e.vez=1;e.alto=!e.alto;e.mt=8;return}e.folga=c.dur(54,42);c.vai('cansa')}},
  // cipós que furam o chão atrás dele, um depois do outro
  cipos(e,c,m){const n=30,k=c.dur(3,5);e.vx=0;c.olha();c.chao();if(m<=n){c.avisa(n);e.cabelo=-m/n*.6}else e.arma=0;if(m>=n&&(m-n)%17===0&&(m-n)/17<k){som('estala');const x=naArena(c.px+p.vx*10,14);soltaCipo(x,34)}if(m>=n+k*17+34){e.folga=c.dur(52,40);c.vai('cansa')}},
  // some num pé de vento e aparece noutro lugar
  assobio(e,c,m){const LUG=[[21,11],[12.5,14],[29.5,14],[10,19],[34,19],[22,19]];if(m===1){som('assobio');plumas(c.cx,c.cy,8)}if(m<14){e.vx=0;c.chao();e.plana=e.sumida=m/14;return}if(m===14){const l=LUG.map(([a,b])=>[(cur.x+a)*T,(cur.y+b)*T]).filter(([x])=>Math.abs(x-c.px)>90),q=l[Math.random()*l.length|0]||[ARENA.meio,(cur.y+19)*T];e.x=q[0]-e.w/2;e.y=q[1]-e.h;e.vy=0;e.sumida=e.plana=1}if(m>30){e.plana=e.sumida=Math.max(0,1-(m-30)/12);if(m===31)som('assobio')}c.chao();c.olha();if(m>=46){e.sumida=e.plana=0;const cima=e.y+e.h<(cur.y+18)*T;e.vez=0;c.vai(cima?(Math.random()<.5?'roda':'cipos'):'chicote')}},
  // roda de folha seca que corre pelo chão
  roda(e,c,m){const n=32;e.vx=0;c.olha();c.chao();if(m<=n){c.avisa(n);e.cabelo=m/n*.7}else e.arma=0;if(m===n||e.dois&&m===n+34){som('rasga');const d=c.lado;solta_('redemo',c.cx+d*16-11,(cur.y+19)*T-40,22,40,q=>{q.fere=q.t>8?1:0;q.x+=d*Math.min(3,.8+q.t*.06);if(q.t%4===0)poeira(q.x+11,q.y+40,1,-d);if(q.x<ARENA.x0-10||q.x>ARENA.x1-12)q.fim=1},{fere:0,d})}if(m>=n+(e.dois?74:44)){e.folga=c.dur(48,36);c.vai('cansa')}}
 }
});
const soltaCipo=(x,n)=>{const y=chaoEm(x,p.y+4),b=y<1e5?y:(cur.y+19)*T;return solta_('cipo',x-8,b-50,16,50,q=>{q.fere=q.t>n&&q.t<n+24?1:0;if(q.t===n){som('estala');tremor=Math.max(tremor,3);poeira(x,b,6,0)}if(q.t<n&&q.t%5===0)poeira(x,b,1,0);if(q.t>n+36)q.fim=1},{n})};
