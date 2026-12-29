// joga a página pronta (fechada, do jeito que vai para o ar), só por cliques, teclas e toques: final8.mjs arquivo computador|celular
import {abre} from './nav.mjs';import {createServer} from 'node:http';import {readFileSync} from 'node:fs';
const[,,arq,modo]=process.argv,movel=modo==='celular',of=arq.includes('oficina')||arq.includes('p4'),t0=Date.now(),L=[];const diz=(q,ok,x='')=>L.push((ok?'ok   ':'FALHA')+' '+q+(x!==''?' → '+String(x).slice(0,150):''));
const serv=createServer((q,r)=>{r.setHeader('content-type','text/html; charset=utf-8');if(process.env.CAIXOTE)r.setHeader('content-security-policy',"sandbox allow-scripts allow-popups allow-modals; default-src 'self' blob: data:; script-src 'unsafe-inline' blob:; worker-src blob:; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src data: blob:; connect-src 'none'");r.end(readFileSync(arq))});await new Promise(k=>serv.listen(0,'127.0.0.1',k));const url=process.env.NOAR||'http://127.0.0.1:'+serv.address().port+'/';
const n=await abre(movel?{w:390,h:760,dpr:2,movel:true}:{w:1366,h:720}),pede=[];n.ouve.set('Network.requestWillBeSent',q=>{if(!/^(data|blob):|^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(q.request.url)&&!q.request.url.startsWith(url))pede.push(q.request.url)});await n.cmd('Network.enable');
await n.cmd('Page.addScriptToEvaluateOnNewDocument',{source:"window.__ac=[];{const A=window.AudioContext;window.AudioContext=class extends A{constructor(...a){super(...a);window.__ac.push(this)}}}"});
const D="document.",id=q=>`document.getElementById('${q}')`,vis=q=>n.js(`(()=>{const e=${id(q)};return!!e&&!e.hidden&&getComputedStyle(e).display!=='none'})()`);
const ate=async(f,ms=6000)=>{const t=Date.now();while(Date.now()-t<ms){if(await f().catch(()=>false))return true;await n.espera(60)}return false};
const pronta=()=>ate(()=>n.js(`!!${id('jogar')}&&!${id('abre')}.hidden&&!${id('jogar')}.disabled`),25000);
const meio=s=>n.js(`(()=>{const e=document.querySelector('${s}');e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()`);
const desce=async s=>{const[x,y]=await meio(s);if(movel)await n.cmd('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});else await n.cmd('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});return[x,y]},
 sobe=async([x,y])=>{if(movel)await n.cmd('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});else await n.cmd('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1})},
 toca=async(s,ms=60)=>{const q=await desce(s);await n.espera(ms);await sobe(q)};
const VK={ArrowRight:39,ArrowUp:38,ArrowDown:40,ArrowLeft:37,KeyM:77,KeyI:73,KeyX:88,Space:32,Escape:27,Enter:13},
 baixa=(c,rep)=>n.cmd('Input.dispatchKeyEvent',{type:'keyDown',code:c,key:c,windowsVirtualKeyCode:VK[c],autoRepeat:!!rep}),solta=c=>n.cmd('Input.dispatchKeyEvent',{type:'keyUp',code:c,key:c,windowsVirtualKeyCode:VK[c]}),tecla=async(c,ms=60)=>{await baixa(c);await n.espera(ms);await solta(c)};
// direção: segura até acontecer uma coisa (ou desistir)
const anda=async(lado,f,ms)=>{let q;if(movel)q=await desce(`[data-k=${lado}]`);else await baixa(lado==='l'?'ArrowLeft':'ArrowRight');const ok=await ate(async()=>{if(!movel)await baixa(lado==='l'?'ArrowLeft':'ArrowRight',true);return f()},ms);if(movel)await sobe(q);else await solta(lado==='l'?'ArrowLeft':'ArrowRight');return ok};
const fala=()=>n.js(`${id('fala')}.classList.contains('on')`),dica=()=>n.js(`${id('hint')}.textContent`),cima=()=>movel?toca('[data-k=u]'):tecla('ArrowUp');
await n.vai(url,100);diz('capa abre',await pronta(),((Date.now()-t0)/1000).toFixed(1)+' s');
await toca('#jogar');diz('a abertura começa',await ate(()=>vis('folheto')));await n.espera(2600);
diz('o som está ligado',await n.js("__ac.length>0&&__ac.some(a=>a.state==='running'&&a.currentTime>.5)"),await n.js("__ac.map(a=>a.state+' '+a.currentTime.toFixed(1)).join(', ')"));
diz('estrofe na tela',(await n.js(`${id('estrofe')}.textContent.trim().length`))>0,await n.js(`${id('estrofe')}.textContent`));await n.foto('f8-filme-'+modo+(of?'-of':'-jg')+'.jpg');
if(movel){await toca('#folheto');await n.espera(500);await toca('#pula')}else{await tecla('Enter');await n.espera(500);await tecla('Escape')}
diz('pular fecha a abertura',await ate(async()=>!await vis('folheto')));await n.espera(900);
diz('chega perto do sapo',await anda('r',async()=>/conversar/i.test(await dica()),4000)||await anda('l',async()=>/conversar/i.test(await dica()),4000),await dica());
await n.espera(200);let voltas=0;while(!/conversar/i.test(await dica())&&voltas++<4)await anda(voltas&1?'l':'r',async()=>/conversar/i.test(await dica()),1500);const naHora=await dica();await cima();diz('conversa com o sapo',await ate(fala),(await n.js(`${id('texto')}.textContent`))+(voltas?' (passou do ponto e voltou '+voltas+'x)':'')+' · dica na hora: '+naHora);
for(let i=0;i<16&&await fala();i++){await cima();await n.espera(260)}diz('conversa termina',!await fala());await n.espera(300);
// o mapa: um toque abre, outro fecha, e segurar não pisca
const cad=()=>vis('caderno'),conta=async ms=>{let v=await cad(),k=0;const t=Date.now();while(Date.now()-t<ms){if(!movel)await baixa('KeyM',true);const q=await cad();if(q!==v){k++;v=q}await n.espera(25)}return k};
if(movel){await toca('[data-k=mapa]');diz('mapa abre',await ate(cad));await n.espera(500);await n.foto('f8-mapa-'+modo+(of?'-of':'-jg')+'.jpg');await toca('#fechar');diz('mapa fecha',await ate(async()=>!await cad()));
 await n.espera(300);const antes=await cad(),q=await desce('[data-k=mapa]');const k=await conta(1500);await sobe(q);const dep=await cad();diz('segurar o botão do mapa não pisca',k+(antes!==dep?0:0)<=1&&dep!==antes,`mudou ${k||(antes!==dep?1:0)} vez`);await toca('#fechar')}
else{await tecla('KeyM');diz('mapa abre',await ate(cad));await n.espera(500);await n.foto('f8-mapa-'+modo+(of?'-of':'-jg')+'.jpg');await tecla('KeyM');diz('mapa fecha',await ate(async()=>!await cad()));
 await n.espera(300);const antes=await cad();await baixa('KeyM');const k=await conta(1500);await solta('KeyM');const dep=await cad();diz('segurar o botão do mapa não pisca',k<=1&&dep!==antes,`mudou ${k||(antes!==dep?1:0)} vez`);await tecla('KeyM')}
await ate(async()=>!await cad());await n.foto('f8-jogo-'+modo+(of?'-of':'-jg')+'.jpg');
// volta depois: a página lembra onde parou
await n.js("window.dispatchEvent(new Event('pagehide'));1");await n.vai(url,100);await pronta();diz('ao voltar, dá para continuar',/continuar/i.test(await n.js(`${id('jogar')}.textContent`))&&await vis('denovo'),await n.js(`${id('jogar')}.textContent+' / '+${id('denovo')}.textContent`));
if(of){
 for(const[c,nome]of[['ursa','La Ursa'],['coronel','Coronel Teiú'],['fulo','Comadre Fulozinha']]){await toca(`[data-chefe=${c}]`);diz('atalho '+nome+': aviso de passeio',await ate(()=>vis('treino'),9000));await n.espera(c==='ursa'?900:3600);
  const luta=()=>n.js(`${id('chefe')}.classList.contains('on')&&${id('nomechefe')}.textContent.trim()==='${nome}'`);diz(nome+': a luta começa',await anda('r',luta,3500)||await anda('l',luta,6000),await n.js(`${id('nomechefe')}.textContent`))}
 await toca('[data-vai=b3]');await n.espera(2500);await n.foto('f8-brejo-'+modo+'.jpg');diz('atalho de região',await vis('treino'));await toca('#volta');diz('volta para a minha partida',await ate(async()=>!await vis('treino')));
 await toca('[data-tema=caudal]');await n.espera(700);diz('música na oficina',/caudal/i.test(await n.js(`${id('tocando')}.textContent`)),await n.js(`${id('tocando')}.textContent`));await toca('[data-tema=caudal]')}
diz('só pede as letras, nada mais',!pede.length,pede.slice(0,4).join(' '));diz('nada sobra para o lado',await n.js("document.scrollingElement.scrollWidth<=innerWidth"));diz('sem erros',!n.logs.length,n.logs.join(' | ').slice(0,300));
console.log('['+arq.split(/[\\/]/).pop()+' '+modo+'] '+((Date.now()-t0)/1000).toFixed(0)+' s\n'+L.join('\n'));await n.fecha();serv.close();process.exit(0);
