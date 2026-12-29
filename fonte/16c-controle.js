/* ---------- controle de videogame ---------- */
/* o navegador não avisa quando um botão é apertado: é preciso olhar o controle a cada quadro. Aqui ele vira os mesmos sinais
   do teclado e, com papel na tela, vira setas, escolher e voltar. Os botões são contados pelo lugar em que ficam: 0 embaixo,
   1 à direita, 2 à esquerda, 3 em cima, 4 e 5 ombros, 6 e 7 gatilhos, 8 select, 9 start, 10 e 11 alavancas, 12 a 15 direcional */
const BOTOES_DE_FABRICA={pular:[0],bater:[2],curar:[1],conversa:[3],fechar:[7,5],fogo:[6,4],mapa:[8],caderno:[9]},
 ACOES=[['pular','Pular'],['bater','Bater'],['curar','Beber água'],['fechar','Fechar a caixa'],['fogo','Fogos'],['conversa','Conversar'],['mapa','Mapa'],['caderno','Caderno']],
 SINAIS=[['pular','j'],['bater','a'],['curar','h'],['fechar','dash'],['fogo','f']],DIRS=['l','r','u','dn'],
 ESCRITO={letras:['A','B','X','Y','LB','RB','LT','RT','Select','Start','L3','R3'],trocadas:['B','A','Y','X','L','R','ZL','ZR','−','+','L3','R3'],simbolos:['✕','○','□','△','L1','R1','L2','R2','Select','Start','L3','R3']},
 CORES_BOTAO={letras:['#93d65e','#ff9a8a','#86c1ff','#ffd95f'],simbolos:['#a6beff','#ff9c94','#f5b0e0','#8fe0c0']},
 CRU=[2,1,3,0], // controle que o navegador não conhece: no USB comum a conta dos botões começa em cima e segue pela direita
 // no Android, mesmo o controle desconhecido já chega com os botões na ordem de sempre
 NA_ORDEM=g=>g.mapping==='standard'||/android/i.test(navigator.userAgent)&&g.buttons.length>15;
let BOTOES={...BOTOES_DE_FABRICA};
try{const d=JSON.parse(AJUSTE.botoes||'null');if(d){d.fechar??=d.carreira;d.fogo??=d.faisca}if(d)for(const a in BOTOES)if(Array.isArray(d[a])&&d[a].length&&d[a].every(i=>i>=0&&i<12&&i%1===0))BOTOES[a]=d[a]}catch{}
if(!ESCRITO[AJUSTE.letras]&&AJUSTE.letras!=='numeros')AJUSTE.letras='';
const CTRL={i:-1,g:null,tem:new Map(),tipo:'letras',sabe:true,share:false,segura:new Set(),vez:{},foco:null,onde:'',desde:0,visto:0,falta:0,uso:-1e9,tremor:0,caiu:false,pede:null,apresentado:false,avisou:false,barrado:false};

/* ===== o nome que está escrito em cada botão ===== */
const letrasDe=()=>AJUSTE.letras||CTRL.tipo;
const corBotao=i=>CORES_BOTAO[letrasDe()]?.[i]||'';
function nomeBotao(i){
 const q=letrasDe();if(q==='numeros')return String((CTRL.sabe||i>3?i:CRU[i])+1);
 return q==='simbolos'&&CTRL.share&&(i===8||i===9)?['Share','Options'][i-8]:ESCRITO[q][i]||'?';
}
/* com papel na tela, quem escolhe e quem volta. Onde as letras são trocadas, o A de escolher fica à direita */
function papelDosBotoes(){
 let ok=BOTOES.pular[0],volta=BOTOES.curar[0];if(ok>3)ok=0;if(volta>3||volta===ok)volta=ok===1?0:1;
 const start=BOTOES.caderno[0];if(letrasDe()==='trocadas')[ok,volta]=[volta,ok];
 return{ok,volta,start:[ok,volta,4,5].includes(start)?9:start};
}

/* ===== ler ===== */
/* muito controle USB entrega o direcional como um número só, que dá a volta de -1 (cima) até 1. Solto, ele fica fora dessa conta */
const GIRO=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]],giroDe=v=>{const k=(v+1)*3.5,i=Math.round(k);return Math.abs(k-i)<.15&&GIRO[i]||[0,0]};
const seco=v=>Math.abs(v)<.22?0:(v-Math.sign(v)*.22)/.78;
function leControle(g,antes){
 const sabe=NA_ORDEM(g),ax=i=>isFinite(g.axes[i])?+g.axes[i]:0,
  val=i=>{const q=g.buttons[sabe||i>3?i:CRU[i]];return q==null?0:typeof q==='number'?q:q.value||(q.pressed?1:0)},
  b=Array.from({length:12},(_,i)=>i===6||i===7?val(i)>.35:val(i)>.5||!!g.buttons[sabe||i>3?i:CRU[i]]?.pressed),
  [hx,hy]=sabe||g.axes.length<10?[0,0]:giroDe(ax(9)),dp=sabe||g.axes.length<10&&g.buttons.length>15?i=>val(i)>.5:()=>false,
  x=ax(0),y=ax(1),X=Math.abs(x),Y=Math.abs(y),a=antes?.d||{},
  // a alavanca solta um pouco depois de onde pega, para não tremer na beirada; para cima e para baixo pede mais certeza
  d={l:dp(14)||hx<0||x<0&&X>(a.l?.3:.42)&&X>Y*.42,r:dp(15)||hx>0||x>0&&X>(a.r?.3:.42)&&X>Y*.42,u:dp(12)||hy<0||y<0&&Y>(a.u?.42:.58)&&Y>X*.8,dn:dp(13)||hy>0||y>0&&Y>(a.dn?.42:.58)&&Y>X*.8},
  // para passear no mapa vale o tanto que a alavanca está inclinada, e a da direita também serve
  dx=(dp(15)||hx>0)-(dp(14)||hx<0)||seco(x),dy=(dp(13)||hy>0)-(dp(12)||hy<0)||seco(y),rx=sabe?seco(ax(2)):0,ry=sabe?seco(ax(3)):0;
 return{b,d,mx:trava(dx+rx,-1,1),my:trava(dy+ry,-1,1),ry,lt:val(6),rt:val(7)};
}
function assumeControle(g){
 soltaTudo();CTRL.i=g.index;CTRL.sabe=NA_ORDEM(g);const n=g.id.toLowerCase();CTRL.nome=g.id.replace(/\s*\(.*$/,'').replace(/^[0-9a-f]{3,4}-[0-9a-f]{3,4}-/i,'').replace(/^xinput$/i,'').replace(/\s+/g,' ').trim();
 CTRL.tipo=/xbox|xinput|045e/.test(n)?'letras':/nintendo|switch|joy-?con|057e|^pro controller/.test(n)?'trocadas':/sony|playstation|dual ?(shock|sense)|054c|wireless controller/.test(n)?'simbolos':CTRL.sabe?'letras':'numeros';
 CTRL.share=CTRL.tipo==='simbolos'&&!/0268|playstation\(r\)3|dualshock ?3/.test(n);
}
const soltaTudo=()=>{for(const k of CTRL.segura)teclas[k]=0;CTRL.segura.clear()};
const ondeEsta=()=>filme?'filme':pausado?'caderno':conv?.escolhe?'escolha':estado==='titulo'?'titulo':estado==='fala'?'fala':'jogo';

function olhaControle(ts){
 let l;try{l=navigator.getGamepads?.()}catch{CTRL.barrado=true}if(!l)return;
 const dormiu=!CTRL.visto;CTRL.visto=ts; // a página estava escondida: o que já vinha apertado não é aperto novo
 let g=null,s,novo,vira_,mudou=false,achou=false;
 for(const q of l){
  if(!q||q.connected===false)continue;const a=CTRL.tem.get(q.index),e=leControle(q,a),n=[],d={},eu=q.index===CTRL.i;let mexe=false;CTRL.tem.set(q.index,e);achou||=eu;
  if(!dormiu||!a){
   for(let i=0;i<12;i++)if(e.b[i]&&!a?.b[i]){n.push(i);mexe=true}
   // aparelho que se diz controle sem ser costuma ter uma alavanca "torta" parada: nele, direção só conta se antes estava solta
   if(a||NA_ORDEM(q))for(const k of DIRS)if(e.d[k]&&!a?.d[k])d[k]=mexe=true;
  }
  // às vezes o mesmo controle aparece duas vezes para o navegador: outro só assume quando o que está em uso descansa
  if(eu?mudou:!mexe||mudou||CTRL.i>=0&&ts-CTRL.uso<250)continue;
  if(!eu){assumeControle(q);mudou=achou=true}g=q;s=e;novo=n;vira_=d;
 }
 // sumir por um instante, como acontece ao voltar para a página, ainda não é desligar
 if(CTRL.i>=0&&!achou){CTRL.falta||=ts;if(ts-CTRL.falta>400)controleCaiu();return}CTRL.falta=0;if(!g)return;CTRL.g=g;
 const mexeu=novo.length||Object.keys(vira_).length;if(s.b.some(Boolean)||DIRS.some(k=>s.d[k]))CTRL.uso=ts;
 // o que foi solto solta sempre, esteja o jogo como estiver
 for(const k of CTRL.segura){const c=SINAIS.find(q=>q[1]===k);if(!(c?BOTOES[c[0]].some(i=>s.b[i]):s.d[k])){teclas[k]=0;CTRL.segura.delete(k)}}
 let acordou=false; // o aperto que liga o modo controle, na capa, só acorda
 if(mexeu){acordaSom();tiraDisco();acordou=!noControle;if(mudou&&noControle)refazDicas();if(CTRL.caiu){CTRL.caiu=false;return refazDicas()}trocaModo(true)}
 if(CTRL.pede&&!novo.length&&ts>CTRL.pede.ate){CTRL.pede=null;refazFolha()}
 if(!noControle)return;
 // a marca do escolhido é uma classe: sem um clique na página, o navegador não pinta o foco dele
 const af=document.activeElement;if(af!==CTRL.foco){CTRL.foco?.classList.remove('foco');af?.classList.add('foco');CTRL.foco=af}
 if(!pausado){if(tremor>CTRL.tremor+.9)tremeControle(tremor/13,50+tremor*13);CTRL.tremor=tremor}
 // direção segurada repete sozinha nos menus; a que já vinha segurada de antes só vale depois de soltar
 const onde=ondeEsta();if(onde!==CTRL.onde||dormiu){CTRL.onde=onde;CTRL.desde=ts;for(const k of DIRS)CTRL.vez[k]=1/0}
 const bate=k=>{if(vira_[k]){CTRL.vez[k]=ts+340;return 1}if(s.d[k]&&ts>=CTRL.vez[k]){CTRL.vez[k]=ts+100;return 1}return 0},dx=bate('r')-bate('l'),dy=bate('dn')-bate('u');
 const deu=a=>BOTOES[a].some(i=>novo.includes(i)),{ok,volta,start}=papelDosBotoes(),sim=novo.includes(ok),nao=novo.includes(volta),sai=novo.includes(start);
 if(CTRL.pede){if(novo.length)ensinaBotao(novo[0]);return}
 if(onde==='filme'){if(sai)pulaFolheto();else if(sim||deu('bater')||deu('conversa')||vira_.r)segueFolheto()}
 else if(onde==='caderno')controleNoCaderno(s,novo,dx,dy,{sim,nao:nao||sai,deu});
 else if(onde==='escolha'){
  if(dy){marcaOpcao(conv.sel+dy);som('letra')}
  // quem vinha passando a conversa depressa não compra sem querer
  if(ts-CTRL.desde>280){if(sim)escolhe(conv.sel);else if(nao)escolhe(conv.opcoes.length-1)}
 }else if(onde==='titulo'){
  const bs=[$('jogar'),$('denovo')].filter(b=>!b.hidden),i=bs.indexOf(document.activeElement);
  if(dy&&!acordou){desarmaDenovo();bs[trava(i+dy,0,bs.length-1)].focus({preventScroll:true})}else if(sai)comeca();else if(sim)bs[Math.max(0,i)].click();
 }else if(onde==='fala'){if(sim||nao||deu('bater')||deu('conversa')||vira_.u)toques.u=1}
 else{
  if(deu('caderno'))return abreCaderno(aba);if(deu('mapa'))return abreCaderno('mapa');
  for(const[a,k]of SINAIS)if(deu(a)){if(!teclas[k])toques[k]=1;teclas[k]=1;CTRL.segura.add(k)}
  if(deu('conversa'))toques.u=1;
  for(const k of DIRS)if(s.d[k]){if(vira_[k]&&!teclas[k])toques[k]=1;teclas[k]=1;CTRL.segura.add(k)}
  if(!CTRL.avisou&&estado==='jogo'&&msgT<=0&&ts-CTRL.desde>4000&&!AJUSTE.mudo&&!BANDA.viva()){CTRL.avisou=true;msg('O navegador só solta o som depois de um clique na página ou de uma tecla.',420)}
 }
}

/* ===== entrar, sair, cair ===== */
function trocaModo(v){
 if(noControle===v)return;noControle=v;document.documentElement.classList.toggle('com-controle',v);if(!v){soltaTudo();CTRL.caiu=false;CTRL.pede=null;CTRL.foco?.classList.remove('foco');CTRL.foco=null}
 refazDicas();if(!v)return;
 if(estado==='titulo'){if(!document.activeElement?.closest?.('#abre'))$('jogar').focus({preventScroll:true})}
 else if(!CTRL.apresentado&&estado==='jogo'&&!pausado&&msgT<=0)msg('Controle ligado. {pular} pula, {bater} bate e {caderno} abre o caderno.',300);
 CTRL.apresentado=true;
}
/* pilha acabou, cabo saiu: o jogo para e espera */
function controleCaiu(){
 soltaTudo();CTRL.falta=0;CTRL.tem.delete(CTRL.i);CTRL.i=-1;CTRL.g=null;CTRL.pede=null;if(!noControle)return;
 CTRL.caiu=true;if(pausado)refazFolha();else if(naVista&&!document.hidden)abreCaderno(aba);poeGuia();
}
document.addEventListener('visibilitychange',()=>{CTRL.visto=0});
addEventListener('gamepadconnected',()=>{}); // só de ter quem escute, o navegador já começa a procurar controles
addEventListener('gamepaddisconnected',e=>{if(e.gamepad?.index===CTRL.i)controleCaiu();else CTRL.tem.delete(e.gamepad?.index)});
const podeTremer=()=>!!CTRL.g?.vibrationActuator?.playEffect;
function tremeControle(f,ms){
 if(!noControle||!AJUSTE.vibra||!podeTremer())return;f=Math.min(1,f);
 try{CTRL.g.vibrationActuator.playEffect('dual-rumble',{startDelay:0,duration:Math.round(ms),strongMagnitude:f*f,weakMagnitude:f})?.catch?.(()=>{})}catch{}
}

/* ===== o caderno pelo controle ===== */
const passaFolha=d=>{som('papel');viraFolha(ABAS[(ABAS.findIndex(q=>q[0]===aba)+d+ABAS.length)%ABAS.length][0])};
const mexiveis=()=>[...$('folha').querySelectorAll('button:not(:disabled),summary,input')].filter(q=>q.getClientRects().length);
function controleNoCaderno(s,novo,dx,dy,{sim,nao,deu}){
 if(nao)return fechaCaderno();if(deu('mapa')&&!sim)return abreCaderno('mapa');
 if(novo.includes(4))return passaFolha(-1);if(novo.includes(5))return passaFolha(1);
 if(aba==='mapa'&&$('mc')){
  const k=visao.dpr/visao.z*11,z=s.rt-s.lt;if(s.mx||s.my){visao.x+=s.mx*k;visao.y+=s.my*k;redesenha()}
  if(Math.abs(z)>.1)zoomMapa(1+z*.028);if(deu('conversa')){som('letra');visao.toda=!visao.toda;olhaMapa(visao.toda)}return;
 }
 if(s.ry)$('folha').scrollBy(0,s.ry*16);if(dx||dy)return andaNaFolha(dx,dy);
 if(sim){const a=document.activeElement;if(!$('folha').contains(a))andaNaFolha(0,1);else if(a.type!=='range')a.click()}
}
/* o vizinho mais perto naquela direção. Na mesma linha para os lados; para cima e para baixo, a linha seguinte */
function vizinhoDe(eu,l,dx,dy){
 const a=eu.getBoundingClientRect();let m=null,n=1/0;
 for(const q of l){if(q===eu)continue;const r=q.getBoundingClientRect(),lado=Math.max(0,r.left-a.right,a.left-r.right),alto=Math.max(0,r.top-a.bottom,a.top-r.bottom);
  if(dy?(dy>0?r.top<a.bottom-4:r.bottom>a.top+4):alto>0||(dx>0?r.left<a.right-4:r.right>a.left+4))continue;
  const v=dy?alto+lado*.3+Math.abs(r.left-a.left)*.01:lado;if(v<n){n=v;m=q}}
 return m;
}
function andaNaFolha(dx,dy){
 const f=$('folha'),eu=document.activeElement,dentro=f.contains(eu)&&eu!==f,F=f.getBoundingClientRect();
 if(dentro&&dx&&eu.type==='range'){eu[dx>0?'stepUp':'stepDown']();eu.dispatchEvent(new Event('input',{bubbles:true}));return}
 if(!dentro&&dx)return passaFolha(dx);
 const l=mexiveis(),q=dentro?vizinhoDe(eu,l,dx,dy):dy>0?l[0]:null,r=q?.getBoundingClientRect(),passo_=dy*F.height*.4;
 // tem o que ler no meio do caminho: a folha rola antes de pular para o próximo
 if(q&&(!dy||r.top<F.bottom-24&&r.bottom>F.top+24||Math.abs(dy>0?r.top-F.bottom:F.top-r.bottom)<F.height*.3)){q.focus();som('letra')}
 else if(dy>0||dy<0&&f.scrollTop>2)f.scrollBy(0,passo_);
 else if(dy)$('abas').querySelector('[aria-selected=true]').focus();
}
/* escreve a folha de novo sem perder o lugar */
function refazFolha(){
 if(aba==='mapa'){const l=document.querySelector('#folha .legenda');if(l)l.textContent=legendaMapa();return poeGuia()}
 const f=$('folha'),i=mexiveis().indexOf(document.activeElement),y=f.scrollTop;viraFolha(aba);f.scrollTop=y;if(i>=0)mexiveis()[i]?.focus({preventScroll:true});
}
/* a linha de baixo do caderno: o que cada botão faz ali */
function poeGuia(){
 const g=$('guia');g.hidden=!noControle||!pausado;if(g.hidden)return;g.textContent='';
 for(const t of CTRL.caiu?['O controle desligou e o jogo parou. Ligue de novo e aperte um botão, ou siga '+(TOQUE?'pela tela.':'pelo teclado.')]:['{#4} {#5} outra folha',...(aba==='mapa'&&$('mc')?['{lados} {cima} {baixo} andar','{#6} {#7} longe e perto','{conversa} sertão inteiro']:['{cima} {baixo} procurar','{ok} usar']),'{volta} fechar'])g.append(poeDica(el('span'),t));
}

/* ===== ajustes do controle ===== */
const guardaBotoes=()=>{AJUSTE.botoes=JSON.stringify(BOTOES);guardaAjustes()};
/* o botão novo vai para a ação pedida; quem já usava esse botão fica com o antigo */
function ensinaBotao(i){
 const a=CTRL.pede.a,velho=BOTOES[a].filter(q=>q!==i);CTRL.pede=null;
 for(const o in BOTOES)if(o!==a&&BOTOES[o].includes(i)){BOTOES[o]=BOTOES[o].filter(q=>q!==i);if(!BOTOES[o].length)BOTOES[o]=velho}
 BOTOES[a]=[i];som('pega');guardaBotoes();refazDicas();
}
function folhaControle(f,chave){
 f.append(el('h2','','Controle'));
 if(CTRL.i<0){f.append(el('p','',CTRL.barrado||!navigator.getGamepads?'O navegador não deixa esta página usar controle de videogame.':'Ligue um controle de videogame no aparelho, com ou sem fio, e aperte qualquer botão dele. O jogo reconhece sozinho.'));return}
 f.append(el('p','','Ligado: '+(CTRL.nome||'controle')+'.'+(CTRL.sabe?'':' O navegador não conhece este modelo. Se algum botão estiver fora do lugar, arrume aqui embaixo.')));
 if(podeTremer())f.append(chave('Vibração','O controle treme junto com as pancadas.',AJUSTE.vibra,v=>{AJUSTE.vibra=v;tremeControle(.7,200)}));
 const qual=el('div','fileira');qual.setAttribute('role','group');qual.setAttribute('aria-label','O que está escrito nos botões');
 for(const[k,n]of[['','Automático'],['letras','A embaixo, B à direita'],['trocadas','B embaixo, A à direita'],['simbolos','✕ ○ □ △'],['numeros','Números']]){const b=el('button','');b.type='button';if(k==='simbolos')for(const q of n.split(' '))desenhaNome(b,q);else b.textContent=n;b.setAttribute('aria-pressed',AJUSTE.letras===k);b.addEventListener('click',()=>{AJUSTE.letras=k;guardaAjustes();som('letra');refazDicas()});qual.append(b)}
 const l=el('div','trocas');
 for(const[a,n]of ACOES){
  const pede=CTRL.pede?.a===a,b=el('button',pede?'troca pedindo':'troca'),v=el('span','',pede?'Aperte o botão novo':'');b.type='button';if(!pede)v.append(...BOTOES[a].map(botaoDesenhado));junta(b,el('b','',n),v);
  b.addEventListener('click',()=>{CTRL.pede=pede?null:{a,ate:performance.now()+7000};som('letra');refazFolha()});l.append(b);
 }
 const z=el('button','','Voltar aos botões de fábrica');z.type='button';z.addEventListener('click',()=>{BOTOES={...BOTOES_DE_FABRICA};AJUSTE.botoes='';guardaAjustes();som('estala');refazDicas()});
 junta(f,el('h3','','O que está escrito nos botões dele'),qual,el('h3','','O que cada botão faz'),el('p','','Escolha uma linha e aperte o botão que você quer.'),l,z);
}
