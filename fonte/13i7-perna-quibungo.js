/* ---------- Perna Cabeluda, na Moenda: uma perna sem dono. Só tem uma e só sabe pular: passa-se por baixo na hora do pulo ---------- */
/* no canto direito da Moenda a pedra é baixa: ela não dá pulo alto lá */
const naMoenda=x=>trava(x,ARENA.x0+30,ARENA.x0+34*T);
/* coluna da sala sem pedra no meio, para o reboco poder cair até o chão */
const semPedra=x=>{for(let j=2;j<27;j++)if(firme(Math.floor(x/T),cur.y+j))return false;return true};
/* a dobra da perna em cada hora: tornozelo (ax, ay), pé (af), canela (a1) e coxa (a2). O desenho e o corpo que apanha leem daqui */
function dobraPerna(e,v=1){
 const n=e.modo,m=e.mt,k=e.arma||0,t=e.ft,ar=!e.onGround,S=Math.sin(t*.07)*v,pe=(ax,ay,af,a1,a2)=>({ax,ay,af,a1,a2});
 if(n==='chute')return !k&&m<50?pe(34,-36,-.35,-1.12,-.24):pe(0,-18,.1*k,-.42*k,.5*k);
 if(ar)return e.vy>.6?pe(4,-20,-.22,.42,-.5):pe(-3,-16,.62,-.06,.1);
 if(n==='salto'||n==='pisao')return pe(0,-18,0,.12+.62*k,-.16-.84*k);
 if(n==='cansa')return pe(0,-18,0,.2+.12*Math.sin(t*.16)*v,-.3-.2*Math.sin(t*.16+.6)*v);
 if(n==='cai')return pe(0,-18,0,.5+.2*Math.sin(t*.3)*v,-.8);
 const bate_=n==='sapateia'&&k>0||n==='urra'||n==='vence'?Math.max(0,Math.sin(t*.48)):n==='calma'?Math.max(0,Math.sin(t*.05)-.6)*2:0;
 return pe(0,-18-1.2*bate_,-.34*bate_,.12+.04*S,-.16-.05*S);
}
const PERNA_K=.8;
receita({
 id:'perna',nome:'Perna Cabeluda',sala:'e3',vida:84,tostoes:30,roteiro:['salto','salto','chute'],
 arena:arenaDe('e3',3,43,{portas:[40,696]}),fora:[em('e2',38.4*T),em('e4',3.4*T,13*T)],repouso:39.6,repousoDir:-1,
 // quem volta do Alambique passa: ela só acorda para quem entra pela Bagaceira
 perto:px=>px>ARENA.x0+64&&px<ARENA.x1-64&&!(lenda.porta?.sala==='e3'&&lenda.porta.x>ARENA.x1-70),
 dicas:['Quando ela pular alto, corra para a frente e passe por baixo. Quem corre para trás leva o pisão.','Depois do pulo grande ela procura o equilíbrio. É a hora de bater.','Quando ela sapateia, olhe o chão: a marca mostra onde o reboco vai cair.'],cores:['#e0b88c','#a5794f','#3a2018'],
 nova:v=>({w:30,h:96,k:.8,x:SALA.e3.x*T+(v?39.6:15.5)*T-15,y:SALA.e3.y*T+(v?27*T-96:2*T+1),dir:-1,plana:v?0:1,alto:!v,pausa:0}),
 caixa:e=>({x:e.x-2,y:e.y,w:e.w+4,h:e.h}),
 // pé, canela e coxa, do jeito que ela está dobrada
 corpoTodo(e){
  if(e.alto)return[];const q=dobraPerna(e),K=PERNA_K,cx=e.x+e.w/2,pe=e.y+e.h,l=[],poe=(x,y,rx,ry)=>l.push({x:cx+(e.dir*x-rx)*K,y:pe+(y-ry)*K,w:rx*2*K,h:ry*2*K}),s1=Math.sin(q.a1),c1=Math.cos(q.a1),s2=Math.sin(q.a2),c2=Math.cos(q.a2),jx=q.ax+s1*57,jy=q.ay-c1*57;
  // cada pedaço: quanto anda pelo osso, quanto sai para o lado e meia largura
  const osso=(x,y,s,c,[u,o,r])=>poe(x+s*u+c*o,y-c*u+s*o,Math.abs(c)*r+Math.abs(s)*10,Math.abs(c)*10+Math.abs(s)*r),cf=Math.cos(q.af),sf=Math.sin(q.af);
  for(const[x,y,rx,ry]of[[-3,8,14,12],[14,8,14,11],[30,13,13,8]])poe(q.ax+cf*x-sf*y,q.ay+sf*x+cf*y,rx,ry);
  for(const u of[[10,-1,15],[29,-4,20],[48,-3,22]])osso(q.ax,q.ay,s1,c1,u);for(const u of[[8,0,19],[26,-1,22],[42,-2,25]])osso(jx,jy,s2,c2,u);
  return l},
 corpo:e=>e.modo==='cansa'?[]:[{x:e.x+4,y:e.y+4,w:e.w-8,h:e.h-22},{x:e.dir>0?e.x+4:e.x-14,y:e.y+e.h-18,w:e.w+10,h:16}],
 manso:['cansa'],
 desperta(e,c){if(e.mt===1){e.plana=0;e.alto=false;e.vy=5;e.onGround=false;marcaChao(c.cx,46,24);som('sopro')}this.pousa_(e,c)},
 urra(e,c){this.pousa_(e,c)},
 pousa_(e,c){if(e.onGround&&!e.veioDoAlto){e.veioDoAlto=1;tremor=14;som('pisada');som('racha');abala(c.cx,c.pe,1.1);poeira(c.cx,c.pe,16,0);cacos(c.cx,c.pe-4,10,2.6)}},
 ronda(e,c){c.olha();if(e.onGround){e.vx*=.5;if(++e.pausa>=c.dur(17,12)){e.pausa=0;const s=c.ab>132?1:c.ab<92?-1:Math.random()<.5?.24:-.24;pulaAte(e,naArena(c.cx+s*e.dir*c.dur(42,52),26),15,.5);som('passo');e.baixo_=1;mover(e,0,10);return}}
  c.chao(.5);if(e.onGround&&e.baixo_){e.baixo_=0;e.vx=0;tremor=Math.max(tremor,2.4);som('batida',.5);poeira(c.cx,e.y+e.h,3,0)}},
 escolhe:(e,c)=>c.py<c.pe-150?['sapateia','sapateia','salto']:c.ab<76?['chute','chute','pisao','salto']:['salto','salto','pisao',...(e.dois?['sapateia','pisao']:['sapateia'])],
 vira(e){e.baixo_=0},
 golpes:{
  // sobe devagar e cai onde ele estava. A onda só corre para o lado de quem fugiu: por baixo dela, o caminho é livre
  salto(e,c,m){const n=c.dur(42,34);
   if(!e.ar){e.vx*=.7;if(m<n-4)c.olha();c.chao();c.avisa(n);if(m>=n&&e.onGround){e.ar=true;e.arma=0;e.dsalto=c.lado;e.dir=c.lado;pulaAte(e,naMoenda(c.px+c.lado*8),98,.3);som('pulo');som('arremesso');poeira(c.cx,c.pe,9,0);mover(e,0,10)}return}
   c.chao(.3);if(!e.onGround)return;
   e.ar=false;e.vx=0;tremor=13;som('pisada');abala(c.cx,e.y+e.h,.9);poeira(c.cx,e.y+e.h,12,0);ondas(c.cx,e.y+e.h,c.dur(2.9,3.3),[e.dsalto]);if(e.dois)ondas(c.cx,e.y+e.h,3.3,[e.dsalto],16);e.folga=c.dur(64,52);c.vai('cansa')},
  // o chute vai na frente: dê um passo para trás ou pule por cima
  chute(e,c,m){const n=c.dur(32,26);if(m<n-8)c.olha();c.chao();if(m<=n){e.vx*=.6;c.avisa(n)}else e.arma=0;if(m===n){som('golpe');e.vy=-2.4;e.vx=e.dir*2.3;e.onGround=false}if(m>n&&m<n+11)e.atinge={x:e.dir>0?c.cx+8:c.cx-64,y:c.pe-48,w:56,h:36};if(m>n+10)e.vx*=.8;if(m>=n+26&&e.onGround){e.folga=c.dur(46,36);c.vai('cansa')}},
  // pisão marcado no chão. Com raiva são três, e aí ela cansa de verdade
  pisao(e,c,m){const n=c.dur(32,24),k=c.dur(1,3);
   if(!e.ar){e.vx*=.6;c.chao();if(m===1){e.xa=naMoenda(c.px);marcaChao(e.xa,n+46,22)}e.dir=(e.xa??c.px)<c.cx?-1:1;c.avisa(n);if(m>=n&&e.onGround){e.ar=true;e.arma=0;pulaAte(e,e.xa,118,.5);som('pulo');poeira(c.cx,c.pe,7,0);mover(e,0,10)}return}
   c.chao(.5);if(!e.onGround)return;
   e.ar=false;e.vx=0;tremor=11;som('pisada');abala(c.cx,e.y+e.h,.7);poeira(c.cx,e.y+e.h,10,0);e.vez=(e.vez||0)+1;if(e.vez>=k){e.folga=c.dur(54,84);c.vai('cansa')}else e.mt=0},
  // sapateia no chão e o reboco do teto despenca. É a resposta para quem se esconde no alto
  sapateia(e,c,m){const n=c.dur(24,20),k=c.dur(4,6);e.vx=0;c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=.2;
   if(m>=n&&(m-n)%13===0&&(m-n)/13<k){const i=(m-n)/13;som('batida');tremor=Math.max(tremor,6);poeira(c.cx+e.dir*18,c.pe,4,e.dir);let x=c.px+(Math.random()-.5)*24;for(let q=0;q<9&&(i%2||q>0)||!semPedra(x);q++){x=naArena(ARENA.x0+24+Math.random()*(ARENA.x1-ARENA.x0-48),16);if(semPedra(x)||q>30)break}if(semPedra(x)){marcaChao(x,100,13);despenca(x,28,'pedrona')}}
   if(m>=n+k*13+24){e.arma=0;e.folga=c.dur(52,40);c.vai('cansa')}}
 }
});
/* a lasca de rapadura da Moenda ela guardava para chutar */
premios.find(q=>q.id==='lasca-e3-0').so=()=>vencidas.has('perna');
/* ---------- Quibungo, no quintal da Capelinha: pela frente ele morde; pelas costas, engole. O couro é duro, e a boca das costas não é ---------- */
/* onde ficam as bombinhas da festa: elas voltam para o mesmo lugar */
const BOMBAS=[[5.4,19],[11,16],[29,16],[34.6,19]].map(([x,j])=>em('e12',x*T,j*T));
const bocaDas=e=>({x:e.x+e.w/2-e.dir*20,y:e.y+e.h-62});
const levaBomba=()=>lutando()&&fera.mao>0;
receita({
 id:'quibungo',nome:'Quibungo',sala:'e12',vida:92,tostoes:36,roteiro:['morde','engole','corre','engole'],
 arena:arenaDe('e12',3,37,{portas:[616]}),fora:[em('e12',676),em('e12',676)],premio:['rot-bocalivre',19,19],repouso:9.6,chega:40,
 dicas:['Palito não fura couro de Quibungo. Espere ele abrir a boca das costas e jogue uma bombinha lá dentro.','Quando ele puxa o ar, a bombinha vai sozinha para a boca. Você também vai: ande para longe.','Quando ele baixa a cabeça para correr, suba no andaime do alto.'],cores:['#5a4238','#8a3230','#ffc93c'],
 dizDuro:'O couro do Quibungo é duro. A boca das costas, não.',
 nova:v=>({w:60,h:70,k:.8,x:SALA.e12.x*T+(v?9.6:19)*T-30,y:SALA.e12.y*T+19*T-70,dir:v?1:-1,abre:0,fome:0,mao:0,bombas:BOMBAS.map(()=>0)}),
 apara:e=>!['cansa','tonta','engasga'].includes(e.modo),
 corpo:e=>e.modo==='cansa'||e.modo==='engasga'?[]:[{x:e.x+4,y:e.y+10,w:e.w-8,h:e.h-12},{x:e.dir>0?e.x+e.w-6:e.x-14,y:e.y+14,w:20,h:30}],
 manso:['cansa','engasga'],
 anda(e){andaBombas(e);if(e.modo!=='engole'&&e.modo!=='engasga')e.abre=Math.max(0,e.abre-.1);andaChefe(e,CHEFES.quibungo)},
 ronda(e,c){c.olha();const v=c.ab>132?.9:c.ab<84?-.8:0;e.vx=mistura(e.vx,v*e.dir,.1);e.fase+=Math.abs(e.vx)*.12;c.chao()},
 escolhe(e,c){if(++e.fome>=2){e.fome=0;return['engole']}return[...(c.ab<100?['morde','morde','cospe']:['corre','cospe','corre']),...(e.dois?['pulo']:[])]},
 vira(e){e.abre=0},
 cai(e){if(e.mt===18)som('berro');if(e.mt>=20&&e.mt<74&&e.mt%2===0){const b=bocaDas(e);e.abre=1;moedas.push({x:b.x,y:b.y,w:5,h:5,vx:-e.dir*(1+Math.random()*2.6),vy:-2-Math.random()*3.4,t:-(e.mt>>1),onGround:false},{x:b.x,y:b.y,w:5,h:5,vx:(Math.random()-.5)*4,vy:-3-Math.random()*3,t:-(e.mt>>1),onGround:false})}},
 golpes:{
  morde(e,c,m){const n=c.dur(34,27);if(m<n-10)c.olha();c.chao();if(m<=n){e.vx*=.7;c.avisa(n)}else{e.arma=0;e.vx*=.86}if(m===n){som('mordida');e.vx=e.dir*5.4}if(m>n&&m<n+10)e.atinge={x:e.dir>0?c.cx+16:c.cx-70,y:c.pe-58,w:54,h:54};if(m>=n+20){if(e.dois&&!e.vez){e.vez=1;e.mt=n-17;c.olha();return}e.folga=c.dur(52,42);c.vai('cansa')}},
  // baixa a cabeça e corre até bater. Só o andaime do alto escapa
  corre(e,c,m){const n=c.dur(46,38);if(m<n){e.vx=0;c.olha();c.chao();c.avisa(n);if(m%9===0)poeira(c.cx-e.dir*20,c.pe,3,-e.dir);return}
   e.arma=0;if(m===n)som('berro',.7);e.vx=mistura(e.vx,e.dir*c.dur(4.4,5.2),.12);e.fase+=Math.abs(e.vx)*.07;c.chao();if(m%5===0)poeira(c.cx-e.dir*24,c.pe,2,-e.dir);
   if(e.wall||m>n+170){tremor=10;som('batida');faisca(c.cx+e.dir*36,c.pe-34,12,['#fff3c4','#5a4238'],3);e.vx=-e.dir*1.6;if(e.dois&&!e.vez){e.vez=1;e.dir=-e.dir;e.mt=n-20;return}e.folga=c.dur(78,62);c.vai('cansa')}},
  // vira as costas, abre a boca e puxa o ar: leva calango, leva bombinha
  engole(e,c,m){const n=c.dur(38,32),D=c.dur(170,150);c.chao();e.vx*=.7;if(m===1)e.dir=-c.lado;
   if(m<n){c.avisa(n);e.abre=Math.min(1,m/n);return}
   e.arma=0;e.abre=1;if((m-n)%44===0){som('sopro',.9,.7);umaVez('engole','A boca das costas abriu. Jogue uma bombinha lá dentro!')}
   const b=bocaDas(e),dx=b.x-c.px,d=Math.abs(dx);
   if(d>10&&d<330&&estado==='jogo'){const s=Math.sign(dx)*(.35+.85*(1-d/330))*(p.onGround?1:1.15);if(!firme(Math.floor((p.x+(s>0?p.w:0)+s)/T),Math.floor((p.y+8)/T)))p.x+=s}
   if(m%4===0)faiscas.push({x:b.x-e.dir*(60+Math.random()*90),y:b.y+(Math.random()-.5)*70,vx:e.dir*(3.4+Math.random()*2),vy:(Math.random()-.5)*.6,g:0,t:0,max:22,s:1.4,c:'#e8dcc8'});
   if(m>n+10)e.atinge={x:b.x-13,y:b.y-11,w:26,h:26};
   if(m>=n+D){e.folga=c.dur(52,42);c.vai('cansa')}},
  // engoliu: engasga um instante, e estoura por dentro
  engasga(e,c,m){e.vx=0;c.chao();e.abre=Math.max(0,1-m/6);if(m%6===0)poeira(c.cx-e.dir*20,c.pe-62,2,0);if(m<26)return;
   const b=bocaDas(e);som('pisada');som('fogo');tremor=15;abala(b.x,b.y,1.2);faisca(b.x,b.y,34,['#fff1c1','#ffb03a','#ff5a1a','#c8332a'],4.4);poeira(b.x,b.y,14,-e.dir);e.abre=1;c.vai('tonta');e.folga=c.dur(128,108);acertaFera(16,b.x)},
  // osso de quem já passou por ali
  cospe(e,c,m){const n=c.dur(36,30),k=c.dur(3,5);e.vx=0;if(m<n)c.olha();c.chao();if(m<=n)c.avisa(n);else e.arma=0;if(m>=n&&(m-n)%12===0&&(m-n)/12<k){const i=(m-n)/12,[vx,vy]=arco(c.dx-e.dir*36+(i-(k-1)/2)*46,30,.2,50);som('estala');atira('osso',c.cx+e.dir*36,c.pe-46,trava(vx,-4.8,4.8),vy,{g:.2,w:12,h:9})}if(m>=n+k*12+18){e.folga=c.dur(50,40);c.vai('cansa')}},
  // com raiva, pula: onda para os dois lados
  pulo(e,c,m){const n=c.dur(38,32);if(!e.ar){e.vx=0;c.olha();c.chao();c.avisa(n);if(m>=n&&e.onGround){e.ar=true;e.arma=0;pulaAte(e,naArena(c.px,40),92,.42);som('pulo');poeira(c.cx,c.pe,9,0);mover(e,0,10)}return}
   c.chao(.42);if(!e.onGround)return;e.ar=false;e.vx=0;tremor=13;som('pisada');abala(c.cx,e.y+e.h,1);poeira(c.cx,e.y+e.h,14,0);ondas(c.cx,e.y+e.h,3);e.folga=c.dur(60,48);c.vai('cansa')}
 }
});
/* os fogos que ele traz no bolso também servem: a boca das costas puxa e engole. Devolve verdadeiro quando engoliu */
function engole(q){
 const e=fera;if(!e||e.id!=='quibungo'||cur.id!==e.def.sala||e.modo!=='engole'||e.abre<=.6||(q.x+q.w/2-e.x-e.w/2)*e.dir>=8)return false;
 const b=bocaDas(e),dx=b.x-q.x-q.w/2,dy=b.y-q.y-q.h/2,d=Math.hypot(dx,dy)||1;if(d<26){som('lingua');e.modo='engasga';e.mt=0;e.arma=0;return true}
 if(d<190){const f=Math.min(d,d<100?5.2:2.6);q.x+=dx/d*f;q.y+=dy/d*f}return false;
}
/* as bombinhas da arena: encostou, pegou; o botão de bater joga */
function andaBombas(e){
 for(let i=0;i<e.bombas.length;i++)if(e.bombas[i]>0)e.bombas[i]--;
 if(!lutando()||estado!=='jogo'||e.mao)return;
 for(let i=0;i<e.bombas.length;i++){const b=BOMBAS[i];if(!e.bombas[i]&&bate(p,{x:b.x-8,y:b.y-15,w:16,h:16})){e.mao=1;e.bombas[i]=300;som('pega',.5);faisca(b.x,b.y-7,8,['#ffc93c','#fff2b0'],1.6);umaVez('bombinha','Bombinha na mão! {Aperte bater} para jogar. Com {cima} ela vai mais alto.');return}}
}
function jogaBomba(){
 const alto=!!teclas.u;fera.mao=0;p.magiaK='s';p.magiaT=15;p.atk=0;som('arremesso');som('acende',.4);
 solta_('bombinha',p.x+5+p.face*8-5,p.y-4,10,12,q=>{
  const e=fera,b=bocaDas(e),cx=q.x+5,cy=q.y+6,dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy)||1;
  // a boca está aberta: ela mesma puxa a bombinha. Quem joga pela frente acerta a cara, e aí não vale
  if(e.modo==='engole'&&e.abre>.6&&(cx-e.x-e.w/2)*e.dir<8){if(d<26){q.fim=1;som('lingua');e.modo='engasga';e.mt=0;e.arma=0;return}
   if(d<190){const f=d<100?.3:.1;q.vx=mistura(q.vx,dx/d*5.4,f);q.vy=mistura(q.vy,dy/d*5.4,f);q.x+=q.vx;q.y+=q.vy;q.a+=q.vx*.07;if(q.t%3===0)brasa(q.x+8,q.y-2,0,-.4);if(q.t>160)q.fim=1;return}}
  q.vy=Math.min(q.vy+.22,7);q.x+=q.vx;q.y+=q.vy;q.a+=q.vx*.07;if(q.t%3===0)brasa(q.x+8,q.y-2,0,-.4);
  const nele=q.t>3&&tocaFera(q);
  if(nele||firme(Math.floor(cx/T),Math.floor(cy/T))||chaoEm(cx,cy-6)<=cy+6||q.t>160){q.fim=1;som('fogo');tremor=Math.max(tremor,5);faisca(cx,cy,18,['#fff1c1','#ffb03a','#ff5a1a'],3);poeira(cx,cy+4,5,0);if(nele)acertaFera(6,cx,nele)}
 },{vx:p.face*(alto?2.7:4.2)+p.vx*.25,vy:alto?-6.6:-4.7,a:0,fere:0});
}
