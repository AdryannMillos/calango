// tempo de cada quadro (conta + desenho) em salas pesadas. fps.mjs arquivo largura,altura[,dpr,movel] freio sala…
import {jogo} from './base.mjs';
const[,,arq,tam,freio,...S]=process.argv,[w,h,dpr=1,mov=0]=tam.split(',').map(Number);const n=await jogo({w,h,dpr,movel:!!mov,arq});const J=c=>n.js(c);
await J("comeca(1);feitos&&feitos.add&&feitos.add('abertura');for(const k in PODERES)p[k]=true;1").catch(()=>J("comeca();1"));const out=[];
for(const id of S){await J(`p.rest=false;p.vx=p.vy=0;(()=>{const r=SALA['${id}'];let x=Math.round(r.w*T/2);p.x=r.x*T+x-5;p.y=(r.y)*T+r.chao[Math.min(r.chao.length-1,x)]-p.h-2;p.safe={x:p.x,y:p.y};p.inv=99999;estado='jogo';entraSala(r,true)})();1`);
 for(let k=0;k<400&&!await J(`!!cena['${id}']&&estado!=='espera'`);k++)await n.espera(40);await n.espera(+(process.env.ESP||500));
 await n.cmd('Emulation.setCPUThrottlingRate',{rate:+freio});
 const v=await J(`(async()=>{let a=0,b=0,q=0,pior=0;const t0=performance.now();while(performance.now()-t0<${process.env.MS||1500}){const x=performance.now();passo();const y=performance.now();desenha(1);const z=performance.now();a+=y-x;b+=z-y;pior=Math.max(pior,z-x);q++;await new Promise(r=>setTimeout(r,0))}return[(a/q).toFixed(2),(b/q).toFixed(2),pior.toFixed(1),q]})()`);
 await n.cmd('Emulation.setCPUThrottlingRate',{rate:1});out.push(id.padEnd(4)+' conta '+v[0]+' ms · desenho '+v[1]+' ms · pior '+v[2]+' ('+v[3]+')')}
console.log(arq,tam,'freio',freio+'x\n '+out.join('\n '));console.log(n.logs.join('\n').slice(0,500)||'sem avisos');await n.fecha();process.exit(0);
