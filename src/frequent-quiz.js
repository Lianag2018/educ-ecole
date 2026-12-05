// Quiz des mots fréquents : « Le mur des mots » (tous les mots, à écouter) puis une dictée : on dit le mot, l'enfant l'écrit.
// Si elle se trompe, on lui MONTRE le mot (lettres à revoir en couleur), elle le recopie, et on le retient : il revient dans le prochain quiz
// et dans « Reprendre mes mots ratés ». Un mot raté sort de la liste après 2 bonnes réponses de suite. Aucune note, aucun diagnostic.
import {checkWord,normalizeWord} from './magic-dictation.js';
import {coachTip} from './coach.js';
import {wordPicture} from './word-pictures.js';
import {suggestionsFor} from './lookalikes.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const QUIZ_SIZE=10,PASS=8,MAX_STAR_QUIZ=3,MAX_COPY_TRIES=3;
export const frequentQuizMarkup=()=>`<section class="fw fq" data-fq aria-label="Quiz des mots fréquents"></section>`;
export const newRecord=()=>({words:{},rounds:0});
export const needsReview=r=>!!r&&r.miss>0&&(r.streak||0)<2;
// Avec les suggestions (aide) : une bonne réponse est notée à part; elle ne compte pas comme réussie (le mot reste à travailler).
export function recordAnswer(rec,word,ok,day='',{helped=false}={}){
 const w=rec.words[word]??={ok:0,miss:0,streak:0,last:'',day:''};
 if(ok&&helped){w.helped=(w.helped||0)+1;}
 else if(ok){w.ok++;w.streak=(w.streak||0)+1;w.last='ok';}else{w.miss++;w.streak=0;w.last='miss';}
 w.day=day;return w;
}
export function wallSummary(words,rec){
 const rw=rec?.words||{};let known=0,review=0;
 for(const w of words){const r=rw[w];if(needsReview(r))review++;else if(r&&r.ok>0)known++;}
 return {total:words.length,known,review};
}
const shuffle=(a,rnd)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// Les mots ratés d'abord (au plus la moitié du quiz), puis les mots jamais essayés dans l'ordre de la liste, puis les moins réussis.
export function pickQuiz(words,rec,n=QUIZ_SIZE,rnd=Math.random,onlyReview=false){
 const rw=rec?.words||{};
 const review=words.filter(w=>needsReview(rw[w])).sort((a,b)=>(rw[a].day||'').localeCompare(rw[b].day||'')||a.localeCompare(b,'fr'));
 if(onlyReview)return shuffle(review.slice(0,n),rnd);
 const first=review.slice(0,Math.ceil(n/2));
 const fresh=words.filter(w=>!rw[w]),rest=words.filter(w=>rw[w]&&!first.includes(w)).sort((a,b)=>(rw[a].ok-rw[b].ok)||(rw[a].day||'').localeCompare(rw[b].day||''));
 return shuffle([...first,...fresh,...rest].filter((w,i,all)=>all.indexOf(w)===i).slice(0,n),rnd);
}
const letters=(w,wrong=[])=>[...w].map((c,i)=>`<span class="fw-l${wrong.includes(i)?' bad':''}">${esc(c)}</span>`).join('');
const pic=w=>wordPicture(w)?`<span class="fq-pic" aria-hidden="true">${wordPicture(w)}</span>`:'';

export function mountFrequentQuiz(root,{words,record,save=()=>{},speak,stop=()=>{},today=()=>'',onFinish=()=>{},onExit=()=>{}}){
 const box=root.querySelector('[data-fq]');if(!box)return {destroy(){}};
 let alive=true,timers=[],filter='all';
 const wait=ms=>new Promise(r=>{const t=setTimeout(r,ms);timers.push(t);});
 const say=text=>Promise.race([Promise.resolve().then(()=>speak(text)).catch(()=>{}),wait(Math.max(2200,String(text).length*160))]);
 box.innerHTML=`<div class="fw-card"><div class="fw-top"><span class="fw-owl" aria-hidden="true">🦉</span><p class="fw-bubble" role="status" data-fq-msg></p></div><div class="fq-body" data-fq-body></div></div>`;
 const body=box.querySelector('[data-fq-body]'),msg=box.querySelector('[data-fq-msg]'),ask=t=>{msg.textContent=t;};
 const rec=()=>record();
 const wall=()=>{
  const s=wallSummary(words,rec()),rw=rec().words,pct=Math.round(s.known/Math.max(1,s.total)*100);
  ask(s.known?`Tu as déjà réussi ${s.known} mot${s.known>1?'s':''} ! Touche un mot pour l’écouter.`:'Voici tous tes mots fréquents ! Touche un mot pour l’écouter.');
  const shown=words.filter(w=>filter==='all'||(filter==='review'?needsReview(rw[w]):(rw[w]&&rw[w].ok>0&&!needsReview(rw[w]))));
  body.innerHTML=`<div class="fq-meter"><i style="width:${pct}%"></i><span>⭐ ${s.known} / ${s.total} mots réussis</span></div>
  <div class="fq-actions"><button type="button" class="fw-next" data-fq-quiz>🎯 Quiz de ${Math.min(QUIZ_SIZE,words.length)} mots</button><button type="button" class="fw-again" data-fq-retry ${s.review?'':'disabled'}>🔁 Reprendre mes mots ratés (${s.review})</button><button type="button" class="fw-home" data-fq-home>🏠 Retour</button></div>
  <div class="fq-chips" role="group" aria-label="Filtrer les mots">${[['all','Tous'],['review','À reprendre'],['known','Réussis']].map(([k,l])=>`<button type="button" class="fq-chip${filter===k?' on':''}" data-fq-filter="${k}">${l}</button>`).join('')}</div>
  <div class="fq-grid">${shown.length?shown.map(w=>{const r=rw[w],st=needsReview(r)?'review':r&&r.ok>0?'known':'';return `<button type="button" class="fq-tile ${st}" data-fq-word="${esc(w)}" aria-label="Écouter ${esc(w)}">${pic(w)}<b>${esc(w)}</b>${st==='known'?'<i aria-hidden="true">✓</i>':st==='review'?'<i aria-hidden="true">🔁</i>':''}</button>`;}).join(''):'<p class="fq-empty">Rien ici pour l’instant.</p>'}</div>`;
 };
 const hearInput=(target,{copy=false,hint=[]}={})=>new Promise(resolve=>{
  body.innerHTML=`<div class="fq-ask">${copy?`<div class="fq-show">${letters(target,hint)}</div>`:pic(target)}<div class="fq-row"><button type="button" class="fw-eye" data-fq-hear>🔊 Écouter encore</button>${copy?'':'<button type="button" class="fw-eye" data-fq-suggest>💡 Suggestions</button>'}</div><input class="fw-line" data-fq-input type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Écris le mot" placeholder="✏️"><button type="button" class="fw-ok" data-fq-ok>✔ J’ai fini</button><div class="rw-choices fq-sugg" data-fq-sugg hidden role="group" aria-label="Suggestions"></div></div>`;
  const input=body.querySelector('[data-fq-input]');let done=false,idle=null,helped=false;
  const submit=()=>{if(done||!alive||!normalizeWord(input.value))return;done=true;clearTimeout(idle);resolve({text:input.value,helped});};
  body.querySelector('[data-fq-suggest]')?.addEventListener('click',()=>{const box=body.querySelector('[data-fq-sugg]');if(!box.hidden)return;helped=true;box.innerHTML=suggestionsFor(target,words,4).map(c=>`<button type="button" class="rw-choice" data-fq-pick="${esc(c)}">${esc(c)}</button>`).join('');box.hidden=false;ask('Touche le bon mot, ou écris-le toi-même.');});
  body.querySelector('[data-fq-sugg]').addEventListener('click',e=>{const b=e.target instanceof Element?e.target.closest('[data-fq-pick]'):null;if(!b||done)return;input.value=b.dataset.fqPick;submit();});
  body.querySelector('[data-fq-hear]').addEventListener('click',()=>{speak(target);});
  body.querySelector('[data-fq-ok]').addEventListener('click',submit);
  input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit();}});
  input.addEventListener('input',()=>{clearTimeout(idle);if([...normalizeWord(input.value)].length>=[...target].length)idle=setTimeout(submit,1700);});
  timers.push(setTimeout(()=>{try{input.focus();}catch{}},150));
 });
 async function oneWord(target,label){
  ask(label);const heard=say(target);const got=await hearInput(target);if(!alive)return null;await heard;
  const attempt=got.text,res=checkWord(target,attempt);
  if(res.ok){body.innerHTML=`<div class="fw-bravo" aria-live="polite"><span aria-hidden="true">${got.helped?'👍':'🌟'}</span><b>${esc(target)}</b></div>`;ask(got.helped?'Bien choisi ! On le reverra pour l’écrire sans aide.':'Bravo ! Sans faute !');await say('Bravo!');await wait(350);return {ok:true,helped:got.helped};}
  // On lui montre le mot, puis elle le recopie : on retient ce mot pour qu'elle se reprenne.
  body.innerHTML=`<div class="fw-help"><b>${letters(target,res.wrong)}</b></div>${pic(target)}`;ask('Presque ! '+coachTip(target,attempt,res.wrong));
  await say(target);if(!alive)return null;await wait(1200);
  for(let t=1;alive&&t<=MAX_COPY_TRIES;t++){
   ask('Regarde bien le mot, puis recopie-le.');const again=(await hearInput(target,{copy:true,hint:res.wrong}))?.text;if(!alive)return null;
   if(checkWord(target,again).ok){body.innerHTML=`<div class="fw-bravo" aria-live="polite"><span aria-hidden="true">✍️</span><b>${esc(target)}</b></div>`;ask('Bien recopié ! On le retient.');await wait(800);break;}
   ask('Presque… regarde bien les lettres.');await wait(900);
  }
  return {ok:false,helped:got.helped};
 }
 async function runQuiz(list,{retryRound=true}={}){
  const results=[],missed=[];
  for(let i=0;alive&&i<list.length;i++){
   const r=await oneWord(list[i],`Mot ${i+1} sur ${list.length} : écoute et écris.`);if(!r||!alive)return;
   recordAnswer(rec(),list[i],r.ok,today(),{helped:!!r.helped});save();results.push([list[i],r.ok&&!r.helped]);if(!r.ok)missed.push(list[i]);
  }
  if(retryRound&&missed.length&&alive){
   ask(`Je me reprends ! ${missed.length} mot${missed.length>1?'s':''} à réessayer.`);body.innerHTML=`<div class="fw-end fq-retry"><span aria-hidden="true">🔁</span><h2>Je me reprends !</h2><p>On réessaie ${missed.length>1?'les '+missed.length+' mots':'le mot'} que tu as ratés.</p></div>`;await say('On réessaie les mots difficiles!');await wait(700);
   for(let i=0;alive&&i<missed.length;i++){
    const r=await oneWord(missed[i],`Je me reprends : mot ${i+1} sur ${missed.length}.`);if(!r||!alive)return;
    recordAnswer(rec(),missed[i],r.ok,today(),{helped:!!r.helped});save();
   }
  }
  if(!alive)return;
  rec().rounds=(rec().rounds||0)+1;save();
  const first=results.filter(r=>r[1]).length,missedList=missed;
  ask(first>=PASS?'Super quiz ! Tu es une championne !':'Beau travail ! On retient les mots difficiles pour les reprendre.');
  body.innerHTML=`<div class="fw-end"><span aria-hidden="true">${first>=PASS?'🎉':'💪'}</span><h2>${first>=PASS?'Bravo !':'Bon travail !'}</h2><p>${first} mot${first>1?'s':''} sans faute sur ${list.length}.</p>${missedList.length?`<div class="fq-missed"><b>À retenir :</b> ${missedList.map(w=>`<span>${pic(w)}${esc(w)}</span>`).join('')}</div>`:''}<div class="fw-endbtns"><button type="button" class="fw-next" data-fq-quiz>🎯 Un autre quiz</button><button type="button" class="fw-again" data-fq-wall>📋 Le mur des mots</button><button type="button" class="fw-home" data-fq-home>🏠 Retour</button></div></div>`;
  onFinish({first,total:list.length,missed:[...missedList]});
 }
 const start=(onlyReview=false)=>{const list=pickQuiz(words,rec(),QUIZ_SIZE,Math.random,onlyReview);if(!list.length){wall();return;}runQuiz(list);};
 const click=e=>{const b=e.target instanceof Element?e.target.closest('button'):null;if(!b||!alive)return;
  if(b.hasAttribute('data-fq-word')){b.classList.add('say');timers.push(setTimeout(()=>b.classList.remove('say'),900));speak(b.dataset.fqWord);}
  else if(b.hasAttribute('data-fq-filter')){filter=b.dataset.fqFilter;wall();}
  else if(b.hasAttribute('data-fq-quiz'))start(false);
  else if(b.hasAttribute('data-fq-retry')&&!b.disabled)start(true);
  else if(b.hasAttribute('data-fq-wall')){stop();wall();}
  else if(b.hasAttribute('data-fq-home'))onExit();};
 box.addEventListener('click',click);wall();
 return {destroy(){alive=false;timers.forEach(clearTimeout);timers=[];box.removeEventListener('click',click);stop();box.innerHTML='';}};
}
