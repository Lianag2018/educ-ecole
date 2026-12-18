import {sujetsMely,exercicesMely} from '../src/mely-grade1.js';
import {beginnerCard,activityPages} from '../src/beginner-access.js';
import {islandChapters,islandCards} from '../src/dominican-adventure.js';
import {destinations,travelCards} from '../src/voyage.js';
import {rmsNarrationTexts} from '../src/rms-course.js';
import {numericInstructions} from '../src/math-speech.js';
import {miniZones,miniCards} from '../src/mini-garden.js';
import {ORAL_FEEDBACK,ORAL_WORD_TEXTS} from '../src/oral-check-targets.js';
import {squishyStages} from '../src/squishy.js';
import {gardenSounds,gardenWelcome,gardenEncouragement} from '../src/sound-garden.js';
import {soundCards} from '../src/sound-cards.js';
import {soundStoryNarrationTexts,STORY_TRY_AGAIN} from '../src/sound-stories.js';
import {ruleNarrationTexts} from '../src/spelling-lab.js';
import {createHash} from 'node:crypto';
import {places as globePlaces} from '../meridien/stories.js';
import {bank} from '../src/content.js';
import {olderReading,mathsFor,socialFor,storyCards} from '../src/learning.js';
import {oralQuestion,oralFeedback,choiceSpeech,wordLesson,isFrenchWordModel,syllables} from '../src/oral-learning.js';
import {localHint} from '../src/tutor.js';
import {stories,mathCards,social,rows} from '../src/garden.js';
import {tablePractice} from '../src/week-plan.js';
import {numberWords} from '../src/numbers.js';
import {spokenActivity} from '../src/speech.js';
export const MODEL='gpt-4o-mini-tts-2025-12-15',VOICE='coral';
export const INSTRUCTIONS='Parle en français québécois naturel, avec une voix féminine douce, chaleureuse et rassurante. Lis lentement et articule clairement, sans exagérer l’accent. Respecte les pauses et l’intonation du texte. Lis seulement le texte fourni, sans introduction. Reste exclusivement en français du Québec du début à la fin, y compris pour les mots isolés et les nombres. Ne prononce aucun mot comme un mot anglais. Ne rajoute ni syllabe ni mot. Garde les voyelles françaises distinctes et les voyelles nasales naturelles.';
// Histoires des sons : narratrice de livre audio pour enfants (voix expressive, pauses, dialogues distincts).
export const STORY_INSTRUCTIONS='Tu es une conteuse de livres audio pour enfants de 6 à 8 ans : une vraie voix de conteuse, très douce, chaleureuse et apaisante, tout en restant vivante et pleine d’intonation. Garde un volume doux et une voix un peu grave et veloutée, jamais aiguë ni criarde, même dans les exclamations. Parle en français québécois naturel. Varie beaucoup le ton et le rythme, comme quand on raconte à voix haute au coucher : ralentis et baisse la voix aux moments doux, accélère un peu quand il y a de l’action, fais une petite pause avant une surprise, chuchote légèrement pour un secret, monte la voix pour une question ou une exclamation, et mets de la joie et de l’émerveillement dans les mots. Donne une voix différente, plus vive et plus personnelle, à chaque personnage qui parle entre guillemets, puis reviens à ta voix de conteuse. Fais sonner les bruits avec amusement. Laisse respirer la fin de la phrase, comme si l’enfant se penchait pour écouter la suite. Reste claire, sans exagérer ni chanter. Lis uniquement le texte donné, sans rien ajouter.';
// Précisions selon le contenu de la page (dialogue, question, exclamation, bruitage) : l'intonation suit l'histoire.
export const storyCue=text=>[
 /[«»]/.test(text)?' Ici, le personnage entre guillemets parle avec sa propre voix, vive et expressive.':'',
 /\?/.test(text)?' Pose la question avec curiosité : la voix monte à la fin.':'',
 /!/.test(text)?' Les exclamations sont pleines d’enthousiasme.':'',
 /\b(plouf|gloups|tic|tac|zou|chut|miam|hou|rrr|ah|oh)\b/i.test(text)?' Joue les bruits et les petits cris avec beaucoup d’amusement.':''
].join('');
// Le globe : histoires des lieux lues par la même narratrice douce (enfants et adultes), débit un peu plus posé qu'une conversation.
export const GLOBE_INSTRUCTIONS='Tu es une narratrice de documentaire pour la famille : voix féminine douce, chaleureuse et posée, en français québécois naturel, sans exagérer l’accent. Raconte avec calme et curiosité, avec de vraies pauses aux fins de phrases. Prononce les noms de lieux et de personnes avec soin. Ne lis pas de titres, n’ajoute aucun commentaire.';
export const globeTexts=globePlaces.flatMap(p=>p.chapters.flatMap(c=>[c.kid,c.adult]));
export const NATURAL_INSTRUCTIONS=INSTRUCTIONS.replace('Lis lentement et articule clairement', 'Lis à un rythme naturel et fluide, avec une articulation claire, sans étirer les syllabes');
export function narrationCatalog(){
 // Alignment uses the activity's source collection, not number/operator words
 // found in a story. This metadata does not participate in the MP3 cache key.
 const numericActivityTexts=new Set([...mathsFor({id:'p1'}),...mathsFor({id:'p2'}),...mathCards].flatMap(q=>[spokenActivity(q),q.explanation]));
 const island=islandChapters.flatMap(c=>['p1','p2'].flatMap(id=>islandCards({id},c.id)));
 const travel=destinations.flatMap(d=>['p1','p2'].flatMap(id=>travelCards({id},d.id)));
 const cards=[...mathsFor({id:'p2'}).filter(q=>!q.practiceExtension),...bank,...olderReading,...stories,...mathCards,social,...storyCards({id:'p1'}),...storyCards({id:'p2'})];
 for(let n=1;n<=6;n++)for(const op of ['+','−']){
  const practice=tablePractice(n,op);cards.push(...practice);
  for(const q of practice){numericActivityTexts.add(spokenActivity(q));numericActivityTexts.add(q.explanation);}
 }
 const texts=new Set(['Bonjour! On prend notre temps pour lire ensemble.','Bravo! Tu as bien travaillé.','On prend notre temps. Tu peux réessayer.']);
 // Standalone operators join the recorded number blocks without regenerating
 // complete calculations or changing the existing narration cache keys.
 const operatorTexts=new Set(['plus','moins','fois','divisé par','égale','est plus petit que','est plus grand que']);
 for(const text of operatorTexts)texts.add(text);
 for(const n of [307,1000,1999,1001,1010,1024,1100,1208,1370,1500,1809])texts.add(numberWords(n));
 // Nombres de 2 000 à 9 999 : un bloc par millier, puis les centaines et les unités déjà enregistrées.
 for(let t=2;t<=9;t++)texts.add(numberWords(t*1000));
 for(const q of cards){
  // Built-in teaching content only. No profiles, uploads, questions or child audio.
  const text=spokenActivity(q);if(!/Liana|Mely-Ann/i.test(text))texts.add(text);
 }
 // Make daily lessons and the photographed worksheet usable first if a provider
 // interrupts the initial catalog build; hashes do not depend on this order.
 for(const n of Object.values(rows).flat())texts.add(numberWords(n));
 for(let n=0;n<100;n++)texts.add(numberWords(n));
 for(let n=100;n<=1000;n+=100)texts.add(numberWords(n));
 for(const card of Object.values(soundCards))texts.add(card.instruction);
 texts.add('cinquante-six moins vingt');
 const numberNames=new Set(Array.from({length:2000},(_,n)=>numberWords(n)));
 const numericTexts=new Set([...texts].filter(t=>operatorTexts.has(t)||numberNames.has(t)||/ (plus|moins|fois|égale|divisé par|est plus petit que|est plus grand que) /.test(t)));
 for(let n=1;n<=6;n++)for(const op of ['+','−'])for(const q of tablePractice(n,op))texts.add(q.explanation);
 const baseTexts=new Set(texts);
 const storyTexts=new Set(soundStoryNarrationTexts);for(const text of storyTexts)texts.add(text);
 // Jeu des histoires : une courte phrase d'encouragement. Les mots du son touchés un à un utilisent la voix douce de l'appareil
 // (la limite de génération révisée du catalogue ne permet pas ~290 clips de plus sans décision du parent).
 texts.add(STORY_TRY_AGAIN);
 for(const text of ruleNarrationTexts)texts.add(text);
 // Les mots touchés un à un (histoires, laboratoire) utilisent la voix douce de l'appareil : la limite de génération révisée
 // (2300 clips) ne laisse pas de place pour ~330 clips de plus sans décision du parent.

 for(const text of rmsNarrationTexts)texts.add(text);
 const globeSet=new Set(globeTexts);for(const text of globeSet)texts.add(text);
 // Fixed oral feedback and whole-word models contain no child recording.
 for(const text of [...Object.values(ORAL_FEEDBACK),...ORAL_WORD_TEXTS])texts.add(text);
 // Introduce older activities by their instruction, leaving the reading model optional.
 for(const q of olderReading)texts.add(oralQuestion(q));
 texts.add(gardenWelcome);texts.add(gardenEncouragement);for(const card of gardenSounds)texts.add(card.instruction);
 for(const stage of squishyStages)for(const q of stage.items){texts.add(spokenActivity(q));texts.add(oralQuestion(q));texts.add(q.hint);for(const c of q.choices)texts.add(choiceSpeech(c));for(const r of ['correct','incorrect','help'])texts.add(oralFeedback(q,r));}
 const young={id:'p1'},oralCards=[...bank,...mathsFor(young).filter(q=>!q.practiceExtension),socialFor(young),...stories.filter(q=>q.grade===1)];
 for(const q of oralCards){texts.add(spokenActivity(q));texts.add(oralQuestion(q));texts.add(localHint(q,young));for(const c of q.choices)texts.add(choiceSpeech(c));for(const result of ['correct','incorrect','help'])texts.add(oralFeedback(q,result));}
 // Public, original mini-games reuse the same narrator/cache and never include
 // school credentials, child results or publisher assets. No extra alignment.
 for(const zone of miniZones)for(const tier of [1,2,3])for(const q of miniCards(zone.id,tier)){
  for(const text of [spokenActivity(q),oralQuestion(q),q.hint,...q.choices.map(choiceSpeech),...['correct','incorrect','help'].map(r=>oralFeedback(q,r))]){
   texts.add(text);numericActivityTexts.add(text);
  }
 }
 for(const word of Object.keys(syllables))texts.add(wordLesson(word));
 // New adventure narration is natural at 1x. Keep shared teaching clips and
 // existing cache keys intact; no wholesale re-generation of the audio library.
 const adventureTexts=new Set();
 for(const q of [...travel,...island])for(const text of [spokenActivity(q),oralQuestion(q),q.explanation,...q.choices.map(choiceSpeech),...['correct','incorrect','help'].map(r=>oralFeedback(q,r))])adventureTexts.add(text);
 const naturalTexts=new Set([...adventureTexts].filter(text=>!texts.has(text)));
 for(const text of adventureTexts)texts.add(text);
 for(const original of [...sujetsMely.flatMap(s=>exercicesMely(s.id)),...oralCards,...travel.filter(q=>q.id.includes('-p1-')),...island.filter(q=>q.id.includes('-p1-'))]){const q=beginnerCard(original,{id:'p1'});for(const text of [...activityPages(q,{id:'p1'}),oralQuestion(q),q.explanation,...q.choices.map(choiceSpeech),...['correct','incorrect','help'].map(r=>oralFeedback(q,r))]){if(!texts.has(text))naturalTexts.add(text);texts.add(text);}}
 const wordModels=new Set([...Object.keys(syllables).map(wordLesson),...rmsNarrationTexts.filter(isFrenchWordModel)]);
 const blends=new Set(bank.filter(q=>q.id.startsWith('first-blend-')).map(spokenActivity));
 const socialModel=socialFor(young);
 const socialTexts=new Set([spokenActivity(socialModel),oralQuestion(socialModel),socialModel.explanation]);
 const phonics=new Set(bank.filter(q=>['sons','syllabes'].includes(q.skill)).flatMap(q=>[spokenActivity(q),oralQuestion(q),...q.choices.map(choiceSpeech),...['correct','incorrect','help'].map(r=>oralFeedback(q,r))]));
 return [...texts].map(text=>{
 const natural=phonics.has(text)||isFrenchWordModel(text)||wordModels.has(text)||blends.has(text)||socialTexts.has(text);
 let instructions=natural?'Lis exclusivement en français, avec une prononciation française du Québec claire et usuelle, une voix féminine douce et un débit naturel. Garde chaque mot entier et ses sons liés. Ne chante pas, ne scande pas et n’étire aucune voyelle. Ne rajoute pas de e final ni de nom de lettre. Fais seulement une courte pause entre les phrases. Lis uniquement le texte fourni.':(naturalTexts.has(text)?NATURAL_INSTRUCTIONS:INSTRUCTIONS);
 if(storyTexts.has(text))instructions=STORY_INSTRUCTIONS+storyCue(text);
 if(globeSet.has(text)&&!baseTexts.has(text)&&!storyTexts.has(text))instructions=GLOBE_INSTRUCTIONS;
 if(natural)instructions+=' Ne bascule jamais en anglais, même pour un mot court. Le u de lune et de lecture est différent du ou de loup. Pain, main et pin ont une voyelle nasale française. Dans choisis, le s entre voyelles se prononce comme z. Dans rapporte, les deux p écrits ne donnent qu’un seul son p. Dans bibliothèque, th se prononce t et que se prononce k. Dans après, le s final est muet et è est une voyelle ouverte.';
 if(text==='Un bateau.')instructions+=' Prononce les deux mots complets : le déterminant « un » puis « bateau ». Fais entendre clairement le déterminant dès le début, sans ajouter de commentaire ni répéter la phrase.';
 if(numericTexts.has(text))instructions+=numericInstructions;
 const speed=storyTexts.has(text)?.92:globeSet.has(text)&&instructions===GLOBE_INSTRUCTIONS?.95:natural||naturalTexts.has(text)?1:.85;
 // Preserve all unrelated cache keys. Revised phonics use a new key including
 // their natural generation speed, so old defective clips cannot be reused.
 const key=MODEL+'|'+VOICE+'|'+instructions+'|'+text+(natural?'|speed='+speed:'')+(storyTexts.has(text)?'|story|speed='+speed:'');
 return {text,instructions,speed,numeric:operatorTexts.has(text)||numberNames.has(text)||numericActivityTexts.has(text),align:baseTexts.has(text),file:createHash('sha256').update(key).digest('hex')+'.mp3'};});
}
