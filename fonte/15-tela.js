/* ---------- a tela do jogo: monta cada quadro, de trás para a frente ---------- */
const cv=$('c'),ctx=cv.getContext('2d',{alpha:false});
let E=3; // pontos de tela por unidade do mundo
const cena={},fila=[];let agoraPinta='',antesEspera='jogo',aoPintar=()=>{};
async function pintaUma(id){if(cena[id])return;agoraPinta=id;const k=await pintaSala(SALA[id],E,v=>aoPintar(id,Math.min(.99,v)));acaba(SALA[id],k,E);if(!cena[id])cena[id]=k;agoraPinta='';aoPintar(id,1)}
async function pintaFila(){while(fila.length)await pintaUma(fila.shift())}
/* o ajudante: outra linha de trabalho pinta as salas que faltam, para o jogo não engasgar.
   Ele recebe só a metade do código que pinta (entre as marcas "tinta") e devolve as telas prontas */
const TINTA_JS=(()=>{const s=document.currentScript?.textContent||'',a=s.indexOf('/*[tin'+'ta]*/'),b=s.indexOf('/*[/tin'+'ta]*/');return a<0||b<0?'':s.slice(a,b)})();
let ajuda=null,vigia=0;const pedidas=new Set();
function trabalhoDoAjudante(){
 const ordem=[];let E=3,pintando=false;
 // cada tela vira uma figura que muda de linha sem cópia; o que era repetido continua repetido
 const embala=k=>{const ja=new Map(),vai=[],f=o=>{
  if(!o||typeof o!=='object'||ArrayBuffer.isView(o))return o;if(ja.has(o))return ja.get(o);
  if(o instanceof OffscreenCanvas){const b=o.transferToImageBitmap();ja.set(o,b);vai.push(b);return b}
  const n=Array.isArray(o)?[]:{};ja.set(o,n);for(const q of Object.keys(o))n[q]=f(o[q]);return n};return[f(k),vai]};
 onmessage=async({data:d})=>{
  if(d.E){E=d.E;postMessage({vivo:1});preparaRuidos();preparaMateriais()}
  if(d.letras)for(const l of d.letras){const c=tela(l.im.width,l.im.height);c.getContext('2d').putImageData(l.im,0,0);LETRAS[l.t]={...l,c}}
  if(d.salas)ordem.push(...d.salas);
  if(d.primeiro){const i=ordem.indexOf(d.primeiro);if(i>0)ordem.unshift(...ordem.splice(i,1))}
  if(pintando||!ordem.length)return;pintando=true;
  while(ordem.length){const id=ordem.shift();try{const k=await pintaSala(SALA[id],E,v=>postMessage({id,v}));acaba(SALA[id],k,E);const[c,vai]=embala(k);postMessage({id,k:c},vai)}catch(e){postMessage({erro:String(e&&e.stack||e)})}}
  pintando=false;
 };
}
function chamaAjuda(){
 if(!TINTA_JS||!window.Worker||!window.OffscreenCanvas)return;
 try{
  const u=URL.createObjectURL(new Blob([TINTA_JS,'\n('+trabalhoDoAjudante+')()'],{type:'text/javascript'}));ajuda=new Worker(u);
  ajuda.onmessage=({data:d})=>{
   clearTimeout(vigia);if(d.erro)return dispensa(d.erro);if(d.vivo)return;
   if(!d.k)return aoPintar(d.id,Math.min(.99,d.v));
   if(!cena[d.id])cena[d.id]=d.k;aoPintar(d.id,1);if([...pedidas].every(id=>cena[id])&&pedidas.size===salas.length-1){ajuda.terminate();ajuda=null;URL.revokeObjectURL(u)}
  };
  ajuda.onerror=e=>{e.preventDefault?.();dispensa(e.message)};vigia=setTimeout(()=>{vigia=setTimeout(()=>dispensa('sem resposta'),1500)},6000);ajuda.postMessage({E});
 }catch(e){ajuda=null}
}
const encomenda=(...ids)=>{for(const id of ids)pedidas.add(id);if(ajuda)ajuda.postMessage({salas:ids});else fila.push(...ids)};
/* sem ajudante (navegador antigo ou bloqueado), a própria página pinta, em fatias curtas */
function dispensa(){clearTimeout(vigia);if(!ajuda)return;ajuda.terminate();ajuda=null;fila.push(...[...pedidas].filter(id=>!cena[id]&&id!==agoraPinta));if(p&&!agoraPinta)pintaFila()}
const apressa=id=>{if(ajuda)ajuda.postMessage({primeiro:id});else if(agoraPinta!==id){const i=fila.indexOf(id);if(i>=0)fila.splice(i,1);fila.unshift(id)}};
/* entrou numa sala que ainda não secou a tinta: espera um instante */
function precisa(id){
 if(cena[id])return;
 apressa(id);
 if(estado!=='espera'){antesEspera=estado;estado='espera'}calmo=false;folga=30;$('carrega').classList.add('on');
}

const VIN=(()=>{let c;return()=>{if(c&&c.width===VW)return c;c=tela(VW,VH);const g=pincel(c),q=g.createRadialGradient(VW/2,VH*.46,VH*.42,VW/2,VH/2,VW*.62);q.addColorStop(0,'rgba(14,6,10,0)');q.addColorStop(1,'rgba(14,6,10,.5)');g.fillStyle=q;g.fillRect(0,0,VW,VH);return c}})();
const LM=tela(VW/2,VH/2),SOPRO={}; // mapa de luz e telas auxiliares
const AMB={gruta:'rgb(112,130,146)',luar:'rgb(176,186,220)',p:'rgb(142,154,162)'}; // o Salão é mais claro, para se ver a pintura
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
 if(p.healT>0)return['cura',p.healT,{},{aceso:suave(17,26,p.healT),olho:p.healT<18?1:0}];
 if(p.knock>0&&p.inv>52)return['dano',14-p.knock,{},{olho:3,boca:.8,noAr:1}];
 if(p.dashT>0)return['dash',12-p.dashT,{},{olho:1}];
 if(p.atk>0)return[p.golpeDir==='u'?'golpeCima':p.golpeDir==='d'?'golpeBaixo':p.golpeB?'golpeB':'golpeA',(1-p.atk/durGolpe())*14,{ar:!p.onGround},{olho:1,noAr:!p.onGround}];
 if(p.liso)return['parede',p.t,{},{noAr:1}];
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
 return{pose:vis.pose,t:p.t,traje,arma,garras:p.garras,cauda:p.hasTail,queimado:p.queimado>0,puxa:vis.puxa,...ex};
}
function desenhaHeroi(g,a){
 const[x,y]=ip(p,a),cx=x+p.w/2,cy=y+p.h,d=poseAgora();
 if(p.rest){const r=redes[cp],k=Math.sin(quadro*.028)*(MOLE?0:1.4);calango(g,r.x+4+k,r.y-9,1,d);return}
 if(p.dashT>0||vis.rastro.length){if(p.dashT>0)vis.rastro.push({x:cx,y:cy,f:p.face,d,v:9});vis.rastro=vis.rastro.filter(r=>--r.v>0);if(!MOLE)for(const r of vis.rastro)if(r.v%3===0)chapado(g,r.x,r.y-14,34,'#2fb9d2',r.v*.05,q=>calango(q,r.x,r.y,r.f,r.d),1)}
 sombraDe(g,cx,cy,26);
 const some=p.inv>0&&estado==='jogo'&&p.knock<=0&&Math.floor(p.inv/5)%2;
 if(congela>0&&p.inv>60)chapado(g,cx,cy-14,38,'#fff4e6',.85,q=>calango(q,cx,cy,p.face,d));
 else{if(some)g.globalAlpha=.42;calango(g,cx,cy,p.face,d);g.globalAlpha=1}
 if(estado==='pega'){const h=y-19+Math.sin(quadro*.08);g.globalCompositeOperation='lighter';clareia(g,'#ffd76a',cx,h,34,.5);g.globalCompositeOperation='source-over';if(pegaO==='ticao')ticao(g,cx,h-6);else for(const q of[1,0])bota(g,BI.garras,cx,h,0,.8,.8,q)}
 if(p.atk>0)riscoVivo(g,cx+p.face*(p.golpeDir==='s'?3:1),cy-(p.golpeDir==='u'?17:p.golpeDir==='d'?9:13),p.face,p.golpeDir,p.golpeB,1-p.atk/durGolpe(),arma);
}
function desenhaBicho(g,e,x,y){
 const cx=x+e.w/2;
 if(e.t==='esc')escorpiao(g,cx,y+e.h,{dir:e.dir,t:e.ft,arma:e.arma,bote:e.bote,parado:e.modo!=='anda'});
 else if(e.t==='car')carcara(g,cx,y+e.h/2,{dir:e.dir,t:e.ft,mergulho:e.merg,arma:e.arma});
 else morcego(g,cx,y+e.h/2,{dir:e.dir,t:e.ft,dorme:e.modo==='dorme'});
}
/* palito em brasa que a onça deixa: mais um de vida */
function ticao(g,x,y){for(const q of[1,0])bota(g,CAL.fosforo,x,y+10,-Math.PI/2,1,1,q);chama(g,x,y-10.6,6.2,quadro,2)}

/* ---------- a onça na tela: pintada na parede, viva no salão, ou trocando de uma coisa para a outra ---------- */
const FERA_JEITO={ // modo → [pose, tempo, opções, olho]
 parede:()=>['parada',0,{},Math.abs(p.x+5-ARENA.meio)<170?0:2],
 calma:e=>['calma',MOLE?0:e.ft,{},2],
 desperta:e=>e.mt<(e.cena?46:22)?['parada',0,{},1]:['agacha',e.mt,{},1],
 sai:e=>['salta',0,{vy:e.vy},1],salta:e=>['salta',0,{vy:e.vy},1],
 urra:e=>['urra',e.cena||e.mt<30?e.mt:30,{},1],vence:e=>['urra',e.mt%92,{},1],
 ronda:e=>Math.abs(e.vx)>.22?['ronda',e.ft,{fase:e.fase},1]:['parada',e.ft,{},1],
 agacha:e=>['agacha',e.mt,{},1],mira:e=>['agacha',e.mt,{},1],
 aterra:e=>['aterra',e.mt,{},1],cansa:e=>['aterra',e.mt+9,{},0],
 ergue:e=>['ergue',e.mt,{},1],patada:e=>['patada',e.mt,{},1],raspa:e=>['raspa',e.mt,{},1],
 corre:e=>['corre',0,{fase:e.fase},1],corrida:e=>['corre',0,{fase:e.fase},1],some:e=>['salta',0,{vy:e.mt<12?-5:4},1],
 tonta:e=>['tonta',e.mt,{},3],cai:e=>['cai',e.mt,{},e.mt<14?3:2],volta:e=>['calma',0,{},2]
},FERA_TROCA={patada:2.5,salta:5,sai:6,corre:7,tonta:5,volta:34,calma:20};
/* quanto falta para o golpe sair, de 0 a 1: é o que acende o aviso */
const PRONTO={agacha:[40,33],ergue:[28,23],raspa:[42,35],mira:[36,36]};
function poseFera(e){
 const[n,u,o,ol]=FERA_JEITO[e.modo](e),alvo=poseOnca(n,u,o),v=e.vis||(e.vis={});
 if(v.nome!==e.modo){v.de=v.pose||alvo;v.nome=e.modo;v.q=quadro}
 const k=Math.min(1,(quadro-v.q+1)/(FERA_TROCA[e.modo]||9));v.pose=k<1?misturaPose(v.de,alvo,suave(0,1,k)):alvo;
 return{pose:v.pose,olho:ol,dir:e.dir,t:e.ft};
}
function desenhaFera(g,a){
 const e=fera,[x,y]=ip(e,a),cx=x+e.w/2,pe=y+e.h,d=poseFera(e);let r;const f=q=>{r=onca(q,cx,pe,d)};
 if(e.plana>=1)r=oncaNaPedra(g,cx,pe,d);
 else{
  sombraDe(g,cx,pe,84,150);
  if(e.plana>0)chapado(g,cx,pe-34,84,'#8e2f1c',e.plana*.94,f);else if(e.brilho>3)chapado(g,cx,pe-34,84,'#fff4e6',.72,f);else f(g);
 }
 e.luz=r;const m=e.mt,q=PRONTO[e.modo],k=q?m/q[e.dois&&q[1]!==36?1:0]:0;
 if(q)aviso(g,...(e.modo==='ergue'?r.pata:r.olho),.4+k*.6,1.9);
 // as unhas riscam o ar
 if(e.modo==='patada'&&m<13){g.save();g.translate(cx+e.dir*24,pe-23);g.scale(e.dir,1);for(let i=0;i<3;i++)meiaLua(g,20+i*5.6,3.9,mistura(-1.5,.2,suave(4,12,m)),mistura(-1.3,.86-i*.1,suave(0,5,m)),[[1,'#ff9a3c',.5],[.62,'#fff4d8',1]],1-suave(6,13,m));g.restore()}
 // zonza: estrelinhas rodando na cabeça, sinal de que é hora de bater
 if(e.modo==='tonta')for(let i=0;i<4;i++){const w=quadro*(MOLE?.02:.09)+i*TAU/4,sx=r.cabeca[0]+Math.cos(w)*17,sy=r.cabeca[1]-19+Math.sin(w)*4.6;for(const[z,c]of[[4.6,'#1b0f10'],[3.5,Math.sin(w)>0?'#ffd84a':'#d99a2c']]){g.fillStyle=c;estrela(g,sx,sy,z,5,.46);g.fill()}}
 // o rugido empurra o ar
 if((e.modo==='urra'||e.modo==='vence'&&m%92<60)&&!MOLE){const u=m%92;g.lineCap='round';for(let i=0;i<4;i++){const z=((u-12)*.034-i*.24);if(z<=0||z>=1||u>62)continue;g.globalAlpha=(1-z)*.55;g.strokeStyle='#fff0d0';g.lineWidth=2.4*(1-z)+.4;g.beginPath();g.arc(r.boca[0],r.boca[1],6+z*74,e.dir>0?-.8:Math.PI-.62,e.dir>0?.62:Math.PI+.8);g.stroke()}g.globalAlpha=1}
}
/* olhos acesos: brilham por cima da sombra do salão */
function brilhoFera(g){
 const e=fera,r=e.luz;if(!r)return;const m=e.mt;
 const k=e.modo==='parede'?suave(170,70,Math.abs(p.x+5-ARENA.meio))*.55:e.modo==='desperta'?suave(0,30,m):e.modo==='corrida'?.8:e.modo==='mira'?.9+.4*suave(8,30,m):e.modo==='sai'||e.modo==='some'?.8*e.plana:0;
 if(k<=0)return;const[x,y]=r.olho,z=MOLE?1:.9+.1*Math.sin(quadro*.4);
 g.globalCompositeOperation='lighter';clareia(g,'#ff8a1e',x,y,20*k*z,.75);clareia(g,'#ffdf7a',x,y,6.5*k*z,.95);g.globalCompositeOperation='source-over';
}
/* os dentes de pedra que fecham as duas passagens */
function portaDePedra(g,k,r){
 if(portaT<=0||!k.dentes)return;const z=1-suave(0,1,portaT),{cima:c,baixo:b}=k.dentes;
 for(const x of[233,599]){const y=r.chao[x]+4;g.save();g.beginPath();g.rect(x-20,166,40,y-166);g.clip();g.drawImage(b.c,x-b.x,y-b.y+z*50,b.w,b.h);g.drawImage(c.c,x-c.x,166-z*66,c.w,c.h);g.restore()}
}
function aviso(g,x,y,k,z=1){if(k<=.55)return;const s=(k-.55)*2.2*z*(MOLE?1:.8+.2*Math.sin(quadro*.9));g.globalCompositeOperation='lighter';clareia(g,'#ffdf7a',x,y,9*s,.8);g.globalCompositeOperation='source-over';g.fillStyle='#fffbe6';for(const a of[0,Math.PI/2]){g.save();g.translate(x,y);g.rotate(a+.3);g.beginPath();g.moveTo(-6*s,0);g.lineTo(0,-.7*s);g.lineTo(6*s,0);g.lineTo(0,.7*s);g.fill();g.restore()}}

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
 const tr=MOLE?0:tremor,cx=Math.round((mistura(camAX,camX,a)+(Math.random()-.5)*tr)*E)/E,cy=Math.round((mistura(camAY,camY,a)+(Math.random()-.5)*tr)*E)/E,ox=r.x*T,oy=r.y*T,lx=trava(cx-ox,0,k.w-VW),ly=trava(cy-oy,0,k.h-VH);
 const sala=()=>g.setTransform(E,0,0,E,-lx*E,-ly*E),mundo=()=>g.setTransform(E,0,0,E,-(lx+ox)*E,-(ly+oy)*E),t=quadro,cl=r.clima,luz=LUZ[cl];
 const naTela=(x,y,m)=>x>lx-m&&x<lx+VW+m&&y>ly-m&&y<ly+VH+m; // em unidades da sala
 for(const c of k.cam)g.drawImage(c.c,Math.round(-lx*c.fx*E),Math.round(-ly*c.fy*E),c.w*E,c.h*E);
 sala();mato(g,k.mato.atras,ox,oy,lx,lx+VW);
 g.setTransform(1,0,0,1,0,0);g.drawImage(k.palco,-lx*E,-ly*E);
 // objetos vivos
 sala();
 for(const b of BANDEIRAS[r.id]||[])bandeirinhas(g,...b,t,luz);
 for(const f of PROMESSAS[r.id]||[])if(f[0]>lx-20&&f[0]<lx+VW+20)cordaDeFitas(g,...f,t,luz);
 if(r.id==='s'){
  const y=r.chao[446]+2-38;for(const[x,n]of varal)folheto(g,446+x,y+(1-(x/37)**2)*2.4,7.2,9,n,MOLE?0:Math.sin(t*.031+x)*.07);
  const z=tampaT?suave(0,34,tampaT):tampaAberta?1:0,q=k.tampa||(k.tampa=tampa(luz,E));g.save();g.translate(136+z*47,256-Math.sin(z*Math.PI)*34-z*7);g.rotate(z*(Math.PI*2+.42));g.drawImage(q.c,-q.x,-q.y,q.w,q.h);g.restore();
 }
 const atica=lutando()?1.3:1; // os fogaréus crescem enquanto ela está acordada
 for(const[x,y,s,n]of k.chamas||[])if(x>lx-20&&x<lx+VW+20)chama(g,x,y,s>4?s*atica:s,t,n||0,cl==='poente');
 if(fera&&fera.plana>=1&&r.id==='p'){mundo();desenhaFera(g,a);sala()}
 if(r.id==='p')portaDePedra(g,k,r);
 mundo();
 for(const d of redes)if(d.sala===r.id){const deitado=p.rest&&redes[cp]===d;redeViva(g,d.x,d.y,t,deitado?1:0,0);if(!deitado)redeViva(g,d.x,d.y,t,0,1)}
 if(!garrasItem.got&&garrasItem.sala===r.id){const y=garrasItem.y+Math.sin(t*.05)*1.4;g.globalCompositeOperation='lighter';clareia(g,'#ffcf6a',garrasItem.x,y,26,.55+.12*Math.sin(t*.07));g.globalCompositeOperation='source-over';for(const q of[1,0])bota(g,BI.garras,garrasItem.x,y,0,.78,.78,q);if(t%16===0&&estado!=='titulo')brasa(garrasItem.x+acaso(-9,9),y+4,0,-.35)}
 if(temPremio()){const y=premio.y+Math.sin(t*.05)*1.6;g.globalCompositeOperation='lighter';clareia(g,'#ff9a3c',premio.x,y-6,34,.5+.1*Math.sin(t*.07));g.globalCompositeOperation='source-over';sombraDe(g,premio.x,premio.y+14,12);ticao(g,premio.x,y);if(t%14===0)brasa(premio.x+acaso(-5,5),y-12,0,-.5)}
 for(const o of ouro)if(!o.got&&o.sala===r.id&&naTela(o.x-ox,o.y-oy,18)){const y=o.y+3+Math.sin(t*.06+o.x)*1.2,s=Math.cos(t*.05+o.x*.3);sombraDe(g,o.x+3,o.y+6,7);g.globalCompositeOperation='lighter';clareia(g,'#ffc94a',o.x+3,y,15,.42);g.globalCompositeOperation='source-over';clareia(g,'#200a06',o.x+3,y,10.5,.85);for(const q of[1,0])bota(g,BI.tostao,o.x+3,y,0,1.22*Math.max(.5,Math.abs(s)),1.22,q);if((t+(o.x|0)*7)%130<9)aviso(g,o.x+4,y-1.6,.86)}
 for(const c of coisas)if(c.k==='npc'&&c.sala===r.id){sombraDe(g,c.x,c.y-1,34);sapo(g,c.x,c.y+1,{t,fala:estado==='fala'&&conv&&conv.rosto==='sapo'})}
 for(const e of bichos)if(e.vivo){
  const[x,y]=ip(e,a);if(x<lx+ox-40||x>lx+ox+VW+40)continue;if(e.modo!=='dorme')sombraDe(g,x+e.w/2,y+e.h,e.w+6);
  if(e.brilho>3)chapado(g,x+e.w/2,y+e.h/2,36,'#fff4e6',.8,q=>desenhaBicho(q,e,x,y));else desenhaBicho(g,e,x,y);
  if(e.t==='esc')aviso(g,x+e.w/2+e.dir*-3,y-15,e.arma);else if(e.t==='car')aviso(g,x+e.w/2+e.dir*12,y+1,e.arma);
 }
 for(const e of caidos){g.save();g.globalAlpha=Math.min(1,e.vida/16);g.translate(e.x+e.w/2,e.y+e.h/2);g.rotate(e.gira);g.scale(1,-1);desenhaBicho(g,{...e,arma:0,bote:0,merg:0},-e.w/2,-e.h/2);g.restore()}
 if(fera&&fera.plana<1&&r.id==='p')desenhaFera(g,a);
 if(cauda){const[x,y]=ip(cauda,a);sombraDe(g,x+7,y+3,24);g.globalCompositeOperation='lighter';clareia(g,'#46d3e6',x+7,y-1,20+Math.sin(t*.07)*2,.32);g.globalCompositeOperation='source-over';caudaSolta(g,x+7,y+5,{t:cauda.t});for(let i=0;i<Math.min(5,Math.ceil(cauda.money/4));i++)for(const q of[1,0])bota(g,BI.tostao,x+17+i*3.2-(i>2?8:0),y+1.6-(i>2?4:0),.2*i,.8,.8,q);if(t%12===0)brasa(x+acaso(0,14),y,0,-.4)}
 desenhaHeroi(g,a);
 if(p.rest)redeViva(g,redes[cp].x,redes[cp].y,t,1,1);
 for(const c of moedas){const[x,y]=ip(c,a),s=Math.cos(c.t*.16);for(const q of[1,0])bota(g,BI.tostao,x+2.5,y+1.8,0,1.12*Math.max(.45,Math.abs(s)),1.12,q)}
 sala();for(const e of k.espinhos||[])if(e.x-e.p.x+e.p.w>lx&&e.x-e.p.x<lx+VW&&e.y-e.p.y<ly+VH){g.drawImage(e.p.c,e.x-e.p.x,e.y-e.p.y,e.p.w,e.p.h);
  // de vez em quando uma ponta faísca: o olho vai nela antes do pé
  if(!MOLE)for(let i=0,ps=e.p.pontas,n=Math.ceil(e.p.w/64);i<n;i++){const u=(t+i*23)%70;if(u<14){const[a,b]=ps[(((t+i*23)/70|0)*31+i*47)%ps.length];brilhoPonta(g,e.x+a,e.y+b,Math.sin(u/14*Math.PI))}}}
 mato(g,k.mato.frente,ox,oy,lx,lx+VW);
 mundo();desenhaFaiscas(g);
 if(k.agua){g.setTransform(1,0,0,1,0,0);aguaViva(g,k,lx,ly,t)}
 // luz do lugar: escurece tudo e acende só em volta das chamas
 const cura=suave(17,30,p.healT),hx=ip(p,a)[0]+5-ox,hy=ip(p,a)[1]+4-oy,tremula=MOLE?1:.93+.07*Math.sin(t*.31)+.04*Math.sin(t*.83);
 const poco=r.id==='p'?tampaAberta?1.6:.8:1; // com a tampa aberta, desce mais sol pela cacimba
 if(AMB[cl]){
  const m=LM.getContext('2d');m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.fillStyle=AMB[r.id]||AMB[cl];m.fillRect(0,0,LM.width,LM.height);m.globalCompositeOperation='lighter';m.setTransform(.5,0,0,.5,-lx/2,-ly/2);
  for(const f of k.feixes||[])feixeVivo(m,f,t,1.5*poco);
  for(const[x,y,s,n]of k.chamas||[])clareia(m,'#ffb266',x,y-3,s>3.05?104:52,.9*(MOLE?1:.92+.08*Math.sin(t*.23+x)));
  clareia(m,'#ffd9b0',hx,hy,mistura(86,150,cura),mistura(cl==='luar'?.25:.5,1,cura)*tremula);
  if(!garrasItem.got&&garrasItem.sala===r.id)clareia(m,'#ffcf7a',garrasItem.x-ox,garrasItem.y-oy,70,.8);
  // o que se pega e o que machuca nunca somem no escuro
  for(const o of ouro)if(!o.got&&o.sala===r.id&&naTela(o.x-ox,o.y-oy,26))clareia(m,'#ffd98a',o.x+3-ox,o.y+3-oy,24,.6);
  for(const[a,b,y]of k.perigo||[])for(let x=a+8;x<b;x+=26)if(naTela(x,y,30))clareia(m,'#ff9a80',x,y,30,.55);
  for(const e of bichos)if(e.vivo&&e.t!=='esc'&&naTela(e.x-ox,e.y-oy,56))clareia(m,'#ffe0c0',e.x+e.w/2-ox,e.y+e.h/2-oy,e.t==='mor'&&e.modo==='dorme'?22:40,.42);
  if(cauda)clareia(m,'#7fe6f2',cauda.x+7-ox,cauda.y-oy,46,.6);
  if(r.id==='p')for(const[x,y,q]of[[140,180,70],[284,124,78],[418,164,112],[548,126,78],[684,160,66]])clareia(m,'#ffd2a0',x,y,q,.5);
  if(temPremio())clareia(m,'#ffb266',premio.x-ox,premio.y-oy-6,84,.9);
  if(fera&&r.id==='p'&&fera.plana<1)clareia(m,'#ffd09a',fera.x+fera.w/2-ox,fera.y-oy+4,104,.62*(1-fera.plana)); // ela nunca some no escuro
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.drawImage(LM,0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';
 }
 sala();g.globalCompositeOperation='lighter';
 for(const f of k.feixes||[])feixeVivo(g,f,t,.75*poco);
 for(const[x,y,s,n]of k.chamas||[])clareia(g,'#ff9a3c',x,y-3,s>3.05?34:17,(cl==='poente'?.1:.3)*tremula); // de dia a chama ilumina menos
 for(const[a,b,y]of k.perigo||[])for(let x=a+8;x<b;x+=26)if(naTela(x,y,24))clareia(g,'#ff3018',x,y,24,.13);
 for(const e of bichos)if(e.vivo&&e.modo==='dorme')for(const q of[3.8,9.2])clareia(g,'#ffc23a',e.x+q-ox,e.y+7-oy,4.2,.55); // olho de morcego aceso
 if(cura>0)clareia(g,'#ffa440',hx+p.face*8,hy-6,70*tremula,.4*cura);
 g.globalCompositeOperation='source-over';
 if(fera&&r.id==='p'){mundo();brilhoFera(g)}
 // o que passa na frente da câmera
 for(const f of k.perto){const x=(f.x-lx-VW/2)*1.3+VW/2,y=(f.y-ly-VH/2)*1.14+VH/2;if(x<-70||x>VW+70||y<-70||y>VH+80)continue;g.setTransform(E,0,0,E,x*E,y*E);g.globalAlpha=.92;g.drawImage(f.p.c,-f.p.x,-f.p.y,f.p.w,f.p.h)}g.globalAlpha=1;
 g.setTransform(E,0,0,E,0,0);
 poeirinhas(g,cl==='gruta'?26:20,lx,ly,cl==='luar'?'#c9f08a':cl==='gruta'?'#cfe6dc':'#ffe0a4',cl==='luar'?.75:.5,cl==='luar');
 g.drawImage(VIN(),0,0,VW,VH);
 if(cauda&&estado==='jogo'&&salaEm(Math.floor(cauda.x/T),Math.floor(cauda.y/T))===r){
  const x=cauda.x+7-ox-lx,y=cauda.y-oy-ly;
  if(x<0||x>VW||y<0||y>VH){const u=trava(x,12,VW-12),v=trava(y,40,VH-12);g.save();g.translate(u,v);g.rotate(Math.atan2(y-v,x-u));g.fillStyle='#2fc0d8';g.strokeStyle='#1b0f10';g.lineWidth=1.2;g.lineJoin='round';g.beginPath();g.moveTo(8,0);g.lineTo(-4,-6);g.lineTo(-1.5,0);g.lineTo(-4,6);g.closePath();g.stroke();g.fill();g.restore()}
 }
 if(escuro>0){g.globalAlpha=escuro;g.fillStyle='#0d0707';g.fillRect(0,0,VW,VH);g.globalAlpha=1}
}

/* ---------- avisos, conversa e barra de vida ---------- */
let msgT=0,conv=null;
function msg(t,n=260){const m=$('msg');m.classList.remove('grande');m.textContent=t;m.classList.add('on');msgT=n}
function letreiro(t){const m=$('msg');m.textContent=t;m.classList.add('on','grande');msgT=130}
function umaVez(id,t){if(!vistos.has(id)){vistos.add(id);msg(t,360)}}
function conversa(nome,linhas,rosto,fim){
 conv={linhas,i:0,n:0,rosto,fim};estado='fala';p.vx=0;$('msg').classList.remove('on');msgT=0;
 $('quem').textContent=nome;$('fala').classList.toggle('alto',rosto==='sapo');$('fala').classList.add('on');$('hud').classList.toggle('some',rosto==='sapo');$('jogo').classList.add('lendo');if(TOQUE)$('segue').textContent='Toque para continuar';retrato(rosto);poeLinha();
}
function poeLinha(){conv.n=0;$('texto').textContent='';$('lido').textContent=conv.linhas[conv.i]}
function avancaFala(){
 const l=conv.linhas[conv.i];if(conv.n<l.length){conv.n=l.length;$('texto').textContent=l;return}
 if(++conv.i<conv.linhas.length)return poeLinha();
 const f=conv.fim;conv=null;estado='jogo';$('fala').classList.remove('on');$('hud').classList.remove('some');$('jogo').classList.remove('lendo');limpaToques();f&&f();
}
function retrato(q){
 const c=$('rosto'),g=pincel(c),w=c.width;g.clearRect(0,0,w,w);const f=g.createLinearGradient(0,0,0,w);f.addColorStop(0,'#f0c645');f.addColorStop(1,'#d9822f');g.fillStyle=f;g.fillRect(0,0,w,w);
 g.fillStyle='rgba(183,45,34,.28)';for(let i=0;i<14;i+=2){g.beginPath();g.moveTo(w/2,w*.6);g.arc(w/2,w*.6,w,i/14*TAU,(i+1)/14*TAU);g.fill()}
 GRANDE=true;g.save();if(q==='sapo'){g.translate(w*.47,w*1.17);g.scale(w/36,w/36);sapo(g,0,0,{t:20})}else{g.fillStyle='#cdb088';g.fillRect(0,0,w,w);const z=pinturaRupestre(1,1,3);g.globalCompositeOperation='multiply';g.drawImage(z.c,-w*.05,w*.1,w*1.1,w*1.1*z.h/z.w)}g.restore();GRANDE=false;
}
const icones={};
/* ícones da barra, tirados dos próprios bonecos */
function fazIcones(){
 const ic=(w,h,f)=>{const c=tela(w*4,h*4),g=pincel(c);g.scale(4,4);GRANDE=true;f(g);GRANDE=false;return`url(${c.toDataURL()})`};
 icones.palito=ic(12,40,g=>{g.translate(6,36.5);g.rotate(-Math.PI/2);g.scale(1.52,1.52);for(const q of[1,0])bota(g,CAL.fosforo,0,0,0,1,1,q)});
 icones.gasto=ic(12,40,g=>{g.translate(6,36.5);g.rotate(-Math.PI/2+.06);g.scale(1.4,1.52);for(const q of[1,0])bota(g,CAL.fosforoQueimado,0,0,0,1,1,q)});
 icones.tostao=ic(24,24,g=>{g.translate(12,12);g.scale(3.4,3.4);for(const q of[1,0])bota(g,BI.tostao,0,0,0,1,1,q)});
 icones.garras=ic(26,26,g=>{g.translate(13,12);g.scale(1.35,1.35);for(const q of[1,0])bota(g,BI.garras,0,0,0,1,1,q)});
 icones.cauda=ic(34,20,g=>{g.translate(17,15);g.scale(1.15,1.15);caudaSolta(g,4,0,{t:30})});
 for(const[k,v]of Object.entries(icones))document.documentElement.style.setProperty('--i-'+k,v);
}
let chaveHud='',vidaChefe=-1;
function hud(){
 if(!p)return;
 const t=estado==='jogo'&&!p.rest&&p.onGround?perto():null,h=$('hint'),s=t?(TOQUE?'▲ ':'↑ ')+{rede:'deitar na rede',npc:'conversar',placa:'ler a placa',pintura:'ler a pintura',tampa:'puxar a tampa'}[t.k]:p.rest&&estado==='jogo'?(TOQUE?'◀ ▶':'← →')+' levantar':'';
 if(h.textContent!==s){h.textContent=s;h.classList.toggle('on',!!s)}
 // barra da onça: aparece quando ela ruge e some quando a luta acaba
 const b=fera&&cur.id==='p'&&(fera.modo==='cai'||lutando()&&!(fera.entrada&&fera.modo!=='urra'))?Math.max(0,fera.hp/fera.max):-1;
 if(b!==vidaChefe){vidaChefe=b;$('chefe').classList.toggle('on',b>=0);if(b>=0)$('chefe').style.setProperty('--v',b*100+'%')}
 const d=cauda?(salaEm(Math.floor(cauda.x/T),Math.floor(cauda.y/T))||cur):null,k=[p.hp,p.q|0,p.hasTail,p.money,cauda&&cauda.money,d&&d.id,cur.id,p.garras].join();if(k===chaveHud)return;chaveHud=k;
 let v='';for(let i=0;i<p.max;i++)v+=`<i class="${i<p.hp?'':'gasto'}"></i>`;$('vida').innerHTML=v;
 let q='';for(let i=0;i<9;i++)q+=`<i class="${i<Math.floor(p.q)?'on':i>=maxQ()?'sem':''}"></i>`;$('quentura').innerHTML=q;
 $('tostoes').textContent=p.money;$('temgarras').hidden=!p.garras;$('rabo').hidden=!cauda;if(cauda)$('rabotxt').textContent=`${cauda.money} tostões · ${d===cur?'nesta sala':d.nome}`;
 $('resumo').textContent=`Vida ${p.hp} de ${p.max}. Quentura ${p.q|0} de ${maxQ()}. ${p.money} tostões.`;
}
