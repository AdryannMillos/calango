/* ---------- a banda: lê a partitura de cada tema (09d) e toca nota por nota, na hora ----------
 Notação: nota e oitava, ":" e quantos passos dura (16 passos = um compasso de quatro); "-" é silêncio; "_" segura a nota anterior; "|" separa compassos.
 Acordes: um por compasso; vírgula divide o compasso. Levada: um sinal por passo; número é a corda do acorde, # é o acorde inteiro, _ segura.
 Camada: 0 só no trecho calmo, 1 sempre, 2 quando o trecho é cheio, 3 quando o chefe fica bravo. */
const TEMAS={},tema=(id,o)=>{TEMAS[id]={id,p:16,v:1,...o}};
const PARTITURA=(()=>{
 const PC={c:0,d:2,e:4,f:5,g:7,a:9,b:11},QUAL={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6],sus:[0,5,7],5:[0,7],6:[0,4,7,9],m6:[0,3,7,9],9:[0,4,7,14],aug:[0,4,8]};
 const alt=s=>s==='#'?1:s==='b'?-1:0,midi=s=>{const m=s.match(/^([a-g])([#b]?)(\d)$/);if(!m)throw new Error('nota '+s);return 12*(+m[3]+1)+PC[m[1]]+alt(m[2])};
 const acorde=s=>{const m=s.match(/^([A-G])([#b]?)([^/]*)(?:\/([A-G])([#b]?))?$/);if(!m||!QUAL[m[3]])throw new Error('acorde '+s);const r=(PC[m[1].toLowerCase()]+alt(m[2])+12)%12;return{r,n:QUAL[m[3]].map(x=>r+x),b:m[4]?(PC[m[4].toLowerCase()]+alt(m[5])+12)%12:r}};
 const vozes=(a,base,baixo)=>{const o=[],r=baixo?a.b:a.r;let m=base+((r-base)%12+12)%12;o.push(m);const cs=new Set(a.n.map(x=>x%12));while(o.length<9){m++;if(cs.has(m%12))o.push(m)}return o};
 const junto=(a,base)=>[...new Set(a.n.map(x=>base+((x-base)%12+12)%12))].sort((x,y)=>x-y);
 /* anda pela escala: "par:-2" é a segunda voz, uma terça abaixo */
 const passo=(m,esc,k)=>{if(!k)return m;const d=[];for(let i=m-26;i<=m+26;i++)if(esc.has((i%12+12)%12)||i===m)d.push(i);return d[d.indexOf(m)+k]};
 function melodia(txt,p,rot){let ult=null;return txt.split('|').map((c,i)=>{let s=0,d=4;const ev=[];for(const w of c.trim().split(/\s+/)){const m=w.match(/^([a-g][#b]?\d|-|_)(?::([\d.]+))?(['!]*)$/);if(!m)throw new Error(rot+' compasso '+(i+1)+': "'+w+'"');if(m[2])d=+m[2];if(m[1]==='_'){if(ult)ult.d+=d}else if(m[1]!=='-'){ult={s,d:m[3].includes("'")?d*.45:d,n:midi(m[1]),f:m[3].includes('!')?1.25:1};ev.push(ult)}else ult=null;s+=d}if(Math.abs(s-p)>.01)throw new Error(rot+' compasso '+(i+1)+' tem '+s+' passos');return ev})}
 /* abre o tema inteiro numa lista de compassos, cada um com as suas notas */
 function abre(T){
  if(T.lista)return T;const p=T.p,L=[],tr=[],faixa=(i,v,c,o={})=>{let k=tr.findIndex(q=>q.i===i&&q.c===c&&q.v===v&&q.pan===(o.pan||0));if(k<0){k=tr.length;tr.push({i,v,c,pan:o.pan||0,bate:!!T.bate?.[i]||BATEM.has(i)})}return k};
  const esc=new Set((T.esc||'c d e f g a b').split(' ').map(s=>(PC[s[0]]+alt(s[1])+12)%12)),tom=T.tom||0;
  for(const nome of T.forma.split(/\s+/)){
   let S=T[nome];if(!S)throw new Error(T.id+' sem parte '+nome);if(S.de)S={...T[S.de],...S};const ac=S.ac.trim().split(/\s+/).map(c=>c.split(',').map(acorde)),
   ms=(S.m||[]).map(([i,v,c,txt,o={}])=>{const it=S.troca?.[i]||i;return{k:faixa(it,v,c,o),i:it,o,b:melodia(txt,p,T.id+'.'+nome+' '+i)}});
   for(const m of ms)if(m.b.length!==ac.length)throw new Error(`${T.id}.${nome} ${m.i}: ${m.b.length} compassos, acordes ${ac.length}`);
   const base=[...(T.base||[]),...(S.mais||[])].filter(([i])=>!(S.sem||[]).includes(i)&&(!S.so||S.so.includes(i)));
   ac.forEach((a,b)=>{const ev=[];
    for(const[i,lev,v,c,o={}]of base){
     let l=lev;if(b===ac.length-1&&T.vira?.[i]&&!S.reto)l=T.vira[i];const nb=l.length/p;if(nb%1)throw new Error(T.id+' levada '+i+' '+l.length);const x=l.slice((b%nb)*p,(b%nb+1)*p),k=faixa(i,v,c,o),bt=tr[k].bate;
     for(let s=0;s<p;s++){const ch=x[s];if(ch==='.'||ch==='_'||ch===' ')continue;if(bt){ev.push({s,n:ch,d:1,f:1,k});continue}
      let d=1;while(s+d<p&&x[s+d]==='_')d++;const q=a[Math.floor(s*a.length/p)],bs=(o.em??BASE[i]??55);if(ch==='#')for(const n of junto(q,bs))ev.push({s,n:n+tom,d,f:.8,k});else{const n=vozes(q,bs,i==='baixo'||i==='tuba')[+ch];ev.push({s,n:n+tom,d,f:s%4?.86:1,k})}}
    }
    for(const m of ms)for(const e of m.b[b])ev.push({s:e.s,n:passo(e.n,esc,m.o.par)+tom+(m.o.oit||0)*12+(S.oit?.[m.i]||0)*12,d:e.d,f:e.f,k:m.k,orn:m.o.orn});
    L.push(ev)});
  }
  T.lista=L;T.faixas=tr;return T;
 }
 const BATEM=new Set(['zabumba','alfaia','tambor','caixa','triangulo','pandeiro','ganza','maraca','guizo','agogo','palmas','matraca','bloco','prato','peito']),BASE={viola:50,sanfona:55,rabeca:57,baixo:31,tuba:31,coro:53,metais:52,bordao:40,marimba:57,caixinha:67,berimbau:45,sino:50,choca:52,pifano:69,assobio:72,aboio:53};
 return{abre,midi,acorde,vozes,BATEM};
})();
/* cada nota guardada serve para as vizinhas, até dois semitons para cada lado */
const VAO=4,guardada=m=>Math.round(m/VAO)*VAO;
const JEITO={sanfona:{a:.035,r:.07,l:.93,e:.16},pifano:{a:.03,r:.09,l:.95,e:.3},assobio:{a:.05,r:.12,l:.94,e:.45},rabeca:{a:.06,r:.12,l:.98,e:.26},coro:{a:.26,r:.5,l:1,e:.5},aboio:{a:.12,r:.3,l:.98,e:.6},metais:{a:.03,r:.09,l:.92,e:.22},tuba:{a:.03,r:.08,l:.86,e:.08},bordao:{a:.9,r:1.2,l:1,e:.3},viola:{r:.35,e:.22,solta:.7},baixo:{r:.09,e:.04,solta:0},berimbau:{r:.2,e:.2,solta:.3},marimba:{r:.3,e:.34,solta:1},caixinha:{r:.5,e:.42,solta:2},sino:{r:.8,e:.55,solta:3},choca:{r:.3,e:.4,solta:1}};
const BANDA=(()=>{
 let cx=null,saida,abafa,busM,busE,busA,molha,ecos={},SR=32000,obra=null,fila=[],vez=0,relogio=0,calado=false;
 const am=new Map(),esp=new Map(),B={get on(){return!!cx&&cx.state!=='closed'},get cx(){return cx}};
 const chave=(q,n,a)=>q+'.'+n+'.'+a;
 /* o ajudante calcula o som; se o navegador não deixar ter ajudante, a conta é feita aqui mesmo, aos poucos */
 function contrata(){
  try{const u=URL.createObjectURL(new Blob([`${fazTimbre.toString()};const T=fazTimbre(${SR});onmessage=e=>{const{k,q,n,a}=e.data;let s=q==='TOM'?T.TOM[n](T.hz(a)):q==='BATE'?{d:T.BATE[n][a]()}:q==='RUIDO'?{d:T.barulho(n,a)}:{d:T.LUGAR_SOM[n]()};postMessage({k,...s},[s.d.buffer])}`],{type:'text/javascript'}));
   obra=new Worker(u);obra.onmessage=e=>chega(e.data.k,e.data);obra.onerror=()=>{obra=null;for(const k of esp.keys())fila.push(k);cava()}}catch{obra=null}
 }
 let T0=null;const conta=k=>{const[q,n,a]=k.split('.');T0=T0||fazTimbre(SR);return q==='TOM'?T0.TOM[n](T0.hz(+a)):q==='BATE'?{d:T0.BATE[n][a]()}:q==='RUIDO'?{d:T0.barulho(n,+a)}:{d:T0.LUGAR_SOM[n]()}};
 const cava=()=>{const k=fila.shift();if(!k)return;if(esp.has(k))chega(k,conta(k));setTimeout(cava,12)};
 function chega(k,s){const b=cx.createBuffer(1,s.d.length,SR);b.getChannelData(0).set(s.d);const o={b,l0:s.l0/SR,l1:s.l1/SR,dura:!!s.l1,peso:s.d.length*4,uso:++vez};am.set(k,o);const f=esp.get(k);esp.delete(k);f?.ok(o);enxuga()}
 function pede(q,n,a){const k=chave(q,n,a);if(am.has(k)){const o=am.get(k);o.uso=++vez;return o}let f=esp.get(k);if(!f){f={};f.p=new Promise(ok=>f.ok=ok);esp.set(k,f);if(obra)obra.postMessage({k,q,n,a});else{fila.push(k);if(fila.length===1)setTimeout(cava,0)}}return f.p}
 /* memória: passou da conta, esquece o que está há mais tempo sem tocar */
 function enxuga(){let s=0;for(const o of am.values())s+=o.peso;const teto=B.fraco?10e6:34e6;if(s<teto)return;for(const[k,o]of[...am].sort((a,b)=>a[1].uso-b[1].uso)){if(s<teto*.8)break;if(k.startsWith('RUIDO')||k.startsWith('BATE')||P1.usa(k)||P2.usa(k))continue;am.delete(k);s-=o.peso}}
 /* mesa de som: música, barulhos e lugar entram cada um no seu botão; o eco recebe um pouco de cada */
 function mesa(c){
  cx=c;saida=c.createGain();saida.gain.value=.9;const cp=c.createDynamicsCompressor();cp.threshold.value=-14;cp.knee.value=12;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.18;saida.connect(cp);cp.connect(c.destination);
  abafa=c.createBiquadFilter();abafa.type='lowpass';abafa.frequency.value=18000;abafa.Q.value=.3;abafa.connect(saida);
  busM=c.createGain();busM.connect(abafa);busE=c.createGain();busE.connect(saida);busA=c.createGain();busA.connect(abafa);
  molha=c.createGain();molha.gain.value=.5;const cv_=c.createConvolver(),e=fazTimbre(c.sampleRate).eco(B.fraco?.9:1.7,3400),b=c.createBuffer(2,e[0].length,c.sampleRate);b.getChannelData(0).set(e[0]);b.getChannelData(1).set(e[1]);cv_.buffer=b;molha.connect(cv_);cv_.connect(abafa);B.volumes();
 }
 const some=(g,v,t,q=.1)=>{const n=cx.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(v,n+t,q)};
 B.volumes=()=>{if(!cx)return;const m=AJUSTE,q=calado||m.mudo?0:1;some(busM.gain,q*m.musica**1.4*1.05,0,.06);some(busA.gain,q*Math.max(m.musica*.8,m.sons)**1.4*1.1,0,.06);some(busE.gain,q*m.sons**1.4*1.15,0,.03)};
 /* quando o jogo sai da vista, a banda baixa e para de gastar o aparelho */
 B.cala=v=>{if(!cx||calado===v)return;calado=v;B.volumes();if(v)setTimeout(()=>calado&&cx.suspend().catch(()=>{}),450);else if(!document.hidden)cx.resume().catch(()=>{})};
 B.viva=()=>cx?.state==='running';
 B.liga=()=>{if(cx){if(cx.state!=='running'&&cx.state!=='closed'&&!document.hidden&&!calado)cx.resume().catch(()=>{});return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;B.fraco=matchMedia('(pointer:coarse)').matches||innerWidth<700;SR=B.fraco?22050:32000;let c;try{c=new AC({latencyHint:'interactive'})}catch{return}contrataE(c);
  if(cx.state==='suspended')cx.resume().catch(()=>{});relogio=setInterval(()=>{if(cx.state==='running'){P1.agenda(cx.currentTime+.45);P2.agenda(cx.currentTime+.45)}},70);
  // os barulhos mais comuns primeiro; o resto entra atrás, sem pressa
  let i=0;const l=RUIDOS_JA.concat(NOMES.filter(n=>!RUIDOS_JA.includes(n))),vai=()=>{for(let k=0;k<4&&i<l.length;k++,i++)for(const v of VARIA.has(l[i])?[0,1,2]:[0])pede('RUIDO',l[i],v);if(i<l.length)setTimeout(vai,60)};vai();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cx.suspend().catch(()=>{});else if(!calado)cx.resume().catch(()=>{})})};
 const contrataE=c=>{mesa(c);contrata()};B.mesa=(c,sr,fraco)=>{SR=sr;B.fraco=fraco;mesa(c)};
 /* um tocador segue uma partitura. Há dois: o do jogo e o da viola do sapo, que se ouve de longe */
 function tocador(bus){
  let a=null,meu=null;const P={id:null,nivel:2,vol:1};
  /* o botão de volume deste tocador, para baixar a banda sem mexer na entrada nem na saída da música */
  const canal=()=>{if(meu?.cx===cx)return meu;meu={cx,s:cx.createGain(),m:cx.createGain(),p:cx.createStereoPanner?cx.createStereoPanner():null};meu.s.gain.value=meu.m.gain.value=P.vol;if(meu.p){meu.s.connect(meu.p);meu.p.connect(bus())}else meu.s.connect(bus());meu.m.connect(molha);return meu};
  const quer=c=>c===0?(P.nivel<2?1:0):c<=Math.max(1,P.nivel)?1:0;
  P.usa=k=>!!a?.prec?.has(k);P.pronto=()=>!!a?.g;P.voltas=()=>a?Math.floor(a.c/a.T.lista.length):0;
  const notasDe=T=>{const s=new Set();for(const ev of T.lista)for(const e of ev){const f=T.faixas[e.k];s.add(f.bate?chave('BATE',f.i,e.n):chave('TOM',f.i,guardada(e.n)))}return s};
  /* deixa as notas de um tema calculadas, para ele entrar sem atraso */
  P.prepara=id=>{if(cx&&TEMAS[id])for(const k of notasDe(PARTITURA.abre(TEMAS[id])))pede(...k.split('.'))};
  P.toca=(id,nivel=2,entra=.6,atraso=0)=>{if(P.id===id){P.poeNivel(nivel);return}P.para(id?.9:1.6);P.id=id;P.nivel=nivel;if(!id||!TEMAS[id])return;
   const T=PARTITURA.abre(TEMAS[id]),eu={T,c:0,prec:notasDe(T)};a=eu;
   Promise.all([...eu.prec].map(k=>pede(...k.split('.')))).then(()=>{if(a!==eu)return;const k=canal();eu.g=cx.createGain();eu.g.gain.value=0;eu.g.connect(k.s);eu.me=cx.createGain();eu.me.gain.value=0;eu.me.connect(k.m);
    eu.cam=[0,1,2,3].map(c=>{const g=cx.createGain();g.gain.value=quer(c);g.connect(eu.g);return g});
    eu.tr=T.faixas.map(f=>{const g=cx.createGain(),j=JEITO[f.i]||{e:.1};g.gain.value=f.v*T.v;let s=g;if(cx.createStereoPanner){s=cx.createStereoPanner();s.pan.value=f.pan;g.connect(s)}s.connect(eu.cam[f.c]);const e=cx.createGain();e.gain.value=j.e*(T.eco??1);g.connect(e);const ce=cx.createGain();ce.gain.value=quer(f.c);e.connect(ce);ce.connect(eu.me);return{g,ce,f}});
    const n=cx.currentTime+atraso;for(const g of[eu.g,eu.me]){g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(1,n+entra)}eu.prox=n+.06})};
  P.para=(t=1)=>{const v=a;a=null;P.id=null;if(!v?.g)return;const n=cx.currentTime;for(const g of[v.g,v.me]){g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(0,n,t/4)}setTimeout(()=>{v.g.disconnect();v.me.disconnect()},t*1000+500)};
  P.poeNivel=n=>{if(n===P.nivel)return;P.nivel=n;if(!a?.g)return;const t=cx.currentTime;a.cam.forEach((g,c)=>g.gain.setTargetAtTime(quer(c),t,.5));for(const q of a.tr)q.ce.gain.setTargetAtTime(quer(q.f.c),t,.5)};
  P.poeVol=(v,t=.3)=>{if(Math.abs(v-P.vol)<.01)return;P.vol=v;if(meu)for(const g of[meu.s,meu.m])g.gain.setTargetAtTime(v,cx.currentTime,t)};
  P.poePan=v=>{if(meu?.p)meu.p.pan.setTargetAtTime(v,cx.currentTime,.2)};
  P.agenda=ate=>{while(a?.g&&a.prox<ate){const T=a.T,ps=60/T.bpm/4*(T.p===12&&T.seis?4/3:1);if(a.prox<cx.currentTime-.02)a.prox=cx.currentTime+.05;const ev=T.lista[a.c%T.lista.length];for(const e of ev)nota(a,e,a.prox+e.s*ps+(T.balanco&&e.s%2===1?ps*T.balanco:0),ps);a.prox+=T.p*ps;a.c++;if(T.uma&&a.c>=T.lista.length){const eu=a;setTimeout(()=>{if(a===eu){a=null;P.id=null}},(a.prox-cx.currentTime)*1000+1500);eu.prox=1e9}}};
  function nota(a,e,t,ps){
   const q=a.tr[e.k],f=q.f;if(!quer(f.c)&&a.cam[f.c].gain.value<.02)return;t+=(Math.random()-.5)*.008;if(t<cx.currentTime)t=cx.currentTime;const v=e.f*(.92+Math.random()*.16),g=cx.createGain(),s=cx.createBufferSource();
   if(f.bate){const o=am.get(chave('BATE',f.i,e.n));if(!o)return;s.buffer=o.b;s.playbackRate.value=.98+Math.random()*.04;g.gain.value=v;s.connect(g);g.connect(q.g);s.start(t);return}
   const b=guardada(e.n),o=am.get(chave('TOM',f.i,b));if(!o)return;o.uso=++vez;s.buffer=o.b;const r=2**((e.n-b)/12);s.playbackRate.value=r;const j=JEITO[f.i],d=e.d*ps*(j.l||1);s.connect(g);g.connect(q.g);
   if(o.dura){s.loop=true;s.loopStart=o.l0;s.loopEnd=o.l1;const at=Math.min(j.a,d*.4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);if(d>1.1)g.gain.linearRampToValueAtTime(v*.82,t+d);else g.gain.setValueAtTime(v,t+Math.max(at,d));g.gain.setTargetAtTime(0,t+Math.max(at,d),j.r);
    // enfeite de quem toca de ouvido: escorrega de um semitom abaixo na nota comprida
    if(e.orn&&e.d>=4&&Math.random()<e.orn){s.playbackRate.setValueAtTime(r*.944,t);s.playbackRate.setTargetAtTime(r,t+.045,.018)}
    s.start(t);s.stop(t+Math.max(at,d)+j.r*6)}
   else{const fim=d+(j.solta||0);g.gain.setValueAtTime(v,t);s.start(t);if(fim<o.b.duration/r){g.gain.setTargetAtTime(0,t+fim,j.r);s.stop(t+fim+j.r*6)}}
  }
  return P;
 }
 const P1=tocador(()=>busM),P2=tocador(()=>busM);B.musica=P1;B.viola=P2;
 /* barulho: três versões dos que se repetem, para não soar igual, e nunca o mesmo duas vezes no mesmo instante */
 const NOMES=Object.keys(fazTimbre(8000).RUIDO),RUIDOS_JA=['letra','papel','passo','pulo','pouso','golpe','pega','dano','moeda','gaveta','cola','morre','batida','agua','foge','cura','rede'],VARIA=new Set(['passo','golpe','pega','batida','asa','estala','mordida','guincho','agua','madeira','caco','cai']);
 const ultimo={};let vozes=0;
 B.som=(n,vol=1,tom=1)=>{if(!cx||cx.state!=='running'||calado||AJUSTE.mudo)return;const t=cx.currentTime;if(ultimo[n]>t-.045||vozes>18)return;const v=VARIA.has(n)?Math.random()*3|0:0,o=am.get(chave('RUIDO',n,v))||am.get(chave('RUIDO',n,0));if(!o){if(NOMES.includes(n))pede('RUIDO',n,v);return}
  ultimo[n]=t;const s=cx.createBufferSource(),g=cx.createGain();s.buffer=o.b;s.playbackRate.value=tom*(n==='vence'||n==='tesouro'||n==='segredo'?1:.95+Math.random()*.1);g.gain.value=vol;s.connect(g);g.connect(busE);if(B.molhado){const e=cx.createGain();e.gain.value=B.molhado*.5;g.connect(e);e.connect(molha)}vozes++;s.onended=()=>{vozes--;g.disconnect()};s.start()};
 /* o som do lugar troca devagar, um por cima do outro */
 let chao=null;B.lugar=(id,vol=1)=>{if(!cx)return;if(chao&&chao.id===id){if(chao.g&&Math.abs(chao.vol-vol)>.02){chao.vol=vol;chao.g.gain.setTargetAtTime(vol,cx.currentTime,.6)}return}
  if(chao?.g){const v=chao;v.g.gain.setTargetAtTime(0,cx.currentTime,.5);v.s.stop(cx.currentTime+3)}const eu=chao={id,vol};if(!id)return;Promise.resolve(pede('LUGAR',id,0)).then(o=>{if(chao!==eu)return;const s=cx.createBufferSource(),g=cx.createGain();s.buffer=o.b;s.loop=true;g.gain.value=0;s.connect(g);g.connect(busA);s.start(0,Math.random()*o.b.duration);g.gain.setTargetAtTime(eu.vol,cx.currentTime,.9);eu.s=s;eu.g=g})};
 B.eco=v=>{B.molhado=v;if(cx)molha.gain.setTargetAtTime(.35+v*1.3,cx.currentTime,.4)};
 B.abafa=k=>{if(cx)abafa.frequency.setTargetAtTime(k?620:18000,cx.currentTime,k?.05:.22)};
 B.memoria=()=>[...am.values()].reduce((s,o)=>s+o.peso,0);
 return B;
})();
const som=(n,vol,tom)=>BANDA.som(n,vol,tom),acordaSom=()=>BANDA.liga(),volumeSom=()=>BANDA.volumes();
