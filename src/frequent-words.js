// Mots fréquents : 4 étapes qui s'enchaînent toutes seules (je regarde, je dis, je trace, j'écris), puis le mot se cache et l'enfant l'écrit.
// Étape 1 : le mot est dit, chaque syllabe s'allume et se dit. Étape 2 : trois ronds se remplissent, l'enfant lit à voix haute.
// Étape 3 : l'enfant DESSINE sur les lettres (doigt ou Apple Pencil) : à la fin du tracé on passe tout de suite à la suite.
// Étape 4 : le mot disparaît; l'enfant l'écrit de mémoire et peut le revoir 2 fois. Aucune note, aucun diagnostic.
import {syllabify} from './syllables.js';
import {coachTip} from './coach.js';
import {checkWord,normalizeWord} from './magic-dictation.js';
import {nadonWords,giassonWords} from './word-challenge.js';
import {wordPicture} from './word-pictures.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const FREQUENT_BATCH=5,MAX_TRIES=3,MAX_PEEKS=2,PEEK_MS=2600,TRACE_PASS=0.6;
// Liana (3e année) : on enlève les mots trop faciles (petits mots, mots courts réguliers). On garde les mots de 6 lettres et plus
// et les mots courts qui piègent l'orthographe (féminins, lettres doubles, lettres muettes, accents).
const TRICKY=new Set('amour aussi après belle bleue bonne brune chère école elles faire fille frère jaune jeudi noire pomme terre verte autre cette comme leurs votre blanc grand petit trois chien cinq faim huit sœur yeux fête mère père tête pied'.split(' '));
export const hardFrequentWords=()=>[...new Set([...nadonWords,...giassonWords])].filter(w=>[...w].length>=6||TRICKY.has(w));
const byLength=list=>[...list].sort((a,b)=>[...a].length-[...b].length||a.localeCompare(b,'fr'));
export const frequentListFor=older=>byLength(older?hardFrequentWords():nadonWords);
export const frequentMarkup=()=>`<section class="fw" data-fw aria-label="Mots fréquents"></section>`;

// --- Tracé : une grille légère des pixels des lettres; on la « peint » avec le doigt et on mesure la part recouverte. ---
export const GRID_W=160;
export function maskFromAlpha(alpha,w,h,threshold=128){const m=new Uint8Array(w*h);let n=0;for(let i=0;i<w*h;i++)if(alpha[i]>=threshold){m[i]=1;n++;}return {m,w,h,n};}
export function paintDisk(cov,w,h,cx,cy,r){
 const x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(w-1,Math.ceil(cx+r)),y0=Math.max(0,Math.floor(cy-r)),y1=Math.min(h-1,Math.ceil(cy+r)),r2=r*r;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy<=r2)cov[y*w+x]=1;}
}
export function paintSegment(cov,w,h,x0,y0,x1,y1,r){
 const d=Math.hypot(x1-x0,y1-y0),steps=Math.max(1,Math.ceil(d/Math.max(0.5,r/2)));
 for(let s=0;s<=steps;s++)paintDisk(cov,w,h,x0+(x1-x0)*s/steps,y0+(y1-y0)*s/steps,r);
}
export function coverage(mask,cov){if(!mask.n)return 1;let c=0;for(let i=0;i<mask.m.length;i++)if(mask.m[i]&&cov[i])c++;return c/mask.n;}

const FONT='800 100px "Trebuchet MS","Arial Rounded MT Bold","Helvetica Neue",Arial,sans-serif';
function drawWord(ctx,word,w,h,fill,stroke,dash,lineW){
 ctx.save();ctx.font=FONT;const base=ctx.measureText(word).width||1,fs=Math.min(h*0.82,100*(w*0.92)/base);
 ctx.font=FONT.replace('100px',fs+'px');ctx.textAlign='center';ctx.textBaseline='middle';
 if(fill){ctx.fillStyle=fill;ctx.fillText(word,w/2,h/2+fs*0.04);}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lineW;ctx.setLineDash(dash||[]);ctx.lineJoin='round';ctx.strokeText(word,w/2,h/2+fs*0.04);}
 ctx.restore();
}
// Monte le tableau de tracé; renvoie {clear,destroy,progress}. onDone() est appelé une seule fois quand le tracé est assez complet.
function traceBoard(host,word,{onProgress=()=>{},onDone=()=>{}}={}){
 const cssW=Math.max(260,Math.min(host.clientWidth||620,680)),cssH=Math.round(Math.min(260,cssW*0.42)),dpr=Math.min(2,globalThis.devicePixelRatio||1);
 host.innerHTML=`<div class="fw-trace" style="height:${cssH}px"><canvas class="fw-base" width="${Math.round(cssW*dpr)}" height="${Math.round(cssH*dpr)}"></canvas><canvas class="fw-ink" width="${Math.round(cssW*dpr)}" height="${Math.round(cssH*dpr)}" aria-label="Dessine sur les lettres du mot"></canvas></div>`;
 const base=host.querySelector('.fw-base'),ink=host.querySelector('.fw-ink'),bctx=base.getContext('2d'),ictx=ink.getContext('2d');
 for(const c of [base,ink]){c.style.width=cssW+'px';c.style.height=cssH+'px';}
 bctx.scale(dpr,dpr);ictx.scale(dpr,dpr);
 drawWord(bctx,word,cssW,cssH,'#f1ecff','#8b72d8',[10,8],4);
 const gw=GRID_W,gh=Math.max(20,Math.round(cssH/cssW*GRID_W)),off=document.createElement('canvas');off.width=gw;off.height=gh;
 const octx=off.getContext('2d',{willReadFrequently:true});drawWord(octx,word,gw,gh,'#000',null,null,0);
 const data=octx.getImageData(0,0,gw,gh).data,alpha=new Uint8Array(gw*gh);for(let i=0;i<gw*gh;i++)alpha[i]=data[i*4+3];
 const mask=maskFromAlpha(alpha,gw,gh),cov=new Uint8Array(gw*gh),BRUSH=Math.max(20,Math.round(cssW*0.05)),R=BRUSH/2*(gw/cssW)*1.1;
 let drawing=false,last=null,hue=270,finished=false,alive=true;
 const pos=e=>{const b=ink.getBoundingClientRect();return {x:(e.clientX-b.left)*cssW/b.width,y:(e.clientY-b.top)*cssH/b.height};};
 const seg=(a,b)=>{ictx.strokeStyle=`hsl(${hue} 85% 56%)`;hue=(hue+5)%360;ictx.lineWidth=BRUSH;ictx.lineCap='round';ictx.lineJoin='round';ictx.beginPath();ictx.moveTo(a.x,a.y);ictx.lineTo(b.x,b.y);ictx.stroke();
  paintSegment(cov,gw,gh,a.x*gw/cssW,a.y*gh/cssH,b.x*gw/cssW,b.y*gh/cssH,R);
  const c=coverage(mask,cov);onProgress(Math.min(1,c/TRACE_PASS));if(!finished&&c>=TRACE_PASS){finished=true;onDone();}};
 const down=e=>{if(!alive||finished)return;e.preventDefault();drawing=true;last=pos(e);try{ink.setPointerCapture(e.pointerId);}catch{}seg(last,last);};
 const move=e=>{if(!drawing||!alive||finished)return;e.preventDefault();const p=pos(e);seg(last,p);last=p;};
 const up=()=>{drawing=false;last=null;};
 ink.addEventListener('pointerdown',down);ink.addEventListener('pointermove',move);ink.addEventListener('pointerup',up);ink.addEventListener('pointercancel',up);
 return {
  clear(){cov.fill(0);ictx.clearRect(0,0,cssW,cssH);finished=false;onProgress(0);},
  progress:()=>Math.min(1,coverage(mask,cov)/TRACE_PASS),
  destroy(){alive=false;ink.removeEventListener('pointerdown',down);ink.removeEventListener('pointermove',move);ink.removeEventListener('pointerup',up);ink.removeEventListener('pointercancel',up);}
 };
}
const STEPS=[['👀','Je regarde'],['🗣️','Je dis'],['✏️','Je trace'],['🧠','J’écris']];
const sylsOf=w=>{const s=syllabify(w);return s.length>1&&s.join('')===w?s:[w];};
const picHtml=w=>wordPicture(w)?`<div class="fw-pic" aria-hidden="true">${wordPicture(w)}</div>`:'';
const chips=(w,lit=-1)=>sylsOf(w).map((s,k)=>`<span class="fw-syl s${k%2}${k===lit?' lit':''}" data-fw-syl="${k}">${esc(s)}</span>`).join('');
const letters=(w,wrong=[])=>[...w].map((c,i)=>`<span class="fw-l${wrong.includes(i)?' bad':''}">${esc(c)}</span>`).join('');

export function mountFrequent(root,{words,speak,stop=()=>{},onWordDone=()=>{},onFinish=()=>{},onNext=()=>{},onAgain=()=>{},onExit=()=>{}}){
 const box=root.querySelector('[data-fw]');if(!box)return {destroy(){}};
 let alive=true,timers=[],board=null;
 const wait=ms=>new Promise(r=>{const t=setTimeout(r,ms);timers.push(t);});
 const say=text=>Promise.race([Promise.resolve().then(()=>speak(text)).catch(()=>{}),wait(Math.max(2200,String(text).length*160))]);
 box.innerHTML=`<div class="fw-card"><div class="fw-top"><span class="fw-owl" aria-hidden="true">🦉</span><p class="fw-bubble" role="status" data-fw-msg></p></div>
  <ol class="fw-steps" data-fw-steps>${STEPS.map(([i,l],k)=>`<li data-fw-step="${k}"><span aria-hidden="true">${i}</span><b>${l}</b></li>`).join('')}</ol>
  <div class="fw-stage" data-fw-stage></div><div class="fw-dots" data-fw-dots aria-hidden="true"></div></div>`;
 const stage=box.querySelector('[data-fw-stage]'),msg=box.querySelector('[data-fw-msg]'),dots=box.querySelector('[data-fw-dots]');
 const results=[];
 const setDots=i=>{dots.innerHTML=words.map((_,k)=>`<i class="${results[k]==='ok'?'done':results[k]==='review'?'review':k===i?'now':''}">${results[k]==='ok'?'⭐':''}</i>`).join('');};
 const setStep=k=>box.querySelectorAll('[data-fw-step]').forEach(li=>{const n=Number(li.dataset.fwStep);li.className=n<k?'done':n===k?'now':'';});
 const ask=text=>{msg.textContent=text;};
 const killBoard=()=>{board?.destroy();board=null;};
 async function watch(target){ // étape 1 : automatique
  setStep(0);ask('Regarde bien et écoute le mot !');
  const syls=sylsOf(target);stage.innerHTML=`${picHtml(target)}<div class="fw-big" data-fw-big>${chips(target)}</div>`;
  const big=stage.querySelector('[data-fw-big]');
  await say(target);if(!alive)return false;
  if(syls.length>1)for(let k=0;k<syls.length;k++){big.innerHTML=chips(target,k);await say(syls[k]);if(!alive)return false;await wait(150);}
  big.innerHTML=chips(target);await say(target);await wait(250);return alive;
 }
 async function readAloud(target){ // étape 2 : automatique (trois ronds qui se remplissent)
  setStep(1);ask('À toi ! Lis le mot à voix haute, trois fois.');
  stage.innerHTML=`${picHtml(target)}<div class="fw-big">${chips(target)}</div><div class="fw-balls" data-fw-balls><i></i><i></i><i></i></div>`;
  const balls=[...stage.querySelectorAll('[data-fw-balls] i')],each=Math.max(1700,[...target].length*260);
  for(const b of balls){await wait(each);if(!alive)return false;b.classList.add('on');}
  await wait(350);return alive;
 }
 function trace(target){ // étape 3 : l'enfant dessine sur les lettres; la suite arrive toute seule
  setStep(2);ask('Dessine sur les lettres avec ton doigt (ou ton crayon) !');
  stage.innerHTML=`<div data-fw-board></div><div class="fw-meter" aria-hidden="true"><i data-fw-meter></i></div><div class="fw-tools"><button type="button" class="fw-small" data-fw-clear>↺ Effacer</button><button type="button" class="fw-small" data-fw-skip hidden>Passer ➡</button></div>`;
  const meter=stage.querySelector('[data-fw-meter]'),skip=stage.querySelector('[data-fw-skip]');
  return new Promise(resolve=>{
   let ended=false;const end=ok=>{if(ended)return;ended=true;killBoard();resolve(ok);};
   board=traceBoard(stage.querySelector('[data-fw-board]'),target,{onProgress:p=>{meter.style.width=Math.round(p*100)+'%';},onDone:()=>{ask('Bravo, tu as tout tracé !');timers.push(setTimeout(()=>end(true),700));}});
   stage.querySelector('[data-fw-clear]').addEventListener('click',()=>board?.clear());
   skip.addEventListener('click',()=>end(true));timers.push(setTimeout(()=>{skip.hidden=false;},25000));
  });
 }
 function write(target,peeks){ // étape 4 : le mot est caché; deux coups d'œil permis
  setStep(3);ask('Abracadabra… le mot a disparu ! Écris-le de mémoire.');
  stage.innerHTML=`<div class="fw-paper"><div class="fw-peek" data-fw-peek hidden></div><input class="fw-line" data-fw-input type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Écris le mot" placeholder="✏️"><div class="fw-row"><button type="button" class="fw-eye" data-fw-eye>👀 Revoir le mot <b data-fw-left>${MAX_PEEKS-peeks.used}</b></button><button type="button" class="fw-ok" data-fw-ok>✔ J’ai fini</button></div></div>`;
  const input=stage.querySelector('[data-fw-input]'),peek=stage.querySelector('[data-fw-peek]'),eye=stage.querySelector('[data-fw-eye]'),left=stage.querySelector('[data-fw-left]');
  if(peeks.used>=MAX_PEEKS)eye.disabled=true;
  return new Promise(resolve=>{
   let done=false,idle=null;
   const submit=()=>{if(done||!alive)return;if(!normalizeWord(input.value))return;done=true;clearTimeout(idle);resolve(input.value);};
   eye.addEventListener('click',()=>{if(peeks.used>=MAX_PEEKS||!alive)return;peeks.used++;left.textContent=String(MAX_PEEKS-peeks.used);if(peeks.used>=MAX_PEEKS)eye.disabled=true;
    peek.innerHTML=chips(target);peek.hidden=false;timers.push(setTimeout(()=>{peek.hidden=true;try{input.focus();}catch{}},PEEK_MS));});
   input.addEventListener('input',()=>{clearTimeout(idle);if([...normalizeWord(input.value)].length>=[...target].length)idle=setTimeout(submit,1500);});
   input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit();}});
   stage.querySelector('[data-fw-ok]').addEventListener('click',submit);
   timers.push(setTimeout(()=>{try{input.focus();}catch{}},150));
  });
 }
 async function oneWord(i){
  const target=normalizeWord(words[i]);setDots(i);const peeks={used:0};
  for(let tries=1;alive&&tries<=MAX_TRIES;tries++){
   if(tries===1){if(!await watch(target))return;if(!await readAloud(target))return;}
   if(!await trace(target))return;if(!alive)return;
   const attempt=await write(target,peeks);if(!alive)return;
   const res=checkWord(target,attempt);
   if(res.ok){stage.innerHTML=`<div class="fw-bravo" aria-live="polite"><span aria-hidden="true">🌟</span><b>${chips(target)}</b></div>`;ask('Bravo ! Tu l’as écrit sans le voir !');results[i]='ok';setDots(i);onWordDone(target,true,tries);await say('Bravo!');await wait(450);return;}
   if(tries>=MAX_TRIES){stage.innerHTML=`<div class="fw-help"><b>${letters(target)}</b></div>`;ask('On le reverra bientôt. '+coachTip(target,attempt,res.wrong));results[i]='review';setDots(i);onWordDone(target,false,tries);await say(target);await wait(1000);return;}
   stage.innerHTML=`<div class="fw-help"><b>${letters(target,res.wrong)}</b></div>`;ask('Presque ! '+coachTip(target,attempt,res.wrong));
   await say(target);if(!alive)return;await wait(900);ask('On trace encore une fois, puis on réessaie.');await wait(700);
  }
 }
 (async()=>{
  for(let i=0;alive&&i<words.length;i++)await oneWord(i);
  if(!alive)return;
  const good=results.filter(r=>r==='ok').length;setDots(-1);setStep(4);ask(good===words.length?'Tu as tout écrit de mémoire ! Quelle championne !':'Beau travail ! Les mots à revoir reviendront bientôt.');
  stage.innerHTML=`<div class="fw-end"><span aria-hidden="true">🎉</span><h2>Bravo !</h2><p>${good} mot${good>1?'s':''} écrit${good>1?'s':''} de mémoire sur ${words.length}.</p><div class="fw-endbtns"><button type="button" class="fw-next" data-fw-next>➡ 5 autres mots</button><button type="button" class="fw-again" data-fw-again>↺ Recommencer</button><button type="button" class="fw-home" data-fw-home>🏠 Retour</button></div></div>`;
  onFinish({results:[...results],words:[...words]});
 })();
 const click=e=>{const b=e.target instanceof Element?e.target.closest('button'):null;if(!b||!alive)return;
  if(b.hasAttribute('data-fw-next'))onNext();else if(b.hasAttribute('data-fw-again'))onAgain();else if(b.hasAttribute('data-fw-home'))onExit();};
 box.addEventListener('click',click);
 return {destroy(){alive=false;timers.forEach(clearTimeout);timers=[];killBoard();box.removeEventListener('click',click);stop();box.innerHTML='';}};
}
