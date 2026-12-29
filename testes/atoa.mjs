// mãos à toa na página de verdade: teclas, cliques e toques sem ordem nenhuma, em lugares e com poderes sorteados, abrindo o caderno, mudando o tamanho da janela e recarregando a página.
// Procura erro do navegador, conta sem número, capa por cima do jogo e jogo parado. O macaco.mjs faz o mesmo só com as regras, muito mais depressa.
// node testes/atoa.mjs [semente] [segundos] [celular]      RASTRO=40 mostra mais ações antes do problema
import {jogo} from './base.mjs';
const [semente='1',seg='50',onde='']=process.argv.slice(2),movel=onde==='celular',RASTRO=+process.env.RASTRO||16;
let sem=+semente*7919;const rnd=()=>{sem=(sem+0x6D2B79F5)|0;let t=Math.imul(sem^sem>>>15,1|sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},um=l=>l[rnd()*l.length|0];
const n=await jogo({arq:'jogo.html',...(movel?{w:390,h:844,movel:true,dpr:2}:{w:1280,h:760})}),J=e=>n.js(e);
const fita=[],ruins=new Set(),salas=new Set(),estados={};let acoes=0;const anota=x=>{fita.push(x);if(fita.length>RASTRO)fita.shift();acoes++};
const VK={Enter:13,Space:32,Tab:9,Escape:27,ArrowLeft:37,ArrowUp:38,ArrowRight:39,ArrowDown:40},TXT={Enter:'\r',Space:' '};
const tecla=(c,t)=>n.cmd('Input.dispatchKeyEvent',{type:t,code:c,key:c==='Space'?' ':c.replace(/^Key/,'').length===1?c.slice(3).toLowerCase():c,windowsVirtualKeyCode:VK[c]||c.charCodeAt(3),...(t==='keyDown'&&TXT[c]?{text:TXT[c]}:{})});
const clica=async(x,y)=>{if(movel){await n.cmd('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await n.espera(40);await n.cmd('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else for(const t of['mousePressed','mouseReleased'])await n.cmd('Input.dispatchMouseEvent',{type:t,x,y,button:'left',clickCount:1})};
const botoes=s=>J(`[...document.querySelectorAll('${s}')].filter(b=>b.offsetParent&&!/Tela cheia/.test(b.innerText)).map(b=>{const r=b.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2),(b.innerText||b.type||'').trim().slice(0,24)]}).filter(b=>b[0]>0&&b[1]>0&&b[0]<innerWidth&&b[1]<innerHeight)`);
const presos=new Set();const solta=async()=>{for(const c of presos)await tecla(c,'keyUp');presos.clear()};
/* leva o calango para perto de alguma coisa sorteada (gente, placa, rede, prêmio, porta de chefe) ou para um ponto qualquer */
const leva=async()=>{const s=await J(`(()=>{
 if(estado!=='jogo'||filme||conv||pausado||carona||!p)return'';const a=${rnd()},b=${rnd()},c=${rnd()},l=a<.3?coisas:a<.45?premios:a<.55?redes:a<.68?Object.values(CHEFES).flatMap(d=>d.fora):null,r0=salas[b*salas.length|0],q=l?l[b*l.length|0]:{x:(r0.x+1+c*(r0.w-2))*T,y:r0.y*T+r0.h*T*.4};
 const r=salas.find(r=>q.x>=r.x*T&&q.x<(r.x+r.w)*T&&q.y>=r.y*T-8&&q.y<=(r.y+r.h)*T+8);if(!r)return'';zeraPose();p.rest=false;p.nada=false;p.balsa=null;
 for(const k in PODERES)p[k]=${rnd()}<.35||(((k.length*7+k.charCodeAt(0))*${1+(rnd()*97|0)})%10)<6;p.max=5+(c*6|0);p.hp=1+(b*p.max|0);peguei.add('quartinha');encheQuartinha();encheFogos();p.money=[0,-60,40,500,2000][a*5|0];
 for(const k in ROTULOS)if(((k.length*13+k.charCodeAt(1))*${1+(rnd()*89|0)})%10<4)achados.add(k);p.x=q.x-5;p.y=q.y-p.h-1;const chao=r.y*T+(r.chao[trava(p.x+5-r.x*T|0,0,r.chao.length-1)]??1e6);if(!l&&chao<1e5)p.y=chao-p.h-1;p.vx=p.vy=0;p.px=p.x;p.py=p.y;p.safe={x:p.x,y:p.y};entraSala(r,${rnd()<.5});return r.id})()`);if(s)anota('→ '+s)};
const LADOS=['ArrowLeft','ArrowRight'],JOGO=['Space','KeyX','KeyC','KeyF','KeyV','ArrowUp','ArrowDown','KeyX','Space'];
const olha=async()=>{
 const e=await J(`({e:estado,s:cur?.id,capa:!$('abre').hidden&&estado!=='titulo',num:!p||isFinite(p.x+p.y+p.vx+p.vy+p.hp+p.money+p.fol),tit:estado==='titulo',f:!!filme,c:pausado,q:quadro,conv:!!conv,menos:p&&(p.hp>p.max||p.goles<0||Object.values(p.fogos).some(v=>v<0))})`).catch(x=>({erro:String(x).slice(0,200)}));
 const diz=t=>{const k=t.slice(0,90);if(ruins.has(k))return;ruins.add(k);console.log('RUIM',t,'\n     sala',e.s,'estado',e.e,'\n     antes disso:',fita.join(' · '))};
 if(e.erro)return diz('a página não respondeu: '+e.erro),e;
 for(const l of n.logs.filter(l=>/^(ERRO|error)/.test(l)))diz(l.replace(/\s+/g,' ').slice(0,300));
 if(e.capa)diz('a capa está por cima do jogo');if(!e.num)diz('conta sem número');if(e.menos)diz('vida, gole ou fogo fora da conta');
 salas.add(e.s);const k=e.f?'folheto':e.c?'caderno':e.e;estados[k]=(estados[k]||0)+1;return e};
const comeca=async()=>{for(let i=0;i<300&&await J("document.getElementById('abre').hidden").catch(()=>1);i++)await n.espera(60);const b=(await botoes('#jogar'))[0];if(b){await clica(b[0],b[1]);await n.espera(300)}};
await comeca();const fim=Date.now()+seg*1000;let parado=0,ult='',recarga=Date.now()+(8+rnd()*12)*1000,voltas=0;
while(Date.now()<fim&&ruins.size<6){
 const e=await olha();if(e.erro)break;
 // parado: quinze segundos na mesma cena que não é jogo, folheto nem caderno, com as teclas sendo apertadas
 const k=e.f||e.c||e.e==='jogo'?'':e.e+(e.conv?' conversa':'');if(k!==ult){ult=k;parado=Date.now()}else if(k&&Date.now()-parado>15000){ruins.add('parado');console.log('RUIM parado em',k,'sala',e.s,'\n     antes disso:',fita.join(' · '));break}
 if(Date.now()>recarga){recarga=Date.now()+(14+rnd()*14)*1000;await solta();anota('recarrega');voltas++;await n.cmd('Page.reload');await n.espera(300);await comeca();continue}
 const s=rnd();
 if(e.f){const b=await botoes('#folheto button');if(b.length&&s<.6){const q=um(b);anota('clica '+q[2]);await clica(q[0],q[1])}else{const c=um(['ArrowRight','Enter','Space','Escape','KeyX']);anota(c);await tecla(c,'keyDown');await tecla(c,'keyUp')}await n.espera(120);continue}
 if(e.c){const b=await botoes('#caderno button,#caderno summary,#caderno input');if(b.length&&s<.62){const q=um(b);anota('caderno '+q[2]);await clica(q[0],q[1])}else if(s<.7){anota('fecha caderno');await tecla('Escape','keyDown');await tecla('Escape','keyUp')}else{const c=um(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Space','Tab','KeyM']);anota(c);await tecla(c,'keyDown');await tecla(c,'keyUp')}await n.espera(60);continue}
 if(e.conv){const b=await botoes('#opcoes button');if(b.length&&s<.5){const q=um(b);anota('escolhe '+q[2]);await clica(q[0],q[1])}else if(movel){const b=await botoes('#pad button');if(b.length){const q=um(b);await clica(q[0],q[1])}}else{const c=um(['ArrowUp','ArrowDown','KeyX','Space','Enter','ArrowUp','KeyC']);anota(c);await tecla(c,'keyDown');await tecla(c,'keyUp')}await n.espera(70);continue}
 if(s<.09){await solta();await leva();await n.espera(120);continue}
 if(s<.12){await solta();anota(movel?'botão do mapa':'M');if(movel){const b=await J("(()=>{const b=document.querySelector('#pad [data-k=mapa]');if(!b?.offsetParent)return 0;const r=b.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");if(b)await clica(...b)}else{await tecla('KeyM','keyDown');await tecla('KeyM','keyUp')}await n.espera(150);continue}
 if(s<.135){const t=movel?um([[390,844],[844,390],[360,640],[320,568]]):um([[1280,760],[800,600],[1600,900],[500,900]]);anota('janela '+t);await n.cmd('Emulation.setDeviceMetricsOverride',{width:t[0],height:t[1],deviceScaleFactor:movel?2:1,mobile:movel});await n.espera(120);continue}
 if(s<.145){anota('perde o foco');await J("dispatchEvent(new Event('blur'));1");presos.clear();continue}
 if(movel){const b=await botoes('#pad button');if(b.length){const q=um(b),w=um(b),d=rnd()<.5;anota('dedo');await n.cmd('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:d&&q!==w?[{x:q[0],y:q[1],id:1},{x:w[0],y:w[1],id:2}]:[{x:q[0],y:q[1],id:1}]});await n.espera(40+rnd()*400);await n.cmd('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else await n.espera(100);continue}
 if(s<.4){const c=um(LADOS);if(presos.has(c)){anota('solta '+c);presos.delete(c);await tecla(c,'keyUp')}else{for(const o of LADOS)if(presos.delete(o))await tecla(o,'keyUp');anota('segura '+c);presos.add(c);await tecla(c,'keyDown')}await n.espera(rnd()*160);continue}
 if(s<.5){const c=um(['ArrowUp','ArrowDown']);if(presos.has(c)){anota('solta '+c);presos.delete(c);await tecla(c,'keyUp')}else{anota('segura '+c);presos.add(c);await tecla(c,'keyDown')}continue}
 const c=um(JOGO);anota(c);await tecla(c,'keyDown');await n.espera(20+(rnd()<.2?rnd()*700:rnd()*90));if(!presos.has(c))await tecla(c,'keyUp');
}
await olha();console.log(`${ruins.size?'com problema':'nada quebrou'}: semente ${semente}${movel?' no celular':''}, ${acoes} ações em ${salas.size} salas, ${voltas} recargas, ${Object.entries(estados).map(([k,v])=>k+' '+v).join(', ')}`);
await n.fecha();process.exit(ruins.size?1:0);
