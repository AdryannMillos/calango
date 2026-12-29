// abre a versão de teste do jogo e espera ficar pronta. salas: quais precisam estar pintadas (tudo = página inteira)
import {abre,FOTOS} from './nav.mjs';
import path from 'node:path';
export {FOTOS};
export async function jogo({w=1280,h=900,tudo=false,salas=[],antes='',arq=process.env.ARQ||'jogo.html',...o}={}){
 const n=await abre({w,h,...o});if(antes)await n.cmd('Page.addScriptToEvaluateOnNewDocument',{source:antes});
 await n.vai('file:///'+path.join(FOTOS,'..',arq).replace(/\\/g,'/'),200);
 for(let i=0;i<900;i++){if(await n.js("!document.getElementById('abre').hidden").catch(()=>0))break;await n.espera(100)}
 for(const q of salas)await n.js(`cena.${q}||apressa('${q}');1`);if(tudo)await n.js("mesaPede=true;preparaMesa();1");
 for(let i=0;i<900;i++){if(await n.js(tudo?"!!mesaFundo&&salas.every(r=>cena[r.id])":`${JSON.stringify(salas)}.every(s=>cena[s])`))break;await n.espera(60)}
 return n;
}
