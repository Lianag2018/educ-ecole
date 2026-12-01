import test from 'node:test';import assert from 'node:assert/strict';
const {frequentListFor,FREQUENT_BATCH,nadonWords,olderWords}=await import('../../src/word-challenge.js');
const {frequentWordsHtml,LISTS,syllableHtml}=await import('../printables/mots-frequents.mjs');
test('les mots fréquents sont proposés du plus court au plus long, sans perte ni doublon',()=>{
 const young=frequentListFor(false),older=frequentListFor(true);
 assert.equal(young.length,nadonWords.length);assert.equal(new Set(young).size,young.length);assert.deepEqual([...young].sort(),[...nadonWords].sort());
 for(let i=1;i<young.length;i++)assert.ok(young[i].length>=young[i-1].length,'ordre croissant');
 assert.equal(young[0].length,1);assert.equal(older.length,olderWords.length);assert.equal(FREQUENT_BATCH,5);
});
test('le cahier à imprimer : six mots par page, syllabes en couleur, suivi et diplôme',()=>{
 const html=frequentWordsHtml(LISTS.nadon),rows=(html.match(/class="row"/g)||[]).length;
 assert.equal(rows,nadonWords.length+1,'tous les mots + l’exemple');
 assert.equal((html.match(/<section class="page"><div class="head">/g)||[]).length,Math.ceil(nadonWords.length/6));
 assert.ok(html.includes('Mon suivi')&&html.includes('Bravo'));assert.ok(html.includes('Nadon')&&html.includes('p. 137'));
 for(const w of nadonWords)assert.ok(html.includes('class="cell"><i></i>'+w.replace(/&/g,'&amp;')),w);
 assert.match(syllableHtml('maman'),/s0">ma<.*s1">man</);assert.match(syllableHtml('à'),/^<span class="s s0">à<\/span>$/);
 const g=frequentWordsHtml(LISTS.giasson);assert.ok(g.includes('Giasson')&&g.includes('p. 172'));
});
