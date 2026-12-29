/* ---------- quem não larga cauda: tatu, grilo, formiga e aranha. Cada um está longe, precisa de um favor, e depois volta a pé para a Vila com o ofício dele ---------- */
const A_PE={
 tonho:{n:'Tonho Tatu',oficio:'toma conta do poço e fareja o que ficou enterrado',de:'c',pronto:()=>feitos.has('tt4'),mora:['s',4.9]},
 zeca:{n:'Zeca Chocalho',oficio:'puxa a música que pedirem',de:'g6',pronto:()=>feitos.has('zeca'),mora:['s',33]},
 naninha:{n:'Naninha Tanajura',oficio:'aguadeira, enche a quartinha',de:'k4',pronto:()=>feitos.has('naninha'),mora:['v1',24.8]},
 tucum:{n:'Dona Tucum',oficio:'faz cauda de pano',de:'g4',pronto:()=>feitos.has('tucum'),mora:['f',28.5]}
};
Object.assign(GENTE,{naninha:'Naninha Tanajura',tucum:'Dona Tucum'});
const voltouAPe=q=>feitos.has('pe-'+q);
for(const[q,d]of Object.entries(A_PE)){d.q=q;dela(q+'9',d.mora[0],d.mora[1],undefined,()=>voltouAPe(q));const c=coisas[coisas.length-1];d.sala=c.sala;d.x=c.x;d.y=c.y}
/* enquanto ele dorme ou viaja, quem já recebeu o favor pega a estrada. Ninguém some na frente dele */
function chegamAPe(){
 const l=Object.values(A_PE).filter(d=>!voltouAPe(d.q)&&d.pronto()&&cur.id!==d.de);for(const d of l)feitos.add('pe-'+d.q);
 return l.length?`${lista_(l.map(d=>d.n))} ${l.length>1?'chegaram':'chegou'} a pé na Vila.`:'';
}
/* tatu tem faro: diz uma sala por onde ele já passou e deixou coisa boa para trás */
function fareja(){
 const q=premios.find(q=>(q.tipo==='lasca'||q.tipo==='amolar')&&q.sala&&!q.so&&!peguei.has(q.id)&&visitadas.has(q.sala));
 return q?`Meu faro não erra: ficou uma ${q.tipo==='lasca'?'lasca de rapadura':'pedra de amolar'} para trás. O lugar é este: ${SALA[q.sala].nome}.`:'Por onde você já andou, não ficou nada enterrado. Ande mais, que eu farejo.';
}
let pedida=''; // a música que Zeca está puxando na Vila
const TOCA=[['serra','A da serra'],['gruta','A da gruta'],['furna','A da furna'],['caatinga','A da estrada'],['acude','A do açude'],['engenho','A do engenho'],['brejo','A do brejo']];
const NA_VILA={
 tonho(){
  if(feitos.has('final2')&&!feitos.has('tonho-chuva')){feitos.add('tonho-chuva');return conversa('Tonho Tatu',['O poço encheu! Eu olhei lá dentro, e tinha um tatu corajoso olhando de volta.'],'tonho')}
  conversa('Tonho Tatu',falou.tonho9++?[fareja()]:(falou.tonho9=1,['Subi! De cima, o buraco é só um buraco. Agora quem toma conta do poço sou eu, do lado de fora.','Tatu tem faro, sabia? O que ficou enterrado por onde você passou, eu sinto daqui.',fareja()]),'tonho');
 },
 zeca(){
  const l=TOCA.filter(([k])=>k!==pedida&&salas.some(r=>r.regiao===k&&visitadas.has(r.id)));
  pergunta('Zeca Chocalho',feitos.has('final2')&&falou.zeca9%2?'Chuva no telhado faz tchi-qui sozinha. Hoje eu só acompanho. Qual eu puxo?':falou.zeca9++?roda('zeca9b','Qual eu puxo?','Peça, que eu toco. Só não peça silêncio.'):(falou.zeca9=1,'Tchi, tchi-qui, tchi! O sapo puxa a viola, e eu seguro o compasso. Quer pedir uma? Eu toco de ouvido. E ouvido de grilo fica no joelho.'),
   [...l.map(([k,t])=>({t,faz(){pedida=k;msg('Zeca puxou a música. Ela toca na Vila até você pedir outra.',260)}})),...(pedida?[{t:'A da Vila mesmo',faz(){pedida='';msg('Zeca voltou para a música da Vila.',200)}}]:[]),{t:'Agora não'}],'zeca');
 },
 naninha(){
  const cheia=p.goles>=golesTodos(),n=falou.naninha9=(falou.naninha9||0)+1;if(!cheia){encheQuartinha();som('agua')}
  conversa('Naninha Tanajura',n===1?['Água fresca! De onde eu tiro, não pergunte. Formiga tem túnel.',`Me dê essa quartinha. ${cheia?'Já está cheia? Então volte quando secar. ':''}Para quem limpou minha roça, é de graça. Para o Coronel, nem pagando.`]
   :[feitos.has('final2')&&n%2?'Com essa chuva toda, sabe o que eu carrego agora? Nada. Que descanso bom.':cheia?'Está cheia. Beba primeiro, depois me procure.':n%2?'Pronto, cheia até a boca. Vá, e não derrame.':'Com a lata na cabeça eu não erro uma gota. Pronto, cheia.'],'naninha');
 },
 tucum(){
  if(!falou.tucum9){falou.tucum9=1;return conversa('Dona Tucum',['Sete anos tecendo o nome dela no escuro. Nunca passei de “Bil”. Faltava coragem para o resto.','Agora ela faz a renda, e eu faço cauda de pano. Cauda que volta sozinha para o dono é coisa para quem corre muito. Feito você.'],'tucum')}
  balcao('tucum',feitos.has('final2')?'Teia molhada brilha. Bilro diz que é a renda mais bonita que eu já fiz. Eu não fiz nada. Foi a chuva.':roda('tucum','Cauda de pano, trançada com oito pernas. Quer?','Não olhe para mim, olhe para a costura. …Pronto, pode olhar.'),()=>[{t:'Cauda de pano',d:'Solte da bolsa: ela busca a sua cauda e os tostões, esteja onde estiver.',p:25,leva(){trapos++}}],'Está bem costurada. Eu puxei os quatro cantos.');
 }
};
/* antes de voltar, Naninha está escondida na roça, com os brabos rondando */
function naninhaNaRoca(){
 const n=bichos.filter(e=>e.vivo&&!e.manso).length;
 if(feitos.has('naninha'))return conversa('Naninha Tanajura',['Vá indo. Eu só vou amarrar a rodilha.'],'naninha');
 if(n&&!falou.naninha){falou.naninha=1;return conversa('Naninha Tanajura',['Psiu! Abaixe, que eles enxergam. Sou Naninha Tanajura, aguadeira. Carregava água para três ruas, uma lata de cada vez.','Quando a água acabou, fiquei guardando a lata. Aí os brabos tomaram a roça, e eu fiquei guardando a mim.','Espante todos daqui, do primeiro ao último, e eu lhe devo uma.'],'naninha')}
 if(n)return conversa('Naninha Tanajura',[n===1?'Falta um. Eu conto daqui, com uma antena só.':`Ainda tem ${n} rondando. Eu conto daqui, com uma antena só.`],'naninha');
 feitos.add('naninha');conversa('Naninha Tanajura',['Limpou tudo? …Limpou. Até o urubu.','Tem gente na Vila, é? E ninguém carregando água. Então é para lá que eu vou. A pé, que lata em cima de caminhão derrama.','Tome. É pouco, mas é de lata cheia.'],'naninha',()=>dinheiro(30));
}
for(const q of Object.keys(A_PE)){const antes=FALA[q]||naninhaNaRoca;FALA[q]=t=>t.vez===9?NA_VILA[q](t):antes(t)}
