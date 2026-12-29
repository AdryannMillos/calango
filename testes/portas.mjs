// confere portas e ligações, e atravessa cada uma nos dois sentidos com a física de verdade
import {novo} from './jogador.mjs';
const J=novo();let ruim=0;
for(const r of J.salas){const s=Object.values(r.portas).map(o=>`${o.nome}(${o.a}+${o.n}${o.piso!==undefined?' piso '+(o.piso>1e8?'—':(o.piso/16).toFixed(1)):''})${o.para?'→'+o.para.sala+'.'+o.para.porta.nome:'  SEM LIGAÇÃO'}`);if(process.argv[2]==='tudo'||s.some(q=>q.includes('SEM')))console.log(r.id.padEnd(4),r.nome.padEnd(22),s.join('  '))}
for(const r of J.salas)for(const o of Object.values(r.portas))if(o.para&&(o.lado==='e'||o.lado==='d')){
 J.comeca(r.id,60,o.piso);const b=J.bichos;J.bichosFora=1;for(const q of r.obs)J.quebradas.add(q.id);
 const x=o.lado==='e'?12:r.w*16-12;J.poe(x,o.piso);J.p.garras=J.p.penas=J.p.chifre=true;let ok=false;
 for(let i=0;i<40;i++){J.anda(1,o.lado==='e'?'l':'r');if(J.cur.id!==r.id){ok=true;break}}
 const onde=J.cur.id,certo=ok&&onde===o.para.sala;J.anda(25,o.lado==='e'?'l':'r');
 if(!certo){ruim++;console.log('FALHA',r.id+'.'+o.nome,'foi parar em',onde,J.X().toFixed(0),J.Y().toFixed(0))}
 else if(J.cur.id!==onde){ruim++;console.log('VOLTOU',r.id+'.'+o.nome,'→',onde,'→',J.cur.id)}
}
console.log(J.salas.length,'salas;',ruim,'problemas nas portas de lado');process.exit(0);
