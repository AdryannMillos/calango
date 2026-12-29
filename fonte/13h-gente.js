/* ---------- a gente do sertão: quem mora onde, o que diz, o que vende e o que dá ---------- */
const feitos=new Set(),folhas=new Set(),riscadas=new Set(),pontos=new Set(),carimbos=new Set(),devolvidas=new Set(),falou={};
let trapos=0,leva='',jogado=0; // caudas de pano na bolsa; o que ele está carregando para alguém; quadros de jogo
const GENTE={cururu:'Zé Cururu',jabota:'Vó Jabota',traca:'Dona Traça',bilro:'Dona Bilro',ferrugem:'Mestra Ferrugem',barrica:'Seu Barrica',estopim:'Mestre Estopim',tonho:'Tonho Tatu',bibi:'Bibiana',zeca:'Zeca Chocalho',pintora:'A Pintora',raposa:'Comadre Raposa',barqueiro:'Seu Remanso',cagada:'Dona Cágada',alambiqueira:'Dona Garapa',santa:'Beata Mariposa',curandeira:'Mãe Timbu',urucu:'Rainha Uruçu',ursa:'La Ursa'};
/* o sapo do mapa: um canto por região, e quanto custa a folha dele */
const SAPO={vila:['s',28.6,0],serra:['l',24,8],gruta:['g',24.6,10],furna:['p1',51.4,10],caatinga:['k1',51,12],acude:['u3',4.5,14],engenho:['e2',26.4,16],brejo:['b2',50,16],olho:['w2',4.6,0]};
let sapoFica=''; // a região em que ele acabou de vender: ainda está guardando a viola
const temSapo=reg=>reg==='vila'?!folhas.has('vila')||sapoFica==='vila'||folhas.size<3||folhas.size>=9:!folhas.has(reg)||sapoFica===reg;
const dela=(q,id,x,j,so)=>coisas.push({k:'npc',quem:q.replace(/\d$/,''),vez:+(q.match(/\d$/)||[0])[0],...naFileira(SALA[id],x,j),so,faz:falaCom});
for(const[reg,[id,x]]of Object.entries(SAPO)){dela('cururu',id,x,undefined,()=>temSapo(reg));coisas[coisas.length-1].reg=reg}
for(const r of salas)for(const[quem,x,j]of r.npc||[])if(quem!=='cururu')dela(quem,r.id,x,j,{bibi1:()=>!feitos.has('bibi')&&!vencidas.has('bibi'),tonho1:()=>!feitos.has('tonho2'),naninha1:()=>!voltouAPe('naninha'),zeca:()=>!voltouAPe('zeca'),jabota2:()=>vencidas.has('caudal')||carrancasTodas()}[quem]);
for(const[q,id,x,so]of[['jabota','s',14.3],['traca','v1',8.4],['bilro','f',30.8],['ferrugem','o',10,()=>vencidas.has('boi')&&!lutando()],['barrica','v1',48.3],
 ['tonho2','g3',24.6,()=>feitos.has('tonho1')&&!feitos.has('tonho3')],['tonho3','k9',16.2,()=>feitos.has('tonho2')&&!feitos.has('tonho4')],['tonho4','c',17.4,()=>feitos.has('tonho3')&&!voltouAPe('tonho')],
 ['bibi2','k10',20,()=>emPaz('bibi')&&!feitos.has('final2')],['bibi3','w1',26,()=>vencidas.has('bibi')&&carrancasTodas()&&!feitos.has('final2')],['bibi4','s',21,()=>feitos.has('final2')]])dela(q,id,x,undefined,so);
const carrancasTodas=()=>['carranca1','carranca2','carranca3'].every(k=>peguei.has(k));
/* prêmios que vêm da mão de alguém: contam como os outros, mas não ficam largados no mundo */
for(const id of['lasca-folia','lasca-mel'])premios.push({id,tipo:'lasca',sala:'',x:0,y:0,so:()=>false});
/* dá um tesouro na hora, com a mesma festa de quem acha no chão */
function ganha(id){const q=premios.find(o=>o.id===id)||{id,tipo:id.startsWith('rot-')?'rotulo':undefined};peguei.add(id);p.vx=0;estado='pega';pegaT=0;pegaO=q.tipo&&q.tipo!=='rotulo'?q.tipo:id;som('tesouro');pegaDiz=(PREMIO[q.tipo]||PREMIO[id])(q);tremor=4;faisca(p.x+5,p.y-6,26,['#bfe0a0','#ffc93c','#fff1c1'],2.8)}
Object.assign(PREMIO,{
 faisca:()=>{p.faisca=true;return'Faísca! {Aperte faisca}: ele cospe uma bola de fogo, que acende candeia e fere de longe. Gasta quentura, e quentura se junta batendo.'},
 espaco:()=>{espacos++;return`Agora cabe mais um rótulo na caixa: são ${espacos} espaços.`},
 cantiga:()=>'A cantiga da volta! É aquela que se cantava na beira do caminhão. Lá no fundo da água, alguém ainda lembra dela.',
 fio:()=>{p.afio++;return`Palito amolado! Fio ${p.afio} de 4: agora cada golpe dói mais.`}
});
/* o que Vó Jabota dá a cada tantas caudas entregues. Com doze pessoas de volta, a Vila já lembra da cantiga. Quem é dono de quê: 13h2-donos.js */
const BASTAM=12,TROCAS=[[2,'Tome. É do tempo em que se guardava tostão dentro do santo.',()=>dinheiro(40)],[4,'Um pedaço da minha renda. Forre a caixa por dentro, que cabe mais coisa.',()=>ganha('espaco')],[6,'Fiz duas caudas de pano para você. Se fugir e não quiser voltar lá, solte uma: ela vai buscar a sua.',()=>{trapos+=2}],
 [8,'Este rótulo era do meu velho. Ele nunca largou a cauda dele.',()=>ganha('rot-xodo')],[9,'Já dá para ouvir conversa na calçada de noite. Tome, pelo trabalho.',()=>dinheiro(100)],[10,'Mais duas caudas de pano. E coma alguma coisa, que você está só o osso.',()=>{trapos+=2}],
 [BASTAM,'Doze! Com doze já dá um coro. Escute… é a cantiga da volta. Guarde ela: no fundo da água você vai precisar.',()=>{feitos.add('cantiga');ganha('cantiga')}],[15,'Eu não sabia que ainda ia rir nesta vida. Tome.',()=>dinheiro(200)],[18,'Todo mundo. Você trouxe todo mundo, meu filho. Não ficou ninguém para trás.',()=>ganha('rot-seteanos')]];
function dinheiro(n){p.money+=n;som('moeda');faisca(p.x+5,p.y,14,['#ffc93c','#fff2b0'],2);msg(`+${n} tostões.`)}
Object.assign(ROTULOS,{xodo:{nome:'Xodó',diz:'Com a cauda no lugar, cada gole cura um palito a mais.',custa:2},seteanos:{nome:'Sete Anos',diz:'Uma vez por descanso, a pancada que derrubaria deixa um palito aceso.',custa:3}});
/* para onde ir agora: o próximo passo da história, dito sem mistério */
const RUMOS=[
 [()=>!temQuartinha(),'Tem uma quartinha cheia na porta de casa, a do chapéu de palha, aqui no Terreiro. É para você. Pegue antes de andar por aí.'],
 [()=>!p.garras,'Suba a Serra do Lajedo, para a esquerda do Terreiro. Siga as velas acesas: no alto tem um santuário, e nele umas garras de lagartixa.'],
 [()=>!p.faisca,'Mestre Estopim, o fogueteiro, mora nos telhados da Rua do Meio, para a direita do Terreiro. Peça a faísca dele: tem candeia por aí esperando fogo.'],
 [()=>!vencidas.has('boi'),'Embaixo da Feira de Barro, na olaria, o boi anda solto. O chifre dele quebra parede rachada.'],
 [()=>!vencidas.has('rei'),'O Carcará-Rei tomou o ninho no alto da serra. Com garras dá para subir a chaminé do Lajedo alto. Traga as penas.'],
 [()=>!vencidas.has('cobra'),'Dona Cascavel se entocou no fim do Rio escondido, no fundo da gruta. O guizo dela põe bicho pequeno para correr.'],
 [()=>!p.labareda&&!p.cabaca&&!p.riscada,'Na Feira tem uma porta de candeia apagada. Cuspa faísca nela: do outro lado é a Caatinga, por onde todo mundo foi embora. Foi para lá que Bibiana se mudou.'],
 [()=>!p.cabaca,'Debaixo do Umbuzeiro Velho, na Caatinga, tem um oco. Lá dentro ficou uma cabaça que boia. Sem ela, água funda é o fim.'],
 [()=>!p.pisada,'No Salão do Eco, na Furna das Pinturas, dorme a pisada de brasa. Com ela, assoalho podre não segura você.'],
 [()=>!vencidas.has('bibi'),'Sua irmã montou pouso no alto do Carrascal, na Caatinga. Suba até lá. Ela ficou, e viu quem fechou a água.'],
 [()=>!peguei.has('carranca1'),'O Coronel Teiú guarda uma carranca na sede dele, passando o açude seco. Abra a comporta para chegar lá.'],
 [()=>!peguei.has('carranca3'),'Mestre Mamulengo tem outra carranca. O teatro dele fica no Engenho, no andar de cima do Sobrado, para a direita.'],
 [()=>!peguei.has('carranca2'),'A Fulozinha fugiu com a última carranca. Suba o Brejo, atravesse a cascata e siga o assobio.'],
 [()=>feitos.has('cantiga')&&!feitos.has('final2'),'Você tem as carrancas e tem a cantiga da volta. Desça até o Olho d’Água. Quando O Caudal se abrir, não corte. Entre.'],
 [()=>feitos.has('final1')&&!feitos.has('final2'),`Choveu uma noite, e secou de novo: cortar não basta. Junte as caudas que o povo largou e leve para Vó Jabota. Com ${BASTAM} de volta em casa, a Vila lembra de uma cantiga.`],
 [()=>!vencidas.has('caudal'),'As três carrancas estão com você. No fundo da gruta, depois do Sumidouro, elas abrem o portão do Olho d’Água.'],
 [()=>true,'O sertão está de pé outra vez. Ande com calma, que ainda tem muito canto sem visita.']
];
const rumo=()=>RUMOS.find(([q])=>q())[1];
/* a vez de cada um falar: a apresentação, depois as outras conversas, e no fim fica na última */
const vezDe=(q,...l)=>{const n=falou[q]||0;falou[q]=n+1;return l[Math.min(n,l.length-1)]};
const roda=(q,...l)=>{const n=falou[q]||0;falou[q]=n+1;return l[n%l.length]};
/* balcão: mostra o que há, cobra e volta para a lista */
function balcao(quem,fala,itens,depois='Feito. Mais alguma coisa?',nada='Por hoje não tenho mais nada que lhe sirva.'){
 const l=itens();if(!l.length)return conversa(GENTE[quem],[nada],quem);
 pergunta(GENTE[quem],fala,[...l.map(q=>({t:q.t,d:q.d,p:q.p,off:p.money<q.p,faz(){if(p.money<q.p)return balcao(quem,`Faltam ${q.p-p.money} tostões.`,itens,depois,nada);p.money-=q.p;som('moeda');q.leva();if(estado!=='pega')balcao(quem,depois,itens,depois,nada)}})),{t:'Agora não'}],quem);
}
const FALA={
 cururu(t){
  const reg=t.reg,R=REGIOES[reg].nome,preco=SAPO[reg][2],pega=()=>{folhas.add(reg);temMapa=true;sapoFica=reg;som('papel');for(const id of visitadas)if(SALA[id].regiao===reg)riscadas.add(id)};
  if(reg==='vila'&&!folhas.has('vila')){pega();return conversa('Zé Cururu',['Ô, calango! Armadura de caixa de fósforo? Tá nos trinques.','Sou Zé Cururu, cordelista. Ando o sertão riscando na madeira cada lugar que ainda não esqueceram.','Tome a folha da Vila, essa é de graça. As outras eu vendo no lugar: ouviu viola e viu papel no chão, sou eu.','A folha só mostra o que eu já vi. O resto você anda e, quando deitar numa rede, risca você mesmo.',rumo()],'cururu',()=>msg('Folha da Vila na mão. {Aperte mapa} para abrir o mapa.',320))}
  if(folhas.size>=9)return conversa('Zé Cururu',[roda('fim','Nove folhas! Juntei tudo num folheto só, e botei você na capa.','“Calango de caixa e fogo\nfoi buscar o que deixou:\nperdeu cauda, criou outra,\ne o sertão se levantou.”',rumo())],'cururu');
  if(folhas.has(reg))return conversa('Zé Cururu',[reg==='vila'?roda('cururu',rumo(),'Dona Traça, na Rua do Meio, imprime meus folhetos. Se perder uma folha minha, ela tem cópia. Mais cara, claro.','Ande com ouvido. Onde tiver viola, tem mapa.','A cacimba ali do lado está tampada, e a tampa só abre por baixo. Quem chegar lá por dentro da terra ganha um atalho.'):'Já guardei a viola. A gente se vê no próximo canto do mundo.'],'cururu');
  const v={serra:'Subi esse lajedo com a viola nas costas. Quase desço rolando.',gruta:'Aqui minha voz volta dobrada. Canto um verso, e o eco corrige a rima.',furna:'Quem pintou essas paredes já fazia cordel antes de existir papel.',caatinga:'Foi por esta estrada que todo mundo foi embora. Vim contando pegada. Parei em trezentas.',acude:'Dizem que era o maior açude do mundo. Agora é a maior rachadura.',engenho:'Fale baixo. Aqui até a moenda tem ouvido.',brejo:'Enfim um lugar molhado! Se eu sumir, não me procure: estou de molho.',olho:'Chegou até aqui? Então esta folha eu não vendo. Dou. Ninguém nunca tinha me pedido.'}[reg];
  if(!preco){pega();return conversa('Zé Cururu',[v,'Risquei tremendo. Não repare no traço.'],'cururu',()=>msg(`Folha nova no mapa: ${R}.`,300))}
  pergunta('Zé Cururu',v+` Tenho a folha daqui: ${R}.`,[{t:'Comprar a folha',p:preco,off:p.money<preco,faz(){if(p.money<preco)return conversa('Zé Cururu',[`Está liso, é? Faltam ${preco-p.money}. Eu espero mais um pouco por aqui.`],'cururu');p.money-=preco;som('moeda');pega();conversa('Zé Cururu',['Negócio fechado. Boa caminhada, e não dobre no meio do verso.'],'cururu',()=>msg(`Folha nova no mapa: ${R}.`,300))}},{t:'Agora não'}],'cururu');
 },
 jabota(t){
  if(t.vez===2)return conversa('Vó Jabota',feitos.has('cantiga')?['Vim devagar, mas vim.','Aquilo lá dentro não é bicho. É tudo o que a gente largou, abraçado.','Você tem a cantiga. Quando ele abrir, não corte. Entre.']:['Vim devagar, mas vim.','Aquilo lá dentro não é bicho. É tudo o que a gente largou, abraçado.',`Quem corta saudade sem escutar, ela cresce de novo. Feito cauda. ${devolvidas.size?`Você já trouxe ${devolvidas.size} de volta.`:'Traga o povo de volta.'} Com ${BASTAM} em casa, a Vila canta. E eles escutam.`],'jabota');
  const novas=premios.filter(q=>q.tipo==='cauda'&&peguei.has(q.id)&&!devolvidas.has(q.id)),antes=devolvidas.size;
  if(!falou.jabota){falou.jabota=1;if(!novas.length)return conversa('Vó Jabota',['Eita. Então um voltou.','Sua irmã? Ficou, sim. Toda noite ela botava uma quartinha cheia na porta de casa, para quem voltasse. Eu dizia que não adiantava. Ainda bem que ela não me escuta.','Ela mora agora para os lados da Caatinga, no alto do Carrascal. Não fala com ninguém. Vá com jeito.','O resto do povo foi, e largou a cauda na estrada. Cauda largada não morre: fica se mexendo, chamando o dono. Se achar alguma, me traga.',rumo()],'jabota')}
  if(novas.length){
   for(const q of novas)devolvidas.add(q.id);som('caudinha');const n=devolvidas.size,l=[novas.length===1?'Uma cauda! Olhe como treme. Deixe eu ver…':`${novas.length} caudas! Venham cá, venham. Deixe eu ver…`,...novas.slice(0,3).map(q=>DONOS[q.id.slice(6)].conta)];if(novas.length>3)l.push(`E mais ${novas.length-3}: ${lista_(novas.slice(3).map(q=>DONOS[q.id.slice(6)].n))}.`);
   if(!antes)l.push('Cauda não cola de volta, meu filho. Mas cauda chama dono. Seu Barrica leva, e o dono vem atrás.','Deite numa rede. Quando acordar, ele já chegou.');else l.push(roda('leva',novas.length>1?'Seu Barrica já está esquentando o motor. Durma, que eles vêm.':'Seu Barrica já está esquentando o motor. Durma, que o dono vem.','Deixe comigo. Uma rede bem dormida, e tem gente na porta.'));
   const dar=TROCAS.filter(([k])=>k>antes&&k<=n),passa=()=>{const q=dar.shift();if(q)conversa('Vó Jabota',[q[1]],'jabota',()=>{q[2]();if(estado==='pega')depoisDoPremio=passa;else passa()})};
   if(!dar.length){const f=TROCAS.find(([k])=>k>n);l.push(f?`Já são ${n}. Quando chegar a ${f[0]}, tenho uma coisa para lhe dar.`:'Não falta mais ninguém. Pode dormir sossegado.')}
   return conversa('Vó Jabota',l,'jabota',passa)}
  conversa('Vó Jabota',[roda('jabota',rumo(),feitos.has('final2')?'Escutou? É a chuva no telhado. Eu tinha esquecido como era alto.':'Todo mundo pôs a culpa no sol. O sol é o mesmo desde que eu nasci. E olhe que eu nasci faz tempo.',rumo(),devolvidas.size?'Já reparou na Rua do Meio? Cada cauda velha em cima da sua porta. Parece fita de promessa.':'O Olho d’Água fica bem embaixo da Vila. Secou no mesmo dia em que a gente correu. Nunca achei que fosse coincidência.',vencidas.size>5?'Você apanha, foge, larga a cauda e volta para buscar. Sabe quantos fizeram isso antes? Nenhum.':'Calango foge. É da natureza. Voltar é que não é.')],'jabota');
 },
 traca(){
  const falta=()=>Object.keys(SAPO).filter(k=>!folhas.has(k)&&k!=='vila'&&k!=='olho'&&salas.some(r=>r.regiao===k&&visitadas.has(r.id))),
  itens=()=>[...falta().map(k=>({t:'Folha: '+REGIOES[k].nome,d:'Cópia da folha do Zé Cururu.',p:SAPO[k][2]*2+4,leva(){folhas.add(k);temMapa=true;for(const id of visitadas)if(SALA[id].regiao===k)riscadas.add(id)}})),
   ...[['rede','Carimbo de rede','Marca no mapa onde dá para deitar.',12],['gente','Carimbo de gente','Marca onde mora cada pessoa que você conheceu.',18],['ponto','Carimbo de sineta','Marca as paradas do caminhãozinho.',12],['chefe','Carimbo de fera','Marca os chefes que você já viu.',20],['cauda','Carimbo de cauda','Marca as salas riscadas em que ainda tem cauda perdida.',90]].filter(q=>!carimbos.has(q[0])).map(([k,t,d,p])=>({t,d,p,leva(){carimbos.add(k)}})),
   ...['sebo','bode'].map((k,i)=>[k,[95,160][i]]).filter(([k])=>!achados.has(k)).map(([k,p])=>({t:'Rótulo: '+ROTULOS[k].nome,d:ROTULOS[k].diz,p,leva(){ganha('rot-'+k)}}))];
  balcao('traca',vezDe('traca','Tipografia da Traça, às ordens. Imprimo cordel, mapa e rótulo. Papel, só não me peça para guardar: eu como.','Olhe à vontade. O que estiver roído, eu faço desconto. Mentira, não faço.'),itens,'Carimbado. Mais alguma coisa?','Vendi tudo! Vou ter de roer os móveis.');
 },
 bilro(){
  if(!falou.bilro){falou.bilro=1;return conversa('Dona Bilro',['Chegue mais perto, que eu enxergo oito de você e nenhum direito.','Essa sua armadura está pelada! Caixa de fósforo que se preza tem rótulo.','Tome este, que veio grudado na minha linha. Cada rótulo muda um jeito seu, e cada um ocupa espaço na caixa.'],'bilro',()=>ganha('rot-ima'))}
  if(vencidas.has('aranha')&&!feitos.has('tucum')){feitos.add('tucum');return conversa('Dona Bilro',['A caranguejeira da gruta? Com um “Bil” escrito na teia?','…É Tucum. Minha irmã. Ela tem medo de gente, e gente tem medo dela. Aí os dois se escondem.','Se ela parou de brigar, é porque já dá para escutar. Vou soltar um fio de renda por dentro da pedra. Ela puxa, e vem atrás.'],'bilro')}
  balcao('bilro',roda('bilro','Rótulo se troca deitado na rede, com calma. Se quiser mais espaço, eu forro a caixa por dentro.','Ponto por ponto se faz um sertão. Quer que eu forre mais um cantinho?',...(voltouAPe('tucum')?['Tucum ronca. Sete anos eu senti falta desse ronco.']:[])),()=>['bilro1','bilro2'].filter(k=>!feitos.has(k)).slice(0,1).map(k=>({t:'Forrar a caixa',d:'Mais um espaço para rótulo.',p:k==='bilro1'?70:170,leva(){feitos.add(k);ganha('espaco')}})),'Ficou um mimo.','Se eu forrar mais, você não cabe dentro.');
 },
 ferrugem(){
  const n=quantos('amolar'),k=p.afio,preco=[30,70,120,180][k];
  if(!falou.ferrugem)return conversa('Mestra Ferrugem',['Foi você que acalmou o boi? Até que enfim. Eu estava presa atrás do forno desde a seca.','Sou serra-pau. Corto, amolo e aponto. Esse seu palito está mais cego que morcego de dia.','Me traga pedra de amolar e uns tostões, que eu ponho fio nele.'],'ferrugem',()=>{falou.ferrugem=1;if(n>k)FALA.ferrugem()});
  if(k>=4)return conversa('Mestra Ferrugem',['Mais fino que isso, só vento. Não tenho mais o que lhe ensinar, palito.'],'ferrugem');
  if(n<=k)return conversa('Mestra Ferrugem',[roda('ferrugem',`Sem pedra não tem fio. Já usei ${k||'nenhuma'}. Procure em cemitério de pote, em galeria escura, em casa de abelha e atrás de porta trancada.`,'Pedra boa é a que ninguém quer carregar.')],'ferrugem');
  pergunta('Mestra Ferrugem',roda('ferrugem','Trouxe a pedra! Deixe eu ver esse palito.','Pedra boa, essa. Vamos ver faísca.'),[{t:'Amolar o palito',d:`Usa uma pedra. O golpe passa a doer ${[40,29,22,18][k]}% mais.`,p:preco,off:p.money<preco,faz(){if(p.money<preco)return conversa('Mestra Ferrugem',[`Fio fiado eu não faço. Faltam ${preco-p.money}.`],'ferrugem');p.money-=preco;som('amola');ganha('fio')}},{t:'Agora não'}],'ferrugem');
 },
 barrica(){
  // na primeira vez ele se apresenta e já abre a porta: ninguém precisa falar duas vezes para viajar
  if(!pontos.has('v1')){pontos.add('v1');return conversa('Seu Barrica',[...SOU_BARRICA,'Em toda região tem uma sineta enferrujada na beira do caminho. Conserte, toque, e eu apareço.'],'barrica',()=>{if(paradas('v1').length)viagem()})}
  viagem();
 },
 estopim(){
  if(!p.faisca)return conversa('Mestre Estopim',['Quem é? Não risque nada aqui dentro, pelo amor de Deus! É tudo pólvora!','Ah. Um calango vestido de fósforo. O destino tem cada piada…','Eu fazia o céu desta Vila toda noite de São João. Minha luz está fraca, mas a sua caixa está cheia. Abra a boca.'],'estopim',()=>ganha('faisca'));
  conversa('Mestre Estopim',[peguei.has('cauda-z2-0')&&!feitos.has('filha')?(feitos.add('filha'),'Você achou o paiol… Essa cauda é de Fagulha, minha menina. Achei um ovo de lagarto embaixo do lampião e choquei com a minha luz.'+(devolvidas.has('cauda-z2-0')?'':' Leve para Vó Jabota. Por favor.')):chegados.has('cauda-z2-0')&&!feitos.has('filha2')?(feitos.add('filha2'),'Ela voltou. Desse tamanho! Já sabe mais de pólvora do que eu. …Não conte a ela que eu disse isso.'):roda('estopim','Faísca se cospe parado, andando ou pulando. Só não se cospe com a caixa fria: bata em alguém primeiro.','Candeia apagada é porta fechada. Já reparou naquela da Feira?','Dizem que na Caatinga tem uma cabra que cospe para cima. Labareda, é o nome. Queria ter visto.')],'estopim');
 },
 tonho(t){
  const v=t.vez;feitos.add('tonho'+v);
  if(v===1)return conversa('Tonho Tatu',vezDe('tonho1',['Ai! Não me coma! …Ah, é calango. Calango come formiga, não é? Ufa.','Sou Tonho. Me escondi aqui no dia da Retirada e ainda não criei coragem de sair. Faz uns sete anos.','Lá fora ainda tem bicho? …Tem. Bem que eu ouvi.','Vá você na frente. Se eu não ouvir grito, vou atrás.'],['Estou indo. Já, já. Só vou contar até sete mil.']),'tonho');
  if(v===2)return conversa('Tonho Tatu',vezDe('tonho2',['Ô, é você! Eu saí! Andei três salas inteiras!','Aí apagou a luz e eu me enrolei. Rolei até aqui. Não sei onde é aqui.','Achei estes tostões rolando. Pegue. E faça barulho por onde passar, que eu sigo.'],['Pode ir. Estou logo atrás. Bem atrás.']),'tonho',()=>{if(!feitos.has('tt2')){feitos.add('tt2');dinheiro(25)}});
  if(v===3)return conversa('Tonho Tatu',vezDe('tonho3',['Você viu? Um escorpião me olhou feio e eu olhei feio de volta!','Depois corri. Mas olhei primeiro. Isso conta, não conta?','Estou procurando um canto para tomar conta. Coisa pequena. Um poço, um pote.'],['Se souber de um poço sem dono, me avise.']),'tonho',()=>{if(!feitos.has('tt3')){feitos.add('tt3');trapos++;msg('Tonho deu uma cauda de pano. Ela fica na bolsa.',300)}});
  conversa('Tonho Tatu',vezDe('tonho4',['Olhe quem toma conta da cacimba! Eu!','Descobri uma coisa, calango: o medo não passa. A gente é que passa por ele. Devagar, enrolado, mas passa.','Tome. Guardei para o dia em que eu tivesse coragem de dar alguma coisa.'],['Balde limpo, corda nova. Só falta a água. Mas cacimba vazia também precisa de alguém.']),'tonho',()=>{if(!feitos.has('tt4')){feitos.add('tt4');dinheiro(80)}});
 },
 bibi(t){
  if(t.vez===1)return conversa('Bibiana',['Eu conheço esse jeito de andar. Sete anos, e você me aparece vestido de caixa de fósforo.','Essa quartinha é minha. …Fique com ela. Estava cheia para alguém, não estava?','Eu desci para buscar água para você. Quando subi de volta, só tinha poeira.','Não me venha com abraço. Quer falar comigo? Suba até o meu pouso, no alto do Carrascal. E venha armado.'],'bibi',()=>{feitos.add('bibi')});
  if(t.vez===4)return conversa('Bibiana',vezDe('bibi4',['Choveu a noite toda, e eu botei a quartinha na porta assim mesmo. Costume.','…Vai que falta alguém.'],['Já jantou? Tem um lugar posto. Dois, agora.'],['Se for sair, volte. Se não voltar, eu vou buscar. Desta vez eu sei o caminho.']),'bibi')
  if(t.vez===2)return conversa('Bibiana',vezDe('bibi2',['Está bom! Está bom. …Você voltou mesmo.','Agora escute: não foi o sol. Eu fiquei, e eu vi. O Coronel Teiú trancou a nascente com três carrancas, para vender água de caneca.','Quando a água acabou, acabou também quem comprasse. Aí cada carranca foi parar num canto.','Uma ainda está com ele, no Açude. Outra a Fulozinha carregou para o Brejo. A última, Mestre Mamulengo ganhou na carta marcada, lá no Engenho.','Ache as três. O portão fica no fundo da gruta. Eu lhe espero lá.'],['As três carrancas: Açude, Brejo e Engenho. Quer que eu escreva na sua testa?']),'bibi');
  conversa('Bibiana',vezDe('bibi3',['Demorou.','Aí embaixo estão as caudas que o povo largou na estrada. A enxurrada trouxe todas. Deram um nó e seguram a água, com medo de ficar sozinhas de novo.','A mim elas não deixam entrar: eu não larguei ninguém. Você largou. É com você que elas querem falar.','Coma este umbu, e me dê aqui essa quartinha, que eu encho. Agora vá. E volte, desta vez.'],['Vá, e volte. Eu sei esperar. Tenho prática.']),'bibi',()=>{p.hp=p.max;p.q=maxQ();encheQuartinha()});
 },
 zeca(){conversa('Zeca Chocalho',vencidas.has('cobra')?vezDe('zeca2',['Ouvi o guizo calar… Ela está bem? Só dormindo? Ufa.','A gente tinha um trio, sabia? Eu no ganzá, um preá na zabumba e Dona Cascavel no guizo. Depois da seca, ninguém quis dançar.','Quando ela acordar, vou lá tocar para ela. Tome, é da nossa última festa.'],['Escute só: tchi, tchi-qui, tchi. Já estou ensaiando.']):vezDe('zeca',['Tchi, tchi-qui, tchi. Entre! Aqui só não pode sair do compasso.','Dona Cascavel era a melhor guizeira do sertão. Hoje, quando o chão treme no ritmo, é ela. Repare: onde treme, sai bote.'],['Onde o chão treme no ritmo, ela sai. Bata depois do bote, nunca antes.']),'zeca',()=>{if(vencidas.has('cobra')&&!feitos.has('zeca')){feitos.add('zeca');dinheiro(30)}})},
 pintora(){
  const n=Object.keys(matou).length+vencidas.size,PR=[[10,'dez',()=>dinheiro(40)],[20,'vinte',()=>dinheiro(80)],[30,'trinta',()=>ganha('espaco')],[42,'quarenta e dois',()=>dinheiro(200)]],q=PR.find(([k])=>n>=k&&!feitos.has('pinta'+k)),f=PR.find(([k])=>!feitos.has('pinta'+k));
  if(!falou.pintora){falou.pintora=1;return conversa('A Pintora',['Não se assuste. Eu sou mais velha que a parede.','Me pintaram para guardar os bichos deste mundo. Só que não posso sair daqui. Então me conte: o que você viu lá fora?','Cada bicho novo que você enfrentar, eu risco no seu caderno. Quando juntar bastante, volte.'],'pintora',()=>{if(q)FALA.pintora()})}
  if(q){feitos.add('pinta'+q[0]);return conversa('A Pintora',[`Mais de ${q[1]} bichos! A parede está ficando pequena. Guardei isto na tinta para você.`],'pintora',q[2])}
  conversa('A Pintora',[f?`Você já me contou ${n}. Com ${f[0]}, eu lhe dou outra coisa.`:'Está tudo aqui, na pedra. Se um dia esquecerem, alguém vai ver e lembrar.'],'pintora');
 },
 raposa(){balcao('raposa',vezDe('raposa','Psiu. Feche a porta. Aqui a mercadoria não tem nota nem passado.','Voltou? Então gostou. Fale baixo e pague adiantado.'),()=>[{t:'Cauda de pano',d:'Solte da bolsa: ela busca a sua cauda e os tostões, esteja onde estiver.',p:25,leva(){trapos++}},...(!carimbos.has('toca')?[{t:'Carimbo de toca',d:'Marca no mapa as salas escondidas das folhas que você tem.',p:120,leva(){carimbos.add('toca')}}]:[]),...(!feitos.has('garrafada')?[{t:'Garrafada',d:'Mais um palito de vida, para sempre. Não pergunte do que é feita.',p:240,leva(){feitos.add('garrafada');msg('Ruim que só.'+maisUm(),340)}}]:[])],'Você não me viu, eu não vi você. Mais alguma coisa?')},
 barqueiro(){const a=quebradas.has('comporta'),c=vencidas.has('coronel');conversa('Seu Remanso',c?vezDe('barq3',['Diz que o Coronel sentou no chão e chorou. Choro também é água, não é? Já é um começo.','Tome. Era para o dia em que eu pegasse o primeiro peixe. Resolvi que o peixe é você.'],['Já vi a linha mexer hoje. Era vento. Mas mexeu.']):a?vezDe('barq2',['Ouviu? A comporta chiou! Sete anos que eu não ouvia esse barulho.','A casa do Coronel fica depois da Casa de Bombas. Ele anda armado. Não ande em linha reta.'],['Não ande em linha reta. É o que eu digo aos peixes.']):vezDe('barq',['Psiu. Assim espanta os peixes.','Que peixes? Os que vêm quando a água voltar. Já estou com a linha dentro. Quem chega cedo pega o melhor lugar.','A comporta fica para a direita, passando a vazante. Dizem que emperrou. Eu digo que mandaram emperrar.'],['Paciência é a única isca que funciona no seco.']),'barqueiro',()=>{if(c&&!feitos.has('barq')){feitos.add('barq');dinheiro(60)}})},
 cagada(){conversa('Dona Cágada',peguei.has('carranca1')?['Então ele entregou. Teiú sempre foi mais pão-duro do que mau. Só que pão-duro, com a água dos outros, dá no mesmo.']:vezDe('cagada',['Entrou nadando? Faz tempo que ninguém entra nadando.','Eu vi o Coronel trancar a água. Três caras de pau, uma tranca só. Depois abriu uma torneira e botou preço na caneca.','O povo pagou enquanto teve com quê. Depois subiu no caminhão e botou a culpa no sol.'],['Carranca é para espantar coisa ruim da proa do barco. Ele botou para espantar gente com sede.']),'cagada')},
 alambiqueira(){
  if(leva==='mel'){leva='';return conversa('Dona Garapa',['Inteiro! Nem uma gota no chão! Você veio lá do Brejo a pé, com isso no colo?','Mel de uruçu é o que faltava para a garapa da Festa da Volta. Eu faço todo ano. Todo ano sobra.','Este ano, quem sabe. Tome.'],'alambiqueira',()=>{feitos.add('mel');ganha('lasca-mel')})}
  balcao('alambiqueira',vezDe('garapa','Entre, está quentinho! Dona Garapa, ao seu dispor. Se um dia passar na casa das uruçus, lá no Brejo, me traga um pote de mel. Mas olhe: pote de mel não gosta de pancada.','Garapa fresca? Levanta até defunto, com o perdão da palavra.'),()=>[{t:'Garapa quente',d:'Vida e quentura cheias, na hora.',p:6,leva(){p.hp=p.max;p.q=maxQ();som('cura')}}],'Está mais corado! Quer outra?');
 },
 urucu(){
  if(feitos.has('mel'))return conversa('Rainha Uruçu',['Ela gostou do mel? Claro que gostou. Volte quando o ipê abrir.'],'urucu');
  if(leva==='mel')return conversa('Rainha Uruçu',['Com jeitinho. Uma pancada, e o pote vira caco. O caminhãozinho também não serve: balança demais.'],'urucu');
  pergunta('Rainha Uruçu',vezDe('urucu','Pode chegar. Uruçu não tem ferrão, tem opinião. Dona Garapa, no Alambique do Engenho, vive me pedindo mel. Você leva? Se apanhar no caminho, o pote quebra.','Quebrou, foi? Mel tem. Pote também. Pressa é que não temos.'),[{t:'Levar o pote',d:'A pé, sem apanhar nenhuma vez, até o Alambique.',faz(){leva='mel';msg('Pote de mel no colo. Se ele apanhar, quebra.',340)}},{t:'Agora não'}],'urucu');
 },
 santa(){conversa('Beata Mariposa',vencidas.has('rasga')?vezDe('santa2',['Ela desceu do sótão, não foi? A coruja só rasga o pano de quem está com medo. Alguém tirou o medo dela.','Acendi uma vela para cada um que não voltou. Hoje, pela primeira vez, apaguei uma. Era a sua.'],['Uma vela a menos. Que coisa bonita.']):vezDe('santa',['Pise leve, que as velas estão rezando.','No sótão do sobrado mora uma coruja branca. Quando ela rasga o pano, o povo diz que é agouro.','Vá com Deus, e vá abaixado.'],['A do sótão tem asa branca. Quando ela some, olhe onde os olhos acendem.']),'santa')},
 curandeira(){p.hp=p.max;encheQuartinha();som('cura');conversa('Mãe Timbu',vezDe('timbu',['Sente. Você está com quebranto, olho gordo e espinho na sola.','Pronto, saiu tudo. Rezo com arruda, mas o que cura é alguém perguntar onde dói.','A menina do mato, a Fulozinha, roubou uma cara de pau do Coronel e não devolve. Se ouvir assobio perto, ela está longe. Se ouvir longe, segure a caixa.'],['Assobio perto, ela está longe. Assobio longe, ela está em cima de você. Pronto, está curado.','Beba água. Enchi a sua quartinha.']),'curandeira')}
};
let depoisDoPremio=null; // o que acontece quando ele termina de mostrar um prêmio que ganhou de alguém
function falaCom(t){perdeSonho();p.face=t.x>p.x?1:-1;t.olhou=1;feitos.add('viu-'+t.quem);FALA[t.quem](t)}
/* chefe em paz também conversa */
const DIZ_CHEFE={boi:['Mmmuu.','Ele encosta a testa em você. É morna, como barro saindo do forno.'],rei:['O Carcará-Rei ajeita uma pena e finge que não viu você. No chão, uma fita de romeiro, bem dobrada.'],cobra:['Dona Cascavel dorme batendo o guizo no compasso de um forró antigo.'],onca:['A onça está de volta à parede. Se olhar de lado, ela respira.'],tatu:['Zé Bolão está enrolado, roncando. A barriga vai e vem feito sanfona.'],aranha:['A caranguejeira tece devagar. Na teia dá para ler um nome pela metade: “Bil…”. As duas são irmãs.'],cabra:['Cabriola mastiga uma lata e olha para você com respeito. Ou com fome.'],coronel:['“Água de graça ninguém dá valor.” Ninguém responde. Ele também não acredita mais.'],boitata:['A lagoa está morna. Dois olhos piscam lá embaixo, sossegados.'],rasga:['A Rasga-Mortalha costura, com o bico, o pano que passou sete anos rasgando.'],mamu:['“Bis!”, pede Mestre Mamulengo, batendo palma sozinho com as mãos que lhe sobraram.'],fulo:['A Fulozinha trança o próprio cabelo e assobia. Perto. Então deve estar longe.'],perna:['A perna está encostada na parede, de meia. Bate o pé devagar, acompanhando uma orquestra que passou faz tempo.'],quibungo:['O Quibungo ronca pelas duas bocas. A das costas ainda solta fumaça, de vez em quando.']};
for(const[id,l]of Object.entries(DIZ_CHEFE)){const d=CHEFES[id];if(!d||id==='onca')continue;const x=d.repouso||{boi:18,rei:30,cobra:22}[id]||20;coisas.push({k:'manso',quem:id,...naFileira(SALA[d.sala],x),so:()=>emPaz(id),perto:()=>fera&&fera.id===id?fera.x+fera.w/2:null,faz(){perdeSonho();conversa(d.nome,l,'chefe-'+id)}})}
/* ---------- o caminhãozinho de Seu Barrica ---------- */
const PARADAS={v1:['Rua do Meio',46.6],a4:['Mirante da Promessa',19.6],g:['Boca da gruta',7.6],k1:['Estrada da Retirada',9],u1:['Chão Rachado',10],e1:['Canavial',9.4],b1:['Subida da Névoa',6.4],w1:['Portão das Carrancas',19.6]};
for(const[id,[,x]]of Object.entries(PARADAS))if(id!=='v1')coisas.push({k:'sineta',id,...naFileira(SALA[id],x),faz:tocaSineta});
const SOU_BARRICA=['Barrica, seu criado! Rola-bosta de profissão, motorista por vocação.','Este caminhãozinho era brinquedo de um menino que foi embora. Consertei roda por roda. Agora ele roda o sertão.'],paradas=aqui=>Object.keys(PARADAS).filter(k=>k!==aqui&&pontos.has(k));
/* a sineta funciona para qualquer um: quem ainda não conhece Seu Barrica conhece na hora em que toca */
function tocaSineta(t){
 perdeSonho();
 if(pontos.has(t.id))return viagem(t.id);
 const novo=!pontos.has('v1');
 pergunta('Sineta',novo?'Uma sineta presa de ferrugem. Na madeira, alguém riscou um caminhãozinho. Consertar?':'A sineta está presa de ferrugem. Consertar?',[{t:'Consertar',p:8,off:p.money<8,faz(){if(p.money<8)return msg('Faltam tostões para a graxa.');p.money-=8;pontos.add(t.id);som('sineta');faisca(t.x,t.y-26,16,['#ffd27a','#fff1c1'],2.2);if(!novo)return viagem(t.id);
  pontos.add('v1');feitos.add('viu-barrica');conversa('Seu Barrica',['Quem foi que tocou? Fazia sete anos que esta não batia!',...SOU_BARRICA,'Moro na Rua do Meio, na Vila de Barro. Suba, que daqui para lá é um pulo.'],'barrica',()=>viagem(t.id))}},{t:'Agora não'}],'sineta');
}
function viagem(aqui=cur.id){
 if(leva)return conversa('Seu Barrica',['Com esse pote no colo? Nem pensar. Na primeira pedra vira caco.'],'barrica');
 const l=paradas(aqui);
 if(!l.length)return conversa('Seu Barrica',['Suba, suba! Só que, por enquanto, não tenho aonde parar. Conserte uma sineta por aí, que eu lhe levo daqui para lá e de lá para cá.'],'barrica');
 pergunta('Seu Barrica',roda('barrica','Suba! Para onde vamos?','Cinto não tem, mas tem barbante. Para onde?','Segure o chapéu. Para onde?'),[...l.map(k=>({t:PARADAS[k][0],d:REGIOES[SALA[k].regiao].nome,faz(){vaiDeCarona(k)}})),{t:'Ficar aqui'}],'barrica');
}
/* a cauda de pano vai buscar a de verdade */
function usaTrapo(){if(!trapos||!cauda)return false;trapos--;p.money+=cauda.money;p.hasTail=true;msg(cauda.money?`A cauda de pano voltou arrastando a sua, com ${cauda.money} tostões.`:'A cauda de pano voltou arrastando a sua.',340);cauda=null;som('caudinha');return true}
/* apanhou com o pote no colo */
function quebraPote(){if(!leva)return;leva='';som('caco');faisca(p.x+5,p.y+10,18,['#e0a03a','#ffd27a','#8a4a22'],2.4);msg('O pote de mel quebrou. A Rainha Uruçu tem outro.',340)}
/* deitou na rede: risca no mapa as salas por onde passou, se tiver a folha da região */
function riscaMapa(){let n=0;for(const id of visitadas)if(!riscadas.has(id)&&folhas.has(SALA[id].regiao)){riscadas.add(id);n++}return n}
