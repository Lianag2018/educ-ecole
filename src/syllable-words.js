// Banque de VRAIS mots par syllabe : chaque syllabe s'apprend dans plusieurs mots (début, milieu, fin de mot, pluriel, féminin…).
// L'enfant entend un mot et trouve le bon dans une liste de vrais mots; elle forme aussi des mots avec leurs syllabes et comprend avec une image.
const L=s=>s.split(/\s+/).filter(Boolean);
const BASE={
 // groupes de consonnes
 fla:L('flaque flamme flacon flamant flan flanc flair'),fra:L('fraise frapper france fragile frayeur français frange'),
 cla:L('classe clair claque clavier clarinette claquer'),cra:L('crabe crayon craie cravate crampe craquer crachat'),
 pla:L('plage plafond plante plaque plaisir plateau planche planète'),pra:L('prairie pratique praline pratiquer'),
 bla:L('blanc blague blaireau blanche blason blatte'),bra:L('bras branche brave braise bracelet brancher'),
 gla:L('glace glaçon gland glacier'),gra:L('grand grave graine grappe gratter grammaire grain'),
 dra:L('drap drapeau dragon drame dragée'),tra:L('train trace tracteur travail trapèze tranche traverser'),
 flo:L('flocon flotter flot floral flore'),fro:L('froid fromage front frotter frontière'),
 clo:L('cloche clown clou clone clocher'),cro:L('croix crocodile croquer crochet croissant croire croc'),
 plo:L('plomb plonger plombier plomberie'),pro:L('problème prochain profond projet promener propre protéger'),
 blo:L('bloc blond bloquer blottir blog'),bro:L('brosse brocoli broche broder bronzer'),
 glo:L('globe gloire glorieux global'),gro:L('gros grotte grosse gronder groseille grossir'),
 dro:L('droit droite drone dromadaire'),tro:L('trois trop trottoir trompette trombone trotter'),
 fli:L('flipper flibustier'),pli:L('plier plisser pli replier pliant'),bli:L('oublier public publicité blizzard'),gli:L('glisser glissade glissoire'),
 cli:L('client climat clignoter clinique cligner clip'),cri:L('cri crier crise cristal critique'),bri:L('brique briller brise brigand brioche bricoler'),
 fri:L('frites frigo frisson frire friandise friser'),gri:L('gris grille griffe grimace grippe grignoter'),
 pri:L('prix prince princesse printemps prison prier primaire'),tri:L('trier tricot triangle tricher triste tribu'),
 // syllabes inverses
 al:L('album algue alors salade malade valise calme'),ol:L('bol vol sol école colle voleur'),ul:L('nul bulle adulte culte multiple calculer'),
 il:L('fil ville mille pile cil'),el:L('sel belle poubelle chandelle hôtel'),ar:L('car parc carte arbre partir mardi'),
 or:L('fort port porte forme dormir sortir mort'),ur:L('sur mur dur pur murmure turbulent'),ir:L('tir lire dire rire finir plaisir'),
 er:L('mer fer merci herbe serpent perdre'),as:L('bas pas gras tas masque castor'),os:L('os dos poste rose costume'),
 us:L('bus plus jus refus autobus'),is:L('lis mis souris tapis radis'),es:L('les mes tes ses escalier espace escargot'),
 // sons complexes
 ouille:L('grenouille citrouille nouille rouille chatouille fouille mouille'),eille:L('abeille bouteille oreille corbeille vieille merveille'),
 aille:L('bataille paille taille médaille muraille volaille'),ien:L('chien bien rien lien musicien gardien'),
 ain:L('main pain demain copain train grain'),ein:L('plein frein peinture ceinture reine teint'),
 ion:L('lion avion camion champion station question attention'),oin:L('loin coin point soin besoin témoin')
};

// Mots où la syllabe est AU MILIEU ou À LA FIN du mot (pas seulement au début) : c'est là qu'elle est la plus difficile à repérer.
const EXTRA={
 fla:L('inflation enflammer inflammable'),fra:L('effrayer souffrance offrande infrarouge'),cla:L('éclair esclave déclarer réclame'),cra:L('écraser écran démocratie recracher macramé'),
 pla:L('remplacer déplacer aplatir implanter emplacement'),pra:L('impraticable'),bla:L('semblable ressemblance blabla'),bra:L('cobra abracadabra vibrant ébranler'),
 gla:L('anglais anglaise églantine'),gra:L('agrafe agrandir photographie programme ingrat migration'),dra:L('cathédrale hydravion quadrant'),tra:L('contrat contraire étrange extra illustration'),
 fro:L('effroi refroidir effroyable'),clo:L('enclos éclore'),cro:L('micro microbe acrobate microscope lacrosse'),plo:L('explorer exploit explosion employer déployer'),
 pro:L('approcher rapprocher compromis improbable approfondir'),blo:L('hublot oblong sablonneux'),bro:L('ébrouer abroger embrouiller'),glo:L('englober englouti agglomération'),
 gro:L('dégrossir agronome allegro'),dro:L('aérodrome hippodrome vélodrome androïde'),tro:L('métro rétro intro astronaute électron pétrole'),
 fli:L('conflit infliger affliger'),pli:L('compliment compliqué multiplier explication appliquer'),bli:L('établir république sublime'),gli:L('église négliger négligent'),
 cli:L('incliner décliner recliner éclipse cyclique'),cri:L('écrire décrire sacrifice écriture inscription'),bri:L('fabriquer cabriole hybride algébrique fabrique'),
 fri:L('offrir souffrir afrique africain réfrigérateur'),gri:L('maigrir aigri agriculteur agriculture'),pri:L('surprise esprit compris reprise entreprise apprivoiser'),
 tri:L('électrique nutrition patrie distribuer contribuer géométrie'),
 al:L('animal cheval journal canal métal local falaise balcon calcul'),ol:L('olive parasol tournesol col folie rossignol'),ul:L('calcul cumul culture ultra'),
 il:L('avril persil outil fusil sourcil gentil pilote'),el:L('rappel appel hôtel tunnel pastel elle'),ar:L('argent armoire jardin marché radar bazar nectar hangar cauchemar'),
 or:L('orange orteil ordre trésor décor record accord'),ur:L('urgent futur azur curieux'),ir:L('iris tirer miroir désir sourire'),er:L('erreur hiver cancer verser hier'),
 as:L('astre repas matelas lilas ananas basket pasteur'),os:L('propos héros gros hostile'),us:L('usine virus cactus abus musée'),is:L('isoler visage pistache paradis avis colis'),
 es:L('est peste vestiaire des ces'),
 ouille:L('chatouiller fouiller mouiller gribouiller patrouille patrouiller rouiller'),eille:L('veille surveiller réveiller conseiller merveilleux oreiller sommeiller'),
 aille:L('ailleurs tailler travailler tailleur paillette trouvaille mitrailleuse'),ien:L('bientôt viendra bienvenue viennent combien italien canadien parisien'),
 ain:L('ainsi maintenant plainte craindre vaincre américain'),ein:L('teinte éteindre sein serein'),
 ion:L('lionceau stationner questionner millionnaire région version télévision religion'),oin:L('pointu pointure moindre joindre moins foin')
};
const merge=(a,b)=>Object.fromEntries(Object.keys({...a,...b}).map(k=>[k,[...new Set([...(a[k]||[]),...(b[k]||[])])]]));
export const SYLLABLE_WORDS=Object.freeze(merge(BASE,EXTRA));

export const SYLLABLE_FAMILIES=Object.freeze({
 clusters:L('fla fra cla cra pla pra bla bra gla gra dra tra flo fro clo cro plo pro blo bro glo gro dro tro fli fri cli cri pli pri bli gli bri gri tri'),
 inverse:L('al ol ul il el ar or ur ir er as os us is es'),
 complex:L('ouille eille aille ien ain ein ion oin')
});
export const wordsOf=syl=>SYLLABLE_WORDS[syl]||[];
export const allBankWords=()=>[...new Set(Object.values(SYLLABLE_WORDS).flat())];
const shuffle=(a,rnd)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// Les choix d'un test : le vrai mot + 3 VRAIS mots. D'abord des mots de la même syllabe (elle doit lire toute la syllabe), puis des mots qui ressemblent.
export function wordChoices(target,syl,rnd=Math.random,n=4){
 const same=shuffle(wordsOf(syl).filter(w=>w!==target),rnd);
 const near=shuffle(allBankWords().filter(w=>w!==target&&!same.includes(w)&&Math.abs(w.length-target.length)<=1&&(w[0]===target[0]||w.slice(-2)===target.slice(-2))),rnd);
 const far=shuffle(allBankWords().filter(w=>w!==target&&!same.includes(w)&&!near.includes(w)&&Math.abs(w.length-target.length)<=2),rnd);
 return shuffle([target,...[...same.slice(0,2),...near,...same.slice(2),...far].filter((w,i,a)=>a.indexOf(w)===i).slice(0,n-1)],rnd);
}
// « fla » dans « flaque » : le mot découpé pour surligner la syllabe.
export function markSyllable(word,syl){const i=word.toLowerCase().indexOf(syl);return i<0?{before:word,mark:'',after:''}:{before:word.slice(0,i),mark:word.slice(i,i+syl.length),after:word.slice(i+syl.length)};}

// Où est la syllabe dans le mot ? au début, au milieu ou à la fin.
export const POSITIONS=Object.freeze(['debut','milieu','fin']);
export const POSITION_LABEL=Object.freeze({debut:'Au début du mot',milieu:'Au milieu du mot',fin:'À la fin du mot'});
export function positionOf(word,syl){const i=String(word).indexOf(syl);if(i<0)return null;return i===0?'debut':i+syl.length===word.length?'fin':'milieu';}
export function byPosition(syl){const g={debut:[],milieu:[],fin:[]};for(const w of wordsOf(syl)){const p=positionOf(w,syl);if(p)g[p].push(w);}return g;}
