/* ---------- Boitatá: a cobra de fogo que guarda a lagoa. Só a cabeça queima de verdade ---------- */
receita({
 id:'boitata',nome:'Boitatá',sala:'u10',vida:64,tostoes:34,roteiro:['arco','olhos','rasteja'],voa:true,
 arena:arenaDe('u10',13,46,{portas:[200,744],teto:1}),fora:[em('u10',160),em('u10',766)],premio:['olho',29,21],repouso:29,chega:70,
 dicas:['Onde o chão fica vermelho é onde ele vai sair. Quando ele deita para respirar, bata.','Os olhos de fogo voltam para ele se você bater neles.'],cores:['#ffd27a','#ff8a2a','#4fd0e0'],
 nova:v=>({w:28,h:26,x:SALA.u10.x*T+(v?29:29.5)*T-14,y:SALA.u10.y*T+(v?21:9)*T-26,dir:-1,rumo:Math.PI,pts:[],fundo:0}),
 corpo(e){if(e.fundo||e.modo==='some')return[];const l=[{x:e.x+5,y:e.y+4,w:e.w-10,h:e.h-8}];if(e.modo==='arco'||e.modo==='rasteja')for(let i=1;i<3;i++){const q=e.pts[i*4];if(q&&q.y<(cur.y+21)*T)l.push({x:q.x-7,y:q.y-7,w:14,h:14})}return l},
 // apanha a cabeça, no rumo em que ela vai, e o pescoço. Dali para trás é só fogo: responde, mas não dói
 corpoTodo(e){if(e.fundo)return[];const cx=e.x+e.w/2,cy=e.y+e.h/2,a=e.modo==='cansa'||e.modo==='volta'?(e.dir>0?0:Math.PI):e.rumo||0,c=Math.cos(a),s=Math.sin(a),chao=(cur.y+21)*T,l=[[-7,13],[5,12],[16,8]].map(([d,r])=>({x:cx+c*d-r,y:cy+s*d-r,w:r*2,h:r*2}));for(const i of[4,7])if(e.pts[i])l.push({x:e.pts[i].x-8,y:e.pts[i].y-8,w:16,h:16});return l.filter(b=>b.y+b.h/2<chao)},
 casca(e){const l=[],chao=(cur.y+21)*T;if(!e.fundo)for(let i=10;i<e.pts.length-1;i+=4){const q=e.pts[i],r=i<60?9:6;if(q.y<chao)l.push({x:q.x-r,y:q.y-r,w:r*2,h:r*2})}return l},
 somCasca:'pegaFogo',corCasca:['#fff3c4','#ffb03a','#ff6a24'],dizCasca:'O corpo do Boitatá é só fogo: o palito atravessa. Bata na cabeça.',
 calma(e,c){e.vx=e.vy=0;e.y=mistura(e.y,(cur.y+21)*T-e.h,.1)},
 paira(e,c){const x=e.modo==='cansa'?e.alvoX||c.cx:ARENA.meio,y=e.modo==='cansa'?(cur.y+21)*T-13:(cur.y+12)*T;if(e.modo==='urra')e.ang=(e.ang||0)+.05;vaiPara(e,x+(e.modo==='urra'?Math.cos(e.ang)*40:0),y+(e.modo==='urra'?Math.sin(e.ang)*26:0),3.4,.1)},
 desperta(e){e.ang=(e.ang||0)+.07;vaiPara(e,ARENA.meio+Math.cos(e.ang)*70,(cur.y+11)*T+Math.sin(e.ang)*34,3.6,.12)},
 ronda(e,c){e.ang=(e.ang||0)+c.dur(.026,.034);vaiPara(e,ARENA.meio+Math.cos(e.ang)*180,(cur.y+12.5)*T+Math.sin(e.ang*2)*44,c.dur(4,4.8),.12)},
 escolhe:()=>['arco','arco','rasteja','olhos'],
 vira(e){e.fundo=0},
 cai(e){e.fundo=0},
 golpes:{
  // mergulha no chão e sai onde a terra acende, duas ou três vezes
  arco(e,c,m){const chao=(cur.y+21)*T;if(!e.vez){if(m===1)e.xa=c.cx;c.avisa(20);if(m<14){vaiPara(e,c.cx,chao-150,3,.1);return}vaiPara(e,e.xa,chao+60,7.5,.14);if(c.cy>chao+16){som('batida');tremor=6;faisca(c.cx,chao,16,['#ffb03a','#ff7a24'],3);e.vez=1;e.mt=0;e.fundo=1;somePts(e);e.arma=0;e.pulos=0;e.xa=naArena(c.px,40);marcaChao(e.xa,40)}return}
   if(e.fundo){e.x=e.xa-e.w/2;e.y=chao+30;const n=c.dur(46,36);if(m>=n){e.fundo=0;e.mt=0;e.xb=naArena(e.xa+(e.xa<ARENA.meio?1:-1)*(150+Math.random()*90),40);marcaChao(e.xb,c.dur(90,74));som('labareda');tremor=8;faisca(e.xa,chao,20,['#ffb03a','#ff7a24','#fff3c4'],3.6)}return}
   const D=c.dur(90,74),u=m/D,x=mistura(e.xa,e.xb,u),y=chao+20-Math.sin(Math.PI*u)*168;segueLinha(e,x,y);if(u>=1){e.pulos++;faisca(e.xb,chao,14,['#ffb03a','#ff7a24'],3);if(e.pulos>=c.dur(2,3)){e.vez=2;e.fundo=0;e.alvoX=ARENA.meio+(e.xb<ARENA.meio?-1:1)*60;e.folga=c.dur(96,80);e.y=chao+4;c.vai('cansa')}else{e.fundo=1;somePts(e);e.mt=0;e.xa=naArena(c.px,40);marcaChao(e.xa,c.dur(44,34))}}},
  // corre rente ao chão e deixa fogo: suba nas pedras
  rasteja(e,c,m){const chao=(cur.y+21)*T,n=c.dur(66,54);if(m===1)e.lado=c.cx<ARENA.meio?-1:1;if(m<n){c.avisa(n);vaiPara(e,e.lado<0?ARENA.x0+22:ARENA.x1-22,chao-14,5.4,.14);return}e.arma=0;if(m===n){som('labareda');e.ult_=c.cx}e.lado_=-e.lado;const v=c.dur(4.7,5.4);segueLinha(e,c.cx+e.lado_*v,chao-13+Math.sin(m*.3)*2);if(Math.abs(c.cx-e.ult_)>30){e.ult_=c.cx;chamaNoChao(c.cx-e.lado_*20,chao,c.dur(54,74))}
   if(e.lado_>0?c.cx>ARENA.x1-22:c.cx<ARENA.x0+22){if(e.dois&&!e.vez){e.vez=1;e.lado=e.lado_;e.mt=n-26;return}e.alvoX=c.cx-e.lado_*50;e.folga=c.dur(90,74);c.vai('cansa')}},
  // solta olhos de fogo que vêm devagar atrás dele. Dá para rebater
  olhos(e,c,m){const n=36,k=c.dur(3,5);vaiPara(e,ARENA.meio,(cur.y+11)*T,3.4,.1);if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%16===0&&(m-n)/16<k){const i=(m-n)/16,a=-Math.PI/2+(i-(k-1)/2)*.7;som('faisca');atira('olho',c.cx,c.cy,Math.cos(a)*3,Math.sin(a)*3,{w:11,h:11,vida:230,passa:1,passo:q=>{const dx=p.x+5-q.x-5,dy=p.y+8-q.y-5,d=Math.hypot(dx,dy)||1;if(q.t>22){q.vx+=(dx/d*2-q.vx)*.035;q.vy+=(dy/d*2-q.vy)*.035}else{q.vx*=.96;q.vy*=.96}}})}
   if(m>=n+k*16+40){e.alvoX=naArena(c.px+(c.px<ARENA.meio?1:-1)*90,50);e.folga=c.dur(76,60);c.vai('cansa')}}
 }
});
/* voa até um ponto sem dar tranco; e guarda por onde a cabeça passou, para o corpo ir atrás */
function vaiPara(e,x,y,v,k=.1){const cx=e.x+e.w/2,cy=e.y+e.h/2,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,m=Math.min(v,d*.12);e.vx=mistura(e.vx,dx/d*m,k*1.6);e.vy=mistura(e.vy,dy/d*m,k*1.6);segueLinha(e,cx+e.vx,cy+e.vy);return d}
function segueLinha(e,x,y){const cx=e.x+e.w/2,cy=e.y+e.h/2,dx=x-cx,dy=y-cy;if(Math.hypot(dx,dy)>.2){let q=Math.atan2(dy,dx)-(e.rumo||0);q=Math.atan2(Math.sin(q),Math.cos(q));e.rumo=(e.rumo||0)+q*.3;if(Math.abs(dx)>.3)e.dir=dx<0?-1:1}e.x=x-e.w/2;e.y=y-e.h/2;if(e.pts){const q=e.pts[1]||e.pts[0];if(!q)e.pts.push({x,y},{x,y});else{const d=Math.hypot(x-q.x,y-q.y);e.pts[0]={x,y};if(d>=3){const n=Math.floor(d/3);for(let i=1;i<=n;i++)e.pts.splice(1,0,{x:q.x+(x-q.x)*i*3/d,y:q.y+(y-q.y)*i*3/d})}if(e.pts.length>84)e.pts.length=84}}}
/* a cabeça entrou no chão: o corpo escorrega atrás dela, pelo mesmo caminho */
const somePts=e=>{e.velho=e.pts;e.pts=[]};
/* o chão fica vermelho antes de alguma coisa sair dele */
const marcaChao=(x,n,l=20)=>solta_('marca',x-l,(chaoEm(x,cur.y*T+40)||0)-6,l*2,6,q=>{if(q.t>n)q.fim=1;if(q.t%5===0)poeira(x+(Math.random()-.5)*l,q.y+6,1,0)},{n});
const chamaNoChao=(x,y,n)=>solta_('fogueira',x-9,y-18,18,18,q=>{q.fere=q.t>10&&q.t<n-8?1:0;if(q.t>n)q.fim=1},{n});
/* ---------- Rasga-Mortalha: a coruja branca que passa rasgando pano no céu, em cima de quem está com medo ---------- */
receita({
 id:'rasga',nome:'Rasga-Mortalha',sala:'e7',vida:89,tostoes:36,roteiro:['rasante','mortalha','grito'],voa:true,
 arena:arenaDe('e7',11,36,{portas:[168,584],teto:1}),fora:[em('e7',130),em('e7',604)],premio:['sotao',23,15],repouso:27,
 dicas:['Quando ela some, os olhos acendem antes. Corra para o outro lado deles.','O pano que cai tem sombra no chão. Fique onde não tem.'],cores:['#fbf6ea','#d8c8b0','#c9a878'],
 nova:v=>({w:26,h:30,x:SALA.e7.x*T+(v?27:23.5)*T-13,y:SALA.e7.y*T+(v?15*T-30:5*T),dir:-1,sumida:0}),
 manso:['some'],
 vira(e){e.sumida=0;e.plana=0},
 paira(e,c){const chao=(cur.y+15)*T;if(e.modo==='cansa')vaiPara(e,naArena(c.cx,20),chao-e.h/2,3,.12);else vaiPara(e,c.cx,(cur.y+7)*T,2.4,.1)},
 desperta(e){vaiPara(e,ARENA.meio,(cur.y+7)*T+Math.sin(e.ft*.1)*8,2.4,.1)},
 calma(e){e.vx=e.vy=0;e.y=mistura(e.y,(cur.y+15)*T-e.h,.12);e.sumida=e.plana=0},
 ronda(e,c){c.olha();const s=c.cx<c.px?-1:1;vaiPara(e,naArena(c.px+s*96,26),(cur.y+7.4)*T+Math.sin(e.ft*.07)*14,c.dur(3,3.8),.08);e.dir=c.lado},
 escolhe:(e,c)=>['rasante','rasante','grito','mortalha','some',...(e.dois?['some','grito']:[])],
 golpes:{
  rasante(e,c,m){const n=c.dur(32,26),D=c.dur(48,40),chao=(cur.y+15)*T;if(m<n){c.avisa(n);c.olha();e.vx*=.8;e.vy=-.7;segueLinha(e,c.cx+e.vx,Math.max((cur.y+3)*T,c.cy+e.vy));e.dir=c.lado;e.x0=c.cx;e.y0=c.cy;e.x1=naArena(c.px+c.lado*Math.max(70,c.ab*.9),22);return}
   e.arma=0;if(m===n)som('rasga');const u=(m-n)/D,d=e.x1<e.x0?-1:1;segueLinha(e,mistura(e.x0,e.x1,u),mistura(e.y0,(cur.y+7)*T,u)+Math.sin(Math.PI*u)*(chao-15-mistura(e.y0,(cur.y+7)*T,u)));e.dir=d;if(m%3===0)plumas(c.cx,c.cy,1);if(u>=1){if(!e.vez&&e.dois){e.vez=1;e.mt=n-20;e.x0=c.cx;return}e.folga=c.dur(60,48);c.vai('cansa')}},
  // o grito sai em leque, com espaço para passar no meio
  grito(e,c,m){const n=c.dur(36,30),k=c.dur(1,2);c.olha();e.vx*=.8;e.vy*=.8;segueLinha(e,c.cx+e.vx,c.cy+e.vy+Math.sin(e.ft*.1)*.4);e.dir=c.lado;if(m<=n)c.avisa(n);if(m===n){e.arma=0;som('rasga');tremor=6;abala(c.cx,c.cy,.6);const a=Math.atan2(c.py-c.cy,c.dx);for(const i of e.vez?[-1.5,-.5,.5,1.5]:[-2,-1,0,1,2])atira('grito',c.cx+Math.cos(a)*14,c.cy+Math.sin(a)*14,Math.cos(a+i*.36)*3.5,Math.sin(a+i*.36)*3.5,{w:12,h:12,vida:110});e.vez=(e.vez||0)+1;if(e.vez<k)e.mt=n-24}if(m>=n+26){e.folga=c.dur(56,44);c.vai('cansa')}},
  // rasga a mortalha lá em cima: os panos descem balançando
  mortalha(e,c,m){const n=34,k=c.dur(5,7);vaiPara(e,ARENA.meio,(cur.y+4)*T,4,.1);e.dir=c.lado;if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%13===0&&(m-n)/13<k){const i=(m-n)/13;som('rasga');const x=i%2?naArena(c.px+(Math.random()-.5)*60,20):naArena(ARENA.x0+30+Math.random()*(ARENA.x1-ARENA.x0-60),20),y1=(cur.y+15)*T;solta_('pano',x-12,(cur.y+2)*T,24,15,q=>{q.fere=q.caiu?0:1;if(!q.caiu){q.y+=Math.min(2.2,.8+q.t*.03);q.x=x-12+Math.sin(q.t*.09)*13;if(q.y+q.h>=y1){q.caiu=q.t;q.y=y1-q.h}}else if(q.t-q.caiu>26)q.fim=1},{fere:1,chao:y1,alvo:x})}if(m>=n+k*13+44){e.folga=c.dur(60,46);c.vai('cansa')}},
  // some no escuro. Os olhos acendem atrás dele e aí vêm as garras
  some(e,c,m){const chao=(cur.y+15)*T,n=c.dur(66,54);if(m<16){e.sumida=m/16;e.plana=e.sumida;return}if(m===16){e.plana=1;e.sumida=1;const s=p.face>0?-1:1;e.lado=naArena(c.px+s*58,20)===c.px+s*58?s:-s;som('agua')}if(m<34){e.x=naArena(c.px+e.lado*58,20)-e.w/2;e.y=chao-e.h-6;return}e.dir=c.px>c.cx?1:-1;e.arma=Math.min(1,(m-34)/(n-34));if(m>=n-10)e.sumida=e.plana=1-(m-n+10)/10;if(m>=n){e.sumida=e.plana=0;e.arma=0;c.vai('garras')}},
  garras(e,c,m){if(m===1)som('golpe');segueLinha(e,c.cx+(m<10?e.dir*5:e.dir*.4),c.cy);if(m<12)e.atinge={x:e.dir>0?c.cx:c.cx-34,y:c.cy-18,w:34,h:32};if(m>=22){e.folga=c.dur(64,50);c.vai('cansa')}}
 }
});
