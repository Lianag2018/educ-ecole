// « Maths et logique » (3e année) : quatre petits jeux ciblés sur ce qui fait perdre des points dans les problèmes écrits :
// compenser dans une addition ou une soustraction, traduire « de moins que / dizaines de plus », vérifier qu'une réponse est possible,
// et chercher la logique d'une suite ou d'une devinette. Questions générées avec une graine : mêmes règles, jamais de données privées.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ML_MODES=Object.freeze([
 {id:'compenser',title:'Compenser',emoji:'⚖️',intro:'Je change un nombre, puis je répare de l’autre côté.'},
 {id:'mots',title:'Les mots du calcul',emoji:'🔍',intro:'« de moins que », « dizaines de plus » : quel calcul se cache ?'},
 {id:'possible',title:'Est-ce possible ?',emoji:'🕵️',intro:'Avant de répondre, je vérifie que ma réponse a du bon sens.'},
 {id:'logique',title:'Suites et devinettes',emoji:'🧩',intro:'Je trouve la règle cachée.'}
]);
export const ML_COUNT=6,ML_PASS=5;
const rng=seed=>{let s=(seed>>>0)||1;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};};
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
// Trois choix différents; la bonne réponse change de place d'une question à l'autre.
function build(r,prompt,right,wrongs,hint,extra={}){
 const set=[String(right)];for(const w of wrongs){const s=String(w);if(!set.includes(s))set.push(s);}
 let k=1;while(set.length<3){const s=String(Number(right)+10*k);if(!set.includes(s))set.push(s);k++;}
 const wrong=set.slice(1,3),pos=int(r,0,2),choices=[...wrong];choices.splice(pos,0,set[0]);
 return {prompt,choices,answer:pos,hint,...extra};
}
const gen={
 compenser(r){
  if(r()<.6){const a=int(r,24,78),k=a%10>=6?10-a%10:int(r,1,3),b=int(r,k+8,49);
   return build(r,`${a} + ${b} = ${a+k} + ?`,b-k,[b+k,b],`J’ajoute ${k} à ${a}. Pour que le total ne change pas, j’enlève ${k} de l’autre côté : ${b} − ${k} = ${b-k}.`,{kind:'add',total:a+b});}
  const a=int(r,52,98),b=int(r,13,39),k=int(r,1,3);
  return build(r,`${a} − ${b} = ${a-k} − ?`,b-k,[b+k,b],`Dans une soustraction, on change les deux nombres du même côté : −${k} et −${k}. ${b} − ${k} = ${b-k}.`,{kind:'sub',total:a-b});
 },
 mots(r){
  const t=int(r,0,3);
  if(t===0){const y=int(r,30,90),x=int(r,2,9);return build(r,`${x} de moins que ${y}`,y-x,[y+x,x],`« de moins que » : je pars de ${y} et j’enlève ${x}. ${y} − ${x} = ${y-x}.`);}
  if(t===1){const y=int(r,21,79),n=int(r,2,4);return build(r,`${n} dizaines de plus que ${y}`,y+10*n,[y+n,y+n*100],`Une dizaine, c’est 10. ${n} dizaines = ${10*n}. ${y} + ${10*n} = ${y+10*n}.`);}
  if(t===2){const a=int(r,12,60),b=int(r,5,a-3);return build(r,`la différence entre ${a} et ${b}`,a-b,[a+b,b],`« différence » : je compare les deux nombres, je soustrais. ${a} − ${b} = ${a-b}.`);}
  const a=int(r,12,60),b=int(r,5,39);return build(r,`la somme de ${a} et ${b}`,a+b,[a-b,a+b+10],`« somme » : j’additionne. ${a} + ${b} = ${a+b}.`);
 },
 possible(r){
  if(r()<.5){const B=int(r,60,200),s=int(r,20,Math.min(B-5,120)),ok=r()<.5,rest=ok?B-s:B+int(r,20,900);
   const q={prompt:`Tu as ${fmt(B)} $. Tu dépenses ${fmt(s)} $. Ton calcul dit : il te reste ${fmt(rest)} $. Est-ce possible ?`,choices:['Oui, c’est possible','Non, c’est impossible'],answer:ok?0:1,
    hint:ok?`Oui : ${fmt(B)} − ${fmt(s)} = ${fmt(B-s)}, ça reste plus petit que ce que tu avais.`:`Non : après avoir dépensé, il te reste moins que ${fmt(B)} $. Refais le calcul.`};
   if(r()<.5){q.choices.reverse();q.answer=1-q.answer;}return q;}
  const a=int(r,41,89),b=int(r,11,39),near=Math.round(a/10)*10+Math.round(b/10)*10;
  return build(r,`${a} + ${b} fait environ…`,near,[Math.abs(Math.round(a/10)*10-Math.round(b/10)*10)||10,near+50],`J’arrondis à la dizaine : ${Math.round(a/10)*10} + ${Math.round(b/10)*10} = ${near}. Ma réponse doit être proche de ça.`);
 },
 logique(r){
  const t=int(r,0,2);
  if(t===0){const d=[2,3,5,10,20][int(r,0,4)],s=int(r,1,30),up=r()<.7,seq=[0,1,2,3].map(i=>up?s+d*i:s+d*10-d*i),next=up?seq[3]+d:seq[3]-d;
   return build(r,`${seq.join(', ')}, ?`,next,[next+(up?1:-1),seq[3]],`Entre chaque nombre, ${up?'j’ajoute':'j’enlève'} ${d}. Alors ${seq[3]} ${up?'+':'−'} ${d} = ${next}.`);}
  if(t===1){const s=int(r,1,5),seq=[s,s*2,s*4,s*8],next=s*16;return build(r,`${seq.join(', ')}, ?`,next,[seq[3]+s*8-s,seq[3]+seq[0]],`Chaque nombre est le double du précédent : ${seq[3]} × 2 = ${next}.`);}
  for(let tries=0;tries<200;tries++){
   const m=int(r,10,60),pair=r()<.5,big=r()<.5,pool=new Set();while(pool.size<3)pool.add(int(r,Math.max(2,m-15),m+15));
   const nums=[...pool].filter(n=>n!==m),ok=nums.filter(n=>(n%2===0)===pair&&(big?n>m:n<m));
   if(nums.length===3&&ok.length===1)return build(r,`Je suis un nombre ${pair?'pair':'impair'}, ${big?'plus grand':'plus petit'} que ${m}. Qui suis-je ?`,ok[0],nums.filter(n=>n!==ok[0]),`${pair?'Pair':'Impair'} (fini par ${pair?'0, 2, 4, 6 ou 8':'1, 3, 5, 7 ou 9'}) et ${big?'plus grand':'plus petit'} que ${m} : c’est ${ok[0]}.`);
  }
  return build(r,'8, 10, 12, ?',14,[13,16],'J’ajoute 2 chaque fois.');
 }
};
export function makeQuestions(mode,n=ML_COUNT,seed=1){
 const g=gen[mode];if(!g)return [];const r=rng(seed*7919+mode.length*31);const out=[],seen=new Set();let guard=0;
 while(out.length<n&&guard++<200){const q=g(r);if(seen.has(q.prompt))continue;seen.add(q.prompt);out.push(q);}
 return out;
}

// ---- Problème en tableau : indices -> prix de chaque article -> total des obligatoires -> reste -> que peut-on acheter ? ----
export const ML_TABLE=Object.freeze({id:'tableau',title:'Problème en tableau',emoji:'📋',intro:'Je remplis mon tableau, un indice à la fois, puis je trouve ce qui reste.'});
const THEMES=[
 {who:'Léa',sport:'la natation',must:['maillot de bain','lunettes','bonnet'],opt:['serviette','sac','gourde']},
 {who:'Noah',sport:'le hockey',must:['casque','gants','bâton'],opt:['rondelle','sac','gourde']},
 {who:'Mia',sport:'la danse',must:['justaucorps','collants','chaussons'],opt:['sac','bouteille','bandeau']},
 {who:'Eli',sport:'le ski',must:['casque','lunettes','gants'],opt:['tuque','cache-cou','bouteille']}
];
export function makeTableProblem(seed=1){
 const r=rng(seed*104729+17),th=THEMES[Math.floor(r()*THEMES.length)];
 for(let tries=0;tries<500;tries++){
  const y=int(r,30,60),x=int(r,2,9),p1=y-x;
  const parts=Array.from({length:6},()=>int(r,2,10)),p2=parts.reduce((a,b)=>a+b,0);if(p2<25||p2>45)continue;
  const N=int(r,1,3),p3=p1+10*N,total=p1+p2+p3;
  const d=int(r,10,40),a=int(r,10,25),b=int(r,5,20),lo=int(r,8,26),hi=lo+int(r,4,6),evens=[];for(let e=lo+1;e<hi;e++)if(e%2===0)evens.push(e);
  const rest=int(r,18,34);
  const opts=[{price:d,range:null},{price:a+b,range:null},{price:null,range:evens}];
  const fits=opts.map(o=>o.range?(o.range.every(e=>e<=rest)?true:o.range.every(e=>e>rest)?false:null):o.price<=rest);
  if(fits.includes(null)||!fits.includes(true)||!fits.includes(false))continue;
  const items=[
   {name:th.must[0],clue:`${x} $ de moins que ${y} $`,price:p1,must:true,hint:`« de moins que » : j’enlève. ${y} − ${x} = ${p1}.`},
   {name:th.must[1],clue:parts.join(' + '),price:p2,must:true,hint:`J’additionne tout : ${parts.join(' + ')} = ${p2}. Je peux grouper les paires qui font 10.`},
   {name:th.must[2],clue:`${N} ${N>1?'dizaines':'dizaine'} de plus que l’article 1`,price:p3,must:true,hint:`${N} ${N>1?'dizaines':'dizaine'} = ${10*N}. L’article 1 coûte ${p1}. ${p1} + ${10*N} = ${p3}.`},
   {name:th.opt[0],clue:`${d} $`,price:d,must:false,hint:`Le prix est écrit : ${d} $.`},
   {name:th.opt[1],clue:`${a} $ + ${b} $`,price:a+b,must:false,hint:`${a} + ${b} = ${a+b}.`},
   {name:th.opt[2],clue:`un nombre pair entre ${lo} $ et ${hi} $`,price:null,range:evens,must:false,hint:`Pair : fini par 0, 2, 4, 6 ou 8. Entre ${lo} et ${hi} : ${evens.join(' ou ')}.`}
  ];
  return {who:th.who,sport:th.sport,budget:total+rest,items,total,rest,affordable:[0,1,2].filter(k=>fits[k]).map(k=>th.opt[k])};
 }
 return null;
}
export const tableCellOk=(it,v)=>it.range?it.range.includes(v):v===it.price;
export const newMathLogicRecord=()=>({done:{}});
export const mathLogicDone=(rec,id)=>(rec?.done?.[id]?.best||0)>=ML_PASS;
export const mathLogicMarkup=()=>`<section class="fw fq mf ml" data-ml aria-label="Maths et logique"></section>`;
export function mountMathLogic(root,{record,save=()=>{},speak,stop=()=>{},onFinish=()=>{},onExit=()=>{},board=null}={}){
 const box=root.querySelector('[data-ml]');if(!box)return {destroy(){}};
 let alive=true,round=0;const timers=[];
 box.innerHTML=`<div class="fw-card"><div class="fw-top"><span class="fw-owl" aria-hidden="true">🦉</span><p class="fw-bubble" role="status" data-ml-msg></p></div><div class="fq-body" data-ml-body></div><p class="hub-more"><button type="button" data-ml-exit>‹ Mon monde</button></p></div>`;
 const card=box.querySelector('.fw-card'),body=box.querySelector('[data-ml-body]'),msg=box.querySelector('[data-ml-msg]'),ask=t=>{msg.textContent=t;},say=t=>{try{Promise.resolve(speak?.(t)).catch(()=>{});}catch{}};
 box.querySelector('[data-ml-exit]').addEventListener('click',()=>{stop();onExit();});
 const rec=()=>record();
 // Tableau de travail (stylet) à côté du jeu : un nouveau papier à chaque question.
 const wb=board?board(card):null;
 const menu=()=>{ask('Choisis un jeu. Prends ton temps : on réfléchit avant de répondre !');
  body.innerHTML=`<div class="mf-grid">${[...ML_MODES,ML_TABLE].map(m=>`<div class="mf-cell"><button type="button" class="mf-card${mathLogicDone(rec(),m.id)?' done':''}" data-ml-mode="${m.id}"><span class="mf-ic" aria-hidden="true">${m.emoji}</span>${esc(m.title)}${mathLogicDone(rec(),m.id)?'<i aria-hidden="true">★</i>':''}</button></div>`).join('')}</div>`;
  body.querySelectorAll('[data-ml-mode]').forEach(b=>b.addEventListener('click',()=>play(b.dataset.mlMode)));};
 function play(id){
  if(id==='tableau')return playTable();
  const mode=ML_MODES.find(m=>m.id===id),qs=makeQuestions(id,ML_COUNT,(rec().done[id]?.plays||0)+1+round++);let i=0,good=0;
  const show=()=>{
   if(!alive)return;if(i>=qs.length)return end();
   const q=qs[i];let missed=false;wb?.clear?.();ask(`${mode.title} · question ${i+1} sur ${qs.length}`);say(q.prompt);
   body.innerHTML=`<div class="mf-q"><span class="mf-qw mf-qw-sub">${esc(mode.title.toUpperCase())}</span><p class="mf-qtext">${esc(q.prompt)}</p></div><div class="mf-opts">${q.choices.map((c,k)=>`<button type="button" class="mf-opt" data-ml-opt="${k}">${esc(c)}</button>`).join('')}</div><p class="mf-note-hint" data-ml-hint role="status"></p>`;
   const hint=body.querySelector('[data-ml-hint]');
   body.querySelectorAll('[data-ml-opt]').forEach(b=>b.addEventListener('click',()=>{
    if(!alive)return;const k=Number(b.dataset.mlOpt);
    if(k===q.answer){b.classList.add('good');if(!missed)good++;ask(missed?'Bien trouvé ! Lis l’explication.':'Bravo !');hint.textContent=q.hint;say(q.hint);
     body.querySelectorAll('[data-ml-opt]').forEach(x=>{x.disabled=true;});
     const nx=document.createElement('button');nx.type='button';nx.className='mf-opt';nx.textContent='Suivant ▶';nx.addEventListener('click',()=>{stop();i++;show();});body.appendChild(nx);}
    else{missed=true;b.classList.add('bad');b.disabled=true;ask('Pas tout à fait. Essaie encore, tu peux le faire !');hint.textContent='Indice : '+q.hint.split('.')[0]+'.';}
   }));
  };
  const end=()=>{
   const r=rec(),prev=r.done[id]||{best:0,plays:0},passed=good>=ML_PASS;r.done[id]={best:Math.max(prev.best||0,good),plays:(prev.plays||0)+1};save();
   ask(passed?'Bravo ! Tu as réussi ce jeu !':'Beau travail. Recommence quand tu veux : tu vas encore progresser.');
   body.innerHTML=`<div class="mf-ref"><span class="mf-note" aria-hidden="true">${passed?'🌟':'🌱'}</span><p>${good} sur ${qs.length}</p><button type="button" class="mf-opt" data-ml-again>Rejouer</button><button type="button" class="mf-opt" data-ml-menu>Les autres jeux</button></div>`;
   body.querySelector('[data-ml-again]').addEventListener('click',()=>play(id));body.querySelector('[data-ml-menu]').addEventListener('click',menu);
   onFinish({id,good,total:qs.length,passed});
  };
  ask(mode.intro);body.innerHTML=`<div class="mf-ref"><span class="mf-note" aria-hidden="true">${mode.emoji}</span><p>${esc(mode.intro)}</p><button type="button" class="mf-opt" data-ml-go>Je commence</button></div>`;
  body.querySelector('[data-ml-go]').addEventListener('click',show);
 }
 // Problème en tableau : un indice par article, puis total, reste et choix final. Chaque étape juste du premier coup compte.
 let tableRound=0;
 function playTable(){
  const prob=makeTableProblem((rec().done.tableau?.plays||0)+1+tableRound++);if(!prob)return menu();
  let step=1,good=0;const wrongOnce=new Set();wb?.clear?.();
  const intro=`${prob.who} veut s’inscrire à ${prob.sport}. Il lui faut obligatoirement : ${prob.items.filter(x=>x.must).map(x=>x.name).join(', ')}. Le budget est de ${fmt(prob.budget)} $. S’il reste de l’argent, il pourra acheter un autre article.`;
  const msgWrong='Pas tout à fait. Lis l’indice et refais ton calcul sur le tableau.';
  const score=(key,ok)=>{if(ok){if(!wrongOnce.has(key))good++;}else wrongOnce.add(key);};
  const tableHtml=()=>`<table class="ml-table"><thead><tr><th>Article</th><th>Indice</th><th>Prix</th></tr></thead><tbody>${prob.items.map((it,k)=>`<tr class="${it.must?'must':''}"><td>${k+1}. ${esc(it.name)}${it.must?' *':''}</td><td>${esc(it.clue)}</td><td><input class="ml-in" inputmode="numeric" pattern="[0-9]*" autocomplete="off" data-ml-cell="${k}" aria-label="Prix de ${esc(it.name)}"> $</td></tr>`).join('')}</tbody></table><p class="ml-note">* article obligatoire</p>`;
  const stepPrices=()=>{ask('Étape 1 · Remplis le prix de chaque article.');say(intro);
   body.innerHTML=`<div class="ml-story"><p>${esc(intro)}</p></div>${tableHtml()}<p class="mf-note-hint" data-ml-hint role="status"></p><button type="button" class="mf-opt" data-ml-check>Vérifier mon tableau</button>`;
   const hint=body.querySelector('[data-ml-hint]');
   body.querySelector('[data-ml-check]').addEventListener('click',()=>{
    let all=true;const msgs=[];
    prob.items.forEach((it,k)=>{const inp=body.querySelector(`[data-ml-cell="${k}"]`);if(inp.disabled)return;if(inp.value.trim()===''){all=false;msgs.push(`${k+1}. Écris un prix.`);return;}const v=Number(inp.value.replace(/\s/g,''));const ok=inp.value.trim()!==''&&tableCellOk(it,v);
     inp.classList.toggle('good',ok);inp.classList.toggle('bad',!ok);score('c'+k,ok);if(ok)inp.disabled=true;else{all=false;msgs.push(`${k+1}. ${it.hint.split('.')[0]}.`);}});
    if(all){ask('Tableau complet ! Bravo.');hint.textContent='';stepTotal();}else{ask(msgWrong);hint.textContent='Indices : '+msgs.slice(0,2).join(' ');}
   });};
  const numberStep=(label,question,answer,hintText,key,next)=>{ask(label);say(question);
   body.innerHTML=`<div class="ml-story"><p>${esc(question)}</p></div><input class="ml-in ml-big" inputmode="numeric" pattern="[0-9]*" autocomplete="off" data-ml-num aria-label="Ma réponse"> $<p class="mf-note-hint" data-ml-hint role="status"></p><button type="button" class="mf-opt" data-ml-check>Vérifier</button>`;
   const inp=body.querySelector('[data-ml-num]'),hint=body.querySelector('[data-ml-hint]');
   body.querySelector('[data-ml-check]').addEventListener('click',()=>{const ok=Number(inp.value.replace(/\s/g,''))===answer&&inp.value.trim()!=='';score(key,ok);
    if(ok){inp.classList.add('good');ask('Bravo !');hint.textContent=hintText;say(hintText);const nx=document.createElement('button');nx.type='button';nx.className='mf-opt';nx.textContent='Suivant ▶';nx.addEventListener('click',()=>{stop();next();});body.appendChild(nx);body.querySelector('[data-ml-check]').disabled=true;inp.disabled=true;}
    else{inp.classList.add('bad');ask(msgWrong);hint.textContent='Indice : '+hintText.split('.')[0]+'.';}});};
  const stepTotal=()=>{const must=prob.items.filter(x=>x.must);numberStep('Étape 2 · Combien coûtent les articles obligatoires ?',`Additionne les prix des articles obligatoires : ${must.map(x=>x.price).join(' + ')}. Combien coûtent-ils en tout ?`,prob.total,`${must.map(x=>x.price).join(' + ')} = ${prob.total}.`,'total',stepRest);};
  const stepRest=()=>numberStep('Étape 3 · Combien reste-t-il ?',`Le budget est de ${fmt(prob.budget)} $. Les articles obligatoires coûtent ${prob.total} $. Combien reste-t-il ?`,prob.rest,`${fmt(prob.budget)} − ${prob.total} = ${prob.rest}. Ça a du bon sens : le reste est plus petit que le budget.`,'rest',stepChoice);
  const stepChoice=()=>{const opts=prob.items.filter(x=>!x.must);ask('Étape 4 · Que peut-il acheter avec ce qui reste ?');say(`Il reste ${prob.rest} dollars. Quels articles peut-il acheter ?`);
   body.innerHTML=`<div class="ml-story"><p>Il reste ${prob.rest} $. Touche les articles qu’il peut acheter (il peut en choisir un seul, mais ils doivent coûter ${prob.rest} $ ou moins).</p></div><div class="mf-opts">${opts.map((o,k)=>`<button type="button" class="mf-opt" aria-pressed="false" data-ml-pick="${k}">${esc(o.name)} (${esc(o.clue)})</button>`).join('')}</div><p class="mf-note-hint" data-ml-hint role="status"></p><button type="button" class="mf-opt" data-ml-check>Vérifier</button>`;
   const picks=new Set();body.querySelectorAll('[data-ml-pick]').forEach(b=>b.addEventListener('click',()=>{const k=Number(b.dataset.mlPick);if(picks.has(k))picks.delete(k);else picks.add(k);b.setAttribute('aria-pressed',String(picks.has(k)));b.classList.toggle('picked',picks.has(k));}));
   const hint=body.querySelector('[data-ml-hint]');
   body.querySelector('[data-ml-check]').addEventListener('click',()=>{const chosen=[...picks].map(k=>opts[k].name).sort().join('|'),want=[...prob.affordable].sort().join('|'),ok=chosen===want;score('choice',ok);
    if(ok){ask('Bravo ! Tu as trouvé.');hint.textContent=`Il peut acheter : ${prob.affordable.join(', ')}. Les autres coûtent plus que ${prob.rest} $.`;say(hint.textContent);endTable();}
    else{ask(msgWrong);hint.textContent=`Compare chaque prix à ${prob.rest} $ : un article qui coûte plus que ce qui reste est trop cher.`;}});};
  const endTable=()=>{const nxt=document.createElement('button');nxt.type='button';nxt.className='mf-opt';nxt.textContent='Terminer ▶';nxt.addEventListener('click',()=>{stop();
    const total=9,passed=good>=7,r=rec(),prev=r.done.tableau||{best:0,plays:0},scaled=Math.round(good*ML_COUNT/total);r.done.tableau={best:Math.max(prev.best||0,scaled),plays:(prev.plays||0)+1};save();
    ask(passed?'Bravo ! Tu as réussi ce problème !':'Beau travail. Recommence quand tu veux : tu vas encore progresser.');
    body.innerHTML=`<div class="mf-ref"><span class="mf-note" aria-hidden="true">${passed?'🌟':'🌱'}</span><p>${good} sur ${total}</p><button type="button" class="mf-opt" data-ml-again>Un autre problème</button><button type="button" class="mf-opt" data-ml-menu>Les autres jeux</button></div>`;
    body.querySelector('[data-ml-again]').addEventListener('click',playTable);body.querySelector('[data-ml-menu]').addEventListener('click',menu);onFinish({id:'tableau',good,total,passed:passed&&true});});body.appendChild(nxt);body.querySelector('[data-ml-check]').disabled=true;};
  stepPrices();
 }

 menu();
 return {destroy(){alive=false;timers.forEach(clearTimeout);stop();wb?.destroy?.();}};
}
