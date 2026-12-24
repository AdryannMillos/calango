/* ---------- materiais: cada um diz o relevo e a cor de um ponto do mundo ---------- */
const MAT={};
function preparaMateriais(){
 const L=lin,mix3=(o,a,b,t)=>{o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t};
 const puxa=(o,b,t)=>{o[0]+=(b[0]-o[0])*t;o[1]+=(b[1]-o[1])*t;o[2]+=(b[2]-o[2])*t};
 /* barro do terreiro: camadas de terra, pedrinhas presas e rachaduras */
 {const a=L('#8e5a3d'),b=L('#ab7650'),c=L('#683c28'),pd=L('#b3a08a'),pe=L('#73635a'),po=L('#c99f70'),po2=L('#a67448');
 MAT.barro={bisel:7,brilho:.05,contorno:(u,v)=>(liso(R.largo,u*.7,v*4)-.5)*5+(liso(R.medio,u*.8,v*.8)-.5)*4,
  altura(u,v){
   const w=liso(R.medio,u*1.1,v*1.1),cam=liso(R.largo,u*.7,v*4+w*26);
   const k=liso(R.seixos.f1,u*1.3,v*1.6),q=ponto(R.seixos.id,u*1.3,v*1.6);
   let h=cam*3.2+w*2.4+liso(R.fino,u*3,v*3)*.55;
   if(q>.66){const t=k/.42;if(t<1)h+=Math.sqrt(1-t*t)*2.6}
   return h-(1-suave(0,.07,lisoG(R.pedras.borda,u*1.9,v*1.3)))*1.5;
  },
  cor(o,u,v,d){
   const w=liso(R.medio,u*1.1,v*1.1),cam=liso(R.largo,u*.7,v*4+w*26);
   mix3(o,a,b,suave(.35,.7,cam));puxa(o,c,suave(.52,.2,liso(R.grosso,u*1.2,v*2.4))*.7);
   const q=ponto(R.seixos.id,u*1.3,v*1.6);if(q>.66&&liso(R.seixos.f1,u*1.3,v*1.6)<.42)puxa(o,q>.84?pd:pe,.75);
   puxa(o,po2,.35*ponto(R.fino,u*2,v*2)*suave(26,4,d));
  },
  topo(o,u,v){mix3(o,po,po2,suave(.3,.75,liso(R.medio,u*1.7,v*3)));const g=liso(R.graos.id,u*6,v*9);puxa(o,pd,suave(.8,.97,g)*.6);puxa(o,c,suave(.22,.05,g)*.5);puxa(o,c,(1-suave(0,.05,liso(R.seixos.borda,u*.9,v*2.6)))*.4)}}}
 /* granito do lajedo: matacões arredondados, cristais, manchas de chuva e líquens */
 {const a=L('#9a8a80'),b=L('#b7a498'),c=L('#6f625e'),rosa=L('#c79a86'),qz=L('#e6dccf'),mica=L('#2b2626'),preto=L('#2f2b2b'),liq=L('#c98a35'),liv=L('#9aa07a'),po=L('#cfae8a');
 MAT.granito={bisel:9,brilho:.12,contorno:(u,v)=>{const t=1-Math.min(lisoG(R.pedras.borda,u*.95,v*1.05)/.42,1);return(Math.sqrt(1-t*t*.98)-.72)*9},
  altura(u,v){
   const e=lisoG(R.pedras.borda,u*.95,v*1.05),w=liso(R.medio,u*1.6,v*1.6);
   const t=1-Math.min(e/.5,1);
   return Math.sqrt(1-t*t*.96)*10+w*1.9+liso(R.grosso,u*1.4,v*1.4)*4+liso(R.fino,u*3,v*3)*.42;
  },
  cor(o,u,v,d,gy){
   const q=pontoG(R.pedras.id,u*.95,v*1.05),e=lisoG(R.pedras.borda,u*.95,v*1.05),w=liso(R.medio,u*1.3,v*1.3);
   mix3(o,a,b,q);puxa(o,rosa,suave(.45,.8,liso(R.grosso,u*1.1+90,v*1.1))*.55);puxa(o,c,suave(.55,.2,w)*.5);
   const g=liso(R.graos.id,u*7.3,v*7.3);puxa(o,qz,suave(.7,.95,g)*.3);puxa(o,mica,suave(.3,.06,g)*.36);puxa(o,rosa,suave(.62,.9,liso(R.graos.id,u*5.1+77,v*5.1))*.3);
   const risco=liso(R.medio,u*3.1,v*.22);puxa(o,preto,suave(.56,.8,risco)*suave(46,3,d)*.75);
   const lk=liso(R.seixos.f1,u*.8,v*.8)+(ponto(R.fino,u*2.4,v*2.4)-.5)*.5,lq=ponto(R.seixos.id,u*.8,v*.8);
   if(lq>.8&&lk<.3)puxa(o,lq>.91?liq:liv,.62*suave(.3,.16,lk));
   puxa(o,preto,(1-suave(0,.1,e))*.8);
  },
  topo(o,u,v){mix3(o,b,po,suave(.35,.7,liso(R.medio,u*1.4,v*2.5)));const g=liso(R.graos.id,u*7.3,v*9);puxa(o,qz,suave(.7,.95,g)*.28);puxa(o,mica,suave(.3,.06,g)*.34)}}}
 /* calcário da gruta: camadas deitadas, buracos de água e escorridos */
 {const a=L('#9d9079'),b=L('#c0b193'),c=L('#6b6256'),esc=L('#4b453f'),fer=L('#a5744a'),vd=L('#5f7a5a'),cl=L('#e2d6b8');
 MAT.calcario={bisel:8,brilho:.42,contorno:(u,v)=>{const t=1-Math.min(lisoG(R.lajes.borda,u*.9,v*1.02)/.4,1);return(Math.sqrt(1-t*t*.96)-.72)*8+(liso(R.medio,u*2.6,v*.4)-.5)*3},
  altura(u,v){
   const e=lisoG(R.lajes.borda,u*.9,v*1.02),w=liso(R.medio,u*1.7,v*1.7),t=1-Math.min(e/.42,1);
   const bu=liso(R.seixos.f1,u*1.15,v*1.5);
   return Math.sqrt(1-t*t*.95)*6.5+w*2.2+Math.min(bu,.62)*4.2+liso(R.fino,u*3,v*3)*.3+liso(R.medio,u*2.6,v*.3)*1.6;
  },
  cor(o,u,v,d){
   const q=pontoG(R.lajes.id,u*.9,v*1.02),e=lisoG(R.lajes.borda,u*.9,v*1.02),w=liso(R.medio,u*1.2,v*1.2);
   mix3(o,a,b,q);puxa(o,c,suave(.5,.2,w)*.65);
   const risco=liso(R.medio,u*2.9+40,v*.2);puxa(o,cl,suave(.62,.82,risco)*.5*suave(40,4,d));puxa(o,fer,suave(.6,.85,liso(R.medio,u*2.3,v*.16+200))*.5);
   puxa(o,esc,(1-suave(0,.1,e))*.8);
   puxa(o,vd,suave(.55,.8,liso(R.grosso,u*1.9,v*1.9+70))*suave(12,1,d)*.55);
  },
  topo(o,u,v){mix3(o,b,cl,suave(.4,.8,liso(R.medio,u*1.4,v*2.5)));puxa(o,vd,suave(.55,.8,liso(R.grosso,u*2.2,v*2+30))*.6);puxa(o,c,suave(.6,.25,liso(R.medio,u*2.4+9,v*4))*.5)}}}
 /* calcário escorrido: estalactites, cortinas e colunas */
 {const a=L('#a89a80'),b=L('#cfc0a0'),c=L('#6f6658'),fer=L('#b07a4c'),vd=L('#6f8a68');
 MAT.escorrido={bisel:8,brilho:.7,contorno:(u,v)=>(liso(R.medio,u*.5,v*2.6)-.5)*3,
  altura(u,v){const w=(liso(R.grosso,u*1.3,v*1.5)-.5)*30;return liso(R.medio,u*3.6+w,v*.42)*5+liso(R.medio,u*1.1+50,v*1.7+w*1.6)*1.3+ponto(R.fino,u*2,v*2)*.3},
  cor(o,u,v){const w=(liso(R.grosso,u*1.3,v*1.5)-.5)*30;mix3(o,a,b,liso(R.medio,u*3+w,v*.5));puxa(o,c,suave(.5,.2,liso(R.medio,u*3.6+w,v*.42))*.6);puxa(o,fer,suave(.55,.85,liso(R.medio,u*2.6+20,v*.2))*.55);puxa(o,vd,suave(.6,.85,liso(R.grosso,u*1.6,v*1.6))*.35)},
  topo(o,u,v){mix3(o,a,b,.6)}}}
 maisMateriais();
}

/* luz de cada ambiente: direção do sol (x para a direita, y para baixo, z para fora da tela) */
const norma=v=>{const n=Math.hypot(...v);return v.map(x=>x/n)};
const LUZ={
 dourada:{dir:norma([.62,-.62,.48]),sol:[3.3,2.05,1.02],ceu:[.42,.44,.62],rebote:[.5,.26,.12]},
 poente:{dir:norma([-.66,-.5,.56]),sol:[3.1,1.55,.86],ceu:[.46,.38,.6],rebote:[.4,.2,.16]},
 luar:{dir:norma([.5,-.7,.5]),sol:[.95,1.15,1.75],ceu:[.2,.25,.46],rebote:[.1,.1,.2]},
 gruta:{dir:norma([.42,-.78,.46]),sol:[1.05,1.0,.86],ceu:[.17,.24,.3],rebote:[.07,.1,.12]},
 forno:{dir:norma([.5,-.6,.62]),sol:[1.5,.92,.52],ceu:[.2,.15,.16],rebote:[.24,.1,.05]},
 aurora:{dir:norma([-.6,-.55,.58]),sol:[2.3,1.5,1.25],ceu:[.5,.46,.66],rebote:[.34,.24,.3]},
 fundo:{dir:norma([.36,-.8,.5]),sol:[.36,.5,.58],ceu:[.1,.17,.22],rebote:[.03,.06,.08]},
 galpao:{dir:norma([.3,-.7,.6]),sol:[.62,.4,.29],ceu:[.13,.1,.12],rebote:[.16,.07,.04]}
};

/* campo de distância a partir de uma função "é sólido?" amostrada de 1 em 1 unidade */
function campoDe(dentro,w,h,raio=2){
 const m=new Uint8Array(w*h),f=new Float32Array(w*h);
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){const s=dentro(x+.5,y+.5)?1:0;m[k]=s;f[k]=s}
 const b=borra(f,w,h,raio),sg=Math.sqrt(((2*raio+1)**2-1)/4),fora=new Uint8Array(w*h);
 for(let k=0;k<m.length;k++)fora[k]=m[k]?0:1;
 const di=distancia(m,w,h),de=distancia(fora,w,h),d=new Float32Array(w*h);
 for(let k=0;k<d.length;k++){
  const v=b[k],dur=m[k]?di[k]-.5:.5-de[k];
  if(v>.004&&v<.996){const s=Math.log(v/(1-v))/1.702*sg,t=suave(sg*1.1,sg*2.1,Math.abs(s));d[k]=s+(dur-s)*t}else d[k]=dur;
 }
 const oc=borra(f,w,h,7),gx=new Float32Array(w*h),gy=new Float32Array(w*h);
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){
  const a=d[k+(x<w-1?1:0)]-d[k-(x>0?1:0)],c=d[k+(y<h-1?w:0)]-d[k-(y>0?w:0)],n=Math.hypot(a,c)||1;gx[k]=a/n;gy[k]=c/n;
 }
 return{w,h,d,oc,gx:borra(gx,w,h,1),gy:borra(gy,w,h,1)};
}

/* o "sombreador": transforma um campo de distância em matéria iluminada */
async function pintaMassa(c,campo,{mat,luz,ux=0,uy=0,E,aspero=2.4,topoAsp=.45,faixa=2.8,fundo=[18,52],escuro=[.012,.008,.008],claro=1,inteiro=false,nevoa=null,esc=1,bisel=0,relevo=1,quina=0,corte=9,pinga=11,borda=null}){
 const W=c.width,H=c.height,g=c.getContext('2d'),img=g.createImageData(W,H),px=img.data,{w,h,d,oc,gx,gy}=campo,M=MAT[mat];
 const D=new Float32Array(W*H),TP=new Float32Array(W*H),A=new Float32Array(W*H),inv=1/E;
 const xi=new Int32Array(W),xf=new Float32Array(W);
 for(let X=0;X<W;X++){const u=trava((X+.5)*inv-.5,0,w-1.001);xi[X]=u|0;xf[X]=u-xi[X]}
 const bil=(t,o,i,fx,fy)=>{const a=t[o+i],b=t[o+i+1],e=t[o+w+i],f=t[o+w+i+1],p=a+(b-a)*fx,q=e+(f-e)*fx;return p+(q-p)*fy};
 const linha1=Y=>{
  const v=trava((Y+.5)*inv-.5,0,h-1.001),j=v|0,fy=v-j,o=j*w,wy=(uy+(Y+.5)*inv)*esc;
  for(let X=0,k=Y*W;X<W;X++,k++){
   const i=xi[X],fx=xf[X],wx=(ux+(X+.5)*inv)*esc;
   let dd=inteiro?60:bil(d,o,i,fx,fy);
   if(dd<-12){D[k]=-99;continue}
   const y=inteiro?0:bil(gy,o,i,fx,fy),tp=suave(.5,.9,y),teto=suave(-.3,-.85,y);
   const n=(liso(R.medio,wx*1.5,wy*1.5)-.5)*2,nn=(ponto(R.fino,wx*2.2,wy*2.2)-.5);
   dd+=n*mistura(aspero*.6,topoAsp,tp)+nn*mistura(1,.5,tp)+(M.contorno?Math.max(-corte,M.contorno(wx,wy)*aspero*.42)*(1-tp):0)+teto*Math.max(0,liso(R.grosso,wx*2.4,wy*.8)-.45)*pinga;
   if(quina&&!inteiro&&y<.25)dd+=suave(.52,.82,bil(oc,o,i,fx,fy))*quina*suave(.25,-.45,y);
   D[k]=dd;TP[k]=tp;
   if(dd<-faixa-2){D[k]=-99;continue}
   const b=dd-faixa*.7*tp,r=bisel||M.bisel,t=b<=0?0:b>=r?1:b/r;
   A[k]=Math.sqrt(1-(1-t)*(1-t))*r*.95+(b>70&&!bisel?0:M.altura(wx,wy)*relevo);
  }
 };
 const L=luz.dir,sol=luz.sol,ceu=luz.ceu,reb=luz.rebote,o3=[0,0,0],hx=L[0],hy=L[1],hz=L[2]+1,hn=1/Math.hypot(hx,hy,hz);
 const linha2=Y=>{
  const v=trava((Y+.5)*inv-.5,0,h-1.001),j=v|0,fy=v-j,o=j*w,wy=(uy+(Y+.5)*inv)*esc;
  for(let X=0,k=Y*W,p=k*4;X<W;X++,k++,p+=4){
   const dd=D[k];if(dd===-99)continue;
   const tp=TP[k],al=trava((dd+faixa*tp)*E+.5,0,1);if(al<=0)continue;
   const wx=(ux+(X+.5)*inv)*esc;
   const f=1-suave(fundo[0],fundo[1],dd);
   let r=0,gg=0,b=0;
   if(f>.004){
    const e=X>0&&D[k-1]!==-99?A[k-1]:A[k],q=X<W-1&&D[k+1]!==-99?A[k+1]:A[k],s=Y>0&&D[k-W]!==-99?A[k-W]:A[k],i=Y<H-1&&D[k+W]!==-99?A[k+W]:A[k];
    let nx=(e-q)*E*.5,ny=(s-i)*E*.5,nz=1.15;
    const bei=dd+(liso(R.medio,wx*3.3,wy*1.4)-.5)*4.2+(ponto(R.fino,wx*3,wy*3)-.5)*1.2,naFaixa=tp*(1-suave(.8,2,bei));
    if(naFaixa>0){nx*=1-naFaixa*.6;ny=mistura(ny,-1.7,naFaixa);nz=mistura(nz,.85,naFaixa)}
    const n=1/Math.sqrt(nx*nx+ny*ny+nz*nz);nx*=n;ny*=n;nz*=n;
    if(naFaixa>.5)M.topo(o3,wx,wy);else M.cor(o3,wx,wy,dd,0);
    const oo=inteiro?.55:bil(oc,o,xi[X],xf[X],fy),ao=mistura(1-.72*suave(.5,1,oo),1,naFaixa*.55);
    const sl=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]),up=.5-.5*ny,dn=Math.max(0,ny);
    const sp=Math.max(0,(nx*hx+ny*hy+nz*hz)*hn)**26*M.brilho*2.2;
    const kk=ao*claro*(naFaixa>.5?mistura(.62,1,trava((dd+faixa)/(faixa+1.6),0,1)):1-.42*tp*suave(7,2.4,bei));
    r=(o3[0]*(sl*sol[0]+up*ceu[0]+dn*reb[0])+sp*sol[0]*.16)*kk;
    gg=(o3[1]*(sl*sol[1]+up*ceu[1]+dn*reb[1])+sp*sol[1]*.16)*kk;
    b=(o3[2]*(sl*sol[2]+up*ceu[2]+dn*reb[2])+sp*sol[2]*.16)*kk;
   }
   r=escuro[0]+(r-escuro[0])*f;gg=escuro[1]+(gg-escuro[1])*f;b=escuro[2]+(b-escuro[2])*f;
   // a beirada clara diz "aqui é parede": vai em toda a volta da pedra firme e em mais nada
   if(borda&&tp<1){const t=borda.k*(1-tp)*(1-suave(.5,borda.l,dd+(liso(R.medio,wx*2.3,wy*2.3)-.5)*1.6));if(t>0){r+=(borda.cor[0]-r)*t;gg+=(borda.cor[1]-gg)*t;b+=(borda.cor[2]-b)*t}}
   if(nevoa){const t=nevoa.t(X*inv,Y*inv);r+=(nevoa.cor[0]-r)*t;gg+=(nevoa.cor[1]-gg)*t;b+=(nevoa.cor[2]-b)*t}
   px[p]=paraTela(r);px[p+1]=paraTela(gg);px[p+2]=paraTela(b);px[p+3]=al*255;
  }
 };
 for(let Y=0;Y<H;Y++){linha1(Y);if((Y&7)===7&&cansou())await pausa()}
 for(let Y=0;Y<H;Y++){linha2(Y);if((Y&7)===7&&cansou())await pausa()}
 g.putImageData(img,0,0);
 return c;
}

/* cor de um ponto de superfície (linear) sob a luz do ambiente; serve para tudo que é pintado à mão */
function luzir(b,nx,ny,nz,luz,k=1){
 const L=luz.dir,sl=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]),up=.5-.5*ny,dn=Math.max(0,ny),s=luz.sol,c=luz.ceu,q=luz.rebote;
 return`rgb(${paraTela(b[0]*(sl*s[0]+up*c[0]+dn*q[0])*k)},${paraTela(b[1]*(sl*s[1]+up*c[1]+dn*q[1])*k)},${paraTela(b[2]*(sl*s[2]+up*c[2]+dn*q[2])*k)})`;
}
/* galho, tronco ou braço de cacto: um tubo iluminado ao longo de uma linha de pontos {x,y,w} */
function tubo(g,pts,{cor:b,luz,tiras=12,gomos=0,fundoGomo=.55,k=1,ponta=true,variar=0,sem=1}){
 const n=pts.length,N=[];
 for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],c=pts[Math.min(n-1,i+1)],d=Math.hypot(c.x-a.x,c.y-a.y)||1;N.push([-(c.y-a.y)/d,(c.x-a.x)/d])}
 const r=sorte(sem*7919),vv=pts.map(()=>1+(r()-.5)*variar);
 for(let s=0;s<tiras;s++){
  const s0=-1+2*s/tiras,s1=-1+2*(s+1)/tiras,sm=(s0+s1)/2;
  let ang=Math.asin(trava(sm,-1,1)),ao=1;
  if(gomos){const f=ang*gomos;ao=fundoGomo+(1-fundoGomo)*(.5+.5*Math.cos(f*2));ang+=Math.sin(f*2)*.55}
  const ns=Math.sin(ang),nz=Math.cos(ang);
  for(let i=0;i<n-1;i++){
   const A=pts[i],B=pts[i+1],na=N[i],nb=N[i+1],e=.06;
   g.fillStyle=g.strokeStyle=luzir(b,na[0]*ns,na[1]*ns,nz,luz,k*ao*vv[i]*(.7+.3*Math.cos(sm*1.45)));
   g.lineWidth=.35;g.beginPath();
   g.moveTo(A.x+na[0]*(s0-e)*A.w/2,A.y+na[1]*(s0-e)*A.w/2);g.lineTo(A.x+na[0]*s1*A.w/2,A.y+na[1]*s1*A.w/2);
   g.lineTo(B.x+nb[0]*s1*B.w/2,B.y+nb[1]*s1*B.w/2);g.lineTo(B.x+nb[0]*(s0-e)*B.w/2,B.y+nb[1]*(s0-e)*B.w/2);
   g.closePath();g.fill();g.stroke();
  }
 }
 if(ponta){const E=pts[n-1],e=N[n-1],q=g.createRadialGradient(E.x+luz.dir[0]*E.w*.2,E.y-E.w*.2,0,E.x,E.y,E.w*.6);
  q.addColorStop(0,luzir(b,luz.dir[0]*.6,-.6,.5,luz,k));q.addColorStop(1,luzir(b,0,-.4,.6,luz,k*.62));g.fillStyle=q;g.beginPath();g.arc(E.x,E.y,E.w/2,0,TAU);g.fill()}
}
