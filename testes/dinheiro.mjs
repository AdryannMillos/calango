// quanto dinheiro o jogo põe na mão do calango, região por região, contra tudo o que ele tem para comprar. dinheiro.mjs
// conta uma passada só: o que está à vista, os cofrinhos, cada bicho uma vez (eles só voltam quando ele deita na rede), cada chefe e o que o povo dá de presente
import {readFileSync} from 'node:fs';
import {regras} from './regras.mjs';
const r=regras(`return()=>{const R={};for(const k in REGIOES)R[k]={salas:0,chao:0,cofre:0,bicho:0,chefe:0};
 for(const r of salas)R[r.regiao].salas++;
 for(const o of listaOuro())R[SALA[o.sala].regiao].chao+=VALE_OURO;
 for(const c of cofres)R[SALA[c.sala].regiao].cofre+=c.n;
 for(const k in CHEFES)R[SALA[CHEFES[k].sala].regiao].chefe+=CHEFES[k].tostoes;
 for(const r of salas){cur=r;p=novoCalango();derrotados.clear();poeBichos();for(const b of bichos)R[r.regiao].bicho+=b.n}
 return{R,feira:Object.values(VENDAS).map(v=>[v.nome,v.preco]),folhas:Object.values(SAPO).reduce((a,s)=>a+s[2],0),sinetas:(Object.keys(PARADAS).length-1)*8}}`)()();
const c=['chao','cofre','bicho','chefe'],soma=q=>c.reduce((a,k)=>a+q[k],0),t={salas:0,chao:0,cofre:0,bicho:0,chefe:0},linha=(k,q)=>console.log(k.padEnd(10)+String(q.salas).padStart(5)+c.map(x=>String(q[x]).padStart(10)).join('')+String(soma(q)).padStart(7));
console.log('região'.padEnd(10)+'salas   no chão cofrinhos    bichos    chefes   soma');for(const[k,q]of Object.entries(r.R)){linha(k,q);for(const x in t)t[x]+=q[x]}linha('TUDO',t);
// os preços que moram nas conversas são lidos do próprio texto do jogo
const g=readFileSync(new URL('../fonte/13h-gente.js',import.meta.url),'utf8'),n=s=>s.split(/[,:]/).reduce((a,v)=>a+ +v,0),acha=(re,o)=>{const m=[...g.matchAll(re)];if(!m.length)throw'mudou o lugar do preço: '+o;return m.reduce((a,q)=>a+n(q[1]),0)};
// o que o povo dá de presente, lido das conversas, mais o ouro das assombrações
const PRESENTE=['13h-gente.js','13h3-a-pe.js','13j-folia.js','13m-lendas.js'].reduce((a,f)=>{const t=readFileSync(new URL('../fonte/'+f,import.meta.url),'utf8');return a+[...t.matchAll(/\bdinheiro\((\d+)\)/g),...f==='13m-lendas.js'?t.matchAll(/i<(\d+);i\+\+\)moedas\.push/g):[]].reduce((s,m)=>s+ +m[1],0)},0);
const gasta={feira:r.feira.reduce((a,q)=>a+q[1],0),amolar:acha(/preco=praEle\(\[([\d,]+)\]\[k\]\)/g,'amolar'),folhas:r.folhas,sinetas:r.sinetas,carimbos:acha(/'Carimbo de [^']*','[^']*',(\d+)\]/g,'carimbos'),rotulos:acha(/=>\[k,\[([\d,]+)\]\[i\]\]/g,'rótulos'),raposa:acha(/p:(\d{3}),leva/g,'raposa')+acha(/p:(\d+),leva\(\)\{ganha/g,'fiado'),bilro:acha(/p:k==='bilro1'\?(\d+:\d+)/g,'bilro')},G=Object.values(gasta).reduce((a,v)=>a+v,0),k=(soma(t)+PRESENTE)/G;console.log('de presente: '+PRESENTE);
console.log('\nna Feira: '+r.feira.map(q=>q.join(' ')).join(' · '));console.log('para comprar: '+Object.entries(gasta).map(q=>q.join(' ')).join(' · ')+'  = '+G);
console.log((k>=1.2&&k<=1.8?'ok   ':'RUIM ')+'uma passada pelo jogo dá '+k.toFixed(2)+' vez o que há para comprar (bom entre 1,2 e 1,8)');process.exit(0);
