// o jogo dá soquinho enquanto o ajudante pinta as salas em volta? node testes/suave.mjs b9:4 b1:20   (sala:coluna do chão)
// mostra cada quadro que passou de 33 ms e a que horas cada sala vizinha ficou pronta. MS=5000: quanto tempo olhar; ARQ=…: mede outra montagem, para comparar
import {jogo} from './base.mjs';
const MS=+(process.env.MS||5000);
for(const q of process.argv.slice(2)){
 const[id,x]=q.split(':'),n=await jogo({w:1100,h:800});
 await n.js(`comeca(1);if(filme)fechaFolheto();(()=>{const r=SALA['${id}'];p.rest=false;p.x=(r.x+${+x||4})*T;p.y=r.y*T+r.chao[${+x||4}*T]-p.h-2;p.safe={x:p.x,y:p.y};estado='jogo';entraSala(r,true)})();1`);
 for(let k=0;k<400&&!await n.js(`!!cena['${id}']&&estado==='jogo'`);k++)await n.espera(40);
 const v=JSON.parse(await n.js(`(()=>{const zz_0=performance.now(),salas=[],longos=[];let u=zz_0;ajuda?.addEventListener('message',({data:d})=>d.k&&salas.push(d.id+' '+(performance.now()-zz_0|0)));
  return new Promise(ok=>{const f=()=>{const a=performance.now();if(a-u>33)longos.push((a-u|0)+' ms aos '+(a-zz_0|0));u=a;p.inv=99;p.hp=p.max;if(a-zz_0>${MS})ok(JSON.stringify({salas,longos}));else requestAnimationFrame(f)};requestAnimationFrame(f)})})()`));
 console.log(`${q}  quadros longos: ${v.longos.join(' · ')||'nenhum'}\n   salas prontas: ${v.salas.join(' · ')||'nenhuma'}`);await n.fecha();
}
process.exit(0);
