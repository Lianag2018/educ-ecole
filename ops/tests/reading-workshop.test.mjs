import test from 'node:test';import assert from 'node:assert/strict';
const {lookalikes,suggestionsFor,plausible}=await import('../../src/lookalikes.js');
const {FAMILIES,buildRound,familySummary,allItems,WORKSHOP_ROUND}=await import('../../src/reading-workshop.js');
const {recordAnswer,newRecord,needsReview,wallSummary}=await import('../../src/frequent-quiz.js');
const {nadonWords}=await import('../../src/word-challenge.js');
test('suggestions : le vrai est toujours là, avec des mots qui se ressemblent et se prononcent',()=>{
 assert.ok(lookalikes('fla').includes('fal')&&lookalikes('fla').includes('fra'),'fla : fal et fra');
 assert.ok(lookalikes('cra').includes('car'));assert.ok(lookalikes('mal').includes('lam'));assert.ok(lookalikes('ien').includes('ein')||lookalikes('chien').includes('chein'));
 for(const t of [...FAMILIES.flatMap(f=>f.items),...nadonWords]){
  const s=suggestionsFor(t,allItems(),4,()=>0.4);
  assert.ok(s.includes(t),t+' doit être parmi les suggestions');assert.equal(new Set(s).size,s.length,'sans doublon : '+t);assert.ok(s.length>=3&&s.length<=4,t+' : '+s.length);
  for(const d of s)if(d!==t)assert.ok(plausible(d)||allItems().includes(d)||nadonWords.includes(d),'prononçable : '+d);
 }
});
test('rien d’imprononçable : lfa, rdo, usr, aml sont refusés; fal, fra, tur sont acceptés',()=>{
 for(const bad of ['lfa','rdo','usr','aml','hcien','obl','ipr'])assert.equal(plausible(bad),false,bad);
 for(const ok of ['fal','fra','tur','car','chein','lam','eille','dor'])assert.equal(plausible(ok),true,ok);
});
test('une série de l’atelier : 8 items, chacun avec 3 ou 4 suggestions dont le vrai; les ratés repassent en premier',()=>{
 const r=buildRound('clusters',newRecord(),WORKSHOP_ROUND,()=>0.3);assert.equal(r.length,8);
 for(const it of r){assert.ok(it.choices.includes(it.target));assert.ok(it.choices.length>=3);}
 const rec=newRecord();recordAnswer(rec,'fla',false,'2026-12-05');recordAnswer(rec,'dro',false,'2026-12-05');
 const r2=buildRound('clusters',rec,8,()=>0.3).map(x=>x.target);assert.ok(r2.includes('fla')&&r2.includes('dro'));
 assert.deepEqual(buildRound('all',newRecord(),8,()=>0.3,true),[],'rien à reprendre au départ');
 assert.deepEqual(buildRound('all',rec,8,()=>0.3,true).map(x=>x.target).sort(),['dro','fla']);
 const sum=familySummary(rec,'clusters');assert.equal(sum.review,2);assert.equal(sum.known,0);assert.equal(sum.total,FAMILIES[0].items.length);
});
test('les trois familles de l’atelier couvrent les points à travailler (consonnes, syllabes inverses, sons complexes)',()=>{
 const ids=FAMILIES.map(f=>f.id);assert.deepEqual(ids,['clusters','inverse','complex']);
 const all=new Set(allItems());for(const w of ['fla','cra','dro','pri','fli','bol','mal','sur','pir','grenouille','bouteille','abeille','bataille','chien','lion','main','plein'])assert.ok(all.has(w),w);
 assert.equal(all.size,allItems().length,'aucun doublon entre familles');
});
test('quiz avec suggestions : une bonne réponse aidée ne compte pas comme réussie',()=>{
 const rec=newRecord();recordAnswer(rec,'chat',true,'2026-12-05',{helped:true});
 assert.equal(rec.words.chat.ok,0);assert.equal(rec.words.chat.helped,1);assert.equal(needsReview(rec.words.chat),false);
 assert.deepEqual(wallSummary(['chat'],rec),{total:1,known:0,review:0},'pas encore « réussi »');
 recordAnswer(rec,'chat',true,'2026-12-06');assert.equal(wallSummary(['chat'],rec).known,1,'réussi seule : compte');
 recordAnswer(rec,'pomme',false,'2026-12-05');recordAnswer(rec,'pomme',true,'2026-12-06',{helped:true});assert.equal(needsReview(rec.words.pomme),true,'aidé : le mot raté reste à reprendre');
});
