/* ---------- Dona Cascavel: flor no alto da cabeça, colar de contas e um guizo que não para ---------- */
const CO={costas:'#a07a45',lado:'#c39b5c',barriga:'#f3e5bb',losango:'#4a2a1b',meio:'#8d6238',borda:'#f3e2ae',papo:'#f6ecc8',verm:'#c2352c',ouro:'#f2c14e'};
const COR_COBRA=['#8f6b3c','#a07a45','#ae874f','#ae874f','#a07a45'];
const CO_CARA='M-8.4-4.6C-5.4-9 2.6-10 8-8C13-6.2 18-3.4 19.4-.2C19.8 1.2 19 2.2 17.4 2.2C11 2.8 4 2.4-1.2 3.4C-5.6 4-9.8 2.2-10-1C-10-2.8-9.4-4-8.4-4.6Z';
function pintaCobra(){
 BI.tuboCobra=tabelaTubo(COR_COBRA,7,LB,.16);BI.tuboCobra.escamas=true;BI.tuboCobraT=null;
 BI.coCabeca=peca(33,17,11.6,11.6,g=>{
  const S=new Path2D(CO_CARA);g.save();g.clip(S);g.fillStyle=grad(g,0,-9.6,0,3.4,'#8a6538',CO.lado,'#d8b67a',CO.barriga);g.fillRect(-12,-12,34,17);
  // máscara escura por trás do olho e desenho do alto da cabeça
  enche(g,'M5.6-4.6C1-4.4-4-2.8-10.6 1.4L-10.6-2.4C-5-6-0-7 5.8-6.6Z',CO.losango);risca(g,'M6-7.4C0-7.8-5-6.4-9.6-3.4','#f0dca6',.8);risca(g,'M5.4-3.8C.6-3.4-4.4-1.6-9.8 2.6','#f0dca6',.8);
  enche(g,'M-3.6-9.6C0-8.2 3.4-8.4 6.6-9L4.4-7.4C1.4-6.8-1.4-7-3.6-9.6Z','rgba(74,42,27,.8)');
  const r=sorte(12);for(let i=0;i<70;i++){const x=-9+r()*27,y=-9+r()*11;risca(g,`M${x} ${y}q.5 .8 1.2 0`,r()<.5?'rgba(70,40,22,.34)':'rgba(255,240,200,.3)',.26)}
  g.restore();
  risca(g,'M18.4 1.2C12 1.6 5 1-1 2.4C-4 3-6.6 2.6-8 1.4','#4a2116',.5);g.fillStyle='#2a120c';g.beginPath();g.ellipse(16.4,-1.7,.75,.5,.4,0,TAU);g.fill();g.beginPath();g.ellipse(12.4,-2.6,.95,.7,.5,0,TAU);g.fill();
 },{bojo:4.4,escama:.9,brilho:.3,duro:22,relevo:g=>{risca(g,'M3.4-7.6C6-8 9.4-7 11.6-5','#c8c8c8',1.5);risca(g,'M18.4 1.2C12 1.6 5 1-1 2.4','#2c2c2c',.7)}});
 BI.coQueixo=peca(28,12,9,3,g=>{enche(g,'M-6-.8C1 .2 9-.4 15.6-1C16.6 .4 14 3.4 8 4.4C1.6 5.2-5 3.8-6.6 1Z',grad(g,0,-1,0,5,CO.papo,'#dcc792'));enche(g,'M-4.4-.7C2 .2 9-.4 14.4-.9C12 1.4 7 2.4 2.4 2C-1 1.8-3.4 .8-4.4-.7Z','#b8434a');enche(g,'M-1 .1C4 .7 9 .2 12.4-.3C9.6 1.2 3.4 1.6-1 .1Z','#e98a86');g.save();g.clip(new Path2D('M-6-.8C1 .2 9-.4 15.6-1C16.6 .4 14 3.4 8 4.4C1.6 5.2-5 3.8-6.6 1Z'));for(let i=0;i<5;i++)risca(g,`M${-3+i*3.4} 4.6q.6-.9 .4-1.8`,'rgba(110,70,30,.4)',.32);g.restore()},{bojo:2,brilho:.25});
 BI.coPresa=peca(6,10,2.4,1.2,g=>enche(g,'M-1.1-.4C.4-.8 1.4-.5 1.6 .3C1.8 3 1.2 5.6-1 7.6C-.6 5-1.2 2.4-1.1-.4Z',grad(g,0,0,0,7,'#fffdf2','#e8dcb4')),{bojo:.8,brilho:.9,duro:26,tinta:.45});
 // o guizo: anéis que diminuem até a ponta
 BI.coGuizo=peca(12,24,6,21.6,g=>{for(let i=0;i<7;i++){const w=4.2-i*.42,y=-i*2.75;enche(g,`M${-w} ${y+.7}C${-w-.3} ${y-1.8} ${-w*.8} ${y-2.8} ${-w*.5} ${y-3}L${w*.5} ${y-3}C${w*.8} ${y-2.8} ${w+.3} ${y-1.8} ${w} ${y+.7}C${w*.4} ${y+1.5} ${-w*.4} ${y+1.5} ${-w} ${y+.7}Z`,grad(g,-w,0,w,0,'#b07b34','#f7dc93','#c08a3e'));risca(g,`M${-w} ${y+.5}Q0 ${y+1.7} ${w} ${y+.5}`,'#6b4318',.5)}},{bojo:1.5,brilho:.7,duro:24});
 // flor de papel crepom
 BI.coFlor=peca(17,17,8.5,8.5,g=>{for(let v=0;v<2;v++)for(let i=0;i<6;i++){const a=i/6*TAU+v*.52,r=v?3.3:5.2;g.save();g.rotate(a);enche(g,`M0 0C${-r*.56} ${-r*.4} ${-r*.5} ${-r*1.1} 0 ${-r*1.12}C${r*.5} ${-r*1.1} ${r*.56} ${-r*.4} 0 0Z`,v?'#ef5a48':CO.verm);risca(g,`M0 ${-r*.3}L0 ${-r*.9}`,'rgba(90,10,14,.5)',.35);g.restore()}g.fillStyle=CO.ouro;g.beginPath();g.arc(0,0,1.7,0,TAU);g.fill();for(let i=0;i<7;i++){const a=i/7*TAU;g.fillStyle='#a8641c';g.beginPath();g.arc(Math.cos(a)*1.1,Math.sin(a)*1.1,.24,0,TAU);g.fill()}},{bojo:1.6,brilho:.2});
 const conta=c=>peca(6,6,3,3,g=>{g.fillStyle=c;g.beginPath();g.arc(0,0,2,0,TAU);g.fill()},{bojo:1.8,brilho:1,duro:28,tinta:.45,grao:0});BI.coConta=[conta(CO.verm),conta(CO.ouro),conta('#2f6fa8')];
 const olho=f=>peca(9,8,4.5,4,f,{bojo:1.5,brilho:.8,duro:32,tinta:.5,grao:0}),iris=(g,a,b,w)=>{const q=g.createRadialGradient(.2,-.2,.1,0,0,2.7);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.ellipse(0,0,2.7,2.3,0,0,TAU);g.fill();g.fillStyle='#140807';g.beginPath();g.ellipse(.3,0,w,2,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-.6,-.9,.42,0,TAU);g.fill()},cilio=g=>risca(g,'M-3-1.2C-1.6-2.8 1.4-2.9 3-1.4M-2.6-1.9L-3.8-3M-.9-2.7L-1.3-3.8M1-2.7L1.2-3.8','#26100c',.6);
 BI.coOlho=[olho(g=>{iris(g,'#fff2a8','#dba02a',.75);cilio(g)}),olho(g=>{iris(g,'#fff9c8','#ff8a1c',.5);enche(g,'M-3.6-3C-1-3.4 2-2.2 3.6-.5C1.4-1.2-1-1.5-3.4-1.1Z',CO.costas);risca(g,'M-3.4-1.1C-1-1.6 1.4-1.2 3.6-.5M-2.8-1.4L-4-2.4M-1-1.7L-1.7-3','#26100c',.55)}),olho(g=>{g.fillStyle=CO.lado;g.beginPath();g.ellipse(0,0,2.7,1.9,0,0,TAU);g.fill();risca(g,'M-2.8 0C-1.2 1.5 1.4 1.5 2.8 0M-1.9 1.1L-2.6 2.1M0 1.5L0 2.6M1.9 1.1L2.6 2.1','#26100c',.6)}),olho(g=>{g.fillStyle='#f6ecd2';g.beginPath();g.ellipse(0,0,2.8,2.4,0,0,TAU);g.fill();espiral(g,0,0,1.9,2,'#26100c',.44)})];
 // a boca da toca: vão escuro com pedras em volta (coVao) e as pedras da frente (coBorda)
 const pedras=(g,ls)=>{for(const[x,y,rx,ry,a,c]of ls){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()}},k1='#8f8770',k2='#a89d80',k3='#766f5c';
 BI.coVao=peca(52,22,26,13,g=>{pedras(g,[[-19,-1,5.6,4.4,.3,k1],[19,-1,5.4,4.6,-.3,k3],[-12.6,-5.6,5.4,3.8,-.2,k2],[12.4,-5.8,5.6,3.6,.2,k1],[-4.4,-7.6,5.6,3.4,.1,k3],[4.8,-7.8,5.2,3.4,-.1,k2]]);const q=g.createRadialGradient(0,1,1,0,1,17);q.addColorStop(0,'#050304');q.addColorStop(.75,'#120a0b');q.addColorStop(1,'#2a1a16');g.fillStyle=q;g.beginPath();g.ellipse(0,.6,17,7.4,0,0,TAU);g.fill()},{bojo:2.2,brilho:.1,tinta:.5});
 BI.coBorda=peca(52,14,26,4,g=>pedras(g,[[-18.6,3.4,5.8,4,.1,k2],[-10.4,5.4,5.4,3.4,.2,k1],[-1.6,6,5.2,3.2,-.1,k2],[7.4,5.8,5.2,3.3,0,k3],[16.2,4,6.2,3.9,-.2,k1]]),{bojo:2.4,brilho:.12,tinta:.5});
}
/* corpo grosso com barriga clara e losangos. pts vai do buraco até a cabeça; lado diz para onde a barriga olha */
function corpoCobra(g,fase,pts,tab,lado=1){
 tuboVivo(g,fase,pts,tab);if(!fase)return;
 const n=pts.length,N=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],c=pts[Math.min(n-1,i+1)],d=Math.hypot(c.x-a.x,c.y-a.y)||1;return[-(c.y-a.y)/d,(c.x-a.x)/d]}),D=new Float32Array(n);
 for(let i=n-2;i>=0;i--)D[i]=D[i+1]+Math.hypot(pts[i].x-pts[i+1].x,pts[i].y-pts[i+1].y);
 const faixa=(a,b,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n;i++)g.lineTo(pts[i].x+N[i][0]*lado*a*pts[i].w/2,pts[i].y+N[i][1]*lado*a*pts[i].w/2);for(let i=n-1;i>=0;i--)g.lineTo(pts[i].x+N[i][0]*lado*b*pts[i].w/2,pts[i].y+N[i][1]*lado*b*pts[i].w/2);g.fill()};
 faixa(.46,.97,'rgba(243,229,187,.86)');faixa(.8,.99,'rgba(120,78,40,.34)');
 const em=d=>{let i=n-1;while(i>0&&D[i]<d)i--;const u=D[i]>D[i+1]?trava((D[i]-d)/(D[i]-D[i+1]),0,1):0,A=pts[i],B=pts[Math.min(n-1,i+1)],m=N[i];return{x:mistura(A.x,B.x,u),y:mistura(A.y,B.y,u),w:mistura(A.w,B.w,u),nx:m[0],ny:m[1]}};
 // escamas largas da barriga
 g.strokeStyle='rgba(120,80,40,.5)';g.lineWidth=.42;g.beginPath();for(let d=6;d<D[0]-1;d+=2.8){const q=em(d),a=q.w/2*lado;g.moveTo(q.x+q.nx*a*.5,q.y+q.ny*a*.5);g.lineTo(q.x+q.nx*a*.96+q.ny*.6*lado,q.y+q.ny*a*.96-q.nx*.6*lado)}g.stroke();
 for(let d=15;d<D[0]-2;d+=11.5){const q=em(d),e=q.w/2,k=-lado*.2*e,a=5,b=e*.58,tx=q.ny,ty=-q.nx,X=q.x+q.nx*k,Y=q.y+q.ny*k,los=(z,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(X+tx*a*z,Y+ty*a*z);g.lineTo(X+q.nx*b*z,Y+q.ny*b*z);g.lineTo(X-tx*a*z,Y-ty*a*z);g.lineTo(X-q.nx*b*z,Y-q.ny*b*z);g.fill()};los(1.2,'rgba(246,230,184,.85)');los(.96,CO.losango);los(.46,'rgba(160,112,62,.9)')}
 // risco de luz nas costas
 g.strokeStyle='rgba(255,244,214,.2)';g.lineWidth=1.1;g.lineCap='round';g.beginPath();for(let i=2;i<n-1;i++)g.lineTo(pts[i].x-N[i][0]*lado*.62*pts[i].w/2,pts[i].y-N[i][1]*lado*.62*pts[i].w/2);g.stroke();
}
/* a cabeça. a: ângulo; boca de 0 a 1; olho: 0 aberto, 1 bravo, 2 fechado, 3 zonzo */
function pecasDaCara(l,x,y,dir,a,boca,olho,t){
 const K=(u,v)=>[x+(u*Math.cos(a)-v*Math.sin(a))*dir,y+u*Math.sin(a)+v*Math.cos(a)],sobe=boca*.42;
 // tudo aqui já sai virado: cada peça guarda o lado para onde olha
 const poe=(p,u,v,r=0,s=1,d=0)=>{const[X,Y]=K(u,v);l.push({f:(g,f)=>{g.save();g.translate(X,Y);g.scale(dir,1);if(!f)bota(g,p,0,0,a+r,s,s,1);else{if(d)bota(g,p,0,0,a+r,s,s,2);bota(g,p,0,0,a+r,s,s)}g.restore()}})};
 poe(BI.coQueixo,-1.4,2.2,boca*.62,1,.4);
 if(boca>.12){const c=Math.cos(-sobe),s=Math.sin(-sobe);for(const u of[14.6,11.4])poe(BI.coPresa,u*c-1.6*s,u*s+1.6*c,-sobe*.4,.5+boca*.62)}
 poe(BI.coCabeca,0,0,-sobe,1,.5);const g0=(u,v)=>{const c=Math.cos(-sobe),s=Math.sin(-sobe);return[u*c-v*s,u*s+v*c]};
 poe(BI.coOlho[olho],...g0(6.6,-5.2),-sobe,olho===3?1.24:1.02);poe(BI.coFlor,...g0(-4.4,-8.4),Math.sin(t*.05)*.08-sobe,.86,.4);
 return{K,sobe};
}
/* língua de forquilha, entra e sai */
function linguaCobra(g,x,y,dir,a,t,k){if(k<=0)return;g.save();g.translate(x,y);g.scale(dir,1);g.rotate(a);const w=Math.sin(t*.7)*1.6,L=23*k;for(const[c,z]of[['#1b0f10',1.9],['#d8324a',.95]]){g.strokeStyle=c;g.lineWidth=z;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.5,w*.4,L,w);g.lineTo(L+3.4,w-2);g.moveTo(L,w);g.lineTo(L+3.4,w+1.8);g.stroke()}g.restore()}
/* corpo inteiro. d: {pts,lado,x,y,dir,a,boca,olho,lingua,t} */
function cobra(g,d){
 const tab=GRANDE?BI.tuboCobra:BI.tuboCobraT||BI.tuboCobra,l=[],n=d.pts.length;l.push({f:(g,f)=>corpoCobra(g,f,d.pts,tab,d.lado)});
 // colar de contas, logo atrás da cabeça
 if(n>4&&!d.semColar){const i=n-3,A=d.pts[i-1],B=d.pts[i+1],q=Math.hypot(B.x-A.x,B.y-A.y)||1,nx=-(B.y-A.y)/q,ny=(B.x-A.x)/q,p=d.pts[i],w=p.w/2+.8;for(let j=0;j<6;j++){const u=-1+2*(j+.5)/6,b=Math.sqrt(1-u*u)*2.2;l.push({p:BI.coConta[j%3],x:p.x+nx*u*w-(B.x-A.x)/q*b,y:p.y+ny*u*w-(B.y-A.y)/q*b,sx:.92,sy:.92})}}
 const c=pecasDaCara(l,d.x,d.y,d.dir,d.a,d.boca,d.olho,d.t);
 const[lx,ly]=c.K(4.6,1.6);linguaCobra(g,lx,ly,d.dir,d.a+d.boca*.2,d.t,d.lingua||0);
 desenhaPecas(g,l);
 return{olho:c.K(6.6,-5.2-c.sobe*6),boca:c.K(17,2),cabeca:c.K(2,-8)};
}
const larguraCobra=u=>15.6*(.86+.14*Math.sin(u*Math.PI))*(1-.36*suave(.72,1,u));
/* em pé, em forma de S, em cima da toca (0,0) */
function cobraErguida(x0,y0,hx,hy,dir,papo=0,m=22){const h=y0-hy,A=[x0,y0+1],B=[x0-dir*h*.34,y0-h*.36],C=[x0+dir*h*.36,y0-h*.66],Z=[hx-dir*5,hy+1.5],o=[];for(let i=0;i<=m;i++){const u=i/m,v=1-u,f=k=>v*v*v*A[k]+3*v*v*u*B[k]+3*v*u*u*C[k]+u*u*u*Z[k];o.push({x:f(0),y:f(1),w:larguraCobra(u)+papo*7*Math.exp(-(((u-.8)/.13)**2))})}return o}
/* esticada, do buraco até a cabeça, passando por perto do ponto do meio */
function cobraEsticada(x0,y0,cx,cy,hx,hy,m=24){const o=[];for(let i=0;i<=m;i++){const u=i/m,v=1-u;o.push({x:v*v*x0+2*v*u*cx+u*u*hx,y:v*v*y0+2*v*u*cy+u*u*hy,w:larguraCobra(u)})}return o}
/* enrolada e dormindo, com o guizo em pé */
function cobraEnrolada(g,x,y,t,k=1){
 const tab=GRANDE?BI.tuboCobra:BI.tuboCobraT||BI.tuboCobra,b=Math.sin(t*.035)*.4,l=[],anel=(j,frente)=>{const s=.09;const rx=27-j*6.4,ry=6.4-j*1.1,Y=y-7-j*9.6*k-b*j*.3,o=[];for(let i=0;i<=14;i++){const a=frente?mistura(Math.PI*(1+s),-s*Math.PI,i/14):mistura(Math.PI*(2+s),Math.PI*(1-s),i/14);o.push({x:x+Math.cos(a)*rx,y:Y+Math.sin(a)*ry,w:14.4-j*1.3})}return o};
 // guizo atrás, tremendo de vez em quando
 const z=t%340<46?Math.sin(t*1.6)*.12:0,gx=x-31,gy=y-9;l.push({p:BI.coGuizo,x:gx-1.4,y:gy-7,a:-.22+z,sx:.92,sy:.92*k},{f:(g,f)=>tuboVivo(g,f,[{x:x-19,y:y-5,w:9},{x:x-26,y:y-5.6,w:8},{x:gx,y:gy,w:7},{x:gx-1.2,y:gy-6,w:6}],tab)});
 for(let j=0;j<3;j++){l.push({f:(g,f)=>corpoCobra(g,f,anel(j,0),tab,-1)},{f:(g,f)=>corpoCobra(g,f,anel(j,1),tab,1)})}
 const cx=x+4,cy=y-36*k-b;pecasDaCara(l,cx,cy,1,.06+b*.03,0,2,t);desenhaPecas(g,l);
 return{olho:[cx+7,cy-5],boca:[cx+17,cy+2],cabeca:[cx,cy-8]};
}
/* a ponta do rabo saindo da toca, sacudindo o guizo. a: para onde a toca olha */
function guizoNaToca(g,x,y,a,sai,t,forca=1){
 if(sai<=0)return;g.save();g.translate(x,y);g.rotate(a);const tab=GRANDE?BI.tuboCobra:BI.tuboCobraT||BI.tuboCobra,z=Math.sin(t*1.9)*.24*forca,h=mistura(-10,15,sai),pts=[{x:0,y:8,w:9},{x:z*3,y:4-h*.5,w:8},{x:z*8,y:-h,w:6.4}];
 desenhaPecas(g,[{p:BI.coGuizo,x:z*8,y:-h+.6,a:z*1.7},{f:(g,f)=>tuboVivo(g,f,pts,tab)}]);
 // risquinhos dos dois lados: o som desenhado
 if(sai>.6&&forca>.4){g.lineCap='round';for(const s of[-1,1])for(let i=0;i<2;i++){const q=(t*.12+i*.5)%1,r=11+q*7;g.globalAlpha=(1-q)*.9;for(const[c,w]of[['#1b0f10',2.2],['#ffe9a8',1.1]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,-h-10,r,s>0?-.55:Math.PI-.55,s>0?.55:Math.PI+.55);g.stroke()}}g.globalAlpha=1}
 g.restore();
}
