// parede invisível: em todo o mapa, andando e fechado na caixa, o calango esbarra em degrau que mal se vê? travas.mjs [altura máxima do degrau]
// Fica em pé em cada ponto de cada piso, vai para os dois lados e anota onde a pedra que o parou tem a beirada quase na altura do pé.
import {regras} from './regras.mjs';
const LIM=+(process.argv[2]||9);
const acha=regras(`
 machuca=espetou=()=>{};conversa=()=>{};interage=()=>{};perigoAqui=()=>null;
 return lim=>{const out=[];let pontos=0;
  for(const r of salas){cur=r;estado='jogo';p=novoCalango();entraSala(r,true);bichos=[];tralhas=[];fera=null;portaFechada=false;const X=r.x*T,Y=r.y*T,vistos=new Set();
   for(let x=8;x<r.w*T-8;x+=5){const pisos=new Set(),i=Math.floor(x/T);
    if(r.chao[x]<1e5)pisos.add(r.chao[x]);
    for(let j=2;j<r.h;j++){const c=bloco(r.x+i,r.y+j),a=bloco(r.x+i,r.y+j-1);if('#='.includes(c)&&!'#~'.includes(a)&&chaoEm(X+x,Y+j*T-8)>=Y+j*T-.01)pisos.add(j*T)}
    for(const y of pisos)for(const d of[-1,1])for(const corre of[0,1]){
     p=novoCalango();for(const k in teclas)teclas[k]=0;Object.assign(p,{gaveta:true,x:X+x-5,y:Y+y-20,vx:0,vy:0,rest:false,onGround:true,face:d,safe:{x:X+x-5,y:Y+y-20}});
     if(firme(Math.floor(p.x/T),Math.floor((p.y+2)/T))||firme(Math.floor((p.x+9.9)/T),Math.floor((p.y+2)/T)))continue;pontos++;
     mover(p,.45,7.5);if(!p.onGround)continue;
     teclas[d>0?'r':'l']=1;if(corre)toques.dash=1;
     for(let k=0;k<(corre?13:20);k++){const ax=p.x;p.wall=0;for(const q in toques)if(k)toques[q]=0;andaCalango();if(!p.wall)continue;
      const tx=Math.floor((d>0?p.x+p.w+1:p.x-1)/T),pe=p.y+p.h;let j=Math.floor((pe-.01)/T);if(!firme(tx,j))break;while(firme(tx,j-1)&&pe-j*T<40)j--;
      const alto=pe-j*T,livre=!firme(tx,j-1)&&!firme(tx,j-2);
      if(alto<=lim&&livre&&bloco(tx,j)!=='~'){const n=(tx-r.x)+','+(j-r.y)+','+d;if(!vistos.has(n)){vistos.add(n);out.push([r.id,r.nome,tx-r.x,j-r.y,d>0?'indo para a direita':'indo para a esquerda',corre?'na caixa':'andando',+alto.toFixed(1)])}}
      break}
    }}
  }return{out,pontos}}`);
const t=Date.now(),{out,pontos}=acha()(LIM);const por={};for(const o of out)(por[o[0]+' '+o[1]]??=[]).push(`${o[2]},${o[3]} ${o[4]} (${o[5]}, ${o[6]} px)`);
for(const k in por)console.log(k.padEnd(28)+por[k].length+': '+por[k].slice(0,4).join(' · ')+(por[k].length>4?' …':''));
console.log(`${out.length?'FALHA':'ok   '} ${out.length} degraus que travam em ${Object.keys(por).length} salas (${pontos} pontos, ${((Date.now()-t)/1000).toFixed(0)} s)`);process.exit(out.length?1:0);
