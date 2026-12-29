// um macaco no teclado: aperta teclas à toa em todas as salas, com todos os poderes, e confere que nada quebra:
// ele nunca entra na pedra, nunca sai do mundo, o lugar seguro é sempre um lugar onde cabe um calango em pé, e nenhuma conta dá erro.
// node macaco.mjs [parte/de] [sementes] [passos] [sala…]
import {novo} from './jogador.mjs';
const[parte='1/1',N=2,P=1600,...so]=process.argv.slice(2),[a,b]=parte.split('/').map(Number),t0=Date.now();
const RASTRO=+process.env.RASTRO||0; // RASTRO=30 mostra os últimos quadros antes de cada problema
const J=novo(),ruins=new Map();let fita=[];let passos=0,abriu=0;
const TODOS=['busca','gaveta','chifre','cola','rojao','bomba','penas','cabaca','guizo','candeeiro','riscada'];
let sem=1;const rnd=()=>{sem=(sem+0x6D2B79F5)|0;let t=Math.imul(sem^sem>>>15,1|sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Math.random=rnd;
const anota=(sala,o)=>{const k=sala+' '+o;if(RASTRO&&!ruins.has(k)&&(!/seguro/.test(o)||process.env.SEGURO))console.log('---',k,'\n'+fita.slice(-RASTRO).join('\n'));ruins.set(k,(ruins.get(k)||0)+1)};
const T=J.T;
for(const r of J.salas.filter((r,i)=>i%b===a-1&&(!so.length||so.includes(r.id))))for(let s=0;s<+N;s++){
 sem=1+s*7919+r.x*31+r.y;const portas=Object.values(r.portas).filter(o=>o.para);let x=r.w*T/2,y;const o=portas[s%Math.max(1,portas.length)];
 if(o&&(o.lado==='e'||o.lado==='d')){x=o.lado==='e'?24:r.w*T-24;y=Math.min(o.piso,1e6)}
 // começa num lugar em que ele caiba em pé
 J.comeca(r.id,x,y);if(!J.cabe(J.p.x,J.p.y-.4)){let q=null;for(let k=0;k<r.w*T&&!q;k+=8)for(const l of[-1,1]){const n=x+l*k;if(n<20||n>r.w*T-20||r.chao[n|0]>1e5)continue;J.poe(n|0);if(J.cabe(J.p.x,J.p.y-.4)){q=n;break}}if(!q)continue}fita=[];const p0=J.p;for(const k of TODOS)if(s%2===0||rnd()<.6)p0[k]=true;J.encheFogos();J.peguei.add('quartinha');p0.goles=3;p0.max=p0.hp=9;
 J.abreAqui();let dir='',tempo=0,baixo='',segura=0,preso=0,ruimS=0,sala=J.cur;
 for(let i=0;i<+P;i++){
  if(--tempo<=0){tempo=6+rnd()*50|0;const q=rnd();dir=q<.4?'l':q<.8?'r':'';const w=rnd();baixo=w<.35?'u':w<.5?'dn':''}
  const junto=[dir,baixo,segura-->0?'j':''].filter(Boolean).join(' '),t=rnd();
  try{if(t<.05){segura=rnd()*20|0;J.aperta('j',junto)}else if(t<.09)J.aperta('dash',junto);else if(t<.13)J.aperta('a',junto);else if(t<.145)J.aperta('f',junto);else if(t<.15)J.aperta('h',junto);else J.anda(1,junto)}
  catch(e){anota(J.cur.id,'ERRO '+String(e.stack).split('\n').slice(0,2).join(' ').slice(0,160));break}
  passos++;const p=J.p,c=J.cur;if(c!==sala){sala=c;J.abreAqui()}if(RASTRO){fita.push(`${J.cur.id} ${((p.x-c.x*T)/T).toFixed(2)},${((p.y-c.y*T)/T).toFixed(2)} v ${p.vx.toFixed(1)},${p.vy.toFixed(1)} ${p.caixa?'CAIXA '+p.cV:''}${p.gr?' gr '+p.gr:''}${p.onGround?' chão':''}${p.nada?' nada':''}${p.balsa?' balsa':''}${p.knock?' knock '+p.knock:''} [${junto}] ${J.estado} ${J.porta?'porta':''}`);if(fita.length>90)fita.shift()}if(J.estado!=='jogo'){if(J.estado==='fala')J.aperta('u');continue}if(p.rest)continue;
  if(!isFinite(p.x+p.y+p.vx+p.vy+p.fol)){anota(c.id,'conta sem número');break}
  if(p.x<c.x*T-24||p.x>(c.x+c.w)*T+24||p.y<c.y*T-40||p.y>(c.y+c.h)*T+30){anota(c.id,'saiu do mundo em '+((p.x-c.x*T)/T|0)+','+((p.y-c.y*T)/T|0));break}
  if(p.w!==(p.caixa?24:10)||p.h!==(p.caixa?12:20))anota(c.id,'corpo do tamanho errado '+p.w+'x'+p.h+(p.caixa?' na caixa':''));
  let dentro=0;for(let ty=Math.floor((p.y+2)/T);ty<=Math.floor((p.y+p.h-2.5)/T);ty++)for(let tx=Math.floor((p.x+1.5)/T);tx<=Math.floor((p.x+p.w-1.5)/T);tx++)if(J.firme(tx,ty)&&ty>=c.y&&ty<c.y+c.h)dentro=1;
  preso=dentro&&!p.nada?preso+1:0;if(preso>3){anota(c.id,`dentro da pedra em ${((p.x-c.x*T)/T).toFixed(1)},${((p.y-c.y*T)/T).toFixed(1)}${p.caixa?' na caixa':''}${p.gr?' grudado '+p.gr:''}`);break}
  ruimS=!p.caixa&&p.onGround&&!J.cabe(p.safe.x,p.safe.y-.4)?ruimS+1:0;if(ruimS>2)anota(c.id,`lugar seguro ruim ${((p.safe.x-c.x*T)/T).toFixed(1)},${((p.safe.y-c.y*T)/T).toFixed(1)}`);
  if(p.gr&&p.onGround)anota(c.id,'grudado e no chão ao mesmo tempo');
 }}
const l=[...ruins].sort((a,b)=>b[1]-a[1]);for(const[k,n]of l.slice(0,40))console.log(k,'×'+n);
console.log(`macaco ${parte}: ${(passos/1e3).toFixed(0)} mil passos em ${((Date.now()-t0)/1000).toFixed(0)} s, ${l.length?l.length+' problemas':'nada quebrou'}`);process.exit(l.length?1:0);
