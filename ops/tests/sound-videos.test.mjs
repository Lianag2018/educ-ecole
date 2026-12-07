import test from 'node:test';import assert from 'node:assert/strict';import {existsSync,statSync} from 'node:fs';
import {soundVideoFor,soundStoryMarkup} from '../../src/sound-stories.js';
const mk=title=>({id:'priv-x',title,label:'x',sound:'x',private:true,color:'#222',pages:[{text:'Un.',scene:'📖',words:[]}],activity:[]});
test('vidéos des histoires de l’école reliées par le titre',()=>{
 for(const [t,f] of [['La bicyclette en chute libre','egrave'],['Dors, bébé!','ch'],['Une gardienne désagréable','n'],['La chaloupe à moteur','p']]){
  const src=soundVideoFor(mk(t));assert.equal(src,`/icons/sons/${f}.mp4`);
  assert.ok(existsSync('.'+src)&&statSync('.'+src).size>200000);
  assert.match(soundStoryMarkup(mk(t),{step:1}),/<video class="ss-video"/);
  assert.doesNotMatch(soundStoryMarkup(mk(t),{step:2}),/ss-video/);}
 assert.equal(soundVideoFor(mk('Autre histoire')),null);
 assert.equal(soundVideoFor({...mk('Dors, bébé!'),private:false}),null);
});
