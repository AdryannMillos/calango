/* ---------- Boi de Barro, na Olaria: o primeiro chefe, forte e teimoso ---------- */
/* os primeiros golpes são sempre os mesmos, para dar tempo de aprender; depois, conforme a distância */
function golpeDoBoi(e,ab){
 let k=e.roteiro.shift();
 if(!k){const ls=(ab<78?['empina','empina','raspa']:['raspa','raspa','empina']).filter(q=>!(q===e.ult&&e.rep>=2));k=ls[Math.random()*ls.length|0]}
 e.rep=k===e.ult?e.rep+1:1;e.ult=k;return k;
}
/* pote que despenca da prateleira do teto: treme, solta pó e cai */
const caiPote=(x,avisa)=>tralhas.push({k:'pote',x:trava(x,ARENA.x0+12,ARENA.x1-12)-7,y:ARENA.alto,w:14,h:15,vx:0,vy:0,t:0,avisa,q:Math.random()*3|0});
inscreve({
 id:'boi',nome:'Boi de Barro',sala:'o',vida:20,tostoes:14,espera:'estatua',roteiro:['raspa','empina','raspa'],
 arena:arenaDe('o',8,30,{portas:[120,488],alto:SALA.o.y*T+44}),
 fora:[em('o',56),em('o',566)],
 dicas:['Quando ele risca o chão, vem marrada: pule por cima. O chifre prende na parede, e aí é a sua vez.','Quando ele empina, vem pisão: pule a onda que corre no chão.'],
 quieta:new Set(['estatua','calma','cai','volta','vence']),
 mansa:new Set(['desperta','urra','preso','solta','cansa']),
 longe:new Set(['estatua','calma','desperta','cai','volta','vence']),
 nova:v=>({w:58,h:36,x:ARENA.meio-29-(v?58:0),y:SALA.o.y*T+SALA.o.chao[304]-36,dir:v||p.x+5>ARENA.meio?1:-1}),
 perto:px=>px>ARENA.x0+26&&px<ARENA.x1-84,
 lasca:(x,y,n,v)=>cacos(x,y,n,v),
 caixa:e=>{const c=e.x+e.w/2+e.dir*3;return{x:c-36,y:e.y+e.h-46,w:72,h:46}},
 // parado, avisando, ele não machuca: dá para bater e sair. O que machuca é a marrada, o pisão e trombar nele andando
 perigo(e){if(e.modo==='raspa'||e.modo==='empina'||e.modo==='freia'||e.modo==='ronda'&&e.mt<30)return[];const c=e.x+e.w/2,pe=e.y+e.h;if(e.modo==='chifra')return e.atinge?[e.atinge,{x:c-38,y:pe-34,w:76,h:32}]:[];const v=e.modo==='corre',o=[v?{x:c-27+e.dir*5,y:pe-32,w:54,h:29}:{x:c-24,y:pe-32,w:48,h:29}];if(e.atinge)o.push(e.atinge);return o},
 // firme no chão ele não aceita desaforo: quem fica batendo sem esperar a vez leva uma chifrada
 apanha(e){if(e.modo==='ronda')e.espera-=14;if(!e.def.duro.has(e.modo)||e.modo==='chifra')return;e.raiva=(e.raiva||0)+(forca().dano>1?1.7:1);if(e.raiva>=(e.dois?2:3)){e.raiva=0;e.vx=0;e.modo='chifra';e.mt=0}},
 dizDuro:'De pé e firme, o barro mal racha. Espere ele prender o chifre ou cansar.',
 duro:new Set(['ronda','raspa','empina','freia','corre','chifra']),
 metade(e){e.vx=0;e.modo='urra';e.mt=0},
 anda(e){
  if(e.raiva>0&&e.ft%50===0)e.raiva--;
  const cx=e.x+e.w/2,pe=()=>e.y+e.h,px=p.x+p.w/2,dx=px-cx,ab=Math.abs(dx),lado=dx<0?-1:1,vai=m=>{e.modo=m;e.mt=0},dur=(a,b)=>e.dois?b:a,chao=()=>mover(e,.45,9);
  switch(e.modo){
  case'calma':break;
  // a estátua treme, racha e bufa
  case'desperta':{const n=e.cena?74:38;if(e.mt%4===0)cacos(cx+(Math.random()-.5)*56,pe()-10-Math.random()*36,2,.6);if(e.mt>n*.3)tremor=Math.max(tremor,2.2);if(e.mt>=n){e.dir=lado;tremor=8;cacos(cx,pe()-26,20,2);vai('urra')}break}
  case'urra':e.vx=0;chao();if(e.mt===12){tremor=9;if(e.cena)letreiro('Boi de Barro')}if(e.mt>=(e.cena?86:e.dois?44:32)){if(estado==='cena')estado='jogo';e.cena=e.entrada=false;e.espera=24;vai('ronda')}break;
  case'ronda':{if(ab>14)e.dir=lado;const v=ab>104?.95:ab<54?-.55:0;e.vx=mistura(e.vx,v*e.dir,.1);e.fase+=e.vx*e.dir*.17;chao();if(e.mt>=e.espera&&e.onGround&&estado==='jogo'){e.vx=0;e.volta1=false;vai(golpeDoBoi(e,ab))}break}
  // marrada: risca o chão, dispara e só para na parede, com o chifre preso
  case'raspa':e.vx=0;if(e.mt<12)e.dir=lado;chao();if(e.mt%7===0)poeira(cx+e.dir*20,pe(),2,-e.dir);if(e.mt>=(e.volta1?30:dur(50,42)))vai('corre');break;
  case'corre':{e.vx=mistura(e.vx,e.dir*dur(4.5,5),.15);e.fase+=Math.abs(e.vx)*.075;chao();if(e.mt%4===0)poeira(cx-e.dir*24,pe(),2,-e.dir);
   // na segunda metade ele aprende a frear e voltar, uma vez só
   if(e.dois&&!e.volta1&&(px-cx)*e.dir<-56&&e.mt>8&&e.sorte<.5){e.volta1=true;vai('freia');break}
   if(e.wall){e.vx=0;tremor=12;const w=e.wall>0?ARENA.x1:ARENA.x0;faisca(w-e.wall*2,pe()-24,12,['#fff3c4','#ffb066'],3);cacos(w-e.wall*4,pe()-26,14,2.4);if(e.dois){caiPote(px,34);caiPote(ARENA.meio+(Math.random()-.5)*190,48)}vai('preso')}break}
  case'freia':e.vx*=.86;chao();if(e.mt%3===0)poeira(cx+e.dir*22,pe(),2,e.dir);if(e.mt>=18){e.dir=lado;vai('raspa')}break;
  case'preso':e.vx=0;chao();if(e.mt%22===0)cacos(cx+e.dir*34,pe()-26,2,1);if(e.mt>=dur(112,90)){poeira(cx+e.dir*30,pe()-20,4,-e.dir);vai('solta')}break;
  case'solta':e.vx=e.mt<14?-e.dir*1.7:0;e.fase-=.12;chao();if(e.mt>=26){e.espera=dur(30,20)+Math.random()*16;vai('ronda')}break;
  // pisão: empina, desce com tudo, e a onda corre pelo chão para os dois lados
  case'empina':e.vx=0;if(e.mt<12)e.dir=lado;chao();if(e.mt>=dur(42,36)){
    vai('pisa');tremor=11;poeira(cx+e.dir*24,pe(),9,0);cacos(cx+e.dir*24,pe()-4,8,1.6);
    // a onda corre para a frente; na segunda metade vem outra para trás, um pouco depois
    for(const d of e.dois?[1,-1]:[1])tralhas.push({k:'onda',x:cx+e.dir*(18+d*12)-8,y:pe()-13,w:16,h:13,vx:e.dir*d*dur(3,3.3),vy:0,t:0,espera:d>0?0:18,fere:d>0});
    if(e.dois){caiPote(px,46);caiPote(px+(px<ARENA.meio?1:-1)*(58+Math.random()*50),60)}}break;
  case'pisa':e.vx=0;chao();if(e.mt<=5)e.atinge={x:e.dir>0?cx+4:cx-46,y:pe()-36,w:42,h:36};if(e.mt>=12)vai('cansa');break;
  // chifrada curta: baixa a cabeça, o olho acende, e ele joga os chifres para cima. Quem recua escapa e ganha uma brecha
  case'chifra':{const n=dur(44,40);if(e.mt<n-18&&ab>6)e.dir=lado;if(e.mt===2)faisca(cx+e.dir*34,pe()-34,6,['#fff6c0','#ffb52e'],1.4);e.vx=e.mt>=n-3&&e.mt<n+6?e.dir*3.6:0;chao();if(e.mt>=n&&e.mt<=n+6)e.atinge={x:e.dir>0?cx-10:cx-48,y:pe()-50,w:58,h:48};if(e.mt===n)poeira(cx+e.dir*30,pe(),6,e.dir);if(e.mt>=n+12){vai('cansa');e.mt=p.knock>0||p.inv>40?28:18}break}
  case'cansa':e.vx=0;chao();if(e.mt>=dur(44,34)){e.espera=dur(28,18)+Math.random()*16;vai('ronda')}break;
  // vencido: ajoelha, respira e volta devagar para o lugar dele
  case'cai':e.vx*=.8;chao();if(e.mt%6===0)cacos(cx+(Math.random()-.5)*50,pe()-Math.random()*30,2,.7);if(e.mt===54)portaFechada=false;if(e.mt>=88){e.dir=ARENA.meio-58>cx?1:-1;vai('volta')}break;
  case'volta':{const a=ARENA.meio-58-cx;if(Math.abs(a)<1.4){e.x+=a;e.vx=0;e.dir=1;vai('calma')}else{e.dir=a>0?1:-1;e.vx=e.dir*1.25;e.fase+=.2;chao();if(e.wall)e.x+=a>0?2:-2}break}
  case'vence':e.vx=0;chao();break;
  }
  if(e.modo==='raspa'&&e.mt===1)e.sorte=Math.random();
 }
});
