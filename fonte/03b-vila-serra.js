/* ===== as subáreas novas: Vila de Barro ===== */
sala('v1','vila','Rua do Meio',0,0,56,20,'dourada',[[0,17],[14,17],[20,16.7],[30,17],[44,17.1],[56,17]],
 'e:13,4 d:13,4 #0,0,2,13 #54,0,2,13 c:25,4 b:39,4 #37,17,2,3 #43,17,2,3 =39,19,2 =5,13,7 =14,10,6 =24,14,4 =29,11,4 =24,8,4 =29,5,4 =25,2,2 =33,13,4 =45,13,6 =46,9,4 =36,8,4',{
 ouro:'8,13 17,10 48,9 38,8',cofres:'52,17 3,17',bichos:'gal 34 30-37',
 placas:[[37.4,'Porão da rua, buraco abaixo. Tem bicho de dente lá embaixo.'],[23,'Telhados, para cima. O fogueteiro mora no fim deles.'],[51,'Feira de Barro, para a direita.']],
 deco:'casa 8 1|casa 17 2|casa 33 3|casa 47 1|varal 12 3|mural 28|caminhao 52'});
sala('v2','vila','Telhados',0,0,54,22,'dourada',[[0,20],[54,20]],
 'e:12,4 d:9,4 #0,0,2,12 #0,16,12,6 #12,18,3,4 #52,0,2,9 #45,13,9,9 #41,17,4,5 b:24,4 #22,20,2,2 #28,20,2,2 =24,21,2 =17,16,4 =30,17,4 =35,14,4 =39,10,3 =29,10,5 =22,12,4 =15,8,5 =8,11,4 Z33,19,3 =47,9,3 =34,5,5 c:43,4',{
 ouro:'17,8 32,10 37,5 10,11',caudas:'36,5',cofres:'3,16',bichos:'gal 7 3-11|mar 26,8|mar 41,7|gal 49 46-51',
 placas:[[5,'Casa do fogueteiro, para a esquerda. Bata antes de entrar, que lá tudo explode.'],[47,'Beco do Carnaval, para a direita. Segure os seus tostões.']],
 telhas:1,deco:'chamine 6|balao 27,5 0|balao 11,5 1|chamine 50|balao 44,4 3'});
sala('v3','vila','Casa do Fogueteiro',0,0,28,15,'forno',[[0,12],[28,12]],
 'd:8,4 e:8,4 #0,0,28,2 #0,2,2,6 #26,0,2,8 D7,8,1,4@alcova #7,2,1,6 =18,7,5 =15,9,3 =11,6,4 =3,8,2',{
 ouro:'20,7',lascas:'4,8',cofres:'4.5,12',npc:[['estopim',15]],deco:'fogos 20|prateleira 13,6|prateleira 20,7'});
sala('v4','vila','Porão da Rua',0,0,44,18,'forno',[[0,15],[44,15]],
 'c:8,4 #0,0,44,2 e:11,4 =8,2,2 =6,5,4 =11,8,4 =6,11,4 #18,12,6,3 =25,9,4 #30,11,4,4 #16,2,3,4 #28,2,4,4 d:11,4 B41,11,2,4@bau #41,2,3,9',{
 ouro:'20,12 27,9 32,11',caudas:'39,15',bichos:'rat 14 12-17|rat 27 24-29|rat 36 34-40|mor 22,5',
 placas:[[13,'Casa de farinha, para a esquerda.'],[37,'Parede rachada. Só chifre resolve.']],deco:'barril 3|barril 21,12|saco 23,12|barril 32,11|armario 27|saco 38'});
sala('v5','vila','Casa de Farinha',0,0,44,20,'forno',[[0,17],[44,17]],
 'd:13,4 #0,0,44,2 #41,2,3,11 b:5,4 #3,17,2,3 #9,17,2,3 =5,19,2 =13,14,4 =18,11,5 =25,8,5 =32,11,4 =11,8,4 =4,6,5 #20,2,3,4 =36,14,3',{
 rede:33,ouro:'20,11 6,6 27,8',cofres:'13,8 39,17',bichos:'sau 22 14-28|sau 15 12-20',npc:[['tonho1',38]],
 placas:[[12,'Cemitério de potes, buraco abaixo. Pise leve.']],deco:'farinha 24|rodete 17|saco 28|saco 29.6|barril 41|jirau 13'});
sala('v6','vila','Cemitério de Potes',0,0,42,22,'forno',[[0,19],[10,18.6],[20,19],[30,18.5],[42,19]],
 'c:4,4 #0,0,42,2 =4,2,2 =7,5,4 =3,8,4 =8,11,4 =3,14,4 #14,13,8,2 #14,2,3,7 =24,10,4 =29,7,4 #34,9,8,4 .36,10,3,2 a36,9,3,1@potes #26,15,5,4 =24,14,2',{
 ouro:'18,13 31,7 26,10',caudas:'37,9',tesouros:[['amolar1',37.5,12]],bichos:'tij 18,16|sau 24 20-26|tij 33,12|sau 12 6-14',
 recados:[[16,'Pote rachado','“Aqui descansa o pote de dona Zefa. Levou água sete anos e quebrou no dia em que não tinha mais água pra levar.”',13],[28.5,'Telha escrita','“Quem foi embora pediu desculpa pra casa. A casa não respondeu.”',15]],
 deco:'pilha 11|pilha 22|pote 17,13|pote 20,13|pilha 40,9|pote 5|pote 34'});
sala('v7','vila','Beco do Carnaval',0,0,44,18,'noite',[[0,15],[44,15]],
 'e:11,4 #0,0,2,11 #42,0,2,18 P9,11,1,4 P38,11,1,4 #8,0,3,11 #37,0,3,11 b:40,2 =14,11,4 =30,11,4',{
 chefe:'ursa',deco:'casa 16 2|casa 31 1|balao 14,6 0|balao 24,5 2|balao 33,6 1|barracao 24'});
sala('v8','vila','Jazida de Barro',0,0,48,24,'ocre',[[0,20],[12,20],[18,20.6],[30,20.6],[36,20],[48,20]],
 'e:16,4 #0,0,48,2 #0,2,2,14 d:5,4 #38,9,10,3 #44,2,4,3 #34,14,5,3 =12,17,4 =6,13,4 C17,14,3 C22,12,3 =27,10,5 =33,11,3 =14,8,4 #0,8,5,2 =8,6,3 #20,2,4,4 =30,17,3',{
 ouro:'23,12 29,10 16,8 2.5,8',caudas:'2,8',cofres:'46,9 36,14',bichos:'tij 14,10|tij 25,6|sau 24 18-32|sau 41 39-46',
 placas:[[42,'Grota seca, para a direita. Já é caatinga.',9],[5,'Barreiro velho. A laje fina se esfarela: pisou, pulou.']],deco:'andaime 9|pilha 44,9|balde 28|entulho 33'});

/* ===== Serra do Lajedo ===== */
sala('l1','serra','Estrada do Lajedo',0,0,60,18,'poente',[[0,16],[8,16],[14,15.4],[22,15.8],[30,15],[38,15.6],[46,15.2],[52,15],[60,15]],
 'e:12,4 d:11,4 #0,0,2,12 f0,5,2,4 #57,0,3,11 #18,13,4,3 #20,11,4,5 =26,12,4 =32,9,5 #38,12,3,4 =42,9,4 =24,7,4 =14,8,4 #0,0,9,5 #2,9,5,1 =10,11,3 =48,11,4',{
 ouro:'22,11 34,9 44,9',caudas:'4,9',cofres:'39.5,12',bichos:'moc 34 31-37|sau 28 24-31|esc 12 9-16',
 placas:[[55,'Vila de Barro, para a direita. Lajedo, para a esquerda.'],[50,'Mocó joga pedra. Bata na pedra na hora certa e ela volta.']],
 deco:'mandacaru 7 1|seca 25 1|seca 44 .8|pilhinha 41|cruz 15|moita 33|matacao 49 1'});
sala('l2','serra','Caldeirões',0,0,40,26,'poente',[[0,24],[10,24],[15,23.2],[17,23.2],[19,24],[22,24],[24,23.2],[26,23.2],[30,23.8],[40,24]],
 'd:4,4 #38,0,2,4 #30,8,10,3 #0,0,2,20 e:20,4 #26,8,4,2 =22,11,4 =16,9,4 #8,12,7,3 =3,10,4 =4,16,3 #2,6,4,1 =9,6,4 =18,16,4 #24,17,6,3 =32,20,4 =12,20,4 #34,14,6,2',{
 raso:'17,24,23.5',ouro:'11,12 4,6 26,17 37,14',caudas:'37.5,14',lascas:'3,6',cofres:'36,8',bichos:'moc 11 8-15|car 20,6|car 8,9|esc 30 24-37',
 placas:[[34,'Caldeirão é pia de pedra: quando chove, fica cheio. Faz sete anos.',8],[5,'Boca da gruta, para a esquerda.']],
 deco:'pilhinha 27,8|matacao 12 .8|coroa 9,12|coroa 35,8|seca 35 .7|coroa 25,17'});
sala('a1','serra','Trilha dos Mocós',0,0,54,20,'luar',[[0,17],[10,17],[18,16.4],[28,17],[40,16.6],[54,17]],
 'd:13,4 e:13,4 #0,0,2,13 #52,0,2,13 f52,6,2,4 #42,13,5,4 #36,10,4,7 =32,13,3 =28,10,4 ^26,16,4 #20,12,5,5 =14,13,4 =10,10,4 #2,7,6,2 =16,7,4 =22,5,5 c:22,4 =24,2,2 #44,6,8,2 =40,8,3 =48,10,3',{
 ouro:'24,5 48,6 28,13',caudas:'50,6',cofres:'4,7',bichos:'moc 45 42-47|moc 22 20-25|bol 8 4-13|moc 4 3-7',
 placas:[[49,'Santuário, para a direita.'],[12,'Brejo da Fulozinha, para a esquerda. Leve fumo e respeito.'],[30,'Pedra Furada, para cima. Siga as velas.',10]],
 velas:'29,10 25,5 16,7 24,2',deco:'pilhinha 38,10|matacao 33 1|seca 6 1|pilhinha 47,6|coroa 44,13'});
sala('a2','serra','Pedra Furada',0,0,40,32,'luar',[[0,30],[40,30]],
 'b:18,4 #16,30,2,2 #22,30,2,2 =18,31,2 e:12,4 #0,0,2,12 #0,16,9,3 d:5,4 #38,0,2,5 #31,9,9,3 #6,24,8,2 =2,27,3 =15,27,3 #26,22,8,8 =22,25,3 =19,20,4 =27,18,4 #12,12,5,9 #17,12,8,3 #25,12,3,3 =32,14,3 =9,20,2 =29,12,2 =10,9,4 =18,8,5 =25,6,4 #34,16,6,2 =34,27,2 =37,24,2',{
 vento:'21,15,3,5',ouro:'10,24 29,22 21,12 20,8 37,16',caudas:'3,30',lascas:'38,16',cofres:'14,12',bichos:'bod 30 26-33|moc 21 17-27|car 14,5|bol 4 2-14|car 30,4',
 placas:[[4,'Rodeio do tatu, para a esquerda.',16],[36,'Mirante da promessa, para a direita.',9]],velas:'17,27 20,20 28,18',
 deco:'matacao 8 .7|pilhinha 32,9|coroa 27,22|coroa 7,16'});
sala('a3','serra','Rodeio do Tatu',0,0,42,18,'luar',[[0,15],[42,15]],
 'd:11,4 #0,0,2,18 #40,0,2,11 #2,0,2,9 P34,11,1,4 #33,0,3,11 P3,11,1,4 #3,0,2,11 #10,12,3,3 #25,12,3,3',{chefe:'tatu',rede:38,deco:'cerca 14|cerca 21|cruz 37'});
sala('a4','serra','Mirante da Promessa',0,0,34,20,'aurora',[[0,17],[20,17],[26,16],[34,16]],
 'e:13,4 #0,0,2,13 #32,0,2,20 =8,14,4 =13,11,4 =18,8,5 #24,6,8,2 =4,8,3',{
 rede:16,ouro:'20,8 5,8',caudas:'30,6',recados:[[27,'Cruzeiro da promessa','“Meu Padim, eu fui embora chorando, com um menino em cada braço. Se um dia chover, eu volto pra pagar esta fita.”\nEmbaixo tem fita que não acaba mais.']],
 deco:'cruzeiro 27|pilhinha 22|coroa 6|seca 12 .8'});
sala('n1','serra','Fio do Vento',0,0,50,26,'aurora',[[0,24],[50,24]],
 'e:5,4 #0,0,2,5 #0,9,8,3 #48,0,2,26 =11,8,4 =24,7,4 =37,8,4 #42,11,6,3 C17,8,3 C31,8,3 #20,14,4,2 #33,15,4,2 =27,17,4 b:26,6 #24,24,2,2 #32,24,2,2 #0,18,6,2 =8,20,4 =14,17,4 #44,18,4,2 =39,20,3',{
 vento:'26,9,6,15 43.5,13.5,3,4.5',ouro:'26,7 45,11 2.5,18 35,15',caudas:'46,18',cofres:'3,24 45,24',bichos:'car 20,5|car 36,5|mar 16,12|mar 40,16',
 placas:[[4,'O vento segura quem pula. Quem não acredita vai a pé.',9]],deco:'pilhinha 6,9|cruz 45,11|coroa 22,14|coroa 35,15'});
