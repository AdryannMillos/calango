/* ---------- teclado, toque e começo de tudo ---------- */
const TECLA={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'dn',KeyS:'dn',Space:'j',KeyZ:'j',KeyX:'a',KeyJ:'a',KeyC:'dash',KeyK:'dash',ShiftLeft:'dash',KeyV:'h',KeyL:'h',KeyF:'f',KeyE:'f',Enter:'u'};
let naVista=true;
const extras=typeof oficina==='undefined'?null:oficina; // só existe na página da oficina
const noBotao=e=>!!e.target.closest?.('#jogar,#denovo,#cheia,#calado,.botoes');
const seguras=new Set(); // teclas que continuam apertadas: mapa e caderno só mudam no toque, nunca por segurar
const foraDoJogo=e=>!naVista||!!e.target.closest?.('.oficina,summary,a');
addEventListener('keydown',e=>{
 if(foraDoJogo(e)||e.ctrlKey||e.metaKey||e.altKey)return;
 const segurando=e.repeat||seguras.has(e.code);seguras.add(e.code);
 if(!noControle||!TECLA[e.code]&&!/^(Key[MI]|Escape)$/.test(e.code))return desceTecla(e,segurando);
 // há programas que repetem o controle em forma de tecla. Espera um instantinho: se o controle se mexeu junto, a tecla é só eco
 e.preventDefault();setTimeout(()=>{if(performance.now()-CTRL.uso<130)return;const solta=!seguras.has(e.code),b=/^(Enter|Space)$/.test(e.code)&&e.target.closest?.('button,summary,[type=checkbox]');if(b&&!segurando)b.click();trocaModo(false);if(b)return;desceTecla(e,segurando);if(solta&&TECLA[e.code])teclas[TECLA[e.code]]=0},36);
});
function desceTecla(e,segurando){
 acordaSom();tiraDisco();
 if(filme){if(teclaFilme(e,segurando))e.preventDefault();return}
 if(pausado){if(segurando&&!/^Arrow|^Key[WASD]$/.test(e.code)&&e.code!=='Tab'){if(/^Key[MI]$|Escape/.test(e.code))e.preventDefault();return}if(teclaCaderno(e))e.preventDefault();return}
 if(conv?.escolhe){const k=e.code;if(k==='ArrowUp'||k==='KeyW'){e.preventDefault();marcaOpcao(conv.sel-1);som('letra')}else if(k==='ArrowDown'||k==='KeyS'){e.preventDefault();marcaOpcao(conv.sel+1);som('letra')}else if(['Enter','Space','KeyX','KeyZ','KeyJ'].includes(k)){e.preventDefault();if(!segurando)escolhe(conv.sel)}else if(k==='Escape'||k==='KeyC'){e.preventDefault();if(!segurando)escolhe(conv.opcoes.length-1)}return}
 if(estado==='titulo'){if((e.code==='Enter'||e.code==='Space')&&!noBotao(e)){e.preventDefault();comeca()}return}
 if(noBotao(e)&&(e.code==='Enter'||e.code==='Space'))return;
 if(e.code==='KeyM'||e.code==='KeyI'){e.preventDefault();if(!segurando)abreCaderno(e.code==='KeyM'?'mapa':'caixa');return}
 if(e.code==='Escape'){if(!segurando&&!document.fullscreenElement){e.preventDefault();abreCaderno(aba)}return}
 const k=TECLA[e.code];if(!k)return;e.preventDefault();if(!teclas[k])toques[k]=1;teclas[k]=1;
}
addEventListener('keyup',e=>{seguras.delete(e.code);const k=TECLA[e.code];if(k)teclas[k]=0;if(e.code==='Space'&&e.target.closest?.('#opcoes'))e.preventDefault()});
addEventListener('blur',()=>{seguras.clear();for(const k in teclas)teclas[k]=0});
/* encostou o dedo na tela: os botões do celular voltam */
$('jogo').addEventListener('pointerdown',e=>{if(e.pointerType==='touch')trocaModo(false)},{capture:true,passive:true});
for(const b of document.querySelectorAll('#pad button')){
 const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();acordaSom();if(estado==='titulo'){comeca();return}if(k==='mapa'){abreCaderno('mapa');return}if(conv?.escolhe){if(k==='u'||k==='dn')marcaOpcao(conv.sel+(k==='u'?-1:1));else if(k==='a'||k==='j')escolhe(conv.sel);return}if(!teclas[k])toques[k]=1;teclas[k]=1});
 for(const ev of['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>teclas[k]=0);
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
$('fechar').addEventListener('click',fechaCaderno);
$('fala').addEventListener('click',()=>estado==='fala'&&avancaFala());
cv.addEventListener('pointerdown',()=>cv.focus({preventScroll:true}));
/* o navegador só deixa tocar som depois de um toque ou de uma tecla */
for(const ev of['pointerdown','click','touchend'])$('jogo').addEventListener(ev,()=>{acordaSom();tiraDisco()},{passive:true});
$('calado').addEventListener('click',()=>{acordaSom();poeMudo(!AJUSTE.mudo);cv.focus({preventScroll:true})});poeMudo(AJUSTE.mudo);
$('cheia').addEventListener('click',()=>{const j=$('jogo'),d=document;if(d.fullscreenElement){d.exitFullscreen?.();return}try{const r=j.requestFullscreen?.();if(!r)throw 0;r.catch(()=>msg('Aqui o navegador não deixou abrir em tela cheia.'))}catch{msg('Aqui o navegador não deixou abrir em tela cheia.')}cv.focus({preventScroll:true})});
document.addEventListener('fullscreenchange',()=>{$('cheia').textContent=document.fullscreenElement?'Sair da tela cheia':'Tela cheia';if(pausado&&aba==='ajustes')refazFolha()});

/* quem vem do protótipo anterior, com progresso guardado, também vê a abertura, uma vez só */
const novato=()=>!feitos.has('abertura');
function comeca(direto){
 if(estado!=='titulo')return;estado='jogo';acordaSom();$('abre').hidden=true;cv.focus({preventScroll:true});if(matchMedia('(pointer:coarse)').matches)$('jogo').scrollIntoView({block:'start',behavior:MOLE?'auto':'smooth'});calmo=true;folga=6;if(direto!==1&&novato())comecoDoComeco();else saudacao();
}
function saudacao(){
 if(veioDeAntes){veioDeAntes=false;return msg('A cura mudou: agora ele bebe água da quartinha de Bibiana. Parado, {aperte curar}. São três goles, e a rede enche.',520)}
 msg(!temQuartinha()?'Tem uma quartinha na porta de casa. Vá até lá: {lados} anda.':visitadas.size>1||temMapa?'Bem-vindo de volta.':'Converse com o sapo cordelista, debaixo da árvore: chegue perto e {aperte conversa}.',320);
}
/* primeiro dia: ele acaba de chegar da estrada, em pé, de frente para a casa dele */
function chegaDaEstrada(){if(temQuartinha()||cur.id!=='s')return;const o=naFileira(SALA.s,16.3);Object.assign(p,{rest:false,x:o.x-5,y:o.y-p.h,face:1,vx:0,vy:0});p.px=p.x;p.py=p.y;p.safe={x:p.x,y:p.y};segue(1)}
$('jogar').addEventListener('click',()=>comeca());
/* apaga a partida guardada: pede para confirmar, porque no controle é fácil escorregar para cá */
const DENOVO=$('denovo').textContent,desarmaDenovo=()=>{const b=$('denovo');delete b.dataset.certo;b.textContent=DENOVO};$('denovo').addEventListener('blur',desarmaDenovo);
$('denovo').addEventListener('click',()=>{const b=$('denovo');if(estado!=='titulo')return;if(!b.dataset.certo){b.dataset.certo=1;b.textContent='Tem certeza? Apaga a partida guardada.';return}comeca(1);zera();comecoDoComeco()});
const comecoDoComeco=()=>abreFolheto('abertura',()=>{feitos.add('abertura');chegaDaEstrada();saudacao()});
$('folheto').addEventListener('click',e=>{if(e.target.closest('#pula'))pulaFolheto();else if(!filme?.quadros[filme.i]?.resumo||e.target.closest('#vira'))segueFolheto()});
addEventListener('resize',()=>{if(filme)medeFolheto();if(carona?.aberta)ESTRADA.mede()});
$('viagem').addEventListener('click',()=>{if(carona)carona.pula=1});
/* ---------- progresso: fica guardado no próprio aparelho, para continuar outro dia ---------- */
const GAVETA='calango-progresso';
let treino=null; // a partida de verdade, guardada à parte enquanto alguém passeia pelos atalhos da oficina
/* a cauda perdida é guardada pelo lugar dentro da sala: assim o mundo pode crescer sem ela se perder */
const lugarDe=o=>{const r=salaEm(Math.floor(o.x/T),Math.floor(o.y/T))||cur;return{sala:r.id,x:o.x-r.x*T,y:o.y-r.y*T}};
const ANTIGAS={s:[70,28],f:[118,28],o:[122,46],l:[30,26],a:[36,0],n:[70,0],g:[0,24],r:[0,64],t:[44,64],p:[30,46],c:[70,46],q:[96,46]},REDE_ANTIGA=['s','g','f','n','t','c'];
const progresso=()=>({v:9,max:p.max-(tem('santo')?2:0),afio:p.afio,achados:[...achados],usando:[...usando],espacos,lidos:[...lidos],folhas:[...folhas],riscadas:[...riscadas],feitos:[...feitos],pontos:[...pontos],carimbos:[...carimbos],devolvidas:[...devolvidas],chegados:[...chegados],falou:{...falou},matou:{...matou},lutas:{...lutas},trapos,jogado,leva,poderes:Object.keys(PODERES).filter(k=>p[k]),vencidas:[...vencidas],peguei:[...peguei],comprados:[...comprados],quebradas:[...quebradas],tampas:['s','c'].filter(k=>tampas[k].aberta),money:p.money,hasTail:p.hasTail,folheto:temMapa,traje,arma,rede:redes[cp].nome,visited:[...visitadas],gold:[...ouroPego],tail:cauda&&{...lugarDe(cauda),money:cauda.money}});
/* em página que não deixa guardar nada, o jogo segue sem isso */
function guardaJogo(){if(p&&estado!=='titulo'&&!treino)try{localStorage.setItem(GAVETA,JSON.stringify(progresso()))}catch{}}
function leJogo(){try{const d=JSON.parse(localStorage.getItem(GAVETA)||'null');return d&&d.v>=6&&d.v<=9?d:null}catch{return null}}
let veioDeAntes=false;
/* devolve ao mundo o que estava guardado. O protótipo 6 tinha só cinco salas: aproveita o que ainda serve */
function repoe(d){
 if(!(d.v>=6)){
  const g=d.garras?['garras']:[];d={...d,poderes:g,peguei:[...g,...(d.max===6?['ticao']:[])],vencidas:d.onca?['onca']:[],tampas:d.tampa?['s']:[],gold:d.v>=4?d.gold:[],tail:d.tail&&(d.v>=5?d.tail:{...em('l',560,260),money:d.tail.money})};
 }
 // partida de quando a cura era calor e as caudas eram 64: a quartinha já vem com ele, e a abertura nova passa uma vez
 veioDeAntes=d.money!==undefined&&!(d.v>=9);if(veioDeAntes){d=traduzCaudas(d);d.peguei.push('quartinha');d.feitos=(Array.isArray(d.feitos)?d.feitos:[]).filter(k=>k!=='abertura')}
 const poe=(c,l,vale=()=>true)=>{if(Array.isArray(l))for(const k of l)if(vale(k))c.add(k)};
 poe(vencidas,d.vencidas,k=>CHEFES[k]);poe(peguei,d.peguei,k=>PREMIO[k]||premios.some(q=>q.id===k));poe(comprados,d.comprados,k=>VENDAS[k]);poe(quebradas,d.quebradas,k=>typeof k==='string');poe(visitadas,d.visited,k=>SALA[k]);poe(ouroPego,d.gold,k=>typeof k==='string');
 if(Array.isArray(d.poderes))for(const k of d.poderes)if(PODERES[k])p[k]=true;
 if(Array.isArray(d.tampas))for(const k of d.tampas)if(tampas[k])tampas[k].aberta=true;
 if(typeof d.max==='number')p.max=p.hp=trava(d.max|0,5,d.v>=8?15:8);if(d.poderes?.includes?.('visagem')&&!peguei.has('sotao')){peguei.add('sotao');p.hp=++p.max} // a pena de visagem saiu do jogo: quem já tinha fica com o tição que entrou no lugar
 if(d.v>=8)repoeNovo(d,poe);else if(d.folheto){folhas.add('vila');for(const id of visitadas)if(SALA[id].regiao==='vila')riscadas.add(id);falou.cururu=1}if(typeof d.money==='number')p.money=Math.max(0,d.money|0);if(d.hasTail===false)p.hasTail=false;if(d.folheto)temMapa=true;
 if(TRAJES[d.traje])traje=d.traje;if(ARMAS[d.arma])arma=d.arma;
 if(d.tail&&d.v===6)for(const[k,[x,y]]of Object.entries(ANTIGAS)){const r=SALA[k],a=d.tail.x-x*T,b=d.tail.y-y*T;if(a>=0&&b>=0&&a<r.w*T&&b<r.h*T){d={...d,tail:{sala:k,x:a,y:b,money:d.tail.money}};break}}
 if(d.tail&&SALA[d.tail.sala]&&typeof d.tail.x==='number')cauda={x:SALA[d.tail.sala].x*T+d.tail.x,y:SALA[d.tail.sala].y*T+d.tail.y,w:14,h:4,vx:0,vy:0,money:Math.max(0,d.tail.money|0),t:0,onGround:false};
}
/* o que só existe da versão 8 para cá: gente, rótulos, folhas do mapa, recados */
function repoeNovo(d,poe){
 const num=(v,a,b)=>typeof v==='number'&&isFinite(v)?trava(v|0,a,b):a,conta=(o,l)=>{if(l&&typeof l==='object')for(const k in l)if(typeof l[k]==='number')o[k]=l[k]};
 poe(achados,d.achados,k=>ROTULOS[k]);espacos=num(d.espacos,3,9);let livre=espacos;poe(usando,d.usando,k=>achados.has(k)&&(livre-=ROTULOS[k].custa)>=0);if(tem('santo')){p.max+=2;p.hp=p.max}
 p.afio=num(d.afio,0,4);poe(lidos,d.lidos);poe(folhas,d.folhas,k=>SAPO[k]);poe(riscadas,d.riscadas,k=>SALA[k]);poe(feitos,d.feitos);poe(pontos,d.pontos,k=>PARADAS[k]);if(d.pontos?.includes?.('l1'))p.money+=8;poe(carimbos,d.carimbos);poe(devolvidas,d.devolvidas,k=>peguei.has(k));poe(chegados,d.chegados,k=>devolvidas.has(k));recupera();
 conta(falou,d.falou);conta(matou,d.matou);conta(lutas,d.lutas);trapos=num(d.trapos,0,99);jogado=num(d.jogado,0,1e9);leva=d.leva==='mel'?'mel':'';temMapa=folhas.size>0;
}
/* a versão de 24 de dezembro esquecia os achados quando a partida era aberta de novo. O que fica no chão dá para pegar
   outra vez; lasca que alguém deu em mão, não, e rótulo que ele já tem não pode voltar para o chão. Esses voltam sozinhos */
function recupera(){
 const antes=quantos('lasca')>>2;if(feitos.has('mel'))peguei.add('lasca-mel');if(feitos.has('folia1'))peguei.add('lasca-folia');
 const mais=(quantos('lasca')>>2)-antes;if(mais){p.max+=mais;p.hp=p.max}
 for(const k of achados)if(premios.some(q=>q.id==='rot-'+k))peguei.add('rot-'+k);
}
/* o mundo como no primeiro dia */
function esvazia(){
 for(const c of[achados,usando,lidos,folhas,riscadas,feitos,pontos,carimbos,devolvidas,chegados,vencidas,peguei,comprados,quebradas,visitadas,ouroPego,vistos])c.clear();descem.length=0;for(const o of[lutas,falou,matou])for(const k in o)delete o[k];espacos=3;trapos=0;jogado=0;leva='';sapoFica='';for(const q of[tampas.s,tampas.c]){q.aberta=false;q.t=0}
 temMapa=false;cauda=null;cp=0;traje='cangaceiro';arma='fosforo';p=novoCalango();
}
/* deitado na última rede, com o que ele tiver */
function chegaNaRede(){derrotados.clear();ouro=listaOuro();faiscas=[];entraSala(SALA[redes[cp].sala],true);escuro=0;vis.pose=null;p.rest=true;p.x=redes[cp].x-p.w/2;encheQuartinha();chaveHud=''}
function zera(){esvazia();chegaNaRede();try{localStorage.removeItem(GAVETA)}catch{}}

let ult=0,acc=0,guardado=0;
addEventListener('pagehide',guardaJogo);document.addEventListener('visibilitychange',()=>document.hidden&&guardaJogo());
function laco(ts){
 requestAnimationFrame(laco);
 extras?.quadro();
 if(!naVista||document.hidden){ult=CTRL.visto=0;if(disco&&!document.hidden){BANDA.cala(false);andaMusica()}else BANDA.cala(true);return}
 BANDA.cala(false);andaMusica();olhaControle(ts);
 const dt=Math.min(100,ts-(ult||ts));ult=ts;acc+=dt;let n=0;
 while(acc>=1000/60&&n<5){passo();acc-=1000/60;n++;if(msgT>0&&!pausado&&--msgT===0)$('msg').classList.remove('on');if(conv&&conv.n<conv.linhas[conv.i].length){conv.n+=.9;$('texto').textContent=conv.linhas[conv.i].slice(0,conv.n|0)}}
 if(n===5)acc=0;
 if(estado==='jogo'&&ts-guardado>5000){guardado=ts;guardaJogo()}
 if(estado==='espera'&&cena[cur.id]){estado=antesEspera;calmo=estado!=='titulo';folga=calmo?6:30;$('carrega').classList.remove('on');escuro=1;ult=0}
 if((quadro&15)===0&&(estado!=='jogo'||p.rest||pausado))adianta();
 if(filme){desenhaFilme();return}
 if(carona?.aberta&&!pausado){desenhaViagem();return}
 if(!pausado){const a=Math.min(1,acc*.06);desenha(a);if(LENTE.on){passaLente(a);vigiaLente(dt)}hud()}
}
const barra=v=>$('carrega').style.setProperty('--p',(v*100).toFixed(1)+'%');
async function boot(d){
 const salvo=leJogo();d=d&&(d.v||d.money!==undefined)?d:salvo||{};const pequeno=matchMedia('(pointer:coarse)').matches||innerWidth<700||(navigator.deviceMemory||8)<4;
 E=pequeno?2:3;guarda=pequeno?9:16;folgaMB=pequeno?90:260;cv.width=VW*E;cv.height=VH*E;ctx.fillStyle='#0d0808';ctx.fillRect(0,0,cv.width,cv.height);barra(.02);montaLente();await pausa();
 cp=Math.max(0,redes.findIndex(r=>r.nome===(d.rede||REDE_ANTIGA[d.cp|0])));const inicio=redes[cp].sala,resto=cabem(inicio).slice(1),letras=['s'];
 // o ajudante já vai pintando as salas vizinhas enquanto esta página cuida do calango e da capa
 chamaAjuda();ajuda?.postMessage({ordem:resto.filter(id=>!letras.includes(id))});
 // sem internet as letras não vêm, e o jogo segue com as do aparelho
 await Promise.race([Promise.all(['800 12px "Work Sans"','600 12px "Work Sans"','400 20px Rye'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
 fazLetras();ajuda?.postMessage({letras:Object.values(LETRAS).map(({c,...l})=>({...l,im:c.getContext('2d').getImageData(0,0,c.width,c.height)})),ordem:resto.filter(id=>!cena[id])});
 for(const[f,v]of[[preparaRuidos,.12],[preparaMateriais,.14],[pintaCabeca,.2],[pintaChapeus,.27],[pintaResto,.36],[pintaBichos,.4],[pintaNovos,.42],[pintaTesouros,.435],[pintaFase,.44],[()=>preparaGente('sineta'),.445],[pintaOnca,.45],[pintaBoi,.47],[pintaRei,.49],[pintaCobra,.51],[fazIcones,.53]]){f();barra(v);await pausa()}
 preparaSala(inicio,true);
 aoPintar=(id,v)=>{
  if(id===inicio&&!p)barra(.53+v*.47);if(estado==='espera'&&id===cur?.id)barra(v);
  if(v===1&&p)extras?.pintou(id);
 };
 await pintaUma(inicio);
 p=novoCalango();repoe(d);
 ouro=listaOuro();entraSala(SALA[inicio],true);escuro=0;vis.pose=null;p.rest=true;p.x=redes[cp].x-p.w/2;encheQuartinha();
 if(d===salvo){$('jogar').textContent='Continuar';$('denovo').hidden=false}
 // os primeiros quadros são os mais pesados (a placa de vídeo termina a pintura): acontecem ainda atrás do fósforo aceso.
 // (um fio transparente, porque o navegador não desenha o que está todo coberto). Os primeiros passam depressa e só
 // depois a fila aperta: a capa abre com dez quadros ligeiros seguidos, ou em dois segundos e meio
 $('carrega').style.opacity=.99;
 for(let ini=performance.now(),u=ini,bons=0,ensaios=3;bons<10&&u-ini<2500;){
  desenha(1);if(!bons&&ensaios-->0)ensaiaFase(ctx);await Promise.race([new Promise(requestAnimationFrame),new Promise(r=>setTimeout(r,900))]);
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
