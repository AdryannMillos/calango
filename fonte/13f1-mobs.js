/* ---------- os bichos novos: um jeito de brigar para cada um ----------
   Todos avisam antes de atacar (e.arma vai de 0 a 1 e acende o sinal) e descansam depois, que é a hora de bater.
   guarda(e,de,kd): aparou o golpe?  de = 's' de lado, 'u' por baixo, 'd' por cima; kd = para que lado o golpe empurra */
const empurrado=e=>{if(!e.kx)return false;e.vx=e.kx;e.kx*=.8;if(Math.abs(e.kx)<.25)e.kx=0;return true};
const ronda=(e,cx,v)=>{if(cx<e.a)e.dir=1;if(cx>e.b)e.dir=-1;e.vx=e.dir*v};
const vira=(e,m)=>{e.modo=m;e.mt=0};
const encara=(e,dx)=>{if(dx)e.dir=dx<0?-1:1};
const temPiso=(x,y)=>{const c=bloco(Math.floor(x/T),Math.floor((y+3)/T));return c==='#'||c==='='||c==='T'||chaoEm(x,y-4)<=y+10};
/* anda no chão sem cair da beirada */
const pisaFirme=(e,g=.42)=>{if(e.onGround&&e.vx&&!temPiso(e.vx>0?e.x+e.w+2:e.x-2,e.y+e.h)){e.vx=0;e.beirada=1}else e.beirada=0;mover(e,g,7)};
const avisa=(e,k)=>{e.arma=mistura(e.arma,k?1:0,.18)};
const plana=(e,ax,ay,v,k=.07)=>{const d=Math.hypot(ax,ay)||1,m=Math.min(v,d*.06);e.vx+=(ax/d*m-e.vx)*k;e.vy+=(ay/d*m-e.vy)*k;return d};
const atira=(tipo,x,y,vx,vy,o={})=>{const q={k:'bala',tipo,x:x-4,y:y-4,w:8,h:8,vx,vy,g:0,t:0,vida:170,fere:1,rebate:1,...o};q.px=q.x;q.py=q.y;tralhas.push(q);return q};
/* velocidade para uma coisa jogada em arco cair no lugar certo depois de n quadros */
const arco=(dx,dy,g,n)=>[dx/n,(dy-.5*g*n*n)/n];
const perto_=(o,x,y)=>o.vale&&Math.abs(o.dx)<x&&Math.abs(o.dy)<y;
const deFrente=(e,de,kd)=>de==='s'&&kd===-e.dir;
/* água funda em que o bicho mora */
const poçoDe=e=>{const r=cur,x=(e.x+e.w/2)/T-r.x,y=(e.y+e.h/2)/T-r.y;return(r.agua||[]).find(a=>x>=a[0]-.5&&x<=a[0]+a[2]+.5&&y>=a[1]-1&&y<=a[1]+a[3]+1.5)};
const MOB={
 /* ===== Vila ===== saúva: a folha é escudo. Morde de perto, e aí baixa a folha */
 sau:{w:18,h:13,hp:3,n:4,chao:1,cores:['#a8482c','#6b2416','#7fae4a'],nasce(e){e.folha=3},
  guarda(e,de,kd){return e.folha>0&&deFrente(e,de,kd)&&e.modo!=='bote'&&e.modo!=='cansa'&&e.modo!=='tonta'},
  aparou(e,kd){e.kx=kd*2;if(--e.folha<=0){vira(e,'tonta');faisca(e.x+e.w/2,e.y,14,['#7fae4a','#b9d67a','#4f7a2c'],2.4)}else vira(e,'arma')},
  anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=22){vira(e,'bote');som('mordida')}}
   else if(e.modo==='bote'){e.vx=e.mt<9?e.dir*3.1:0;if(e.mt>=16)vira(e,'cansa')}
   else if(e.modo==='cansa'||e.modo==='tonta'){e.vx=0;if(e.mt>=(e.modo==='tonta'?60:42))vira(e,'anda')}
   else if(perto_(o,54,22)&&e.onGround)vira(e,'arma');
   else if(perto_(o,130,30)&&e.folha>0){encara(e,o.dx);e.vx=e.dir*.55;if(o.cx<e.a-8&&e.vx<0||o.cx>e.b+8&&e.vx>0)e.vx=0}
   else ronda(e,o.cx,.7);
   pisaFirme(e);if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* tanajura: gorda e lerda. Quando passa por cima dele, despenca de barriga */
 tan:{w:18,h:15,hp:3,n:4,cores:['#8a3a22','#e8c27a','#4a1a10'],peso:2,anda(e,o){avisa(e,e.modo==='arma');
   if(e.modo==='arma'){e.vx*=.8;e.vy=-.5;if(e.mt>=24)vira(e,'cai')}
   else if(e.modo==='cai'){e.vx*=.9;e.vy=Math.min(e.vy+.55,7);const vy=e.vy;mover(e,0,0);if(e.onGround||!e.vy&&vy>0){vira(e,'cansa');tremor=Math.max(tremor,3);som('pilao');poeira(o.cx,e.y+e.h,7,0)}else if(e.mt>90)vira(e,'sobe');return}
   else if(e.modo==='cansa'){e.vx=e.vy=0;if(e.mt>=46)vira(e,'sobe')}
   else if(e.modo==='sobe'){plana(e,e.ox-e.x,e.oy-e.y,1.5);if(Math.abs(e.oy-e.y)<10)vira(e,'paira')}
   else{if(empurrado(e))e.vy*=.9;else{const ax=o.vale&&Math.abs(o.dx)<140&&o.dy>10&&o.dy<190?trava(o.dx+o.cx,e.a,e.b)-e.w/2-e.x:Math.sin(e.ft*.013)*30+e.ox-e.x;plana(e,ax,e.oy+Math.sin(e.ft*.06)*5-e.y,1.05)}
    encara(e,e.vx);if(o.vale&&Math.abs(o.dx)<13&&o.dy>20&&o.dy<190)vira(e,'arma')}
   mover(e,0,0)}},
 /* tijolo assombrado: finge que é do teto; treme, cai e sai pulando */
 tij:{w:18,h:15,hp:4,n:5,teto:1,barro:1,modo:'espera',cores:['#c0703e','#8f4a28','#e8a878'],
  guarda(e){return e.modo==='espera'},
  anda(e,o){avisa(e,e.modo==='treme'||e.modo==='arma');
   if(e.modo==='espera'){e.x=e.ox;e.y=e.oy;if(o.vale&&Math.abs(o.dx)<22&&o.dy>8&&o.dy<230){vira(e,'treme');som('racha')}return}
   if(e.modo==='treme'){e.x=e.ox+Math.sin(e.ft*1.7)*1.1;if(e.mt%5===0)poeira(o.cx,e.y+e.h,1,0);if(e.mt>=24){e.x=e.ox;vira(e,'cai')}return}
   if(e.modo==='cai'){e.vx=0;mover(e,.5,7.5);if(e.onGround){vira(e,'cansa');tremor=Math.max(tremor,4);som('pilao');poeira(o.cx,e.y+e.h,8,0);cacos(o.cx,e.y+e.h,6,1.6)}return}
   if(empurrado(e));else if(e.modo==='cansa'){e.vx=0;if(e.mt>=44)vira(e,'anda')}
   else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=20){vira(e,'pula');e.vy=-4.6;e.vx=e.dir*trava(Math.abs(o.dx)/30,.8,2.2);e.onGround=false}}
   else if(e.modo==='pula'){if(e.onGround&&e.mt>4){vira(e,'cansa');e.vx=0;tremor=Math.max(tremor,2);poeira(o.cx,e.y+e.h,5,0)}}
   else{e.vx=0;if(perto_(o,120,60)&&e.mt>14)vira(e,'arma')}
   const vx=e.vx;mover(e,.38,7);if(!e.onGround&&!e.wall)e.vx=vx}},
 /* guabiru: rato grande. Guincha, dispara e pula na canela */
 rat:{w:20,h:11,hp:2,n:3,chao:1,cores:['#6a5648','#a8907a','#3a2a22'],anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=20){vira(e,'corre');som('guincho')}}
   else if(e.modo==='corre'){e.vx=e.dir*2.9;if(e.onGround&&Math.abs(o.dx)<38&&Math.sign(o.dx)===e.dir&&!e.pulou){e.pulou=1;e.vy=-4.4;e.onGround=false}
    if(e.mt>=52||e.wall||e.beirada){vira(e,'cansa');e.pulou=0}}
   else if(e.modo==='cansa'){e.vx*=.8;if(e.mt>=34)vira(e,'anda')}
   else if(perto_(o,118,26)&&e.onGround)vira(e,'arma');
   else if(e.mt%150<40)e.vx=0;else ronda(e,o.cx,1);
   const ar=!e.onGround,vx=e.vx;pisaFirme(e);if(ar&&!e.wall&&!e.onGround)e.vx=vx;if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* ===== Serra ===== mocó: fica em pé na pedra e atira. Quem rebate a pedrada devolve para ele */
 moc:{w:15,h:15,hp:2,n:4,chao:1,cores:['#8a7058','#c9b090','#4a3828'],anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=30){const[vx,vy]=arco(o.dx,o.dy-4,.16,trava(o.d/3.4,26,52));atira('pedra',o.cx+e.dir*6,e.y+2,trava(vx,-5,5),trava(vy,-7,3),{g:.16});som('arremesso');vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=70)vira(e,'anda')}
   else if(e.modo==='foge'){e.vx=-Math.sign(o.dx||1)*2;e.dir=e.vx>0?1:-1;if(e.mt>=26||e.wall||e.beirada)vira(e,'anda')}
   else if(perto_(o,34,24)&&e.onGround&&!e.fugiu){e.fugiu=1;vira(e,'foge')}
   else if(o.vale&&o.d<190&&Math.abs(o.dy)<96){e.vx=0;encara(e,o.dx);if(e.mt>=26){e.fugiu=0;vira(e,'arma')}}
   else if(e.mt%120<60)e.vx=0;else ronda(e,o.cx,.8);
   pisaFirme(e);if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* tatu-bola: enrolado, golpe nenhum entra, mas ele muda de lado. Tonto, desenrola */
 bol:{w:20,h:16,hp:4,n:5,chao:1,cores:['#a8845c','#6d5038','#e0c49a'],guarda(e){return e.modo==='rola'||e.modo==='enrola'},
  aparou(e,kd){if(e.modo==='rola'){e.dir=kd||-e.dir;e.mt=Math.min(e.mt+18,100)}},
  anda(e,o){avisa(e,e.modo==='enrola');
   if(empurrado(e));else if(e.modo==='enrola'){e.vx=0;encara(e,o.dx);if(e.mt>=30){vira(e,'rola');som('rola')}}
   else if(e.modo==='rola'){e.vx=e.dir*3.3;e.giro=(e.giro||0)+e.vx*.11;if(e.mt%6===0)poeira(o.cx,e.y+e.h,1,-e.dir);const antes=e.dir;mover(e,.42,7);if(e.wall){e.dir=-e.wall;tremor=Math.max(tremor,2);som('batida');e.vy=-2}if(e.mt>=118){vira(e,'tonto')}return antes}
   else if(e.modo==='tonto'){e.vx=0;if(e.mt>=62)vira(e,'anda')}
   else if(perto_(o,120,24)&&e.onGround&&e.mt>10)vira(e,'enrola');
   else ronda(e,o.cx,.5);
   pisaFirme(e);if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* marimbondo: rodeia, treme e vem reto com o ferrão */
 mar:{w:15,h:12,hp:1.6,n:3,cores:['#c9641e','#2a1a14','#ffd98a'],peso:4,anda(e,o){avisa(e,e.modo==='arma');
   if(e.kx){empurrado(e);e.vy*=.92}
   else if(e.modo==='arma'){encara(e,o.dx);e.vx=-e.dir*.5+Math.sin(e.ft*1.3)*.5;e.vy=Math.cos(e.ft*1.1)*.3;if(e.mt>=24){const d=o.d||1;e.mx=o.dx/d*5.2;e.my=o.dy/d*5.2;vira(e,'ferra');som('zumbido')}}
   else if(e.modo==='ferra'){e.vx=e.mx;e.vy=e.my;if(e.mt>=18||e.wall||e.onGround)vira(e,'cansa')}
   else if(e.modo==='cansa'){e.vx*=.86;e.vy=mistura(e.vy,-.6,.1);if(e.mt>=34)vira(e,'paira')}
   else{const caca=o.vale&&o.d<170,ax=caca?o.dx+o.cx-Math.sign(o.dx||1)*58-e.x:e.ox+Math.sin(e.ft*.02)*34-e.x,ay=caca?o.dy+o.cy-34-e.y:e.oy+Math.sin(e.ft*.045)*12-e.y;plana(e,ax+Math.sin(e.ft*.13)*20,ay+Math.cos(e.ft*.17)*14,1.7,.09);encara(e,caca?o.dx:e.vx);if(caca&&e.mt>54&&o.d<96)vira(e,'arma')}
   mover(e,0,0)}},
 /* bode: risca o chão e vem de marrada. Se bater na parede, fica zonzo */
 bod:{w:28,h:24,hp:6,n:7,chao:1,peso:1.6,cores:['#d8c8b0','#7a5c44','#3a2a20'],anda(e,o){avisa(e,e.modo==='arma'||e.modo==='empina');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt%9===0)poeira(o.cx-e.dir*8,e.y+e.h,2,-e.dir);if(e.mt>=36){vira(e,'corre');som('berro')}}
   else if(e.modo==='corre'){e.vx=e.dir*3.7;if(e.mt%5===0)poeira(o.cx,e.y+e.h,1,-e.dir);if(o.cx<e.a-20&&e.dir<0||o.cx>e.b+20&&e.dir>0||e.beirada||e.mt>90)vira(e,'freia')}
   else if(e.modo==='freia'){e.vx*=.88;if(e.mt>=30)vira(e,'anda')}
   else if(e.modo==='empina'){e.vx=0;encara(e,o.dx);if(e.mt>=22){vira(e,'salta');e.vy=-4.8;e.vx=e.dir*2;e.onGround=false}}
   else if(e.modo==='salta'){if(e.onGround&&e.mt>4){vira(e,'freia');tremor=Math.max(tremor,3);poeira(o.cx,e.y+e.h,6,0)}}
   else if(e.modo==='zonzo'){e.vx=0;if(e.mt>=64)vira(e,'anda')}
   else if(e.onGround&&perto_(o,46,40)&&e.mt>20)vira(e,'empina');
   else if(e.onGround&&perto_(o,170,26)&&e.mt>20)vira(e,'arma');
   else ronda(e,o.cx,.6);
   const m=e.modo,ar=!e.onGround,vx=e.vx;if(m==='salta')mover(e,.4,7);else pisaFirme(e);if(ar&&!e.wall&&!e.onGround)e.vx=vx;
   if(e.wall&&m==='corre'){vira(e,'zonzo');e.vx=0;tremor=Math.max(tremor,5);som('batida');poeira(e.wall>0?e.x+e.w:e.x,e.y+8,6,-e.wall)}else if((e.wall||e.beirada)&&m==='anda')e.dir*=-1}},
 /* ===== Gruta ===== caranguejeira: desce pelo fio quando ele passa embaixo */
 ara:{w:20,h:14,hp:3,n:5,teto:1,modo:'espreita',peso:1.4,cores:['#4a3a34','#c98a4a','#1d1412'],anda(e,o){avisa(e,e.modo==='arma');
   if(e.kx){e.bal=(e.bal||0)+e.kx*.05;e.kx=0}e.bal=(e.bal||0)*.94;e.fio=e.fio||0;const lim=e.lim||(e.lim=Math.max(20,Math.min(150,pisoAbaixo(e.ox+e.w/2,e.oy+e.h+4,11)-e.oy-e.h-6)));
   if(e.modo==='espreita'){e.fio=mistura(e.fio,6+Math.sin(e.ft*.03)*4,.05);if(o.vale&&Math.abs(o.dx)<34&&o.dy>0&&o.dy<200)vira(e,'arma')}
   else if(e.modo==='arma'){e.fio+=Math.sin(e.ft*1.5)*.4;if(e.mt>=20){vira(e,'desce');som('zumbido')}}
   else if(e.modo==='desce'){e.fio=Math.min(e.fio+5,Math.min(lim,o.dy+e.fio+8));if(e.mt>=26||e.fio>=lim)vira(e,'cansa')}
   else if(e.modo==='cansa'){if(e.mt>=46)vira(e,'sobe')}
   else{e.fio-=1.3;if(e.fio<=8)vira(e,'espreita')}
   e.x=e.ox+Math.sin(e.bal*3)*e.fio*.4;e.y=e.oy+e.fio;if(Math.abs(o.dx)>4)encara(e,o.dx)}},
 /* embuá: a casca de cima não deixa entrar nada. Apanhou, enrola; depois sai na carreira */
 emb:{w:26,h:10,hp:4,n:5,chao:1,peso:1.5,cores:['#7a3a4a','#c98a5a','#2a1218'],guarda(e,de){return de==='d'||e.modo==='enrola'},
  apanha(e,kd){e.kx=kd*1.4;if(e.modo!=='enrola')vira(e,'enrola')},
  anda(e,o){avisa(e,e.modo==='enrola'&&e.mt>34);
   if(empurrado(e));else if(e.modo==='enrola'){e.vx=0;if(e.mt>=52){encara(e,o.dx);vira(e,'corre')}}
   else if(e.modo==='corre'){e.vx=e.dir*2.3;if(e.mt>=70)vira(e,'anda')}
   else ronda(e,o.cx,.55);
   pisaFirme(e);if(e.wall||e.beirada)e.dir*=-1}},
 /* cururu: pula pesado e, de perto, solta a língua */
 sap:{w:22,h:16,hp:5,n:6,chao:1,peso:2,cores:['#7a8a4a','#c9b06a','#3a4422'],anda(e,o){avisa(e,e.modo==='arma'||e.modo==='incha');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=26){vira(e,'lingua');som('lingua')}}
   else if(e.modo==='lingua'){e.vx=0;const u=Math.sin(Math.min(1,e.mt/16)*Math.PI);e.lin=u*58;if(u>.25)e.ferrao={x:e.dir>0?e.x+e.w-4:e.x+4-e.lin,y:e.y+3,w:e.lin,h:6};if(e.mt>=16){e.lin=0;vira(e,'cansa')}}
   else if(e.modo==='incha'){e.vx=0;encara(e,o.dx);if(e.mt>=24){vira(e,'pula');e.vy=-6;e.vx=e.dir*trava(Math.abs(o.dx)/32,.8,2.6);e.onGround=false;som('coaxa')}}
   else if(e.modo==='pula'){if(e.onGround&&e.mt>4){vira(e,'cansa');e.vx=0;tremor=Math.max(tremor,3);poeira(o.cx,e.y+e.h,7,0)}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=44)vira(e,'anda')}
   else{e.vx=0;encara(e,o.dx);if(e.mt>24&&perto_(o,62,18))vira(e,'arma');else if(e.mt>24&&perto_(o,150,90))vira(e,'incha');else if(e.mt>90){e.mt=0;ronda(e,o.cx,1);e.vy=-3;e.onGround=false}}
   const vx=e.vx;mover(e,.36,7);if(!e.onGround&&!e.wall)e.vx=vx}},
 /* pitu: camarão de rio. Anda no fundo e solta anel de bolha */
 pit:{w:22,h:11,hp:4,n:5,chao:1,peso:2,cores:['#3f6a78','#e08a5a','#1d3038'],guarda(e,de,kd){return deFrente(e,de,kd)&&e.modo==='anda'},
  anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=28){for(const a of[-.35,0,.35]){const b=Math.atan2(o.dy-4,o.dx)+a;atira('bolha',o.cx+e.dir*10,e.y+2,Math.cos(b)*1.9,Math.sin(b)*1.9,{vida:120,w:9,h:9})}som('bolha');vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=80)vira(e,'anda')}
   else if(o.vale&&o.d<130&&e.mt>40)vira(e,'arma');else ronda(e,o.cx,.6);
   pisaFirme(e,.2);if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* ===== Furna ===== mão de tinta: sai da parede, dá um tapa e some */
 mao:{w:18,h:20,hp:2,n:5,modo:'some',cores:['#a8402a','#e8b08a','#6d2114'],nasce(e){e.some=true;e.vist=0},anda(e,o){avisa(e,e.modo==='arma');
   e.vist=mistura(e.vist,e.modo==='some'?0:1,.12);e.some=e.modo==='some';e.manso=e.modo==='some'||e.modo==='surge';
   if(e.kx){empurrado(e);e.vy*=.9;e.x+=e.vx;e.y+=e.vy;return}
   if(e.modo==='some'){if(o.vale&&Math.abs(p.x-e.ox)<180&&Math.abs(p.y-e.oy)<150&&e.mt>50){const l=Math.random()<.5?-1:1;e.dir=-l;e.x=p.x+p.w/2+l*52-e.w/2;e.y=p.y-26;vira(e,'surge')}return}
   if(e.modo==='surge'){if(e.mt>=16)vira(e,'arma')}
   else if(e.modo==='arma'){e.x-=e.dir*.5;e.y+=Math.sin(e.ft*.4)*.4;if(e.mt>=26){const d=o.d||1;e.mx=o.dx/d*5;e.my=o.dy/d*5;vira(e,'tapa');som('tapa')}}
   else if(e.modo==='tapa'){e.x+=e.mx;e.y+=e.my;if(e.mt>=20)vira(e,'cansa')}
   else if(e.modo==='cansa'){e.y+=Math.sin(e.ft*.08)*.3;if(e.mt>=54)vira(e,'some')}}},
 /* homem-palito: mede a distância, espeta com a lança e recua */
 pal:{w:12,h:24,hp:4,n:6,chao:1,cores:['#8e2f1c','#e8b35a','#5a1a10'],anda(e,o){avisa(e,e.modo==='arma'||e.modo==='mira');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=20){vira(e,'espeta');som('golpe')}}
   else if(e.modo==='espeta'){e.vx=e.mt<8?e.dir*2.4:0;if(e.mt<=12)e.ferrao={x:e.dir>0?e.x+e.w-2:e.x+2-26,y:e.y+8,w:26,h:7};if(e.mt>=18)vira(e,Math.random()<.45?'recua':'cansa')}
   else if(e.modo==='recua'){if(e.mt===1){e.vy=-2.8;e.vx=-e.dir*2.6;e.onGround=false}if(e.onGround&&e.mt>5)vira(e,'cansa')}
   else if(e.modo==='mira'){e.vx=0;encara(e,o.dx);if(e.mt>=32){const[vx,vy]=arco(o.dx,o.dy-6,.12,trava(o.d/4.4,24,46));atira('lanca',o.cx,e.y+4,trava(vx,-6,6),trava(vy,-6,3),{g:.12,w:12,h:6,vida:120});som('arremesso');vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=30)vira(e,'anda')}
   else if(perto_(o,170,46)&&e.onGround){encara(e,o.dx);const d=Math.abs(o.dx);e.vx=d>50?e.dir*1.15:d<30?-e.dir*1.1:0;if(d<56&&Math.abs(o.dy)<26&&e.mt>16)vira(e,p.atk>0&&d<36&&Math.random()<.5?'recua':'arma');else if(d>84&&e.mt>80)vira(e,'mira')}
   else ronda(e,o.cx,.7);
   const ar=!e.onGround,vx=e.vx;if(e.modo==='recua')mover(e,.36,7);else pisaFirme(e);if(ar&&!e.wall&&!e.onGround)e.vx=vx;if((e.wall||e.beirada)&&e.modo==='anda'&&!o.vale)e.dir*=-1}},
 /* ema pintada: atravessa a sala correndo; de perto, bica */
 ema:{w:22,h:30,hp:5,n:7,chao:1,peso:2,cores:['#8e2f1c','#c9722a','#f3e6cc'],anda(e,o){avisa(e,e.modo==='arma'||e.modo==='bica1');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=28){vira(e,'corre');e.fim=0}}
   else if(e.modo==='corre'){e.vx=mistura(e.vx,e.dir*3.5,.12);if(e.mt%6===0)poeira(o.cx,e.y+e.h,1,-e.dir);if(Math.sign(o.dx)!==e.dir&&Math.abs(o.dx)>46||e.mt>80||e.wall||e.beirada)vira(e,'freia')}
   else if(e.modo==='freia'){e.vx*=.86;if(e.mt>=32)vira(e,'anda')}
   else if(e.modo==='bica1'){e.vx=0;encara(e,o.dx);if(e.mt>=16){vira(e,'bica');som('golpe')}}
   else if(e.modo==='bica'){e.vx=0;if(e.mt<=9)e.ferrao={x:e.dir>0?e.x+e.w-2:e.x-20,y:e.y+10,w:22,h:12};if(e.mt>=20)vira(e,'freia')}
   else if(perto_(o,38,30)&&e.mt>12)vira(e,'bica1');
   else if(perto_(o,190,34)&&e.mt>20&&e.onGround)vira(e,'arma');
   else ronda(e,o.cx,.9);
   pisaFirme(e);if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* ===== Caatinga ===== louva-a-deus de peixeira: de frente ela apara e devolve. Espere os dois cortes */
 lou:{w:16,h:28,hp:6,n:9,chao:1,peso:2,cores:['#8fae4a','#d8e08a','#4a5a24'],
  guarda(e,de,kd){return deFrente(e,de,kd)&&(e.modo==='anda'||e.modo==='mede')},
  aparou(e){vira(e,'corta');e.vez=2;som('tinido')},
  anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=24){vira(e,'corta');e.vez=1;som('golpe')}}
   else if(e.modo==='corta'){e.vx=e.mt<8?e.dir*2.8:0;if(e.mt>=2&&e.mt<=10)e.ferrao={x:e.dir>0?e.x+e.w-4:e.x+4-26,y:e.y+(e.vez===2?10:0),w:26,h:16};if(e.mt>=15){if(e.vez===1&&Math.abs(o.dx)<70){encara(e,o.dx);e.vez=2;e.mt=-6;som('golpe')}else vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=48)vira(e,'anda')}
   else if(e.modo==='salta'){if(e.onGround&&e.mt>5)vira(e,'arma')}
   else if(perto_(o,150,50)&&e.onGround){encara(e,o.dx);const d=Math.abs(o.dx);e.vx=d>48?e.dir*.8:0;if(d<=58&&e.mt>18)vira(e,'arma');else if(d>90&&e.mt>70){vira(e,'salta');e.vy=-5;e.vx=e.dir*2.8;e.onGround=false}}
   else ronda(e,o.cx,.6);
   const ar=!e.onGround,vx=e.vx;if(e.modo==='salta')mover(e,.4,7);else pisaFirme(e);if(ar&&!e.wall&&!e.onGround)e.vx=vx;if((e.wall||e.beirada)&&e.modo==='anda'&&!o.vale)e.dir*=-1}},
 /* bicho-pau: parece galho seco até ele chegar perto */
 bic:{w:12,h:32,hp:3,n:5,chao:1,modo:'finge',cores:['#8a7058','#c9b48a','#4a3a2a'],apanha(e,kd){e.kx=kd*3;if(e.modo==='finge')vira(e,'acorda')},anda(e,o){avisa(e,e.modo==='acorda'||e.modo==='arma');e.manso=e.modo==='finge';e.acorda=mistura(e.acorda||0,e.modo==='finge'?0:1,.1);
   if(e.modo==='finge'){e.vx=0;if(perto_(o,44,40))vira(e,'acorda');mover(e,.42,7);return}
   if(empurrado(e));else if(e.modo==='acorda'){e.vx=0;encara(e,o.dx);if(e.mt>=24){vira(e,'chicote');som('golpe')}}
   else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=26){vira(e,'chicote');som('golpe')}}
   else if(e.modo==='chicote'){e.vx=e.mt<6?e.dir*1.8:0;if(e.mt>=2&&e.mt<=11)e.ferrao={x:e.dir>0?e.x+e.w-4:e.x+4-34,y:e.y+6,w:34,h:20};if(e.mt>=18)vira(e,'cansa')}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=42)vira(e,'anda')}
   else if(perto_(o,50,34)&&e.mt>14)vira(e,'arma');
   else if(perto_(o,150,50)){encara(e,o.dx);e.vx=e.dir*.75}
   else{ronda(e,o.cx,.4);if(e.mt>300)vira(e,'finge')}
   pisaFirme(e);if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* urubu: roda no alto e desce em curva, de um lado até o outro */
 uru:{w:26,h:16,hp:4,n:6,cores:['#2a2224','#5a4a48','#d8a89a'],peso:2,anda(e,o){avisa(e,e.modo==='arma');
   if(e.kx){empurrado(e);e.vy*=.9;if(e.modo==='rasante')vira(e,'sobe')}
   else if(e.modo==='arma'){e.vx*=.88;e.vy=mistura(e.vy,-.8,.1);encara(e,o.dx);if(e.mt>=30){e.x0=e.x;e.y0=e.y;e.x1=o.dx*2+e.x;e.fundo=o.dy;e.dura=trava(Math.abs(o.dx)*2/4.2,34,64);vira(e,'rasante');som('grasno')}}
   else if(e.modo==='rasante'){const u=e.mt/e.dura;e.vx=(e.x1-e.x0)/e.dura;e.vy=(e.y0+e.fundo*Math.sin(Math.min(1,u)*Math.PI)-e.y);e.vy=trava(e.vy,-6,6);if(u>=1||e.wall)vira(e,'sobe')}
   else{const ax=e.ox+Math.cos(e.ft*.014)*60-e.x,ay=e.oy+Math.sin(e.ft*.028)*10-e.y;plana(e,ax,ay,e.modo==='sobe'?2:1.4);encara(e,e.vx);if(e.modo==='sobe'&&e.mt>70)vira(e,'roda');if(e.modo!=='sobe'&&o.vale&&Math.abs(o.dx)>24&&Math.abs(o.dx)<130&&o.dy>10&&o.dy<180&&e.mt>30&&!noEspinheiro())vira(e,'arma')}
   mover(e,0,0)}},
 /* ===== Açude ===== piranha: só vive na água; morde em arrancada */
 pir:{w:16,h:12,hp:2,n:4,cores:['#8a2f34','#d8a08a','#3a5a68'],peso:3,nasce(e){const a=poçoDe(e);e.poco=a;if(a){e.oy=(cur.y+Math.min(a[1]+a[3]-1.2,a[1]+Math.max(1.2,a[3]*.45)))*T;e.y=e.oy}},anda(e,o){avisa(e,e.modo==='arma');const a=e.poco,mol=a&&p.nada&&fundaEm(p)===a;
   if(e.kx){empurrado(e);e.vy*=.9}
   else if(e.modo==='arma'){encara(e,o.dx);e.vx*=.8;e.vy*=.8;if(e.mt>=20){const d=o.d||1;e.mx=o.dx/d*4.4;e.my=o.dy/d*4.4;vira(e,'morde');som('mordida')}}
   else if(e.modo==='morde'){e.vx=e.mx;e.vy=e.my;if(e.mt>=18||e.wall)vira(e,'cansa')}
   else if(e.modo==='cansa'){e.vx*=.9;e.vy*=.9;if(e.mt>=36)vira(e,'nada')}
   else if(mol&&o.vale&&o.d<150){encara(e,o.dx);plana(e,o.dx,o.dy,1.6,.08);if(o.d<76&&e.mt>24)vira(e,'arma')}
   else{if(o.cx<e.a)e.dir=1;if(o.cx>e.b)e.dir=-1;e.vx=mistura(e.vx,e.dir*.9,.06);e.vy=mistura(e.vy,(e.oy+Math.sin(e.ft*.03)*10-e.y)*.04,.1)}
   const vx=e.vx;mover(e,0,0);if(e.wall)e.dir=-e.wall;if(a){const t0=(cur.y+a[1])*T+4,t1=(cur.y+a[1]+a[3])*T-e.h;if(e.y<t0){e.y=t0;e.vy=Math.abs(e.vy)*.3}if(e.y>t1){e.y=t1;e.vy=-Math.abs(e.vy)*.3}}return vx}},
 /* cágado: casco duro em cima e atrás. A cabeça é que dói; e o casco joga o calango para o alto */
 cag:{w:26,h:16,hp:6,n:7,chao:1,peso:.8,cores:['#4a5a3a','#a89a5a','#26301c'],guarda(e,de,kd){return e.modo==='casco'||de==='d'||!deFrente(e,de,kd)&&de==='s'},
  aparou(e){if(e.modo!=='casco'&&e.modo!=='bica')vira(e,'casco')},apanha(e,kd){e.kx=kd;vira(e,'casco')},
  anda(e,o){avisa(e,e.modo==='arma');e.dentro=mistura(e.dentro||0,e.modo==='casco'?1:0,.16);
   if(empurrado(e));else if(e.modo==='casco'){e.vx=0;if(e.mt>=70)vira(e,'anda')}
   else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=26){vira(e,'bica');som('mordida')}}
   else if(e.modo==='bica'){e.vx=0;const u=Math.sin(Math.min(1,e.mt/14)*Math.PI);e.pesc=u;if(u>.3)e.ferrao={x:e.dir>0?e.x+e.w-3:e.x+3-26*u,y:e.y+2,w:26*u,h:9};if(e.mt>=14){e.pesc=0;vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=48)vira(e,'anda')}
   else if(perto_(o,48,24)&&e.mt>12){encara(e,o.dx);vira(e,'arma')}
   else if(e.dormindo)e.vx=0;else ronda(e,o.cx,.4);
   pisaFirme(e);if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* garça: parada num pé só, bico comprido. Se apanha, bate asa para o outro lado */
 gar:{w:14,h:34,hp:4,n:6,chao:1,peso:1,cores:['#eef2ee','#c8d4d4','#d8a03a'],apanha(e,kd){e.kx=kd*1.5;if(e.modo!=='voa'&&Math.random()<.6)vira(e,'voa')},
  anda(e,o){avisa(e,e.modo==='arma');
   if(e.kx&&e.modo!=='voa')empurrado(e);
   else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=26){vira(e,'fisga');som('golpe')}}
   else if(e.modo==='fisga'){e.vx=0;const u=Math.sin(Math.min(1,e.mt/14)*Math.PI);e.pesc=u;if(u>.3)e.ferrao={x:e.dir>0?e.x+e.w-4:e.x+4-44*u,y:e.y+14,w:44*u,h:8};if(e.mt>=14){e.pesc=0;vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=40)vira(e,'anda')}
   else if(e.modo==='voa'){e.kx=0;if(e.mt===1){e.vy=-5.4;const m=(e.a+e.b)/2;e.dir=o.cx<m?1:-1;e.vx=e.dir*2.6;e.onGround=false}e.vy=Math.min(e.vy,1.6);if(e.onGround&&e.mt>10){vira(e,'cansa');e.vx=0}}
   else{e.vx=0;if(o.vale&&Math.abs(o.dx)<140)encara(e,o.dx);if(perto_(o,66,40)&&e.mt>10)vira(e,'arma');else if(!o.vale&&e.mt%260>200)ronda(e,o.cx,.5)}
   const vx=e.vx,ar=e.modo==='voa';if(ar)mover(e,.24,7);else pisaFirme(e);if(ar&&!e.wall&&!e.onGround)e.vx=vx}},
 /* muriçocas: uma nuvem. Golpe espalha; ela junta de novo até acabar */
 mur:{w:22,h:20,hp:2,n:3,cores:['#3a3a34','#8a8a7a','#c8c8b0'],apanha(e){vira(e,'espalha')},anda(e,o){e.manso=e.modo==='espalha';e.solta=mistura(e.solta||0,e.modo==='espalha'?1:0,.12);
   if(e.modo==='espalha'){e.vx*=.9;e.vy*=.9;if(e.mt>=52)vira(e,'paira')}
   else if(o.vale&&o.d<150)plana(e,o.dx+Math.sin(e.ft*.09)*16,o.dy+Math.cos(e.ft*.07)*12-4,1.05,.05);
   else plana(e,e.ox+Math.sin(e.ft*.016)*40-e.x,e.oy+Math.sin(e.ft*.03)*14-e.y,.8,.05);
   mover(e,0,0)}},
 /* ===== Brejo ===== vaga-lume: acende, pisca e estoura. Uma pancada manda ele para longe antes disso */
 vag:{w:12,h:12,hp:1.4,n:3,cores:['#c9f08a','#fff6b0','#4a6a2a'],apanha(e,kd,de){e.vx=kd*4.6;e.vy=de==='u'?-4:de==='d'?4:-1.4;e.mt=Math.max(e.mt,14);e.modo='pisca'},anda(e,o){avisa(e,e.modo==='pisca');
   if(e.modo==='pisca'){e.vx*=.95;e.vy*=.95;if(e.mt>=44){e.hp=0;tralhas.push({k:'estrondo',x:o.cx-30,y:o.cy-30,w:60,h:60,vx:0,vy:0,t:0,fere:1,meu:0,vida:9,px:o.cx-30,py:o.cy-30});tremor=Math.max(tremor,6);som('estala');faisca(o.cx,o.cy,26,['#eaffb0','#c9f08a','#ffffff'],3.6);for(const b of bichos)if(b!==e&&b.vivo&&alcanca(b)&&Math.hypot(b.x+b.w/2-o.cx,b.y+b.h/2-o.cy)<38)acerta(b,3,b.x>e.x?1:-1);morre(e,0);return}}
   else if(o.vale&&o.d<46)vira(e,'pisca');
   else if(o.vale&&o.d<130)plana(e,o.dx,o.dy,.9,.05);
   else plana(e,e.ox+Math.sin(e.ft*.012)*50-e.x,e.oy+Math.sin(e.ft*.027)*22-e.y,.7,.05);
   const vx=e.vx,vy=e.vy;mover(e,0,0);if(e.wall)e.vx=-vx*.5;if(!e.vy&&vy)e.vy=-vy*.5}},
 /* perereca: pulo comprido, dois seguidos, e gruda para descansar */
 per:{w:16,h:12,hp:2,n:3,chao:1,cores:['#5fae4a','#d8e88a','#c94a2a'],anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=(e.vez?10:20)){vira(e,'pula');e.vy=-6.2;e.vx=e.dir*trava(Math.abs(o.dx)/34,1.2,3.2);e.onGround=false;som('coaxa')}}
   else if(e.modo==='pula'){if(e.onGround&&e.mt>4){e.vx=0;e.vez=(e.vez||0)+1;if(e.vez<2&&o.vale)vira(e,'arma');else{e.vez=0;vira(e,'cansa')}}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=54)vira(e,'anda')}
   else{e.vx=0;if(perto_(o,140,90)&&e.mt>14)vira(e,'arma');else if(e.mt>80&&e.onGround){e.mt=0;ronda(e,o.cx,1.1);e.vy=-3.4;e.onGround=false}}
   const vx=e.vx;mover(e,.34,7);if(!e.onGround&&!e.wall)e.vx=vx}},
 /* sagui: joga fruta e pula por cima de quem chega perto */
 sag:{w:15,h:17,hp:3,n:5,chao:1,cores:['#a8a098','#4a3a30','#f0ece0'],anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=24){const[vx,vy]=arco(o.dx,o.dy-4,.18,trava(o.d/3.2,24,48));atira('fruta',o.cx,e.y+2,trava(vx,-5,5),trava(vy,-7,3),{g:.18});som('arremesso');vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=46)vira(e,'anda')}
   else if(e.modo==='pula'){if(e.onGround&&e.mt>5)vira(e,'anda')}
   else if(perto_(o,44,34)&&e.onGround&&e.mt>8){const q=o.dx<0?-1:1,x=o.cx+q*62;e.dir=x>e.a&&x<e.b?q:-q;vira(e,'pula');e.vy=-6;e.vx=e.dir*2.5;e.onGround=false;som('guincho')}
   else if(o.vale&&o.d<180&&Math.abs(o.dy)<110){encara(e,o.dx);e.vx=0;if(e.mt>=30)vira(e,'arma')}
   else if(e.mt%110<40)e.vx=0;else ronda(e,o.cx,1.2);
   const ar=!e.onGround,vx=e.vx;if(e.modo==='pula')mover(e,.36,7);else pisaFirme(e);if(ar&&!e.wall&&!e.onGround)e.vx=vx;if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* flor que morde: presa no chão, estica o cipó */
 cip:{w:18,h:16,hp:4,n:6,chao:1,modo:'quieta',cores:['#5f8f3a','#c9457a','#2a4a1c'],nasce(e){e.bx=e.x+e.w/2;e.by=e.y+e.h;e.y=e.by-30},anda(e,o){avisa(e,e.modo==='arma');e.kx*=.8;
   const base=[e.bx-e.w/2+Math.sin(e.ft*.03)*4,e.by-34+Math.sin(e.ft*.05)*2],ex=p.x+p.w/2-e.bx,ey=p.y+10-(e.by-22),d=Math.hypot(ex,ey)||1;let ax=base[0],ay=base[1],k=.08;
   if(e.modo==='quieta'){if(o.vale&&d<92&&e.mt>26)vira(e,'arma')}
   else if(e.modo==='arma'){ax-=ex/d*12;ay-=ey/d*6;encara(e,ex);if(e.mt>=26){const l=Math.min(d,86);e.mx=e.bx+ex/d*l-e.w/2;e.my=e.by-22+ey/d*l-e.h/2;vira(e,'morde');som('mordida')}}
   else if(e.modo==='morde'){ax=e.mx;ay=Math.min(e.my,e.by-e.h);k=.36;if(e.mt>=16)vira(e,'cansa')}
   else if(e.modo==='cansa'){ax=e.mx;ay=Math.min(e.my+8,e.by-e.h);k=.05;if(e.mt>=44)vira(e,'quieta')}
   e.x+=(ax-e.x)*k+e.kx*.4;e.y+=(ay-e.y)*k}},
 /* ===== Engenho ===== visagem: aparece, chora e vem reto. Sumida, nem machuca nem apanha */
 vis:{w:18,h:24,hp:3,n:6,modo:'some',cores:['#e8ecf4','#a8b4d8','#5a5a8a'],nasce(e){e.vist=0},anda(e,o){avisa(e,e.modo==='arma');e.some=e.modo==='some';e.manso=e.modo==='some'||e.modo==='surge';e.vist=mistura(e.vist,e.some?0:1,.08);
   if(e.kx){empurrado(e);e.vy*=.9}
   else if(e.modo==='some'){e.vx=e.vy=0;if(o.vale&&o.d<200&&e.mt>70){const l=o.dx<0?1:-1,A=e.chamado?e.a:(cur.x+1)*T,B=e.chamado?e.b-e.w:(cur.x+cur.w-2)*T,x=p.x+l*74;e.x=trava(x<A||x>B?p.x-l*74:x,A,B);e.y=p.y-20;vira(e,'surge')}return}
   else if(e.modo==='surge'){encara(e,o.dx);e.vx=e.vy=0;if(e.mt>=24)vira(e,'arma')}
   else if(e.modo==='arma'){encara(e,o.dx);e.vx=-e.dir*.4;e.vy=Math.sin(e.ft*.2)*.4;if(e.mt>=30){const d=o.d||1;e.mx=o.dx/d*3.7;e.my=o.dy/d*3.7;vira(e,'vem');som('visagem')}}
   else if(e.modo==='vem'){if(e.my>0&&firme(Math.floor(o.cx/T),Math.floor((e.y+e.h)/T)))e.my=0;e.vx=e.mx;e.vy=e.my;if(e.mt>=40)vira(e,'cansa')}
   else{e.vx*=.92;e.vy=e.vy*.92+Math.sin(e.ft*.07)*.03;if(e.mt>=64)vira(e,'some')}
   e.x+=e.vx;e.y+=e.vy;if(e.chamado)e.x=trava(e.x,e.a,e.b-e.w)}},
 /* mamulengo: boneco de pau. Desmonta quando apanha demais e se junta outra vez: bata nele no chão */
 mam:{w:16,h:26,hp:4,n:8,chao:1,peso:3,caidoComo:'caido',cores:['#c4392b','#ecb93f','#d8a878'],anda(e,o){avisa(e,e.modo==='arma');e.calmo=e.modo==='caido';
   if(e.modo==='caido'){e.vx=0;e.monta=Math.max(0,(e.mt-90)/30);if(e.mt>=122){e.hp=2.4;e.monta=1;vira(e,'anda');som('madeira')}mover(e,.42,7);return}
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=26){vira(e,'cacete');som('golpe')}}
   else if(e.modo==='cacete'){e.vx=e.mt<8?e.dir*2.2:0;if(e.mt>=3&&e.mt<=12)e.ferrao={x:e.dir>0?e.x+e.w-4:e.x+4-24,y:e.y,w:24,h:24};if(e.mt>=20)vira(e,'cansa')}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=36)vira(e,'anda')}
   else if(perto_(o,50,34)&&e.mt>10&&e.onGround)vira(e,'arma');
   else if(perto_(o,170,60)){encara(e,o.dx);e.vx=e.ft%24<12?e.dir*1.7:0}
   else ronda(e,o.cx,e.ft%30<15?1.1:0);
   pisaFirme(e);if((e.wall||e.beirada)&&e.modo==='anda'&&!o.vale)e.dir*=-1},
  apanha(e,kd){if(e.hp<=0&&!e.jaCaiu){e.jaCaiu=1;e.hp=.1;vira(e,'caido');som('madeira');faisca(e.x+8,e.y+10,14,['#d8a878','#c4392b','#ecb93f'],2.4)}else e.kx=kd*3}},
 /* caboré: corujinha. Fica no poleiro e plana sem barulho */
 cab:{w:17,h:17,hp:3,n:5,modo:'poleiro',cores:['#8a6a4a','#e8d4a8','#f0b83c'],peso:3,anda(e,o){avisa(e,e.modo==='arma');
   if(e.kx){empurrado(e);e.vy*=.9;if(e.modo==='poleiro')vira(e,'volta')}
   else if(e.modo==='poleiro'){e.x=e.ox;e.y=e.oy;e.vx=e.vy=0;encara(e,o.dx);if(o.vale&&o.d<150&&e.mt>30)vira(e,'arma');return}
   else if(e.modo==='arma'){encara(e,o.dx);if(e.mt>=28){vira(e,'plana');e.ang=Math.atan2(o.dy,o.dx);som('pio')}}
   else if(e.modo==='plana'){const b=Math.atan2(o.dy,o.dx);let q=b-e.ang;q=Math.atan2(Math.sin(q),Math.cos(q));e.ang+=trava(q,-.05,.05);e.vx=Math.cos(e.ang)*3.3;e.vy=Math.sin(e.ang)*3.3;encara(e,e.vx);if(e.mt>=70||e.wall||e.onGround)vira(e,'volta')}
   else{const d=plana(e,e.ox-e.x,e.oy-e.y,2);encara(e,e.vx);if(d<5)vira(e,'poleiro')}
   if(e.modo==='volta'){e.x+=e.vx;e.y+=e.vy}else mover(e,0,0)}},
 /* ===== Olho d'Água ===== rabicho: cauda perdida e braba. Partida ao meio, vira duas */
 rab:{w:20,h:9,hp:4,n:5,chao:1,cores:['#46d3e6','#8a5a9a','#1f3a52'],peso:2.4,nasce(e){e.k=e.k||1},morre(e){if((e.k||1)>=1)for(const d of[-1,1]){const f={...e,ix:e.ix+'/'+d,k:.62,w:13,h:7,hp:1.6,n:2,vivo:true,brilho:0,modo:'pula',mt:0,kx:0,dir:d,vx:d*2.2,vy:-3.6,x:e.x+e.w/2-6+d*4,y:e.y-2,onGround:false,ferrao:null};nascendo.push(f)}},
  anda(e,o){avisa(e,e.modo==='arma');
   if(empurrado(e));else if(e.modo==='arma'){e.vx=0;encara(e,o.dx);if(e.mt>=22){vira(e,'pula');e.vy=-4.6;e.vx=e.dir*trava(Math.abs(o.dx)/22,1.4,3.6);e.onGround=false}}
   else if(e.modo==='pula'){if(e.onGround&&e.mt>4){e.vx=0;vira(e,'cansa')}}
   else if(e.modo==='cansa'){e.vx=0;if(e.mt>=40)vira(e,'anda')}
   else if(perto_(o,96,60)&&e.onGround&&e.mt>10)vira(e,'arma');else ronda(e,o.cx,.9);
   const ar=!e.onGround,vx=e.vx;if(e.modo==='pula')mover(e,.34,7);else pisaFirme(e);if(ar&&!e.wall&&!e.onGround)e.vx=vx;if((e.wall||e.beirada)&&e.modo==='anda')e.dir*=-1}},
 /* sombra: tem a forma dele e tem medo dele. Foge de quem encara; ataca quem vira as costas */
 som:{w:14,h:24,hp:5,n:8,modo:'paira',cores:['#2a2a4a','#5a6aa8','#a8d8f0'],peso:3,anda(e,o){const olhando=Math.sign(o.dx)===-p.face;avisa(e,e.modo==='arma');
   if(e.kx){empurrado(e);e.vy*=.9}
   else if(e.modo==='arma'){e.vx*=.85;e.vy*=.85;encara(e,o.dx);if(e.mt>=26){const d=o.d||1;e.mx=o.dx/d*4.6;e.my=o.dy/d*4.6;vira(e,'vem');som('visagem')}}
   else if(e.modo==='vem'){e.vx=e.mx;e.vy=e.my;if(e.mt>=24)vira(e,'cansa')}
   else if(e.modo==='cansa'){e.vx*=.9;e.vy*=.9;if(e.mt>=50)vira(e,'paira')}
   else if(o.vale&&o.d<180){encara(e,o.dx);if(olhando&&o.d<120&&e.mt<200)plana(e,-o.dx,-20,1.5,.06);else{plana(e,o.dx-Math.sign(o.dx)*40,o.dy-10,1.2,.06);if(o.d<100&&e.mt>30)vira(e,'arma')}}
   else plana(e,e.ox+Math.sin(e.ft*.012)*30-e.x,e.oy+Math.sin(e.ft*.03)*8-e.y,.8,.05);
   mover(e,0,0)}}
};
/* bicho que nasce no meio da briga entra na lista no fim do passo */
const nascendo=[];
/* a primeira coisa que dá pé embaixo de um ponto */
function pisoAbaixo(x,y,n=8){for(let j=Math.floor(y/T),i=0;i<n;i++,j++){const c=bloco(Math.floor(x/T),j);if(c==='#'||c==='='||c==='T')return j*T;const h=chaoEm(x,j*T+8);if(h<(j+1)*T)return h}return y+n*T}
