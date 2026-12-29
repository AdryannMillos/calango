/* ---------- poderes, água, vento e tudo que se mexe na fase ---------- */
const usando=new Set(),tem=id=>usando.has(id); // rótulos colados na caixa
let tiros=[],relogio=0;
const dentroDe=(x,y,a)=>x>=a[0]*T&&x<(a[0]+a[2])*T&&y>=a[1]*T&&y<(a[1]+a[3])*T;
/* água funda, água rasa e vento: em que pedaço deles o corpo está? */
function fundaEm(e){const r=cur;return r.agua&&r.agua.find(a=>dentroDe(e.x+e.w/2-r.x*T,e.y+e.h*.45-r.y*T,a))||null}
function rasaEm(e){for(const a of cur.rasas||[])if(e.y+e.h>cur.y*T+a.y+3&&e.y+e.h<cur.y*T+a.y+26&&e.x+5>cur.x*T+a.x0&&e.x+5<cur.x*T+a.x1)return a;return null}
function ventoEm(e){const r=cur;return r.vento&&r.vento.find(a=>dentroDe(e.x+e.w/2-r.x*T,e.y+e.h/2-r.y*T,a))||null}
for(const r of salas){for(const a of r.vento||[])a[4]=a[4]||3.4;r.rasas=(r.raso||[]).map(([x0,x1,y,flui])=>({x0:x0*T,x1:x1*T,y:y*T,flui}));if(AGUAS[r.id])r.rasas.push(AGUAS[r.id]);r.jangadas=(r.balsa||[]).map(a=>({a,w:a[4]*T,x:0,y:0,px:0,py:0}))}
/* nadar: com a cabaça ele boia, mergulha com ↓ e pula da flor d'água. Sem ela, afunda e volta para a beira */
function nada(a){
 const sup=(cur.y+a[1])*T,fundo=p.y+p.h*.45-sup;
 if(!p.nada){p.nada=true;if(fundo<14){respinga(p.x+5,sup,12);som('agua')}p.vy=Math.min(p.vy,3)}
 p.liso=false;p.wallT=0;p.coyote=0;p.buf=0;p.puloAr=true;if(p.t%24===0)p.dashOk=true;p.noCut=true;
 if(p.t%(p.cabaca?26:7)===0)faiscas.push({k:'o',x:p.x+5+p.face*4,y:p.y+3,vx:0,vy:-.7,g:-.01,t:0,max:Math.min(60,fundo/.8+8),s:acaso(.8,1.8),c:'#d8f4f4'});
 if(!p.cabaca){
  p.vx*=.9;p.vy=mistura(p.vy,1.2,.14);mover(p,0,9);
  if(++p.afoga>34){p.afoga=0;p.nada=false;p.x=p.safe.x;p.y=p.safe.y;p.vx=p.vy=0;p.inv=Math.max(p.inv,30);escuro=.9;umaVez('afoga-'+cur.id,'Calango de caixa de fósforo não nada: afunda. Dizem que, no oco do Umbuzeiro Velho, lá na Caatinga, ficou uma cabaça que boia.')}
  return;
 }
 if(toques.j&&fundo<16){p.vy=-7.4;p.nada=false;p.noCut=false;respinga(p.x+5,sup,9);som('agua');mover(p,0,9);return}
 const alvo=teclas.dn?2.5:teclas.j||teclas.u?-2.9:fundo>12?-.7:(4-fundo)*.16;
 p.vy+=(alvo-p.vy)*.14;if(a[4]&&!firme(Math.floor((p.x+(a[4]>0?p.w:0)+a[4])/T),Math.floor((p.y+10)/T)))p.x+=a[4];
 mover(p,0,9);if(p.y+p.h*.45<sup+1&&p.vy<0&&p.nada){p.y=sup+1-p.h*.45;p.vy=0}
}
/* ===== o chão que se mexe ===== laje que esfarela, zabumba, jangada, pilão e boca de fogo */
function pisos(){
 const r=cur;if(!p.onGround||!p.plat||!(r.soltas.length||r.tambores.length))return;
 const j=Math.round((p.y+p.h)/T)-r.y,a=Math.floor(p.x/T)-r.x,b=Math.floor((p.x+p.w-.01)/T)-r.x,pisa=o=>o.j===j&&b>=o.i&&a<o.i+o.n;
 for(const o of r.tambores)if(pisa(o)&&!teclas.dn){p.vy=-10.7;p.onGround=false;p.noCut=true;p.puloAr=p.dashOk=true;p.coyote=0;p.buf=0;o.t=18;tremor=Math.max(tremor,3);som('zabumba');poeira(p.x+5,p.y+p.h,6,0);return}
 for(const o of r.soltas)if(pisa(o)&&!o.t&&!(o.fora>0)){o.t=1;som('racha')}
}
const onda01=u=>.5-.5*Math.cos(u*TAU);
/* o pilão: parado no alto, treme, desce de uma vez, descansa e sobe. Devolve 0 (no alto) a 1 (no chão) */
/* na hora da luta com o chefe da sala os pilões param lá em cima */
function pilaoEm(a){const u=((relogio+(a[5]||0)*a[4])%a[4])/a[4];return(1-portaT)*(u<.6?0:u<.68?-.02+.02*Math.sin(relogio*1.7):u<.73?((u-.68)/.05)**2:u<.83?1:1-suave(.83,1,u))}
const fogoEm=a=>{const u=((relogio+(a[3]||0)*a[2])%a[2])/a[2];return u<.5?0:u<.64?.12:suave(.64,.68,u)*(1-suave(.95,1,u))};
/* pedaço perigoso da fase onde o corpo está agora; com "sempre", mesmo que neste instante esteja quieto */
function perigoAqui(e,sempre){
 const r=cur,X=r.x*T,Y=r.y*T;
 for(const a of r.pilao||[]){const u=pilaoEm(a);if(!sempre&&u<.04)continue;const y0=a[1]*T,y=mistura(y0,a[2]*T,sempre?1:u),q={x:X+a[0]*T+2,y:Y+(sempre?y0:y-22),w:a[3]*T-4,h:sempre?(a[2]-a[1])*T:22};if(bate(e,q))return q}
 for(const a of r.fogo||[]){const u=fogoEm(a);if(!sempre&&u<.5)continue;const h=(a[4]||4)*T*(sempre?1:u),q={x:X+a[0]*T-7,y:Y+a[1]*T-h,w:14,h};if(bate(e,q))return q}
 return null;
}
function andaFase(){
 const r=cur;relogio++;
 for(const o of r.tambores)if(o.t>0)o.t--;
 for(const o of r.soltas){const x=(r.x+o.i)*T,y=(r.y+o.j)*T;
  if(o.t>0){if(o.t%7===0)poeira(x+acaso(0,o.n*T),y+6,1,0);if(++o.t>34){o.t=0;o.fora=170;som('cai');cacos(x+o.n*T/2,y+5,8+o.n*3,1.4)}}
  else if(o.fora>0&&--o.fora===0&&bate(p,{x,y:y-2,w:o.n*T,h:12}))o.fora=2}
 for(const b of r.jangadas||[]){const[x0,y0,x1,y1,,per,f=0]=b.a,u=onda01((relogio/per+f)%1);b.px=b.x;b.py=b.y;b.x=(r.x+mistura(x0,x1,u))*T;b.y=(r.y+mistura(y0,y1,u))*T;if(!b.pronta){b.pronta=1;b.px=b.x;b.py=b.y}
  if(p.balsa===b&&p.onGround){const dx=b.x-b.px;if(!firme(Math.floor((p.x+(dx>0?p.w:0)+dx)/T),Math.floor((p.y+8)/T)))p.x+=dx;p.y=b.y-p.h}}
 // parede de mentira: encostou uma vez, a pedra se desfaz e não volta mais
 for(const v of r.veus){
  if(!abriu(r)&&p.x+p.w>(r.x+v.x)*T-3&&p.x<(r.x+v.x+v.w)*T+3&&p.y+p.h>(r.y+v.y)*T&&p.y<(r.y+v.y+v.h)*T){umaVez('falsa-'+r.id,'Essa parede era de mentira! A pedra se desfez.');som('segredo');tremor=Math.max(tremor,4);const x=(r.x+(v.x<r.w/2?v.x+v.w:v.x))*T;for(let i=0;i<v.h;i++){const y=(r.y+v.y+i)*T+8;poeira(x,y+6,3,0);cacos(x,y,6,1.7,PEDRINHAS)}}
  if(v.some<1&&abriu(r))v.some=Math.min(1,v.some+.07)}
 for(const a of r.pilao||[]){const u=pilaoEm(a),v=a.u||0;if(u>=1&&v<1){tremor=Math.max(tremor,3);som('pilao');poeira((r.x+a[0]+a[3]/2)*T,(r.y+a[2])*T,7,0)}a.u=u}
 for(const a of r.fogo||[]){const u=fogoEm(a);if(u>0&&relogio%(u<.5?6:2)===0)brasa((r.x+a[0])*T+acaso(-5,5),(r.y+a[1])*T-2,acaso(-.3,.3),-acaso(1,u<.5?1.6:4));if(u>.5&&!a.lig)som('fogo');a.lig=u>.5}
}
/* ===== magias ===== cada uma gasta três de quentura */
function magia(k){
 if(k==='s'&&!p.faisca)return false;
 if(p.q<custo()||p.knock>0||p.dashT>0||p.pisa||p.rest){if(p.q<custo())umaVez('fria','Pouca quentura na caixa. Bata nos bichos para esquentar de novo.');return false}
 p.q-=custo();p.magiaK=k;p.magiaT=16;p.atk=0;p.goleT=0;const d=3*(1+.25*p.afio)*(tem('fole')?1.4:1),cx=p.x+5;
 if(k==='s'){tiros.push({k:'bola',x:cx+p.face*10-9,y:p.y+1,w:18,h:15,vx:p.face*5.8,vy:0,t:0,vida:54,dano:d,hit:new Set()});p.vx=-p.face*1.8;p.knock=4;if(!p.onGround)p.vy=Math.min(p.vy,-.8);som('faisca')}
 else if(k==='u'){tiros.push({k:'labareda',x:cx-20,y:p.y-78,w:40,h:90,vx:0,vy:0,t:0,vida:21,dano:d*.62,multi:7,hit:new Set()});p.vy=Math.min(p.vy,-1.6);p.noCut=true;tremor=Math.max(tremor,5);som('labareda')}
 else{p.pisa=1;p.vx=0;p.dashT=0;som('sobe')}
 return true;
}
function andaPisada(){
 p.pisa++;p.inv=Math.max(p.inv,8);p.goleT=0;p.puloAr=true;
 if(p.pisa<9){p.vx=0;p.vy=-.5;mover(p,0,1);brasa(p.x+acaso(-3,13),p.y+18,0,-.8);return}
 p.vx=0;p.vy=9.4;mover(p,0,9.4);for(let i=0;i<2;i++)brasa(p.x+acaso(-2,12),p.y+acaso(0,14),acaso(-.3,.3),-1.5);
 if(fundaEm(p)){p.pisa=0;return}
 if(p.onGround){
  const ty=Math.floor((p.y+p.h+2)/T);let furou=false;
  for(let tx=Math.floor((p.x-1)/T);tx<=Math.floor((p.x+p.w)/T);tx++){const o=obsEm(cur,tx-cur.x,ty-cur.y);if(o&&o.k==='a'&&!quebradas.has(o.id)){quebradas.add(o.id);furou=true;cacos((cur.x+o.x+o.w/2)*T,ty*T+6,16,2.6)}}
  tremor=Math.max(tremor,11);congela=4;som('pisada');abala(p.x+5,p.y+p.h,1.3);poeira(p.x-14,p.y+p.h,6,-1);poeira(p.x+24,p.y+p.h,6,1);
  tiros.push({k:'onda',x:p.x+5-48,y:p.y+p.h-24,w:96,h:26,vx:0,vy:0,t:0,vida:11,dano:3.6*(1+.25*p.afio)*(tem('fole')?1.4:1),hit:new Set()});
  p.inv=Math.max(p.inv,18);if(furou){p.onGround=false;p.pisa=9}else{p.pisa=0;p.pouso=7}
 }else if(p.pisa>150)p.pisa=0;
}
/* roda de fogo, fumaça ou espinho em volta dele: machuca quem estiver perto */
function estouro(x,y,raio,dano,c,mudo){tiros.push({k:'estouro',x:x-raio,y:y-raio,w:raio*2,h:raio*2,vx:0,vy:0,t:0,vida:12,dano,c,mudo,hit:new Set()})}
function andaTiros(){
 for(const q of tiros){
  q.t++;q.x+=q.vx;q.y+=q.vy;if(q.multi&&q.t%q.multi===0)q.hit.clear();
  if(q.k==='bola'){if(q.t%2===0)brasa(q.x+9+acaso(-6,6),q.y+8+acaso(-4,4),-q.vx*.15,-.3);
   const tx=Math.floor((q.x+(q.vx>0?q.w-4:4))/T),ty=Math.floor((q.y+q.h/2)/T);acendePorta(tx,ty);
   if(firme(tx,ty)||chaoEm(q.x+9,q.y)<q.y+4||q.t>=q.vida){q.fim=1;som('estala');faisca(q.x+9,q.y+7,16,['#fff1c1','#ffb03a','#ff6a24'],2.8)}}
  else if(q.t>=q.vida)q.fim=1;
  const lado=q.vx?Math.sign(q.vx):0;
  for(const e of bichos)if(e.vivo&&alcanca(e)&&!q.hit.has(e)&&tocaEm(q,e)){q.hit.add(e);acerta(e,q.dano,lado||(e.x+e.w/2>q.x+q.w/2?1:-1),q.mudo)}
  const b=!q.hit.has(fera)&&tocaFera(q);if(b){q.hit.add(fera);acertaFera(q.dano,q.x+q.w/2,b)}
  if(q.fim!==1&&q.k!=='estouro')for(const o of tralhas)if(o.fere&&o.rebate&&bate(q,o)){o.fim=1;faisca(o.x+o.w/2,o.y+o.h/2,7,['#ffd98a','#ff8a2a'],2)}
 }
 tiros=tiros.filter(q=>!q.fim);
}
/* a faísca acende a candeia e a porta se abre */
function acendePorta(tx,ty){for(const[i,j]of[[tx,ty],[tx-1,ty],[tx+1,ty]]){const o=obsEm(cur,i-cur.x,j-cur.y);if(o&&o.k==='D'&&!quebradas.has(o.id)){quebradas.add(o.id);tremor=8;som('porta');faisca((cur.x+o.x+o.w/2)*T,(cur.y+o.y+1)*T,18,['#fff1c1','#ffb03a','#ff7a24'],2.4);msg('A candeia pegou fogo e a porta se abriu.',240)}}}
/* o golpe também aciona alavanca e quebra cofrinho. Parede rachada aguenta o palito: tine e diz o que falta */
function bateEmCoisa(g){
 for(const o of cur.obs)if(o.k==='B'&&!quebradas.has(o.id)&&!p.hit.has(o)){
  const b={x:(cur.x+o.x)*T,y:(cur.y+o.y)*T,w:o.w*T,h:o.h*T};if(!pega(g,b))continue;
  const x=trava(p.x+p.w/2,b.x,b.x+b.w),y=trava(g.y+g.h/2,b.y,b.y+b.h);p.hit.add(o);som('tinido');faisca(x,y,6,['#efe6da','#b9aa98'],1.8);cacos(x,y,4,1.2);
  if(p.chifre)umaVez('rachada2','Com o palito não vai: essa quebra é na carreira, de chifre.');else umaVez('rachada',RACHADA)}
 for(const c of coisas)if(c.sala===cur.id&&c.k==='alav'&&!quebradas.has(c.nome)&&pega(g,{x:c.x-8,y:c.y-26,w:16,h:26}))puxa(c);
 for(const c of cofres)if(c.sala===cur.id&&!ouroPego.has(c.id)&&pega(g,{x:c.x-9,y:c.y-15,w:18,h:16})){ouroPego.add(c.id);congela=3;som('caco');cacos(c.x,c.y-7,14,2.2);for(let i=0;i<c.n;i++)moedas.push({x:c.x,y:c.y-8,w:5,h:5,vx:acaso(-1.8,1.8),vy:-acaso(1.6,3.8),t:i,onGround:false})}
 bateNaLenda(g);
}
function puxa(c){if(quebradas.has(c.nome)){msg('A tramela já está aberta.');return}quebradas.add(c.nome);tremor=8;congela=4;som('porta');faisca(c.x,c.y-16,10,['#ffe9a8','#d9a860'],2);msg('A tramela soltou. O caminho agora fica aberto.',260)}
/* ===== o corpo que apanha =====
   o miolo do bicho (e.x, e.y, e.w, e.h) machuca quem encosta; já o golpe vale no desenho inteiro dele: asa, cauda, pescoço, arma na mão.
   Os números dizem quanto o desenho passa do miolo: frente, costas, cima e baixo. Foram medidos na tela, bicho por bicho */
const SOBRA_DE={gal:[4,12,9,0],tra:[2,4,6,9],tij:[1,1,1,1],sap:[5,1,2,2],pal:[14,1,5,1],bic:[6,2,6,0],mur:[1,1,0,0],vis:[1,0,4,0],esc:[9,1,10,0],mar:[3,6,7,0],moc:[2,1,3,1],ara:[1,2,1,1],ema:[7,3,0,0],uru:[12,16,3,1],cag:[10,1,0,1],cab:[8,8,1,1],
 vag:[1,2,3,0],car:[4,7,9,3],rat:[8,9,0,0],bol:[3,1,0,0],emb:[3,2,2,1],mao:[0,1,0,1],tan:[5,4,10,0],per:[3,2,1,2],mam:[6,0,6,0],rab:[2,2,1,0],mor:[8,8,4,3],sau:[5,1,5,0],bod:[4,0,8,0],pit:[11,3,5,0],lou:[13,7,8,0],gar:[13,6,0,0],pir:[2,6,2,1],sag:[1,6,5,0],som:[3,10,1,2]};
const alvoDe=e=>{const[f,c,t,b]=SOBRA_DE[e.t]||[2,2,2,0],k=e.k||1;return{x:e.x-(e.dir>0?c:f)*k,y:e.y-t*k,w:e.w+(f+c)*k,h:e.h+(t+b)*k}};
/* a flor de bote é cabeça e talo: o golpe no talo também vale */
const taloDe=e=>e.t==='cip'?[{x:mistura(e.x+e.w/2,e.bx,.5)-8,y:mistura(e.y+e.h,e.by,.35)-8,w:16,h:18},{x:e.bx-9,y:e.by-14,w:18,h:14}]:[];
/* a coisa g (risco ou magia) toca nesse bicho? */
const tocaEm=(g,e)=>pega(g,alvoDe(e))||taloDe(e).some(b=>pega(g,b));
/* pode levar golpe? */
const alcanca=e=>e.modo!=='fundo'&&(e.vist===undefined?!e.some:e.vist>.45); // apareceu, apanha
