// quem acaba de entrar numa sala apanha antes de poder reagir? chegada.mjs [quadros] [sala]
// Atravessa cada porta do jogo, para e olha (ou dá uns passos para dentro), várias vezes, e anota quem acertou o calango e quando.
import {regras} from './regras.mjs';
const LIM=+(process.argv[2]||75),SO=process.argv[3]||'';
const roda=regras(`
 let foi=null;const acha=(sx,porque)=>{if(foi)return;const cx=q=>q.x+q.w/2,perto_=[...bichos.filter(e=>e.vivo).map(e=>['bicho '+e.t,e]),...tralhas.filter(q=>q.fere).map(q=>['tiro '+(q.k||''),q])].sort((a,b)=>Math.hypot(cx(a[1])-p.x-5,a[1].y-p.y)-Math.hypot(cx(b[1])-p.x-5,b[1].y-p.y))[0];foi=porque||(perto_&&Math.hypot(cx(perto_[1])-p.x-5,perto_[1].y-p.y)<44?perto_[0]:'coisa da sala (pilão, fogo, água)')};
 machuca=sx=>{acha(sx);p.inv=9e9};espetou=()=>{acha(0,'espinho');p.inv=9e9};conversa=()=>{};interage=()=>{};
 return (LIM,SO)=>{const out=[];
  for(const r of salas)if(!SO||r.id===SO)for(const[nome,o]of Object.entries(r.portas))if(o.para){
   const q=SALA[o.para.sala],s=o.para.porta,jeitos=o.lado==='b'?['l','r']:['','anda'];let pior=null;
   for(const jeito of jeitos)for(let v=0;v<6;v++){
    for(const k in teclas)teclas[k]=0;derrotados.clear();cur=q;p=novoCalango();p.rest=false;p.cola=p.penas=false;estado='jogo';fera=null;tralhas=[];portaFechada=false;
    const dl=s.lado==='e'||s.lado==='d',X=q.x*T,Y=q.y*T;
    if(dl){p.x=s.lado==='d'?X+q.w*T-4.9:X-5.1;p.y=Y+Math.min(s.piso,(s.a+s.n)*T)-20;p.face=s.lado==='d'?1:-1;p.vx=p.face*2.4}
    else{p.x=X+(s.a+s.n*(jeito==='l'?.3:.7))*T-5;p.y=s.lado==='c'?Y-10.5:Y+q.h*T-9;p.vy=s.lado==='c'?-6:5}
    p.onGround=dl;foi=null;if(!atravessa()||cur!==r)continue;estado='jogo';fera=null; // chefe tem a apresentação dele
    const dir=o.lado==='e'?'r':o.lado==='d'?'l':o.lado==='b'?jeito:'';
    for(let k=0;k<LIM&&!foi;k++){for(const t in toques)toques[t]=0;teclas.l=teclas.r=0;if(dir&&(jeito==='anda'&&k<22||o.lado==='b'&&k<26))teclas[dir]=1;const s0=cur;passo();fera=null;if(estado!=='jogo')break;if(cur!==s0)break;if(foi){if(!pior||k<pior[0])pior=[k,foi,jeito];pior[3]=(pior[3]||0)+1}}
   }
   if(pior)out.push([r.id,r.nome,nome,o.lado,o.para.sala,...pior]);
  }
  // quem desce do caminhãozinho também chega: do lado da sineta, sem ninguém em cima
  for(const[id,[nome,x]]of Object.entries(PARADAS))if(!SO||id===SO){const o=naFileira(SALA[id],x+1.6);let pior=null;
   for(let v=0;v<6;v++){for(const k in teclas)teclas[k]=0;derrotados.clear();cur=SALA[id];p=novoCalango();p.rest=false;estado='jogo';fera=null;tralhas=[];portaFechada=false;p.x=o.x-5;p.y=o.y-20;entraSala(cur,true);foi=null;const X=p.x;
    for(let k=0;k<LIM&&!foi;k++){for(const t in toques)toques[t]=0;passo();fera=null;if(estado!=='jogo')break;if(foi&&(!pior||k<pior[0]))pior=[k,foi,'',(pior?.[3]||0)+1]}
    if(!foi&&(!cabe(p.x,p.y,10,19.9)||Math.abs(p.x-X)>1||!p.onGround))pior=[0,'lugar ruim para descer','',1]}
   if(pior)out.push([id,nome,'sineta','s','caminhão',...pior])}
  return out}`);
const t=Date.now(),L={e:'esquerda',d:'direita',c:'teto',b:'chão',s:'descendo do caminhão'},out=roda()(LIM,SO).sort((a,b)=>a[5]-b[5]);
for(const[id,nome,porta,lado,de,k,quem,jeito,vezes]of out)console.log(`${(id+' '+nome).padEnd(28)} porta ${porta} (${L[lado]}, vindo de ${de}): ${quem} aos ${(k/60).toFixed(2)} s${jeito==='anda'?', andando':''} (${vezes||1} de 12)`);
console.log(`${out.length?'FALHA':'ok   '} ${out.length} chegadas em que se apanha antes de ${(LIM/60).toFixed(2)} s (${((Date.now()-t)/1000).toFixed(0)} s)`);process.exit(out.length?1:0);
