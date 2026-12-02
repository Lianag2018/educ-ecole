// Cahier à imprimer : mots fréquents en 4 étapes (je regarde, je dis, je trace, j'écris), dans le même esprit que le jeu de l'application.
// Utilisation : node ops/printables/mots-frequents.mjs nadon|giasson|liana sortie.html   (puis imprimer en PDF depuis le navigateur).
import {syllabify} from '../../src/syllables.js';
import {nadonWords,giassonWords} from '../../src/word-challenge.js';
import {hardFrequentWords} from '../../src/frequent-words.js';
import {writeFileSync} from 'node:fs';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const LISTS={
 nadon:{title:'Mes mots fréquents',sub:'1re année · liste de Nadon',who:'Mely-Ann',theme:'rose',source:'Source : Y. Nadon, « Lire et écrire en première année et pour le reste de sa vie », p. 137 (mots utiles à tout lecteur de première année du cycle 2).',words:nadonWords},
 giasson:{title:'Les mots les plus fréquents',sub:'Liste de Giasson',who:'',theme:'bleu',source:'Source : J. Giasson, « La lecture de la théorie à la pratique », p. 172 (mots qui composent environ 50 % des textes en français).',words:giassonWords},
 liana:{title:'Mes mots défis',sub:'3e année · les mots fréquents qui piègent l’orthographe',who:'Liana',theme:'violet',source:'Source : listes de Nadon (p. 137) et de Giasson (p. 172), sans les mots trop faciles : on garde les mots de 6 lettres et plus et ceux qui piègent (féminins, lettres doubles, lettres muettes, accents).',words:hardFrequentWords()}
};
const byLength=l=>[...l].sort((a,b)=>[...a].length-[...b].length||a.localeCompare(b,'fr'));
const sylsOf=w=>{const s=syllabify(w);return s.length>1&&s.join('')===w?s:[w];};
export const syllableHtml=w=>sylsOf(w).map((p,i)=>`<span class="s s${i%2}">${esc(p)}</span>`).join('');
const PER_PAGE=6,PASTELS=['#ffe3f0','#dff0ff','#fff3c9','#dff7e6'],SPARK=['⭐','🌈','☁️','🌸','🦋','🎈'];
const THEMES={rose:['#c2307a','#ff8fc1','#ffe9f4'],bleu:['#2a5db0','#79b4ff','#e6f1ff'],violet:['#5b3fb5','#a98bff','#efe8ff']};
export function frequentWordsHtml({title,sub,source,words,who='',theme='rose'}){
 const [main,acc,soft]=THEMES[theme]||THEMES.rose,list=byLength(words),pages=[];for(let i=0;i<list.length;i+=PER_PAGE)pages.push(list.slice(i,i+PER_PAGE));
 const card=(w,i)=>`<div class="card c${i%4}"><span class="num">${i+1}</span>
  <div class="top"><div class="word">${syllableHtml(w)}<div class="hint">${sylsOf(w).length} syllabe${sylsOf(w).length>1?'s':''} · ${[...w].length} lettre${[...w].length>1?'s':''}</div></div>
   <div class="lis"><b>🗣️ Je lis</b><div class="dots"><i>★</i><i>★</i><i>★</i></div></div><div class="ok"><b>Je le sais !</b><i></i></div></div>
  <div class="bot"><div class="trace"><b>✏️ Je trace</b><div class="tl">${esc(w)}</div></div><div class="ecris"><b>🧠 J’écris <small>(je cache le mot !)</small></b><div class="wl"></div></div></div></div>`;
 const stepCard=(n,icon,t,d)=>`<div class="st st${n}"><span class="ic">${icon}</span><b>${n}. ${t}</b><p>${d}</p></div>`;
 const intro=`<section class="page intro"><div class="hero"><span class="owl">🦉</span><div><h1>${esc(title)}</h1><h2>${esc(sub)}</h2></div><span class="rb">🌈</span></div>
 <p class="name">Mon prénom : <span>${esc(who)}</span> &nbsp;⭐</p>
 <h3>Comment apprendre un mot ? 4 étapes magiques !</h3>
 <div class="steps">${stepCard(1,'👀','Je regarde','Je lis le mot avec mon doigt, une syllabe à la fois : <span class="ex"><span class="s s0">ma</span><span class="s s1">man</span></span>')}
 ${stepCard(2,'🗣️','Je dis','Je lis le mot à voix haute, <b>3 fois</b>. Je colorie une étoile à chaque fois.')}
 ${stepCard(3,'✏️','Je trace','Je repasse sur les lettres avec un crayon de couleur, en disant leurs noms.')}
 ${stepCard(4,'🧠','J’écris','Je cache le mot avec ma main. J’écris de mémoire. Je compare et je me corrige.')}</div>
 <h3>Un exemple</h3><div class="example">${card('maman',0)}</div>
 <p class="tip">💡 Un petit groupe de mots chaque jour, c’est mieux que tout d’un coup ! Quand un mot est facile, je le coche dans « Mon suivi ».</p>
 <p class="src">${esc(source)}</p></section>`;
 const body=pages.map((ws,pi)=>`<section class="page"><div class="head"><span>${SPARK[pi%SPARK.length]} ${esc(title)}</span><span class="pg">Page ${pi+1} / ${pages.length}</span><span>${'⭐'.repeat(6)}</span></div>${ws.map((w,k)=>card(w,pi*PER_PAGE+k)).join('')}<div class="foot">${SPARK[(pi+2)%SPARK.length]} Continue, tu es super ! ${SPARK[(pi+4)%SPARK.length]}</div></section>`).join('');
 const track=`<section class="page"><div class="hero small"><span class="owl">🦉</span><h1>Mon suivi</h1></div><p>Je colorie l’étoile quand je sais lire <b>et</b> écrire le mot sans me tromper.</p><div class="grid">${list.map((w,i)=>`<div class="cell"><i>★</i>${esc(w)}</div>`).join('')}</div></section>`;
 const diploma=`<section class="page diploma"><div class="box"><div class="conf">🎉 ⭐ 🎈 ⭐ 🎉</div><h1>Bravo !</h1><p>J’ai appris à lire et à écrire</p><p class="count">_______ mots</p><p>Date : ______________________</p><p class="name">Mon prénom : <span>${esc(who)}</span></p><div class="conf">🌈 🦋 🌸 🦋 🌈</div></div></section>`;
 return `<!doctype html><html lang="fr-CA"><head><meta charset="utf-8"><title>${esc(title)}</title><style>
 @page{size:A4;margin:11mm}*{box-sizing:border-box}body{margin:0;font-family:"Trebuchet MS","Helvetica Neue",Arial,"Liberation Sans",sans-serif;color:#2a1f55;-webkit-print-color-adjust:exact;print-color-adjust:exact}
 .page{page-break-after:always;height:268mm;position:relative;overflow:hidden}.page:last-child{page-break-after:auto}
 .head{display:flex;justify-content:space-between;align-items:center;font-size:11pt;font-weight:800;background:${soft};border:2.5px solid ${main};border-radius:14px;padding:2mm 4mm;margin-bottom:2.5mm;color:${main}}.pg{background:#fff;border-radius:10px;padding:0 3mm}
 .card{position:relative;height:39.5mm;margin-bottom:2.2mm;border:2.5px solid ${main};border-radius:7mm;padding:2mm 4mm 2mm 10mm;display:flex;flex-direction:column;gap:1mm;break-inside:avoid}
 .c0{background:${PASTELS[0]}}.c1{background:${PASTELS[1]}}.c2{background:${PASTELS[2]}}.c3{background:${PASTELS[3]}}
 .num{position:absolute;left:-3mm;top:50%;margin-top:-5mm;width:10mm;height:10mm;border-radius:50%;background:${main};color:#fff;font-weight:900;font-size:11pt;display:grid;place-items:center;border:2px solid #fff}
 .top{display:grid;grid-template-columns:46% 31% 23%;align-items:center;height:17mm}.word{font-size:31pt;font-weight:900;line-height:1}.s{display:inline-block;padding:0 1mm;margin-right:1mm;border-radius:3mm;background:#fff;border:2px solid ${main};box-shadow:0 1mm 0 ${main}}.s0{color:#2a5db0}.s1{color:#c2307a}
 .hint{font-size:7.5pt;color:#6b6290;margin-top:.8mm;font-weight:700}.lis b,.ok b,.trace b,.ecris b{font-size:7.5pt;color:${main};text-transform:uppercase;letter-spacing:.2mm}.ecris small{text-transform:none;color:#6b6290}
 .dots{display:flex;gap:2mm;margin-top:1mm}.dots i{width:9mm;height:9mm;border:2px solid ${main};border-radius:50%;background:#fff;font-style:normal;color:#e4dcf8;text-align:center;line-height:8mm;font-size:13pt}
 .ok i{display:block;width:9mm;height:9mm;border:2.5px solid ${main};border-radius:50%;background:#fff;margin-top:1mm}
 .bot{display:grid;grid-template-columns:1fr 1fr;gap:4mm;flex:1}.tl,.wl{height:14mm;border-bottom:2px solid ${main};position:relative;background:linear-gradient(#fff,#fff) padding-box;border-radius:3mm 3mm 0 0;margin-top:.5mm}
 .tl{font-size:28pt;font-weight:900;line-height:14mm;padding-left:2mm;color:#fff;-webkit-text-stroke:1.6px ${acc};letter-spacing:.3mm}.tl::before,.wl::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:1.5px dashed #d8d0f0}
 .foot{position:absolute;bottom:0;left:0;right:0;text-align:center;font-weight:800;color:${main};font-size:11pt}
 .hero{display:flex;align-items:center;gap:6mm;background:linear-gradient(120deg,${soft},#fff6d8);border:3px solid ${main};border-radius:12mm;padding:7mm 9mm;margin-bottom:5mm}.hero.small{padding:3mm 8mm;margin-bottom:3mm}.hero h1{margin:0;font-size:30pt;color:${main}}.hero h2{margin:1mm 0 0;font-size:13pt;color:#5b4ea0}.owl{font-size:46pt}.rb{font-size:42pt;margin-left:auto}
 h3{font-size:13.5pt;margin:4mm 0 2mm;color:${main}}.name{font-size:13pt;margin:2mm 0}.name span{display:inline-block;border-bottom:2px solid ${main};min-width:80mm;font-weight:800}
 .steps{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.st{border:2.5px solid ${main};border-radius:6mm;padding:3mm 4mm;background:#fff;position:relative}.st b{font-size:12pt;color:${main}}.st p{margin:1mm 0 0;font-size:10.5pt;line-height:1.35}.ic{float:right;font-size:26pt}.st1{background:#e6f1ff}.st2{background:#fff3c9}.st3{background:#dff7e6}.st4{background:#ffe3f0}.ex{font-size:15pt;font-weight:900;margin-left:2mm}
 .example{margin-left:4mm}.tip{background:#fff6d8;border:2.5px solid #f0c54a;border-radius:5mm;padding:3mm 4mm;font-size:10.5pt;margin-top:3mm}.src{font-size:7.5pt;color:#6b6290;margin-top:3mm}
 .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:1.2mm 2.5mm;margin-top:3mm}.cell{font-size:10.5pt;display:flex;align-items:center;gap:1.6mm;height:6.6mm}.cell i{width:5.2mm;height:5.2mm;border:1.6px solid ${main};border-radius:50%;flex:none;font-style:normal;color:#e4dcf8;font-size:9pt;text-align:center;line-height:4.4mm}
 .diploma{display:flex;align-items:center;justify-content:center}.box{border:4px double ${main};border-radius:10mm;padding:16mm 12mm;text-align:center;width:100%;background:linear-gradient(180deg,${soft},#fff)}.box h1{margin:4mm 0 8mm;font-size:44pt;color:${main}}.box p{font-size:17pt;margin:5mm 0}.count{font-size:28pt!important;font-weight:900}.conf{font-size:24pt}
 </style></head><body>${intro}${body}${track}${diploma}</body></html>`;
}
if(process.argv[1]&&process.argv[1].endsWith('mots-frequents.mjs')){
 const [,, name,out]=process.argv,cfg=LISTS[name];if(!cfg||!out){console.error('Utilisation : node ops/printables/mots-frequents.mjs nadon|giasson|liana sortie.html');process.exit(1);}
 writeFileSync(out,frequentWordsHtml(cfg));console.log(out,cfg.words.length+' mots');
}
