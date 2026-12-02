import test from 'node:test';import assert from 'node:assert/strict';
const {nadonWords,giassonWords}=await import('../../src/word-challenge.js');
const {frequentListFor,FREQUENT_BATCH,hardFrequentWords,maskFromAlpha,paintDisk,paintSegment,coverage,MAX_PEEKS,TRACE_PASS}=await import('../../src/frequent-words.js');
const {frequentWordsHtml,LISTS,syllableHtml}=await import('../printables/mots-frequents.mjs');
test('les mots fréquents sont proposés du plus court au plus long, sans perte ni doublon',()=>{
 const young=frequentListFor(false),older=frequentListFor(true);
 assert.equal(young.length,nadonWords.length);assert.equal(new Set(young).size,young.length);assert.deepEqual([...young].sort(),[...nadonWords].sort());
 for(let i=1;i<young.length;i++)assert.ok(young[i].length>=young[i-1].length,'ordre croissant');
 assert.equal(young[0].length,1);assert.equal(older.length,hardFrequentWords().length);assert.equal(FREQUENT_BATCH,5);
});
test('le cahier à imprimer : six mots par page, syllabes en couleur, suivi et diplôme',()=>{
 const html=frequentWordsHtml(LISTS.nadon),rows=(html.match(/class="card c\d"/g)||[]).length;
 assert.equal(rows,nadonWords.length+1,'tous les mots + l’exemple');
 assert.equal((html.match(/<section class="page"><div class="head">/g)||[]).length,Math.ceil(nadonWords.length/6));
 assert.ok(html.includes('Mon suivi')&&html.includes('Bravo')&&html.includes('Je trace')&&html.includes('Je regarde')&&html.includes('Je dis')&&html.includes('J’écris'));assert.ok(html.includes('Nadon')&&html.includes('p. 137'));
 for(const w of nadonWords)assert.ok(html.includes('class="cell"><i>★</i>'+w.replace(/&/g,'&amp;')),w);
 assert.match(syllableHtml('maman'),/s0">ma<.*s1">man</);assert.match(syllableHtml('à'),/^<span class="s s0">à<\/span>$/);
 const g=frequentWordsHtml(LISTS.giasson);assert.ok(g.includes('Giasson')&&g.includes('p. 172'));
});

test('Liana : plus aucun mot trop facile; seulement des mots longs ou qui piègent l’orthographe, tirés des listes de Nadon et de Giasson',()=>{
 const hard=hardFrequentWords(),all=new Set([...nadonWords,...giassonWords]);
 for(const w of hard)assert.ok(all.has(w),w);
 for(const easy of ['à','au','de','le','il','chat','beau','maman','papa','livre','porte','poule','table','vache','rouge','aimer','aller','avoir','bien','bon','jour','plus','pour'])assert.ok(!hard.includes(easy),easy+' est trop facile');
 for(const w of ['toujours','beaucoup','sœur','bonne','chienne','jamais','pomme','yeux'])assert.ok(hard.includes(w),w);
 assert.ok(hard.length>=60&&hard.length<=100,'taille raisonnable : '+hard.length);
 assert.ok(frequentListFor(true).every(w=>hard.includes(w)));
});
test('tracé : la part des lettres recouvertes grandit avec le dessin, et un petit trait ne suffit pas',()=>{
 const w=80,h=30,alpha=new Uint8Array(w*h);for(let y=10;y<20;y++)for(let x=5;x<75;x++)alpha[y*w+x]=255; // une bande de « lettre »
 const mask=maskFromAlpha(alpha,w,h);assert.equal(mask.n,700);
 let cov=new Uint8Array(w*h);assert.equal(coverage(mask,cov),0);
 paintDisk(cov,w,h,10,15,5);const dot=coverage(mask,cov);assert.ok(dot>0&&dot<TRACE_PASS,'un point ne suffit pas : '+dot);
 paintSegment(cov,w,h,5,15,40,15,5);const half=coverage(mask,cov);assert.ok(half>dot&&half<1);
 paintSegment(cov,w,h,40,15,75,15,5);assert.ok(coverage(mask,cov)>=TRACE_PASS,'un trait le long de la lettre suffit');
 const away=new Uint8Array(w*h);paintSegment(away,w,h,5,2,75,2,3);assert.equal(coverage(mask,away),0,'dessiner à côté ne compte pas');
 assert.equal(coverage({m:new Uint8Array(4),n:0},new Uint8Array(4)),1);assert.equal(MAX_PEEKS,2);
});

test('cahier de Liana : seulement les mots difficiles, jamais les mots faciles',()=>{
 return import('../../src/frequent-words.js').then(m=>{
  const html=frequentWordsHtml(LISTS.liana),hard=m.hardFrequentWords();
  assert.equal((html.match(/class="card c\d"/g)||[]).length,hard.length+1);
  assert.ok(html.includes('Liana')&&html.includes('Mes mots défis'));
  for(const easy of ['chat','beau','maman','papa','livre'])assert.ok(!html.includes('class="cell"><i>★</i>'+easy+'<'),easy);
  assert.ok(html.includes('class="cell"><i>★</i>toujours<'));
 });
});
