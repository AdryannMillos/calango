// existe lugar de onde não se sai? node presos.mjs parte/de kit(,kit) sala* …   depois confirma cada suspeito partindo de lá · --semcarreira: como no começo do jogo, se a carreira for ganha depois
import {mina} from './mina.mjs';import {novo} from './jogador.mjs';
const J=novo(),[a,b]=process.argv[2].split('/').map(Number),kit=process.argv[3]==='nada'?[]:process.argv[3].split(','),so=process.argv.slice(4).filter(x=>!x.startsWith('--')),SEM=process.argv.includes('--semcarreira'),NV=SEM?0:1,PR=+(process.argv.find(x=>x.startsWith('--t='))||'--t=20').slice(4)*1000,M=mina(4),t0=Date.now();
const salas=J.salas.filter(r=>!so.length||so.some(q=>r.id===q||q.endsWith('*')&&r.id.startsWith(q.slice(0,-1)))).filter((r,i)=>i%b===a-1);let ruins=0,aberto=[];
await Promise.all(salas.map(async r=>{const portas=Object.values(r.portas).filter(o=>o.para).map(o=>o.nome);
 const v=await M.pede({sala:r.id,entradas:portas.length?portas:[{x:80,y:r.chao[80]}],poderes:kit,presos:1,certos:0,nivel:NV,semDash:SEM,prazo:PR,tampa:1});if(v.erro)return console.log(r.id,'ERRO',v.erro);
 if(v.estourou)aberto.push(r.id+(v.presos.length?`(${v.presos.length})`:''));
 // cada suspeito: partindo dali, com tempo próprio, acha uma saída?
 const maus=[],dúvida=[];await Promise.all(v.presos.map(async q=>{const w=await M.pede({sala:r.id,entradas:[q],poderes:kit,fuga:1,nivel:NV,semDash:SEM,prazo:12000,tampa:1,abertas:v.abertas});if(w.fugiu)return;(w.estourou?dúvida:maus).push((q.x/16|0)+','+((q.y-1)/16|0))}));
 if(maus.length||dúvida.length){ruins++;console.log(r.id.padEnd(4),r.nome.padEnd(24),maus.length?'PRESO '+maus.join(' '):'',dúvida.length?'não sei '+dúvida.join(' '):'')}}));
console.log('fim',a+'/'+b,'salas',salas.length,'com problema',ruins,aberto.length?'· busca cortada pelo tempo em '+aberto.join(' '):'',((Date.now()-t0)/1000).toFixed(0)+'s');process.exit(0);
