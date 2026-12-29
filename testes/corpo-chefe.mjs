// cada chefe em várias poses, com a área que apanha riscada por cima: corpo-chefe.mjs saida.jpg chefe...
import {jogo} from './base.mjs';
const [out,...quem]=process.argv.slice(2),n=await jogo({w:1000,h:700,arq:process.env.ARQ||'jogo.html',salas:[]});
await n.js("comeca(1);zera();if(filme)fechaFolheto();1");
await n.canvas(out,`(async()=>{const W=170,H=130,Z=1.5,C=8,q=${JSON.stringify(quem)},c=document.createElement('canvas');c.width=W*Z*C;c.height=H*Z*q.length;const g=c.getContext('2d');g.fillStyle='#8a93a0';g.fillRect(0,0,c.width,c.height);let l=0;
 for(const id of q){const D=CHEFES[id];vencidas.clear();lutas[D.id]=1;p.garras=p.penas=p.chifre=true;p.hp=p.max=99;cena[D.sala]||apressa(D.sala);while(!cena[D.sala])await new Promise(r=>setTimeout(r,60));
  entraSala(SALA[D.sala],true);estado='jogo';p.x=ARENA.meio-5;p.y=chaoEm(ARENA.meio,cur.y*T+40)-20;comecaLuta();estado='jogo';const M={};let i=0;
  for(let k=0;k<6000&&i<C;k++){p.inv=60;p.hp=99;p.rest=false;p.knock=0;const L=ARENA.x1-ARENA.x0;p.x=ARENA.x0+30+(L-60)*(.5+.5*Math.sin(k*.004));p.y=chaoEm(p.x+5,cur.y*T+cur.h*T*.5)-20;if(k===1200){fera.hp=fera.max*.45;if(!fera.dois){fera.dois=true;fera.def.metade(fera,fera.x+fera.w/2)}}if(fera.hp<fera.max*.3)fera.hp=fera.max*.45;
   andaFera();andaTralhas();if(estado!=='jogo')estado='jogo';const f=fera;f.px=f.x;f.py=f.y;const ch=f.modo;M[ch]=(M[ch]||0)+1;if(M[ch]!==12||!podeBater())continue;
   const X=(i%C)*W*Z,Y=l*H*Z,ax=f.x+f.w/2,ay=f.y+f.h/2-10;g.save();g.beginPath();g.rect(X,Y,W*Z,H*Z);g.clip();g.translate(X+W*Z/2,Y+H*Z/2);g.scale(Z,Z);g.translate(-ax,-ay);NA_TELA[f.id].desenha(g,f,f.x+f.w/2,f.y+f.h);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.lineWidth=1;g.strokeStyle='#ff2020';const bs=typeof corpoFera==='function'?corpoFera():[caixaFera()];for(const b of bs)g.strokeRect(b.x,b.y,b.w,b.h);g.strokeStyle='#ffe000';g.strokeRect(f.x,f.y,f.w,f.h);g.restore();g.fillStyle='#fff';g.font='13px sans-serif';g.fillText(id+' '+ch,X+4,Y+14);i++}l++}
 return c})()`);
if(n.logs.length)console.log(n.logs.join('\n').slice(0,500));await n.fecha();process.exit(0);
