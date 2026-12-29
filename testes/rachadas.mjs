// paredes rachadas: com chifre quebram na carreira, dos dois lados, e ele passa; sem chifre, a pancada do palito tine e avisa
import {regras} from './regras.mjs';
const J=regras(`const sai=[];const solta=()=>{for(const k in teclas)teclas[k]=0;limpaToques()};
 for(const r of salas)for(const o of r.obs)if(o.k==='B')for(const lado of[-1,1]){const pes=[];for(let i=2;i<=6;i++)for(let j=o.y+1;j<=o.y+o.h+1;j++){const tx=lado>0?o.x-i:o.x+o.w-1+i,c=(a,b)=>r.g[b]?.[a]??'#';if('#=gT'.includes(c(tx,j))&&c(tx,j-1)==='.'&&c(tx,j-2)==='.')pes.push([tx,j,c(tx,j)])}
  let quebrou=0,passou=0,aviso=0,tine=0;const nao=[];
  for(const[tx,j,c]of pes){for(const chifre of[1,0]){p=novoCalango();p.hp=p.max=99;p.gaveta=true;p.chifre=!!chifre;vistos.clear();quebradas.clear();entraSala(r,true);bichos=[];fera=null;p.x=(r.x+tx)*T+3;p.y=r.y*T+(c==='g'?r.chao[(tx*T+8)|0]:j*T)-20;p.vx=p.vy=0;estado='jogo';solta();const s0=sons.tinido||0;
    for(let t=0;t<200;t++){solta();teclas[lado>0?'r':'l']=1;if(chifre&&t%40===12)toques.dash=1;if(!chifre&&t%30===12)toques.a=1;passo();msgT=0;if(cur!==r)break}
    const X=(p.x+5)/T-r.x,foi=cur!==r||(lado>0?X>o.x+o.w:X<o.x);
    if(chifre){if(quebradas.has(o.id))quebrou++;if(foi)passou++;else nao.push(tx+','+j)}else{if(diario.some(d=>/Parede rachada/.test(d)))aviso++;if((sons.tinido||0)>s0)tine++;diario.length=0;if(quebradas.has(o.id))nao.push('QUEBROU SEM CHIFRE')}}}
  sai.push(r.id+' '+r.nome+' '+o.id+(lado>0?' da esquerda':' da direita')+': '+pes.length+' lugares · quebrou '+quebrou+' · passou '+passou+' · sem chifre avisou '+aviso+', tiniu '+tine+(nao.length?' · NÃO: '+nao.join(' '):''))}
 return sai;`)();
console.log(J.join('\n'));process.exit(0);
