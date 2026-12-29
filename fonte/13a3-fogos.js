/* ---------- os fogos: busca-pé, rojão e bombinha. São contados, e só a rede enche de novo.
   Sozinho, o botão solta o busca-pé; com ↑, o rojão; com ↓, a bombinha. E as mosquinhas, que são a vida dele ---------- */
const FOGOS={b:3,r:2,m:2},NOME_FOGO={b:'busca-pé',r:'rojão',m:'bombinha'},DONO_FOGO={b:'busca',r:'rojao',m:'bomba'};
/* p.busca, p.rojao e p.bomba dizem quais ele já ganhou; p.fogos, quantos sobraram de cada um */
const cabeFogo=k=>p[DONO_FOGO[k]]?FOGOS[k]+(tem('saojoao')?1:0):0,temFogo=()=>p.busca||p.rojao||p.bomba;
let fogos=[],flores=[],nuvens=[],recuos=[]; // correndo, papocando, fumaça no chão e fogo que volta para a mão
function encheFogos(){p.fogos={b:cabeFogo('b'),r:cabeFogo('r'),m:cabeFogo('m')};p.fol=folegoTodo();p.sem=0;p.dorme=0}
/* fogo que volta: um de cada vez, do tipo que mais falta */
function devolveFogo(k=['b','r','m'].filter(k=>p.fogos[k]<cabeFogo(k)).sort((a,b)=>p.fogos[a]/cabeFogo(a)-p.fogos[b]/cabeFogo(b))[0]){
 if(!k||p.fogos[k]>=cabeFogo(k))return false;p.fogos[k]++;p.maisFogo=k;p.maisFogoT=44;som('acende');return true;
}
const forcaFogo=()=>(1+.25*p.afio)*(tem('fole')?1.4:1);
function botaoFogos(){
 if(p.maisFogoT>0)p.maisFogoT--;if(p.semFogoT>0)p.semFogoT--;
 if(!toques.f||!temFogo()||p.caixa||p.rest||p.knock>0||p.goleT>0||p.magiaT>6)return;
 if(p.nada){som('tinido');umaVez('molhado','Fogo molhado não pega. Saia da água primeiro.');return}
 let k=teclas.u&&p.gr!=='t'?'r':teclas.dn?'m':'b';if(!p[DONO_FOGO[k]])k=p.busca?'b':p.rojao?'r':'m';
 const cx=p.x+5,f=p.face;
 if(!p.fogos[k]){som('tinido');p.semFogo=k;p.semFogoT=36;msg(`Acabou ${k==='r'?'o rojão':k==='m'?'a bombinha':'o busca-pé'}. Deite numa rede para encher.`,200);return}
 p.fogos[k]--;p.magiaT=16;p.magiaK=k==='r'?'u':'s';p.atk=0;som('acende');
 const q={k,x:cx+f*9-5,y:p.y+9,w:10,h:8,vx:f*4.5,vy:-1.2,t:0,vida:100,f};
 if(k==='r')Object.assign(q,{x:cx+f*4-3,y:p.y-12,w:6,h:12,vx:0,vy:-1.6,vida:46});
 if(k==='m')Object.assign(q,{x:cx+f*5-4,y:p.gr==='t'?p.y+20:p.y+8,w:8,h:8,vx:f*1.1,vy:p.onGround?-1.6:.6,vida:52});
 if(firme(Math.floor((q.x+q.w/2)/T),Math.floor((q.y+q.h/2)/T)))q.x=cx-q.w/2;
 q.px=q.x;q.py=q.y;fogos.push(q);
}
function andaFogos(){
 for(const q of fogos){
  q.px=q.x;q.py=q.y;q.t++;const cx=q.x+q.w/2,cy=q.y+q.h/2;let bum=q.t>=q.vida;
  if(q.k==='b'){
   const v=q.f*4.5;q.vx=v;mover(q,.42,7.5);if(q.wall){bum=true;acendePorta(Math.floor((cx+q.f*12)/T),Math.floor(cy/T))}
   if(q.t%2===0)brasa(cx-q.f*5,cy+acaso(-2,2),-q.f*acaso(.4,1.4),-acaso(.2,1));if(q.t%14===0)som('chia');
  }else if(q.k==='r'){
   q.vy=Math.max(-7,q.vy-.5);q.x+=Math.sin(q.t*.5)*.5;q.y+=q.vy;const tx=Math.floor((q.x+3)/T),ty=Math.floor(q.y/T);
   if(q.t===1)som('apito');if(firme(tx,ty)){bum=true;acendePorta(tx,ty);if(q.y<ty*T+T)q.y=(ty+1)*T}
   brasa(cx+acaso(-1,1),q.y+q.h,acaso(-.3,.3),acaso(.6,1.6));
  }else{const v=q.vy;mover(q,.4,7);if(q.onGround){q.vx*=.7;if(v>2)q.vy=-v*.3}if(q.t%4===0)brasa(cx+2,q.y-3,acaso(-.3,.3),-.7);if(q.t%12===0)som('letra')}
  if(fundaEm(q)){q.fim=1;respinga(cx,cy,8,'#bfeef4');som('agua',.5);recolhe(q.k,cx,cy);continue} // caiu na água: apaga
  if(engole(q)){q.fim=1;continue} // o Quibungo engoliu
  // o rojão tem pavio curto: papoca assim que passa perto de alguém
  const z=q.k==='r'?22:0,qz={x:q.x-z,y:q.y-z,w:q.w+z*2,h:q.h+z*2};if(!bum&&q.k!=='m'&&(q.k==='b'||q.t>5))bum=bichos.some(e=>e.vivo&&alcanca(e)&&tocaEm(qz,e))||!!tocaFera(qz);
  if(q.y>(cur.y+cur.h+2)*T){q.fim=1;continue}
  if(bum){q.fim=1;papoca(q)}
 }
 fogos=fogos.filter(q=>!q.fim);
 for(const q of flores){q.t++;if(q.de&&q.t===13)papoca({...q.de,eco:1})}flores=flores.filter(q=>q.t<34);
 for(const q of nuvens)q.t++;nuvens=nuvens.filter(q=>q.t<q.vida);
 for(const q of recuos){q.t++;const u=Math.min(1,q.t/30),e=u*u*(3-2*u);q.px=q.x;q.py=q.y;q.x=mistura(q.x0,p.x+5,e);q.y=mistura(q.y0,p.y+8,e)-Math.sin(u*Math.PI)*46;if(u>=1){q.fim=1;if(p.fogos[q.k]<cabeFogo(q.k)){p.fogos[q.k]++;som('letra')}}}recuos=recuos.filter(q=>!q.fim);
}
/* rótulo Estopa: fogo que não acertou ninguém volta para a mão */
function recolhe(k,x,y){if(tem('estopa')&&p.fogos[k]<cabeFogo(k)&&estado==='jogo')recuos.push({k,x0:x,y0:y,x,y,px:x,py:y,t:0})}
const TINTA_FOGO={b:['#fff1c1','#ffc24a','#ff7a24'],r:['#ff8aa0','#fff1c1','#8fe0c8','#ffd35a'],m:['#fff1c1','#ff9a3c','#e8412a']};
function papoca(q){
 const x=q.x+q.w/2,y=q.y+q.h/2,g=(tem('fole')?1.35:1)*(q.eco?.8:1),[R,dano]={b:[30,3],r:[40,3],m:[42,4]}[q.k];
 som(q.k==='r'?'papocao':'papoco');tremor=Math.max(tremor,q.k==='b'?5:8);if(!q.eco)congela=Math.max(congela,2);abala(x,y,q.k==='b'?.5:.8);
 estouro(x,y,R*g,dano*forcaFogo()*(q.eco?.5:1),'#ffb060',q.k==='b');if(!q.eco)Object.assign(tiros[tiros.length-1],{fogo:q.k,cx:x,cy:y});
 // Fole com São João: cada fogo estoura duas vezes
 flores.push({x,y,R:({b:34,r:56,m:46}[q.k])*g,t:0,s:q.t*7+1|0,cs:TINTA_FOGO[q.k],de:!q.eco&&par('festa')?q:null});
 faisca(x,y,q.k==='b'?12:20,['#fff1c1','#ffb03a','#ff6a24'],3.2);
 for(const o of tralhas)if(o.fere&&o.rebate&&Math.hypot(o.x+o.w/2-x,o.y+o.h/2-y)<R*g)o.fim=1;
 // rótulo Fumaça: a bombinha deixa uma nuvem. Com Estopa do lado, os três deixam
 if(!q.eco&&tem('fumaca')&&(q.k==='m'||par('fumaceiro')))nuvens.push({x,y:y-8,R:q.k==='m'?52:40,t:0,vida:270,s:q.t+7});
 if(q.k==='m')for(const o of cur.obs)if(o.k==='a'&&!quebradas.has(o.id)&&bate({x:x-26,y:y-14,w:52,h:44},{x:(cur.x+o.x)*T,y:(cur.y+o.y)*T,w:o.w*T,h:o.h*T})){
  quebradas.add(o.id);tremor=12;som('pisada');for(let i=0;i<o.w;i++)cacos((cur.x+o.x+i+.5)*T,(cur.y+o.y)*T+6,8,2.6);p.onGround=false}
}
/* dentro da fumaça bicho não enxerga ele. Chefe tem faro, e chefe acha */
const naNuvem=()=>nuvens.some(q=>q.t>8&&q.t<q.vida-30&&Math.hypot(p.x+p.w/2-q.x,p.y+p.h/2-q.y)<q.R);

/* ===== mosquinhas ===== cada uma é um ponto de vida. A pancada solta uma, e ela vai embora voando */
let moscas=[];
function fogeMosca(){
 const m={x:p.x+5,y:p.y+6,vx:-p.face*acaso(.6,1.4),vy:-2.2,t:0,s:Math.random()*9};moscas.push(m);
 if(tem('bocalivre')&&!p.bocaFoi){p.bocaFoi=1;m.volta=1} // rótulo Boca-Livre: a primeira de cada luta dá uma volta e retorna sozinha
}
function andaMoscas(){
 for(const m of moscas){m.t++;
  if(m.volta&&m.t>100){const dx=p.x+5-m.x,dy=p.y+6-m.y,d=Math.hypot(dx,dy)||1;m.vx=mistura(m.vx,dx/d*3.4,.14);m.vy=mistura(m.vy,dy/d*3.4,.14);if(d<9||m.t>400){m.t=999;m.volta=0;if(p.hp>0&&p.hp<p.max&&estado==='jogo'){p.hp++;p.novas=1;p.novaT=26;som('letra');faisca(p.x+5,p.y+6,8,['#c8f7a8','#fff1c1'],1.6)}}}
  else{m.vx=mistura(m.vx,Math.cos(m.t*.21+m.s)*1.5-(m.volta?0:p.face*.4),.12);m.vy=mistura(m.vy,(m.volta?m.t<40?-1:0:-1.15)+Math.sin(m.t*.27+m.s)*1.1,.1)}
  m.x+=m.vx;m.y+=m.vy}
 moscas=moscas.filter(m=>m.t<(m.volta?500:120));
}
/* o que anda junto com ele a cada passo, até deitado na rede */
function andaPoderes(){
 andaFogos();andaMoscas();andaVista();if(p.graca>0)p.graca--;const F=folegoTodo();
 if((p.onGround||p.nada||p.rest)&&!p.caixa){p.fol=Math.min(F,p.fol+5);if(p.fol>F*.35)p.sem=0}
}
/* sala nova: nada do que estava voando vem junto */
function limpaPoderes(){fogos=[];flores=[];nuvens=[];recuos=[];moscas=[];p.bocaFoi=0;VP.dx=VP.dy=VP.da=0}
