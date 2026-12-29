/* ---------- a quartinha de Bibiana: parado no chão, ele bebe um gole d'água e se cura. São três goles, e só a rede enche de novo ---------- */
const GOLES=3,DESCE=32,FIM_GOLE=48,RECUA=66; // o gole só conta quando a água desce. Antes disso, pancada ou outro botão interrompe, e nada se gasta
const golesTodos=()=>GOLES+(dons.has('jejum')?1:0); // promessa Jejum: um gole a mais
premios.push({id:'quartinha',...em('s',17.7*T,SALA.s.chao[17.7*T|0]-9)});
PREMIO.quartinha=()=>{p.goles=golesTodos();return'A quartinha que Bibiana deixava cheia na porta, para quem voltasse. Parado, {aperte curar}: ele bebe um gole e se cura. São três goles, e a rede enche de novo.'};
const temQuartinha=()=>peguei.has('quartinha');
/* cada gole cura duas mosquinhas, e mais um pouco quando ele já aguenta muito */
const valeGole=()=>(p.max>=14?4:p.max>=10?3:2)+(tem('xodo')&&p.hasTail?1:0);
/* descansou: quartinha cheia, e o rótulo Sete Anos vale outra vez */
function encheQuartinha(){p.goles=temQuartinha()?golesTodos():0;p.goleT=0;p.segurou=0}
function andaGole(){
 if(toques.h)p.bufG=9;else if(p.bufG>0)p.bufG--;for(const k of['semGoleT','novaT','gotaT'])if(p[k]>0)p[k]--;
 if(p.goleT>0){
  if(!p.onGround||p.knock>0||toques.j||toques.dash||toques.a||toques.f||toques.u){p.goleT=0;return}
  const t0=p.goleT;p.goleT+=tem('varanda')?1.5:1;p.vx*=.6;if(t0<13&&p.goleT>=13)som('gole');
  if(p.guizo)chocalha(t0);
  if(t0<DESCE&&p.goleT>=DESCE)bebeGole();else if(p.goleT>=FIM_GOLE)p.goleT=0;
  return}
 if(p.bufG&&(p.gr||p.caixa)){p.bufG=0;umaVez('gole-chao','Para beber água, só com os pés no chão.');return}
 if(!p.bufG||!p.onGround||p.knock>0||p.atk>0||p.magiaT>6)return; // apertou um tiquinho antes da hora: vale assim que der
 p.bufG=0;
 if(!temQuartinha()){msg('Sem água ele não se cura. A quartinha está na porta de casa, no Terreiro.',240);return}
 if(p.hp>=p.max){som('tinido');msg('A vida está cheia. Guarde a água.',170);return}
 if(!p.goles){p.semGoleT=36;som('tinido');msg('A quartinha secou. Deite numa rede para encher.',220);return}
 p.goleT=1;p.carga=0;
}
function bebeGole(){
 const n=Math.min(valeGole(),p.max-p.hp);p.goles--;p.gotaT=16;p.hp+=n;p.novas=n;p.novaT=26;som('refresca');faisca(p.x+5,p.y+7,14,['#d8f6ff','#54c4e4','#ffffff'],1.9);falhaPromessa('gole');
 if(par('sesta'))acendePalito(); // Varanda com Cochilo
 if(!p.goles)umaVez('gole-fim','Foi o último gole. A quartinha só enche na rede.');
}
/* com o guizo da cascavel, ele chocalha enquanto bebe: bicho pequeno recua. Chefe não tem medo de chocalho */
function chocalha(t0){
 if(t0<=1)som('guizo');
 for(const e of bichos)if(e.vivo&&!e.manso){const dx=e.x+e.w/2-p.x-5,dy=e.y+e.h/2-p.y-10,s=dx<0?-1:1;if(Math.hypot(dx,dy)>RECUA)continue;
  const x=trava(e.x+s*1.9,Math.min(e.x,e.a-8),Math.max(e.x,e.b+8-e.w));if(!firme(Math.floor((s>0?x+e.w:x)/T),Math.floor((e.y+e.h/2)/T)))e.x=x}
}
/* na primeira vez em que faltam duas mosquinhas, o jogo lembra da água */
function lembraDoGole(){if(p.goles>0&&p.hp<=p.max-2&&!p.goleT&&p.inv<=0&&p.onGround&&!p.rest&&!vistos.has('gole')&&!(msgT>110)&&!lutando())umaVez('gole','Levou pancada? Pare e {aperte curar}: ele bebe um gole d’água e se cura.')}
/* rótulo Sete Anos: uma vez por descanso, a pancada que derrubaria deixa uma mosquinha. Com Corisco do lado, o palito acende na hora */
function aguenta(){if(p.hp>0||p.segurou||!tem('seteanos'))return;p.segurou=1;p.hp=1;som('cura');faisca(p.x+5,p.y+6,18,['#ffd23a','#ff8a2a','#fff1c1'],2.4);if(par('relampago'))acendePalito();msg('O rótulo Sete Anos segurou a queda. Sobrou uma mosquinha.',260)}
