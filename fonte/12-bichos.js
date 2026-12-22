/* ---------- os bichos da caatinga ---------- */
const BI={};
function pintaBichos(){
 /* escorpião amarelo do Nordeste: faixa escura nas costas e triângulo na cabeça */
 const am='#d9a53c',ac='#f0cc6a',es='#4a2a16';
 BI.escCorpo=peca(24,12,11,8,g=>{
  const S='M-9.4-1C-9.6-4.2-6-6-.6-6.2C5.4-6.4 9.6-4.6 10.4-1.6C10.6 .6 8 1.9 4 2.1C-1 2.5-9 2.4-9.4-1Z';enche(g,S,grad(g,0,-6,0,2.4,am,ac,'#f3dc9a','#caa052'));g.save();g.clip(new Path2D(S));
  risca(g,'M-10-3.6C-5-5.4 0-5.6 5-5','rgba(74,42,22,.92)',2.1);enche(g,'M4.4-6.8L10.4-4.4L5.2-2.8Z',es);
  for(let i=0;i<6;i++)risca(g,`M${-7.6+i*2.05}-6.4C${-6.6+i*2.05}-3 ${-6.7+i*2.05} 0 ${-7.6+i*2.05} 2.6`,'rgba(96,52,20,.6)',.42);g.restore();
  g.fillStyle='#160b0a';g.beginPath();g.arc(8.3,-3.5,.62,0,TAU);g.fill();g.fillStyle='#ffe9c0';g.beginPath();g.arc(8.5,-3.72,.2,0,TAU);g.fill();risca(g,'M10.2-.9L11.4-.2M9.9-.2L10.9 .7','#7a4a22',.6);
 },{bojo:3,brilho:.5,duro:26,relevo:g=>{for(let i=0;i<6;i++)risca(g,`M${-7.6+i*2.05}-6.4C${-6.6+i*2.05}-3 ${-6.7+i*2.05} 0 ${-7.6+i*2.05} 2.6`,'#3c3c3c',.6)}});
 BI.escBraco=peca(9,5,1.6,2.5,g=>enche(g,'M-.8-1C1.6-1.6 4.8-1.3 6.2-.6C6.8 .2 6 .9 5 1C3 1.2 .6 1.3-.8 .9C-1.4 .4-1.3-.6-.8-1Z',grad(g,0,-1.4,0,1.2,ac,am)),{bojo:1.1,brilho:.5});
 BI.escPinca=peca(13,9,2.4,4.5,g=>{enche(g,'M-1.4-1.3C.8-3 4-3.2 6-2.6C8-2.2 9.6-1.2 9.8-.3C8-1 6-1 4.6-.5C3.4 .2 1 1.9-1.2 1.4C-2 .8-2-.6-1.4-1.3Z',grad(g,0,-3,0,1.6,ac,am,'#c08a30'));risca(g,'M4.6-.7C6-1.2 8-1.1 9.6-.5','#5a2c16',.4)},{bojo:1.7,brilho:.6});
 BI.escDedo=peca(9,5,1.2,2.4,g=>enche(g,'M-.6-.9C2-.9 5 .2 6.4 1.4C4 1.5 1 1.4-.8 .8C-1.2 .2-1-.6-.6-.9Z',grad(g,0,-1,0,1.6,am,'#a8742a')),{bojo:.9,brilho:.5});
 BI.escPata=peca(5,8,2.5,1.2,g=>enche(g,'M-.65-.4C0-.9 .7-.6 .8 0C1 2 .7 3.6 .4 5.2C.2 5.6-.1 5.6-.2 5.2C-.5 3.6-1 1.6-.65-.4Z',grad(g,0,0,0,5,ac,'#b27a2c')),{bojo:.6,brilho:.4,tinta:.5});
 BI.escGomo=peca(8,7,2.6,3.5,g=>{enche(g,'M-1.4-1.7C.8-2.4 2.8-2.2 3.9-1.4C4.4-.4 4.4 .6 3.9 1.4C2.8 2.2 .8 2.4-1.4 1.7C-2 .8-2-.8-1.4-1.7Z',grad(g,0,-2.2,0,2.2,ac,am,'#b98534'));risca(g,'M-1.6 .8C.6 1.4 2.6 1.4 4 .8','rgba(74,42,22,.55)',.5)},{bojo:1.8,brilho:.6});
 BI.escFerrao=peca(11,9,2.4,4,g=>{enche(g,'M-1.4-1.6C1-3 4-2.6 4.8-.9C5.3 .8 3.4 2 1.4 1.9C-.4 1.8-1.8 1.2-1.4-1.6Z',grad(g,0,-2.6,0,2,ac,'#c0862e'));enche(g,'M4.1-1.6C6.2-1.4 7.4 .4 7 2.7C6.2 1.2 5 .6 3.7 .8Z','#3a1a12')},{bojo:1.9,brilho:.8});
 /* carcará: touca preta, cara laranja, pescoço claro barrado */
 const pena=(g,n,x0,y0,dx,dy,l,w,a0,a1,c1,c2)=>{for(let i=n-1;i>=0;i--){const t=i/(n-1),a=mistura(a0,a1,t);g.save();g.translate(x0+dx*t,y0+dy*t);g.rotate(a);g.fillStyle=grad(g,0,0,0,l,c1,c1,c2);g.beginPath();g.moveTo(-w*.4,0);g.quadraticCurveTo(-w*.7,l*.6,0,l*(1-.12*Math.abs(t-.5)));g.quadraticCurveTo(w*.7,l*.6,w*.4,0);g.fill();risca(g,`M0 0L0 ${l*.86}`,'rgba(240,222,190,.22)',.2);g.restore()}};
 BI.carCorpo=peca(34,17,20,8.4,g=>{
  pena(g,6,-6.6,-1,0,2.8,10.5,2.6,1.86,1.32,'#eadfc8','#eadfc8');enche(g,'M-17.6-4.6C-16.6-2 -16.6 2.6-17.6 5L-13.6 4.2C-13-.2-13-1.6-13.6-3.6Z','#2c1a14');
  const S='M-8-1.6C-6-4.6 0-5.4 5-4.2C8-3.4 9-1 7.6 1C5.4 4-1 5.4-5 3.6C-7.6 2.4-9 0-8-1.6Z';enche(g,S,grad(g,-8,0,9,0,'#38231a','#3f2a1e','#cdb690','#efe2c4'));g.save();g.clip(new Path2D(S));
  for(let i=0;i<9;i++)risca(g,`M${.6+i*.95}-5C${1.4+i*.95}-2 ${1+i*.95} 2 ${i*.95} 5`,'rgba(58,34,24,.55)',.34);for(let i=0;i<26;i++){const r=sorte(i+40);risca(g,`M${-8+r()*9} ${-4+r()*8}q1.2 .8 2.2 .2`,'rgba(214,180,140,.18)',.3)}g.restore();
  enche(g,'M-3 3.4C-1 5.4 2 5.4 3.6 3.2L2 6C0 6.8-2 6-3 3.4Z','#e6d6b6');
 },{bojo:3.6,brilho:.12});
 BI.carCabeca=peca(17,12,5.6,6.6,g=>{
  enche(g,'M-3 3.2C-4.6 1.4-4.4-1.4-2.4-2.6C.4-4 3.4-3 4 -1C4.6 1.2 2.6 3.6 .4 4.2Z',grad(g,0,-3,0,4,'#efe2c4','#e2d0a8'));
  enche(g,'M-4.4-.6C-5.4-2.2-5-3-5.2-3.8C-3.6-3.8-3-4.8-1-4.8C1.8-4.9 4.2-3.8 4.6-2.2C2.6-1.6 .4-1.8-1-.9C-2-.2-3.2-.2-4.4-.6Z','#1d1214');
  enche(g,'M1.2-2.2C3-3 5.2-2.8 5.8-1.6C6.2-.4 5.2 1 3.4 1.2C1.8 1.2 .6-.6 1.2-2.2Z',grad(g,1,-2,6,1,'#f28a2a','#d9541e'));
  enche(g,'M5.2-2.4C7.6-2.6 9.6-1.2 9.3 1.8C8.6 .9 7.6 .6 6.4 .8C5.4 .8 4.8 .2 4.8-.6Z',grad(g,5,0,9,0,'#cfc4b0','#8f8a86'));risca(g,'M5-.1C6.2 .3 7.4 .2 8.6 .8','#5a4a44',.26);
  g.fillStyle='#fff3cf';g.beginPath();g.arc(2.9,-1.7,.95,0,TAU);g.fill();g.fillStyle='#1a0c0a';g.beginPath();g.arc(3.15,-1.65,.55,0,TAU);g.fill();risca(g,'M1.7-2.9L4.2-2.1','#1d1214',.6);
 },{bojo:2.2,brilho:.3});
 const asa=(k)=>peca(30,29,15,3.6,g=>{pena(g,8,-3.8,2.2,7.8,-.6,20,3,.34,-.3,k?'#3a251c':'#2b1a15',k?'#f0e4ca':'#e4d3b0');enche(g,'M-4.8-.8C-3-2.6 3-2.6 4.8-1C5.4 2.4 4.2 6.8 2 8.8C-1 9.4-3.8 7.4-4.8 4C-5.4 2.2-5.4 .4-4.8-.8Z',k?'#4a3024':'#38231b');for(let i=0;i<5;i++)for(let j=0;j<4;j++)risca(g,`M${-3.8+i*1.7+(j&1)*.7} ${.4+j*2}q.8 1.2 1.6 0`,'rgba(228,200,160,.28)',.32)},{bojo:1.9,brilho:.14});
 BI.asaPerto=asa(1);BI.asaLonge=asa(0);
 BI.carGarra=peca(8,8,4,1.4,g=>{risca(g,'M-.6-.4L.4 3.2','#e0a52e',1.3);for(const a of[-.9,0,.8])risca(g,`M.4 3.2q${a*1.6} .9 ${a*2.4} ${2.2-Math.abs(a)*.7}`,'#e0a52e',.85);for(const a of[-.9,0,.8]){g.fillStyle='#1d1214';g.beginPath();g.arc(.4+a*2.4,5.4-Math.abs(a)*.7,.42,0,TAU);g.fill()}},{bojo:.8,brilho:.3,tinta:.45});
 /* morcego */
 BI.morCorpo=peca(13,14,6.5,7,g=>{enche(g,'M-3.4-3.6L-3.2-6.6L-1.2-4.6C-.4-4.8 .6-4.8 1.3-4.6L3.4-6.6L3.5-3.4C4.6-1.8 4.2 1.8 2.6 3.8C1 5.6-1 5.6-2.6 3.8C-4.2 1.8-4.6-1.8-3.4-3.6Z',grad(g,0,-6,0,5,'#6d4c44','#4c322e','#7a5a4a'));enche(g,'M-2.9-5.5L-2.7-3.9L-1.7-4.4ZM3-5.5L2.9-3.8L1.7-4.4Z','#c07a6a');for(let i=0;i<30;i++){const r=sorte(i+4);risca(g,`M${(r()-.5)*5.4} ${-2+r()*6}l${(r()-.5)*.6} 1`,'rgba(230,190,160,.25)',.22)}
  for(const l of[-1,1]){g.fillStyle='#ffd36a';g.beginPath();g.arc(l*1.45,-2,.85,0,TAU);g.fill();g.fillStyle='#160b0a';g.beginPath();g.arc(l*1.3,-1.9,.42,0,TAU);g.fill()}enche(g,'M-1.4 .1C-.6 .8 .8 .8 1.5 .1C1.2 1.4-1 1.5-1.4 .1Z','#2a0f10');enche(g,'M-.9 .4L-.6 1.4L-.3 .55ZM.4 .55L.7 1.4L1 .4Z','#fff')},{bojo:2.6,brilho:.1});
 BI.morAsa=peca(19,16,2.6,6,g=>{enche(g,'M-1.2-2C2-5.4 6-5.2 8-3.6C11-3.8 14-2 15.4 2.4C13.4 1.6 12 1.8 11 3.4C9.4 2.2 7.6 2.6 6.6 5C5 3.4 3 3.6 1.6 5.4C.8 3-.6 1.6-1.4 1.2Z',grad(g,0,-4,0,5,'#5c3c38','#8a5550','#6b3f3c'));risca(g,'M-.8-1.4C3-4.6 6-4.4 8-3.4L15.2 2.2M8-3.4L11 3.2M8-3.4L6.6 4.8M7.6-3.6L1.6 5.2','#3a2422',.6)},{bojo:1,brilho:.12,relevo:g=>risca(g,'M-.8-1.4C3-4.6 6-4.4 8-3.4L15.2 2.2M8-3.4L11 3.2M8-3.4L6.6 4.8M7.6-3.6L1.6 5.2','#d8d8d8',.6)});
 /* sapo-cururu cordelista */
 const sv='#8a7a45',sc='#a8985c',sb='#e4d6a8';
 BI.sapoCorpo=peca(30,24,15,21,g=>{const S='M-12 .6C-13.4-6-10.4-13.6-4-15.4C1-16.6 7-16 10.4-11.4C13.4-7 13.4-2 12 .6Z';enche(g,S,grad(g,0,-16,0,1,sv,sc,sc,sb));g.save();g.clip(new Path2D(S));enche(g,'M-2 1C-3-6 1-12.4 7-12.6C12-12 14-5 13 1Z',sb);const r=sorte(6);for(let i=0;i<46;i++){const x=-12+r()*16,y=-15+r()*13,s=.4+r()*.8;g.fillStyle=r()<.5?'rgba(74,58,28,.55)':'rgba(214,196,130,.5)';g.beginPath();g.arc(x,y,s,0,TAU);g.fill()}g.restore();
  // colete de couro
  enche(g,'M-11.6-7C-10-12.6-6.6-15.2-3-15.4C-5-10-5.4-4-4.6 .8L-12 .8C-12.9-2-12.6-4.6-11.6-7Z',grad(g,-12,0,-4,0,'#5b301b','#8a5230'));enche(g,'M8.6-13.4C12-10.6 13.6-5 12 .8L7.6 .8C9.6-4 9.8-9 8.6-13.4Z','#7a4527');g.setLineDash([.6,.5]);risca(g,'M-3.7-14.6C-5.6-9.6-6-4-5.3 .4M8.1-12.8C9.2-8.6 9-4 7 .4','#f0cf8a',.34);g.setLineDash([])},
  {bojo:6,escama:0,brilho:.16,relevo:g=>{const r=sorte(6);for(let i=0;i<46;i++){const x=-12+r()*16,y=-15+r()*13,s=.4+r()*.8;r();g.fillStyle='#d8d8d8';g.beginPath();g.arc(x,y,s,0,TAU);g.fill()}}});
 BI.sapoCabeca=peca(28,19,13,14,g=>{const S='M-9.6-1C-10.6-5.6-8.4-8.6-5.4-9C-5-12-1.4-12.6 .2-10C2-10.6 4-10.4 5.4-9.8C6.6-12.4 10.4-12 10.8-8.6C13-6.6 13.2-2.4 11.4 .2C8 3.6-6.6 3.8-9.6-1Z';enche(g,S,grad(g,0,-12,0,3,sv,sc,sb));g.save();g.clip(new Path2D(S));const r=sorte(16);for(let i=0;i<34;i++){const x=-9+r()*20,y=-9+r()*6,s=.35+r()*.6;g.fillStyle=r()<.5?'rgba(74,58,28,.5)':'rgba(214,196,130,.5)';g.beginPath();g.arc(x,y,s,0,TAU);g.fill()}g.restore();
  risca(g,'M-8.6-1.6C-4 .8 6 1.2 11.4-1.8','#4a2c16',.5);for(const x of[-2.6,8.2]){g.fillStyle='#e9c14a';g.beginPath();g.ellipse(x,-8.6,2.4,2.2,0,0,TAU);g.fill();g.fillStyle='#160b0a';g.beginPath();g.ellipse(x+.3,-8.5,1.7,.85,0,0,TAU);g.fill();g.fillStyle='#fffbe6';g.beginPath();g.arc(x-.3,-9.3,.42,0,TAU);g.fill();risca(g,`M${x-2.7}-9.2C${x-1.4}-11.4 ${x+1.6}-11.4 ${x+2.8}-9.2`,sv,1.2)}g.fillStyle='#4a3a1c';g.beginPath();g.arc(4.6,-4.4,.35,0,TAU);g.arc(6.2,-4.5,.35,0,TAU);g.fill()},{bojo:4.4,brilho:.18});
 BI.sapoPapo=peca(20,12,10,4,g=>{const q=g.createRadialGradient(0,2,0,0,2,8);q.addColorStop(0,'#f8efcc');q.addColorStop(1,'#d9c78e');g.fillStyle=q;g.beginPath();g.ellipse(0,1.6,7.4,4.4,0,0,TAU);g.fill()},{bojo:4,brilho:.3,tinta:.4});
 BI.sapoBraco=peca(12,9,2.4,3,g=>{enche(g,'M-1.4-1.6C1.6-2.6 4.6-1.6 6.8 .4C8.2 1 8.8 2.2 8 2.6C6 3.2 1 2.6-1.2 1.4C-2.2 .4-2-1-1.4-1.6Z',grad(g,0,-2,0,3,sv,sc));for(let i=0;i<3;i++){g.fillStyle=sc;g.beginPath();g.ellipse(7.6+i*.3,1+i*.7,1.2,.55,.3,0,TAU);g.fill()}},{bojo:1.8,brilho:.14});
 BI.sapoPata=peca(18,9,9,6,g=>{enche(g,'M-7 1.4C-7.6-2.6-3-4.6 1-3.4C4-2.6 5.4-.6 7.8 .4C8.8 1 8.4 1.8 7.4 1.8L-6 1.8C-6.8 1.8-7 1.6-7 1.4Z',grad(g,0,-4,0,2,sv,sc,sb));for(let i=0;i<3;i++)risca(g,`M${5+i*.8} ${.2+i*.4}L${7.6} ${.9+i*.3}`,'rgba(74,58,28,.6)',.3)},{bojo:2.6,brilho:.14});
 BI.sapoChapeu=peca(28,14,14,10.4,g=>{enche(g,'M-12.6 .8C-10-1.6-5-2.2 0-2.2C5-2.2 10-1.6 12.6 .8C8 2.6-8 2.6-12.6 .8Z',grad(g,0,-2,0,3,'#e6c77e','#b98d48'));enche(g,'M-6.6-.8C-7-5-5.6-8.4-3.4-8.6C-1.6-8.6-1-7.6 0-7.6C1-7.6 1.6-8.6 3.4-8.6C5.6-8.4 7-5 6.6-.8C3 .4-3 .4-6.6-.8Z',grad(g,0,-9,0,0,'#eed391','#c79c56'));risca(g,'M-6.6-1.4C-3-.3 3-.3 6.6-1.4','#8f2f28',1.5);g.save();g.beginPath();g.ellipse(0,.4,11.8,2,0,0,TAU);g.rect(-5.4,-7,10.8,6);g.clip();const r=sorte(9);for(let i=0;i<120;i++){const x=(r()-.5)*24,y=-8+r()*10;risca(g,`M${x} ${y}l${r()<.5?1.3:-1.3} .7`,'rgba(110,70,24,.3)',.22)}g.restore()},{bojo:2.2,brilho:.12});
 BI.oculos=peca(18,8,9,4,g=>{for(const x of[-5.4,5.4]){g.fillStyle='rgba(220,240,250,.35)';g.beginPath();g.arc(x,0,2.7,0,TAU);g.fill();g.strokeStyle='#e9b945';g.lineWidth=.55;g.stroke()}risca(g,'M-2.7-.4C-1-1.2 1-1.2 2.7-.4','#e9b945',.5)},{bojo:.5,brilho:.5,tinta:.25});
 /* garras de lagartixa, o tesouro do santuário */
 BI.garras=peca(18,17,9,8.5,g=>{for(let i=0;i<4;i++){const a=(i-1.5)*.36;g.save();g.translate(0,5);g.rotate(a);g.translate(0,-5);enche(g,'M-1.1 5C-1.7 1-1.4-3 .2-7.4C1.3-3.4 1.5 1 1.1 5Z',grad(g,-1.4,0,1.4,0,'#a86f1c','#ffe08a','#c98a26'));g.restore()}enche(g,'M-5 3.6C-3 5.6 3 5.6 5 3.6L4.2 7C2 8.2-2 8.2-4.2 7Z',grad(g,0,3.6,0,8,'#8a5230','#5b301b'));for(let i=-1;i<=1;i++){g.fillStyle='#e9b945';g.beginPath();g.arc(i*2.4,6.2,.6,0,TAU);g.fill()}},{bojo:1.1,brilho:1});
 /* tostão */
 BI.tostao=peca(7,7,3.5,3.5,g=>{g.fillStyle='#e2a92f';g.beginPath();g.arc(0,0,2.7,0,TAU);g.fill();g.strokeStyle='#8a5a14';g.lineWidth=.3;g.beginPath();g.arc(0,0,2.05,0,TAU);g.stroke();g.fillStyle='#8a5a14';estrela(g,0,0,1.5,5,.45);g.fill()},{bojo:.8,brilho:1,tinta:.5,relevo:g=>{g.strokeStyle='#d8d8d8';g.lineWidth=.5;g.beginPath();g.arc(0,0,2.4,0,TAU);g.stroke();g.fillStyle='#d8d8d8';estrela(g,0,0,1.5,5,.45);g.fill()}});
}
/* escorpião. d: {dir,t,arma(0..1 = preparando o bote),bote(0..1)} */
function escorpiao(g,x,y,d){
 g.save();g.translate(x,y);g.scale(d.dir,1);const t=d.t,l=[],an=d.parado?0:1,bob=Math.sin(t*.22)*.25*an,arm=d.arma||0,bt=d.bote||0,cx=-arm*2.2+bt*3.4,cy=-4.4+bob+arm*.9;
 const pata=(i,z)=>{const f=t*.26+i*1.7+(z?Math.PI*.8:0),bx=-5.4+i*3.6+cx,ty=Math.min(0,Math.sin(f))*1.7*an,tx=bx+(i-1.5)*2.1+Math.cos(f)*1.5*an+(z?1:0),q=dobra(bx,cy+.6,tx,-.3+ty,3.9,5.2,i<2?1:-1);l.push({p:BI.escPata,x:bx,y:cy+.6,a:q.a1,sy:.74},{p:BI.escPata,x:q.ex,y:q.ey,a:q.a2,sx:.8,sy:.94})};
 for(let i=0;i<4;i++)pata(i,1);
 // cauda erguida em arco, com o ferrão mirando para a frente
 const pinca=(z)=>{const a=(z?-.42:.12)+Math.sin(t*.09+z)*.07-arm*.5+bt*.25,px=8.4+cx,py=cy-.6+(z?-1.2:.6),ex=px+Math.cos(a)*5.4,ey=py+Math.sin(a)*5.4,b=a-.5+(z?0:.36)+arm*.3,ab=.24+Math.abs(Math.sin(t*.07+z))*.2+arm*.4-bt*.3;l.push({p:BI.escBraco,x:px,y:py,a,d:z?0:.5},{p:BI.escDedo,x:ex+Math.cos(b)*3,y:ey+Math.sin(b)*3+.6,a:b+ab},{p:BI.escPinca,x:ex,y:ey,a:b,d:z?0:.5})};
 pinca(1);
 let px=-8.4+cx,py=cy-2,a=mistura(Math.PI+.62-arm*.34,Math.PI*1.5+.35,bt)+Math.sin(t*.06)*.05;const es=1+.34*bt;const cauda=[];
 for(let i=0;i<5;i++){cauda.push({p:BI.escGomo,x:px,y:py,a,sx:(1-i*.05)*es,sy:1-i*.07,d:.5});px+=Math.cos(a)*3.9*es*(1-i*.04);py+=Math.sin(a)*3.9*es*(1-i*.04);a+=mistura(mistura(.52,.5,arm),.16+i*.11,bt)+Math.sin(t*.06-i*.5)*.03}
 cauda.push({p:BI.escFerrao,x:px,y:py,a:a+.1,d:.5});
 l.push(...cauda,{p:BI.escCorpo,x:cx,y:cy,a:arm*.06-bt*.05,d:.5});for(let i=0;i<4;i++)pata(i,0);pinca(0);
 desenhaPecas(g,l);g.restore();
}
/* carcará. d: {dir,t,mergulho(0..1),arma(0..1)} */
function carcara(g,x,y,d){
 g.save();g.translate(x,y);g.scale(d.dir,1);const t=d.t,m=d.mergulho||0,ar=d.arma||0,f=Math.sin(t*(.24+ar*.2)),l=[],by=-f*1.5*(1-m),a=mistura(-.06-ar*.5,.78,m);
 g.translate(0,by);g.rotate(a);
 // no meio da batida a asa aponta para quem olha: encurta em vez de girar
 const asa=(p,ox,oy,s,q)=>({p,x:ox,y:oy,a:mistura(q>0?Math.PI-.42:.42,1.76,m),sx:s*mistura(1,.62,m),sy:s*mistura(.34+.66*Math.min(1,Math.abs(q)),.96,m)}),bat=mistura(f,.55+f*.45,ar);
 l.push(asa(BI.asaLonge,1.6,-2.4,.92,bat+.16));l.push({p:BI.carGarra,x:-1.4,y:3.6,a:mistura(.9,-.5,Math.max(m,ar))},{p:BI.carGarra,x:.8,y:3.8,a:mistura(.8,-.7,Math.max(m,ar)),d:.4});
 l.push({p:BI.carCorpo,x:0,y:0});l.push({p:BI.carCabeca,x:7.4,y:-2.6,a:-a*.62+Math.sin(t*.1)*.05,d:.5});l.push({...asa(BI.asaPerto,-.4,-2.2,1,bat),d:.6});
 desenhaPecas(g,l);g.restore();
}
/* morcego. d: {dir,t,dorme} */
function morcego(g,x,y,d){
 g.save();g.translate(x,y);g.scale(d.dir,1);const l=[],f=Math.sin(d.t*.42);
 if(d.dorme){g.rotate(Math.PI);l.push({p:BI.morAsa,x:-1.4,y:-1,a:1.35,sx:-.72,sy:.72},{p:BI.morAsa,x:1.4,y:-1,a:-1.35,sx:.72,sy:.72},{p:BI.morCorpo,x:0,y:0,d:.5})}
 else{g.translate(0,-f*1.8);l.push({p:BI.morAsa,x:-2,y:-1,a:f*.62+.1,sx:-1,sy:mistura(1,.7,Math.abs(f))},{p:BI.morAsa,x:2,y:-1,a:-f*.62-.1,sy:mistura(1,.7,Math.abs(f))},{p:BI.morCorpo,x:0,y:0,a:Math.sin(d.t*.1)*.06,d:.5})}
 desenhaPecas(g,l);g.restore();
}
/* o sapo cordelista. d: {t,fala} */
function sapo(g,x,y,d){
 g.save();g.translate(x,y);const t=d.t,b=Math.sin(t*.045),papo=d.fala?.55+Math.abs(Math.sin(t*.16))*.6:.35+Math.max(0,Math.sin(t*.045))*.3,l=[];
 l.push({p:BI.sapoPata,x:7,y:-1.6,sx:.86,sy:.86},{p:BI.sapoBraco,x:9.4,y:-9.4+b*.2,a:.42+(d.fala?Math.sin(t*.1)*.24:0)});
 l.push({f:(g,f)=>{const c=Math.cos(.42),s=Math.sin(.42);if(!f){g.fillStyle='#1b0f10';g.save();g.translate(17.6,-6+b*.2);g.rotate(-.16+(d.fala?Math.sin(t*.1)*.2:0));g.fillRect(-4,-4.4,8,9.6);g.restore()}else{g.save();g.translate(17.6,-6+b*.2);g.rotate(-.16+(d.fala?Math.sin(t*.1)*.2:0));folheto(g,0,-3.8,6.8,8.4,2);g.restore()}}});
 l.push({p:BI.sapoCorpo,x:0,y:-1+b*.1,sy:1+b*.012,d:.5},{p:BI.sapoPapo,x:3.4,y:-14+b*.3,sx:.7+papo*.3,sy:.55+papo*.6,d:.5},{p:BI.sapoCabeca,x:1.4,y:-15.6+b*.35,a:(d.fala?Math.sin(t*.11)*.04:0),d:.5},{p:BI.oculos,x:4.2,y:-23.8+b*.35,sx:1,sy:.92},{p:BI.sapoChapeu,x:1.8,y:-27.8+b*.4,a:-.08,sx:.86,sy:.86,d:.5},{p:BI.sapoPata,x:-3.4,y:-1.4,d:.5},{p:BI.sapoBraco,x:-7.4,y:-9+b*.2,a:.9,d:.5});
 desenhaPecas(g,l);g.restore();
}
/* a cauda caída no chão, mexendo sozinha. d: {t,money} */
function caudaSolta(g,x,y,d){
 const k=d.t<260?1:.42,t=d.t,p=[{x:x+3,y:y-2.4,w:5.2}];let a=Math.PI+.1;const n=15;
 for(let i=1;i<=n;i++){a+=Math.sin(t*.34*(k*.6+.4)-i*.62)*.36*k*(i/n+.2);const q=p[i-1];p.push({x:q.x+Math.cos(a)*1.75,y:Math.min(y-1,q.y+Math.sin(a)*1.75),w:5.2*(1-i/n)**.78+.42})}
 const tb=GRANDE?CAL.cauda:CAL.caudaT||CAL.cauda;tuboVivo(g,0,p,tb);tuboVivo(g,1,p,tb);g.fillStyle='#e8a07a';g.beginPath();g.ellipse(x+3.4,y-2.4,1.1,2.3,0,0,TAU);g.fill();g.fillStyle='#c4604a';g.beginPath();g.arc(x+3.6,y-2.4,.9,0,TAU);g.fill();
}
