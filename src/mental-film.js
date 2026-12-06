// « Je me fais mon film dans ma tête » : une petite histoire LUE par la voix (le décodage ne bloque pas la compréhension), phrase par phrase,
// avec une pause pour imaginer la scène. Puis : je remets mon film en ordre (images), et je surligne dans le texte QUI, OÙ, QUAND, QUOI.
// Peu à retenir à la fois (une phrase, puis 4 images, puis le texte reste visible). Aucun chrono, aucune note, aucun diagnostic.
import {JE} from './mental-film-je.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const TAGS=Object.freeze({
 qui:{label:'QUI ?',hint:'Cherche un nom de personne ou d’animal.'},
 ou:{label:'OÙ ?',hint:'Cherche un endroit.'},
 quand:{label:'QUAND ?',hint:'Cherche un moment.'},
 quoi:{label:'QUOI ?',hint:'Cherche la chose dont on parle.'}
});
// [[mot|étiquette]] marque la réponse à QUI / OÙ / QUAND / QUOI dans la phrase.
export const STORIES=Object.freeze([
 {id:'grenouille',title:'La grenouille de Léa',emoji:'🐸',film:{parts:[{src:'icons/films/grenouille.mp4',cuts:[0,3.3,6.2,9.4],ends:[2.9,5.5,9.2,12.1],endAt:12.3,frames:['icons/films/grenouille-1.jpg','icons/films/grenouille-2.jpg','icons/films/grenouille-3.jpg','icons/films/grenouille-4.jpg']},{src:'icons/films/grenouille-b.mp4',cuts:[0,3.3,6.1,9.3],ends:[2.9,5.9,8.8,12.0],endAt:12.3,frames:['icons/films/grenouille-5.jpg','icons/films/grenouille-6.jpg','icons/films/grenouille-7.jpg','icons/films/grenouille-8.jpg']},{src:'icons/films/grenouille-c.mp4',cuts:[0,3.0,6.3,9.4],ends:[2.6,5.9,8.9,12.0],endAt:12.4,frames:['icons/films/grenouille-9.jpg','icons/films/grenouille-10.jpg','icons/films/grenouille-11.jpg','icons/films/grenouille-12.jpg']},{src:'icons/films/grenouille-d.mp4',cuts:[0,3.0,5.9,9.0],ends:[2.6,5.6,8.9,12.2],endAt:12.6,frames:['icons/films/grenouille-13.jpg','icons/films/grenouille-14.jpg','icons/films/grenouille-15.jpg','icons/films/grenouille-16.jpg']}]},practice:[['gre','nouille'],['cail','lou'],['pa','ra','pluie'],['li','bel','lule'],['con','ten','te'],['co','pain'],['mouil','lée'],['a','beille'],['sou','dain'],['bril','le']],sentences:[
  {t:'[[Samedi matin|quand]], [[Léa|qui]] marche au bord de [[l’étang|ou]].',scene:'🌅 👧 🏞️'},
  {t:'Elle entend un petit bruit dans les roseaux.',scene:'👂 🌾'},
  {t:'Soudain, une [[grenouille verte|quoi]] saute sur sa botte !',scene:'🐸 👢'},
  {t:'Léa rit et la remet doucement dans l’eau.',scene:'😄 💧'},
  {t:'Le lendemain, Léa retourne près de l’étang.',scene:'📅 👧 🏞️'},
  {t:'La grenouille mouillée saute sur une feuille.',scene:'🐸 🍃'},
  {t:'Une petite abeille vient dire bonjour.',scene:'🐝 👋'},
  {t:'Léa sourit et rentre à la maison.',scene:'😊 🏠'},
  {t:'Un matin, Léa invente un jeu.',scene:'🌅 👧 🎲'},
  {t:'Elle lance un caillou et la grenouille plonge.',scene:'🪨 🐸 💦'},
  {t:'Une libellule bleue tourne au-dessus de l’eau.',scene:'🪰 💧'},
  {t:'Léa est contente : elle a un copain !',scene:'😊 🐸'},
  {t:'Soudain, la pluie tombe sur l’étang.',scene:'🌧️ 🏞️'},
  {t:'Léa et la grenouille courent sous un parapluie.',scene:'☂️ 🐸 🏃'},
  {t:'Le ciel devient bleu et un arc-en-ciel brille.',scene:'🌈 ☀️'},
  {t:'Léa dit : à demain, petite grenouille !',scene:'👋 🐸'}],
  ask:{qui:'Qui se promène au bord de l’étang ?',ou:'Où se promène Léa ?',quand:'Quand se promène-t-elle ?',quoi:'Qu’est-ce qui saute sur sa botte ?'}},
 {id:'perroquet',title:'Le perroquet farceur',emoji:'🦜',film:{parts:[{src:'icons/films/perroquet.mp4',cuts:[0,3.7,6.2,9.2],ends:[2.9,6.1,9.1,11.8],endAt:12.2,frames:['icons/films/perroquet-1.jpg','icons/films/perroquet-2.jpg','icons/films/perroquet-3.jpg','icons/films/perroquet-4.jpg']},{src:'icons/films/perroquet-b.mp4',cuts:[0,3.1,5.0,7.5],ends:[2.8,4.9,7.4,10.8],endAt:11.8,frames:['icons/films/perroquet-5.jpg','icons/films/perroquet-6.jpg','icons/films/perroquet-7.jpg','icons/films/perroquet-8.jpg']},{src:'icons/films/perroquet-c.mp4',cuts:[0,2.9,5.8,8.9],ends:[2.6,5.0,8.6,12.0],endAt:12.4,frames:['icons/films/perroquet-9.jpg','icons/films/perroquet-10.jpg','icons/films/perroquet-11.jpg','icons/films/perroquet-12.jpg']},{src:'icons/films/perroquet-d.mp4',cuts:[0,3.0,6.1,8.7],ends:[2.5,5.9,8.3,11.6],endAt:12.0,frames:['icons/films/perroquet-13.jpg','icons/films/perroquet-14.jpg','icons/films/perroquet-15.jpg','icons/films/perroquet-16.jpg']}]},practice:[['per','ro','quet'],['sa','la','de'],['mor','ceau'],['bou','teil','le'],['é','pon','ge'],['plan','cher'],['clown'],['é','clats'],['ai','les'],['vrai']],sentences:[
  {t:'[[Ce matin|quand]], [[Rémi|qui]] ouvre la cage dans [[la cuisine|ou]].',scene:'🌞 👦 🍳'},
  {t:'Le perroquet vert sort et bat des ailes.',scene:'🦜 🪽'},
  {t:'Il dit [[Bonjour|quoi]] d’une voix rigolote !',scene:'🗣️ 😄'},
  {t:'Rémi rit et lui donne une graine.',scene:'😆 🌱'},
  {t:'Le perroquet vole jusqu’à la fenêtre.',scene:'🦜 🪟'},
  {t:'Il voit un chien dans le jardin.',scene:'👀 🐶'},
  {t:'Il crie bien fort : bonjour !',scene:'📣 🦜'},
  {t:'Le chien aboie et Rémi rit encore.',scene:'🐶 😆'},
  {t:'Le soir, Rémi prépare une salade.',scene:'🌙 🥗'},
  {t:'Le perroquet picore un morceau de pain.',scene:'🦜 🍞'},
  {t:'Il bat des ailes et fait tomber la bouteille.',scene:'🪽 🍼'},
  {t:'Rémi nettoie vite le plancher avec une éponge.',scene:'🧽 💧'},
  {t:'Rémi dit : tu es un vrai clown !',scene:'👦 🤡'},
  {t:'Clown ! Clown ! Clown !',scene:'🦜 🗣️'},
  {t:'Ils rient tous les deux aux éclats.',scene:'😆 🦜'},
  {t:'Le soir, le perroquet dort dans sa cage.',scene:'🌙 😴'}],
  ask:{qui:'Qui ouvre la cage ?',ou:'Où est la cage ?',quand:'Quand Rémi ouvre-t-il la cage ?',quoi:'Qu’est-ce que le perroquet dit ?'}},
 {id:'cacatoes',title:'Le cacatoès blanc',emoji:'🦜',film:{parts:[{src:'icons/films/cacatoes.mp4',cuts:[0,3.2,6.1,8.9],ends:[2.9,6.0,8.7,12.0],endAt:12.2,frames:['icons/films/cacatoes-1.jpg','icons/films/cacatoes-2.jpg','icons/films/cacatoes-3.jpg','icons/films/cacatoes-4.jpg']},{src:'icons/films/cacatoes-b.mp4',cuts:[0,3.1,6.0,9.3],ends:[2.9,6.0,9.4,11.7],endAt:12.2,frames:['icons/films/cacatoes-5.jpg','icons/films/cacatoes-6.jpg','icons/films/cacatoes-7.jpg','icons/films/cacatoes-8.jpg']},{src:'icons/films/cacatoes-c.mp4',cuts:[0,3.0,6.1,9.4],ends:[2.8,5.9,8.6,11.7],endAt:12.1,frames:['icons/films/cacatoes-9.jpg','icons/films/cacatoes-10.jpg','icons/films/cacatoes-11.jpg','icons/films/cacatoes-12.jpg']},{src:'icons/films/cacatoes-d.mp4',cuts:[0,2.9,6.0,9.1],ends:[2.5,5.6,8.8,12.2],endAt:12.6,frames:['icons/films/cacatoes-13.jpg','icons/films/cacatoes-14.jpg','icons/films/cacatoes-15.jpg','icons/films/cacatoes-16.jpg']}]},practice:[['grai','ne'],['rai','sins'],['a','beille'],['bour','don','ne'],['chan','son'],['crie'],['très'],['ca','ca','toès'],['o','ran','ge'],['pain']],sentences:[
  {t:'[[Samedi|quand]], [[Nina|qui]] voit un cacatoès dans [[le jardin|ou]].',scene:'📅 👧 🌳'},
  {t:'Sa belle crête jaune se dresse comme une couronne.',scene:'🟡 👑'},
  {t:'L’oiseau danse sur une [[branche|quoi]] en chantant.',scene:'💃 🌿'},
  {t:'Nina applaudit et lui lance une noix.',scene:'👏 🥜'},
  {t:'Un petit chien entre dans le jardin.',scene:'🐶 🌳'},
  {t:'Le cacatoès s’envole sur le toit.',scene:'🦜 🏠'},
  {t:'Nina l’appelle : viens, mon beau cacatoès !',scene:'👧 🖐️'},
  {t:'Il revient se poser sur sa main.',scene:'🦜 ✋'},
  {t:'Le lendemain, Nina apporte du pain et des raisins.',scene:'🍞 🍇'},
  {t:'Le cacatoès picore une graine, puis une noix.',scene:'🦜 🌱'},
  {t:'Soudain, une abeille bourdonne près de lui.',scene:'🐝 😮'},
  {t:'Il bat des ailes et crie très fort.',scene:'🪽 📣'},
  {t:'Nina rit et lui chante une chanson.',scene:'🎵 👧'},
  {t:'Il répète la chanson avec sa voix rigolote.',scene:'🦜 🎶'},
  {t:'Le soleil se couche et le ciel devient orange.',scene:'🌇 🧡'},
  {t:'Nina dit : bonne nuit, mon petit cacatoès !',scene:'🌙 👋'}],
  ask:{qui:'Qui voit le cacatoès ?',ou:'Où est le cacatoès ?',quand:'Quand Nina voit-elle le cacatoès ?',quoi:'Sur quoi l’oiseau danse-t-il ?'}},
 {id:'licorne',title:'La licorne magique',emoji:'🦄',film:{parts:[{src:'icons/films/licorne.mp4',cuts:[0,3.5,6.3,9.5],ends:[3.3,6.0,8.8,11.9],endAt:12.3,frames:['icons/films/licorne-1.jpg','icons/films/licorne-2.jpg','icons/films/licorne-3.jpg','icons/films/licorne-4.jpg']},{src:'icons/films/licorne-b.mp4',cuts:[0,3.1,6.0,9.2],ends:[2.9,5.9,8.7,11.7],endAt:12.2,frames:['icons/films/licorne-5.jpg','icons/films/licorne-6.jpg','icons/films/licorne-7.jpg','icons/films/licorne-8.jpg']},{src:'icons/films/licorne-c.mp4',cuts:[0,3.6,6.2,9.4],ends:[3.4,5.9,8.5,12.1],endAt:12.5,frames:['icons/films/licorne-9.jpg','icons/films/licorne-10.jpg','icons/films/licorne-11.jpg','icons/films/licorne-12.jpg']},{src:'icons/films/licorne-d.mp4',cuts:[0,2.8,5.7,9.1],ends:[2.6,5.2,8.8,12.3],endAt:12.7,frames:['icons/films/licorne-13.jpg','icons/films/licorne-14.jpg','icons/films/licorne-15.jpg','icons/films/licorne-16.jpg']}]},practice:[['li','cor','ne'],['ruis','seau'],['gre','nouille'],['ro','cher'],['trem','pe'],['bril','lan','te'],['de','vient'],['lu','tin'],['cof','fre'],['fruits']],sentences:[
  {t:'[[Ce soir|quand]], [[Emma|qui]] trouve une licorne blanche dans [[la forêt|ou]].',scene:'🌙 👧 🌲'},
  {t:'Sa corne brille comme une étoile magique.',scene:'🦄 ⭐'},
  {t:'Elle touche une [[fleur|quoi]] qui devient dorée !',scene:'🌸 ✨'},
  {t:'Emma sourit et lui fait un câlin.',scene:'😊 🤗'},
  {t:'Un petit lapin pleure sous un grand sapin.',scene:'🐰 💧'},
  {t:'La corne brille et le soigne doucement.',scene:'✨ 🩹'},
  {t:'Le lapin va bien et dit merci.',scene:'🥰 🐰'},
  {t:'Emma et la licorne rentrent ensemble.',scene:'🌆 👭'},
  {t:'Le lendemain, Emma retrouve la licorne près d’un ruisseau.',scene:'🌞 🦄 🏞️'},
  {t:'Une grenouille bleue saute sur un rocher.',scene:'🐸 🪨'},
  {t:'La licorne trempe sa corne dans l’eau.',scene:'🦄 💧'},
  {t:'L’eau devient brillante comme un arc-en-ciel.',scene:'🌈 ✨'},
  {t:'Un petit lutin sort de derrière un arbre.',scene:'🧙 🌳'},
  {t:'Il leur donne une clé en or.',scene:'🗝️ ✨'},
  {t:'Ils ouvrent un coffre plein de fruits brillants.',scene:'🧰 🍎'},
  {t:'Emma dit : à demain, ma belle licorne !',scene:'👋 🦄'}],
  ask:{qui:'Qui trouve la licorne ?',ou:'Où Emma trouve-t-elle la licorne ?',quand:'Quand Emma trouve-t-elle la licorne ?',quoi:'Qu’est-ce qui devient doré ?'}},
 {id:'patinoire',title:'Max à la patinoire',emoji:'⛸️',film:{parts:[{src:'icons/films/patinoire.mp4',cuts:[0,3.8,7.1,10.2],ends:[3.6,6.7,9.8,12.5],endAt:12.8,frames:['icons/films/patinoire-1.jpg','icons/films/patinoire-2.jpg','icons/films/patinoire-3.jpg','icons/films/patinoire-4.jpg']},{src:'icons/films/patinoire-b.mp4',cuts:[0,3.0,5.6,8.7],ends:[2.2,5.4,8.5,11.2],endAt:11.8,frames:['icons/films/patinoire-5.jpg','icons/films/patinoire-6.jpg','icons/films/patinoire-7.jpg','icons/films/patinoire-8.jpg']},{src:'icons/films/patinoire-c.mp4',cuts:[0,3.1,6.3,9.1],ends:[3.0,5.5,8.6,12.0],endAt:12.4,frames:['icons/films/patinoire-9.jpg','icons/films/patinoire-10.jpg','icons/films/patinoire-11.jpg','icons/films/patinoire-12.jpg']},{src:'icons/films/patinoire-d.mp4',cuts:[0,3.2,6.0,9.0],ends:[2.8,5.6,8.6,12.0],endAt:12.4,frames:['icons/films/patinoire-13.jpg','icons/films/patinoire-14.jpg','icons/films/patinoire-15.jpg','icons/films/patinoire-16.jpg']}]},practice:[['pa','ti','noire'],['chien'],['frè','re'],['glis','se'],['fou','lard'],['frei','ner'],['re','cu','lant'],['ron','del','le'],['bra','vo'],['dor','mir']],sentences:[
  {t:'[[Dimanche après-midi|quand]], [[Max|qui]] va à [[la patinoire|ou]] avec son frère.',scene:'☀️ 🧒 ⛸️'},
  {t:'Il met sa tuque rouge et ses grosses mitaines.',scene:'🧢 🧤'},
  {t:'Un [[chien|quoi]] entre sur la glace en courant !',scene:'🐕 🧊'},
  {t:'Tout le monde éclate de rire.',scene:'😂'},
  {t:'Max attrape le chien dans ses bras.',scene:'🧒 🐶'},
  {t:'Son frère glisse sur le ventre en riant.',scene:'🧑 😂 🧊'},
  {t:'Max enroule son foulard autour du chien.',scene:'🧣 🐶'},
  {t:'Ensuite, ils boivent un chocolat chaud.',scene:'☕ 🍫'},
  {t:'Le lendemain, Max retourne à la patinoire.',scene:'📅 ⛸️'},
  {t:'Il apprend à patiner en reculant.',scene:'⛸️ ↩️'},
  {t:'Son frère lui montre comment freiner.',scene:'🧑 🛑'},
  {t:'Max tombe, mais il se relève vite.',scene:'😅 ⬆️'},
  {t:'Le chien aboie et court après la rondelle.',scene:'🐶 🏒'},
  {t:'Max lance la rondelle dans le filet.',scene:'🏒 🥅'},
  {t:'Tout le monde crie : bravo, Max !',scene:'🎉 👏'},
  {t:'Fatigué, il rentre dormir dans son lit.',scene:'😴 🛏️'}],
  ask:{qui:'Qui va patiner ?',ou:'Où va Max ?',quand:'Quand Max va-t-il patiner ?',quoi:'Qu’est-ce qui entre sur la glace en courant ?'}},
 {id:'cabane',title:'La cabane à sucre',emoji:'🍁',film:{parts:[{src:'icons/films/cabane.mp4',cuts:[0,3.6,6.5,8.9],ends:[3.4,6.3,8.7,11.7],endAt:12.2,frames:['icons/films/cabane-1.jpg','icons/films/cabane-2.jpg','icons/films/cabane-3.jpg','icons/films/cabane-4.jpg']},{src:'icons/films/cabane-b.mp4',cuts:[0,3.4,6.7,9.7],ends:[3.2,6.5,9.3,11.9],endAt:12.4,frames:['icons/films/cabane-5.jpg','icons/films/cabane-6.jpg','icons/films/cabane-7.jpg','icons/films/cabane-8.jpg']},{src:'icons/films/cabane-c.mp4',cuts:[0,2.9,6.0,9.5],ends:[2.8,5.6,8.9,12.2],endAt:12.6,frames:['icons/films/cabane-9.jpg','icons/films/cabane-10.jpg','icons/films/cabane-11.jpg','icons/films/cabane-12.jpg']},{src:'icons/films/cabane-d.mp4',cuts:[0,3.0,5.6,8.7],ends:[3.0,5.1,8.3,11.9],endAt:12.3,frames:['icons/films/cabane-13.jpg','icons/films/cabane-14.jpg','icons/films/cabane-15.jpg','icons/films/cabane-16.jpg']}]},practice:[['prin','temps'],['é','ra','ble'],['col','lants'],['ser','viet','tes'],['crê','pes'],['chau','dron'],['si','rop'],['ba','ril'],['grim','pe'],['jour','née']],sentences:[
  {t:'[[Au printemps|quand]], [[Papi|qui]] emmène les enfants à [[la cabane|ou]].',scene:'🌱 👴 🏡'},
  {t:'Ils goûtent la [[tire d’érable|quoi]] sur la neige.',scene:'🍁 ❄️'},
  {t:'Les enfants ont les doigts tout collants.',scene:'🖐️ 🍯'},
  {t:'Papi leur donne des serviettes en riant.',scene:'🧻 😄'},
  {t:'Dans la cabane, un gros chaudron de sirop bout.',scene:'🍯 🔥'},
  {t:'Papi goûte une cuillère et dit : miam !',scene:'🥄 😋'},
  {t:'Les enfants mangent des crêpes bien chaudes.',scene:'🥞 😋'},
  {t:'Ils rentrent chez eux le ventre plein.',scene:'🏠 😊'},
  {t:'Le lendemain, ils aident Papi avec les seaux.',scene:'🪣 🌳'},
  {t:'Ils versent l’eau d’érable dans un grand baril.',scene:'💧 🛢️'},
  {t:'Papi leur explique comment on fait le sirop.',scene:'👴 🍯'},
  {t:'Les enfants écoutent bien, la bouche ouverte.',scene:'👂 😮'},
  {t:'Un petit écureuil grimpe sur le toit.',scene:'🐿️ 🏠'},
  {t:'Il vole une noix sur la table.',scene:'🥜 🐿️'},
  {t:'Les enfants rient et courent après lui.',scene:'🏃 😄'},
  {t:'Papi dit : quelle belle journée, mes amis !',scene:'👴 ☀️'}],
  ask:{qui:'Qui emmène les enfants ?',ou:'Où vont-ils ?',quand:'Quand a lieu la sortie ?',quoi:'Qu’est-ce qu’ils goûtent sur la neige ?'}},
 {id:'chat',title:'Le chat de Zoé',emoji:'🐱',film:{parts:[{src:'icons/films/chat.mp4',cuts:[0,3.4,6.6,12.3],ends:[3.3,6.1,10.1,14.7],endAt:14.9,frames:['icons/films/chat-1.jpg','icons/films/chat-2.jpg','icons/films/chat-3.jpg','icons/films/chat-4.jpg']},{src:'icons/films/chat-b.mp4',cuts:[0,3.4,6.0,9.0],ends:[2.7,5.6,8.2,11.4],endAt:12.0,frames:['icons/films/chat-5.jpg','icons/films/chat-6.jpg','icons/films/chat-7.jpg','icons/films/chat-8.jpg']},{src:'icons/films/chat-c.mp4',cuts:[0,3.0,6.2,9.6],ends:[2.8,5.8,8.8,12.0],endAt:12.4,frames:['icons/films/chat-9.jpg','icons/films/chat-10.jpg','icons/films/chat-11.jpg','icons/films/chat-12.jpg']},{src:'icons/films/chat-d.mp4',cuts:[0,3.1,6.2,9.6],ends:[3.0,6.0,9.3,11.5],endAt:11.9,frames:['icons/films/chat-13.jpg','icons/films/chat-14.jpg','icons/films/chat-15.jpg','icons/films/chat-16.jpg']}]},practice:[['par','tout'],['en','dor','mi'],['ré','veille'],['bras'],['sou','rit'],['por','te'],['cui','si','ne'],['pa','nier'],['lin','ge'],['ron','ron','ne']],sentences:[
  {t:'[[Ce soir|quand]], [[Zoé|qui]] cherche son chat partout dans la maison.',scene:'🌙 👧 🔍'},
  {t:'Elle regarde dans la cuisine et dans la chambre.',scene:'🍳 🛏️'},
  {t:'Enfin, elle trouve Minou endormi [[dans le panier à linge|ou]].',scene:'🧺 🐱 😴'},
  {t:'Zoé sourit et le laisse dormir.',scene:'😊 💤'},
  {t:'Minou se réveille et s’étire doucement.',scene:'🐱 🥱'},
  {t:'Il saute dans les bras de Zoé.',scene:'🐱 🤗'},
  {t:'Zoé le porte jusqu’à la cuisine.',scene:'👧 🍳'},
  {t:'Il boit son lait puis ronronne.',scene:'🥛 😸'},
  {t:'Le lendemain, Zoé joue avec une balle de laine.',scene:'🧶 👧'},
  {t:'Minou saute et attrape la balle en l’air.',scene:'🐱 🧶'},
  {t:'La balle roule sous le grand fauteuil.',scene:'🧶 🛋️'},
  {t:'Minou se glisse dessous pour la chercher.',scene:'🐱 🛋️'},
  {t:'Il sort avec la balle et un petit bouton.',scene:'🐱 🔘'},
  {t:'Zoé rit et lui donne un biscuit au poisson.',scene:'😄 🐟'},
  {t:'Le soir, Minou ronronne sur son lit.',scene:'🌙 😸'},
  {t:'Zoé lui dit : bonne nuit, mon beau chat !',scene:'👧 🌙'}],
  ask:{qui:'Qui cherche le chat ?',ou:'Où dort le chat ?',quand:'Quand Zoé cherche-t-elle son chat ?'}},
 {id:'pique-nique',title:'Le pique-nique',emoji:'🧺',film:{parts:[{src:'icons/films/pique-nique.mp4',cuts:[0,3.1,6.2,9.3],ends:[2.8,5.3,9.0,11.7],endAt:12.1,frames:['icons/films/pique-nique-1.jpg','icons/films/pique-nique-2.jpg','icons/films/pique-nique-3.jpg','icons/films/pique-nique-4.jpg']},{src:'icons/films/pique-nique-b.mp4',cuts:[0,2.8,5.6,8.8],ends:[2.5,5.0,8.0,11.4],endAt:11.8,frames:['icons/films/pique-nique-5.jpg','icons/films/pique-nique-6.jpg','icons/films/pique-nique-7.jpg','icons/films/pique-nique-8.jpg']},{src:'icons/films/pique-nique-c.mp4',cuts:[0,2.8,5.6,8.9],ends:[2.5,5.0,8.6,11.9],endAt:12.3,frames:['icons/films/pique-nique-9.jpg','icons/films/pique-nique-10.jpg','icons/films/pique-nique-11.jpg','icons/films/pique-nique-12.jpg']},{src:'icons/films/pique-nique-d.mp4',cuts:[0,3.1,6.0,8.9],ends:[2.6,5.6,8.4,12.3],endAt:12.6,frames:['icons/films/pique-nique-13.jpg','icons/films/pique-nique-14.jpg','icons/films/pique-nique-15.jpg','icons/films/pique-nique-16.jpg']}]},practice:[['é','cu','reuil'],['grim','pe'],['fruits'],['mer','cre','di'],['sand','wich'],['jam','bon'],['mouil','lée'],['trem','pé'],['bien','tôt'],['fon','tai','ne']],sentences:[
  {t:'[[Mercredi|quand]], [[Noah|qui]] fait un pique-nique [[au parc|ou]].',scene:'📅 🧒 🌳'},
  {t:'Il étend sa couverture sur l’herbe.',scene:'🌿 🧺'},
  {t:'Un [[écureuil|quoi]] vole son sandwich et grimpe !',scene:'🐿️ 🥪 🌳'},
  {t:'Noah mange ses fruits en rigolant.',scene:'🍎 😄'},
  {t:'Un gentil chien arrive avec un grand ballon.',scene:'🐶 ⚽'},
  {t:'Le chien renifle le panier de Noah.',scene:'🐶 🧺'},
  {t:'Noah lui donne un morceau de jambon.',scene:'🧒 🍖'},
  {t:'Le chien remue la queue et aboie.',scene:'🐶 😄'},
  {t:'Après le repas, Noah joue au ballon.',scene:'⚽ 🧒'},
  {t:'Le ballon roule jusqu’à la fontaine.',scene:'⚽ ⛲'},
  {t:'Le chien plonge dans l’eau et le rapporte.',scene:'🐶 💦'},
  {t:'Il secoue sa fourrure mouillée partout !',scene:'🐕 💦'},
  {t:'Noah est trempé et rit aux éclats.',scene:'😂 💧'},
  {t:'Le soleil se cache derrière un nuage.',scene:'☁️ 🌤️'},
  {t:'Il est temps de plier la couverture.',scene:'🧺 🟥'},
  {t:'Noah dit : à bientôt, petit chien !',scene:'👋 🐶'}],
  ask:{qui:'Qui fait le pique-nique ?',ou:'Où est Noah ?',quand:'Quand a lieu le pique-nique ?',quoi:'Quel animal vole le sandwich ?'}},
 {id:'anniversaire',title:'L’anniversaire de Mia',emoji:'🎂',film:{parts:[{src:'icons/films/anniversaire.mp4',cuts:[0,2.8,5.6,9.0],ends:[2.4,4.5,8.5,12.0],endAt:12.4,frames:['icons/films/anniversaire-1.jpg','icons/films/anniversaire-2.jpg','icons/films/anniversaire-3.jpg','icons/films/anniversaire-4.jpg']},{src:'icons/films/anniversaire-b.mp4',cuts:[0,2.9,5.9,8.9],ends:[2.7,5.6,8.8,11.7],endAt:12.1,frames:['icons/films/anniversaire-5.jpg','icons/films/anniversaire-6.jpg','icons/films/anniversaire-7.jpg','icons/films/anniversaire-8.jpg']},{src:'icons/films/anniversaire-c.mp4',cuts:[0,2.9,5.7,8.7],ends:[2.4,5.1,8.1,11.4],endAt:11.8,frames:['icons/films/anniversaire-9.jpg','icons/films/anniversaire-10.jpg','icons/films/anniversaire-11.jpg','icons/films/anniversaire-12.jpg']},{src:'icons/films/anniversaire-d.mp4',cuts:[0,2.5,5.1,8.7],ends:[2.6,5.2,8.3,12.1],endAt:12.5,frames:['icons/films/anniversaire-13.jpg','icons/films/anniversaire-14.jpg','icons/films/anniversaire-15.jpg','icons/films/anniversaire-16.jpg']}]},practice:[['chan','del','les'],['gâ','teau'],['an','ni','ver','sai','re'],['cho','co','lat'],['vœu'],['pe','lu','che'],['gre','nouille'],['clown'],['bra','vo'],['four','chet','te']],sentences:[
  {t:'[[Aujourd’hui|quand]], c’est l’anniversaire de [[Mia|qui]].',scene:'🎈 👧'},
  {t:'La fête a lieu [[à la maison|ou]].',scene:'🏠 🎈'},
  {t:'Maman apporte un gros gâteau au [[chocolat|quoi]].',scene:'🎂 🍫'},
  {t:'Mia souffle ses chandelles et fait un vœu.',scene:'🕯️ 💨 ✨'},
  {t:'Les invités arrivent avec des cadeaux.',scene:'🎁 👫'},
  {t:'Mia ouvre un paquet avec un ruban.',scene:'🎀 📦'},
  {t:'Dedans, il y a un lapin en peluche.',scene:'🐰 🧸'},
  {t:'Mia serre le lapin dans ses bras.',scene:'🤗 🐰'},
  {t:'Ensuite, tout le monde joue dans le jardin.',scene:'🌳 🎈'},
  {t:'Les enfants courent après un ballon rouge.',scene:'🏃 🔴'},
  {t:'Un clown fait des tours de magie.',scene:'🤡 🎩'},
  {t:'Il sort une grenouille de son chapeau !',scene:'🐸 🎩'},
  {t:'Tout le monde applaudit et crie : bravo !',scene:'👏 🎉'},
  {t:'Papa coupe le gâteau en huit morceaux.',scene:'🎂 🔪'},
  {t:'Chacun mange sa part avec une fourchette.',scene:'🍴 🍰'},
  {t:'Mia dit : merci, quelle belle journée !',scene:'😊 ☀️'}],
  ask:{qui:'Qui fête son anniversaire ?',ou:'Où a lieu la fête ?',quand:'Quand a lieu la fête ?',quoi:'Quel gâteau maman apporte-t-elle ?'}},
 {id:'jardin',title:'Le jardin d’Alex',emoji:'🥕',film:{parts:[{src:'icons/films/jardin.mp4',cuts:[0,3.0,5.9,9.2],ends:[2.8,5.5,8.4,12.1],endAt:12.5,frames:['icons/films/jardin-1.jpg','icons/films/jardin-2.jpg','icons/films/jardin-3.jpg','icons/films/jardin-4.jpg']},{src:'icons/films/jardin-b.mp4',cuts:[0,2.6,5.8,9.2],ends:[2.4,5.4,8.7,11.7],endAt:12.1,frames:['icons/films/jardin-5.jpg','icons/films/jardin-6.jpg','icons/films/jardin-7.jpg','icons/films/jardin-8.jpg']},{src:'icons/films/jardin-c.mp4',cuts:[0,2.9,5.7,9.2],ends:[2.5,5.1,8.9,12.0],endAt:12.4,frames:['icons/films/jardin-9.jpg','icons/films/jardin-10.jpg','icons/films/jardin-11.jpg','icons/films/jardin-12.jpg']},{src:'icons/films/jardin-d.mp4',cuts:[0,3.2,5.9,9.5],ends:[2.7,5.4,8.5,12.8],endAt:13.2,frames:['icons/films/jardin-13.jpg','icons/films/jardin-14.jpg','icons/films/jardin-15.jpg','icons/films/jardin-16.jpg']}]},practice:[['ca','rot','tes'],['pel','le'],['grai','nes'],['ar','ro','se'],['la','pin'],['gri','gno','te'],['gour','mand'],['cou','teau'],['lé','gu','mes'],['sou','pe']],sentences:[
  {t:'[[En mai|quand]], [[Alex|qui]] plante des [[carottes|quoi]] [[chez Mamie|ou]].',scene:'🌸 🧒 🥕 🏡'},
  {t:'Il creuse de petits trous avec une pelle.',scene:'⛏️ 🕳️'},
  {t:'Il arrose ses graines tous les jours.',scene:'🚿 💧'},
  {t:'Deux mois plus tard, les carottes sont prêtes !',scene:'🥕 🎉'},
  {t:'Mamie arrive avec un grand panier.',scene:'👵 🧺'},
  {t:'Alex tire les carottes une par une.',scene:'🥕 🧒'},
  {t:'Un petit lapin gris sort des buissons.',scene:'🐰 🌿'},
  {t:'Il grignote une carotte en cachette.',scene:'🐰 🥕'},
  {t:'Alex tend une carotte au petit lapin.',scene:'🥕 🐰'},
  {t:'Le lapin la prend avec ses dents.',scene:'🐰 😋'},
  {t:'Mamie rit : il est vraiment gourmand !',scene:'👵 😂'},
  {t:'Ils rentrent avec le panier plein de légumes.',scene:'🧺 🥦'},
  {t:'Dans la cuisine, Mamie prépare une soupe.',scene:'🍲 👵'},
  {t:'Alex lave les carottes sous l’eau.',scene:'🚰 🥕'},
  {t:'Mamie coupe les légumes avec un couteau.',scene:'🔪 🥬'},
  {t:'Le soir, ils mangent une bonne soupe chaude.',scene:'🍲 🌙'}],
  ask:{qui:'Qui plante des carottes ?',ou:'Où Alex plante-t-il ?',quand:'Quand plante-t-il ?',quoi:'Qu’est-ce qu’Alex plante ?'}},
 {id:'bibliotheque',title:'À la bibliothèque',emoji:'📚',film:{parts:[{src:'icons/films/bibliotheque.mp4',cuts:[0,3.6,6.8,10.3],ends:[3.4,6.0,9.5,12.3],endAt:12.7,frames:['icons/films/bibliotheque-1.jpg','icons/films/bibliotheque-2.jpg','icons/films/bibliotheque-3.jpg','icons/films/bibliotheque-4.jpg']},{src:'icons/films/bibliotheque-b.mp4',cuts:[0,3.0,6.1,9.3],ends:[2.4,5.6,8.3,12.5],endAt:12.9,frames:['icons/films/bibliotheque-5.jpg','icons/films/bibliotheque-6.jpg','icons/films/bibliotheque-7.jpg','icons/films/bibliotheque-8.jpg']},{src:'icons/films/bibliotheque-c.mp4',cuts:[0,2.3,5.8,9.4],ends:[1.6,5.2,8.3,12.4],endAt:12.8,frames:['icons/films/bibliotheque-9.jpg','icons/films/bibliotheque-10.jpg','icons/films/bibliotheque-11.jpg','icons/films/bibliotheque-12.jpg']},{src:'icons/films/bibliotheque-d.mp4',cuts:[0,2.0,5.7,9.8],ends:[2.0,5.3,8.5,13.2],endAt:13.6,frames:['icons/films/bibliotheque-13.jpg','icons/films/bibliotheque-14.jpg','icons/films/bibliotheque-15.jpg','icons/films/bibliotheque-16.jpg']}]},practice:[['bi','blio','thè','que'],['di','no','sau','res'],['é','ta','gè','re'],['em','prun','te'],['ser','viet','te'],['ca','na','pé'],['lec','tri','ce'],['au','to','bus'],['im','per','mé','a','ble'],['pluie']],sentences:[
  {t:'[[Jeudi après l’école|quand]], [[Lila|qui]] va à [[la bibliothèque|ou]].',scene:'📅 🏫 👧 📚'},
  {t:'Elle cherche un livre sur les dinosaures.',scene:'🔍 📖 🦖'},
  {t:'La bibliothécaire lui montre une étagère.',scene:'👩 ⬆️ 📚'},
  {t:'Lila emprunte [[trois livres|quoi]].',scene:'📚 😊'},
  {t:'Dehors, il pleut à verse sur la ville.',scene:'🌧️ 🏙️'},
  {t:'Lila enfile son imperméable jaune.',scene:'🧥 👧'},
  {t:'Elle attend l’autobus sous la pluie.',scene:'🚌 ☔'},
  {t:'L’autobus arrive et Lila monte dedans.',scene:'🚌 👧'},
  {t:'Lila rentre à la maison.',scene:'🏠 👧'},
  {t:'Elle se sèche avec une serviette.',scene:'🧖 💧'},
  {t:'Elle s’installe sur le canapé.',scene:'🛋️ 📚'},
  {t:'Elle ouvre le livre des dinosaures.',scene:'📖 🦖'},
  {t:'Maman s’assoit à côté de Lila.',scene:'👩 👧'},
  {t:'Lila lit l’histoire à voix haute.',scene:'📖 🗣️'},
  {t:'Maman est fière de sa grande lectrice.',scene:'👏 😊'},
  {t:'Bonne nuit, petite Lila.',scene:'🌙 😴'}],
  ask:{qui:'Qui va à la bibliothèque ?',ou:'Où va Lila ?',quand:'Quand Lila y va-t-elle ?',quoi:'Combien de livres Lila emprunte-t-elle ?'}},
 {id:'bateau',title:'Le petit bateau de Tom',emoji:'⛵',film:{parts:[{src:'icons/films/bateau.mp4',cuts:[0,3.0,5.9,11.5],ends:[3.1,5.6,8.4,14.7],endAt:15.0,frames:['icons/films/bateau-1.jpg','icons/films/bateau-2.jpg','icons/films/bateau-3.jpg','icons/films/bateau-4.jpg']},{src:'icons/films/bateau-b.mp4',cuts:[0,2.9,6.2,9.6],ends:[2.7,4.8,8.9,12.0],endAt:12.4,frames:['icons/films/bateau-5.jpg','icons/films/bateau-6.jpg','icons/films/bateau-7.jpg','icons/films/bateau-8.jpg']},{src:'icons/films/bateau-c.mp4',cuts:[0,2.9,6.2,10.0],ends:[2.4,5.5,8.4,13.2],endAt:13.6,frames:['icons/films/bateau-9.jpg','icons/films/bateau-10.jpg','icons/films/bateau-11.jpg','icons/films/bateau-12.jpg']},{src:'icons/films/bateau-d.mp4',cuts:[0,3.0,6.0,9.5],ends:[2.5,5.2,8.4,12.8],endAt:13.2,frames:['icons/films/bateau-13.jpg','icons/films/bateau-14.jpg','icons/films/bateau-15.jpg','icons/films/bateau-16.jpg']}]},practice:[['au','to','col','lants'],['car','ton'],['boî','te'],['fier'],['ri','viè','re'],['gre','nouille'],['li','bel','lule'],['ro','seaux'],['bran','che'],['a','ven','tu','re']],sentences:[
  {t:'[[Un matin d’été|quand]], [[Tom|qui]] fabrique un bateau.',scene:'☀️ 🧒 📦'},
  {t:'Il le fait avec une [[boîte de carton|quoi]].',scene:'📦 ✂️'},
  {t:'Il le décore avec des autocollants.',scene:'🌟 ⭐'},
  {t:'Il est très fier de son bateau.',scene:'⛵ 😄'},
  {t:'Tom court jusqu’à la [[rivière|ou]] avec son bateau.',scene:'🏃 🌊'},
  {t:'Il le pose doucement sur l’eau.',scene:'💧 ⛵'},
  {t:'Le petit bateau flotte et se balance.',scene:'⛵ 🌊'},
  {t:'Le courant l’emporte tout doucement.',scene:'💨 ⛵'},
  {t:'Tom suit son bateau le long de la rive.',scene:'🚶 ⛵'},
  {t:'Un canard nage à côté du bateau.',scene:'🦆 ⛵'},
  {t:'Une libellule se pose sur la voile.',scene:'🪰 ⛵'},
  {t:'Le bateau passe sous un petit pont.',scene:'🌉 ⛵'},
  {t:'Plus loin, une grenouille saute dessus.',scene:'🐸 ⛵'},
  {t:'Le bateau s’arrête dans les roseaux.',scene:'🌾 ⛵'},
  {t:'Tom le récupère avec une branche.',scene:'🧒 🌿'},
  {t:'Il rentre chez lui : quelle belle aventure !',scene:'🏠 ⭐'}],
  ask:{qui:'Qui fabrique un bateau ?',ou:'Où Tom pose-t-il son bateau ?',quand:'Quand Tom fabrique-t-il son bateau ?',quoi:'Avec quoi Tom fait-il son bateau ?'}},
 {id:'orage',title:'L’orage',emoji:'⛈️',film:{parts:[{src:'icons/films/orage.mp4',cuts:[0,2.8,6.2,10.5],ends:[3.0,5.3,9.6,13.8],endAt:14.2,frames:['icons/films/orage-1.jpg','icons/films/orage-2.jpg','icons/films/orage-3.jpg','icons/films/orage-4.jpg']},{src:'icons/films/orage-b.mp4',cuts:[0,2.8,6.0,11.0],ends:[2.5,5.9,9.1,14.4],endAt:14.8,frames:['icons/films/orage-5.jpg','icons/films/orage-6.jpg','icons/films/orage-7.jpg','icons/films/orage-8.jpg']},{src:'icons/films/orage-c.mp4',cuts:[0,3.0,5.8,11.2],ends:[2.6,5.7,8.8,14.6],endAt:14.9,frames:['icons/films/orage-9.jpg','icons/films/orage-10.jpg','icons/films/orage-11.jpg','icons/films/orage-12.jpg']},{src:'icons/films/orage-d.mp4',cuts:[0,3.0,5.9,10.0],ends:[2.6,5.5,9.0,12.8],endAt:13.2,frames:['icons/films/orage-13.jpg','icons/films/orage-14.jpg','icons/films/orage-15.jpg','icons/films/orage-16.jpg']}]},practice:[['o','ra','ge'],['cou','ver','tu','re'],['vil','la','ge'],['é','cla','te'],['veil','leu','se'],['fe','nê','tre'],['ton','ner','re'],['ber','ceu','se'],['é','clair'],['mieux']],sentences:[
  {t:'[[Cette nuit|quand]], un gros orage éclate au-dessus du [[village|ou]].',scene:'🌙 ⛈️'},
  {t:'[[Chloé|qui]] se cache sous sa couverture.',scene:'🛏️ 👧'},
  {t:'Son chien [[Rex|quoi]] vient se coucher sur ses pieds.',scene:'🐕 🦶'},
  {t:'Elle se sent déjà mieux.',scene:'😊 🐕'},
  {t:'Un éclair illumine la chambre.',scene:'⚡ 🛏️'},
  {t:'Chloé compte lentement : un, deux, trois.',scene:'🔢 👧'},
  {t:'Le tonnerre gronde au loin.',scene:'🌩️ 🏔️'},
  {t:'Rex lui lèche la main.',scene:'🐕 🤚'},
  {t:'Chloé allume sa veilleuse.',scene:'🌙 💡'},
  {t:'Elle écoute la pluie sur la fenêtre.',scene:'🌧️ 🪟'},
  {t:'Rex ronfle tout doucement.',scene:'🐕 💤'},
  {t:'Chloé sourit : la pluie est une berceuse.',scene:'😊 🎶'},
  {t:'Petit à petit, la pluie se calme.',scene:'🌧️ 🌤️'},
  {t:'Le tonnerre s’éloigne vers la montagne.',scene:'⛰️ ⛈️'},
  {t:'Chloé ferme les yeux, bien au chaud.',scene:'😌 🛏️'},
  {t:'Elle s’endort avec Rex à ses pieds.',scene:'😴 🐕'}],
  ask:{qui:'Qui se cache sous sa couverture ?',ou:'Où éclate l’orage ?',quand:'Quand éclate l’orage ?',quoi:'Comment s’appelle le chien ?'}}
]);
// Sons à surveiller (décodage) : sons complexes, doubles consonnes, syllabes inversées. Renvoie [début, fin[ dans la syllabe, ou null.
const COMPLEXES=['ouille','euille','aille','eille','ouil','ien','ion','ain','ein'];
export function focusOf(syl){
 for(const c of COMPLEXES){const i=syl.indexOf(c);if(i>=0)return [i,i+c.length];}
 const d=/^(br|cr|dr|fl|fr|gr|pl|pr|tr|bl|cl|gl|vr)/.exec(syl);if(d)return [0,2];
 const v=/^[bcdfghjklmnpqrstvwxz]+([aeiouéèêàâîôû]+(?:rt|rd|rs|r|l))$/.exec(syl);if(v)return [syl.length-v[1].length,syl.length];
 return null;
}
const sylHtml=y=>{const f=focusOf(y);return f?`${esc(y.slice(0,f[0]))}<u class="tgt">${esc(y.slice(f[0],f[1]))}</u>${esc(y.slice(f[1]))}`:esc(y);};
export const FILM_PASS=0.8,FILM_STAR_MAX=3,THINK_MS=9000;
export const parseSentence=t=>{
 const parts=[],re=/\[\[([^|\]]+)\|(qui|ou|quand|quoi)\]\]/g;let last=0,m;
 while((m=re.exec(t))){if(m.index>last)parts.push({text:t.slice(last,m.index),tag:null});parts.push({text:m[1],tag:m[2]});last=re.lastIndex;}
 if(last<t.length)parts.push({text:t.slice(last),tag:null});
 return {plain:parts.map(p=>p.text).join(''),parts};
};
export const plainSentences=s=>s.sentences.map(x=>parseSentence(x.t).plain);
export const storyTags=s=>['qui','ou','quand','quoi'].filter(t=>s.sentences.some(x=>parseSentence(x.t).parts.some(p=>p.tag===t)));
export const chunkFor=(s,tag)=>{for(const x of s.sentences){const p=parseSentence(x.t).parts.find(q=>q.tag===tag);if(p)return p.text;}return '';};
// Ordre mélangé des images, jamais l'ordre de l'histoire.
export function shuffledOrder(n,rnd=Math.random){
 const a=[...Array(n).keys()];if(n<2)return a;
 for(let k=0;k<5;k++){for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.some((v,i)=>v!==i))return a;}
 return a.reverse();
}
// Dessin animé muet (musique seulement) : à chaque scène, la voix de narratrice de l'app lit la phrase correspondante.
// Mots de l'histoire à pratiquer : syllabes vérifiées à la main si elles existent, sinon aucun.
export const practiceOf=story=>(story.practice||[]).map(p=>({word:p.join(''),syl:p}));
// Un dessin animé tient en une ou plusieurs parties (une vidéo Canva = environ 4 phrases) : film.parts, ou film seul.
export const filmParts=story=>story.film?(story.film.parts||[story.film]):[];
// Pour chaque phrase : la vidéo (partie), son début, sa fin et son image.
export function sentenceFilm(story){const out=[];for(const part of filmParts(story))part.cuts.forEach((c,i)=>out.push({src:part.src,cut:c,end:part.ends?.[i],frame:part.frames?.[i]}));return out;}
export const cartoonPlan=story=>{
 const parts=filmParts(story);if(!parts.length)return null;const lines=plainSentences(story);let at=0;
 const plan=parts.map(pt=>{const l=lines.slice(at,at+pt.cuts.length);at+=pt.cuts.length;return {src:pt.src,cuts:pt.cuts,endAt:pt.endAt,lines:l};});
 return {parts:plan,src:plan[0].src,cuts:plan[0].cuts,endAt:plan[0].endAt,lines};
};
// Version « je » : le personnage parle lui-même (mêmes 16 scènes). Le dessin animé garde sa voix de narratrice (sous-titres d’origine) en attendant de nouvelles vidéos.
export const jeView=s=>{const j=JE[s.id];return j?{...s,sentences:s.sentences.map((x,i)=>({...x,t:j.s[i]})),ask:j.ask,practice:j.practice,mot:j.mot,ref:j.ref,refVideo:j.refVideo,sub:j.sub,je:true}:s;};
export const filmMarkup=()=>`<section class="fw fq mf" data-mf aria-label="Mon film dans ma tête"></section>`;
export const filmDone=(rec,id)=>(rec?.done?.[id]?.best||0)>=FILM_PASS;
export const newFilmRecord=()=>({done:{}});

export function mountFilm(root,{je=false,record,save=()=>{},onPractice=()=>{},speak,stop=()=>{},today=()=>'',onFinish=()=>{},onExit=()=>{}}){
 const box=root.querySelector('[data-mf]');if(!box)return {destroy(){}};
 let alive=true,timers=[],skip=null;
 const wait=ms=>new Promise(r=>{const t=setTimeout(r,ms);timers.push(t);});
 const say=text=>Promise.race([Promise.resolve().then(()=>speak(text)).catch(()=>{}),wait(Math.max(2200,String(text).length*150))]);
 box.innerHTML=`<div class="fw-card"><div class="fw-top"><span class="fw-owl" aria-hidden="true">🦉</span><p class="fw-bubble" role="status" data-mf-msg></p></div><div class="fq-body" data-mf-body></div></div>`;
 const body=box.querySelector('[data-mf-body]'),msg=box.querySelector('[data-mf-msg]'),ask=t=>{msg.textContent=t;};
 const rec=()=>record();
 // Grande sœur (3e année) : version « je » ; petite sœur (1re année) : version d’origine avec la narratrice et ses dessins animés.
 const view=s=>je?jeView(s):s;
 const menu=()=>{
  ask('Choisis une histoire. Je la lis, et toi, tu fais ton film dans ta tête !');
  body.innerHTML=`<div class="mf-grid">${STORIES.map(s=>`<div class="mf-cell"><button type="button" class="mf-card${filmDone(rec(),s.id)?' done':''}" data-mf-story="${s.id}"><span class="mf-ic" aria-hidden="true">${s.emoji}</span><b>${esc(s.title)}</b>${filmDone(rec(),s.id)?'<i aria-hidden="true">✓</i>':''}</button>${s.film?`<button type="button" class="mf-vid" data-mf-cartoon="${s.id}">🎞️ Dessin animé</button>`:''}</div>`).join('')}</div><div class="fq-actions"><button type="button" class="fw-home" data-mf-home>🏠 Retour</button></div>`;
 };
 let curAudio=null;
 // Voix de Canva : on joue seulement la phrase voulue (de « from » à « to » secondes) dans le fichier du dessin animé, sans montrer les images.
 const segment=(a,from,to)=>new Promise(res=>{let done=false,iv=null;const fin=ok=>{if(done)return;done=true;clearInterval(iv);try{a.pause();}catch{}res(ok);};
  iv=setInterval(()=>{if(!alive)fin(true);else if(a.currentTime>=to)fin(true);},40);timers.push(setTimeout(()=>fin(true),(to-from)*1000+2500));
  try{a.currentTime=from;}catch{}const p=a.play();if(p&&p.catch)p.catch(()=>fin(false));});
 async function listen(story){
  const sents=plainSentences(story);const sf=sentenceFilm(story);const auds={};
  const audOf=src=>{if(!(src in auds)){try{const a=new Audio(src);a.preload='auto';a.volume=1;auds[src]=a;}catch{auds[src]=null;}}return auds[src];};
  for(let i=0;i<sents.length;i++){
   if(!alive)return false;
   ask(`Écoute bien (${i+1} sur ${sents.length}).`);
   body.innerHTML=`<div class="mf-listen"><span class="mf-clap" aria-hidden="true">🎬</span><p class="mf-sentence">${esc(sents[i])}</p><div class="mf-think" data-mf-think hidden><i></i><span>Ferme les yeux et imagine la scène…</span></div><button type="button" class="fw-small" data-mf-skip hidden>Suivant ➡</button></div>`;
   let played=false;const f=sf[i];const aud=!story.je&&f&&f.end?audOf(f.src):null;curAudio=aud;if(aud)played=await segment(aud,f.cut,f.end);if(!played)await say(sents[i]);if(!alive)return false;
   const think=body.querySelector('[data-mf-think]'),sk=body.querySelector('[data-mf-skip]');think.hidden=false;sk.hidden=false;ask('Imagine : qui ? où ? que fait-il ?');
   await new Promise(res=>{skip=res;timers.push(setTimeout(res,THINK_MS));});skip=null;
   if(story.ref&&(i+1)%4===0&&alive){
    ask('Chante le refrain avec moi !');
    body.innerHTML=`<div class="mf-ref">${story.refVideo?`<video class="mf-refvid" playsinline preload="auto" src="${esc(story.refVideo)}" aria-label="Refrain chanté"></video>`:'<span class="mf-note" aria-hidden="true">🎵</span>'}<p>${esc(story.ref)}</p><button type="button" class="fw-small" data-mf-skip>Suivant ➡</button></div>`;
    const rv=body.querySelector('video');
    if(rv){curAudio=rv;let ok=true;const pl=rv.play();if(pl&&pl.catch)pl.catch(()=>{ok=false;rv.controls=true;});await new Promise(res=>{skip=res;rv.addEventListener('ended',res);rv.addEventListener('error',res);});try{rv.pause();}catch{}}
    else{await say(story.ref);if(!alive)return false;await new Promise(res=>{skip=res;});}
    skip=null;if(!alive)return false;
   }
  }
  return alive;
 }
 const orderGame=story=>new Promise(resolve=>{
  const n=story.sentences.length,order=shuffledOrder(n),sents=plainSentences(story);let next=0,first=0,miss=0,missedThis=false;
  ask('Remets ton film en ordre : touche les images dans l’ordre de l’histoire.');
  const fr=sentenceFilm(story).map(x=>x.frame),pic=k=>fr.length&&fr[0]?`<img src="${esc(fr[k])}" alt="" draggable="false">`:esc(story.sentences[k].scene);
  body.innerHTML=`<div class="mf-strip" data-mf-strip>${story.sentences.map(()=>'<span class="mf-slot"></span>').join('')}</div><div class="mf-scenes${fr.length&&fr[0]?' mf-photos':''}">${order.map(k=>`<button type="button" class="mf-scene" data-mf-scene="${k}" aria-label="Scène ${k+1}">${pic(k)}</button>`).join('')}</div>`;
  const slots=[...body.querySelectorAll('.mf-slot')];
  body.querySelectorAll('[data-mf-scene]').forEach(b=>b.addEventListener('click',async()=>{
   if(!alive||b.disabled)return;const k=Number(b.dataset.mfScene);
   if(k===next){b.disabled=true;b.classList.add('used');if(fr.length&&fr[0])slots[next].innerHTML=`<img src="${esc(fr[k])}" alt="">`;else slots[next].textContent=story.sentences[k].scene;slots[next].classList.add('on');if(!missedThis)first++;missedThis=false;
    const text=sents[k];next++;
    if(next>=n){ask('Ton film est en ordre !');await say(text);await wait(400);resolve({first,total:n});}else{ask('Bravo ! Et après ?');say(text);}}
   else{miss++;missedThis=true;b.classList.add('bad');timers.push(setTimeout(()=>b.classList.remove('bad'),450));
    if(miss>=2){const good=[...body.querySelectorAll('[data-mf-scene]')].find(x=>!x.disabled&&Number(x.dataset.mfScene)===next);good?.classList.add('hint');}}
  }));
 });
 async function highlight(story){
  const tags=storyTags(story),parsed=story.sentences.map(x=>parseSentence(x.t));let first=0;
  for(const tag of tags){
   if(!alive)return null;
   ask(story.ask[tag]);
   let id=0;
   const text=parsed.map(p=>p.parts.map(part=>{const cid=part.tag?`c${id++}`:'';return part.text.split(/(\s+)/).map(w=>/^\s+$/.test(w)||!w?esc(w):`<button type="button" class="mf-word" data-mf-tag="${part.tag||''}" data-mf-chunk="${cid||''}">${esc(w)}</button>`).join('');}).join('')).join(' ');
   body.innerHTML=`<div class="mf-q"><span class="mf-qw mf-qw-${tag}">${TAGS[tag].label}</span><p class="mf-qtext">${esc(story.ask[tag])}</p></div><p class="mf-text" data-mf-text>${text}</p><p class="mf-hint" data-mf-hint></p>`;
   say(story.ask[tag]);
   const ok=await new Promise(resolve=>{
    let missed=false;const hint=body.querySelector('[data-mf-hint]');
    body.querySelectorAll('.mf-word').forEach(w=>w.addEventListener('click',async()=>{
     if(!alive||body.dataset.done)return;
     if(w.dataset.mfTag===tag){body.dataset.done='1';const cid=w.dataset.mfChunk;body.querySelectorAll(`[data-mf-chunk="${cid}"]`).forEach(x=>x.classList.add('good'));ask('Bien surligné !');await say('Bravo!');await wait(500);delete body.dataset.done;resolve(!missed);}
     else{missed=true;w.classList.add('bad');timers.push(setTimeout(()=>w.classList.remove('bad'),450));hint.textContent='Pas tout à fait. '+TAGS[tag].hint;}
    }));
   });
   if(!alive)return null;if(ok)first++;
  }
  return {first,total:tags.length};
 }
 async function intro(story){
  if(!story.mot)return;
  ask('Un mot nouveau avant de commencer !');
  body.innerHTML=`<div class="mf-new"><h3>Mot nouveau</h3><p class="mf-newword">${esc(story.mot.mot)}</p><p>Ça veut dire : ${esc(story.mot.sens)}.</p><button type="button" class="fw-next" data-mf-go>▶ Écouter l’histoire</button></div>`;
  say(`Mot nouveau : ${story.mot.mot}. Ça veut dire : ${story.mot.sens}.`);
  await new Promise(res=>{skip=res;});skip=null;
 }
async function substitution(story){
  const sb=story.sub;if(!sb)return {first:0,total:0};
  const wrong=[chunkFor(story,'qui'),chunkFor(story,'ou')].filter(x=>x&&x!==sb.rep).slice(0,2),opts=[sb.rep,...wrong].sort((a,b)=>a.localeCompare(b,'fr'));
  ask(sb.ask);
  body.innerHTML=`<div class="mf-q"><span class="mf-qw mf-qw-sub">MOT QUI REMPLACE</span><p class="mf-qtext">${esc(sb.ask)}</p></div><div class="mf-opts">${opts.map(o=>`<button type="button" class="mf-opt" data-mf-opt="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  say(sb.ask);
  return new Promise(resolve=>{let missed=false;body.querySelectorAll('[data-mf-opt]').forEach(b=>b.addEventListener('click',async()=>{
   if(!alive||body.dataset.done)return;
   if(b.dataset.mfOpt===sb.rep){body.dataset.done='1';b.classList.add('good');ask('Bien vu !');await say('Bravo!');await wait(400);delete body.dataset.done;resolve({first:missed?0:1,total:1});}
   else{missed=true;b.classList.add('bad');timers.push(setTimeout(()=>b.classList.remove('bad'),450));ask('Pas tout à fait. Relis la phrase et pense à qui on parle.');}
  }));});
 }
 async function play(story0){
  const story=view(story0),r=rec();
  await intro(story);if(!alive)return;
  if(!await listen(story))return;
  const ord=await orderGame(story);if(!alive||!ord)return;
  const hl=await highlight(story);if(!alive||!hl)return;
  const sb=await substitution(story);if(!alive)return;
  const good=ord.first+hl.first+sb.first,total=ord.total+hl.total+sb.total,acc=total?good/total:0;
  (r.done??={})[story.id]={best:Math.max(r.done[story.id]?.best||0,acc),n:(r.done[story.id]?.n||0)+1,day:today()};save();
  const passed=acc>=FILM_PASS;ask(passed?'Bravo ! Tu as fait un super film dans ta tête !':'Beau travail ! Écoute-la encore une fois pour mieux voir le film.');
  body.innerHTML=`<div class="fw-end"><span aria-hidden="true">${passed?'🎉':'💪'}</span><h2>${passed?'Bravo !':'Bon travail !'}</h2><p>${good} sur ${total} du premier coup.</p><p class="mf-tell">🎙️ Raconte ton film à un adulte avec tes mots !</p><div class="fw-endbtns">${story.film?`<button type="button" class="fw-next" data-mf-cartoon="${story.id}">🎞️ Regarde le dessin animé</button>`:''}<button type="button" class="fw-next" data-mf-menu>🎬 Une autre histoire</button><button type="button" class="fw-home" data-mf-home>🏠 Retour</button></div></div>`;
  onFinish({good,total,passed,id:story.id});
 }

 let tick=null;
 const stopTick=()=>{if(tick){clearInterval(tick);tick=null;}};
 // La voix et la musique sont dans la vidéo (Canva). Le texte de la bulle suit la voix selon les moments de chaque phrase.
 function cartoon(story){
  const plan=cartoonPlan(story);if(!plan)return;stop();stopTick();
  ask('Regarde le dessin animé et écoute l’histoire.');
  body.innerHTML=`<div class="mf-cartoon"><video class="mf-video" playsinline preload="auto" src="${esc(plan.parts[0].src)}" aria-label="Dessin animé : ${esc(story.title)}"></video><div class="mf-bubble"><p class="mf-cap" data-mf-cap aria-live="polite"></p></div><div class="fq-actions" data-mf-vbtns hidden><button type="button" class="fw-next" data-mf-cartoon="${story.id}">🔁 Revoir</button><button type="button" class="fw-next" data-mf-menu>🎬 Une autre histoire</button><button type="button" class="fw-home" data-mf-home>🏠 Retour</button></div></div>`;
  const v=body.querySelector('video'),cap=body.querySelector('[data-mf-cap]'),btns=body.querySelector('[data-mf-vbtns]');
  let finished=false,pi=0;
  const showEnd=()=>{if(finished)return;finished=true;stopTick();btns.hidden=false;cap.parentElement.hidden=true;ask('Voilà ! Est-ce que ça ressemblait à ton film dans ta tête ?');
   const pr=practiceOf(view(story));if(pr.length){const box2=document.createElement('div');box2.className='mf-words';box2.innerHTML=`<h3>Les mots de l’histoire</h3><p>Touche un mot pour l’entendre. Le son souligné est celui à bien regarder.</p><div class="mf-wlist">${pr.map(x=>`<button type="button" class="mf-wsyl" data-mf-say="${esc(x.word)}">${x.syl.map((y,i)=>`<b class="s${i%2}">${sylHtml(y)}</b>`).join('')}</button>`).join('')}</div><button type="button" class="fw-next" data-mf-practice="${story.id}">✍️ Pratique ces mots</button>`;btns.before(box2);}};
  const show=()=>{const pt=plan.parts[pi],t=v.currentTime;let k=-1;for(let i=0;i<pt.cuts.length;i++)if(t>=pt.cuts[i])k=i;const txt=k>=0&&t<pt.endAt?pt.lines[k]:'';if(cap.textContent!==txt)cap.textContent=txt;};
  tick=setInterval(()=>{if(!alive){stopTick();return;}show();},100);
  v.addEventListener('ended',()=>{if(pi<plan.parts.length-1){pi++;v.src=plan.parts[pi].src;const nx=v.play();if(nx&&nx.catch)nx.catch(()=>{ask('Touche l’image pour continuer l’histoire.');v.controls=true;});}else showEnd();});
  v.addEventListener('error',()=>{stopTick();cap.textContent='';ask('Le dessin animé ne veut pas démarrer. Tu peux réessayer.');btns.hidden=false;});
  const go=v.play();if(go&&go.catch)go.catch(()=>{ask('Touche l’image pour démarrer le dessin animé.');v.controls=true;});
 }
 const click=e=>{const b=e.target instanceof Element?e.target.closest('button'):null;if(!b||!alive||b.disabled)return;
  if(b.hasAttribute('data-mf-skip')||b.hasAttribute('data-mf-go')){skip?.();}
  else if(b.hasAttribute('data-mf-story')){stop();const s=STORIES.find(x=>x.id===b.dataset.mfStory);if(s)play(s);}
  else if(b.hasAttribute('data-mf-say')){Promise.resolve().then(()=>speak(b.dataset.mfSay)).catch(()=>{});}
  else if(b.hasAttribute('data-mf-practice')){const st=STORIES.find(x=>x.id===b.dataset.mfPractice);stop();stopTick();if(st)onPractice(practiceOf(view(st)).map(x=>x.word));}
  else if(b.hasAttribute('data-mf-cartoon')){const st=STORIES.find(x=>x.id===b.dataset.mfCartoon);if(st)cartoon(st);}
  else if(b.hasAttribute('data-mf-menu')){stop();stopTick();menu();}
  else if(b.hasAttribute('data-mf-home')){stopTick();onExit();}};
 box.addEventListener('click',click);menu();
 return {destroy(){alive=false;stopTick();try{curAudio?.pause();}catch{}timers.forEach(clearTimeout);timers=[];box.removeEventListener('click',click);stop();box.innerHTML='';}};
}
