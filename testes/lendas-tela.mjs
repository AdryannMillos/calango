// as assombrações na tela, em tempo real e com as teclas de verdade, entrando pelos atalhos da oficina. lendas-tela.mjs 1|2
import {jogo} from './base.mjs';
const parte=process.argv[2]||'1',n=await jogo({w:1100,h:760,arq:'oficina.html',salas:['s']}),J=c=>n.js(c),L=[],diz=(a,ok,x='')=>L.push((ok?'ok   ':'FALHA')+' '+a+(x!==''?' → '+x:''));
const ate=async(c,t=9000)=>{const i=Date.now();while(Date.now()-i<t){if(await J(c).catch(()=>0))return true;await n.espera(40)}return false};
const tecla=(code,tipo='down')=>J(`dispatchEvent(new KeyboardEvent('key${tipo}',{code:'${code}',key:'${code}',bubbles:true}));1`),bate=async c=>{await tecla(c);await n.espera(60);await tecla(c,'up')};
const vai=async(sel,sala)=>{await J(`document.querySelector('${sel}').click();1`);return ate(`estado==='jogo'&&cur.id==='${sala}'&&!!cena[cur.id]&&escuro<.1`,14000)};
// quadro comprido que se sente: conta desde o atalho até a assombração aparecer inteira
await J(`window.zz_l=[];{let u=performance.now();const f=()=>{const a=performance.now();if(a-u>90)zz_l.push(Math.round(a-u));u=a;requestAnimationFrame(f)};requestAnimationFrame(f)}1`);
const zera=()=>J('zz_l.length=0;1'),longos=()=>J("zz_l.join(' ')||'nenhum'");
const passa=async()=>{for(let i=0;i<24&&await J("estado==='fala'&&!conv.escolhe&&($('opcoes').hidden||!$('opcoes').querySelector('button'))");i++){await bate('ArrowUp');await n.espera(150)}};
if(parte==='1'){
 await vai('[data-visita="papafigo"]','e1');await n.espera(300);await zera();const veio=await ate('!!lenda.velho',14000);await tecla('ArrowDown');const hp=await J('p.hp');await n.espera(1500);const cx=await J('lenda.caixa');
 diz('o velho vem, e a tecla para baixo fecha a caixa',veio&&cx>=1,cx);const foi=await ate("feitos.has('papafigo')",26000);await tecla('ArrowDown','up');diz('ele passa e não acha ninguém',foi&&await J('p.hp')===hp,await J("$('msg').textContent"));diz('   quadros compridos enquanto ele aparece',true,await longos());
 await vai('[data-visita="moca"]','e2');await tecla('ArrowRight');const perto=await ate("perto()?.quem==='moca'",5000);await tecla('ArrowRight','up');await n.espera(200);await bate('ArrowUp');await n.espera(500);await n.foto('lt-moca.jpg');
 await passa();const op=await J("[...$('opcoes').querySelectorAll('button')].map(b=>b.innerText.replace(/\\s+/g,' ')).join(' | ')");diz('a moça pede fogo, com as duas escolhas',perto&&/Dar fogo.*Negar/.test(op),op);
 await J("[...$('opcoes').querySelectorAll('button')].find(b=>b.innerText.includes('Dar fogo')).click();1");await n.espera(300);await passa();diz('e o lampião acende',await J("feitos.has('lampiao')&&estado==='jogo'"),await J("$('msg').textContent"));
 await vai('[data-visita="botija"]','e9');const son=await ate("feitos.has('sonho')",9000);diz('deitado no Alambique, ele sonha',son);await n.foto('lt-sonho.jpg');
 await J("(()=>{const r=SALA.e1;cur=r;p.rest=false;p.x=(r.x+COVA_X)*T-5;p.y=r.y*T+r.chao[COVA_X*T|0]-20;p.vx=p.vy=0;p.safe={x:p.x,y:p.y};entraSala(r,true);bichos=[];return 1})()");await ate("estado==='jogo'&&!!cena.e1");await n.espera(400);const m=await J('p.money');await bate('ArrowUp');await n.espera(1800);await n.foto('lt-cova.jpg');diz('no pé da cruz, cava e acha o ouro',await J("feitos.has('botija')"),await J('p.money+moedas.length')-m);
}else{
 await vai('[data-visita="emparedada"]','e6');await J("(()=>{const r=SALA.e6;bichos=[];p.x=(r.x+7.4)*T-5;p.y=(r.y+14)*T-20;p.vx=p.vy=0;p.face=-1;p.safe={x:p.x,y:p.y};return 1})()");await n.espera(300);for(let i=0;i<3;i++){await bate('KeyX');await n.espera(620)}
 const abriu=await J("feitos.has('emparedada')"),fala=await ate("estado==='fala'",6000);await n.espera(400);await n.foto('lt-emparedada.jpg');await passa();diz('três golpes abrem a parede, e a moça fala',abriu&&fala&&await J("estado==='jogo'"));
 await vai('[data-visita="cor"]','e5');await J("for(const e of [...bichos])if(e.t!=='cor')e.vivo=false;1");await tecla('ArrowRight');await ate("(()=>{const c=bichos.find(e=>e.t==='cor');return c&&c.x+13-p.x-5<40})()",9000);await tecla('ArrowRight','up');await bate('KeyX');await n.espera(700);diz('bater antes desmancha a cobra em tostão',await J('matou.cor>0'),await J('p.money+moedas.length'));
 for(const[id,t]of[['perna','ArrowRight'],['quibungo','ArrowLeft']]){const s=await J(`PORTA.${id}.sala`);await vai(`[data-chefe="${id}"]`,s);await n.espera(400);await zera();await tecla(t);const ok=await ate(`fera?.id==='${id}'&&lutando()`,12000);await tecla(t,'up');await n.espera(2500);await n.foto('lt-'+id+'.jpg');diz('atalho leva até '+id+', e a luta começa',ok,await J("fera?fera.id+' '+fera.modo:'-'"));diz('   quadros compridos enquanto aparece',true,await longos())}
}
console.log(L.join('\n'));if(n.logs.length)console.log('AVISO DA PÁGINA: '+n.logs.join('\n').slice(0,900));await n.fecha();process.exit(0);
