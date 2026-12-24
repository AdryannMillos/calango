/* ---------- as ligações: que porta dá em que porta ---------- */
const LIGA=`s.e1-l1.d1 l1.e2-l.d1 s.d1-v1.e1 v1.d1-f.e1 s.b1-c.c1 v1.c1-v2.b1 v2.e1-v3.d1 v2.d1-v7.e1 v7.b1-f.c1 v1.b1-v4.c1 v4.e1-v5.d1 v5.b1-v6.c1 f.b1-o.c1 o.e1-q.d1 o.d1-v8.e1 f.d1-k1.e1
l.c1-a.b1 a.d1-n.e1 n.b1-s.c1 l.e1-l2.d1 l2.e1-g.d1 a.e1-a1.d2 a1.c1-a2.b1 a2.e1-a3.d1 a2.d1-a4.e1 n.d1-n1.e1 n1.b1-v2.c1 a1.e1-b1.d1
g.e1-g1.d1 g.d2-p1.e1 g.b1-r.c1 g1.b1-g2.c1 g1.e1-g6.d1 g2.d1-g3.e1 g3.d1-r.e1 g2.b1-g4.c1 g4.d1-g5.e1 r.d1-t.e1 r.b1-g5.c1 t.c1-c.b1 g5.b1-w1.c1
p1.d1-p.e1 p1.b1-p2.c1 p2.d1-p3.e2 p3.d1-q1.e1 p.d1-c.e1 c.d1-q.e1 q.b1-q1.c1 q1.d1-q2.e1
k1.d1-k2.e1 k2.d2-k3.e1 k2.b1-k9.c1 k2.c1-k10.b1 k3.d1-k4.e1 k3.c1-k6.b1 k3.b1-k7.c1 k3.d2-e1.e1 k4.d1-u1.e1 v8.d1-k9.e1 k9.d1-k5.e1 k9.b1-k8.c1 k8.d1-u8.e1
u1.d1-u2.e1 u2.d1-u3.e1 u2.b1-u8.c1 u3.b1-u4.c1 u3.d1-u5.e1 u4.e2-u9.d1 u5.c1-u6.b1 u6.d1-u7.e1 u8.d1-u5.e2 u8.b1-u10.c1
e1.d1-e2.e1 e2.d1-e3.e1 e2.c1-e6.b1 e3.d1-e4.e1 e4.b1-e5.c1 e5.e1-e9.d1 e6.c1-e7.b1 e6.d1-e8.e1 e6.e1-e10.d1
b1.e1-b2.d1 b2.e1-b3.d1 b2.b1-b8.c1 b3.e1-b5.d1 b3.c1-b4.b1 b4.d1-b9.e1 b5.e1-b6.d1 b6.b1-b10.c1 b10.e1-b7.d1
w1.d1-w2.e1 w2.d1-w3.e1 w3.b1-w4.c1 w3.d1-w5.e1 w5.b1-w8.c1 w8.d1-w6.e1
v4.d1-z1.e1 v3.e1-z2.d1 l1.e1-z3.d1 a1.d1-z4.e1 g1.d2-z5.e1 p3.e1-z6.d1 k2.d1-z7.e1 k6.e1-z8.d1 u4.e1-z9.d1 e6.d2-z10.e1 b4.e1-z11.d1 w3.d2-z12.e1`;
const FIOS=LIGA.trim().split(/\s+/).map(l=>{const[q,vao]=l.split(':'),[a,b]=q.split('-').map(q=>q.split('.'));return{l,a,b,vao:vao?vao.split(',').map(Number):[3]}});
for(const{l,a,b}of FIOS){const A=SALA[a[0]]?.portas[a[1]],B=SALA[b[0]]?.portas[b[1]];
 if(!A||!B)throw new Error('ligação '+l+': falta '+(A?b:a).join('.'));A.para={sala:b[0],porta:B};B.para={sala:a[0],porta:A}}

/* pedra com limo: sólida como as outras, mas a garra escorrega */
const LIMO=[['r',36,10,1,8]];
for(const[id,x,y,w,h]of LIMO){const r=SALA[id];r.limo=r.limo||new Set();for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)r.limo.add(j*r.w+i)}
/* o que já saiu do caminho: parede quebrada, assoalho afundado, porta de candeia e porteira abertas */
const quebradas=new Set();
/* poços tampados: o bloco do meio */
const tampas={s:{sala:'s',x:(SALA.s.x+8.5)*T,y:(SALA.s.y+16)*T,aberta:false,t:0},c:{sala:'c',x:(SALA.c.x+14.5)*T,y:(SALA.c.y+16)*T,aberta:false,t:0}};

/* onde cada sala aparece no folheto: porta com porta, com um corredor de "vao" blocos entre elas */
{const pos={s:[0,0]};let mudou=true;while(mudou){mudou=false;for(const f of FIOS)for(const[a,b,v]of[[f.a,f.b,1],[f.b,f.a,-1]]){
 if(!pos[a[0]]||pos[b[0]])continue;const A=SALA[a[0]],B=SALA[b[0]],p=A.portas[a[1]],q=B.portas[b[1]],[x,y]=pos[a[0]],[vao,dx=0]=f.vao,meio=o=>o.a+o.n/2,pe=(r,o)=>o.piso>1e8?o.a+o.n:o.piso/T;
 pos[b[0]]=p.lado==='d'?[x+A.w+vao,y+pe(A,p)-pe(B,q)+dx*v]:p.lado==='e'?[x-vao-B.w,y+pe(A,p)-pe(B,q)+dx*v]:p.lado==='c'?[x+meio(p)-meio(q)+dx*v,y-vao-B.h]:[x+meio(p)-meio(q)+dx*v,y+A.h+vao];mudou=true}}
 for(const r of salas)if(pos[r.id]){r.mx=Math.round(pos[r.id][0]);r.my=Math.round(pos[r.id][1])}else{r.fora=true;r.mx=r.my=0}}
/* no papel, cada sala tem um canto só seu: foi calculado para nenhuma ficar em cima da outra e porta ficar perto de porta */
const LUGAR='s:0,0 f:109,2 o:104,44 l:-109,4 a:-72,-44 n:-11,-53 g:-150,29 r:-132,79 t:-61,77 p:-54,35 c:-11,40 q:27,48 v1:50,-1 v2:43,-26 v3:11,-18 v4:94,23 v5:46,22 v6:59,46 v7:102,-24 v8:168,45 l1:-66,3 l2:-152,-3 a1:-129,-57 a2:-123,-96 a3:-168,-98 a4:-79,-104 n1:48,-58 g1:-229,31 g2:-210,62 g3:-181,83 g4:-192,111 g5:-135,111 g6:-258,31 p1:-113,53 p2:-65,103 p3:-11,76 q1:24,77 q2:68,83 k1:161,0 k2:228,-6 k3:286,-11 k4:336,-23 k5:292,52 k6:290,-71 k7:291,28 k8:306,75 k9:236,37 k10:245,-34 u1:355,1 u2:407,25 u3:460,25 u4:455,76 u5:508,58 u6:522,8 u7:568,5 u8:399,74 u9:420,95 u10:433,118 e1:338,26 e2:422,-3 e3:467,-11 e4:516,-24 e5:520,32 e6:425,-51 e7:450,-76 e8:476,-55 e9:468,51 e10:396,-33 b1:-171,-74 b2:-230,-84 b3:-284,-88 b4:-275,-133 b5:-341,-87 b6:-374,-73 b7:-444,-27 b8:-210,-58 b9:-229,-133 b10:-394,-25 w1:-129,161 w2:-78,160 w3:-11,167 w4:-7,203 w5:40,155 w8:44,222 w6:78,213 z1:141,26 z2:-19,-18 z3:-95,-14 z4:-71,-63 z5:-179,45 z6:-41,56 z7:290,-30 z8:260,-58 z9:422,55 z10:476,-30 z11:-305,-130 z12:39,204';
{const l=LUGAR.split(' ').map(q=>{const[id,xy]=q.split(':');return[id,...xy.split(',').map(Number)]}),x0=Math.min(...l.map(q=>q[1])),y0=Math.min(...l.map(q=>q[2]));for(const[id,x,y]of l){SALA[id].mx=x-x0;SALA[id].my=y-y0}}
const PAPEL_W=Math.max(...salas.map(r=>r.fora?0:r.mx+r.w)),PAPEL_H=Math.max(...salas.map(r=>r.fora?0:r.my+r.h));
let cur=null,portaFechada=false,fantasma=false; // fantasma: na carreira com o lençol de visagem
const soltaEm=(r,i,j)=>r.soltas.find(o=>o.j===j&&i>=o.i&&i<o.i+o.n);
/* a sala de um bloco do mundo. Em volta da sala atual vale a beirada dela, como se continuasse para fora */
const salaEm=(tx,ty)=>{if(cur&&tx>=cur.x-9&&tx<cur.x+cur.w+9&&ty>=cur.y-7&&ty<cur.y+cur.h+7)return cur;const r=salas[Math.floor(ty/CELA_A)*COLUNAS+Math.floor(tx/CELA_L)];return r&&tx>=r.x-9&&tx<r.x+r.w+9&&ty>=r.y-7&&ty<r.y+r.h+7?r:null};
const obsEm=(r,i,j)=>r.obs.find(o=>i>=o.x&&i<o.x+o.w&&j>=o.y&&j<o.y+o.h);
function bloco(tx,ty){
 const r=salaEm(tx,ty);if(!r)return'#';
 const i=trava(tx-r.x,0,r.w-1),j=trava(ty-r.y,0,r.h-1),c=r.g[j][i];
 if(c==='.'||c==='#'||c==='='||c==='g'||c==='~'||c==='^')return c;
 if(c==='T')return tampas[r.id].aberta?'.':c;
 if(c==='P')return portaFechada?'#':'.';if(c==='V')return portaFechada?'~':'.';
 if(c==='f')return'.';if(c==='v')return fantasma?'.':'#';
 if(c==='C')return soltaEm(r,i,j).fora>0?'.':'=';if(c==='Z')return'=';
 const o=obsEm(r,i,j);return o&&quebradas.has(o.id)?'.':'#';
}
const firme=(tx,ty)=>{const c=bloco(tx,ty);return c==='#'||c==='~'};
const temLimo=(tx,ty)=>{const r=salaEm(tx,ty);return!!r&&!!r.limo&&r.limo.has((ty-r.y)*r.w+tx-r.x)};
/* altura do chão ondulado embaixo (ou em volta) de um ponto */
function chaoEm(x,y){const r=salaEm(Math.floor(x/T),Math.floor(y/T));if(!r)return 1e6;const v=r.chao[trava(Math.floor(x-r.x*T),0,r.w*T)];return v>1e5?1e6:v+r.y*T}
/* posição no mundo a partir de blocos da sala; sem y, encosta no chão ondulado */
const P=(id,lx,ly)=>{const r=SALA[id],x=(r.x+lx)*T;return{x,y:ly===undefined?r.y*T+r.chao[Math.round(lx*T)]:(r.y+ly)*T}};
/* posição no mundo a partir da sala, em unidades; sem y, encosta no chão */
const em=(id,x,y)=>({sala:id,x:SALA[id].x*T+x,y:SALA[id].y*T+(y===undefined?SALA[id].chao[x|0]:y)});
const teto=(id,x,y)=>{const r=SALA[id],i=Math.floor(x/T);let j=Math.floor(y/T);while(j>0&&r.g[j][i]!=='#')j--;return(j+1)*T};

/* onde se dorme (e se acorda depois de perder). O progresso guarda o nome da rede */
const redes=[['s',368],['g',57],['f',548],['n',50,96],['t',62,160],['c',324]].map(([id,x,y])=>({...em(id,x,y),nome:id}));
for(const r of salas)if(r.rede){const[x,y]=[].concat(r.rede);redes.push({...em(r.id,x*T,y===undefined?undefined:y*T),nome:r.id})}
/* quais salas se tocam por uma porta: serve para pintar primeiro as vizinhas */
const VIZINHAS=Object.fromEntries(salas.map(r=>[r.id,[...new Set(Object.values(r.portas).filter(o=>o.para).map(o=>o.para.sala))]]));
