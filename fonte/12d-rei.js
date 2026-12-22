/* ---------- o Carcará-Rei: coroa de latão e gola de lantejoula, como um rei de maracatu ---------- */
const RE={noite:'#241511',escuro:'#38221a',meio:'#573725',claro:'#85583a',creme:'#f4e8cb',areia:'#dcc598',laranja:'#f28c2c',brasa:'#cf4a1a',ouro:'#f4c550',verm:'#b72f28',azul:'#2a6ca4',verde:'#3c8a5a'};
/* uma pena comprida, da raiz (0,0) para baixo */
function penaLonga(g,l,w,cs,barras,ponta){
 const S=new Path2D(`M${-w*.3} 0C${-w*.62} ${l*.28} ${-w*.6} ${l*.78} 0 ${l}C${w*.6} ${l*.78} ${w*.62} ${l*.28} ${w*.3} 0Z`);g.fillStyle=grad(g,0,0,0,l,...cs);g.fill(S);
 g.save();g.clip(S);for(let i=0;i<barras;i++)risca(g,`M${-w} ${l*(.34+i*.11)}Q0 ${l*(.37+i*.11)} ${w} ${l*(.34+i*.11)}`,'rgba(48,26,18,.62)',l*.026);
 if(ponta){g.fillStyle=ponta;g.beginPath();g.ellipse(0,l*1.02,w*.9,l*.2,0,0,TAU);g.fill()}g.restore();
 risca(g,`M0 ${l*.02}L0 ${l*.94}`,'rgba(250,236,206,.4)',.26);risca(g,`M${-w*.42} ${l*.3}L${-w*.1} ${l*.42}M${w*.44} ${l*.56}L${w*.1} ${l*.66}`,'rgba(20,10,8,.35)',.22);
}
const poePena=(g,x,y,a,f)=>{g.save();g.translate(x,y);g.rotate(a);f();g.restore()};
function pintaRei(){
 const asas=lon=>{
  const c=lon?{n:'#1b100d',e:'#2a1813',m:'#3e271b',c:'#5b3c28',cr:'#a99c80'}:{n:RE.noite,e:RE.escuro,m:RE.meio,c:RE.claro,cr:RE.creme},n=lon?'L':'P',op={bojo:2.2,brilho:lon?.06:.16,grao:.14},Q=Math.PI/2;
  // braço da asa: sobe do ombro (0,0) até o pulso (3,-25); as penas saem para trás
  BI['reAsaA'+n]=peca(45,44,35,33,g=>{
   for(let i=0;i<8;i++){const t=i/7;poePena(g,2.6*t,-24*t,Q-.62+t*.92,()=>penaLonga(g,24+4*Math.sin(t*3),6,[c.e,c.m,c.e],3,c.n))}
   for(let i=0;i<8;i++){const t=i/7;poePena(g,2.8*t+.6,-24*t-.6,Q-.5+t*.84,()=>penaLonga(g,14.6,4.8,[c.m,c.c,c.e],0,c.n))}
   for(let i=0;i<9;i++){const t=i/8;poePena(g,3*t+1.4,-25*t-.6,Q-.36+t*.7,()=>penaLonga(g,8,3.8,[c.e,c.c],0))}
   enche(g,'M-2.4 4.6C.6 5.6 4.6 4.4 5-.6C5.8-9 6.6-17 6.8-25C6-28.4 2.6-29 1-26.4C.4-17-1-8-3.4-.4C-4 1.8-3.6 3.8-2.4 4.6Z',grad(g,-3,0,6,0,c.e,c.c,c.m));for(let i=0;i<9;i++)for(let j=0;j<2;j++)risca(g,`M${.2+j*2.6+i*.25} ${1.6-i*3}q.9 1.5 2 .2`,'rgba(240,214,172,.32)',.36);
  },op);
  // mão da asa: do pulso para fora, com a janela clara na ponta das penas
  BI['reAsaB'+n]=peca(58,48,40,36,g=>{
   for(let i=0;i<9;i++){const t=i/8;poePena(g,.4+t*2.6,-1-t*1.4,Q+.12+t*1.42,()=>penaLonga(g,25+9*Math.sin(.5+t*1.9),6.2-t*1.4,[c.e,c.cr,c.cr,c.n],4,c.n))}
   for(let i=0;i<8;i++){const t=i/7;poePena(g,1+t*2.4,-1-t*1.4,Q+.16+t*1.34,()=>penaLonga(g,12.4,4.4,[c.m,c.c,c.e],0,c.n))}
   enche(g,'M-2.6 1.6C-3-2 0-5.6 4.4-6.6C7.4-6.6 7.8-3.4 6.2-.8C4 2.4-1.4 4-2.6 1.6Z',grad(g,0,-6,0,3,c.c,c.e));for(let i=0;i<4;i++)risca(g,`M${-1+i*1.5} ${.6-i*1.2}q.8 1.4 1.8 .1`,'rgba(240,214,172,.32)',.36);
  },op);
 };
 asas(1);asas(0);
 // asa fechada, encostada no corpo
 BI.reAsaF=peca(54,26,41,11,g=>{for(let i=0;i<6;i++)poePena(g,-5+i*1.2,-3+i*1.7,1.32+i*.045,()=>penaLonga(g,33-i*1.7,6,[RE.escuro,RE.meio,RE.escuro],0,RE.noite));for(let i=0;i<6;i++)poePena(g,-1+i*1.1,-4+i*1.9,1.3+i*.06,()=>penaLonga(g,20-i*.9,5.6,[RE.meio,RE.claro,RE.escuro],0,RE.noite));
  enche(g,'M7.6-4C10.6 0 8.6 6.4 3 8.2C-3 9.6-10 6.6-12.6 2C-11-3.4-5.6-7.6 .6-7.8C3.8-7.8 6.2-6.4 7.6-4Z',grad(g,0,-8,0,9,RE.claro,RE.meio,RE.escuro));for(let i=0;i<6;i++)for(let j=0;j<4;j++)risca(g,`M${-9+i*2.9+(j&1)*1.3} ${-3.4+j*2.8}q1.1 1.6 2.3 0`,'rgba(240,214,172,.34)',.42)},{bojo:3,brilho:.16,grao:.14});
 BI.reCauda=peca(36,26,31,13,g=>{for(let i=6;i>=0;i--)poePena(g,-1+Math.abs(i-3)*.3,(i-3)*.7,Math.PI/2+(i-3)*.115,()=>penaLonga(g,27-Math.abs(i-3)*1.1,6.4,[RE.creme,RE.creme,RE.areia],5,RE.noite));enche(g,'M3-4.6C-2-6-7-4.4-9 0C-7 4.6-2 6 3 4.6Z',RE.creme)},{bojo:2.2,brilho:.12});
 BI.reCorpo=peca(38,26,19,13,g=>{
  const S='M-15.6-2C-13-8.6-4-11.4 5-9.8C12.6-8.4 17.4-3.4 16 2.4C13.4 9.4 1 12-8.4 8.6C-14 6.4-17 2-15.6-2Z';enche(g,S,grad(g,-15,-4,15,5,RE.escuro,RE.meio,RE.areia,RE.creme));g.save();g.clip(new Path2D(S));
  enche(g,'M-18-13L12-13C6-7.6-4-5.6-18-2Z',RE.escuro);for(let i=0;i<9;i++)for(let j=0;j<7;j++){const x=-14+i*3.4+(j&1)*1.7,y=-8+j*2.7;risca(g,`M${x} ${y}q1.5 2.1 3 0`,x+y*.6>1?'rgba(70,40,26,.62)':'rgba(240,214,172,.24)',.5)}g.restore();
 },{bojo:6.4,brilho:.12,grao:.18});
 // gola de lantejoula: faixas de contas e uma franja de fitas
 BI.reGola=peca(30,30,15,14,g=>{
  const cs=[RE.verm,RE.ouro,RE.azul,RE.verde,RE.verm];for(let i=0;i<17;i++){const a=mistura(.18,2.75,i/16);g.strokeStyle=['#d3402e','#f0b83c','#3f8f5a','#3a6fb0','#f1e2c0','#c85a92'][i%6];g.lineWidth=1.5;g.beginPath();g.moveTo(Math.cos(a)*9,Math.sin(a)*8.4-1);g.lineTo(Math.cos(a)*13.2,Math.sin(a)*12.8-1);g.stroke()}
  for(let i=0;i<5;i++){const r=11.4-i*2.1;g.fillStyle=cs[i];g.beginPath();g.ellipse(0,-1,r,r*.94,0,0,TAU);g.fill();const n=Math.round(r*3);for(let k=0;k<n;k++){const a=k/n*TAU;g.fillStyle=k%3?'rgba(255,244,214,.85)':'rgba(30,14,16,.5)';g.beginPath();g.arc(Math.cos(a)*(r-1),Math.sin(a)*(r-1)*.94-1,.36,0,TAU);g.fill()}}
  for(let i=0;i<6;i++){const a=i/6*TAU+.3;g.fillStyle=RE.ouro;estrela(g,Math.cos(a)*6.2,Math.sin(a)*5.8-1,1.25,5,.45);g.fill()}
 },{bojo:4.4,brilho:.6,duro:20,relevo:g=>{const n=60;for(let i=0;i<5;i++){const r=11.4-i*2.1;for(let k=0;k<n;k++){const a=k/n*TAU;g.fillStyle='#c0c0c0';g.beginPath();g.arc(Math.cos(a)*(r-1),Math.sin(a)*(r-1)*.94-1,.34,0,TAU);g.fill()}}}});
 BI.reCabeca=peca(36,26,13.6,14.4,g=>{
  // topete penteado para trás
  for(let i=0;i<5;i++)poePena(g,-1.6+i*.9,-5.6-i*.5,1.02+i*.2,()=>penaLonga(g,10.6-i*.6,3,[RE.noite,RE.escuro,RE.noite],0));
  enche(g,'M-6.8 7.6C-9.6 3.4-9.4-3.4-5.4-6.4C.4-9.6 7.6-7.4 9.4-2.6C10.8 2 6.4 8 1.4 9.6C-2 10.4-5 10-6.8 7.6Z',grad(g,0,-7,0,9,RE.creme,'#ecdcb4'));for(let i=0;i<8;i++)risca(g,`M${-6+i*1.3} ${6-(i%3)}q1 1.4 2 .2`,'rgba(80,46,28,.55)',.45);
  enche(g,'M-9.2-.6C-10.6-4-8.6-9.4-3-10.6C3.4-11.8 9.6-9 10.6-4.8C6.6-3-.4-3.8-3.4-1.4C-5.4 .4-7.6 .8-9.2-.6Z',grad(g,0,-11,0,0,RE.escuro,RE.noite));
  enche(g,'M2.4-4.6C6.4-6.4 11-6 12.6-3.4C13.6-.8 11.4 2.8 7.4 3.4C3.6 3.4 .8-1 2.4-4.6Z',grad(g,3,-4,13,2,'#ffb14a',RE.laranja,RE.brasa));for(let i=0;i<8;i++){const r=sorte(i+7);g.fillStyle='rgba(150,40,14,.35)';g.beginPath();g.arc(4.6+r()*6,-3+r()*5,.36,0,TAU);g.fill()}
  // bico forte, curvo para baixo
  enche(g,'M11-5.4C16-6 20.8-3 20.6 4.4C19-.2 16.6 .2 13.6 1.6C11 2.2 9.4 .4 9.6-2C9.8-3.8 10-5 11-5.4Z',grad(g,10,0,20,0,'#e8e2d2','#bcb6aa','#6f6a68'));risca(g,'M10.2 .2C12.6 .8 15 .2 17.6 1',"#4a3c38",.4);g.fillStyle='#4a2a20';g.beginPath();g.ellipse(12.8,-2.6,.75,.45,.3,0,TAU);g.fill();
 },{bojo:4.2,brilho:.26,grao:.14,relevo:g=>{risca(g,'M2.6-5C5.4-6.4 8.6-6 10.4-4.4','#c0c0c0',1.1);risca(g,'M10.2 .2C12.6 .8 15 .2 17.6 1','#303030',.6)}});
 BI.reBico=peca(16,9,2.4,3,g=>{enche(g,'M-1.6-1.4C2-1 5.6-.2 8 1.2C6.8 2.9 4 3.2 1.6 2.7C-.4 2.2-1.8 .6-1.6-1.4Z',grad(g,0,0,8,0,'#bdb5a4','#6f6762'));enche(g,'M-1-1.2C1.8-.9 4.2-.2 5.8 .7C3.8 1.1 1 .7-1-1.2Z','#9c2a32')},{bojo:1.4,brilho:.4});
 BI.reCoroa=peca(24,16,12,12.4,g=>{enche(g,'M-9 1.6L-10-6.4L-5.8-2.6L-4.4-9.4L-.6-3.6L2.4-10.6L4.6-3.8L9-8L8.6 1.6C3 3.4-3.4 3.4-9 1.6Z',grad(g,-9,0,9,0,'#c98a26','#ffe08a','#f0b640','#b87820'));risca(g,'M-9-.6C-3 1 3 1 8.6-.6','#8a5614',.5);for(const[x,y,r,c]of[[-5.4,0,.95,RE.verm],[0,.6,1.2,RE.azul],[5.2,0,.95,RE.verm],[-10,-6.6,.75,RE.creme],[-4.4,-9.6,.8,RE.creme],[2.4,-10.8,.85,RE.creme],[9,-8.2,.75,RE.creme]]){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}},{bojo:1.7,brilho:1,duro:22,tinta:.55});
 const garra=ab=>peca(17,21,7.6,3.4,g=>{enche(g,'M-4.6-2.4C-2-3.6 3.4-3 4.4-.6C4 3.4 2 6.6 .6 8C-1.6 7-5.4 2-4.6-2.4Z',grad(g,0,-3,0,8,RE.meio,RE.escuro));risca(g,'M.2 6.4L.8 11','#e0a02c',2.5);for(let i=0;i<3;i++)risca(g,`M-.6 ${7.4+i*1.2}L1.8 ${7.2+i*1.2}`,'#9a6416',.35);
  for(const a of ab?[-1.05,-.1,.8]:[-.7,0,.55]){const x=.8+Math.sin(a)*4.6,y=11+Math.cos(a)*3.4;risca(g,`M.8 10.8Q${.8+Math.sin(a)*3} ${11+Math.cos(a)*1.4} ${x} ${y}`,'#eab03a',1.75);enche(g,`M${x-.6} ${y-.4}C${x+.4} ${y+.6} ${x+1.4} ${y+1.6} ${x+(ab?1.6:.8)} ${y+3.2}C${x-.4} ${y+2.6} ${x-1} ${y+1.2} ${x-.6} ${y-.4}Z`,'#1d1110')}},{bojo:1.6,brilho:.4,tinta:.5});
 BI.reGarra=[garra(0),garra(1)];
 const olho=f=>peca(8,7,4,3.5,f,{bojo:1.3,brilho:.7,duro:32,tinta:.5,grao:0}),iris=(g,c1,c2)=>{const q=g.createRadialGradient(.2,-.2,.1,.1,0,2.2);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.beginPath();g.arc(0,0,2.1,0,TAU);g.fill();g.fillStyle='#150a08';g.beginPath();g.arc(.4,0,1,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-.2,-.7,.4,0,TAU);g.fill()};
 BI.reOlho=[olho(g=>iris(g,'#fff4c8','#e2a63a')),olho(g=>{iris(g,'#fff6b0','#f0801c');enche(g,'M-3-2.8C-.6-3 2-1.8 3.2-.2C1.4-.9-.8-1.2-2.8-1Z',RE.noite)}),olho(g=>{g.fillStyle='#e07a28';g.beginPath();g.arc(0,0,2.1,0,TAU);g.fill();risca(g,'M-2 .1C-1 1.2 1 1.2 2 .1',RE.noite,.6)}),olho(g=>{g.fillStyle=RE.creme;g.beginPath();g.arc(0,0,2.3,0,TAU);g.fill();espiral(g,0,0,1.7,2,RE.noite,.42)})];
}
/* o jeito dele em cada momento. a: inclinação; f: asa de -1 (embaixo) a 1 (em cima); ab: quanto a mão da asa abre; fe: asa fechada */
function jeitoRei(e,u,o={}){
 const s=Math.sin,b=(v,k=1)=>({f:s(u*v)*k,f2:s(u*v-.9)*k});
 if(e==='poleiro'||e==='calma'){const r=s(u*.04);return{a:-.92+r*.012,fe:1,ca:.86+(e==='calma'?.12:0)+s(u*.021)*.06,cy:r*.3,olho:e==='calma'?(u%300<250?0:2):(u%200<188?0:2),pe:1,ga:0}}
 if(e==='desperta'){const k=suave(0,18,u);return{a:mistura(-.92,-.7,k),fe:k<.5,f:.4+.6*k,f2:.2+.8*k,ab:1,ca:mistura(.86,.34,k),bico:k*suave(10,16,u),olho:1,pe:1,ga:0,topo:k}}
 if(e==='urra'){const k=suave(4,14,u)*(1-suave(56,70,u));return{a:-.5,f:mistura(s(u*.26),.94+s(u*.8)*.06,k),f2:mistura(s(u*.26-.9),1,k),ab:1,ca:mistura(.2,-.36,k),bico:k,olho:1,ga:1,topo:k}}
 if(e==='mira'){const k=suave(18,30,u);return{a:mistura(-.35,.18,k),f:mistura(s(u*.34),.96+s(u*.9)*.04,k),f2:mistura(s(u*.34-.9),1,k),ab:1,ca:mistura(.2,.62,k),bico:suave(24,30,u)*.9,olho:1,ga:1,topo:k}}
 if(e==='mergulha')return{a:1.28,fe:1,ca:.16,olho:1,ga:0,recua:1};
 if(e==='cravado'){const j=(u%46)<20?s(u*1.2)*s((u%46)/20*Math.PI):0;return{a:1.2+j*.07,f:-.36+j*.42+s(u*.2)*.1,f2:-.2+j*.6,ab:.8,ca:.24,olho:3,ga:1,cx:j*.6}}
 if(e==='rasante')return{a:.1,f:.26+s(u*.5)*.05,f2:.3,ab:1,vela:1,ca:-.05,bico:.35,olho:1,ga:1};
 if(e==='plana'){const k=suave(0,12,u);return{a:mistura(-.35,-.62,k),f:mistura(.4,.92,k)+s(u*.9)*.03*k,f2:.7,ab:mistura(1,.35,k),ca:mistura(.2,.5,k),olho:1,ga:1,topo:k}}
 if(e==='leque'){const k=suave(12,30,u)*(1-suave(o.solta??36,(o.solta??36)+7,u));const q=u>(o.solta??36)?-suave(0,5,u-(o.solta??36))*(1-suave(14,26,u-(o.solta??36))):0;return{a:-.62,f:mistura(s(u*.28),.98,k)+q*1.2,f2:mistura(s(u*.28-.9),1,k)+q,ab:1,ca:.3,bico:k,olho:1,ga:1,topo:k}}
 if(e==='cai')return{a:mistura(.5,-.1,suave(20,50,u)),f:-.3+s(u*.3)*.2*(1-suave(30,60,u)),f2:-.4,ab:.6,ca:.5,olho:u<14?3:2,ga:0};
 return{a:-.4+s(u*.05)*.05,...b(.26),ab:1,ca:.24+s(u*.07)*.05,olho:1,ga:1};
}
/* d: jeito + {dir,t}. A origem é o meio do corpo */
function rei(g,x,y,d){
 g.save();g.translate(x,y);g.scale(d.dir,1);const l=[],A=d.a,c=Math.cos(A),s=Math.sin(A),sobe=d.fe||d.pe?0:-(d.f||0)*2.6,R=(a,b)=>[a*c-b*s+(d.cx||0),a*s+b*c+sobe+(d.cy||0)],t=d.t;
 // asa aberta: no meio da batida ela aponta para quem olha, por isso encurta em vez de girar
 const asa=(n,ox,oy,z,atraso)=>{const f=d.f||0,q=Math.abs(f)<.14?.14:Math.abs(f),sg=f<0?-1:1,h=(.36+.64*q)*z,[px,py]=R(ox,oy),a=A*.42+(d.vela?-.8:sg*mistura(-.8,-.34,q))+atraso,C=Math.cos(a),S=Math.sin(a),wx=3*z,wy=-25*h*sg,f2=d.f2||0,h2=(.42+.58*Math.max(.1,Math.abs(f2)))*z,sg2=f2<0?-1:1,ab=d.ab??1;
  l.push({p:BI['reAsaB'+n],x:px+wx*C-wy*S,y:py+wx*S+wy*C,a:a+sg*mistura(-1.05,.1,ab)*.9+(sg-sg2)*.1,sx:z*(.62+.38*ab),sy:h2*sg},{p:BI['reAsaA'+n],x:px,y:py,a,sx:z,sy:h*sg})};
 if(!d.fe)asa('L',5,-5.4,.94,.3);
 {const[a,b]=R(-13.4,-.6);l.push({p:BI.reCauda,x:a,y:b,a:A+(d.pe?.34:0)+s*0+Math.sin(t*.05)*.03,sx:1,sy:d.fe?.62:.9})}
 const ga=BI.reGarra[d.ga?1:0],ang=d.pe?0:d.recua?A+1.5:d.a>.8?A+.9:.55-A*.2;{const[a,b]=d.pe?[4.6,6.2+(d.cy||0)*0]:R(3.6,6.4),[a2,b2]=d.pe?[-1.6,6.2]:R(-1.2,7.2);l.push({p:ga,x:a,y:b,a:ang-.12,sx:.92,sy:.92},{p:ga,x:a2,y:b2,a:ang,d:.4})}
 l.push({p:BI.reCorpo,x:R(0,0)[0],y:R(0,0)[1],a:A,d:.5});
 {const[a,b]=R(11.4,-4.2);l.push({p:BI.reGola,x:a,y:b,a:A*.6+.25+Math.sin(t*.06)*.03,d:.4})}
 const ca=A+d.ca,[hx,hy]=R(15.4,-10.6),K=(a,b)=>[hx+a*Math.cos(ca)-b*Math.sin(ca),hy+a*Math.sin(ca)+b*Math.cos(ca)];
 if(d.bico>.04){const[a,b]=K(9.4,.9);l.push({p:BI.reBico,x:a,y:b,a:ca+.1+d.bico*.4})}
 l.push({p:BI.reCabeca,x:hx,y:hy,a:ca,d:.5});{const[a,b]=K(-.6,-9);l.push({p:BI.reCoroa,x:a,y:b,a:ca-.12-(d.topo||0)*.08,sx:.84,sy:.84,d:.5})}{const[a,b]=K(5.4,-3.6);l.push({p:BI.reOlho[d.olho??0],x:a,y:b,a:ca,sx:d.olho===3?1.3:1.05,sy:d.olho===3?1.3:1.05})}
 if(d.fe){const[a,b]=R(4.4,-2.4);l.push({p:BI.reAsaF,x:a,y:b,a:A+.12,d:.6})}else asa('P',.5,-5,1.04,0);
 desenhaPecas(g,l);g.restore();
 const v=(a,b)=>{const z=K(a,b);return[x+z[0]*d.dir,y+z[1]]};return{olho:v(5.4,-3.6),boca:v(17,1),cabeca:v(1,-6),ponta:v(20,3)};
}
