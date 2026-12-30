/* ---------- o caderno: mapa, caixa de rótulos, bolsa, bichos, recados e ajustes. O jogo para enquanto ele está aberto ---------- */
const ABAS=[['mapa','Mapa'],['caixa','Caixa'],['bolsa','Bolsa'],['bichos','Bichos'],['recados','Recados'],['ajustes','Ajustes']],
 ABAS_DA_CAPA=[['ajustes','Ajustes'],['creditos','Créditos']],naCapa=()=>estado==='titulo',abasDe=()=>naCapa()?ABAS_DA_CAPA:ABAS; // antes de começar não há mapa nem bolsa para mostrar
let aba='mapa',olhouMapa=false;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const junta=(pai,...f)=>{pai.append(...f.filter(Boolean));return pai};
/* um desenho pequeno do jogo dentro da página */
function figura(w,h,k,f,c='fig'){const q=el('canvas',c);q.width=w*k;q.height=h*k;q.setAttribute('aria-hidden','true');const g=pincel(q);g.scale(k,k);GRANDE=true;try{f(g)}catch{}GRANDE=false;return q}
/* igual, mas mede o desenho e encaixa inteiro no quadro. f pinta em volta de (0,0) */
function justa(w,h,k,f,c='fig',max=1.7){
 const z=3,W=240,H=190,t=tela(W*z,H*z),g=pincel(t);g.setTransform(z,0,0,z,W/2*z,H*.62*z);GRANDE=true;try{f(g)}catch{}GRANDE=false;g.setTransform(1,0,0,1,0,0);
 const d=g.getImageData(0,0,t.width,t.height).data;let a=t.width,b=t.height,e=0,j=0;for(let y=0,i=3;y<t.height;y++)for(let x=0;x<t.width;x++,i+=4)if(d[i]>40){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>j)j=y}
 if(e<=a)return figura(w,h,k,()=>{},c);const l=(e-a+1)/z,q=(j-b+1)/z,s=Math.min(max,(w-2)/l,(h-2)/q);
 return figura(w,h,k,g=>{g.imageSmoothingQuality='high';g.drawImage(t,a,b,e-a+1,j-b+1,(w-l*s)/2,h-1-q*s-(h-2-q*s)*.35,l*s,q*s)},c);
}
const podeAbrir=()=>(estado==='jogo'||naCapa()&&!$('abre').hidden)&&p;
function abreCaderno(q='mapa'){
 if(!abasDe().some(a=>a[0]===q))return;
 if(pausado){if(q===aba)return fechaCaderno();return viraFolha(q)}
 if(!podeAbrir())return;
 pausado=true;$('caderno').hidden=false;$('jogo').classList.add('lendo','caderno');for(const k in teclas)teclas[k]=0;som('papel');viraFolha(q);
}
function fechaCaderno(){if(!pausado)return;pausado=olhouMapa=false;CTRL.pede=null;$('caderno').hidden=true;$('jogo').classList.remove('lendo','caderno');for(const k in teclas)teclas[k]=0;limpaToques();chaveHud='';som('papel');if(naCapa()){aba='mapa';escolheItem(escolhido,true)}else cv.focus({preventScroll:true});guardaJogo()}
function viraFolha(q){
 if(q!==aba)CTRL.pede=null;aba=q;const n=$('abas');n.textContent='';
 for(const[id,t]of abasDe()){const b=el('button','aba',t);b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',id===q);b.tabIndex=id===q?0:-1;b.addEventListener('click',()=>{if(id!==aba){som('papel');viraFolha(id)}});n.append(b);if(id===q)b.focus({preventScroll:true})}
 n.children[abasDe().findIndex(a=>a[0]===q)]?.scrollIntoView({block:'nearest',inline:'center'});
 const f=$('folha');f.textContent='';f.className='f-'+q;f.scrollTop=0;PAGINAS[q](f);poeGuia();
}
const PAGINAS={
 mapa(f){
  const m=$('mc')||el('canvas');m.id='mc';m.setAttribute('role','img');m.tabIndex=-1;
  const barra=el('div','barra'),onde=el('p','onde'),bt=(t,r,fn)=>{const b=el('button','miudo',t);b.type='button';if(r)b.setAttribute('aria-label',r);b.addEventListener('click',fn);return b};
  if(tem('cabracega')){f.append(junta(el('div','vazio'),el('h2','','De olho tapado'),el('p','','Com o rótulo Cabra-Cega na caixa, o mapa some. Descole ele numa rede para enxergar de novo.')));return}
  if(promessa?.k==='boca'&&folhas.size&&!olhouMapa){const b=el('button','grande','Abrir assim mesmo');b.type='button';b.addEventListener('click',()=>{olhouMapa=true;falhaPromessa('mapa');som('papel');viraFolha('mapa')});f.append(junta(el('div','vazio'),el('h2','','Boca fechada'),el('p','','Ele prometeu andar por sete lugares sem olhar o mapa'+(promessa.salas?.size?`, e já ${promessa.salas.size>1?'foram':'foi'} ${promessa.salas.size}`:'')+'. Abrir agora começa a conta do zero.'),b));return}
  if(!folhas.size){f.append(junta(el('div','vazio'),el('h2','','Ainda sem mapa'),el('p','','Zé Cururu, o sapo cordelista, risca o sertão em folhas. A primeira ele dá de graça, no Terreiro.')));return}
  const tenho=folhas.has(cur.regiao)&&!cur.fora;
  onde.textContent=tenho?`Você está em: ${cur.nome}, ${REGIOES[cur.regiao].nome}.`:`Você está em: ${cur.nome}. Falta a folha daqui: procure o sapo, onde se ouve viola.`;
  junta(barra,onde,junta(el('div','lupa'),bt('−','Afastar',()=>zoomMapa(1/1.45)),bt('+','Aproximar',()=>zoomMapa(1.45)),bt('Sertão inteiro','',()=>{visao.toda=!visao.toda;olhaMapa(visao.toda)})));
  junta(f,m,barra,el('p','legenda',legendaMapa()));medeMapa();olhaMapa(false);
 },
 /* a caixa vista dos quatro lados. Toque num rótulo: ele vai para o primeiro lugar em que cabe. Toque num lugar: tira o que está nele, ou escolhe ele para o próximo */
 caixa(f){
  let vez='',lugar='',diz='';const deita=p.rest,lados=el('div','lados'),aviso=el('p','aviso'),l=el('ul','rotulos'),pares=el('ul','pares'),conta=el('h2'),dica=el('p'),tam=q=>q?'grande':'pequeno';
  aviso.setAttribute('aria-live','polite');
  const mudou=q=>{vez=lugar='';for(const k of paresJuntos())if(!paresAchados.has(k)){paresAchados.add(k);som('segredo');diz=`Estes dois combinam! ${COMBINAM[k].nome}: ${COMBINAM[k].diz}`}pinta();[...f.querySelectorAll('[data-q]')].find(b=>b.dataset.q===q)?.focus({preventScroll:true})},
   poe=(k,c)=>{const sai=colados[c];colaRotulo(k,c);som('pega');diz=`${ROTULOS[k].nome} colado: ${CANTOS[c].nome.toLowerCase()}.`+(sai&&!ondeColou(sai)?` ${ROTULOS[sai].nome} saiu.`:'')},tira=k=>{descolaRotulo(k);som('estala');diz=ROTULOS[k].nome+' descolado.'};
  const tocaRotulo=k=>{
   const r=ROTULOS[k],id='r-'+k;if(usando.has(k)&&!lugar){tira(k);return mudou(id)}
   if(lugar&&cabeEm(k,lugar)){poe(k,lugar);return mudou(id)}
   const c=lugar?null:cantoLivre(k);if(c){poe(k,c);return mudou(id)}
   som('tinido');const outra=lugar;mudou(id);if(outra){diz=`${r.nome} é ${tam(r.grande)}, e ali só cabe rótulo ${tam(CANTOS[outra].grande)}.`;return pinta(id)}
   vez=k;diz=`Não sobrou lugar para rótulo ${tam(r.grande)}. Toque no lugar que vai trocar por ${r.nome}.`;pinta(id);
  },tocaLugar=c=>{
   const id='c-'+c,k=colados[c],g=CANTOS[c].grande;
   if(vez){if(cabeEm(vez,c)){poe(vez,c);return mudou(id)}som('tinido');diz=`${ROTULOS[vez].nome} é ${tam(ROTULOS[vez].grande)}: não cabe aí.`;return pinta(id)}
   if(k){tira(k);return mudou(id)}
   lugar=lugar===c?'':c;som('letra');diz=lugar?`Agora toque num rótulo ${tam(g)}.`:'';pinta(id);
  };
  const pinta=foco=>{
   lados.textContent=l.textContent=pares.textContent='';
   for(const[nome,cs]of[['Frente',['frente']],['Lado',['a','b']],['Costas',['costas']],['Outro lado',['c','d']]]){const s=el('span');
    for(const c of cs){const g=CANTOS[c].grande,k=colados[c],aberto=abertos.has(c),b=el('button','canto'+(g?' grande':'')+(k?' cheio':'')+(aberto?'':' fechado')+(lugar===c||vez&&aberto&&cabeEm(vez,c)?' vez':''));b.type='button';b.dataset.q='c-'+c;b.disabled=!deita||!aberto;
     b.setAttribute('aria-label',`${nome}, lugar ${tam(g)}: ${k?ROTULOS[k].nome:aberto?'vazio':'fechado'}`);b.append(k?figura(34,44,4,q=>rotulo(q,k,17,22,34)):el('span','',aberto?'vazio':'fechado'));b.addEventListener('click',()=>tocaLugar(c));s.append(b)}
    lados.append(junta(el('div','lado'),el('b','',nome),s))}
   aviso.textContent=diz||(!achados.size?'Nenhum rótulo ainda. Dona Bilro, a rendeira da Feira, sabe tudo de caixa enfeitada.':deita?'Toque num rótulo para colar ou descolar.':'Só dá para colar e descolar deitado numa rede.');
   for(const k of[...achados].sort((a,b)=>!!ROTULOS[b].grande-!!ROTULOS[a].grande||ROTULOS[a].nome.localeCompare(ROTULOS[b].nome,'pt'))){
    const r=ROTULOS[k],on=usando.has(k),b=el('button','rotulo'+(on?' colado':'')+(vez===k?' vez':''));b.type='button';b.dataset.q='r-'+k;b.setAttribute('aria-pressed',on);b.disabled=!deita;
    junta(b,figura(34,44,4,g=>rotulo(g,k,17,22,30)),junta(el('span','dizeres'),junta(el('b','',r.nome),el('span','tamanho',` ${tam(r.grande)}`)),el('small','',r.diz)));b.addEventListener('click',()=>tocaRotulo(k));l.append(junta(el('li'),b))}
   conta.textContent=`Rótulos que combinam (${paresAchados.size} de ${Object.keys(COMBINAM).length})`;dica.textContent=paresAchados.size?'':'Dizem que tem rótulo que, junto de outro, faz uma terceira coisa. Ele ainda não achou nenhum par.';
   for(const k of paresAchados){const q=COMBINAM[k];pares.append(junta(el('li'),el('b','',q.nome),el('small','',`${q.de.map(x=>ROTULOS[x].nome).join(' e ')}. ${q.diz}`)))}
   if(foco)[...f.querySelectorAll('[data-q]')].find(b=>b.dataset.q===foco)?.focus({preventScroll:true});
  };
  junta(f,junta(el('div','topo'),el('h2','','Rótulos da caixa'),el('p','','Rótulo grande só cabe na frente ou nas costas. Pequeno vai nos lados.')),lados,aviso,l,conta,dica,pares);pinta();
 },
 bolsa(f){
  const eu=justa(66,50,5,g=>{calango(g,0,0,1,{pose:poseDe('parado',0,{}),t:20,traje,arma,rotulo:colados.frente,cauda:p.hasTail})},'fig eu'),dados=el('dl','dados'),nome=k=>k==='fosforo'?'Palito de fósforo':VENDAS[k].nome,h=jogado/3600/60|0,mi=(jogado/3600|0)%60;
  for(const[a,b]of[['Arma',nome(arma)],['Fio do palito',`${p.afio} de 4`],['Vida',`${p.max} mosquinhas`],['Rapadura',`${quantos('lasca')} de ${LASCAS+2} lascas`],['Tostões',p.money<0?`deve ${-p.money}`:p.money],['Caudas achadas',`${quantos('cauda')} de ${CAUDAS}`],['Gente que voltou',`${chegados.size+Object.keys(A_PE).filter(voltouAPe).length} de ${CAUDAS+Object.keys(A_PE).length}`],['Tempo de sertão',h?`${h} h ${mi} min`:`${mi} min`],['Remexido até agora',quantoFoi()+'%']])junta(dados,junta(el('div'),el('dt','',a),el('dd','',b)));
  const pod=el('ul','poderes'),lista=[...Object.keys(PODERES).filter(k=>p[k]).map(k=>[k,PODERES[k][0].toUpperCase()+PODERES[k].slice(1),COMO[k]()]),...['carranca1','carranca2','carranca3'].filter(k=>peguei.has(k)).map(k=>[k,{carranca1:'Carranca do Coronel',carranca2:'Carranca da Fulozinha',carranca3:'Carranca do Mamulengo'}[k],'Uma das três que abrem o Olho d’Água.'])];
  for(const[k,n,d]of lista)junta(pod,junta(el('li'),figura(34,34,4,g=>{g.translate(17,17);premioVivo(g,k,0,0,40,1.2)}),junta(el('span','dizeres'),el('b','',n),poeDica(el('small'),d))));
  junta(f,junta(el('div','eu-dados'),eu,dados),lista.length?el('h2','','O que ele carrega'):null,pod);
  if(promessa||dons.size){const u=el('ul','poderes');junta(f,el('h2','','Promessas'),promessa?junta(el('p'),el('b','',JURAS[promessa.k].nome+'. '),JURAS[promessa.k].vai(promessa)):null,u);for(const k of dons)junta(u,junta(el('li'),figura(34,34,4,g=>exVoto(g,k,17,20,1.35)),junta(el('span','dizeres'),el('b','',JURAS[k].nome),el('small','','Paga. '+JURAS[k].dom))))}
  if(trapos||cauda&&trapos){const b=el('button','grande',`Soltar uma cauda de pano (tem ${trapos})`);b.type='button';b.disabled=!cauda;b.addEventListener('click',()=>{if(usaTrapo())fechaCaderno()});junta(f,el('h2','','Cauda de pano'),el('p','',cauda?'Ela vai buscar a cauda que ficou para trás, com os tostões e tudo.':'Serve para buscar a sua cauda quando você fugir. Por enquanto, a sua está no lugar.'),b)}
  if(leva)junta(f,el('h2','','No colo'),el('p','','Um pote de mel de uruçu. Vai para Dona Garapa, no Alambique do Engenho, sem apanhar nenhuma vez.'));
  const ape=Object.values(A_PE).filter(d=>voltouAPe(d.q));
  if(devolvidas.size||ape.length){const d=el('details','donos'),l=el('ul');d.append(el('summary','',`Quem voltou para casa (${chegados.size+ape.length} de ${CAUDAS+Object.keys(A_PE).length})`));for(const o of ape)l.append(junta(el('li'),el('b','',o.n),`, que voltou a pé: ${o.oficio}. Mora aqui: ${SALA[o.sala].nome}.`));for(const id of devolvidas){const o=DONOS[id.slice(6)];l.append(junta(el('li'),el('b','',o.n),`, ${FAMILIAS[o.f][0]}. `+(chegados.has(id)?`Mora aqui: ${SALA[o.sala].nome}.`:'Seu Barrica foi buscar.')))}d.append(l);f.append(d)}
 },
 bichos(f){
  const c=conhecidos(),tot=Object.keys(BICHARIO).length+Object.keys(FERARIO).length,l=el('ul','bichos');junta(f,junta(el('div','topo'),el('h2','','Bichos do sertão'),el('p','',c.length?`${c.length} de ${tot}. A Pintora, na furna, gosta de ouvir sobre eles.`:'Nenhum ainda. Cada bicho que você enfrentar aparece aqui.')));
  for(const k of c){const ch=FERARIO[k],[n,d]=ch?[CHEFES[k].nome,ch]:BICHARIO[k];junta(l,junta(el('li',ch?'fera':''),ch?figura(46,46,3,g=>{g.translate(23,24);g.scale(1.25,1.25);for(const[cr,z]of[[TINTA,2.4],[vencidas.has(k)?CLARO:'#c4392b',0]]){g.fillStyle=g.strokeStyle=cr;PEGADA[k]?.(g,z)}}):figuraBicho(k),junta(el('span','dizeres'),el('b','',n),el('small','',d),el('small','conta',ch?vencidas.has(k)?'Em paz.':'Ainda solto.':`Derrubados: ${matou[k]}`))))}
  f.append(l);
  // as assombrações do Engenho: só entra a regra que ele já aprendeu
  const sabe=LENDAS.filter(q=>q.sabe());if(sabe.length||visitadas.has('e1')){const a=el('ul','bichos');junta(f,junta(el('div','topo'),el('h2','','Assombrações'),el('p','',`${sabe.length} de ${LENDAS.length}. Cada uma tem uma regra. Quem voltou para a Vila conta.`)));for(const q of sabe)junta(a,junta(el('li'),junta(el('span','dizeres'),el('b','',q.nome),el('small','',q.regra),el('small','conta',SALA[q.sala].nome))));f.append(a)}
 },
 recados(f){
  junta(f,junta(el('div','rumo'),el('h2','','Para onde agora?'),el('p','',folhas.size||visitadas.size>1?rumo():'Converse com o sapo cordelista, no Terreiro.')));
  const ls=coisas.filter(c=>c.rec&&lidos.has(c.rec));if(ls.length){junta(f,el('h2','',`Recados achados (${ls.length})`));for(const c of ls){const d=el('details','recado');junta(d,junta(el('summary'),el('b','',c.titulo),el('small','',SALA[c.sala].nome)),...[].concat(c.texto).map(t=>el('p','',t)));f.append(d)}}
  else f.append(el('p','vazio','Os recados que você ler pelo caminho ficam guardados aqui.'));
 },
 ajustes(f){
  const faixa_=(id,t,v,fn)=>{const r=el('label','faixa'),i=el('input');i.type='range';i.min=0;i.max=100;i.step=5;i.value=Math.round(v*100);const o=el('output','',i.value+'%');i.addEventListener('input',()=>{o.textContent=i.value+'%';fn(i.value/100);guardaAjustes()});junta(r,el('span','',t),i,o);return r},
   chave=(t,d,v,fn)=>{const r=el('label','chave'),i=el('input');i.type='checkbox';i.checked=v;i.addEventListener('change',()=>{fn(i.checked);guardaAjustes()});junta(r,i,junta(el('span','dizeres'),el('b','',t),el('small','',d)));return r};
  junta(f,el('h2','','Som'),chave('Som ligado','Desliga tudo de uma vez: música, barulhos e o som do lugar.',!AJUSTE.mudo,v=>poeMudo(!v)),faixa_('m','Música',AJUSTE.musica,v=>{AJUSTE.musica=v;volumeSom()}),faixa_('e','Barulhos',AJUSTE.sons,v=>{AJUSTE.sons=v;volumeSom();som('moeda')}),
   el('h2','','Tela'),chave('Luzes e calor','Brilho macio, água que ondula e calor que treme. Desligue se o jogo ficar lento.',LENTE.quer,v=>{AJUSTE.lente=v;ligaLente(v)}),chave('Tremor nas pancadas','A tela balança quando o golpe é forte.',AJUSTE.tremor,v=>{AJUSTE.tremor=v}),document.fullscreenEnabled?junta(el('div','fileira'),telaCheia()):null);
  folhaControle(f,chave);
  const t=el('ul','comandos');for(const[a,b]of COMANDOS())junta(t,junta(el('li'),poeDica(el('b'),a),poeDica(el('span'),b)));junta(f,el('h2','','Comandos'),t);if(naCapa())return;
  const lv=el('div','fileira');for(const id of JA_LIDO()){const b=el('button','','“'+LIVRO[id].nome+'”');b.type='button';b.addEventListener('click',()=>reveFolheto(id));lv.append(b)}junta(f,el('h2','','Folhetos'),el('p','','Para ver outra vez uma história que já passou.'),lv);
  const rv=el('button','grande',lutando()?'No meio da luta não dá':'Voltar para a última rede');rv.type='button';rv.disabled=lutando();rv.addEventListener('click',()=>{fechaCaderno();quebraPote();escurece(28,()=>acordaNa(redes[cp].sala,'De volta na última rede.',240))});
  junta(f,el('h2','','Ficou preso?'),el('p','',leva?'Ele volta para a rede sem perder tostão nem cauda. Só o pote de mel não aguenta a viagem.':'Ele volta para a rede onde deitou por último, sem perder tostão nem cauda.'),rv);
  const z=el('button','grande','Começar tudo de novo');z.type='button';z.addEventListener('click',()=>{if(z.dataset.certo){fechaCaderno();zera();comecoDoComeco();return}z.dataset.certo=1;z.textContent='Tem certeza? Apaga tudo. Toque outra vez.'});junta(f,el('h2','','Do zero'),z);
 },
 creditos(f){
  const l=el('ul','creditos');for(const[a,b]of[['Ideia e direção','Quem inventou este calango.'],['Teste','Os amigos, que jogaram cada versão e reclamaram na hora certa.'],['Desenho, música e programa','Tudo sai do código, sem imagem nem som pronto, com a ajuda de uma inteligência artificial.'],['Letras','Rye, de Nicole Fally, e Work Sans, de Wei Huang, as duas de uso livre.']])junta(l,junta(el('li'),el('b','',a),el('span','',b)));
  junta(f,el('h2','','Quem fez'),l,el('h2','','De onde vem a história'),el('p','','As assombrações, a botija enterrada, o cordel, a xilogravura, o mamulengo, o bumba meu boi, a La Ursa e o forró são do povo, que conta, risca, canta e dança tudo isso há muito tempo. Aqui foi tudo pego emprestado, com respeito.'),el('p','','Quem conhece a história de outro jeito também está certo.'));
 }
};
/* o mesmo botão que fica fora do jogo, ao alcance de quem está no controle */
function telaCheia(){const b=el('button','',$('cheia').textContent);b.type='button';b.addEventListener('click',()=>{$('cheia').click();b.focus({preventScroll:true})});return b}
const COMO={
 busca:()=>'{Aperte fogo}. Corre pelo chão e papoca no primeiro bicho. Acende candeia.',gaveta:()=>'{Aperte fechar}. Ele se fecha na caixa e desliza, até por fresta baixa.',chifre:()=>'A caixa que desliza quebra parede rachada.',
 cola:()=>'Encostado na pedra, segure {cima}. No teto também. Gasta fôlego.',rojao:()=>'Segure {cima} e {aperte fogo}. Sobe e papoca perto de quem voa.',bomba:()=>'Segure {baixo} e {aperte fogo}. Espera um tiquinho e fura assoalho podre.',
 penas:()=>'Pule outra vez no ar.',cabaca:()=>'Ele boia. {baixo} mergulha, e o pulo sobe.',guizo:()=>'Chocalha enquanto ele bebe: bicho pequeno não chega perto.',candeeiro:()=>'Alumia o breu fechado.',riscada:()=>'Segure o golpe até chiar e solte.'
};
const COMANDOS=()=>{
 const tq=TOQUE&&!noControle,dele=[p.gaveta&&['{fechar}','fechar a caixa e deslizar'],p.cola&&['{cima} encostado na pedra','andar na parede e no teto'],temFogo()&&['{fogo}','soltar busca-pé'],p.rojao&&['{fogo} com {cima}','soltar rojão'],p.bomba&&['{fogo} com {baixo}','soltar bombinha'],p.riscada&&['{bater} sem soltar','riscada longa']].filter(Boolean);
 return tq?[['{conversa}','conversar, ler, deitar'],['{bater} com {cima} ou {baixo}','golpe para cima ou para baixo'],['{curar}','parado, bebe um gole d’água e se cura'],...dele,['{baixo} e {pular}','descer da prateleira']]
  :[['{lados}','andar'],['{pular}','pular'],['{bater}','bater. Com {cima} ou {baixo}, muda a direção'],['{curar}','parado, bebe um gole d’água e se cura'],...dele,['{conversa}','conversar, ler, deitar'],['{baixo} e {pular}','descer da prateleira'],['{mapa}','mapa'],...(noControle?[['{caderno}','caderno']]:[['{caixa}','caixa de rótulos'],['{caderno}','fechar o caderno']])];
};
/* retrato de cada bicho para o caderno */
const figurasBicho={};
function figuraBicho(k){
 if(!figurasBicho[k]){const D=MOB[k]||BICHO[k];figurasBicho[k]=justa(46,46,3,g=>{
  if(MOB[k])prontaBicho(k);const e={t:k,w:D.w,h:D.h,hp:4,dir:1,arma:0,ft:20,mt:12,vx:0,vy:0,onGround:true,folha:3,vist:1,brilho:0,ox:0,oy:0,bx:0,by:0,fio:0,acorda:1,modo:{vis:'vem',mao:'surge',bic:'anda',mor:'voa',tra:'pula'}[k]||'anda'};
  if(MOB[k]){if(e.t==='cip'){e.bx=0;e.by=0}TRACO_MOB[k](g,e,-D.w/2,-D.h)}else({esc:()=>escorpiao(g,0,0,{dir:1,t:20}),car:()=>carcara(g,0,-9,{dir:1,t:20}),mor:()=>morcego(g,0,-9,{dir:1,t:20}),gal:()=>galo(g,0,0,{dir:1,t:20}),tra:()=>traira(g,0,-8,{dir:1,t:20,vy:0})})[k]()})}
 const c=figurasBicho[k];c.remove();return c;
}
/* ===== o mapa na folha: medir, olhar, arrastar ===== */
const visao={x:0,y:0,z:4,toda:false,dpr:1};
const legendaMapa=()=>['Faixa listrada: rede.','Marca vermelha: chefe solto.','Marca clara: chefe em paz.',cauda?'Risco azul: a sua cauda.':'',dons.has('boca')?'Estrela: ainda tem coisa escondida.':'',noControle?'':TOQUE?'Arraste para andar pelo mapa.':'Setas ou o mouse andam pelo mapa.'].filter(Boolean).join(' ');
function medeMapa(){const m=$('mc');if(!m)return;const r=m.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);visao.dpr=d;const w=Math.max(280,Math.round(r.width*d)),h=Math.max(170,Math.round(r.height*d));if(m.width!==w||m.height!==h){m.width=w;m.height=h}}
const zMin=()=>{const m=$('mc');return Math.min((m.width-50*visao.dpr)/PAPEL_W,(m.height-50*visao.dpr)/PAPEL_H)};
function redesenha(){if(visao.pede)return;visao.pede=requestAnimationFrame(()=>{visao.pede=0;const m=$('mc');if(!pausado||aba!=='mapa'||!m)return;visao.x=trava(visao.x,0,PAPEL_W);visao.y=trava(visao.y,0,visao.toda?PAPEL_H*3:PAPEL_H);visao.z=trava(visao.z,Math.min(zMin(),1.2),9*visao.dpr);pintaMapa(m,visao,{dpr:visao.dpr});m.setAttribute('aria-label',`Mapa. Folhas que você tem: ${[...folhas].map(k=>REGIOES[k].nome).join(', ')}.`)})}
/* a folha da região onde ele está, ou tudo o que já se tem de uma vez */
function olhaMapa(toda){
 const m=$('mc');if(!m)return;visao.toda=toda;const reg=folhas.has(cur.regiao)?cur.regiao:[...folhas].pop(),rs=salas.filter(r=>mostra(r)&&(toda||r.regiao===reg)),q=caixaDe(rs),d=visao.dpr,z=Math.min((m.width-70*d)/q.w,(m.height-60*d)/q.h),eu=!cur.fora&&folhas.has(cur.regiao)?[cur.mx+(p.x/T-cur.x),cur.my+(p.y/T-cur.y)]:null;
 visao.z=toda?Math.min(z,4*d):trava(z,2.9*d,6*d);visao.x=q.x;visao.y=q.y;
 // celular em pé: o sertão inteiro sobe na folha, para a lista de nomes caber embaixo
 if(toda&&PAPEL_W*visao.z<640*d&&m.height>m.width)visao.y+=(m.height/2-34*d)/visao.z-q.h/2;
 // se a região não cabe inteira, fica no meio de quem procura
 if(!toda&&eu){const lx=(m.width-60*d)/visao.z/2,ly=(m.height-50*d)/visao.z/2;visao.x=q.w/2<=lx?q.x:trava(eu[0],q.x-q.w/2+lx-4,q.x+q.w/2-lx+4);visao.y=q.h/2<=ly?q.y:trava(eu[1],q.y-q.h/2+ly-4,q.y+q.h/2-ly+4)}
 const b=document.querySelector('.lupa button:last-child');if(b)b.textContent=toda?'Ver só daqui':'Sertão inteiro';redesenha();
}
function zoomMapa(k){visao.z*=k;redesenha()}
{let pega_=null;const d=document;
 d.addEventListener('pointerdown',e=>{if(e.target.id!=='mc')return;pega_={x:e.clientX,y:e.clientY};e.target.setPointerCapture?.(e.pointerId)});
 d.addEventListener('pointermove',e=>{if(!pega_)return;const k=visao.dpr/visao.z;visao.x-=(e.clientX-pega_.x)*k;visao.y-=(e.clientY-pega_.y)*k;pega_={x:e.clientX,y:e.clientY};redesenha()});
 for(const q of['pointerup','pointercancel'])d.addEventListener(q,()=>pega_=null);
 addEventListener('resize',()=>{if(pausado&&aba==='mapa'&&$('mc')){medeMapa();redesenha()}});
}
/* teclas com o caderno aberto. Devolve verdadeiro se usou a tecla */
function teclaCaderno(e){
 const k=e.code;
 if(k==='Escape'||k==='KeyM'&&aba==='mapa'||k==='KeyI'&&aba==='caixa'){if(!e.repeat)fechaCaderno();return true}
 if(k==='KeyM'||k==='KeyI'){if(!e.repeat&&!naCapa())viraFolha(k==='KeyM'?'mapa':'caixa');return true}
 const alvo=e.target,emAba=alvo.classList?.contains('aba'),seta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[k];
 if(alvo.type==='range')return false;
 if(aba==='mapa'&&seta&&$('mc')){visao.x+=seta[0]*44*visao.dpr/visao.z;visao.y+=seta[1]*36*visao.dpr/visao.z;redesenha();return true}
 if(aba==='mapa'&&(k==='Equal'||k==='NumpadAdd')){zoomMapa(1.3);return true}if(aba==='mapa'&&(k==='Minus'||k==='NumpadSubtract')){zoomMapa(1/1.3);return true}
 if(seta&&seta[0]){passaFolha(seta[0]);return true}
 if(seta){const l=[...$('folha').querySelectorAll('button:not(:disabled),summary,input')],i=l.indexOf(alvo);if(l.length&&!(emAba&&seta[1]<0)){const q=l[i<0?0:i+seta[1]];if(q)q.focus();else if(i+seta[1]<0)$('abas').querySelector('[aria-selected=true]').focus();else $('folha').scrollBy(0,60)}else $('folha').scrollBy(0,seta[1]*70);return true}
 return false;
}
/* ===== ajustes: valem para qualquer partida neste aparelho ===== */
const AJUSTE={musica:.7,sons:.8,mudo:false,lente:true,tremor:true,vibra:true,letras:'',botoes:''},GAVETA_AJUSTE='calango-ajustes';
function guardaAjustes(){try{localStorage.setItem(GAVETA_AJUSTE,JSON.stringify(AJUSTE))}catch{}}
try{const a=JSON.parse(localStorage.getItem(GAVETA_AJUSTE)||'null');if(a)for(const k in AJUSTE)if(typeof a[k]===typeof AJUSTE[k])AJUSTE[k]=typeof a[k]==='number'?trava(a[k],0,1):a[k]}catch{}
LENTE.quer=AJUSTE.lente;
