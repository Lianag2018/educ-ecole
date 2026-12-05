import test from 'node:test';import assert from 'node:assert/strict';
const {STORIES,TAGS,parseSentence,plainSentences,storyTags,chunkFor,shuffledOrder,filmDone,newFilmRecord,FILM_PASS}=await import('../../src/mental-film.js');
test('chaque histoire est valide : 3 à 16 phrases, images, étiquettes uniques avec question',()=>{
 const ids=new Set();
 for(const s of STORIES){
  assert.ok(!ids.has(s.id),'id unique '+s.id);ids.add(s.id);
  assert.ok(s.sentences.length>=3&&s.sentences.length<=16,s.id);
  for(const x of s.sentences){assert.ok(x.scene&&x.scene.trim(),s.id+' : image');assert.ok(!/\[\[|\]\]/.test(parseSentence(x.t).plain),s.id+' : balises');}
  const seen=[];for(const x of s.sentences)for(const p of parseSentence(x.t).parts)if(p.tag)seen.push(p.tag);
  assert.equal(new Set(seen).size,seen.length,s.id+' : une seule réponse par étiquette');
  assert.ok(seen.length>=3,s.id);
  for(const t of storyTags(s)){assert.ok(TAGS[t]);assert.ok(s.ask[t],s.id+' question '+t);assert.ok(chunkFor(s,t));}
  assert.deepEqual(Object.keys(s.ask).sort(),[...storyTags(s)].sort(),s.id+' : questions = étiquettes');
  assert.ok(new Set(s.sentences.map(x=>x.scene)).size===s.sentences.length,s.id+' : images distinctes');
 }
});
test('parseSentence sépare le texte et les réponses',()=>{
 const r=parseSentence('[[Léa|qui]] marche à [[l’étang|ou]].');
 assert.equal(r.plain,'Léa marche à l’étang.');assert.deepEqual(r.parts.filter(p=>p.tag).map(p=>p.tag),['qui','ou']);
 assert.equal(plainSentences(STORIES[0]).length,STORIES[0].sentences.length);
});
test('shuffledOrder ne rend jamais l’ordre de l’histoire',()=>{
 for(let n=2;n<=5;n++)for(const r of [()=>0,()=>0.99,Math.random,()=>0.5]){const a=shuffledOrder(n,r);assert.equal([...a].sort().join(),[...Array(n).keys()].join());assert.ok(a.some((v,i)=>v!==i));}
});
test('filmDone suit le meilleur score',()=>{const r=newFilmRecord();assert.equal(filmDone(r,'chat'),false);r.done.chat={best:FILM_PASS};assert.equal(filmDone(r,'chat'),true);});
test('dessin animé : une scène par phrase, vidéos présentes et légères, syllabes des mots recomposent le mot',async()=>{
 const {cartoonPlan,practiceOf,sentenceFilm}=await import('../../src/mental-film.js');const {statSync}=await import('node:fs');
 const s=STORIES.find(x=>x.film);assert.ok(s,'une histoire a un dessin animé');
 for(const st of STORIES.filter(x=>x.film)){
  const plan=cartoonPlan(st);assert.equal(plan.lines.length,st.sentences.length,st.id);assert.equal(sentenceFilm(st).length,st.sentences.length,st.id);
  for(const pt of plan.parts){
   assert.ok(pt.cuts.every((t,i)=>i===0?t===0:t>pt.cuts[i-1]),'scènes en ordre');assert.ok(pt.endAt>pt.cuts.at(-1)&&pt.endAt<=15);
   const size=statSync(new URL('../../'+pt.src,import.meta.url)).size;assert.ok(size>100000&&size<3e6,'vidéo allégée : '+size);
  }
  const pr=practiceOf(st);assert.ok(pr.length>=5);const text=plan.lines.join(' ').toLowerCase();
  for(const {word,syl} of pr){assert.equal(syl.join(''),word);assert.ok(text.includes(word),word+' vient de l’histoire');}
 }
 const sans=STORIES.find(x=>!x.film);if(sans)assert.equal(cartoonPlan(sans),null);
 assert.equal(cartoonPlan({sentences:[{t:'Bonjour.'}]}),null);
});
test('histoire avec dessin animé : une vraie image légère par phrase et des fins de phrases cohérentes pour la voix',async()=>{
 const {statSync}=await import('node:fs');const {filmParts}=await import('../../src/mental-film.js');
 for(const s of STORIES.filter(x=>x.film)){
  const parts=filmParts(s);assert.equal(parts.reduce((n,f)=>n+f.cuts.length,0),s.sentences.length,s.id);
  for(const f of parts){assert.equal(f.frames.length,f.cuts.length,s.id);assert.equal(f.ends.length,f.cuts.length);
   f.ends.forEach((e,i)=>{assert.ok(e>f.cuts[i],'fin après début');if(i)assert.ok(e<=f.cuts[i]+3.5&&f.cuts[i]>=f.ends[i-1]-0.5,'phrases sans chevauchement');});
   for(const u of f.frames){const z=statSync(new URL('../../'+u,import.meta.url)).size;assert.ok(z>5000&&z<120000,u+' '+z);}}
 }
});

test('mots de pratique : sons à surveiller (sons complexes, doubles consonnes, syllabes inversées) marqués',async()=>{
 const {focusOf,practiceOf,STORIES}=await import('../../src/mental-film.js');
 assert.deepEqual(focusOf('nouille'),[1,7]);assert.deepEqual(focusOf('dain'),[1,4]);assert.deepEqual(focusOf('vient'),[1,4]);
 assert.deepEqual(focusOf('bril'),[0,2]);assert.deepEqual(focusOf('fleur'),[0,2]);assert.deepEqual(focusOf('ver'),[1,3]);assert.deepEqual(focusOf('bord'),[1,4]);assert.deepEqual(focusOf('sur'),[1,3]);
 assert.equal(focusOf('te'),null);assert.equal(focusOf('ca'),null);
 for(const id of ['grenouille','perroquet','cacatoes','licorne']){
  const s=STORIES.find(x=>x.id===id),pr=practiceOf(s);const hit=pr.filter(x=>x.syl.some(y=>focusOf(y)));
  assert.ok(hit.length>=6,id+' : au moins 6 mots sur 8 avec un son à surveiller ('+hit.length+')');
 }
});
