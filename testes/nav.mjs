// navegador sem janela, controlado por CDP, para fotografar e testar o jogo
import {spawn,execFileSync} from 'node:child_process';
import {writeFileSync,mkdirSync,rmSync,readFileSync,existsSync} from 'node:fs';
import path from 'node:path';import os from 'node:os';
// o computador é de quem joga: os testes rodam com prioridade baixa (RAPIDO=1 mede quadros por segundo de verdade)
if(!process.env.RAPIDO)try{os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL)}catch{}
// o navegador: diga onde está com CHROME=caminho, ou ele procura nos lugares de sempre
const EXE=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium'].find(e=>e&&existsSync(e));
const base=path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1'));
export const SAIDA=path.join(base,'saida'),FOTOS=path.join(SAIDA,'fotos');mkdirSync(FOTOS,{recursive:true});
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
export async function abre({w=1280,h=800,dpr=1,extra=[],movel=false}={}){
  const perfil=path.join(os.tmpdir(),'calango-perfil-'+process.pid+'-'+Math.random().toString(36).slice(2,7));
  mkdirSync(perfil,{recursive:true});
  const p=spawn(EXE,['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,'--no-first-run','--no-default-browser-check','--disable-extensions','--disable-component-update','--disable-background-networking','--disable-sync','--hide-scrollbars','--mute-audio','--allow-file-access-from-files','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows',`--window-size=${w},${h}`,...extra,'about:blank'],{stdio:'ignore'});
  const arq=path.join(perfil,'DevToolsActivePort');
  let porta;for(let i=0;i<150&&!porta;i++){await dorme(100);if(existsSync(arq)){const t=readFileSync(arq,'utf8').split('\n');if(t.length>1)porta=t[0].trim()}}
  if(!porta){p.kill();throw new Error('navegador nao abriu')}
  let alvo;for(let i=0;i<50&&!alvo;i++){try{alvo=(await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(x=>x.type==='page')}catch{}if(!alvo)await dorme(100)}
  const s=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>s.onopen=r);
  let id=0;const esp=new Map(),logs=[];logs.push=function(x){if(this.length<12&&!this.some(l=>l.slice(0,160)===x.slice(0,160)))this[this.length]=x.slice(0,600)};
  const ouve=new Map();
  s.onmessage=e=>{const m=JSON.parse(e.data);
    if(ouve.has(m.method))ouve.get(m.method)(m.params);
    if(m.id&&esp.has(m.id)){const[ok,no]=esp.get(m.id);esp.delete(m.id);m.error?no(new Error(m.error.message)):ok(m.result)}
    else if(m.method==='Runtime.exceptionThrown')logs.push('ERRO '+(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)+' @'+m.params.exceptionDetails.lineNumber);
    else if(m.method==='Runtime.consoleAPICalled')logs.push(m.params.type+': '+m.params.args.map(a=>a.value??a.description).join(' '))};
  const cmd=(method,params={})=>new Promise((ok,no)=>{const i=++id;esp.set(i,[ok,no]);s.send(JSON.stringify({id:i,method,params}))});
  await cmd('Page.enable');await cmd('Runtime.enable');
  await cmd('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:movel});
  if(movel)await cmd('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
  const api={cmd,logs,ouve,espera:dorme,
    async vai(url,ms=300){await cmd('Page.navigate',{url});await dorme(ms)},
    async js(expr,t=110000){const r=await cmd('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true,timeout:t});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value},
    async foto(nome,clip){const f=path.isAbsolute(nome)?nome:path.join(FOTOS,nome);const r=await cmd('Page.captureScreenshot',{format:f.endsWith('.jpg')?'jpeg':'png',...(f.endsWith('.jpg')?{quality:88}:{}),...(clip?{clip:{scale:1,...clip}}:{})});writeFileSync(f,Buffer.from(r.data,'base64'));return f},
    async canvas(nome,expr){const f=path.join(FOTOS,nome);const d=await api.js(`(async()=>{const c=await ${expr};return c.toDataURL('${nome.endsWith('.jpg')?'image/jpeg':'image/png'}',.9)})()`);writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));return f},
    async tecla(code,tipo='keyDown'){await cmd('Input.dispatchKeyEvent',{type:tipo,code,key:code.replace(/^Key/,'').toLowerCase()})},
    async fecha(){try{s.close()}catch{}try{execFileSync('taskkill',['/PID',String(p.pid),'/T','/F'],{stdio:'ignore'})}catch{}await dorme(300);try{rmSync(perfil,{recursive:true,force:true,maxRetries:5,retryDelay:200})}catch{}}};
  return api;
}
