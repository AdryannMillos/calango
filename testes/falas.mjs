// conversa com todo mundo, em vários momentos da história, sem tela: acha erro e imprime o que cada um diz. falas.mjs [--tudo]
import {regras} from './regras.mjs';
const J=regras(`
 const erros=[],visto=new Set();p=novoCalango();ouro=listaOuro();temMapa=false;
 const solta=()=>{let n=0;while((estado==='fala'||estado==='pega'||estado==='viagem')&&n++<9000){if(estado==='fala')avancaFala();else passo()}if(n>=9000)erros.push('ficou preso em '+estado+' '+(conv?conv.nome+': '+conv.textos:''))};
 const fala=(t,rot)=>{const n0=diario.length;try{cur=SALA[t.sala];p.x=t.x-10;p.y=t.y-20;estado='jogo';t.faz(t);solta()}catch(e){erros.push(rot+' '+(t.quem||t.k)+' '+t.sala+': '+e.message+' '+(e.stack||'').split('\\n')[1])}return diario.slice(n0)};
 const gente=()=>coisas.filter(c=>(c.k==='npc'||c.k==='sineta'||c.k==='manso')&&(!c.so||c.so()));
 const etapas=[['início',()=>{}],['depois do boi',()=>{p.garras=p.chifre=p.faisca=true;peguei.add('garras');vencidas.add('boi');lutas.boi=1;p.money=400;for(const q of premios.filter(q=>q.tipo==='cauda').slice(0,7))peguei.add(q.id);for(const q of premios.filter(q=>q.tipo==='amolar').slice(0,2))peguei.add(q.id);for(const r of salas.slice(0,20))visitadas.add(r.id)}],
  ['meio',()=>{for(const k of['penas','guizo','cabaca','labareda','pisada'])p[k]=true;for(const k of['rei','cobra','ursa','bibi','cabra'])vencidas.add(k);p.money=2000;for(const q of premios.filter(q=>q.tipo==='cauda').slice(0,41))peguei.add(q.id);for(const k of Object.keys(MOB).slice(0,24))matou[k]=3;for(const r of salas)visitadas.add(r.id)}],
  ['fim',()=>{p.riscada=true;for(const k in CHEFES)vencidas.add(k);for(const k of['carranca1','carranca2','carranca3'])peguei.add(k);p.money=5000;for(const q of premios)if(q.tipo)peguei.add(q.id);for(const k of Object.keys(MOB))matou[k]=9;feitos.add('final2')}]];
 const sai=[];
 for(const[nome,prep]of etapas){prep();for(const modo of['não','compra','compra','compra']){decide=modo==='não'?ops=>ops.length-1:ops=>{const i=ops.findIndex(o=>!o.off&&o.faz);return i<0?ops.length-1:i};for(const t of gente())for(const l of fala(t,nome))if(!visto.has(l)){visto.add(l);sai.push(nome+' · '+(t.quem||t.k)+' '+t.sala+' · '+l)}}
  sai.push('== '+nome+': tostões '+p.money+' folhas '+[...folhas]+' espaços '+espacos+' afio '+p.afio+' devolvidas '+devolvidas.size+' trapos '+trapos+' rótulos '+[...achados]+' pontos '+[...pontos]+' max '+p.max+' feitos '+[...feitos].filter(k=>!k.startsWith('viu')))}
 const mudos=premios.filter(q=>q.tipo==='cauda'&&!DONOS[q.id.slice(6)]).map(q=>q.id),sobra=Object.keys(DONOS).filter(k=>!premios.some(q=>q.id==='cauda-'+k));
 const semChao=coisas.filter(c=>c.k==='npc'||c.k==='sineta'||c.k==='manso').filter(c=>{const r=SALA[c.sala];cur=r;const b=bloco(Math.floor(c.x/T),Math.floor((c.y+3)/T));return b==='.'&&Math.abs(chaoEm(c.x,c.y-6)-c.y)>7}).map(c=>(c.quem||c.k)+' '+c.sala+' '+((c.x/T)-SALA[c.sala].x).toFixed(1)+','+((c.y/T)-SALA[c.sala].y).toFixed(1));
 return{erros,sai,mudos,sobra,semChao,quant:quantoFoi(),tot:CAUDAS};`)();
if(process.argv.includes('--tudo'))console.log(J.sai.join('\n'));else console.log(J.sai.filter(l=>l.startsWith('==')).join('\n'));
console.log('erros:',J.erros.length,[...new Set(J.erros)].slice(0,20).join('\n'));console.log('caudas sem dono:',J.mudos.join(' ')||'nenhuma','· donos sobrando:',J.sobra.join(' ')||'nenhum','· total',J.tot);console.log('sem chão:',J.semChao.join(' | ')||'ninguém');console.log('remexido',J.quant+'%');process.exit(0);
