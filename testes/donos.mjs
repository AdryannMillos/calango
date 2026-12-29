// as dezoito caudas e os donos, e quem volta a pé depois de um favor
import {novo,diz} from './jogador.mjs';
const T=16,fala=j=>{let l=[],n=0;while(j.estado==='fala'&&n++<30){if(j.conv)l.push(...(j.conv.i?[]:j.conv.linhas));j.anda(1);j.aperta('u')}for(let i=0;i<260&&j.estado==='pega';i++)j.anda(1);return l};
const fam={},j0=novo().comeca('s');
{const ids=Object.keys(j0.DONOS),caudas=j0.premios.filter(q=>q.tipo==='cauda');diz('dezoito caudas, cada uma com dono',ids.length===18&&caudas.length===18&&caudas.every(q=>j0.DONOS[q.id.slice(6)]),caudas.length+' caudas');
 for(const d of Object.values(j0.DONOS))fam[d.f]=(fam[d.f]||0)+1;diz('duas ou três de cada família de lagarto',Object.keys(fam).length===7&&Object.values(fam).every(n=>n>=2&&n<=3),JSON.stringify(fam));
 const ruim=[];for(const d of Object.values(j0.DONOS)){const r=j0.SALA[d.sala],x=d.x-r.x*T,y=d.y-r.y*T;if(!r||x<8||x>r.w*T-8||!d.conta||!d.diz||!d.chuva)ruim.push(d.q);const pe=novo().comeca(d.sala,x|0,y);pe.bichosFora=1;pe.anda(30);if(Math.abs(pe.Y()-y)>9)ruim.push(d.q+' pisa em '+pe.Y().toFixed(0)+' e não em '+y.toFixed(0))}diz('todo dono tem casa com chão embaixo',!ruim.length,ruim.join(', '));
 const perto=[],todos=[...Object.values(j0.DONOS),...Object.values(j0.A_PE)];for(const a of todos)for(const b of todos)if(a.q<b.q&&a.sala===b.sala&&Math.abs(a.y-b.y)<20&&Math.abs(a.x-b.x)<30)perto.push(a.q+' e '+b.q+' '+Math.abs(a.x-b.x).toFixed(0));diz('ninguém fica em cima de ninguém',!perto.length,perto.join(', '))}
// a volta inteira: acha, leva para Vó Jabota, dorme, e o dono está na porta
{const j=novo().comeca('s',229);j.bichosFora=1;j.peguei.add('quartinha');j.anda(2);j.aperta('u');fala(j);
 j.peguei.add('cauda-v8-0').add('cauda-g2-0').add('cauda-k2-0');j.anda(2);j.aperta('u');const l=fala(j);diz('Vó Jabota reconhece cada cauda e conta de quem é',l.filter(t=>/Zuza|Luzia|Firmino/.test(t)).length===3,l.length+' falas');
 diz('ela dá o presente das duas primeiras',j.devolvidas.size===3&&j.p.money>=40,j.p.money+' tostões');const r=j.redes[0];j.p.x=r.x-5;j.p.y=r.y-20;j.anda(4);j.aperta('u');diz('depois de dormir, Seu Barrica trouxe os três',j.chegados.size===3&&/Buzina/.test(j.diario.at(-1)),j.diario.at(-1));
 j.vai('v2',300,20*T);j.anda(5);j.vai('v1',30);j.bichosFora=1;const fora=j.descem.length;let n=0;for(;n<1500&&j.descem.length;n++)j.anda(1);diz('quem entra na rua vê os donos descendo do caminhãozinho',fora===3&&!j.descem.length&&n>200&&n<1400,(n/60).toFixed(0)+' s');
 for(const k of['v8-0','k2-0','g2-0']){const d=j.DONOS[k];j.vai(d.sala,Math.round(d.x-j.SALA[d.sala].x*T),d.y-j.SALA[d.sala].y*T);j.bichosFora=1;j.anda(3);j.aperta('u');const q=j.conv?.linhas?.[0]||'';fala(j);if(!d.diz[0].includes(q))diz('conversa com '+d.n,false,q)}
 j.vai('v1',30);diz('bicho brabo não ronda na porta de quem voltou',!j.bichos.some(b=>j.temVizinho(b)))}
// doze trazem a cantiga
{const j=novo().comeca('s',229);j.bichosFora=1;j.anda(2);j.aperta('u');fala(j);for(const k of Object.keys(j.DONOS).slice(0,12))j.peguei.add('cauda-'+k);for(let i=0;i<4;i++){j.anda(2);j.aperta('u');fala(j)}diz('com doze em casa vem a cantiga',j.feitos.has('cantiga')&&j.BASTAM===12,'trapos '+j.trapos);
 for(const k of Object.keys(j.DONOS))j.peguei.add('cauda-'+k);for(let i=0;i<4;i++){j.anda(2);j.aperta('u');fala(j)}diz('com as dezoito, o último presente',j.devolvidas.size===18&&j.achados.has('seteanos'))}
// quem volta a pé
{const vem=(q,prep)=>{const j=novo().comeca('s',300);j.peguei.add('quartinha');j.encheQuartinha();prep(j);const antes=j.voltouAPe(q);j.cur.id!=='s'&&j.vai('s',300);const r=j.redes[0];j.p.x=r.x-5;j.p.y=r.y-20;j.anda(4);j.aperta('u');const m=j.diario.findLast(t=>/a pé/.test(t))||j.diario.at(-1);j.anda(3,'r');const d=j.A_PE[q];j.vai(d.sala,Math.round(d.x-j.SALA[d.sala].x*T));j.bichosFora=1;j.anda(3);const t=j.perto();j.aperta('u');const l=fala(j);diz(`${d.n} volta a pé e conversa na Vila`,!antes&&j.voltouAPe(q)&&/a pé/.test(m)&&t?.quem===q&&(l.length>1||q==='zeca'),m);return j};
 vem('tonho',j=>j.feitos.add('tonho1').add('tonho2').add('tonho3').add('tonho4').add('tt4'));vem('zeca',j=>j.feitos.add('zeca'));
 const j=vem('naninha',j=>{j.vai('k4',267);j.anda(2);j.aperta('u');const a=fala(j).join(' '),n=j.bichos.filter(e=>e.vivo).length;for(const e of j.bichos.slice(0,3))e.vivo=false;j.anda(2);j.aperta('u');const b=fala(j).join(' ');for(const e of j.bichos)e.vivo=false;j.anda(2);j.aperta('u');const c=fala(j).join(' ');diz('Naninha pede para limpar a roça, conta quantos faltam e agradece',/Espante todos/.test(a)&&n===4&&/Falta um/.test(b)&&/Limpou/.test(c)&&j.p.money===30,n+' bichos')});
 j.p.goles=0;j.anda(3);j.aperta('u');fala(j);diz('e enche a quartinha',j.p.goles===3);
 const k=vem('tucum',j=>{j.vai('f',493);j.bichosFora=1;for(let i=0;i<2;i++){j.anda(2);j.aperta('u');fala(j)}j.vencidas.add('aranha');j.anda(2);j.aperta('u');const l=fala(j).join(' ');diz('Dona Bilro reconhece a irmã',/Tucum/.test(l)&&j.feitos.has('tucum'))});
 k.vai('g4',300);diz('a gruta da Caranguejeira fica vazia, sem luta',!k.fera&&!k.lutando()&&!k.porta);
 const f=novo().comeca('s',300);f.visitadas.add('v3');diz('o faro do tatu aponta o que ficou para trás',/Meu faro/.test(f.fareja()),f.fareja())}
process.exit(0);
