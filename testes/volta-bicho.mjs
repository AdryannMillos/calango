// derrota todos os bichos do mundo, sai e volta: ninguém pode reaparecer; deitou na rede: todos voltam
import {jogo} from './base.mjs';
const n=await jogo({w:1000,h:700,arq:process.env.ARQ||'jogo.html',salas:[]});
const r=JSON.parse(await n.js(`(async()=>{comeca(1);zera();if(filme)fechaFolheto();const out={falhas:[],salas:0,bichos:0,corpos:0,semCorpo:0,flutua:[],dentro:[],espinho:0};p.hp=p.max=99;const M=()=>{p.hp=p.max;p.inv=60;p.rest=false};
 const ids=[...new Set(ondeBichos.map(d=>d.sala))];
 for(const id of ids){entraSala(SALA[id],true);estado='jogo';const n0=ondeBichos.filter(d=>d.sala===id).length;if(bichos.length!==n0)out.falhas.push(id+' começou com '+bichos.length+' de '+n0);out.salas++;out.bichos+=n0;
  const r0=SALA[id];p.x=r0.x*T-400;p.y=r0.y*T; // longe, para ninguém fugir do lugar
  for(let k=0;k<30;k++){for(const e of bichos)if(e.vivo){e.some=false;e.manso=false;e.calmo=false;if(e.modo==='caido')e.hp=.1;acerta(e,99,1,true);if(e.vivo&&e.hp<=0)morre(e,1)}for(let i=0;i<12;i++)andaBichos();if(!bichos.some(e=>e.vivo))break}
  for(let i=0;i<200;i++)andaBichos();
  if(bichos.some(e=>e.vivo))out.falhas.push(id+' sobrou '+bichos.filter(e=>e.vivo).map(e=>e.t));
  for(const c of caidos){if(!c.deitou){out.falhas.push(id+' '+c.t+' não assentou');continue}out.corpos++;const y=pisoAbaixo(c.x+c.w/2,c.y+c.h-3,2);if(Math.abs(y-(c.y+c.h))>1.5)out.flutua.push(id+' '+c.t+' '+(y-c.y-c.h).toFixed(1));if(espinheiro({x:c.x,y:c.y+c.h-6,w:c.w,h:6}))out.espinho++}
  const antes=caidos.map(c=>[c.t,Math.round(c.x),Math.round(c.y)].join()).sort().join(' ');
  entraSala(SALA.s,true);entraSala(SALA[id],true);
  if(bichos.length)out.falhas.push(id+' voltaram '+bichos.map(e=>e.t));const dep=caidos.map(c=>[c.t,Math.round(c.x),Math.round(c.y)].join()).sort().join(' ');if(antes!==dep)out.falhas.push(id+' corpos mudaram: '+antes+' / '+dep)}
 out.derrotados=derrotados.size;
 // deitar na rede traz todos de volta
 entraSala(SALA[redes[0].sala],true);p.x=redes[0].x-5;p.y=redes[0].y-20;p.onGround=true;estado='jogo';interage();out.deitou=p.rest;out.depois=derrotados.size;p.rest=false;const alvo=ids[0];entraSala(SALA[alvo],true);out.voltou=bichos.length+'/'+ondeBichos.filter(d=>d.sala===alvo).length;
 // perder também: ele acorda na rede
 for(const e of bichos)acerta(e,99,1,true);out.antesDePerder=derrotados.size;volta();out.depoisDePerder=derrotados.size;
 return JSON.stringify(out)})()`));
console.log(JSON.stringify(r,null,1));if(n.logs.length)console.log(n.logs.join('\n').slice(0,700));await n.fecha();process.exit(0);
