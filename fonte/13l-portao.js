/* ---------- o portão do Olho d'Água: três buracos, três caras de pau. Cada uma volta sozinha para o seu lugar ---------- */
const NICHO=[-107,-67,-27],DE_QUEM=['do Coronel','da Fulozinha','do Mestre Mamulengo'];
const portao={fila:[],t:0,abrindo:0,sobe:0};
const postas=()=>[1,2,3].filter(i=>feitos.has('posta'+i));
/* onde fica o pé do portão, no mundo */
const portaoEm=()=>{const r=SALA.w1,o=r.obs.find(o=>o.id==='carrancas');return[(r.x+o.x+o.w/2)*T,(r.y+o.y+o.h)*T]};
function andaPortao(){
 if(cur.id!=='w1'||quebradas.has('carrancas'))return;
 const[x,y]=portaoEm();
 if(!portao.fila.length&&!portao.abrindo){
  if(estado!=='jogo'||!p.onGround||p.x>x||x-p.x>96)return;
  const l=[1,2,3].filter(i=>peguei.has('carranca'+i)&&!feitos.has('posta'+i));
  if(l.length){portao.fila=l;portao.t=0;portao.n=l.length;portao.ult=l[l.length-1]}
  else if(postas().length===3)portao.abrindo=1;
  else return umaVez('portao','Um portão com três buracos redondos. Cabe uma cara de pau em cada um.');
  estado='cena';msgT=Math.min(msgT,1);zeraPose();p.vx=0;p.face=1;p.atk=0;p.goleT=0;
 }
 if(portao.fila.length){
  const i=portao.fila[0];if(++portao.t===1)som('arremesso');
  if(portao.t===46){feitos.add('posta'+i);tremor=Math.max(tremor,7);congela=3;som('madeira');faisca(x-6,y+NICHO[i-1],16,['#ffe9a8','#d9a860','#8fe0f0'],2.4);estalo(x,y+NICHO[i-1],1.1,'#dff6ff',.9)}
  if(portao.t>=68){portao.fila.shift();portao.t=0;if(portao.fila.length)return;const f=3-postas().length;if(!f){portao.abrindo=1;return}
   estado='jogo';guardaJogo();msg((portao.n>1?'As carrancas voltaram':`A carranca ${DE_QUEM[portao.ult-1]} voltou`)+' para o lugar. '+(f>1?'Faltam duas.':'Falta uma.'),380)}
  return;
 }
 // as três no lugar: os olhos acendem, o portão resmunga e sobe
 const t=++portao.abrindo;
 if(t===12){som('pronta');tremor=Math.max(tremor,4)}if(t===50)som('portao');
 if(t>50){portao.sobe=suave(50,150,t)*8*T;tremor=Math.max(tremor,2.2);if(t%4===0)poeira(x+acaso(-15,15),y,2,acaso(-1,1))}
 if(t>=156){quebradas.add('carrancas');portao.abrindo=0;portao.sobe=0;som('porta');estado='jogo';guardaJogo();msg('As três caras de pau reconheceram você. O caminho do Olho d’Água está aberto.',420)}
}
