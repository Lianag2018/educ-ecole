// Atelier de lecture : s'exercer sur les groupes de consonnes (fla, dro), les syllabes inverses (bol, mal, sur) et les sons complexes (ouille, ien, ion).
// On entend un mot ou une syllabe; DESSOUS, des suggestions qui se ressemblent (FLA / FAL…), dont le vrai : l'enfant touche le bon.
// Les ratés reviennent à la fin de la série et dans « Reprendre mes ratés ». Aucune note, aucun diagnostic : c'est un entraînement.
import {suggestionsFor} from './lookalikes.js';
import {recordAnswer,needsReview,pickQuiz,newRecord} from './frequent-quiz.js';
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
export const WORKSHOP_ROUND=8,WORKSHOP_PASS=7,WORKSHOP_STAR_MAX=3;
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
 let alive=true,timers=[];
 const wait=ms=>new Promise(r=>{const t=setTimeout(r,ms);timers.push(t);});
 const say=text=>Promise.race([Promise.resolve().then(()=>speak(text)).catch(()=>{}),wait(Math.max(2200,String(text).length*160))]);
 box.innerHTML=`<div class="fw-card"><div class="fw-top"><span class="fw-owl" aria-hidden="true">🦉</span><p class="fw-bubble" role="status" data-rw-msg></p></div><div class="fq-body" data-rw-body></div></div>`;
 const body=box.querySelector('[data-rw-body]'),msg=box.querySelector('[data-rw-msg]'),ask=t=>{msg.textContent=t;};
 const rec=()=>record();
 const menu=()=>{
  const all=allItems(),sum=FAMILIES.map(f=>familySummary(rec(),f.id)),review=sum.reduce((a,s)=>a+s.review,0);
  ask('Choisis un atelier ! J’en dis un, tu touches le bon mot.');
  body.innerHTML=`<div class="rw-cards">${FAMILIES.map((f,i)=>`<button type="button" class="rw-card" data-rw-start="${f.id}"><span class="rw-ic" aria-hidden="true">${f.icon}</span><b>${esc(f.title)}</b><small>${esc(f.desc)}</small><em>⭐ ${sum[i].known} / ${sum[i].total}</em></button>`).join('')}</div>
  <div class="fq-actions"><button type="button" class="fw-again" data-rw-review ${review?'':'disabled'}>🔁 Reprendre mes ratés (${review})</button><button type="button" class="fw-home" data-rw-home>🏠 Retour</button></div>`;
 };
 const show=(item,idx,total,label)=>new Promise(resolve=>{
  ask(label);
  body.innerHTML=`<div class="rw-ask"><button type="button" class="fw-eye" data-rw-hear>🔊 Écouter</button><p class="rw-hint">Touche le bon mot :</p><div class="rw-choices" role="group" aria-label="Suggestions">${item.choices.map(c=>`<button type="button" class="rw-choice" data-rw-choice="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>`;
  const hear=()=>speak(item.target);body.querySelector('[data-rw-hear]').addEventListener('click',hear);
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
 async function run(round){
  const queue=[...round],missed=[],first=[];let k=0;
  while(alive&&queue.length){
   const item=queue.shift(),retry=k>=round.length;
   const ok=await show(item,k+1,round.length,retry?`Je me reprends : écoute et touche le bon mot.`:`Mot ${k+1} sur ${round.length} : écoute et touche le bon mot.`);if(!alive)return;
   recordAnswer(rec(),item.target,ok,today());save();
   if(!retry){first.push([item.target,ok]);if(!ok){missed.push(item.target);queue.push({target:item.target,choices:[...item.choices].reverse()});}}
   k++;
  }
  if(!alive)return;
  const good=first.filter(r=>r[1]).length;ask(good>=WORKSHOP_PASS?'Super atelier !':'Beau travail ! On retient ceux à reprendre.');
  body.innerHTML=`<div class="fw-end"><span aria-hidden="true">${good>=WORKSHOP_PASS?'🎉':'💪'}</span><h2>${good>=WORKSHOP_PASS?'Bravo !':'Bon travail !'}</h2><p>${good} sur ${round.length} du premier coup.</p>${missed.length?`<div class="fq-missed"><b>À retenir :</b> ${missed.map(w=>`<span>${esc(w)}</span>`).join('')}</div>`:''}<div class="fw-endbtns"><button type="button" class="fw-next" data-rw-menu>📋 Les ateliers</button><button type="button" class="fw-home" data-rw-home>🏠 Retour</button></div></div>`;
  onFinish({good,total:round.length,missed:[...missed]});
 }
 const click=e=>{const b=e.target instanceof Element?e.target.closest('button'):null;if(!b||!alive||b.disabled)return;
  if(b.hasAttribute('data-rw-start')){const r=buildRound(b.dataset.rwStart,rec(),WORKSHOP_ROUND);if(r.length)run(r);}
  else if(b.hasAttribute('data-rw-review')){const r=buildRound('all',rec(),WORKSHOP_ROUND,Math.random,true);if(r.length)run(r);else menu();}
  else if(b.hasAttribute('data-rw-menu')){stop();menu();}
  else if(b.hasAttribute('data-rw-home'))onExit();};
 box.addEventListener('click',click);menu();
 return {destroy(){alive=false;timers.forEach(clearTimeout);timers=[];box.removeEventListener('click',click);stop();box.innerHTML='';}};
}
export {newRecord};
