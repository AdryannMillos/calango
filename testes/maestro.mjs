// o maestro no navegador de verdade: que tema toca em cada situação e quanto som sai mesmo
import {jogo} from './base.mjs';
const movel=process.argv.includes('--movel');
const n=await jogo({w:movel?844:1000,h:movel?390:640,movel,arq:process.env.ARQ||'jogo.html'});
const est=()=>n.js(`(async()=>{const cx=BANDA.cx;if(!cx)return{som:'sem contexto'};
 return{estado:cx.state,sr:cx.sampleRate,t:+cx.currentTime.toFixed(1),tema:BANDA.musica.id,nivel:BANDA.musica.nivel,pronto:BANDA.musica.pronto(),viola:BANDA.viola.id,vv:+BANDA.viola.vol.toFixed(2),vol:+BANDA.musica.vol.toFixed(2),mem:(BANDA.memoria()/1e6).toFixed(1)+'MB',sala:cur.id,est:estado}})()`);
// ouvido: intercepta o compressor final
await n.js(`(()=>{const o=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){if(d instanceof AudioDestinationNode&&!window.ANA){window.ANA=d.context.createAnalyser();ANA.fftSize=32768;o.call(this,ANA)}return o.call(this,d,...a)};window.OUVIDO=()=>{if(!window.ANA)return null;const b=new Float32Array(ANA.fftSize);ANA.getFloatTimeDomainData(b);let s=0,k=0;for(const v of b){s+=v*v;k=Math.max(k,Math.abs(v))}return{db:+(10*Math.log10(s/b.length+1e-12)).toFixed(1),pico:+k.toFixed(2)}};return 1})()`);
const diz=async r=>{const e=await est(),f=await n.js('window.OUVIDO?OUVIDO():null');console.log(r.padEnd(26),JSON.stringify(e),f?`som ${f.db} dB pico ${f.pico}`:'')};
await diz('antes de tocar em nada');
await n.tecla('KeyQ');await n.tecla('KeyQ','keyUp');await n.espera(2500);await diz('capa, depois de uma tecla');
await n.js("comeca(1);1");await n.espera(2500);await diz('começou, sapo perto');
const vai=async(id,x,ms=2600)=>{await n.js(`(()=>{while(estado==='fala'){if(conv.escolhe)escolhe(conv.opcoes.length-1);else avancaFala()}fixas.clear();const r=SALA['${id}'];p.rest=false;p.x=(r.x+${x})*T;p.y=r.y*T+r.chao[Math.round(${x}*T)]-p.h;p.vx=p.vy=0;p.inv=9999;entraSala(r);return 1})()`);for(let i=0;i<200;i++){if(await n.js(`!!cena['${id}']&&estado!=='espera'`))break;await n.espera(100)}await n.espera(ms)};
const parte=process.argv.find(a=>/^\d$/.test(a));if(!movel&&parte!=='2'){
await vai('l1',20);await diz('l1 vizinha do sapo');await vai('l2',12);await diz('l2 cheia');await vai('p3',10,3500);await diz('p3 calada');
}
if(!movel&&parte!=='1'){await vai('o',4);await diz('o antes do boi');await n.js(`(()=>{const d=CHEFES.boi,a=d.arena;p.x=a.meio+40;return 1})()`);await n.espera(1500);await diz('boi acordando');await n.espera(3500);await diz('boi lutando');
await n.js('fera.dois=true;1');await n.espera(2500);await diz('boi bravo');await n.js('estado="jogo";fera.hp=1;acertaFera(80);1');await n.espera(1500);await diz('boi venceu');await n.espera(6500);await diz('boi em paz');
await n.js("abreCaderno('mapa');1");await n.espera(900);await diz('caderno aberto');await n.js('fechaCaderno();1');
await n.js("$('calado').click();1");await n.espera(700);await diz('som tirado');await n.js("$('calado').click();1");await n.espera(700);await diz('som ligado');
await vai('w3',6);await diz('w3 fundo');
}
if(movel){await vai('l2',12);await diz('l2 cheia');await vai('b2',10);await diz('b2')}
console.log(n.logs.join('\n').slice(0,1500)||'sem avisos');await n.fecha();process.exit(0);
