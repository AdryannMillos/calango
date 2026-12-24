// Junta as partes da pasta "fonte" em páginas de um arquivo só.
//   node monta.mjs                          faz as duas: docs/index.html (só o jogo) e oficina.html (jogo, ateliê, antes e depois)
//   node monta.mjs saida.html [--jogo]      faz só uma, no lugar pedido
//   --aberto                                deixa os nomes do jogo à vista, para testar
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const SITE='https://adryannmillos.github.io/calango/'; // endereço público, usado na prévia de quem recebe o link
const aqui=path.dirname(fileURLToPath(import.meta.url)),fonte=path.join(aqui,'fonte');
const partes=readdirSync(fonte).filter(f=>f.endsWith('.js')).sort();
const le=f=>readFileSync(path.join(fonte,f),'utf8').trimEnd();
const oficina=le('casca-oficina.html');
const pedaco=nome=>{const m=oficina.match(new RegExp(`<!--\\[${nome}\\]-->([^]*?)<!--\\[/${nome}\\]-->`));if(!m)throw new Error('falta a peça '+nome);return m[1]};

function monta(saida,soJogo){
 // os arquivos 01 a 08 só pintam: ficam entre as marcas "tinta" porque o ajudante (um Worker) usa esse pedaço sozinho
 const usa=partes.filter(f=>!(soJogo&&f.startsWith('17')));
 let js=['/*[tinta]*/',...usa.filter(f=>f<'09').map(le),'/*[/tinta]*/',...usa.filter(f=>f>='09').map(le)].join('\n\n');
 if(!process.argv.includes('--aberto'))js='{\n'+js+'\n}';
 // a página só do jogo usa a mesma tela, os mesmos botões e o mesmo estilo da oficina
 const estilo=()=>oficina.match(/<style>([^]*?)<\/style>/)[1].replace(/\/\*\[oficina\]\*\/[^]*?\/\*\[\/oficina\]\*\/\n?/g,'').trim();
 const casca=soJogo
  ?le('casca-jogo.html').replace('/*{estilo}*/',estilo).replace('<!--{quadro}-->',()=>pedaco('quadro')).replace('<!--{teclas}-->',()=>pedaco('teclas')).replace('<!--{pad}-->',()=>pedaco('pad')).replace('<!--{caderno}-->',()=>pedaco('caderno')).replace('<!--{nome}-->','<h1>Calango</h1>').replaceAll('__SITE__',SITE)
  :oficina.replace(/__ANTES_(\w)__/g,(_,q)=>'data:image/png;base64,'+readFileSync(path.join(fonte,`antes-${q}.png`)).toString('base64'));
 mkdirSync(path.dirname(saida),{recursive:true});writeFileSync(saida,casca.replace('/*__JOGO__*/',()=>js)+'\n');
 console.log(path.relative(aqui,saida).startsWith('..')?path.basename(saida):path.relative(aqui,saida),(readFileSync(saida).length/1024).toFixed(0)+' KB,',usa.length,'partes');
}
const pedido=process.argv.slice(2).find(a=>!a.startsWith('--')),soJogo=process.argv.includes('--jogo');
if(pedido)monta(path.resolve(pedido),soJogo);else{monta(path.join(aqui,'docs','index.html'),true);monta(path.join(aqui,'oficina.html'),false)}
