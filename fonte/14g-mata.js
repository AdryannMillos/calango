/* ---------- a floresta viva: neblina, chuva na folha e a mata que olha ---------- */
/* chove sempre na caatinga de inverno; na subida, só quando já se está perto do topo; no resto, depois do inverno bom */
const quantoChove=()=>{
 if(!cur||estado==='titulo')return 0;const c=cur.clima;if(feitos.has('final2')&&TEM_CEU.has(c))return 1;
 if(c==='inverno')return MOLE?.7:.66+.34*Math.sin(relogio*.0021+cur.x);if(c==='subida')return suave(17*T,5*T,camY-cur.y*T+VH*.6)*.8;return 0},choveAgora=()=>quantoChove()>.1;
/* um chumaço de neblina, já borrado */
const CHUMACOS={};
function chumaco(cc){if(CHUMACOS[cc])return CHUMACOS[cc];const w=192,h=64,c=tela(w,h),g=pincel(c),r=sorte(6);for(let i=0;i<16;i++){const x=w*(.24+r()*.52),y=h*(.34+r()*.32),s=16+r()*24,z=g.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,`rgba(${cc},.2)`);z.addColorStop(1,`rgba(${cc},0)`);g.save();g.translate(x,y);g.scale(s*1.5,s*.7);g.fillStyle=z;g.fillRect(-1,-1,2,2);g.restore()}return CHUMACOS[cc]=c}
const COR_NEBLINA={subida:'246,236,238',encanto:'132,206,184',mata:'214,236,214'};
/* faixas de neblina que passam devagar. Quem anda, o que se pega e o que machuca ficam na frente dela */
function neblina(g,r,lx,ly,t,k=1){
 const f=chumaco(COR_NEBLINA[r.clima]||'226,236,232'),v=MOLE?0:t;
 for(const[y0,y1,forca=1]of r.neblina){const a=y0*T,b=y1*T,n=Math.min(26,Math.ceil((b-a)/9));if(b<ly-40||a>ly+VH+40)continue;
  for(let i=0;i<n;i++){const s=(i*.6180339)%1,u=((i*.7548776)%1),y=mistura(a,b,u)+Math.sin(v*.006+i)*5;if(y<ly-40||y>ly+VH+40)continue;
   const w=190+s*170,h=w*.32,vao=VW+w*2,z=.92+s*.3,x=(((i*.377%1)*vao+v*(.07+s*.15)-lx*z)%vao+vao)%vao-w;g.globalAlpha=Math.min(1,forca*k*suave(0,.22,u)*suave(1,.72,u)*(.7+.3*Math.sin(v*.011+i*2)));g.drawImage(f,x+lx,y-h/2,w,h)}}
 g.globalAlpha=1;
}
/* olhos no meio dos troncos do fundo: abrem e fecham sem pressa */
function olhosDeLonge(g,c,lx,ly,t){
 g.save();g.setTransform(E,0,0,E,-lx*c.fx*E,-ly*c.fy*E);
 for(const[x,y,s,f]of c.olhos){const u=MOLE?1:suave(-.35,-.05,Math.sin(t*.006+f*40))*(Math.sin(t*.043+f*90)>.985?.1:1);if(u<.05)continue;
  for(const q of[-1,1]){const X=x+q*s*1.9;g.globalCompositeOperation='lighter';clareia(g,'#a8f07a',X,y,s*4,.3*u);g.globalCompositeOperation='source-over';g.fillStyle='#dcf7a4';g.beginPath();g.ellipse(X,y,s,s*.8*u,0,0,TAU);g.fill();g.fillStyle='#0c1a12';g.beginPath();g.ellipse(X,y,s*.3,s*.72*u,0,0,TAU);g.fill()}}
 g.restore();
}
/* a árvore que tem cara: o olho segue o calango e pisca */
function olhosDaMata(g,k,r,t){
 const hx=p.x+p.w/2-r.x*T,hy=p.y+4-r.y*T;
 for(const[x,y,s]of k.caras){const f=x*.37,pisca=MOLE?1:Math.abs(((t+f*9)%260)-6)<6?.12:1;
  for(const q of[-1,1]){const X=x+q*OLHO_DE_PAU[0]*s,Y=y+OLHO_DE_PAU[1]*s,dx=hx-X,dy=hy-Y,d=Math.hypot(dx,dy)||1,a=Math.min(1,d/60);
   g.globalCompositeOperation='lighter';clareia(g,'#a8f07a',X,Y,12*s,.32*pisca);g.globalCompositeOperation='source-over';
   g.fillStyle='#c8f08a';g.beginPath();g.ellipse(X,Y,3.7*s,3*s*pisca,0,0,TAU);g.fill();g.fillStyle='#10180e';g.beginPath();g.ellipse(X+dx/d*a*2*s,Y+dy/d*a*.9*s,1.15*s,Math.min(2.5,3*pisca)*s*.96,0,0,TAU);g.fill()}}
}
/* pingo que estala no chão, na pedra e na flor d'água, e pétala que o vento traz */
function chuvaNoChao(f){
 for(let i=0;i<(f>.75?2:1);i++){const x=camX+acaso(0,VW),y=pisoAbaixo(x,camY-T,17);if(y>camY+4&&y<camY+VH&&!bloco(Math.floor(x/T),Math.floor((y-9)/T)).match(/[#^]/))faiscas.push({k:'d',x,y:y-1,vx:acaso(-.45,.45),vy:-acaso(.35,.95),g:.09,t:0,max:acaso(9,17),s:acaso(.4,.8),c:'#e4f4f2'})}
}
