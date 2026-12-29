// lista ligações que não fecham, sem parar na primeira; e portas sem ligação
import {readFileSync,readdirSync} from 'node:fs';
const D=new URL('../fonte/',import.meta.url),F=f=>readFileSync(new URL(f,D),'utf8');
const ar=readdirSync(D).filter(f=>f==='01-base.js'||/^03.*\.js$/.test(f)).sort();
const liga=F('04a-ligas.js').match(/const LIGA=`([^`]*)`/)[1];
const r=new Function(ar.map(F).join('\n')+';return{SALA,salas}')();
let n=0;for(const q of liga.trim().split(/\s+/)){const[a,b]=q.split(':')[0].split('-').map(z=>z.split('.'));for(const[s,o,lado]of[[...a],[...b]]){const S=r.SALA[s];if(!S){console.log('sem sala',s);n++;continue}const P=S.portas[o];if(!P){console.log(q,'falta',s+'.'+o,'tem:',Object.values(S.portas).map(o=>o.nome+'('+o.a+'+'+o.n+')').join(' '));n++}else P.usada=(P.usada||0)+1}}
for(const S of r.salas)for(const o of Object.values(S.portas))if(o.usada!==1){console.log(S.id+'.'+o.nome,'usada',o.usada||0,'vezes',o.a+'+'+o.n);n++}
console.log(r.salas.length,'salas,',liga.trim().split(/\s+/).length,'ligações,',n,'problemas');process.exit(0);
