/* ===== Açude do Coronel ===== */
sala('u1','acude','Chão Rachado',0,0,60,18,'vazante',[[0,15],[20,15],[30,15.4],[42,15],[60,15]],
 'e:11,4 d:11,4 #0,0,2,11 #58,0,2,11 #10,12,4,3 =16,9,4 a24,14,5,1@rachado #22,14,2,4 #29,14,2,4 .24,15,5,2 #34,11,5,4 =41,8,4 C47,11,4 =52,8,4 =28,8,4 =20,5,4',{
 ouro2:'21,5', ouro:'18,9 30,8 43,8 54,8 26,16.9',cofres:'36,11',bichos:'esc 17 15-20|gar 43 40-47|mur 31,7|cag 52 49-56',
 placas:[[6,'Açude do Coronel Teiú. Água só com licença.'],[55,'Canoas encalhadas, para a direita.']],recados:[[32,'Régua do açude','A régua marca até onde a água ia. A última marca, bem rente ao chão, tem a data da Retirada.']],
 deco:'regua 32|barco 13 1|galho 27 1|taboa 45|cerca 5|taboa 50|caveira 39'});
sala('u2','acude','Canoas Encalhadas',0,0,50,24,'vazante',[[0,21],[50,21]],
 'e:17,4 d:17,4 #0,0,2,17 #48,0,2,17 #6,17,6,4 =13,14,5 #20,15,6,6 .20,20,1,1 .21,19,4,2 =27,12,5 =34,15,5 b:30,4 #28,21,2,3 #34,21,2,3 =30,23,2 =40,11,5 =33,8,4 =25,7,4 =17,9,4 =9,10,5 =3,7,4 =41,18,3',{
 rede:43,ouro:'11,10 27,7 35,8 42,11 15,14',cofres:'23,21 26.5,7 4,7',bichos:'gar 37 35-39|cag 16 12-19|mur 22,9|gar 9 6-12|per 45 38-47',npc:[['barqueiro',46]],
 placas:[[37,'Galeria da barragem, buraco abaixo. Escura.']],deco:'barco 9,17 1|barco 23,15 1.1|canoa 38|taboa 4|taboa 27|vara 14|barco 17 .8'});
sala('u3','acude','Vazante',0,0,54,20,'vazante',[[0,17],[54,17]],
 'e:13,4 d:13,4 #0,0,2,13 #52,0,2,13 #8,14,4,6 b:20,8 .12,17,20,3 #12,17,8,3 #28,17,4,3 =15,11,4 =21,14,3 =25,11,4 =31,13,3 #34,14,5,3 =41,11,4 =46,8,4 =9,8,4 =18,7,4 .40,17,8,2 #40,19,8,1',{
 agua:'20,17.4,8,3 40,17.4,8,1.6',ouro:'11,8 20,7 27,11 48,8 44,18',cofres:'36,14',bichos:'per 14 12-19|gar 36 34-39|pir 24 21-27|per 50 48-52|mur 40,8',
 placas:[[18,'Cidade afogada, aqui embaixo. Só desce quem boia.'],[50,'Comporta, para a direita.']],deco:'taboa 5|taboa 14|taboa 33|taboa 49|canoa 30|galho 10,14 .8'});
sala('u4','acude','Cidade Afogada',0,0,50,36,'azul',[[0,33],[50,33]],
 'c:20,8 #0,0,50,1 e:27,4 #0,0,2,27 #48,0,2,36 #0,31,6,5 #10,20,10,3 #10,23,2,10 #18,23,2,6 #30,16,10,3 #38,19,2,14 #30,19,2,9 =22,24,4 #24,29,4,4 =42,24,4 =2,14,7 #26,9,3,4 =12,14,4 =34,10,5 f0,10,2,4',{
 ouro2:'35,32', agua:'1,1,48,32',ouro:'14,30 34,30 24,24 44,24 6,14 36,10',caudas:'14,32.9',lascas:'45,33',cofres:'43,33',tesouros:[['rot-couro',36.5,16]],bichos:'pir 24 20-30|pir 34 32-37|pir 8 3-18|cag 26 24-28|pir 44 41-47|cag 15 12-17',
 placas:[[5,'Poço dos cágados, para a esquerda.',31]],recados:[[14.5,'Sino da igreja','O sino ainda está preso na torre. Quando a corrente passa, ele bate sozinho, uma vez, bem baixinho.',20],[34.5,'Porta com nome','“Família Preá. Não repare a bagunça, voltamos logo.”',33]],
 deco:'igreja 15,20|casinha 34.5,16|casinha 44|casinha 24|taboa 8|taboa 29'});
sala('u5','acude','Comporta',0,0,30,38,'barragem',[[0,35],[30,35]],
 'e:7,4 #0,0,30,2 #0,11,7,3 e:31,4 #0,14,2,17 #0,2,2,5 c:14,4 =14,2,2 =9,8,3 =17,5,4 =12,11,4 #20,10,8,3 =15,15,4 #2,18,8,3 =12,20,4 #18,22,10,3 =12,25,4 #2,27,7,2 =11,30,4 =18,28,4 #28,2,2,33 #7,2,1,5 K7,7,1,4@comporta',{
 alavs:[[10.5,'comporta',8]],agua:'2,31.5,26,4',balsa:'16,34,16,24,2,420',ouro:'23,10 5,18 24,22 4,27 24,34',caudas:'26,10',lascas:'3,18',cofres:'26,22',bichos:'per 23 20-27|pir 15 5-25|mor 10,3|per 22 19-27|mor 24,13',
 placas:[[5,'A comporta só abre por dentro. Dê a volta pela galeria.',11],[16.5,'Casa de bombas, lá em cima.',15],[6,'Galeria, para a esquerda.']],deco:'valvula 25,10|valvula 22,22|cano 27,22'});
sala('u6','acude','Casa de Bombas',0,0,36,18,'barragem',[[0,15],[36,15]],
 'b:5,4 #0,0,36,2 #3,15,2,3 #9,15,2,3 =5,17,2 d:11,4 #34,2,2,9 #0,2,2,13 =12,11,3 =17,8,4 =23,11,3 =28,8,4 =8,7,3',{
 pilao:'15.5,2,15,2,210 21.5,2,15,2,210,.5',rede:31.5,ouro:'19,8 30,8 9,7',cofres:'13,11',bichos:'cag 26 24-30|mor 14,4',
 placas:[[11,'Casa de bombas. A máquina ainda bate: espere ela subir.']],deco:'bomba 19|bomba 26|valvula 33'});
sala('u7','acude','Sede do Coronel',0,0,46,22,'casarao',[[0,19],[46,19]],
 'e:15,4 #0,0,46,2 #0,2,2,13 #44,2,2,17 P8,2,1,17 P40,2,1,17 #7,2,1,11 =15,14,4 =30,14,4 =22,11,4',{chefe:'coronel',deco:'lustre 16,2|lustre 32,2|armario 12|armario 36|retrato 24,10|cortina 8.6,2 1|cortina 39.4,2 -1'});
sala('u8','acude','Galeria da Barragem',0,0,52,18,'barragem',[[0,15],[52,15]],
 'e:11,4 d:11,4 #0,0,52,2 #0,2,2,9 #50,2,2,9 c:22,4 =22,2,2 =18,5,4 =24,8,4 =18,11,4 b:37,4 #35,15,2,3 #41,15,2,3 =37,17,2 #10,11,4,4 =30,11,4 #43,11,4,4 =5,8,4 a44,11,2,1@cano .44,12,2,2',{
 escuro:1,pilao:'8,2,15,2,240 28,2,15,2,240,.4 31.8,2,15,2,240,.7',ouro:'7,8 26,8 30.8,11',cofres:'12,11 49,15 6,8',tesouros:[['amolar2',45,14]],bichos:'rat 16 14-21|mor 14,4|rat 30 28-34|per 47 44-49',
 placas:[[4,'Cupinzeiros, para a esquerda.'],[20.4,'Canoas, lá em cima.'],[36,'Lagoa, buraco abaixo. Não siga luz azul.']],deco:'cano 14|valvula 46'});
sala('u9','acude','Poço dos Cágados',0,0,30,20,'azul',[[0,17],[30,17]],
 'd:13,4 #0,0,30,2 #28,2,2,11 #0,2,2,15 #20,17,10,3 =22,13,3 #2,13,5,4 =9,9,4 =15,7,4 =21,9,4',{
 agua:'7,14.5,13,3 28.5,13,1.5,4',rede:25,ouro:'11,9 17,7',cofres:'3,13',npc:[['cagada',23]],bichos:'',deco:'taboa 27|cogumelo 5,13'});
sala('u10','acude','Lagoa do Boitatá',0,0,50,24,'noite',[[0,21],[50,21]],
 'c:3,4 #0,0,2,24 =3,2,2 =6,5,3 =3,8,3 =6,11,3 =3,14,3 =6,17,3 P12,1,1,20 P46,1,1,20 #47,0,3,24 =18,17,4 =37,17,4 =27,14,5',{chefe:'boitata',rede:9.7,deco:'taboa 16|taboa 24|taboa 34|taboa 43|galho 29 1.2'});

/* ===== Engenho Mal-Assombrado ===== */
sala('e1','engenho','Canavial',0,0,62,20,'noite',[[0,17],[18,17],[28,16.6],[44,17],[62,17]],
 'e:13,4 d:13,4 #0,0,2,13 #60,0,2,13 =7,13,4 =13,10,4 #20,13,4,4 =26,11,4 =32,8,4 =38,11,4 #44,12,5,5 .48,16,1,1 .45,15,3,2 =51,9,4 =45,6,4 =25,5,4 =55,13,3 =50,14,2 =42,14,2',{
 ouro2:'26,5', ouro:'15,10 34,8 53,9 47,6',cofres:'46.5,17',bichos:'vis 16,11|rat 30 25-37|vis 40,8|cab 34,5|rat 55 50-58',
 placas:[[5,'Canavial do Engenho. Se o chão tremer sem trovoada, não corra. Pare, segure {baixo} e feche-se na caixa.'],[57,'Bagaceira, para a direita.']],recados:[[15,'Folha pregada na cana',['“Assombração mora na boca de quem conta. De noite, na calçada, tinha uma para cada criança.','O povo foi embora, e as histórias ficaram sem contador. Sem quem conte, elas saíram andando.','Cada uma tem uma regra. Quem sabe a regra, passa.”'],17]],
 deco:'canavial 10|canavial 27|canavial 35|canavial 56|espantalho 18|canavial 50'});
sala('e2','engenho','Bagaceira',0,0,42,22,'noite',[[0,19],[42,19]],
 'e:15,4 d:15,4 #0,0,2,15 #40,0,2,15 c:18,4 =20,2,2 =21,5,3 =26,7,3 =23,10,3 =26,13,2 =23,16,3 #28,15,6,4 .33,18,1,1 .29,17,4,2 =32,11,4 =35,8,4 #6,16,5,3 =8,12,4 =4,9,3',{
 ouro2:'5,9', rede:35.5,ouro:'10,12 34,11 37,8 30,15',cofres:'30.5,19',bichos:'rat 31,15 28-34|cab 31,6|vis 30,8|rat 8,16 6-10',npc:[['cururu',26.4]],
 placas:[[11.6,'Bagaceira. Aqui se jogava o que sobrava da cana, e o que sobrava da gente.'],[29.6,'Sobrado, lá em cima. Moenda, para a direita.',15]],velas:'27,13 24.6,10 27,7 22.6,5',deco:'barril 31.6,15|barril 7,16|canavial 4|galho 38 1'});
sala('e3','engenho','Moenda',0,0,46,30,'casarao',[[0,27],[46,27]],
 'e:23,4 #0,0,46,2 #0,2,2,21 d:9,4 #44,2,2,7 #38,13,8,3 #44,16,2,11 =6,23,3 =10,20,4 =16,17,4 =10,14,4 =16,11,4 #22,8,6,3 =31,10,4 =33,16,4 =36,20,4 =30,23,4 =4,10,4 =3,6,4 P2,23,1,4 P43,9,1,4',{
 pilao:'13.2,2,20,2,200 19.8,2,17,2,200,.5 28.6,2,27,2,180 35,2,16,2,220,.3',balsa:'23,26,23,12.5,4,460',ouro:'12,14 24,8 38,20 5,6 41,27',lascas:'21,27',chefe:'perna',caudas:'4,6',cofres:'25.5,8',bichos:'mam 20 15-26|mam 24 22-27|rat 36 32-42|cab 8,8',
 placas:[[4,'Moenda. Quem não presta atenção vira bagaço.'],[41,'Casa das caldeiras, para a direita.',13]],deco:'moenda 9|moenda 34|roda 25,17 34|roda 31,13 22|barril 39,13'});
sala('e4','engenho','Casa das Caldeiras',0,0,46,26,'forno',[[0,23],[46,23]],
 'e:9,4 #0,0,46,2 #0,13,8,4 #0,2,2,7 =10,12,4 #16,14,6,3 =24,12,4 #30,14,6,3 =38,11,4 =41,8,3 =11,18,4 =25,19,4 =37,18,4 b:40,4 #38,23,2,3 #44,2,2,24 =40,25,2 #0,17,2,6 =4,20,4 =18,8,4 =30,8,4',{
 fogo:'19,14,190,0,5 33,14,190,.5,5 13,23,170,.2,4 30,23,170,.6,4 22,23,170,.9,4',ouro:'20,8 32,8 42,8 13,18 6,20',cofres:'35,14 5,20 31,8',tesouros:[['rot-fole',42.5,8]],bichos:'mam 20 16-22|cab 27,8|mam 33 30-36|rat 18 14-28',
 placas:[[5,'Casa das caldeiras. O fogo respira: entre no meio da respiração.',13],[36,'Casa de purgar, buraco abaixo.']],deco:'tacho 9|tacho 17|tacho 26|tacho 34|barril 6,13|forma 3,13'});
sala('e5','engenho','Casa de Purgar',0,0,42,20,'casarao',[[0,17],[42,17]],
 'c:34,4 #0,0,42,2 =36,2,2 =32,5,4 =36,8,4 =31,11,4 =36,14,3 e:13,4 #0,2,2,11 #40,2,2,15 #24,12,5,5 =18,9,4 =12,12,4 =7,9,4 =12,6,4 #20,2,3,4 =21,14,2',{
 escuro:1,ouro:'14,6 20,9 9,9 27,12',cofres:'28,12',bichos:'vis 28,8|rat 12 8-16|cor 20.4|cab 15,3|vis 10,13',
 placas:[[5,'Alambique, para a esquerda.']],deco:'forma 9|forma 14|forma 20|forma 33|barril 26,12|forma 38'});
sala('e6','engenho','Sobrado Mal-Assombrado',0,0,48,36,'casarao',[[0,33],[48,33]],
 'b:22,4 #20,33,2,3 #26,33,2,3 =22,35,2 #0,0,48,2 e:29,4 #0,2,2,27 d:17,4 #46,2,2,15 #46,21,2,12 #36,21,12,2 #36,2,7,11 #41,13,5,4 =29,30,4 =33,27,4 =29,24,4 #2,24,9,2 =12,28,4 =13,21,4 =18,18,4 =24,21,4 #2,14,8,2 =11,15,3 =16,12,4 =22,9,4 =28,12,4 =30,18,4 c:29,4 =31,2,2 =27,5,4 =9,7,4 =12,10,3 D46,29,2,4@quarto',{
 ouro2:'39,33', rede:32,ouro:'5,24 5,14 11,7 26,21 40,21',caudas:'3,14',cofres:'8,24 44,33',tesouros:[['rot-fumaca',6,14]],bichos:'vis 16,16|vis 26,15|mam 20 13-27|cab 34,14|rat 36 30-39|cor 41.5|cor 7.6,24',
 placas:[[5,'Capelinha, para a esquerda.'],[37.6,'Teatro de mamulengo, para a direita.',21],[28.8,'Sótão, lá em cima. É de lá que vem o grito.']],recados:[[34.4,'Bilhete preso na porta','“Corrente de ouro no chão desta casa não é corrente. Bata antes de pegar. Depois não diga que não avisei.”'],[13.7,'Livro de contas','“Devo ao Coronel: três anos de água. Devo ao Mestre do teatro: uma carranca, perdida na aposta. Devo à minha mãe: uma visita.”']],
 velas:'31,30 35,27 31,24 26,21 20,18 18,12 24,9 29,5',deco:'armario 4,24|armario 7|lustre 14,2|lustre 24,2|retrato 6,19|retrato 16,26|retrato 42,26|cortina 45,23 -1'});
sala('e7','engenho','Sótão da Rasga-Mortalha',0,0,40,18,'casarao',[[0,15],[40,15]],
 'b:3,4 #0,0,40,2 #1,15,2,3 #7,15,2,3 =3,17,2 #0,2,2,13 #38,2,2,13 P10,2,1,13 P36,2,1,13 #9,2,1,9 #37,2,1,9 =15,11,4 =27,11,4',{chefe:'rasga',deco:'armario 13|armario 33|lustre 23,2|teia 16,5|teia 31,5'});
sala('e8','engenho','Teatro de Mamulengo',0,0,46,22,'casarao',[[0,19],[46,19]],
 'e:15,4 #0,0,46,2 #0,2,2,13 #44,2,2,17 P8,2,1,17 P41,2,1,17 #7,2,1,11',{chefe:'mamu',rede:4,deco:'cortina 8.6,2 1|cortina 40.4,2 -1|mamulengo 14,2|mamulengo 18,2|mamulengo 32,2|mamulengo 36,2|lustre 25,2'});
sala('e9','engenho','Alambique',0,0,34,18,'casarao',[[0,15],[34,15]],
 'd:11,4 #0,0,34,2 #32,2,2,9 #0,2,2,13 =8,11,4 =13,8,4 =20,11,4 =25,8,4',{rede:27,ouro:'15,8 27,8',cofres:'9.5,11 3.5,15',npc:[['alambiqueira',18]],deco:'alambique 13|barril 5|barril 7|barril 22,11|alambique 23'});
sala('e10','engenho','Capelinha',0,0,26,18,'casarao',[[0,15],[26,15]],
 'd:11,4 e:11,4 #0,0,26,2 #24,2,2,9 #0,2,2,9 =8,11,3 =14,8,4 =7,5,4',{cofres:'8,5',ouro:'16,8',placas:[[2.9,'Quintal dos fogos, para a esquerda. Ninguém volta para apagar.']],npc:[['santa',6]],recados:[[11.5,'Ex-votos','Mãozinhas, pezinhos e caudinhas de cera, todas penduradas. Cada uma, uma promessa de quem voltaria.']],velas:'8,15 4,15 16,8 9,5',deco:'lustre 12,2|retrato 18,12'});
/* atrás da Capelinha ficou guardada a caixa de fogos da festa que não teve. É lá que o Quibungo faz o serviço dele */
sala('e12','engenho','Quintal dos Fogos',0,0,48,22,'noite',[[0,19],[48,19]],
 'd:15,4 #46,0,2,15 #0,0,3,22 P38,15,1,4 #37,0,3,15 =9,16,4 =27,16,4 =17,13,5',{chefe:'quibungo',
 placas:[[43.4,'Fogos da festa. Não acenda dentro de casa.']],deco:'cruz 5.6|galho 8 1|cerca 13|cerca 31|canavial 34|barril 42|barril 41|vela 7|vela 24'});
