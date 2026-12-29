/* ---------- o corpo do calango: andar na parede e no teto (Bibiana ensina) e fechar-se na caixa (La Ursa dá) ---------- */
/* p.gr diz em que ele está grudado: 'd' parede à direita, 'e' parede à esquerda, 't' teto, '' nada.
   p.sent é para onde ele olha em cima da pedra: na parede, -1 sobe e 1 desce; no teto, -1 esquerda e 1 direita.
   p.cola e p.gaveta dizem se ele já ganhou cada jeito; p.caixa diz se está fechado agora */
const FOLEGO=300,VCOLA=1.75; // cinco segundos andando grudado
const folegoTodo=()=>FOLEGO*(dons.has('descanso')?1.5:1); // promessa Sem descanso
const rocha=(tx,ty)=>bloco(tx,ty)==='#'&&!temLimo(tx,ty);
/* buraco de um bloco só não interrompe o caminho: ele estica a mão e continua */
const segueParede=(tx,ty)=>rocha(tx,ty)||!firme(tx,ty)&&rocha(tx,ty-1)&&rocha(tx,ty+1),segueTeto=(tx,ty)=>rocha(tx,ty)||!firme(tx,ty)&&rocha(tx-1,ty)&&rocha(tx+1,ty);
/* tem lugar livre para um corpo desse tamanho? As pontas também contam: na beira de um buraco, metade da caixa ficaria enterrada no barranco */
function cabe(x,y,w=10,h=20){
 for(let ty=Math.floor(y/T);ty<=Math.floor((y+h-.01)/T);ty++)for(let tx=Math.floor(x/T);tx<=Math.floor((x+w-.01)/T);tx++)if(firme(tx,ty))return false;
 const p=y+h,m=p-w*.7-2;return chaoEm(x+w/2,y+h/2)>=p-.6&&chaoEm(x+.5,y+h/2)>=m&&chaoEm(x+w-.5,y+h/2)>=m; // ladeira pode, barranco não
}
/* ===== o que o olho vê ===== o corpo dobra a quina aos poucos: guarda a diferença entre onde estava e onde está, e ela se desfaz em poucos passos */
const VP={dx:0,dy:0,da:0,pdx:0,pdy:0,pda:0},MEIO=10;
function centro(){
 const cx=p.x+p.w/2,cy=p.y+p.h/2;
 return p.gr==='d'?[p.x+p.w-MEIO,cy,-Math.PI/2]:p.gr==='e'?[p.x+MEIO,cy,Math.PI/2]:p.gr==='t'?[cx,p.y+MEIO,Math.PI]:[cx,p.y+p.h-MEIO,0];
}
function dobraVista(a){
 const b=centro();let d=a[2]-b[2];d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(Math.abs(d)-Math.PI)<.01)d=-Math.PI*(p.face||1);
 VP.dx+=a[0]-b[0];VP.dy+=a[1]-b[1];VP.da+=d;VP.pdx=VP.dx;VP.pdy=VP.dy;VP.pda=VP.da;p.px=p.x;p.py=p.y;
}
function andaVista(){VP.pdx=VP.dx;VP.pdy=VP.dy;VP.pda=VP.da;const k=.74;VP.dx*=k;VP.dy*=k;VP.da*=k;if(Math.abs(VP.dx)+Math.abs(VP.dy)<.4)VP.dx=VP.dy=0;if(Math.abs(VP.da)<.03)VP.da=0}
/* muda o corpo de lugar numa vez só, com o olho acompanhando */
function poeEm(gr,x,y,sent){
 const a=centro();p.gr=gr;p.x=x;p.y=y;p.vx=p.vy=0;p.larga=0;p.quina=0;p.wallLock=p.impT=0;p.noCut=false;
 if(gr){p.sent=sent;p.onGround=p.plat=false;p.desce=0;p.balsa=null;p.face=gr==='t'?sent:gr==='d'?-1:1}
 dobraVista(a);
}
function desgruda(vx=0,vy=0,n=10){if(!p.gr)return;const a=centro();p.gr='';p.solto=n;p.vx=vx;p.vy=vy;p.larga=0;p.coyote=0;p.buf=0;dobraVista(a)}
/* levou pancada, fugiu, pegou coisa: volta a ser um calango em pé */
function zeraPose(){p.goleT=0;if(p.caixa)abreCaixa(true);if(p.gr)desgruda(0,0,14)}

/* acabou de subir numa beirada ainda segurando para fora: a seta só volta a valer depois de solta, senão ele caía de novo */
function semVolta(d){if(p.travaD){if(d!==p.travaD||--p.travaT<=0)p.travaD=0;else return 0}return d}

/* ===== grudar ===== */
const paredeDe=s=>s>0?Math.floor((p.x+p.w+1)/T):Math.floor((p.x-1)/T);
function tentaGrudar(dir,eraChao){
 if(!p.cola||p.gr||p.caixa||p.solto>0||p.knock>0||p.sem||p.fol<20||p.nada||p.rest||p.wallLock>0)return;
 const lado=dir||(p.onGround?p.face:0),cy=Math.floor((p.y+10)/T);
 if(lado){
  const tx=paredeDe(lado),x=lado>0?tx*T-p.w:(tx+1)*T;
  if(rocha(tx,cy)&&Math.abs(x-p.x)<1.6){
   // do chão ele sobe com ↑; no ar basta encostar, e com ↑ gruda mesmo no começo do pulo
   if(p.onGround){if(teclas.u&&p.t%2===0&&!perto()&&cabe(x,p.y-2)){poeEm(lado>0?'d':'e',x,p.y-2,-1);som('cola');return}}
   else if(p.vy>-1.6||teclas.u){const s=p.vy>2.4&&!teclas.u?1:-1;poeEm(lado>0?'d':'e',x,p.y,s);som('cola');poeira(lado>0?p.x+p.w:p.x,p.y+12,2,0);return}
  }
 }
 if(p.onGround)return;
 // o teto: a cabeça encosta e ↑ está apertado
 const ty=Math.floor((p.y-1)/T);
 if(teclas.u&&p.vy>-1&&p.y-(ty+1)*T<1.4){const s=dir||p.face;for(const d of[0,s*4,-s*4])if(rocha(Math.floor((p.x+5+d)/T),ty)&&cabe(p.x+d,(ty+1)*T)){poeEm('t',p.x+d,(ty+1)*T,s);som('cola');return}}
 // saiu andando da beirada com ↓ apertado: desce grudado pela quina
 if(eraChao&&teclas.dn&&p.vy>=0&&Math.abs(p.vx)>.4){
  const s=Math.sign(p.vx),tx=Math.floor((s>0?p.x-4:p.x+p.w+4)/T),tq=Math.floor((p.y+p.h+2)/T),x=s>0?(tx+1)*T:tx*T-p.w,y=tq*T-9;
  if(rocha(tx,tq)&&!firme(tx,tq-1)&&cabe(x,y)){poeEm(s>0?'e':'d',x,y,1);som('cola')}
 }
}

/* ===== andar grudado ===== a seta é sempre para onde ele vai */
function andaColado(dir){
 const q=p.gr,cima=teclas.u?1:0,baixo=teclas.dn?1:0;
 if(fundaEm(p)){desgruda(0,0,8);return}
 p.vx=p.vy=0;p.onGround=p.plat=false;p.coyote=0;p.puloAr=p.dashOk=true;if(p.knock>0)p.knock--;
 if(toques.j)p.buf=8;else if(p.buf>0)p.buf--;
 if(p.buf>0)return pulaColado(dir);
 const andou=q==='t'?andaTeto(dir,cima,baixo):andaParede(q==='d'?1:-1,dir,baixo-cima);
 p.andaC=andou;if(!p.gr)return;
 if(andou){const f=p.faseC;p.faseC+=.27;if(Math.floor(f/Math.PI)!==Math.floor(p.faseC/Math.PI)){som('passo');const c=centro();poeira(c[0]-Math.sin(c[2])*-9,c[1]+Math.cos(c[2])*9,1,0)}}
 p.fol-=andou?1:.4;if(p.fol<folegoTodo()*.7&&!(msgT>40))umaVez('folego','Grudado, ele gasta fôlego: é o risquinho perto dele. No chão, respira de novo.');
 if(p.fol<=0){p.fol=0;p.sem=1;som('cansa');desgruda(q==='t'?0:q==='d'?-1.1:1.1,.4,24);umaVez('sem-folego','Acabou o fôlego! Pise no chão um instante para ele respirar.')}
}
function pulaColado(dir){
 const q=p.gr;p.buf=0;
 if(q==='t'){desgruda(dir*1.8,1.4,14);som('pulo');return}
 // empurrão para fora. Quem continua segurando para o lado da parede volta a grudar nela, mais alto
 const s=q==='d'?1:-1;p.fol=Math.max(1,p.fol-26);desgruda(-s*2.6,-7.2,8);p.wallLock=6;p.impT=8;p.face=dir===s?s:-s;som('pulo');poeira(s>0?p.x+p.w:p.x,p.y+12,4,-s);
}
function andaParede(s,dir,q){
 const tx=paredeDe(s),W=p.w,H=p.h,l=Math.floor(p.x/T),r=Math.floor((p.x+W-.01)/T);
 if(!segueParede(tx,Math.floor((p.y+10)/T))){desgruda(0,0,4);return 0} // a pedra saiu do lugar
 const cheio=ty=>{for(let i=l;i<=r;i++)if(firme(i,ty))return true;return false};
 if(dir===-s&&!q){
  // para longe da parede: se o teto está logo ali, vai para ele; se não, depois de um instante, solta
  if([4,9,14].some(k=>cheio(Math.floor((p.y-k)/T))))q=-1;else if(++p.larga>9){desgruda(-s*1.8,0,14);return 0}
 }else p.larga=0;
 if(q<0){
  p.sent=-1;let y=p.y-VCOLA;const ty=Math.floor(y/T);
  if(cheio(ty)){y=(ty+1)*T;if(rocha(Math.floor((p.x+W/2)/T),ty)){if(dir===-s){poeEm('t',p.x,y,-s);return 1}if(!dir&&p.y-y<.05)umaVez('quina-dentro','Chegou no teto. Segure para o lado oposto da parede, e ele segue de cabeça para baixo.')}}
  const tc=Math.floor((y+10)/T);
  if(!segueParede(tx,tc)){
   const cima=(tc+1)*T; // acabou a parede: sobe para cima dela
   if(!firme(tx,tc))for(const d of[3,-3]){const x=s>0?tx*T+d:(tx+1)*T-W-d;if(cabe(x,cima-H)){poeEm('',x,cima-H);p.onGround=true;p.vx=s*1.2;p.face=s;p.solto=8;p.pouso=4;p.travaD=-s;p.travaT=45;som('passo');return 1}}
   y=Math.max(y,cima-10+.02);
  }
  const d=p.y-y;p.y=y;return d>.05?1:0;
 }
 if(q>0){
  p.sent=1;let y=p.y+VCOLA;const pe=y+H,ty=Math.floor((pe-.01)/T);let piso=1e9;
  for(let i=l;i<=r;i++){const c=bloco(i,ty);if(c==='#'||c==='~'||c==='T'||c==='='&&p.y+H<=ty*T+.5)piso=ty*T}
  piso=Math.min(piso,chaoEm(p.x+W/2,p.y+10));
  if(pe>=piso-.01){poeEm('',p.x,piso-H);p.onGround=true;p.solto=8;p.pouso=5;p.face=-s;return 1}
  const tc=Math.floor((y+10)/T);
  if(!segueParede(tx,tc)){
   // acabou a parede por baixo: apertando para o lado dela, ele dobra e vai para debaixo da pedra
   if(!firme(tx,tc)&&dir===s&&rocha(tx,tc-1)){const x=(s>0?tx*T+1:(tx+1)*T-1)-W/2;if(cabe(x,tc*T)){poeEm('t',x,tc*T,s);return 1}}
   y=Math.min(y,tc*T-10-.02);if(!firme(tx,tc))umaVez('quina-baixo','Fim da parede. Segure para o lado dela e ele dobra para debaixo da pedra.');
  }
  const d=y-p.y;p.y=y;return d>.05?1:0;
 }
 return 0;
}
function andaTeto(dir,cima,baixo){
 const W=p.w,H=p.h,ty=Math.floor((p.y-1)/T),cx=p.x+W/2;
 if(!segueTeto(Math.floor(cx/T),ty)){desgruda(0,0,4);return 0}
 if(dir)p.sent=p.face=dir;
 if(baixo){
  // tem parede do lado? desce por ela. Se não tem, ↓ sozinho solta
  const lado=k=>rocha(Math.floor((k>0?p.x+W+3:p.x-3)/T),Math.floor((p.y+10)/T)),k=dir&&lado(dir)?dir:!dir&&lado(p.sent)?p.sent:!dir&&lado(-p.sent)?-p.sent:0;
  if(k){const t=Math.floor((k>0?p.x+W+3:p.x-3)/T);poeEm(k>0?'d':'e',k>0?t*T-W:(t+1)*T,p.y,1);return 1}
  if(!dir&&++p.larga>7){desgruda(0,.8,14);return 0}
 }else p.larga=0;
 if(cima){
  // a ponta do teto está perto: ↑ dobra a quina e sobe pelo lado da pedra
  const k=dir||p.sent;
  for(const z of dir?[k]:[k,-k])for(let d=1;d<=9;d++){const c=Math.floor((cx+z*d)/T);if(firme(c,ty))continue;
   const x=z>0?c*T:(c+1)*T-W,y=(ty+1)*T-1-10;if(rocha(z>0?c-1:c+1,ty)&&cabe(x,y)){poeEm(z>0?'e':'d',x,y,-1);return 1}break}
 }
 if(!dir)return 0;
 let x=p.x+dir*VCOLA;const f=Math.floor((dir>0?x+W-.01:x)/T);
 for(let j=ty+1;j<=Math.floor((p.y+H-.01)/T);j++)if(firme(f,j))x=dir>0?f*T-W:(f+1)*T;
 const c=Math.floor((x+W/2)/T);
 if(!segueTeto(c,ty)){const e=dir>0?c*T-W/2-.6:(c+1)*T-W/2+.6;x=dir>0?Math.min(x,e):Math.max(x,e);if(!firme(c,ty))umaVez('quina-teto','Fim do teto. Com {cima} ele dobra a quina e sobe pelo lado da pedra; com {pular} ele solta.')}
 const d=Math.abs(x-p.x);p.x=x;return d>.05?1:0;
}

/* ===== dentro da caixa ===== fecha, desliza e abre. Fechado, golpe não pega; só não resolve espinho */
const CX=24,CY=12;
function mudaCorpo(x,y,w,h){p.px+=x-p.x;p.py+=y-p.y;p.x=x;p.y=y;p.w=w;p.h=h}
function fechaCaixa(dir){
 p.bufD=0;
 if(p.gr==='d'||p.gr==='e'){
  // buraco baixo na parede, bem onde ele está: entra por ele
  const s=p.gr==='d'?1:-1,tx=paredeDe(s);if(dir!==-s)for(let j=Math.floor(p.y/T);j<=Math.floor((p.y+19.9)/T);j++){const x=s>0?tx*T-CX:(tx+1)*T,y=(j+1)*T-CY;if(!firme(tx,j)&&!firme(tx+s,j)&&cabe(x,y,CX,CY)){desgruda(0,0,16);p.face=s;mudaCorpo(x,y,CX,CY);trancaCaixa();return}}
 }
 if(p.gr){const q=p.gr;desgruda(0,0,16);if(q!=='t')p.face=q==='d'?-1:1;else if(dir)p.face=dir}else if(dir)p.face=dir;
 const cx=p.x+5,pe=p.y+p.h;
 for(const d of[0,3,-3,6,-6,9,-9]){const x=cx-CX/2+d;if(!cabe(x,pe-CY,CX,CY))continue;
  mudaCorpo(x,pe-CY,CX,CY);trancaCaixa();poeira(cx,pe,5,-p.face);return}
 som('tinido'); // apertado demais até para a caixa
}
const trancaCaixa=()=>{p.caixa=1;p.cT=0;p.cV=15;p.hit.clear();p.cTin=0;p.atk=0;p.dashOk=false;p.quina=0;p.wallLock=0;p.vy=Math.max(p.vy*.2,-1);som('gaveta')};
const baixoDemais=()=>![0,3,-3,6,-6].some(d=>cabe(p.x+p.w/2-5+d,p.y+p.h-20));
function abreCaixa(marra){
 if(!p.caixa)return true;const cx=p.x+p.w/2,pe=p.y+p.h;
 for(const d of[0,3,-3,6,-6])if(cabe(cx-5+d,pe-20)){mudaCorpo(cx-5+d,pe-20,10,20);p.caixa=0;break}
 if(p.caixa){if(!marra)return false;mudaCorpo(cx-5,pe-20,10,20);p.caixa=0}
 p.esperaC=20;p.graca=10;p.pouso=5;p.cV=0;som('abre');return true;
}
function andaCaixa(dir){
 p.cT++;const preso=baixoDemais();p.puloAr=true;
 if(p.cV>0){p.cV--;p.vx=p.face*5.4;chifrada();rastroDaCaixa()}
 // na fresta ele continua fechado: vai se empurrando com as setas, e outro toque dá outro impulso
 else if(preso&&p.onGround){if(dir)p.face=dir;p.vx+=(dir*2-p.vx)*.16;if(p.bufD>0&&p.cT>20){p.bufD=0;p.cV=13;som('gaveta')}else if(dir&&p.t%18===0)som('raspa')}
 else p.vx*=p.onGround?.82:.96;
 // no ar, o empurrão quase não cai: dá para mirar um buraco na parede
 const v=p.vx,no=p.onGround;mover(p,p.cV>0&&!p.onGround?.1:.45,7.5);
 if(p.wall&&Math.abs(v)>3&&encaixa(p.wall))p.vx=v;
 else if(p.wall&&Math.abs(v)>3){p.cV=0;p.vx=-p.wall*1.5;som('tinido');tremor=Math.max(tremor,2);faisca(p.wall>0?p.x+p.w:p.x,p.y+6,5,['#ffe9a8','#d9a860'],1.6)}
 if(!no&&p.onGround)som('pouso');
 pisos();if(!p.onGround&&p.vy<-8){abreCaixa(true);return} // a zabumba joga a caixa para o alto
 if(p.onGround&&Math.abs(p.vx)>3&&p.cT%2===0)brasa(p.x+p.w/2-p.face*11,p.y+p.h-1,-p.face*.5,-acaso(.3,1));
 if(fundaEm(p)){abreCaixa(true);return}
 if(preso){umaVez('fresta','Aqui não dá para abrir. Empurre a caixa com {lados}, ou {aperte fechar} de novo.');return}
 if(toques.j&&p.cT>3){const no=p.onGround;if(abreCaixa()&&no){p.vy=-7.6;p.vx=p.face*3.4;p.onGround=false;p.noCut=false;som('pulo')}}
 else if(p.bufA>0&&p.cT>4){if(abreCaixa()){p.estoca=9;p.cd=0;p.vx=p.face*5}} // sai da caixa batendo
 else if(p.cV<=0&&Math.abs(p.vx)<1.9&&(p.onGround||p.cT>30)&&abreCaixa()&&podeCaixa())lenda.caixa=1; // no Canavial, quem segura ↓ continua fechado
}
/* bateu na parede com um buraco quase na altura certa: escorrega para dentro dele */
function encaixa(s){const tx=s>0?Math.floor((p.x+p.w+1)/T):Math.floor((p.x-1)/T),m=Math.floor((p.y+6)/T);for(const j of[m,m-1,m+1]){const y=(j+1)*T-p.h;if(Math.abs(y-p.y)<=9&&!firme(tx,j)&&cabe(p.x,y,p.w,p.h)&&cabe(p.x+s*3,y,p.w,p.h)){p.y=y;p.x+=s*3;p.vy=0;p.onGround=true;return true}}return false}
/* com o chifre de barro, a caixa que desliza quebra parede rachada e derruba quem estiver na frente */
function chifrada(){
 rompe();if(!p.chifre)return;
 for(const e of bichos)if(e.vivo&&alcanca(e)&&!p.hit.has(e)&&tocaEm({x:p.x-3,y:p.y-4,w:p.w+6,h:p.h+4},e)){p.hit.add(e);p.golpeDir='s';acerta(e,AFIO[p.afio]*1.4)}
}
/* rótulo Arrasta-Pé: fogo no chão por onde a caixa passou. Com Mandacaru do lado, em vez de fogo nasce espinho */
function rastroDaCaixa(){
 if(!p.onGround||p.cT%3||!tem('arrasta'))return;const k=par('espinho');
 tiros.push({k:k?'espinho':'fogueira',x:p.x+p.w/2-p.face*10-6,y:p.y+p.h-13,w:12,h:14,vx:0,vy:0,t:0,vida:k?190:84,dano:(k?1.1:.7)*(1+.25*p.afio),multi:26,mudo:1,s:p.cT,hit:new Set()});
}
/* o golpe bate na caixa e volta */
function aparaNaCaixa(){
 let x=null;
 for(const e of bichos)if(e.vivo&&fere(e)&&(bate(p,e)||e.ferrao&&bate(p,e.ferrao)))x=e.x+e.w/2;
 for(const b of perigoFera())if(bate(p,b))x=b.x+b.w/2;
 for(const q of tralhas)if(q.fere&&!q.meu&&bate(p,q)){q.pegou=1;x=q.x+q.w/2}
 const h=perigoAqui(p);if(h)x=h.x+h.w/2;
 if(x===null||p.cTin>0)return;p.cTin=16;som('tinido');tremor=Math.max(tremor,2.5);faisca(trava(x,p.x,p.x+p.w),p.y+2,9,['#ffffff','#ffe08a','#ffb03a'],2.6);umaVez('caixa-apara','Bateu na caixa e voltou: fechado, golpe não pega nele.');
}
