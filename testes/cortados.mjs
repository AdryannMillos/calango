// texto cortado ou saindo da caixa, em todas as telas, tamanhos e jeitos de jogar: cortados.mjs pagina.html celular|computador
import {jogo} from './base.mjs';import {readFileSync} from 'node:fs';
const FALSO=(0,eval)('`'+readFileSync(new URL('./controle.mjs',import.meta.url),'utf8').split('export const FALSO=`')[1].split('`;')[0]+'`');
const arq=process.argv[2]||'jogo.html',movel=process.argv[3]==='celular',t0=Date.now(),TAM=movel?[[390,844],[320,568],[360,640],[844,390],[568,320]]:[[1366,768],[1024,600],[800,600]];
const guarda="localStorage.clear();";
const n=await jogo({w:TAM[0][0],h:TAM[0][1],dpr:movel?2:1,movel,arq,antes:FALSO,salas:['s']}),J=e=>n.js(e);
await J(`window.__achou=new Map();window.__mediu=0;window.__conta={};
window.__olha=(raiz,rot)=>{const R=document.querySelector(raiz);if(!R)return;const r=document.createRange(),w=document.createTreeWalker(R,4),modo=innerWidth+'x'+innerHeight+' '+window.__modo,ct=__conta[rot]||={};ct[modo]||=0;
 for(let t;t=w.nextNode();){if(!t.data.trim())continue;const e=t.parentElement;if(e.closest('.so-leitor,script,style,[hidden]'))continue;r.selectNodeContents(t);const qs=[...r.getClientRects()].filter(q=>q.width>.5&&q.height>.5);if(!qs.length||getComputedStyle(e).visibility==='hidden')continue;__mediu++;ct[modo]++;
  let L=0,T=-1e9,D=innerWidth,B=1e9,ly=false,lx=false,solto=false;const caixas=[];
  for(let a=e;a&&a!==document.documentElement;a=a.parentElement){const c=getComputedStyle(a),b=a.getBoundingClientRect(),x=b.left+a.clientLeft,y=b.top+a.clientTop;
   if(a.matches('#abas,.rolo'))lx=true;else if(!lx&&!/visible|clip/.test(c.overflowX)){L=Math.max(L,x);D=Math.min(D,x+a.clientWidth)}
   if(/auto|scroll/.test(c.overflowY))ly=true;else if(!ly&&!/visible|clip/.test(c.overflowY)){T=Math.max(T,y);B=Math.min(B,y+a.clientHeight)}
   if(a.id==='opcoes')solto=true;/* a lista de escolhas fica pendurada fora da caixa de texto, de propósito */if(!(solto&&a.id==='fala')&&a.matches('button,kbd,#msg:not(.grande),#hint,#fala,.ficha,#guia,.opcao,#livreto'))caixas.push([a,b]);
   if(c.position==='fixed'){if(!ly){T=Math.max(T,0);B=Math.min(B,innerHeight)}break}/* cobre a tela inteira: quem está em volta não corta */}
  if(getComputedStyle(document.body).overflowY==='hidden'&&!ly){T=Math.max(T,0);B=Math.min(B,innerHeight)}
  const diz=(q,k)=>{const ch=rot+' · '+(e.id||e.className||e.tagName).toString().slice(0,18)+' · '+t.data.trim().slice(0,60)+' · '+q;const v=__achou.get(ch)||{k:0,m:[]};v.k=Math.max(v.k,k);if(v.m.length<40)v.m.push(modo);__achou.set(ch,v)};
  for(const q of qs){const f=q.height*.22;
   if(!lx&&(L-q.left>1||q.right-D>1))diz('cortado do lado',Math.max(L-q.left,q.right-D));if(!ly&&(T-q.top>f||q.bottom-B>f))diz('cortado em cima ou embaixo',Math.max(T-q.top,q.bottom-B));
   for(const[a,b]of caixas)if(b.left-q.left>1||q.right-b.right>1||b.top-q.top>f+2||q.bottom-b.bottom>f+2)diz('sai de '+(a.id||a.className||a.tagName),Math.max(b.left-q.left,q.right-b.right,b.top-q.top,q.bottom-b.bottom))}}};
retrato=()=>{};1`);
const MODOS=[['sem controle',0,''],['A B X Y',1,'letras'],['✕ ○ □ △',1,'simbolos'],['números',1,'numeros']];
const modo=async([nome,com,letras])=>J(`__modo=${JSON.stringify(nome)};${com?"__pads[0]||__liga();if(CTRL.i<0)olhaControle(performance.now());":''}AJUSTE.letras='${letras}';trocaModo(${!!com});refazDicas();1`);
const tamanho=async([w,h])=>{await n.cmd('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:movel?2:1,mobile:movel});await n.espera(140)};
const cada=async f=>{for(const t of TAM){await tamanho(t);for(const m of MODOS){await modo(m);await f(t,m)}}};
// 1. capa, com partida guardada e com a pergunta de apagar
await J("cp=redes.findIndex(r=>r.nome==='e6');jogado=60*3600*22.4|0;preparaMenu(true);1"); // o nome de lugar mais comprido, com o tempo de quem jogou muito
await cada(async()=>{await J("__olha('#jogo','capa');perguntaCerteza(true);__olha('#jogo','capa, apagar');perguntaCerteza(false);1");for(const f of['ajustes','creditos'])await J(`abreCaderno('${f}');__olha('#caderno','${f} na capa');fechaCaderno();1`)});
await J("cp=0;jogado=0;1");
const t1=Date.now();
// 2. os três folhetos, página por página
await J("comeca(1);zera();if(filme)fechaFolheto();1");
await cada(()=>J("(()=>{for(const id in LIVRO){abreFolheto(id);for(let k=0;filme&&k<12;k++){const q=filme.quadros[filme.i];if(q.verso)mostraVerso(6);if(q.desfile)for(const[a,b]of QUADRO_.DESFILE){const e=$('estrofe');e.textContent='';junta(e,el('b','',a),el('small','',b));__olha('#folheto','folheto '+id)}__olha('#folheto','folheto '+id);if(q.titulo){poeTitulo();__olha('#folheto','folheto '+id)}if(filme.i>=filme.quadros.length-1)break;viraFolheto()}const f=filme;if(f){f.fim=null;fechaFolheto()}}return 1})()"));
const t2=Date.now();
// 3. avisos, letreiros, dicas, chefes
// além de msg('…'): os avisos que passam uma vez só, os das promessas, e o que cada prêmio e cada promessa diz
const PAGINA=readFileSync(new URL('./saida/'+arq,import.meta.url),'utf8'),frases=[/\b(?:msg|avisaJura)\((?:[^;]{0,60}?[?:])?(['`])((?:(?!\1).){6,260})\1/g,/\bumaVez\([^,]{1,60},(?:[^;'`]{0,40}[?:])?(['`])((?:(?!\1).){6,300})\1/g,/\breturn ?(['`])([A-ZÀ-Ú](?:(?!\1).){30,300}[.!])\1/g].flatMap(q=>[...PAGINA.matchAll(q)].map(m=>m[2].replace(/\$\{[^}]*\}/g,'000')));
await J(`window.__frases=${JSON.stringify([...new Set(frases)])};for(const k in ROTULOS)__frases.push('Rótulo “'+ROTULOS[k].nome+'”: '+ROTULOS[k].diz+' Deite numa rede para colar na caixa.'+(ROTULOS[k].grande?' É dos grandes: só cabe na frente ou nas costas.':''));for(const k in JURAS)__frases.push('Está prometido. '+JURAS[k].vai({k}),'Promessa paga: '+JURAS[k].nome+'! '+JURAS[k].dom);__frases.length`).then(q=>console.log('avisos achados no código:',q));
await cada(()=>J("(()=>{estado='jogo';for(const t of __frases){msg(t);__olha('#msg','aviso')}for(const r of salas){letreiro(r.nome||r.id,REGIOES[r.regiao]?.nome||'');__olha('#msg','letreiro')}$('msg').classList.remove('on','grande');msgT=0;for(const id in CHEFES){$('chefe').classList.add('on');$('nomechefe').textContent=CHEFES[id].nome;__olha('#chefe','chefe')}$('chefe').classList.remove('on');const l=new Set(['{lados} levantar']);for(const c of coisas){try{l.add('{conversa} '+convite(c))}catch{}}for(const k in GENTE)l.add('{conversa} falar com '+GENTE[k]);for(const k in VENDAS){const v=VENDAS[k];l.add(`{conversa} ${v.nome}: ${v.preco} tostões`);l.add('{conversa} vestir: '+v.nome);l.add('{conversa} pegar: '+v.nome)}for(const s of l){poeDica($('hint'),s).classList.add('on');__olha('#hint','dica')}$('hint').classList.remove('on');dicaAgora=null;return l.size})()"));
const t3=Date.now();
// 4. conversas de verdade, com as escolhas, em dois momentos da história
for(const[nome,prep]of[['começo','1'],['fim',"for(const k in PODERES)p[k]=true;peguei.add('quartinha');encheQuartinha();encheFogos();for(const k in CHEFES)vencidas.add(k);p.money=2000;for(const q of premios)if(q.tipo==='cauda'||q.tipo==='amolar')peguei.add(q.id);for(const k of Object.keys(MOB))matou[k]=9;for(const r of salas){visitadas.add(r.id);riscadas.add(r.id)}1"]]){
 await J(prep);await cada(async(t,m)=>{if(m[2]==='numeros')return;await J(`(()=>{const f0=feitos.size;for(const t of coisas.filter(c=>c.faz&&c.k!=='rede'&&c.k!=='saida'&&c.k!=='caudal'&&(!c.so||c.so()))){try{cur=SALA[t.sala];p.x=t.x-10;p.y=t.y-20;estado='jogo';t.faz(t);let k=0;while(estado==='fala'&&k++<60){if(conv.escolhe){__olha('#fala','escolhas ${nome}');escolhe(conv.opcoes.length-1);continue}avancaFala();__olha('#fala','conversa ${nome}');avancaFala()}}catch(e){}if(conv)try{conv.fim=null;fechaFala()}catch{}apaga=null;estado='jogo'}return 1})()`)})}
const t4=Date.now();
// 5. o caderno todo, vazio e cheio, e os avisos do controle
await J("estado='jogo';cur=SALA.s;for(const k in BICHARIO)matou[k]=3;for(const k of Object.keys(ROTULOS))achados.add(k);for(const c in CANTOS)abreCanto(c);for(const k of['mandacaru','arrasta','fumaca'])colaRotulo(k);for(const k in COMBINAM)paresAchados.add(k);for(const k of['pedra','vela','jejum','mao'])dons.add(k);if(!promessa)promete('boca');trapos=1;p.rest=true;for(const c of coisas)if(c.id)lidos.add(c.id);1");
await cada(async(t,m)=>{for(const vazio of[1,0])await J(`(()=>{folhas.clear();temMapa=false;if(!${vazio}){for(const k in REGIOES)folhas.add(k);temMapa=true}for(const a of['mapa','caixa','bolsa','bichos','recados','ajustes']){if(${vazio}&&a!=='mapa'&&a!=='ajustes')continue;olhouMapa=!(${vazio}===0&&a==='mapa');if(!olhouMapa){if(pausado)fechaCaderno();estado='jogo';if(!promessa)promete('boca');abreCaderno('mapa');__olha('#caderno','caderno mapa, boca fechada');fechaCaderno();olhouMapa=true}if(conv)fechaFala();apaga=null;estado='jogo';cur=SALA.s;abreCaderno(a);document.querySelectorAll('#folha details').forEach(d=>d.open=true);__olha('#caderno','caderno '+a);
  if(a==='ajustes'&&${m[1]}){CTRL.pede={a:'pular',ate:1e15};refazFolha();__olha('#caderno','trocar botão');CTRL.pede=null;const s=CTRL.sabe;CTRL.sabe=false;refazFolha();__olha('#caderno','modelo desconhecido');CTRL.sabe=s;const i=CTRL.i;CTRL.caiu=true;CTRL.i=-1;refazFolha();poeGuia();__olha('#caderno','controle desligou');CTRL.barrado='x';refazFolha();__olha('#caderno','controle barrado');CTRL.barrado='';CTRL.caiu=false;CTRL.i=i;refazFolha()}
  if(a==='mapa'&&${m[1]}){CTRL.caiu=true;poeGuia();__olha('#caderno','controle desligou no mapa');CTRL.caiu=false;poeGuia()}fechaCaderno()}return 1})()`)});
const vistas=JSON.parse(await J('JSON.stringify(__conta)'));let cega=0;for(const[q,m]of Object.entries(vistas)){const v=Object.values(m),z=Object.entries(m).filter(x=>!x[1]).map(x=>x[0]);if(z.length){cega++;console.log('  NÃO VI NADA em "'+q+'": '+z.slice(0,4).join(', ')+(z.length>4?' e mais '+(z.length-4):''))}else if(process.env.CONTA)console.log('  '+q+': de '+Math.min(...v)+' a '+Math.max(...v)+' textos')}
const l=JSON.parse(await J("JSON.stringify([...__achou].map(([q,v])=>[q,+v.k.toFixed(1),[...new Set(v.m)]]))"));
console.log(`[${arq} ${movel?'celular':'computador'}] ${await J('__mediu')} textos medidos em ${((Date.now()-t0)/1000).toFixed(0)} s (capa ${((t1-t0)/1000).toFixed(0)}, folhetos ${((t2-t1)/1000).toFixed(0)}, avisos ${((t3-t2)/1000).toFixed(0)}, conversas ${((t4-t3)/1000).toFixed(0)}, caderno ${((Date.now()-t4)/1000).toFixed(0)}) · erros: ${n.logs.join(' | ').slice(0,300)||'nenhum'}`);
console.log(l.length?l.sort((a,b)=>b[1]-a[1]).slice(0,+process.env.LINHAS||45).map(([q,k,m])=>`  ${k} px · ${q} · ${process.env.POR?[...new Set(m.map(x=>x.split(' ')[0]))].join(' '):m.slice(0,3).join(', ')+(m.length>3?' e mais '+(m.length-3):'')}`).join('\n'):'  nada cortado');
await n.fecha();process.exit(0);
