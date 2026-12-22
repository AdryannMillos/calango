/* ---------- o mapa: folheto de cordel em xilogravura ---------- */
const TINTA='#2a1611',CORSALA={s:'#e6a836',l:'#cf5b37',a:'#5a83b4',g:'#4f8f86',p:'#cf9038'},SM=9;
let papel=null;
function papelMapa(W,H){
 if(papel)return papel;papel=tela(W,H);const g=pincel(papel),im=g.createImageData(W,H),a=rgb('#ead9b4'),b=rgb('#d3b885');
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4){const n=liso(R.grosso,x*.5,y*.5)*.6+liso(R.fino,x*.9,y*1.7)*.4,q=Math.min(1,Math.min(x,y,W-x,H-y)/70),t=trava(n*.75+(1-q)*.5,0,1);im.data[k]=mistura(a[0],b[0],t);im.data[k+1]=mistura(a[1],b[1],t);im.data[k+2]=mistura(a[2],b[2],t);im.data[k+3]=255}
 g.putImageData(im,0,0);
 // moldura talhada: faixa preta com dentes
 g.fillStyle=TINTA;const m=16,l=20;g.beginPath();g.rect(m,m,W-m*2,H-m*2);g.rect(m+l,m+l,W-(m+l)*2,H-(m+l)*2);g.fill('evenodd');
 g.fillStyle='#ead9b4';const r=sorte(7),dente=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-6.5+r(),5+r());g.lineTo(r()-.5,-5-r());g.lineTo(6.5-r(),5+r());g.fill();g.restore()};
 for(let x=m+l+10;x<W-m-l;x+=18){dente(x,m+l/2,0);dente(x,H-m-l/2,Math.PI)}for(let y=m+l+10;y<H-m-l;y+=18){dente(m+l/2,y,-Math.PI/2);dente(W-m-l/2,y,Math.PI/2)}
 return papel;
}
/* uma sala talhada: rocha em tinta preta com goivadas, vão colorido */
function salaTalhada(r){
 const w=r.w*SM,h=r.h*SM,c=tela(w,h),g=pincel(c),im=g.createImageData(w,h),px=im.data,m=new Uint8Array(w*h),cr=rgb(CORSALA[r.id]),cl=rgb('#efdfba'),ti=rgb(TINTA);
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){
  const u=x+(liso(R.medio,(x+r.x*9)*2.6,y*2.6)-.5)*5,v=y+(liso(R.medio,x*2.6+90,(y+r.y*9)*2.6)-.5)*5,i=trava(u/SM|0,0,r.w-1),j=trava(v/SM|0,0,r.h-1),q=r.g[j][i];
  m[k]=q==='#'||(q==='g'&&v*T/SM>r.chao[trava(u*T/SM|0,0,r.w*T)])?1:0;
 }
 const d=distancia(m,w,h);
 for(let y=0,k=0,p=0;y<h;y++)for(let x=0;x<w;x++,k++,p+=4){
  const n=liso(R.fino,x*1.6,y*1.6),z=liso(R.medio,x*1.1+r.x*20,y*1.1);let q;
  if(m[k]){const talho=d[k]>2.4&&Math.sin(d[k]*1.25+z*5)>mistura(.35,1.25,suave(4,20,d[k]))+(n-.5)*.9;q=talho?cl:ti}
  else q=entre(cl,cr,trava(.62+(n-.5)*.7+(z-.5)*.5,0,.92));
  px[p]=q[0];px[p+1]=q[1];px[p+2]=q[2];px[p+3]=255;
 }
 g.putImageData(im,0,0);const q=sorte(r.x*5+r.y);
 g.strokeStyle=g.fillStyle=TINTA;g.lineCap='round';
 for(const l of prateleiras(r)){g.lineWidth=3.4;g.beginPath();const y=l.j*SM+1.5;g.moveTo(l.i*SM,y);for(let i=1;i<=l.n*2;i++)g.lineTo((l.i+i/2)*SM,y+(q()-.5)*1.3);g.stroke()}
 for(let j=0;j<r.h;j++)for(let i=0;i<r.w;i++)if(r.g[j][i]==='^'){g.beginPath();g.moveTo(i*SM,(j+1)*SM);g.lineTo((i+.3+q()*.4)*SM,j*SM+q()*3);g.lineTo((i+1)*SM,(j+1)*SM);g.fill()}
 if(r.id==='s'||r.id==='l'){const x=r.id==='s'?w*.62:w*.28,y=r.id==='s'?36:44;g.beginPath();g.arc(x,y,9,0,TAU);g.fill();for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a-.12)*12,y+Math.sin(a-.12)*12);g.lineTo(x+Math.cos(a)*(i&1?20:17),y+Math.sin(a)*(i&1?20:17));g.lineTo(x+Math.cos(a+.12)*12,y+Math.sin(a+.12)*12);g.fill()}}
 if(r.id==='a'){g.fillStyle='#f3e8cc';g.beginPath();g.arc(w*.56,34,11,0,TAU);g.fill();for(let i=0;i<9;i++){estrela(g,w*(.18+q()*.7),16+q()*60,3.4,5,.42);g.fill()}}
 if(r.id==='p'){g.strokeStyle='#efdfba';g.lineWidth=1.6;for(let i=0;i<3;i++){g.beginPath();for(let x=44.5;x<=49.5;x+=.5)g.lineTo(x*SM,(16+i*.36)*SM+Math.sin(x*4)*1.2);g.stroke()}}
 g.strokeStyle=TINTA;g.lineWidth=5;g.strokeRect(1,1,w-2,h-2);return c;
}
const talhadas={};
function pintaMapa(c,tudo=false){
 const g=pincel(c),W=c.width,H=c.height,ox=(W-WT*SM)/2,oy=(H-HT*SM)/2+16,q=trava(17/((c.clientWidth||W)/W),19,31),pos=o=>[ox+o.x/T*SM,oy+o.y/T*SM],ve=id=>tudo||visitadas.has(id);
 g.drawImage(papelMapa(W,H),0,0);
 for(const r of salas){
  const x=ox+r.x*SM,y=oy+r.y*SM,w=r.w*SM,h=r.h*SM;
  if(!ve(r.id)){
   if(salas.some(o=>ve(o.id)&&o.x<=r.x+r.w&&o.x+o.w>=r.x&&o.y<=r.y+r.h&&o.y+o.h>=r.y)){g.setLineDash([12,9]);g.strokeStyle='#8a5f3c';g.lineWidth=3;g.strokeRect(x+5,y+5,w-10,h-10);g.setLineDash([]);g.fillStyle='#8a5f3c';g.font='400 46px Rye,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',x+w/2,y+h/2)}
   continue;
  }
  g.drawImage(talhadas[r.id]||(talhadas[r.id]=salaTalhada(r)),x,y);
 }
 // a cacimba liga o Salão ao Terreiro
 if(ve('p')&&ve('s')&&(tudo||tampaAberta)){const x=ox+78.5*SM,y=oy+46*SM;g.fillStyle='#efdfba';g.strokeStyle=TINTA;g.lineWidth=2.5;for(const s of[-1,1]){g.beginPath();g.moveTo(x,y+s*15);g.lineTo(x-8,y+s*5);g.lineTo(x+8,y+s*5);g.closePath();g.fill();g.stroke()}}
 for(const r of salas)if(ve(r.id)){const x=ox+(r.x+r.w*(r.id==='s'?.36:.5))*SM,y=oy+r.y*SM+r.h*SM*{s:.27,l:.46,a:.62,g:.5,p:.36}[r.id];g.font=`400 ${q}px Rye,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(r.nome).width+18;g.fillStyle='#f3e6c4';g.strokeStyle=TINTA;g.lineWidth=2.5;g.fillRect(x-w/2,y-q*.72,w,q*1.44);g.strokeRect(x-w/2,y-q*.72,w,q*1.44);g.fillStyle=TINTA;g.fillText(r.nome,x,y+1)}
 for(const d of redes)if(ve(d.sala)){const[x,y]=pos(d);g.lineCap='round';for(const[c,l]of[[TINTA,11],['#c4392b',7],['#ecb93f',3]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(x-13,y-17);g.quadraticCurveTo(x,y-2,x+13,y-17);g.stroke()}}
 // pata de tinta: a toca da onça (vazada depois que ela é vencida)
 if(ve('p')){const x=ox+56*SM,y=oy+59.6*SM;for(const[c,z]of[[TINTA,2.6],[feraVencida&&!tudo?'#efdfba':'#c4392b',0]]){g.fillStyle=c;g.beginPath();g.ellipse(x,y+4,9.5+z,7.6+z,0,0,TAU);g.fill();for(const[a,b]of[[-11,-5],[-4,-10.5],[4,-10.5],[11,-5]]){g.beginPath();g.ellipse(x+a,y+b,3.6+z,4.6+z,a*.03,0,TAU);g.fill()}}}
 g.font='400 30px Rye,Georgia,serif';g.textAlign='center';g.textBaseline='middle';{const s='Folheto do Lajedo',w=g.measureText(s).width+52;g.fillStyle=TINTA;g.fillRect(W/2-w/2,20,w,50);g.fillStyle='#ead9b4';g.fillText(s,W/2,46)}
 if(cauda&&!tudo){const[x,y]=pos(cauda);for(const[c,l]of[[TINTA,12],['#2fc0d8',7]]){g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(x+14,y-6);g.bezierCurveTo(x+4,y-14,x-2,y+4,x-14,y-6);g.stroke()}}
 if(p&&!tudo){const[x,y]=pos({x:p.x+p.w/2,y:p.y+p.h/2});GRANDE=true;g.save();g.translate(x-2,y+6);g.scale(2.7,2.7);desenhaPecas(g,[{p:CAL.cabeca,x:0,y:0},{p:CAL.olho[0],x:3.2,y:-4.7},{p:CAL[TRAJES[traje].chapeu],x:-1.5,y:-8.1,a:-.2,sx:.92,sy:.92}]);g.restore();GRANDE=false}
}
function abreMapa(){
 if(estado==='titulo'||estado==='espera'||estado==='fala'||estado==='cena')return;
 if(!pausado&&!temMapa){msg('Você ainda não tem mapa. Converse com o sapo cordelista, no Terreiro.');return}
 pausado=!pausado;$('mapa').classList.toggle('on',pausado);$('jogo').classList.toggle('lendo',pausado);for(const k in teclas)teclas[k]=0;
 if(pausado){pintaMapa($('mc'));$('onde').textContent='Você está em: '+cur.nome+'.'}
}
