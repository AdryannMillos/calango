/* ---------- o mundo: salas em blocos de 16 unidades ----------
   #  rocha ou terra firme     =  prateleira (dá para subir por baixo)
   ^  espinheiro               ~  borda invisível (céu)
   g  chão ondulado            T  tampa de poço (só abre por baixo)
   P  portão de arena          V  redemoinho (os dois só fecham durante a luta)
   B  parede rachada (caixa com chifre)   a  assoalho podre (bombinha)
   D  porta de candeia (busca-pé acende e abre)   K  porteira com tramela (abre de um lado só)
   f  parede de mentira (parece pedra e não é)
   C  laje que esfarela        Z  zabumba (joga para o alto)
   As salas não ficam encostadas: cada abertura na borda é uma porta, e a lista LIGA diz em que porta ela dá */
const T=16;
const REGIOES={
 vila:{nome:'Vila de Barro',cor:'#e6a836'},serra:{nome:'Serra do Lajedo',cor:'#cf5b37'},gruta:{nome:'Gruta do Chocalho',cor:'#4f8f86'},furna:{nome:'Furna das Pinturas',cor:'#a8663c'},
 caatinga:{nome:'Caatinga Branca',cor:'#d9c98f'},acude:{nome:'Açude do Coronel',cor:'#3f7f8f'},engenho:{nome:'Engenho Mal-Assombrado',cor:'#8a5a94'},brejo:{nome:'Brejo da Fulozinha',cor:'#5f8f4a'},olho:{nome:'Olho d’Água',cor:'#2f9fb0'}
};
const salas=[],SALA={};
/* onde a sala fica de verdade: uma grade folgada, para nenhuma encostar na outra */
const CELA_L=110,CELA_A=76,COLUNAS=12;
/* climas a céu aberto: o alto da sala é ar, não pedra */
const CEU_ABERTO=new Set(['dourada','poente','luar','aurora','branca','vazante','noite','mata','inverno','subida','encanto']),VERDES=new Set(['mata','inverno','subida','encanto']); // onde é mato de verdade
function curva(pontos,w){
 const c=new Float32Array(w*T+1);
 for(let i=0;i<=w*T;i++){
  const x=i/T;let k=0;while(k<pontos.length-2&&x>pontos[k+1][0])k++;
  const a=pontos[k],b=pontos[k+1],t=trava((x-a[0])/(b[0]-a[0]),0,1);c[i]=mistura(a[1],b[1],t*t*(3-2*t))*T;
 }
 return c;
}
/* obstáculos que somem para sempre depois de vencidos: cada retângulo tem um nome, que vai para o progresso */
const SOME='BaDK',PASSA='.=TBaDKPVfCZ';
/* fresta: buraco de um bloco de altura. Em pé ele não passa; fechado na caixa, desliza por dentro. Só em chão reto: terra ondulada deixa o vão mais alto */
/* recheio de uma sala nova, escrito em blocos: "12,8 30,6" são dois lugares. Um lugar x,j quer dizer "em pé na fileira j".
   Um traço guarda a vez de uma moeda que saiu do mapa: as partidas guardadas contam as moedas pela ordem */
const nums=s=>s.trim().split(/\s+/).map(q=>q==='-'?null:q.split(',').map(Number)),RECHEIO=['ouro','ouro2','caudas','lascas','agua','raso','vento','pilao','fogo','balsa','velas','cofres','brilhos','cachoeira','neblina'];
const corridas=(g,ch)=>{const o=[];g.forEach((l,j)=>{for(let i=0;i<l.length;i++)if(l[i]===ch){let k=i;while(l[k]===ch)k++;o.push({i,j,n:k-i,t:0,fora:0});i=k}});return o};
function sala(id,regiao,nome,mx,my,w,h,clima,pontos,monta,extra={}){
 const g=Array.from({length:h},()=>Array(w).fill('.')),obs=[],veus=[],n=salas.length;
 const F=(a,b,c=1,d=1,ch='#',nomeDele)=>{for(let j=b;j<b+d;j++)for(let i=a;i<a+c;i++)if(g[j]&&i>=0&&i<w)g[j][i]=ch;if(SOME.includes(ch))obs.push({k:ch,x:a,y:b,w:c,h:d,id:nomeDele||id+'-'+(obs.length+1)});if(ch==='f')veus.push({x:a,y:b,w:c,h:d,some:0})};
 const chao=curva(pontos,w),topo=[];
 F(0,0,w,1);F(0,0,1,h);F(w-1,0,1,h);
 for(let i=0;i<w;i++){let baixo=0;for(let k=i*T;k<=(i+1)*T;k++)baixo=Math.max(baixo,chao[k]);topo[i]=h;for(let j=h-1;j>=0;j--)if(j*T>=baixo-.01){g[j][i]='g';topo[i]=j}}
 F(0,h-1,w,1);if(typeof monta==='string')risca_(g,F,w,h,clima,monta);else monta(F);
 // onde a planta cavou o chão, ele desce até a terra que sobrou (ou some, se ali virou buraco)
 for(let i=0;i<w;i++){let j=topo[i];if(g[h-1][i]!=='#')j=h;else if('g#'.includes(g[j]?.[i]??'#')){if(g[j]?.[i]!=='#'||g.every((l,n)=>n<=j||'g#'.includes(l[i])))continue;for(const l of g)if(l[i]==='g')l[i]='#';j=h}else while(j<h&&g[j][i]!=='g')j++;for(let k=i*T;k<=(i+1)*T;k++)if(Math.min(w-1,Math.floor(k/T))===i)chao[k]=j<h?j*T:1e6}
 const r={id,regiao,nome,mx,my,x:10+n%COLUNAS*CELA_L,y:8+(n/COLUNAS|0)*CELA_A,w,h,clima,g,chao,obs,veus,...extra};
 for(const k of RECHEIO)if(typeof r[k]==='string')r[k]=nums(r[k]);
 r.soltas=corridas(g,'C');r.tambores=corridas(g,'Z');
 r.portas=achaPortas(r);beiraNoCeu(r);salas.push(r);SALA[id]=r;return r;
}
/* boca de cima em céu aberto ganha beirada de pedra dos dois lados: sem ela, a passagem é só um pedaço de céu e ninguém acha */
function beiraNoCeu(r){
 const{g,w}=r;for(const o of Object.values(r.portas))if(o.lado==='c')for(const d of[-1,1]){const b=d<0?o.a-1:o.a+o.n;
  for(let k=0;k<6;k++){const i=b+d*k;if(i<1||i>w-2||g[0][i]!=='~')break;g[0][i]='#';if(k<3&&[1,2,3,4].every(j=>g[j][i]==='.'))g[1][i]='#'}}
}
/* sem dizer a fileira, uma coisa vai para cima do que estiver no chão ali: terra, telhado ou bloco de pedra */
const alturaDe=(r,x)=>{const i=Math.floor(x);let y=r.chao[Math.min(r.w*T,x*T|0)],j=Math.min(r.h-1,Math.ceil(y/T)-1);if(y>1e5){j=r.h-1;while(j>0&&r.g[j][i]!=='.')j--;return(j+1)*T}if(r.g[j][i]!=='#')return y;while(j>0&&r.g[j][i]==='#')j--;return(j+1)*T};
/* a planta de uma sala nova é uma linha de ordens: letra e lugar. "#10,4,6,2" é pedra em (10,4), 6 por 2.
   e: d: c: b: abrem uma porta na borda (esquerda, direita, cima, baixo): "e:11,4" abre 4 blocos a partir do 11º */
function risca_(g,F,w,h,clima,s){
 if(CEU_ABERTO.has(clima))F(1,0,w-2,1,'~');
 // as portas se abrem por último, atravessando o teto e o chão que já estiverem lá
 for(const o of s.trim().split(/\s+/).sort((a,b)=>(a[1]===':')-(b[1]===':'))){
  const m=o.match(/^([edcb]:|.)([\d,.]+)(?:@(.+))?$/);if(!m)throw new Error('ordem '+o);const[a,b,c=1,d=1]=m[2].split(',').map(Number);
  if(m[1]==='e:')F(0,a,1,b,'.');else if(m[1]==='d:')F(w-1,a,1,b,'.');
  else if(m[1]==='c:')for(let i=a;i<a+b;i++)for(let j=0;j<h&&'#~'.includes(g[j][i]);j++)g[j][i]='.';
  else if(m[1]==='b:'){for(let i=a;i<a+b;i++)for(let j=h-1;j>0&&'#g='.includes(g[j][i]);j--)if(g[j][i]!=='=')g[j][i]='.'}
  else F(a,b,c,d,m[1],m[3]);
 }
}
/* as aberturas da borda viram portas: e1, e2… de cima para baixo; c1, c2… da esquerda para a direita */
function achaPortas(r){
 const out={},{g,w,h,chao}=r,lado=(q,n,cel)=>{let k=0;for(let i=0;i<n;i++)if(PASSA.includes(cel(i))){let j=i;while(j<n&&PASSA.includes(cel(j)))j++;const o={lado:q,nome:q+ ++k,a:i,n:j-i,para:null};
  if(q==='e'||q==='d'){const c=chao[q==='e'?1:w*T-1];o.piso=c>1e5?(j<h?j*T:1e9):c<i*T?j*T:Math.min(c,j*T)}out[o.nome]=o;i=j}};
 lado('e',h,j=>g[j][0]);lado('d',h,j=>g[j][w-1]);lado('c',w,i=>g[0][i]);lado('b',w,i=>g[h-1][i]);return out;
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
 // do outro lado do buraco, a porta de candeia que dá na Caatinga; e o vão do céu, por onde se cai do Beco do Carnaval
 F(45,11,1,4,'.');F(44,11,1,4,'D','candeia-feira');F(34,0,3,1,'.');
});
sala('o','vila','Olaria',122,46,44,20,'forno',[[0,17],[44,17]],F=>{
 F(0,0,44,2);F(36,0,4,2,'.');F(0,13,2,4,'B','olaria');
 F(5,2,3,10);F(30,2,3,10);F(7,12,1,5,'P');F(30,12,1,5,'P');
 F(39,14,4,1,'=');F(34,11,3,1,'=');F(40,8,3,1,'=');F(35,5,3,1,'=');F(38,2,2,1,'=');
 F(42,2,2,11);F(43,13,1,4,'.');F(42,13,1,4,'B','jazida');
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
 // atrás do santuário, a trilha dos mocós
 F(0,2,1,4,'.');
});
sala('n','serra','Ninho do Carcará',70,0,44,28,'aurora',[[0,17],[14,17],[19,17.3],[26,17.5],[33,17.3],[37,17],[44,17]],F=>{
 F(1,0,42,1,'~');F(43,0,1,17,'~');F(0,2,1,4,'.');
 // a escada de pedra por onde se chega
 F(0,6,6,22);F(6,9,3,19);F(9,12,3,16);F(12,15,2,13);
 // a arena, com dois galhos secos dos lados
 F(14,1,1,16,'V');F(37,1,1,16,'V');F(18,13,3,1,'=');F(31,13,3,1,'=');
 // o poço de vento: quem pula cai no Terreiro
 F(36,17,3,11);F(42,17,2,11);F(39,17,3,11,'.');
 F(43,13,1,4,'.');
});
/* ===== Gruta do Chocalho ===== */
sala('g','gruta','Boca da gruta',0,24,30,40,'gruta',[[0,38],[4,37.7],[8,38],[16,38],[20,37.4],[25,37.7],[28,38],[30,38]],F=>{
 F(0,0,30,2);F(29,3,1,3,'.');F(21,6,9,2);F(24,8,6,2);F(15,9,4,1,'=');F(1,12,11,2);F(1,14,6,2);F(14,15,4,1,'=');F(20,18,10,2);F(24,20,6,2);
 F(14,21,4,1,'=');F(1,24,11,2);F(1,26,7,2);F(14,27,4,1,'=');F(20,30,10,2);F(13,33,4,1,'=');F(6,35,4,3);F(29,34,1,4,'.');
 // o buraco do rio: metade degrau, metade aberta
 F(8,38,2,2);F(14,38,2,2);F(10,38,4,2,'.');F(10,39,2,1,'=');
 // no patamar da esquerda, o Salão dos Morcegos
 F(0,20,1,4,'.');
});
sala('r','gruta','Rio escondido',0,64,44,20,'gruta',[[0,14],[14,14],[17,16.8],[21,17.4],[44,17.4]],F=>{
 F(0,0,44,2);F(10,0,4,2,'.');
 F(12,2,2,1,'=');F(7,5,3,1,'=');F(12,8,3,1,'=');F(7,11,3,1,'=');
 // teto baixo sobre o rio e as lajes por cima da água
 F(17,2,27,3);F(24,5,6,2);F(18,13,3,1,'=');F(23,14,3,1,'=');F(28,15,3,1,'=');
 // a pedra no meio da correnteza e o barranco de limo, onde a mão dele escorrega
 F(32,15,3,5);F(36,10,8,10);F(43,6,1,4,'.');
 // a cisterna velha, à esquerda, e o sumidouro no leito do rio: só desce quem boia
 F(0,10,1,4,'.');F(25,17,3,3,'.');
},{agua:'25,16.6,3,3.4',leito:278,cachoeira:'35.62,10.1,.42,7.5'});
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
 F(0,0,26,2);F(0,12,1,4,'.');F(0,16,6,3);F(20,17,6,3);F(24,13,2,4,'B','olaria');
 // a ponte de lajes entre as duas varandas, e a subida para os nichos
 F(8,15,3,1,'=');F(12,13,3,1,'=');F(16,15,3,1,'=');F(17,10,3,1,'=');F(12,7,3,1,'=');F(1,7,7,2);F(21,6,4,2);
 // o porão: sobe-se de novo por estas lajes, e no canto há outra parede rachada
 F(11,18,3,1,'=');F(7,21,3,1,'=');F(20,20,5,1);F(1,19,5,2);F(4,21,2,3,'B','porao');
 // assoalho podre no meio do porão: só a pisada de brasa quebra
 F(16,24,4,2,'a','atelie');
});
