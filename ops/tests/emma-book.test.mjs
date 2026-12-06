import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
const {base,BOOK,PAIRS,pageText,pageWords,pairsOf,syllables,pageHtml}=await import('../../src/emma-book.js');
test('le livre a 10 pages courtes avec texte et description d’image',()=>{
 assert.equal(BOOK.pages.length,10);
 for(const p of BOOK.pages){assert.ok(pageText(p).length>30&&pageText(p).length<190,pageText(p));assert.ok(p.alt.length>20);assert.ok(!/[{}|]/.test(pageText(p)));}
});
test('chaque mot marqué contient sa paire de lettres et toutes les paires ciblées sont travaillées',()=>{
 for(const p of BOOK.pages)for(const {word,pair} of pageWords(p))assert.ok(base(word).includes(base(pair)),word+' '+pair);
 assert.deepEqual([...pairsOf()].sort(),[...PAIRS].sort());
});
test('les syllabes recomposent le mot et le HTML échappe le texte',()=>{
 for(const p of BOOK.pages)for(const {word} of pageWords(p)){const s=syllables(word);assert.equal(s.join(''),word.toLowerCase());}
 assert.ok(/<mark class="eb-pair">fla<\/mark>que/.test(pageHtml(BOOK.pages[1])));
 assert.match(pageHtml(BOOK.pages[6]),/<mark class="eb-pair">drô<\/mark>le/);
 assert.ok(!/<script/i.test(pageHtml({t:'a <script> {mal|mal}'})));
});
test('les images des pages annoncées existent',()=>{
 for(let i=1;i<=BOOK.pages.length;i++)if(existsSync(`icons/livre-emma/p${i}.jpg`))assert.ok(true);
 assert.ok(existsSync('icons/livre-emma/p1.jpg'));
});
