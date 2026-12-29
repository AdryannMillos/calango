// mede cada pedaço de pintura feito sem respirar e os engasgos sentidos por quem joga
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import path from 'node:path';
import {jogo,FOTOS} from './base.mjs';
const lento=+process.argv[2]||1;let s=readFileSync(path.join(FOTOS,'..','oficina.html'),'utf8');
const a='const pausa=()=>new Promise(';if(!s.includes(a))throw 'mudou';
s=s.replace(a,"globalThis.pedacos=[];let ultP=0;const pausa=()=>{const t=performance.now();if(ultP)pedacos.push([t-ultP,new Error().stack.split('\\n').slice(2,5).map(l=>(l.match(/at (?:async )?(\\S+) .*?:(\\d+):\\d+/)||[,l]).slice(1).join(':')).join(' < ')]);return pausa0().then(()=>{ultP=performance.now()})};const pausa0=()=>new Promise(");
const arq='eng-'+process.pid+'.html';writeFileSync(path.join(FOTOS,'..',arq),s);
const t0=Date.now(),n=await jogo({w:1100,h:900,arq,antes:(process.argv[3]==='sozinho'?'delete window.Worker;window.Worker=undefined;':'')});
const capa=Date.now()-t0;if(lento>1)await n.cmd('Emulation.setCPUThrottlingRate',{rate:lento});
await n.js("pedacos.length=0;comeca(1);teclas.r=1;window.vaos=[];window.pronta={};{let u=performance.now();const f=()=>{const a=performance.now();vaos.push(a-u);u=a;for(const r of salas)if(cena[r.id]&&!pronta[r.id])pronta[r.id]=Math.round(a-t1);requestAnimationFrame(f)};requestAnimationFrame(f)}window.t1=performance.now();1");
for(let i=0;i<80;i++){await n.espera(100);if(i>40&&await n.js('salas.every(r=>cena[r.id])'))break;if(i===20)await n.js('teclas.r=0;teclas.l=1;1')}
console.log((process.argv[3]||'com ajudante')+': capa em '+capa+' ms; salas prontas (ms depois de jogar): '+await n.js('JSON.stringify(pronta)')+' ajudante '+await n.js("ajuda?'ainda trabalhando':'dispensado'"));
const r=JSON.parse(await n.js("JSON.stringify({seg:(performance.now()-t1)/1000,quadros:vaos.length,v34:vaos.filter(v=>v>34).length,v60:vaos.filter(v=>v>60).length,v120:vaos.filter(v=>v>120).length,pior:Math.max(...vaos),longos:pedacos.slice().sort((a,b)=>b[0]-a[0]).slice(0,3).map(q=>[Math.round(q[0]),q[1]]),soma:pedacos.reduce((s,q)=>s+q[0],0),n:pedacos.length,acima:pedacos.filter(q=>q[0]>12).reduce((s,q)=>s+q[0],0)})"));
console.log(`x${lento}: jogou ${r.seg.toFixed(1)} s, ${r.quadros} quadros; acima de 34 ms: ${r.v34}, de 60: ${r.v60}, de 120: ${r.v120}; pior ${r.pior.toFixed(0)} ms | pedaços ${r.n}, soma ${Math.round(r.soma)} ms, em pedaços longos ${Math.round(r.acima)} ms`);
for(const l of r.longos)console.log(' ',l[0],'ms',l[1]);console.log(n.logs.join('\n'));await n.fecha();unlinkSync(path.join(FOTOS,'..',arq));
