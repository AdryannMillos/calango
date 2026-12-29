/* ---------- as assombrações na tela: o que fica atrás da sala, no meio dela e por cima de tudo ---------- */
/* atrás das pedras: o velho do saco no canavial, e a moça que cresceu até tapar a lua */
function lendaFundo(g,k,r,lx,ly,t,a){
 const v=lenda.velho;
 if(r.id==='e1'&&v&&v.modo!=='longe'){g.setTransform(E,0,0,E,-lx*E,-ly*E);pintaPapaFigo(g,v.x-(v.modo==='anda'&&estado==='jogo'?v.d*PASSO_DELE*(1-a):0)-r.x*T,v.y-r.y*T+1,v.d,v.f,{baixa:v.baixa})}
 if(r.id==='e2'&&lenda.cresce>.01){const c=k.cam[0];g.setTransform(E,0,0,E,0,0);const[x,y]=luaDaqui(c,lx,ly);mocaGigante(g,x,y,lenda.cresce,t)}
}
const luaDaqui=(c,lx,ly)=>[c.w*.3-lx*c.fx,c.h*.3-ly*c.fy];
/* os vaga-lumes que mostram por onde se sobe para o Sobrado */
const TRILHA_LUME=[[18.2,7],[21,12.6],[24.5,15],[27,12],[24.5,9],[27.4,6],[22.4,4],[20.2,1.2],[20,-1]].map(([x,y])=>[x*T,y*T]);
function lumesDaMoca(g,t,fn){const n=TRILHA_LUME.length-1;for(let i=0;i<16;i++){const u=((t*.0011+i/16)%1)*n,j=u|0,f=u-j,[x0,y0]=TRILHA_LUME[j],[x1,y1]=TRILHA_LUME[j+1];fn(mistura(x0,x1,f)+Math.sin(t*.05+i*2.1)*7,mistura(y0,y1,f)+Math.cos(t*.043+i*1.7)*6,.45+.55*Math.abs(Math.sin(t*.06+i*1.3)))}}
/* no meio da sala, atrás de gente e de bicho */
function lendaMeio(g,r,lx,ly,t){
 if(r.id==='e2'){const l=feitos.has('lampiao');posteVelho(g,POSTE_X*T,19*T+1,182,l,t)}
 else if(r.id==='e6'){const x=REBOCO.x-r.x*T,y=REBOCO.y-r.y*T;if(x<lx-70||x>lx+VW+70||y<ly-80||y>ly+VH+80)return;if(feitos.has('emparedada'))vaoDaParede(g,x,y,.86,t,lenda.livre);else pintaEmparedada(g,x,y,.86,t,lenda.sai,lenda.fere)}
 else if(r.id==='e1'){
  const x=COVA_X*T,y=r.chao[x|0];cruzDeBeira(g,x+19,r.chao[x+19|0]+2);
  if(feitos.has('sonho')&&!feitos.has('botija')){const k=.6+.4*Math.sin(t*.06);g.globalCompositeOperation='lighter';clareia(g,'#ffc94a',x,y-4,30,.5*k);g.globalCompositeOperation='source-over';enche(g,`M${x-13} ${y+1}C${x-8} ${y-5} ${x+7} ${y-6} ${x+13} ${y+1}Z`,TINTA_);enche(g,`M${x-11.4} ${y+1}C${x-7} ${y-3.8} ${x+6} ${y-4.6} ${x+11.4} ${y+1}Z`,'#6a4630');if(t%80<10)brilhoOuro(g,x+3,y-5,Math.sin(t%80/10*Math.PI)*1.3)}
  else if(feitos.has('botija')){enche(g,`M${x-14} ${y}C${x-9} ${y+5} ${x+9} ${y+5} ${x+14} ${y}Z`,'#160b0c');for(const[a,b,q]of[[-16,-1,.4],[13,-2,-.7],[17,0,.2]]){g.save();g.translate(x+a,y+b);g.rotate(q);enche(g,'M-5 1C-4-4 3-5 5-1L2 2Z',TINTA_);enche(g,'M-3.8 .4C-3-3 2.4-3.8 3.8-.8L1.6 1Z','#b8623a');g.restore()}}
 }
}
/* por cima do calango, em unidades do mundo */
function lendaFrente(g,r,lx,ly,t,a){
 const ox=r.x*T,oy=r.y*T,v=lenda.velho;
 if(r.id==='e1'&&v&&v.modo!=='longe'&&v.luz>0){
  const L=luzDele(v),x=L.x-(v.modo==='anda'&&estado==='jogo'?v.d*PASSO_DELE*(1-a):0),viu=Math.min(1,v.visto/14),c=viu>.1?'255,140,80':'255,214,130',q=Math.asin(trava((v.y+3-L.y)/L.r,0,1)); // o arco para no chão. Recortar um tracejado dá tranco na placa de vídeo
  g.save();g.globalCompositeOperation='lighter';clareia(g,viu>.1?'#ff7a3a':'#ffb45a',x,L.y,L.r*1.12,.42*v.luz);clareia(g,'#ffe0a0',x,L.y+20,34,.8*v.luz);g.globalCompositeOperation='source-over';
  g.fillStyle=`rgba(${c},${.09*v.luz})`;g.beginPath();g.arc(x,L.y,L.r,Math.PI-q,TAU+q);g.fill();g.beginPath();g.arc(x,L.y,L.r,Math.PI-q,TAU+q);g.strokeStyle=`rgba(${c},${.62*v.luz})`;g.lineWidth=1.3;g.setLineDash([7,5]);g.lineDashOffset=-t*.2;g.stroke();g.setLineDash([]);g.restore();
 }
 if(estado==='saco'){const n=lenda.saco,y=n<24?mistura(ly+oy-30,p.y+8,suave(0,24,n)):p.y+8;maoDoSaco(g,p.x+5,y,ly+oy-20)}
 if(r.id==='e6'&&!feitos.has('emparedada')&&lenda.som>0){
  const k=1-lenda.som/100,x=REBOCO.x-ox-lx,y=REBOCO.y-14-oy-ly,X=trava(x,16,VW-16),Y=trava(y,46,VH-18),fora=X!==x||Y!==y;
  if(!fora)arcosDoGemido(g,REBOCO.x,REBOCO.y-10,k);else{g.save();g.translate(X+lx+ox,Y+ly+oy);g.rotate(Math.atan2(y-Y,x-X));arcosDoGemido(g,-34,0,k,30,.5);g.restore()}
 }
 if(fera?.id==='quibungo'&&fera.mao&&cur.id==='e12'){const[x,y]=ip(p,a);bombinhaDe(g,x+5+p.face*9,y-3+Math.sin(t*.12)*.8,p.face*.2,1.1,1,t)}
 if(r.id==='e9'&&lenda.sonho>40&&p.rest)balaoDoSonho(g,redes[cp].x,redes[cp].y-14,Math.min(1,(lenda.sonho-40)/60),t);
}
/* as luzes delas, no mapa de luz (em unidades da sala) */
function lendaBreu(m){if(cur.id!=='e2'||lenda.cresce<=0)return;m.globalAlpha=.74*lenda.cresce;m.fillStyle='rgb(14,15,30)';m.fillRect(0,0,LM.width,LM.height);m.globalAlpha=1}
function lendaLuz(m,k,r,lx,ly,t){
 const ox=r.x*T,oy=r.y*T,v=lenda.velho;
 for(const e of bichos)if(e.t==='cor'&&e.vivo)clareia(m,'#ffd98a',e.x+13-ox,e.y+4-oy,46,.85); // ouro chama o olho até no escuro
 if(r.id==='e1'){if(v&&v.modo!=='longe'){const L=luzDele(v);clareia(m,'#ffd09a',L.x-ox,L.y-oy,L.r*1.3,v.luz)}if(feitos.has('sonho')&&!feitos.has('botija'))clareia(m,'#ffd98a',COVA_X*T,r.chao[COVA_X*T|0]-6,46,.8);clareia(m,'#d8d0e8',COVA_X*T+19,r.chao[COVA_X*T|0]-26,40,.5)}
 else if(r.id==='e2'){
  if(feitos.has('lampiao')){clareia(m,'#ffc98a',POSTE_X*T,19*T-192,190,1);clareia(m,'#ffc98a',POSTE_X*T,19*T-70,130,.7);lumesDaMoca(m,t,(x,y,q)=>clareia(m,'#d8ff9a',x,y,26,.7*q))}
  else clareia(m,'#c8d4ff',MOCA_X*T,19*T-110,96,.62*(1-lenda.cresce));
  if(lenda.cresce>.05){const[x,y]=luaDaqui(k.cam[0],lx,ly);clareia(m,'#b8c8ff',lx+x,ly+y,150*lenda.cresce,.95)}
 }
 else if(r.id==='e6')clareia(m,'#e8dcf0',REBOCO.x-ox,REBOCO.y-oy-8,92,.6+.3*(lenda.som>0));
 else if(r.id==='e9'&&lenda.sonho>40&&p.rest)clareia(m,'#ffe8c0',redes[cp].x+58-ox,redes[cp].y-88-oy,90,.9*Math.min(1,(lenda.sonho-40)/60));
}
/* luzinhas por cima de tudo, já em unidades da sala */
function lendaFulgor(g,r,t){for(const e of bichos)if(e.t==='cor'&&e.vivo&&e.modo==='corrente')clareia(g,'#ffc94a',e.x+13-r.x*T,e.y+4-r.y*T,26,.2+.06*Math.sin(t*.05));if(r.id==='e2'&&feitos.has('lampiao')){lumesDaMoca(g,t,(x,y,q)=>{clareia(g,'#c9f08a',x,y,7,.8*q);clareia(g,'#fbffe0',x,y,2,q)});clareia(g,'#ffb45a',POSTE_X*T,19*T-192,60,.34)}}
/* o calango dentro da caixa: devolve se já fechou */
function desenhaNaCaixa(g,cx,cy){const c=lenda.caixa;if(c<=.55||estado==='saco')return false;sombraDe(g,cx,cy,30);caixinhaDele(g,cx,cy,p.face,quadro,c);return true}
