/* ---------- receita dos chefes novos: acordar, rugir, rondar, cansar, cair e descansar são iguais para todos.
   Cada um traz a sua ronda, a lista de golpes que escolhe conforme a distância e o que cada golpe faz ---------- */
/* pula para cair com o meio do corpo em x, subindo h */
const pulaAte=(e,x,h,g=.45)=>{const v=Math.sqrt(2*g*h);e.vy=-v;e.vx=(x-(e.x+e.w/2))/(2*v/g);e.onGround=false};
/* ondas que correm pelo chão: uma para cada lado pedido */
const ondas=(x,pe,v,ds=[1,-1],espera=0)=>{for(const d of ds)tralhas.push({k:'onda',x:x+d*14-8,y:pe-13,w:16,h:13,vx:d*v,vy:0,t:0,espera,fere:!espera})};
const naArena=(x,m=20)=>trava(x,ARENA.x0+m,ARENA.x1-m);
/* coisa que despenca do teto depois de tremer: pote, pedra, balaio */
const despenca=(x,avisa,tipo)=>tralhas.push({k:'pote',tipo,x:naArena(x,12)-7,y:cur.y*T+(ARENA.teto||2)*T+4,w:14,h:15,vx:0,vy:0,t:0,avisa,q:Math.random()*3|0});
/* coisa com vida própria: anda(q) manda, SOLTO[nome] pinta */
const solta_=(nome,x,y,w,h,anda,o={})=>{const q={k:'solto',nome,x,y,w,h,vx:0,vy:0,t:0,anda,...o};q.px=x;q.py=y;tralhas.push(q);return q};
/* bicho chamado no meio da luta: some quando ela acaba */
function chamaBicho(t,x,y,o={}){const D=MOB[t],e={t,sala:cur.id,w:D.w,h:D.h,hp:D.hp,n:0,x:x-D.w/2,y:y-(D.chao?D.h:0),ox:x-D.w/2,oy:y,a:ARENA.x0+14,b:ARENA.x1-14,vx:0,vy:0,vivo:true,brilho:0,dir:p.x>x?1:-1,kx:0,modo:D.modo||'anda',mt:0,arma:0,bote:0,merg:0,ft:Math.random()*60|0,onGround:!!D.chao,chamado:1};D.nasce?.(e);Object.assign(e,o);e.px=e.x;e.py=e.y;bichos.push(e);poeira(x,y,5,0);return e}
const sorteiaGolpe=(e,o,c)=>{let k=e.roteiro.shift();if(!k){const ls=o.escolhe(e,c),q=ls.filter(q=>!(q===e.ult&&e.rep>=2));k=(q.length?q:ls)[Math.random()*(q.length||ls.length)|0]}e.rep=k===e.ult?e.rep+1:1;e.ult=k;return k};
function receita(o){
 const D={tostoes:20,espera:'espera',roteiro:[],dicas:[],altura:0,
  quieta:new Set(['espera','calma','cai','volta','vence']),
  mansa:new Set(['desperta','urra','cansa','tonta','cai','some',...(o.manso||[])]),
  longe:new Set(['espera','calma','desperta','cai','volta','vence']), // quem some fica com plana>.5, e aí não apanha
  perto:px=>px>ARENA.x0+(o.chega||44)&&px<ARENA.x1-(o.chega||44),
  lasca:(x,y,n,v)=>faisca(x,y,n,o.cores||['#fff3c4','#ffc93c','#ff8a2a'],v*1.4),
  caixa:e=>({x:e.x-4,y:e.y-4,w:e.w+8,h:e.h+8}),
  perigo:e=>[...(o.corpo?.(e)||(o.manso?.includes(e.modo)?[]:[{x:e.x+5,y:e.y+6,w:e.w-10,h:e.h-8}])),...(e.atinge?[].concat(e.atinge):[])],
  metade(e){e.vx=0;e.modo='urra';e.mt=0;e.arma=0;e.ar=false;e.vez=0;e.plana=0;if(e.sumida)e.sumida=0;o.vira?.(e)},
  anda(e){andaChefe(e,D)},...o};
 if(o.premio){const[id,x,j]=o.premio;premios.push({id,...(id.startsWith('rot-')?{tipo:'rotulo'}:{}),...em(o.sala,x*T,j*T-15),so:()=>vencidas.has(o.id)})}
 inscreve(D);
}
function andaChefe(e,o){
 const cx=e.x+e.w/2,px=p.x+p.w/2,dx=px-cx,c={cx,pe:e.y+e.h,cy:e.y+e.h/2,px,py:p.y+p.h/2,dx,ab:Math.abs(dx),lado:dx<0?-1:1,vai(m){e.modo=m;e.mt=0;e.arma=0;e.ar=false},dur:(a,b)=>e.dois?b:a,chao:(g=.45)=>mover(e,g,10),olha(){e.dir=dx<0?-1:1},
  // aviso: enche até a hora do golpe e acende o sinal
  avisa(n){e.arma=Math.min(1,e.mt/n);return e.mt>=n}},m=e.mt;
 switch(e.modo){
 case'calma':o.calma?.(e,c);break;
 case'desperta':o.desperta?.(e,c);if(!o.voa)c.chao();if(m>=(e.cena?64:24)){c.olha();c.vai('urra')}break;
 case'urra':e.vx=0;if(!o.voa)c.chao();else o.paira?.(e,c);o.urra?.(e,c);
  if(m===12){som('berro');tremor=8;abala(cx,e.y+8);if(e.cena)letreiro(o.nome)}
  if(m>=(e.cena?86:e.dois?46:32)){if(estado==='cena')estado='jogo';e.cena=e.entrada=false;e.espera=16;c.vai('ronda')}break;
 case'ronda':o.ronda(e,c);if(e.modo==='ronda'&&e.mt>=e.espera&&(o.voa||e.onGround)&&estado==='jogo'){c.olha();c.vai(sorteiaGolpe(e,o,c));e.vez=0}break;
 case'cansa':e.vx*=.8;if(o.voa)o.paira?.(e,c);else c.chao();if(m>=(e.folga||46)){e.folga=0;e.espera=c.dur(34,20)+Math.random()*18;c.vai('ronda')}break;
 case'tonta':e.vx*=.8;c.chao();if(m>=(e.folga||c.dur(110,92))){e.folga=0;e.espera=20;c.vai('ronda')}break;
 // vencido: ninguém morre aqui. Ele cai sentado, as passagens abrem e ele vai para o canto dele
 case'cai':o.cai?.(e,c);e.vx*=.85;c.chao();if(m%7===0)o.lasca?.(cx+(Math.random()-.5)*e.w,c.pe-Math.random()*e.h,2,.8);if(m===54){portaFechada=false;for(const b of bichos)if(b.chamado&&b.vivo)morre(b,0)}if(m>=88)c.vai('volta');break;
 case'volta':{const q=(o.repouso?cur.x*T+o.repouso*T:ARENA.meio+60)-cx;if(Math.abs(q)<1.6){e.vx=0;e.dir=o.repousoDir||(q>0?1:-1);if(e.onGround)c.vai('calma');c.chao()}else{e.dir=q>0?1:-1;e.vx=e.dir*Math.min(1.3,Math.abs(q));e.fase+=.2;c.chao();if(e.wall)e.x+=q>0?2:-2}break}
 case'vence':e.vx=0;if(!o.voa)c.chao();else o.paira?.(e,c);break;
 default:(o.golpes[e.modo]||(()=>c.vai('ronda')))(e,c,m);
 }
}
