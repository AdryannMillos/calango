/* ---------- casario: fachada de taipa caiada e telhado de barro, para as ruas altas da Vila ---------- */
const CAIACAO=[['#eadfc6','#a8503a'],['#93b9b2','#3f6a72'],['#e2b870','#94482e'],['#d9a08c','#73393a'],['#b9c491','#5a6a3a'],['#cbb4cc','#664a70']];
/* l = largura, h = do chão até o beiral. Vai atrás de quem anda, com ar na frente, para ninguém confundir com parede de verdade */
function fachada(l,h,luz,E,sem=0){const[c,b]=CAIACAO[sem%CAIACAO.length],w=l-8,x0=-w/2;return pe(l+22,h+12,E,g=>{
 const r=sorte(sem*7+3),caixa=(x,y,a,d,f)=>{g.fillStyle=f;g.fillRect(x,y,a,d)};
 caixa(x0,-h,w,h+3,deitado(g,luz,c,-h,0));
 // reboco caído: aparece a taipa, vara com barro
 for(let k=0;k<1+sem%2;k++){const x=x0+8+r()*(w-26),y=-16-r()*(h-60);g.save();g.beginPath();g.ellipse(x+8,y,7+r()*5,5+r()*4,r(),0,TAU);g.clip();caixa(x-8,y-14,34,30,lz(luz,'#8a5236',0,.1,1));for(let i=0;i<6;i++){traco(g,`M${x-6+i*5} ${y-14}v30`,'rgba(60,28,18,.6)',1.1);traco(g,`M${x-8} ${y-12+i*5}h34`,'rgba(60,28,18,.4)',.9)}g.restore()}
 caixa(x0,-11,w,14,lz(luz,b,0,-.3,1));for(const s of[0,1])caixa(s?w/2-4.4:x0,-h,4.4,h+3,lz(luz,b,s?.4:-.4,-.3,1));
 caixa(x0-2,-h+9,w+4,3.2,lz(luz,c,0,-.9,1.18));
 const n=Math.max(1,Math.round((h-14)/50)),ah=(h-14)/n,cols=w>56?2:1;
 const janela=(x,y,acesa)=>{caixa(x-8.4,y-12.4,16.8,24,lz(luz,'#f4ead2',0,-.5,1.1));const q=g.createLinearGradient(0,y-10,0,y+10);q.addColorStop(0,acesa?'#7a3c14':'#1c1010');q.addColorStop(1,acesa?'#e8963a':'#3a2018');caixa(x-6.2,y-10.2,12.4,19.6,q);traco(g,`M${x} ${y-10}v19.4M${x-6} ${y-1}h12`,lz(luz,b,0,-.4,1.05),1.2);for(const s of[-1,1]){caixa(x+s*11-3,y-11,6,21.4,lz(luz,b,s*.3,-.2,1.05));for(let i=0;i<5;i++)traco(g,`M${x+s*11-2.2} ${y-8+i*4}h4.4`,'rgba(20,8,8,.4)',.8)}caixa(x-9.6,y+11,19.2,2.6,lz(luz,'#f4ead2',0,-1,1.15));
  if(sem%3===1&&!acesa){g.fillStyle=lz(luz,'#b05a34',0,-.2,1);g.fillRect(x-4,y+6.4,8,4.8);for(let i=0;i<7;i++){g.fillStyle=i%2?'#d8506a':'#5f9a4a';g.beginPath();g.arc(x-4+r()*8,y+5-r()*4,1.5,0,TAU);g.fill()}}};
 const porta=x=>{g.fillStyle=lz(luz,'#f4ead2',0,-.4,1.08);g.beginPath();g.moveTo(x-10,2);g.lineTo(x-10,-25);g.arc(x,-25,10,Math.PI,0);g.lineTo(x+10,2);g.fill();g.fillStyle=lz(luz,b,.1,-.2,.95);g.beginPath();g.moveTo(x-7.6,2);g.lineTo(x-7.6,-25);g.arc(x,-25,7.6,Math.PI,0);g.lineTo(x+7.6,2);g.fill();for(const q of[-3.8,0,3.8])traco(g,`M${x+q} 2V-31`,'rgba(20,8,8,.45)',.8);g.fillStyle='#e9b945';g.beginPath();g.arc(x+4.8,-13,1.1,0,TAU);g.fill()};
 for(let k=0;k<n;k++){const y=-k*ah;if(k)caixa(x0,y-2.4,w,2.4,lz(luz,b,0,-.6,1.06));for(let i=0;i<cols;i++){const x=cols===1?0:(i?1:-1)*w*.25;if(!k&&i===sem%cols)porta(x);else janela(x,y-ah*.52,(sem+k+i)%4===0)}}
 // a sombra do beiral escorre na parede
 const q=g.createLinearGradient(0,-h,0,-h+26);q.addColorStop(0,'rgba(30,10,8,.62)');q.addColorStop(1,'rgba(30,10,8,0)');caixa(x0,-h,w,26,q);
 manchar(g,l+22,h+12,-(l+22)/2,-(h+7),{forca:.3,sem})})}
/* telhado de barro visto de frente: a cumeeira clara é onde se pisa */
function telhado(l,luz,E,sem=0){return pranchaDe(l+24,24,E,l/2+12,6,g=>{
 const a=l/2,n=Math.round(l/6.4),r=sorte(sem+9);
 forma(g,`M${-a} 0H${a}L${a+6} 11.4H${-a-6}Z`,deitado(g,luz,'#b8553a',0,11.4,1.02));
 for(let i=0;i<=n;i++){const u=i/n,x=-a+l*u,z=-a-6+(l+12)*u;traco(g,`M${x} 1L${z} 11.4`,'rgba(56,14,10,.6)',1.3);if(i<n)traco(g,`M${x+l/n*.5} 1.4L${z+(l+12)/n*.5} 10.6`,r()<.25?'rgba(255,214,170,.55)':'rgba(255,190,140,.3)',1.7)}
 for(let i=0;i<n;i++){const x=-a-6+(l+12)*(i+.5)/n;g.fillStyle=lz(luz,r()<.3?'#c9714a':'#a8492f',0,-.1,1.05);g.beginPath();g.ellipse(x,11.6,3.3,2.9,0,0,TAU);g.fill();g.fillStyle='#2a0f0c';g.beginPath();g.ellipse(x,12.2,1.9,1.6,0,0,TAU);g.fill()}
 const m=Math.max(2,Math.round(l/10)),d=(l+4)/m;for(let i=0;i<m;i++){const x=-a-2+d*i;forma(g,`M${x+.3} 3.4V-.2Q${x+d/2}-1.6 ${x+d-.3}-.2V3.4Z`,deitado(g,luz,'#d98a5c',-1.4,3.6,1.1));traco(g,`M${x+.8}-.4Q${x+d/2}-1.7 ${x+d-.8}-.4`,'rgba(255,240,214,.85)',.9)}
 traco(g,`M${-a-2} 3.7H${a+2}`,'rgba(48,12,10,.55)',.9);manchar(g,l+24,24,-a-12,-6,{forca:.22,sem})})}
