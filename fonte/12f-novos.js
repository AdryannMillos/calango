/* ---------- galo de barro, traíra, os prêmios dos chefes e tudo o que eles jogam ---------- */
function pintaNovos(){
 const cr='#f4e2bb',am='#eeb93e',vm='#c8372c',az='#2f6f9e',vd='#3f8a58',tinta='#33140f';
 /* galo de barro: boneco de feira em cima de um pezinho redondo */
 BI.gaBase=peca(18,9,9,4,g=>{enche(g,'M-6.6 2.6C-7.4 .6-5-1.6-2-2.4L2-2.4C5-1.6 7.4 .6 6.6 2.6C3 4-3 4-6.6 2.6Z',grad(g,0,-3,0,4,'#d9955f','#a9653a'));risca(g,'M-6.6 1.2C-3 2.6 3 2.6 6.6 1.2',vm,.9)},{bojo:2.2,brilho:.35});
 BI.gaCorpo=peca(24,22,11,12,g=>{const S='M-8.6-3C-9-6.4-5-7.6-1.6-6.2C1.4-5 2.8-8.4 5.6-9.8C9.4-10.4 11-6 10.2-1C9.2 5 4.4 7.8-.8 7C-5.8 6.4-8.4 2.4-8.6-3Z';enche(g,S,grad(g,-8,-8,8,8,'#fff3d2',cr,'#d9b682'));g.save();g.clip(new Path2D(S));
  enche(g,'M4-12C7-7 8-2 5.6 4L13 4L12-12Z',vm);for(let i=0;i<5;i++){g.fillStyle=cr;g.beginPath();g.arc(7.4+(i&1)*1.4,-8+i*2.6,.62,0,TAU);g.fill()}risca(g,'M4.4-10C7-6 7.6-1.6 5.4 4.4',am,1);
  for(let i=0;i<9;i++){const r=sorte(i+5);g.fillStyle=tinta;g.beginPath();g.arc(-7+r()*10,-3+r()*8,.4,0,TAU);g.fill()}risca(g,'M-9 4.4C-4 7 3 7.4 8 4',az,1.3);g.restore()},{bojo:4.4,brilho:.42,duro:20,grao:.2});
 BI.gaAsa=peca(15,11,5,4.6,g=>{enche(g,'M-3.2-2.4C0-4.2 4-3.4 6.8-.6C8.4 .6 8.6 2 7.4 2.2C7 3.6 5.4 4 4 3.4C2.4 4.8 0 4.6-1.6 3C-3.8 1.6-4.4-1-3.2-2.4Z',grad(g,0,-4,0,4.4,'#4f96c4',az));risca(g,'M-1-1.4C1.6-1.6 4-.4 6.4 1.6M-1.6 .8C.6 .8 2.4 1.6 4.2 3',cr,.6);g.fillStyle=am;g.beginPath();g.arc(-1.6-.4,-.6,.8,0,TAU);g.fill()},{bojo:1.8,brilho:.4});
 BI.gaCauda=peca(30,30,20.5,19.5,g=>{[['M1.4 3C-5 3-10.4-.4-13.4-6C-15-2.4-13 3-8 5.6C-4 7.2 0 6.4 1.4 3Z',vd],['M1.6 1.6C-3 0-7.6-5-8.6-11.6C-12-9.6-12.4-3-8.6 1.4C-5.2 5-.6 5 1.6 1.6Z',am],['M2.4 .6C-.6-2.4-3-8.4-2-14.6C-6.4-13.6-8-7-5.6-2C-3.6 2 .6 3.4 2.4 .6Z',vm],['M3.4 .6C2.4-3.6 2.4-8.6 5-12.6C.8-13.4-2-8.6-1.4-3.6C-.8 .4 1.8 2.6 3.4 .6Z',az]].forEach(([s,c])=>{enche(g,s,c);risca(g,s,'rgba(40,16,12,.35)',.4)});risca(g,'M-10.6-2C-8 2-4 3.8 0 3.4M-7.8-6.4C-6.4-2-3 1.4 .6 1.8M-3.6-9.6C-3.6-5-1.6-1 1.6 .8','rgba(255,244,214,.75)',.55)},{bojo:2.2,brilho:.4});
 BI.gaCabeca=peca(19,18,7,11.4,g=>{enche(g,'M-3.4-4.4C-4.8-7.4-3-9.4-1.4-7.6C-1.2-10.4 1.4-10.6 1.6-7.8C2.8-10 5.2-8.8 4.2-5.4Z',vm);enche(g,'M-4 3.6C-5.4 .4-4.8-4.4-1-5.4C3-6.2 5.4-3.6 5-.6C4.6 2.4 1.4 5.4-1.2 5.6C-2.6 5.6-3.6 4.8-4 3.6Z',grad(g,0,-6,0,6,'#fff3d2',cr));enche(g,'M4.4-3C6.8-2.8 9-1.4 9.8 .2C7.8 .6 5.6 .6 4.2-.2Z',am);enche(g,'M2.6 .8C4.6 .8 5.2 3 4 4.8C2.6 5.2 1.8 2.6 2.6 .8Z',vm);g.fillStyle='#fff';g.beginPath();g.arc(1.6-.2,-2,1.5,0,TAU);g.fill();g.fillStyle=tinta;g.beginPath();g.arc(1.9,-1.9,.8,0,TAU);g.fill();risca(g,'M-.4-4C.8-4.4 2.2-4 3.2-3',tinta,.55)},{bojo:2.4,brilho:.4});
 /* traíra: peixe escuro e dentuço */
 BI.trCorpo=peca(29,16,13,8.4,g=>{const S='M-10.4-.6C-7-4.2-1-5.6 4.4-4.6C8.4-3.8 11.6-2.6 13.4-1C12 .4 9.6-.2 7.8 .8C9.6 1.8 11.6 1.6 12.8 2.4C10 5 3.4 5.2-2 4.2C-6 3.4-9.2 1.6-10.4-.6Z';enche(g,'M-3.4-4.6C-1.8-8 2.6-8 3.8-4.4Z','#4c5c48');enche(g,S,grad(g,0,-5.6,0,5,'#3f5346','#6d8160','#c9c79c','#e9e2c0'));g.save();g.clip(new Path2D(S));for(let i=0;i<34;i++){const r=sorte(i+61);g.fillStyle=r()<.6?'rgba(28,40,32,.55)':'rgba(210,214,150,.35)';g.beginPath();g.ellipse(-10+r()*20,-5+r()*7,.5+r()*.8,.4+r()*.4,0,0,TAU);g.fill()}g.restore();
  enche(g,'M13-.9C11.6 .4 9.6-.2 7.8 .8C9.6 1.8 11.6 1.6 12.6 2.3C11.6 2.4 8 2.4 6.4 .8C8-.6 11-.8 13-.9Z','#7c1f22');for(let i=0;i<4;i++){enche(g,`M${8.4+i*1.2} ${.2-i*.24}L${8.9+i*1.2} ${1.5-i*.1}L${9.4+i*1.2} ${.1-i*.24}Z`,'#fffbe8');enche(g,`M${8.6+i*1.1} ${1.4+i*.16}L${9.1+i*1.1} ${.4+i*.2}L${9.5+i*1.1} ${1.6+i*.16}Z`,'#fffbe8')}
  g.fillStyle='#ffd44a';g.beginPath();g.arc(6.8,-2.2,1.35,0,TAU);g.fill();g.fillStyle='#160a08';g.beginPath();g.arc(7.1,-2.1,.7,0,TAU);g.fill();risca(g,'M5.2-3.9L8.6-3','#26342a',.7);enche(g,'M-.6 1.4C1.4 1.6 2 3.8 .4 5.4C-1.4 4.8-2 2.6-.6 1.4Z','#8a9a68')},{bojo:3,brilho:.7,duro:24,escama:1.1});
 BI.trCauda=peca(13,14,11,7,g=>{enche(g,'M1-1.6C-3-2.4-6.4-5.4-8.6-5.6C-7.4-2.6-7-.8-7.6 .2C-7 1.4-7.4 3.4-8.4 5.8C-6 5.4-3 2.6 1 1.6Z',grad(g,-8,0,1,0,'#8a9a68','#56694f'));for(const y of[-3.4,0,3.4])risca(g,`M-7 ${y}L-.6 ${y*.24}`,'rgba(26,38,30,.5)',.4)},{bojo:1,brilho:.4});
 /* penas de carcará amarradas com fita: o prêmio do rei */
 BI.penas=peca(24,32,12,23,g=>{for(const a of[-.56,.56,0])poePena(g,0,2,Math.PI+a,()=>penaLonga(g,21.5-Math.abs(a)*4,6.4,[RE.escuro,RE.creme,RE.creme,RE.noite],4,RE.noite));enche(g,'M-2.4 .4L2.4 .4L2 3L-2 3Z',vm);enche(g,'M-1 2.6C-4 2-5.4 4-4.4 5.2C-2.6 5.4-1 4.4 0 3C1 4.4 2.6 5.4 4.4 5.2C5.4 4 4 2 1 2.6Z','#e2574a')},{bojo:1.6,brilho:.25});
 BI.laco=peca(15,11.4,7.5,4.8,g=>{enche(g,'M0 0C-2.4-3.6-6-3.8-6.4-1.4C-6.8 1.6-3 2.8 0 0C2.4-3.6 6-3.8 6.4-1.4C6.8 1.6 3 2.8 0 0Z',vm);enche(g,'M-.6 .4L-3.4 4.2L-1.8 3.8L-1 4.4L.2 1ZM.6 .4L3.4 4.2L1.8 3.8L1 4.4L-.2 1Z','#a32a22');g.fillStyle='#e2574a';g.beginPath();g.arc(0,.1,1.2,0,TAU);g.fill()},{bojo:1.4,brilho:.3});
 /* asinha que aparece nas costas do calango no segundo pulo */
 BI.asinha=peca(31,21,23,6.4,g=>{for(let i=0;i<6;i++)poePena(g,-1+i*.7,-1+i*.5,1.62-i*.2,()=>penaLonga(g,19-i*1.5,5,[RE.escuro,RE.creme,RE.creme,RE.noite],3,RE.noite));for(let i=0;i<5;i++)poePena(g,0+i*.6,-1+i*.5,1.56-i*.2,()=>penaLonga(g,9-i*.6,4,[RE.meio,RE.claro],0))},{bojo:1.4,brilho:.2});
 /* o que os chefes jogam */
 BI.onda=peca(32,23,17,18,g=>{enche(g,'M-14 3C-13-3-9-10-1-13.4C5-15.6 11-12.8 12.4-8C8.6-10 4.8-8.6 4.6-5C4.6-1.4 8.6 .6 12.6 3Z',grad(g,0,-15,0,3,'#f2a65a','#c9713a','#8a4526'));risca(g,'M-10 1C-8.6-5-4.6-10 2-11.6M-5 1.6C-4.4-3-2.4-6.8 1.6-8.6','rgba(255,232,190,.7)',.9);for(const[x,y,r]of[[-6,-1,1.6],[-1,-2.6,1.3],[2,.6,1.7],[7.6,1.4,1.3],[-10,1.2,1.2]]){g.fillStyle='#f0cf9c';g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}},{bojo:2.6,brilho:.25});
 BI.potes=[[vm,cr],[az,am],[vd,cr]].map(([a,b],i)=>peca(20,20,10,10,g=>{const S='M-3.8-7.4L3.8-7.4C4.4-6 3.6-5.2 3.4-4.4C7.6-3 8.6 2 6.4 5C5 7 3 7.6 0 7.6C-3 7.6-5 7-6.4 5C-8.6 2-7.6-3-3.4-4.4C-3.6-5.2-4.4-6-3.8-7.4Z';enche(g,S,grad(g,-7,0,7,0,'#d98a55','#c0703e','#8f4a28'));g.save();g.clip(new Path2D(S));risca(g,'M-9-1.4Q0 .6 9-1.4',b,1);risca(g,'M-9 4Q0 6 9 4',b,1);for(let k=0;k<6;k++)virgula(g,-6+k*2.5,.6+(k&1)*.4,.7,i,a);g.restore();g.fillStyle='#2a100b';g.beginPath();g.ellipse(0,-7,3,.9,0,0,TAU);g.fill()},{bojo:3.4,brilho:.6,duro:20}));
 BI.dardo=peca(28,11,14,5.5,g=>{g.save();g.translate(7,0);g.rotate(Math.PI/2);penaLonga(g,18.4,7,[RE.creme,RE.creme,RE.creme,RE.escuro],3,RE.noite);g.restore();enche(g,'M6-1.1C8.6-1.2 10.8-.6 12 0C10.8 .6 8.6 1.2 6 1.1Z','#fff3d2');risca(g,'M-10 0L8 0','#fdf3dc',.7)},{bojo:1.3,brilho:.4});
 BI.gota=peca(15,13,7.5,6.5,g=>{enche(g,'M-6.4 .6C-4-1.4-2.6-4.4 1-4.6C4.6-4.6 6-2 5.8 .4C5.6 3 3.4 4.8 .8 4.6C-2.4 4.4-3.6 1.8-6.4 .6Z',grad(g,0,-4.6,0,4.6,'#e9ff8a','#a8d63a','#5f8f1e'));g.fillStyle='rgba(255,255,240,.9)';g.beginPath();g.ellipse(2.4,-2,1.3,.8,-.5,0,TAU);g.fill()},{bojo:2.4,brilho:.9,duro:28});
}
/* galo de barro. x,y no chão. d: {dir,t,arma(0..1),ar,vy} */
function galo(g,x,y,d){
 g.save();g.translate(x,y);g.scale(d.dir,1);const a=d.arma||0,k=d.ar?-.06:a*.2,t=d.t,tr=a>.5?Math.sin(t*1.3)*.5:0;g.rotate(d.ar?trava((d.vy||0)*.05,-.24,.3):0);g.scale(1+k*.6,1-k);
 const f=d.ar?Math.sin(t*.9)*.7-.5:a*-.5;
 desenhaPecas(g,[{p:BI.gaBase,x:0,y:-3},{p:BI.gaCauda,x:-6.6+tr,y:-13.4,a:Math.sin(t*.09)*.05-a*.16,d:.4},{p:BI.gaCorpo,x:tr,y:-12,d:.5},{p:BI.gaAsa,x:-1.4+tr,y:-12,a:f,d:.5},{p:BI.gaCabeca,x:6.6+tr*1.4,y:-20.4+a*2.4,a:Math.sin(t*.07)*.06+a*.22,d:.5}]);g.restore();
}
/* traíra no ar. a: para onde vai o nariz */
function traira(g,x,y,d){g.save();g.translate(x,y);g.scale(d.dir,1);g.rotate(d.a||0);const w=Math.sin(d.t*.8)*.3;desenhaPecas(g,[{p:BI.trCauda,x:-9.4,y:0,a:w},{p:BI.trCorpo,x:0,y:0,a:-w*.18,d:.4}]);g.restore()}
/* os tesouros, por nome, como aparecem no pedestal e na mão dele */
function premioVivo(g,id,x,y,t,k=1){
 if(id==='ticao'||id==='escondido'||id==='sotao')return ticao(g,x,y);
 // fogos, caixa, palma e pecinhas de promessa são pintados na hora (14i e 14j)
 const fg={busca:'b',rojao:'r',bomba:'m'}[id];if(fg){g.globalCompositeOperation='lighter';clareia(g,'#ffb04a',x,y,18*k,.45+.15*Math.sin(t*.2));g.globalCompositeOperation='source-over';return pintaFogo(g,fg,x,y,1.45*k,true,Math.sin(t*.06)*.12)}
 if(id==='gaveta')return pintaGaveta(g,x,y,.82*k);if(id==='cola')return pintaPalma(g,x,y,.86*k);if(id.startsWith('dom-'))return exVoto(g,id.slice(4),x,y,1.35*k);
 if(id==='quartinha')return pintaQuartinha(g,x,y+1,Math.sin(t*.05)*.05,1.05*k);
 if(id.startsWith('rot-'))return rotulo(g,id.slice(4),x,y-1,13*k);if(id==='cauda'||id.startsWith('cauda-')){const f=(DONOS[id.slice(6)]||DONOS['v8-0']).f;return LAG.solta(g,x+LAG.E[f].L*.46*k,y+1,-.12,f,t,k)}if(id.startsWith('carranca'))return void[1,0].forEach(c=>bota(g,BI.carranca[(+id[8]||1)-1],x,y+1,0,.8*k,.8*k,c));
 {const v=VIVO_NOVO[id.replace(/[-\d].*$/,'')];if(v){for(const c of[1,0])bota(g,BI[v[0]],x+v[1],y+v[2]*k,0,.86*k,.86*k,c);return}}
 const l={chifre:[{p:BI.boChifre,x:-4,y:8,a:.05,sx:.92,sy:.92}],penas:[{p:BI.penas,x:0,y:9,sx:.92,sy:.92}],guizo:[{p:BI.coGuizo,x:0,y:9,a:Math.sin(t*1.5)*(t%90<30?.16:0),sx:1.05,sy:1.05},{p:BI.laco,x:0,y:9.6,sx:.92,sy:.92}]}[id];
 g.save();g.translate(x,y);g.scale(k,k);desenhaPecas(g,l);g.restore();
}
/* onda, pote, pena, veneno e poça. x,y: canto da caixa */
function tralha(g,q,x,y,t){
 const cx=x+q.w/2,pe=y+q.h;
 if(q.k==='onda'){
  if(q.espera>0){for(let i=0;i<4;i++){const h=Math.abs(Math.sin(t*.5+i*1.7))*5;g.fillStyle='#1b0f10';g.beginPath();g.arc(cx-8+i*5.2,pe-2-h,2,0,TAU);g.fill();g.fillStyle='#d98a55';g.beginPath();g.arc(cx-8+i*5.2,pe-2-h,1.3,0,TAU);g.fill()}return}
  const s=Math.sign(q.vx)||1,k=suave(0,8,q.t)*(1-suave(138,150,q.t)),z=.92+Math.sin(t*.6)*.07;g.globalCompositeOperation='lighter';clareia(g,'#ff8a3c',cx,pe-7,24*k,.34);g.globalCompositeOperation='source-over';for(const c of[1,0])bota(g,BI.onda,cx,pe,0,s*(.78+.1*(1-z)),z*k*.96,c);return}
 if(q.k==='pote'){const p=q.tipo?BI[q.tipo]:BI.potes[q.q||0],cai=q.t>=q.avisa,j=cai?0:Math.sin(t*1.5)*1.3*suave(0,q.avisa,q.t)+Math.sin(t*1.5)*.4;
  // a sombra no chão mostra onde vai cair
  const f=chaoEm(cx,y+20),k=cai?1:.35+.65*q.t/q.avisa;g.globalAlpha=.5*k;g.fillStyle='#3a0d08';g.beginPath();g.ellipse(cx,f-.5,12*k,3*k,0,0,TAU);g.fill();g.globalAlpha=.9*k;g.strokeStyle='#ff5a30';g.lineWidth=.9;g.beginPath();g.ellipse(cx,f-.5,12*k,3*k,0,0,TAU);g.stroke();g.globalAlpha=1;
  for(const c of[1,0])bota(g,p,cx+j,y+7.5,cai?q.t*.05*(q.q-1):j*.05,1,1,c);return}
 if(q.k==='pena'){const a=Math.atan2(q.vy,q.vx);if(q.presa)g.globalAlpha=Math.min(1,q.presa/16);else if(!MOLE){g.globalCompositeOperation='lighter';for(let i=1;i<4;i++)clareia(g,'#ffd27a',cx-q.vx*i*2.2,y+q.h/2-q.vy*i*2.2,6-i,.3);g.globalCompositeOperation='source-over'}const al=g.globalAlpha;for(const c of[1,0]){g.save();g.translate(cx-Math.cos(a)*(q.presa?5:0),y+q.h/2-Math.sin(a)*(q.presa?5:0));g.rotate(a);const p=BI.dardo;g.globalAlpha=al;g.drawImage(c?p.k2:p.t||p.c2,-p.x,-p.y,p.w,p.h);g.restore()}g.globalAlpha=1;return}
 if(q.k==='gota'){const a=Math.atan2(q.vy,q.vx);g.globalCompositeOperation='lighter';clareia(g,'#a8e03a',cx,y+4,15,.45);g.globalCompositeOperation='source-over';for(const c of[1,0])bota(g,BI.gota,cx,y+4,a,1,1,c);return}
 // poça: borbulha enquanto queima; quando apaga, já dá para pisar
 const k=suave(0,6,q.t)*(1-suave(96,120,q.t)),l=q.w*.56*k;if(k<=0)return;
 g.globalCompositeOperation='lighter';clareia(g,'#9ad82e',cx,pe-1,24*k,.4);g.globalCompositeOperation='source-over';
 for(const[c,e,h]of[['#1b0f10',1.4,1.2],['#6f9a22',0,0],['#b8e046',-2.4,-.7]]){g.fillStyle=c;g.beginPath();g.ellipse(cx,pe-1.4,Math.max(.1,l+e),Math.max(.1,3*k+h),0,0,TAU);g.fill()}
 for(let i=0;i<4;i++){const u=((q.t*.034+i*.27)%1),r=1.7*Math.sin(u*Math.PI)*k;if(r<.2)continue;const X=cx-9+i*6;g.fillStyle='#1b0f10';g.beginPath();g.arc(X,pe-2.4-u*4,r+.6,0,TAU);g.fill();g.fillStyle='#dcff7a';g.beginPath();g.arc(X,pe-2.4-u*4,r,0,TAU);g.fill()}
}
