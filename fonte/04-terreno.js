/* ---------- o palco de cada sala: chão, paredes, tetos e prateleiras de pedra ---------- */
const ROCHA={s:'barro',f:'barro',o:'barro',l:'granito',a:'granito',n:'granito',g:'calcario',r:'calcario',t:'calcario',p:'calcario',c:'calcario',q:'calcario'};
/* nestas salas a prateleira é um objeto (galho, toldo, tábua), pintado à parte; nas outras é laje de pedra */
const SEM_LAJE=new Set(['s','f','o','n']);
/* trechos de prateleira (=) de uma sala */
function prateleiras(r){
 const out=[];
 r.g.forEach((l,j)=>{for(let i=0;i<r.w;i++)if(l[i]==='='){let k=i;while(k<r.w&&l[k]==='=')k++;out.push({i,j,n:k-i,esq:i>0&&l[i-1]==='#',dir:k<r.w&&l[k]==='#'});i=k}});
 return out;
}
function campoRocha(r){
 const w=r.w*T,h=r.h*T;
 return campoDe((x,y)=>{
  const i=x/T|0,j=y/T|0,c=r.g[j][i];
  if(c==='#')return true;if(c==='~')return false;
  return y>=r.chao[x|0];
 },w,h,2);
}
function campoLajes(r){
 const w=r.w*T,h=r.h*T,ls=prateleiras(r),m=new Uint8Array(w*h);
 for(const p of ls){
  const x0=p.i*T-(p.esq?6:1),x1=(p.i+p.n)*T+(p.dir?6:1),y0=p.j*T;
  for(let x=Math.max(0,x0);x<Math.min(w,x1);x++){
   const u=(x-x0)/(x1-x0),q=p.esq&&!p.dir?1-u:p.dir&&!p.esq?u:Math.sin(Math.PI*u);
   const t=5+5*q**.7+(liso(R.medio,(x+r.x*T)*1.8,p.j*37)-.5)*6;
   for(let y=y0;y<Math.min(h,y0+t);y++)m[y*w+x]=1;
  }
 }
 return ls.length?campoDe((x,y)=>m[(y|0)*w+(x|0)],w,h,1):null;
}
