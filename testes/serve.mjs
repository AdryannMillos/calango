// mostra o jogo em http://localhost:8123, só para este computador. node testes/serve.mjs [porta]
//   /oficina        a página de trabalho, com atalhos
//   /amostra/nome   uma ideia ainda em conversa, guardada em amostras/nome.html (pasta fora do git): não faz parte do jogo
import {createServer} from 'node:http';import {readFileSync,existsSync,statSync} from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const docs=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','docs'),porta=+(process.argv[2]||process.env.PORT||8123),TIPO={'.html':'text/html; charset=utf-8','.png':'image/png','.jpg':'image/jpeg'};
function arquivo(url){
 const c=decodeURIComponent(new URL(url,'http://x').pathname),amostra=c.match(/^\/amostra\/([\w-]+)\/?$/);
 if(c==='/oficina')return path.join(docs,'..','oficina.html');
 if(amostra)return path.join(docs,'..','amostras',amostra[1]+'.html');
 const f=path.join(docs,path.normalize(c).replace(/[\\/]$/,'')||'.'),a=existsSync(f)&&statSync(f).isDirectory()?path.join(f,'index.html'):f;return a.startsWith(docs)?a:null;
}
createServer((q,r)=>{let a=null;try{a=arquivo(q.url)}catch{}if(!a||!existsSync(a)){r.writeHead(404,{'content-type':'text/plain; charset=utf-8'});r.end('não achei');return}r.writeHead(200,{'content-type':TIPO[path.extname(a)]||'application/octet-stream','cache-control':'no-store'});r.end(readFileSync(a))}).listen(porta,'127.0.0.1',()=>console.log('jogo em http://localhost:'+porta));
