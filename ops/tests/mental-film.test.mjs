import test from 'node:test';import assert from 'node:assert/strict';
const {STORIES,TAGS,parseSentence,plainSentences,storyTags,chunkFor,shuffledOrder,filmDone,newFilmRecord,FILM_PASS}=await import('../../src/mental-film.js');
test('chaque histoire est valide : 3 à 5 phrases, images, étiquettes uniques avec question',()=>{
 const ids=new Set();
 for(const s of STORIES){
  assert.ok(!ids.has(s.id),'id unique '+s.id);ids.add(s.id);
  assert.ok(s.sentences.length>=3&&s.sentences.length<=5,s.id);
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
