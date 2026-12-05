// Une image (emoji) pour les mots CONCRETS seulement : un chat, une pomme, une couleur, un nombre. Les petits mots (de, pour, avec…) n'ont pas d'image :
// on n'invente rien. L'image est un indice, jamais une réponse : l'enfant doit toujours écrire le mot.
const MAP={
 amour:'❤️',aimer:'❤️',aller:'🚶',ami:'🤝',amie:'🤝',bébé:'👶',bouche:'👄',bras:'💪',chat:'🐱',chatte:'🐱',chien:'🐶',chienne:'🐕',
 cinq:'5️⃣',deux:'2️⃣',trois:'3️⃣',quatre:'4️⃣',six:'6️⃣',sept:'7️⃣',huit:'8️⃣',neuf:'9️⃣',dix:'🔟',
 classe:'🏫',école:'🏫',dimanche:'📅',samedi:'📅',jeudi:'📅',été:'☀️',faim:'🍽️',fête:'🎉',fille:'👧',garçon:'👦',frère:'👦',sœur:'👧',
 mère:'👩',maman:'👩',papa:'👨',père:'👨',jeu:'🎲',jupe:'👗',robe:'👗',livre:'📖',main:'✋',maison:'🏠',malade:'🤒',midi:'🕛',orange:'🍊',pied:'🦶',
 pomme:'🍎',porte:'🚪',poule:'🐔',poupée:'🪆',bonbon:'🍬',vache:'🐮',souris:'🐭',rose:'🌹',terre:'🌍',yeux:'👀',rue:'🛣️',long:'📏',longue:'📏',
 premier:'🥇',première:'🥇',dire:'💬',donner:'🎁',fin:'🏁',vite:'🏃',
 rouge:'🔴',bleu:'🔵',bleue:'🔵',vert:'🟢',verte:'🟢',jaune:'🟡',noir:'⚫',noire:'⚫',blanc:'⚪',blanche:'⚪',brun:'🟤',brune:'🟤'
};
// Mots concrets des leçons de syllabes (atelier de lecture) : l'image sert à comprendre le mot trouvé.
Object.assign(MAP,{
 crabe:'🦀',crayon:'🖍️',cravate:'👔',plage:'🏖️',plante:'🪴',planète:'🪐',drapeau:'🚩',dragon:'🐉',train:'🚆',tracteur:'🚜',trompette:'🎺',tricot:'🧶',triangle:'🔺',
 glace:'🧊',glaçon:'🧊',cloche:'🔔',clown:'🤡',crocodile:'🐊',croissant:'🥐',brocoli:'🥦',flamme:'🔥',flocon:'❄️',fraise:'🍓',frites:'🍟',fromage:'🧀',froid:'🥶',
 globe:'🌍',grenouille:'🐸',citrouille:'🎃',abeille:'🐝',bouteille:'🍾',oreille:'👂',avion:'✈️',camion:'🚚',lion:'🦁',champion:'🏆',pain:'🍞',peinture:'🎨',
 bus:'🚌',escargot:'🐌',serpent:'🐍',mer:'🌊',sel:'🧂',bol:'🥣',fil:'🧵',pile:'🔋',ville:'🏙️',arbre:'🌳',carte:'🗺️',castor:'🦫',os:'🦴',bulle:'🫧',valise:'🧳',
 salade:'🥗',clavier:'⌨️',bloc:'🧱',lien:'🔗',blond:'👱',nouille:'🍜',poubelle:'🗑️',escalier:'🪜',musicien:'🎵'
});
export const WORD_PICTURES=Object.freeze(MAP);
export const wordPicture=w=>MAP[String(w||'').normalize('NFC').toLowerCase()]||'';
