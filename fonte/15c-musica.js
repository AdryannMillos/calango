/* ---------- o maestro: diz que música toca agora, com que força, e o que se ouve em volta ---------- */
/* há lugares em que ninguém toca: só o lugar fala */
const CALADAS=new Set('p3 q2 w5 b10 z8 z11'.split(' ')),FESTA=new Set(['f','v1']);
/* sala cheia de bicho pede a banda inteira; onde há rede, conversa ou segredo, só a versão mansa */
const FORCA_DA_SALA=Object.fromEntries(salas.map(r=>[r.id,FESTA.has(r.id)||!r.segredo&&!r.rede&&ondeBichos.filter(b=>b.sala===r.id).length>2?2:1]));
/* o som do lugar: primeiro o da sala, depois o da luz dela, por fim o da região */
const SOA_SALA={e4:['fogo',.55],v3:['fogo',.3],o:['fogo',.34],c:['gruta',.5],b6:['agua',.8],b8:['noite',.55],g5:['agua',.7],r:['agua',.6],k10:['noite',.4],u10:['noite',.6],z4:['gruta',.3],z8:['gruta',.5]},
 SOA_LUZ={noite:['noite',.5],luar:['noite',.38],forno:['fogo',.2],mata:['mata',.6],encanto:['noite',.5],azul:['fundo',.55],gruta:['gruta',.45],barragem:['agua',.4],casarao:['sobrado',.5]},
 SOA_TERRA={vila:['vento',.3],serra:['serra',.5],gruta:['gruta',.5],furna:['gruta',.3],caatinga:['vento',.5],acude:['agua',.4],engenho:['sobrado',.4],brejo:['mata',.6],olho:['fundo',.6]},
 ECOA={vila:.05,serra:.14,gruta:.5,furna:.42,caatinga:.08,acude:.16,engenho:.24,brejo:.14,olho:.6};
let disco=null; // música pedida na vitrola da oficina
const tiraDisco=()=>{if(disco){disco=null;extras?.disco()}};
let trilha=null,jaTocou=null,calaAte=0,batida_=0,ecoAntes=-1,abafado=false,preparou=''; // trilha: quando uma cena manda na música
function musicaDaHora(){
 if(disco)return disco;if(trilha)return trilha;
 if(estado==='titulo')return{id:'titulo',nivel:2};
 if(estado==='foge')return{cala:.5};
 if(folia)return folia.fim?{cala:1.2}:{id:'folia',nivel:2,ja:1};
 if(pedida&&cur.regiao==='vila'&&!lutando()&&!CHEFE_DA[cur.id])return{id:pedida,nivel:2};
 const d=CHEFE_DA[cur.id];
 if(d&&fera){if(lutando())return{id:d.id,nivel:fera.dois?3:2,ja:1};if(!emPaz(d.id))return{cala:vencidas.has(d.id)?2.4:1.4}}
 if(CALADAS.has(cur.id))return{cala:3};
 return{id:cur.regiao,nivel:d||p.rest?1:FORCA_DA_SALA[cur.id]};
}
/* a viola do sapo se ouve antes de ele aparecer: na sala dele e, de longe, nas que dão para ela */
function ouveSapo(){
 if(disco||trilha||estado==='titulo'||estado==='foge'||folia||lutando())return null;
 const x=p.x+p.w/2-cur.x*T,y=p.y-cur.y*T;let m=null;
 for(const reg in SAPO){
  const[id,sx]=SAPO[reg];if(!temSapo(reg))continue;let v=0,dx=0;
  if(id===cur.id){dx=sx*T-x;v=trava(1.05-Math.abs(dx)/560,.24,.95)}
  else for(const o of Object.values(cur.portas))if(o.para?.sala===id){const qx=o.lado==='d'?cur.w*T:o.lado==='e'?0:(o.a+o.n/2)*T,qy=o.lado==='c'?0:o.lado==='b'?cur.h*T:(o.a+o.n/2)*T;dx=qx-x;v=Math.max(v,.3-Math.hypot(dx,qy-y)/1900)}
  if(v>.03&&(!m||v>m.v))m={v,pan:trava(dx/260,-.8,.8)};
 }
 return m;
}
function andaMusica(){
 if(!BANDA.on||++batida_%6)return;
 const agora=performance.now(),m=musicaDaHora(),M=BANDA.musica,V=BANDA.viola,quer=m.id||null,d=CHEFE_DA[cur.id];
 if(preparou!==cur.id){preparou=cur.id;if(d&&!vencidas.has(d.id))M.prepara(d.id)} // o tema da luta já fica pronto antes de ela começar
 if(M.id!==quer){
  if(!quer){M.para(m.cala||1.4);calaAte=agora+1900}
  else if((m.ja||agora>calaAte)&&!(jaTocou&&jaTocou===trilha)){M.toca(quer,m.nivel??2,m.entra??(m.ja?.06:1.8),m.ja||trilha?0:.4);jaTocou=TEMAS[quer].uma?trilha:null}
 }else if(quer)M.poeNivel(!trilha&&!m.ja&&m.nivel===2&&M.voltas()%3===2?1:m.nivel??2); // de vez em quando a banda descansa e fica só quem puxa a melodia
 const q=ouveSapo();
 if(q){if(V.id!=='cantoria')V.toca('cantoria',2,1.2);V.poeVol(q.v*(estado==='fala'?.4:1));V.poePan(q.pan)}else if(V.id)V.para(1.4);
 M.poeVol((q?1-Math.min(.9,q.v*1.9):1)*(pausado?.5:estado==='fala'?.75:1));
 const s=m.lugar!==undefined?m.lugar:quantoChove()>.12?['chuva',.12+.33*quantoChove()]:SOA_SALA[cur.id]||SOA_LUZ[cur.clima]||SOA_TERRA[cur.regiao];BANDA.lugar(s?s[0]:null,s?s[1]*(lutando()?.5:1)*(pausado?.4:1):0);
 const e=m.eco??ECOA[cur.regiao]??.1;if(e!==ecoAntes)BANDA.eco(ecoAntes=e);
 const a=pausado||p.knock>0&&p.inv>52;if(a!==abafado)BANDA.abafa(abafado=a);
}
/* o botão de tirar o som vale para tudo e fica guardado no aparelho */
function poeMudo(v){AJUSTE.mudo=v;$('calado').textContent=v?'Ligar o som':'Tirar o som';BANDA.volumes();guardaAjustes()}
