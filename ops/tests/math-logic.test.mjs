import test from 'node:test';import assert from 'node:assert/strict';
import {ML_MODES,makeQuestions,ML_COUNT,mathLogicDone,newMathLogicRecord} from '../../src/math-logic.js';
test('chaque jeu fait 6 questions valables, avec 2 ou 3 choix différents et une bonne réponse',()=>{
 for(const m of ML_MODES)for(let seed=1;seed<=60;seed++){
  const qs=makeQuestions(m.id,ML_COUNT,seed);assert.equal(qs.length,ML_COUNT,m.id);
  for(const q of qs){assert.ok(q.prompt&&q.hint);assert.ok(q.choices.length>=2&&q.choices.length<=3);assert.equal(new Set(q.choices).size,q.choices.length,q.prompt);assert.ok(q.answer>=0&&q.answer<q.choices.length);}
 }
});
test('compenser : addition = −k de l’autre côté, soustraction = même changement',()=>{
 for(let seed=1;seed<=80;seed++)for(const q of makeQuestions('compenser',6,seed)){
  const m=q.prompt.match(/^(\d+) ([+−]) (\d+) = (\d+) [+−] \?$/);assert.ok(m,q.prompt);
  const [a,op,b,a2]=[+m[1],m[2],+m[3],+m[4]],right=Number(q.choices[q.answer]);
  if(op==='+')assert.equal(a2+right,a+b);else assert.equal(a2-right,a-b);}
});
test('mots du calcul : la bonne réponse est le bon calcul',()=>{
 for(let seed=1;seed<=80;seed++)for(const q of makeQuestions('mots',6,seed)){
  const v=Number(q.choices[q.answer]),p=q.prompt;let m;
  if((m=p.match(/^(\d+) de moins que (\d+)$/)))assert.equal(v,+m[2]-+m[1]);
  else if((m=p.match(/^(\d+) dizaines de plus que (\d+)$/)))assert.equal(v,+m[2]+10*+m[1]);
  else if((m=p.match(/^la différence entre (\d+) et (\d+)$/)))assert.equal(v,+m[1]-+m[2]);
  else if((m=p.match(/^la somme de (\d+) et (\d+)$/)))assert.equal(v,+m[1]+ +m[2]);else assert.fail(p);}
});
test('suites et devinettes : une seule réponse correcte',()=>{
 for(let seed=1;seed<=80;seed++)for(const q of makeQuestions('logique',6,seed)){
  const m=q.prompt.match(/^Je suis un nombre (pair|impair), (plus grand|plus petit) que (\d+)\. Qui suis-je \?$/);
  if(m){const ok=q.choices.map(Number).filter(n=>(n%2===0)===(m[1]==='pair')&&(m[2]==='plus grand'?n>+m[3]:n<+m[3]));assert.equal(ok.length,1,q.prompt);assert.equal(ok[0],Number(q.choices[q.answer]));}}
});
test('record vide et réussite à 5 sur 6',()=>{const r=newMathLogicRecord();assert.equal(mathLogicDone(r,'mots'),false);r.done.mots={best:5};assert.equal(mathLogicDone(r,'mots'),true);});
import {makeTableProblem,tableCellOk} from '../../src/math-logic.js';
test('problème en tableau : totaux justes, au moins un article abordable et un trop cher',()=>{
 for(let seed=1;seed<=300;seed++){const p=makeTableProblem(seed);assert.ok(p,String(seed));
  const must=p.items.filter(x=>x.must);assert.equal(must.length,3);
  assert.equal(must.reduce((a,b)=>a+b.price,0),p.total);assert.equal(p.budget-p.total,p.rest);assert.ok(p.rest>0&&p.rest<p.budget);
  const opts=p.items.filter(x=>!x.must);assert.equal(opts.length,3);
  const fits=opts.map(o=>o.range?o.range.every(e=>e<=p.rest):o.price<=p.rest);
  assert.deepEqual(opts.filter((o,i)=>fits[i]).map(o=>o.name).sort(),[...p.affordable].sort());
  assert.ok(p.affordable.length>=1&&p.affordable.length<3);
  for(const it of p.items){const v=it.range?it.range[0]:it.price;assert.ok(tableCellOk(it,v));assert.ok(!tableCellOk(it,-1));}
  // indice du premier article : « x $ de moins que y $ »
  const m=p.items[0].clue.match(/^(\d+) \$ de moins que (\d+) \$$/);assert.equal(+m[2]-+m[1],p.items[0].price);
 }
});
