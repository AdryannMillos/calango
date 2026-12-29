/* ---------- o folheto que passa sozinho: gravura de um lado, estrofe do outro. É a abertura e são os finais ---------- */
let filme=null,apaga=null; // apaga: a tela escurecendo antes de uma mudança grande
const tempoDito=()=>{const s=jogado/60|0,h=s/3600|0,m=(s%3600)/60|0;return h?`${h} h ${String(m).padStart(2,'0')} min`:m===1?'1 minuto':`${m} minutos`};
const LIVRO={
 abertura:{nome:'A Grande Retirada',tema:{id:'abertura',lugar:null,eco:.1},quadros:QUADRO_.ABERTURA},
 final1:{nome:'Chuva de uma noite',tema:{id:'final1',lugar:null,eco:.2},quadros:[...QUADRO_.NOITE,{resumo:'final1',dur:0}]},
 final2:{nome:'Inverno bom',tema:{id:'final2',lugar:null,eco:.14},quadros:[...QUADRO_.INVERNO,{desfile:1,dur:Math.ceil((QUADRO_.DESFILE.length*176+470)/1.15)},{resumo:'final2',dur:0}]}
};
/* o que se ouve em cada quadro: [quando, som], e o som do lugar */
const OUVE={abertura:[[[.02,'agua']],[[.6,'estala']],[[.45,'foge'],[.47,'caudinha']],[[.05,'agua'],[.3,'buzina'],[.62,'foge']],[[.3,'riscada'],[.62,'caudinha']],[[.09,'batida'],[.16,'pouso'],[.205,'golpe'],[.215,'pegaFogo']],[[.1,'passo'],[.5,'caudinha']]],final1:[[[.12,'rasga'],[.3,'trovao'],[.62,'trovao']],[[.72,'caudinha']],[[.4,'caudinha']]],final2:[[[.12,'caudinha'],[.5,'trovao']],[[.03,'agua'],[.58,'letra']],[[.16,'caudinha'],[.42,'caudinha'],[.68,'caudinha']],[[.05,'rede']]]},
 CHOVE_FILME={final1:[u=>u>.34?['chuva',.8]:null,()=>['vento',.4],()=>['gruta',.5]],final2:[u=>u>.5?['chuva',.7]:null,()=>['agua',.6],()=>null,()=>['mata',.4]]};
function abreFolheto(id,fim){
 const L=LIVRO[id];if(!L||filme)return;const tema={...L.tema};filme={id,...L,tema,i:-1,t:0,v:0,des:-1,fim,antes:estado==='titulo'?'jogo':estado};estado='filme';trilha=tema;limpaToques();for(const k in teclas)teclas[k]=0;
 $('msg').classList.remove('on','grande');msgT=0;$('folheto').hidden=false;$('folheto').setAttribute('aria-label','Folheto de cordel: '+L.nome);medeFolheto();viraFolheto();$('folheto').focus({preventScroll:true});
}
/* a gravura é desenhada no tamanho exato em que aparece, sem passar da conta */
function medeFolheto(){const c=$('gravura'),q=c.getBoundingClientRect(),n=Math.round(trava(q.width*Math.min(2,devicePixelRatio||1),240,E<3?640:920));if(c.width!==n){c.width=c.height=n;XL.esquece();XL.tamanho(n/400)}if(filme)filme.des=-1;justaVerso()}
/* a letra cresce até a linha mais comprida encostar na margem */
function justaVerso(){
 const e=$('estrofe'),l=[...e.querySelectorAll('span')];if(!l.length)return;const g=$('gravura').getContext('2d'),s=getComputedStyle(e.parentElement),w=e.parentElement.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),h=e.parentElement.clientHeight-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom);
 g.save();g.font='400 100px '+getComputedStyle(e).fontFamily;const m=Math.max(...l.map(q=>g.measureText(q.textContent).width))/100;g.restore();e.style.fontSize=Math.max(13,Math.min(w/m*.985,h/(l.length*1.62),34)).toFixed(1)+'px';
}
function mostraVerso(n){const l=$('estrofe').querySelectorAll('span');for(;filme.v<Math.min(n,l.length);filme.v++)l[filme.v].classList.add('on')}
function viraFolheto(){
 const f=filme;f.i++;f.t=0;f.v=0;f.des=-1;f.nome_=-1;const q=f.quadros[f.i];if(!q)return fechaFolheto();
 const e=$('estrofe'),lv=$('livreto');e.textContent='';e.style.fontSize='';e.className='';$('estrofe-lida').textContent='';
 if(f.i>0||f.id!=='abertura')som('papel');if(!MOLE){lv.classList.remove('vira');void lv.offsetWidth;lv.classList.add('vira')}
 if(q.verso){for(const l of q.verso)junta(e,el('span','',l));$('estrofe-lida').textContent=q.verso.join(' ');justaVerso();if(MOLE)mostraVerso(6)}
 else if(q.resumo)poeResumo(q.resumo);
 else if(q.desfile)e.className='credito';
 $('vira').textContent=q.resumo?'Voltar ao sertão':'Virar a página';$('pula').hidden=!!q.resumo;f.tema.lugar=null;
}
/* o nome do jogo, no fim da abertura */
function poeTitulo(){const e=$('estrofe');e.textContent='';e.style.fontSize='';e.className='titulo';junta(e,el('b','','Calango'),el('small','','a história de quem voltou'));$('vira').textContent=filme.revendo?'Fechar':'Começar';$('pula').hidden=true}
function poeResumo(id){
 const e=$('estrofe'),n=devolvidas.size,falta=Math.max(0,BASTAM-n);e.className='resumo';
 junta(e,el('b','',id==='final2'?'Fim':'Fim, por uma noite'));const d=el('dl');for(const[a,b]of[['Tempo de caminhada',tempoDito()],['Sertão remexido',quantoFoi()+'%'],['Caudas devolvidas',`${n} de ${CAUDAS}`],['Chefes vencidos',`${vencidas.size} de ${Object.keys(CHEFES).length}`]])junta(d,junta(el('div'),el('dt','',a),el('dd','',b)));
 junta(e,d,el('p','',id==='final2'?'Obrigado por voltar. O sertão continua aberto, agora com chuva.':falta?`Dizem que há outro final. Vó Jabota ainda espera ${falta===1?'uma cauda':falta+' caudas'} para lembrar de uma cantiga.`:'Dizem que há outro final. Vó Jabota sabe uma cantiga. Já conversou com ela hoje?'));
 $('estrofe-lida').textContent=e.textContent;
}
/* um toque mostra a estrofe inteira; o outro vira a página */
function segueFolheto(){const f=filme;if(!f)return;const q=f.quadros[f.i];if(q.verso&&f.v<6&&!$('estrofe').classList.contains('titulo')){mostraVerso(6);return}if(q.titulo&&f.t<q.titulo*q.dur){f.t=Math.round(q.titulo*q.dur)-1;f.des=-1;return}viraFolheto()}
function pulaFolheto(){const f=filme;if(!f)return;if(f.id==='abertura'||f.revendo)return fechaFolheto();f.i=f.quadros.length-2;viraFolheto()}
function fechaFolheto(){const f=filme;if(!f)return;filme=null;estado=f.antes;trilha=null;$('folheto').hidden=true;XL.esquece();limpaToques();acc=0;ult=0;escuro=1;cv.focus({preventScroll:true});f.fim?.()}
function passoFilme(){
 const f=filme,q=f.quadros[f.i],t=++f.t,u=q.dur?t/q.dur:0;
 for(const[a,s]of OUVE[f.id][f.i]||[])if(t===Math.round(a*q.dur))som(s);
 const c=CHOVE_FILME[f.id]?.[f.i];if(c&&t%12===1)f.tema.lugar=c(u);
 if(q.verso&&f.v<6&&t>=(q.horas?q.horas[f.v]:20+f.v*88))mostraVerso(f.v+1);
 if(q.titulo&&t===Math.round(q.titulo*q.dur))poeTitulo();
 if(q.desfile){const n=QUADRO_.nomeDa(t);if(n!==f.nome_){f.nome_=n;const[a,b]=QUADRO_.DESFILE[n],e=$('estrofe');e.textContent='';junta(e,el('b','',a),el('small','',b))}}
 // enquanto isso, quem vai desfilar já vai se arrumando
 if(f.id==='final2'&&!q.desfile&&t%40===0){const n=(f.arruma=(f.arruma||0)+1),d=QUADRO_.DESFILE[n];if(d&&!['cururu','h','bibi'].includes(d[2]))preparaGente(d[2])}
 if(q.dur&&t>=q.dur)viraFolheto();
}
/* vinte gravuras por segundo: madeira não corre, pula */
function desenhaFilme(){
 const f=filme;if(!f)return;const q=f.quadros[f.i];let t=f.t,r=q;if(q.resumo){r=f.quadros[f.i-1].desfile?f.quadros[f.i-2]:f.quadros[f.i-1];t+=r.dur}
 if(MOLE)t=q.desfile?(Math.max(0,f.nome_)*176+250)/1.15:q.titulo&&f.t>=q.titulo*q.dur?q.dur*.97:r.dur*(q.titulo?.3:.8);
 const k=t/3|0;if(k===f.des)return;f.des=k;const c=$('gravura'),g=c.getContext('2d'),z=c.width/400;g.setTransform(z,0,0,z,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 g.save();g.beginPath();g.rect(0,0,400,400);g.clip();if(r.desfile)QUADRO_.desfile(g,k*3);else r.pinta(g,k*3,Math.min(1,k*3/r.dur));g.restore();XL.moldura(g,MOLE?0:k*3);
}
function teclaFilme(e,segurando){const k=e.code;if(e.target.closest?.('#pula,#vira')&&(k==='Enter'||k==='Space'))return false;if(k==='Escape'){if(!segurando)pulaFolheto();return true}if(['Enter','Space','KeyX','KeyZ','KeyJ','ArrowRight','ArrowDown','ArrowUp','KeyD','KeyS','KeyW'].includes(k)){if(!segurando)segueFolheto();return true}return false}
/* escurece, muda tudo de lugar e deixa a luz voltar. puxa: para onde ele é levado enquanto isso */
function escurece(n,faz,puxa){zeraPose();apaga={t:0,n,faz,puxa,x:p.x,y:p.y};estado='apaga';p.vx=p.vy=0;p.atk=p.goleT=0;p.rest=false;$('msg').classList.remove('on');msgT=0}
function andaApaga(){const a=apaga,u=Math.min(1,++a.t/a.n);p.t++;if(a.puxa){const k=suave(0,.8,u);p.x=mistura(a.x,a.puxa[0]-p.w/2,k);p.y=mistura(a.y,a.puxa[1]-p.h/2,k);if(p.t%3===0)brasa(p.x+5+acaso(-14,14),p.y+10+acaso(-14,14),0,-.6)}escuro=suave(.45,1,u);if(u>=1){apaga=null;estado='jogo';a.faz()}}
