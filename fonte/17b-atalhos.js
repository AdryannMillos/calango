/* ---------- atalhos da oficina: passear pelo sertão, enfrentar qualquer chefe, rever os folhetos, ouvir as músicas e folhear o álbum.
   É tudo passeio: a partida de verdade fica guardada à parte (treino, em 18-inicio.js) e volta inteira num botão ---------- */
/* a ordem da história: chefe, vida e fio do palito que ele já teria, e os poderes que chegaram desde o chefe anterior */
const TRILHO=[['ursa',5,0,'busca'],['boi',5,0,'gaveta'],['bibi',6,0,'chifre'],['cabra',6,0,'cola'],['tatu',6,0,'rojao'],['rei',6,0,''],['aranha',6,0,'penas'],['cobra',6,1,''],['onca',7,1,'guizo bomba'],['coronel',7,1,'cabaca candeeiro riscada'],['boitata',7,1,''],['perna',8,1,''],['quibungo',8,1,''],['rasga',8,2,''],['mamu',8,2,''],['fulo',8,2,''],['caudal',8,3,''],['medo',8,3,'']];
const CORPO=Object.fromEntries(TRILHO.map(([id,vida,fio],i)=>[id,{vida,fio,ganhos:TRILHO.slice(0,i+1).flatMap(q=>q[3].split(' ').filter(Boolean))}]));
/* em que porta ele chega: a de fora da arena, virado para dentro */
const PORTA={...Object.fromEntries(TRILHO.map(([id])=>{const d=CHEFES[id],f=d.fora[0];return[id,{...f,lado:f.x<d.arena.meio?1:-1}]})),boi:{...em('o',566),lado:-1},cobra:{...em('t',150,208),lado:1},onca:{...em('c',18),lado:-1},medo:{...em('w7',80),lado:1},perna:{...CHEFES.perna.fora[0],lado:1}};
const redePerto=sala=>{const l=porPerto(sala);return redes.map((r,i)=>[l.indexOf(r.nome),i]).filter(q=>q[0]>=0).sort((a,b)=>a[0]-b[0])[0]?.[1]??0};
function veste({vida,fio,ganhos}){
 zeraPose();for(const k of ganhos){p[k]=true;peguei.add(k)}
 Object.assign(p,{max:Math.max(p.max,vida),afio:Math.max(p.afio,fio),rest:false,vx:0,vy:0,atk:0,knock:0,inv:0});p.hp=p.max;peguei.add('quartinha');encheQuartinha();encheFogos();
}
/* espera a hora certa (capa aberta, nenhuma cena no meio) e só então faz. mexe: vai mudar o mundo, então guarda a partida antes */
let vaiT=0;
function quandoDer(f,mexe=true,esperando=false){
 clearTimeout(vaiT);const depois=()=>{vaiT=setTimeout(()=>quandoDer(f,mexe,true),120)};
 // o jogo fora da vista fica parado: mostra ele logo, senão a cena que está no meio nunca acaba
 if(!esperando)$('jogo').scrollIntoView({block:'start',behavior:MOLE?'auto':'smooth'});
 if(estado==='titulo'){if($('abre').hidden)return depois();comeca(1)}
 if(filme)fechaFolheto();if(pausado)fechaCaderno();
 while(estado==='fala'){if(conv.escolhe)escolhe(conv.opcoes.length-1);else avancaFala()}
 if(estado!=='jogo')return depois();
 if(mexe&&!treino){if(leJogo())guardaJogo();treino=progresso()} /* quem nunca jogou não ganha uma partida vazia só por passear */if(mexe)folia=null;
 limpaToques();f();$('treino').hidden=!treino;
 cv.focus({preventScroll:true});
}
function vaiPro(id){quandoDer(()=>{
 const d=PORTA[id];veste(CORPO[id]);if(id==='medo')for(const k of['cantiga','entrou'])feitos.add(k);
 vencidas.delete(id);cp=redePerto(CHEFES[id].sala);p.face=d.lado;p.x=d.x-p.w/2;p.y=d.y-p.h;p.safe={x:p.x,y:p.y};entraSala(SALA[d.sala]);bichos=[]; // quem veio pelo atalho veio pelo chefe: os bichos da porta voltam na próxima vez
 msg(CHEFES[id].nome+(d.lado>0?', logo à direita.':', logo à esquerda.')+' Se perder, você acorda numa rede aqui perto.',360);
})}
function passeia(sala){quandoDer(()=>{
 veste({vida:8,fio:2,ganhos:Object.keys(PODERES)});for(const i of[1,2,3])peguei.add('carranca'+i);
 acordaNa(sala,SALA[sala].nome+', '+REGIOES[SALA[sala].regiao].nome+'. Ande para qualquer lado.',360);
})}
/* as assombrações que não são chefe, cada uma no ponto em que a regra dela vale, e a Vila com todo mundo de volta */
const VISITAS={
 papafigo:{s:'e1',x:20,f:1,limpa:['papafigo'],diz:'Canavial. Espere o chão tremer. Aí pare, segure {baixo} e não se mexa.'},
 moca:{s:'e2',x:11.6,f:1,limpa:['lampiao','negou'],diz:'Bagaceira. A moça do lampião está logo à direita.'},
 emparedada:{s:'e6',x:14,y:21,f:-1,limpa:['emparedada'],diz:'Sobrado. Suba para a esquerda, seguindo o gemido, e bata onde ele for mais forte.'},
 cor:{s:'e5',x:12,f:1,limpa:[],diz:'Casa de Purgar. Tem uma corrente de ouro no chão, à direita. Bata antes de pegar.'},
 botija:{s:'e9',limpa:['sonho','botija'],diz:'Alambique. Durma, sonhe, e vá direto para a cruz do Canavial. Não pare para conversar.'}
};
function visita(id){quandoDer(()=>{
 veste({vida:8,fio:2,ganhos:Object.keys(PODERES)});for(const i of[1,2,3])peguei.add('carranca'+i);
 if(id==='vila'){for(const q of premios)if(q.tipo==='cauda'){peguei.add(q.id);devolvidas.add(q.id);chegados.add(q.id)}for(const q in A_PE)feitos.add('pe-'+q);return acordaNa('s','Vila de Barro, com todo mundo de volta. A Rua do Meio fica para a direita.',420)}
 if(id==='rotulos'){for(const k in ROTULOS)achados.add(k);for(const c in CANTOS)abreCanto(c);return acordaNa('a4','Deitado na rede, {aperte mapa} e abra a Caixa: os rótulos estão todos lá. O cruzeiro das promessas fica logo à direita.',480)}
 const v=VISITAS[id],r=SALA[v.s];for(const f of v.limpa)feitos.delete(f);if(id==='botija')return acordaNa(v.s,v.diz,480);
 cp=redePerto(v.s);p.face=v.f;p.x=(r.x+v.x)*T-p.w/2;p.y=r.y*T+(v.y?v.y*T:r.chao[v.x*T|0])-p.h;p.safe={x:p.x,y:p.y};entraSala(r);msg(v.diz,480);
})}
const passaFolheto=id=>quandoDer(()=>reveFolheto(id),false);
function voltaPartida(){quandoDer(()=>{
 const d=treino;treino=null;esvazia();cp=Math.max(0,redes.findIndex(r=>r.nome===d.rede));p=novoCalango();repoe(d);chegaNaRede();guardaJogo();
 if(novato())comecoDoComeco();else msg('De volta à sua partida.',240);
},false)}

/* ===== a vitrola: qualquer música do jogo, fora da partida. Mexeu no jogo, ela para ===== */
function vitrola(id){
 acordaSom();if(disco?.id===id)disco=null;else{if(AJUSTE.mudo)poeMudo(false);disco={id,nivel:CHEFES[id]?3:2,ja:1,lugar:null,eco:ECOA[id]??.14}}
 mostraDisco();
}
function mostraDisco(){for(const b of document.querySelectorAll('[data-tema]'))b.setAttribute('aria-pressed',disco?.id===b.dataset.tema);if(!disco)$('tocando').textContent=''}
function olhaDisco(){if(!disco)return;const t=(BANDA.musica.id===disco.id&&BANDA.musica.pronto()?'Tocando: ':'Afinando: ')+document.querySelector(`[data-tema="${disco.id}"]`).textContent;if($('tocando').textContent!==t)$('tocando').textContent=t}

/* ===== um chefe fora da sala dele, posando. O Boitatá leva o rastro do corpo; o Mestre, a cara e a outra mão por perto ===== */
function modelo(id,modo='calma'){
 const d=CHEFES[id],a0=ARENA;ARENA=d.arena;let n;try{n=d.nova(false)}finally{ARENA=a0}
 const e={def:d,id,vx:0,vy:0,hp:d.vida,max:d.vida,mt:30,ft:30,fase:.8,plana:0,brilho:0,onGround:true,wall:0,desce:99,arma:0,cena:false,entrada:false,...n,modo,dir:1},X=e.x+e.w/2,Y=e.y+e.h;
 if(id==='boitata'){e.rumo=0;e.pts=Array.from({length:84},(_,i)=>({x:X-i*1.15,y:Y-13+Math.sin(i*.105)*(6+i*.2)}))}
 if(id==='perna'){e.alto=false;e.plana=0}
 if(id==='mamu'){e.x-=34;e.o={x:X+34,y:Y-17};e.cara={x:X,y:Y-74,q:0}}
 return e;
}
/* pinta o modelo com os pés em (0,0) */
function posa(g,e,t,X=e.x+e.w/2,Y=e.y+e.h){
 const g0={fera,ARENA,quadro,cur};preparaChefe(e.id);fera=e;ARENA=e.def.arena;quadro=t;cur=SALA[e.def.sala];g.save();g.translate(-X,-Y);
 try{NA_TELA[e.id].desenha(g,e,e.x+e.w/2,e.y+e.h)}finally{g.restore();({fera,ARENA,quadro,cur}=g0)}
}
const fotoChefe=id=>justa(56,56,3,g=>{if(id==='cobra')return cobraEnrolada(g,0,0,30,1);const e=modelo(id);if(id==='mamu')return posa(g,e,30,e.x+e.w/2+34,e.y+e.h);posa(g,e,30)});
/* o álbum: todos os bichos e chefes, cada um na região em que mais aparece. Só é pintado quando alguém abre */
async function montaAlbum(){
 const a=$('album');if(a.dataset.feito||!p)return;a.dataset.feito=1;a.textContent='';
 const casa=t=>{const c={};for(const b of ondeBichos)if(b.t===t){const r=SALA[b.sala].regiao;c[r]=(c[r]||0)+1}return Object.keys(c).sort((x,y)=>c[y]-c[x])[0]};
 for(const[r,R]of Object.entries(REGIOES)){
  const l=el('ul','bichos');junta(a,el('h3','',R.nome),l);
  const poe=async(im,nome,diz,fera_)=>{junta(l,junta(el('li',fera_?'fera':''),im,junta(el('span','dizeres'),el('b','',nome),el('small','',diz))));await pausa()};
  for(const k of Object.keys(BICHARIO).filter(k=>casa(k)===r)){const o=figuraBicho(k),c=el('canvas','fig');c.width=o.width;c.height=o.height;c.setAttribute('aria-hidden','true');pincel(c).drawImage(o,0,0);await poe(c,...BICHARIO[k])}
  for(const[id]of TRILHO)if(SALA[CHEFES[id].sala].regiao===r)await poe(fotoChefe(id),CHEFES[id].nome,FERARIO[id],true);
 }
 preparaSala(cur.id); // devolve a memória dos chefes que só vieram para a foto
}
for(const[k,f]of[['chefe',vaiPro],['vai',passeia],['visita',visita],['filme',passaFolheto],['tema',vitrola]])for(const b of document.querySelectorAll(`[data-${k}]`))b.addEventListener('click',()=>f(b.dataset[k]));
$('volta').addEventListener('click',voltaPartida);
$('album-abre').addEventListener('toggle',()=>{if($('album-abre').open)montaAlbum()});
