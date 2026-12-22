/* ---------- o mundo: salas em blocos de 16 unidades ----------
   #  rocha ou terra firme     =  prateleira (dá para subir por baixo)
   ^  espinheiro               ~  borda invisível (céu)
   g  chão ondulado            T  tampa da cacimba
   P  dentes de pedra (só fecham durante a luta)                         */
const T=16,WT=118,HT=64;
const salas=[];
function curva(pontos,w){
 const c=new Float32Array(w*T+1);
 for(let i=0;i<=w*T;i++){
  const x=i/T;let k=0;while(k<pontos.length-2&&x>pontos[k+1][0])k++;
  const a=pontos[k],b=pontos[k+1],t=trava((x-a[0])/(b[0]-a[0]),0,1);c[i]=mistura(a[1],b[1],t*t*(3-2*t))*T;
 }
 return c;
}
function sala(id,nome,x,y,w,h,clima,pontos,monta){
 const g=Array.from({length:h},()=>Array(w).fill('.'));
 const F=(a,b,c,d,ch='#')=>{for(let j=b;j<b+d;j++)for(let i=a;i<a+c;i++)if(g[j]&&i>=0&&i<w)g[j][i]=ch};
 const chao=curva(pontos,w);
 F(0,0,w,1);F(0,0,1,h);F(w-1,0,1,h);
 for(let i=0;i<w;i++){let baixo=0;for(let k=i*T;k<=(i+1)*T;k++)baixo=Math.max(baixo,chao[k]);for(let j=0;j<h;j++)if(j*T>=baixo-.01)g[j][i]='g'}
 F(0,h-1,w,1);monta(F);
 for(let k=0;k<chao.length;k++){const i=Math.min(w-1,Math.floor(k/T));if(g[h-1][i]!=='#')chao[k]=1e6}
 salas.push({id,nome,x,y,w,h,clima,g,chao});
}
sala('s','Terreiro',70,28,48,18,'dourada',[[0,16],[11,16],[15,15.3],[23,15],[28,15.4],[33,16],[38,15.6],[43,15],[48,15]],F=>{
 F(1,0,46,1,'~');F(0,0,1,12);F(1,0,2,10);F(3,0,2,6);F(0,12,1,4,'.');
 F(5,16,2,2);F(10,16,2,2);F(7,16,3,2,'.');F(7,16,3,1,'T');
 F(14,13,2,1,'=');F(17,11,4,1,'=');F(24,9,4,1,'=');F(29,7,4,1,'=');F(34,9,3,1,'=');F(38,12,3,1,'=');
 // a travessa da cacimba, o toldo da banca e o alto do portão parecem dar pé, então dão
 F(7,13,3,1,'=');F(26,12,4,1,'=');F(42,7,3,1,'=');
 F(45,0,3,18);
});
sala('l','Lajedo',30,26,40,20,'poente',[[0,18],[18,18],[22,17.6],[30,17.6],[35,17.4],[38,18],[40,18]],F=>{
 F(4,0,15,1,'~');F(39,14,1,4,'.');F(0,1,1,3,'.');F(4,0,3,13);F(1,4,3,1,'=');F(2,9,2,1,'=');
 // espinheiro estreito: um pulo comum passa por cima
 F(12,17,3,1,'^');
 // morro de pedra no meio do caminho: quem passa por ele já está na altura da subida
 F(21,15,10,3);F(24,12,4,3);
 // a subida, e o buraco no teto que dá no Lajedo alto
 F(19,0,20,1);F(19,1,4,2);F(34,1,5,3);F(38,3,1,6);F(28,0,6,1,'.');F(35,9,4,2);
 F(29,9,4,1,'=');F(24,6,4,1,'=');F(28,3,4,1,'=');
});
sala('a','Lajedo alto',36,0,34,26,'luar',[[0,24],[34,24]],F=>{
 // o buraco tem seis blocos: metade é uma laje fina (sobe-se por dentro dela), metade fica aberta para descer
 F(1,0,32,1,'~');F(33,0,1,12,'#');F(20,24,10,2);F(22,24,6,2,'.');F(22,24,3,1,'=');
 F(1,23,16,1,'^');F(15,21,4,1,'=');F(9,18,4,1,'=');F(3,15,4,1,'=');F(9,12,4,1,'=');F(15,9,4,1,'=');F(1,6,11,2);
 F(28,3,1,17);F(29,16,1,1,'=');F(31,11,2,1,'=');F(29,6,2,1,'=');
});
sala('g','Boca da gruta',0,24,30,40,'gruta',[[0,38],[4,37.7],[11,38],[17,37.4],[24,37.7],[28,38],[30,38]],F=>{
 F(0,0,30,2);F(29,3,1,3,'.');F(21,6,9,2);F(24,8,6,2);F(15,9,4,1,'=');F(1,12,11,2);F(1,14,6,2);F(14,15,4,1,'=');F(20,18,10,2);F(24,20,6,2);
 F(14,21,4,1,'=');F(1,24,11,2);F(1,26,7,2);F(14,27,4,1,'=');F(20,30,10,2);F(13,33,4,1,'=');F(6,35,4,3);F(29,34,1,4,'.');
});
sala('p','Salão das pinturas',30,46,52,18,'gruta',[[0,16],[5,15.7],[12,15.4],[20,15.6],[28,15.3],[36,15.7],[42,16],[45,16.4],[50,16.4],[52,16.4]],F=>{
 F(0,0,52,2);F(0,12,1,4,'.');F(50,0,2,18);
 // o salão da onça: duas paredes que descem do teto, com uma passagem embaixo de cada uma
 F(12,2,3,9);F(37,2,3,9);F(14,11,1,5,'P');F(37,11,1,5,'P');
 F(3,11,4,1,'=');F(1,7,4,1);F(8,8,3,1,'=');F(42,13,2,4);F(47,10,3,1,'=');F(42,7,3,1,'=');F(47,4,3,1,'=');F(47,0,3,2,'.');F(47,1,3,1,'=');
});
const SALA=Object.fromEntries(salas.map(r=>[r.id,r]));

let cur=null,tampaAberta=false,portaFechada=false;
const salaEm=(tx,ty)=>{if(cur&&tx>=cur.x&&tx<cur.x+cur.w&&ty>=cur.y&&ty<cur.y+cur.h)return cur;for(const r of salas)if(tx>=r.x&&tx<r.x+r.w&&ty>=r.y&&ty<r.y+r.h)return r;return null};
const bloco=(tx,ty)=>{const r=salaEm(tx,ty);if(!r)return'#';const c=r.g[ty-r.y][tx-r.x];return c==='T'&&tampaAberta?'.':c==='P'?portaFechada?'#':'.':c};
const firme=(tx,ty)=>{const c=bloco(tx,ty);return c==='#'||c==='~'};
/* altura do chão ondulado embaixo (ou em volta) de um ponto */
function chaoEm(x,y){const r=salaEm(Math.floor(x/T),Math.floor(y/T));if(!r)return 1e6;const v=r.chao[Math.floor(x-r.x*T)];return v>1e5?1e6:v+r.y*T}
/* posição no mundo a partir de blocos da sala; sem y, encosta no chão ondulado */
const P=(id,lx,ly)=>{const r=SALA[id],x=(r.x+lx)*T;return{x,y:ly===undefined?r.y*T+r.chao[Math.round(lx*T)]:(r.y+ly)*T}};
/* posição no mundo a partir da sala, em unidades; sem y, encosta no chão */
const em=(id,x,y)=>({sala:id,x:SALA[id].x*T+x,y:SALA[id].y*T+(y===undefined?SALA[id].chao[x|0]:y)});
const teto=(id,x,y)=>{const r=SALA[id],i=Math.floor(x/T);let j=Math.floor(y/T);while(j>0&&r.g[j][i]!=='#')j--;return(j+1)*T};

const redes=[em('s',368),em('g',57)];
