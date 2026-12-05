import test from 'node:test';import assert from 'node:assert/strict';
const {SYLLABLE_WORDS,SYLLABLE_FAMILIES,wordsOf,allBankWords,wordChoices,markSyllable}=await import('../../src/syllable-words.js');
const {lessonPlan,buildParts,syllableMastered,LESSON_PASS,FAMILIES}=await import('../../src/reading-workshop.js');
const {wordPicture}=await import('../../src/word-pictures.js');
const {syllabify}=await import('../../src/syllables.js');
test('banque : chaque syllabe a plusieurs VRAIS mots qui la contiennent, sans doublon',()=>{
 for(const [syl,ws] of Object.entries(SYLLABLE_WORDS)){
  assert.ok(ws.length>=2,syl+' : au moins 2 mots');assert.equal(new Set(ws).size,ws.length,syl+' : doublon');
  for(const w of ws){assert.ok(w.includes(syl),`« ${w} » doit contenir « ${syl} »`);assert.match(w,/^[a-zàâçéèêëîïôûùüœ]+$/);}
 }
 const fam=Object.values(SYLLABLE_FAMILIES).flat();
 assert.deepEqual(fam.filter(s=>!SYLLABLE_WORDS[s]),[],'toute syllabe d’atelier a sa banque');
 assert.deepEqual(Object.keys(SYLLABLE_WORDS).filter(s=>!fam.includes(s)),[],'toute banque est proposée dans un atelier');
 assert.ok(allBankWords().length>=300);
});
test('les syllabes visées par le bulletin sont toutes là : dro, pri, fli, bol, mal(sur), ouille, ien…',()=>{
 for(const s of ['dro','pri','fli','fla','cra','ol','ur','ir','ouille','eille','aille','ien','ain','ein','ion'])assert.ok(SYLLABLE_WORDS[s],s);
 assert.ok(wordsOf('ol').includes('bol')&&wordsOf('al').includes('malade')&&wordsOf('ur').includes('sur'));
 assert.deepEqual(Object.keys(SYLLABLE_FAMILIES),FAMILIES.map(f=>f.id));
});
test('choix d’un test : le vrai mot et 3 VRAIS mots (jamais de mot inventé), d’abord de la même syllabe',()=>{
 for(const [syl,ws] of Object.entries(SYLLABLE_WORDS))for(const w of ws){
  const c=wordChoices(w,syl,()=>0.4);assert.ok(c.includes(w));assert.equal(new Set(c).size,c.length);assert.ok(c.length===4||allBankWords().length<4,w);
  for(const x of c)assert.ok(allBankWords().includes(x),x+' doit être un vrai mot de la banque');
  const others=ws.filter(o=>o!==w);assert.ok(c.filter(x=>others.includes(x)).length>=Math.min(2,others.length),'au moins 2 mots de la même syllabe pour '+w);
 }
});
test('leçon : découverte, 6 mots à entendre, mots à former, images pour comprendre',()=>{
 const p=lessonPlan('fla',()=>0.3);
 assert.ok(p.demo.length>=3);assert.equal(p.hear.length,6);for(const h of p.hear){assert.ok(h.choices.includes(h.target));assert.ok(h.target.includes('fla'));}
 assert.ok(p.build.length>=1);for(const b of p.build){assert.ok(b.parts.length>=2&&b.parts.join('')===b.word,b.word);assert.ok(b.parts.some(x=>x.includes('fla')),'la syllabe reste entière dans un morceau');}
 const q=lessonPlan('lion'.slice(0,0)||'ion',()=>0.3);assert.ok(q.pics.length>=2,'des images pour « ion »');for(const x of q.pics){assert.equal(x.pic,wordPicture(x.target));assert.ok(x.choices.includes(x.target));}
 assert.equal(lessonPlan('zzz').hear.length,0);
 for(const s of Object.keys(SYLLABLE_WORDS)){const pl=lessonPlan(s,()=>0.5);assert.ok(pl.hear.length>=2,s);}
});
test('souligner la syllabe dans le mot, et réussite d’une syllabe (80 % du premier coup)',()=>{
 assert.deepEqual(markSyllable('flaque','fla'),{before:'',mark:'fla',after:'que'});assert.deepEqual(markSyllable('oublier','bli'),{before:'ou',mark:'bli',after:'er'});
 assert.deepEqual(markSyllable('chien','ien'),{before:'ch',mark:'ien',after:''});
 assert.equal(LESSON_PASS,0.8);assert.equal(syllableMastered({syl:{fla:{best:0.85}}},'fla'),true);assert.equal(syllableMastered({syl:{fla:{best:0.6}}},'fla'),false);assert.equal(syllableMastered(null,'fla'),false);
});

test('former un mot : la syllabe travaillée reste entière (ion, ien…), jamais coupée en deux',()=>{
 assert.deepEqual(buildParts('station','ion'),['stat','ion']);assert.deepEqual(buildParts('lion','ion'),['l','ion']);
 assert.deepEqual(buildParts('attention','ion').slice(-1),['ion']);assert.equal(buildParts('attention','ion').join(''),'attention');
 assert.deepEqual(buildParts('chien','ien'),['ch','ien']);assert.ok(buildParts('musicien','ien').at(-1).includes('ien'),'ien reste entier dans le dernier morceau');
 assert.deepEqual(buildParts('flaque','fla'),['fla','que']);
 assert.equal(buildParts('bol','ol'),null,'un seul morceau : pas de formation');
 for(const [syl,ws] of Object.entries(SYLLABLE_WORDS))for(const w of ws){const p=buildParts(w,syl);if(p){assert.equal(p.join(''),w);assert.ok(p.length>=2);assert.ok(p.some(x=>x.includes(syl)),w+' garde '+syl);}}
 for(const s of SYLLABLE_FAMILIES.complex){const n=wordsOf(s).filter(w=>buildParts(w,s)).length;assert.ok(n>=2,s+' : au moins 2 mots à former');}
});

test('la syllabe est aussi au MILIEU et à la FIN des mots, pas seulement au début',async()=>{
 const {byPosition,positionOf,POSITIONS,POSITION_LABEL}=await import('../../src/syllable-words.js');
 assert.equal(positionOf('flaque','fla'),'debut');assert.equal(positionOf('inflation','fla'),'milieu');assert.equal(positionOf('cobra','bra'),'fin');assert.equal(positionOf('chien','ien'),'fin');assert.equal(positionOf('chien','zzz'),null);
 assert.deepEqual(POSITIONS,['debut','milieu','fin']);for(const p of POSITIONS)assert.ok(POSITION_LABEL[p]);
 let deux=0;const seulementDebut=[];
 for(const syl of Object.keys(SYLLABLE_WORDS)){const g=byPosition(syl),n=POSITIONS.filter(p=>g[p].length).length;if(n>=2)deux++;if(!g.milieu.length&&!g.fin.length)seulementDebut.push(syl);}
 assert.ok(deux>=Object.keys(SYLLABLE_WORDS).length-2,'presque toutes les syllabes ont des mots à au moins 2 endroits : '+deux);
 assert.ok(seulementDebut.length<=1,'seule « flo » peut rester au début : '+seulementDebut);
 for(const syl of [...SYLLABLE_FAMILIES.inverse,...SYLLABLE_FAMILIES.complex]){const g=byPosition(syl);assert.ok(g.milieu.length>=1&&g.fin.length>=1||g.debut.length>=1&&g.milieu.length+g.fin.length>=2,syl+' : plusieurs endroits');}
 for(const syl of ['ar','or','al','as','us','is'])assert.ok(byPosition(syl).debut.length&&byPosition(syl).milieu.length&&byPosition(syl).fin.length,syl+' : début, milieu et fin');
});
test('leçon : découverte début / milieu / fin, mots à entendre variés, mots à former de préférence pas au début',async()=>{
 const {positionOf}=await import('../../src/syllable-words.js');
 for(const syl of ['ar','cra','tra','ion','ouille','ol']){
  const p=lessonPlan(syl,()=>0.3),poss=new Set(p.demo.map(d=>d.pos));
  assert.ok(poss.size>=2,syl+' : la découverte montre au moins 2 endroits : '+[...poss]);
  for(const d of p.demo)assert.equal(positionOf(d.word,syl),d.pos);
  const heard=new Set(p.hear.map(h=>h.pos));assert.ok(heard.size>=2,syl+' : mots entendus à plusieurs endroits');
  assert.ok(p.hear.some(h=>h.pos!=='debut'),syl+' : pas seulement des mots qui commencent par la syllabe');
  assert.ok(p.hear.length===6);for(const b of p.build)assert.ok(b.parts.some(x=>x.includes(syl)));
  if(p.build.length&&Object.values(SYLLABLE_WORDS[syl]).some(w=>positionOf(w,syl)!=='debut'&&buildParts(w,syl)))assert.ok(p.build.some(b=>b.pos!=='debut'),syl+' : un mot à former où la syllabe n’est pas au début');
 }
});
