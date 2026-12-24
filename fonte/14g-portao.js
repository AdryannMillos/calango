/* ---------- o portão das três carrancas: tábua grossa, cinta de ferro e um lugar redondo para cada cara ---------- */
const pecaPortao=()=>BI.portaoC||(BI.portaoC=peca(48,140,24,134,g=>{
 enche(g,'M-16 0V-128H16V0Z',grad(g,-16,0,16,0,'#9a7650','#664a36','#3c2a20'));
 for(const x of[-5.4,5.4]){risca(g,`M${x} 0L${x+.6}-128`,'rgba(20,10,8,.75)',1.1);risca(g,`M${x+1.1} 0L${x+1.7}-128`,'rgba(255,226,180,.25)',.6)}
 const r=sorte(31);for(let i=0;i<52;i++){const x=-15+r()*29,y=-r()*124;risca(g,`M${x} ${y}q${(r()-.5)*2}-4 0-${4+r()*9}`,'rgba(24,12,8,.35)',.5)}
 for(const y of[-124,-87,-47,-5]){enche(g,`M-17 ${y-3.4}H17V${y+3.4}H-17Z`,grad(g,0,y-4,0,y+4,'#a8b8ba','#647278','#363f46'));for(const x of[-13,-4.4,4.4,13]){g.fillStyle='#d6e2e0';g.beginPath();g.arc(x,y-.5,1.2,0,TAU);g.fill()}}
 NICHO.forEach((y,i)=>{g.fillStyle=grad(g,-13,y-15,13,y+15,'#d8b27a','#94683f','#5a3a24');g.beginPath();g.ellipse(0,y,14.6,16.4,0,0,TAU);g.fill();
  g.fillStyle=['#a8482e','#3f6f8a','#7a5aa0'][i];g.beginPath();g.ellipse(0,y,13,14.8,0,0,TAU);g.fill();const q=g.createRadialGradient(0,y+3,2,0,y,14);q.addColorStop(0,'#0c0607');q.addColorStop(1,'#241210');g.fillStyle=q;g.beginPath();g.ellipse(0,y,11.6,13.4,0,0,TAU);g.fill();
  // o molde de uma cara, só o contorno
  for(const s of[-1,1])risca(g,`M${s*2.2} ${y-3}q${s*2}-2.6 ${s*4.4} 0`,'rgba(200,220,220,.28)',.9);risca(g,`M-5 ${y+5}Q0 ${y+8} 5 ${y+5}`,'rgba(200,220,220,.28)',.9)});
},{bojo:2.6,brilho:.35,grao:.4}));
function desenhaPortao(g,t){
 const[x,y]=portaoEm(),ab=quebradas.has('carrancas'),h=ab?8*T-7:portao.sobe,P=pecaPortao(),luz_=portao.abrindo?suave(0,30,portao.abrindo):0;
 g.save();g.beginPath();g.rect(x-32,y-8*T-1,64,8*T+9);g.clip();sombraDe(g,x,y,ab?0:40);
 for(const f of[1,0])bota(g,P,x,y-h,0,1,1,f);
 NICHO.forEach((b,k)=>{if(!feitos.has('posta'+(k+1))&&!ab)return;const Y=y-h+b;for(const f of[1,0])bota(g,BI.carranca[k],x,Y+1,0,.98,.98,f);
  if(luz_){g.globalCompositeOperation='lighter';for(const s of[-1,1])clareia(g,'#8ff0ff',x+s*4,Y-1.8,7*luz_,.95);clareia(g,'#5fdcff',x,Y,26*luz_,.5);g.globalCompositeOperation='source-over'}});
 g.restore();
}
/* a carranca que voou da mochila e ainda não chegou */
function desenhaCarrancaNoAr(g,t){
 if(!portao.fila.length||portao.t>46)return;const i=portao.fila[0],[x,y]=portaoEm(),u=suave(0,46,portao.t),x0=p.x+p.w/2,y0=p.y-16,X=mistura(x0,x,u),Y=mistura(y0,y+NICHO[i-1]+1,u)-Math.sin(u*Math.PI)*22;
 g.globalCompositeOperation='lighter';clareia(g,'#ffd98a',X,Y,30,.6);g.globalCompositeOperation='source-over';for(const f of[1,0])bota(g,BI.carranca[i-1],X,Y,MOLE?0:Math.sin(u*Math.PI*2)*.5,.7+.28*u,.7+.28*u,f);
}
