/* ---------- a tela do jogo: monta cada quadro, de trás para a frente ---------- */
const cv=$('c'),ctx=cv.getContext('2d',{alpha:false});
let E=3; // pontos de tela por unidade do mundo
const cena={},fila=[];let agoraPinta='',antesEspera='jogo',aoPintar=()=>{};
/* o mundo é grande: ficam prontas só as salas mais perto, até encher a folga de memória do aparelho (em megabytes).
   "fixas" são as que a oficina pediu */
let guarda=16,folgaMB=260;const pesoSala=id=>SALA[id].w*SALA[id].h*.0214*(E/3)**2;const fixas=new Set();
/* todas as salas, das mais perto de uma para as mais longe */
function porPerto(id){const v=[id];for(let i=0;i<v.length;i++)for(const q of VIZINHAS[v[i]])if(!v.includes(q))v.push(q);return v}
const cabem=id=>{const l=[];let mb=0;for(const q of porPerto(id)){mb+=pesoSala(q);if(l.length>3&&(mb>folgaMB||l.length>=guarda))break;l.push(q)}return l};
const quero=()=>cur?[...new Set([...cabem(cur.id),...fixas])]:[];
/* solta a memória de uma sala distante */
function solta(k){const ja=new Set(),f=o=>{if(!o||typeof o!=='object'||ArrayBuffer.isView(o)||ja.has(o))return;ja.add(o);if(o.close)return o.close();if(o.getContext){o.width=o.height=0;return}for(const q of Object.values(o))f(q)};f(k)}
async function pintaUma(id){if(cena[id])return;agoraPinta=id;const k=await pintaSala(SALA[id],E,v=>aoPintar(id,Math.min(.99,v)));acaba(SALA[id],k,E);agoraPinta='';chegou(id,k)}
async function pintaFila(){if(agoraPinta)return;while(fila.length)await pintaUma(fila.shift())}
function chegou(id,k){if(cena[id]||cur&&!quero().includes(id))solta(k);else cena[id]=k;aoPintar(id,1)}
/* pede as salas em volta e solta as que ficaram longe */
function arruma(){
 const q=quero();for(const id of Object.keys(cena))if(!q.includes(id)){solta(cena[id]);delete cena[id]}
 const vez=id=>id===cur?.id?0:fixas.has(id)?1:2;pede(q.filter(id=>!cena[id]).sort((a,b)=>vez(a)-vez(b)));
}
function pede(ids){if(ajuda)ajuda.postMessage({ordem:ids});else{fila.length=0;fila.push(...ids.filter(id=>id!==agoraPinta));if(p)pintaFila()}}
/* o ajudante: outra linha de trabalho pinta as salas, para o jogo não engasgar.
   Ele recebe só a metade do código que pinta (entre as marcas "tinta") e devolve as telas prontas */
const TINTA_JS=(()=>{const s=document.currentScript?.textContent||'',a=s.indexOf('/*[tin'+'ta]*/'),b=s.indexOf('/*[/tin'+'ta]*/');return a<0||b<0?'':s.slice(a,b)})();
let ajuda=null,vigia=0;
function trabalhoDoAjudante(){
 let ordem=[],E=3,pintando='';
 // cada tela vira uma figura que muda de linha sem cópia; o que era repetido continua repetido
 const embala=k=>{const ja=new Map(),vai=[],f=o=>{
  if(!o||typeof o!=='object'||ArrayBuffer.isView(o))return o;if(ja.has(o))return ja.get(o);
  if(o instanceof OffscreenCanvas){const b=o.transferToImageBitmap();ja.set(o,b);vai.push(b);return b}
  const n=Array.isArray(o)?[]:{};ja.set(o,n);for(const q of Object.keys(o))n[q]=f(o[q]);return n};return[f(k),vai]};
 onmessage=async({data:d})=>{
  if(d.E){E=d.E;postMessage({vivo:1});preparaRuidos();preparaMateriais()}
  if(d.letras)for(const l of d.letras){const c=tela(l.im.width,l.im.height);c.getContext('2d').putImageData(l.im,0,0);LETRAS[l.t]={...l,c}}
  if(d.ordem)ordem=d.ordem.filter(id=>id!==pintando);
  if(pintando||!ordem.length)return;
  while(ordem.length){const id=pintando=ordem.shift();try{const k=await pintaSala(SALA[id],E,v=>postMessage({id,v}));acaba(SALA[id],k,E);const[c,vai]=embala(k);postMessage({id,k:c},vai)}catch(e){postMessage({erro:String(e&&e.stack||e)})}}
  pintando='';
 };
}
function chamaAjuda(){
 if(!TINTA_JS||!window.Worker||!window.OffscreenCanvas)return;
 try{
  const u=URL.createObjectURL(new Blob([TINTA_JS,'\n('+trabalhoDoAjudante+')()'],{type:'text/javascript'}));ajuda=new Worker(u);
  ajuda.onmessage=({data:d})=>{
   clearTimeout(vigia);if(d.erro)return dispensa(d.erro);if(d.vivo)return;
   if(!d.k)return aoPintar(d.id,Math.min(.99,d.v));
   chegou(d.id,d.k);
   // o mundo inteiro ficou pronto e nada vai ser solto: o ajudante pode ir embora
   if(guarda>=salas.length&&salas.every(r=>cena[r.id])){ajuda.terminate();ajuda=null;URL.revokeObjectURL(u)}
  };
  ajuda.onerror=e=>{e.preventDefault?.();dispensa(e.message)};vigia=setTimeout(()=>{vigia=setTimeout(()=>dispensa('sem resposta'),1500)},6000);ajuda.postMessage({E});
 }catch(e){ajuda=null}
}
/* sem ajudante (navegador antigo ou bloqueado), a própria página pinta, em fatias curtas */
function dispensa(){clearTimeout(vigia);if(!ajuda)return;ajuda.terminate();ajuda=null;if(p)arruma()}
/* a oficina quer ver uma sala que talvez esteja longe */
function apressa(id){if(cena[id]||fixas.has(id))return;fixas.add(id);if(p)arruma()}
/* entrou numa sala: arruma as vizinhas e, se a tinta desta ainda não secou, espera um instante */
function precisa(id){
 arruma();if(cena[id])return;
 if(estado!=='espera'){antesEspera=estado;estado='espera'}calmo=false;folga=30;$('carrega').classList.add('on');
}

const VIN=(()=>{let c;return()=>{if(c&&c.width===VW)return c;c=tela(VW,VH);const g=pincel(c),q=g.createRadialGradient(VW/2,VH*.46,VH*.42,VW/2,VH/2,VW*.62);q.addColorStop(0,'rgba(14,6,10,0)');q.addColorStop(1,'rgba(14,6,10,.5)');g.fillStyle=q;g.fillRect(0,0,VW,VH);return c}})();
const LM=tela(VW/2,VH/2),SOPRO={}; // mapa de luz e telas auxiliares
/* escuridão de cada lugar. Onde há luta ou pintura na parede é um pouco mais claro, para se ver bem */
const AMB={ocre:'rgb(152,126,110)',azul:'rgb(118,144,158)',barragem:'rgb(120,134,140)',casarao:'rgb(146,122,140)',noite:'rgb(176,160,200)',gruta:'rgb(112,130,146)',luar:'rgb(176,186,220)',forno:'rgb(158,128,116)',p:'rgb(142,154,162)',q:'rgb(140,150,156)',t:'rgb(130,146,154)',c:'rgb(124,142,154)'};
/* paredes pintadas: um clarão morno em cada quadro */
const QUADROS={p:[[140,180,70],[284,124,78],[418,164,112],[548,126,78]],c:[[44,160,66]],q:[[48,206,64],[212,172,78],[350,226,60],[250,326,76],[78,84,58],[360,70,52]]};
const ip=(e,a)=>{const dx=e.x-(e.px??e.x),dy=e.y-(e.py??e.y);return Math.abs(dx)>14||Math.abs(dy)>14?[e.x,e.y]:[e.x-dx*(1-a),e.y-dy*(1-a)]};
/* onde a sombra cai */
function apoio(x,y,q=5){for(let j=Math.floor(y/T),n=0;n<q;n++,j++){const c=bloco(Math.floor(x/T),j);if(c==='#'||((c==='='||c==='T')&&j*T>=y-2))return j*T;const h=chaoEm(x,j*T+8);if(h<(j+1)*T&&h>=y-8)return h}return 1e6}
let SOMBRA;
function sombraDe(g,x,y,l,ate=70){const s=apoio(x,y,ate/14|0),d=s-y;if(d>ate)return;SOMBRA=SOMBRA||(()=>{const c=tela(64,24),q=pincel(c);q.save();q.translate(32,12);q.scale(1,.375);const z=q.createRadialGradient(0,0,0,0,0,32);z.addColorStop(0,'rgba(12,5,8,.7)');z.addColorStop(.55,'rgba(12,5,8,.32)');z.addColorStop(1,'rgba(12,5,8,0)');q.fillStyle=z;q.fillRect(-32,-32,64,64);q.restore();return c})();const k=1-Math.max(0,d)/ate,w=l*(.6+.4*k);g.globalAlpha=k;g.drawImage(SOMBRA,x-w/2,s-w*.13,w,w*.3);g.globalAlpha=1}
/* desenha algo numa tela à parte e cobre com uma cor chapada (clarão do golpe, rastro da carreira) */
function chapado(g,x,y,raio,c,alfa,fn,so){
 const n=Math.ceil(raio*2*E),k=SOPRO[n]||(SOPRO[n]=tela(n,n)),q=pincel(k);q.clearRect(0,0,n,n);q.setTransform(E,0,0,E,(raio-x)*E,(raio-y)*E);fn(q);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=so?1:alfa;q.fillStyle=c;q.fillRect(0,0,n,n);q.globalAlpha=1;q.globalCompositeOperation='source-over';
 g.globalAlpha=so?alfa:1;g.drawImage(k,x-raio,y-raio,raio*2,raio*2);g.globalAlpha=1;
}

/* qual pose o calango está fazendo agora */
function jeito(){
 if(p.rest)return['rede',p.t,{},{semArma:true,olho:p.t%340<250?2:1,noAr:1}];
 if(estado==='foge')return['foge',0,{fase:p.fase},{cauda:false,boca:1+Math.sin(p.t*.5)*.25,olho:4,semArma:true}];
 if(estado==='pega')return['pega',pegaT,{},{olho:4,boca:.5}];
 if(estado==='fala')return['fala',p.t,{},{}];
 if(estado==='cena'&&p.onGround)return['parado',p.t,{},{olho:4}];
 if(p.goleT>0)return['bebe',p.goleT,{},{leva:levaQuartinha(p.goleT),olho:viraGole(p.goleT)>.4?2:0,boca:p.goleT>41?.5:0}];
 if(p.knock>0&&p.inv>52)return['dano',14-p.knock,{},{olho:3,boca:.8,noAr:1}];
 if(p.pisa>0)return p.pisa<9?['pisaSobe',p.pisa,{},{olho:4,noAr:1,aceso:1}]:['pisaDesce',p.pisa,{},{olho:1,noAr:1,aceso:1}];
 if(p.dashT>0)return['dash',12-p.dashT,{},{olho:1,noAr:1}];
 if(p.magiaT>3)return[p.magiaK==='u'?'soltaCima':'solta',16-p.magiaT,{},{olho:1,boca:.6,noAr:!p.onGround}];
 if(p.atk>0&&p.golpeDir==='r')return['riscada',durGolpe()+2-p.atk,{},{olho:1,aceso:1,noAr:!p.onGround}];
 if(p.atk>0)return[p.golpeDir==='u'?'golpeCima':p.golpeDir==='d'?'golpeBaixo':p.golpeB?'golpeB':'golpeA',(1-p.atk/durGolpe())*14,{ar:!p.onGround},{olho:1,noAr:!p.onGround}];
 if(p.quina>0)return['beirada',10-p.quina,{},{noAr:1,semArma:true}];
 if(p.nada)return[Math.abs(p.vx)>.6||Math.abs(p.vy)>1?'nada':'boia',p.t,{},{noAr:1}];
 if(p.liso)return['parede',p.t,{},{noAr:1}];
 if(p.carga>14&&p.onGround&&Math.abs(p.vx)<.7)return['carga',p.t,{},{aceso:p.carga>=40?1:.4,olho:1}];
 if(!p.onGround)return[p.vy<0?'sobe':'cai',p.t,{},{noAr:1,olho:p.vy>5?4:0}];
 if(Math.abs(p.vx)>.7)return['corre',p.t,{fase:p.fase},{}];
 if(p.pouso>0)return['pousa',7-p.pouso,{},{olho:1}];
 return['parado',p.t,{},{}];
}
const vis={nome:'',de:null,pose:null,q:0,puxa:0,rastro:[]};
function poseAgora(){
 const[n,u,o,ex]=jeito(),alvo=poseDe(n,u,o);
 if(p.onGround&&Math.abs(p.vx)>.7&&(n==='golpeA'||n==='golpeB'||n==='golpeCima')){const c=poseDe('corre',0,{fase:p.fase});for(const i of['nx','ny','na','fx','fy','fa'])alvo[i]=c[i]}
 if(n!==vis.nome){vis.de=vis.pose||alvo;vis.nome=n;vis.q=quadro}
 const k=Math.min(1,(quadro-vis.q+1)/(n[0]==='g'?2:n==='dash'||n==='dano'?2.5:6));vis.pose=k<1?misturaPose(vis.de,alvo,suave(0,1,k)):alvo;
 vis.puxa=mistura(vis.puxa,trava(p.vy*.012,-.05,.1),.12);
 return{pose:vis.pose,t:p.t,traje,arma,garras:p.garras,cauda:p.hasTail,puxa:vis.puxa,aceso:p.aceso>0?.62+.12*Math.sin(p.t*.4):p.carga>=40?.9:0,...ex};
}
/* as asas de carcará aparecem só no segundo pulo: abrem, batem para baixo e somem */
function asasDele(g,cx,cy,face,u){
 const a=mistura(-1.15,.75,suave(.12,.7,u)),k=suave(0,.16,u)*(1-suave(.78,1,u));if(k<=0)return;
 for(const[x,s,r]of[[-2,1,0],[2.4,.86,.28]])for(const c of[1,0]){g.save();g.translate(cx+x*face,cy-14);g.scale(face*k*s,k*s);g.rotate(a+r);g.globalAlpha=k;g.drawImage(c?BI.asinha.k2:tinge(BI.asinha),-BI.asinha.x,-BI.asinha.y,BI.asinha.w,BI.asinha.h);g.restore()}g.globalAlpha=1;
}
function desenhaHeroi(g,a){
 const[x,y]=ip(p,a),cx=x+p.w/2,cy=y+p.h,d=poseAgora();
 if(p.rest){const r=redes[cp],k=Math.sin(quadro*.028)*(MOLE?0:1.4);calango(g,r.x+4+k,r.y-9,1,d);return}
 if(estado==='saco'&&lenda.saco>24||desenhaNaCaixa(g,cx,cy))return;
 if(p.dashT>0||vis.rastro.length){if(p.dashT>0)vis.rastro.push({x:cx,y:cy,f:p.face,d,v:9,c:p.chifre?'#ff8a3c':'#2fb9d2'});vis.rastro=vis.rastro.filter(r=>--r.v>0);if(!MOLE)for(const r of vis.rastro)if(r.v%3===0)chapado(g,r.x,r.y-14,34,r.c,r.v*.05,q=>calango(q,r.x,r.y,r.f,r.d),1)}
 sombraDe(g,cx,cy,26);
 if(p.bateu>0)asasDele(g,cx,cy,p.face,1-p.bateu/14);
 const some=p.inv>0&&estado==='jogo'&&p.knock<=0&&Math.floor(p.inv/5)%2;
 if(congela>0&&p.inv>60)chapado(g,cx,cy-14,38,'#fff4e6',.85,q=>calango(q,cx,cy,p.face,d));
 else{if(some)g.globalAlpha=.42;calango(g,cx,cy,p.face,d);g.globalAlpha=1}
 if(p.carga>8&&!MOLE){const k=Math.min(1,p.carga/40),pr=p.carga>=40;g.globalCompositeOperation='lighter';clareia(g,pr?'#ffd27a':'#ff8a3c',cx-p.face*6,cy-13,pr?26+Math.sin(quadro*.5)*3:10+k*12,pr?.7:.45*k);g.globalCompositeOperation='source-over';if(!pr)for(let i=0;i<4;i++){const u=(quadro*.05+i*.25)%1,a=i*1.7+quadro*.02,R=26*(1-u);g.globalAlpha=u*k;g.fillStyle='#ffc45a';g.beginPath();g.arc(cx-p.face*6+Math.cos(a)*R,cy-13+Math.sin(a)*R,.9,0,TAU);g.fill()}g.globalAlpha=1}
 if(p.pisa>8){g.globalCompositeOperation='lighter';clareia(g,'#ff7a2a',cx,cy-6,30,.75);g.globalCompositeOperation='source-over';for(const s of[-1,1])for(const[z,c]of[[1,'#f0501e'],[.6,'#ffd27a']]){g.fillStyle=c;g.globalAlpha=.8;g.beginPath();g.moveTo(cx+s*3,cy+3);g.quadraticCurveTo(cx+s*13*z,cy-4,cx+s*(8+Math.sin(quadro*.9+s)*2)*z,cy-34*z);g.quadraticCurveTo(cx+s*5,cy-14,cx+s*3,cy+3);g.fill()}g.globalAlpha=1}
 // com o chifre de barro, a carreira vira chifrada
 if(p.dashT>0&&p.chifre)for(const c of[1,0])bota(g,BI.boChifre,cx+p.face*15,cy-13,p.face*1.35,.5,.5,c);
 if(estado==='pega'){const h=y-19+Math.sin(quadro*.08);g.globalCompositeOperation='lighter';clareia(g,'#ffd76a',cx,h,34,.5);g.globalCompositeOperation='source-over';premioVivo(g,pegaO,cx,h-(pegaO==='ticao'||pegaO==='escondido'?6:4),quadro)}
 if(p.atk>0&&!p.pesa)riscoVivo(g,cx+p.face*(p.golpeDir==='s'?3:1),cy-(p.golpeDir==='u'?17:p.golpeDir==='d'?9:13),p.face,p.golpeDir,p.golpeB,1-p.atk/(durGolpe()+(p.golpeDir==='r'?2:0)),arma,p.aceso>0,esticaRisco());
}
function desenhaBicho(g,e,x,y){
 const cx=x+e.w/2;if(PINTA_MOB[e.t])prontaBicho(e.t);
 if(e.t==='esc')escorpiao(g,cx,y+e.h,{dir:e.dir,t:e.ft,arma:e.arma,bote:e.bote,parado:e.modo!=='anda'});
 else if(e.t==='car')carcara(g,cx,y+e.h/2,{dir:e.dir,t:e.ft,mergulho:e.merg,arma:e.arma});
 else if(e.t==='gal')galo(g,cx,y+e.h,{dir:e.dir,t:e.ft,arma:e.arma,ar:!e.onGround,vy:e.vy});
 else if(e.t==='tra')traira(g,cx,y+e.h/2,{dir:e.dir,t:e.ft,a:Math.atan2(e.vy,Math.abs(e.vx)+2.2)});
 else if(TRACO_MOB[e.t])TRACO_MOB[e.t](g,e,x,y);
 else morcego(g,cx,y+e.h/2,{dir:e.dir,t:e.ft,dorme:e.modo==='dorme'});
}
/* corpo de bicho derrotado: de costas no chão e sem a cor de vida, para ninguém confundir com bicho em pé. Pintado uma vez só por tipo */
const CORPOS={};
/* boneco desmontado já está no chão; bicho comprido deita; os outros ficam de pernas para o ar */
const viraCorpo=(g,e)=>{if(MOB[e.t]?.caidoComo&&e.deitou)return;if(e.h>e.w*1.25)g.rotate(e.dir<0?Math.PI/2:-Math.PI/2);else g.scale(1,-1)};
const semVida=e=>({...e,modo:MOB[e.t]?.caidoComo||e.modo,ferrao:null,brilho:0,arma:0,bote:0,merg:0,vist:1,vx:0,vy:0,ox:-e.w/2,oy:-e.h/2,bx:0,by:e.h/2+10});
function corpoDeBicho(e){
 const id=e.t+(e.k||1),M=46;if(CORPOS[id])return CORPOS[id];const c=tela(M*2*E,M*2*E),g=pincel(c);g.setTransform(E,0,0,E,M*E,M*E);viraCorpo(g,{...e,dir:1,deitou:1});desenhaBicho(g,{...semVida(e),dir:1,ft:0,monta:0},-e.w/2,-e.h/2);
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-atop';g.fillStyle='rgba(38,28,44,.5)';g.fillRect(0,0,c.width,c.height);
 // até onde o desenho desce, para as costas encostarem no chão
 const d=g.getImageData(0,0,c.width,c.height).data;let y=c.height-1;busca:for(;y>0;y--)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>150)break busca;
 return CORPOS[id]={c,M,base:(y+1)/E-M};
}
function desenhaCaido(g,e){
 g.save();if(e.deitou){const q=corpoDeBicho(e),s=(q.base-e.h/2)*Math.min(1,e.frio*2);g.translate(e.x+e.w/2,e.y+e.h/2-s+.6);g.rotate(e.gira);
  if(e.frio<1){g.save();viraCorpo(g,e);desenhaBicho(g,semVida(e),-e.w/2,-e.h/2);g.restore();g.globalAlpha=e.frio}
  g.scale(e.dir<0?-1:1,1);g.drawImage(q.c,-q.M,-q.M,q.M*2,q.M*2)}
 else{g.globalAlpha=Math.min(1,e.vida/16);g.translate(e.x+e.w/2,e.y+e.h/2);g.rotate(e.gira);viraCorpo(g,e);desenhaBicho(g,semVida(e),-e.w/2,-e.h/2)}
 g.restore();
}
/* estes voam, nadam ou ficam na parede: não têm sombra no chão */
const SEM_SOMBRA=new Set(['tra','pir','mao','cip','vis','mur','vag','som','cor']);
/* onde acende o sinal de que o golpe vem vindo */
function sinal(g,e,x,y){
 const cx=x+e.w/2;if(e.t==='esc')return aviso(g,cx+e.dir*-3,y-15,e.arma);if(e.t==='car')return aviso(g,cx+e.dir*12,y+1,e.arma);if(e.t==='gal')return aviso(g,cx+e.dir*7,y-9,e.arma);
 if(MOB[e.t]&&e.arma>.55)aviso(g,cx+e.dir*(e.w*.3),y-({lou:12,bod:16,ema:6,gar:4,mam:10,bic:8}[e.t]??5),e.arma,.86);
}
/* palito em brasa: mais um de vida */
function ticao(g,x,y){for(const q of[1,0])bota(g,CAL.fosforo,x,y+10,-Math.PI/2,1,1,q);chama(g,x,y-10.6,6.2,quadro,2)}
/* o que está à venda na feira, exposto em cima do balcão */
function mercadoria(g,c,t){
 const y=c.y-18,o=c.o,meu=o===arma||o===traje,b=MOLE?0:Math.sin(t*.05+c.x)*.7;
 if(o==='brasa'){if(!comprados.has(o)){g.globalCompositeOperation='lighter';clareia(g,'#ff9a3c',c.x,c.y-24,24,.5);g.globalCompositeOperation='source-over';ticao(g,c.x,c.y-22+b)}return}
 if(!comprados.has(o)){g.globalCompositeOperation='lighter';clareia(g,'#ffd98a',c.x,y-9,17,.4);g.globalCompositeOperation='source-over'}
 g.globalAlpha=meu?.35:1; // o que ele já está usando fica só como lembrança na banca
 if(o==='candeeiro'){if(!comprados.has(o))premioVivo(g,'candeeiro',c.x,y-6+b,t,1.1)}
 else if(o==='picole'||o==='espinho'){const q=CAL[o];for(const k of[1,0])bota(g,q,c.x,y+1+b*.3,-Math.PI/2+.12,.86,.86,k)}
 else{vara(g,c.x,y+3,c.x,y-7,1.7,LUZ[cur.clima],c.x|0);const q=CAL[TRAJES[o].chapeu];for(const k of[1,0])bota(g,q,c.x-(o==='vaqueiro'?.6:0),y-7.4+b*.3,-.06,.95,.95,k)}
 g.globalAlpha=1;
}
/* o vento que sobe pelo poço do ninho: é ele que segura quem pula */
function ventoDoPoco(g,x0,x1,y0,y1,t){
 if(MOLE)return;g.lineCap='round';for(let i=0;i<13;i++){const u=(i*.382+t*(.0052+(i%4)*.0013))%1,x=x0+7+((i*.618)%1)*(x1-x0-14),y=mistura(y1,y0-34,u),l=16+i%5*7;g.globalAlpha=.36*Math.sin(u*Math.PI);g.strokeStyle='#fff2e2';g.lineWidth=.8+(i%3)*.4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.sin(t*.05+i)*3,y-l/2,x,y-l);g.stroke()}g.globalAlpha=1;
}
function brilhoPonta(g,x,y,k){g.globalCompositeOperation='lighter';clareia(g,'#ff6a4a',x,y,6*k,.8);g.globalCompositeOperation='source-over';g.fillStyle='#fff1e4';for(const a of[0,Math.PI/2]){g.save();g.translate(x,y);g.rotate(a+.3);g.beginPath();g.moveTo(-3.4*k,0);g.lineTo(0,-.42*k);g.lineTo(3.4*k,0);g.lineTo(0,.42*k);g.fill();g.restore()}}
function mato(g,ls,ox,oy,x0,x1){
 const px=p.x+p.w/2-ox,py=p.y+p.h-oy,corre=Math.abs(p.vx)>.6;
 for(const m of ls){
  if(m.x<x0-16||m.x>x1+16)continue;
  const d=m.x-px,q=Math.abs(d)<13&&Math.abs(m.y-py)<12?(1-Math.abs(d)/13)*(d<0?-1:1)*(corre?.75:.4):0,v=MOLE?0:Math.sin(quadro*.028+m.f+m.x*.011)*.1+Math.sin(quadro*.071+m.f*2)*.035;
  m.e=mistura(m.e||0,q,.2);const s=v+m.e;g.save();g.transform(m.k,0,-s*m.k,m.k*(1-Math.abs(m.e)*.2),m.x,m.y);g.drawImage(m.p.c,-m.p.x,-m.p.y,m.p.w,m.p.h);g.restore();
 }
}

function desenha(a){
 const g=ctx,k=cena[cur.id],r=cur;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
 if(!k){g.fillStyle='#0d0808';g.fillRect(0,0,cv.width,cv.height);return}
 const tr=MOLE||!AJUSTE.tremor?0:tremor,cx=Math.round((mistura(camAX,camX,a)+(Math.random()-.5)*tr)*E)/E,cy=Math.round((mistura(camAY,camY,a)+(Math.random()-.5)*tr)*E)/E,ox=r.x*T,oy=r.y*T,lx=trava(cx-ox,0,k.w-VW),ly=trava(cy-oy,0,k.h-VH);
 const sala=()=>g.setTransform(E,0,0,E,-lx*E,-ly*E),mundo=()=>g.setTransform(E,0,0,E,-(lx+ox)*E,-(ly+oy)*E),t=quadro,cl=r.clima,luz=LUZ[cl],chefe=fera&&fera.def.sala===r.id?NA_TELA[fera.id]:null,naParede=!!chefe?.naParede?.(fera);
 const naTela=(x,y,m)=>x>lx-m&&x<lx+VW+m&&y>ly-m&&y<ly+VH+m; // em unidades da sala
 for(const c of k.cam){g.drawImage(c.c,Math.round(-lx*c.fx*E),Math.round(-ly*c.fy*E),c.w*E,c.h*E);if(c.olhos)olhosDeLonge(g,c,lx,ly,t)}
 lendaFundo(g,k,r,lx,ly,t,a);
 sala();mato(g,k.mato.atras,ox,oy,lx,lx+VW);
 g.setTransform(1,0,0,1,0,0);g.drawImage(k.palco,-lx*E,-ly*E);
 // objetos vivos
 sala();
 for(const b of BANDEIRAS[r.id]||[])bandeirinhas(g,...b,t,luz);
 for(const f of PROMESSAS[r.id]||[])if(f[0]>lx-20&&f[0]<lx+VW+20)cordaDeFitas(g,...f,t,luz);
 if(r.id==='s'){const y=r.chao[446]+2-38;for(const[x,n]of varal)folheto(g,446+x,y+(1-(x/37)**2)*2.4,7.2,9,n,MOLE?0:Math.sin(t*.031+x)*.07)}
 if(r.id==='n')ventoDoPoco(g,624,672,272,448,t);
 {const w=tampas[r.id];if(w){const x=w.x-ox,y=w.y-oy,z=w.t?suave(0,34,w.t):w.aberta?1:0,q=k.tampa||(k.tampa=tampa(luz,E));g.save();g.translate(x+z*47,y-Math.sin(z*Math.PI)*34-z*7);g.rotate(z*(Math.PI*2+.42));g.drawImage(q.c,-q.x,-q.y,q.w,q.h);g.restore()}}
 faseAtras(g,k,r,lx,ly,t);lendaMeio(g,r,lx,ly,t);
 for(const w of k.taipas||[]){const q=quebradas.has(w.id)?w.q:w.p;if(!q)continue;g.drawImage(q.c,w.x-q.x,w.y+(q===w.q?2:.5)-q.y,q.w,q.h)}
 const atica=lutando()?1.3:1; // o fogo cresce enquanto o chefe está acordado
 for(const[x,y,s,n]of k.chamas||[])if(x>lx-20&&x<lx+VW+20)chama(g,x,y,s>4?s*atica:s,t,n||0,cl==='poente'||cl==='dourada'||cl==='aurora');
 if(naParede){mundo();desenhaFera(g,a);sala()}
 portaDaArena(g,k,r);
 mundo();
 for(const c of coisas)if(c.k==='venda'&&c.sala===r.id)mercadoria(g,c,t);
 for(const d of redes)if(d.sala===r.id){const deitado=p.rest&&redes[cp]===d;redeViva(g,d.x,d.y,t,deitado?1:0,0);if(!deitado)redeViva(g,d.x,d.y,t,0,1)}
 for(const q of premios)if(q.sala===r.id&&naTela(q.x-ox,q.y-oy,40)&&temPremio(q.id)){const y=q.y+Math.sin(t*.05)*1.5,f=q.id==='ticao'||q.id==='escondido';g.globalCompositeOperation='lighter';clareia(g,f?'#ff9a3c':q.tipo==='cauda'?'#7fe6f2':'#ffcf6a',q.x,y-(f?6:2),f?34:q.tipo==='cauda'?22:28,.52+.12*Math.sin(t*.07));g.globalCompositeOperation='source-over';sombraDe(g,q.x,q.y+14,14);premioVivo(g,q.id,q.x,y,t);if(t%15===0&&estado!=='titulo')brasa(q.x+acaso(-9,9),y+(f?-10:4),0,-.4)}
 for(const o of ouro)if(!o.got&&o.sala===r.id&&naTela(o.x-ox,o.y-oy,18)){const y=o.y+3+Math.sin(t*.06+o.x)*1.2,s=Math.cos(t*.05+o.x*.3);sombraDe(g,o.x+3,o.y+6,7);g.globalCompositeOperation='lighter';clareia(g,'#ffc94a',o.x+3,y,15,.42);g.globalCompositeOperation='source-over';clareia(g,'#200a06',o.x+3,y,10.5,.85);for(const q of[1,0])bota(g,BI.tostao,o.x+3,y,0,1.22*Math.max(.5,Math.abs(s)),1.22,q);if((t+(o.x|0)*7)%130<9)aviso(g,o.x+4,y-1.6,.86)}
 for(const d of Object.values(DONOS))if(d.sala===r.id&&emCasa(d))penduraCauda(g,d.px,d.py,d.f,t);
 for(const c of coisas)if(c.sala===r.id&&(c.k==='npc'||c.k==='sineta')&&(!c.so||c.so())){sombraDe(g,c.x,c.y-1,c.k==='npc'?34:16);(c.k==='npc'?desenhaGente:desenhaSineta)(g,c,t)}
 desenhaDescida(g,a,t);
 for(const e of caidos)if(e.deitou&&naTela(e.x-ox,e.y-oy,50))desenhaCaido(g,e);
 for(const e of bichos)if(e.vivo&&e.modo!=='fundo'&&e.modo!=='borbulha'){
  const[x,y]=ip(e,a);if(x<lx+ox-40||x>lx+ox+VW+40)continue;if(e.modo!=='dorme'&&!SEM_SOMBRA.has(e.t))sombraDe(g,x+e.w/2,y+e.h,e.w+6);
  if(e.brilho>3)chapado(g,x+e.w/2,y+e.h/2,36,'#fff4e6',.8,q=>desenhaBicho(q,e,x,y));else desenhaBicho(g,e,x,y);
  sinal(g,e,x,y);
 }
 for(const e of caidos)if(!e.deitou)desenhaCaido(g,e);
 if(r.id==='w1')desenhaPortao(g,t);if(r.id==='w7')desenhaDentro(g,t);else if(r.id==='w6'&&feitos.has('final2'))desenhaNascente(g,t);
 if(chefe&&!naParede)desenhaFera(g,a);
 for(const q of tralhas){const[x,y]=ip(q,a);q.k==='solto'||q.k==='bala'&&SOLTO[q.tipo]?SOLTO[q.nome||q.tipo](g,q,x,y,t):q.k==='bala'?bala(g,q,x,y,t):q.k==='estrondo'?estrondo(g,q,x,y):tralha(g,q,x,y,t)}
 desenhaTiros(g,a,t);
 if(cauda){const[x,y]=ip(cauda,a);sombraDe(g,x+7,y+3,24);g.globalCompositeOperation='lighter';clareia(g,'#46d3e6',x+7,y-1,20+Math.sin(t*.07)*2,.32);g.globalCompositeOperation='source-over';caudaSolta(g,x+7,y+5,{t:cauda.t});for(let i=0;i<Math.min(5,Math.ceil(cauda.money/4));i++)for(const q of[1,0])bota(g,BI.tostao,x+17+i*3.2-(i>2?8:0),y+1.6-(i>2?4:0),.2*i,.8,.8,q);if(t%12===0)brasa(x+acaso(0,14),y,0,-.4)}
 desenhaHeroi(g,a);desenhaGole(g,a);
 lendaFrente(g,r,lx,ly,t,a);
 if(p.rest)redeViva(g,redes[cp].x,redes[cp].y,t,1,1);
 if(r.id==='w1')desenhaCarrancaNoAr(g,t);
 for(const c of moedas){const[x,y]=ip(c,a),s=Math.cos(c.t*.16);for(const q of[1,0])bota(g,BI.tostao,x+2.5,y+1.8,0,1.12*Math.max(.45,Math.abs(s)),1.12,q)}
 sala();faseFrente(g,k,r,t);for(const e of k.espinhos||[])if(e.x-e.p.x+e.p.w>lx&&e.x-e.p.x<lx+VW&&e.y-e.p.y<ly+VH){g.drawImage(e.p.c,e.x-e.p.x,e.y-e.p.y,e.p.w,e.p.h);
  // de vez em quando uma ponta faísca: o olho vai nela antes do pé
  if(!MOLE)for(let i=0,ps=e.p.pontas,n=Math.ceil(e.p.w/64);i<n;i++){const u=(t+i*23)%70;if(u<14){const[a,b]=ps[(((t+i*23)/70|0)*31+i*47)%ps.length];brilhoPonta(g,e.x+a,e.y+b,Math.sin(u/14*Math.PI))}}}
 mato(g,k.mato.frente,ox,oy,lx,lx+VW);
 mundo();desenhaFaiscas(g);
 espelhoNovo=false;g.setTransform(1,0,0,1,0,0);for(const w of k.aguas||r.rasas||[])aguaViva(g,w,lx,ly,t);
 if(r.agua)aguaFunda(g,r,k,lx,ly,t);
 // luz do lugar: escurece tudo e acende só em volta das chamas
 const hx=ip(p,a)[0]+5-ox,hy=ip(p,a)[1]+4-oy,tremula=MOLE?1:.93+.07*Math.sin(t*.31)+.04*Math.sin(t*.83);
 const poco=r.id==='c'?tampas.s.aberta?1.6:.8:1; // com a tampa aberta, desce mais sol pela cacimba
 const breu=r.escuro&&estado!=='titulo',ceuDeNoite=cl==='luar'||cl==='noite',amb=breu?'rgb(25,28,36)':AMB[r.id]||AMB[cl];
 if(amb){
  const m=LM.getContext('2d');m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.fillStyle=amb;m.fillRect(0,0,LM.width,LM.height);lendaBreu(m);m.globalCompositeOperation='lighter';m.setTransform(.5,0,0,.5,-lx/2,-ly/2);lendaLuz(m,k,r,lx,ly,t);
  for(const f of k.feixes||[])feixeVivo(m,f,t,1.5*poco);
  for(const[x,y,q,f,c]of k.luzes||[])clareia(m,c,x,y,q,f*(MOLE?1:.95+.05*Math.sin(t*.17+x)));
  for(const[x,y,s,n]of k.chamas||[])clareia(m,'#ffb266',x,y-3,(s>3.05?104:52)*(ceuDeNoite?.72:1),(ceuDeNoite?.62:.9)*(MOLE?1:.92+.08*Math.sin(t*.23+x)));
  {const z=breu?(p.candeeiro?124:50)+(tem('vagalume')?46:0):86;clareia(m,'#ffd9b0',hx,hy,z,(breu?1:cl==='luar'||cl==='noite'?.25:.5)*tremula);if(p.goleT>0||p.novaT>0)clareia(m,'#cfeeff',hx,hy,54,.35+.4*p.novaT/26);if(breu&&p.candeeiro)clareia(m,'#ffcf9a',hx,hy,z*.55,.7)}
  for(const q of tiros)clareia(m,'#ffb870',q.x+q.w/2-ox,q.y+q.h/2-oy,q.k==='bola'?96:120,1);
  for(const f of r.fogo||[]){const u=fogoEm(f);if(u>0)clareia(m,'#ffa860',f[0]*T,f[1]*T-u*30,40+u*70,.9)}
  for(const c of coisas)if(c.sala===r.id&&(c.k==='alav'||c.k==='npc'||c.k==='sineta')&&(!c.so||c.so())&&naTela(c.x-ox,c.y-oy,40))clareia(m,'#ffe0b8',c.x-ox,c.y-14-oy,breu?34:54,.6);
  // o que se pega e o que machuca nunca somem no escuro
  for(const q of premios)if(q.sala===r.id&&naTela(q.x-ox,q.y-oy,80)&&temPremio(q.id))clareia(m,q.tipo==='cauda'?'#a8f0f8':'#ffcf7a',q.x-ox,q.y-oy-4,breu?46:78,.85);
  for(const o of ouro)if(!o.got&&o.sala===r.id&&naTela(o.x-ox,o.y-oy,26))clareia(m,'#ffd98a',o.x+3-ox,o.y+3-oy,24,.6);
  for(const[a,b,y]of k.perigo||[])for(let x=a+8;x<b;x+=26)if(naTela(x,y,30))clareia(m,'#ff9a80',x,y,30,.55);
  for(const e of bichos)if(e.vivo&&e.modo!=='fundo'&&e.t!=='esc'&&naTela(e.x-ox,e.y-oy,56))clareia(m,'#ffe0c0',e.x+e.w/2-ox,e.y+e.h/2-oy,e.t==='vag'?70:e.t==='mor'&&e.modo==='dorme'?22:40,e.t==='vag'?.9:breu?.26:.42);
  for(const q of tralhas)clareia(m,'#ffe0b8',q.x+q.w/2-ox,q.y+q.h/2-oy,34,.62);
  if(r.id==='w1'&&!quebradas.has('carrancas')){const[x,y]=portaoEm();clareia(m,'#e8dcc8',x-ox,y-66-oy,86+portao.abrindo*.3,.85)}
  if(r.id==='w7')clareia(m,'#a8f0ff',emPaz('medo')?22*T:50,19*T-18,90,.9);
  if(cauda)clareia(m,'#7fe6f2',cauda.x+7-ox,cauda.y-oy,46,.6);
  for(const[x,y,q]of QUADROS[r.id]||[])clareia(m,'#ffd2a0',x,y,q,.5);
  if(chefe?.luz)for(const[x,y,q,f]of chefe.luz(fera))clareia(m,'#ffd09a',x-ox,y-oy,q,f); // o chefe nunca some no escuro
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.drawImage(LM,0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';
 }
 const dia=cl==='poente'||cl==='dourada'||cl==='aurora'||cl==='branca'||cl==='vazante'||cl==='mata'||cl==='inverno'||cl==='subida';
 sala();g.globalCompositeOperation='lighter';
 for(const f of k.feixes||[])feixeVivo(g,f,t,.75*poco);
 for(const[x,y,s,n]of k.chamas||[])clareia(g,'#ff9a3c',x,y-3,(s>3.05?34:17)*(ceuDeNoite?.7:.86),(dia?.1:ceuDeNoite?.12:.2)*tremula); // de dia a chama ilumina menos
 for(const[a,b,y]of k.perigo||[])for(let x=a+8;x<b;x+=26)if(naTela(x,y,24))clareia(g,'#ff3018',x,y,24,.13);
 for(const[x,y,q,c]of k.fulgor||[])if(naTela(x,y,q))clareia(g,c,x,y,q,.3*(MOLE?1:.85+.15*Math.sin(t*.03+x)));
 for(const e of bichos)if(e.vivo&&e.modo==='dorme')for(const q of[3.8,9.2])clareia(g,'#ffc23a',e.x+q-ox,e.y+7-oy,4.2,.55); // olho de morcego aceso
 lendaFulgor(g,r,t);
 if(chefe?.brilho&&fera.luz){mundo();chefe.brilho(g,fera)}
 g.globalCompositeOperation='source-over';
 // o que passa na frente da câmera
 for(const f of k.perto){const x=(f.x-lx-VW/2)*1.3+VW/2,y=(f.y-ly-VH/2)*1.14+VH/2;if(x<-70||x>VW+70||y<-70||y>VH+80)continue;g.setTransform(E,0,0,E,x*E,y*E);g.globalAlpha=.92;g.drawImage(f.p.c,-f.p.x,-f.p.y,f.p.w,f.p.h)}g.globalAlpha=1;
 g.setTransform(E,0,0,E,0,0);
 const vaga=cl==='luar'||cl==='mata'||cl==='encanto'||r.id==='r'||!!r.vagalumes; // vaga-lumes no alto da serra e na beira do rio
 poeirinhas(g,cl==='gruta'||cl==='azul'?26:r.vagalumes||cl==='encanto'?34:cl==='inverno'?8:20,lx,ly,cl==='luar'||cl==='mata'||cl==='encanto'||r.vagalumes?'#c9f08a':vaga?'#a8f0d0':cl==='gruta'?'#cfe6dc':cl==='azul'?'#9ae8f4':cl==='casarao'?'#e8c8f0':cl==='noite'?'#f0a8c0':cl==='barragem'?'#c8dcd8':'#ffe0a4',vaga?.75:.5,vaga);
 {const f=quantoChove();if(f>.02)chuvaViva(g,lx,ly,t,f)}
 g.drawImage(VIN(),0,0,VW,VH);
 if(cauda&&estado==='jogo'&&salaEm(Math.floor(cauda.x/T),Math.floor(cauda.y/T))===r){
  const x=cauda.x+7-ox-lx,y=cauda.y-oy-ly;
  if(x<0||x>VW||y<0||y>VH){const u=trava(x,12,VW-12),v=trava(y,40,VH-12);g.save();g.translate(u,v);g.rotate(Math.atan2(y-v,x-u));g.fillStyle='#2fc0d8';g.strokeStyle='#1b0f10';g.lineWidth=1.2;g.lineJoin='round';g.beginPath();g.moveTo(8,0);g.lineTo(-4,-6);g.lineTo(-1.5,0);g.lineTo(-4,6);g.closePath();g.stroke();g.fill();g.restore()}
 }
 if(escuro>0){g.globalAlpha=escuro;g.fillStyle='#0d0707';g.fillRect(0,0,VW,VH);g.globalAlpha=1}
}

/* ---------- avisos, conversa e barra de vida ---------- */
let msgT=0,conv=null;
function msg(t,n=260){const m=$('msg');m.classList.remove('grande');msgCru=t;poeDica(m,t);m.classList.add('on');msgT=n}
/* nome do lugar em letra grande; por cima, em letra pequena, o nome do mapa quando ele é novo */
function letreiro(t,sub=''){const m=$('msg');msgCru='';m.textContent='';if(sub){const s=document.createElement('small');s.textContent=sub;m.append(s)}m.append(t);m.classList.add('on','grande');msgT=sub?170:130}
function umaVez(id,t){if(!vistos.has(id)){vistos.add(id);msg(t,360)}}
const noAlto=q=>!['pintura','recado'].includes(q);
function conversa(nome,linhas,rosto,fim,opcoes){
 conv={linhas,i:0,n:0,rosto,fim,opcoes,sel:0};estado='fala';p.vx=0;p.vy=Math.max(0,p.vy);$('msg').classList.remove('on');msgT=0;const a=noAlto(rosto);
 $('quem').textContent=nome;$('fala').classList.toggle('alto',a);$('fala').classList.add('on');$('hud').classList.toggle('some',a);$('jogo').classList.add('lendo');$('opcoes').hidden=true;$('segue').hidden=false;poeSegue();retrato(rosto);poeLinha();
}
/* conversa que acaba em escolha. cada opção: {t título, d explicação, p preço, off não dá agora, faz} */
const pergunta=(nome,texto,opcoes,rosto)=>conversa(nome,[texto],rosto,null,opcoes);
function mostraOpcoes(){
 const l=$('opcoes');l.textContent='';conv.escolhe=true;conv.sel=0;$('segue').hidden=true;
 conv.opcoes.forEach((o,i)=>{const b=el('button','opcao'+(o.off?' falta':''));b.type='button';junta(b,junta(el('span','dizeres'),el('b','',o.t),o.d?el('small','',o.d):null),o.p!==undefined?el('span','preco',o.p?o.p+' tostões':'de graça'):null);b.addEventListener('click',e=>{e.stopPropagation();escolhe(i)});b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')marcaOpcao(i,true)});l.append(b)});
 l.hidden=false;l.scrollTop=0;const cx=q=>q.getBoundingClientRect(),pad=cx(document.querySelector('.pad')),emPe=TOQUE&&innerHeight>innerWidth&&pad.height>0; // celular em pé: a lista desce até os botões
 const sobra=(emPe?Math.min(pad.top,innerHeight):cx($('quadro')).bottom)-cx(l).top-10;l.style.maxHeight=Math.max(96,sobra)+'px';$('jogo').classList.toggle('escolhendo',emPe);marcaOpcao(0);
}
function marcaOpcao(i,quieto){const l=[...$('opcoes').children];if(!l.length)return;conv.sel=(i+l.length)%l.length;l.forEach((b,j)=>b.classList.toggle('sel',j===conv.sel));l[conv.sel].focus({preventScroll:true});if(!quieto)l[conv.sel].scrollIntoView({block:'nearest'})}
function escolhe(i){if(!conv?.escolhe)return;const o=conv.opcoes[i];if(!o)return;conv.fim=o.faz||null;fechaFala()}
function poeLinha(){conv.n=0;$('texto').textContent='';$('lido').textContent=conv.linhas[conv.i]}
function avancaFala(){
 if(!conv||conv.escolhe)return;const l=conv.linhas[conv.i];if(conv.n<l.length){conv.n=l.length;$('texto').textContent=l;return}
 if(conv.i+1<conv.linhas.length){conv.i++;som('letra');return poeLinha()}
 if(conv.opcoes)return mostraOpcoes();fechaFala();
}
function fechaFala(){const f=conv.fim;conv=null;estado='jogo';$('opcoes').hidden=true;$('fala').classList.remove('on');$('hud').classList.remove('some');$('jogo').classList.remove('lendo','escolhendo');limpaToques();for(const k in teclas)teclas[k]=0;cv.focus({preventScroll:true});f&&f()}
function retrato(q){
 const c=$('rosto'),g=pincel(c),w=c.width;g.clearRect(0,0,w,w);const f=g.createLinearGradient(0,0,0,w);f.addColorStop(0,'#f0c645');f.addColorStop(1,'#d9822f');g.fillStyle=f;g.fillRect(0,0,w,w);
 g.fillStyle='rgba(183,45,34,.28)';for(let i=0;i<14;i+=2){g.beginPath();g.moveTo(w/2,w*.6);g.arc(w/2,w*.6,w,i/14*TAU,(i+1)/14*TAU);g.fill()}
 GRANDE=true;g.save();
 if(q==='sapo'||q==='cururu'){g.translate(w*.47,w*1.17);g.scale(w/36,w/36);sapo(g,0,0,{t:20})}
 else if(q==='bibi'){preparaChefe('bibi');const e={modo:'calma',def:CHEFES.bibi,w:16,h:30,x:-8,y:-30,vx:0,vy:0,mt:20,ft:20,arma:0,fase:0,onGround:true,hp:1,max:1,dir:1,brilho:0,giro:0};g.translate(w*.42,w*1.36);g.scale(w/46,w/46);try{NA_TELA.bibi.desenha(g,e,0,0)}catch{}}
 else if(TRACO_GENTE[q]){preparaGente(q);const[x,y,k]=FOCO[q]||[0,-30,1],z=w/38*k,l=[];g.translate(w*.5-x*z,w*.5-y*z);g.scale(z,z);for(const[cor,a,b,r,f]of TRACO_GENTE[q].luz||[])clareia(g,cor,a,b,r,f);TRACO_GENTE[q](l,20,true,g,{vez:q==='tonho'&&feitos.has('tonho4')?9:1});desenhaPecas(g,l)}
 else if(q?.startsWith?.('chefe-')){const id=q.slice(6);g.translate(w*.5,w*.52);g.scale(w/44,w/44);for(const[cr,z]of[[TINTA,2.6],['#efdfba',0]]){g.fillStyle=g.strokeStyle=cr;PEGADA[id]?.(g,z)}}
 else if(q==='sineta'){preparaGente('sineta');g.translate(w*.5,w*.3);g.scale(w/22,w/22);for(const k of[1,0])bota(g,BI.siVelho,0,0,.1,1,1,k)}
 else if(q==='recado'){g.fillStyle='#8a4a2e';g.fillRect(0,0,w,w);g.translate(w/2,w/2);g.rotate(-.07);g.fillStyle='rgba(20,8,6,.4)';g.fillRect(-w*.3+6,-w*.37+8,w*.62,w*.76);g.fillStyle='#f3e6c4';g.fillRect(-w*.31,-w*.38,w*.62,w*.76);g.strokeStyle='rgba(60,30,20,.75)';g.lineWidth=w*.014;g.lineCap='round';const r=sorte(5);for(let i=0;i<8;i++){const y=-w*.28+i*w*.075,f=i===7?.2:.46+r()*.06;g.beginPath();for(let k=0;k<=12;k++)g[k?'lineTo':'moveTo'](-w*.25+f*w*k/12,y+(r()-.5)*w*.014);g.stroke()}g.fillStyle='#b72d22';g.beginPath();g.arc(w*.2,w*.28,w*.05,0,TAU);g.fill()}
 else{g.fillStyle='#cdb088';g.fillRect(0,0,w,w);const z=pinturaRupestre(1,1,3);g.globalCompositeOperation='multiply';g.drawImage(z.c,-w*.05,w*.1,w*1.1,w*1.1*z.h/z.w)}
 g.restore();GRANDE=false;
}
const icones={};
/* ícones da barra, tirados dos próprios bonecos */
function fazIcones(){
 const ic=(w,h,f)=>{const c=tela(w*4,h*4),g=pincel(c);g.scale(4,4);GRANDE=true;f(g);GRANDE=false;return`url(${c.toDataURL()})`},dom=(k,x=13,y=13)=>ic(26,26,g=>{g.translate(x,y);premioVivo(g,k,0,0,40,1.18)});
 icones.palito=ic(12,40,g=>{g.translate(6,36.5);g.rotate(-Math.PI/2);g.scale(1.52,1.52);for(const q of[1,0])bota(g,CAL.fosforo,0,0,0,1,1,q)});
 icones.gasto=ic(12,40,g=>{g.translate(6,36.5);g.rotate(-Math.PI/2+.06);g.scale(1.4,1.52);for(const q of[1,0])bota(g,CAL.fosforoQueimado,0,0,0,1,1,q)});
 icones.tostao=ic(24,24,g=>{g.translate(12,12);g.scale(3.4,3.4);for(const q of[1,0])bota(g,BI.tostao,0,0,0,1,1,q)});
 icones.garras=ic(26,26,g=>{g.translate(13,12);g.scale(1.35,1.35);for(const q of[1,0])bota(g,BI.garras,0,0,0,1,1,q)});
 for(const k in PODERES)if(k!=='garras')icones[k]=dom(k);
 icones.quartinha=ic(18,22,g=>pintaQuartinha(g,9,14.5,0,1.25));icones.gota=ic(12,15,g=>pintaGota(g,6,8,1.35,true));icones.gotaSeca=ic(12,15,g=>pintaGota(g,6,8,1.35,false));
 icones.cauda=ic(34,20,g=>{g.translate(17,15);g.scale(1.15,1.15);caudaSolta(g,4,0,{t:30})});
 for(const[k,v]of Object.entries(icones))document.documentElement.style.setProperty('--i-'+k,v);
}
const PODERES={faisca:'faísca',garras:'garras de lagartixa',chifre:'chifre de barro',penas:'penas de carcará',cabaca:'cabaça de boiar',labareda:'labareda',pisada:'pisada de brasa',guizo:'guizo da cascavel',candeeiro:'candeeiro',riscada:'riscada longa'};
/* o que o botão de conversar faz aqui */
function convite(t){
 if(t.quem==='barrica')return'subir no caminhãozinho';
 if(t.k==='npc')return falou[t.quem]||feitos.has('viu-'+t.quem)?'falar com '+GENTE[t.quem]:'conversar';
 if(t.k==='sineta')return pontos.has(t.id)?'tocar a sineta':'consertar a sineta';
 if(t.k!=='venda')return{rede:'deitar na rede',placa:'ler a placa',pintura:'ler a pintura',tampa:'puxar a tampa',alav:'puxar a alavanca',manso:'chegar perto',recado:'ler',caudal:'entrar',saida:'sair para a beira',abraco:'abraçar',cova:'cavar'}[t.k]||'olhar';
 const v=VENDAS[t.o];if(!comprados.has(t.o))return`${v.nome}: ${v.preco} tostões`;
 return v.arma?arma===t.o?'voltar ao fósforo':'pegar: '+v.nome:traje===t.o?'voltar à roupa de cangaceiro':'vestir: '+v.nome;
}
let chaveHud='',vidaChefe=-1;
function hud(){
 if(!p)return;
 const t=estado==='jogo'&&!p.rest&&p.onGround?perto():null,s=t?'{conversa} '+convite(t):p.rest&&estado==='jogo'?'{lados} levantar':'';
 if(s!==dicaAgora){dicaAgora=s;poeDica($('hint'),s).classList.toggle('on',!!s)}
 // barra do chefe: aparece quando ele ruge e some quando a luta acaba
 const b=fera&&cur.id===fera.def.sala&&(fera.modo==='cai'||lutando()&&!(fera.entrada&&fera.modo!=='urra'))?Math.max(0,fera.hp/fera.max):-1;
 if(b!==vidaChefe){vidaChefe=b;$('chefe').classList.toggle('on',b>=0);if(b>=0){$('chefe').style.setProperty('--v',b*100+'%');$('nomechefe').textContent=fera.def.nome}}
 const d=cauda?(salaEm(Math.floor(cauda.x/T),Math.floor(cauda.y/T))||cur):null,tem=Object.keys(PODERES).filter(q=>p[q]),k=[p.hp,p.max,p.q|0,p.hasTail,p.money,cauda&&cauda.money,d&&d.id,cur.id,tem,leva,p.goles,p.novaT>0,p.semGoleT>0].join();if(k===chaveHud)return;chaveHud=k;
 let v='';for(let i=0;i<p.max;i++)v+=`<i class="${i<p.hp?p.novaT>0&&i>=p.hp-p.novas?'nova':'':'gasto'}"></i>`;$('vida').innerHTML=v;
 $('goles').hidden=!temQuartinha();$('goles').classList.toggle('falta',p.semGoleT>0);let j='<b></b>';for(let i=0;i<GOLES;i++)j+=`<i class="${i<p.goles?'':'gasto'}"></i>`;$('goles').innerHTML=j;
 let q='';for(let i=0;i<9;i++)q+=`<i class="${i<Math.floor(p.q)?'on':i>=maxQ()?'sem':''}"></i>`;$('quentura').innerHTML=q;const fogo=p.faisca||p.labareda||p.pisada;$('quentura').hidden=!fogo;
 $('tostoes').textContent=p.money;$('colo').hidden=!leva;$('jogo').classList.toggle('tem-faisca',!!fogo);$('rabo').hidden=!cauda;if(cauda)$('rabotxt').innerHTML=`${cauda.money}<span class="largo"> tostões</span> · ${d===cur?'nesta área':d.nome}`;
 $('resumo').textContent=`Vida ${p.hp} de ${p.max}. ${temQuartinha()?`Goles d’água: ${p.goles} de ${GOLES}. `:''}${fogo?`Quentura ${p.q|0} de ${maxQ()}. `:''}${p.money} tostões.${tem.length?' Tem '+tem.map(q=>PODERES[q]).join(', ')+'.':''}`;
}
