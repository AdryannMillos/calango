// cada moeda, uma por uma: o calango consegue encostar nela? E quanto espaço ele tem em volta?
// moedas.mjs [garras 0|1]  — conta parada: em que posições o corpo dele cabe e toca a moeda
import {regras} from './regras.mjs';
const r=regras(`return ()=>{const o=listaOuro(),fora=[];for(const m of o){cur=SALA[m.sala];const mx=m.x-cur.x*T,my=m.y-cur.y*T;let cabe=0,tot=0;
 for(let dx=-9;dx<=5;dx++)for(let dy=-19;dy<=5;dy++){const x=m.x+dx,y=m.y+dy;tot++;let ok=true;for(let ty=Math.floor(y/T);ty<=Math.floor((y+19.99)/T);ty++)for(let tx=Math.floor(x/T);tx<=Math.floor((x+9.99)/T);tx++)if(firme(tx,ty))ok=false;if(chaoEm(x+5,y+10)<y+20-.01)ok=false;if(ok&&bate({x,y,w:10,h:20},m))cabe++}
 fora.push([m.sala,m.id,Math.round(mx),Math.round(my),cabe,tot])}return fora}`)();
const l=r();for(const x of l)console.log((x[4]<x[5]*.35?'APERTADA ':'         ')+x.slice(0,2).join(' ').padEnd(8)+' em '+(x[2]+','+x[3]).padEnd(9)+' cabe em '+x[4]+' de '+x[5]);
process.exit(0);
