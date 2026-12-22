/* ---------- o mundo: salas em blocos de 16 unidades ----------
   #  rocha ou terra firme     =  prateleira (dá para subir por baixo)
   ^  espinheiro               ~  borda invisível (céu)
   g  chão ondulado            T  tampa de poço (só abre por baixo)
   P  portão de arena          V  redemoinho (os dois só fecham durante a luta)
   B b  parede de barro rachada (só quebra com o chifre)                  */
const T=16,WT=166,HT=84;
/* os quatro mapas, cada um com três áreas e um chefe */
const REGIOES={vila:{nome:'Vila de Barro',cor:'#e6a836'},serra:{nome:'Serra do Lajedo',cor:'#cf5b37'},gruta:{nome:'Gruta do Chocalho',cor:'#4f8f86'},furna:{nome:'Furna das Pinturas',cor:'#a8663c'}};
const salas=[];
function curva(pontos,w){
 const c=new Float32Array(w*T+1);
 for(let i=0;i<=w*T;i++){
  const x=i/T;let k=0;while(k<pontos.length-2&&x>pontos[k+1][0])k++;
  const a=pontos[k],b=pontos[k+1],t=trava((x-a[0])/(b[0]-a[0]),0,1);c[i]=mistura(a[1],b[1],t*t*(3-2*t))*T;
 }
 return c;
}
function sala(id,regiao,nome,x,y,w,h,clima,pontos,monta){
 const g=Array.from({length:h},()=>Array(w).fill('.'));
 const F=(a,b,c,d,ch='#')=>{for(let j=b;j<b+d;j++)for(let i=a;i<a+c;i++)if(g[j]&&i>=0&&i<w)g[j][i]=ch};
 const chao=curva(pontos,w);
 F(0,0,w,1);F(0,0,1,h);F(w-1,0,1,h);
 for(let i=0;i<w;i++){let baixo=0;for(let k=i*T;k<=(i+1)*T;k++)baixo=Math.max(baixo,chao[k]);for(let j=0;j<h;j++)if(j*T>=baixo-.01)g[j][i]='g'}
 F(0,h-1,w,1);monta(F);
 for(let k=0;k<chao.length;k++){const i=Math.min(w-1,Math.floor(k/T));if(g[h-1][i]!=='#')chao[k]=1e6}
 salas.push({id,regiao,nome,x,y,w,h,clima,g,chao});
}
/* ===== Vila de Barro ===== */
sala('s','vila','Terreiro',70,28,48,18,'dourada',[[0,16],[11,16],[15,15.3],[23,15],[28,15.4],[33,16],[38,15.6],[43,15],[48,15]],F=>{
 F(1,0,46,1,'~');F(0,0,1,12);F(1,0,2,10);F(3,0,2,6);F(0,12,1,4,'.');
 F(5,16,2,2);F(10,16,2,2);F(7,16,3,2,'.');F(7,16,3,1,'T');
 F(14,13,2,1,'=');F(17,11,4,1,'=');F(24,9,4,1,'=');F(29,7,4,1,'=');F(34,9,3,1,'=');F(38,12,3,1,'=');
 // a travessa da cacimba, o toldo da banca e o alto do portão parecem dar pé, então dão
 F(7,13,3,1,'=');F(26,12,4,1,'=');F(42,7,3,1,'=');
 // o portão da feira, agora aberto; e o vão do céu por onde se cai do ninho
 F(45,0,3,18);F(45,11,3,4,'.');F(39,0,3,1,'.');
});
sala('f','vila','Feira de Barro',118,28,46,18,'dourada',[[0,15],[6,15],[10,15.4],[23,15.4],[27,15.7],[31,15.5],[35,15],[46,15]],F=>{
 F(1,0,44,1,'~');F(0,11,1,4,'.');
 // bancas (toldo dá pé), jiraus de pote e o varal de cima
 F(8,12,4,1,'=');F(13,9,4,1,'=');F(18,12,4,1,'=');F(23,9,4,1,'=');F(17,6,4,1,'=');F(28,6,3,1,'=');
 // a descida para a olaria: metade degrau, metade aberta
 F(38,15,2,3);F(44,15,2,3);F(40,15,4,3,'.');F(40,17,2,1,'=');
});
sala('o','vila','Olaria',122,46,44,20,'forno',[[0,17],[44,17]],F=>{
 F(0,0,44,2);F(36,0,4,2,'.');F(0,13,2,4,'B');
 F(5,2,3,10);F(30,2,3,10);F(7,12,1,5,'P');F(30,12,1,5,'P');
 F(39,14,4,1,'=');F(34,11,3,1,'=');F(40,8,3,1,'=');F(35,5,3,1,'=');F(38,2,2,1,'=');
});
/* ===== Serra do Lajedo ===== */
sala('l','serra','Lajedo',30,26,40,20,'poente',[[0,18],[18,18],[22,17.6],[30,17.6],[35,17.4],[38,18],[40,18]],F=>{
 F(4,0,15,1,'~');F(39,14,1,4,'.');F(0,1,1,3,'.');F(4,0,3,13);F(1,4,3,1,'=');F(2,9,2,1,'=');
 // espinheiro estreito: um pulo comum passa por cima
 F(12,17,3,1,'^');
 // morro de pedra no meio do caminho: quem passa por ele já está na altura da subida
 F(21,15,10,3);F(24,12,4,3);
 // a subida, e o buraco no teto que dá no Lajedo alto
 F(19,0,20,1);F(19,1,4,2);F(34,1,5,3);F(38,3,1,6);F(28,0,6,1,'.');F(35,9,4,2);
 F(29,9,4,1,'=');F(24,6,4,1,'=');F(28,3,4,1,'=');
});
sala('a','serra','Lajedo alto',36,0,34,26,'luar',[[0,24],[34,24]],F=>{
 // o buraco tem seis blocos: metade é uma laje fina (sobe-se por dentro dela), metade fica aberta para descer
 F(1,0,32,1,'~');F(33,0,1,12,'#');F(20,24,10,2);F(22,24,6,2,'.');F(22,24,3,1,'=');
 F(1,23,16,1,'^');F(15,21,4,1,'=');F(9,18,4,1,'=');F(3,15,4,1,'=');F(9,12,4,1,'=');F(15,9,4,1,'=');F(1,6,11,2);
 F(28,3,1,17);F(29,16,1,1,'=');F(31,11,2,1,'=');F(29,6,2,1,'=');
 // lá em cima, depois da chaminé, a passagem para o ninho
 F(31,6,3,1);F(33,2,1,4,'.');
});
sala('n','serra','Ninho do Carcará',70,0,44,28,'aurora',[[0,17],[14,17],[19,17.3],[26,17.5],[33,17.3],[37,17],[44,17]],F=>{
 F(1,0,42,1,'~');F(43,0,1,17,'~');F(0,2,1,4,'.');
 // a escada de pedra por onde se chega
 F(0,6,6,22);F(6,9,3,19);F(9,12,3,16);F(12,15,2,13);
 // a arena, com dois galhos secos dos lados
 F(14,1,1,16,'V');F(37,1,1,16,'V');F(18,13,3,1,'=');F(31,13,3,1,'=');
 // o poço de vento: quem pula cai no Terreiro
 F(36,17,3,11);F(42,17,2,11);F(39,17,3,11,'.');
});
/* ===== Gruta do Chocalho ===== */
sala('g','gruta','Boca da gruta',0,24,30,40,'gruta',[[0,38],[4,37.7],[8,38],[16,38],[20,37.4],[25,37.7],[28,38],[30,38]],F=>{
 F(0,0,30,2);F(29,3,1,3,'.');F(21,6,9,2);F(24,8,6,2);F(15,9,4,1,'=');F(1,12,11,2);F(1,14,6,2);F(14,15,4,1,'=');F(20,18,10,2);F(24,20,6,2);
 F(14,21,4,1,'=');F(1,24,11,2);F(1,26,7,2);F(14,27,4,1,'=');F(20,30,10,2);F(13,33,4,1,'=');F(6,35,4,3);F(29,34,1,4,'.');
 // o buraco do rio: metade degrau, metade aberta
 F(8,38,2,2);F(14,38,2,2);F(10,38,4,2,'.');F(10,39,2,1,'=');
});
sala('r','gruta','Rio escondido',0,64,44,20,'gruta',[[0,14],[14,14],[17,16.8],[21,17.4],[44,17.4]],F=>{
 F(0,0,44,2);F(10,0,4,2,'.');
 F(12,2,2,1,'=');F(7,5,3,1,'=');F(12,8,3,1,'=');F(7,11,3,1,'=');
 // teto baixo sobre o rio e as lajes por cima da água
 F(17,2,27,3);F(24,5,6,2);F(18,13,3,1,'=');F(23,14,3,1,'=');F(28,15,3,1,'=');
 // a pedra no meio da correnteza e o barranco de limo, onde a garra escorrega
 F(32,15,3,5);F(36,10,8,10);F(43,6,1,4,'.');
});
sala('t','gruta','Toca da cascavel',44,64,44,20,'gruta',[[0,16],[44,16]],F=>{
 F(0,0,44,2);F(0,6,1,4,'.');F(0,10,8,10);F(8,13,2,7);
 F(10,2,3,9);F(35,2,3,9);F(12,11,1,5,'P');F(35,11,1,5,'P');
 // a subida de volta para a cacimba
 F(42,0,2,20);F(39,0,3,2,'.');F(38,13,2,1,'=');F(40,10,2,1,'=');F(38,7,2,1,'=');F(40,4,2,1,'=');F(39,1,2,1,'=');
});
/* ===== Furna das Pinturas ===== */
sala('p','furna','Salão das pinturas',30,46,40,18,'gruta',[[0,16],[5,15.7],[12,15.4],[20,15.6],[28,15.3],[36,15.7],[40,15.9]],F=>{
 F(0,0,40,2);F(0,12,1,4,'.');F(39,12,1,4,'.');
 // o salão da onça: duas paredes que descem do teto, com uma passagem embaixo de cada uma
 F(12,2,3,9);F(37,2,3,9);F(14,11,1,5,'P');F(37,11,1,5,'P');
 F(3,11,4,1,'=');F(1,7,4,1);F(8,8,3,1,'=');
});
sala('c','furna','Fundo da cacimba',70,46,26,18,'gruta',[[0,15.9],[2,16],[5,16.4],[10,16.4],[11,16],[26,16]],F=>{
 F(0,0,26,2);F(0,12,1,4,'.');F(25,12,1,4,'.');F(12,2,14,4);F(17,6,9,2);
 F(2,13,2,4);F(7,10,3,1,'=');F(2,7,3,1,'=');F(7,4,3,1,'=');F(7,0,3,2,'.');F(7,1,3,1,'=');
 // a tampa da toca da cascavel
 F(11,16,2,2);F(16,16,2,2);F(13,16,3,2,'.');F(13,16,3,1,'T');
});
sala('q','furna','Galeria das mãos',96,46,26,26,'gruta',[[0,24],[8,24],[14,23.7],[20,24],[26,24]],F=>{
 F(0,0,26,2);F(0,12,1,4,'.');F(0,16,6,3);F(20,17,6,3);F(24,13,2,4,'B');
 // a ponte de lajes entre as duas varandas, e a subida para os nichos
 F(8,15,3,1,'=');F(12,13,3,1,'=');F(16,15,3,1,'=');F(17,10,3,1,'=');F(12,7,3,1,'=');F(1,7,7,2);F(21,6,4,2);
 // o porão: sobe-se de novo por estas lajes, e no canto há outra parede rachada
 F(11,18,3,1,'=');F(7,21,3,1,'=');F(20,20,5,1);F(1,19,5,2);F(4,21,2,3,'b');
});
const SALA=Object.fromEntries(salas.map(r=>[r.id,r]));

/* pedra com limo: sólida como as outras, mas a garra escorrega */
const LIMO=[['r',36,10,1,8]];
for(const[id,x,y,w,h]of LIMO){const r=SALA[id];r.limo=r.limo||new Set();for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)r.limo.add(j*r.w+i)}
/* paredes rachadas: a letra na planta diz a qual delas o bloco pertence */
const RACHA={B:'olaria',b:'porao'},quebradas=new Set();
/* poços tampados: o bloco do meio, no mundo */
const tampas={s:{sala:'s',x:(70+8.5)*T,y:(28+16)*T,aberta:false,t:0},c:{sala:'c',x:(70+14.5)*T,y:(46+16)*T,aberta:false,t:0}};

let cur=null,portaFechada=false;
const salaEm=(tx,ty)=>{if(cur&&tx>=cur.x&&tx<cur.x+cur.w&&ty>=cur.y&&ty<cur.y+cur.h)return cur;for(const r of salas)if(tx>=r.x&&tx<r.x+r.w&&ty>=r.y&&ty<r.y+r.h)return r;return null};
const bloco=(tx,ty)=>{const r=salaEm(tx,ty);if(!r)return'#';const c=r.g[ty-r.y][tx-r.x];return c==='T'&&tampas[r.id].aberta?'.':c==='P'?portaFechada?'#':'.':c==='V'?portaFechada?'~':'.':RACHA[c]?quebradas.has(RACHA[c])?'.':'#':c};
const firme=(tx,ty)=>{const c=bloco(tx,ty);return c==='#'||c==='~'};
const temLimo=(tx,ty)=>{const r=salaEm(tx,ty);return!!r&&!!r.limo&&r.limo.has((ty-r.y)*r.w+tx-r.x)};
/* altura do chão ondulado embaixo (ou em volta) de um ponto */
function chaoEm(x,y){const r=salaEm(Math.floor(x/T),Math.floor(y/T));if(!r)return 1e6;const v=r.chao[Math.floor(x-r.x*T)];return v>1e5?1e6:v+r.y*T}
/* posição no mundo a partir de blocos da sala; sem y, encosta no chão ondulado */
const P=(id,lx,ly)=>{const r=SALA[id],x=(r.x+lx)*T;return{x,y:ly===undefined?r.y*T+r.chao[Math.round(lx*T)]:(r.y+ly)*T}};
/* posição no mundo a partir da sala, em unidades; sem y, encosta no chão */
const em=(id,x,y)=>({sala:id,x:SALA[id].x*T+x,y:SALA[id].y*T+(y===undefined?SALA[id].chao[x|0]:y)});
const teto=(id,x,y)=>{const r=SALA[id],i=Math.floor(x/T);let j=Math.floor(y/T);while(j>0&&r.g[j][i]!=='#')j--;return(j+1)*T};

/* onde se dorme (e se acorda depois de perder). A ordem fica gravada no progresso: rede nova entra no fim */
const redes=[em('s',368),em('g',57),em('f',548),em('n',50,96),em('t',62,160),em('c',324)];
/* quais salas se tocam por uma passagem: serve para pintar primeiro as vizinhas */
const VIZINHAS=(()=>{const v={},livre=(tx,ty)=>{const r=salas.find(r=>tx>=r.x&&tx<r.x+r.w&&ty>=r.y&&ty<r.y+r.h);if(!r)return null;const c=r.g[ty-r.y][tx-r.x];return'.=TBbPV'.includes(c)?r.id:null};
 for(const r of salas){const s=new Set(),olha=(a,b,c,d)=>{const i=livre(a,b),o=livre(c,d);if(i&&o)s.add(o)};for(let j=r.y;j<r.y+r.h;j++){olha(r.x,j,r.x-1,j);olha(r.x+r.w-1,j,r.x+r.w,j)}for(let i=r.x;i<r.x+r.w;i++){olha(i,r.y,i,r.y-1);olha(i,r.y+r.h-1,i,r.y+r.h)}v[r.id]=[...s]}return v})();
