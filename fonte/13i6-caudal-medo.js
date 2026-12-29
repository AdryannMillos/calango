/* ---------- O Caudal: todas as caudas que o povo largou na retirada, trançadas em volta de um choro só ---------- */
/* as onze caudas vivas em volta dele, contadas do meio do corpo: o desenho e o golpe usam esta mesma conta */
function caudasVivas(e){const t=e.ft,v=MOLE?.35:1,ab=suave(0,1,e.abre||0),l=[];for(let j=0;j<11;j++){const a=j/11*TAU+Math.sin(t*.02+j)*.22*v+.2,L=(46+(j%3)*15)*(e.modo==='investe'&&!e.arma?.7:1)*(1+ab*.25),P=[];for(let i=0;i<=9;i++){const u=i/9,b=a+Math.sin(t*.06-u*3.4+j*1.9)*.5*u*v-(e.vx||0)*.03*u;P.push({x:Math.cos(b)*(17+u*L)-(e.vx||0)*u*2,y:Math.sin(b)*(17+u*L)*.92-(e.vy||0)*u*1.6,w:(11-(j%3)*1.4)*(1-u*.86)})}l.push(P)}return l}
receita({
 id:'caudal',nome:'O Caudal',sala:'w6',vida:165,tostoes:0,roteiro:['bate','chuva','investe'],voa:true,
 arena:arenaDe('w6',8,47,{portas:[120,760],teto:1}),fora:[em('w6',90),em('w6',776)],repouso:27,chega:90,
 dicas:['A sombra no chão mostra onde a cauda vai cair. Depois do golpe ela descansa, e aí dá para bater nela.','Quando ele se abre, o coração fica à mostra: é lá que dói.'],cores:['#4fb0d8','#8fe0f0','#e8d4a0'],
 nova:v=>({w:46,h:44,x:SALA.w6.x*T+27.5*T-23,y:SALA.w6.y*T+8*T,dir:-1,abre:0,tres:0}),
 corpo:e=>e.modo==='investe'?[{x:e.x+8,y:e.y+8,w:e.w-16,h:e.h-16}]:[],
 caixa:e=>e.abre>.6?{x:e.x+4,y:e.y+4,w:e.w-8,h:e.h-2}:{x:e.x-2,y:e.y-2,w:e.w+4,h:e.h+4},
 // apanha a trouxa inteira (aberta, também as folhas). A cauda solta responde, mas não sente
 corpoTodo(e){const cx=e.x+e.w/2,cy=e.y+e.h/2,z=e.tres?1.1:1;return(e.abre>.5?[[56,30],[16,46]]:[[42,25],[29,37]]).map(([a,b])=>({x:cx-a*z,y:cy-b*z,w:a*2*z,h:b*2*z}))},
 casca(e){const cx=e.x+e.w/2,cy=e.y+e.h/2;return caudasVivas(e).flatMap(P=>P.slice(4).map(q=>({x:cx+q.x-5,y:cy+q.y-5,w:10,h:10})))},
 somCasca:'tapa',corCasca:['#4fb0d8','#8fe0f0','#b9c46a'],dizCasca:'Cauda solta nem sente. Bata no miolo, de onde elas saem.',
 paira(e,c){vaiPara(e,e.modo==='cansa'?c.cx:ARENA.meio,e.modo==='cansa'?(cur.y+22)*T-30:(cur.y+10)*T,3.4,.1)},
 desperta(e){vaiPara(e,ARENA.meio,(cur.y+10)*T+Math.sin(e.ft*.06)*10,2.2,.08)},
 calma(e){vaiPara(e,ARENA.meio,(cur.y+9)*T+Math.sin(e.ft*.03)*6,1.4,.05);e.abre=mistura(e.abre,1,.03);olhaFinal(e)},
 ronda(e,c){e.abre=mistura(e.abre,0,.12);e.ang=(e.ang||0)+c.dur(.017,.024);vaiPara(e,ARENA.meio+Math.sin(e.ang)*150,(cur.y+13)*T+Math.cos(e.ang*2)*26,c.dur(2.6,3.4),.08);e.dir=c.lado},
 escolhe:(e,c)=>[...(e.ult==='abre'?[]:['abre']),'bate','bate','chuva','investe','onda',...(e.dois?['varre','onda']:[])],
 vira(e){e.abre=0},
 apanha(e){if(!e.tres&&e.hp<=e.max*.24){e.tres=1;e.vx=0;e.modo='urra';e.mt=0;e.arma=0;e.vez=0;e.abre=0}},
 golpes:{
  // caudas enormes despencam, uma atrás da outra
  bate(e,c,m){const n=26,k=e.tres?4:c.dur(2,3);vaiPara(e,ARENA.meio+Math.sin((e.ang||0))*110,(cur.y+9)*T,3,.08);if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%26===0&&(m-n)/26<k)caudona(naArena(c.px+p.vx*8,22),40);if(m>=n+k*26+56){e.folga=c.dur(26,16);c.vai('respira')}},
  // chora: gotas grossas, cada uma com a sua sombra
  chuva(e,c,m){const n=30,k=e.tres?14:c.dur(8,11);vaiPara(e,ARENA.meio,(cur.y+7)*T,3.4,.1);if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%9===0&&(m-n)/9<k){const i=(m-n)/9;lagrima(i%3===0?naArena(c.px,14):naArena(ARENA.x0+24+Math.random()*(ARENA.x1-ARENA.x0-48),14))}if(m>=n+k*9+30){e.folga=c.dur(26,18);c.vai('respira')}},
  // onda que atravessa a arena
  onda(e,c,m){const n=36,k=e.dois?2:1;vaiPara(e,ARENA.meio,(cur.y+10)*T,3,.1);if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%52===0&&(m-n)/52<k){const d=((m-n)/52)%2?-1:1;som('agua');ondona(d)}if(m>=n+k*52+70){e.folga=20;c.vai('respira')}},
  // uma cauda varre o chão de ponta a ponta
  varre(e,c,m){const n=34;vaiPara(e,ARENA.meio,(cur.y+9)*T,3,.1);if(m<=n)c.avisa(n);else e.arma=0;if(m===n){const d=c.px<ARENA.meio?1:-1;som('chicote');solta_('varrida',d>0?ARENA.x0-70:ARENA.x1,(cur.y+22)*T-20,70,18,q=>{q.fere=q.t>20?1:0;if(q.t>20)q.x+=d*5;if(q.t%4===0)poeira(q.x+(d>0?70:0),q.y+18,1,-d);if(q.x>ARENA.x1+10||q.x+q.w<ARENA.x0-10)q.fim=1},{fere:0,d})}if(m>=n+130){e.folga=20;c.vai('respira')}},
  // mergulha onde ele está
  investe(e,c,m){const n=c.dur(38,31),chao=(cur.y+22)*T;if(m<n){c.avisa(n);if(m<n-10){e.alvoX=naArena(c.px,30);e.dir=c.lado}vaiPara(e,c.cx+(e.alvoX-c.cx)*.02,(cur.y+9)*T,3,.1);e.vq=3;return}e.arma=0;if(m===n)som('rasga');e.vq=Math.min(11,e.vq+.7);const dx=e.alvoX-c.cx,dy=chao-24-c.cy,d=Math.hypot(dx,dy)||1;segueLinha(e,c.cx+dx/d*Math.min(d,e.vq),c.cy+dy/d*Math.min(d,e.vq));if(d<14){tremor=12;som('batida');abala(c.cx,chao,.9);poeira(c.cx,chao,16,0);if(e.dois)ondas(c.cx,chao,3.1);e.folga=c.dur(70,56);c.vai('cansa')}},
  respira(e,c,m){vaiPara(e,naArena(c.cx+(c.px-c.cx)*.01,40),(cur.y+22)*T-30,4.4,.12);if(c.cy>(cur.y+22)*T-40||m>70){e.folga=c.dur(46,34);c.vai('cansa')}},
  // desce, abre as caudas e mostra o coração
  abre(e,c,m){vaiPara(e,ARENA.meio,(cur.y+22)*T-32,4,.1);if(m>24)e.abre=mistura(e.abre,m<c.dur(190,160)?1:0,.1);if(m===30)som('visagem');if(m>c.dur(206,176)){e.espera=20;c.vai('ronda')}}
 }
});
const caudona=(x,n)=>{const b=(cur.y+22)*T;return solta_('caudona',x-12,b-170,24,170,q=>{q.fere=q.t>n&&q.t<n+9?1:0;if(q.t===n+4){tremor=10;som('batida');abala(x,b,.6);poeira(x,b,12,0)}if(q.t>n+44)q.fim=1},{n})};
const lagrima=x=>solta_('lagrima',x-5,(cur.y+2)*T,10,13,q=>{const y1=chaoEm(q.x+5,q.y);if(q.t<26)return;q.fere=1;q.vy=Math.min(5.2,q.vy+.2);q.y+=q.vy;if(q.y+q.h>=y1-1){q.fim=1;respinga(q.x+5,y1,7,'#8fe0f0')}},{alvo:x,fere:0});
const ondona=d=>solta_('ondona',d>0?ARENA.x0-10:ARENA.x1-26,(cur.y+22)*T-30,36,30,q=>{q.fere=q.t>16?1:0;if(q.t>16)q.x+=d*3.4;if(q.t%3===0)respinga(q.x+18,q.y+6,1,'#bfeef6');if(q.x>ARENA.x1+6||q.x+q.w<ARENA.x0-6)q.fim=1},{fere:0,d});
/* ---------- O Medo: a sombra dele mesmo, filhote, com todos os golpes que ele aprendeu. Só aparece para quem devolveu as caudas ---------- */
receita({
 id:'medo',nome:'O Medo',sala:'w7',vida:114,tostoes:0,roteiro:['golpe','corre','faiscas'],
 arena:arenaDe('w7',2,42,{portas:[],teto:2}),fora:[em('w7',60),em('w7',640)],repouso:26,chega:120,
 dicas:['Ele faz o que você faz. Espere o golpe dele e responda.','Quanto maior ele fica, mais devagar ele bate.'],cores:['#2a2030','#5a4a7a','#8fe0f0'],
 nova:v=>({w:12,h:22,x:SALA.w7.x*T+(v?26:24)*T,y:SALA.w7.y*T+19*T-22,dir:-1,k:1}),
 cresce(e,k){const pe=e.y+e.h,cx=e.x+e.w/2;e.k=k;e.w=12*k;e.h=22*k;e.x=cx-e.w/2;e.y=pe-e.h},
 ronda(e,c){c.olha();const L=40*e.k,q=c.ab>L+30?1:c.ab<L*.7?-1:0;if(e.onGround&&e.mt%40===20&&c.ab<130&&Math.random()<.5){e.vy=-6.2;e.onGround=false;som('pulo')}e.vx=mistura(e.vx,q*e.dir*(2.3-e.k*.3),.2);e.fase+=Math.abs(e.vx)*.13;c.chao()},
 escolhe:(e,c)=>c.ab<60+30*e.k?['golpe','golpe','salto','corre','some']:['corre','faiscas','salto','corre','faiscas'],
 vira(e){e.def.cresce(e,1.55)},
 apanha(e){if(!e.tres&&e.hp<=e.max*.22){e.tres=1;e.def.cresce(e,2.2);e.vx=0;e.modo='urra';e.mt=0;e.arma=0;e.vez=0;e.ar=false}},
 cai(e){if(e.k>1&&e.mt>10)e.def.cresce(e,Math.max(.72,e.k-.04));else if(e.mt>40&&e.k>.72)e.def.cresce(e,Math.max(.72,e.k-.02))},
 golpes:{
  // três riscadas, uma puxando a outra
  golpe(e,c,m){const n=[c.dur(24,21),15,18][e.vez||0]+(e.k>2?6:0),k=e.dois?3:2;if(m<n){e.vx=0;if(m<n-5)c.olha();c.chao();c.avisa(n);return}e.arma=0;const u=m-n;if(u===0){som('golpe');e.vx=e.dir*3.2}else e.vx*=.84;c.chao();if(u<7)e.atinge={x:e.dir>0?c.cx:c.cx-34*e.k,y:c.cy-15*e.k,w:34*e.k,h:28*e.k};if(u>=13){if((e.vez=(e.vez||0)+1)<k){e.mt=0;return}e.vez=0;e.folga=c.dur(46,36)+(e.k>2?16:0);c.vai('cansa')}},
  corre(e,c,m){const n=c.dur(27,23);if(m<n){e.vx=0;if(m<n-6)c.olha();c.chao();c.avisa(n);return}e.arma=0;const u=m-n;if(u===0)som('visagem');if(u<17){e.vx=e.dir*7;e.vy=0;mover(e,0,1)}else{e.vx*=.75;c.chao()}if(u>=24){if(e.dois&&(e.vez||0)<1){e.vez=1;c.olha();e.mt=6;return}e.vez=0;e.folga=c.dur(44,34);c.vai('cansa')}},
  // pula e desce com o palito para baixo
  salto(e,c,m){const n=c.dur(25,21);if(!e.ar){e.vx=0;c.olha();c.chao();c.avisa(n);if(m>=n){e.ar=true;e.arma=0;e.alvoX=naArena(c.px,20);pulaAte(e,e.alvoX,86+e.k*10);som('pulo');mover(e,0,10)}return}e.desce_=e.vy>0;c.chao();if(e.onGround){e.ar=false;e.vx=0;som('batida');tremor=6+e.k*3;poeira(c.cx,c.pe,8,0);if(e.dois)ondas(c.cx,e.y+e.h,3);e.folga=c.dur(44,36);c.vai('cansa')}},
  faiscas(e,c,m){const n=26,k=c.dur(2,3);e.vx=0;c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%18===0&&(m-n)/18<k){som('faisca');const a=Math.atan2(c.py-c.cy,c.dx);atira('sombra',c.cx+e.dir*10,c.cy,Math.cos(a)*4.8,Math.sin(a)*4.8,{w:10,h:10,vida:110})}if(m>=n+k*18+14){e.folga=c.dur(40,30);c.vai('cansa')}},
  some(e,c,m){const n=44;e.vx=0;c.chao();if(m<12){e.plana=e.sumida=m/12;if(m===2)som('visagem');return}if(m===12){const s=c.px>c.cx?1:-1;e.x=naArena(c.px+s*46,20)-e.w/2;e.plana=e.sumida=1}if(m<30)return;c.olha();e.plana=e.sumida=Math.max(0,1-(m-30)/12);if(m>=n){e.plana=e.sumida=0;e.vez=0;c.vai('golpe')}}
 }
});
