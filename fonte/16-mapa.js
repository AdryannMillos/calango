/* ---------- o mapa: folheto de cordel em xilogravura ---------- */
const TINTA='#2a1611',CLARO='#efdfba',SM=7;
let papel=null;
function papelMapa(W,H){
 if(papel)return papel;papel=tela(W,H);const g=pincel(papel),im=g.createImageData(W,H),a=rgb('#ead9b4'),b=rgb('#d3b885');
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4){const n=liso(R.grosso,x*.5,y*.5)*.6+liso(R.fino,x*.9,y*1.7)*.4,q=Math.min(1,Math.min(x,y,W-x,H-y)/70),t=trava(n*.75+(1-q)*.5,0,1);im.data[k]=mistura(a[0],b[0],t);im.data[k+1]=mistura(a[1],b[1],t);im.data[k+2]=mistura(a[2],b[2],t);im.data[k+3]=255}
 g.putImageData(im,0,0);
 // moldura talhada: faixa preta com dentes
 g.fillStyle=TINTA;const m=12,l=18;g.beginPath();g.rect(m,m,W-m*2,H-m*2);g.rect(m+l,m+l,W-(m+l)*2,H-(m+l)*2);g.fill('evenodd');
 g.fillStyle='#ead9b4';const r=sorte(7),dente=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-6+r(),4.5+r());g.lineTo(r()-.5,-4.6-r());g.lineTo(6-r(),4.5+r());g.fill();g.restore()};
 for(let x=m+l+9;x<W-m-l;x+=17){dente(x,m+l/2,0);dente(x,H-m-l/2,Math.PI)}for(let y=m+l+9;y<H-m-l;y+=17){dente(m+l/2,y,-Math.PI/2);dente(W-m-l/2,y,Math.PI/2)}
 return papel;
}
/* desenhinhos talhados: cada área tem o seu, para se reconhecer de longe */
const TALHO={
 sol(g,k=1){g.beginPath();g.arc(0,0,8.4*k,0,TAU);g.fill();for(let i=0;i<12;i++){const a=i/12*TAU,l=(i&1?18:15)*k;g.beginPath();g.moveTo(Math.cos(a-.13)*10.6*k,Math.sin(a-.13)*10.6*k);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.lineTo(Math.cos(a+.13)*10.6*k,Math.sin(a+.13)*10.6*k);g.fill()}},
 lua(g){g.beginPath();g.arc(0,0,9.5,0,TAU);g.fill();for(const[x,y]of[[-34,10],[-22,-10],[26,-8],[40,8],[18,16]]){estrela(g,x,y,3,5,.42);g.fill()}},
 pote(g,k=1){g.beginPath();g.moveTo(-4*k,-13*k);g.lineTo(4*k,-13*k);g.lineTo(3*k,-9*k);g.bezierCurveTo(12*k,-7*k,10*k,5*k,4*k,6*k);g.lineTo(-4*k,6*k);g.bezierCurveTo(-10*k,5*k,-12*k,-7*k,-3*k,-9*k);g.closePath();g.fill();g.save();g.strokeStyle=CLARO;g.lineWidth=1.3;g.beginPath();for(let i=0;i<=6;i++)g[i?'lineTo':'moveTo']((-7.5+i*2.5)*k,(i&1?-4:-1)*k);g.stroke();g.restore()},
 forno(g){g.beginPath();g.moveTo(-17,8);g.bezierCurveTo(-18,-16,18,-16,17,8);g.closePath();g.fill();g.save();g.fillStyle='#e2562a';g.beginPath();g.moveTo(-6,8);g.bezierCurveTo(-7,-5,7,-5,6,8);g.fill();g.restore()},
 ninho(g){g.lineWidth=1.8;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-17+i*.8,-2+i*1.5);g.quadraticCurveTo(0,9+i*.8,17-i*.8,-3+i*1.5);g.stroke()}for(const x of[-5,4]){g.beginPath();g.ellipse(x,-1,3.8,5,0,0,TAU);g.save();g.fillStyle=CLARO;g.fill();g.restore();g.stroke()}},
 onda(g,l){g.lineWidth=1.7;for(let i=0;i<3;i++){g.beginPath();for(let x=0;x<=l;x+=3)g[x?'lineTo':'moveTo'](x,i*4.4+Math.sin(x*.42+i*2)*1.5);g.stroke()}},
 maos(g){g.save();g.fillStyle=g.strokeStyle='#9c241a';for(const[x,y,a,k]of[[-22,2,-.2,1.5],[0,-5,.1,1.75],[23,3,.25,1.4]]){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);formaDeMao(g);g.restore()}g.restore()}
};
const ENFEITE={s:['sol',37,3.4],l:['sol',13,5.4],a:['lua',17,4.6],f:['pote',9,12.6],o:['forno',38,11.4],n:['ninho',26,7.9],r:['onda',17.5,16.2,120],c:['onda',4.6,15.4,38],q:['maos',13,18]};
/* uma área talhada: rocha em tinta preta com goivadas, vão colorido */
function salaTalhada(r){
 const w=r.w*SM,h=r.h*SM,c=tela(w,h),g=pincel(c),im=g.createImageData(w,h),px=im.data,m=new Uint8Array(w*h),cr=rgb(REGIOES[r.regiao].cor),cl=rgb(CLARO),ti=rgb(TINTA);
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){
  const u=x+(liso(R.medio,(x+r.x*9)*2.6,y*2.6)-.5)*4,v=y+(liso(R.medio,x*2.6+90,(y+r.y*9)*2.6)-.5)*4,i=trava(u/SM|0,0,r.w-1),j=trava(v/SM|0,0,r.h-1),q=r.g[j][i];
  m[k]=q==='#'||q==='T'||RACHA[q]||(q==='g'&&v*T/SM>r.chao[trava(u*T/SM|0,0,r.w*T)])?1:0;
 }
 const d=distancia(m,w,h);
 for(let y=0,k=0,p=0;y<h;y++)for(let x=0;x<w;x++,k++,p+=4){
  const n=liso(R.fino,x*1.6,y*1.6),z=liso(R.medio,x*1.1+r.x*20,y*1.1);let q;
  if(m[k]){const talho=d[k]>2.2&&Math.sin(d[k]*1.35+z*5)>mistura(.35,1.25,suave(3,16,d[k]))+(n-.5)*.9;q=talho?cl:ti}
  else q=entre(cl,cr,trava(.66+(n-.5)*.7+(z-.5)*.5,0,.94));
  px[p]=q[0];px[p+1]=q[1];px[p+2]=q[2];px[p+3]=255;
 }
 g.putImageData(im,0,0);const q=sorte(r.x*5+r.y);
 g.strokeStyle=g.fillStyle=TINTA;g.lineCap='round';
 const e=ENFEITE[r.id];if(e){g.save();g.translate(e[1]*SM,e[2]*SM);TALHO[e[0]](g,e[3]);g.restore()}
 for(const l of prateleiras(r)){g.lineWidth=2.8;g.beginPath();const y=l.j*SM+1.5;g.moveTo(l.i*SM,y);for(let i=1;i<=l.n*2;i++)g.lineTo((l.i+i/2)*SM,y+(q()-.5)*1.1);g.stroke()}
 for(let j=0;j<r.h;j++)for(let i=0;i<r.w;i++)if(r.g[j][i]==='^'){g.beginPath();g.moveTo(i*SM,(j+1)*SM);g.lineTo((i+.3+q()*.4)*SM,j*SM+q()*2);g.lineTo((i+1)*SM,(j+1)*SM);g.fill()}
 g.strokeStyle=TINTA;g.lineWidth=4;g.strokeRect(1,1,w-2,h-2);return c;
}
/* a marca de cada chefe é a pegada dele: vermelha enquanto está solto, clara depois de vencido */
const PEGADA={
 onca(g,z){g.beginPath();g.ellipse(0,4,9+z,7.2+z,0,0,TAU);g.fill();for(const[a,b]of[[-10.4,-4.6],[-3.8,-10],[3.8,-10],[10.4,-4.6]]){g.beginPath();g.ellipse(a,b,3.4+z,4.4+z,a*.03,0,TAU);g.fill()}},
 boi(g,z){for(const s of[-1,1]){g.beginPath();g.moveTo(s*(1.6-z*.5),-11-z);g.bezierCurveTo(s*(13+z*1.4),-10-z,s*(12.4+z*1.2),10+z,s*(1.8-z*.5),10.6+z);g.closePath();g.fill()}},
 rei(g,z){g.lineCap='round';g.lineWidth=4.2+z*2;for(const[x,y]of[[-10,-10],[0,-14],[10,-10],[0,11]]){g.beginPath();g.moveTo(0,2);g.lineTo(x,y);g.stroke()}},
 cobra(g,z){g.lineCap='round';g.lineWidth=5+z*2;g.beginPath();g.moveTo(-15,7);g.bezierCurveTo(-11,-11,-4,-9,-1,0);g.bezierCurveTo(2,10,8,9,11,-6);g.stroke();for(let i=0;i<3;i++){g.beginPath();g.ellipse(11.6+i*.9,-9-i*3.6,3.4-i*.6+z,2+z,.2,0,TAU);g.fill()}}
},ONDE_CHEFE={boi:[141,59.4],rei:[96,13.6],cobra:[68,76.4],onca:[56,59.4]};
/* onde vai o nome de cada área (em fração da sala) e o de cada mapa inteiro (em blocos) */
const ONDE_NOME={s:[.42,.24],f:[.55,.17],o:[.42,.29],l:[.5,.44],a:[.6,.52],n:[.7,.13],g:[.36,.2],r:[.55,.42],t:[.53,.3],p:[.5,.26],c:[.5,.4],q:[.5,.25]},
 ONDE_MAPA={vila:[117,36],serra:[72,12.5],gruta:[44,74],furna:[76,55]};
const talhadas={};
function faixa(g,linhas,x,y,q){
 g.font=`400 ${q}px Rye,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';const w=Math.max(...linhas.map(s=>g.measureText(s).width))+q*.9,h=q*(linhas.length*1.1+.36);
 g.fillStyle='#f3e6c4';g.strokeStyle=TINTA;g.lineWidth=2.4;g.fillRect(x-w/2,y-h/2,w,h);g.strokeRect(x-w/2,y-h/2,w,h);g.fillStyle=TINTA;linhas.forEach((s,i)=>g.fillText(s,x,y+(i-(linhas.length-1)/2)*q*1.1+1));
}
function pintaMapa(c,tudo=false){
 const g=pincel(c),W=c.width,H=c.height,ox=(W-WT*SM)/2,oy=(H-HT*SM)/2+16,escala=(c.clientWidth||W)/W,q=trava(15.5/escala,18,24),pos=o=>[ox+o.x/T*SM,oy+o.y/T*SM],ve=id=>tudo||visitadas.has(id),miudo=escala<.62;
 g.drawImage(papelMapa(W,H),0,0);
 // sol de cordel no canto vazio
 g.save();g.translate(ox+15*SM,oy+10.5*SM);g.fillStyle=TINTA;TALHO.sol(g,3.4);g.fillStyle='#e6a836';g.beginPath();g.arc(0,0,24,0,TAU);g.fill();g.fillStyle=g.strokeStyle=TINTA;for(const s of[-1,1]){g.beginPath();g.ellipse(s*8.4,-5,2.6,4.2,0,0,TAU);g.fill()}g.lineWidth=2.8;g.lineCap='round';g.beginPath();g.arc(0,2,11,.35,Math.PI-.35);g.stroke();g.beginPath();g.moveTo(0,-3);g.lineTo(-2.4,4.4);g.lineTo(1.4,4.8);g.stroke();g.restore();
 for(const r of salas){
  const x=ox+r.x*SM,y=oy+r.y*SM,w=r.w*SM,h=r.h*SM;
  if(ve(r.id))g.drawImage(talhadas[r.id]||(talhadas[r.id]=salaTalhada(r)),x,y);
  // área vizinha de uma já visitada: só o contorno, com uma interrogação
  else if(VIZINHAS[r.id].some(ve)){g.setLineDash([10,8]);g.strokeStyle='#8a5f3c';g.lineWidth=2.6;g.strokeRect(x+5,y+5,w-10,h-10);g.setLineDash([]);g.fillStyle='#8a5f3c';g.font=`400 ${miudo?60:44}px Rye,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('?',x+w/2,y+h/2)}
 }
 // atalhos já abertos: as duas tampas e a parede rachada da olaria
 const seta=(x,y,a)=>{g.save();g.translate(ox+x*SM,oy+y*SM);g.rotate(a);g.fillStyle=CLARO;g.strokeStyle=TINTA;g.lineWidth=2.4;g.beginPath();g.moveTo(0,-14);g.lineTo(7.5,-4);g.lineTo(3,-4);g.lineTo(3,4);g.lineTo(7.5,4);g.lineTo(0,14);g.lineTo(-7.5,4);g.lineTo(-3,4);g.lineTo(-3,-4);g.lineTo(-7.5,-4);g.closePath();g.stroke();g.fill();g.restore()};
 for(const[a,b,x,y,ang,aberto]of[['s','c',78.5,45.6,0,tampas.s.aberta],['c','t',84.5,63.8,0,tampas.c.aberta],['q','o',122,61,Math.PI/2,quebradas.has('olaria')]])if(tudo||aberto&&ve(a)&&ve(b))seta(x,y,ang);
 for(const d of redes)if(ve(d.sala)){const[x,y]=pos(d);g.lineCap='round';for(const[k,l]of[[TINTA,9.5],['#c4392b',6],['#ecb93f',2.4]]){g.strokeStyle=k;g.lineWidth=l;g.beginPath();g.moveTo(x-11,y-15);g.quadraticCurveTo(x,y-2,x+11,y-15);g.stroke()}}
 for(const[id,[x,y]]of Object.entries(ONDE_CHEFE))if(ve(CHEFES[id].sala)){g.save();g.translate(ox+x*SM,oy+y*SM);const k=miudo?1.7:1.12;g.scale(k,k);for(const[cr,z]of[[TINTA,2.6],[vencidas.has(id)&&!tudo?CLARO:'#c4392b',0]]){g.fillStyle=g.strokeStyle=cr;PEGADA[id](g,z)}g.restore()}
 // no computador, o nome de cada área e as quatro cores no canto; no celular, só o nome dos mapas, em letra grande
 if(miudo){const k=trava(13/escala,24,50);for(const[id,[x,y]]of Object.entries(ONDE_MAPA))if(salas.some(r=>r.regiao===id&&ve(r.id)))faixa(g,[REGIOES[id].nome],ox+x*SM,oy+y*SM,k)}
 else{
  for(const r of salas)if(ve(r.id)){const[a,b]=ONDE_NOME[r.id];g.font=`400 ${q}px Rye,Georgia,serif`;const s=r.nome,w=g.measureText(s).width+q,i=s.indexOf(' ',s.length/2-3);faixa(g,w>r.w*SM-14&&i>0?[s.slice(0,i),s.slice(i+1)]:[s],ox+(r.x+r.w*a)*SM,oy+(r.y+r.h*b)*SM,q)}
  let y=oy+30;g.font=`400 ${q+2}px Rye,Georgia,serif`;g.textAlign='left';g.textBaseline='middle';
  for(const[id,m]of Object.entries(REGIOES)){if(!salas.some(r=>r.regiao===id&&ve(r.id)))continue;const x=ox+121*SM;g.fillStyle=TINTA;g.fillRect(x-3,y-13,40,26);g.fillStyle=m.cor;g.fillRect(x,y-10,34,20);g.fillStyle=TINTA;g.fillText(m.nome,x+50,y+1);y+=39}
 }
 g.font='400 30px Rye,Georgia,serif';g.textAlign='center';g.textBaseline='middle';{const s='Folheto do Sertão',w=g.measureText(s).width+52;g.fillStyle=TINTA;g.fillRect(W/2-w/2,14,w,50);g.fillStyle='#ead9b4';g.fillText(s,W/2,40)}
 if(cauda&&!tudo){const[x,y]=pos(cauda);for(const[k,l]of[[TINTA,12],['#2fc0d8',7]]){g.strokeStyle=k;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(x+14,y-6);g.bezierCurveTo(x+4,y-14,x-2,y+4,x-14,y-6);g.stroke()}}
 if(p&&!tudo){const[x,y]=pos({x:p.x+p.w/2,y:p.y+p.h/2}),k=miudo?3.6:2.4;GRANDE=true;g.save();g.translate(x-2,y+4);g.scale(k,k);desenhaPecas(g,[{p:CAL.cabeca,x:0,y:0},{p:CAL.olho[0],x:3.2,y:-4.7},{p:CAL[TRAJES[traje].chapeu],x:-1.5,y:-8.1,a:-.2,sx:.92,sy:.92}]);g.restore();GRANDE=false}
}
function abreMapa(){
 if(estado==='titulo'||estado==='espera'||estado==='fala'||estado==='cena')return;
 if(!pausado&&!temMapa){msg('Você ainda não tem mapa. Converse com o sapo cordelista, no Terreiro.');return}
 pausado=!pausado;$('mapa').classList.toggle('on',pausado);$('jogo').classList.toggle('lendo',pausado);for(const k in teclas)teclas[k]=0;
 if(pausado){pintaMapa($('mc'));$('onde').textContent=`Você está em: ${cur.nome}, ${REGIOES[cur.regiao].nome}.`}
}
