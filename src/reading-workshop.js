// Atelier de lecture : s'exercer sur les groupes de consonnes (fla, dro), les syllabes inverses (bol, mal, sur) et les sons complexes (ouille, ien, ion).
// On entend un mot ou une syllabe; DESSOUS, des suggestions qui se ressemblent (FLA / FAL…), dont le vrai : l'enfant touche le bon.
// Les ratés reviennent à la fin de la série et dans « Reprendre mes ratés ». Aucune note, aucun diagnostic : c'est un entraînement.
import {suggestionsFor} from './lookalikes.js';
import {recordAnswer,needsReview,pickQuiz,newRecord} from './frequent-quiz.js';
import {syllabify} from './syllables.js';
import {wordPicture} from './word-pictures.js';
import {SYLLABLE_FAMILIES,wordsOf,wordChoices,markSyllable,byPosition,positionOf,POSITIONS,POSITION_LABEL} from './syllable-words.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=s=>s.split(/\s+/).filter(Boolean);
export const FAMILIES=Object.freeze([
 {id:'clusters',icon:'🔤',title:'Groupes de consonnes',desc:'fla, cra, dro, pri… et des mots comme crabe, fleur, train.',
  items:L('fla fra cla cra pla pra bla bra gla gra dra tra flo fro clo cro plo pro blo bro glo gro dro tro fli fri cli cri pli pri bli bri gli gri dri tri crabe drap fleur frère glace grand prune plante train trois brune blanc drapeau crayon fraise classe flèche plage cloche')},
 {id:'inverse',icon:'🔄',title:'Syllabes inverses',desc:'al, ol, ur, ir… et des mots comme bol, mal, sur.',
  items:L('al ol ul il el ar or ur ir er as os us is es bol mal sur pir vol sel mur tir par col bal fil sol pur nul mer mort porte forme carte parc sorcier')},
 {id:'complex',icon:'🔊',title:'Sons complexes',desc:'ouille, eille, aille, ien, ain, ein, ion, oin…',
  items:L('grenouille fouille mouille bouteille oreille abeille vieille bataille médaille paille taille chien bien rien viens main pain faim plein peinture ceinture frein reine beige neige lion avion pion million loin coin point soin')}
]);
export const WORKSHOP_ROUND=8,WORKSHOP_PASS=7,WORKSHOP_STAR_MAX=3,LESSON_PASS=0.8;
export const syllableMastered=(rec,syl)=>(rec?.syl?.[syl]?.best||0)>=LESSON_PASS;
// Les morceaux d'un mot à former : les syllabes naturelles si la syllabe travaillée en fait partie; pour les sons complexes (ion, ien…)
// on la garde TOUJOURS entière (st-at-ion → « stat » + « ion »). Pas de formation si le mot ne se découpe pas en 2 morceaux ou plus.
export function buildParts(word,syl){
 const nat=syllabify(word);
 if(nat.length>=2&&nat.join('')===word&&nat.some(x=>x.includes(syl)))return nat;
 if(!(SYLLABLE_FAMILIES.complex||[]).includes(syl))return null;
 const i=word.indexOf(syl);if(i<0)return null;
 const cut=t=>{if(!t)return [];const x=syllabify(t);return x.join('')===t?x:[t];};
 const parts=[...cut(word.slice(0,i)),syl,...cut(word.slice(i+syl.length))];
 return parts.length>=2&&parts.join('')===word?parts:null;
}
export const lessonPlan=(syl,rnd=Math.random)=>{
 const bank=wordsOf(syl),groups=byPosition(syl),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 // Découverte : la syllabe au début, au MILIEU et à la fin des mots (2 mots par endroit quand il y en a).
 const demo=POSITIONS.flatMap(pos=>groups[pos].slice(0,2).map(word=>({word,pos})));
 // Mots à entendre : on pioche à tour de rôle dans chaque endroit, pour ne pas toujours tomber sur un mot qui commence par la syllabe.
 const pools=POSITIONS.map(p=>sh(groups[p])).filter(a=>a.length),picked=[];
 for(let r=0;picked.length<Math.min(6,bank.length)&&pools.some(a=>a.length>r);r++)for(const a of pools)if(a[r]&&picked.length<Math.min(6,bank.length))picked.push(a[r]);
 const hear=sh(picked).map(w=>({target:w,pos:positionOf(w,syl),choices:wordChoices(w,syl,rnd)}));
 // Mots à former : de préférence ceux où la syllabe n'est PAS au début.
 const buildable=bank.map(w=>({word:w,pos:positionOf(w,syl),parts:buildParts(w,syl)})).filter(x=>x.parts);
 const build=[...sh(buildable.filter(x=>x.pos!=='debut')),...sh(buildable.filter(x=>x.pos==='debut'))].slice(0,2);
 const pics=sh(bank.filter(w=>wordPicture(w))).slice(0,3).map(w=>({target:w,pic:wordPicture(w),choices:wordChoices(w,syl,rnd)}));
 return {demo,hear,build,pics};
};
export const workshopMarkup=()=>`<section class="fw fq rw" data-rw aria-label="Atelier de lecture"></section>`;
export const familyItems=id=>FAMILIES.find(f=>f.id===id)?.items||[];
export const allItems=()=>FAMILIES.flatMap(f=>f.items);
export function buildRound(familyId,rec,n=WORKSHOP_ROUND,rnd=Math.random,onlyReview=false){
 const items=familyId==='all'?allItems():familyItems(familyId),targets=pickQuiz(items,rec,n,rnd,onlyReview);
 return targets.map(target=>({target,choices:suggestionsFor(target,items,4,rnd)}));
}
export function familySummary(rec,familyId){
 const items=familyItems(familyId),rw=rec?.words||{};let known=0,review=0;
 for(const w of items){const r=rw[w];if(needsReview(r))review++;else if(r&&r.ok>0)known++;}
 return {total:items.length,known,review};
}
export function mountWorkshop(root,{record,save=()=>{},speak,stop=()=>{},today=()=>'',onFinish=()=>{},onExit=()=>{}}){
 const box=root.querySelector('[data-rw]');if(!box)return {destroy(){}};
 let alive=true,timers=[],skipIntro=false,famNow='';
 const wait=ms=>new Promise(r=>{const t=setTimeout(r,ms);timers.push(t);});
 const say=text=>Promise.race([Promise.resolve().then(()=>speak(text)).catch(()=>{}),wait(Math.max(2200,String(text).length*160))]);
 box.innerHTML=`<div class="fw-card"><div class="fw-top"><span class="fw-owl" aria-hidden="true">🦉</span><p class="fw-bubble" role="status" data-rw-msg></p></div><div class="fq-body" data-rw-body></div></div>`;
 const body=box.querySelector('[data-rw-body]'),msg=box.querySelector('[data-rw-msg]'),ask=t=>{msg.textContent=t;};
 const rec=()=>record();
 const picHtml=w=>wordPicture(w)?`<span class="fq-pic ly-pic" aria-hidden="true">${wordPicture(w)}</span>`:'';
 const menu=()=>{
  famNow='';const sum=FAMILIES.map(f=>familySummary(rec(),f.id)),review=sum.reduce((a,x)=>a+x.review,0);
  ask('Choisis un atelier ! On apprend une syllabe à la fois, dans plusieurs mots.');
  body.innerHTML=`<div class="rw-cards">${FAMILIES.map((f,i)=>{const syls=SYLLABLE_FAMILIES[f.id]||[],ok=syls.filter(x=>syllableMastered(rec(),x)).length;return `<button type="button" class="rw-card" data-rw-family="${f.id}"><span class="rw-ic" aria-hidden="true">${f.icon}</span><b>${esc(f.title)}</b><small>${esc(f.desc)}</small><em>⭐ ${ok} / ${syls.length} syllabes</em></button>`;}).join('')}</div>
  <div class="fq-actions"><button type="button" class="fw-again" data-rw-review ${review?'':'disabled'}>🔁 Reprendre mes ratés (${review})</button><button type="button" class="fw-home" data-rw-home>🏠 Retour</button></div>`;
 };
 const family=id=>{
  famNow=id;const f=FAMILIES.find(x=>x.id===id),syls=SYLLABLE_FAMILIES[id]||[];
  ask('Choisis une syllabe. Je te la montre dans des mots, puis tu trouves le bon mot !');
  body.innerHTML=`<h2 class="rw-title">${f.icon} ${esc(f.title)}</h2><div class="rw-syls">${syls.map(x=>`<button type="button" class="rw-syl${syllableMastered(rec(),x)?' done':''}" data-rw-syl="${x}"><b>${x}</b>${syllableMastered(rec(),x)?'<i aria-hidden="true">✓</i>':''}</button>`).join('')}</div>
  <div class="fq-actions"><button type="button" class="fw-next" data-rw-start="${id}">⚡ Série rapide</button><button type="button" class="fw-home" data-rw-menu>📋 Les ateliers</button></div>`;
 };
 // Un test : on entend le mot (ou on voit une image), DESSOUS une liste de vrais mots, on touche le bon.
 const choose=(item,label,{speakFirst=true}={})=>new Promise(resolve=>{
  ask(label);
  body.innerHTML=`<div class="rw-ask">${item.pic?`<span class="fq-pic ly-pic" aria-hidden="true">${item.pic}</span>`:''}${speakFirst?'<button type="button" class="fw-eye" data-rw-hear>🔊 Écouter</button>':''}<p class="rw-hint">${item.pic&&!speakFirst?'Quel mot va avec l’image ?':'Touche le bon mot :'}</p><div class="rw-choices" role="group" aria-label="Liste de mots">${item.choices.map(c=>`<button type="button" class="rw-choice" data-rw-choice="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>`;
  body.querySelector('[data-rw-hear]')?.addEventListener('click',()=>speak(item.target));
  let done=false;
  body.querySelectorAll('[data-rw-choice]').forEach(b=>b.addEventListener('click',async()=>{
   if(done||!alive)return;done=true;const ok=b.dataset.rwChoice===item.target;
   body.querySelectorAll('[data-rw-choice]').forEach(x=>{x.disabled=true;if(x.dataset.rwChoice===item.target)x.classList.add('good');});
   if(!ok)b.classList.add('bad');
   ask(ok?'Bravo ! C’est bien ça !':'Presque ! Regarde le bon mot : '+item.target);
   await say(ok?(speakFirst?'Bravo!':item.target):item.target);await wait(ok?350:1500);resolve(ok);
  }));
  if(speakFirst)say(item.target);
 });
 // Former le mot : on touche les syllabes dans l'ordre.
 const build=({word,parts})=>new Promise(resolve=>{
  const order=[...parts.keys()].reverse();let next=0,miss=0;
  ask('Forme le mot : touche les syllabes dans le bon ordre.');
  body.innerHTML=`<div class="rw-ask">${picHtml(word)}<button type="button" class="fw-eye" data-rw-hear>🔊 Écouter le mot</button><div class="ly-slots" data-sl-slots>${parts.map(()=>'<span class="ly-slot"></span>').join('')}</div><div class="ly-chips" data-sl-chips>${order.map(k=>`<button type="button" class="ly-chip" data-sl-chip="${k}">${esc(parts[k])}</button>`).join('')}</div></div>`;
  body.querySelector('[data-rw-hear]').addEventListener('click',()=>speak(word));
  const slots=[...body.querySelectorAll('.ly-slot')];
  body.querySelectorAll('[data-sl-chip]').forEach(b=>b.addEventListener('click',async()=>{
   if(!alive||b.disabled)return;
   if(b.textContent===parts[next]){b.disabled=true;b.classList.add('used');slots[next].textContent=parts[next];slots[next].classList.add('on');next++;
    if(next>=parts.length){ask('Tu as formé le mot !');await say(word);await wait(500);resolve(true);}}
   else{miss++;b.classList.add('bad');timers.push(setTimeout(()=>b.classList.remove('bad'),450));
    if(miss>=2){const good=[...body.querySelectorAll('[data-sl-chip]')].find(x=>!x.disabled&&x.textContent===parts[next]);good?.classList.add('hint');}}
  }));
  say(word);
 });
 async function lesson(syl){
  skipIntro=false;const plan=lessonPlan(syl);if(!plan.hear.length)return;
  ask(`Voici la syllabe « ${syl} ». Regarde-la dans des mots !`);
  body.innerHTML=`<div class="ly-hero"><span class="ly-syl">${esc(syl)}</span></div><div class="ly-words" data-sl-words></div><div class="fq-actions"><button type="button" class="fw-small" data-rw-skip>Passer ➡</button></div>`;
  await say(syl);const list=body.querySelector('[data-sl-words]');let lastPos='';
  for(const d of plan.demo){if(!alive||skipIntro)break;
   if(d.pos!==lastPos){lastPos=d.pos;list.insertAdjacentHTML('beforeend',`<p class="ly-pos ly-pos-${d.pos}">${POSITION_LABEL[d.pos]}</p><div class="ly-row" data-sl-row="${d.pos}"></div>`);await say(POSITION_LABEL[d.pos]);}
   const m=markSyllable(d.word,syl);list.querySelector(`[data-sl-row="${d.pos}"]`).insertAdjacentHTML('beforeend',`<span class="ly-word">${esc(m.before)}<b>${esc(m.mark)}</b>${esc(m.after)}</span>`);await say(d.word);await wait(200);}
  if(!alive)return;
  const first=[],missed=[];
  const run=async(items,labelFor,opts)=>{const queue=[...items];let k=0;
   while(alive&&queue.length){const it=queue.shift(),retry=k>=items.length;
    const ok=await choose(it,retry?'Je me reprends : touche le bon mot.':labelFor(k+1,items.length),opts);if(!alive)return;
    recordAnswer(rec(),it.target,ok,today());save();
    if(!retry){first.push(ok);if(!ok){missed.push(it.target);queue.push({...it,choices:[...it.choices].reverse()});}}k++;}};
  await run(plan.hear,(i,n)=>`J’entends un mot (${i} sur ${n}) : touche le bon mot.`,{speakFirst:true});if(!alive)return;
  for(const b of plan.build){if(!alive)return;await build(b);}
  if(!alive)return;
  if(plan.pics.length)await run(plan.pics,(i,n)=>`Je comprends (${i} sur ${n}) : quel mot va avec l’image ?`,{speakFirst:false});if(!alive)return;
  const good=first.filter(Boolean).length,acc=first.length?good/first.length:0,r=rec();(r.syl??={})[syl]={best:Math.max(r.syl[syl]?.best||0,acc),done:(r.syl[syl]?.done||0)+1,day:today()};r.rounds=(r.rounds||0)+1;save();
  const fam=SYLLABLE_FAMILIES[famNow]||[],nextSyl=fam[(fam.indexOf(syl)+1)%Math.max(1,fam.length)];
  ask(acc>=LESSON_PASS?`Tu connais la syllabe « ${syl} » !`:'Beau travail ! On retient les mots difficiles.');
  body.innerHTML=`<div class="fw-end"><span aria-hidden="true">${acc>=LESSON_PASS?'🎉':'💪'}</span><h2>${acc>=LESSON_PASS?'Bravo !':'Bon travail !'}</h2><p>Syllabe « ${esc(syl)} » : ${good} sur ${first.length} du premier coup.</p>${missed.length?`<div class="fq-missed"><b>À retenir :</b> ${[...new Set(missed)].map(w=>`<span>${picHtml(w)}${esc(w)}</span>`).join('')}</div>`:''}<div class="fw-endbtns"><button type="button" class="fw-next" data-rw-syl="${nextSyl}">➡ Syllabe « ${esc(nextSyl)} »</button><button type="button" class="fw-again" data-rw-family="${famNow}">📋 Les syllabes</button><button type="button" class="fw-home" data-rw-home>🏠 Retour</button></div></div>`;
  onFinish({good,total:first.length,missed:[...new Set(missed)],syl,passed:acc>=LESSON_PASS});
 }
 // Série rapide (choisir la syllabe ou le mot qu'on entend, parmi des suggestions qui se ressemblent).
 const show=(item,label)=>new Promise(resolve=>{
  ask(label);
  body.innerHTML=`<div class="rw-ask"><button type="button" class="fw-eye" data-rw-hear>🔊 Écouter</button><p class="rw-hint">Touche le bon mot :</p><div class="rw-choices" role="group" aria-label="Suggestions">${item.choices.map(c=>`<button type="button" class="rw-choice" data-rw-choice="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>`;
  body.querySelector('[data-rw-hear]').addEventListener('click',()=>speak(item.target));
  let done=false;
  body.querySelectorAll('[data-rw-choice]').forEach(b=>b.addEventListener('click',async()=>{
   if(done||!alive)return;done=true;const ok=b.dataset.rwChoice===item.target;
   body.querySelectorAll('[data-rw-choice]').forEach(x=>{x.disabled=true;if(x.dataset.rwChoice===item.target)x.classList.add('good');});
   if(!ok)b.classList.add('bad');
   ask(ok?'Bravo ! C’est bien ça !':'Presque ! Regarde le bon mot : '+item.target);
   await say(ok?'Bravo!':item.target);await wait(ok?350:1500);resolve(ok);
  }));
  say(item.target);
 });
 async function quick(round){
  const queue=[...round],missed=[],first=[];let k=0;
  while(alive&&queue.length){
   const item=queue.shift(),retry=k>=round.length;
   const ok=await show(item,retry?`Je me reprends : écoute et touche le bon mot.`:`Mot ${k+1} sur ${round.length} : écoute et touche le bon mot.`);if(!alive)return;
   recordAnswer(rec(),item.target,ok,today());save();
   if(!retry){first.push([item.target,ok]);if(!ok){missed.push(item.target);queue.push({target:item.target,choices:[...item.choices].reverse()});}}
   k++;
  }
  if(!alive)return;
  const good=first.filter(r=>r[1]).length;ask(good>=WORKSHOP_PASS?'Super série !':'Beau travail ! On retient ceux à reprendre.');
  body.innerHTML=`<div class="fw-end"><span aria-hidden="true">${good>=WORKSHOP_PASS?'🎉':'💪'}</span><h2>${good>=WORKSHOP_PASS?'Bravo !':'Bon travail !'}</h2><p>${good} sur ${round.length} du premier coup.</p>${missed.length?`<div class="fq-missed"><b>À retenir :</b> ${missed.map(w=>`<span>${esc(w)}</span>`).join('')}</div>`:''}<div class="fw-endbtns"><button type="button" class="fw-next" data-rw-menu>📋 Les ateliers</button><button type="button" class="fw-home" data-rw-home>🏠 Retour</button></div></div>`;
  onFinish({good,total:round.length,missed:[...missed],passed:good>=WORKSHOP_PASS});
 }
 const click=e=>{const b=e.target instanceof Element?e.target.closest('button'):null;if(!b||!alive||b.disabled)return;
  if(b.hasAttribute('data-rw-skip')){skipIntro=true;}
  else if(b.hasAttribute('data-rw-family')){stop();family(b.dataset.rwFamily);}
  else if(b.hasAttribute('data-rw-syl')){stop();skipIntro=false;lesson(b.dataset.rwSyl);}
  else if(b.hasAttribute('data-rw-start')){const r=buildRound(b.dataset.rwStart,rec(),WORKSHOP_ROUND);if(r.length)quick(r);}
  else if(b.hasAttribute('data-rw-review')){const r=buildRound('all',rec(),WORKSHOP_ROUND,Math.random,true);if(r.length)quick(r);else menu();}
  else if(b.hasAttribute('data-rw-menu')){stop();menu();}
  else if(b.hasAttribute('data-rw-home'))onExit();};
 box.addEventListener('click',click);menu();
 return {destroy(){alive=false;timers.forEach(clearTimeout);timers=[];box.removeEventListener('click',click);stop();box.innerHTML='';}};
}
export {newRecord};
