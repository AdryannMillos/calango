// fotos do jogo como a pessoa vê, com o calango em pé onde se pedir: foto.mjs saida.jpg sala:x,y [sala:x,y …]   (x e y em blocos; y é a fileira do pé)
// opções no ar: COLUNAS=2 ESC=2 (tamanho) MOSTRA=1 (deixa placa e aviso aparecerem) OLHA=1 (olhando para cima)
import {jogo} from './base.mjs';
const[,,saida,...lug]=process.argv,L=lug.map(s=>{const[id,xy]=s.split(':'),[x,y]=(xy||'').split(',').map(Number);return{id,x,y}}),esc=+(process.env.ESC||2),col=+(process.env.COLUNAS||Math.min(2,L.length));
const n=await jogo({w:1000,h:700,arq:process.env.ARQ||'jogo.html',salas:[...new Set(L.map(l=>l.id))]});
await n.js(`comeca(1);zera();if(filme)fechaFolheto();p.rest=false;naVista=false;1`);
await n.canvas(saida,`(async()=>{const zz_L=${JSON.stringify(L)},s=${esc},co=${col},c=document.createElement('canvas');c.width=co*VW*s+(co-1)*6;c.height=Math.ceil(zz_L.length/co)*(VH*s+6);const g=c.getContext('2d');
 for(let i=0;i<zz_L.length;i++){const q=zz_L[i],r=SALA[q.id];entraSala(r,true);for(let k=0;k<400&&!cena[q.id];k++){apressa(q.id);await new Promise(f=>setTimeout(f,60))}estado='jogo';p.x=r.x*T+q.x*T-5;p.y=(q.y===undefined||isNaN(q.y)?r.y*T+alturaDe(r,q.x):r.y*T+q.y*T)-20;p.vx=p.vy=0;p.onGround=true;p.px=p.x;p.py=p.y;p.inv=0;p.rest=false;tremor=0;escuro=0;p.olha=${process.env.OLHA?44:0};
  ${process.env.MOSTRA?'for(let k=0;k<20;k++)passo();':''}segue(1);camAX=camX;camAY=camY;for(const e of bichos){e.px=e.x;e.py=e.y}for(let k=0;k<4;k++){quadro+=5;desenha(1)}
  g.drawImage(cv,(i%co)*(VW*s+6),(i/co|0)*(VH*s+6),VW*s,VH*s)}return c})()`);
if(n.logs.length)console.log(n.logs.join('\n').slice(0,900));await n.fecha();process.exit(0);
