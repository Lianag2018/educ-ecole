import test from 'node:test';import assert from 'node:assert/strict';
const {needsReview,recordAnswer,wallSummary,pickQuiz,newRecord,QUIZ_SIZE,PASS}=await import('../../src/frequent-quiz.js');
const {wordPicture,WORD_PICTURES}=await import('../../src/word-pictures.js');
const {nadonWords,giassonWords}=await import('../../src/word-challenge.js');
const {frequentListFor}=await import('../../src/frequent-words.js');
const words=['à','au','chat','pomme','maison','toujours','beaucoup','sœur','école','jaune','rouge','jeudi'];
test('un mot raté est retenu et ne sort de la liste qu’après 2 bonnes réponses de suite',()=>{
 const rec=newRecord();assert.equal(needsReview(rec.words.chat),false);
 recordAnswer(rec,'chat',false,'2026-12-02');assert.equal(needsReview(rec.words.chat),true);assert.equal(rec.words.chat.last,'miss');
 recordAnswer(rec,'chat',true,'2026-12-02');assert.equal(needsReview(rec.words.chat),true,'une seule bonne réponse ne suffit pas');
 recordAnswer(rec,'chat',true,'2026-12-03');assert.equal(needsReview(rec.words.chat),false);assert.equal(rec.words.chat.ok,2);assert.equal(rec.words.chat.miss,1);
 recordAnswer(rec,'pomme',true,'2026-12-02');assert.equal(needsReview(rec.words.pomme),false,'un mot réussi du premier coup n’est pas à reprendre');
 recordAnswer(rec,'chat',false,'2026-12-04');assert.equal(needsReview(rec.words.chat),true,'une nouvelle erreur le remet dans la liste');
});
test('le mur des mots compte les mots réussis et à reprendre',()=>{
 const rec=newRecord();recordAnswer(rec,'chat',true);recordAnswer(rec,'pomme',true);recordAnswer(rec,'maison',false);
 assert.deepEqual(wallSummary(words,rec),{total:12,known:2,review:1});assert.deepEqual(wallSummary(words,null),{total:12,known:0,review:0});
});
test('le quiz reprend d’abord les mots ratés, puis les mots jamais essayés, sans doublon',()=>{
 const rec=newRecord();recordAnswer(rec,'chat',false,'2026-12-01');recordAnswer(rec,'pomme',false,'2026-12-02');recordAnswer(rec,'à',true,'2026-12-02');
 const q=pickQuiz(words,rec,6,()=>0.5);assert.equal(q.length,6);assert.equal(new Set(q).size,6);
 assert.ok(q.includes('chat')&&q.includes('pomme'),'mots ratés d’abord');
 assert.ok(!q.includes('à')||q.length>=words.length,'le mot déjà réussi passe après les nouveaux');
 const only=pickQuiz(words,rec,10,()=>0.5,true);assert.deepEqual([...only].sort(),['chat','pomme']);
 assert.deepEqual(pickQuiz(words,newRecord(),10,()=>0.5,true),[],'rien à reprendre : liste vide');
 assert.equal(pickQuiz(words,newRecord()).length,QUIZ_SIZE);assert.equal(PASS,8);
});
test('les mots ratés ne dépassent pas la moitié du quiz : le quiz reste varié',()=>{
 const rec=newRecord();for(const w of words.slice(0,8))recordAnswer(rec,w,false,'2026-12-01');
 const q=pickQuiz(words,rec,6,()=>0.3);assert.ok(q.filter(w=>needsReview(rec.words[w])).length<=3,'au plus 3 mots ratés sur 6');
});
test('images : seulement des mots concrets, jamais pour les petits mots, et pas d’invention',async()=>{
 assert.equal(wordPicture('chat'),'🐱');assert.equal(wordPicture('Pomme'),'🍎');assert.equal(wordPicture('de'),'');assert.equal(wordPicture('pour'),'');assert.equal(wordPicture(''),'');
 const {allBankWords}=await import('../../src/syllable-words.js');
 const all=new Set([...nadonWords,...giassonWords,...allBankWords()]);
 for(const [w,e] of Object.entries(WORD_PICTURES)){assert.ok(all.has(w),w+' doit être un mot fréquent ou un mot des leçons de syllabes');assert.ok(e.length>0);}
 for(const small of ['à','au','de','du','le','la','les','un','une','je','tu','il','elle','pour','avec','dans','sur','que','qui'])assert.equal(wordPicture(small),'',small);
 const young=frequentListFor(false);assert.ok(young.filter(w=>wordPicture(w)).length>=50,'une bonne part des mots de Mely-Ann ont une image');
});
