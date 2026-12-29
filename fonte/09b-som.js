/* ---------- os instrumentos: som calculado conta por conta, sem gravação nenhuma. Nada aqui depende do navegador, então um ajudante (Worker) faz a conta ---------- */
function fazTimbre(SR){
 const P2=Math.PI*2;let sem=7;const r=()=>{sem=(Math.imul(sem,1664525)+1013904223)|0;return(sem>>>0)/2147483648-1};
 const hz=m=>440*2**((m-69)/12);
 /* ferramentas de quem escreve amostra por amostra: filtros e osciladores que lembram onde pararam */
 function caixa(){
  const l=[],b=[],f=[];
  return{r,lp:(i,x,q)=>{const a=1-Math.exp(-P2*q/SR);return l[i]=(l[i]||0)+a*(x-(l[i]||0))},hp(i,x,q){return x-this.lp(i,x,q)},
   bp:(i,x,q,k=2)=>{const s=b[i]||(b[i]=[0,0]),g=2*Math.sin(Math.PI*Math.min(q,SR*.2)/SR);s[0]+=g*s[1];const h=x-s[0]-s[1]/k;s[1]+=g*h;return s[1]/k},
   s:(i,q)=>Math.sin(f[i]=(f[i]||0)+P2*q/SR),w:(i,q)=>{f[i]=((f[i]||0)+q/SR)%1;return f[i]*2-1},t:(i,q)=>{f[i]=((f[i]||0)+q/SR)%1;return 1-4*Math.abs(f[i]-.5)},q:(i,q,c=.5)=>{f[i]=((f[i]||0)+q/SR)%1;return f[i]<c?1:-1}};
 }
 const env=(t,a,d)=>t<0?0:Math.min(1,t/a)*Math.exp(-t/d);
 function faz(d,fn,s){if(s)sem=s;const n=d*SR|0,o=new Float32Array(n),c=caixa();for(let i=0;i<n;i++)o[i]=fn(i/SR,c,i/n);const f=Math.min(n,160);for(let i=0;i<f;i++)o[n-1-i]*=i/f;return o}
 const nivela=(o,v)=>{let m=1e-9;for(const x of o)m=Math.max(m,Math.abs(x));for(let i=0;i<o.length;i++)o[i]*=v/m;return o};
 const forca=(o,v,a=0,b=o.length)=>{let s=0;for(let i=a;i<b;i++)s+=o[i]*o[i];const k=v/Math.sqrt(s/(b-a)+1e-12);for(let i=0;i<o.length;i++)o[i]*=k;return o};
 /* uma volta de onda feita de harmônicos */
 const N=2048;function volta(f,h){const w=new Float32Array(N+1),K=Math.min(40,Math.floor(SR*.45/f));for(let k=1;k<=K;k++){const a=h(k,f*k);if(a<.0008)continue;const fa=k*k*1.7;for(let i=0;i<=N;i++)w[i]+=a*Math.sin(P2*k*i/N+fa)}return w}
 const pico=(f,c,l,g)=>g*Math.exp(-((Math.log2(f/c)/l)**2));
 /* som que dura: um pedaço de ataque e um pedaço que emenda nele mesmo sem ninguém notar */
 function dura(f,{h,det=[0],oit=[],vib,sopro=0,cs=2400,ata,L=2,A=.18,rms=.2}){
  const l=L*SR|0,a=A*SR|0,o=new Float32Array(a+l),w=volta(f,h),ws=ata?volta(f,ata):null,Tp=l/SR;
  for(const[j,q]of[...det.map(d=>[2**(d/1200),1]),...oit.map(([k,g])=>[k,g])].entries()){
   const fr=Math.max(1,Math.round(f*q[0]*Tp))/Tp,rv=vib?Math.round((vib[0]+j*.35)*Tp)/Tp:0,dv=vib?fr*(2**(vib[1]/1200)-1)/rv/P2:0,p0=j*.37;
   for(let i=-a;i<l;i++){const t=(i+l)/SR,ph=fr*t+p0+(vib?dv*Math.sin(P2*rv*t+j*2.1):0),x=(ph-Math.floor(ph))*N,k=x|0,z=x-k;let y=w[k]+(w[k+1]-w[k])*z;if(ws&&i<0){const u=Math.min(1,(i+a)/(a*.8));y=(ws[k]+(ws[k+1]-ws[k])*z)*(1-u)+y*u}o[i+a]+=y*q[1]}
  }
  forca(o,rms,a);
  if(sopro){const c=caixa(),n=new Float32Array(l),x=l>>3;for(let i=0;i<l+x;i++){const s=c.bp(0,r(),f*1.02,9)*2.2+c.bp(1,r(),cs,1.2)*.5;if(i<l)n[i]=s;else{const u=(i-l)/x;n[i-l]=n[i-l]*Math.sqrt(u)+s*Math.sqrt(1-u)}}forca(n,rms*sopro);for(let i=0;i<o.length;i++){const q=(i-a+l)%l;o[i]+=n[q]*(i<a?1+2.4*(1-i/a):1)}}
  return{d:o,l0:a,l1:a+l};
 }
 /* corda beliscada: um estalo que fica dando volta e perdendo o brilho */
 function corda(f,d,{br=.5,am=.996,pos=.18,det=[0],oit=0,zum=0,cor=0}={}){
  const n=d*SR|0,o=new Float32Array(n);
  [...det.map(c=>f*2**(c/1200)),...(oit?[f*2]:[])].forEach((q,j)=>{
   const S=1-br,L=SR/q,m=Math.max(2,Math.floor(L-S-.2)),fr=L-S-m,C=(1-fr)/(1+fr),b=new Float32Array(m);let lp=0;for(let i=0;i<m;i++){lp+=(.25+br*.6)*(r()-lp);b[i]=lp}
   const pp=Math.max(1,Math.floor(m*pos)),e=b.map((x,i)=>x-b[(i+pp)%m]*.8);let k=0,x1=0,ax=0,ay=0;const g=am**(1/Math.sqrt(q/196)),v=j===det.length?oit:1;
   for(let i=0;i<n;i++){const x=e[k],y=g*((1-S)*x+S*x1);x1=x;const z=C*y+ax-C*ay;ax=y;ay=z;e[k]=z;k=k+1===m?0:k+1;o[i]+=x*v}});
  if(zum)for(let i=0;i<n;i++)o[i]=Math.tanh(o[i]*zum)*(.7+.3*Math.sign(o[i]));
  if(cor){const c=caixa();for(let i=0;i<n;i++)o[i]=o[i]*.62+c.bp(0,o[i],210,2)*.5+c.bp(1,o[i],430,2)*.4}
  const f0=Math.min(60,n),f1=Math.min(n,SR*.12|0);for(let i=0;i<f0;i++)o[i]*=i/f0;for(let i=0;i<f1;i++)o[n-1-i]*=i/f1;return o;
 }
 const partes=(d,ps,c)=>faz(d,(t,k)=>{let s=0;for(const[q,a,e]of ps)s+=a*Math.sin(P2*q*t)*Math.exp(-t/e);return s*Math.min(1,t*900)+(c?c(t,k):0)});
 const vogal=(f,v)=>v.reduce((s,[c,l,g])=>s+pico(f,c,l,g),.012);
 /* ---- os que cantam. Cada um devolve as amostras de uma nota ---- */
 const TOM={
  sanfona:f=>dura(f,{h:(k,q)=>k**-.72*(k%2?1:.78)/(1+(q/2900)**2.2)*(1+pico(q,1050,.5,.8)+pico(q,2300,.35,.5)),det:[-5,0,7],oit:[[.5,.28]],A:.05,rms:.2}),
  pifano:f=>dura(f,{h:(k)=>[0,1,.3,.12,.05,.02][k]||0,vib:[5.2,13],sopro:.2,cs:3600,A:.12,rms:.2}),
  assobio:f=>dura(f,{h:(k)=>[0,1,.04,.02][k]||0,vib:[5.6,22],sopro:.13,cs:5200,A:.1,rms:.19}),
  rabeca:f=>dura(f,{h:(k,q)=>1/k**.95*(.5+pico(q,470,.35,1.1)+pico(q,980,.4,.9)+pico(q,2300,.5,.8))/(1+(q/4600)**3),vib:[5.6,11],det:[0,4],sopro:.09,cs:3000,A:.14,rms:.2,ata:(k,q)=>1/k**1.5/(1+(q/1500)**2)}),
  coro:f=>dura(f,{h:(k,q)=>k**-.5*vogal(q,[[430,.42,1],[840,.36,.62],[2550,.3,.1],[3300,.3,.05]]),det:[-11,-3,5,13],vib:[4.8,17],sopro:.06,cs:1800,L:3,A:.2,rms:.2}),
  aboio:f=>dura(f,{h:(k,q)=>k**-.45*vogal(q,[[560,.42,1],[1000,.34,.8],[2600,.28,.22]]),det:[0,6],vib:[5.1,26],sopro:.07,cs:2000,L:2,A:.2,rms:.2}),
  metais:f=>dura(f,{h:(k,q)=>k**-.5/(1+(q/1900)**2.4),ata:(k,q)=>k**-.9/(1+(q/800)**2.4),det:[-6,0,5],vib:[4.6,5],A:.09,rms:.2}),
  tuba:f=>dura(f,{h:(k,q)=>k**-.7/(1+(q/620)**2.2),ata:(k,q)=>k**-1.1/(1+(q/300)**2.2),det:[0,3],A:.07,rms:.23}),
  bordao:f=>dura(f,{h:(k,q)=>k**-1.3/(1+(q/900)**2),det:[-4,0,5],oit:[[1.5,.35]],vib:[.5,6],L:4,A:.3,rms:.2}),
  viola:f=>({d:nivela(corda(f,f>500?1.7:2.4,{br:.62,am:.9955,pos:.13,det:[-3,4],oit:f<200?.55:0,cor:1}),.85)}),
  baixo:f=>({d:nivela(corda(f,1.5,{br:.24,am:.9935,pos:.3,det:[0]}),.9)}),
  berimbau:f=>({d:nivela(corda(f,1.6,{br:.8,am:.997,pos:.08,zum:3,cor:1}),.75)}),
  marimba:f=>({d:nivela(partes(.9,[[f,1,.24],[f*3.93,.34,.05],[f*9.2,.12,.02]],(t,c)=>c.lp(0,c.r(),1600)*.5*Math.exp(-t/.006)),.85)}),
  caixinha:f=>({d:nivela(partes(1.7,[[f,1,.5],[f*2.01,.22,.3],[f*5.4,.2,.07],[f*8.9,.07,.03]]),.8)}),
  sino:f=>({d:nivela(partes(3.2,[[f*.5,.55,1.6],[f,.9,1.05],[f*1.19,.5,.9],[f*1.5,.25,.7],[f*2,.6,.6],[f*2.51,.25,.35],[f*3.01,.2,.3],[f*4.17,.12,.18]],(t,c)=>c.bp(0,c.r(),f*5,3)*.4*Math.exp(-t/.012)),.8)}),
  choca:f=>({d:nivela(partes(1,[[f,1,.3],[f*1.47,.7,.2],[f*2.09,.55,.16],[f*2.76,.3,.1],[f*3.91,.2,.06]],(t,c)=>c.bp(0,c.r(),f*4,2)*.5*Math.exp(-t/.01)),.75)})
 };
 /* ---- os que batem. Cada letra é um jeito de bater ---- */
 const pele=(d,a,b,q,e,est=0,n=0,cn=900)=>faz(d,(t,c)=>c.s(0,b+(a-b)*Math.exp(-t/q))*env(t,.0015,e)+(n?c.lp(0,c.r(),cn)*n*Math.exp(-t/.018):0)+(est?c.hp(1,c.r(),2400)*est*Math.exp(-t/.007):0));
 const BATE={
  zabumba:{X:()=>nivela(pele(.55,128,57,.035,.17,.12,.5),.95),x:()=>nivela(pele(.4,112,58,.03,.11,.06,.3),.6),b:()=>nivela(faz(.12,(t,c)=>c.bp(0,c.r(),1900,1.4)*env(t,.0006,.018)+c.s(1,310)*.4*Math.exp(-t/.02)),.62)},
  alfaia:{X:()=>nivela(pele(.7,150,68,.03,.2,.16,.7,1300),.95),x:()=>nivela(pele(.45,140,72,.025,.11,.1,.5,1200),.55),b:()=>nivela(faz(.09,(t,c)=>c.bp(0,c.r(),1300,3)*env(t,.0005,.014)+c.s(1,620)*.5*Math.exp(-t/.012)),.6)},
  tambor:{X:()=>nivela(pele(.7,118,74,.05,.22,.05,.6,700),.9),x:()=>nivela(pele(.4,190,128,.03,.09,.08,.5,1500),.55)},
  caixa:{X:()=>nivela(faz(.24,(t,c)=>c.hp(0,c.r(),1300)*env(t,.0006,.062)+c.s(1,196)*.55*Math.exp(-t/.035)+c.s(2,330)*.3*Math.exp(-t/.02)),.7),x:()=>nivela(faz(.12,(t,c)=>c.hp(0,c.r(),1900)*env(t,.0006,.026)+c.s(1,210)*.2*Math.exp(-t/.02)),.26),r:()=>nivela(faz(.3,(t,c)=>c.hp(0,c.r(),1500)*(.55+.45*Math.sin(P2*27*t))*Math.min(1,t*9)*(1-t/.3)),.34)},
  triangulo:{c:()=>nivela(faz(.07,(t,c)=>(c.s(0,4870)+.8*c.s(1,6930)+.6*c.s(2,9120)+.4*c.s(3,11800))*env(t,.0006,.013)+c.hp(4,c.r(),6000)*.4*Math.exp(-t/.004)),.42),O:()=>nivela(faz(.7,(t,c)=>(c.s(0,4850)+.8*c.s(1,6910)+.55*c.s(2,9090)+.4*c.s(3,11760)+.3*c.s(4,3120))*env(t,.0008,.16)),.5)},
  pandeiro:{X:()=>nivela(faz(.2,(t,c)=>c.bp(0,c.r(),900,1)*env(t,.0006,.02)*1.4+c.hp(1,c.r(),5200)*env(t,.001,.05)*.7),.62),x:()=>nivela(faz(.09,(t,c)=>c.hp(1,c.r(),5600)*env(t,.002,.024)),.24),o:()=>nivela(faz(.3,(t,c)=>c.s(0,96+40*Math.exp(-t/.03))*env(t,.001,.09)+c.hp(1,c.r(),6000)*.12*Math.exp(-t/.03)),.62)},
  ganza:{X:()=>nivela(faz(.09,(t,c)=>c.bp(0,c.r(),6200,1.1)*Math.sin(Math.min(1,t/.045)*Math.PI*.5)*Math.exp(-Math.max(0,t-.03)/.016)),.42),x:()=>nivela(faz(.07,(t,c)=>c.bp(0,c.r(),7000,1.1)*Math.sin(Math.min(1,t/.03)*Math.PI*.5)*Math.exp(-Math.max(0,t-.02)/.012)),.2)},
  maraca:{X:()=>nivela(faz(.16,(t,c)=>c.bp(0,c.r()*(c.r()>.2?1:.15),3600,1.6)*env(t,.012,.04)),.5),x:()=>nivela(faz(.1,(t,c)=>c.bp(0,c.r()*(c.r()>.3?1:.1),4200,1.6)*env(t,.01,.02)),.24)},
  guizo:{X:()=>nivela(faz(.5,(t,c)=>c.hp(0,c.r(),4200)*(.5+.5*Math.sin(P2*31*t))*env(t,.03,.16)),.42),x:()=>nivela(faz(.12,(t,c)=>c.hp(0,c.r(),4600)*env(t,.004,.03)),.22)},
  agogo:{1:()=>nivela(partes(.5,[[1180,1,.11],[1770,.5,.08],[3150,.35,.05],[4420,.2,.03]]),.42),2:()=>nivela(partes(.5,[[790,1,.13],[1190,.5,.1],[2110,.35,.06],[3020,.2,.03]]),.45)},
  palmas:{X:()=>nivela(faz(.16,(t,c)=>c.bp(0,c.r(),1350,1.5)*(env(t,.0008,.007)+env(t-.011,.0008,.008)+env(t-.023,.0008,.034))),.55)},
  matraca:{X:()=>nivela(faz(.09,(t,c)=>(c.s(0,1240)+.7*c.s(1,1910)+.4*c.s(2,2870))*env(t,.0004,.012)+c.bp(3,c.r(),2300,2)*.6*Math.exp(-t/.006)),.5),x:()=>nivela(faz(.07,(t,c)=>(c.s(0,1040)+.6*c.s(1,1630))*env(t,.0004,.01)),.26)},
  bloco:{X:()=>nivela(partes(.12,[[820,1,.022],[1540,.5,.012]]),.5),x:()=>nivela(partes(.1,[[610,1,.02],[1190,.4,.01]]),.34)},
  prato:{X:()=>nivela(faz(1.6,(t,c)=>(c.hp(0,c.r(),4800)+.25*c.q(1,3170)*c.q(2,4310))*env(t,.002,.42)),.4)},
  peito:{X:()=>nivela(faz(.3,(t,c)=>c.s(0,46+30*Math.exp(-t/.03))*env(t,.006,.07)),.9),x:()=>nivela(faz(.25,(t,c)=>c.s(0,52+26*Math.exp(-t/.02))*env(t,.006,.05)),.6)}
 };
 /* ---- os barulhos do jogo: [segundos, volume, conta]. c.r é chiado; c.s, c.t, c.w são tons ---- */
 const q=(a,b,u)=>a*(b/a)**u,bate=(t,f,g,d)=>[f,g,d],sinos=(t,c,l,k=0)=>l.reduce((s,[f,a,d,at=0],i)=>s+(t<at?0:a*c.s(k+i,f)*env(t-at,.0015,d)),0);
 const nota=(t,c,i,at,f,d,a=1)=>t<at?0:a*(c.s(i,f)+.28*c.s(i+20,f*2)+.1*c.s(i+40,f*3.01))*env(t-at,.004,d);
 const RUIDO={
  passo:[.07,.14,(t,c)=>c.lp(0,c.r(),760)*env(t,.002,.014)+c.s(1,120)*.3*Math.exp(-t/.016)],
  pulo:[.16,.2,(t,c,u)=>c.bp(0,c.r(),q(420,1500,u),1.4)*env(t,.012,.05)+c.t(1,q(170,330,u))*.35*env(t,.01,.05)],
  asa:[.22,.24,(t,c)=>c.bp(0,c.r(),700,1)*(env(t,.02,.03)+.8*env(t-.09,.02,.035))],
  pouso:[.14,.24,(t,c)=>c.s(0,70+60*Math.exp(-t/.02))*env(t,.002,.04)+c.lp(1,c.r(),1100)*.5*env(t,.002,.02)],
  golpe:[.15,.24,(t,c,u)=>c.bp(0,c.r(),u<.4?q(1100,3600,u/.4):q(3600,900,(u-.4)/.6),1.5)*Math.sin(Math.PI*u)**1.4],
  golpeFogo:[.3,.34,(t,c,u)=>c.bp(0,c.r(),q(2600,500,u),1.1)*Math.sin(Math.PI*Math.min(1,u*1.5))+c.lp(1,c.r(),300)*1.6*env(t,.03,.08)+(c.r()>.995?c.r()*.8:0)*(1-u)],
  pega:[.16,.5,(t,c)=>c.s(0,85+190*Math.exp(-t/.018))*env(t,.001,.05)+c.bp(1,c.r(),1700,1)*1.1*env(t,.0008,.014)+c.s(2,1320)*.25*Math.exp(-t/.012)],
  pegaFogo:[.34,.55,(t,c)=>c.s(0,80+190*Math.exp(-t/.02))*env(t,.001,.06)+c.bp(1,c.r(),1500,1)*env(t,.001,.016)+c.lp(2,c.r(),900)*1.3*env(t-.02,.02,.09)],
  // os poderes: a mão que gruda, o fôlego que acaba, a gaveta que fecha, os fogos
  cola:[.09,.2,(t,c)=>c.bp(0,c.r(),1900,1.2)*env(t,.0008,.012)+c.s(1,240)*.5*Math.exp(-t/.014)],
  cansa:[.42,.3,(t,c,u)=>c.bp(0,c.r(),q(1500,500,u),1.4)*Math.sin(Math.PI*u)**.7+c.t(1,q(300,150,u))*.3*(1-u)],
  gaveta:[.3,.42,(t,c,u)=>c.bp(0,c.r(),q(900,2300,Math.min(1,u*2.4)),1.2)*(t<.12?1:0)*Math.min(1,t*60)+c.lp(1,c.r(),1500)*1.2*env(t-.12,.0006,.02)+c.s(2,210)*.7*env(t-.12,.0008,.03)],
  abre:[.2,.34,(t,c,u)=>c.bp(0,c.r(),q(2200,1000,u),1.2)*env(t,.004,.04)+c.lp(1,c.r(),1300)*env(t-.05,.0006,.02)],
  raspa:[.16,.14,(t,c,u)=>c.bp(0,c.r(),1300,2)*Math.sin(Math.PI*u)],
  chia:[.26,.26,(t,c,u)=>c.hp(0,c.r(),3600)*(.6+.4*Math.sin(P2*47*t))*Math.sin(Math.PI*u)],
  apito:[.62,.24,(t,c,u)=>c.s(0,q(900,2900,u)+50*Math.sin(P2*22*t))*.6*Math.min(1,t*30)*(1-u*.6)+c.hp(1,c.r(),4200)*.35*(1-u)],
  papoco:[.5,.7,(t,c,u)=>c.s(0,60+150*Math.exp(-t/.02))*env(t,.0008,.07)+c.lp(1,c.r(),q(5200,600,u))*1.2*env(t,.0006,.05)+(c.r()>.985?c.r()*.7:0)*(1-u)],
  papocao:[1,.75,(t,c,u)=>c.s(0,46+150*Math.exp(-t/.03))*env(t,.001,.14)+c.lp(1,c.r(),q(5200,400,u))*1.2*env(t,.0008,.12)+(t>.09?(c.r()>.97?c.r():0)*(1-u)*.8:0)],
  rebate:[.4,.42,(t,c)=>sinos(t,c,[[1870,1,.09],[2830,.7,.07],[4310,.5,.05],[6120,.3,.03]])+c.hp(9,c.r(),3000)*.7*env(t,.0006,.008)],
  tinido:[.34,.3,(t,c)=>sinos(t,c,[[2640,1,.08],[3960,.6,.06],[5420,.4,.04]])+c.hp(9,c.r(),4000)*.4*env(t,.0006,.006)],
  dano:[.42,.75,(t,c,u)=>c.s(0,q(190,52,Math.min(1,u*2)))*env(t,.001,.12)+c.lp(1,c.r(),1300)*1.1*env(t,.001,.04)+c.bp(2,c.r(),2600,2)*.7*(env(t,.001,.01)+.7*env(t-.05,.001,.012)+.5*env(t-.09,.001,.012))],
  foge:[.95,.34,(t,c,u)=>c.t(0,q(420,1350,u**1.6)+30*Math.sin(P2*13*t))*.4*Math.min(1,t*12)*(1-u)+c.lp(1,c.r(),1200)*.9*(1-u)*(Math.sin(P2*17*t)>.55?1:0)],
  morre:[.38,.42,(t,c,u)=>c.t(0,q(620,110,u**.7))*env(t,.002,.11)+c.bp(1,c.r(),q(2600,500,u),1)*env(t,.001,.07)+c.s(2,90)*.5*env(t,.002,.06)],
  gole:[.52,.4,(t,c,u)=>[0,.16,.32].reduce((s,a,i)=>s+(t<a?0:(c.s(1+i,q(250+i*22,640+i*46,Math.min(1,(t-a)*11)))*.9+c.bp(i,c.r(),q(700,1700,Math.min(1,(t-a)*9)),2)*.4)*env(t-a,.008,.045)),0)],
  refresca:[.9,.3,(t,c,u)=>sinos(t,c,[[784,.8,.16],[1175,.7,.2,.07],[1568,.6,.24,.14]],1)+c.hp(0,c.r(),5200)*.16*env(t,.05,.16)+c.bp(1,c.r(),q(900,2600,u),1.2)*.25*env(t,.02,.1)],
  cura:[1,.4,(t,c)=>c.bp(0,c.r(),4300,1)*.6*(t<.16?Math.min(1,t*30)*(1-t/.2):0)+c.lp(1,c.r(),700)*.5*env(t-.14,.05,.16)+[[0,392],[.07,494],[.14,587],[.21,784]].reduce((s,[a,f],i)=>s+nota(t,c,3+i,.14+a,f,.26,.24),0)],
  visagem:[.75,.32,(t,c,u)=>(c.bp(0,c.r(),q(520,1250,Math.sin(Math.PI*u)),9)*1.6+c.s(1,q(660,440,u)+14*Math.sin(P2*6*t))*.35)*Math.sin(Math.PI*u)],
  carreira:[.24,.28,(t,c,u)=>c.bp(0,c.r(),q(900,2600,u),1.1)*env(t,.01,.07)+c.lp(1,c.r(),500)*.8*env(t,.004,.05)],
  tampa:[.95,.5,(t,c,u)=>c.lp(0,c.r(),420)*(1.2+.8*Math.sin(P2*9*t))*Math.min(1,t*8)*(1-u)+c.s(1,58)*.8*env(t-.62,.002,.1)],
  pronta:[.5,.24,(t,c)=>sinos(t,c,[[1318,1,.12],[1976,.6,.1,.03],[2637,.4,.09,.06]])],
  riscada:[.55,.55,(t,c,u)=>c.bp(0,c.r(),q(4200,420,u**.7),1)*env(t,.02,.16)*1.3+c.lp(1,c.r(),260)*2*env(t,.02,.16)+c.s(2,q(150,48,u))*.6*env(t,.004,.14)],
  acende:[.6,.36,(t,c)=>c.bp(0,c.r(),4600,.9)*(t<.13?Math.min(1,t*40)*(.6+.4*Math.sin(P2*60*t)):0)+c.lp(1,c.r(),1100)*1.4*env(t-.11,.03,.13)],
  agua:[.6,.36,(t,c,u)=>c.bp(0,c.r(),q(620,2100,Math.min(1,u*2)),1)*env(t,.006,.11)+[.12,.2,.27,.36].reduce((s,a,i)=>s+(t<a?0:c.s(3+i,q(380+i*90,1000+i*120,Math.min(1,(t-a)*14)))*.3*env(t-a,.004,.03)),0)],
  zabumba:[.55,.6,(t,c)=>c.s(0,57+70*Math.exp(-t/.035))*env(t,.0015,.17)+c.lp(1,c.r(),900)*.4*env(t,.001,.016)],
  racha:[.7,.6,(t,c)=>c.s(0,46+60*Math.exp(-t/.05))*env(t,.002,.16)+c.bp(1,c.r(),1500,1)*[0,.05,.09,.17,.24,.36].reduce((s,a)=>s+env(t-a,.0008,.014),0)+c.lp(2,c.r(),600)*.8*env(t,.01,.2)],
  cai:[.7,.42,(t,c)=>c.lp(0,c.r(),1300)*[0,.07,.16,.22,.31,.42,.5].reduce((s,a,i)=>s+env(t-a,.001,.02)*(1-i*.1),0)+c.lp(1,c.r(),240)*1.2*env(t,.02,.2)],
  segredo:[1.5,.36,(t,c)=>[[0,587],[.12,740],[.24,831],[.36,1175]].reduce((s,[a,f],i)=>s+nota(t,c,i,a,f,.34,.4),0)],
  pilao:[.5,.72,(t,c)=>c.s(0,44+88*Math.exp(-t/.03))*env(t,.001,.15)+c.lp(1,c.r(),1500)*env(t,.001,.03)],
  fogo:[.5,.34,(t,c,u)=>c.lp(0,c.r(),q(1700,300,u))*env(t,.03,.15)*1.4+(c.r()>.993?c.r()*.7:0)*(1-u)],
  faisca:[.3,.34,(t,c,u)=>c.bp(0,c.r(),q(5200,1700,u),1)*env(t,.004,.05)+c.s(1,q(900,200,u))*.5*env(t,.002,.04)+c.lp(2,c.r(),700)*env(t-.03,.01,.05)],
  labareda:[.85,.5,(t,c,u)=>c.lp(0,c.r(),q(500,2400,Math.sin(Math.PI*u)))*Math.sin(Math.PI*u)**.7*1.3+c.lp(1,c.r(),130)*3*env(t,.05,.3)],
  sobe:[.5,.26,(t,c,u)=>c.t(0,q(220,660,u))*.5*Math.sin(Math.PI*u)+c.bp(1,c.r(),q(500,1800,u),2)*Math.sin(Math.PI*u)],
  pisada:[.8,.8,(t,c,u)=>c.s(0,40+110*Math.exp(-t/.04))*env(t,.001,.2)+c.lp(1,c.r(),q(2600,240,u))*1.3*env(t,.002,.16)],
  estala:[.18,.3,(t,c)=>c.bp(0,c.r(),2900,1.4)*(env(t,.0005,.006)+.7*env(t-.04,.0005,.006)+.5*env(t-.07,.0005,.008))+c.s(1,700)*.3*Math.exp(-t/.01)],
  porta:[.8,.46,(t,c)=>c.w(0,46+16*Math.sin(P2*1.3*t))*.18*c.bp(1,c.r(),700,3)*6*(t<.5?Math.min(1,t*9):0)+c.s(2,92)*env(t-.52,.001,.07)+c.lp(3,c.r(),900)*.8*env(t-.52,.001,.03)],
  caco:[.55,.4,(t,c)=>sinos(t,c,[[1730,.8,.05],[2410,.7,.05,.02],[3190,.6,.04,.05],[2080,.6,.05,.09],[4020,.4,.03,.12],[2860,.4,.04,.17],[3510,.3,.03,.24]])+c.bp(9,c.r(),2600,.9)*env(t,.0006,.03)],
  vence:[2.6,.5,(t,c)=>[[0,392,.2],[.16,494,.2],[.32,587,.2],[.48,784,.9],[.48,494,.9],[.48,587,.9],[1.02,698,.35],[1.2,784,1.1],[1.2,587,1.1],[1.2,494,1.1]].reduce((s,[a,f,d],i)=>s+nota(t,c,i,a,f,d,.3),0)],
  portao:[.85,.7,(t,c)=>c.s(0,42+60*Math.exp(-t/.04))*env(t,.001,.2)+c.lp(1,c.r(),1100)*env(t,.001,.05)+sinos(t,c,[[233,.3,.16,.02],[349,.22,.14,.02],[517,.18,.1,.06]],2)],
  tesouro:[2.4,.42,(t,c)=>[[0,392],[.1,494],[.2,587],[.3,740],[.42,784],[.6,988],[.78,1175],[1,1568]].reduce((s,[a,f],i)=>s+nota(t,c,i,a,f,.5,.26),0)],
  caudinha:[.9,.34,(t,c)=>[[0,784],[.08,988],[.16,880],[.26,1175]].reduce((s,[a,f],i)=>s+nota(t,c,i,a,f,.2,.36),0)],
  mordida:[.16,.42,(t,c)=>c.bp(0,c.r(),1500,1.4)*(env(t,.0006,.008)+env(t-.045,.0006,.01))*1.4+c.s(1,150)*.7*env(t-.04,.001,.025)],
  guincho:[.24,.24,(t,c,u)=>c.t(0,(u<.4?q(1700,2700,u/.4):q(2700,1500,(u-.4)/.6))+70*Math.sin(P2*40*t))*Math.sin(Math.PI*u)**.6],
  arremesso:[.2,.26,(t,c,u)=>c.bp(0,c.r(),q(600,2300,u),1.6)*Math.sin(Math.PI*u)],
  rola:[.7,.4,(t,c,u)=>c.lp(0,c.r(),330)*(1+Math.sin(P2*(11+u*8)*t))*Math.min(1,t*12)*(1-u)*1.4],
  batida:[.34,.55,(t,c)=>c.s(0,52+80*Math.exp(-t/.025))*env(t,.001,.09)+c.lp(1,c.r(),1200)*.8*env(t,.001,.03)],
  zumbido:[.5,.22,(t,c,u)=>c.lp(0,c.w(1,190+26*Math.sin(P2*7*t)+40*u),1900)*Math.sin(Math.PI*u)*(.7+.3*Math.sin(P2*31*t))],
  berro:[.65,.42,(t,c,u)=>{const f=u<.25?q(130,220,u*4):q(220,95,(u-.25)/.75),x=c.w(0,f)*.8+c.r()*.45;return(c.bp(1,x,620,3)+c.bp(2,x,1150,3)*.7)*2*Math.min(1,t*30)*(1-u)**.8*(.75+.25*Math.sin(P2*38*t))}],
  lingua:[.22,.3,(t,c,u)=>c.s(0,q(260,900,u))*.7*Math.sin(Math.PI*u)+c.bp(1,c.r(),q(700,2400,u),3)*.8*Math.sin(Math.PI*u)],
  coaxa:[.42,.34,(t,c,u)=>c.lp(0,c.w(1,118+34*u),1300)*(Math.sin(P2*34*t)>-.2?1:.15)*Math.sin(Math.PI*u)**.6],
  bolha:[.16,.26,(t,c,u)=>c.s(0,q(300,1050,u))*Math.sin(Math.PI*u)],
  tapa:[.1,.42,(t,c)=>c.bp(0,c.r(),1500,1)*env(t,.0006,.014)*1.5],
  grasno:[.4,.3,(t,c,u)=>c.bp(0,c.w(1,q(760,480,u))+c.r()*.5,1350,2)*1.4*(.55+.45*Math.sin(P2*47*t))*Math.sin(Math.PI*u)**.5],
  madeira:[.16,.4,(t,c)=>sinos(t,c,[[430,1,.03],[910,.6,.02],[1520,.4,.012]])+c.lp(9,c.r(),1700)*.5*env(t,.0006,.008)],
  pio:[.3,.2,(t,c)=>c.s(0,t<.12?q(2500,3500,t/.12):q(2900,3700,(t-.12)/.18))*(env(t,.01,.04)+env(t-.13,.01,.05))],
  guizo:[.6,.3,(t,c,u)=>c.hp(0,c.r(),4000)*(.5+.5*Math.sin(P2*29*t))*Math.min(1,t*9)*(1-u)],
  moeda:[.34,.22,(t,c)=>sinos(t,c,[[1568,1,.05],[2093,1,.1,.05],[4186,.3,.05,.05]])],
  teia:[.28,.26,(t,c,u)=>c.s(0,q(2400,900,u))*.5*env(t,.002,.06)+c.bp(1,c.r(),q(5000,1500,u),2)*env(t,.004,.05)],
  sopro:[.8,.32,(t,c,u)=>c.bp(0,c.r(),q(420,1200,Math.sin(Math.PI*u)),1)*Math.sin(Math.PI*u)*1.3],
  assobio:[.7,.2,(t,c,u)=>c.s(0,(u<.35?q(1300,1980,u/.35):u<.6?1980:q(1980,1480,(u-.6)/.4))+16*Math.sin(P2*6*t))*Math.sin(Math.PI*u)**.5+c.bp(1,c.r(),1800,6)*.15*Math.sin(Math.PI*u)],
  chocalho:[.34,.26,(t,c)=>c.bp(0,c.r(),5200,1.2)*[0,.09,.18].reduce((s,a)=>s+env(t-a,.012,.018),0)*1.4],
  rasga:[.45,.38,(t,c,u)=>c.bp(0,c.r()*(c.r()>-.1+u*.5?1:.1),q(1700,4200,u),1)*Math.min(1,t*30)*(1-u)*1.4],
  chicote:[.26,.46,(t,c,u)=>c.bp(0,c.r(),q(700,4200,Math.min(1,u*2.2)),2)*(u<.45?u*1.4:0)+c.hp(1,c.r(),1800)*1.3*env(t-.12,.0005,.014)],
  papel:[.36,.24,(t,c)=>c.bp(0,c.r(),4200,.9)*[0,.06,.13,.21].reduce((s,a,i)=>s+env(t-a,.008,.02)*(1-i*.16),0)],
  amola:[1.1,.32,(t,c,u)=>(c.bp(0,c.r(),4700,6)*2+c.bp(1,c.r(),2900,5))*(.6+.4*Math.sin(P2*13*t))*Math.sin(Math.PI*Math.min(1,u*1.2))],
  sineta:[1.5,.34,(t,c)=>[0,.22,.44].reduce((s,a,i)=>s+sinos(t-a<0?-1:t-a,c,[[1245,.7,.22],[1870,.5,.16],[3080,.35,.1],[4490,.2,.06]],i*5),0)],
  buzina:[.7,.26,(t,c)=>{const on=t<.22||t>.32&&t<.6;return on?c.lp(0,c.q(1,311)*.6+c.q(2,392)*.5,1500):c.lp(0,0,1500)}],
  motor:[1.9,.34,(t,c,u)=>c.lp(0,c.w(1,34+u*16)*(1+.4*c.r()),420)*1.8*Math.min(1,t*5)*Math.min(1,(1-u)*5)],
  rede:[.75,.26,(t,c,u)=>c.bp(0,c.w(1,82+44*Math.sin(Math.PI*u)),900,5)*1.2*Math.sin(Math.PI*u)**2+c.lp(2,c.r(),600)*.4*Math.sin(Math.PI*u)],
  letra:[.03,.07,(t,c)=>c.s(0,880)*env(t,.001,.007)+c.r()*.2*Math.exp(-t/.003)],
  // o passo de quem tem tamanho de gente, e quem geme atrás do reboco
  passada:[1.1,.9,(t,c)=>c.s(0,30+70*Math.exp(-t/.05))*env(t,.002,.3)+c.lp(1,c.r(),420)*1.5*env(t,.003,.14)+c.lp(2,c.r(),2200)*.25*env(t-.05,.002,.05)],
  gemido:[1.8,.34,(t,c,u)=>{const f=u<.3?q(300,430,u/.3):q(430,250,(u-.3)/.7),x=c.t(0,f+7*Math.sin(P2*5*t));return(c.bp(1,x,700,3)+c.bp(2,x,1100,4)*.5)*Math.sin(Math.PI*u)**.7+c.bp(3,c.r(),900,2)*.12*Math.sin(Math.PI*u)}],
  trovao:[3.4,.7,(t,c,u)=>c.lp(0,c.r(),q(700,90,u))*2.6*Math.min(1,t*20)*(1-u)**1.4*(1+.6*Math.sin(P2*2.3*t+Math.sin(t*7)))]
 };
 /* ---- o som do lugar: roda sem emenda aparente ---- */
 function rodeia(d,fn){const x=.8,o=faz(d+x,fn),n=d*SR|0,m=x*SR|0,z=o.slice(0,n);for(let i=0;i<m;i++){const u=i/m;z[i]=o[i]*Math.sqrt(u)+o[n+i]*Math.sqrt(1-u)}return z}
 const lentoo=(t,a,b,f)=>a+(b-a)*(.5+.5*Math.sin(P2*t*f+Math.sin(P2*t*f*.37)*2)),gota=(t,c,i,a,f)=>t<a?0:c.s(i,q(f,f*1.7,Math.min(1,(t-a)*20)))*env(t-a,.002,.05);
 const LUGAR_SOM={
  vento:()=>forca(rodeia(9,(t,c)=>c.bp(0,c.r(),lentoo(t,260,620,.14),1.2)*lentoo(t,.4,1.2,.1)),.07),
  serra:()=>forca(rodeia(9,(t,c)=>c.bp(0,c.r(),lentoo(t,380,980,.17),1.8)*lentoo(t,.3,1.3,.13)+c.lp(1,c.r(),180)*.4),.08),
  gruta:()=>forca(rodeia(11,(t,c)=>c.lp(0,c.r(),110)*1.1+[[1.1,1150],[3.4,1420],[4.1,980],[6.7,1260],[9.2,1080]].reduce((s,[a,f],i)=>s+gota(t,c,i,a,f)*.8+gota(t,c,i+10,a+.19,f)*.3+gota(t,c,i+20,a+.38,f)*.12,0)),.045),
  noite:()=>forca(rodeia(8,(t,c)=>c.s(0,4150)*.35*(Math.sin(P2*17*t)>.2&&Math.sin(P2*.9*t)>-.1?1:0)+c.s(1,4720)*.22*(Math.sin(P2*21*t)>.3&&Math.sin(P2*.55*t+1)>.1?1:0)+c.bp(2,c.r(),420,1)*.5*lentoo(t,.4,1,.12)),.035),
  mata:()=>forca(rodeia(10,(t,c)=>c.s(0,5200)*.12*(Math.sin(P2*29*t)>0?1:.2)*lentoo(t,.2,1,.21)+[[.8,210],[1.2,214],[3.3,180],[5.1,230],[5.5,226],[8.2,196]].reduce((s,[a,f],i)=>s+(t<a||t>a+.22?0:c.w(3+i,f)*.2*Math.sin((t-a)/.22*Math.PI)*(Math.sin(P2*36*t)>0?1:.2)),0)+c.bp(2,c.r(),700,.8)*.35),.04),
  agua:()=>forca(rodeia(9,(t,c)=>c.bp(0,c.r(),lentoo(t,420,760,.31),1)*lentoo(t,.6,1.1,.23)+c.bp(1,c.r(),1900,2)*.16*lentoo(t,.2,1,.6)),.055),
  fundo:()=>forca(rodeia(11,(t,c)=>c.lp(0,c.r(),150)*1.2+(c.s(1,73.4)+.6*c.s(2,110.1))*.12*lentoo(t,.3,1,.11)+[[2.2,620],[6.3,760],[8.9,540]].reduce((s,[a,f],i)=>s+gota(t,c,4+i,a,f)*.5+gota(t,c,14+i,a+.24,f)*.2,0)),.05),
  fogo:()=>forca(rodeia(7,(t,c)=>c.lp(0,c.r(),380)*lentoo(t,.6,1.1,.6)+(c.r()>.9985?c.r()*2.4:0)),.05),
  sobrado:()=>forca(rodeia(11,(t,c)=>c.bp(0,c.r(),lentoo(t,210,430,.12),2)*lentoo(t,.4,1.2,.1)+[[2.4,.5],[7.6,.7]].reduce((s,[a,d],i)=>s+(t<a||t>a+d?0:c.bp(3+i,c.w(5+i,58+30*Math.sin((t-a)/d*Math.PI)),640,6)*.5*Math.sin((t-a)/d*Math.PI)),0)),.05),
  chuva:()=>forca(rodeia(9,(t,c)=>c.hp(0,c.lp(1,c.r(),5200),900)*lentoo(t,.8,1.1,.2)+(c.r()>.997?c.r()*1.2:0)+c.lp(2,c.r(),260)*.7),.11)
 };
 /* o eco de uma sala: chiado que morre */
 function eco(d,claro){sem=99;const n=d*SR|0,o=[new Float32Array(n),new Float32Array(n)];for(const x of o){const c=caixa();for(let i=0;i<n;i++){const t=i/SR;x[i]=c.lp(0,r(),claro*Math.exp(-t*1.2))*Math.exp(-t*6.2/d)*Math.min(1,t*80)}forca(x,.05)}return o}
 return{SR,hz,TOM,BATE,RUIDO,LUGAR_SOM,eco,nivela,forca,barulho:(n,v)=>{const[d,vol,f]=RUIDO[n];return nivela(faz(d,f,1+v*977+n.length*31),vol)}};
}
