// Cahier à imprimer : mots fréquents à décoder (syllabes en couleur) puis à écrire (tracer, puis écrire de mémoire).
// Utilisation : node ops/printables/mots-frequents.mjs nadon|giasson sortie.html   (puis imprimer en PDF depuis le navigateur).
import {syllabify} from '../../src/syllables.js';
import {nadonWords,giassonWords} from '../../src/word-challenge.js';
import {writeFileSync} from 'node:fs';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const LISTS={
 nadon:{title:'Mes mots fréquents',sub:'1re année · liste de Nadon',source:'Source : Y. Nadon, « Lire et écrire en première année et pour le reste de sa vie », p. 137 (mots utiles à tout lecteur de première année du cycle 2).',words:nadonWords},
 giasson:{title:'Mes mots les plus fréquents',sub:'Liste de Giasson',source:'Source : J. Giasson, « La lecture de la théorie à la pratique », p. 172 (mots qui composent environ 50 % des textes en français).',words:giassonWords}
};
const byLength=l=>[...l].sort((a,b)=>a.length-b.length||a.localeCompare(b,'fr'));
export const syllableHtml=w=>{const s=syllabify(w);const ok=s.length>1&&s.join('')===w;const parts=ok?s:[w];return parts.map((p,i)=>`<span class="s s${i%2}">${esc(p)}</span>`).join('');};
const PER_PAGE=6;
export function frequentWordsHtml({title,sub,source,words}){
 const list=byLength(words),pages=[];for(let i=0;i<list.length;i+=PER_PAGE)pages.push(list.slice(i,i+PER_PAGE));
 const row=w=>`<div class="row"><div class="w"><div class="big">${syllableHtml(w)}</div><div class="hint">${(syllabify(w).length>1&&syllabify(w).join('')===w)?syllabify(w).length+' syllabes':'1 syllabe'} · ${[...w].length} lettres</div></div>
 <div class="read"><b>Je lis</b><div class="dots"><i></i><i></i><i></i></div></div>
 <div class="write"><b>J’écris</b><div class="line trace">${esc(w)}</div><div class="line"></div></div></div>`;
 const intro=`<section class="page intro"><h1>${esc(title)}</h1><h2>${esc(sub)}</h2><p class="name">Mon prénom : <span></span></p>
 <h3>Comment apprendre un mot ? (4 étapes)</h3>
 <ol class="steps"><li><b>1. Je regarde.</b> Je lis le mot avec mon doigt, une syllabe à la fois : <span class="ex"><span class="s s0">ma</span><span class="s s1">man</span></span></li>
 <li><b>2. Je dis.</b> Je lis le mot en entier, trois fois (je colorie un rond à chaque fois).</li>
 <li><b>3. Je trace.</b> Je repasse sur le mot gris, en disant les lettres.</li>
 <li><b>4. J’écris.</b> Je cache le modèle avec ma main ou une feuille, puis j’écris le mot de mémoire. Je compare, je corrige si besoin.</li></ol>
 <h3>Un exemple</h3><div class="example">${row('maman')}</div>
 <p class="tip">💡 Six mots par page : un petit groupe chaque jour, c’est mieux que tout d’un coup. Quand un mot est facile, je le coche dans « Mon suivi » à la dernière page.</p>
 <p class="src">${esc(source)}</p></section>`;
 const body=pages.map((ws,i)=>`<section class="page"><div class="head"><span>${esc(title)}</span><span>Page ${i+1} / ${pages.length}</span><span>⭐ ⭐ ⭐ ⭐ ⭐ ⭐</span></div>${ws.map(row).join('')}</section>`).join('');
 const track=`<section class="page"><h1 class="small">Mon suivi</h1><p>Je colorie la case quand je sais lire <b>et</b> écrire le mot sans me tromper.</p><div class="grid">${list.map(w=>`<div class="cell"><i></i>${esc(w)}</div>`).join('')}</div></section>`;
 const diploma=`<section class="page diploma"><div class="box"><h1>🌟 Bravo ! 🌟</h1><p>J’ai appris à lire et à écrire</p><p class="count">_______ mots</p><p>Date : ______________________</p><p class="name">Mon prénom : <span></span></p></div></section>`;
 return `<!doctype html><html lang="fr-CA"><head><meta charset="utf-8"><title>${esc(title)}</title><style>
 @page{size:A4;margin:12mm}*{box-sizing:border-box}body{margin:0;font-family:"Helvetica Neue",Arial,"Liberation Sans",sans-serif;color:#241a46}
 .page{page-break-after:always;height:266mm;position:relative;overflow:hidden}.page:last-child{page-break-after:auto}
 .head{display:flex;justify-content:space-between;font-size:11pt;font-weight:700;border-bottom:2px solid #6b4fb8;padding-bottom:3mm;margin-bottom:3mm}
 .row{display:grid;grid-template-columns:43% 17% 40%;height:41mm;padding:3mm 0 2mm;border-bottom:1px dashed #b9aee0;align-items:center;gap:3mm}
 .big{font-size:40pt;font-weight:800;letter-spacing:.5mm;line-height:1}.s{display:inline-block;padding:0 .6mm}.s0{color:#2a5db0}.s1{color:#c2307a}
 .hint{font-size:9pt;color:#6b6290;margin-top:2mm}.read b,.write b{font-size:9pt;color:#6b6290;text-transform:uppercase;letter-spacing:.3mm}
 .dots{display:flex;gap:3mm;margin-top:2mm}.dots i{width:9mm;height:9mm;border:2px solid #241a46;border-radius:50%;display:block}
 .line{height:13mm;border-bottom:2px solid #241a46;position:relative;margin-top:2mm;font-size:27pt;font-weight:700;color:#cfc8e6;line-height:13mm;letter-spacing:.4mm}
 .line::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:1px dashed #cfc8e6}.line:not(.trace){color:transparent}
 h1{font-size:32pt;margin:6mm 0 2mm}h1.small{font-size:24pt;margin:0 0 2mm}h2{font-size:15pt;color:#6b4fb8;margin:0 0 5mm}h3{font-size:14pt;margin:6mm 0 3mm}
 .steps{font-size:12.5pt;line-height:1.45;padding-left:6mm}.steps li{margin-bottom:3mm}.ex{font-size:20pt;font-weight:800;margin-left:3mm}
 .tip{background:#fff6d8;border:2px solid #f0c54a;border-radius:4mm;padding:4mm;font-size:12pt;margin-top:6mm}.src{font-size:9pt;color:#6b6290;margin-top:8mm}
 .example{border:2px solid #d8d0f0;border-radius:4mm;padding:0 4mm;background:#fcfbff}.example .row{border-bottom:0}
 .name{font-size:14pt;margin:6mm 0}.name span{display:inline-block;border-bottom:2px solid #241a46;width:90mm}
 .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:1.4mm 2.5mm;margin-top:4mm}.cell{font-size:10.5pt;display:flex;align-items:center;gap:2mm;height:7mm}.cell i{width:5mm;height:5mm;border:1.6px solid #241a46;border-radius:1mm;flex:none}
 .diploma{display:flex;align-items:center;justify-content:center}.box{border:4px double #6b4fb8;border-radius:8mm;padding:20mm 14mm;text-align:center;width:100%}.box h1{margin:0 0 10mm;font-size:42pt}.box p{font-size:18pt;margin:6mm 0}.count{font-size:30pt!important;font-weight:800}
 </style></head><body>${intro}${body}${track}${diploma}</body></html>`;
}
if(process.argv[1]&&process.argv[1].endsWith('mots-frequents.mjs')){
 const [,, name,out]=process.argv,cfg=LISTS[name];if(!cfg||!out){console.error('Utilisation : node ops/printables/mots-frequents.mjs nadon|giasson sortie.html');process.exit(1);}
 writeFileSync(out,frequentWordsHtml(cfg));console.log(out,cfg.words.length+' mots');
}
