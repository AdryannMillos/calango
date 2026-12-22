/* ---------- teclado, toque e começo de tudo ---------- */
const TECLA={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'dn',KeyS:'dn',Space:'j',KeyZ:'j',KeyX:'a',KeyJ:'a',KeyC:'dash',KeyK:'dash',ShiftLeft:'dash',KeyV:'h',KeyL:'h',Enter:'u'};
let naVista=true;
const extras=typeof oficina==='undefined'?null:oficina; // só existe na página da oficina
const noBotao=e=>!!e.target.closest?.('#jogar,#denovo,.botoes');
const foraDoJogo=e=>!naVista||!!e.target.closest?.('.oficina,summary,a');
addEventListener('keydown',e=>{
 if(foraDoJogo(e)||e.ctrlKey||e.metaKey||e.altKey)return;
 if(estado==='titulo'){if((e.code==='Enter'||e.code==='Space')&&!noBotao(e)){e.preventDefault();comeca()}return}
 if(noBotao(e)&&(e.code==='Enter'||e.code==='Space'))return;
 if(e.code==='KeyM'){e.preventDefault();abreMapa();return}
 if(e.code==='Escape'){if(pausado)abreMapa();return}
 const k=TECLA[e.code];if(!k)return;e.preventDefault();if(!teclas[k])toques[k]=1;teclas[k]=1;
});
addEventListener('keyup',e=>{const k=TECLA[e.code];if(k)teclas[k]=0});
addEventListener('blur',()=>{for(const k in teclas)teclas[k]=0});
for(const b of document.querySelectorAll('#pad button')){
 const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();if(estado==='titulo'){comeca();return}if(k==='mapa'){abreMapa();return}if(!teclas[k])toques[k]=1;teclas[k]=1});
 for(const ev of['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>teclas[k]=0);
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
$('mapa').addEventListener('click',()=>pausado&&abreMapa());
$('fala').addEventListener('click',()=>estado==='fala'&&avancaFala());
cv.addEventListener('pointerdown',()=>cv.focus({preventScroll:true}));
$('cheia').addEventListener('click',()=>{const j=$('jogo'),d=document;if(d.fullscreenElement){d.exitFullscreen?.();return}try{const r=j.requestFullscreen?.();if(!r)throw 0;r.catch(()=>msg('Aqui o navegador não deixou abrir em tela cheia.'))}catch{msg('Aqui o navegador não deixou abrir em tela cheia.')}cv.focus({preventScroll:true})});
document.addEventListener('fullscreenchange',()=>{$('cheia').textContent=document.fullscreenElement?'Sair da tela cheia':'Tela cheia'});

function comeca(){
 if(estado!=='titulo')return;estado='jogo';$('abre').hidden=true;cv.focus({preventScroll:true});if(matchMedia('(pointer:coarse)').matches)$('jogo').scrollIntoView({block:'start',behavior:MOLE?'auto':'smooth'});calmo=true;folga=6;saudacao();
}
function saudacao(){
 msg(visitadas.size>1||temMapa?'Bem-vindo de volta.':'Converse com o sapo cordelista, ali do lado: chegue perto e aperte '+(TOQUE?'▲':'↑'),320);
}
$('jogar').addEventListener('click',comeca);
$('denovo').addEventListener('click',()=>{if(estado!=='titulo')return;comeca();zera();saudacao()});
/* atalhos do protótipo: põe o calango na porta de um chefe, com os poderes que ele já teria até ali.
   Quem já venceu pode lutar outra vez. Se perder, acorda na rede mais perto */
const PORTA={boi:{...em('o',566),lado:-1,rede:2,poderes:[]},rei:{...em('n',176,192),lado:1,rede:3,poderes:['garras','chifre']},cobra:{...em('t',150,208),lado:1,rede:4,poderes:['garras','chifre','penas']},onca:{...em('c',18),lado:-1,rede:5,poderes:['garras','chifre','penas','guizo']}};
let vaiT=0;
function vaiPro(id){
 clearTimeout(vaiT);if(pausado)abreMapa();if(estado==='titulo')comeca();
 while(estado==='fala')avancaFala();
 if(estado!=='jogo'){vaiT=setTimeout(()=>vaiPro(id),120);return} // no meio de uma cena (chefe acordando, fuga, prêmio), vai assim que ela acabar
 const d=PORTA[id];for(const k of d.poderes)p[k]=true;if(d.poderes.includes('garras'))peguei.add('garras');
 vencidas.delete(id);cp=d.rede;Object.assign(p,{rest:false,vx:0,vy:0,atk:0,dashT:0,healT:0,knock:0,inv:0,face:d.lado,hp:p.max});
 p.x=d.x-p.w/2;p.y=d.y-p.h;p.safe={x:p.x,y:p.y};limpaToques();entraSala(SALA[d.sala]);bichos=[]; // quem veio pelo atalho veio pelo chefe: os bichos da porta voltam na próxima vez
 msg(CHEFES[id].nome+(d.lado>0?', logo à direita.':', logo à esquerda.')+' Se perder, você acorda numa rede aqui perto.',360);cv.focus({preventScroll:true});
 if(TOQUE)$('jogo').scrollIntoView({block:'start',behavior:MOLE?'auto':'smooth'});
}
for(const b of document.querySelectorAll('[data-chefe]'))b.addEventListener('click',()=>vaiPro(b.dataset.chefe));

/* ---------- progresso: fica guardado no próprio aparelho, para continuar outro dia ---------- */
const GAVETA='calango-progresso';
const progresso=()=>({v:6,max:p.max,poderes:Object.keys(PODERES).filter(k=>p[k]),vencidas:[...vencidas],peguei:[...peguei],comprados:[...comprados],quebradas:[...quebradas],tampas:['s','c'].filter(k=>tampas[k].aberta),money:p.money,hasTail:p.hasTail,folheto:temMapa,traje,arma,cp,visited:[...visitadas],gold:[...ouroPego],tail:cauda&&{x:cauda.x,y:cauda.y,money:cauda.money}});
/* em página que não deixa guardar nada, o jogo segue sem isso */
function guardaJogo(){if(p&&estado!=='titulo')try{localStorage.setItem(GAVETA,JSON.stringify(progresso()))}catch{}}
function leJogo(){try{const d=JSON.parse(localStorage.getItem(GAVETA)||'null');return d&&d.v===6?d:null}catch{return null}}
/* devolve ao mundo o que estava guardado. O protótipo 6 tinha só cinco salas: aproveita o que ainda serve */
function repoe(d){
 if(!(d.v>=6)){
  const g=d.garras?['garras']:[];d={...d,poderes:g,peguei:[...g,...(d.max===6?['ticao']:[])],vencidas:d.onca?['onca']:[],tampas:d.tampa?['s']:[],gold:d.v>=4?d.gold:[],tail:d.tail&&(d.v>=5?d.tail:{...em('l',560,260),money:d.tail.money})};
 }
 const poe=(c,l,vale=()=>true)=>{if(Array.isArray(l))for(const k of l)if(vale(k))c.add(k)};
 poe(vencidas,d.vencidas,k=>CHEFES[k]);poe(peguei,d.peguei,k=>PREMIO[k]);poe(comprados,d.comprados,k=>VENDAS[k]);poe(quebradas,d.quebradas,k=>Object.values(RACHA).includes(k));poe(visitadas,d.visited,k=>SALA[k]);poe(ouroPego,d.gold,k=>typeof k==='string');
 if(Array.isArray(d.poderes))for(const k of d.poderes)if(PODERES[k])p[k]=true;
 if(Array.isArray(d.tampas))for(const k of d.tampas)if(tampas[k])tampas[k].aberta=true;
 if(typeof d.max==='number')p.max=p.hp=trava(d.max|0,5,8);if(typeof d.money==='number')p.money=Math.max(0,d.money|0);if(d.hasTail===false)p.hasTail=false;if(d.folheto)temMapa=true;
 if(TRAJES[d.traje])traje=d.traje;if(ARMAS[d.arma])arma=d.arma;
 if(d.tail&&typeof d.tail.x==='number')cauda={x:d.tail.x,y:d.tail.y,w:14,h:4,vx:0,vy:0,money:Math.max(0,d.tail.money|0),t:0,onGround:false};
}
/* começar de novo: tudo como no primeiro dia */
function zera(){
 for(const c of[vencidas,peguei,comprados,quebradas,visitadas,ouroPego,vistos])c.clear();for(const k in lutas)delete lutas[k];for(const q of[tampas.s,tampas.c]){q.aberta=false;q.t=0}
 temMapa=false;npcI=0;cauda=null;cp=0;traje='cangaceiro';arma='fosforo';p=novoCalango();ouro=listaOuro();faiscas=[];entraSala(SALA.s,true);escuro=0;vis.pose=null;p.rest=true;p.x=redes[0].x-p.w/2;chaveHud='';
 try{localStorage.removeItem(GAVETA)}catch{}
}

let ult=0,acc=0,guardado=0;
addEventListener('pagehide',guardaJogo);document.addEventListener('visibilitychange',()=>document.hidden&&guardaJogo());
function laco(ts){
 requestAnimationFrame(laco);
 extras?.quadro();
 if(!naVista||document.hidden){ult=0;return}
 const dt=Math.min(100,ts-(ult||ts));ult=ts;acc+=dt;let n=0;
 while(acc>=1000/60&&n<5){passo();acc-=1000/60;n++;if(msgT>0&&!pausado&&--msgT===0)$('msg').classList.remove('on');if(conv&&conv.n<conv.linhas[conv.i].length){conv.n+=.9;$('texto').textContent=conv.linhas[conv.i].slice(0,conv.n|0)}}
 if(n===5)acc=0;
 if(estado==='jogo'&&ts-guardado>5000){guardado=ts;guardaJogo()}
 if(estado==='espera'&&cena[cur.id]){estado=antesEspera;calmo=estado!=='titulo';folga=calmo?6:30;$('carrega').classList.remove('on');escuro=1;ult=0}
 if(!pausado){desenha(Math.min(1,acc*.06));hud()}
}
const barra=v=>$('carrega').style.setProperty('--p',(v*100).toFixed(1)+'%');
async function boot(d){
 const salvo=leJogo();d=d&&(d.v||d.money!==undefined)?d:salvo||{};const pequeno=matchMedia('(pointer:coarse)').matches||innerWidth<700||(navigator.deviceMemory||8)<4;
 E=pequeno?2:3;guarda=pequeno?6:12;cv.width=VW*E;cv.height=VH*E;ctx.fillStyle='#0d0808';ctx.fillRect(0,0,cv.width,cv.height);barra(.02);await pausa();
 cp=trava(d.cp|0,0,redes.length-1);const inicio=redes[cp].sala,resto=porPerto(inicio).slice(1,guarda),letras=['s'];
 // o ajudante já vai pintando as salas vizinhas enquanto esta página cuida do calango e da capa
 chamaAjuda();ajuda?.postMessage({ordem:resto.filter(id=>!letras.includes(id))});
 // sem internet as letras não vêm, e o jogo segue com as do aparelho
 await Promise.race([Promise.all(['800 12px "Work Sans"','600 12px "Work Sans"','400 20px Rye'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
 fazLetras();ajuda?.postMessage({letras:Object.values(LETRAS).map(({c,...l})=>({...l,im:c.getContext('2d').getImageData(0,0,c.width,c.height)})),ordem:resto.filter(id=>!cena[id])});
 for(const[f,v]of[[preparaRuidos,.12],[preparaMateriais,.14],[pintaCabeca,.2],[pintaChapeus,.27],[pintaResto,.36],[pintaBichos,.4],[pintaNovos,.43],[pintaOnca,.45],[pintaBoi,.47],[pintaRei,.49],[pintaCobra,.51],[fazIcones,.53]]){f();barra(v);await pausa()}
 aoPintar=(id,v)=>{
  if(id===inicio&&!p)barra(.53+v*.47);if(estado==='espera'&&id===cur?.id)barra(v);
  if(v===1&&p)extras?.pintou(id);
 };
 await pintaUma(inicio);
 p=novoCalango();repoe(d);
 ouro=listaOuro();entraSala(SALA[inicio],true);escuro=0;vis.pose=null;p.rest=true;p.x=redes[cp].x-p.w/2;
 if(d===salvo){$('jogar').textContent='Continuar';$('denovo').hidden=false}
 // os primeiros quadros são os mais pesados (a placa de vídeo termina a pintura): acontecem ainda atrás do fósforo aceso.
 // (um fio transparente, porque o navegador não desenha o que está todo coberto). Os primeiros passam depressa e só
 // depois a fila aperta: a capa abre com dez quadros ligeiros seguidos, ou em dois segundos e meio
 $('carrega').style.opacity=.99;
 for(let ini=performance.now(),u=ini,bons=0;bons<10&&u-ini<2500;){
  desenha(1);await Promise.race([new Promise(requestAnimationFrame),new Promise(r=>setTimeout(r,900))]);
  const a=performance.now();bons=a-u<40?bons+1:0;u=a;
 }
 $('carrega').style.opacity='';$('carrega').classList.remove('on');$('abre').hidden=false;$('hud').classList.add('on');
 new IntersectionObserver(e=>{naVista=e[e.length-1].isIntersecting;calmo=naVista&&estado!=='titulo'&&estado!=='espera';folga=calmo?6:30;if(!naVista)for(const k in teclas)teclas[k]=0},{threshold:.15}).observe($('jogo'));
 extras?.monta();requestAnimationFrame(laco);
 // sem ajudante, as salas vizinhas vão sendo pintadas enquanto a pessoa olha a capa
 pintaFila();
}
const vivo=window.claude?.hot;
vivo?.snapshot?.(()=>p?progresso():(vivo?.data??{}));
vivo?.ready?vivo.ready(boot):boot(vivo?.data??{});
