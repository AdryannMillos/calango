/* ---------- a luta com a Onça-Pintada, no Salão das pinturas ---------- */
const ARENA={x0:SALA.p.x*T+15*T,x1:SALA.p.x*T+37*T,meio:SALA.p.x*T+26*T,parede:SALA.p.y*T+198}; // "parede": altura das patas dela quando está pintada
const VIDA_ONCA=22;
let fera=null,feraVencida=false,lutas=0,portaT=0,levaCauda=false;
const premio={x:ARENA.meio,y:SALA.p.y*T+SALA.p.chao[416]-15};
const temPremio=()=>feraVencida&&p.max===5&&cur.id==='p'&&!!fera&&fera.modo==='calma';
/* estados em que ela não machuca: pintada, chegando, descansando ou zonza */
const MANSA=new Set(['parede','calma','desperta','urra','aterra','cansa','tonta','some','corrida','mira','cai','volta','vence']);
/* estados em que o golpe não pega nela */
const LONGE=new Set(['parede','calma','desperta','corrida','mira','cai','volta','vence']);
const lutando=()=>!!fera&&cur.id==='p'&&!['parede','calma','cai','volta','vence'].includes(fera.modo);

function novaFera(){fera={w:56,h:30,x:ARENA.meio-28,y:ARENA.parede-30,vx:0,vy:0,dir:feraVencida?1:-1,hp:VIDA_ONCA,max:VIDA_ONCA,modo:feraVencida?'calma':'parede',mt:0,ft:0,fase:.8,plana:1,brilho:0,onGround:false,wall:0,desce:99,ult:'',rep:0,n:0,dois:false,cena:false,entrada:false,espera:0,roteiro:['agacha','raspa','ergue'],atinge:null,pose:null}}
function comecaLuta(){
 const e=fera;lutas++;e.modo='desperta';e.mt=0;e.cena=lutas===1;e.entrada=true;portaFechada=true;tremor=6;p.face=e.x+e.w/2>p.x+p.w/2?1:-1;
 for(const x of[232,600])poeira(SALA.p.x*T+x,SALA.p.y*T+SALA.p.chao[x],8,0);
 if(e.cena){estado='cena';p.vx=0;p.atk=0;p.healT=0;p.dashT=0}
 else if(lutas===2)msg('Quando ela risca o chão com a pata, pule: ela bate a cara na parede e fica zonza.',420);
 else if(lutas===3)msg('Quando ela se agacha, vem bote: corra por baixo dela.',360);
}
/* onde o golpe do calango acerta */
const caixaFera=()=>{const e=fera,c=e.x+e.w/2+e.dir*5;return{x:c-36,y:e.y+e.h-46,w:72,h:46}};
const podeBater=()=>!!fera&&cur.id==='p'&&fera.plana<.5&&!LONGE.has(fera.modo)&&!fera.entrada;
/* o que machuca nela neste instante */
function perigoFera(){
 const e=fera;if(!e||cur.id!=='p'||e.plana>.5||MANSA.has(e.modo)||e.entrada)return[];
 const c=e.x+e.w/2,pe=e.y+e.h,bravo=e.modo==='salta'||e.modo==='corre'||e.modo==='sai',l=bravo?27:20,o=[{x:c-l+e.dir*(bravo?5:2),y:pe-31,w:l*2,h:bravo?27:26}];if(e.atinge)o.push(e.atinge);return o;
}
function acertaFera(){
 const e=fera,a=forca(),cx=e.x+e.w/2;e.hp-=a.dano;e.brilho=9;congela=a.dano>1?6:4;tremor=Math.max(tremor,a.dano>1?5:3);
 const gx=trava(p.x+p.w/2+(p.golpeDir==='s'?p.face*18:0),cx-30,cx+30),gy=trava(p.y+(p.golpeDir==='d'?24:p.golpeDir==='u'?-10:8),e.y-8,e.y+e.h-4);
 faisca(gx,gy,9,['#fff3c4','#ffc93c','#ff8a2a'],3);cascas(gx,gy,7,1.6);
 if(e.hp<=0)return vence();
 // apanhou rondando: perde a paciência e responde logo
 if(e.modo==='ronda')e.espera-=16;
 // metade da vida: ela ruge e volta para a pedra
 if(!e.dois&&e.hp<=e.max/2){e.dois=true;e.n=9;e.vx=0;e.modo='urra';e.mt=0}
}
function vence(){
 const e=fera,cx=e.x+e.w/2;feraVencida=true;e.hp=0;e.modo='cai';e.mt=0;e.vx=0;congela=16;tremor=12;msgT=1;
 faisca(cx,e.y+8,26,['#fff3c4','#ffc93c','#ff8a2a'],4);cascas(cx,e.y+10,34,3);
 for(let i=0;i<20;i++)moedas.push({x:cx,y:e.y+4,w:5,h:5,vx:(Math.random()-.5)*5.4,vy:-2.4-Math.random()*3.4,t:-i,onGround:false});
}
/* escolhe o próximo golpe pela distância; os três primeiros são sempre os mesmos, para dar tempo de aprender */
function escolheGolpe(e,dx,alto){
 const ab=Math.abs(dx),pista=dx>0?ARENA.x1-e.x-e.w:e.x-ARENA.x0;
 if(e.dois&&e.n>=2){e.n=0;return'some'}
 const cabe=k=>k==='ergue'?ab<68&&alto<40:k==='raspa'?pista>130&&alto<76:true;
 while(e.roteiro.length){const k=e.roteiro.shift();if(cabe(k)){e.n++;e.ult=k;e.rep=1;return k}}
 const ls=['agacha',...(ab>60?['agacha']:[]),...(cabe('ergue')?['ergue','ergue']:[]),...(cabe('raspa')?ab>100?['raspa','raspa']:['raspa']:[])].filter((k,_,l)=>!(k===e.ult&&e.rep>=2&&l.some(q=>q!==k)));
 const k=ls[Math.random()*ls.length|0];e.rep=k===e.ult?e.rep+1:1;e.ult=k;e.n++;return k;
}
function andaFera(){
 portaT=trava(portaT+(portaFechada?.1:-.045),0,1);
 const e=fera;if(!e||cur.id!=='p')return;
 e.ft++;e.mt++;if(e.brilho>0)e.brilho--;e.atinge=null;
 const cx=e.x+e.w/2,pe=()=>e.y+e.h,px=p.x+p.w/2,dx=px-cx,ab=Math.abs(dx),lado=dx<0?-1:1,alto=chaoEm(px,p.y+10)-p.y-p.h,vai=m=>{e.modo=m;e.mt=0},dur=(a,b)=>e.dois?b:a,chao=()=>mover(e,.42,9);
 const pousa=()=>{e.vx*=.3;tremor=Math.max(tremor,7);poeira(cx-18,pe(),6,-1);poeira(cx+18,pe(),6,1);cascas(cx,pe()-4,8,1.4)};
 switch(e.modo){
 case'parede':if(estado==='jogo'&&!p.rest&&Math.abs(px-ARENA.meio)<(p.onGround?66:26))comecaLuta();break; // nem pulando dá para passar de fininho
 case'calma':break;
 case'desperta':{const n=e.cena?78:42;if(e.mt%4===0)cascas(cx+(Math.random()-.5)*64,pe()-Math.random()*40,2,.5);if(e.mt>n*.35)tremor=Math.max(tremor,2.4);
  // salta da parede para o lado que tem mais espaço
  if(e.mt>=n){const d=px<ARENA.meio?1:-1,a=trava(px+d*122,ARENA.x0+42,ARENA.x1-42);e.dir=a>cx?1:-1;e.vx=(a-cx)/30;e.vy=-4.6;e.onGround=false;tremor=7;cascas(cx,pe()-22,30,2.2);vai('sai')}break}
 case'sai':e.plana=Math.max(0,e.plana-.1);chao();if(e.mt>4&&e.onGround){pousa();if(e.entrada){e.dir=lado;vai('urra')}else vai('aterra')}break;
 case'urra':e.vx=0;chao();if(e.mt===12){tremor=10;if(e.cena)letreiro('Onça-Pintada')}
  if(e.mt>=(e.cena?88:e.dois?46:34)){if(estado==='cena')estado='jogo';e.cena=e.entrada=false;e.espera=22;vai('ronda')}break;
 case'ronda':{if(ab>12)e.dir=lado;const v=ab>98?1.2:ab<50?-.8:0;e.vx=mistura(e.vx,v*e.dir,.12);e.fase+=e.vx*e.dir*.21;chao();if(e.mt>=e.espera&&e.onGround&&estado==='jogo'){e.vx=0;vai(escolheGolpe(e,dx,alto))}break}
 // bote: agacha, mira e salta em arco; dá para correr por baixo
 case'agacha':e.vx=0;if(e.mt<dur(30,24)&&ab>8)e.dir=lado;chao();
  if(e.mt>=dur(40,33)){const a=trava(px+p.vx*6,ARENA.x0+34,ARENA.x1-34),H=trava(alto+24,72,128);e.vy=-Math.sqrt(2*.42*H);const n=-2*e.vy/.42;e.vx=trava((a-cx)/n,-6.2,6.2);if(Math.abs(e.vx)>.4)e.dir=e.vx<0?-1:1;e.onGround=false;poeira(cx,pe(),8,-e.dir);vai('salta')}break;
 case'salta':{const vx=e.vx;chao();if(!e.wall)e.vx=vx;if(e.mt>4&&e.onGround){pousa();vai('aterra')}break}
 case'aterra':e.vx*=.7;chao();if(e.mt>=dur(46,38)){e.espera=dur(26,18)+Math.random()*18;vai('ronda')}break;
 // patada: ergue a pata, avisa e varre a frente
 case'ergue':e.vx=0;if(e.mt<8)e.dir=lado;chao();if(e.mt>=dur(36,31))vai('patada');break;
 case'patada':e.vx=e.mt<8?e.dir*2.2:e.vx*.6;chao();if(e.mt<=7)e.atinge={x:e.dir>0?cx+8:cx-54,y:pe()-38,w:46,h:36};if(e.mt>=16)vai('cansa');break;
 case'cansa':e.vx=0;chao();if(e.mt>=dur(36,30)){e.espera=dur(26,18)+Math.random()*16;vai('ronda')}break;
 // carreira: risca o chão, dispara e só para na parede
 case'raspa':e.vx=0;if(e.mt<10)e.dir=lado;chao();if(e.mt%6===0)poeira(cx+e.dir*18,pe(),2,-e.dir);if(e.mt>=dur(42,35))vai('corre');break;
 case'corre':e.vx=mistura(e.vx,e.dir*5.6,.16);e.fase+=Math.abs(e.vx)*.066;{const v=e.vx;chao();if(e.mt%4===0)poeira(cx-e.dir*22,pe(),2,-e.dir);if(e.wall){e.vx=-e.dir*2;tremor=12;faisca(cx+e.dir*34,pe()-26,14,['#e2d6b8','#9d9079','#fff3c4'],3);cascas(cx+e.dir*30,pe()-28,16,2.4);umaVez('zonza','Bateu a cara na parede! Agora é a hora de bater nela.');vai('tonta')}else{e.vx=v;if(e.mt>120)vai('aterra')}}break;
 case'tonta':e.vx*=.9;chao();if(e.mt>=dur(100,82)){e.espera=dur(24,16)+Math.random()*12;vai('ronda')}break;
 // segunda metade: volta a ser pintura, corre pela parede e salta de lá
 case'some':if(e.mt===1){e.y0=e.y;e.vx=e.dir*2;poeira(cx,pe(),8,0);umaVez('tinta','Na parede ela é só tinta: golpe não pega. Quando o olho acender, corra!')}e.y=mistura(e.y0,ARENA.parede-e.h,suave(0,24,e.mt));e.x=trava(e.x+e.vx,ARENA.x0+12,ARENA.x1-12-e.w);e.plana=Math.min(1,e.plana+(e.mt>8?.08:0));if(e.mt===14)cascas(cx,pe()-20,18,1.6);if(e.mt>=26){e.espera=70+Math.random()*34;vai('corrida')}break;
 case'corrida':e.vx=mistura(e.vx,lado*4.7,.055);e.x=trava(e.x+e.vx,ARENA.x0+12,ARENA.x1-12-e.w);if(Math.abs(e.vx)>.5)e.dir=e.vx<0?-1:1;e.fase+=Math.abs(e.vx)*.066;if(e.mt%5===0)cascas(cx-e.dir*20,pe()-4,1,.4);
  if((e.mt>=e.espera&&ab>40&&ab<150)||e.mt>e.espera+70){e.vx=0;e.dir=lado;vai('mira')}break;
 case'mira':if(e.mt<20&&ab>8)e.dir=lado;if(e.mt>=36){const a=trava(px+p.vx*5,ARENA.x0+34,ARENA.x1-34);e.vy=-3.4;e.vx=trava((a-cx)/26,-5.8,5.8);if(Math.abs(e.vx)>.4)e.dir=e.vx<0?-1:1;e.onGround=false;tremor=5;cascas(cx,pe()-22,24,2);vai('sai')}break;
 // vencida: baixa a cabeça, volta para o meio da parede e adormece ali
 case'cai':chao();if(e.mt%5===0)cascas(cx+(Math.random()-.5)*50,pe()-Math.random()*26,2,.7);if(e.mt===54)portaFechada=false;if(e.mt>=84){e.x0=e.x;e.y0=e.y;e.dir=ARENA.meio>cx?1:-1;vai('volta')}break;
 case'volta':{const u=suave(0,44,e.mt);e.x=mistura(e.x0,ARENA.meio-e.w/2,u);e.y=mistura(e.y0,ARENA.parede-e.h,u)-Math.sin(u*Math.PI)*16;e.plana=suave(16,40,e.mt);if(e.mt%3===0)cascas(cx,pe()-20,2,1);if(e.mt>=46){e.plana=1;e.dir=1;vai('calma');cascas(cx,pe()-20,20,1.6)}break}
 case'vence':chao();break; // o calango fugiu: ela só ruge
 }
}
/* perdeu para a onça: os dentes de pedra se abrem, e a cauda dele vai parar do lado de fora */
function fogeDaFera(){if(!lutando())return false;portaFechada=false;fera.modo='vence';fera.mt=0;fera.vx=0;fera.plana=0;levaCauda=true;return true}
function devolveCauda(){if(!levaCauda)return;levaCauda=false;if(!cauda)return;const q=em('p',150);cauda.x=q.x-7;cauda.y=q.y-8;cauda.vx=0;cauda.vy=0;msg('A onça jogou a tua cauda pra fora do salão dela. Dá para pegar antes de lutar de novo.',460)}
