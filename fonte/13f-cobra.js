/* ---------- Dona Cascavel, na toca: some no chão e avisa com o guizo por onde vai sair ---------- */
/* os buracos por onde ela sai: três no chão e um em cada pilar (p = para que lado olha) */
const TOCAS=[{x:256},{x:384},{x:512},{x:208,y:132,p:1},{x:560,y:132,p:-1}].map(q=>({p:q.p||0,...em('t',q.x,q.y??SALA.t.chao[q.x])}));
const longeDaToca=(q,px)=>Math.abs(q.x-px);
/* escolhe de onde sair: perto o bastante para alcançar, nunca bem debaixo do pé */
function tocaBoa(e,px,erguida){
 let ls=TOCAS.map((q,i)=>i).filter(i=>{const q=TOCAS[i],d=longeDaToca(q,px);return i!==e.toca&&(erguida?!q.p&&d>66:q.p?d>50&&d<190:d>38&&d<150)});
 if(!ls.length)ls=[0,1,2].filter(i=>i!==e.toca&&longeDaToca(TOCAS[i],px)>30);if(!ls.length)ls=[0,1,2].filter(i=>i!==e.toca);
 return ls[Math.random()*ls.length|0];
}
function golpeDaCobra(e){
 let k=e.roteiro.shift();if(!k){k=e.ult!=='cuspe'&&(e.rep>=2||Math.random()<.3)?'cuspe':'bote'}
 e.rep=k===e.ult?e.rep+1:1;e.ult=k;return k;
}
/* por onde a cabeça passa no bote: sai da toca, sobe e cai em cima do alvo (u de 0 a 1) */
function rumoDoBote(e,u){
 const q=TOCAS[e.toca],x0=q.x,y0=q.p?q.y:q.y-4,x2=e.ax,y2=e.ay,x1=q.p?mistura(x0,x2,.55):mistura(x0,x2,.3),y1=q.p?y0-14:y0-84,v=1-u;
 return[v*v*x0+2*v*u*x1+u*u*x2,v*v*y0+2*v*u*y1+u*u*y2];
}
/* a dobra do pescoço quando ela está esticada: o desenho e o corpo que apanha usam esta mesma conta */
function dobraDaCobra(e){
 const q=TOCAS[e.toca],x1=mistura(q.x,e.ax,q.p?.55:.3),y1=q.p?q.y-14:q.y-88;
 if(e.modo==='bote'){const u0=trava(e.mt/13,0,1),u=u0*u0*(3-2*u0)*.4+u0*.6;return[mistura(q.x,x1,u),mistura(q.p?q.y:q.y-4,y1,u)]}
 const k=suave(0,16,e.mt);return[mistura(x1,mistura(q.x,e.ax,.5),k),mistura(y1,q.p?q.y+16:q.y-34,k)];
}
inscreve({
 id:'cobra',nome:'Dona Cascavel',sala:'t',vida:42,tostoes:18,espera:'toca',roteiro:['bote','bote','cuspe','bote'],
 arena:arenaDe('t',13,35,{portas:[200,568]}),
 fora:[em('t',96,160),em('t',606)],
 dicas:['O guizo treme no buraco de onde ela vai sair: saia de cima. Depois do bote ela fica esticada, e aí é a sua vez.','Ela cospe em três pontos, e a poça queima por um tempo. Pare no espaço entre elas.'],
 quieta:new Set(['toca','calma','cai','volta','vence']),
 mansa:new Set(['desperta','urra','desce','some','treme','estirada','cuspe']),
 longe:new Set(['toca','calma','desperta','some','treme','cai','volta','vence']), // fora do chão, apanha
 // o guizo que sai do buraco responde, mas não sente
 casca(e){if(!['toca','desperta','treme'].includes(e.modo))return[];const q=TOCAS[e.toca];return[{x:q.x+q.p*13-9,y:q.y-(q.p?9:17),w:18,h:18}]},dizCasca:'Aí é só o guizo: ela ainda está debaixo do chão.',
 duro:new Set(['ergue']),dizDuro:'Subindo, ela estufa o papo e a escama fica dura. Bata quando ela cuspir ou depois do bote.',
 nova:v=>({w:26,h:20,x:(v?em('t',322).x:ARENA.meio)-13,y:SALA.t.y*T+236,dir:-1,toca:1,falsa:-1,sai:0,altura:0,ax:0,ay:0}),
 perto:px=>Math.abs(px-ARENA.meio)<104&&p.y+p.h>SALA.t.y*T+190,
 lasca:(x,y,n,v)=>{respinga(x,y,n>20?14:4,'#b9c46a');cascas(x,y,n>>1,v)},
 // cabeça e pescoço: esticada, segue a curva dela; de pé, a coluna inteira
 corpoTodo(e){
  if(['toca','desperta','some','treme'].includes(e.modo))return[];const q=TOCAS[e.toca],hx=e.x+13,hy=e.y+10,l=[{x:hx-(e.dir>0?15:23),y:hy-13,w:38,h:27}];
  if(['estirada','bote','mirou','desce'].includes(e.modo)){const[px,py]=e.modo==='bote'||e.modo==='estirada'?dobraDaCobra(e):[(q.x+hx)/2,(q.y+hy)/2-8];for(const u of[.1,.22,.34,.46,.58,.7,.82]){const v=1-u,x=v*v*q.x+2*v*u*px+u*u*hx,y=v*v*q.y+2*v*u*py+u*u*hy;if(q.p||y<q.y)l.push({x:x-10,y:y-10,w:20,h:20})}}
  else if(q.y>e.y+4)l.push({x:q.x-15,y:e.y+4,w:30,h:q.y-e.y-4});
  return l},
 // o miolo: esticada, a cabeça e um pedaço do pescoço. De pé, a coluna
 caixa(e){const q=TOCAS[e.toca];if(e.modo==='estirada'||e.modo==='bote'){const x=e.x+13,a=Math.min(x-17,x+(q.x-x)*.42),b=Math.max(x+17,x+(q.x-x)*.42);return{x:a,y:e.y-6,w:b-a,h:28}}return{x:q.x-17,y:e.y-6,w:34,h:q.y-e.y+6}},
 // o bote, e a cabeçada em quem ficou em cima do buraco na hora em que ela sai
 perigo(e){if(e.modo==='bote')return[{x:e.x+1,y:e.y,w:24,h:20}];if(e.modo!=='mirou'&&e.modo!=='ergue'||e.mt>6)return[];const q=TOCAS[e.toca];return[q.p?{x:q.p>0?q.x:q.x-30,y:q.y-13,w:30,h:26}:{x:q.x-20,y:q.y-30,w:40,h:30}]},
 // cada golpe a faz recolher um pouco antes; e quem abusa na hora do cuspe ganha um bote de troco
 apanha(e){if(e.modo==='estirada')e.mt+=12;else if(e.modo==='cuspe'){e.tapas+=forca().dano>1?1.6:1;if(e.tapas>=3){e.emenda=true;e.modo='desce';e.mt=0}}},
 metade(e){e.modo='desce';e.mt=0;e.brava=true},
 anda(e){
  const px=p.x+p.w/2,q=()=>TOCAS[e.toca],vai=m=>{e.modo=m;e.mt=0},dur=(a,b)=>e.dois?b:a,poe=(x,y)=>{e.x=x-13;e.y=y-10};
  // erguida em cima da toca, balançando
  const depe=(h,k)=>{e.altura=mistura(e.altura,h,k);const o=q();poe(o.x+Math.sin(e.ft*.07)*5*(e.altura/70),o.y-e.altura);if(Math.abs(px-o.x)>8)e.dir=px<o.x?-1:1};
  switch(e.modo){
  case'calma':break;
  case'desperta':if(e.mt%5===0)poeira(q().x+(Math.random()-.5)*20,q().y,3,0);tremor=Math.max(tremor,e.mt>16?2.4:1);if(e.mt>=(e.cena?64:32)){e.altura=0;cascas(q().x,q().y-6,14,2);tremor=9;vai('urra')}break;
  case'urra':depe(82,.13);if(e.mt===16){tremor=9;if(e.cena)letreiro('Dona Cascavel')}if(e.mt>=(e.cena?92:44)){if(estado==='cena')estado='jogo';e.cena=e.entrada=false;vai('desce')}break;
  case'desce':{if(e.mt===1){e.x0=e.x+13;e.y0=e.y+10}const u=suave(0,16,e.mt);poe(mistura(e.x0,q().x,u),mistura(e.y0,q().y+8,u));if(e.mt>=16){poeira(q().x,q().y,5,0);e.altura=0;e.espera=e.brava?44:e.emenda?8:dur(26,16)+Math.random()*14;vai('some')}break}
  // debaixo do chão: escolhe o golpe e o buraco. Na segunda metade ela treme dois buracos, mas o guizo só aparece no de verdade
  case'some':if(e.brava&&e.mt%4===0)tremor=Math.max(tremor,3);if(e.mt>=e.espera&&estado==='jogo'){if(e.brava)umaVez('falsa','Agora ela sacode dois buracos. O guizo só aparece no buraco de verdade.');e.brava=false;e.tapas=0;e.golpe=e.emenda?'bote':golpeDaCobra(e);e.toca=tocaBoa(e,px,e.golpe==='cuspe');e.falsa=-1;if(e.dois&&!e.emenda){const ls=[0,1,2,3,4].filter(i=>i!==e.toca&&longeDaToca(TOCAS[i],px)>30);e.falsa=ls[Math.random()*ls.length|0]}poe(q().x,q().y+6);vai('treme')}break;
  case'treme':for(const i of[e.toca,e.falsa])if(i>=0&&(e.mt+i*2)%6===0)poeira(TOCAS[i].x+TOCAS[i].p*6,TOCAS[i].y,2,TOCAS[i].p);
   if(e.mt>=(e.emenda?40:dur(54,45))){const c=q();if(e.golpe==='cuspe'){e.altura=0;cascas(c.x,c.y-4,8,1.4);vai('ergue')}
    else{e.dir=px<c.x?-1:1;tremor=Math.max(tremor,5);cascas(c.x,c.y-4,10,1.8);vai('mirou')}}break;
  // um instante com a cabeça de fora, já mirando: dá para ver para onde vem
  case'mirou':{const c=q();poe(c.x+(c.p?c.p*8:0),c.y-(c.p?0:mistura(0,16,suave(0,7,e.mt))));if(c.p)e.dir=c.p;else if(Math.abs(px-c.x)>6)e.dir=px<c.x?-1:1;
   // só trava a mira na hora de sair
   if(e.mt>=10){const al=c.p?206:158;e.ax=trava(trava(px+p.vx*3,c.x-al,c.x+al),ARENA.x0+16,ARENA.x1-16);e.ay=chaoEm(e.ax,c.p?c.y+60:c.y-10)-11;e.dir=e.ax<c.x?-1:1;e.ja=e.emenda;e.emenda=false;vai('bote')}break}
  case'bote':{const u=trava(e.mt/13,0,1),z=rumoDoBote(e,u*u*(3-2*u)*.4+u*.6);poe(z[0],z[1]);if(e.mt===13){tremor=9;poeira(e.ax,e.ay+11,8,0)}if(e.mt>=17){e.curta=e.dois&&!e.ja&&Math.random()<.55;vai('estirada')}break}
  case'estirada':if(e.mt>=(e.curta?26:dur(92,74))){e.emenda=e.curta;e.curta=false;vai('desce')}break;
  // veneno: sobe, incha o papo e cospe três gotas; cada uma vira poça
  case'ergue':depe(70,.16);if(e.mt>=dur(40,34))vai('cuspe');break;
  case'cuspe':{depe(66,.1);const n=dur(3,4);if(e.mt%13===1&&e.mt<n*13){const i=(e.mt-1)/13,x=e.x+13+e.dir*10,y=e.y+8,al=trava(px+[0,62,-62,122][i]*(px<ARENA.meio?1:-1),ARENA.x0+12,ARENA.x1-12),h=chaoEm(al,q().y-10)-y,vy=-4.2,n1=(4.2+Math.sqrt(17.64+.4*h))/.2;tralhas.push({k:'gota',x:x-4,y:y-4,w:8,h:8,vx:(al-x)/n1,vy,t:0,fere:1})}if(e.mt>=dur(92,84))vai('desce');break}
  // vencida: cai esticada, larga o guizo, some no buraco e reaparece enrolada, dormindo
  case'cai':if(e.mt===1){e.x0=e.x;e.y0=e.y}{const f=chaoEm(e.x+13,q().p?SALA.t.y*T+200:q().y-10)-20;e.y=mistura(e.y0,f,suave(0,18,e.mt)**2)}if(e.mt===54)portaFechada=false;if(e.mt>=84)vai('volta');break;
  case'volta':{if(e.mt===1){e.x0=e.x+13;e.y0=e.y+10}if(e.mt<=24){const u=suave(0,24,e.mt);poe(mistura(e.x0,q().x,u),mistura(e.y0,q().y+10,u))}else if(e.mt===40)Object.assign(e,e.def.nova(true));if(e.mt>=74){Object.assign(e,e.def.nova(true));vai('calma')}break}
  case'vence':if(e.mt<40)depe(60,.12);break;
  }
 }
});
