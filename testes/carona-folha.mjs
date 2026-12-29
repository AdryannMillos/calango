// as oito chegadas numa folha só: carona-folha.mjs saida.jpg [par,par...] (par = de>para)
import {jogo} from './base.mjs';
const[,,saida,lista='v1>a4,a4>v1,v1>g,g>k1,k1>u1,u1>e1,e1>b1,b1>w1',passo='fim']=process.argv,ps=lista.split(',').map(s=>s.split('>'));
const n=await jogo({w:1280,h:760,arq:process.env.ARQ||'jogo.html',salas:[]});
await n.js(`comeca(1);zera();if(filme)fechaFolheto();p.rest=false;p.garras=true;naVista=false;1`);
await n.canvas(saida,`(async()=>{const c=document.createElement('canvas'),W=760,H=430,ps=${JSON.stringify(ps)};c.width=W*2;c.height=H*Math.ceil(ps.length/2);const g=c.getContext('2d');let i=0;
 for(const[de,para]of ps){cur=SALA[de];estado='jogo';vaiDeCarona(para);while(!carona.aberta)andaCarona();
  for(let k=0;k<62;k++)andaCarona();if(!carona.chega)carona.chega=ESTRADA.ate(carona.x);if('${passo}'==='fim')for(let k=0;k<400&&!carona.parou;k++)andaCarona();else for(let k=0;k<+'${passo}';k++)andaCarona();
  desenhaViagem();const e=$('estrada'),x=i%2*W,y=(i/2|0)*H;g.fillStyle=ESTRADA.papel(carona);g.fillRect(x,y,W-6,H-6);g.drawImage(e,x,y,W-6,(W-6)*e.height/e.width);g.fillStyle='#1d1412';g.font='400 17px Rye,serif';QUADRAS[para].forEach((l,q)=>g.fillText(l,x+60+(q>>1)*330,y+372+(q&1)*26));
  $('viagem').hidden=true;$('viagem').classList.remove('on');ESTRADA.solta();fixas.delete(para);carona=null;estado='jogo';i++}
 return c})()`);
if(n.logs.length)console.log(n.logs.join('\n').slice(0,900));await n.fecha();process.exit(0);
