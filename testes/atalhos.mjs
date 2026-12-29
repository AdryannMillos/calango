// página da oficina: atalhos de região, de chefe e de folheto, vitrola, álbum e a volta para a partida. atalhos.mjs parte(1|2|3|4)
import {jogo} from './base.mjs';
const parte=process.argv[2]||'1',n=await jogo({w:1280,h:900,arq:'oficina.html',salas:['s']}),linhas=[],diz=(ok,t)=>linhas.push((ok?'ok    ':'FALHA ')+t),J=async c=>JSON.parse(await n.js(`JSON.stringify(${c})`));
const espera=async(c,ms=12000)=>{for(let i=0;i<ms/60;i++){if(await n.js(c))return true;await n.espera(60)}return false},clica=s=>n.js(`document.querySelector(${JSON.stringify(s)}).click();1`);
// quem abre a oficina sem nunca ter jogado passeia e não deixa partida nenhuma guardada
if(parte==='4'){
 await clica('[data-vai="a4"]');const foi=await espera(`estado==='jogo'&&cur.id==='a4'`);await n.espera(6500);
 diz(foi&&await n.js(`localStorage.getItem('calango-partida')===null`),'passeio sem partida não guarda nada (sala '+await n.js('cur.id')+')');
 await clica('#treino button');await espera(`estado==='jogo'&&!treino`);diz(await n.js(`cur.id==='s'&&p.money===0`),'e a volta é para o começo');
 console.log(linhas.join('\n'));console.log(n.logs.join('\n').slice(0,900)||'sem avisos');await n.fecha();process.exit(0);
}
// uma partida de verdade para comparar depois
await n.js(`comeca(1);p.money=137;feitos.add('abertura');p.cola=true;peguei.add('cola');vencidas.add('boi');cp=redes.findIndex(r=>r.sala==='f');acordaNa('f');1`);await espera(`estado==='jogo'&&!!cena[cur.id]`);await n.espera(300);
const antes=await J(`(guardaJogo(),{g:localStorage.getItem('calango-partida')})`);
if(parte==='1'||parte==='2'){
 const ids=['ursa','boi','tatu','rei','aranha','cobra','onca','cabra','bibi','coronel','boitata','perna','quibungo','rasga','mamu','fulo','caudal','medo'];
 for(const id of parte==='1'?ids.slice(0,9):ids.slice(9)){
  await clica(`[data-chefe="${id}"]`);await n.espera(150);await espera(`estado==='jogo'&&!!cena[cur.id]`);
  const a=await J(`{sala:cur.id,x:Math.round(p.x+5-cur.x*T),vida:p.hp+'/'+p.max,fio:p.afio,cp:redes[cp].nome,msg:$('msg').textContent.slice(0,40),pes:p.y+p.h-cur.y*T}`);
  const lado=await n.js(`PORTA['${id}'].lado`);await n.js(`teclas.${lado>0?'r':'l'}=1;1`);const ok=await espera(`estado==='cena'||lutando()`,9000);await n.js('for(const k in teclas)teclas[k]=0;1');
  diz(ok,id+' '+JSON.stringify(a)+' → '+await n.js(`fera?fera.id+' '+fera.modo:'-'`));await espera(`estado!=='cena'`,9000);
 }
}
if(parte==='3'){
 for(const[s,r]of[['s','vila'],['a4','serra'],['g','gruta'],['c','furna'],['k3','caatinga'],['u2','acude'],['e2','engenho'],['b3','brejo'],['w1','olho']]){
  await clica(`[data-vai="${s}"]`);await n.espera(150);const ok=await espera(`cur.id==='${s}'&&cur.regiao==='${r}'&&!!cena[cur.id]&&estado==='jogo'&&p.rest`);diz(ok,'região '+r+' '+await n.js(`$('msg').textContent`));await n.espera(350);if(s==='e2'||s==='b3')await n.foto('at-'+s+'.jpg');
 }
 for(const[v,s]of[['papafigo','e1'],['moca','e2'],['emparedada','e6'],['cor','e5'],['botija','e9'],['vila','s'],['rotulos','a4']]){await clica(`[data-visita="${v}"]`);await n.espera(150);const ok=await espera(`cur.id==='${s}'&&!!cena[cur.id]&&estado==='jogo'`);diz(ok,'visita '+v+' '+await n.js(`$('msg').textContent`));if(v==='vila')diz(await n.js(`chegados.size===CAUDAS&&Object.keys(A_PE).every(voltouAPe)`),'com todo mundo em casa');if(v==='rotulos')diz(await n.js(`p.rest&&achados.size===Object.keys(ROTULOS).length&&abertos.size===Object.keys(CANTOS).length&&(abreCaderno('caixa'),document.querySelectorAll('#folha button').length>=Object.keys(ROTULOS).length)&&(fechaCaderno(),true)`),'deitado, com todos os rótulos na mão');await n.espera(200)}
 for(const f of['abertura','final1','final2']){await clica(`[data-filme="${f}"]`);const ok=await espera(`!!filme&&filme.id==='${f}'`);await n.espera(500);diz(ok,'folheto '+f);await n.js(`fechaFolheto();1`);await n.espera(200)}
 diz(await n.js(`estado==='jogo'`),'depois dos folhetos o jogo continua');
 await n.js(`scrollTo(0,document.querySelector('#vitrola').offsetTop);1`);await n.espera(400);
 for(const m of['serra','coronel','abertura']){await clica(`[data-tema="${m}"]`);const ok=await espera(`BANDA.musica.id==='${m}'&&BANDA.musica.pronto()&&$('tocando').textContent.startsWith('Tocando')`);diz(ok,'vitrola '+m+': '+await n.js(`$('tocando').textContent+' '+BANDA.cx?.state+' marcados '+document.querySelectorAll('[data-tema][aria-pressed=true]').length+' jogo à vista '+naVista`))}
 await clica('[data-tema="abertura"]');await n.espera(300);diz(await n.js(`!disco&&!$('tocando').textContent&&!document.querySelector('[data-tema][aria-pressed=true]')`),'mesmo botão para a música');
 await clica('[data-tema="vila"]');await n.espera(200);await n.js(`scrollTo(0,0);1`);await n.espera(500);await n.js(`dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowRight',bubbles:true}));document.dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowRight',bubbles:true}));1`);await n.espera(200);diz(await n.js(`!disco`),'mexer no jogo para a vitrola');
 await n.js(`dispatchEvent(new KeyboardEvent('keyup',{code:'ArrowRight'}));for(const k in teclas)teclas[k]=0;1`);
}
const meio=await J(`({g:localStorage.getItem('calango-partida'),t:!!treino,v:!$('treino').hidden,d:p.money})`);
const dif=(a,b)=>{a=JSON.parse(a);b=JSON.parse(b);return Object.keys({...a,...b}).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(k=>k+' '+JSON.stringify(a[k])+' → '+JSON.stringify(b[k])).join('; ').slice(0,400)};const semT=g=>g.replace(/"jogado":\d+/,'');diz(semT(meio.g)===semT(antes.g),'a partida guardada não mudou durante o passeio mudou: '+dif(antes.g,meio.g));diz(meio.t&&meio.v,'aviso de passeio à vista');
await clica('#volta');await n.espera(200);await espera(`!treino&&estado==='jogo'&&!!cena[cur.id]`);
const d=await J(`({sala:cur.id,money:p.money,max:p.max,pod:Object.keys(PODERES).filter(k=>p[k]),venc:[...vencidas],aviso:$('treino').hidden,msg:$('msg').textContent})`);
diz(d.sala==='f'&&d.money===137&&d.max===5&&d.pod.join()==='cola'&&d.venc.join()==='boi'&&d.aviso,'voltou para a partida '+JSON.stringify(d));
diz(await n.js(`localStorage.getItem('calango-partida').replace(/"jogado":\\d+/,'')===${JSON.stringify(semT(antes.g))}`),'guardado igual ao de antes');
console.log(linhas.join('\n'));console.log(n.logs.join('\n').slice(0,900)||'sem avisos');await n.fecha();process.exit(0);
