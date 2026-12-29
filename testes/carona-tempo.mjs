// quanto dura cada viagem no relógio de verdade, e quantos quadros por segundo a gravura faz
import {jogo} from './base.mjs';
const n=await jogo({w:1280,h:760,arq:process.env.ARQ||'jogo.html',salas:[]});
const rota=process.argv.slice(2);
await n.js(`comeca(1);zera();if(filme)fechaFolheto();p.rest=false;for(const k in PARADAS)pontos.add(k);entraSala(SALA['${rota[0]}'],true);estado='jogo';1`);
await n.js(`(async()=>{for(let i=0;i<200&&estado==='espera';i++)await new Promise(r=>setTimeout(r,50))})()`);
for(let i=1;i<rota.length;i++){
 const r=await n.js(`(async()=>{for(let i=0;i<400&&(estado!=='jogo'||escuro>0);i++)await new Promise(r=>setTimeout(r,30));const a=performance.now();vaiDeCarona('${rota[i]}');let pronta=cena['${rota[i]}']?0:-1,q=0,ab=0,ult=0,pior=0,lento=0;while(carona&&performance.now()-a<20000){await new Promise(requestAnimationFrame);const t=performance.now();if(pronta<0&&cena['${rota[i]}'])pronta=t-a;if(carona?.aberta){if(!ab)ab=t;else{q++;const d=t-ult;if(d>pior)pior=d;if(d>34)lento++}ult=t}}const b=performance.now();return 'pintou em '+(pronta/1000).toFixed(1)+' s, abriu em '+((ab-a)/1000).toFixed(1)+' s, chegou em '+((b-a)/1000).toFixed(1)+' s; '+(q/((b-ab)/1000)).toFixed(0)+' quadros/s, pior espaço '+pior.toFixed(0)+' ms, espaços grandes '+lento+'; esperou depois: '+(estado==='espera')+' '+cur.id})()`);
 console.log(rota[i-1]+' > '+rota[i],r);
}
if(n.logs.length)console.log(n.logs.join('\n').slice(0,900));await n.fecha();process.exit(0);
