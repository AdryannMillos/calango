// cada bicho em pé e, ao lado, o corpo dele no chão
import {jogo} from './base.mjs';
const n=await jogo({w:1000,h:700,arq:process.env.ARQ||'jogo.html',salas:[]});
await n.js("comeca(1);zera();if(filme)fechaFolheto();1");
await n.canvas('corpos.jpg',`(async()=>{const ts=[...new Set(ondeBichos.map(d=>d.t))],C=8,W=110,H=76,Z=2,c=document.createElement('canvas');c.width=C*W*Z;c.height=Math.ceil(ts.length/C)*H*Z;const g=c.getContext('2d');g.fillStyle='#8f97a2';g.fillRect(0,0,c.width,c.height);
 ts.forEach((t,i)=>{const D=MOB[t],b=D||BICHO[t],X=(i%C)*W,Y=(i/C|0)*H,e={t,w:b.w,h:b.h,k:1,dir:1,modo:D?.modo||'anda',vivo:true,brilho:0,mt:10,arma:0,bote:0,merg:0,ft:10,vx:0,vy:0,kx:0,onGround:true,vist:1,x:0,y:0,ox:0,oy:0,a:0,b:200};D?.nasce?.(e);e.vist=1;e.some=false;if(e.modo==='finge'||e.modo==='some'||e.modo==='fundo'||e.modo==='caido')e.modo='anda';
  const poe=f=>{g.save();g.setTransform(Z,0,0,Z,X*Z,Y*Z);f();g.restore()};
  poe(()=>{g.strokeStyle='#2c2f36';g.lineWidth=1;g.beginPath();g.moveTo(2,H-14);g.lineTo(W-2,H-14);g.stroke();g.fillStyle='#fff';g.font='8px sans-serif';g.fillText(t+' '+((BICHARIO[t]||[])[0]||'')+(SEM_CORPO.has(t)?' (sem corpo)':''),3,9)});
  poe(()=>{const x=28-e.w/2,y=H-14-e.h;e.x=e.ox=x;e.y=e.oy=y;e.bx=28;e.by=H-14;try{desenhaBicho(g,e,x,y)}catch(q){}});
  poe(()=>{try{desenhaCaido(g,{...e,x:82-e.w/2,y:H-14-e.h,deitou:1,frio:1,gira:0,vida:1})}catch(q){g.fillText('ERRO '+q.message,40,30)}})});
 return c})()`);
if(n.logs.length)console.log(n.logs.join('\n').slice(0,500));await n.fecha();process.exit(0);
