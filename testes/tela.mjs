// foto da página de verdade, com a lente de vidro (brilho, bordas) por cima, como a pessoa vê: tela.mjs saida.png sala:x,y [recorte x,y,w,h em unidades do jogo] [aumento]
import {jogo} from './base.mjs';
const[,,saida,lug,corte='',aum='1']=process.argv,[id,xy]=lug.split(':'),[x,y]=(xy||'').split(',').map(Number),C=corte?corte.split(',').map(Number):null;
const n=await jogo({w:1280,h:720,arq:process.env.ARQ||'jogo.html',salas:[id]});
await n.js(`comeca(1);if(filme)fechaFolheto();{const r=SALA['${id}'];p.x=r.x*T+${x}*T-5;p.y=(${isNaN(y)?`r.y*T+alturaDe(r,${x})`:`r.y*T+${y}*T`})-20;p.vx=p.vy=0;p.rest=false;entraSala(r,true);derrotados.clear();bichos=[];p.inv=9999;p.safe={x:p.x,y:p.y};segue(1)}naVista=true;1`);
await n.espera(1500);await n.js(`p.inv=0;1`);await n.espera(200);
const q=await n.js(`(()=>{const c=[...document.querySelectorAll('canvas')].filter(c=>c.offsetWidth>300).pop(),b=c.getBoundingClientRect();return[b.left,b.top,b.width,b.height,camX-cur.x*T,camY-cur.y*T]})()`);
const e=q[2]/400,clip=C?{x:q[0]+(C[0]-q[4])*e,y:q[1]+(C[1]-q[5])*e,width:C[2]*e,height:C[3]*e,scale:+aum}:{x:q[0],y:q[1],width:q[2],height:q[3],scale:+aum};
const d=await n.cmd('Page.captureScreenshot',{format:'png',clip});(await import('node:fs')).writeFileSync((await import('node:path')).join((await import('./nav.mjs')).FOTOS,saida),Buffer.from(d.data,'base64'));
console.log(JSON.stringify(q.map(v=>Math.round(v))),n.logs.join(' ').slice(0,300));await n.fecha();process.exit(0);
