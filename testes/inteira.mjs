// a sala inteira como o jogo a mostra, juntando telas da câmera: inteira.mjs saida.jpg sala [escala]
import {jogo} from './base.mjs';
const[,,saida,id,esc='1.4']=process.argv,n=await jogo({w:1000,h:700,arq:process.env.ARQ||'jogo.html',salas:[id]});
await n.js(`comeca(1);zera();if(filme)fechaFolheto();p.rest=false;naVista=false;1`);
await n.canvas(saida,`(async()=>{const r=SALA['${id}'],s=${+esc},c=document.createElement('canvas');c.width=r.w*T*s;c.height=r.h*T*s;const g=c.getContext('2d');entraSala(r,true);estado='jogo';escuro=0;p.x=r.x*T-900;p.y=r.y*T;tremor=0;
 for(let y=0;y<r.h*T;y+=VH)for(let x=0;x<r.w*T;x+=VW){const X=Math.min(x,r.w*T-VW),Y=Math.min(y,r.h*T-VH);camX=camAX=r.x*T+X;camY=camAY=r.y*T+Y;for(const e of bichos){e.px=e.x;e.py=e.y}escuro=0;desenha(1);g.drawImage(cv,X*s,Y*s,VW*s,VH*s)}
 g.font='13px sans-serif';for(let i=0;i<r.w;i+=2){g.fillStyle=i%10?'rgba(255,255,255,.55)':'#ff0';g.fillText(i,i*T*s,12)}for(let i=0;i<r.h;i+=2){g.fillStyle=i%10?'rgba(255,255,255,.55)':'#ff0';g.fillText(i,2,i*T*s+4)}return c})()`);
if(n.logs.length)console.log(n.logs.join('\n').slice(0,500));await n.fecha();process.exit(0);
