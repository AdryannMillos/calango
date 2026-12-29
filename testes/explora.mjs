// explorador de uma sala: pensa em pulos inteiros (como gente), com a física de verdade.
// Lugares = onde dá para ficar (em pé, grudado na parede, dentro d'água). De cada um saem pulos com direções, carreira e segundo pulo.
// nível 0: andar, pular, descer da prateleira, subir pela parede · nível 1: + carreira · nível 2: + segundo pulo (e os dois juntos)
import {regras} from './regras.mjs';
import {parentPort,isMainThread} from 'node:worker_threads';
export const explora=regras(`
 perigoAqui=()=>null;conversa=()=>{};interage=()=>{};
 let fim=0;espetou=()=>{fim=1};machuca=()=>{fim=1};
 for(const r of salas)r.jangadas=(r.balsa||[]).flatMap(a=>[0,.2,.4,.6,.8,1].map(u=>({a,w:a[4]*T,x:(r.x+mistura(a[0],a[2],u))*T,y:(r.y+mistura(a[1],a[3],u))*T,py:(r.y+mistura(a[1],a[3],u))*T})));
 const base=()=>({vx:0,vy:0,face:1,onGround:true,plat:false,coyote:6,buf:0,dashT:0,dashOk:true,wallDir:0,wallT:0,wallLock:0,impT:0,noCut:false,desce:0,puloAr:true,liso:false,nada:false,afoga:0,atk:0,cd:9,knock:0,bufA:0,bufD:0,pisa:0,estoca:0,balsa:null,q:9,inv:0,hp:5,rest:false,pouso:0,hT:0,healT:0,carga:0});
 /* pulos: [segura o pulo n quadros, d1, quando vira, d2, [carreira: quando, lado], [segundo pulo: quando], desce] */
 const P0=[],P1=[],P2=[],L=[-1,0,1];
 for(const d of L){P0.push({j:30,d1:d,tv:999,d2:d});for(const tv of[6,14,22,32,46])for(const e of L)if(e!==d)P0.push({j:30,d1:d,tv,d2:e})}
 for(const d of[-1,1]){P0.push({j:0,d1:d,tv:999,d2:d,anda:1});for(const tv of[8,16,28])for(const e of L)if(e!==d)P0.push({j:0,d1:d,tv,d2:e});P0.push({j:4,d1:d,tv:999,d2:d})}
 const zz_DESCE=[];for(const d of L){zz_DESCE.push({desce:1,j:0,d1:d,tv:999,d2:d});for(const e of L)if(e!==d)zz_DESCE.push({desce:1,j:0,d1:d,tv:14,d2:e})}
 for(const d of[-1,1]){for(const td of[0,6,14,20,30])for(const e of[0,d])for(const d1 of td?L:[d])P1.push({j:td?30:0,d1,tv:td,d2:e,td,dd:d})}
 for(const d1 of L)for(const ts of[14,27])for(const e of L){P2.push({j:60,d1,tv:ts,d2:e,ts});for(const dd of[-1,1])P2.push({j:60,d1,tv:ts,d2:e,ts,td:ts+13,dd})}
 return function(o){
  const r=SALA[o.sala],X=r.x*T,Y=r.y*T,nivel=o.nivel??2;
  quebradas.clear();for(const q of o.abertas||[])quebradas.add(q);tampas.s.aberta=tampas.c.aberta=!!o.tampa;
  estado='jogo';bichos=[];tralhas=[];cur=r;fera=null;portaFechada=false;p=novoCalango();for(const k of o.poderes||[])p[k]=true;const PO={...p};
  const alvos=[];for(const q of premios)if(q.sala===r.id)alvos.push({n:q.id,b:{x:q.x-9,y:q.y-14,w:18,h:32}});
  for(const m of listaOuro())if(m.sala===r.id)alvos.push({n:'ouro'+m.id,b:m});
  for(const c of cofres)if(c.sala===r.id)alvos.push({n:c.id,b:{x:c.x-26,y:c.y-16,w:52,h:16}});
  for(const c of coisas)if(c.sala===r.id&&c.k==='alav')alvos.push({n:'alav-'+c.nome,b:{x:c.x-20,y:c.y-24,w:40,h:24},abre:c.nome});
  for(const c of coisas)if(c.sala===r.id&&c.k!=='alav')alvos.push({n:c.k+'@'+Math.round((c.x-X)/T),b:{x:c.x-20,y:c.y-7,w:40,h:7},pisa:1});
  redes.forEach(c=>{if(c.sala===r.id)alvos.push({n:'rede',b:{x:c.x-22,y:c.y-10,w:44,h:10},pisa:1,rede:1})});
  if(CHEFE_DA[r.id]||r.chefe)alvos.push({n:'arena',b:{x:X+r.w*T/2-60,y:Y,w:120,h:r.h*T}});
  const novas=new Set(),pego=new Map(),saidas=new Map(),portas=Object.values(r.portas).filter(d=>d.para).map(d=>d.nome);let nos=[],por=new Map(),passos=0;
  const saida=()=>{const cx=p.x+5,cy=p.y+10,x1=X+r.w*T,y1=Y+r.h*T,lado=cx<X?'e':cx>=x1?'d':cy<Y?'c':cy>=y1?'b':'';if(!lado)return'';
   const l=lado==='e'||lado==='d',u=l?cy/T-r.y:cx/T-r.x;let q=null,m=1e9;for(const d of Object.values(r.portas))if(d.lado===lado&&d.para){const e=Math.max(0,d.a-u,u-d.a-d.n);if(e<m){m=e;q=d}}
   if(!q){p.x=trava(p.x,X-5,x1-5.01);p.y=trava(p.y,Y-10,y1-10.01);return lado==='b'?'*':''}return q.nome};
  const livre=(cx,cy,q)=>{const a=Math.min(cx,q.x+q.w),b=Math.max(cx,q.x);for(let i=Math.floor(a);i<b;i++)if((i<q.x||i>=q.x+q.w)&&firme(r.x+i,r.y+Math.floor(cy)))return false;return true};
  const abre=()=>{const cx=(p.x+5)/T-r.x,cy=(p.y+10)/T-r.y;let sim=false;
   for(const q of r.obs){if(quebradas.has(q.id))continue;const dx=Math.max(q.x-cx,cx-q.x-q.w,0),dy=Math.max(q.y-cy,cy-q.y-q.h,0);
    if(q.k==='B'&&p.chifre&&dx<.9&&dy<=0||q.k==='D'&&p.faisca&&dx<9&&dy<=0&&livre(cx,cy,q)||q.k==='a'&&p.pisada&&dx<=.2&&p.onGround&&Math.abs((p.y+20)/T-r.y-q.y)<.3){quebradas.add(q.id);novas.add(q.id);sim=true}}
   return sim};
  /* um lugar novo: em pé (c), na parede (w), na água (a) ou no ar de quem chega (n) */
  const no=(t,de,tempo)=>{const k=t+(p.x/8|0)+','+(p.y/8|0)+(t==='w'?p.wallDir:'');let q=por.get(k);if(q)return q;q={t,k,n:nos.length,x:p.x,y:p.y,vx:p.vx,vy:p.vy,plat:p.plat,wd:p.wallDir,de,custo:(de?de.custo:0)+tempo,vai:new Set(),nv:-1};por.set(k,q);nos.push(q);
   if(t==='c'&&p.balsa)for(const c of r.jangadas)if(c.a===p.balsa.a&&c!==p.balsa){const x=p.x,y=p.y,b=p.balsa;p.x+=c.x-b.x;p.y=c.y-20;p.balsa=null;const z=no('c',q,60);q.vai.add(z);z.vai.add(q);p.x=x;p.y=y;p.balsa=b}
   return q};
  const volta=q=>{Object.assign(p,base(),{x:q.x,y:q.y});for(const k of['garras','chifre','penas','faisca','pisada','cabaca','guizo','candeeiro'])p[k]=PO[k];
   if(q.t==='w'){p.onGround=false;p.coyote=0;p.vy=1;p.wallDir=q.wd;p.wallT=8;p.face=q.wd}else if(q.t==='n'){p.onGround=false;p.coyote=0;p.vy=q.vy;p.vx=q.vx;p.noCut=true}else if(q.t==='a'){p.onGround=false;p.coyote=0;p.nada=true}else p.plat=q.plat;cur=r;quadro=0};
  const teclar=(d,j,dn,u)=>{teclas.l=d<0;teclas.r=d>0;teclas.j=j;teclas.dn=dn;teclas.u=u;teclas.h=0;teclas.a=0;for(const k in toques)delete toques[k]};
  /* roda um pulo a partir de um lugar. Devolve 'abriu' se um obstáculo mudou */
  const pula=(q,m)=>{
   volta(q);fim=0;const max=130;let extra=0;
   for(let t=0;t<max+extra;t++){
    const d=t<m.tv?m.d1:m.d2;teclar(d,m.ts!==undefined&&t>=m.ts?1:t<m.j?1:0,m.desce&&t<3?1:0,0);
    if(t===0&&(m.j||m.desce))toques.j=1;if(t===m.ts)toques.j=1;if(t===m.td){toques.dash=1;p.face=m.dd;teclas.l=m.dd<0;teclas.r=m.dd>0}
    passos++;const vy0=p.vy;andaCalango();if(p.nada&&!p.cabaca)return;if(fim)return;
    const s=saida();if(s){if(s!=='*'){if(!saidas.has(s))saidas.set(s,{de:q,t:q.custo+t});q.sai=true}return}
    for(const a of alvos)if(!pego.has(a.n)&&(!a.pisa||p.onGround)&&bate(p,a.b)){pego.set(a.n,q.custo+t);if(a.abre&&!quebradas.has(a.abre)){quebradas.add(a.abre);novas.add(a.abre);return'abriu'}}
    if(r.obs.length&&abre())return'abriu';
    if(p.vy<-9&&vy0>=0||ventoEm(p))extra=Math.min(300,t+130-max>0?t+130-max:extra);
    if(p.nada){const z=no('a',q,t);q.vai.add(z);return}
    if(p.onGround&&(t>2||m.anda)){if(m.anda&&t<5)continue;for(const a of alvos)if(a.rede&&bate(p,a.b))q.sai=true;const z=no('c',q,t);q.vai.add(z);return}
    if(p.garras&&p.wallT===8&&!p.onGround&&p.vy>-1){const z=no('w',q,t);q.vai.add(z);if(p.vy>=1)return}
   }};
  const nada_=(q,dx,dy,pula)=>{volta(q);fim=0;for(let t=0;t<(pula?120:14);t++){teclar(dx,pula?(t<30?1:0):dy<0?1:0,dy>0?1:0,dy<0?1:0);if(t===0&&pula)toques.j=1;passos++;andaCalango();if(fim)return;const s=saida();if(s){if(s!=='*'){if(!saidas.has(s))saidas.set(s,{de:q,t:q.custo+t});q.sai=true}return}
    for(const a of alvos)if(!pego.has(a.n)&&(!a.pisa||p.onGround)&&bate(p,a.b)){pego.set(a.n,q.custo+t);if(a.abre&&!quebradas.has(a.abre)){quebradas.add(a.abre);novas.add(a.abre);return'abriu'}}
    if(r.obs.length&&abre())return'abriu';
    if(p.onGround&&!p.nada){const z=no('c',q,t);q.vai.add(z);return}if(p.garras&&p.wallT===8&&!p.onGround&&!p.nada&&p.vy>-1)q.vai.add(no('w',q,t));if(pula&&t>20&&p.nada)break}
   if(p.nada){const z=no('a',q,14);q.vai.add(z)}};
  const quantosA=new Set(alvos.map(a=>a.n)).size,tudo=()=>saidas.size>=portas.length&&pego.size>=quantosA;
  const cresce=nv=>{
   for(let i=0;i<nos.length;i++){const q=nos[i];if(q.nv>=nv)continue;
    if(o.cedo&&tudo())return;if(o.fuga&&(saidas.size||q.sai))return;if(nos.length>5000||Date.now()-ini>(o.prazo||9000)){estourou=1;return}
    if(nv>=1&&q.t!=='n'){const g=q.t+(q.x/16|0)+','+(q.y/8|0)+(q.t==='w'?q.wd:''),d=grossos.get(g);if(d&&d!==q){q.nv=nv;continue}grossos.set(g,q)}
    if(q.t==='a'){if(q.nv<0)for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){if(nada_(q,a,b)==='abriu')return'abriu'}
     if(q.nv<0)for(const d of L)if(nada_(q,d,0,1)==='abriu')return'abriu';q.nv=nv;continue}
    const ms=[];if(q.nv<0){ms.push(...P0);if(q.t==='c'&&q.plat)ms.push(...zz_DESCE)}if(nv>=1&&q.nv<1&&!o.semDash)ms.push(...P1);if(nv>=2&&q.nv<2&&PO.penas)ms.push(...(o.semDash?P2.filter(m=>m.td===undefined):P2));
    q.nv=nv;for(const m of ms){if(q.t==='n'&&m.j&&m.ts===undefined&&m.td===undefined)continue;if(pula(q,m)==='abriu')return'abriu'}
   }};
  const comeca_=()=>{nos=[];por=new Map();
   for(const e of o.entradas){Object.assign(p,base());
    if(typeof e==='object'){p.x=X+e.x-5;p.y=Y+e.y-20;const z=no('c',null,0);z.raiz=e;continue}
    const d=r.portas[e];if(!d)continue;
    if(d.lado==='e'||d.lado==='d'){p.x=X+(d.lado==='e'?3:r.w*T-13);p.y=Y+Math.min(d.piso,1e6)-20;no('c',null,0).raiz=e}
    else for(const f of[.1,.5,.9]){p.onGround=false;p.x=trava((r.x+d.a+d.n*f)*T-5,(r.x+d.a)*T+1,(r.x+d.a+d.n)*T-11);p.y=d.lado==='c'?Y-6:Y+r.h*T-14;p.vy=d.lado==='c'?3:-7.6;no('n',null,0).raiz=e}
   }};
  let v=0,nvFeito=0,estourou=0;const ini=Date.now(),grossos=new Map();comeca_();
  for(let nv=0;nv<=nivel;nv++){while(cresce(nv)==='abriu'&&v++<12){comeca_();grossos.clear()}if(o.niveis)o.niveis(nv);nvFeito=nv;if(o.cedo&&tudo()||o.fuga&&nos.some(q=>q.sai))break}
  // lugares de onde não se volta a uma porta nem a uma rede
  let presos=[];
  if(o.presos){const de=new Map();for(const q of nos)for(const z of q.vai){if(!de.has(z))de.set(z,[]);de.get(z).push(q)}const bom=new Set(nos.filter(q=>q.sai||o.certos&&q.nv<nivel)),pilha=[...bom];while(pilha.length)for(const q of de.get(pilha.pop())||[])if(!bom.has(q)){bom.add(q);pilha.push(q)}
   const m=new Map();for(const q of nos)if(q.t==='c'&&!bom.has(q)){const k=(q.x/T-r.x|0)+','+((q.y+19)/T-r.y|0);if(!m.has(k))m.set(k,{x:q.x+5-X,y:q.y+20-Y})}presos=[...m.values()]}
  const volta_=[];if(o.rota){for(const[s,w]of saidas){const c=[];let q=w.de;while(q){c.push([Math.round(q.x+5-X),Math.round(q.y+20-Y),q.t]);q=q.de}volta_.push([s,w.t,c.reverse()])}}
  return{sala:r.id,nome:r.nome,fugiu:nos.some(q=>q.sai),entradas:o.entradas,nivel:nvFeito,estourou,lugares:nos.length,passos,saidas:[...saidas.keys()],tempos:[...saidas].map(([s,w])=>[s,w.t]),quando:[...pego],semSaida:portas.filter(q=>!saidas.has(q)),pegos:[...pego.keys()],faltou:alvos.map(a=>a.n).filter(a=>!pego.has(a)),abertas:[...novas],presos,rotas:volta_,onde:o.onde?nos.filter(q=>q.t==='c').map(q=>[Math.floor((q.x+5-X)/T),Math.floor((q.y+19-Y)/T)]):0};
 }`)();
if(!isMainThread&&parentPort)parentPort.on('message',o=>{const t=Date.now();let v;try{v=explora(o)}catch(e){v={sala:o.sala,erro:String(e.stack).slice(0,600)}}parentPort.postMessage({...v,ms:Date.now()-t,id:o.id})});
