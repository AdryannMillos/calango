// o menu da capa com o que a pessoa usa de verdade: menu.mjs teclas|mouse|toque|controle
import {jogo} from './base.mjs';import {readFileSync} from 'node:fs';
const FALSO=(0,eval)('`'+readFileSync(new URL('./controle.mjs',import.meta.url),'utf8').split('export const FALSO=`')[1].split('`;')[0]+'`');
const parte=process.argv[2]||'teclas',L=[],diz=(q,ok,x='')=>{const l=(ok?'ok   ':'FALHA')+' '+q+(x!==''?' → '+String(x).slice(0,170):'');L.push(l);if(process.env.JA)console.log(l)};
const GUARDADA=JSON.stringify({v:1,max:7,jogado:482400,feitos:['abertura'],visited:['s','v1','k3'],peguei:['quartinha'],rede:'k3',money:40});
const abre=(volta,o={})=>jogo({w:1280,h:760,arq:'jogo.html',antes:(volta?`if(!sessionStorage.zz_foi){sessionStorage.zz_foi=1;localStorage.setItem('calango-partida',${JSON.stringify(GUARDADA)})}`:'')+(parte==='controle'?FALSO:''),...o});
let n,J;const usa=q=>{n=q;J=e=>n.js(e)};
const S=async e=>JSON.parse(await J(`JSON.stringify(${e})`)),ate=async(e,ms=2500)=>{const t=Date.now();while(Date.now()-t<ms){if(await J(`!!(${e})`).catch(()=>0))return true;await n.espera(25)}return false};
const VK={Enter:13,Space:32,Escape:27,ArrowUp:38,ArrowDown:40,Tab:9},TXT={Enter:'\r',Space:' '};
const t=async(c,ms=40)=>{const q={code:c,key:c==='Space'?' ':c.replace(/^Key/,'').length===1?c.slice(3).toLowerCase():c,windowsVirtualKeyCode:VK[c]||c.charCodeAt(3)};await n.cmd('Input.dispatchKeyEvent',{type:'keyDown',...q,...(TXT[c]?{text:TXT[c]}:{})});await n.espera(ms);await n.cmd('Input.dispatchKeyEvent',{type:'keyUp',...q});await n.espera(50)};
const itens=()=>J("itensDoMenu().map(b=>b.textContent).join('|')"),marcado=()=>J("document.querySelectorAll('.menu .sel').length===1&&escolhido===document.activeElement&&escolhido.matches('.sel')?escolhido.textContent:'?'");
const onde=async s=>S(`(()=>{const b=$('${s}').getBoundingClientRect();return[b.x+b.width/2,b.y+b.height/2]})()`),caderno=()=>J("pausado&&!$('caderno').hidden?[...document.querySelectorAll('.aba')].map(b=>b.textContent+(b.getAttribute('aria-selected')==='true'?'*':'')).join('|'):'fechado'");
const guardou=()=>J("!!localStorage.getItem('calango-partida')"),comecou=()=>ate("estado==='filme'&&filme.id==='abertura'");
if(parte==='teclas'){
 usa(await abre(false));
 diz('sem partida guardada: Novo jogo, Ajustes e Créditos',await itens()==='Novo jogo|Ajustes|Créditos',await itens());diz('o primeiro já vem escolhido',await marcado()==='Novo jogo');
 await t('ArrowDown');diz('seta para baixo escolhe o seguinte',await marcado()==='Ajustes',await marcado());await t('KeyS');diz('S também',await marcado()==='Créditos');await t('ArrowDown');diz('do último volta ao primeiro',await marcado()==='Novo jogo');await t('ArrowUp');diz('para cima, vai ao último',await marcado()==='Créditos');
 await t('Enter');diz('Créditos abre a folha certa, só com o que serve na capa',await caderno()==='Ajustes|Créditos*',await caderno());diz('o menu some atrás dela',await J("getComputedStyle($('caderno')).display!=='none'&&estado==='titulo'"));
 for(const c of['KeyM','KeyI'])await t(c);diz('M e I não abrem mapa nem caixa antes de começar',await caderno()==='Ajustes|Créditos*',await caderno());
 await t('ArrowRight');diz('seta passa para Ajustes',await caderno()==='Ajustes*|Créditos',await caderno());diz('sem “Voltar para a última rede” nem “Começar tudo de novo”',await J("!/última rede|tudo de novo|Folhetos/.test($('folha').textContent)"));
 await J("[...document.querySelectorAll('#folha input[type=range]')][0].value=35;[...document.querySelectorAll('#folha input[type=range]')][0].dispatchEvent(new Event('input',{bubbles:true}));1");
 await t('Escape');diz('Esc fecha e volta ao item em que estava',await caderno()==='fechado'&&await marcado()==='Créditos',await marcado());diz('fechar o caderno na capa não guarda partida vazia',!await guardou());
 await t('Escape');diz('Esc na capa não faz nada',await J("estado==='titulo'&&!pausado")&&await marcado()==='Créditos');
 await t('ArrowDown');await t('Space');diz('Espaço em Novo jogo começa pela abertura',await comecou());await t('Escape');diz('Esc pula para o jogo',await ate("estado==='jogo'&&!filme"));diz('o ajuste feito na capa continua valendo',await J('AJUSTE.musica===.35'),await J('AJUSTE.musica'));
 await t('Escape');diz('dentro do jogo o caderno volta a ter as seis folhas, e abre no mapa',await caderno()==='Mapa*|Caixa|Bolsa|Bichos|Recados|Ajustes',await caderno());await t('Escape');
 const erros=[...n.logs];await n.fecha();
 usa(await abre(true));
 diz('com partida guardada: Continuar vem primeiro',await itens()==='Continuar|Novo jogo|Ajustes|Créditos',await itens());diz('e diz onde ele parou e quanto já andou',await J("$('guardada').textContent")==='Umbuzeiro Velho · 2 h 14 min',await J("$('guardada').textContent"));
 await t('ArrowDown');await t('Enter');diz('Novo jogo pergunta antes de apagar, com Voltar escolhido',await itens()==='Voltar|Apagar e começar'&&await marcado()==='Voltar'&&/apaga a partida/.test(await J("$('certeza').innerText")),await itens());diz('e ainda não apagou nada',await guardou()&&await J("estado==='titulo'"));
 await t('Escape');diz('Esc desiste e volta ao mesmo item',await marcado()==='Novo jogo'&&await J("$('certeza').hidden"),await marcado());
 await t('Enter');await t('Enter');diz('Enter duas vezes seguidas cai em Voltar, não apaga',await marcado()==='Novo jogo'&&await guardou());
 // Enter segurado: só vale o primeiro aperto
 const q={code:'Enter',key:'Enter',windowsVirtualKeyCode:13,text:'\r'};for(let i=0;i<14;i++){await n.cmd('Input.dispatchKeyEvent',{type:'keyDown',...q,autoRepeat:i>0});await n.espera(30)}await n.cmd('Input.dispatchKeyEvent',{type:'keyUp',...q});await n.espera(60);diz('Enter segurado abre a pergunta e para nela',await marcado()==='Voltar'&&await guardou(),await marcado());
 await t('Escape');await t('ArrowUp');await t('Enter');diz('Continuar entra direto no jogo, na rede em que parou',await ate("estado==='jogo'&&!filme&&cur.id==='k3'&&p.money===40"),await J('estado+cur.id'));diz('a capa saiu da frente',await J("$('abre').hidden&&!$('jogo').classList.contains('capa')&&getComputedStyle($('hud')).visibility==='visible'"));
 await J("dispatchEvent(new Event('pagehide'));1");await n.cmd('Page.reload');await n.espera(400);await ate("!$('abre').hidden",20000);
 await t('ArrowDown');await t('Enter');await t('ArrowDown');diz('desce até Apagar e começar',await marcado()==='Apagar e começar');await t('Enter');diz('aí sim começa do zero, pela abertura',await comecou());await t('Escape');await ate("estado==='jogo'");diz('partida nova de verdade',await J("cur.id==='s'&&!p.money&&p.max===5&&visitadas.size===1&&!jogado||jogado<600"),await S('[cur.id,p.money,p.max,visitadas.size,jogado]'));
 for(const l of[...erros,...n.logs])if(/^(ERRO|error)/.test(l))diz(l,false);
}
if(parte==='mouse'){
 usa(await abre(true));const m=async(s,clica)=>{const[x,y]=await onde(s);await n.cmd('Input.dispatchMouseEvent',{type:'mouseMoved',x,y});await n.espera(50);if(clica)for(const type of['mousePressed','mouseReleased']){await n.cmd('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1});await n.espera(20)}await n.espera(80)};
 await m('vai-ajustes');diz('o mouse por cima escolhe',await marcado()==='Ajustes',await marcado());await t('ArrowDown');diz('e a seta continua dali',await marcado()==='Créditos',await marcado());await n.espera(300);diz('mouse parado não toma a marca de volta',await marcado()==='Créditos');
 const alt=await S("itensDoMenu().map(b=>Math.round(b.getBoundingClientRect().top))");await m('jogar');diz('trocar de item não mexe os outros de lugar',JSON.stringify(alt)===JSON.stringify(await S("itensDoMenu().map(b=>Math.round(b.getBoundingClientRect().top))")));
 await m('vai-ajustes',1);diz('clique em Ajustes abre os ajustes',await caderno()==='Ajustes*|Créditos',await caderno());await m('fechar',1);diz('o X fecha e volta ao menu',await caderno()==='fechado'&&await marcado()==='Ajustes',await marcado());
 await m('denovo',1);diz('clique em Novo jogo pergunta',await itens()==='Voltar|Apagar e começar');await m('fica',1);diz('Voltar volta',await itens()==='Continuar|Novo jogo|Ajustes|Créditos'&&await guardou());
 await n.cmd('Input.dispatchMouseEvent',{type:'mousePressed',x:900,y:500,button:'left',clickCount:1});await n.cmd('Input.dispatchMouseEvent',{type:'mouseReleased',x:900,y:500,button:'left',clickCount:1});await n.espera(60);diz('clique na paisagem não começa nada',await J("estado==='titulo'"));await t('ArrowDown');diz('e o teclado ainda manda no menu',await marcado()==='Ajustes',await marcado());
 await m('jogar',1);diz('clique em Continuar entra no jogo',await ate("estado==='jogo'&&cur.id==='k3'"));
 for(const l of n.logs)if(/^(ERRO|error)/.test(l))diz(l,false);
}
if(parte==='toque'){
 for(const[nome,w,h]of[['em pé',390,844],['deitado',844,390],['deitado pequeno',568,320]]){
  usa(await abre(true,{w,h,dpr:2,movel:true}));const d=async s=>{const[x,y]=await onde(s);await n.cmd('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await n.espera(50);await n.cmd('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await n.espera(160)};
  diz(nome+': botões do jogo não aparecem na capa',await J("getComputedStyle($('pad')).visibility==='hidden'"));
  const r=await S("itensDoMenu().map(b=>{const r=b.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom].map(Math.round)})");diz(nome+': tudo dentro da tela e com tamanho de dedo',r.every(q=>q[0]>=0&&q[1]>=0&&q[2]<=w&&q[3]<=h&&q[3]-q[1]>=44),JSON.stringify(r));
  await d('vai-creditos');diz(nome+': toque em Créditos',await caderno()==='Ajustes|Créditos*',await caderno());await d('fechar');diz(nome+': fecha no X',await caderno()==='fechado');
  await d('denovo');diz(nome+': Novo jogo pergunta',await itens()==='Voltar|Apagar e começar'&&await guardou());await d('fica');await d('jogar');diz(nome+': Continuar entra',await ate("estado==='jogo'&&cur.id==='k3'"));diz(nome+': e os botões do jogo voltam',await J("getComputedStyle($('pad')).visibility==='visible'&&$('pad').getBoundingClientRect().height>40"));
  for(const l of n.logs)if(/^(ERRO|error)/.test(l))diz(l,false);if(w!==568)await n.fecha();
 }
}
if(parte==='controle'){
 usa(await abre(true));const b=async(i,ms=70)=>{await J(`__b(${i},1)`);await n.espera(ms);await J(`__b(${i},0)`);await n.espera(70)};
 await J('__liga()');await b(13);diz('o primeiro aperto só acorda o controle',await marcado()==='Continuar'&&await J('noControle'),await marcado());diz('o botão de escolher aparece no item marcado, e só nele',await J("/A/.test(getComputedStyle(escolhido,'::before').content)&&getComputedStyle($('vai-ajustes'),'::before').content==='none'"));
 await b(13);diz('direcional para baixo',await marcado()==='Novo jogo');await b(0);diz('A pergunta',await marcado()==='Voltar'&&await guardou());await b(1);diz('B desiste',await marcado()==='Novo jogo');
 await b(13);await b(0);diz('A em Ajustes abre os ajustes',await caderno()==='Ajustes*|Créditos',await caderno());await b(5);diz('ombro passa a folha',await caderno()==='Ajustes|Créditos*',await caderno());await b(8);diz('botão do mapa não faz nada aqui',await caderno()==='Ajustes|Créditos*');await b(5);diz('e dá a volta',await caderno()==='Ajustes*|Créditos');await b(1);diz('B fecha',await caderno()==='fechado'&&await marcado()==='Ajustes',await marcado());
 await b(8);diz('na capa, botão do mapa não faz nada',await caderno()==='fechado');
 await J('__desliga(0)');await n.espera(600);diz('controle que desliga na capa não abre caderno nenhum',await caderno()==='fechado'&&await J("estado==='titulo'"));await J('__liga()');await b(12);await b(12);await b(12);await b(12);const m=await marcado();diz('volta a mandar quando liga de novo',m!=='?',m);
 await J("trocaModo(false);escolheItem($('vai-ajustes'));escolhido.click();1");await n.espera(80);await b(13);diz('mexer no controle com os ajustes abertos não tira a pessoa de lá',await J("noControle&&pausado&&$('caderno').contains(document.activeElement)"));await b(1);
 await J("escolheItem($('jogar'));1");await b(9);diz('Start escolhe o item marcado',await ate("estado==='jogo'&&cur.id==='k3'"));
 for(const l of n.logs)if(/^(ERRO|error)/.test(l))diz(l,false);
}
console.log(L.join('\n'));await n.fecha();process.exit(0);
