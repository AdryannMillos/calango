// tudo que segura ou fecha caminho e some depois (parede rachada, assoalho podre, porteira, porta de candeia) está desenhado? pintado.mjs [1/3] [sala …]
import {jogo} from './base.mjs';
import {regras} from './regras.mjs';
const resto=process.argv.slice(2),fatia=/^\d+\/\d+$/.test(resto[0])?resto.shift().split('/').map(Number):[1,1],so=resto,salas=regras(`return()=>salas.filter(r=>r.obs.length||r.tambores.length||r.soltas.length).map(r=>r.id)`)()().filter((id,i)=>(!so.length||so.includes(id))&&i%fatia[1]===fatia[0]-1);
const n=await jogo({w:900,h:600,arq:process.env.ARQ||'jogo.html',salas:[]});let ruim=0;
const r=await n.js(`(async()=>{const zz_o=[];for(const id of ${JSON.stringify(salas)}){for(let k=0;k<500&&!cena[id];k++){apressa(id);await new Promise(f=>setTimeout(f,40))}const r=SALA[id],k=cena[id];if(!k){zz_o.push([id,'não pintou']);continue}
 for(const o of r.obs)if(o.id!=='carrancas'&&!(k.taipas||[]).some(t=>t.id===o.id&&t.p))zz_o.push([id,r.nome+': '+o.k+' '+o.id+' em '+o.x+','+o.y+' segura mas não aparece']);
 for(const o of r.tambores)if(!k.vivas?.zabumba?.[o.n])zz_o.push([id,r.nome+': zabumba sem desenho']);
 for(const o of r.soltas)if(!k.vivas?.laje?.[o.n]&&!k.vivas?.solta?.[o.n])zz_o.push([id,r.nome+': laje solta sem desenho ('+Object.keys(k.vivas||{}).join(' ')+')'])}return zz_o})()`);
for(const[id,t]of r){ruim++;console.log('FALHA',id,t)}console.log(`${ruim?'FALHA':'ok   '} ${salas.length} salas com peças que somem, ${ruim} sem desenho`);await n.fecha();process.exit(ruim?1:0);
