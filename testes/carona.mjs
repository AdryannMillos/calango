// fotos da viagem de caminhão: carona.mjs saida de para [passos...]   (tela de computador; FONE=1 em pé, FONE=2 deitado)
import {jogo,FOTOS} from './base.mjs';import {writeFileSync} from 'node:fs';import path from 'node:path';
const[,,saida,de,para,...ps]=process.argv,fone=+process.env.FONE||0;
const n=await jogo({w:fone===1?390:fone===2?844:1280,h:fone===1?844:fone===2?390:760,movel:!!fone,dpr:fone?2:1,arq:process.env.ARQ||'jogo.html',salas:[de]});
await n.js(`comeca(1);zera();if(filme)fechaFolheto();p.rest=false;for(const k in PARADAS)pontos.add(k);entraSala(SALA['${de}'],true);estado='jogo';escuro=0;p.garras=true;window.zz_laco=laco;1`);
// anda a viagem passo a passo, sem o relógio
await n.js(`naVista=false;vaiDeCarona('${para}');window.zz_t0=performance.now();window.zz_tempos=[];1`);
const l=(ps.length?ps:[60,130,200,270]).map(Number);let feito=0,i=0;
for(const q of l){
 const r=await n.js(`(async()=>{for(let i=${feito};i<${q}&&carona;i++){const a=performance.now();andaCarona();const b=performance.now();if(carona?.aberta)desenhaViagem();zz_tempos.push([b-a,performance.now()-b]);limpaToques();if(i%4===0)await new Promise(r=>setTimeout(r,4))}if(!carona)return 'chegou em '+cur.id+' '+estado+' x='+(p.x/16-cur.x).toFixed(1);const c=carona;return 'n='+c.n+' x='+c.x.toFixed(0)+' v='+c.v.toFixed(1)+' chega='+c.chega.toFixed(0)+' parou='+(c.parou||0)+' sai='+c.sai+' pronta='+!!cena[c.para]})()`);
 console.log(q,r);feito=q;await n.espera(+process.env.PAUSA||700);await n.foto(path.join(FOTOS,saida+'-'+(++i)+'.jpg')).catch(e=>console.log('foto',e.message));
}
console.log(await n.js(`(()=>{const a=zz_tempos.map(q=>q[0]),b=zz_tempos.filter(q=>q[1]>.02).map(q=>q[1]).sort((x,y)=>x-y);return 'preparo: maior passo '+Math.max(...a).toFixed(1)+' ms; desenho: meio '+(b[b.length>>1]||0).toFixed(1)+' ms, pior '+(b[b.length-1]||0).toFixed(1)+' ms'})()`));
if(n.logs.length)console.log(n.logs.join('\n').slice(0,900));await n.fecha();process.exit(0);
