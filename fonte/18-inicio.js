/* ---------- teclado, toque e começo de tudo ---------- */
const TECLA={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'dn',KeyS:'dn',Space:'j',KeyZ:'j',KeyX:'a',KeyJ:'a',KeyC:'dash',KeyK:'dash',ShiftLeft:'dash',KeyV:'h',KeyL:'h',Enter:'u'};
let naVista=true;
const extras=typeof oficina==='undefined'?null:oficina; // só existe na página da oficina
const noBotao=e=>!!e.target.closest?.('#jogar,.botoes');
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
 if(estado!=='titulo')return;estado='jogo';$('abre').hidden=true;cv.focus({preventScroll:true});if(matchMedia('(pointer:coarse)').matches)$('jogo').scrollIntoView({block:'start',behavior:MOLE?'auto':'smooth'});calmo=true;folga=6;
 msg(visitadas.size>1||temMapa?'Bem-vindo de volta.':'Converse com o sapo cordelista, ali do lado: chegue perto e aperte '+(TOQUE?'▲':'↑'),320);
}
$('jogar').addEventListener('click',comeca);
/* atalho do protótipo: põe o calango na porta do salão, já com as garras. Quem já venceu a onça pode lutar outra vez */
function vaiPraOnca(){
 if(pausado)abreMapa();if(estado==='titulo')comeca();
 while(estado==='fala')avancaFala();
 if(estado!=='jogo')return;
 p.garras=true;garrasItem.got=true;cp=1;feraVencida=false;Object.assign(p,{rest:false,vx:0,vy:0,atk:0,dashT:0,healT:0,knock:0,inv:0,face:1,hp:p.max});
 cur=SALA.p;p.x=cur.x*T+60-p.w/2;p.y=cur.y*T+cur.chao[60]-p.h;p.safe={x:p.x,y:p.y};limpaToques();entraSala(cur);
 msg('Se perder, você acorda na rede da gruta, pertinho daqui.',360);cv.focus({preventScroll:true});
 if(TOQUE)$('jogo').scrollIntoView({block:'start',behavior:MOLE?'auto':'smooth'});
}
$('ironca')?.addEventListener('click',vaiPraOnca);

let ult=0,acc=0;
function laco(ts){
 requestAnimationFrame(laco);
 extras?.quadro();
 if(!naVista||document.hidden){ult=0;return}
 const dt=Math.min(100,ts-(ult||ts));ult=ts;acc+=dt;let n=0;
 while(acc>=1000/60&&n<5){passo();acc-=1000/60;n++;if(msgT>0&&!pausado&&--msgT===0)$('msg').classList.remove('on');if(conv&&conv.n<conv.linhas[conv.i].length){conv.n+=.9;$('texto').textContent=conv.linhas[conv.i].slice(0,conv.n|0)}}
 if(n===5)acc=0;
 if(estado==='espera'&&cena[cur.id]){estado=antesEspera;calmo=estado!=='titulo';folga=calmo?6:30;$('carrega').classList.remove('on');escuro=1;ult=0}
 if(!pausado){desenha(Math.min(1,acc*.06));hud()}
}
const barra=v=>$('carrega').style.setProperty('--p',(v*100).toFixed(1)+'%');
async function boot(d){
 d=d||{};const pequeno=matchMedia('(pointer:coarse)').matches||innerWidth<700||(navigator.deviceMemory||8)<4;
 E=pequeno?2:3;cv.width=VW*E;cv.height=VH*E;ctx.fillStyle='#0d0808';ctx.fillRect(0,0,cv.width,cv.height);barra(.02);await pausa();
 if(d.cp===1)cp=1;const inicio=redes[cp].sala;
 // o ajudante já vai pintando as outras salas enquanto esta página cuida do calango e da capa
 chamaAjuda();encomenda(...['l','a','g','p'].filter(id=>id!==inicio));
 // sem internet as letras não vêm, e o jogo segue com as do aparelho
 await Promise.race([Promise.all(['800 12px "Work Sans"','600 12px "Work Sans"','400 20px Rye'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
 fazLetras();if(inicio!=='s'){ajuda?.postMessage({letras:Object.values(LETRAS).map(({c,...l})=>({...l,im:c.getContext('2d').getImageData(0,0,c.width,c.height)}))});encomenda('s')}
 for(const[f,v]of[[preparaRuidos,.12],[preparaMateriais,.14],[pintaCabeca,.2],[pintaChapeus,.27],[pintaResto,.4],[pintaBichos,.45],[pintaOnca,.48],[fazIcones,.5]]){f();barra(v);await pausa()}
 aoPintar=(id,v)=>{
  if(id===inicio&&!p)barra(.5+v*.5);if(estado==='espera'&&id===cur?.id)barra(v);
  if(v===1&&p)extras?.pintou(id);
 };
 await pintaUma(inicio);
 p=novoCalango();
 if(typeof d.money==='number')p.money=Math.max(0,d.money|0);if(d.hasTail===false)p.hasTail=false;if(d.garras){p.garras=true;garrasItem.got=true}if(d.folheto)temMapa=true;if(d.tampa)tampaAberta=true;if(d.onca)feraVencida=true;if(d.max===6)p.max=p.hp=6;
 if(TRAJES[d.traje])traje=d.traje;if(ARMAS[d.arma])arma=d.arma;
 if(Array.isArray(d.visited))d.visited.forEach(v=>SALA[v]&&visitadas.add(v));
 // o Lajedo mudou de forma no protótipo 5: a cauda guardada antes disso vai para um ponto seguro
 if(d.v>=4&&Array.isArray(d.gold))d.gold.forEach(g=>ouroPego.add(String(g)));
 if(d.tail&&typeof d.tail.x==='number'){const q=d.v>=5?d.tail:em('l',560,260);cauda={x:q.x,y:q.y,w:14,h:4,vx:0,vy:0,money:Math.max(0,d.tail.money|0),t:0,onGround:false}}
 ouro=listaOuro();entraSala(SALA[inicio],true);escuro=0;vis.pose=null;p.rest=true;p.x=redes[cp].x-p.w/2;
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
 // sem ajudante, o resto do mundo vai sendo pintado enquanto a pessoa olha a capa
 pintaFila();
}
const vivo=window.claude?.hot;
vivo?.snapshot?.(()=>p?({v:5,max:p.max,onca:feraVencida,money:p.money,hasTail:p.hasTail,garras:p.garras,folheto:temMapa,tampa:tampaAberta,traje,arma,cp,visited:[...visitadas],gold:[...ouroPego],tail:cauda&&{x:cauda.x,y:cauda.y,money:cauda.money}}):(vivo?.data??{}));
vivo?.ready?vivo.ready(boot):boot(vivo?.data??{});
