// luta inteira contra qualquer chefe com um jogador que "pensa" alguns quadros à frente: experimenta planos curtos no próprio jogo e escolhe
// o que não apanha e mais acerta. erro = chance de fazer besteira em cada decisão; atraso = quadros entre uma decisão e outra
// uso: duelo.mjs chefe[,chefe] [partidas] [erro] [vidas] [afio] · PODERES=gaveta,penas diz quais ele tem (sem isso, os que a pessoa costuma ter naquela hora) · SEMFOGO=1 não usa busca-pé nem rojão · ARMA=picole ou espinho · AJUSTE='{"ritmo":40}' experimenta números sem mexer no jogo
import {regras} from './regras.mjs';
const[,,CH,n_,er_,vi_,af_]=process.argv,N=+n_||6;
const joga=regras(`return(()=>{
 const TE=['l','r','u','dn','j','a','dash','h','f'],lig=o=>{for(const k of TE)teclas[k]=0;for(const k of o)teclas[k]=1};
 let sem=1;const rnd=()=>{sem=(sem+0x6D2B79F5)|0;let t=Math.imul(sem^sem>>>15,1|sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Math.random=rnd;
 const copia=o=>{const c={...o};for(const k in c){const v=c[k];if(Array.isArray(v))c[k]=v.map(q=>q&&typeof q==='object'&&!(q instanceof Set)?q:q);else if(v instanceof Set)c[k]=new Set(v);else if(k==='fogos'&&v)c[k]={...v}}return c};
 const foto=()=>({p:copia(p),f:fera&&copia(fera),fo:fera,tr:tralhas.map(q=>[q,copia(q)]),bi:bichos.map(q=>[q,copia(q)]),ti:tiros.map(q=>[q,copia(q)]),fg:fogos.map(q=>[q,copia(q)]),fl:[...flores],nu:nuvens.map(q=>[q,copia(q)]),re:recuos.map(q=>[q,copia(q)]),ms:moscas.map(q=>[q,copia(q)]),mo:moedas,ca:cauda,st:estado,sem,con:congela,pf:portaFechada,pt:portaT,cd:caidos,le:levaCauda,tq:{...toques},te:{...teclas},rel:relogio,v:new Set(vencidas),q:quadro});
 const poe=(o,c)=>{for(const k in o)if(!(k in c))delete o[k];Object.assign(o,c);for(const k in c){if(Array.isArray(c[k]))o[k]=[...c[k]];else if(c[k]instanceof Set)o[k]=new Set(c[k]);else if(k==='fogos'&&c[k])o[k]={...c[k]}}};
 const volta=s=>{poe(p,s.p);if(s.fo){fera=s.fo;poe(fera,s.f)}tralhas=s.tr.map(([q,c])=>(poe(q,c),q));bichos=s.bi.map(([q,c])=>(poe(q,c),q));tiros=s.ti.map(([q,c])=>(poe(q,c),q));fogos=s.fg.map(([q,c])=>(poe(q,c),q));flores=[...s.fl];nuvens=s.nu.map(([q,c])=>(poe(q,c),q));recuos=s.re.map(([q,c])=>(poe(q,c),q));moscas=s.ms.map(([q,c])=>(poe(q,c),q));moedas=s.mo;cauda=s.ca;estado=s.st;sem=s.sem;congela=s.con;portaFechada=s.pf;portaT=s.pt;caidos=s.cd;levaCauda=s.le;Object.assign(toques,s.tq);Object.assign(teclas,s.te);relogio=s.rel;quadro=s.q;vencidas.clear();for(const k of s.v)vencidas.add(k)};
 // um plano: teclas por quadro
 const PL=[];for(const d of['','l','r'])for(const j of[0,1])for(const a of[0,1,2,3])for(const z of[0,1])PL.push({d,j,a,z});PL.push({d:'',h:1},{d:'l',p2:1},{d:'r',p2:1});const BEBE=PL.length-3;
 let semFogo=0;const FG=[{d:'l',f:'b'},{d:'r',f:'b'},{d:'',f:'r'},{d:'l',f:'r'},{d:'r',f:'r'},{d:'',f:'m'}];const faz=(pl,t)=>{const k=[];if(pl.h&&p.goles===undefined)k.push('h');if(pl.d&&!(pl.para&&t>pl.para))k.push(pl.d);if(pl.h&&t===0)toques.h=1;if(pl.j&&t<16)k.push('j');if(pl.j&&t===0)toques.j=1;if(pl.p2&&(t===0||t===20)){toques.j=1}if(pl.p2)k.push('j');
  if(pl.a&&(t%22===(pl.j?10:2))){toques.a=1}if(pl.a===2)k.push('u');if(pl.a===3&&!p.onGround)k.push('dn');if(pl.z&&t===(pl.j?7:0))toques.dash=1;if(pl.f){if(pl.f==='r'&&t<6)k.push('u');if(pl.f==='m'&&t<6)k.push('dn');if(t===3)toques.f=1}lig(k)};
 return function(o){
  sem=o.sem;semFogo=o.semFogo;const d=CHEFES[o.chefe];d.__vida0??=d.vida;d.vida=Math.round(d.__vida0*(o.mult||1));const __x=0;vencidas.clear();peguei.clear();for(const k in lutas)delete lutas[k];lutas[d.id]=1;cauda=null;cur=SALA[d.sala];p=novoCalango();p.max=p.hp=o.vida;Object.assign(p,o.poderes||{});encheFogos();if(p.goles!==undefined){peguei.add('quartinha');p.goles=3}p.afio=o.afio;ouro=[];estado='jogo';arma=o.arma||'fosforo';if(o.ajuste)Object.assign(ARMAS[arma],o.ajuste);vistos.clear();diario.length=0;tiros.length=0;relogio=0;
  entraSala(cur,true);const f0=d.fora.find(q=>q&&q.sala===d.sala)||em(d.sala,d.arena.x0-SALA[d.sala].x*T+24);p.x=f0.x-5;p.y=f0.y-20;p.safe={x:p.x,y:p.y};segue(1);
  let t=0,ini=-1,hp=p.hp,apanhou=0,cura=0,dano={},usos={},mm='';
  for(;t<60*40&&!lutando();t++){const dx=ARENA.meio-p.x;lig([dx>0?'r':'l',...(p.wall&&t%40<20?['j']:[])]);if(p.wall&&p.onGround)toques.j=1;passo();if(estado==='fala')avancaFala()}
  if(!lutando())return{erro:'não começou '+cur.id+' '+((p.x-cur.x*T)/T).toFixed(1)};
  let pl=PL[0],n=0,larg=o.passo||8;const t0=t;
  for(;t-t0<60*200;t++){
   if(estado==='cena'){lig([]);passo();continue}
   if(vencidas.has(d.id))break;if(p.hp<=0||estado==='foge')break;
   if(n%larg===0){
    if(rnd()<o.erro)pl=PL[rnd()*PL.length|0];
    else{const s=foto(),e0=fera.hp,h0=p.hp,meio=ARENA.meio;let m=-1e9,mp=pl;const cand=[];for(let i=0;i<o.cand;i++)cand.push(PL[rnd()*PL.length|0]);cand.push(pl,PL[0],...((p.goles??(p.q>=3))&&p.hp<p.max-1?[PL[BEBE]]:[]));if(!semFogo&&temFogo()&&rnd()<.35)cand.push(...FG.filter(q=>p.fogos[q.f]));const sem0=s.sem;
     for(const c of cand){volta(s);sem=sem0+77;let v=0,i=0;for(;i<o.olha;i++){faz(c,i);passo();if(p.hp<h0||estado==='foge'){v-=60-(i*.5);break}}
      v+=(fera.mao&&!s.f.mao?5:0)+(fera.modo==='engasga'&&s.f.modo!=='engasga'?60:0)+(e0-fera.hp)*9+(p.hp-h0>0?26:0)-Math.abs(p.x+5-(fera.x+fera.w/2))*.05-(Math.abs(p.x-meio)>(ARENA.x1-ARENA.x0)*.42?3:0)+rnd()*.5;if(v>m){m=v;mp=c}}
     volta(s);pl=mp}
    n=0}
   const h=p.hp,md=fera.modo;if(md!==mm){usos[md]=(usos[md]||0)+1;mm=md}faz(pl,n++);passo();if(p.hp<h){apanhou+=h-p.hp;dano[md]=(dano[md]||0)+1}if(p.hp>h)cura++;
  }
  return{venceu:vencidas.has(d.id),t:((t-t0)/60)|0,vida:p.hp,resta:+(fera?.hp||0).toFixed(1),apanhou,cura,dano,usos};
 }})()`)();
const lista=s=>Object.fromEntries(s.split(' ').filter(Boolean).map(k=>[k,true])),TUDO=lista('busca gaveta chifre cola rojao bomba penas'),COM={ursa:lista('busca'),boi:lista('busca gaveta'),bibi:lista('busca gaveta chifre'),cabra:lista('busca gaveta chifre cola'),tatu:lista('busca gaveta chifre cola rojao bomba'),rei:lista('busca gaveta chifre cola rojao bomba')};
for(const ch of CH.split(',')){const t0=Date.now(),rs=[];for(let i=0;i<N;i++)rs.push(joga({chefe:ch,mult:+process.env.VIDA||1,sem:1000+i*7919,erro:er_===undefined?.25:+er_,cand:+process.env.CAND||9,olha:+process.env.OLHA||34,passo:+process.env.PASSO||8,vida:+vi_||6,afio:+af_||0,semFogo:+process.env.SEMFOGO||0,arma:process.env.ARMA,ajuste:process.env.AJUSTE&&JSON.parse(process.env.AJUSTE),poderes:process.env.PODERES!==undefined?lista(process.env.PODERES.replaceAll(',',' ')):COM[ch]||TUDO}));
 const e=rs.find(r=>r.erro);if(e){console.log(ch,'ERRO',e.erro);continue}
 const so=k=>rs.reduce((s,r)=>s+r[k],0)/N,junta=k=>{const o={};for(const r of rs)for(const q in r[k])o[q]=(o[q]||0)+r[k][q];return Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([a,b])=>a+' '+(b/N).toFixed(1)).join(', ')};
 console.log(`${ch}: venceu ${rs.filter(r=>r.venceu).length}/${N}, ${so('t').toFixed(0)} s, apanhou ${so('apanhou').toFixed(1)}, curou ${so('cura').toFixed(1)}, resta ${so('resta').toFixed(1)} | dano: ${junta('dano')} | modos: ${junta('usos')} (${((Date.now()-t0)/1000).toFixed(1)}s)`)}
process.exit(0);
