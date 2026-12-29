// roda várias explorações ao mesmo tempo (4 trabalhadores)
import {Worker} from 'node:worker_threads';import path from 'node:path';import {fileURLToPath} from 'node:url';
const aqui=path.dirname(fileURLToPath(import.meta.url));
export function mina(n=4){const livres=[],fila=[],espera=new Map();let id=0;const ws=[...Array(n)].map(()=>{const w=new Worker(path.join(aqui,'explora.mjs'));w.on('message',m=>{const f=espera.get(m.id);espera.delete(m.id);livres.push(w);vai();f(m)});w.on('error',e=>{console.log('TRABALHADOR',e.message);process.exit(1)});livres.push(w);return w});
 const vai=()=>{while(livres.length&&fila.length){const{o,f}=fila.shift(),w=livres.pop();o.id=++id;espera.set(o.id,f);w.postMessage(o)}};
 return{pede:o=>new Promise(f=>{fila.push({o,f});vai()}),fim:()=>ws.forEach(w=>w.terminate())}}
