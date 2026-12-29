// tudo o que se lê, se usa ou com quem se fala responde ao ↑? tenta em vários momentos da história
import {novo} from './jogador.mjs';
const ESTADOS={
 comeco:j=>{},
 fogo:j=>{j.p.busca=true;j.encheFogos()},
 meio:j=>{for(const k of['busca','gaveta','chifre','cola','penas'])j.p[k]=true;j.encheFogos();for(const k of['ursa','boi','rei','cobra'])j.vencidas.add(k)},
 quase:j=>{for(const k of['busca','gaveta','chifre','cola','rojao','bomba','penas','cabaca','guizo','candeeiro','riscada'])j.p[k]=true;j.encheFogos();for(const k in j.CHEFES)if(!['caudal','medo'].includes(k))j.vencidas.add(k);for(const k of['carranca1','carranca2','carranca3'])j.peguei.add(k)},
 final1:j=>{ESTADOS.quase(j);j.feitos.add('final1')},
 final2:j=>{ESTADOS.quase(j);j.vencidas.add('caudal').add('medo');j.feitos.add('final1').add('cantiga').add('entrou').add('final2')},
};
const base=novo();base.comeca('s');const N=base.coisas.length;let ruins=[],nunca=[],conta={};
for(let i=0;i<N;i++){let achou=0,seq=[];
 for(const e in ESTADOS){const j=novo();j.comeca('s');ESTADOS[e](j);const c=j.coisas[i];j.vai(c.sala,Math.max(20,Math.min(j.SALA[c.sala].w*16-20,(c.x-j.SALA[c.sala].x*16))),c.y-j.SALA[c.sala].y*16);j.bichosFora=1;
  if(c.so&&!c.so())continue;if(j.fera&&!j.emPaz(j.CHEFE_DA[c.sala]?.id||j.CHEFE_DA[c.sala])){seq.push(e+':chefe vivo');continue}
  j.anda(3);j.bichosFora=1;if(c.perto)c.x=c.perto()??c.x;j.p.x=c.x-5;j.p.y=c.y-20;j.p.vx=j.p.vy=0;const q=j.perto();if(q!==c){seq.push(e+': outro no lugar ('+(q?q.k+(q.quem||''):'nada')+')');continue}
  const d0=j.diario.length;j.aperta('u');if(j.diario.length<=d0&&j.estado==='jogo'&&!j.p.rest){seq.push(e+': mudo');continue}
  let n=0;while(j.estado==='fala'&&n++<60){if(j.conv?.opcoes){j.conv.opcoes.length&&0}j.anda(1);j.aperta('u')}
  if(j.estado==='fala'){seq.push(e+': não sai da conversa');continue}
  achou++;conta[e]=(conta[e]||0)+1}
 const c=base.coisas[i],nome=`${c.k}${c.quem?' '+c.quem+c.vez:''} ${c.sala} x${Math.round((c.x-base.SALA[c.sala].x*16)/16)}`;
 if(!achou)(seq.length?ruins:nunca).push(nome+(seq.length?' → '+[...new Set(seq)].join(', '):''));else if(seq.some(s=>/mudo|não sai/.test(s)))ruins.push(nome+' → '+seq.filter(s=>/mudo|não sai/.test(s)).join(', '))}
console.log(N,'coisas',JSON.stringify(conta));console.log('COM PROBLEMA',ruins.length+'\n '+ruins.join('\n '));console.log('NÃO APARECE NESSES MOMENTOS',nunca.length+'\n '+nunca.join('\n '));process.exit(0);
