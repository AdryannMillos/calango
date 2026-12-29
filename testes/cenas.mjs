// situações de sempre, uma por uma, com as regras de verdade
import {novo,diz,pe} from './jogador.mjs';
{const j=novo();j.comeca('s');j.p.rest=true;j.anda(30);const r=j.p.rest;j.anda(20,'r');diz('deitado na rede, levanta ao andar',r&&!j.p.rest&&j.p.vx>1,pe(j))}
for(const a of['fosforo','picole','espinho']){
 const j=novo();j.arma=a;j.comeca('l',520);const e=j.bicho('esc');e.x=j.cur.x*16+556;let golpes=0,t=0;j.p.inv=1e6;
 while(e.vivo&&t<900){j.p.x=Math.min(j.p.x,e.x-14);if(j.p.cd<=0){j.p.face=1;j.aperta('a');golpes++}else j.anda(1);t++}
 j.anda(120);diz('escorpião cai com '+a,!e.vivo,golpes+' golpes em '+(t/60).toFixed(1)+' s, '+j.p.money+' tostões recolhidos, '+j.moedas.length+' no chão')}
{const j=novo();j.comeca('l',522);const e=j.bicho('esc');e.x=j.cur.x*16+566;let avisou=-1,levou=-1;j.anda(300,'',i=>{if(avisou<0&&e.modo==='arma')avisou=i;if(j.p.hp<5){levou=i;return false}});diz('escorpião avisa antes de ferroar',avisou>=0&&levou-avisou>=24,'aviso no quadro '+avisou+', ferroada no '+levou)}
{const j=novo();j.comeca('l',522);const e=j.bicho('esc');e.x=j.cur.x*16+566;j.anda(300,'',()=>e.modo!=='arma');j.anda(16);j.anda(40,'l');diz('dá para fugir da ferroada recuando',j.p.hp===5,'vida '+j.p.hp)}
{const j=novo();j.comeca('l',318);const e=j.bicho('car');let av=-1,le=-1;j.anda(600,'',i=>{if(av<0&&e.modo==='arma')av=i;if(j.p.hp<5){le=i;return false}});diz('carcará grita antes de mergulhar',av>=0&&le-av>=32,'aviso '+av+', bicada '+le);
 const k=novo();k.comeca('l',318);const f=k.bicho('car');k.anda(600,'',()=>f.modo!=='mergulha');k.anda(45,'r');diz('sai da frente e o mergulho erra',k.p.hp===5,'vida '+k.p.hp)}
{const j=novo();j.comeca('g',232,432);const e=j.bichos.filter(e=>e.t==='mor'),d=e.every(x=>x.modo==='dorme');let ac=-1;const q=e.reduce((a,b)=>Math.abs(b.y-j.p.y)<Math.abs(a.y-j.p.y)?b:a);j.anda(400,'',i=>{if(q.modo!=='dorme'){ac=i;return false}});let g=0,t=0;j.p.inv=1e6;while(q.vivo&&t<900){j.p.face=q.x>j.p.x?1:-1;const perto=Math.hypot(q.x-j.p.x,q.y-j.p.y)<26;if(perto&&j.p.cd<=0){j.aperta('a',q.y<j.p.y-6?'u':'');g++}else j.anda(1);t++}diz('morcego dorme, acorda perto e cai',d&&ac>=0&&!q.vivo,'acordou no quadro '+ac+', '+g+' golpes')}
{const j=novo();j.comeca('l',290);j.bichosFora=1;const s={...j.p.safe};j.anda(60,'l');diz('espinheiro tira 1 e devolve ao chão firme',j.p.hp===4&&Math.abs(j.p.y-s.y)<6,'vida '+j.p.hp+', em '+pe(j));for(let n=0;n<9&&j.estado==='jogo';n++){j.p.inv=0;j.anda(70,'l')}diz('cinco espetadas: ele foge',j.estado==='foge'&&!!j.cauda&&!j.caiNoEspinho(j.cauda.x+7,j.cauda.y-4),'cauda em '+(j.cauda.x-j.cur.x*16|0))}
{const j=novo();j.comeca('l',330);j.bichosFora=1;j.anda(3);j.p.x-=90;j.p.y-=60;j.p.money=12;j.p.hp=1;j.machuca(j.p.x+30);const longe=!j.caiNoEspinho(j.cauda.x+7,j.cauda.y);j.anda(60);diz('perder em cima do espinheiro não joga a cauda nos espinhos',longe,'cauda em x '+(j.cauda.x-j.cur.x*16|0))}
{const j=novo();j.comeca('l',530);j.bichosFora=1;j.p.money=12;j.p.hp=1;j.machuca(j.p.x+30);const m1=j.diario.at(-1),c1=j.cauda.money;j.anda(110);const casa=pe(j),semCauda=!j.p.hasTail,din=j.p.money;
 j.p.money=5;j.p.hp=1;j.p.inv=0;j.machuca(j.p.x+30);const m2=j.diario.at(-1),c2=j.cauda.money;j.anda(110);
 diz('perde: foge, larga a cauda com o dinheiro e volta na rede',c1===12&&semCauda&&din===0&&casa.startsWith('s '),m1+' ['+casa+']');
 diz('perde de novo: a antiga some e nasce outra',c2===5&&m2.includes('12 tostões, perdidos'),m2);
 j.bichosFora=1;if(j.cauda)j.anda(200,j.cauda.x>j.p.x?'r':'l',()=>j.cauda);diz('pega a cauda nova de volta',!j.cauda&&j.p.hasTail&&j.p.money===5,j.diario.at(-1))}
{const j=novo();j.comeca('l',318);j.bichosFora=1;j.anda(3);j.p.y=j.cur.y*16+190-20;j.p.x=j.cur.x*16+211;let q=0,ant=0;for(let i=0;i<420&&j.p.hp===5;i++){const f=j.cur.y*16+279-j.p.y-20;if(j.p.cd<=0&&j.p.vy>1&&f<30)j.aperta('a','dn');else j.anda(1,'dn');if(j.p.vy<-6&&ant>=-6)q++;ant=j.p.vy}diz('quicar com a palitada nos espinhos (só para quem quiser)',q>=5&&j.p.hp===5,q+' quiques em 7 s')}
for(const[de,ate,k,n]of[[300,150,'l','esquerda'],[150,300,'r','direita']]){const j=novo();j.comeca('l',de);j.bichosFora=1;const s=k==='l'?-1:1,px=()=>j.p.x+5-j.cur.x*16;j.anda(200,k,()=>s<0?px()>252:px()<180);j.aperta('j',k+' j');j.anda(34,k+' j');j.anda(90,k,()=>s<0?px()>ate:px()<ate);diz('pula o espinheiro para a '+n+' sem se machucar, pelo caminho das moedas',j.p.hp===5&&j.p.money>=2,'vida '+j.p.hp+', '+j.p.money+' tostões')}
{const j=novo();j.comeca('s',592,144);j.bichosFora=1;j.anda(5);j.aperta('j','r j');j.anda(16,'r j');j.aperta('dash','r j');j.anda(60,'r',()=>!j.p.onGround);diz('o alto do portão da feira segura o peso',Math.abs(j.p.y+20-j.cur.y*16-112)<1,pe(j))}
{let r=[];for(const[x,y]of[[136,208],[446,192]]){const j=novo();j.comeca('s',x,y-30);j.p.onGround=false;j.anda(40);r.push(Math.abs(j.p.y+20-j.cur.y*16-y)<1)}diz('travessa da cacimba e toldo seguram o peso',r.every(Boolean))}
{const j=novo();j.comeca('a',150,96);j.bichosFora=1;j.anda(200,'l',()=>j.estado==='jogo');const e=j.estado;j.anda(125);diz('pega as garras no santuário',e==='pega'&&j.p.garras&&j.estado==='jogo',j.diario.at(-1))}
{const j=novo();j.comeca('s',310,176);j.anda(5);const a=pe(j),y=j.p.y;j.aperta('j','dn');j.anda(40,'dn');diz('↓ + pulo desce da prateleira',j.p.y>y+20,a+' → '+pe(j))}
{const j=novo();j.comeca('s',300);const y=j.p.y;let topo=0,n=0;j.aperta('j','j');j.anda(60,'j',()=>{topo=Math.max(topo,y-j.p.y);n++;return !j.p.onGround});const x=j.p.x;j.aperta('dash','r');j.anda(14,'r');diz('pulo e carreira',topo>58&&topo<68,'altura '+topo.toFixed(0)+' ('+(topo/28).toFixed(1)+' calangos), '+(n/60).toFixed(2)+' s no ar; carreira '+(j.p.x-x).toFixed(0)+' unidades')}
{const j=novo();j.comeca('g',250,432);j.bichosFora=1;j.anda(60);const[,y]=j.camera();j.anda(90,'dn');const[,z]=j.camera();diz('segurar ↓ olha para baixo',z>y+40,(z-y).toFixed(0)+' unidades')}
{const j=novo();j.comeca('g',90);j.bichosFora=1;j.p.hp=2;j.p.x=j.redes[1].x-5;j.anda(3);j.aperta('u');diz('deitar na rede cura e guarda o lugar',j.p.rest&&j.p.hp===5&&j.bichos.length===4,'bichos de volta: '+j.bichos.length)}


{const j=novo();j.comeca('l',502);j.bichosFora=1;j.anda(3);j.p.hp=1;j.p.money=9;j.machuca(j.p.x+30);j.anda(40);diz('cauda largada junto do morro cai no chão, do lado de fora',j.cauda.y-j.cur.y*16>270&&j.cauda.x-j.cur.x*16>=494,'em '+(j.cauda.x-j.cur.x*16).toFixed(0)+','+(j.cauda.y-j.cur.y*16).toFixed(0))}
process.exit(0);
