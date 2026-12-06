// « Emma et la licorne » : un petit livre illustré de 10 pages, lu page par page (3e année).
// Les mots marqués {mot|paire} contiennent une paire de lettres à bien décoder (par exemple {falaise|fal}); toucher le mot le fait lire
// syllabe par syllabe, puis en entier. Aucune note, aucun chrono, aucun diagnostic : un livre à lire avec plaisir.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const BOOK=Object.freeze({
 id:'emma',title:'Emma et la licorne',
 pages:Object.freeze([
  {t:'Emma habite près d’une {falaise|fal}, au bord de la mer. Au {printemps|pri}, elle aime marcher sur la plage.',alt:'Emma, une fille aux cheveux roux frisés, marche sur la plage près d’une grande falaise blanche.'},
  {t:'Un matin, Emma voit une grande {flaque|fla} qui brille. Dans la flaque, il y a un petit {flacon|fla} rose.',alt:'Emma se penche près d’une flaque brillante et tient un petit flacon rose.'},
  {t:'Emma ouvre le flacon. Une {flamme|fla} dorée en sort ! {Surprise|sur}, Emma recule. La flamme devient une licorne.',alt:'Une flamme dorée sort du flacon et se change en licorne devant Emma surprise.'},
  {t:'« N’aie pas peur, dit la licorne. Je suis perdue et j’ai très {mal|mal} à une patte. »',alt:'La licorne blanche, la crinière dorée, lève une patte et regarde Emma avec tendresse.'},
  {t:'Emma cherche dans son sac. Elle trouve un {crayon|cra}, une {carotte|car} et un petit {carré|car} de tissu.',alt:'Emma sort de son sac un crayon, une carotte et un petit carré de tissu.'},
  {t:'Elle soigne la patte avec le carré de tissu, puis elle donne un {bol|bol} d’eau fraîche à la licorne. La licorne boit, boit, et elle va mieux.',alt:'La licorne boit dans un bol pendant qu’Emma attache un tissu autour de sa patte.'},
  {t:'Un {crabe|cra} {drôle|dro} sort d’un trou et fait des grimaces. La licorne rit, et Emma aussi.',alt:'Un petit crabe fait des grimaces; Emma et la licorne rient.'},
  {t:'Soudain, un {dromadaire|dro} et un crabe se disputent un seau de sable. Emma règle le {conflit|fli} : « Chacun son tour ! »',alt:'Un dromadaire et un crabe se disputent un seau de sable; Emma leur fait signe de se calmer.'},
  {t:'La licorne peut voler, maintenant ! Elle monte au-dessus de la falaise. Emma est la {princesse|pri} du ciel.',alt:'Emma, assise sur la licorne, vole au-dessus de la falaise et de la mer.'},
  {t:'Le soir, Emma rentre chez elle. {Sur|sur} sa table, une plume dorée brille. Demain, elle reviendra voir sa licorne.',alt:'Dans sa chambre, Emma regarde une plume dorée posée sur sa table, près de la fenêtre.'}
 ])
});
// Les paires travaillées dans le livre, dans l’ordre d’apparition.
export const PAIRS=Object.freeze(['fal','pri','fla','sur','mal','cra','car','bol','dro','fli']);
const TOKEN=/\{([^|}]+)\|([^}]+)\}/g;
export function pageText(page){return String(page.t).replace(TOKEN,'$1');}
export function pageWords(page){const out=[];String(page.t).replace(TOKEN,(m,w,g)=>{out.push({word:w,pair:g});return m;});return out;}
export function pairsOf(book=BOOK){const seen=[];for(const p of book.pages)for(const w of pageWords(p))if(!seen.includes(w.pair))seen.push(w.pair);return seen;}
// Découpe un mot en syllabes pour la lecture lente (simple et sûr : voyelles, consonne suivante partagée).
const OVERRIDE={falaise:['fa','laise'],crayon:['cra','yon'],conflit:['con','flit'],dromadaire:['dro','ma','daire']};
export function syllables(word){
 const w=String(word).toLowerCase();
 if(OVERRIDE[w])return OVERRIDE[w];
 const V='aeiouyàâäéèêëîïôöùûüœ';
 const isV=c=>V.includes(c);
 const out=[];let cur='';
 for(let i=0;i<w.length;i++){
  cur+=w[i];
  if(isV(w[i])){
   // fin de syllabe si la lettre suivante est une consonne suivie d’une voyelle (et pas un groupe inséparable)
   let j=i+1;while(j<w.length&&!isV(w[j]))j++;
   const cons=w.slice(i+1,j);
   if(j>=w.length){cur+=cons;i=j-1;out.push(cur);cur='';break;}
   if(!cons){continue;}
   const groups=['bl','br','cl','cr','dr','fl','fr','gl','gr','pl','pr','tr','vr','ch','ph','gn','th'];
   let keep=0;
   if(cons.length>=2&&!groups.includes(cons.slice(-2)))keep=cons.length-1;
   else if(cons.length>=3)keep=cons.length-2;
   cur+=cons.slice(0,keep);out.push(cur);cur='';i=i+keep;
  }
 }
 if(cur)out.push(cur);
 return out.filter(Boolean);
}
// Lettre sans accent (« drôle » contient bien la paire « dro »).
export const base=s=>[...String(s).toLowerCase()].map(c=>c.normalize('NFD')[0]).join('');
function colored(word,pair){
 const w=String(word),lw=base(w),i=lw.indexOf(base(pair));
 if(i<0)return esc(w);
 return `${esc(w.slice(0,i))}<mark class="eb-pair">${esc(w.slice(i,i+pair.length))}</mark>${esc(w.slice(i+pair.length))}`;
}
export function pageHtml(page){
 let last=0,html='';const t=String(page.t);
 t.replace(TOKEN,(m,w,g,off)=>{html+=esc(t.slice(last,off));html+=`<button type="button" class="eb-word" data-eb-word="${esc(w)}" aria-label="Lire le mot ${esc(w)} lentement">${colored(w,g)}</button>`;last=off+m.length;return m;});
 html+=esc(t.slice(last));return html;
}
export function bookMarkup(){return `<section class="eb-wrap" data-eb aria-label="${esc(BOOK.title)}"></section>`;}
export function mountBook(root,{speak=()=>Promise.resolve(),stop=()=>{},onExit=()=>{}}={}){
 const box=root.querySelector('[data-eb]');if(!box)return {destroy(){}};
 let page=0,alive=true;
 const total=BOOK.pages.length;
 const say=t=>Promise.resolve().then(()=>speak(t)).catch(()=>{});
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const draw=()=>{
  if(!alive)return;
  if(page>=total){
   box.innerHTML=`<div class="eb-card eb-end"><h1>Fin de « ${esc(BOOK.title)} »</h1><p>Bravo ! Voici les paires de lettres du livre. Touche-en une pour l’entendre.</p><div class="eb-pairs">${pairsOf().map(p=>`<button type="button" class="eb-pairbtn" data-eb-pair="${esc(p)}">${esc(p)}</button>`).join('')}</div><button type="button" class="primary" data-eb-restart>Relire le livre</button> <button type="button" data-eb-exit>Retour</button></div>`;
   return;
  }
  const p=BOOK.pages[page];
  box.innerHTML=`<div class="eb-card"><div class="eb-top"><button type="button" data-eb-exit class="eb-back" aria-label="Quitter le livre">← Retour</button><b class="eb-title">${esc(BOOK.title)}</b><span class="eb-count">Page ${page+1} / ${total}</span></div><div class="eb-art"><img src="/icons/livre-emma/p${page+1}.jpg" alt="${esc(p.alt||'')}" width="800" height="604" data-eb-img></div><p class="eb-text" lang="fr">${pageHtml(p)}</p><div class="eb-nav"><button type="button" data-eb-prev ${page===0?'disabled':''}>← Page d’avant</button><button type="button" data-eb-listen>🔊 Écouter la page</button><button type="button" class="primary" data-eb-next>${page===total-1?'Terminer':'Page suivante →'}</button></div></div>`;
  const img=box.querySelector('[data-eb-img]');if(img)img.onerror=()=>{img.closest('.eb-art')?.remove();};
 };
 const click=async e=>{
  const b=e.target.closest('button');if(!b||!alive)return;
  if(b.hasAttribute('data-eb-exit')){stop();onExit();return;}
  if(b.hasAttribute('data-eb-next')){stop();page++;draw();return;}
  if(b.hasAttribute('data-eb-prev')){stop();page=Math.max(0,page-1);draw();return;}
  if(b.hasAttribute('data-eb-restart')){stop();page=0;draw();return;}
  if(b.hasAttribute('data-eb-listen')){await say(pageText(BOOK.pages[page]));return;}
  if(b.dataset.ebWord){const w=b.dataset.ebWord;const s=syllables(w);if(s.length>1){for(const x of s){if(!alive)return;await say(x);await sleep(120);}}await say(w);return;}
  if(b.dataset.ebPair){await say(b.dataset.ebPair);return;}
 };
 box.addEventListener('click',click);
 draw();
 return {destroy(){alive=false;box.removeEventListener('click',click);stop();box.innerHTML='';}};
}
