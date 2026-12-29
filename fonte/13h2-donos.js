/* ---------- os donos das caudas perdidas. Só lagarto larga cauda, então só lagarto é dono: dezoito, de sete famílias.
   Vó Jabota reconhece a cauda, Seu Barrica vai buscar, o dono chega já com outra no lugar, e a velha fica pendurada em cima da porta ---------- */
const FAMILIAS={verde:['calango-verde','Listrada de verde: é de calango-verde.'],lagartixa:['lagartixa','Clarinha, de anel: é de lagartixa.'],briba:['briba','Marrom e grossa: é de briba.'],camaleao:['camaleão','Comprida desse jeito: é de camaleão.'],tejo:['tejo','Preta e branca: é de tejo.'],rubro:['rabo-vermelho','Vermelha: é de rabo-vermelho.'],vidro:['cobra-de-vidro','Parece cobra, mas é de cobra-de-vidro, que é lagarto sem perna.']};
/* q: quem é · f: família · n: nome · conta: o que Vó Jabota diz · mora: sala, x, e o piso · prego: onde a cauda velha fica pendurada (x do meio da porta, desvio, altura) · diz: na chegada, e depois */
const DONOS={
 'v8-0':{q:'zuza',f:'verde',n:'Zuza do Barro',conta:'Listrada de verde… É de Zuza do Barro, a mão mais ligeira da jazida. Fez metade dos potes desta Vila. A outra metade ele quebrou.',mora:['v1',14.9,17],prego:[17.1,-22,-45],
  diz:[['Olhe quem ficou de pé: a casa! Pote grande desse jeito, só eu sei levantar.','A cauda velha vai para cima da porta. Colar de volta não cola, e eu já criei outra, olhe. Igual à sua.'],['Barro bom é o que sabe esperar. Agora só falta água para amassar.']],chuva:'Tem água! Já amassei sete potes. Quebrei dois.'},
 'v4-0':{q:'bento',f:'briba',n:'Bento Fumo',conta:'Marrom e grossa: é de briba. De Bento Fumo, que escondeu o dinheiro no porão e esqueceu onde.',mora:['v2',16.7,20],prego:[19,-21,-51],
  diz:[['Achou meu porão? E o dinheiro, achou? …Não me diga. Se eu souber, esqueço de novo.','Dinheiro enterrado tem dono que não descansa. No Alambique do Engenho, quem dorme na rede sonha com uma botija de ouro.','Sonhou, levante e vá direto. Se parar para conversar com alguém, ela some.'],['Sonho com botija não se conta a ninguém. Nem a mim. Principalmente a mim.']],chuva:'Choveu no porão. Se o dinheiro estava lá, agora está nadando.'},
 'a4-0':{q:'damiao',f:'tejo',n:'Romeiro Damião',conta:'Preta e branca, pesada: é de tejo. Do romeiro Damião. Prometeu voltar todo ano. Não veio nenhum.',mora:['v2',37.1,20],prego:[37,-13,-51],
  diz:[['Sete promessas atrasadas. Vou pagar todas de uma vez, de joelho, quando o joelho deixar.','Uma delas era para quem me trouxesse de volta. Qual é, eu não digo. Dá azar.'],['Promessa não vence. Só junta poeira.']],chuva:'Paguei a última hoje, na chuva. Molhei até a vela.'},
 'n1-0':{q:'pipoca',f:'rubro',n:'Pipoca',conta:'Vermelhinha! É de rabo-vermelho, e ainda filhote. De Pipoca, que queria voar. Quase conseguiu.',mora:['v2',36.6,5],prego:[36.5,0,18],
  diz:[['Você subiu no ninho do Carcará? Subiu mesmo? E ele estava lá? Eu não ia ter medo.','Olhe minha pipa. Quando o vento ajudar, vou junto.'],['Hoje pulei de três degraus! Amanhã é de quatro.']],chuva:'Pipa molhada não sobe. Mas eu pulei de cinco!'},
 'g2-0':{q:'luzia',f:'lagartixa',n:'Luzia da Lamparina',conta:'Clarinha, de anel: é de lagartixa. De Luzia da Lamparina. Entrava no escuro só para provar que podia.',mora:['v1',30.6,17],prego:[33.2,-24,-45],
  diz:[['Sete anos em rua com poste. Que coisa sem graça. Escuro de verdade só tem aqui.','Se for ao Engenho, vai ver uma moça triste embaixo do lampião. Ela pede fogo.','Dê. Todo mundo nega, e é por isso que ela cresce.'],['A moça do lampião pediu fogo? Dê. Escuro com companhia nem é escuro.']],chuva:'Relâmpago! Escuro com relâmpago já é outra conversa.'},
 'g5-0':{q:'cosme',f:'vidro',n:'Cosme',conta:'Parece cobra, mas é lagarto: cobra-de-vidro, que anda sem perna. É de Cosme, irmão de Damiana. Um mergulhou, a outra esperou.',mora:['v2',8,16],prego:[10,-14,-50],
  diz:[j=>['Mergulhei para ver aonde o rio ia dar, e fui sair do outro lado da seca.',j?'Sete anos, e a primeira coisa que Damiana me disse foi: “Enxugue os pés.”':'Minha irmã Damiana ficou me esperando na beira do açude. Se achar a cauda dela, me avise.'],j=>[j?'Damiana faz de conta que está zangada. Eu faço de conta que não vi.':'Se achar a cauda de Damiana, me avise. Ela não é de reclamar. É de esperar.']],par:'damiana',chuva:'O rio voltou. Desta vez eu olho da beira.'},
 'p2-0':{q:'braulio',f:'briba',n:'Bráulio',conta:'De briba também. Esta é de Bráulio. Passou um verão inteiro brigando com o próprio eco. Perdeu.',mora:['v2',19,20],prego:[19,0,-51],
  diz:[['EI! …Ei. Ah, aqui não responde. Que paz.','No Engenho eu gritei, e quem respondeu tinha uma boca nas costas. Quibungo, é o nome.','Por fora ele é couro duro. Mas boca aberta é porta aberta: jogue uma bombinha lá dentro.'],['Quibungo se vence pela boca, e a boca fica nas costas. Bombinha nela.']],chuva:'Trovão gritou, e ninguém respondeu. Gostei dele.'},
 'q1-0':{q:'urucum',f:'camaleao',n:'Caboclo Urucum',conta:'Comprida desse jeito, só de camaleão. É do Caboclo Urucum. Pintou a casa de vermelho e foi embora no outro dia.',mora:['v2',29.7,20],prego:[32,-25,-34],
  diz:[['Gastei a tinta toda e não deu tempo de morar.','Agora eu pinto a rua inteira. Cada um que voltar ganha uma porta de cor.'],['Não encoste na parede. Está fresca desde a Retirada.']],chuva:'A chuva levou a tinta toda. Que bom. Começo de novo.'},
 'k1-0':{q:'rita',f:'briba',n:'Dona Rita',conta:'Eita, a de Dona Rita! Levou a panela e deixou o fogo aceso. Passou a estrada toda falando nisso.',mora:['v2',21.3,20],prego:[19,21,-51],
  diz:[['Meu fogo apagou? Ainda bem. Foram sete anos pensando naquele fogo.','Criei nove filhos com medo do Papa-Figo. E ele existe, viu? Anda no canavial do Engenho, de saco nas costas.','Mas ele procura menino que corre. Feche-se na caixa e não se mexa: para ele, é só uma caixinha no chão.'],['O velho do saco passou? Caixa fechada e quieto. Depois venha comer, que você está magro.']],chuva:'Fiz pirão para a rua inteira. Com essa chuva, ninguém vai embora.'},
 'k2-0':{q:'firmino',f:'verde',n:'Vaqueiro Firmino',conta:'De calango-verde também. É de Firmino, o vaqueiro. Entrou no carrascal atrás de uma cabra e saiu do outro lado do mundo.',mora:['v1',17.3,17],prego:[17.1,0,-51],
  diz:[['Achei a cabra, viu? Ela é que não quis me achar.','Vim na boleia de Seu Barrica e caí duas vezes. De cavalo eu só caí uma.'],['Cabra é feito saudade: quando você desiste de procurar, ela está atrás de você, mastigando.']],chuva:'A cabra voltou, molhada e sem vergonha.'},
 'u4-0':{q:'mocinha',f:'lagartixa',n:'Professora Mocinha',conta:'De lagartixa, e cheira a giz. É da Professora Mocinha, da vila que o açude engoliu. Salvou os livros e esqueceu os sapatos.',mora:['v1',33.1,17],prego:[33.2,0,-51],
  diz:[['Sete anos de falta! Você e eu. Vou ter de botar nós dois de castigo.','Enquanto ninguém achar telhado, a escola é aqui mesmo, na calçada.','Primeira lição: quem foi embora não perdeu a vez. Só o lugar na fila.'],['Lição de hoje: quartinha se escreve com Q, de quem ficou.']],chuva:'Hoje não tem aula. Hoje tem chuva, que ensina mais.'},
 'u5-0':{q:'damiana',f:'vidro',n:'Damiana',conta:'Outra cobra-de-vidro. É de Damiana, irmã de Cosme. Ficou esperando na beira até a água ir embora.',mora:['v2',11,16],prego:[10,15,-50],
  diz:[j=>[j?'Ele sumiu sete anos e voltou com fome. Irmão é isso. A sua que o diga.':'Cosme já subiu? Não? Então eu espero mais um pouco. Já sei como é.','Um conselho, de quem tem corpo comprido: corrente de ouro largada no chão do Engenho não é corrente. É cobra. Bata antes de pegar.'],['Ouro no chão do Engenho? Bata antes de pegar. De cobra eu entendo.']],par:'cosme',chuva:'O rio passa aqui na porta. Ele olha para a água, e eu olho para ele.'},
 'e3-0':{q:'severino',f:'verde',n:'Severino',conta:'Esta eu conheço pelo talho. É de Severino, lá do Engenho. A moenda levou só a cauda. Por sorte.',mora:['v1',19.7,17],prego:[17.1,22,-45],
  diz:[['Moenda é bicho que não dorme. Larguei a cauda nela e corri até onde tinha estrada.','Agora anda por lá uma perna cabeluda, sem dono. Só tem uma perna, só sabe pular.','Não corra dela. Quando ela pular, passe por baixo.'],['Perna Cabeluda pulou? Passe por baixo. Quem corre para trás leva o pisão.']],chuva:'Moenda molhada enferruja. Que enferruje.'},
 'e6-0':{q:'sinha',f:'lagartixa',n:'Sinhazinha Flor',conta:'Que cauda cheirosa. É de Sinhazinha Flor. Saiu do sobrado pela janela, de leque e tudo.',mora:['v1',35.6,17],prego:[33.2,24,-45],
  diz:[['Não me chame de sinhazinha. No sobrado eu tinha leque e não tinha chave.','Tem uma moça atrás do reboco, lá. Ela geme, e ninguém da casa tocava no assunto.','Se ouvir, siga o som. Onde ele é mais forte, a parede é oca.'],['No sobrado, siga o gemido. Parede que geme é parede oca.']],chuva:'Fechei o leque. Com um vento desses, para quê?'},
 'b4-0':{q:'lu',f:'camaleao',n:'Passarinheira Lu',conta:'Tem pena de passarinho grudada nela. É de Lu, a passarinheira. Abriu todas as gaiolas antes de ir.',mora:['v2',32,20],prego:[32,22,-34],
  diz:[['Eles voltaram antes de mim! Olhe ali no beiral. Nem me esperaram.','Só um eu nunca soltei, porque nunca prendi: a coruja do sótão, lá no Engenho.','Quando ouvir o pano rasgar, saia de baixo. É ela descendo.'],['Pano rasgou, saia de baixo. Passarinho cantou, pode ficar.']],chuva:'Passarinho molhado canta mais feio e mais feliz.'},
 'b8-0':{q:'novaga',f:'tejo',n:'Nô Vagalumeiro',conta:'Esta brilha um pouquinho no escuro, repare. É de Nô, um tejo que vendia luz em garrafa.',mora:['v2',39.4,20],prego:[37,14,-51],
  diz:[['Vendi muita luz na cidade. Lá ninguém olhava para ela.','Esta aqui eu não vendo. É da rua. Uma por noite, até dar para ler de madrugada.'],['Luz em garrafa não acaba. O que acaba é a garrafa.']],chuva:'Vaga-lume gosta de noite molhada. Hoje a rua acendeu sozinha.'},
 'z2-0':{q:'fagulha',f:'rubro',n:'Fagulha',conta:'Esta tem cheiro de pólvora… É da menina de Estopim. Ele achou um ovo de lagarto embaixo do lampião e chocou com a própria luz.',mora:['v3',18,12],prego:[18,0,-46],
  diz:[['Meu pai disse que você achou o paiol. E não explodiu nada? Que decepção.','Fui no caminhão olhando para trás. Dava para ver a luz dele até a última curva.'],['Chuvinha se segura assim: longe do olho e perto do coração.']],chuva:'Pólvora molhada não presta. Mas tem trovão, que é foguete de graça.'},
 'z10-0':{q:'volta',f:'rubro',n:'Volta',conta:'Que miudinha. É de um filhote que foi embora no colo, e ainda nem tinha nome.',mora:['s',17.2],prego:[19.1,0,-47],
  diz:[['Oi.','Vó Jabota me deu um nome. É Volta. Eu disse que isso é nome de estrada, e ela disse que é isso mesmo.'],['Vó disse que eu posso dormir na sua casa. Eu já estou dormindo.']],chuva:'O que é isso caindo? …É bom.'}
};
const lista_=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];
const DONO_DE={},chegados=new Set(),descem=[]; // quem Seu Barrica já trouxe, e quem ainda está descendo do caminhãozinho
const moraNaVila=d=>chegados.has('cauda-'+d.id),emCasa=d=>moraNaVila(d)&&!(cur.id==='v1'&&descem.some(q=>q.d===d));
for(const[id,d]of Object.entries(DONOS)){
 d.id=id;DONO_DE[d.q]=d;GENTE[d.q]=d.n;const[r,x,j]=d.mora,o=naFileira(SALA[r],x,j);d.x=o.x;d.y=o.y;d.sala=r;const[px,dx,dy]=d.prego;d.px=em(r,px*T).x+dx;d.py=o.y+dy;
 coisas.push({k:'npc',quem:d.q,vez:0,...o,so:()=>emCasa(d),faz:falaCom});
 // a primeira conversa, depois o conselho; quando chove, um de cada vez
 FALA[d.q]=()=>{const n=falou[d.q]||0,l=n&&feitos.has('final2')&&n%2?[d.chuva]:d.diz[n?1:0];falou[d.q]=n+1;conversa(d.n,typeof l==='function'?l(d.par&&moraNaVila(DONO_DE[d.par])):l,d.q)}
}
/* onde mora gente, bicho brabo não ronda na porta */
const temVizinho=b=>Object.values(DONOS).some(d=>d.sala===b.sala&&chegados.has('cauda-'+d.id)&&d.x>b.x+Math.min(0,b.a-b.x+cur.x*T)-3*T&&d.x<b.x+Math.max(0,b.b-b.x+cur.x*T)+3*T&&Math.abs(d.y-b.y)<3*T);
/* dormiu ou viajou: Seu Barrica teve tempo de ir e voltar. Devolve o recado, se veio alguém */
function trazDonos(){
 const ape=chegamAPe(),l=[...devolvidas].filter(k=>!chegados.has(k)&&DONOS[k.slice(6)]);if(!l.length)return ape;
 for(const k of l){chegados.add(k);descem.push({d:DONOS[k.slice(6)],t:0})}som('buzina');
 const n=l.map(k=>DONOS[k.slice(6)].n);return`Buzina na Rua do Meio! Seu Barrica trouxe ${n.length===1?n[0]:n.length===2?n.join(' e '):n.slice(0,2).join(', ')+` e mais ${n.length-2}`}.`+(ape&&' '+ape);
}
/* quem acabou de chegar salta do caminhãozinho e vai para casa aos pulinhos, com a cauda velha na mão. A cena espera ele passar na Rua do Meio; quem ele já viu em casa não chega de novo */
function andaDescida(){
 if(!descem.length)return;if(cur.id!=='v1'){const visto=descem.some(q=>q.x!==undefined);for(let i=descem.length;i--;)if(visto||descem[i].d.sala===cur.id)descem.splice(i,1);return}
 const base=cur.x*T,sai=base+45.6*T;
 for(const[i,q]of descem.entries()){
  q.px=q.x;q.py=q.y;
  if(q.x===undefined){if(q.t++<30+i*46)continue;q.px=q.x=sai;q.py=q.y=(cur.y+17)*T-34;q.u=0;q.x0=sai;q.y0=q.y;q.x1=sai-22;q.y1=chaoEm(q.x1,q.y);q.h=16;q.n=26;som('pulo')}
  q.t++;q.u++;const u=Math.min(1,q.u/q.n);q.x=mistura(q.x0,q.x1,u);q.y=mistura(q.y0,q.y1,u)-Math.sin(u*Math.PI)*q.h;q.dir=q.x1<q.x0?-1:1;
  if(u<1)continue;
  // chegou na porta, ou na subida dos Telhados, ou na ponta da rua
  const alvo=q.d.sala==='v1'?q.d.x:q.d.sala==='s'?base+10:base+27*T;
  if(q.some){q.fim=1;continue}
  if(Math.abs(q.x-alvo)<3){if(q.d.sala==='v1'){som('caudinha');faisca(q.d.px,q.d.py+6,16,['#ffe9a8','#ffc93c','#fff8e0'],1.8);q.fim=1}else{q.some=1;q.x0=q.x;q.y0=q.y;q.x1=q.x+(q.d.sala==='s'?-20:6);q.y1=q.d.sala==='s'?q.y:q.y-150;q.h=8;q.n=q.d.sala==='s'?14:34;q.u=0;som('pulo')}continue}
  const s=Math.sign(alvo-q.x);let L=Math.min(30,Math.abs(alvo-q.x)),y=chaoEm(q.x+s*L,q.y-20);for(const k of[46,62,80,100])if(Math.abs(y-q.y)>14){L=k;y=chaoEm(q.x+s*L,q.y-20)}
  q.x0=q.x;q.y0=q.y;q.x1=q.x+s*L;q.y1=Math.abs(y-q.y)<40?y:q.y;q.h=7+L*.16;q.n=Math.round(9+L*.22);q.u=0;if(Math.abs(p.x-q.x)<200)som('passo');
 }
 for(let i=descem.length;i--;)if(descem[i].fim)descem.splice(i,1);
}
/* partida guardada quando as caudas eram 64: a conta anda na mesma proporção, sem perder nem repetir presente.
   Cada degrau de presente antigo vira o degrau novo; no meio do caminho, conta o que já tinha */
const DEGRAUS=[[0,0],[5,2],[10,4],[15,6],[20,8],[25,9],[32,10],[40,12],[52,15],[64,18]],CAUDA_ANTIGA={'g5-1':'g5-0','u4-1':'u4-0','g5-0':'','u4-0':''};
const contaNova=n=>{const i=DEGRAUS.findIndex(([a],k)=>n>=a&&(k===DEGRAUS.length-1||n<DEGRAUS[k+1][0])),[a,b]=DEGRAUS[i],q=DEGRAUS[i+1];return q?b+Math.min(q[1]-b-1,Math.floor((n-a)/(q[0]-a)*(q[1]-b))):b};
function traduzCaudas(d){
 const so=l=>(Array.isArray(l)?l:[]).filter(k=>/^cauda-/.test(k)).map(k=>k.slice(6)),eh=k=>{const n=CAUDA_ANTIGA[k]??k;return DONOS[n]?n:''},todas=Object.keys(DONOS),arruma=(l,n)=>[...new Set([...l.map(eh).filter(Boolean),...todas])].slice(0,n);
 const dev=so(d.devolvidas),ach=so(d.peguei),nd=contaNova(dev.length),na=Math.max(nd,Math.min(18,Math.round(ach.length*18/64))),D=arruma(dev,nd),A=[...new Set([...D,...arruma(ach.filter(k=>!dev.includes(k)),na)])].slice(0,na),pref=l=>l.map(k=>'cauda-'+k);
 return{...d,peguei:[...(Array.isArray(d.peguei)?d.peguei:[]).filter(k=>!/^cauda-/.test(k)),...pref(A)],devolvidas:pref(D),chegados:pref(D)};
}
