// todos os arquivos do jogo dividem os mesmos nomes: função repetida apaga a outra sem avisar, e desenho repetido em BI também.
//   node testes/nomes.mjs
import {readdirSync,readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const pasta=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','fonte'),dono={},BI={};let ruim=0;
const conta=(onde,nome,f)=>{if(onde[nome]){console.log(`FALHA nome repetido: ${nome} em ${onde[nome]} e em ${f}`);ruim++}else onde[nome]=f};
for(const f of readdirSync(pasta).filter(f=>f.endsWith('.js')).sort()){
 const s=readFileSync(path.join(pasta,f),'utf8').replace(/\r\n/g,'\n');
 for(const[,n]of s.matchAll(/^(?:async )?function\*? ?([\w$]+)/gm))conta(dono,n,f);
 // const e let do lado de fora, com um nome só ou o primeiro da linha (os outros o próprio navegador acusa)
 for(const[,n]of s.matchAll(/^(?:const|let|var) ([\w$]+)/gm))conta(dono,n,f);
 for(const[,n]of s.matchAll(/^ ?BI\.([\w$]+)=/gm))conta(BI,n,f);
}
// as duas páginas inteiras, como o navegador lê: o jogo, e a de trabalho, que leva também os arquivos 17
for(const[pagina,usa]of[['jogo',f=>!f.startsWith('17')],['oficina',()=>true]]){const tudo=readdirSync(pasta).filter(f=>f.endsWith('.js')&&usa(f)).sort().map(f=>readFileSync(path.join(pasta,f),'utf8')).join('\n');
 try{new vm.Script('(async()=>{'+tudo+'\n})')}catch(e){console.log(`FALHA a página ${pagina} nem abre: ${e.message}`);ruim++}}
console.log(ruim?`${ruim} nome(s) repetido(s)`:`ok nenhum nome repetido (${Object.keys(dono).length} nomes, ${Object.keys(BI).length} desenhos)`);process.exit(ruim?1:0);
